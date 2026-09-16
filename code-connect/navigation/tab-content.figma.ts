// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=17988-112551
// source=kit_posteit_current/includes-da/object/pills-light-infotabs.html
// component=.tab-content
import figma from 'figma'

const instance = figma.selectedInstance
const panels = instance.getSlot('Panels')
const vertical = instance.getBoolean('vertical')

export default {
  example: figma.code`<div class="tab-content${vertical ? ' vertical-tab-content vertical-tab-content-right' : ''}">${panels}</div>`,
  id: 'tab-content',
  metadata: { nestable: true, props: { vertical } },
}
