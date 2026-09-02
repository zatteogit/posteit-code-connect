// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=10712-139
// source=kit_posteit_current/includes-da/object/pills-light-accordion-more.html
// component=accordion/default
import figma from 'figma'

const instance = figma.selectedInstance

// Gli item sono una property SLOT: la risolvo con getSlot e la interpolo dentro
// figma.code. È un ResultSection[], quindi va SOLO interpolato e mai concatenato
// con `+` o `.join()` (produrrebbe [object Object]). Lo slot rende le istanze di
// `.building-blocks/accordion/item`, che ha già un template: non lo riscrivo.
const items = instance.getSlot('Items')

// Questo è il componente che mancava a `.building-blocks/accordion/item`
// (vedi DIVERGENZE punto 2 di building-blocks-accordion-item.figma.ts): la
// classe che governa davvero la resa delle due presentation sta QUI, sul
// contenitore, non sull'item.
//   standard -> `panel-group-accordion` (_base-element.scss 3299-3347): filetto
//               fra i panel, toggle con +/- da ::after, panel-body senza padding
//               laterale. Nel kit è SEMPRE accompagnata da `panel-group-unique`
//               (pills-light-accordion-more.html riga 3, navbar-content-carrello.html
//               riga 5, footer-content-info-milano-cortina.html riga 58) — vedi
//               DIVERGENZE punto 1.
//   pills    -> `panel-group-pills` (_base-element.scss 2299-2376): ogni panel è
//               una card bianca con bordo, ombra e radius, separata da un margine
//               (`.panel-group-pills .panel+.panel`, riga 2363).
//               Nel kit: posteid.shtml riga 264, vol-01.shtml riga 179.
// Entrambi i valori del set sono mappati: un valore non mappato diventerebbe
// `undefined` a runtime.
const presentation = instance.getEnum('presentation', {
  standard: 'panel-group-unique panel-group-accordion',
  pills: 'panel-group-pills',
})

const classes = ['panel-group', presentation].filter(Boolean).join(' ')

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) `panel-group-unique` NON ha nessuna regola CSS nel DLS: è l'aggancio JS del
//    comportamento "uno alla volta" (Bootstrap collapse con `data-parent`).
//    Nel kit compare su tutti e sei i `panel-group-accordion` e su nessuno dei
//    `panel-group-pills`, quindi la emetto insieme a `panel-group-accordion` per
//    riprodurre il markup reale — ma è una scelta indipendente dalla
//    presentation. Servirebbe una property BOOLEAN `unique` in Figma.
// 2) L'`id` del gruppo (`accordionunique` nel kit) è per-istanza e non ha
//    property in Figma: lo emetto come segnaposto `accordion-01`, da sostituire
//    in integrazione. Il problema è più grosso di un nome: il comportamento
//    "uno alla volta" richiede `data-parent="#accordion-01"` su OGNI toggle
//    (pills-light-accordion-more.html riga 7), e il template dell'item non può
//    conoscere l'id del genitore. Finché in Figma non esiste una property TEXT
//    `group-id` sul gruppo, il `data-parent` va aggiunto a mano sugli item.
// 3) `presentation` è duplicata: sta qui E su `.building-blocks/accordion/item`
//    (dove decide solo `panel-pills` sul .panel). Le due vanno tenute allineate a
//    mano e nulla lo impone. Va tolta dall'item e lasciata solo sul gruppo, con
//    l'item che eredita la resa dal contenitore — che è già come funziona il CSS.
// 4) Nel kit il gruppo `standard` vive dentro `<div class="main-pills-wrap">` con
//    un `<h2>` di sezione che lo precede (pills-light-accordion-more.html righe
//    1-2). Non è modellato in Figma e non lo emetto: è impaginazione di pagina,
//    non parte del componente.
export default {
  example: figma.code`<div class="${classes}" id="accordion-01">${items}</div>`,
  id: 'accordion-default',
  metadata: {
    nestable: true,
    props: { presentation },
  },
}
