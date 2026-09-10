// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=17982-61
// source=kit_posteit_current/assets-da/vendor/bootstrap/css/bootstrap.css
// component=.grid-column
import figma from 'figma'

const instance = figma.selectedInstance
const content = instance.getSlot('content')

// Le otto rampe vive del set. Il nome della recipe È il selettore, letto
// `col-<segmento>` per segmento: nessuna tabella di traduzione in mezzo.
// I nomi vecchi (`full`, `half`, `third`, `quarter`, `wide`, `narrow`,
// `centered`, `full-desktop`) non esistono più nel set da #69/#70, e finché
// il template li ha portati `getEnum` tornava `undefined` su OGNI istanza:
// ogni colonna emetteva `class="undefined"`.
//
// Occorrenze misurate sul kit (sorgente, artefatti `__*` esclusi), per firma di
// classi esatta: col-xs-12 302 · col-xs-12+col-sm-6 40 · +col-sm-4 37 ·
// +col-sm-6+col-md-4 50 · +col-sm-8 10 · +col-sm-7 2 · col-xs-6 8.
// `col-sm-12` (920) produce la stessa rampa risolta di `col-xs-12` — sono
// sinonimi, e il token si nomina sulla rampa, non sulla stringa battuta.
const classes = instance.getEnum('recipe', {
  'xs-12': 'col-xs-12',
  'xs-6': 'col-xs-6',
  'xs-12-sm-4': 'col-xs-12 col-sm-4',
  'xs-12-sm-6': 'col-xs-12 col-sm-6',
  'xs-12-sm-7': 'col-xs-12 col-sm-7',
  'xs-12-sm-8': 'col-xs-12 col-sm-8',
  'xs-12-sm-6-md-4': 'col-xs-12 col-sm-6 col-md-4',
  'xs-12-md-10': 'col-xs-12 col-md-10',
})

// Il push è una BOOLEAN, non una nona rampa — e la ragione è misurata.
// Nel kit quella larghezza rende in due forme: CON il push
// (`col-md-10 col-md-push-1` 53 volte + `col-xs-12 col-md-10 col-md-push-1` 4 =
// 57) e SENZA (`col-sm-12 col-md-10`, 8). Ma in Figma le due sono
// INDISTINGUIBILI: il push non sta sulla colonna, sta nel `paddingLeft` della
// riga (`container/col-md-push-1`), perché il `maxWidth` di Figma comprende il
// padding e il `left` del CSS no — convenzione dichiarata il 03/09.
// Due varianti che rendono identiche non sono due varianti: la differenza è di
// solo markup, quindi il carrier è una property non visiva letta soltanto da
// qui. Stessa forma di `Is Link`, e stessa ragione per cui `sr-only` è una
// property e non una variante di `form-fieldset`.
const push1 = instance.getBoolean('push-1')

export default {
  example: figma.code`<div class="${classes}${push1 ? ' col-md-push-1' : ''}">${content}</div>`,
  id: 'layout-grid-column',
  metadata: { nestable: true, props: { recipe: classes, 'push-1': push1 } },
}
