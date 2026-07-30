// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=8750-12966
// source=kit_posteit_current/includes-da/object/cards-detailed-bg-02.html
// component=.building-blocks/media/detailed/image/wide
import figma from 'figma'

// Componente senza property in Figma.
// Nel kit non esiste un markup/classe distinti per un formato "wide" del
// building-block media della card `detailed`: `.panel-cards-detailed-bg`
// usa sempre lo stesso `<picture>` con due `<source>` responsive dentro
// `.picture-wrap.picture-wrap-left` (_base-element.scss righe 1827-1856);
// l'orientamento orizzontale è determinato solo dall'asset immagine
// utilizzato, non da un modificatore CSS. Riproduco quindi lo stesso
// markup del variant "vertical" (building-blocks-media-detailed-image-vertical.figma.ts).
export default {
  example: figma.code`
    <picture>
      <source media="(max-width: 767px)" srcset="/assets-da/publisher/img/prodotto/bancoposta/cards-detailed-bg-01b.jpg" type="image/jpeg">
      <source media="(min-width: 768px)" srcset="/assets-da/publisher/img/prodotto/bancoposta/cards-detailed-bg-01a.jpg" type="image/jpeg">
      <img loading="lazy" src="/assets-da/publisher/img/prodotto/bancoposta/cards-detailed-bg-01a.jpg" class="" alt="Lorem ipsum">
    </picture>
  `,
  id: 'building-blocks-media-detailed-image-wide',
  metadata: { nestable: true },
}
