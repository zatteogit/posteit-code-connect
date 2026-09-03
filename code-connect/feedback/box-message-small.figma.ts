// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2230-23164
// source=kit_posteit_current/includes-da/object/pills-light-genericform-message.html
// component=box-message-default-small
import figma from 'figma'

const instance = figma.selectedInstance

// Il box messaggio compatto: icona quadrata piccola e testo, senza titolo né
// bottoni (pills-light-genericform-message.html righe 314-327). `role="alert"`
// è su tutti i box del kit ed è ciò che ne fa annunciare il contenuto appena
// compare.
//
// Tutti e quattro i valori sono mappati: un valore non mappato diventerebbe
// `undefined` a runtime. Nel kit la classe dell'errore è `box-danger`.
const stateClass = instance.getEnum('state', {
  danger: 'box-danger',
  warning: 'box-warning',
  success: 'box-success',
  info: 'box-info',
})

// ⚠ NIENTE ASSE `breakpoint`, e non è una dimenticanza.
// `.box-messages-small` non ha classi per breakpoint: il box è a larghezza piena
// e il testo va a capo da solo, quindi l'asse è stato tolto dal componente (giro
// «quante varianti responsive servono», 06/08). Fino all'08/08 questo template
// continuava a leggerlo: `getEnum` tornava `undefined` per ogni variante, senza
// errore, e né `tsc` né `figma connect parse` lo vedono. Trovato da
// `tools/check_template_props.mjs`.

const roundClass = instance.getEnum('state', {
  danger: 'icon-square-danger',
  warning: 'icon-square-warning',
  success: 'icon-square-success',
  info: 'icon-square-info',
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
const messageLayer = instance.findText('Message')
const message = messageLayer && messageLayer.type === 'TEXT'
  ? messageLayer.textContent
  : ''
const SPRITE = '/assets-da/core/img/iconset/sprite.svg'

// `box-advice` compare su una parte dei box del kit e non su altri (riga 314 sì,
// riga 368 no) senza che si veda una differenza: non ha nessuna regola CSS
// propria nel DLS. Non la emetto — vedi DIVERGENZE punto 3.
const classes = ['box-messages', 'box-messages-small', stateClass].join(' ')

// Il layer `Message` non è ancora esposto come property TEXT, ma è letto
// dinamicamente per non perdere il contenuto reale.
export default {
  example: figma.code`<div role="alert" class="${classes}"><div class="box-body fs-small pt-2"><span class="icon icon-small-square ${roundClass} me-1"><svg focusable="false"><title>${iconTitle}</title><use xlink:href="${SPRITE}#${spriteId}" href="${SPRITE}#${spriteId}"></use></svg></span><p>${message}</p></div></div>`,
  id: 'box-message-small',
  metadata: {
    nestable: true,
    props: { state: stateClass },
  },
}
