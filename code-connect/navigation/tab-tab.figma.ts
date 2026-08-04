// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=11796-1734
// source=kit_posteit_current/pages/posteit-area/private/myposte/bpol/conti.shtml
// component=tab/tab
import figma from 'figma'

const instance = figma.selectedInstance

// La barra delle tab: nel kit è
//   <div class="default-nav-tabs-container scroll-content-x">
//     <ul class="nav nav-tabs default-nav-tabs"> …li… </ul>
//   </div>
// (conti.shtml righe 443-444). `scroll-content-x` rende la barra scorrevole in
// orizzontale quando le tab non ci stanno; il filetto grigio sotto è lo
// pseudo-elemento `.default-nav-tabs-container::after` (_base-element.scss
// 3119-3129), quindi non va emesso — vedi atom-tab-line.figma.ts.
//
// ATTENZIONE — varianti breakpoint.
// Il markup non cambia fra lg, md, sm e xs: la barra è la stessa e lo scorrimento lo
// gestisce `scroll-content-x`. Tutti e quattro i valori mappano quindi a stringa
// vuota — mappati TUTTI, così nessuno resta `undefined` — e la property resta
// esposta in metadata.props.
const breakpoint = instance.getEnum('breakpoint', {
  lg: '',
  md: '',
  sm: '',
  xs: '',
})

// `distributed` è il contratto del glossario: `justify-content-between` è la
// classe che cambia davvero la distribuzione; `mode-center` resta sul carrier
// perché fa parte del markup pubblicato. Le due mappe leggono lo stesso asse e
// governano i due elementi proprietari delle classi.
const containerAlignClass = instance.getEnum('align', {
  default: '',
  distributed: ' mode-center',
})

const listAlignClass = instance.getEnum('align', {
  default: '',
  distributed: ' justify-content-between',
})

// Le linguette non sono più dieci figli cablati con otto BOOLEAN: `Items` è
// uno SLOT diretto, condiviso fra tutte le varianti. Può quindi contenere le
// tre tab di `conti.shtml`, le 25 lettere `A–J,L–Z` di `glossario.shtml` o una
// cardinalità diversa senza cambiare il componente.
const items = instance.getSlot('Items')

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) MANCA IL LEGAME CON I PANNELLI. Una barra di tab senza i `.tab-pane` che
//    apre non è funzionante: nel kit ogni `<a>` punta con `href` e
//    `aria-controls` a un pannello fratello (conti.shtml riga 445). Né questo
//    componente né l'atomo li modellano — vedi il punto 3 di
//    atom-tab-tab-item.figma.ts. I pannelli restano da scrivere in integrazione.
// 2) `scroll-content-x` è comportamento del carrier DOM, non una variante
//    visuale: la emetto sempre. Il preset xs/distributed conserva tutti gli
//    item in overflow orizzontale proprio per questo.
export default {
  example: figma.code`<div class="default-nav-tabs-container scroll-content-x${containerAlignClass}"><ul class="nav nav-tabs default-nav-tabs${listAlignClass}" role="tablist">${items}</ul></div>`,
  id: 'tab-tab',
  metadata: {
    nestable: true,
    props: { breakpoint, align: listAlignClass },
  },
}
