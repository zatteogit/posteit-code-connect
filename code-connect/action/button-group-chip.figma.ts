// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=9187-14817
// source=kit_posteit_current/includes-da/object/pills-light-genericform-otherelements.html
// component=button-group/chip
import figma from 'figma'

const instance = figma.selectedInstance

// `Selection` sceglie QUALE dei due atomi il gruppo contiene, non una classe:
// nel kit il contenitore `.container-switch` è identico per radio e checkbox
// (_forms.scss 1054-1062, che nasconde gli input e rende cliccabili le label).
// La differenza sta tutta nell'`<input type>` dentro l'atomo. Entrambi i valori
// sono mappati: un valore non mappato diventerebbe `undefined` a runtime.
const selection = instance.getEnum('Selection', {
  multiple: 'multiple',
  single: 'single',
})

// I chip sono istanze figlie fisse del gruppo, non INSTANCE_SWAP. Li risolvo per
// id Code Connect invece che per nome layer, così il template non si rompe se in
// Figma il layer viene rinominato. `executeTemplate()` restituisce
// `ResultSection[]`: le sezioni vanno solo interpolate, mai concatenate con `+`
// o `.join()`.
const chipId =
  selection === 'single' ? 'atom-button-group-chip-single' : 'atom-button-group-chip-multiple'

const chips = instance.findConnectedInstances((node) => node.codeConnectId() === chipId)

function chipItem(index: number) {
  const chip = chips[index]
  if (chip && chip.type === 'INSTANCE') {
    return figma.code`<li class="mb-2">${chip.executeTemplate().example}</li>`
  }
  return ''
}

const firstChip = chipItem(0)
const secondChip = chipItem(1)
const thirdChip = chipItem(2)
const fourthChip = chipItem(3)

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) IL KIT HA DUE FORME DIVERSE PER LO STESSO GRUPPO, e nessuna property le
//    distingue:
//      - lista verticale che va a capo: `.container-switch > ul.list-inline-basic
//        > li.mb-2` (otherelements righe 343-372) — è la forma della demo del
//        DLS, quella che emetto;
//      - striscia orizzontale scrollabile: `.container-switch.scroll-content-x`
//        con le label come figli diretti, dentro `.slick-scroll-filter`
//        (cerca-mappa-risultati.shtml righe 127-146) — è la forma usata nelle
//        pagine di ricerca reali.
//    Servirebbe una variante `layout` (wrap / scroll) sul gruppo.
// 2) IL GRUPPO NON DICHIARA IL PROPRIO NOME. Con `Selection=single` i radio sono
//    mutuamente esclusivi solo se condividono l'attributo `name`, che nel kit è
//    per-gruppo (`options-choose21` su tutte e quattro le opzioni, otherelements
//    righe 347-368). Quel valore vive sull'atomo, che non può conoscerlo: serve
//    una property TEXT `group-name` QUI, ereditata dai figli. Finché non c'è,
//    ogni chip emette il proprio segnaposto e la mutua esclusione non funziona.
// 3) MANCA L'ETICHETTA DI GRUPPO. Nel kit i chip di filtro stanno dentro
//    `<fieldset role="radiogroup" aria-label="filtro di ricerca">`
//    (cerca-mappa.shtml riga 109): senza, uno screen reader legge le opzioni
//    senza sapere a cosa si riferiscono. Non lo emetto perché in Figma non c'è
//    nessuna property per il testo dell'etichetta, ma va aggiunto in
//    integrazione — o meglio, modellato come property TEXT sul gruppo.
// 4) IL NUMERO DI CHIP È FISSO NEL DISEGNO. Non essendoci uno slot, risolvo fino
//    a quattro istanze figlie — quante ne mostra la demo del DLS. Se in Figma il
//    gruppo ne contiene di più, le successive NON vengono emesse. Servirebbe una
//    property SLOT `Items`, come su `List/Default`.
// 5) `li.mb-2.active` nel kit porta anche `active` sull'elemento selezionato
//    (otherelements riga 344), ma `.list-inline-basic li.active` non ha nessuna
//    regola nel DLS: è un hook morto. Non lo emetto.
export default {
  example: figma.code`<div class="container-switch"><ul class="list-inline-basic mt-0">${firstChip}${secondChip}${thirdChip}${fourthChip}</ul></div>`,
  id: 'button-group-chip',
  metadata: {
    nestable: true,
    props: { selection },
  },
}
