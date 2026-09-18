// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=17996-112733
// source=kit_posteit_current/includes-da/navigation/left-side-offcanvas-sites.html
// component=.offcanvas-panel
import figma from 'figma'

const instance = figma.selectedInstance
const panelId = instance.getString('Panel ID')
const menuName = instance.getString('Menu name')
const items = instance.getSlot('Items')
const level = instance.getEnum('level', {
  none: 'none',
  '0': '0',
  '1': '1',
  '2': '2',
})
const shown = level === 'none' || level === '0'
const navigationAttrs = level === 'none'
  ? ''
  : figma.code` data-menu-lv="${level}" data-menu-name="${menuName}"`

export default {
  example: figma.code`
    <div id="${panelId}" class="offcanvas-panel ${shown ? 'offcanvas-panel-show' : 'offcanvas-panel-hide'}"${navigationAttrs}>
      <div class="side-offcanvas-content-wrap">
        <div class="row"><div class="col-sm-12">${items}</div></div>
      </div>
    </div>
  `,
  id: 'offcanvas-panel',
  metadata: { nestable: true, props: { level } },
}
