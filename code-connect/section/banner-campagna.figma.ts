// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=3416-10480
// source=kit_posteit_current/includes-da/object/pills-campaign-alfa-01.html
// component=banner-campagna
import figma from 'figma'

const instance = figma.selectedInstance

// Il banner di campagna: uno o più pannelli immagine+testo dentro un riquadro,
// con i controlli di carosello in fondo quando ce n'è più d'uno. Nel kit è
// `.campaign-alfa` con dentro i `.campaign-alfa-element`
// (pills-campaign-alfa-00.html per il caso singolo, -01.html per il carosello).
//
// Il componente espone uno SLOT `Slide` riempito da
// `building-block-banner-campagna-slide`, consentendo alla pagina di decidere quanti
// pannelli inserire (come nel kit). `getSlot` torna `ResultSection[]`: si
// interpola e basta, mai concatenato.
//
// ⚠ IL SET DICHIARA `Slide` OTTO VOLTE (una per variante). Non è disattenzione:
// `clone()` di una variante **degrada lo SLOT a FRAME**, quindi ogni variante ha
// avuto bisogno del suo `createSlot()`, e ogni slot creato porta un id di
// property nuovo — dal Plugin API non c'è modo di condividerne uno fra varianti
// costruite a mano. A runtime non costa niente (un'istanza risolve una variante
// sola, quindi `getSlot('Slide')` non è ambiguo); costa in lettura del pannello.
// Stesso debito su `main-pills` (`Content` ×4) e `hero-homepage`.
// ⚠ LO SLOT E' PER VARIANTE, e ce ne sono OTTO — `Slide {Left|Right} {XS|SM|MD|LG}`.
// E' il debito di `createSlot()`: ogni variante costruita per clone ha preso un
// id di property nuovo. Il template ne leggeva uno chiamato `Slide`, che non
// esiste, e il pannello usciva VUOTO. Il nome si compone dai due assi, letti
// piu' sotto — per questo la lettura sta dopo di loro.

// `position` decide da che parte sta l'immagine, e cambia le classi di ENTRAMBI
// i blocchi in modo speculare (_campaign.scss 20-32 e 60-63):
//   left  -> `campaign-alfa-left`,  testo che flotta a destra
//   right -> `campaign-alfa-right`, testo che flotta a sinistra
// Entrambi i valori sono mappati: un valore non mappato diventerebbe `undefined`
// a runtime.
const positionClass = instance.getEnum('position', {
  left: 'campaign-alfa-left',
  right: 'campaign-alfa-right',
})

// `has carousel` aggiunge `campaign-scroll` sulla root e il blocco dei controlli
// in fondo (frecce e puntini insieme): nel kit li produce lo stesso `campaign-scroll`,
// e i due blocchi vuoti risiedono nello stesso `.controls-wrap` (pills-campaign-alfa-03.html).
const hasCarousel = instance.getBoolean('has carousel')

// ATTENZIONE — varianti breakpoint.
// Sotto 768px il kit impila immagine e testo a tutta larghezza
// (_campaign.scss 419-490): è CSS sullo stesso markup. Tutti i valori mappano
// quindi a stringa vuota — mappati TUTTI, così nessuno resta `undefined` — e la
// property resta esposta in metadata.props.
const breakpoint = instance.getEnum('breakpoint', {
  lg: '',
  md: '',
  sm: '',
  xs: '',
})

const latoSlide = instance.getEnum('position', { left: 'Left', right: 'Right' })
const bandaSlide = instance.getEnum('breakpoint', { lg: 'LG', md: 'MD', sm: 'SM', xs: 'XS' })
const slides = instance.getSlot(`Slide ${latoSlide ?? 'Left'} ${bandaSlide ?? 'LG'}`)

const rootClasses = ['campaign-alfa', positionClass, hasCarousel ? 'campaign-scroll' : '']
  .filter(Boolean)
  .join(' ')

// I contenitori dei controlli sono VUOTI: li riempie slick a runtime — vedi
// DIVERGENZE punto 2 e le note in atoms-carousel-arrows.figma.ts.
const controls = hasCarousel
  ? figma.code`
        <div class="campaign-alfa-controls">
          <div class="content-wrap p-0">
            <div class="container">
              <div class="row">
                <div class="col-sm-6 col-md-7">
                  <div class="controls-wrap clearfix">
                    <div class="pull-left relative"><div class="campaign-slick-dots hidden-xs hidden-sm"></div></div>
                    <div class="pull-left relative"><div class="campaign-arrows"></div></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>`
  : ''

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) Il numero di pannelli è modellato: `Slide` è uno SLOT e il pannello è
//    `building-block-banner-campagna-slide`.
// 2) IL CAROSELLO NON SI SCRIVE, e resta vero anche ora che Figma disegna
//    puntini e frecce. Con `campaign-scroll` il kit emette due contenitori VUOTI
//    (`campaign-slick-dots`, `campaign-arrows`) e slick ci mette dentro l'`<ul>`
//    e i due bottoni a runtime: nel markup non c'è nessun puntino e nessuna
//    freccia. Emetto i contenitori vuoti — che è ciò che si incolla in pagina — e
//    NON risolvo le istanze figlie di `.atoms/carousel-dots` e
//    `.atoms/carousel-arrows`: produrrebbero controlli doppi, i miei e quelli di
//    slick. I loro template esistono per chi guarda il componente da solo.
// 3) NON È A TUTTA LARGHEZZA. Il banner sta sempre dentro
//    `main-pills main-pills-basic` in un `.container` (home.shtml righe 295-298):
//    non occupa il viewport. Il nome "banner" e il disegno suggeriscono il
//    contrario. Per questo lo snippet emette anche il guscio della pillola.
// 4) `.button-href-group` è dichiarato fra le dipendenze ma è di una
//    LIBRERIA ESTERNA, senza Code Connect. Nel kit la CTA è
//    `<a class="btn btn-xs btn-primary">` dentro `.btn-container.my-3.clearfix`,
//    cioè `button-group` di questo file — ed è quello che il pannello
//    risolve. Va sostituito.
// 5) IL MARKUP DEL KIT HA I `</div>` DISALLINEATI: l'ultima riga di
//    pills-campaign-alfa-00.html accorpa due `</div>` e ne manca uno di
//    `.campaign-alfa`. Lo emetto corretto e segnalo il bug.
export default {
  example: figma.code`
    <div class="main-pills main-pills-basic">
      <div class="main-pills-wrap">
        <div class="row">
          <div class="col-sm-12">
            <div class="${rootClasses}">
              ${slides}
              ${controls}
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  id: 'banner-campagna',
  metadata: {
    nestable: true,
    props: { position: positionClass, breakpoint, hasCarousel },
  },
}
