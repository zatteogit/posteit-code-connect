// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=17464-46
// source=kit_posteit_current/pages/posteit-area/form-generic/vol-01.shtml
// component=cart-promo
//
// ⚠ E' il SEGNAPOSTO DEL KIT, non un asset mancante: `cart-promo@2x.png` e' un PNG
// 320x320 che contiene un disco pieno `#D8D8D8` su fondo trasparente, senza artwork.
// Reso 100x100 a xs·sm e 160x160 da md (`.cart-promoimg`). Riprodurlo e' fedelta';
// sostituirlo con un'illustrazione sarebbe inventare contenuto che il kit non ha.
// Unica occorrenza in tutto il kit (`vol-01.shtml:97`).
import figma from 'figma'

export default {
  example: figma.code`<img class="cart-promoimg" alt="Promo lorem ipsum" src="/assets-da/app/generic/img/cart-promo.png" srcset="/assets-da/app/generic/img/cart-promo@2x.png 2x"/>`,
  id: 'cart-promo',
  metadata: { nestable: true },
}
