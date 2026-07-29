// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2393-14979
// source=kit_posteit_current/includes-da/object/pills-light-genericform-bar.html
// component=progress-bar
import figma from 'figma'

const instance = figma.selectedInstance

// La barra di avanzamento a passi: nel kit è un `.progress.progress-rounded` con
// dentro un solo `.progress-bar` la cui larghezza dice a che punto si è
// (pills-light-genericform-bar.html righe 14-19).
//
// `step` è il passo corrente su cinque. Nel DOM diventa la larghezza in
// percentuale e i tre attributi `aria-value*`, che sono ciò che rende la barra
// leggibile da uno screen reader. Tutti e cinque i valori sono mappati: un
// valore non mappato diventerebbe `undefined` a runtime.
const step = instance.getEnum('step', {
  1: '1',
  2: '2',
  3: '3',
  4: '4',
  5: '5',
})

const percent = instance.getEnum('step', {
  1: '20',
  2: '40',
  3: '60',
  4: '80',
  5: '100',
})

// Il segmento è un figlio già mappato (`progress-bar/item`): lo risolvo per id
// Code Connect. Attenzione però — vedi DIVERGENZE punto 2: il suo template
// emette una larghezza fissa al 25%, quindi il valore di `step` NON arriva nel
// markup passando dal figlio.
const item = instance.findConnectedInstance('progress-bar-item')
let itemCode
if (item && item.type === 'INSTANCE') {
  itemCode = item.executeTemplate().example
}

// Se il figlio non è risolvibile emetto io il segmento, con la percentuale
// giusta: senza, la barra resterebbe vuota e il valore di `step` andrebbe perso.
const segment =
  itemCode ||
  figma.code`<div class="progress-bar" aria-label="Avanzamento" role="progressbar" aria-valuenow="${percent}" aria-valuemin="0" aria-valuemax="100" style="width: ${percent}%">Passo ${step} di 5</div>`

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) `step` HA CINQUE VALORI FISSI. La barra del kit accetta qualunque
//    percentuale: cinque varianti coprono solo il caso "wizard a cinque passi".
//    Servirebbero due property — `step` e `total` — o direttamente `value`.
// 2) IL VALORE NON SCENDE NEL FIGLIO. `progress-bar/item` non ha una property per
//    la percentuale (vedi il suo punto 4) ed emette sempre `width: 25%`: quando
//    l'istanza figlia è risolvibile, la barra esce al 25% qualunque sia `step`.
//    Un template genitore non può iniettare uno stile nell'output di un figlio.
//    Finché all'atomo non si aggiunge la property, questi due componenti non
//    possono restare allineati — è la divergenza più concreta di questo gruppo.
// 3) MANCA L'ETICHETTA. Nel kit ogni `.progress-bar` contiene un testo
//    ("Consumo stimato pari al 20%") che il CSS rende invisibile
//    (`color: transparent`, _forms.scss 1794) ma che resta leggibile dagli screen
//    reader, oltre all'`aria-label`. Nessuno dei due è modellato in Figma.
// 4) `progress-multiple` NON SERVE QUI. Con un solo segmento la barra del kit usa
//    la sola `progress progress-rounded` (riga 14): non la emetto.
export default {
  example: figma.code`<div class="progress progress-rounded">${segment}</div>`,
  id: 'progress-bar',
  metadata: {
    nestable: true,
    props: { step, percent },
  },
}
