// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=17308-130094
// source=kit_posteit_current/includes-da/header/header-content-fedbar.html
// component=logo-tg-poste
//
// Il marchio TG Poste nella fedbar: sta su 37 pagine (`header-content-fedbar.html:29`
// e il gemello `-logged.html:36`, l'unico incluso da `appuntamenti-home`). Nel kit
// la voce testuale «TG Poste» accanto al marchio e' COMMENTATA, quindi rende solo
// l'immagine. ⚠ `src` e `srcset` puntano tutti e due all'@2x — e' il markup del kit,
// non un refuso di questo template.
import figma from 'figma'

export default {
  example: figma.code`<img alt="TG Poste" src="/assets-da/core/img/loghi/logo-tg-poste@2x.png" srcset="/assets-da/core/img/loghi/logo-tg-poste@2x.png 2x" class="logo-tgposte">`,
  id: 'logo-tg-poste',
  metadata: { nestable: true },
}
