// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=22183-764
// source=kit_posteit_current/includes-da/object/pills-light-genericform.html
// component=toggle-group
import figma from 'figma'

const instance = figma.selectedInstance

const label = instance.getString('label')

// ⚠ `group-name` NON C'È PIÙ (dichiarate oggi: Items, label). Non aveva mai
// avuto resa — l'attributo `name` condiviso dagli `<input>` del gruppo
// (`gruppo1`, pills-light-genericform.html righe 850-862) non era agganciato
// a nessun layer, quindi era esposto solo in metadata.props e mai emesso nel
// markup. Tolgo la lettura di conseguenza.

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

// `layout` (asse aggiunto il 10/09): `stacked` e' il default del kit — un
// `.form-check` per riga, `display: block`. `inline` li affianca, ed e' cio' che
// fa `.form-inline` sull'ANTENATO (core.css:4913-4917: `.form-inline .form-check
// { display: inline-block; margin-right: 1.5rem; margin-top: .5rem }`), reso in
// form-privacy.shtml dai quattro gruppi «Accetto / Non accetto». La classe non
// sta sul fieldset ne' sul form-group: sta su un `div` che li contiene, quindi
// nel caso inline il fieldset viene avvolto.
const inlineWrap = instance.getEnum('layout', {
  stacked: false,
  inline: true,
})

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) L'asse `type` appartiene ai singoli atomi dei controlli.
// 2) La composizione delle opzioni avviene tramite SLOT `Items`.
// 3) L'`id` della legend è per-istanza: lo emetto come segnaposto
//    `toggle-group-01-legend`. È il secondo id dell'`aria-labelledby` di ogni
//    input, che però i figli non conoscono: quel legame va ricucito in
//    integrazione.
export default {
  example: inlineWrap
    ? figma.code`<div class="form-inline"><fieldset><div class="form-group"><legend id="toggle-group-01-legend" class="label-like">${label}</legend>${items}</div></fieldset></div>`
    : figma.code`<fieldset><div class="form-group"><legend id="toggle-group-01-legend" class="label-like">${label}</legend>${items}</div></fieldset>`,
  id: 'toggle-group',
  metadata: { nestable: true },
}
