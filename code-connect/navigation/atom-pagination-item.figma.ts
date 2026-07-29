// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2250-10234
// source=kit_posteit_current/pages/posteit-area/private/myposte/bpol/conti.shtml
// component=.atom/pagination/item
import figma from 'figma'

const instance = figma.selectedInstance

// Il numero di una pagina: nel kit è `<li><a title="…" href="#">2</a></li>`,
// con `class="active"` sul <li> della pagina corrente (conti.shtml righe
// 1152-1156).
//
// `hover` è la pseudo-classe e non ha classe dedicata. Tutti e tre i valori sono
// mappati: un valore non mappato diventerebbe `undefined` a runtime.
const isActive = instance.getEnum('state', {
  default: false,
  hover: false,
  active: true,
})

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) MANCA IL NUMERO. Non c'è nessuna property TEXT: emetto un segnaposto. È
//    l'unico contenuto dell'elemento, quindi la property più necessaria.
// 2) LA PAGINA CORRENTE NON È ANNUNCIATA. Nel kit il `<li class="active">` non
//    porta `aria-current="page"`: uno screen reader legge "2" come un link
//    qualsiasi, senza sapere che è la pagina in cui si trova. Lo emetto — è
//    l'idioma corretto e il kit lo usa già sui breadcrumb (ui-elements-components.shtml
//    riga 65) — e segnalo che al kit va aggiunto.
// 3) IL `title` DEL LINK NEL KIT È "lorem ipsum" su TUTTE le pagine
//    (righe 1152-1156): un segnaposto rimasto in produzione. Emetto un testo
//    sensato ("Vai alla pagina N"), che è ciò che serve davvero, e segnalo il
//    problema nel kit.
// 4) L'`href` è per-istanza e non ha property: emetto `#`.
export default {
  example: figma.code`<li${isActive ? ' class="active"' : ''}><a title="Vai alla pagina 1" href="#"${
    isActive ? ' aria-current="page"' : ''
  }>1</a></li>`,
  id: 'atom-pagination-item',
  metadata: {
    nestable: true,
    props: { active: isActive },
  },
}
