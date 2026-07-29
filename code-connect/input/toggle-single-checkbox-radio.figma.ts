// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2054-1303
// source=kit_posteit_current/includes-da/object/pills-light-genericform.html
// component=toggle/single/checkbox-radio
import figma from 'figma'

const instance = figma.selectedInstance

// Controllo + etichetta: nel kit è il `.form-check` completo
// (pills-light-genericform.html righe 849-853). È il contenitore che
// `.form-check` richiede — tutto il CSS dei radio/checkbox del DLS è scritto
// come `.form-check input` / `.form-check label`.
const label = instance.getString('value')

const type = instance.getEnum('type', {
  radio: 'radio',
  checkbox: 'checkbox',
})

const selected = instance.getEnum('selected', {
  false: false,
  true: true,
})

// `state` mescola di nuovo abilitazione e validazione — vedi DIVERGENZE punto 1.
// `warning` in particolare non esiste su `.form-check` nel kit: le uniche
// occorrenze sono `.form-check.has-error` (righe 891 e 895). Tutti e tre i
// valori sono mappati.
const isDisabled = instance.getEnum('state', {
  active: false,
  disabled: true,
  warning: false,
})

const feedbackClass = instance.getEnum('state', {
  active: '',
  disabled: '',
  warning: 'has-warning',
})

// Il controllo è un figlio già mappato: lo risolvo per id Code Connect invece di
// riscrivere l'<input>, così il template non si rompe se in Figma il layer viene
// rinominato. `findConnectedInstance` torna un ErrorHandle truthy in caso di
// fallimento, non `null`: per questo il controllo è su `type === 'INSTANCE'`.
const element = instance.findConnectedInstance('toggle-element-checkbox-radio')
let elementCode
if (element && element.type === 'INSTANCE') {
  elementCode = element.executeTemplate().example
}

const classes = ['form-check', feedbackClass].filter(Boolean).join(' ')

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) `state=warning` NON ESISTE NEL KIT su questo controllo. Il DLS definisce
//    `.has-warning .form-control` (_forms.scss 215-219), cioè per i campi di
//    testo, ma nessuna pagina usa `.form-check.has-warning`: sui radio/checkbox
//    il kit ha solo `has-error`. Emetto la classe perché il modello Figma la
//    espone e il CSS generico la accetterebbe, ma è da validare: se il team
//    conferma che un avviso su un checkbox non è previsto, la variante va
//    rimossa; altrimenti va aggiunta la regola al DLS.
// 2) `state` MESCOLA DUE ASSI (attivo/disabilitato e stato di validazione) in un
//    unico enum, e la stessa property esiste — con valori diversi — anche
//    sull'atomo `toggle/element/checkbox-radio` (`enabled|disabled|enabled error`).
//    Le due vanno allineate a mano e i nomi non coincidono. Servono due property
//    separate, dichiarate una sola volta.
// 3) `type` è duplicata fra questo componente e l'atomo. Va lasciata solo
//    sull'atomo, che è quello che emette l'`<input type>`.
// 4) L'`id` della label e quello dell'input devono corrispondere (`for` /
//    `aria-labelledby`) e sono per-istanza: emetto segnaposto coerenti fra i due
//    template (`toggle-01` / `toggle-01-label`). Vanno sostituiti in
//    integrazione, altrimenti due controlli nella stessa pagina collidono.
export default {
  example: figma.code`<div class="${classes}">${elementCode}<label id="toggle-01-label" class="control-label" for="toggle-01">${label}</label></div>`,
  id: 'toggle-single-checkbox-radio',
  metadata: {
    nestable: true,
    props: { type, selected, disabled: isDisabled, feedback: feedbackClass },
  },
}
