// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=11805-1531
// source=kit_posteit_current/pages/ui-elements-components.shtml
// component=.breadcrumbs-item
import figma from 'figma'

const instance = figma.selectedInstance

// Una voce del percorso di navigazione. Nel kit ha DUE forme
// (ui-elements-components.shtml righe 60-65):
//   - voce navigabile:  <li><a href="…" title="…"><span>Testo</span></a></li>
//   - voce corrente:    <li class="active" aria-current="page"><span>Testo</span></li>
// L'ultima non è un link, perché è la pagina in cui ci si trova già.
//
const label = instance.getString('label')

// ⚠ `href` e `title` NON CI SONO PIÙ come property (dichiarate oggi: label,
// Focus Ring, current, first, trim): leggerle darebbe `undefined`, cioè un
// `href="undefined"` che rompe il link. Nel kit variano voce per voce e
// pagina per pagina — ui-elements-components.shtml riga 61 dà `href="/"` e
// `title="Index Html-kit"` per la voce "Html-kit" — quindi non c'è un
// contenuto letterale unico da riportare come per un id fisso. Uso la
// stessa convenzione già in casa in questo file (`link-default`,
// `list-item`, …): `href="#"` come segnaposto e `title` uguale
// all'etichetta, finché le property non tornano.
const href = '#'
const title = label

// I tre assi sono ortogonali. `current` governa il contratto semantico;
// `first` documenta la posizione che il CSS usa per non disegnare il prefisso;
// `trim` dice QUALE dei due trim del kit rende questa voce.
const current = instance.getEnum('current', {
  false: false,
  true: true,
})

const first = instance.getEnum('first', {
  false: false,
  true: true,
})

// ⚠ I TRIM DEL KIT SONO DUE, e fino al 27/08 l'asse ne modellava uno solo.
// Tutte e tre le classi sono scopate a `li + li:not(:last-child)`, cioè alle
// voci DI MEZZO: mai la prima, mai la corrente.
//   trim-A (`-xs-trim-a`, `-sm-trim-a`, core.css:8946 · 13049 · 13910)
//     `a::after { content: "..." }` APPENDE tre punti dopo l'etichetta, che
//     resta intera. NON chiede `data-trim`, quindi rende sempre.
//   trim-B (`-md-trim-b`, core.css:8963 · 13063 · 13924)
//     lo `<span>` diventa `inline-block; vertical-align: middle;
//     max-width: 60px; overflow: hidden; text-overflow: ellipsis`.
//     CHIEDE `data-trim="trim"`.
// Solo `clamp` emette quindi l'attributo: `dots` è una resa che il markup non
// segnala, e metterci `data-trim` accenderebbe anche il trim-B.
// Censito il 27/08: `data-trim` sta su 16 pagine (menu, a01-a06, b01-b05,
// scheda-default, approfondimento, glossario, form-02), dove il breadcrumb
// rende 0×0 sotto 992; `bacheca-messaggio` non ce l'ha ed è l'unica il cui
// breadcrumb rende a xs/sm, cioè l'unica consumatrice di `dots`.
const trim = instance.getEnum('trim', {
  false: 'none',
  clamp: 'clamp',
  dots: 'dots',
})

const trimAttribute = trim === 'clamp' && !first && !current ? ' data-trim="trim"' : ''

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
