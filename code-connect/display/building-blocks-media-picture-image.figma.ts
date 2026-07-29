// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=8820-26685
// source=kit_posteit_current/includes-da/object/cards-picture-00.html
// component=.building-blocks/media/picture/image
import figma from 'figma'

const instance = figma.selectedInstance

// `formato` (estesa / verticale / orizzontale) descrive la proporzione
// dell'immagine, ma nel kit `.picture-wrap picture` (_base-element.scss
// righe 1921-1938) non ha classi modificatrici a livello del building-block
// "picture/image": è sempre `<picture><img class=""></picture>`. Le uniche
// varianti di layout osservate (`mode-center`, `mode-lg/md/sm/xs-stretch`,
// righe 1674-1682 e 6127-6191) sono classi sul contenitore `.panel-cards-picture`
// della card genitore, non su questo atomo — e non corrispondono comunque
// 1:1 ai tre valori "estesa/verticale/orizzontale". Nessuna classe viene
// quindi emessa qui: la property resta priva di controparte nel codice
// (da segnalare come fix lato Figma).
const formatoClass = instance.getEnum('formato', {
  estesa: '',
  verticale: '',
  orizzontale: '',
})

export default {
  example: figma.code`
    <picture>
      <img loading="lazy" src="/assets-da/publisher/img/prodotto/postepay/cards-picture-01.jpg" class="${formatoClass}" alt="Lorem ipsum">
    </picture>
  `,
  id: 'building-blocks-media-picture-image',
  metadata: {
    nestable: true,
    props: { formato: formatoClass },
  },
}
