// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2287-5564
// source=kit_posteit_current/pages/ui-elements-components.shtml
// component=.atom/breadcrumbs-item
import figma from 'figma'

const instance = figma.selectedInstance

// Una voce del percorso di navigazione. Nel kit ha DUE forme
// (ui-elements-components.shtml righe 60-65):
//   - voce navigabile:  <li><a href="…" title="…"><span>Testo</span></a></li>
//   - voce corrente:    <li class="active" aria-current="page"><span>Testo</span></li>
// L'ultima non è un link, perché è la pagina in cui ci si trova già.
//
// `level` distingue le tre posizioni. `root` e `middle` producono lo STESSO
// markup — vedi DIVERGENZE punto 1. Tutti e tre i valori sono mappati: un valore
// non mappato diventerebbe `undefined` a runtime.
const level = instance.getEnum('level', {
  root: 'root',
  middle: 'middle',
  last: 'last',
})

const isLast = level === 'last'

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) `root` E `middle` PRODUCONO LO STESSO MARKUP. Nel kit la prima voce e quelle
//    intermedie sono `<li><a>` identici: la sola differenza reale è fra le voci
//    navigabili e l'ultima. Il separatore fra una voce e l'altra non è un
//    elemento ma uno pseudo-elemento del CSS, quindi nemmeno quello distingue la
//    radice. Le due varianti andrebbero unite, lasciando una BOOLEAN `current`.
// 2) MANCA L'ETICHETTA. Non c'è nessuna property TEXT per il testo della voce:
//    emetto un segnaposto. Serve una property `label`.
// 3) MANCA L'`href`. Anche il collegamento è per-istanza e senza property: emetto
//    `#`. Su un breadcrumb l'URL è il contenuto principale, quindi serve una
//    property TEXT.
// 4) LO `<span>` INTERNO È OBBLIGATORIO. Il kit avvolge sempre il testo in uno
//    `<span>`, sia dentro l'`<a>` sia nella voce corrente (righe 62 e 65): serve
//    al CSS per il troncamento (`breadcrumb-*-trim-*`). Lo emetto in entrambi i
//    casi.
export default {
  example: isLast
    ? figma.code`<li class="active" aria-current="page"><span>Pagina corrente</span></li>`
    : figma.code`<li><a href="#" title="Etichetta"><span>Etichetta</span></a></li>`,
  id: 'atom-breadcrumbs-item',
  metadata: {
    nestable: true,
    props: { level },
  },
}
