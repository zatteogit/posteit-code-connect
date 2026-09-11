// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=22255-134527
// source=kit_posteit_current/includes-da/object/forms-vol-example-00.html
// component=form-row
import figma from 'figma'

const instance = figma.selectedInstance

// [11/09] La riga di campi dentro un pannello: `.row > .col-sm-N`
// (forms-vol-example-00.html:8-15). Nel kit le colonne sono percentuali della
// riga, quindi in Figma sono FILL senza morsetti: i min/max di `grid-column`
// valgono solo al primo livello, sul container. `breakpoint` governa la sola
// resa Figma (a xs le colonne si impilano per variante): il markup e' lo stesso.
const columns = instance.getEnum('columns', { 1: 'col-sm-12', 2: 'col-sm-6', 3: 'col-sm-4' })
const breakpoint = instance.getEnum('breakpoint', { 'sm-md-lg': '', xs: '' })
const c1 = instance.getSlot('Column 1')
const c2 = instance.getSlot('Column 2')
const c3 = instance.getSlot('Column 3')

const cells =
  columns === 'col-sm-12'
    ? figma.code`<div class="${columns}">${c1}</div>`
    : columns === 'col-sm-6'
      ? figma.code`<div class="${columns}">${c1}</div><div class="${columns}">${c2}</div>`
      : figma.code`<div class="${columns}">${c1}</div><div class="${columns}">${c2}</div><div class="${columns}">${c3}</div>`

export default {
  example: figma.code`<div class="row">${cells}</div>`,
  id: 'layout-form-row',
  metadata: { nestable: true, props: { columns, breakpoint } },
}
