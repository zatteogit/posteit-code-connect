// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2242-7701
// source=kit_posteit_current/includes-da/object/pills-light-genericform-otherelements.html
// component=box-message-rack-custom
import figma from 'figma'

const instance = figma.selectedInstance

// Il demo sorgente usa lo stesso markup a entrambi i breakpoint: il reflow è
// affidato alle utility responsive già presenti nelle classi.
const breakpoint = instance.getEnum('breakpoint', {
  'sm-md-lg': '',
  xs: '',
})
const detailsLayer = instance.findText('Details')
const details = detailsLayer && detailsLayer.type === 'TEXT'
  ? detailsLayer.textContent
  : ''

// ⚠ `has-CTA` NON C'È PIÙ (dichiarate oggi: Icon Type, breakpoint), e non è
// stata tolta senza motivo: verificato con get_context_for_code_connect
// (nodo 2242:7701), la CTA è ora un'istanza REALE — `building-block-link`
// (mainComponent "link", già mappato come `link-default`) — presente su
// ENTRAMBE le varianti `breakpoint`, cioè sempre. Nel kit
// (pills-light-genericform-otherelements.html righe 108-115) il link
// "Vedi dettaglio" è infatti sempre presente, mai condizionale. Risolvo
// l'istanza per id Code Connect (non hardcoded), come per gli altri
// bottoni riusati in questo file.
const link = instance.findConnectedInstance('link-default')
let linkCode
if (link && link.type === 'INSTANCE') {
  linkCode = link.executeTemplate().example
}
const ctaBlock = linkCode ? figma.code`<div class="box-footer">${linkCode}</div>` : ''

export default {
  example: figma.code`
    <div class="box-rack flex flex-row box-cyan gap-3">
      <div class="box-wrap flex justify-content-sm-start align-items-start align-items-sm-center">
        <img alt="Il tuo patrimonio" src="/assets-da/app/generic/img/ico-generic-patrimonio.png" srcset="/assets-da/app/generic/img/ico-generic-patrimonio@2x.png 2x">
      </div>
      <div class="box-wrap flex justify-content-start justify-content-sm-between align-items-sm-center flex-column flex-sm-row flex-sm-grow-1">
        <div class="box-body"><p class="m-sm-0">${details}</p></div>
        ${ctaBlock}
      </div>
    </div>
  `,
  id: 'box-message-rack-custom',
  metadata: {
    nestable: true,
    props: { breakpoint },
  },
}
