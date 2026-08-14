// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=12579-46
// source=kit_posteit_current/pages/posteit/home.shtml
// component=.atom/skip-link
import figma from 'figma'

const instance = figma.selectedInstance

// Un link di salto: la prima cosa che incontra chi naviga da tastiera, e il
// modo di non riattraversare tutta l'intestazione a ogni pagina. Nel kit sta
// dentro `<nav id="skiplink" aria-label="Navigazione di pagina">` (home.shtml
// righe 9-15), in un `<ul>` di tre voci.
//
// A RIPOSO NON ESISTE, e non è un modo di dire: `.sr-only-focusable-abs`
// (core.css 1472-1487) lo mette a `z-index: -1` e `opacity: 0`, cioè DIETRO lo
// sfondo del body. Solo `:focus` lo porta a `z-index: 1044` e `opacity: 1`.
// Per questo il componente non ha uno stato «enabled» da modellare: la resa
// disegnata è quella focalizzata, ed è l'unica.
const label = instance.getString('Label')

// ⚠ IL `<button>` NON STA NEL MARKUP: LO SCRIVE IL JS. Cercando `skip-link`
// nei 54 file del kit si trovano 169 `<a>` e **zero** `<button>`, e da lì si
// concluderebbe che `tipo=azione` è una variante inventata. È il contrario:
// `triggerHelpLink()` (utilita.js 1008-1032) inserisce
// `<button id="skipBtnHelp">Apri la barra di assistenza</button>` e
// `<button id="skipMenu">Apri il menu</button>`, ci ricopia **tutti gli
// attributi dell'`<a>` tranne `href`** — quindi le classi restano — e poi
// RIMUOVE i due `<a>`. Nel DOM reso, che è il criterio di questo progetto, le
// voci «help» e «menu» sono bottoni e non link.
//
// Ne discende la forma emessa: `tipo=azione` non ha `href` (non è una
// destinazione, apre un pannello sovrapposto) e porta l'id che il JS gli dà,
// perché è su quello che il kit aggancia il `click` che a sua volta preme
// l'`offcanvas-toggle`. `tipo=link` è il salto vero e proprio.
const tipo = instance.getEnum('tipo', {
  link: 'link',
  azione: 'azione',
})

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) L'ANCORA NON HA PROPERTY. Un link di salto è definito dalla sua
//    destinazione — `#accessibility-anchor`, `#footer` — e in Figma non c'è
//    nessuna property per l'`href`. Emetto `#accessibility-anchor`, che è la
//    voce presente su tutte e 54 le pagine. Serve una property TEXT.
// 2) `tabindex="0"` È SOLO SUL PRIMO. Nel kit il primo link porta
//    `tabindex="0"` e gli altri due no (56 occorrenze contro 113): è
//    ridondante — un `<a href>` è già focalizzabile — ma è una differenza
//    reale fra le voci, e in Figma non c'è. Non lo emetto.
// 3) QUALE BOTTONE, NON SOLO CHE È UN BOTTONE. `tipo=azione` copre due casi
//    che il JS tiene distinti, `skipBtnHelp` e `skipMenu`, con etichette e
//    bersagli diversi. Emetto il primo, che è quello presente ovunque; se
//    servono entrambi, l'asse deve avere tre valori e non due.
// 4) IL TESTO DELLE VOCI NON È COSTANTE NEL KIT, ed è un difetto del kit:
//    50 pagine dicono «Passa al contenuto», 3 «Passa al contenuto principale»
//    e 1 «Vai al contenuto principale». Emetto la property, così Figma resta
//    la fonte, ma la disomogeneità va segnalata a chi mantiene il kit.
export default {
  example:
    tipo === 'azione'
      ? figma.code`<li><button id="skipBtnHelp" class="skip-link sr-only-focusable-abs">${label}</button></li>`
      : figma.code`<li><a class="skip-link sr-only-focusable-abs" href="#accessibility-anchor">${label}</a></li>`,
  id: 'atom-skip-link',
  metadata: {
    nestable: true,
    props: { tipo },
  },
}
