// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=19441-4986
// source=kit_posteit_current/assets-da/core/js/poste-it.js:264
// component=.carousel-track
import figma from 'figma'

const instance = figma.selectedInstance

// Le slide. Sono contenuto: quante e di quale famiglia lo decide la pagina —
// sui consumatori vivi si va da 3 a 11, e le famiglie sono card-default_news,
// card-comparison, card-picture, card-picture_mosaic,
// card-bg-config-01_stretch, box-message-frame.
// ⚠ Lo slot si chiama `slides` MINUSCOLO (12/09): con `Slides` non risolveva,
// e la pista usciva vuota.
const slides = instance.getSlot('slides')

// ⚠ QUESTO COMPONENTE NON EMETTE MARKUP PROPRIO, ED E' CORRETTO COSI'.
// `.slick-list` NON compare nemmeno una volta nel markup del kit (cercato su
// tutti gli .html e .shtml: zero occorrenze): lo INIETTA slick a runtime, sopra
// i figli della riga su cui e' inizializzato —
// `$('.slick-h-scroll .slick-h-scroll-items').slick(...)`, poste-it.js:264.
// Nel sorgente le card sono figlie DIRETTE della riga; la pista esiste solo
// dopo l'inizializzazione, e il CSS la stila (core.css:12694 dentro
// .slick-h-scroll, piu' il tema del vendor per l'overflow).
//
// In Figma la pista e' un componente perche' LI' serve: porta la finestra che
// ritaglia e i 18px di gioco per lato, che sono cio' che rende visibile lo
// spicchio della slide successiva. Emettere `<div class="slick-list">` sarebbe
// un markup che il kit non scrive e che slick riscriverebbe.
//
// La RIGA che lo contiene resta composizione di pagina, ed e' quella che i
// quattro template `carousel-h-scroll-*` modellano (tutti dichiarati
// `nodo-assente-dichiarato`): l'elemento che il markup scrive davvero e'
// `<div class="row slick-h-scroll-items ...">`.
export default {
  example: figma.code`${slides}`,
  id: 'carousel-track',
  metadata: {
    nestable: true,
    props: {},
  },
}
