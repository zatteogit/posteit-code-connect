// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=3132-45865
// source=kit_posteit_current/pages/posteit/scheda-concept-a03-tabella.shtml
// component=.building-blocks/advantage-detail-spec/riga
import figma from 'figma'

const instance = figma.selectedInstance

// Una riga della "tabella" di caratteristiche nell'hero di scheda prodotto:
// etichetta a sinistra, valore a destra, separate da un filetto. Nel kit è
//   <div class="col-sm-12">
//     <div class="advantage-detail-spec px-1 py-2 border-xs-bottom border-sm-bottom">
//       <div class="flex justify-content-between align-items-center">
//         <div class="abstract-advantage-list-item"><span>Chiamate e SMS</span></div>
//         <div class="abstract-advantage-list-item"><span>Illimitati</span></div>
//       </div>
//     </div>
//   </div>
// (scheda-concept-a03-tabella.shtml righe 95-105).
//
// PADDING E BORDI NON SONO DEL COMPONENTE, e per questo il template non li
// emette. `.advantage-detail-spec` compare nel markup in SETTE combinazioni di
// utility diverse — `px-1 py-2`, `pt-3 py-md-1 my-md-2 ps-md-5 border-md-left`,
// `py-1 ps-md-4 border-md-left`, … — e l'elemento base non ha nessun padding
// suo: se lo mette ogni uso. Emetterne una sola darebbe a chi incolla lo snippet
// la spaziatura di un contesto scelto a caso, e per giunta responsive
// (`border-xs-bottom`, `border-sm-bottom`), cioe' variabile col breakpoint.
//
// Il filetto è `border-xs-bottom border-sm-bottom`, che l'ULTIMA riga non porta
// (riga 122 del kit): è una regola di posizione che la riga da sola non conosce
// — vedi DIVERGENZE punto 2.
//
// Tutti e tre i valori del set sono mappati: un valore non mappato diventerebbe
// `undefined` a runtime.
//   1-row -> valore su una riga sola
//   2-row -> valore su due righe, la seconda in `fs-extrasmall` (righe 111-116)
//   price -> l'ultima riga, con il prezzo barrato e quello corrente
const type = instance.getEnum('type', {
  '1-row': '1-row',
  '2-row': '2-row',
  price: 'price',
})

// Il valore cambia forma con il tipo. `2-row` usa due <span class="block">, di
// cui il secondo più piccolo; `price` affianca il prezzo precedente barrato al
// prezzo corrente, scomposto negli stessi tre elementi del kit.
let valueMarkup = figma.code`<span>Valore</span>`

if (type === '2-row') {
  valueMarkup = figma.code`<span class="block">Valore</span><span class="fs-extrasmall block">Dettaglio</span>`
} else if (type === 'price') {
  valueMarkup = figma.code`<div class="clearfix"><div class="inline-block pull-left me-3 relative"><p class="fw-regular mb-0 previous-offer"><del>8,99&euro;</del></p></div><div class="inline-block pull-left"><p class="price-detail"><span class="price-value">6</span><span class="price-supvalue">,99</span><span class="price-currency">&euro;</span></p></div></div>`
}

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) IL NOME È TROPPO GENERICO. `list` convive nella stessa libreria con
//    `List/Default` (Display) e `list/content` (Navigation), che sono tutt'altro:
//    questa è UNA RIGA di una tabella di caratteristiche, non una lista. Da
//    rinominare, per esempio `.atom/hero/spec-row`.
// 2) IL FILETTO DIPENDE DALLA POSIZIONE. Nel kit tutte le righe portano
//    `border-xs-bottom border-sm-bottom` tranne l'ultima. La riga da sola non sa
//    di essere l'ultima: emetto sempre il filetto, e va rimosso a mano
//    sull'ultima. Servirebbe una BOOLEAN `last`, oppure — meglio — la regola va
//    spostata nel CSS con `:last-child`.
// 3) `price` NON È UNO STESSO ELEMENTO CON UN VALORE DIVERSO. Cambia struttura:
//    due blocchi affiancati invece di uno. Figma e questo template ora modellano
//    esplicitamente prezzo precedente, unità, decimali e valuta; resta una
//    variante strutturale e non un semplice cambio di testo.
// 4) NESSUN TESTO HA UNA PROPERTY: né l'etichetta, né il valore, né il prezzo.
//    Emetto segnaposto. Sono l'intero contenuto della riga.
// 5) `.abstract-advantage-list-item` funziona SOLO dentro
//    `#content-abstract .abstract-advantage.abstract-advantage-list`
//    (_base-element.scss 1376-1382): questa riga non ha resa fuori dall'hero.
export default {
  example: figma.code`<div class="advantage-detail-spec"><div class="flex justify-content-between align-items-center"><div class="abstract-advantage-list-item"><span>Etichetta</span></div><div class="abstract-advantage-list-item">${valueMarkup}</div></div></div>`,
  id: 'section-list',
  metadata: {
    nestable: true,
    props: { type },
  },
}
