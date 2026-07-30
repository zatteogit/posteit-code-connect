// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=10700-13707
// source=kit_posteit_current/assets-da/core/css/dls/_forms.scss
// component=.atom/divider/separator
import figma from 'figma'

// Componente senza property.
// Nel kit il separatore è `hr.separator` (_forms.scss riga 25). Esiste anche
// `fieldset.separator`, ma è l'uso dentro i form: qui l'atomo è la riga.
export default {
  example: figma.code`<hr class="separator">`,
  id: 'atom-divider-separator',
  metadata: { nestable: true },
}
