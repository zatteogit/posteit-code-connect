// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=11765-3880
// source=kit_posteit_current/includes-da/object/pills-light-wizard-04.html
// component=main-pills
import figma from 'figma'

const instance = figma.selectedInstance

// `main-pills` possiede superficie, padding e comportamento responsive. Il
// contenuto resta composabile: getSlot restituisce ResultSection[] e va solo
// interpolato nel template, senza concatenazioni o join.
const content = instance.getSlot('Content')

// La variante neutra conserva la card su desktop ma la rende basic a xs. La
// variante accent usa la superficie clear cyan a tutti i breakpoint.
//
// ⚠ IL KIT HA TRE FORME, FIGMA NE MODELLA DUE — misurato il 15/08 dal DOM su
// `menu.shtml`, `banner.shtml` e `ui-elements-applicative-components.shtml` a
// 375·768·992·1200, contenitore e wrap separatamente:
//
//   | forma                  | fondo/bordo        | padding del wrap | raggio |
//   |------------------------|--------------------|------------------|--------|
//   | `.main-pills`          | da sm bianco+1px   | 16 xs / 24 sm+   | 8      |
//   | `.main-pills-xs-basic` | **niente a xs**,   | **16/0** a xs,   | 8      |
//   |   (core.css 13360)     | da sm come sopra   | 24 da sm         |        |
//   | `.main-pills-basic`    | **niente, sempre** | **0, sempre**    | 8      |
//   |   (core.css 9529)      |                    |                  |        |
//
// I valori di Figma dicono quali due: `tone=default` ha fondo bianco e bordo
// **già a xs**, quindi è `.main-pills` semplice e NON `xs-basic`; `tone=basic`
// ha padding 0 e niente fondo a tutte le bande, quindi è `.main-pills-basic`.
// **`.main-pills-xs-basic` non ha rappresentazione in Figma** — vedi DIVERGENZE.
//
// (Fino al 15/08 questo template mappava `default` su `xs-basic`: sbagliato, e
// il numero che lo smentisce è il fondo bianco a xs, che `xs-basic` non ha.)
const toneClass = instance.getEnum('tone', {
  default: '',
  basic: 'main-pills-basic',
  accent: 'main-pills-clear bg-cyan',
})

// `separator` è un MODIFICATORE, non un tono, ed è per questo che in Figma è un
// booleano accanto a `tone` e non un suo valore: nel kit è la classe
// `.separator` — filetto grigio `8px #f0f0f3` sotto la pillola, `padding-bottom: 8`
// e lo sfondamento a tutta larghezza coi margini negativi da 12 — e vale **solo
// sotto 768** (core.css 6677-6685).
//
// ⚠ IL SELETTORE NE NOMINA DUE, IL MARKUP NE USA UNA. La regola è
// `.main-pills-basic.separator, .main-pills-xs-basic.separator`, ma nel kit
// `separator` compare **due volte in tutto e sempre su `.main-pills-xs-basic`**
// (`main-pills main-pills-xs-basic separator` e `… mode-light separator`), mai
// su `.main-pills-basic`. Cioè è la forma che Figma **non modella** — vedi
// DIVERGENZE. In Figma il nodo del separatore sta su `tone=basic` a xs, che è
// la combinazione che il kit non rende mai.
const hasSeparator = instance.getBoolean('separator')

// Il breakpoint governa esclusivamente la resa Figma: nel kit è il CSS sullo
// stesso markup a cambiare padding e superficie. Mappo tutti i valori per non
// lasciare `undefined` nei metadata.
const breakpoint = instance.getEnum('breakpoint', {
  lg: '',
  md: '',
  sm: '',
  xs: '',
})

const classes = ['main-pills', toneClass, hasSeparator ? 'separator' : ''].filter(Boolean).join(' ')

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) MANCA `.main-pills-xs-basic`, che è la terza forma del kit: a xs niente
//    fondo né bordo e padding `16/0` (verticale sì, orizzontale no), da sm
//    identica a `default`. Non è ottenibile componendo le due esistenti —
//    `tone=basic` a xs ha padding 0 su tutti i lati, non 16/0 — quindi serve un
//    terzo valore dell'asse. Nel kit sono 6 occorrenze di markup.
// 2) IL SEPARATORE È SULLA FORMA SBAGLIATA. Il nodo esiste su `tone=basic,
//    breakpoint=xs`; il kit lo usa solo su `.main-pills-xs-basic`, che è la
//    forma del punto 1. Finché quella non c'è, il booleano è offerto dove non
//    serve e assente dove servirebbe. Non l'ho spostato: spostarlo su
//    `tone=default` lo metterebbe su un'altra forma ancora sbagliata.

export default {
  example: figma.code`
    <div class="${classes}">
      <div class="main-pills-wrap">${content}</div>
    </div>
  `,
  id: 'main-pills',
  metadata: {
    nestable: true,
    props: { tone: toneClass, separator: hasSeparator, breakpoint },
  },
}
