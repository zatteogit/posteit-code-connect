// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=9187-14833
// source=kit_posteit_current/includes-da/object/pills-light-genericform-otherelements.html
// component=.atom/button-group/chip/single
import figma from 'figma'

const instance = figma.selectedInstance

const label = instance.getString('Label')

// NEL KIT NON ESISTE LA PAROLA "CHIP". Il componente che corrisponde a questo
// disegno è lo `switch`/`lever` del DLS (_forms.scss 1054-1150): un <input>
// nascosto (`clip: rect(0,0,0,0)`, riga 1058) più uno <span class="lever"> che
// il CSS trasforma in una pastiglia con bordo, radius 1.875rem e peso 600.
// Selezione SINGOLA -> <input type="radio">, come in cerca-mappa.shtml righe
// 131-136 e nella demo del DLS (otherelements righe 346-350).
//
// `Selected` è l'unica variante con una controparte reale: è `input:checked`,
// che il CSS rende con fondo pieno $color_primary_33 e testo bianco
// (`.switch input:checked + span.lever`, _forms.scss 1100-1105).
const selected = instance.getEnum('Selected', {
  false: false,
  true: true,
})

// `Checked` ha un solo valore nel set (`false`) e nel codice non ha alcuna
// controparte per i radio — vedi DIVERGENZE punto 1. Mappato comunque per non
// produrre `undefined`.
const checked = instance.getEnum('Checked', {
  false: false,
})

// `State` non ha classi: hover è la pseudo-classe
// `.switch input + span.lever:hover` (_forms.scss 1092-1098). Entrambi i valori
// mappano a stringa vuota.
const stateClass = instance.getEnum('State', {
  enabled: '',
  hover: '',
})

const hasIcon = instance.getBoolean('Has icon')
const icon = hasIcon ? instance.getInstanceSwap('Leading Icon Type') : null
let iconCode
if (icon && icon.type === 'INSTANCE') {
  iconCode = icon.executeTemplate().example
}

// `.lever .icon` esiste ed è dimensionata 1.5rem con margin-right .5rem
// (_forms.scss 1069-1077); in hover e in checked l'<svg> passa a bianco
// (riga 1113-1116). La demo del DLS con icona è a otherelements righe 388-398.
const iconMarkup = iconCode ? figma.code`<span class="icon">${iconCode}</span>` : ''

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) `Checked` NON HA SENSO SUI RADIO e infatti in Figma ha un solo valore
//    (`false`): è una variante morta, ereditata dal gemello `multiple`. La
//    spunta è disegnata da `.switch input[type='checkbox']:checked + .lever:after`
//    (_forms.scss 1122-1133), un selettore che riguarda SOLO i checkbox. Va
//    rimossa da questo componente.
// 2) `id` e `name` sono per-istanza e non hanno property in Figma: li emetto come
//    segnaposto (`chip-01`, `chip-group`). Sui radio il `name` è ciò che rende
//    le opzioni mutuamente esclusive — se resta il segnaposto, due gruppi nella
//    stessa pagina si interferiscono. Servono due property TEXT (`chip-id`,
//    `group-name`); il `name` andrebbe però ereditato dal gruppo, non scritto
//    sull'atomo.
// 3) Nel kit il chip è un `<label>` che AVVOLGE l'input, con `for` che punta
//    all'id dell'input stesso: ridondante ma è l'idioma del DLS, lo riproduco.
// 4) `.relative` è una utility di posizionamento necessaria perché la spunta
//    `:after` del gemello `multiple` sia posizionata: sui radio è inerte. La
//    mantengo per uniformità col kit.
export default {
  example: figma.code`<label class="relative switch" for="chip-01"><input type="radio" name="chip-group" id="chip-01"${
    selected ? ' checked' : ''
  }><span class="lever">${iconMarkup}${label}</span></label>`,
  id: 'atom-button-group-chip-single',
  metadata: {
    nestable: true,
    props: { selected, checked, state: stateClass },
  },
}
