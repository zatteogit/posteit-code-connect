// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2240-6040
// source=kit_posteit_current/includes-da/object/pills-light-genericform-otherelements.html
// component=box-message/frame
import figma from 'figma'

const instance = figma.selectedInstance

// Il box incorniciato: icona a sinistra in un `.picture-wrap`, testo al centro e
// CTA a destra (pills-light-genericform-otherelements.html righe 17-42 per la
// forma orizzontale, 45-70 per quella verticale). `.box-frame` disegna la
// cornice con `::before` (_base-element.scss 3887-3900).
//
// `type` è la direzione del flex, non una classe a sé:
//   H -> `flex flex-sm-row`   (orizzontale da sm in su, impilato su xs)
//   V -> `flex flex-column`   (sempre impilato)
// Entrambi i valori sono mappati: un valore non mappato diventerebbe `undefined`
// a runtime.
const directionClass = instance.getEnum('type', {
  H: 'flex flex-sm-row',
  V: 'flex flex-column',
})

const hasCta = instance.getBoolean('has-CTA')

// `has price info` mostra il blocco prezzo, che in Figma è un'istanza di
// `.building-blocks/advantage` — già mappato in code-connect/display.
const hasPriceInfo = instance.getBoolean('has price info')

// ATTENZIONE — varianti breakpoint.
// Il responsive è tutto nelle utility già presenti nel markup (`flex-sm-row`,
// `justify-content-sm-start`, `flex-md-row`, `align-items-md-center`): il markup
// è lo stesso nei quattro breakpoint. Tutti i valori mappano a stringa vuota —
// mappati TUTTI — e la property resta esposta in metadata.props.
const breakpoint = instance.getEnum('breakpoint', {
  lg: '',
  md: '',
  sm: '',
  xs: '',
})

// L'icona è un'istanza dello sprite già mappata: la risolvo per id Code Connect.
// Il componente dichiara due icone diverse (`base/005a-info-m` per il box giallo,
// `dettaglio/012a-calendar-month-m` per quello azzurro): provo la prima e ricado
// sulla seconda. `findConnectedInstance` torna un ErrorHandle truthy in caso di
// fallimento, non `null`: per questo il controllo è su `type === 'INSTANCE'`.
const infoIcon = instance.findConnectedInstance('icon-005a-info-m')
let iconCode
if (infoIcon && infoIcon.type === 'INSTANCE') {
  iconCode = infoIcon.executeTemplate().example
} else {
  const calendarIcon = instance.findConnectedInstance('icon-012a-calendar-month-m')
  if (calendarIcon && calendarIcon.type === 'INSTANCE') {
    iconCode = calendarIcon.executeTemplate().example
  }
}

// Il blocco prezzo è un figlio già mappato (`.building-blocks/advantage`).
const advantage = instance.findConnectedInstance('building-blocks-advantage')
let priceCode
if (hasPriceInfo && advantage && advantage.type === 'INSTANCE') {
  priceCode = advantage.executeTemplate().example
}

const SPRITE = '/assets-da/core/img/iconset/sprite.svg'

// La CTA nel kit è `<a class="btn btn-xs btn-default m-0">` con freccia in coda
// (righe 33-40) — vedi DIVERGENZE punto 3.
const ctaBlock = hasCta
  ? figma.code`<div class="box-wrap flex justify-content-sm-end"><a href="#" title="Azione" class="btn btn-xs btn-default m-0">Azione<span class="icon ms-1"><svg focusable="false"><title></title><use xlink:href="${SPRITE}#001b-arrow-forward-m" href="${SPRITE}#001b-arrow-forward-m"></use></svg></span></a></div>`
  : ''

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) IL COLORE DEL BOX NON HA PROPERTY. Nel kit `.box-frame` va sempre con una
//    classe di sfondo — `box-yellow` (riga 17) o `box-cyan` (riga 45) — che è la
//    cosa che distingue un avviso da un promemoria. In Figma non c'è nessuna
//    variante: emetto `box-cyan`, che è il caso più frequente. Serve una VARIANT
//    `tone`.
// 2) NESSUN TESTO HA UNA PROPERTY: titolo, descrizione e label della CTA sono
//    cablati nel disegno. Emetto segnaposto. Servono property TEXT.
// 3) `button/href` è dichiarato fra le dipendenze ma è di una LIBRERIA ESTERNA,
//    senza Code Connect. Nel kit la CTA è `<a class="btn btn-xs btn-default m-0">`,
//    cioè `button/text/on-white` di questo file, che un template ce l'ha. Va
//    sostituito in Figma; nel frattempo emetto il markup del kit.
// 4) `has price info` PUNTA A `.building-blocks/advantage`, un componente della
//    page Display pensato per le card prodotto (blocco prezzo con
//    `.advantage-detail-spec`). Dentro un box messaggio nel kit non compare mai:
//    la combinazione è disegnata ma non validata. Risolvo comunque il figlio
//    mappato e segnalo che va confermata col team.
export default {
  example: figma.code`
    <div class="box-frame box-cyan ${directionClass} mb-3" role="alert">
      <div class="picture-wrap"><span class="icon">${iconCode}</span></div>
      <div class="box-wrap flex justify-content-sm-start flex-sm-grow-1">
        <div class="box-body fs-small flex flex-column align-items-left justify-content-sm-center flex-md-row align-items-md-center justify-content-md-start">
          <h3 class="title-extrasmall my-1 me-3">Titolo</h3>
          <span>Testo del messaggio.</span>
          ${priceCode}
        </div>
      </div>
      ${ctaBlock}
    </div>
  `,
  id: 'box-message-frame',
  metadata: {
    nestable: true,
    props: { type: directionClass, breakpoint, hasCta, hasPriceInfo },
  },
}
