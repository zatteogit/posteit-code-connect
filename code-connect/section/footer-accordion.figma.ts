// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=18174-432
// source=kit_posteit_current/includes-da/footer/footer-content-info.html
// component=.footer-accordion
import figma from 'figma'

const instance = figma.selectedInstance

// Il padre possiede il comportamento Bootstrap e l'ID condiviso usato dai
// `data-parent` dei figli; gli item ripetibili sono governati dallo slot.
const items = instance.getSlot('Items')

export default {
  example: figma.code`
    <div class="panel-group panel-group-unique panel-group-accordion" id="accordion-footer-info">
      ${items}
    </div>
  `,
  id: 'footer-accordion',
  metadata: {
    nestable: true,
  },
}
