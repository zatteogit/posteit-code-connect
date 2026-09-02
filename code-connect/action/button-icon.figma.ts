// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=9175-59885
// source=kit_posteit_current/assets-da/core/css/dls/_base-element.scss
// component=building-blocks/button/icon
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
// modellata dall'asse Margin.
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
