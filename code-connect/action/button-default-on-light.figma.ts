// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=9175-59572
// source=kit_posteit_current/assets-da/core/css/dls/_base-element.scss
// component=button/default/on-light
import figma from 'figma'

const instance = figma.selectedInstance

const label = instance.getString('Label Text')

// .btn-xs esiste nel DLS (riga 2578); la size "default" non porta classe.
const sizeClass = instance.getEnum('Size', {
  default: '',
  xs: 'btn-xs',
})

const typeClass = instance.getEnum('Type', {
  primary: 'btn-primary',
  secondary: 'btn-secondary',
})

// hover/pressed nel kit sono pseudo-classi CSS (:hover / :active), non hanno
// una classe dedicata: mappano a stringa vuota. Solo disabled ha `.disabled`.
const stateClass = instance.getEnum('State', {
  enabled: '',
  hover: '',
  pressed: '',
  disabled: 'disabled',
})

const hasIcon = instance.getBoolean('Has Icon')
const icon = hasIcon ? instance.getInstanceSwap('Icon Type') : null
let iconCode
if (icon && icon.type === 'INSTANCE') {
  iconCode = icon.executeTemplate().example
}

// DUE MODIFICATORI CHE AGISCONO SUL CONTENITORE, NON SUL BOTTONE — e per
// questo sono property NON VISIVE, come `Is Link`, invece che assi variante.
//
// `btn-xs-expand` (`core.css:13477`, dentro `@media (max-width:767)`) mette
// `width: 100%`: misurato a 375·414·600·767 il bottone vale **sempre il
// contenitore**, e da 768 torna alla larghezza naturale. In Figma una variante
// non può dire «FILL solo sotto 768» — la sizing mode non si lega a un modo —
// quindi il pieno lo dichiara chi compone, mettendo l'istanza a FILL nelle
// board xs, e questa property serve a **emettere la classe**.
// Nel kit: 14 occorrenze di produzione, 13 delle quali su `button`.
const fullWidthAtXs = instance.getBoolean('Full Width At Xs')

// `btn-ellipsis` (`core.css:9990`) è `max-width: 100%` + `overflow: hidden` +
// `text-overflow: ellipsis`. Misurato in un contenitore da 200px: senza la
// classe il bottone esce a 325,75; con la classe si ferma a 200 e tronca.
// Anche qui l'effetto è un rapporto col contenitore, e in Figma si ottiene
// mettendo l'istanza a FILL e il TEXT a troncamento: la property emette la
// classe. Nel kit: 7 occorrenze di produzione, tutte `btn-ellipsis btn-secondary`
// su `assistenza-home.shtml`.
const truncate = instance.getBoolean('Truncate Label')

// Ordine classi allineato al markup del kit: btn, size, state, type
// (es. "btn btn-xs btn-primary", "btn disabled btn-primary").
const classes = ['btn', sizeClass, stateClass, typeClass, fullWidthAtXs ? 'btn-xs-expand' : '', truncate ? 'btn-ellipsis' : '']
  .filter(Boolean)
  .join(' ')

// QUESTA FAMIGLIA COPRE ANCHE IL TEMA SCURO, dal 05/08: il gemello
// `button/default/on-dark` è stato **ritirato** e le sue istanze migrate qui col
// modo `Theme=dark` sull'istanza. Non c'è niente da emettere di diverso, ed è il
// punto: nel kit il tema scuro è un CONTESTO, non una variante del bottone. Le
// regole sono tutte nella forma `.mode-dark .btn-*` (`core.css:10069-10085` per i
// fondi, `:10121` per il fill degli svg, `:10260-10275` per hover e active), e
// `.mode-dark` sta sulla SEZIONE che contiene il bottone — nel kit su
// `.content-wrap`, `.content`, `.panel-cards-trendy`, `.main-pills` — mai sul
// bottone stesso. Un wrapper `.mode-dark` per singolo bottone sarebbe markup che
// non sta in nessuna pagina, quindi non lo invento: il tema lo dichiara il
// contenitore, e in Figma lo dichiara il modo.
//
// Il ritiro è stato possibile solo dopo una correzione: `on-light` legava il
// fondo del secondary a `Theme:surface`, che a dark vale #000000, mentre il kit
// rende trasparente (enabled) e #FFFFFF (disabled). Misurato dal DOM sulla
// vetrina scura e corretto con due token di ruolo. **Prima di eliminare un
// duplicato, chiedi quale dei due è giusto.**

// [Focus Ring] Property BOOLEAN (default false): accende l'anello di focus,
// `outline: 3px solid #E47701` con offset 0 (`core.css:1380-1392`, ripetuta a
// `:1428` per `:focus-visible`; `:1405` la spegne col mouse). Non emette nessuna
// classe — `:focus` è una pseudo-classe — quindi si comporta come `hover` e
// `pressed` nella mappa di `State`.
//
// ⚠ REGOLA DI COMPOSIZIONE, MISURATA: nel kit `:focus` su un bottone NON è solo
// l'anello. `.btn-primary:hover` e `.btn-primary:focus` **condividono la stessa
// dichiarazione** (`core.css:10126-10130`), quindi un bottone a fuoco rende i
// colori dell'HOVER più l'anello: misurato dal DOM, `btn-primary` passa da
// #0047BB a #4270E4 su fondo e bordo, `btn-secondary` diventa pieno #4270E4 con
// etichetta bianca, `btn-link` aggiunge la sottolineatura. La combinazione fedele
// è quindi **`State=hover` + `Focus Ring=true`**, non `State=enabled` + anello.
// È anche la ragione per cui l'anello è un BOOLEANO e non un valore di `State`:
// il fuoco è ortogonale a taglia, tipo e stato — compone perfino con `disabled`,
// perché un `<a class="btn disabled">` resta focalizzabile (misurato: l'anello
// compare anche su `.btn-cta.disabled`). Un asse variante avrebbe moltiplicato
// Size × Type × State × Icon Position per dire una cosa sola.
const focusRing = instance.getBoolean('Focus Ring')

// [Is Link] Property BOOLEAN NON VISIVA (default true): true emette <a href>,
// false emette <button type="button">. Non e' un asse variante perche' non
// cambia la resa, e questo e' MISURATO, non asserito: dal DOM il 05/08, 23
// combinazioni di classe x 4 larghezze (375/768/992/1200), ogni elemento DA
// SOLO nel contenitore, 49 proprieta' calcolate a confronto -> 22 su 23
// identiche. L'unica differenza vera e' `.btn-overlay`, che su <button> lascia
// passare il fondo UA #EFEFEF perche' la classe non dichiara background: nel
// kit quella classe sta solo su <a> (1 occorrenza), quindi e' una trappola
// latente, non uno stato reso.
// TRAPPOLA DI METODO: due elementi affiancati NON isolano il tag, perche'
// `.btn + .btn-xs.btn-default:not(.btn-cta)` (core.css:9974) da' padding
// 2px 4px al SECONDO — la differenza segue la posizione, non il tag, ed e'
// gia' modellata dall'asse Margin.
// Nel markup di PRODUZIONE del kit, per questa famiglia: 88 <a> / 22 <button>.
const isLink = instance.getBoolean('Is Link')

export default {
  example: isLink
    ? figma.code`<a class="${classes}" href="#" title="${label}">${
        iconCode ? figma.code`<span class="icon">${iconCode}</span>` : ''
      }${label}</a>`
    : figma.code`<button type="button" class="${classes}" title="${label}">${
        iconCode ? figma.code`<span class="icon">${iconCode}</span>` : ''
      }${label}</button>`,
  id: 'button-default-on-light',
  metadata: {
    nestable: true,
    props: { size: sizeClass, type: typeClass, state: stateClass, element: isLink ? 'a' : 'button', focus: focusRing },
  },
}
