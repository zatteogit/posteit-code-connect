// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=16361-111170
// source=kit_posteit_current/assets-da/core/css/core.css
// component=scrim
import figma from 'figma'

const instance = figma.selectedInstance
const tipo = instance.getEnum('tipo', {
  modal: 'modal-backdrop fade in',
  offcanvas: 'side-offcanvas-scrim',
})

export default {
  example: figma.code`<div class="${tipo}"></div>`,
  id: 'scrim',
  metadata: { nestable: true, props: { tipo } },
}
