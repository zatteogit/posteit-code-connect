// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=19417-23
// source=kit_posteit_current/assets-da/core/js/poste-it.js:560
// component=.ripple
import figma from 'figma'

// ⚠ QUESTO COMPONENTE NON EMETTE MARKUP, ED E' CORRETTO COSI'.
// `span.ripple` nel markup del kit NON ESISTE: lo crea il JS al `mouseup` e lo
// rimuove dopo 1500 ms — `btnRippleAnimation()`, poste-it.js:560-594, che lo
// appende al `.btn` con `left`/`top` presi dal punto del click. Emettere uno
// `<span class="ripple">` statico produrrebbe un elemento che il kit non scrive
// e che al primo click verrebbe duplicato dal JS.
//
// Il CSS invece c'e' ed e' l'ancora vera: core.css:712 (140x140, raggio 140,
// `position:absolute`, `margin -70/-70` — quindi centrato sul punto del click —
// `opacity:0` a riposo, `border-width: 20`, cioe' un ANELLO e non un disco;
// animazione `pulse` 1100ms `cubic-bezier(.165,.84,.44,1)` a iterazione singola,
// che anima anche il `border-width` da 20 a 0). Il colore ha quattro casi:
// bianco di base, `#4270e4` su `.btn-default` (:742), `#5d5e61` dentro
// `.concept-b`/`.panel-cards-trendy` non scuri (:746), bianco sotto
// `.mode-dark` (:751).
//
// DOVE NON C'E': il JS esclude `.btn-cta`, `.btn-link`, `.back-side-panel` e
// ogni bottone con `disabled` o `readonly`. In Figma l'anello manca sulle
// varianti `State=disabled`, su `link-default` e su `button-icon`: e' fedele.
//
// Chi integra un bottone non deve scrivere niente per avere il ripple — basta
// che la pagina carichi `poste-it.js` e che il bottone non sia fra gli esclusi.
export default {
  example: figma.code``,
  id: 'ripple',
  metadata: {
    nestable: true,
    props: {},
  },
}
