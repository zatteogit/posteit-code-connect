// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=10612-12945
// source=kit_posteit_current/includes-da/object/pills-light-genericform-tile.html
// component=.building-blocks/tile/field
import figma from 'figma'

const instance = figma.selectedInstance

// Il campo di una tile nel kit è SEMPRE la stessa coppia etichetta/valore:
//     <div class="tile-wrap">
//       <div class="form-group">
//         <span class="label-like stable">…</span>
//         <p class="form-control-static">…</p>
//       </div>
//     </div>
// (pills-light-genericform-tile.html righe 26-31). Il CSS che dà senso al
// wrapper è `.panel-tile .tile-row .tile-col .tile-wrap` (_forms.scss 1031) e
// `.panel-tile .tile-row .tile-col .tile-wrap .form-group` (1035), quindi il
// `.tile-wrap` fa parte del campo e non del contenitore.
// `.label-like` è in _forms.scss 50, `.stable` in _forms.scss 108,
// `.form-control-static` in _forms.scss 153 (con l'override di tile a 997).

// Label e Value sono property SLOT: le risolvo con getSlot e le interpolo dentro
// figma.code. getSlot restituisce un ResultSection[], quindi va SOLO interpolato
// e mai concatenato con `+` o `.join()` (produrrebbe [object Object]).
const label = instance.getSlot('Label')
const value = instance.getSlot('Value')

// `strong` corrisponde all'utility `fw-bold` sul <p> del valore: è la forma usata
// nel kit per i campi in evidenza (righe 29, 100 e 461 dello stesso include).
// `regular` è il campo senza modificatore. Entrambi i valori della variante sono
// mappati: un valore non mappato diventerebbe `undefined` a runtime.
const emphasisClass = instance.getEnum('emphasis', {
  regular: '',
  strong: 'fw-bold',
})

const valueClasses = ['form-control-static', emphasisClass].filter(Boolean).join(' ')

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) Nel kit l'etichetta e il valore sono legati da `id` / `aria-describedby`
//    (es. id="id-valore-quota" + aria-describedby="id-valore-quota"), che è
//    l'aggancio di accessibilità del campo. In Figma non esiste nessuna property
//    per quell'id, quindi NON lo emetto: sarebbe un valore inventato e
//    duplicato su ogni istanza. Servirebbe una property TEXT `field-id`.
// 2) Nel markup ogni `.tile-wrap` è avvolto da una colonna di griglia
//    (`col-xs-12 col-md-3`, `col-xs-6 col-md-2`, …) che decide la larghezza del
//    campo. In Figma la larghezza è data dall'auto-layout e non c'è una property
//    corrispondente: la colonna la deve mettere il contenitore
//    (.building-blocks/tile/content), non il campo.
// 3) Il kit usa varianti aggiuntive del valore che Figma non modella
//    (`text-uppercase` riga 461, `text-success` riga 62, `pt-0` riga 111):
//    sono utility applicate dal contesto, non property del campo.
export default {
  example: figma.code`<div class="tile-wrap"><div class="form-group"><span class="label-like stable">${label}</span><p class="${valueClasses}">${value}</p></div></div>`,
  id: 'building-blocks-tile-field',
  metadata: {
    nestable: true,
    props: { emphasis: emphasisClass },
  },
}
