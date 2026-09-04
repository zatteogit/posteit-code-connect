# Schermata `assistenza-home` — ciclo per schermata (aperta 13/08)

Scelta con `python3 tools/gate/classifica.py --form`: prima aperta dopo la chiusura di
`cerca-mappa`. **Σ|Δ| 316,28** — `−151,28 / −61 / −44 / −60`.

⚠ Sezione **Assistenza**: il frame `lg` è a **1200**, non 1334. Confronto visivo contro
`scratchpad/kit-render/assistenza-home-1200.png`.

Frame: xs `12704:75321` · sm `12704:75412` · md `12704:75503` · lg `12602:25249`.

## Passo 1 — header e footer combaciano, il difetto è tutto in `main`

| | header | `main` kit/Figma | footer | **Δ** |
|---|---|---|---|---|
| xs 414 | 96 = 96 | 3981,28 / 3830 | 541 = 541 | **−151,28** |
| sm 768 | 108 = 108 | 4019 / 3958 | 443 = 443 | **−61** |
| md 1024 | 108 = 108 | 3395 / 3351 | 597 = 597 | **−44** |
| lg 1200 | 108 = 108 | 3219 / 3159 | 597 = 597 | **−60** |

Terza schermata di fila con questa firma (dopo `banner` e `cerca-mappa`): header e footer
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

## Chiusura del blocco 6 (13/08) — e la diagnosi scritta qui sopra era sbagliata

La voce «resta il blocco 6, −8 a sm e md» diceva: *«in Figma l'indentazione è 30 e non c'è il
padding destro di 12. Con 10px di larghezza in più una voce non va a capo dove il kit la
manda.»* Rimisurato, **nessuna delle tre affermazioni reggeva**: la differenza di larghezza
era 4 e non 10, la prima voce va a capo **in entrambi**, e il −8 non è un punto di andata a
capo. Sono usciti invece **tre difetti veri**, di cui uno strutturale e grosso.

### 1. `col-md-10 col-md-push-1` applicato già a sm — la terza volta

Stesso difetto di `banner` e di `cerca`, e le due variabili esistevano già. Figma legava
`tech/grid/width/content/col-10` come **larghezza fissa** e `tech/grid/width/container/col-1`
come `paddingLeft`, a tutte le bande da sm; il kit applica `col-md-*` **solo da md**.

| a sm | kit | Figma prima | dopo |
|---|---|---|---|
| pillola | x 24, w **720** | x 86, w **596** | x 24, w 720 |

Rimesso con la ricetta già scritta: colonna **`FILL`** con `maxWidth` su
`tech/grid/width/content/col-md-10` e `paddingLeft` del `row` su
`tech/grid/width/container/col-md-push-1`. Nessun numero nuovo, **zero altezze mosse**.

### 2. Il gap fra freccia e testo è 4, non 6 — e non era nemmeno costante

Il kit distingue due composizioni:

| | padding del `li` | `::before` | indentazione |
|---|---|---|---|
| `.list-arrow-large li` | 4/0/4/**30** | assoluta a left **0** | 24 + gap **6** |
| `.list-arrow-large.list-tailback li` | 4/**12**/4/**40** | assoluta a left **12** | 24 + gap **4** |

`core.css:10930-10951`. In Figma i 10 item di `assistenza-home` avevano gap **0 e 6 mescolati**
(incoerenza fra fratelli) e quelli di `cerca` gap 6. Messi a **4** su tutti e 80. Dopo:
freccia a **29 · 49 · 147 · 152** e testo **57/328 · 77/295 · 175/324,5 · 180/408** — il kit dà
57/328 · 77/295 · 175,33/324,66 · 180/408.

`.list-tailback.list-arrow.list-arrow-large` compare **una volta sola in tutto il kit**
(`pills-light-usefull-link-01`): non paga una famiglia Figma, paga l'override. È il criterio
di `cerca-risultati-luoghi` applicato al contrario — lì un componente per un consumatore, qui
un override per una composizione unica.

### 3. `item-min-width` di `cerca` non toglieva il gutter

`component/main-pills/collection-link/item-min-width` (**40 consumatori, tutti su `cerca`**)
valeva 356 · 335 · 364,5 · 448 e produceva voci **12 troppo larghe**. Nel kit il `li` è metà
della `ul`, che sborda di 12 per lato (`.list-arrow-large.list-tailback { margin: 0 -12px }`)
e porta `padding-right: 12`: il gutter fra le colonne è **12+12 = 24** e sta *fra* le voci,
non dentro. Corretta a **356 · 323 · 352,5 · 436** con `itemSpacing: 24` sulla lista. Dopo, la
seconda colonna parte a **396 · 523,5 · 612** dove il kit dà 396 · 523,99 · 612.

> È la stessa aritmetica delle due famiglie `tech/grid/width/{container,content}`: **il gutter
> non appartiene alla colonna, appartiene alla riga.** Un `min-width` che lo include sbaglia
> di 12 e non lo dice, perché la scatola totale torna lo stesso.

## Il −8 di sm e md: è clearing dei float, ed è la stessa classe di `cerca`

Misurato al pixel: a sm la prima voce è alta **56** (due righe) e il float la fa uscire dalla
colonna sinistra, che diventa `56 · [buco 8] · 32 · 32 · 32 · 32` = **192**, contro i 160
della destra. Un impacchettamento per righe dà 184. Le colonne del kit **non sono pari/dispari**:

| | sinistra | destra |
|---|---|---|
| xs (una colonna) | 0,1,2,3,4,5,6,7,8,9 | — |
| **sm · md** | **0, 3, 5, 7, 9** | **1, 2, 4, 6, 8** |
| lg (tutte alte 32) | 0, 2, 4, 6, 8 | 1, 3, 5, 7, 9 |

Figma metteva pari/dispari **a tutte e quattro le bande**. A lg è giusto per coincidenza (le
voci sono tutte alte uguale) e a xs, dove le due colonne si impilano, la concatenazione dava
`0,2,4,6,8,1,3,5,7,9` invece dell'ordine del DOM. **Corretta la ripartizione a xs, sm e md**:
altezze invariate, testi al posto giusto.

> **Il buco di 8 no.** `assistenza-home` modella due colonne statiche e `cerca` un `WRAP`:
> sulla prima si potrebbe piazzare l'8 a mano, sulla seconda no. Riprodurlo darebbe geometria
> giusta e comportamento falso su una sola delle due, ed è la stessa scelta già dichiarata su
> `cerca` il 12/08. **Resta residuo dichiarato su entrambe.**

## Cancelli

- **200 altezze identiche alla base**: nessuna delle correzioni tocca l'impaginazione
  verticale — sono larghezze, indentazioni e ordine. Le 12 schermate chiuse restano ferme.
- Blocchi 8×8: **18,56 % xs · 17,22 % sm · 14,04 % md · 11,50 % lg** (xs era 18,69 %, lg
  11,5 %). Le regioni accese al footer sono il ~20px di scorrimento interno dell'**include del
  footer**, già aperto e condiviso da tutte e 50 le pagine; quelle a metà lista sono lo
  scorrimento del −8.
- Geometria della lista, kit contro Figma alle quattro bande: freccia **0 · 0 · 0 · 0**, testo
  **0 · 0 · 0,33 · 0** in x e **0 · 0 · 0,16 · 0** in larghezza.

## Stato finale

| | xs | sm | md | lg | Σ |
|---|---|---|---|---|---|
| apertura | −151,28 | −61 | −44 | −60 | 316,28 |
| dopo margine + `sr-only` | −104,28 | −14 | −13 | −29 | 160,28 |
| dopo la ripresa | −2,28 | −10 | −9 | −1 | **22,28** |
| **dopo il blocco 6** | −2,28 | −10 | −9 | −1 | **22,28** |

Σ non si muove perché il blocco 6 non aveva difetti di **altezza** oltre al clearing: aveva
148px di larghezza sbagliata a sm, 4px di indentazione a tutte le bande e i testi nelle
colonne sbagliate. **Nessuno dei tre si vede in una misura di altezza** — è la ragione per cui
il ciclo per schermata non finisce quando Σ smette di scendere.

### Aperti, nominati qui

1. **Il −8 di sm e md** su `assistenza-home` e `cerca`: clearing dei float, dichiarato.
2. **Il residuo 0,55 per card icona** (−2,28 xs, −1 lg): line box del CSS contro `max(figli)`.
3. **L'include del footer** si sposta di ~20px al suo interno a sm: vale per tutte e 50 le
   pagine, va misurato al turno di una schermata dove il footer è il soggetto.
4. **Lo stesso blocco su `gamma` e `scheda-default`.** Il kit include
   `pills-light-usefull-link-01` anche lì. In Figma su `gamma` il blocco esiste ma si chiama
   `content (Link utili)`, usa `col-sm-10 col-sm-push-1` (il kit dice `col-md-*`) e il
   `main-pills` rende **1164 dentro una colonna di 946**; su `scheda-default` c'è **solo il
   titolo**, la lista manca. Trovati solo perché il censimento per nome `tailback` aveva
   risposto «non ci sono» — *il selettore per nome non trova gli stessi oggetti su pagine
   diverse*, terza volta.

---

## Nota di metodo: due sessioni sullo stesso file, e una mia diagnosi da correggere

Questa schermata è stata lavorata **in contemporanea da due sessioni** sullo stesso file
Figma e sullo stesso repo (PR #26 e PR #27). Le misure hanno sempre concordato sul risultato,
ma una conclusione scritta dal lato #26 va corretta.

> **Avevo attribuito alla «geometria stantia» un cambiamento che era di un'altra sessione.**
> Avevo letto la card della griglia a **220 / 516**, poi a **236 / 510**, e avevo spiegato la
> differenza con una lettura stale del Plugin API — costruendoci sopra anche una lezione sul
> fatto che *due numeri che tornano non si validano a vicenda se vengono dalla stessa
> lettura* (il −16 per card × 5 dava esattamente il −80 della griglia). La lezione resta
> vera in generale, ma qui la causa più semplice era un'altra: **la card è stata corretta
> mentre la misuravo**.
>
> La regola che ne esce: **quando due spiegazioni reggono, quella che coinvolge un agente
> attivo va verificata per prima**, perché si falsifica in un secondo — basta guardare se
> qualcun altro sta scrivendo sullo stesso file. Non l'ho fatto, e ho scritto una diagnosi
> più esotica del necessario.

Conseguenza operativa, già in `HANDOFF.md`: al check-in di una PR, **controllare sempre se
`main` è avanzato e mergiarlo**. Il 13/08 alle ~19:40 e alle ~04:55 del 14/08 la PR #26 era
`dirty` proprio per questo, e il conflitto era ogni volta su questo file.

## Riapertura del 26/08: Σ 300,87 → 1,57, e due difetti soli

La fotografia live del 25/08 aveva riaperto la schermata (era chiusa a Σ 22,28 il 13/08).
La scomposizione a due livelli l'ha ridotta a **due cause**, e nessuna delle due era di
questa pagina: una è di una **famiglia di card con 72 istanze**, l'altra è un padding
d'istanza a due bande su quattro.

**Livello 1 — header e footer combaciano, tutto il delta è in `main`.** Header 96·108·108·108
e footer 541·443·597·597, il kit al pixel: quindi il delta di pagina
(+82,02 / +48,65 / +145,10 / +25,10) sta tutto dentro `main`.

**Livello 2 — sei blocchi, e uno spiega il 100 %.**

| blocco | xs | sm | md | lg |
|---|---|---|---|---|
| 0 hero `concept-a` | 0 | 0 | **−8** | **−8** |
| 1 multiwrap `hidden-xs` | 0 | 0 | 0 | 0 |
| 2 «Contatta l'assistenza» | +0,01 | −0,90 | −0,45 | −0,45 |
| 3 **`content-main`** | **+80** | **+48** | **+152** | **+32** |
| 4 multiwrap «Altri servizi» | +1,01 | +0,55 | +0,55 | +0,55 |
| 5 `display-pop` | 0 | 0 | 0 | 0 |

### Il blocco 3: un difetto di famiglia, non di pagina

Dentro `content-main` le due prime righe (`h2` 68·68·68·74 e searchbar 84) sono **esatte**;
tutto sta nella riga delle card. E lì l'aritmetica torna alla cifra a tutte e quattro le bande:
la card `simple/default` è **+16 a xs, sm e lg** e **+76 a md**, e le righe di card sono 5 · 3 · 2 · 2.
`5×16 = 80`, `3×16 = 48`, `2×76 = 152`, `2×16 = 32`.

La causa: lo SLOT `Bottoni` mostrava **i due bottoni di default ereditati** — `Label Text = «Button»`,
`Size = default` (52), `Has Icon = true` — dove il kit dà **un solo `.btn.btn-xs.btn-primary` senza
icona** («Vedi tutto n_0N»). A md i due non stanno affiancati in 247px e vanno a capo: 52+8+52 = 112
invece di 36, cioè i +76.

> **Quando ogni consumatore mostra la stessa cosa e nessuno la vuole, il difetto è del main.**
> Censite **72 istanze su 4 pagine** (`assistenza-home`, `cerca-mappa-risultati`, `profilo`,
> `glossario`) camminando i 200 frame a taglio interlacciato: **una firma sola**, identica su tutte
> e 72 — i due bottoni di default. Nessun consumatore aveva mai autorato lo slot. È la firma già
> pagata su `Card/picture`, con il segno opposto: là 88 istanze su 88 **sovrascrivevano** la stessa
> cosa, qui 72 su 72 **subiscono** la stessa cosa.

> **E i quattro consumatori vogliono quattro CTA diverse**, quindi lo SLOT è il carrier giusto e il
> contenuto è per pagina: `assistenza-home` un `.btn-xs.btn-primary`; `glossario` **nessuna CTA**;
> `profilo` un `.btn-xs.btn-default.btn-link` con `001b-arrow-forward-m`; `cerca-mappa-risultati`
> **due**, `.btn-xs.btn-secondary` + `.btn-cta.btn-xs.btn-primary.pull-right`. Ciò che accomuna tutti
> e quattro è **`.btn-xs`**: per questo il default della main è ora *un* bottone `Size=xs`, senza
> icona. Le altre tre pagine si sono mosse **verso** il kit senza toccarle —
> `cerca-mappa-risultati` 239,94 → **79,94**, `profilo` 140 → **60**, `glossario` 416,62 → **320,62**.

> ⚠ **La correzione sulla main non ha mosso NIENTE finché non si è forzato il ricalcolo.** L'istanza
> della card leggeva già 510 (il valore del kit) mentre la pagina continuava a dire 3949,10: la
> geometria stantia stava **sopra** la card. La leva che scioglie è un tocco in **sola lettura** di
> `absoluteBoundingBox` su tutto il sottoalbero (16 livelli): il round-trip di
> `primaryAxisSizingMode` è una **scrittura**, e scrivere dentro un'istanza annidata rigenera gli id
> dei fratelli — la prima corsa è morta con «Node with id … not found» a metà camminata.

### Il blocco 0: il `margin-top` del `.btn` che manca a md e lg

`abstract-advantage` misurava 84 dove il kit dà 92, e **solo a md e lg**. Il `btn-container` aveva
`paddingTop 24`; il kit dà `mt-3 mt-md-4`, cioè 24 di utility **più** gli 8 del `margin-top` del
`.btn` (`core.css:9118`) = **32**. A xs (24 = 16+8) e a sm (24 = 16+8) il valore era già giusto:
la banda dove il difetto morde è quella dove l'utility cambia, e chi ha scritto i quattro letterali
ha copiato il valore di sm su md e lg senza aggiungere l'utility nuova.

> **Un letterale per banda esprime qualunque rampa e non ha nessun cancello.** È la stessa classe già
> nominata sui `.btn-container` il 19/08: *«un `mt-md-4` mancante costa 8px su due bande, cioè
> esattamente la taglia che passa sotto ogni misura di pagina»*.

### Il pixel del wrap `.sr-only`

La somma dei sei blocchi supera `main` di **1 esatto a tutte e quattro le bande** — una costante, cioè
una causa sola. È il primo `.content-wrap` di «Altri servizi», che porta `class="… sr-only"`: Bootstrap
gli dà **`margin: -1px`**, e la regola `.content-wrap { position: relative }` **batte** l'`absolute` di
`.sr-only`, quindi il wrap **è in flusso** e il suo `margin-top` negativo esce dal blocco. Misurato: il
blocco 4 comincia a 2619 dove il precedente finisce (col margine) a 2620.

L'auto-layout non sovrappone: il portatore è il `paddingBottom` del blocco **precedente**, che si
accorcia di altrettanto (24 → 23 a xs, 32 → 31 da sm) — la stessa ricetta già usata per il
`margin-top: -32` di `.content-multiwrap`, con la ragione scritta nel nome del nodo.

> **`.sr-only` con `position: relative` non è invisibile al layout: è invisibile e basta.** Un
> elemento nascosto ai vedenti che però **occupa 32px di flusso e ne toglie 1** è il tipo di dettaglio
> che nessuno cerca, perché il nome dice «non si vede».

**Esito: 4619,30 · 4569,65 · 4100,10 · 3924,10 contro 4618,28 · 4570 · 4100 · 3924.**
Delta **+1,02 / −0,35 / +0,10 / +0,10**, Σ **1,57**. Quattro blocchi su sei a delta 0; i due residui
sono frazioni di line box sulle card icona (Figma porta ≈+0,5 per card: a xs le due si impilano e
fanno +1,01, da sm ne comanda una sola e fa +0,55). **196 bande su 200 ferme**, e le quattro mosse
sono `assistenza-home`.

### Il cancello visivo (26/08): sei difetti, e le 200 altezze ferme alla cifra

Diff a blocchi 8×8 **17,03 / 10,82 / 9,72 / 9,07 % → 14,46 / 10,82 / 9,72 / 7,82 %**, e il
checksum delle 200 altezze **556.516,8827 prima e dopo l'intero giro**. Nessuno dei sei
difetti era visibile a un cancello numerico: è la direttiva del 19/08 in forma di conto.

| | Figma | kit |
|---|---|---|
| CTA dell'hero | «Acquista online» | **«Chatta con l'assistente digitale»** |
| titoli delle card icona (blocco 2) | Lorem · **Card simple icon** · Scrivi · **Card simple icon** | Lorem · **Chatta** · Scrivi · **Vieni in Poste** |
| titoli delle card icona (blocco 4, ×2) | **Card simple icon** | **Lorem ipsum** |
| bottoni delle 5 card (blocco 3) | «Button» | **«Vedi tutto n_01…n_05»** |
| allineamento di quei bottoni | sinistra ovunque | **sinistra a xs, centro da sm** |
| `h2` di `main-pills` a xs | sinistra | **centrata** (`core.css:13375`) |
| virgolette del `<q>` | `“…”` (U+201C/D) | **`«…»`** — le rende il browser in italiano |

> **Un `btn-container` con DUE utility di allineamento non è centrato né a sinistra: è l'uno e
> poi l'altro.** Il kit dà `btn-container-xs-left btn-container-center`: a xs
> `.btn-container-xs-left .btn { float: left }` (`core.css:12751`) vince sul `text-align: center`
> del contenitore, da sm resta il centraggio. Misurato: il bottone sta a x=29 dentro un container
> 29..385 a 414, e a 126,77 dentro 49..347 a 768. Avevo centrato tutte e quattro le bande e il
> cancello xs è **salito** da 14,58 a 17,03: la correzione giusta a metà è una regressione.

> **L'incoerenza fra fratelli ha trovato l'ultimo difetto senza il kit.** Su venti
> `button-group` di `content-main`, **diciannove** erano `FILL` e uno — la prima card a lg —
> `HUG` a **656 dentro una card da 364**: il bottone usciva 170px a destra del suo posto. La
> scatola era incoerente col proprio genitore, e questo si legge senza aprire il kit.

> **Un carattere non è un dettaglio tipografico quando lo sceglie il browser.** Il kit scrive
> `<q>associareb il numero…</q>` e non mette nessuna virgoletta: le mette il rasterizzatore
> secondo la lingua del documento, e in italiano sono i **caporali**. Figma aveva le doppie
> alte — cioè quello che si ottiene copiando il testo *reso* da un browser configurato in
> un'altra lingua, o scrivendolo a mano.

**Due regioni verificate e archiviate come rasterizzazione, non come difetto**: l'header
(picco 101,7, ma righe e colonne d'inchiostro **identiche** — 9..47 e 43..48 in entrambi) e il
footer. E i chip delle FAQ, che *sembravano* più leggeri in Figma: le larghezze sono
265 · 566 · 419 · 385 · 471 · 492 · 693 contro 264,88 · 565,5 · 418,88 … del kit, cioè **il peso
è quello giusto** — un font più leggero darebbe scatole più strette.

> **Il confronto a scorrimento separa «testo diverso» da «testo spostato», e qui ha salvato due
> falsi allarmi.** Sulla banda y 280..303 un `dy=+1` porta la differenza da 24,69 a **8,79**:
> rasterizzazione. Sulla banda y 416..471 nessuno scostamento fra −4 e +4 la abbassa (79
> ovunque): contenuto — ed era la CTA con l'etichetta di un'altra pagina.
