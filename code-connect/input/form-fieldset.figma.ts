// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=17985-1257
// source=kit_posteit_current/includes-da/object/forms-vol-example-00.html
// component=form-fieldset
import figma from 'figma'

const instance = figma.selectedInstance
const legendText = instance.getString('Legend')
const content = instance.getSlot('Content')
const separator = instance.getBoolean('separator')

// L'asse porta SOLO ciò che si vede; il markup invisibile è una property.
//
// `.sr-only` è `position:absolute; width:1px; clip:rect(0,0,0,0)`
// (bootstrap.css:1153): occupa zero spazio e non si vede. Sul canvas «legenda
// sr-only» e «nessuna legenda» sono indistinguibili, e due varianti che rendono
// identiche non sono due varianti — la differenza è di markup e di
// accessibilità, quindi il carrier è una property non visiva letta soltanto da
// qui. Stessa forma di `Is Link`.
//
// Nel kit: 42 legend `sr-only`, 7 `label-like`, e 10 fieldset senza nessuna
// legend — quei dieci sono un difetto del kit, non una terza forma da
// modellare (CENSIMENTO.md §29). Per questo `sr-only` ha default TRUE: il caso
// accessibile è quello normale, e spegnerlo è una scelta esplicita.
const legendVisibile = instance.getEnum('legend', {
  'label-like': true,
  hidden: false,
})
const srOnly = instance.getBoolean('sr-only')

const legendMarkup =
  legendVisibile || srOnly
    ? `<legend class="${legendVisibile ? 'label-like' : 'sr-only'}">${legendText}</legend>`
    : ''

export default {
  example: figma.code`
    <fieldset${separator ? ' class="separator"' : ''}>
      ${legendMarkup}
      ${content}
    </fieldset>
  `,
  id: 'form-fieldset',
  metadata: {
    nestable: true,
    props: { legend: legendVisibile, separator, 'sr-only': srOnly },
  },
}
