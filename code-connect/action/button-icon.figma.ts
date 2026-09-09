// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=9175-59885
// source=kit_posteit_current/assets-da/core/css/dls/_base-element.scss
// component=button-icon
import figma from 'figma'

const instance = figma.selectedInstance

// Bottone sola-icona: nel kit è `.btn.btn-cta` (riga 2636), che azzera il
// margin-right dell'icona interna.
//
// L'asse `Size` ha tre valori e tutti e tre hanno un'ancora. ⚠ `responsive`
// e' stato dichiarato «senza ancora» il 07/09 e la diagnosi era sbagliata due
// volte — v. la nota in coda a questo file: la classe da censire non e'
// `.btn-icon` ma `.btn-cta`, che e' l'ancora dichiarata di questa famiglia due
// righe piu' su. Misurato l'08/09:
//   • kit: `.btn.btn-responsive.btn-cta` compare 26 volte, 12 delle quali in
//     `includes-da/object/pills-light-genericform-btn.html` (3 tipi x 2 stati
//     x 2 tag), e il CSS la dichiara in due bande chiuse — `core.css:13501`
//     (max 767) e `:13712` (768-991): `padding: 2px 5px` su `.btn-responsive`
//     (h 2.25rem = 36, 14/30). Da md cade sulla regola base;
//   • Figma: le 12 varianti `Size=responsive` hanno 48 istanze VIVE, su
//     `ui-elements-form`, dentro lo SLOT `Buttons Inline` di `button-group`.
// ⚠ `.btn-responsive` SOSTITUISCE `.btn-xs`: nel kit non compaiono mai insieme.
const sizeClass = instance.getEnum('Size', {
  default: '',
  xs: 'btn-xs',
  responsive: 'btn-responsive',
})

// `tertiary` in Figma corrisponde a `.btn-default` nel kit: sfondo e bordo
// trasparenti (riga 2684), che è il terzo livello di gerarchia.
const typeClass = instance.getEnum('Type', {
  primary: 'btn-primary',
  secondary: 'btn-secondary',
  tertiary: 'btn-default',
})

const stateClass = instance.getEnum('State', {
  enabled: '',
  hover: '',
  pressed: '',
  disabled: 'disabled',
})

// `Icon Type` NON C'È PIÙ come property dichiarata sul set (dichiarate:
// Focus Ring, Is Link, Type, Size, State). Verificato con
// get_context_for_code_connect (nodo 9175:59885): l'unico discendente è
// un'istanza chiamata "dettaglio/019a-plus-m" — il glifo di default della
// library, non uno scelto per questo bottone — presente su TUTTE le
// varianti, con `properties: {}`: nessuno scambio esposto. La risolvo
// cercando la prima istanza connessa il cui id Code Connect è un'icona
// (`icon-*`): non ce n'è un'altra candidata in questo componente, quindi
// il match generico non rischia di prendere il nodo sbagliato, e un
// override manuale sull'istanza (icona diversa dal default) resta
// comunque riflesso.
const icon = instance.findConnectedInstances((node) => {
  const id = node.codeConnectId()
  return typeof id === 'string' && id.indexOf('icon-') === 0
})[0]
let iconCode
if (icon && icon.type === 'INSTANCE') {
  iconCode = icon.executeTemplate().example
}

const classes = ['btn', sizeClass, 'btn-cta', stateClass, typeClass].filter(Boolean).join(' ')

// Il nome accessibile arriva dal <title> dentro l'<svg> dello sprite, che è
// responsabilità del template dell'icona: qui non va aggiunto un title fisso.
// [Is Link] Property BOOLEAN NON VISIVA (default true): true emette <a href>,
// false emette <button type="button"> (10 <a> / 14 <button> nel markup del kit). Non è un asse variante perché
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
    ? figma.code`<a class="${classes}" href="#"><span class="icon">${iconCode}</span></a>`
    : figma.code`<button type="button" class="${classes}"><span class="icon">${iconCode}</span></button>`,
  id: 'button-icon',
  metadata: {
    nestable: true,
    props: { size: sizeClass, type: typeClass, state: stateClass, element: isLink ? 'a' : 'button' },
  },
}

// ── PERCHE' `Size=responsive` E' STATO DICHIARATO «SENZA ANCORA», E PERCHE' ERA
//    FALSO (08/09) ─────────────────────────────────────────────────────────────
// Il 07/09 questo valore era stato marcato `cc-gate: valore-non-mappato-
// dichiarato`, e la stessa misura aveva autorizzato il ritiro delle 12 varianti.
// Il censimento sbagliava per DUE ragioni indipendenti, e la coppia lo rendeva
// credibile — e' la stessa struttura del caso `box-message-rack-file` (05/09):
//   1. CLASSE SBAGLIATA. Ho censito `.btn-icon` (1 occorrenza, mai con
//      `.btn-responsive`) mentre l'ancora di questa famiglia e' `.btn-cta`,
//      dichiarata due righe sopra la mappatura, nel commento di apertura.
//      Con la classe giusta le occorrenze sono 26.
//   2. RADICE DELLO SLOT LETTA COME FRAME ORFANO. Risalendo il `parent` da un
//      nodo raggiunto per id nudo, il contenuto autorato dentro uno SLOT porta
//      alla radice dell'albero STACCATO dello slot, che ha `parent === null` e
//      il NOME DELLO SLOT (qui `Buttons Inline`). Si legge come materiale morto.
//      `getInstancesAsync` non vede le istanze dentro gli slot: il censimento
//      che le trova cammina i frame di pagina, entrando in un'INSTANCE solo
//      attraverso uno SLOT — e ne trova 48.
// Costo evitato: la cancellazione avrebbe distrutto 48 istanze vive, senza undo.
