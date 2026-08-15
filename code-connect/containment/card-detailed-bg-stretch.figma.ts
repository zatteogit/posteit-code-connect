// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=8752-19308
// source=kit_posteit_current/includes-da/object/cards-detailed-bg-stretched-01.html
// component=Card/detailed/bg-stretch
import figma from 'figma'

const instance = figma.selectedInstance

const heading = instance.getString('heading')
const paragraph = instance.getString('p')

// ATTENZIONE — varianti breakpoint.
// Su `.panel-cards-detailed-bg` il kit non ha classi per breakpoint: le
// misure di `.picture-wrap-left` e `.panel-wrap-right` cambiano solo dentro
// le media query (_base-element.scss righe 1827-1882 per lg, 6029-6080 per
// xs, 6770-6780 per sm). Il markup — inclusa la posizione dell'immagine, che
// su xs va sopra al testo per effetto di `mode-img-top`
// (_utilities.scss riga 2933) — è lo stesso in tutti i breakpoint.
// Tutti i valori mappano quindi alla stessa stringa vuota (mappati TUTTI:
// nessuno resta `undefined`) e la property è esposta in metadata.props.
// ⚠ IL TAGLIO, NON L'ETICHETTA: il set è stato collassato a `xs | sm` (giro
// del 06/08 sugli assi responsive). Con la cascata Bootstrap `sm` vale
// sm-md-lg: `md` e `lg` erano chiavi morte, nessuna istanza le risolve.
const breakpoint = instance.getEnum('breakpoint', {
  sm: '',
  xs: '',
})

// L'immagine è un figlio già mappato: mai markup hardcoded.
// DIVERGENZA Figma/codice: il component set usa DUE componenti diversi —
// `.building-blocks/media/detailed/image/vertical` sulle varianti lg/md/sm e
// `.building-blocks/media/detailed/image/wide` sulla sola variante xs —
// mentre nel kit c'è un solo `<picture>` con due `<source>` responsive
// (`(max-width: 767px)` e `(min-width: 768px)`, cards-detailed-bg-stretched-01.html
// righe 3-7): l'art direction è fatta dal browser, non da due componenti.
// Provo quindi prima il verticale e ricado sul wide, così ogni variante
// produce lo stesso `<picture>` corretto.
const mediaVertical = instance.findConnectedInstance(
  'building-blocks-media-detailed-image-vertical',
)
let mediaCode
if (mediaVertical && mediaVertical.type === 'INSTANCE') {
  mediaCode = mediaVertical.executeTemplate().example
} else {
  const mediaWide = instance.findConnectedInstance('building-blocks-media-detailed-image-wide')
  if (mediaWide && mediaWide.type === 'INSTANCE') {
    mediaCode = mediaWide.executeTemplate().example
  }
}

// `.picture-wrap.cards-wrap.picture-wrap-left` appartiene alla card, non
// all'atomo media. Se l'immagine manca il blocco sparisce del tutto, come
// in cards-detailed-bg-stretched-02.html (card senza immagine).
const pictureBlock = mediaCode
  ? figma.code`<div class="picture-wrap cards-wrap picture-wrap-left">${mediaCode}</div>`
  : ''

// Gruppo bottoni riusato via id Code Connect. `button-group-default` emette
// già il proprio `<div class="btn-container clearfix">`: il `mt-2` che il kit
// aggiunge a quel contenitore (riga 26) non è iniettabile dal genitore
// nell'output del figlio.
const buttonGroup = instance.findConnectedInstance('button-group-default')
let buttonGroupCode
if (buttonGroup && buttonGroup.type === 'INSTANCE') {
  buttonGroupCode = buttonGroup.executeTemplate().example
}
const ctaBlock = buttonGroupCode
  ? figma.code`<div class="col-xs-12">${buttonGroupCode}</div>`
  : ''

// `mode-img-top` + `mode-stretch` sono le due classi che caratterizzano
// questa card nel kit: `mode-stretch` riduce la colonna immagine da 298px a
// 200px (_base-element.scss righe 1839 e 1871), `mode-img-top` porta
// l'immagine sopra al testo sotto i 768px (_utilities.scss riga 2933) —
// cioè esattamente la variante `breakpoint=xs` del componente Figma.
// Nessuna delle due è pilotata da una property: sono intrinseche al
// componente "bg-stretch", quindi costanti nel template.
export default {
  example: figma.code`
    <div class="panel panel-cards panel-cards-detailed-bg mode-img-top mode-stretch">
      ${pictureBlock}
      <div class="panel-wrap cards-wrap panel-wrap-right">
        <div class="panel-body">
          <div class="row">
            <div class="col-xs-12">
              <h3 class="h2 cards-text-heading">${heading}</h3>
            </div>
          </div>
          <div class="cards-content">
            <div class="row">
              <div class="col-xs-12">
                <div class="box-editable-area">${paragraph}</div>
              </div>
              ${ctaBlock}
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  id: 'card-detailed-bg-stretch',
  metadata: {
    nestable: true,
    props: { breakpoint },
  },
}
