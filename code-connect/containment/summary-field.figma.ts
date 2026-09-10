// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=11305-10474
// source=kit_posteit_current/includes-da/object/pills-light-genericform-summary.html
// component=summary-field
import figma from 'figma'

const instance = figma.selectedInstance

// Una voce del riepilogo: etichetta piccola sopra, valore sotto. Nel kit è
//   <div class="form-group">
//     <span class="label-like stable" id="id-riepilogo-nome">Nome</span>
//     <p class="form-control-static" aria-describedby="id-riepilogo-nome">Salvatore</p>
//   </div>
// (pills-light-genericform-summary.html righe 24-27).
//
// `.label-like stable` è 14/24 con `margin-bottom: 4`, `.form-control-static`
// è 16/24, ed entrambi sono `#1A1C1E` (core.css 4821-4832, 5666-5677,
// 5745-5749): l'etichetta NON è grigia, è nera più piccola. È la differenza che
// si sbaglia guardando il disegno.
const label = instance.getString('label')
const value = instance.getString('value')

// `has-link` / `link` (10/09): la riga sotto il valore, come la rende
// carte.shtml («cosa significa?» sotto «Saldo disponibile»):
//   <a href="#" title="…" class="fs-small text-underline">cosa significa?</a>
// dentro lo stesso `.form-group`, dopo il `<p>`. 14/20 sottolineato
// (core.css:363 `.text-underline`, :407 `.fs-small`). Spento di default.
const hasLink = instance.getBoolean('has-link')
const link = instance.getString('link')

// `stable` è ciò che distingue l'etichetta di un riepilogo da quella di un
// campo compilabile: quest'ultima si muove al focus, questa no — non c'è nulla
// da compilare. Non è una property, è la natura del componente.

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) IL LEGAME `id` ↔ `aria-describedby` NON È MODELLATO, ed è ciò che rende la
//    coppia leggibile a uno screen reader: senza, il valore viene letto come un
//    paragrafo sciolto, senza sapere di cosa è il valore. Emetto la coppia con
//    un id segnaposto; serve una property TEXT per l'id, o una convenzione
//    dichiarata sul componente.
// 2) IL `.form-group` È IL CONTENITORE DELLA VOCE, non del riepilogo: nel kit
//    ogni coppia ne ha uno, e la colonna ne contiene n. Lo emetto qui perché
//    appartiene alla voce, ma in Figma il building block parte dall'etichetta e
//    il wrapper non si vede.
// 3) IL VALORE È UN `<p>`, non uno `<span>`. Sembra un dettaglio e non lo è: è
//    ciò che gli dà l'andare a capo e il margine. Chi ricostruisce dal disegno
//    tende a usare due `<span>`.
export default {
  example: figma.code`
    <div class="form-group">
      <span class="label-like stable" id="id-riepilogo-voce">${label}</span>
      <p class="form-control-static" aria-describedby="id-riepilogo-voce">${value}</p>
      ${hasLink ? figma.code`<a href="#" title="${link}" class="fs-small text-underline">${link}</a>` : ''}
    </div>
  `,
  id: 'building-blocks-summary-field',
  metadata: {
    nestable: true,
  },
}
