# Schermata `cerca-mappa-risultati` — apertura (16/08)

Prima aperta della fascia col form dopo `cerca-risultati`. **Σ 940**, delta
**−97 / +355 / +347 / −141** (kit 1948,02 · 1470,02 · 1650,02 · 1670,02).

## La pagina è un blocco solo, e la testa combacia già

Il kit ha **un unico** `main > .content` (`display-pop`), quindi tutto il delta di pagina è
dentro. Dentro, due righe:

| | kit xs · sm · md · lg | Figma | Δ |
|---|---|---|---|
| **riga 1** — `row.mt-4.mt-sm-6.mb-1.mb-sm-3` (titolo + searchbar) | 186 · 214 · 216 · 236 | 186 · 214 · 216 · 236 | **0 · 0 · 0 · 0** |
| **riga 2** — `row.row-space` (filtri + risultati) | 1069,02 · 649,02 · 665,02 · 665,02 | 988 · 1020 · 1036 · 548 | **−81 · +371 · +371 · −117** |

> **Il blocco è uno e le righe sono due: la scomposizione costa una sonda e dimezza il
> problema.** La riga della ricerca è già esatta a tutte e quattro le bande — 236 a lg
> compreso, dove il titolo è `h2.h1.content-heading` (48/56) e non tocca la rampa cross.
> Tutto il lavoro sta nella seconda riga.

## La firma della seconda riga

Figma rende **1020 a sm e 1036 a md**, cioè quasi lo stesso valore di xs (988), mentre il kit
scende a **649/665**. E a lg Figma è **548** contro 665.

L'ipotesi da verificare per prima — non ancora provata — è che le card dei risultati
(`col-sm-6 col-md-6`, `panel panel-cards`) **non rifluiscano a due colonne da sm** in Figma e
restino impilate come a xs; a lg invece manca qualcosa, perché 548 è più corto del kit.

⚠ Da capire prima di toccare: il kit dà `col-md-10 col-md-push-1 col-structure p-0`, e la
colonna misura **41,02 a sm** contro **665,02 a md e lg**, con la riga a 649/665 in entrambi i
casi. Cioè a sm la colonna **non contiene** l'altezza della riga e da md sì: c'è una regola su
`.col-structure` (o un float che esce) che cambia chi porta l'altezza. Va letta
(`CSS.getMatchedStylesForNode`) prima di modellare, perché decide se in Figma la struttura è
una colonna o due.

## Fatti del kit già misurati, da non ri-derivare

- `.row.row-space` ha `margin-top` **16 · 16 · 24 · 24** — è l'utility di 53 file, già
  modellata da `component/main/row-space/margin-top`.
- La riga 1 porta `mt-4 mt-sm-6 mb-1 mb-sm-3`; in Figma è resa col `paddingBottom` del frame
  riga (4 a xs, 16 da sm) e il `paddingBottom: 40` del blocco.
- Il titolo è `h2.h1.content-heading text-center mb-lg-3`: **28 · 28 · 36 · 48** — la rampa
  `.h1`, non quella cross, ed è per questo che la riga 1 è già a delta 0.

## La seconda riga, scomposta — e l'aritmetica chiude a tutte e quattro le bande (16/08)

Il kit compone la riga 2 in tre pezzi, e i tre numeri tornano esatti:

```
riga 2 = barra filtri 41,02  +  40 (mt-6)  +  griglia dei risultati
xs 1069,02 = 41,02 + 40 + 988      sm 649,02 = 41,02 + 40 + 568
md  665,02 = 41,02 + 40 + 584      lg 665,02 = 41,02 + 40 + 584
```

La **barra filtri** (`.container-slider-search`) è **41,02 a tutte e quattro le bande**; la
**griglia** (`.row.row-space.mt-6`) è l'unica cosa che riflette: 4 card impilate a xs
(252 · 210 · 252 · 210), **2×2 da sm** (`col-sm-6 col-md-6`, float left) con card 284 a sm e
292 a md·lg.

In Figma la riga 2 misura 988 · 1020 · 1036 · 548, **e non contiene né la barra filtri né i
40**. Da qui i due difetti, che spiegano il delta al centesimo:

| | xs | sm | md | lg |
|---|---|---|---|---|
| barra filtri + `mt-6` assenti | −81,02 | −81,02 | −81,02 | −81,02 |
| griglia che non riflette | 0 | +452 | +452 | −36 |
| **totale** | **−81,02** | **+370,98** | **+370,98** | **−117,02** |
| osservato | −81 | +371 | +371 | −117 |

> **Due difetti che si sommano con segni diversi sembrano quattro difetti.** Il delta di
> pagina cambiava segno fra le bande (−97 · +355 · +347 · −141) e la lettura ovvia era «quattro
> problemi»: sono **due**, uno costante e uno che dipende dal riflusso, e la prova che sono
> quelli è che la somma torna a tutte e quattro le bande insieme.

## Cosa serve, misurato

1. **La barra filtri**, che in Figma non c'è. È `.container-slider-search`, alta **41,02**
   costante, con due elementi `pull-left` di larghezza dichiarata **per banda chiusa** in
   `assets-da/app/cerca/css/cerca.css` — non in `core.css`:

   | | xs (360-767) | sm (768-991) | md (992-1199) | lg (1200+) |
   |---|---|---|---|---|
   | `.content-filter-button` | **110** (`6.875rem`), margini 10/10 | **100**, ml **50** mr 10 | **100**, ml 0 mr 10 | **100**, ml 0 mr 10 |
   | `.content-filter-slider` | `calc(100% − 137)` | **515** (`32.1875rem`) | **680** (`42.5rem`) | **850** (`53.125rem`) |

   ⚠ Sono **bande chiuse** (`min-width … and max-width …`): non cascatano, quindi ognuna va
   letta per sé — è la trappola già scritta per `core.css`.
2. **Il riflusso della griglia**: `col-sm-6 col-md-6` con `float: left`, cioè in Figma
   `HORIZONTAL` + `WRAP` + `minWidth`, con la colonna a **372 · 401,67 · 485** e la card a
   **348 · 377,67 · 461**. A xs impilata, a piena larghezza.
3. **Il `−36` residuo a lg**: la griglia del kit è 584 a md **e** a lg, Figma 548 a lg. Da
   rimisurare dopo il riflusso: potrebbe sciogliersi da sé.

## Un falso indizio, chiuso subito

`cerca.css` dichiara `.map { height: 21.875rem }` (350px) **solo** nella banda xs, e sembrava
la chiave del delta. Nella pagina renderizzata **non esiste nessun `.map`**: la regola è per
`cerca-mappa`, che condivide il foglio d'app. *Un foglio di stile per applicazione descrive
più pagine di quella che stai misurando.*

## Correzione alla diagnosi, e tre difetti corretti (16/08)

⚠ **La barra filtri NON manca** — c'è, ed è alta **36** dove il kit dà **41,02**. La riga sopra
(«non contiene né la barra né i 40») era sbagliata: aveva l'aritmetica giusta e la causa
sbagliata. La scomposizione vera, riletta dentro lo slot:

| | kit | Figma (prima) | Δ |
|---|---|---|---|
| barra filtri `.container-slider-search` | **41,02** costante | 36 costante | −5,02 |
| stacco fra barra e griglia (`mt-6`) | **40** costante | 16 · 16 · 24 · 24 (il `.row-space`) | −24 · −24 · −16 · −16 |
| griglia dei risultati | 988 · 568 · 584 · 584 | 920 · 952 · 952 · 464 | −68 · +384 · +368 · −120 |

E la somma torna a tutte e quattro le bande: **−97 · +355 · +347 · −141**, il delta di pagina.

**Σ 940 → 432,06**, delta **−73 / −109 / −125 / −125**. Tre correzioni:

1. **`mt-6` vale 40 e batte `.row-space`.** Nella riga dei risultati convivono `row-space`
   (16·16·24·24) e `mt-6` (40): vince l'utility. Legato a `utility/spacing/6`.
2. **`col-md-10` si applicava a tutte le bande.** Lo stesso difetto di `banner`: la colonna
   misurava 620 a sm dove il kit la dà **piena**. Legata a
   `tech/grid/width/content/col-md-10`, che è già l'alias per modo (col-12 a xs·sm, col-10 da
   md). Le larghezze escono ora **390 · 720 · 779 · 946**.
3. **Il riflusso della griglia.** Le quattro card erano **461 FIXED** a ogni banda — la misura
   di lg — quindi a sm ne entrava una per riga e a md/lg due per caso. Portate a `FILL` con
   **`minWidth: 330`**, che è l'unico intervallo che dà 1 per riga a xs e 2 da sm:
   `3m + 48 > 970` (lg) → `m > 307,33`; `2m + 24 ≤ 720` (sm) → `m ≤ 348`. Larghezze risultanti
   **390 · 348 · 377,5 · 461** contro il kit **390 · 348 · 377,67 · 461**.

> **Un `FILL` senza `minWidth` in una riga `WRAP` non impila: distribuisce.** Messe le card a
> `FILL` e basta, a xs sono andate **quattro affiancate a 79,5** e a lg tre più una. Il
> `minWidth` non è un dettaglio di rifinitura: **è il carrier del riflusso**, e va calcolato
> come intervallo dalle larghezze di tutte le bande insieme, non scelto.

## Cosa resta, misurato

Delta residuo **−73 / −109 / −125 / −125**, e le cause sono due:

- **barra filtri, −5,02 costante**: il kit la fa `3 + 35 + 3` — `padding: .1875rem 0` su
  `.content-filter-button` e `.slick-list` (`cerca.css:44`) attorno a un `.btn-filter-search`
  alto **35**. Figma ha un bottone da 36 senza il padding.
- **altezza delle card, il resto**: Figma le rende **220**, il kit **260 da sm** e
  **252 · 210 · 252 · 210 a xs**. Due fatti distinti:
  1. a xs due card su quattro hanno **40 in più** di contenuto (Figma le fa tutte 212);
  2. da sm interviene l'**equalizzazione JS** (`cards-content equalize-3`, e a xs è spenta —
     è il comportamento già documentato): tutte e quattro salgono al massimo, **260**. In
     Figma si riproduce con `layoutSizingVertical: 'FILL'` sui figli, ma con `WRAP` pareggia
     **per riga** — qui 2×2 con contenuto uguale, quindi equivalente.

Il passo successivo è misurare il contenuto delle quattro card del kit e capire i 40 mancanti,
poi accendere l'equalizzazione da sm.

## Chiusa il 16/08 — Σ 432 → **0,06**, e le due cause erano quelle scritte

Delta **−0,0156 alle quattro bande** (Figma 1948 · 1470 · 1650 · 1670 contro il kit
1948,0156 · 1470,0156 · 1650,0156 · 1670,0156): il residuo è **un numero solo**, lo 0,02
della riga inline del track slick, dichiarato nella descrizione di
`component/search-filter/padding-y`. Cancello: base rigenerata, **187 bande su 196 ferme**,
le 18 schermate già chiuse tutte immobili. Le uniche righe mosse sono le quattro di questa
schermata (+73 / +109 / +125 / +125); altre cinque differiscono di ≤0,04 e sono **precisione**
— la base precedente le aveva salvate a due decimali.

### 1. La barra filtri: `3 + 35 + 3`, e non 36

Il kit la fa con due regole di **`assets-da/app/cerca/css/cerca.css`**, non di `core.css`:
`.btn-filter-search { height: 2.1875rem }` (**35**, `:10-13`) e
`.slick-slider .slick-list, .content-filter-button { padding: 0.1875rem 0 }` (**3**, `:43-46`).
Figma aveva un bottone `Size=xs` da 36 e nessun padding. Creati due token con l'ancora in
descrizione — `component/search-filter/padding-y` (alias a `spacing/padding/compact-block`) e
`component/search-filter/button-height` = 35 — e applicati alle quattro bande: barra **41**
ovunque.

> **La stessa regola dichiara `margin-top: .375rem`, che il kit non rende**: il bottone sta a
> 3px dal bordo, cioè al solo padding. Scritto nella descrizione del token, perché chi rilegge
> il CSS lo troverebbe e lo aggiungerebbe.

### 2. Le card: la cascata dice che la famiglia era già quella giusta

Il markup dà **`class="panel panel-cards"` nuda** — 8 occorrenze in tutto il kit, **tutte su
questa pagina** — mentre la famiglia Figma `Card/simple/default` ha per ancora
`.panel-cards-default:not(…)`. Sembrava un componente da costruire. Non lo era:

> **`.panel-cards .panel-footer` (`core.css:9057`) fa già esattamente ciò che fa
> `.panel-cards-default .panel-footer` (`:9402`)** — `padding: 0`, fondo trasparente, niente
> bordo, raggio 0 — e tutte le altre regole `-default` chiedono una classe in più
> (`mode-center`, `-icon`, `-news`, `-call`). Le due forme **rendono identiche**, quindi la
> famiglia giusta era quella che c'era già, e il `:not()` dell'ancora esclude i **fratelli**,
> non la forma base. *Quando due classi modellano lo stesso elemento, guarda la regola in cui
> una vince: qui non ne vince nessuna, perché dicono la stessa cosa.*

Estesa con la convenzione che la famiglia usa già (`has CTA`, aggiunto il 07/08): due
BOOLEAN **di default `false`** — `has tag` (la riga `p.mb-3` col chip distanza) e
`has second line` (il secondo `<p>`) — più la TEXT property `p2`. Le 4 varianti restano
204 · 220 · 204 · 220: **un booleano spento non costa niente**, ed è la ragione per cui
187 bande non si muovono.

**I 42px che mancavano non erano «40 di contenuto in più».** Le card 1 e 3 hanno un
`<p class="mb-3">` con dentro `<span class="tag tag-info fs-extrasmall distance">`: il
paragrafo misura **26** (line box inline: il chip è 24 dentro una riga 16/24) e il margine
**16**. 26 + 16 = 42, che è esattamente lo scarto fra 252 e 210.

L'aritmetica della card, che torna a tutte e quattro le bande:

```
card = 2 (bordo) + padding wrap (16 xs / 24 sm+) ×2
     + heading 36 + 8
     + [tag 24 + 18]            ← 18 = mb-3 16 + 2 di line box
     + riga1 24 + 8 + riga2 24 + 24   ← 24 = mb-4 di .cards-content
     + [8 + footer 36 + (8 a xs)]     ← 8 = margin-top del .btn (core.css:9118)
xs alta 252 · xs bassa 210 · sm+ 260 (equalizzate)
```

Footer: `Size=xs` sul bottone (**36**, non i 52 di `Size=default` — lo stesso difetto di
`cerca`), CTA circolare via `swapComponent` su `button/icon/on-light` `Type=primary, Size=xs`
(**30×30**), riga a `SPACE_BETWEEN` perché nel kit la CTA è `pull-right`. Padding del gruppo:
`component/button/margin-top` (8, creato) sopra e `component/button/group/margin` (8/0/0/0)
sotto — la main tiene 16 perché somma `mt-2` + il margine del `.btn`, e **qui il `.btn-container`
è nudo**.

Riga: `counterAxisSpacing` **e** `paddingBottom` legati a `component/card/margin-bottom`
(16 · 24 · 32 · 32, creato). Il padding inferiore serve perché **il margine dell'ultima riga
conta**: `.row` ha il clearfix di Bootstrap. Righe risultanti **988 · 568 · 584 · 584**, il kit
al pixel.

### 3. Il titolo, e il pop che non arriva

`h3.h2.cards-text-heading` è **24/36 bold a tutte e quattro le bande**, lg compreso, benché il
blocco sia `display-pop`. La ragione sta nel selettore: `/* Pop generic */` (`core.css:14393`)
elenca **`.panel-cards-detailed`, `.panel-cards-detailed-bg`, `.panel-cards-default-call`,
`.panel-cards-trendy` e `.main-pills`** — e basta. `.panel-cards` non c'è.

> **In Figma il pin `Typography Variant = pop` sta sul blocco, cioè è più largo del selettore
> del kit.** Il rimedio non è un nuovo stile piatto: è pinnare `default` sulla **riga** delle
> card, che è esattamente ciò che il kit dice («qui dentro il pop non si applica»), e usare
> `heading/medium`, che la rampa ce l'ha già. Il nome del nodo lo dichiara.

### 4. L'equalizzazione, e il collasso che l'ha insegnata

Da sm il kit pareggia le card con `equalize-3` (a xs è spenta). In Figma si chiede col
`layoutSizingVertical: 'FILL'` sui figli — ma applicato a **tutte e quattro** le card la riga
è collassata a 109,5.

> **In una riga `WRAP`, se ogni figlio è `FILL` sul counter axis, niente definisce l'altezza
> della linea.** Il `FILL` va **solo sulle card corte**: la più alta deve restare `HUG`, perché
> è lei a dettare la misura. Ed è anche il modello fedele — l'equalizzazione JS scrive
> `min-height` pari al **massimo delle altezze naturali**, cioè deriva il numero dalla card che
> non è stata toccata. Catena: istanza → `wrap` → `panel` → `p`, così lo slack finisce nel
> contenuto e il footer resta in basso, come nel kit.

L'esperimento che l'ha isolato è quello canonico di questo file: **una leva alla volta su una
card sola**, rileggendo dopo ognuna.

## Il cancello visivo, e i tre residui che nessuna altezza poteva vedere

Blocchi 8×8: **9,09 / 7,88 / 6,98 / 6,01 %**. Affiancando a scala 1 sono emerse tre cose a
**delta di altezza zero**. Una chiusa, due nominate e misurate.

**Chiusa — la pista delle chip non ritagliava.** `.content-filter-slider` ha larghezza **fissa
e per banda chiusa** (`cerca.css`: sm `32.1875rem` = 515, md `42.5rem` = 680, lg `53.125rem`
= 850; a xs `calc(100% − 137)`, cioè fluida) e **taglia** le chip che non entrano. In Figma era
`HUG` — 577,5 dentro un contenitore da 390, cioè uno sbordamento visibile senza bisogno del
kit. Creato `component/search-filter/track-width` (legato da sm; a xs il portatore è il `FILL`,
e la descrizione lo dice) + `clipsContent`. Ora Figma taglia «Cassette P» esattamente come il
kit.

**Aperta 1 — le frecce slick.** Esistono al **solo sm**: a xs `prev` è a `x = −81` (fuori
schermo) e `next` è `display:none`; a **md e lg non stanno proprio nel DOM** (le chip entrano
nella pista). Misure pronte, da `accessible-slick-theme.css:188-280`: bottone **36×36**,
raggio 36, fondo e bordo trasparenti, `top: -43px` + `translate(0,-50%)`; il cerchio visibile è
lo pseudo `::before`, **70% × 70% = 25,2**, inset 15% (5,4), bordo **1px #0047BB**, raggio 16,
`z-index: -1`; da disabilitato il cerchio è **pieno #E2E2E6 con bordo #E2E2E6** e l'icona va a
`opacity: 0.33`. Posizioni a sm: `prev` **x=22**, `next` **x=708** (contenitore x=12, w=744).
È anche la ragione del `margin-left: 50` del bottone «Filtri» a sm — fa posto alla freccia,
che è assoluta.

**Aperta 2 — la spunta della chip selezionata sta dal lato sbagliato.** Il kit la mette **in
coda** all'etichetta (spunta semplice); `.atom/button-group/chip/multiple` la mette **in testa**
e col glifo cerchiato. È un difetto **dell'atomo**, non di questa schermata: va misurato sui
suoi consumatori e corretto in un giro suo.

**Aperta 3 — i 24px di gutter della barra filtri.** La colonna della barra è
`col-md-10 col-md-push-1 col-structure **p-0**` (riga 106 del markup), quindi **è larga quanto
il box del container**: 414 · 744 · 803,33 · 970. Figma la lega a
`tech/grid/width/content/col-md-10` e rende 390 · 720 · 779 · 946 — la differenza è **il gutter
pair**, ed è la stessa distinzione fra le due famiglie `tech/grid/width/{container,content}`.

> **Legare il clamp non basta, e non è il carrier.** Il `maxWidth` non decide la larghezza: la
> decide il `padding 12/12` del `container` a monte. Modellare `p-0` chiede di spostare quel
> gutter dal contenitore alle **altre** righe (la ricetta di `vol-01`) — cioè una scrittura su
> una main condivisa, non un legame. Per questo è dichiarata e non fatta.
>
> Nota che la riga delle **card** invece è giusta: sta dentro un `col-sm-12` annidato dentro la
> colonna `p-0`, quindi il gutter torna e la sua larghezza è la famiglia `content`
> (390 · 720 · 779 · 946). Le due righe hanno la stessa classe e **due famiglie diverse**, ed è
> corretto.

---

## Richiusa il 26/08 — Σ 79,94 → **0**, e le tre voci aperte chiuse tutte

**1948 · 1470 · 1650 · 1670**, il kit al pixel alle quattro bande. Diff a blocchi 8×8
**13,99 / 9,36 / 9,68 / 8,55 % → 9,14 / 7,24 / 7,02 / 5,75 %**, e le **200 altezze ferme a
555.644,8827 alla cifra** per tutto il giro visivo: nessuno dei difetti sotto era visibile a
un cancello numerico.

### Passo 0 — il commento aperto, e la risposta è «nessuna modifica»

Thread `1895653929` «non sfuma?», sulla pista delle chip. Misurato dal DOM alle quattro
larghezze: su **questa** pagina la sfumatura non deve esserci, e a spegnerla è il kit. Il
wrapper porta `content-slider-item-selected`, e `cerca.css:89-92` fa
`.content-slider-item-selected .slick-scroll-filter::before, ::after { display: none }` —
senza media query, quindi a tutte e quattro le bande. La gemella `cerca-mappa`, che quella
classe non ce l'ha, sfuma davvero (`::after` 40×35, gradiente 90°, spento a xs da
`cerca.css:104-109`) e Figma la modella già. Risposto sul thread.

> **Un «manca» misurato su una pagina sola è una domanda sul selettore, non sul componente.**
> Le due pagine condividono la pista e differiscono per una classe sull'antenato: senza
> guardare *quale* delle due si sta misurando, la stessa osservazione produce due verdetti
> opposti.

### Il numero: 16 volte lo stesso `paddingTop`

Tutto il delta stava nel footer delle card. Il `button-group` aveva `paddingTop: 16` dove il
kit dà **8**: `.panel-footer > .btn-container.clearfix` **non porta nessuna utility `mt-*`**,
quindi l'unico contributo è il `margin-top: 8` del `.btn` (`core.css:9118`). Applicato ai 16
gruppi (4 card × 4 bande): −80 sulla base, e nessun'altra pagina si è mossa.

### Aperta 1 — le frecce slick: già chiuse

Il render a sm le mostra su tutti e due i lati, con la disabilitata grigia a sinistra e
l'attiva a destra, alla stessa `y` del kit.

### Aperta 2 — il lato della spunta: era un asse che mancava, e la famiglia era un'altra

Il difetto era vero e la voce aperta indicava **la famiglia sbagliata**. Le chip di questa
pagina sono `.atom/button-group/chip/multiple`, non `/single`: le due famiglie modellano il
**tipo di input**, e il kit le separa esattamente lì —
`.switch input[type=checkbox]:checked + .lever::after` (`core.css:5881`) è scopata al
**checkbox**, quindi sul radio il ✓ non compare mai. Il modello Figma era giusto in
intenzione e la descrizione di `single` lo dichiarava già.

> **Ho corretto la famiglia sbagliata prima di quella giusta, e la ragione è che ho scelto per
> NOME.** Ho censito le classi del kit, ho cercato «chip» in Figma, ho trovato `single` e ci ho
> costruito due varianti. A dirmi l'errore non è stato il kit ma il **nodo della pagina**: le
> sue istanze non appartenevano a quel set. È la regola già scritta — *la famiglia giusta la
> decide la cascata, non il nome* — nella forma in cui costa di più, perché il set sbagliato
> accetta la scrittura senza protestare. Le due varianti sono state rimosse (zero istanze).

Il difetto vero: nel kit il lato del ✓ è la classe **`.switch-right`**, cioè un modificatore
**del componente** e non uno stato, e in Figma non aveva carrier. L'asse `Checked` esisteva già
— con **un solo valore** (`false` su `single`, `false|true` su `multiple`), che è la firma nota
della property che non pilota niente. Esteso a **`false | left | right`**:

| valore | ancora | padding del lever | ✓ |
|---|---|---|---|
| `left` | `.switch input[type=checkbox]:checked + .lever` (`core.css:5881-5896`) | `2 / 20 / 2 / 55,5` | `::after` 24×24 a `left: 20, top: 4` |
| `right` | `.switch.switch-right …` (`core.css:5899-5907`) | `2 / 55,5 / 2 / 20` | a `right: 20`, `left: auto` |

Rinominare `true` → `left` non ha mosso nessuna istanza (l'id della variante non cambia), e
`right` è nato per clone **invertendo l'ordine dei figli**: il modello Figma tiene il ✓ **nel
flusso** con `gap 11,5`, e `20 + 24 + 11,5 = 55,5` è la stessa aritmetica del padding del kit —
nessun numero nuovo, nessun nodo assoluto. Le 4 istanze della pagina puntate su `right`; le 6
istanze `left` altrove non si sono mosse. Template Code Connect aggiornato: `Checked` mappa tre
valori ed emette `switch-right` **solo** per `right` (prima lo emetteva sempre, che è falso per
la demo, dove il kit usa entrambe le forme).

**Censimento del kit che ha deciso la forma** (tutte le pagine, esclusi gli artefatti
`__*.html`): `.switch` checkbox `:checked` **2** (solo la demo `pills-light-genericform-otherelements`);
`.switch-right` checkbox `:checked` **2** (demo + questa pagina, l'unica di produzione);
`.switch` radio `:checked` **2** (demo, nessun ✓); `.switch-round` radio `:checked` **2**
(`carte`, `conti`, nessun ✓). Il ✓ **non varia col breakpoint** — misurato a 414/768/1024/1200,
padding `2/55,5/2/20` e `::after` 24 a `right: 20` identici.

### Aperta 3 — il gutter della barra filtri: chiuso

`col-md-10 col-md-push-1 p-0` era legata a `content/col-md-10` e portava il push **due volte**
(`counterAxisAlignItems: CENTER` *più* un `paddingLeft` legato). Riportata a `MIN` +
`container/col-md-10` + `paddingLeft` su `tech/grid/width/container/col-md-push-1`, col gutter
12/12 rimesso sulla riga **interna** delle card. Card x/w a `12/390 · 24/348 · 122/377,5 ·
127/461` contro il kit `12/390 · 24/348 · 122,3/377,7 · 127/461`.

### Il cancello visivo, e il grassetto che nessuna altezza vedeva

- **La CTA delle card**: `Type=primary` con l'etichetta di default «Button» dove il kit dà
  `.btn.btn-xs.btn-secondary` «Dettaglio» — contorno, non pieno.
- **Il `+` tondo mancava**: il kit ha un secondo `<a class="btn btn-cta btn-xs btn-primary
  pull-right">` con `019a-plus-m`. Aggiunto alla main `simple/default` dietro un BOOLEAN nuovo
  `has icon CTA`, **default `false`**, così le altre 56 istanze della famiglia non si muovono;
  acceso sulle 16 di questa pagina, con lo slot `Bottoni` a `SPACE_BETWEEN`.
- **`<strong>Abbigliamento</strong>`** (righe 176, 220, 267, 311 del markup) era regolare in
  Figma su tutti e 16 i TEXT. Corretto con `setRangeFontName`.

> **Lo scostamento separa «testo diverso» da «testo spostato», e qui ha diviso il lavoro in
> due.** Sulle regioni residue a xs il minimo restava a `dx=0, dy=0` con diff medio **62** e
> **39** — cioè contenuto, ed era il grassetto; su un'altra `dy=+1` dimezzava la differenza
> (18 → 7,8), cioè rasterizzazione. Senza quel controllo le tre regioni si leggono tutte come
> «antialiasing» oppure tutte come difetti.

> ⚠ **Un render preso subito dopo una scrittura può fotografare un layout a metà assestamento
> — e quel PNG finisce in cache.** Dopo lo scambio delle chip il render mostrava **due spunte e
> il testo doppiato**, con la terza chip sovrapposta alla seconda, mentre l'API dava già la
> geometria pulita (x `0 / 182 / 424,5`, gap 8, nessuna sovrapposizione). Due richieste con
> `maxDimension` diverso hanno restituito lo **stesso md5**. Si scioglie con il round-trip di
> `counterAxisSizingMode` sul contenitore più un tocco in sola lettura del sottoalbero, e poi
> serve un `maxDimension` mai usato. *Un PNG incoerente con la geometria che l'API dichiara non
> è un difetto del file: è un fotogramma.*

### Residui dichiarati

Il **logo «Crescere sostenibili» del footer** è il rettangolo grigio **voluto** (censura del
marchio deprecato, decisione dell'utente del 26/08): è la regione più grossa del diff a tutte
e quattro le bande e non va colmata. Tutto il resto è antialiasing di testo e il pavimento
noto dell'arrotondamento delle scatole dei TEXT (chip 174 contro 173,42, 234,5 contro 233,75).
