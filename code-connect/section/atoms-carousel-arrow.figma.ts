// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=13465-5144
// source=kit_posteit_current/assets-da/vendor/accessible-slick/js/slick.min.js
// component=.atoms/carousel-arrow
import figma from 'figma'

const instance = figma.selectedInstance

// La freccia di un carosello.
//
// ⚠ NON STA NEL MARKUP DEL KIT: la inietta **accessible-slick** a runtime, e
// per questo `source` qui punta al vendor e non a una pagina. Cercarla nei
// `.shtml` non dà nessun risultato, ed è la ragione per cui questo componente
// era l'unico dei 33 senza ancora scritta. La forma è quella di default della
// libreria (`slick.min.js`, opzioni `prevArrow`/`nextArrow`):
//   <button class="slick-prev" type="button">
//     <span class="slick-prev-icon" aria-hidden="true"></span>
//     <span class="slick-sr-only">Previous</span>
//   </button>
// Due `<span>`: il glifo, nascosto agli assistivi, e il testo che lo sostituisce
// per loro. Chi ricostruisce dal disegno emette un `<button>` con dentro
// un'icona e perde il secondo — cioè l'unica parte che funziona senza vedere.
//
// MISURE DAL DOM (`tools/gate/sonda_asse.mjs '/pages/posteit/home.shtml'
// '.slick-arrow'`, quattro larghezze — questo blocco *è* l'ancora che mancava):
//   bottone  36×36, padding 0, margin 0, nessun fondo e nessun bordo dichiarati;
//   raggio   36, cioè un cerchio — **tranne la prima coppia a 375, dove è 4**;
//   glifo    lo `::before` del `<span>`, 25,19×25,19 con raggio 16;
//   quanti   10 a 375, 8 a 768, 6 a 992 e 6 a 1200: il numero di frecce rese
//            **cala con la larghezza**, perché sopra una certa banda alcuni
//            caroselli non hanno più bisogno di scorrere e slick li spegne.
const direction = instance.getEnum('direction', {
  previous: 'previous',
  next: 'next',
})
const isPrev = direction === 'previous'

// `slick-disabled` è la classe che slick mette quando non c'è altro da scorrere,
// e nel kit **il bottone resta nel DOM**: cambia il colore del glifo, non la
// presenza. `hover` è pseudo-classe e non ha classe da emettere.
const state = instance.getEnum('state', {
  enabled: 'enabled',
  hover: 'hover',
  disabled: 'disabled',
})
const isDisabled = state === 'disabled'

const classi = [isPrev ? 'slick-prev' : 'slick-next', 'slick-arrow', isDisabled ? 'slick-disabled' : '']
  .filter(Boolean)
  .join(' ')

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) ✅ IL RAGGIO 4 NON È UN RESIDUO NÉ UN ASSE MANCANTE: È UN'ALTRA FRECCIA.
//    Misurato per selettore il 14/08 su `home`, quattro larghezze:
//      `.campaign-alfa .slick-arrow`      → 2 esemplari a TUTTE le bande, raggio 36
//      `#content-abstract-hero .slick-arrow` → 2 esemplari **solo a 375**, raggio 4
//    L'hero **sovrascrive** la freccia generica
//    (`#content-abstract-hero .hero-arrows .slick-prev/.slick-next`, core.css
//    7131-7135): fondo `transparent`, `border-radius: .25rem` = 4, e il glifo
//    non è lo `::before` ma un PNG (`ico-campaign-arrow.png`, 2.25rem = 36,
//    `background-position: left|right`, core.css 7138-7152).
//    Quindi questo componente modella la freccia **generica**, ed è corretto
//    così: la freccia dell'hero è un altro atomo, e in Figma non esiste. Il
//    sospetto iniziale — «due caroselli disegnano la freccia in due modi, forse
//    è un residuo» — era la domanda giusta con la conclusione sbagliata: non
//    serve un asse, serve un secondo componente. Che però rende **a una banda
//    sola**, quindi va deciso se valga la pena.
// 2) IL NUMERO DI FRECCE RESE DIPENDE DALLA LARGHEZZA (10/8/6/6): non è una
//    proprietà di questo componente, ma spiega perché un confronto visivo fra
//    bande trova «frecce che spariscono» senza che nulla sia rotto.
// 3) `disabled` NON TOGLIE IL BOTTONE, lo spegne: resta focalizzabile e nel
//    flusso. Nel kit non porta `disabled` né `aria-disabled` — solo la classe.
//    Emetto la classe del kit senza inventare l'attributo, ma un bottone che
//    sembra disattivato e resta premibile è un difetto, del kit.
// 4) IL TESTO ACCESSIBILE È IN INGLESE («Previous», «Next»): è il default del
//    vendor, mai tradotto, su un sito in italiano. Emetto l'italiano e segnalo
//    che va impostato nelle opzioni di slick, non corretto a mano nel DOM.
export default {
  example: figma.code`<button class="${classi}" type="button"><span class="${isPrev ? 'slick-prev-icon' : 'slick-next-icon'}" aria-hidden="true"></span><span class="slick-sr-only">${isPrev ? 'Precedente' : 'Successivo'}</span></button>`,
  id: 'atoms-carousel-arrow',
  metadata: {
    nestable: true,
    props: { direction, state },
  },
}
