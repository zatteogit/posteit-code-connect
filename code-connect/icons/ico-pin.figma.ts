// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=23304-162613
// source=kit_posteit_current/includes-da/object/pills-light-genericform-summary.html
// component=ico-pin
import figma from 'figma'

// Il pin giallo senza logo del riquadro azzurro del riepilogo (box-summary,
// famiglia rack-cyan). Non è il gemello di `ico-pin-pt` / `ico-pin-locker`, che
// sono `<img>` in linea: qui il kit NON lo mette come elemento, lo dipinge come
// SFONDO del `.box-wrap` (pills-light-genericform-summary.html riga 190), quindi
// la forma fedele è l'attributo `style` sul contenitore, non un `<img>`.
// Il kit usa la sola `@2x`: non c'è `srcset`, e la scatola la decide il CSS.
export default {
  example: figma.code`<div class="box-wrap" style="background-image: url(/assets-da/core/img/ico/ico-pin@2x.png);"></div>`,
  id: 'ico-pin',
  metadata: { nestable: true },
}
