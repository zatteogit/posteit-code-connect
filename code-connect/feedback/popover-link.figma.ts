// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=3504-57788
// source=kit_posteit_current/assets-da/core/css/dls/_base-element.scss
// component=popover-link
import figma from 'figma'

const instance = figma.selectedInstance

// Variante del popover con un elenco di link al posto del testo. Vale la stessa
// premessa di `popover`: nel sorgente del kit il pannello NON esiste, lo genera
// il JS di Bootstrap dagli attributi `data-*` sul trigger. Il CSS di riferimento
// è `_base-element.scss` 2432-2457.
//
// NOME DELLA PROPERTY — CORRETTO. Si chiamava `Property 1` (nome automatico
// di Figma); è stata rinominata `placement` in Figma. Resta valido che ha UN
// SOLO valore (`left`) — vedi DIVERGENZE punto 2. È mappato: un valore non
// mappato diventerebbe `undefined` a runtime.
const placement = instance.getEnum('placement', {
  left: 'left',
})

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) NON È UN COMPONENTE DIVERSO DA `popover`. L'unica differenza è il contenuto:
//    una lista di link invece di un paragrafo. Con uno slot sul contenuto — che
//    oggi non c'è su nessuno dei due — i due componenti collasserebbero in uno.
// 2) `placement` HA UN SOLO VALORE. Una variante con un valore solo non è una
//    variante: o si aggiungono le altre posizioni (il CSS le supporta tutte e
//    quattro), o va rimossa. IL NOME — CORRETTO: si chiamava `Property 1`
//    (nome automatico di Figma) ed è stato rinominato `placement`.
// 3) I LINK NON HANNO PROPERTY. Nessun testo, nessun href, nessun numero di voci:
//    emetto due link segnaposto. Serve uno slot, o almeno property TEXT.
// 4) `Dividers` è dichiarato fra le dipendenze in Figma ma è un componente di una
//    LIBRERIA ESTERNA a questo file, senza Code Connect. Nel kit il separatore fra
//    voci di lista è un `border-top` sul <li> (`.list-bordered li`,
//    _base-element.scss 3367) o un `<hr>`: non è un componente. Emetto una lista
//    con `list-bordered`, che è l'idioma del DLS, e segnalo che l'istanza va
//    sostituita.
// 5) `button/href`, anch'esso dichiarato fra le dipendenze, è di libreria esterna
//    e non risolvibile. Dentro un popover il DLS non ha bottoni: le voci sono
//    link semplici.
export default {
  example: figma.code`<div class="popover ${placement}" role="tooltip"><div class="arrow"></div><div class="popover-content"><ul class="list-arrow list-bordered"><li><a href="#" title="Prima voce">Prima voce</a></li><li><a href="#" title="Seconda voce">Seconda voce</a></li></ul></div></div>`,
  id: 'popover-link',
  metadata: {
    nestable: true,
    props: { placement },
  },
}
