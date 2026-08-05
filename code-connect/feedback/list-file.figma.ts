// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=11867-10704
// source=kit_posteit_current/includes-da/object/pills-light-genericform-list.html
// component=list/file
import figma from 'figma'

const instance = figma.selectedInstance

// Il contenitore corrisponde alla <ul>. Le righe non sono un numero fisso:
// la property SLOT conserva qualsiasi sequenza di istanze `list/file/item`.
const items = instance.getSlot('Items')

export default {
  example: figma.code`<ul class="list-file">${items}</ul>`,
  id: 'list-file',
  metadata: { nestable: true },
}
