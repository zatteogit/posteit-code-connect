// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=16683-55
// source=kit_posteit_current/includes-da/object/cards-picture-01.html
// component=postepay/cards-picture-01
import figma from 'figma'

// La fotografia di una `Card/picture`. Nel kit e' un <img> a dimensione naturale
// (743x195) dentro un `.picture-wrap` che RITAGLIA, con `margin: 0 auto` che la
// centra: la scatola e' del componente, l'immagine e' del contenuto.
//
// ⚠ LA CARTELLA FA PARTE DELL'IDENTITA' DELL'ASSET. `cards-picture-01.jpg`
// esiste in `prodotto/postepay/`, `prodotto/bancoposta/` e `area/myposte/` con
// FOTOGRAFIE DIVERSE: un template che cita il solo nome del file manda a
// dipingere quella sbagliata — difetto gia' pagato su `brand` il 20/08.
//
// L'`alt` del kit e' testo segnaposto ("Lorem ipsum Contenuto con picture
// cablata NN"): e' contenuto editoriale, non parte del componente.
export default {
  example: figma.code`<img loading="lazy" src="/assets-da/publisher/img/prodotto/postepay/cards-picture-01.jpg" alt="Lorem ipsum Contenuto con picture cablata 01">`,
  id: 'postepay-cards-picture-01',
  metadata: { nestable: true },
}
