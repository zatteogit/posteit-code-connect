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
// Tutti e cinque i valori del set sono mappati: un valore non mappato
// diventerebbe `undefined` a runtime. Solo `stroke` ha però una controparte
// reale — vedi DIVERGENZE punto 1.
const boxClass = instance.getEnum('type', {
  stroke: 'advantage-detail-spec-boxed',
  'fill 1': 'box-cyan',
  'fill 2': 'box-cyan',
  'myposte-bacheca-lg': 'box-cyan',
  'myposte-bacheca-sm': 'box-cyan',
})

// `has-small-text` governa l'etichetta piccola sopra il valore. Nel kit c'è
// sempre; il disegno mostra anche pillole di solo valore (vedi la variante
// "Ricevuta").
const hasSmallText = instance.getBoolean('has-small-text')

const hasIcon = instance.getBoolean('has icon')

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

const classes = ['advantage-detail-spec', boxClass, 'mb-3', 'mb-sm-2'].filter(Boolean).join(' ')

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) SOLO `stroke` HA UNA CONTROPARTE. `advantage-detail-spec-boxed` è il
//    riquadro con bordo, ed è l'unica forma che il kit disegna per questo
//    elemento. Le quattro varianti piene (`fill 1`, `fill 2`,
//    `myposte-bacheca-lg`, `myposte-bacheca-sm`) non hanno nessuna classe nel
//    DLS: le mappo tutte su `box-cyan` (_base-element.scss 3916), che è lo sfondo
//    azzurro più vicino, ma è una scelta MIA e va confermata. Quattro varianti
//    Figma ne producono una.
// 2) `fill 1` E `fill 2` SONO INDISTINGUIBILI. Il disegno le differenzia per
//    quale delle due righe è in grassetto (l'etichetta o il valore), ma nessuna
//    delle due combinazioni ha classi dedicate. Se la differenza conta, servono
//    classi nel DLS; altrimenti le varianti vanno unite.
// 3) `myposte-bacheca-lg` E `-sm` HANNO IL CONTESTO NEL NOME. Il nome dice dove
//    va usata la pillola, non com'è fatta: è lo stesso schema già segnalato su
//    `square-controls/lg` e `progress-bar/blu-stimato-25%`. La taglia andrebbe
//    resa una property, e il riferimento alla bacheca tolto.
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
  example: figma.code`<div class="${classes}"><div class="clearfix">${iconMarkup}${smallText}<p class="fs-medium fw-bold mb-0 text-emphasis">Valore</p></div></div>`,
  id: 'head-pill',
  metadata: {
    nestable: true,
    props: { type: boxClass, hasIcon, hasSmallText },
  },
}
