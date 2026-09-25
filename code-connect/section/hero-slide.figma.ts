// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=14384-5688
// source=kit_posteit_current/includes-da/object/content-hero-00.html
// component=hero-homepage-slide
import figma from 'figma'

const instance = figma.selectedInstance

// UN pannello del carosello hero — nel kit il contenuto di
// `.hero-h-scroll-element` (content-hero-00.html righe 25-124), cioè il
// `.content-wrap` col gradiente, la colonna di testo e la colonna immagine.
// Il contenitore che li mette in sequenza è `hero-homepage`, che lo ospita
// nello SLOT `Slide`: il wrapper `.hero-h-scroll-element` lo emette lui,
// qui si parte dal `.content-wrap`.
//
// ⚠ LE BANDE SONO SEI E I BREAKPOINT QUATTRO. `sm-wide` e `md-wide` non sono
// due bande in più: sono la larghezza MASSIMA della banda omonima (991 per sm,
// 1199 per md — md parte a 992 e lg a 1200), campionata perché il pannello nel
// kit è fluido e una variante Figma ha una larghezza sola. Il markup non cambia
// in nessuna delle sei: il responsive sta tutto nelle utility già scritte
// (`flex flex-xs-column align-items-xs-stretch align-items-center` sulla riga,
// `col-sm-7` / `col-sm-5` sulle colonne). TUTTI i valori mappati a stringa
// vuota, così nessuno resta `undefined`. Vedi il punto 8 di
// hero-homepage.figma.ts, che è la stessa osservazione sul contenitore.
// 25/09 (RESIDUI §121): le varianti che differivano solo per la larghezza sono state fuse.
const breakpoint = instance.getEnum('breakpoint', {
  lg: '',
  md: '',
  sm: '',
  xs: '',
})

// Il blocco vantaggi è un'istanza figlia di `building-block-abstract-advantage`,
// già mappata: la risolvo per id Code Connect invece che per nome layer, così il
// template non si rompe se il layer viene rinominato. `executeTemplate()` torna
// `ResultSection[]`: si interpola, non si concatena.
const advantage = instance.findConnectedInstance('building-blocks-abstract-advantage')
let advantageCode
if (advantage && advantage.type === 'INSTANCE') {
  advantageCode = advantage.executeTemplate().example
}

const PRODOTTO = '/assets-da/publisher/img/prodotto/postemobile'
const BG = `${PRODOTTO}/bg-gradient-7f00d9-580097.svg`

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) NESSUN TESTO HA UNA PROPERTY. Il set dichiara SOLO `breakpoint`: titolo,
//    nota legale e etichetta della CTA sono cablati nel disegno. Emetto i
//    segnaposto del kit. È il difetto più grosso di questo componente: una slide
//    è per definizione contenuto editoriale, e un pannello che non espone il
//    proprio titolo si duplica invece di istanziarsi.
// 2) IL TITOLO È UN `<h2 class="h1">`, NON UN `<h1>` (riga 36): in una homepage
//    con più pannelli a rotazione non possono esserci più `<h1>`. È corretto e
//    non è scritto da nessuna parte — chi implementa dal disegno mette un `<h1>`.
// 3) IL SOTTOTITOLO È COMMENTATO NEL KIT (righe 37-39): la struttura
//    `<span class="abstract-subtitle">` c'è ma è disattivata, e in Figma non c'è
//    property. Da decidere se serve.
// 4) LO SFONDO È CABLATO. Il gradiente è un `background-image` inline diverso per
//    ogni pannello (`bg-gradient-<stop1>-<stop2>.svg`: il nome del file dichiara
//    i due stop), senza property in Figma. Emetto quello del kit.
// 5) LE BOLLE NON SONO IN QUESTO COMPONENTE. Nel kit la colonna immagine porta
//    `.animation-area > .animation-objgroup` coi dieci `<span>`
//    (righe 84-96), che in Figma è `.animation-objgroup`, un componente a
//    parte: qui dentro non c'è. Le emetto perché sono markup del pannello, ma
//    la dipendenza non è dichiarata.
// 6) IL PATTERN HA DUE PEZZI E UNO NON SI VEDE: l'`<img>` di
//    `bg-pattern-abstract-04.png` è `display:none !important` con `width=0` —
//    serve solo a far precaricare l'asset al browser — e a dipingere è
//    `.picture-pattern.pattern-04`. Chi legge il disegno vede un rettangolo solo.
export default {
  example: figma.code`
    <div class="content-wrap concept-b content-bg mode-dark" style="background-image: url('${BG}');">
      <div class="container-fluid">
        <div class="row">
          <div class="col-sm-12">
            <div class="container">
              <div class="row flex flex-xs-column align-items-xs-stretch align-items-center">
                <div class="col-sm-7 abstract-wrap">
                  <div class="block m-auto">
                    <div class="abstract">
                      <div class="abstract-heading">
                        <h2 class="h1">Titolo del pannello</h2>
                      </div>
                    </div>
                    ${advantageCode}
                  </div>
                </div>
                <div class="col-sm-5 abstract-wrap">
                  <div class="picture-wrap">
                    <div class="animation-area">
                      <div class="animation-objgroup animation-02-objgroup" aria-hidden="true"><span>&nbsp;</span><span>&nbsp;</span><span>&nbsp;</span><span>&nbsp;</span><span>&nbsp;</span><span>&nbsp;</span><span>&nbsp;</span><span>&nbsp;</span><span>&nbsp;</span><span>&nbsp;</span></div>
                    </div>
                    <img src="/assets-da/core/img/bg/bg-pattern-abstract-04.png" alt="" width="0" height="0" style="display: none !important;">
                    <div class="picture-pattern pattern-04"></div>
                    <picture>
                      <source media="(min-width: 1200px)" srcset="${PRODOTTO}/content-abstract-01.webp" type="image/webp">
                      <source media="(min-width: 1200px)" srcset="${PRODOTTO}/content-abstract-01.png" type="image/png">
                      <source media="(min-width: 768px)" srcset="${PRODOTTO}/content-abstract-sm-01.webp" type="image/webp">
                      <source media="(min-width: 768px)" srcset="${PRODOTTO}/content-abstract-sm-01.png" type="image/png">
                      <source media="(max-width: 767px)" srcset="${PRODOTTO}/content-abstract-xs-01.webp" type="image/webp">
                      <source media="(max-width: 767px)" srcset="${PRODOTTO}/content-abstract-xs-01.png" type="image/png">
                      <img loading="lazy" src="${PRODOTTO}/content-abstract-01.png" alt="">
                    </picture>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  id: 'building-blocks-hero-slide',
  metadata: {
    nestable: true,
    props: { breakpoint },
  },
}
