// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=10593-23900
// source=kit_posteit_current/includes-da/object/cards-detailed-levelrange-01.html
// component=.building-blocks/level-range
import figma from 'figma'

const instance = figma.selectedInstance

// L'unica property è la SLOT "numbers": contiene un numero variabile di
// istanze `.atom/level-range/value` (già mappato come atom-level-range-value).
// Nel file di esempio la slot ospita solo due istanze di anteprima ("Active
// State" e "Default State"), ma nel kit reale il range ha tipicamente 7 <li>
// (cards-detailed-levelrange-01.html righe 32-38): risolvere i figli per nome
// con findInstance('Active State') / findInstance('Default State') ne
// catturerebbe solo uno ciascuno, perdendo tutti gli altri valori. getSlot()
// restituisce invece l'intero contenuto della slot così com'è composto in
// Figma (un solo ResultSection[] da interpolare una volta sola, non un array
// su cui fare .map().join()), quindi è l'unico modo corretto di rendere un
// numero arbitrario di valori senza hardcodarli.
const numbers = instance.getSlot('numbers')

// Il contenitore nel kit è `<ul class="level-range list-inline">`, l'unico
// wrapper richiesto dagli `<li class="level-value">` prodotti da
// atom-level-range-value.
export default {
  example: figma.code`<ul class="level-range list-inline">${numbers}</ul>`,
  id: 'building-blocks-level-range',
  metadata: { nestable: true },
}
