// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2889-15493
// source=kit_posteit_current/includes-da/header/navbar-content-default.html
// component=header
import figma from 'figma'

const instance = figma.selectedInstance

// LA TESTATA È UNA SOLA FAMIGLIA PER TUTTI GLI AMBITI (rifatta il 31/07).
// Nel kit NON è un include unico: è un `<header class="sticky">` che contiene
// blocchi `.content` distinti (home.shtml righe 16-41):
//   #content-fedbar        -> header-content-fedbar.html   (barra federata)
//   #content-navbar        -> navbar-content-*.html        (logo, menu, ricerca)
//   #content-header-extra  -> header-content-extra.html    (barra CTA, opzionale)
// Gli id non sono decorativi: quasi tutto il CSS degli oggetti di barra è scritto
// come `#content-fedbar …` / `#content-navbar …` (_base-element.scss 877-931 e
// 1085-1114), quindi senza di essi il markup non ha resa.
//
// ⚠ RISCRITTO IL 05/08. Questo template leggeva `getEnum('state', …)` coi valori
// `not-logged-in | logged-in | scrolled`: una property che sul componente NON
// ESISTE PIÙ da quando la famiglia è stata rifatta con assi ortogonali, quindi
// `getEnum` restituiva `undefined` per ogni variante e l'oggetto profilo non
// veniva mai emesso. Il file si chiamava `header-pubblica` e dichiarava
// `component=header/pubblica`, nome di un set che non esiste più: la famiglia
// viva si chiama `header` e copre i tre ambiti.
// È il difetto che il censimento dei node-id ha reso visibile — il nodo
// risolveva, quindi nessun controllo automatico se ne lamentava, ma il template
// descriveva un altro componente. **Un template può puntare al nodo giusto e
// leggere property che non ci sono: `parse` non lo vede, e nemmeno `tsc`.**

// area = quale navbar del kit. I tre include hanno id DIVERSI, e l'id è ciò su
// cui poggia il CSS: `nav-def-pi` (pubblica), `nav-def-logged` (area clienti),
// `nav-def-flux` (flussi, che aggiunge anche la classe `.navbar-flow`).
const area = instance.getEnum('area', {
  public: 'public',
  my: 'my',
  vol: 'vol',
})

// logged-user = l'utente è autenticato. Cambia la voce a destra (link «Area
// personale» contro oggetto profilo col bollino) e le azioni della fedbar.
const isLogged = instance.getEnum('logged-user', {
  no: false,
  yes: true,
})

// sticky-cta = la barra `#content-header-extra`, che nelle pagine scheda e
// landing entra dopo header + 500px di scroll (utilita.js:916-931).
const hasStickyCta = instance.getEnum('sticky-cta', {
  no: false,
  yes: true,
})

// show-top-bar=false toglie la fedbar: è l'ambito LANDING
// (`navbar-content-landing.html`, dove la fedbar non c'è nel markup).
const showTopBar = instance.getBoolean('show-top-bar')

// Le voci della barra federata sono istanze figlie ripetute di
// `.atom/top-menu-item`, già mappato: le risolvo per id Code Connect —
// condividono il nome del layer, quindi `findConnectedInstance` restituirebbe
// sempre la prima. `executeTemplate()` torna `ResultSection[]`: le sezioni vanno
// solo interpolate, mai concatenate con `+` o `.join()`.
const topItems = instance.findConnectedInstances(
  (node) => node.codeConnectId() === 'atom-top-menu-item',
)

function topItemAt(index: number) {
  const item = topItems[index]
  if (item && item.type === 'INSTANCE') {
    return item.executeTemplate().example
  }
  return ''
}

const area1 = topItemAt(0)
const area2 = topItemAt(1)
const area3 = topItemAt(2)
const area4 = topItemAt(3)
const area5 = topItemAt(4)

// NOTA — `.atom/top-menu-action` e `.atom/main-menu-item` sono stati RITIRATI il
// 01/08 (atto 26): non erano più consumati dalla famiglia rifatta e non avevano
// istanze vive. Le classi del kit (`.fedbar-object`, `.navbar-object`) restano
// vive e le modella la famiglia `header` stessa, quindi qui non c'è nessuna
// istanza connessa da risolvere e il markup corrispondente è costante.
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

// L'id e le classi della navbar per ambito, dal markup dei tre include.
const navId =
  area === 'my' ? 'nav-def-logged' : area === 'vol' ? 'nav-def-flux' : 'nav-def-pi'
const navClass =
  area === 'vol' ? 'navbar navbar-default navbar-flow' : 'navbar navbar-default'

// La fedbar: solo se `show-top-bar`. Nel kit sono DUE `.fedbar-wrap` distinti
// (header-content-fedbar.html righe 2 e 34): quello `visible-md visible-lg` con
// le voci di area, e quello `hidden-md hidden-lg` con menu e ricerca alle
// larghezze piccole. Emetto il primo — vedi DIVERGENZE punto 5 per il secondo.
const fedbar = showTopBar
  ? figma.code`
        <div class="content" id="content-fedbar">
          <div class="content-wrap">
            <div class="container">
              <div class="row">
                <div class="col-sm-12">
                  <div class="content-fedbar-wrap">
                    <div class="fedbar-wrap visible-md visible-lg">
                      <ul class="nav fedbar-nav">${area1}${area2}${area3}${area4}${area5}</ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>`
  : ''

// La barra CTA. NEL KIT I BOTTONI SONO DUE, non uno: `hidden-xs` con l'etichetta
// lunga e `visible-xs` con quella corta più `btn-xs-expand`
// (header-content-extra.html righe 12-13). In Figma è UN bottone la cui etichetta
// cambia col modo, via lo STRING per-modo `component/header/cta/label`: la
// differenza è di modellazione, non di resa, ed è registrata nella descrizione
// del componente.
const stickyCtaBar = hasStickyCta
  ? figma.code`
        <div class="content" id="content-header-extra">
          <div class="content-wrap">
            <div class="container">
              <div class="row">
                <div class="col-xs-12">
                  <div class="content-header-extra-wrap">
                    <div class="row">
                      <div class="col-xs-6">
                        <div class="header-extra-wrap header-extra-wrap-left">
                          <span class="fs-medium fw-semibold ellipsis">Poste Delivery Standard</span>
                        </div>
                      </div>
                      <div class="col-xs-6">
                        <div class="header-extra-wrap header-extra-wrap-right">
                          <a href="#" title="Invia lorem Pacco" class="btn btn-xs btn-primary header-extra-object hidden-xs">Invia il tuo Pacco</a>
                          <a href="#" title="Invia ipsum Pacco" class="btn btn-xs btn-primary header-extra-object visible-xs btn-xs-expand mx-0">Invia ora</a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>`
  : ''

// DIVERGENZE FIGMA/CODICE — da sistemare in Figma.
// 1) ~~`state` governa troppe cose insieme~~ CHIUSA: la famiglia è stata rifatta
//    con assi ortogonali (`area` × `logged-user` × `sticky-cta` + il booleano
//    `show-top-bar`), che è esattamente la separazione che questa nota chiedeva.
//    Il template è stato riallineato il 05/08.
// 2) IL NUMERO DI VOCI È FISSO NEL DISEGNO. Non essendoci uno slot, risolvo fino
//    a cinque voci di area, quante ne ha il kit. Serve una property SLOT — è la
//    stessa mancanza già segnalata su `tab/tab`, `pagination` e `breadcrumbs`.
// 3) DUE DIPENDENZE VENGONO DA LIBRERIE ESTERNE e non sono risolvibili da qui:
//    il logo (`<img id="logo">` con srcset, navbar-content-default.html 25-27) e
//    `tgposte` (il logo TG Poste nella fedbar). Emetto il markup del kit per il
//    primo e ometto il secondo.
// 4) MANCA LA RICERCA fra le dipendenze del componente: nel kit la navbar
//    pubblica ha anche l'oggetto ricerca (`025a-search-m`,
//    navbar-content-default.html 32-40). Va aggiunto al componente; qui non lo
//    invento.
// 5) LE AZIONI DELLA FEDBAR non hanno più un atomo connesso (ritirato il 01/08),
//    quindi il secondo `.fedbar-wrap` del kit — quello `hidden-md hidden-lg`, con
//    menu e ricerca alle larghezze piccole — non viene emesso. È una lacuna di
//    EMISSIONE, non di disegno: la famiglia le disegna. Da chiudere quando quelle
//    azioni torneranno a essere un'istanza risolvibile.
// 6) L'AMBITO `my` HA UN'ALTRA VOCE A SINISTRA: `navbar-content-default-logged`
//    apre con un `button.btn.btn-xs.btn-default.btn-link` (riga 12), non col
//    bottone menu della pubblica. Qui emetto la struttura comune; la differenza
//    sta nel disegno della variante e nella descrizione del componente.
export default {
  example: figma.code`
    <header class="sticky">
      <div class="sticky-wrap">${fedbar}
        <div class="content" id="content-navbar">
          <div class="content-wrap">
            <div class="container">
              <div class="row">
                <div class="col-sm-12">
                  <div class="content-navbar-wrap">
                    <div class="row">
                      <div class="col-sm-12">
                        <nav class="${navClass}" id="${navId}" aria-label="barra di navigazione: menu e ricerca del sito, assistenza">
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
        </div>${stickyCtaBar}
      </div>
    </header>
  `,
  id: 'header',
  metadata: {
    nestable: true,
    props: { area, logged: isLogged, stickyCta: hasStickyCta, topBar: showTopBar },
  },
}
