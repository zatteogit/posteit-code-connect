// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=10698-192
// source=kit_posteit_current/includes-da/object/pills-light-genericform-table.html
// component=figure-table
import figma from 'figma'

const instance = figma.selectedInstance

// I due contenuti sono property SLOT: li risolvo con getSlot e li interpolo
// dentro figma.code. Sono ResultSection[], quindi vanno SOLO interpolati e mai
// concatenati con `+` o `.join()`.
//   Figcaption -> l'istanza di `.table/figcaption`, che emette già il suo
//                 <figcaption class="figcaption"> completo: qui non va riavvolto.
//   Table      -> l'istanza di `Table/Default` (o del `building-block/table/
//                 responsive-viewport` che la contiene) — vedi DIVERGENZE punto 5.
// ⚠ GLI SLOT SONO PER VARIANTE, non uno solo (misurato il 12/09 rigenerando lo
// snapshot). Il set dichiara `Figcaption Top`/`Figcaption Bottom` e `Table With
// Top Caption`/`Table With Bottom Caption`: `getSlot('Figcaption')` non
// risolveva niente, e la figure usciva senza didascalia e senza tabella.
// Si sceglie con la variante, letta PRIMA perché serve qui.
//   Figcaption -> l'istanza di `.table/figcaption`, che emette già il suo
//                 <figcaption class="figcaption"> completo: qui non va riavvolto.
//   Table      -> l'istanza di `Table/Default` (o del `building-block/table/
//                 responsive-viewport` che la contiene) — vedi DIVERGENZE punto 5.
//
// ⚠ E i due nomi NON si unificano in Figma: rinominare una property slot col nome
// dell'altra non le fonde — lascia DUE property omonime (provato il 12/09 su nodi
// usa-e-getta), cioè la collisione che Code Connect non sa risolvere. La fusione
// avviene solo al `combineAsVariants`. Quindi il ramo sta qui, non là.
const placementSlot = instance.getEnum('placement', { top: 'top', bottom: 'bottom' })
const figcaption =
  placementSlot === 'top' ? instance.getSlot('Figcaption Top') : instance.getSlot('Figcaption Bottom')
const table =
  placementSlot === 'top'
    ? instance.getSlot('Table With Top Caption')
    : instance.getSlot('Table With Bottom Caption')

// Questo è il `<figure class="figure-table">` che mancava a
// `building-block-table-responsive-viewport` (suo punto 3) e a `Table/Default`
// (suo punto 5).
//
// `placement` nel kit è PRIMA DI TUTTO ordine nel DOM, e solo in seconda battuta
// una classe:
//   top    -> il <figcaption> precede il .table-wrap e resta `class="figcaption"`
//             (pills-light-genericform-table.html righe 355-356). Il CSS applicato
//             è il solo `.figure-table .figcaption { padding-bottom: .5rem }`
//             (_base-element.scss 4514).
//   bottom -> il <figcaption> segue il .table-wrap e prende in più `caption-bottom`
//             (righe 476-510), che è la classe che fa tutto il lavoro:
//             caption-side, border-top, sfondo $color_neutral_97, padding 16/24 e
//             i margini negativi di ricucitura (_base-element.scss 4519-4553).
// Entrambi i valori del set sono mappati: un valore non mappato diventerebbe
// `undefined` a runtime.
const placement = instance.getEnum('placement', {
  top: 'top',
  bottom: 'bottom',
})

// `figure-table-bordered` è una classe di SOLO MARKUP: cercata in tutto il CSS,
// non ha nessuna regola propria (`core.css` 11748-11855). Il suo unico effetto è
// sul figcaption discendente, dove decide `padding: 16px 24px` col filetto su tre
// lati invece di `16px 0` senza filetto (11829 e 11855). Per questo in Figma è una
// BOOLEAN e non produce alcuna differenza visiva sulla figure stessa.
//
// ⚠ `bordered` NON È PIÙ dichiarata QUI (dichiarate oggi: Figcaption, Table,
// placement). Prima duplicava a mano l'omonima VARIANT dell'atomo annidato
// `table-figcaption` (atom-table-figcaption.figma.ts), e quel file avvertiva
// di tenerle allineate a mano — un accoppiamento fragile. Ora la leggo
// direttamente dall'istanza dentro lo slot `Figcaption`, con
// `findConnectedInstance` (istanza annidata, non un id fisso di layer): le
// due non possono più disallinearsi, perché ce n'è una sola. Nel kit la
// forma bordata resta la più comune — 3 occorrenze su 5 — da cui il
// fallback `true` se lo slot risultasse vuoto.
const figcaptionInstance = instance.findConnectedInstance('atom-table-figcaption')
const bordered =
  (figcaptionInstance && figcaptionInstance.type === 'INSTANCE'
    ? figcaptionInstance.getEnum('bordered', { no: false, yes: true })
    : undefined) ?? true
const figureClass = bordered ? 'figure-table figure-table-bordered' : 'figure-table'

const example =
  placement === 'bottom'
    ? figma.code`<figure class="${figureClass}">${table}${figcaption}</figure>`
    : figma.code`<figure class="${figureClass}">${figcaption}${table}</figure>`

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) `placement=bottom` È INCOMPLETO E LO RESTERÀ finché non si tocca l'atomo.
//    L'ordine nel DOM lo controllo da qui, ma la classe `caption-bottom` va
//    sull'elemento <figcaption>, che è emesso da `.table/figcaption` — il
//    quale non ha nessuna property per dichiararla e scrive sempre e solo
//    `class="figcaption"`. Da dentro uno slot non posso riscrivere il markup del
//    figlio. Risultato: con `placement=bottom` il figcaption finisce nel posto
//    giusto ma senza sfondo, senza filetto e senza padding. Serve una property
//    (BOOLEAN `bottom` o VARIANT `placement`) su `.table/figcaption`, tenuta
//    allineata a questa — oppure, meglio, spostare qui la resa del figcaption.
// 2) ✅ CHIUSA (02/09): `figure-table-bordered` non ha una regola propria — è
//    la forma PIÙ COMUNE nel kit (3 occorrenze su 5: righe 236, 355, 590) e
//    rimette il bordo attorno al caption in basso
//    (`.figure-table-bordered .figcaption.caption-bottom`, _base-element.scss
//    4561; senza, il DLS azzera il border-top, riga 4532) — ma non serve più
//    una BOOLEAN propria: la property "bordered" di questo componente è
//    stata rimossa da Figma, e ora la leggo dall'atomo `table-figcaption`
//    dentro lo slot (v. sopra), che la porta già.
// 3) `figcaption-light` (sfondo bianco invece di $color_neutral_97,
//    _base-element.scss 4556) è usata su tre dei quattro caption in basso del kit
//    e non è modellata né qui né sull'atomo.
// 4) Il kit ha una TERZA forma non modellata: `<figure class="figure-table
//    figure-table-bordered flex flex-column-reverse">` con il figcaption PRIMO nel
//    DOM e ULTIMO visivamente (riga 590). È l'idioma corretto quando il caption
//    deve essere letto prima della tabella pur comparendo sotto: non è
//    riducibile né a `top` né a `bottom`. Servirebbe un terzo valore.
// 5) Lo slot `Table` in Figma punta direttamente a `Table/Default`, ma nel kit il
//    <table> dentro una figure è SEMPRE avvolto da
//    `<div class="table-wrap table-responsive">` (righe 237, 477, 592) — cioè da
//    `building-block-table-responsive-viewport`. Se in Figma si inserisce la
//    tabella nuda, il markup emesso perde lo scroll orizzontale. Il viewport
//    andrebbe reso obbligatorio nello slot (o assorbito qui).
// 6) Il legame `aria-describedby` fra <table> e <figcaption> (e gli `id`
//    `figcap01`/`h-capt-01`/`desc-capt-01` che lo reggono) è per-istanza e non ha
//    property in Figma: non lo emetto perché richiede di scrivere un attributo
//    sul <table>, che appartiene a un altro template. Va aggiunto in
//    integrazione — senza, la figure non è accessibile.
export default {
  example,
  id: 'figure-table',
  metadata: {
    nestable: true,
    props: { placement, bordered },
  },
}
