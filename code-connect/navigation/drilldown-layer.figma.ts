// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=18118-2971
// source=kit_posteit_current/includes-da/navigation/drilldown-menu.html
// component=drilldown-layer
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
// Le voci sono istanze figlie di `building-block-drilldown-item`, già
// mappato: le risolvo per id Code Connect. `executeTemplate()` torna
// `ResultSection[]`: si interpola, non si concatena con `+` o `.join()`.
const heading = instance.getString('Heading')
const items = instance.getSlot('Items')
const content = instance.getEnum('content', {
  custom: 'custom',
  root: 'root',
  category: 'category',
  detail: 'detail',
  // [28/09] `sections` = il layer la cui `.drilldown-section` contiene più blocchi
  // `.drilldown-section-obj` (un separatore e poi gruppi con `<h4>`), come il terzo
  // layer di drilldown-menu.html (righe 183-200). Non ha titolo né voci proprie: i
  // blocchi stanno nello slot `Sections`.
  sections: 'sections',
})
const sezioni = instance.getSlot('Sections')

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) Titolo e voci sono ora configurabili. L'`id` (`layer-01|02|03`) resta un
//    dato di integrazione: è ciò che i button delle voci puntano con
//    `aria-controls`.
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
            ${content === 'sections' ? sezioni : figma.code`<div class="drilldown-section-obj">
              <h3>${heading}</h3>
              <ul>${items}</ul>
            </div>`}
          </div>
        </div>
      </div>
    </div>
  `,
  id: 'drilldown-layer',
  metadata: {
    nestable: true,
    props: { content },
  },
}
