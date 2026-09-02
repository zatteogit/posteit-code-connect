// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=8827-10724
// source=kit_posteit_current/includes-da/object/cards-comparison-01.html
// component=.atom/offer-box
import figma from 'figma'

const instance = figma.selectedInstance

// Le quattro property TEXT sono legate alla variante:
//   type=previous-offer  ->  discount-line-1 / discount-line-2
//   type=offer           ->  offer / offer-detail
const discountLine1 = instance.getString('discount-line-1')
const discountLine2 = instance.getString('discount-line-2')
const offer = instance.getString('offer')
const offerDetail = instance.getString('offer-detail')

const type = instance.getEnum('type', {
  'previous-offer': 'previous-offer',
  offer: 'offer',
})

// Il prezzo precedente è barrato e nascosto agli screen reader (aria-hidden),
// perché il prezzo valido è quello dell'altro box.
const previousOffer = figma.code`<span class="offer-box previous-offer" aria-hidden="true"><del><span>${discountLine1}</span><br>${discountLine2}</del></span>`

const currentOffer = figma.code`<span class="offer-box offer-value"><span class="text-emphasis">${offer}</span><br>${offerDetail}</span>`

export default {
  example: type === 'previous-offer' ? previousOffer : currentOffer,
  id: 'atom-offer-box',
  metadata: {
    nestable: true,
    props: { type },
  },
}
