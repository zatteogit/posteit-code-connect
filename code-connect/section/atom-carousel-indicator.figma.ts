// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=16612-4602
// source=kit_posteit_current/pages/posteit/home.shtml
// component=.atom/carousel-indicator
import figma from 'figma'

const instance = figma.selectedInstance
const state = instance.getEnum('state', {
  active: 'active',
  default: '',
})

export default {
  example: state ? figma.code`<li class="${state}"></li>` : figma.code`<li></li>`,
  id: 'atom-carousel-indicator',
  metadata: { nestable: true, props: { state } },
}
