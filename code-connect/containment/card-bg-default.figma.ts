// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=8775-191216
// source=kit_posteit_current/includes-da/object/cards-bg-00.html
// component=card-bg-default
import figma from 'figma'

const instance = figma.selectedInstance

const heading = instance.getString('heading')

// `has-p` NON è legata (nessun riferimento "visible"/"characters") ad alcun
// layer del componente Figma: nel component set non esiste né un layer di
// paragrafo né una property TEXT per il suo contenuto. Nel kit il paragrafo
// esiste ed è un semplice `<p>` dentro `.cards-content` (cards-bg-01.html
// riga 10). Emetto quindi il markup corretto con testo segnaposto e segnalo
// la property "orfana" lato Figma.
const hasP = instance.getBoolean('has-p')

// ⚠ `has-cta` NON C'È PIÙ come property dichiarata (dichiarate oggi: heading,
// has-p, Image Type, Flush Image Type, breakpoint, img-position): leggerla
// darebbe sempre `undefined`, cioè il footer non sarebbe mai emesso — che è
// comunque il caso reale: i due soli consumatori di questo `bg-config-default`
// non-stretch (cards-bg-00.html e cards-bg-02.html) NON hanno mai un
// `.panel-footer`. Tolti la lettura, il blocco footer e il gruppo bottoni
// che lo alimentava — nessuna pagina di produzione ne ha bisogno.

// ATTENZIONE — varianti breakpoint.
// Nel kit `.panel-cards-bg` NON ha classi per breakpoint: tutto il
// comportamento responsive è media query CSS sullo STESSO markup
// (_base-element.scss righe 1888-1922 per lg, 6196-6218 per xs,
// 6810-6820 per sm, 7164-7186 per md — i quattro @media corrispondono
// esattamente a xs/sm/md/lg documentati alle righe 9-12 dello stesso file).
// I valori `lg-col-8` / `md-col-8` non sono nemmeno classi del componente:
// descrivono la card renderizzata dentro una colonna Bootstrap più stretta,
// e quel `col-*` sta nella PAGINA, non nell'include della card
// (ui-elements-cards.shtml riga 1003: `<div class="col-sm-12 col-md-8">`
// avvolge `<!--#include .../cards-bg-00.html -->`). Il wrapper di griglia è
// quindi responsabilità del contesto d'uso, non di questo template.
// Tutti e 6 i valori mappano perciò alla stessa stringa vuota: nessun valore
// resta `undefined`, ma la property è esposta in metadata.props perché
// l'informazione di layout non vada persa.
const breakpoint = instance.getEnum('breakpoint', {
  lg: '',
  'lg-col-8': '',
  md: '',
  'md-col-8': '',
  sm: '',
  xs: '',
})

// `img-position` ha invece una controparte reale nel CSS:
// `.panel-cards-bg.bg-config-default.mode-flush .panel-wrap`
// (_base-element.scss riga 1895 e 6202/6208) porta l'illustrazione a filo
// dell'angolo in basso a destra (`background-position: bottom right`).
// Usato nel kit da cards-bg-02.html.
const imgPositionClass = instance.getEnum('img-position', {
  default: '',
  flush: 'mode-flush',
})

// Le due INSTANCE_SWAP scelgono l'illustrazione (`Hero/*` per default,
// `placeholder-flush` per flush). Nel kit l'illustrazione NON è un elemento
// del DOM ma una `background-image` inline su `.cards-wrap.panel-wrap`
// (cards-bg-00.html riga 2): non è quindi interpolabile come markup.
// Ne leggo solo il nome, per esporlo in metadata.props come indicazione
// dell'asset da referenziare, ed emetto l'URL segnaposto del kit.
const heroImage = instance.getInstanceSwap('Image Type')
const heroImageName = heroImage && heroImage.type === 'INSTANCE' ? heroImage.name : ''
const flushImage = instance.getInstanceSwap('Flush Image Type')
const flushImageName = flushImage && flushImage.type === 'INSTANCE' ? flushImage.name : ''

const backgroundUrl =
  imgPositionClass === 'mode-flush'
    ? '/assets-da/core/img/ico/ico-flush-ufficio-postale@2x.png'
    : '/assets-da/core/img/ico/ico-cloud-ufficio-postale@2x.png'

// Il corpo della card contiene due istanze `building-block/link/base/base` (le due voci della
// `ul.list-arrow`). Le risolvo per id Code Connect invece che per nome layer
// — condividono lo stesso nome, quindi `findConnectedInstance` restituirebbe
// sempre la prima — e le tengo in due variabili separate: le sezioni
// restituite da `executeTemplate()` sono `ResultSection[]` e non vanno mai
// concatenate con `+` o `.join()`.
// DIVERGENZA: in Figma queste voci sono istanze di `building-block/link/base/base`, il cui
// Code Connect emette `<a class="btn btn-xs btn-default btn-link ...">`;
// nel kit le voci di `list-arrow` sono invece semplici
// `<a class="text-decoration-none">` (cards-bg-00.html righe 10-11).
// Riuso comunque il figlio mappato — mai markup hardcoded — e segnalo lo
// scarto: o Figma usa il componente sbagliato, o al kit manca una variante.
const linkInstances = instance.findConnectedInstances(
  (node) => node.codeConnectId() === 'link-default',
)

const firstLink = linkInstances[0]
let firstLinkCode
if (firstLink && firstLink.type === 'INSTANCE') {
  firstLinkCode = firstLink.executeTemplate().example
}

const secondLink = linkInstances[1]
let secondLinkCode
if (secondLink && secondLink.type === 'INSTANCE') {
  secondLinkCode = secondLink.executeTemplate().example
}

const firstItem = firstLinkCode ? figma.code`<li>${firstLinkCode}</li>` : ''
const secondItem = secondLinkCode ? figma.code`<li>${secondLinkCode}</li>` : ''

const paragraph = hasP
  ? figma.code`<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>`
  : ''

// `obj-wrap` non ha regole nel DLS (nessuna occorrenza in assets-da/core/css/dls):
// è un hook usato dal JS/CMS. Lo mantengo perché è l'idioma di casa —
// presente su cards-bg-00/01/02/04 — ma non produce stile.
const rootClasses = ['panel', 'panel-cards', 'panel-cards-bg', 'bg-config-default', imgPositionClass]
  .filter(Boolean)
  .join(' ')

export default {
  example: figma.code`
    <div class="${rootClasses}">
      <div class="cards-wrap panel-wrap obj-wrap" style="background-image: url('${backgroundUrl}');">
        <div class="panel-heading">
          <h2 class="h3 cards-text-heading">${heading}</h2>
        </div>
        <div class="panel-body">
          <div class="row">
            <div class="col-xs-12 col-sm-9">
              <div class="cards-content">
                ${paragraph}
                <ul class="list-arrow list-arrow-large fw-semibold">
                  ${firstItem}
                  ${secondItem}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  id: 'card-bg-default',
  metadata: {
    nestable: true,
    props: {
      breakpoint,
      imgPosition: imgPositionClass,
      hasP,
      imageType: heroImageName,
      flushImageType: flushImageName,
    },
  },
}
