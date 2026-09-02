// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=12580-43
// source=kit_posteit_current/pages/posteit/home.shtml
// component=.layout/content
import figma from 'figma'

const instance = figma.selectedInstance

// Il blocco di primo livello dentro `<main>`: **una pagina è una sequenza di
// questi**. Lo spazio verso il blocco successivo è `margin-bottom` — 32 di
// base (core.css 7993), 24 a sm (:13603), 16 a xs (:12712) — ed è la stessa
// scala che in Figma porta `component/main/section/margin-bottom`.
//
// In Figma quello spazio è modellato come `padding-bottom` invece che come
// margine, ed è lecito **perché questo box non dipinge**: chi dipinge è il
// `.content-wrap` dentro (vedi layout-content-wrap.figma.ts). Nel markup resta
// un margine, che è ciò che il kit scrive.
//
// ⚠ LE INTESTAZIONI NON USANO QUESTO COMPONENTE. `abstract/*` e `hero/*` sono
// anch'esse dei `.content`, ma hanno padding proprio e `margin-bottom: 0`:
// emettono da sé il proprio `<div class="content" id="content-abstract">`.
const wrap = instance.getSlot('wrap')

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) L'`id` NON HA PROPERTY, ed è l'unica cosa che distingue un `.content`
//    dall'altro: `content-abstract`, `content-filter`, `content-main`,
//    `content-sites-menu`. Il CSS li tratta diversamente — `#content-filter`
//    ha regole proprie — quindi non è un dettaglio di implementazione. Emetto
//    `content-main`, che è il corpo della pagina; serve una property TEXT.
// 2) Le composizioni con pattern non usano più questo guscio generico:
//    `.layout/content-multiwrap` possiede i due pseudo-elementi e lascia nello
//    slot soltanto le fasce `.content-wrap`. Questo slot resta volutamente
//    permissivo per ricerca, hero e carrier storici ancora presenti nel kit.
export default {
  example: figma.code`
    <div class="content" id="content-main">${wrap}</div>
  `,
  id: 'layout-content',
  metadata: {
    nestable: true,
  },
}
