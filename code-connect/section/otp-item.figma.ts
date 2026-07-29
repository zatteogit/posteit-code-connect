// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2403-17522
// source=kit_posteit_current/includes-da/object/pills-light-genericform.html
// component=OTP-item
import figma from 'figma'

// Una casella del codice OTP: nel kit è la coppia
//   <label class="sr-only" for="otp-01">Campo OTP numero 1</label>
//   <input type="text" class="form-control" id="otp-01" placeholder="-" maxlength="1">
// (pills-light-genericform.html righe 426-427). La `<label>` è invisibile ma
// obbligatoria: è l'unica cosa che dice a uno screen reader a che cifra si
// trova l'utente.
//
// Le regole sono `.form-otp .form-group .input-group input` (_forms.scss
// 935-941): larghezza 2rem, testo centrato, `border-radius: 0 !important`.
//
// Il componente non ha NESSUNA property — vedi DIVERGENZE punto 1.
//
// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) È UN DOPPIONE DI `.atom/input/OTP` (page Input, nodo 5111:88023). Quello ha
//    tre property — `status`, `feedback`, `content` — e questo nessuna, ma
//    emettono la stessa casella. Due componenti per lo stesso elemento, in due
//    page diverse: uno va eliminato. Il candidato da tenere è `.atom/input/OTP`,
//    che almeno modella gli stati; e va spostata via da lì la property
//    `feedback`, che appartiene al gruppo (vedi il suo punto 1).
// 2) NESSUNA PROPERTY, quindi nessuno stato: non si può rappresentare una casella
//    piena, in focus o disabilitata. Emetto la casella vuota.
// 3) L'`id` È PER-ISTANZA e non ha property: emetto `otp-01`. In un gruppo di
//    otto caselle questo produce otto elementi con lo stesso id — HTML non
//    valido, che rompe il legame `label[for]`. È lo stesso problema già
//    documentato in text-field-otp.figma.ts, punto 4, e si risolve solo dando
//    all'atomo una property per l'indice.
export default {
  example: figma.code`<label class="sr-only" for="otp-01">Campo OTP numero 1</label><input type="text" class="form-control" id="otp-01" placeholder="-" maxlength="1">`,
  id: 'otp-item',
  metadata: { nestable: true },
}
