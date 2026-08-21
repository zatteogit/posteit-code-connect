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
// Dal 15/08 Figma le modella **tutte e tre**: `tone=xs-basic` è stato costruito
// con la riga di mezzo — a xs padding `16/0` e niente fondo, da sm identica a
// `default`. `tone=default` ha fondo bianco già a xs, quindi è `.main-pills`
// semplice.
//
// (Fino al 15/08 questo template mappava `default` su `xs-basic`: sbagliato, e
// il numero che lo smentisce è il fondo bianco a xs, che `xs-basic` non ha.)
//
// `lead` e' la QUARTA forma, arrivata col giro su `landing`/`premium` (16/08).
// Nel kit e' `.main-pills.main-pills-lead` (core.css 9652-9666, e 13451-13462
// per xs): fondo `#f2f8ff` proprio — non `bg-cyan` — raggio **8rem** che a xs
// torna `.5rem`, wrap con padding `3.5rem 6rem` (16 a xs) e i `<p>` a 20/28
// (16/24 a xs). Nel markup compare **sempre accoppiata a `main-pills-clear`**
// (`landing.shtml:83`, `premium.shtml:71`, due occorrenze in tutto il kit), che
// spegne ombra e bordo: la regola dell'ancora vale sulla combinazione, quindi la
// emetto tutta e due.
//
// ⚠ E' anche una delle tre escluse dal `pop`:
// `.display-pop .main-pills:not(.main-pills-collection-link, .main-pills-lead,
// :has(.panel-group-accordion))` (core.css 14419 e 14425) — dentro una pillola
// `lead` i `<p>` e le `li` NON salgono a 18/26 a lg.
const toneClass = instance.getEnum('tone', {
  default: '',
  'xs-basic': 'main-pills-xs-basic',
  basic: 'main-pills-basic',
  accent: 'main-pills-clear bg-cyan',
  lead: 'main-pills-lead main-pills-clear',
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
// su `.main-pills-basic`. Leggere il CSS dice cosa è POSSIBILE, non cosa il kit
// RENDE — e la regola dell'ancora vale sulle combinazioni di classe come sulle
// famiglie. Fino al 15/08 il nodo stava su `tone=basic` a xs, cioè offerto dove
// il kit non lo usa e assente dove lo usa: spostato su `tone=xs-basic`.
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
// 1) ✅ CHIUSO il 15/08 — la terza forma c'è, e col separatore sopra.
// 2) ⚠ QUATTRO PROPERTY `Content` IN PIÙ, ed è un debito che ho introdotto io.
//    Il set ne dichiara ora otto invece di quattro: `clone()` su una variante
//    **degrada lo SLOT a FRAME** (provato: il COMPONENT sopravvive, lo slot no),
//    quindi le quattro varianti nuove hanno avuto bisogno di `createSlot()`, e
//    ogni slot creato porta un id di property nuovo. Non esiste, dal Plugin API,
//    un modo di far condividere una property SLOT fra varianti costruite a
//    mano.
//    Costo reale: **nessuno a runtime** — un'istanza risolve una variante sola,
//    quindi `getSlot('Content')` non è mai ambiguo. Il costo è di lettura: il
//    pannello property mostra `Content` quattro volte. È lo stesso difetto che
//    questo repo segnala su `hero-homepage` (`Pillole` ×4, `Slide` ×3), e ora
//    so che nasce così: non da disattenzione, ma dall'unico modo che l'API
//    offre di aggiungere una variante con uno slot.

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
