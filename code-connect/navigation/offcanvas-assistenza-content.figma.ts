// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=17323-1630
// source=kit_posteit_current/includes-da/navigation/right-side-offcanvas.html
// component=.building-blocks/offcanvas/assistenza-content
import figma from 'figma'

export default {
  example: figma.code`
    <div class="side-offcanvas-content-wrap">
      <div class="row">
        <div class="col-sm-12">
          <h2 class="title-large" id="side-help-title">Assistenza</h2>
          <div class="side-offcanvas-obj">
            <div class="main-pills main-pills-basic">
              <div class="main-pills-wrap">
                <h3>Scopri di più</h3>
                <p>Trova risposte e supporto sui servizi Poste Italiane.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  id: 'offcanvas-assistenza-content',
  metadata: { nestable: true },
}
