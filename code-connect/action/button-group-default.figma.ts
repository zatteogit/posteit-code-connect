// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=9187-14807
// source=kit_posteit_current/assets-da/core/css/dls/_base-element.scss
// component=button-group/default
import figma from 'figma'

const instance = figma.selectedInstance

// I due bottoni non sono INSTANCE_SWAP ma istanze figlie fisse del gruppo.
// Li risolvo per id Code Connect invece che per nome layer, così il template
// non si rompe se in Figma il layer viene rinominato.
const primary = instance.findConnectedInstance('button-default-on-light')
let primaryCode
if (primary && primary.type === 'INSTANCE') {
  primaryCode = primary.executeTemplate().example
}

const textButton = instance.findConnectedInstance('button-text-on-white')
let textButtonCode
if (textButton && textButton.type === 'INSTANCE') {
  textButtonCode = textButton.executeTemplate().example
}

// NOTA: in Figma `responsive` è una variante del gruppo, ma nel kit la classe
// corrispondente (`btn-responsive`, media query riga 6393) va sul singolo .btn,
// non sul contenitore. Un template genitore non può iniettare classi
// nell'output dei figli, quindi il valore viene solo esposto in metadata.props.
const responsive = instance.getEnum('responsive', {
  false: false,
  true: true,
})

export default {
  example: figma.code`<div class="btn-container clearfix">${primaryCode}${textButtonCode}</div>`,
  id: 'button-group-default',
  metadata: {
    nestable: true,
    props: { responsive },
  },
}
