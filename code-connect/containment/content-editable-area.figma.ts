// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=17985-401
// source=kit_posteit_current/changelog.txt
// component=.content-editable-area
import figma from 'figma'

const instance = figma.selectedInstance
const content = instance.getSlot('Content')

// `box-editable-area` segnala un confine editoriale. Il kit non dimostra da
// solo la whitelist del WYSIWYG: per questo il relativo SLOT Figma suggerisce
// componenti preferiti ma non li rende esclusivi.
export default {
  example: figma.code`<div class="box-editable-area">${content}</div>`,
  id: 'content-editable-area',
  metadata: { nestable: true },
}
