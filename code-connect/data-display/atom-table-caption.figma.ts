// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=11983-659
// source=kit_posteit_current/includes-da/object/pills-light-genericform-table.html
// component=.atom/table/caption
import figma from 'figma'

const instance = figma.selectedInstance

const title = instance.getString('Title')
const description = instance.getString('Description')
const showDescription = instance.getBoolean('Show description')

// I due discriminanti del kit sono ORTOGONALI, e il 05/08 sono diventati due assi
// (prima non ce n'era nessuno). `caption-bottom` governa posizione, padding e
// bordi; `caption-light` governa il solo fondo — misurato: bottom senza -light
// rende #F5F5F7, top senza -light rende trasparente, perché il grigio lo mette
// `caption-bottom` e il bianco `caption-light` (core.css:11815-11827, 11849-11852).
const placement = instance.getEnum('placement', {
  top: '',
  bottom: 'caption-bottom',
})

const tone = instance.getEnum('tone', {
  default: '',
  light: 'caption-light',
})

// `.caption` NON porta niente: il selettore è `caption, .caption`
// (core.css:11805-11809) e il primo termine copre già ogni <caption>. Sonda nella
// stessa passata: un <caption> nudo e uno con class="caption" danno misure
// identiche. La emetto lo stesso perché è l'idioma del kit su tutte e cinque le
// occorrenze, ma non è lei a produrre la resa.
const classes = ['caption', tone, placement].filter(Boolean).join(' ')

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) ~~`caption-bottom` non ha una property corrispondente~~ CHIUSA il 05/08, e la
//    nota era doppiamente sbagliata: non solo la property mancava, ma il dubbio
//    sull'esistenza della classe era infondato. Misurato: 6 regole in
//    `core.min.css` (zero in Bootstrap), 8 nodi nel DOM, e la prova col **toggle**
//    della classe — togliendola e rimettendola le caption si scambiano posizione,
//    padding (16/24 ↔ 8/0), bordi (1px #C6C6C9 ↔ nessuno) e altezza (57 ↔ 40).
// 2) LA RIGA GRIGIA FRA TABELLA E DIDASCALIA BASSA NON È DELLA CAPTION. Il suo
//    `border-top` misura **0**: la regola lo scrive due volte di fila e poi lo
//    azzera una più specifica (`core.css:11856`). È il `border-bottom` dell'ultima
//    cella, e **a xs sparisce**. Chi la modella come bordo alto della didascalia
//    sbaglia proprietario, e a xs disegna una riga che il kit non disegna.
// 3) ~~UNA SOLA REGOLA RESPONSIVE … in Figma non è modellata~~ CHIUSA il 05/08.
//    A ≤767 `.table-bordered caption` guadagna un `border-top: 1px #C6C6C9`
//    (`core.css:13562`, dentro `@media (max-width:767)`). La regola è scritta per
//    OGNI caption, ma sulle `-bottom` perde per specificità contro
//    `.table-bordered caption.caption-bottom { border-top: 0 }` (`core.css:11854`,
//    0,2,1 contro 0,1,1) — quindi l'effetto è solo su `placement=top`. Misurato
//    dal DOM a 375·414·600·767 (1px) e 768·992·1200 (0), col controllo positivo
//    di una caption in tabella NON bordata, che non ha la riga a nessuna
//    larghezza.
//    In Figma sono due condizioni in AND e una sola `visible` non può portarle
//    entrambe: la property BOOLEAN `In bordered table` (default false) governa un
//    nodo `border-top`, e dentro di esso la riga ha `visible` legata al per-modo
//    `component/table/caption/show-top-border` (true solo a xs).
//    NON SI EMETTE NIENTE PER QUESTA PROPERTY, ed è voluto: la condizione del kit
//    sta sull'ANTENATO (`table.table-bordered`), non sulle classi della caption,
//    che restano identiche. La property serve a rendere la riga in Figma e a
//    dire, in Dev Mode, in che contesto quella caption è disegnata.
// 4) La quinta occorrenza del kit aggiunge `fw-regular` sulla caption intera
//    (peso 400 invece di 600): è una variazione di contenuto, non una forma.
export default {
  example: figma.code`<caption class="${classes}">${title}${
    showDescription ? figma.code` <br><span class="fw-regular">${description}</span>` : ''
  }</caption>`,
  id: 'atom-table-caption',
  metadata: {
    nestable: true,
    props: { placement, tone },
  },
}
