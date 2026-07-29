// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=9187-15713
// source=kit_posteit_current/assets-da/core/css/dls/_base-element.scss
// component=link/default
import figma from 'figma'

const instance = figma.selectedInstance

const label = instance.getString('Label Text')

// Nel kit il link ha UNA SOLA dimensione: `.btn.btn-link` (riga 2949) ha
// specificità 0,2,0 e viene dopo `.btn-xs` (riga 2578, 0,1,0), quindi
// sovrascrive font-size, line-height, height e padding — su un btn-link la
// classe `btn-xs` è inerte.
// La variante Figma `Size` (default 28px / lg 34px) non aveva controparte ed è
// stata rimossa dalla libreria: il set ora ha il solo asse `State`.

// hover nel kit è la pseudo-classe `.btn.btn-link:hover` (underline): nessuna classe.
const stateClass = instance.getEnum('State', {
  enabled: '',
  hover: '',
})

// Le due posizioni condividono un unico INSTANCE_SWAP `Icon Type`.
const icon = instance.getInstanceSwap('Icon Type')
let iconCode
if (icon && icon.type === 'INSTANCE') {
  iconCode = icon.executeTemplate().example
}
const iconMarkup = iconCode ? figma.code`<span class="icon">${iconCode}</span>` : ''

const hasLeadingIcon = instance.getBoolean('Has Leading Icon')
const hasTrailingIcon = instance.getBoolean('Has Trailing Icon')

// Forma dominante nel kit: `btn btn-xs btn-default btn-link` (32 occorrenze,
// contro 2 senza btn-xs). Riproduco l'idioma di casa anche se btn-xs è inerte.
const classes = ['btn', 'btn-xs', 'btn-default', 'btn-link', stateClass]
  .filter(Boolean)
  .join(' ')

export default {
  example: figma.code`<a class="${classes}" href="#" title="${label}">${
    hasLeadingIcon ? iconMarkup : ''
  }${label}${hasTrailingIcon ? iconMarkup : ''}</a>`,
  id: 'link-default',
  metadata: { nestable: true },
}
