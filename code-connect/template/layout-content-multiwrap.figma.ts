// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=18027-63
// source=kit_posteit_current/assets-da/core/css/dls/_base-element.scss
// component=.layout/content-multiwrap
import figma from 'figma'

const instance = figma.selectedInstance
const wraps = instance.getSlot('wraps')
const pattern = instance.getEnum('pattern', {
  '01': 'pattern-01',
  '02': 'pattern-02',
})

// Nel kit le onde sono ::before e ::after del contenitore: non sono figli
// authorable e non devono entrare nello slot. wraps rappresenta esclusivamente
// le fasce .content-wrap comprese fra i due pseudo-elementi.
export default {
  example: figma.code`
    <div class="content content-multiwrap content-multiwrap-pattern ${pattern}" id="content-main">
      ${wraps}
    </div>
  `,
  id: 'layout-content-multiwrap',
  metadata: { nestable: true, props: { pattern } },
}
