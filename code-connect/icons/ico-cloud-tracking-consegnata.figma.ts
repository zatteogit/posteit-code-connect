// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=16571-37985
// source=kit_posteit_current/pages/posteit-area/cerca/cerca-spedizioni.shtml
// component=ico-cloud-tracking-consegnata
import figma from 'figma'

// Illustrazione di uno stato di tracking, resa dal kit come <img> a dimensione
// naturale dentro una `col-sm-3` (`img-responsive m-auto`). Le cinque immagini
// della famiglia hanno la stessa forma e differiscono per file e per `alt` — che
// qui NON e' decorativo: e' l'unica cosa che nomina lo stato della spedizione.
//
// Non c'e' nessuna property: il componente Figma non ne dichiara e nel markup
// non c'e' niente di variabile.
export default {
  example: figma.code`<img loading="lazy" class="img-responsive m-auto" src="/assets-da/core/img/ico/ico-cloud-tracking-consegnata.png" srcset="/assets-da/core/img/ico/ico-cloud-tracking-consegnata@2x.png 2x" alt="Spedizione consegnata al destinatario">`,
  id: 'ico-cloud-tracking-consegnata',
  metadata: { nestable: true },
}
