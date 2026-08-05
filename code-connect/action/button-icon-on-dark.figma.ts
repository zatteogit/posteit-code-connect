// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=9175-60397
// source=kit_posteit_current/assets-da/core/css/dls/_base-element.scss
// component=button/icon/on-dark
import figma from 'figma'

const instance = figma.selectedInstance

// Bottone sola-icona: nel kit è `.btn.btn-cta` (riga 2636), che azzera il
// margin-right dell'icona interna.
const sizeClass = instance.getEnum('Size', {
  default: '',
  xs: 'btn-xs',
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

const icon = instance.getInstanceSwap('Icon Type')
let iconCode
if (icon && icon.type === 'INSTANCE') {
  iconCode = icon.executeTemplate().example
}

const classes = ['btn', sizeClass, 'btn-cta', stateClass, typeClass].filter(Boolean).join(' ')

// Come per `button/default/on-dark`: il tema scuro nel DLS è un CONTESTO, non
// una variante del bottone. Le regole sono `.mode-dark .btn-*`
// (_base-element.scss 2696-2712) e, per l'icona, `.mode-dark .btn-primary svg`
// / `.btn-secondary svg` / `.btn-default svg` (righe 2738-2752), che invertono
// il `fill` dello sprite. `.mode-dark` sta sulla sezione contenitore, mai sul
// bottone: il markup emesso qui è identico a `button/icon/on-light`.
//
// Il nome accessibile arriva dal <title> dentro l'<svg> dello sprite, che è
// responsabilità del template dell'icona: qui non va aggiunto un title fisso.
//
// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) `button/icon/on-dark` e `button/icon/on-light` producono lo STESSO codice:
//    sono due componenti Figma per un solo componente reale. Vanno unificati,
//    spostando la scelta chiaro/scuro sul contenitore di sezione.
// 2) Nel kit non esiste NESSUN bottone sola-icona su fondo scuro: `.mode-dark`
//    compare su `.content-wrap`, `.content`, `.panel-cards-trendy`,
//    `.main-pills` e `.overlay-sustainability-content`, e in nessuno di questi
//    c'è un `.btn-cta`. La combinazione è quindi legittima come regola CSS ma
//    non validata da nessuna pagina reale: da verificare col team prima di
//    considerarla supportata.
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
// Nel markup di PRODUZIONE del kit, per questa famiglia: 10 <a> / 14 <button>.
const isLink = instance.getBoolean('Is Link')

export default {
  example: isLink
    ? figma.code`<a class="${classes}" href="#"><span class="icon">${iconCode}</span></a>`
    : figma.code`<button type="button" class="${classes}"><span class="icon">${iconCode}</span></button>`,
  id: 'button-icon-on-dark',
  metadata: {
    nestable: true,
    props: { size: sizeClass, type: typeClass, state: stateClass, mode: 'dark', element: isLink ? 'a' : 'button' },
  },
}
