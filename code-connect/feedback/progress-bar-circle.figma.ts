// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2480-27177
// source=kit_posteit_current/includes-da/header/navbar-content-default-logged.html
// component=.progress-bar-circle
import figma from 'figma'

// ⛔ DEPRECATO il 28/09 (RESIDUI §134-ter): nel kit l'anello esiste solo nell'avatar, a 32 px e con
// l'iniziale, e `.user` lo disegna da sé. Questo set (64 px, con la percentuale) non ha un'ancora e va
// cancellato dall'interfaccia; il template resta finché il set esiste, poi si toglie insieme.

const instance = figma.selectedInstance

// L'indicatore circolare di avanzamento. Nel kit è
//   <span class="icon icon-round icon-round-white icon-circle-progress">
//     <span class="circle-progress" style="--p1:75%;--p2:25%;">
//       <span class="fw-semibold" aria-hidden="true">P</span>
//     </span>
//   </span>
// (navbar-content-default-logged.html righe 59-63). L'anello è disegnato dallo
// pseudo-elemento `.circle-progress::before` con un `conic-gradient` pilotato da
// due custom property (_base-element.scss 911-924): `--p1` è la porzione
// completata, `--p2` quella restante.
//
// `state` è la percentuale completata. `--p2` è il complemento a 100 — vedi
// DIVERGENZE punto 2. Tutti e quattro i valori sono mappati: un valore non
// mappato diventerebbe `undefined` a runtime.
const p1 = instance.getEnum('state', {
  '25%': '25%',
  '50%': '50%',
  '75%': '75%',
  '100%': '100%',
})

const p2 = instance.getEnum('state', {
  '25%': '75%',
  '50%': '50%',
  '75%': '25%',
  '100%': '0%',
})

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) QUATTRO VALORI FISSI PER UNA PERCENTUALE. `--p1` accetta qualunque valore:
//    le quattro varianti coprono solo i quarti. Serve una property TEXT o NUMBER.
// 2) IL SECONDO VALORE È RIDONDANTE. Il kit scrive sempre `--p1` e `--p2` come
//    coppia complementare (`75%` / `25%`), ma `--p2` si potrebbe calcolare in
//    CSS: è un'informazione duplicata nel markup, quindi una possibile fonte di
//    incoerenza. Da semplificare nel DLS.
// 3) MANCA IL CONTENUTO DEL CERCHIO. Nel kit dentro c'è l'iniziale dell'utente
//    (`<span class="fw-semibold" aria-hidden="true">P</span>`): un dato
//    applicativo senza property in Figma. Emetto un segnaposto. È `aria-hidden`
//    perché il nome accessibile lo dà l'oggetto che lo contiene.
// 4) IL COLORE DIPENDE DAL CONTESTO. Dentro `#content-navbar` l'anello cambia
//    palette (`#eedc00` / `#DAC900` invece del blu, _base-element.scss 926-931):
//    lo stesso markup rende in due modi diversi a seconda di dove sta. Non è
//    modellato in Figma e non è esprimibile qui.
// 5) L'AVANZAMENTO NON È ANNUNCIATO. Il cerchio non ha `role="progressbar"` né
//    `aria-valuenow`: per uno screen reader la percentuale non esiste. È un
//    problema del kit, non di Figma, ma va segnalato — a differenza della
//    `progress-bar` lineare, che quegli attributi ce li ha.
// 6) `file-upload_small` dichiara questo componente fra le sue dipendenze, ma nel
//    kit `.circle-progress` è usato SOLO nell'avatar di navbar e fedbar: al
//    caricamento file non è mai stato applicato. Vedi il punto 1 di
//    file-upload-small.figma.ts.
export default {
  example: figma.code`<span class="icon icon-round icon-round-white icon-circle-progress"><span class="circle-progress" style="--p1:${p1};--p2:${p2};"><span class="fw-semibold" aria-hidden="true">P</span></span></span>`,
  id: 'progress-bar-circle',
  metadata: {
    nestable: true,
    props: { progress: p1 },
  },
}
