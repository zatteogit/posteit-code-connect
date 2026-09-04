# `serv-online-pagamenti` — Σ 859,65 → 136,35 (20/08)

Prima del grappolo dopo `scheda-default`. Delta di partenza **+788,65 / −11 / −50 / +10**:
quasi tutto a xs, il che è già una diagnosi — un difetto che morde a una banda sola e non
alle altre tre.

## La scomposizione torna alla cifra su tutte e quattro le bande

Confrontando `h + margin-bottom` del kit con l'altezza del blocco in Figma (che il padding
del blocco include):

| blocco | xs | sm | md | lg |
|---|---|---|---|---|
| 0 `concept-a` | 0 | **−104** | −8 | **+22** |
| 1 `content-main` | **+819,62** | +92 | −3 | −3 |
| 2 `campagna` | **−33** | **−33** | **−33** | **−33** |
| 3 `accordion` | +2 | +34 | −6 | +24 |
| **somma** | **+788,64** | −11 | −50 | +10 |

Le somme coincidono col delta di pagina: la scomposizione è giusta, e nomina due cause
prima di aprire un nodo.

## Blocco 1: la larghezza delle card, non la loro altezza

Le 8 card di `#content-main` sono `.panel-cards-default-icon`, **tutte identiche** nel kit
(stesso titolo, stesso testo, stessa icona `ico-generic-document`). Misure del kit:

| banda | card | riga | `margin-bottom` | padding del `.panel-wrap` |
|---|---|---|---|---|
| xs | **390** × 128,55 | 1 per riga | 16 | `16/16/16/96` |
| sm | **348** × 169 | 2 per riga | 24 | `24/24/24/104` |
| md | 297,33 × 193 | 3 per riga | 24 | `24/24/24/104` |
| lg | 364 × 169 | 3 per riga | 24 | `24/24/24/104` |

Il `padding-left` di 96/104 è `padding + icona 64 + gap 16`: l'icona sta **a sinistra**, non
in cima — questa pagina non porta `mode-xs-center`, che è invece la firma di `brand`.

In Figma le card erano **232 a xs e 224 a sm** (md e lg già giuste): il testo andava su sei
righe invece di due, e la card usciva 224 invece di 128,55. Più il gap di riga a 24 dove il
kit dà 16 a xs. L'aritmetica del difetto: `8 × 95,45 + 7 × 8 = 819,6` — cioè esattamente il
delta del blocco.

Corretto portando ogni card alla larghezza della colonna Bootstrap **senza gutter** (la
convenzione del file: la riga Figma è larga quanto il contenuto e il gutter è
l'`itemSpacing`) e il `counterAxisSpacing` al `margin-bottom` della card. Dopo:
**390×128 · 348×168 · 297×192 · 364×168**, il kit al pixel.

> **Avevo letto un livello troppo in basso e ne avevo tratto la diagnosi sbagliata.**
> `riga.children[0].children[0]` è il `wrap` interno della card, e
> `getMainComponentAsync` su un FRAME solleva: ne avevo concluso «sono frame grezzi, vanno
> ricostruiti come istanze di `Card/simple/icon`» — un lavoro da 32 nodi. Le celle **erano
> già** istanze di `Card/simple/icon`, variante `mode=icon, CTA-on-title=true, Icon
> size=default`, cioè quella giusta. Il difetto era una larghezza. *Quando un nodo non
> risponde come ti aspetti, chiedi prima se stai guardando il nodo che credi.*

## Blocco 2: il `+33` vale dove c'è `campaign-scroll`

`−33 a tutte e quattro le bande` è una causa sola, e ha un nome già scritto: il
`margin-bottom: 32` di `.campaign-alfa` più il pixel della riga `.campaign-alfa-controls`.
Il markup di questa pagina è `campaign-alfa campaign-alfa-left **campaign-scroll**`.

> **E qui `scheda-default` NON lo ha, il che spiega perché era a Σ 0,06 con la stessa
> famiglia.** Usa gli include `-00` e `-02`, che non portano `campaign-scroll` e quindi non
> rendono la riga dei controlli. La stessa famiglia Figma serve i due casi; a distinguerli
> è la classe, non il componente. Portato come `paddingBottom: 33` sulla pillola
> `main-pills-basic`, con la ragione nel nome del nodo. Dopo: **blocco 2 a delta 0 su
> quattro bande**.

## L'icona: terzo gradino della cascata

Le 32 card portavano `Icon Type` al **default della famiglia** — `Badge-80x80/Info/Prosegui
in app`, un badge viola che con questa pagina non c'entra. Il kit dà
`ico-generic-document@2x.png` (naturale 162×160, reso **64×64** da `background-size: 64px`).
Cercato in library: non c'è. Cercato nella page `Asset`: non c'era. Aggiunto lì come
COMPONENT 64×64 e messo su tutte e 32.

## ⚠ E il giro ha riaperto `home`

Il `paddingLeft/Right: 1` messo su `.building-blocks/accordion/item` nel giro precedente —
il `border: 1px solid transparent` che Bootstrap mette su ogni `.panel`, misurato e giusto —
**vale 403px di riflusso su `home` a xs**, e il cancello eseguito subito dopo aveva letto
delta 0.

Prova controllata: tolto il padding, `home` xs scende a **6234,76**; rimesso, risale a
**6637,92**; il kit dà **6702,80**. Quindi il padding avvicina di 403 e resta la scelta
giusta, ma `home` non è più a Σ 0: è a **Σ 66,88** (−64,88 / −0 / +0 / +2) e torna in
lavorazione.

> **Il cancello delle 200 altezze legge il frame di pagina, e un riflusso profondo può non
> arrivarci finché qualcosa non forza il ricalcolo.** È la trappola della geometria stantia
> vista dal lato peggiore: il gate non ha *mancato* il movimento, ha letto un numero che al
> momento era ancora vero. Le tre letture successive di `home` xs — 6702,82 · 6728,21 ·
> 6637,92 — sono lo stesso frame che si assesta. Rimedio in uso qui: dopo una passata su una
> famiglia con centinaia di istanze, **scendere di due livelli in ogni frame** prima di
> leggere le altezze; due letture assestate che coincidono sono la prova, una sola no.

## Restano

| banda | blocco 0 `concept-a` | blocco 3 `accordion` |
|---|---|---|
| xs | 0 | +2 |
| sm | **−104** | **+34** |
| md | −8 | −6 |
| lg | **+22** | **+24** |

Più il residuo uniforme del blocco 1 (−4,38 / −4 / −3 / −3), che è l'accumulo
dell'arrotondamento della card (0,55 per card a xs).

---

## Appendice — `home` non era stata rotta: era stata chiusa su geometria non assestata

Il giro ha lasciato `home` fuori dalle chiuse, e la prima diagnosi («l'ho rotta col padding
dell'accordion») era sbagliata. La catena, con i numeri:

| lettura | `home` xs |
|---|---|
| base di stamattina | 6702,82 |
| subito dopo il padding dell'accordion (cancello) | 6702,82 |
| poco dopo, senza scritture in mezzo | 6728,21 |
| poi | 6637,92 |
| prova controllata a padding 0 | 6234,76 |
| padding ripristinato | 6637,92 |
| **con ricalcolo forzato a due livelli** | **6668,07** |
| kit | **6702,80** |

Sei numeri per lo stesso nodo, e nessuna scrittura fra il secondo e il quarto. Il valore
buono è l'ultimo, ed è **−34,73**: `home` è a Σ 34,74, non a 66,88 e non a 0.

La scomposizione per blocco lo localizza in un blocco solo — **`content (trendy coppia)`**,
1006,46 contro i 1041,22 del kit — e dentro quello nelle due `Card/trendy/stretch`:

| | kit | Figma | Δ |
|---|---|---|---|
| card 1 | 518,61 | 529,23 | **+10,62** |
| card 2 | 490,61 | 445,23 | **−45,38** |

e la causa è **strutturale, non di spaziatura**: il kit dà `panel-wrap` **248/220**
(heading 44 + body 172/144 + padding 32) e `picture-wrap` **268,61**; Figma dà `Panel Wrap`
**368/284** (Heading 80, Copy 204/120, button-group 52) e una fascia immagine di **161/161**.
Il testo è alto 120 di troppo e l'immagine 107 di meno. Niente di tutto questo ha a che
vedere con l'accordion: è un difetto che c'era già e che la geometria non assestata teneva
compensato.

> **Una schermata dichiarata chiusa su una lettura non assestata non era chiusa.** Il
> cancello non ha mancato il movimento: ha letto un numero che in quel momento era ancora
> vero. La differenza pratica è tutta nella conclusione — «l'ho rotta io, disfa» contro «era
> già così, misura» — e le due portano a azioni opposte. Il modo di non sbagliarla è il
> ricalcolo forzato prima di leggere, e la prova controllata (togli, misura, rimetti) prima
> di attribuire una causa.

**Il padding di 1px resta**: senza, `home` sta a 6234,76, cioè **468 sotto il kit** invece di
34,73. Una correzione che avvicina di 434 non si disfa perché scopre ciò che copriva.

### E le due card erano larghe 232 dentro una cella da 390

Chiuso. `Card/trendy/stretch` (set **8752:19673**) **non ha l'asse `breakpoint`** — ha solo
`theme = light | dark` — e le sue due istanze su `home` erano **larghe 232 dentro una cella
da 390**. Non è un difetto di spaziatura né di tipografia: con 232 di scatola la colonna di
testo vale 198 invece di 356, e la copia va a capo **sette volte invece di cinque**. Le due
misure sbagliate in direzioni opposte (+10,62 e −45,38) erano lo stesso difetto letto su due
contenuti di lunghezza diversa.

`resize(390, h)` su tutte e due:

| | prima | dopo | kit |
|---|---|---|---|
| card 1 | 232 × 529,23 | **390 × 518,62** | 518,61 |
| card 2 | 232 × 445,23 | **390 × 490,62** | 490,61 |

`home` torna a **6702,8408 · 5236,5386 · 5569,6924 · 5138** contro il kit
**6702,7969 · 5236,5313 · 5569,6875 · 5138** — Σ **0,06**, cioè chiusa. Cancello: 200 frame,
**una sola riga mossa**, ed è `home` a xs.

> **Una famiglia senza asse `breakpoint` non è una famiglia che non riflusce: è una famiglia
> a cui la larghezza la deve dare il consumatore.** `Card/trendy/single` l'asse ce l'ha,
> `Card/trendy/stretch` no — e l'incoerenza fra le due sorelle è il segnale che qui la
> larghezza è responsabilità di chi la monta. Le due istanze la portavano da un'altra banda,
> e nessuna proprietà del componente era sbagliata.

> **Il difetto si vede nel NUMERO DI RIGHE, non nell'altezza.** Le due card sbagliavano di
> +10 e −45: nessuno dei due numeri suggerisce «larghezza», e sommati fanno −35, cioè un
> residuo piccolo su una pagina da 6700. È il conteggio delle righe di copy — sette contro
> cinque — a nominare la causa in un colpo. *Un'altezza si azzecca col valore sbagliato, un
> punto di andata a capo no.*

---

# Chiusa a Σ 0,05 (20/08) — e il cancello visivo ha trovato quattro cose che i numeri non vedono

**4020,3945 · 2978 · 3066 · 2954** contro il kit **4020,3438 · 2978 · 3066 · 2954**: delta
+0,05 a xs e **0 alle altre tre**. Diff a blocchi 8×8 **14,37 / 8,10 / 7,78 / 5,85 %**.
Cancello: 200 frame con ricalcolo forzato, **una sola schermata mossa** in tutto il giro dei
numeri, e **zero** nel giro visivo.

## I tre difetti del blocco 0, uno per banda

| banda | difetto | Δ |
|---|---|---|
| sm | il `<p>` dell'advantage **mancava** | −104 |
| md | il `<p>` non aveva il suo `margin-bottom: 8` | −8 |
| lg | il `<p>` era reso **18/26** | +22 |

> **Uno stile giusto per un'ancora e sbagliato per un'altra rende identico su tre bande su
> quattro.** Il `<p>` indossava `component/section/body`, la cui descrizione dichiara l'ancora:
> `.display-pop .main-pills .box-editable-area p` — cioè un altro elemento. Quello stile rampa
> a 18/26 a lg; `.abstract-advantage p` è **16/24 a tutte e quattro le bande** (misurato dal
> DOM). A xs e md i due coincidono, quindi il difetto compariva a **una banda sola** — e su
> quella sembrava un residuo.

**Creato `component/abstract/advantage/body`**, gemello di `body/medium/regular` salvo
`paragraphSpacing: 0`. Il perché è il punto:

> **`paragraphSpacing` in Figma non è una proprietà tipografica: è il `margin-bottom` fra due
> `<p>` accorpati in un solo TEXT.** Il file lo modella così di proposito — il valore è legato
> a `typography/body/paragraph-spacing/medium` = 8, cioè proprio quel margine. Qui però il kit
> ha **un `<p>` solo con un `<br>` dentro** (`serv-online-pagamenti.shtml:94`), e un `<br>`
> non è un paragrafo. In Figma un a capo è sempre un paragrafo, quindi il discriminante deve
> stare nello stile.

> **E non si sovrascrive il campo sul nodo.** Verificato in chiamata controllata: scrivere
> `paragraphSpacing = 0` porta `textStyleId` a **stringa vuota** — butta via l'intero stile,
> lasciando i valori giusti. È la firma peggiore, perché nessuna misura di geometria se ne
> accorge. Censimento del raggio d'azione prima di decidere: **1183 nodi** su
> `body/medium/regular`, e solo **15** hanno più di un paragrafo (`landing` 4, `premium` 4,
> `login` 4, questa pagina 3). Sulle prime tre — chiuse — gli 8 sono giusti: sono `<p>` veri.

## Il blocco 3: quattro cause, e l'aritmetica torna su quattro bande

| | xs | sm | md | lg |
|---|---|---|---|---|
| h2 su `heading/large` (28/42) invece di `component/main-pills/heading` | +6 | +6 | +6 | 0 |
| mancano il `margin-bottom` 8 dell'h2 e il 20 della `.panel-group` | −28 | −28 | −28 | −28 |
| l'accordion è più alto | +24 | +56 | +16 | +52 |
| **somma** | **+2** | **+34** | **−6** | **+24** |

Dentro il pannello aperto: il `box-editable-area` aveva `gap 16` dove i margini adiacenti del
kit collassano a **8**, e lo slot `Content` `paddingBottom 40` dove il kit dà **24** (16 del
`.panel-body` più gli 8 di coda dell'ultimo `<p>`, che restano dentro).

> **Il pop della pillola ha un'eccezione, ed è scritta nel selettore.**
> `:has(.panel-group-accordion)` esclude questa pillola dal pop, quindi il corpo resta 16/24
> anche a lg. In Figma non c'è modo di esprimerlo dentro lo stile: si **pinna
> `Typography Variant = default` sul sottoalbero che il kit esclude**, con la ragione nel nome
> del nodo. È la forma già decisa su `cerca-mappa-risultati`.

**E la colonna era larga «riga meno col-1»**, cioè il push sottratto dalla larghezza invece di
essere applicato come scostamento. Il modello giusto era già in casa (`banner`, 13/08):
`maxWidth` su `tech/grid/width/content/col-md-10` + `paddingLeft` su
`tech/grid/width/container/col-md-push-1`. Dopo: **390 · 720 · 779 · 946** e push
**0 · 0 · 80 · 97**, il kit al pixel, e **nessun numero nuovo**.

## Le card: 0,55 per card, e la causa è uno `<span>` inline

Le card erano **128** dove il kit dà **128,55**. La line box del titolo è 30,55 con
`line-height: 30`, perché dentro l'`<a>` c'è uno `<span class="icon">` con l'svg della freccia:
è la classe già scritta — *un `<span>` inline alza la line box più del proprio font*. Portata
sulle **6 varianti `CTA-on-title=true`** di `Card/simple/icon` come `paddingBottom: 8,55` sul
frame `heading`, con la causa nel nome del nodo.

Dove il kit **equalizza** (sm · md · lg) le card prendono il `min-height` che `doEqualize`
scrive, cioè `ceil` del naturale: **169 · 193 · 169**. A xs l'equalizzazione è spenta e non c'è
nessun `min-height` — ed è il motivo per cui a xs il difetto valeva 8×0,55 e alle altre bande
1 per riga.

> **Il censimento che autorizza la correzione non è quello delle istanze, è il cancello.**
> Toccare 6 varianti di una famiglia con 76 istanze poteva muovere pagine chiuse; il cancello
> profondo dice che si è mossa **solo questa schermata**, e il delta della somma coincide alla
> cifra col suo.

## Il cancello visivo: quattro difetti a delta di altezza ZERO

1. **L'hero dipingeva la foto di un altro asset** — una donna col telefono dove il kit ha
   `content-abstract-02.png`, l'illustrazione del divano. Cascata degli asset: era **già nella
   page `Asset`**, quindi secondo gradino, nessun asset nuovo. Diff a xs 21,40 % → 14,39 %.
2. **Le 32 icone delle card non renderizzavano pur essendo `visible`, 64×64, con
   `absoluteRenderBounds` pieni.** Lo `swapComponent` si era portato dietro il `fills` del
   `Badge-80x80` che sostituiva — un SOLID bianco `visible: false` — che vince sul fill IMAGE
   del main. `resetOverrides()` sulla foglia. *È il gemello del giallo di `landing`: dopo ogni
   `setProperties` di un INSTANCE_SWAP, guarda la vernice.*
3. **Il titolo delle card scriveva sulla property che quella variante non legge**
   (`heading (solo CTA-on-title=false)`), quindi rendeva il default «Card simple icon». Con
   `CTA-on-title=true` il titolo è un'istanza di `link/default` dentro `heading`.
4. **Il bottone dell'hero diceva «Acquista online»** dove il kit dice «Accedi», e a xs era
   allineato a sinistra dove il kit lo centra (`btn-container text-center text-sm-left`) —
   e a decidere l'allineamento è lo **SLOT**, non il gruppo.

## Due difetti di sistema, trovati qui e chiusi qui

> **La fedbar rientrava di 10px su ogni pagina che ce l'ha.** Il kit non lo scrive come
> padding ma come margine negativo sul wrapper — `#content-fedbar .content-fedbar-wrap
> { margin: 0 -6px 0 -10px }` sotto 768 (`core.css:12715`) e nella banda chiusa 768-991
> (`:13736`), mentre da 992 vale la regola base `margin: 0 -6px 0 0` (`:8221`). Misurato dal
> DOM su tre pagine: il `.fedbar-wrap` collassato sta a **x=2 a 414** e **x=14 a 768**, cioè
> il bordo del contenuto meno 10. Creato `component/header/fedbar/padding-left`
> (2 · 2 · alias a `tech/grid/margin` · alias) e legato alle due varianti `area=public`.
> Dopo: **2 · 14 · 42 · 97**, il kit al pixel, su tre pagine diverse e **zero altezze mosse**.

> **Concept A ritagliava l'immagine che nel kit sborda.** Le 14 varianti di `hero/intro`
> avevano `clipsContent: true`; il kit dà `overflow: visible` a `concept-a` e
> `concept-a mode-promo`, e `hidden` solo a `concept-b` (misurato su `serv-online-pagamenti`,
> `a01`, `a06`, `b01`). Corrette le 9 varianti A, lasciate le 5 B. Diff a md 8,26 % → 7,78 %.

> **Terza volta in questa sessione che un ritaglio ridotto mi fa vedere un difetto che non
> c'è.** Avevo letto «l'header di Figma è traslato in basso di 6px» — era il separatore rosso
> del mio affiancamento — e «manca la sottolineatura blu di `Privati`»: campionata, è
> `(0, 71, 187)` a y 41·42·43 **in entrambi**. Il confronto visivo serve a scegliere dove
> misurare, mai a emettere il verdetto.

---

## Riapertura e richiusura (26/08) — Σ 16,05 → 0,05

Delta `+0,05 / +0 / **-8** / **-8**`: due bande esatte e due corte dello stesso numero.

La scomposizione lo ha ridotto a una causa in due passi. Confrontando le **y** dei quattro
blocchi (che è il confronto non ambiguo, perché Figma ripiega il margine fra blocchi nel
`paddingBottom` del precedente):

| banda | abstract | content-main | campagna | accordion |
|---|---|---|---|---|
| xs · sm | 96 / 108 ✔ | 718 / 490 ✔ | ✔ | ✔ |
| md | 108 ✔ | **513** (kit 521) | **1264** (1272) | **1691** (1699) |
| lg | 108 ✔ | **509** (517) | **1194** (1202) | **1621** (1629) |

Tutto scivola di 8 a partire dal primo blocco: **l'hero è 8 corto a md e lg** (405/401
contro 413/409) e nient'altro diverge.

Dentro l'hero, il `.btn-container` dell'`.abstract-advantage`. Misure dal DOM:

| banda | `margin-top` del container | altezza del container | colonna |
|---|---|---|---|
| xs | 16 | 52 | 52 (+ mt 16 + mb 8 fuori) |
| sm | 16 | 52 | 68 |
| md · lg | **24** | **68** | **92** |

Il container è 52 a xs·sm e 68 da md perché il `.btn` è 36 e poi 52
(`component/button/group/responsive-size`), più i suoi 8+8 di margine. In Figma il
`paddingTop` di quel nodo porta **il margine dell'utility più gli 8 del `.btn`**: 16+8 = 24
a xs·sm (giusto) e 24+8 = **32** da md, dove c'era 24. Corretto sulle due istanze: +8 a md
e lg, e la pagina chiude a **4020,3945 · 2978 · 3066 · 2954** contro il kit
4020,3438 · 2978 · 3066 · 2954.

## Il cancello visivo, e il nero puro che restava

Diff a blocchi 8×8 **15,71 / 9,01 / 8,40 / 6,12 %**. L'unica differenza non-rasterizzazione
trovata affiancando a scala 1: il corpo dei paragrafi era **`#000000` puro** dove il kit
rende `#1A1C1E`. Campionato sui due PNG: kit `(26,28,30)`, Figma `(0,0,0)`.

È la classe già chiusa in blocco il 20/08 su 617 TEXT, e ne erano rimasti. Rifatto il
censimento su **tutti i 200 frame**: ~310 nodi con un `fills` SOLID nero **non legato**, su
20 schermate. Legati tutti a `color/text/default` (alias di `color/black/10` = `#1A1C1E`),
con la guardia «un solo paint, SOLID, visibile, non legato».

Verifica finale: **16.574 TEXT su 200 frame, zero residui**, e il totale delle 200 altezze
si è mosso di **+16 esatti** — cioè i soli due `+8` di questa schermata. *Un colore non
impagina*, quindi la passata è per costruzione invisibile al cancello numerico: è l'unico
motivo per cui era sopravvissuta.

⚠ **Trappola API ripagata**: una lista di nodi raccolta prima delle scritture si invalida —
scrivere `fills` dentro un'istanza annidata rigenera gli id dei fratelli, e il nodo raccolto
non risponde più nemmeno a `.name`. La forma che regge è **raccogliere gli id, poi
ri-risolvere con `getNodeByIdAsync` immediatamente prima di ogni scrittura** e ri-verificare
il predicato. E una `use_figma` andata in timeout **aveva applicato quasi tutto**: il modo di
saperlo non è indovinare, è ri-censire.

## Residui dichiarati

- **+0,05 a xs**: float.
- **Il marchio del footer** è il grigio dichiarato (logo deprecato, censura voluta).
- **xs resta al 15,71 %**: banda da 414 e pagina da 4020, quasi tutta testo — ogni regione
  in cima al diff ha il minimo a `dy=+1`, cioè rasterizzazione.
