// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2442-24153
// source=kit_posteit_current/pages/posteit-area/private/myposte/bpol/conti.shtml
// component=building-blocks/tab/tab-item
import figma from 'figma'

const instance = figma.selectedInstance
const label = instance.getString('Label')
const target = instance.getString('Target')
const controlId = instance.getString('Control ID')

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

// DIVERGENZE FIGMA/CODICE residue.
// 1) MANCA L'ICONA. Nel kit ogni tab ha uno `<span class="icon me-1">` con un
//    simbolo dello sprite prima del testo (conti.shtml righe 446-451). In Figma
//    il componente non dichiara nessuna INSTANCE_SWAP: le tab disegnate sono di
//    solo testo. Non la emetto, ma le due parti vanno allineate — o il kit toglie
//    le icone, o Figma le aggiunge.
// 2) MANCA LO STATO DISABILITATO, che il DLS gestisce (`.nav-tabs>li.disabled`
//    è una convenzione Bootstrap): se serve, va modellato.
// 3) `tab state` è un nome con lo spazio: da rinominare `state`, coerentemente
//    con il resto della libreria.
export default {
  example: figma.code`<li id="${controlId}"${
    isActive ? ' class="active"' : ''
  }><a href="#${target}" aria-controls="${target}" data-toggle="tab" title="${label}">${label}</a></li>`,
  id: 'atom-tab-tab-item',
  metadata: {
    nestable: true,
    props: { label, target, controlId, selected: isActive },
  },
}
