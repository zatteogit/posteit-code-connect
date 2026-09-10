// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=18027-63
// source=kit_posteit_current/assets-da/core/css/dls/_base-element.scss
// component=.content-multiwrap
import figma from 'figma'

const instance = figma.selectedInstance
const wraps = instance.getSlot('wraps')
// Misurato sul kit: `content-multiwrap` compare 68 volte e la coppia
// `content-multiwrap-pattern pattern-0N` solo 12 (11 volte `01`, 1 volta `02`).
// Le due classi vanno quindi insieme dentro il valore dell'asse, non nel markup
// fisso: emetterle sempre le scriveva su 56 fasce che nel kit non le hanno.
const pattern = instance.getEnum('pattern', {
  '01': 'content-multiwrap-pattern pattern-01',
  '02': 'content-multiwrap-pattern pattern-02',
  none: '',
})

// Nel kit le onde sono ::before e ::after del contenitore: non sono figli
// authorable e non devono entrare nello slot. wraps rappresenta esclusivamente
// le fasce .content-wrap comprese fra i due pseudo-elementi.
export default {
  example: figma.code`
    <div class="content content-multiwrap ${pattern}" id="content-main">
      ${wraps}
    </div>
  `,
  id: 'layout-content-multiwrap',
  metadata: { nestable: true, props: { pattern } },
}
