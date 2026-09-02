// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=15136-5866
// source=kit_posteit_current/assets-da/core/css/dls/_base-element.scss:689
// component=.atom/content-multiwrap-pattern
import figma from 'figma'

// Componente visuale dei soli ::before/::after di
// .content-multiwrap-pattern. Il nodo DOM e le classi sono emessi da
// .layout/content-multiwrap; questo atomo non ha markup autonomo.
export default {
  example: figma.code`<!-- visual-only: ::before / ::after di .content-multiwrap-pattern -->`,
  id: 'atom-content-multiwrap-pattern',
  metadata: { nestable: false },
}
