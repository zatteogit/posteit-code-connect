# `gamma` — diario del giro

Aperta il 22/08 come mozzo del grappolo «da fare» (Σ 2373, +1088 · +737 · +271 · +277).
Primo giro: **Σ 1006**. Secondo (Link utili + I vantaggi): **Σ 316**. Terzo (le tre card
`details-content`): **Σ 284**. Quarto (l'hero): **Σ 232**. Quinto (la card 5): **Σ 86**.
Sesto (la card 3): **Σ 66** (+10 · +20 · −22 · −14) — resta la sola card 4.

## 1. La scomposizione, che chiude a tutte e quattro le bande

| banda | blocco | kit | Figma (dopo) | Δ |
|---|---|---|---|---|
| xs | `hero/intro` | 562 | 510 | −52 |
| | `content-main` | 2555 | 2611 | +56 |
| | I vantaggi | 848 | 882 | +34 |
| | **Link utili** | 470 | 906 | **+436** |
| sm | hero | 262 | 262 | **0** |
| | `content-main` | 1849 | 2117 | +268 |
| | I vantaggi | 608 | 540 | −68 |
| | **Link utili** | 334 | 556 | **+222** |
| md | hero | 345 | 345 | **0** |
| | `content-main` | 1805 | 1805 | **0** |
| | I vantaggi | 616 | 500 | −116 |
| | **Link utili** | 342 | 508 | **+166** |
| lg | hero | 373 | 373 | **0** |
| | `content-main` | 1777 | 1821 | +44 |
| | I vantaggi | 644 | 484 | −160 |
| | **Link utili** | 316 | 492 | **+176** |

## 2. `content-main`: un difetto dominante e tre valori mancanti

Il kit: `#main` → riga con l'`h2` «Scegli il tuo pacco», poi una `row row-space row-group`
con **sette** celle `col-sm-12` — cinque include di card, un `.collapse` e il `.show-more`.

> **La sesta card sta dentro un `.collapse` CHIUSO.** `#collapse-prodotti-01.row.collapse`
> è `display: none` e rende **0×0**: la cella che lo contiene rende **1**, il `min-height`
> della `.col-*` di Bootstrap. In Figma era una `Card/detailed/bg` intera — **+646 · +387 ·
> +301 · +297**, cioè quasi tutto il delta del blocco. È la classe già censita il 20/08:
> *ciò che nasce spento non lo vede nessun cancello*, qui vista dal lato opposto — ciò che
> nel kit è spento e in Figma è acceso.

Rimessi anche tre valori che la catena non portava:

| | kit | Figma prima |
|---|---|---|
| margini di `.content-heading` | 24/0/8/0 | nessuno |
| `margin-top` di `.row-space` | 16 · 16 · 24 · 24 (`component/main/row-space/margin-top`) | padding letterale 8 |
| `margin-bottom` dei `.panel-cards-*` | **16 · 24 · 24 · 24** | gap 16 sulla riga |
| `.show-more` | 24 di `.btn-link` + 8 di `margin-bottom` = 32 | 24 |

> **La rampa del margine delle card non è quella generica.** `component/main/section/margin-bottom`
> è 16/24/32/32; qui il pannello misura `margin-bottom: 24` a **sm, md e lg** — è
> `component/card/row-group/margin-bottom` (16/24/24/24), che esisteva già.

> **E il portatore è la cella, non un gap della riga.** Un `itemSpacing` uniforme metterebbe
> il margine anche dopo la cella del `.collapse`, che non ha pannello e quindi non ne ha
> nessuno: nel kit lo stacco fra la cella del collapse e `show-more` è **0**. Col padding
> sulla cella il conto torna da sé.

> **A xs quei margini ESCONO dalla cella e a sm+ ci restano dentro** — la regola del
> prefisso, di nuovo: le celle sono `col-sm-12`, quindi galleggiano solo da 768. A xs il kit
> misura la cella 384 con 16 di stacco dopo; a lg la misura 322 con stacco 0, e 322 = 298 +
> 24. **Il contributo è lo stesso, il portatore no.**

## 3. Che cosa resta, misurato

### Le cinque card (`content-main`)

In Figma le prime tre sono tre istanze **identiche** di `.building-blocks/card/details-content`
e le ultime tre di `Card/detailed/bg`; nel kit sono **cinque include diversi**.

| # | include | kit xs | kit sm | kit md | kit lg | Figma (tutte le bande) |
|---|---|---|---|---|---|---|
| 1 | `cards-detailed-recommended-01` | 384 | 284 | 292 | 298 | 368 · 360 · 308 · 314 |
| 2 | `cards-detailed-01` | 316 | 254 | 260 | 266 | 368 · 360 · 308 · 314 |
| 3 | `cards-detailed-levelrange-01` | 358 | 294 | 258 | 266 | 368 · 360 · 308 · 314 |
| 4 | `cards-detailed-bg-03` | 637 | 368 | 324 | 312 | 647 · 388 · 302 · 302 |
| 5 | `cards-detailed-bg-01` | 647 | 388 | 394 | 352 | 647 · 388 · 302 · 302 |

(altezze del **pannello**, senza il margine)

> **Tre card che rendono lo stesso numero dove il kit ne dà tre diversi sono contenuto
> mancante, non una geometria sbagliata.** Il terzo include porta per giunta un widget che
> gli altri non hanno (`levelrange`), e si vede nella firma: a xs il kit dà 358 contro i 316
> del secondo.

### «Link utili» — non è la pillola del kit

Il kit: `col-md-10 col-md-push-1` → `.row-fix` → `.main-pills.main-pills-collection-link`
con `pills-light-usefull-link-01`: `h2` (36/36/36/42, mb 8), `ul` con `margin-top: 16` e
`margin: 0 -12`, **dieci `li`** — la prima alta **56** (due righe) a xs·sm·md e 32 a lg, le
altre 32 — su **una colonna a xs** e **due da sm**.

Pillola: **430 · 294 · 302 · 276** (+ margine 16/24/32/32, mangiato dal `.row-fix`);
wrap padding 16 a xs e 24 da sm.

In Figma c'è una `main-pills` generica con dentro un `box-editable-area` a gap 24, e due
difetti di scatola:

- la colonna è **`col-sm-10 col-sm-push-1`** dove il kit dà `col-md-10 col-md-push-1` —
  l'infisso decide da quale banda si applica, e sotto 992 la colonna del kit è **piena**
  (è la stessa diagnosi già annotata su `assistenza-home` per `gamma` e `scheda-default`);
- l'istanza `main-pills` è **1164 dentro una colonna da 946** a lg e **336 dentro 390** a
  xs: la larghezza non segue il contenitore.

### «I vantaggi»

−68 · −116 · −160 da sm in su e +34 a xs: da scomporre.

### `hero/intro` a xs

−52. Le altre tre bande sono esatte.


## 4. Secondo giro (22/08) — «Link utili» era un doppione, e «I vantaggi» una larghezza

Dettaglio nel messaggio di commit. In sintesi:

- **«Link utili» non era il blocco del kit**: era una copia byte per byte di «I vantaggi»
  (stesso `box-editable-area`, stessi tre gruppi, stessi testi). Sostituito clonando il
  blocco di `assistenza-home`, che ha l'ancora giusta. **470 · 334 · 342 · 316**, il kit al
  pixel.
- **Il −8 di sm e md** dichiarato residuo il 13/08 su `assistenza-home` e `cerca` era stato
  chiuso su `cerca` e `scheda-default` senza aggiornare la nota. Il censimento sui quattro
  consumatori lo dice in una riga (pillola 430/294/302/276 nel kit): `assistenza-home` era
  l'unica fuori. Chiusa: **Σ 22,28 → 1,57**.
- **«I vantaggi»**: `col-sm-*` dove il kit dice `col-md-*`, `width` legata a
  `content/col-10` invece di `maxWidth` su `content/col-md-10`, pillola FIXED 1164 in una
  colonna da 946. Corretta la larghezza, sono emersi due difetti che nascondeva: l'`h2`
  «I vantaggi» **mancava**, e le voci `list-check` non prendevano il pop di lg.
  **848 · 608 · 616 · 644**, il kit al pixel.

## 5. Terzo giro (22/08) — le tre card `details-content`

La famiglia ha **12 istanze e un solo consumatore** (gamma): censita camminando i 200
frame, non con `getInstancesAsync`. Quindi si correggono le main.

| | kit xs/sm/md/lg | Figma prima | Figma dopo |
|---|---|---|---|
| card 1 `cards-detailed-recommended-01` | 384/284/292/298 | 368/360/308/314 | **384/284/292/298** |
| card 2 `cards-detailed-01` | 316/254/260/266 | 368/360/308/314 | **316/254/260/266** |
| card 3 `cards-detailed-levelrange-01` | 358/294/258/266 | 368/360/308/314 | 316/254/260/266 |

Otto difetti, tutti nelle main:

1. **`minHeight: 260` su tutte e otto le varianti** — il morsetto, quarta volta. Il kit non
   dichiara nessun `min-height` su `.panel-cards-detailed` (che per giunta **non ha nessuna
   regola CSS propria**). Non compare in `overriddenFields`: si vede solo interrogandolo per
   nome.
2. **`wrap` con `paddingRight: 0`** dove gli altri tre lati hanno 24 → il contenuto usciva
   24 più largo.
3. **`panel` con gap 8 uniforme**: nel kit gli 8 sono il `margin-bottom` dell'`h3`, e fra la
   riga lista/spec e i bottoni non c'è nessuno stacco (il `mt-2` sta dentro la cella del
   bottone). Gap a 0 e `paddingBottom 8` sulla riga del titolo.
4. **La riga lista/spec aveva gap 8 e i gutter come `paddingRight` delle colonne**: è un
   gutter Bootstrap da **24** fra `col-sm-8` e `col-sm-4`, e le due colonne misurano in
   contenuto (spec fissa 207,33 · 280,66 · 347,33).
5. **`List/Default` senza i margini della `ul.list-check.mb-1`** (8 sopra, 4 sotto).
6. **Il `discount-info` acceso anche su `recommended=no`**: il `previous-offer` (il prezzo
   barrato) sta **solo** su `cards-detailed-recommended-01`, e vale 32 costanti.
7. **I bottoni erano `Size=default` (52) dove il kit dà `.btn-xs` (36)** — lo stesso difetto
   già trovato su `cerca`. E il `button-group` chiede `paddingTop 16`, che è il `mt-2` del
   `.btn-container` (8) più il `margin-top` del `.btn` (8): la ricetta già scritta per
   `Card/picture`.
8. **A xs la colonna della lista aveva un gutter di 16 a destra** dove la colonna è piena.

> **Il testo segnaposto stava sulle ISTANZE, e la correzione della main non lo tocca.**
> Scritte le voci del kit sulle otto main, le dodici istanze continuavano a rendere «Lorem
> ipsum dolet sicut amet sint simplicitur» — e a xs quel testo va a capo due volte dove
> quello del kit ne va una sola. `resetOverrides()` sull'istanza di `List/Default` dentro
> ogni card lo scioglie in una riga, e a xs la card 2 è passata da 340 a **316**, il kit
> esatto.

> **Il `.tag` è inline dentro l'`h3`, quindi occupa una line box da 36, non la propria
> altezza.** A xs il titolo va a capo e il tag finisce sulla seconda riga: con il tag alto
> 28 e un gap verticale di 12 la riga usciva 76 invece di 72. Con `paddingTop 8 /
> paddingBottom 4` sul contenitore del tag (36) e gap verticale 0, la riga è esatta — **e
> alle altre tre bande non cambia niente**, perché lì il tag sta sulla stessa riga del
> titolo e `max(36, 36) = 36`.

> **`has-tags` era `true` su tutte e dodici le istanze.** Nel kit il tag «Consigliato da
> Poste» sta solo su `cards-detailed-recommended-01`: sulle card 2 e 3 mandava il titolo a
> capo a xs. Il difetto era invisibile alle altre bande.

**Resta**: la card 3 (widget `level-range` al posto del prezzo, e la prima voce di lista con
il link in coda) e le due `Card/detailed/bg`, che a md e lg sono corte di 114 e 68.


## 6. Quarto giro (22/08) — l'hero, e il bottone che era spento

Hero a **562 · 262 · 345 · 373**, il kit al pixel alle quattro bande (a xs era 510).

Il difetto era tutto nel `btn-container` dell'`abstract-advantage`, e sono tre cose
diverse che nessuna misura di altezza separava:

1. **Il secondo bottone era `visible: false`** su xs, sm, md e lg. Nel kit ce ne sono
   due (`Spedisci online` e `Scopri di più`). A md e lg il gruppo tornava lo stesso
   perché i due bottoni stanno affiancati; a xs no, perché lì si impilano.
2. **`responsive` era `false`**: il kit dà `.btn-responsive`, cioè **36 a xs·sm e 52 da
   md**, e il secondo bottone rendeva 52 ovunque.
3. **A xs mancava `layout=stacked`**: il kit avvolge ogni bottone in uno
   `<span class="block-xs">`, che sotto 768 diventa `display:block`. È l'ultima delle
   tre pagine che il giro del 14/08 aveva lasciato da montare (`a03`, `b01`, `gamma`).

I padding del gruppo portano l'aritmetica del kit, e sono diversi per banda perché
l'utility lo è: `pt = utility + margin-top del .btn (8)` → **16 · 24 · 32 · 32**
(`mt-3 mt-md-4` più gli 8), `pb = margin-bottom del .btn` → 8. A xs la variante
`stacked` porta già dentro i margini dei due bottoni (104), quindi lì il `pt` è il solo
`mt-3` (16) e il `pb` è il `margin-bottom` del `.btn-container` (8): 16 + 104 + 8 = 128,
il valore del kit.

> **Una `use_figma` che solleva NON applica niente** — vale anche a metà di un ciclo.
> Un batch che scriveva quattro bande è morto sulla terza, e le due scritture già fatte
> sono tornate indietro: la verifica successiva mostrava `responsive=false` su sm dove
> il log del batch diceva di averlo scritto. *Il log di un batch transazionale non è la
> prova che la scrittura è avvenuta: la prova è la rilettura in chiamata pulita.*

> **Dopo una scrittura in un'istanza annidata non si salva nemmeno il percorso a
> indici.** Il ciclo che aveva funzionato sulle card (ri-fetch del SET a ogni giro)
> qui fallisce: `getNodeByIdAsync` del FRAME restituisce un albero i cui figli di slot
> non risolvono più. Si scrive **una banda per chiamata**.


## 7. Quinto giro (22/08) — la card 5, e i due errori che si annullavano a xs

`cards-detailed-bg-01` a **647 · 388 · 394 · 352**, il kit alle quattro bande (era
647 · 388 · 302 · 298).

> **A xs e sm la card era già «esatta», e non lo era: erano due errori da 32 che si
> annullavano.** Il kit ha **quattro** voci di `list-check` e Figma tre (−32); il kit non ha
> il `previous-offer` e Figma sì (+32). A xs le due colonne stanno su righe diverse, quindi
> il totale tornava; a md e lg no, perché lì la lista e lo spec sono affiancati e a comandare
> è il **massimo**, non la somma. *Un errore compensato non è un errore piccolo: è un errore
> che si vede a una banda sola, e non è quella su cui guardi.*

Correzioni, tutte sulle **istanze** (la famiglia ha 24 istanze: gamma 12, `cerca-risultati` 4,
`brand` 8, e le ultime due schermate sono chiuse):

1. `discount-info` spento (il `previous-offer` non è in `cards-detailed-bg-01`);
2. **quarta voce** aggiunta alla lista (clone della terza) e i quattro testi del kit;
3. titolo «Conto bancoposta Base» — che nel `col-md-4` va a capo, ed è il +36 dell'intestazione
   a md;
4. le voci portate a **`component/section/body`**: `core.css:14429` dà 18/26 a lg anche a
   `.display-pop .panel-cards-detailed-bg .list-check li`, e lo stile lo dichiara già.

> ⚠ **Il selettore «ogni TEXT che si chiama `Label`» prende anche l'etichetta del TAG.** Il
> `.atom/tag` ha un figlio `Label`, e la passata gliel'ha messo il corpo del testo (24 → 32).
> Il rimedio NON è `setTextStyleIdAsync('')`, che stacca lo stile e lascia i valori — è
> `resetOverrides()` sull'istanza del tag, che ripristina quello della main.

> **La geometria stantia di una voce di lista non si scioglie dal contenitore.** Round-trip su
> `counterAxisSizingMode` dell'item: niente. Quello che funziona è
> `primaryAxisSizingMode` sul frame **`Content`** (che è verticale, quindi lì il primario *è*
> l'altezza) più `layoutSizingVertical` FIXED→HUG sull'item. Una voce restava a 32 con dentro
> un testo da 26 e padding 4/4 — cioè 2px, che sono esattamente il residuo che teneva la card
> a 350 invece di 352.

**Resta**: la card 3 (widget `level-range`, da costruire) e la card 4
(`cards-detailed-bg-03`, che ha specifiche *boxed* e una nota al posto di lista e prezzo).


## 8. Che cosa resta, e perché nessuna delle due cose è una correzione di valore

Dopo il quinto giro `gamma` è a **Σ 86** (−32 · −20 · −20 · −14), e i due residui sono
**costruzioni**, non aggiustamenti.

### La card 4 — `Card/detailed/bg` non ha uno SLOT, e ne ha bisogno

`cards-detailed-bg-03` ha un corpo **diverso** da `-bg-01`: un `<p>`, poi tre
`advantage-detail-spec-boxed` in un `col-md-10 col-lg-8` e una nota `fs-extrasmall`, al
posto della `list-check` e del prezzo. Kit **637 / 368 / 324 / 312**, Figma 647/388/302/298.

Il `Content` del set è **struttura interna fissa** (`Heading`, `row [col lista | col spec]`,
`row [col bottoni]`): dall'istanza non si aggiunge né si toglie un nodo, si può solo
nascondere e scambiare. Quindi non è un lavoro di contenuto: la famiglia chiede uno **SLOT
per il corpo**, come `Card/reactive/icon` e `Card/bg/stretch`. Il censimento che lo
autorizza è quello delle **firme di contenuto**: 24 istanze su tre schermate (gamma 12,
`cerca-risultati` 4, `brand` 8) e almeno due forme di corpo — ⚠ e due delle tre schermate
sono **chiuse**, quindi lo slot va aggiunto **spento di default**, che è la forma già usata
per rendere sicuro l'intervento su una famiglia viva.

Misure del kit per quando si farà (`advantage-detail` = `<p>` + `row mt-2`):

| | xs | sm | md | lg |
|---|---|---|---|---|
| riga del `<p>` | 56 | 56 | 32 | 32 |
| `row mt-2` (3 boxed + nota) | 160 | 158 | 138 | 120 |
| `advantage-detail` | 224 | 222 | 178 | 160 |
| colonna bottoni | 60 | 52 | 52 | 52 |
| titolo | 44 | 44 | 44 | 50 |


## 9. La card 3 (22/08) — la famiglia c'era, e la ricerca che diceva di no aveva un tetto

**358 · 294 · 258 · 266**, il kit alle quattro bande.

> ⚠ **Avevo scritto «non esiste nessuna famiglia `level` o `range` in tutto il file», ed era
> falso: la mia ricerca aveva `if (d > 3) return`.** `.atom/level-range/value` (COMPONENT_SET)
> e `.building-blocks/level-range` stanno su **Containment**, sotto
> `Cards / Tier — Atoms / Families`, cioè a profondità 5. *Un tetto di profondità è un filtro
> che non si dichiara*: non ha fallito, ha risposto «niente». È lo stesso difetto già pagato
> il 19/08 sul censimento Code Connect con `depth=6`.

> **E la famiglia ce l'aveva già in un'altra variante, per la terza volta.**
> `.building-blocks/advantage-detail-spec/contenitore` ha un asse `type` con nove valori, e
> uno è **`level`** — `title` + `subtitle` + un'istanza di `.building-blocks/level-range`, con
> i padding già giusti. La card non chiedeva di costruire: chiedeva `setProperties({type:
> 'level'})`.

Quattro difetti veri, tutti negli atomi:

1. **Il cerchio giallo occupava spazio.** Nel kit è un `::before` **assoluto** 26×26
   (`core.css:10972-10986`, `top: 0; left: 50%; translate(-50%)`), quindi non entra nel
   flusso: la voce misura `padding + cifra`. In Figma era un frame `Level` con fondo giallo
   che *huggava* il testo — la voce attiva usciva 40 di larghezza dove il kit ne dà 26,66.
   Rifatto come ELLIPSE in `layoutPositioning: 'ABSOLUTE'` con `constraints CENTER/MIN`.
2. **La tipografia era 16/24 dove il kit dà `fs-small` (14/20)**, e la voce attiva era `Bold`
   dove il kit dice `font-weight: 600`. Creato lo stile mancante **`body/small/semibold`** —
   la famiglia `body/small/*` aveva regular e bold e non il semibold, e il kit lo usa **due
   volte in questo stesso widget** (`p.level-spec.fs-small.fw-semibold` e la voce `active`).
3. **La scala aveva cinque voci invece di sette**, e non numerate: il kit dà 1..7 col **4**
   attivo (`cards-detailed-levelrange-01.html:28-39`). Rifatta sia sul building block sia
   sull'istanza dentro `type=level`, che ne aveva una copia autorata.
4. **Lo SLOT `numbers` era `HUG`, quindi non andava a capo mai.** A sm il kit manda la scala
   su **due righe** (6 + 1) e la colonna passa da 108 a 132 — è il difetto che vale 24 pixel
   su quella banda. Un `WRAP` dentro un contenitore che hugga cresce e basta: va messo `FILL`.

> **Le due variabili del padding esistevano già e risolvevano bene**
> (`component/level-range/value/padding-x` 3·8·8·8 e `-active` 5·8·8·8, `core.css:13464` e
> `:13468`): a sbagliare non era il valore, era la scatola che lo conteneva.

> ⚠ **Scrivere l'etichetta di una voce EREDITATA materializza lo slot, e il contenuto si
> congela allo stato di quel momento.** Cambiato lo stile sulle otto main, le card 1 e 2 lo
> hanno preso (lista 114 a lg) e la card 3 no: le sue tre voci erano diventate copie locali
> quando le avevo scritto il testo. Si vede solo confrontando lo **stile risolto** fra
> istanze sorelle.
