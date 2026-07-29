// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=4117-43833
// source=kit_posteit_current/includes-da/object/pills-light-infotabs.html
// component=tab/mobile
import figma from 'figma'

const instance = figma.selectedInstance

// La forma mobile della navigazione a tab. Nel kit, sotto sm, `list/content`
// viene nascosta e al suo posto compare una `<select class="form-control
// self-select">` con le stesse voci, dentro una `.select-wrapper.select-cyan`
// (pills-light-infotabs.html righe 10-27). Gli attributi `data-select-type`,
// `data-select-nav` e `data-select-content` sono l'aggancio del JS che tiene
// sincronizzate select e tab.
//
// `state` in Figma disegna il menu chiuso e aperto. Nel DOM non c'è nulla che
// cambi: l'apertura di una `<select>` la gestisce il browser — vedi DIVERGENZE
// punto 2. Entrambi i valori sono mappati a `false`/`true` per non produrre
// `undefined` a runtime, ma non entrano nel markup.
const isOpen = instance.getEnum('state', {
  close: false,
  open: true,
})

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) IN FIGMA È UNA LISTA, NEL KIT È UNA `<select>`. Il componente dichiara fra
//    le dipendenze `.atom/list/content-item` e le due frecce
//    `base/007a-expand-more-m` / `base/007b-expand-less-m`: è disegnato come un
//    menu a tendina costruito a mano, con voci cliccabili e una freccia che
//    ruota. Il kit usa invece il controllo nativo, dove le voci sono `<option>` e
//    la freccia la disegna il CSS della `.select-wrapper`. Sono due controlli
//    diversi: non risolvo né le istanze delle voci né quelle delle frecce, perché
//    emetterebbero markup che nel kit non esiste. Va deciso col team quale dei
//    due è quello giusto — la `<select>` nativa è più accessibile e più semplice,
//    ma non permette icone né descrizioni.
// 2) `state` NON È ESPRIMIBILE. Chiuso e aperto di una `<select>` sono stati del
//    browser, non del DOM: non c'è nessun attributo o classe da emettere. Le due
//    varianti producono lo stesso markup. Se si passasse al menu costruito a mano
//    del punto 1 diventerebbero `aria-expanded` più una classe, ma allora sarebbe
//    un altro componente.
// 3) LE OPZIONI SONO CABLATE. Non c'è nessuna property per l'elenco: emetto due
//    opzioni segnaposto. Il contenuto deve corrispondere voce per voce a quello
//    di `list/content`, ma niente lo garantisce — è lo stesso problema del `name`
//    condiviso già visto sui gruppi di radio.
// 4) MANCA IL LEGAME COL RESTO. `data-select-nav` e `aria-controls` puntano agli
//    id della navigazione verticale e dei pannelli: sono per-istanza, non hanno
//    property, e attraversano tre componenti. Emetto segnaposto coerenti con
//    quelli di list-content.figma.ts, da ricucire in integrazione.
// 5) `select-cyan` è la variante colorata della `.select-wrapper` usata qui e non
//    altrove: non è modellata in Figma. La emetto come nel kit.
export default {
  example: figma.code`
    <div class="form-group mt-0">
      <div class="select-wrapper select-cyan">
        <label for="tab-mobile-01" class="control-label sr-only">Scegli una sezione</label>
        <select id="tab-mobile-01" class="form-control self-select" data-select-type="infotabs" data-select-nav="vertical-nav-tabs-01" aria-controls="vtabs1 vtabs2">
          <option value="1">Prima voce</option>
          <option value="2">Seconda voce</option>
        </select>
      </div>
    </div>
  `,
  id: 'tab-mobile',
  metadata: {
    nestable: true,
    props: { open: isOpen },
  },
}
