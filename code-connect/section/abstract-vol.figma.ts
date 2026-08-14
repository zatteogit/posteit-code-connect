// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2935-57382
// source=kit_posteit_current/pages/posteit-area/form-generic/vol-01.shtml
// component=abstract/vol
import figma from 'figma'

const instance = figma.selectedInstance

// L'intestazione di un flusso di vendita online (VOL): a sinistra nome
// dell'offerta, validità e un toggle "Mostra dettaglio"; a destra il prezzo e la
// CTA, dentro un `.abstract-cart` (vol-01.shtml righe 64-100).
//
// Le classi che la distinguono sono `content-cart` e `concept-app` sul
// `.content`: la prima è ciò che lega l'intestazione alla barra carrello, la
// seconda l'impaginazione da applicazione.

const hasBreadcrumb = instance.getBoolean('has breadcrumb')
const hasSubtitle = instance.getBoolean('has subtitle')

// Il dettaglio è dentro un collapse Bootstrap. Aperto il kit usa
// `collapse in nojs-block` con `aria-expanded="true"` sul toggle
// (right-side-offcanvas.html riga 36, vol-01.shtml riga 205).
const isOpen = instance.getEnum('accordion', {
  close: false,
  open: true,
})

// Tutti i valori sono mappati a stringa vuota: nel kit il responsive è fatto
// dalle media query, non da classi sul contenitore. La variante Figma non è
// però ridondante — è ciò che fissa il modo della collection Breakpoint, cioè
// il meccanismo con cui i token responsive entrano nel componente.
// ⚠ IL TAGLIO, NON L'ETICHETTA: il set è ora `xs | sm | md` (giro del 06/08
// sugli assi responsive). Con la cascata Bootstrap `md` vale md-lg: `lg` era
// una chiave morta, nessuna istanza la risolve.
const breakpoint = instance.getEnum('breakpoint', {
  md: '',
  sm: '',
  xs: '',
})

// La lista di dettaglio in Figma è un'istanza di `list/container`, di LIBRERIA
// ESTERNA e non risolvibile — vedi DIVERGENZE punto 4. Provo comunque
// `List/Default` di questo file, che è l'equivalente interno.
// `findConnectedInstance` torna un ErrorHandle truthy in caso di fallimento, non
// `null`: per questo il controllo è su `type === 'INSTANCE'`.
const list = instance.findConnectedInstance('list-default')
let listCode
if (list && list.type === 'INSTANCE') {
  listCode = list.executeTemplate().example
}

const detailPanel = listCode
  ? figma.code`<div class="collapse${
      isOpen ? ' in nojs-block' : ''
    }" id="vol-detail-01">${listCode}</div>`
  : ''

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) MANCANO LE PROPERTY DI TESTO, NON TUTTE LE PROPERTY. Il componente ha
//    `has breadcrumb`, `has subtitle`, `accordion` e `breakpoint`, che qui sono
//    mappate. Restano cablati nel disegno il nome dell'offerta, la data di
//    validità, il prezzo, lo sconto e le voci del breadcrumb: emetto segnaposto.
//    Per l'intestazione di un flusso di acquisto — dove il prezzo è
//    l'informazione che l'utente controlla prima di procedere — è la mancanza
//    più seria di tutta la page.
//    Nota per chi la aggiungerà: il prezzo NON è una property sola. In Figma è
//    diviso fra `Price Integer` e `Price Decimal`, e nel kit fra
//    `.price-value`, `.price-supvalue` e `.price-currency`, perché la parte
//    decimale è composta più piccola e in alto. Servono tre property, o una
//    property e una regola di formattazione.
// 2) IL SET ERA IN STATO DI ERRORE. Conteneva due varianti identiche
//    `breakpoint=xs, accordion=open`, di cui una nascosta e residua di una
//    versione precedente. Finché un set è in errore Figma non riporta le sue
//    property, ed è il motivo per cui una versione precedente di questo template
//    dichiarava che il componente non ne avesse nessuna. Duplicato rimosso.
// 3) IL BREADCRUMB VIENE DA UNA LIBRERIA ESTERNA (`breadcrumb/2`), benché questo
//    file abbia `breadcrumbs` e `.atom/breadcrumbs-item` mappati. Va sostituito.
//    Nel kit il breadcrumb è `hidden-sm hidden-xs`, quindi sotto sm sparisce
//    senza sostituto.
// 4) `list/container` È ESTERNO. Nel kit il dettaglio dell'offerta è una lista
//    dentro un collapse: l'equivalente interno è `List/Default`, che un template
//    ce l'ha. Lo risolvo se presente, altrimenti ometto il pannello — non
//    invento una lista.
// 5) `CTA` è dichiarato fra le dipendenze ma è anch'esso di LIBRERIA ESTERNA.
//    Nel kit la CTA è `<a class="btn btn-responsive btn-primary">`, cioè
//    `button/default/on-light` di questo file. Va sostituito; nel frattempo
//    emetto il markup del kit.
// 6) IL TOGGLE "MOSTRA DETTAGLIO" È VISIBILE SOLO DA md IN SU
//    (`visible-md visible-lg`, riga 68): sotto md il dettaglio dell'offerta non è
//    raggiungibile in nessun modo da questa intestazione. Riproduco il markup del
//    kit, ma è un buco di accessibilità da segnalare — un utente su mobile non
//    può vedere cosa sta comprando. Da notare che la property `accordion` esiste
//    su tutti e quattro i breakpoint, `xs` compreso: **il disegno prevede il
//    dettaglio aperto anche dove il codice non dà modo di aprirlo.**
// 7) `.abstract-cart` E `content-cart` NON SONO MODELLATE. Sono ciò che lega
//    questa intestazione alla barra carrello (`navbar-content-carrello.html`),
//    che a sua volta non ha un componente Figma — vedi il punto 4 di
//    header-vol-dispositive-preventivi.figma.ts. Il flusso di acquisto è
//    modellato a metà.
export default {
  example: figma.code`
    <div class="content content-cart concept-app display-pop${breakpoint}" id="content-abstract">
      <div class="content-wrap">
        <div class="container">
          ${
            hasBreadcrumb
              ? figma.code`<div class="row">
            <div class="col-sm-12 hidden-sm hidden-xs">
              <nav aria-label="Percorso di navigazione">
                <ol class="breadcrumb breadcrumb-xs-trim-a breadcrumb-sm-trim-a breadcrumb-md-trim-b">
                  <li><a href="#" title="Home privati"><span>Home privati</span></a></li>
                  <li class="active" aria-current="page"><span>Nome offerta</span></li>
                </ol>
              </nav>
            </div>
          </div>`
              : ''
          }
          <div class="row">
            <div class="abstract-wrap col-sm-7">
              <div class="abstract">
                <div class="abstract-heading">
                  <h1 class="clearfix">Nome offerta</h1>
                  ${
                    hasSubtitle
                      ? figma.code`<span class="fs-extrasmall">L'offerta &egrave; attivabile fino al 00/00/0000</span>`
                      : ''
                  }
                </div>
                <div class="btn-container mt-md-3">
                  <button class="btn btn-xs btn-default btn-link visible-md visible-lg" type="button" data-toggle="collapse" data-target="#vol-detail-01" aria-expanded="${
                    isOpen ? 'true' : 'false'
                  }" aria-controls="vol-detail-01">Mostra dettaglio</button>
                </div>
                ${detailPanel}
              </div>
            </div>
            <div class="abstract-wrap col-sm-5">
              <div class="abstract-cart">
                <div class="flex justify-content-between justify-content-sm-end align-items-top align-items-sm-center">
                  <div class="advantage-detail-spec py-1 me-3 me-md-5">
                    <div class="flex flex-column align-items-sm-end">
                      <p class="price-info">Prezzo al mese</p>
                      <p class="price-detail text-emphasis"><span class="price-value">0</span><span class="price-supvalue">,00</span><span class="price-currency">&euro;</span></p>
                      <div class="inline-block relative">
                        <p class="fs-small mb-0 previous-offer">invece di <del>0,00&euro;</del> al mese</p>
                      </div>
                    </div>
                  </div>
                  <div class="btn-container m-0">
                    <a href="#" title="Acquista" class="btn btn-responsive btn-primary">Acquista</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  id: 'abstract-vol',
  metadata: {
    nestable: true,
    props: { hasBreadcrumb, hasSubtitle, accordionOpen: isOpen, breakpoint },
  },
}
