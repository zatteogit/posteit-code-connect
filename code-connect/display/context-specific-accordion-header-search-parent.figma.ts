// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2711-35821
// source=kit_posteit_current/assets-da/core/css/dls/_base-element.scss
// component=.context-specific/accordion-header/search/parent
import figma from 'figma'

const instance = figma.selectedInstance

const SPRITE = '/assets-da/core/img/iconset/sprite.svg'

// Identificazione del costrutto nel kit.
// Le variabili legate a questo componente sono `semantic/color/interaction/
// default/surface/accent` = #eef0ff e `semantic/color/text/accent` = #0047bb,
// cioè $color_primary_95 e $color_primary_33 (dls/_variables.scss 23 e 26).
// L'unico selettore del DLS con quello sfondo e quel testo è `.btn-filter`
// (_base-element.scss 2649-2658), che è anche `display:flex` +
// `justify-content:space-between` + `text-align:left`: esattamente il layout
// del componente Figma (titolo a sinistra, icona a destra, 876px di larghezza).
//
// COME FUNZIONA L'INDICATORE (vedi anche atom-accordion-indicator.figma.ts).
// `.btn-filter` è uno dei tre toggle del kit — insieme a `.btn-link` e
// `.show-more` — per cui vale la regola di _base-element.scss righe 473-483:
//     .btn-filter.collapsed      > span[data-obj="in"]        { display: none }
//     .btn-filter:not(.collapsed)> span[data-obj="collapsed"] { display: none }
// Cioè: i due <span data-obj="collapsed"> e <span data-obj="in"> sono SEMPRE
// ENTRAMBI nel DOM e la visibilità la decide il CSS in base alla presenza della
// classe `.collapsed` sul toggle genitore. Il markup NON cambia fra chiuso e
// aperto: cambia solo la classe. Per questo il template emette sempre tutti e
// due gli span, e `state` governa unicamente `collapsed` + `aria-expanded`.
// Esempi reali della stessa struttura (su `.btn-link`/`.show-more`):
// pages/posteit/gamma.shtml 157-174 e pages/posteit/glossario.shtml 333-350.
const state = instance.getEnum('state', {
  close: 'close',
  open: 'open',
})

const isOpen = state === 'open'

// Il titolo NON è una property del componente: è un layer di testo libero
// ("Accordion Item Title", nodo 2711:35840) senza binding. Lo leggo con
// findText e controllo il tipo, perché in caso di fallimento torna un
// ErrorHandle truthy (non null). Vedi DIVERGENZE punto 2.
const titleLayer = instance.findText('Accordion Item Title')
const title = titleLayer && titleLayer.type === 'TEXT' ? titleLayer.textContent : 'Titolo sezione'

// Le due icone sono istanze di `dettaglio/019a-plus-m` e `dettaglio/020a-minus-m`,
// entrambe già collegate (icon-019a-plus-m / icon-020a-minus-m). Le risolvo per
// id Code Connect invece di riscriverne il markup.
// ATTENZIONE: in Figma le due istanze sono MUTUAMENTE ESCLUSIVE — "Plus Icon"
// esiste solo nella variante state=close e "Minus Icon" solo in state=open —
// mentre nel DOM devono esserci sempre entrambe. Quindi in ogni variante una
// delle due lookup fallisce e torna un ErrorHandle: in quel caso ricado sullo
// sprite, che è la stessa costante emessa dai template icona. Vedi DIVERGENZE 3.
const plusInstance = instance.findConnectedInstance('icon-019a-plus-m')
let plusIcon
if (plusInstance && plusInstance.type === 'INSTANCE') {
  plusIcon = plusInstance.executeTemplate().example
}

const minusInstance = instance.findConnectedInstance('icon-020a-minus-m')
let minusIcon
if (minusInstance && minusInstance.type === 'INSTANCE') {
  minusIcon = minusInstance.executeTemplate().example
}

// Fallback per la variante in cui l'istanza non è presente sul canvas.
const plusFallback = `<svg focusable="false"><title>Visualizza ulteriori dettagli</title><use xlink:href="${SPRITE}#019a-plus-m" href="${SPRITE}#019a-plus-m"></use></svg>`
const minusFallback = `<svg focusable="false"><title>Nascondi i dettagli</title><use xlink:href="${SPRITE}#020a-minus-m" href="${SPRITE}#020a-minus-m"></use></svg>`

const plus = plusIcon ?? plusFallback
const minus = minusIcon ?? minusFallback

// `.btn-filter` nel kit non ha mai `btn-xs`/`btn-default` accanto (vedi
// DIVERGENZE 1): emetto la coppia minima `btn btn-filter`.
const toggleClasses = ['btn', 'btn-filter', isOpen ? '' : 'collapsed'].filter(Boolean).join(' ')

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma o lato kit.
// 1) `.btn-filter` È CODICE MORTO NEL KIT. La classe è definita in
//    _base-element.scss (2649-2664, più la regola data-obj a 474/480) ma non
//    compare in NESSUNA pagina o include del kit: l'unica occorrenza in HTML è
//    `.btn-filter-search`, che è un'altra classe, locale a
//    pages/posteit-area/cerca/cerca-mappa.shtml. Non esistendo un esempio di
//    markup di riferimento, la struttura qui emessa è ricostruita per analogia
//    con gli altri due toggle della stessa regola CSS (`.btn-link` /
//    `.show-more`, gamma.shtml 157-174). Da validare col team prima di
//    considerarla lo standard.
// 2) IL TITOLO NON È UNA PROPERTY. Il componente Figma espone solo `state`: il
//    testo è un layer non collegato, quindi non è pilotabile da chi usa
//    l'istanza. Serve una property TEXT `label` (come su
//    `.building-blocks/accordion/item`).
// 3) LE ICONE SONO MODELLATE COME ESCLUSIVE. In Figma "Plus Icon" e "Minus Icon"
//    appartengono a varianti diverse; nel DOM invece coesistono sempre e la
//    scelta la fa il CSS via `.collapsed`. Le due varianti Figma dovrebbero
//    quindi produrre lo stesso markup, come già documentato per
//    `.atom/accordion/indicator`. Meglio ancora: sostituire le due icone sciolte
//    con un'istanza di `.atom/accordion/indicator`, che è esattamente questa
//    coppia di span.
// 4) NOMENCLATURA INCOERENTE. Qui la variante chiusa si chiama `close`, mentre
//    su `.context-specific/accordion-header/search/child`,
//    `.building-blocks/accordion/item` e `.atom/accordion/indicator` si chiama
//    `closed`. Da uniformare a `closed`.
// 5) GLI ID DI AGGANCIO non hanno property in Figma: `data-target` /
//    `aria-controls` puntano al segnaposto `search-accordion-01`, da sostituire
//    in integrazione. Servirebbe una property TEXT `item-id`.
// 6) Il PANNELLO collassabile non fa parte di questo componente (è solo lo
//    header): il `<div class="collapse" id="search-accordion-01">` va aggiunto
//    dal chiamante, come in glossario.shtml 331-352.
export default {
  example: figma.code`<button class="${toggleClasses}" type="button" data-toggle="collapse" data-target="#search-accordion-01" aria-expanded="${isOpen}" aria-controls="search-accordion-01" title="${title}">${title}<span data-obj="collapsed"><span class="icon">${plus}</span></span><span data-obj="in"><span class="icon">${minus}</span></span></button>`,
  id: 'context-specific-accordion-header-search-parent',
  metadata: {
    nestable: true,
    props: { state },
  },
}
