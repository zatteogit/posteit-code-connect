// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2228-20499
// source=kit_posteit_current/includes-da/object/pills-light-genericform-message.html
// component=box-message-default-medium
import figma from 'figma'

const instance = figma.selectedInstance

// Il box messaggio intermedio: icona tonda a sinistra, testo e — quando c'è —
// un bottone allineato a destra, tutto su una `.row`
// (pills-light-genericform-message.html righe 165-192). Non ha `.box-heading`.
//
// Tutti e quattro i valori sono mappati: un valore non mappato diventerebbe
// `undefined` a runtime. Nel kit la classe dell'errore è `box-danger`.
const stateClass = instance.getEnum('state', {
  danger: 'box-danger',
  warning: 'box-warning',
  success: 'box-success',
  info: 'box-info',
})

const roundClass = instance.getEnum('state', {
  danger: 'icon-round-danger',
  warning: 'icon-round-warning',
  success: 'icon-round-success',
  info: 'icon-round-info',
})

const spriteId = instance.getEnum('state', {
  danger: '003a-error-m',
  warning: '004a-warning-m',
  success: '006a-success-m',
  info: '005a-info-m',
})

const iconTitle = instance.getEnum('state', {
  danger: 'Errore',
  warning: 'Attenzione',
  success: 'Operazione riuscita',
  info: 'Informazione',
})

const hasClosingBtn = instance.getBoolean('has-closing-btn')

// `has-CTA` è una VARIANT booleana, non una property BOOLEAN — vedi DIVERGENZE
// punto 1. Entrambi i valori sono mappati.
const hasCta = instance.getEnum('has-CTA', {
  false: false,
  true: true,
})

// ATTENZIONE — varianti breakpoint.
// Le colonne che governano il responsive sono già nel markup e sono le stesse in
// entrambi i breakpoint (`col-xs-12 col-sm-8 col-md-9` per il testo,
// `col-xs-12 col-sm-4 col-md-3 text-sm-right` per il bottone, righe 178 e 184):
// il markup non cambia. Tutti i valori mappano a stringa vuota — mappati
// TUTTI — e la property resta esposta in metadata.props.
// Il set è `xs | sm | md`: con la cascata Bootstrap `md` vale md-lg, quindi tre
// varianti coprono le quattro bande.
const breakpoint = instance.getEnum('breakpoint', {
  md: '',
  sm: '',
  xs: '',
})

// Contenuto effettivo della variante Figma: è letto dai layer, non sostituito
// con segnaposto, così il mapping non perde né il messaggio né la label della CTA.
const messageLayer = instance.findText('Message')
const message = messageLayer && messageLayer.type === 'TEXT'
  ? messageLayer.textContent
  : ''
const ctaLabelLayer = instance.findText('label')
const ctaLabel = ctaLabelLayer && ctaLabelLayer.type === 'TEXT'
  ? ctaLabelLayer.textContent
  : ''

const SPRITE = '/assets-da/core/img/iconset/sprite.svg'

const ctaBlock = hasCta
  ? figma.code`<div class="col-xs-12 col-sm-4 col-md-3 text-sm-right"><button class="btn btn-xs btn-primary mb-0 mt-3 mt-sm-0 mr-n5" type="button">${ctaLabel}</button></div>`
  : ''

const dismissBtn = hasClosingBtn
  ? figma.code`<button type="button" class="close box-messages-dismiss" aria-label="chiudi"><span class="icon pt-1" aria-hidden="true"><svg focusable="false"><title>chiudi</title><use xlink:href="${SPRITE}#009a-close-m" href="${SPRITE}#009a-close-m"></use></svg></span></button>`
  : ''

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) L'ICONA È FUORI DALLE COLONNE. Nel kit lo `<span class="icon icon-round">`
//    è figlio diretto della `.row`, senza un `col-*` che lo contenga (riga 170):
//    è posizionato in assoluto dal CSS. Lo riproduco perché è il markup reale,
//    ma è fragile e andrebbe sistemato nel DLS.
// 2) `button/href` è dichiarato fra le dipendenze ma è di una LIBRERIA ESTERNA,
//    senza Code Connect. Nel kit la CTA è un `<button type="button">`, non un
//    link: il componente Figma corretto è `button/default/on-light`.
// 3) `box-advice` è un hook senza CSS: presente su questi box del kit ma inerte.
//    Non la emetto.
export default {
  example: figma.code`
    <div role="alert" class="box-messages box-messages-medium ${stateClass}">
      <div class="box-body">
        <div class="row">
          <span class="icon icon-round ${roundClass} pt-2 mt-1"><svg focusable="false"><title>${iconTitle}</title><use xlink:href="${SPRITE}#${spriteId}" href="${SPRITE}#${spriteId}"></use></svg></span>
          <div class="col-xs-12 col-sm-8 col-md-9 pt-2"><p>${message}</p></div>
          ${ctaBlock}
        </div>
      </div>
      ${dismissBtn}
    </div>
  `,
  id: 'box-message-medium',
  metadata: {
    nestable: true,
    props: { state: stateClass, breakpoint, hasCta, hasClosingBtn },
  },
}
