// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=11696-282
// source=kit_posteit_current/assets-da/core/css/core.css
// component=building-blocks/link/lever
import figma from 'figma'

const instance = figma.selectedInstance

const label = instance.getString('Label Text')

// `.link-lever` vive dentro una lista orizzontale: la classe `active` va anche
// sul relativo <li>, che è responsabilità del contenitore e non dell'atomo.
// Hover è una pseudo-classe CSS; l'active, invece, è l'unico stato persistente
// del link e il relativo selettore vince anche quando il mouse è sopra il link.
const stateClass = instance.getEnum('State', {
  enabled: '',
  hover: '',
  active: 'active',
})

const hasIcon = instance.getBoolean('Has icon')
const icon = hasIcon ? instance.getInstanceSwap('Icon Type') : null
let iconCode
if (icon && icon.type === 'INSTANCE') {
  iconCode = icon.executeTemplate().example
}
const iconMarkup = iconCode ? figma.code`<span class="icon">${iconCode}</span>` : ''

const classes = ['link-lever', stateClass].filter(Boolean).join(' ')

export default {
  example: figma.code`<a class="${classes}" href="#" title="${label}">${iconMarkup}${label}</a>`,
  id: 'link-lever',
  metadata: {
    nestable: true,
    props: { state: stateClass, hasIcon },
  },
}
