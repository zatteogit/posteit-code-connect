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

// Ordine classi allineato al markup del kit: btn, size, state, type
// (es. "btn btn-xs btn-primary", "btn disabled btn-primary").
const classes = ['btn', sizeClass, stateClass, typeClass].filter(Boolean).join(' ')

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
    props: { size: sizeClass, type: typeClass, state: stateClass, element: isLink ? 'a' : 'button' },
  },
}
