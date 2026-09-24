// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=9187-14817
// source=kit_posteit_current/includes-da/object/pills-light-genericform-otherelements.html
// component=button-group-chip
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

// I chip stanno nello SLOT `Items` (dal 23/09): chi compone ne mette quanti ne
// servono senza staccare il componente — cerca-mappa ne ha 9. Li risolvo per id
// Code Connect invece che per nome layer, e li emetto TUTTI: il vecchio tetto a
// quattro era la cardinalità fissa del disegno, che lo slot ha tolto. Non uso
// `getSlot('Items')` perché il kit avvolge ogni chip in un `<li class="mb-2">`,
// e `getSlot` restituisce il contenuto intero, senza un punto in cui avvolgere il
// singolo figlio. `executeTemplate()` restituisce `ResultSection[]`: le sezioni
// vanno solo interpolate, mai concatenate con `+` o `.join()`.
const chipId =
  selection === 'single' ? 'atom-button-group-chip-single' : 'atom-button-group-chip-multiple'

const chips = instance
  .findConnectedInstances((node) => node.codeConnectId() === chipId)
  .filter((node) => node.type === 'INSTANCE')

const items = chips.map((chip) => figma.code`<li class="mb-2">${chip.executeTemplate().example}</li>`)

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) IL KIT HA TRE FORME PER LO STESSO GRUPPO, e differiscono solo quando le
//    chip non stanno nella larghezza:
//      - `.container-switch.scroll-content-x > ul.list-inline-basic > li` —
//        striscia che SCORRE (`overflow-x: auto`, `nowrap`, core.css:632), usata
//        su conti.shtml (periodo). È quella che emetto, perché in Figma la radice
//        del gruppo RITAGLIA dal 23/09: il disegno mostra lo stato a riposo dello
//        scroll, e il codice deve scorrere per rendere quello che il disegno dice;
//      - la stessa senza `scroll-content-x` (demo del DLS, otherelements righe
//        343-372; conti.shtml «Risultati per pagina»): va a capo, ma in
//        produzione ha sempre poche chip e non arriva mai alla soglia;
//      - `.container-switch.scroll-content-x` con le label come figli diretti,
//        dentro `.slick-scroll-filter` (cerca-mappa*.shtml righe 127-146): è la
//        forma delle pagine di ricerca, e porta lo slider slick attorno. Va
//        composta in integrazione: in Figma non c'è una property che la chieda.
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
// 4) RISOLTA (23/09): il numero di chip non è più fisso. Lo slot `Items` le
//    contiene tutte e il template le emette tutte.
// 5) `li.mb-2.active` nel kit porta anche `active` sull'elemento selezionato
//    (otherelements riga 344), ma `.list-inline-basic li.active` non ha nessuna
//    regola nel DLS: è un hook morto. Non lo emetto.
export default {
  example: figma.code`<div class="container-switch scroll-content-x"><ul class="list-inline-basic mt-0">${items}</ul></div>`,
  id: 'button-group-chip',
  metadata: {
    nestable: true,
    props: { selection },
  },
}
