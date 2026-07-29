// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2019-4719
// source=kit_posteit_current/includes-da/object/pills-light-genericform.html
// component=select
import figma from 'figma'

const instance = figma.selectedInstance

const label = instance.getString('label')
const placeholder = instance.getString('placeholder')
const value = instance.getString('value')
const supportingText = instance.getString('supporting-text')

const showLabel = instance.getBoolean('show-label')
const hasSupportingText = instance.getBoolean('has-supporting-text')

// `disabled` è sia la classe sul `.form-group` (pills-light-genericform.html
// riga 797) sia l'attributo sulla <select>; `active` è il focus, pseudo-classe
// senza controparte. Tutti e tre i valori sono mappati: un valore non mappato
// diventerebbe `undefined` a runtime.
const isDisabled = instance.getEnum('state', {
  default: false,
  active: false,
  disabled: true,
})

const feedbackClass = instance.getEnum('feedback', {
  none: '',
  error: 'has-error',
  warning: 'has-warning',
  valid: 'has-success',
})

// `content` decide quale <option> è selezionata: il placeholder (l'option vuota
// con `selected` e `value=""`, riga 787) o un valore reale.
const content = instance.getEnum('content', {
  placeholder: 'placeholder',
  value: 'value',
})

// L'icona di stato è un figlio già mappato: la riuso.
const stateAtom = instance.findConnectedInstance('atom-input-state')
let stateIconCode
if (feedbackClass && stateAtom && stateAtom.type === 'INSTANCE') {
  stateIconCode = stateAtom.executeTemplate().example
}

// `.select-wrapper` è il contenitore che il DLS richiede attorno a label e
// select (righe 784-794): è lui a disegnare la freccia come background — vedi
// DIVERGENZE punto 2.
const groupClasses = ['form-group', 'form-group-abs', feedbackClass, isDisabled ? 'disabled' : '']
  .filter(Boolean)
  .join(' ')

// L'etichetta di una select è SEMPRE `stable`: l'include del kit lo dice
// esplicitamente — "Il riposizionamento dell'etichetta sarà comunque disattivato
// per gruppi di campi, select e oggetti selezionabili" (righe 101-104) — e tutte
// e tre le select del kit la portano (righe 785, 800, 816).
// `show-label=false` NON toglie l'etichetta ma la rende invisibile: una select
// senza nome accessibile non è ammissibile. Vedi DIVERGENZE punto 1.
const labelClasses = ['control-label', 'stable', showLabel ? '' : 'sr-only']
  .filter(Boolean)
  .join(' ')

const isPlaceholder = content === 'placeholder'

const supporting = hasSupportingText
  ? figma.code`<small id="select-01-help" class="note">${supportingText}</small>`
  : ''

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) `show-label=false` È UN RISCHIO DI ACCESSIBILITÀ. In Figma nasconde
//    l'etichetta; in codice non posso semplicemente non emetterla, perché la
//    select resterebbe senza nome. Emetto la label con `sr-only`, che è l'idioma
//    che il kit usa altrove per lo stesso scopo (form-searchbar, OTP). La
//    property andrebbe rinominata in qualcosa come `label-visible` per rendere
//    esplicito che il testo resta comunque necessario.
// 2) LA FRECCIA NON È NEL MARKUP. In Figma il componente contiene un'istanza di
//    `base/007a-expand-more-m`; nel kit la freccia è disegnata dal CSS come
//    background della select dentro `.select-wrapper`, e nel DOM non c'è nessun
//    elemento. Non risolvo quindi l'istanza: emetterla produrrebbe un <svg> che
//    nel kit non esiste.
// 3) LE OPZIONI SONO CABLATE. Non c'è nessuna property per l'elenco: emetto il
//    placeholder più il valore corrente. L'elenco reale è un dato applicativo e
//    va popolato in integrazione — ma andrebbe almeno documentato nel componente
//    Figma, perché oggi il disegno mostra cinque opzioni fisse che nessuno può
//    cambiare.
// 4) `id` e `aria-describedby` sono per-istanza e non hanno property: emetto
//    segnaposto, da sostituire in integrazione.
export default {
  example: figma.code`
    <div class="${groupClasses}">
      <div class="select-wrapper">
        <label for="select-01" class="${labelClasses}">${stateIconCode}${label}</label>
        <select class="form-control" id="select-01"${
          hasSupportingText ? ' aria-describedby="select-01-help"' : ''
        }${isDisabled ? ' disabled' : ''}>
          <option value=""${isPlaceholder ? ' selected' : ''}>${placeholder}</option>
          <option value="${value}"${isPlaceholder ? '' : ' selected'}>${value}</option>
        </select>
      </div>
      ${supporting}
    </div>
  `,
  id: 'select',
  metadata: {
    nestable: true,
    props: { content, feedback: feedbackClass, disabled: isDisabled, showLabel, hasSupportingText },
  },
}
