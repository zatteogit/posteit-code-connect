// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=13279-1441
// source=kit_posteit_current/includes-da/header/header-content-fedbar.html
// component=.atom/top-menu-action
import figma from 'figma'

const instance = figma.selectedInstance

// Un'azione della fedbar: icona 24 sopra, etichetta 16/32 semibold accanto
// (`.fedbar-object`, core.css 8249-8258 base, 8334-8336 login).
const etichetta = instance.getString('Etichetta')

// ⚠ IL TAG CAMBIA COL VALORE, e non è una preferenza stilistica: cambia cosa
// fa l'elemento.
//   azione -> `<button class="fedbar-object offcanvas-toggle">` che apre un
//             pannello laterale: porta `aria-controls`, `aria-expanded` e
//             `aria-haspopup`, e resta nella pagina (riga 47);
//   login  -> `<a href="/…/login.shtml" class="fedbar-object">` che è una
//             navigazione vera (riga 59).
// Un `<a>` che apre un pannello e un `<button>` che naviga sono entrambi
// sbagliati, e per gli assistivi in modo diverso: il primo promette una
// destinazione, il secondo la nega.
const tipo = instance.getEnum('type', {
  azione: 'azione',
  login: 'login',
})
const isLogin = tipo === 'login'

// L'ICONA È UN'ISTANZA, non un glifo cablato: la risolvo dallo swap. Nel kit
// è `028a-help-m` per l'assistenza e `027a-account-circle-m` per il login.
const iconSwap = instance.getInstanceSwap('Icona')
let iconId = isLogin ? '027a-account-circle-m' : '028a-help-m'
if (iconSwap && iconSwap.type === 'INSTANCE') {
  const ccId = iconSwap.codeConnectId()
  if (ccId && ccId.indexOf('icon-') === 0) iconId = ccId.slice(5)
}

// ⚠ `label` NON DICE «mostra l'etichetta»: dice a QUALI BANDE si vede, e le due
// varianti rispondono in modo diverso. Nel kit l'etichetta c'è sempre nel
// markup — è il testo accessibile — e a nasconderla sono le classi `sr-*-only`,
// che la lasciano leggibile agli assistivi e la tolgono alla vista:
//   azione -> `sr-xs-only sr-sm-only sr-md-only`, cioè visibile SOLO a lg;
//   login  -> `sr-xs-only`, cioè visibile da sm in su.
// Per questo in Figma non basta una variabile per modo: ne servono due, legate
// alla property. E per questo il booleano qui non governa la presenza del
// testo ma solo quali classi accompagnarlo.
const mostraEtichetta = instance.getBoolean('label')
const classiEtichetta = isLogin ? 'fedbar-object-login sr-xs-only' : 'sr-xs-only sr-sm-only sr-md-only'

const SPRITE = '/assets-da/core/img/iconset/sprite.svg'
const glifo = figma.code`<span class="icon"><svg focusable="false"><title>${etichetta}</title><use xlink:href="${SPRITE}#${iconId}"></use></svg></span>`
const label = figma.code`<span class="obj-label"><span class="${classiEtichetta}">${etichetta}</span></span>`

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) IL BERSAGLIO DELL'AZIONE NON HA PROPERTY. `aria-controls` e
//    `data-menu-pnl` dicono QUALE pannello si apre, ed è l'unica cosa che
//    distingue un'azione dall'altra. Emetto quelli dell'assistenza.
// 2) L'`href` DEL LOGIN NON HA PROPERTY: emetto quello del kit.
// 3) L'ALTEZZA 38 È DICHIARATA DAL KIT, non derivata dal contenuto — e i
//    padding sono diversi fra le due varianti (10 per l'azione, 6/10 per il
//    login). È modellato, ma è il tipo di numero che chi ricostruisce dal
//    disegno ricalcola e sbaglia.
// 4) IL TERZO PADDING DEL KIT NON È QUI. `:has(.icon-circle-progress)` porta
//    `6px 8px` (core.css 8338-8340) ed è il bollino dell'utente loggato, che
//    ha già il suo atomo `.atom/user`: va avvolto in un contenitore con quel
//    padding, non modellato su questo componente.
export default {
  example: isLogin
    ? figma.code`<li><a href="/pages/posteit-area/login/login.shtml" class="fedbar-object" title="Accedi alla tua area personale">${glifo}${mostraEtichetta ? label : ''}</a></li>`
    : figma.code`<li><button class="fedbar-object offcanvas-toggle" aria-controls="assistenza-side" aria-expanded="false" aria-haspopup="true" data-menu-pnl="assistenza-default-panel">${glifo}${mostraEtichetta ? label : ''}</button></li>`,
  id: 'atom-top-menu-action',
  metadata: {
    nestable: true,
    props: { tipo, mostraEtichetta },
  },
}
