// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=3447-67134
// source=kit_posteit_current/pages/posteit-area/private/myposte/index.shtml
// component=box-message/head-my-poste
import figma from 'figma'

const instance = figma.selectedInstance

// Il box del consulente nell'intestazione dell'area MyPoste: è un `.box-frame`
// giallo con l'icona del volto, occhiello, nome e CTA di contatto
// (myposte/index.shtml righe 58-86). Struttura identica a `box-message/frame`,
// da cui differisce solo per il colore fisso e per la disposizione sempre
// orizzontale — vedi DIVERGENZE punto 1.
const hasCta = instance.getBoolean('has-CTA')

// `has price info` in Figma mostra un blocco prezzo. Nel box del consulente non
// esiste nulla del genere — vedi DIVERGENZE punto 3.
const hasPriceInfo = instance.getBoolean('has price info')

// ATTENZIONE — varianti breakpoint.
// Il responsive è nelle utility già nel markup e nelle classi `hidden-xs
// hidden-md` sulla label della CTA (riga 77), che nasconde la parola "Contatta"
// lasciando la sola freccia. Il markup è però lo stesso: entrambi i valori
// mappano a stringa vuota — mappati TUTTI — e la property resta esposta in
// metadata.props.
const breakpoint = instance.getEnum('breakpoint', {
  'lg-sm': '',
  'md-xs': '',
})

// L'icona è un'istanza dello sprite già mappata: la risolvo per id Code Connect.
// `findConnectedInstance` torna un ErrorHandle truthy in caso di fallimento, non
// `null`: per questo il controllo è su `type === 'INSTANCE'`.
const icon = instance.findConnectedInstance('icon-068a-face-m')
let iconCode
if (icon && icon.type === 'INSTANCE') {
  iconCode = icon.executeTemplate().example
}

const SPRITE = '/assets-da/core/img/iconset/sprite.svg'

// Nel kit la label della CTA è nascosta su xs e md (`hidden-xs hidden-md`, riga
// 77): resta la sola freccia. Riproduco il markup così com'è.
const ctaBlock = hasCta
  ? figma.code`<div class="box-wrap flex align-items-center justify-content-sm-end"><a href="#" title="Contatta il tuo consulente finanziario" class="btn btn-xs btn-default m-0"><span class="hidden-xs hidden-md">Contatta</span><span class="icon ms-1"><svg focusable="false"><title></title><use xlink:href="${SPRITE}#001b-arrow-forward-m" href="${SPRITE}#001b-arrow-forward-m"></use></svg></span></a></div>`
  : ''

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) NON È UN COMPONENTE DIVERSO DA `box-message/frame`. Stesso `.box-frame`,
//    stessa tripletta picture-wrap / box-wrap / CTA: cambiano solo il colore
//    (`box-yellow` invece di `box-cyan`) e l'icona. Se `box-message/frame`
//    avesse le property `tone` e `icon` che oggi gli mancano, questo componente
//    sarebbe una sua istanza. Da valutare l'accorpamento.
// 2) NESSUN TESTO HA UNA PROPERTY: né l'occhiello ("Il tuo consulente
//    finanziario"), né il nome, né la label della CTA. Emetto segnaposto.
//    Servono property TEXT — e il nome del consulente è un dato applicativo,
//    quindi è la property più necessaria di tutte.
// 3) `has price info` NON HA CONTROPARTE. Nel box del consulente il kit non ha
//    nessun blocco prezzo, e non esiste nemmeno una variante che lo preveda: la
//    property sembra copiata da `box-message/frame`. Espongo il valore in
//    metadata.props ma non emetto nulla. Va rimossa, oppure va definito che cosa
//    dovrebbe mostrare.
// 4) `button/href` è dichiarato fra le dipendenze ma è di una LIBRERIA ESTERNA,
//    senza Code Connect. Nel kit la CTA è `<a class="btn btn-xs btn-default m-0">`,
//    cioè `button/text/on-white` di questo file. Va sostituito.
// 5) Nel kit questo box vive dentro `.abstract-wrap` nella colonna
//    `col-xs-12 col-md-5` dell'intestazione (righe 56-57): il posizionamento è
//    della pagina, non del componente, e infatti non lo emetto.
export default {
  example: figma.code`
    <div class="box-frame box-yellow flex flex-row m-0" role="alert">
      <div class="picture-wrap"><span class="icon">${iconCode}</span></div>
      <div class="box-wrap flex align-items-center justify-content-start flex-grow-1">
        <div class="box-body fs-small">
          <span class="block my-2">Occhiello</span>
          <span class="block my-2 h3 title-extrasmall">Nome e cognome</span>
        </div>
      </div>
      ${ctaBlock}
    </div>
  `,
  id: 'box-message-head-my-poste',
  metadata: {
    nestable: true,
    props: { breakpoint, hasCta, hasPriceInfo },
  },
}
