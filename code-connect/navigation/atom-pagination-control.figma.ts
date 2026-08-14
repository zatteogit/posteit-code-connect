// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2250-10390
// source=kit_posteit_current/pages/posteit-area/private/myposte/bpol/conti.shtml
// component=.atom/pagination/control
import figma from 'figma'

const instance = figma.selectedInstance

// I controlli precedente/successiva: nel kit sono
//   <li><a title="…" href="#" aria-label="Pagina precedente" class="pagination-prev">
//         <span aria-hidden="true" tabindex="-1">«</span></a></li>
// (conti.shtml righe 1145-1150 e 1157-1161).
//
// Entrambi i valori sono mappati: un valore non mappato diventerebbe `undefined`
// a runtime.
const controlClass = instance.getEnum('versus', {
  back: 'pagination-prev',
  forwards: 'pagination-next',
})

const controlLabel = instance.getEnum('versus', {
  back: 'Pagina precedente',
  forwards: 'Prossima pagina',
})

// Lo stato. `pagination-disabled` sta sull'<a>, non sul <li>
// (`.pagination > li > a.pagination-disabled`, core.css 11489-11499: testo
// #909194 e `cursor: not-allowed`), ed è lo stato del controllo «precedente»
// alla prima pagina. Vedi DIVERGENZE punto 3, ora chiuso.
const state = instance.getEnum('state', {
  default: 'default',
  disabled: 'disabled',
})
const isDisabled = state === 'disabled'

// Le virgolette caporali sono il glifo che il kit usa come freccia. Sono
// `aria-hidden` perché il nome accessibile lo dà l'`aria-label` sull'<a>.
const glyph = instance.getEnum('versus', {
  back: '&laquo;',
  forwards: '&raquo;',
})

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) NEL KIT LA FRECCIA È UN CARATTERE, NON UN'ICONA. Il componente dichiara fra
//    le dipendenze `dettaglio/011a-double-arrow-back-ios-m` e
//    `…-forward-ios-m`, cioè due icone dello sprite; il kit usa i glifi `«` e `»`
//    in uno `<span aria-hidden="true">`. Non risolvo quindi le istanze figlie:
//    emetterebbero un `<svg>` che nel kit non esiste. Va deciso da che parte
//    allineare — le icone dello sprite sarebbero più coerenti col resto della
//    libreria, ma richiedono di cambiare il DLS.
// 2) MANCANO I CONTROLLI "PRIMA" E "ULTIMA". Il kit ha anche
//    `.pagination-first` e `.pagination-last` con le etichette testuali "Prima" e
//    "Ultima" (righe 1137-1143 e 1162-1168), nascosti con `class="hide"` sul
//    <li>. La variante `versus` ha solo due valori: servono `first` e `last`.
// 3) ~~LO STATO DISABILITATO NON È MODELLATO~~ CHIUSO. L'asse `state`
//    (`default | disabled`) c'è, e da oggi il template lo legge: la property
//    esisteva già e questa riga di divergenza era diventata falsa senza che
//    nessuno se ne accorgesse — leggere MENO di quanto il componente dichiara
//    non produce nessun errore. Resta il difetto del kit: `pagination-disabled`
//    è solo vernice, l'`<a href="#">` rimane focalizzabile e cliccabile, e non
//    porta né `disabled` né `aria-disabled`.
// 4) `tabindex="-1"` SULLO SPAN è nel kit ma è inutile: uno `<span>` non è
//    focalizzabile e l'attributo non fa nulla. Lo riproduco per fedeltà, ma
//    andrebbe tolto dal kit.
// 5) `versus` è un nome poco chiaro (e non è una parola italiana né inglese
//    d'uso): meglio `direction`.
export default {
  example: figma.code`<li><a title="${controlLabel}" href="#" aria-label="${controlLabel}" class="${controlClass}${isDisabled ? ' pagination-disabled' : ''}"><span aria-hidden="true" tabindex="-1">${glyph}</span></a></li>`,
  id: 'atom-pagination-control',
  metadata: {
    nestable: true,
    props: { direction: controlClass, state, disabled: isDisabled },
  },
}
