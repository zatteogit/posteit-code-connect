// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2448-21952
// source=kit_posteit_current/pages/posteit-area/form-generic/vol-01.shtml
// component=building-blocks/accordion-header/closed/lg
import figma from 'figma'

const instance = figma.selectedInstance

// L'intestazione di uno step del wizard VOL, chiusa. Nel kit è il
// `.panel-title > a.accordion-toggle` dentro `.pills-wrap-accordion`, a sua
// volta dentro `.panel-group-pills` (vol-01.shtml righe 179-198; core.css
// 9682-9765).
const title = instance.getString('title')

// LA SPUNTA È IL SEGNO DELLO STEP COMPLETATO, non una decorazione: è
// `<span class="icon icon-success">` con `sprite.svg#010a-check-m`, e compare
// solo sugli step già validati. È anche l'unica cosa che distingue questa
// famiglia da `.building-blocks/accordion/item` — stessa classe, stesse righe
// di CSS, stesso markup, ma il building block la spunta non ce l'ha. L'ancora
// dice QUALE pezzo di kit modelli, non QUANTO: è la ragione per cui questi due
// atomi non sono doppioni e non sono stati ritirati.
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

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) IL NOME DEL COMPONENTE PORTA `lg`, MA NON È UN BREAKPOINT. Nel kit non
//    esiste nessuna regola responsive su `.accordion-toggle` dentro
//    `.panel-group-pills`: è la stessa intestazione a tutte le bande. È lo
//    stesso schema già segnalato su `square-controls/lg` e
//    `progress-bar/blu-stimato-25%` — una taglia nel nome che non è un asse.
// 2) IL LEGAME COL PANNELLO NON HA PROPERTY. `href="#collapseZero"`,
//    `aria-controls`, `data-parent="#accordion"` e l'`id` dell'intestazione
//    sono quattro riferimenti incrociati che fanno funzionare l'accordion:
//    senza, il toggle non apre nulla. Emetto segnaposto coerenti fra loro.
// 3) APERTO E CHIUSO SONO DUE COMPONENTI, non due valori di un asse
//    (`/closed/lg` e `/VOL/open/true`). Differiscono per `aria-expanded` e per
//    lo pseudo-elemento che ne discende: è un asse `state`, e due famiglie
//    parallele si pagano a ogni correzione.
export default {
  example: figma.code`
    <h2 id="step-01-h" class="panel-title">
      <a role="button" data-toggle="collapse" tabindex="0" class="accordion-toggle" data-parent="#accordion" href="#collapse-step-01" aria-expanded="false" aria-controls="collapse-step-01" title="${title}">${check}${title}</a>
    </h2>
  `,
  id: 'atom-accordion-header-closed-lg',
  metadata: {
    nestable: true,
    props: { hasCheck },
  },
}
