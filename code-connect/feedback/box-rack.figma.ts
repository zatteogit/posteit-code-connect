// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2250-6420
// source=kit_posteit_current/includes-da/object/pills-light-genericform-list.html
// component=Box-Rack
import figma from 'figma'

const instance = figma.selectedInstance

// L'elenco di documenti scaricabili: nel kit è una `<ul class="list-file">` che
// contiene le righe `.box-rack` (pills-light-genericform-list.html righe 83-121).
// La classe di famiglia sta sull'<ul>, non sul <li> — stesso principio già
// documentato per `List/Default` in code-connect/display.
//
// ATTENZIONE — varianti breakpoint.
// Il responsive è nelle utility già presenti sulle righe (`flex-column
// flex-sm-row`, `justify-content-sm-start`): la lista non ha classi per
// breakpoint. Tutti e cinque i valori mappano quindi a stringa vuota — mappati
// TUTTI, così nessuno resta `undefined` — e la property resta esposta in
// metadata.props perché l'informazione di layout non si perda.
const breakpoint = instance.getEnum('breakpoint', {
  lg: '',
  md: '',
  sm: '',
  xs: '',
  all: '',
})

// Le righe sono istanze figlie ripetute di `box-rack-item`, già mappato: le
// risolvo per id Code Connect — condividono il nome del layer, quindi
// `findConnectedInstance` restituirebbe sempre la prima. `executeTemplate()`
// torna `ResultSection[]`: le sezioni vanno solo interpolate, mai concatenate
// con `+` o `.join()`.
const items = instance.findConnectedInstances((node) => node.codeConnectId() === 'box-rack-item')

function itemAt(index: number) {
  const item = items[index]
  if (item && item.type === 'INSTANCE') {
    return item.executeTemplate().example
  }
  return ''
}

const item1 = itemAt(0)
const item2 = itemAt(1)
const item3 = itemAt(2)
const item4 = itemAt(3)

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) IL NOME È INCOERENTE CON IL FIGLIO. Il contenitore si chiama `Box-Rack` con
//    l'iniziale maiuscola e il trattino, il figlio `box-rack-item` tutto
//    minuscolo; e nessuno dei due segue la convenzione `.atom/…` /
//    `.building-blocks/…` usata nel resto della libreria. Da uniformare.
// 2) IL NOME È ANCHE FUORVIANTE: `.box-rack` nel DLS è la RIGA (il blocco con
//    sfondo, _base-element.scss 3818-3826), non l'elenco. Questo componente
//    emette la `<ul class="list-file">` che le contiene. Il nome giusto sarebbe
//    qualcosa come `list/file`.
// 3) IL NUMERO DI RIGHE È FISSO NEL DISEGNO. Non essendoci uno slot, risolvo fino
//    a quattro istanze figlie, quante ne mostra l'esempio più lungo del kit. Se
//    in Figma ce ne sono di più, le successive NON vengono emesse. Serve una
//    property SLOT `Items`, come su `List/Default`.
// 4) `list-black` e `list-tailback` — che nel kit accompagnano `list-file` in
//    metà delle occorrenze (riga 130: `class="list-file list-black list-tailback
//    mt-2"`) e cambiano colore dei link e rientro del testo a capo — non hanno
//    property in Figma. Emetto la sola classe base.
export default {
  example: figma.code`<ul class="list-file">${item1}${item2}${item3}${item4}</ul>`,
  id: 'box-rack',
  metadata: {
    nestable: true,
    props: { breakpoint },
  },
}
