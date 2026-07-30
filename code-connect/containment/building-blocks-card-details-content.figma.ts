// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=647-17891
// source=kit_posteit_current/includes-da/object/cards-detailed-recommended-01.html
// component=.building-blocks/card/details-content
import figma from 'figma'

const instance = figma.selectedInstance

const heading = instance.getString('heading')
const hasTags = instance.getBoolean('has-tags')

// "breakpoint" è solo il breakpoint di anteprima selezionato in Figma: nel
// kit il markup è identico per ogni viewport (la responsività è data dalle
// classi col-xs/col-sm/col-md già fisse, non da una variante di contenuto).
// Nessuna classe corrispondente nel DLS: esposta solo in metadata.props.
// Divergenza da segnalare lato Figma (la property non dovrebbe esistere come
// variante "visiva", o quantomeno non incide sul codice).
const breakpoint = instance.getEnum('breakpoint', {
  xs: 'xs',
  sm: 'sm',
  md: 'md',
  lg: 'lg',
})

// REFUSO NEL NOME — CORRETTO. La property si chiamava "reccomended"; è stata
// rinominata "recommended" in Figma. Nel kit aggiunge la classe
// `panel-cards-recommended` sul <div class="panel"> più esterno
// (cards-detailed-recommended-01.html riga 1), che è FUORI dallo scope di
// questo building block (competenza del componente `card`, non mappato in
// questo task). Qui non c'è quindi nessuna classe da emettere: il valore è
// solo esposto in metadata.props per un futuro genitore.
const recommended = instance.getEnum('recommended', {
  no: false,
  yes: true,
})

// Il tag "Consigliato da Poste" non è hardcoded: risolvo l'istanza già
// collegata via Code Connect (atom-tag) ed eseguo il suo template.
const tag = instance.findConnectedInstance('atom-tag')
let tagCode
if (tag && tag.type === 'INSTANCE') {
  tagCode = tag.executeTemplate().example
}

// La lista puntata (list/container > .atom/list/item-container) non ha
// ancora un Code Connect proprio: è fuori dallo scope di questo task. Viene
// comunque risolta dinamicamente (mai hardcoded) via findInstance; finché
// non verrà mappata, il runtime userà il suo fallback di default al posto
// del markup reale (`<ul class="list-check list-spaced mb-1">…</ul>`,
// cards-detailed-recommended-01.html righe 15-19) — da segnalare come gap.
const list = instance.findInstance('list/container')
let listCode
if (list && list.type === 'INSTANCE') {
  listCode = list.executeTemplate().example
}

// Il blocco prezzo/vantaggio è la nostra `.building-blocks/advantage`,
// mappata in questa stessa sessione come `building-blocks-advantage`.
const advantage = instance.findConnectedInstance('building-blocks-advantage')
let advantageCode
let advantageHasBorder = false
if (advantage && advantage.type === 'INSTANCE') {
  const result = advantage.executeTemplate()
  advantageCode = result.example
  // "has border" non produce una classe nel template figlio: la classe
  // border-sm-left/border-md-left vive sul contenitore .advantage-detail-spec,
  // cioè QUI. La leggiamo dai metadata.props del figlio per decidere se
  // applicarla al wrapper (pattern "metadata prop passing" fra template).
  advantageHasBorder = Boolean(result.metadata?.props?.hasBorder)
}
const advantageBorderClass = advantageHasBorder ? 'border-sm-left' : ''

const buttonGroup = instance.findConnectedInstance('button-group-default')
let buttonGroupCode
if (buttonGroup && buttonGroup.type === 'INSTANCE') {
  buttonGroupCode = buttonGroup.executeTemplate().example
}

// Struttura fedele a cards-detailed-recommended-01.html: riga heading fuori
// da `.cards-content`, poi `.cards-content` con lista, advantage-detail-spec
// e button-group.
export default {
  example: figma.code`<div class="row"><div class="col-xs-12 col-sm-8"><h3 class="h2 cards-text-heading">${heading}${
    hasTags ? figma.code`&nbsp;${tagCode}` : ''
  }</h3></div></div><div class="cards-content"><div class="row"><div class="col-xs-12 col-sm-8"><div class="advantage-detail"><div class="row"><div class="col-sm-12">${listCode}</div></div></div></div><div class="col-xs-6 col-sm-4"><div class="advantage-detail-spec pt-3 py-md-1 my-md-2 ps-sm-4 ps-md-5 ${advantageBorderClass}">${advantageCode}</div></div><div class="col-xs-6 col-sm-12"><div class="btn-container mt-2 clearfix">${buttonGroupCode}</div></div></div></div>`,
  id: 'building-blocks-card-details-content',
  metadata: {
    nestable: true,
    props: { breakpoint, recommended },
  },
}
