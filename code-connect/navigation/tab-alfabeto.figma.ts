// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=3619-89716
// source=kit_posteit_current/pages/posteit/glossario.shtml
// component=tab/alfabeto
import figma from 'figma'

const instance = figma.selectedInstance

// La barra alfabetica del glossario: stessa struttura di `tab/tab` più due
// classi che la distribuiscono a tutta larghezza e la centrano
//   <div class="default-nav-tabs-container scroll-content-x mode-center">
//     <ul class="nav nav-tabs default-nav-tabs justify-content-between" role="tablist">
// (glossario.shtml righe 131-132).
//
// ATTENZIONE — varianti breakpoint.
// Il markup non cambia fra i quattro breakpoint: `justify-content-between`
// distribuisce le lettere quando c'è spazio e `scroll-content-x` le fa scorrere
// quando non ce n'è. Tutti i valori mappano quindi a stringa vuota — mappati
// TUTTI — e la property resta esposta in metadata.props.
const breakpoint = instance.getEnum('breakpoint', {
  lg: '',
  md: '',
  sm: '',
  xs: '',
})

// Le lettere sono istanze figlie ripetute di `.atom/tab/tab-item`, già mappato:
// le risolvo per id Code Connect. `executeTemplate()` torna `ResultSection[]`:
// le sezioni vanno solo interpolate, mai concatenate con `+` o `.join()`.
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

// L'alfabeto italiano ha 21 lettere, più spesso una voce "tutte" o "0-9":
// risolvo fino a 26 istanze per coprire anche gli alfabeti estesi.
const letters = Array.from({ length: 26 }, (_unused, index) => itemAt(index))

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) NON È UN COMPONENTE DIVERSO DA `tab/tab`. Le uniche differenze sono
//    `mode-center` sul contenitore e `justify-content-between` sulla lista: due
//    classi di distribuzione. Con una VARIANT `align` su `tab/tab` i due
//    componenti collasserebbero in uno.
// 2) LE LETTERE NON HANNO ETICHETTA. Come su `tab/tab`, l'atomo non ha una
//    property TEXT: ogni linguetta esce con lo stesso segnaposto, quindi la barra
//    alfabetica emette 26 tab identiche. È il caso in cui la mancanza della
//    property `label` (punto 1 di atom-tab-tab-item.figma.ts) fa più danno.
// 3) LE LETTERE SENZA VOCI VANNO DISABILITATE. In un glossario reale non tutte le
//    lettere hanno contenuti: il kit non ha una classe per quelle vuote e Figma
//    non ha una variante. Da definire col team.
// 4) MANCA IL LEGAME CON LE SEZIONI. Come per `tab/tab`, gli `href` /
//    `aria-controls` verso le sezioni della pagina non sono modellati.
export default {
  example: figma.code`<div class="default-nav-tabs-container scroll-content-x mode-center"><ul class="nav nav-tabs default-nav-tabs justify-content-between" role="tablist">${letters}</ul></div>`,
  id: 'tab-alfabeto',
  metadata: {
    nestable: true,
    props: { breakpoint },
  },
}
