// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2354-8649
// source=kit_posteit_current/includes-da/object/pills-light-genericform-bar.html
// component=stepper
import figma from 'figma'

const instance = figma.selectedInstance

// Etichetta + barra di avanzamento: "Creazione account: 1 di 5" sopra un
// `.progress.progress-rounded`. È la composizione che il kit usa nei wizard.
//
// ATTENZIONE — da non confondere con `.steps`, l'altro "stepper" del DLS: quello
// è la lista ordinata dei passi con pallini e descrizioni
// (`ol.steps.steps-vertical` + `li.active` / `li.passed`, _base-element.scss
// 4620-4700, usata in cerca-spedizioni.shtml riga 168). Sono due controlli
// diversi con lo stesso nome comune; questo componente è il primo.
//
// La barra è un figlio già mappato (`progress-bar`): la risolvo per id Code
// Connect invece di riscriverla. `findConnectedInstance` torna un ErrorHandle
// truthy in caso di fallimento, non `null`: per questo il controllo è su
// `type === 'INSTANCE'`.
const bar = instance.findConnectedInstance('progress-bar')
let barCode
if (bar && bar.type === 'INSTANCE') {
  barCode = bar.executeTemplate().example
}

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) IL COMPONENTE NON HA NESSUNA PROPERTY. L'etichetta ("Creazione account"),
//    il passo corrente e il totale sono tutti cablati nel disegno: emetto
//    segnaposto. Servono almeno una property TEXT per il titolo e due per i
//    numeri — che però il passo corrente lo sa già `progress-bar` con il suo
//    `step`, quindi il modello giusto è farlo scendere da qui.
// 2) IL NUMERO DI PASSI NON È COORDINATO. Il testo dice "di 5" e `progress-bar`
//    ha `step` a cinque valori: le due cose devono corrispondere ma niente lo
//    impone, e se un wizard ha quattro passi non c'è modo di dirlo. Vedi il punto
//    1 di progress-bar.figma.ts.
// 3) IL TESTO NON È COLLEGATO ALLA BARRA. Nel DOM che emetto l'etichetta e la
//    `<div role="progressbar">` sono elementi fratelli senza relazione: uno
//    screen reader legge il titolo e poi, separatamente, il valore. Servirebbe un
//    `aria-labelledby` dalla barra al testo — che però attraversa due componenti
//    e nessuno dei due lo modella. Emetto gli id necessari, ma il collegamento va
//    ricucito in integrazione.
// 4) `<strong>` sul numero corrente è quello che si vede nel disegno (il "1" in
//    grassetto): lo riproduco, ma non è modellato come property.
export default {
  example: figma.code`<div class="mb-2" id="stepper-01-label">Creazione account: <strong>1</strong> di 5</div>${barCode}`,
  id: 'stepper',
  metadata: { nestable: true },
}
