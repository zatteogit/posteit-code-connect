// Page: Navigation (ID: 3417:59841) - Aggiornamento descrizioni componenti
const PAGE_ID = "3417:59841";
const ENTRIES = [
  [
    "6255:190657",
    "Breadcrumb (.breadcrumb, core.css). Misurato dal DOM di approfondimento a 992 e 1200:\nil blocco è alto 33 = 1 + 24 + 8, non 24.\n padding-bottom 8 proprietà del blocco, costante;\n +1 in alto i <li> sono inline-block su vertical-align:baseline dentro un blocco con\n line-height 24: la riga li fa partire 1px sotto il bordo alto. Misurato,\n non dedotto (li a y149 con il .breadcrumb a y148).\nLo spazio FRA il breadcrumb e l'elemento successivo NON appartiene a questo componente: nel\ncaso dell'abstract è il margin-top 24 dell'h1, e sta nel contenitore.\nA md un <li> può uscire 25,19 invece di 24 (lo span del link rende 24 anziche' 17): è la\nmetrica del testo troncato, non un valore da modellare.\n\n@ancora sel=\".breadcrumb\" css=\"core.css:8893-8955\" pagina=\"/pages/posteit/approfondimento.shtml\"\n(La descrizione sopra diceva «core.css» senza riga: le regole sono `.breadcrumb` :8893, `li` :8899, `.active span` :8905, il separatore `li + li::before` :8910, `li a` :8921 e i due trim — `-trim-a` :8934-8951 e `-trim-b` :8963.)"
  ],
  [
    "2250:10427",
    "Paginazione composta (numeri + frecce), con prima/dopo opzionali.\n\n[kit] .pagination-wrap .pagination — core.css:11461-11520 (item :11465-11507, active :11507-11511, .pagination-first/-prev/-next/-last :11520+). Nome nello showcase: «Paginazione» (includes-da/object/pills-light-genericform-otherelements.html:288), inclusa da pages/ui-elements-form.shtml. Markup in produzione: pages/posteit-area/private/myposte/bacheca.shtml:415-430 (con prima/precedente/numeri/successiva/ultima).\n\nFONTE 8 (Code Connect, code-connect/navigation/pagination.figma.ts): CONFERMA con fonte di produzione precisa — pages/posteit-area/private/myposte/bpol/conti.shtml righe 1135-1170 (oltre a bacheca.shtml già citato). <div class=\"pagination-wrap\"><nav aria-label><ul class=\"pagination\">. Confidenza: certa.\n\n@ancora sel=\"ul.pagination\" pagina=\"/pages/posteit-area/private/myposte/bacheca.shtml\"\n(era `.pagination-wrap`, cioè l'involucro coi suoi margini: il confronto dava 32 contro 48,84 e una tipografia che non è quella dei numeri. `ul.pagination` è la paginazione. Verificata con --discrimina: 1 reso, 1 firma, tag ul.)"
  ],
  [
    "2442:24159",
    "Il filetto grigio sotto la barra delle linguette: .default-nav-tabs-container::after — core.css:10490-10499. Spessore 0,063rem = 1,008, colore #C6C6C9, largo calc(100% - 6px) con left 3, a bottom 0.85rem = 13,6 dal fondo del contenitore.\n\nCORREZIONE (08/08): la descrizione precedente diceva \"DOCUMENTALE — NON COMPONIBILE\". Era sbagliata. Figma non ha pseudo-elementi, quindi il filetto DEVE essere disegnato: è composto da tab/tab come figlio \"rule\" in layoutPositioning ABSOLUTE. Lo stesso vale per l'indicatore blu della linguetta attiva, che sta dentro .atom/tab/tab-item. Quello che la vecchia nota voleva dire — non metterlo a mano una seconda volta accanto a una barra che già ce l'ha — resta vero.\n\n@ancora sel=\".default-nav-tabs-container::after\" pagina=\"/pages/posteit/documentale.shtml\" css=\"core.css:10490-10499\""
  ],
  [
    "11314:461",
    "[kit] ul.vertical-nav-tabs (markup pills-light-infotabs.html): colonna di voci .atom/tab/vertical-item, gap 8 (padding li 3+3 + margin 2). Su xs il kit sostituisce i tab con una select in .select-wrapper.select-cyan (#EEF0FF, radius 4) — variante select non ancora modellata: serve il renderer per la ground truth (registrata in COPERTURA).\n\n@ancora sel=\"ul.vertical-nav-tabs\" css=\"core.css:10562-10645\" markup=\"includes-da/object/pills-light-infotabs.html\" pagina=\"/pages/posteit/brand.shtml\"\n(`.vertical-tab-content { min-height: 240px }` a :10650. La `select-cyan` di xs — `#EEF0FF`, raggio 4, padding 2/16, alta 44 — compare UNA volta sola in tutto il kit, nello stesso include.)"
  ],
  [
    "11462:312",
    "[kit] Barra carrello del flusso dispositivo — include navbar-content-carrello.html, riga sotto la navbar (pages/posteit-area/form-generic/vol-01.shtml:34). Nel kit è avvolta in div.content.hide#content-cart e nessun JS toglie quella classe: è uno stato che esiste ma non è raggiungibile navigando. Misure dal DOM (classe hide rimossa nel browser, come si simula lo scroll per gli stati sticky): pannello .cartbar-cart largo quanto il container meno 24 (1140 a lg, 720 a sm, 351 a xs), fondo #0047BB, raggio 0/0/10/10, padding-x 14; .panel-heading padding-y 6; a.accordion-toggle padding 4/24/4/0, testo 16/20 regular + <strong> 700 bianco; il «+» è un ::after absolute (top 6, right 0, font-size 30) che diventa «-» a 40 quando l'accordion è aperto. Accordion Bootstrap 3 nativo, chiuso di default. Altezza chiusa 41 a sm+ e 61 a xs (a xs il titolo va a capo); aperta 97. Lo stato aperto non è ancora modellato: v. HEADER-AMBITI.md §4 per le misure."
  ],
  [
    "11465:311",
    "[kit] Barra carrello del flusso dispositivo — include navbar-content-carrello.html, riga sotto la navbar (pages/posteit-area/form-generic/vol-01.shtml:34). Nel kit è avvolta in div.content.hide#content-cart e nessun JS toglie quella classe: è uno stato che esiste ma non è raggiungibile navigando. Misure dal DOM (classe hide rimossa nel browser, come si simula lo scroll per gli stati sticky): pannello .cartbar-cart largo quanto il container meno 24 (1140 a lg, 720 a sm, 351 a xs), fondo #0047BB, raggio 0/0/10/10, padding-x 14; .panel-heading padding-y 6; a.accordion-toggle padding 4/24/4/0, testo 16/20 regular + <strong> 700 bianco; il «+» è un ::after absolute (top 6, right 0, font-size 30) che diventa «-» a 40 quando l'accordion è aperto. Accordion Bootstrap 3 nativo, chiuso di default. Altezza chiusa 41 a sm+ e 61 a xs (a xs il titolo va a capo); aperta 97. Lo stato aperto non è ancora modellato: v. HEADER-AMBITI.md §4 per le misure."
  ],
  [
    "11315:454",
    "Drawer laterale — `.side-offcanvas` (`includes-da/navigation/`): **assistenza** (54 pagine), **sites** (31), **profilo** (14), **bacheca** (8), più il `drilldown-menu`, che NON è un `.side-offcanvas` e sta a parte.\n\nUNA VARIANTE SOLA, non quattro. Le quattro forme del kit differiscono per PRESENZA e per CONTENUTO, mai per una domanda indipendente — quindi il carrier è il booleano e lo slot, non l'asse (28/08).\n `mostra-intro` → il blocco fisso di profilo (nome, livello, illustrazione, banda pattern), che nel kit sta FUORI dal `.side-offcanvas-content-wrap`\n `mostra-pannello-1` + SLOT `Pannello 1` → il secondo livello di sites, che nel kit è `translateX(±488)` fuori schermo: qui è impilato, per documentazione\n `mostra-back` → il `.back-side-panel`, che il kit tiene `.hide` finché non si scende di livello\n `chiusura-icona` / `chiusura-disco` → la X nuda da 24 (tre drawer) o il disco `icon-round-white` da 32 (bacheca). Sono DUE booleani perché Figma non sa legare un nodo alla NEGAZIONE di un booleano.\n\nGeometria dal DOM col drawer aperto: guscio **414 × 100vh** a xs (100vw) e **548** da sm; padding **60/0/24/24** e **84/24/24/48**; il contenuto è inset di **48 a destra** (il `padding-right: 24` di `.side-offcanvas-content` più il `margin: 0 24` del wrap) → **342 / 428**. La X sta a `top 20 / right 20` a xs e `top 36 / right 22` da sm, portata dal `close-wrap` con padding legato — così la stessa coppia di token serve sia il glifo da 24 sia il disco da 32.\n\nIl LATO non è del componente: `sites` è `left-side-offcanvas` e lo decide chi lo posa. Il velo dietro è `scrim tipo=offcanvas`.\n\n@ancora sel=\"aside.side-offcanvas\" css=\"core.css:11993-12080\" markup=\"includes-da/navigation/right-side-offcanvas.html\" stato=\"drawer aperto\"\n(Lo stato non esiste al primo paint: si misura togliendo `side-offcanvas-close`. Transizione `0.4s ease-out`, `core.css:12011`.)\n\nGli slot Primary items e Secondary items sono carrier interni ai pannelli esistenti. Nuove composizioni usano offcanvas/item; offcanvas/panel modella pannelli riusabili esterni al legacy shell."
  ],
  [
    "17323:1630",
    "Contenuto del drawer Assistenza — `includes-da/navigation/right-side-offcanvas.html`, incluso da 54 pagine. Va nello SLOT `Contenuto` di `offcanvas/default header=default`.\n\nFLUIDO: si mette a FILL e prende 342 (xs) o 428 (sm+) dallo slot, che è la larghezza di `.side-offcanvas-content-wrap` nel kit. Il gap e il padding inferiore sono legati a `component/offcanvas/obj-gap` (24 xs / 32 sm+), cioè il `margin-bottom` dei `.side-offcanvas-obj`.\n\nAltezze del kit, misurate dal DOM col drawer aperto (xs / sm+):\n h2.title-large 42 · pillola accordion 314/266 · pillola lista 134/134 · card 182/150 · 182/150 · 230/174\n totale del wrap 1228 / 1108\n\n⚠ Le tre card wizard hanno un asse `breakpoint` che MORDE (colonna immagine 128,5 contro 126,67, e il `margin-bottom` del `.btn-container` che a xs vale 8 e da sm 0): nelle istanze da sm in su vanno portate a `breakpoint=sm`.\nLe due pillole restano a `tone=basic, breakpoint=xs` a ogni banda: `.main-pills-basic` azzera il padding del wrap a TUTTE le bande e tiene il raggio 8 (misura ), quindi per questo tono l'asse è inerte — e cambiarlo svuoterebbe lo slot, perché `main-pills` ha una property SLOT per variante.\n\n@ancora markup=\"includes-da/navigation/right-side-offcanvas.html\" pagina=\"/pages/posteit/home.shtml\" stato=\"drawer aperto\""
  ],
  [
    "17337:2631",
    "Contenuto del drawer Bacheca — `includes-da/navigation/right-side-offcanvas-bacheca.html`, incluso da 8 pagine. Va nello SLOT `Contenuto` di `offcanvas/default header=bacheca`.\n\nFLUIDO: prende 342 (xs) o 428 (sm+) dallo slot. Misure del kit dal DOM col drawer aperto:\n riga titolo 118 (xs, impilata: h2 42 + mb 8, btn-container 52 + mb 16) / 68 (sm+, affiancate: h2 42 + mb 24)\n toolbar 50 = riga 34 + mb 16 ; tile 208 + 209 = 417 (xs) e 224 + 225 = 449 (sm+)\n totale del wrap 609 / 599\n\nIl tile è `tile/default layout=fluid`, la cui `Content` porta già il padding per modo (8/16 a xs, 16/24 da sm). Dentro `Fields` una riga sola con la colonna a FILL e l'addon in ABSOLUTE: a xs il kit mette `.tile-col-addon` fuori flusso (`core.css:6719`), e la colonna prende 292 = 308 − 16 di `margin-right`.\n\n⚠ Il PRIMO tile è 1px più basso: porta `bordeer-sm-bottom-not`, classe SCRITTA MALE nel kit, quindi vale solo la `border-xs-bottom-not` — reso 208/224 contro 209/225 del secondo. È un difetto del kit, riprodotto con `strokeBottomWeight = 0`.\n⚠ Da md il kit centra l'addon (`align-content-md-center`); qui resta in alto, come a xs e sm. Residuo dichiarato."
  ],
  [
    "17341:2698",
    "Contenuto strutturato del drawer profilo. I dati personali sono TEXT properties; le tre azioni restano istanze link/default esposte."
  ],
  [
    "17343:115630",
    "Contenuto del pannello 0 del drawer «I nostri siti» — `includes-da/navigation/left-side-offcanvas-sites.html`, incluso da 31 pagine. Va nello SLOT `Contenuto` di `offcanvas/default`.\n\nCinque voci `li` alte 40 con `margin: 2 0` che collassano: 5×40 + 4×2 = **208**. Col titolo (42) e il gap 24/32 il wrap fa **298 / 314**, il kit alla cifra.\n\n@ancora markup=\"includes-da/navigation/left-side-offcanvas-sites.html\" pagina=\"/pages/posteit/home.shtml\" stato=\"drawer aperto\"\n(Lo stato non esiste al primo paint: si misura togliendo `side-offcanvas-close` dal `.side-offcanvas`. L'include è incluso da 31 pagine.)"
  ],
  [
    "11317:460",
    "[kit] .drilldown-section-separator (core.css 12200-12223): linea 1px #ccc larga calc(100%-48), testo 14/20 centrato su fondo bianco, padding orizzontale 12."
  ],
  [
    "11317:464",
    "Colonna del menu drilldown. Heading espone il titolo; lo slot Items contiene solo building-blocks/drilldown/item. Il padre governa la lista, lo stato attivo e la colonna."
  ],
  [
    "18118:2921",
    "Colonna del menu drilldown. Heading espone il titolo; lo slot Items contiene solo building-blocks/drilldown/item. Il padre governa la lista, lo stato attivo e la colonna."
  ],
  [
    "18118:2785",
    "Colonna del menu drilldown. Heading espone il titolo; lo slot Items contiene solo building-blocks/drilldown/item. Il padre governa la lista, lo stato attivo e la colonna."
  ],
  [
    "18118:2868",
    "Colonna del menu drilldown. Heading espone il titolo; lo slot Items contiene solo building-blocks/drilldown/item. Il padre governa la lista, lo stato attivo e la colonna."
  ],
  [
    "17988:112551",
    "Contenitore fratello della barra tab: ospita due o più tab/panel. Gli ID di item e panel devono essere coordinati dall'integrazione."
  ],
  [
    "17996:2650",
    "Unità di composizione .side-offcanvas-obj. Possiede i 32px di ritmo verticale del kit; il contenuto resta aperto a main-pills, accordion, card, liste e grid."
  ],
  [
    "18130:2973",
    "Voce semantica della navigation/lever-strip. Rende il <li>; l'istanza link/lever esposta governa etichetta, stato e icona."
  ],
  [
    "11805:1531",
    "Elemento breadcrumb canonico. current governa link vs pagina corrente; first governa la resa del prefisso posizionale; href e title sono dati per Code Connect.\n\nASSE trim — RIFATTO , e i trim del kit sono DUE, non uno. Tutte e tre le classi sono scopate a `li + li:not(:last-child)`, cioè alle voci DI MEZZO: mai la prima, mai la corrente.\n\n trim=false nessun trim.\n trim=dots TRIM-A (`-xs-trim-a`, `-sm-trim-a`): `a::after { content: \"...\" }` APPENDE tre punti\n dopo l'etichetta, che resta intera. Il gemello `span[data-trim=trim] { text-indent:\n -9999px }` non scatta dove lo span non porta l'attributo. core.css:8946 · 13049 · 13910.\n trim=clamp TRIM-B (`-md-trim-b`): lo span diventa `inline-block; vertical-align: middle;\n max-width: 60px; overflow: hidden; text-overflow: ellipsis`. Chiede `data-trim=\"trim\"`.\n core.css:8963 · 13063 · 13924.\n\nCHI USA COSA, censito sul markup e sul DOM .\n · `data-trim=\"trim\"` sta su **16 pagine** (menu, a01-a06, b01-b05, scheda-default, approfondimento,\n glossario, form-02). Li' il breadcrumb rende **0x0 a xs e sm** (contenitore hidden) e da md vale\n trim-B: misurato su a01, a **1024** lo span è `max-width 60px`, largo 45,33 e alto 24, e il\n `<li>` sale a **25,19**; a **1334** lo span torna `inline` e il `<li>` a 24. Il contenitore fa\n **34,19 a md** e **33 a lg**. Quindi trim=clamp è montato a md e lg, e la banda che il kit\n esclude è già fuori perché lì il breadcrumb non rende.\n · `bacheca-messaggio` NON ha `data-trim`, ed è l'unica pagina il cui breadcrumb rende a xs/sm:\n lì vale il solo trim-A. Misurato: l'`<a>` di mezzo passa da 58,34 (lg) a **74,03** (xs), cioè\n **+15,69** di soli puntini, e lo `<span>` non cambia mai (58,34 a tutte e quattro le larghezze).\n Da md la pagina passa a `-md-trim-b`, che senza `data-trim` non rende nulla -> trim=false.\n\n⚠ CORREZIONE a due note precedenti di questo file. Il censimento diceva «trim-a non rende\nmai»: falso, `a::after` non chiede `data-trim` e rende sempre. E la nota diceva «nel kit\nnessuno di questi span porta l'attributo»: vero per bacheca-messaggio, FALSO per le altre 16.\n\n⚠ RESIDUO DICHIARATO su trim=dots: Figma rende «...» a **13** dove Chromium ne rende **15,69**. È\nl'avanzamento del punto in due BUILD diverse di Inter (0,286em contro 0,373em), non un valore\nsbagliato: il kit carica il proprio .ttf via @font-face, Figma usa il suo.\n\n🔓 PUBBLICO — il punto iniziale è stato tolto. In Figma il punto davanti al nome NON è una convenzione: è il meccanismo che NASCONDE il componente dal pannello Assets dei file che consumano la library. Decisione dell'utente **il punto vuol dire interno**. Questo componente non è interno — misurato sulle 50 schermate: da 2 a 4 voci, su 34 slot. Un numero di riempimenti che CAMBIA da pagina a pagina non può venire da contenuto ereditato dello slot: lo autora chi compone, quindi gli serve trovarlo. La granularità (`atom` / `building-blocks`) resta nel percorso del nome, dove non si confonde col public/private."
  ],
  [
    "587:4441",
    "[kit] .menu-navigazione .menu-section ul (core.css 12370-12440; left-side-offcanvas-sites.html).\nContenitore delle voci .atom/list/content-item (menu offcanvas sites). Nome storico fuorviante («list/content»): è il menu di navigazione, non una lista di contenuto — rename da coordinare (registro naming).\n\n@ancora sel=\".nav.nav-tabs.vertical-nav-tabs.vertical-nav-tabs-left\" pagina=\"/pages/posteit/brand.shtml\"\n(selettore estratto dal template Code Connect della famiglia; verificato contro il kit RENDERIZZATO con tools/gate/ancore.mjs --proponi (rende in produzione) e --discrimina (prende una cosa sola): 1 resi, 1 firme, tag ul.)"
  ],
  [
    "590:5096",
    "[atomo di lista generico] Voce di una lista di contenuto. Consumatore vivo: `list/content` (3 istanze su Navigation); le altre 30 istanze sono orfane.\n\n⚠ ANCORA CORRETTA . La descrizione precedente dichiarava `.menu-navigazione .menu-content .menu-section ul li a|button` (core.css:12374, :12432) — ed è FALSA: quella voce del kit misura 428x40 con raggio 8 sull'attiva, questa famiglia 111x40 con raggio 0, e nel file l'offcanvas usa `.atom/menu-navigazione/item`, non questa. L'ancora vera di questa famiglia NON è stabilita: va misurata prima di usarla come riferimento.\n\nConseguenza da sapere: la correzione dell'hover (colore #4270E4 + underline, al posto del fondo #f2f8ff del drilldown) è stata decisa sulla forza di quell'ancora falsa. Il valore resta difendibile — è l'hover generico dei link del kit — ma la sua giustificazione no."
  ],
  [
    "2250:10234",
    "Numero di pagina (.pagination-wrap, core.css:11461-11528): default #46474a, hover pieno #4270e4, corrente pieno #0047bb, testo bianco sugli stati pieni, raggio 8.\n[kit] pagination-disabled: testo/icona #909194 (color/neutral/60), hover senza sfondo (core.css 11489-11498).\n\n📐 MORSETTO DOCUMENTATO — `minWidth: 32,8` sulla radice. Non è un numero arbitrario: la voce del kit misura **32,8 × 34,84** (`ul.pagination > li > a`, misurato dal DOM su `carte` a 1334 e 414). Il 32,8 è il **pavimento** per la cifra a una sola cifra, dove il contenuto da solo darebbe meno; il 34,84 viene dall'interlinea 22,857 dello stile `component/pagination/item` più i 12 di padding, e la scatola del TEXT in Figma si arrotonda a 23, quindi HUG dà 35 e resta **+0,16 per riga** — residuo dichiarato, non un valore da correggere.\n\n⚠ Il residuo si tiene QUI, nel componente, e non si parcheggia nel `paddingBottom` del wrap di pagina: quel debito è già stato pagato una volta (il `16,84` di `carte`, che per tre mesi ha fatto sembrare la pagina «a −0,66 di float»)."
  ],
  [
    "2250:10390",
    "Frecce di paginazione (prima/dopo). Il kit ha anche lo stato .pagination-disabled (#909194, core.css:11489-11498): non modellato, in backlog.\n[kit] pagination-disabled: freccia #909194 (color/neutral/60), tipicamente su prima/ultima pagina (core.css 11489-11498).\n\n📐 MORSETTO DOCUMENTATO — `minWidth: 32,8` sulla radice, la stessa scatola della voce (`.atom/pagination/item`): nel kit la freccia **è** una pillola identica alla voce, con dentro un TEXT `«` (glifo 8,64 × 20), non un'icona vettoriale. Vedi la nota gemella su `.atom/pagination/item`."
  ],
  [
    "11796:1734",
    "Barra delle linguette del kit: <div class=\"default-nav-tabs-container scroll-content-x\"> con dentro <ul class=\"nav nav-tabs default-nav-tabs\">.\n\nMisurato dal DOM su glossario.shtml e documentale.shtml a 13 larghezze (375→1440): la barra è alta 73,84 e NON HA NESSUNA REGOLA RESPONSIVE. Nessun asse breakpoint: è corretto che non ci sia.\n\nComposizione dell'altezza: 4 (padding-top della ul) + 46,84 (la voce) - 1 (margin-bottom:-1px del li, bootstrap) + 24 (padding-bottom della ul).\nIl padding-bottom di 24 non è spazio vuoto: dentro ci stanno l'indicatore blu della linguetta attiva e il filetto grigio, che nel kit sono due pseudo-elementi assoluti. In Figma il primo sta nell'atomo, il secondo è il figlio \"rule\" con layoutPositioning ABSOLUTE a 13,6 dal fondo.\n\nLo SLOT Items È la <ul>: porta lui il padding 4/3/24/3 e il clipping (overflow-x:auto, overflow-y:hidden, core.css:632-637). Il contenitore non dipinge e non ha padding proprio.\n\nalign: è un asse vero, ancorato a `justify-content-between` sulla <ul> (glossario.shtml:132). Sulle 26 lettere non si vede perché la somma delle voci (1371,81) supera sempre il contenitore, ma con poche voci discrimina.\n\nRESIDUO DICHIARATO: la barra rende 75 contro i 73,84 del kit, +1,16. Due cause, entrambe di Figma e non del modello: Figma non ha margini negativi, quindi il margin-bottom:-1px del li non è riproducibile (+1,00); e arrotonda a 23 la scatola di un testo con interlinea 22,857 (+0,16).\n\nMARGINE ESTERNO, che sta alla composizione: .default-nav-tabs-container ha margin-bottom 16, che diventa 8 sotto 768 (core.css:10485-10488 e :13538). È un margine, non un padding, e il contenitore non dipinge: non è dentro il componente.\n\n@ancora sel=\".default-nav-tabs-container.scroll-content-x\" pagina=\"/pages/posteit/documentale.shtml\" css=\"core.css:10485-10560\""
  ],
  [
    "2442:24153",
    "Una linguetta della barra tab: nel kit è il <li> con dentro l'<a> che porta gli attributi Bootstrap del tab.\n\nGeometria misurata dal DOM (documentale.shtml, glossario.shtml, bpol/conti.shtml, 13 larghezze): voce alta 46,84 = padding 12 + interlinea 22,857 + padding 12. Padding orizzontale 20. I 2px a destra sono il margin-right dell'<a> (bootstrap .nav-tabs > li > a), che sta DENTRO il <li>: per questo sono un padding-right della voce, e per questo l'indicatore blu — largo il 100% del <li> — li copre.\n\nL'interlinea è 22,857 (16 x 1,42857 di bootstrap), NON i 24 del testo corrente: sono due valori che si somigliano e usare il secondo faceva 48 invece di 46,84. La portano gli stili component/tab/label e component/tab/label-selected. Fra i due stati cambia SOLO il peso (400 -> 600): dimensione, interlinea e colore restano.\n\nL'indicatore blu (state=selected) è .default-nav-tabs > li.active::after, core.css:10510-10520: assoluto, 3,2 di spessore, raggio 8 8 0 0, largo quanto il <li>, a 8,08 SOTTO la voce. È ancorato in alto e non in basso perché col vincolo MAX le istanze ricalcolavano l'offset su un'altezza vecchia.\n\n📐 MANCA L'ASSE ICONA. Su bpol/conti.shtml e bpol/carte.shtml ogni linguetta porta uno <span class=\"icon me-1\"> di 24x24 prima del testo (sprite 042a-panorama-m, 005a-info-m), e la barra passa da 73,84 a 75,64. Serve un BOOLEAN + un INSTANCE_SWAP verso la library icone esterna. Finche' non c'è, quelle due pagine restano -1,8.\n\n📐 MANCA LA PROPERTY TESTO: l'etichetta è un TEXT grezzo, quindi ogni voce costa una scrittura dedicata. E manca lo stato disabilitato (.nav-tabs > li.disabled).\n\n@ancora sel=\".default-nav-tabs > li\" pagina=\"/pages/posteit/documentale.shtml\" css=\"core.css:10505-10556\"\n\n🔓 PUBBLICO — il punto iniziale è stato tolto. In Figma il punto davanti al nome NON è una convenzione: è il meccanismo che NASCONDE il componente dal pannello Assets dei file che consumano la library. Decisione dell'utente **il punto vuol dire interno**. Questo componente non è interno — misurato sulle 50 schermate: 3 o 26 linguette. Un numero di riempimenti che CAMBIA da pagina a pagina non può venire da contenuto ereditato dello slot: lo autora chi compone, quindi gli serve trovarlo. La granularità (`atom` / `building-blocks`) resta nel percorso del nome, dove non si confonde col public/private.\n\nLabel governa il testo visibile. Target è l'ID del pannello senza #; deve coincidere con Panel ID di tab/panel. Il template deriva ctrl-{Target} per aria-labelledby."
  ],
  [
    "11314:454",
    "[kit] .vertical-nav-tabs > li (core.css 10562-10650; markup pills-light-infotabs.html).\nVoce dei tab verticali: pill radius 8, label 16/24 semibold blu (token enabled), zona bullet 28px a sinistra (span::before). default: trasparente, senza bullet. hover/active: sfondo #F2F8FF (color/display/surface/light); active mostra il bullet \"•\" 24px blu. Ritmo verticale kit: li padding 3+3 e margin-bottom 2 → gap 8 nel contenitore. Nota kit: il peso è 600 (semibold), lo stile body/medium/strong è Bold — differenza registrata nel backlog tipografia."
  ],
  [
    "2904:6468",
    "CONTRATTO DI INTEGRAZIONE — attributi per-istanza non modellabili in Figma.\n\nQuesta voce apre un pannello, e il legame col pannello vive in attributi che cambiano a ogni istanza e non possono essere property: `aria-controls`, `data-menu-pnl` e l'`id` del pannello che regge `aria-labelledby`.\n\nSenza quegli attributi il bottone non apre nulla. Vanno scritti da chi integra: non è una dimenticanza del componente, è un limite dello strumento.\n\nDa decidere invece in Figma: manca una property per dire se la voce è un `<a href>` che naviga o un `<button>` che apre. Oggi `has-dropdown` fa da proxy implicito.\n\n@ancora sel=\"#content-fedbar .pi-targetarea\" css=\"core.css:8283-8310\" markup=\"includes-da/header/header-content-fedbar.html\"\n(La resa: a riposo `#1A1C1E`; su hover e focus PROMUOVE a `#0047BB` — è il contrario della regola generale del kit, quindi il token è `label/enabled`, non `label/hover`. La sottolineatura della voce corrente è l'`::after` di `.active`, non uno stato d'interazione. La voce attiva NON fa hover.)"
  ],
  [
    "3018:16861",
    "CONTRATTO DI INTEGRAZIONE — attributi per-istanza non modellabili in Figma.\n\nGli attributi che legano l'oggetto utente al suo pannello (`aria-controls`, `data-menu-pnl`, `id`) vanno scritti da chi integra.\n\nNota di modellazione: la property `position` sta qui, ma nel kit la classe che la esprime vive sul `.navbar-wrap`, cioè sul componente header. Finché resta sull'atomo non può produrre l'effetto che descrive.\n\n19/08 — l'iniziale nel bollino è `P`, non `A`: il kit la scrive a mano in due include (`header-content-fedbar-logged.html:81` e `navbar-content-default-logged.html:61`, `<span class=\"fw-semibold\" aria-hidden=\"true\">P</span>`) perché l'utente di prova è «Pierferdinando». È contenuto, non un valore di sistema: se cambia l'utente di prova cambia anche qui. Nessuna altezza si muove, quindi il difetto era visibile solo guardando."
  ],
  [
    "11465:333",
    "[kit] Barra carrello del flusso dispositivo — include navbar-content-carrello.html, riga sotto la navbar (pages/posteit-area/form-generic/vol-01.shtml:34). Nel kit è avvolta in div.content.hide#content-cart e nessun JS toglie quella classe: è uno stato che esiste ma non è raggiungibile navigando. Misure dal DOM (classe hide rimossa nel browser, come si simula lo scroll per gli stati sticky): pannello .cartbar-cart largo quanto il container meno 24 (1140 a lg, 720 a sm, 351 a xs), fondo #0047BB, raggio 0/0/10/10, padding-x 14; .panel-heading padding-y 6; a.accordion-toggle padding 4/24/4/0, testo 16/20 regular + <strong> 700 bianco; il «+» è un ::after absolute (top 6, right 0, font-size 30) che diventa «-» a 40 quando l'accordion è aperto. Accordion Bootstrap 3 nativo, chiuso di default. Altezza chiusa 41 a sm+ e 61 a xs (a xs il titolo va a capo); aperta 97. Lo stato aperto non è ancora modellato: v. HEADER-AMBITI.md §4 per le misure."
  ],
  [
    "2889:15493",
    "[kit] Testata del sito, una famiglia per tutti gli ambiti.\n\nASSI — area: public (navbar-content-default.html) · my (navbar-content-default-logged.html, area loggata) · vol (navbar-content-app-flusso.html e navbar-content-app.html, flussi e registrazione). logged-user cambia le azioni della fedbar e accende il bollino utente. sticky-cta è la barra che entra dopo header+500px di scroll nelle pagine scheda e landing (header-content-extra.html, utilita.js:916-931).\n\nshow-top-bar=false toglie la fedbar e copre l'ambito LANDING (navbar-content-landing.html: nel kit la fedbar è nel markup ma su div.content.hide, quindi rende ad altezza 0). L'ambito INIZIATIVE non esiste come cosa distinta: navbar-content-iniziative.html è byte-identico a landing e nessuna pagina lo include.\n\nRESPONSIVE — il set NON ha modo esplicito, quindi da solo rende al default della collection, che è xs. Per vedere gli altri breakpoint usare le quattro colonne «anteprima — xs/sm/md/lg» in questa sezione, che hanno il modo impostato. Misure kit: navbar 52 a xs e 64 da sm; fedbar 44; logo 150 a xs e 194 da sm; container 375 (fluido) / 744 / 964 / 1164.\n\nDIFFERENZE NOTE DAL KIT, ancora aperte: negli ambiti my e vol a xs il logo sta a 12 invece di 18 (nel kit .navbar-brand ha margin 0 12px e il wrap -6); a xs il kit espande il bottone della CTA (btn-xs-expand) mentre qui resta a contenuto; l'ambito landing avrebbe l'icona Menu a 32 invece di 24 (la classe navbar-object-mainmenu, che landing non ha, la stringe a xs). Dettaglio in HEADER-AMBITI.md."
  ],
  [
    "13279:1441",
    "Azione della fedbar: .fedbar-object (core.css:8249-8258 base, 8334-8336 login).\nIcona 24 + etichetta 16/32 semibold #1A1C1E, gap 8 (nel kit è il margin-left dello span dentro\n.obj-label, core.css:8330-8332). Altezza 38 DICHIARATA dal kit, non derivata.\nL'icona sta a 6px dal bordo alto, non a 7: è il margin-top: -2px di .icon (core.css:8278-8281)\nche sposta di 1 la centratura flex — reso con un padding-bottom 2 sul wrap dell'icona.\n\ntype=azione padding 10 «Assistenza», etichetta visibile SOLO a lg (sr-xs-only sr-sm-only sr-md-only)\ntype=login padding 6 / 10 «Area personale», etichetta visibile da sm (solo sr-xs-only)\n\nIl terzo caso di padding del kit — :has(.icon-circle-progress) -> 6px 8px, core.css:8338-8340 —\nè il bollino dell'utente loggato, che ha già il suo atomo (.atom/user): va avvolto in un\ncontenitore con quel padding, non modellato qui.\n\nLa visibilità dell'etichetta cambia col breakpoint e in modo DIVERSO fra le due varianti,\nquindi non basta una variabile per modo: ne servono due, legate alla property label.\n\nLarghezze rese contro il kit a 1334: azione 138 contro 137,38; login 170 contro 169,16.\n\n@ancora sel=\".fedbar-object\" pagina=\"/pages/posteit/banner.shtml\""
  ],
  [
    "14808:117170",
    "[kit] Voce del menu di navigazione siti — `#siti-navigazione.menu-navigazione .menu-section ul li` (core.css 12361-12440; SPEC-NAVIGATION.md § 2, riga «Le 4 varianti»).\n\nMisurata dal DOM su `home` a 414 e 1334 con il drawer APERTO (`--js` di sonda_dom.mjs toglie `side-offcanvas-close`: nel markup nasce chiuso su tutte e 50 le pagine, quindi nessuna misura statica la vede). Voce **40** = padding `8 0 8 28` + testo 16/24 semibold #0047BB; margine 2 sopra e sotto, che collassa fra fratelli → **gap 2** nella lista; raggio 8; `state=active` = fondo `#F2F8FF` (color/ice-blue/97). La `ul` porta `margin-top: 8`. I 28 di rientro sono la zona del marker (bullet «•» a left 2).\n\nNON riusa `.building-blocks/drilldown/item`: quella modella `.drilldown-menu-content ... li` (core.css 12273-12342), un'altra ancora — stesse metriche non fanno una famiglia sola."
  ],
  [
    "11316:81026",
    "[kit] .drilldown-menu-content .drilldown-section-obj ul li (core.css 12273-12342; SPEC-NAVIGATION.md § 1.7).\nVoce del drilldown: 16/24 semibold blu (body/medium/semibold), padding 8/24, larghezza colonna lg 364. chevron=yes = <button> che apre il livello (008a-navigate-next, glifo 24, a destra); su hover/active diventa freccia 001b-arrow-forward e il testo va in underline (hover anche #4270E4). chevron=no = <a> foglia (layer-03). Sfondo hover/active #F2F8FF (color/display/surface/light). Nel kit l'icona si sposta da right 20 a right 24 su hover (riprodotto con padding)."
  ],
  [
    "14812:1547",
    "Menu drilldown responsive. Layers accetta da una a tre istanze drilldown/layer. state=root documenta il primo livello; state=detail riproduce il percorso Conti e invio denaro → Operazioni del kit."
  ],
  [
    "18118:2971",
    "Colonna del menu drilldown. content=custom espone Items; root, category e detail forniscono le strutture canoniche del kit, sempre modificabili tramite lo slot Items."
  ],
  [
    "17988:112550",
    "Pannello associato a una tab. Panel ID e Labelled by devono coincidere con il target e l'id del relativo tab item; la loro unicità è responsabilità dell'integrazione."
  ],
  [
    "17996:112733",
    "Pannello interno dell'Offcanvas. level=none per pannelli non-menu; 0/1/2 emettono data-menu-lv. Stato show/hide è runtime e non è una variante."
  ],
  [
    "18103:7446",
    "Striscia orizzontale riusabile. Il padre rende il wrapper scrollabile e la <ul>; Items contiene navigation/lever-item, che a sua volta espone link/lever."
  ]
];

const page = await figma.getNodeByIdAsync(PAGE_ID);
if (page) {
  await figma.setCurrentPageAsync(page);
}

const results = [];
for (const [id, desc] of ENTRIES) {
  const node = await figma.getNodeByIdAsync(id);
  if (!node) {
    results.push({ id, status: 'NOT_FOUND' });
    continue;
  }
  if (node.type === 'COMPONENT' || node.type === 'COMPONENT_SET') {
    node.description = desc;
    results.push({ id, name: node.name, status: 'UPDATED' });
  } else {
    results.push({ id, type: node.type, status: 'SKIPPED_NOT_COMPONENT' });
  }
}

return { page: "Navigation", total: ENTRIES.length, results };
