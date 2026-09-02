// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=9187-15713
// source=kit_posteit_current/assets-da/core/css/dls/_base-element.scss
// component=building-block/link/base
import figma from 'figma'

const instance = figma.selectedInstance

const label = instance.getString('Label')

// Nel kit il link ha UNA SOLA dimensione: `.btn.btn-link` (riga 2949) ha
// specificità 0,2,0 e viene dopo `.btn-xs` (riga 2578, 0,1,0), quindi
// sovrascrive font-size, line-height, height e padding — su un btn-link la
// classe `btn-xs` è inerte.
// Nel kit il link non varia per dimensione: il set espone il solo asse `State`.

// hover nel kit è la pseudo-classe `.btn.btn-link:hover` (underline): nessuna classe.
// `pressed` (#00297A) e' un terzo colore, non una terza classe: come hover,
// nel kit e' la pseudo-classe `.btn.btn-link:active`. Mappato perche' una
// variante viva non mappata diventa `undefined` a runtime.
const stateClass = instance.getEnum('State', {
  enabled: '',
  hover: '',
  pressed: '',
})

// Le due posizioni condividono un unico INSTANCE_SWAP `Icon Type`.
const icon = instance.getInstanceSwap('Icon Type')
let iconCode
if (icon && icon.type === 'INSTANCE') {
  iconCode = icon.executeTemplate().example
}
const iconMarkup = iconCode ? figma.code`<span class="icon">${iconCode}</span>` : ''

// [Icon Position] La presenza è un booleano (`Has Icon`) e la posizione è un asse
// VARIANTE (`Icon Position`), con un unico INSTANCE_SWAP `Icon Type` condiviso.
const iconPosition = instance.getEnum('Icon Position', {
  leading: 'leading',
  trailing: 'trailing',
})
const hasIcon = instance.getBoolean('Has Icon')
const hasLeadingIcon = hasIcon && iconPosition === 'leading'
const hasTrailingIcon = hasIcon && iconPosition === 'trailing'

// Forma dominante nel kit: `btn btn-xs btn-default btn-link` (32 occorrenze,
// contro 2 senza btn-xs). Riproduco l'idioma di casa anche se btn-xs è inerte.
const classes = ['btn', 'btn-xs', 'btn-default', 'btn-link', stateClass]
  .filter(Boolean)
  .join(' ')

// [Is Link] Property BOOLEAN NON VISIVA (default true): true emette <a href>,
// false emette <button type="button"> (50 <a> / 22 <button> nel markup del kit). Non è un asse variante perché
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
        hasLeadingIcon ? iconMarkup : ''
      }${label}${hasTrailingIcon ? iconMarkup : ''}</a>`
    : figma.code`<button type="button" class="${classes}" title="${label}">${
        hasLeadingIcon ? iconMarkup : ''
      }${label}${hasTrailingIcon ? iconMarkup : ''}</button>`,
  id: 'link-default',
  metadata: { nestable: true, props: { element: isLink ? 'a' : 'button' } },
}
