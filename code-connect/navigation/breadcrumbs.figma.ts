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
// `Items` è uno SLOT diretto: la cardinalità non è più limitata a cinque voci
// e ogni figlio `.atom/breadcrumbs-item` conserva il proprio template.
const items = instance.getSlot('Items')

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) Le classi responsive `breadcrumb-xs-trim-a`,
//    `breadcrumb-sm-trim-a` e `breadcrumb-md-trim-b` decidono quante voci
//    restano visibili per breakpoint. Sono invarianti nelle 38 occorrenze del
//    kit e appartengono al parent, mentre `trim` è per-item.
// 2) MANCA IL `<nav>` NEL KIT. Un breadcrumb va avvolto in
//    `<nav aria-label="Percorso di navigazione">`, altrimenti uno screen reader
//    non ha modo di identificarlo né di saltarlo. Il kit NON lo mette in nessuna
//    delle 38 occorrenze: è una mancanza del kit, non di Figma. Lo emetto perché
//    è la forma corretta, e lo segnalo perché vada aggiunto anche al kit.
// 3) IL SEPARATORE NON È UN ELEMENTO. Fra una voce e l'altra il DLS disegna il
//    segno con uno pseudo-elemento, quindi non c'è nulla da emettere: se in Figma
//    esistesse un componente "separatore" andrebbe rimosso, come `.atom/tab/line`
//    e `progress-bar/divider`.
export default {
  example: figma.code`<nav aria-label="Percorso di navigazione"><ol class="breadcrumb breadcrumb-xs-trim-a breadcrumb-sm-trim-a breadcrumb-md-trim-b">${items}</ol></nav>`,
  id: 'breadcrumbs',
  metadata: { nestable: true },
}
