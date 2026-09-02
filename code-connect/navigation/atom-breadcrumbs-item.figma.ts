// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=11805-1531
// source=kit_posteit_current/pages/ui-elements-components.shtml
// component=atom/breadcrumbs-item
import figma from 'figma'

const instance = figma.selectedInstance

// Una voce del percorso di navigazione. Nel kit ha DUE forme
// (ui-elements-components.shtml righe 60-65):
//   - voce navigabile:  <li><a href="…" title="…"><span>Testo</span></a></li>
//   - voce corrente:    <li class="active" aria-current="page"><span>Testo</span></li>
// L'ultima non è un link, perché è la pagina in cui ci si trova già.
//
const label = instance.getString('label')
const href = instance.getString('href')
const title = instance.getString('title')

// I tre assi sono ortogonali. `current` governa il contratto semantico;
// `first` documenta la posizione che il CSS usa per non disegnare il prefisso;
// `trim` modella il data-attribute presente solo su alcuni item intermedi.
const current = instance.getEnum('current', {
  false: false,
  true: true,
})

const first = instance.getEnum('first', {
  false: false,
  true: true,
})

const trim = instance.getEnum('trim', {
  false: false,
  clamp: true,
  dots: true,
})

// Il CSS applica il trim soltanto a `li + li:not(:last-child) span[data-trim]`:
// non emettiamo quindi l'attributo su root o current, anche se la combinazione
// resta selezionabile in Figma per mantenere la matrice completa.
const trimAttribute = trim && !first && !current ? ' data-trim="trim"' : ''

export default {
  example: current
    ? figma.code`<li class="active" aria-current="page"><span>${label}</span></li>`
    : figma.code`<li><a href="${href}" title="${title}"><span${trimAttribute}>${label}</span></a></li>`,
  id: 'atom-breadcrumbs-item',
  metadata: {
    nestable: true,
    props: { label, href, title, current, first, trim },
  },
}
