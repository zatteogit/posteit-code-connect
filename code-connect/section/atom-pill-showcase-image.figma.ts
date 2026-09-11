// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=11777-62
// source=kit_posteit_current/includes-da/object/pills-light-showcase-left.html
// component=.panel-showcase-image
import figma from 'figma'

const instance = figma.selectedInstance

// Il kit usa una coppia diversa per ciascun lato: 01a/01b a sinistra,
// 02a/02b a destra. Entrambe le source appartengono allo stesso «picture», e
// i quattro file esistono (`assets-da/publisher/img/prodotto/generic/`): sono
// DUE FOTOGRAFIE diverse, non due ritagli — diff medio 122,1 per canale, e
// `01a` e' 310x650 mentre `02a` e' 308x650. `pills-light-showcase-right.html`
// e' incluso da `brand`, `scheda-default` e dalla galleria.
//
// ⚠ L'ASSE E' STATO COMPLETATO NEL FILE, E IL TEMPLATE ERA RIMASTO INDIETRO.
// Fino al 04/09 il set aveva il solo valore `01`, e mappare `02` significava
// emettere markup per una variante inesistente: la chiave era morta e il gate
// degli enum la segnalava, quindi il template era stato ALLINEATO AL SET. Ora il
// set ha sei varianti e i due valori (verificato il 09/09 sugli `imageHash`:
// `asset=01` porta `f7f093c0` / `b9a0d3ca`, `asset=02` porta `33fc9bc8` /
// `98895757` — quattro immagini distinte, come i quattro file del kit). Il
// template torna a mapparli tutti e due.
//
// ⚠ E il difetto e' della classe «il gate lo trova in una direzione sola»: un
// template allineato a un set piu' povero resta verde mentre il set cresce, e a
// nominarlo e' stato il gate degli enum quando lo snapshot e' tornato fresco.
// La domanda di MODELLO resta aperta (RESIDUI.md §19-bis): qui l'asset e' un
// ASSE, su `pill-showcase` e' il CONTENUTO del nodo — due set descrivono lo
// stesso oggetto in due modi, e le 12 istanze di pagina usano il secondo.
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
