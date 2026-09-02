// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=18086-4848
// source=kit_posteit_current/includes-da/footer/footer-content-info.html
// component=footer-link
import figma from 'figma'

const instance = figma.selectedInstance
const label = instance.getString('Label')
const href = instance.getString('Href')
const title = instance.getString('Title')

export default {
  example: figma.code`<li><a href="${href}" title="${title}">${label}</a></li>`,
  id: 'footer-link',
  metadata: { nestable: true },
}
