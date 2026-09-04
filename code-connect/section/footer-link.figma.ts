// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=18086-4848
// source=kit_posteit_current/includes-da/footer/footer-content-info.html
// component=footer-link
import figma from 'figma'

const instance = figma.selectedInstance
// ⚠ IL SET DICHIARA LA SOLA «Label»: il template leggeva anche «Href» e
// «Title», che non esistono, e `getString` su una property inesistente torna
// `undefined` — il markup emesso era `«a href="undefined" title="undefined"»`.
// Valido, plausibile a colpo d'occhio, e sbagliato.
// Nel kit quei due valori non sono modellati nemmeno li': l'href e' `#` su
// tutti i link del footer (footer-content-info.html) e il title ripete
// l'etichetta. Si emette quello, e la divergenza sta scritta qui.
const label = instance.getString('Label')

export default {
  example: figma.code`<li><a href="#" title="${label}">${label}</a></li>`,
  id: 'footer-link',
  metadata: { nestable: true },
}
