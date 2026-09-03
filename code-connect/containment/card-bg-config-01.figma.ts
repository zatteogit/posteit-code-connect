// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=18462-11274
// source=kit_posteit_current/includes-da/object/cards-bg-04.html
// component=card-bg-config-01
import figma from 'figma'

const instance = figma.selectedInstance

const heading = instance.getString('heading')

// Il paragrafo è un layer di testo NON esposto come property del componente
// (nessun riferimento `characters` verso una property TEXT): il suo nome
// layer coincide con il testo di default. Lo leggo per nome layer così il
// contenuto reale dell'istanza finisce nello snippet; se il layer non viene
// trovato resta il segnaposto del kit.
// Da segnalare lato Figma: il paragrafo dovrebbe essere una property TEXT
// come `heading`, altrimenti non è sovrascrivibile in modo pulito.
const paragraphLayer = instance.findText(
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
)
const paragraph =
  paragraphLayer && paragraphLayer.type === 'TEXT'
    ? paragraphLayer.textContent
    : 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.'

// ATTENZIONE — varianti breakpoint.
// Come per `Card/bg/default`, nel kit non esiste alcuna classe per
// breakpoint su `.panel-cards-bg`: la configurazione `bg-config-01` cambia
// solo via media query, sempre sullo stesso markup
// (_base-element.scss riga 1905 per lg, 6212 per xs, 6814 per sm, 7173 per md).
// Tutti e 4 i valori mappano quindi alla stessa stringa vuota — mappati
// TUTTI, così nessuno diventa `undefined` a runtime — e la property resta
// esposta in metadata.props.
const breakpoint = instance.getEnum('breakpoint', {
  lg: '',
  md: '',
  sm: '',
  xs: '',
})

// L'illustrazione: nel kit non è un nodo del DOM ma una `background-image`
// inline su `.cards-wrap.panel-wrap` (cards-bg-04.html riga 2), quindi non
// era comunque interpolabile come markup — serviva solo a esporne il nome
// in metadata.props.
// ⚠ `Image Type` NON C'È PIÙ come property dichiarata (dichiarate oggi:
// heading, breakpoint): leggerla darebbe sempre `undefined`. Tolta la
// lettura; l'URL segnaposto del kit resta cablato come prima.

// Gruppo bottoni del footer, riusato via id Code Connect (mai hardcoded).
// `button-group-default` emette già `<div class="btn-container clearfix">`,
// quindi qui serve solo il wrapper `.panel-footer`. Il `mt-2` che il kit
// mette sul btn-container (cards-bg-04.html riga 12) non è iniettabile da un
// template genitore nell'output del figlio.
const buttonGroup = instance.findConnectedInstance('button-group-default')
let buttonGroupCode
if (buttonGroup && buttonGroup.type === 'INSTANCE') {
  buttonGroupCode = buttonGroup.executeTemplate().example
}
const footer = buttonGroupCode
  ? figma.code`<div class="panel-footer">${buttonGroupCode}</div>`
  : ''

// `mode-ctaset` (_base-element.scss riga 1735) allinea il footer in fondo
// alla card: è presente in entrambi gli esempi `bg-config-01` del kit
// (cards-bg-03 e cards-bg-04), quindi fa parte dell'idioma di questa
// configurazione.
// NON riporto invece `cards-pattern cards-pattern-01` presenti in
// cards-bg-04.html: non hanno regole nel DLS core
// (assets-da/core/css/dls/) ma solo in assets-da/app/myposte/css/myp.scss,
// cioè sono classi applicative di MyPoste e non del design system.
export default {
  example: figma.code`
    <div class="panel panel-cards panel-cards-bg mode-ctaset bg-config-01">
      <div class="cards-wrap panel-wrap obj-wrap" style="background-image: url('/assets-da/app/myposte/img/bg-risparmio@2x.png');">
        <div class="panel-heading">
          <h2 class="h3 cards-text-heading">${heading}</h2>
        </div>
        <div class="panel-body">
          <div class="cards-content">
            <p>${paragraph}</p>
          </div>
        </div>
        ${footer}
      </div>
    </div>
  `,
  id: 'card-bg-config-01',
  metadata: {
    nestable: true,
    props: {
      breakpoint,
    },
  },
}
