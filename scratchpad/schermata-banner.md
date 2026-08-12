# Schermata `banner` — altezze a delta 0 su tutte e quattro le bande

> **Stato**: **1008 · 793 · 866 · 866**, cioè il kit al pixel alle quattro bande (giro 2 e
> giro 3, in fondo). ⚠ **La schermata non è ancora chiusa**: il cancello per schermata ha
> sei controlli e questo ne chiude uno. Restano le tre larghezze del blocco 2, il conteggio
> immagini e l'affiancamento a scala 1. Il testo qui sotto è il primo giro, che resta
> perché contiene le misure del kit.

---

## Giro 1 — misurata per intero, un blocco chiuso, il residuo ha un nome

Secondo giro del **ciclo per schermata** (direttiva utente 08/08: *una schermata alla
volta, e si va avanti solo quando quella schermata corrisponde al kit*). Dopo `login`,
scelta con la misura e non a intuito: fra le pagine piccole ancora aperte è quella più
vicina al kit.

| candidata | kit (xs·sm·md·lg) | Figma | delta |
|---|---|---|---|
| **`banner`** | 1008 · 793 · 866 · 866 | 877 · 804 · 804 · 804 | **−131 · +11 · −62 · −62** |
| `assistenza-recupero-credenziali` | 1441 · 979 · 1022 · 1050 | 1283 · 1075 · 1089 · 1101 | −158 · +96 · +67 · +51 |
| `appuntamenti-home` | 1934 · 1711 · 1189 · 1215 | 2059 · 1209 · 1187 · 1183 | +125 · **−502** · −2 · −32 |
| `posteid` | 1904 · 1578 · 1235 · 1231 | 1159 · 915 · 781 · 793 | **−745 · −663** · −454 · −438 |

## Che cosa è la pagina, misurato

`banner` è una homepage con **due soli blocchi** `main > .content`, uguali di numero in
Figma. Struttura del kit (`__struttura`, 4 larghezze):

| | xs 414 | sm 768 | md 1024 | lg 1334 |
|---|---|---|---|---|
| `h1.sr-only` | 1 | 1 | 1 | 1 |
| `.content.content-multiwrap` (+ `margin-bottom` 16) | 665 | 442 | 507 | 507 |
| `.content` (main-pills) | 114 | 130 | 138 | 138 |
| **`main`** | **795** | **588** | **661** | **661** |
| documento | 1008 | 793 | 866 | 866 |

**Testata e piede combaciano al pixel** a tutte e quattro le bande (kit 52·108·108·108 e
161·97·97·97, identici in Figma): **tutto il difetto della pagina sta in `main`**.

## Blocco 2 — chiuso, delta 0 alle quattro bande ✅

Il secondo blocco è `.main-pills` dentro una `.row.row-space.row-fix`. Il kit lo compone
così, e le due parti si annullano a coppie:

```
.container = .row-space margin-top + .main-pills + (.main-pills margin-bottom + .row-fix margin-bottom)
                16·16·24·24            58·74·74·74          +16·24·32·32   −16·24·32·32   → 0
```

quindi **`container` = altezza delle pillole + il solo `margin-top` di `.row-space`** =
74 · 90 · 98 · 98. Verificato dal CSS: `.row-space` è `margin-top: 24px` di base
(`core.css:7791`), **16** a xs (`:12709`) e **16** a sm (`:13600`) — cioè
**16 · 16 · 24 · 24**, esattamente la misura dal DOM.

In Figma quel `margin-top` **non c'era**: il blocco valeva 58 · 74 · 74 · 74, cioè le
pillole nude. Corretto legando `paddingTop` al token **`component/main/row-space/margin-top`**
(`VariableID:12603:39200`, Responsive, 16/16/24/24 — **esisteva già**) sul nodo `row` dei
quattro frame, rinominato `row row-space row-fix`.

**Esito, riletto in call separata: 74 · 90 · 98 · 98 — delta 0 su tutte e quattro.**

> **Il token c'era e il pattern pure: la cosa da cercare per prima è il precedente.**
> `component/main/row-space/margin-top` ha **25 consumatori**, tutti `paddingTop` su un
> frame di pagina chiamato `row row-space row-fix`, dentro lo slot. Non c'era niente da
> progettare — solo da applicare la forma già in uso. *Prima di modellare una spaziatura,
> chiedi chi la porta già.*

> **`.row-space` è un'utility generale, non un fatto di questa pagina**: **53 file** del
> kit la usano. Qui è stata applicata solo a `banner` perché è contenuto di pagina, ma la
> stessa mancanza va cercata sulle altre 49 — il conto dei consumatori (25) dice che
> parecchie ce l'hanno già.

## Il residuo, interamente attribuito ✅

| banda | pagina prima | pagina dopo | kit | residuo | dove |
|---|---|---|---|---|---|
| xs | 877 | **893** | 1008 | **−115** | hero |
| sm | 804 | **820** | 793 | **+27** | hero |
| md | 804 | **828** | 866 | **−38** | hero |
| lg | 804 | **828** | 866 | **−38** | hero |

Il conto torna **esattamente**: contributo del blocco hero nel kit (multiwrap + margine)
= 681 · 458 · 523 · 523; in Figma `hero-homepage` = **566 · 485 · 485 · 485**; differenza
−115 · +27 · −38 · −38, cioè **tutto il residuo di pagina**. Nessun pixel è senza nome.

## Che cosa resta aperto su `banner` — la schermata NON è chiusa

### 1. L'hero non risponde fra sm e md

In Figma `hero-homepage` vale **485 a sm, md e lg**. Nel kit l'hero è un **carosello
slick** (`.hero-h-scroll.slick-initialized`) e la sua `.slick-list` misura **411 a sm** e
**476 a md/lg** — cioè cresce di 65. Il blocco che la contiene ha `margin-bottom: 30` sul
carosello e 16 sul `.content`.

⚠ **Il carosello va in autoplay, quindi la slide attiva cambia fra una misura e l'altra.**
Misurando `.slick-slide.slick-active` a 414 esce un `.content-wrap.concept-b.mode-light`
con `.container`, a 768 e 1024 un `mode-dark` con `.container-fluid`: **sono slide
diverse, non una risposta al breakpoint.** La misura stabile è `.slick-list`. Chi riprende
deve fissare la slide (indice 0) prima di misurarne il contenuto — vale la regola già
scritta, *una transizione fa misurare un fotogramma*.

### 2. Il conteggio delle immagini viola l'invariante di forma

Figma rende **4 · 2 · 2 · 2** riempimenti immagine; il kit ha **7 `<img>` nel `main`, di
cui 5 effettivamente resi, costanti a tutte e quattro le larghezze**. L'invariante regge
su entrambe le letture (7 costante, 5 costante), quindi **la varianza 4/2/2/2 è un difetto
per costruzione**. Nota per il censimento: `GATE-VISIVO.md` §2 riporta «kit 7» — è il
conteggio DOM; i **resi** sono 5, e i due conteggi vanno tenuti distinti.

### 3. Tre difetti di larghezza nel blocco 2, misurati ma non corretti

Sono indipendenti dall'altezza (le pillole non vanno a capo), quindi il blocco chiude a
delta 0 **anche con questi aperti** — ma restano sbagliati:

| | kit | Figma | |
|---|---|---|---|
| `col-md-10` a **sm** | non si applica: colonna piena **744** | **596** (10/12 applicato già a sm) | `col-md-*` parte da 992 |
| `main-pills` larghezza | = contenuto della colonna: 390 · 720 · 779,33 · 946 | **336 · 744 · 964 · 1164** | a lg sborda dalla colonna di **218** |
| `content-wrap (wizard)` | piena larghezza | **FIXED 1200** a tutte le bande | il `container` figlio si salva coi clamp `tech/container/*` |

> **Un blocco può chiudere in altezza ed essere sbagliato in larghezza**, e il cancello
> delle altezze non lo dice. Qui la prova è interna: le pillole sono **più larghe del
> loro contenitore** a sm, md e lg — *un'incoerenza fra genitore e figlio non ha bisogno
> del kit per essere un difetto.*

## Prossimo passo, in ordine

1. Fissare la slide 0 del carosello e misurare l'hero del kit a quattro larghezze
   (`.slick-list`, non la slide attiva).
2. Portare `hero-homepage` a 681 · 458 · 523 · 523 di contributo.
3. Le tre larghezze del blocco 2.
4. Il conteggio immagini, e poi i sei controlli del cancello per schermata —
   affiancamento a scala 1 compreso: **finché non è fatto, `banner` non è chiusa.**

## Strumenti nuovi (riusabili su ogni schermata)

| file | che cosa misura |
|---|---|
| `scratchpad/riconciliazione/altezze-kit.mjs` | altezza del documento renderizzato, per pagina × larghezza |
| `scratchpad/riconciliazione/struttura-kit.mjs` | i blocchi `main > .content` in ordine, con altezza, `<img>` e titolo |
| `scratchpad/riconciliazione/dentro-kit.mjs` | l'albero renderizzato sotto un selettore, con margini e padding — *dice dove va l'altezza, non solo quanta ne manca* |

---

# Giro 2 — l'hero. sm · md · lg chiudono, xs resta a −50

| banda | prima del giro 1 | dopo giro 1 | **dopo giro 2** | kit | delta |
|---|---|---|---|---|---|
| xs | 877 | 893 | **958** | 1008 | **−50** |
| sm | 804 | 820 | **793** | 793 | **0** ✅ |
| md | 804 | 828 | **866** | 866 | **0** ✅ |
| lg | 804 | 828 | **866** | 866 | **0** ✅ |

## 1. L'hero del kit, misurato con la slide fissata

Il primo giro aveva lasciato l'hero «non misurabile» perché il carosello va in autoplay.
Risolto in `hero-kit.mjs`: `slick('slickPause')` + `slick('slickGoTo', 0, true)`, poi si
misura. **Con la slide 0 fissata, slide 0 è `mode-dark` con `.container-fluid` a tutte e
quattro le larghezze** — quindi il `mode-light` che avevo visto a 414 era davvero un'altra
slide, non una risposta al breakpoint.

| | xs | sm | md | lg |
|---|---|---|---|---|
| `.content-wrap.concept-b` (la scatola dipinta) | 628 | 405 | 470 | 470 |
| slide (`+6`) | 634 | 411 | 476 | 476 |
| `.slick-list` | 634 | 411 | 476 | 476 |
| `+30` margine del carosello `+1` controls → `.content-multiwrap` | **665** | **442** | **507** | **507** |

La costante **37 = 6 + 30 + 1** è la fascia sotto la slide dove stanno i puntini, ed **era
già modellata in Figma** (485 − 454): l'unico numero sbagliato era la scatola.

## 2. Le tre correzioni

**a) L'altezza della slide, sul componente condiviso.** `hero-homepage` è un set con asse
`breakpoint`; le altezze erano letterali `FIXED` sui main (454 di `container`, 485 di
radice, **uguali a sm, md e lg** — cioè l'hero non rispondeva affatto). Portate a
405/470/470 e 442/507/507.

⚠ **Il main è condiviso da cinque pagine** — `home`, `banner`, `landing`, `premium`,
`milano-cortina` — e **tutte e cinque hanno lo stesso hero nel kit** (`hero-h-scroll` +
`#content-abstract-hero`, verificato sul markup). Quindi la correzione è alla sorgente
giusta: `home` a xs è cresciuta di +49, nella stessa direzione.

> **Il main è cambiato e l'istanza no.** Dopo la resize dei main, i puntini nell'istanza si
> erano spostati (411/476: la prova che la scrittura era arrivata) ma la radice restava
> **485**, perché l'altezza è fissata *sull'istanza*. Il `container` invece aveva già
> ereditato. *Una propagazione parziale non è un no-op: dice esattamente quale nodo porta
> l'override.*

**b) Il margine fra i due blocchi — e il token che sarebbe stato sbagliato.** Mancavano 16px
fra hero e blocco pillole. Il candidato ovvio era `component/main/section/margin-bottom`
= **16/24/32/32**, ed è la trappola: interrogando il browser con
`CSS.getMatchedStylesForNode`, la regola che vince è

```
#content-abstract-hero { margin-bottom: 16px }      /* nessuna media query */
```

un selettore **ID** che batte per specificità il `.content { margin-bottom: 32px }`. Quindi
il margine è **16 costante**, non il ritmo responsive. Creato
**`Component:abstract/hero/margin-bottom` = 16** (`VariableID:12882:38`), con l'ancora e la
ragione nella descrizione, legato all'`itemSpacing` dello slot `Contenuto` alle quattro bande.

> **Il valore giusto e il token giusto sono due domande diverse.** 16 a xs è quello che dà
> anche il token sbagliato: se avessi verificato solo a xs, avrei legato 16/24/32/32 e rotto
> md e lg di 16 — con la misura che tornava alla banda in cui l'avevo controllata.

**c) A xs, il cappio `FILL` dentro `HUG`.** Le tre proprietà scritte sul main xs
(`padding-bottom` 16 → **32** come il kit, `gap` 4 → **0**, e i **37** della fascia puntini)
sono arrivate all'istanza **senza muovere l'altezza di un pixel**: il `container` era
`V:FILL` dentro una radice `V:HUG`, cioè ognuno dei due chiedeva la misura all'altro, e
Figma teneva il valore congelato. Messo il `container` a `HUG`, l'altezza si è sbloccata.

## 3. Il residuo di xs: −50, un nodo solo

`content` (la colonna di testo) vale **260** in Figma dove il kit dà **310**. Tutto il resto
di xs combacia: immagine 270 = 270, padding 16/32, gap 0, fascia 37.

Misura del kit **stabile su tre esecuzioni** (la sonda scorre la pagina, forza `eager` e
aspetta i font):

```
.col-sm-7  = 310  =  .block.m-auto 215  +  margini auto 47,5 + 47,5
             215  =  h2 72  +  margin-bottom 8  +  .abstract-advantage 135
             135  =  padding-top 8  +  row 127  (70 specs + 36 + 1)
```

> **Una misura che oscilla fra due esecuzioni è quasi sempre il protocollo, non il kit.**
> Lo stesso blocco aveva dato **274** e **215**: la differenza era che una sonda scorreva la
> pagina e l'altra no. Ripetuta tre volte col protocollo completo, è **215** ogni volta. Il
> numero instabile non andava mediato né dichiarato incerto: andava rimisurato meglio.

Le due differenze sono **opposte e si mascherano a vicenda**: il contenuto di Figma è
*più alto* del kit (260 contro 215, cioè +45, quasi tutto nella riga della CTA — nel kit la
terza cella rende **1px** a xs) mentre al kit avanzano **95px di centratura** che Figma non
ha. Chiudere il −50 vuol dire sistemare tutte e due, non spingere un numero a 310.

## Che cosa resta, in ordine

1. **xs, colonna di testo** (−50): la riga CTA e la centratura verticale del blocco.
2. Le **tre larghezze** del blocco 2 (giro 1 §3) — non toccano l'altezza.
3. Il **conteggio immagini** (Figma 4/2/2/2 contro un kit costante).
4. I sei controlli del cancello per schermata, affiancamento a scala 1 compreso.

---

# Giro 3 — xs chiude. Delta 0 alle quattro bande

| banda | Figma | kit | delta |
|---|---|---|---|
| xs | **1008** | 1008 | **0** ✅ |
| sm | **793** | 793 | **0** ✅ |
| md | **866** | 866 | **0** ✅ |
| lg | **866** | 866 | **0** ✅ |

## Il protocollo di misura era sbagliato, e le tre esecuzioni concordi non lo dicevano

Il giro 2 si era fermato su un numero che «oscillava»: il blocco di testo dell'hero dava
**274** senza scroll e **215** con scroll. Ripetendo tre volte *con lo stesso protocollo*
usciva 215 tre volte su tre — e sembrava stabilità.

Non lo era. Isolata la variabile, **lo scroll collassa la CTA**: `.btn-container` e il suo
`.btn` passano a **0** dopo aver scorso la pagina, con `opacity: 1`, nessun `transform` e
nessuno stile inline. È uno stato transitorio del kit, non la sua resa.

> **Tre misure concordi non si validano a vicenda se condividono il protocollo.** È la
> regola già scritta per la sonda («due misure che concordano non si validano a vicenda se
> condividono la sonda») nella sua forma più subdola: qui la sonda era la stessa *e la
> ripetizione sembrava proprio il controllo che serviva*. Il controllo vero è **cambiare
> una variabile alla volta**, non ripetere.

**Il protocollo giusto**: forzare `loading = eager` con un `addInitScript` **prima del
parse**, così le immagini pigre caricano senza dover entrare nel viewport, e **non scorrere
affatto**. Con quello i totali sono 1008 · 793 · 866 · 866 — gli stessi di prima, perché lo
scroll ridistribuiva l'altezza *dentro* la colonna senza cambiarne il totale — e la CTA
rende 52 come deve.

## L'altezza di 310 è dichiarata, non derivata

Restava la domanda «chi impone 310 alla colonna di testo». Nessuna aritmetica la spiegava
(il blocco è 274, i margini `auto` valgono 18+18, e in block layout i margini verticali
`auto` valgono 0). La risposta l'ha data `CSS.getMatchedStylesForNode`:

```
#content-abstract-hero .hero-h-scroll .abstract-wrap:first-of-type
   @media (max-width: 767px) { display: flex; height: 310px }
```

**A xs il kit dichiara l'altezza.** Da sm la stessa regola vale `height: auto` e la colonna
torna content-driven (302 · 334 · 358) — ed è per questo che sm, md e lg combaciavano già.

Modellato con **`Component:abstract/hero/text-column-height` = 310** (`VariableID:12886:39`),
legato all'altezza della colonna, con `primaryAxisAlignItems: CENTER` a riprodurre il
`display:flex` + `margin:auto` del kit. La descrizione del token dice esplicitamente che
**non va usato dalle altre bande**.

> **La stessa proprietà va allineata due volte: sul main e sull'istanza.** Come per
> l'altezza dell'hero, il main è passato a `FIXED 310` e l'istanza è rimasta a `HUG 260`.
> Terza volta in questa schermata: *quando una scrittura sul main non muove la pagina, il
> nodo che comanda è l'istanza.*

## Che cosa resta perché `banner` sia chiusa davvero

Le altezze sono **un controllo su sei**. Restano:

1. le **tre larghezze** del blocco 2 (giro 1 §3) — le pillole sono più larghe del loro
   contenitore, `col-md-10` parte a sm invece che a md, `content-wrap (wizard)` è FIXED 1200;
2. il **conteggio immagini** — Figma 4/2/2/2, kit costante (7 nel DOM, 5 resi);
3. il contenuto interno della colonna di testo a xs: Figma **260** contro **274** del kit —
   non tocca l'altezza di pagina (la colonna è fissa a 310) ma si vedrà nell'affiancamento;
4. l'**affiancamento a scala 1** alle quattro larghezze.

---

# Giro 4 — le larghezze del blocco 2. Chiuse

| banda | pillole Figma | kit | push Figma | kit |
|---|---|---|---|---|
| xs | **390** | 390 | **0** | 0 |
| sm | **720** | 720 | **0** | 0 |
| md | **779** | 779,33 | **80** | 80,33 |
| lg | **946** | 946 | **97** | 97 |

Altezze invariate a **0** su tutte e quattro. L'unico residuo è **−0,33 a md**, e ha una
causa scritta: `964/12 × 10 − 24 = 779,33`, che Figma tiene in float32 e rende 779.

## I tre difetti erano due bug con la stessa forma

`col-md-10 col-md-push-1` è **una classe che sotto 992 non si applica**. In Figma sia la
larghezza sia lo scostamento erano modellati come se si applicassero a **tutte** le bande:

| | come stava | il kit |
|---|---|---|
| larghezza | `width` fissa legata a `tech/grid/width/content/col-10` = 615/596/**779**/**946** | colonna **piena** a xs e sm, 10/12 da md |
| scostamento | `paddingLeft` legato a `tech/grid/width/container/col-1` = 62/62/**80**/**97** | **zero** a xs e sm, una colonna da md |

Nota che **a md e lg i due token erano già giusti**: il difetto era solo *dove* si
applicavano. Un censimento che avesse controllato a lg li avrebbe promossi entrambi.

**Modellato senza numeri nuovi**, con due variabili che sono **alias per modo** su quelle
esistenti:

- `tech/grid/width/content/col-md-10` → `col-12` a xs·sm, `col-10` a md·lg;
- `tech/grid/width/container/col-md-push-1` → `0` a xs·sm, `col-1` a md·lg.

Così se la base della griglia cambia (ed è già successa una ribasatura, atto 15) queste la
seguono da sole. `col-md-10` va usata come **`maxWidth` su una colonna `FILL`**, mai come
larghezza fissa — a xs la griglia del kit è fluida, e un numero congelato lì è sbagliato per
costruzione.

> **Una classe Bootstrap con l'infisso di breakpoint è un alias per modo, non una serie di
> numeri.** `col-md-10` *è* «col-12 sotto md, col-10 da md»: scritta così non ha valori
> propri da tenere allineati. La forma sbagliata non era il numero, era **aver dimenticato
> l'infisso** — e la stessa dimenticanza aveva colpito due proprietà diverse dello stesso
> nodo.

Corretto anche `content-wrap (wizard)`, che era **FIXED 1200 a ogni banda** dentro pagine da
414 · 768 · 1024: passato a `FILL`, il `container` figlio risolve ai suoi clamp
(414 · 744 · 964 · 1164) invece di ereditare la larghezza di lg. E `main-pills`, che era un
**letterale** 336 · 744 · 964 · 1164 — cioè a sm, md e lg **più largo della propria
colonna** — è ora `FILL`.

## Restano

1. il **conteggio immagini** — Figma 4/2/2/2, kit costante (7 nel DOM, 5 resi);
2. il contenuto della colonna di testo a xs — Figma **260** contro **274** del kit, che non
   tocca l'altezza (la colonna è fissa a 310) ma si vedrà nell'affiancamento;
3. l'**affiancamento a scala 1** alle quattro larghezze.

---

# Giro 5 — il conteggio immagini. Invariante chiusa

| | xs | sm | md | lg |
|---|---|---|---|---|
| prima | 4 | 2 | 2 | 2 |
| **dopo** | **2** | **2** | **2** | **2** |

Gli stessi due asset a ogni banda: la foto (`content-abstract-xs-01` a xs,
`content-abstract-01-2` da sm — che è lo **scambio `<picture>`**, quindi corretto: cambia il
file, non il numero) e `bg-pattern-abstract-04`.

## I due in più erano controlli duplicati, disegnati come raster

`graphic` conteneva a xs due frame `controls` 36×36, ciascuno con un
`RECTANGLE " 2024"` **68×52** (più grande del contenitore) con fill immagine `CROP` — e
**lo stesso `imageHash` in tutti e due**. Nello screenshot sono i due cerchietti azzurri
con la freccia in basso a sinistra, **in più** rispetto ai chevron `‹ ›` che il componente
già porta come `.atoms/carousel-arrows`.

Perché è spazzatura, e non un pezzo di kit modellato male (regola dell'ancora):

- il nome — `" 2024"`, con lo spazio iniziale — non è un asset del kit;
- 68×52 dentro 36×36 in `CROP`: è il ritaglio di un'immagine che non c'entra;
- esistono **solo nella variante xs**, e duplicano un fratello già modellato bene;
- nel kit le frecce **non si rendono affatto**: `.hero-h-scroll-controls` misura **0 e 1**
  a tutte e quattro le larghezze. L'unico controllo reso è
  `button.slick-autoplay-toggle-button` (26×30);
- erano vincolati `MIN` e `MAX` ma rendevano **entrambi a sinistra**, cioè nemmeno il
  vincolo funzionava.

Rimossi dal main xs (stato di partenza — id, posizione, vincoli, `imageHash` — stampato nel
commit prima della cancellazione, così è reversibile). Altezze invariate a **0**.

## Restano, per il cancello a sei controlli

1. **`bg-pattern-abstract-04`**: in Figma è dipinto, nel kit l'`<img>` corrispondente rende
   **0×0** a tutte le bande. A sm+ Figma lo tiene **940×470**, che è esattamente la misura
   di `.picture-pattern` — l'asset che `ASSET-GRAFICI.md` dà per **commentato via**, da non
   confondere con `bg-color-custom-0N` (4096×470), che è il gradiente vero. Da decidere
   misurando **da dove viene il viola** prima di togliere qualcosa.
2. Il contenuto della colonna di testo a xs: Figma **260** contro **274** del kit.
3. L'**affiancamento a scala 1** alle quattro larghezze.

---

# Giro 6 — il fondo dell'hero, e il primo affiancamento a scala 1

## Il gradiente: era il posto sbagliato, non il valore

L'affiancamento kit-contro-Figma a 1334 ha mostrato che **in Figma il viola copriva anche la
fascia dei puntini**, mentre nel kit finisce dove finisce la slide e i puntini stanno sul
bianco sotto.

Il modello del kit, misurato: ogni slide del carosello ha un `background-image` che è un
**gradiente SVG 4096×470** con nome parlante — slide 0 usa
`bg-gradient-7f00d9-580097.svg`, cioè `linearGradient` verticale con **due stop, `#7f00d9`
al 14% e `#580097` al 91%** — più un `background-color` sotto. Sta su
`.content-wrap.concept-b.content-bg`, che è **a piena larghezza** e alto quanto la slide.

Figma aveva invece un gradiente **a tre stop (0 / 50 / 100 %)** sulla **radice** del blocco,
alta 507 e quindi comprensiva della fascia puntini.

Corretto in tre passi, e i primi due erano sbagliati — vale la pena scriverli:

1. stop portati a 14% / 91%: giusto, ma non bastava;
2. gradiente spostato sul `container`: **sbagliato**, perché il container è largo 1164 e il
   viola del kit è a piena larghezza (1334). Preso e annullato;
3. creato uno strato `content-bg` — rettangolo `layoutPositioning: ABSOLUTE`, vincoli
   `STRETCH`/`MIN`, largo quanto il blocco e alto **quanto la slide** — sui **quattro main**
   di `hero-homepage`, con la vernice lasciata **per istanza** perché il fondo è editoriale
   di pagina.

> **Non si possono aggiungere figli a un'istanza**: `insertChild` risponde *«New parent is an
> instance»*. Lo strato decorativo va messo sul **main** — che qui è anche il tier giusto,
> perché le cinque pagine con questo hero lo condividono — e la vernice si sovrascrive
> sull'istanza.

**Esito misurato**: la banda viola finisce alla riga **577 in entrambi**, e i colori
combaciano ai due estremi (`127,0,217` in cima, `88,0,151` in fondo, ±1 sul canale verde).
Altezze invariate: **delta 0 alle quattro bande**.

## Il pattern NON era un difetto

`bg-pattern-abstract-04` sembrava un'immagine di troppo (nel kit l'`<img>` omonima rende
**0×0**). L'affiancamento dice il contrario: **i puntini e le volute ci sono in entrambi**.
Nel kit sono dentro l'asset della foto, in Figma sono un rettangolo a parte — due immagini
dove il kit ne ha una, ma la resa è la stessa. *Stavo per rimuovere una cosa giusta perché
il conteggio non tornava.*

## Che cosa l'affiancamento ha trovato, e resta aperto

1. **Le frecce del carosello** `‹ ›`: il kit le rende ai due bordi dell'hero, Figma a lg
   **non le ha**. ⚠ Da rileggere insieme alla rimozione dei due `controls` raster a xs
   (giro 5): lì erano duplicati dei chevron, ma a lg i chevron **mancano del tutto**.
2. **Il cerchio decorativo `#F4F8FF`** del fondo pagina: presente nel kit a sinistra sotto
   l'hero (campionato: `244,248,255` a x=10 e x=60, sparito a x=200), assente in Figma. È lo
   stesso `bg-poste-simple-01.svg` che la sessione precedente aveva aggiunto a `login`.
3. **I puntini del carosello** sono in posizione diversa (a y=600 il kit ha un puntino a
   x=400, Figma no).
4. **Il titolo va a capo in un punto diverso**: kit «PosteMobile. 100% Cool, / 300% Digital»,
   Figma «… 100% Cool, 300% / Digital» — la colonna del testo è più larga in Figma.

---

# Giro 7 — i controlli del carosello

Indicazione dell'utente: *«è uguale all'abstract intro concept B, ma con altezza fissa e
slider; i controlli dovrebbero appoggiare sulla fascia colorata (azzurra? vedi kit)»*.

## Dove sono i controlli nel kit, misurato

| | frecce `.slick-prev`/`.slick-next` | toggle autoplay | puntini |
|---|---|---|---|
| **414** | **sì** — box 8,514 e 370,514, 36×36 | 12,690 · 30×26 | 50,688 · 172×24 |
| **768** | **no** | 20,523 | 62,519 · 310×24 |
| **992 · 1024 · 1200** | **no** | — | — |
| **1334** | **sì** — box 8,310 e 1290,310 | 91,588 | 135,584 · 310×24 |

Le frecce esistono **solo a xs e sopra i 1200**: a sm e md il kit non le rende, ed è per
questo che a quelle bande Figma è già corretto. Sono `position: absolute` con `border-radius`
4 e fondo trasparente.

**L'inchiostro, non la scatola**: il chevron reso è **20×36**, centrato in `(29,5 · 327,5)` e
`(1303,5 · 327,5)` a lg, `(29,5 · 531,5)` e `(383,5 · 531,5)` a xs. La scatola dichiarata è
36×36 ma è area cliccabile: 16px di essa non dipingono nulla. I due rientri sono **17 a
sinistra e 18 a destra** a entrambe le bande.

## La fascia sotto l'hero: è azzurra, ma non è una fascia

Campionata a 1334 sotto la fine del viola (y=577): `#F4F8FF` (244,248,255) a x=0..250 a
y=580, x=0..170 a y=596, x=0..110 a y=612 — **un bordo curvo**, cioè il **cerchio decorativo**
di `bg-poste-simple-01.svg`, non una banda piena. Oltre x≈250 il fondo è bianco.

Quindi i controlli **appoggiano sull'azzurro solo all'estremità sinistra** (il toggle a x=91 e
i primi puntini), e sul bianco più a destra. ⚠ In Figma quel cerchio **non c'è**: è lo stesso
elemento che la sessione precedente aveva aggiunto a `login`. **Voce aperta.**

## Rifatte le frecce

Erano un unico gruppo `.atoms/carousel-arrows` largo 66 con i due bottoni **affiancati a 41px
di distanza** (solo sulla variante xs; a lg mancavano del tutto). Rifatte come **due istanze
separate**, una ancorata `MIN` a sinistra e una `MAX` a destra, con un bottone nascosto
ciascuna e i glifi portati a **bianco** (erano `#0047BB`; il kit li rende bianchi sul viola).

**Esito**: centri a **29,6 / 1303,6** a lg e **29,6 / 383,6** a xs, contro il kit
**29,5 / 1303,5** e **29,5 / 383,5**. Altezze invariate: **delta 0 alle quattro bande**.

> **I vincoli non si risolvono finché l'istanza non è riconciliata** — quarta volta in questa
> schermata, ma la prima su un *vincolo* invece che su un *sizing*. La freccia destra,
> ancorata `MAX`, restava alla `x` del main (1366) su un'istanza larga 1334, quindi finiva
> fuori e il ritaglio dell'hero la mangiava: **rendeva "assente" pur essendoci**. Un giro
> `FILL → FIXED → FILL` sulla radice dell'hero l'ha messa al suo posto. E prima ancora,
> `STRETCH` su un gruppo unico non aveva ridimensionato per la stessa ragione: ho cambiato
> modello quando il difetto era di riconciliazione.

> **`x` non è sovrascrivibile su un figlio d'istanza** (`«This property cannot be overridden
> in an instance»`): la posizione va messa sul **main**, e i vincoli fanno il resto.

> **Le tre varianti dell'atomo (`active = next | both | previous`) mostrano tutte e due i
> bottoni**: `active` è lo *stato*, non la visibilità. Per avere una freccia sola si nasconde
> il figlio — e nascondere un figlio **non restringe** il frame, che resta 66,4.

## Resta aperto

1. **Il glifo è più piccolo del kit**: reso **14×14** in Figma contro **20×36**. È
   dell'atomo `.atoms/carousel-arrows`, quindi vale ovunque sia usato.
2. **Il cerchio decorativo `#F4F8FF`** del fondo pagina, assente.
3. La **posizione dei puntini** e il **punto in cui il titolo va a capo**.
4. 📐 **Struttura, dall'utente**: questo hero *è* `hero/intro` **concept B** con altezza
   fissa e slider. Oggi è una famiglia separata (`hero-homepage`, 4 varianti `breakpoint`,
   5 pagine). Va valutata la riconduzione alla famiglia esistente — è un lavoro di modello,
   non di pixel, e va deciso prima di continuare a correggere `hero-homepage` pezzo per pezzo.

---

# Giro 8 — copiare da Concept B: fondo di pagina e titolo

Direttiva dell'utente: *«non dobbiamo ricondurre ma copiare»* — Concept B resta il **modello**,
`hero-homepage` resta una famiglia sua.

## Il cerchio decorativo: non andava costruito, andava acceso

`banner` ha `body class="pattern-simple-01"`, **la stessa di `login`**. Il componente
`.pattern/page-background` e il booleano `mostra-sfondo` su `layout/page-shell` esistevano già
dal giro `login`, spenti di default. Bastava accenderli sulle quattro bande.

Due cose sono venute dietro:

- il fondo dei frame di pagina era **bianco letterale**, mentre `login` lo ha legato a
  `color/gray/99` (`#FDFDFD`, il `body` del kit). Legato anche qui;
- accendendo lo sfondo il **render** è schizzato a **6000px** pur restando il frame a 866: lo
  strato è alto 6000 (l'SVG) e `banner` **non ritagliava la pagina**, dove `login` sì. Messo
  `clipsContent: true` sui quattro frame.

**Verifica**: il bordo del cerchio, riga per riga, kit contro Figma — `208/209 · 192/192 ·
150/151 · 122/122 · 75/75`.

> **Un componente già costruito non si cerca fra i difetti, si cerca fra le proprietà.** Avevo
> aperto la voce come «elemento assente»: era un booleano spento. *Prima di costruire, chiedi
> se qualcuno l'ha già costruito per un'altra schermata* — è la stessa lezione del token
> `row-space`, due giri fa.

## Il titolo: il corpo era sbagliato a lg, e il salto di tier lo nascondeva

Misurata la scala del kit su **cinque** larghezze, e confrontata con la pagina concept `b01`:

| | 414 | 768 | 1024 | 1200 | 1334 |
|---|---|---|---|---|---|
| `banner` hero `h2.h1` | 28/36 | 28/36 | 36/44 | **48/56** | **48/56** |
| `b01` `h1` | 28/**42** | 28/**42** | 36/44 | — | **48/56** |
| Figma, stile `component/abstract/hero-heading` | 28/36 | 28/36 | 36/44 | **36/44** ❌ | **36/44** ❌ |

**A md e lg le due pagine coincidono**, quindi lg era sbagliato per entrambe e la correzione
va alla sorgente. Il `fontSize` dello stile però pescava **direttamente dal semantico**
`semantic/typography/heading/size/extralarge` — un salto di tier, e correggerlo lì avrebbe
toccato ogni heading del file. Creato il token di componente che mancava,
**`component/abstract/hero-heading/font-size` = 28 · 28 · 36 · 48**, e legato lo stile a
quello; l'interlinea a lg da 44 a **56** sulla variabile di componente che già esisteva.

**Verifica sull'inchiostro**: la prima riga del titolo misura **571** in Figma contro **573**
nel kit, e va a capo nello stesso punto («PosteMobile. 100% Cool,»). Altezze di pagina
**invariate a delta 0** su tutte e quattro le bande — l'hero è a scatola fissa, quindi il
titolo più alto è assorbito dentro, come nel kit.

> **Il render può restare indietro sulla scrittura anche per due scatti.** Il nodo dichiarava
> 48/56 e lo screenshot continuava a mostrare 36: l'inchiostro della prima riga (541 contro i
> 573 attesi) era esattamente la firma del corpo vecchio. Sbloccato con lo stesso giro
> `FILL → FIXED → FILL` usato per i vincoli delle frecce. *Se una misura sul nodo e una sul
> pixel si contraddicono, prima di cercare un difetto forza la riconciliazione.*

## Passo 6 — l'affiancamento alle quattro bande, eseguito (09/08)

Il punto 4 era «l'affiancamento alle altre tre bande». Farlo ha trovato l'hero fuori posto
**a tutte e quattro**, e il conto lo dice — blocchi 8x8 diversi (`tools/gate/blocchi.py`,
soglia 12 su 255):

| banda | prima | dopo |
|---|---|---|
| xs 414 | 31,8 % | **9,62 %** |
| sm 768 | 29,7 % | **6,85 %** |
| md 1024 | 28,8 % | **4,96 %** |
| lg 1334 | 21,3 % | **4,92 %** |

Altezze **1008 · 793 · 866 · 866** (il kit al pixel), riempimenti immagine **2 · 2 · 2 · 2**.

### Lo scatto del kit non era riproducibile

Prima di correggere qualunque cosa: `scatta_pagine.mjs` fotografava **un fotogramma**. Le
bollicine di `.animation-objgroup` girano con `animate-DownUp 25s linear **infinite**` e
l'hero è uno slick in autoplay. Nuovo `--fermo`: animazioni e transizioni spente, carosello
sulla slide 0 **verificato** (se non ci va, lo script fallisce invece di scattare). A riposo
le bollicine stanno a `bottom: -180px`, cioè **fuori dalla banda** — ed è questo che rende
confrontabile un kit animato con un file di design statico.

> **L'ordine delle due operazioni non è indifferente.** Slick torna alla slide 0 ascoltando la
> fine della transizione: con `transition: none` già applicata non ci arriva mai, e a 414 lo
> scatto mostrava **un'altra offerta**. Prima il carosello, poi le animazioni.

> **E lo scroll muove l'hero.** `hero-h-scroll` reagisce allo scroll di pagina: il giro di
> scroll che serviva a caricare le immagini pigre lasciava il carosello sulla slide 1, e
> nessun numero di tentativi di `slickGoTo` lo riportava indietro. `loading = eager` via
> `addInitScript` **prima del parse** — il protocollo già a catalogo — toglie lo scroll e con
> lui il problema.

### Le sei correzioni dell'hero

Misure dal DOM sulle pagine di produzione, sonde in `scratchpad/gate-banner/probe-*.mjs`.

1. **`container` senza il padding verticale del kit.** `.content-wrap` ha `p 16/32`; in Figma
   la colonna di testo si centrava nella banda **intera** invece che nella scatola rientrata,
   e la differenza è esattamente `(32 − 16) / 2 = **8px** più in basso`, a ogni banda.
2. **A md il bottone era `Size=xs` (36).** Il kit dà `.btn` **52 da md**: la riga passa da 206
   a 222 e la colonna si alza di altri 8 — il **+17** misurato a md era la somma dei due.
3. **Gutter fra le due colonne 32 → 24** (12+12 del kit).
4. **Pattern e foto 16px più in basso** (a sm addirittura centrati sulla banda). Nel kit
   `picture` e `.picture-pattern` sono `position: absolute` **sulla banda**, non sulla colonna:
   a md·lg y `108..578` esatti, a xs ancorati al **fondo** (`410..680` su una banda `52..680`).
   E la x: il pattern parte dal bordo **esterno** della colonna (gutter incluso), la foto da
   quello **interno**, cioè +12.
5. **A md la foto era quella di lg.** Il kit partiziona `xs | sm-md | lg` e a md serve
   `content-abstract-sm-01.webp`, che è un ritaglio diverso (soggetto più piccolo, ghirigori
   arancioni). Da sola questa valeva **21,8 → 6,4 %**.
6. **Riga di xs** rifatta sulle misure del kit: pillola **54** (5 + 20 + 24 + 5, il bordo è
   `INSIDE` e non entra nel layout), nota `4 + 36`, CTA `8 + 36 + 8`, coda 8 → riga **186**.

> **Il pattern è più stretto del suo box a sm.** `.picture-pattern` è un `background-image`
> 940×470 disegnato con `background-size: auto <altezza>`: a sm l'altezza è 405, quindi
> l'inchiostro è **810×405** ancorato a sinistra dentro un box di 940. A xs `auto 270px` +
> `bottom center` dà **540×270** centrati in 880 — che è esattamente quello che fa un
> riempimento `FIT` su un rettangolo 880×270, e infatti xs era già giusto.

### L'header, per conseguenza

Il cancello non conosce confini di famiglia: l'header entra in `banner` come in tutte le altre
49 pagine. Correzioni sul set **2889:15493**, tutte verificate contro il DOM a 414·768·1024·1334.

- **I padding delle due righe erano scambiati.** Il kit dà alla fedbar `12` a sinistra e `6` a
  destra (il gruppo destro sborda di 6 oltre il padding del container, ed è la ragione scritta
  nella descrizione di `component/header/wrap/padding`), e alla navbar `6` su entrambi i lati
  (`margin: 0 -6` di `.navbar-wrap`). Figma aveva 6/6 sulla prima e 12/12 sulla seconda.
- **Gutter fra le voci di fedbar 4 → 8** (`margin: 0 4` per lato sui `li`) e padding 4 del
  gruppo `extended` tolto: le cinque voci sono ora a `97 · 179 · 305 · 406 · 515` contro un kit
  di `97 · 178,22 · 304,23 · 404,64 · 512,73`.
- **La voce di fedbar usava lo stile dei bottoni.** `component/button/label/md` porta
  interlinea **46**; il kit dà `16/26`. Il testo sbordava di **7,5px** sopra e sotto la sua
  scatola — è il difetto rilevato dalla riconciliazione dell'08/08 e rimasto senza diagnosi.
  Nuovo token `header/top-menu-item/line-height` = 26 e nuovo stile
  `component/header/top-menu-item`; la voce misura ora `0..44` con l'item a `3..41`, l'etichetta
  a `9..35` e la sottolineatura a `41..44`, cioè il kit.
- **Il bottone Menu passava alla forma estesa a md, il kit lo fa a sm.** Due domande diverse
  tenute da una coppia di token sola (`component/header/top/show-{collapsed,extended}-nav`):
  la fedbar si comprime a md, il bottone Menu **a sm**. A 768 Figma rendeva l'hamburger nudo
  dove il kit mostra cerchio giallo 32 + «Menu». Coppia dedicata
  `component/header/main/show-{collapsed,extended}-menu`.
- **A xs l'icona del menu non ha il padding 4**: `span.icon.icon-round-yellow` è 24×32 senza
  fondo, non 32×32. Toglierlo riporta l'hamburger da `20..37` a `16..33` contro il kit `15..32`.
- **Il gruppo cerca aveva 6 di padding destro invece di 10.** Il token
  `header/search/padding-right` = 10 esisteva **e non era applicato al main** (le istanze sì):
  il cerchio stava 4px a destra del suo posto a tutte e quattro le bande.
- `Area Personale` → **`Area personale`** (testo verbatim).

### Il residuo, e perché resta

- **Il rasterizzatore.** Il titolo dell'hero a lg accende 209 blocchi con picco 61 e
  l'affiancamento mostra due testi identici: stessa scatola, stesso a-capo, stessa posizione.
  È hinting, non geometria.
- **Il logo «Crescere sostenibili» del footer** è un **segnaposto dichiarato** nel nome del nodo
  («SEGNAPOSTO: logo assente in library»): la lacuna è già segnalata, il grigio è la forma
  corretta di tenerla visibile.
- **L'icona pausa del carosello.** Il kit rende due barre **piene** (glifo di font, `#0047BB`);
  la library ha **un solo** pause, `dettaglio/057a-pause-m`, ed è **contornato**. Cercato:
  nessun altro nell'intera library icone. È un buco di library da segnalare — e sostituirlo con
  un glifo disegnato qui violerebbe la regola sulle icone.
- **Il marchio a xs sta 5px più a destra** e le voci di fedbar accumulano ~3px di deriva per
  voce, perché le scatole del testo sono ~1px più strette di quelle del kit a parità di corpo.
  Rilievo, non ancora diagnosi.
- **Il bottone `button/text/on-light` è 26 dove l'icona è 24**: +1 per lato, che a xs porta
  l'hamburger a 38 contro i 36 del kit.

> **Un giro `FIXED → AUTO → FIXED` è sicuro su un asse solo.** Riconciliando l'header ho
> toccato **anche** `counterAxisSizingMode`, e su un frame orizzontale quello è l'**altezza**:
> passando per `AUTO` il valore memorizzato (64) si perde e il ritorno a `FIXED` congela
> l'altezza *huggata* (44). Le cinque varianti dell'header e le quattro pagine sono scese di 8
> e 20 pixel prima che me ne accorgessi. Ripristinato legando il container della navbar a
> `component/header/main/container-height` (52 xs / 64 sm+), che esisteva. *Il round-trip
> ricalcola l'asse che stai sbloccando e **cancella** quello che non stai guardando.*

## Passo 7 — chiaro e scuro, e gli asset dal documento (09/08)

Due direttive dell'utente: *«le slide possono essere con foreground chiaro o scuro a seconda
dello sfondo, sul kit trovi esempi sulle slide successive»* e *«per dimensioni e
posizionamento delle immagini fai riferimento alla documentazione in repo»*.

### Le cinque slide, misurate (`probe-slides.mjs`)

| slide | modo | sfondo | titolo · nota · pillola | bordo pillola | CTA | soggetto |
|---|---|---|---|---|---|---|
| 0 | **dark** | `bg-gradient-7f00d9-580097.svg` su `#0047BB` | `#FFFFFF` | `rgba(255,255,255,.5)` | bianco / testo `#0047BB` | `content-abstract-01` 580×470 |
| 1 | light | `bg-gradient-f4dec7-f3ebea.svg` su `#EEF0FF` | `#1A1C1E` | `rgba(0,0,0,.5)` | `#0047BB` / testo bianco | `…-limitless-06` |
| 2 | **dark** | `bg-gradient-636f92-424761.svg` | `#FFFFFF` | — | bianco / `#0047BB` | `…-limitless-07` |
| 3 | light | `bg-color-custom-02` = `bg-gradient-efb936-efd601.svg` | `#1A1C1E` | `rgba(0,0,0,.5)` | `#0047BB` / bianco | `…-limitless-02` |
| 4 | light | `bg-color-custom-05` = `bg-gradient-e2ebee-81bbe0.svg` | `#1A1C1E` | — | `#0047BB` / bianco | `…-promo-01` **938×470** |

> **Il nome del file dichiara il gradiente.** `bg-gradient-<stop1>-<stop2>.svg`: il fondo della
> slide 0 in Figma ha i due stop `#7f00d9@14%` e `#580097@91%`, cioè esattamente quelli scritti
> nel nome. È la conferma indipendente che i sei stili `component/hero/concept-b/bg-0N`
> dell'atto 132 e i `bg-color-custom-0N` sono **la stessa famiglia**, letta da due lati.

### Il modo non è un asse: era già tutto lì tranne una riga

Il meccanismo esiste da prima ed è la collection **`Theme`** (`light`|`dark`), com'era stato
deciso per `hero/intro`. I valori combaciano col kit al byte:

| token | light | dark | nel kit |
|---|---|---|---|
| `text` | `#1A1C1E` | `#FFFFFF` | titolo, nota, testo pillola |
| `display/border-translucent` | `rgba(0,0,0,.5)` | `rgba(255,255,255,.5)` | bordo pillola |
| `interaction/background` | `#0047BB` | `#FFFFFF` | fondo CTA |
| `interaction/label-on-fill` | `#FFFFFF` | `#0047BB` | testo CTA |

Pillole e CTA erano **già** legate. A non seguire il modo erano **titolo e nota**, legati a
`color/text/inverted` — un bianco fisso in `Semantic`. Ri-legati a `Theme/text` sui quattro
main: a `dark` il render è **identico al byte** (bianco = bianco), a `light` il titolo passa a
`#1A1C1E` e il bordo della pillola a nero al 50 %.

> **Un legame sbagliato che rende giusto è invisibile finché non cambi il modo.** `color/text/inverted`
> vale `#FFFFFF`, cioè esattamente quello che `Theme/text` dà a `dark`: sulle 24 istanze vive —
> tutte `dark`, perché tutte e cinque le pagine mostrano la slide 0 — il difetto non produceva
> **nessuna** differenza di pixel. Si vede solo chiedendo al componente una cosa che nessun
> consumatore gli chiedeva ancora.

**Anteprima** `anteprima — chiaro e scuro` **12982:38** (page Section, sezione Abstract, accanto
al set): due frame con il modo `Theme` fissato, perché un componente pilotato dai modi è
invisibile finché non se ne costruiscono le anteprime. Il fondo resta **editoriale per slide**:
allo scuro il gradiente viola della slide 0, al chiaro lo stile `bg-02` (giallo, slide 3 del kit).

### Gli asset, dal documento dell'agenzia

`ASSET-GRAFICI.md` (linea guida COM/Digital Media) dà per **Concept B** — e il Banner Carousel
*è* Concept B in sequenza — quattro asset:

| | @1x | area focus | origine |
|---|---|---|---|
| soggetto **XS** | `767×270` | alto-**centro** `345×243` | X 204 Y 0 (promo X 211) |
| soggetto **MD** | `580×470` | alto-**sinistra** `394×435` | X 0 Y 0 |
| soggetto **LG** | `580 (min) – 940 (max) × 470` | alto-**sinistra** `404×448` | X 0 Y 0 |
| **background** | `4096×470` svg | — | — |

Consegna **webp @2x sRGB**, soggetti trasparenti; con sfondo fotografico LG parte da **940** e
la focus XS da X 211. Verifica incrociata col DOM: `banner` usa 767×270 · 580×470 · 580×470,
cioè i tre soggetti del documento, e la slide 4 usa il **938×470** della variante fotografica.
**Le misure di Figma coincidono con entrambe le fonti** — nessuna correzione da fare, ma la
specifica non era scritta da nessuna parte sul componente: ora sta nella descrizione dei
quattro main.

> «L'immagine può estendersi a destra oltre la dimensione minima: l'extra verrà visualizzato
> alle dimensioni più larghe.» I tre soggetti **non sono tre creatività**: sono tre ritagli con
> la stessa focus area. È la ragione, mai scritta prima, della partizione `xs | sm-md | lg`.

## Passo 8 — gli slot dell'hero (09/08)

Direttiva dell'utente: **il contenitore delle pillole dev'essere uno slot, e così il
contenitore che fa scorrere le slide** (dove quelle non correnti sono nascoste).

**Pillole: fatto.** Su tutte e quattro le bande `pills` è ora **SLOT `Pillole`**, stessa
geometria di prima (743 · 410 · 444 · 542 di larghezza; 54 · 78 · 78 · 78 di altezza), figli
`FILL` + `layoutAlign: STRETCH`.

> **Gli override sopravvivono al cambio di contenitore.** Spostare le tre pillole da un FRAME
> a uno SLOT non ha perso nessuno dei sei testi sulle istanze di `banner` e `home`, e le
> altezze di pagina non si sono mosse: Figma li ritrova **per nome**, come già osservato per
> l'immagine di `hero/intro`. È la ragione per cui questa mossa è sicura e quella sotto no.

**Nastro delle slide: progettato, provato, annullato.** Su `lg` ho creato lo SLOT `Slide` con
dentro un frame `slide 1` che raccoglie `content-bg` e `container`. Rompe due cose insieme:
lo **slot non si ridimensiona con l'istanza** (resta 1409 su una pagina da 1334) e il
`container` perde i **1164 centrati** diventando largo quanto la banda. Ripristinato prendendo
la variante `md` come riferimento — è il modo giusto di annullare una ristrutturazione: non
ricordarsi i valori, ma copiarli dal gemello rimasto intatto. Verificato: `banner` e `home`
tornate a 866 · 1008 · 6651 col container a 85..1249.

Va rifatto come passo dedicato: serve decidere **dove sta il fondo** (oggi `content-bg` è
editoriale per pagina e vive fuori dal contenuto, ma una slide se lo porta dietro) e verificare
le **20 istanze**, non una.

### La combinazione delle pillole appartiene agli abstract

Rilievo dell'utente: *«questa combinazione coi pills dovrebbe stare fra gli abstract, ad
alimentare sia questo che le intro»*. **È giusto, e la famiglia esiste già**:
`.building-blocks/abstract-advantage` **12415:18271**, `template` (base · elenco · elenco-np ·
tabella · boxed) × `breakpoint`, 20 varianti, costruita il 07/08 per lo slot `Advantage` di
`hero/intro`. Il suo `template=boxed` ha **esattamente** i tre figli della `row` del carosello:
`Box` (le pillole) + `nota-wrap` + `btn-container`.

Cioè: la `row` dell'hero del carosello **duplica** una famiglia che sta già fra gli abstract, e
lo slot `Pillole` appena creato è il posto sbagliato dove attaccarla — il punto d'innesto
giusto è **una `row` che sia un'istanza di `abstract-advantage`**, la stessa che alimenta le
intro. Un solo posto dove correggere, per tutt'e due i consumatori.

**Perché non l'ho fatto in questo giro**: le altezze non coincidono ancora —
`abstract-advantage/boxed` misura 204 · 198 · 230 a xs · sm · md, la `row` del carosello
186 · 206 · 222. La differenza non è un errore di una delle due, è il **padding del guscio**,
che `ASSET-GRAFICI.md` dà diverso fra i due contesti (`24/0/16/0` nell'intro di scheda,
`16/0/32/0` nella slide del carosello): va tolto dal blocco advantage e lasciato al guscio
prima di poterli unificare. Passo dedicato, con le due famiglie misurate insieme.

## Passo 9 — le frecce, e la larghezza che nessun JS restringe (09/08)

Rilievo dell'utente: *«le frecce non hanno l'aspetto che hanno nel kit: sono una doppia
freccia bianca e nera, non hanno bordo blu»*. **Vero, e su tutti e tre i punti.**

Il kit non usa un glifo vettoriale: usa una **sprite PNG**,
`ico-campaign-arrow.png` **136×104** con fondo trasparente, in una scatola di `2.25rem` =
**36×36**, `background-size: auto` e `background-position: left` / `right` (`core.css:7138-7153`).
Dentro la finestra da 36 si vede **una V nera e la stessa V bianca sfalsata di ~5,25**, e
l'ombra nera sta sempre **dal lato in cui la V punta**: a sinistra nero a `7,25..27,75` e
bianco a `12,5..32`, a destra bianco a `4..24` e nero a `8..29`. Nessun bordo: la regola
`::before { border: none }` c'è **due volte**, anche su `:hover`.

E la posizione: `left: 0.5rem` / `right: 0.5rem` → **8px dal bordo della banda**, non 20, e la
scatola è **36**, non 20. In Figma erano un chevron bianco singolo con contorno blu, 20 largo,
a 20px dal bordo: rifatte come due VECTOR (ombra + chevron) con tratto 3 in una scatola 36
ritagliante, a 8px dai bordi. Verificate contro il kit a lg: `8..44` e `1290..1326`.

> **`x` non è sovrascrivibile su un figlio d'istanza**, e un vincolo `MAX` non si ricalcola da
> solo: dopo aver spostato la freccia sul main, 5 istanze su 22 tenevano la `x` vecchia e
> `dx.x = …` rispondeva *«This property cannot be overridden in an instance»*. Le sblocca un
> giro **`layoutSizingHorizontal` FILL↔FIXED** sull'istanza — cioè far *ridimensionare* il
> genitore, che è l'unico evento che rivaluta i vincoli.

**La larghezza dei contenuti: nessun JS la restringe.** L'ipotesi era ragionevole ma la misura
dice di no. `slickOptMap` (`poste-it.js:401-430`) imposta `appendArrows: '.hero-arrows'` e
nient'altro; `createHeroProg` tocca solo i puntini; in `poste-it.js` e `utilita.js` non c'è
nessuna scrittura di `width`/`css` su `.hero-h-scroll`, `.abstract-wrap` o `.container`. Il
controllo positivo è che il `.container` dell'hero misura **1164 a lg e 964 a md**, cioè
esattamente il Bootstrap standard delle pagine **senza** carosello. A non sovrapporsi ci
pensa la geometria: a lg le frecce stanno a `8..44` e `1290..1326`, il container a `85..1249`
— **fuori** da entrambi i lati; a xs il container è fluido e le frecce ci finiscono sopra, ma
alla **y dell'immagine** (514..550), non del testo (86..360).

## Passo 10 — la tavola Abstract riordinata per tier (09/08)

Direttiva dell'utente: *«carousel e intro sono simili ma diverse, e devono essere presentate
alla stessa maniera. Metterei sopra gli esempi, poi, ben separati, componenti, bb, atomi»*.

La LEGENDA della tavola nomina già cinque tipi — COMPONENTE, BUILDING BLOCK, ATOMO,
ANTEPRIMA, ESEMPIO/DOC — e `intro-concept` li usa nella forma `blocco — TIPO · nome`. **Il
carosello no**: stava come set nudo più una colonna di anteprima a parte. Ora segue la stessa
convenzione (`blocco — COMPONENTE · hero-homepage (carousel)`,
`blocco — ANTEPRIMA · hero-homepage — chiaro e scuro`) e la fila è **ordinata per tier**:
legenda → anteprime → componenti → building block. Cancello della tavola ripassato: margine 80
sui quattro lati, pagina da (0,0), gutter 200, zero sovrapposizioni, zero materiale sciolto.

**Resta da fare, ed è la parte grossa**: `intro-concept` è una colonna **mista** — dentro ha 6
blocchi ANTEPRIMA, 1 COMPONENTE e 2 ESEMPIO/DOC impilati insieme. Finché quei blocchi non
vengono estratti e portati nel tier corrispondente, la separazione è vera al primo livello e
non al secondo. Serve un giro dedicato che smonti quella colonna, e conviene farlo insieme
all'unificazione con `abstract-advantage` già annotata: sono lo stesso riordino.

### Segnaposto nel componente, immagine vera negli esempi — **eseguito**

Direttiva dell'utente: *«nei componenti metterei un placeholder, negli esempi l'immagine che
c'e'»*. È la regola giusta e coerente con quella già scritta sulle icone: **l'asset editoriale
è contenuto di pagina, il componente deve dichiarare il buco** — come fa il footer col nodo
chiamato «SEGNAPOSTO: logo assente in library».

Hash reali da riapplicare, per variante (rilevati prima di toccare qualunque cosa):

| variante | rettangolo | hash |
|---|---|---|
| xs | `content-abstract-xs-01` | `f72f1cb752391eec…` |
| sm | `content-abstract-sm-01` | `9e36eddebd2a119a…` |
| md | `content-abstract-sm-01` | `9e36eddebd2a119a…` |
| lg | `content-abstract-01` | `2c7a069d9e1a1fb4…` |

**L'ordine di esecuzione non è indifferente**: prima si scrive l'immagine vera come *override*
su ognuna delle 22 istanze, poi si mette il segnaposto sul main. Al contrario, fra le due
scritture tutte e 20 le pagine mostrerebbero il segnaposto.

**Eseguito**: 20 frame di pagina con l'immagine fissata come override, poi i 4 main portati al
segnaposto. La foto del componente è ora un rettangolo grigio `#E2E2E6` chiamato
`SEGNAPOSTO — soggetto Concept B, <misure> · focus <ancoraggio> (l'immagine e' contenuto di
pagina)`: **la specifica dell'agenzia sta nel nome del nodo**, dove la si legge senza aprire
un documento. Le due anteprime chiaro/scuro tengono l'immagine vera, perché sono esempi.

> **Le istanze non si raggiungono partendo dalle istanze.** `getInstancesAsync()` ne restituisce
> 22 ma una ricorsione su `children` da lì trova la foto in **2 casi su 22**: gli hero di pagina
> vivono dentro lo slot `Contenuto` di `layout/page-shell`, ed è lo stesso muro per cui
> `findAll` non attraversa gli SLOT. Partendo invece dai **frame di pagina** la stessa
> ricorsione li trova tutti e 20. *Quando una discesa non arriva, cambia il punto di partenza
> prima di cambiare il metodo.*

> **L'ordine ha protetto il lavoro.** Prima l'immagine vera come override su tutte le pagine,
> poi il segnaposto sul main: fra le due scritture non c'è stato nessun istante in cui una
> pagina mostrasse il grigio. Al contrario sarebbero state 20 pagine sbagliate per il tempo
> che passa fra due chiamate.

## Aperto

1. **Il glifo delle frecce**: il kit rende un chevron **20×36** (`.slick-prev-icon`, 36×36 con
   `font-size: 32`), la library ne ha uno **quadrato** che a 24 rende 14×14. Portare la scatola
   a 36 avvicina la larghezza ma non l'altezza: **è un buco di library**, da segnalare, non da
   ridisegnare qui.
2. **Toggle e puntini**: il kit li mette a x=91 e x=135 a lg (12 e 50 a xs); l'atomo
   `.atoms/carousel-b` sta a 109 e li porta entrambi. Va riposizionato sul main.
3. **Interlinea a xs·sm**: lo stile dà 36, che è giusto per `banner` e **sbagliato per le pagine
   concept** (42). Due consumatori dello stesso stile che vogliono valori diversi — è una
   collisione vera, non un errore: va sciolta scegliendo se separare lo stile.
4. ~~L'affiancamento alle altre tre bande.~~ **Fatto il 09/08** — v. «Passo 6» sopra.

---

## Passo 11 — i controlli del carosello, e la fedbar di `banner md` (12/08)

Ripresa col cancello visivo rifatto da zero (gli scatti del kit sono gitignored e il
container era fresco). **Blocchi 8×8 diversi: 9,62 / 6,85 / 4,96 / 4,92 % → 7,19 / 5,51 /
3,91 / 4,16 %**, altezze `1008 · 793 · 866 · 866` invariate.

### Prima di tutto: la base di misura era sbagliata, e in modo invisibile

`scatta_pagine.mjs` misurava `document.documentElement.scrollHeight`, che **si aggancia
all'altezza del viewport**: con la finestra alta 1000, ogni pagina più corta di 1000
misurava **1000**. `banner` risultava `1008 · 1000 · 1000 · 1000`. Il numero è plausibile,
è costante fra le bande — cioè **indistinguibile da una pagina che non rifluisce** — ed è
la base su cui si sceglie la schermata successiva. Corretto: il fondo è il bordo inferiore
più basso fra i figli del `body`; `docScroll` resta nel dump per rendere leggibile la
differenza. Base nuova in `scratchpad/ciclo-schermate/`.

### Sonda nuova: `tools/gate/sonda_dom.mjs`

Le sonde esistenti (`hero-kit.mjs`, `misura_forma.mjs`) **scorrono la pagina**, che su
questo kit muove `hero-h-scroll` e collassa la CTA dell'hero. La sonda generica porta il
protocollo giusto una volta sola: `loading = eager` via `addInitScript` *prima* del parse,
niente scroll, carosello fissato **e verificato**, animazioni spente **dopo** il carosello.
Un selettore che non trova nulla restituisce `{nessuno:true}` — un silenzio è un dato.

### I controlli del carosello: quattro fratelli, quattro ricette diverse

Il kit mette la pausa a `x = 12 · 20 · 32 · 91` — `left:12px` a xs (`core.css:7302`), poi
`calc(50% - 364|470|576px)` (`:7348`, `:7399`, `:7115`) risolti sui viewport, cioè
**12 · 20 · 42 · 91** — e i puntini sempre a `bordo del contenuto + 38`.

| | xs | sm | md | lg |
|---|---|---|---|---|
| kit pausa / puntini | 12 / 50 | **20 / 62** | 42 / 80 | **91 / 135** |
| Figma, prima | 12 / 50 ✓ | **0 / 42** | 42 / 80 ✓ | **0 / 44** |
| `padding-bottom` radice | 37 | 0 | 0 | 0 |
| carosello assoluto | ✓ | ✗ | ✓ | ✗ |
| `Slide` nel flusso | ✓ | ✓ | **✗** | ✓ |

Cinque varianti, cinque ricette. Unificate: **`Slide` nel flusso + `paddingBottom: 37`
sulla radice + carosello `ABSOLUTE` ancorato `MIN/MAX`**. Il 37 non è un numero nuovo — è
la costante del kit (`+6` slide `+30` margine carosello `+1` controls) che xs e md già
portavano. Le altezze dei quattro main sono passate da `665 · 437 · 507 · 494` a
**`665 · 442 · 507 · 507`**, cioè il kit, senza toccare un'altezza a mano.

Esito su **20 combinazioni** (le 5 pagine che condividono l'hero × 4 bande): pausa e
puntini alla `x` del kit in tutte e venti.

> **Quando i quattro fratelli portano quattro ricette, la ricetta giusta è quella che rende
> superflui i numeri.** Non ho scelto fra 437 e 442: ho messo il `padding` che il kit
> dichiara e l'altezza è uscita da sé, uguale al kit su tutte e quattro le bande.

### Il main `md` era un ghost, con quattro pagine sopra

`hero-homepage/md` **`5030:123470`** ha `parent: null` — è un ghost — e serviva **4 pagine
vive** (`banner`, `landing`, `premium`, `milano-cortina`) a md, mentre la variante viva
`breakpoint=md` **`13181:6107`** ne aveva **una sola** (`home`). Il set ha anche una quinta
variante, `breakpoint=sm-wide` **`13182:118956`**, a zero istanze.

Le 4 istanze sono state ripuntate con `swapComponent` sulla variante viva: **altezze di
pagina invariate su tutte e quattro** e `imageHash` degli override conservati
(`bg-pattern-abstract-04`, `content-abstract-sm-01`). Il ghost è ora a **0 istanze**.

> **`getInstancesAsync()` conta due volte lo stesso nodo** quando questo vive nello slot di
> un'istanza: lo elenca col suo id proprio *e* col percorso `I…;…`. «Otto istanze» erano
> **quattro consumatori**. Prima di dimensionare un lavoro sul numero di istanze, chiedi
> quante sono le *pagine*.

> **`layoutPositioning` non è sovrascrivibile su un'istanza** (`in set_layoutPositioning:
> This property cannot be overridden in an instance: stack-positioning`). Un carosello che
> resta `AUTO` dopo che il main è passato ad `ABSOLUTE` non è un override da togliere: è
> **un altro main**.

### La fedbar di `banner md`, e un censimento che ha smentito il sospetto

L'affiancamento mostrava il badge «TG Poste» **4,5px più in alto** del kit (Figma 5..30,
kit 9..35 in una fedbar alta 44). Il badge non era il difetto: a md l'intero `container`
della fedbar era **alto 36 invece di 44** e `HUG` invece di `FILL`, e le due `row`
dell'header erano **`HUG` a 964** invece di `FILL` a 1024 — cioè il fondo giallo e quello
azzurro si fermavano 24px prima del bordo destro. Residuo del giro
`FIXED → AUTO → FIXED` del 09/08, che era stato riparato sulla navbar e non sulla fedbar.

Censito su **tutti e 200 i frame di pagina**: **62 «anomali», 61 falsi positivi** — pagine
senza fedbar, dove il primo figlio dell'header è la navbar (52 a xs, 64 da sm). Il difetto
vero era **uno solo**.

> **Un censimento che accusa un terzo della popolazione sta descrivendo il suo predicato,
> non il file.** «Il primo figlio dell'header è la fedbar» è vero solo dove la fedbar c'è —
> e la metà delle pagine (privata, form, login, landing) non ce l'ha. Il valore del
> censimento non è stato trovare i 62: è stato ridurli a 1.

### Restano aperte, e sono le stesse di prima

1. **Il glifo delle frecce** e **l'icona pausa piena**: buchi di library, da segnalare.
2. **Le voci di fedbar accumulano ~3px di deriva per voce** (bande `y 8..39` e `y 56..95`
   ancora accese a md e lg). Rilievo, non ancora diagnosi.
3. `heading/large` (l'intestazione dell'intro delle schede prodotto) è **28/42 a tutte e
   quattro le bande**, dove il kit dà `28/42 · 28/42 · 36/44 · 48/56` — non è un difetto di
   `banner` (il cui titolo è su `component/abstract/hero-heading` ed è **giusto** alle
   quattro bande) ma delle **11 pagine concept**. Aperto lì.

### Chiuse, e non erano difetti

- **La colonna di testo a xs**: era in backlog a «Figma 260 contro kit 274». Misurata oggi:
  `title` 72 + gap 16 + `abstract-advantage` 186 = **274**, dentro una colonna di 310 con
  18+18 di margine — cioè il kit al pixel. Chiusa dai giri precedenti e mai ri-misurata.
- **`bg-pattern-abstract-04`**: già dichiarato non-difetto al passo 5, la voce era rimasta
  aperta in `PIANO-CONSEGNA.md` §2.6.

---

## Passo 5 — la lettura regione per regione (12/08)

Blocchi 8×8 diversi **7,19 / 5,51 / 3,91 / 4,16 %**, altezze `1008 · 793 · 866 · 866`.
Regioni lette con `tools/gate/regioni.py` a **xs** e **lg**.

**A xs** le sei regioni più forti sono: il marchio «Posteitaliane» (vettore remoto), la riga
di copyright, due ritagli della **foto** (differenza morbida, picco 20-22: uno scostamento di
un paio di pixel nel crop) e il **chevron** della freccia — che è il buco di library già
dichiarato: il kit rende un glifo 20×36, la library ne ha uno quadrato.

**A lg** le prime due sono un difetto vero, e nuovo.

### Le azioni della fedbar hanno il corpo dei bottoni

«Assistenza» e «Area personale» rendono **14/30** in Figma dove il kit dà **16/32 peso 600**
(`.fedbar-object .obj-label` / `.navbar-object .obj-label`, misurato dal DOM a 1334: 93,38 e
125,16 di larghezza contro i 75 e 103 di Figma).

La causa non è un valore sbagliato: quelle etichette sono **istanze di
`button/text/on-light`**, e quindi portano `component/button/label/xs`. Nel kit
`.fedbar-object` è un **`<a>`**, non un `.btn`.

> **Nel main dell'header l'etichetta non esiste.** I due bottoni della fedbar mostrano solo
> l'icona: il testo compare unicamente sulle istanze di pagina, dove la property `Label Text`
> è valorizzata e il booleano acceso. Per questo il primo censimento sul set ha risposto
> «zero nodi» — ed è lo stesso muro di `skipInvisibleInstanceChildren`. *Un censimento sul
> main non vede ciò che solo l'istanza accende.*

Creato lo stile **`component/header/top-menu-action`** (16/32 Semi Bold) con l'ancora nel kit
nella descrizione — ma **non applicato**, e va detto chiaramente: applicarlo richiede di
decidere prima *di che famiglia* è l'azione di fedbar. Le tre strade, in ordine di correttezza:

1. **rifare `.atom/top-menu-action`** — l'atomo *esisteva* ed è stato ritirato il 01/08 con la
   motivazione «zero istanze vive»; è la ragione per cui oggi l'header usa un bottone al suo
   posto. È il modello giusto (`<a>` con icona e label), e va ricostruito, non riesumato;
2. sovrascrivere lo stile del testo sulle 100 istanze di pagina — funziona e non è un tier;
3. cambiare `component/button/label/xs` — rompe ogni bottone del file.

Finché non è decisa, lo stile resta **dichiarato e non usato**: è la forma onesta di un
bersaglio misurato che aspetta una scelta di modello, e la descrizione lo dice.

---

## Passo 5 completo, alle quattro bande (12/08) — chiusa

Blocchi 8×8 diversi **7,27 / 5,49 / 3,80 / 4,20 %**, altezze `1008 · 793 · 866 · 866`
(il kit al pixel), immagini 2 · 2 · 2 · 2.

### L'unico difetto vero: la CTA dell'hero, e perché era congelata

La regione più forte a **tutte e quattro le bande** era la CTA «Acquista online», con una
somma cinque volte la seconda. Non era un colore né una posizione: era la **larghezza**.

| banda | kit | Figma prima | Figma dopo |
|---|---|---|---|
| xs · sm | 146,59 × 36 | **130** | 147 |
| md · lg | 169,55 × 52 | **130** | 170 |

Dentro il bottone la catena era `radice HUG 130 › wrap FILL 128 › wrap FILL 96 › label HUG
**120**`: l'etichetta era **più larga del suo wrap**. Il 130 è la larghezza del main, e
l'istanza non l'aveva mai ricalcolata dopo l'override dell'etichetta.

> **Un `wrap` `FILL` dentro una radice `HUG` non può far crescere la radice.** Figma tratta
> il FILL come «prendi quello che resta»: se non resta niente da distribuire il valore
> rimane quello che era, e siccome è plausibile non sembra un blocco. Il bottone quindi
> **non segue mai la propria etichetta**: funziona finché qualcuno gli impone una larghezza.

Corretto **nel main**, non sulle istanze: il `wrap` esterno passa a **HUG** nelle 48 varianti
delle tre famiglie bottone. La centratura quando il bottone *è* stirato non si perde, perché
la radice ha già `primaryAxisAlignItems: CENTER` — verificato su `form-01` xs, dove le tre
CTA espanse restano 390 con le label a 119/119 e 165/165. Le quattro CTA di `banner` si sono
sbloccate **tutte insieme**, senza toccare una sola istanza.

### Le regioni superstiti, una per una

| banda | regioni lette | esito |
|---|---|---|
| xs | marchio · piede ×2 · foto hero ×2 | vettore remoto (1-2px), testo, ricampionamento |
| sm | marchio · «Area personale» · voce fedbar · piede · foto hero | idem |
| md | marchio · piede · «Area personale» · TG Poste · «Chi siamo» | idem |
| lg | 14 regioni: fedbar ×6, marchio, titolo hero ×3, piede ×2, freccia, puntini | v. sotto |

- **Il marchio «Posteitaliane»**: kit `x417..606 y64..88`, Figma `x415..606 y63..87` — 2px più
  largo, 1px più in alto. Geometria interna di un vettore remoto.
- **La foto dell'hero** non è spostata: cercando il miglior allineamento su ±8px in entrambe
  le direzioni il minimo è **dx=0 dy=0**. È ricampionamento, e il picco basso (20-22, il più
  basso delle cinque) lo conferma.
- **La freccia del carosello** è lo **stesso asset** in entrambi — chevron 20×36 con la sua
  ombra nera — spostato di **1px** a sinistra in Figma.
- **Il titolo dell'hero** accende blocchi per hinting, già dichiarato il 09/08.

> **Uno scarto visto non è uno scarto misurato, e stavolta l'errore è caduto due volte dallo
> stesso lato.** Guardando i ritagli avrei giurato che il marchio fosse 4px più in basso (è
> 1) e che a lg la freccia in Figma **non ci fosse** (ci sono 331 pixel non-viola contro i
> 334 del kit: c'è, ed è la stessa).

### Un residuo che il protocollo `--fermo` non può chiudere

Il **puntino attivo del carosello** è riempito per circa **metà** nel kit e per **un terzo**
in Figma. Nel kit quel riempimento è la barra di avanzamento dell'autoplay di slick: è un
**fotogramma di una transizione**, e `--fermo` la congela nel punto in cui si trova quando
spegne le animazioni. Non è riproducibile per costruzione: lo scatto misura l'istante, non la
resa. Dichiarato qui; la proporzione in Figma è una convenzione di disegno, non un valore
misurabile dal kit.
