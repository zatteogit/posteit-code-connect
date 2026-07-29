// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=8775-197794
// source=kit_posteit_current/includes-da/object/pills-light-showcase-left.html
// component=.atom/pill-showcase/image/verticale
import figma from 'figma'

const instance = figma.selectedInstance

// L'immagine verticale dello showcase: nel kit è un `<picture>` con due
// `<source>` responsive dentro `.showcase-wrap.picture-wrap`
// (pills-light-showcase-left.html righe 1-7). Il ritaglio è 310x650 su desktop
// e 743x285 su mobile, documentato in ui-elements-components.shtml righe
// 207-215.
//
// `focus` decide QUALE PORZIONE dell'immagine resta visibile quando il
// contenitore la ritaglia. Nel DLS sono le tre classi `mode-img-*`
// (_utilities.scss 2933-2946), che però stanno sul CONTENITORE
// `.main-pills-showcase`, non sull'immagine — vedi DIVERGENZE punto 1.
// Tutti e tre i valori sono mappati: un valore non mappato diventerebbe
// `undefined` a runtime.
const focusClass = instance.getEnum('focus', {
  top: 'mode-img-top',
  bottom: 'mode-img-bottom',
  center: 'mode-img-middle',
})

const PUBLISHER = '/assets-da/publisher/img/prodotto/generic'

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) `focus` NON È EMETTIBILE DA QUI. Le tre classi che lo realizzano —
//    `mode-img-top`, `mode-img-bottom`, `mode-img-middle` — vanno sul
//    `.main-pills.main-pills-showcase` che contiene lo showcase, due livelli
//    sopra: un template dell'immagine non può scriverle. Espongo il valore in
//    metadata.props e lo faccio leggere al genitore `pill-showcase`, ma la
//    property va spostata lì. È lo stesso schema già visto su `family` di
//    `.building-blocks/list/item` e su `presentation` dell'accordion item.
// 2) IL NOME DEI VALORI NON CORRISPONDE ALLE CLASSI. `center` in Figma è
//    `mode-img-middle` nel DLS. Da uniformare, in un senso o nell'altro.
// 3) `.showcase-wrap` NON HA NESSUNA REGOLA CSS. Grep su tutti i `dls/_*.scss`:
//    zero occorrenze del selettore. Tutto il layout è governato da
//    `.main-pills-showcase .picture-wrap`. La emetto perché è l'idioma del kit,
//    ma è un hook di markup senza stile — come `box-advice` e
//    `square-control-check` già segnalati altrove.
// 4) L'IMMAGINE È CABLATA. Nessuna property per `src`, `srcset` o `alt`: emetto
//    gli asset del kit. Per un componente il cui unico contenuto è un'immagine,
//    è la mancanza più vistosa.
// 5) I DUE `<source>` FANNO ART DIRECTION, non solo densità: sotto 768px il kit
//    serve un ritaglio diverso (`pills-showcase-01b.jpg`), non lo stesso file
//    più piccolo. In Figma esiste un componente separato per il formato esteso
//    (`.atom/pills-showcase/image/estesa`), quindi la stessa cosa è modellata
//    in due modi — vedi il punto 1 di quel template.
export default {
  example: figma.code`
    <div class="showcase-wrap picture-wrap picture-wrap-left">
      <picture>
        <source media="(max-width: 767px)" srcset="${PUBLISHER}/pills-showcase-01b.jpg" type="image/jpeg">
        <source media="(min-width: 768px)" srcset="${PUBLISHER}/pills-showcase-01a.jpg" type="image/jpeg">
        <img loading="lazy" src="${PUBLISHER}/pills-showcase-01a.jpg" alt="">
      </picture>
    </div>
  `,
  id: 'atom-pill-showcase-image-verticale',
  metadata: {
    nestable: true,
    props: { focus: focusClass },
  },
}
