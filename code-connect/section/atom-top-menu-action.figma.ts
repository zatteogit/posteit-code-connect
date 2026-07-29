// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=3018-15119
// source=kit_posteit_current/includes-da/header/header-content-fedbar.html
// component=.atom/top-menu-action
import figma from 'figma'

const instance = figma.selectedInstance

const label = instance.getString('label')

// Un'azione della barra federata, a destra: assistenza e area personale. Nel kit
// è `.fedbar-object` con l'icona e una `.obj-label` che porta il testo
// (header-content-fedbar.html righe 47-56 per l'assistenza, 59-68 per l'area
// personale).
//
// L'etichetta è nascosta ai breakpoint piccoli con `sr-xs-only sr-sm-only
// sr-md-only`: resta leggibile dagli screen reader ma non occupa spazio. È
// l'idioma del kit e lo riproduco — vedi DIVERGENZE punto 2.
//
// `state` non ha controparte: hover e focus sono pseudo-classi. Tutti i valori
// sono mappati a stringa vuota per non produrre `undefined` a runtime.
const stateClass = instance.getEnum('state', {
  default: '',
  hover: '',
  focus: '',
})

// L'icona è una property INSTANCE_SWAP che in Figma punta al placeholder
// `dettaglio/000a-placeholder-c`, già mappato: la risolvo per id Code Connect.
// `findConnectedInstance` torna un ErrorHandle truthy in caso di fallimento, non
// `null`: per questo il controllo è su `type === 'INSTANCE'`.
const icon = instance.findConnectedInstance('icon-000a-placeholder-c')
let iconCode
if (icon && icon.type === 'INSTANCE') {
  iconCode = icon.executeTemplate().example
}

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) L'ICONA È UN PLACEHOLDER. Il componente dichiara `dettaglio/000a-placeholder-c`,
//    cioè il segnaposto dell'iconset, mentre nel kit le due azioni usano
//    `028a-help-m` e `027a-account-circle-m`. Risolvo l'istanza mappata perché è
//    quello che il componente dichiara, ma va sostituita con l'icona reale — o
//    meglio, resa una property INSTANCE_SWAP configurabile, visto che le azioni
//    della fedbar cambiano da un'area di sito all'altra.
// 2) `<a>` O `<button>`? Come per `.atom/top-menu-item`, nel kit l'assistenza è un
//    `<button>` che apre un pannello (con `aria-controls`, `aria-expanded`,
//    `aria-haspopup`, `data-menu-pnl`) mentre l'area personale è un `<a href>` che
//    naviga. In Figma non c'è nessuna property per distinguerli: emetto `<a>`,
//    che è il caso più semplice. Serve una property.
// 3) LE CLASSI DI VISIBILITÀ DELL'ETICHETTA NON SONO MODELLATE. Il kit usa
//    `sr-xs-only sr-sm-only sr-md-only` sull'assistenza e il solo `sr-xs-only`
//    sull'area personale (righe 55 e 67): due comportamenti diversi, nessuna
//    property. Emetto il primo.
// 4) `.obj-label` non ha nessuna regola CSS propria: è agganciata dal CSS solo
//    per posizione. Stesso problema già documentato in
//    button-text-on-brand.figma.ts, punto 5.
export default {
  example: figma.code`<li><a href="#" class="fedbar-object${
    stateClass ? ' ' + stateClass : ''
  }" title="${label}"><span class="icon">${iconCode}</span><span class="obj-label"><span class="sr-xs-only sr-sm-only sr-md-only">${label}</span></span></a></li>`,
  id: 'atom-top-menu-action',
  metadata: {
    nestable: true,
    props: { state: stateClass },
  },
}
