// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2885-36222
// source=kit_posteit_current/assets-da/vendor/accessible-slick/css/accessible-slick-theme.scss
// component=.atoms/carousel-b-item
import figma from 'figma'

const instance = figma.selectedInstance

// Un puntino del carosello hero, nella versione "progressiva" — quella in cui il
// puntino attivo si riempie man mano che scorre il tempo di autoplay.
//
// IL PUNTINO NON È NEL MARKUP DEL KIT. Lo genera slick
// (accessible-slick/js/slick.js righe 61-68 e 543-546) come
//   <li><button type="button"><span class="slick-dot-icon" aria-hidden="true"></span>
//       <span class="slick-sr-only">Go to slide N</span></button></li>
// dentro un `<ul class="slick-dots">` appeso a `.slick-dots-hero-progressive`,
// che nel markup è un `<div>` VUOTO (content-hero-00.html riga 467).
// La barretta di avanzamento è `.prog-dots`, aggiunta a runtime da
// `createHeroProg()` in poste-it.js.
//
// Emetto quindi la forma generata, che serve a capire com'è fatta — ma non va
// copiata in pagina. Vedi DIVERGENZE punto 1.
//
// `state=active` è `.slick-active` sul `<li>` (accessible-slick-theme.scss
// 236-243): il puntino attivo è più largo e pieno. `hover` è una pseudo-classe.
// Tutti e tre i valori sono mappati: un valore non mappato diventerebbe
// `undefined` a runtime.
const isActive = instance.getEnum('state', {
  default: false,
  hover: false,
  active: true,
})

// `completion` è la porzione riempita della barretta di avanzamento — vedi
// DIVERGENZE punto 2. Tutti e tre i valori sono mappati.
const completion = instance.getEnum('completion', {
  none: 'none',
  empty: 'empty',
  full: 'full',
})

// ATTENZIONE — varianti breakpoint.
// Il puntino non cambia markup fra sm e xs. Entrambi i valori mappano a stringa
// vuota — mappati TUTTI — e la property resta esposta in metadata.props.
const breakpoint = instance.getEnum('breakpoint', {
  sm: '',
  xs: '',
})

// La barretta di avanzamento esiste solo sul puntino attivo, ed è aggiunta dal
// JS: la emetto solo dove ha senso.
const progress =
  isActive && completion !== 'none'
    ? figma.code`<span class="prog-dots" aria-hidden="true"></span>`
    : ''

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) IL PUNTINO NON SI SCRIVE. Come le frecce, i puntini di slick sono generati
//    dal JS: nel markup c'è solo il contenitore vuoto. Questo template emette la
//    forma generata a scopo documentale. Se il componente Figma serve a comporre
//    un carosello in pagina, non è utilizzabile — e se serve solo a documentare
//    lo stato, andrebbe segnato come tale.
// 2) `completion` NON È UN VALORE DISCRETO. La barretta `.prog-dots` si riempie
//    con continuità durante gli 8 secondi di autoplay (`autoplaySpeed: 8000`,
//    poste-it.js riga 404): `empty` e `full` sono i due estremi di
//    un'animazione, non due stati. E `none` si sovrappone a `state=default`,
//    perché un puntino non attivo non ha barretta. Le due property vanno
//    ripensate come una sola.
// 3) REFUSO NEL NOME — CORRETTO. Il componente si chiamava
//    `.atoms/carosusel-b-item`, con `carosusel` invece di `carousel`; è stato
//    rinominato in Figma. Il refuso resta però nei nomi delle varianti interne
//    (`carosusel-b-item/active/full/xs`), da correggere insieme al resto.
// 4) L'ETICHETTA DEL PUNTINO È IN INGLESE. Slick genera "Go to slide N" come
//    testo per screen reader (slick.js riga 64): il kit passa una traduzione
//    tramite `it_slick_translation`, ma il default resta inglese. Da verificare
//    che la traduzione copra anche questa stringa.
export default {
  example: figma.code`<li${
    isActive ? ' class="slick-active"' : ''
  }><button type="button"><span class="slick-dot-icon" aria-hidden="true"></span>${progress}<span class="slick-sr-only">Vai al pannello 1</span></button></li>`,
  id: 'atoms-carousel-b-item',
  metadata: {
    nestable: true,
    props: { active: isActive, completion, breakpoint },
  },
}
