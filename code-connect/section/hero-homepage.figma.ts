// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=3657-96423
// source=kit_posteit_current/includes-da/object/content-hero-00.html
// component=hero-homepage
import figma from 'figma'

const instance = figma.selectedInstance

// IL CAROSELLO dell'hero di homepage — non il singolo pannello. Nel kit è
// `.hero-h-scroll` con dentro `.hero-h-scroll-controls` (i controlli) e n
// `.hero-h-scroll-element` (i pannelli), content-hero-00.html righe 1-26.
// In Figma il componente porta lo slot `Slide` per il pannello, l'istanza
// `.atoms/carousel-b` coi puntini e la pausa, e le due frecce: è il carosello
// con una slide, non la slide. Vedi DIVERGENZE punto 1, che diceva il
// contrario ed era falso.
//
// Ogni pannello porta il proprio sfondo come `background-image` inline sul
// `.content-wrap`, insieme a `concept-b` e `mode-dark` (riga 25): è il gradiente
// del prodotto in evidenza, quindi cambia a ogni pannello.
// ⚠ `has-cta`, `has-head-pill` e lo slot `Pillole` NON ESISTONO PIU', e il
// template ha continuato a leggerli per due settimane senza che niente
// fallisse: `getBoolean` e `getSlot` su una property inesistente tornano
// `undefined`, quindi la CTA e la fascia delle pillole non venivano emesse mai.
// Il 19/08 il pannello e' passato dentro `hero-homepage-slide`, e con lui le
// pillole e la CTA: adesso arrivano DENTRO lo slot della slide, non accanto.

// ATTENZIONE — varianti breakpoint.
// Il responsive è tutto nelle utility già presenti nel markup
// (`flex flex-xs-column align-items-xs-stretch align-items-center` sulla riga,
// `col-sm-7` / `col-sm-5` sulle due colonne). Il markup è lo stesso in tutte le
// bande: tutti i valori mappano a stringa vuota — mappati TUTTI, così nessuno
// resta `undefined` — e la property resta esposta in metadata.props.
//
// I VALORI SONO SEI, NON QUATTRO, e i due in più non sono due bande in più.
// Misurato sul set: `sm` 818×442 e `sm-wide` 991×442, `md` 1042×507 e
// `md-wide` 1199×507 — cambia SOLO la larghezza, l'altezza e i figli sono
// identici, e 991 e 1199 sono i bordi superiori delle rispettive bande
// (md parte a 992, lg a 1200). Sono cioè due campioni di larghezza della
// STESSA banda, non due breakpoint: il pannello dell'hero è fluido e Figma non
// sa esprimerlo, quindi il set porta gli estremi. Nessuno dei due ha una
// controparte nel markup — vedi DIVERGENZE punto 8.
const breakpoint = instance.getEnum('breakpoint', {
  lg: '',
  'md-wide': '',
  md: '',
  'sm-wide': '',
  sm: '',
  xs: '',
})

// Il componente espone due SLOT (`Slide` e `Pillole`).
// `Slide` è il pannello vero e proprio — il contenuto che una pagina autora —
// e `Pillole` la fascia delle pillole dentro di esso. Prima le pillole erano
// risolte a **tre indici fissi** (`pillAt(0..2)`), che è la forma cablata che
// la regola «niente contenuto di slot cablato» vieta: uno slot con quattro
// pillole ne perdeva una in silenzio.
//
// Il markup del kit resta come RIPIEGO: `getSlot` torna `undefined` quando lo
// slot è vuoto, e in quel caso emettere il pannello del kit è meglio che
// emettere un contenitore vuoto — nessun altro componente porta quel markup.
// ⚠ E LO SLOT DELLA SLIDE E' PER VARIANTE. `createSlot()` genera un id nuovo a
// ogni chiamata: il set ne dichiara TRE — `Slide Default`, `Slide MD`, `Slide MD
// Wide` — perche' `md` e `md-wide` sono state costruite dopo. Il template ne
// leggeva uno chiamato `Slide`, che non esiste. Misurato variante per variante:
// md -> `Slide MD`, md-wide -> `Slide MD Wide`, le altre quattro -> `Slide Default`.
const slideBanda = instance.getEnum('breakpoint', {
  lg: 'Slide Default',
  'md-wide': 'Slide MD Wide',
  md: 'Slide MD',
  'sm-wide': 'Slide Default',
  sm: 'Slide Default',
  xs: 'Slide Default',
})
const slide = instance.getSlot(slideBanda ?? 'Slide Default')

const BG = '/assets-da/publisher/img/prodotto/postemobile/bg-gradient-7f00d9-580097.svg'

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) Questo componente **è** il carosello hero — porta lo slot `Slide` col pannello, l'istanza
//    `.atoms/carousel-b` coi cinque puntini e la pausa, e le due frecce. Non è
//    il singolo pannello. La riga diceva il contrario e nessuno l'ha
//    ricontrollata: una divergenza scritta invecchia come qualunque altra
//    fotografia, e va riletta prima di eseguirla.
//    Emetto quindi il contenitore `.hero-h-scroll` coi controlli, e dentro lo
//    slot.
// 2) IL TITOLO È UN `<h2 class="h1">`, NON UN `<h1>`. Nel kit il pannello usa
//    `<h2>` con l'aspetto di un h1 (riga 35), perché in una homepage con più
//    pannelli a rotazione non possono esserci più `<h1>`. È corretto, ma non è
//    modellato in Figma né documentato: chi implementa dal disegno mette un
//    `<h1>`.
// 3) IL SOTTOTITOLO È COMMENTATO NEL KIT. `<span class="abstract-subtitle">` sta
//    dentro un commento HTML (righe 36-38): la struttura c'è ma è disattivata.
//    In Figma non c'è una property corrispondente. Da decidere se serve.
// 4) NESSUN TESTO HA UNA PROPERTY: titolo, nota legale sotto le pillole, label
//    della CTA. Emetto segnaposto. La nota è testo legale, quindi la più
//    necessaria.
// 5) LO SFONDO È CABLATO. Il gradiente è un `background-image` inline diverso per
//    ogni pannello, senza property in Figma. Emetto quello del kit.
// 6) L'ANIMAZIONE NON È MODELLATA. Il kit ha `.animation-area` con dieci `<span>`
//    decorativi (righe 84-95) e classi `animation-fadeInUp animation-delay-*`
//    lasciate come commenti sui blocchi di testo: sono l'ingresso animato dei
//    contenuti. Non le emetto — sono commenti nel kit, quindi oggi inattive — ma
//    vanno chiarite con chi mantiene il kit.
// 7) `button/href` è dichiarato fra le dipendenze ma è di una LIBRERIA ESTERNA,
//    senza Code Connect. Nel kit la CTA è
//    `<a class="btn btn-responsive btn-primary">`, cioè `button/default/on-light`
//    di questo file. Va sostituito.
// 8) `sm-wide` E `md-wide` NON SONO BREAKPOINT, e il nome non lo dice. Sono la
//    larghezza massima della banda che porta lo stesso nome senza suffisso
//    (991 per sm, 1199 per md — misurato sul set, con altezza e figli identici
//    al gemello). Servono perché il pannello è fluido e una variante Figma ha
//    una larghezza sola, ma stanno sullo STESSO asse dei breakpoint veri: chi
//    legge il set conta sei bande dove il CSS ne ha quattro. O diventano un
//    asse proprio (`larghezza = min | max`), o il suffisso va reso esplicito.
// Il pannello del kit, che serve da ripiego quando lo slot `Slide` è vuoto.
const pannelloDelKit = figma.code`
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
                      <div class="abstract-advantage pt-2 pt-sm-3">
                        <div class="row">
                          
                          <div class="col-sm-12">
                            <p class="fs-extrasmall text-sm-left text-xs-center mt-1 mt-sm-2">Nota informativa sulle condizioni di servizio.</p>
                          </div>
                          
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="col-sm-5 abstract-wrap">
                    <div class="picture-wrap"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>`

// I controlli del carosello sono figli di questo componente, non di un
// contenitore esterno: i cinque puntini e la pausa (`.atoms/carousel-b`) e le
// due frecce. Nel kit stanno in `.hero-h-scroll-controls`, sopra i pannelli.
export default {
  example: figma.code`
    <div class="hero-h-scroll">
      <div class="hero-h-scroll-controls"></div>
      <div class="hero-h-scroll-element">${slide || pannelloDelKit}</div>
    </div>
  `,
  id: 'hero-homepage',
  metadata: {
    nestable: true,
    props: { breakpoint },
  },
}
