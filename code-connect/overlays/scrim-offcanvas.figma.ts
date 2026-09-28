// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=16361-111167
// source=kit_posteit_current/assets-da/core/js/utilita.js
// component=.scrim_offcanvas
import figma from 'figma'

// Il velo a tutto schermo, contesto offcanvas. Dal 29/09 i due veli sono due atom
// separati (`.scrim_offcanvas` in Offcanvas, `.scrim_modal` in Modals: decisione
// dell'utente), non piu' l'asse `type` di un set solo.
// Nel kit sono DUE elementi diversi, non due stati di
// uno: stessa geometria (`position: fixed; inset: 0; z-index: 1040`) e stesso
// `opacity: .5` sull'ELEMENTO — non alfa nel colore — ma colore e provenienza
// diversi. Sono modellati tutti e due perche' il kit li rende tutti e due: la
// lettura fedele non e' scegliere, e che due veli servano lo stesso ruolo e' un
// difetto DEL KIT, da segnalare, non da nascondere unificandoli qui.
//
// ⚠ NESSUNO DEI DUE STA IN UN MARKUP: li iniettano il JS del kit e Bootstrap.
//   offcanvas -> `#overlay.overlay`, `background-color: #1a1c1e` (core.css:12121),
//                creato da `overlayCreate()` (utilita.js 419-443) all'apertura di
//                un drawer, con `aria-hidden="true"`. Trigger su 49 pagine su 50
//                (l'unica senza e' `posteid`).
//   modal     -> `.modal-backdrop.fade.in`, `background-color: #000000`
//                (bootstrap.css:5901, `opacity: .5` a :5914), iniettato da
//                Bootstrap all'apertura di una modale: 2 pagine.
// Il template emette quindi il nodo che l'iniettore produce, non un frammento da
// scrivere a mano: un consumatore non lo compone, lo riconosce.
const markup = figma.code`<div id="overlay" class="overlay" aria-hidden="true"></div>`

export default {
  example: markup,
  id: 'scrim-offcanvas',
  metadata: { nestable: true },
}
