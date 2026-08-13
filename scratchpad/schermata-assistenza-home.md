# Schermata `assistenza-home` — ciclo per schermata (aperta 13/08)

Scelta con `python3 tools/gate/classifica.py --form`: prima aperta dopo la chiusura di
`cerca-mappa`. **Σ|Δ| 316,28** — `−151,28 / −61 / −44 / −60`.

⚠ Sezione **Assistenza**: il frame `lg` è a **1200**, non 1334. Confronto visivo contro
`scratchpad/kit-render/assistenza-home-1200.png`.

Frame: xs `12704:75321` · sm `12704:75412` · md `12704:75503` · lg `12602:25249`.

## Passo 1 — testata e piede combaciano, il difetto è tutto in `main`

| | testata | `main` kit/Figma | piede | **Δ** |
|---|---|---|---|---|
| xs 414 | 96 = 96 | 3981,28 / 3830 | 541 = 541 | **−151,28** |
| sm 768 | 108 = 108 | 4019 / 3958 | 443 = 443 | **−61** |
| md 1024 | 108 = 108 | 3395 / 3351 | 597 = 597 | **−44** |
| lg 1200 | 108 = 108 | 3219 / 3159 | 597 = 597 | **−60** |

Terza schermata di fila con questa firma (dopo `banner` e `cerca-mappa`): testata e piede
al pixel, tutto il delta dentro `main`.

## I sei blocchi, e dove sta il difetto

Kit `.content` + il suo `margin-bottom`, contro l'altezza Figma (che il `paddingBottom`
include già).

| blocco | xs | sm | md | lg |
|---|---|---|---|---|
| 1 · `display-pop concept` | **−16** | **−16** | −8 | −8 |
| 2 · `content-multiwrap` | −16 † | −10 | −10 | −16 |
| 3 · `content` | −12,19 | −8 | −1 | −7 |
| 4 · `content-main` | **−82** | +16 | +18 | +12 |
| 5 · `content-multiwrap` | **−52,09** | **−46** | **−38** | **−38** |
| 6 · `display-pop` | +10 | +2 | −6 | −4 |

† a xs il kit rende il blocco 2 a **0×0** e in Figma è `visible: false`: coerente, ma è un
elemento che *esiste e non si vede*, quindi la guardia «stesso numero di blocchi a tutte le
bande» va letta con attenzione — sono 6 nel markup, 5 renderizzati a xs.

**Il difetto più regolare è il blocco 5** (`content content-multiwrap`): −52 · −46 · −38 ·
−38, presente a tutte e quattro le bande. Il **blocco 4** è il più grosso a xs (−82) ma
cambia segno da sm (+16 · +18 · +12), quindi sono due cause diverse, non una.

Il blocco 1 sbaglia di **−16 a xs·sm e −8 a md·lg**: una firma da padding, non da contenuto.
Il kit gli dà `p24/0/16/0` a xs e `p40/0/40/0` da sm.

## Prossimo passo

Scomporre il blocco 5 (il difetto regolare) e il blocco 4 a xs (il più grosso), in
quest'ordine: il primo vale 174 sommato sulle quattro bande, il secondo 82 su una sola.

## Passo 2 — il blocco 5 scomposto, e il margine corretto

Il −52,09 / −46 / −38 / −38 del blocco 5 si divide in **tre** cause, e l'aritmetica torna:

| causa | xs | sm | md | lg |
|---|---|---|---|---|
| primo `content-wrap` (`sr-only`) **nascosto** in Figma, nel kit alto 32 | −31 | −31 | −31 | −31 |
| corpo del secondo `content-wrap` | −13,09 | −7 | −7 | −7 |
| **margine** del blocco | −8 | −8 | 0 | 0 |
| | −52,09 | −46 | −38 | −38 |

### Il margine era legato, ed era il legame sbagliato

I blocchi 4 e 5 **non seguono il ritmo `.content`**: portano le utility `mb-4 mb-sm-5`, cioè
**24 a xs e 32 da sm**. In Figma il `paddingBottom` era legato a
`component/main/section/margin-bottom` (16 · 24 · 32 · 32), che a md·lg dà lo stesso numero
*per coincidenza* e a xs·sm sbaglia di 8.

> **Un errore di RUOLO, non di valore**: il legame c'era, e nessun censimento sui letterali
> lo trova. È lo stesso genere del `surface/default` messo sul corpo del documento, e la
> firma è sempre la stessa — *sbaglia solo alle bande dove i due token divergono*.

Slegato e messo 24 · 32 · 32 · 32 su entrambi i blocchi: pagine **4483 · 4525 · 4056 ·
3864**, Σ|Δ| **316,28 → 284,28**.

## Prossimo passo — e una domanda aperta, non una diagnosi

Resta il **primo `content-wrap`**, che vale −31 a tutte e quattro le bande. In Figma è
`content-wrap content-bg bg-cyan sr-only` con `visible: false`; nel kit rende **1×32**, cioè
largo un pixel e alto 32, con `margin: -1` su tutti i lati — e la differenza fra il blocco
(512,09) e il secondo wrap (481,09) è esattamente **31**.

⚠ **Non renderlo visibile così com'è.** In Figma quell'istanza è larga quanto la banda e
alta 132 con fondo cyan: accenderla dipingerebbe una fascia che nel kit non si vede. E prima
di modellarlo va risolta una contraddizione: se `sr-only` lo rende `position: absolute`,
l'elemento **non dovrebbe occupare spazio nel flusso**, e allora i 31 verrebbero da
tutt'altro. La misura che discrimina è `position` e `height` calcolati su quel nodo — da
fare prima di scrivere qualunque cosa.

Poi restano: il corpo del secondo wrap (−13,09 / −7 ×3), il blocco 4 a xs (−82, che cambia
segno da sm), il blocco 1 (−16 / −16 / −8 / −8, firma da padding) e i minori.

## Passo 3 — il `sr-only` acceso: Σ284,28 → **160,28**

La misura ha smentito il sospetto: `position` è **`relative`**, non absolute. L'elemento
occupa spazio nel flusso — `height: 32px`, `overflow: hidden`, larghezza **1**, `margin: -1`
su tutti i lati — e il margine negativo inferiore tira su il blocco successivo, che parte a
3102,19 dove il primo finirebbe a 3103,19: **contributo netto 31**, uguale a tutte le bande.

> **Un `sr-only` che occupa spazio non è un controsenso: è una variante che comprime la
> LARGHEZZA, non l'altezza.** Il riflesso — «`sr-only` ⇒ fuori dal flusso ⇒ i 31 vengono da
> altro» — era ragionevole e sbagliato, e a deciderlo non poteva essere il ragionamento:
> `position` e `height` calcolati sono due letture, e costano meno di una diagnosi sbagliata.

Acceso con la misura del **kit** (1 × 31, `clipsContent`), non con quella dell'istanza
(414/1200 e fondo cyan): accenderla com'era avrebbe dipinto una fascia che nel kit non si
vede. Pagine **4514 · 4556 · 4087 · 3895**.

Il blocco 5 resta a **−13,09 / −7 / −7 / −7**: solo il corpo del secondo wrap.

## Stato e prossimo passo

| | xs | sm | md | lg | Σ |
|---|---|---|---|---|---|
| apertura | −151,28 | −61 | −44 | −60 | 316,28 |
| dopo il margine | −135,28 | −45 | −44 | −60 | 284,28 |
| dopo il `sr-only` | **−104,28** | **−14** | **−13** | **−29** | **160,28** |

Restano, in ordine di peso: il **blocco 4 a xs** (−82, che cambia segno da sm — due cause
diverse), il **blocco 1** (−16 / −16 / −8 / −8, firma da padding), il corpo del blocco 5
(−13,09 / −7 ×3) e i minori.

## Passo 4 — il blocco 4 scomposto (misure pronte, non ancora corretto)

`content-main` = titolo + sottotitolo + griglia di card `col-xs-12 col-sm-6 col-md-4`.

| | kit xs | Figma xs | Δ | kit lg | Figma lg | Δ |
|---|---|---|---|---|---|---|
| `h2.content-heading` | **36** | 74 | **+38** | 74 | 74 | 0 |
| `row (col-sm-8 col-sm-push-2)` | 84 | 84 | 0 | 84 | 84 | 0 |
| griglia | **1260** (5 × 252) | 1180 | **−80** | 1068 (2 righe × 534) | 1080 | +12 |

> **A xs il blocco 4 ha due difetti di segno opposto, e il totale (−74) ne nasconde uno.**
> Il titolo è alto **38 di troppo** — Figma gli dà 74 a tutte le bande, ma nel kit è 36 a xs
> e 74 solo da lg — e la griglia **80 di meno**. Chi corregge guardando il totale ne
> aggiusta uno e peggiora l'altro.

Le card: kit **252** a xs, Figma **223** (1180 = 5 × 223 + 4 × 16 di `counterAxisSpacing`);
a lg kit 534 contro 528. La griglia Figma è già `WRAP` con gap 24/16 (xs) e 24/24 (lg), cioè
la forma giusta — sbaglia l'**altezza della card**, di 29 a xs e 6 a lg.

⚠ Da misurare prima di scrivere: che cos'è la card (una famiglia Figma esistente? quale?) e
se i 29 vengono dal contenuto o da un padding. Il ciclo si ferma qui con la misura pronta,
non con una correzione a occhio.

## Stato

| | xs | sm | md | lg | Σ |
|---|---|---|---|---|---|
| apertura | −151,28 | −61 | −44 | −60 | 316,28 |
| dopo margine + `sr-only` | −104,28 | −14 | −13 | −29 | **160,28** |

Restano, con le misure già in questo file: blocco 4 (titolo +38 a xs, card −29/−6), blocco 1
(−16 / −16 / −8 / −8, Concept A), corpo del blocco 5 (−13,09 / −7 ×3).

## Passo 5 — la card era già giusta, e il difetto era nella mia lettura

La card della griglia del blocco 4 è un'istanza di **`Card/simple/default`**
(`mode=default, content=related-links`), nel kit `.panel.panel-cards.panel-cards-default`.

Avevo misurato **220 a xs e 516 a lg** e ci avevo costruito sopra un difetto da −16/+6, con
tanto di aritmetica che tornava (−16 × 5 card = il −80 della griglia, +6 × 2 righe = il +12).
Riletta in una call successiva, la stessa card rende **236 e 510**: **i numeri del kit,
esatti**. Padding interno 16 a xs e 24 da sm, come il kit.

> **La geometria stantia produce numeri che tornano.** Il −16 per card *moltiplicato per
> cinque* dava esattamente il −80 della griglia: una coincidenza aritmetica che sembrava
> conferma. Non lo era — entrambe le quantità venivano dalla stessa lettura stale, quindi
> concordavano per costruzione. *Due numeri che tornano non si validano a vicenda se
> vengono dalla stessa lettura*, ed è la stessa regola già scritta per le sonde che
> condividono il protocollo.

**Il ricalcolo ha reso vere le correzioni del passo 3**, che la lettura non mostrava:

| | xs | sm | md | lg | Σ |
|---|---|---|---|---|---|
| apertura | −151,28 | −61 | −44 | −60 | 316,28 |
| letto dopo margine + `sr-only` | −104,28 | −14 | −13 | −29 | 160,28 |
| **riletto in pulito** | **−2,28** | **−10** | **−9** | **−1** | **22,28** |

Griglia **1260** a xs e **1068** a lg, card **236** e **510**: tutti i numeri del kit. Il
Σ160,28 non era lo stato del file — era lo stato di una lettura.

## Stato

| | xs | sm | md | lg | Σ |
|---|---|---|---|---|---|
| apertura | −151,28 | −61 | −44 | −60 | 316,28 |
| corrente | −104,28 | −14 | −13 | −29 | **160,28** |

Cause note e misurate, in ordine di peso: **card** (−16 a xs, +6 a lg), **titolo del blocco
4** (+38 a xs: Figma gli dà 74 a tutte le bande, il kit 36 a xs), **blocco 1** (−16/−16/−8/−8,
Concept A), **corpo del blocco 5** (−13,09/−7 ×3).


## Stato — Σ**22,28**, e che cosa resta

Nessuna scrittura in questo giro: solo letture. Il salto da 160,28 a 22,28 è il ricalcolo
che ha reso visibili le correzioni già fatte (margine dei blocchi 4-5 e `content-wrap
sr-only`).

Resta poco, e il titolo del blocco 4 è il candidato: rende **68** a xs·sm·md e 74 a lg,
mentre il kit dà **36 a xs** e 74 a lg. A xs sono +32 su un delta di pagina di soli −2,28,
quindi **si compensa con altro**: prima di toccarlo va rifatta l'attribuzione dei sei
blocchi sui numeri nuovi, perché quella del passo 1 è costruita su letture stantie.

⚠ **Rilievo trovato leggendo la card**: `ul.list-arrow.list-bordered` dentro il pannello è
larga **574** in un `panel` di 356 a xs — sborda di 218. Non incide sull'altezza, ma è un
difetto vero.

⚠ Le **200 altezze vanno rilette in pulito**: se la geometria era stantia qui, può esserlo
altrove, e la base è stata aggiornata solo sulle quattro bande di questa pagina.

## Passo 6 — attribuzione rifatta sui numeri nuovi, e quasi tutto è a zero

L'attribuzione del passo 1 era costruita su letture stantie: rifatta.

| blocco | xs | sm | md | lg |
|---|---|---|---|---|
| 1 · `display-pop concept-a` | **0** | **0** | **0** | **0** |
| 2 · `content-multiwrap` | 0 † | **0** | **0** | **0** |
| 3 · `content` | −2,19 | −2 | −1 | −1 |
| 4 · `content-main` | **0** | **0** | **0** | **0** |
| 5 · `content-multiwrap` | −1,09 | −1 | −1 | −1 |
| 6 · `display-pop` | 0 | **−8** | **−8** | 0 |

† a xs il kit lo rende `0×0` e in Figma è `visible: false`.

> **Il «titolo del blocco 4 a +38» non è un difetto di altezza.** Il blocco 4 è a **zero** a
> tutte e quattro le bande: il titolo che rende 68 dove il kit dà 36 (a xs) si **compensa
> dentro il blocco** con la griglia. Resta un difetto di composizione da correggere — due
> errori che si annullano non sono zero errori — ma non muove il Σ, e va affrontato quando
> si guardano i pixel, non le altezze.

**L'unico difetto di altezza rimasto è il blocco 6**, `content display-pop`: **−8 a sm e md**
(326 contro 334, 334 contro 342), zero a xs e lg. Che si presenti solo alle due bande
centrali è la sua firma, ed è il prossimo lavoro.

I residui di 1 e 2 punti sui blocchi 3 e 5 sono frazioni di metrica di testo.

## Stato — Σ**22,28**

| | xs | sm | md | lg |
|---|---|---|---|---|
| pagina Figma | 4616 | 4560 | 4091 | 3923 |
| kit | 4618,28 | 4570 | 4100 | 3924 |
| Δ | −2,28 | −10 | −9 | −1 |
