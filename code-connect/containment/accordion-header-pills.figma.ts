// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2448-21952
// source=kit_posteit_current/pages/posteit-area/form-generic/vol-01.shtml
// component=accordion-header-pills
import figma from 'figma'

const instance = figma.selectedInstance

// L'intestazione di uno step del wizard VOL. Nel kit è il `.panel-heading` di
// un `.panel-pills` (core.css:9690-9697) col `.panel-title > a.accordion-toggle`
// dentro `.pills-wrap-accordion` (vol-01.shtml righe 179-198; core.css
// 9682-9765). Bordo, raggio e ombra del pannello NON sono suoi: li porta
// l'ospite, cioè l'istanza di `panel` che lo tiene nello slot `Content`.
const title = instance.getString('title')

// LA SPUNTA È IL SEGNO DELLO STEP COMPLETATO, non una decorazione: è
// `<span class="icon icon-success">` con `sprite.svg#010a-check-m`, e compare
// solo sugli step già validati. Reso: 24x34, fill #006d36.
//
// ⚠ NON È PIÙ LA COSA CHE DISTINGUE QUESTA FAMIGLIA DA `accordion-item`: la
// spunta ce l'ha anche l'item, dal 04/09 (`has check`). A distinguerli è il
// LIVELLO, misurato il 18/09: qui il `.panel-heading` (84, padding 24/32 e
// 24/16 a xs, titolo 24/36), là l'item intero con il proprio bordo e il toggle
// 16/20, che è la geometria dell'accordion STANDARD. L'ancora dice QUALE pezzo
// di kit modelli, non a quale LIVELLO della cascata lo modelli — e due
// componenti con la stessa ancora possono stare a due livelli diversi.
const hasCheck = instance.getBoolean('has check icon')

const SPRITE = '/assets-da/core/img/iconset/sprite.svg'
const check = hasCheck
  ? figma.code`<span class="icon icon-success"><svg viewBox="0 0 24 24"><use xlink:href="${SPRITE}#010a-check-m"></use></svg></span> `
  : ''

// IL «+» E IL «−» NON SONO NEL MARKUP: sono uno pseudo-elemento del toggle che
// cambia con `aria-expanded`. Chiuso è `+`, aperto `−`. Non c'è nulla da
// emettere: quello che si emette è `aria-expanded="false"`, che è ciò che lo
// governa — ed è anche l'attributo che dice a uno screen reader se lo step è
// aperto.

// DIVERGENZE FIGMA/CODICE.
// 1) ~~IL NOME PORTA `lg`, CHE NON È UN BREAKPOINT~~ — SANATA il 18/09: il
//    componente si chiama ora `accordion-header-pills`. Anche `closed` è
//    caduto, e per una ragione misurata: 4 delle 8 istanze vive scambiano il
//    `−`, cioè metà di loro NON è chiusa.
// 2) IL LEGAME COL PANNELLO NON HA PROPERTY. `href="#collapseZero"`,
//    `aria-controls`, `data-parent="#accordion"` e l'`id` dell'intestazione
//    sono quattro riferimenti incrociati che fanno funzionare l'accordion:
//    senza, il toggle non apre nulla. Emetto segnaposto coerenti fra loro.
// 3) ⚠ L'APERTO E IL CHIUSO SI DISTINGUONO PER UNO SWAP, NON PER UNA PROPERTY,
//    e questo template non lo può leggere: emette `aria-expanded="false"` su
//    tutte le istanze, quindi sulle quattro che portano `020a-minus-m` (il
//    pannello aperto di `vol-01`, una per banda) l'attributo esce SBAGLIATO.
//    Il carrier giusto sarebbe un asse `state` con i due indicatori legati a
//    `visible`; rifarlo ora obbligherebbe le 8 istanze vive a perdere lo swap
//    (`resetOverrides` annulla uno `swapComponent`), quindi la divergenza è
//    dichiarata qui e non corretta a occhio. Misura del 18/09, RESIDUI 14-sexies.
export default {
  example: figma.code`
    <h2 id="step-01-h" class="panel-title">
      <a role="button" data-toggle="collapse" tabindex="0" class="accordion-toggle" data-parent="#accordion" href="#collapse-step-01" aria-expanded="false" aria-controls="collapse-step-01" title="${title}">${check}${title}</a>
    </h2>
  `,
  id: 'accordion-header-pills',
  metadata: {
    nestable: true,
    props: { hasCheck },
  },
}
