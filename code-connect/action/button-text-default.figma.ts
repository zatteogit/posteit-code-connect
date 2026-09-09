// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=9175-60198
// source=kit_posteit_current/assets-da/core/css/dls/_base-element.scss
// component=button-default
import figma from 'figma'

const instance = figma.selectedInstance

const label = instance.getString('Label Text')

// [Padding] L'ASSE PORTA IL PADDING ORIZZONTALE, NON UN MARGINE — e la mappatura
// precedente (`none` -> `m-0`) era un'ancora falsa, misurata e smentita il 06/09.
//
// Il kit da' al `.btn-default` piccolo TRE padding orizzontali, e a sceglierli e'
// anche la POSIZIONE:
//     .btn-xs.btn-default:not(.btn-cta)             padding: 2px 0     (core.css:9967)
//     .btn + .btn-xs.btn-default:not(.btn-cta)      padding: 2px 4px   (core.css:9974)
//     .btn-responsive.btn-default  (bande xs e sm)  padding: 2px 8px   (:13494, :13705)
// In Figma le tre varianti misurano 76 / 84 / 92 con la stessa etichetta: 0, 4 e 8
// di padding per lato. L'asse E' quello.
//
// ⚠ `m-0` NON gli corrisponde, ed e' un conto: sui 260 `.btn-default` non-link resi
// dal kit (50 pagine x 4 larghezze, `tools/gate/sonda_btn_default.mjs`), `m-0` sta
// su 12 dei 164 con padding 0 e su 0 dei 64 con padding 4. Emetterlo su ogni
// `Padding=none` significa scriverlo su 164 bottoni dove il kit ne ha 12: `m-0` e'
// un'utility del CONSUMATORE, non una proprieta' del componente, e non ha carrier.
//
// ⚠ Lo stesso file lo diceva gia' in fondo — «la differenza segue la posizione, non
// il tag, ed e' modellata dall'asse Padding» — cioe' portava due letture incompatibili
// dello stesso asse a settanta righe di distanza. Fra due voci che si contraddicono
// decide la misura.
//
// ⚠ E la classe non si CONCATENA a `btn-xs`: la sostituisce. Le due sessioni del
// 06/09 hanno misurato lo stesso fatto e scritto due implementazioni — una che
// aggiunge `marginClass` in coda alle classi, una che lo mette al posto della
// taglia. A decidere e' il kit: `btn btn-responsive btn-default` compare 13 volte
// e `btn btn-xs ... btn-responsive` mai. Concatenarle stampa una combinazione che
// il kit non ha.
//
// ⚠ RINOMINATO il 09/09 (decisione dell'utente): l'asse si chiamava `Margin` e i
// suoi valori `default | none | responsive`. Ora e' `Padding`, e `default` e'
// diventato `adjacent` — perche' quel valore non e' il caso base ma il fratello
// adiacente (`.btn + .btn-xs.btn-default`), e in questo file `default` e' la parola
// RISERVATA a chi nel kit ha davvero una classe che finisce in `-default`. Le
// varianti conservano il proprio id, quindi nessuna istanza si e' mossa.
//
// Delle tre, solo la terza ha una classe: `.btn-responsive`, che nel kit SOSTITUISCE
// `.btn-xs` (13 occorrenze di `btn btn-responsive btn-default`, zero con `btn-xs`).
// Le altre due non emettono niente: il 4px lo decide la cascata, non il markup.
const responsive = instance.getEnum('Padding', {
  adjacent: false,
  none: false,
  responsive: true,
})

// `.btn-responsive` sta al posto di `.btn-xs`, quindi la taglia si legge DOPO.
const sizeClass = responsive ? 'btn-responsive' : instance.getEnum('Size', {
  default: '',
  xs: 'btn-xs',
})

const stateClass = instance.getEnum('State', {
  enabled: '',
  hover: '',
  pressed: '',
  disabled: 'disabled',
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
const classes = ['btn', sizeClass, 'btn-default', stateClass]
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
// modellata dall'asse Padding — v. il blocco [Padding] in testa, che ne porta
// la misura e la ragione per cui quel padding non emette nessuna classe.
const isLink = instance.getBoolean('Is Link')

// [Has Label] Property BOOLEAN (default true), costruita il 04/09. Decide se
// l'etichetta e' VISIBILE, non se esiste: nel kit un `.btn-default` sola-icona
// ha SEMPRE il testo nel markup, nascosto da un'utility. Censite tutte le
// occorrenze sul markup, **31**, e si dividono in due classi:
//   · `sr-only` (24) — l'etichetta non si rende MAI, a nessuna banda: e' un
//     bottone icon-only e il testo resta per i lettori di schermo;
//   · `hidden-*` (7) — si rende a certe bande e non ad altre: `hidden-xs` (6,
//     conti e carte) e `hidden-md hidden-xs` (1, «Contatta» su myposte/index).
// Il template non sa a quale banda appartiene l'istanza, quindi emette il caso
// che vale sempre e non toglie mai il nome accessibile: `sr-only`. E' la stessa
// scelta gia' fatta su `navbar-object` — un bottone sola-icona senza nome
// accessibile non e' ammissibile, quindi `false` produce `sr-only` e non
// l'assenza dell'etichetta. Il caso responsive resta a chi compone: nel markup
// e' la coppia di utility, in Figma il valore per banda.
//
// ⚠ SENZA QUESTA PROPERTY il caso si modellava con `button-icon`, la cui ancora
// e' `.btn-cta` — un'ancora falsa — oppure con un override `visible` muto sul
// TEXT. E il margine dell'icona (`ms-1` / `me-1`, 4px) NON e' esprimibile qui:
// con l'etichetta accesa e' il gap fra i due, spenta diventa il padding del
// wrap. Il markup lo porta comunque, perche' la classe sta sull'icona.
const hasLabel = instance.getBoolean('Has Label')
const labelMarkup = hasLabel
  ? figma.code`${label}`
  : figma.code`<span class="sr-only">${label}</span>`

export default {
  example: isLink
    ? figma.code`<a class="${classes}" href="#" title="${label}">${
        iconPosition === 'leading' ? iconMarkup : ''
      }${labelMarkup}${iconPosition === 'trailing' ? iconMarkup : ''}</a>`
    : figma.code`<button type="button" class="${classes}" title="${label}">${
        iconPosition === 'leading' ? iconMarkup : ''
      }${labelMarkup}${iconPosition === 'trailing' ? iconMarkup : ''}</button>`,
  id: 'button-text-default',
  metadata: {
    nestable: true,
    props: { size: sizeClass, state: stateClass, iconPosition, hasLabel, element: isLink ? 'a' : 'button' },
  },
}
