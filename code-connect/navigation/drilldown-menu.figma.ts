// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=14812-1547
// source=kit_posteit_current/includes-da/navigation/drilldown-menu.html
// component=drilldown-menu
import figma from 'figma'

const instance = figma.selectedInstance
const layers = instance.getSlot('Layers')
const breakpoint = instance.getEnum('breakpoint', { 'xs-sm': '', 'md-lg': '' })
const state = instance.getEnum('state', { root: 'root', detail: 'detail' })

export default {
  example: figma.code`<nav id="drilldown-menu" class="drilldown-menu" aria-label="Menu principale"><div class="drilldown-menu-content"><div class="row">${layers}</div></div></nav>`,
  id: 'drilldown-menu',
  metadata: { nestable: true, props: { breakpoint, state } },
}
