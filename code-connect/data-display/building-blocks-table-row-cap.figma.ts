// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=13761-702
// source=kit_posteit_current/pages/posteit-area/cerca/cerca-risultati-luoghi.shtml
// component=.building-blocks/table/row-cap
import figma from 'figma'

const instance = figma.selectedInstance

// La riga della tabella CAP di `cerca-risultati-luoghi`. **Nel markup è identica
// a `.building-blocks/table/row` con `columns=4`**: stesse celle, stessi tag,
// nessuna classe propria. Esiste come componente a parte per una ragione che
// vive solo in Figma — le larghezze di colonna.
//
// ⚠ PERCHÉ NON BASTAVA UNA VARIANTE. Il kit non dichiara `table-layout`, quindi
// le colonne sono **proporzionali al contenuto**: 27,42 / 33,52 / 19,05 / 20,00 %,
// costanti alle quattro bande (sono le larghezze intrinseche, contenuto + 48 di
// padding, somma 603,56). Figma invece divide lo spazio libero fra i figli
// `FILL` in parti **uguali** e butta via le basi — provato: due celle portate a
// 370,2 e 429,8 e poi messe a `FILL` escono 400,5 e 400,5. Una proporzione, che
// è ciò che fa `table-layout: auto`, non è esprimibile con l'auto-layout; e
// `width`/`minWidth`/`maxWidth` non si scrivono dentro un'istanza. L'unico
// carrier che resta è una variabile per modo su una main dedicata, ed è questa.
//
// Ne discende che **nel codice questo componente non ha niente di proprio**: le
// larghezze le calcola il browser. Il template emette la stessa riga del
// gemello, ed è corretto che sia così.
const columns = instance.getEnum('columns', {
  '4': 4,
})

const type = instance.getEnum('type', {
  header: 'header',
  striped: 'striped',
  data: 'data',
})

const stateClass = instance.getEnum('state', {
  default: '',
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
  .map((text) => (type === 'header' ? `<th scope="col">${text}</th>` : `<td>${text}</td>`))
  .join('')

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) `type=striped` NON È UNA PROPRIETÀ DELLA RIGA, qui come sul gemello: lo
//    zebrato nasce da `table-striped` sul `<table>` e dalla parità della riga
//    (core.css `.table-striped>tbody>tr:nth-of-type(2n+1)`). Questa variante
//    produce lo stesso identico markup di `data`.
// 2) SEI PROPERTY TEXT PER QUATTRO COLONNE. `Cell 5` e `Cell 6` esistono ma
//    `columns` ha il solo valore `4`: due property che non possono essere
//    emesse. Sono l'eredità del componente da cui questo è stato derivato.
// 3) IL NOME LEGA IL COMPONENTE A UNA PAGINA. `row-cap` dice dove è stato
//    visto — la tabella dei CAP — non com'è fatto. Se un'altra tabella avesse
//    le stesse proporzioni, nessuno lo troverebbe.
export default {
  example: figma.code`<tr>${cellsMarkup}</tr>`,
  id: 'building-blocks-table-row-cap',
  metadata: {
    nestable: true,
    props: { columns, type, state: stateClass },
  },
}
