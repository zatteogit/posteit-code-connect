// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=11316-81026
// source=kit_posteit_current/includes-da/navigation/drilldown-menu.html
// component=.building-blocks/drilldown/item
import figma from 'figma'

const instance = figma.selectedInstance

// Una voce del menu a livelli: 16/24 semibold blu, padding 8/24
// (`.drilldown-menu-content .drilldown-section-obj ul li`, core.css 12273-12342;
// SPEC-NAVIGATION.md § 1.7).
const label = instance.getString('label')

// ⚠ IL CHEVRON DECIDE IL TAG, non un'icona in più — ed è la stessa distinzione
// del kit, dove le voci sono di due specie:
//   yes -> `<li><button aria-controls="panel-…" aria-expanded="…">` che APRE il
//          livello successivo (drilldown-menu.html righe 89-100): resta nel
//          menu, e `aria-expanded` è ciò che ne annuncia lo stato;
//   no  -> `<a>` foglia del layer-03, che NAVIGA e chiude il menu.
// Il glifo non è markup: è lo pseudo-elemento della voce, `008a-navigate-next`
// a riposo e `001b-arrow-forward` su hover/active, spostato da `right: 20` a
// `right: 24` — riprodotto in Figma con un padding.
const chevron = instance.getEnum('chevron', {
  yes: true,
  no: false,
})

// Gli stati, e dove cadono:
//   default -> nessuna classe;
//   hover   -> pseudo-classe: fondo #F2F8FF, testo #4270E4 e sottolineato;
//   active  -> `class="menu-item-active"` sul <li> (riga 90), fondo #F2F8FF.
// hover e active rendono lo stesso fondo: a distinguerli è il colore del testo,
// che su hover cambia e su active no.
const state = instance.getEnum('state', {
  default: 'default',
  hover: 'hover',
  active: 'active',
})
const isActive = state === 'active'

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) `aria-controls` È VUOTO SU QUASI TUTTE LE VOCI DEL KIT (`aria-controls=""`,
//    righe 91-100): solo quella attiva lo valorizza. Un attributo ARIA vuoto è
//    peggio che assente — dice che c'è un legame e non dice quale. Emetto un
//    segnaposto valorizzato e segnalo il difetto al kit.
// 2) IL `title` È VUOTO SU TUTTE (`title=""`). Stessa specie di difetto:
//    l'attributo c'è, il contenuto no. Emetto l'etichetta.
// 3) IL BERSAGLIO NON HA PROPERTY. Quale pannello apre (`aria-controls`) o dove
//    porta (`href`) è l'unica cosa che distingue una voce dall'altra, e in
//    Figma non c'è. Emetto segnaposto.
// 4) LA LARGHEZZA 364 È DELLA COLONNA, non della voce: è modellata qui perché
//    a lg il layer misura così, ma appartiene a `drilldown/layer`. Chi
//    istanzia la voce fuori da quella colonna eredita un numero che non è suo.
export default {
  example: chevron
    ? figma.code`<li${isActive ? ' class="menu-item-active"' : ''}><button aria-controls="panel-livello" aria-expanded="${isActive ? 'true' : 'false'}" title="${label}">${label}</button></li>`
    : figma.code`<li${isActive ? ' class="menu-item-active"' : ''}><a href="#" title="${label}">${label}</a></li>`,
  id: 'building-blocks-drilldown-item',
  metadata: {
    nestable: true,
    props: { state, chevron },
  },
}
