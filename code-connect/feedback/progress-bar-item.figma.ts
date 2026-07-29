// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2141-1711
// source=kit_posteit_current/includes-da/object/pills-light-genericform-bar.html
// component=progress-bar/item
import figma from 'figma'

const instance = figma.selectedInstance

// Un segmento della barra di avanzamento: nel kit è
// `<div class="progress-bar" role="progressbar" aria-valuenow aria-valuemin
// aria-valuemax style="width: N%; background-color: #…">` dentro un
// `.progress.progress-multiple.progress-rounded`
// (pills-light-genericform-bar.html righe 14-19).
//
// IL COLORE È UNO STILE INLINE, non una classe: il kit scrive
// `background-color` direttamente sull'elemento (righe 24, 27, 32, 40…), con
// cinque valori esadecimali ricorrenti. Mappo quindi i valori della variante sui
// colori che il kit usa davvero — vedi DIVERGENZE punto 1.
// Tutti e otto i valori sono mappati: un valore non mappato diventerebbe
// `undefined` a runtime.
const color = instance.getEnum('color', {
  yellow: '#fbcd45',
  orange: '#f0873c',
  'blue small': '#458cfb',
  'blu strong': '#0047bb',
  'yellow + gradient': '#fbcd45',
  'orange + gradient': '#f0873c',
  'blu small + gradient': '#458cfb',
  'blue strong + gradient': '#0047bb',
})

// Le quattro varianti "+ gradient" mappano sullo stesso colore delle quattro
// semplici perché nel kit il gradiente NON esiste — vedi DIVERGENZE punto 2.
const hasGradient = instance.getEnum('color', {
  yellow: false,
  orange: false,
  'blue small': false,
  'blu strong': false,
  'yellow + gradient': true,
  'orange + gradient': true,
  'blu small + gradient': true,
  'blue strong + gradient': true,
})

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) I COLORI SONO CABLATI NEL MARKUP, non nel CSS. Il kit scrive
//    `style="background-color: #458cfb"` su ogni segmento: cinque esadecimali
//    ripetuti a mano in tutto l'include, senza nessuna classe né variabile. È il
//    DLS a doverli assorbire — servono classi tipo `.progress-bar-blue` — e
//    finché non lo fa, questo template deve emettere lo stile inline. Da
//    segnalare al team che mantiene il kit.
// 2) IL GRADIENTE NON ESISTE. Quattro degli otto valori della variante
//    ("+ gradient") non hanno nessuna controparte: nel kit non c'è nessun
//    `linear-gradient` sui `.progress-bar`. Emetto lo stesso colore pieno delle
//    varianti semplici. O il gradiente si implementa nel DLS, o i quattro valori
//    vanno tolti da Figma — così com'è, otto varianti ne producono quattro.
// 3) I NOMI DEI VALORI SONO IRREGOLARI: `blue small` e `blue strong + gradient`
//    con la `e`, `blu strong` e `blu small + gradient` senza. Da uniformare; e
//    `small`/`strong` non descrivono una dimensione ma una tonalità, quindi
//    meglio `blue-light` / `blue-dark`.
// 4) MANCA IL VALORE. Il segmento non ha nessuna property per la percentuale, che
//    è la sua unica ragione d'essere: emetto 25% come segnaposto, insieme agli
//    `aria-value*` che ne dipendono. Serve una property TEXT o NUMBER.
// 5) MANCA L'ETICHETTA. Nel kit ogni segmento porta un `aria-label` e un testo
//    interno ("Consumo stimato pari al 25%"): senza, la barra non è leggibile da
//    uno screen reader. Nessuno dei due è modellato. Emetto testi segnaposto.
export default {
  example: figma.code`<div class="progress-bar" aria-label="Avanzamento" role="progressbar" aria-valuenow="25" aria-valuemin="0" aria-valuemax="100" style="width: 25%; background-color: ${color}">Avanzamento pari al 25%</div>`,
  id: 'progress-bar-item',
  metadata: {
    nestable: true,
    props: { color, hasGradient },
  },
}
