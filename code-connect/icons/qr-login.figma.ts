// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=16876-108411
// source=kit_posteit_current/pages/posteit-area/login/login.shtml
// component=qr-login
import figma from 'figma'

// Il codice QR del pannello destro di `login`. Nel kit e' un <img> a dimensione
// naturale, centrato dalle utility (`login.shtml` riga 179).
//
// ⚠ IL KIT LO SCRIVE DUE VOLTE, E LE DUE VERSIONI DIVERGONO: in
// `includes-da/object/pills-light-login.html` (riga 74) l'immagine ha DUE
// attributi `class` — il secondo viene ignorato dal parser — e non ha `srcset`.
// Quell'include pero' NON E' INCLUSO DA NESSUNA PAGINA: la forma di produzione
// e' quella di `login.shtml`, ed e' questa che il template emette. La regola
// dell'ancora vale sugli include come sulle classi.
export default {
  example: figma.code`<img class="img-responsive mt-4 mb-4 center-block" src="/assets-da/app/login/img/qr-login.png" srcset="/assets-da/app/login/img/qr-login@2x.png 2x" alt="Ipsum sed iusdem">`,
  id: 'qr-login',
  metadata: { nestable: true },
}
