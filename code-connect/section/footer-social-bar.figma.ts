// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=18087-4936
// source=kit_posteit_current/includes-da/footer/footer-content-info.html
// component=.footer-social-bar
import figma from 'figma'

const instance = figma.selectedInstance
const items = instance.getSlot('Items')
const layout = instance.getEnum('layout', {
  horizontal: '',
  'horizontal-padded': ' pt-3 p-sm-0',
  vertical: ' flex flex-column',
})

export default {
  example: figma.code`<ul class="social-bar${layout}">${items}</ul>`,
  id: 'footer-social-bar',
  metadata: { nestable: true, props: { layout } },
}
