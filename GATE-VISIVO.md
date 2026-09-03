# Il cancello visivo, eseguito — 50 pagine × 4 bande, 200 frame

Governo generale in `PIANO.md`; il ciclo pagine in `SHOWCASE.md`; il metodo nella
skill `figma-code-sync`. Questo file è il **risultato** del passo 8 della ricetta
di `SHOWCASE.md` §4-ter, quello che l'08/08 era stato dichiarato *«mai eseguito»*
(§4-novodecies): *screenshot a scala 1 del frame confrontato col kit renderizzato
alla stessa larghezza*.

> **Il cancello serve a decidere dove misurare, non a emettere il verdetto.** Ogni
> riga qui sotto è una differenza **vista**, non misurata. Le voci che chiedono un
> numero stanno in «da verificare misurando» nei rapporti di sezione, e vanno
> misurate dal DOM prima di essere corrette.

---

## 1. Che cosa è stato fatto, e come si rifà

| passo | strumento | esito |
|---|---|---|
| kit renderizzato, 50 pagine × 4 larghezze, pagina intera, scala 1 | `tools/gate/scatta_pagine.mjs` | **210 PNG** in `scratchpad/kit-render/` |
| frame Figma esportati a scala 1 | `get_screenshot` (`maxDimension` 12000) + `curl` | **200 PNG** |
| affiancamento e taglio in riquadri leggibili | `tools/gate/affianca.py` | **575 riquadri** |
| lettura dei riquadri | 10 agenti, uno per gruppo di sezioni | **575 su 575**, nessuno saltato |
| guardie di forma | `tools/gate/misura_forma.mjs` + due censimenti `use_figma` | v. §2 |

**Le larghezze sono quelle di `tech/viewport/default-width`** — 414 · 768 · 1024 ·
1334 — cioè quelle a cui i frame Figma sono legati: solo così il confronto è a
scala 1. Le tre sezioni che tengono `lg` a **1200** (Assistenza, Cerca, Login) sono
state rese anche a quella larghezza. *Che tre sezioni su quattordici usino un `lg`
diverso dalle altre è esso stesso un difetto di tavola*, gemello dell'incoerenza già
annotata in `SHOWCASE.md` §5.1 (Form e MyPoste a pila, le altre affiancate).

**Gli scatti del kit non si rifanno.** Stanno in una cartella stabile,
`scratchpad/kit-render/` (ignorata da git: 94 MB che si rigenerano in due minuti da
un kit versionato), e lo script **salta i file già presenti** se non gli si passa
`--rifai`. Il kit non cambia fra un giro e l'altro; ri-scattarlo è puro spreco.

Rapporti di dettaglio, uno per gruppo di sezioni, in **`scratchpad/gate-visivo/`**:
`homepage`, `scheda-prodotto`, `scheda-prodotto-e-supporto`, `cerca`, `myposte`,
`landing-e-iniziative`, `form`, `brand-gamma`, `assistenza-login`,
`servizi-hub-appuntamenti`. In tutto **167 righe di difetto**.

---

## 2. Le due guardie di forma — e il kit le passa tutte e due

Costano una chiamata e **non chiedono il confronto col kit**: si calcolano dentro
un lato solo. Misurate ora su tutte e 50 le pagine:

| invariante | kit | Figma |
|---|---|---|
| stesso numero di `<img>` in `main` alle 4 bande | **50 su 50 costanti** | **15 pagine variano** |
| stesso numero di blocchi `main > .content` alle 4 bande | **50 su 50 costanti** | **1 pagina varia** (`form-esito-01`, 1/1/2/2) |

Il kit è costante per costruzione — `<picture><source media>` scambia la *sorgente*,
non aggiunge elementi — quindi **ogni varianza in Figma è un difetto per
costruzione**, senza bisogno di sapere quale immagine sia quella giusta.

Le quindici, con il conteggio del kit accanto (`xs/sm/md/lg`):

| pagina | kit | Figma | | pagina | kit | Figma |
|---|---|---|---|---|---|---|
| `home` | 24 | **27/29/25/25** | | `a06` | 1 | **1/2/2/2** |
| `banner` | 7 | **4/2/2/2** | | `b01`…`b05` | 1 | **1/2/2/2** |
| `menu` | 1 | **1/2/2/2** | | `cerca-risultati` | 5 | **4/8/8/8** |
| `gamma` | 4 | **5/8/8/8** | | `landing` | 23 | **16/14/14/14** |
| `brand` | 10 | **8/14/10/10** | | `premium` | 23 | **16/14/14/14** |
| | | | | `milano-cortina` | 7 | **5/3/3/3** |

> ⚠ **Il confronto ASSOLUTO fra le due colonne non vale**, ed è il motivo per cui la
> tabella non lo commenta: nel kit le `ico-*.png` sono `<img>`, in Figma sono istanze
> vettoriali della library remota. Vale la **varianza dentro Figma**.

> **Sette pagine su quindici sbagliano di esattamente 1 a xs** (`menu`, `a06`,
> `b01`–`b05`): è una firma, non sette casi. Prima di chiamarla deriva va cercato il
> vincolo che la produrrebbe di proposito — a xs la sagoma di Concept A/A-Promo è un
> **vettore** e da sm diventa `bg-circle-source.png`, e quella è una scelta
> documentata (`ASSET-GRAFICI.md`). Se è quella, l'invariante ha un'eccezione da
> scrivere; se non è quella, sono sette difetti. **Non è ancora deciso.**

Il conteggio dei blocchi `.content`, kit contro Figma, è quasi pulito — **4 pagine su
50 fuori**: `home` 9→10, `cerca` 4→3, `login` 0→2, `form-esito-01` 2→1/1/2/2. La
lista è cambiata rispetto a quella scritta l'08/08 (`cerca-spedizioni` ora torna):
è la prova che un elenco di findings è **un'ipotesi con una data**.

---

## 3. I difetti a raggio più largo — quelli che valgono su tutto il file

Ordinati per numero di pagine colpite. Sono i primi da chiudere: uno solo di questi
sistema decine di frame.

| # | difetto | dove | raggio |
|---|---|---|---|
| 1 | ~~**Badge «Crescere sostenibili» del footer**~~ — **NON è un difetto di questo file.** Il nodo si chiama `sostenibili (SEGNAPOSTO — asset assente in library)`: è un segnaposto **dichiarato**, cioè la forma corretta prevista dalle regole quando la library esterna non ha l'asset. Da **segnalare** a chi possiede la library, non da correggere qui | tutte le pagine | (buco di library) |
| 2 | ~~**Icone social: cinque glifi di marca su sei sono VECTOR disegnati in questo file**~~ — **CHIUSA l'08/08.** La violazione di provenienza era vera; l'accusa di «rese male» **no** (v. §8). I cinque marchi non esistono nella library esterna — provato per **enumerazione completa**, 3.713 componenti su 17 pagine — quindi al loro posto ci sono ora istanze del segnaposto remoto `dettaglio/000a-placeholder-c`, con il nodo che dichiara quale marchio manca. Segnalazione in [`SEGNALAZIONE-LIBRARY.md`](SEGNALAZIONE-LIBRARY.md); tracciati salvati in `scratchpad/social-glifi-rimossi.md`. **Resta aperto** l'ordine invertito su `milano-cortina` | `.atoms/social-icons` 2993:2104, footer di tutte le pagine | **50 pagine** |
| 3 | **Il nome del componente usato come etichetta utente** — «Card simple icon», «Card Reactive», «Card Picture mosaic», «Card Bg config default» sono resi *in chiaro* al posto del testo del kit. **Misurata l'08/08 (§9): non è un difetto di pagina.** 1.564 rese da **80 sorgenti**, di cui **74 sono il testo di default dei main** — si corregge un tier più giù, e le 11 sezioni si sistemano insieme | 11 sezioni su 14; sorgenti elencate in §9 | **≥ 9 pagine, 80 nodi** |
| 4 | **CTA «Acquista online» ovunque**, anche dove il kit dice altro: «Spedisci online» (a01, b02), «Accedi» (servizi online), «Chatta con l'assistente digitale» (assistenza-home) | 5 sezioni | **≥ 8 pagine** |
| 5 | **Blocco prezzo segnaposto** «Advantage / 7,00 € / 8,99 € / Lorem ipsum dolet» al posto del prezzo del kit | a01, a06, `cerca-risultati`, `serv-online-spedizioni` | **≥ 6 pagine** |
| 6 | **Banner campagna con la creatività segnaposto «YELLOW CAMPAIGN»** invece di «RC Auto», e i bottoni «+ Lorem» / «Link href» invece di «Scopri l'offerta» | `home`, `serv-online-*`, `brand` | **≥ 4 pagine** |
| 7 | **Variante sbagliata del blocco di invito**: «Risparmia tempo! Accedi ora» al posto di «Aiutaci a migliorare / Partecipa al sondaggio»; e lo stesso blocco compare su pagine da **utente già loggato** (`profilo`, `bacheca-messaggio`), dove non ha senso | `cerca-risultati`, `cerca-spedizioni`, `profilo`, `bacheca-messaggio` | 4 pagine |
| 8 | **Note di sviluppo rese come contenuto**: il testo «10 × .dashboard-item > .panel… (myp.css:16-40): nessuna famiglia Figma corrispondente» e «.payment-card (myp.css:82-89): è un SVG statico…» sono **stampati nella pagina** | `myposte-index`, `carte` | 2 pagine |
| 9 | **`/` spurio in testa al breadcrumb** | tutte le pagine MyPoste, `vol-01` | ≥ 7 pagine |
| 10 | **A xs le griglie non si impilano a una colonna**: restano a 3-4 colonne larghe ~95px e il testo va a capo **carattere per carattere**. **Chiuse l'08/08 (§11)** le cinque righe di `scheda-default` e `assistenza-home`, a 390 esatti; restano `cerca-spedizioni`, `gamma`, `home`/`banner` e i `boxed` dei concept | `scheda-default` (×3), `assistenza-home`, `profilo`, `brand` (sm), `landing`/`premium` (2 colonne dove il kit ne fa 1) | ≥ 6 pagine |

---

## 4. I difetti di struttura, per sezione

Solo le voci **gravi** (blocco assente, blocco in più, componente sbagliato,
sovrapposizione). Il resto sta nei rapporti di sezione.

### Blocchi del kit che in Figma NON ci sono

| pagina | blocco mancante |
|---|---|
| `menu` | **il pannello flyout del menu**, cioè l'unica ragione per cui la pagina esiste |
| `a02` | sezione «Scegli l'opzione» (carosello di 3 card prezzo + CTA) |
| `hub-scheda` | blocco «Consiglio 1» (`content-hero-double-01`) — già a backlog, **confermato a tutte le bande** |
| `bacheca-messaggio` | **l'intero corpo del messaggio** (titolo, data, azioni, testo, «Scopri di più», 3 PDF) |
| `profilo` | card «Datus personalorum et contactum»; le 5 card di stato con i chip |
| `myposte-index` | griglia «Il mondo Poste» (10 card) — **presente a sm, assente a lg/md/xs**: incoerenza fra bande |
| `posteid` | intera sezione «Le tue credenziali SPID» |
| `landing`, `premium` | il form di «Domande test» — il riquadro c'è ed è **vuoto** |
| `gamma` | sezione «Link utili» (10 link) |
| `home` | griglia «Nuovo conto BancoPosta»; banner «Poste Delivery Web»; coppia «Poste Delivery Web / Nuova Postepay Digital» |
| `scheda-default` | sei blocchi interi (Come sottoscrivere, Aliquam hendrerit, Aenean fermentum, Scopri di più, Aiutaci a migliorare, Parla con un consulente) — la pagina è al **70-75 %** dell'altezza del kit |
| `hub-scheda` | link «Trascrizione del video» |

### Blocchi che in Figma ci sono e nel kit no

| pagina | blocco di troppo |
|---|---|
| `home` | l'intestazione «In primo piano» compare **due volte** |
| `gamma` | il blocco «I vantaggi» è **duplicato per intero** |
| `hub-scheda` | due blocchi «Condizioni generali di servizio» dopo «Video - Basic» |
| `serv-online-spedizioni` | **solo a sm**, un blocco checklist + prezzo + CTA che non esiste né nel kit né alle altre bande |
| `hub-indice` | bottone «+ Button» e link «Button» aggiunti sulle prime 3 card |

### Componente sbagliato (non contenuto: proprio un'altra famiglia)

| pagina | il kit rende | Figma rende |
|---|---|---|
| `home`, `brand` | carosello di 7-8 icone circolari («Servizi in evidenza») | 2 card grandi «Card Bg config default» |
| `home` | carosello paginato «In primo piano» (3 card) | griglia statica di 8+ card, senza paginazione |
| `home` | 3 news reali datate | 6+ card news identiche, lorem ipsum, data segnaposto |
| `cerca-risultati-luoghi` | elenco luoghi con pin/indirizzo/«Dettaglio» | **tabella di quotazione fondi BancoPosta** |
| `conti`, `carte` | riepilogo conto/carta (IBAN, saldo, carta blu) | **pannello «Nome utente / Password / Cellulare»** |
| `conti`, `carte` | elenco movimenti reali + toolbar | 5 righe identiche di un fondo d'investimento, toolbar assente |
| `scheda-default` | card icona+testo dei «Vantaggi» | «Card Reactive» (card fotografica) |
| `cerca-mappa-risultati` | pillola outline «Dettaglio» + bottone tondo solo-icona | pillola piena + link testuale |
| `form-esito-01` | il blocco d'esito **dentro una card bianca bordata** | reso direttamente sullo sfondo, senza card |

### Sovrapposizioni e sbordamenti (difetti di layout, non di contenuto)

| pagina | banda | che cosa |
|---|---|---|
| a01, a03, b01 | lg | righe di testo sovrapposte in «Anche online» e «Restituzione gratuita e Monitoraggio» |
| `vol-01` | xs | il blocco campi dell'accordion sborda a destra, il bottone «Avanti» finisce fuori vista |
| `vol-01` | xs | «Prezzo al mese» si sovrappone a «L'offerta è attivabile fino al…» |
| `form-02`, `form-privacy` | sm, xs | paragrafi ed etichette tagliati dal bordo destro invece di andare a capo |
| ~~`profilo`~~ | ~~tutte~~ | ~~colonna di testo larga ~40px: va a capo **carattere per carattere**~~ — **CHIUSA l'08/08 (§10)**: non era una colonna stretta, era un blocco di **navbar** usato come blocco di pagina. Delta zero alle quattro bande |
| `brand` | sm | prezzo della Card Detailed reso verticalmente, un carattere per riga |
| `assistenza-home` | xs | «Domande frequenti», che il kit **nasconde** a xs, resta visibile e trabocca |

---

## 4-bis. Le cinque classi segnalate dall'utente (08/08) — la prima è chiusa

Rilievo dell'utente, cinque difetti «più o meno ovunque»: ombre rovinate dal
`clipsContent`; varianti sbagliate dei componenti; caroselli e controlli ignorati;
«bolle» di sfondo assenti; onde delle intro usate male. Sono tutte classi, non casi:
una sola vale decine di frame.

E con essi una regola di metodo, dell'utente, che questo giro ha confermato in
numeri: **è facendo la verifica visiva accurata sulle pagine d'esempio che si
trovano gli errori sia nei template sia nei pezzetti che li compongono.**

> Il censimento delle ombre tagliate sui **set** dava **5 casi**. Lo stesso
> censimento sulle **pagine composte** ne dà **783 su 942 nodi con ombra**. Stessa
> libreria, stesso codice di sonda: cambia solo l'albero. Nel set il contesto di
> ritaglio è la variante, nella pagina è il contenitore di composizione — e sono
> due antenati diversi. *Un censimento sui componenti e uno sulla composizione sono
> due misure diverse, e la seconda non si deduce dalla prima.*

### 1 ✅ Le ombre tagliate dal `clipsContent` — chiusa

**Il meccanismo**: in Figma un antenato con `clipsContent: true` ritaglia tutto ciò
che esce dal proprio box, **l'ombra compresa**. In CSS no: righe e colonne Bootstrap
non hanno `overflow`. È una divergenza che nasce dalla differenza fra i due modelli,
non da un valore sbagliato — e per questo nessun confronto di valori poteva trovarla.

**La verità del kit, misurata dal DOM** su 3 pagine (`scratchpad/sonda-overflow.mjs`):
`.row` è `visible` **282 volte su 282**, `col-*` **403 su 403**, `.container`,
`.panel`, `.main-pills-wrap` e `main > .content` sempre `visible`. A ritagliare, nel
kit, sono solo `<main>` e `.slick-list` (non `.slick-track`).

**La correzione**: `clipsContent = false` su **1.384 frame** di griglia, con la
guardia che *non ogni ritaglio è un difetto* — dove a sbordare è un **figlio** e non
la sola ombra, il nodo si conta e si lascia stare (**78 casi**, e sono le piste dei
caroselli, dove i vetrini sbordano per contratto). Risultato misurato **783 → 732**,
e verificato a occhio sul render: le card di `hub-indice` avevano bordo netto e
nessuna ombra a destra e sotto, ora ce l'hanno tutt'intorno.

> **Il locus sbagliato si riconosce da un delta nullo.** Ho corretto prima i **21**
> frame di griglia che ritagliano sui *main* di Section, Containment e Template: il
> conteggio sulle pagine è rimasto **783 → 783**. Non era un no-op: era la prova che
> quei frame non erano quelli. La griglia delle pagine è **contenuto di SLOT autorato
> sulla page**, che si indirizza attraverso il percorso dell'istanza (`I…;…`) — quindi
> un censimento che ragiona «sta dentro un'istanza ⇒ viene dal main» la attribuisce al
> tier sbagliato. Il mio lo faceva, e diceva «1703 dentro istanze, 0 grezzi».

> **Il ritaglio cascata, e la correzione lo fa salire di livello.** Tolto dai
> `row`/`col-`, il taglio si è spostato sul primo antenato che ritaglia più su: lo
> slot `Contenuto` passa da **60 a 587** casi. Non è un difetto nuovo, è lo stesso
> difetto che diventa visibile — e lì la risposta *non* è togliere il ritaglio, perché
> nel kit `<main>` ritaglia davvero (`hidden/hidden`, misurato). Il residuo è quindi
> una questione di **padding**: il kit dà `padding-bottom: 40` all'ultimo `.content`,
> e va verificato che le pagine lo portino.

### 2-5 aperte, con il primo passo scritto

| # | classe | come si misura, senza indovinare |
|---|---|---|
| 2 | **varianti sbagliate dei componenti** | per ogni istanza sulle pagine, confrontare la variante risolta con quella che il markup del kit seleziona; il tell economico è il **tasso di override** e le varianti **mai usate** di un set |
| 3 | **caroselli e controlli ignorati** | 28 istanze su 15 pagine già censite (`SHOWCASE.md` §4-octodecies); qui si aggiunge che le piste sono gli **78 nodi** che la guardia ha protetto: ritagliano legittimamente, ma nel kit a ritagliare è `.slick-list`, non `.slick-track` — il ritaglio è sul nodo sbagliato |
| 4 | **«bolle» di sfondo assenti** | sono strati decorativi: vanno cercati nel kit come pseudo-elementi e `background-image`, non come `<img>` — la lezione delle ellissi di A-Promo, che rendono solo via `box-shadow` |
| 5 | **onde delle intro usate male** | `hero/intro` ha 9 varianti e la partizione `xs \| sm \| md-lg`: il sospetto è una banda che monta l'asset dell'altra, come già misurato su `banner` |

---

## 5. Che cosa questo cancello **non** dice

Dichiarato, perché un cancello che tace su ciò che non guarda è peggio di nessun
cancello.

- **Non misura.** I riquadri sono ridotti (fino a ~0,57× a lg): differenze di
  pochi pixel, di colore e di corpo del testo **non sono giudicabili** e non sono
  state riportate. Le righe «da verificare misurando» dei rapporti di sezione sono
  la lista di ciò che va portato al DOM.
- **Non allinea.** I due lati hanno altezze diverse per costruzione: dopo il primo
  scarto i contenuti non sono più affiancati. Un riquadro dice *quali blocchi ci
  sono, in che ordine, fatti come* — non «questo è 12px più in basso».
- **Non vede gli stati.** Sticky, hover, focus, accordion aperti, caroselli in
  rotazione: lo scatto è uno stato solo. Dove kit e Figma mostrano slide diverse
  dello stesso carosello, **non è un difetto** (annotato dai rapporti).
- **Due voci restano ambigue per lo strumento, non per il file**: il pulsante
  flottante «torna su» (che nel kit è `position: fixed` e in uno screenshot a pagina
  intera compare una volta sola, in fondo) e l'embed YouTube di `hub-scheda` (che
  senza rete non disegna nulla). Vanno guardate sul nodo, non sul PNG.

---

## 6. L'ordine che ne esce

La lista di `SHOWCASE.md` §5 era stata compilata **sui delta di altezza**, che sono
la somma di tutti i difetti di una pagina e quindi non ne nominano nessuno. Adesso i
difetti hanno un nome, e l'ordine cambia:

1. **§3 per intero** — dieci difetti, decine di pagine ciascuno. Le voci 1 e 2 sono
   **chiuse** (§8): il badge del footer non era un difetto, le icone social sì ma di
   sola provenienza, e sono ora segnaposto dichiarati. Entrambe vivono adesso in
   [`SEGNALAZIONE-LIBRARY.md`](SEGNALAZIONE-LIBRARY.md), perché la palla è di chi
   possiede la library esterna: **non si importano asset in questo file**. Restano
   le voci **3-10**, e la prossima per raggio è la 3.
2. **I blocchi assenti** (§4, prima tabella) — sono la ragione dei delta di altezza
   più grossi, `scheda-default` e `home` in testa.
3. **I componenti sbagliati** (§4, terza tabella) — ognuno è una scelta di famiglia
   da rifare, non un testo da riscrivere. `conti`/`carte` sono il caso più netto:
   c'è un pannello di login al posto del riepilogo del conto.
4. **Le sovrapposizioni e gli sbordamenti** (§4, quarta tabella) — sono difetti di
   *layout*, quindi quasi sempre di **contenitore**, non di contenuto: si chiudono
   guardando `layoutSizing` e i vincoli, non riscrivendo i testi.
5. **I contenuti veri** sulle pagine ancora al 33-55 % di segnaposto.
6. **La varianza di forma** (§2): decidere prima se l'eccezione di Concept A/B è
   vera, poi chiudere le altre otto pagine.
7. **Le due incoerenze di tavola**: `lg` a 1200 su tre sezioni contro 1334 sulle
   altre undici; Form e MyPoste a pila contro le altre dodici affiancate.

---

## 7. Quattro cose imparate facendolo

- **Un delta di altezza è un alibi, uno screenshot affiancato è un'accusa.** Su
  `home` il delta `main` di +1974 stava bene con tre cause diverse; il confronto
  affiancato ne ha nominate **nove**, fra cui due che nessun numero avrebbe potuto
  suggerire (l'intestazione «In primo piano» stampata due volte, il pannello di
  login al posto del riepilogo conto).
- **`get_screenshot` restituisce un URL, quindi lo screenshot Figma si può portare
  su disco** e affiancare al kit **a scala 1** in locale. Un `maxDimension` più
  grande del naturale **non ingrandisce**: passare 12000 dà sempre la scala 1. E
  `original_height` non è l'altezza del frame — su `a01 lg` il box dice 2013 e il
  render 2157: la metadata misura la scatola, lo screenshot misura ciò che si vede.
- **Sei agenti in parallelo saturano il rate limit di `get_screenshot`.** I primi
  sei lotti hanno reso 107 file su 200 e sono morti tutti insieme; i restanti 93
  sono arrivati in lotti da 8, serializzati. *Il parallelismo su un'API con quota è
  una scelta di throughput, non un'ottimizzazione gratuita.*
### Correzione al §3, fatta misurando (08/08)

Le prime due voci sono state verificate sul nodo, e **una delle due non era un difetto**:

- **«Crescere sostenibili» è un segnaposto dichiarato.** Il frame porta il nome
  `sostenibili (SEGNAPOSTO — asset assente in library)`: è esattamente la forma che
  le regole prescrivono quando la library esterna non ha l'asset — *un segnaposto
  che si dichiara tale tiene la lacuna visibile, un glifo plausibile la nasconde*.
  Il cancello visivo non poteva saperlo, perché guarda il PNG e non il nome del
  nodo: **il rapporto va letto contro il file prima di diventare una lista di
  lavori.**
- **Le icone social sono invece una violazione vera, e la prova è interna al set.**
  `.atoms/social-icons` ha sei varianti: `mail` porta il glifo come **istanza di un
  main remoto** (`dettaglio/083a-mail-m`, `remote=true`), le altre cinque —
  facebook, twitter, linkedin, instagram, youtube — lo portano come **VECTOR
  disegnato in questo file**. *Un'incoerenza fra fratelli batte qualunque valore
  assoluto*: non serve confrontarsi con la library per sapere quali cinque sono
  sbagliate. La diagnosi è ora scritta nella descrizione del set, con la nota che
  **non si correggono ridisegnandole**.

> **Un «non esiste» ottenuto con uno strumento che non ha attivato nulla non è una
> prova.** `search_design_system` sulle due library di icone non ha restituito né
> Facebook né LinkedIn — ma alla query «facebook» ha risposto `079a-thumb-up-m`,
> quindi la ricerca non discrimina e il suo silenzio non dimostra l'assenza. Lo
> scambio verso i main remoti resta **aperto**: prima serve un elenco vero del
> contenuto della library, non una ricerca che non ha trovato.

---

## 8. La voce 2 chiusa (08/08) — e metà dell'accusa era falsa

L'elenco vero è stato fatto, e ha chiuso la voce. Ma prima ha corretto il rapporto:
**delle due accuse mosse alle icone social, una non reggeva.**

### L'accusa che regge: la provenienza

Sanata. Le cinque varianti portano ora un'istanza di **`dettaglio/000a-placeholder-c`**
(`remote=true`), 24×24 centrata, fill legato a `color/interaction/default/icon/inverted`,
col nodo chiamato `facebook (SEGNAPOSTO — asset assente in library)` e così per gli
altri quattro. Verificato **in call separata dalla scrittura**: sei varianti su sei,
un figlio ciascuna, `remote === true`, **zero violazioni di provenienza**. Nella stessa
passata `mail` è passata dal bianco letterale alla stessa variabile — era l'incoerenza
fra fratelli nell'altro verso.

### L'accusa che non regge: «rese male»

Il §3 diceva che LinkedIn appariva come un riquadro «UI» e Facebook come un glifo che
non è la «f». **Falso.** Scattato il set a scala piena e ingrandito, i cinque glifi
rendevano la f, la X, l'in, la fotocamera di Instagram e il play di YouTube; e i
tracciati esportati corrispondono ai simboli dello sprite del kit — `505a-twitter-c`
nello sprite **è già il logo X**, non l'uccellino, quindi anche quello era fedele.

> **Il cancello dichiara di non misurare, e va creduto anche quando accusa.** «Non
> misura» era scritto nel §5 come limite sui pixel, sui colori e sul corpo del testo;
> si è rivelato un limite anche sull'**identità di una figura**, che a 0,57× di una
> pagina intera non è leggibile. Un rapporto costruito su PNG ridotti produce accuse
> di due specie — quelle strutturali, che reggono, e quelle di dettaglio, che vanno
> ri-scattate sul nodo. *Le prime giustificano un lavoro, le seconde giustificano una
> misura.*

### Il costo di non averlo distinto

Le due accuse portavano a due lavori opposti. «Reso male» dice **ridisegna**, ed è
proprio il gesto che la regola vieta; «provenienza» dice **scambia con il remoto, e se
il remoto non c'è, segnaposto e segnalazione». Se avessi ereditato il rapporto senza
rileggerlo contro il file, avrei corretto cinque glifi che non avevano niente che non
andasse — e li avrei corretti nel modo proibito.

### La prova d'assenza, e perché stavolta vale

`search_design_system` non discrimina, quindi il suo silenzio non prova nulla (§7).
La sostituzione è l'**enumerazione completa** di `wh4cIS4loTocyflgpCl1ce`: **3.713
componenti su tutte e 17 le pagine**, contati per pagina.

| dove | componenti | esito |
|---|---|---|
| `🚧 WIP - Icone Web` | 149 | la serie `dettaglio/` ha **501a-puntoposte-c** e **502a-sportello-c** e si ferma lì |
| `👽 Loghi` | 95 | Poste, Postepay, Spid, circuiti, app — **nessun marchio social** |
| `🔹 Icone App` · `🧩 Assets` · illustrazioni | 3.469 | nessuna corrispondenza con nessuna grafia |

> **La firma più forte non è il conteggio, è il buco nella serie.** La library
> possiede `501a` e `502a` della stessa famiglia numerata che il kit continua con
> `503a-facebook-c` … `507a-linkedin-c`. Non è «una library che non ha icone social»:
> è **una serie interrotta**, che dice a chi la possiede esattamente cosa aggiungere e
> con quale nome. *Un'assenza dentro una sequenza è una prova più forte di
> un'assenza in un elenco.*

### Il residuo dichiarato

Il segnaposto **peggiora la resa** rispetto al kit su tutte e 50 le pagine, e questo
non si nasconde: è il prezzo scelto dall'utente perché la lacuna resti visibile. Resta
aperto anche **l'ordine invertito su `milano-cortina`**, che è un difetto del footer di
quella pagina e non del set. E i tracciati rimossi stanno in
`scratchpad/social-glifi-rimossi.md`, così la decisione è reversibile **dal repo** e
non solo dalla cronologia Figma.

- **Un agente economico basta per scaricare, non per guardare.** Lo scarico è
  meccanico e l'ha fatto Haiku; il confronto visivo l'hanno fatto dieci agenti
  Sonnet, ed è lì che stanno i 167 difetti. La divisione non è per «difficoltà
  percepita» ma per **che cosa succede se sbagliano**: uno scarico sbagliato si vede
  subito (il file manca), un confronto sbagliato entra nel rapporto e ci resta.

---

## 9. La voce 3 misurata (08/08) — e il difetto sta un tier più giù

La voce 3 era catalogata come difetto **di contenuto su ≥ 9 pagine**. Misurata, non
lo è: è un difetto **del tier componenti**, e il numero di pagine colpite era la sua
conseguenza, non la sua taglia.

### Il numero, e da dove viene

Censimento delle `TEXT` sulla page **Pagine di esempio** (`11039:77203`) con
**ricorsione esplicita** — `findAll` non attraversa gli SLOT, e qui tutto il
contenuto vive dentro lo slot `Contenuto` di `layout/page-shell`.

| | |
|---|---|
| `TEXT` totali sulla page | **12.492** |
| che rendono un nome di componente o un default generico | **1.564** |
| **sorgenti distinte** da cui vengono | **80** |
| sorgenti che sono il **testo di default di un main** | **74** |
| sorgenti che sono un **override autorato** | **6** |
| sezioni colpite | **11 su 14** |

Le 1.564 rese si dividono in **due classi che chiedono lavori diversi**, e la voce 3
le teneva insieme:

- **1.048 sono default generici** — `Button` (940), `Link href` (64), `Link` (24),
  `Voce elenco` reso come «Link che apre una voce di accordion in altra pagina» (20).
  Per una libreria, `Button` come etichetta di default di un bottone **è corretto**:
  il difetto non è nel componente, è che la pagina non l'ha riempito. Questa metà
  appartiene alla voce **5** dell'ordine (i contenuti veri), non alla 3.
- **516 sono il nome proprio del componente** usato come titolo — `Card Picture`,
  `Card comparison`, `Card Detailed`, `Card Trendy singola`, `Pill showcase - Vetrina`,
  `Card wizard`, `Main pills Lead`… **Questa è la voce 3**, ed è un difetto del main:
  il default di un titolo non deve mai essere il nome del componente, perché fa
  colare la tassonomia interna dentro la resa.

### Le sorgenti da correggere

Il tier giusto è il **main**: 74 nodi, e ognuno vale tutte le pagine insieme. Le
famiglie, con le rese che producono:

`Card/picture/default` 100 · `Card/comparison/default` 44 · `Card/picture/stretch`
32 (4 breakpoint) · `Card/detailed/bg` 20 + `.building-blocks/card/details-content`
12 · `.pattern/card/picture/mosaic-stretch` 24 · `Card/simple/default` 24 ·
`Card/reactive/icon` 24 · `Card/reactive/default` 28 (2 varianti) ·
`Card/bg/config-01` 16 · `Card/trendy/single` 12 · `pill-showcase` 12 ·
`.pattern/card/wizard` 12 · `Card/bg/default` 8 · `.pattern/card/picture/mosaic` 8 ·
`Card/simple/icon` 12.

### I sei override autorati — un difetto diverso, e più grave

Qui il nome del componente è stato **battuto a mano dentro il contenuto**: non è un
default che traspare, è qualcuno che ha scritto la tassonomia al posto del testo.

| resa | default del main | n | sezioni |
|---|---|---|---|
| `Card simple icon` | `Link` | **100** | Cerca, Gestione appuntamenti, Landing e Iniziative |
| `Link href` | `Button` | **64** | Homepage, Pagina Brand, Scheda prodotto e supporto, Servizi online |
| `Card Reactive basic` | `Card Reactive icon` | **24** | Landing e Iniziative |
| `Link che apre una voce di accordion in altra pagina` | `Voce elenco` | **12** | Cerca |
| `Link che apre una voce di accordion in altra pagina` | `Voce elenco` | **8** | Assistenza, Cerca |
| `Card Reactive` | `Link` | **8** | Hub content |

> **`Link href` è il fantasma di un asse cancellato.** Il default del main è `Button`;
> «Link href» ci è stato scritto sopra 64 volte. Era l'etichetta dell'asse
> `button/href`, **sciolto il 31/07**. Sciogliere un asse non ripulisce il testo che
> qualcuno gli aveva intonato: la property è sparita, la stringa è rimasta come
> contenuto. *Dopo una rimozione d'asse, il censimento da rifare è quello delle
> stringhe, non quello delle property.*

### Perché la diagnosi «difetto di contenuto su ≥ 9 pagine» era sbagliata

Il cancello guarda i PNG, e su un PNG un default che traspare e un testo battuto a
mano sono **indistinguibili**: si vede la stessa parola nello stesso posto. La
differenza sta nel carrier, e il carrier si legge solo interrogando il file. Contate
come difetti di pagina, le 1.564 rese sono un lavoro su 11 sezioni × 4 bande;
contate come difetti di sorgente sono **74 default più 6 override**.

### Due trappole di censimento pagate in questo giro

> **`instance.overrides` non dice se un testo è vero o segnaposto: dice chi lo
> porta.** Avevo classificato le `TEXT` in *autorate* ed *ereditate* e ne era uscito
> «**96,9 % non riempito**», contro il 33-55 % che il progetto si aspettava. Il numero
> era privo di senso, e a smontarlo è bastato un **test di mutazione**: dato in pasto
> al classificatore un testo che non può venire da nessun default — «Poste Delivery
> Standard», «Conto BancoPosta», «Vieni in Poste» — la risposta era *ereditato* per
> tutti. Ed era vero: quei testi **sono** default, perché le pagine d'esempio sono
> costruite con main per pagina che il contenuto vero ce l'hanno dentro.
> *L'ereditarietà è una proprietà del carrier, non del contenuto*, e nessuna
> aggregazione di quel dato poteva rispondere «quanto è riempita questa pagina».
> La quota di riempimento resta **non misurata**: serve un confronto col kit, non
> un'analisi degli override.

> **Il discriminante che funziona è l'ultimo segmento dell'id.** Un nodo dentro
> un'istanza ha id `I<a>;<b>;…;<sorgente>`, e l'ultimo segmento **è il nodo nel main**:
> si risolve con `getNodeByIdAsync` e se ne legge il `characters`. Uguale alla resa →
> default che traspare; diverso → override autorato. È la sola misura che ha
> distinto le due classi, e ha retto la verifica su tutte e 80 le sorgenti.

### Che cosa resta da decidere, e perché non l'ho eseguito

Correggere i 74 default vuol dire **scegliere 74 stringhe nuove**, ed è una decisione
di contenuto, non una riparazione meccanica: un default può essere un campione
neutro («Titolo della card») oppure il testo che il kit rende più spesso in quel
punto — e solo il secondo migliora anche la fedeltà delle pagine, al prezzo di
misurarlo sul kit famiglia per famiglia. Le sorgenti sono elencate qui sopra con id e
conteggio: la misura è fatta, la scelta no.

---

## 10. `profilo`, la colonna da 1px — e il componente che si è smascherato da solo (08/08)

Il §4 elencava, fra le sovrapposizioni, «`profilo`, tutte le bande: colonna di testo
larga ~40px, va a capo **carattere per carattere**». **Chiusa, delta zero alle quattro
bande.** Ma non era una colonna stretta: era un **componente sbagliato**, e la colonna
stretta ne era solo il sintomo.

### Come si è arrivati al difetto: una firma, non una lista

Cercare «griglie strette» non funziona — il primo tentativo (`figlio < 120px che
contiene testo`) ha restituito **505 righe**, e le peggiori erano le righe `Copyright`
del footer, dove figli stretti sono **corretti**. *Un conteggio sorprendente è
un'ipotesi sul selettore, non un carico di lavoro*, e quel selettore è stato buttato.

La firma che discrimina è **il testo, non la colonna**: una `TEXT` larga meno di 60px e
**alta più di 90** non può essere altro che un a-capo forzato carattere per carattere.
Dà **48 casi** in tutto il file, e nessun falso positivo. Risolti alla riga che li
schiaccia, e ogni riga alla sua sorgente, sono **quattro difetti distinti**:

| casi | dove | che cos'è |
|---|---|---|
| 18 | `Pagina Brand`, lg·md·sm | `.building-blocks/list/item` collassati a **1px** dentro `Card/detailed/bg` |
| 21 | `scheda-default` xs, `assistenza-home` xs | **griglie che non si impilano**: 4 card a 80px in una riga `NO_WRAP` da 390 |
| 4 | `profilo`, tutte le bande | **questa voce** |
| 2 | `cerca-risultati-luoghi` xs | celle di tabella a 98px: nel kit la tabella non si stringe, **scorre** |

**44 su 48 sono righe autorate sulle pagine**, non nei main: il difetto è di
composizione, e correggere i componenti non l'avrebbe toccato.

### Che cosa c'era, e che cosa dice il kit

Misurato dal DOM su `profilo.shtml` alle quattro larghezze:

```
.flex.flex-row.m-0        390 × 50
  .picture-wrap  pe-3      66 × 50   ← anello SVG 50×50 con «100%» dentro
  .box-wrap               324 × 50
    .box-body           185.4 × 48   ← «Eius tue prolorum è ic levellum ROBUR (100%)»
```

L'anello è **66px costante** a 414 · 768 · 1024 · 1334 (50 di SVG + 16 di `pe-3`); il
testo prende tutto il resto.

In Figma la riga portava invece **due** testi: `box-body`, che è quello del kit,
schiacciato a **1px**; e una seconda copia dentro `progress-profile-level`, un'istanza
**FIXED a 388** che contiene anello 64 *più* un'etichetta da 300. Sommati, 388 su una
riga di 390: al testo del kit restava 1px, e da lì l'a-capo per carattere.

> **Il componente si è smascherato da solo, con la propria descrizione.**
> `progress-profile-level` è ancorato a `navbar-content-default-logged.html:57-63`,
> cioè al **blocco livello utente dell'header loggata**. Non c'entra niente con la
> pagina profilo: è un blocco di navbar usato come blocco di pagina. *Prima di misurare
> perché un componente rende male, leggi a che cosa dice di essere ancorato* — qui
> l'ancora ha dato la diagnosi in una riga, e nessuna geometria l'avrebbe suggerita.

### La correzione

La molecola (anello + etichetta) è stata sostituita dall'**atomo** `progress-bar-circle`
nella variante **`state=100%`**, ridimensionato a **50×50**, con `itemSpacing = 16` sulla
riga a rendere il `pe-3`. Il `box-body` era già `FILL` e si è ripreso lo spazio da solo.

| banda | riga | anello | testo | delta vs kit |
|---|---|---|---|---|
| xs | 390 | 50 | 324 | **0 · 0 · 0** |
| sm | 286 | 50 | 220 | **0 · 0 · 0** |
| md | 378 | 50 | 312 | 0 · 0 · **+0,34** |
| lg | 461 | 50 | 395 | **0 · 0 · 0** |

Il +0,34 a md è l'arrotondamento della riga (il kit rende 377,66), dentro la tolleranza
dichiarata in `CLAUDE.md`. Verifica in **call separata dalla scrittura**, e conferma
visiva sullo scatto del frame.

**Residuo dichiarato**: nel kit l'anello di questa pagina è un SVG inline con due
gradienti (uno spinner disegnato a mano), mentre l'atomo modella `.circle-progress`
(`core.css:8352-8388`). Rendono tutti e due un anello da 50 al 100%, ma non sono la
stessa cosa, e se un giorno serve la fedeltà del tratto va guardato lì.

### Una trappola della catena di misura, ripescata

> **Un `.flex` che risponde `display: block` non è un difetto del kit: è la prova che il
> CSS non è caricato.** La prima misura ha dato riga 752 e **entrambi i figli a 752**,
> numeri puliti e plausibili — e falsi, perché la pagina era servita **senza risolvere
> gli SSI** e quindi senza `core.css`. `ssi_inline.py` era uscito con codice 1 (voleva
> due argomenti) e non me ne ero accorto. È la stessa classe già pagata in questo
> progetto — *un difetto che produce un numero credibile invece di un errore* — e stavolta
> a smascherarla è stata una proprietà che **non poteva** essere quella: `display: block`
> su un elemento la cui unica ragione d'essere è `display: flex`. **Tieni sempre nella
> sonda un valore-sentinella che il caso sano non può produrre.**

> E prima ancora: in un container fresco **`node_modules` era vuoto**, quindi tutta la
> catena di misura moriva su `Cannot find package 'playwright-core'`. La dipendenza *è*
> in `package.json` dal 06/08 — mancava `npm install`. Va nel prerequisito di ogni giro
> di misura, non scoperto al primo `import`.

### Che cosa resta, degli altri tre

Le griglie che non si impilano a xs (**21 casi**, `scheda-default` e `assistenza-home`)
sono il prossimo per raggio: righe `NO_WRAP` da 390 con quattro card `FILL` a 80px, dove
il kit a xs le impila a colonna piena. I `list/item` a 1px di `Pagina Brand` e le celle
di `cerca-risultati-luoghi` hanno ciascuno una causa diversa, già isolata qui sopra.

---

## 11. Le griglie che a xs non si impilano (08/08) — cinque chiuse, e un secondo indizio

Voce 10 del §3, e quarta tabella del §4. **Cinque righe chiuse a 390 esatti** su
`scheda-default` e `assistenza-home`; le altre restano, elencate in fondo.

### Il selettore giusto è stretto, e ci sono voluti tre tentativi

| tentativo | criterio | esito |
|---|---|---|
| 1 | figlio < 120px che contiene testo | **505 righe** — le peggiori erano i `Copyright` del footer, dove figli stretti sono corretti |
| 2 | `TEXT` larga < 60 e alta > 90 (a-capo per carattere) | **48 casi**, nessun falso positivo, ma vede solo i più estremi |
| 3 | riga `row*`, `NO_WRAP`, gutter 24, figli card `FILL`, su banda **414** | **le griglie vere**, comprese quelle che non arrivano all'a-capo per carattere |

Il secondo tentativo aveva già dato il dato che conta — **44 casi su 48 sono righe
autorate sulle pagine e non nei main** — cioè: correggere i componenti non avrebbe
toccato niente. Il terzo serve a trovarle tutte, non solo le catastrofiche.

> Anche il terzo, da solo, sbaglia: fra le 106 righe che pesca ci sono i `container`
> dell'header (logo + due menu, orizzontali per contratto), i gruppi di bottoni che
> **già** vanno a capo (`WRAP`), e le barre di tab, che nel kit **scorrono** in
> orizzontale. *Il criterio che discrimina non è la larghezza dei figli: è il gutter
> 24 con figli `FILL`*, cioè la firma di una riga Bootstrap.

### La verità del kit, e perché stavolta è aritmetica

Misurato dal DOM a 414 su `assistenza-home` e `scheda-default`: **ogni riga
multi-colonna è impilata**, colonna `col-xs-12 col-sm-6 col-md-3`, contenuto **390**,
e il passo verticale fra colonne è **0**.

| pagina · riga | colonne | altezza colonna | altezza riga |
|---|---|---|---|
| `assistenza-home` · icon ×4 | 4 | 224,5 | **898,2** = 4 × 224,5 |
| `assistenza-home` · icon ×2 | 2 | 224,5 | **449,1** = 2 × 224,5 |
| `scheda-default` · reactive ×4 | 4 | 210 | **840** = 4 × 210 |
| `scheda-default` · picture ×4 | 4 | 399 | **1596** = 4 × 399 |

`n × altezza colonna = altezza riga` **esatta** in tutti e quattro i casi: è la prova
che il gutter verticale è davvero 0 e non un arrotondamento.

### La correzione

Per ciascuna riga: `layoutMode` → **VERTICAL**, `itemSpacing` → **0**, ogni figlio
`FILL` in orizzontale e **HUG** in verticale — quest'ultimo perché in una colonna
`FILL` verticale *distribuirebbe* l'altezza invece di lasciarla al contenuto.

Verifica in call separata: **cinque righe su cinque con tutti i figli a 390,0**.

> **Un residuo dell'assetto orizzontale può sopravvivere al cambio di assetto.** La
> riga a due card di `assistenza-home` è rimasta a **198** invece di 390: portava
> `paddingLeft: 192`, cioè un `col-md-push-2` modellato come padding. Nel kit quel push
> è `col-md-*`/`col-lg-*` e **a xs non esiste** (lì è `col-xs-12`). Il difetto non era
> nella conversione: era già lì, invisibile finché la riga era orizzontale e i figli
> stretti per altre ragioni. *Cambiare assetto non introduce difetti, li rende
> misurabili.*

### Le altezze NON tornano, ed è giusto così

| riga | Figma | kit | delta |
|---|---|---|---|
| `scheda-default` reactive ×4 | 1053,5 | 840 | **+213,5** |
| `scheda-default` picture ×4 | 1181,0 | 1596 | **−415** |
| `assistenza-home` icon ×4 | 626,0 | 898,2 | **−272,2** |
| `assistenza-home` icon ×2 | 338,0 | 449,1 | **−111,1** |

Le **larghezze** sono esatte, le **altezze** no, e i due fatti non si contraddicono: la
larghezza è governata dalla griglia — che è ciò che questa voce correggeva — mentre
l'altezza è governata dal **contenuto delle card**, che su queste pagine è ancora
segnaposto (`scheda-default` è al 70-75 % del kit per ammissione del §4). *Chiudere una
voce non vuol dire che il riquadro combacia: vuol dire che la causa nominata da quella
voce non c'è più.* Le altezze si chiuderanno con i contenuti, non con la griglia.

### Secondo indizio, misurato e poi chiuso — v. §12

La stessa spazzata trova **30 righe a xs con `paddingLeft` = 64** — sempre 64, sempre a
sinistra, su dodici pagine. È la stessa firma del `192` appena tolto: un offset di griglia
modellato come padding e non spento a xs. *Un numero identico su 30 nodi non è trenta casi,
è una firma.* Misurato e corretto subito dopo: **§12**.

### Restano

`cerca-spedizioni` (2 righe × 3 card a 114), `gamma` (3 righe × 2 col a 166), i `pills`
di `home`/`banner` e i `Box` dei concept `a05`/`b04` (3 × `advantage-detail-spec/boxed`),
più i 18 `list/item` a 1px di `Pagina Brand` e le 4 righe di tabella di
`cerca-risultati-luoghi` — queste ultime con una causa diversa: nel kit a xs la tabella
**non si stringe, scorre**.

---

## 12. L'offset `push` che a xs non esiste — 30 righe su 12 pagine (08/08)

Il «secondo indizio» del §11 era un difetto vero, ed era **più grosso della voce che l'ha
fatto emergere**. Chiuso: **zero righe a xs con offset residuo**, verificato in call
separata.

### Che cosa era

Trenta righe a xs, su dodici pagine, con `paddingLeft = 64` e **un solo figlio**, chiamato
`col-md-10 col-md-push-1` (o `col-sm-10 col-sm-push-1`), **`FIXED` a 615** dentro una riga
di 390. Due difetti in uno: un rientro che non c'è, e uno sbordamento di 225px.

`push-1` è un offset **`col-md-*` / `col-sm-*`**. Sotto la sua soglia non esiste — e non
«vale poco»: non esiste proprio.

### La prova, dal DOM

Cinque pagine, diciannove elementi `[class*="push-1"]`, tutti a 414:

| | valore, identico su tutti e 19 |
|---|---|
| larghezza resa | **414** (riga piena) |
| `left` calcolato | **0px** — il push è inerte |
| offset dal bordo della riga | **0** |
| `padding-left` della riga | **0px** |

Nessuna eccezione, nessuna dispersione. E il conteggio combacia col lato Figma pagina per
pagina — `scheda-default` 11 e 11, `brand` 3 e 3, `gamma` 2 e 2, `assistenza-chiamaci` 2 e
2 — il che è una seconda prova indipendente che i due lati parlano degli stessi nodi.

### La correzione

`paddingLeft → 0` e figlio → `FILL` su tutte e 30, più una trentunesima trovata dalla
verifica: un `col-sm-8 col-sm-push-2` con `paddingLeft = 128`, stessa famiglia, offset
doppio. Esito: **495 figli a larghezza piena**, **0 offset residui**.

> **La guardia che ha fatto il lavoro è sul nome, non sul numero.** Lo script spegne il
> padding solo se il nodo — o un suo figlio — dichiara `push` nel nome, e altrimenti
> *lascia stare e lo dice*. Senza quella condizione avrebbe azzerato qualunque rientro
> laterale a xs, compresi quelli voluti. **Un difetto riconosciuto per firma va corretto
> per causa**: la firma trova i candidati, la causa decide chi si tocca.

### Il caso che ha fermato la mano

Restavano da chiudere le griglie di `gamma`, `cerca-spedizioni`, i `pills` di `home` e i
`Box` dei concept. Misurando prima di scrivere:

- **`cerca-spedizioni`** — riga a 3 card, kit `col-xs-12 col-sm-4`: **impilata**. Corretta.
- **`gamma`** — e qui il kit dice **no**. Diverse sue righe a xs restano **affiancate**:
  `col-xs-12 · col-xs-6 · col-xs-6` rende `380 / 190 / 190`, e
  `col-xs-7 · col-xs-5` rende `213,5 / 152,5`. Le due colonne a 166 che in Figma sembravano
  «schiacciate» sono **la forma giusta**.

> **La generalizzazione era a un passo, e sarebbe stata sbagliata.** Da «a xs il kit
> impila» — vero su `scheda-default` e `assistenza-home`, dove *ogni* riga multi-colonna è
> impilata — seguiva naturalmente «impila anche `gamma`». Non segue: quelle pagine usano
> `col-xs-12`, `gamma` usa `col-xs-6` e `col-xs-7`. *Una regola misurata su due pagine è una
> regola di quelle due pagine*, e la classe «griglie che a xs non si impilano» contiene
> anche griglie che a xs **non devono** impilarsi.

### Restano di questa classe

I `pills` di `home`/`banner` e i `Box` dei concept `a05`/`b04` (il selettore `.row` non li
prende: non sono righe Bootstrap, vanno misurati col loro selettore), i 18 `list/item` a
1px di `Pagina Brand`, e le 4 righe di tabella di `cerca-risultati-luoghi` — queste con una
causa diversa: nel kit a xs la tabella **non si stringe, scorre**.

E ne esce una lista nuova, dalla verifica: **34 figli che sbordano la propria riga** a xs.
Fra loro tre `Card/trendy/single` da **743** dentro righe da 390 su `home` (variante di
breakpoint sbagliata), i bottoni a 130 in righe da 77 e 118 su `brand`, e un
`btn-ellipsis` da 566 in una riga da 390 su `assistenza-home`. Sono i «sbordamenti» della
quarta tabella del §4, ora con i numeri.
