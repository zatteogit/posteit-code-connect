// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2276-11097
// source=kit_posteit_current/includes-da/object/pills-light-genericform-otherelements.html
// component=.atom/slider-item
import figma from 'figma'

const instance = figma.selectedInstance

// Una tacca della range bar. Nel kit è una `<option>` della `<datalist>`
// collegata all'input tramite l'attributo `list`
// (pills-light-genericform-otherelements.html righe 726-732).
//
// `valued` in Figma dice se la tacca porta un'etichetta. Nel kit nessuna la
// porta: le option sono tutte vuote — vedi le note in
// atom-slider-items-label-container.figma.ts. Entrambi i valori sono mappati:
// un valore non mappato diventerebbe `undefined` a runtime.
const valued = instance.getEnum('valued', {
  true: true,
  false: false,
})

// `state=disabled` non ha controparte sulla singola tacca: la classe
// `form-range-disabled` sta sul `.form-range` genitore (riga 754). Entrambi i
// valori sono mappati; il valore resta esposto in metadata.props.
const isDisabled = instance.getEnum('state', {
  default: false,
  disabled: true,
})

// L'etichetta è un figlio già mappato: la risolvo per id Code Connect invece di
// riscrivere l'<option>, così il template non si rompe se in Figma il layer
// viene rinominato. `findConnectedInstance` torna un ErrorHandle truthy in caso
// di fallimento, non `null`: per questo il controllo è su `type === 'INSTANCE'`.
const labelContainer = instance.findConnectedInstance('atom-slider-items-label-container')
let labelCode
if (valued && labelContainer && labelContainer.type === 'INSTANCE') {
  labelCode = labelContainer.executeTemplate().example
}

// Senza etichetta la tacca resta comunque una `<option>`: è il valore numerico a
// posizionarla sul binario, non il testo. Emetto quindi un'option con valore
// segnaposto — vedi DIVERGENZE punto 2.
const example = labelCode || figma.code`<option value="0"></option>`

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) LA TACCA NON ESISTE COME ELEMENTO AUTONOMO. Nel kit tutte le tacche sono
//    `<option>` dentro un'unica `<datalist>`, che il browser disegna sul binario:
//    non c'è un elemento per tacca da posizionare. La scomposizione di Figma —
//    slider fatto di n `.atom/slider-item` più n `.atom/slider-item/track` — non
//    corrisponde al DOM. Il modello giusto sarebbe un solo componente `slider`
//    con property per `min`, `max`, `step` e l'elenco dei marcatori.
// 2) `valued=false` NON HA UN VALORE DA EMETTERE. Se la tacca non porta
//    l'etichetta, in Figma non resta nessuna property che dica a che numero sta:
//    emetto `value="0"`, che è un segnaposto e va corretto. Il valore numerico
//    dovrebbe essere una property della tacca, indipendente dal fatto che sia
//    etichettata o meno.
// 3) `state` è duplicata su tre livelli (qui, su `.atom/slider-item/track` e su
//    `slider`) e in codice esiste solo sul terzo. Va dichiarata una volta sola.
export default {
  example,
  id: 'atom-slider-item',
  metadata: {
    nestable: true,
    props: { valued, disabled: isDisabled },
  },
}
