# Layout — descrizioni tecniche archiviate (19/09)

## panel — `11765:3880`

Contenitore di sezione .main-pills, secondo il contratto CSS del kit. tone=default → .main-pills SENZA modificatori: card bianca, bordo, ombra e padding 24 da sm (core.css:9508 e :9525), e a xs card bianca SENZA ombra col bordo a #e2e2e6 e padding 16 (core.css:13349-13356). tone=xs-basic → .main-pills.main-pills-xs-basic, che da sm rende come default e a xs e' PIATTA: niente fondo, niente bordo, niente ombra e padding orizzontale 0, cioe' a filo del container (core.css:13360-13373; misurato sul DOM a 414 e 1334 su form-01). ⚠ Le due rese a xs sono diverse e a sceglierle e' la CLASSE: i quattro form del funnel generico usano tutti main-pills-xs-basic; tone=accent → .main-pills.main-pills-clear.bg-cyan; tone=basic → .main-pills.main-pills-basic, che a OGNI larghezza è trasparente, senza bordo, senza ombra e con padding 0 (core.css:9645 e :9549) — è la forma che usano le schede prodotto, 37 occorrenze su 26 file del kit. Lo slot Content accetta media-wizard o altro contenuto compatibile. ⚠ 07/08: tolto il clamp min/max sulla larghezza. .main-pills è un blocco: la sua larghezza è quella del contenitore, e il kit lo mette tanto a piena colonna quanto dentro col-10 (schede prodotto). Il clamp congelava la larghezza del .container e rendeva impossibile la seconda forma. Al momento della rimozione le istanze vive erano 2, entrambe sulla pagina d'esempio.

tone=lead → .main-pills.main-pills-lead.main-pills-clear: fondo #F2F8FF, raggio 8rem = 128 da sm e 8 a xs (core.css:9652 e :13451), padding del wrap 3.5rem 6rem = 56/96 da sm e 16 a xs (core.css:9659 e :13456), bordo 1px TRASPARENTE (la classe -clear azzera l'ombra e mette border-color: transparent, core.css:9541 — il bordo resta e vale 2px di scatola). Il «p» dentro non è body/large: il kit gli dà 20/28 da sm e 16/24 a xs (core.css:9663 e :13459) e lo ESCLUDE dal pop (core.css:14419), quindi ha il suo stile component/main-pills/lead/paragraph. Consumatori nel kit: landing e premium.

[10/09 · uso] Per comporre un funnel senza il guscio di pagina (che è STRUTTURA, non pubblicata): header area=vol › abstract-registrazione-prelogin › content-stepper › content-pills column=narrow (che porta la colonna col-lg-10 push-1: paddingLeft 97, contenuto 946 a lg) › footer area=VOL. Il modo Responsive si pinna sul frame di pagina.

[11/09 · nome] Rinominato «panel» (decisione dell'utente: «pills» è gergo dei frontend). L'ancora nel kit e in Code Connect resta la classe .main-pills.

[11/09 · heading] Intestazione del pannello come property: has-title/Title (h2.area-heading.mt-0, heading/title-medium-h2, margin-bottom 8 — core.css:251-257 e :346), has-description/Description (p, margin 0 0 8), slot Media a destra (avatar/illustrazione delle tavole, HUG). Nel kit è la prima .row › .col-sm-12 del .main-pills (pills-light-genericform-summary.html:4-6). Tutto SPENTO di default: nessun consumatore cambia. Nato dallo stress test provamatteoVOL (11/09) per non comporre il titolo a mano.

has-media (11/09): lo slot Media della intestazione si accende con la property, come has-title e has-description. Senza, uno slot vuoto rende 100x100 e alza la intestazione di 72 (misurato sullo stress test provamatteoVOL: 6 pannelli senza media alti 108 invece di 36).

has-content (11/09): lo slot Content si spegne con la property (default acceso). Serve al pannello di sola intestazione (15.01 «Contratto firmato», .main-pills.bg-cyan con la sola riga del titolo): uno slot vuoto rende 100 px.

———
«tone=xs-basic» a xs porta padding 16 / 0 / 16 / 0, ed e' il kit alla lettera: a xs «.main-pills .main-pills-wrap» vale «padding: 16px» (core.css:13357) e «.main-pills-xs-basic .main-pills-wrap» lo azzera SOLO in orizzontale («padding-left: 0; padding-right: 0», core.css:13372). Quindi il VERTICALE e' lo stesso token delle altre tone — component/card/default/panel-padding, 16 a xs e 24 da sm — ed e' legato dal 12/09; l'ORIZZONTALE e' uno ZERO DICHIARATO, non un token mancante. Da sm in su la variante torna un pannello pieno e lega tutt'e quattro i lati. Il fratello «tone=basic» azzera invece tutt'e quattro i lati a ogni banda («.main-pills.main-pills-basic .main-pills-wrap { padding: 0 }», core.css:9549): due zeri diversi, due ancore diverse.

———
[16/09 · l'asse breakpoint non c'e' piu'] Venti varianti (5 tone × 4 bande) sono diventate CINQUE, una per tone. La misura che l'ha deciso: padding, raggio, superficie, bordo e ombra erano gia' tutti legati a variabili per modo, e una variabile per modo risolve sulla banda del FRAME, non sulla variante. La prova sono le otto istanze che avevano la banda DISCORDANTE dal frame (sei su ui-elements-form pinnate a xs su frame sm/md/lg, due su scheda-default): rendevano i 24 della banda giusta, non i 16 della propria variante. L'asse portava quindi la sola larghezza di ANTEPRIMA. 219 consumatori ri-puntati alla superstite (214 sulle 204 bande, 2 su Content sections, 2 su Navigation, 1 su .backup), cancello delle altezze IDENTICO 4/4.

⚠ Cambiare variante PERDE gli override della radice, e non lo dichiara: su login e su due pannelli di vol-01 il paddingTop autorato e' tornato al valore della main (374 → 258 su login). La passata cattura e ri-scrive i campi che cambiano, e la guardia per nodo sull'altezza fa fallire il lotto intero se uno si muove.

[16/09 · i carrier di xs-basic] Senza l'asse, cio' che a xs distingue xs-basic da un pannello pieno deve stare su variabili per modo. Sono tre: component/panel/xs-basic/padding-x (0 a xs, 24 da sm — esisteva gia' col nome component/panel/basic/padding-x, orfana e col tone sbagliato: rinominata e legata); component/panel/xs-basic/border-width (0 a xs, 1 da sm — il kit dice border: none, e un bordo vale 2px di scatola: il carrier e' lo SPESSORE, non un colore trasparente); component/panel/xs-basic/surface (color/transparent/full/0 a xs, color/display/surface/default da sm). L'ombra non ne ha avuto bisogno: lo stile elevation/responsive a xs non disegna niente, ed e' gia' la ricetta della superficie.

[16/09 · separatore] I due nodi separator + banda vivevano solo sulle varianti xs di basic e xs-basic, perche' la classe rende solo sotto 768 (core.css:6677-6686). Con una variante sola sono stati clonati sulle superstiti. LIMITE DICHIARATO: la property ora si puo' accendere a ogni banda, mentre il kit la rende solo a xs. Non e' un difetto del modello ma la sua meta' mancante: nel kit la classe sta nel MARKUP a ogni banda (form-01, form-privacy) ed e' il CSS a renderla inerte da sm. In questo file la banda la sceglie il frame, quindi sui frame sm/md/lg la property va SPENTA — ed e' quello che i due consumatori vivi gia' fanno.

## .grid-column — `17982:61`

Cella di griglia Bootstrap (.col-*). Le ricette portano il nome della RAMPA — la larghezza a xs/sm/md/lg — non un nome astratto: «xs-12-sm-4» e' «col-xs-12 col-sm-4».

PERCHE' LA RAMPA E NON LA CLASSE. La stessa rampa si scrive in piu' modi (col-sm-6 e col-xs-12 col-sm-6 sono sinonimi, perche' a xs il default di Bootstrap e' 12 comunque), quindi la rampa e' invariante rispetto alla forma di scrittura. Il caso in cui le classi discriminano davvero e' l'infisso: 12/12/10/10 (infisso md) e 12/10/10/10 (infisso sm) sono due rampe diverse che un nome «col-10» confonde.

LA RICETTA, e va usata cosi' o la cella non e' responsiva:
  · l'istanza si mette a FILL in orizzontale;
  · maxWidth e' legato alla ricetta (tech/grid/width/content/…): dice quanto la cella PUO' essere larga;
  · minWidth e' legato alla soglia (tech/grid/wrap/…): dice QUANDO la riga va a capo. Le due coincidono da sm in su e divergono a xs, ed e' per questo che sono due famiglie di token.
  · padding 0: il gutter di 24 lo porta l'itemSpacing della riga (.grid-row), non la cella.

LE RAMPE, misurate dal kit il 07/09 (tools/gate/infissi_colonna.py, 51 pagine assemblate, 3299 celle):
  xs-12 1812 celle / 51 file · xs-12-sm-4 248/51 · xs-12-sm-6 153/24 · xs-12-sm-6-md-4 69/12 · xs-12-sm-7 65/36 · xs-12-sm-8 64/51 · xs-12-md-10 49/35 (il caso col push, 57 celle, e' questa ricetta piu' il paddingLeft della riga) · xs-6 36/17.
Restano fuori le due rampe dell'hero (7/8/8/8 e 5/4/4/4, 153 celle ciascuna): quello e' gia' un componente suo.

⚠ LA TELA MOSTRA IL MODO xs: con i morsetti legati la variante rende al modo di default della collection. La differenza si vede nella vetrina per modo su Layout (Composizione › «Griglia: …»). Non pinnare un modo sulle varianti: un pin sulla main pinna ogni sua istanza ovunque.

⚠ DUE NOMENCLATURE PER LA STESSA FAMIGLIA, da consolidare e non da ampliare: le rampe a un solo scatto hanno gia' un token sotto tech/grid/width/content/col-«infisso»-N e sotto recipe/xs-12-….

⚠ LA SOGLIA DI WRAP A xs E' UN INTERVALLO VUOTO: a xs la riga e' fluida (336..743) e il minWidth e' una costante — per impilare al tetto serve > 371,5, per non sbordare al pavimento serve ≤ 336. La convenzione del file (content/col-6 = 360) e' calibrata sul tetto, quindi sotto 384 di contenuto la cella sborda invece di impilarsi. In produzione e' latente.

[10/09 · tier] PUBBLICATO come building block. [12/09] ⛔ RETIER AD ATOM (decisione dell'utente): struttura interna, chi compone non la incontra — zero istanze nelle 12 schermate VOL ricomposte, zero dentro Content sections e Display, e sulle 204 bande 247 istanze (tutte su xs-12) contro 1214 colonne a mano. v. RESIDUI §82.

⛔ LA PROPERTY `push-1` E' STATA RIMOSSA (12/09) con gli otto frame 0×0 «push-1 · carrier per Code Connect». Lo scostamento di una colonna stretta lo porta la CENTRATURA della RIGA. Tutte e 72 le istanze avevano push-1 = false. Misure in RESIDUI §80.

VETRINA (17/09). I nomi dei frame della sample tray portano solo la ricetta; i token di min e max stanno nell'etichetta visibile e si rigenerano leggendo boundVariables.

### varianti (descrizioni vecchie, SFALSATE di una posizione — corrette il 19/09)
xs-12: «col-xs-12 / col-sm-12. Colonna piena in coordinate di contenuto, unica nella row base: istanza FILL orizzontale e HUG verticale, nessun minWidth/maxWidth né pin di modo. Il padding laterale del container è esterno; il margine negativo row e il padding column si annullano. Ricetta fluida verificata anche a viewport 360 e 375.»
xs-12-sm-4: «col-xs-12 col-sm-6» · xs-12-sm-6: «col-xs-12 col-sm-6 col-md-4» · xs-12-sm-6-md-4: «col-xs-12 col-sm-6 col-md-3» · xs-12-sm-7: «col-xs-12 col-sm-8» · xs-12-sm-8: «col-xs-12 col-sm-4» · xs-12-md-10: «col-md-10 col-md-push-1» · xs-6: «col-sm-12»

## .grid-row — `17982:72`

Riga della griglia Bootstrap 3. La recipe mappa row, row-space e row-fix; Columns accetta esclusivamente layout/grid-column.

[kit] .row di Bootstrap (vendor/bootstrap/css/bootstrap.css:1611: margin 0 -12). ⚠ Il margine negativo e' cio' che fa combaciare il contenuto della prima colonna col bordo del container: in Figma lo si rende togliendo il gutter dal padding del wrap e restituendolo come padding delle colonne.

[10/09 · tier] PUBBLICATO come building block. ⛔ RETIER AD ATOM (12/09): sulle 204 bande 171 istanze contro 1016 righe fatte a mano. v. RESIDUI §82.

### varianti (vecchie)
spaced: «row row-space» · spaced-fixed: «row row-space row-fix» · fixed: «row row-fix» · card-group: «row row-group row-fix» · base: «row. Riga in coordinate di contenuto: SLOT columns HORIZONTAL con WRAP, gutter 24 da tech/grid/gutter-width, nessun padding laterale.»

## content — `22336:134722`

[kit] .content — core.css:7993 (margin-bottom 32), :13603 (24 a sm), :12712 (16 a xs). È il blocco di primo livello dentro «main»: una pagina è una sequenza di questi. Lo spazio verso il blocco successivo è portato qui come padding-bottom legato a component/main/section/margin-bottom (16·24·32·32) — modellare il margine come padding è lecito perché questo box non dipinge. Le intestazioni (abstract/*, hero/*) sono anch'esse .content ma hanno padding proprio e margin-bottom 0.

--- L'asse `wrap` (12/09) ---
La fusione .content + .content-wrap e' fatta: 273 blocchi su 303 stanno in `wrap=flat`, che porta direttamente lo slot `container` con la ricetta del contenitore (padding 12, min/max width, layout grid) e il centraggio sulla radice.
• `wrap=nested` tiene il livello `.content-wrap` come box suo, e serve i 30 blocchi in cui quel livello porta un FONDO proprio o un PADDING proprio.
⚠ Il caso che DECIDE l'asse, misurato nel DOM a 414 su `posteid`: il kit dipinge il `.content` (`content bg-cyan`) E, sul blocco grande, anche il `.content-wrap` (padding 32/0/32/0). Sono DUE box dipinti, non uno.
⚠ NON e' vero, come diceva la versione precedente di questa nota, che «a dipingere e' il content-wrap»: il `.content` dipinge su 2 dei 3 blocchi di `posteid`, e il `.content-wrap` su 1.
⚠ SCELTA DICHIARATA: i due blocchi di `posteid` a xs sono `flat` mentre i gemelli a sm/md/lg sono `nested`. A xs la resa e' identica e la conversione sarebbe una ricostruzione, non una scrittura di property.
⚠ `content-wrap` resta un componente vivo: lo istanziano anche `content-multiwrap` e `content-outcome`.

### variante wrap=flat (vecchia, 2141 caratteri)
Ripeteva il testo del set e la nota «MIGRAZIONE IN CORSO (RESIDUI §72y)»: forma vecchia 303 blocchi con slot «wrap» acceso, forma nuova 1 blocco (assistenza-recupero-credenziali xs) con has-container. ⚠ has-container ha default FALSE perché uno slot vuoto rende 100 su ogni istanza (+7400 su una parte sola del cancello).

## content-multiwrap — `18027:63`

Implementa .content.content-multiwrap.content-multiwrap-pattern. Usare al posto di layout/content quando una o più fasce .content-wrap condividono il pattern decorativo.

[kit] .content-multiwrap (core.css:8115-8194). Porta un «margin-top: -32» che SI SOMMA al margin-bottom del blocco precedente: la somma puo' essere negativa, e allora nel kit i due blocchi si SOVRAPPONGONO.

I DUE PSEUDO-ELEMENTI, e perche' sono modellati in due modi diversi (12/09, «a01 lg», RESIDUI §84-a). Nel kit sono tutt'e due absolute e il loro blocco contenitore e' il `.content-wrap`: `::before` a top −28 del PRIMO wrap, `::after` a bottom −28 dell'ULTIMO. In Figma `::before` e' ABSOLUTE a padTop; `::after` NON e' absolute: e' un frame «::after flow anchor» alto 32 in flusso, e l'itemSpacing del set vale −32.
⚠ I DUE NUMERI DEVONO RESTARE UGUALI: cambiarne uno sposta l'intero contenuto. Controllo su «a01 lg»: ultimo wrap 95..639, ancora 639..671, `::after` 639..667. Totale 1 + 670 + 33 = 704.
⚠ E NON si «semplifica» rendendo ABSOLUTE anche l'`::after`: si aggancerebbe al contenitore invece che all'ultimo wrap.
Consumatori vivi al 12/09: pattern=01 quaranta · pattern=02 quattro (home) · pattern=none 63.

### varianti (vecchie)
pattern=01 e 02: «Contenitore .content-multiwrap.content-multiwrap-pattern. Lo slot contiene solo layout/content-wrap; ::before e ::after sono struttura interna.»
pattern=none: «Forma .content.content-multiwrap senza content-multiwrap-pattern. SLOT wraps per una o più .content-wrap… Ancore: core.css:8115–8139,8197–8203; appuntamenti-home.shtml:111; landing.shtml:265.»

## body — `12580:47`

[kit] lo scheletro comune alle 54 pagine: nav#skiplink, «header», «main id="accessibility-anchor" tabindex="-1"», gli «aside» offcanvas e «footer id="footer"». Misurato dal DOM su tutte e 54: gli skip link sono DUE «a» (contenuto e footer) più uno o due «button» che aprono i pannelli — e tutti gli item sono sovrapposti nello stesso punto (absolute, top 10, left 0 rispetto al nav), quindi ne rende uno solo per volta, quello che ha il focus. «main» tiene una sequenza piatta di blocchi .content: lo spazio fra loro è il padding-bottom di layout/content, non un gap di questo contenitore. Gli «aside» offcanvas non sono qui perché sono sovrapposizioni.

@ancora sel="body » nav#skiplink, body » header, body » main#accessibility-anchor, body » aside.side-offcanvas, body » footer#footer" css="core.css:1467" pagina="/pages/posteit/home.shtml"
(`#skiplink` e' l'unica regola CSS propria dello scheletro; tutto il resto e' struttura di markup.)

[10/09 · tier] PUBBLICATO come building block.

## content-wrap — `12580:40`

[kit] .content-wrap » .container — bootstrap.css:1584-1604 (.container 744/964/1164 da 768/992/1200, nessuna width sotto 768) e :1611 (.row). È il livello che porta lo SFONDO di una fascia di pagina e che centra il .container. La larghezza del container è legata a tech/container/min-width e max-width, quindi a xs resta fluido come nel kit. Un .content con due fasce di colore è un layout/content con due layout/content-wrap.

STRUTTURA (03/09, voce 9). Lo SLOT «content» E' il «.container»: porta lui il padding 12/12 legato a tech/grid/margin, i morsetti 336 e 767 legati a tech/container min-width e max-width, e la griglia a 12 colonne. Prima c'era un FRAME «container» in mezzo, con lo slot dentro: un livello che il designer doveva aprire per arrivare al contenuto, su tutte e 204 le bande. Lo slot e' stato SPOSTATO conservando la propria identita' — stesso id di nodo, stessa property 12580:0 — e non ricreato: ricrearlo avrebbe svuotato il contenuto autorato dei 744 consumatori. Il nodo si chiama «content» perche' su uno SLOT il nome del nodo E' il nome della property, ed e' quello che il template Code Connect risolve con getSlot di «content».

[10/09 · tier] PUBBLICATO come building block.

## form-fieldset — `17985:1257`

Sezione semantica di form: un gruppo di campi con la sua legenda, un separatore opzionale e contenuto compositivo. Non avvolgere toggle/group, che possiede gia' il proprio fieldset.

[kit] «fieldset» + «legend» — contenitore semantico senza regole CSS proprie: la spaziatura la danno le .form-group dentro. Markup: includes-da/object/forms-vol-example-00.html.

[modello 10/09 — DECISIONE DELL'UTENTE] L'asse porta SOLO cio' che si vede, la property porta il markup:
  · legend=label-like → la legenda si vede, e nel kit ha la classe .label-like (7 casi)
  · legend=hidden → la legenda non si vede. Che cosa emette lo decide «sr-only»: ON → «legend class=sr-only» (42 casi, la convenzione); OFF → nessuna legend (10 casi, ed e' un DIFETTO del kit).

⚠ PERCHE' NON E' UN VALORE D'ASSE. .sr-only e' position:absolute, width:1px, clip:rect(0,0,0,0) (bootstrap.css:1153): sul canvas «legenda sr-only» e «nessuna legenda» sono INDISTINGUIBILI. La differenza e' di markup e di accessibilita', quindi il carrier e' una property non visiva letta solo da Code Connect — stessa forma di «Is Link».

⚠ IL DIFETTO DEL KIT (10/09, CENSIMENTO.md §29): 59 fieldset, 49 legend, ma solo 36 sono PRIMO FIGLIO del fieldset — le altre 13 stanno dentro un div.form-group e il browser non le tratta come nome del gruppo. 23 fieldset su 59 restano senza un caption valido. In 14 casi su 15 un aria-labelledby sui singoli input porta comunque il nome.

[10/09 · carrier] «sr-only» la legge solo Code Connect e Figma NON pubblica un componente con property senza nodo: il frame «sr-only · carrier per Code Connect» — 0×0, assoluto, senza fill, bloccato — esiste solo per portarla.

## form-row — `22255:134527`

BUILDING BLOCK · va in uno SLOT (il Content di panel), non composto in pagina.

[kit] .row › .col-sm-6 dentro .main-pills — includes-da/object/forms-vol-example-00.html:8-15; bootstrap.css:1611 e :1623. Le colonne sono PERCENTUALI della riga, quindi qui sono FILL senza minWidth/maxWidth (i morsetti di grid-column valgono solo al primo livello). Il gutter è tech/grid/gutter-width (24). A xs le colonne si impilano: breakpoint=xs è VERTICAL con gap 0, perché ogni campo porta già il margin-bottom 24 del .form-group.

[11/09 · plug&play] Nato dallo stress test provamatteoVOL: la riga a due campi è la struttura più frequente dei form (58 righe a 2 colonne su 403 nel kit).

BANDA DAL MODO (18/09). L'asse `breakpoint` si pilota dal MODO legando la property alla STRING per modo `component/form-row/breakpoint`. Le sei varianti sono senza modo esplicito, quindi il legame funziona da subito. PERCHE SERVE: la variante xs impila le colonne CONSERVANDO il contenuto degli slot (da 112 a 204, misurato). Nelle 204 bande form-row non ha consumatori: vive nelle ricomposizioni dello stress test. Verbale: RESIDUI 72z-delta.

## .tab-panel — `17988:112550`

Pannello associato a una tab. Panel ID e Labelled by devono coincidere con il target e l'id del relativo tab item; la loro unicità è responsabilità dell'integrazione.
[kit] .tab-pane (bootstrap.css:4138-4141: display none, .active display block). Nel kit non ha «.fade», quindi il cambio e' DISCRETO. Markup: includes-da/object/pills-light-infotabs.html.

## .tab-content — `17988:112551`

Contenitore fratello della barra tab: ospita due o più tab/panel. Gli ID di item e panel devono essere coordinati dall'integrazione.
[kit] .tab-content (bootstrap.css:4138). ⚠ Il suo «mb-3» cade FUORI dal box della col-structure: il margine si modella sul nodo adiacente, non come padding.

## .offcanvas-panel — `17996:112733`

Pannello interno dell'Offcanvas. level=none per pannelli non-menu; 0/1/2 emettono data-menu-lv. Stato show/hide è runtime e non è una variante.
[kit] .offcanvas-panel (core.css:12442-12460): translateX(±488px) piu' height 0 in 0,5s. ⚠ Le quattro funzioni che lo aprono sono COMMENTATE in utilita.js:494-560: CSS e markup sono vivi su 31 pagine, il comportamento no.
Le quattro varianti dell'asse «level» sono IDENTICHE di proposito: la differenza e' di MARKUP e la legge solo Code Connect (code-connect/navigation/offcanvas-panel.figma.ts) — «none» emette «offcanvas-panel-show» senza attributi, «0» la stessa classe con data-menu-lv/data-menu-name, «1» e «2» emettono «offcanvas-panel-hide» con gli attributi. Misurato il 12/09: ZERO istanze nel file (due misure indipendenti). NON collassare.

## .offcanvas-item — `17996:2650`

Unità di composizione .side-offcanvas-obj. Possiede i 32px di ritmo verticale del kit; il contenuto resta aperto a main-pills, accordion, card, liste e grid.
[kit] .side-offcanvas-content .side-offcanvas-obj (core.css:12050; banda xs :12840). Markup: right-side-offcanvas.html, -bacheca.html, -profilo.html, left-side-offcanvas-sites.html.

## .content-editable-area — `17985:401`

Confine di contenuto editoriale corrispondente a .box-editable-area. Può essere popolato da WYSIWYG secondo una whitelist d'integrazione.
[kit] .box-editable-area — non ha una regola BASE propria: la porta il contesto (core.css:6831 dentro campaign-alfa, :9641 il primo heading dentro .main-pills, :13383 il centraggio a xs in .main-pills-showcase, :14419 il corpo 18/26 sotto .display-pop). Markup: includes-da/object/pills-light-*.html.

## .content-multiwrap-pattern — `15136:5866`

[kit] Gli pseudo-elementi `.content-multiwrap.content-multiwrap-pattern .content-wrap:first-of-type::before` e `… :last-of-type::after` — core.css:8157-8194.

NON e' una variante di `.content-pattern`: e' un'altra regola, con un altro asset e un'altra altezza. Quella disegna `bg-pattern-cyan-0N.png` (3300×800) alto 120 sotto la fascia abstract; questa disegna `bg-pattern-content-0N-cyan.png` (3300×100) alto 28, e sta SOPRA e SOTTO il blocco — l'onda e' un paio, non un pezzo solo. Da qui i due assi: `pattern` = la classe del kit, `bordo` = quale dei due pseudo-elementi.

COSTRUZIONE: box alto 28 che ritaglia, e dentro il PNG a grandezza naturale centrato. `bordo=top` lo ancora in ALTO (prime 28 righe), `bordo=bottom` in BASSO (ultime 28). Il vincolo CENTER tiene la centratura a qualunque larghezza.

FUORI FLUSSO: nel kit sono absolute con top/bottom −28 sul `.content-wrap`; in Figma `layoutPositioning: ABSOLUTE` con vincolo verticale MIN o MAX e orizzontale STRETCH. Non muovono nessuna altezza — ed e' il motivo per cui la loro assenza e' sopravvissuta a ogni cancello numerico.

NESSUNA VARIANZA DI BANDA (misurato su `scheda-default` a 414·768·1024·1334): 28 di altezza, larghi quanto la banda, `50% 0%` e `50% 100%`, background-size auto. A differenza di `.content-pattern`, a xs il kit NON li spegne.

Consumatori nel kit: 11 blocchi su 10 pagine — home (pattern-02), scheda-default ×2, a01–a06, myposte/index, bacheca-messaggio (pattern-01).

L'asse «bordo» NON e' decorativo: a portarlo e' la POSIZIONE del rettangolo dentro il ritaglio, non il fill. L'immagine e' 3300×100 e la scatola 28: «top» mostra le righe 0-27 (y 0), «bottom» le righe 72-99 (y −72). La x e' −983 = (1334−3300)/2. Misurato il 12/09 decodificando il PNG: tutte e 28 le righe del ritaglio alto sono diverse da quelle del basso. NON collassare l'asse: un diff scritto sulla firma dei FIGLI non vede la y (RESIDUI §82-d lo dava per morto). Stesso giro: «pattern=01, bordo=top» stava a y 3 invece di 0 — tre righe di scarto che nessuna altezza puo' vedere. Corretto.

[pubblicazione] Nome CON punto iniziale: 0 istanze autorate in pagina contro 229 ereditate (censimento 02/09).
