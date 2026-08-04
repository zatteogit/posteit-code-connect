// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=11753-16908
// source=kit_posteit_current/includes-da/object/pills-light-genericform-square-controls.html
// component=square-control
import figma from 'figma'

const instance = figma.selectedInstance

// Lo stato non ha una classe dedicata: nel DLS è il selettore nativo checked
// a pilotare il bordo di `.square-control-button`.
const selected = instance.getEnum('state', {
  default: false,
  selected: true,
})

// Il rapporto base è 4/3; soltanto il 2/1 emette la classe di override CSS.
const ratio = instance.getEnum('ratio', {
  '4-3': '',
  '2-1': ' ratio-2-1',
})

// La semantica osservata nel kit è intenzionalmente sparsa: 4-3/single usa
// radio, 2-1/multiple usa checkbox. Il set Figma non inventa gli incroci.
const selection = instance.getEnum('selection', {
  single: 'radio',
  multiple: 'checkbox',
})

const ICONSET = '/assets-da/core/img/iconset'

// NOTE DI INTEGRAZIONE.
// 1) Non esiste un asse size: `.square-control` è width:100% e la larghezza è
//    responsabilità della colonna Bootstrap che contiene il controllo.
// 2) `square-control-check` è presente nel markup del kit ma non ha regole DLS;
//    resta qui per fedeltà all'ancora.
// 3) Figma riusa l'icona di libreria `generali/base/galleria`; il kit usa invece
//    il file SVG dell'iconset. Finché non esiste una property INSTANCE_SWAP,
//    questo template emette il campione reale del kit.
// 4) Etichetta, id e name non sono ancora property Figma. Sono dati per istanza;
//    in particolare il name condiviso rende mutuamente esclusivo un radio group.
export default {
  example: figma.code`
    <div class="square-control square-control-check">
      <label class="square-control-label" for="square-control-01">
        <input type="${selection}" id="square-control-01" name="square-control-group-01"${
          selected ? ' checked' : ''
        }>
        <div class="square-control-button${ratio}">
          <span class="square-control-button-icon"><img src="${ICONSET}/042a-panorama-m.svg" alt="" width="22px" height="22px"></span>
          <span class="square-control-button-label">Etichetta opzione</span>
        </div>
      </label>
    </div>
  `,
  id: 'square-control',
  metadata: {
    nestable: true,
    props: { selected, ratio, selection },
  },
}
