// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2141-4988
// source=kit_posteit_current/assets-da/core/css/dls/_forms.scss
// component=progress-bar/divider
import figma from 'figma'

// IL DIVISORE NON ESISTE NEL DOM. In Figma è un componente a sé — un trattino
// verticale che separa la barra dal segmento "extra" — ma nel DLS è uno
// PSEUDO-ELEMENTO del segmento extra:
//     .progress.progress-multiple .progress-bar.progress-bar-extra::before {
//         content: " "; height: 1rem; width: 1px;
//         background-color: #222427; position: absolute; left: -3px; top: -4px;
//     }
//     (_forms.scss 1831-1839)
// Non c'è nessun elemento da emettere: il trattino compare da solo quando c'è un
// `.progress-bar-extra`, ed è già incluso nell'output di
// progress-bar-blu-reale-extra.figma.ts.
//
// Emetto quindi stringa vuota. È l'unica risposta corretta: qualunque elemento
// io scrivessi sarebbe markup che nel kit non esiste, e in più raddoppierebbe il
// trattino disegnato dal CSS.
//
// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) IL COMPONENTE VA RIMOSSO. Il divisore non è un pezzo componibile: è una
//    decorazione che il CSS attacca al segmento extra. Averlo come componente
//    indipendente invita a posizionarlo a mano in Figma, mentre in codice
//    compare (o non compare) da solo. Va eliminato, e la sua presenza va
//    documentata come parte di `progress-bar/blu-reale-extra`.
// 2) Il componente non ha nessuna property, il che conferma il punto 1: non c'è
//    niente da configurare perché non c'è niente da emettere.
export default {
  example: figma.code``,
  id: 'progress-bar-divider',
  metadata: { nestable: true },
}
