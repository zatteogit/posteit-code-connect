// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=8775-197797
// source=kit_posteit_current/includes-da/object/pills-light-showcase-left.html
// component=.atom/pills-showcase/image/estesa
import figma from 'figma'

// L'immagine dello showcase nel formato esteso, cioè il ritaglio orizzontale
// che il kit serve sotto 768px (743x285, contro il 310x650 verticale).
//
// NEL KIT NON È UN ELEMENTO SEPARATO. È il primo `<source media="(max-width:
// 767px)">` dello STESSO `<picture>` che contiene anche il formato verticale
// (pills-light-showcase-left.html righe 3-5): la scelta la fa il browser, non
// l'autore. Emetto quindi lo stesso `<picture>` completo — che è l'unica cosa
// che esiste nel DOM — e segnalo che i due componenti Figma sono due viste
// dello stesso markup, non due elementi.
//
// Il componente non ha nessuna property, coerentemente col fatto che non c'è
// nulla da configurare.
//
// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) È LO STESSO ELEMENTO DI `.atom/pill-showcase/image/verticale`. Nel kit
//    esiste un solo `<picture>` con due `<source>`: l'art direction è fatta dal
//    browser tramite media query, non scegliendo un componente diverso. Due
//    componenti Figma per un solo elemento HTML. Vanno unificati in uno, con al
//    massimo una VARIANT che documenti i due ritagli — oppure, meglio, con la
//    coppia di asset come property.
// 2) I NOMI SONO INCOERENTI FRA LORO: `.atom/pill-showcase/…` al singolare e
//    `.atom/pills-showcase/…` al plurale, per due componenti che dovrebbero
//    essere fratelli. Da uniformare — e il contenitore si chiama `pill-showcase`,
//    quindi il singolare è la forma da tenere.
// 3) L'IMMAGINE È CABLATA. Nessuna property per `src`, `srcset` o `alt`.
// 4) `.showcase-wrap` non ha nessuna regola CSS nel DLS — vedi il punto 3 di
//    atom-pill-showcase-image-verticale.figma.ts.
const PUBLISHER = '/assets-da/publisher/img/prodotto/generic'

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
  id: 'atom-pills-showcase-image-estesa',
  metadata: { nestable: true },
}
