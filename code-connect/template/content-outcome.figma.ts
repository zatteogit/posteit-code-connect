// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=21679-136207
// source=kit_posteit_current/pages/posteit-area/form-generic/form-esito-01.shtml
// component=content-outcome
import figma from 'figma'

const instance = figma.selectedInstance

// La fascia d'esito di un flusso. Nel kit è un `.content` con l'id proprio, e
// dentro il `.content-wrap` di sempre (form-esito-01.shtml:66):
//   <div class="content" id="content-outcome"><div class="content-wrap">…
// Lo slot `wrap` accoglie quell'istanza di content-wrap, che emette da sé il
// resto. Il fondo giallo della fascia su form-esito-01 è del kit.
const wrap = instance.getSlot('wrap')

export default {
  example: figma.code`
    <div class="content" id="content-outcome">${wrap}</div>
  `,
  id: 'content-outcome',
  metadata: {
    nestable: true,
  },
}
