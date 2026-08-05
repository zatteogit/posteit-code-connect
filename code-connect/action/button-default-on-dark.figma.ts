// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=9103-75366
// source=kit_posteit_current/assets-da/core/css/dls/_base-element.scss
// component=button/default/on-dark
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

// Ordine classi allineato al markup del kit: btn, size, state, type.
const classes = ['btn', sizeClass, stateClass, typeClass].filter(Boolean).join(' ')

// IL BOTTONE SU FONDO SCURO NON HA UNA CLASSE PROPRIA.
// Nel DLS il tema scuro è un CONTESTO, non una variante del bottone: le regole
// sono tutte nella forma `.mode-dark .btn-*` (_base-element.scss 2696-2712 per i
// fondi, 2738-2752 per il fill degli <svg>, 2773-2820 per hover/focus/active).
//     .mode-dark .btn-primary   -> fondo bianco, testo $color_primary_33
//     .mode-dark .btn-secondary -> fondo trasparente, bordo e testo bianchi
//     .mode-dark .btn-default   -> fondo e bordo trasparenti, testo bianco
// `.mode-dark` sta sulla SEZIONE che contiene il bottone — nel kit su
// `.content-wrap`, `.content`, `.panel-cards-trendy`, `.main-pills`,
// `.overlay-sustainability-content` — mai sul bottone stesso.
// Il markup emesso qui è quindi IDENTICO a quello di `button/default/on-light`:
// è corretto, ed è tutto ciò che questo componente può produrre. Non emetto un
// wrapper `.mode-dark`: nel kit non esiste un contenitore per singolo bottone,
// e inventarlo produrrebbe markup che non sta in nessuna pagina.
//
// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) `button/default/on-dark` e `button/default/on-light` producono lo STESSO
//    codice. Sono due componenti Figma per un solo componente reale, distinti
//    solo dal contesto in cui vengono posati. Andrebbero unificati in un unico
//    `button/default` e la scelta chiaro/scuro spostata sul contenitore (un
//    componente di sezione con variante `mode`), che è come funziona il CSS.
//    Finché restano due, chi legge il Code Connect vede due volte lo stesso
//    markup senza capire cosa li distingua — da qui questa nota.
// 2) Di conseguenza `type=secondary` su fondo scuro NON è distinguibile in
//    codice da `type=secondary` su fondo chiaro, benché in Figma siano disegnati
//    diversamente (bordo bianco contro bordo blu). L'informazione esiste solo in
//    metadata.props.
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
  id: 'button-default-on-dark',
  metadata: {
    nestable: true,
    props: {
      size: sizeClass,
      type: typeClass,
      state: stateClass,
      mode: 'dark',
      element: isLink ? 'a' : 'button',
    },
  },
}
