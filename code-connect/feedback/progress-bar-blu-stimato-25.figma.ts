// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2197-4936
// source=kit_posteit_current/includes-da/object/pills-light-genericform-bar.html
// component=progress-bar/blu-stimato-25%
import figma from 'figma'

const instance = figma.selectedInstance

// La barra "consumo stimato" al 25%: nel kit è un
// `.progress.progress-multiple.progress-rounded` con dentro un solo
// `.progress-bar` azzurro chiaro largo il 25%
// (pills-light-genericform-bar.html righe 23-30).
//
// Il componente non ha NESSUNA property: percentuale e colore sono cablati nel
// nome — vedi DIVERGENZE punto 1.

// Il segmento è un figlio già mappato (`progress-bar/item`): lo risolvo per id
// Code Connect invece di riscriverlo. `findConnectedInstance` torna un
// ErrorHandle truthy in caso di fallimento, non `null`: per questo il controllo
// è su `type === 'INSTANCE'`.
const item = instance.findConnectedInstance('progress-bar-item')
let itemCode
if (item && item.type === 'INSTANCE') {
  itemCode = item.executeTemplate().example
}

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) LA PERCENTUALE È NEL NOME DEL COMPONENTE. `progress-bar/blu-stimato-25%`
//    cabla nel nome sia il colore sia il valore: per una barra al 50% servirebbe
//    un altro componente. È il sintomo di una property mancante — vedi il punto 4
//    di progress-bar-item.figma.ts, dove la stessa mancanza si ripresenta sul
//    segmento. Serve un solo componente `progress-bar` con property `value` e
//    `color`, di cui questo diventa un'istanza.
// 2) IL NOME CONTIENE UN CARATTERE `%`, che rende il componente scomodo da
//    referenziare e da cercare. Da evitare nei nomi.
// 3) `progress-rounded` e `progress-multiple` sono entrambe presenti su tutte le
//    barre del kit e non sono modellate: `progress-multiple` serve a sovrapporre
//    più segmenti (`position: absolute` sui figli, _forms.scss 1819-1824), quindi
//    la emetto anche con un solo segmento per coerenza col kit — ma su una barra
//    singola è inerte.
export default {
  example: figma.code`<div class="progress progress-multiple progress-rounded">${itemCode}</div>`,
  id: 'progress-bar-blu-stimato-25',
  metadata: { nestable: true },
}
