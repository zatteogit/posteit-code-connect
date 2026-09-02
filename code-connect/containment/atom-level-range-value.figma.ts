// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=609-5107
// source=kit_posteit_current/assets-da/core/css/dls/_base-element.scss
// component=building-blocks/level-range/value
import figma from 'figma'

const instance = figma.selectedInstance

// `.level-range .level-value.active` (riga 3619) mette il semibold e il pallino
// via ::before. Lo stato "default" non porta classe.
const stateClass = instance.getEnum('state', {
  active: 'active',
  default: '',
})

// Il testo del valore corrisponde a `.level-range .level-value span` (riga 3614).
// La property TEXT `value` è stata aggiunta al componente Figma, che prima non
// la esponeva.
const value = instance.getString('value')

const classes = ['level-value', stateClass].filter(Boolean).join(' ')

// Il <li> presuppone il contenitore `<ul class="level-range list-inline">`.
export default {
  example: figma.code`<li class="${classes}"><span>${value}</span></li>`,
  id: 'atom-level-range-value',
  metadata: {
    nestable: true,
    props: { state: stateClass },
  },
}
