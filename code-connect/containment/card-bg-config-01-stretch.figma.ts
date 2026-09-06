// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=18462-10554
// source=kit_posteit_current/includes-da/object/cards-bg-03.html
// component=card-bg-config-01_stretch
import figma from 'figma'

const instance = figma.selectedInstance

const heading = instance.getString('heading')

// Stesso limite di `Card/bg/config-01`: il paragrafo è un layer di testo non
// esposto come property TEXT del componente. Lo leggo per nome layer (che
// coincide con il testo di default) con fallback sul segnaposto del kit.
const paragraphLayer = instance.findText(
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
)
const paragraph =
  paragraphLayer && paragraphLayer.type === 'TEXT'
    ? paragraphLayer.textContent
    : 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.'

// ATTENZIONE — varianti breakpoint.
// `.panel-cards-bg.bg-config-01.mode-stretch .panel-wrap` è definita quattro
// volte, sempre sullo stesso selettore, dentro le quattro media query del
// kit (_base-element.scss riga 1913 per lg, 6213 per xs, 6815 per sm,
// 7179 per md): cambiano solo `background-size`, `background-position` e i
// padding. Il markup è identico in tutti i breakpoint, quindi tutti e 4 i
// valori mappano alla stessa stringa vuota (mappati TUTTI, nessuno resta
// `undefined`) e la property è esposta solo in metadata.props.
const breakpoint = instance.getEnum('breakpoint', {
  lg: '',
  md: '',
  sm: '',
  xs: '',
})

// L'illustrazione: nel kit è una `background-image` inline su
// `.cards-wrap.panel-wrap` (cards-bg-03.html riga 2), non un nodo del DOM,
// quindi non era comunque interpolabile come markup — l'unico uso di questa
// lettura era esporne il nome in metadata.props.
// ⚠ `Image Type` NON C'È PIÙ come property dichiarata (dichiarate oggi:
// heading, Hover Border, Focus Ring, breakpoint): leggerla darebbe sempre
// `undefined`. Tolta la lettura; l'URL segnaposto del kit resta cablato
// come prima, perché non dipendeva da questo valore.

// Footer: gruppo bottoni riusato via id Code Connect, mai hardcoded.
const buttonGroup = instance.findConnectedInstance('button-group-default')
let buttonGroupCode
if (buttonGroup && buttonGroup.type === 'INSTANCE') {
  buttonGroupCode = buttonGroup.executeTemplate().example
}
const footer = buttonGroupCode
  ? figma.code`<div class="panel-footer">${buttonGroupCode}</div>`
  : ''

// Classi del root, da cards-bg-03.html riga 1:
// - `mode-stretch` + `bg-config-01`: la combinazione che questo componente
//   rappresenta (illustrazione ancorata in basso a destra, riga 1913);
// - `mode-ctaset`: footer allineato in fondo (riga 1735), presente in
//   entrambi gli esempi bg-config-01 del kit.
// NON riporto `cards-pattern cards-pattern-02`, `myp-mixedcard`,
// `equalize-height equalize-height-forced`: non hanno regole nel DLS core
// (assets-da/core/css/dls/) — sono classi applicative MyPoste o opzioni di
// pagina, non parte del componente. In Figma non esiste alcuna property che
// le governi.
// Il `cards-wrap panel-wrap` di questa variante non porta `obj-wrap`,
// coerentemente con cards-bg-03.html.
export default {
  example: figma.code`
    <div class="panel panel-cards panel-cards-bg mode-stretch mode-ctaset bg-config-01">
      <div class="cards-wrap panel-wrap" style="background-image: url('/assets-da/app/myposte/img/bg-risparmio@2x.png');">
        <div class="panel-heading">
          <h3 class="h4 cards-text-heading m-0">${heading}</h3>
        </div>
        <div class="panel-body">
          <div class="cards-content mt-3 mb-1">
            <p>${paragraph}</p>
          </div>
        </div>
        ${footer}
      </div>
    </div>
  `,
  id: 'card-bg-config-01_stretch',
  metadata: {
    nestable: true,
    props: {
      breakpoint,
    },
  },
}
