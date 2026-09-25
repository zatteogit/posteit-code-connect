// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=21679-136252
// source=kit_posteit_current/pages/posteit-area/cerca/cerca-spedizioni.shtml
// component=content-search
import figma from 'figma'

const instance = figma.selectedInstance

// La fascia di ricerca in testa alle pagine di risultati. Nel kit è un
// `.content` con `display-pop` (cerca-spedizioni.shtml:62), che accende la
// tipografia `pop` del titolo: il carrier in Figma è il modo `lg` della
// collection Responsive, non una property.
// Lo slot `wrap` porta la riga con `abstract-search`, che emette campo e titolo.
const wrap = instance.getSlot('wrap')

export default {
  example: figma.code`
    <div class="content display-pop">
      <div class="content-wrap">
        <div class="container">${wrap}</div>
      </div>
    </div>
  `,
  id: 'content-search',
  metadata: {
    nestable: true,
  },
}
