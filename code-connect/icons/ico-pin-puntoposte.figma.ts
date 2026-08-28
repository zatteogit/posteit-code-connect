// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=16881-108416
// source=kit_posteit_current/pages/posteit-area/cerca/cerca-mappa.shtml
// component=ico-pin-puntoposte
import figma from 'figma'

// Il pin della legenda della mappa (`cerca-mappa`, `cerca-risultati-luoghi`):
// nel kit e' un <img> a dimensione naturale dentro un `<li class="me-4 text-note">`
// della legenda, seguito dall'etichetta testuale.
//
// ⚠ I TRE PIN SONO TRE ASSET DIVERSI, e per mesi in Figma ce n'era UNO SOLO,
// chiamato «ico-pin» al singolare: il segnaposto cancellava proprio
// l'informazione che quel blocco esiste per dare. `ico-pin-locker` compare tre
// volte nella legenda, gli altri due una volta ciascuno.
export default {
  example: figma.code`<img class="me-2" alt="Lorem Punto Poste" src="/assets-da/core/img/ico/ico-pin-puntoposte.png" srcset="/assets-da/core/img/ico/ico-pin-puntoposte@2x.png 2x">`,
  id: 'ico-pin-puntoposte',
  metadata: { nestable: true },
}
