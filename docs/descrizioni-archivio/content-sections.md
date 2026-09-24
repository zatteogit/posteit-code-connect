# Content sections — descrizioni tecniche archiviate (19/09)

## .content-pattern — `13803:5119`

[kit] Lo pseudo-elemento `#content-abstract.concept-app.content-pattern::after` (core.css:8669-8692): riquadro largo quanto la banda e alto 120, `bottom: -120px`, quindi ATTACCATO SOTTO il blocco e fuori dal flusso. Dentro, il PNG a grandezza naturale (3300x800) con `background-position: center bottom` e `background-size: auto`: se ne vedono le ultime 120 righe, centrate. Reso coi vincoli (CENTER/MAX sul rettangolo, STRETCH/MAX sull'istanza) e non con una x calcolata a mano. L'asse `pattern` e' la classe del kit. ATTENZIONE: a xs il kit spegne l'onda (`background-image: none !important`, core.css:12892), quindi NON va istanziato nelle varianti xs; e su `.mode-reverse` a xs il kit mette due forme diverse, rese solo da una box-shadow bianca (core.css:12901-12920).

⚠ IL GEMELLO `mode-reverse` NON ESISTE, ed e' misurato (14/08). Su `#content-abstract.concept-app.mode-reverse` il kit rende una sagoma DIVERSA — sonda su myposte/index.shtml a 375-768-992-1200:
  sm/md/lg -» ::after a TUTTA LARGHEZZA alto 28, raggio 0, `background-position: top center`, bg-pattern-content-01-white.png: un filetto BIANCO dentro il bordo basso.
  xs -» DUE pseudo-elementi, ::before E ::after, entrambi 412,5 x 100 con raggio 0/0/206,25/206,25 — due mezze ellissi la cui unica resa e' una box-shadow bianca.
  Il fondo della fascia e' #F2F8FF a tutte le bande, e la fascia e' alta 300/300/226/230.

Le due pagine reverse del kit sono `myposte/index` e `myposte/profilo`. Il 14/08 la sagoma NON-reverse e' stata SPENTA sulle loro istanze: disegnava un'onda azzurra alta 120 dove il kit rende un filetto bianco alto 28. Una forma plausibile ma sbagliata nasconde la lacuna; una lacuna dichiarata la tiene visibile.

## .content-pattern-reverse — `14014:5341`

[kit] `#content-abstract.concept-app.mode-reverse.content-pattern::after` — core.css:8695-8703.

IL GEMELLO REVERSE della sagoma, e non e' una sua variante: dove `.content-pattern` disegna un'onda azzurra alta 120 che SBORDA sotto la fascia (`bottom: -120px`), questa e' un filetto BIANCO alto 28 ancorato DENTRO il bordo basso (`bottom: 0`). Le due non condividono niente tranne il nome della classe.

COSTRUZIONE, speculare a quella dell'onda: box alto 28 che ritaglia, e dentro il PNG a grandezza naturale (`bg-pattern-content-01-white.png`, 3300x100) ancorato in ALTO e centrato. Se ne vedono le prime 28 righe. Il vincolo CENTER tiene la centratura a qualunque larghezza.

VALE DA sm IN SU. A xs la stessa coppia di pseudo-elementi rende due mezze ellissi 412,5x100 (width 110%, border-radius 0 0 50% 50%) TRASPARENTI, la cui unica resa e' una box-shadow bianca spostata di (-90,+56) e (+180,+56) — core.css:12901-12920. Quella forma e' gia' modellata come VECTOR dentro `abstract/my-poste` variante xs.

Nel kit lo usano `myposte/index.shtml` e `myposte/profilo.shtml`, entrambe pattern-01. Non esiste un pattern-02 reverse, ed e' per questo che qui non c'e' un asse.

## abstract-default — `3155:74312`

[kit] #content-abstract — core.css:8658; .abstract-heading — core.css:12886; .abstract-subtitle — core.css:8834. Markup: pages/posteit/approfondimento.shtml:62-90. Intestazione generica di pagina su dodici colonne (col-sm-12): breadcrumb, h1, sottotitolo, testo di corpo e CTA opzionali.

[07/08] `has button` governa anche il frame `Button Container`: prima il booleano spegneva i due bottoni e lasciava una fascia vuota di 52px (+32 di gap) — le pagine senza `.btn-container` (approfondimento/documentale/glossario) risultavano 84px piu' alte del kit. `has second button` da solo non basta a mostrare il contenitore.

[content-pattern] Accende lo pseudo-elemento `::after` di `#content-abstract.concept-app.content-pattern` (core.css:8669-8692) come istanza di `.content-pattern`. ATTENZIONE: e' INERTE nella variante xs — sotto 768 il kit spegne l'onda (core.css:12892), quindi la variante xs non contiene il nodo.

Rinominato da «abstract-default-12col» il 04/09, quando il gemello «-6col» e' stato cancellato. Il caso a SEI colonne non chiede un componente proprio: a distinguerlo e' la colonna che ospita l'intestazione, e le 40 istanze vive sono tutte FILL. ⚠ Le varianti portano un minWidth di radice (360 · 768 · 992 · 1200): in una colonna piu' stretta va azzerato sull'istanza.

[12/09 — la riga, lo slot Side e has-title] L'intestazione e' una .row del kit e puo' avere una SECONDA COLONNA accanto al titolo: col-xs-12 col-sm-7 piu' col-xs-12 col-sm-5 su conti.shtml e carte.shtml (righe 56-76). Il blocco titolo sta dentro un nodo `row`, accanto c'e' lo SLOT `Side`, spento da `has-side`. Il margin-top del contenuto (mt-0 mt-md-4) sta nel contenuto autorato.
• LA SOGLIA DI WRAP LA DETTA IL CONTENUTO DELLO SLOT: il blocco titolo e' FILL senza minimo, quindi la riga va a capo solo quando la colonna destra non ci sta (con 286 · 378 · 461 il titolo prende 410 · 538 · 655, le colonne del kit). A xs la riga e' VERTICAL.
• `has-title` governa la visibilita' del WRAPPER `row`, non del solo testo, e serve a bacheca-messaggio.shtml. Trappola: un frame HUG i cui figli sono TUTTI invisibili NON collassa a zero — spegnere il blocco titolo lasciava la riga alta 202 · 146 · 148 · 120.
• Questa forma ha assorbito `abstract-myposte-bacheca` (4 istanze) e `abstract-myposte-conti` (8), deprecati.

## abstract-login — `2958:18847`

[kit] #content-abstract; .abstract-heading.text-center. Markup: pages/posteit-area/login/login.shtml:35-63. h1 "Accedi", sottotitolo e link "Ipsum Business? Lorem qui", centrati.

[16/09 · il link] Corretti tre difetti, nessuno dei quali muoveva un'altezza.
1. L'ETICHETTA era «Link», il default della famiglia. Nel kit il testo e' «Ipsum Business? Lorem qui» (login.shtml:58); «Cliente Business? Accedi qui» e' l'attributo TITLE, non il contenuto.
2. L'ICONA era il segnaposto 000a-placeholder-c, preso dallo «svg» COMMENTATO (login.shtml:47-54). L'icona viva e' «img src=business-account.svg» (riga 55) — regola dell'ancora sui commenti HTML: il markup dice cosa e' scritto, il DOM cosa esiste. Ora e' il componente «business-account» della page Asset.
3. La LARGHEZZA del link era FIXED 217, calibrata sull'etichetta di default. Ora e' HUG (239), e a centrarlo e' il counterAxisAlignItems del container.

## abstract-logo — `2894:47135`

[kit] #content-abstract; .abstract-heading; h-brand-standard (_base-element.scss:1399). Markup: pages/posteit/brand.shtml:54-71. «h1»«img class="h-brand-standard" alt="Postepay"»«span class="sr-only"»Postepay Lorem Ipsum«/span»«/h1» + sottotitolo. Unica occorrenza del pattern in tutto il kit.
@ancora sel=".content.display-pop" pagina="/pages/posteit/brand.shtml" (verificata il 06/08 contro il kit renderizzato: 6 resi, 1 firme, tag div.)

## abstract-funnel — `2287:5937` (già abstract-registrazione-prelogin)

[kit] #content-abstract; .abstract-heading. Markup: pages/posteit/approfondimento.shtml:62-90 (STESSA pagina generica di abstract-default: nel kit NON esiste una pagina dedicata al flusso di registrazione). E' l'unico abstract del lotto con property TEXT vere (h1, subtitle) invece di testo cablato.

NOME (19/09): rinominato abstract-funnel. Che cosa lo distingue da abstract-default, misurato: padding verticale 24/16 COSTANTE alle quattro bande (abstract-default sale a 40/32 da sm e 40/40 da md) e container a COLONNA SINGOLA invece che orizzontale.

[content-pattern] come su abstract-default; INERTE a xs.

[10/09 · property] has breadcrumb (default true) governa la colonna del breadcrumb da sm in su; a xs la colonna resta nascosta come nel kit (breadcrumb-xs-trim). Da md la colonna e' FILL e il breadcrumb HUG: la forma precedente rendeva 1×33 nei file consumer.

BANDA DAL MODO (18/09). L'asse `breakpoint` si pilota dal MODO legando la property alla STRING per modo `component/abstract/funnel/breakpoint`. Fatto sui 16 consumatori delle 204 bande. ⚠ PERCHE PRIMA NON FUNZIONAVA: le quattro varianti erano PINNATE al proprio modo, e un modo esplicito sulla main pinna ogni sua istanza ovunque. Tolti i pin: cambiando il modo del frame la variante segue, l'istanza passa da 1334 a 360, lo sbordo da 974 a ZERO. ⚠ CONSEGUENZA: senza pin le varianti rendono sulla tela al modo di default (xs), quindi per vederle alle altre bande servono le anteprime per banda. Verbale: RESIDUI 72z-delta.

## abstract-vol — `2935:57382`

CONTRATTO DI INTEGRAZIONE — contenitore non modellato, e un limite di accessibilità.
1. Le classi `content-cart` e `.abstract-cart` legano questa intestazione alla barra carrello (`#content-cart` / navbar-content-carrello.html), che in Figma non esiste come componente.
2. ACCESSIBILITÀ: il toggle "Mostra dettaglio" nel kit è `visible-md visible-lg`, quindi sotto md il dettaglio non è raggiungibile in nessun modo. La property `accordion` esiste però su tutti i breakpoint, xs compreso: il disegno prevede il dettaglio aperto dove il codice non dà modo di aprirlo. Da risolvere in uno dei due sensi.
3. Nome offerta, validità, prezzo e sconto sono cablati nel disegno, e sono informazione contrattuale in un flusso di acquisto. Il prezzo richiede tre property, non una: nel kit è diviso fra `.price-value`, `.price-supvalue` e `.price-currency`.
@ancora sel=".content.content-cart.concept-app.display-pop" pagina="/pages/posteit-area/form-generic/vol-01.shtml"

## abstract_my-poste — `3447:63563`

[kit] #content-abstract. Markup: pages/posteit-area/private/myposte/index.shtml:37-89. Saluto ("Ciao" + nome) a sinistra in .abstract-wrap, box del consulente (box-message/head-my-poste, box-yellow) a destra.
@ancora sel=".content.display-pop" pagina="/pages/posteit-area/private/myposte/index.shtml"

[content-pattern] Qui rende DUE cose diverse secondo la banda, perche' il blocco porta anche `.mode-reverse`:
• da sm: l'onda cyan, istanza di `.content-pattern` ancorata sotto il blocco (core.css:8669-8692);
• a xs: la SAGOMA BIANCA di core.css:12901-12920. I due pseudo-elementi sono TRASPARENTI e la loro unica resa e' una box-shadow bianca senza sfocatura, spostata di (-90,+56) e (+180,+56); una box-shadow esterna e' ritagliata FUORI dal border-box di chi la getta, quindi il bianco visibile e' (figura traslata) MENO (figura) — una mezzaluna, non un'ellisse. Modellata come vettore calcolato e verificata contro il render: 21 colonne su 23 esatte, 2 a 1px. ATTENZIONE: la sagoma e' calcolata su una banda di 414 e le box-shadow hanno offset ASSOLUTI, che non scalano — su una banda diversa va ricalcolata (formula in scratchpad/calcola-mode-reverse.py).
NOTA: `.mode-xs-basic` spegne la sagoma a xs (core.css:12926) — e' il caso di `profilo`, che infatti usa abstract-default.

## content-cards — `21657:13590`

Fascia .content con una raccolta di card. Ancora: .content › .content-wrap › .container › row › col › cards-*.

MISURA (kit, 51 pagine assemblate; la vetrina ui-elements-cards e' esclusa, e da sola vale 30 fasce). 44 fasce .content di produzione contengono card: 23 con titolo nello stesso .content-wrap, 12 con titolo separato, 9 senza titolo. La partizione contro .content-multiwrap e' perfetta nei due versi: 12 su 12 delle «separate» lo portano, 0 su 23 delle «inline».

[asse 10/09 — RINOMINATO da «title-layout» a «wrap»] Il nome vecchio era falso: il titolo c'e' in tutt'e due i valori. A cambiare sono il FONDO e il RITMO.
  · wrap=standalone → fascia a se'. Non dipinge. paddingBottom legato a component/main/section/margin-bottom (32); heading legato a component/main/heading/margin-top (24) e margin-bottom (8).
  · wrap=multiwrap → e' UNO dei wrap dentro un .content-multiwrap. Dipinge, e il paddingBottom passa a component/main/multiwrap/padding-bottom-prima-di-multiwrap (8).
Le due famiglie NON duplicano .content-multiwrap: quello e' il CONTENITORE (slot «wraps»), questa e' un wrap che ci vive dentro.

⚠ LETTERALI DICHIARATI su wrap=multiwrap: il container dell'heading porta paddingTop 32 e paddingBottom 8 scritti sul nodo, mentre su standalone sono legati. E' la forma corretta secondo la regola del 06/09: un valore con UN consumatore solo, costante e fuori scala, e' una misura locale e sta sul nodo.

## content-outcome — `21679:136207`

Fascia #content-outcome (form-esito-01.shtml:66; core.css:4782,6687). Spaziatura e fondo responsive. SLOT wrap: un content-wrap. Default xs dalla pagina reale. Il componente outcome nel payload mantiene le proprie varianti; scegliere la variante interna coerente con la banda.

## content-panel — `21834:5589`

Fascia .content con UNA main-pills sola. Ancora: .content › .content-wrap › .container › .row › col › .main-pills.

MISURA (kit assemblato, 50 pagine di produzione, ri-misurata il 10/09): 81 fasce .content contengono UNA sola main-pills — 68 semplici e 13 .content-multiwrap.
⚠ Il numero 14 che girava per le multiwrap era vecchio: sono 13. Il predicato va scritto sul TOKEN esatto «main-pills», non su una sottostringa: main-pills-wrap e' il wrapper, e senza confine di parola ogni pillola risulta doppia (102 fasce invece di 81).

[vocabolario 10/09] L'asse era «colonna: piena|stretta» e gli slot «pills piena»/«pills stretta»: italiano, e non termini del kit. Ora column = full | narrow. Gli id delle property non cambiano, quindi le istanze hanno tenuto il contenuto.

⚠ IL CASO MULTIWRAP NON E' ANCORA MODELLATO QUI, ed e' deciso che lo sara' (utente, 10/09): la sorella content-cards lo porta come wrap=standalone|multiwrap, e le 13 fasce misurate sono lo stesso caso visto dal lato pannello. Manca la misura RESA delle 13 — quanto vale il ritmo e chi dipinge — perche' nel kit il fondo cambia per pagina (bg-cyan sui concept A, bg-white su B, menu, landing, premium).

[10/09 · uso] column=narrow è la colonna dei funnel (.col-lg-10.col-lg-push-1): row paddingLeft 97 e slot 946 a lg, pieno sotto lg.

[11/09 · gap] Lo slot ha itemSpacing legato a component/main-pills/margin-bottom (16·24·32·32): con UNA main-pills non cambia niente, ma nelle pagine di form (form-01) i pannelli si impilano nella stessa fascia e lo stacco fra loro — e fra l'ultimo pannello e il btn-container — e' il margin-bottom di .main-pills (core.css:9509, :13347 xs, :13950 sm). Trovato ricomponendo 15.01 di provamatteoVOL.

## content-search — `21679:136252`

Fascia riusabile con SLOT wrap diretto; nessun secondo content annidato. Ricerca nelle pagine cerca-risultati, cerca-risultati-luoghi e cerca-spedizioni.

## content-stepper — `22168:122540`

[kit] .content#content-stepper — form-01.shtml:64-75: .content.mb-4 › .content-wrap › .container › .row.mt-sm-5 › .col-lg-10.col-lg-push-1 › stepper (includes-da/object/funnel-stepper.html). Fra la fascia titolo e content-panel column=narrow, con la stessa colonna. Misure dal template form-01 (staccato il 10/09): container 1164 con margine 12 legato a tech/grid, row paddingTop utility/spacing/0-sm-5 (0 a xs, 32 da sm) e paddingLeft tech/grid/width/container/col-lg-push-1, colonna maxWidth tech/grid/width/content/col-lg-10, padding-bottom spacing/padding/lg. Nessuna variante: cambia col modo Responsive del frame.

## content-campaign — `22639:3292`

[kit] `.content` › `.content-wrap` › `.container` › `.row` › col › `.main-pills.main-pills-basic` › `.campaign-alfa.campaign-alfa-left.campaign-scroll`. Ancora: includes-da/object/pills-campaign-alfa-01.html, incluso da QUATTRO pagine — serv-online-pagamenti.shtml:168, landing.shtml:192, premium.shtml:177, scheda-default.shtml:529 — più la demo ui-elements-components.shtml:122.

[16/09] Nata per chiudere un blocco che era un SEGNAPOSTO (istanza di content/wrap=flat con lo slot container VUOTO, cioè i 100×100). Il campione è il CLONE della composizione viva di scheda-default. ⚠ Lo stesso giro ha smentito il censimento che dava banner-campaign a zero istanze: ne ha 28 su otto pagine, e a sbagliare era il predicato della camminata.

## content-showcase — `22639:137302`

[kit] `.content` › `.content-wrap` › `.container` › `.row` › col › `.main-pills` della vetrina. Ancora: includes-da/object/pills-light-showcase-left.html e -right.html.

[16/09] Nata per chiudere un blocco SEGNAPOSTO. Il campione è il CLONE della composizione viva di `brand`: content/wrap=flat › slot container › row › col-structure › Content › panel-showcase. La stessa ricetta rende in 12 posti (4 su brand, 8 su scheda-default); ri-puntarli è il passo successivo, dopo aver distinto le istanze autorate da quelle ereditate.

## hero-intro — `12357:2958`

[kit] #content-abstract.concept-a — core.css:8709; #content-abstract.concept-b — core.css:8718; .mode-promo — core.css:12939 e 12961. Markup: scheda-concept-a01…a06 e b01…b05 (11 pagine).

L'INTRODUZIONE (l'hero) delle pagine prodotto. Il «concept» è una proprietà di questa sezione e di nient'altro: nessuna regola .concept-a/.concept-b tocca i blocchi sotto.

ASSI, e perché sono due e non tre.
• concept = a | a-promo | b | b-promo. Rese complete e diverse (44 e 45 regole CSS). mode-promo NON è di concept A: nel kit sta su a06 (A) e su b05 (B), quindi è un modificatore che si incrocia coi concept.
• breakpoint = xs | sm-md-lg. Due sole bande: tutto ciò che varia DENTRO sm-md-lg è portato da variabili per modo (component/hero/*), e la variante serve dove cambia la STRUTTURA — a xs le colonne si impilano, e in A l'immagine va sopra il testo mentre in B va sotto (nel DOM: A usa push/pull, B no).
• contenuto (base | elenco | elenco-np | tabella | boxed) NON è un asse: è lo SLOT «Advantage». Come asse costerebbe 30 varianti.

L'IMMAGINE, che è la parte che si sbaglia. Nel kit «picture» è sempre position:absolute e .picture-wrap è alta 0 da sm in su: l'immagine non occupa spazio. In A la sua colonna è alta 1px e la sezione ha overflow:visible — il pallone sborda sopra e sotto. In B la colonna è alta davvero (min-height 290/356), la riga è align-items:stretch, la sezione ha overflow:hidden.
• A: quadrata, lato 340/375/500/526 (component/hero/picture/a-size), col cerchio celeste bg-circle-source.png, che è DEL COMPONENTE.
• A-PROMO: identica ad A da sm in su; a xs è un'immagine orizzontale 767×270 centrata, senza cerchio, con la sagoma ellittica in basso.
• B: vincolata in ALTEZZA (270/370/470, component/hero/picture/b-height) e ancorata in basso a −40; la larghezza segue in proporzione all'asset.

DUE COSTRUZIONI DA NON ROMPERE. «pic-holder» sta a y=−120 e «circle-holder» a y=−60: il loro padding-top è legato a una variabile per modo, ed è l'unico modo di far variare col breakpoint una posizione NEGATIVA. Cambiare quelle due y senza rifare le variabili sposta l'immagine a tutti i breakpoint.

SCELTE DICHIARATE. (1) La spartizione 7/5 delle colonne è la maggioranza del kit ma non è una proprietà del concept: 3 pagine A e 1 B usano col-lg-6 per il testo, e b05 usa 6/6. (2) Il fondo #EEF0FF di concept B viene da bg-color-custom-05: nel kit il colore è editoriale (5 pagine, 5 colori). (3) La sagoma ellittica a xs è bianca per lettera del kit (box-shadow …#fff): su fondo chiaro non si vede, ed è così anche nel kit. (4) .mode-img-{top,middle,bottom} (core.css:3312-3323) è dichiarato ma nessuna delle 11 pagine lo usa.

LO SLOT E LA CTA. Nel kit la CTA è una CELLA della stessa `.row` del contenuto, dentro `.abstract-advantage`: in `elenco` la riga è col-xs-12 col-md-8 (list-check) + col-xs-6 col-md-4 (prezzo, con border-md-left) + col-xs-6 col-md-12 (btn-container); in `base` contiene solo il bottone. Qui abstract-advantage contiene [SLOT «Advantage», btn-container] con gap 16.
Il contenitore NON ha padding proprio: misurato 0 su tutte e 11 le pagine. Il rientro superiore lo porta l'utility per pagina — pt-3 = 16 (elenco, elenco-np, tabella), pt-2 pt-sm-3 = 8/16 (boxed), niente (base). Per questo il 16 sta sul CONTENUTO dello slot.
Il contenuto dello slot è un ESEMPIO, non un componente: mette insieme List/Default (family=check) e advantage-detail-spec/contenitore (type=value, color=accent). L'impaginazione responsive dei riempimenti non è modellata: lavoro dichiarato in PIANO.md.

PERCHÉ TRE BANDE E NON DUE (07/08). La struttura cambia una volta sola, a sm. Resta una cosa: il `.btn.btn-responsive` è alto 36 a xs e sm e 52 da md. Quel valore si porterebbe con component/button/group/responsive-size legato per alias alla property Size, ma NON si può: un alias su una property VARIANTE rende dipendente dal modo il valore di TUTTE le altre property dell'istanza (misurato: Label Text torna al default del set alle altre bande). Da qui la terza banda, con Size letterale.
⚠ 07/08: clipsContent segue il kit — A ha overflow:visible (l'immagine sborda di 9px a lg), B ha overflow:hidden.

[colonne] L'asse morde solo a lg: a sm e md tutte e dodici le pagine rendono 310/434 e 401,66/562,33.
• 5+7 — default (a01, a02, a05, a06, b01, b02, b04, menu). A lg: 485/679 col gutter, 461/655 di contenuto.
• 5+6 — a03, a04. Cambia SOLO la colonna di testo: 485/582 col gutter. La riga NON si chiude — restano 97px vuoti, ed è il kit.
• 6+6 — b03, b05. 582/582 col gutter, 558+558+24 = 1140 = la riga.
Misurato dal DOM su 12 pagine × 3 larghezze il 13/08; 36 confronti su 36 a delta 0.

[asset dell'hero, DOM 29/08] La «picture» di Concept B cambia FILE col breakpoint, partizione xs | sm-md | lg: limitless-xs-02 (767x270), limitless-sm-02 (580x470), limitless-02 (580x470). I due 580x470 sono FOTOGRAFIE DIVERSE con la stessa scatola. Consumatori: b01 b02 b03 b04 menu. b05 fa storia a sé (content-abstract-promo-01, 940x471).

[concept=b-promo, 29/08] Su concept-b la classe mode-promo NON HA NESSUNA REGOLA CSS: le undici occorrenze in core.css sono scopate a concept-a. La differenza viene solo dal RAPPORTO D'ASPETTO dell'asset dentro il modello di B. Foto: 764,16x270 a xs (centrata: (390-764,16)/2 = -187,08), 738,42x370 a sm, 938x470 a md e lg. Quattro varianti clonate da concept=b, non un asse nuovo.
⚠ pic-holder è centrato con vincolo CENTER, che CONSERVA lo scostamento invece di ricentrare: la x si calcola sulla main e si VERIFICA sull'istanza — misurato, -206,58 sulla main dava -175,58 dove il kit vuole -175,08, e con -206,08 esce esatto.

CONTENUTO DI DEFAULT DELLO SLOT ADVANTAGE (04/09). Le quattro varianti b-promo portano template=base, note=true; le altre quattordici template=elenco. Non è un'incoerenza: b-promo ha UN consumatore, b05, e base+note è il suo template. Col default elenco la colonna di testo usciva 452 a sm e restavano 122px vuoti sopra la foto. Con base+note la riga torna al min-height (290 a sm, 356 da md).

## hero-homepage — `3657:96423`

Carosello hero della homepage. Ancora: #content-abstract-hero (core.css:6944-6950), incluso da home.shtml, landing.shtml, milano-cortina.shtml, banner.shtml e iniziative/premium.shtml. ⚠ I 16px sotto NON appartengono al componente: il kit li mette come margin-bottom, cioè FUORI dal border box, e la regola è top-level. Fino al 01/08 erano modellati come paddingBottom a lg/md/sm: valore giusto, portatore sbagliato. La spaziatura spetta alla COMPOSIZIONE DI PAGINA.
@ancora sel=".hero-h-scroll-element" pagina="/pages/posteit/banner.shtml"

FRECCE DEL CAROSELLO — perché sei varianti e non quattro (12/08). Le frecce (.hero-arrows .slick-prev/.slick-next, 36x36, left/right 8, top 40) NON seguono i breakpoint: core.css:7474-7492 le spegne in TRE finestre strette subito sopra ogni soglia, col commento dell'autore «Custom cutopoint banner hero (50px limit for left arrow)». Misurato dal DOM su banner a 12 larghezze:
  ≤767 (xs) frecce SÌ, y 462 · 768-818 NO → variante sm (818) · 819-991 SÌ, y 177 → sm-wide (991) · 992-1042 NO → md (1042) · 1043-1199 SÌ, y 192 → md-wide (1199) · 1200-1250 NO → NON modellata (nessun frame di pagina cade qui) · ≥1251 SÌ, y 202 → lg (1432).
La variante col nome nudo della banda è quella che rende alla larghezza di default del modo (tech/viewport/default-width: 768, 1024, 1334).

## hero-content-double — `15631:5930`

Carosello editoriale doppio di hub-content. Rappresenta #carousel-hero-double / content-hero-double-01.html.
@ancora sel="#carousel-hero-double" pagina="/pages/posteit-area/hub-content/hub-scheda.shtml"
[kit] incluso da UNA pagina sola. È il carosello di BOOTSTRAP (.carousel), non slick: l'unico del kit, e la ragione per cui la transizione dura 0,6s dove slick sta a 0,5/1s.
⚠ Gli indicatori .carousel-indicators sono sr-only (clip: rect(0,0,0,0), height: 1px): il kit NON li dipinge.

[auto-layout] Tutte e quattro le varianti convertite il 07/09 (prima erano a coordinate). La ricetta viene dai margini del kit:
• radice = il `.item` della slide, ed è il nodo che DIPINGE il fondo. padding-top 32 su tutte le bande (core.css:8868); padding-bottom 80 a xs (:13530) e 96 a sm (:14004). A md e lg l'altezza viene da .carousel-double .carousel-obj { height: 21.938rem } (:8875) più i suoi 32/32: radice ad altezza FISSA e padding-bottom 0.
• carousel-wrap: padding-bottom 8 = il margin-bottom del «p» di corpo (core.css:7795).
• eyebrow-wrap e heading-wrap sono involucri MONOFIGLIO che portano un margine ciascuno — 8 il p.h6, 24 la h2 — perché in auto-layout un itemSpacing è uno solo per contenitore. ⚠ NON si sciolgono: un censimento degli involucri monofiglio li propone per la rimozione, e toglierli perde il margine. A md e lg l'occhiello non c'è (hidden-md hidden-lg).
• carousel-control-wrap è ABSOLUTE con vincolo MAX: nel kit è position:absolute; bottom:2.25rem (core.css:8860), 36 dal fondo a tutte le bande.
• Media panel modella .carousel-obj-sublayer, padding 30px 20px (:8881); scatola DERIVATA dall'immagine.
• A sm le due colonne si impilano e il gap 32 è la somma di due margini che non collassano: 24 di .carousel-wrap (:13530) più 8 di .carousel-obj (:14004). A md e lg il gap 121 a lg viene dal col-lg-push-1.

[verifica] Conversione neutra per costruzione: geometria riletta nodo per nodo, identica su tutte e quattro le varianti; cancello delle 204 altezze con le quattro impronte identiche al baseline.
