// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2447-3850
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
// Il markup non cambia fra lg, md e sm: la barra è la stessa e lo scorrimento lo
// gestisce `scroll-content-x`. Tutti e tre i valori mappano quindi a stringa
// vuota — mappati TUTTI, così nessuno resta `undefined` — e la property resta
// esposta in metadata.props.
const breakpoint = instance.getEnum('breakpoint', {
  lg: '',
  md: '',
  sm: '',
})

// `has tab 3` … `has tab 10`: otto BOOLEAN, una per linguetta dalla terza in poi
// — vedi DIVERGENZE punto 1. Le leggo tutte per esporle in metadata.props, ma
// non servono a decidere il markup: sono le istanze figlie effettivamente
// presenti a determinarlo.
function hasTab(n: number): boolean {
  return instance.getBoolean(`has tab ${n}`)
}

const tabFlags = {
  tab3: hasTab(3),
  tab4: hasTab(4),
  tab5: hasTab(5),
  tab6: hasTab(6),
  tab7: hasTab(7),
  tab8: hasTab(8),
  tab9: hasTab(9),
  tab10: hasTab(10),
}

// Le linguette sono istanze figlie ripetute di `.atom/tab/tab-item`, già
// mappato: le risolvo per id Code Connect — condividono il nome del layer,
// quindi `findConnectedInstance` restituirebbe sempre la prima.
// `executeTemplate()` torna `ResultSection[]`: le sezioni vanno solo interpolate,
// mai concatenate con `+` o `.join()`.
const items = instance.findConnectedInstances(
  (node) => node.codeConnectId() === 'atom-tab-tab-item',
)

function itemAt(index: number) {
  const item = items[index]
  if (item && item.type === 'INSTANCE') {
    return item.executeTemplate().example
  }
  return ''
}

const t1 = itemAt(0)
const t2 = itemAt(1)
const t3 = itemAt(2)
const t4 = itemAt(3)
const t5 = itemAt(4)
const t6 = itemAt(5)
const t7 = itemAt(6)
const t8 = itemAt(7)
const t9 = itemAt(8)
const t10 = itemAt(9)

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) OTTO BOOLEAN AL POSTO DI UNO SLOT. `has tab 3` … `has tab 10` sono otto
//    property per governare la presenza di otto figli fissi: il numero massimo di
//    tab è cablato nel componente, le prime due non si possono togliere e una
//    undicesima non si può aggiungere. Serve una property SLOT `Items`, come su
//    `List/Default`. È la stessa forma già segnalata su `toggle/group`,
//    `button-group/chip` e `Box-Rack`, ma qui è la più vistosa.
// 2) MANCA IL LEGAME CON I PANNELLI. Una barra di tab senza i `.tab-pane` che
//    apre non è funzionante: nel kit ogni `<a>` punta con `href` e
//    `aria-controls` a un pannello fratello (conti.shtml riga 445). Né questo
//    componente né l'atomo li modellano — vedi il punto 3 di
//    atom-tab-tab-item.figma.ts. I pannelli restano da scrivere in integrazione.
// 3) MANCA LA VARIANTE MOBILE. Sotto sm il kit non mostra la barra ma un
//    `<select class="form-control self-select">` che elenca le stesse voci
//    (pills-light-infotabs.html righe 12-27): è un componente diverso, non un
//    breakpoint di questo. In Figma esiste come `tab/mobile`, ma i due non sono
//    collegati e la variante `breakpoint=sm` di qui disegna ancora la barra.
// 4) `scroll-content-x` non è modellata: è ciò che rende la barra scorrevole
//    invece di mandarla a capo. La emetto sempre, come fa il kit.
export default {
  example: figma.code`<div class="default-nav-tabs-container scroll-content-x"><ul class="nav nav-tabs default-nav-tabs" role="tablist">${t1}${t2}${t3}${t4}${t5}${t6}${t7}${t8}${t9}${t10}</ul></div>`,
  id: 'tab-tab',
  metadata: {
    nestable: true,
    props: { breakpoint, ...tabFlags },
  },
}
