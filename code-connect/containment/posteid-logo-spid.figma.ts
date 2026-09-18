// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=18462-11807
// source=kit_posteit_current/pages/posteit-area/iniziative/posteid/posteid.shtml
// component=.posteid-logo-spid
// ⚠ RIPUNTATO il 06/09. Il nodo 15960:4452 e' un FANTASMA (esiste, non sta su nessuna
// page viva) e il gemello vivo porta lo stesso nome, dentro il proprio sample tray su
// Containment. Contratto identico: nessuna property di qua, nessuna di la' — questo
// template non ne legge nemmeno una.
import figma from 'figma'

export default {
  example: figma.code`
    <img alt="lorem ipsum" class="p-4" src="/pages/posteit-area/iniziative/posteid/img/logo-spid.png" srcset="/pages/posteit-area/iniziative/posteid/img/logo-spid@2x.png 2x">
  `,
  id: 'posteid-logo-spid',
  metadata: { nestable: true },
}
