// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2711-35893
// source=kit_posteit_current/pages/posteit-area/cerca/cerca-spedizioni.shtml
// component=.legacy/accordion-header/search/child
import figma from 'figma'

const instance = figma.selectedInstance

// Identificazione del costrutto nel kit.
// Le variabili legate a questo componente sono `color/text/default`
// = #1a1c1e e `color/neutral/80` = #c6c6c9, cioè $color_neutral_10 e
// $color_neutral_80 (dls/_variables.scss 11 e 15). È la coppia di
// `.panel-group-accordion` (_base-element.scss 3304-3322): il `.panel` ha
// `border-bottom: 1px solid $color_neutral_80` e il toggle ha
// `color: $color_neutral_10`.
// Il markup di riferimento è l'accordion annidato nella scheda di un risultato
// di ricerca: cerca-spedizioni.shtml righe 1150-1182, che usa
// `<h4 class="panel-title">` (livello 4 perché sta dentro l'<h3> della scheda).
//
// COME FUNZIONA L'INDICATORE QUI (vedi atom-accordion-indicator.figma.ts).
// La regola di _base-element.scss 473-483 sui due <span data-obj="collapsed"> /
// <span data-obj="in"> — sempre entrambi nel DOM, visibilità decisa dal CSS in
// base a `.collapsed` sul toggle genitore — vale SOLO per i toggle `.btn-link`,
// `.btn-filter` e `.show-more`. Questo componente NON è uno di quelli: dentro
// `.panel-group-accordion` il segno +/- è uno pseudo-elemento sul toggle
//     .panel-group-accordion .panel-heading .accordion-toggle:after          { content: "-" }
//     .panel-group-accordion .panel-heading .accordion-toggle.collapsed:after { content: "+" }
//     (_base-element.scss 3324-3341)
// quindi NON esiste alcun markup di icona da emettere. Vedi DIVERGENZE 1.
const state = instance.getEnum('state', {
  closed: 'closed',
  open: 'open',
})

const isOpen = state === 'open'

// Il titolo NON è una property del componente: è un layer di testo libero
// ("Accordion Item Title", nodo 2711:35934) senza binding. Lo leggo con findText
// e controllo il tipo, perché in caso di fallimento torna un ErrorHandle truthy
// (non null). Vedi DIVERGENZE 2.
const titleLayer = instance.findText('Accordion Item Title')
const title = titleLayer && titleLayer.type === 'TEXT' ? titleLayer.textContent : 'Titolo sezione'

const toggleClasses = ['accordion-toggle', isOpen ? '' : 'collapsed'].filter(Boolean).join(' ')

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) LE ICONE +/- NON ESISTONO NEL MARKUP. In Figma il componente contiene due
//    istanze `dettaglio/019a-plus-m` e `dettaglio/020a-minus-m` (una per
//    variante), ma dentro `.panel-group-accordion` il segno è disegnato dal CSS
//    con `content: "+"` / `content: "-"` sullo pseudo-elemento `:after` del
//    toggle. Non le risolvo e non le emetto: non hanno controparte nel DOM.
//    Le due varianti Figma producono quindi lo stesso markup a meno della classe
//    `collapsed`. Lato Figma il +/- andrebbe modellato come decorazione, non
//    come istanza di icona.
//    Nota: era questa la differenza sostanziale con il gemello
//    `.legacy/accordion-header/search/parent` — un `.btn-filter`, con le icone
//    dello sprite davvero presenti. Quel gemello è stato RITIRATO il 01/08
//    (atto 25): `.btn-filter` è codice morto nel kit, provato per valore, e il
//    componente non era fedele nemmeno a quella classe. Questo invece resta:
//    `.panel-group-accordion .accordion-toggle` è viva.
// 2) IL TITOLO NON È UNA PROPERTY: il componente espone solo `state`, il testo è
//    un layer non collegato. Serve una property TEXT `label`.
// 3) MANCA IL CONTENITORE. `.accordion-toggle` prende colore, padding e segno
//    +/- solo se discende da `.panel-group-accordion` (tutti i selettori del DLS
//    sono nella forma `.panel-group-accordion .panel-heading .accordion-toggle`),
//    e il border-bottom sta su `.panel`. Un template di header non può emettere
//    né il gruppo né il panel: fuori dal genitore giusto questo markup non ha
//    resa. Servirebbe un componente Figma `accordion/group`.
// 4) IL LIVELLO DI HEADING non è modellato: qui uso <h4> come in
//    cerca-spedizioni.shtml 1154, ma l'accordion "object"
//    (includes-da/object/pills-light-accordion-more.html riga 6) usa <h3>.
//    Dipende dalla gerarchia di pagina.
// 5) GLI ID DI AGGANCIO non hanno property in Figma: `href` / `aria-controls` /
//    `aria-labelledby` puntano ai segnaposto `search-child-01` e
//    `heading-search-child-01`, da sostituire in integrazione. Nel kit c'è anche
//    `data-parent="#result-accordionunique"` (comportamento `panel-group-unique`,
//    un solo pannello aperto per volta), che dipende dal gruppo e qui è omesso.
// 6) IL PANNELLO collassabile non fa parte di questo componente (è solo lo
//    header): il `<div class="panel-collapse collapse nojs-block">` con dentro
//    `.panel-body` va aggiunto dal chiamante.
export default {
  example: figma.code`<div class="panel-heading" id="heading-search-child-01"><h4 class="panel-title"><a class="${toggleClasses}" role="button" data-toggle="collapse" href="#search-child-01" aria-expanded="${isOpen}" aria-controls="search-child-01" title="${title}">${title}</a></h4></div>`,
  id: 'context-specific-accordion-header-search-child',
  metadata: {
    nestable: true,
    props: { state },
  },
}
