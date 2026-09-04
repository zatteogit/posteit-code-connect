// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=9175-60198
// source=kit_posteit_current/assets-da/core/css/dls/_base-element.scss
// component=button-default
import figma from 'figma'

const instance = figma.selectedInstance

const label = instance.getString('Label Text')

const sizeClass = instance.getEnum('Size', {
  default: '',
  xs: 'btn-xs',
})

// [Margin] L'asse porta il PADDING ORIZZONTALE, non un'utility di margine, e due
// dei suoi tre valori non emettono nessuna classe — perche' nel kit a sceglierli
// e' la POSIZIONE, non il markup:
//
//   .btn-xs.btn-default:not(.btn-cta)          padding: 2px 0     core.css:9967
//   .btn + .btn-xs.btn-default:not(.btn-cta)   padding: 2px 4px   core.css:9974
//   .btn-responsive.btn-default                padding: 2px 8px   core.css:13494 · :13705
//                                                                 (bande CHIUSE xs e sm)
//
// La seconda e' una regola sul FRATELLO ADIACENTE: al secondo `.btn` della riga
// la cascata da' 4px da sola, quindi `Margin=default` non ha una classe da
// emettere. Misurato dal DOM su 50 pagine x 4 larghezze (502 `.btn-default` resi,
// tools/gate/sonda_btn_default.mjs): 164 «da solo» a padX 0, 64 «dopo un .btn» a
// padX 4, 10 `.btn-responsive` a padX 8.
//
// ⚠ La mappatura precedente diceva `none: 'm-0'`. E' un'ancora falsa: `m-0` e'
// un'utility di MARGINE, ortogonale, che nel kit compare su alcune istanze
// (`btn btn-xs btn-default btn-link m-0`) e non su tutte quelle a padding 0.
// Emetterla per ogni bottone primo della riga stampa una classe che il kit non ha.
const marginClass = instance.getEnum('Margin', {
  default: '',
  none: '',
  responsive: 'btn-responsive',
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
// ⚠ LA DIFFERENZA COL GEMELLO È REALE nel DOM e nel CSS:
//
//   `.btn-default, .mode-light .btn-default`              → color: **#0047bb**
//   `.concept-b:not(.mode-dark) .btn-default,`
//   `.panel-cards-trendy:not(.mode-dark) .btn-default`     → color: **#1a1c1e**
//   (core.css 10057-10067)
//
// Quindi: `on-white` (etichetta blu) è il caso BASE, e `on-light` (etichetta
// neutra) è il caso che vale **dentro `.concept-b` o una card trendy**. Tutti e
// due hanno una controparte nel kit, e nessuno dei due è inventato.
//
// Cadono due affermazioni opposte, che convivevano nel repo:
//   • questo template diceva «`on-light` e `on-white` producono lo stesso
//     codice, vanno UNIFICATI»: falso. Le classi emesse sono le stesse, ma il
//     colore reso no — perché a deciderlo è l'ANTENATO, e un template che
//     guarda solo le classi del proprio elemento non lo può vedere;
//   • HANDOFF diceva «è ENFASI, non tema»: giusto sull'effetto (blu contro
//     neutro), sbagliato sulla causa. Non è una proprietà del bottone: è la
//     sezione che lo contiene.
//
// Nomi nel kit: `building-block-button-default` (caso base) e
// `button/text/on-concept` (dentro `.concept-b` o `.panel-cards-trendy`). Il
// terzo caso, `.mode-dark .btn-default` → **#ffffff**, che nel kit esiste
// (core.css:10081) e in Figma non è modellato. Il caso neutro è per giunta
// definito proprio come `:not(.mode-dark)`. Il nome libero resta per il caso 3.
const classes = ['btn', sizeClass, 'btn-default', stateClass, marginClass]
  .filter(Boolean)
  .join(' ')

// [Is Link] Property BOOLEAN NON VISIVA (default true): true emette <a href>,
// false emette <button type="button"> (50 <a> / 15 <button> nel markup del kit). Non è un asse variante perché
// non cambia la resa: nel DOM, su 23 combinazioni di classe per 4 larghezze
// (375/768/992/1200), ogni elemento da solo nel contenitore ha proprietà
// calcolate identiche (22 su 23). L'unica differenza è `.btn-overlay`, che su
// <button> lascia passare il fondo UA #EFEFEF perché la classe non dichiara
// background: nel kit quella classe compare solo su <a> (1 occorrenza).
// Due elementi affiancati non isolano il tag, perché
// `.btn + .btn-xs.btn-default:not(.btn-cta)` (core.css:9974) dà padding
// 2px 4px al secondo: la differenza segue la posizione, non il tag, ed è
// modellata dall'asse Margin.
const isLink = instance.getBoolean('Is Link')

export default {
  example: isLink
    ? figma.code`<a class="${classes}" href="#" title="${label}">${
        iconPosition === 'leading' ? iconMarkup : ''
      }${label}${iconPosition === 'trailing' ? iconMarkup : ''}</a>`
    : figma.code`<button type="button" class="${classes}" title="${label}">${
        iconPosition === 'leading' ? iconMarkup : ''
      }${label}${iconPosition === 'trailing' ? iconMarkup : ''}</button>`,
  id: 'button-text-default',
  metadata: {
    nestable: true,
    props: { size: sizeClass, state: stateClass, iconPosition, element: isLink ? 'a' : 'button' },
  },
}
