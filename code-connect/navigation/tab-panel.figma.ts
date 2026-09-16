// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=17988-112550
// source=kit_posteit_current/pages/posteit-area/private/myposte/bpol/conti.shtml
// component=.tab-panel
import figma from 'figma'

const instance = figma.selectedInstance
const panelId = instance.getString('Panel ID')
const labelledBy = instance.getString('Labelled by')
const active = instance.getBoolean('active')
const content = instance.getSlot('Content')
const presentation = instance.getEnum('presentation', {
  default: 'default',
  vertical: 'vertical',
})
const body = presentation === 'vertical'
  ? figma.code`<div class="tab-pane-content">${content}</div>`
  : content

export default {
  example: figma.code`
    <div id="${panelId}" role="tabpanel" aria-labelledby="${labelledBy}" class="tab-pane${active ? ' active' : ''}">
      ${body}
    </div>
  `,
  id: 'tab-panel',
  metadata: { nestable: true, props: { active, presentation } },
}
