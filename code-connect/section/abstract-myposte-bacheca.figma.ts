// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=3988-100021
// source=kit_posteit_current/pages/posteit-area/private/myposte/bacheca.shtml
// component=abstract/myposte-bacheca
import figma from 'figma'

const instance = figma.selectedInstance

// L'intestazione della bacheca: breadcrumb e titolo su una colonna sola
// (bacheca.shtml righe 38-68). È la più semplice delle intestazioni MyPoste.
//
// I filtri e la ricerca che il componente Figma disegna NON stanno qui: nel kit
// sono in un `#content-filter` SEPARATO, subito dopo l'intestazione (righe 70 e
// seguenti) — vedi DIVERGENZE punto 1.
//
// ATTENZIONE — varianti breakpoint.
// Il markup non cambia: la sola differenza responsive è `hidden-sm hidden-xs`
// sul breadcrumb. Tutti i valori mappano quindi a stringa vuota — mappati TUTTI,
// così nessuno resta `undefined` — e la property resta esposta in metadata.props.
const breakpoint = instance.getEnum('breakpoint', {
  lg: '',
  md: '',
  sm: '',
  xs: '',
})

// `option` ha UN SOLO valore — vedi DIVERGENZE punto 3. È mappato: un valore non
// mappato diventerebbe `undefined` a runtime.
const option = instance.getEnum('option', {
  close: 'close',
})

// La ricerca è un figlio già mappato (`text-field/search`, page Input): la
// risolvo per id Code Connect. `findConnectedInstance` torna un ErrorHandle
// truthy in caso di fallimento, non `null`: per questo il controllo è su
// `type === 'INSTANCE'`.
const searchField = instance.findConnectedInstance('text-field-search')
let searchFieldCode
if (searchField && searchField.type === 'INSTANCE') {
  searchFieldCode = searchField.executeTemplate().example
}

// I filtri sono istanze di `link/lever`, mappato il 02/08.
// Erano `.atom/button-group/chip/single`, cioè la classe SBAGLIATA: il kit qui
// rende `a.link-lever` (bacheca.shtml:96-109), non `label.switch > span.lever`.
// Le 15 istanze sono state migrate su `link/lever` il 02/08 (atto 27) — vedi
// DIVERGENZE punto 2, ora chiuso.
// `executeTemplate()` torna `ResultSection[]`: le sezioni vanno solo
// interpolate, mai concatenate con `+` o `.join()`.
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

// Cinque filtri: Tutti · Da fare · Novità · Altro · Avvisi (bacheca.shtml:96-109).
// Il contenitore è `.scroll-content-x > ul.list-inline-basic` dentro un
// `col-sm-6`: misurato dal DOM il 02/08, `flex-wrap: nowrap` + `overflow-x:auto`
// sull'`ul` — le pillole NON vanno a capo, scorrono (scroll attivo a 360/375/414
// e anche a 768/900, perché qui la colonna dà solo 348 di luce). Gap effettivo
// fra due pillole: 8 (`li` margin-left/right 4).
const filterBlock =
  searchFieldCode || levers.length
    ? figma.code`
    <div class="content" id="content-filter">
      <div class="content-wrap">
        <div class="container">
          <div class="row">
            <div class="col-sm-6">${searchFieldCode}<div class="scroll-content-x"><ul class="list-inline-basic"><li>${leverAt(0)}</li><li>${leverAt(1)}</li><li>${leverAt(2)}</li><li>${leverAt(3)}</li><li>${leverAt(4)}</li></ul></div></div>
          </div>
        </div>
      </div>
    </div>`
    : ''

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) IL COMPONENTE COMPRENDE DUE SEZIONI DIVERSE. Nel kit l'intestazione
//    (`#content-abstract`) e la barra di ricerca e filtri (`#content-filter`)
//    sono due `.content` fratelli, non uno solo: hanno id diversi perché il CSS
//    li tratta diversamente. In Figma sono disegnati come un blocco unico. Le
//    emetto entrambe per fedeltà al disegno, ma vanno separate in due componenti
//    — anche perché `#content-filter` esiste identico anche su `conti.shtml`,
//    quindi è riusabile.
// 2) ~~NEL KIT I FILTRI NON SONO CHIP.~~ CHIUSA il 02/08 (atto 27). La
//    divergenza era giusta e ora è risolta in Figma: costruita la famiglia
//    `link/lever` (11696:282) sull'ancora vera — `a.link-lever`,
//    core.css:5913-5951 — e migrate le 15 istanze di
//    `.atom/button-group/chip/single` che disegnavano questa riga. Le due classi
//    rendono quasi identiche (stessa larghezza, raggio, bordo, colori e icona)
//    ma NON la stessa altezza: 31.265625 contro 35.015625, per un refuso di una
//    lettera nel kit (`padding: 0.125px` qui, `0.125rem` là). Il chip resta la
//    modellazione giusta del suo `label.switch > input + span.lever`, che qui
//    non c'è.
// 2-bis) L'`<li>` ATTIVO NON PORTA LA SUA CLASSE. Nel kit lo stato attivo sta su
//    due nodi (`<li class="active">` e `<a class="link-lever active">`); il
//    template emette solo il secondo, perché da qui non si legge la variante
//    `State` delle istanze figlie. È inerte sul render (nessuna regola CSS del
//    kit seleziona `.list-inline-basic li.active`), non sul comportamento:
//    `scrollTabsCentered` (utilita.js:950-963) centra la pillola attiva.
// 2-ter) LA VARIANTE `xs` NON HA LA RIGA DI FILTRI. Le altre tre l'hanno; il kit
//    la rende a ogni larghezza (misurato a 360/375/414: c'è, e scorre). Buco di
//    copertura aperto il 02/08.
// 3) `option` HA UN SOLO VALORE (`close`), e per di più il nome non dice cosa
//    governa: presumibilmente un accordion di filtri chiuso. Una variante con un
//    valore solo non è una variante. Da rinominare e completare, o rimuovere.
// 4) NESSUN TESTO HA UNA PROPERTY: titolo e voci del breadcrumb sono cablati.
//    Emetto segnaposto.
// 5) CINQUE DELLE OTTO DIPENDENZE SONO DI LIBRERIE ESTERNE e non risolvibili:
//    `breadcrumb/2`, `text-field/search/filled/option`, `list/box-multi`,
//    `single-button/on-light`, `back-sm-xs`,
//    `accordion-search-sm-xs-a/xs/close`. Alcune hanno un equivalente interno
//    già mappato (`breadcrumbs`, `text-field/search`, `button/default/on-light`)
//    e vanno sostituite; le altre due — la lista multipla e l'accordion di
//    ricerca — non hanno controparte nemmeno nel kit.
export default {
  example: figma.code`
    <div class="content display-pop" id="content-abstract">
      <div class="content-wrap">
        <div class="container">
          <div class="row">
            <div class="col-sm-7 hidden-sm hidden-xs">
              <nav aria-label="Percorso di navigazione">
                <ol class="breadcrumb breadcrumb-xs-trim-a breadcrumb-sm-trim-a breadcrumb-md-trim-b">
                  <li><a href="#" title="Torna a MyPoste"><span>My Poste</span></a></li>
                  <li class="active" aria-current="page"><span>Bacheca</span></li>
                </ol>
              </nav>
            </div>
          </div>
          <div class="row">
            <div class="col-sm-12">
              <div class="abstract-wrap">
                <div class="abstract">
                  <div class="abstract-heading"><h1>Bacheca</h1></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    ${filterBlock}
  `,
  id: 'abstract-myposte-bacheca',
  metadata: {
    nestable: true,
    props: { breakpoint, option },
  },
}
