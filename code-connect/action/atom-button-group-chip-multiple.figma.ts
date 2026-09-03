// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=9187-14846
// source=kit_posteit_current/pages/posteit-area/cerca/cerca-mappa-risultati.shtml
// component=.button-group-chip-multiple
import figma from 'figma'

const instance = figma.selectedInstance

const label = instance.getString('Label')

// Come il gemello `single`, nel kit questo è lo `switch`/`lever` del DLS
// (_forms.scss 1054-1150), non un "chip": nel kit la parola non esiste.
// Selezione MULTIPLA -> <input type="checkbox">, come in
// cerca-mappa-risultati.shtml righe 131-140.
//
// `.switch-right` sposta la spunta a DESTRA dell'etichetta
// (`.switch.switch-right input[type="checkbox"]:checked+.lever`,
// core.css:5899-5907). Dal 26/08 il lato è un VALORE dell'asse `Checked`
// (`false | left | right`), perché nel kit è una classe del componente e non
// uno stato: `left` è la forma base, `right` è quella di
// cerca-mappa-risultati. La classe si emette solo per `right`.

// `Selected` e `Checked` SONO LO STESSO STATO NEL CODICE — vedi DIVERGENZE
// punto 1. Entrambe le varianti sono mappate; il markup usa il loro OR, perché
// nel DOM esiste un solo attributo `checked` a rappresentarle.
const selected = instance.getEnum('Selected', {
  false: false,
  true: true,
})

const checked = instance.getEnum('Checked', {
  false: false,
  left: 'left',
  right: 'right',
})

const isChecked = Boolean(selected) || Boolean(checked)

// La classe modificatore esiste solo per la spunta a destra.
const sideClass = checked === 'right' ? ' switch-right' : ''

// `State` non ha classi: hover è la pseudo-classe
// `.switch input + span.lever:hover` (_forms.scss 1092-1098).
const stateClass = instance.getEnum('State', {
  enabled: '',
  hover: '',
})

const hasIcon = instance.getBoolean('Has icon')
// `Leading Icon Type` NON C'È PIÙ come property: verificato con
// get_context_for_code_connect sul nodo 9187:14846, il layer si chiama
// "icon", ha un mainComponent FISSO (dettaglio/062a-my-location-m — il
// glifo di default della library, non uno scelto per questo chip) e
// `properties: {}`, cioè nessuno scambio esposto. Lo risolvo per NOME DI
// LAYER, non per id fisso: così, se qualcuno sostituisce il glifo a mano
// su una singola istanza, l'override resta visibile. Nelle varianti
// `Checked=left|right` quel layer sparisce (sostituito dal nodo del segno
// di spunta, che nel kit è un `:after` CSS e non va mai emesso come
// icona): `findInstance` lì non trova nulla e non emette icona, come già
// oggi — la trappola del check-mark scambiato per icona guida (26/08) non
// va ripetuta cercando "una qualunque icona connessa".
const icon = hasIcon ? instance.findInstance('icon') : null
let iconCode
if (icon && icon.type === 'INSTANCE') {
  iconCode = icon.executeTemplate().example
}

const iconMarkup = iconCode ? figma.code`<span class="icon">${iconCode}</span>` : ''

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) `Selected` E `Checked` NON SONO SEPARABILI IN CODICE. In Figma sono due
//    varianti booleane distinte (presumibilmente: fondo pieno contro spunta ✓),
//    ma nel DLS discendono entrambe dallo stesso `input:checked`:
//      - il fondo pieno da `.switch input:checked + span.lever` (riga 1100);
//      - la spunta da `.switch input[type='checkbox']:checked + .lever:after`
//        (riga 1122), un background-image di check bianco.
//    Un checkbox selezionato mostra SEMPRE entrambe le cose: la combinazione
//    Selected=true / Checked=false non è rappresentabile. Emetto `checked` se una
//    delle due è vera e segnalo che le varianti vanno collassate in una sola.
// 2) L'ICONA SPARISCE QUANDO IL CHIP È SELEZIONATO: `.switch
//    input[type='checkbox']:checked + .lever .icon { display: none }`
//    (core.css:5908). È il CSS che libera lo spazio per la spunta. Le varianti
//    `Checked=left|right` di Figma NON contengono più il nodo dell'icona guida,
//    quindi il disegno segue il kit; il markup la conserva (il CSS la nasconde).
// 3) `id` e `name` sono per-istanza e non hanno property in Figma: li emetto
//    come segnaposto `chip-01`. Sui checkbox ogni opzione ha un `name` proprio
//    (cerca-mappa-risultati.shtml usa `options-choose01`, `02`, `03`), quindi
//    riuso lo stesso valore per entrambi. Serve una property TEXT `chip-id`.
// 4) Nel kit il chip è un `<label>` che AVVOLGE l'input, con `for` che punta
//    all'id dell'input stesso: ridondante ma è l'idioma del DLS.
export default {
  example: figma.code`<label class="relative switch${sideClass}" for="chip-01"><input type="checkbox" name="chip-01" id="chip-01"${
    isChecked ? ' checked' : ''
  }><span class="lever">${iconMarkup}${label}</span></label>`,
  id: 'atom-button-group-chip-multiple',
  metadata: {
    nestable: true,
    props: { selected, checked, state: stateClass },
  },
}
