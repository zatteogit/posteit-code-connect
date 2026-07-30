// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=8750-12957
// source=kit_posteit_current/includes-da/object/cards-detailed-bg-01.html
// component=.building-blocks/media/detailed/image/vertical
import figma from 'figma'

const instance = figma.selectedInstance

// `focus` (center-top / center / center-bottom) descrive il punto di ancoraggio
// dell'immagine nel frame Figma, ma nel kit `.panel-cards-detailed-bg img`
// (_base-element.scss righe 1849-1856) non ha alcuna regola `object-position`
// né esiste una classe utility equivalente: l'immagine è un semplice `<img>`
// a larghezza fissa (310px / 210px in mode-stretch), senza crop regolabile.
// Nessuna classe viene quindi emessa: la property resta priva di controparte
// nel codice (da segnalare come fix lato Figma).
const focusClass = instance.getEnum('focus', {
  'center-top': '',
  center: '',
  'center-bottom': '',
})

// Markup del building-block "media" così come appare dentro
// `.picture-wrap.picture-wrap-left` di `.panel-cards-detailed-bg`
// (formato verticale/ritratto, 298px di larghezza — 200px in mode-stretch).
// Il div contenitore `.picture-wrap` appartiene al template della card
// genitore, non a questo atomo.
export default {
  example: figma.code`
    <picture>
      <source media="(max-width: 767px)" srcset="/assets-da/publisher/img/prodotto/bancoposta/cards-detailed-bg-01b.jpg" type="image/jpeg">
      <source media="(min-width: 768px)" srcset="/assets-da/publisher/img/prodotto/bancoposta/cards-detailed-bg-01a.jpg" type="image/jpeg">
      <img loading="lazy" src="/assets-da/publisher/img/prodotto/bancoposta/cards-detailed-bg-01a.jpg" class="${focusClass}" alt="Lorem ipsum">
    </picture>
  `,
  id: 'building-blocks-media-detailed-image-vertical',
  metadata: {
    nestable: true,
    props: { focus: focusClass },
  },
}
