// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=10648-82656
// source=kit_posteit_current/assets-da/core/css/dls/_base-element.scss
// component=.atom/table/figcaption
import figma from 'figma'

const instance = figma.selectedInstance

const title = instance.getString('Title')
const description = instance.getString('Description')
const showDescription = instance.getBoolean('Show description')

// Differenza rispetto a .atom/table/caption: qui il titolo è dentro <strong>
// e la descrizione in uno <span> fratello, non separati da <br>.
// Vive dentro <figure class="figure-table"> (riga 4514).
export default {
  example: figma.code`<figcaption class="figcaption"><strong>${title}</strong>${
    showDescription ? figma.code` <span>${description}</span>` : ''
  }</figcaption>`,
  id: 'atom-table-figcaption',
  metadata: { nestable: true },
}
