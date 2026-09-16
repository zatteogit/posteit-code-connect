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

// ⚠ IL PUSH NON E' PIU' UNA PROPERTY DI QUESTO SET (decisione dell'utente, 12/09).
// C'era una BOOLEAN `push-1` letta soltanto da qui, con otto frame carrier 0×0 che
// servivano solo a far pubblicare il componente. E' stata rimossa, e le ragioni sono
// misurate:
//
//  1. NESSUNA ISTANZA LA ACCENDEVA. Tutte e 72 le `grid-column` del file erano
//     `push-1 = false`, quindi questa rimozione non cambia UN CARATTERE del markup
//     emesso — verificato con una guardia prima di cancellare.
//  2. IN FIGMA IL PUSH NON E' PIU' UN PADDING. Lo scostamento lo fa la CENTRATURA
//     della riga (`counterAxisAlignItems: CENTER` su una riga verticale col figlio
//     `FILL` + `maxWidth`), che non sta su questo componente ma sul suo genitore:
//     una property di `grid-column` non poteva tenerla d'accordo, e nulla impediva
//     di centrare senza accenderla o viceversa.
//  3. IL PUSH DEL KIT RESTA ESPRESSO DOVE E' STRUTTURALE. Le coppie di riordino e
//     gli offset veri li emettono gia' come stringhe letterali i template che li
//     possiedono — `hero-intro` (`col-sm-5 col-sm-push-7` / `col-sm-7 col-sm-pull-5`),
//     `outcome` (`col-sm-10 col-sm-push-1`, `col-sm-8 col-sm-push-2`) e
//     `card-detailed-bg`. Quello che sparisce e' solo la versione PARAMETRICA su una
//     colonna generica, che nessuno usava.
//
// Il costo, dichiarato: una `col-md-10 col-md-push-1` composta a mano in Figma esce
// da qui senza la classe di push. Nel kit quella forma c'e' 57 volte, ma sempre
// dentro fasce che hanno il proprio template — non dentro una `grid-column` sciolta.

export default {
  example: figma.code`<div class="${classes}">${content}</div>`,
  id: 'layout-grid-column',
  metadata: { nestable: true, props: { recipe: classes } },
}
