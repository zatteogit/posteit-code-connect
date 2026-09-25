// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=8820-28885
// source=kit_posteit_current/includes-da/object/cards-picture-stretch-mosaic-01.html
// component=card-picture_mosaic_stretch
import figma from 'figma'

const instance = figma.selectedInstance

const heading = instance.getString('heading')
const paragraph = instance.getString('p')

// ATTENZIONE — varianti breakpoint.
// Qui il breakpoint SEMBRA avere una controparte — `mode-lg-stretch
// mode-md-stretch` (cards-picture-stretch-mosaic-01.html riga 1) sono classi per
// breakpoint — ma non è pilotato dalla variante: sono DUE classi presenti
// insieme e costanti, che affiancano immagine e testo sopra i 992px e li
// impilano sotto (_base-element.scss 1674-1682 e 6127-6191). La variante Figma
// descrive quale dei due stati stai guardando, non una scelta d'autore: tutti i
// valori mappano quindi a stringa vuota — mappati TUTTI, così nessuno resta
// `undefined` — e la property resta esposta in metadata.props.
// 25/09 (RESIDUI §121): le varianti che differivano solo per la larghezza sono state fuse.
const breakpoint = instance.getEnum('breakpoint', {
  lg: '',
  md: '',
  'xs-sm': '',
})

// L'immagine in Figma è un'istanza di `.card-picture/image`, che appartiene
// a una LIBRERIA ESTERNA a questo file e quindi non ha (e non può avere qui) un
// Code Connect — vedi DIVERGENZE punto 1. Provo comunque a risolvere l'atomo
// interno equivalente, così il template funziona già oggi sulle istanze
// corrette e continuerà a funzionare quando il componente sarà sostituito.
const media = instance.findConnectedInstance('building-blocks-media-picture-image')
let mediaCode
if (media && media.type === 'INSTANCE') {
  mediaCode = media.executeTemplate().example
}

// Se l'immagine non è risolvibile emetto il `<picture>` del kit con i due
// `<source media>` del mosaico: senza, la card perderebbe metà del proprio
// markup e la variante stretch non avrebbe senso.
const picture =
  mediaCode ||
  figma.code`<picture>
          <source media="(max-width: 991px)" srcset="/assets-da/publisher/img/prodotto/generic/cards-picture-01b.jpg" type="image/jpeg">
          <source media="(min-width: 992px)" srcset="/assets-da/publisher/img/prodotto/generic/cards-picture-01a.jpg" type="image/jpeg">
          <img loading="lazy" src="/assets-da/publisher/img/prodotto/generic/cards-picture-01a.jpg" class="" alt="">
        </picture>`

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
// 1) L'IMMAGINE USA UN COMPONENTE ESTERNO. Qui è `.card-picture/image`
//    (libreria esterna, senza Code Connect), mentre la card mosaico gemella
//    usa `building-block/media/picture/image` di questo file, che un template
//    ce l'ha. Due componenti diversi per lo stesso `<picture>`: vanno unificati
//    sul componente interno, altrimenti questo template deve continuare a
//    cablare il markup di riserva.
// 2) `picture-wrap-left` / `panel-wrap-right` (righe 2 e 12) fissano l'immagine a
//    SINISTRA e il testo a destra. Non c'è nessuna property per invertirli,
//    benché il DLS abbia le classi speculari: servirebbe una variante
//    `img-position`.
// 3) `line-clamp line-clamp-2 line-clamp-sm-3 line-clamp-xs-3` (riga 20) tronca
//    il paragrafo a un numero di righe che CAMBIA per breakpoint. Non ha
//    property in Figma: la emetto perché senza, le card in riga si disallineano,
//    ma i valori andrebbero esposti.
// 4) Come sulla mosaic non stretch, l'`aria-label` della CTA nel kit ripete il
//    titolo della card (riga 32): attraversa due componenti e non è modellato in
//    nessuno dei due, va aggiunto in integrazione.
export default {
  example: figma.code`
    <div class="panel panel-cards panel-cards-picture mode-lg-stretch mode-md-stretch">
      <div class="cards-wrap picture-wrap picture-wrap-left">
        ${picture}
      </div>
      <div class="cards-wrap mosaic-wrap panel-wrap panel-wrap-right">
        <div class="panel-heading">
          <h3 class="cards-text-heading">${heading}</h3>
        </div>
        <div class="panel-body">
          <div class="row">
            <div class="col-xs-12">
              <div class="cards-content">
                <p class="line-clamp line-clamp-2 line-clamp-sm-3 line-clamp-xs-3">${paragraph}</p>
              </div>
            </div>
          </div>
        </div>
        ${footer}
      </div>
    </div>
  `,
  id: 'pattern-card-picture-mosaic-stretch',
  metadata: {
    nestable: true,
    props: { breakpoint },
  },
}
