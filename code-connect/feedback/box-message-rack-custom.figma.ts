// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2242-7701
// source=kit_posteit_current/includes-da/object/pills-light-genericform-otherelements.html
// component=box-message/rack/custom
import figma from 'figma'

const instance = figma.selectedInstance

// Il "rack" personalizzabile: immagine o icona a sinistra, testo al centro e CTA
// a destra, tutto dentro un `.box-rack` con sfondo azzurro
// (pills-light-genericform-otherelements.html righe 84-103). A differenza di
// `.box-frame` non ha cornice: è un blocco pieno (_base-element.scss 3818-3826).
const hasCta = instance.getBoolean('has-CTA')

// ATTENZIONE — varianti breakpoint.
// Il responsive è nelle utility già presenti nel markup (`flex-column
// flex-sm-row`, `justify-content-sm-between`, `align-items-sm-center`): il markup
// è lo stesso nei due breakpoint. Entrambi i valori mappano a stringa vuota —
// mappati TUTTI — e la property resta esposta in metadata.props.
const breakpoint = instance.getEnum('breakpoint', {
  'sm-md-lg': '',
  xs: '',
})

// L'icona è un'istanza dello sprite già mappata: la risolvo per id Code Connect.
// `findConnectedInstance` torna un ErrorHandle truthy in caso di fallimento, non
// `null`: per questo il controllo è su `type === 'INSTANCE'`.
const icon = instance.findConnectedInstance('icon-076a-description-m')
let iconCode
if (icon && icon.type === 'INSTANCE') {
  iconCode = icon.executeTemplate().example
}

const SPRITE = '/assets-da/core/img/iconset/sprite.svg'

const ctaBlock = hasCta
  ? figma.code`<div class="box-footer"><a class="btn btn-xs btn-default btn-link m-0" href="#" title="Vedi dettaglio">Vedi dettaglio<span class="icon"><svg focusable="false"><title></title><use xlink:href="${SPRITE}#001b-arrow-forward-m" href="${SPRITE}#001b-arrow-forward-m"></use></svg></span></a></div>`
  : ''

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) NEL KIT L'ELEMENTO A SINISTRA È UN'IMMAGINE, NON UN'ICONA. Tutte le
//    occorrenze del rack personalizzabile usano un `<img>` con `srcset`
//    (`ico-generic-patrimonio`, `payments-bp`, `payments-ppevo` — righe 86, 108,
//    128), mentre in Figma la dipendenza dichiarata è l'icona dello sprite
//    `dettaglio/076a-description-m`. Risolvo l'istanza mappata perché è quello che
//    il componente dichiara, ma i due asset set non coincidono: va deciso da che
//    parte allineare.
// 2) NESSUN TESTO HA UNA PROPERTY: né il messaggio né la label della CTA. Emetto
//    segnaposto. Servono property TEXT.
// 3) `button/href` è dichiarato fra le dipendenze ma è di una LIBRERIA ESTERNA,
//    senza Code Connect. Nel kit la CTA è `<a class="btn btn-xs btn-default
//    btn-link m-0">`, cioè `button/text/on-white` di questo file. Va sostituito.
// 4) IL COLORE NON HA PROPERTY: nel kit il rack è sempre `box-cyan`, ma il DLS ha
//    anche `box-yellow`, `box-grey` e `box-summary`. Emetto `box-cyan`; se le
//    altre varianti servono, vanno modellate.
// 5) `stretched-link` — usata nel kit quando l'intero rack deve essere cliccabile
//    (riga 118) — non è modellata: è la differenza fra un blocco con un link
//    dentro e un blocco interamente cliccabile, che è una scelta di interazione
//    importante. Serve una BOOLEAN.
export default {
  example: figma.code`
    <div class="box-rack flex flex-row box-cyan mb-3 gap-3">
      <div class="box-wrap flex justify-content-sm-start align-items-start align-items-sm-center"><span class="icon">${iconCode}</span></div>
      <div class="box-wrap flex justify-content-start justify-content-sm-between align-items-sm-center flex-column flex-sm-row flex-sm-grow-1">
        <div class="box-body"><p class="m-sm-0">Testo del messaggio.</p></div>
        ${ctaBlock}
      </div>
    </div>
  `,
  id: 'box-message-rack-custom',
  metadata: {
    nestable: true,
    props: { breakpoint, hasCta },
  },
}
