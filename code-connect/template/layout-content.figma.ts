// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=22336-134722
// source=kit_posteit_current/pages/posteit/home.shtml
// component=content
import figma from 'figma'

const instance = figma.selectedInstance

// Il blocco di primo livello dentro `<main>`: **una pagina è una sequenza di
// questi**. Lo spazio verso il blocco successivo è `margin-bottom` — 32 di
// base (core.css 7993), 24 a sm (:13603), 16 a xs (:12712) — ed è la stessa
// scala che in Figma porta `component/main/section/margin-bottom`.
//
// In Figma quello spazio è modellato come `padding-bottom` invece che come
// margine, ed è lecito **perché questo box non dipinge**. Nel markup resta un
// margine, che è ciò che il kit scrive.
//
// ⚠ LE INTESTAZIONI NON USANO QUESTO COMPONENTE. `abstract/*` e `hero/*` sono
// anch'esse dei `.content`, ma hanno padding proprio e `margin-bottom: 0`:
// emettono da sé il proprio `<div class="content" id="content-abstract">`.

// ─────────────────────────────────────────────────────────────────────────────
// L'ASSE `wrap` (12/09, RESIDUI §72y). Il set ha due strutture, non due stili.
//
// `flat` — la forma fusa, **273 blocchi su 303**. Il `.content-wrap` non è più
//   un componente in mezzo: questo componente porta direttamente lo slot
//   `container`, con la ricetta del contenitore (padding 12, morsetti
//   336/767, griglia a 12 colonne) e il centraggio sulla radice. Il markup
//   emesso è identico a prima — i due `<div>` ci sono entrambi — perché a
//   sparire è un livello di FIGMA, non uno del DOM.
//
// `nested` — il `.content-wrap` resta un box suo, e serve i **30** blocchi in
//   cui quel livello fa un lavoro che la forma fusa non può fare: porta un
//   FONDO proprio, oppure un PADDING proprio.
//   ⚠ Il caso che decide, misurato nel DOM a 414 su `posteid`: il kit dipinge
//     il `.content` (`content bg-cyan`) **e**, sul blocco grande, anche il
//     `.content-wrap` (`content-wrap content-bg bg-cyan mode-light`, padding
//     32/0/32/0). Sono **due box dipinti**, non uno — e siccome qui il
//     `margin-bottom` del `.content` è modellato come `padding-bottom`, un box
//     solo non può tenere insieme «fondo del content» e «fondo del wrap con un
//     padding proprio dentro»;
//   · gli altri 22 sono composizioni senza contenitore dedicato
//     (`abstract-search`, `hero-content-double`) o frame grezzi in attesa di
//     componente (RESIDUI §65): `cerca-mappa`, `cerca-mappa-risultati`,
//     `ui-elements-form`.
//
// ⚠ `content-wrap` resta comunque un componente vivo: lo istanziano anche
// `content-multiwrap` — nel kit una `.content-multiwrap` contiene PIÙ
// `.content-wrap` — e `content-outcome`. La fusione toglie un livello alle
// fasce 1:1, non un componente alla libreria.
// ⚠ LO SLOT SI CHIAMA `content-wrap`, NON `wrap` (12/09). Code Connect indirizza
// le property per NOME, e l'asse variante si chiama gia' `wrap`: con due property
// omonime `getSlot('wrap')` risolveva sull'ASSE e il ramo `nested` emetteva
// spazzatura. Lo slot porta ora la classe del kit che contiene, come `container`.
const container = instance.getSlot('container')
const wrap = instance.getSlot('content-wrap')

const corpo = instance.getEnum('wrap', {
  flat: figma.code`<div class="content-wrap"><div class="container">${container}</div></div>`,
  nested: wrap,
})

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) L'`id` NON HA PROPERTY, ed è l'unica cosa che distingue un `.content`
//    dall'altro: `content-abstract`, `content-filter`, `content-main`,
//    `content-sites-menu`. Il CSS li tratta diversamente — `#content-filter`
//    ha regole proprie — quindi non è un dettaglio di implementazione. Emetto
//    `content-main`, che è il corpo della pagina; serve una property TEXT.
// 2) LO SFONDO DELLA FASCIA NON HA PROPERTY, su nessuno dei due rami: quale
//    fascia dipinge — `content-bg`, `bg-cyan`, un gradiente per pagina — non è
//    modellato. Su `nested` lo porta l'istanza di `content-wrap` dentro lo
//    slot; su `flat` la fascia esce nuda.
export default {
  example: figma.code`
    <div class="content" id="content-main">${corpo}</div>
  `,
  id: 'layout-content',
  metadata: {
    nestable: true,
  },
}
