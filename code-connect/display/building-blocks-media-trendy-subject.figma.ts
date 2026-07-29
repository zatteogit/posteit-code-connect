// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=8847-24224
// source=kit_posteit_current/includes-da/object/cards-trendy-01.html
// component=.building-blocks/media/trendy/subject
import figma from 'figma'

// Componente senza property in Figma.
// Nel kit è il "soggetto" in primo piano della card trendy: `<picture><img></picture>`
// dentro `.cards-wrap.picture-wrap` (_base-element.scss righe 2093-2110), che
// CSS posiziona in assoluto in basso a destra rispetto al background della card
// (`position:absolute; bottom:0; right:0`).
export default {
  example: figma.code`
    <div class="cards-wrap picture-wrap">
      <picture>
        <img loading="lazy" src="/assets-da/publisher/img/prodotto/postepay/cards-trendy-01.png" class="" alt="Lorem ipsum">
      </picture>
    </div>
  `,
  id: 'building-blocks-media-trendy-subject',
  metadata: { nestable: true },
}
