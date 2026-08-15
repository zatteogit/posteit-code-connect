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

// `layout` NON HA UNA CLASSE SUL CONTENITORE, e cercarla in `.btn-container` non
// dà niente: nel kit le uniche regole di quel contenitore sono i margini
// (`core.css:9118-9128`, 8px sopra ogni `.btn`), e i bottoni stanno affiancati
// perché `.btn` è `inline-block`. L'impilamento lo fa **un wrapper per
// bottone**: `<span class="block-xs">`, che è `display: block !important` sotto
// 767 (`core.css:2449-2451`) — 22 occorrenze nel kit, sempre attorno a un
// singolo `.btn`.
// Ne discendono due cose. La prima: `stacked` si emette avvolgendo, non
// aggiungendo una classe al gruppo. La seconda, che è il limite vero: il
// wrapper impila **solo sotto 768**, quindi `layout=stacked` in Figma descrive
// una resa che nel kit vale a xs e non alle altre bande. Vedi DIVERGENZE.
const layout = instance.getEnum('layout', {
  inline: 'inline',
  stacked: 'stacked',
})
const impila = layout === 'stacked'
const avvolgi = (codice: unknown) => (impila ? figma.code`<span class="block-xs">${codice}</span>` : codice)

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) `layout=stacked` NON È UNO STATO STABILE, è una banda. Il `block-xs` che
//    impila vale solo sotto 767: da sm i due bottoni tornano affiancati comunque.
//    In Figma `layout` è un asse senza breakpoint, quindi una variante `stacked`
//    guardata a lg descrive una resa che il kit non ha. O l'asse diventa
//    responsive, o va detto sul componente che vale a xs.
// 2) `responsive` HA LO STESSO PROBLEMA AL CONTRARIO: la classe `btn-responsive`
//    (`core.css` media query :6393) va sul singolo `.btn`, non sul contenitore, e
//    un template genitore non può iniettare classi nell'output dei figli. Il
//    valore resta esposto in metadata.props e basta.
export default {
  example: figma.code`<div class="btn-container clearfix">${avvolgi(primaryCode)}${avvolgi(textButtonCode)}</div>`,
  id: 'button-group-default',
  metadata: {
    nestable: true,
    props: { responsive, layout },
  },
}
