// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=11820-284
// source=kit_posteit_current/includes-da/object/pills-light-genericform-bar.html
// component=progress-bar-item
import figma from 'figma'

const instance = figma.selectedInstance

const color = instance.getEnum('tone', {
  yellow: '#fbcd45',
  orange: '#f0873c',
  'blue-light': '#458cfb',
  'blue-dark': '#0047bb',
})

const isExtra = instance.getEnum('kind', {
  standard: false,
  extra: true,
})

const value = instance.getString('value')
const label = instance.getString('label')

// `value` is semantic. Standard segments use it as a percentage; the extra
// segment is structurally fixed at 55px by the DLS and reserves 60px with its
// 5px offset. Its gradient and divider are CSS (`progress-bar-extra`/::before),
// not additional DOM nodes.
export default {
  example: figma.code`<div class="progress-bar${
    isExtra ? ' progress-bar-extra' : ''
  }" aria-label="${label}" role="progressbar" aria-valuenow="${value}" aria-valuemin="0" aria-valuemax="100" style="width: ${
    isExtra ? '55px' : value + '%'
  }; background-color: ${color}">${label} pari al ${value}%</div>`,
  id: 'progress-bar-item',
  metadata: {
    nestable: true,
    props: { color, isExtra, value, label },
  },
}
