// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2230-23164
// source=kit_posteit_current/includes-da/object/pills-light-genericform-message.html
// component=box-message/default/small
import figma from 'figma'

const instance = figma.selectedInstance

// Il box messaggio compatto: icona quadrata piccola e testo, senza titolo né
// bottoni (pills-light-genericform-message.html righe 314-327). `role="alert"`
// è su tutti i box del kit ed è ciò che ne fa annunciare il contenuto appena
// compare.
//
// Tutti e quattro i valori sono mappati: un valore non mappato diventerebbe
// `undefined` a runtime. Nel kit la classe dell'errore è `box-danger`.
const stateClass = instance.getEnum('state', {
  danger: 'box-danger',
  warning: 'box-warning',
  success: 'box-success',
  info: 'box-info',
})

// `type` distingue in Figma un messaggio breve da uno lungo, ma nel kit i due
// producono lo STESSO markup: cambia solo la lunghezza del testo dentro il <p>
// (confronta le righe 322 e 337). Entrambi i valori sono mappati a stringa vuota
// per non produrre `undefined`. Vedi DIVERGENZE punto 1.
const typeClass = instance.getEnum('type', {
  'Messaggio breve': '',
  'Messaggio lungo': '',
})

// `shadows` non ha controparte: l'ombra su `.box-messages` è commentata nel DLS
// (_base-element.scss 4086-4093, il blocco `box-shadow: $shadow_default` è dentro
// un commento) e nessuna pagina del kit la attiva. Entrambi i valori mappano a
// stringa vuota. Vedi DIVERGENZE punto 2.
const shadowClass = instance.getEnum('shadows', {
  true: '',
  false: '',
})

// ATTENZIONE — varianti breakpoint.
// `.box-messages-small` non ha classi per breakpoint: il box è a larghezza piena
// e il testo va a capo da solo. Il markup è lo stesso nei quattro breakpoint,
// quindi tutti i valori mappano a stringa vuota — mappati TUTTI — e la property
// resta esposta in metadata.props perché l'informazione non si perda.
const breakpoint = instance.getEnum('breakpoint', {
  lg: '',
  md: '',
  sm: '',
  xs: '',
})

// L'icona di stato è un figlio già mappato (`.atom/message/state`): la riuso
// invece di riscrivere lo <span class="icon">. `findConnectedInstance` torna un
// ErrorHandle truthy in caso di fallimento, non `null`: per questo il controllo
// è su `type === 'INSTANCE'`.
const stateAtom = instance.findConnectedInstance('atom-message-state')
let stateIconCode
if (stateAtom && stateAtom.type === 'INSTANCE') {
  stateIconCode = stateAtom.executeTemplate().example
}

// `box-advice` compare su una parte dei box del kit e non su altri (riga 314 sì,
// riga 368 no) senza che si veda una differenza: non ha nessuna regola CSS
// propria nel DLS. Non la emetto — vedi DIVERGENZE punto 3.
const classes = ['box-messages', 'box-messages-small', stateClass, typeClass, shadowClass]
  .filter(Boolean)
  .join(' ')

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) `type` (Messaggio breve / Messaggio lungo) NON È UNA PROPERTY DI DESIGN: è
//    la lunghezza del testo. Nel kit i due casi hanno markup identico. Va rimossa
//    e sostituita da una property TEXT per il contenuto, che oggi manca del tutto
//    — vedi punto 4.
// 2) `shadows` NON HA CONTROPARTE. La regola `box-shadow` su `.box-messages` è
//    COMMENTATA nel DLS (_base-element.scss 4086-4093) e nessuna pagina del kit
//    la usa. O si scommenta nel CSS, o la property va tolta da Figma.
// 3) `box-advice` È UN HOOK MORTO: nessuna regola nel DLS, presente su alcuni box
//    del kit e assente su altri identici. Non la emetto; andrebbe rimossa dal kit.
// 4) MANCA IL TESTO. Non c'è nessuna property TEXT per il contenuto del
//    messaggio, che è l'unica cosa che questo componente comunica. Emetto un
//    segnaposto. Serve una property `message`.
// 5) `fs-small pt-2` sul `.box-body` sono nel kit su tutti i box small (righe 315
//    e 330) ma non sono modellate in Figma: le emetto come parte del componente,
//    perché senza `fs-small` il testo esce della dimensione sbagliata.
export default {
  example: figma.code`<div role="alert" class="${classes}"><div class="box-body fs-small pt-2">${stateIconCode}<p>Testo del messaggio.</p></div></div>`,
  id: 'box-message-small',
  metadata: {
    nestable: true,
    props: { state: stateClass, breakpoint, type: typeClass, shadows: shadowClass },
  },
}
