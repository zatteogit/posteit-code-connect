// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=9225-20778
// source=kit_posteit_current/assets-da/core/css/dls/_base-element.scss
// component=button-default_on-color
import figma from 'figma'

const instance = figma.selectedInstance

const label = instance.getString('Label Text')

// `Padding=responsive` (24/09, b03): `.btn-responsive` SOSTITUISCE `.btn-xs`, come in
// button-text-default — `btn btn-responsive btn-default` dentro `concept-b mode-light`.
const responsive = instance.getEnum('Padding', {
  adjacent: false,
  none: false,
  responsive: true,
})

const sizeClass = responsive ? 'btn-responsive' : instance.getEnum('Size', {
  default: '',
  xs: 'btn-xs',
})

// [Padding] L'ASSE PORTA IL PADDING ORIZZONTALE, NON UN MARGINE. Misurato il 06/09
// sul gemello `button-default`, e vale identico qui: le due varianti misurano 76 e
// 84 con la stessa etichetta, cioe' 0 e 4 di padding per lato — i due casi del kit
//     .btn-xs.btn-default:not(.btn-cta)         padding: 2px 0     (core.css:9967)
//     .btn + .btn-xs.btn-default:not(.btn-cta)  padding: 2px 4px   (core.css:9974)
// dove il secondo e' una regola sul FRATELLO ADIACENTE.
//
// ⚠ `m-0` non gli corrisponde: sui 260 `.btn-default` non-link resi dal kit sta su
// 12 dei 164 a padding 0 e su 0 dei 64 a padding 4 — e' un'utility del consumatore.
// Nessuno dei due casi emette una classe: il padding lo decide la cascata.
//
// ⚠ E QUESTO SET NON HA `responsive`, che il gemello ha dal 06/09: qui i consumatori
// vivi (`home`, `menu`, `b01`) non portano `.btn-responsive` su questa famiglia —
// e dove lo portano (menu e b01 a md·lg) usano questa famiglia al posto di
// `button-default`, che e' un difetto di famiglia aperto, non un buco dell'asse.

// Il set non ha il valore `disabled`: nel kit questa famiglia (il .btn-default
// dentro .concept-b / .panel-cards-trendy) non ha uno stato disabilitato.
const stateClass = instance.getEnum('State', {
  enabled: '',
  hover: '',
  pressed: '',
})

// ⚠ L'ASSE SI CHIAMAVA `default | trailing` E ORA E' `leading | trailing`.
// La chiave `default` era morta: `getEnum` su un valore che il set non ha
// restituisce `undefined`, quindi `iconPosition === 'leading'` era SEMPRE falso
// e l'icona in testa non veniva emessa mai — su un template che il resto del
// file dedica proprio a decidere da che parte sta. E' la firma gia' pagata con
// `Full Width At Xs` (27/08) e con `Is Link` (28/08): il markup resta valido,
// quindi ne' `tsc` ne' `parse` se ne accorgono. Trovata il 06/09 confrontando i
// `getEnum` con gli assi VIVI (`tools/check_template_variants.mjs`), perche' il
// gate che leggeva il dump era rosso per la fotografia vecchia e illeggibile.
const iconPosition = instance.getEnum('Icon Position', {
  leading: 'leading',
  trailing: 'trailing',
})

const hasIcon = instance.getBoolean('Has Icon')
// `Icon Type` NON C'È PIÙ come property dichiarata (dichiarate: Label Text,
// Has Icon, Focus Ring, Is Link, Size, Margin, State, Icon Position).
// Verificato con get_context_for_code_connect (nodo 9225:20778): il nodo
// icona è sempre "dettaglio/019a-plus-m" — il glifo di default della
// library — con `properties: {}`, e la sua visibilità resta legata a
// `Has Icon`. Nessun'altra icona compare in questo componente, quindi la
// cerco per id Code Connect generico (`icon-*`) invece che per un id
// fisso: riflette anche un eventuale override manuale sull'istanza.
const icon = hasIcon
  ? instance.findConnectedInstances((node) => {
      const id = node.codeConnectId()
      return typeof id === 'string' && id.indexOf('icon-') === 0
    })[0]
  : null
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
const classes = ['btn', sizeClass, 'btn-default', stateClass]
  .filter(Boolean)
  .join(' ')

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) Le classi emesse per `on-light` e `on-white` coincidono, ma le classi
//    emesse coincidono, il colore reso no, e a deciderlo è l'antenato.
//    Fino ad allora questo template e button-text-default.figma.ts restano
//    volutamente gemelli — non è una svista.
// 2) Vale anche qui la nota di `button/default/on-dark`: la famiglia
//    on-white / on-light / on-dark è una tassonomia di CONTESTO applicata al
//    componente sbagliato. Nel CSS il contesto è `.mode-light` / `.mode-dark`
//    sulla sezione (11 occorrenze di `content-wrap … mode-light` nel kit),
//    mai una classe sul bottone.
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
// modellata dall'asse Padding.
const isLink = instance.getBoolean('Is Link')

export default {
  example: isLink
    ? figma.code`<a class="${classes}" href="#" title="${label}">${
        iconPosition === 'leading' ? iconMarkup : ''
      }${label}${iconPosition === 'trailing' ? iconMarkup : ''}</a>`
    : figma.code`<button type="button" class="${classes}" title="${label}">${
        iconPosition === 'leading' ? iconMarkup : ''
      }${label}${iconPosition === 'trailing' ? iconMarkup : ''}</button>`,
  id: 'button-text-on-intro',
  metadata: {
    nestable: true,
    props: { size: sizeClass, state: stateClass, iconPosition, mode: 'light', element: isLink ? 'a' : 'button' },
  },
}
