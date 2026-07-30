// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=10706-52
// source=kit_posteit_current/assets-da/core/css/dls/_base-element.scss
// component=.atom/tag
import figma from 'figma'

const instance = figma.selectedInstance

const label = instance.getString('tag-label')

// Corrispondenza 1:1 con le classi del DLS (righe 3048-3106).
// `base` è il tag senza modificatore.
const toneClass = instance.getEnum('tone', {
  base: '',
  recommended: 'tag-recommended',
  success: 'tag-success',
  warning: 'tag-warning',
  danger: 'tag-danger',
  info: 'tag-info',
  evidence: 'tag-evidence',
})

const classes = ['tag', toneClass].filter(Boolean).join(' ')

// La size nel kit è un'utility a parte (fs-extrasmall / fs-small) applicata dal
// contesto, non una property del tag: non va emessa qui.
export default {
  example: figma.code`<span class="${classes}">${label}</span>`,
  id: 'atom-tag',
  metadata: {
    nestable: true,
    props: { tone: toneClass },
  },
}
