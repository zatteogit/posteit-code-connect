// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=17343-115630
// source=kit_posteit_current/includes-da/navigation/left-side-offcanvas-sites.html
// component=.building-blocks/offcanvas/sites-panel-0
import figma from 'figma'

export default {
  example: figma.code`
    <div class="side-offcanvas-content-wrap">
      <ul class="nav offcanvas-nav">
        <li><a href="#" title="Privati">Privati</a></li>
        <li><a href="#" title="Imprese e PA">Imprese e PA</a></li>
        <li><a href="#" title="Poste Italiane">Poste Italiane</a></li>
      </ul>
    </div>
  `,
  id: 'offcanvas-sites-panel-0',
  metadata: { nestable: true },
}
