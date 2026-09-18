// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=17996-2650
// source=kit_posteit_current/includes-da/navigation/right-side-offcanvas.html
// component=.offcanvas-item
import figma from 'figma'

const instance = figma.selectedInstance
const content = instance.getSlot('Content')

export default {
  example: figma.code`<div class="side-offcanvas-obj">${content}</div>`,
  id: 'offcanvas-item',
  metadata: { nestable: true },
}
