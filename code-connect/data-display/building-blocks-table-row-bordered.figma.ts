// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=10663-83375
// source=kit_posteit_current/includes-da/object/pills-light-genericform-table.html
// component=.building-blocks/table/row-bordered
import figma from 'figma'

const instance = figma.selectedInstance

// Il bordato ha una colonna in meno del gemello: parte da 2.
const columns = instance.getEnum('columns', {
  '2': 2,
  '3': 3,
  '4': 4,
  '5': 5,
  '6': 6,
})

// Rispetto a `.building-blocks/table/row` qui manca il valore `striped`:
// le opzioni sono solo queste quattro (`type`) e sono tutte mappate.
// Le celle seguono le stesse regole semantiche del kit:
//   header      -> <th scope="col">
//   data        -> <td>
//   row-header  -> prima cella <th scope="row">, le altre <td>
//   footer      -> prima cella <th scope="row">, le altre <td>, dentro <tfoot>
const type = instance.getEnum('type', {
  header: 'header',
  data: 'data',
  'row-header': 'row-header',
  footer: 'footer',
})

// Come per la riga non bordata, l'hover è `.table-hover>tbody>tr:hover`
// (_base-element.scss riga 4596): nessuna classe sul <tr>.
const stateClass = instance.getEnum('state', {
  default: '',
  hover: '',
})

const cells = [
  instance.getString('Cell 1'),
  instance.getString('Cell 2'),
  instance.getString('Cell 3'),
  instance.getString('Cell 4'),
  instance.getString('Cell 5'),
  instance.getString('Cell 6'),
].slice(0, columns)

const cellsMarkup = cells
  .map((text, index) => {
    if (type === 'header') return `<th scope="col">${text}</th>`
    if ((type === 'row-header' || type === 'footer') && index === 0)
      return `<th scope="row">${text}</th>`
    return `<td>${text}</td>`
  })
  .join('')

// DIVERGENZA PRINCIPALE — da sistemare in Figma.
// Il bordo NON è una proprietà della riga. Nel kit lo produce la classe
// `table-bordered` sul <table> (_base-element.scss 4487-4494), che disegna il
// border 1px su TUTTE le celle di thead/tbody/tfoot:
//     <table class="table table-hover table-bordered"> ... </table>
// Di conseguenza l'output di questo template è byte-per-byte identico a quello
// di `.building-blocks/table/row`: non esiste alcuna classe da aggiungere al
// <tr> o alle celle. In Figma i due componenti andrebbero unificati in uno solo,
// spostando `bordered` su una property del componente Table.
//
// Altre divergenze (identiche al componente non bordato):
// - `state=hover` è una pseudo-classe CSS -> stringa vuota.
// - `type=footer` richiede il wrapper <tfoot>, non emettibile da una riga; e qui
//   la riga footer in Figma è bianca mentre nel non bordato è grigia.
export default {
  example: figma.code`<tr>${cellsMarkup}</tr>`,
  id: 'building-blocks-table-row-bordered',
  metadata: {
    nestable: true,
    props: { columns, type, state: stateClass },
  },
}
