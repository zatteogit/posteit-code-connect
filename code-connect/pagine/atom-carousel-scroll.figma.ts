// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=5254-96042
// source=kit_posteit_current/pages/posteit-area/private/myposte/index.shtml
// component=.atom/carousel-scroll
import figma from 'figma'

const instance = figma.selectedInstance

// Il carosello orizzontale a scorrimento usato nelle sezioni dell'area
// riservata: nel kit è `<div class="content slick-h-scroll">` con dentro una
// riga `slick-h-scroll-item-double` (myposte/index.shtml righe 198-210 e
// 330-341).
//
// A differenza del carosello di servizi, qui slick mostra due card alla volta e
// le card non attive sono attenuate
// (`.slick-h-scroll .slick-list .slick-slide:not(.slick-active) .panel-cards`,
// _base-element.scss 5430).
//
// `status` dice quale freccia è attiva. Come per tutti i caroselli slick, le
// frecce NON sono nel markup: le genera il JS — vedi DIVERGENZE punto 1.
// Tutti i valori del set sono mappati: un valore non mappato diventerebbe
// `undefined` a runtime.
const status = instance.getEnum('status', {
  previous: 'previous',
  next: 'next',
  both: 'both',
  none: 'none',
})

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) LE FRECCE NON SI SCRIVONO. Il componente dichiara `base/001a-arrow-back-m`
//    e `base/001b-arrow-forward-m` fra le dipendenze, ma slick genera le proprie
//    frecce come `<button class="slick-prev">` con l'icona come
//    `background-image` (`001a-arrow-back-m-primary33.svg` e sorelle,
//    accessible-slick-theme.scss 314-336). Non risolvo le istanze: emetterle
//    produrrebbe frecce doppie. È lo stesso caso di `.atoms/carousel-arrows` —
//    vedi il suo punto 1.
// 2) `status` DESCRIVE UNO STATO RUNTIME. Quale freccia è attiva dipende da dove
//    si è nello scorrimento, e slick lo esprime con `.slick-disabled`. Non è una
//    scelta d'autore: la variante documenta, non configura.
// 3) IL CONTENUTO NON È MODELLATO. Il componente non ha nessuno slot né property
//    per le card che scorrono: emetto il contenitore vuoto. Serve una property
//    SLOT.
// 4) `equalize-wrap equalize-forced equalize-wrap-11` NEL KIT PORTA UN NUMERO DI
//    GRUPPO (11) che dipende da quanti gruppi ci sono nella pagina: è un
//    contratto di integrazione, non una property del componente. Emetto la forma
//    base senza numero, che va completata in pagina.
export default {
  example: figma.code`<div class="content slick-h-scroll"><div class="content-wrap"><div class="container"><div class="row row-space slick-h-scroll-item-double equalize-wrap equalize-forced"></div></div></div></div>`,
  id: 'atom-carousel-scroll',
  metadata: {
    nestable: true,
    props: { status },
  },
}
