// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=3132-46073
// source=kit_posteit_current/pages/posteit/scheda-concept-a01-elenco.shtml
// component=hero/scheda-prodotto/elenco
import figma from 'figma'

const instance = figma.selectedInstance

// Variante dell'hero di scheda prodotto con l'elenco dei vantaggi a sinistra e
// il blocco prezzo a destra (scheda-concept-a01-elenco.shtml righe 94-125).
// Struttura esterna identica a `hero/scheda-prodotto/base`: cambia solo il
// contenuto di `.abstract-advantage`, che qui porta `pt-3`.
const hasBreadcrumb = instance.getBoolean('has breadcrumb')
const hasSubtitle = instance.getBoolean('has subtitle')

// ATTENZIONE — varianti breakpoint: vale la stessa nota di
// hero-scheda-prodotto-base.figma.ts. Tutti i valori sono mappati a stringa
// vuota, così nessuno resta `undefined`.
const breakpoint = instance.getEnum('breakpoint', {
  lg: '',
  md: '',
  sm: '',
  xs: '',
})

// Il blocco prezzo è un'istanza di `.building-blocks/advantage`, già mappato
// (page Display): lo riuso invece di riscriverlo. `findConnectedInstance` torna
// un ErrorHandle truthy in caso di fallimento, non `null`: per questo il
// controllo è su `type === 'INSTANCE'`.
const advantage = instance.findConnectedInstance('building-blocks-advantage')
let advantageCode
if (advantage && advantage.type === 'INSTANCE') {
  advantageCode = advantage.executeTemplate().example
}

// Se l'istanza non è risolvibile emetto il blocco prezzo del kit: senza, la
// variante perderebbe la ragione per cui esiste.
const priceBlock =
  advantageCode ||
  figma.code`<div class="advantage-detail-spec py-1 ps-md-4 border-md-left"><div class="clearfix"><p class="price-info">A partire da</p><p class="price-detail"><span class="price-value">0</span><span class="price-supvalue">,00</span><span class="price-currency">&euro;</span></p><p class="price-subinfo">Nota sul prezzo</p></div></div>`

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

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) `list/container` È ESTERNO, MA L'EQUIVALENTE INTERNO ESISTE. L'elenco dei
//    vantaggi nel kit è una `<ul class="list-check px-0 mt-0 mb-3 mb-md-0">`
//    (riga 97), cioè esattamente `List/Default` con `family=check` di questo
//    file, che un template ce l'ha. In Figma è invece un'istanza di
//    `list/container`, di libreria esterna e non risolvibile: emetto il markup
//    del kit. Va sostituito.
// 2) IL BLOCCO PREZZO USA `.building-blocks/advantage`, un componente della page
//    Display pensato per le card prodotto. Qui funziona — è lo stesso
//    `.advantage-detail-spec` — ma il componente si porta dietro cinque `type` e
//    una struttura di layer irregolare (vedi le note in
//    building-blocks-advantage.figma.ts). Da valutare se estrarre un atomo
//    prezzo condiviso.
// 3) MANCA `has price`. `hero/scheda-prodotto/base` ha la BOOLEAN, questa
//    variante no — ma è proprio quella che nel kit il prezzo ce l'ha sempre. Le
//    due vanno allineate.
// 4) Valgono anche qui i punti 1, 2, 4, 5 e 6 di
//    hero-scheda-prodotto-base.figma.ts: manca la variante `concept`, il
//    breadcrumb viene da una libreria esterna, nessun testo ha property,
//    l'immagine è cablata e `single-button/on-light` va sostituito con
//    `button/default/on-light`.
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
              <div class="abstract-advantage pt-3">
                <div class="row">
                  <div class="col-xs-12 col-md-8">
                    <ul class="list-check px-0 mt-0 mb-3 mb-md-0">
                      <li>Primo vantaggio</li>
                      <li>Secondo vantaggio</li>
                    </ul>
                  </div>
                  <div class="col-xs-6 col-md-4">${priceBlock}</div>
                  <div class="col-xs-6 col-md-12">
                    <div class="btn-container mt-md-3">
                      <span class="block-xs"><a href="#" title="Acquista online" class="btn btn-primary btn-responsive">Acquista online</a></span>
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
  id: 'hero-scheda-prodotto-elenco',
  metadata: {
    nestable: true,
    props: { breakpoint, hasBreadcrumb, hasSubtitle },
  },
}
