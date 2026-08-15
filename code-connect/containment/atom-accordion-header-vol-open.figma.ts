// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2448-21959
// source=kit_posteit_current/pages/posteit-area/form-generic/vol-01.shtml
// component=.atom/accordion-header/VOL/open/true
import figma from 'figma'

const instance = figma.selectedInstance

// Lo stesso elemento del gemello `closed/lg`, nello stato aperto: è
// l'intestazione di uno step del wizard VOL già completato **e** aperto
// (vol-01.shtml righe 179-198; core.css 9682-9765).
const title = instance.getString('title')

// LA SPUNTA QUI È COSTANTE, e il nome del componente lo dice: `/open/true`, dove
// `true` è il valore che sul gemello è il booleano `has check icon`. Due
// componenti per due punti dello stesso spazio di stati — vedi DIVERGENZE
// punto 1.
const SPRITE = '/assets-da/core/img/iconset/sprite.svg'

// APERTO E CHIUSO DIFFERISCONO IN UN ATTRIBUTO, non in un elemento.
// `aria-expanded="true"` è ciò che gira il `+` in `−` (è uno pseudo-elemento
// del toggle, non markup) ed è anche l'unica cosa che annuncia lo stato a chi
// usa uno screen reader. Il pannello sotto porta `collapse in nojs-block`, dove
// `in` è l'aperto di Bootstrap e `nojs-block` è il fallback per chi non ha
// JavaScript — nel kit gli step aperti li hanno entrambi.

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) QUESTO E `closed/lg` SONO LO STESSO COMPONENTE IN DUE STATI. Le
//    differenze sono `aria-expanded` e la spunta, che sul gemello è già un
//    booleano: un asse `state = closed | open` li unirebbe, e ogni correzione
//    dal kit si pagherebbe una volta invece di due. Nel nome di questo, per
//    giunta, lo stato compare due volte (`/open/true`).
// 2) `VOL` NEL NOME È IL CONTESTO, non la forma. Il markup è quello del wizard
//    VOL, ma non c'è nessuna classe `vol-*`: è la stessa intestazione che
//    userebbe qualunque `.panel-group-pills`. Il nome dice dove è stata vista,
//    non com'è fatta.
// 3) IL LEGAME COL PANNELLO NON HA PROPERTY (`href`, `aria-controls`,
//    `data-parent`, `id`): quattro riferimenti incrociati senza i quali il
//    toggle non apre niente. Emetto segnaposto coerenti fra loro.
export default {
  example: figma.code`
    <h2 id="step-01-h" class="panel-title">
      <a role="button" data-toggle="collapse" tabindex="0" class="accordion-toggle" data-parent="#accordion" href="#collapse-step-01" aria-expanded="true" aria-controls="collapse-step-01" title="${title}"><span class="icon icon-success"><svg viewBox="0 0 24 24"><use xlink:href="${SPRITE}#010a-check-m"></use></svg></span> ${title}</a>
    </h2>
  `,
  id: 'atom-accordion-header-vol-open',
  metadata: {
    nestable: true,
  },
}
