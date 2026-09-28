// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=23748-10960
// source=kit_posteit_current/includes-da/object/pills-light-genericform-message.html
// component=box-messages-standing
import figma from 'figma'

const instance = figma.selectedInstance

// Il riquadro d'avviso senza icona e senza cornice (pills-light-genericform-message.html
// righe 398-420): un `.box-heading` con un `<h3>` e un `.box-body fs-small` libero.
// L'unica regola del kit che lo distingue è `.box-messages-standing :is(h1…h6)`
// a `font-size: .875rem` (core.css:11456): la testa è 14/24 qualunque sia il livello
// del titolo, e in Figma la porta lo stile `.component/box-messages-standing/heading`.
//
// Il corpo è uno SLOT (`Body`): nel kit contiene un `<ul>` e un `<p>` con un link, ma
// il contenuto lo decide la pagina. `getSlot` torna `ResultSection[]`: si interpola.
const heading = instance.getString('Heading')
const body = instance.getSlot('Body')

export default {
  example: figma.code`<div role="alert" class="box-messages-standing">
  <div class="box-heading">
    <h3 class="px-2 mb-0 mx-1">${heading}</h3>
  </div>
  <div class="box-body fs-small p-4 pt-0 pb-0">${body}</div>
</div>`,
  id: 'box-messages-standing',
  metadata: {
    nestable: true,
    props: { heading },
  },
}
