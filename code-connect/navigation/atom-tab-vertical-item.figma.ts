// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=11314-454
// source=kit_posteit_current/includes-da/object/pills-light-infotabs.html
// component=building-blocks/tab/vertical-item
import figma from 'figma'

const instance = figma.selectedInstance

// Una voce dei tab verticali. Nel kit è
//   <li class="active"><a role="button" href="#" rel="#vtabs1" data-toggle="tab"
//      title="…"><span>Presso gli ATM</span></a></li>
// (pills-light-infotabs.html righe 32-34), dentro
// `ul.nav.nav-tabs.vertical-nav-tabs.vertical-nav-tabs-left`.
//
// Lo `<span>` interno non è decorativo: il bullet è il suo `::before`, una zona
// di 28px a sinistra dell'etichetta (core.css 10562-10650). Togliendolo si
// perde il pallino.
const label = instance.getString('label')

// Gli stati, e dove cadono nel markup:
//   default -> nessuna classe: pillola trasparente, nessun bullet;
//   hover   -> pseudo-classe, nessuna classe da emettere: fondo #F2F8FF;
//   active  -> `class="active"` sul <li>, fondo #F2F8FF E bullet «•» blu.
// `hover` e `active` rendono lo stesso sfondo e differiscono per il solo
// pallino: è il pallino a dire dove sei, non il colore.
const state = instance.getEnum('state', {
  default: 'default',
  hover: 'hover',
  active: 'active',
})
const isActive = state === 'active'

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) `role="button"` SU UN `<a href>` È UNA CONTRADDIZIONE del kit: l'elemento
//    è un link, l'attributo dice bottone, e uno screen reader annuncia
//    «pulsante» su una cosa che ha un `href`. Nei tab di Bootstrap la forma
//    corretta è `role="tab"` dentro un `role="tablist"`, con
//    `aria-selected`. Riproduco il kit per fedeltà, ma va corretto lì.
// 2) MANCA `aria-selected`, ed è l'unica cosa che comunica lo stato attivo a
//    chi non vede il pallino: `class="active"` è vernice. Non lo emetto per non
//    inventare markup, ma è il difetto più serio di questo componente.
// 3) IL BERSAGLIO (`rel="#vtabs1"`) NON HA PROPERTY. Un tab senza il pannello
//    che apre non è un tab; emetto un segnaposto.
// 4) IL PESO È 600 NEL KIT, BOLD NELLO STILE FIGMA. La label è semibold
//    (600), mentre `body/medium/strong` è Bold: differenza già registrata nel
//    backlog tipografia, non introdotta qui.
export default {
  example: figma.code`<li${isActive ? ' class="active"' : ''}><a role="button" href="#" rel="#vtabs1" data-toggle="tab" title="${label}"><span>${label}</span></a></li>`,
  id: 'atom-tab-vertical-item',
  metadata: {
    nestable: true,
    props: { state, active: isActive },
  },
}
