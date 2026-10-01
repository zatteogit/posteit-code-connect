// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=8841-158115
// source=kit_posteit_current/includes-da/object/pills-light-genericform.html
// component=text-area
import figma from 'figma'

const instance = figma.selectedInstance

const label = instance.getString('label')
const placeholder = instance.getString('placeholder')
const value = instance.getString('value')

// `active` è il focus (fino al 01/10 il valore si chiamava `focused`, unico fra i campi:
// rinominato per lo scambio coi set boxed), pseudo-classe senza controparte
// (`.form-group:not(.has-error,.has-warning,.has-success) .form-control:focus`,
// _forms.scss 178-183); `disabled` è la classe sul `.form-group`
// (pills-light-genericform.html riga 1208) più l'attributo sulla textarea.
// Tutti e tre i valori sono mappati: un valore non mappato diventerebbe
// `undefined` a runtime.
const isDisabled = instance.getEnum('state', {
  default: false,
  active: false,
  disabled: true,
})

// `feedback` è la famiglia `has-*` sul `.form-group`. Il DLS ha una regola
// dedicata per la textarea (`.has-error textarea.form-control` e sorelle,
// _forms.scss 235-239) perché il bordo si comporta diversamente da quello di un
// input a riga singola. Tutti e quattro i valori sono mappati.
const feedbackClass = instance.getEnum('feedback', {
  none: '',
  error: 'has-error',
  warning: 'has-warning',
  valid: 'has-success',
})

const content = instance.getEnum('content', {
  none: 'none',
  placeholder: 'placeholder',
  value: 'value',
})

// L'icona di stato è un figlio già mappato: la riuso invece di riscrivere lo
// <span class="icon"><img>.
const stateAtom = instance.findConnectedInstance('atom-input-state')
let stateIconCode
if (feedbackClass && stateAtom && stateAtom.type === 'INSTANCE') {
  stateIconCode = stateAtom.executeTemplate().example
}

// `.stable` disattiva l'animazione dell'etichetta e serve quando il campo mostra
// un placeholder, altrimenti label e placeholder si sovrappongono
// (pills-light-genericform.html righe 100-104).
const labelClasses = ['control-label', content === 'placeholder' ? 'stable' : '']
  .filter(Boolean)
  .join(' ')

const groupClasses = ['form-group', 'form-group-abs', feedbackClass, isDisabled ? 'disabled' : '']
  .filter(Boolean)
  .join(' ')

// Il contenuto di una <textarea> sta TRA i tag, non nell'attributo `value`: è la
// differenza di markup che la distingue da `text-field`.
const textareaContent = content === 'value' ? value : ''
const textareaPlaceholder = content === 'placeholder' ? placeholder : ''

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) MANCA IL NUMERO DI RIGHE. Nel kit la textarea ha sempre `rows="6"`
//    (pills-light-genericform.html righe 1149, 1170, 1191, 1208) — è ciò che ne
//    determina l'altezza iniziale, dato che il DLS non la fissa via CSS. In Figma
//    l'altezza è un valore di auto-layout senza property corrispondente: emetto
//    `rows="6"` come il kit, ma serve una property.
// 2) NON C'È IL TESTO DI SUPPORTO. `text-field` e `select` hanno
//    `has-supporting-text` + `supporting-text`; la textarea no, benché il DLS
//    accetti lo stesso `<small class="note">` con `aria-describedby`. Se la
//    mancanza è voluta va confermata; altrimenti va allineata agli altri campi.
// 3) NON C'È IL CONTATORE DI CARATTERI, che è l'affordance tipica di una
//    textarea con limite. Non esiste né in Figma né nel kit: se serve, va
//    aggiunto a entrambi.
// 4) `id` è per-istanza e non ha property: emetto un segnaposto. Il legame
//    `label[for]` / `textarea[id]` è ciò che rende cliccabile l'etichetta e va
//    ricucito in integrazione.
export default {
  example: figma.code`<div class="${groupClasses}"><label class="${labelClasses}" for="text-area-01">${stateIconCode}${label}</label><textarea class="form-control" rows="6" id="text-area-01" placeholder="${textareaPlaceholder}"${
    isDisabled ? ' disabled' : ''
  }>${textareaContent}</textarea></div>`,
  id: 'text-area',
  metadata: {
    nestable: true,
    props: { content, feedback: feedbackClass, disabled: isDisabled },
  },
}
