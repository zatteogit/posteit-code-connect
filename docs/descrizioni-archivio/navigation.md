# Navigation — descrizioni tecniche archiviate (19/09)

## .breadcrumbs-item — `11805:1531`

BUILDING BLOCK · va in uno SLOT, non composto in pagina. Il tier non è nel nome: lo portano questa riga e la pill del cartiglio, che devono concordare.

Elemento breadcrumb canonico. current governa link vs pagina corrente; first governa la resa del prefisso posizionale; href e title sono dati per Code Connect.

ASSE trim — RIFATTO IL 27/08, e i trim del kit sono DUE, non uno. Tutte e tre le classi sono scopate a `li + li:not(:last-child)`, cioe' alle voci DI MEZZO: mai la prima, mai la corrente.

  trim=false  nessun trim.
  trim=dots   TRIM-A (`-xs-trim-a`, `-sm-trim-a`): `a::after { content: "..." }` APPENDE tre punti
              dopo l'etichetta, che resta intera. Il gemello `span[data-trim=trim] { text-indent:
              -9999px }` non scatta dove lo span non porta l'attributo. core.css:8946 · 13049 · 13910.
  trim=clamp  TRIM-B (`-md-trim-b`): lo span diventa `inline-block; vertical-align: middle;
              max-width: 60px; overflow: hidden; text-overflow: ellipsis`. Chiede `data-trim="trim"`.
              core.css:8963 · 13063 · 13924.

CHI USA COSA, censito sul markup e sul DOM il 27/08.
  · `data-trim="trim"` sta su 16 pagine (menu, a01-a06, b01-b05, scheda-default, approfondimento, glossario, form-02). Li' il breadcrumb rende 0x0 a xs e sm (contenitore hidden) e da md vale trim-B: misurato su a01, a 1024 lo span e' `max-width 60px`, largo 45,33 e alto 24, e il «li» sale a 25,19; a 1334 lo span torna `inline` e il «li» a 24. Il contenitore fa 34,19 a md e 33 a lg. Quindi trim=clamp e' montato a md e lg, e la banda che il kit esclude e' gia' fuori perche' li' il breadcrumb non rende.
  · `bacheca-messaggio` NON ha `data-trim`, ed e' l'unica pagina il cui breadcrumb rende a xs/sm: li' vale il solo trim-A. Misurato: l'«a» di mezzo passa da 58,34 (lg) a 74,03 (xs), cioe' +15,69 di soli puntini, e lo «span» non cambia mai (58,34 a tutte e quattro le larghezze). Da md la pagina passa a `-md-trim-b`, che senza `data-trim` non rende nulla → trim=false.

⚠ CORREZIONE a due note precedenti di questo file. Il censimento del 06/08 diceva «trim-a non rende mai»: falso, `a::after` non chiede `data-trim` e rende sempre. E la nota del 22/08 diceva «nel kit nessuno di questi span porta l'attributo»: vero per bacheca-messaggio, FALSO per le altre 16.

⚠ RESIDUO DICHIARATO su trim=dots: Figma rende «...» a 13 dove Chromium ne rende 15,69. E' l'avanzamento del punto in due BUILD diverse di Inter (0,286em contro 0,373em), non un valore sbagliato: il kit carica il proprio .ttf via @font-face, Figma usa il suo.

🔓 PUBBLICO dal 28/08 — il punto iniziale è stato tolto. Misurato sulle 50 schermate: da 2 a 4 voci, su 34 slot.

[tassonomia 02/09] Riclassificato da atom a BUILDING BLOCK.

[giunzione fra due voci] Misurata dal DOM su a01, profilo e bacheca-messaggio a 1024 e 1334: fra il contenuto di un «li» e quello del successivo ci sono 17,28 per lo «/» e 23,88 per la freccia, costanti. Si scompongono cosi':
  4,5    whitespace del markup fra due «li» inline-block — reso al font della «ol» (16px), NON a quello del «li» (14px): per questo non e' 3,48
  2      padding-left del ::before (0.125rem, core.css:8910)
  5,31   il glifo «/»      |   13,38 il glifo freccia
  3,48   lo spazio finale di content " / " — quello INIZIALE collassa con il whitespace del markup, che lo precede sulla stessa riga; per questo il ::before misura 12,78 e non 16,25
  2      padding-right    |   4 per la freccia (0.25rem, core.css:8916)
In Figma il contenitore ha gap 0, quindi tutta la giunzione sta nel «wrap»: e' FIXED alla larghezza del kit, con 6,5 a sinistra perche' l'inchiostro cominci dove comincia nel kit.

⚠ Residuo dichiarato. L'INCHIOSTRO delle etichette coincide col kit alla cifra (59,39 · 62,86 · 58,33 · 86,08 · 45,31 contro 59,39 · 62,88 · 58,34 · 86,08 · 45,33), ma Figma arrotonda all'intero superiore la SCATOLA di ogni TEXT: ogni etichetta guadagna fino a 1px e l'errore si accumula lungo la riga (+0,6 sulla seconda voce, +1,6 sulla terza). Prima di questa correzione il separatore era 16 e 23 — cioe' 1,28 e 0,88 in meno del kit — e quello scarto compensava l'arrotondamento. La compensazione e' stata tolta di proposito, perche' dipende dal CONTENUTO mentre il separatore e' fisso.

SEPARATORE — misurato dal DOM su 34 pagine a lg (04/09):
  .breadcrumb » li + li::before             content " / "  padding 0 .125rem  → 12,78 reso
  .breadcrumb » li + li:last-child::before  content "→"    padding 0 .25rem 0 .125rem → 19,37
  gap fra li                                whitespace inline a Inter 14 → 4,5 costante
  core.css:8910 e :8916
Quindi la distanza fra la fine di una voce e l'inizio dell'etichetta successiva e' 4,5 + 12,78 = 17,28 (voci di mezzo) e 4,5 + 19,37 = 23,87 (voce corrente). E' esattamente la larghezza del frame «wrap».

⚠ I DUE PADDING FRAZIONARI DEL WRAP NON SONO ARBITRARI. Il paddingLeft 6,5 e' 4,5 di whitespace + 2 di padding-left del ::before. Il paddingRight COMPENSA la differenza d'inchiostro fra i due rasterizzatori: il kit scrive " / " con gli spazi (8,78) e il TEXT qui e' "/" nudo (6), quindi 2 + 2,78 = 4,78; sulla freccia il kit rende 13,37 e Figma 14, quindi 4 − 0,62 = 3,38.

[tier] ATOM, e il punto e' la classificazione. Misurato il 07/09 su 51 bande di pagina: `.breadcrumbs` risulta collocato dall'utente ZERO volte e 37 volte dentro la struttura interna di un'altra main (gli `abstract/*`); i 103 `.breadcrumbs-item` stanno TUTTI dentro il suo slot «Items».
⚠ Quindi non e' un building block, benche' sia figlio diretto di uno SLOT: quello slot appartiene a un ATOMO, e un atomo non e' inseribile. Correzione del 07/09: era pubblicato come BUILDING BLOCK mentre il contenitore era gia' stato spubblicato (05/09).

## list-content — `587:4441`

[kit] .menu-navigazione .menu-section ul (core.css 12370-12440; left-side-offcanvas-sites.html).
Contenitore delle voci .atom/list/content-item (menu offcanvas sites). Nome storico fuorviante («list/content»): è il menu di navigazione, non una lista di contenuto — rename da coordinare (registro naming).

@ancora sel=".nav.nav-tabs.vertical-nav-tabs.vertical-nav-tabs-left" pagina="/pages/posteit/brand.shtml"
(verificato il 06/08 con tools/gate/ancore.mjs: 1 reso, 1 firma, tag ul.)

## list-content-item — `590:5096`

BUILDING BLOCK · va in uno SLOT, non composto in pagina.

[atomo di lista generico] Voce di una lista di contenuto. Consumatore vivo: `list/content` (3 istanze su Navigation); le altre 30 istanze sono orfane.

⚠ ANCORA CORRETTA IL 27/08. La descrizione precedente dichiarava `.menu-navigazione .menu-content .menu-section ul li a|button` (core.css:12374, :12432) — ed e' FALSA: quella voce del kit misura 428x40 con raggio 8 sull'attiva, questa famiglia 111x40 con raggio 0, e nel file l'offcanvas usa `.atom/menu-navigazione/item`, non questa. L'ancora vera di questa famiglia NON e' stabilita.

Conseguenza da sapere: la correzione dell'hover del 26/08 (colore #4270E4 + underline, al posto del fondo #f2f8ff del drilldown) e' stata decisa sulla forza di quell'ancora falsa. Il valore resta difendibile — e' l'hover generico dei link del kit — ma la sua giustificazione no.

[pubblicazione] Nome SENZA punto iniziale perche' riempie lo SLOT di un componente pubblicato. Censimento del 02/09.
[tassonomia 02/09] Riclassificato da atom a BUILDING BLOCK.

## .pagination-control — `2250:10390`

Frecce di paginazione (prima/dopo). Il kit ha anche lo stato .pagination-disabled (#909194, core.css:11489-11498): non modellato, in backlog.

📐 MORSETTO DOCUMENTATO — `minWidth: 32,8` sulla radice, la stessa scatola della voce: nel kit la freccia È una pillola identica alla voce, con dentro un TEXT «« » (glifo 8,64 × 20), non un'icona vettoriale.

NOME (02/09). Il segmento «.atom/» e stato tolto dal percorso.

## .pagination-item — `2250:10234`

Numero di pagina (.pagination-wrap, core.css:11461-11528): default #46474a, hover pieno #4270e4, corrente pieno #0047bb, testo bianco sugli stati pieni, raggio 8.
[kit] pagination-disabled: testo/icona #909194 (color/neutral/60), hover senza sfondo (core.css 11489-11498).

📐 MORSETTO DOCUMENTATO — `minWidth: 32,8` sulla radice. La voce del kit misura 32,8 × 34,84 (`ul.pagination » li » a`, misurato dal DOM su `carte` a 1334 e 414). Il 32,8 è il pavimento per la cifra a una sola cifra; il 34,84 viene dall'interlinea 22,857 dello stile `component/pagination/item` più i 12 di padding, e la scatola del TEXT in Figma si arrotonda a 23, quindi HUG dà 35 e resta +0,16 per riga — residuo dichiarato.

⚠ Il residuo si tiene QUI, nel componente, e non si parcheggia nel `paddingBottom` del wrap di pagina: quel debito è già stato pagato una volta (il `16,84` di `carte`).

NOME (02/09). Il segmento «.atom/» e stato tolto dal percorso.

## .breadcrumbs — `6255:190657`

Breadcrumb (.breadcrumb, core.css). Misurato dal DOM di approfondimento a 992 e 1200: il blocco e' alto 33 = 1 + 24 + 8, non 24.
  padding-bottom 8  proprieta' del blocco, costante;
  +1 in alto        i «li» sono inline-block su vertical-align:baseline dentro un blocco con line-height 24: la riga li fa partire 1px sotto il bordo alto. Misurato, non dedotto (li a y149 con il .breadcrumb a y148).
Lo spazio FRA il breadcrumb e l'elemento successivo NON appartiene a questo componente: nel caso dell'abstract e' il margin-top 24 dell'h1, e sta nel contenitore.
A md un «li» puo' uscire 25,19 invece di 24 (lo span del link rende 24 anziche' 17): e' la metrica del testo troncato, non un valore da modellare.

@ancora sel=".breadcrumb" css="core.css:8893-8955" pagina="/pages/posteit/approfondimento.shtml"
(le regole sono `.breadcrumb` :8893, `li` :8899, `.active span` :8905, il separatore `li + li::before` :8910, `li a` :8921 e i due trim — `-trim-a` :8934-8951 e `-trim-b` :8963.)

[tier] ATOM. L'utente non lo colloca: misurato su 51 bande, 0 istanze autorate e 37 dentro la struttura interna degli `abstract/*`.

## pagination — `2250:10427`

Paginazione composta (numeri + frecce), con prima/dopo opzionali.

[kit] .pagination-wrap .pagination — core.css:11461-11520 (item :11465-11507, active :11507-11511, .pagination-first/-prev/-next/-last :11520+). Nome nello showcase: «Paginazione» (includes-da/object/pills-light-genericform-otherelements.html:288), inclusa da pages/ui-elements-form.shtml. Markup in produzione: pages/posteit-area/private/myposte/bacheca.shtml:415-430.

FONTE 8 (Code Connect, code-connect/navigation/pagination.figma.ts): CONFERMA con fonte di produzione precisa — pages/posteit-area/private/myposte/bpol/conti.shtml righe 1135-1170. Confidenza: certa.

@ancora sel="ul.pagination" pagina="/pages/posteit-area/private/myposte/bacheca.shtml"
(era `.pagination-wrap`, cioe' l'involucro coi suoi margini: il confronto dava 32 contro 48,84.)

## tab — `11796:1734`

Barra delle linguette del kit: «div class="default-nav-tabs-container scroll-content-x"» con dentro «ul class="nav nav-tabs default-nav-tabs"».

Misurato dal DOM su glossario.shtml e documentale.shtml a 13 larghezze (375→1440): la barra e' alta 73,84 e NON HA NESSUNA REGOLA RESPONSIVE. Nessun asse breakpoint: e' corretto che non ci sia.

Composizione dell'altezza: 4 (padding-top della ul) + 46,84 (la voce) - 1 (margin-bottom:-1px del li, bootstrap) + 24 (padding-bottom della ul).
Il padding-bottom di 24 non e' spazio vuoto: dentro ci stanno l'indicatore blu della linguetta attiva e il filetto grigio, che nel kit sono due pseudo-elementi assoluti. In Figma il primo sta nell'atomo, il secondo e' il figlio "rule" con layoutPositioning ABSOLUTE a 13,6 dal fondo.

Lo SLOT Items E' la «ul»: porta lui il padding 4/3/24/3 e il clipping (overflow-x:auto, overflow-y:hidden, core.css:632-637).

align: e' un asse vero, ancorato a `justify-content-between` sulla «ul» (glossario.shtml:132). Sulle 26 lettere non si vede perche' la somma delle voci (1371,81) supera sempre il contenitore, ma con poche voci discrimina.

RESIDUO DICHIARATO: la barra rende 75 contro i 73,84 del kit, +1,16. Due cause, entrambe di Figma: non ha margini negativi, quindi il margin-bottom:-1px del li non e' riproducibile (+1,00); e arrotonda a 23 la scatola di un testo con interlinea 22,857 (+0,16).

MARGINE ESTERNO: .default-nav-tabs-container ha margin-bottom 16, che diventa 8 sotto 768 (core.css:10485-10488 e :13538).

@ancora sel=".default-nav-tabs-container.scroll-content-x" pagina="/pages/posteit/documentale.shtml" css="core.css:10485-10560"

## tab-tab-item — `2442:24153`

BUILDING BLOCK · va in uno SLOT, non composto in pagina.

Una linguetta della barra tab: nel kit e' il «li» con dentro l'«a» che porta gli attributi Bootstrap del tab.

Geometria misurata dal DOM (documentale.shtml, glossario.shtml, bpol/conti.shtml, 13 larghezze): voce alta 46,84 = padding 12 + interlinea 22,857 + padding 12. Padding orizzontale 20. I 2px a destra sono il margin-right dell'«a» (bootstrap .nav-tabs » li » a), che sta DENTRO il «li».

L'interlinea e' 22,857 (16 x 1,42857 di bootstrap), NON i 24 del testo corrente. La portano gli stili component/tab/label e component/tab/label-selected. Fra i due stati cambia SOLO il peso (400 → 600).

L'indicatore blu (state=selected) e' .default-nav-tabs » li.active::after, core.css:10510-10520: assoluto, 3,2 di spessore, raggio 8 8 0 0, largo quanto il «li», a 8,08 SOTTO la voce. E' ancorato in alto e non in basso perche' col vincolo MAX le istanze ricalcolavano l'offset su un'altezza vecchia.

📐 MANCA L'ASSE ICONA. Su bpol/conti.shtml e bpol/carte.shtml ogni linguetta porta uno «span class="icon me-1"» di 24x24 prima del testo (sprite 042a-panorama-m, 005a-info-m), e la barra passa da 73,84 a 75,64. Finche' non c'e', quelle due pagine restano -1,8.
📐 E manca lo stato disabilitato (.nav-tabs » li.disabled).

@ancora sel=".default-nav-tabs » li" pagina="/pages/posteit/documentale.shtml" css="core.css:10505-10556"

🔓 PUBBLICO dal 28/08. Misurato sulle 50 schermate: 3 o 26 linguette.
Label governa il testo visibile. Target è l'ID del pannello senza #; deve coincidere con Panel ID di tab/panel. Il template deriva ctrl-{Target} per aria-labelledby.
[tassonomia 02/09] Riclassificato da atom a BUILDING BLOCK.

## tab-vertical-item — `11314:454`

BUILDING BLOCK · va in uno SLOT, non composto in pagina.

[kit] .vertical-nav-tabs » li (core.css 10562-10650; markup pills-light-infotabs.html).
Voce dei tab verticali: pill radius 8, label 16/24 semibold blu (token enabled), zona bullet 28px a sinistra (span::before). default: trasparente, senza bullet. hover/active: sfondo #F2F8FF (color/display/surface/light); active mostra il bullet "•" 24px blu. Ritmo verticale kit: li padding 3+3 e margin-bottom 2 → gap 8 nel contenitore. Nota kit: il peso è 600 (semibold), lo stile body/medium/strong è Bold — differenza registrata nel backlog tipografia.

[pubblicazione] Nome SENZA punto iniziale perche' riempie lo SLOT di un componente pubblicato. Censimento del 02/09.
[tassonomia 02/09] Riclassificato da atom a BUILDING BLOCK.

## tab-vertical — `11314:461`

[kit] ul.vertical-nav-tabs (markup pills-light-infotabs.html): colonna di voci .atom/tab/vertical-item, gap 8 (padding li 3+3 + margin 2). Su xs il kit sostituisce i tab con una select in .select-wrapper.select-cyan (#EEF0FF, radius 4) — variante select non ancora modellata: serve il renderer per la ground truth (registrata in COPERTURA).

@ancora sel="ul.vertical-nav-tabs" css="core.css:10562-10645" markup="includes-da/object/pills-light-infotabs.html" pagina="/pages/posteit/brand.shtml"
(`.vertical-tab-content { min-height: 240px }` a :10650. La `select-cyan` di xs — `#EEF0FF`, raggio 4, padding 2/16, alta 44 — compare UNA volta sola in tutto il kit.)

## .tab-line — `2442:24159`

Il filetto grigio sotto la barra delle linguette: .default-nav-tabs-container::after — core.css:10490-10499. Spessore 0,063rem = 1,008, colore #C6C6C9, largo calc(100% - 6px) con left 3, a bottom 0.85rem = 13,6 dal fondo del contenitore.

CORREZIONE (08/08): la descrizione precedente diceva "DOCUMENTALE — NON COMPONIBILE". Era sbagliata. Figma non ha pseudo-elementi, quindi il filetto DEVE essere disegnato: e' composto da tab/tab come figlio "rule" in layoutPositioning ABSOLUTE. Lo stesso vale per l'indicatore blu della linguetta attiva, che sta dentro .atom/tab/tab-item.

@ancora sel=".default-nav-tabs-container::after" pagina="/pages/posteit/documentale.shtml" css="core.css:10490-10499"
NOME (02/09). Il segmento «.atom/» e stato tolto dal percorso.

## header — `2889:15493`

[kit] Testata del sito, una famiglia per tutti gli ambiti.

ASSI — area: public (navbar-content-default.html) · my (navbar-content-default-logged.html, area loggata) · vol (navbar-content-app-flusso.html e navbar-content-app.html, flussi e registrazione). logged-user cambia le azioni della fedbar e accende il bollino utente. sticky-cta e' la barra che entra dopo header+500px di scroll nelle pagine scheda e landing (header-content-extra.html, utilita.js:916-931).

show-top-bar=false toglie la fedbar e copre l'ambito LANDING (navbar-content-landing.html: nel kit la fedbar e' nel markup ma su div.content.hide, quindi rende ad altezza 0). L'ambito INIZIATIVE non esiste come cosa distinta: navbar-content-iniziative.html e' byte-identico a landing e nessuna pagina lo include.

RESPONSIVE — il set NON ha modo esplicito, quindi da solo rende al default della collection, che e' xs. Per vedere gli altri breakpoint usare le quattro colonne «anteprima — xs/sm/md/lg» in questa sezione. Misure kit: navbar 52 a xs e 64 da sm; fedbar 44; logo 150 a xs e 194 da sm; container 375 (fluido) / 744 / 964 / 1164.

DIFFERENZE NOTE DAL KIT, ancora aperte: negli ambiti my e vol a xs il logo sta a 12 invece di 18 (nel kit .navbar-brand ha margin 0 12px e il wrap -6); a xs il kit espande il bottone della CTA (btn-xs-expand) mentre qui resta a contenuto; l'ambito landing avrebbe l'icona Menu a 32 invece di 24. Dettaglio in HEADER-AMBITI.md.

NOMI DEI LAYER (04/09). Override dichiarato sul bottone chiudi: padding 6/6 e non 6/10, perche' nel kit e' un a e le regole Bootstrap .nav li a scavalcano .navbar-object:not(:has(.icon-round)). Difetto del kit registrato in CENSIMENTO.md.

[10/09 · uso] La miniatura del set rende a xs. Da md la variante area=vol rende come navbar-flow: marchio CENTRATO e label «Assistenza» e «Chiudi» visibili (misurato a 1200: brand x503 w194, label 93×32 e 58×32). Le label sono governate dal modo Responsive.

## header-cart-bar — `11465:333`

[kit] Barra carrello del flusso dispositivo — include navbar-content-carrello.html, riga sotto la navbar (pages/posteit-area/form-generic/vol-01.shtml:34). Nel kit e' avvolta in div.content.hide#content-cart e nessun JS toglie quella classe: e' uno stato che esiste ma non e' raggiungibile navigando. Misure dal DOM il 31/07 (classe hide rimossa nel browser): pannello .cartbar-cart largo quanto il container meno 24 (1140 a lg, 720 a sm, 351 a xs), fondo #0047BB, raggio 0/0/10/10, padding-x 14; .panel-heading padding-y 6; a.accordion-toggle padding 4/24/4/0, testo 16/20 regular + «strong» 700 bianco; il «+» e' un ::after absolute (top 6, right 0, font-size 30) che diventa «-» a 40 quando l'accordion e' aperto. Accordion Bootstrap 3 nativo, chiuso di default. Altezza chiusa 41 a sm+ e 61 a xs; aperta 97. Lo stato aperto non e' ancora modellato: v. HEADER-AMBITI.md §4.

## navbar-object — `9223:641`

[kit] .navbar-object — core.css:8523 (corpo 16 Semi Bold, padding 6), :8533 (padding 6/10 a chi NON ha .icon-round), :8537 (margin 4/0 sull'icona non tonda), :8541 (label line-height 32), :8546 (margin-left 8 dello span interno), :8556 (underline di hover). Markup: includes-da/header/navbar-content-*.html; 49 pagine su 50. NON e' un .btn: comporlo con button/text/* porta lo stile sbagliato dell'etichetta.

ASSE «icona» (02/09) — nel kit il padding della RADICE dipende da che cosa c'e' dentro, perche' :8533 e' scopata a :not(:has(.icon-round)). Tre forme, tre ancore:
· icona=plain — nessuna classe tonda. Radice 6/10, icona 24 con margin 4/0 (:8537) → scatola 44×44. La portano assistenza, bacheca e chiudi delle barre app/slim/loggata.
· icona=round — .icon.icon-round.icon-round-yellow (:7811, :7850). Radice 6/6, cerchio 32 giallo con padding 4 → 44×44 senza etichetta. La porta la lente della testata pubblica.
· icona=round-menu — come round piu' .icon-round-xs-trasparent (:12734) e #content-navbar .navbar .nav > li .navbar-object-mainmenu span.icon (:12721, dentro max-width:767): a xs il cerchio e' trasparente e largo 24, da sm torna giallo e 32. Portato da due variabili per modo — component/header/menu-icon/bg e component/header/menu-icon/padding-x — quindi UNA variante copre tutte e quattro le bande: 36×44 a xs, 95,48×44 da sm con l'etichetta accesa.

MISURE DEL KIT (DOM, home e form-01 a 414·768·1024·1334, 02/09): menu 36×44 a xs e 95,48×44 da sm; lente 47,98×47; assistenza slim 44×44 a xs·sm e 137,38×44 da md; assistenza loggata 44×44 fino a md e 137,38×44 a lg; bacheca 44×44 sempre.

⚠ DIFETTO DEL KIT, NON MODELLATO: la stessa classe rende DIVERSA su «a» e su «button». Su «a» vincono le regole Bootstrap .nav > li > a (display:block) e #content-navbar .navbar-nav > li > a:not(.btn-link) (line-height:35px, core.css:8508), quindi la scatola esce 47 alta invece di 44. Su «button», che e' flex, non succede. v. CENSIMENTO.md.

La label si accende per banda con i booleani che l'header ha gia': component/header/main/show-label-menu (da sm), .../slim/show-label-help e .../slim/show-label-close (da md), component/header/show-assistenza-label (da lg), .../slim/show-label-notify (mai).

STATI, misurati dal DOM su cerca@1334 con tools/gate/sonda_stati.mjs:
- enabled  16/32 Semi Bold, nessuna decorazione
- hover    compare una barra 2px #1A1C1E sotto l'etichetta: e' `span:nth-child(2)::after` con `bottom:2`, `right:0`, `width: calc(100% - 8px)` (core.css:8556). In Figma e' un frame ABSOLUTE con vincolo STRETCH orizzontale.
- :focus   NESSUNA differenza propria: solo l'anello globale 3px #E47701.
- :active  NESSUNA differenza. La variante `State=pressed` che stava qui era IDENTICA a `enabled` ed e' stata ritirata.

⚠ Corretti nello stesso giro: l'etichetta indossava `component/button/label/md` (16/46) invece di `component/header/slim/label` (16/32), e mancava il padding 6/10. La scatola passa da 46 a 44.

## .top-menu-item — `2904:6468`

CONTRATTO DI INTEGRAZIONE — attributi per-istanza non modellabili in Figma.
Questa voce apre un pannello, e il legame col pannello vive in attributi che cambiano a ogni istanza e non possono essere property: `aria-controls`, `data-menu-pnl` e l'`id` del pannello che regge `aria-labelledby`. Senza quegli attributi il bottone non apre nulla.
Da decidere invece in Figma: manca una property per dire se la voce è un «a href» che naviga o un «button» che apre. Oggi `has-dropdown` fa da proxy implicito.

@ancora sel="#content-fedbar .pi-targetarea" css="core.css:8283-8310" markup="includes-da/header/header-content-fedbar.html"
(La resa: a riposo `#1A1C1E`; su hover e focus PROMUOVE a `#0047BB` — e' il contrario della regola generale del kit, quindi il token e' `label/enabled`, non `label/hover`. La sottolineatura della voce corrente e' l'`::after` di `.active`, non uno stato d'interazione. La voce attiva NON fa hover.)

NOME (02/09). Il segmento «.atom/» e stato tolto dal percorso.

## .user — `3018:16861`

CONTRATTO DI INTEGRAZIONE — attributi per-istanza non modellabili in Figma.
Gli attributi che legano l'oggetto utente al suo pannello (`aria-controls`, `data-menu-pnl`, `id`) vanno scritti da chi integra.
Nota di modellazione: la property `position` sta qui, ma nel kit la classe che la esprime vive sul `.navbar-wrap`, cioè sul componente header. Finché resta sull'atomo non può produrre l'effetto che descrive.

19/08 — l'iniziale nel bollino e' `P`, non `A`: il kit la scrive a mano in due include (`header-content-fedbar-logged.html:81` e `navbar-content-default-logged.html:61`) perche' l'utente di prova e' «Pierferdinando». E' contenuto, non un valore di sistema.

NOME (02/09). Il segmento «.atom/» e stato tolto dal percorso.

## .top-menu-action — `13279:1441`

Azione della fedbar: .fedbar-object (core.css:8249-8258 base, 8334-8336 login).
Icona 24 + etichetta 16/32 semibold #1A1C1E, gap 8 (nel kit e' il margin-left dello span dentro .obj-label, core.css:8330-8332). Altezza 38 DICHIARATA dal kit, non derivata.
L'icona sta a 6px dal bordo alto, non a 7: e' il margin-top: -2px di .icon (core.css:8278-8281) che sposta di 1 la centratura flex — reso con un padding-bottom 2 sul wrap dell'icona.

type=azione  padding 10      «Assistenza», etichetta visibile SOLO a lg (sr-xs-only sr-sm-only sr-md-only)
type=login   padding 6 / 10  «Area personale», etichetta visibile da sm (solo sr-xs-only)

Il terzo caso di padding del kit — :has(.icon-circle-progress) → 6px 8px, core.css:8338-8340 — e' il bollino dell'utente loggato, che ha gia' il suo atomo: va avvolto in un contenitore con quel padding, non modellato qui.

La visibilita' dell'etichetta cambia col breakpoint e in modo DIVERSO fra le due varianti, quindi non basta una variabile per modo: ne servono due, legate alla property label.

Larghezze rese contro il kit a 1334: azione 138 contro 137,38; login 170 contro 169,16.

@ancora sel=".fedbar-object" pagina="/pages/posteit/banner.shtml"
NOME (02/09). Il segmento «.atom/» e stato tolto dal percorso.

## .menu-navigazione-item — `14808:117170`

[kit] Voce del menu di navigazione siti — `#siti-navigazione.menu-navigazione .menu-section ul li` (core.css 12361-12440; SPEC-NAVIGATION.md § 2).

Misurata dal DOM su `home` a 414 e 1334 con il drawer APERTO (`--js` di sonda_dom.mjs toglie `side-offcanvas-close`: nel markup nasce chiuso su tutte e 50 le pagine, quindi nessuna misura statica la vede). Voce 40 = padding `8 0 8 28` + testo 16/24 semibold #0047BB; margine 2 sopra e sotto, che collassa fra fratelli → gap 2 nella lista; raggio 8; `state=active` = fondo `#F2F8FF` (color/ice-blue/97). La `ul` porta `margin-top: 8`. I 28 di rientro sono la zona del marker (bullet «•» a left 2).

NON riusa `drilldown-item`: quella modella `.drilldown-menu-content ... li` (core.css 12273-12342), un'altra ancora — stesse metriche non fanno una famiglia sola.

NOME (02/09). Il segmento «.atom/» e stato tolto dal percorso.

## drilldown-menu — `14812:1547`

Menu drilldown responsive. Layers accetta da una a tre istanze drilldown/layer. state=root documenta il primo livello; state=detail riproduce il percorso Conti e invio denaro → Operazioni del kit.

[kit] .drilldown-menu-content (core.css:12145-12300) — il menu a scomparsa a tutto schermo. Markup: includes-da/navigation/drilldown-menu.html, incluso da navbar-content-default.html. ⚠ 37 pagine hanno un bottone «aria-controls=drilldown-menu» e l'elemento esiste su UNA sola (CENSIMENTO.md).

## drilldown-layer — `18118:2971`

Colonna del menu drilldown. content=custom espone Items; root, category e detail forniscono le strutture canoniche del kit, sempre modificabili tramite lo slot Items.

[kit] .drilldown-menu-content #layer-01|02|03 (core.css:12145-12175) — i livelli del drilldown: uno affiancato a xs·sm, TRE da md. La differenza e' di struttura, non un valore per modo.

## drilldown-item — `11316:81026`

BUILDING BLOCK · va in uno SLOT, non composto in pagina.

[kit] .drilldown-menu-content .drilldown-section-obj ul li (core.css 12273-12342; SPEC-NAVIGATION.md § 1.7).
Voce del drilldown: 16/24 semibold blu (body/medium/semibold), padding 8/24, larghezza colonna lg 364. chevron=yes = «button» che apre il livello (008a-navigate-next, glifo 24, a destra); su hover/active diventa freccia 001b-arrow-forward e il testo va in underline (hover anche #4270E4). chevron=no = «a» foglia (layer-03). Sfondo hover/active #F2F8FF. Nel kit l'icona si sposta da right 20 a right 24 su hover (riprodotto con padding).

[pubblicazione] Nome SENZA punto iniziale perche' riempie lo SLOT di un componente pubblicato. Censimento del 02/09.

## drilldown-separator — `11317:460`

BUILDING BLOCK · va in uno SLOT, non composto in pagina.

[kit] .drilldown-section-separator (core.css 12200-12223): linea 1px #ccc larga calc(100%-48), testo 14/20 centrato su fondo bianco, padding orizzontale 12.

[pubblicazione] Nome SENZA punto iniziale: come drilldown-item, e' un contenuto dello slot Items di drilldown/layer. Oggi ha 0 istanze, ma un consumatore che compone un drilldown deve poterlo inserire.

SENZA AUTO-LAYOUT DI PROPOSITO (censito il 12/09) MA QUI LA SCELTA E DA RIVEDERE: la linea, il fondo e l etichetta sono tutti e tre MIN/MIN in un frame 364x24. Oggi ha ZERO istanze, quindi non rende male da nessuna parte; ma un consumatore che lo allarga vedrebbe la linea restare a 316 e l etichetta fuori centro. Voce aperta in RESIDUI 88-b.

MECCANISMO (17/09). Il frame non ha auto-layout di proposito: l etichetta sta SOPRA la linea, e un auto-layout non sa esprimere due figli sovrapposti. A muoverli sono i constraints: la linea e STRETCH in orizzontale (24 di rientro per parte, cioe width: calc(100% - 3rem) a left: 1.5rem) e MIN in verticale (top 12); bg text e Label sono CENTER, cioe il text-align: center del contenitore. La larghezza 364 e quella dei fratelli nello stesso slot Items (drilldown-item 364x40).

## navigation-lever-strip — `18103:7446`

Striscia orizzontale di leve di navigazione: il wrapper .scroll-content-x, la «ul».list-inline-basic e, nello slot Items, le voci navigation-lever-item.

[kit] .scroll-content-x › ul (core.css:632-641): overflow-x auto, overflow-y hidden, display flex, flex-wrap nowrap; le «li» hanno margin-bottom 4. .list-inline-basic (core.css:10781-10801): padding 8/0, margin-top 8, «li» inline-block con margin 0 4, quindi il passo fra due voci e' 8. .link-lever (core.css:5913-5940): bordo 1px, padding 0,125/20, 14/29,008 peso 600, raggio 30; a riposo bianco con bordo e testo #0047BB, hover #4270E4, .active #0047BB con testo bianco.
Markup: brand.shtml 228-247, hub-indice.shtml 97-107, bacheca.shtml 92-111, conti.shtml e carte.shtml, piu' pills-light-genericform-otherelements.html. ⚠ La descrizione precedente indicava includes-da/navigation/drilldown-menu.html: quel file NON contiene nessun .link-lever — ancora falsa, corretta il 04/09.

MISURE dal DOM, cinque consumatori per quattro larghezze: voce alta 31,27 (0,125 + 29,008 + 0,125 + 1+1 di bordo); striscia alta 51,27 = 8 di padding-top della «ul» + 31,27 + 4 di margin-bottom della «li» + 8 di padding-bottom. Il margin-top 8 della «ul» resta FUORI dal wrapper.

⚠ NESSUN ASSE DI ALLINEAMENTO, e lo dice la misura: su venti rilievi la «ul» ha sempre justify-content NORMAL e la prima voce sta al bordo sinistro del wrapper — anche dove il markup porta .mode-center. Quella classe NON HA NESSUNA REGOLA CSS su questo elemento: e' l'aggancio di uno script (start-script.js 77-84 › scrollTabsCentered, utilita.js 950) che SCORRE la «ul» finche' la voce .active non e' al centro, e morde solo dove la striscia sborda.
Per questo l'asse alignment=center|start e' stato ritirato il 04/09. Al suo posto c'e' la BOOLEAN NON VISIVA mode-center (default false), che emette la classe e non cambia un pixel: la leggono solo i template Code Connect. ⚠ Non e' orfana per disattenzione: nessun nodo puo' referenziarla, ed e' la stessa forma di Is Link.

Il modello e' invece la FINESTRA: lo slot Items e' FILL e RITAGLIA, cioe' l'overflow-x auto della «ul». A 720 le cinque voci di default (614) ci stanno; a 390 sbordano e vengono tagliate, che e' esattamente cio' che il kit rende a scrollLeft 0.

⚠ RESIDUO DICHIARATO: lo SCORRIMENTO non e' congelato. Su brand a 414 il JS porta scrollLeft a 150 dopo circa un secondo, e le voci escono a -138 / -50,03 / 128,98 / 270,52 / 404,66. Il valore dipende da quale voce e' .active e dalla larghezza del wrapper; e in Figma non e' scrivibile per istanza.

Consumatori: solo brand, quattro bande. Nel kit la striscia sta anche su hub-indice, bacheca, conti e carte, modellate componendo la «ul» in pagina.

[10/09 · carrier] «mode-center» la legge solo Code Connect e Figma NON pubblica un componente con property senza nodo: il frame «mode-center · carrier per Code Connect» — 0×0, assoluto, senza fill, bloccato — esiste solo per portarla.

## navigation-lever-item — `18130:2973`

Voce semantica della navigation/lever-strip. Rende il «li»; l'istanza link/lever esposta governa etichetta, stato e icona.

[kit] .link-lever (core.css:5913; .icon :5929; hover/.active :5935) — la singola leva. ⚠ La sua prima ancora storica era «.btn-filter», che e' CSS morto: il selettore di conto di conti.shtml e' «a.link-lever».

## offcanvas — `11315:454`

Drawer laterale — `.side-offcanvas` (`includes-da/navigation/`): assistenza (54 pagine), sites (31), profilo (14), bacheca (8), più il `drilldown-menu`, che NON è un `.side-offcanvas` e sta a parte.

UNA VARIANTE SOLA, non quattro. Le quattro forme del kit differiscono per PRESENZA e per CONTENUTO, mai per una domanda indipendente — quindi il carrier è il booleano e lo slot, non l'asse (28/08).
  `show-intro` → il blocco fisso di profilo (nome, livello, illustrazione, banda pattern), che nel kit sta FUORI dal `.side-offcanvas-content-wrap`
  `show-panel-1` + SLOT `Secondary items` → il secondo livello di sites, che nel kit è `translateX(±488)` fuori schermo: qui è impilato, per documentazione
  `show-back` → il `.back-side-panel`, che il kit tiene `.hide` finché non si scende di livello
  `close-icon` / `close-disc` → la X nuda da 24 (assistenza e sites) o il disco `icon-round-white` da 32 (profilo e bacheca). Sono DUE booleani perché Figma non sa legare un nodo alla NEGAZIONE di un booleano.

Geometria dal DOM col drawer aperto: guscio 414 × 100vh a xs (100vw) e 548 da sm; padding 60/0/24/24 e 84/24/24/48; il contenuto è inset di 48 a destra (il `padding-right: 24` di `.side-offcanvas-content` più il `margin: 0 24` del wrap) → 342 / 428. La X sta a `top 20 / right 20` a xs e `top 36 / right 22` da sm, portata dal `close-wrap` con padding legato.

LA BANDA INTRO ESCE DAL PADDING DEL DRAWER, e questo decide dove sta il padding (04/09). Nel kit `.side-offcanvas-content-fixed` ha `margin: -84px -24px 24px -48px` con `padding: 84px 24px 0 48px` (core.css 12054-12063; a xs `-60px 0 0 -24px` e `60px 0 24px 24px`): il margine negativo annulla il padding del guscio, la banda dipinge da bordo a bordo e se lo riapplica per conto suo. Figma non ha margini negativi, quindi:
  il GUSCIO porta solo `padding-bottom: 24` — top, destra e sinistra sono a 0
  la BANDA e il CONTENUTO SCORREVOLE riapplicano `component/offcanvas/padding-{top,right,left}`, ognuno per sé
  il `gap` del guscio è `component/offcanvas/intro/flow-gap` = -60, cioè il `margin-bottom` della banda (0 a xs, 24 da sm) MENO il `padding-top` che il contenuto scorrevole riapplica (60, 84). È negativo per la stessa ragione per cui nel kit il margine lo è; e vale -60 a tutte le bande solo per coincidenza del kit.
  con `show-intro` spento la banda non è visibile, il guscio ha UN figlio di flusso e il gap non si applica.

Dentro la banda: `side-offcanvas-content-wrap` porta il `margin-bottom` dell'intro (`component/offcanvas/obj-gap`, 24/32) e `side-offcanvas-obj-intro` è largo `component/offcanvas/intro/width` — nel kit è una `col-xs-9` dentro una `.row` annidata, cioè 0,75 × (wrap + 24) - 24, che Figma non sa esprimere. Le quattro righe sono le quattro del markup: occhiello `.fs-small` 14/20 in una line box da 24, `h2.title-large` 28/42 col `mb-2 mb-sm-3`, e i due `span.block` 16/24, il secondo in grassetto perché nel kit è dentro uno `strong`.

Gli strati assoluti della banda: l'illustrazione `bg-sidebar-profilo` (asset del kit, non della library illustrazioni — è un `background-image`, e sta nella page Asset) in un contenitore steso a tutta la banda che la ancora in basso a destra con `padding-bottom: 12`, perché una larghezza legata a variabile cresce verso destra e scavalcherebbe un vincolo MAX; e l'onda `bg-pattern-content-01-white`, che è il `::after` largo `100% + 48 + 24` a `left: -48`, cioè una finestra da 28 sul bordo superiore di un pattern 3300 × 100 centrato.

Il LATO non è del componente: `sites` è `left-side-offcanvas` e lo decide chi lo posa. Il velo dietro è `scrim tipo=offcanvas`.

@ancora sel="aside.side-offcanvas" css="core.css:11993-12080" markup="includes-da/navigation/right-side-offcanvas.html" stato="drawer aperto"
(Lo stato non esiste al primo paint: si misura togliendo `side-offcanvas-close`. Transizione `0.4s ease-out`, `core.css:12011`.)

Gli slot Primary items e Secondary items sono carrier interni ai pannelli esistenti. Nuove composizioni usano offcanvas/item; offcanvas/panel modella pannelli riusabili esterni al legacy shell.

NOME (02/09). Nell albero di questo file «default» e RISERVATO all ancora. Prima questo set si chiamava «offcanvas/default», dove «default» diceva «la variante senza modificatori».

## offcanvas-assistenza-content — `17323:1630`

BUILDING BLOCK · va in uno SLOT, non composto in pagina.

Contenuto del drawer Assistenza — `includes-da/navigation/right-side-offcanvas.html`, incluso da 54 pagine. Va nello SLOT `Contenuto` di `offcanvas/default header=default`.

FLUIDO: si mette a FILL e prende 342 (xs) o 428 (sm+) dallo slot, che è la larghezza di `.side-offcanvas-content-wrap` nel kit. Il gap e il padding inferiore sono legati a `component/offcanvas/obj-gap` (24 xs / 32 sm+).

Altezze del kit, misurate dal DOM col drawer aperto (xs / sm+):
  h2.title-large 42 · pillola accordion 314/266 · pillola lista 134/134 · card 182/150 · 182/150 · 230/174
  totale del wrap 1228 / 1108

⚠ Le tre card wizard hanno un asse `breakpoint` che MORDE (colonna immagine 128,5 contro 126,67, e il `margin-bottom` del `.btn-container` che a xs vale 8 e da sm 0): nelle istanze da sm in su vanno portate a `breakpoint=sm`.
Le due pillole restano a `tone=basic, breakpoint=xs` a ogni banda: `.main-pills-basic` azzera il padding del wrap a TUTTE le bande e tiene il raggio 8, quindi per questo tono l'asse è inerte — e cambiarlo svuoterebbe lo slot.

@ancora markup="includes-da/navigation/right-side-offcanvas.html" pagina="/pages/posteit/home.shtml" stato="drawer aperto"

## offcanvas-sites-panel-0 — `17343:115630`

BUILDING BLOCK · va in uno SLOT, non composto in pagina.

Contenuto del pannello 0 del drawer «I nostri siti» — `includes-da/navigation/left-side-offcanvas-sites.html`, incluso da 31 pagine.

Cinque voci `li` alte 40 con `margin: 2 0` che collassano: 5×40 + 4×2 = 208. Col titolo (42) e il gap 24/32 il wrap fa 298 / 314, il kit alla cifra.

@ancora markup="includes-da/navigation/left-side-offcanvas-sites.html" pagina="/pages/posteit/home.shtml" stato="drawer aperto"

## offcanvas-bacheca-content — `17337:2631`

BUILDING BLOCK · va in uno SLOT, non composto in pagina.

Contenuto del drawer Bacheca — `includes-da/navigation/right-side-offcanvas-bacheca.html`, incluso da 8 pagine.

FLUIDO: prende 342 (xs) o 428 (sm+) dallo slot. Misure del kit dal DOM col drawer aperto:
  riga titolo 118 (xs, impilata: h2 42 + mb 8, btn-container 52 + mb 16) / 68 (sm+, affiancate: h2 42 + mb 24)
  toolbar 50 = riga 34 + mb 16 ; tile 208 + 209 = 417 (xs) e 224 + 225 = 449 (sm+)
  totale del wrap 609 / 599

Il tile è `tile/default layout=fluid`, la cui `Content` porta già il padding per modo (8/16 a xs, 16/24 da sm). Dentro `Fields` una riga sola con la colonna a FILL e l'addon in ABSOLUTE: a xs il kit mette `.tile-col-addon` fuori flusso (`core.css:6719`), e la colonna prende 292 = 308 − 16 di `margin-right`.

⚠ Il PRIMO tile è 1px più basso: porta `bordeer-sm-bottom-not`, classe SCRITTA MALE nel kit, quindi vale solo la `border-xs-bottom-not` — reso 208/224 contro 209/225 del secondo. È un difetto del kit, riprodotto con `strokeBottomWeight = 0`.
⚠ Da md il kit centra l'addon (`align-content-md-center`); qui resta in alto. Residuo dichiarato.

[06/09] MORSETTO DOCUMENTATO — `minWidth: 190` sulle due celle `col-xs-12 col-sm-6` della riga h2+CTA. Non e' una misura: e' la SOGLIA DI WRAP. Il contenuto del drawer e' 342 a xs e 476 da sm, quindi vale qualunque m con 171 < m ≤ 238. NON si lega a `tech/grid/wrap/*`: quei token misurano la griglia di PAGINA, e il drawer ha larghezze proprie.

## offcanvas-profilo-content — `17341:2698`

BUILDING BLOCK · va in uno SLOT, non composto in pagina.

Contenuto strutturato del drawer profilo. I dati personali sono TEXT properties; le tre azioni restano istanze link/default esposte.

[kit] Il contenuto del pannello «profilo»: markup includes-da/navigation/right-side-offcanvas-profilo.html, incluso da 14 pagine. Stessa struttura degli altri tre pannelli (side-offcanvas-obj), contenuto diverso.

## .social-icons — `2993:2104`

[kit] `ul.social-bar » li » span.icon.icon-round.icon-round-blue » a » svg` — core.css 11529-11572 e 7811-7886.

⚠ LO STESSO MARKUP SERVE DUE BARRE DIVERSE, e il nome ne dice una sola. Misurato sul kit:
  FOOTER  (includes-da/footer/footer-content-main.html): facebook, instagram, twitter, youtube, linkedin. Titolo «Visita il nostro canale X», href al profilo, sr-only col nome del canale.
  CONDIVIDI (includes-da/object/pills-light-content-social.html): facebook, twitter, linkedin, mail. Titolo «Condividi via X», href allo sharer — e per mail un `mailto:` col corpo precompilato — sr-only «via X».
Le due liste non coincidono in nessuna direzione. Ed e' per questo che `mail` porta un id di un'altra serie dello sprite (`083a-mail-m`, `-m` e non `-c`).

LA RESA E' IDENTICA — stesso cerchio blu, stesso glifo, stesse misure — quindi la differenza NON e' un asse variante ma una property non visiva: `Condividi` (BOOLEAN, default false = footer), letta dal template Code Connect per emettere titolo, href e testo sr-only giusti. Stessa forma di `Is Link` sui bottoni.

Aggiunta il 15/08. Le 940 istanze esistenti restano al default `false`, cioe' footer.

NOME (02/09). Il segmento «.atom/» e stato tolto dal percorso.

## social-bar — `11303:80965`

[kit] ul.social-bar + .icon.icon-round.icon-round-blue (core.css 11529-11572, 7811-7886; markup pills-light-content-social.html).
Barra di condivisione: testo + icone social in cerchio blu #0047BB da 32px (2rem, padding 0.25rem, glifo 24 bianco), interspazio 6 (li padding 0 3px), padding verticale 10. Le icone sono istanze di .atoms/social-icons ridimensionate da 36 a 32; la variante mail è stata aggiunta per questo uso (sprite kit: 503a-facebook-c, 505a-twitter-c, 507a-linkedin-c, 083a-mail-m). Il contenitore kit .social-bar-container-left/-right governa solo l'allineamento (float), non modellato. Varianti colore kit del cerchio non usate qui: yellow #FFF47E, cyan #F2F8FF, white.

## footer — `2930:20443`

[kit] footer#footer - core.css:12564 (.content-footer), :12568 (extra, bg #F2F8FF), :12572 (main e info, bg #EEDC00).

TRE COMPOSIZIONI, censite sulle 50 pagine di esempio: 32 info+extra, 19 main+extra, 3 solo extra (login, banner, milano-cortina). footer-content-extra.html c e SEMPRE.
  - area=pubblica → footer-content-info.html + footer-content-extra.html
  - area=privata-dispositive-VOL-preventivatori → footer-content-main.html + footer-content-extra.html
  - mostra-fascia-superiore=false → la sola footer-content-extra.html (login.shtml, banner.shtml)

BOOLEAN mostra-fascia-superiore (default true) governa la visibilita della prima banda. E un booleano e non un terzo valore di area perche la domanda e ortogonale: login sta nell ambito VOL e banner in quello pubblico, e rendono lo stesso piede minimo.

MISURE DAL DOM (Playwright, immagini lazy portate in viewport - senza quello crescere-sostenibili.png non carica e il piede misura 25px in meno). home.shtml, myposte/index.shtml, login.shtml a 414/767/768/991/1024/1033/1334:
  footer intero  info+extra 541 | 443 | 597 | 597   main+extra 265 | 177 | 177 | 177   solo extra 161 | 97 | 97 | 97
  fascia info    380 | 346 | 500 | 500  riga my-4 my-md-3 = 24/24 a xs-sm, 16/16 a md-lg → component/footer/info/padding-y
  fascia main    104 |  80 |  80 |  80  riga my-3 my-sm-4 → component/footer/main/padding-y
  fascia extra   161 |  97 |  97 |  97  riga my-4 = 24/24 ovunque
BANDE VERE: main ed extra hanno un solo scatto, a 768 (xs | sm-md-lg). info ne ha due (xs | sm | md-lg).

MODELLO DELLA FASCIA INFO (rifatta l 08/08, delta 0 alle tre bande):
  xs  Row 24/24 → col-md-2 (wrap-logo 16 centrato + social-bar 208x58, pt-3=16 sopra e 10 sotto) = 74, mb-3 16; col-md-10 = panel-group 222 + 20 di margine = 242. Totale 332 → fascia 380.
  sm  col-md-2 orizzontale: wrap-logo 128x32 (my-sm-2 8/8) + me-sm-5 32 + social-bar 208x32 = 32, mb-sm-4 24; col-md-10 242. Totale 298 → fascia 346.
  md  Container 964 → col-md-2 136,67 (16 + wrap-logo 20 con pt-md-1 4 + 16 + social-bar VERTICALE 5x38 = 190) = 242; col-md-10 779,33 = mt-2 8 + riga 460, tre col-sm-4 da 243,67 alte 424 / 460 / 448. Totale 468 → fascia 500.
  NB: 243,67 e la colonna AL NETTO del gutter; il box Bootstrap 267,77 a 1024 e la stessa colonna misurata con i 24 di gutter.
  Voce di colonna: padding 6/6 + riga 24 → 36 a una riga, 60 a due. La line-height 24 e quella del «li» (16/24), non i 22 dichiarati dall «a»: e la line-box che rende. Stili heading/title-h6 e column-link.
  Accordion mobile: 5 voci (Lorem ipsum, Area personale, Assistenza, Altri siti, L azienda) che sono un ELENCO DIVERSO dalle 6 intestazioni di md. Pannello 42 il primo, 45 gli altri: .panel-group-accordion .panel + .panel aggiunge padding-top 0,063rem e padding-bottom 0,125rem (core.css:10664-10668). Bordo 1px trasparente su tre lati + 1px #5D5E61 sotto (core.css:12601). Toggle 16/20, padding 4/0 e padding-left 24.
  DIVERGENZA DICHIARATA: il marker e il glifo + di un ::after (Inter Light 30/12, top 6 left 0, core.css:10691-10707), cioe un carattere; qui e reso con l icona remota dettaglio/019a-plus-m in layoutPositioning ABSOLUTE a (0,0) dentro il toggle.

APERTO, DICHIARATO:
  1. la variante breakpoint=md e pinnata a Responsive=md ma copre md e lg: in una pagina a 1334 risolve il container a 964 invece di 1164. Si chiude rinominando il valore in md-lg e togliendo il pin: rinomina con 59 istanze vive.
  2. fuori dalla propria banda le varianti xs e sm si accorciano (a 1200 rendono 509 e 427 invece di 541 e 443).

@ancora sel="footer#footer" pagina="/pages/posteit/approfondimento.shtml"
⚠ IL LOGO «CRESCERE SOSTENIBILI» E' CENSURATO DI PROPOSITO — decisione dell'utente, 26/08. Il marchio e' DEPRECATO: il rettangolo grigio 152×49 nel piede NON e' un segnaposto da colmare e NON va sostituito con l'asset del kit. La scatola 152×49 e' quella che l'«img» rende alle quattro bande.
Il 26/08 e' stato ripristinato dal cancello visivo, che lo leggeva come un buco di libreria, e poi revocato: un valore deliberato che non si dichiara viene ripristinato dal primo cancello che passa.
Fatto misurato di passaggio, da segnalare al kit: i due file dell'srcset portano due claim diversi — `crescere-sostenibili.png` (1x) dice «Per un 2030 a zero emissioni», `crescere-sostenibili@2x.png` dice «Per un 2030 carbon neutral».

[marchio] Il kit rende «img src=logo-poste-italiane-medium.png» a 128x16 a tutte e quattro le bande, e il PNG ha 2px trasparenti per lato: inchiostro 124x16. ⚠ Il file @2x NON e' lo stesso disegno scalato. Il frame «logo» dentro wrap-logo E' la scatola di quell'img: 128x16. Dentro, l'istanza dell'illustrazione remota sta a 125,13x16,85 in assoluto: il suo canvas e' 148x20 con inchiostro 146,66x18,99. ⚠ Non e' un rescale uniforme (0,84547 contro 0,8425, cioe' 0,35 % di deformazione).
⚠ Il frame «logo» ha la firma dell'involucro monofiglio da sciogliere. Scioglierlo rimette l'inchiostro a 117,33x15,19 sulle varianti xs, difetto aperto dal 21/08 e chiuso il 04/09.
I padding verticali del wrap sono quelli del kit: 0 a xs, 8/8 a sm (my-sm-2), 4/0 da md (pt-md-1). Prima erano 7,57 e 3,15, cioe' quei valori meno lo 0,85 di troppo dell'istanza.

[11/09 · area=funnel] Tre varianti spostate qui da footer_milano-cortina (id invariati, istanze invariate): la sola banda extra, SENZA il marchio «Crescere sostenibili», padding 16, alta 56 a md e 88 a xs — è il footer dei funnel dispositivi. ⚠ Senza ancora nel kit: le 54 pagine includono footer-content-extra.html col marchio; il valore esiste per le tavole dei colleghi, non per una classe.

## footer_milano-cortina — `7153:133065`

[kit] footer .content-footer — core.css:12564. Classe in assets-da/custom/milano-cortina/css/milano-cortina.css:7 (NON core): .content-footer-info .partnership-area. Markup: includes-da/footer/footer-content-info-milano-cortina.html:4-5, 178-238. Variante del Footer con partnership Milano Cortina 2026: stessa struttura, colonne di link a sinistra (col-sm-6 col-md-9) e blocco logo+social+partnership a destra, invertito rispetto al Footer standard.

@ancora sel=".content.content-footer.content-footer-info" pagina="/pages/posteit/approfondimento.shtml"
(verificato il 06/08 con tools/gate/ancore.mjs: 1 reso, 1 firma, tag div.)

SPECIFICA ASSET — fonte ASSET-GRAFICI.md (lug-26; applicata il 09/08/2026).
Questa famiglia non è tra i componenti con specifica dimensionale/focus in ASSET-GRAFICI.md. Il main usa quindi un segnaposto di ruolo «marchio» senza contorno focus; il marchio reale va fornito dalla library esterna o resta un buco dichiarato.

[11/09] Le tre varianti area=privata-dispositive-VOL-preventivatori (sola banda extra senza marchio) non erano Milano Cortina: spostate nel set footer come area=funnel. Qui resta area=pubblica.

## footer-social-link — `18087:4869`

Link social del footer. La variante network seleziona il canale; il componente è ammesso nello slot Items di footer/social-bar.

[kit] ul.social-bar li a (core.css:11544) dentro «span.icon.icon-round.icon-round-blue» (:7811-7886) — il singolo canale social del piede: disco blu #0047BB da 32, glifo 24 bianco. Markup: includes-da/footer/footer-content-info.html:13-58.

## footer-accordion-item — `14246:119148`

BUILDING BLOCK · va in uno SLOT, non composto in pagina.

Voce dell'accordion del PIEDE, nei due stati. Esiste separata da `accordion-item` perche' il kit le da' regole proprie: il marker sta a SINISTRA (`left: 0` dentro `padding-left: 24`) invece che a destra, ed e' NERO (#1a1c1e) invece che blu.

@ancora sel=".panel-group-accordion .panel" file="assets-da/core/css/core.css" righe="10664-10711"

[kit] Misurato dal DOM su `cerca` a 414 e 768 — identico alle due bande, nessuna regola responsive.
· chiuso 42 (il PRIMO pannello) / 45 dal secondo (`.panel + .panel` aggiunge 1,008 di padding-top e 2 di padding-bottom, :10664); il 42 e' 40 di heading piu' il bordo superiore TRASPARENTE di Bootstrap e il `border-bottom: 1px #c6c6c9` (:10670).
· aperto 174 = 42 + 132 di `.panel-collapse`; il corpo ha `padding: 8px 0 16px` (:10708) attorno a una lista di 108 = 3 voci da 36.
· voce 36 = `padding: 6px 0` (:12581) attorno a una line box di 24 — NON 22: l'«a» e' 14/22 (:12585) ma e' inline, e la riga la detta lo strut del `li`, che e' 16/24. In Figma il padding e' 7/7, con la ragione nel nome del nodo.
· marker: `::after` con `content: "+"` a 30px chiuso e `"-"` a 40px aperto, `line-height: 12`, `top: 6`, `left: 0`, peso 300. Qui sono le due icone remote `dettaglio/019a-plus-m` e `020a-minus-m` 24x24 in posizione ASSOLUTA a (-2, +2): l'offset e' misurato campionando le colonne di inchiostro.

Il corpo dello stato aperto e' uno SLOT (`Voci`): il contenuto delle cinque colonne del piede e' EDITORIALE, quindi lo autora chi usa il componente. Il contenuto di default sono le tre voci di `cerca` (`ul.footer-column`, `core.css:12577-12591`): 3 x 36 = 108.

[pubblicazione] Nome SENZA punto iniziale perche' riempie lo SLOT di un componente pubblicato. Censimento del 02/09.

## .footer-social-bar — `18087:4936`

Gruppo dei link social del footer. Items accetta da 1 a 5 footer/social-link; layout sceglie la disposizione senza cambiare la semantica della lista.

[kit] ul.social-bar (core.css:11531-11572; varianti di allineamento -container-left :11559 e -container-right :11563) — la fila dei cinque canali nel piede. ⚠ Non e' «social-bar» di Section/Social, che modella la barra di CONDIVISIONE di un contenuto (pills-light-content-social.html): stessa classe, due ancore, due componenti.

## footer-link — `18086:4848`

[kit] footer .content-footer-info ul.footer-column li a (core.css:12577-12594) — il link di una colonna del piede: 14/22 dentro un «li» 16/24, hover a :12591. Markup: includes-da/footer/footer-content-info.html:70.

## .footer-accordion — `18174:432`

Contenitore dell'accordion mobile del footer. Il padre possiede .panel-group.panel-group-unique.panel-group-accordion e governa gli item ripetibili; lo slot Items accetta soltanto footer-accordion-item. Nel kit questa forma e' visibile a xs e sm, mentre da md torna la griglia di colonne.

[kit] .panel-group.panel-group-unique.panel-group-accordion del piede (markup includes-da/footer/footer-content-info-milano-cortina.html:58) — le colonne di link diventano un accordion sotto sm. Le regole sono quelle generali dell'accordion (core.css:9682-9765).
