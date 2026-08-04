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
const toneClass = instance.getEnum('tone', {
  default: 'main-pills-xs-basic',
  accent: 'main-pills-clear bg-cyan',
})

// Il breakpoint governa esclusivamente la resa Figma: nel kit è il CSS sullo
// stesso markup a cambiare padding e superficie. Mappo tutti i valori per non
// lasciare `undefined` nei metadata.
const breakpoint = instance.getEnum('breakpoint', {
  lg: '',
  md: '',
  sm: '',
  xs: '',
})

export default {
  example: figma.code`
    <div class="main-pills ${toneClass}">
      <div class="main-pills-wrap">${content}</div>
    </div>
  `,
  id: 'main-pills',
  metadata: {
    nestable: true,
    props: { tone: toneClass, breakpoint },
  },
}
