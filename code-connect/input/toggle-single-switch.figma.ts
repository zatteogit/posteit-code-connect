// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2054-1600
// source=kit_posteit_current/includes-da/object/pills-light-genericform-otherelements.html
// component=toggle/single/switch
import figma from 'figma'

const instance = figma.selectedInstance

const label = instance.getString('value')

// ATTENZIONE — `toggle-position` è invertita rispetto ai nomi del kit.
// In Figma la variante dice dove sta L'INTERRUTTORE; nel kit i due esempi sono
// nominati per dove sta L'ETICHETTA:
//   toggle-position=left  -> interruttore a sinistra, testo a destra
//                            = "Voce label DX" del kit (otherelements 684-689):
//                              <label><input><span class="lever"></span> testo</label>
//   toggle-position=right -> testo a sinistra, interruttore a destra
//                            = "Voce label SX" del kit (righe 690-696):
//                              <label>testo<input><span class="lever"></span></label>
// Non c'è nessuna classe: la posizione È l'ordine nel DOM. Entrambi i valori
// sono mappati: un valore non mappato diventerebbe `undefined` a runtime.
const togglePosition = instance.getEnum('toggle-position', {
  left: 'left',
  right: 'right',
})

const selected = instance.getEnum('selected', {
  on: true,
  off: false,
})

// `toggles-disabled` sul contenitore è ciò che grigia il binario
// (_forms.scss 1283-1297); l'attributo `disabled` sull'input lo mette l'atomo.
// Entrambi i valori sono mappati.
const isDisabled = instance.getEnum('state', {
  active: false,
  disabled: true,
})

// L'interruttore è un figlio già mappato: lo risolvo per id Code Connect invece
// di riscrivere input e lever.
const element = instance.findConnectedInstance('toggle-element-switch')
let elementCode
if (element && element.type === 'INSTANCE') {
  elementCode = element.executeTemplate().example
}

const classes = ['toggles', isDisabled ? 'toggles-disabled' : ''].filter(Boolean).join(' ')

// Nel kit il testo è un nodo di testo NUDO dentro la <label>, senza <span>
// (otherelements righe 688 e 692): non lo avvolgo, altrimenti aggiungerei un
// elemento che nel DOM del kit non c'è.
const example =
  togglePosition === 'right'
    ? figma.code`<div class="${classes}"><label for="switch-01">${label}${elementCode}</label></div>`
    : figma.code`<div class="${classes}"><label for="switch-01">${elementCode} ${label}</label></div>`

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) NOMENCLATURA INVERTITA fra Figma e kit: `toggle-position` descrive la
//    posizione dell'interruttore, i commenti del kit ("label DX" / "label SX")
//    quella dell'etichetta. È la stessa cosa detta al contrario, e si presta a
//    errori di lettura. Vale la pena allineare i nomi da una parte o dall'altra.
// 2) `state` NON HA IL VALORE `default`. L'enum è `active|disabled`, dove
//    "active" sta per "abilitato" — ma sull'atomo la stessa idea si chiama
//    `default`, e su `toggle/single/checkbox-radio` di nuovo `active`. Tre
//    componenti vicini, tre nomi diversi per lo stesso stato: da uniformare.
// 3) Manca uno stato di errore, che invece esiste sul gemello checkbox-radio.
//    Nel DLS non c'è `.toggles.has-error`, quindi la mancanza è coerente col
//    codice — ma va confermato che un interruttore non debba mai segnalare un
//    errore.
// 4) L'`id` è per-istanza e non ha property in Figma: il `for` della label e
//    l'`id` dell'input devono corrispondere. Emetto `switch-01` in entrambi i
//    template; va sostituito in integrazione.
export default {
  example,
  id: 'toggle-single-switch',
  metadata: {
    nestable: true,
    props: { togglePosition, selected, disabled: isDisabled },
  },
}
