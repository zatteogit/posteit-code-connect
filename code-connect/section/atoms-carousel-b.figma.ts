// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=6428-97579
// source=kit_posteit_current/includes-da/object/content-hero-00.html
// component=.hero-h-scroll-controls
// [28/09] Ripuntato al componente vivo 6428:97579: la barra e' tornata a essere
// modellata (pausa + slot `Dots` coi `carousel-b-item`), quindi il nodo assente
// dichiarato dal 10/09 non c'e' piu'. Il componente non ha piu' l'asse
// `breakpoint` ne' uno slot per banda: uno slot solo, `Dots`.
import figma from 'figma'

const instance = figma.selectedInstance

// La barra di controlli del carosello hero: puntini progressivi a sinistra e —
// generato da slick — il bottone di pausa dell'autoplay.
//
// Nel markup del kit è SOLO un contenitore vuoto (content-hero-00.html
// righe 460-474):
//   <div class="hero-h-scroll-controls">
//     <div class="content-wrap p-0"><div class="container"><div class="row">
//       <div class="col-sm-6 col-md-7">
//         <div class="controls-wrap controls-wrap-bottom clearfix">
//           <div class="relative">
//             <div id="slick-dots-hero" class="slick-dots-hero-progressive"></div>
//           </div>
//         </div>
//       </div>
//     </div></div></div>
//   </div>
// Slick ci appende dentro l'`<ul class="slick-dots">` e, separatamente, il
// bottone di pausa in cima allo slider. Vedi DIVERGENZE punti 1 e 2.
//
// I puntini stanno nello SLOT `Dots`: quanti sono lo decide l'istanza.
// `getSlot` torna `ResultSection[]`: si interpola, mai concatenato.
// La geometria per banda (core.css 7304 xs, 7356 sm, 7394 md, 7456 lg) e' CSS:
// il markup non cambia.
const dots = instance.getSlot('Dots')

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) IL BOTTONE DI PAUSA NON USA L'ICONA DELLO SPRITE. Il componente dichiara
//    `dettaglio/057a-pause-m` fra le dipendenze, ma quell'id nel kit compare SOLO
//    dentro lo sprite: nessun markup lo usa. Il bottone reale è generato da slick
//    come `<button class="slick-autoplay-toggle-button">` e l'icona è un CARATTERE
//    UNICODE (`⏸`, `$slick-pause-character: "\23f8"`,
//    accessible-slick-theme.scss riga 23 e 155-170). Non risolvo l'istanza
//    dell'icona ed emetto la forma generata: va deciso se allineare il tema slick
//    allo sprite — che sarebbe più coerente — o togliere la dipendenza da Figma.
// 1-bis) IL GLIFO DI PAUSA È DIVERSO PER COSTRUZIONE:
//    nel kit è il carattere del font `slick` (18px, #0047bb),
//    inchiostro 15,5 x 15,5, due barre da 6,5 con 2,5 di stacco; in Figma è
//    `dettaglio/057a-pause-m` della library esterna, inchiostro 15.
//    Il bottone del kit è 30x26 con padding 1px 6px.
// 2) NEL DOM IL BOTTONE PAUSA NON STA QUI. Slick lo mette in cima allo slider
//    (`prependTo(_.$slider)`, slick.js riga 623), non dentro
//    `.hero-h-scroll-controls`: è il CSS a portarlo visivamente accanto ai
//    puntini (`position: absolute`, _campaign.scss 349-354). Lo emetto insieme ai
//    puntini perché è così che il componente Figma lo disegna, ma la posizione
//    reale nel DOM è un'altra.
// 3) Il numero di puntini è modellato: `Dots` è uno SLOT e il puntino è
//    `.atoms/carousel-b-item`. Nel kit i puntini non stanno nel markup, li conta e
//    li genera slick. Il componente li modella perché il disegno deve mostrarli.
// 4) RISOLTO il 28/09: il set si chiamava `.carousel-b` (poi `.atoms/carousel-b`), un nome che nel kit
//    non esiste; ora è `.hero-h-scroll-controls`, la classe del contenitore dei controlli. L'id Code Connect
//    resta `atoms-carousel-b`, perché altri template lo risolvono per quella stringa.
// 5) MANCA IL CAROSELLO. Questo componente disegna i controlli; il pannello è
//    `hero-homepage`; il contenitore `.hero-h-scroll` che li lega non è modellato
//    da nessuna parte — vedi il punto 1 di hero-homepage.figma.ts.
export default {
  example: figma.code`
    <div class="hero-h-scroll-controls">
      <div class="content-wrap p-0">
        <div class="container">
          <div class="row">
            <div class="col-sm-6 col-md-7">
              <div class="controls-wrap controls-wrap-bottom clearfix">
                <div class="relative">
                  <button type="button" class="slick-autoplay-toggle-button"><span class="slick-pause-icon" aria-hidden="true"></span><span class="slick-pause-text slick-sr-only">Metti in pausa il carosello</span></button>
                  <div id="slick-dots-hero" class="slick-dots-hero-progressive">
                    <ul class="slick-dots">${dots}</ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  id: 'atoms-carousel-b',
  metadata: {
    nestable: true,
  },
}
