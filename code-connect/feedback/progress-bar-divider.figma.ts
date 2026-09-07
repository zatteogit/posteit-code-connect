// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2141-4988
// source=kit_posteit_current/assets-da/core/css/dls/_forms.scss
// component=.progress-bar-divider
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
// CONTRATTO FIGMA/CODICE — componente documentale, non componibile.
// Il divisore deve restare visibile in Figma per specificare la resa dello stato
// extra, anche se nel DOM è un pseudo-elemento. Non va posato autonomamente in
// una composizione: l'unica istanza live è già figlia di
// `progress-bar/blu-reale-extra`. L'assenza di property è quindi corretta: non
// c'è niente da configurare né da emettere. Decisione mediata e registrata in
// MEDIAZIONE-FIGMA.md, sezione «Descrizioni (la correzione mediata di A1)».
export default {
  example: figma.code``,
  id: 'progress-bar-divider',
  metadata: { nestable: true },
}
