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
// Quindi o si componentizza la pista (decisione di design, non di manutenzione),
// o questo template resta senza bersaglio. Il markup del kit qui sotto e' la
// ricerca gia' fatta e va conservata in entrambi i casi.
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
