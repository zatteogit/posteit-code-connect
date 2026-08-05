// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=3740-94828
// source=kit_posteit_current/pages/posteit-area/iniziative/posteid/posteid.shtml
// component=header/PosteID
import figma from 'figma'

const instance = figma.selectedInstance

// NEL KIT NON ESISTE UN INCLUDE DI HEADER PER POSTEID. La cartella
// includes-da/header/ ha dieci file e nessuno è dedicato a PosteID o SPID; non
// esiste nessuna classe `navbar-posteid`.
//
// L'unica pagina PosteID (posteid.shtml) usa una navbar INLINE, che è una copia
// di `navbar-content-default` con i DUE `navbar-wrap` laterali SVUOTATI: resta
// il solo logo Poste centrato, senza bottone menu né ricerca (righe 31-55).
// Subito sotto, dentro il `<main>`, c'è una barra azzurra con il logo PosteID a
// sinistra e il nome utente a destra (righe 68-95) — vedi DIVERGENZE punto 2.
//
// Tutti e tre i valori del set sono mappati: un valore non mappato diventerebbe
// `undefined` a runtime. Solo `pubblica-PosteID` ha però un riscontro nel kit.
const variant = instance.getEnum('variant', {
  'pubblica-PosteID': 'pubblica',
  privata: 'privata',
  funnel: 'funnel',
})

// Il nome utente accanto al logo è un'azione già mappata
// (`.atom/top-menu-action`): la risolvo per id Code Connect.
// `findConnectedInstance` torna un ErrorHandle truthy in caso di fallimento, non
// `null`: per questo il controllo è su `type === 'INSTANCE'`.
// NOTA — `.atom/top-menu-action` è stato RITIRATO il 01/08 (atto 26): non era più
// consumato dal set `header` rifatto il 31/07 (che usa `.atom/top-menu-item` e
// `.atom/user`) e non aveva nessuna istanza viva. La classe del kit
// `.fedbar-object` resta viva: a modellarla è ora la famiglia `header`. Questo
// template appartiene ai vecchi header, anch'essi ritirati, e rientra nella
// passata di rename Code Connect ancora aperta (PIANO.md cap. 5).
// L'array resta VUOTO PER COSTRUZIONE, quindi la funzione restituisce sempre
// stringa vuota. Scritta cosi' e non come `never[]` + ramo `if`: indicizzare
// un `never[]` da' `never`, e leggerne `.type` faceva fallire `tsc --noEmit`
// con 10 errori su 4 template (rilevato il 05/08 — il gate diceva "nessun
// errore" e non lo era piu').
const actionCode = ''

const POSTEID_LOGO = '/assets-da/app/login/img/posteID'
const SPRITE = '/assets-da/core/img/iconset/sprite.svg'

// Nel kit il nome utente non è un `.navbar-object` ma un `btn btn-xs btn-default
// btn-link` con l'icona `080a-person-m` (righe 79-89): forma diversa da tutti
// gli altri oggetti di barra. Se l'istanza non è risolvibile emetto quella.
const userLink =
  actionCode ||
  figma.code`<a class="btn btn-xs btn-default btn-link m-0" title="Area personale" href="#"><span class="icon me-1"><svg focusable="false"><title>Area personale</title><use xlink:href="${SPRITE}#080a-person-m" href="${SPRITE}#080a-person-m"></use></svg></span>Nome utente</a>`

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) NON C'È UN HEADER POSTEID NEL KIT. Quello che esiste è una navbar generica
//    con i lati svuotati, scritta a mano dentro la pagina invece che come
//    include: non è un componente riusabile. O si crea l'include nel DLS, o in
//    Figma questo componente va ricondotto a una VARIANTE di `header` (ex `header/pubblica`)
//    ("solo logo"), che è tutto ciò che il markup fa davvero.
// 2) LA BARRA POSTEID NON È PARTE DELL'HEADER. Nel kit sta DENTRO il `<main>`,
//    dopo `</header>`: è una barra di contesto di prodotto, non
//    un'intestazione di sito. La emetto perché è ciò che il componente Figma
//    disegna, ma la collocazione nel DOM è diversa da quella suggerita dal nome.
// 3) `privata` E `funnel` NON HANNO RISCONTRO. Il kit ha una sola pagina
//    PosteID: le altre due varianti non corrispondono a nessun markup e le
//    emetto identiche alla prima. Da validare col team.
// 4) IL LOGO POSTEID NON STA FRA I LOGHI DEL DLS. È in
//    `/assets-da/app/login/img/posteID@1x.png`, cioè fra gli asset
//    dell'applicazione di login, non in `/assets-da/core/img/loghi/`. E la
//    stringa "PosteID abilitato a SPID" — che è il nome del componente Figma —
//    compare una sola volta in tutto il kit, come testo di un risultato di
//    ricerca. Va spostato fra i loghi core se deve essere un componente di
//    libreria.
// 5) L'`alt` DEL LOGO È VUOTO nel kit (`alt=""`, riga 76), quindi il logo è
//    trattato come decorativo. In una barra che identifica il prodotto è una
//    scelta discutibile: se il logo è l'unica cosa che dice all'utente dove si
//    trova, serve un testo alternativo. Lo emetto con l'alt compilato e segnalo
//    la differenza.
// 6) POSTEID NON È PARTE DEL DESIGN SYSTEM. Il suo CSS è un `.css` locale alla
//    pagina (`pages/…/posteid/css/posteid.css`), non un SCSS in
//    `assets-da/core/css/dls/`: è un prototipo one-off. Prima di trattarlo come
//    componente di libreria va deciso se promuoverlo.
export default {
  example: figma.code`
    <div class="content bg-cyan mb-0">
      <div class="content-wrap">
        <div class="container">
          <div class="row">
            <div class="col-xs-6 py-2">
              <img loading="lazy" class="img-responsive" width="172" height="48" src="${POSTEID_LOGO}@1x.png" srcset="${POSTEID_LOGO}@2x.png 2x" alt="PosteID abilitato a SPID">
            </div>
            <div class="col-xs-6 py-3 text-right">${userLink}</div>
          </div>
        </div>
      </div>
    </div>
  `,
  id: 'header-posteid',
  metadata: {
    nestable: true,
    props: { variant },
  },
}
