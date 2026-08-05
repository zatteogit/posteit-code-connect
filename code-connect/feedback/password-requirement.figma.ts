// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=11861-10755
// source=kit_posteit_current/includes-da/object/pills-light-genericform-otherelements.html
// component=password/requirement
import figma from 'figma'

const instance = figma.selectedInstance

const text = instance.getString('Text')
const state = instance.getEnum('state', {
  met: 'met',
  unmet: 'unmet',
})

const isMet = state === 'met'
const boxClass = isMet ? 'box-green' : 'box-grey'
const stateBlock = isMet
  ? figma.code`<div class="object-state state-success"><span class="fs-small" role="alert"><span class="sr-only">Criterio di sicurezza soddisfatto: </span>${text}</span></div>`
  : figma.code`<div><span class="fs-small" role="alert"><span class="sr-only">Criterio di sicurezza non soddisfatto: </span>${text}</span></div>`

export default {
  example: figma.code`
    <div class="box-rack box-small ${boxClass} m-0">
      <div class="box-heading">${stateBlock}</div>
    </div>
  `,
  id: 'password-requirement',
  metadata: {
    nestable: true,
    props: { state },
  },
}
