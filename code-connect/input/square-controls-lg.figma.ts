// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2128-1637
// source=kit_posteit_current/includes-da/object/pills-light-genericform-square-controls.html
// component=square-controls/lg
import figma from 'figma'

const instance = figma.selectedInstance

// Il controllo quadrato: un radio invisibile (`opacity: 0`, _forms.scss 824-828)
// sopra una card cliccabile. La selezione è disegnata dal fratello successivo,
// `input:checked ~ .square-control-button` (riga 850), che passa il bordo a 2px
// blu — non c'è nessuna classe di stato da emettere.
// Entrambi i valori del set sono mappati: un valore non mappato diventerebbe
// `undefined` a runtime.
const selected = instance.getEnum('state', {
  default: false,
  selected: true,
})

// L'icona nel kit NON è dello sprite: è un <img> che punta al singolo file
// dell'iconset, con width/height espliciti
// (pills-light-genericform-square-controls.html riga 25). In Figma la dipendenza
// dichiarata è `generali/base/galleria`, un componente di libreria esterna senza
// Code Connect — vedi DIVERGENZE punto 3. Emetto l'asset del kit.
const ICONSET = '/assets-da/core/img/iconset'

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) `lg` E `sm` NON SONO DUE COMPONENTI DIVERSI NEL CODICE. `.square-control`
//    non ha nessuna classe di taglia: la card è `width: 100%` con
//    `aspect-ratio: 4/3` e `min-height: 100px` (_forms.scss 830-844), quindi la
//    dimensione la decide la COLONNA Bootstrap che la contiene — nel kit
//    `col-sm-6` per le grandi e `col-sm-3` per le piccole
//    (square-controls.html righe 21 e 50). Il wrapper di griglia è responsabilità
//    del contesto d'uso, non del componente: `lg` e `sm` producono lo stesso
//    markup. Vanno unificati in un solo `square-control`, con la taglia demandata
//    alla griglia.
// 2) `square-control-check` NON HA NESSUNA REGOLA CSS nel DLS: è un hook di
//    markup presente su tutte le occorrenze del kit ma inerte. Lo mantengo per
//    fedeltà, ma andrebbe rimosso dal kit o implementato.
// 3) L'ICONA VIENE DA UNA LIBRERIA ESTERNA (`generali/base/galleria`), non
//    mappabile da qui, e comunque nel kit non è un'istanza dello sprite ma un
//    <img> verso il singolo .svg dell'iconset. Non c'è nessuna property per
//    scegliere il file: emetto quello del kit (`042a-panorama-m.svg`). Serve una
//    property INSTANCE_SWAP che punti all'iconset interno.
// 4) MANCA L'ETICHETTA. Non c'è nessuna property TEXT per
//    `.square-control-button-label`, che è il testo dell'opzione. Emetto un
//    segnaposto.
// 5) `id` e `name` sono per-istanza: come su tutti i gruppi di radio di questa
//    libreria, il `name` condiviso è ciò che rende le opzioni mutuamente
//    esclusive e va ricucito in integrazione. Non esiste in Figma un componente
//    gruppo per i square-control.
export default {
  example: figma.code`
    <div class="square-control square-control-check">
      <label class="square-control-label" for="square-control-01">
        <input type="radio" id="square-control-01" name="square-control-group-01"${
          selected ? ' checked' : ''
        }>
        <div class="square-control-button">
          <span class="square-control-button-icon"><img src="${ICONSET}/042a-panorama-m.svg" alt="" width="22px" height="22px"></span>
          <span class="square-control-button-label">Etichetta opzione</span>
        </div>
      </label>
    </div>
  `,
  id: 'square-controls-lg',
  metadata: {
    nestable: true,
    props: { selected, size: 'lg' },
  },
}
