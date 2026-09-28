// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=454-4286
// source=kit_posteit_current/includes-da/object/cards-trendy-01.html
// component=card-trendy-single
import figma from 'figma'

const instance = figma.selectedInstance

const heading = instance.getString('heading')
const paragraph = instance.getString('p')

// "note" non ha alcuna controparte nelle card trendy del kit: nessuno dei tre
// esempi disponibili (cards-trendy-01/02/03.html) contiene un elemento di
// testo oltre a heading, paragrafo e bottone. Non viene renderizzato, resta
// solo esposto in metadata.props. Vedi DIVERGENZE punto 1.
const note = instance.getString('note')

// "breakpoint" seleziona solo l'anteprima responsive in Figma: nel kit il
// markup delle card trendy è identico a ogni viewport, cambia solo la
// posizione/larghezza dell'immagine soggetto via media query
// (_base-element.scss: regola di base 2093-2108 = lg; override xs 6174-6184,
// sm 6870-6894, md 7234-7241). Nessuna classe corrispondente: mappato per
// documentazione, non applicato all'output. Vedi DIVERGENZE punto 1.
const breakpoint = instance.getEnum('breakpoint', {
  xs: 'xs',
  sm: 'sm',
  md: 'md',
  lg: 'lg',
})

// "background-color" pilota la classe `mode-dark` sull'elemento della card (_base-element.scss 2084-2086):
// `light` è il tema di base, `dark` aggiunge `mode-dark`. Fino al 28/09 la mappa stava nell'atom
// `.media-trendy-background`, cancellato: ora la legge la card.
const themeClass = instance.getEnum('background-color', {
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

// "panel-cards-clear" è una classe fissa dei tre esempi trendy del kit
// (nessuna property Figma la pilota): la manteniamo come classe di base,
// come già fatto per le classi fisse di link-default/button-text-default.
const classes = ['panel', 'panel-cards', 'panel-cards-trendy', themeClass, 'panel-cards-clear']
  .filter(Boolean)
  .join(' ')

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) "note" e "breakpoint" non producono alcun markup: "note" non ha
//    equivalente nel kit, "breakpoint" è solo l'anteprima responsive (stesso
//    markup a ogni viewport, cambiano solo le regole CSS via media query).
//    Andrebbero rimosse dal componente o marcate come puramente documentative.
// 2) L'URL dell'immagine di sfondo (style="background-image:url(...)") non è
//    pilotato da nessuna property Figma. Qui riuso lo stesso placeholder già
//    del kit: servirebbe una property INSTANCE_SWAP o un asset-fill dedicato
//    per renderla configurabile.
export default {
  example: figma.code`
    <div class="${classes}" style="background-image:url(/assets-da/publisher/img/prodotto/postepay/cards-trendy-bg-01.jpg);">
      <div class="cards-wrap panel-wrap">
        <div class="panel-heading">
          <div class="row">
            <div class="col-sm-6">
              <h3 class="h2 cards-text-heading">${heading}</h3>
            </div>
          </div>
        </div>
        <div class="panel-body">
          <div class="row">
            <div class="col-xs-12 col-sm-6">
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
  id: 'card-trendy-single',
  metadata: {
    nestable: true,
    props: { note, breakpoint, backgroundColor: themeClass },
  },
}
