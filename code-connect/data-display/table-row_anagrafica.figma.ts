// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=20359-715
// source=kit_posteit_current/includes-da/object/pills-light-genericform-table.html
// component=table-row_anagrafica
import figma from 'figma'

const instance = figma.selectedInstance

// La riga della tabella «Anagrafica clienti» (righe 19-53): quattro colonne con
// le larghezze di quella tabella, che è la ragione per cui la specializzazione
// esiste. I testi non sono property: sono le righe d'esempio del kit.
const row = instance.getEnum('type', {
  header: figma.code`<tr><th scope="col">ID</th><th scope="col">Nome</th><th scope="col">Cognome</th><th scope="col">Username</th></tr>`,
  data: figma.code`<tr><td>1</td><td>Mario</td><td>Verdi</td><td>mario.verdi</td></tr>`,
})

export default {
  example: figma.code`${row}`,
  id: 'table-row_anagrafica',
  metadata: { nestable: true },
}
