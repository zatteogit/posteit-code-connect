// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=18462-10174
// source=kit_posteit_current/includes-da/object/pills-light-genericform-otherelements.html
// component=.button-group-chip-single
// ⚠ IL NODO CITATO SOPRA E' STATO RIPUNTATO IL 06/09: `9187:14833` e' un
// FANTASMA (`parent: null`, `removed: false`), cioe' il set che c'era prima del
// rifacimento. Il gemello vivo e' `18462:10174`, e le property dichiarate sono
// IDENTICHE property per property (Checked, Has icon, Label, Selected, State,
// shape) su otto varianti come il fantasma — che e' la verifica che autorizza il
// ripuntamento. Un `// url=` a un fantasma non da' errore: risolve, ha le
// property giuste, e il template continua a compilare — semplicemente non e' il
// componente che qualcuno usa.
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

// `shape` è la variante `.switch-round` del kit (`core.css:5871-5875`):
//     .switch.switch-round input + span.lever {
//       min-width: 2.19rem; padding: .125rem; text-align: center;
//     }
// cioè la stessa pastiglia con padding 2 sui quattro lati invece di `2px 20px`,
// e una larghezza minima di 35.04. Costruita in Figma il 05/08 come asse
// variante — non è un modo (nessuna regola responsive la tocca: misurata
// 35.03 × 35.02 a 375·414·600·767·768·992·1200) e non è una presenza.
// Nel kit la porta il selettore «quanti risultati» di `bpol/carte.shtml` e
// `bpol/conti.shtml` (3 + 3 occorrenze, tutte `type="radio"`), e il contenuto
// è SEMPRE un numero senza icona — per questo le varianti round non hanno il
// nodo icona.
const shapeClass = instance.getEnum('shape', {
  default: '',
  round: 'switch-round',
})

const hasIcon = instance.getBoolean('Has icon')
// `Leading Icon Type` NON C'È PIÙ come property. Sul gemello `multiple`
// (verificato con get_context_for_code_connect) il nodo icona è ora un
// layer chiamato "icon" con un mainComponent FISSO e `properties: {}`,
// cioè nessuno scambio esposto: non ho potuto riverificare `single` nello
// stesso modo (il nodo non era selezionabile in questa sessione), ma la
// struttura è la stessa famiglia con lo stesso pattern di icona guida —
// v. anche la nota sul checkbox gemello, sopra. La risolvo per NOME DI
// LAYER — non cercando "una qualunque icona connessa" — proprio perché sul
// gemello, quando il chip è selezionato, quel layer sparisce e al suo
// posto compare il segno di spunta (nel kit un `:after` CSS, mai
// un'icona nel markup): un match generico lo scambierebbe per icona
// guida, la stessa trappola già pagata il 26/08.
const icon = hasIcon ? instance.findInstance('icon') : null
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
// 5) LA PASTIGLIA È ALTA 36 IN FIGMA E 35.008 NEL KIT — difetto di famiglia,
//    non della forma `round`, e vale per tutte le varianti. Il kit dà
//    `line-height: 1.813rem` = 29.008 (`core.css:5850`) e il modello Figma lega
//    il `lineHeight` dell'etichetta a `typography/heading/line-height/small`
//    (30), da cui ~1px di troppo. La cura non è un ritocco del numero: questa
//    etichetta è una delle «17 Label che legano la tipografia PER NODO invece
//    di indossare un text style» già in backlog, ed è lì che va chiusa.
//    Nel kit la struttura include il markup standard del controllo.
// 6) Nota di modellazione sullo stroke: il wrap ha `strokeAlign: OUTSIDE`, che
//    dà il render giusto in larghezza (20 + testo + 20 + 1 + 1, come il
//    border-box del kit) ma un box interno più stretto di 2. La convenzione del
//    file per il border-box è invece «padding = padding CSS + bordo, stroke
//    INSIDE» (la usa `.table/caption`, che scrive padding 17 = 16 + 1).
//    Uniformare è lavoro di famiglia, non di questa variante.
export default {
  example: figma.code`<label class="relative switch${
    shapeClass ? ' ' + shapeClass : ''
  }" for="chip-01"><input type="radio" name="chip-group" id="chip-01"${
    selected ? ' checked' : ''
  }><span class="lever">${iconMarkup}${label}</span></label>`,
  id: 'atom-button-group-chip-single',
  metadata: {
    nestable: true,
    props: { selected, checked, state: stateClass, shape: shapeClass },
  },
}
