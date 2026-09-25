// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=20371-744
// source=kit_posteit_current/includes-da/object/pills-light-genericform-table.html
// component=table-row_poster
import figma from 'figma'

const instance = figma.selectedInstance

// La tabella «Disponibilità poster» (righe 591-640): un'intestazione con una
// cella su tre colonne e due gruppi in `<tbody>` separati. `lead-cell` è la
// cella del gruppo, alta quanto il gruppo (`rowspan="3"`), e nel markup sta
// dentro la prima riga del gruppo; `row-cont` è una riga dentro il gruppo.
const row = instance.getEnum('type', {
  header: figma.code`<tr><th scope="col" id="name-poster">Nome poster</th><th scope="col" id="color-poster">Colore</th><th colspan="3" id="formati-poster" scope="colgroup">Formati disponibili</th></tr>`,
  'row-cont': figma.code`<tr><th headers="table-header-03 color-poster" id="table-header-a2">Bianco e nero</th><td headers="table-header-03 table-header-a2 formati-poster">A1</td><td headers="table-header-03 table-header-a2 formati-poster">A2</td><td headers="table-header-03 table-header-a2 formati-poster">A3</td></tr>`,
  'lead-cell': figma.code`<th rowspan="3" headers="name-poster" id="table-header-03">Zodiac</th>`,
})

export default {
  example: figma.code`${row}`,
  id: 'table-row_poster',
  metadata: { nestable: true },
}
