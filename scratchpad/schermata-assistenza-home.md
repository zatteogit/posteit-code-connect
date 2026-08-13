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

---

# Ripresa 13/08 — Σ 160,28 → **22,28**

⚠ La riga sopra («titolo +38 a xs, card −29/−6») era **sbagliata di locus**: il titolo non è
+38 ma **+6**, e la card non è −29 ma **−16 a xs / +6 da sm**. La differenza è che quella
misura confrontava la scatola del titolo *con i margini* contro il testo *senza*. Rimisurato
da zero, blocco per blocco.

## Il metodo che ha funzionato: scomporre finché l'aritmetica torna a tutte e quattro le bande

Ogni difetto qui sotto è stato accettato solo quando la somma delle cause riproduceva il
delta del blocco **a xs, sm, md e lg insieme**. Dove tornava a tre bande su quattro, la
causa era un'altra.

## 1. `content-heading` — il modello giusto esisteva già (11 nodi)

Il kit: `h2` base **24/36 ls 0,16** (`core.css:301`) e **28/42 ls 0,19** da 1200
(`:14377`, blocco Pop). In Figma tutti e quattro i titoli indossavano **`heading/large`**
(28/42 costante) → +6 a xs·sm·md, 0 a lg.

**`heading/medium` risolve già esattamente quella rampa** — 24/36/0,16 a xs·sm·md e, a lg,
alias verso `Typography Variant`, che in modo **`pop`** (quello pinnato su tutti e quattro i
frame di pagina) vale **28/42/0,19**. Non c'era niente da costruire: solo da ripuntare.

> **Un token responsive può cambiare *collection* a un breakpoint solo.** La rampa di
> `heading/medium` non si vede leggendo i suoi valori per modo — a lg il valore è un alias
> verso un'altra collection, e il numero giusto compare solo risolvendo *nel contesto del
> nodo che lo consuma*. Chi legge `valuesByMode` e si ferma lì vede «24/36 a tutte e quattro
> le bande» e conclude che lo stile è sbagliato.

Censimento: solo **15** TEXT su `heading/large` stanno dentro un nodo chiamato
`content-heading` (11 qui, 4 su `assistenza-chiamaci`); gli altri **249** stanno in
contenitori con altri nomi. *Il selettore per nome non è una lista di lavoro* — resta aperto
capire quanti di quei 249 siano `.content-heading` modellati con nomi diversi.

## 2. La card `cards-default-01` — spiega da sola il 100% del blocco 4

Kit **236 · 510 · 582 · 510**, Figma **220 · 516 · 588 · 516**. Tre cause:

| | kit | Figma | Δ |
|---|---|---|---|
| sopra il bottone | 8 (`mt-2` sul `.btn-container`) + 8 (`margin-top` del `.btn`, `core.css:9118`) | 8 | −8 |
| sotto il bottone, **solo xs** | 8 (`.btn-container{margin-bottom:8}`, `core.css:12744`) | 0 | −8 |
| lista `.list-arrow.list-bordered` | **3** voci, 266·314·266 | **5** voci, 280·328·280 | +14 |

−8−8 = −16 a xs (la lista è `hidden-xs`), −8+14 = +6 da sm. E il blocco 4 è la card
moltiplicata per il numero di **righe**: 5 a xs (−80), 3 a sm (+18), 2 a md·lg (+12).

### Il margine xs del `.btn-container` aveva già il suo token, mai applicato

`component/button/group/margin` vale **8 / 0 / 0 / 0**: è esattamente
`@media (max-width:767px){ .btn-container{margin-bottom:8px} }`. Legato al `paddingBottom`
delle due varianti di `button-group/default` (**158 istanze**). Prova diretta su un contesto
diverso dalla card: su `home` **tutti i 29 `.btn-container` hanno `margin-bottom: 8px` a 414
e `0` a 768**.

> **Il margine inferiore del `.btn` invece NON è universale**: su `home` 20 bottoni su 29
> hanno `margin-bottom: 0` perché stanno dentro `.panel-cards`, che lo azzera
> (`core.css:9112`). Due 8 che si somigliano e vivono su due elementi diversi — il
> `.btn-container` e il `.btn` — e che vanno modellati separatamente, perché in un contesto
> se ne applica uno e nell'altro tutti e due.

### La lista: una famiglia che il set non sa comporre

`.list-arrow.list-bordered li` = padding **12/12/12/21,6**, `margin-top: 0`, bordo superiore
1px da `.list-bordered`, freccia `::before` **assoluta** (non occupa spazio) —
`core.css:10913`. In `List/Default` nessuna famiglia la rappresenta: `bordered` non ha la
freccia (p 18,4/0/0/0), `arrow-large` non ha il bordo (p 4/0/4/0).

Create le due varianti **`family=arrow-bordered, state=first|rest`** di
`.building-blocks/list/item` — legittime perché `arrow-large` è *già* una composizione
(`.list-arrow` + `.list-arrow-large`), quindi è la convenzione del set. Poi 5 voci → 3, col
testo vero del kit.

**Esito: voci 72/121/73 = 266 a sm·lg e 96/145/73 = 314 a md — identiche al kit, punto di
andata a capo compreso. Blocco 4 a delta 0 su quattro bande.**

## 3. Le card icona — un set che si smentisce da solo

`Card/simple/icon`: le varianti **`CTA-on-title=false`** hanno il titolo su `heading/small`
(20/30 → 38, il kit), quelle **`=true`** montano `link/default`, la cui etichetta è
`body/medium/semibold` (16/24 → 32). Il kit dà `.cards-text-heading` a 20/30 *anche quando
contiene un `<a>`*.

> È il gemello del difetto della barra slim (13/08): **comporre con la famiglia sbagliata non
> si vede nella struttura, si vede nel corpo del testo.** E l'incoerenza fra fratelli dentro
> lo stesso set è il segnale più forte, perché non richiede nessun riferimento esterno.

Residuo dichiarato: **0,55 per card**. Il kit misura l'intestazione **30,55** perché l'icona
inline dentro l'`h3` allunga la *line box*; la scatola di un auto-layout è `max(altezza dei
figli)` e non può produrre quel mezzo pixel.

## 4. Blocco 1 — `.abstract-advantage`, e due consumatori con utility diverse

Il difetto (−24/−24/−16/−16) era tutto nel `btn-container`: Figma `p 8/8 · 8/0 · 24/0 ·
24/0`, kit `24/16 · 24/8 · 32/8 · 32/8` (= `mt-3` + margine del `.btn` sopra; margine del
`.btn` + margine xs del `.btn-container` sotto).

> **La stessa main serve due consumatori con utility diverse**: le pagine concept scrivono
> `btn-container … mt-3` (16 a tutte le bande), `assistenza-home` scrive `mt-3 mt-md-4`
> (16 → 24 da md). Corretto il valore **comune** sulla main (`template=base`, pt 24) e
> lasciata la differenza come override d'istanza a md·lg (32). Il set `boxed` era già
> giusto: di nuovo, l'incoerenza fra fratelli.

## 5. Blocco 2 — il gap che Figma modella fra le voci e il kit dopo ognuna

−16 costante, in due metà da 8: il `margin-top: 8` della `ul.list-unstyled` e il
`margin-bottom: 8` dell'**ultimo** bottone. Figma esprimeva 6 gap dove il kit ne ha 7.
Separata la `ul` dalla `.row.row-space` (che conserva il legame a
`component/main/row-space/margin-top`), con `paddingTop 8` e `paddingBottom 8`.

## 6. Blocco 6 — di nuovo il titolo, di nuovo con lo stile pronto

La `h2` delle `main-pills` indossava `heading/large` dove esiste
`component/main-pills/heading`, costruito apposta (24/36 fino a md, alias `pop` a lg). Più
il distacco h2→elenco: kit **16/16/24/24**, Figma 20 fisso (8 di `paddingBottom` + 12).

## Due trappole nuove, pagate qui

> **Un legame su una main può non arrivare all'istanza per due ragioni diverse, e si
> distinguono guardando `overrides`.** Il `paddingBottom` del button-group non si vedeva
> perché la geometria era **stantia**: il valore era già 8 sull'istanza e la scatola
> renderizzava 44 invece di 52. Il titolo delle card icona non arrivava perché l'istanza ha
> un **override su `textStyleId`** (nodo `12525:198`, insieme a `fills`). Il primo si scioglie
> con un giro di ricalcolo, il secondo no: va riscritto su ogni istanza.

> **Il giro di riconciliazione dell'08/08 forzava solo il `primaryAxisSizingMode`, che su un
> auto-layout `HORIZONTAL` è la LARGHEZZA.** L'altezza di quei frame non è mai stata
> ricalcolata: `counterAxisSizingMode` `FIXED → AUTO` (sicuro, perché si torna al valore di
> partenza) ha mosso **147 button-group su 592**. Su un frame orizzontale l'asse da sbloccare
> è il counter, non il primary.

> **`clone()` di una variante perde i `componentPropertyReferences` dei discendenti.** La
> property risultava impostata col valore giusto (`componentProperties` lo mostrava) e il
> TEXT continuava a rendere il default: nessuna delle due letture, da sola, dice che il
> legame fra property e nodo non c'è più. Si vede solo confrontandole.

> E due già note, ripagate: clonare una variante con uno **SLOT** produce un FRAME
> (`createSlot()` è metodo del COMPONENT); `swapComponent` **conserva gli override** della
> main precedente (qui il padding 4/4 al posto di 12/12) e il sizing mode.

## Stato

| | xs | sm | md | lg | Σ |
|---|---|---|---|---|---|
| apertura (13/08) | −151,28 | −61 | −44 | −60 | 316,28 |
| dopo margine + `sr-only` | −104,28 | −14 | −13 | −29 | 160,28 |
| **dopo questa ripresa** | **−2,28** | **−10** | **−9** | **−1** | **22,28** |

Blocchi: 1 · 2 · 4 a **delta 0**; 3 e 5 al residuo dichiarato dello 0,55 per card icona;
6 a −8 a sm·md.

### Che cosa resta, misurato

1. **Blocco 6, −8 a sm e md.** Le voci di `.list-tailback.list-arrow-large` hanno nel kit
   `padding: 4px 12px 4px 40px`; in Figma l'indentazione è 30 (indicatore 24 + gap 6) e non
   c'è il padding destro di 12. Con 10px di larghezza in più una voce **non va a capo** dove
   il kit la manda. È la stessa classe del punto 2: una composizione (`list-arrow` +
   `list-arrow-large` + `list-tailback`) che il set non sa esprimere.
2. **Il residuo 0,55 per card icona** (b3 −2,19 a xs, b5 −1). Non riproducibile: line box del
   CSS contro `max(figli)` dell'auto-layout. Dichiarato.
3. **Il cancello visivo a scala 1** non è stato eseguito: gli scatti del kit
   (`scratchpad/kit-render/`) sono gitignored e vanno rifatti in un container fresco con
   `tools/gate/scatta_pagine.mjs --fermo`.

### Aperto su altre pagine, come conseguenza

- **~290 istanze di `Card/simple/icon` `CTA-on-title=true`** fuori da `assistenza-home`
  hanno ancora l'override su `textStyleId` che le tiene a 16/24. Vanno riscritte una per una
  (la main è già giusta). ⚠ Camminare l'intera page «Pagine di esempio» in un colpo va in
  **timeout**: si lavora per frame, e gli id dei 200 frame si prendono con una camminata che
  si ferma al frame.
- **`assistenza-chiamaci`** ha gli stessi 4 `content-heading` su `heading/large`.

## Cancello visivo eseguito — e ciò che ha trovato

Scatti del kit rifatti con `node tools/gate/scatta_pagine.mjs --pagine=assistenza-home
--larghezze=414,768,1024,1200 --fermo` (altezze 4618,28 · 4570 · 4100 · 3924, identiche a
`kit-altezze.tsv`), frame Figma scaricati e confrontati con `tools/gate/blocchi.py`.
Materiale in `scratchpad/gate-assistenza-home/`.

Blocchi 8×8 accesi: **18,7 % a xs**, **11,5 % a lg**. Il numero è alto rispetto alle pagine
già chiuse (`approfondimento` 14,3 %, `vol-01` 12,7 %) perché la pagina è molto più densa di
testo, e il diff a blocchi accende ogni glifo antialiasato. **Il valore del cancello qui non
è stato il numero: sono stati i due difetti che ha nominato.**

### 1. La numerazione delle card (contenuto)

Il kit numera le cinque card di `content-main` via SSI (`#set var="id" value="_01"`…):
«Sicurezza online n_01» e «Vedi tutto n_01». In Figma erano tutte «n». Corretto sulle 4
bande. *Effetto sul diff a blocchi: 18,80 % → 18,69 %.* Praticamente nullo — e questo è il
dato: **un contenuto sbagliato che non cambia l'impaginazione non si vede in nessuna misura
aggregata**, né nelle altezze né nella percentuale di blocchi. Si vede solo guardando.

### 2. La freccia che non c'era — un difetto di `link/default`, non di questa pagina

Nel kit il titolo delle card icona è `<h3><a>Lorem <span class="icon">…001b-arrow-forward-m…`
In Figma la freccia **non si disegnava**, benché l'istanza dichiarasse `Has Icon=true` e
`Icon Position=trailing` e il nodo `icon-wrap` risultasse `visible: true`.

> **Due portatori della stessa presenza, e solo uno è cablato.** Nella variante
> `Icon Position=trailing` di `link/default` il wrapper è acceso e legato alla property
> (`componentPropertyReferences.visible = "Has Icon"`), ma l'**istanza del glifo dentro il
> wrapper** è `visible: false` **a mano, senza alcun riferimento**. Risultato: chi chiede
> l'icona in coda riceve una scatola 24×24 vuota. Nella variante `leading` il glifo è acceso,
> quindi il difetto è invisibile finché non si usa `trailing` — ed è simmetrico al difetto già
> trovato sull'icona X dell'header, dove il portatore inerte diceva un'altra cosa.

Corretto sulle **4 varianti** del set con una guardia che accende il glifo solo dentro un
wrapper attivo o pilotato da `Has Icon`. Zero effetto sulle altezze (il wrapper occupava già
il suo spazio), **+0,02 % sul diff a blocchi**: la misura aggregata non sa distinguerlo dal
rumore.

> **Un difetto che non muove nessun numero non è un difetto piccolo: è un difetto che nessuna
> misura poteva trovare.** È la ragione per cui il cancello visivo non è sostituibile dal
> confronto di altezze, ed è la direttiva dell'utente («è facendo la verifica visiva accurata
> sulle pagine d'esempio che si trovano gli errori sia nei template sia nei pezzetti che li
> compongono») verificata una volta di più.

### Il conteggio delle istanze da correggere era sbagliato, e l'ho verificato prima di eseguirlo

Avevo scritto «~290 istanze di `Card/simple/icon` da riscrivere». Passando i **200 frame di
pagina** uno per uno: **176 istanze, tutte già a `heading/small`**. La correzione della main
era arrivata ovunque *tranne* alle 24 di `assistenza-home`, le uniche con un override su
`textStyleId`. Le 312 di `getInstancesAsync` comprendevano le copie sulle board e i doppioni
dei nodi dentro gli slot — la trappola già scritta, in cui sono caduto in fase di
*previsione*.

> **Il selettore per nome non trova gli stessi oggetti su pagine diverse.** Le card icona si
> chiamano `cards-default-icon-NN` dove qualcuno le ha rinominate come l'include, e
> `Card/simple/icon` (il nome del componente) altrove: un primo giro su 120 frame ha
> risposto «zero card» ed era il selettore, non il file.

### 3. La freccia era anche mal allineata — e la causa è uno `stretch`

Rilievo dell'utente sul titolo della card **default icon**. Misura al pixel (bbox
dell'inchiostro, testo e freccia separati sulla banda del titolo):

| | centro testo | centro freccia | scarto |
|---|---|---|---|
| kit | 1074,5 | 1074,0 | **−0,5** |
| Figma, prima | 1073,0 | 1070,5 | **−2,5** |
| Figma, dopo | 1073,0 | 1073,0 | **0,0** |

> **Un figlio `FILL` non ha una posizione: ha l'altezza del fratello più alto.** L'`icon-wrap`
> dentro `link/default` è `layoutSizingVertical: FILL`, quindi si stira all'altezza della riga
> e il glifo si centra lì dentro. Con l'etichetta a **16/24** la riga è 24 e il centro della
> scatola coincide col centro dell'inchiostro: perfetto. Con l'etichetta a **20/30** — cioè
> dopo aver corretto lo stile del titolo — la riga diventa 30 e i due centri divergono di
> 2,5, perché l'inchiostro di Inter non sta al centro della sua line box. **Il difetto non
> è stato introdotto dalla correzione precedente: è stato scoperto da essa.** Nel kit lo
> stesso lavoro lo fa `vertical-align: middle`, che si aggancia a `baseline − x-height/2`,
> cioè all'inchiostro e non alla scatola. Reso con `paddingTop: 5` sul wrapper.

> **Un override di property che cambia variante rompe l'identità dei figli.** Il rientro messo
> sulla main non arrivava alle istanze di `assistenza-home` e arrivava a quelle di
> `appuntamenti-home`. La differenza: la card main montava `link/default` nella variante
> **`leading`** e le pagine la scambiavano a **`trailing`** — che è **un altro COMPONENT**, con
> altri id di figli, e due fratelli chiamati entrambi `icon-wrap` rendono ambigua la
> rimappatura per nome. Portata la main su `trailing` (che è anche ciò che dice il kit: nel
> markup l'icona sta **dopo** il testo), l'override diventa ridondante e l'eredità funziona.
> Su `assistenza-home` è servito comunque scrivere i 48 nodi, perché l'override
> `componentProperties` resta.

Effetto sulle altezze: `gamma`, `a04`, `b05`, `serv-online-pagamenti` si muovono, perché
spostare l'icona da prima a dopo l'etichetta cambia lo spazio del testo e quindi l'andata a
capo. È il comportamento fedele. `assistenza-home` resta a **Σ 22,28** e le undici pagine
chiuse a Σ≈0 non si muovono.

---

## Nota di una sessione parallela — e una mia diagnosi da correggere

Questo giro è stato lavorato **in contemporanea da due sessioni** sullo stesso file Figma
(questa, PR #26, e quella della PR #27 che ha prodotto il testo qui sopra). Le due misure
concordano sul risultato — Σ**22,28**, blocchi 1 · 2 · 4 a zero — ma una mia conclusione va
corretta.

> **Avevo attribuito alla «geometria stantia» un cambiamento che era di un'altra sessione.**
> Avevo letto la card a **220 / 516**, poi a **236 / 510**, e avevo spiegato la differenza
> con una lettura stale del Plugin API. È una spiegazione plausibile e in questo progetto
> già vera altre volte — ma qui la causa più semplice è un'altra: **la card è stata corretta
> mentre la misuravo**. Il file cambiava sotto la sonda.
>
> La lezione non è che la geometria stantia non esista: è che **quando due spiegazioni
> reggono, quella che coinvolge un agente attivo va verificata per prima**, perché è
> falsificabile in un secondo — basta guardare se qualcun altro sta scrivendo sullo stesso
> file. Non l'ho fatto, e ho scritto una diagnosi più esotica del necessario.

Resta valida e utile l'attribuzione dei sei blocchi che avevo rifatto sui numeri nuovi,
perché è indipendente dalla causa:

| blocco | xs | sm | md | lg |
|---|---|---|---|---|
| 1 · `display-pop concept-a` | **0** | **0** | **0** | **0** |
| 2 · `content-multiwrap` | 0 † | **0** | **0** | **0** |
| 3 · `content` | −2,19 | −2 | −1 | −1 |
| 4 · `content-main` | **0** | **0** | **0** | **0** |
| 5 · `content-multiwrap` | −1,09 | −1 | −1 | −1 |
| 6 · `display-pop` | 0 | **−8** | **−8** | 0 |

† a xs il kit lo rende `0×0` e in Figma è `visible: false`.

E due rilievi che restano aperti, trovati da questo lato:

- **Blocco 6** (`content display-pop`): **−8 a sm e md**, zero a xs e lg — kit `.content-wrap`
  430 · 294 · 302 · 276, Figma 430 · 286 · 294 · 276 (misure in `scratchpad/ah-b6.json`).
  ⚠ nel kit il `col-md-10 col-md-push-1` di quel blocco è **più alto della riga** a xs e sm
  (446/430, 318/294) e coincide a md·lg: c'è un margine che sporge, come `.map` su
  `cerca-mappa` — quindi il confronto va fatto sulla **posizione del blocco successivo**, non
  sull'altezza dichiarata.
- `ul.list-arrow.list-bordered` è larga **574** dentro un `panel` di **356** a xs.
