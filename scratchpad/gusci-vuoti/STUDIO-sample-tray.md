# I componenti invisibili in libreria: studio (03/09)

Richiesta dell'utente: *«ci sono tanti commenti (vecchi e nuovi) aperti, tanti
dicono la stessa cosa. I componenti "invisibili" forse dovrebbero essere tutti su
layout, con un cartiglio particolare che li renda "visibili", studia come.»*

## I commenti dicono una cosa sola, e lo dice un commento

**145 radici aperte su 504**, di cui **70 scritte oggi**. Raggruppate per testo:

| testo | n |
|---|---:|
| «sfondo» (+ «sfodno», «manca sfondo», «sistemare sfondo», «mettere sfondo», «perché sfondo grigio?», «centrare e mettere su sfondo», «bianco o trasparente?») | **~40** |
| «tagliato» (+ «tagliato e senza sfondo») | **12** |
| «collocare» · «dovrebbero essere in layout» | **7** |
| «sicuri sia un public component?» · «sicuri non sia un bb?» | **4** |
| il resto (spaziature, font, singoli) | ~82, quasi tutti del 2024 |

E uno dei pin lo dichiara: **«sfondo (vale ovunque)»**. Non sono quaranta casi,
è **una decisione** presa una volta.

## L'anatomia, e dove cade il difetto

Le sezioni di libreria hanno la forma:

```
FRAME «<Sezione>»              padding 70/40/40/40
  _Status · Divider · Title
  FRAME «blocco — <TIER> · <nome>»   fill = colore del tier
    Frame 1 → header: pill (COMPONENTE / BUILDING BLOCK / ATOM) + titolo + filo
    Frame 2 → corpo (H, gap 24)
      col  ← IL CAMPIONE          nessun fondo, clipsContent: true
      col  ← la descrizione       FIXED 380
```

Proiettando i pin, i «sfondo» cadono quasi tutti sul **primo `col`** — il
contenitore del campione — e i «tagliato» su nodi che quel `col` ritaglia.

**Censimento su dieci page** (`col` figlio di `corpo`):

| | n |
|---|---:|
| contenitori di campione | **416** |
| che **ritagliano** | 395 |
| **senza fondo** | 404 |
| con un figlio che **sborda davvero** | 9 (tutti su Card, `bg` Δ=82 in larghezza) |
| campioni in cui **non dipinge nulla** (né il nodo né i figli) | **44** |

E per fondo del campione: **347 trasparenti · 58 bianchi** · 4 chiarissimi ·
8 colorati · 1 immagine.

> **Il trasparente è la norma, non l'eccezione: l'82 % dei campioni non dipinge
> il proprio fondo**, ed è corretto — un bottone dipinge dentro, il suo frame
> radice no. Quello che manca non è un fondo *al componente*: è un **piano di
> appoggio** che dica dove il componente comincia e finisce.

## La proposta: il sample tray

Il primo `col` di ogni `corpo` diventa un **sample tray dichiarato**:

| proprietà | valore | perché |
|---|---|---|
| fill | **scacchiera 16×16** (`#ffffff` / `#f2f2f4`) in `TILE` a 0,5 | è la convenzione universale per «qui non c'è niente»: risponde da sola a «è bianco o trasparente?», che è la domanda scritta due volte nei commenti |
| stroke | 1px `utility/border/color`, `INSIDE`, **tratteggio 4/4** | il perimetro del campione si vede anche quando il componente è bianco |
| padding | 16 | il campione non tocca il bordo |
| radius | 4 | distingue il sample tray dal componente, che ha i raggi del kit |
| `clipsContent` | **false** | chiude i «tagliato» senza toccare le misure |

Il tratteggio e la scacchiera sono **arredo della documentazione**, non design
di prodotto: appartengono alla corsia `.Documentation` come i cartigli.

**Prova eseguita** su `Section › Social` (2 blocchi): i due campioni passano da
52→84 e 48→80 di altezza (i 32 del padding) e la sezione **non cambia**
(1067 prima e dopo, perché il `col` della descrizione è più alto). Nello
screenshot la scacchiera si vede **attraverso** `social-bar`, che è trasparente,
e il tratteggio ne dà il perimetro.

## Che cosa NON risolve, e va deciso a parte

- **«dovrebbero essere in layout» / «collocare» (7 commenti).** Il sample tray rende
  visibile un componente; non dice se sta nella page giusta. I 44 campioni che
  non dipingono nulla sono di due specie diverse:
  - **gusci strutturali** — `.layout-content`, `.layout-content-wrap`,
    `content-editable-area`, `form-fieldset`, `toggle-group`: questi sì, il posto
    è **Layout**, ed è la proposta dell'utente;
  - **componenti veri senza fondo** — `breadcrumbs`, `tab`, `.carousel-arrow`,
    `.carousel-dots`, `building-block-link-lever`, `.icon-link-*`: restano dove
    sono, e il sample tray basta.

  La lista completa è nel censimento; lo spostamento è una decisione di
  tassonomia e va presa prima di eseguirla.
- **«sicuri sia un public component?» (4).** È la domanda del tier, e la risposta
  la dà il predicato già scritto in `CLAUDE.md`: *lo usa l'utente?* — figlio
  diretto di uno SLOT, oppure composto direttamente in pagina. Si misura, non si
  giudica.
- **I 9 sbordamenti veri di Card** (`bg` Δ=82): il campione è più largo della
  colonna perché l'asset di sfondo è 1140. Con `clipsContent: false` si vedrà
  tutto, e la colonna va allargata o il campione ridotto — da guardare caso per
  caso.

## Costo

416 contenitori, una passata sola, **zero effetti sulle 204 pagine d'esempio**
(l'arredo di libreria non le tocca). Il rischio è di vocabolario visivo, non di
fedeltà: per questo la prova sta su una sezione sola e la passata completa
aspetta il via libera.

## Applicato (03/09) — e tre correzioni al mio stesso predicato

**210 sample tray su 11 page**, bianco (`sample/surface`) + tratteggio 1px
(`sample/border`), raggio 4, `clipsContent: false`. Cancello delle 204 altezze
**identico alla cifra su tutte e quattro le parti** (168 658,6424 · 131 318,0096 ·
130 040,3335 · 129 861,4197 = **559 878,4052**), zero stantie, zero sbordi.

### 1. La scacchiera era su 44 campioni e ne servivano 10

Il primo predicato guardava `dipinge(camp)` e i suoi figli **diretti**. Su un
campione fatto di frame di raggruppamento — `bg` › `stretch` › le card — nessuno
dei due livelli dipinge, e la scacchiera finiva sotto card bianche visibilissime.

> **Il predicato onesto e' la RESA, non la vernice dichiarata.**
> `absoluteRenderBounds === null` vuol dire che nel raster non arriva un solo
> pixel: e' la definizione operativa di «componente invisibile». Con quello, le 44
> scacchiere sono **zero**.

Poi la classe che la scacchiera serve davvero: il campione **rende, e rende solo
chiaro** — invisibile su un sample tray bianco. Sono **10**: `divider-separator`,
`content-editable-area`, `tab-panel`, `tab-content`, `offcanvas-item`,
`offcanvas-panel`, `.carousel-indicator`, `.layout-body`, `.layout-content-wrap`,
`.layout-content`.

> ⚠ **Un paint IMAGE o GRADIENT e' inchiostro.** La prima passata contava solo i
> SOLID e chiamava «bianco su bianco» quattro campioni che dipingono una
> fotografia (`Trendy media`, `.content-pattern`, `.content-multiwrap-pattern`,
> `.pill-showcase-image`).

### 2. Il padding orizzontale del sample tray non e' additivo

Il sample tray e' `FILL` in una riga la cui larghezza la decide un contenitore
**FIXED** due livelli piu' su (`BG` 1763, `Buttons` 1320…): i 16+16 non allargano
la riga, li paga il **campione**. La firma e' aritmetica — **24 sbordi su 33
valevano esattamente 32**.

Padding orizzontale a **0**, verticale 16. Il tratteggio traccia ora la scatola
vera del campione, che e' anche documentazione migliore di uno spazio di respiro
arbitrario. Sbordi **33 → 12**.

### 3. I 12 rimasti c'erano da prima, e li nascondeva il ritaglio

Non li ha creati il sample tray: li ha **resi visibili** `clipsContent: false`.
Il nodo che decide la larghezza e' il contenitore di gruppo (FIXED) sopra il
blocco; allargato esattamente dello sbordo, i blocchi (FILL) seguono.

| page | gruppo | prima → dopo | campione |
|---|---|---:|---|
| Action | Buttons | 1320 → 1364 | `button-default` Δ44 |
| Card | BG | 1763 → 1845 | `bg` Δ82 |
| Card | Call | 1768 → 1850 | `call` Δ82 |
| Card | Detailed | 1848 → 1850 | `detailed` Δ2 |
| Card | Trendy | 1928 → 1930 | `trendy` Δ2 |
| Card | PosteID | 2148 → 2150 | `card-posteid-data` Δ2 |
| Extra | Cookie banner | 1494 → 1962 | `.cookie-banner` Δ468 |

Dopo: **sbordi 0 su 210**, margini di sezione non negativi su tutte e 11 le page.

> **Il sample tray ha ripagato il proprio costo prima di essere finito.** Dodici
> sbordi vivevano da mesi dentro un `clipsContent: true` — cioe' la classe dei
> dodici commenti «tagliato» — e nessuna delle tre misure del ciclo poteva
> vederli: le altezze tornano, le fasce non li toccano, il diff a blocchi vede una
> card mancante come una regione di antialiasing in meno.

---

## Secondo giro (03/09, pomeriggio): il fondo e la larghezza

Il sample tray era stato applicato alle **07:23**. Dei 73 commenti aperti scritti
dall'utente quel giorno, **72 sono di prima e uno solo di dopo** — ed e' l'unico
che giudica l'intervento: *«mancano sfondi "di pagina"»*, pinnato in cima alla
sezione Drilldown alle 07:37.

> **In una coda di commenti, il momento in cui sono stati scritti li divide in
> due popolazioni con due destini diversi.** Quelli di prima si **verificano**
> contro lo stato attuale; solo quello di dopo e' un giudizio sul lavoro. Qui la
> verifica ha chiuso 35 voci in una riga — **210 blocchi su 210 hanno il
> sample tray** — e ha lasciato in footer una domanda sola. Senza la partizione
> temporale sarebbero stati 73 lavori.

### Il fondo: il sample tray non e' bianco, e' la pagina

Misure che decidono, tutte kit-side:

- **`.drilldown-menu` non ha NESSUNA regola CSS in tutto il kit**: e' un `<nav>`
  nudo, e cio' che si vede sotto e' il fondo di pagina.
- **`.side-offcanvas` invece dichiara `background-color: #fff`** (`core.css:11997`),
  e in Figma `offcanvas` lo dipinge — mentre `drilldown-menu` non dipinge niente:
  un'incoerenza fra fratelli che il kit spiega solo a meta'.
- Il fondo del `<body>` e' **`#FDFDFD`** (`core.css:7544`), e
  `color/display/surface/page` esiste dal 12/08.

`sample/surface` era **`#ffffff` letterale** in `.Documentation`. Ora **aliasa
`color/display/surface/page`**. Il render lo conferma: la stessa sezione passa da
`(255,255,255)` a `(252,252,252)` — il livello di scarto gia' dichiarato fra il
token e il rasterizzatore di Figma.

> **Un sample tray bianco puro non e' un piano neutro: e' un'affermazione falsa.**
> Dice «qui sotto c'e' il bianco», e la meta' dei componenti del kit un fondo
> bianco ce l'ha davvero — per questo la domanda *«e' bianco o trasparente?»*
> compare piu' volte nei commenti. Col sample tray a `#FDFDFD` la scala si legge da
> se': **page 245 → sample tray 252 → componente bianco 255**, e un componente che
> dipinge si distingue dal piano su cui sta.

⚠ **E la trappola del 27/08 non ha morso, ma andava verificata.** Quella nota dice
che *il colore grezzo di un paint legato e' quello che rende*: se valesse qui,
cambiare la variabile non avrebbe mosso un pixel e i 210 grezzi andrebbero
riscritti a mano. Il raster dice che ha mosso. La regola vera e' piu' stretta di
come l'avevo scritta: il grezzo vince solo dove il **legame e' malformato**, non
su ogni paint legato. *Una nota che generalizza da una popolazione difettosa
descrive il difetto, non il meccanismo* — e il modo di saperlo e' campionare il
render, non rileggere la nota.

### La larghezza: 120 sample tray su 210 erano quasi tutti vuoti

Censimento sull'inchiostro reso contro la scatola del sample tray: **120 su 210 hanno
piu' di 300px di vuoto**, e i peggiori sono grotteschi — **12768x76 per un
puntino di carosello da 72x44** (`.carousel-indicator`, Section), 3780x64 per
un'icona social da 32x32, 2763x63 per una voce da 80x31.

La causa e' una sola e non e' il padding: **il sample tray e' `FILL` dentro una riga
larga quanto la sezione**, e una sezione e' larga quanto il campione piu' largo
che contiene. Su `Section`, dove `Abstract` misura 13316, ogni sample tray eredita
12768.

| sample tray | figli | n | esito |
|---|---|---:|---|
| `FILL` | `FIXED` | 128 | → **HUG** |
| `FILL` | `HUG` | 47 | → **HUG** |
| `FILL` | `FILL` | 6 | **lasciati**: il campione vuole la larghezza |
| `HUG` | qualunque | 24 | gia' fatti |
| `FIXED` | qualunque | 4 | lasciati, dichiarati |

Fatto sul primo lotto (9 page; **Overlay e Card restano al secondo**, perche' un
altro giro ci stava scrivendo dentro e due scritture concorrenti sullo stesso
nodo non si compongono): **151 mossi**, 1 saltato perche' `FILL`, 23 gia' `HUG`,
2 `FIXED`. Esempi: `link-icon` 770 → 74, `link-lever` 770 → 211,
`posteid-logo-spid` 1172 → 772.

**Cancello: 204 altezze identiche ALLA CIFRA su tutte e quattro le parti**
(168 658,6424 · 131 318,0096 · 130 040,3335 · 129 861,4197 = **559 878,4052**),
`ok: true`, zero stantie, zero sbordi. Ed e' una verifica per costruzione: il
sample tray e' il **contenitore dell'arredo**, la main sta dentro — stringere il
primo non puo' toccare la seconda, e il cancello e' cio' che lo dimostra invece
di assumerlo.

> **Il predicato che decide non e' «quanto e' vuoto» ma «chi detta la
> larghezza».** Un sample tray vuoto al 99% e uno pieno hanno lo stesso difetto se
> tutti e due prendono la misura dalla sezione; e i 6 che restano `FILL` sono
> vuoti quanto gli altri, ma li' il vuoto e' del **campione**, che quella
> larghezza la vuole per mostrarsi responsive. Un censimento ordinato sullo
> spreco avrebbe messo in cima i casi giusti e in mezzo quelli da non toccare.

⚠ **Nota di ripristino**: il 03/09 il padding orizzontale del sample tray era stato
azzerato perche' «un contenitore `FILL` non lo somma, lo paga il figlio». Con
`HUG` quel vincolo cade e il padding tornerebbe additivo — non e' stato rimesso
in questo giro, ma ora e' una scelta disponibile e non piu' un difetto.

⚠ **E una base derivata e' vuota**: `scratchpad/ciclo-schermate/figma-altezze.tsv`
ha **0 righe** mentre `grezzo/figma.tsv` ne ha 204. E' la stessa classe gia'
pagata il 13/08 — `classifica.py` ordina le schermate su quel file, e un file
vuoto non fallisce, risponde «niente». Il baseline di questo giro e' stato preso
da `grezzo/figma.tsv`.

### Il padding che stacca il bordo dal campione (rilievo dell'utente, 03/09)

> *«prevederei un padding per staccare il sample border»*

Il tratteggio viola che si vede attorno al campione **non e' il sample tray**: e' il
bordo nativo che Figma disegna attorno a ogni COMPONENT_SET. Il sample tray ci stava a
filo perche' il suo padding orizzontale era stato azzerato il 03/09 mattina, quando
era `FILL` e «il padding non e' additivo: lo paga il figlio».

Con `HUG` quel vincolo cade — ed era gia' scritto in questo stesso file come *«una
scelta disponibile e non piu' un difetto»*. Rimesso: **padding orizzontale 16 su
177 sample tray**, i due dei gusci restano a 24 (ci sta lo scrim), e **31 sono stati
saltati** perche' ancora `FILL` — sono Overlay e Card, il lotto che aspetta.

> **Una nota che dichiara una scelta come «ora disponibile» e' meta' del lavoro
> gia' fatto.** Il rilievo e' arrivato poche ore dopo, e la risposta era gia'
> scritta con la ragione per cui prima non si poteva: non c'e' stato niente da
> ri-derivare. *Quando si rinuncia a qualcosa per un vincolo, si scrive il vincolo
> — cosi' quando cade lo si sa.*

### Lotto 2: Overlay e Card (03/09)

I 31 saltati del giro precedente — «ancora `FILL`, il lotto che aspetta» — chiusi:
**25 portati a HUG + padding 16**, 6 lasciati `FILL` perche' hanno un figlio `FILL`
(li' l'HUG non ha significato), 1 gia' HUG, 1 `FIXED` dichiarato. Lo spreco cala
dove serve — `Overlay` 772 → 265 e 1232 → 630 — e su `Card` un sample tray *cresce*
(1295 → 1329), che e' il comportamento giusto: li' il campione era piu' largo del
contenitore e il tratteggio lo tagliava.

**Cancello: zero sbordi su Overlay e Card** (confronto dei bordi di ogni blocco col
box del suo container), e le 200 altezze delle Pagine di esempio non sono in gioco —
il sample tray vive sulle page di libreria.

⚠ **Overlay e Card non hanno SECTION di primo livello ma FRAME** (`Popovers`,
`Modals`, `Scrim`; `Default`, `BG`, `Picture`, …). Il gate d'igiene scritto per
Foundations — margini `[minY, w−maxX, h−maxY, minX]` sulle SECTION — su queste due
page risponde **`[]`**, cioe' «tutto a posto», senza aver guardato niente. *Un gate
che filtra per TIPO di nodo tace sulle page che quel tipo non usano*: il predicato
che regge su tutte e undici e' lo sbordo figlio-contro-genitore, che non chiede di
sapere come e' costruita la page.

## Che cosa dice davvero un cartiglio, misurato (03/09)

Prima di rispondere a «riusciremmo a fare una roba carina?» serviva sapere che cosa
il cartiglio contiene oggi. **210 cartigli su 11 page, e una forma sola** (209 + 1
con una nota in piu'): `pill` + `titolo` + `filo`, e accanto al campione una colonna
`desc`.

| | |
|---|---|
| cartigli | **210** — Section 49 · Navigation 34 · Card 29 · Containment 29 · Input 21 · Feedback 14 · Action 11 · Data display 10 · Layout 7 · Overlay 4 · Extra 2 |
| tier | 117 COMPONENTE · 53 ATOM · 39 BUILDING BLOCK · 1 ESEMPIO/DOC |
| descrizione sul canvas | **210 su 210**, nessuna vuota, mediana **98** caratteri |
| campione con COMPONENT_SET | 157, e **157 su 157** hanno la descrizione del set scritta (l'ancora, chiusa il 28/08) |
| colore per tier | `surface` 210/210 · `pill` 210/210 · `border` (il filo) 210/210 · `label` **191/210** |

> **La domanda «e' povero?» aveva una risposta contro-intuitiva: no, e' completo.**
> Tier, nome, descrizione, ancora, campione su sample tray — e il colore che codifica il
> livello percorre gia' fondo, pill, filo ed etichetta. Il vocabolario
> `tier/<livello>/{surface,border,pill,label}` non e' un'intenzione scritta a meta':
> e' applicato su 210 blocchi su 210. *Quello che manca a un cartiglio rispetto a una
> tavola che insegna non e' un dato: e' l'impaginazione.*

**Le 19 label letterali, chiuse nello stesso giro.** Erano l'unica riga della tabella
che non tornava (191 su 210), tutte su `Data display` e `Feedback`. Legate a
`tier/<livello>/label` deducendo il livello dal testo della pill, con la guardia che
confronta il **colore risolto** col letterale prima di scrivere: **19 mossi, 0
saltati, zero pixel**. Il valore era gia' giusto — a essere sbagliato era il
portatore, cioe' la classe di difetti che nessun censimento sui valori trova.
