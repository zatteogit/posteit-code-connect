// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=3055-34208
// source=kit_posteit_current/pages/posteit/scheda-concept-a04-base.shtml
// component=hero/scheda-prodotto/base
import figma from 'figma'

const instance = figma.selectedInstance

// L'intestazione di una scheda prodotto, forma più semplice: immagine a destra,
// titolo e sottotitolo a sinistra, una CTA sotto
// (scheda-concept-a04-base.shtml righe 60-108).
//
// L'`id="content-abstract"` NON è decorativo: buona parte del CSS dell'hero è
// scritta come `#content-abstract …` (_base-element.scss 1272-1382), quindi
// senza di esso il markup non ha resa. `concept-a` e `concept-b` sono le due
// impaginazioni alternative della scheda — vedi DIVERGENZE punto 1.
const hasBreadcrumb = instance.getBoolean('has breadcrumb')
const hasSubtitle = instance.getBoolean('has subtitle')
const hasPrice = instance.getBoolean('has price')

// ATTENZIONE — varianti breakpoint.
// Il responsive è tutto nelle colonne già presenti nel markup
// (`col-sm-5 col-sm-push-7 col-lg-5 col-lg-push-7` per l'immagine,
// `col-sm-7 col-sm-pull-5 col-lg-6 col-lg-pull-5` per il testo) e in
// `hidden-sm hidden-xs` sul breadcrumb. Il markup è lo stesso nei quattro
// breakpoint, quindi tutti i valori mappano a stringa vuota — mappati TUTTI,
// così nessuno resta `undefined` — e la property resta in metadata.props.
const breakpoint = instance.getEnum('breakpoint', {
  lg: '',
  md: '',
  sm: '',
  xs: '',
})

// Il breadcrumb in Figma è un'istanza del componente `breadcrumb`, che
// appartiene a una LIBRERIA ESTERNA a questo file e non ha (né può avere qui) un
// Code Connect — vedi DIVERGENZE punto 2. Emetto il markup del kit.
const PUBLISHER = '/assets-da/publisher/img/prodotto/generic'

const breadcrumbBlock = hasBreadcrumb
  ? figma.code`
          <div class="row">
            <div class="col-sm-7 hidden-sm hidden-xs">
              <nav aria-label="Percorso di navigazione">
                <ol class="breadcrumb breadcrumb-xs-trim-a breadcrumb-sm-trim-a breadcrumb-md-trim-b">
                  <li><a href="#" title="Home privati"><span>Home privati</span></a></li>
                  <li class="active" aria-current="page"><span>Nome prodotto</span></li>
                </ol>
              </nav>
            </div>
          </div>`
  : ''

const subtitle = hasSubtitle
  ? figma.code`<span class="abstract-subtitle">Sottotitolo del prodotto.</span>`
  : ''

// Il blocco prezzo nel kit è `.advantage-detail-spec` con la tripletta
// `price-info` / `price-detail` / `price-subinfo` (scheda-concept-a01-elenco.shtml
// righe 105-114). Su `base` non compare in nessuna pagina del kit — vedi
// DIVERGENZE punto 3.
const priceBlock = hasPrice
  ? figma.code`
                  <div class="col-xs-6 col-md-4">
                    <div class="advantage-detail-spec py-1 ps-md-4 border-md-left">
                      <div class="clearfix">
                        <p class="price-info">A partire da</p>
                        <p class="price-detail"><span class="price-value">0</span><span class="price-supvalue">,00</span><span class="price-currency">&euro;</span></p>
                        <p class="price-subinfo">Nota sul prezzo</p>
                      </div>
                    </div>
                  </div>`
  : ''

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) `concept-a` E `concept-b` NON SONO MODELLATE. Nel kit ogni hero di scheda
//    prodotto esiste in due impaginazioni — `scheda-concept-a*` e `-b*` — che si
//    distinguono per la classe sul `.content` e cambiano posizione dell'immagine,
//    sfondo e trattamento del testo (`.content-bg.concept-b.mode-dark`,
//    _base-element.scss 546-552). In Figma non c'è nessuna variante: emetto
//    `concept-a`. Servirebbe una VARIANT `concept`, che vale per tutti e quattro
//    gli hero.
// 2) IL BREADCRUMB VIENE DA UNA LIBRERIA ESTERNA (`breadcrumb`) e non è
//    risolvibile da qui, benché questo stesso file abbia `breadcrumbs` e
//    `.atom/breadcrumbs-item` mappati (page Navigation). Vanno sostituiti in
//    Figma con i componenti interni. Nel frattempo emetto il markup del kit —
//    con in più il `<nav aria-label>` che il kit non mette (vedi Parte B del
//    documento divergenze).
// 3) `has price` NON HA RISCONTRO SU QUESTA VARIANTE. Nel kit il blocco prezzo
//    compare su `elenco` e `tabella`, non su `base`, che ha solo titolo,
//    sottotitolo e CTA. Emetto il markup di `elenco`, ma la combinazione è
//    ricostruita per composizione e va validata col team.
// 4) NESSUN TESTO HA UNA PROPERTY: titolo, sottotitolo, prezzo, label della CTA,
//    voci del breadcrumb. Emetto segnaposto. Servono property TEXT — il titolo è
//    l'`<h1>` della pagina, quindi la più necessaria di tutte.
// 5) L'IMMAGINE È CABLATA. Nel kit è un `<picture>` con due `<source>` (webp e
//    png) e nessuna property in Figma governa src o alt. Emetto gli asset del
//    kit.
// 6) `single-button/on-light` è dichiarato fra le dipendenze ma è di una LIBRERIA
//    ESTERNA, senza Code Connect. Nel kit la CTA è
//    `<a class="btn btn-responsive btn-primary">`, cioè `button/default/on-light`
//    di questo file. Va sostituito.
export default {
  example: figma.code`
    <div class="content display-pop concept-a" id="content-abstract">
      <div class="content-wrap">
        <div class="container">${breadcrumbBlock}
          <div class="row">
            <div class="abstract-wrap col-sm-5 col-sm-push-7 col-lg-5 col-lg-push-7">
              <div class="picture-wrap">
                <picture>
                  <source srcset="${PUBLISHER}/content-abstract-01.webp" type="image/webp">
                  <source srcset="${PUBLISHER}/content-abstract-01.png" type="image/png">
                  <img loading="lazy" src="${PUBLISHER}/content-abstract-01.png" alt="">
                </picture>
              </div>
            </div>
            <div class="col-sm-7 col-sm-pull-5 col-lg-6 col-lg-pull-5 abstract-wrap">
              <div class="abstract">
                <div class="abstract-heading">
                  <h1>Nome prodotto</h1>
                  ${subtitle}
                </div>
              </div>
              <div class="abstract-advantage">
                <div class="row">
                  ${priceBlock}
                  <div class="col-sm-12">
                    <div class="btn-container text-xs-center text-sm-left mt-3">
                      <span class="block-xs"><a href="#" title="Acquista online" class="btn btn-responsive btn-primary">Acquista online</a></span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  id: 'hero-scheda-prodotto-base',
  metadata: {
    nestable: true,
    props: { breakpoint, hasBreadcrumb, hasSubtitle, hasPrice },
  },
}
