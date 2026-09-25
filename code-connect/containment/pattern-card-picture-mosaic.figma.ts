// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=417-4370
// source=kit_posteit_current/includes-da/object/cards-picture-mosaic-01.html
// component=card-picture_mosaic
import figma from 'figma'

const instance = figma.selectedInstance

const heading = instance.getString('heading')
const paragraph = instance.getString('p')

// ATTENZIONE — varianti breakpoint.
// `.panel-cards-picture` in versione mosaico non ha classi per breakpoint: il
// responsive è nelle media query di `.mosaic-picture-wrap` / `.mosaic-wrap`
// (_base-element.scss 1921-1938 e i blocchi 6127-6191) e, per l'immagine, nei
// due `<source media>` del `<picture>` (righe 4-9), che è art direction fatta
// dal browser. Il markup è lo stesso nei quattro breakpoint, quindi tutti i
// valori mappano a stringa vuota — mappati TUTTI, così nessuno resta `undefined`.
// 25/09 (RESIDUI §121): le varianti che differivano solo per la larghezza sono state fuse.
const breakpoint = instance.getEnum('breakpoint', {
  lg: '',
  md: '',
  'xs-sm': '',
})

// L'immagine è un figlio già mappato (`building-block/media/picture/image`):
// mai markup hardcoded. Il wrapper `.cards-wrap.mosaic-picture-wrap.picture-wrap`
// appartiene alla card, non all'atomo: se l'immagine manca, sparisce il blocco.
const media = instance.findConnectedInstance('building-blocks-media-picture-image')
let mediaCode
if (media && media.type === 'INSTANCE') {
  mediaCode = media.executeTemplate().example
}
const pictureBlock = mediaCode
  ? figma.code`<div class="cards-wrap mosaic-picture-wrap picture-wrap">${mediaCode}</div>`
  : ''

// Gruppo bottoni riusato via id Code Connect: `button-group-default` emette già
// il proprio `<div class="btn-container clearfix">`.
const buttonGroup = instance.findConnectedInstance('button-group-default')
let buttonGroupCode
if (buttonGroup && buttonGroup.type === 'INSTANCE') {
  buttonGroupCode = buttonGroup.executeTemplate().example
}
const footer = buttonGroupCode
  ? figma.code`<div class="panel-footer"><div class="row"><div class="col-xs-12">${buttonGroupCode}</div></div></div>`
  : ''

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) `line-clamp line-clamp-3` sul paragrafo (cards-picture-mosaic-01.html riga
//    23) TRONCA il testo a un numero fisso di righe: è la classe che tiene
//    allineate le card in una griglia. Non ha nessuna property in Figma, dove il
//    testo è semplicemente più corto. La emetto perché senza di essa le card in
//    riga si disallineano, ma il numero di righe (3 qui, `line-clamp-2
//    line-clamp-sm-3 line-clamp-xs-3` sulla variante stretch) andrebbe esposto
//    come property.
// 2) L'`aria-label` della CTA nel kit ripete il titolo della card ("Consulta
//    l'offerta di Poste Delivery Standard", riga 34) per renderla distinguibile
//    in una griglia di card identiche. Quel testo attraversa DUE componenti — il
//    titolo sta qui, l'attributo dentro `button-group` — e nessuno dei
//    due lo modella: va aggiunto in integrazione.
// 3) `building-block/media/picture/image` emette un `<picture>` con un solo
//    `<img>`, mentre il mosaico nel kit usa DUE `<source media>` con ritagli
//    diversi sopra e sotto i 992px (righe 4-9): è proprio il crop a fare il
//    "mosaico". La property `formato` dell'atomo (estesa/verticale/orizzontale)
//    non copre questo caso — vedi le note in
//    building-blocks-media-picture-image.figma.ts.
export default {
  example: figma.code`
    <div class="panel panel-cards panel-cards-picture">
      ${pictureBlock}
      <div class="cards-wrap mosaic-wrap panel-wrap">
        <div class="panel-heading">
          <h3 class="cards-text-heading">${heading}</h3>
        </div>
        <div class="panel-body">
          <div class="row">
            <div class="col-xs-12">
              <div class="cards-content">
                <p class="line-clamp line-clamp-3">${paragraph}</p>
              </div>
            </div>
          </div>
        </div>
        ${footer}
      </div>
    </div>
  `,
  id: 'pattern-card-picture-mosaic',
  metadata: {
    nestable: true,
    props: { breakpoint },
  },
}
