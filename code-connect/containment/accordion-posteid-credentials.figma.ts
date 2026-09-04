// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=15564-5371
// source=kit_posteit_current/pages/posteit-area/iniziative/posteid/posteid.shtml
// component=accordion_posteid-credentials
import figma from 'figma'

const instance = figma.selectedInstance

// Il breakpoint cambia la disposizione e la presenza del marchio SPID, non il
// markup semantico. Tutti i valori sono mappati per evitare `undefined`.
const breakpoint = instance.getEnum('breakpoint', {
  xs: '',
  sm: '',
  md: '',
  lg: '',
})

export default {
  example: figma.code`
    <div class="panel-group panel-group-pills" id="accordion">
      <div class="panel panel-pills panel-pills-posteid">
        <div id="headingUno" class="panel-heading panel-heading-posteid relative">
          <div class="pills-wrap pills-wrap-accordion">
            <div class="spid-logo hidden-xs hidden-sm">
              <img alt="SPID" class="p-4" src="/pages/posteit-area/iniziative/posteid/img/logo-spid.png" srcset="/pages/posteit-area/iniziative/posteid/img/logo-spid@2x.png 2x">
            </div>
            <h2 class="panel-title">
              <a role="button" data-toggle="collapse" class="accordion-toggle collapsed" data-parent="#accordion" href="#collapseUno" aria-expanded="false" aria-controls="collapseUno">Le tue credenziali SPID</a>
            </h2>
            <span class="credenziali-attive small"><span class="tag tag-info fs-extrasmall">3</span> credenziali attive</span>
          </div>
        </div>
      </div>
    </div>
  `,
  id: 'accordion_posteid-credentials',
  metadata: { nestable: true, props: { breakpoint } },
}
