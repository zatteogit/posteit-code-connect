// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=3132-45698
// source=kit_posteit_current/pages/posteit/scheda-concept-a03-tabella.shtml
// component=hero/scheda-prodotto/tabella
import figma from 'figma'

const instance = figma.selectedInstance

// Variante dell'hero con le caratteristiche incolonnate etichetta/valore
// (scheda-concept-a03-tabella.shtml righe 94-140). Struttura esterna identica a
// `hero/scheda-prodotto/base`: cambia il contenuto di `.abstract-advantage`, che
// qui porta anche `abstract-advantage-list` — la classe da cui dipendono tutte
// le regole delle righe (_base-element.scss 1376-1390).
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

// Le righe sono istanze figlie ripetute del componente `list`, già mappato: le
// risolvo per id Code Connect — condividono il nome del layer, quindi
// `findConnectedInstance` restituirebbe sempre la prima. `executeTemplate()`
// torna `ResultSection[]`: le sezioni vanno solo interpolate, mai concatenate
// con `+` o `.join()`.
const rows = instance.findConnectedInstances((node) => node.codeConnectId() === 'section-list')

function rowAt(index: number) {
  const row = rows[index]
  if (row && row.type === 'INSTANCE') {
    return row.executeTemplate().example
  }
  return ''
}

const row1 = rowAt(0)
const row2 = rowAt(1)
const row3 = rowAt(2)
const row4 = rowAt(3)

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
// 1) IL NUMERO DI RIGHE È FISSO NEL DISEGNO. Non essendoci uno slot, risolvo
//    fino a quattro istanze, quante ne mostra il kit. Serve una property SLOT.
// 2) L'ULTIMA RIGA NON DEVE AVERE IL FILETTO, ma la riga da sola non sa di essere
//    l'ultima — vedi il punto 2 di list.figma.ts. Con quattro righe emesse dal
//    figlio, il filetto in fondo va rimosso a mano. Si risolve nel CSS con
//    `:last-child`.
// 3) NON È UNA TABELLA. Il nome della variante dice "tabella" ma il markup è una
//    sequenza di `div` in flex: nessun `<table>`, nessuna relazione fra
//    intestazione e valore. Per un elenco di caratteristiche prodotto va bene —
//    non sono dati tabellari — ma il nome induce in errore chi implementa.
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
              <div class="abstract-advantage abstract-advantage-list pt-3">
                <div class="row">
                  ${row1}${row2}${row3}${row4}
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
  id: 'hero-scheda-prodotto-tabella',
  metadata: {
    nestable: true,
    props: { breakpoint, hasBreadcrumb, hasSubtitle },
  },
}
