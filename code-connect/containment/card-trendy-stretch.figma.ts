// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=18462-11633
// source=kit_posteit_current/includes-da/object/cards-trendy-02.html
// component=card-trendy-stretch
import figma from 'figma'

const instance = figma.selectedInstance

const heading = instance.getString('heading')
const paragraph = instance.getString('p')

// "theme" pilota la classe `mode-dark` sull'elemento della card (_base-element.scss 2084-2086). Fino al
// 28/09 la mappa stava nell'atom `.media-trendy-background`, cancellato: ora la legge la card.
const themeClass = instance.getEnum('theme', {
  light: '',
  dark: 'mode-dark',
})

const buttonGroup = instance.findConnectedInstance('button-group-default')
let buttonGroupCode
if (buttonGroup && buttonGroup.type === 'INSTANCE') {
  buttonGroupCode = buttonGroup.executeTemplate().example
}

// Il soggetto in primo piano (`.cards-wrap.picture-wrap`, _base-element.scss 2093-2110) era un atom a sé,
// `.media-trendy-subject`, cancellato il 28/09 insieme a `.media-trendy-background`: il markup sta qui.
const subjectCode = `<div class="cards-wrap picture-wrap">
        <picture>
          <img loading="lazy" src="/assets-da/publisher/img/prodotto/postepay/cards-trendy-01.png" class="" alt="Lorem ipsum">
        </picture>
      </div>`

// "mode-stretch" (cards-trendy-02/03.html riga 1) e "panel-cards-clear" sono
// classi fisse di questa variante: nessuna property Figma le pilota (il set
// non ha una property "layout"), quindi restano hardcoded come base, non
// derivate da variant.
const classes = [
  'panel',
  'panel-cards',
  'panel-cards-trendy',
  'mode-stretch',
  themeClass,
  'panel-cards-clear',
]
  .filter(Boolean)
  .join(' ')

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) Nel kit esiste anche un layer di testo "note" senza alcun riferimento a
//    property Figma (references vuoto): non essendo legato a nessuna
//    component property non richiede mapping, ma segnala lo stesso problema
//    di card/trendy/single — nessun elemento "note" esiste realmente nelle
//    card trendy del kit.
// 2) L'URL dell'immagine di sfondo (style="background-image:url(...)") non è
//    pilotato da nessuna property Figma: resta il placeholder del kit, lo
//    stesso di card-trendy-single.
export default {
  example: figma.code`
    <div class="${classes}" style="background-image:url(/assets-da/publisher/img/prodotto/postepay/cards-trendy-bg-01.jpg);">
      <div class="cards-wrap panel-wrap">
        <div class="panel-heading">
          <div class="row">
            <div class="col-xs-12">
              <h3 class="h2 cards-text-heading">${heading}</h3>
            </div>
          </div>
        </div>
        <div class="panel-body">
          <div class="row">
            <div class="col-xs-12">
              <div class="cards-content fs-large fw-regular">
                <p>${paragraph}</p>
              </div>
            </div>
          </div>
          <div class="row">
            <div class="col-xs-12 col-sm-6">
              <div class="btn-container clearfix">${buttonGroupCode}</div>
            </div>
          </div>
        </div>
      </div>
      ${subjectCode}
    </div>
  `,
  id: 'card-trendy-stretch',
  metadata: {
    nestable: true,
  },
}
