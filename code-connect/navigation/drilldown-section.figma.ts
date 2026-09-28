// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=23662-3482
// source=kit_posteit_current/includes-da/navigation/drilldown-menu.html
// component=drilldown-section
import figma from 'figma'

const instance = figma.selectedInstance

// Una sezione di una colonna del menu a livelli. Nel kit è
//   <div class="drilldown-section-wrap">
//     <div class="drilldown-section [drilldown-section-dashboard]"> … drilldown-section-obj …
// (drilldown-menu.html righe 20-23 e 84-86; core.css 12184-12198).
//
// `tone` → classe:
// - default   → nessun modificatore, nessun fondo;
// - dashboard → `drilldown-section-dashboard`, fondo `#f2f8ff` (core.css 12189);
// - detail    → ANCORA la stessa classe `drilldown-section-dashboard`: nel kit il
//   fondo `#DBE8F8` della colonna di dettaglio lo decide la POSIZIONE
//   (`#layer-03 .drilldown-section-dashboard`, core.css 12195), non una classe
//   sua. In Figma la posizione non esiste, quindi il fondo sta sull'asse; nel
//   markup il valore si traduce nella classe dashboard dentro `#layer-03`.
const tone = instance.getEnum('tone', {
  default: '',
  dashboard: ' drilldown-section-dashboard',
  detail: ' drilldown-section-dashboard',
})
const oggetti = instance.getSlot('Objects')

export default {
  example: figma.code`
    <div class="drilldown-section-wrap">
      <div class="drilldown-section${tone}">
        ${oggetti}
      </div>
    </div>
  `,
  id: 'drilldown-section',
  metadata: {
    nestable: true,
    props: { tone },
  },
}
