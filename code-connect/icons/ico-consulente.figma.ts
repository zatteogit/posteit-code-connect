// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=17501-46
// source=kit_posteit_current/includes-da/object/cards-default-appuntamento-consulente.html
// component=ico-consulente
//
// ⚠ La scatola e' 51x51, non 102x102: il PNG @2x e' 102 di lato e un `<img>` senza
// `width` prende la dimensione naturale del file **1x**. La misura del kit e' 51x51
// a tutte e quattro le bande (`appuntamenti-home`).
import figma from 'figma'

export default {
  example: figma.code`<img loading="lazy" alt="Consulente" src="/assets-da/core/img/ico/ico-consulente.png" srcset="/assets-da/core/img/ico/ico-consulente@2x.png 2x">`,
  id: 'ico-consulente',
  metadata: { nestable: true },
}
