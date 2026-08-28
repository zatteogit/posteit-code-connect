// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=16612-4602
// source=kit_posteit_current/includes-da/object/content-hero-double-01.html
// component=.atom/carousel-indicator
import figma from 'figma'

const instance = figma.selectedInstance

// Un pallino della paginazione del carosello BOOTSTRAP (`bootstrap.css:6393)` —
// non slick, che ha la sua famiglia (`.atom/carousel-dot`). Nel kit e' un `<li>`
// con gli attributi che Bootstrap legge: `data-target` sull'id del carosello e
// `data-slide-to` sull'indice.
//
// ⚠ IL KIT NON LO DIPINGE, e questo template lo emette apposta col suo
// contenitore. L'`<ol class="carousel-indicators sr-only">` e' `position:
// absolute` con `clip: rect(0,0,0,0)`, `height: 1px`, `overflow: hidden` e
// `margin-left: -400,19`: i pallini esistono per i lettori di schermo e non
// rendono un pixel. Misurato dal DOM su `hub-scheda`@1334 il 28/08 — gli stili
// calcolati dei `<li>` (12x12 pieno bianco l'attivo, 10x10 contornato gli altri,
// raggio 10, `text-indent: -999px`) sono giusti come VALORI e non si vedono mai.
// Emettere il solo `<li>` farebbe credere il contrario a chi copia lo snippet.
//
// Reso su una pagina sola (`hub-scheda`), tre pallini.
const isActive = instance.getEnum('state', {
  active: true,
  default: false,
})

export default {
  example: isActive
    ? figma.code`<li data-target="#carousel-hero-double" data-slide-to="0" class="active"></li>`
    : figma.code`<li data-target="#carousel-hero-double" data-slide-to="1"></li>`,
  id: 'atom-carousel-indicator',
  metadata: { nestable: true },
}
