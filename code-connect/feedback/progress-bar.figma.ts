// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=11822-290
// source=kit_posteit_current/includes-da/object/pills-light-genericform-bar.html
// component=progress-bar
import figma from 'figma'

const instance = figma.selectedInstance

const layoutClass = instance.getEnum('layout', {
  single: 'progress progress-rounded',
  overlap: 'progress progress-multiple progress-rounded',
  'overlap-extra':
    'progress progress-multiple progress-extra-content progress-rounded',
})

// Order is semantic: later segments cover earlier ones; in overlap-extra the
// unique `kind=extra` item must be last. Figma slots cannot enforce cardinality,
// so the 1–3 constraint is documented and verified by the B-04 census.
const segments = instance.getSlot('Segments')

export default {
  example: figma.code`<div class="${layoutClass}">${segments}</div>`,
  id: 'progress-bar',
  metadata: {
    nestable: true,
    props: { layoutClass, segments },
  },
}
