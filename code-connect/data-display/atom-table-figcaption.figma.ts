// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=10844-10938
// source=kit_posteit_current/assets-da/core/css/core.css
// component=building-blocks/table/figcaption
import figma from 'figma'

const instance = figma.selectedInstance

const title = instance.getString('Title')
const description = instance.getString('Description')
const showDescription = instance.getBoolean('Show description')

// Differenza rispetto a .atom/table/caption: qui il titolo è dentro <strong>
// e la descrizione in uno <span> fratello, non separati da <br>.
// Vive dentro <figure class="figure-table"> (_base-element.scss riga 4514).

// `caption-bottom` è la classe che fa TUTTO il lavoro quando la didascalia va
// sotto la tabella: fondo `#f5f5f7`, filetto superiore `1px #c6c6c9`, padding
// `16px 24px`, allineamento a sinistra e peso 400 (core.css 11815-11840).
// Entrambi i valori sono mappati: un valore non mappato diventerebbe
// `undefined` a runtime.
const placementClass = instance.getEnum('placement', {
  top: '',
  bottom: ' caption-bottom',
})

// `figcaption-light` porta il fondo a bianco invece di `#f5f5f7`
// (core.css 11850). Nel kit vale su 3 dei 4 caption in basso.
const surfaceClass = instance.getEnum('surface', {
  default: '',
  light: ' figcaption-light',
})

// `bordered` NON emette nulla da qui: la classe `figure-table-bordered` sta sulla
// <figure> genitore. Serve solo a scegliere la resa, perché il CSS del kit la fa
// dipendere dall'antenato e in Figma un genitore non può ristilare il figlio di
// uno slot:
//   bordered  -> padding 16px 24px, filetto 1px su sinistra/destra/basso, mai in
//                alto (core.css 11855: `border: 1px solid; border-top: 0`)
//   non bord. -> padding 16px 0, nessun filetto (11829: border-top-color
//                transparent)
// Resta esposta in metadata.props e va tenuta allineata a mano con la BOOLEAN
// omonima di `Figure/Table`, esattamente come `placement`.
const bordered = instance.getEnum('bordered', {
  no: false,
  yes: true,
})

// DIVERGENZE FIGMA/CODICE.
// 1) LA PROPERTY `placement` MANCAVA — AGGIUNTA. `Figure/Table` ha `placement`
//    (`top`/`bottom`), ma un genitore non può iniettare una classe nel markup di
//    un figlio che sta dentro uno slot: con `placement=bottom` la didascalia
//    finiva nel posto giusto nel DOM ma **senza fondo, filetto e padding**, cioè
//    visibilmente sbagliata. Era l'unico caso in tutta la libreria in cui un
//    componente rendeva visibilmente male.
//    L'atomo era un COMPONENT singolo ed è stato convertito in un component set
//    con la variante `placement`; i valori di stile sono presi dal CSS del kit e
//    legati ai token che già esistevano (`color/neutral/97` per il
//    fondo, `/80` per il filetto). L'istanza dentro `Figure/Table`
//    `placement=bottom` è stata puntata sulla variante corrispondente.
// 2) LE DUE `placement` VANNO TENUTE ALLINEATE A MANO. Ora la property esiste sia
//    sul genitore sia sull'atomo, e nulla impone che coincidano: sul genitore
//    decide l'ordine nel DOM, sull'atomo la classe. È la duplicazione
//    genitore/figlio già nota, e in Figma non è evitabile — non esiste inoltro di
//    property.
// 3) IL PADDING DIPENDE DA UNA CLASSE CHE FIGMA NON MODELLA. Il CSS distingue:
//    dentro `.figure-table-bordered` il padding è `16px 24px` col filetto
//    visibile, altrimenti `16px 0` col filetto trasparente
//    (core.css 11829-11832). `Figure/Table` non modella
//    `figure-table-bordered`, che nel kit è la forma più comune (3 occorrenze su
//    5): la variante riproduce quindi il caso bordato. Aggiungendo quella
//    property in Figma servirà una seconda variante qui.
// Ordine delle classi come nel kit: `figcaption figcaption-light caption-bottom`
// (pills-light-genericform-table.html righe 510, 548, 591).
export default {
  example: figma.code`<figcaption class="figcaption${surfaceClass}${placementClass}"><strong>${title}</strong>${
    showDescription ? figma.code` <span>${description}</span>` : ''
  }</figcaption>`,
  id: 'atom-table-figcaption',
  metadata: {
    nestable: true,
    props: { placement: placementClass, surface: surfaceClass, bordered },
  },
}
