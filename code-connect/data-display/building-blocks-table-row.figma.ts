// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=10663-13760
// source=kit_posteit_current/includes-da/object/pills-light-genericform-table.html
// component=.building-blocks/table/row
import figma from 'figma'

const instance = figma.selectedInstance

// Numero di celle da emettere. Tutti e quattro i valori della variante Figma
// sono mappati: un valore non mappato tornerebbe `undefined` a runtime.
const columns = instance.getEnum('columns', {
  '3': 3,
  '4': 4,
  '5': 5,
  '6': 6,
})

// Nel kit la differenza fra i tipi di riga NON sta in una classe sul <tr> — non
// esiste nessuna classe di riga nel DLS — ma nell'elemento usato per le celle:
//   header      -> <th scope="col">  (_base-element.scss 4578-4586: sfondo grigio
//                  + border-bottom su .table>thead>tr>th)
//   data        -> <td>
//   row-header  -> prima cella <th scope="row"> (grigia via .table>tbody>tr>th,
//                  riga 4578), le altre <td>
//   striped     -> markup IDENTICO a `data`: lo zebrato lo fa
//                  `.table-striped>tbody>tr:nth-of-type(2n+1)` (riga 4592), cioè
//                  una classe sul <table> + la posizione della riga.
//   footer      -> prima cella <th scope="row">, le altre <td>, il tutto dentro
//                  <tfoot> (riga 4580: .table>tfoot>tr>th ha lo sfondo grigio).
// Vedi DIVERGENZE in fondo al file per striped e footer.
const type = instance.getEnum('type', {
  header: 'header',
  data: 'data',
  'row-header': 'row-header',
  striped: 'striped',
  footer: 'footer',
})

// Nel kit l'hover è la pseudo-classe `.table-hover>tbody>tr:hover` (riga 4596),
// applicata dalla classe `table-hover` sul <table>: sul <tr> non c'è nessuna
// classe. Entrambi i valori mappano a stringa vuota.
const stateClass = instance.getEnum('state', {
  default: '',
  hover: '',
})

// I testi sono property TEXT semplici: `.slice` scarta quelli non usati dalla
// variante `columns` corrente.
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

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) `type=striped` non è una proprietà della riga: nel kit lo zebrato nasce da
//    `table-striped` sul <table> e dalla parità della riga. Questa variante
//    produce lo stesso identico markup di `type=data`. Andrebbe spostata sul
//    componente Table (accanto a `table-hover` / `table-bordered`).
// 2) `type=footer` richiede il wrapper <tfoot>, che è un livello sopra la riga e
//    un template di riga non può emettere. Inoltre in Figma la riga footer del
//    componente NON bordato è grigia per intero, mentre nel CSS solo il <th>
//    prende lo sfondo (`.table>tfoot>tr>th`): le <td> restano bianche. Nel
//    componente `row-bordered` la stessa riga footer è invece bianca — i due
//    componenti Figma non sono coerenti fra loro.
// 3) `state=hover` non ha controparte nel markup (pseudo-classe CSS): mappato a
//    stringa vuota. Utile in Figma per la documentazione, inerte nel codice.
export default {
  example: figma.code`<tr>${cellsMarkup}</tr>`,
  id: 'building-blocks-table-row',
  metadata: {
    nestable: true,
    props: { columns, type, state: stateClass },
  },
}
