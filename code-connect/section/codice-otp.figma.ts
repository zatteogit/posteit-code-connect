// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2403-17525
// source=kit_posteit_current/includes-da/object/pills-light-genericform.html
// component=codice_OTP
import figma from 'figma'

const instance = figma.selectedInstance

// Il blocco completo del codice OTP: `<div class="form-inline form-otp">` con
// dentro un `<fieldset>`, la `<legend>` e le otto caselle
// (pills-light-genericform.html righe 421-446), più il contatore dei tentativi.
//
// Il componente non ha NESSUNA property — vedi DIVERGENZE punto 1.

// Le caselle sono istanze figlie ripetute di `OTP-item`, già mappato: le
// risolvo per id Code Connect — condividono il nome del layer, quindi
// `findConnectedInstance` restituirebbe sempre la prima. `executeTemplate()`
// torna `ResultSection[]`: le sezioni vanno solo interpolate, mai concatenate
// con `+` o `.join()`.
const items = instance.findConnectedInstances((node) => node.codeConnectId() === 'otp-item')

function itemAt(index: number) {
  const item = items[index]
  if (item && item.type === 'INSTANCE') {
    return item.executeTemplate().example
  }
  return ''
}

const boxes = Array.from({ length: 8 }, (_unused, index) => itemAt(index))

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) È UN DOPPIONE DI `text-field/OTP` (page Input, nodo 5105:87947). Quello ha
//    `status`, `feedback` e `has-supporting-text`; questo nessuna property. Due
//    componenti per lo stesso blocco, in due page diverse — e i rispettivi atomi
//    (`OTP-item` qui, `.atom/input/OTP` là) sono anch'essi doppioni. Vanno
//    eliminati questa coppia e tenuti quelli di Input, che modellano gli stati.
// 2) `button/href` È DICHIARATO FRA LE DIPENDENZE MA NON HA RISCONTRO. Sarebbe
//    il bottone "rinvia codice" o "cambia numero" accanto all'OTP — ed è la cosa
//    di cui un campo OTP ha più bisogno, perché senza non c'è via d'uscita se il
//    codice non arriva. Nel kit NON ESISTE: la ricerca su tutti gli .html e
//    .shtml per "rinvia", "reinvia", "invia di nuovo", "nuovo codice", "cambia
//    numero", "non hai ricevuto" non trova nulla. Non lo emetto perché non ho un
//    markup di riferimento: va progettato e aggiunto al DLS.
// 3) IL NUMERO DI CASELLE È FISSO A OTTO nel disegno e nel kit. Un OTP a sei
//    cifre — il formato più diffuso — non è rappresentabile senza modificare il
//    componente. Serve una VARIANT `length` o uno slot.
// 4) IL CONTATORE DEI TENTATIVI È CABLATO. Nel kit è
//    `<div class="mt-2"><small>tentativo 1 di 3</small></div>` (riga 443), senza
//    classe dedicata e senza property in Figma: è un dato applicativo. Emetto il
//    testo del kit.
// 5) MANCA LA `<legend>` COME PROPERTY. Il testo "OTP" è cablato: senza legend il
//    gruppo di otto campi non ha nome accessibile. Serve una property TEXT.
// 6) `.input-group-otp` NON HA NESSUNA REGOLA CSS nel DLS: tutte le regole
//    targettizzano `.form-otp .form-group .input-group`. È un hook di markup/JS
//    (compare in utilita.js). Lo emetto perché è la forma più specifica del kit,
//    ma va documentato come hook — vedi anche il punto 5 di
//    text-field-otp.figma.ts, dove il kit stesso è incoerente e alla riga 460
//    non lo mette.
// 7) L'ATTRIBUTO TRONCATO `rol` alla riga 423 del kit è un refuso evidente di
//    `role="group"`. Lo emetto corretto e segnalo il bug.
export default {
  example: figma.code`
    <div class="form-inline form-otp">
      <fieldset>
        <div class="form-group" role="group">
          <legend class="label-like stable">Codice OTP</legend>
          <div class="input-group input-group-otp" role="group">${boxes}</div>
          <div class="mt-2"><small>tentativo 1 di 3</small></div>
        </div>
      </fieldset>
    </div>
  `,
  id: 'codice-otp',
  metadata: { nestable: true },
}
