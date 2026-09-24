// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=8841-165767
// source=kit_posteit_current/includes-da/object/pills-light-genericform.html
// component=.text-input-input-field-prefix
import figma from 'figma'

const instance = figma.selectedInstance

// Il prefisso che sta a SINISTRA dell'input dentro l'`.input-group`. Nel kit è
// sempre un `.input-group-addon` (_forms.scss 241-243 per gli stati), ma il
// contenuto cambia con il tipo di campo. Tutti e tre i valori del set sono
// mappati: un valore non mappato diventerebbe `undefined` a runtime.
//   phone        -> addon di solo testo con il prefisso fisso "+39"
//                   (pills-light-genericform.html riga 112).
//   phone-choice -> `.input-group-addon.input-group-addon-prefix` con dentro una
//                   <select> di prefissi internazionali (righe 152-162). È
//                   l'unico caso in cui l'addon è interattivo, e per questo il
//                   `.form-group` porta `role="group"` e `aria-labelledby`.
//   monetary     -> addon con il simbolo di valuta (riga 260).
const type = instance.getEnum('type', {
  phone: 'phone',
  'phone-choice': 'phone-choice',
  monetary: 'monetary',
})

// Lo stato disabilitato aggiunge la classe dell'addon: testo grigio, bordo
// inferiore tratteggiato e icona decorativa nascosta (core.css 5248-5257).
// `feedback` NON e' una classe dell'addon: e' il colore che l'addon eredita
// quando il `.form-group` porta `has-error|has-warning|has-success`
// (`color: inherit`, core.css 5012-5017). A riposo l'addon resta al #555 di
// Bootstrap. La classe la emette il campo di testo, quindi qui non c'e' niente.
const stateClass = instance.getEnum('state', {
  enabled: '',
  feedback: '',
  disabled: 'input-group-addon-disabled',
})
const isDisabled = stateClass === 'input-group-addon-disabled'
const addonClasses = ['input-group-addon', stateClass].filter(Boolean).join(' ')
const phoneChoiceClasses = ['input-group-addon', 'input-group-addon-prefix', stateClass]
  .filter(Boolean)
  .join(' ')

// Nel kit la select dei prefissi ha cinque opzioni cablate: le riporto come sono
// (righe 155-160). Non c'è nessuna property in Figma per l'elenco — vedi
// DIVERGENZE punto 2.
const phoneChoice = figma.code`<div class="${phoneChoiceClasses}"><select class="form-control" name="phone-prefix-01" id="phone-prefix-01" aria-label="Prefisso internazionale"${
  isDisabled ? ' disabled' : ''
}><option value="+39">+39</option><option value="+00">+00</option><option value="+399">+399</option><option value="+3940">+3940</option><option value="+3900">+3900</option></select></div>`

let example = figma.code`<div class="${addonClasses}">+39</div>`

if (type === 'phone-choice') {
  example = phoneChoice
} else if (type === 'monetary') {
  example = figma.code`<div class="${addonClasses}">&euro;</div>`
}

// DIVERGENZE FIGMA/CODICE.
// 1) IL CONTENUTO DEL PREFISSO È CABLATO. Non c'è property per il testo di
//    `phone` ("+39"), per il simbolo di `monetary` ("€") né per l'elenco di
//    opzioni di `phone-choice`. Emetto i valori del kit. Servono almeno una
//    property TEXT per i primi due; per la select serve uno slot o un contratto
//    documentato, perché l'elenco dei prefissi internazionali non può stare in
//    un componente Figma.
// 2) `phone` e `monetary` PRODUCONO LO STESSO MARKUP a meno del testo: sono lo
//    stesso `.input-group-addon`. Con una property TEXT per il contenuto le due
//    varianti collasserebbero in una, lasciando solo `phone-choice` come forma
//    davvero diversa.
// 3) L'unica dipendenza dichiarata in Figma è l'icona `base/007a-expand-more-m`
//    (la freccia della select). Nel kit quella freccia NON è nel markup: la
//    disegna il CSS come background della `.select-wrapper`/`.form-control`.
//    L'istanza in Figma è quindi decorativa e non va risolta: non la emetto.
export default {
  example,
  id: 'atom-text-input-input-field-prefix',
  metadata: {
    nestable: true,
    props: { type, disabled: isDisabled },
  },
}
