// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=11314-461
// source=kit_posteit_current/includes-da/object/pills-light-infotabs.html
// component=tab/vertical
import figma from 'figma'

const instance = figma.selectedInstance

// La colonna dei tab verticali: `ul.nav.nav-tabs.vertical-nav-tabs
// .vertical-nav-tabs-left` dentro un `<nav aria-labelledby>`
// (pills-light-infotabs.html righe 29-31).
//
// Il gap di 8 fra le voci NON è un gap: è `padding: 3 0` sul `<li>` più
// `margin-bottom: 2`. In Figma è modellato come spaziatura del contenitore, ed
// è corretto — ma chi implementa dal disegno mettendo un `gap: 8` ottiene 8, e
// non gli stessi 8 (i padding del `<li>` fanno parte dell'area cliccabile).
//
// Le voci sono istanze figlie di `.atom/tab/vertical-item`, già mappato: le
// risolvo per id Code Connect. Condividono il nome del layer, quindi
// `findConnectedInstance` restituirebbe sempre la prima. `executeTemplate()`
// torna `ResultSection[]`: si interpola, non si concatena con `+` o `.join()`.
const voci = instance.findConnectedInstances((node) => node.codeConnectId() === 'atom-tab-vertical-item')

function voceAt(index: number) {
  const voce = voci[index]
  if (voce && voce.type === 'INSTANCE') {
    return voce.executeTemplate().example
  }
  return ''
}

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) ⚠ A xs I TAB NON ESISTONO: IL KIT LI SOSTITUISCE CON UNA `<select>`.
//    Sopra la colonna c'è un `.col-sm-12.visible-xs` con
//    `<div class="select-wrapper select-cyan">` e una `<select
//    data-select-nav="…" aria-controls="vtabs1 vtabs2 …">` che elenca le
//    stesse voci (righe 9-27); la colonna `<ul>` è `hidden-xs`. Non sono due
//    rese dello stesso elemento: sono **due elementi**, uno per banda, e il
//    legame lo fa il JS con `data-select-nav`/`data-select-content`. In Figma
//    la variante select non è modellata, quindi sotto 768 questo componente
//    non ha controparte. È la lacuna più grossa della famiglia.
// 2) MANCA IL `role="tablist"`. L'`<ul>` porta `class="nav nav-tabs"` e
//    `aria-labelledby`, ma non il ruolo: senza, le voci non sono annunciate
//    come tab e il legame col pannello non esiste per uno screen reader. Vedi
//    anche il punto 1 dell'item. Riproduco il kit; va corretto lì.
// 3) IL NUMERO DI VOCI NON È MODELLATO. Nel kit sono otto; il componente Figma
//    non ha né uno slot né un asse. Emetto le istanze che trova, fino a otto.
export default {
  example: figma.code`
    <nav aria-labelledby="vertical-nav-tabs-001" data-select-content="vertical-nav-tabs-001">
      <div class="col-sm-4 hidden-xs">
        <ul aria-labelledby="vertical-nav-tabs-001" class="nav nav-tabs vertical-nav-tabs vertical-nav-tabs-left">${voceAt(0)}${voceAt(1)}${voceAt(2)}${voceAt(3)}${voceAt(4)}${voceAt(5)}${voceAt(6)}${voceAt(7)}</ul>
      </div>
    </nav>
  `,
  id: 'tab-vertical',
  metadata: {
    nestable: true,
  },
}
