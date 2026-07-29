// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=5111-88023
// source=kit_posteit_current/includes-da/object/pills-light-genericform.html
// component=.atom/input/OTP
import figma from 'figma'

const instance = figma.selectedInstance

// Una singola casella del campo OTP. Nel kit sono otto, ciascuna preceduta dalla
// propria <label class="sr-only"> e con `maxlength="1"`
// (pills-light-genericform.html righe 426-441). Il `placeholder="-"` è il
// trattino che si vede nelle caselle vuote.
//
// `status` non produce classi sull'<input>: `default` e `active` si distinguono
// solo per il focus (`.form-group:not(.has-error, .has-warning, .has-success)
// .form-control:focus`, _forms.scss 178-183), che è una pseudo-classe.
// `disabled` è invece un ATTRIBUTO, non una classe. Tutti e tre i valori sono
// mappati: un valore non mappato diventerebbe `undefined` a runtime.
const isDisabled = instance.getEnum('status', {
  default: false,
  active: false,
  disabled: true,
})

// `feedback` non ha nessuna controparte QUI: `has-error` / `has-warning` /
// `has-success` stanno sul `.form-group` che avvolge tutte e otto le caselle
// (riga 452), non sulla singola casella. Vedi DIVERGENZE punto 1. Tutti e
// quattro i valori sono mappati a stringa vuota per non produrre `undefined`.
const feedbackClass = instance.getEnum('feedback', {
  none: '',
  error: '',
  warning: '',
  valid: '',
})

// `content` decide se la casella è piena o vuota. Nel kit tutte le caselle
// dell'esempio sono vuote con `placeholder="-"`; il valore digitato finisce in
// `value`. Non esiste una property TEXT per il carattere — vedi DIVERGENZE 2.
const hasValue = instance.getEnum('content', {
  value: true,
  placeholder: false,
})

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) `feedback` È SULLA CASELLA SBAGLIATA. Nel kit lo stato di validazione è del
//    campo OTP INTERO — `has-success` sul `.form-group` che contiene tutte e otto
//    le caselle (pills-light-genericform.html riga 452) — non della singola
//    casella. Qui non produce nulla. La property va tolta da questo atomo e
//    lasciata solo su `text-field/OTP`, dove infatti esiste già.
// 2) MANCA IL CARATTERE. `content=value` dice che la casella è piena ma non COSA
//    contiene: non c'è nessuna property TEXT. Emetto un segnaposto `0`. Serve una
//    property TEXT `value`.
// 3) Gli `id` sono per-istanza e non hanno property in Figma: emetto `otp-01`.
//    Nel kit ogni casella ha id e label progressivi ("Campo OTP numero 1" … "8"),
//    che sono ciò che permette a uno screen reader di dire a che cifra si trova.
//    Serve una property TEXT `index` (o va generato dal gruppo).
export default {
  example: figma.code`<label class="sr-only" for="otp-01">Campo OTP numero 1</label><input type="text" class="form-control${
    feedbackClass ? ' ' + feedbackClass : ''
  }" id="otp-01" placeholder="-" maxlength="1"${hasValue ? ' value="0"' : ''}${
    isDisabled ? ' disabled' : ''
  }>`,
  id: 'atom-input-otp',
  metadata: {
    nestable: true,
    props: { disabled: isDisabled, feedback: feedbackClass, hasValue },
  },
}
