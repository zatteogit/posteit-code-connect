// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=17341-2698
// source=kit_posteit_current/includes-da/navigation/right-side-offcanvas-profilo.html
// component=.building-blocks/offcanvas/profilo-content
import figma from 'figma'

const instance = figma.selectedInstance
const intro = instance.getString('Intro')
const consultantName = instance.getString('Consultant name')
const email = instance.getString('Email')
const phone = instance.getString('Phone')
const office = instance.getString('Office')

export default {
  example: figma.code`
    <div class="side-offcanvas-obj">
      <p>${intro}</p>
      <a href="#" title="Vedi il tuo profilo">Vedi il tuo profilo</a>
    </div>
    <div class="side-offcanvas-obj">
      <dl class="summary-list">
        <div><dt>Consulente</dt><dd>${consultantName}</dd></div>
        <div><dt>Email</dt><dd>${email}</dd></div>
        <div><dt>Telefono</dt><dd>${phone}</dd></div>
        <div><dt>Ufficio</dt><dd>${office}</dd></div>
      </dl>
    </div>
    <div class="side-offcanvas-obj"><a href="#" title="Esci">Esci</a></div>
  `,
  id: 'offcanvas-profile-content',
  metadata: { nestable: true },
}
