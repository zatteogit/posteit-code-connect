// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=11964-70
// source=kit_posteit_current/includes-da/object/pills-light-genericform-modal.html
// component=.atom/modal-header
import figma from 'figma'

const instance = figma.selectedInstance

// L'intestazione di una modale. Nel kit
// (pills-light-genericform-modal.html righe 49-62):
//   <div class="modal-header">
//     <button type="button" class="close" data-dismiss="modal" aria-label="Close">
//       <span class="icon">…009a-close-m…</span>
//     </button>
//     <h2 class="modal-title" id="…">Titolo</h2>
//   </div>
// `.modal-header` ha sfondo $color_secondary_87 e radius solo in alto
// (_base-element.scss 2389-2396).
//
// ATTENZIONE — il bottone di chiusura PRECEDE il titolo nel DOM. È l'ordine del
// kit, invertito rispetto a Bootstrap 4/5 — vedi DIVERGENZE punto 2.
//
// L'asse `breakpoint` è stato RIMOSSO il 05/08: misurato dal DOM a otto
// larghezze, `.modal-header` è alto **70,14 a tutte** e non cambia di un pixel.
// Le sue due varianti erano identiche fra loro, e la larghezza la decide
// `.modal-dialog` (o `.modal-lg`), che sta più in alto.
//
// Al suo posto `kind`, che è la sola differenza vera fra le forme del kit:
// `.modal-basic` (core.css:9800-9805) toglie il fondo giallo E il border-bottom
// E porta il padding-bottom da 16 a 8, e il suo contenuto non è un
// `.modal-title` ma uno `span.kind.text-note` — tre cose che viaggiano insieme.
const kind = instance.getEnum('kind', {
  default: '',
  basic: 'modal-basic',
})

// L'icona di chiusura è un'istanza dello sprite già mappata: la risolvo per id
// Code Connect invece di riscrivere l'<svg>. `findConnectedInstance` torna un
// ErrorHandle truthy in caso di fallimento, non `null`: per questo il controllo
// è su `type === 'INSTANCE'`.
const closeIcon = instance.findConnectedInstance('icon-009a-close-m')
let closeIconCode
if (closeIcon && closeIcon.type === 'INSTANCE') {
  closeIconCode = closeIcon.executeTemplate().example
}

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 0) ~~L'asse `breakpoint`~~ RIMOSSO il 05/08: le due varianti erano identiche, e
//    l'header non cambia di un pixel a nessuna delle otto larghezze misurate.
//    Corretti nello stesso passaggio: la riga `border-bottom: 1px #E5E5E5` di
//    Bootstrap, che il kit NON toglie e che fa parte dei 70,14 di altezza; il
//    `line-height` del titolo, che è **37,1429** (i 26px del kit moltiplicati per
//    l'1.42857143 di Bootstrap) e non 37; e la struttura, che non è un
//    auto-layout a due colonne ma un titolo a piena larghezza sotto un
//    `float: right`.
// 1) MANCA IL TITOLO. Non c'è nessuna property TEXT per il `.modal-title`, che è
//    l'unico contenuto dell'intestazione. Emetto un segnaposto. Serve una
//    property `title`.
// 2) IL BOTTONE DI CHIUSURA PRECEDE IL TITOLO NEL DOM. Visivamente sta a destra,
//    ma nell'ordine di lettura viene per primo: chi naviga da tastiera o con uno
//    screen reader incontra "Chiudi" prima di sapere in che modale si trova. È
//    l'ordine del kit e lo riproduco, ma andrebbe invertito lì.
// 3) `aria-label="Close"` È IN INGLESE mentre tutto il resto dell'interfaccia è
//    in italiano — e il `<title>` dentro l'<svg> è "Chiudi". Due nomi
//    accessibili diversi sullo stesso bottone, uno dei quali nella lingua
//    sbagliata. Emetto "Chiudi" in entrambi e segnalo la correzione al kit.
// 4) MANCA LA VARIANTE `modal-basic`. Il DLS ha `.modal-basic .modal-header`
//    (_base-element.scss 2417-2423), che toglie sfondo e bordo: è usata nelle
//    modali dove il titolo sta nel body invece che nell'header
//    (cerca-spedizioni.shtml riga 1110). In Figma non c'è nessuna variante.
// 5) NON ESISTE UN COMPONENTE MODALE COMPLETO. Questa è solo l'intestazione: in
//    Figma non ci sono `.modal-dialog`, `.modal-body` né `.modal-footer`, quindi
//    il componente da solo non è utilizzabile. Emetto la sola intestazione — è
//    ciò che il componente dichiara — ma va aggiunto il resto.
// 6) `data-dismiss` È LA SINTASSI BOOTSTRAP 3/4, non `data-bs-dismiss` di
//    Bootstrap 5. Non è un problema oggi, ma è un vincolo di versione da tenere
//    presente in un eventuale aggiornamento del kit.
export default {
  example: figma.code`<div class="modal-header"><button type="button" class="close" data-dismiss="modal" aria-label="Chiudi"><span class="icon">${closeIconCode}</span></button><h2 class="modal-title" id="modal-01-label">Titolo della modale</h2></div>`,
  id: 'atoms-modal-header',
  metadata: {
    nestable: true,
    props: { kind },
  },
}
