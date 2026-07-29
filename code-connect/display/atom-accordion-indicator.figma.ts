// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=10711-50
// source=kit_posteit_current/assets-da/core/css/dls/_base-element.scss
// component=.atom/accordion/indicator
import figma from 'figma'

const instance = figma.selectedInstance

// QUESTO COMPONENTE NON PRODUCE MARKUP.
//
// Nel kit l'indicatore +/- dell'accordion è uno pseudo-elemento CSS sul toggle
// genitore, non un nodo nel DOM (_base-element.scss righe 3326 e 3338):
//     .panel-group-accordion .panel-heading .accordion-toggle:after           { content: "-" }
//     .panel-group-accordion .panel-heading .accordion-toggle.collapsed:after { content: "+" }
// Lo stesso vale per la presentation "pills" (righe 2345 e 2358).
//
// Non c'è quindi nulla da emettere: chi implementa deve solo mettere
// `accordion-toggle` (più `collapsed` quando chiuso) sul toggle, e il simbolo
// compare da solo. Un markup qui sarebbe un elemento in più che nel kit non c'è.
//
// ATTENZIONE a non confonderlo con i due `<span data-obj="collapsed">` /
// `<span data-obj="in">`: quelli appartengono ai toggle `.btn-link` / `.show-more`
// ("Mostra altri"), un costrutto diverso con la propria icona da sprite.
//
// Le due property sono conservate solo per documentazione: nessuna produce
// output, ed entrambe vanno mappate per non lasciare valori scoperti.
const state = instance.getEnum('state', {
  closed: 'closed',
  open: 'open',
})

const disabled = instance.getEnum('disabled', {
  false: false,
  true: true,
})

export default {
  example: figma.code``,
  id: 'atom-accordion-indicator',
  metadata: {
    nestable: true,
    props: { state, disabled, rendersMarkup: false },
  },
}
