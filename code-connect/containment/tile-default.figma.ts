// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=10718-165
// source=kit_posteit_current/includes-da/object/pills-light-genericform-tile.html
// component=tile
import figma from 'figma'

const instance = figma.selectedInstance

// I due gruppi sono property SLOT: li risolvo con getSlot e li interpolo dentro
// figma.code. Sono ResultSection[], quindi vanno SOLO interpolati e mai
// concatenati con `+` o `.join()`.
//   Content -> l'istanza di `building-block-tile-content`, che emette già il
//              suo `.tile-row` completo: qui non va riavvolta.
//   Details -> il contenuto del pannello espandibile (nel kit un `.box-summary`
//              con dentro i `.form-group`, riga 158 e seguenti).
const content = instance.getSlot('Content')
const details = instance.getSlot('Details')

// Questo è il `panel-tile` che mancava a `building-block-tile-content` (vedi
// DIVERGENZE punto 5 di tile-content.figma.ts): quasi tutto il CSS delle tile è
// scritto come `.panel-tile .tile-row …` (_forms.scss 1009-1037), quindi senza
// questo contenitore il `.tile-row` non ha resa.
//
// `layout` NON sta più qui — v. RISOLTE punto 5. Questo componente possiede il
// pannello collassabile e basta; la struttura delle colonne è di `tile-content`.
const expanded = instance.getEnum('expanded', {
  false: false,
  true: true,
})

// `nojs-block` (_utilities.scss 1171) tiene il pannello visibile senza JS ed è
// presente su tutti i panel-collapse del kit.
const collapseClasses = ['panel-collapse', 'collapse', 'in', 'nojs-block'].join(' ')

// Nel kit la tile senza pannello ha un `.panel-heading` NUDO (riga 21), mentre
// quelle espandibili hanno `id="headingTile_00"` (riga 93) perché serve come
// `aria-labelledby` del pannello. Emetto l'id solo dove c'è davvero un pannello.
const heading = expanded
  ? figma.code`<div class="panel-heading" id="heading-tile-01">${content}</div>`
  : figma.code`<div class="panel-heading">${content}</div>`

const collapse = expanded
  ? figma.code`<div id="tile-01" class="${collapseClasses}" role="region" aria-labelledby="heading-tile-01"><div class="panel-body">${details}</div></div>`
  : ''

// RISOLTE IN FIGMA IL 05/09 — v. RESIDUI.md voce 31 §1 e scratchpad/famiglia-tile.md.
// 1) e 5) `layout` è stata TOLTA da qui. Stava su tutti e due i set e i consumatori
//    la impostavano sempre uguale: era questo a farli sembrare lo stesso componente.
//    Misurato prima di eseguire: lo slot `Content` è AUTORATO da tutti e 66 i
//    consumatori vivi (predicato non distruttivo — l'ultimo segmento dell'id del
//    figlio di slot non esiste dentro la main), quindi l'asse qui governava soltanto
//    il contenuto di DEFAULT di uno slot che nessuno eredita: inerte su 66 su 66.
//    Il set passa da 4 varianti a 2, `tile-content` da 4 a 3.
//
// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 2) I DUE LATI DEL COLLAPSE SONO SU COMPONENTI DIVERSI. Qui c'è il pannello
//    (`.in`), ma il controllo che lo apre — `<button class="… collapsed show-more">`
//    con `data-toggle`, `data-target`, `aria-expanded` e `aria-controls`
//    (riga 132) — sta dentro lo slot `Content`, cioè dentro `tile-content`, che non
//    modella `expanded`. Il risultato è che `expanded=true` apre il pannello ma
//    lascia il bottone in stato chiuso: i due stati possono divergere e nulla lo
//    impedisce. Servirebbe un solo componente proprietario di entrambi i lati.
// 3) Gli id di aggancio (`headingTile_00` / `#collapseTile_00`, e la coppia
//    aria-controls / aria-labelledby) sono per-istanza e non hanno property in
//    Figma. Li emetto come segnaposto `tile-01`: vanno sostituiti in
//    integrazione. Servirebbe una property TEXT `tile-id`.
// 4) Nel kit ogni tile espandibile vive dentro
//    `<div class="panel-group panel-group-unique panel-group-accordion" id="accordionunique-N">`
//    (righe 91, 227, 451) e il bottone porta `data-parent="#accordionunique-N"`:
//    è ciò che rende le tile mutuamente esclusive. Quel contenitore non è
//    modellato per le tile — `Accordion/Default` è il componente più vicino ma è
//    un altro componente, con il proprio slot `Items`. Va deciso in Figma se la
//    tile espandibile è un caso d'uso di `Accordion/Default` o se serve un
//    `tile/group` dedicato.
// 6) Il modificatore `panel-tile-spid` (usato nel kit per le tile di login SPID)
//    non ha nessuna property in Figma.
// 7) ⚠ APERTA DAL COLLASSO DEL 05/09: lo stato «espandibile ma CHIUSO» non è più
//    rappresentabile. In Figma la variante `expanded=false` non contiene il nodo
//    slot `Details`, quindi «niente pannello» e «pannello chiuso» collassano in un
//    valore solo, e questo template emette il pannello soltanto per `expanded=true`.
//    Il kit ce l'ha (`.panel-collapse.collapse` senza `.in`, riga 156). Servirebbe
//    una BOOLEAN `expandable` che accenda `Details` su tutte e due le varianti — ma
//    aggiungere lo slot a `expanded=false` chiede `createSlot()`, che genera un id
//    di property NUOVO: il set si ritroverebbe due `Details`. Da fare quando la
//    combinazione servirà a un consumatore: oggi non la usa nessuno.
export default {
  example: figma.code`<div class="panel panel-tile">${heading}${collapse}</div>`,
  id: 'tile-default',
  metadata: {
    nestable: true,
    props: { expanded },
  },
}
