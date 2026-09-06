// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=18205-132347
// source=kit_posteit_current/pages/posteit-area/private/myposte/index.shtml
// component=carousel/h-scroll/box-message
// cc-gate: nodo-assente-dichiarato
// ⚠ IL NODO CITATO SOPRA NON ESISTE PIU', E NON VA RIPUNTATO A CASO.
// Il gate lo riporta come «NODO ASSENTE DAL DUMP»: `18205:*` e' un id morto, e
// nel file non c'e' nessun componente con questo nome — cercato per «carousel»,
// «scroll», «mosaic», «news», «promotion», «box-message».
//
// Non e' una dimenticanza: il carosello `slick-h-scroll` in questo file NON e'
// un componente, e' una RICETTA di composizione applicata per pagina — riga
// `row row-space` col `margin-top` responsive, pista `.slick-list` che ritaglia
// a `contenuto + 36`, slide larghe `(contenuto - gutter x (n-1))/n`, puntini
// `ABSOLUTE` ancorati `MAX`. Il 02/09 la ricetta e' stata portata a 38 nodi di
// pagina, e nessuno di quei nodi e' un COMPONENT.
//
// ⚠ AGGIORNAMENTO 04/09: la PISTA e' stata componentizzata — `carousel-track`
// (19441:4986), con lo SLOT `Slides`. Ma questo template NON va ripuntato li':
// modella la RIGA, cioe' `<div class="row slick-h-scroll-items">`, che e'
// l'elemento che il markup scrive davvero; la pista `.slick-list` invece nel
// markup non esiste — la inietta slick a runtime (poste-it.js:264) — e il suo
// template infatti non emette markup proprio.
//
// La riga resta composizione di pagina: il `margin-top` responsive della
// `.row-space`, la classe di init di slick e i `data-slick` cambiano per
// consumatore. Finche' resta cosi', questo template e' senza bersaglio, e il
// markup del kit qui sotto e' la ricerca gia' fatta.
import figma from 'figma'

const instance = figma.selectedInstance
const items = instance.getSlot('Items')

// Il breakpoint cambia misure, clipping e quantità visibile, non il markup.
const breakpoint = instance.getEnum('breakpoint', {
  xs: '',
  sm: '',
  md: '',
  lg: '',
})

export default {
  example: figma.code`
    <div
      class="row row-space slick-h-scroll-item-double equalize-wrap equalize-forced"
      aria-labelledby="carousel-heading-01"
    >
      ${items}
    </div>
  `,
  id: 'carousel-h-scroll-box-message',
  metadata: {
    nestable: true,
    props: { breakpoint },
  },
}
