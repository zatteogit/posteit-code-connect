// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=17311-91
// source=kit_posteit_current/includes-da/object/tgposte-floating.html
// component=.atom/floating-tgposte
import figma from 'figma'

export default {
  example: figma.code`
    <div class="floating-tgposte">
      <a href="#" class="tgposte-link" title="TG Poste">
        <span class="sr-only">TG Poste</span>
      </a>
    </div>
  `,
  id: 'atom-floating-tgposte',
  metadata: { nestable: true },
}
