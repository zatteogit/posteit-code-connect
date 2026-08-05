// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2904-6468
// source=kit_posteit_current/includes-da/header/header-content-fedbar.html
// component=.atom/top-menu-item
import figma from 'figma'

const instance = figma.selectedInstance

const label = instance.getString('label')

// Una voce della barra federata (la riga in cima con Privati / Business /
// Premium / Chi siamo). Nel kit ha DUE forme
// (header-content-fedbar.html righe 5-9 e 11-13):
//   - voce che naviga:   <li><a class="pi-targetarea [active]" href="…" title="…"><span>label</span></a></li>
//   - voce che apre un pannello: <li><button class="offcanvas-toggle pi-targetarea"
//         type="button" aria-haspopup="true" aria-controls="…" aria-expanded="false"
//         data-menu-pnl="…">label<span class="icon mt-n1">…freccia…</span></button></li>
// La seconda non è un link: è un bottone che apre l'offcanvas dei siti.
const hasDropdown = instance.getBoolean('has-dropdown')

// `active` è la classe omonima sull'<a> (riga 6): segna l'area di sito corrente.
const isActive = instance.getEnum('active', {
  false: false,
  true: true,
})

// `state` non ha controparte: hover è una pseudo-classe. Tutti i valori
// sono mappati a stringa vuota per non produrre `undefined` a runtime.
const stateClass = instance.getEnum('state', {
  default: '',
  hover: '',
})

// La freccia della tendina è un'istanza dello sprite già mappata: la risolvo per
// id Code Connect invece di riscrivere l'<svg>. `findConnectedInstance` torna un
// ErrorHandle truthy in caso di fallimento, non `null`: per questo il controllo
// è su `type === 'INSTANCE'`.
const chevron = instance.findConnectedInstance('icon-007a-expand-more-m')
let chevronCode
if (hasDropdown && chevron && chevron.type === 'INSTANCE') {
  chevronCode = chevron.executeTemplate().example
}

const linkClasses = ['pi-targetarea', isActive ? 'active' : '', stateClass]
  .filter(Boolean)
  .join(' ')

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) `has-dropdown` CAMBIA L'ELEMENTO, non solo la decorazione: da `<a href>` a
//    `<button type="button">`. È la differenza fra navigare e aprire un pannello,
//    e in Figma si legge solo come "c'è la freccia". Andrebbe reso esplicito nel
//    nome della property (per esempio `opens-panel`).
// 2) NEL RAMO CON TENDINA `active` NON È EMETTIBILE. Il kit non mette mai
//    `active` sul `<button>`: la classe esiste solo sull'`<a>`. Espongo comunque
//    il valore in metadata.props, ma con `has-dropdown=true` non produce markup.
// 3) GLI ATTRIBUTI DEL PANNELLO SONO PER-ISTANZA: `aria-controls`,
//    `data-menu-pnl` e l'`href` non hanno property in Figma. Emetto segnaposto,
//    da sostituire in integrazione — senza, il bottone non apre nulla.
// 4) NEL KIT LA VOCE "TG Poste" È UN'IMMAGINE, non testo (riga 30): un `<img
//    class="logo-tgposte">` al posto dello `<span>`. Non è modellata come
//    variante e non è emettibile da qui. In Figma esiste come componente
//    separato (`tgposte`, di libreria esterna) fra le dipendenze di
//    `header` (la famiglia unica: ex `header/pubblica`, rinominata il 31/07).
export default {
  example: hasDropdown
    ? figma.code`<li><button class="${linkClasses} offcanvas-toggle" type="button" aria-haspopup="true" aria-controls="siti-navigazione" aria-expanded="false" data-menu-pnl="panel-default-sites">${label}<span class="icon mt-n1">${chevronCode}</span></button></li>`
    : figma.code`<li><a class="${linkClasses}" href="#" title="${label}"><span>${label}</span></a></li>`,
  id: 'atom-top-menu-item',
  metadata: {
    nestable: true,
    props: { active: isActive, hasDropdown, state: stateClass },
  },
}
