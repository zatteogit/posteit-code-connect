// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=21657-13590
// source=kit_posteit_current/pages/posteit/home.shtml
// component=content-cards
import figma from 'figma'

const instance = figma.selectedInstance

// La fascia di card, col titolo di fascia facoltativo:
//   .content › .content-wrap › .container › h2.content-heading + .row › .col › card
// Le righe e le colonne stanno nello slot `cards`, perché la ricetta di colonna
// cambia con la famiglia di card che ci va dentro.
const hasTitle = instance.getBoolean('has-title')
const title = instance.getString('title')
const cards = instance.getSlot('cards')

// `wrap`: `standalone` è la fascia a sé, su fondo pagina; `multiwrap` è la stessa
// fascia dentro una `.content-multiwrap`, dove il suo `.content-wrap` dipinge il
// fondo (`content-bg`) e lo stacco in basso si stringe. Nel markup la differenza
// è la classe del wrap, non la struttura.
const wrapClass = instance.getEnum('wrap', {
  standalone: 'content-wrap',
  multiwrap: 'content-wrap content-bg',
})

export default {
  example: figma.code`
    <div class="content">
      <div class="${wrapClass}">
        <div class="container">
          ${hasTitle ? figma.code`<h2 class="content-heading">${title}</h2>` : ''}
          ${cards}
        </div>
      </div>
    </div>
  `,
  id: 'content-cards',
  metadata: {
    nestable: true,
  },
}
