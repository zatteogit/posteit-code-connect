// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=16317-4312
// source=kit_posteit_current/pages/posteit-area/private/myposte/index.shtml
// component=.atom/carousel-servizio
import figma from 'figma'

const instance = figma.selectedInstance

// Una voce del carosello di servizi: nel kit è
//   <p><a class="keybtn keybtn-large" href="#" title="…">
//        <span class="keybtn-wrap" style="background-image: url('…')">Etichetta</span>
//      </a></p>
// (myposte/index.shtml righe 111-116, home.shtml righe 117-121).
//
// Il `<p>` che avvolge il link non è decorativo: è il figlio diretto che slick
// trasforma in slide. L'illustrazione è un `background-image` INLINE sullo
// `<span class="keybtn-wrap">`, con `padding-top: 92px` che le fa spazio sopra
// il testo (_base-element.scss 5220-5236).
//
// Il componente non ha property di CONTENUTO — vedi DIVERGENZE punto 1 — ma ha
// due assi, costruiti il 27/08 e misurati dal DOM su brand@1334:
//   size=large   -> `keybtn keybtn-large`  (icona 80, anello di hover 88)
//   size=default -> `keybtn`               (icona 64, anello 72)
// `State` e' la pseudo-classe: `.keybtn` e' un <a>, quindi eredita `a:hover`
// (colore #4270E4 + underline) e accende il cerchio `.keybtn-wrap::after`
// (_base-element.scss, opacity 0 -> 1). Nessuna delle due porta una classe.
//
// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) NESSUNA PROPERTY. Etichetta, illustrazione e destinazione del link sono
//    tutte cablate nel disegno: emetto segnaposto. Per una voce di menu servizi
//    l'etichetta e l'href sono l'intero contenuto — servono due property TEXT e
//    una per l'immagine.
// 2) L'ILLUSTRAZIONE È UNO STILE INLINE, non una classe: il kit scrive
//    `style="background-image: url('…')"` su ogni voce. Come per i colori delle
//    progress bar, è un valore che il DLS dovrebbe assorbire — e finché non lo
//    fa, questo template deve emettere lo stile inline.
// 3) `Badge-80x80/Prodotti` È UN COMPONENTE DI LIBRERIA ESTERNA e non è
//    risolvibile. Nel kit l'illustrazione non è nemmeno un elemento del DOM ma
//    un background: i due modelli non coincidono. Va deciso da che parte
//    allineare.
// 4) ✅ CHIUSA (27/08). Il nome conteneva i breakpoint —
//    `.atom/carousel-servizio/sm-xs` diceva dove si usa, non com'è fatto, ed era
//    per di più impreciso: nel kit la stessa voce è usata a tutti i breakpoint e
//    cambia solo quante ne stanno in fila (`slidesToShow` 8 / 6 / 3.5,
//    poste-it.js righe 321-342). Il suffisso è stato tolto dal set.
//
// ⚠ E il `// url=` di questo template puntava a una VARIANTE (3514:49867,
//    `size=large, State=enabled`) invece che al set: la mappatura valeva per
//    quella sola variante. Ora punta al set 16317:4312.
const sizeClass = instance.getEnum('size', {
  large: 'keybtn-large',
  default: '',
})

// hover non ha classe: il kit lo rende con `a:hover` e con lo pseudo-elemento.
const stateClass = instance.getEnum('State', {
  enabled: '',
  hover: '',
})

const classes = ['keybtn', sizeClass, stateClass].filter(Boolean).join(' ')

export default {
  example: figma.code`<p><a class="${classes}" href="#" title="Nome del servizio"><span class="keybtn-wrap" style="background-image: url('/assets-da/core/img/ico/ico-generic-sim@2x.png')">Nome del servizio</span></a></p>`,
  id: 'atom-carousel-servizio-sm-xs',
  metadata: { nestable: true },
}
