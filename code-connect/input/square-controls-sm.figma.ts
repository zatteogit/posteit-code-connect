// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2128-1645
// source=kit_posteit_current/includes-da/object/pills-light-genericform-square-controls.html
// component=square-controls/sm
import figma from 'figma'

const instance = figma.selectedInstance

// Gemello di `square-controls/lg`: STESSO MARKUP. Nel DLS la taglia non è una
// classe ma la larghezza della colonna Bootstrap che contiene il controllo
// (`col-sm-3` qui, `col-sm-6` per lg) — vedi DIVERGENZE punto 1 di
// square-controls-lg.figma.ts, che vale identico anche qui.
// Entrambi i valori del set sono mappati.
const selected = instance.getEnum('state', {
  default: false,
  selected: true,
})

const ICONSET = '/assets-da/core/img/iconset'

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) DUE COMPONENTI DIVERSI HANNO LO STESSO NOME. In questo file esistono due
//    `square-controls/sm`: questo (nodo 2128:1645, riquadro 168×128 = 4/3) e
//    2128:1661 (255×128 = 2/1). Il nome identico li rende indistinguibili
//    nell'elenco dei componenti e in qualunque ricerca — è già un problema per
//    chi disegna, prima ancora che per il Code Connect. Il secondo va rinominato:
//    il rapporto 2:1 nel DLS ha una classe sua, `.ratio-2-1` (_forms.scss 878),
//    quindi il nome giusto è qualcosa come `square-controls/sm-wide`.
//    Vedi square-controls-sm-wide.figma.ts.
// 2) Valgono qui anche i punti 1-5 di square-controls-lg.figma.ts: `lg`/`sm` non
//    si distinguono in codice, `square-control-check` è un hook inerte, l'icona
//    viene da una libreria esterna e non ha property, manca l'etichetta, e non
//    esiste un componente gruppo che porti il `name` condiviso.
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
  id: 'square-controls-sm',
  metadata: {
    nestable: true,
    props: { selected, size: 'sm' },
  },
}
