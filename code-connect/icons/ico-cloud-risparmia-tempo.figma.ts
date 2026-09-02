// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=15877-373
// source=kit_posteit_current/includes-da/object/pills-light-wizard-05.html
// component=ico-cloud-risparmia-tempo
import figma from 'figma'

// L'illustrazione del media object dei wizard (`pills-light-wizard-04` e `-05`).
// Nel kit e' un <img class="media-object img-responsive"> dentro la `col-sm-3`
// del media, non un disegno da ricostruire.
export default {
  example: figma.code`<img loading="lazy" class="media-object img-responsive" src="/assets-da/core/img/ico/ico-cloud-risparmia-tempo.png" srcset="/assets-da/core/img/ico/ico-cloud-risparmia-tempo@2x.png 2x" alt="Risparmia tempo">`,
  id: 'ico-cloud-risparmia-tempo',
  metadata: { nestable: true },
}
