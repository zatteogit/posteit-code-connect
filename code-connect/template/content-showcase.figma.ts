// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=23325-141278
// source=kit_posteit_current/pages/posteit/brand.shtml
// component=content-showcase
import figma from 'figma'

const instance = figma.selectedInstance

// La fascia vetrina: una composizione già pronta, una variante per banda,
// costruita su `content` con dentro il pannello della vetrina
// (pills-light-showcase-left / -right). L'asse `breakpoint` porta solo la resa
// per banda: nel markup la fascia è una sola. Il codice è quello del `content`
// annidato, che ha il suo template.
const inner = instance.findConnectedInstances((node) => node.codeConnectId() === 'layout-content')
const corpo = inner.length ? inner[0].executeTemplate().example : ''

export default {
  example: figma.code`${corpo}`,
  id: 'content-showcase',
  metadata: {
    nestable: true,
  },
}
