// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=3514-49867
// source=kit_posteit_current/pages/posteit-area/private/myposte/index.shtml
// component=.atom/carousel-servizio/sm-xs
import figma from 'figma'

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
// Il componente non ha NESSUNA property — vedi DIVERGENZE punto 1.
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
// 4) IL NOME CONTIENE I BREAKPOINT. `.atom/carousel-servizio/sm-xs` dice dove si
//    usa, non com'è fatto — ed è per di più impreciso, perché nel kit la stessa
//    voce è usata a tutti i breakpoint: cambia solo quante ne stanno in fila
//    (`slidesToShow` 8 / 6 / 3.5 in poste-it.js righe 321-342). Il suffisso va
//    tolto.
export default {
  example: figma.code`<p><a class="keybtn keybtn-large" href="#" title="Nome del servizio"><span class="keybtn-wrap" style="background-image: url('/assets-da/core/img/ico/ico-generic-sim@2x.png')">Nome del servizio</span></a></p>`,
  id: 'atom-carousel-servizio-sm-xs',
  metadata: { nestable: true },
}
