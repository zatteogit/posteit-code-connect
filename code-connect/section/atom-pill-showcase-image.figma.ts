// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=11777-62
// source=kit_posteit_current/includes-da/object/pills-light-showcase-left.html
// component=.atom/pill-showcase/image
import figma from 'figma'

const instance = figma.selectedInstance

// Il kit usa una coppia diversa per ciascun lato: 01a/01b a sinistra,
// 02a/02b a destra. Entrambe le source appartengono allo stesso <picture>.
const asset = instance.getEnum('asset', {
  '01': '01',
  '02': '02',
})

// `preview` sceglie soltanto quale ritaglio mostra Figma. Nel DOM è la media
// query delle due <source> a decidere, quindi tutti i valori emettono lo stesso
// markup e sono mappati per restare definiti nei metadata.
const preview = instance.getEnum('preview', {
  desktop: '',
  mobile: '',
})

// `focus` governa il carrier `.main-pills-showcase`, non il picture. Il parent
// pill-showcase legge questa property annidata e la traduce in `mode-img-*`.
const focus = instance.getEnum('focus', {
  top: 'top',
  center: 'center',
  bottom: 'bottom',
})

const PUBLISHER = '/assets-da/publisher/img/prodotto/generic'

export default {
  example: figma.code`
    <picture>
      <source media="(max-width: 767px)" srcset="${PUBLISHER}/pills-showcase-${asset}b.jpg" type="image/jpeg">
      <source media="(min-width: 768px)" srcset="${PUBLISHER}/pills-showcase-${asset}a.jpg" type="image/jpeg">
      <img loading="lazy" src="${PUBLISHER}/pills-showcase-${asset}a.jpg" alt="">
    </picture>
  `,
  id: 'atom-pill-showcase-image',
  metadata: {
    nestable: true,
    props: { asset, preview, focus },
  },
}
