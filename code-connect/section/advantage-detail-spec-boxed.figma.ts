// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=3159-56454
// source=kit_posteit_current/pages/posteit/scheda-concept-a05-boxed.shtml
// component=.building-blocks/advantage-detail-spec/boxed
import figma from 'figma'

const instance = figma.selectedInstance

// La "pillola" con una caratteristica del prodotto: etichetta piccola sopra e
// valore in evidenza sotto. Nel kit è
//   <div class="advantage-detail-spec advantage-detail-spec-boxed mb-3 mb-sm-2">
//     <div class="clearfix">
//       <p class="fs-small fw-regular mb-0">Chiamate e SMS</p>
//       <p class="fs-medium fw-bold mb-0 text-emphasis">18cent</p>
//     </div>
//   </div>
// (scheda-concept-a05-boxed.shtml righe 96-101).
//
// `advantage-detail-spec-boxed` è il riquadro con bordo e radius 8px
// (_base-element.scss 4326-4342), che si ridimensiona da solo dentro la riga
// grazie a `flex: 1 1 0`.
//
// Il set ha oggi UN SOLO valore: `stroke`. Le quattro varianti piene sono
// state rimosse da Figma — vedi DIVERGENZE punto 1, che è chiuso.
const boxClass = instance.getEnum('type', {
  stroke: 'advantage-detail-spec-boxed',
})

// `has-small-text` governa l'etichetta piccola sopra il valore. Nel kit c'è
// sempre; il disegno mostra anche pillole di solo valore (vedi la variante
// "Ricevuta").
const hasSmallText = instance.getBoolean('has-small-text')

const hasIcon = instance.getBoolean('has icon')

// `valore-in-evidenza` è la classe `text-emphasis`, cioè `color: #0047bb
// !important` (core.css:444) sulla riga del valore. **Nel kit esistono
// entrambe le forme, e tre volte ciascuna dentro `advantage-detail-spec`**:
// `class="fs-medium fw-bold mb-0 text-emphasis"` (blu) e la stessa senza
// (nera). Non è quindi un default con un'eccezione: sono due rese pari,
// e l'asse serve.
// ⚠ I valori sono `True`/`False` con la maiuscola — sono stringhe di variante,
// non booleani, e mapparli in minuscolo lascerebbe `undefined`.
const inEvidenza = instance.getEnum('valore-in-evidenza', {
  True: true,
  False: false,
})
const classiValore = ['fs-medium', 'fw-bold', 'mb-0', inEvidenza ? 'text-emphasis' : ''].filter(Boolean).join(' ')

// L'icona è un'istanza dello sprite già mappata. Il componente ne dichiara due
// (`Icon/Hardware/065a-phone-iphone-m` e `dettaglio/076a-description-m`): provo
// la seconda, che è quella presente nella libreria icone di questo repo, e
// ricado sulla prima. `findConnectedInstance` torna un ErrorHandle truthy in
// caso di fallimento, non `null`: per questo il controllo è su
// `type === 'INSTANCE'`.
let iconCode
if (hasIcon) {
  const docIcon = instance.findConnectedInstance('icon-076a-description-m')
  if (docIcon && docIcon.type === 'INSTANCE') {
    iconCode = docIcon.executeTemplate().example
  } else {
    const phoneIcon = instance.findConnectedInstance('icon-065a-phone-iphone-m')
    if (phoneIcon && phoneIcon.type === 'INSTANCE') {
      iconCode = phoneIcon.executeTemplate().example
    }
  }
}

const iconMarkup = iconCode ? figma.code`<span class="icon me-2">${iconCode}</span>` : ''

const smallText = hasSmallText
  ? figma.code`<p class="fs-small fw-regular mb-0">Etichetta</p>`
  : ''

const classes = ['advantage-detail-spec', boxClass].filter(Boolean).join(' ')

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) ✅ CHIUSO — SOLO `stroke` HA UNA CONTROPARTE, e ora il set dice solo
//    quello. `advantage-detail-spec-boxed` è il riquadro con bordo, l'unica
//    forma che il kit disegna per questo elemento. Le quattro varianti piene
//    (`fill 1`, `fill 2`, `myposte-bacheca-lg`, `myposte-bacheca-sm`) sono
//    state rimosse da Figma: erano senza classe nel DLS e il template le
//    mappava tutte su `box-cyan`, che era una scelta di chi scriveva, non del
//    kit. Con loro cadono anche i punti 2 e 3 di questo elenco:
//    l'indistinguibilità di `fill 1`/`fill 2` e il contesto nel nome delle due
//    `myposte-bacheca-*`.
// 4) NESSUN TESTO HA UNA PROPERTY: né l'etichetta né il valore. Emetto
//    segnaposto. Sono le uniche due cose che la pillola comunica.
// 5) L'ICONA IN FIGMA È FISSA su due simboli. Nel kit questa pillola non ha
//    icone affatto (scheda-concept-a05-boxed.shtml righe 96-108): la emetto
//    perché il modello Figma la prevede, ma la combinazione non è validata da
//    nessuna pagina. Servirebbe comunque una property INSTANCE_SWAP invece di
//    due istanze fisse.
// 6) `Icon/Hardware/065a-phone-iphone-m` non è fra i template icona di questo
//    repo: il prefisso `Icon/Hardware/` non corrisponde ai `dettaglio/` e `base/`
//    usati altrove. Da riallineare nella libreria icone.
export default {
  example: figma.code`<div class="${classes}"><div class="clearfix">${iconMarkup}${smallText}<p class="${classiValore}">Valore</p></div></div>`,
  id: 'head-pill',
  metadata: {
    nestable: true,
    props: { type: boxClass, hasIcon, hasSmallText, inEvidenza },
  },
}
