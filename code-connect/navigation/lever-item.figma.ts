// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=18130-2973
// source=kit_posteit_current/pages/posteit/brand.shtml
// component=navigation/lever-item
import figma from 'figma'

const instance = figma.selectedInstance
const link = instance.findConnectedInstance('link-lever')
const linkCode = link && link.type === 'INSTANCE' ? link.executeTemplate().example : ''

// Il wrapper `<li>` è deliberatamente separato da link/lever: appartiene alla
// semantica della lista, mentre etichetta, icona e stato restano nell'atomo.
export default {
  example: figma.code`<li>${linkCode}</li>`,
  id: 'navigation-lever-item',
  metadata: { nestable: true },
}
