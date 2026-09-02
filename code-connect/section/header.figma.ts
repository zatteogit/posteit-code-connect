// url=https://www.figma.com/design/h5vaYJomRGgEPKXR1LsfYu/UI-Library---Poste.it?node-id=2889-15493
// source=kit_posteit_current/includes-da/header/navbar-content-default.html
// component=header
import figma from 'figma'

const instance = figma.selectedInstance

// LA TESTATA È UNA SOLA FAMIGLIA PER TUTTI GLI AMBITI (rifatta il 31/07), ed è
// l'unico componente di questo file che sta su tutte e 50 le pagine.
//
// Nel kit NON è un include unico: è un `<header>` che contiene blocchi
// `.content` distinti (home.shtml 16-41):
//   #content-fedbar        -> header-content-fedbar[-logged].html
//   #content-navbar        -> navbar-content-*.html
//   #content-header-extra  -> header-content-extra.html (barra CTA, opzionale)
// Gli id non sono decorativi: quasi tutto il CSS degli oggetti di barra è
// scritto come `#content-fedbar …` / `#content-navbar …` (_base-element.scss
// 877-931 e 1085-1114), quindi senza di essi il markup non ha resa.
//
// LE CINQUE VARIANTI SONO CINQUE COMBINAZIONI DI INCLUDE, e questa è la mappa
// (col numero di pagine che le usa, misurato il 27/08):
//
//   area=public, logged-user=no   fedbar (36)         + navbar-default (35)
//   area=public, logged-user=yes  fedbar-logged (1)   + navbar-default
//   area=my,     logged-user=yes  — nessuna fedbar —  + navbar-default-logged (6)
//   area=vol                      — nessuna fedbar —  + navbar-app-flusso (2)
//   sticky-cta=yes                + header-content-extra (14), in un SECONDO
//                                   `.sticky-wrap hide aria-hidden`
//
// Due conseguenze che chi ricostruisce dal disegno sbaglia:
//  - `myposte/*` NON HA LA FEDBAR: il gruppo di sinistra della navbar («Vai a
//    Poste.it») è ciò che ne prende il posto, e sotto sm sparisce anche quello;
//  - `<header class="sticky">` ovunque TRANNE il flusso (`vol-01`, `login`),
//    dove è `<header>` nudo — la testata di flusso non si aggancia allo scroll.
//
// ⚠ RISCRITTO IL 05/08. Questo template leggeva `getEnum('state', …)` coi valori
// `not-logged-in | logged-in | scrolled`: una property che sul componente NON
// ESISTE PIÙ da quando la famiglia è stata rifatta con assi ortogonali, quindi
// `getEnum` restituiva `undefined` per ogni variante. **Un template può puntare
// al nodo giusto e leggere property che non ci sono: `parse` non lo vede, e
// nemmeno `tsc`.**
// ⚠ ESTESO IL 27/08: leggeva 4 property su 7 ed emetteva la stessa navbar per
// tutti e tre gli ambiti — cioè disegnava la pubblica anche per `my` e per il
// flusso. Chiuse così le sue stesse divergenze 4, 5 e 6.

// area = quale navbar del kit. I tre include hanno id DIVERSI, e l'id è ciò su
// cui poggia il CSS: `nav-def-pi` (pubblica), `nav-def-logged` (area clienti),
// `nav-def-flux` (flussi, che aggiunge anche la classe `.navbar-flow`).
const area = instance.getEnum('area', {
  public: 'public',
  my: 'my',
  vol: 'vol',
})

// logged-user = l'utente è autenticato. Nella fedbar cambia la voce a destra:
// link «Area personale» contro il bollino del profilo.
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

// I QUATTRO BOOLEANI SONO INTERRUTTORI D'ISTANZA, e si compongono con le
// variabili responsive: i primi dicono «questa pagina ha la barra / il menu /
// la lente / l'assistenza», le seconde a quali bande si vedono. Per una testata
// senza azioni, come PosteID, si spengono i CONTENUTI e si lasciano vivi i
// frame laterali — nasconderli romperebbe la simmetria che centra il marchio.
const showTopBar = instance.getBoolean('show-top-bar')
const showMenu = instance.getBoolean('show-menu')
const showSearch = instance.getBoolean('show-search')
const showAssistance = instance.getBoolean('show-assistance')

const isFlusso = area === 'vol'
const isMy = area === 'my'
// La fedbar esiste solo nell'ambito pubblico: in `my` e nel flusso il kit non la
// include affatto, e il disegno lo dice (quelle varianti hanno UNA riga sola).
// `show-top-bar` resta l'interruttore per le pagine pubbliche che la spengono.
const haFedbar = showTopBar && !isFlusso && !isMy

const SPRITE = '/assets-da/core/img/iconset/sprite.svg'
const icona = (id: string, titolo: string, classi = 'icon') =>
  figma.code`<span class="${classi}"><svg focusable="false"><title>${titolo}</title><use xlink:href="${SPRITE}#${id}"></use></svg></span>`

// ⚠ LE ETICHETTE CI SONO SEMPRE NEL MARKUP: sono il testo accessibile, e a
// nasconderle sono le classi `sr-*-only`, che le lasciano agli assistivi e le
// tolgono alla vista. Per questo qui non c'è un booleano «mostra etichetta»:
// c'è la tripla giusta per ogni punto, e sono TRE regole diverse —
//   fedbar e navbar loggata  `sr-xs-only sr-sm-only sr-md-only`  -> solo lg
//   barra slim del flusso    `sr-xs-only sr-sm-only`             -> da md
//   login in fedbar          `sr-xs-only`                        -> da sm
// In Figma: `component/header/show-assistenza-label` (che NON nomina la barra,
// perché è la stessa regola in due punti), `.../slim/show-label-help`,
// `.../fedbar/show-login-label`, e per il nome utente della NAVBAR
// `.../main/show-label-user`, che è da md e non da sm.
const SR_LG = 'sr-xs-only sr-sm-only sr-md-only'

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

const user = instance.findConnectedInstance('atom-user')
let userCode
if (isLogged && user && user.type === 'INSTANCE') {
  userCode = user.executeTemplate().example
}

const marchio = figma.code`
                        <div class="navbar-wrap">
                          <a class="navbar-brand" href="/" title="Torna a Poste.it">
                            <img id="logo" alt="Logo PosteItaliane" src="/assets-da/core/img/loghi/logo-poste-italiane.png" srcset="/assets-da/core/img/loghi/logo-poste-italiane@2x.png 2x">
                          </a>
                        </div>`

// Il bollino del profilo: `icon-circle-progress` con la percentuale INLINE.
const bollino = figma.code`<span class="icon icon-round icon-round-white icon-circle-progress"><span class="circle-progress" style="--p1:75%;--p2:25%;"><span class="fw-semibold" aria-hidden="true">P</span></span></span>`

// LA FEDBAR HA TRE `.fedbar-wrap`, non uno (header-content-fedbar.html 2, 34,
// 51): le voci di area a md-lg, il solo bottone «Privati» sotto md, e le azioni.
const azioniFedbar = figma.code`${showAssistance ? figma.code`
                          <li><button class="fedbar-object offcanvas-toggle" aria-labelledby="label-assistenza-nav" aria-controls="assistenza-side" aria-expanded="false" aria-haspopup="true" data-menu-pnl="assistenza-default-panel">${icona('028a-help-m', 'Help online')}<span class="obj-label"><span id="label-assistenza-nav" class="${SR_LG}">Assistenza</span></span></button></li>` : ''}${
  isLogged
    ? userCode ||
      figma.code`
                          <li><button class="fedbar-object offcanvas-toggle ms-1" aria-labelledby="pf001" aria-controls="menu-profilo" aria-expanded="false" aria-haspopup="true">${bollino}<span class="obj-label"><span id="pf001" class="fedbar-object-login sr-xs-only">Pierferdinando</span></span></button></li>`
    : figma.code`
                          <li><a href="/pages/posteit-area/login/login.shtml" class="fedbar-object" title="Accedi alla tua area personale">${icona('027a-account-circle-m', 'Area personale')}<span class="obj-label"><span class="fedbar-object-login sr-xs-only">Area personale</span></span></a></li>`
}`

const fedbar = haFedbar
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
                    <div class="fedbar-wrap hidden-md hidden-lg">
                      <button class="offcanvas-toggle pi-targetarea" aria-label="Privati" type="button" aria-haspopup="true" aria-controls="siti-navigazione" aria-expanded="false" data-menu-pnl="panel-default-sites">Privati${icona('007a-expand-more-m', 'espandi', 'icon mt-n1')}</button>
                    </div>
                    <div class="fedbar-wrap">
                      <ul class="nav fedbar-nav">${azioniFedbar}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>`
  : ''

// La navbar pubblica: menu a sinistra, marchio al centro, lente a destra. I due
// `navbar-wrap` laterali portano `w-100` e restano anche vuoti — è la simmetria
// che tiene il marchio in mezzo.
const navbarPubblica = figma.code`
                      <div class="navbar-header">
                        <div class="navbar-wrap w-100 justify-content-start">
                          <ul class="nav navbar-nav">${showMenu ? figma.code`
                            <li><button id="mn-ctrl" class="navbar-object offcanvas-toggle navbar-object-mainmenu" type="button" aria-haspopup="true" aria-controls="drilldown-menu" aria-expanded="false" aria-labelledby="label-menu-nav" data-menu-pnl="panel-default">${icona('034a-menu-m', 'Menu di navigazione', 'icon icon-round icon-round-yellow icon-round-xs-trasparent')}<span id="label-menu-nav" class="obj-label"><span class="sr-xs-only">Menu<span class="sr-only"> di navigazione</span></span></span></button></li>` : ''}
                          </ul>
                        </div>${marchio}
                        <div class="navbar-wrap w-100 justify-content-end">
                          <ul class="nav navbar-nav">${showSearch ? figma.code`
                            <li><a class="navbar-object" href="/pages/posteit-area/cerca/cerca.shtml" title="Cerca nel sito">${icona('025a-search-m', 'Cerca nel sito', 'icon icon-round icon-round-yellow')}<span class="obj-label"><span class="sr-only">Cerca</span></span></a></li>` : ''}
                          </ul>
                        </div>
                      </div>`

// La navbar loggata (`myposte/*`): niente menu e niente lente — al loro posto il
// ritorno a Poste.it, che sotto sm sparisce (`hidden-xs` sul wrap), e a destra
// assistenza, bacheca e il bollino utente.
// ⚠ Il nome utente qui è `sr-xs-only sr-sm-only`, cioè da **md**, mentre nella
// fedbar è `sr-xs-only`, cioè da sm: due regole diverse, e le pagine le usano in
// esclusiva.
const navbarLoggata = figma.code`
                      <div class="navbar-header">
                        <div class="navbar-wrap w-100 justify-content-start hidden-xs">
                          <ul class="nav navbar-nav">
                            <li><a class="btn btn-xs btn-default btn-link m-0" href="/" title="Vai a Poste.it">${icona('001a-arrow-back-m', 'Vai a Poste.it')}Vai a Poste.it</a></li>
                          </ul>
                        </div>${marchio}
                        <div class="navbar-wrap w-100 justify-content-end">
                          <ul class="nav navbar-nav">${showAssistance ? figma.code`
                            <li><button class="navbar-object offcanvas-toggle" aria-label="assistenza" aria-controls="assistenza-side" aria-expanded="false" aria-haspopup="true" data-menu-pnl="assistenza-default-panel">${icona('028a-help-m', 'Assistenza')}<span class="obj-label"><span class="${SR_LG}">Assistenza</span></span></button></li>` : ''}
                            <li><button class="navbar-object offcanvas-toggle" aria-label="bacheca" aria-controls="bacheca-side" aria-expanded="false" aria-haspopup="true" data-menu-pnl="panel-bacheca-default">${icona('082a-notifications-m', 'Bacheca', 'icon icon-alert')}<span class="obj-label"><span class="sr-only">Bacheca</span></span></button></li>
                            <li><button class="navbar-object offcanvas-toggle ms-1" aria-labelledby="pf001" aria-controls="menu-profilo" aria-expanded="false" aria-haspopup="true" data-menu-pnl="panel-profilo-default">${bollino}<span class="obj-label"><span id="pf001" class="navbar-object-login sr-xs-only sr-sm-only" title="profilo di Pierferdinando">Pierferdinando</span></span></button></li>
                          </ul>
                        </div>
                      </div>`

// La barra slim del flusso: solo marchio e azioni, allineate a destra da sm
// (`justify-content-sm-end`). L'etichetta «Assistenza» qui si vede da md.
const navbarFlusso = figma.code`
                      <div class="navbar-header justify-content-sm-end">${marchio}
                        <div class="navbar-wrap w-100 justify-content-end">
                          <ul class="nav navbar-nav text-right">${showAssistance ? figma.code`
                            <li><button class="navbar-object offcanvas-toggle" aria-label="assistenza" aria-controls="assistenza-side" aria-expanded="false" aria-haspopup="true" data-menu-pnl="assistenza-default-panel">${icona('028a-help-m', 'Help online')}<span class="obj-label"><span class="sr-xs-only sr-sm-only">Assistenza</span></span></button></li>` : ''}
                            <li><a class="navbar-object" href="/pages/posteit/home.shtml" title="Chiudi">${icona('009a-close-m', 'Chiudi')}<span class="obj-label"><span class="sr-xs-only">Chiudi</span></span></a></li>
                          </ul>
                        </div>
                      </div>`

const navInterno = isFlusso ? navbarFlusso : isMy ? navbarLoggata : navbarPubblica
const navId = isMy ? 'nav-def-logged' : isFlusso ? 'nav-def-flux' : 'nav-def-pi'
const navClass = isFlusso ? 'navbar navbar-default navbar-flow' : 'navbar navbar-default'

// LA BARRA CTA NON STA NELLA STESSA PILA: è un secondo `.sticky-wrap`, marcato
// `hide` e `aria-hidden`, che il JS scopre dopo header + 500px di scroll
// (landing.shtml 54-62). E LE DUE ETICHETTE SONO DUE BOTTONI, non un testo che
// cambia — `hidden-xs` e `visible-xs` — che in Figma sono un nodo solo con
// `characters` legato a `component/header/cta/label` (STRING per modo).
const stickyCtaBar = hasStickyCta
  ? figma.code`
      <div class="sticky-wrap hide" aria-hidden="true">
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
                          <a href="#" title="Invia il tuo Pacco" class="btn btn-xs btn-primary header-extra-object hidden-xs">Invia il tuo Pacco</a>
                          <a href="#" title="Invia ora" class="btn btn-xs btn-primary header-extra-object visible-xs btn-xs-expand mx-0">Invia ora</a>
                        </div>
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
// 1) ~~`state` governa troppe cose insieme~~ CHIUSA il 05/08 col rifacimento ad
//    assi ortogonali.
// 2) IL NUMERO DI VOCI DELLA FEDBAR È FISSO NEL DISEGNO. Non essendoci uno slot,
//    risolvo fino a cinque `.atom/top-menu-item`, quante ne ha il kit. Serve una
//    property SLOT — stessa mancanza già segnalata su `tab/tab`, `pagination` e
//    `breadcrumbs`. ⚠ La quinta voce del kit è il marchio TG Poste, ed è mezza
//    commentata nel sorgente: se l'istanza non c'è, non emetto niente.
// 3) DUE DIPENDENZE VENGONO DA LIBRERIE ESTERNE e non sono risolvibili da qui:
//    il logo (`<img id="logo">` con srcset) e `tgposte`. Emetto il markup del
//    kit per il primo e ometto il secondo.
// 4) ~~MANCA LA RICERCA~~ CHIUSA il 27/08: la lente c'è, ed è governata dal
//    booleano `show-search` che il template non leggeva.
// 5) ~~IL SECONDO `.fedbar-wrap` NON VIENE EMESSO~~ CHIUSA il 27/08: i tre wrap
//    del kit ci sono tutti e tre. Le azioni non passano più per un atomo
//    connesso — `.atom/top-menu-action` è stato ritirato il 01/08 — quindi il
//    loro markup è costante, e le classi `sr-*-only` sono quelle misurate.
// 6) ~~L'AMBITO `my` HA UN'ALTRA VOCE A SINISTRA~~ CHIUSA il 27/08: i tre ambiti
//    emettono ora tre navbar diverse, come i tre include del kit.
// 7) I PANNELLI LATERALI NON SONO NEL COMPONENTE. Ogni bottone apre un
//    `.side-offcanvas` (`aria-controls` lo nomina: `assistenza-side`,
//    `bacheca-side`, `menu-profilo`, `siti-navigazione`, `drilldown-menu`), e
//    quei pannelli sono componenti a sé (`offcanvas/default`, `drilldown-menu`).
//    Chi istanzia la testata deve montarli accanto, o i bottoni non aprono nulla.
// 8) IL BERSAGLIO DI OGNI AZIONE NON HA PROPERTY: `aria-controls` e
//    `data-menu-pnl` sono l'unica cosa che distingue un'azione dall'altra, e in
//    Figma non ci sono. Emetto quelli del kit.
// 9) LO STATO `scrolled` NON È UN ASSE, ed è giusto così: nel kit lo sticky è un
//    puro `translateY` (core.css 8391-8412) — scorrendo resta la sola navbar e
//    la fedbar esce di 44px. È stato, non forma.
export default {
  example: figma.code`
    <header${isFlusso ? '' : ' class="sticky"'}>
      <div class="sticky-wrap">${fedbar}
        <div class="content" id="content-navbar">
          <div class="content-wrap">
            <div class="container">
              <div class="row">
                <div class="col-sm-12">
                  <div class="content-navbar-wrap">
                    <div class="row">
                      <div class="col-sm-12">
                        <nav class="${navClass}" id="${navId}" aria-label="barra di navigazione: menu e ricerca del sito, assistenza">${navInterno}
                        </nav>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>${stickyCtaBar}
    </header>
  `,
  id: 'header',
  metadata: {
    nestable: true,
    props: { area, logged: isLogged, stickyCta: hasStickyCta, topBar: showTopBar, menu: showMenu, search: showSearch, assistance: showAssistance },
  },
}
