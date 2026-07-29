// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2228-19467
// source=kit_posteit_current/includes-da/object/pills-light-genericform-message.html
// component=box-message/default/large
import figma from 'figma'

const instance = figma.selectedInstance

// Il box messaggio grande: titolo con icona tonda, corpo a elenco, gruppo
// bottoni e pulsante di chiusura (pills-light-genericform-message.html
// righe 17-62). È l'unica delle tre taglie ad avere un `.box-heading`.
//
// Tutti e quattro i valori sono mappati: un valore non mappato diventerebbe
// `undefined` a runtime. Nel kit la classe dell'errore è `box-danger`.
const stateClass = instance.getEnum('type', {
  danger: 'box-danger',
  warning: 'box-warning',
  success: 'box-success',
  info: 'box-info',
})

// L'icona tonda: `.icon.icon-round.icon-round-*`, colorata dalle regole
// `.box-messages.box-* .icon-round-*` (_base-element.scss 4048-4078).
// L'atomo `.atom/message/state` NON serve qui: emette la versione quadrata
// piccola — vedi il suo punto 1.
const roundClass = instance.getEnum('type', {
  danger: 'icon-round-danger',
  warning: 'icon-round-warning',
  success: 'icon-round-success',
  info: 'icon-round-info',
})

const spriteId = instance.getEnum('type', {
  danger: '003a-error-m',
  warning: '004a-warning-m',
  success: '006a-success-m',
  info: '005a-info-m',
})

const iconTitle = instance.getEnum('type', {
  danger: 'Errore',
  warning: 'Attenzione',
  success: 'Operazione riuscita',
  info: 'Informazione',
})

const SPRITE = '/assets-da/core/img/iconset/sprite.svg'

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) LA PROPERTY SI CHIAMA `type`, non `state` come sulle altre due taglie
//    (`box-message/default/small` e `/medium` usano `state`). Stesso concetto,
//    tre componenti, due nomi. Da uniformare — e nel farlo, allineare anche i
//    valori al DLS, che chiama `danger` quello che Figma chiama a volte `error`.
// 2) NESSUN TESTO HA UNA PROPERTY: titolo, voci dell'elenco e label dei bottoni
//    sono tutti cablati nel disegno. Emetto segnaposto. Servono almeno una
//    property TEXT per il titolo e uno slot per il corpo, che nel kit è un <ul>
//    di lunghezza variabile (righe 28-34).
// 3) IL PULSANTE DI CHIUSURA NON HA PROPERTY. Nel kit il box large ha sempre il
//    `button.close.box-messages-dismiss` (righe 50-59), mentre il box medium ha
//    `has-closing-btn` per governarlo. Qui la property non c'è: lo emetto sempre,
//    come fa il kit, ma le due taglie andrebbero allineate.
// 4) `button/href` è dichiarato fra le dipendenze in Figma ma è un componente di
//    una LIBRERIA ESTERNA a questo file, senza Code Connect: non è risolvibile.
//    Nel kit i due bottoni del box sono un `<button class="btn btn-xs
//    btn-primary">` e un `<a class="btn btn-xs btn-default btn-link">` con icona
//    (righe 36-48), cioè esattamente `button-group/default` di questo file, che
//    un template ce l'ha. Va sostituito in Figma; nel frattempo emetto il markup
//    del kit.
// 5) `box-advice` è un hook senza CSS: presente su questi box del kit ma inerte.
//    Non la emetto.
export default {
  example: figma.code`
    <div role="alert" class="box-messages box-messages-large ${stateClass} mb-3">
      <div class="box-heading">
        <h3><span class="icon icon-round ${roundClass}"><svg focusable="false"><title>${iconTitle}</title><use xlink:href="${SPRITE}#${spriteId}" href="${SPRITE}#${spriteId}"></use></svg></span> Titolo del messaggio</h3>
      </div>
      <div class="box-body">
        <ul>
          <li>Testo del messaggio.</li>
        </ul>
        <div class="btn-container clearfix mt-3">
          <button class="btn btn-xs btn-primary" type="button">Azione principale</button>
          <a href="#" title="Azione secondaria" class="btn btn-xs btn-default btn-link">Azione secondaria<span class="icon"><svg focusable="false"><title></title><use xlink:href="${SPRITE}#001b-arrow-forward-m" href="${SPRITE}#001b-arrow-forward-m"></use></svg></span></a>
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
