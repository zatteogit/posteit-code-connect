// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2935-57382
// source=kit_posteit_current/pages/posteit-area/form-generic/vol-01.shtml
// component=abstract/vol
import figma from 'figma'

const instance = figma.selectedInstance

// L'intestazione di un flusso di vendita online (VOL): a sinistra nome
// dell'offerta, validità e un toggle "Mostra dettaglio"; a destra il prezzo e la
// CTA, dentro un `.abstract-cart` (vol-01.shtml righe 39-90).
//
// Le classi che la distinguono sono `content-cart` e `concept-app` sul
// `.content`: la prima è ciò che lega l'intestazione alla barra carrello, la
// seconda l'impaginazione da applicazione.
//
// Il componente non ha NESSUNA property — vedi DIVERGENZE punto 1.

// La lista di dettaglio in Figma è un'istanza di `list/container`, di LIBRERIA
// ESTERNA e non risolvibile — vedi DIVERGENZE punto 3. Provo comunque
// `List/Default` di questo file, che è l'equivalente interno.
// `findConnectedInstance` torna un ErrorHandle truthy in caso di fallimento, non
// `null`: per questo il controllo è su `type === 'INSTANCE'`.
const list = instance.findConnectedInstance('list-default')
let listCode
if (list && list.type === 'INSTANCE') {
  listCode = list.executeTemplate().example
}

// Il dettaglio è dentro un collapse, chiuso di default: il toggle è il
// `btn-link` "Mostra dettaglio" (riga 63), visibile solo da md in su.
const detailPanel = listCode
  ? figma.code`<div class="collapse" id="vol-detail-01">${listCode}</div>`
  : ''

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) IL COMPONENTE NON HA NESSUNA PROPERTY. Nome dell'offerta, data di validità,
//    prezzo, label della CTA e voci del breadcrumb sono tutti cablati nel
//    disegno: emetto segnaposto. Per l'intestazione di un flusso di acquisto —
//    dove il prezzo è l'informazione che l'utente controlla prima di procedere —
//    è la mancanza più seria di tutta la page.
// 2) IL BREADCRUMB VIENE DA UNA LIBRERIA ESTERNA (`breadcrumb/2`), benché questo
//    file abbia `breadcrumbs` e `.atom/breadcrumbs-item` mappati. Va sostituito.
//    Nel kit il breadcrumb è `hidden-sm hidden-xs`, quindi sotto sm sparisce
//    senza sostituto.
// 3) `list/container` È ESTERNO. Nel kit il dettaglio dell'offerta è una lista
//    dentro un collapse: l'equivalente interno è `List/Default`, che un template
//    ce l'ha. Lo risolvo se presente, altrimenti ometto il pannello — non
//    invento una lista.
// 4) `CTA` è dichiarato fra le dipendenze ma è anch'esso di LIBRERIA ESTERNA.
//    Nel kit la CTA è `<a class="btn btn-responsive btn-primary">`, cioè
//    `button/default/on-light` di questo file. Va sostituito; nel frattempo
//    emetto il markup del kit.
// 5) IL TOGGLE "MOSTRA DETTAGLIO" È VISIBILE SOLO DA md IN SU
//    (`visible-md visible-lg`, riga 63): sotto md il dettaglio dell'offerta non è
//    raggiungibile in nessun modo da questa intestazione. Riproduco il markup del
//    kit, ma è un buco di accessibilità da segnalare — un utente su mobile non
//    può vedere cosa sta comprando.
// 6) `.abstract-cart` E `content-cart` NON SONO MODELLATE. Sono ciò che lega
//    questa intestazione alla barra carrello (`navbar-content-carrello.html`),
//    che a sua volta non ha un componente Figma — vedi il punto 4 di
//    header-vol-dispositive-preventivi.figma.ts. Il flusso di acquisto è
//    modellato a metà.
export default {
  example: figma.code`
    <div class="content content-cart concept-app display-pop" id="content-abstract">
      <div class="content-wrap">
        <div class="container">
          <div class="row">
            <div class="col-sm-12 hidden-sm hidden-xs">
              <nav aria-label="Percorso di navigazione">
                <ol class="breadcrumb breadcrumb-xs-trim-a breadcrumb-sm-trim-a breadcrumb-md-trim-b">
                  <li><a href="#" title="Home privati"><span>Home privati</span></a></li>
                  <li class="active" aria-current="page"><span>Nome offerta</span></li>
                </ol>
              </nav>
            </div>
          </div>
          <div class="row">
            <div class="abstract-wrap col-sm-7">
              <div class="abstract">
                <div class="abstract-heading">
                  <h1 class="clearfix">Nome offerta</h1>
                  <span class="fs-extrasmall">L'offerta &egrave; attivabile fino al 00/00/0000</span>
                </div>
                <div class="btn-container mt-md-3">
                  <button class="btn btn-xs btn-default btn-link visible-md visible-lg" type="button" data-toggle="collapse" data-target="#vol-detail-01" aria-expanded="false" aria-controls="vol-detail-01">Mostra dettaglio</button>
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
  metadata: { nestable: true },
}
