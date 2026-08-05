// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2054-1249
// source=kit_posteit_current/includes-da/object/pills-light-genericform-otherelements.html
// component=toggle/element/switch
import figma from 'figma'

const instance = figma.selectedInstance

// L'interruttore vero e proprio, senza etichetta: nel kit è la coppia
// `<input type="checkbox">` + `<span class="lever"></span>` dentro `.toggles`
// (pills-light-genericform-otherelements.html righe 685-687). Il binario e la
// pallina sono gli pseudo-elementi `:before` / `:after` del `.lever`
// (_forms.scss 1233-1281), quindi lo <span> va emesso vuoto: non contiene nulla.
//
// ATTENZIONE a non confondere questo `.lever` con quello dei chip
// (`.switch input + span.lever`, _forms.scss 1079): stessa classe, due CSS
// completamente diversi, selezionati dal contenitore — `.toggles label` qui,
// `.switch` là. Vedi DIVERGENZE punto 3.

// `selected` è l'attributo `checked`, non una classe.
const selected = instance.getEnum('selected', {
  true: true,
  false: false,
})

// `state=disabled` è DUE cose insieme nel kit: l'attributo `disabled`
// sull'input E la classe `toggles-disabled` sul contenitore (riga 697), che è
// ciò che grigia il binario (_forms.scss 1283-1297). Qui posso emettere solo la
// prima — vedi DIVERGENZE punto 1. Entrambi i valori sono mappati.
const isDisabled = instance.getEnum('state', {
  enabled: false,
  disabled: true,
})

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) LO STATO DISABILITATO È A METÀ. `toggles-disabled` sta sul contenitore
//    `.toggles`, che è emesso dal genitore `toggle/single/switch`: questo atomo
//    può solo mettere l'attributo `disabled` sull'input. Senza la classe, il
//    binario resta colorato. Espongo il valore in metadata.props e lo faccio
//    leggere al genitore, ma è un ulteriore caso di property sul componente
//    sbagliato. Misurato dal DOM il 05/08: la classe `toggles-disabled` NON
//    grigia il binario — colora solo il testo (#E0E0E0, core.css:6036-6038), e
//    le regole che spegnerebbero pista e pomello sono commentate
//    (core.css:6040-6051). L'unica resa disabled è il pomello #4270E4 da
//    acceso. Uno switch spento e disabilitato è identico a uno spento.
// 2) `id` è per-istanza e non ha property in Figma: emetto un segnaposto. Serve
//    perché il `for` della label del genitore possa puntarci — senza, cliccare
//    l'etichetta non commuta l'interruttore.
// 3) NEL DLS `.lever` È SOVRACCARICO. La stessa classe disegna due controlli
//    diversi: qui il binario dell'interruttore (`.toggles label input + .lever`,
//    _forms.scss 1218-1297) e altrove la pastiglia dei chip
//    (`.switch input + span.lever`, righe 1079-1150). Le due regole non si
//    sovrappongono solo perché i contenitori sono diversi. È fragile: da
//    segnalare al team che mantiene il DLS, non a chi disegna in Figma.
export default {
  example: figma.code`<input type="checkbox" id="switch-01"${selected ? ' checked' : ''}${
    isDisabled ? ' disabled' : ''
  }><span class="lever"></span>`,
  id: 'toggle-element-switch',
  metadata: {
    nestable: true,
    props: { selected, disabled: isDisabled },
  },
}
