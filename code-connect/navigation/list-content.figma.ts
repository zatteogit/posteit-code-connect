// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=587-4441
// source=kit_posteit_current/includes-da/object/pills-light-infotabs.html
// component=list/content
import figma from 'figma'

const instance = figma.selectedInstance

// La navigazione verticale a tab: nel kit è
//   <ul aria-labelledby="…" class="nav nav-tabs vertical-nav-tabs vertical-nav-tabs-left">
// dentro una `col-sm-4 hidden-xs`, affiancata alla colonna dei contenuti
// (pills-light-infotabs.html righe 31-32). `vertical-nav-tabs-left` la ancora a
// sinistra: è la posizione rispetto ai pannelli, non l'allineamento del testo.
//
// Gli item sono una property SLOT: la risolvo con getSlot e la interpolo dentro
// figma.code. È un ResultSection[], quindi va SOLO interpolato e mai concatenato
// con `+` o `.join()` (produrrebbe [object Object]). Lo slot rende le istanze di
// `.atom/list/content-item`, che ha già un template: non lo riscrivo.
const items = instance.getSlot('items')

// `breakpoint` ha UN SOLO valore — vedi DIVERGENZE punto 1. È mappato a stringa
// vuota: un valore non mappato diventerebbe `undefined` a runtime.
const breakpoint = instance.getEnum('breakpoint', {
  'lg-md-sm': '',
})

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) `breakpoint` HA UN SOLO VALORE (`lg-md-sm`), e il nome dice perché: sotto sm
//    questa navigazione NON esiste. Il kit la nasconde con `hidden-xs` sulla
//    colonna (riga 30) e al suo posto mostra una `<select class="form-control
//    self-select">` con le stesse voci (righe 12-27), collegata dal JS tramite
//    `data-select-nav` e `data-select-content`. Una variante con un valore solo
//    non è una variante: o si aggiunge la forma mobile, o la property va rimossa
//    e la limitazione documentata. La `<select>` alternativa non è modellata da
//    nessuna parte in Figma.
// 2) MANCA L'INTESTAZIONE. Nel kit la lista porta `aria-labelledby` verso l'`<h2>`
//    di sezione (righe 5 e 31): è ciò che dà un nome al gruppo di tab. L'id è
//    per-istanza e non ha property: emetto un segnaposto.
// 3) MANCA IL `<nav>`. Nel kit la lista è avvolta da
//    `<nav aria-labelledby="…" data-select-content="…">` (riga 29), che è anche
//    l'aggancio del JS che sincronizza select e tab. Non lo emetto perché
//    contiene ANCHE la select mobile, quindi appartiene a un componente che in
//    Figma non esiste — vedi punto 1.
// 4) `vertical-nav-tabs-left` suggerisce l'esistenza di una variante `-right`, che
//    nel kit non compare mai e in Figma non è modellata. Da verificare col team.
// 5) IL NOME È GENERICO. `list/content` non dice che si tratta di una
//    navigazione a tab: convive nella stessa libreria con `List/Default` della
//    page Display, che è tutt'altra cosa. Da rinominare, per esempio
//    `tab/vertical`.
export default {
  example: figma.code`<ul aria-labelledby="vertical-nav-tabs-01" class="nav nav-tabs vertical-nav-tabs vertical-nav-tabs-left">${items}</ul>`,
  id: 'list-content',
  metadata: {
    nestable: true,
    props: { breakpoint },
  },
}
