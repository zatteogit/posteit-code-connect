// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=9175-59885
// source=kit_posteit_current/assets-da/core/css/dls/_base-element.scss
// component=button/icon/on-light
import figma from 'figma'

const instance = figma.selectedInstance

// Bottone sola-icona: nel kit è `.btn.btn-cta` (riga 2636), che azzera il
// margin-right dell'icona interna.
const sizeClass = instance.getEnum('Size', {
  default: '',
  xs: 'btn-xs',
})

// `tertiary` in Figma corrisponde a `.btn-default` nel kit: sfondo e bordo
// trasparenti (riga 2684), che è il terzo livello di gerarchia.
const typeClass = instance.getEnum('Type', {
  primary: 'btn-primary',
  secondary: 'btn-secondary',
  tertiary: 'btn-default',
})

const stateClass = instance.getEnum('State', {
  enabled: '',
  hover: '',
  pressed: '',
  disabled: 'disabled',
})

const icon = instance.getInstanceSwap('Icon Type')
let iconCode
if (icon && icon.type === 'INSTANCE') {
  iconCode = icon.executeTemplate().example
}

const classes = ['btn', sizeClass, 'btn-cta', stateClass, typeClass].filter(Boolean).join(' ')

// Il nome accessibile arriva dal <title> dentro l'<svg> dello sprite, che è
// responsabilità del template dell'icona: qui non va aggiunto un title fisso.
export default {
  example: figma.code`<a class="${classes}" href="#"><span class="icon">${iconCode}</span></a>`,
  id: 'button-icon-on-light',
  metadata: {
    nestable: true,
    props: { size: sizeClass, type: typeClass, state: stateClass },
  },
}
