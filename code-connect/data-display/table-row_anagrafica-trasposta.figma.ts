// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=20366-676
// source=kit_posteit_current/includes-da/object/pills-light-genericform-table.html
// component=table-row_anagrafica-trasposta
import figma from 'figma'

const instance = figma.selectedInstance

// La riga della tabella «Anagrafica clienti» trasposta (righe 91-118):
// l'intestazione è la prima cella della riga, `<th scope="row">`.
const row = instance.getEnum('type', {
  'row-header': figma.code`<tr><th scope="row">Nome</th><td>Francesco</td><td>Alessandro</td><td>Mario</td></tr>`,
})

export default {
  example: figma.code`${row}`,
  id: 'table-row_anagrafica-trasposta',
  metadata: { nestable: true },
}
