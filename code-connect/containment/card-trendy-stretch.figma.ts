// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=8752-19673
// source=kit_posteit_current/includes-da/object/cards-trendy-02.html
// component=card/trendy/stretch
import figma from 'figma'

const instance = figma.selectedInstance

const heading = instance.getString('heading')
const paragraph = instance.getString('p')

// Il tema è già calcolato dal building-block figlio
// (.building-blocks/media/trendy/background, id
// building-blocks-media-trendy-background), che condivide lo stesso nome di
// property ("theme") e la stessa mappa (_base-element.scss 2084-2086). Lo
// leggiamo dai suoi metadata.props per non duplicare la logica (pattern
// "metadata prop passing", vedi building-blocks-card-details-content.figma.ts).
const bg = instance.findConnectedInstance('building-blocks-media-trendy-background')
let themeClass = ''
if (bg && bg.type === 'INSTANCE') {
  const theme = bg.executeTemplate().metadata?.props?.theme
  themeClass = typeof theme === 'string' ? theme : ''
}

const buttonGroup = instance.findConnectedInstance('button-group-default')
let buttonGroupCode
if (buttonGroup && buttonGroup.type === 'INSTANCE') {
  buttonGroupCode = buttonGroup.executeTemplate().example
}

const subject = instance.findConnectedInstance('building-blocks-media-trendy-subject')
let subjectCode
if (subject && subject.type === 'INSTANCE') {
  subjectCode = subject.executeTemplate().example
}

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
//    pilotato da nessuna property Figma: riuso lo stesso placeholder
//    hardcodato nel building-block figlio
//    (building-blocks-media-trendy-background.figma.ts), per coerenza fra i
//    due template invece di inventarne uno diverso qui.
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
