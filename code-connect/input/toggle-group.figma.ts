// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=11951-1027
// source=kit_posteit_current/includes-da/object/pills-light-genericform.html
// component=toggle/group
import figma from 'figma'

const instance = figma.selectedInstance

const label = instance.getString('label')

// L'attributo `name` condiviso da tutti gli `<input>` del gruppo: è ciò che
// rende i radio mutuamente esclusivi (`gruppo1` su tutti e tre,
// pills-light-genericform.html righe 850-862). Non ha nessuna resa, e per
// questo la property Figma non è agganciata a nessun layer.
const groupName = instance.getString('group-name')

// Nel kit un gruppo di controlli è sempre
//   <fieldset><div class="form-group"><legend class="label-like">…</legend>
//     …N × .form-check… </div></fieldset>
// (pills-light-genericform.html righe 846-864). Il `<fieldset>` + `<legend>` non
// sono decorativi: sono ciò che fa annunciare a uno screen reader il titolo del
// gruppo prima di ogni opzione, ed è per questo che ogni input porta
// `aria-labelledby="<id-label> <id-legend>"`.
//
// Il numero di opzioni non è fisso — nel kit è una ripetizione — quindi le righe
// sono gestite tramite la property SLOT `Items`.
const items = instance.getSlot('Items')

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) Il `group-name` è esposto come property TEXT.
// 2) L'asse `type` appartiene ai singoli atomi dei controlli.
// 3) La composizione delle opzioni avviene tramite SLOT `Items`.
// 4) L'`id` della legend è per-istanza: lo emetto come segnaposto
//    `toggle-group-01-legend`. È il secondo id dell'`aria-labelledby` di ogni
//    input, che però i figli non conoscono: quel legame va ricucito in
//    integrazione.
export default {
  example: figma.code`<fieldset><div class="form-group"><legend id="toggle-group-01-legend" class="label-like">${label}</legend>${items}</div></fieldset>`,
  id: 'toggle-group',
  metadata: {
    nestable: true,
    props: { groupName },
  },
}
