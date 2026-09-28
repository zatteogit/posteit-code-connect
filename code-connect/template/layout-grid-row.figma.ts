// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=17982-72
// source=kit_posteit_current/assets-da/core/css/dls/_base-element.scss
// component=.grid-row
import figma from 'figma'

const instance = figma.selectedInstance
const columns = instance.getSlot('columns')
const classes = instance.getEnum('recipe', {
  // `base` e non `default`: in questo file «default» e' riservato a chi nel kit
  // ha davvero una classe che finisce in `-default` (PIANO.md). Il caso base di
  // un ramo si chiama `base`, ed e' il nome che il set porta.
  base: 'row',
  spaced: 'row row-space',
  fixed: 'row row-fix',
  'spaced-fixed': 'row row-space row-fix',
  'card-group': 'row row-group row-fix',
})

// L'asse `breakpoint` NON cambia il markup: la `.row` e' la stessa a ogni banda, e a impilare a xs sono le
// colonne `col-xs-12`, non la riga. In Figma serve perche' una soglia di wrap a xs non esiste (la board va da 360
// a 767): la variante `xs` porta lo slot verticale. Si legge qui per dichiarare che e' stato visto.
instance.getEnum('breakpoint', { xs: '', 'sm-md-lg': '' })

export default {
  example: figma.code`<div class="${classes}">${columns}</div>`,
  id: 'layout-grid-row',
  metadata: { nestable: true, props: { recipe: classes } },
}
