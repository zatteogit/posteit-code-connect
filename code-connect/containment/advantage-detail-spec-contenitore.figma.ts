// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=631-4648
// source=kit_posteit_current/includes-da/object/cards-detailed-recommended-01.html
// component=.building-blocks/advantage-detail-spec/contenitore
import figma from 'figma'

// RINOMINATO il 05/08: il componente si chiamava `.building-blocks/advantage`,
// nome vago da cui era nata una voce di backlog che proponeva di spezzarlo in
// due perché «copre due ancore». Misurato il kit, le due ancore sono i due
// CONTENUTI alternativi di **un solo contenitore**: `div.advantage-detail-spec`
// (`col-xs-6 col-sm-4`, con `pt-3 py-md-1 my-md-2 ps-sm-4 ps-md-5
// border-sm-left`) ospita o la forma prezzo — `p.price-info` + `p.price-detail`
// con `.price-value`/`.price-supvalue`/`.price-currency` — oppure la forma
// livello — `div.level-detail` + `ul.level-range > li.level-value`. Stesso div,
// stesse classi, in `cards-detailed-recommended-01.html:26` e
// `cards-detailed-levelrange-01.html:26`. Un contenitore, un componente:
// l'asse `type` è la forma fedele, e spezzarlo sarebbe stato allontanarsi dal kit.
//
// ⚠ L'`id` Code Connect resta **`building-blocks-advantage`** anche dopo la
// rinomina, e non è una svista: è referenziato da tre altri template
// (`hero-scheda-prodotto-elenco`, `building-blocks-card-details-content`,
// `card-detailed-bg`) via `findConnectedInstance` / `codeConnectId()`, e
// cambiarlo li romperebbe **in silenzio** — `findConnectedInstance` torna un
// ErrorHandle truthy, non un errore. Il nome Figma descrive, l'id **referenzia**:
// il primo segue il kit, il secondo segue i suoi consumatori.

const instance = figma.selectedInstance

// Il componente copre 5 "type" molto diversi fra loro nel kit (un blocco
// prezzo, un blocco testuale label+valore, il blocco level-range) e i nomi
// dei layer di testo cambiano da combinazione type/color a combinazione:
// es. "title" minuscolo esiste SOLO su type=value+color=accent, "Title"
// maiuscolo su type=level/word+color=default e type=value small+color=accent,
// "Info"/"Word" solo sulle varianti color=accent di word/word-small... Sintomo
// di un componente Figma cresciuto per copia-incolla di layer piuttosto che
// per property condivise fra varianti (da segnalare lato Figma).
// Poiché in un'istanza è sempre attiva una sola combinazione type/color, i
// nomi non entrano mai in conflitto fra loro: possiamo quindi provare più
// nomi in cascata e prendere il primo che esiste nella variante corrente.
function text(...layerNames: string[]): string {
  for (const name of layerNames) {
    const handle = instance.findText(name)
    if (handle && handle.type === 'TEXT') {
      return handle.textContent
    }
  }
  return ''
}

const hasSubinfo = instance.getBoolean('has subinfo')
// "has info" non risulta legata (nessun riferimento "visible") a nessun layer
// del componente: nel kit non c'è un equivalente. Probabile residuo di una
// versione precedente del componente. Esposta solo in metadata.props.
const hasInfo = instance.getBoolean('has info')
const hasRegularPrice = instance.getBoolean('has regular price')
// "has border" non ha una classe nel building block stesso: nel kit il
// bordo (`border-sm-left` / `border-md-left`) sta sul contenitore
// `.advantage-detail-spec` che è ESTERNO a questo componente (vive nel
// genitore `.building-blocks/card/details-content`). Qui viene solo esposta
// via metadata.props perché il genitore la applichi al proprio wrapper.
const hasBorder = instance.getBoolean('has border')

const type = instance.getEnum('type', {
  value: 'value',
  'value small': 'value-small',
  word: 'word',
  'word small': 'word-small',
  level: 'level',
})

// `color=accent` è l'unico caso con una classe dedicata nel DLS:
// `.price-detail.text-emphasis` (cards-detailed-recommended-01.html riga 29).
const color = instance.getEnum('color', {
  default: '',
  accent: 'text-emphasis',
})

const label = text('title', 'Info', 'Title')
const value1 = text('units', 'Units', 'Word', 'Subtitle')
const value2 = text('cents', 'Cents')
const currency = text('currency', 'Currency Symbol', 'Currency')
const discount = text('discount', 'Discount')
const subinfo = text('subinfo', 'Subinfo', 'Subtext')
const levelTitle = text('Title')
const levelSubtitle = text('Subtitle')

// Prezzo precedente barrato, mostrato solo se "has regular price"
// (cards-detailed-recommended-01.html righe 35-39).
const discountBlock = hasRegularPrice
  ? figma.code`<div class="inline-block relative my-1"><p class="fw-regular mb-0 previous-offer"><del>${discount}</del></p></div>`
  : ''
const subinfoBlock = hasSubinfo ? figma.code`<p class="price-subinfo">${subinfo}</p>` : ''

// type=value / value-small: blocco prezzo (cards-detailed-recommended-01.html
// righe 26-42, cards-detailed-01.html righe 26-37). Nel kit non esiste una
// classe "small" distinta per il prezzo: "value small" riusa lo stesso markup
// di "value" (divergenza, da verificare lato Figma: la property "type" offre
// una scelta che nel DLS non produce alcuna differenza visiva).
const priceBlock = figma.code`<p class="price-info fs-small">${label}</p><p class="price-detail ${color}"><span class="price-value">${value1}</span><span class="price-supvalue">${value2}</span><span class="price-currency">${currency}</span></p>${discountBlock}${subinfoBlock}`

// type=word / word-small: blocco label+valore testuale, come negli
// "advantage-detail-spec-boxed" di cards-detailed-bg-03.html (righe 41-44).
// Anche qui il kit non distingue una versione "small" (stessa divergenza).
const wordBlock = figma.code`<p class="fs-small fw-regular mb-0">${label}</p><p class="fs-medium fw-bold mb-0">${value1}</p>${discountBlock}${subinfoBlock}`

// type=level: blocco level-range (cards-detailed-levelrange-01.html righe
// 26-42). L'elenco dei valori non è hardcoded: risolvo l'istanza figlia
// "list/level/4/3" (un raggruppamento fisso di .atom/level-range/value, non
// esposto come property) ed eseguo il suo template dinamicamente. Questo
// sotto-componente non ha ancora un Code Connect proprio (fuori scope in
// questo task): finché non viene mappato, il runtime userà il suo fallback
// di default al posto del markup reale del kit — da segnalare come gap.
const levelChild = instance.findInstance('list/level/4/3')
let levelListCode
if (levelChild && levelChild.type === 'INSTANCE') {
  levelListCode = levelChild.executeTemplate().example
}
const levelBlock = figma.code`<div class="level-detail"><p class="level-spec fs-small fw-semibold">${levelTitle}</p><p class="level-info fs-small">${levelSubtitle}</p>${levelListCode}</div>`

let content
if (type === 'level') {
  content = levelBlock
} else if (type === 'word' || type === 'word-small') {
  content = wordBlock
} else {
  content = priceBlock
}

export default {
  example: figma.code`<div class="clearfix">${content}</div>`,
  id: 'building-blocks-advantage',
  metadata: {
    nestable: true,
    props: { type, color, hasBorder, hasInfo },
  },
}
