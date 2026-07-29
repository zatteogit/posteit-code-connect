// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=9187-19182
// source=kit_posteit_current/includes-da/object/cards-detailed-bg-01.html
// component=Card/detailed/bg
import figma from 'figma'

const instance = figma.selectedInstance

const heading = instance.getString('heading')

// ATTENZIONE — varianti breakpoint.
// Come su `Card/detailed/bg-stretch`, il kit non ha classi per breakpoint: le
// misure di `.picture-wrap-left` e `.panel-wrap-right` cambiano solo dentro le
// media query (_base-element.scss 1827-1882 per lg, 6029-6080 per xs,
// 6770-6780 per sm) e il markup è identico in tutti e quattro. Tutti i valori
// sono mappati alla stessa stringa vuota e la property resta in metadata.props.
const breakpoint = instance.getEnum('breakpoint', {
  lg: '',
  md: '',
  sm: '',
  xs: '',
})

// REFUSO NEL NOME — CORRETTO (vedi DIVERGENZE punto 1). La property si
// chiamava `reccomended`; è stata rinominata `recommended` in Figma. Ha una
// controparte reale: `.panel-cards.panel-cards-recommended` (_base-element.scss
// 1810) aggiunge il bordo accento alla card, e nel kit è accompagnata dal tag
// "Consigliato da Poste" dentro l'<h3> (cards-detailed-recommended-01.html
// righe 1 e 6). Entrambi i valori del set sono mappati.
const recommendedClass = instance.getEnum('recommended', {
  no: '',
  yes: 'panel-cards-recommended',
})

// L'immagine è un figlio già mappato: mai markup hardcoded.
// Come su bg-stretch, il component set usa DUE componenti diversi —
// `.building-blocks/media/detailed/image/vertical` sulle varianti larghe e
// `.building-blocks/media/detailed/image/wide` su xs — mentre nel kit c'è un
// solo `<picture>` con due `<source>` responsive (cards-detailed-bg-01.html
// righe 3-7). Provo prima il verticale e ricado sul wide, così ogni variante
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
// all'atomo media: se l'immagine manca, il blocco sparisce del tutto.
const pictureBlock = mediaCode
  ? figma.code`<div class="picture-wrap cards-wrap picture-wrap-left">${mediaCode}</div>`
  : ''

// Il tag "Consigliato da Poste" è l'istanza di `.atom/tag`, già mappata: la
// riuso invece di riscrivere `<span class="tag fs-extrasmall">`. Compare solo
// quando `recommended=yes` (cards-detailed-recommended-01.html riga 6).
const tag = instance.findConnectedInstance('atom-tag')
let tagCode
if (recommendedClass && tag && tag.type === 'INSTANCE') {
  tagCode = tag.executeTemplate().example
}
const headingTag = tagCode ? figma.code`&nbsp;${tagCode}` : ''

// Il blocco vantaggi (`.advantage-detail` con la `ul.list-check`) e il blocco
// prezzo (`.advantage-detail-spec`) sono ENTRAMBI istanze di
// `.building-blocks/advantage`, che ha già un template: le risolvo per id e le
// tengo separate. `executeTemplate()` restituisce `ResultSection[]`, quindi le
// sezioni vanno solo interpolate e mai concatenate con `+` o `.join()`.
const advantages = instance.findConnectedInstances(
  (node) => node.codeConnectId() === 'building-blocks-advantage',
)

const firstAdvantage = advantages[0]
let advantageListCode
if (firstAdvantage && firstAdvantage.type === 'INSTANCE') {
  advantageListCode = firstAdvantage.executeTemplate().example
}

const secondAdvantage = advantages[1]
let advantageSpecCode
if (secondAdvantage && secondAdvantage.type === 'INSTANCE') {
  advantageSpecCode = secondAdvantage.executeTemplate().example
}

const advantageListBlock = advantageListCode
  ? figma.code`<div class="col-xs-12 col-sm-7 col-sm-push-5 col-md-4 col-md-push-4 col-lg-5 col-lg-push-3">${advantageListCode}</div>`
  : ''

const advantageSpecBlock = advantageSpecCode
  ? figma.code`<div class="clearfix visible-sm"></div><div class="col-xs-6 col-sm-3 col-sm-push-5 col-md-4 col-md-push-4 col-lg-4 col-lg-push-3">${advantageSpecCode}</div>`
  : ''

// Gruppo bottoni riusato via id Code Connect. `button-group-default` emette già
// il proprio `<div class="btn-container clearfix">`: il `mt-2` che il kit
// aggiunge a quel contenitore (riga 46) non è iniettabile dal genitore
// nell'output del figlio.
const buttonGroup = instance.findConnectedInstance('button-group-default')
let buttonGroupCode
if (buttonGroup && buttonGroup.type === 'INSTANCE') {
  buttonGroupCode = buttonGroup.executeTemplate().example
}
const ctaBlock = buttonGroupCode
  ? figma.code`<div class="clearfix visible-md"></div><div class="col-xs-6 col-sm-4 col-sm-push-5 col-md-8 col-md-push-4 col-lg-9 col-lg-push-3">${buttonGroupCode}</div>`
  : ''

// `mode-img-top` porta l'immagine sopra al testo sotto i 768px (_utilities.scss
// 2933) — cioè la variante `breakpoint=xs`. Non è pilotata da property: è
// intrinseca a questa card, quindi costante. A differenza di `bg-stretch` qui
// NON c'è `mode-stretch`, e la colonna immagine resta a 298px.
const rootClasses = [
  'panel',
  'panel-cards',
  'panel-cards-detailed-bg',
  'mode-img-top',
  recommendedClass,
]
  .filter(Boolean)
  .join(' ')

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) REFUSO NEL NOME — CORRETTO. La property si chiamava `reccomended`; è
//    stata rinominata `recommended` in Figma (la classe CSS è
//    `panel-cards-recommended`, con due `m`).
// 2) `recommended=yes` è modellato in Figma con il SOLO tag nel titolo, ma nel
//    kit la card "consigliata" porta ANCHE `panel-cards-recommended` sulla root
//    (cards-detailed-recommended-01.html riga 1), che è ciò che disegna il bordo
//    accento. Le emetto entrambe. Attenzione però: quell'include del kit è una
//    `panel-cards-detailed` SENZA immagine di sfondo, quindi la combinazione
//    "detailed-bg + recommended" non ha un riscontro diretto nel kit ed è
//    ricostruita per composizione — da validare col team.
// 3) `list/container` compare fra i figli in Figma ma è un componente di una
//    LIBRERIA ESTERNA a questo file: non ha (e non può avere qui) un Code
//    Connect, quindi non è risolvibile. Nel kit la lista dei vantaggi è la
//    `ul.list-check.list-spaced` già emessa da `.building-blocks/advantage`:
//    l'istanza esterna è quindi ridondante e andrebbe rimossa da Figma, oppure
//    sostituita con `List/Default` di questo file.
// 4) Le classi di griglia `col-sm-push-*` / `col-md-push-*` non hanno nessuna
//    property in Figma (dove le colonne sono auto-layout): le emetto come nel
//    kit, ma restano un contratto implicito. Sono anche l'unico motivo per cui
//    l'immagine, pur essendo prima nel DOM, appare a destra nei breakpoint larghi.
export default {
  example: figma.code`
    <div class="${rootClasses}">
      ${pictureBlock}
      <div class="panel-wrap cards-wrap panel-wrap-right">
        <div class="panel-body">
          <div class="row">
            <div class="col-xs-12 col-sm-7 col-sm-push-5 col-md-4 col-md-push-4 col-lg-5 col-lg-push-3">
              <h3 class="h2 cards-text-heading">${heading}${headingTag}</h3>
            </div>
          </div>
          <div class="cards-content">
            <div class="row">
              ${advantageListBlock}
              ${advantageSpecBlock}
              ${ctaBlock}
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  id: 'card-detailed-bg',
  metadata: {
    nestable: true,
    props: { breakpoint, recommended: recommendedClass },
  },
}
