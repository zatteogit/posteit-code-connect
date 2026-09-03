# Schermata `cerca-spedizioni` — apertura (16/08)

Scelta da `classifica.py --form` sulla base appena rigenerata (checksum **532.293,4715**,
nulla mosso dalla chiusura di `bacheca`). **Σ 2265,28**, delta
**−1203,64 / −356,55 / −364,55 / −340,55** (kit 6430,6406 · 4459,5469 · 4423,5469 · 4425,5469).

## Quattro blocchi, e l'aritmetica chiude a tutte e quattro le bande

Il kit ha **quattro** `main > .content` e Figma pure — la struttura è giusta. I margini del kit
sono il `paddingBottom` in Figma, quindi il confronto è (h + margine) contro (h con padding):

| blocco | kit xs · sm · md · lg | Figma xs · sm · md · lg | Δ |
|---|---|---|---|
| 1 ricerca (`display-pop`) | 202 · 238 · 248 · 268 | 202 · 238 · 248 · 268 | **0 · 0 · 0 · 0** |
| **2 tracking (`#content-main`)** | **3456 · 2532 · 2572 · 2548** | 2532 · 2216 · 2208 · 2208 | **−924 · −316 · −364 · −340** |
| 3 multiwrap (`bg-cyan`, `mb-6`) | 821,64 · 460,55 · 420,55 · 426,55 | 550 · 436 · 404 · 410 | −271,64 · −24,55 · −16,55 · −16,55 |
| 4 link utili | 1314 · 678 · 478 · 478 | 1306 · 662 · 494 · 494 | −8 · −16 · **+16** · **+16** |

Somma: −1203,64 · −356,55 · −364,55 · −340,55, cioè il delta di pagina. **Il blocco 1 è già a
delta 0 a tutte e quattro le bande**; il blocco 2 vale l'**80 %** del problema.

## Il blocco 2, scomposto fino alla singola pillola

Nel kit il blocco 2 è `col-xs-12.col-structure` con **due** `.row.row-space` (ognuna con
`margin-top` 16 a xs / 24 da sm):

```
xs  3440 = 16 + 2219 + 16 + 1189        lg  2516 = 24 + 1562 + 24 + 906
```

La seconda riga ha tre `col-sm-12` (588 · 185 · 368 a xs; 393 · 233 · 280 a lg). In Figma c'è
**un frame solo** con `paddingTop` 16/24, `gap` 16, un `p.fs-large` e otto `main-pills`.

Le otto pillole, kit contro Figma:

| pillola | kit xs · sm · md · lg | Figma xs · lg | Δ xs · lg |
|---|---|---|---|
| In Consegna | 407 · 270 · 270 · 270 | 246 · 238 | −161 · −32 |
| In Transito | 407 · 270 · 270 · 270 | 246 · 238 | −161 · −32 |
| Presa in carico | 406 · 270 · 270 · 270 | 246 · 238 | −160 · −32 |
| Consegnata | 411 · 270 · 270 · 270 | 246 · 238 | −165 · −32 |
| Restituita al mittente | 436 · 318 · 270 · 270 | 270 · 238 | −166 · −32 |
| richiesta informazioni | 588 · 385 · 385 · 361 | 498 · 364 | −90 · **+3** |
| Informazioni sulle spedizioni | 185 · 201 · 201 · 201 | 176 · 192 | −9 · −9 |
| Aiutaci a migliorare | 368 · 248 · 248 · 248 | 388 · 250 | **+20** · +2 |

> **La firma è netta: le prime cinque pillole sono corte di 32 esatti da sm in su.** Cinque
> pillole × 32 = 160, ed è quasi tutto il delta di lg (−340 meno le code delle altre tre e
> quella delle righe). *Un delta identico su cinque elementi consecutivi è un difetto solo,
> non cinque.*

> **A xs il regime cambia**: le stesse cinque pillole passano da 270 a **407-436**, cioè
> rifluiscono, e lo scarto sale a ~160 ciascuna. Prima di modellare va misurato **cosa** cresce
> dentro — non è detto che sia la stessa causa dei 32 di lg.

⚠ Da guardare per prime, perché cambiano il conto: la quinta pillola è **318 a sm e 270 da md**
(le altre quattro sono 270 ovunque), e la sesta scende a **361 a lg** da 385 — due riflussi
diversi dentro lo stesso gruppo. E `Aiutaci a migliorare` è l'unica **più alta** in Figma
(+20 a xs): un difetto di segno opposto in mezzo agli altri.

## La pillola, scomposta fino in fondo — e sono CINQUE difetti, non uno

Composizione della prima pillola («In Consegna»), kit contro Figma. Le due colonne di sinistra
sono misurate dal DOM, la terza è la differenza:

| pezzo | kit lg | Figma lg | Δ | causa |
|---|---|---|---|---|
| titolo (`col-sm-12.mb-3`) | 24 | 20 | −4 | il testo rende **16/24**; in Figma il TEXT è 20 |
| gap (`mb-3`) | 16 | 16 | 0 | ✓ |
| riga centrale | **144** | **112** | **−32** | vedi sotto |
| gap (`mb-3 mb-sm-1`) | **4** | 16 | **+12** | è `mb-sm-1` da sm, non `mb-3` |
| bottone (`col-sm-12`) | 32 | 24 | −8 | il `.btn` porta `margin-bottom: 8` |
| **contenuto** | **220** | **188** | **−32** | |

E la riga centrale:

| | kit | Figma | Δ |
|---|---|---|---|
| `col-sm-9` | 128 | 112 | −16 |
| — gap `progress` → `p` | **16** | 8 | −8 |
| — margine finale del `p` | **8** | 0 | −8 |
| `mb-3` della `col-sm-9` | **16** | 0 | −16 |
| `col-sm-3` (illustrazione) | **125** | 24 (segnaposto) | non guida a lg |

`(128 + 16) = 144` contro 112: **−32**, che chiude il conto della pillola.

> **A lg l'illustrazione non guida, a xs sì — ed è lì che il difetto esplode.** A lg la riga è
> `max(144, 125)` e i 125 dell'immagine sono coperti dalla colonna di testo; a xs le due colonne
> si impilano e la riga diventa `160 + 125 = 285` contro i 136 di Figma. Lo stesso segnaposto da
> 24×24 costa **0 a lg e 149 a xs**. *Un elemento che non guida a una banda non è un elemento
> che non conta: conta all'altra.*

Verifica del conto a xs: `24 + 16 + 285 + 16 + 32 = 373` (kit) contro `20 + 16 + 136 + 16 + 24 = 212`
(Figma) → **−161**, cioè esattamente lo scarto misurato sulla pillola. E il secondo gap a xs è
**16 in entrambi**, perché la classe è `mb-3 mb-sm-1`: sbagliato solo da sm.

## L'illustrazione: la pista in `SEGNALAZIONE-LIBRARY.md` era negativa

Il kit usa cinque `ico-cloud-tracking-*` (`in-consegna`, `in-transito`, `presa-in-carico`,
`consegnata`, `riconsegna`) da **193×125**. La segnalazione portava una pista da riverificare —
«`Badge-Reactive/Spedizioni` è pubblicata, probabile che uno sia adatto». **Verificata, e non lo
è**: il set esiste, si importa, e le sue 19 varianti sono badge di *servizio* quadrati **80×80**
(`ico-reactive-Spedisci`, `-Ricevi`, `-postel`…), nessuna delle quali è uno **stato**. Buco
confermato e documentato in `SEGNALAZIONE-LIBRARY.md` §7.

> Nel frattempo il segnaposto va portato alla **scatola giusta** (193×125): il buco è nel
> *glifo*, non nella geometria, e lasciarlo a 24×24 fa sbagliare l'altezza di otto pillole su
> quattro bande.

## Cosa manca ancora, prima di toccare


1. L'altezza kit del `p.fs-large` che apre il blocco (la sonda non l'ha agganciato: il
   selettore va scopato meglio). In Figma è **56 a xs e 28 a lg**.
2. Se le altre sette pillole hanno la **stessa** scomposizione: la sesta e l'ottava hanno
   scarti di segno e taglia diversi (+3 e +2 a lg, −90 e +20 a xs), quindi almeno una ha una
   causa in più o in meno.
3. Il blocco 3 e il blocco 4 non sono ancora scomposti: valgono insieme
   −279,64 / −40,55 / −0,55 / −0,55 e il blocco 4 **cambia segno** fra sm e md (−16 → +16),
   che è di solito la firma di un riflusso modellato alla banda sbagliata.


## Le cinque pillole di tracking, chiuse (16/08) — Σ 2265,28 → 956,28

Delta **−1203,64 / −356,55 / −204,55 / −180,55 → −398,64 / −172,55 / −204,55 / −180,55**.
Cancello: **192 bande su 196 ferme**, e la variazione del totale (**+1309**) coincide alla
cifra con quella della sola `cerca-spedizioni` — nulla d'altro si è mosso.

Le cinque pillole rendono ora **270 · 270 · 270 · 270 · 270** a md e lg (il kit al pixel) e
**407 · 407 · 407 · 407 · 431** a xs contro 407 · 407 · 406 · 411 · 436. I cinque difetti
misurati sono diventati cinque scritture, ognuna col nome del nodo che porta la causa:

| difetto | portatore in Figma |
|---|---|
| titolo 20 → 24 | stile `body/medium/regular` (il `.kind` è **16/24**, non 14/20) |
| stacco dopo la riga: 16 → 4 da sm | `itemSpacing` del wrap = 4, **più** `paddingTop: 12` sulla riga, così il primo stacco resta 16 |
| bottone 24 → 32 | `paddingBottom: 8` del **wrap** (il `margin-bottom` del `.btn`, che resta dentro) |
| gap `progress` → `p`: 8 → 16 | `paddingTop: 8` sul frame `p` (8 del gap + 8) |
| `mb-3` della `col-sm-9` | `paddingBottom: 16` della riga (da sm); **a xs è il gap fra le due colonne** |

> **Due stacchi diversi in un auto-layout con un solo `itemSpacing` si fanno col gap PICCOLO
> più un padding sul figlio grande.** Il kit dà 16 dopo il titolo e 4 dopo la riga centrale (è
> `mb-3 mb-sm-1`): gap 4 e `paddingTop: 12` sulla riga danno 16 e 4. Il contrario — gap 16 e un
> padding negativo — non esiste.

> **Lo stesso `margin-bottom` di un `<p>` cade dentro o fuori a seconda che la colonna
> galleggi.** Da sm la `col-sm-9` è floated, quindi il margine resta e la colonna misura 128;
> a xs non galleggia, il margine esce e **collassa col `mb-3`** (max(8,16) = 16), quindi la
> colonna misura 144 e i 16 diventano il gap fra le due colonne impilate. È lo stesso
> meccanismo dell'`h1` di `bacheca`, in un altro punto.

> **Un `FILL` orizzontale su un figlio ne porta con sé uno verticale, e in un genitore che
> hugga collassa.** Messa la `col-sm-9` a `FILL` per la larghezza, è diventata alta **1**: la
> riga rendeva 136 invece di 285. Due correzioni, non una — `layoutSizingVertical = 'HUG'` sul
> figlio **e** `primaryAxisSizingMode = 'AUTO'` sulla riga, che era rimasta `FIXED` a 136.

**Residui dichiarati a xs**: le pillole 3, 4 e 5 rendono 407 · 407 · 431 contro 406 · 411 · 436.
Sono differenze di **contenuto** — il testo va a capo in un punto diverso perché le stringhe non
coincidono — non di modello.

## Cosa resta

| | xs | sm | md | lg |
|---|---|---|---|---|
| blocco 2, il resto (pillole 6·7·8 + `p.fs-large` + gli stacchi delle due `.row`) | −119 | −132 | −204 | −180 |
| blocco 3 (multiwrap) | −271,64 | −24,55 | −16,55 | −16,55 |
| blocco 4 (link utili) | −8 | −16 | **+16** | **+16** |

Le tre pillole restanti hanno **forme diverse** fra loro e da quelle di tracking (misurate: la
sesta è due `col-sm-12` di 134+177 a lg e 260+270 a xs; la settima non ha colonne a quel
livello; l'ottava ha una `col-xs-12` da 44), quindi vanno aperte una per una. Il blocco 4
**cambia segno** fra sm e md, la firma consueta di un riflusso modellato alla banda sbagliata.

## I blocchi 3 e 4 chiusi (16/08) — Σ 956,28 → 638,28

Delta **−398,64 / −172,55 / −204,55 / −180,55 → −120,64 / −132,55 / −204,55 / −180,55**.
Cancello: **194 bande su 196 ferme**, e le due mosse sono `cerca-spedizioni` stessa.

| blocco | kit xs · sm · md · lg | Figma dopo | Δ |
|---|---|---|---|
| 1 ricerca | 202 · 238 · 248 · 268 | idem | **0** |
| 2 tracking | 3456 · 2532 · 2572 · 2548 | 3337 · 2400 · 2368 · 2368 | −119 · −132 · −204 · −180 |
| 3 multiwrap | 821,64 · 460,55 · 420,55 · 426,55 | 820 · 460 · 420 · 426 | **−1,64 · −0,55 · −0,55 · −0,55** |
| 4 link utili | 1314 · 678 · 478 · 478 | idem | **0 · 0 · 0 · 0** |

I residui del blocco 3 sono i float: la card è 208,55 nel kit e 208 in Figma, e a xs le tre
si sommano (−1,64).

### Blocco 3: due difetti, e il secondo era una scatola congelata

- **Il titolo era corto di 8 a tutte e quattro le bande.** `h2.content-heading` porta
  `margin-bottom: 8`; a xs la `col-sm-12` non galleggia e il margine esce nella `.row`, da sm
  galleggia e resta dentro la colonna — ma il blocco misura 8 in più in entrambi i regimi.
  Portato come `paddingBottom` del `Contenuto`, legato a
  `component/main/heading/margin-bottom` (8·8·8·8, esisteva già). Titolo ora
  **76 · 76 · 76 · 82**, il kit al pixel.
- **La riga delle card a xs era `FIXED` a 434** con `itemSpacing 24`, dove il kit dà **16**
  (il `margin-bottom` di `.panel-cards` a xs). Sbloccata (`counterAxisSizingMode = 'AUTO'`) e
  legato il `counterAxisSpacing` a `component/card/margin-bottom`: **434 → 672**.

> **Il gap fra due card impilate è il loro margine, non il gutter.** Lo stesso nodo porta 24
> a lg — dove le tre card stanno affiancate e il 24 è il **gutter di Bootstrap** — e 16 a xs,
> dove sono impilate e il 16 è il `margin-bottom` della card. Due valori sullo stesso campo
> con **due ancore diverse**: chi copia il valore da una banda all'altra sbaglia sempre una
> delle due.

### Blocco 4: il margine che si annulla, e il peso che si vede a una banda sola

Il `.row-fix` porta `margin-bottom` **−16 · −24 · −32 · −32**, cioè esattamente l'opposto del
`margin-bottom` del blocco: **si annullano**, e il contributo del blocco al flusso è la pura
altezza della riga. Figma invece dava al blocco un `paddingBottom: 40` — tolto.

| difetto | portatore |
|---|---|
| il blocco portava 40 di padding proprio | `paddingBottom = 0`: il `row-fix` annulla il margine di sezione |
| mancava il `margin-bottom` delle pillole | `paddingBottom` della riga → `component/main/pills/padding-bottom` (16·24·32·32) |
| a xs le tre pillole restavano affiancate a 114 | `layoutWrap: WRAP` + `minWidth` 390 / `maxWidth` legato a `tech/grid/width/content/col-12`, come le card del blocco 3 |
| stacco h2 ⇄ lista: 24 invece di 8/16 | nuova `component/main-pills/collection-link/heading-gap` (8·8·16·16) |
| le voci rendevano **Regular** dove il kit dà **600** | stile `body/medium/semibold` sui 120 TEXT |

> **`layoutMode` SI SCRIVE sul contenuto autorato di uno slot di pagina.** La nota in
> `CLAUDE.md` («non è sovrascrivibile su un figlio d'istanza, e non lo dice») vale per la
> struttura interna di un'istanza; questi nodi hanno un percorso `I…;…` perché il frame di
> pagina *è* un'istanza di `layout/page-shell`, ma il contenuto dello slot è di pagina e
> accetta `layoutMode`, `minWidth` e `maxWidth`. Provato e verificato in chiamata pulita —
> poi rimesso `HORIZONTAL + WRAP + minWidth`, che è la ricetta del file e quella che il
> gemello del blocco 3 usa già.

> **Lo stesso stacco vale 8 o 16 a seconda che la colonna galleggi.** L'`h2` ha
> `margin-bottom: 8` e la `ul` `margin-top: 8`, in due `col-md-12` diverse: sotto 992 la
> colonna non galleggia, i due margini escono e **collassano** a 8; da md galleggia e
> **si sommano** a 16. È lo stesso meccanismo della `col-sm-9` del blocco 2, e la rampa
> risultante (8·8·16·16) coincide col numero di `utility/spacing/2-md-3` — che però è la
> coppia di classi `mt-2 mt-md-3` e qui non c'è nessuna utility: **due ancore diverse restano
> due token.**

> **Un peso sbagliato non si vede dove non fa andare a capo.** I 120 TEXT erano
> `body/medium/regular` dove la `ul` dichiara `.fw-semibold` (`core.css:392`,
> `font-weight: 600 !important`). A lg il testo ha 314px e a xs 342: nessuna voce cambia riga,
> e il difetto **non produce un solo pixel**. A sm ne ha 150, e «Promozioni e sconti» va a capo
> nel kit e non in Figma: **due voci × 24 × una riga = −48**, cioè tutto il residuo della banda.
> *Il nome del nodo dichiarava l'ancora — `ul.list-arrow.fw-semibold` — e il testo non la
> seguiva: l'incoerenza era leggibile senza il kit.*

## Cosa resta

Solo il **blocco 2**: −119 · −132 · −204 · −180. Le tre pillole rimaste (6 · 7 · 8), il
`p.fs-large` che apre il blocco e gli stacchi delle due `.row.row-space`.

## Il blocco 2, ricostruito come le due righe del kit (16/08) — Σ 638,28 → 54,81

Delta **−120,64 / −132,55 / −204,55 / −180,55 → +19,36 / −12,55 / +11,45 / +11,45**.
Cancello: **192 bande su 196 ferme**, e la variazione del totale (**+668**) coincide alla
cifra con quella della sola `cerca-spedizioni`.

### La struttura: Figma aveva UNA riga dove il kit ne ha due

Il kit dà a `#main` **due** `.row.row-space`, ognuna col suo `margin-top` (16·16·24·24), e
dentro ognuna una `.row` di celle `col-sm-12`; la seconda riga vive in una
`col-md-10.col-md-push-1`. In Figma c'era **un frame solo** con `paddingTop` giusto, `gap 16`
piatto e le otto pillole a tutta larghezza. Ricostruito com'è il kit:

```
Contenuto
├ row.row-space (1)   pt = component/main/row-space/margin-top
│   └ col-sm-12 > .row
│       ├ col-sm-12.fs-large.mb-3   pb = component/main/paragraph/cell-margin-bottom
│       └ col-sm-12 ×5              pb = component/main/pills/padding-bottom
└ row.row-space (2)   pt = idem   pl = tech/grid/width/container/col-md-push-1
    └ col-md-10.col-md-push-1 > .row   maxWidth = tech/grid/width/content/col-md-10
        └ col-sm-12 ×3              pb = component/main/pills/padding-bottom
```

> **Un `gap` piatto non è un'approssimazione del margine: è un modello diverso.** I 16 di
> Figma erano giusti solo dopo il `p.fs-large` (`mb-3`) e sbagliati fra le pillole, dove il
> kit dà il `margin-bottom` di `.main-pills` — 16·24·32·32. La differenza vale **168 su 320**
> a lg, cioè metà della spaziatura del blocco. *Un `itemSpacing` solo può reggere una sola
> ancora: quando in un contenitore ce ne sono due, la cella è il portatore.*

> **Le larghezze erano sbagliate e non si vedevano nell'altezza.** Le ultime tre pillole
> rendevano a tutta banda (940 · 1140) dove il kit le mette in `col-md-10 col-md-push-1`
> (779,33 · 946). Le due variabili esistevano già — create per `banner` — e sono l'unica
> forma corretta: `maxWidth` su una colonna `FILL`, mai una larghezza fissa.

### Tre margini che collassano, e tre carrier nuovi

| dove | kit | portatore |
|---|---|---|
| cella del `p.fs-large` | `mb-3` (16) + `p { margin-bottom: 8 }` | **`component/main/paragraph/cell-margin-bottom`** 16·24·24·24 |
| `h2` ⇄ lista nella pillola 4 | due margini da 8 | `component/main-pills/collection-link/heading-gap` 8·8·16·16 |
| `.panel-group` della pillola 7 | 20 di Bootstrap | **`component/accordion/group/margin-bottom`** 20 |

> **La stessa coppia di margini vale 16 o 24 a seconda che la cella galleggi.** A xs la
> `col-sm-12` non galleggia: il margine del `<p>` esce e **collassa** col `mb-3` della cella
> — max(8,16) = 16. Da sm galleggia, l'8 resta dentro e si **somma** — 24. Misurato: la cella
> rende **56 a xs** (due righe, nessun 8) e **36 da sm** (28 + 8). È lo stesso meccanismo del
> `heading-gap`, in un terzo punto della stessa pagina.

### Le pillole 6, 7 e 8

- **Pillola 6** ricostruita nelle due colonne del kit (`box-editable-area.mb-4` + `form`), e
  i due campi **impilati a xs** con `WRAP` + `minWidth` (`col-sm-6` è metà solo da sm). E il
  campo era **20 troppo alto**: portava `has-supporting-text = true` dove il kit non ha nessun
  testo di supporto. Da 396 a **392** contro i 393 del kit.
- **Pillola 7**: `itemSpacing 16` → l'`h2` ha il suo margine (wrapper `col-xs-12 (h2)`,
  pb 8) e il `.panel-group` il suo (pb 20). +12 per banda.
- **Pillola 8**: stacco `h2` ⇄ wizard **32** e non 24 — è `mb-3` dell'`h2` (8) **più**
  `mt-4` della riga (24), e qui **non collassano** perché `col-xs-12` galleggia a *tutte* le
  bande. +8 per banda.

> **`col-xs-*` galleggia sempre, `col-sm-*` solo da 768.** È la ragione per cui lo stesso
> paio di margini collassa nella pillola 6 e si somma nella 8, nella stessa pagina e a un
> centimetro di distanza. Chi guarda il valore non lo può sapere: lo dice **il prefisso della
> classe**.

## I quattro residui, ognuno con la causa scritta

| residuo | bande | causa |
|---|---|---|
| **pillola 7 +3** | tutte e quattro | il **primo** `.panel` porta il padding di `.panel + .panel` (1,008 + 2), che nel kit ha solo il secondo — è dell'item `.building-blocks/accordion/item` **condiviso**, non della pagina |
| **pillola 8 +10 (sm·md·lg), +28 (xs)** | tutte | l'illustrazione `Risparmia tempo` è un'istanza remota **200×140** dove il kit rende l'`<img>` a **200×120**, e la colonna di testo del wizard è 100 contro 130 (lg) e 138 contro 146 (xs) — è `media-wizard`, condiviso |
| **pillola 5 −24** | solo sm | la riga centrale rende 192 nel kit e 168 in Figma: contenuto che va a capo a 720 e non a 940 |
| **pillole 3·4·5 −8, float −1,64** | xs | stringhe diverse dal kit e arrotondamento dei float |

Le prime due chiedono di misurare **gli altri consumatori** dei due componenti condivisi
prima di toccarli: sono 3 e 10 pixel, e correggerli sulla main sposta pagine già chiuse.

## Il cancello visivo, ed è lui che ha trovato le cose vere (16/08) — Σ 54,81 → 40,28

Delta **+19,36 / −12,55 / +11,45 / +11,45 → −11,64 / −25,55 / −1,55 / −1,55**.
Blocchi 8×8 **28,15 / 21,88 / 16,01 / 13,67 % → 27,21 / 21,70 / 11,64 / 10,26 %**.
Cancello: **192 bande su 196 ferme**, e la variazione del totale (−70) coincide alla cifra
con quella della sola schermata.

### Pillola 8: `media-wizard` era la famiglia sbagliata, e ce n'era la prova nel kit

L'affiancamento a scala 1 ha nominato in un colpo quello che nessun numero poteva dire: la
pillola «Aiutaci a migliorare» rendeva **il contenuto di default del componente** —
«Risparmia tempo! / Accedi ora con le tue credenziali…» con un **link** e l'illustrazione a
**destra** — dove il kit dà «Partecipa al sondaggio / Miglioriamo insieme i servizi di Poste
Italiane.» con un **bottone blu** e l'illustrazione a **sinistra**.

La prova che decide non è il confronto: è che **`media-wizard` non compare in tutta la
pagina**. Il kit qui ha una `.row.mt-4` di Bootstrap con `col-sm-3` (immagine) + `col-sm-9`
(testo). E l'ancora del set lo conferma dall'altro lato: `.media.media-wizard` su
`assistenza-recupero-credenziali` è `media-body` + `media-right`, cioè **testo a sinistra e
immagine a destra** — lo specchio esatto di questa riga.

> **Un componente può essere sbagliato pur rendendo un contenuto plausibile, e la regola
> dell'ancora vale sul NODO come sulla famiglia.** Il conto delle istanze non lo trova (era
> un'istanza sana di un main vivo), il cancello delle altezze nemmeno (sbagliava di 10 px su
> 248). Lo trova la domanda «questa classe compare nel markup di questa pagina?».

Ricostruita come il kit, con le misure prese dal DOM alle quattro bande — immagine
`img-responsive` clampata dalla colonna (200×120 · 149,47×89,69 · 164,31×98,59 · 200×120),
`box-editable-area` con `pt-2 pt-sm-0`, `btn-container.mt-2` con dentro il `.btn-xs`
(8 + 36 + 8 = 52). **Pillola 8 esatta a tutte e quattro le bande** (368 · 248 · 248 · 248).

### Pillola 7: il pixel che manca sempre, di nuovo

`.panel-group-accordion .panel` dichiara **solo `border-bottom`** (`core.css:10670`), ed è
esattamente ciò che l'item Figma modella. Il pixel in più del kit è il **bordo superiore
trasparente** che Bootstrap mette su ogni `.panel` — lo stesso di `.panel-heading` già
incontrato su `cerca-risultati-luoghi`. Modellato come 1px di `paddingTop`:

| | kit | Figma prima | Figma ora |
|---|---|---|---|
| `.panel` | 42 | 45 (portava il padding di `.panel + .panel`) | **42** (pt 1) |
| `.panel + .panel` | 45 | 45 | **45** (pt 2 = 1 di bordo + 1,008 di padding, pb 2) |

> **Un errore e una compensazione possono dare il numero giusto su un elemento e sbagliato
> sull'altro.** I 2/2 su entrambi gli item facevano *45* — cioè il valore esatto del secondo
> panel — e sbagliavano il primo di 3. Prima di correggere un padding uguale su due fratelli,
> chiedi se il kit li tratta uguale: qui `.panel + .panel` dice di no già nel selettore.

### Due difetti a delta di altezza ZERO, che solo l'affiancamento vede

- **La barra di avanzamento era GIALLA.** Le cinque `progress-bar` prendevano
  `color/feedback/background/accent` (`#eedc00`) dal componente, ma il kit le colora **inline**,
  `style="background-color: #0047bb"`, su tutti e cinque i `<div class="progress-bar">`.
  Essendo inline è **editoriale per istanza**: ri-legate le 20 istanze (5 pillole × 4 bande) a
  `color/feedback/background/info`, che è lo stesso ruolo nella stessa famiglia semantica.
- **La riga dei risultati** è `text-center text-md-left` — centrata a xs e sm, a sinistra da md
  — e il codice di spedizione è dentro uno `<strong>`. In Figma era allineata a sinistra ovunque
  e tutta regolare.

> **Le 196 altezze sono rimaste identiche alla cifra** (534.518,4715 prima e dopo). Un colore
> sbagliato e un grassetto mancante non muovono un pixel: il cancello che li trova è uno solo.

## Cosa resta

| residuo | bande | causa |
|---|---|---|
| **pillola 5 −24** | solo sm | la colonna di testo rende 176 nel kit e 152 in Figma: una riga che va a capo a 520,5 di larghezza e non più su |
| **pillola 6 −1** | tutte | il `text-field` rende 92 dove il kit dà 93 (la `label-container` è 28 contro 24 + 4 di margine) |
| **pillole 3·4·5 −8**, float −1,64 | xs | stringhe diverse dal kit, e arrotondamento |

E il **28 % / 22 % di blocchi accesi a xs e sm è in gran parte il segnaposto**: le cinque
illustrazioni di tracking sono cinque riquadri 193×125 con picco 229 in un punto dove il kit
disegna un'illustrazione piena. Con `ico-cloud-online` sono **sei** buchi di libreria su questa
pagina sola (`SEGNALAZIONE-LIBRARY.md` §7 e §7-bis).

## Le sei illustrazioni, sostituite con equivalenti di libreria (16/08)

Direttiva dell'utente: **quando l'asset esatto non si trova, si usa un'illustrazione
equivalente della library, alla stessa dimensione.** Eseguito su tutte e sei, ×4 bande = **24
istanze**, tutte `remote: true`, nessuna ghost. **Altezze invariate alla cifra**
(6419 · 4434 · 4422 · 4424): la scatola è rimasta quella del kit, cambia solo il disegno.

Blocchi 8×8 **27,21 / 21,70 / 11,64 / 10,26 % → 26,22 / 21,11 / 11,15 / 9,87 %.**

> **E prima di tutto una correzione: le illustrazioni c'erano.** Avevo dichiarato il buco
> sulla base di `search_design_system`, interrogato quattro volte con chiavi diverse: rispondeva
> sempre due risultati irrilevanti. **Camminando la pagina `🔸 Illustrazioni Web` ci sono sette
> set `Hero/*` con oltre 150 illustrazioni, tutte 200×120** — la scatola del kit.
> *Un «non esiste» ottenuto con uno strumento che non ha attivato nulla non è una prova*, ed è
> la stessa regola del `forcePseudoState` pagata su un altro strumento. Una ricerca semantica
> che risponde **qualcosa** è più insidiosa di una che fallisce: il risultato irrilevante si
> legge come «il meglio che c'è». Il controllo costa una chiamata — **enumerare, non cercare**.

Mappatura in `SEGNALAZIONE-LIBRARY.md` §9, e scritta anche **nel nome di ogni nodo**
(`ico-cloud-tracking-in-consegna → ConsegnaPortalettere (equivalente di libreria)`) così è
auditabile e si cambia in un click.

> **Il guadagno sui blocchi è piccolo, ed è previsto.** Un'equivalente *è* un disegno diverso:
> accende blocchi per costruzione. Il diff a blocchi scende di un punto perché la famiglia
> grafica della library non ha la nuvola azzurra e ha la figura più piccola nella scatola. Il
> numero che conta qui non è la percentuale: è che **le 196 altezze non si sono mosse** — la
> sostituzione è stata a geometria invariata — e che la pagina ora si legge come il kit.

> **L'ordine dei figli di un COMPONENT_SET non è l'ordine visivo.** Ho letto un foglio di
> contatto del set e ho abbinato le celle all'ordine di `children`: due mappature su cinque
> erano sbagliate, e me ne sono accorto solo perché ho ri-screenshottato le singole varianti.
> Si ordina per `(y, x)` — costa una riga e rende il foglio di contatto indicizzabile.

## Chiusa a Σ 8,28 (16/08) — ventunesima schermata

**6427 · 4458 · 4422 · 4424** contro il kit, delta **−3,64 / −1,55 / −1,55 / −1,55**.
Blocchi 8×8 **26,22 / 21,11 / 11,15 / 9,87 % → 19,64 / 13,61 / 11,15 / 9,87 %.**
Cancello: **192 bande su 196 ferme**, e la variazione del totale (+32) coincide alla cifra
con quella della sola schermata.

| blocco | kit xs · sm · md · lg | Δ |
|---|---|---|
| 1 ricerca | 202 · 238 · 248 · 268 | **0 · 0 · 0 · 0** |
| 2 tracking | 3456 · 2532 · 2572 · 2548 | −2 · −1 · −1 · −1 |
| 3 multiwrap | 821,64 · 460,55 · 420,55 · 426,55 | −1,64 · −0,55 · −0,55 · −0,55 |
| 4 link utili | 1314 · 678 · 478 · 478 | **0 · 0 · 0 · 0** |

**Residui, entrambi nominati.** Il blocco 2 è il `text-field`, che rende **92** dove il
`.form-group` del kit misura **93** (la somma delle sue parti fa 92: label 24 + margine 4 +
input 40 + padding 24 — il pixel in più è del kit, ×2 a xs dove i due campi si impilano). Il
blocco 3 è il float: la card è **208,55** nel kit e 208 in Figma, e a xs le tre si sommano.

### Le colonne della pillola: 25 % della riga, non 193 fissi

Il difetto grosso era la **larghezza**, non l'altezza. Figma teneva la colonna
dell'illustrazione a **193 fissi** a tutte le bande; il kit le dà il **25 %** della riga:

| | riga | `col-sm-9` | `col-sm-3` | immagine |
|---|---|---|---|---|
| xs | 380 | 380 | 380 | naturale (193·194·183·183·199) |
| sm | 694 | 520,5 | 173,5 | scalata a **149,47** (`img-responsive`) |
| md | 914 | 685,5 | 228,5 | naturale |
| lg | 1114 | 835,5 | 278,5 | naturale |

Con 193 fissi la colonna di testo usciva **453 a sm** invece di 496,5, e il diff a blocchi
accendeva tutto ciò che sta a destra. Corretto: a sm **−7,5 punti** di blocchi accesi.

> **Le altezze per pillola non sono uguali, e il residuo che avevo chiamato «stringhe diverse»
> era questo.** Le cinque illustrazioni del kit hanno cinque misure naturali diverse —
> 125 · 125 · 124 · 129 · 130 — e a xs, dove l'immagine è impilata sotto il testo, guidano
> l'altezza: erano esattamente gli **−8 a xs** che avevo attribuito al contenuto. *Un residuo
> spiegato con «è contenuto» è un residuo di cui non ho ancora trovato la causa.*

> **Il `mb-3` di una colonna non si può mettere sulla riga: si vede solo quando l'altra
> colonna è più alta.** In CSS l'altezza della riga è `max(colonne)` e il margine sta
> *dentro* il confronto (`max(128+16, 130) = 144`); mettendolo come `paddingBottom` della
> riga si somma *dopo* (`max(128,130)+16 = 146`). Con l'illustrazione a 125 le due formule
> danno lo stesso numero, e il difetto è invisibile su quattro pillole su cinque — salta
> fuori solo su `riconsegna`, l'unica la cui immagine (130) supera la colonna di testo (128).

### E un pezzo di testo che mancava

Il `<span class="block">` di chiusura della quinta pillola è
«Ultimo aggiornamento: … Ore 15.10 **Segui la spedizione di ritorno**» — con un link che in
Figma non c'era. A sm quel pezzo manda la riga a capo e vale i **24** che tenevano aperta la
banda; a md e lg entra in una riga sola e non si vede. Aggiunto anche il `<strong>` su
«"destinatario assente"», che il kit ha e Figma no.

> È la terza volta in questa schermata che **un difetto esiste a tutte le bande e produce un
> numero a una sola**: il peso `fw-semibold` del blocco 4, il `text-align` della riga
> risultati, e ora questo. La banda dove si vede è quella dove la larghezza è al limite —
> cioè sm, quasi sempre.

---

## Terzo giro (27/08) — il cancello VISIVO, e sette difetti a checksum invariato

Σ era gia' 0 dal 16/08: la schermata stava fra le ⬜ perche' la fotografia live del
25/08 aveva invalidato il cancello visivo, non i numeri. Questo giro e' quello.

**Esito.** Blocchi 8x8 **13,30 / 10,90 / 8,79 / 7,00 % → 9,61 / 8,91 / 6,84 / 5,25 %**,
altezze **6430,6499 · 4459,5498 · 4423,5498 · 4425,5498** (il kit al pixel, Σ 0), e il
**checksum delle 200 altezze fermo a 555.600,8827 alla cifra prima e dopo ognuno dei
sette interventi**. Nessuno era visibile a un cancello numerico.

### Passo 0 — i commenti aperti

`FIGMA_TOKEN=… python3 tools/gate/commenti.py --json`: 482 commenti, 366 radici, **68
aperte**. Proiettate sui frame: **una sola** su questa schermata — **«posizione
freccia?»** (21/08), pin sul blocco `content (link utili x3) — ultimo` di
`cerca-spedizioni — sm`. Il commento aveva ragione, e la causa era di **famiglia**.

### I sette difetti

| | difetto | causa | raggio |
|---|---|---|---|
| 1 | freccia della lista **centrata** sulle voci a piu' righe | `counterAxisAlignItems: CENTER` su `.building-blocks/list/item family=arrow` | famiglia |
| 2 | barra di avanzamento **8× troppo lunga** | modellata come percentuale; il kit rende **20px costanti** | 20 istanze |
| 3 | «Dettagli spedizione» con la **freccia** | il kit da' `019a-plus-m` (stato `collapsed`) | 20 istanze |
| 4 | **icona in coda** sui due campi del form | `has-trailing-icon: true`; il kit non ne ha nessuna | 8 istanze |
| 5 | cinque illustrazioni **equivalenti di libreria** | terzo gradino della cascata degli asset | 20 istanze |
| 6 | titolo delle card assistenza = **«Card simple icon»** | la property non era cablata sulle varianti `CTA-on-title=true` | **famiglia, 19 istanze su 5 pagine** |
| 7 | colonna immagine delle card **centrata** in verticale | `counterAxisAlignItems: CENTER` sulla riga; il kit ha colonne che **galleggiano** | 15 righe |

### Fatti del kit da non ri-derivare

- **`.progress-bar` rende 20px, sempre.** Bootstrap gli da' `width: 0%` e la pagina
  scrive solo `style="max-width: 85%"` — che su un elemento largo 0 e' **inerte**; a
  reggerlo e' il `min-width: 1.25rem` di `core.css:6552`. Le cinque barre dichiarano
  85/55/20/100/100 % e **rendono tutte 20 a tutte e quattro le bande**. E' un difetto
  del kit (l'autore voleva `width`), ma il criterio e' la fedelta' di RESA.
  Pista: `#EEF0FF`, alta 12, raggio 24, larga 356 · 545,5 · 685,5 · 811,5.
- **`.list-arrow li::before` e' ASSOLUTO a `top: 8; left: 0`** (`core.css:10884-10895`),
  box 24×24 con `background-size: 16px`: la freccia resta **in cima** anche quando la
  voce va a capo. `.list-check` uguale (`:10833-10841`); `.list-arrow-large` a `top: 4`
  (`:10931`).
- Le cinque illustrazioni tracking rendono alla **misura naturale @1x**: 193×125 ·
  194×125 · 183×124 · 183×129 · 199×130 (in-consegna · in-transito · presa-in-carico ·
  consegnata · riconsegna). A sm scendono col `max-width: 100%` della `col-sm-3`.
- `.panel-cards-default-icon .cards-wrap`: `background-size: 64px`,
  `background-position: 50% 24px` (16 a xs), padding `104/24/24/24` (96/16/16 a xs).
  Le tre card sono include **diversi** — `cards-default-icon-04/06/07`, cioe'
  `ico-generic-chiamaci` / `-scrivici` / `-vieniinposte`, titoli «Lorem» / «Scrivi» /
  «Vieni in Poste».
- A **xs** il kit centra: `.main-pills h2` (`core.css:13375`, e sono 5 su 10 — le altre
  cinque sono le `h2 text-left` delle card tracking) e il corpo del sondaggio
  (`.box-editable-area text-center text-sm-left`).

### La cascata degli asset, terzo gradino

Nessuno dei cinque `ico-cloud-tracking-*` e' in library (cercati sui 2932 componenti
della cache) ne' era nella page `Asset`. Creati li' come COMPONENT alla misura naturale
@1x, con l'**@2x** caricato come fill `FIT`; stessa cosa per `ico-generic-chiamaci` e
`-vieniinposte` (`-scrivici` c'era gia'). Sette schede nuove. `ico-cloud-online` del
sondaggio si e' chiuso al **secondo** gradino: era gia' nella page `Asset` dal 26/08.

### La property che non pilota niente, e il template che leggeva un'istanza inesistente

Il difetto 6 e' il piu' istruttivo. `simple/icon` dichiarava
`heading (solo CTA-on-title=false)`, e la condizione nel nome era **vera**: sulle sei
varianti `CTA-on-title=true` il titolo stava dentro un **FRAME staccato chiamato
«link/default»**, il cui TEXT non aveva nessun `componentPropertyReferences`. Quindi:

- **19 istanze su 5 pagine** — `cerca-spedizioni`, `appuntamenti-home`, `brand`,
  `serv-online-pagamenti`, `serv-online-spedizioni` — rendevano tutte il default
  «Card simple icon», tre delle quali su schermate **chiuse**;
- e `code-connect/containment/card-simple-icon.figma.ts`, che il titolo lo cercava con
  `findConnectedInstance('link-default')`, non trovava nessuna ISTANZA ed emetteva
  un'etichetta **vuota**.

Due sintomi indipendenti, una causa. Cablato il TEXT alla property sulle sei varianti,
la condizione e' caduta e la property e' stata rinominata **`heading`**; il template
legge ora `instance.getString('heading')` in entrambi i rami. **16 istanze su 19 avevano
gia' il valore giusto** nella property e sono diventate corrette da sole; le tre di
`brand` portano ancora il default — aperta, con la misura.

### Trappole pagate

⚠ **Lo `swapComponent` si porta dietro il `fills` del nodo che sostituisce — e la mia
guardia non lo vedeva.** Le tre icone assistenza, scambiate al posto di un
`Badge-80x80`, hanno ereditato un `fills: [{SOLID, visible:false}]` che **copre** il
fill IMAGE del main: le card sono uscite **vuote**. La verifica che avevo scritto
subito dopo lo swap filtrava i soli fill `IMAGE` visibili e, non trovandone,
ripiegava sui `mainFills` — cioe' rispondeva «24 su 24 giuste» proprio nel caso in cui
erano sbagliate. *Una guardia che ignora la classe di override che stai cercando non e'
una guardia.* Rimedio: `n.fills = JSON.parse(JSON.stringify(mainComponent.fills))` —
`resetOverrides()` no, perche' **annulla anche lo swap**.

⚠ **Camminare i 200 frame in una sola `use_figma` va in timeout.** Si raccolgono gli id
in una chiamata e si scende solo in quelli, a lotti.

> **Il conteggio dei blocchi puo' restare identico mentre la composizione cambia.** Dopo
> la correzione 7 il diff a sm e' rimasto a **4766 blocchi su 4766** — ma la lista delle
> regioni e' un'altra: le tre da 267/309/316 blocchi con picco 216/190/166 (le
> illustrazioni disallineate di 24px) **sono sparite**, e il picco massimo e' sceso da
> 216 a 170. Il totale e' una somma, non una firma: a decidere se una scrittura e'
> arrivata e' la **posizione dell'inchiostro** (righe 518..597 → 494..574, cioe' quelle
> del kit), non la percentuale.

> **Tre volte in questo giro l'occhio ha visto un difetto che non c'era.** L'illustrazione
> a sm «piu' grande» (colonne d'inchiostro 589 contro 590: 1px), la barra di avanzamento
> a xs «piu' lunga» (29..48 in entrambi, cioe' 20 esatti), il bottone «Partecipa» «piu'
> piccolo» (107×36 contro i 106,95×36 del kit). *Il confronto visivo sceglie dove
> misurare, mai cosa correggere.*

### Che cosa resta acceso, e perche' non e' un difetto

Classificate con `tools/gate/scostamento.py` tutte le regioni di testa delle quattro
bande: **tutte** hanno uno scostamento (dx,dy) fra −3 e +3 che porta la differenza fra
0,75 e 14,9 — cioe' rasterizzazione. Le due eccezioni sono dichiarate: il marchio
«Crescere sostenibili» del footer, **grigio di proposito** (direttiva utente del 26/08),
e la larghezza dell'inchiostro del titolo dell'accordion, 246 contro 243 su 243px di
stringa (metriche di riga, ~1 %).

**Residuo dichiarato, misurato:** la freccia della lista e' **1px piu' a destra** in
Figma (58 contro 57 a lg). Non e' la posizione dell'indicatore — la sua scatola sta a
(0,8) esatti come il `::before` del kit — ma il **disegno del glifo remoto**: il vettore
dentro il box 16 e' largo 9,75 con inset 3, il kit ne scala uno da 24 a 16 con inset
2,67 e larghezza 10,25. E' l'icona di libreria, che per direttiva non si ridisegna.
