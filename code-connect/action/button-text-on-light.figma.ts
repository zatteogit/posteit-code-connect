// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=9225-20778
// source=kit_posteit_current/assets-da/core/css/dls/_base-element.scss
// component=button/text/on-intro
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

// Il set non ha il valore `disabled`: nel kit questa famiglia (il .btn-default
// dentro .concept-b / .panel-cards-trendy) non ha uno stato disabilitato.
const stateClass = instance.getEnum('State', {
  enabled: '',
  hover: '',
  pressed: '',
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
// ⚠ LA DIFFERENZA COL GEMELLO È REALE, E NESSUNO DEI DUE DOCUMENTI CHE LA
// DESCRIVEVANO AVEVA RAGIONE — misurato dal DOM e dal CSS il 15/08.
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
// ✅ RINOMINATI il 15/08, seguendo il kit: `button/text/default` (caso base) e
// `button/text/on-concept` (dentro `.concept-b` o `.panel-cards-trendy`). Il
// vecchio `on-light` era INVERTITO — `.mode-light .btn-default` rende blu, cioè
// l'altro caso — e `on-dark` sarebbe stato peggio: quel nome appartiene al
// TERZO caso, `.mode-dark .btn-default` → **#ffffff**, che nel kit esiste
// (core.css:10081) e in Figma non è modellato. Il caso neutro è per giunta
// definito proprio come `:not(.mode-dark)`. Il nome libero resta per il caso 3.
const classes = ['btn', sizeClass, 'btn-default', stateClass, marginClass]
  .filter(Boolean)
  .join(' ')

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) ~~`on-light` e `on-white` producono lo stesso codice, vanno unificati~~
//    **FALSA, corretta il 15/08** — vedi la nota in testa al file. Le classi
//    emesse coincidono, il colore reso no, e a deciderlo è l'antenato.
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
