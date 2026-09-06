// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=18462-11905
// source=kit_posteit_current/pages/posteit/scheda-concept-a05-boxed.shtml
// component=advantage-detail-spec-boxed
// ⚠ RIPUNTATO IL 06/09: `3159:56454` e' un FANTASMA (`parent: null`) e portava
// ancora il nome col prefisso (`building-block-advantage-detail-spec-boxed`), che
// si e' ritirato il 03/09. Il vivo e' `18462:11905`, con `type` e `value-emphasis`
// identici e le stesse due varianti.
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

// ⚠ `has-small-text` e `has icon` NON CI SONO PIÙ (dichiarate oggi: type,
// value-emphasis): leggerle darebbe sempre `undefined`. Censiti tutti
// e quattro i file del kit che usano `advantage-detail-spec-boxed` — le
// due pagine sorgente più gli include `cards-detailed-bg-03.html` e
// `content-hero-00.html`, che da soli portano altri 12 esemplari — nessuno
// dei 16 è mai senza l'etichetta piccola, e nessuno ha mai un'icona: sono
// due casi "sempre" e "mai" senza eccezioni, non due a-volte da indovinare.
// Tolti entrambi i booleani: l'etichetta si emette sempre, l'icona mai.

// `value-emphasis` è la classe `text-emphasis`, cioè `color: #0047bb
// !important` (core.css:444) sulla riga del valore. **Nel kit esistono
// entrambe le forme, e tre volte ciascuna dentro `advantage-detail-spec`**:
// `class="fs-medium fw-bold mb-0 text-emphasis"` (blu) e la stessa senza
// (nera). Non è quindi un default con un'eccezione: sono due rese pari,
// e l'asse serve.
// ⚠ I valori sono `True`/`False` con la maiuscola — sono stringhe di variante,
// non booleani, e mapparli in minuscolo lascerebbe `undefined`.
const inEvidenza = instance.getEnum('value-emphasis', {
  True: true,
  False: false,
})
const classiValore = ['fs-medium', 'fw-bold', 'mb-0', inEvidenza ? 'text-emphasis' : ''].filter(Boolean).join(' ')

const smallText = figma.code`<p class="fs-small fw-regular mb-0">Etichetta</p>`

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
// 5) ✅ CHIUSA: `has icon` è stata tolta dal set. Non aveva mai avuto
//    riscontro — su tutti e 16 gli esemplari censiti del kit (le due
//    pagine sorgente più gli include `cards-detailed-bg-03.html` e
//    `content-hero-00.html`) questa pillola non ha mai un'icona — quindi
//    non la emetto più. Cade con lei anche il vecchio punto 6
//    (`Icon/Hardware/065a-phone-iphone-m` fuori dal prefisso delle icone di
//    questo repo): non c'è più nessuna icona da risolvere.
export default {
  example: figma.code`<div class="${classes}"><div class="clearfix">${smallText}<p class="${classiValore}">Valore</p></div></div>`,
  id: 'head-pill',
  metadata: {
    nestable: true,
    props: { type: boxClass, inEvidenza },
  },
}
