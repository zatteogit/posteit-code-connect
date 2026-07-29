// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2128-1661
// source=kit_posteit_current/includes-da/object/pills-light-genericform-square-controls.html
// component=square-controls/sm
import figma from 'figma'

const instance = figma.selectedInstance

// ATTENZIONE — questo componente si chiama `square-controls/sm` ESATTAMENTE come
// il nodo 2128:1645, ma è un componente diverso: il riquadro è 255×128, cioè
// rapporto 2:1, contro il 168×128 (4:3) dell'altro. Nel DLS quel rapporto ha una
// classe dedicata, `.ratio-2-1` (_forms.scss 878-880), che va in aggiunta a
// `.square-control-button` per sovrascriverne l'`aspect-ratio: 4/3` (riga 837).
// È l'unica differenza reale fra i due, ed è ciò che questo template emette.
// Il nome del file — `-sm-wide` — è mio: serve a distinguerlo, perché due
// template non possono avere lo stesso id Code Connect. Vedi DIVERGENZE punto 1.
// Entrambi i valori del set sono mappati.
const selected = instance.getEnum('state', {
  default: false,
  selected: true,
})

const ICONSET = '/assets-da/core/img/iconset'

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) NOME DUPLICATO: `square-controls/sm` esiste due volte in questo file (nodi
//    2128:1645 e 2128:1661). Vanno rinominati per rapporto e non per taglia —
//    per esempio `square-controls/4-3` e `square-controls/2-1` — visto che è
//    l'`aspect-ratio` l'unica cosa che il CSS distingue davvero. Finché il nome
//    resta duplicato, chi cerca il componente in Figma non sa quale dei due sta
//    prendendo.
// 2) IL RAPPORTO NON È UNA PROPERTY ma un componente separato. Con `.ratio-2-1`
//    già pronto nel DLS, la forma giusta è UN solo `square-control` con una
//    VARIANT `ratio` (4-3 / 2-1), che collasserebbe tutti e tre i componenti
//    attuali in uno.
// 3) Valgono qui anche i punti 2-5 di square-controls-lg.figma.ts:
//    `square-control-check` è un hook senza CSS, l'icona viene da una libreria
//    esterna e non ha property, manca l'etichetta, e non esiste un componente
//    gruppo che porti il `name` condiviso fra i radio.
export default {
  example: figma.code`
    <div class="square-control square-control-check">
      <label class="square-control-label" for="square-control-01">
        <input type="radio" id="square-control-01" name="square-control-group-01"${
          selected ? ' checked' : ''
        }>
        <div class="square-control-button ratio-2-1">
          <span class="square-control-button-icon"><img src="${ICONSET}/042a-panorama-m.svg" alt="" width="22px" height="22px"></span>
          <span class="square-control-button-label">Etichetta opzione</span>
        </div>
      </label>
    </div>
  `,
  id: 'square-controls-sm-wide',
  metadata: {
    nestable: true,
    props: { selected, size: 'sm', ratio: '2-1' },
  },
}
