// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=5154-206384
// source=kit_posteit_current/includes-da/object/pills-light-genericform.html
// component=toggle/group
import figma from 'figma'

const instance = figma.selectedInstance

const label = instance.getString('label')

// `type` qui NON produce markup: il tipo sta sull'`<input>` dentro ogni figlio.
// Serve solo a documentare di che gruppo si tratta — vedi DIVERGENZE punto 2.
// Entrambi i valori sono mappati: un valore non mappato diventerebbe `undefined`
// a runtime.
const type = instance.getEnum('type', {
  radio: 'radio',
  checkbox: 'checkbox',
})

// Nel kit un gruppo di controlli è sempre
//   <fieldset><div class="form-group"><legend class="label-like">…</legend>
//     …n × .form-check… </div></fieldset>
// (pills-light-genericform.html righe 846-864). Il `<fieldset>` + `<legend>` non
// sono decorativi: sono ciò che fa annunciare a uno screen reader il titolo del
// gruppo prima di ogni opzione, ed è per questo che ogni input porta
// `aria-labelledby="<id-label> <id-legend>"`.
//
// I controlli sono istanze figlie fisse, non uno slot. Li risolvo per id Code
// Connect — condividono il nome del layer, quindi `findConnectedInstance`
// restituirebbe sempre il primo. `executeTemplate()` torna `ResultSection[]`:
// le sezioni vanno solo interpolate, mai concatenate con `+` o `.join()`.
const toggles = instance.findConnectedInstances(
  (node) => node.codeConnectId() === 'toggle-single-checkbox-radio',
)

function toggleAt(index: number) {
  const toggle = toggles[index]
  if (toggle && toggle.type === 'INSTANCE') {
    return toggle.executeTemplate().example
  }
  return ''
}

const first = toggleAt(0)
const second = toggleAt(1)
const third = toggleAt(2)
const fourth = toggleAt(3)

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) IL GRUPPO NON DICHIARA IL PROPRIO `name`. Con `type=radio` le opzioni sono
//    mutuamente esclusive solo se condividono l'attributo `name`, che nel kit è
//    per-gruppo (`gruppo1` su tutti e tre i radio, pills-light-genericform.html
//    righe 850-862). Quel valore vive sull'atomo, che non può conoscerlo: serve
//    una property TEXT `group-name` QUI, ereditata dai figli. Finché non c'è,
//    ogni controllo emette il proprio segnaposto e il gruppo non funziona.
// 2) `type` È DUPLICATA SU TRE LIVELLI: qui, su `toggle/single/checkbox-radio` e
//    su `toggle/element/checkbox-radio`. Solo l'ultimo la usa davvero (è lui che
//    scrive `<input type>`); gli altri due la ripetono e vanno tenuti allineati a
//    mano. Va lasciata sul solo atomo, oppure — meglio — solo qui, facendola
//    scendere ai figli: un gruppo misto radio+checkbox non ha senso.
// 3) IL NUMERO DI OPZIONI È FISSO NEL DISEGNO. Non essendoci uno slot, risolvo
//    fino a quattro istanze figlie, quante ne mostra l'esempio più lungo del kit.
//    Se in Figma il gruppo ne contiene di più, le successive NON vengono emesse.
//    Serve una property SLOT `Items`, come su `List/Default`.
// 4) L'`id` della legend è per-istanza: lo emetto come segnaposto
//    `toggle-group-01-legend`. È il secondo id dell'`aria-labelledby` di ogni
//    input, che però i figli non conoscono: quel legame va ricucito in
//    integrazione.
export default {
  example: figma.code`<fieldset><div class="form-group"><legend id="toggle-group-01-legend" class="label-like">${label}</legend>${first}${second}${third}${fourth}</div></fieldset>`,
  id: 'toggle-group',
  metadata: {
    nestable: true,
    props: { type },
  },
}
