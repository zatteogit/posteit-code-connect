// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=14344-2127
// source=kit_posteit_current/includes-da/object/cards-reactive-basic-02.html
// component=ico-cloud-raccomandata
import figma from 'figma'

// L'illustrazione della card reattiva basic. Nel kit è un'immagine sola
// (cards-reactive-basic-02.html riga 5), non un disegno da ricostruire.
//
// ⚠ È UN SVG, NON UN PNG, e in questa famiglia è l'eccezione: le altre quindici
// `ico-cloud-*` del kit sono PNG con la coppia `srcset ... @2x 2x`
// (`/assets-da/core/img/ico/`). Qui il file è `.svg` e il `srcset` NON c'è —
// un vettore non ha densità. Chi copia lo snippet di un'altra card e cambia il
// nome del file si porta dietro un `@2x` che non esiste.
//
// Non c'è nessuna property: il componente Figma non ne dichiara, e il markup del
// kit non ha niente di variabile — nemmeno l'`alt`, che nel kit è vuoto.
//
// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) ⚠ È DISEGNATA DENTRO IL FILE DI LIBRERIA, e la regola di questo progetto
//    dice il contrario: icone e illustrazioni si prendono SEMPRE come istanze di
//    main remoti dalla library esterna (`wh4cIS4loTocyflgpCl1ce`), mai importando
//    asset. Qui sono centinaia di `VECTOR` incollati dentro un GROUP, senza
//    `componentId`: non è un'istanza di niente. O l'illustrazione entra nella
//    library esterna e questo componente diventa un'istanza remota, oppure va
//    dichiarato che è un segnaposto — un vettore incollato che rende bene
//    nasconde la lacuna invece di segnalarla.
// 2) NON È NELLE DIPENDENZE DELLA CARD. `Card/reactive/icon` ha come
//    `Image Type` lo swap su `Badge-80x80/Prodotti`, che nel kit questa card non
//    usa mai (punto 1 di card-reactive-icon.figma.ts). Questi due componenti sono
//    l'immagine che il kit rende davvero: lo swap andrebbe puntato qui.
export default {
  example: figma.code`<img loading="lazy" src="/assets-da/core/img/ico/ico-cloud-raccomandata.svg" class="img-responsive" alt="">`,
  id: 'ico-cloud-raccomandata',
  metadata: {
    nestable: true,
  },
}
