// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2276-11091
// source=kit_posteit_current/includes-da/object/pills-light-genericform-otherelements.html
// component=.atom/slider-item/track
import figma from 'figma'

const instance = figma.selectedInstance

// Il binario della range bar: nel kit è `<div class="form-range-track"></div>`,
// un elemento vuoto dentro `.form-range`
// (pills-light-genericform-otherelements.html riga 725). Serve a disegnare la
// parte "riempita" del binario, che il CSS nativo di `input[type=range]` non
// permette di stilare in modo uniforme fra i browser.
//
// `active` distingue in Figma il tratto percorso da quello ancora da percorrere,
// ma nel DOM il binario è UNO SOLO e la separazione la fa il CSS a partire dalla
// posizione del cursore — vedi DIVERGENZE punto 1. Entrambi i valori sono
// mappati a stringa vuota per non produrre `undefined` a runtime.
const activeClass = instance.getEnum('active', {
  true: '',
  false: '',
})

// `state=disabled` corrisponde a `form-range-disabled`, che però sta sul
// `.form-range` genitore (riga 754), non sul binario. Entrambi i valori sono
// mappati; il valore è esposto in metadata.props e letto dal componente `slider`.
const isDisabled = instance.getEnum('state', {
  default: false,
  disabled: true,
})

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) IL BINARIO NON È RIPETIBILE. In Figma `.atom/slider-item/track` è un pezzo
//    che si moltiplica per comporre la barra a segmenti, con `active` a dire se
//    il segmento è prima o dopo il cursore. Nel kit il binario è un solo
//    `<div class="form-range-track">` per slider, e il riempimento è un gradiente
//    CSS calcolato dal valore corrente. Un template che emettesse un div per
//    segmento produrrebbe n binari sovrapposti. Emetto quindi UN elemento e
//    lascio `active` senza effetto: il componente Figma va ripensato come binario
//    unico.
// 2) `state` DUPLICA quella di `.atom/slider-item` e di `slider`. La classe
//    `form-range-disabled` sta su `.form-range`, cioè sul componente `slider`:
//    va dichiarata solo lì e fatta scendere.
export default {
  example: figma.code`<div class="form-range-track${activeClass ? ' ' + activeClass : ''}"></div>`,
  id: 'atom-slider-item-track',
  metadata: {
    nestable: true,
    props: { active: activeClass, disabled: isDisabled },
  },
}
