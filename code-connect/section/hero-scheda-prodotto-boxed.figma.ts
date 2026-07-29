// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=3110-49492
// source=kit_posteit_current/pages/posteit/scheda-concept-a05-boxed.shtml
// component=hero/scheda-prodotto/boxed
import figma from 'figma'

const instance = figma.selectedInstance

// Variante dell'hero con le caratteristiche in pillole affiancate
// (scheda-concept-a05-boxed.shtml righe 94-128). Struttura esterna identica a
// `hero/scheda-prodotto/base`: cambia il contenuto di `.abstract-advantage`, che
// qui porta `pt-2 pt-sm-3` e contiene una riga `.advantage-specs` di pillole.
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

// Le pillole sono istanze figlie ripetute di `head-pill`, già mappato: le
// risolvo per id Code Connect — condividono il nome del layer, quindi
// `findConnectedInstance` restituirebbe sempre la prima. `executeTemplate()`
// torna `ResultSection[]`: le sezioni vanno solo interpolate, mai concatenate
// con `+` o `.join()`.
const pills = instance.findConnectedInstances((node) => node.codeConnectId() === 'head-pill')

function pillAt(index: number) {
  const pill = pills[index]
  if (pill && pill.type === 'INSTANCE') {
    return pill.executeTemplate().example
  }
  return ''
}

const pill1 = pillAt(0)
const pill2 = pillAt(1)
const pill3 = pillAt(2)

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
// 1) IL NUMERO DI PILLOLE È FISSO NEL DISEGNO. Non essendoci uno slot, risolvo
//    fino a tre istanze, quante ne mostra il kit. Le pillole si dividono lo
//    spazio con `flex: 1 1 0` (_base-element.scss 4337), quindi il numero cambia
//    davvero il layout. Serve una property SLOT.
// 2) LA NOTA SOTTO LE PILLOLE NON HA PROPERTY. Nel kit c'è un `<p
//    class="fs-extrasmall">` con le condizioni di servizio (righe 121-124): è
//    testo legale, quindi la property TEXT più importante di questo componente.
//    Emetto un segnaposto.
// 3) `.advantage-specs` è il contenitore flex che allinea le pillole: non è
//    modellato in Figma, dove le pillole sono in auto-layout. La emetto perché
//    senza, `flex: 1 1 0` sulle pillole non ha effetto.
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
              <div class="abstract-advantage pt-2 pt-sm-3">
                <div class="row">
                  <div class="col-sm-12 col-md-10 advantage-specs">${pill1}${pill2}${pill3}</div>
                  <div class="col-sm-12">
                    <p class="fs-extrasmall text-xs-center text-sm-left mt-1 mt-sm-2">Nota informativa sulle condizioni di servizio.</p>
                  </div>
                  <div class="col-sm-12">
                    <div class="btn-container text-xs-center text-sm-left mt-3">
                      <a href="#" title="Acquista online" class="btn btn-responsive btn-primary">Acquista online</a>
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
  id: 'hero-scheda-prodotto-boxed',
  metadata: {
    nestable: true,
    props: { breakpoint, hasBreadcrumb, hasSubtitle },
  },
}
