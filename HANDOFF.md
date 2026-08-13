# Passaggio di consegne

## In corso: `cerca-risultati-luoghi` — una causa sola aperta (13/08)

Σ|Δ| **206** (`+181 / +23 / −1 / −1`), da 414 all'apertura passando per 490.
**Blocco 1 e blocco 2 a delta 0 su tutte e quattro le bande.** Diario completo, con le
misure kit e le prove, in [`scratchpad/schermata-cerca-risultati-luoghi.md`](scratchpad/schermata-cerca-risultati-luoghi.md).

Resta **la tabella dei CAP**, e il numero di pagina ormai *è* il blocco 3. Due cose, non una:

1. **A xs la tabella nel kit SCORRE.** È larga **603,56** in una scatola da 390
   (`.table-wrap.table-responsive`, `overflow-x: auto`) e le righe restano di una riga di
   testo: `72,5 · 72,5 · 72 · 72 = 329`. In Figma si adatta a 390, le celle vanno a capo e il
   blocco cresce a 480. Il componente giusto **esiste già**:
   `.building-blocks/table/responsive-viewport` (`10695:83531`, `position=none|start|middle|end`,
   slot `Table`) — è quello usato su `approfondimento`.
2. **Le colonne sono proporzionali al contenuto, non uguali.** 27,42 / 33,52 / 19,05 /
   20,00 %, costanti alle quattro bande, cioè le larghezze **intrinseche**
   (`contenuto + 48` di padding: «Codice Postale» 165,48, «Marina di San Nicola» 202,34,
   «Ladispoli» 115, «Provincia» 120,74; somma **603,56**). Le tre variabili sono già create
   coi valori per banda: `component/table/cap/col-{1,2,3}-width` (la quarta resta `FILL`).

⚠ **Il carrier è il problema, ed è già stato ristretto per esclusione** (v. `CLAUDE.md`, voce
del 13/08): non sull'istanza (`width`/`minWidth`/`maxWidth` non si scrivono dentro
un'istanza), non sulla main generica `.building-blocks/table/row` `columns=4` (**44 istanze
su altre tabelle**). Resta un **set di riga dedicato** a questa tabella — 3 varianti
(`type=header|striped|data`, `columns=4`) clonate da `10663:13760`, con le tre larghezze
legate sulle celle. Prima di costruirlo, decidere il nome: è un componente **di pagina**, e
il file finora non ne ha.

**Chiuso in questo giro** (commit sul ramo `claude/riprendere-lavori-qe6lgb`): il riquadro
`.panel-tile` alle quattro bande, `component/tile/padding-{x,y}`,
`component/content-wrap/padding-x`, il bordo inferiore trasparente di `.panel-heading`.
45 pagine su 50 ferme, **tutte e 11 le chiuse ferme**.


Per chi riprende il lavoro sulla libreria Figma **UI Library - Poste.it**
(`h5vaYJomRGgEPKXR1LsfYu`) senza avere il contesto delle sessioni precedenti.

> ## 🟢 13/08 notte — STATO ATTUALE, parti da qui
>
> ### La prossima schermata è **`cerca-risultati-luoghi`**, ed è già DIAGNOSTICATA per intero
>
> Σ|Δ| **414** (`−196 / −134 / +46 / +38`). Testata e piede combaciano; il blocco 1 è già a
> zero. Tutto in `scratchpad/schermata-cerca-risultati-luoghi.md`: i tre blocchi sono
> misurati da entrambi i lati alle quattro bande e ogni delta ha la sua causa. **Chi riprende
> esegue, non indaga.** In ordine:
>
> 1. **`.fs-large`** è 20/28 (`core.css:418`) e diventa 24/36 **solo da 1200** dentro
>    `.display-pop` (`:14403`); in Figma è `body/large/regular` 24/36 costante, quindi a xs
>    va a capo. Serve `component/text/fs-large` (20·20·20·24 / 28·28·28·36) — **non** il
>    riuso di `component/abstract/subtitle`, che ha la stessa rampa ma un'altra ancora.
>    Chiude +44 a xs e −8 a lg.
> 2. **La tabella dei CAP**: nel kit `.table-responsive` **scorre** (tabella 603,56 in una
>    scatola da 390, righe di una riga sola), in Figma si adatta e cresce. Chiude il grosso
>    del +177 a xs.
> 3. **Il riquadro `panel-tile` non rifluisce** — il pezzo grosso (−393 a xs). Kit
>    199/147/94/94 contro Figma 100/116/116/116, e i numeri chiudono il blocco 2 per intero.
>    Il riflusso è della **griglia Bootstrap dentro il riquadro**
>    (`col-xs-12 col-sm-12 col-md-1` / `col-sm-6 col-md-7` / `col-sm-6 col-md-4`), non del
>    componente: è il caso da `HORIZONTAL` + `WRAP` + `minWidth`. Il contenuto è autorato
>    nello slot della pagina, quindi si può fare **senza toccare `Tile/Default`** (112
>    istanze) — ma prima contare se `cerca-risultati` e `cerca-mappa-risultati` usano lo
>    stesso riquadro, perché allora il componente dedicato si ripaga.
>
> ---
>
> ### `assistenza-home` è chiusa
>
> **Σ|Δ| 22,28** (era 316,28 in apertura, 160,28 a inizio ripresa):
> −2,28 / −10 / −9 / −1. Blocchi 1, 2 e 4 a **delta zero**; 3 e 5 al residuo dichiarato di
> **0,55 per card icona**; 6 a −8 a sm·md. Racconto completo, misure e trappole in
> **[`scratchpad/schermata-assistenza-home.md`](scratchpad/schermata-assistenza-home.md)**.
>
> ### Che cosa resta su questa schermata, in ordine
>
> 1. **Blocco 6, −8 a sm·md.** Le voci di `.list-tailback.list-arrow-large` nel kit hanno
>    `padding: 4px 12px 4px 40px`; in Figma l'indentazione è 30 (indicatore 24 + gap 6) e
>    manca il padding destro. Con 10px in più una voce non va a capo dove il kit la manda.
>    È la stessa classe già chiusa per la lista della card: una **composizione** di classi
>    (`list-arrow` + `list-arrow-large` + `list-tailback`) che `List/Default` non sa
>    esprimere. Ricetta pronta: si aggiunge una variante di `.building-blocks/list/item`
>    come è stato fatto per `arrow-bordered`.
> 2. Il residuo 0,55 per card icona è **dichiarato e non richiudibile** (line box del CSS
>    contro `max(figli)` dell'auto-layout).
>
> Il **cancello visivo è stato eseguito** (`scratchpad/gate-assistenza-home/`): blocchi 8×8
> accesi **18,7 % a xs, 11,5 % a lg**, alti perché la pagina è densa di testo e il diff
> accende ogni glifo antialiasato. Ha nominato due difetti che nessuna misura di altezza
> poteva vedere — la numerazione `_01…_05` delle card e **la freccia in coda di
> `link/default`, che non si disegnava** — entrambi corretti. ⚠ Gli scatti del kit stanno in
> `scratchpad/kit-render/` (gitignored): in un container fresco vanno rifatti con
> `node tools/gate/scatta_pagine.mjs --pagine=… --fermo`, e `pip install -r requirements.txt`
> serve per `blocchi.py`.
>
> ### Conseguenze su altre pagine
>
> - ~~«~290 istanze di `Card/simple/icon` da riscrivere»~~: **falso, verificato**. Sui 200
>   frame di pagina ci sono **176** istanze e sono **già tutte a `heading/small`** — la main
>   propaga ovunque tranne alle 24 di `assistenza-home`, le uniche con override. Le 312 di
>   `getInstancesAsync` contavano le copie sulle board e i doppioni dentro gli slot.
> - **`assistenza-chiamaci`** ha gli stessi 4 `content-heading` su `heading/large`.
> - **249 TEXT su `heading/large`** stanno in contenitori non chiamati `content-heading`:
>   quanti siano davvero `.content-heading` è aperto, e il selettore per nome non lo dice —
>   le card icona lo hanno dimostrato, chiamandosi `cards-default-icon-NN` su una pagina e
>   `Card/simple/icon` su tutte le altre.
>
> ### Il conto sulle 50 pagine, dichiarato per intero
>
> Σ su 50 pagine **83.787,75 → 84.007,80 (+220)**, con **19 pagine ferme — fra cui tutte e
> 11 quelle chiuse a Σ≈0**, 10 migliorate e 21 peggiorate. Le peggiorate lo sono per due
> ragioni entrambe corrette: il `+8` del `.btn-container` a xs cade su pagine già molto
> *sopra* il kit (home +4956, brand +4717), e il giro di ricalcolo ha sciolto **geometria
> stantia** che le teneva artificialmente più alte. *Un totale che sale non è una
> regressione se le pagine chiuse non si muovono e la causa di ogni salita è scritta.*
>
> ---

> ## 13/08 sera — la ripresa precedente
>
> **La prossima riga è `assistenza-home`, ed è già aperta a metà** (Σ316,28 → **160,28**).
> Le misure per finirla sono già in `scratchpad/schermata-assistenza-home.md`: non serve
> rimisurare, serve eseguire. Conferma comunque l'ordine con
> `python3 tools/gate/classifica.py --form` **dopo** aver rigenerato la base
> (`tools/gate/dump_altezze.js` in `use_figma` → `scratchpad/ciclo-schermate/grezzo/figma.tsv`
> → `python3 tools/gate/monta_altezze.py`).
>
> ### Che cosa resta su `assistenza-home`, in ordine di peso
>
> 1. **Blocco 4** (`content-main`). A xs il totale −74 **nasconde due difetti di segno
>    opposto**: il titolo `h2.content-heading` è 74 in Figma a tutte le bande mentre il kit
>    lo dà **36 a xs** e 74 solo da lg (+38), e la griglia rende 1180 dove il kit dà 1260
>    (−80, cioè **29 per card** su cinque). *Chi corregge sul totale ne aggiusta uno e
>    peggiora l'altro.* La griglia è già `WRAP` coi gap giusti: sbaglia l'altezza della card
>    (223 contro 252 a xs, 528 contro 534 a lg). **Prima di scrivere**: stabilire che cos'è
>    quella card (quale famiglia) e se i 29 vengono dal contenuto o da un padding.
> 2. **Blocco 1**, −16 / −16 / −8 / −8: è un Concept A (`display-pop concept-a`), e vale il
>    fatto già noto — da sm la colonna dell'immagine è alta 1px.
> 3. **Corpo del blocco 5**, −13,09 / −7 ×3.
>
> ### Chiuse in questa sessione
>
> - **`vol-01`** → Σ3,63. Blocco prezzo del carrello portato a istanza di
>   `advantage-detail-spec`; `.text-emphasis` era già l'asse `color=accent`, inutilizzabile
>   perché le varianti chiamavano i nodi con altri nomi (gli override sopravvivono **per
>   nome**). Poi le colonne di `box-message` (Bootstrap divide la **riga**, non il contenuto:
>   `wrap` a 44 + 12/12 per colonna) e i `panel-pills` con la **width legata** a
>   `tech/grid/width/content/col-10`, per cui il `FILL` non reggeva.
> - **`cerca-mappa`** → Σ0,06. La legenda **c'era**: a dire il contrario era una mia sonda
>   ferma a profondità 5 proprio sul nodo che esaminava. I difetti veri: `NO_WRAP`, gap 24
>   invece di 28,5, segnaposti 24×24, testo a `#000000`. Il residuo −5,02 era
>   `padding: 3px 0` su `.slick-list`.
> - **Header**: l'icona X passa da `base/009a-close-small` (ghost) a `Property 1=009a-close-m`
>   del set `dettaglio`, e le etichette della **barra slim** da `component/button/label/xs`
>   (14/30) al nuovo `component/header/slim/label` (16/32), con gap 8. Vale su tutte e 50 le
>   pagine.
>
> ### Tre trappole pagate qui, da non ripagare
>
> - **Un albero troncato non è distinguibile da un albero vuoto.** Una camminata con
>   `d < N` che si ferma *sul nodo che stai esaminando* lo stampa senza figli, e la
>   conclusione «è vuoto» è indistinguibile dal vero. A salvarmi è stata una guardia scritta
>   per altro (`if (children.length) rifiuta`), che ha risposto «già popolata» invece di
>   creare cinque doppioni.
> - **`skipInvisibleInstanceChildren` fa fallire una ricerca senza errore** quando il nodo
>   cercato è invisibile nel main perché lo accende un token per modo (è il caso del `label`
>   nella barra slim).
> - **Un legame può essere sbagliato di ruolo.** Il `paddingBottom` dei blocchi 4 e 5 di
>   `assistenza-home` era legato a `component/main/section/margin-bottom` dove il kit dà
>   `mb-4 mb-sm-5`: coincide a md·lg e sbaglia di 8 a xs·sm. Nessun censimento sui letterali
>   lo trova, perché il legame c'è.
>
> ---

> ## 12/08 sera
>
> Il lavoro corrente è il **ciclo per schermata** sulle 50 pagine di «Pagine di esempio»:
> una schermata alla volta, corretta al tier giusto, chiusa solo quando il confronto
> visivo a scala 1 conferma. Governo in **[`PIANO-SCHERMATE.md`](PIANO-SCHERMATE.md)**,
> base di misura in `scratchpad/ciclo-schermate/`, e `python3 tools/gate/classifica.py`
> ordina le 50 per distanza dal kit — **è il modo di scegliere la prossima**.
>
> ### Dove siamo
>
> **Sei schermate a Σ0**: `banner`, `form-01`, `form-02`, `form-esito-01`,
> `approfondimento`, `form-privacy`. Più `glossario` (+0,16 ×4) e `documentale` (+0,17 ×4),
> chiuse con residuo frazionario e **causa scritta**; `login` a −1 e `cerca` a Σ20, con
> residui dichiarati e non richiudibili senza cambiare modello.
>
> **In corso: `a01`**, Σ238 → **Σ126**. È la prima delle 11 concept, quindi ogni correzione
> lì vale undici pagine. Diagnosi completa e prossimo passo in
> **[`scratchpad/schermata-a01.md`](scratchpad/schermata-a01.md)**.
>
> ### Il prossimo passo, già misurato
>
> `.advantage-detail-spec`: il kit lo dà **102 invariante** nelle concept e **138/130** nella
> card detailed; Figma rende 114 dalla stessa main. Due difetti sono **condivisi dai due
> contesti** e si correggono sulla main una volta sola — `price-subinfo` a 14/24 ls 0,6
> (serve `component/pricing/subinfo`) e i margini 4/8 fra i paragrafi. Il resto dipende dal
> contesto e **non va sulla main**. Tabella completa nel file di schermata.
>
> ### Le tre lezioni di questo giro, in ordine di quanto sono costate
>
> - **Due contesti, una main, e la correzione giusta per l\'uno è sbagliata per l\'altro.**
>   È successo davvero su `box-message/rack/file`: portato a 14/20 per far tornare
>   `documentale`, ha riaperto `form-privacy` di −36. La classe che lo giustificava
>   (`fs-sm`) **non esiste** — è `fs-small`, e sta su una pagina sola. *La verifica che conta
>   non è «il numero è tornato», è «l\'altro numero non si è mosso».*
> - **Un arrotondamento non è una semplificazione.** `scatta_pagine.mjs` salvava
>   `Math.round(fondo)` e **95 righe su 210** perdevano la frazione: tre schermate sono
>   rimaste aperte per giorni su un residuo che il TSV non poteva rappresentare.
> - **Un delta piccolo va scomposto lo stesso.** Il −1 di `glossario` a md era **+7 nella
>   barra tab meno 8 nel padding**: due difetti veri che insieme davano il numero più
>   innocuo possibile.
>
> ### Cose da sapere prima di toccare Figma
>
> - **Niente pubblicazione**: resta una decisione umana.
> - Una chiamata `use_figma` che va in **timeout può essere andata a buon fine** — rileggi
>   lo stato prima di ri-eseguire.
> - `skipInvisibleInstanceChildren` **fa sparire il nodo che hai appena spento**: per
>   verificare uno spegnimento mettilo a `false`.
> - La **geometria stantia può fermarsi a metà**: se un testo esce con un\'altezza che il suo
>   `lineHeight` non può produrre (60 con 24), è stantia — round-trip
>   `textAutoResize NONE → HEIGHT`.
>
> ---

> ## 👉 09/08 — se stai prendendo in mano il lavoro ADESSO, parti da [`PIANO-CONSEGNA.md`](PIANO-CONSEGNA.md)
>
> È autosufficiente: stato al 09/08, **sei lavori aperti in ordine** con id dei nodi, cancello
> di accettazione e trappole già pagate per ciascuno, il backlog più largo, la routine della
> PR #22 e l'inventario degli strumenti. Questo file resta il racconto lungo; quello è la
> lista di lavori.

> ## ▶ 08/08 sera — da qui si riparte, in quest'ordine
>
> **`login` è chiusa**: delta **0** a sm·md·lg e **−1** a xs (la cella del logo, alta 1px
> nel kit perché un `margin: -96px` la collassa). Cancello visivo **eseguito**, rapporto in
> **[`scratchpad/gate-login/RAPPORTO.md`](scratchpad/gate-login/RAPPORTO.md)** — nove giri.
> Ogni regione che resta nel confronto è un **segnaposto della library**, **antialiasing di
> testo**, o la **geometria interna di un vettore remoto**: nessuna differenza di layout,
> colore o contenuto.
>
> ### 1. ~~Riconciliare le altre 49 pagine~~ — **fatto, e non c'era niente da riconciliare**
>
> Eseguita su **14 sezioni su 14**: **24.081** frame auto-layout forzati a ricalcolare
> (`primaryAxisSizingMode` `FIXED` → `AUTO`, dal basso verso l'alto), **zero mossi**, e le
> **200 altezze** dei frame di pagina identiche prima e dopo. Rapporto e conti in
> **[`scratchpad/riconciliazione/README.md`](scratchpad/riconciliazione/README.md)**.
> Si può misurare qualunque pagina senza passata preliminare.
>
> Due cose imparate, che valgono oltre questo punto:
> - il residuo di **2** che sembrava geometria stantia era
>   **`strokesIncludedInLayout` che conta anche lo stroke `OUTSIDE` dei figli** — e la
>   controprova era in casa: `login`, già riconciliata, dava la stessa firma;
> - il toggle a due passi **non è atomico dentro un'istanza**: 71 nodi sono rimasti a
>   `FIXED`, 47 recuperati, e i restanti sono a resa invariata ma non annullabili, perché
>   la baseline era **per sezione** e non per nodo.
>
> ### 2. La schermata successiva, col ciclo già rodato
>
> `login` era la più piccola. Il metodo che ha funzionato, in ordine: misure verticali dal
> DOM → correzione al tier giusto → **cancello visivo a scala 1** → `tools/gate/differenza.py`
> **a blocchi 8×8** (mai per pixel: l'antialiasing del testo dà il 9-15 % su pagine identiche)
> → per ogni regione superstite, ritaglio e **campionamento dei pixel**, mai l'occhio.
>
> ### 3. Aperto, con la misura già pronta
>
> - le **158 righe miste** e le **cinque variabili di soglia** del censimento
>   (`scratchpad/censimento-ricette-colonne.md`);
> - **1.628 `maxWidth` letterali** sulle pagine d'esempio;
> - superfici **per famiglia**: i due token di bordo che convivono, le ombre letterali di
>   `outcome`·`pill-showcase`·`banner-campagna`, `Modal › dialog` interamente letterale, e le
>   pagine non censite (Action, Data display, Input, Navigation, Template);
> - `main-pills`: asse `breakpoint` **inerte** per `tone=default`, collasso 4 → 1;
> - `SEGNALAZIONE-LIBRARY.md`, ora con due voci in più: la **geometria interna** del logo di
>   header e del logo PosteID non combacia col kit.
>
> ### 4. Le tre regole che questa sessione ha pagato più care
>
> - **`strokesIncludedInLayout` è il `border-box` di Figma** — non emularlo col padding, e
>   non usare `OUTSIDE`, che dà l'inchiostro giusto e la scatola corta di 2 (skill
>   `figma-code-sync`, `api-traps.md`);
> - **un bianco legato può essere sbagliato lo stesso**: il token giusto su una superficie
>   che il kit non dipinge è un difetto che nessun censimento sui letterali trova;
> - **una correzione che peggiora la misura va annullata, non difesa** — e lo *stato di
>   partenza stampato è l'undo*.

> ## 🛑 08/08 — il cancello visivo è STATO eseguito. Leggi questo prima di ogni altra cosa
>
> Il riquadro che stava qui diceva *«il cancello §8 non è mai stato eseguito»*. **Adesso
> lo è**, su tutte e 50 le pagine × 4 bande: 210 PNG del kit, 200 frame Figma, **575
> riquadri affiancati a scala 1 e letti uno per uno**, **167 righe di difetto**.
> Risultato in **[`GATE-VISIVO.md`](GATE-VISIVO.md)**, rapporti per sezione in
> `scratchpad/gate-visivo/`. **È da lì che si riparte, non da questo riquadro.**
>
> ### La regola di metodo che governa il resto del lavoro (direttiva utente, 08/08)
>
> **È facendo la verifica visiva accurata sulle pagine d'esempio che si trovano gli
> errori sia nei template sia nei pezzetti che li compongono.** Non è un'esortazione:
> è stata confermata in numeri nello stesso giro. Il censimento delle ombre tagliate
> dal `clipsContent` dà **5 casi sui set** e **783 su 942 sulle pagine composte** —
> stessa libreria, stessa sonda, cambia solo l'albero. *Un censimento sui componenti e
> uno sulla composizione sono due misure diverse, e la seconda non si deduce dalla prima.*
>
> ### Che cosa è chiuso, e con quale prova
>
> | | esito |
> |---|---|
> | **Le due guardie di forma** | misurate su **entrambi** i lati. Il **kit le passa 50 su 50** (numero di `<img>` e di blocchi `main > .content` costante sulle 4 bande) — ed è questo che rende **ogni varianza in Figma un difetto per costruzione**. Figma: **15 pagine** variano di immagini, **1** di blocchi |
> | **Ombre tagliate dal `clipsContent`** | chiusa: **1.384 frame** di griglia sbloccati, **783 → 732**, verificato sul render. Il kit dice `.row` `visible` **282/282** e `col-*` **403/403**; a ritagliare sono solo `<main>` e `.slick-list` |
> | **Badge «Crescere sostenibili»** | **non era un difetto**: è un segnaposto **dichiarato** (`sostenibili (SEGNAPOSTO — asset assente in library)`). Da segnalare a chi possiede la library, non da correggere qui |
> | **Icone social** | violazione vera: **5 glifi di marca su 6 sono VECTOR disegnati in questo file**, il sesto (`mail`) è un'istanza di main **remoto**. L'incoerenza fra fratelli è la prova. Diagnosi scritta nella descrizione di `.atoms/social-icons` (2993:2104) |
> | **I letterali di layout** | la misura vera è **~420**, non 21.390: `boundVariables` non ha mai `cornerRadius`/`strokeWeight`. Dettaglio e conseguenze in **[`TOKEN-LAYOUT.md`](TOKEN-LAYOUT.md)** |
>
> ### 🔄 CAMBIO DI METODO (direttiva utente, 08/08) — vale da qui in avanti
>
> **Non più problemi trasversali: una schermata alla volta, e si va avanti solo quando
> quella schermata corrisponde al kit.** Motivazione dell'utente: risolvendo pezzo per
> pezzo alcune cose si sistemano anche altrove, e si impara di più.
>
> Resta valido correggere la causa **nel componente** quando lì sta — è proprio il
> «si sistema anche su altro» — ma il giudice è la schermata: niente si dichiara chiuso
> finché quella schermata non combacia alle **quattro bande**.
>
> **Cancello per schermata**, sei controlli: (1) numero di `<img>` e di blocchi costante
> e uguale al kit; (2) stessi blocchi, stesso ordine; (3) geometria dal DOM contro
> `absoluteRenderBounds`; (4) niente sbordamenti né ritagli; (5) testi verbatim e asset
> giusti; (6) affiancamento a scala 1 alle quattro larghezze.
>
> **In corso: `login`** — misurata per intero, correzioni non ancora eseguite.
> Tutto in [`scratchpad/schermata-login.md`](scratchpad/schermata-login.md).
>
> ### Che cosa resta aperto, in ordine
>
> 1. **I dieci difetti a raggio più largo** (`GATE-VISIVO.md` §3). ⚠ **Aggiornato nel
>    secondo giro dell'08/08 — le prime tre voci hanno cambiato stato, leggi §8 e §9
>    prima di eseguire la lista:**
>    - **voce 1** (badge del piede): non era un difetto, è un segnaposto dichiarato;
>    - **voce 2** (icone social): **chiusa**. Violazione di sola *provenienza* — la
>      metà dell'accusa che diceva «rese male» era falsa. Cinque segnaposto remoti al
>      posto dei VECTOR locali; la palla passa a chi possiede la library esterna
>      ([`SEGNALAZIONE-LIBRARY.md`](SEGNALAZIONE-LIBRARY.md));
>    - **voce 3** (nomi di componente come etichetta): **misurata, e non è un difetto
>      di pagina**. 1.564 rese da **80 sorgenti**: 74 sono il *default dei main* e 6
>      sono override battuti a mano. Si corregge un tier più giù — 74 nodi invece di
>      11 sezioni × 4 bande. Resta da **decidere le stringhe**, non da trovarle.
>
>    Restano intatte: CTA «Acquista online» dove il kit dice altro (≥8), blocco prezzo
>    segnaposto (≥6), `/` spurio nel breadcrumb (≥7), griglie che a xs non si impilano
>    (≥6), note di sviluppo **stampate nella pagina**.
> 2. **I blocchi assenti** (§4): `menu` senza il pannello flyout, `bacheca-messaggio`
>    senza il corpo del messaggio, `scheda-default` al 70-75 % con sei blocchi interi.
> 3. **I componenti sbagliati** (§4): su `conti` e `carte` un pannello di login al
>    posto del riepilogo conto; su `cerca-risultati-luoghi` una tabella di quotazione
>    fondi al posto dell'elenco luoghi.
> 4. **Le quattro classi ancora aperte** (§4-bis): varianti sbagliate, caroselli e
>    controlli, «bolle» di sfondo, onde delle intro. Ognuna ha il primo passo scritto.
> 5. **Le spaziature**: 2.162 letterali su Section e 1.558 su Containment. **Non
>    automatizzabili** — lo stesso numero ha più candidati e la scelta dipende dal
>    **ruolo**. Si fa per famiglia, misurando il kit.
>
> ### Due trappole che invalidano censimenti già fatti
>
> - **`findAll` e `findAllWithCriteria` non attraversano gli SLOT.** Su
>   `home · Homepage — lg`: `findAllWithCriteria({types:['TEXT']})` → **0**, walk
>   manuale su `.children` → **155**. Se un giro precedente ha concluso «zero
>   segnaposto» o «zero istanze di X» su queste pagine, **rifallo con la ricorsione
>   esplicita**.
> - **Il contenuto di uno SLOT autorato sulla page si indirizza col percorso
>   dell'istanza (`I…;…`).** Un censimento che ragiona «sta dentro un'istanza ⇒ viene
>   dal main» lo attribuisce al tier sbagliato — e il modo di accorgersene è un
>   **delta nullo**: correggere i main lasciava le pagine a 783 → 783.
>
> ### Le immagini cambiano file col breakpoint — e c'è la specifica
>
> **82 immagini su 20 pagine** cambiano file via `<picture><source media>`, con
> **rapporto d'aspetto diverso** (`cards-detailed-bg-01`: 743×285 a xs, **310×500** da
> sm). `@2x` è **densità**: non tocca l'impaginazione, ma è la versione da importare.
> 👉 **Prima di toccare qualunque immagine, leggi [`ASSET-GRAFICI.md`](ASSET-GRAFICI.md)**.
>
> ### L'errore di metodo da non ripetere
>
> **Un documento di progetto che non viene riletto costa come non averlo.**
> `ASSET-GRAFICI.md` esisteva dal 06/08 e la regola del cancello visivo era già nella
> skill: due giorni spesi a misurare cose già scritte nel repo. Prima di aprire
> un'indagine su una misura, cerca se il repo la contiene già.


> ## 🆕 Ciclo Showcase aperto il 07/08 — se riprendi da qui, parti da [`SHOWCASE.md`](SHOWCASE.md)
>
> Costruito il **tier di layout**, che mancava del tutto: `layout/page-shell`,
> `layout/content`, `layout/content-wrap`, `.atom/skip-link` — page **Template**,
> sezione «Layout di pagina». Nove token creati o corretti (uno di essi,
> `component/main/section/margin-bottom`, era **sbagliato a md e lg**: 24 dove il kit
> dice 32, e con zero consumatori provati). Prima pagina d'esempio ricostruita:
> `Concept A (Elenco) — lg`, tutta istanze, **contenuti del kit compresi**, zero
> numeri scritti a mano.
> Costruirla ha fatto emergere **tre difetti di libreria**, tutti corretti alla
> sorgente: le tre varianti `lg` di `hero/intro` avevano perso i riferimenti alle
> property `Titolo`/`Sottotitolo` (quindi il titolo non era impostabile dal pannello);
> a `main-pills` mancava il tono `basic`; e il clamp `min == max` sulla larghezza di
> `main-pills` rendeva impossibile la forma in `col-10` che il kit usa nelle schede.
> Le misure dello scheletro (54 pagine su 54) e le tre trappole nuove — gli skip link
> sono **due** e sovrapposti, una pagina deve pinnare **ogni** collection da cui
> dipende, e l'ordine dei pin è **istanza > variante > antenato** — stanno tutte in
> `SHOWCASE.md`. Che cosa resta: §5 dello stesso file.

> ## ⚠ Stato al 07/08, **dopo l'atto 141** — leggi questo per primo
>
> **Prima di qualunque cosa: `git pull`**, poi carica la skill `figma-code-sync` **dal
> repo** e `figma-use`. La skill è stata aggiornata in questo giro: `references/slots.md`
> e i §0b, §0c, §1, §4, §6a, §7 di `SKILL.md` contengono le trappole trovate qui, e
> leggerli **prima** costa dieci minuti e ne fa risparmiare molti.
>
> ### Che cosa esiste adesso
>
> | | dove | forma |
> |---|---|---|
> | `hero/intro` | Section › Abstract › colonna `intro-concept` **12359:16698** | `concept` (a · a-promo · b) × `breakpoint` (**xs · sm · md · lg**) = **12 varianti**, slot `Advantage` |
> | `.building-blocks/abstract-advantage` | Section › Abstract › colonna `template-advantage` **12413:40** | `template` (base · elenco · elenco-np · tabella · boxed) × `breakpoint` = **20 varianti** |
> | Legenda della tavola | **12426:38**, in testa alla sezione Abstract | + un contenitore per blocco col fondo della categoria |
>
> `hero/intro` è allineata a **±1,19** dal kit ai quattro modi, e **ogni variante ha il
> modo pinnato sulla propria banda**, quindi anche i main rendono le misure giuste.
> Nello slot c'è un'**istanza** del set dei template: su CMS le casistiche di intro sono
> template selezionabili, quindi **si scambiano**, non si compongono a mano.
>
> ### Le quattro cose che è più facile rompere
>
> 1. **Clonare una variante che contiene uno SLOT produce un FRAME**, e *non si vede*:
>    la resa è identica e lo swap dell'istanza dentro continua a funzionare. Ci sono
>    cascato **tre volte**. Dopo ogni clonazione, censisci
>    `componentPropertyDefinitions` e conta gli slot.
> 2. **Il pin del modo sulla VARIANTE vince su quello dell'ANTENATO** (provato con un
>    controllo). Si pinna **solo** dove la variante copre una banda sola — per questo
>    `md-lg` è stata sdoppiata in `md` e `lg`.
> 3. **`findOne(n => n.type === 'SLOT')` prende il primo slot dell'albero.** Su
>    `abstract/vol` è quello dell'accordion, non della breadcrumb, e ci ho scritto sopra
>    due etichette sbagliate. Lo slot si prende dal **suo genitore**.
> 4. **Un `layoutMode` sul component set annulla in silenzio ogni `x`/`y`** scritta sulle
>    varianti, e **un COMPONENT_SET non si rimpicciolisce sotto l'ingombro dei figli**:
>    la resize va *dopo* averli collocati.
>
> ### Gli slot, adesso che si sanno configurare
>
> `slotSettings` è un oggetto annidato sulla **definizione della property** — non sul
> nodo, non al primo livello di `editComponentProperty` — con `minChildren`,
> `maxChildren`, `allowPreferredValuesOnly`, `displayEmptyByDefault`,
> `stretchChildOnInsert`. Un oggetto **parziale fonde**; `null` = nessun limite.
> Stato: **35 property su 38** hanno almeno un limite, **33** hanno i preferiti, **24**
> ammettono solo i preferiti.
>
> ⚠ **I 16 slot già configurati da altri non sono stati toccati** e alcuni divergono da
> quello che il kit direbbe (`List/Default · Items` e `Accordion/Default · Items` hanno
> `allowPreferredValuesOnly: false`, `Tile/Default · Content` pure). Sono scelte di
> qualcuno: vanno riviste **con lui**, non sovrascritte. Elenco nell'atto 141.
>
> ### Chiusura del 07/08 — stato prima di popolare Section/Template/Pagine
>
> **I commenti del 07/08 sono tutti lavorati.** La REST non sa risolverli — otto forme
> provate, tutte 404, e il verdetto vale perche' un `POST` di risposta risponde 200: non e'
> il token, e' l'endpoint che non esiste. Su ognuno dei quattordici thread c'e' la risposta
> con l'esito, quindi risolvere e' un click. Dettaglio negli atti 165-166.
>
> | | commento | esito |
> |---|---|---|
> | ✅ | 11:04 barra di progresso del carosello | il fill bianco era un override; la resa la scrive il JS **inline**, non il CSS (atto 165) |
> | ✅ | 12:21 «testo tagliato» su `banner-campagna` | le frecce stavano in flusso dove il kit le ha assolute |
> | ✅ | 14:32 «spazio fra i box» | lo spazio era giusto (8); sbagliata la **larghezza** del gruppo, ora legata a `specs-max-width` |
> | ✅ | 14:32 «tutte le casistiche in showcase» | il blocco «le 5 casistiche» ne mostrava **una, cinque volte**; ora cinque, e anche a xs |
> | ✅ | 11:32 «devono reggere in dark» | zero vernici letterali; le 3 regole `.mode-dark` del kit sono tutte portate |
> | ✅ | 12:00 · 12:01 slot | erano gia' configurati (min/max e valori preferiti) |
> | ✅ | 12:21 «sistemare» / «spazio vuoto» / «check» | sbordamento di `Carousel servizi` (−156), 208px di vuoto in Outcome, icone social |
> | ✅ | 09:17 anteprime dei building block | censimento: i 5 blocchi `ANTEPRIMA` sono tutti di `hero/intro`, che e' pubblico |
> | ✅ | 12:22 · 12:23 focus ring | atto 164 |
> | ✅ | 08:17 «questa dovrebbe essere nera» | chiuso su indicazione dell'utente, con la misura scritta nel thread |
>
> **Chiuso in questo giro** (atti 142-166): il tema su fondo scuro, la barra del carosello, la
> scala dei titoli allineata al kit ai quattro breakpoint, gli stili 68 → 57 e le variabili
> tipografiche 146 → 130, i nomi sul vocabolario del kit, le etichette della tavola rigenerate
> dai legami, l'asse `Icon Position` su `link/default`, il focus ring degli input, la mappa dei
> token su Foundations, e il **cancello d'igiene ripassato su tutte le page** (Abstract era a
> −3948).
>
> **Aperto e misurato oggi** (elenco per esteso in PIANO, «Chiusura del 07/08»): le **icone
> social**, cinque vettori locali su sei, da segnalare a chi possiede la library; **18 template
> Code Connect su un node-id che non risolve e 2 su un set ghost**
> (`scratchpad/cc-node-id-morti.md` — undici sono un difetto solo, la page «Pagine di esempio»
> svuotata; quattro sono solo **disallineati**, la famiglia esiste in «Deprecati»).
>
> **Chiusa in serata la sottolineatura dei link in dark** (atto 167), e non con un rimedio:
> sweep su **54 pagine**, dieci rendono un `.mode-dark`, dentro ci sono **142 link e nessuno e'
> nudo** — solo `.btn` (che dichiarano `text-decoration: none`) e voci di breadcrumb (che sono
> sottolineate anche in chiaro). La regola `.mode-dark a` su questo kit cambia solo il colore.
> Nello stesso giro il «difetto della breadcrumb» che avevo riferito si e' rivelato **mio**:
> avevo letto con `findOne(type === 'TEXT')`, che su meta' delle varianti restituisce il
> separatore invece della Label. Il difetto vero era altrove — i due stili di testo portavano
> **nomi invertiti** rispetto a quello che vestono, ora `component/breadcrumb/link` (con la
> sottolineatura, per le voci non correnti) e `component/breadcrumb/current`.
>
> **Aperto in PIANO da prima, in ordine:** l'anatomia del prezzo di `abstract/vol` (sblocca i 6
> nodi ancora su `heading/large`); `component/drilldown/heading` 22/30 fuori scala; i **cinque
> stili di componente che reagiscono a `pop`** senza averne motivo nel kit; la tensione di
> modello sul link-in-heading.
>
> ### Aperto, in ordine di valore
>
> - **Gli stati dei bottoni non seguono il tema**: solo `enabled` lega i token `Theme`;
>   `hover`, `pressed` e `disabled` legano `color/interaction/default/*`, che ha un modo solo.
>   Il kit ha le regole scure anche per quelli (`core.css:10146-10190`). Aperta nell'atto 142.
> - **Fan-in**: la slide di `hero-homepage` è `concept-b` con `advantage-specs` e tre
>   `advantage-detail-spec-boxed` — cioè **la stessa struttura** del template `boxed`
>   appena costruito. E le sue varianti misurano 1281/1199/991/360 dove i breakpoint
>   dicono 1200/992/768/375.
> - «non manca la curva?» — commento Figma da rilocalizzare: il pin è di prima che
>   spostassi i blocchi.
> - Verificare gli **altri consumatori di `component/button/group/responsive-size`**: se
>   hanno testo personalizzato hanno lo stesso difetto e non si vede.
> - `.mode-img-{top,middle,bottom}`; il glifo nero della library è `#1a1a1a` dove il kit
>   rende `#000000` (verificato su **un** glifo); `type` è un asse a un valore solo su
>   `advantage-detail-spec/boxed` (105 istanze).
> - ⚠️ **Corretta una voce di questa stessa lista**: «bottoni on-*: 10 istanze `on-dark`
>   vive» — nel file **non esiste nessuna famiglia `on-dark`**. Quelle 10 sono istanze di
>   `on-light` con il pin del modo scavalcato a `Theme=dark`, che è la soluzione giusta e
>   già in uso su Containment. Ri-censire una voce prima di eseguirla, sempre.
> - Riordino delle section sulle page **non ancora passate** (Section e Containment sono
>   a posto); verificare che le **12 PER MODO** partizionino come il kit; le **5 DIVERSO**.
>
> ### Un censimento che nessuno fa, e che qui e' servito
>
> Tutti i censimenti di questo repo confrontano **valori**. Esiste una classe di difetti che
> nessuno di loro vede, perche' i due lati hanno valori identici: **un token o uno stile il
> cui nome dice il contrario di quello che veste.** Due stili della breadcrumb differivano per
> il solo `textDecoration` ed erano nominati `…/active` (sottolineato) e `…/default`: nel kit
> `active` e' la voce **corrente**, cioe' proprio quella senza sottolineatura.
>
> La query che lo trova e' quella del ritiro, puntata al contrario: **per ogni stile, elenca
> chi lo porta e leggi la lista contro il nome.** I difetti escono sempre nelle stesse due
> forme — un nome preso dal vocabolario degli **stati** applicato a un **ruolo** (`active` su
> un link), e un nome che non dice niente (`default` su uno di due fratelli). Nel dubbio,
> preferire il **ruolo**: non si inverte cambiando contesto. Dettaglio nella skill, §9.
>
> ### Regole vive
>
> Se non è nel kit si elimina — ma prima la **regola dell'ancora**, stati dinamici
> compresi, e quella regola dice *se* una cosa esiste, non *quanti componenti* la
> rappresentino. **Niente pubblicazione in Figma senza decisione umana.** Chiusura solo
> con screenshot a scala 1 della board vera contro il kit renderizzato alla stessa
> larghezza — ma **il controllo visivo serve a scegliere dove misurare, non a emettere
> il verdetto**: su cinque differenze viste a occhio, tre non esistevano.
> `__render_*.html` mai committati. **La library è PUBBLICATA**: un main cancellato
> rompe i file che lo consumano, e `getInstancesAsync` vede solo questo file.
>
> ### Misure del kit da NON ri-derivare
>
> `scratchpad/kit-misure-concept.md` (§5 celle dei cinque template, §6 la trappola della
> sonda), `allineamento.json`, `concept2.json`, `hero.json`, `kit-misure-toggle.md`,
> `kit-misure-tag-a-button.md`. Usare **`sonda-concept2.mjs`**, non `sonda-concept.mjs`:
> la vecchia ha il difetto dello scroll (`scrollIntoView()` scorre *ogni* antenato
> scrollabile, e `overflow:hidden` è scrollabile per programma).
>
> ---
>
> *Quello che segue è la storia dei giri precedenti, lasciata perché le prove servono.
> È datata per costruzione: **ri-censisci una voce prima di eseguirla**, anche quando
> l'ha scritta questa stessa sessione. Su un giro precedente la voce in cima diceva
> «approvato e mai eseguito, 597 istanze» ed era falsa da quattro giorni.*

> ## Storia — giri fino all'atto 100

> ### Stato al 06/08, dopo l'atto 100 *(storico)*
>
> **Prima di qualunque cosa: `git pull`**, poi carica la skill `figma-code-sync` **dal
> repo** e `figma-use`.
>
> ### I dump sono freschi, e rifarli ha trovato tre difetti degli strumenti
>
> Il giro doveva aprire la **metà additiva** (le famiglie a cui l'asse `breakpoint`
> manca). Non ci è arrivato: il primo passo obbligato — rifare i dump — ne ha fatti
> uscire tre, e uno aveva già prodotto un verdetto sbagliato. Dettaglio e prove
> nell'**atto 100** di `ELIMINAZIONI.md`.
>
> 1. **`playwright-core` non era in `package.json`.** In un container fresco tutta la
>    catena di misura del kit muore prima di misurare. Aggiunto a `devDependencies`.
> 2. **`dump_geometria.js` sfondava i 20 kb su Containment e Section**, i due dump erano
>    rimasti indietro di una sessione, e **sette famiglie risultavano «non collassate»
>    quando in Figma erano collassate da giorni** — tutte e sette su quelle due page.
>    Ora il taglio è un parametro dichiarato (`PARTE = [quale, quante]`, interlacciato) e
>    `tools/gate/unisci_geometria.mjs` fonde le parti **rifiutandosi** se ne manca una o
>    se il totale non torna. Con 3 parti a page nessun troncamento.
> 3. **`scatti.mjs` sapeva esprimere solo partizioni contigue**, e `core.css` scrive quasi
>    tutte le regole responsive in **bande chiuse** `(min-width … and max-width …)`, che
>    non cascatano. Ora riporta anche le **classi di valore** e ha una sezione dedicata.
>
> ### Il conto, su rapporti rigenerati da capo
>
> | | prima | dopo |
> |---|---|---|
> | MANCA | 14 | **20** |
> | DI TROPPO | 4 | **2** |
> | DIVERSO | 14 | **5** |
>
> I due cali sono l'artefatto dei dump troncati che se ne va. La crescita di MANCA è
> sana: il dump del kit passa da **66 a 83 famiglie misurabili** perché nel frattempo
> erano state scritte le ancore.
>
> ### ⚠ Aggiornamento (atti 102-103): quei «due assi già istruiti» erano uno solo, e non era un asse
>
> - `.atom/divider/separator` → **nessun asse**. L'ancora `.separator` prendeva un `div`
>   di pillole; il divisore vero è `hr.separator`, identico alle quattro larghezze e senza
>   nessuna media query. Ancora corretta, voce cancellata dalla lista.
> - `.atom/level-range/value` → asse reale (xs 3/5, sm+ 8/8) ma è un **valore**: risolto con
>   due variabili per modo, non con varianti. ✅ fatto.
> - `button-group/default` → **risponde già** ai modi (STRING per modo legata alla property
>   `Size`). Aggiungerle un asse la peggiorerebbe.
>
> **Il test MANCA misura la presenza di un asse *variante*, non la responsività** — quindi
> la lista va **riletta**, non eseguita. Per ogni famiglia, in quest'ordine: *l'ancora
> regge?* (due su tre non reggevano) → *risponde già ai modi?* → *il carrier è un valore per
> modo o davvero una variante?*. Solo l'ultimo caso costruisce varianti.
>
> ### Modo di lavoro cambiato (richiesta dell'utente, 06/08)
>
> *«Sono giorni che facciamo censimenti, sonde, tool, e forse avremmo risolto se avessi
> analizzato di persona pezzo per pezzo.»* Ha ragione, e il conto lo dice: in una giornata
> 2 260 righe di documentazione, 3 507 di strumenti, 28 021 di dump, **un** componente
> migliorato — e quattro degli ultimi cinque atti parlavano dell'apparato, non della
> libreria. **Strumenti congelati**: una famiglia alla volta, componente Figma accanto al kit
> reso, si guarda, si corregge, avanti. Le sonde solo come controllo di 30 secondi. Un
> paragrafo per famiglia, non un atto.
>
> Al primo giro «guardando», su `breadcrumbs`, sono usciti un falso allarme (i due separatori
> diversi sono il disegno del kit) e un difetto vero **che nessuno strumento poteva trovare**:
> l'asse `trim` esisteva già, documentato, e le varianti `trim=true` erano identiche alle
> `trim=false`. Un asse che non discrimina è invisibile alla lista MANCA (l'asse c'è), ai
> conteggi di varianti (tornano) e al confronto col kit (guarda il default). Si vede solo
> affiancando due varianti.
>
> ### ✅ Ciclo assi responsive CHIUSO (atti 99-111) — il seguito è un altro
>
> Delle 20 voci: 9 rispondevano già ai modi, **8 non avevano bisogno di nessun asse**, 2
> risolte con variabili per modo, 1 aperta come decisione (`tile/content`, serve una variante:
> a xs l'addon va `position: absolute`, e i mode non lo sanno esprimere).
>
> **Il lavoro che ne esce, ed è più grosso di quello appena chiuso: rifare le ancore.** Sei
> famiglie guardate, sei ancore difettose. Non è sfortuna: i selettori sono stati estratti dai
> template Code Connect, e un template descrive *l'istanza in una pagina* — con le sue utility,
> il suo wrapper, il suo carosello — non il componente. Finché l'ancora è sbagliata ogni misura
> sopra di essa è **precisa e senza valore**, ed è la precisione a renderla credibile.
>
> Due cose concrete da cui partire:
> 1. `misura_kit.mjs` **non stampa le classi effettivamente rese**; `sonda_asse.mjs` sì, ed è
>    così che ho visto `slick-initialized` comparire dove non doveva. Confrontare *chieste* vs
>    *rese* rende visibile a colpo d'occhio un'intera specie di difetto.
> 2. Prima di leggere una serie di numeri come uno scatto, **normalizzarla**: il
>    `padding-bottom` di `Embed/Video` fa 178·377·410·504 ed è sempre il 56,25% della
>    larghezza.
>
> ### Da dove ripartire, in ordine
>
> 0. ✅ `breadcrumbs` **chiuso** (atto 105): `component/breadcrumb/item/max-width`
>    (9999 · 9999 · **60** · 9999) portato da un frame `label-clamp` sulle 4 varianti
>    `trim=true` — serve perché `maxWidth` si *scrive* su un TEXT ma non si *lega*. Provato ai
>    tre modi: a md tronca, a sm e lg no. Inerte al default: i 27 consumatori non si muovono.
> 1. Leggere `scratchpad/gate/risponde-ai-modi.txt`: dice quali delle 20 rispondono già ai
>    modi e vanno tolte dalla lista senza toccarle (**9 su 20**).
> 2. **`Table/Default` solo dopo** aver spiegato il bordo 0 a xs: `.table-bordered`
>    dichiara `border: 1px solid #c6c6c9` **senza media query**, quindi o la sonda pesca
>    una tabella diversa a 375 (`misura_kit` prende la **prima resa** — è così che è nato
>    il difetto di `.atoms/carousel-b-item`) o lo spegne un antenato. Si risolve con
>    `CSS.getMatchedStylesForNode`, non a occhio.
> 3. **I 2 sospetti** che `scatti.mjs` marca da sé (`progress-bar/item`,
>    `.building-blocks/tile/content`): «solo la SCATOLA cambia, le proprietà CSS no».
>    `progress-bar/item` è già smentito — non serve nessun asse.
> 4. Le altre 15 di MANCA, e le 5 DIVERSO.
>
> ### Due cose da non ri-scoprire
>
> - **L'ancora vive nella descrizione Figma, ma `misura_kit.mjs` la legge dai dump.** La
>   catena è `descrizione → figma-<page>.json → misura_kit → scatti`: cambiare la
>   descrizione e rimisurare **non fa niente** finché non si rifà il dump di quella page.
> - **Un censimento su una cartella che un agente sta scrivendo non è un censimento.** Due
>   letture dello stesso file a minuti di distanza mi hanno dato due numeri, e ci ho
>   costruito sopra una diagnosi sbagliata prima di quella giusta.
>
> ## Stato al 06/08, **fine giornata** (atto 99)
>
> **Prima di qualunque cosa: `git pull`**, poi carica la skill `figma-code-sync` **dal
> repo** e `figma-use`.
>
> ### Che cosa è stato fatto: −38 varianti responsive, e i dump ne risentono
>
> Direttiva chiusa: *«seguire il kit, creare meno varianti responsive possibile»*.
> Quattordici famiglie collassate, 8 istanze passate per `swapComponent` sull'erede con
> gli **stessi altri assi**, **zero istanze orfane** in tutto il file (verificato in
> chiamata pulita). Cancello d'ordine superato su 4 pagine e 28 sezioni.
>
> | famiglia | prima → dopo |
> |---|---|
> | `box-message/default/small` | 16 → 4 |
> | `tab/tab` | 8 → 2 |
> | `list/file/item` | 6 → 3 |
> | `Card/bg/stretch` · `Card/detailed/bg-stretch` · `media-wizard` | 4 → 2 |
> | `pill-showcase` · `banner-campagna` · `abstract/vol` | 8 → 6 |
> | `abstract/myposte-conti` · i 4 `hero/scheda-prodotto/*` | 4 → 3 |
>
> > ⚠ **I dump `scratchpad/gate/figma-*.json` e `geometria-*.json` sono ora VECCHI per
> > queste 14 famiglie**: riportano i conteggi di varianti di prima. Il primo passo del
> > prossimo giro è **rifare il dump** (`tools/gate/dump_figma.js` e
> > `dump_geometria.js`, una chiamata `use_figma` per page) — altrimenti `scatti.mjs`
> > riproporrà come «di troppo» varianti che non esistono più. E `misure-kit-*.json` va
> > rifatto comunque, perché l'ancora di `Card/bg/config-01-stretch` è cambiata.
>
> ### Gli strumenti nuovi, e perché servono entrambi
>
> - `tools/gate/riflusso.mjs` — misura l'**impaginazione dei discendenti** del nodo
>   ancorato alle quattro larghezze. È la metà che manca a `scatti.mjs`: una
>   composizione cambia forma senza che una proprietà della radice si muova. **`Footer`
>   rifluisce al settimo livello di discendenza e ha 169 istanze** — che l'08/08 si sono
>   rivelate essere i **ghost**: le vive sono **84** — ed era in cima
>   alla lista dei «di troppo». La profondità è un parametro del risultato: converge a 7,
>   il default è 12.
> - `tools/gate/sonda_asse.mjs` — una famiglia per volta, quattro larghezze, tutte le
>   proprietà affiancate con la riga che cambia marcata. Serve a **smentire a mano** una
>   riga di rapporto prima di eseguirla, ed è così che è stata trovata la cecità di
>   `scatti`.
> - `scatti.mjs` ora: include la **scatola** nella firma quando l'elemento non è fluido;
>   unisce la propria partizione a quella di `riflusso` (raffinamento comune); e
>   confronta l'asse Figma **sui tagli, non sulle etichette** — una variante `md` copre
>   md *e* lg, cascata Bootstrap. Solo quest'ultima correzione ha tolto **quattro falsi
>   disallineamenti** (`Footer`, `Footer-MiCo`, `.atoms/carousel-b`,
>   `box-message/default/medium`: erano già corretti).
>
> ### Che cosa resta aperto, in ordine di valore
>
> 1. **14 famiglie a cui l'asse breakpoint MANCA** — il kit cambia e la famiglia non
>    distingue: `Table/Default`, `Tile/Default`, `.building-blocks/tile/content`,
>    `breadcrumbs` (kit `md | lg`), `button-group/default`, `button-group/chip`,
>    `progress-bar/item` (kit `xs-sm-md | lg`), `.building-blocks/level-range`,
>    `.atom/level-range/value`, `.atom/divider/separator`, `.atoms/carousel-arrows`,
>    `Card/comparison/default`, `.pattern/card/news`,
>    `.building-blocks/advantage-detail-spec/boxed`. **È il ciclo opposto a quello appena
>    chiuso e va misurato con gli stessi due strumenti**; la lista sta in
>    `scratchpad/gate/scatti.txt`, sezione MANCA.
> 2. **4 famiglie con partizione DIVERSA** (non solo «una di troppo»):
>    `.pattern/card/picture/mosaic-stretch` (Figma `xs | sm-md | lg` · kit
>    `xs | sm | md-lg`), `.atoms/carousel-b-item`, `box-message/head-my-poste`
>    (nomi variante `md-xs` e `lg-sm`: non sono bande contigue),
>    `Card/bg/config-01-stretch` (**da rileggere dopo il nuovo dump: con l'ancora
>    corretta le sue 4 varianti sono giuste**).
> 3. **`.atoms/carousel-b-item` ha l'asse giusto e i numeri sbagliati su entrambe le
>    bande**: Figma 14/20×10 a xs e 46×7 a sm; il kit 16/28×13,2 a xs, 46×**8** a sm,
>    46×6 a md (`core.css:7356`, `:7394`, `:7456`). I colori invece combaciano col
>    vendor (`accessible-slick-theme.css:158-185`).
> 4. Le voci del giro precedente non toccate: i 28 candidati scartati per ragioni vere,
>    le 12 quasi-corrispondenze del setaccio delle taglie, i 5 prefissi `.`/`_` da
>    correggere, i 7 STRING condivisi + 21 wrapper.
>
> ### Le tre regole nuove, che valgono oltre questo giro
>
> - **Escludere una proprietà dal confronto è cieco solo in un regime.** La firma teneva
>   fuori la scatola con una ragione giusta per una card e falsa per un pallino di
>   carosello, dove la scatola *è* il rendering. Dichiarare l'esclusione in un commento
>   non basta: va ricontrollata sul caso. Lo strumento scriveva perfino *«"Di troppo" è
>   una DOMANDA, non un verdetto»* — e l'avevo letta come verdetto.
> - **Un'ancora può puntare alla cosa giusta in uno stato solo.** A xs il kit **toglie
>   `mode-ctaset` via JS**: stesso nodo DOM, selettore che non trova niente a 375, e il
>   verdetto che ne usciva era «una variante di troppo». Le classi che il JS aggiunge o
>   toglie col breakpoint non appartengono all'identità del componente. Corollario: una
>   famiglia che si misura solo ad alcune larghezze è **non giudicata**, non
>   giudicata-stretta.
> - **Una guardia che ricalcola ciò che hai già contato non è ridondanza.** Su `tab/tab`
>   avevo scritto «attese 4 varianti da tenere»: erano 2. Lo script si è rifiutato invece
>   di cancellarne sei sulla mia aritmetica.
>
> ## Stato al 06/08 (atti 82-83)
>
> **Il cancello di fedeltà ha una catena completa e rieseguibile**, e il numero che conta
> — «famiglie confrontabili con la resa del kit» — è passato da **10/167 a 56/167**.
> Quattro passi, nell'ordine, tutti in `tools/gate/`:
>
> 1. `node tools/gate/ancore.mjs --dai-template` — estrae i selettori dai 256 template
>    Code Connect (132 righe). **Non si indovinano: il repo li sa già.**
> 2. `node tools/gate/vaglia.mjs <candidati.tsv>` — scarta con motivi contati: selettore
>    condiviso da più famiglie, sottoinsieme di un altro, sole classi di utilità,
>    famiglia che in Figma non esiste, famiglia che l'ancora ce l'ha già.
> 3. `node tools/gate/ancore.mjs --proponi <vagliati.tsv>` — verifica che il selettore
>    **renda** su una pagina di produzione, e sceglie la pagina che ne rende di più.
> 4. `node tools/gate/ancore.mjs --discrimina <piano.tsv>` — verifica che prenda **una
>    cosa sola**. Il passo 3 da solo non basta e non è un dettaglio: `.mb-2` è la radice
>    vera del template di `stepper` e rende su 23 pagine, cioè lo supera — misurando un
>    margine a caso.
>
> Poi si scrive in Figma (una chiamata `use_figma` per page, con guardia che salta chi ha
> già un `@ancora`), si **rifà il dump** con `tools/gate/dump_figma.js` e si rieseguono
> `gate_fedelta.mjs` e `ancore.mjs --verifica`. Stato al 06/08: **56 verde, 101 giallo,
> 10 rosso; 56 ancore verificate contro il kit renderizzato, 0 rotte.**
>
> **Trappola trovata il 06/08, da non ri-scoprire**: nell'estrattore, una `class=` che
> contiene un'interpolazione (`class="box-messages box-messages-medium ${stateClass}"`)
> faceva **scendere la regex al figlio** — `.box-body`, che è il corpo condiviso da tutte
> le box e in produzione prende 14 elementi in 4 forme. Il risultato era un selettore
> valido, che risolve, che rende: **superava ogni controllo esistente**. L'ha trovato
> `--discrimina`, ed erano **una dozzina di famiglie ancorate a un figlio**.
>
> ⚠ Il cancello avverte quando i dump hanno età diverse. Al 06/08 le page **Action,
> Foundations e Overlays** portano una fotografia della sera prima: non sono state
> toccate, ma il loro verdetto è di ieri.
>
> ## Stato al 05/08, **notte** (atti 69-74)
>
> **Prima di qualunque analisi: `git pull`**, poi carica la skill `figma-code-sync` **dal
> repo** e `figma-use`. Misure nuove nel repo, da **non** ri-derivare:
> `scratchpad/kit-misure-titoli.md` (50 pagine × 6 larghezze, la rampa dei titoli),
> `scratchpad/kit-misure-link-default.md` e `kit-misure-raggio-bottoni-testo.md` (5 131
> letture di `.btn` reso), `scratchpad/diagnosi-ghost-residui.md`,
> `scratchpad/censimento-salti-di-tier.md`.
>
> ### Il fatto della giornata: **quattro voci su cinque erano un'altra cosa**
>
> Non «false» come ieri — *un'altra cosa*. La riga descriveva un difetto reale con il
> **locus sbagliato**, e chi l'avesse eseguita avrebbe lavorato nel posto sbagliato:
>
> | la voce diceva | era |
> |---|---|
> | «`link/default` è 28 dove il kit rende 24» | **già chiusa il 01/08**. Il difetto vivo è che PIANO la dà per barrata, HANDOFF per aperta, e una terza riga di PIANO la usa come **premessa corrente** |
> | «l'anello resta ritagliato perché l'`icon-wrap` sporge di 2px» | la sporgenza è un **fantasma dell'invisibilità**: le 7 istanze con quell'icona **visibile** stanno a `dy=0` |
> | «`extralarge` è più piccolo di `large`» | i due stili modellano **due elementi diversi**, e nessuno dei due era fedele: uno aveva la rampa giusta col peso dell'altro, l'altro un peso che il kit **non rende mai** |
> | «4 varianti su 16 hanno raggio 999 dove il kit dà 10» | **il kit rende la pillola**: 30 dichiarato, tagliato a 26 = metà altezza, in produzione su 8 pagine |
> | «la scala di spacing non ha i gradini 40 e 80» | le **primitive** ce li hanno. A fermarsi a 32 è il **tier semantico**: manca il ruolo, non il valore |
>
> **Ri-misura la voce prima di eseguirla** resta la regola più redditizia del progetto. E
> quest'anno il corollario nuovo: **chiudere una voce non basta, bisogna andare a cercare
> chi la citava come premessa.**
>
> ### Cosa è stato chiuso
>
> - **I titoli, spezzati per elemento** (decisione dell'utente, atto 73). `heading/large` è
>   l'`h1`: peso portato a **600**, e i **62** titoli di pagina su Section ora rendono la
>   rampa del kit (30 nodi 28/42, 32 nodi 36/44). `.title-large` ha finalmente un carrier
>   suo: **`component/offcanvas/title`** 28/42/700 costante. L'ordine non era libero — prima
>   il carrier, poi lo spostamento, poi il peso.
> - **Il ritaglio di `link/default`**: 68 anelli su 68 ora liberi. Il kit rende
>   `:focus-visible` `3px #E47701` con offset 0.
> - **3 anelli su 68 col raggio sbagliato** (`button/text/on-brand`) e **96 legami** di
>   `button/icon/on-light` ripuntati dalla primitiva al semantico, a resa zero.
> - **I due stili che legavano una primitiva**: 2 scritture, **79 letture di nodo** sistemate
>   senza toccare un nodo.
> - **Due ghost migrati** con delta zero; **la riga fantasma di `bacheca` rimossa** dopo la
>   misura che ha falsificato l'ipotesi «pezzo vero modellato male».
> - **La tavola dell'elevazione**: quattro campioni per breakpoint, dove prima una nota
>   spiegava perché non si vedeva niente.
>
> ### Le regole nuove
>
> 1. **Una voce barrata non protegge le righe che la citavano.** Il fatto smentito continua
>    a circolare dentro le motivazioni di altre decisioni, dove nessuno lo rilegge.
> 2. **Prima di confrontare una famiglia col kit, confrontala con sé stessa.** I 3 anelli
>    sbagliati, il pin mancante, il pallino `01` rimasto sul ghost: tutti trovati così, e
>    nessuno richiedeva un riferimento esterno.
> 3. **Il numero grande e il numero da scrivere sono due numeri diversi.** 1 215 salti di
>    tier → 846 nodi + 2 stili; e i 2 stili da soli ne cancellano 79. Chi non separa
>    `bound` da `viaStyle` lavora sul numero sbagliato.
> 4. **Un nome sbagliato non si vede dai valori, si vede dai consumatori.** 62 titoli di
>    pagina e 2 pannelli sotto lo stesso stile sono due popolazioni: nessuno stile può essere
>    fedele a entrambe.
> 5. **Una scrittura di testo è una scrittura di dimensione**: il cancello d'ordine va
>    rimisurato dopo l'**ultima** scrittura, qualunque cosa fosse.
> 6. Trappole API nuove: `setSharedPluginData` rifiuta i trattini nel namespace;
>    **`swapComponent` non restituisce il nodo**; `ComponentNode.instances` **dipende dalle
>    page caricate** (6→13 nella stessa sessione) e **non esiste sui `COMPONENT_SET`**.
>
> ### Stato del ramo e dei cancelli
>
> Ramo `claude/resume-work-with-agents-31ywyj`, **PR #13**. `npx tsc --noEmit` → 0 errori;
> `npx figma connect parse` → **256 template**. Cancello d'ordine verificato su Foundations
> e Section (origine `0/0`, tutte le sezioni a `y=0`, gutter 200, zero materiale sciolto).
> `kit_posteit_current` non toccato.
> ⚠ **Niente è pubblicato in Figma.**
>
> ### Cosa resta aperto, in ordine di valore
>
> - **Ritirare `heading/extralarge`**: 4 consumatori da ripuntare (2 titoli di card a xs, 2
>   «54%» in `file-upload`), ancore in misura.
> - ~~**1 215 legami diretti a `.Primitives`**~~ → **fatto** (atti 76-77): **1 215 → 174**, di
>   cui 53 non sono lavoro (49 campioni di Foundations, 4 su `.backup`). I **455** di
>   Containment non erano override ma **letture ereditate**: ripuntare i 2 main di
>   `link/default` le ha chiuse tutte. I **200** di `tab/tab` erano l'unico gruppo con una
>   domanda di fedeltà dietro, e **il kit dice 20** — né i 24 del main né i 16 dei
>   consumatori. **Restano 121, ed è una classe sola**: colori legati a `strokes`
>   (`transparent/full/0` ×103, `blue/33` ×12, `yellow/80` ×6). Non è arretrato, è
>   **vocabolario mancante**: serve battezzare il ruolo del *bordo trasparente*, che nel kit
>   riserva lo spazio del bordo senza disegnarlo.
> - ~~**6 ghost restanti**~~ → **chiusi tutti** (atti 78-79): **nessun ghost ha più istanze su
>   page vive**. Ricostruiti i 2 che erano dipendenze vive; **tolti** i 2 il cui uso il kit non
>   rende; `back-sm-xs` risolto **per composizione** dopo la misura — breadcrumb dove il kit lo
>   rende intero (MyPoste), niente dove il kit non rende niente. Le istanze residue vivono
>   tutte dentro altri ghost e muoiono con loro.
> - `abstract/myposte-bacheca` a xs: mancano **pillole** e **«Applica e cerca»** (misure
>   pronte); `.building-blocks/list/item` non ha gli assi `has-subtitle`/`has-icon`;
>   `text-field/search` rende **due bottoni** dove il kit ne ha uno.
> - Il gap dell'icona **in coda** di `link/default` non esiste nel kit.
> - Dai giri precedenti: `card-content-p` (duplicazione confermata, **consumatori contati con
>   tre numeri diversi**); rename Code Connect; rifacimento di Backup e «Pagine di esempio»;
>   conversione Pagine → frame.
>
> ## ⚠ Stato al 05/08, **sera** (atti 44-68) — storia, superata dal blocco qui sopra
>
> **Prima di qualunque analisi: `git pull`**, poi carica la skill `figma-code-sync` **dal
> repo** e `figma-use`. Le misure della giornata sono nel repo e **non vanno ri-derivate**:
> `scratchpad/kit-misure-*.md`, in particolare `kit-misure-campi-bordo.md`.
>
> ### Il fatto che vale più di ogni singola riga chiusa
>
> **Dieci voci di backlog su cui ho lavorato erano false o stantie, e due le avevo scritte
> io** — una era già falsa nel momento in cui la scrivevo. Non «imprecise»: *false*, cioè
> descrivevano un difetto che il file non ha. Il bordo dei campi disabilitati, l'anello blu
> di `text-field/search`, l'hover inventato, le 17 Label, l'altezza dei chip, la
> sottolineatura, lo stepper, `heading/extralarge`, `abstract/search`, `Box-Rack`.
> **Ri-misura la voce prima di eseguirla**, sempre, e conta quanto ti costa il non farlo:
> qui il conto è dieci righe.
>
> Corollario positivo, misurato **quattro volte** in una giornata: **il carrier giusto
> spesso esiste già nel file, senza consumatori.** Prima di creare un token, uno stile o
> una property, cerca se c'è già — la risposta è stata sì nel 4 casi su 4 in cui l'ho
> chiesta.
>
> ### Cosa è stato chiuso
>
> - **L'anello di focus, su 12 famiglie** (108 anelli) più le 5 varianti dei campi Input.
>   Non è un asse e non è «una variante per famiglia»: è una **property BOOLEAN
>   `Focus Ring`, default `false`**, su ogni variante che può legittimamente mostrarlo —
>   proposta dell'utente, migliore della mia. La regola di composizione sta nei template
>   Code Connect: sui bottoni `:focus` e `:hover` **condividono la dichiarazione**, quindi
>   la resa fedele è `State=hover` + `Focus Ring`, e l'anello **non esiste** su
>   `State=enabled` (eccezione misurata: `button/text/*` a `Size=xs`, dove l'hover
>   sottolinea e il fuoco no).
> - **Tutta la famiglia del bordo dei campi Input**, la superficie bianca mancante (51
>   nodi), la spunta del checkbox, la variante `active` di `text-field/search`, l'icona di
>   login, tre righe di tipografia, il rename `advantage` (seguendo il kit).
> - **L'inventario della salute delle variabili**: sei righe di backlog cadute in un solo
>   censimento (Theme morta, pin di modo, deleted-still-bound, library icone).
> - **956 descrizioni di token su 956.**
> - **I ghost: erano 8, non 56** — v. sotto.
>
> ### Le regole nuove, e dove sono scritte
>
> Tutte riportate nella skill `figma-code-sync` (§0b, §0c, §2, §3, §6a, §9, §12):
>
> 1. **`parent === null` non identifica un ghost: anche un main *remoto* non ha parent.**
>    Il test è `parent === null && remote === false`. Un censimento sbagliato dava **56
>    ghost** dove ce ne sono **8**: gli altri 48 erano la library di icone che fa il suo
>    mestiere. L'errore fabbrica un backlog di pulizia dal nulla, e costa un `&&`.
> 2. **Una lettura uguale al valore di partenza non è la misura di «non cambia» finché non
>    hai escluso il fotogramma zero di una transizione.** Il primo bordo a fuoco dava il
>    colore a riposo, e ci avrei costruito sopra una correzione di 5 varianti nella
>    direzione sbagliata. Rimedio strutturale: **chiedi al motore quali regole matchano**
>    (CDP `CSS.getMatchedStylesForNode`) invece di dedurre la cascata.
> 3. **Una regola vuota non è l'assenza di una regola, è l'assenza di una
>    *specializzazione*** — il `:focus` della searchbar è vuoto e il campo diventa blu lo
>    stesso, per la regola generica.
> 4. **`absoluteRenderBounds` giudica la geometria, non la pittura.** Un'ombra su un nodo
>    con `fills: []` non dipinge, e i bounds crescono lo stesso: quando la prova geometrica
>    e quella a pixel divergono, vince quella che guarda i colori.
> 5. **`findOne` per nome scende dentro le istanze annidate**, quindi una guardia di
>    idempotenza salta famiglie in silenzio dichiarandole «già fatte». Il test giusto
>    esclude gli id con `;`.
> 6. **Una guardia troppo stretta costa quanto una troppo larga, e più in silenzio.**
>    Scrivi prima la frase che vuoi verificare, poi controlla che il codice sia quella frase.
> 7. **Il nome Figma descrive, l'id Code Connect referenzia.** Rinominare il componente per
>    seguire il kit è giusto; rinominare l'`id` del template no — altri template lo
>    risolvono per stringa e `findConnectedInstance` fallisce restituendo un ErrorHandle
>    **truthy**.
> 8. **Un controllo che confronta il codice con uno *snapshot* del file invecchia con lo
>    snapshot**: rigenera il dump nello stesso commit della modifica Figma.
> 9. **Un generatore di descrizioni è anche un censimento**, se gli fai *confrontare* i
>    valori invece di stamparli.
> 10. **Icone e illustrazioni si prendono sempre dalla library esterna** (direttiva
>     dell'utente, ora in `CLAUDE.md`): devono arrivare come istanze di main `remote`, e una
>     guardia che ne scrive una deve rifiutarsi se il componente scelto non lo è. Se la
>     library non ha ciò che il kit rende, **il buco è il risultato**: segnaposto dichiarato,
>     mai un glifo plausibile.
>
> ### Stato del ramo e dei cancelli
>
> Ramo `claude/riprendi-lavori-icpmiw`, PR #12. Cancelli verdi al momento della consegna:
> `npx tsc --noEmit` → 0 errori; `npx figma connect parse` → exit 0, **256 template**, zero
> `node-id` duplicati; `node tools/check_template_props.mjs <dump.json>` → pulito su 163
> confronti, 5 letture su istanze figlie non confrontate, 93 template saltati perché il loro
> `fileKey` è quello della library icone (`wh4cIS4loTocyflgpCl1ce`).
> ⚠ **Il dump `component-props.json` non è nel repo**: si rigenera da Figma con
> `tools/dump_component_props.js` dentro `use_figma`, ed è la ragione per cui questo è un
> cancello **manuale** e non di CI. Rigenerarlo *prima* di ogni esecuzione del controllo —
> un dump vecchio produce un falso positivo che sembra un difetto vero, completo di node-id
> (è successo, il 05/08, sulla property `Focus Ring` appena creata).
> Cancello d'ordine della tavola verificato su Action, Input, Containment,
> Section, Foundations, Navigation. `git diff --name-only origin/main..HEAD --
> kit_posteit_current` → **0 file**: il kit non è stato toccato.
>
> **⚠ Niente è pubblicato in Figma** — resta la decisione umana che blocca tutto il resto.
>
> ### Cosa resta aperto (dettaglio in `PIANO.md`)
>
> - `link/default`: anello **tagliato** dal clipping, e altezza **28** dove il kit rende 24.
> - `button/text/on-{white,light}`: raggio 999 contro 10 su 4 varianti su 16.
> - `heading/extralarge` (28) **più piccolo** di `large` (36) a lg/default.
> - Sei ghost residui; `card-content-p` che duplica `body/medium/regular` (67 consumatori);
>   la scala di spacing senza i passi 40 e 80; il titolo della cart-bar (compromesso già
>   dichiarato).
> - Dai giri precedenti: bottoni `on-*`; rename Code Connect; rifacimento di Backup e di
>   «Pagine di esempio»; conversione Pagine → frame (`PIANO.md` cap. 5).
> - **Difetti del kit da segnalare a chi lo mantiene**: `.link-lever` ha un refuso px/rem;
>   la regola `.lever .icon` non ha markup; alla library manca il glifo `business-account`.
>
> ## ⚠ Stato al 05/08, mattina (atti 31-43) — storia, superata dal blocco qui sopra
>
> **Prima di qualunque analisi: `git pull`**, poi carica la skill `figma-code-sync` **dal
> repo** e `figma-use`. Le misure di questa giornata sono nel repo e **non vanno ri-derivate**:
> `scratchpad/kit-misure-{toggle,upload,modal,list-file,bottoni,residui,tag-a-button}.md`.
>
> ⚠ **E prima di eseguire una voce di questa lista, ri-censiscila.** Il 05/08 la voce in cima
> — «consolidamento dei bottoni, approvato e **mai eseguito**, 597 istanze `href`» — era già
> stata eseguita per metà il **31/07** (atto 4: `button/href` sciolto, 124 varianti
> eliminate), e le 597 istanze comprendevano 550 su una page **poi svuotata**. Il numero su
> cui la voce era dimensionata era sbagliato già quando è stato scritto qui. *Un documento di
> consegne invecchia più in fretta del file che descrive.*
>
> ### Dove siamo
>
> **Il Parcheggio 10 è chiuso** (05/08, atto 42): la parte che mancava davvero era la property
> **non visiva** `Is Link` — BOOLEAN, default `true`, sugli 8 set che emettono `.btn`, letta
> dagli 8 template Code Connect, che ora emettono `<a href>` **oppure**
> `<button type="button">`. Nel kit di produzione entrambi i tag sono reali (199 `<a>` / 73
> `<button>`, e su `btn-cta` il `<button>` è la maggioranza), e che **non** sia un asse
> variante è misurato: 22 combinazioni di classe su 23 identiche fra i due tag, a 4 larghezze,
> su 49 proprietà calcolate.
>
> **Il gate del repo era rotto e diceva di no**: `npx tsc --noEmit` dava **10 errori** (4
> template di testata, segnaposto `never[]` rimasti dal ritiro degli atomi dell'atto 26)
> mentre §8 di questo documento prometteva «nessun errore». Ora sono **0**; `parse` resta a
> 261 template, zero `node-id` duplicati.
>
> **Il ciclo di fedeltà demo è chiuso** — nove lotti, atti 31-41 di `ELIMINAZIONI.md`. La
> direttiva che lo governa resta in vigore e vale per qualunque lotto futuro: *tutto ciò che il
> kit rende, demo comprese, deve esistere in Figma nella forma corretta*, e **la fedeltà vince
> su praticità, costo di migrazione e raggio d'azione**.
>
> Il perimetro di partenza — «24 famiglie solo-demo» — **si è dissolto misurandolo**: due erano
> di **produzione** (la card wizard e `.modal-basic`), una aveva **l'ancora sbagliata** (lo
> slider), una è **confluita** in un'altra famiglia (`file-upload_small` → `list/file/item`) e
> una **non esisteva**. *Il numero era la misura di ciò che il censimento sapeva, non di ciò
> che il kit rende.*
>
> ### Cosa fare adesso, in ordine
>
> 1. **La pubblicazione della libreria** è la decisione umana che blocca tutto il resto: niente
>    è pubblicato, e questo tiene fermi i **261 template Code Connect**.
> 1-bis. **Voce nuova e in cima, perché è un buco negli strumenti**: nessun controllo confronta
>    le property **lette** dai template Code Connect con quelle **dichiarate** dai componenti.
>    Il 05/08 il template della testata leggeva una property che non esiste dal 31/07, e né
>    `parse` né `tsc` se ne accorgono. È meccanico da scrivere e va scritto.
>
> 2. **Restano in `PIANO.md`**: i bottoni `on-*` (Parcheggio 2 e 3 — **non** assorbiti dal 10,
>    come la vecchia scheda diceva: i consumatori `on-dark` sono oggi **10 istanze**, tutte su
>    Containment, quindi la migrazione è piccola e la domanda è di modellazione); il rename
>    Code Connect, che ora ha una **lista misurata** — **19 template su 168 puntano a set
>    fantasma**, e non è una lista di cancellazioni: per ciascuno va chiesto prima se il kit
>    rende ancora quella cosa; il rifacimento di Backup e di «Pagine di esempio»; la
>    conversione Pagine → frame (cap. 5), che decide 9 di quei 19.
> 3. ~~**Aperture dichiarate e misurate**, piccole~~ — **tutte e tre chiuse il 05/08**
>    (atto 43), e nessuna era come la descriveva la sua riga: il token di ruolo del disabled
>    **non era sbagliato, ne mancava uno** (misurato: il bordo del bottone disabilitato *è*
>    `#E2E2E6`, quello del controllo `#C6C6C9` → creati
>    `color/interaction/control/{border,icon}/disabled`); `.switch-round` è un **asse
>    variante**, non un modo (invariante a 7 larghezze); e la «sesta combinazione di caption»
>    è la regola `@media (max-width:767)` sul `border-top`, che vale per un solo `placement`
>    perché sulle `-bottom` perde per specificità.
> 4. **Modificatori `.btn-*` senza famiglia**, misurati il 05/08 e non chiusi: `btn-xs-expand`
>    (l'unica regola di modo vera — `width:100%` sotto 768, quindi **FILL**, non un numero),
>    `btn-ellipsis`, `btn-cta` con etichetta, `btn-xxs`/`btn-addon` (solo demo, ma in perimetro
>    per la direttiva del 04/08).
>
> ### Le sette regole che questa giornata ha prodotto
>
> 1. **Prima di cancellare, chiedi cosa renderizza.** Una lista costruita sui **nomi** propone
>    cancellazioni; la stessa costruita sulla **resa** propone rinomine — e sono conclusioni
>    opposte sullo stesso dato. `warning` era l'errore chiamato con un altro nome.
> 2. **Un override d'istanza è un muro fra la correzione e ciò che si vede.** «Fixa la sorgente
>    e le istanze si sistemano» vale solo per i campi che le istanze **non** hanno sovrascritto.
>    La verifica non è «il main ha il valore giusto» ma **«l'istanza coincide col suo main»**:
>    un confronto fra due nodi, non la lettura di uno. Costò 12 istanze su 16 già «corrette».
> 3. **Il controllo positivo è ciò che rende una prova negativa una prova.** I tre colori di
>    stato compaiono su **213** elementi della pagina e **zero** volte nei sottoalberi upload:
>    è il 213 a dare valore allo zero. Vale anche per lo strumento — `forcePseudoState` basta
>    per `:focus` e non per `:hover`.
> 4. **Un asse variante che non discrimina niente è peggio di un asse mancante**, perché
>    *sembra* copertura. E il suo opposto: **una matrice sparsa è il modo in cui il modello
>    dice una regola del kit** (`form=lg` non esiste sotto 992 perché lì una `.modal-lg` è
>    larga quanto una normale).
> 5. **La fedeltà non è la resa migliore, è la resa del kit.** La falce bianca di 1,75px agli
>    angoli della modale è un difetto del kit: riprodurla è ciò che la rende visibile a chi può
>    correggerla. Figma la nascondeva con `clipsContent`.
> 6. **Una misura giusta attribuita all'asse sbagliato** produce un modello che sembra
>    confermato dai numeri. Il padding della card è responsive **e** per variante: la coppia
>    «16/24» era giusta, ma era un asse di **modo** letto come asse di variante.
> 7. **Uno swap non è mai «solo» uno swap quando cambia una dimensione.** +2px su 57 bottoni
>    hanno fatto uscire una page dal cancello con sei difetti. Il lavoro vero è il riflusso, e
>    **va calcolato, non aggiustato a occhio** (la prima correzione a occhio portò le
>    sovrapposizioni da 1 a 2).
>
> ### Trappole nuove, da non ripagare
>
> - **`createSlot` è un metodo del `COMPONENT`**, non del global `figma`; e su un
>   **component set** crea **una property per variante** (10 varianti → 16 slot omonimi). Si
>   unificano puntando ogni nodo `SLOT` alla stessa chiave con
>   `componentPropertyReferences = { slotContentId }`. Lo fanno già `tab/tab` e `progress-bar`:
>   **quando l'API non offre l'operazione che ti serve, cercala in un componente del file già
>   costruito bene** — è documentazione eseguibile.
> - **`isMask: true`** spiega un rettangolo grigio che «dipinge» dentro un pomello blu: non
>   dipinge. `absoluteRenderBounds === null` è la sua firma.
> - **Un gitignore che elenca un prefisso esatto** è una guardia che vale solo per il nome che
>   qualcuno ha usato la prima volta: un agente ha scritto `__renderL6_*` dove il pattern
>   diceva `__render_*`, e 54 file sono finiti in un commit.
> - **Una transizione fa misurare un fotogramma**, e i valori intermedi sono tutti plausibili.
> - **Un'ancora sbagliata è più pericolosa di un'ancora mancante**: senza ancora una famiglia
>   finisce in una lista da verificare, con l'ancora sbagliata è «a posto». E una famiglia può
>   avere **due copie del markup**, con l'ancora registrata sulla copia debole: la domanda non
>   è «esiste il markup» ma **«quante copie ne esistono, e chi le include»**.
>
> ### Difetti **del kit** trovati misurando, da segnalare a chi lo mantiene
>
> Il blocco dello scorrimento della modale **non funziona**, per due cause indipendenti; il
> trigger del `loginModal` **naviga invece di aprire**; `#modal-up-01` ha **zero** trigger nella
> sua pagina; il checkbox disabilitato e selezionato ha un contrasto di **1,32:1**; due
> `<datalist>` su tre non sono collegati per un refuso (`marcator0` / `marcatori0`); il secondo
> `<li>` della lista caricata manca di `visible-xs`; e il checkbox in errore+disabilitato vince
> per **ordine di sorgente**, quindi riordinando due blocchi del CSS cambierebbe resa mentre il
> radio no.
>
> ## ⚠ Stato al 01/08, notte (atti 14-26) — **leggi questo**, poi `CLAUDE.md`, poi il resto come storia
>
> **Prima di qualunque analisi: `git pull`** (il lavoro gira anche in sessioni cloud),
> poi carica la skill `figma-code-sync` **dal repo** e `figma-use`.
>
> ### La direttiva che governa tutto, e che è cambiata
>
> **«Vai sempre in fedeltà di resa vs kit.»** Non è una preferenza fra due criteri: la
> fedeltà **vince sempre** su praticità, costo di migrazione, raggio d'azione, numero di
> consumatori da verificare. Il raggio d'azione non è una ragione per non correggere — è
> una ragione per correggere **con la firma geometrica e il cancello d'ordine**. La
> praticità decide solo dove la fedeltà non discrimina (a xs il container è fluido:
> *nessun* numero per modo è fedele, quindi lì si sceglie con altri argomenti e **si
> dichiara che è una scelta**). Testo completo in `CLAUDE.md`, prima delle non negoziabili.
>
> ### La griglia `tech` — leggerla **prima** di chiamarla difettosa
>
> Spiegata dall'autore e verificata riga per riga su `bootstrap.css`. Non è un difetto,
> è un compromesso, ed è quello giusto: le due famiglie
> `tech/grid/width/{container,content}/col-N` sono **la stessa colonna misurata due
> volte, con e senza gutter**, ed esistono perché **Figma non sa fare margini negativi**.
> La costante 24 fra le due è il gutter, ed è voluta.
>
> ```
> riga = box del .container | box col-N = (N/12)×riga (CON gutter) | contenuto = box−24
> ```
>
> **Il limite del compromesso è una base sola**: in Bootstrap qualunque colonna si
> ridivide in 12 e la riga annidata vale il **box** della madre, quindi il box è la
> misura *componibile* e il contenuto è *terminale*. Oltre il primo livello il numero
> **va calcolato, non cercato** (`col-6` dentro `col-10` a md = 401,67, e in tabella non c'è).
> Ribasata il 01/08 (atto 15): `sm` 743 → **744**, `xs` 743 → **767**; 114 nodi riletti,
> 12 mossi, **tutti in crescita** — fra due valori difendibili si sceglie quello i cui
> errori sono recuperabili. I viewport di default (xs = 390) sono **di prototipazione**,
> non breakpoint.
>
> ### Chiuso nella notte del 01/08 — atti 14-22 di `ELIMINAZIONI.md`
>
> Nove voci di backlog chiuse. **Sette avevano la causa scritta sbagliata**: i numeri
> nei documenti erano quasi sempre giusti, la diagnosi quasi mai.
>
> - **atto 14** — le due voci «alta» chiuse, e *nessuna delle due era il difetto
>   descritto*. `tech/container/inner-{min,max}-width` corretti al solo modo xs
>   (312 → **336**, 719 → **743**), zero differenze di resa: la diagnosi del 31/07
>   («gutter pair sottratto due volte») aveva **l'aritmetica giusta e il locus
>   sbagliato**. `button/default/height-md`: i 12 «legami» erano **override d'istanza
>   che ripetevano il valore del main**, e **due variabili portano lo stesso nome**.
> - **atto 15** — la griglia ribasata (sopra). E la lezione che è costata la previsione:
>   **una previsione sui soli legami diretti è un limite inferiore, non una previsione** —
>   predetti 9 nodi, mossi 12, i tre in più arrivavano da un **alias**. Il raggio d'azione
>   di un token è la chiusura transitiva degli alias entranti, e va calcolata *dentro*
>   lo script di previsione.
> - **atto 16** — ghost `CTA` (57 varianti) **migrato** su `link/default`: 12 istanze
>   vive, etichette verbatim, 50 → 28. **La famiglia giusta la decide la cascata, non
>   il nome**: `.btn.btn-link` azzera il padding e il raggio che `.btn-xs.btn-default`
>   aveva appena messo — ed è proprio quel paio a separare `button/text/*` da `link/default`.
> - **atto 17** — `link/default` portato a **24** (il kit dà `padding:0`), eseguito
>   *subito dopo* la direttiva di fedeltà pur avendo consumatori in tutto il file.
> - **atti 18-20** — l'hero (i 16px sono un **margine**, fuori dal box: il primo passo da
>   solo peggiorava la resa); `wizard/content-width` (rapporto giusto su base sbagliata);
>   l'`h1` in pop, che mancava di 0,02px e non andava corretto sul valore.
> - **atti 21-22** — il 719 del Footer **non era digitato a mano**, era derivato da una
>   variante che dichiara un breakpoint e ne rende un altro; poi il censimento
>   nome-variante ↔ modo esteso a **tutto il file**, col falso positivo che era del
>   censimento e non del file.
>
> ### Il censimento — `CENSIMENTO.md`, il deliverable di questa sessione
>
> Fotografia dei due lati e loro differenza: 146 include / 73 famiglie CSS / 54 pagine da
> un lato, **201 famiglie Figma** dall'altro, unite da `scratchpad/join.py`. Il titolo
> non è quello atteso: **il kit è coperto — mancava la documentazione, non i componenti.**
>
> - **Ancoraggio eseguito** (§9): 86 famiglie ancorate a mano da agenti, 79 `certa` +
>   7 `probabile`, **zero non trovate**. Sulle 174 famiglie di page vive: **0 senza
>   citazione, 0 senza descrizione** (erano 113 e 68).
> - **La lista «da togliere» si è dissolta** (§10): derivata dalla *forza dell'ancora*,
>   **nessuna famiglia su 199 è ancorata solo a materiale morto**. Le 27 che toccano un
>   include morto toccano anche un vivo.
> - **L'unica lacuna vera**: il **secondo «stepper»** — `<ol class="steps steps-vertical">`,
>   `core.css:11900-11932`, reso da `cerca-spedizioni.shtml`. Trovato da
>   `stepper.figma.ts`, cioè dal template Code Connect di un *altro* componente.
> - **Quarto asse scoperto: la forza dell'ancora.** Il kit ha **21 include morti** e
>   **24 solo-demo**, e alcune famiglie Figma poggiano solo su quelli.
> - **Nove fonti d'ancora**, non sei: core.css · CSS app · vendor · tutti i markup · JS ·
>   stringhe di contenuto · **showcase** · **Code Connect `.figma.ts`** · **sorgenti SCSS**.
>   Lo showcase da solo ha invalidato quattro candidati alla rimozione.
> - **Limite dichiarato**: i ghost **non sono rilevabili per page**, quindi `ghost=no`
>   non è una prova.
>
> ### Chiuso il 01/08, seconda tornata — atti 23-24
>
> - **Il secondo stepper è costruito** (atto 23), cioè l'unica lacuna che il censimento
>   avesse trovato: `.atom/steps/item` **11666:3035** (`state = default|active|passed` ×
>   `ultimo`) e il contenitore `steps` **11668:221**, sezione Progress di Feedback,
>   accanto all'omonimo con cui non va confuso. Misurato dal DOM su **nove larghezze**:
>   **nessuna regola responsive**, e `.steps-vertical` **non ha nessuna regola CSS** in
>   tutto il kit. Template Code Connect per entrambi; `figma connect parse` passa su 273.
>   La lezione: **un margine negativo in CSS non è mai solo posizione** — quello di
>   `.step-desc` sposta *e* accorcia, e l'accorciamento si vede solo quando il testo va a
>   capo. Reso con due meccanismi diversi (gap −2, pallino abbassato di 2), altezze
>   identiche al kit a qualunque numero di righe.
> - **`.btn-filter`: causa giusta, bersagli sbagliati** (atto 24, indagine). La classe è
>   morta davvero — su 9 pagine × 2 larghezze × 2 stati la coppia `#eef0ff`+`#0047bb` non
>   compare **mai**. Ma le **191 istanze sono del figlio, su Backup**, e il figlio sta
>   bene: il parent ne ha **1 sola viva**, ed è un **selettore di conto** (`a.link-lever`)
>   travestito, su una variante su cinque di `abstract/myposte-conti`. Il parent **si
>   ritira, non si ripara**: non è fedele nemmeno alla classe morta.
>
> ### Ritiro eseguito il 01/08 — atto 25
>
> `.legacy/accordion-header/search/parent` **ritirato**, autorizzato dall'utente. Il perimetro
> si è allargato di un passo per un fatto emerso solo mettendo le mani sul nodo: `xs-1` e
> `xs-2` di `abstract/myposte-conti` **non erano due breakpoint** ma due rese alternative
> dello stesso selettore di conto — xs-1 le pillole (che il kit rende), xs-2 una barra piena
> col chevron (che il kit non rende mai). Tolta l'istanza legacy, xs-2 restava senza il suo
> unico contenuto: **eliminata la variante**, costo 1 istanza su Backup dentro un frame
> chiamato `breakpoint=breakpoint5`; `xs-1` rinominata `xs`. Le 4 varianti superstiti hanno
> **checksum identico**. Il set ritirato **non è cancellato: è ghost** con 5 istanze residue,
> e muore con Backup.
>
> ### Backup dichiarata inesistente — atto 26
>
> L'utente cancella la page **Backup**: da qui in avanti non è un argomento per niente.
> Verificato prima: **27 main ci risiedono, zero consumatori fuori da lì**. Ritirati i tre
> componenti tenuti in vita da una ragione ora falsa (`.atom/main-menu-item`,
> `.atom/top-menu-action`, `.legacy/accordion-header/search/child`: tutti «resta perché ha
> istanze vive», tutti a zero istanze vive) e tolta la corsia «Legacy», rimasta vuota.
> **La lista dei 35 orfani NON è una lista di cancellazioni**: un componente di libreria è
> fatto per avere zero istanze, il criterio resta l'ancora nel kit.
>
> ### Aperture, in ordine
>
> 0. **`.building-blocks/accordion/item` manca dell'asse di validazione** (📐): i due atomi
>    `.atom/accordion-header/VOL|closed` portano la spunta `010a-check-m` dello step wizard
>    completato, che il building block non ha — per questo NON sono stati ritirati benché
>    citino la stessa classe e le stesse righe.
> 1. **Costruire `link/lever`** — `.link-lever` non ha una famiglia Figma, e oggi la variante
>    `xs` di `abstract/myposte-conti` disegna il selettore con `Link-switch`, di **libreria
>    esterna**. Misure pronte nell'atto 25: pillola 253 × 31.27, raggio 30, 14/29.008 600,
>    padding `0.125px 20px`, attiva `#0047bb` su bianco, in scroll orizzontale.
> 2. **Chiudere le 6 ancore `probabile`** rimaste — di cui 2 sono il conflitto `Box-Rack`:
>    restano decisioni, non ricerca.
> 3. **`Box-Rack` mescola due ancore** (checklist password + lista download): sono vere
>    entrambe, il componente ne va **separato in due**.
> 4. Verificare che `level-range` sia ora corretto (portava **colori inventati**).
> 5. **Le 24 famiglie solo-demo**: l'unica decisione che il censimento lascia aperta —
>    marcare / promuovere / ritirare.
> 6. Restano dai giri precedenti: bottoni on-*; rename Code Connect; rifacimento Backup
>    e di «Pagine di esempio»; conversione Pagine → frame (`PIANO.md` cap. 5).
>
> **Decisioni umane, non mie**: la **pubblicazione** della libreria (niente è pubblicato,
> e questo blocca i 273 template Code Connect); il consolidamento dei bottoni
> (Parcheggio 10, approvato e mai eseguito, 597 istanze `href`); la sorte dei 21 include
> morti e 24 solo-demo del kit.
>
> ### Difetti **del kit** da segnalare a chi lo mantiene
>
> `milano-cortina.shtml:49` include un file **inesistente**; `segments-*` è morta per
> ammissione del CSS stesso; `ctrl-btn-*` è un **handler JS senza bersaglio**
> (`utilita.js:866`); `abstract-search.figma.ts` **è in disaccordo col kit** (dichiara
> `#content-abstract`, ma `cerca.shtml` rende `#content-main` con un `<h2>`);
> `.link-lever` ha `padding: 0.125px 1.25rem` — **`px` dove il gemello ha `rem`**.
>
> ### Le lezioni di metodo che valgono oltre questo progetto
>
> 1. **Indicizza per valore, non per nome** — cercare *chi altro* porta 719 ha trovato
>    47 legami e la causa vera. E **un numero che non compare mai nel DOM è una prova più
>    forte di uno che compare**.
> 2. **Contro-regola**: una regolarità (una differenza costante fra due famiglie) è tanto
>    la firma di un errore quanto quella di un **meccanismo deliberato**. Prima di
>    chiamarla deriva, **cerca il vincolo che la produrrebbe di proposito** — e se la
>    descrizione del token non lo dice, il difetto da correggere per primo è **quella**.
> 3. **Una regola di censimento che filtra per la *forma* dei candidati sottostima in
>    silenzio.** È successo **due volte in una sessione**: un campo breakpoint letto col
>    **primo token** (`md-lg` → `md`) e un estrattore di classi che pretendeva **almeno un
>    trattino** (spariti `.breadcrumb`, `.progress`, `.lever`, `.toggles`…). Entrambi
>    hanno restituito un numero pulito, plausibile e più piccolo, senza un errore. Prova
>    l'estrattore su righe di cui **conosci già la risposta**, prima di fidarti del conto.
> 4. **Una regex su una *nota* in prosa va incrociata coi dati strutturati della stessa
>    riga.** `.atom/tag` è stato marcato «classe morta» da una nota che parlava di due
>    **toni**, mentre la stessa riga citava tre pagine di produzione. Dove prosa e colonne
>    litigano, vincono le colonne.
> 5. **La descrizione con l'ancora (classe + `core.css:riga`) è il prerequisito del
>    censimento, non igiene**: è ciò che rende il sistema misurabile. Il join si rifà in
>    un secondo e **ogni descrizione scritta bene sposta una riga**.
> 6. **Un margine negativo non è mai solo posizione: sposta *e* accorcia**, e
>    l'accorciamento si vede solo quando il contenuto supera la misura minima — cioè di
>    rado, cioè quando non lo cerchi. Va riprodotto con **due meccanismi**, non uno.
> 7. **Un conteggio di istanze è una misura del componente che hai interrogato.** Prima
>    di dimensionare un lavoro sul numero di consumatori, chiedi **di chi** sono, con un
>    metodo che veda i ghost (`ComponentNode.instances` sì, `findAllWithCriteria` no): la
>    differenza fra i due conteggi è essa stessa un dato.
> 8. **Quando una descrizione giustifica una decisione con un numero, chiedi di che cosa
>    è il numero.** «64 binding di una variabile» non sono «64 istanze di un componente»,
>    e quella frase ha tenuto in vita un componente per settimane. In prosa è più
>    pericoloso, perché una descrizione si legge come una conclusione e non come una
>    misura che qualcuno deve ancora rifare.
> 9. **Stessa ancora non vuol dire stessa copertura.** Due famiglie possono citare la
>    medesima classe e le medesime righe e coprire **stati diversi** di quella classe. Il
>    confronto che autorizza una cancellazione è fra i **figli**, non fra le descrizioni —
>    e se il superstite manca di qualcosa, il risultato non è una cancellazione ma un
>    **asse mancante** sulla famiglia che stavi per promuovere.
> 10. **«Orfano dopo che muore X» non è una lista di cancellazioni.** Un componente di
>    libreria è *fatto* per avere zero istanze. Serve solo a isolare i componenti tenuti
>    in vita da **una ragione dichiarata ora falsa**, che è una lista molto più corta.
> 11. **Rimuovere un main non lo cancella**: con istanze residue resta risolvibile per id,
>    `removed: false`, `parent: null` — è un ghost, e muore con loro. Si dice «ritirato»,
>    non «cancellato», e si verifica invece di presumerlo.
> 12. **Prima di «correggere» una geometria incoerente, chiedi se quel nodo renderizza.**
>    `AUTO` + padding 0 + figlio da 172 + altezza 100 sono tre valori che non possono
>    essere veri insieme, e lo sono perché il frame è nascosto: `absoluteRenderBounds ===
>    null` mentre `absoluteBoundingBox` risponde ancora. Diagnosticarlo come sbordamento è
>    sbagliato anche se il fix poi funziona.
>
> ---
>
> ## Stato al 01/08, sera
>
> **Prima di qualunque analisi: `git pull`.** Il lavoro gira anche in sessioni
> cloud che committano su GitHub; il 01/08 il locale era **69 commit indietro** e
> i documenti descrivevano come «aperta» una decisione già presa ed eseguita.
> Poi rileggi la skill **dal repo** e sincronizzala verso la copia utente (il
> repo è la sorgente): era a 890 righe contro le 750 della copia che si carica
> da sola.
>
> ### La lezione della sessione della sera: **ri-censisci prima di agire**
>
> Aperto il Ciclo Containment partendo dal «prossimo passo» dichiarato nel piano.
> **Tre delle prime voci toccate erano già morte** — la collection `Utility` non
> esiste più, `component/list-item/size` è stato rinominato, il refuso
> `resposive` era già corretto. Il backlog invecchia più in fretta di quanto si
> aggiorni: **una voce di backlog è un'ipotesi con una data**, e va rimisurata
> prima di lavorarci.
>
> ### Chiuso la sera del 01/08 (atti 11-13 di `ELIMINAZIONI.md`)
>
> - **La famiglia card, misurata contro il kit** — 14 pagine di produzione ×
>   8 larghezze (due per breakpoint), padding verificato anche con marcatori
>   geometrici indipendenti da `getComputedStyle`. Il risultato che cambia la
>   modellazione: **il padding della card non è responsive, è per variante**
>   (16/24 vale per 10 combinazioni su 32 vive); **`gap` non esiste** nella
>   famiglia; il raggio cambia per variante (8, **12** su `-service`) e mai col
>   breakpoint. `component/card/default/border-color` era **sbagliato**
>   (`#F0F0F3` contro `#F3F3F3`) e duplicava in letterale un impianto vivo:
>   rimosso, i 3 legami ricablati **per ruolo** su `color/display/border/default`.
> - **Sette token «recuperati il 31/07 coi valori originali»: sette sbagliati.**
>   Misurati su **54 pagine × 8 larghezze**. La firma dell'errore vale più dei
>   numeri: `inner-min-width` dà `336−24` e `inner-max-width` dà `743−24`, il
>   gutter pair sottratto **due volte** in entrambi. `button/default/height-md`
>   = 50 non esiste (**6.812 bottoni** misurati, zero fra 48,5 e 51,5) ma è vivo
>   su 12 nodi.
> - **Il difetto dell'`advantage` era strutturale, non di valore.** Gli 8px di
>   `advantage-margin` nel kit sono un **margine**, fuori dal box col filetto;
>   in Figma erano padding del `row`, che il `border` lo **contiene** → a md/lg
>   il filetto correva **16px più alto** del kit. Legame spostato sulla radice
>   della variante (9 varianti), verificato con sonda a modo esplicito: scarto
>   **16** a md/lg, **0** a xs/sm. E creato `advantage-has-border-left`, perché
>   il solo fix di valore (24 → 0) avrebbe lasciato un frame largo 0 **che
>   disegna comunque 1px**.
> - **Pin del modo: copertura completa** (mancavano 6 page). I difetti noti erano
>   **inerti** — nessun token dei loro sottoalberi varia fra i modi — e sono stati
>   tolti **a resa invariata**, con firma geometrica stivata e riletta in call
>   separata: 0 differenze su 7 nodi e 18 istanze su 18.
> - **La «collection non locale» era `Theme` cancellata, e i pin erano 17.**
>   Non uno: tutta la famiglia `button/*`, `link/default`, `hero-homepage`.
>   Ne esiste **una viva omonima**, che quei componenti consumano davvero.
>   16 pin rimossi, 1 lasciato di proposito.
>
> ### Tre trappole da non ripetere
>
> 1. **Le variabili cancellate dentro una collection cancellata risolvono
>    ancora.** Stavo per usare l'argomento a priori «collection morta ⇒ non
>    risolve niente»: una **guardia che risolve i valori prima di scrivere** e
>    aborta se ne trova l'ha smentito, e ha trovato dentro quella collection
>    `banner/campaign/shadow` e `component/action/button/icon/enabled`, cioè le
>    due voci di backlog aperte. **Hanno lo stesso indirizzo: vanno chiuse
>    insieme.**
> 2. **`skipInvisibleInstanceChildren` salta i figli invisibili delle *istanze*,
>    non dei *componenti*.** Lo stesso indice dà due nodi diversi sul main e
>    sull'istanza: mi ha fatto leggere un `content` credendo fosse un `border`.
> 3. **La griglia del kit a xs è fluida.** Qualunque token che congeli `col-*`
>    o una larghezza di container in un numero a xs è sbagliato **per
>    costruzione**, non solo quando lo si usa male.
>
> ### Quattro direttive nuove, tutte in `CLAUDE.md` fra le regole non negoziabili
>
> 1. **Auto-layout finché è possibile.** `layoutMode: NONE` è l'eccezione da
>    giustificare; gli strati decorativi stanno in `ABSOLUTE` **dentro** un
>    genitore auto-layout.
> 2. **Ordine della tavola prima di chiudere un giro**, a **due livelli** —
>    dentro la section *e* sulla page. La page parte da `(0,0)`, sezioni a
>    `y=0`, gutter 200, margine interno **80**, sfondi uniformi, niente sezioni
>    vuote, zero sovrapposizioni, niente fuori bordo. Procedura in
>    `references/board-hygiene.md` della skill.
> 3. **Non riesumare i ghost.** Se un main è stato cancellato c'è un motivo:
>    migrare le istanze con `swapComponent` e lasciarlo morire.
> 4. **Non riesumare token cancellati sporchi: ricablare sull'impianto vivo.**
>
> ### Chiuso il 01/08
>
> - **Barra carrello**: non serviva una variante xs — non esiste nessuna regola
>   CSS per xs e a 414 il kit fa 41 come a 768. Reso col riflusso del testo.
>   Delta zero su 24 confronti ai 4 breakpoint.
> - **Pulizia delle tavole**: sei vecchi header rimossi (ghost compresi), 8 page
>   rimesse in ordine, **sei sbordamenti** chiusi (−177 … −1), sei convenzioni di
>   margine unificate a 80, due grigi a un valore di distanza uniformati,
>   `Messages` liberata di tre titoli orfani (6391 → 2905).
> - **Abstract**: mappati i **rami del kit** (il piatto è condiviso da 7 famiglie,
>   `concept-app` ha il fondo a 64), 33 varianti legate a token nuovi, zero
>   difformità. Copertura del padding verticale dal 21% al 78%.
> - **Rampa neutral** rinumerata come il kit su entrambi gli strati; la tavola
>   Color mentiva su **21 etichette**, di cui 17 da rinomine vecchie.
> - **141 legami morti ricablati** sull'impianto vivo.
>
> ### Aperture che contano — da qui riparte chi prende in mano
>
> Tre voci sono tornate **`alta`**, tutte con la misura già in mano e il lavoro
> Figma ancora da fare:
>
> 1. **`tech/container/inner-{min,max}-width`: da rimodellare a xs, non da
>    ritoccare nel numero.** Da sm in su reggono (720·940·1140, `min` = `max`).
>    A xs vanno **tolti dai valori per modo**, perché lì il container è un FILL.
>    **32 legami vivi su Section** (i banner `position=left/right` × breakpoint)
>    + 14 su Backup: raggio d'azione vero, va fatto con firma geometrica e
>    cancello di ordine. **Non l'ho fatto di proposito**: non è un lavoro da
>    coda di sessione.
> 2. **`button/default/height-md` = 50 non esiste nel kit ma è vivo su 12 nodi**
>    (`CTA` di `abstract/login`, + 8 su Backup). Non basta ritirare il token: va
>    deciso a quale altezza vera vanno quei bottoni. Ciclo Action.
> 3. **`banner/campaign/shadow` e `component/action/button/icon/enabled` hanno
>    lo stesso indirizzo** — vivono entrambi nella `Theme` **cancellata**, e il
>    pin su `banner md (ghost ri-ancorato)` è ciò che ne sceglie il modo. Le due
>    voci erano in backlog separate: **vanno chiuse insieme.** La seconda resta
>    non riparabile da questo file (arriva dalla libreria icone pubblicata: va
>    corretta là e ripubblicata).
>
> Poi, a media: i 2 token recuperati **orfani puri**
> (`component/message/panel-padding`, `component/header/slim/show-label-notify`)
> — il ritiro richiede il censimento sulle **17 page**, non fatto; i 3 token card
> **senza ancora o con l'alias sbagliato** (`detailed/padding-h`,
> `default/stretch-{min,max}-width`, `wizard/content-width`), tutti con la
> descrizione già riscritta su cosa è stato cercato e non trovato; e il **padding
> per variante** della famiglia card, che è la conseguenza di modellazione della
> misura e non è ancora stata tirata.
>
> **Il backlog invecchia più in fretta di quanto si aggiorni**: in tre giri ne
> sono cadute **dieci** già morte. Ri-censisci prima di agire — è la prima cosa
> che questa sessione ha imparato di nuovo, e la più cara.
>
> ---
>
> ## Stato al 31/07 notte — PR #7
>
> **Parti da `CLAUDE.md`** (memoria operativa auto-caricata: direttive, come si
> costruisce un asset complesso, metodo, fatti kit misurati, nodi Figma chiave,
> aperture) e carica la skill `figma-code-sync` + `figma-use` prima di qualunque
> scrittura — `figma-generate-library` in più se devi **costruire** un
> componente. Questo file da qui in giù è la **storia** delle decisioni (forma A,
> cicli, censimenti) e resta valido come contesto, non come stato.
>
> **Chiuso in questa sessione** (misure e prove in **`HEADER-AMBITI.md`**,
> atti 8-10 in `ELIMINAZIONI.md`):
>
> - **I 4 ambiti header sono coperti.** Erano 2 componenti, 1 estensione e una
>   non-cosa: `iniziative` è un include byte-identico a landing che nessuna
>   pagina include; `app/registrazione` differisce da VOL in 3 righe, una sola
>   visiva. Creati `header/landing` e `header/cart-bar` (poi il primo assorbito,
>   vedi sotto).
> - **I 3 pixel-diff a zero**: logo (box 194/150 legato a token, senza
>   deformare il marchio), lente (16 dal bordo: i 4px sono un nodo di testo
>   bianco, `.nav > li > a{display:block}` di Bootstrap batte
>   `.navbar-object{display:flex}`), CTA (il difetto era della famiglia bottoni).
> - **Bottoni**: la taglia `xs` aveva 8px di padding di troppo (`default` era già
>   giusta: il difetto **non** era sistematico, il censimento l'ha corretto prima
>   che diventasse un danno). E i testuali `xs` erano un ibrido fra `.btn-default`
>   e `.btn-link`: allineati a `.btn-link.btn-xs` (16/24, bordo 0) per direttiva
>   «comanda il kit».
> - **L'header è stato rifatto dall'utente** come famiglia unica — `area` ×
>   `logged-user` × `sticky-cta` + `show-top-bar` — ed è il modello giusto
>   (retrospettiva in `SKILL.md`, sezione «One family with orthogonal axes»).
>   Verificato contro il kit e corretto: lente e azioni fedbar accese a xs,
>   container non più cappato a 743, nuovo `show-left-group` che a xs manda il
>   logo a sinistra in `my`/`vol` (risolveva una **collisione visibile**), titolo
>   CTA che tronca, etichetta CTA pilotata da una STRING per modo.
> - **4 colonne di anteprima** (`anteprima — xs 375 / sm 768 / md 992 / lg 1200`)
>   nella sezione Headers, con modo esplicito e le 5 varianti istanziate: senza
>   di esse il set rende solo `xs` e le altre regole non si vedono. Hanno
>   falsificato subito due diagnosi.
> - **6 main ghost ri-ancorati** con descrizione di cosa li supera.
>
> **Restano** (dettaglio in `PIANO.md` Backlog e `HEADER-AMBITI.md` §8):
> variante **xs** della barra carrello; espansione del bottone CTA a xs
> (`btn-xs-expand`: il sizing non è legabile a una variabile); i 6px del logo in
> `my`/`vol` a xs; icona Menu 24 vs 32 fra public e landing
> (`navbar-object-mainmenu`); render 1192 di `header/VOL`; ritiro dei 6 ghost
> dopo la migrazione delle istanze; bottoni on-*; rename Code Connect;
> rifacimento Backup; conversione **Pagine → frame** ferma a 5 set su 29
> (`PIANO.md` cap. 5).
>
> **Regole vive**: se non è nel kit si elimina (ma prima la regola dell'ancora,
> stati dinamici compresi — e quella regola dice *se* una cosa esiste, non
> *quanti componenti* la rappresentino); niente pubblicazione in Figma senza
> decisione umana; chiusura solo con screenshot a scala 1 della board vera
> contro il kit renderizzato alla stessa larghezza; `__render_*.html` mai
> committati.
>
> **Strumenti**: `tools/ssi_inline.py` (risolve gli include SSI),
> `tools/probe_subtree.js` (albero + stili di un
> sottoalbero a più breakpoint), `tools/probe_buttons.js` (scompone la larghezza
> di ogni bottone), `tools/measure_kit.js` e `tools/detail_probe.js`. Istruzioni
> in `tools/README-renderer.md`.

**Dal 30 luglio il lavoro è governato da `PIANO.md`**: non più capitoli ma
**cicli** — verifica contro il codice → criteri della skill → responsive contro
il kit → ordine della tavola → chiusura con backlog e retrospettiva della skill.
Si lavora **per agenti dove possibile**, scritture Figma mai in parallelo sullo
stesso file.

---

## 0. L'architettura delle collection: decisa ed eseguita (forma A)

**Chiusa il 30/07/2026, sera.** Scelta la **forma A** — quella proposta dal team:
i componenti consumano `Semantic` direttamente; ciò che varia al breakpoint vive
in `Responsive`, ciò che varia in pop in `Typography Variant`. Le ragioni, tutte
ri-censite prima di scrivere: dei 28 token di `Component`, **19** erano passaggi
puri 1:1 verso `Semantic`, **7** verso `Typography Variant`, uno era un **salto di
tier** verso `.Primitives` e uno un letterale; **zero alias entranti**; e l'unico
argomento per lo strato-cuscinetto (`tag/radius → radius/large`) cade perché
`radius/large` è un valore di componente travestito, già in backlog come tale.

### Come è stata eseguita, coi numeri

| Passo | Esito |
|---|---|
| Text style ripuntati | `component/content-heading/medium` (fontSize+lineHeight) e `component/list/list-item` (fontSize) legano ora **direttamente** i gemelli in `Typography Variant` |
| Nodi sorgente ripuntati | Data display **159/159**, Feedback **56/56** (i 7 main del tag), Containment **203** (144 override reali sulle radici di 18 istanze tag + 59 su figli d'istanza — convergenza **in una passata**: gli override erano già materializzati), Foundations **7** (campioni tipografici → gemelli TV, `setRangeBoundVariable`) |
| Seguiti da soli | Input, Section, Backup, Overlays: **zero residui senza toccarli** — compresi i 2.912 legami di Backup e gli 8 override dei link in linea su Section |
| Cancellazione | **26 variabili** rimosse a riferimenti zero verificati su tutti e tre i portatori (variabili, style, nodi) |
| Dangling dopo | **0** su 9.927 binding ricontrollati (Data display) e 2.750 (Feedback); screenshot dei main lista e tag corretti |
| `Component` ora | **2 variabili**: `modal/title/font-size` = **26 letterale** (kit `core.css:9778`, `1.625rem`; prima aliasava `.Primitives:typography/size/7` = 26 — salto di tier chiuso a valore invariato) e `modal/title/line-height` = **37 letterale** (Bootstrap `.modal-title` 1.42857143 × 26). Entrambe con `$description` |

**Effetto collaterale registrato:** i gemelli pop `Typography Variant:component/{area-heading,panel-card/heading}/*`
(4 variabili) hanno perso l'unico alias entrante e oggi **non li consuma nessuno**.
Non cancellati di proposito: codificano la variante pop misurata sul kit e
serviranno ai cicli di categoria. In backlog.

**Il secondo pezzo della forma A — fatto anche questo (30/07, tarda sera):** gli
11 ruoli tipografici che vivevano solo in `Responsive` ora esistono in `Semantic`
(`typography/heading/size/{medium,large,extralarge}`, line-height e
letter-spacing omologhi, `typography/body/{size,line-height}/large`) come **alias
al gemello di `Responsive`**, ognuno con la `$description` che dichiara come varia
— l'obbligo del meccanismo A. I **23 legami dei 14 text style** che puntavano ai
gemelli sono stati ripuntati sui ruoli: ora ogni style lega `Semantic` (o
`Typography Variant`/`Component` per il tier componente), e chi cerca «heading
size medium» lo trova sempre in `Semantic`. Verificato: zero style residui sui
gemelli, alias corretti su tutti e 11, i 44 ruoli preesistenti restano a un salto
dalla primitiva. Chiuso di conseguenza anche il buco `body/size/large` che era in
backlog. I gemelli in `Responsive` restano: sono il portatore dell'asse.

Il resto di questa sezione è il resoconto della discussione com'era prima della
decisione, e resta come documentazione del ragionamento.

### Com'era

Otto collection: `.Primitives` (132) · `Semantic` (184) · `Responsive` (153, modi
xs/sm/md/lg) · `Component` (28, un modo) · `Typography Variant` (24, modi
default/pop) · `Theme` (8, light/dark) · `.Personas` (399) · `.Content` (1) ·
`.Documentation` (17).

`Component` è nata il 30/07 per togliere da `Responsive` i token costanti, che
facevano comparire la tendina dei modi dove non c'era niente da scegliere (sul
**77%** dei nodi di Containment). Ci sono finite sei famiglie interamente
costanti: `tag`, `modal`, `list`, `panel-card`, `content-heading`, `area-heading`.

### L'obiezione, che è fondata

**21 dei 28 token in `Component` sono passaggi puri 1:1** verso un semantico —
`tag/padding-x → spacing/padding/compact-inline`,
`list/label/link → color/interaction/default/label/enabled`. Non aggiungono
informazione, aggiungono un salto. Sono la stessa cosa che il 30/07 mattina è
stata **cancellata** nell'elevazione (sei passaggi costanti verso `Semantic`), e
ricreata il pomeriggio senza accorgersene.

### Le due forme in campo

**A — quella proposta dal team (più semplice).** I componenti consumano
`Semantic` direttamente. Un semantico che varia al breakpoint **punta** a
`Responsive`; uno che varia in pop punta a `Typography Variant`. `Component` si
scioglie, o si riduce a ciò che nomina una decisione che il semantico non può
nominare.

```
.Primitives → Semantic → nodi e componenti
                 ├─→ Responsive           (varia al breakpoint)
                 └─→ Typography Variant   (varia in pop)
```

**B — con lo strato di componente.** Come sopra, ma i nodi legano `Component`, che
a sua volta sceglie l'asse. Cuscinetto: se domani il tag deve divergere dal
semantico, si cambia un token invece di ripuntare N nodi.

**Il meccanismo che rende possibili entrambe** — e che va saputo perché non è
ovvio: **un token in una collection a un modo può puntare a uno a più modi**, e la
variazione si risolve nel contesto del nodo che lo consuma. Lo dimostra
`elevation/raised`, che rende correttamente su tutti i breakpoint pur legando
token di `Semantic`. Il costo è che l'alias corre da **meno** modi a **più** modi,
il contrario dell'invariante seguita finora: non si perde variazione (il token è
un puntatore, la variazione vive a valle), ma si perde la possibilità di capire
**dal nome** se qualcosa varia. Per questo la descrizione deve dirlo.

**Argomento a favore di A che va pesato:** l'unico caso che sembrava giustificare
lo strato è `tag/radius → radius/large`, dove `radius/large` (16px) è usato
**soltanto** dal tag — senza lo strato, «il raggio grande» e «il raggio del tag»
diventano la stessa cosa. Ma la lettura giusta è che **`radius/large` non è un
semantico**: è un valore di componente travestito, ed è già nel backlog come tale.
Sistemato quello, cade anche l'ultima ragione.

**Cosa costa passare ad A:** ripuntare all'indietro ~200 sorgenti e sciogliere
`Component`. La tecnica è collaudata (§ sotto, «i tre livelli»): si scrive **solo
sulle sorgenti**, le istanze seguono, e per la tipografia si toccano gli **style**.
Il lavoro vero non è quello — è portare in `Semantic` i ruoli tipografici che oggi
vivono in `Responsive`, così che chi cerca «heading size medium» lo trovi sempre
nello stesso posto.

> ~~**Da decidere prima di scrivere altro: A o B.**~~ **Deciso: A.** Vedi sopra.

---

## 1. Le due regole che governano ogni decisione

> **Il kit HTML in `kit_posteit_current/` è la sorgente e non si tocca.** Ma non è la
> misura di tutto: la libreria Figma porta esigenze che il kit non ha e non può avere
> — l'impianto a token. Dove i due divergono, prima di correggere si stabilisce **chi
> ha ragione**.

> **L'obiettivo di ogni decisione è la resa grafica identica a quella del kit.** Non
> «concettualmente corretta», non «coerente col design system»: identica a schermo.

La seconda è arrivata dopo, e cambia il modo di lavorare più di quanto sembri.
**«Questo cambia la resa» non è una ragione per fermarsi:** se la resa attuale
diverge dal kit, cambiarla *è* il lavoro. Restano da girare al team solo le decisioni
**distruttive** (ritirare un componente pubblicato) o quelle dove il kit non dà una
risposta — non quelle dove il kit è chiaro e la risposta costa fatica.

Regola operativa aggiunta strada facendo: **icone e illustrazioni restano librerie
esterne, tutto il resto deve essere interno.**

---

## 2. Il metodo, in cinque righe

Vale la pena seguirlo alla lettera: quasi tutti gli errori di queste sessioni sono
venuti dal saltarne un pezzo.

1. **Leggi il CSS del kit** e ricava i numeri veri. Non dedurli dalla struttura Figma.
2. **Censisci prima di scrivere**, e registra un baseline: altezze, testi, conteggi.
3. **Cambia l'unità più piccola che propaga di più** — spesso è un puntamento di
   variabile, non un nodo.
4. **Verifica in una chiamata separata** dalla scrittura, e **confronta il contenuto,
   non solo i conteggi**.
5. **Guarda uno screenshot della composizione**, non solo del componente isolato.

La skill `figma-code-sync` è nel repo in **`.claude/skills/figma-code-sync/`** e si
carica da sola in una sessione che lavora qui. Contiene il metodo per esteso e un
catalogo di trappole dell'API che sono costate ore: leggi almeno §1, §6 e
`references/slots.md` prima di scrivere su Figma.

### 2-bis. Ripuntare una variabile: i tre livelli, e i due sbagliati

Costato mezza giornata il 30/07. Vale per qualsiasi spostamento di token, ed è la
cosa che serve appena si tocca l'architettura di §0.

Una variabile **non si sposta** fra collection: si crea la gemella, si ripuntano i
consumatori, si cancella l'originale. Ripuntare al livello sbagliato **non
fallisce con un errore — non fa niente e dice di averlo fatto.** Il sintomo è
sempre lo stesso: un ciclo che non converge, con **lo stesso numero trovato a ogni
giro**.

| Livello | Quando | Come |
|---|---|---|
| **Nodo sorgente** | il caso normale | scrivi solo sui nodi il cui id **non contiene `;`** — il `;` marca un figlio d'istanza |
| **Text style** | `fontSize`, `lineHeight`, `letterSpacing`, `fontName` | `style.setBoundVariable(...)`. Il nodo riporta solo ciò che lo style gli detta |
| **Istanza** | quasi mai | scriverci sopra tenta un *override*; se il main sta su un'altra pagina non attacca nemmeno |

**Le istanze si sistemano da sole.** Su Containment 549 legami vecchi su istanze
sono andati a zero **senza toccarli**, appena sono stati ripuntati i main che
stavano su *Data display*. Corollario: **una pagina che sembra sporca può essere
pulita da un'altra pagina** — verifica dopo aver fatto tutte le sorgenti, non
durante.

E `figma.loadAllPagesAsync()` **non esiste** in `use_figma`: un censimento su tutto
il file è sempre un fan-out, una chiamata per pagina, con la tabella dei nomi
costruita dentro ogni script così nessun id viaggia a mano.

---

## 2-ter. I difetti aperti, in ordine di gravità

Tutti misurati il 30/07/2026. Il dettaglio con i numeri sta in
**[RESPONSIVE.md](RESPONSIVE.md)** §3 (breakpoint) e §4-ter (pop).

| Difetto | Cosa | Priorità |
|---|---|---|
| **`content-heading` è sull'asse sbagliato** | Figma lo modella come variante **pop** (24 → 28); il kit lo cambia a **`lg` per tutte le pagine**, pop o no (`_pop_theme.scss:18-22`, regola *non* governata da `.display-pop`) | alta |
| **`abstract` immobile** | 4 token costanti in Figma, **66** dichiarazioni responsive nel kit | alta |
| **numerazione `neutral` divergente** | `#f0f0f3` è `$color_neutral_95` nel codice e `neutral/93` in Figma; `neutral/95` in Figma è `$border_default`, che neutral non è | alta |
| **`abstract/advantage` default sbagliato** | Figma 18 → 18 (nessuna variazione); il kit fa 16 → 18 in pop | media |
| **`abstract/subtitle` default sbagliato** | Figma 30 → 36; il kit 28 → 36 | media |
| **`pricing` invertito** | Figma muove `line-height` a **lg**; il kit cambia i `.price-*` **solo a xs** e a sm/md/lg non tocca nulla | media |
| **`pricing` in pop probabilmente inventato** | Figma dice 20 → 28; nel kit **non c'è nessuna regola pop** sui `.price-*` | media |
| **pop non è solo tipografia** | 6 blocchi su 14 cambiano `height`/`max-height` (`.line-clamp`, solo su `#homepage`): non modellati | bassa |
| **`list-item/line-height` manca** | il kit fa 24 → 26 in pop, Figma non lo modella | bassa |
| **lo sconfinamento del separatore** | a xs il kit porta il separatore a filo viewport (`margin-left/right: -12px`): non modellato | bassa |
| ~~`modal/title/line-height` = **37** letterale~~ | **non è più un difetto**: dal 30/07 sera `modal/title/{font-size,line-height}` sono letterali **di proposito** (26/37 dal kit), con `$description` che lo dice — l'unica decisione di componente senza gemello semantico | — |

⚠ **`divider` NON è un difetto** — lo è stato scritto per errore e poi corretto. La
regola nel `@media` *ripete gli stessi valori* della base: nominare le proprietà
non basta, vanno letti i valori.

---

## 3. Stato: cosa è fatto e cosa no

### ⚠ Niente è pubblicato in Figma

Tutte le modifiche sono **salvate nel file ma non pubblicate**: non raggiungono chi
consuma la libreria finché qualcuno non decide di pubblicare. È una decisione umana e
va presa con consapevolezza — le sessioni hanno toccato token, componenti e istanze.

Unica eccezione: la **libreria icone** `wh4cIS4loTocyflgpCl1ce` è stata pubblicata, e
`dettaglio/066a-credit-card-m` con lei.

### Code Connect

**271 template**, `tsc --noEmit` e `figma connect parse` puliti (4 rimossi il
30/07 insieme ai primi set di pagina convertiti e cancellati). Le sei page di
libreria sono complete (166/166 componenti), più 93 icone. I template **non sono mai
stati pubblicati** con `send_code_connect_mappings`.

La page **Pagine** per scelta non diventa Code Connect: quei 30 elementi sono
composizioni, non componenti, e in Figma vanno resi frame. Vedi
`code-connect/pagine/README.md`.

### Figma — fatto e verificato

| Ambito | Esito |
|---|---|
| Tre component set in stato di errore | riparati |
| Modo `lg` pendente su 11 componenti | corretto |
| Collection `Theme` / `Semantic` | create, otto token su tre modi |
| Famiglia bottoni | 7 set su 7 migrati ai token di tema |
| Primo piano su tutte le page | 856 layer migrati |
| Chip e breadcrumb | internalizzati, **5 componenti esterni eliminati** |
| Bollino delle liste | giallo `#eedc00` con l'icona vera, come il kit |
| Asse `link` su `.building-blocks/list/item` | 15 varianti, `yes` per la sola `check` |
| Indentazioni delle liste | allineate al kit famiglia per famiglia |
| Scambio `list/container` → `List/Default` | 25 contenitori, Section e Display, zero-shift |
| Icona `066a-credit-card-m` | creata dall'SVG del kit, pubblicata, agganciata |
| Didascalia tabelle | 5 varianti, `bordered` + `surface`, a filo con la tabella |
| Token `*/list/*` | scopati per tipo, via da `ALL_SCOPES` |
| Scambio delle liste su **Pagine** | **51 su 51, capitolo 1 chiuso**: zero residui su tutto il file |
| 4 ghost main `card/detailed/default/*` | scambiati alla sorgente, 13 riflessi sistemati con loro |
| Link nelle liste | in linea: range col token `component/list/label/link`; voce intera: `link=yes` |
| 2 ghost main `headers/scheda-prodotto/*` | **riportati sulla tela**, in sezione nominata su Pagine |
| `button/href` (capitolo 2) | ri-ancorato su Action coi fratelli; 72 paint `enabled` sui token `Theme`, modi espliciti su 102 varianti; asse `Color` ora ridondante |
| `header/pubblica` (capitolo 3) | 3 variabili **deleted-still-bound** recuperate nella grammatica del file; 6 ripuntamenti (2 alla sorgente); icona account al `#1a1c1e` del kit |
| Tipografia tabelle (capitolo 4) | 3 text style che **legano i token semantici** (`component/table/*`), 12 nodi vestiti, istanze ereditano |
| Gusci di `Figure/Table` (capitolo 4) | 11 fill bianchi non legati rimossi (il kit li dichiara trasparenti) |
| Pagine → frame (ex capitolo 5) | **interrotto a metà**: 5 set su 29 convertiti in 20 frame (pilota zero-diff; 8 frame con diff di soli conteggi da spiegare), gusci cancellati, frame su «Pagine di esempio» — stato e ripresa in `PIANO.md` |
| Riordino (fase propedeutica) | page senza WIP (`Backup` = ex Pagine, «Pagine di esempio» nuova casa dei frame), 10 sezioni nominate, 4 randagi eliminati, `.Primitives` privata, page Template (vuota) eliminata — criterio in `PIANO.md` |
| Scioglimento di `Component` (forma A, Ciclo 0) | 26 token cancellati dopo ripuntamento di 2 style, 425 legami-sorgente e override; collection ridotta a `modal/title/*` (26/37 letterali dal kit); zero dangling verificati — resoconto in §0 |
| Ciclo Action, prima metà | `button/href`: +22 varianti `disabled` (kit 10341-10372), singleton assorbito (77 istanze) e cancellato; fondo `#fff` del secondary enabled uniformato su 3 set (kit r. 10050); tavola in fila `Button groups · Buttons · Href buttons · Links` — stato e restante in `PIANO.md` |
| **Tutti i cicli di categoria (30-31/07, notte)** | Action, Input, Navigation, Display (Containment+Data display), Feedback, Overlays e Section **chiusi al primo giro completo**: ~20 difetti kit-decisi corretti, 7 token di componente nuovi (grammatica forma A), 12 ghost ri-ancorati o instradati a zero, ~60 descrizioni, tavole in fila su ogni page. Resoconti per ciclo in `PIANO.md`; i lavori grossi nominati (53 deleted-still-bound ×383 refs su Section, mappa ghost 15×149, Pagine→frame congelato) sono registrati con numeri |

### Checkpoint corrente — C-NAV-01 fase 0 (03/08/2026)

Il lavoro attivo è il consolidamento `tab/alfabeto` → `tab/tab`. Il gate
pre-scrittura è chiuso e non ha modificato Figma: `tab/alfabeto` e tutti i suoi
8 consumer sono ghost; i 18 consumer di `tab/tab` sono anch'essi dentro alberi
ghost, ma il sorgente `tab/tab` è vivo sulla page Navigation. Perciò non esiste
una migrazione di istanze/pannelli su pagine vive.

Contratto candidato: `tab/tab`, `align=default|distributed`, slot `Items`,
breakpoint `lg|md|sm|xs` da confermare. La barra alfabetica contiene 25 item
(`A–J`, `L–Z`). Prossima azione sicura: una probe temporanea dello slot
condiviso fra varianti; non ri-ancorare né modificare i ghost. Evidenza e stato
riproducibile sono in `scratchpad/studio-fusione.{md,tsv}` e `PIANO.md`.

La probe è stata completata con esito positivo e autocancellata: una sola
definition `SLOT Items` condivisa tra due varianti, slot istanziato 2→3 figli,
zero residui. La prossima azione è quindi la mutation controllata del solo main
`tab/tab`, preceduta da snapshot sufficiente al rollback. Nel Plugin runtime
non usare `instance.getSlot`: risolvere il figlio diretto `type=SLOT`.

È ora presente anche il candidato parallelo `11796:1734`, ancora nominato
`tab/tab [candidate C-NAV-01]`; il legacy `2447:3850` è intatto. Il candidato
ha 8 varianti, uno slot condiviso, 10/25 item e zero binding BOOLEAN. Screenshot
in `work/c-nav-01/tab-tab-candidate.png`. Prossima azione: probe temporanea a 26
item e, se passa, promozione atomica + aggiornamento Code Connect. Non lasciare
entrambi i set pubblicati con lo stesso ruolo.

Il gate a 26 item è passato: slot 25→26, viewport xs invariato 336×47.01,
overflow orizzontale fino a x=1179 e contenuto preservato al cambio di variante.
La probe è stata rimossa. Il candidato può essere promosso; il legacy va
ritirato nella stessa mutation e poi verificato `parent:null`.

**Chiusura C-NAV-01.** Promozione eseguita: `11796:1734` è l'unico main live
`tab/tab`; `2447:3850` è ghost con 18 consumer ghost e `3619:89716` resta ghost
con 8. Il main ha 8 varianti, uno slot condiviso e zero booleani. Code Connect
locale punta al nuovo ID e `figma connect parse` passa; il mapping alfabetico
separato è stato eliminato. Nessun probe residuo e ordine tavola
`tab/tab → atoms`. Gli screenshot delle singole varianti sono validi; non usare
l'export incompleto del set intero come rollback signal senza confrontarlo col
census. Prossima ripresa: `C-NAV-03`; non estendere implicitamente il lotto alle
property dell'atomo, che ha 140 consumer e richiede un gate autonomo.

### Checkpoint corrente — C-NAV-03 fase 0 (03/08/2026)

Il gate pre-scrittura è chiuso e non ha mutato Figma. Sorgente di rollback:
`.atom/breadcrumbs-item` `2287:5564` (`level=root|middle|last`, TEXT `label`);
parent `breadcrumbs` `6255:190657`, già componente con slot `Items`.

Il contratto candidato è `label`, `href`, `title`, `current`, `trim`, `first`.
`current` governa link vs current non-link; `trim` resta indipendente perché tre
item middle reali non lo usano; `first` conserva la resa Figma dei
pseudo-elementi posizionali senza mantenere l'enum `level`. Il parent continua
a possedere `<ol>`, classi responsive e slot. Baseline: 38 breadcrumb/96 item;
ricerca libreria negativa per alternative. Prossima azione: creare un set
candidato parallelo, validarlo con matrice root-middle-current, quindi migrare
solo consumer vivi verificati e aggiornare Code Connect. Non ritirare il legacy
finché override `label`, resa `/`/`→` e semantica current non sono provati.

**Checkpoint candidato/migrazione.** Il candidato `11805:1531` ha 8 varianti
`current × first × trim`, property `label/href/title` e screenshot strutturalmente
integro. La probe dati/variant è passata e si è autocancellata. I tre consumer
del `SLOT Items` del parent sono ora `11807:45`, `11807:47`, `11807:51`, con
ordine, label e geometrie invariati; nessun ghost è stato toccato. Il solo delta
render è l'antialias del glifo `→` (57 pixel) a parità esatta di sublayer/style/
token/transform. Code Connect locale punta al candidato, il parent usa lo slot
senza limite e il parser passa. Il legacy è ancora live come rollback: prima di
ritirarlo confermare census legacy=0 vivo / candidato=3.

**Chiusura C-NAV-03.** Il main canonico è `11805:1531`, 8 varianti
`current × first × trim`, TEXT `label/href/title`; il legacy `2287:5564` è
ghost `parent:null` e ha zero riferimenti. Sono stati migrati tutti i 54 override
SLOT legacy su 21 parent, per un totale finale di 84 riferimenti canonici in 30
istanze fisiche di `breadcrumbs`; nessuna geometria è cambiata. Il consumer
PosteDelivery `3055:34228` è byte-identico prima/dopo (SHA-256
`2e1ec6bb79d35f0b1e30809bf9d1410b7649826fd2084c6fa6d3120f0a5183e6`).
Zero candidate/probe residui; Code Connect locale aggiornato e parser valido.
Prossima ripresa: `A-02` OTP, con gate obbligatorio su ID progressivi, label
accessibili, cardinalità/slot e contatore tentativi.

### Checkpoint A-02 — riclassificato, nessuna mutation Figma (03/08/2026)

Il gate visuale ha mostrato che `OTP-item` `2403:17522` è un'immagine CAPTCHA e
`codice_OTP` `2403:17525` è quella singola immagine con due azioni Ascolta/
Riprova. Non sono equivalenti a `.atom/input/OTP` `5111:88023` e
`text-field/OTP` `5105:87947`, che modellano otto caselle di testo con stati e
feedback. A-02 è quindi un falso doppione: zero swap, zero ritiro, zero mutation
Figma. I due Code Connect Section sono stati rimossi perché emettevano markup
OTP errato per il CAPTCHA. Prossima ripresa: `B-04` progress-bar; gli ID/label/
slot della vera famiglia OTP restano backlog distinto.

### Checkpoint B-04 — fase 0 (03/08/2026)

Nessuna mutation ancora applicata. Sorgenti: `progress-bar` `2393:14979`, item
`2141:1711`, preset `2197:4936`/`2197:4937`, divider documentale `2141:4988`.
Contratto candidato corretto dopo audit: item
`tone=yellow|orange|blue-light|blue-dark`, `kind=standard|extra`, TEXT
`value/label`; parent `layout=single|overlap|overlap-extra` con slot `Segments`.
L'extra resta 55 px, ingloba la resa del divider e usa i gradient già presenti:
sono stati reali del kit, non varianti spurie. Unico consumer del parent:
`2354:8641`, 627×12, da preservare byte-identico. Prossima azione: candidate-first
dell'item e probe delle property, senza ritirare alcun legacy.

Fase 1 completata: item candidato `11820:284`, 8 varianti
`tone × kind`, TEXT `value#11820:0` e `label#11820:9`. Probe property e geometria
verde (55→40→55 con valori persistenti); screenshot SHA
`cd9188732b167c633c78ae1ecd270d67d97678e13a780bed41296c5816262d38`.
Legacy intatto. Riprendere dal parent candidato con SLOT `Segments`.

Fase 2 completata: parent candidato `11822:290`, `layout=single|overlap|
overlap-extra`, SLOT `Segments#11822:7`. Probe 1/2/3 e persistenza contenuto
verdi; il resize conserva il rapporto legacy esatto. Screenshot preliminare SHA
`dd71400aa4c337de9e8bd5498dbdd25bb07a9d0843ef1186b528bac6c694b052`.
Prossima azione: swap controllato di `2354:8641` e confronto col baseline.

Fase 3 completata: canonici promossi `progress-bar/item` `11820:284` e
`progress-bar` `11822:290`; consumer `2354:8641` migrato. Il confronto corretto
sul carrier `stepper` `2354:8649` è byte-identico, SHA
`5c0dfbd54df2a1084304ec8c35ac4f389b05e3b75c3f8bfeee98a90a022720a8`.
Legacy `2393:14979`, `2197:4936`, `2197:4937`, `2141:1711` sono ghost
`parent:null`. Code Connect locale converge sui canonici e parse passa; remote
map vuote/non pubblicate. Riprendere da `C-OVR-01`, ultimo lotto applicabile.

Gate C-OVR-01: `popover` `2131:5104` e `popover-link` `3504:57788` sono entrambi
a N=0, ma il secondo non ha una controparte link-list nel kit. Non costruire uno
SLOT: il dismissible focus-trigger si chiude al focusout. Contratto approvato:
clone candidate-first del campione overlay a 4 placement con property del trigger
`content/title/trigger-label/dismissible`, Code Connect sul trigger Bootstrap e
ritiro di `popover-link` dopo validazione.

Fase 1 C-OVR-01 completata: candidato `11830:83`, quattro placement, property
`content#11830:0`, `title#11830:5`, `trigger-label#11830:10`,
`dismissible#11830:15`. Probe verde; export isolato legacy/candidato byte-identico
SHA `331464ee77ff4526c1ac89cf6afe59b18dbd0f8e6455af4d633ec19653399548`.

Fase 2 C-OVR-01 completata: promosso `popover` `11830:83` nel container
`8836:150254`; legacy `2131:5104` e `popover-link` `3504:57788` sono ghost
`parent:null`, con zero riferimenti e zero loose node. Code Connect ora emette il
trigger Bootstrap e il mapping link-list è rimosso; parse passa. Export finale
isolato byte-identico SHA
`331464ee77ff4526c1ac89cf6afe59b18dbd0f8e6455af4d633ec19653399548`.

Stato finale del programma: 10 interventi completati; `A-01` e `C-DAT-01`
sospesi correttamente ai gate source-first; nessun lotto applicabile residuo.

**Allineamento 04/08.** `link/lever` e' presente in Figma (`11696:282`): tre
stati (`enabled|hover|active`), testo e icona opzionale, senza asse breakpoint.
E' stato aggiunto il template Code Connect locale; la pubblicazione/remotizzazione
resta soggetta alla decisione di pubblicazione della libreria.

---

## 4. Da dove ripartire, in ordine

> **L'ordine vero è in `PIANO.md`** (programma a cicli: Fondamenta, poi le
> categorie). I capitoli 1–4 sono chiusi; il 5 (Pagine → frame) è **interrotto a
> metà** con stato congelato in `PIANO.md`; il 6 è assorbito nel passo 3 del
> ciclo. Le sottosezioni chiuse qui sotto restano come resoconto; le aperte
> (4.2, 4.3, 4.5, 4.6) sono le **decisioni parcheggiate**.

### 4.1 — Pagine: **chiuso**. Lo scambio delle liste è completo su tutto il file

I «60 contenitori» erano un conteggio di **istanze**, non di nodi da lavorare: 15 dei 60
erano riflessi di appena **6 nodi sorgente** dentro altrettanti **ghost main**
(`parent: null`, `UNPUBLISHED`, su nessuna page). Nodi distinti: **51, tutti fatti**,
zero-shift verificato su larghezza, altezza, altezza di ogni voce e **testo di ogni
voce**. Censimento finale su Pagine: `list/container` **0**, `.atom/list/item-container`
**0**, `List/Default` **80**. Con Section e Display già a zero, restano solo i **due
vecchi componenti da ritirare** (decisione del team, §4.2).

Che quei sei main non stessero su nessuna page **spiega perché le sessioni precedenti
dichiaravano «zero residui»**: un censimento per page non può vedere un ghost main.

La modellazione del link è stata decisa **leggendo il kit** (`a { color: #0047bb }`,
underline da contesto o hover — quindi non era una decisione da team): link in linea come
override di range sull'istanza col token `component/list/label/link`; voce-intera-link
come variante `link=yes`. I due `headers/scheda-prodotto/base/{sm,xs}` sono stati
**riportati sulla tela** (`page.appendChild(main)`) perché nello slot dentro un ghost
main l'append **evapora in silenzio** — vedi trappola 11. Stanno su Pagine in una
sezione nominata; i quattro `card/detailed/default/*` restano ghost (in backlog).

Resoconto completo in `INTERNALIZZAZIONE.md`, sezioni «Fatto: Pagine, 46 su 51» e «Il
secondo giro».

### 4.2 — Quale dei due componenti lista ritirare

`.atom/list/item-container` (`604:4343`) è un **main orfano**: locale, `publishStatus`
`CHANGED`, `parent: null`, assente da ogni page. È quello **pubblicato**; l'interno
`.building-blocks/list/item` è `UNPUBLISHED`. Ritirare un pubblicato è l'unica
operazione distruttiva per chi consuma la libreria e va annunciata. **Decisione del
team.**

### 4.3 — `single-button/on-light`, 81 istanze

L'esterno è **un** component set da 56 varianti; internamente le stesse cose sono
**tre** componenti (`button/default`, `button/icon`, `button/text`). Lo scambio è un
*instradamento*, non una sostituzione. Va deciso prima se l'interno debba restare
diviso in tre o unificarsi come l'esterno — che su quell'asse è più sensato. Le
property principali (`Label Text`, `Has Icon`, `Icon Type`) hanno già lo stesso nome,
quindi gli override sopravvivono comunque.

Nota: il criterio «resa identica» **non** decide questo caso — tre componenti o uno
rendono uguale. È una scelta di modellazione, quindi è del team.

### 4.4 — `button/href`: **portato al tema** (capitolo 2 del PIANO, chiuso)

La premessa del documento era sbagliata, e il ri-censimento l'ha corretta:
`button/href` **non era da costruire** — esisteva già, locale, come **ghost main**
`UNPUBLISHED` da 102 varianti con 597 istanze (550 Pagine, 47 Section). L'asse
`Color: On Light | On Dark` usava i token Semantic `…/inverted`: il tema come token
diversi anziché come modi.

Fatto: ri-ancorato su Action (sezione «.button-href — main ripristinati dalla tela»),
72 paint `enabled` sui token `Theme` con la convenzione della famiglia
(`label`/`label-on-fill`, `icon`/`icon-on-fill`, `border`, `background`), modi
espliciti su tutte le 102 varianti, hover/active su Semantic come negli altri set.
Ogni rebinding verificato per uguaglianza di colore risolto; screenshot identico;
i colori risolti combaciano col contratto del kit riga per riga (`#0047bb`, inversione
dark, `#4270e4`/`#00297a` per gli stati).

L'asse `Color` è ora **ridondante come nelle coppie on-light/on-dark**: il
dimezzamento è distruttivo e ricade in §4.5. Due lacune trovate e messe in backlog:
manca lo stato `disabled` (il singleton da 44 istanze è la spia) e il secondary
On Light non ha il fondo `#fff` del kit.

### 4.5 — Il ritiro dei componenti `on-dark`

I sette set bottoni sono ora funzionalmente equivalenti a coppie (`on-light` + modo
`dark` = `on-dark`), ma i duplicati esistono ancora. Distruttivo: va fatto dopo aver
migrato le istanze nei file dei consumatori, come operazione annunciata.

### 4.6 — Le decisioni che restano al team

- ~~**`header/pubblica` non è raggiungibile dal tema**~~ **Risolto (capitolo 3 del
  PIANO).** La diagnosi era imprecisa: non era una libreria esterna ma **tre
  variabili locali cancellate e ancora legate** (deleted-still-bound). Recuperate
  nella grammatica del file (`semantic/color/display/surface/light`,
  `…/surface/brand-secondary` → brand book, `component/header/menu-icon/bg` coi modi
  breakpoint verbatim), sei ripuntamenti di cui due alla sorgente nei main e un
  override d'istanza, più l'icona account portata al `#1a1c1e` del kit. Censimento
  di chiusura pulito. Resta aperto — ma è un altro lavoro — il tema *dark*
  dell'header, che il kit ha (`.mode-dark`, righe 8430–8579) e Figma no.
- **Gli stati `hover`, `pressed`, `disabled` non hanno controparte invertita.** Un
  bottone su fondo scuro usa gli stessi colori di hover di uno su fondo chiaro. Non è
  un difetto introdotto dalla migrazione — c'era già — ma ora è visibile.
- **La collisione di numerazione delle icone social.** Nello sprite `503a`-`507a` sono
  facebook…linkedin; in Figma gli stessi numeri sono `myposte/503a-conti`…
  `507a-posta-pacchi`. **Stessi numeri, significati diversi**: non si risolve
  aggiungendo componenti, va deciso quale sistema rinumera. È il motivo per cui quei
  cinque id restano senza template Code Connect.
- **Le convenzioni di nome**: ~30 casi che non sono refusi ma scelte. Separatore spazio
  contro trattino nei booleani, maiuscole della page Action, italiano/inglese misti.
- **`button/text/on-white` e `on-light` vanno rinominati.** Non sono due contesti di
  superficie: il primo ha l'etichetta blu, il secondo neutra. È **enfasi**, non tema —
  e i nomi dicono il contrario. **Non vanno unificati.**
- **`CTA`, `Link-switch`, `back-sm-xs`, `card/dashboard`, `list-link/item`**: non è
  chiaro se abbiano un equivalente interno o vadano costruiti.

### 4.7 — Debito noto ~~, non urgente~~ — **risolto (capitolo 4 del PIANO)**

- ~~La tipografia della didascalia tabelle scavalca il carrier~~ **Fatto.** Le
  legature per-nodo puntavano a token semantici vivi: creati tre text style che
  legano **gli stessi token** (`component/table/caption`, `caption-body`,
  `figcaption-bottom`) e vestiti sui 12 nodi sorgente; le istanze ereditano, la
  modalità breakpoint è preservata per costruzione. Verificato: geometrie identiche,
  12/12 con style.
- ~~Contenitori che dipingono~~ **Fatto.** Ripuliti 11 fill bianchi non legati dai
  gusci di `Figure/Table` e `Table/Default` (il kit li dichiara trasparenti),
  compresi i due di `striped` e `hover` fuori dal censimento originale.
- **`060a-pin-drop-m` e `500a-cap-c`** sono nello sprite senza template — e **non sono
  una lacuna**: nessuna pagina li rende, compaiono solo in `sprite-viewer.html`.

---

## 5. I documenti, in ordine di lettura

| Documento | A cosa serve |
|---|---|
| **`PIANO.md`** | **il documento che governa**: capitoli, definizione di fatto, parcheggio decisioni, backlog |
| **`GATE-VISIVO.md`** | **il risultato del cancello visivo sulle 50 pagine**: le due guardie di forma coi numeri di entrambi i lati, i dieci difetti a raggio più largo, i blocchi assenti e i componenti sbagliati, le cinque classi segnalate dall'utente. **Da qui riparte il ciclo pagine.** Dettaglio per sezione in `scratchpad/gate-visivo/` |
| **`TOKEN-LAYOUT.md`** | i letterali di layout: perché il numero vero è ~420 e non 21.390, la regola che disambigua (**il tier, non il valore**), i valori per cui il token semantico **non esiste**, e le spaziature — vere, grosse e non automatizzabili |
| **`SHOWCASE.md`** | come si costruisce una pagina d'esempio: lo scheletro misurato su 54 pagine su 54, la ricetta in otto passi, i difetti di libreria che le pagine hanno fatto emergere |
| **`TIPOGRAFIA.md`** | la tipografia per intero: la regola del portatore, i **due assi** (breakpoint × variante pop) e perché pop scatta solo a `lg`, dove vive ogni token, la corrispondenza col kit riga per riga, i 50 style, i difetti noti e la procedura di migrazione riusabile |
| **`RESPONSIVE.md`** | **i due assi**: cosa cambia ai breakpoint (§2-§3) e cosa cambia con la variante **pop** (§4-ter), famiglia per famiglia, col modello Figma e il kit affiancati. I disaccordi fra le due colonne **sono** i difetti. Contiene anche l'architettura proposta (§4-bis), la procedura di spostamento coi tre livelli sbagliati (§6), le tre soglie strette del kit che quattro modi non possono esprimere (§4), e la tabella default→pop completa coi valori in px |
| **questo file** | punto d'ingresso, stato e metodo |
| `MEDIAZIONE-FIGMA.md` | i tre verdetti — *errore*, *contratto*, *decisione* — con cui leggere le divergenze |
| `DIVERGENZE-FIGMA.md` | l'inventario per tipo di intervento. **Non leggerlo da solo**: è scritto guardando Figma *dal codice*, e `MEDIAZIONE` ne ribalta tre voci |
| `INTERNALIZZAZIONE.md` | cosa è ancora esterno, e la procedura di scambio collaudata |
| `PROPOSTA-TEMA.md` | la struttura delle collection. Piano eseguito |
| `code-connect/pagine/README.md` | lo scheletro di pagina e le otto famiglie |

> ⚠ **Dal 30/07 i nomi dei token sono cambiati**: il prefisso di tier si scrive solo
> dove la collection non lo dichiara già, quindi `semantic/` e `primitive/` sono
> spariti dai nomi in `Semantic`, `Theme` e `.Primitives` (in `Theme` anche `color/`).
> Restano in `Responsive` e `Typography Variant`, dove convivono tier diversi. La
> regola completa e la tabella di lettura sono in `PIANO.md`. I documenti storici
> citano i nomi vecchi di proposito.

> ⚠ **Un documento di findings è un'ipotesi con una data.** Ri-censisci ogni voce prima
> di agire. In queste sessioni due voci in cima alle priorità erano **già state
> risolte** e il documento non era aggiornato, e una terza descriveva il difetto in
> modo sbagliato — il «✓ blu» era un glifo del colore giusto su una superficie
> sbagliata. Seguire la descrizione avrebbe fatto cambiare la cosa sbagliata.

---

## 6. Trappole dell'API che costano ore

Tutte incontrate sul campo, tutte verificate. Il catalogo completo è in
`.claude/skills/figma-code-sync/SKILL.md` §6, che le divide in **«riesce e mente»** e
**«fallisce rumorosamente»** — distinzione che conta, perché le mitigazioni sono
opposte.

Le undici che mordono più spesso — le ultime cinque raccolte sullo scambio delle liste
di Pagine:

1. **`clone()` perde i `componentPropertyReferences`.** Il layer clonato smette di
   rispondere alla property, in silenzio. Riagganciare a mano e verificare.
2. **Gli `styledTextSegments` sono condivisi** fra nodi che referenziano la stessa
   property TEXT: sottolineare una variante sottolinea anche l'altra. Il `fill`, che
   sta sul nodo, resta indipendente. La decorazione va portata da un **text style**.
3. **Uno slot non può contenere un layer legato a una property** — `Cannot set
   component property references on slot sublayer`. Lo slot **sostituisce** la
   property, non le si aggiunge: va messo in conto *prima* di proporlo.
4. **Una scrittura per sottoalbero per chiamata.** Scrivere su un figlio invalida i
   fratelli, e ri-risolverli nella stessa chiamata non basta. Batchare lo stesso
   indice su radici diverse è la forma che funziona.
5. **`stretchChildOnInsert` non vale per un `appendChild` da script** — il figlio entra
   a larghezza fissa.
6. **`absoluteBoundingBox` può essere in anticipo sul proprio `relativeTransform`.**
   La misura diceva «allineato», il render tornava 776 invece di 800. **La larghezza
   del PNG di `get_screenshot` è il controllo incrociato più economico che esista.**
7. **Su uno slot ancora ereditato, `setProperties` è un override *esclusivo*:** un solo
   figlio per volta lo tiene, e ogni chiamata azzera i fratelli riportando successo. Si
   risolve materializzando lo slot (rimuovendo o aggiungendo un figlio) oppure — dove
   la rimozione è vietata, cioè dentro un ghost main — pre-risolvendo gli id dei nodi
   TEXT **prima di ogni scrittura** e assegnando `characters` direttamente.
8. **`swapComponent` conserva il *modo* di sizing, non il *valore*.** Un contenitore
   `FILL` mantiene la larghezza; uno `FIXED` prende quella del main di destinazione
   (403 → 360, su 29 nodi). Registrare `layoutSizingHorizontal` nel baseline, non solo
   la larghezza.
9. **`skipInvisibleInstanceChildren` va impostato esplicitamente a `false` in ogni
   chiamata.** Nel file esistono contenitori dentro antenati `visible: false`
   (breakpoint non attivi): col flag sbagliato i loro figli si leggono come **zero**, e
   il censimento passa senza aver guardato niente.
10. **Un guard sul *nome* dell'istanza non regge:** 9 contenitori su 14 si chiamavano
    «Items number 2» invece di `list/container`. Il criterio è l'identità del main.
11. **L'`appendChild` in uno slot dentro un ghost main *evapora*.** Riporta successo,
    il figlio si legge presente per più chiamate — riflessi compresi — e poi sparisce
    senza errore. Una verifica in chiamata separata **non basta**: serve il ricontrollo
    a distanza. La spia precoce sono id irrisolvibili sui nodi «presenti». La cura è
    togliere il ghost: `page.appendChild(main)` ri-àncora il main alla tela e da lì
    tutto si comporta normalmente. (E un override impostato su un'istanza staccata non
    sopravvive all'ingresso in uno slot ereditato: etichettare **dopo** l'append, con
    scrittura diretta di `characters`.)

E due cose che non sono trappole ma limiti da conoscere:

- **La selezione dell'utente non è leggibile.** `figma.currentPage` si resetta alla
  prima page a ogni chiamata di `use_figma`, quindi `selection` torna vuota. Se
  qualcuno dice «guarda il nodo selezionato», chiedi nome o id.
- **Pubblicare non include i componenti nuovi.** Nel dialogo stanno in una sezione da
  spuntare a parte, quindi una pubblicazione può riuscire senza di loro — è successo.
  Verificare con `getPublishStatusAsync()` prima di dare per fatto un aggancio: finché
  un componente è `UNPUBLISHED`, `importComponentByKeyAsync` risponde
  `Component with key ... not found` dagli altri file.

---

## 7. Cose da sapere prima di toccare Figma

- **MCP Figma** autenticato come `matteo.sgambato@posteitaliane.it`, seat Full
  sull'org enterprise `POSTE ITALIANE SPA`.
- **Prima di ogni `use_figma` va caricata la skill `figma-use`** — è obbligatorio.
- **I template Code Connect si legano al `node-id`, non al nome.** Rinominare un
  componente non rompe nulla; eliminarlo sì; ricrearlo da zero gli dà un id nuovo e va
  aggiornato il commento `url=` del template.
- **I nomi di property sono case-sensitive** e i template li leggono come stringhe:
  rinominarli in Figma richiede di aggiornare i template **nello stesso passaggio**.
- **Gli script `use_figma` sono atomici**: se uno fallisce non viene applicato nulla.
  È ciò che ha evitato danni più volte.

---

## 8. Il repo

Verifiche da rieseguire dopo ogni modifica ai template:

```
npm install                 # senza node_modules il secondo comando non esiste
npx tsc --noEmit
npx figma connect parse
node tools/check_template_props.mjs scratchpad/component-props.json
```

Il terzo comando è nuovo del 05/08 e copre un buco che i primi due non vedono: confronta le
property **lette** dai template con quelle **dichiarate** dai componenti. Il secondo termine
del confronto sta in Figma, quindi va rigenerato con `tools/dump_component_props.js` (da
incollare in `use_figma`) quando i componenti cambiano.

**256** template, nessun errore, nessun `node-id` duplicato — misurato l'08/08.
(Prima qui c'era «261», e prima ancora «271» mai verificato: il numero va **riletto**, non
copiato. `parse` li conta fra questo file e la libreria icone `wh4cIS4loTocyflgpCl1ce`.)

⚠ **Il gate va eseguito, non citato.** Il 05/08 `tsc` dava **10 errori** rimasti dal ritiro
degli atomi del 01/08, mentre questa riga prometteva «nessun errore» da giorni. Serve anche
`npm install` prima: senza `node_modules` la riga di `parse` fallisce con «could not determine
executable to run», che si legge come un guasto e non come una dipendenza mancante.

La skill `figma-code-sync` è versionata in `.claude/skills/figma-code-sync/`. È una
**copia** di quella a livello utente: se la modifichi qui, l'originale non lo sa.

## Segnalazione utente aperta (13/08)

**Il fondo azzurrino delle pagine `form`** — da controllare. Rilievo dell'utente durante il
giro su `cerca-risultati-luoghi`, non ancora indagato. Contesto utile in `CLAUDE.md`: il
fondo del documento e' `#FDFDFD` (`core.css:7544`) e **tutta la sezione Form** era fra i 44
frame *senza* fondo, dove passava la tela; ora portano `color/display/surface/page`. Il
sospetto naturale e' quindi un fondo che non e' quello della pagina ma di un contenitore
(`.panel-body` di `.panel-tile` espanso e' `#f2f8ff`, e `.fedbar` pure `#F2F8FF`): va
misurato dal DOM su `form-01`, `form-02`, `form-privacy`, `form-esito-01` prima di toccare
qualunque token.

## Segnalazione utente aperta (13/08)

**Il fondo azzurrino delle pagine `form`** — da controllare. Rilievo dell'utente durante il
giro su `cerca-risultati-luoghi`, non ancora indagato. Contesto utile in `CLAUDE.md`: il
fondo del documento e' `#FDFDFD` (`core.css:7544`) e **tutta la sezione Form** era fra i 44
frame *senza* fondo, dove passava la tela; ora portano `color/display/surface/page`. Il
sospetto naturale e' quindi un fondo che non e' quello della pagina ma di un contenitore
(`.panel-body` di `.panel-tile` espanso e' `#f2f8ff`, e `.fedbar` pure `#F2F8FF`): va
misurato dal DOM su `form-01`, `form-02`, `form-privacy`, `form-esito-01` prima di toccare
qualunque token.
