// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=6255-190657
// source=kit_posteit_current/pages/ui-elements-components.shtml
// component=breadcrumbs
import figma from 'figma'

const instance = figma.selectedInstance

// Il percorso di navigazione: nel kit è una LISTA ORDINATA
//   <ol class="breadcrumb breadcrumb-xs-trim-a breadcrumb-sm-trim-a breadcrumb-md-trim-b">
// (ui-elements-components.shtml riga 59). L'`<ol>` non è casuale: l'ordine delle
// voci è informazione, non presentazione.
//
// Le tre classi `breadcrumb-*-trim-*` governano il troncamento per breakpoint e
// sono presenti su TUTTE E 38 le occorrenze del kit, sempre con gli stessi
// valori: le emetto come parte del componente — vedi DIVERGENZE punto 2.
//
// Le voci sono istanze figlie ripetute di `.atom/breadcrumbs-item`, già mappato:
// le risolvo per id Code Connect — condividono il nome del layer, quindi
// `findConnectedInstance` restituirebbe sempre la prima. `executeTemplate()`
// torna `ResultSection[]`: le sezioni vanno solo interpolate, mai concatenate
// con `+` o `.join()`.
const items = instance.findConnectedInstances(
  (node) => node.codeConnectId() === 'atom-breadcrumbs-item',
)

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
const item5 = itemAt(4)

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) IL COMPONENTE NON HA NESSUNA PROPERTY. Né il numero di livelli né il
//    troncamento sono configurabili. Risolvo fino a cinque voci, che coprono la
//    profondità dei percorsi del kit; oltre, le successive NON vengono emesse.
//    Serve una property SLOT `Items`.
// 2) IL TRONCAMENTO NON È MODELLATO. `breadcrumb-xs-trim-a`,
//    `breadcrumb-sm-trim-a` e `breadcrumb-md-trim-b` decidono quante voci
//    restano visibili per breakpoint: è la parte più delicata di un breadcrumb
//    responsive, ed è quella che in Figma non esiste. Le emetto con i valori che
//    il kit usa ovunque, ma servirebbero property.
// 3) MANCA IL `<nav>`. Un breadcrumb va avvolto in
//    `<nav aria-label="Percorso di navigazione">`, altrimenti uno screen reader
//    non ha modo di identificarlo né di saltarlo. Il kit NON lo mette in nessuna
//    delle 38 occorrenze: è una mancanza del kit, non di Figma. Lo emetto perché
//    è la forma corretta, e lo segnalo perché vada aggiunto anche al kit.
// 4) IL SEPARATORE NON È UN ELEMENTO. Fra una voce e l'altra il DLS disegna il
//    segno con uno pseudo-elemento, quindi non c'è nulla da emettere: se in Figma
//    esistesse un componente "separatore" andrebbe rimosso, come `.atom/tab/line`
//    e `progress-bar/divider`.
export default {
  example: figma.code`<nav aria-label="Percorso di navigazione"><ol class="breadcrumb breadcrumb-xs-trim-a breadcrumb-sm-trim-a breadcrumb-md-trim-b">${item1}${item2}${item3}${item4}${item5}</ol></nav>`,
  id: 'breadcrumbs',
  metadata: { nestable: true },
}
