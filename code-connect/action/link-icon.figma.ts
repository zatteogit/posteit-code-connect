// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=10757-251
// source=kit_posteit_current/assets-da/core/css/dls/_base-element.scss
// component=building-blocks/link/icon
import figma from 'figma'

const instance = figma.selectedInstance

// Unica property del componente: l'icona da mostrare.
// Nel kit un link sola-icona è un <a> senza classe con dentro <span class="icon">
// (riga 325): non esiste una classe `.link` nel DLS.
const icon = instance.getInstanceSwap('Icon Type')
let iconCode
if (icon && icon.type === 'INSTANCE') {
  iconCode = icon.executeTemplate().example
}

export default {
  example: figma.code`<a href="#"><span class="icon">${iconCode}</span></a>`,
  id: 'link-icon',
  metadata: { nestable: true },
}
