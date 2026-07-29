// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=3514-50248
// source=kit_posteit_current/pages/posteit-area/private/myposte/index.shtml
// component=carousel-servizi
import figma from 'figma'

const instance = figma.selectedInstance

// Il carosello dei servizi in evidenza / operazioni veloci: nel kit è
//   <div class="slick-scroll">
//     <div class="row slick-scroll-items-evidence"> …voci… </div>
//   </div>
// dentro una riga con `equalize-group` (myposte/index.shtml righe 106-110,
// home.shtml righe 113-116).
//
// L'inizializzazione è in poste-it.js righe 321-342: otto voci visibili su
// desktop, sei sotto 992px, 3,5 sotto 768px — il mezzo è voluto, serve a far
// capire che si scorre. Frecce e puntini sono disattivati (`dots: false`), quindi
// questo carosello NON ha controlli visibili: si scorre trascinando.
//
// ATTENZIONE — varianti breakpoint.
// Il markup è lo stesso a tutti i breakpoint: cambia solo `slidesToShow`, che è
// configurazione JS. Tutti i valori mappano quindi a stringa vuota — mappati
// TUTTI, così nessuno resta `undefined` — e la property resta esposta in
// metadata.props. Vedi anche DIVERGENZE punto 2.
const breakpoint = instance.getEnum('breakpoint', {
  'md-lg': '',
  xs: '',
  sm: '',
})

// Le voci sono istanze figlie ripetute di `.atom/carousel-servizio/sm-xs`, già
// mappato: le risolvo per id Code Connect — condividono il nome del layer,
// quindi `findConnectedInstance` restituirebbe sempre la prima.
// `executeTemplate()` torna `ResultSection[]`: le sezioni vanno solo
// interpolate, mai concatenate con `+` o `.join()`.
const items = instance.findConnectedInstances(
  (node) => node.codeConnectId() === 'atom-carousel-servizio-sm-xs',
)

function itemAt(index: number) {
  const item = items[index]
  if (item && item.type === 'INSTANCE') {
    return item.executeTemplate().example
  }
  return ''
}

// Il kit ne mostra dieci: risolvo fino a quel numero.
const services = Array.from({ length: 10 }, (_unused, index) => itemAt(index))

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) MANCA IL TITOLO DELLA SEZIONE. Nel kit il carosello è sempre preceduto da
//    un `<h2 class="content-heading">` — "Servizi in evidenza" sulla home,
//    "Operazioni veloci" nell'area riservata: senza, il gruppo di link non ha
//    nome. Non è modellato in Figma. Lo emetto con un segnaposto, ma serve una
//    property TEXT.
// 2) VALORE SENZA NOME — CORRETTO. Il terzo valore di `breakpoint` si chiamava
//    letteralmente `breakpoint3`, un segnaposto mai rinominato: è stato
//    verificato che fissa il modo `sm` della collection Breakpoint ed è stato
//    rinominato `sm` in Figma. Resta valido che nessuno dei tre valori produce
//    markup, perché la differenza è solo in `slidesToShow` lato JS.
// 3) IL NUMERO DI VOCI È FISSO NEL DISEGNO. Risolvo fino a dieci istanze, quante
//    ne ha il kit; oltre, le successive NON vengono emesse. Serve una property
//    SLOT.
// 4) `equalize-group` NON È MODELLATA. È la classe che pareggia l'altezza delle
//    voci (`equalize-group-1` sulla home, `equalize-group-2` più
//    `equalize-forced` nell'area riservata): senza, le voci con etichetta su due
//    righe sballano l'allineamento. La emetto, ma il numero del gruppo dipende
//    da quanti gruppi ci sono nella pagina — è un contratto di integrazione, non
//    una property del componente.
// 5) `.slick-scroll` NON HA NESSUNA REGOLA CSS: è puro aggancio JS. L'unica
//    regola sul carosello è `.slick-scroll-items-evidence .slick-list { padding }`
//    (accessible-slick-theme.scss 189-191). Da documentare come hook.
export default {
  example: figma.code`
    <div class="row">
      <div class="col-sm-12"><h2 class="content-heading text-left mt-0">Titolo della sezione</h2></div>
    </div>
    <div class="row row-space equalize-group equalize-group-1">
      <div class="col-xs-12 equalize-forced">
        <div class="slick-scroll">
          <div class="row slick-scroll-items-evidence">${services}</div>
        </div>
      </div>
    </div>
  `,
  id: 'carousel-servizi',
  metadata: {
    nestable: true,
    props: { breakpoint },
  },
}
