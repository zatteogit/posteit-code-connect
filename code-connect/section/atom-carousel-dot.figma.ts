// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=14378-122149
// source=kit_posteit_current/assets-da/vendor/accessible-slick/js/slick.js
// component=.atom/carousel-dot
import figma from 'figma'

const instance = figma.selectedInstance

// Un puntino del carosello nel tema slick DI SERIE — quello del banner di
// campagna, non quello dell'hero.
//
// IL PUNTINO NON È NEL MARKUP DEL KIT. Lo genera slick (`customPaging`,
// accessible-slick/js/slick.js righe 61-66) come
//   <li><button type="button"><span class="slick-dot-icon" aria-hidden="true"></span>
//       <span class="slick-sr-only">Go to slide N</span></button></li>
// dentro un `<ul class="slick-dots">` (riga 543) appeso al contenitore indicato
// da `appendDots` — per la campagna il `<div class="campaign-slick-dots">`, che
// nel markup è VUOTO. Il primo `<li>` prende `slick-active` (riga 551).
//
// LA GEOMETRIA VIENE TUTTA DAL TEMA, e `campaign-slick-dots` non ha NESSUNA
// regola CSS in tutto il kit — verificato: zero occorrenze in `core.css` e nei
// fogli di vendor. Quindi valgono le regole base
// (accessible-slick-theme.css 158-183):
//   inattivo  1rem x 0.825rem = 16 x 13,2   bordo 1px #909194   fondo #fff
//   attivo    1.75rem         = 28 x 13,2   fondo e bordo #0047bb
// che sono esattamente le misure del set in Figma (28x13,19 e 16x13,19).
//
// ⚠ NON È IL PUNTINO DELL'HERO. `.atoms/carousel-b-item` ha la stessa forma a xs
// ma nasce da un altro foglio: lì la resa è scritta INLINE dal JS del kit
// (`createHeroProg`, poste-it.js 452-517) e cambia col breakpoint. Due famiglie
// che a una banda coincidono restano due famiglie.
const state = instance.getEnum('state', {
  current: 'slick-active',
  other: '',
})

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) L'ETICHETTA PER LO SCREEN READER PORTA IL NUMERO DELLA SLIDE
//    («Go to slide N»), che questo componente non conosce: non è una property e
//    non può esserlo finché il puntino non sa la propria posizione. Emetto `1`.
//    ⚠ Ed è in INGLESE nel vendor, in un kit tutto italiano: è un difetto del
//    kit, non del componente — il tema slick della hero traduce la pausa
//    («Metti in pausa il carosello») e non i puntini.
// 2) LO STATO `hover` NON C'È, e nel tema esiste: `.slick-dots li button:hover`
//    dichiara `#4270e4` con `!important` (accessible-slick-theme.css 172-175),
//    quindi vince anche sull'attivo. `.atoms/carousel-b-item`, il gemello della
//    hero, l'asse `state=hover` ce l'ha.
export default {
  example: figma.code`<li${state ? ` class="${state}"` : ''}><button type="button"><span class="slick-dot-icon" aria-hidden="true"></span><span class="slick-sr-only">Go to slide 1</span></button></li>`,
  id: 'atom-carousel-dot',
  metadata: {
    nestable: true,
    props: { state },
  },
}
