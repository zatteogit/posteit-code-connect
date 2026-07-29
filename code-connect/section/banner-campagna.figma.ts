// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=3416-10480
// source=kit_posteit_current/includes-da/object/pills-campaign-alfa-00.html
// component=banner-campagna
import figma from 'figma'

const instance = figma.selectedInstance

const title = instance.getString('title')
const lead = instance.getString('lead')
const paragraph = instance.getString('p')
const note = instance.getString('note')

// Il banner di campagna: immagine da un lato, testo dall'altro, dentro un
// riquadro con bordo e ombra. Nel kit è `.campaign-alfa` con dentro uno o più
// `.campaign-alfa-element` (pills-campaign-alfa-00.html righe 1-33).
//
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
// (puntini + frecce) in fondo — vedi DIVERGENZE punto 2.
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

const PUBLISHER = '/assets-da/publisher/img/prodotto/generic'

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
// 1) L'OCCHIELLO NON ESISTE. Il componente ha le property `title`, `lead`, `p` e
//    `note`, ma nel kit il blocco testo ha solo `<h2>`, due `<p>` (uno
//    `fs-large`, uno `fs-small`) e il `.disclaimer`: nessun occhiello sopra il
//    titolo. Grep su tutto il kit per `occhiello`, `eyebrow`, `kicker`: zero
//    risultati. Mappo `lead` sul `<p class="fs-large">`, che è il payoff, e `p`
//    sul `<p class="fs-small">`. Se in Figma `lead` è disegnato SOPRA il titolo,
//    quel testo non ha controparte: va aggiunto al DLS o tolto dal componente.
// 2) IL CAROSELLO NON SI SCRIVE. Con `has carousel` il kit aggiunge
//    `campaign-scroll` e due contenitori VUOTI (`campaign-slick-dots`,
//    `campaign-arrows`) che slick riempie a runtime: puntini e frecce non sono
//    nel markup. In Figma la dipendenza dichiarata è `.atoms/carousel-arrows`,
//    che disegna frecce vere. Non la risolvo — emetterla produrrebbe frecce
//    doppie, quelle mie e quelle di slick. Vedi il punto 1 di
//    atoms-carousel-arrows.figma.ts.
// 3) IL NUMERO DI PANNELLI NON È MODELLATO. Con il carosello attivo il kit ha
//    due o più `.campaign-alfa-element` fratelli
//    (pills-campaign-alfa-01.html): in Figma non c'è nessuno slot, quindi emetto
//    un solo pannello. Serve una property SLOT.
// 4) NON È A TUTTA LARGHEZZA. Il banner sta sempre dentro
//    `main-pills main-pills-basic` in un `.container` (home.shtml righe 295-298):
//    non occupa il viewport. Il nome "banner" e il disegno suggeriscono il
//    contrario.
// 5) LE MISURE DELL'IMMAGINE SONO VINCOLATE: 520x360 su desktop, 743x360 su
//    mobile, con `width` fisso in CSS (_campaign.scss 76-80 e 419-490). Non è
//    modellato in Figma, dove l'immagine è un fill: chi fornisce l'asset deve
//    conoscere quelle misure.
// 6) `.atom/button-href-group` è dichiarato fra le dipendenze ma è di una
//    LIBRERIA ESTERNA, senza Code Connect. Nel kit la CTA è
//    `<a class="btn btn-xs btn-primary">` dentro `.btn-container.my-3.clearfix`,
//    cioè `button-group/default` di questo file. Va sostituito.
// 7) IL MARKUP DEL KIT HA I `</div>` DISALLINEATI: l'ultima riga di
//    pills-campaign-alfa-00.html accorpa due `</div>` e ne manca uno di
//    `.campaign-alfa`. Lo emetto corretto e segnalo il bug.
export default {
  example: figma.code`
    <div class="main-pills main-pills-basic">
      <div class="main-pills-wrap">
        <div class="row">
          <div class="col-sm-12">
            <div class="${rootClasses}">
              <div class="campaign-alfa-element">
                <div class="campaign-alfa-element-wrap picture-wrap">
                  <picture>
                    <source media="(max-width: 767px)" srcset="${PUBLISHER}/campaign-alfa-01a.jpg" type="image/jpeg">
                    <source media="(min-width: 768px)" srcset="${PUBLISHER}/campaign-alfa-01b.jpg" type="image/jpeg">
                    <img src="${PUBLISHER}/campaign-alfa-01b.jpg" class="img-responsive" alt="">
                  </picture>
                </div>
                <div class="campaign-alfa-element-wrap campaign-text-wrap">
                  <div class="box-editable-area">
                    <h2>${title}</h2>
                    <p class="fs-large">${lead}</p>
                    <p class="fs-small">${paragraph}</p>
                  </div>
                  <div class="btn-container my-3 clearfix">
                    <a href="#" title="Scopri l'offerta" class="btn btn-xs btn-primary">Scopri l'offerta</a>
                  </div>
                  <div class="fs-extrasmall disclaimer"><span>${note}</span></div>
                </div>
              </div>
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
