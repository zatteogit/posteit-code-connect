// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=23325-141765
// source=kit_posteit_current/pages/posteit/brand.shtml
// component=content-campaign
import figma from 'figma'

const instance = figma.selectedInstance

// La fascia della campagna: il banner `.campaign-alfa` dentro un pannello
// trasparente (`.main-pills-basic`). È una composizione già pronta su
// `content-panel`, una variante per banda: l'asse `breakpoint` porta solo la
// resa, e il codice è quello della `content-panel` annidata.
const inner = instance.findConnectedInstances((node) => node.codeConnectId() === 'content-panel')
const corpo = inner.length ? inner[0].executeTemplate().example : ''

export default {
  example: figma.code`${corpo}`,
  id: 'content-campaign',
  metadata: {
    nestable: true,
  },
}
