// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=250-3377
// source=kit_posteit_current/includes-da/object/cards-default-icon-00a.html
// component=card-default_icon
import figma from 'figma'

const instance = figma.selectedInstance

// La property governa il titolo in ENTRAMBE le varianti dell'asse `CTA-on-title`.
// Fino al 27/08 si chiamava `heading (solo CTA-on-title=false)` e la condizione nel
// nome era vera: sulle varianti `true` il titolo stava in un FRAME staccato chiamato
// «link/default» il cui TEXT non aveva nessun `componentPropertyReferences`, quindi
// tutte e 19 le istanze del file rendevano il default «Card simple icon» — e questo
// template, che il titolo lo cercava con `findConnectedInstance('link-default')`, non
// trovava nessuna ISTANZA e emetteva un'etichetta vuota. Due sintomi, una causa.
// Cablato il TEXT alla property sulle sei varianti `true`, la condizione e' caduta e
// la property e' stata rinominata `heading`.
const heading = instance.getString('heading')
const paragraph = instance.getString('p')

// `mode` posiziona l'icona di sfondo del `.panel-wrap`.
//   icon        -> nessuna classe (icona in alto a sinistra):
//                  `.panel-cards-default-icon .panel-wrap` (_base-element.scss 2009)
//                  — cards-default-icon-01.html riga 1.
//   icon center -> `mode-center`: _base-element.scss 2040 — cards-default-icon-00b.html riga 1.
//   icon right  -> `mode-right`:  _base-element.scss 2027 — cards-default-icon-08.html riga 1.
// Tutti e tre i valori sono mappati (un valore non mappato diventerebbe `undefined`).
const modeClass = instance.getEnum('mode', {
  icon: '',
  'icon center': 'mode-center',
  'icon right': 'mode-right',
})

// `Icon size` scala l'icona di sfondo:
//   default -> nessuna classe (background-size di base, riga 2009-2016)
//   large   -> `mode-large`: _base-element.scss 2018, con le combinazioni
//              dedicate `.mode-right.mode-large` (2032) e `.mode-center.mode-large`
//              (2046) — cards-default-icon-08.html riga 1.
const iconSizeClass = instance.getEnum('Icon size', {
  default: '',
  large: 'mode-large',
})

// `CTA-on-title` cambia la struttura della card, non una classe:
//   true  -> il titolo È il link (in Figma il layer TEXT "title" non esiste in
//            queste varianti: al suo posto c'è l'istanza `building-block/link/base/base`) e la
//            card non ha bottoni.
//   false -> titolo di testo semplice + `button-group` dentro il
//            `.panel-body` (cards-default-icon-02.html righe 12-21: nelle card
//            con icona i bottoni stanno nel body, NON in un `.panel-footer`).
const ctaOnTitle = instance.getEnum('CTA-on-title', {
  false: false,
  true: true,
})

// Ordine classi come in cards-default-icon-08.html riga 1: posizione, poi size.
const panelClasses = [
  'panel',
  'panel-cards',
  'panel-cards-default',
  'panel-cards-default-icon',
  modeClass,
  iconSizeClass,
]
  .filter(Boolean)
  .join(' ')

// --- Icona (INSTANCE_SWAP) ---------------------------------------------------
// Risolta con getInstanceSwap come da contratto, ma NON emessa: vedi DIVERGENZE 1.
// Nel kit l'icona della card non è un nodo del DOM (né <img> né <svg> sprite):
// è una `background-image` inline sul `.panel-wrap`
// (cards-default-icon-00a.html riga 2), quindi l'istanza scambiata non ha alcuna
// controparte da renderizzare. Il valore resta esposto in metadata.props.
const iconSwap = instance.getInstanceSwap('Icon Type')
const hasIconSwap = !!iconSwap && iconSwap.type === 'INSTANCE'

// --- CTA sul titolo ----------------------------------------------------------
// L'istanza `building-block/link/base/base` è già mappata: la risolvo per id Code Connect e ne
// riuso label e icona, senza hardcodare nulla. NON eseguo però il suo template:
// vedi DIVERGENZE 2 (nel kit il CTA sul titolo è `.stretched-link` dentro l'<h3>,
// non un `.btn.btn-link`).
// ⚠ L'etichetta NON si legge da qui: il titolo e' `heading` (v. sopra), che dal
// 02/09 e' una property cablata del set. L'istanza resta interrogata solo per
// l'ICONA.
// Aggiornato il 02/09: il nodo delle varianti `CTA-on-title=true` era un FRAME
// STACCATO — `findConnectedInstance('link-default')` non lo trovava e l'icona non
// veniva emessa. Ora e' un'istanza di `building-block-title-link` (id `title-link`),
// che e' la famiglia giusta: un `<a>` dentro `h3.cards-text-heading` e' 20/30, non
// il 16/24 di `.btn-link`. Ed e' proprio per la tipografia che era stato scollegato.
const link = instance.findConnectedInstance('title-link')
// ⚠ L'ETICHETTA DEL TITOLO-CTA E' `Label` DELL'ISTANZA ANNIDATA, NON `heading`.
// Misurato il 04/09: sulle sei varianti `CTA-on-title=true` il TEXT del titolo e'
// dentro l'istanza di `building-block-title-link` e referenzia la property `Label`
// DI QUELL'ISTANZA — quindi `heading` del set, per quelle varianti, e' impostata,
// coerente e INERTE: nessun nodo la legge. Su `CTA-on-title=false` invece il titolo
// e' un TEXT cablato a `heading`, e li' e' `heading` a valere.
// L'esposizione di una property annidata sul padre NON e' scriptabile
// (`componentPropertyReferences` accetta solo `visible`, `characters`,
// `mainComponent`), quindi i due carrier restano due: il template legge quello che
// Figma RENDE, cioe' `Label` quando il titolo e' il CTA.
const ctaLabel = link && link.type === 'INSTANCE' ? link.getString('Label') : heading
let ctaIconCode
if (link && link.type === 'INSTANCE') {
  // La freccia del CTA è l'INSTANCE_SWAP `Icon Type` del link: la eseguo così
  // l'id dello sprite arriva dal componente icona mappato e non da una costante
  // scritta a mano. Il wrapper `<span class="icon">` lo mette il genitore
  // (`.panel-cards .cards-text-heading .icon`, _base-element.scss 1656), come
  // negli altri template di code-connect/action/.
  // Nel set title-link la presenza e' `Has Icon` e la posizione un asse VARIANTE.
  if (link.getBoolean('Has Icon') && link.getEnum('Icon Position', { leading: 'leading', trailing: 'trailing' }) === 'trailing') {
    const ctaIcon = link.getInstanceSwap('Icon Type')
    if (ctaIcon && ctaIcon.type === 'INSTANCE') {
      ctaIconCode = ctaIcon.executeTemplate().example
    }
  }
}
const ctaIconMarkup = ctaIconCode ? figma.code`<span class="icon">${ctaIconCode}</span>` : ''

// Titolo: link a tutta card (CTA-on-title=true) oppure testo semplice.
// `stretched-link` (_base-element.scss 1708-1727) estende l'area cliccabile
// all'intero `.panel`: è la forma dominante nel kit per il titolo-CTA delle card
// con icona (cards-default-icon-00a / 00a1 / 00a2), coerente col fatto che in
// questa variante la card non ha altri bottoni.
const headingContent = ctaOnTitle
  ? figma.code`<a class="stretched-link" href="#" title="${ctaLabel}">${ctaLabel}${ctaIconMarkup}</a>`
  : figma.code`${heading}`

// I bottoni esistono solo quando il titolo NON è il CTA.
const buttonGroup = instance.findConnectedInstance('button-group-default')
let buttonGroupCode
if (!ctaOnTitle && buttonGroup && buttonGroup.type === 'INSTANCE') {
  // `executeTemplate().example` è un ResultSection[]: solo interpolato,
  // mai concatenato con `+` o `.join()`.
  buttonGroupCode = buttonGroup.executeTemplate().example
}

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma / da verificare col team.
// 1) `Icon Type` NON HA CONTROPARTE NEL DOM. In Figma è un INSTANCE_SWAP che
//    punta a componenti `Badge-80x80/...`; nel kit l'icona è una
//    `background-image: url('/assets-da/core/img/ico/ico-generic-document@2x.png')`
//    inline sul `.panel-wrap`. Non essendoci un elemento da renderizzare, emetto
//    il percorso segnaposto del kit e NON inserisco il markup dell'istanza
//    scambiata: il file dell'icona va sostituito in integrazione. Servirebbe una
//    property TEXT `icon-src` (l'INSTANCE_SWAP, così com'è, non è mappabile).
//    Il badge ha inoltre una variante `BG Color` (Default/Grigio/Rosso/Verde/
//    Viola) che non ha nessuna classe nel DLS delle card.
// 2) IL CTA SUL TITOLO NON È UN `building-block/link/base/base`. In Figma la variante
//    CTA-on-title=true usa l'istanza `building-block/link/base/base`, il cui Code Connect emette
//    `<a class="btn btn-xs btn-default btn-link">`. Nel kit il titolo-CTA delle
//    card con icona è invece `<a class="stretched-link">` dentro l'`<h3
//    class="cards-text-heading">` (cards-default-icon-00a.html righe 4-13): due
//    costrutti CSS diversi (il primo è un bottone testuale, il secondo estende
//    l'area cliccabile alla card). Eseguire il template del link produrrebbe
//    markup che nel kit non esiste, quindi riuso l'istanza solo per label e
//    icona e costruisco il guscio secondo il kit. Lato Figma servirebbe un
//    componente dedicato (p.es. `link/stretched`) invece di riusare
//    `building-block/link/base/base`.
// 3) POSIZIONE DEI BOTTONI. Con CTA-on-title=false il kit mette il
//    `.btn-container` dentro il `.panel-body`, subito dopo `.cards-content`
//    (cards-default-icon-02.html righe 12-21): le card con icona non hanno
//    `.panel-footer`, a differenza di `Card/simple/default`. In Figma la
//    differenza non è visibile perché il layout è a stack verticale.
// 4) POSIZIONAMENTO RESPONSIVE NON MODELLATO. Il kit ha classi per breakpoint
//    reali e distinte — `mode-xs-center` / `mode-xs-right` (_base-element.scss
//    6101-6122, `@media (max-width: 767px)`) e `mode-sm-center` /
//    `mode-sm-right` (6788-6805, `@media (min-width: 768px) and (max-width:
//    991px)`) — usate p.es. in cards-default-icon-00a.html e -00a2.html.
//    L'enum `mode` di Figma copre solo il caso "a tutti i breakpoint".
// 5) UTILITY DI LAYOUT NON MODELLATE. cards-default-icon-00a2.html riga 2 usa
//    `obj-wrap height-sm-auto` sul `.panel-wrap`: utility applicate dal contesto
//    di pagina, senza property in Figma. Non le emetto.
// 6) `href` e `title` del CTA non hanno property in Figma: emetto `#` come
//    segnaposto, da sostituire in integrazione.
export default {
  example: figma.code`<div class="${panelClasses}"><div class="cards-wrap panel-wrap" style="background-image: url('/assets-da/core/img/ico/ico-generic-document@2x.png');"><div class="panel-heading"><h3 class="cards-text-heading">${headingContent}</h3></div><div class="panel-body"><div class="cards-content"><p>${paragraph}</p></div>${buttonGroupCode}</div></div></div>`,
  id: 'card-simple-icon',
  metadata: {
    nestable: true,
    props: {
      mode: modeClass,
      iconSize: iconSizeClass,
      ctaOnTitle,
      hasIconSwap,
    },
  },
}
