// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=16571-37994
// source=kit_posteit_current/includes-da/object/cards-default-icon-07.html
// component=ico-generic-vieniinposte
import figma from 'figma'

// ⚠ NEL KIT QUESTO ASSET NON E' UN ELEMENTO DEL DOM: e' un `background-image`
// INLINE su il `<div class="cards-wrap panel-wrap">` della card icona, quindi non esiste nessun <img> da emettere. Il template
// emette il frammento che il kit scrive davvero — l'attributo `style` — perche'
// e' quello che un consumatore copia.
//
// Due conseguenze che vanno dette insieme:
// 1) l'asset e' servito SOLO in @2x: il kit non dichiara la variante 1x, quindi
//    non c'e' `srcset` e non c'e' fallback di densita';
// 2) essendo un fondo, non ha testo alternativo — l'accessibilita' la porta
//    l'elemento che lo ospita, non l'immagine.
//
// E' la stessa divergenza gia' dichiarata su `.atom/carousel-servizio`: e' un
// valore che il DLS dovrebbe assorbire in una classe, e finche' non lo fa questi
// template devono emettere lo stile inline.
export default {
  example: figma.code`style="background-image: url('/assets-da/core/img/ico/ico-generic-vieniinposte@2x.png')"`,
  id: 'ico-generic-vieniinposte',
  metadata: { nestable: true },
}
