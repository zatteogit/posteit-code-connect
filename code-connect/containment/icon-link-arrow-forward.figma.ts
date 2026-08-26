// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=12135-10807
// source=kit_posteit_current/includes-da/object/object-related-01.html
// component=.atom/icon/link/arrow-forward
import figma from 'figma'

// La freccia avanti blu: `001b-arrow-forward-m-primary33.svg`.
//
// ⚠ NON È UN ELEMENTO DEL DOM. Come il gemello `.icon/link/document`, nel kit
// è sempre un `background-image` di uno pseudo-elemento, mai markup:
//   core.css:10892   `.list-arrow li a::before`         — le liste a freccia
//   core.css:11005   `.object-related .object-related-wrap:before` — i correlati
//   core.css:12332, :12341                              — il menu a livelli
// Non c'è nulla da emettere: il template documenta i quattro punti in cui il
// glifo compare, che è ciò che serve a chi lo cerca.
//
// In Figma è un'**istanza di main remoto** della library
// `wh4cIS4loTocyflgpCl1ce` col fill del Vector legato — stessa tecnica di
// `link/default`, che costruisce l'icona inline allo stesso modo. Ricostruito
// il 05/08 (atto 78) dal ghost 11923:182, che era usato come override
// instance-swap sull'icona di `button/text/on-light` dentro `box-message/*`.

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) UN COMPONENTE PER UNA COSA CHE NON HA MARKUP: vale la stessa nota del
//    gemello. È un atomo di DISEGNO, non di markup, e va detto sul componente.
// 2) QUATTRO CONTESTI, UN SOLO COMPONENTE, MISURE DIVERSE. Nelle liste il
//    glifo sta nello `::before` del link, nei correlati in quello del wrap, nel
//    drilldown in due punti ancora diversi: la posizione e la spaziatura
//    cambiano a ogni contesto, e il componente non le porta. Chi lo istanzia
//    deve rimisurare, e il componente non lo dice.
export default {
  example: figma.code`<li><a href="#" title="Vai alla pagina">Voce della lista</a></li>`,
  id: 'icon-link-arrow-forward',
  metadata: {
    nestable: true,
  },
}
