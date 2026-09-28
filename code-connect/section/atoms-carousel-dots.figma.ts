// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=14378-122150
// source=kit_posteit_current/includes-da/object/pills-campaign-alfa-03.html
// component=.carousel-dots
import figma from 'figma'

const instance = figma.selectedInstance

// La fila di puntini del carosello di campagna: nel kit è l'`<ul class="slick-dots">`
// che slick appende dentro `<div class="campaign-slick-dots hidden-xs hidden-sm">`
// (pills-campaign-alfa-03.html), che nel markup è un div VUOTO.
//
// QUANTI PUNTINI CI SONO NON LO DECIDE IL COMPONENTE: lo decide quante slide ha
// il carosello, cioè la pagina. Per questo `Dots` è uno SLOT e non un numero
// fisso di istanze — è la stessa correzione fatta su `.hero-h-scroll-controls`, dove
// il template risolveva cinque puntini a indice fisso e uno slot con sei ne
// perdeva uno in silenzio. `getSlot` torna `ResultSection[]`: si interpola,
// non si concatena.
const dots = instance.getSlot('Dots')

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) IL CONTENITORE È `hidden-xs hidden-sm`: sotto 992 i puntini della campagna
//    NON si vedono affatto (pills-campaign-alfa-03.html e -04.html). Il
//    componente non ha un asse breakpoint, quindi il disegno non dice che a xs e
//    sm questa fila non esiste. Emetto il `<ul>` nudo — il div che lo nasconde
//    lo mette `banner-campaign` — ma chi guarda il componente da solo non può
//    saperlo.
// 2) NON EMETTERLO DENTRO IL BANNER. Nel kit `campaign-slick-dots` è vuoto e lo
//    riempie slick a runtime: `banner-campaign` emette il contenitore vuoto e
//    NON risolve questa istanza, altrimenti in pagina i puntini sarebbero due
//    volte. Questo template serve a chi legge il componente in Dev Mode.
export default {
  example: figma.code`<ul class="slick-dots">${dots}</ul>`,
  id: 'atoms-carousel-dots',
  metadata: {
    nestable: true,
  },
}
