// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=15217-208
// source=kit_posteit_current/includes-da/header/navbar-content-default-logged.html
// component=profile-completion-ring
// L'anello del kit è `.circle-progress` dentro `.icon-circle-progress` (riga 60 del source):
// `progress-profile-level` non è una classe del kit (RESIDUI §55, 25/09).
import figma from 'figma'
export default { example: figma.code`<span class="circle-progress" style="--p1:75%;--p2:25%;"></span>`, id: 'atom-profile-completion-ring', metadata: { nestable: true } }
