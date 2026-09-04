# `landing` — ventitreesima schermata del ciclo

Base: `tools/gate/classifica.py --form`. Kit `11528,94 · 7520 · 6341 · 6245`.
Σ|Δ| **2770 → 8** (`+8 / +0 / +0 / +0`): sm, md e lg al pixel. `premium`, che condivide otto blocchi su
dieci, è scesa **2772 → 522** senza un solo intervento suo.

## La misura di partenza era stale, e non di poco

Il primo censimento dei dieci blocchi dava numeri che non esistevano: `cards-picture`
**5151** contro i 3659 del kit, `accordion` 486 contro 970, `multiwrap dark` 1845 contro
2124. Erano geometrie **stantie** di sessioni precedenti — `absoluteBoundingBox` sul frame
di pagina non ricalcola i discendenti, e la camminata si fermava lì. Sono venute fuori tutte
insieme quando una scrittura in un ramo qualsiasi ha forzato il relayout dell'intera colonna.

> **Un delta per blocco letto su geometria stantia non è una misura imprecisa: è una lista di
> lavori che non esistono.** La prima tabella diceva «`cards-picture` +1476 a xs, `accordion`
> −484»; la seconda, sugli stessi nodi, dice `−16` e `0`. Nessuno dei due lavori che avevo in
> testa era reale. Il rilevatore che serve non è leggere meglio: è **scrivere e rileggere**.

## Il difetto dominante era uno solo, ripetuto sei volte

Sei blocchi su dieci **non portavano il proprio `margin-bottom`**:

| blocco | rampa mancante | portatore |
|---|---|---|
| `#content-abstract-hero` | 16 costante | `component/abstract/hero/padding-bottom` (37 + 16) |
| `content mb-4 mb-sm-5` | 24 · 32 · 32 · 32 | `utility/spacing/4-sm-5` |
| `campaign-alfa-00` · `-02` · `-01` | 16 · 24 · 32 · 32 | `component/main/section/margin-bottom` |
| `content (cards-picture)` | 16 · 24 · 32 · 32 | altezza esplicita della `row-group` (v. sotto) |

## Il `tone=lead` che mancava a `main-pills`

`content-main` era **`tone=basic`**, cioè trasparente e senza padding, dove il kit ha
`.main-pills.main-pills-lead.main-pills-clear`: fondo `#F2F8FF`, raggio **8rem = 128** da sm
e 8 a xs (`core.css:9652`, `:13451`), padding del wrap **3.5rem 6rem = 56/96** da sm e 16 a
xs (`:9659`, `:13456`), bordo **1px trasparente** (la classe `-clear` azzera l'ombra e mette
`border-color: transparent`, `:9541` — il bordo resta e vale 2px di scatola).

Costruito come **quinto valore dell'asse `tone`** (20 varianti), con cinque variabili nuove.
Il `<p>` dentro ha il suo stile — `component/main-pills/lead/paragraph`, 16/24 a xs e
**20/28 da sm** (`:9663`, `:13459`):

> **Da sm NON si può aliasare `typography/body/size/large`.** Quella rampa a lg va a 24/36
> sotto `pop`, e il kit **esclude esplicitamente** `.main-pills-lead` dal pop
> (`core.css:14419`, `:not(.main-pills-collection-link, .main-pills-lead, :has(.panel-group-accordion))`).
> Il solo portatore piatto a 20 è il primitivo — ed è un caso in cui la regola «vince il
> semantico» va disattesa, con la ragione scritta nella descrizione.

> ⚠ **`setProperties({tone: …})` PERDE il contenuto dello slot quando la variante di arrivo
> ha una property SLOT diversa.** La nota vecchia («non perde il contenuto») valeva fra toni
> che condividono la property; le quattro varianti `lead` nascono da `createSlot()`, quindi
> hanno un id di property nuovo, e le otto pillole di `landing`+`premium` si sono svuotate
> **senza errore**. Il contenuto va salvato prima e riappeso dopo, oppure ricostruito.

## Il form del blocco 7, costruito

Al posto del segnaposto `🔴 forms-example-00` c'è ora il fieldset del kit: `box-editable-area`
(h3 `area-heading` + p), tre `text-field` in una riga `WRAP` con `minWidth 180`, e il
`btn-container my-2`. Altezze **771 · 537 · 529 · 535**, il kit alla cifra.

Fatti del kit da non ri-derivare: `.form-group` ha `padding-bottom: 24`; la riga dei campi è
`col-sm-4 ×3` e a xs si impila; il `.btn-container.my-2` misura **84** = 8 + 68 + 8, dove i 68
sono i margini 8/8 del `.btn` attorno ai 52 del bottone.

> **`minWidth` fra 166 e 207 basta per tutte e quattro le bande.** A xs la riga ha 356px e due
> campi ne chiederebbero 384, quindi si impila; a sm ne ha 670 e tre ne chiedono 588, quindi
> restano affiancati. Una sola soglia, nessuna variante per banda.

> **Il `text-field` modella `.form-group.form-group-abs`, e il kit ha DUE pattern di campo.**
> Nel pattern `abs` la label è fuori flusso e il gruppo misura `28 + 40 + 24 = 92`; nel
> pattern semplice la label è **in flusso e `display: inline-block`**, quindi sta in una line
> box da **25** e il gruppo misura **93** (113 con la nota). Avevo messo il +1 sul set: ha
> **rotto tre schermate chiuse** (`form-01`, `form-02`, `vol-01`, che usano il pattern `abs`)
> e migliorato `cerca-spedizioni`, che usa quello semplice. Revocato, e messo come override
> d'istanza dove il kit ha la label in flusso — con la causa nel nome del nodo. *Un +1 che
> migliora una schermata e ne peggiora tre non è un valore sbagliato: è un pattern non
> distinto.*

## Due trappole API nuove

> **Il round-trip `primaryAxisSizingMode` FIXED→AUTO su un'ISTANZA cancella i suoi
> `boundVariables` di padding.** Serve a sciogliere la geometria stantia, non dà errore, e la
> rilettura subito dopo mostra l'altezza giusta: il legame sparisce in silenzio e si vede solo
> al giro dopo, quando il valore non segue più il modo. Su `landing` ha tolto
> `component/main/section/margin-bottom` da due blocchi; su `premium`, che non era nella
> passata, i legami sono intatti — ed è la differenza fra i due che l'ha nominato.

> **Un'istanza con `primaryAxisSizingMode: FIXED` non segue il main.** I quattro hero di
> `banner`, `landing`, `premium` e `milano-cortina` avevano l'altezza congelata: il padding
> nuovo sul main è arrivato (53), la scatola no (507). `home`, che non aveva il congelamento,
> è cresciuta subito. *Quando una scrittura sul main arriva all'istanza come campo ma non come
> scatola, il sospettato è il sizing.*

## Aperto

- **`content content-multiwrap mode-dark`**: `+16 / +8 / −72 / 0`. I `+16/+8` sono il
  `margin-top: -32` di `.content-multiwrap`, che a xs e sm **sovra-cancella** il
  `margin-bottom` del blocco precedente (16 e 24): il kit fa **sovrapporre** i due blocchi di
  16 e 8 px, dentro il padding inferiore del primo, quindi nessuno dei due si vede spostato.
  Il `−72` a md è contenuto.
- **`campaign-alfa-00` e `-02` a xs**: `+4,01` ciascuno. La card di Figma è modellata
  sull'altezza del **carosello** (501,97), che nel kit è solo di `-01`.
- ⚠ **La `row-group` del blocco 8 non è auto-layout**: 9 celle in assoluto dove il kit ha
  **tre** `.row.equalize-group`. Il margine dell'ultima riga di card è portato a mano
  dall'altezza del frame, col perché nel nome. Da rifare in tre righe `WRAP`.


## Chiusa a Σ 8 — il blocco 6 e la sovrapposizione che l'auto-layout non sa fare

`11536,98 · 7520 · 6341 · 6245` contro `11528,94 · 7520 · 6341 · 6245`. Le tre bande alte
sono **esatte**; il residuo di xs è dichiarato sotto.

Il blocco `content-multiwrap mode-dark` chiudeva due difetti insieme:

- a **md** le tre righe di card non portavano il `margin-top` di `.row-space` (24), che a xs,
  sm e lg c'era: **−24 × 3 = −72**, e il carrier era già `component/main/row-space/margin-top`
  su tre righe su quattro bande;
- a **xs e sm** il blocco era 16 e 8 px **troppo alto**, e la causa non è nel blocco: è il
  `margin-top: -32` del `.content-multiwrap` che lo segue.

> **Due margini adiacenti che si fondono con segno opposto possono dare una somma NEGATIVA, e
> allora il kit fa sovrapporre i due blocchi.** `mb` 16·24·32·32 più `mt` −32 fa −16 · −8 · 0 ·
> 0: a xs il secondo blocco comincia **16px prima** che il primo finisca. Non si vede, perché
> quei 16px cadono nel padding inferiore del primo, che è vuoto — ma nel flusso contano.
> L'auto-layout non sovrappone: l'unico posto dove metterlo è il padding del blocco che
> precede, che si accorcia di altrettanto. Il token lo dice
> (`component/main/multiwrap/padding-bottom-prima-di-multiwrap`, 32 · 32 · 48 · 48) e porta in
> descrizione la verifica: `2108 · 1332 · 882 · 858`.

## Cancello visivo — tre cose che nessuna altezza poteva vedere

Blocchi 8×8 **41,9 / 34,7 / 29,7 / 27,1 %**. La percentuale è alta perché metà delle immagini
di questa pagina in Figma sono equivalenti di libreria o segnaposto: serve a dire **dove**
guardare, non a dare un voto. L'affiancamento a scala 1 ha nominato:

- ✅ hero e `main-pills-lead` **identici al kit**, pillola compresa (fondo, raggio 128, padding
  56/96, corpo del paragrafo);
- ⬜ **le tre card `Card/reactive/icon` del blocco 2 hanno l'illustrazione SOPRA il titolo.**
  Il kit dà `.cards-wrap.panel-wrap-pre > .picture-wrap` alto **160** con `margin-bottom: 24`
  e l'immagine 160×160 centrata; la card Figma riserva **80** (un `picture-wrap` con dentro un
  `Badge-80x80/Prodotti` invisibile) e l'illustrazione è un **vettore incollato** di 160,
  fratello della card dentro un `col-sm-4` senza auto-layout, quindi copre il titolo per 56px.
  Due difetti in uno: la scatola sbagliata **e** la violazione della regola «le illustrazioni
  sono istanze di main remoti». Chiede un giro suo, perché la scatola sta dentro un'istanza e
  non si scrive dall'esterno.
- ⬜ **`campaign-alfa-00` mostra le frecce del carosello** che nel kit non ci sono (l'asse
  `has carousel` accende `.atoms/carousel-arrows` **in flusso** a xs, e lì vale i `+4,01` che
  restano su due blocchi: è l'unico residuo di altezza della schermata). L'immagine è
  un'equivalente di libreria, dichiarata.


## Il giro sulle spaziature delle fasce (19/08)

Le altezze erano a delta 0 e il difetto era **dentro le fasce**. Trovato contando i pixel
quasi-bianchi per riga dentro il blocco `content-multiwrap mode-dark`: le tre righe di card
erano **40px più in alto**, con 40 di avanzo in fondo. Il kit distribuisce così: 32 sopra la
`h2`, 8 sotto, 24 di `.row-space` sopra le righe — e il footer resta 0 · 0 · 8 · 8, cioè a xs e
sm il blocco finisce dove comincia il successivo. Dopo: **delta 0 su tutte le transizioni**.

Chiusi nello stesso giro, tutti a **196 altezze ferme alla cifra**:

- i **puntini del carosello** erano 14px più in basso, sui sei main dell'hero (5 pagine);
- l'**illustrazione** delle card era larga 139 dove il kit ne dà 146 — la larghezza del gruppo
  si è trovata **interpolando su tre misure del render** (158,3), perché il bounding box di un
  gruppo vettoriale non è il suo inchiostro;
- le due illustrazioni sono ora **istanze** di componenti nella page `Asset`, secondo la
  cascata «library → page Asset → si aggiunge alla page Asset»;
- la `ul.list-check` delle card usa `List/Default family=check` dentro il nuovo SLOT `Corpo`;
- i due bottoni del form hanno le etichette del kit («Annulla», «Conferma i tuoi dati»).

Verifica che il modello è quello giusto e non un numero azzeccato: da sm in su le tre colonne
del blocco 2 rendono **594/594/594** e a xs **522/578/522** — l'equalizzazione del kit, che a
xs è spenta.

## Il blocco 2 ricostruito in auto-layout (19/08) — e la verifica che non verificava

⚠ **Correzione al paragrafo qui sopra.** «Da sm in su le tre colonne rendono 594/594/594, cioè
l'equalizzazione del kit» era falso: il kit dà **482 · 466 · 442** alle tre bande, e 594 era il
numero di una colonna alta 152px di troppo. Il confronto non c'era — avevo letto tre numeri
uguali fra loro e chiamato «equalizzazione» la loro uguaglianza, senza chiedere al kit quale
fosse il valore. *Tre numeri uguali sono una proprietà interna: dicono che le colonne si
pareggiano, non che si pareggiano al valore giusto.*

Il difetto vero l'ha visto l'utente in uno screenshot: le card **sbordavano dal blocco** e la
fascia gialla del blocco 3 cominciava sopra la lista della card di mezzo.

### Perché nessun numero poteva trovarlo

La riga era `layoutMode: 'NONE'` con **altezza FIXED pari a quella del kit** e le tre colonne
posate in assoluto, alte 634 dentro una riga da 458. Il blocco misurava giusto, la pagina
misurava giusto, le 196 altezze non si muovevano — e l'eccedenza usciva dal fondo. **Un
contenitore congelato al valore giusto è un alibi perfetto**: la misura di pagina è la somma di
ciò che il contenitore *dichiara*, non di ciò che contiene.

### La ricostruzione

| | prima | dopo |
|---|---|---|
| riga | `NONE`, altezza FIXED | **`HORIZONTAL` + `WRAP`**, FILL/HUG, gap 0 |
| colonne | 224 in assoluto, gap 24 | **FILL** + `minWidth 248` + padding `12/12`, `paddingBottom 32` |
| illustrazione | vettore fratello della card, sopra di essa | **dentro la card**, via `Image Type` |
| `container` | padding `12/12` | **0**, e il gutter torna sulle colonne |
| blocco | `paddingBottom` 32 | **8** |
| equalizzazione | nessuna (tutte FIXED) | colonna più alta **HUG**, le altre **FILL**; a xs tutte HUG |

Esito, contro il kit alle quattro bande: riga **414×1166 · 744×482 · 964×466 · 1164×442**,
colonne **370/426/370 · 482 · 466 · 442**, card **338/394/338 · 450 · 434 · 410**, `panel-wrap`
**154/210/154 · 194/274/194 · 170/250/170 · 170/226/170**. Delta **0 dappertutto**, e le 196
altezze restano a **539.659,4715** — cioè il cancello, giustamente, non si accorge di niente.

### Fatti del kit da non ri-derivare

- `.panel-cards.panel-cards-basic .panel-wrap { padding: 0 }` (`core.css:9048`) e la card non ha
  né bordo né fondo né ombra (`:9038`), `overflow: visible`. La main Figma aveva `16/16`.
- `.panel-wrap-pre` ha `margin-bottom` **24** (`core.css:9200`) e **16 nella banda chiusa sm**
  (`:13794`): partizione **non contigua** `24 · 16 · 24 · 24` →
  `component/card/reactive/basic/pre-gap`.
- Il `margin-bottom: 32` del `.panel-wrap` **esce dal pannello** e collassa col `margin-bottom`
  del `.panel` (16/24): il netto è **32**, ed è il `paddingBottom` della colonna.
- `.row-fix` porta `margin-bottom` **−16 a xs, −24 da sm**, che col `mb-4 mb-sm-5` (24/32) del
  blocco dà **8 a tutte e quattro le bande**.
- Il `.btn-container` del kit ha `mt-2` sulle due card laterali e **niente** su quella di mezzo:
  8px che in Figma sono `paddingTop` 16 contro 8 sul `button-group`. A xs entrambe prendono
  `paddingBottom 8` (`.btn-container` margin-bottom, `core.css:12744`).

## Il blocco 6 e la campagna (19/08) — tre difetti che il cancello delle altezze non vede

Stesso giro, stessa firma del blocco 2: **checksum delle 196 altezze invariato — 539.659,4715
prima e dopo** — e tre difetti veri chiusi. È il conto della direttiva dell'utente sul controllo
visivo, in numeri.

### 1. La griglia 4+3+2 di «Domande frequenti»

Le tre `.row.equalize-group` erano `layoutMode: 'NONE'` con altezza FIXED e le nove celle posate
in assoluto. A md le prime tre card della prima riga erano **248 dove il kit dà 278**, quindi il
titolo su due righe **si sovrapponeva al paragrafo**; il totale del blocco tornava lo stesso.

Ricostruite in `HORIZONTAL + WRAP` con celle `FILL`, `itemSpacing 24` (il gutter),
`counterAxisSpacing` e `paddingBottom` legati a `component/card/row-group/margin-bottom`
(16·24·24·24, `core.css:9030` e `:13156`), `primaryAxisAlignItems: CENTER`. Esito contro il kit
alle quattro bande: righe **896/672/448 · 496/496/248 · 302/248/224 · 272/248/224**, pannelli
**208 · 224 · 278/224/200 · 248/224/200**. Delta 0 dappertutto.

> **Il `col-sm-push-3` non chiede un offset: lo fa il centraggio.** La terza cella della seconda
> riga, sola sulla sua linea a sm, con `primaryAxisAlignItems: CENTER` e `maxWidth` alla ricetta
> esce a `x = (720−348)/2 = 186` — esattamente il valore del kit. Un push di 3 colonne su una
> riga da 6+6 *è* un centraggio.

Cinque variabili nuove, e la distinzione che le tiene separate: **la ricetta di larghezza dice
quanto una cella può essere larga** (`tech/grid/width/content/recipe/*`, legata a `maxWidth`),
**la soglia di wrap dice quando la riga va a capo** (`tech/grid/wrap/*`, legata a `minWidth`).
Non sono la stessa variabile: a xs la ricetta vale `content/col-12` = 743, cioè il tetto della
banda, e come `minWidth` sfonderebbe il container fluido; la soglia vale `content/col-6`, che
impila lo stesso senza sbordare. È la regola già scritta nel censimento delle ricette, in forma
di token.

> **Dieci varianti su dodici avevano il frame `heading` in `HUG` e due in `FIXED`** — e le due
> erano esattamente quelle che questo blocco usa (`mode=icon center, CTA-on-title=false`). Un
> wrapper ad altezza fissa attorno a un TEXT ad altezza automatica è un difetto per costruzione:
> il testo cresce e il contenitore no. L'incoerenza fra fratelli l'ha nominato senza il kit.

### 2. L'icona delle card: un'equivalente di libreria, dichiarata

Il kit dà `ico-generic-document@2x.png` (documento azzurro con moneta) su cerchio pallido; in
Figma c'era il **default** della property `Icon Type`, `Badge-80x80/Info/Prosegui in app`, cioè
un telefono viola — remoto e legale, ma di un altro asset: il caso peggiore già documentato,
perché passa ogni censimento sui legami. In libreria l'asset esatto non c'è; l'equivalente più
vicina è **`Badge-80x80/Info/Carica documento · Grigio`**, ora su tutte e 72 le istanze
(9 card × 4 bande × 2 pagine) col nome che lo dichiara. `Badge-80x80/Info/Documenti` è stata
scartata: le sue quattro varianti portano un glifo di prodotto (wifi, fiamma, SIM, lampadina).

> **Lo swap si porta dietro gli override del nodo che sostituisce — seconda volta in un
> giorno.** Dopo lo scambio i badge rendevano **gialli**: 36 istanze su 36 avevano `fills`
> ereditati dal badge precedente. `resetOverrides()` sull'istanza foglia, e poi il nome.

### 3. La campagna: puntini, frecce, e la slide come SLOT

Nel kit `campaign-scroll` produce **frecce e puntini insieme**, e le campagne senza quella
classe (`pills-campaign-alfa-00` e `-02`) non hanno né gli uni né le altre. In Figma tutti e tre
i blocchi avevano le frecce e nessuno i puntini.

Misure dei puntini dal DOM (`scratchpad/sonda-campaign.mjs`, landing × 4 bande): `ul.slick-dots`
assoluta larga quanto il pannello, alta **24**, top = **fondo del pannello + 15**, contenuto
centrato; `li` con margine `0 8` (gap **16**); il `button` è una pillola **13,19** di altezza e
raggio **13,2**, larga **28** per la slide corrente (fondo e bordo `#0047BB`) e **16** per le
altre (fondo bianco, bordo `#909194`).

Perché serve un guscio: i puntini stanno **fuori** dal pannello, e il pannello **deve** ritagliare
(l'immagine ha gli angoli tondi) e ha l'ombra — e un frame con `clipsContent: false` rende la
propria ombra come se lo spread fosse 0. Quindi la superficie è passata dalla variante a un nodo
`panel` interno, e la variante è diventata un guscio che non dipinge e non ritaglia. Scatola
invariata su tutte e otto le varianti.

Legate le frecce al booleano: **sei varianti su otto l'avevano già**, le due `md` no — l'ennesima
incoerenza fra fratelli, e la ragione per cui a md le frecce comparivano dove il kit non le ha.

La slide è ora uno **SLOT `Slide`**, come nella hero. ⚠ Debito noto: `createSlot()` crea una
property nuova per variante, quindi il set dichiara **otto** `Slide`.

### I puntini componentizzati (19/08)

Su richiesta dell'utente i puntini sono ora componenti con lo slot, e sono **due famiglie**:
`.atom/carousel-dot` (`state = current | other`) dentro `.atoms/carousel-dots` (SLOT `Dots`) per
la campagna, e la già esistente `.atoms/carousel-b-item` dentro `.atoms/carousel-b`, il cui frame
`wrap` è diventato lo SLOT `Dots`, per la hero. La ragione per cui non sono una sola sta in
`CLAUDE.md`: nascono da due fogli di stile diversi, e coincidono a xs per caso.

Le otto varianti di `banner-campaign` montano ora un'istanza di `.atoms/carousel-dots` al posto
del gruppo disegnato a mano. 196 altezze ferme, campagna e hero identiche al kit
nell'affiancamento a scala 1.

### Le slide raggruppate (19/08)

Ultimo passo del giro: lo SLOT non contiene più i pezzi di una slide ma **una slide**.
`.building-blocks/campaign-slide` (`position` × `breakpoint`, 8 varianti, con le property di
testo) dentro `banner-campaign`, e `.building-blocks/hero-slide` (`breakpoint`, 6 varianti)
dentro `hero-homepage`. Le frecce sono uscite dalla slide e sono andate nel pannello in assoluto,
com'è nel kit (fratelli di `.slick-list`, non figli di una slide).

Per strada: le due varianti `md` di `banner-campaign` erano pinnate a `Responsive = sm`, e sono
le stesse che avevano perso i riferimenti di testo e il legame delle frecce — tre difetti sullo
stesso paio. E l'immagine della campagna, che le pagine tenevano come override di `fills`, è
tornata **sulla main della slide** col file giusto per banda (`campaign-alfa-01a` a xs, `-01b`
da sm), che è anche il posto in cui il kit la mette.

196 altezze a delta 0 in ognuno dei passi.

## Le due voci rimaste (19/08): l'immagine dell'hero e i punti elenco dell'accordion

**L'hero non aveva l'immagine.** `landing`, `premium` e `milano-cortina` usano la slide di
*default* di `hero-homepage` — solo `home` e `banner` autorano la propria — e su quella il nodo
`SEGNAPOSTO — soggetto Concept B` era ancora un rettangolo grigio: metà destra della fascia
vuota. Messo l'asset dalla page `Asset`, col file giusto per banda come nel `<picture>` del kit:
`content-abstract-xs-01` a xs, **`content-abstract-sm-01` a sm E a md** (il kit passa a `-01`
solo da 1200), `content-abstract-01` a lg.

> **Il nome del file dice il breakpoint, non la misura.** `content-abstract-sm-01` è nativamente
> **580×470**, come `-01`: a 768 il kit lo rende a 499,78×405 e a 1024 a 580×470. Le scatole del
> segnaposto in Figma coincidevano già col reso del kit alle quattro bande — mancava solo la
> vernice.

**I punti elenco dell'accordion erano «•» battuti nel testo.** Due TEXT alti 24 con il pallino
dentro la stringa, più un `gap` 8 e un `paddingBottom` 8 a fare il totale: 64, cioè il numero
giusto costruito con i pezzi sbagliati. Sostituiti con `List/Default family=check` a due voci —
disco giallo `#EEDC00` con `010a-check-m`, voce 32 (4+24+4) — e la scatola esce **64 a sm·md·lg
e 112 a xs**, il kit al pixel, con le voci a **32** e **56** (a xs vanno a capo).

Otto bande (landing + premium), **196 altezze a delta 0**, e il confronto affiancato a scala 1
mostra le due liste sovrapponibili.

## Il cancello visivo di `landing`, eseguito su richiesta dell'utente (19/08)

*«Mi raccomando fai verifica visiva accurata perché vedo delle cose su landing e altre che
non vanno bene».* Fatto: kit renderizzato a 1334 contro il frame Figma, **stessa dimensione
esatta (1334×6245)**, diff a blocchi 8×8 e affiancamento a scala 1.

**Diff a blocchi: 15,02 % → 6,99 %.** Le 196 altezze **non si sono mosse di un pixel** in
nessuno dei passi — cioè nessuno dei difetti sotto era visibile a un cancello numerico.

### 1. Tutte le card picture dipingevano l'asset sbagliato

Il kit dà `cards-picture-01.jpg` (fondo giallo, 743×195); Figma dipingeva un'altra foto
(rosa). Censite **tutte** le istanze di `Card/picture/default` sui 196 frame: **100 su 100
portavano lo stesso hash sbagliato** (`6e6bd066…`), su 4 pagine — `landing` 9, `premium` 9,
`scheda-default` 4, `myposte-index` 3, per banda.

La cascata degli asset ha risolto senza creare niente: **l'immagine giusta era già nella page
`Asset`**, scheda `cards-picture-01`, hash `2d03acd9…`. Verificata affiancandola al file del
kit prima di usarla. Corretti anche `myposte-index` (03 · 04 · 02, l'ordine del markup) e
`scheda-default` (01 ×4).

> **Il caso peggiore della regola del segnaposto, al plurale.** Il nodo si chiama
> «SEGNAPOSTO — Card Picture estesa 743×195 · focus centro-alto 274×185 @ X204 Y0» e la
> misura *è* quella giusta: la scatola, il nome e la focus area dichiarata coincidono con
> `ASSET-GRAFICI.md` (p.39-40). A essere sbagliata era solo la vernice — e una vernice vera,
> di un altro asset, passa ogni censimento sui legami.

> **La geometria era già giusta e non andava toccata.** Il kit rende l'`<img>` a dimensione
> naturale (743) **centrato** nel `.picture-wrap` che ritaglia — verificato a quattro bande e
> tre larghezze di colonna: img.center == wrap.center al centesimo. In Figma il nodo è
> 743×195 con `scaleMode: CROP` e `imageTransform` identità dentro un wrap che ritaglia: lo
> stesso meccanismo. Bastava cambiare `imageHash`.

⚠ **`myposte-index` ha 3 card dove il kit ne ha 4**: è un carosello `slick-h-scroll-items`
con quattro `col-sm-4`, di cui tre visibili. Modellare le sole slide visibili è una scelta
legittima, ma va detta — e la quarta (`cards-picture-01`) in Figma non c'è.

### 2. Il form: due pattern di campo, e una mia mis-correzione

Nel kit il blocco 7 di `landing` usa `forms-example-00.html`, cioè `.form-group` **semplice**:
`label.control-label` 14/24 **sopra** la riga e a filo colonna (`padding-left: 0`), margine 4,
input 40 con `padding-left: 8`, nota 12/18, `padding-bottom: 24`.

Figma rendeva l'etichetta **33px più in basso e 8 rientrata** — cioè *dentro* l'input.
Misurato col campionamento delle colonne di inchiostro, non a occhio: kit y 3710-3720 colonna
**220**, Figma y 3743-3754 colonna **228** (il ritaglio ridotto mi aveva fatto stimare 8px di
scarto orizzontale e basta, e il difetto vero era verticale).

Causa: la property si chiama `label` ma su `content=none` è cablata sul nodo **`input-text`**,
mentre `label-text` è spento. In tre varianti su quattro il nodo dentro l'input è perfino
**chiamato `label`**.

> ⚠ **E qui ho sbagliato, con la firma classica.** Ho letto l'incoerenza fra fratelli — 4
> varianti con la label spenta contro 11 con la label accesa — e l'ho «corretta» accendendola
> ovunque. Il controllo su un **secondo consumatore** l'ha smentita in un colpo: `form-01` usa
> `.form-group.form-group-abs`, cioè la **label flottante**, che a riposo sta *dentro* il
> campo — e la mia correzione la portava fuori su 68 istanze di cinque schermate chiuse.
> `content=none` **modella `.form-group-abs`**, ed era giusto. Ripristinato.
>
> *L'incoerenza fra fratelli è un ottimo rilevatore e un pessimo giudice* — già scritto per
> `button/text` il 14/08, ripagato qui. Il discriminante non è quante varianti si comportano
> in un modo: è **quanti pattern ha il kit**. Il kit ne ha due, e distano molto più di un
> pixel.

**La forma giusta non chiedeva varianti nuove**: `content=placeholder` accende la label sopra
e cabla l'input su `placeholder` — con `placeholder` **vuoto** dà esattamente
`.form-group` vuoto. Applicato ai 3 campi × 4 bande × 2 pagine = **24 istanze**, altezze
invariate (`label-container` è `FIXED 28`, quindi accendere o spegnere la label non muove
niente).

Resta corretta l'unica incoerenza vera: `state=default, feedback=valid, content=placeholder`
aveva la label spenta dove tutte e tre le sorelle `content=placeholder` l'hanno accesa.

### 3. Aperte, misurate

1. **L'hero è 3-4px più in alto in Figma**: inchiostro del titolo bianco a `117..298` contro
   `120..302` del kit. Il main è condiviso da **cinque pagine** (`home`, `banner`, `landing`,
   `premium`, `milano-cortina`), quindi va misurato lì.
2. **Le icone delle card «Domande frequenti»** restano il segnaposto grigio dichiarato
   (`ico-generic-document`, `SEGNALAZIONE-LIBRARY.md` §8): nel kit sono blu col badge giallo.
   È la voce che tiene alto il residuo di blocchi, e non è un difetto del file.

## Chiusa a Σ 0 (20/08) — il residuo di xs era il margine della `.slick-list`

`11528,98 · 7520 · 6341 · 6245` contro `11528,94 · 7520 · 6341 · 6245`: **delta +0 alle
quattro bande**. `premium` idem, senza un intervento suo. Cancello: **196 bande su 200 ferme**.

Il residuo che questo diario dichiarava — «`campaign-alfa-00` e `-02` a xs, `+4,01` ciascuno:
la card di Figma è modellata sull'altezza del **carosello** (501,97), che nel kit è solo di
`-01`» — aveva **il locus giusto e nessun nodo attribuito**. Il nodo è il `paddingBottom: 4`
del `panel` sulle due varianti `xs` di `banner-campaign`.

Misura kit (`sonda_dom.mjs --pagina=landing`, `.campaign-alfa` e `.campaign-alfa .slick-list`
alle quattro bande):

| | xs 414 | sm 768 | md 1024 | lg 1334 |
|---|---|---|---|---|
| `campaign-alfa` senza `campaign-scroll` (`-00`, `-02`) | **497,98** | 362 | 362 | 362 |
| `campaign-alfa` con `campaign-scroll` (`-01`) | **501,97** | 362 | 362 | 362 |
| `.slick-list` (solo col carosello) | 495,97 + `mb 4` | 366 + `mb 4` | idem | idem |

`501,97 = 495,97 + 4 + 2` (il bordo 1px per lato, `strokesIncludedInLayout`). Da sm il
`max-height: 362px` di `.campaign-alfa.campaign-scroll` (`core.css:6801`) taglia i 366+4 a
362 e **le due forme coincidono**: per questo il difetto viveva a una banda sola.

Correzione sulla main, non sulla pagina: `panel.paddingBottom` 4 → **0**,
`panel.itemSpacing` 8 → **0**, e un nodo di **4px** in coda al pannello con
`componentPropertyReferences.visible = 'has carousel'`. Il nome del nodo porta la regola CSS e
i due numeri, perché un 4 senza spiegazione si legge come errore.

## Richiusura del 26/08 — due difetti, e tutti e due invisibili a chi guarda un totale

Rimisurata dal file vivo, `landing` era a **Σ 148** (−66 / −42 / −22 / −18) e `premium` a
**Σ 152**. Dopo la correzione della card picture (v. `schermata-scheda-default.md`) restavano
**+24 / +8 / +8 / +8** su entrambe, e la scomposizione nei dieci blocchi ha diviso quel numero
in due cause indipendenti: **+8 al blocco 2** a tutte e quattro le bande e **+16 al blocco 8**
a xs sola. Otto blocchi su dieci a delta zero.

**Il blocco 2, e la card che non porta l'utility.** Le tre `Card/reactive/icon` hanno lo stesso
footer in Figma — `pT8/pB16` a xs, `pT8/pB8` da sm — ma il kit gliene da' due diversi: la prima
e la terza hanno `.btn-container ... mt-2` e misurano **60 · 52**, la **centrale non ce l'ha** e
misura **52 · 44** (8 del `margin-top` del `.btn` + 36 + 8 del `.btn-container` che solo a xs
porta il `margin-bottom`, `core.css:12744`). Corretto il `paddingBottom` sulla sola card
centrale, 8 istanze — 2 pagine × 4 bande.

> **Lo stesso valore e' giusto su una pagina e sbagliato su quella accanto, e il censimento da
> solo non lo dice.** Le 24 istanze di `reactive/*` sui 200 frame hanno tutte identico
> `pT8/pB16` a xs: una passata «uniformiamo» le avrebbe lasciate come sono, e una passata
> «correggiamo» avrebbe rotto le **sette** di `scheda-default`, che quel valore ce l'hanno
> giusto perche' li' tutte e sette portano `mt-2`. Il discriminante non e' il componente ne' il
> valore: e' **l'utility che il consumatore scrive nel markup**, e si legge solo dal kit.

**Il blocco 8, e l'ultima riga che tiene il proprio margine.** La pista delle nove card picture
e' un frame verticale di tre sotto-righe, ognuna col `margin-bottom` della card come
`paddingBottom`. A **sm, md e lg** l'ultima sotto-riga ha `paddingBottom: 0` — che e' il
`.row-fix` del kit, il margine negativo che mangia il margine dell'ultima riga. A **xs** no: 16
in piu'. *L'incoerenza fra bande della stessa pagina e' un rilevatore che non chiede il kit*, ed
e' la terza volta che chiude un residuo in questo file.

Esito: `landing` **11528,98 · 7520 · 6341 · 6245** e `premium` **11804,98 · 7786 · 6761 · 6659**,
il kit al pixel alle quattro bande (0,04 di float a xs). **Σ 0** su entrambe.

---

## Il cancello visivo eseguito (03/09) — sei correzioni, zero pixel

`landing` **25,75 / 20,32 / 17,10 / 14,74 % → 7,96 / 6,46 / 5,96 / 4,58 %** e `premium`
**→ 7,91 / 6,46 / 6,05 / 5,04 %**, con le **quattro parti del gate identiche alla cifra al
baseline** (167 650,6424 · 130 525,0096 · 129 174,3335 · 128 995,4197 = **556 345,4052**)
dopo ognuna delle sei correzioni. Le due schermate escono da `SENZA_GATE`: erano chiuse sui
numeri col gate **ereditato**, e *ereditare un gate non è eseguirlo*.

### I due margini del kit, ripiegati dentro la prima voce dell'accordion

Il blocco `pills-light-accordion-more` era **8px più in alto da y 10300 in giù** con
l'altezza di pagina esatta. Il kit dà `h2 { margin-bottom: 8 }` e
`.panel-group { margin-bottom: 20 }` (Bootstrap); Figma li aveva ripiegati **dentro il primo
pannello**, con una distribuzione diversa a ogni banda:

| banda | gap del Content | padB del Content | padB dello slot voce | padB di box-editable-area |
|---|---:|---:|---:|---:|
| kit (tutte) | 8 | 20 | 24 | 0 |
| Figma xs | 0 | 0 | 32 | 20 |
| Figma sm | 0 | 0 | 40 | 12 |
| Figma md · lg | 0 | 0 | 48 | 4 |

La somma è **52 in tutti e cinque i casi** — per questo nessuna misura di altezza poteva
vederlo, e per questo la distribuzione che varia per banda è la firma di chi ha aggiustato a
occhio.

> **Il modello giusto era già nel file, su quattro consumatori su sei, e il suo NOME lo
> dichiara.** `serv-online-pagamenti` e `serv-online-spedizioni` portano un nodo che si chiama
> `main-pills-wrap (gap 8 = h2 mb · pb 20 = panel-group mb)`, `scheda-default` la stessa cosa
> sullo SLOT. *Il precedente c'era e nessuno l'aveva esteso* — e trovarlo è costato un
> censimento di una chiamata sui sette consumatori del set `accordion` (10712:139), non una
> decisione di modello.

Dopo: accordion **832 · 616 · 616 · 568** e h2 **36 · 36 · 36 · 42**, il kit alla cifra —
cioè ogni pezzo, non solo il totale.

### Gli altri cinque, tutti a totale giusto e distribuzione sbagliata

- **`mt-2` sul `.btn-container` delle card reactive.** Il kit lo dà alle card **1 e 3** e non
  alla 2 (`cards-reactive-03/07/08` contro `-05`): `paddingTop` **16** = `.btn margin-top 8` +
  `mt-2`, e `paddingBottom` = `component/button/group/margin` (8 a xs, 0 da sm). Figma aveva
  8/16 a xs e 8/8 da sm — stessa altezza, bottone 8px più in alto. ⚠ Il discriminante fra le
  tre card non è la posizione ma **l'altezza del contenitore** (60/52 a xs, 52/44 da sm): la
  card senza `mt-2` è la più bassa, e l'ordine per `y` non serve perché da sm due card stanno
  sulla stessa linea.
- **`ul.list-check` ha `margin: -4 0 4 0`** a tutte e quattro le bande (misurato). In Figma i
  −4 e i +4 mancavano tutti e due e si annullavano: la lista stava 4px più in basso. Il
  portatore è il `paddingBottom` del `Heading 3` (**8 → 4**, cioè `h3 mb 8 − 4`) e quello dello
  slot `Corpo` (**0 → 4**). ⚠ Nel `box-editable-area` dell'accordion la stessa classe ha invece
  `margin: 8 0 8 0` — **due regole diverse per la stessa classe**, e Figma le modellava già
  bene lì.
- **Il `btn-container-left` del form era `CENTER`, e il nome del nodo diceva `-left`.** Il kit
  dà `btn-container btn-container-left my-2 clearfix` con i bottoni al bordo sinistro del
  contenuto (x 29 · 49 · 67 · 219, uguale in Figma). *Il nome del nodo dichiarava l'ancora e il
  nodo non la seguiva* — seconda volta in una settimana, e nessun censimento sui valori la
  vede, perché il nodo è internamente coerente.
- **La `h2` di `main-pills-lead` non era centrata a xs** (`core.css:13375`). Censite tutte le
  intestazioni di landing/premium a 414 e joinate con Figma: **una divergenza su ventotto**, e
  le altre ventisette già giuste — compresi i tre `h2` che il kit lascia a sinistra perché
  stanno in `.campaign-alfa` e non in una `.main-pills`.

### E due difetti di sola LARGHEZZA, che nessuna delle tre misure può vedere

> **`get_screenshot` di `premium — xs` è tornato largo 755 su un frame da 414.** Il render
> bounds di un frame include ciò che sborda: è un rilevatore gratuito che il ciclo non usava.
> Censito su tutti i 200 frame: **19 sbordano, tutti a xs, tutti di 341 px esatti** — un evento
> unico, non un accumulo.

Il colpevole è il **`footer-accordion` `FIXED 743`** dentro un `col-md-10` che è `FILL`. E sta
sulla **main** del `footer`, dove la tela di autorazione della variante xs è larga **767**:
lì colonna e accordion valgono 743 tutti e due e la coincidenza rende il difetto invisibile;
sull'istanza da 414 la colonna scende a 390 (giusto) e l'accordion resta 743. Il kit dà al
`.panel-group` del footer **390 a 414 e 720 a 768**, cioè la larghezza della colonna: `FILL`.
Corretto su 2 nodi (le varianti `pubblica` xs e sm), **sbordi 19 → 0**.

> **La main di un COMPONENT_SET a xs può essere larga 743 — il tetto della banda: i suoi numeri
> sono autorazione, non un contratto.** È la stessa nota già scritta per la misura dell'hero,
> qui in forma di difetto: un `FIXED` che coincide col valore della propria tela non è un
> valore, è una coincidenza che aspetta la prima istanza più stretta.

Il secondo: **sei `Heading 2` di `campaign-slide` congelati a 44** su `premium` (la main è
`HUG` su tutte e otto le varianti). A lg due di quei blocchi sono `display-pop`, il titolo è
**42** e non 36, quindi `42 + 8 = 50` non ci stava in 44: **il titolo era tagliato di 6px**, e
tutto il testo sotto saliva di altrettanto. Sciolti a `HUG` — e la pagina **non si muove**,
perché il `.campaign-text-wrap` è `max-height: 362` nel kit e `FIXED 360` in Figma. Trovati e
sciolti anche gli altri **cinque** (su `cerca`, `scheda-default`, `serv-online-pagamenti`),
inerti oggi perché il titolo lì è 36: *un `FIXED` che coincide col valore del kit è un difetto
che aspetta il ricalcolo*.

### Che cosa resta acceso, e perché non è un difetto

Le regioni in testa al diff finale, classificate una per una con `scostamento.py` a raggio 8-14:
il **grigio deliberato** di «Crescere sostenibili» (decisione dell'utente del 26/08), la
**fotografia dell'hero** (`dx=dy=0`, diff 4,84) e il testo, dove le colonne d'inchiostro
coincidono entro 1 px e il minimo cade a `dy=0` o `dy=+1` — cioè l'antialiasing **sub-pixel**
del kit contro quello in **scala di grigi** dell'export di Figma, già dichiarato.

> ⚠ **Un minimo sul bordo del raggio di ricerca non è un minimo.** Le prime corse di
> `scostamento.py` col raggio di default (4) davano `dy=±4` con diff ancora alto; a raggio 14
> il minimo vero è `dy=−8` con diff 5,12 contro 16,52 al vicino. Il controllo costa un
> parametro, e senza si archivia un difetto come antialiasing.
