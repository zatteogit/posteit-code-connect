# Action — descrizioni tecniche archiviate (19/09)

> **Blocchi condivisi.** Tre testi ricorrevano identici su `button-solid`, `button-default` e
> `button-default_on-color`: sono riportati una volta qui in testa e richiamati nelle voci.

## [A] «Is Link» — BOOLEAN non visiva

BOOLEAN NON VISIVA, default true — ripristinata il 02/09 dopo che era sparita da tutti e cinque i set che la dichiaravano. NON HA UN NODO CHE LA REFERENZIA, ed e' voluto: la legge solo il template Code Connect (`instance.getBoolean('Is Link')`), che con true emette «a href» e con false «button type=button». Misurato il 05/08 su 23 combinazioni di classe × 4 larghezze: 22 su 23 rendono identiche sui due tag, quindi non e' un asse variante. Nel kit entrambi i tag sono di produzione (199 «a» contro 73 «button», e su .btn-cta il «button» e' maggioranza); l'unica eccezione e' .btn-overlay, che non dichiara background e su «button» lascia passare il buttonface dell'UA. ⚠ Un censimento delle «property orfane» la trova per costruzione e propone di cancellarla: e' probabilmente cosi' che e' andata persa. Senza, getBoolean torna undefined e il template emette SEMPRE «button» — difetto silenzioso, perche' il markup resta valido.
[10/09 · carrier] Figma NON pubblica un componente con property senza nodo («Unused properties»): il frame «Is Link · carrier per Code Connect» — 0×0, assoluto, senza fill, bloccato — esiste solo per portarla. Non e' un pezzo dell'elemento: non toccare, non misurare.

## [B] I TRE CASI DEL KIT per `.btn-default` (CSS, 15/08, core.css 10057-10085)

  1. `.btn-default` e `.mode-light .btn-default` → color #0047bb (BLU)
  2. `.concept-b:not(.mode-dark) .btn-default` e `.panel-cards-trendy:not(.mode-dark) .btn-default` → color #1a1c1e (NEUTRO)
  3. `.mode-dark .btn-default` → color #ffffff (BIANCO)
A decidere non e' il bottone: e' l'ANTENATO.

## [C] Full Width At Xs

Ancora: .btn-xs-expand (core.css:13477, dentro @media (max-width: 767px)). Il kit da' al bottone width:100% + text-align:center + display:block e azzera i margini con !important. Vale SOLO a xs: da sm in su lo stesso bottone hugga (misurato su form-privacy: 390/390/390 a xs contro 201,8/109,69/248,5 a sm-md-lg). In Figma il portatore e' il layoutSizingHorizontal del nodo «wrap», cioe' quello che DIPINGE la pillola. E' un asse VARIANTE e non una BOOLEAN perche' una BOOLEAN di componente pilota solo «visible»: il sizing non e' esprimibile altrimenti. E' ortogonale a Size: il kit combina .btn-xs con .btn-xs-expand. Consumatori nel kit, censiti sul RESO: form-01 (3), form-02 (1), form-privacy (3), vol-01 (2). Fino al 27/08 esisteva una property BOOLEAN omonima, ORFANA, sostituita da questo asse.

## [D] TIER (misura del 02/09, direttiva utente)

Building block, non componente pubblico: sui 51 frame di pagina campionati ZERO istanze sono composte direttamente in pagina — tutte stanno dentro un .btn-container oppure dentro un wrapper grezzo che ne porta il nome. L'utente lo INSERISCE nello SLOT di un componente: e' la definizione di building block.

---

## button-solid — `9175:59572`

Vedi [A], [C], [D]. Bottone pieno: Type=primary/.btn-primary (core.css:10043), secondary/.btn-secondary con fondo #fff (10050). Taglie: default=.btn (52), xs=.btn-xs (36, padding pill-inline=20).

⚠ Il suffisso «/on-light» nel nome era un residuo e diceva il falso: la famiglia rende su fondo chiaro E scuro, e a decidere e' il modo della collection Theme.

FONDO SCURO — non e' una famiglia, e' un TEMA. Il kit non ha classi «on light» e «on dark»: ha le STESSE classi la cui vernice la commuta un ANTENATO .mode-light / .mode-dark (core.css 10069-10086, 10111-10123, 10146-10192, 10260-10275). In Figma quell'antenato e' la collection Theme: si pinna il modo sul contenitore, non si sceglie una variante.

Contratto misurato dal DOM (landing, 1334 — stesse classi, due antenati diversi):
  .btn-primary chiaro: fondo #0047BB, bordo #0047BB, testo #FFF, svg #FFF — SCURO: fondo #FFF, bordo #FFF, testo #0047BB, svg #0047BB ← si INVERTE
  .btn-secondary chiaro: fondo #FFF, bordo #0047BB, testo #0047BB — SCURO: fondo trasparente, bordo #FFF, testo #FFF
  .btn-default chiaro: fondo/bordo trasparenti, testo #0047BB — SCURO: testo #FFF
  hover/active in scuro: primary e secondary tornano al fondo #4270E4 con testo bianco; .btn-default in scuro ACQUISTA un bordo #FFF su hover/focus/active (core.css:10260-10275).

RIPPLE (core.css:712-752, iniettato da poste-it.js:560-594 su mouseup). Anello 140x140, bordo 20, raggio 140, opacity 0 a riposo — si vede solo durante i 1100ms di pulse. Colore: .ripple base = #FFF a ENTRAMBI i temi; solo .btn-default » .ripple vale #4270E4, che diventa #5D5E61 dentro .concept-b/.panel-cards-trendy non scuri e #FFF sotto .mode-dark. Il JS lo esclude da .btn-cta, .btn-link, .back-side-panel, [disabled] e [readonly].

@ancora sel=".btn.btn-primary, .btn.btn-secondary" file="assets-da/core/css/core.css" righe="10043-10275"

NOME (02/09). «solid» non e' una classe del kit: e' il tratto che accomuna .btn-primary e .btn-secondary, gli unici due .btn con un fondo dipinto. Si chiamava «button/default», nome che appartiene a .btn-default (234 occorrenze).

## button-default — `9175:60198`

Vedi [A], [B], [C], [D]. [kit] `.btn [.btn-xs] .btn-default` — il bottone testuale nel caso BASE: sfondo e bordo trasparenti, metriche da bottone, etichetta blu #0047bb. Questo set e' il caso 1 di [B]. Rinominato il 15/08 da `button/text/on-white`.

RIPPLE: l'anello e' legato a Theme/component/button/ripple — #4270E4 chiaro (core.css:742), #FFF scuro (:751).

[Has Label] BOOLEAN non strutturale, default true. Il kit nasconde l'etichetta di un .btn-default con un'utility responsive (hidden-xs, hidden-md) o con sr-only: 31 casi misurati sul markup, 7 responsive e 24 sr-only. Senza questa property il caso si modellava con button-icon, la cui ancora e' .btn-cta — un'ancora falsa. ⚠ Il margine dell'icona (ms-1 / me-1, 4px) NON si esprime con un valore solo: con l'etichetta accesa e' il gap fra i due, spenta diventa padding del wrap.

ASSE «Padding»: porta il PADDING ORIZZONTALE, non un margine, e a sceglierlo e' anche la POSIZIONE.
  .btn-xs.btn-default:not(.btn-cta) = 2px 0 (core.css:9967) → «none»
  .btn + .btn-xs.btn-default:not(.btn-cta) = 2px 4px (:9974, regola sul FRATELLO ADIACENTE) → «adjacent»
  .btn-responsive.btn-default = 2px 8px nelle bande chiuse xs e sm (:13494 e :13705) e 2px 24px da md → «responsive»
Le tre varianti misurano 76 / 84 / 92 con la stessa etichetta. ⚠ RINOMINATO il 09/09: l'asse si chiamava «Margin» e il valore «default» oggi si chiama «adjacent». Non e' l'utility m-0: misurato il 06/09 sui 260 .btn-default non-link resi dal kit, m-0 sta su 12 dei 164 a padding 0 e su 0 dei 64 a padding 4. Solo «responsive» emette una classe (.btn-responsive), che nel kit SOSTITUISCE .btn-xs: 13 occorrenze, zero con btn-xs. Ripartizione verificata il 06/09 contro il kit, join per coordinate sui 204 frame: 177 coppie, zero divergenze, larghezze entro 1,5px.

## button-default_on-color — `9225:20778`

Vedi [A], [B], [D]. [kit] `.btn [.btn-xs] .btn-default` dentro `.concept-b` o `.panel-cards-trendy`: stesse classi del caso base, etichetta neutra #1a1c1e. La differenza la fa l'antenato, non una classe sul bottone. E' il caso 2 di [B].

⚠ IL NOME «on-light» ERA INVERTITO: `.mode-light .btn-default` rende blu, cioe' il caso 1. E «on-dark» non sarebbe giusto: quel nome appartiene al caso 3. Il nome deve dire l'ANTENATO — concept-b e card trendy — non una superficie.

RIPPLE: #5D5E61 costante (color/neutral/40) — ramo .concept-b:not(.mode-dark) (core.css:746).

⚠ CORREZIONE 27/08 — «Il caso 3 non e' modellato in Figma» era FALSO, ed e' costato un difetto su due pagine. Etichetta e icona sono legate a Theme/text, che vale #1A1C1E in light e #FFFFFF in dark: il caso 3 si ottiene pinnando Theme = dark sul contenitore.
IL DIFETTO CHE L'HA NOMINATO (commento «questo dovrebbe essere bianco»): su b01 e menu — le due sole Concept B con mode-dark — le 8 istanze portavano un LEGAME D'ISTANZA verso interaction/label-on-fill e interaction/icon-on-fill, che in dark valgono #0047BB: sono i token del bottone PIENO. Riallineate al token della main. » Un legame d'istanza divergente NON compare in `overrides`: si vede solo confrontando l'id della variabile fra istanza e main. Ed e' la terza volta in questo file.

STATI, misurati dal DOM su b03@1334 (28/08) e confermati dal CSS: enabled = etichetta Theme/text, bordo TRASPARENTE · hover = BORDO 1px Theme/text (core.css:10238-10246) · pressed = IDENTICO A HOVER, perche' il blocco :active (:10248-10258) dichiara le stesse due righe. E' un fatto del kit.
⚠ CORRETTO IL 28/08: Figma modellava l'hover con una SOTTOLINEATURA e lasciava pressed identico a enabled. Due difetti in uno. Il bordo c'era gia' a opacity 0, quindi accenderlo non sposta un pixel.

ASSE «Padding»: come il gemello, ma senza il terzo valore «responsive»: i consumatori vivi di questa famiglia non portano .btn-responsive.

## button-icon — `9175:59885`

Bottone di sola icona: ancora .btn.btn-cta (core.css:10011-10021).
Type: primary = .btn-primary (fondo #0047BB, glifo bianco) · secondary = .btn-secondary (fondo bianco, bordo e glifo #0047BB) · tertiary = .btn-default (fondo e bordo trasparenti, glifo #0047BB).
Size — TRE taglie, la terza misurata il 05/09 componendo ui-elements-form:
· default = 52x52, padding .125rem .813rem (core.css:10011)
· responsive = 36x36, e' .btn-cta.btn-responsive, padding 2px 5px (core.css:13501 a xs, :13712 a sm). Sono BANDE CHIUSE: da md torna a 52. Si monta legando Size a component/button/icon/responsive-size — mai a component/button/group/responsive-size, che risolve xs e darebbe 30.
· xs = 30x30, e' .btn-xs.btn-cta oppure .btn-xxs.btn-cta: il kit le dichiara NELLO STESSO BLOCCO (core.css:10019-10021).
In Figma l'altezza viene dal padding e non dall'interlinea: wrap esterno 2 piu' wrap interno 11 / 3 / 0, piu' il tratto di 1px incluso nel layout. Il kit ci arriva per un'altra strada — padding-y 2 piu' la line-height — e la scatola coincide.
Vedi [A] per «Is Link».
Icon Type (12/09). Il kit mette NOVE glifi distinti su un .btn-cta — censiti 120 elementi in 18 file, zero senza glifo — quindi la property e' OBBLIGATORIA e non ha un Has Icon. Default 019a-plus-m, che da solo copre l'83%. Fra i valori preferiti ci sono otto dei nove; il nono, 007b-expand-less-m, non ha istanze in questo file e quindi non se ne puo' leggere la key.

## [E] Gap fra etichetta e icona in coda (blocco condiviso da link e title-link)

Censimento kit-side su 988 «.btn» con icona, 50 pagine × 414 e 1334 (scratchpad/btn-icona-pos.json). «.btn .icon» dichiara «margin-right: .25rem» (core.css:9998), ed e' una REGOLA DI CLASSE, non un'utility. La stessa dichiarazione rende due cose opposte secondo dove sta l'icona:
  · in TESTA il margine E' il gap fra icona ed etichetta — 4 su 581 casi su 581: «itemSpacing: 4» sulle varianti «leading» e' corretto;
  · in CODA il margine cade DOPO l'icona — gap 0 e coda 4 su 108 casi su 141.
I 33 casi a gap 4 sono i consumatori che scrivono «ms-1» sullo span dell'icona (17 nodi, di cui 7 con .btn-link). Resta OVERRIDE D'ISTANZA.
Modellato con itemSpacing 0 sulla radice delle varianti «trailing» e paddingRight 4 sull'icon-wrap, portato a HUG (24 → 28). Il totale NON cambia — 33 + 28 = 33 + 4 + 24 — quindi la scrittura e' render-preserving.
⚠ NON rimettere itemSpacing 4: il totale tornerebbe identico e l'etichetta uscirebbe 4px piu' a sinistra ogni volta che il blocco e' allineato a destra — invisibile a ogni cancello numerico.
⚠ E l'icon-wrap va tenuto HUG: con FIXED 24 il paddingRight non allarga il wrap, STRINGE l'icona (il glifo esce a x = −2).

## link — `9187:15713`

Vedi [A], [D], [E]. [kit] .btn.btn-xs.btn-default.btn-link — core.css:10322 (.btn-link azzera padding e raggio di .btn-xs.btn-default e fissa height 1.5rem). Comprende .stretched-link (myposte/index, conti, carte), che aggiunge un ::after TRASPARENTE esteso alla card: area di click, non resa.

STATI, misurati dal DOM su carte@1334 (controllo positivo .list-arrow li a: OK): enabled #0047BB senza decorazione · hover #4270E4 + underline · pressed #00297A senza underline · focus = colore enabled + underline + anello 3px #E47701. L'ICONA non cambia colore in nessuno stato: per questo icon/hover e icon/pressed aliasano lo stesso primitivo di icon/enabled.

⚠ RESIDUO DICHIARATO: la decorazione del testo non e' per variante su questo set. Le etichette hanno lo stesso nome di layer e Figma propaga la modifica alle varianti sorelle (misurato: UNA scrittura di setTextStyleIdAsync su UNA etichetta cambia tutte e sei). Conseguenze: (1) la underline di hover NON e' rappresentabile, e la variante hover si distingue per il solo COLORE; (2) lo stato «focus» e' stato costruito e poi RITIRATO. La via d'uscita e' a pagamento: rinominare il layer nelle varianti rompe la propagazione, ma rompe anche la conservazione degli override al cambio di variante (Figma li ritrova per NOME).

PADDING ORIZZONTALE = 0, valore del kit per 539 casi su 544 (censito il 08/09 dal DOM, 50 pagine × 414 e 1334). La regola base .btn.btn-link AZZERA il padding; il «padding: 2px 4px» compare SOLO dove il link ha un .btn come fratello adiacente (core.css:9974). Correlazione perfetta nei due versi. Percio' il padX 4 e' un OVERRIDE D'ISTANZA: i consumatori sono TRE nodi in tutto il kit — bacheca «Elimina», ui-elements-form «Quid nostrur», menu «Le tue prenotazioni». ⚠ NON serve un asse «Margin» come su button-default: li' i casi erano 64 su 260, qui 3 su 544. Il padding VERTICALE (2px) non si modella: l'altezza e' 24 fissa (border-box).

## title-link — `18625:592`

Vedi [A], [D], [E]. [kit] a dentro h3.cards-text-heading — core.css:9073 (margin-top 0, color inherit), :9083 (.icon alta 1.75rem). Il corpo 20/30 Semi Bold NON viene da una classe della card: e' la regola base di h3; il blu viene dalla regola generica «a» e l'hover da a:hover (#4270e4 piu' underline, core.css:153). Markup: cards-default-icon-0N.html, cards-reactive-0N.html e altri undici include con .cards-text-heading.

PERCHE' NON E' link. Quella famiglia modella «.btn.btn-link», che azzera padding e raggio e fissa height 1.5rem = 24: scatola 24, corpo 16/24. Questo e' un «a» dentro un h3 senza classi .btn: scatola 30, corpo 20/30. Due ancore diverse, due famiglie.

MISURE (DOM, cerca-spedizioni a 414 e 1334, identiche): h3 20/30 peso 600 con margin-bottom 8, line box 30,55; l'«a» inline 20/30 #0047BB senza decorazione; lo span.icon inline-block 24x28. In Figma la riga esce 30: i 0,55 sono il pavimento della scatola di un TEXT.

STATI: enabled #0047BB · hover #4270E4 con UNDERLINE (stile heading/small-hover) · pressed #00297A. ⚠ La propagazione dello stile fra varianti sorelle — che su link aveva reso l'underline non scrivibile — su questa famiglia NON avviene: verificato.

## link-icon — `10757:251`

Vedi [D]. Link con la sola icona: «a href title» › «span class="icon icon-black"» › «svg», senza nessuna classe .btn. Ancora: cards-default-appuntamento-up.html:29,37,45 — TRE occorrenze nel kit, e tre sono le istanze in Figma, tutte dentro pattern/card/appointment/office. Non e' un button-icon: quello emette .btn.btn-cta e ha padding, fondo e stati da bottone; qui l'ancora e' un anchor nudo di 24x24 dentro un li di ul.list-inline. Il nome accessibile arriva dal «title» dentro l'svg piu' il title dell'anchor.
[05/08] RI-ANCORATO: era un ghost (parent: null) con 3 istanze vive — un componente consumato che nessuna page ospitava.
@ancora sel=".list-inline a » span.icon-black" pagina="/pages/posteit-area/appuntamenti/appuntamenti-home.shtml"

## link-lever — `11696:282`

Vedi [D]. [kit] Pillola-filtro a.link-lever — core.css:5913-5951. Selettore a scorrimento orizzontale dentro ul.list-inline-basic in .scroll-content-x: selettore di conto (conti.shtml:82-103), di carta (carte.shtml:85-102), filtri della bacheca (bacheca.shtml:92-111), filtri dell'hub (hub-indice.shtml:97-108) e categorie di brand.shtml:228-248. 5 pagine di PRODUZIONE.

MISURA (08/08, DOM su conti.shtml a 4 larghezze). Il kit rende la pillola alta 31,266 in flusso: bordo 1 + padding 0,125 + interlinea 29,008 + padding 0,125 + bordo 1. In Figma il RENDER e' 31,25 — esatto a 0,016 — ma la SCATOLA e' 29,25, perche' lo stroke e' OUTSIDE e uno stroke esterno dipinge senza partecipare al dimensionamento. L'aspetto e' corretto, il contributo al flusso e' corto di 2. Conta solo dove la pillola viene impilata; nel kit sta in una riga orizzontale, quindi non morde. Per farlo tornare servirebbe INSIDE piu' il peso dello stroke sui quattro padding — ma allora link/lever/padding-y smetterebbe di voler dire «padding», e sono 34 istanze vive.

⚠ DIFETTO DEL KIT DA SEGNALARE: .link-lever dichiara «padding: 0.125px 1.25rem» — px, non rem (core.css:5919). La regola gemella dello switch dice 0.125rem (:5848). Il refuso rende: il padding verticale e' 0,125px invece di 2, e Figma lo riproduce perche' il criterio e' cio' che il kit RENDE.
link/lever/line-height portato da 29,008 a 29 l'08/08: 1.813rem e' l'arrotondamento di 1.8125rem = 29px.

## button-group-chip — `9187:14817`

Gruppo di chip: Selection=single = Radio switch (esclusiva), Selection=multiple = Checkbox switch (additiva). Markup: label.switch » input + span.lever (pills-light-genericform-otherelements.html:334 e :447).
@ancora sel=".container-switch" pagina="/pages/posteit-area/private/myposte/bpol/conti.shtml"
PAGINA DELL'ANCORA CORRETTA IL 06/08 (il selettore era gia' giusto). Puntava a cerca-mappa.shtml, dove pero' il gruppo e' dentro un carosello: le classi rese sono «m-0 p-0 container-switch slick-initialized slick-slider», la larghezza segue lo slider e fa 238-515-680-850 alle quattro bande — e da quel fluire veniva il verdetto «il kit cambia col breakpoint».
MISURATO sulla resa canonica (conti.shtml, stesso selettore, niente slick): 130,09 × 59,02 IDENTICI alle quattro larghezze. NESSUN ASSE BREAKPOINT SERVE.
La lezione: un selettore giusto su una pagina sbagliata da' una misura sbagliata. La pagina fa parte dell'ancora quanto il selettore.

## .button-group-chip-single — `18462:10174`

Chip esclusiva (radio .switch/.lever). Sul RADIO il kit non inietta mai il ✓: la spunta e' del checkbox (core.css:5884, scopata a input[type=checkbox]).
shape=round = .switch.switch-round (core.css:5871): min-width 35,04, padding 2, testo centrato, nessuna icona.
Geometria del kit (DOM su ui-elements-form alle quattro larghezze — NIENTE varia col breakpoint): altezza 35,02 · padding 2/20 · raggio 30 · bordo 1px #0047BB · testo 14/29,008 peso 600. Base bianca con testo blu; :hover pieno #4270E4 testo bianco; :checked pieno #0047BB testo bianco (core.css:5843-5911).
ICONA GUIDA — «Has icon», di default SPENTA. Il kit ha entrambe le forme e le nomina nello showcase. Nelle pagine di produzione (cerca-mappa, cerca-risultati) le chip NON hanno icona: 125 consumatori su 125 la volevano spenta. Quando c'e': svg 24x24 con margin-right 8 (gap 8, non 4), fill = il colore dell'etichetta. Il glifo e' EDITORIALE per istanza (048a-savings-m, 067a-redeem-m, 070a-local-shipping-2-m).
@ancora sel=".switch input[type=radio] + span.lever" righe="5843-5911"
🔓 PUBBLICO dal 28/08 — il punto iniziale e' stato tolto: il punto vuol dire interno, e questo non lo e' (sulle 50 schermate: 3 o 9 chip, un numero che cambia da pagina a pagina e che lo autora chi compone). ⚠ Le due righe «[pubblicazione] Nome CON punto iniziale…» e «NOME (02/09)» sotto erano residui contraddittori rimasti in coda.

## .button-group-chip-multiple — `9187:14846`

Chip additiva (checkbox .switch/.lever): come la single, piu' il ✓ da selezionata.
CHECKED — e' una sostituzione, non un'aggiunta. Il kit SPEGNE l'icona guida quando il checkbox e' spunto (core.css:5908) e mette il ✓ al suo posto.
IL LATO DEL ✓ E' LA CLASSE .switch-right, quindi un valore dell'asse e non uno stato:
  Checked=left  → padding-left calc(3.5rem − .5px) = 55,5, ::after a left 20 (core.css:5881-5896)
  Checked=right → .switch.switch-right, padding-right 55,5, ::after a right 20 (:5899-5907)
Il ✓ e' 24x24 a top 4, asset 010a-check-m-neutral100.svg. Qui e' NEL FLUSSO con gap 11,5: 20 + 24 + 11,5 = 55,5, la stessa aritmetica del padding del kit.
Censimento kit (26/08): .switch checkbox :checked 2 (solo la demo) · .switch-right checkbox :checked 2 (demo + cerca-mappa-risultati) · .switch radio :checked 2 (demo) · .switch-round radio :checked 2 (carte, conti). Il ✓ non varia col breakpoint.
State=hover su una variante selezionata rende come enabled: .switch input:checked + span.lever (core.css:5864) vince su .lever:hover (:5857) per ordine di sorgente a pari specificita'.

## .ripple — `19417:23`

[kit] span.ripple — l'anello che si espande dal punto in cui si rilascia il mouse su un .btn.
⚠ E' UN ELEMENTO DI RUNTIME: nel markup non esiste. Lo crea il JS al mouseup e lo rimuove dopo 1500 ms — poste-it.js:560-594, che lo appende al .btn con left/top presi dal punto del click.
ANCORA. core.css:712 — 140x140, raggio 140, position absolute, margin −70/−70 (CENTRATO sul punto del click), opacity 0 a riposo, border-style solid e border-width 20: e' un ANELLO, non un disco. Animazione «pulse», 1100 ms, cubic-bezier(.165,.84,.44,1), una sola iterazione; anima anche il border-width, da 20 a 0.
COLORE — quattro casi, default bianco: core.css:712 bianco a ogni .btn; :742 #4270E4 sul solo .btn-default; :746 #5D5E61 dentro .concept-b o .panel-cards-trendy non scuri; :751 bianco sotto .mode-dark.
DOVE NON C'E'. Il JS esclude .btn-cta, .btn-link, .back-side-panel e ogni bottone disabled o readonly. In Figma si vede come assenza dell'anello sulle varianti State=disabled, su link e su button-icon: e' fedele.
