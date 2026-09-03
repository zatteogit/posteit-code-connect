// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=17982-61
// source=kit_posteit_current/assets-da/vendor/bootstrap/css/bootstrap.css
// component=.layout-grid-column
import figma from 'figma'

const instance = figma.selectedInstance
const content = instance.getSlot('content')
const classes = instance.getEnum('recipe', {
  full: 'col-xs-12',
  half: 'col-xs-12 col-sm-6',
  third: 'col-xs-12 col-sm-6 col-md-4',
  quarter: 'col-xs-12 col-sm-6 col-md-3',
  wide: 'col-xs-12 col-sm-8',
  narrow: 'col-xs-12 col-sm-4',
  centered: 'col-md-10 col-md-push-1',
  'full-desktop': 'col-sm-12',
})

export default {
  example: figma.code`<div class="${classes}">${content}</div>`,
  id: 'layout-grid-column',
  metadata: { nestable: true, props: { recipe: classes } },
}
