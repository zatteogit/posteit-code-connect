# Il drawer Assistenza aperto — misure e costruzione (28/08)

Richiesta dell'utente: *«ricostruisci il drawer assistenza aperto su pagine di esempio»*.

Il drawer è uno **stato nascosto**: `includes-da/navigation/right-side-offcanvas.html` è incluso
da **53 pagine** e nasce sempre `side-offcanvas-close` (translate ±548 + `visibility: hidden`),
quindi nessuna misura statica lo vede. Tutte le misure qui sotto vengono dal DOM col drawer
aperto:

```
node tools/gate/sonda_dom.mjs --pagina=cerca --larghezze=414,768,1024,1334 \
  --js="document.querySelectorAll('.side-offcanvas').forEach(e=>e.classList.remove('side-offcanvas-close'))" \
  --sel='...'
```

## 1. Il guscio

| | xs (414) | sm · md · lg |
|---|---|---|
| box | **414 × 100vh** (`100vw` di larghezza) | **548 × 100vh** |
| padding | **60 / 0 / 24 / 24** | **84 / 24 / 24 / 48** |
| fondo | bianco | bianco |
| posizione | `fixed`, `top 0`, `right 0`, `z-index 1041`, `overflow hidden` | idem |
| bottone chiudi | 24×27 a `x = W−44`, `y 20` | 24×27 a `x = W−46`, `y 36` |
| `.side-offcanvas-content-wrap` | **342** | **428** |

Il velo dietro è `#overlay` (`#1A1C1E` al 50 %), già modellato dal set `scrim tipo=offcanvas`.

## 2. Il contenuto

`h2.title-large` **«Assistenza»** — 28/42, peso 700, `letter-spacing 0,19`, `margin-bottom`
**24 a xs / 32 da sm** — poi cinque `.side-offcanvas-obj` distanti **24 a xs / 32 da sm**:

| # | classe | contenuto | altezza xs | altezza sm+ |
|---|---|---|---:|---:|
| 1 | `main-pills main-pills-basic` | `h3` «Scopri di più» + **accordion** (`panel-group-accordion`, primo pannello aperto), voci «Lorem ipsum voce 01…03» | **314** | **266** |
| 2 | `main-pills main-pills-basic` | `h3` «Scopri di più» + `list-arrow list-arrow-large fw-semibold` ×3 («Domande frequenti», «Video tutorial», «Recupero credenziali») | **134** | **134** |
| 3 | `panel-cards-basic panel-cards-wizard` | «Chiedi aiuto all'assistente digitale» → «Chatta ora» · `ico-cloud-chatbot` | **182** | **150** |
| 4 | idem | «Ti chiamiamo noi» → «Richiedi contatto» · `ico-cloud-consulente` | **182** | **150** |
| 5 | idem | «Chiamaci al numero verde» → «Chiama» · `ico-cloud-online` | **230** | **174** |

Somma verificata: xs `42+24+314+24+134+24+182+24+182+24+230 = 1204` (+24 di coda = **1228**, il
`side-offcanvas-content-wrap` misurato); sm `42+32+266+32+134+32+150+32+150+32+174 = 1076`
(+32 = **1108** ✓).

`.panel-cards-basic` azzera il padding del `.panel-wrap` (`core.css:9048`), quindi le tre card
del drawer hanno **padding 0** — la variante `default` con 16/24 modella l'altra forma, quella
della demo `cards-wizard-01.html`.

L'illustrazione delle card wizard è **128,47 × 90,86 a xs** e **126,64 × 89,56 da sm**: quasi
costante. ⚠ In Figma `wizard/default` la dà **159 (xs) → 121 (sm)**, cioè un'illustrazione che
*rimpicciolisce* di 38px dove il kit la tiene ferma. È un difetto di modello, non un asse.

## 3. Gli asset: la cascata si chiude al PRIMO gradino

Le tre illustrazioni sono in library, e il nome della variante coincide col testo della card:

| card | file del kit | variante di library |
|---|---|---|
| «Chiedi aiuto all'assistente digitale» | `ico-cloud-chatbot.png` | `Variant=AssistenzaChiediAssistenteDigitaleChatBot` |
| «Ti chiamiamo noi» | `ico-cloud-consulente.png` | `Variant=AssistenzaTiChiamiamoNoi` |
| «Chiamaci al numero verde» | `ico-cloud-online.png` | `Variant=AssistenzaChiamaci` |

Vanno usate come **istanze di main remoti**, non copiate nella page `Asset`.

## 4. Che cosa c'era già in Figma

`offcanvas/default` (**11315:81023**, page Navigation) — guscio 548 con `header = default |
profilo | sites | bacheca` e due `side-offcanvas-obj` vuoti come punti di composizione. La
descrizione riportava già le misure dal DOM. **Zero istanze in tutto il file**: era un
componente di catalogo mai composto.

Difetti trovati e corretti (28/08):

- **nessuna banda xs.** Aggiunte cinque variabili per modo invece di una variante (§6 del piano:
  se cambia solo un valore, il carrier è la variabile):
  `component/offcanvas/{width, padding-top, padding-right, padding-left, obj-gap}` =
  414·548 / 60·84 / 0·24 / 24·48 / 24·32.
- **`paddingBottom` 90** dove il kit dà **24**. Corretto (costante a tutte le bande).

Restano da fare: il contenuto (cinque `obj`), la correzione dell'illustrazione di
`wizard/default`, e l'istanziazione su una schermata di esempio.

## 5. La X, gli slot e le immagini degli altri offcanvas (28/08)

Rilievo dell'utente: *«dai un occhiata anche agli altri offcanvas… mettiamoci le immagini. Mi
pare che ci sia la x di chiusura da sistemare»*, e poi *«forse andrebbero messi degli slot per
i contenuti»*. Tutte e tre eseguite; **cancello identico alla cifra** su tutte e quattro le
parti (167 922,6424 · 130 124,0096 · 129 016,3335 · 128 567,4197 = 555 630,4052).

### La X: un portatore per modo, perché `x`/`y` non si legano a una variabile

Il kit mette la X a `top 20 / right 20` a xs e `top 36 / right 22` da sm — misurato dal DOM su
tutti e quattro i drawer. In Figma la posizione di un nodo `ABSOLUTE` non è legabile: il
carrier è un **`close-wrap`** largo quanto il guscio, `ABSOLUTE` con vincolo `STRETCH/MIN`, che
porta il distacco come **padding legato** (`component/offcanvas/close-top` 20·36·36·36 e
`close-right` 20·22·22·22) e allinea il figlio a destra. È la conversione già usata per le
posizioni di `hero/intro`.

Verifica su `bacheca`, che è l'unico con un disco `icon-round-white` da **32** invece della X
nuda da 24: kit `x 362 · y 20` a 414 e `x rel 494 · y 36` a 768; Figma dà 362/20, e a sm
`548 − 22 − 32 = 494`. **La stessa coppia di token serve un figlio di 24 e uno di 32**, perché
il wrap allinea a destra invece di posare una coordinata.

### Gli slot

`Contenuto` su `default`, `profilo`, `bacheca`; `Pannello 0` e `Pannello 1` su `sites` (che ha
due `offcanvas-panel`, il secondo chiuso). ⚠ Debito noto e accettato: `createSlot()` genera un
**id di property nuovo a ogni chiamata**, quindi il set dichiara `Contenuto` tre volte e
`Pannello N` una per pannello. Costo a runtime nessuno (un'istanza risolve una variante sola).

### Le immagini: una sola delle due va in Figma

| offcanvas | asset del kit | esito |
|---|---|---|
| `bacheca` | `ico-generic-document` ×2, **48×48**, misurate a 414 e 768 | da comporre col tile (v. sotto) |
| `drilldown` | `ico-device` | ⛔ **non va**: il blocco che la contiene è dentro un commento HTML |

> **La regola dell'ancora vale sui commenti HTML — terza volta, dopo `home` e
> `scheda-default`.** Il markup di `drilldown-menu.html` ha la card «Area personale» con
> l'illustrazione, e il DOM non la rende: `#layer-01` dichiara **5 `drilldown-section-obj` e ne
> rende 4**, `.drilldown-menu img` risponde **zero a tutte e quattro le bande**. La causa non è
> CSS né JS — il blocco è aperto da `<!--` e chiuso più sotto. Ci avevo speso sei sonde
> cercando una media query o un handler, perché il file assemblato la contiene e **i due
> controlli positivi passavano** (`.panel-cards-basic` dentro il drawer risponde 1, `img` sulla
> pagina risponde 8): il selettore funzionava, l'elemento non c'era.

Le due `ico-generic-document` di `bacheca` restano da posare: vivono dentro un `.panel-tile`
con `tile-row`/`tile-wrap` che in Figma non è ancora composto (la variante ha due
`side-offcanvas-obj` vuoti come punti di composizione). La misura è pronta: `.side-offcanvas-
content-wrap` **342 (xs) / 428 (sm+)**, contenuto **609 / 599**, immagini **48×48**.

## 6. `wizard/default`: la colonna immagine è proporzionale, e Figma non sa esprimere una proporzione

Chiuso il difetto lasciato aperto al §2 («159 a xs → 121 da sm, dove il kit tiene ~128»). Era
più largo di così, e la diagnosi vera l'ha data la misura su **due consumatori × tre bande**:

```
drawer (basic)  card 342 → riga 366 → box 152,50 → img 128,47   |   428 → 452 → 150,67 → 126,64
demo  (default) card 390 → riga 382 → box 158,33 → img 134,31   |   472 → 448 → 148,66 → 124,63
                card 558 → riga 534 → box 177,33 → img 153,30
```

La colonna è `col-xs-5 col-sm-4`, cioè **box = riga × 5/12 (xs) o × 4/12 (sm+)**, contenuto =
box − 24 di gutter, e `riga = card − 2×padding del wrap + 24` (i margini negativi della `.row`).
Non è un valore per banda: è una **frazione della card**, e la card cambia col consumatore.

> **Figma divide lo spazio libero fra i figli `FILL` in parti UGUALI, quindi la proporzione non
> è esprimibile.** Il carrier che resta è una larghezza fissa per variante e per modo,
> calibrata sulla card modellata — con la **formula scritta nella descrizione del set**, perché
> un 128,5 senza la regola che lo genera è un numero arbitrario che il prossimo resize rende
> falso in silenzio. `basic` è calibrato sul drawer (128,5 · 126,67), che è il suo unico
> consumatore; `default` sulla card modellata a 416 (146 · 106,67).

> ⚠ **`primaryAxisAlignItems: 'SPACE_BETWEEN'` rende INERTE l'`itemSpacing`, e con un figlio
> `FILL` si mangia il gutter senza dire niente.** La riga aveva già `itemSpacing 24` — il mio
> log ha stampato `gap 24→24`, che si legge come «era già giusto» — e a 342 il contenuto usciva
> **213,5 invece di 189,5**, cioè esattamente 24 di troppo. Portata a `MIN`, la prova
> controllata dà `img 128,5 · content 189,5`, il kit alla cifra. *Un valore impostato e inerte
> è peggio di un valore mancante: il censimento lo conferma.*

E il modello di partenza era incoerente con sé stesso: `content 234 + image 159 = 393` dentro
una riga da **382**, cioè sbordava di 11 — un difetto che nessuna altezza poteva vedere perché
la riga hugga in verticale.

⚠ **L'altezza dell'immagine la detta il RAPPORTO DELL'ASSET, non il breakpoint**: nel drawer le
tre card danno **90,86 / 77,09 / 77,09** a xs con la stessa larghezza, perché `ico-cloud-chatbot`
ha rapporto 1,414 e gli altri due 1,667. Il segnaposto tiene 1,667; sostituendo l'illustrazione
va rifatta l'altezza.

## 7. La sezione «Drawer (stati nascosti)» (28/08)

Richiesta dell'utente: *«crea una section apposta in pagine di esempio per tutti i drawer»*.
Sezione **a x 60488** (gutter 200 dall'ultima, che è `STATO`), 3926 × 4760, con la convenzione
delle altre — `SECTION > Container VERTICAL gap 200 @80,80 > gruppo HORIZONTAL gap 120 > quattro
bande`. Quattro gruppi: `assistenza` (53 pagine) · `bacheca` (8) · `profilo` (14) · `sites` (31).

Ogni banda è **il viewport** (414 · 768 · 1024 · 1200 × 1000) col pin `Responsive`, il fondo su
`color/display/surface/page`, un'istanza di `scrim tipo=offcanvas` a coprirlo e il drawer
ancorato a destra — **a sinistra `sites`, che nel kit è `left-side-offcanvas`**. Il frame è alto
quanto il viewport perché `.side-offcanvas` è `height: 100vh` con `overflow: hidden` e a
scorrere è `.side-offcanvas-content` (`overflow-y: auto`): a xs il contenuto chiede 1228 in 916,
quindi il ritaglio è quello del kit, non una scelta di comodo.

> **I frame NON si chiamano `<slug> — <banda>`, e la ragione non è estetica: un drawer è uno
> STATO, non una pagina del kit.** Il cancello delle 200 altezze misura pagine contro il kit e
> la sua base è condivisa con la sessione che porta avanti il ciclo per schermata; farci entrare
> quattro schermate senza una controparte nel kit renderebbe `Σ` privo di senso e
> `monta_altezze.py` cercherebbe uno slug che in `pagine.tsv` non c'è. Col separatore `·` il
> conteggio resta **200** e la base non si muove — verificato: `frameTotali: 200`, parte 0
> identica alla cifra.

### Il contenuto era 48 troppo largo, su tutti e quattro

Il difetto è emerso solo istanziando: Figma dava **390 / 476** dove il kit dà **342 / 428**.
Nel kit l'inset viene da due regole diverse che si sommano — `.side-offcanvas-content` ha
`padding-right: 24` e `.side-offcanvas-content-wrap` `margin: 0 24`, col margine sinistro
annullato dal `margin-left: -24` del content — quindi il wrap è inset **48 a destra e 0 a
sinistra** rispetto al padding box, **costante alle quattro bande** (verificato su tutti e
quattro i drawer: assistenza, bacheca e sites su `cerca`, profilo su `myposte-index`).

Corretto con `paddingRight: 48` sul nodo che avvolge lo slot; su `profilo`, che aveva un
`side-offcanvas-body` con padding `0/24/0/48` — cioè il padding della radice **ripetuto** —
portandolo a `0/24/0/24`. Dopo: **342 · 428 · 428 · 428 su tutti e sedici i frame.**

> ⚠ **Un nodo può dichiarare `layoutAlign: STRETCH` ed essere più largo del genitore, e non è
> geometria stantia.** Il secondo pannello di `sites` era 476 dentro un contenitore da 390:
> `layoutSizingHorizontal = 'FILL'` **non attecchiva** (niente errore, il campo tornava
> `FIXED`), non c'erano morsetti né legami, e la perturbazione dell'`itemSpacing` sul genitore
> non lo scioglieva. L'ha sbloccato un **`resize()` diretto** — legittimo perché è un FRAME
> dentro un COMPONENT, non dentro un'istanza. Dopo il resize il box è coerente; `FILL` continua
> a non prendere, quindi resta `FIXED 390` con la ragione scritta. *Quando `layoutAlign` e
> `layoutSizingHorizontal` si contraddicono sullo stesso nodo, il nodo è incoerente e va
> riscritto, non ricalcolato.*

## 8. Il drawer Assistenza composto, al kit alla cifra (28/08)

`.building-blocks/offcanvas/assistenza-content` (**17323:1630**, page Navigation), **fluido, senza
assi**, nello SLOT `Contenuto` delle quattro bande. Esito, voce per voce:

| | larghezza | totale | titolo · pill · pill · card · card · card |
|---|---:|---:|---|
| xs | 342 | **1228** | 42 · 314 · 134 · 182 · 182 · 230 |
| sm · md · lg | 428 | **1108** | 42 · 266 · 134 · 150 · 150 · 174 |

Identico al kit su tutte e quattro. Cancello: **200/200 frame, quattro parti identiche alla cifra**.

> **Un componente fluido con un asse in meno vale un asse in più.** Il contenuto non ha varianti:
> prende 342 o 428 dallo slot, e il gap (24/32) da `component/offcanvas/obj-gap`. L'unico pezzo
> che risponde davvero alla banda sono le tre card, che si portano a `breakpoint=sm` come
> override d'istanza. Le due pillole restano a `tone=basic, breakpoint=xs` ovunque, perché per
> quel tono l'asse è **inerte** — `.main-pills-basic` azzera il padding a tutte le bande e tiene
> il raggio 8 — e cambiarlo **svuoterebbe lo slot**, dato che `main-pills` ha una property SLOT
> per variante. *Quando un asse è inerte e cambiarlo costa il contenuto, non si cambia: si
> scrive perché.*

> **Ottava occorrenza della property che esiste, è impostata giusta e non pilota niente.**
> `wizard/default` dichiarava `heading`, `p` e `has-CTAs` e **nessun nodo le referenziava**:
> `componentProperties` sull'istanza mostrava i valori giusti e la card rendeva «Card wizard» e
> «Lorem ipsum». Si vede solo confrontando le property dichiarate coi
> `componentPropertyReferences` dei nodi, mai dal valore. Cablati 12 riferimenti (3 × 4
> varianti) con la guardia sul numero atteso.

> **Il punto di andata a capo è la verifica che nessun numero può sostituire.** Cablate le
> property, i tre paragrafi sono usciti su **4 · 4 · 6 righe a xs e 3 · 3 · 4 da sm**, cioè
> esattamente il kit, senza che avessi scritto una sola altezza. Restavano −16 per card, e
> l'aritmetica li nominava: il `margin-top: 8` del `.btn` (`core.css:9118`) e il
> `margin-bottom: 8` che `.btn-container` ha **solo a xs** (`:12744`) — il primo come
> `paddingTop` del `link`, il secondo legato a `component/button/group/margin`, che porta già
> 8/0/0/0. Dopo: **182 · 182 · 230**, il kit alla cifra.

**Fatti del kit da non ri-derivare** (`.side-offcanvas-obj`, dal DOM col drawer aperto):
la pillola accordion è `h3` **30** + gap **8** + gruppo **276/228**; il pannello **aperto** è
`heading 40 + collapse 144/96` con `.panel-body` a `padding 8/0/16/0`, il **chiuso** 45
(`p1,008/0/2/0`); la pillola lista è `h3 30 + 8 + ul 96` con voci da 32; le card wizard hanno
`.cards-content` = `p` (96/144 a xs, 72/96 da sm) + **8** + `.btn-container` **32** (= `.btn` 24
+ `margin-top` 8).

> ⚠ **Il pannello aperto porta il bordo inferiore come STROKE, non come padding.** Avevo messo
> `paddingBottom: 1` per arrivare ai 186 del kit e ne sono usciti **187**: il main ha già uno
> stroke incluso nel layout, quindi `1 + 40 + 144 + stroke = 186`. *Prima di aggiungere un
> pixel di padding per un bordo, guarda se il bordo c'è già.*

> ⚠ **Il `Content` dell'accordion ha `paddingBottom 32` calibrato su un altro consumatore**
> (`scheda-default`, dove il `.panel-body` ha un `<p>` col margine di coda). Qui il kit dà 16, e
> la correzione è un **override d'istanza**: il main ha 198 consumatori e la differenza è del
> contenuto, non della famiglia.

### Lo shell dietro il drawer, con l'header giusto

Rilievo dell'utente: *«mi aspettavo di vederle inserite nello shell della pagina»* e poi *«nello
shell mettiamo l'header corretto»*. Ogni banda ha ora un'istanza di `layout/page-shell` sotto lo
scrim, con l'header della **maggioranza delle pagine ospiti**, censita sul markup:

| drawer | pagine | navbar più frequente | header Figma | reso |
|---|---:|---|---|---:|
| assistenza | 54 | `navbar-content-default` 35 | `area=public, logged-user=no`, top-bar **on** | 96 / 108 |
| sites | 31 | `navbar-content-default` 29 | idem | 96 / 108 |
| profilo | 14 | `navbar-content-default-logged` 6 | `area=my, logged-user=yes`, top-bar **off** | 52 / 64 |
| bacheca | 8 | `navbar-content-default-logged` 6 | idem | 52 / 64 |

96 = fedbar 44 + navbar 52; 108 = 44 + 64 — il kit.

> **La regola «il primo append deve stare da solo nella sua chiamata» vale DENTRO uno slot, non
> fra istanze diverse.** Sedici header sono entrati in sedici `page-shell` in **una** chiamata;
> ma appendere in uno slot e poi rileggerne i fratelli nella stessa call fallisce, perché
> l'append materializza lo slot e rigenera gli id. Due chiamate per banda: una che aggiunge, una
> che toglie l'ereditato.

### Le CTA: il bottone hugga, e la scatola era congelata a 142

Le tre etichette del kit — «Chatta ora» · «Richiedi contatto» · «Chiama» — non sono una property
di `wizard/default`: sono un TEXT annidato, e l'override sopravvive per nome. Scritte una per
chiamata (scrivere `characters` dentro un'istanza annidata rigenera gli id dei fratelli).

Il frame `link` era **`FIXED 142`** su tutte e quattro le varianti, dove nel kit `.btn-link`
hugga il proprio contenuto: le tre CTA rendevano la stessa larghezza. Portato a `HUG`:
**110 · 160 · 87** contro i **109,33 · 159,3 · 86,63** del kit — entro 0,7, cioè
l'arrotondamento della scatola di un TEXT che hugga, il pavimento già dichiarato per la
paginazione. **Zero altezze mosse**, perché il link è alto 24 comunque: è un difetto che nessun
cancello numerico poteva vedere, e si vede solo guardando tre bottoni della stessa larghezza
con tre etichette diverse.

## 9. `sites` chiuso, e lo shell completo (28/08)

`sites` era già giusto nelle voci e nell'ordine — «Privati · Premium · **Business** (button) · Chi
siamo · TG Poste» nel pannello 0, tre voci nel pannello 1 — e nelle altezze delle voci: `li` 40
con `margin: 2 0` che collassano, cioè **5×40 + 4×2 = 208** e **3×40 + 2×2 = 124**, il kit alla
cifra. Mancava la coda: `itemSpacing` e `paddingBottom` dei due slot legati a
`component/offcanvas/obj-gap`. Dopo: **342×298 | 342×214** a xs e **428×314 | 428×230** da sm.

> **Un nodo che accetta `HUG` e `FIXED` ma rifiuta `FILL`, con `layoutAlign` già `STRETCH`, è
> corrotto — non stantio.** Il pannello 1 aveva **tutti i campi identici** al pannello 0
> (align, grow, positioning, vincoli, nessun morsetto, stesso genitore) e restava 390 dentro un
> contenitore da 476. Falliti: `FILL` diretto, il round-trip di `layoutAlign`, il passaggio per
> `HUG`, la perturbazione dell'`itemSpacing` sul genitore, il `resize` (che prende, ma congela).
> L'ha chiuso **ricostruire il frame** e spostarci dentro lo SLOT — che sopravvive al cambio di
> genitore. *Quando due proprietà dello stesso nodo si contraddicono e nessuna leva le riconcilia,
> il nodo va rifatto, non convinto.*

### Lo shell: header a FILL, piede e segnaposto

Rilievi dell'utente: *«gli header dovrebbero essere in fill»*, *«mettiamo anche il footer nello
shell, nel main un placeholder»*, *«alziamo il viewport per far vedere tutto il contenuto»*.

- Gli header erano **767 a xs** — la larghezza al modo di default della collection — perché
  nati `HUG` dentro uno slot che non li vincolava. A `FILL` prendono 414 · 768 · 1024 · 1200.
- Piede: `footer area=pubblica` per assistenza e sites, `area=privata-…` per profilo e bacheca,
  con `breakpoint` xs · sm · md · **md a lg** (il set non ha la banda lg).
- Nel `Contenuto` un segnaposto dichiarato: la pagina dietro il drawer è un **fondale**, non è
  sotto misura, e il nome del nodo lo dice.
- Ogni banda è alta `max(1000, contenuto del drawer, contenuto dello shell)`: assistenza sale a
  **1312** a xs (= 60 + 1228 + 24, il kit) e 1216 da sm, così il drawer si vede per intero.

## 10. `bacheca` e `profilo` composti — tutti e quattro al kit alla cifra (28/08)

| drawer | xs | sm · md · lg |
|---|---:|---:|
| assistenza | 342 × **1228** | 428 × **1108** |
| bacheca | 342 × **609** | 428 × **599** |
| profilo | 342 × **541,20** | 428 × **573,20** (kit 541,19 / 573,19) |
| sites | 342 × **298** + 214 | 428 × **314** + 230 |

Cancello: **200/200 frame, quattro parti identiche alla cifra** (555 630,4052).

**Fatti del kit da non ri-derivare.**

- `bacheca`: riga titolo **118 a xs** (h2 42 + `mb-2` 8, poi `btn-container` 52 + `mb` 16, impilati) e
  **68 da sm** (affiancati, `col-sm-6` × 2, e l'`mb-sm-4` porta il margine dell'h2 a 24). In Figma
  è una riga `HORIZONTAL + WRAP` con `minWidth 190`: il riflusso esce da sé, senza un asse.
- Toolbar **50** = riga 34 + `mb` 16; i due `.btn-xs.btn-default.mb-0.pb-0` sono **34** (36 meno il
  `pb-0`) e larghi `etichetta + 32` — il `<span class="icon ms-1">` porta `margin: 0 4`, cioè **4 di
  gap e 4 di coda**. Con gap 4 e `paddingRight 4` escono 83 e 136 contro 82,61 e 135,69.
- Tile: `tile/default layout=fluid` porta già il padding per modo (8/16 a xs, 16/24 da sm). Colonna
  **190** = riga icona 56 + testo 68 + allegato 66; la colonna è **292** = 308 − 16 di
  `margin-right`, e l'addon è **`ABSOLUTE`** perché a xs il kit lo mette fuori flusso
  (`core.css:6719`). Il box-rack è **46** perché la voce `list-file` è alta 30, non 24.
- `profilo`: `obj1` 64 = `p` 24 + `btn-container` 40; box-summary **365,19 / 373,19**; `obj3` 40.
  Dentro il box: form-group **76** (span 24 + 4 + p 24 + `padding-bottom` 24), lista **225,19**
  (tre `li` da 58 con `margin-bottom` 17,6, l'ultimo no, + 16), CTA **48 a xs e 40 da sm**.

> **Il `paddingBottom` di un box può non essere il suo padding.** Dentro il box-summary c'è una
> `.row.row-fix` con `margin-bottom: -16`, che se lo mangia: il padding inferiore reso è
> `padding − 16`, cioè **0 a xs e 8 da sm**. Due token che vanno letti insieme
> (`component/offcanvas/summary/padding` e `…/padding-bottom`), con la ragione in descrizione —
> un 8 da solo si legge come un numero scelto.

> **Il terzo blocco del box è 48 a xs e 40 da sm, e non è contenuto: è il `margin-bottom` che
> `.btn-container` ha solo a xs** (`core.css:12744`). Legato a `component/button/group/margin`,
> che quella rampa la porta già — l'ho scoperto perché a sm il totale usciva **+8**, cioè
> esattamente il margine che a sm non c'è.

> **Il primo tile di `bacheca` è 1px più basso**, e la causa è un refuso del kit:
> `bordeer-sm-bottom-not`, scritta male, quindi vale solo `border-xs-bottom-not`. Reso 208/224
> contro 209/225 del secondo, riprodotto con `strokeBottomWeight = 0`.

## 11. I quattro drawer sono un componente solo (28/08)

Richiesta dell'utente: *«una volta costruiti, valuta se i drawer si possono unire come
componente, mettendo i giusti slot»*. La valutazione è un censimento, non un'opinione — ecco
tutto ciò che distingueva le quattro varianti:

| | assistenza | bacheca | profilo | sites |
|---|---|---|---|---|
| blocco fisso intro | – | – | **sì** | – |
| contenuto | slot | slot | slot | **due** pannelli |
| `back-side-panel` | – | – | – | **sì** (spento) |
| chiusura | icona 24 | **disco 32** | icona 24 | icona 24 |
| lato | destra | destra | destra | **sinistra** |

> **Ogni differenza è una PRESENZA o un CONTENUTO — nessuna è una domanda indipendente.** Per
> la regola di questo file (*domande indipendenti → assi variante; presenza → booleano; solo ciò
> che resta è variante*), `header` non era un asse: erano **quattro nomi per quattro
> composizioni**. E il lato non è nemmeno del componente — lo decide chi lo posa.

Esito: **4 varianti → 1 componente**, `offcanvas/default` (11315:454), con
`mostra-intro · mostra-pannello-1 · mostra-back · chiusura-icona · chiusura-disco` e due SLOT
(`Contenuto`, `Pannello 1`). Il contenuto del pannello 0 di sites è diventato
`.building-blocks/offcanvas/sites-panel-0`, come gli altri tre.

**Il debito degli slot si è chiuso da sé**: il set aveva **8 property di cui 5 slot** — tre
`Contenuto` e due `Pannello`, perché `createSlot()` conia un id nuovo a ogni chiamata e ogni
variante ne voleva uno. Il componente unico ne ha **7, di cui 2 slot**, ciascuno una volta sola.

**Due booleani per la X, e la ragione è del motore**: `chiusura-icona` (default `true`) e
`chiusura-disco` (default `false`) sono due perché **Figma non sa legare un nodo alla NEGAZIONE
di un booleano** — la stessa ragione per cui i due pannelli del drilldown stanno tutti e due
nell'albero.

**Cancello**: 16 istanze su 16 puntano al componente unico, i contenuti restano al kit alla
cifra (342×1228 / 428×1108 · 342×609 / 428×599 · 342×541,20 / 428×573,20 · 342×298 / 428×314) e
le **200 altezze sono identiche alla cifra** su tutte e quattro le parti.

> ⚠ **Le property stanno sul SET, non sulla variante**: `addComponentProperty` su una variante
> risponde *«Can only set component property definitions on a product component»*. Va estratto
> prima il componente. E `createSlot()` invece funziona dalla variante — l'id finisce sul set.

> **Estraendo una variante da un set, il componente eredita TUTTE le property del set**, comprese
> quelle che non usa: qui 8, di cui 6 orfane. Si tolgono confrontando le dichiarate coi
> `componentPropertyReferences` vivi — l'unico modo di vederle, perché dal valore non si
> distinguono.

> **Lo `swapComponent` ha conservato il contenuto autorato negli slot** di bacheca e profilo, pur
> cambiando l'id della property: Figma lo ritrova **per nome**, come per gli override. Solo
> `sites` è andato riautorato, perché il suo contenuto stava nel default del componente e non
> sull'istanza. *Prima di preventivare un rifacimento, prova lo swap su un caso.*
