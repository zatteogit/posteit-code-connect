// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=9225-20778
// source=kit_posteit_current/assets-da/core/css/dls/_base-element.scss
// component=button/text/on-light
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

// Il bottone testuale nel kit è `btn [btn-xs] btn-default` (51 occorrenze):
// sfondo e bordo trasparenti ma metriche da bottone (.btn, height 3.25rem,
// padding, margin-bottom 8px).
// NON va aggiunto `btn-link`: quello è il componente link/default, che azzera
// padding e height (1.5rem) e quindi si allinea in modo diverso.
const classes = ['btn', sizeClass, 'btn-default', stateClass, marginClass]
  .filter(Boolean)
  .join(' ')

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) `on-light` E `on-white` PRODUCONO LO STESSO CODICE. Nel DLS il selettore è
//    `.btn-default, .mode-light .btn-default` (_base-element.scss 2684): la
//    regola base e quella "su fondo chiaro" sono la STESSA dichiarazione, scritte
//    insieme. `.mode-light` non aggiunge nulla a `.btn-default` — esiste solo per
//    ri-affermare il tema chiaro dentro una sezione che potrebbe ereditare
//    `.mode-dark`. Non c'è quindi nessuna differenza fra bianco e "chiaro" da
//    esprimere in markup: i due componenti Figma vanno unificati in un unico
//    `button/text`, con la distinzione di fondo spostata sul contenitore.
//    Fino ad allora questo template e button-text-on-white.figma.ts restano
//    volutamente gemelli — non è una svista.
// 2) Vale anche qui la nota di `button/default/on-dark`: la famiglia
//    on-white / on-light / on-dark è una tassonomia di CONTESTO applicata al
//    componente sbagliato. Nel CSS il contesto è `.mode-light` / `.mode-dark`
//    sulla sezione (11 occorrenze di `content-wrap … mode-light` nel kit),
//    mai una classe sul bottone.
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
  id: 'button-text-on-light',
  metadata: {
    nestable: true,
    props: { size: sizeClass, state: stateClass, iconPosition, mode: 'light', element: isLink ? 'a' : 'button' },
  },
}
