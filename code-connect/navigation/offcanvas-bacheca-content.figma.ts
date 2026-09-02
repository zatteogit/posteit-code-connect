// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=17337-2631
// source=kit_posteit_current/includes-da/navigation/right-side-offcanvas-bacheca.html
// component=.building-blocks/offcanvas/bacheca-content
import figma from 'figma'

export default {
  example: figma.code`
    <div class="side-offcanvas-content-wrap">
      <div class="row">
        <div class="col-sm-12">
          <h2 class="title-large">Bacheca</h2>
          <div class="side-offcanvas-obj">
            <p>Nessun nuovo messaggio in bacheca.</p>
          </div>
        </div>
      </div>
    </div>
  `,
  id: 'offcanvas-bacheca-content',
  metadata: { nestable: true },
}
