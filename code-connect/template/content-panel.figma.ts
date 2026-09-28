// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=21834-5589
// source=kit_posteit_current/pages/posteit-area/form-generic/form-01.shtml
// component=content-panel
import figma from 'figma'

const instance = figma.selectedInstance

// La fascia col pannello: la forma più comune del corpo pagina. Nel kit
//   .content › .content-wrap › .container › .row › .col-* › .main-pills
// e a cambiare fra le due varianti è solo la colonna.
//
// `column`: `full` è la colonna piena (`col-sm-12`); `narrow` è la colonna
// stretta e centrata dei flussi, `col-md-10 col-md-push-1 col-structure` (50
// occorrenze nelle pagine). L'infisso `md` non si applica sotto 992, quindi a sm
// `narrow` rende come `full`: è il kit, non una svista del componente.
//
// Gli slot sono DUE, uno per variante (`Panel Full`, `Panel Narrow`): il ramo
// sta qui e legge quello della variante scelta.
const panels = instance.getEnum('column', {
  full: instance.getSlot('Panel Full'),
  narrow: instance.getSlot('Panel Narrow'),
})
const col = instance.getEnum('column', {
  full: 'col-sm-12',
  narrow: 'col-md-10 col-md-push-1 col-structure',
})

// DIVERGENZE FIGMA/CODICE — l'`id` del `.content` non ha property (v.
// layout-content): emetto `content-main`, che è il corpo della pagina.
export default {
  example: figma.code`
    <div class="content" id="content-main">
      <div class="content-wrap">
        <div class="container">
          <div class="row">
            <div class="${col}">${panels}</div>
          </div>
        </div>
      </div>
    </div>
  `,
  id: 'content-panel',
  metadata: {
    nestable: true,
  },
}
