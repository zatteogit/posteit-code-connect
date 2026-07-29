// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2442-24159
// source=kit_posteit_current/assets-da/core/css/dls/_base-element.scss
// component=.atom/tab/line
import figma from 'figma'

// LA LINEA NON ESISTE NEL DOM. In Figma è un componente a sé, ma nel DLS sono
// DUE pseudo-elementi, e nessuno dei due è un elemento:
//   - il filetto grigio sotto tutta la barra:
//       .default-nav-tabs-container::after { content: " "; height: 0.063rem;
//           width: calc(100% - 6px); background-color: $color_neutral_80 }
//       (_base-element.scss 3119-3129)
//   - l'indicatore blu sotto la tab attiva:
//       .default-nav-tabs>li.active::after { content: " "; height: 0.2rem;
//           background-color: #0047bb; border-radius: 8px 8px 0 0 }
//       (_base-element.scss 3139-3149)
// Il primo lo porta con sé il contenitore emesso da `tab/tab`, il secondo
// compare da solo quando il <li> ha la classe `active`.
//
// Emetto quindi stringa vuota. È l'unica risposta corretta: qualunque elemento
// io scrivessi sarebbe markup che nel kit non esiste, e si sommerebbe alle due
// linee già disegnate dal CSS.
//
// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) IL COMPONENTE VA RIMOSSO. La linea non è un pezzo componibile: è
//    decorazione che il CSS attacca al contenitore e alla tab attiva. Averla come
//    componente indipendente invita a posizionarla a mano in Figma, mentre in
//    codice compare da sola. Stesso caso di `progress-bar/divider` nella page
//    Feedback.
// 2) IL COMPONENTE CONFONDE DUE COSE DIVERSE: il filetto di base, che c'è
//    sempre, e l'indicatore della tab attiva, che si sposta. Se proprio deve
//    restare in Figma, vanno separati — ma la soluzione giusta è che entrambi
//    siano una proprietà visiva di `tab/tab` e di `.atom/tab/tab-item`.
export default {
  example: figma.code``,
  id: 'atom-tab-line',
  metadata: { nestable: true },
}
