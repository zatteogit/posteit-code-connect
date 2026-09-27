// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=11317-460
// source=kit_posteit_current/includes-da/navigation/drilldown-menu.html
// component=drilldown-separator
import figma from 'figma'

const instance = figma.selectedInstance

// Il separatore fra due sezioni del menu a livelli: una linea con una parola in
// mezzo. Nel kit è
//   <div class="drilldown-section-obj drilldown-section-separator">
//     <span class="fs-small">Scopri l'offerta</span>
//   </div>
// (drilldown-menu.html righe 185-187).
//
// COME È FATTO, e perché non è una linea con un testo sopra: la linea è lo
// `::before` del contenitore — 1px `#ccc`, `width: calc(100% - 3rem)`, a
// `left: 1.5rem` e `top: .75rem` — e il testo la copre perché lo `<span>` ha
// **fondo bianco** e `padding: 0 .75rem` (core.css 12200-12223). Il buco al
// centro non è disegnato: è il fondo dello span che nasconde la linea. Chi
// implementa dal disegno tende a spezzare la linea in due, e a quel punto il
// centraggio non regge più al cambio di testo.
//
// Ne discende una cosa da non sbagliare in Figma: il fondo dello span **non è
// trasparente**, ed è ciò che rende il componente inutilizzabile su una
// superficie che non sia bianca.

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) ✅ [28/09] IL TESTO HA LA PROPERTY `Label` (TEXT): è l'unica cosa che il
//    separatore comunica, e nel kit varia («Scopri l'offerta», …).
// 2) `drilldown-section-obj` È LA CLASSE DI TUTTI I BLOCCHI della sezione, e
//    il separatore la porta come tutti gli altri: non è un elemento a parte, è
//    un blocco che invece di contenuto porta una linea. Emetto entrambe le
//    classi — con la sola `-separator` il blocco perde le spaziature comuni.
// 3) FONDO BIANCO CABLATO (vedi sopra). Su `.drilldown-menu-content` il fondo
//    è bianco davvero, quindi nel suo contesto è corretto; ma il componente
//    non dichiara la dipendenza dal contesto, e fuori di lì si vede la linea
//    passare sotto il testo.
const label = instance.getString('Label')

export default {
  example: figma.code`
    <div class="drilldown-section-obj drilldown-section-separator">
      <span class="fs-small">${label}</span>
    </div>
  `,
  id: 'building-blocks-drilldown-separator',
  metadata: {
    nestable: true,
  },
}
