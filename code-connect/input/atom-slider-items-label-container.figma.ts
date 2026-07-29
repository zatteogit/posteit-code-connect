// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2276-10896
// source=kit_posteit_current/includes-da/object/pills-light-genericform-otherelements.html
// component=.atom/slider-items/label-container
import figma from 'figma'

const instance = figma.selectedInstance

// L'etichetta di una tacca della range bar. Nel kit le tacche sono le
// `<option>` di una `<datalist>` collegata all'input tramite l'attributo `list`
// (pills-light-genericform-otherelements.html righe 726-732): il browser le
// disegna come marcatori sul binario. Il testo dell'etichetta È l'attributo
// `value` dell'option — vedi DIVERGENZE punto 1.
const valore = instance.getString('valore')

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) NEL KIT LE TACCHE NON HANNO ETICHETTA VISIBILE. Le `<option>` della datalist
//    sono tutte VUOTE (`<option value="0"></option>`): portano solo il valore
//    numerico, che il browser usa per posizionare il marcatore. L'unico testo che
//    l'utente legge è quello dell'`<output class="form-range-rangeBubble">`, la
//    bolla che segue il cursore e mostra il valore CORRENTE — uno solo, non uno
//    per tacca. Questo componente disegna quindi qualcosa che nel DOM del kit non
//    esiste. Emetto l'`<option>` con il valore, che è la sola cosa reale.
//    Va deciso col team: o le etichette per-tacca si aggiungono al DLS (servirebbe
//    markup nuovo, non basta la datalist), o il componente Figma va rimosso.
// 2) `valore` È UN NUMERO, non testo libero: la `<option>` di una datalist per
//    `input[type=range]` deve contenere un valore compreso fra `min` e `max` del
//    range, altrimenti il browser lo ignora. In Figma è una property TEXT senza
//    vincoli. Da documentare almeno nella descrizione del componente.
// 3) Il nome del componente è al plurale (`slider-items`) ma descrive UNA sola
//    etichetta. Da uniformare con `.atom/slider-item`, che è al singolare.
export default {
  example: figma.code`<option value="${valore}"></option>`,
  id: 'atom-slider-items-label-container',
  metadata: { nestable: true },
}
