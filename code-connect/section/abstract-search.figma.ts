// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2960-29375
// source=kit_posteit_current/pages/posteit-area/cerca/cerca.shtml
// component=abstract/search
import figma from 'figma'

const instance = figma.selectedInstance

// Il titolo della pagina. La property e' arrivata dopo la prima stesura di
// questo template — vedi DIVERGENZE punto 1, che per meta' e' chiuso.
const titolo = instance.getString('Titolo')

// L'intestazione della pagina di ricerca: titolo e barra di ricerca a tutta
// larghezza (cerca.shtml righe 60-92). La barra è dentro un `<form>` con la sua
// `aria-label`, che è ciò che la rende inviabile — vedi DIVERGENZE punto 2.
//
// ATTENZIONE — varianti breakpoint.
// Il markup non cambia: il campo è a larghezza piena in tutti i breakpoint.
// Tutti i valori mappano quindi a stringa vuota — mappati TUTTI, così nessuno
// resta `undefined` — e la property resta esposta in metadata.props.
const breakpoint = instance.getEnum('breakpoint', {
  lg: '',
  md: '',
  sm: '',
  xs: '',
})

// Il campo di ricerca è un figlio già mappato (`text-field/search`, page Input):
// lo risolvo per id Code Connect invece di riscriverlo. `findConnectedInstance`
// torna un ErrorHandle truthy in caso di fallimento, non `null`: per questo il
// controllo è su `type === 'INSTANCE'`.
const searchField = instance.findConnectedInstance('text-field-search')
let searchFieldCode
if (searchField && searchField.type === 'INSTANCE') {
  searchFieldCode = searchField.executeTemplate().example
}

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) ~~IL COMPONENTE HA UNA SOLA PROPERTY~~ META' CHIUSA. La property TEXT
//    `Titolo` esiste e questo template ora la legge: l'`<h1>` non e' piu' un
//    segnaposto. Resta cablato il PLACEHOLDER del campo, che arriva
//    dall'istanza figlia `text-field/search`.
// 2) MANCA IL `<form>`. Nel kit la barra sta sempre dentro
//    `<form aria-label="…" action="…">`: senza, premere invio non fa nulla. Non è
//    modellato in Figma, ma appartiene a questo componente e non alla pagina —
//    lo emetto, con l'`action` come segnaposto.
// 3) `text-field/search` EMETTE UN `<a>` AL POSTO DI UN `<button type="submit">`.
//    È il punto 2 di text-field-search.figma.ts: il bottone della ricerca nel kit
//    è un submit, mentre `button/icon/on-light` produce un link. Dentro un form
//    la differenza è sostanziale — cliccarlo non invia nulla. Va risolto sul
//    componente bottone.
// 4) MANCA IL BLOCCO DEI SUGGERIMENTI. Sotto la barra il kit ha una sezione
//    "Qualche suggerimento?" (cerca.shtml righe 100-108), oggi con `sr-only`:
//    non è modellata in Figma. Non la emetto.
export default {
  example: figma.code`
    <div class="content" id="content-abstract">
      <div class="content-wrap">
        <div class="container">
          <div class="row">
            <div class="col-sm-12 col-structure">
              <div class="abstract">
                <div class="abstract-heading text-center">
                  <h1>${titolo}</h1>
                </div>
              </div>
              <form aria-label="Ricerca nel sito" action="#">${searchFieldCode}</form>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  id: 'abstract-search',
  metadata: {
    nestable: true,
    props: { breakpoint },
  },
}
