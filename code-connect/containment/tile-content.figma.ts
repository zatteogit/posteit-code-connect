// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=10717-154
// source=kit_posteit_current/includes-da/object/pills-light-genericform-tile.html
// component=tile-content
import figma from 'figma'

const instance = figma.selectedInstance

// I tre gruppi di contenuto sono property SLOT. Li risolvo con getSlot e li
// interpolo dentro figma.code: sono ResultSection[], quindi vanno SOLO
// interpolati e mai concatenati con `+` o `.join()` (produrrebbe
// [object Object]). Passando dagli slot i figli si risolvono da soli, senza
// hardcodarne nessuno: `building-block-tile-field`, `.tag` e
// `button/icon/on-light` hanno già un Code Connect e vengono resi dai loro
// template. Vedi DIVERGENZE punto 3 per quelli che non ce l'hanno.
const leading = instance.getSlot('Leading')
const fields = instance.getSlot('Fields')
const actions = instance.getSlot('Actions')

// I tre layout sono tre strutture di `.tile-row` distinte nel kit. Tutti e tre i
// valori sono mappati: un valore non mappato diventerebbe `undefined` a runtime.
//   fluid      -> pills-light-genericform-tile.html righe 22-24: un solo
//                 `.tile-col`, nessuna utility flex, nessuna colonna addon.
//   fixed      -> righe 94-131: `.tile-row.flex.justify-content-between` con
//                 `.tile-col.flex-grow-2` (leading + campi) e
//                 `.tile-col.tile-col-addon` (azioni) in coda.
//   selectable -> righe 364-412: come `fixed` ma con una PRIMA colonna addon che
//                 ospita la checkbox, poi i campi, poi le azioni.
// CSS di riferimento: `.panel-tile .tile-row` e `.tile-col.tile-col-addon` in
// _forms.scss 1009-1023 (i margini fra colonne usano :has/:is sulla posizione).
const layout = instance.getEnum('layout', {
  fluid: 'fluid',
  fixed: 'fixed',
  selectable: 'selectable',
})

// La colonna addon è identica per azioni e per checkbox, a parte il `.tile-wrap`
// che nel kit c'è sulle azioni (riga 131) e non sulla checkbox (riga 366, dove
// c'è direttamente un `.form-group`): il contenuto arriva dallo slot.
const actionsColumn = figma.code`<div class="tile-col tile-col-addon align-content-start align-content-md-center"><div class="row"><div class="col-xs-12"><div class="tile-wrap">${actions}</div></div></div></div>`

const selectColumn = figma.code`<div class="tile-col tile-col-addon align-content-start align-content-md-center"><div class="row"><div class="col-xs-12">${leading}</div></div></div>`

// Default = fluid: una sola colonna, il leading (quando c'è) sta nella stessa
// griglia dei campi come nel blocco 1 dell'include.
let example = figma.code`<div class="tile-row"><div class="tile-col"><div class="row gx-3">${leading}${fields}</div></div></div>`

if (layout === 'fixed') {
  example = figma.code`<div class="tile-row flex justify-content-between"><div class="tile-col flex-grow-2"><div class="row gx-3">${leading}${fields}</div></div>${actionsColumn}</div>`
} else if (layout === 'selectable') {
  example = figma.code`<div class="tile-row flex justify-content-between">${selectColumn}<div class="tile-col flex-grow-2"><div class="row gx-3">${fields}</div></div>${actionsColumn}</div>`
}

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) Nel kit ogni elemento dentro `.tile-col > .row.gx-3` è avvolto da una
//    colonna di griglia che ne decide la larghezza (`col-xs-12 col-md-3`,
//    `col-xs-6 col-md-2`, `col-xs-12 col-sm-12 col-md-1` per l'immagine…).
//    In Figma la larghezza è auto-layout e non esiste nessuna property per la
//    colonna, quindi NON la emetto: inventare un `col-*` fisso sarebbe peggio
//    che ometterlo. Servirebbe una property per campo (es. `span`) sul
//    componente `building-block-tile-field`, oppure un contratto documentato.
// 2) RISOLTA IN FIGMA IL 05/09 — `expanded` è stata TOLTA da qui. Questo template
//    lo aveva già chiesto: le due varianti producevano lo STESSO markup, perché nel
//    kit l'espansione vive su due elementi che stanno FUORI da `.tile-row`
//    (la classe `.collapsed` sul bottone `.show-more`, riga 122, e il pannello
//    fratello `.panel-collapse.collapse[.in]`, riga 523, figlio di `.panel-tile`).
//    L'asse sta ora solo su `tile`, che possiede il pannello. Il set passa da 4
//    varianti a 3. ⚠ La variante `fixed` che sopravvive è la ex `expanded=false`, e
//    il suo campo Stato era un'ISTANZA SCOLLEGATA (`FRAME "Field / Stato"`): è stata
//    ricomposta prendendo il `tile-field` della gemella prima di cancellarla.
//    V. RESIDUI.md voce 31 §1 e scratchpad/famiglia-tile.md.
// 3) Due figli annidati non hanno (ancora) un Code Connect, quindi gli slot li
//    rendono in modo incompleto:
//      - `Carte/BancoPosta Conto` nel Leading di layout=fixed: nel kit è una
//        semplice <img class="img-responsive my-2" srcset="…"> (riga 99);
//      - `toggle-element-checkbox-radio` nel Leading di layout=selectable: nel
//        kit è `.form-group > .form-check > input[type=checkbox] + label`
//        (righe 367-377).
//    Vanno creati i rispettivi template.
// 4) Il bottone delle azioni in Figma è `button/icon/on-light`, che emette
//    `<a class="btn btn-xs btn-cta … btn-default" href="#">`. Nel kit lo stesso
//    posto è occupato da `<button class="btn btn-xs btn-default btn-link …
//    show-more m-0">` (riga 122) o `btn-link m-0` (riga 415): elemento diverso
//    (<button> non <a>), classi diverse (`btn-link` invece di `btn-cta`) e, nel
//    caso espandibile, gli attributi data-toggle/data-target/aria-controls e i
//    due <span data-obj> dell'indicatore. Il componente Figma corretto per
//    quello slot non è `button/icon/on-light`.
// 5) La resa reale dipende dal contenitore `.panel.panel-tile`: quasi tutto il
//    CSS è scritto come `.panel-tile .tile-row …` (_forms.scss 1009-1037).
//    Questo template emette solo il `.tile-row`; il `panel-tile` che lo avvolge è
//    `tile` (tile-default.figma.ts). ✅ RISOLTA IL 05/09: `layout` era duplicata fra
//    i due set ed è rimasta solo qui, dove decide davvero la struttura delle colonne.
//    Il predicato che l'ha autorizzata è che lo slot `Content` di `tile` è AUTORATO
//    da tutti e 66 i consumatori vivi, quindi là l'asse governava soltanto il
//    contenuto di DEFAULT di uno slot che nessuno eredita.
export default {
  example,
  id: 'building-blocks-tile-content',
  metadata: {
    nestable: true,
    props: { layout },
  },
}
