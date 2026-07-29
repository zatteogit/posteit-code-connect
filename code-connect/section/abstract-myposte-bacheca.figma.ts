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

// I filtri sono istanze di `.atom/button-group/chip/single`, già mappato.
// `executeTemplate()` torna `ResultSection[]`: le sezioni vanno solo
// interpolate, mai concatenate con `+` o `.join()`.
const chips = instance.findConnectedInstances(
  (node) => node.codeConnectId() === 'atom-button-group-chip-single',
)

function chipAt(index: number) {
  const chip = chips[index]
  if (chip && chip.type === 'INSTANCE') {
    return chip.executeTemplate().example
  }
  return ''
}

const filterBlock =
  searchFieldCode || chips.length
    ? figma.code`
    <div class="content" id="content-filter">
      <div class="content-wrap">
        <div class="container">
          <div class="row">
            <div class="col-sm-12">${searchFieldCode}<ul class="list-inline-basic mt-0"><li class="mb-2">${chipAt(0)}</li><li class="mb-2">${chipAt(1)}</li></ul></div>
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
// 2) NEL KIT I FILTRI NON SONO CHIP. Sono `<a class="link-lever">` dentro una
//    `ul.list-inline-basic`, cioè link a pastiglia — non gli `switch`/`lever`
//    con input nascosto dei chip (vedi le note in
//    atom-button-group-chip-single.figma.ts). Risolvo comunque le istanze
//    mappate, ma i due costrutti sono diversi: `link-lever` naviga, il chip
//    seleziona. Va deciso quale dei due è quello giusto per un filtro.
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
