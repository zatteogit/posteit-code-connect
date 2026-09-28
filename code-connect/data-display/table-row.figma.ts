// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=24299-177505
// source=kit_posteit_current/includes-da/object/pills-light-genericform-table.html
// component=table-row
import figma from 'figma'

const instance = figma.selectedInstance

// La riga del kit non ha classi: è un <tr> con le sue celle. Le celle stanno nello
// SLOT `Cells`, una `.table-cell` per colonna, e ognuna emette il proprio <th> o <td>:
// qui si avvolgono e basta. `getSlot` torna ResultSection[], che si interpola e non si
// concatena. Sostituisce i cinque set costruiti su una tabella sola (anagrafica,
// anagrafica trasposta, pacchetti, pianeti, poster), rimossi il 28/09.
const cells = instance.getSlot('Cells')

export default {
  example: figma.code`<tr>${cells}</tr>`,
  id: 'table-row',
  metadata: { nestable: true },
}
