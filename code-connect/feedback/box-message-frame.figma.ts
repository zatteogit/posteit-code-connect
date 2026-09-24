// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2240-6040
// source=kit_posteit_current/includes-da/object/pills-light-genericform-otherelements.html
// component=box-message-frame
import figma from 'figma'

const instance = figma.selectedInstance

// I soli due casi mostrati dallo showcase sono H giallo (righe 17-42) e V
// azzurro (righe 45-70). `type` descrive quindi una struttura, non solo una
// direzione visiva: H usa le utility responsive della riga, V resta in colonna.
const type = instance.getEnum('type', {
  H: 'H',
  V: 'V',
})

const action = instance.getSlot('Action')

// ATTENZIONE — varianti breakpoint.
// Il responsive è tutto nelle utility già presenti nel markup (`flex-sm-row`,
// `justify-content-sm-start`, `flex-md-row`, `align-items-md-center`): il markup
// è lo stesso nei quattro breakpoint. Tutti i valori mappano a stringa vuota —
// mappati TUTTI — e la property resta esposta in metadata.props.
const breakpoint = instance.getEnum('breakpoint', {
  lg: '',
  md: '',
  sm: '',
  xs: '',
})

// I layer testuali sono intenzionalmente nominati in modo uniforme nelle otto
// varianti: mantengono i rispettivi default demo ma vengono letti dinamicamente.
const titleLayer = instance.findText('Title')
const detailsLayer = instance.findText('Details')
const title = titleLayer && titleLayer.type === 'TEXT' ? titleLayer.textContent : ''
const details = detailsLayer && detailsLayer.type === 'TEXT' ? detailsLayer.textContent : ''

// L'icona è la property INSTANCE_SWAP `Icon Type` (dal 23/09). Prima la cercavo
// per id Code Connect e la legavo alla variante — info su `H`, calendario su `V` —
// ma in Figma tutte e otto le varianti nascono con info e il calendario lo mette
// chi compone: su `V` il template non trovava niente e l'icona usciva vuota. Nel
// kit la stessa posizione (`.box-frame .picture-wrap`) porta info o calendario
// indipendentemente dall'orientamento, quindi decide l'istanza, non la variante.
const iconSwap = instance.getInstanceSwap('Icon Type')
let iconCode
if (iconSwap && iconSwap.type === 'INSTANCE') {
  iconCode = iconSwap.executeTemplate().example
}

const ctaBlock = figma.code`<div class="box-wrap flex${type === 'H' ? ' justify-content-sm-end' : ''}">${action}</div>`

const horizontalExample = figma.code`
  <div class="box-frame box-yellow flex flex-sm-row mb-3" role="alert">
    <div class="picture-wrap"><span class="icon">${iconCode}</span></div>
    <div class="box-wrap flex justify-content-sm-start flex-sm-grow-1">
      <div class="box-body fs-small flex flex-column align-items-left justify-content-sm-center flex-md-row align-items-md-center justify-content-md-start">
        <h3 class="title-extrasmall my-1 me-3">${title}</h3>
        <span>${details}</span>
      </div>
    </div>
    ${ctaBlock}
  </div>
`

const verticalExample = figma.code`
  <div class="box-frame box-cyan flex flex-column mb-3" role="alert">
    <div class="picture-wrap"><span class="icon">${iconCode}</span></div>
    <div class="box-wrap flex">
      <div class="box-body fs-small flex flex-column align-items-left justify-content-start equalize-height">
        <h3 class="title-extrasmall mt-2 mb-1">${title}</h3>
        <span>${details}</span>
      </div>
    </div>
    ${ctaBlock}
  </div>
`

export default {
  example: type === 'H' ? horizontalExample : verticalExample,
  id: 'box-message-frame',
  metadata: {
    nestable: true,
    props: { type, breakpoint },
  },
}
