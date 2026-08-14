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
// `basic` e `default` NON sono lo stesso modificatore a due intensità: sono due
// classi diverse che si distinguono per DOVE si applicano.
//   `.main-pills-xs-basic` (core.css 13360) toglie bordo, ombra e fondo e
//   azzera il padding orizzontale del wrap SOLO a xs; da sm non fa nulla.
//   `.main-pills-basic` (core.css 9529) toglie bordo e ombra a TUTTE le bande.
// Il nome della prima lo dice, quello della seconda no: `basic` senza infisso
// è la forma incondizionata.
const toneClass = instance.getEnum('tone', {
  default: 'main-pills-xs-basic',
  basic: 'main-pills-basic',
  accent: 'main-pills-clear bg-cyan',
})

// `separator` è un MODIFICATORE, non un tono, ed è per questo che in Figma è un
// booleano accanto a `tone` e non un suo valore: nel kit è la classe
// `.separator`, che vale solo in coppia con uno dei due basic
// (`.main-pills-basic.separator, .main-pills-xs-basic.separator`, core.css
// 6677-6685) e solo sotto 768 — filetto grigio `8px #f0f0f3` sotto la pillola,
// `padding-bottom: 8` e lo sfondamento a tutta larghezza con i margini negativi
// da 12. Su `tone=accent` la coppia non ha regole: la classe si emette lo
// stesso — è il markup che il kit scrive — ma non rende nulla.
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
