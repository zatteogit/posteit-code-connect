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
// ATTENZIONE: tutti e quattro i valori della variante finiscono per "small" —
// vedi DIVERGENZE punto 1. Sono mappati TUTTI: un valore non mappato
// diventerebbe `undefined` a runtime.
//
// Nel kit la classe dello stato di errore è `danger`, non `error`: è il nome che
// il DLS usa ovunque (`box-danger`, `icon-square-danger`, `icon-round-danger`).
const squareClass = instance.getEnum('state', {
  'success small': 'icon-square-success',
  'info small': 'icon-square-info',
  'warning small': 'icon-square-warning',
  'error small': 'icon-square-danger',
})

// L'id nello sprite. Il kit usa le varianti `a` — vedi DIVERGENZE punto 2.
const spriteId = instance.getEnum('state', {
  'success small': '006a-success-m',
  'info small': '005a-info-m',
  'warning small': '004a-warning-m',
  'error small': '003a-error-m',
})

// Il <title> dentro l'<svg> è il nome accessibile dell'icona. Nel kit è sempre
// "Lorem ipsum" (segnaposto dell'include): metto un testo che descriva lo stato,
// perché è l'unica cosa che comunica la natura del messaggio a chi non vede il
// colore.
const iconTitle = instance.getEnum('state', {
  'success small': 'Operazione riuscita',
  'info small': 'Informazione',
  'warning small': 'Attenzione',
  'error small': 'Errore',
})

const SPRITE = '/assets-da/core/img/iconset/sprite.svg'

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) I NOMI DELLE VARIANTI CONTENGONO LA TAGLIA. `success small`, `info small`…
//    dicono che questo atomo è la versione piccola, ma la taglia non è una
//    property: è cablata nel nome del valore. Nel DLS le due taglie sono classi
//    diverse sullo stesso posto — `icon-small-square icon-square-*` per i box
//    small (riga 4098) e `icon-round icon-round-*` per large e medium
//    (righe 4048-4078). Servono due property: `state` (success/info/warning/error)
//    e `size` (small/round). Così com'è, i box large e medium non hanno un atomo
//    che li serva e devono ricostruirsi l'icona da soli.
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
