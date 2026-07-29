// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=9175-59572
// source=kit_posteit_current/assets-da/core/css/dls/_base-element.scss
// component=button/default/on-light
import figma from 'figma'

const instance = figma.selectedInstance

const label = instance.getString('Label Text')

// .btn-xs esiste nel DLS (riga 2578); la size "default" non porta classe.
const sizeClass = instance.getEnum('Size', {
  default: '',
  xs: 'btn-xs',
})

const typeClass = instance.getEnum('Type', {
  primary: 'btn-primary',
  secondary: 'btn-secondary',
})

// hover/pressed nel kit sono pseudo-classi CSS (:hover / :active), non hanno
// una classe dedicata: mappano a stringa vuota. Solo disabled ha `.disabled`.
const stateClass = instance.getEnum('State', {
  enabled: '',
  hover: '',
  pressed: '',
  disabled: 'disabled',
})

const hasIcon = instance.getBoolean('Has Icon')
const icon = hasIcon ? instance.getInstanceSwap('Icon Type') : null
let iconCode
if (icon && icon.type === 'INSTANCE') {
  iconCode = icon.executeTemplate().example
}

// Ordine classi allineato al markup del kit: btn, size, state, type
// (es. "btn btn-xs btn-primary", "btn disabled btn-primary").
const classes = ['btn', sizeClass, stateClass, typeClass].filter(Boolean).join(' ')

export default {
  example: figma.code`<a class="${classes}" href="#" title="${label}">${
    iconCode ? figma.code`<span class="icon">${iconCode}</span>` : ''
  }${label}</a>`,
  id: 'button-default-on-light',
  metadata: {
    nestable: true,
    props: { size: sizeClass, type: typeClass, state: stateClass },
  },
}
