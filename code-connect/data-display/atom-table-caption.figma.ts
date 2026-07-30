// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=10648-13247
// source=kit_posteit_current/assets-da/core/css/dls/_base-element.scss
// component=.atom/table/caption
import figma from 'figma'

const instance = figma.selectedInstance

const title = instance.getString('Title')
const description = instance.getString('Description')
const showDescription = instance.getBoolean('Show description')

// Nel kit la descrizione è un <span class="fw-regular"> dopo un <br>, dentro
// lo stesso <caption> del titolo.
// `caption-bottom` esiste nel kit come modificatore di posizione ma non ha una
// property corrispondente in Figma: non lo emetto.
export default {
  example: figma.code`<caption class="caption caption-light">${title}${
    showDescription ? figma.code` <br><span class="fw-regular">${description}</span>` : ''
  }</caption>`,
  id: 'atom-table-caption',
  metadata: { nestable: true },
}
