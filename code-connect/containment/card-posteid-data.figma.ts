// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=15560-5337
// source=kit_posteit_current/pages/posteit-area/iniziative/posteid/posteid.shtml
// component=card-posteid-data
import figma from 'figma'

const instance = figma.selectedInstance

const kind = instance.getEnum('kind', {
  organization: 'organization',
  operator: 'operator',
})
const breakpoint = instance.getEnum('breakpoint', {
  xs: '',
  sm: '',
  md: '',
  lg: '',
})

const status = instance.findConnectedInstance('box-message-small')
const fields = instance.findConnectedInstances(
  (node) => node.codeConnectId() === 'building-blocks-summary-field',
)
const cta =
  instance.findConnectedInstance('button-text-default') ??
  instance.findConnectedInstance('button-text-on-intro')

function connectedExample(node: any) {
  if (node && node.type === 'INSTANCE') {
    return node.executeTemplate().example
  }
  return ''
}

const statusCode = connectedExample(status)
const field1 = connectedExample(fields[0])
const field2 = connectedExample(fields[1])
const field3 = connectedExample(fields[2])
const ctaCode = connectedExample(cta)
const thirdField = kind === 'organization' ? figma.code`<div class="col-sm-4">${field3}</div>` : ''
const columnClass = kind === 'organization' ? 'col-sm-4' : 'col-sm-6'

export default {
  example: figma.code`
    <div class="panel panel-cards panel-cards-default">
      <div class="cards-wrap panel-wrap">
        <div class="panel-heading"><h2 class="cards-text-heading">Dati</h2></div>
        ${statusCode}
        <div class="panel-body">
          <div class="row equalize-wrap">
            <div class="${columnClass}">${field1}</div>
            <div class="${columnClass}">${field2}</div>
            ${thirdField}
          </div>
        </div>
        <div class="panel-footer"><div class="btn-container clearfix mt-2">${ctaCode}</div></div>
      </div>
    </div>
  `,
  id: 'card-posteid-data',
  metadata: { nestable: true, props: { kind, breakpoint } },
}
