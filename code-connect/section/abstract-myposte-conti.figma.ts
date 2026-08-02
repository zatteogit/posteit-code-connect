// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=4028-131786
// source=kit_posteit_current/pages/posteit-area/private/myposte/bpol/conti.shtml
// component=abstract/myposte-conti
import figma from 'figma'

const instance = figma.selectedInstance

// L'intestazione della sezione conti: breadcrumb, titolo a sinistra e — a
// destra — un blocco meta con il canale e la data dell'ultimo accesso
// (conti.shtml righe 40-80). Le due colonne sono `col-xs-12 col-sm-7` e
// `col-xs-12 col-sm-5`, con il meta allineato a destra e in `fs-small`.
const hasBreadcrumb = instance.getBoolean('has breadcrumb')
const hasSubtitle = instance.getBoolean('has subtitle')
const hasBodyText = instance.getBoolean('has body text')
const hasButton = instance.getBoolean('has button')

// ATTENZIONE — varianti breakpoint.
// Il markup non cambia: le differenze sono nelle colonne già presenti e in
// `hidden-sm hidden-xs` sul breadcrumb. Tutti e quattro i valori mappano quindi
// a stringa vuota — mappati TUTTI, così nessuno resta `undefined` — e la
// property resta esposta in metadata.props.
//
// Erano cinque: `xs-1` e `xs-2` sono stati risolti il 01/08 (atto 25). Non erano
// due stati del layout mobile ma **due rese alternative dello stesso selettore
// di conto**: xs-1 le pillole, xs-2 una barra a tutta larghezza col chevron che
// il kit non rende a nessuna larghezza (misurato a 360/375/768/1200, invariante).
// xs-2 è stata eliminata e xs-1 rinominata `xs`.
const breakpoint = instance.getEnum('breakpoint', {
  lg: '',
  md: '',
  sm: '',
  xs: '',
})

const breadcrumbBlock = hasBreadcrumb
  ? figma.code`
          <div class="row">
            <div class="col-sm-7">
              <nav aria-label="Percorso di navigazione">
                <ol class="breadcrumb breadcrumb-xs-trim-a breadcrumb-sm-trim-a breadcrumb-md-trim-b">
                  <li><a href="#" title="Torna a MyPoste"><span>My Poste</span></a></li>
                  <li class="active" aria-current="page"><span>Conti</span></li>
                </ol>
              </nav>
            </div>
          </div>`
  : ''

// Nel kit il blocco a destra non è un sottotitolo ma due righe di metadati
// (canale e ultimo accesso) — vedi DIVERGENZE punto 1.
const metaBlock = hasSubtitle
  ? figma.code`
            <div class="col-xs-12 col-sm-5">
              <div class="abstract-wrap mt-0 mt-md-4">
                <div class="text-sm-right fs-small">
                  <p>
                    <span class="block">Canale di accesso</span>
                    <span class="block">Ultimo accesso: 00 mese 0000 ore 00:00</span>
                  </p>
                </div>
              </div>
            </div>`
  : ''

const bodyText = hasBodyText
  ? figma.code`<div class="box-editable-area mt-3"><p>Testo di corpo dell'intestazione.</p></div>`
  : ''

const buttons = hasButton
  ? figma.code`<div class="btn-container clearfix mt-3"><a href="#" title="Azione" class="btn btn-responsive btn-primary">Azione</a></div>`
  : ''

// Il selettore di conto, mappato dal 02/08 su `link/lever`. Nel kit è un
// `.content#content-filter` FRATELLO di `#content-abstract` (conti.shtml:82-103),
// non un suo figlio — in Figma i due sono disegnati come un blocco unico, come
// su `abstract/myposte-bacheca`. Lo emetto per fedeltà al disegno.
// `executeTemplate()` torna `ResultSection[]`: solo interpolazione, mai `+`.
const levers = instance.findConnectedInstances(
  (node) => node.codeConnectId() === 'link-lever',
)

function leverAt(index: number) {
  const lever = levers[index]
  if (lever && lever.type === 'INSTANCE') {
    return lever.executeTemplate().example
  }
  return ''
}

// Le classi di spaziatura sull'`ul` sono quelle di conti/carte e non quelle di
// bacheca: `mt-n1 pt-1 mx-n1 px-1` porta l'`ul` a padding 4/4/8/4 e margin
// −4/−4/0/−4, contro 8/0/8/0 della forma base (misurato dal DOM il 02/08).
const filterBlock = levers.length
  ? figma.code`
    <div class="content" id="content-filter">
      <div class="content-wrap">
        <div class="container">
          <div class="row">
            <div class="col-sm-12">
              <div class="scroll-content-x">
                <ul class="list-inline-basic mt-n1 pt-1 mx-n1 px-1"><li>${leverAt(0)}</li><li>${leverAt(1)}</li></ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>`
  : ''

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) `has subtitle` NON GOVERNA UN SOTTOTITOLO. Nel kit il blocco a destra è
//    fatto di due metadati — il canale ("BancoPosta online - Internet Banking")
//    e la data dell'ultimo accesso — allineati a destra e in corpo piccolo: non
//    è un sottotitolo né per posizione né per funzione. La property va rinominata
//    (`has-meta`) e servono due property TEXT per i due valori, che sono dati
//    applicativi.
// 2) ~~`breakpoint` HA DUE VALORI `xs`.~~ CHIUSA il 01/08 (atto 25). Il markup
//    non cambiava perché le due varianti non erano due breakpoint: erano due
//    proposte di resa del selettore di conto. `xs-2` — barra piena col chevron,
//    che il kit non rende mai — è stata eliminata insieme all'istanza di
//    `.legacy/accordion-header/search/parent` che portava, e `xs-1` è tornata
//    `xs`. Il set ha ora i 4 breakpoint del kit.
// 3) `has body text` E `has button` NON HANNO RISCONTRO su questa pagina.
//    L'intestazione dei conti nel kit ha solo breadcrumb, titolo e meta: niente
//    corpo, niente CTA. Emetto il markup dell'abstract generico per quei due
//    casi, ma la combinazione non è validata.
// 4) ~~IL SELETTORE DI CONTO NON HA UNA FAMIGLIA.~~ CHIUSA il 02/08 (atto 27).
//    Costruita `link/lever` (11696:282) sull'ancora `a.link-lever`
//    (core.css:5913-5951) e migrate le 8 istanze — due per breakpoint — che
//    disegnavano il selettore. Due cose che il registro diceva e che la misura
//    ha smentito: `Link-switch` NON era di libreria esterna (`remote: false`,
//    `parent: null`, `UNPUBLISHED` — era un **ghost locale**, e solo la sua
//    icona era remota); e non lo usava «la variante xs» ma **tutti e quattro** i
//    breakpoint. Misurato dal DOM il 02/08 su 5 pagine di produzione × 10
//    larghezze: pillola larga `testo + 42` (delta 0.0000 su 52 misure) e alta
//    31.265625, raggio 30, 14/29.008 peso 600, padding `0.125px 20px`, gap 8,
//    in scroll orizzontale. Nessuna regola responsive in tutto il kit.
// 4-bis) IL GAP DEL CONTENITORE ERA SBAGLIATO A TRE BREAKPOINT SU QUATTRO.
//    `Account States` portava 24 · 24 · 16 · 8 (lg · md · sm · xs) come se
//    fosse responsive. Il kit dà **8 e basta**: `.list-inline-basic li` ha
//    margin-left e margin-right 4 (core.css:10788-10801), senza nessuna regola
//    @media, e la misura sul DOM dà 8.0000 su 5 pagine × 10 larghezze. Corretto
//    e legato a `spacing/gap/sm`.
// 5) DUE DIPENDENZE SU DUE SONO DI LIBRERIE ESTERNE: `breadcrumb/2` e
//    `back-sm-xs`. Erano quattro: `.legacy/accordion-header/search/parent` è
//    stata ritirata il 01/08 (atto 25) e `Link-switch` sostituita da
//    `link/lever` il 02/08 (atto 27) — quest'ultima non era comunque esterna.
export default {
  example: figma.code`
    <div class="content display-pop" id="content-abstract">
      <div class="content-wrap">
        <div class="container">${breadcrumbBlock}
          <div class="row">
            <div class="col-xs-12 col-sm-7">
              <div class="abstract-wrap">
                <div class="abstract">
                  <div class="abstract-heading"><h1>Conti</h1></div>
                  ${bodyText}
                  ${buttons}
                </div>
              </div>
            </div>
            ${metaBlock}
          </div>
        </div>
      </div>
    </div>
    ${filterBlock}
  `,
  id: 'abstract-myposte-conti',
  metadata: {
    nestable: true,
    props: { breakpoint, hasBreadcrumb, hasSubtitle, hasBodyText, hasButton },
  },
}
