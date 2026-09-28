// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=24299-177504
// source=kit_posteit_current/includes-da/object/pills-light-genericform-table.html
// component=.table-cell
import figma from 'figma'

const instance = figma.selectedInstance

// L'elemento è la scelta che conta: <th> è grigio per regola di tabella (core.css
// 11872: .table > * > tr > th), <td> è bianco. Il fondo grigio di un <td> lo fanno
// le classi del <table> (table-striped, table-hover), e il bianco di un <th> la
// classe thead-light sul <thead>: non stanno sulla cella, quindi `surface` non emette.
const el = instance.getEnum('element', { th: 'th', td: 'td' })
const align = instance.getEnum('align', { left: '', center: ' class="text-center"' })
const text = instance.getString('text')
const hasText = instance.getBoolean('has-text')
const hasIcon = instance.getBoolean('has-icon')
// icon-tone è la classe del kit (`icon-success`, `icon-error`). Su `error` l'icona è la croce e non segue la property `icon` (il nodo non
// è legato), quindi il template la emette da sé; `success` e `default` leggono lo scambio.
const tone = instance.getEnum('icon-tone', { default: 'default', success: 'success', error: 'error' })
const icon = hasIcon && tone !== 'error' ? instance.getInstanceSwap('icon') : undefined
const glyph = tone === 'error'
  ? figma.code`<span class="icon icon-error"></span>`
  : tone === 'success'
    ? figma.code`<span class="icon icon-success">${icon}</span>`
    : figma.code`<span class="icon">${icon}</span>`

const body = hasIcon
  ? (hasText ? figma.code`${glyph} ${text}` : glyph)
  : hasText
    ? text
    : figma.code`&nbsp;`

export default {
  example: el === 'th'
    ? figma.code`<th${align}>${body}</th>`
    : figma.code`<td${align}>${body}</td>`,
  id: '.table-cell',
  metadata: { nestable: true },
}
