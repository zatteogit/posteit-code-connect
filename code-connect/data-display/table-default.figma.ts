// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=10697-238
// source=kit_posteit_current/includes-da/object/pills-light-genericform-table.html
// component=table
import figma from 'figma'

const instance = figma.selectedInstance

// `style` è finalmente il posto giusto per i tre modificatori di tabella del
// DLS: nel kit sono TUTTI classi sul <table>, non sulla riga.
//   default  -> nessuna classe aggiuntiva, solo `.table` (_base-element.scss 4483)
//   bordered -> `.table-bordered` (righe 4487-4494): border 1px $color_neutral_80
//               su tutte le celle di thead/tbody/tfoot
//   striped  -> `.table-striped` (riga 4592): `>tbody>tr:nth-of-type(2n+1)` con
//               sfondo $color_neutral_97 — lo zebrato dipende dalla PARITÀ della
//               riga, quindi non può stare sulla riga stessa
//   hover    -> `.table-hover` (riga 4596): `>tbody>tr:hover` — pseudo-classe,
//               esiste solo come classe sul <table>
// Tutti e quattro i valori della variante sono mappati: un valore non mappato
// diventerebbe `undefined` a runtime.
const styleClass = instance.getEnum('style', {
  default: '',
  bordered: 'table-bordered',
  striped: 'table-striped',
  hover: 'table-hover',
})

// Caption e Rows sono property SLOT: le risolvo con getSlot e le interpolo
// dentro figma.code. Sono ResultSection[], quindi vanno SOLO interpolate e mai
// concatenate con `+` o `.join()` (darebbero `[object Object]`).
//
// Lo slot Caption rende l'istanza di `.table/caption`, che emette già il
// suo <caption class="caption caption-light"> completo: qui non va riavvolto.
// ⚠ GLI SLOT SONO PER VARIANTE, non uno solo (misurato il 12/09 rigenerando lo
// snapshot). Il set dichiara `Caption Top`/`Caption Bottom` e `Rows With Top
// Caption`/`Rows With Bottom Caption`/`Rows Without Caption`, e li sceglie la
// variante `caption = top | bottom | none` — che fino a oggi questo template non
// leggeva affatto: `getSlot('Caption')` e `getSlot('Rows')` non risolvevano
// niente, e la tabella usciva SENZA righe.
//
// ⚠ I nomi non si unificano in Figma: rinominare una property slot col nome
// dell'altra non le fonde — lascia DUE property omonime (provato il 12/09 su nodi
// usa-e-getta), cioè una collisione che Code Connect non sa risolvere. La fusione
// avviene solo al `combineAsVariants`. Quindi il ramo sta qui.
//
// Nel kit `caption-side` decide anche l'ORDINE nel DOM, ma il `<caption>` è
// sempre il PRIMO figlio del `<table>`: a spostarlo visivamente è la classe
// `caption-bottom` sul caption stesso, che l'istanza dello slot porta già.
const captionPlacement = instance.getEnum('caption', {
  top: 'top',
  bottom: 'bottom',
  none: 'none',
})

const caption =
  captionPlacement === 'top'
    ? instance.getSlot('Caption Top')
    : captionPlacement === 'bottom'
      ? instance.getSlot('Caption Bottom')
      : ''

// Lo slot Rows rende le istanze di `building-block-table-row` (varianti
// default/striped/hover) o `building-block-table-row-bordered` (variante
// bordered) usando i template già esistenti — non li riscrivo qui.
const rows =
  captionPlacement === 'top'
    ? instance.getSlot('Rows With Top Caption')
    : captionPlacement === 'bottom'
      ? instance.getSlot('Rows With Bottom Caption')
      : instance.getSlot('Rows Without Caption')

const classes = ['table', styleClass].filter(Boolean).join(' ')

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) `style` è un ENUM a scelta singola, ma nel CSS `table-bordered`,
//    `table-striped` e `table-hover` sono classi INDIPENDENTI e cumulabili: il
//    kit stesso scrive `<table class="table table-hover table-bordered">`
//    (pills-light-genericform-table.html riga 19). Con l'enum quella combinazione
//    — che è il default reale del kit — non è rappresentabile. Lato Figma
//    servirebbero tre property BOOLEAN (`bordered`, `striped`, `hover`) al posto
//    dell'unica variante `style`.
// 2) Conseguenza della 1: esistono due componenti riga distinti
//    (`building-block-table-row` e `building-block-table-row-bordered`) solo
//    perché `bordered` è modellato come variante della tabella E come componente
//    riga separato. In codice le due righe producono markup identico: vanno
//    unificate in un solo componente riga.
// 3) Sempre conseguenza della 1: su `building-block-table-row` restano
//    `type=striped` e `state=hover`, che ora sono coperti da questo componente e
//    sulla riga producono markup inerte. Vanno rimossi dal componente riga.
// 4) Lo slot Rows è PIATTO: non modella <thead>/<tbody>/<tfoot>, che nel kit sono
//    obbligatori perché tutti i selettori del DLS sono nella forma
//    `.table>thead>tr>th` / `.table>tbody>tr>td` / `.table>tfoot>tr>th`
//    (righe 4562-4590). Emetto un solo <tbody> — che è ciò che il parser HTML
//    inserirebbe comunque in assenza di wrapper — ma le righe con `type=header`
//    vanno spostate a mano in <thead> e quelle con `type=footer` in <tfoot>,
//    altrimenti perdono il `border-bottom` di `.table>thead>tr>th` (riga 4586).
//    Lato Figma servirebbero tre slot separati (`Head`, `Body`, `Foot`).
// 5) Questo componente NON include il wrapper scrollabile
//    `<div class="table-wrap table-responsive">` (che è
//    `building-block-table-responsive-viewport`) né il
//    `<figure class="figure-table">` con figcaption (che è `Figure/Table`).
//    Entrambi hanno un template, ma in Figma lo slot `Table` di `Figure/Table`
//    punta a QUESTO componente saltando il viewport: la catena
//    figure > table-wrap > table va composta a mano.
export default {
  example: figma.code`<table class="${classes}">${caption}<tbody>${rows}</tbody></table>`,
  id: 'table-default',
  metadata: {
    nestable: true,
    props: { style: styleClass, caption: captionPlacement },
  },
}
