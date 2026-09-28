// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=23662-3445
// source=kit_posteit_current/includes-da/navigation/drilldown-menu.html
// component=drilldown-section-obj
import figma from 'figma'

const instance = figma.selectedInstance

// Un gruppo di voci dentro una sezione del menu a livelli. Nel kit è
//   <div class="drilldown-section-obj">
//     <h3>Il mondo Poste</h3>
//     <ul> … <li><button>…</button></li> …
// (drilldown-menu.html righe 86-100; padding in core.css 12233).
// Il titolo è `<h3>` per il gruppo e `<h4>` per un sottogruppo (il terzo layer,
// righe 183-200); `none` è il gruppo di sole voci, come la fila di link della
// dashboard (righe 63-80).
const titolo = instance.getString('Heading')
const livello = instance.getEnum('heading', { h3: 'h3', h4: 'h4', none: '' })
const voci = instance.getSlot('Content')

export default {
  example: figma.code`
    <div class="drilldown-section-obj">
      ${livello === 'h3' ? figma.code`<h3>${titolo}</h3>` : livello === 'h4' ? figma.code`<h4>${titolo}</h4>` : ''}
      ${voci}
    </div>
  `,
  id: 'drilldown-section-obj',
  metadata: {
    nestable: true,
    props: { livello },
  },
}
