// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=11668-221
// source=kit_posteit_current/pages/posteit-area/cerca/cerca-spedizioni.shtml
// component=steps
import figma from 'figma'

const instance = figma.selectedInstance

// `<ol class="steps steps-vertical clearfix m-0">` — la lista degli stati di
// una spedizione, in ordine cronologico inverso (core.css:11899-11990; markup
// cerca-spedizioni.shtml righe 168, 338, 507, 656, 825, tutte identiche).
//
// ATTENZIONE — nel DLS ci sono DUE "stepper". Questo è la lista dei passi con
// pallini e descrizioni; l'altro è `stepper` (etichetta "Creazione account:
// 1 di 5" + progress-bar) usato nei wizard. Vedi stepper.figma.ts.
//
// Le voci sono istanze figlie ripetute di `.atom/steps/item`, già mappato: le
// risolvo per id Code Connect, non per nome — condividono il nome del layer,
// quindi `findConnectedInstance` restituirebbe sempre la prima.
// `executeTemplate()` torna `ResultSection[]`: le sezioni vanno solo
// interpolate, mai concatenate con `+` o `.join()`.
const items = instance.findConnectedInstances(
  (node) => node.codeConnectId() === 'atom-steps-item',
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
const item6 = itemAt(5)

// Le tre classi accanto a `.steps`, tutte e tre sempre presenti nel kit:
//   .steps-vertical — NON HA NESSUNA REGOLA CSS in tutto il kit (verificato su
//     core, bootstrap, bootstrap-theme, cerca, myposte, milano-cortina, slick,
//     posteid, più i .scss e i .js). È semantica pura: il verticale lo fa già
//     `flex-direction: column` di `.steps`. La emetto perché il kit la scrive.
//   .clearfix — sull'`<ol>` è inerte, perché il suo `::before` perde contro
//     `.steps::before` (stessa specificità, core.min.css caricato dopo). Sul
//     `.step-content-wrap` invece NON lo è: impedisce il collasso del margine
//     negativo di `.step-desc`.
//   .m-0 — azzera il `margin: 24px 0` di `.steps`. Il kit la mette sempre,
//     quindi quel margine non si vede mai in produzione.
//
// DIVERGENZE FIGMA/CODICE.
// 1) IL COMPONENTE NON HA NESSUNA PROPERTY. Il numero di voci è fissato dal
//    disegno: risolvo fino a sei istanze, che è quanto rende il kit; oltre, le
//    successive NON vengono emesse. Serve una property SLOT `Items` — che però
//    costa la property TEXT delle voci, quindi la decisione non è gratuita.
// 2) MANCA IL TESTO DI INTESTAZIONE PER SCREEN READER. Nel kit la lista è
//    preceduta da `<span class="sr-only">Stati della spedizione elencati in
//    ordine temporale inverso</span>` (cerca-spedizioni.shtml:166), fuori
//    dall'`<ol>`: senza, chi non vede legge sei stati senza sapere che vanno
//    dal più recente al più vecchio. Lo emetto perché è parte del controllo,
//    ma in Figma non esiste nulla che lo rappresenti.
// 3) IL TRATTO BLU DEL CONTENITORE NON È MODELLATO, DI PROPOSITO.
//    `.steps::before` dipinge una riga blu a piena altezza che i `li::before`
//    coprono al pixel: verificato campionando la colonna 8-12 sull'ultima
//    voce, #FFFFFF puro. Non si vede mai, quindi non c'è niente da disegnare.
export default {
  example: figma.code`<span class="sr-only">Stati della spedizione elencati in ordine temporale inverso</span>
<ol class="steps steps-vertical clearfix m-0">${item1}${item2}${item3}${item4}${item5}${item6}</ol>`,
  id: 'steps',
  metadata: {
    nestable: true,
  },
}
