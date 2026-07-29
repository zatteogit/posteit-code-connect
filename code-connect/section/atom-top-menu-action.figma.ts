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
// `state` non ha controparte: hover è una pseudo-classe. Entrambi i valori sono
// mappati a stringa vuota per non produrre `undefined` a runtime.
const stateClass = instance.getEnum('state', {
  default: '',
  hover: '',
})

// L'icona è ora una property INSTANCE_SWAP `Icon Type` — vedi DIVERGENZE punto
// 1, corretto. Si risolve con `getInstanceSwap`, che funziona qualunque icona
// venga scambiata dentro, mentre `findConnectedInstance` su un id fisso si
// romperebbe al primo scambio.
const icon = instance.getInstanceSwap('Icon Type')
let iconCode
if (icon && icon.type === 'INSTANCE') {
  iconCode = icon.executeTemplate().example
}

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) L'ICONA ERA UN PLACEHOLDER FISSO — CORRETTO. Il componente dichiarava
//    `dettaglio/000a-placeholder-c`, il segnaposto dell'iconset, senza nessuna
//    property per cambiarlo; nel kit invece le due azioni della fedbar usano
//    icone diverse — `028a-help-m` per l'assistenza (riga 51) e
//    `027a-account-circle-m` per l'area personale (riga 64). Non esisteva quindi
//    "l'icona giusta" da sostituire: mancava proprio il modo di sceglierla.
//    Aggiunta in Figma la property INSTANCE_SWAP `Icon Type`, legata su entrambe
//    le varianti, con `base/028a-help-m` come default.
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
