// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2228-19467
// source=kit_posteit_current/includes-da/object/pills-light-genericform-message.html
// component=box-message-default-large
import figma from 'figma'

const instance = figma.selectedInstance

// Il box messaggio grande: titolo con icona tonda, corpo a elenco, gruppo
// bottoni e pulsante di chiusura (pills-light-genericform-message.html
// righe 17-62). È l'unica delle tre taglie ad avere un `.box-heading`.
//
// Tutti e quattro i valori sono mappati: un valore non mappato diventerebbe
// `undefined` a runtime. Nel kit la classe dell'errore è `box-danger`.
//
// ⚠ QUI NON SI LEGGE `breakpoint`, e non è una dimenticanza. Il set aveva un
// asse `breakpoint` con UN SOLO VALORE (`sm`) — cioè un asse che non discrimina
// niente — ed è stato tolto dal file; oggi gli assi vivi sono il solo `state`.
// Il fatto del kit che quell'asse dichiarava resta vero e va tenuto in prosa:
// con la cascata Bootstrap una variante `sm` vale sm-md-lg, e questo componente
// **a xs non esiste** — la forma `large` del box-message compare solo da 768 in
// su. Il markup non cambia con la banda, quindi non c'è niente da emettere.

const stateClass = instance.getEnum('state', {
  danger: 'box-danger',
  warning: 'box-warning',
  success: 'box-success',
  info: 'box-info',
})

// L'icona tonda: `.icon.icon-round.icon-round-*`, colorata dalle regole
// `.box-messages.box-* .icon-round-*` (_base-element.scss 4048-4078).
// L'atomo `.message-state` NON serve qui: emette la versione quadrata
// piccola — vedi il suo punto 1.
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

const SPRITE = '/assets-da/core/img/iconset/sprite.svg'

const isDanger = instance.getEnum('state', {
  danger: true,
  warning: false,
  success: false,
  info: false,
})

const messageTypeLayer = instance.findText('Message type')
const messageType = messageTypeLayer && messageTypeLayer.type === 'TEXT'
  ? messageTypeLayer.textContent
  : ''
const messageTextLayer = instance.findText('Message text')
const messageText = messageTextLayer && messageTextLayer.type === 'TEXT'
  ? messageTextLayer.textContent
  : ''

const bodyContent = isDanger
  ? figma.code`<ul><li>${messageText}</li></ul>`
  : figma.code`<p>${messageText}</p>`

const secondaryCta = isDanger
  ? figma.code`<a href="#" title="lorem ipsum quid snostrur 0003" class="btn btn-xs btn-default btn-link">Quid nostrur<span class="icon"><svg focusable="false"><title></title><use xlink:href="${SPRITE}#001b-arrow-forward-m" href="${SPRITE}#001b-arrow-forward-m"></use></svg></span></a>`
  : ''

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) IL PULSANTE DI CHIUSURA NON HA PROPERTY. Nel kit il box large ha sempre il
//    `button.close.box-messages-dismiss` (righe 50-59), mentre il box medium ha
//    `has-closing-btn` per governarlo. Qui la property non c'è: lo emetto sempre,
//    come fa il kit, ma le due taglie andrebbero allineate.
// 2) Il testo del danger nel demo è una lista di sei elementi; Figma espone un
//    singolo layer `Message text`. Il mapping conserva quindi il contenuto reale
//    in un singolo `<li>` senza inventare altre voci.
// 3) `box-advice` è un hook senza CSS: presente su questi box del kit ma inerte.
//    Non la emetto.
export default {
  example: figma.code`
    <div role="alert" class="box-messages box-messages-large ${stateClass}">
      <div class="box-heading">
        <h3><span class="icon icon-round ${roundClass}"><svg focusable="false"><title>${iconTitle}</title><use xlink:href="${SPRITE}#${spriteId}" href="${SPRITE}#${spriteId}"></use></svg></span> ${messageType}</h3>
      </div>
      <div class="box-body">
        ${bodyContent}
        <div class="btn-container clearfix mt-3">
          <button class="btn btn-xs btn-primary" type="button">primary button</button>
          ${secondaryCta}
        </div>
      </div>
      <button type="button" class="close box-messages-dismiss" aria-label="chiudi">
        <span class="icon pt-1" aria-hidden="true"><svg focusable="false"><title>chiudi</title><use xlink:href="${SPRITE}#009a-close-m" href="${SPRITE}#009a-close-m"></use></svg></span>
      </button>
    </div>
  `,
  id: 'box-message-large',
  metadata: {
    nestable: true,
    props: { state: stateClass },
  },
}
