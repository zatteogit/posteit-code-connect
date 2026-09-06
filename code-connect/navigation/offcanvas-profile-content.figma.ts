// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=17341-2698
// source=kit_posteit_current/includes-da/navigation/right-side-offcanvas-profilo.html
// component=offcanvas-profilo-content
import figma from 'figma'

const instance = figma.selectedInstance
const intro = instance.getString('Intro')
const consultantName = instance.getString('Consultant name')
const email = instance.getString('Email')
const phone = instance.getString('Phone')
const office = instance.getString('Office')

// ⚠ Il `<dl class="summary-list">` che questo template emetteva prima NON
// esiste nel kit: né la classe né il tag compaiono in nessun foglio o markup.
// Il riepilogo è un `.box-summary.box-rack.box-cyan` con una `.form-group` per
// il consulente e una `ul.list-icon` per i tre recapiti, dove ogni `<li>` porta
// l'icona come `background-image` inline (24px a `left 2px`, padding
// `3px 0 3px 35px` — core.css 10757-10774).
//
// Le tre icone del kit non seguono la semantica della riga: Email ha la SIM
// card, Telefono la carta di credito. Riprodotte verbatim — è il kit, e
// sostituirle qui renderebbe il template più sensato del codice che descrive.
export default {
  example: figma.code`
    <div class="side-offcanvas-obj">
      <p class="my-0">${intro}</p>
      <div class="btn-container clearfix">
        <a class="btn btn-xs btn-default btn-link" href="/pages/posteit-area/private/myposte/profilo.shtml" title="Visualizza il tuo profilo">Vedi il tuo profilo
          <span class="icon"><svg focusable="false"><use xlink:href="/assets-da/core/img/iconset/sprite.svg#001b-arrow-forward-m"></use></svg></span>
        </a>
      </div>
    </div>
    <div class="side-offcanvas-obj">
      <div class="box-summary box-rack box-cyan">
        <div class="box-body">
          <div class="row row-fix">
            <div class="col-xs-12">
              <div class="form-group">
                <span class="label-like stable" id="id-off-profilo-01">Il tuo consulente finanziario</span>
                <p class="form-control-static" aria-describedby="id-off-profilo-01"><strong>${consultantName}</strong></p>
              </div>
            </div>
            <div class="col-xs-12">
              <ul class="list-icon mt-0">
                <li style="background-image: url(/assets-da/core/img/iconset/064a-sim-card-m.svg);">
                  <div class="form-group p-0 m-0">
                    <span class="label-like stable" id="id-off-profilo-02">Email</span>
                    <p class="form-control-static text-break" aria-describedby="id-off-profilo-02">${email}</p>
                  </div>
                </li>
                <li style="background-image: url(/assets-da/core/img/iconset/066a-credit-card-m.svg);">
                  <div class="form-group p-0 m-0">
                    <span class="label-like stable" id="id-off-profilo-03">Telefono</span>
                    <p class="form-control-static" aria-describedby="id-off-profilo-03">${phone}</p>
                  </div>
                </li>
                <li style="background-image: url(/assets-da/core/img/iconset/070a-local-shipping-2-m.svg);">
                  <div class="form-group p-0 m-0">
                    <span class="label-like stable" id="id-off-profilo-04">Ufficio Postale</span>
                    <p class="form-control-static" aria-describedby="id-off-profilo-04">${office}</p>
                  </div>
                </li>
              </ul>
            </div>
            <div class="col-xs-12">
              <div class="btn-container clearfix">
                <a class="btn btn-xs btn-default btn-link" href="#" title="Lorem ipsum 1">Prenota un appuntamento
                  <span class="icon"><svg focusable="false"><use xlink:href="/assets-da/core/img/iconset/sprite.svg#001b-arrow-forward-m"></use></svg></span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="side-offcanvas-obj">
      <div class="btn-container clearfix">
        <a class="btn btn-xs btn-default btn-link" href="#" title="Lorem ipsum 1"><span class="icon"><svg focusable="false"><use xlink:href="/assets-da/core/img/iconset/sprite.svg#035a-logout-m"></use></svg></span>Esci</a>
      </div>
    </div>
  `,
  id: 'offcanvas-profile-content',
  metadata: { nestable: true },
}
