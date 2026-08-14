// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=11317-464
// source=kit_posteit_current/includes-da/navigation/drilldown-menu.html
// component=drilldown/layer
import figma from 'figma'

const instance = figma.selectedInstance

// Una colonna del menu a livelli. Nel kit è
//   <div class="col-sm-8 col-md-4 hidden-xs hidden-sm" id="layer-01">
//     <div class="drilldown-layer-wrap-sronly"> … titolo e descrizione sr-only …
//     <div class="drilldown-layer-wrap drilldown-layer-wrap-visible">
//       <div class="drilldown-section-wrap"><div class="drilldown-section"> …
// (drilldown-menu.html righe 14-22; core.css 12145-12249).
//
// I tre layer si affiancano da md in su; sotto, uno per volta. Le larghezze
// sono 388 a lg, 321 a md, 496 a sm, 100vw a xs — cioè **non seguono la
// colonna Bootstrap in modo lineare**: sm è più largo di md, perché lì il menu
// è un pannello unico e non tre colonne. È il numero che sorprende, e la
// ragione per cui vale la pena averlo scritto.
//
// Le voci sono istanze figlie di `.building-blocks/drilldown/item`, già
// mappato: le risolvo per id Code Connect. `executeTemplate()` torna
// `ResultSection[]`: si interpola, non si concatena con `+` o `.join()`.
const voci = instance.findConnectedInstances((node) => node.codeConnectId() === 'building-blocks-drilldown-item')

function voceAt(index: number) {
  const voce = voci[index]
  if (voce && voce.type === 'INSTANCE') {
    return voce.executeTemplate().example
  }
  return ''
}

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) NESSUNA PROPERTY, e il layer ne avrebbe due evidenti: il titolo (`<h3>`,
//    22/30) e l'`id` (`layer-01|02|03`), che è ciò che i `<button>` delle voci
//    puntano con `aria-controls`. Senza l'id il menu non funziona. Emetto
//    segnaposto.
// 2) I DIVISORI SONO DI CHI STA ACCANTO, non del layer. `layer-02` porta
//    `border-left: 1px #DBE8F8`, `layer-03` `2px #fff`, e il pannello dashboard
//    ha i suoi (#F2F8FF / #DBE8F8): sono tre regole per posizione, non una
//    proprietà del componente. Un layer istanziato «da solo» non ha divisori,
//    e il modello non dice quale sia.
// 3) IL TITOLO sr-only È UN BLOCCO A PARTE. `.drilldown-layer-wrap-sronly`
//    contiene un `<h2>` e un `<p>` che nessuno vede e che danno il contesto a
//    chi usa uno screen reader: è la parte accessibile del menu, e in Figma
//    non c'è nulla che ne ricordi l'esistenza. La emetto.
// 4) LA VISIBILITÀ DEL LAYER È JS. `drilldown-layer-wrap-visible` viene messa e
//    tolta durante la navigazione fra livelli: lo stato «quale layer si vede»
//    non è una variante ma un momento dell'interazione. Emetto il layer
//    visibile, che è quello che il disegno mostra.
export default {
  example: figma.code`
    <div class="col-sm-8 col-md-4 hidden-xs hidden-sm" id="layer-01">
      <div class="drilldown-layer-wrap-sronly">
        <h2 class="sr-only">Menu di navigazione</h2>
        <p class="sr-only">Primo livello del menu di navigazione</p>
      </div>
      <div class="drilldown-layer-wrap drilldown-layer-wrap-visible">
        <div class="drilldown-section-wrap">
          <div class="drilldown-section">
            <div class="drilldown-section-obj">
              <h3>Il mondo Poste</h3>
              <ul>${voceAt(0)}${voceAt(1)}${voceAt(2)}${voceAt(3)}${voceAt(4)}${voceAt(5)}</ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  id: 'drilldown-layer',
  metadata: {
    nestable: true,
  },
}
