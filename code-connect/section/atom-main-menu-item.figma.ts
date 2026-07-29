// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=3018-12446
// source=kit_posteit_current/includes-da/header/navbar-content-default.html
// component=.atom/main-menu-item
import figma from 'figma'

const instance = figma.selectedInstance

const label = instance.getString('label')

// Il bottone del menu principale nella navbar: nel kit è
//   <button id="mn-ctrl" class="navbar-object offcanvas-toggle navbar-object-mainmenu"
//     type="button" aria-haspopup="true" aria-controls="drilldown-menu"
//     aria-expanded="false" aria-labelledby="label-menu-nav" data-menu-pnl="panel-default">
//     <span class="icon icon-round icon-round-yellow icon-round-xs-trasparent">…</span>
//     <span id="label-menu-nav" class="obj-label">…</span>
//   </button>
// (navbar-content-default.html righe 11-20).
//
// `icon-round-xs-trasparent` toglie la pastiglia gialla sotto sm, lasciando la
// sola icona: è il motivo per cui il menu su mobile è un'icona nuda.
//
// `state` non ha controparte: hover e focus sono pseudo-classi. Tutti i valori
// sono mappati a stringa vuota per non produrre `undefined` a runtime.
const stateClass = instance.getEnum('state', {
  default: '',
  hover: '',
  focus: '',
})

// L'icona hamburger è un'istanza dello sprite già mappata: la risolvo per id
// Code Connect invece di riscrivere l'<svg>.
const icon = instance.findConnectedInstance('icon-034a-menu-m')
let iconCode
if (icon && icon.type === 'INSTANCE') {
  iconCode = icon.executeTemplate().example
}

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) L'ETICHETTA NEL KIT È DOPPIA. Il testo è
//    `<span class="sr-xs-only">Menu<span class="sr-only"> di navigazione</span></span>`
//    (riga 19): "Menu" è visibile sopra xs, " di navigazione" è solo per gli
//    screen reader, che quindi sentono la frase completa. In Figma c'è una sola
//    property `label`: emetto il testo dato più il complemento del kit, ma la
//    struttura andrebbe modellata — o semplificata nel kit.
// 2) GLI ATTRIBUTI DEL PANNELLO SONO PER-ISTANZA: `aria-controls`,
//    `data-menu-pnl` e l'`id` che regge l'`aria-labelledby` non hanno property.
//    Emetto i valori del kit come segnaposto; vanno sostituiti in integrazione.
// 3) NON C'È UNA PROPERTY PER L'AREA DI SITO. Nel kit lo stesso bottone cambia
//    `data-menu-pnl` a seconda della navbar (`panel-default`, e altri valori
//    nelle varianti app/carrello/iniziative): è ciò che decide quale menu si apre.
//    Serve una property TEXT.
// 4) IL COMPONENTE È UN <button>, MA IN FIGMA NON C'È NULLA CHE LO DICA. Come per
//    gli altri oggetti di barra di questa libreria, la scelta fra `<a>` e
//    `<button>` non è modellata: qui emetto `<button>` perché il menu apre un
//    pannello e non naviga.
export default {
  example: figma.code`<li><button id="mn-ctrl" class="navbar-object offcanvas-toggle navbar-object-mainmenu${
    stateClass ? ' ' + stateClass : ''
  }" type="button" aria-haspopup="true" aria-controls="drilldown-menu" aria-expanded="false" aria-labelledby="label-menu-nav" data-menu-pnl="panel-default"><span class="icon icon-round icon-round-yellow icon-round-xs-trasparent">${iconCode}</span><span id="label-menu-nav" class="obj-label"><span class="sr-xs-only">${label}<span class="sr-only"> di navigazione</span></span></span></button></li>`,
  id: 'atom-main-menu-item',
  metadata: {
    nestable: true,
    props: { state: stateClass },
  },
}
