// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=9187-16644
// source=kit_posteit_current/assets-da/core/css/dls/_base-element.scss
// component=button/text/on-dark
import figma from 'figma'

const instance = figma.selectedInstance

const label = instance.getString('Label Text')

const sizeClass = instance.getEnum('Size', {
  default: '',
  xs: 'btn-xs',
})

// Margin=none corrisponde all'utility `m-0` usata nel kit
// (es. "btn btn-xs btn-default btn-link m-0").
const marginClass = instance.getEnum('Margin', {
  default: '',
  none: 'm-0',
})

const stateClass = instance.getEnum('State', {
  enabled: '',
  hover: '',
  pressed: '',
  disabled: 'disabled',
})

const iconPosition = instance.getEnum('Icon Position', {
  default: 'leading',
  trailing: 'trailing',
})

const hasIcon = instance.getBoolean('Has Icon')
const icon = hasIcon ? instance.getInstanceSwap('Icon Type') : null
let iconCode
if (icon && icon.type === 'INSTANCE') {
  iconCode = icon.executeTemplate().example
}

const iconMarkup = iconCode ? figma.code`<span class="icon">${iconCode}</span>` : ''

// Stesse classi della variante on-white/on-light: `btn [btn-xs] btn-default`.
// Su fondo scuro cambia solo il colore, e lo decide il CONTESTO:
//     .mode-dark .btn-default     -> testo bianco     (_base-element.scss 2708)
//     .mode-dark .btn-default svg -> icona bianca     (riga 2748)
// `.mode-dark` sta sulla sezione contenitore (`.content-wrap`, `.content`,
// `.panel-cards-trendy`, `.main-pills`), mai sul bottone.
const classes = ['btn', sizeClass, 'btn-default', stateClass, marginClass]
  .filter(Boolean)
  .join(' ')

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) Terzo caso della stessa famiglia: `button/text/on-white`, `on-light` e
//    `on-dark` producono TUTTI E TRE lo stesso codice. Vanno unificati in un solo
//    `button/text`, spostando la scelta del fondo sul contenitore di sezione,
//    che è dove il CSS la mette davvero.
// 2) Attenzione a una trappola del DLS: `.concept-b:not(.mode-dark) .btn-default`
//    e `.panel-cards-trendy:not(.mode-dark) .btn-default` (righe 2691-2693)
//    forzano il testo a $color_neutral_10 invece del blu. Dentro quei due
//    contenitori il bottone testuale è NERO, non blu, anche in modalità chiara —
//    un terzo colore che in Figma non è modellato da nessuna variante.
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
// Nel markup di PRODUZIONE del kit, per questa famiglia: 50 <a> / 15 <button>.
const isLink = instance.getBoolean('Is Link')

export default {
  example: isLink
    ? figma.code`<a class="${classes}" href="#" title="${label}">${
        iconPosition === 'leading' ? iconMarkup : ''
      }${label}${iconPosition === 'trailing' ? iconMarkup : ''}</a>`
    : figma.code`<button type="button" class="${classes}" title="${label}">${
        iconPosition === 'leading' ? iconMarkup : ''
      }${label}${iconPosition === 'trailing' ? iconMarkup : ''}</button>`,
  id: 'button-text-on-dark',
  metadata: {
    nestable: true,
    props: { size: sizeClass, state: stateClass, iconPosition, mode: 'dark', element: isLink ? 'a' : 'button' },
  },
}
