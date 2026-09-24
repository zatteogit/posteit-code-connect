# Feedback — descrizioni tecniche archiviate (19/09)

## box-message-default-large — `2228:19467`

Box messaggio grande — ancora .box-messages.box-messages-large, core.css:11281-11397 e :11341.
FORMA (DOM di ui-elements-form a 414·768·1024·1334, 05/09): padding 24/56, bordo 1px, raggio 8, COSTANTI alle quattro bande; h3 20/30 semibold, poi il .box-body con margin-top 20 (qui e' il GAP del wrap); icona tonda .icon-round 32×32 assoluta a left 1rem / top 1.35rem del PADDING box (17 e 22,6 dal bordo esterno), close 24×24 a right/top 1.35rem.
CORPO = SLOT. Nel kit il .box-body contiene un «p» OPPURE una «ul» di sei voci, piu' un .btn-container con uno o due .btn — quattro contenuti diversi su quattro consumatori, cioe' contenuto e non varianti. Il gap 16 dello slot e' il mt-3 del .btn-container.
⚠ L'ASSE «breakpoint» E' STATO TOLTO IL 05/09: aveva UN SOLO VALORE («sm»). Nessuna proprieta' di questo box dipende dal breakpoint — l'unica regola responsive che tocca .box-messages e' il margin-bottom, che i consumatori scavalcano con mb-3. Un asse che dichiara una responsivita' che il componente non ha e' peggio della sua assenza.
⚠ DEBITO: quattro property «Corpo», una per variante. createSlot() conia un id nuovo a ogni chiamata e dal Plugin API non c'e' modo di farne condividere una fra varianti costruite a mano — stesso debito di panel, banner-campaign e button-group. A runtime non costa niente; costa in lettura.
Ancora SOLO-VETRINA: il kit non rende questo elemento in nessuna pagina di produzione, e va detto. Resta un'ancora valida — la direttiva del 04/08 dice che tutto cio' che il kit rende, demo comprese, va modellato.
@ancora sel=".box-messages.box-messages-large" pagina="/pages/ui-elements-form.shtml"

## box-message-default-medium — `2228:20499`

`.box-advice.box-messages.box-messages-medium` — core.css, padding 24/56, bordo 1px.
⚠ IL PADDING ORIZZONTALE DEL `wrap` E' 44, NON 56, E NON E' UN ERRORE. Dentro il box il kit apre una .row con margin 0 −12 e divide in colonne (col-xs-12 col-sm-8 col-md-9 per il testo, col-sm-4 col-md-3 per la CTA); ogni colonna restituisce 12+12 di gutter. Figma non sa fare margini negativi, quindi il gutter si toglie qui (56−12 = 44) perche' «Txt + CTA» valga la RIGA. I bordi esterni tornano a 56 da soli. Chi rimette 56 sul wrap fa uscire il testo 8px troppo largo a sm e 6 a md.
@ancora sel=".box-advice.box-messages.box-messages-medium" css="core.css:11314-11354"

05/09 — AGGIUNTE «success/md/has-CTA=false» e «info/md/has-CTA=false», che mancavano e servono a ui-elements-form da md in su. Clonate dalle gemelle sm: per has-CTA=false le due bande sono identiche alla cifra (74 di altezza, gap 24, wrap 24/44).
RINOMINATO «ico» in «close» sul nodo di radice delle nove varianti has-CTA=false.
⚠ has-closing-btn e' dichiarata sul set e INERTE sulle dodici varianti has-CTA=true, che il nodo close non ce l'hanno. Nel kit i due box con la CTA (danger, warning) non hanno il close, mentre i due senza CTA (success, info) ce l'hanno: la combinazione CTA + close il kit non la rende mai.

IL 9/3 DI BOOTSTRAP, CORRETTO (06/09) — e perche' il modello ha DUE nodi per colonna. La riga «Txt + CTA» divide con layoutGrow 3 ⇄ 1 (2 ⇄ 1 a sm), e Figma quel peso LO ONORA: la nota precedente diceva «spartisce il libero in parti uguali» ed era falsa. Cio' che il motore esclude dalla ripartizione e' il PADDING ORIZZONTALE PROPRIO di ogni figlio FILL. Misurato su un clone della variante md:
  padding txt/col 12/12 · 12/12 → 693/247 (Bootstrap 705/235) · 0 · 12/12 → 687/253 · 12/12 · 0 → 711/229 · 0 · 0 → 705/235 ✓
Le due basi devono essere ENTRAMBE zero, quindi il gutter deve uscire dal nodo che porta il layoutGrow. Da qui i due nodi per colonna. Reso: sm 626,667 ⇄ 313,333, md 705 ⇄ 235.
⚠ LA COLONNA DELLA CTA E' «HUG» IN VERTICALE: nel kit .row e' un blocco con colonne flottanti e l'altezza e' il MASSIMO delle due; a lg con una riga di testo a dettare e' la CTA (bottone 36) contro la colonna di testo (32). Con la colonna CTA in FILL quel massimo non puo' venire da lei: il box usciva 82 dove il kit da' 86, col bottone ritagliato. Verifica: box a lg 86 ⇄ 130 e a md 106 ⇄ 154; ui-elements-form da Σ 51,84 a Σ 2,10. Chiude RESIDUI §43 e §54, che descrivevano lo stesso difetto con conclusioni opposte.

## box-message-default-small — `2230:23164`

`.box-advice.box-messages.box-messages-small` — core.css:11306 (base) e :11399 (small).
Fondo BIANCO, bordo 0, raggio 8, min-height 3.35rem = 53,6, padding .5/.5/.5/3.15rem = 8/8/8/50,4. Il `state` cambia SOLO l'icona: la regola -small viene dopo .box-messages.box-info|warning|danger|success a pari specificita', quindi vince e azzera bordo e fondo di stato.
NIENTE OMBRA. Il blocco box-shadow di .box-messages-small e' COMMENTATO nel CSS (core.css:11402-11409), e il DOM lo conferma su tutte e cinque le pagine del kit alle quattro bande. La ricetta della superficie NON si applica qui.
IL QUADRATINO DELL'ICONA (.icon.icon-small-square, core.css:7898): 32x32, padding 0.205rem = 3,28, border-radius 20% — cioe' 6,4 su 32, non il raggio 4 del sistema — e glifo 24. Fondo per stato (core.css:11420-11453): info #DAE2FF, warning #FFF0E5, danger #FFE9E5, success #EFF9EC; glifo #0047BB / #DF7400 / #BA1B1B / #006D36.
⚠ Ogni variante porta ancora 1-2 VECTOR sciolti sotto l'istanza dell'icona, residui di quando il glifo non era un'istanza: sono visible false e non disegnano.

## .box-message-default-small-icon — `2228:16829`

Icona quadrata di stato del messaggio PICCOLO. È esclusiva di box-messages-small: large e medium usano l'icona TONDA (icon-round-{tone}), quindi il nome porta la forma del consumatore.
[kit] .box-messages.box-messages-small .icon.icon-small-square.icon-square-{tone} — core.css:11414-11454; glifi sprite 003a-error-m · 004a-warning-m · 006a-success-m · 005a-info-m (pills-light-genericform-message.html righe 288-338).
⚠ Incoerenza VOLUTA del kit riprodotta: il fondo info è #dae2ff, non la tinta chiara degli altri tre toni.
[consumatori, 18/09 — RESIDUI 111 chiusa] Aveva ZERO consumatori perché box-message-default-small ridisegnava la stessa icona in un FRAME a mano. Le quattro varianti di quel set istanziano ora questo atomo. E NON serve un asse size: nel kit le due taglie sono due CLASSI diverse sullo stesso posto.

## outcome — `2438:28389`

[kit] #content-outcome — core.css:4782. Markup: pills-light-genericform-esito.html, incluso in form-esito-01.shtml:66-79. h1.h2, illustrazione di conferma, testo e un solo gruppo CTA orizzontale governato da has-cta. Il kit pubblica solo l'esito positivo: nessuna illustrazione di errore in assets-da/app/generic/img/.
[illustrazione] Il kit rende «img.mt-2.mb-4» a 161x141 alle quattro bande, e il PNG NON ha bordi trasparenti. L'illustrazione di library «Operazione - Completata - C» e' la stessa (diff medio 4,06 per pixel) ma ha un canvas 202,69x141 con l'inchiostro a 142,1x125,25. I due RAPPORTI D'INCHIOSTRO sono 1,1345 (library) e 1,1418 (kit): differiscono dello 0,64%, quindi non possono combaciare su tutti e due gli assi.
⚠ Il frame «img» dentro img-wrap NON e' un involucro da sciogliere: e' la scatola dell'elemento del kit, 161x141. L'istanza e' riscalata di 1,12575 = 141/125,25 ed e' posata in assoluto. Residuo dichiarato: la larghezza dell'inchiostro esce 159,97 contro 161.
[padding di img-wrap] pad-top 8 = il mt-2. pad-bottom 32 = i 24 del mb-4 piu' gli 8 che il gap del Card sottrae.
[tela xs] La variante xs e' 390, la larghezza che il kit da' alla .main-pills a 414. Era 336, e il TEXT Description (FIXED 390) ci veniva ritagliato: la tela mentiva sul contenuto mentre le istanze, che sono FILL, rendevano bene. Le larghezze di Description sono per variante (390 · 356 · 478,22 · 589,33) perche' nel kit il paragrafo sta in col-sm-8 col-sm-push-2.
[10/09 · property] Title e Description sono property di testo. has-secondary-button nasce FALSE: il kit rende un solo bottone. ⚠ Non ha uno slot: contenuto extra dentro il pannello non è previsto dal kit.

## .tag — `10706:52`

Tag di stato (.tag, core.css:10421-10482): 7 toni conformi (fondi verificati il 30/07), testo sempre #1a1c1e, raggio 1rem, h24, label in component/tag/label. Il kit non ha hover/disabled. tag-recommended e tag-evidence esistono nel CSS ma nessun markup li usa.
Markup: showcase «Tag» (pills-light-genericform-otherelements.html:269); produzione: profilo.shtml, cerca-spedizioni.shtml, pills-light-genericform-tile.html.
FONTE 8 (Code Connect, feedback/atom-tag.figma.ts): confermato 1:1, righe verificate in _base-element.scss:3048-3106. La taglia (fs-extrasmall/fs-small) e' un'utility di contesto applicata dal chiamante, non una property.
@ancora sel=".tag" pagina="/pages/posteit-area/private/myposte/profilo.shtml"
Misurato il 17/09: tone=base e tone=recommended sono identici alla firma (78x24, fondo #EEDC00) e NON sono un duplicato da rimuovere — sono identici perche' lo sono nel kit: .tag da' background-color #eedc00 e color #1a1c1e (core.css:10421), e .tag-recommended (:10454) ripete gli stessi due valori. Il doppione e' del kit, segnalato in CENSIMENTO.md.

## progress-bar — `11822:290`

Candidate-first. layout models .progress, .progress-multiple, and .progress-extra-content. Segments is ordered: later items cover earlier ones; extra is unique and last.
@ancora sel=".progress-multiple" pagina="/pages/posteit-area/form-generic/form-01.shtml"
(Questa famiglia non ha un template Code Connect: il selettore viene dalle CLASSI CITATE NELLA DESCRIZIONE — fonte piu' debole. Per questo ha attraversato un setaccio in piu': il confronto di TAGLIA fra il box del kit e le misure Figma. Verificata il 06/08: 1 reso, 1 firma, tag div; taglia kit 946x12 contro Figma 1025x12.)
SENZA AUTO-LAYOUT DI PROPOSITO (12/09). Track e lo SLOT Segments sono COESTENSIVI, uno sopra l'altro sulla stessa scatola: e' uno stack, non un flusso. A seguire la larghezza dell'istanza sono i CONSTRAINTS (STRETCH/STRETCH): misurate 53 istanze vive da 356 a 1090 di larghezza, i figli seguono sempre. Su overlap-extra il Track porta STRETCH/MIN perche' e' 60 piu' stretto della barra.

## progress-bar-item — `11820:284`

BUILDING BLOCK · l'utente lo inserisce negli SLOT. Pubblicato: il nome NON comincia col punto.
[tier 10/09 — DECISIONE DELL'UTENTE: «vince il criterio scritto»] Il criterio di CLAUDE.md e' «e' figlio diretto di uno SLOT, oppure e' composto direttamente in pagina?». Misurato sulle 204 bande: 88 istanze autorate, TUTTE figlie dirette dello SLOT «Segments».
[REVOCA la decisione del 09/09] «dovrebbe essere un atom», revocata dall'utente il 10/09 in favore del criterio scritto.
⚠ Il numero 108 che questa descrizione portava prima era la fotografia di un appunto: la ri-misura del 09/09 dice 88.

## .progress-bar-circle — `2480:27177`

ATOM · vive nella struttura interna. Il PUNTO come primo carattere e' il meccanismo che esclude dal pannello Assets.
[tier 09/09 — DECISIONE DELL'UTENTE] «dovrebbe essere atom». Criterio e decisione CONCORDANO: censite le istanze autorate sui 204 frame il 09/09, sono ZERO — il cerchio vive dentro la main dell'header loggata e dentro progress-profile-level.
[kit] .circle-progress / .icon-circle-progress (core.css 8352-8388: conic-gradient con --p1/--p2; markup navbar-content-default-logged.html:57-63). Anello di completamento 64px con percentuale. Nel kit i passi sono liberi (custom properties); qui campionati a 25/50/75/100.
@ancora sel=".icon.icon-round.icon-round-white.icon-circle-progress" pagina="/pages/posteit-area/appuntamenti/appuntamenti-home.shtml"
SENZA AUTO-LAYOUT DI PROPOSITO (12/09): il modello e' una POSIZIONE — arco, fondo e numero stanno sulla stessa scatola 64x64, sovrapposti.

## .progress-bar-divider — `2141:4988`

⚠️ DOCUMENTALE — NON COMPONIBILE. Nel DOM non esiste nessun elemento corrispondente: è lo pseudo-elemento ::before del segmento .progress-bar-extra. Il CSS lo disegna da solo quando il segmento c'è. Qualunque markup emesso raddoppierebbe la linea.
@ancora sel=".progress-bar-extra::before" css="core.css:6571-6600"

## steps — `11668:221`

[kit] ol.steps.steps-vertical (core.css:11899-11990; markup cerca-spedizioni.shtml:168, 338, 507, 656, 825).
Lista degli stati di una spedizione, in ordine cronologico inverso: colonna di .steps-item, gap 0 (le voci si toccano; lo spazio lo fa il padding-bottom 8 di ciascuna), larghezza 100%, nessun padding. Il markup aggiunge sempre .m-0, che azzera il margine 24px 0 di default: qui è modellato lo stato con .m-0.
L'ultima voce va messa a ultimo=true: è lì che il kit spegne il tratto verticale (lo dipinge bianco).
NOTA — due "stepper" diversi con lo stesso nome comune. Questo è la lista dei passi con pallini e descrizioni; l'altro è `stepper` (etichetta "Creazione account: 1 di 5" + progress-bar) dei wizard.
Il tratto blu a piena altezza dichiarato su .steps::before non è mai visibile: i li::before lo coprono al pixel (campionata la colonna 8-12 sull'ultima voce: #FFFFFF puro).
NON RESPONSIVE: nessuna media query tocca .steps — verificato su 9 larghezze.

## .steps-item — `11666:3035`

[kit] ol.steps » li (core.css:11899-11990). Voce della lista di stato spedizione — il SECONDO "stepper" del DLS. Il kit lo usa in una sola pagina, cinque volte.
ASSI. state = default | active | passed (le tre classi del li). ultimo = true sull'ultimo passo, dove il kit colora il tratto di BIANCO (li:last-child::before, che vince su .passed).
COLORI (DOM): tratto e bordo del pallino — default #C6C6C9, active e passed #0047BB; ultimo #FFFFFF. Riempimento del pallino bianco, tranne active che è disco pieno blu. Testo #1A1C1E. Il colore del tratto è quello del li in cui sta: SOPRA il pallino attivo la linea è grigia.
GEOMETRIA: pallino 20x20 con anello 4 inside (scansione pixel 6|4|12|4|6), tratto largo 4 a x=8 — i due centri coincidono a x=10; contenuto rientrato di 40 (.step-content margin-left 2.5rem, modellato come padding del li, che non dipinge); padding-bottom 8; min-height 70 sul contenuto, da cui l'altezza 78 di ogni voce a una riga per campo.
NON RESPONSIVE: verificato su 9 larghezze, tutti i computed identici. `.steps-vertical` non ha nessuna regola CSS: è semantica pura.
DIVERGENZA RESA A ZERO, con due meccanismi diversi. Il kit tira su la desc di 2px (margin-top:-2px) e Figma non ha margini negativi. Quel −2 fa DUE cose: accorcia il contenuto di 2 e centra otticamente la prima riga sul pallino. Qui l'accorciamento è reso con un gap di −2 fra desc e detail, la centratura abbassando di 2 il pallino e il tratto. Residuo dichiarato: pallino, tratto e desc stanno 2px più in basso rispetto al bordo superiore della voce.
NON MODELLATO, di proposito: la cifra dentro il pallino esiste nel markup ma text-indent:-9999px la porta fuori schermo; il pallino .active che non sia il primo figlio LAMPEGGIA (animation: blink 3s infinite, core.css:923) — qui è modellato lo stato a riposo; span.step-sr.sr-only è 1x1 clippato.
📐 MORSETTO DOCUMENTATO — minHeight 70 su step-content: è il min-height 4.375rem del kit (core.css:11934), e con gli 8 di padding-bottom la voce misura 78.
⚠ 02/09 — «bianco o trasparente?»: BIANCO, e non e' intercambiabile. Il kit disegna un tratto BLU continuo per tutta l'altezza (.steps::before, :11910) e poi lo copre a pezzi: li::before grigio, li:last-child::before BIANCO (:11974). Il bianco e' vernice coprente, non assenza. Su fondo bianco trasparente renderebbe uguale, su un fondo colorato no.

## stepper — `2354:8649`

[kit] .stepper — nessuna regola CSS propria (verificato in tutto il kit). Il wrapper si appoggia a .progress.progress-multiple.progress-rounded (core.css:6555-6559, 6586-6587) + utility di testo per l'etichetta "1 di 5". Markup: includes-da/object/funnel-stepper.html, incluso da form-01, form-privacy, vol-01. Non e' nominato in nessuna pagina showcase.
FONTE 8 (Code Connect): conferma che il componente non ha regole CSS proprie. SCOPERTA AGGIUNTIVA: nel kit esiste un SECONDO controllo chiamato "stepper" nel linguaggio comune — ol.steps.steps-vertical — che e' un componente DIVERSO.
07/08: tolto un paddingBottom di 24 senza ancora nel kit. Misurato dal DOM (form-01/form-privacy/vol-01 a 1200): .stepper e' alto 48 (p 14/20 + margin-bottom 8 + .progress 12) e la colonna che lo ospita e' alta 64 perche' il margin-bottom 16 di .progress resta dentro il float Bootstrap. I 24 erano il margin-bottom del .content.

## progress-profile-level — `3966:106084`

[kit] Blocco livello profilo della testata loggata (navbar-content-default-logged.html:57-63): istanza dell'atomo progress-bar-circle + label del livello. Stessa unica ancora kit dell'atomo — architettura atomo/molecola corretta, verificata il 31/07.
08/09: unico componente fluido; asse breakpoint rimosso perché discendenti e composizione identici. Cerchio fisso 64px, label FILL/HUG, gap 24px. Nessun consumer locale al census completo. Larghezza predefinita 388px, impostabile nel contenitore; nessun pin breakpoint.

## profile-completion-ring — `15217:208`

[kit] SVG inline 50×50 di profilo.shtml:96-124 — anello di completamento del profilo dentro .picture-wrap.
NON e' progress-bar-circle: quello e' ancorato a .icon-circle-progress della TESTATA (conic-gradient, anello #0047BB 0→270 gradi su disco bianco 32). Qui il kit disegna due «path» con gradiente su currentColor #3f51b5, che insieme coprono il cerchio INTERO: opacita' 0 in alto che cresce in senso orario fino a 1 tornando in alto. Spessore 3.847 su viewBox 50 → scatola 50 (ellisse 46,15 + stroke 3,85 CENTER). Cifra: text fill #000 bold 14, centrata.
Modellato come stroke GRADIENT_ANGULAR, gradientTransform [[0,-1,1],[1,0,0]] per far partire il gradiente da ore 12. Verificato campionando il render a 12 angoli: scarto ≤ 0,04 su 11 punti su 12.
Un consumatore solo nel kit (profilo), quindi nessun asse.
[tassonomia 02/09] Riclassificato da atom a COMPONENTE: nelle pagine di esempio e' composto direttamente in pagina.
SENZA AUTO-LAYOUT DI PROPOSITO (12/09): il testo sta DENTRO l'anello, sovrapposto; oggetto a misura fissa 50x50.
