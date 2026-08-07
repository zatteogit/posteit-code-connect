// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2885-36222
// source=kit_posteit_current/assets-da/core/js/poste-it.js
// component=.atoms/carousel-b-item
import figma from 'figma'

const instance = figma.selectedInstance

// Un puntino della barra di progresso del carosello hero.
//
// IL PUNTINO NON È NEL MARKUP DEL KIT. Lo genera slick
// (accessible-slick/js/slick.js righe 61-68 e 543-546) come
//   <li><button type="button"><span class="slick-dot-icon" aria-hidden="true"></span>
//       <span class="slick-sr-only">Go to slide N</span></button></li>
// dentro un `<ul class="slick-dots">` appeso a `.slick-dots-hero-progressive`,
// che nel markup è un `<div>` VUOTO (content-hero-00.html riga 467).
//
// LA RESA NON STA NEL CSS — misurato dal DOM il 07/08 su home.shtml a
// 375/768/992/1200. `createHeroProg()` (poste-it.js 452-517) scrive stili INLINE
// su ogni puntino a ogni giro dell'autoplay, e l'inline vince sul foglio:
//   inattivo  background #909194            border 1px #909194   (stopHeroProg)
//   attivo    background linear-gradient(90deg, #0047bb, N%, transparent N%)
//             border 1px #0047bb                                 (progCounter)
// Quindi l'interno del puntino attivo oltre N% è TRASPARENTE: sull'hero passa la
// fotografia. N cresce di 1 ogni 80ms sugli 8000ms di `autoplaySpeed`.
//
// L'unico stato che scavalca il gradiente è l'hover, perché
// `.slick-dots li button:hover` (accessible-slick-theme.css 171-174) dichiara
// `background: #4270e4 !important` — e l'`!important` batte lo stile inline.
// Vale anche sul puntino attivo, dove cancella l'avanzamento.
const stato = instance.getEnum('state', {
  default: 'inattivo',
  hover: 'hover',
  active: 'attivo',
})

// `completion` è la porzione riempita del gradiente. Tre valori dopo il 07/08 —
// TUTTI mappati, perché un valore non mappato diventa `undefined` a runtime.
// `partial` è stato aggiunto per una ragione di API, non di design: la larghezza
// del nodo `progress` NON è sovrascrivibile su un'istanza annidata (`resize()`
// non solleva e non fa niente), quindi un valore intermedio si può esprimere
// solo con una variante.
const completion = instance.getEnum('completion', {
  none: 0,
  empty: 3,
  partial: 42,
  full: 100,
})

// Le tre bande del kit per la geometria del puntino (regole in core.css:
// 7356 per sm, 7394 per md, 7456 per lg; sotto 768 vale la base del tema slick).
// Tutti i valori dell'asse sono mappati.
const breakpoint = instance.getEnum('breakpoint', {
  xs: 'xs',
  'sm-lg': 'sm-lg',
  md: 'md',
})

// Lo stile inline che il JS scrive sul bottone. Lo emetto perché è l'unica cosa
// che produce la resa: senza, il puntino renderebbe la regola del foglio
// (`#content-abstract-hero .slick-dots li button { background-color: #5d5e61 }`),
// che nel kit non si vede MAI.
let stileInline
if (stato === 'hover') {
  stileInline = 'background: #4270e4; border: 1px solid #4270e4;'
} else if (stato === 'attivo') {
  stileInline = `background: linear-gradient(90deg, #0047bb, ${completion}%, transparent ${completion}%); border: 1px solid #0047bb;`
} else {
  stileInline = 'background: #909194; border: 1px solid #909194;'
}

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) IL PUNTINO NON SI SCRIVE. Come le frecce, i puntini di slick sono generati
//    dal JS: nel markup c'è solo il contenitore vuoto. Questo template emette la
//    forma generata a scopo documentale. Se il componente Figma serve a comporre
//    un carosello in pagina, non è utilizzabile.
// 2) `.prog-dots` NON ESISTE NEL DOM — corretta qui una descrizione sbagliata.
//    Il CSS la dichiara (core.css 7108-7111, e `display:none` sotto 768 alla
//    7298), ma NESSUN codice la crea: sondato il DOM a quattro larghezze,
//    `document.querySelector('.prog-dots')` è sempre null. L'avanzamento è il
//    `background` del `<button>`, non un figlio. Il template emetteva uno `<span
//    class="prog-dots">` che il kit non produce mai.
// 3) `completion` RESTA UN CONTINUO, e i quattro valori sono fermi immagine
//    dichiarati, non stati. La sovrapposizione con `state` è voluta: `none` esiste
//    solo con `state=default|hover`, dove il gradiente non c'è.
// 4) L'ETICHETTA DEL PUNTINO È IN INGLESE. Slick genera "Go to slide N" come
//    testo per screen reader (slick.js riga 64): il kit passa una traduzione
//    tramite `it_slick_translation`, ma il default resta inglese. Da verificare
//    che la traduzione copra anche questa stringa.
export default {
  example: figma.code`<li${
    stato === 'attivo' ? ' class="slick-active"' : ''
  }><button type="button" style="${stileInline}"><span class="slick-dot-icon" aria-hidden="true"></span><span class="slick-sr-only">Vai al pannello 1</span></button></li>`,
  id: 'atoms-carousel-b-item',
  metadata: {
    nestable: true,
    props: { stato, completion, breakpoint },
  },
}
