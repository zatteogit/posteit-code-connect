// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=17312-72
// source=kit_posteit_current/includes-da/object/cookie-banner.html
// component=.atom/cookie-banner
import figma from 'figma'

const instance = figma.selectedInstance
const breakpoint = instance.getEnum('breakpoint', {
  xs: '',
  'sm-md-lg': '',
})

export default {
  example: figma.code`
    <div id="cookie-banner" class="cookie-banner" role="dialog" aria-label="Informativa Cookie">
      <div class="container">
        <div class="cookie-content">
          <p>Poste Italiane utilizza cookie per migliorare l'esperienza di navigazione.</p>
          <div class="cookie-actions">
            <button type="button" class="btn btn-primary btn-sm">Accetta tutti</button>
            <button type="button" class="btn btn-default btn-sm">Personalizza</button>
          </div>
        </div>
      </div>
    </div>
  `,
  id: 'atom-cookie-banner',
  metadata: { nestable: true, props: { breakpoint } },
}
