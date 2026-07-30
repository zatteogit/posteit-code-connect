// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=8847-24784
// source=kit_posteit_current/includes-da/object/cards-trendy-01.html
// component=.building-blocks/media/trendy/background
import figma from 'figma'

const instance = figma.selectedInstance

// Corrispondenza 1:1 con `.panel-cards-trendy` / `.panel-cards-trendy.mode-dark`
// (_base-element.scss righe 2093-2106): `light` è il tema di base (nessuna
// classe), `dark` aggiunge `mode-dark` che cambia il colore di sfondo sotto
// il background-image (da $color_neutral_90 a $color_primary_20).
const themeClass = instance.getEnum('theme', {
  light: '',
  dark: 'mode-dark',
})

const classes = ['panel-cards-trendy', themeClass].filter(Boolean).join(' ')

// Nel kit il background-image sta in `style` sull'elemento `.panel.panel-cards
// .panel-cards-trendy`, insieme alle classi di layout della card
// (`panel`, `panel-cards`, `panel-cards-clear`, eventuale `mode-stretch`)
// che appartengono al template della card "trendy" genitore, non a questo
// building-block media: qui riproduco solo le classi/lo stile pertinenti
// allo sfondo.
export default {
  example: figma.code`<div class="${classes}" style="background-image:url(/assets-da/publisher/img/prodotto/postepay/cards-trendy-bg-01.jpg);"></div>`,
  id: 'building-blocks-media-trendy-background',
  metadata: {
    nestable: true,
    props: { theme: themeClass },
  },
}
