// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=10718-165
// source=kit_posteit_current/includes-da/object/pills-light-genericform-tile.html
// component=Tile/default
import figma from 'figma'

const instance = figma.selectedInstance

// I due gruppi sono property SLOT: li risolvo con getSlot e li interpolo dentro
// figma.code. Sono ResultSection[], quindi vanno SOLO interpolati e mai
// concatenati con `+` o `.join()`.
//   Content -> l'istanza di `.building-blocks/tile/content`, che emette già il
//              suo `.tile-row` completo: qui non va riavvolta.
//   Details -> il contenuto del pannello espandibile (nel kit un `.box-summary`
//              con dentro i `.form-group`, riga 158 e seguenti).
const content = instance.getSlot('Content')
const details = instance.getSlot('Details')

// Questo è il `panel-tile` che mancava a `.building-blocks/tile/content` (vedi
// DIVERGENZE punto 5 di building-blocks-tile-content.figma.ts): quasi tutto il
// CSS delle tile è scritto come `.panel-tile .tile-row …` (_forms.scss 1009-1037),
// quindi senza questo contenitore il `.tile-row` non ha resa.
//
// `layout` qui NON produce classi — il `.panel.panel-tile` è identico per tutti e
// tre i valori (pills-light-genericform-tile.html righe 20, 92, 362). Serve solo a
// decidere se emettere il pannello collassabile: nel set Figma le uniche quattro
// combinazioni esistenti sono fluid/false, fixed/false, fixed/true e
// selectable/false, e infatti nel kit il `.panel-collapse` c'è solo nelle tile
// `fixed` (righe 156, 292, 523, 648, 779) e mai in `fluid` (riga 20) o
// `selectable` (riga 362). Vedi DIVERGENZE punto 1.
const layout = instance.getEnum('layout', {
  fluid: 'fluid',
  fixed: 'fixed',
  selectable: 'selectable',
})

// `expanded` esiste solo per layout=fixed. Entrambi i valori sono mappati.
const expanded = instance.getEnum('expanded', {
  false: false,
  true: true,
})

const isExpandable = layout === 'fixed'

// `nojs-block` (_utilities.scss 1171) tiene il pannello visibile senza JS ed è
// presente su tutti i panel-collapse del kit.
const collapseClasses = ['panel-collapse', 'collapse', expanded ? 'in' : '', 'nojs-block']
  .filter(Boolean)
  .join(' ')

// Nel kit la tile `fluid` ha un `.panel-heading` NUDO (riga 21), mentre le `fixed`
// hanno `id="headingTile_00"` (riga 93) perché serve come `aria-labelledby` del
// pannello. Emetto l'id solo dove c'è davvero un pannello da etichettare.
const heading = isExpandable
  ? figma.code`<div class="panel-heading" id="heading-tile-01">${content}</div>`
  : figma.code`<div class="panel-heading">${content}</div>`

const collapse = isExpandable
  ? figma.code`<div id="tile-01" class="${collapseClasses}" role="region" aria-labelledby="heading-tile-01"><div class="panel-body">${details}</div></div>`
  : ''

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) Lo slot `Details` è raggiungibile solo con layout=fixed. Il set non ha le
//    combinazioni fluid/true e selectable/true, e il kit conferma: in `fluid` e
//    `selectable` non c'è nessun `.panel-collapse`. Per gli altri due layout lo
//    slot esiste in Figma ma non ha destinazione nel DOM, quindi NON lo emetto:
//    emetterlo produrrebbe un pannello che nessun controllo può aprire. In Figma
//    lo slot `Details` e la variante `expanded` andrebbero limitati a `fixed`.
// 2) I DUE LATI DEL COLLAPSE SONO SU COMPONENTI DIVERSI. Qui c'è il pannello
//    (`.in`), ma il controllo che lo apre — `<button class="… collapsed show-more">`
//    con `data-toggle`, `data-target`, `aria-expanded` e `aria-controls`
//    (riga 132) — sta dentro lo slot `Content`, cioè dentro
//    `.building-blocks/tile/content`, che non modella `expanded` (vedi il suo
//    punto 2). Il risultato è che `expanded=true` apre il pannello ma lascia il
//    bottone in stato chiuso: i due stati possono divergere e nulla lo impedisce.
//    Servirebbe un solo componente proprietario di entrambi i lati.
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
// 5) `layout` è duplicata: sta qui E su `.building-blocks/tile/content`, dove
//    decide la struttura delle colonne. Le due vanno tenute allineate a mano.
//    Andrebbe lasciata solo sul contenuto, con qui una BOOLEAN `expandable`.
// 6) Il modificatore `panel-tile-spid` (usato nel kit per le tile di login SPID)
//    non ha nessuna property in Figma.
export default {
  example: figma.code`<div class="panel panel-tile">${heading}${collapse}</div>`,
  id: 'tile-default',
  metadata: {
    nestable: true,
    props: { layout, expanded },
  },
}
