// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=5105-87947
// source=kit_posteit_current/includes-da/object/pills-light-genericform.html
// component=text-field/OTP
import figma from 'figma'

const instance = figma.selectedInstance

const hasSupportingText = instance.getBoolean('has-supporting-text')

// `status=disabled` è l'attributo sui singoli input, che li mette l'atomo;
// `active` è il focus, pseudo-classe senza controparte. Tutti e tre i valori
// sono mappati: un valore non mappato diventerebbe `undefined` a runtime.
const isDisabled = instance.getEnum('status', {
  default: false,
  active: false,
  disabled: true,
})

// `feedback` è la famiglia `has-*` sul `.form-group` che avvolge TUTTE le
// caselle (pills-light-genericform.html riga 452): è qui che vive davvero, non
// sull'atomo. Tutti e quattro i valori sono mappati.
const feedbackClass = instance.getEnum('feedback', {
  none: '',
  error: 'has-error',
  warning: 'has-warning',
  valid: 'has-success',
})

// L'icona di stato è un figlio già mappato: la riuso. Nel kit sta dentro la
// <legend>, non dentro una <label> (righe 452-457).
const stateAtom = instance.findConnectedInstance('atom-input-state')
let stateIconCode
if (feedbackClass && stateAtom && stateAtom.type === 'INSTANCE') {
  stateIconCode = stateAtom.executeTemplate().example
}

// Le caselle sono istanze figlie ripetute di `.atom/input/OTP`, già mappato: le
// risolvo per id Code Connect — condividono il nome del layer, quindi
// `findConnectedInstance` restituirebbe sempre la prima. `executeTemplate()`
// torna `ResultSection[]`: le sezioni vanno solo interpolate, mai concatenate
// con `+` o `.join()`.
const boxes = instance.findConnectedInstances((node) => node.codeConnectId() === 'atom-input-otp')

function boxAt(index: number) {
  const box = boxes[index]
  if (box && box.type === 'INSTANCE') {
    return box.executeTemplate().example
  }
  return ''
}

const box1 = boxAt(0)
const box2 = boxAt(1)
const box3 = boxAt(2)
const box4 = boxAt(3)
const box5 = boxAt(4)
const box6 = boxAt(5)
const box7 = boxAt(6)
const box8 = boxAt(7)

const groupClasses = ['form-group', feedbackClass].filter(Boolean).join(' ')

// La <legend> porta `label-like` sempre e `control-label` solo quando c'è
// l'icona di stato (confronta le righe 424 e 452 del kit). `stable` c'è in
// entrambi i casi: l'etichetta di un gruppo non può animarsi.
const legendClasses = ['label-like', stateIconCode ? 'control-label' : '', 'stable']
  .filter(Boolean)
  .join(' ')

// Nel kit sotto le caselle c'è il contatore dei tentativi, in un <div class="mt-2">
// con dentro un <small> (righe 443 e 471) — non un `.note` come sugli altri campi.
const supporting = hasSupportingText
  ? figma.code`<div class="mt-2"><small>tentativo 1 di 3</small></div>`
  : ''

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) MANCA IL TESTO DELL'ETICHETTA. Non c'è nessuna property TEXT per la
//    <legend>, che nel kit è "OTP" o "OTP validato": emetto un segnaposto. Senza
//    legend il gruppo non ha nome accessibile. Serve una property `label`.
// 2) `has-supporting-text` NON HA IL TESTO. La property è booleana e non c'è la
//    TEXT che la accompagna: emetto il contatore del kit ("tentativo 1 di 3"),
//    che però è un dato applicativo. Serve una property TEXT `supporting-text`,
//    come su `text-field/text-field`.
// 3) IL NUMERO DI CASELLE È FISSO NEL DISEGNO. Non essendoci uno slot, risolvo
//    fino a otto istanze, quante ne ha il kit. Un OTP a 6 cifre — il caso più
//    comune — funziona (le posizioni vuote non emettono nulla), ma oltre le otto
//    le caselle successive NON vengono emesse. Serve una property SLOT, o almeno
//    una VARIANT `length`.
// 4) GLI id DELLE CASELLE COLLIDONO. Ogni istanza dell'atomo emette lo stesso
//    segnaposto `otp-01`, perché l'atomo non sa in che posizione si trova: il
//    markup risultante ha otto elementi con lo stesso id, che è HTML non valido e
//    rompe il legame `label[for]`. È il problema più serio di questo gruppo e si
//    risolve solo dando all'atomo una property per l'indice, o generando gli id
//    qui — cosa che un genitore non può fare sull'output di un figlio.
// 5) `input-group-otp` C'È SOLO SUL PRIMO ESEMPIO. Il kit scrive
//    `<div class="input-group input-group-otp">` alla riga 425 e solo
//    `<div class="input-group">` alla riga 460, sullo stesso componente. La emetto
//    perché è la forma più specifica, ma l'incoerenza va sanata nel kit.
export default {
  example: figma.code`
    <div class="form-inline form-otp">
      <fieldset>
        <div class="${groupClasses}">
          <legend class="${legendClasses}">${stateIconCode}Codice OTP</legend>
          <div class="input-group input-group-otp" role="group">${box1}${box2}${box3}${box4}${box5}${box6}${box7}${box8}</div>
          ${supporting}
        </div>
      </fieldset>
    </div>
  `,
  id: 'text-field-otp',
  metadata: {
    nestable: true,
    props: { feedback: feedbackClass, disabled: isDisabled, hasSupportingText },
  },
}
