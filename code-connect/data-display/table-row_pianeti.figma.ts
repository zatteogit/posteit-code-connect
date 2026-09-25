// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=20371-679
// source=kit_posteit_current/includes-da/object/pills-light-genericform-table.html
// component=table-row_pianeti
import figma from 'figma'

const instance = figma.selectedInstance

// La tabella «Marte / Venere» (righe 478-514): intestazione a due piani con
// `colgroup`. `lead-cell` non è una riga ma la cella vuota alta due righe
// (`<td rowspan="2"></td>`) che apre il primo piano: nel markup sta dentro il
// `<tr>` di `colgroup-header`.
const row = instance.getEnum('type', {
  'colgroup-header': figma.code`<tr><td rowspan="2"></td><th colspan="2" scope="colgroup" id="table-header-01">Marte</th><th colspan="2" scope="colgroup" id="table-header-02">Venere</th></tr>`,
  subheader: figma.code`<tr><th scope="col" headers="table-header-01">Prodotto</th><th scope="col" headers="table-header-01">Venduto</th><th scope="col" headers="table-header-02">Prodotto</th><th scope="col" headers="table-header-02">Venduto</th></tr>`,
  'row-header': figma.code`<tr><th scope="row">Teddy Bears</th><td>50.000</td><td>30.000</td><td>100.000</td><td>80.000</td></tr>`,
  'lead-cell': figma.code`<td rowspan="2"></td>`,
})

// DIVERGENZE — il kit scrive «Vemduto» nella quarta sottocolonna (riga 492): è
// un refuso del kit, e qui emetto «Venduto».
export default {
  example: figma.code`${row}`,
  id: 'table-row_pianeti',
  metadata: { nestable: true },
}
