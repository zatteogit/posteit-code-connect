// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=18103-7446
// source=kit_posteit_current/pages/posteit/brand.shtml
// component=navigation/lever-strip
import figma from 'figma'

const instance = figma.selectedInstance
const items = instance.getSlot('Items')
const alignment = instance.getEnum('alignment', {
  center: ' mode-center',
  start: '',
})

// Items contiene i soli navigation/lever-item. Il componente padre possiede il
// wrapper scrollabile e la `<ul>`; ogni figlio possiede il proprio `<li>` e
// riusa link/lever per il contenuto interattivo.
export default {
  example: figma.code`
    <div class="scroll-content-x${alignment}">
      <ul class="list-inline-basic">${items}</ul>
    </div>
  `,
  id: 'navigation-lever-strip',
  metadata: { nestable: true, props: { alignment } },
}
