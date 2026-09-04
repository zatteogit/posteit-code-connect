// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=11777-62
// source=kit_posteit_current/includes-da/object/pills-light-showcase-left.html
// component=.pill-showcase-image
import figma from 'figma'

const instance = figma.selectedInstance

// Il kit usa una coppia diversa per ciascun lato: 01a/01b a sinistra,
// 02a/02b a destra. Entrambe le source appartengono allo stesso «picture», e
// i quattro file esistono (`assets-da/publisher/img/prodotto/generic/`): sono
// DUE FOTOGRAFIE diverse, non due ritagli — diff medio 122,1 per canale, e
// `01a` e' 310x650 mentre `02a` e' 308x650. `pills-light-showcase-right.html`
// e' incluso da `brand`, `scheda-default` e dalla galleria.
//
// ⚠ MA QUESTO SET NE MODELLA UNO SOLO: l'asse `asset` ha il solo valore `01`,
// e mappare `02` significava emettere markup per una variante che non esiste —
// la chiave era morta e il gate degli enum la segnalava. Non e' un difetto di
// resa: il set vive in un `sample tray` (arredo della documentazione) e ha
// ZERO istanze di pagina. Le pagine usano `pill-showcase`, dove l'asset non e'
// un asse ma il CONTENUTO del nodo, e infatti le due posizioni portano due
// `imageHash` diversi su tutte e quattro le bande (verificato il 04/09 su
// `brand` e `scheda-default`). Se un domani l'asse va completato, la misura e'
// qui: v. RESIDUI.md.
const asset = instance.getEnum('asset', {
  '01': '01',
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
