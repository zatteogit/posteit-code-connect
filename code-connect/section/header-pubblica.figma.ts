// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2889-15493
// source=kit_posteit_current/pages/posteit/home.shtml
// component=header/pubblica
import figma from 'figma'

const instance = figma.selectedInstance

// L'intestazione del sito pubblico. Nel kit NON è un include unico: è un
// `<header class="sticky">` che contiene DUE blocchi `.content` distinti
// (home.shtml righe 16-41):
//   #content-fedbar  -> header-content-fedbar.html  (barra federata in alto)
//   #content-navbar  -> navbar-content-default.html (logo, menu, ricerca)
// I due id non sono decorativi: quasi tutto il CSS degli oggetti di barra è
// scritto come `#content-fedbar …` / `#content-navbar …` (_base-element.scss
// 877-931 e 1085-1114), quindi senza di essi il markup non ha resa.
//
// `state` distingue in Figma l'header da sloggati e da loggati — vedi
// DIVERGENZE punto 1. Entrambi i valori sono mappati: un valore non mappato
// diventerebbe `undefined` a runtime.
// `state` ha tre valori, ma NON sono tre stati dello stesso asse — vedi
// DIVERGENZE punto 6. `logged-in` e `not-logged-in` dicono se l'utente è
// autenticato; `scrolled` dice che l'header è nella forma compatta (52px contro
// 96px), che è un'altra cosa e può capitare in entrambi i casi di
// autenticazione. Mappo `scrolled` come non loggato perché è il caso che il kit
// rende, ma la combinazione "compatto E loggato" oggi non è rappresentabile.
// Tutti e tre i valori sono mappati: un valore non mappato diventerebbe
// `undefined` a runtime.
const isLogged = instance.getEnum('state', {
  'not-logged-in': false,
  'logged-in': true,
  scrolled: false,
})

// Le voci della barra federata sono istanze figlie ripetute di
// `.atom/top-menu-item`, già mappato: le risolvo per id Code Connect —
// condividono il nome del layer, quindi `findConnectedInstance` restituirebbe
// sempre la prima. `executeTemplate()` torna `ResultSection[]`: le sezioni vanno
// solo interpolate, mai concatenate con `+` o `.join()`.
const topItems = instance.findConnectedInstances(
  (node) => node.codeConnectId() === 'atom-top-menu-item',
)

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

function topItemAt(index: number) {
  const item = topItems[index]
  if (item && item.type === 'INSTANCE') {
    return item.executeTemplate().example
  }
  return ''
}

function topActionAt(_index: number) {
  return ''
}

const area1 = topItemAt(0)
const area2 = topItemAt(1)
const area3 = topItemAt(2)
const area4 = topItemAt(3)
const area5 = topItemAt(4)

const action1 = topActionAt(0)
const action2 = topActionAt(1)

// Il bottone del menu principale e l'oggetto profilo sono figli già mappati.
// NOTA — `.atom/main-menu-item` è stato RITIRATO il 01/08 (atto 26), stessa
// ragione: superato dal set `header` rifatto, zero istanze vive. La classe
// `.navbar-object` resta viva ed è modellata dalla famiglia `header`.
// Stessa forma del segnaposto sopra: l'atomo è ritirato, quindi non c'è nessuna
// istanza connessa e il markup del menu è sempre vuoto. Scritto come costante
// perché il ramo `if` su un valore `null` fa fallire `tsc`; e perché la
// variabile, non assegnata, veniva interpolata come `undefined` alla riga 174.
const mainMenuCode = ''

const user = instance.findConnectedInstance('atom-user')
let userCode
if (isLogged && user && user.type === 'INSTANCE') {
  userCode = user.executeTemplate().example
}

const SPRITE = '/assets-da/core/img/iconset/sprite.svg'

// Da sloggati al posto del profilo c'è il link all'area personale, con l'icona
// `027a-account-circle-m` che il componente dichiara fra le dipendenze.
const accountIcon = instance.findConnectedInstance('icon-027a-account-circle-m')
let accountIconCode
if (accountIcon && accountIcon.type === 'INSTANCE') {
  accountIconCode = accountIcon.executeTemplate().example
}

const rightObject =
  userCode ||
  figma.code`<li><a class="navbar-object" href="#" title="Accedi alla tua area personale"><span class="icon icon-round icon-round-yellow">${
    accountIconCode ||
    figma.code`<svg focusable="false"><title>Area personale</title><use xlink:href="${SPRITE}#027a-account-circle-m" href="${SPRITE}#027a-account-circle-m"></use></svg>`
  }</span><span class="obj-label"><span class="sr-only">Area personale</span></span></a></li>`

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) `state` GOVERNA TROPPE COSE INSIEME. Nel kit fra sloggato e loggato cambiano
//    l'include della navbar (navbar-content-default vs -default-logged), la voce
//    a destra (link "Area personale" vs oggetto profilo con cerchio) e le azioni
//    della fedbar. In Figma è un solo enum, quindi la differenza si legge solo
//    guardando il disegno. Andrebbe resa esplicita con property separate, o
//    documentata nella descrizione del componente.
// 2) IL NUMERO DI VOCI È FISSO NEL DISEGNO. Non essendoci uno slot, risolvo fino
//    a cinque voci di area e due azioni, quante ne ha il kit. Serve una property
//    SLOT — è la stessa mancanza già segnalata su `tab/tab`, `pagination` e
//    `breadcrumbs`.
// 3) TRE DIPENDENZE VENGONO DA LIBRERIE ESTERNE e non sono risolvibili da qui:
//    `Poste Italiane` e `brand/logo/posteitaliane` (il logo, che nel kit è un
//    `<img id="logo">` con srcset — navbar-content-default.html righe 25-27),
//    `tgposte` (il logo TG Poste nella fedbar) e `button/href`. Emetto il markup
//    del kit per il logo e ometto gli altri due.
// 4) MANCA LA RICERCA. Nel kit la navbar pubblica ha anche l'oggetto ricerca
//    (`025a-search-m`, navbar-content-default.html righe 32-40), che in Figma non
//    compare fra le dipendenze. Lo emetto perché senza la barra non è quella del
//    kit, ma va aggiunto al componente.
// 5) `<header class="sticky">` e `.sticky-wrap` non sono modellati: sono ciò che
//    tiene l'header ancorato in alto allo scroll. Li emetto perché appartengono
//    all'header, non alla pagina.
// 6) `state` MESCOLA DUE ASSI ORTOGONALI, e una versione precedente di questo
//    template non se n'era accorta: mappava `default` e `logged`, valori che in
//    Figma NON esistono, quindi `getEnum` restituiva `undefined` per qualunque
//    variante. I valori reali sono `not-logged-in`, `logged-in` e `scrolled`.
//    Ma `scrolled` non è un terzo stato di autenticazione: è l'header nella forma
//    compatta (52px contro 96px), che può capitare sia da loggati sia da
//    sloggati. Servono due property distinte — l'autenticazione e la forma —
//    perché oggi la combinazione "compatto E loggato" non è rappresentabile,
//    benché sia il caso più comune per chi usa l'area personale.
export default {
  example: figma.code`
    <header class="sticky">
      <div class="sticky-wrap">
        <div class="content" id="content-fedbar">
          <div class="content-wrap">
            <div class="container">
              <div class="row">
                <div class="col-sm-12">
                  <div class="content-fedbar-wrap">
                    <div class="fedbar-wrap visible-md visible-lg">
                      <ul class="nav fedbar-nav">${area1}${area2}${area3}${area4}${area5}</ul>
                    </div>
                    <div class="fedbar-wrap">
                      <ul class="nav fedbar-nav">${action1}${action2}</ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="content" id="content-navbar">
          <div class="content-wrap">
            <div class="container">
              <div class="row">
                <div class="col-sm-12">
                  <div class="content-navbar-wrap">
                    <div class="row">
                      <div class="col-sm-12">
                        <nav class="navbar navbar-default" id="nav-def-pi" aria-label="barra di navigazione: menu e ricerca del sito, assistenza">
                          <div class="navbar-header">
                            <div class="navbar-wrap w-100 justify-content-start">
                              <ul class="nav navbar-nav">${mainMenuCode}</ul>
                            </div>
                            <div class="navbar-wrap">
                              <a class="navbar-brand" href="/" title="Torna a Poste.it">
                                <img id="logo" alt="Logo PosteItaliane" src="/assets-da/core/img/loghi/logo-poste-italiane.png" srcset="/assets-da/core/img/loghi/logo-poste-italiane@2x.png 2x">
                              </a>
                            </div>
                            <div class="navbar-wrap w-100 justify-content-end">
                              <ul class="nav navbar-nav">${rightObject}</ul>
                            </div>
                          </div>
                        </nav>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  `,
  id: 'header-pubblica',
  metadata: {
    nestable: true,
    props: { logged: isLogged },
  },
}
