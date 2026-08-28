// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2442-24153
// source=kit_posteit_current/pages/posteit-area/private/myposte/bpol/conti.shtml
// component=.atom/tab/tab-item
import figma from 'figma'

const instance = figma.selectedInstance

// Una linguetta della barra tab: nel kit è un `<li>` con dentro un `<a>` che
// porta gli attributi Bootstrap del tab (`data-toggle="tab"`, `aria-controls`,
// `href` al pannello) — conti.shtml righe 445-451.
//
// `selected` è la classe `active` sul <li>, ed è anche ciò che fa comparire
// l'indicatore blu, disegnato dallo pseudo-elemento
// `.default-nav-tabs>li.active::after` (_base-element.scss 3139-3149): non c'è
// nessun elemento "linea" da aggiungere — vedi atom-tab-line.figma.ts.
// Tutti e tre i valori sono mappati: un valore non mappato diventerebbe
// `undefined` a runtime.
// `hover` (aggiunto in Figma il 27/08) e' la pseudo-classe `.nav-tabs > li > a:hover`
// (#0047BB -> #4270E4): non ha classe, e non e' `active` — nella cascata
// `.active` batte `:hover`, quindi le due rese si escludono ed e' corretto che
// stiano sullo stesso asse.
const isActive = instance.getEnum('tab state', {
  default: false,
  selected: true,
  hover: false,
})

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) MANCA L'ETICHETTA. Non c'è nessuna property TEXT per il testo della
//    linguetta, che è l'unica cosa che l'utente legge. Emetto un segnaposto.
//    Serve una property `label`.
// 2) MANCA L'ICONA. Nel kit ogni tab ha uno `<span class="icon me-1">` con un
//    simbolo dello sprite prima del testo (conti.shtml righe 446-451). In Figma
//    il componente non dichiara nessuna INSTANCE_SWAP: le tab disegnate sono di
//    solo testo. Non la emetto, ma le due parti vanno allineate — o il kit toglie
//    le icone, o Figma le aggiunge.
// 3) GLI ID DI AGGANCIO SONO PER-ISTANZA e non hanno property: `id` sul <li>,
//    `href` e `aria-controls` verso il pannello. Li emetto come segnaposto
//    (`tab-01`), da sostituire in integrazione — senza, il tab non apre nulla.
//    Serve una property TEXT `tab-id`.
// 4) MANCA LO STATO DISABILITATO, che il DLS gestisce (`.nav-tabs>li.disabled`
//    è una convenzione Bootstrap): se serve, va modellato.
// 5) `tab state` è un nome con lo spazio: da rinominare `state`, coerentemente
//    con il resto della libreria.
export default {
  example: figma.code`<li id="ctrl-tab-01"${
    isActive ? ' class="active"' : ''
  }><a href="#tab-01" aria-controls="tab-01" data-toggle="tab" title="Etichetta">Etichetta</a></li>`,
  id: 'atom-tab-tab-item',
  metadata: {
    nestable: true,
    props: { selected: isActive },
  },
}
