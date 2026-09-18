// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2228-16829
// source=kit_posteit_current/includes-da/object/pills-light-genericform-message.html
// component=.box-message-default-small-icon
import figma from 'figma'

const instance = figma.selectedInstance

// L'icona di stato dei box messaggio in versione PICCOLA: nel kit è
// `<span class="icon icon-small-square icon-square-*">` con dentro l'<svg> dello
// sprite (pills-light-genericform-message.html righe 315-322 per success,
// 329-336 per info). Il quadratino colorato è lo sfondo dello <span>, dato dalle
// regole `.box-messages.box-* .icon-square-*` (_base-element.scss 4106-4139).
//
// ATTENZIONE: sono mappati TUTTI e quattro i valori — un valore non mappato
// diventerebbe `undefined` a runtime.
//
// I valori dell'asse sono `danger` · `warning` · `success` · `info`, cioè il
// vocabolario del kit (`box-danger`, `icon-square-danger`, `icon-round-danger`) e
// quello dei tre set fratelli. Fino al 18/09 erano `error small`, `warning small`,
// `success small`, `info small`: due difetti in uno — il termine `error` invece di
// `danger`, e il suffisso `small` che ripeteva nel VALORE ciò che il nome del set
// già dice. Sanati (RESIDUI §110); questo file è il solo lettore, quindi la
// rinomina e l'allineamento sono lo stesso commit.
const squareClass = instance.getEnum('state', {
  'success': 'icon-square-success',
  'info': 'icon-square-info',
  'warning': 'icon-square-warning',
  'danger': 'icon-square-danger',
})

// L'id nello sprite. Il kit usa le varianti `a` — vedi DIVERGENZE punto 2.
const spriteId = instance.getEnum('state', {
  'success': '006a-success-m',
  'info': '005a-info-m',
  'warning': '004a-warning-m',
  'danger': '003a-error-m',
})

// Il <title> dentro l'<svg> è il nome accessibile dell'icona. Nel kit è sempre
// "Lorem ipsum" (segnaposto dell'include): metto un testo che descriva lo stato,
// perché è l'unica cosa che comunica la natura del messaggio a chi non vede il
// colore.
const iconTitle = instance.getEnum('state', {
  'success': 'Operazione riuscita',
  'info': 'Informazione',
  'warning': 'Attenzione',
  'danger': 'Errore',
})

const SPRITE = '/assets-da/core/img/iconset/sprite.svg'

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) LA TAGLIA NON È UNA PROPERTY. Risolta a metà il 18/09: i valori dell'asse
//    non portano più il suffisso `small` (erano `success small`, `info small`…),
//    quindi il vocabolario è quello del kit. Ma la taglia resta cablata nel NOME
//    DEL SET (`.box-message-default-small-icon`) invece di essere un asse: nel DLS
//    le due taglie sono classi diverse sullo stesso posto — `icon-small-square
//    icon-square-*` per i box small (riga 4098) e `icon-round icon-round-*` per
//    large e medium (righe 4048-4078). Servirebbe un secondo asse `size`
//    (small/round); così com'è, i box large e medium non hanno un atomo che li
//    serva e si ricostruiscono l'icona da soli.
// 2) LE ISTANZE ICONA IN FIGMA PUNTANO ALLE VARIANTI SBAGLIATE. Il componente
//    dichiara `dettaglio/003b-error-m` e `dettaglio/005b-info-m`, cioè le
//    varianti `b`, mentre il kit usa `003a-error-m` e `005a-info-m` in tutti e
//    quattro i box (le uniche occorrenze nell'include sono le `a`). Le `b` non
//    esistono nemmeno fra i template icona di questo repo. Non risolvo quindi le
//    istanze figlie ed emetto direttamente l'id corretto dello sprite: risolverle
//    produrrebbe riferimenti a simboli che il kit non usa. Le istanze vanno
//    corrette in Figma.
// 3) `.icon-small-square` da sola non ha colore: tutte le regole sono nella forma
//    `.box-messages.box-success .icon-square-success` (riga 4106), quindi
//    l'icona si colora SOLO dentro un `.box-messages` con la classe di stato
//    corrispondente. Questo atomo emette markup valido solo lì dentro, e la
//    classe `box-*` del contenitore va tenuta allineata a mano con lo stato
//    dichiarato qui.
export default {
  example: figma.code`<span class="icon icon-small-square ${squareClass} me-1"><svg focusable="false"><title>${iconTitle}</title><use xlink:href="${SPRITE}#${spriteId}" href="${SPRITE}#${spriteId}"></use></svg></span>`,
  id: 'atom-message-state',
  metadata: {
    nestable: true,
    props: { state: squareClass },
  },
}
