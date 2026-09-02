// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=17985-1257
// source=kit_posteit_current/includes-da/object/forms-vol-example-00.html
// component=form-fieldset
import figma from 'figma'

const instance = figma.selectedInstance
const legendText = instance.getString('Legend')
const content = instance.getSlot('Content')
const separator = instance.getBoolean('separator')
const legendClass = instance.getEnum('legend', {
  'sr-only': 'sr-only',
  'label-like': 'label-like',
})

export default {
  example: figma.code`
    <fieldset${separator ? ' class="separator"' : ''}>
      <legend class="${legendClass}">${legendText}</legend>
      ${content}
    </fieldset>
  `,
  id: 'form-fieldset',
  metadata: { nestable: true, props: { legend: legendClass, separator } },
}
