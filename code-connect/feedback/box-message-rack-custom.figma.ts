// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2242-7701
// source=kit_posteit_current/includes-da/object/pills-light-genericform-otherelements.html
// component=box-message/rack/custom
import figma from 'figma'

const instance = figma.selectedInstance

// Il demo sorgente usa lo stesso markup a entrambi i breakpoint: il reflow è
// affidato alle utility responsive già presenti nelle classi.
const breakpoint = instance.getEnum('breakpoint', {
  'sm-md-lg': '',
  xs: '',
})
const hasCta = instance.getBoolean('has-CTA')
const detailsLayer = instance.findText('Details')
const details = detailsLayer && detailsLayer.type === 'TEXT'
  ? detailsLayer.textContent
  : ''

const SPRITE = '/assets-da/core/img/iconset/sprite.svg'
const ctaBlock = hasCta
  ? figma.code`<div class="box-footer"><a class="btn btn-xs btn-default btn-link m-0" href="#" title="Vai alla pagina di dettaglio del tuo patrimonio">Vedi dettaglio<span class="icon"><svg focusable="false"><title>Lorem ipsum</title><use xlink:href="${SPRITE}#001b-arrow-forward-m" href="${SPRITE}#001b-arrow-forward-m"></use></svg></span></a></div>`
  : ''

export default {
  example: figma.code`
    <div class="box-rack flex flex-row box-cyan mb-3 gap-3">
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
    props: { breakpoint, hasCta },
  },
}
