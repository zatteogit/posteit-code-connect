// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=17982-72
// source=kit_posteit_current/assets-da/core/css/dls/_base-element.scss
// component=.layout/grid-row
import figma from 'figma'

const instance = figma.selectedInstance
const columns = instance.getSlot('columns')
const classes = instance.getEnum('recipe', {
  default: 'row',
  spaced: 'row row-space',
  fixed: 'row row-fix',
  'spaced-fixed': 'row row-space row-fix',
  'card-group': 'row row-group row-fix',
})

export default {
  example: figma.code`<div class="${classes}">${columns}</div>`,
  id: 'layout-grid-row',
  metadata: { nestable: true, props: { recipe: classes } },
}
