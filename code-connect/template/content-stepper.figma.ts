// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=22168-122540
// source=kit_posteit_current/pages/posteit-area/form-generic/form-01.shtml
// component=content-stepper
import figma from 'figma'

const instance = figma.selectedInstance

// La fascia dello stepper di un flusso (form-01.shtml:64):
//   .content#content-stepper › .content-wrap › .container › .row.mt-sm-5
//     › .col-lg-10.col-lg-push-1 › .stepper
// Non ha property: il passo e la barra si impostano sull'istanza di `stepper`
// dentro, che ha il suo template e qui viene eseguito.
const steppers = instance.findConnectedInstances((node) => node.codeConnectId() === 'stepper')
const stepper = steppers.length ? steppers[0].executeTemplate().example : ''

export default {
  example: figma.code`
    <div class="content mb-4" id="content-stepper">
      <div class="content-wrap">
        <div class="container">
          <div class="row mt-sm-5">
            <div class="col-lg-10 col-lg-push-1">${stepper}</div>
          </div>
        </div>
      </div>
    </div>
  `,
  id: 'content-stepper',
  metadata: {
    nestable: true,
  },
}
