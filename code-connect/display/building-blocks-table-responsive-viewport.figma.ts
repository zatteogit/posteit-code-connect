// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=10695-83531
// source=kit_posteit_current/assets-da/core/css/dls/_base-element.scss
// component=.building-blocks/table/responsive-viewport
import figma from 'figma'

const instance = figma.selectedInstance

// Il viewport è il contenitore che rende la tabella scrollabile in orizzontale:
// nel kit è sempre `<div class="table-wrap table-responsive">` (vedi
// includes-da/object/pills-light-genericform-table.html riga 18 e
// pages/posteit/approfondimento.shtml riga 126).
//
// `position` descrive DOVE si trova lo scroll orizzontale, e nel kit si traduce
// nelle due classi indicatore lette da _base-element.scss righe 4497-4505:
//     .table-responsive.table-overflow-start -> border-left  2px arancio
//     .table-responsive.table-overflow-end   -> border-right 2px arancio
// La combinazione la decide `tableIndicators()` in assets-da/core/js/poste-it.js
// (righe 599-643): a scroll 0 solo `-end`, in mezzo entrambe, a fondo corsa solo
// `-start`. Nessun indicatore quando la tabella non va in overflow.
// Tutti e quattro i valori della variante sono mappati.
const overflowClass = instance.getEnum('position', {
  none: '',
  start: 'table-overflow-end',
  middle: 'table-overflow-start table-overflow-end',
  end: 'table-overflow-start',
})

// La tabella è una property SLOT: la risolvo dinamicamente e la interpolo dentro
// figma.code, senza mai ricostruirne i figli qui. `getSlot` restituisce già un
// ResultSection[], quindi va interpolato e mai concatenato con `+` o `.join()`.
const table = instance.getSlot('Table')

const classes = ['table-wrap', 'table-responsive', overflowClass].filter(Boolean).join(' ')

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) Le classi `table-overflow-start` / `table-overflow-end` NON si scrivono a
//    mano nel markup: le aggiunge e rimuove a runtime `tableIndicators()`
//    (poste-it.js), agganciato in start-script.js riga 451. Nel sorgente del kit
//    il div è sempre e solo `table-wrap table-responsive`. La variante `position`
//    documenta quindi uno stato runtime, non una scelta d'autore: le emetto
//    perché il modello Figma le espone, ma vanno lette come stato JS.
// 2) Il componente `Table/Default` annidato nello slot non ha ancora un Code
//    Connect: finché non ce l'ha, lo slot rende solo i discendenti collegati
//    (.atom/table/caption e .building-blocks/table/row) e NON l'elemento
//    <table class="table ..."> che li deve contenere. Va creato un template per
//    `Table/Default` che emetta <table>, <thead>/<tbody>/<tfoot> e le classi
//    `table-hover` / `table-bordered` / `table-striped`.
// 3) Nel kit il viewport sta quasi sempre dentro <figure class="figure-table">
//    (che porta figcaption e la variante `figure-table-bordered`): il modello
//    Figma non ha un componente per quel wrapper.
export default {
  example: figma.code`<div class="${classes}">${table}</div>`,
  id: 'building-blocks-table-responsive-viewport',
  metadata: {
    nestable: true,
    props: { position: overflowClass },
  },
}
