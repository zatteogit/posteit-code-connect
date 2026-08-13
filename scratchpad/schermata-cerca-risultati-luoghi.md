# Schermata `cerca-risultati-luoghi` — ciclo per schermata (aperta 13/08)

Scelta con `python3 tools/gate/classifica.py --form`: prima aperta dopo `assistenza-home`.
**Σ|Δ| 414** — `−196 / −134 / +46 / +38`.

⚠ Sezione **Cerca**: il frame `lg` è a **1200**, non 1334.

Frame: xs `12704:56970` · sm `12704:57007` · md `12704:57044` · lg `12603:28454`.

> Questo file è una **diagnosi completa, non un lavoro a metà**: i tre blocchi sono misurati
> da entrambi i lati alle quattro bande e ogni delta ha la sua causa. Chi riprende esegue,
> non indaga.

## Passo 1 — testata e piede combaciano, il difetto è tutto in `main`

| | testata | `main` kit/Figma | piede | **Δ** |
|---|---|---|---|---|
| xs 414 | 96 = 96 | 1494 / 1298 | 541 = 541 | **−196** |
| sm 768 | 108 = 108 | 1336 / 1202 | 443 = 443 | **−134** |
| md 1024 | 108 = 108 | 1150 / 1196 | 597 = 597 | **+46** |
| lg 1200 | 108 = 108 | 1184 / 1222 | 597 = 597 | **+38** |

Quarta schermata di fila con questa firma.

## I tre blocchi

Kit `.content` + il suo `margin-bottom`, contro l'altezza Figma (che il `paddingBottom`
include già).

| blocco | xs | sm | md | lg |
|---|---|---|---|---|
| 1 · ricerca (`display-pop`) | **0** | **0** | **0** | **0** |
| 2 · elenco risultati | **−393** | **−121** | **+91** | **+91** |
| 3 · CAP + tabella | **+197** | −13 | −45 | −53 |

Il blocco 1 è già esatto a tutte e quattro le bande. Il difetto sta negli altri due, e il
blocco 2 **cambia segno** perché nel kit si accorcia al crescere della larghezza (853 → 449)
mentre in Figma cresce (460 → 546).

## Blocco 2 — il riquadro non rifluisce, e la causa è che il riflusso è della GRIGLIA

| | xs | sm | md | lg |
|---|---|---|---|---|
| kit `panel panel-tile` (×4) | **199 / 198** | **147 / 146** | **94 / 93** | 94 / 93 |
| Figma (istanza di `Tile/Default`) | 100 | 116 | 116 | 116 |
| Δ sui 4 riquadri | −393 | −121 | +91 | +91 |

**I numeri chiudono il blocco per intero**: l'intestazione (`h2.content-heading.mt-0`) è già
giusta — Figma la rende 36 · 36 · 36 · 42 con `heading/medium`, cioè il kit.

### Anatomia del riquadro nel kit, misurata

`.panel-tile` → `.panel-heading` (padding **8/16 a xs, 16/24 da sm**) → `.tile-row` →
`.tile-col` → `.row.gx-3` (margine `0 −8`) con **tre celle**:

| cella | contenuto | altezza |
|---|---|---|
| `col-xs-12 col-sm-12 col-md-1` | `tile-wrap` p 8/0, `img` 35×43 | **59** |
| `col-xs-12 col-sm-6 col-md-7` | `p.form-control-static.fw-bold` 24 (mt 4) + `span.label-like` 17 (mb 4) | **53** |
| `col-xs-12 col-sm-6 col-md-4` | `tile-wrap.p-0` 52 col `.btn-container.mt-2.m-sm-0` | **68** a xs, **52** da sm |

E le tre disposizioni, che sono il cuore del difetto:

- **xs**: le tre celle **impilate** → 59 + 53 + 68 = 180, + padding 16 + bordo 2 = **198**
- **sm**: l'immagine a **tutta riga**, testo e bottone **affiancati** (entrambi a y 466) →
  59 + max(53, 52) = 112, + padding 32 + bordo 2 = **146**
- **md·lg**: **tutte e tre in riga** (tutte a y 417) → max(59, 53, 52) = 59, + padding 32 +
  bordo 2 = **93**

Il `.btn-container` perde i suoi 8+8 di margine da sm (`mt-2 m-sm-0`): è la ragione per cui
la terza cella passa da 68 a 52.

### Che cosa c'è oggi in Figma, e perché non basta

Il riquadro è un'istanza di **`Tile/Default`** (`10718:165`, assi `layout` × `expanded`,
**112 istanze**), un componente generico «campi in riga»: `Content` → `.building-blocks/tile/content`
→ slot `Fields` con N `tile/field` affiancati. Non ha un asse breakpoint e non ha la forma
del riquadro-risultato.

> **Il riflusso qui non è del componente: è della griglia Bootstrap dentro di esso.** Le tre
> celle sono `col-xs-12 col-sm-12 col-md-1` / `col-xs-12 col-sm-6 col-md-7` /
> `col-xs-12 col-sm-6 col-md-4`, cioè esattamente il caso che la ricetta responsive di
> `CLAUDE.md` risolve con `HORIZONTAL` + `WRAP` + `minWidth` — non con varianti del
> componente.

**Perimetro consigliato**: il contenuto del riquadro è autorato nello **slot della pagina**,
e i quattro frame sono per banda, quindi si può comporre la forma giusta **senza toccare
`Tile/Default`** e senza disturbare le altre 112 istanze. Sono 4 riquadri × 4 bande.
⚠ Prima di scegliere, contare quante altre pagine usano il riquadro-risultato con la stessa
ancora (`cerca-risultati`, `cerca-mappa-risultati` sono candidati): se sono più di una, il
componente dedicato si ripaga.

## Blocco 3 — due cause, entrambe già nominate

| | xs | sm | md | lg |
|---|---|---|---|---|
| `p.fs-large` kit | **28** | 36 | 36 | **44** |
| `p.fs-large` Figma | **72** | 36 | 36 | **36** |
| Δ | **+44** | 0 | 0 | **−8** |
| `main-pills` kit | **331** | 329 | 329 | 329 |
| `main-pills` Figma | **508** | 340 | 316 | 316 |
| Δ | **+177** | +11 | −13 | −13 |

### 1. `.fs-large` è 20/28, non 24/36

`core.css:418` — `.fs-large { font-size: 1.25rem; line-height: 1.75rem }` (**20/28**), e solo
**da 1200** dentro `.display-pop` diventa `1.5rem / 2.25rem` (**24/36**, `core.css:14403`).
In Figma il TEXT indossa `body/large/regular` **24/36 costante**: a xs il testo non entra su
una riga e va a capo (72 contro 28), a lg è **8 più corto** perché la riga del kit è 44
(36 + 8 di margine del `<p>`).

> ⚠ Nota scritta in diagnosi e **superata dall'esecuzione**: qui avevo proposto di creare
> `component/text/fs-large`. Non serviva — il token giusto (`typography/body/…/large`)
> esisteva già ed era solo mal collegato. *Prima di proporre un token nuovo, risolvi quello
> che il nodo consuma già.*

### 2. La tabella: nel kit **scorre**, in Figma cresce

`.table-wrap.table-responsive` ha `overflow-x: auto`, e a xs **la tabella è larga 603,56 in
una scatola da 390**: scorre in orizzontale e le righe restano di una riga di testo
(72,5 · 72,5 · 72 · 72 = 329). In Figma la tabella si adatta alla larghezza, quindi le celle
vanno a capo e il blocco cresce a 508.

> È lo stesso fenomeno già chiuso su `approfondimento` (il viewport della tabella con
> `component/table/viewport/border-width` e la variante `position=start`): qui va applicato
> il **ritaglio orizzontale** con la tabella a larghezza intrinseca dentro un contenitore che
> ritaglia, non una tabella che si adatta.

Il `+11` a sm e il `−13` da md sono il residuo della stessa causa (larghezze di colonna
diverse), e vanno rimisurati **dopo** aver messo lo scorrimento: non sono una terza causa.

## Ordine di esecuzione consigliato

1. **`.fs-large`** (2 variabili + 1 stile): chiude +44 a xs e −8 a lg, e vale su ogni pagina
   che usa l'utility.
2. **Lo scorrimento della tabella**: chiude il grosso del +177 a xs.
3. **Il riflusso del riquadro**: è il pezzo grande (−393 a xs) e va deciso prima se
   comporlo per banda sulla pagina o costruire un componente dedicato.

---

# Esecuzione, passo 1: `.fs-large` — il gemello esisteva e non era collegato

La catena è ed era quella giusta — **TEXT → stile → variabili**: il nodo indossa
`body/large/regular` (un solo segmento, `getStyledTextSegments` lo conferma) e lo stile lega
`typography/body/{size,line-height}/large`. Il difetto stava **una variabile più in là**:
quel token semantico **aliasava direttamente `variant/body/…`** in `Typography Variant`,
che vale 24/36 in `pop` **a tutte e quattro le bande** — mentre la variante `pop` deve
scattare **solo nel modo `lg` di `Responsive`**, ed è quello che il kit dice
(`core.css:418` base 20/28; `:14403` 24/36 solo da 1200).

> ⚠ **Prima avevo scritto che il nodo aveva «legami propri» che scavalcavano lo stile: è
> falso.** `node.boundVariables` di un TEXT elenca anche i legami che gli arrivano **dallo
> stile**, in forma di array per segmento, e sembrano suoi. Il test che discrimina è
> confrontare gli **id** con quelli dello stile: se coincidono — come qui, tutti e cinque i
> campi — non c'è nessun override e non c'è niente da ripulire sul nodo. È la trappola che
> la skill descrive («a per-node reading can be the carrier above showing through»), e ci
> sono cascato leggendo `boundVariables` senza confrontarlo con lo stile.

> **La descrizione della variabile dichiarava il comportamento giusto e il valore non ce
> l'aveva**: «⚠ Varia, ma dal nome non si vede: alias al gemello in Responsive (default 20;
> **pop a lg → 24**)». Il gemello — `semantic/typography/body/{size,line-height}/large`, in
> `Responsive` — **esisteva già con la rampa esatta** (20·20·20·24 e 28·28·28·36) e nessuno lo
> consumava: il semantico lo scavalcava. La correzione è **due `setValueForMode`**, non un
> modello nuovo. È la terza volta in due giorni che il modello giusto era già nel file.

Applicato con una guardia che rifiuta se la rampa del gemello non è quella attesa. Dopo,
`typography/body/size/large` risolve **20·20·20·24 in `pop`** e resta **20 ovunque in
`default`** — per questo le pagine non-pop (fra cui le chiuse) non si muovono.

### E il pezzo che la correzione ha scoperto

Sistemato il corpo, il blocco 3 è passato a **+153 / −21 / −53 / −53**: cioè a sm·md·lg
mancavano **8**. Sono il `margin-bottom` del `<p>`, che a **xs collassa fuori** dalla colonna
(`col-sm-12` non è flottata sotto sm) e da sm resta dentro — **lo stesso meccanismo** del
titolo → `.row-space` di `assistenza-home`. Distacco portato a **16 a xs e 24 da sm**.

## Stato

| | xs | sm | md | lg | Σ |
|---|---|---|---|---|---|
| apertura | −196 | −134 | +46 | +38 | 414 |
| dopo `.fs-large` + distacco | **−240** | **−134** | **+46** | **+46** | **466** |

> Σ **sale**, e va letto insieme al resto: il +44 di troppo a xs **stava cancellando** parte
> del −393 del riquadro. È lo stesso pattern di `assistenza-home` — la misura che autorizza
> una correzione non è il delta del blocco, è la somma delle cause.

Blocco 3 ora a **+153 / −13 / −45 / −45**: resta **solo la tabella**.

### Effetto sulle altre pagine — il token vale su 17

Σ sulle 50 pagine **84.007,80 → 83.821,62 (−186)**, **tutte e 11 le pagine chiuse ferme**.
Migliorano `scheda-default` (−156 a xs), `landing` e `premium` (−156), `home` (−84),
`brand` (−52), `serv-online-*` (−52), `index`, `cerca-spedizioni`.

⚠ **Il ricalcolo va propagato a mano lungo la catena degli antenati.** Cambiare il token
aggiorna i TEXT ma lascia stantie le scatole sopra: `cerca-risultati-luoghi` non si muoveva
di un pixel con il testo già a 28. La forma economica è raccogliere le **catene** dei soli
nodi legati e fare il round-trip su quelle (2 chiamate per 200 frame), non ricalcolare gli
alberi interi — che va in timeout.

## Restano, in ordine

1. **La tabella dei CAP** (+153 a xs, −45 da md): nel kit `.table-responsive` scorre.
2. **Il riflusso del `panel-tile`** (−393 a xs): il pezzo grosso. ⚠ **Il conto è cambiato due
   volte** — v. «Il perimetro del riquadro» qui sotto, che è la versione buona.

# Esecuzione, passo 2: la tabella dei CAP — md e lg chiusi, e dove NON può stare il legame

Due cause trovate scomponendo il blocco, non una:

| | kit | Figma prima | correzione |
|---|---|---|---|
| didascalia `<caption>` | **40** = 8 + 24 + 8 | 28 (TEXT 20 + gap 8) | interlinea 24 e `paddingTop 8` sul wrap |
| `margin-bottom` delle `.main-pills` | **16 · 24 · 32 · 32** | assente | `paddingBottom` sulla `col-sm-12` |

Con queste due il **blocco 3 chiude a md e lg**: `−1`, che è il mezzo pixel delle righe (il
kit dà 72,5 · 72,5 · 72 · 72 = 289, Figma 4 × 72 = 288).

## Le colonne: proporzionali nel kit, equidistribuite in Figma

Misurate alle quattro bande, le proporzioni sono **costanti**: **27,42 / 33,52 / 19,05 /
20,00 %**. L'auto-layout divide lo spazio libero in parti uguali, quindi con quattro celle
`FILL` la seconda colonna (33,52 %) è troppo stretta e il contenuto va a capo: è **tutto** il
`+23` di sm, e a xs si somma al fatto che la tabella non tiene la larghezza intrinseca.

> **Il carrier delle larghezze non può stare sull'istanza.** Provato: `layoutSizingHorizontal
> = 'FIXED'` + `setBoundVariable('width', …)` sulle celle **non prende** — le celle sono
> uscite tutte a **200**, cioè il valore della **main**. È la trappola già scritta («la
> larghezza di un FRAME che appartiene alla struttura interna di un'istanza non è
> sovrascrivibile»), e `FIXED` non fa altro che congelare il valore del componente. Il giro è
> stato annullato.

> **E non può stare nemmeno sulla main.** In `approfondimento` il legame funziona perché sta
> sulla main di `.building-blocks/table/row-bordered`, che serve **quella** forma di tabella.
> Qui la main è `.building-blocks/table/row` `columns=4`, e le sue varianti hanno **44
> istanze** su altre tabelle: metterci le larghezze della tabella CAP le imporrebbe a tutte.

**Conclusione, misurata**: le larghezze di colonna di questa tabella chiedono un **componente
di riga dedicato** (o una variante con le sue tre variabili di larghezza), non un override.
È un lavoro di componente, e va deciso insieme al riquadro del blocco 2 — che ha la stessa
forma di problema e lo stesso perimetro (5 pagine).

Le tre variabili sono già create e pronte, con la misura dentro:
`component/table/cap/col-{1,2,3}-width` = 165,48 · 197,41 · 257,72 · 312,56 / 202,34 · 241,38
· 315,13 · 382,17 / 115 · 137,17 · 179,09 · 217,2. La quarta colonna resta `FILL`.

## Stato

| | xs | sm | md | lg | Σ |
|---|---|---|---|---|---|
| apertura | −196 | −134 | +46 | +38 | 414 |
| dopo `.fs-large` | −240 | −134 | +46 | +46 | 466 |
| dopo didascalia + margine | **−212** | **−98** | **+90** | **+90** | **490** |

Per blocco: **b1 0/0/0/0**, b2 −393/−121/+91/+91, **b3 +181/+23/−1/−1**.

> Σ sale ancora, e la ragione è sempre la stessa: il blocco 3 non compensa più il blocco 2.
> A md e lg il numero di pagina (**+90**) è ormai **esattamente il riquadro** (+91 meno il
> mezzo pixel): la schermata è ridotta a una sola causa aperta su due bande su quattro.

# Il perimetro del riquadro: le cinque pagine condividono il GUSCIO, non le colonne

Verificato prima di costruire, ed è la verifica che ha **rovesciato la mia raccomandazione**
del passo 1. `.panel-tile` compare su 5 pagine più 2 include, ma ciò che condividono è solo
la scatola esterna — `.panel-tile` → `.panel-heading` → `.tile-row` → `.tile-col` →
`.row.gx-3`. **Le colonne dentro sono diverse pagina per pagina:**

| pagina / include | celle della `.row.gx-3` |
|---|---|
| `cerca-risultati-luoghi` (×4) | `col-xs-12 col-sm-12 col-md-1` · `col-xs-12 col-sm-6 col-md-7` · `col-xs-12 col-sm-6 col-md-4` |
| `conti` · `carte` (×5 ciascuna) | `col-xs-12 col-sm-12 col-md-6` · N × `col-xs-6 col-sm-4 col-md-2` |
| `bacheca` (×2) | `col-xs-12 col-sm-8 col-md-3` · `col-xs-12 col-sm-10 col-md-5` · `col-xs-12 col-md-1`, più un `tile-col-addon` |
| `posteid` (×6) | `container-spid`, celle proprie |
| `pills-light-genericform-tile.html` | 4 celle (`col-md-1` · `col-md-6` · `col-md-2` · `col-md-3`) + `tile-col-addon` — e l'include è **solo-demo**: lo usa la sola `ui-elements-applicative-components.shtml` |

**Il riquadro-risultato con le sue tre celle sta su UNA pagina sola.** Quindi il componente
dedicato non si ripaga: le tre celle si compongono **per banda nello slot della pagina**, che
è esattamente ciò che la ricetta responsive di `CLAUDE.md` prescrive (`HORIZONTAL` + `WRAP` +
`minWidth`), e non tocca nessuna delle 112 istanze di `Tile/Default`.

> **Contare i consumatori di un'ancora non basta: bisogna contare i consumatori della FORMA
> che si vuole costruire.** «5 pagine usano `.panel-tile`» è vero e non c'entra niente col
> lavoro: quelle cinque pagine condividono un guscio che in Figma **esiste già**
> (`Tile/Default`), e ciò che va costruito — le tre celle e il loro riflusso — non lo
> condivide nessuno. Il primo conto avrebbe fatto costruire un componente per un consumatore.

# Esecuzione, passo 3: il riquadro-risultato — blocco 2 a delta 0 sulle quattro bande

| | xs | sm | md | lg |
|---|---|---|---|---|
| kit, 4 riquadri | 199+198×3 = **793** | 147+146×3 = **585** | 94+93×3 = **373** | **373** |
| Figma prima | 400 | 464 | 464 | 464 |
| Figma dopo | **793** | **585** | **373** | **373** |
| blocco 2 (Δ) | 853 = 853 (**0**) | 653 = 653 (**0**) | 449 = 449 (**0**) | 455 = 455 (**0**) |

Celle verificate in call pulita contro il DOM: posizione e larghezza combaciano a **≤0,04px**
(il residuo è la ripartizione FILL dello spazio avanzato, 0,04 su tre celle a md).

## Che cosa portava il difetto, in quattro pezzi

1. **Il `.px-3` mancante.** `.content-wrap.px-3.px-sm-0` rendeva padding **0 a xs** dove il
   kit dà 16+16: la colonna usciva **390 invece di 358**, cioè 32 di troppo, su tutto il
   blocco. Nel file lo portano **due nodi soli** — e `cerca-mappa` lo aveva **giusto e
   letterale**, `cerca-risultati-luoghi` **assente**. Creata
   `component/content-wrap/padding-x` (16·0·0·0) e legata a tutti e otto i nodi: il valore di
   `cerca-mappa` non si muove di un pixel, ma adesso i due dicono la stessa cosa.
2. **Il padding del tile era una variabile sola per quattro lati.** Il kit dà al
   `.panel-heading` **`16px 24px`** e a xs **`8px 16px`** (`core.css:5747` e `:6713`): è
   **asimmetrico**, e `component/tile/padding` (16·24·24·24) non poteva esprimerlo.
   Rinominata in **`component/tile/padding-x`** — i suoi valori erano già quelli
   dell'orizzontale — e creata **`component/tile/padding-y`** (8·16·16·16). I consumatori
   erano **esattamente 4**, i quattro slot `Content` di `Tile/Default`: la rinomina non
   poteva sorprendere nessuno.
3. **Il bordo inferiore trasparente.** `.panel-heading` porta `border-bottom: 1px solid
   transparent` (Bootstrap) e `border-top: 0`: è il pixel che mancava sempre — il riquadro è
   `1 + 8 + 180 + 8 + **1** + 1 = 199`, non 198. Reso sullo slot con uno stroke **opacity 0**,
   `INSIDE`, `strokesIncludedInLayout: true` — cioè sul box che porta il padding, non come
   fratello.
4. **`.panel-tile + .panel-tile { border-top: none }`** (`core.css:5753`): i riquadri dal
   secondo in poi sono **198**, non 199. `strokeTopWeight = 0` sui tre non-primi di ogni
   banda.

## La forma: `HORIZONTAL` + `WRAP` + `minWidth`, non `VERTICAL` per banda

Le tre celle stanno in un `row` che **va a capo**, con `itemSpacing 16` e `minWidth` per
banda. Le soglie escono dall'aritmetica di Bootstrap e basta:

| | riga | cella 1 | cella 2 | cella 3 |
|---|---|---|---|---|
| xs | 324 | 324 | 324 | 324 |
| sm | 670 | 670 | 327 | 327 |
| md | 890 | 59,48 | 512,50 | 285,98 |
| lg | 1090 | 76,16 | 629,16 | 352,66 |

A xs ognuna chiede tutta la riga → tre linee; a sm la prima chiede 670 e resta sola, le
altre due fanno `327+16+327 = 670` → due linee; da md le tre entrano insieme. **Nessun
`layoutMode` cambia fra le bande**, che è la condizione posta da `CLAUDE.md` («impilare
cambiando `layoutMode` è un trucco per banda»).

> **Il gutter di `.row.gx-3` non ha bisogno del margine negativo.** Il kit fa `margin: 0 −8`
> sulla riga e `padding: 0 8` su ogni cella; il risultato osservabile è che le celle stanno
> a filo del contenuto e distano **16** l'una dall'altra. Modellato come `itemSpacing: 16`
> su celle a larghezza di **contenuto**: i bordi esterni combaciano da soli e non serve
> nessuna sottrazione dal padding del contenitore (che è invece la ricetta di `vol-01`,
> necessaria lì perché **le proporzioni** delle colonne dovevano restare esatte).

> **Un `<span>` inline alza la line box più del suo font.** `form-group` misura **49** dove
> due righe da 24 farebbero 48: il `.label-like` è 14/24 dentro un blocco 16/24, e la line
> box prende l'**ascendente del 16** e il **discendente del 14** → 17,9 + 6,85 = **24,75**.
> Un `paddingBottom: 1` col perché scritto nel nome del nodo, non un valore misterioso.

## Effetto sulle altre pagine: 45 ferme su 50, e tre che si sono mosse per bene

Solo `bacheca`, `conti`, `carte` — le altre tre pagine con `.panel-tile`. **Tutte e 11 le
pagine chiuse sono ferme.** Ogni riquadro è sceso di 15 (−16 di padding a xs, +1 di bordo;
altrove la geometria stantia che il ricalcolo ha sciolto), e il numero di pagina si è
allontanato dal kit — ma **il riquadro si è avvicinato**: su `conti` a lg il kit dà
**104/103/103/103/103** e Figma era **116**, ora è **101**. Quelle tre pagine sono scheletri
(Σ 1014–3673): il totale si è allontanato perché non le tiene più su una geometria vecchia,
non perché la correzione sia sbagliata.

⚠ Resta da fare **su quelle tre pagine, nel loro giro**: il `border-top: none` dal secondo
riquadro in poi (36 override) e il contenuto vero dei tile.

## Stato

| | xs | sm | md | lg | Σ |
|---|---|---|---|---|---|
| apertura | −196 | −134 | +46 | +38 | 414 |
| dopo `.fs-large` | −240 | −134 | +46 | +46 | 466 |
| dopo didascalia + margine | −212 | −98 | +90 | +90 | 490 |
| **dopo il riquadro** | **+181** | **+23** | **−1** | **−1** | **206** |

Per blocco: **b1 0/0/0/0**, **b2 0/0/0/0**, b3 +181/+23/−1/−1.

> Σ **scende per la prima volta** (490 → 206), e il numero di pagina è ora **esattamente il
> blocco 3**: la schermata è ridotta a una causa sola, la tabella dei CAP che nel kit
> **scorre** e in Figma cresce. È l'ordine inverso di come sembrava all'apertura, dove il
> riquadro valeva −393 e la tabella +197: i due si stavano cancellando.

# Esecuzione, passo 4: la tabella dei CAP — schermata chiusa a **Σ 0**

**2131 · 1887 · 1855 · 1889: il kit al pixel alle quattro bande**, con i tre blocchi a delta
zero ciascuno (202·853·439 · 238·653·445 · 248·449·453 · 268·455·461).

Quattro cause, e nessuna era quella che il numero suggeriva.

## 1. Il carrier delle larghezze: `FIXED` sull'istanza NON congela, lascia passare

È la correzione alla trappola che avevo scritto io stesso su `approfondimento`. Vero che
`width`/`minWidth`/`maxWidth` non si scrivono dentro un'istanza; **falso** che
`layoutSizingHorizontal = 'FIXED'` «congeli il valore del componente» in senso letterale:
congela il valore **risolto**, e se sulla main quella `width` è **legata a una variabile per
modo**, l'istanza segue il modo. Le celle uscivano tutte uguali (150,89 · 180 · 235 · 285)
non perché il legame non arrivasse, ma perché portavano un **override `FILL`** sopravvissuto
allo `swapComponent`. Tolto l'override — cioè rimesso `FIXED` — le larghezze sono uscite
esatte a tutte e quattro le bande:

| | col 1 | col 2 | col 3 | col 4 (`FILL`) |
|---|---|---|---|---|
| xs | 165,48 | 202,34 | 115 | 120,74 |
| sm | 197,41 | 241,38 | 137,17 | 144,04 |
| md | 257,72 | 315,13 | 179,09 | 188,06 |
| lg | 312,56 | 382,17 | 217,20 | 228,07 |

Creato **`.building-blocks/table/row-cap`** (3 varianti, clonate da `10663:13760`) perché la
main generica `columns=4` ha 44 istanze su altre tabelle. Le 16 righe scambiate con
`swapComponent`; i testi sono stati **riletti prima e riscritti dopo** — le property del set
clonato hanno id nuovi, quindi non si trasferiscono da sole.

> **Le proporzioni «costanti» non erano una regolarità da spiegare: erano l'aritmetica
> intrinseca.** 27,42 / 33,52 / 19,05 / 20,00 % è `contenuto + 48` di padding diviso 603,56 —
> «Codice Postale» 165,48, «Marina di San Nicola» 202,34, «Ladispoli» 115, «Provincia»
> 120,74. `table-layout: auto` distribuisce lo spazio **in proporzione alle larghezze
> intrinseche**, quindi le percentuali non possono che essere costanti. La misura per banda e
> la percentuale sono la stessa cosa detta due volte.

## 2. A xs la tabella scorre: larghezza intrinseca dentro il wrap che ritaglia

Il wrap `.table-wrap.table-responsive` in Figma **ritagliava già**: bastava portare la
tabella a `FIXED 603,56`. Non è servito `.building-blocks/table/responsive-viewport`.

## 3. Il bordo del `.table-responsive`, che c'è solo a xs

`border: 1px #DDDDDD` sotto 768 — i due token esistevano entrambi
(`component/table/viewport/border-width` 1·0·0·0 e `table/viewport-border`) e non erano
applicati qui. Legati con `strokesIncludedInLayout: true`: il wrap passa da 328 a **330**.

## 4. Il distacco sotto le pillole è un margine COLLASSATO, e il massimo non è un token

`.main-pills` ha `margin-bottom` 16·24·32·32 e la `.table-wrap` dentro ne ha uno **costante
di 24** (`core.css:11764`) che **esce** dal wrap e dalle pillole (nessuno dei due ha padding
o bordo) e si **fonde** col primo: il distacco reale è `max(16, 24) = 24` a xs, e da md
vince il 32. Nessuna variabile del file aveva la rampa **24·24·32·32** — censite tutte
quelle di `Responsive`, zero risultati — quindi è nata
`component/main-pills/table/margin-bottom`, con il perché nella descrizione.

> **In auto-layout non si sommano due padding per emulare due margini che collassano: si
> calcola il massimo.** Modellare il 24 della `.table-wrap` come `paddingBottom` interno
> avrebbe dato 331 + 16 = 371 dove il kit dà 355.

## 5. Il mezzo pixel delle righe era un bordo intero, diviso in due dal collasso

Le righe del kit sono **72,5 · 72,5 · 72 · 72** e sembravano un artefatto di
rasterizzazione. Non lo sono: il `<th>` ha `border-bottom: 1px` e con
`border-collapse: collapse` quel bordo sta **sul confine condiviso** fra riga d'intestazione
e prima riga di corpo, e Chromium ne assegna **metà a ciascuna**. Il totale è
`72 + 1 + 72 + 72 + 72 = 289`, non 288. Reso con la ricetta già scritta per
`approfondimento` — `strokesIncludedInLayout: false` + **1px di `paddingBottom`** sulla
variante `type=header` — che porta la riga a 73 e la tabella a 289.

> **Un residuo che si ripete identico a tutte le bande non è rumore: è una quantità
> intera.** Il −1 stava lì da due passi ed era stato archiviato come «il mezzo pixel delle
> righe». Mezzo pixel due volte fa un pixel, e un pixel in una tabella è **sempre** un bordo.

## Stato finale

| | xs | sm | md | lg | Σ |
|---|---|---|---|---|---|
| apertura | −196 | −134 | +46 | +38 | 414 |
| dopo `.fs-large` | −240 | −134 | +46 | +46 | 466 |
| dopo didascalia + margine | −212 | −98 | +90 | +90 | 490 |
| dopo il riquadro | +181 | +23 | −1 | −1 | 206 |
| **dopo la tabella** | **0** | **0** | **0** | **0** | **0** |

**49 pagine su 50 invariate** rispetto al passo precedente; le 11 chiuse ferme. Resta il
cancello visivo (passo 5).

# Passo 5 — il cancello visivo, e i due difetti che nessuna altezza vedeva

Blocchi 8×8 contro il kit renderizzato alla stessa larghezza (`--fermo`):
**8,44 / 6,25 / 6,43 / 4,85 %** — in linea con le altre schermate chiuse
(`approfondimento` 14,3/9,7/14,9/7,9). Le altezze erano già a delta zero: entrambi i difetti
qui sotto **non muovono un pixel**, e li ha trovati solo l'affiancamento.

## 1. Il `clone()` aveva staccato le property, e il difetto si legge solo nel RENDER

Le 16 righe scambiate mostravano **«Etichetta / Valore»**, cioè i default. Due letture, prese
da sole, dicevano che era tutto a posto: la variante era quella giusta e le property... non
esistevano. `clone()` di una variante **perde i `componentPropertyReferences` dei
discendenti** *e* il nuovo set nasce **senza le property di testo**, quindi il mio
`setProperties` costruiva un oggetto vuoto e non falliva. Ricreate le sei `Cell N` con
`addComponentProperty` e ricollegati i 18 TEXT, il contenuto vero è entrato in tutte e 16 le
righe.

> **Un ciclo che scrive solo le chiavi che trova non fallisce mai su un set che non ne ha.**
> La guardia giusta è sul **numero atteso**: `if (Object.keys(pd).length !== 4) throw`. È la
> stessa forma di guardia che su `tab/tab` si era rifiutata di eseguire — e qui mancava.

## 2. «Provincia» andava a capo per **0,26px**

La colonna 4 a xs è larga esattamente quanto la sua intestazione (72,74 di contenuto), perché
a xs la tabella è alla larghezza **intrinseca**. Figma misura «Provincia» in Inter Bold 16 un
soffio più larga di Chromium, e quel soffio manda il testo a capo: **+24px sulla riga**.
Arrotondata in su la larghezza xs della tabella, **603,56 → 604,5** — il costo è dichiarato e
invisibile, perché a xs la tabella è ritagliata a 390 e la sua larghezza non si vede.

> **Una frazione di pixel non è sempre un residuo da nominare e lasciar stare: quando una
> scatola è dimensionata *esattamente* sul suo testo, la frazione è la differenza fra una
> riga e due.** La tolleranza vale sulle misure, non sulle soglie di riflusso.

## 3. Il `<strong>` del titolo

`"00044"` è dentro uno `<strong>` (`cerca-risultati-luoghi.shtml:299`) e in Figma era tutto
Regular. Corretto con `setRangeFontName` sui quattro frame.

## E un falso allarme, chiuso dal pixel

Guardando l'affiancamento della testata avrei giurato che mancasse la **sottolineatura blu di
«Privati»** nella fedbar. Campionando la colonna x=66: `(0,71,187)` a y 41·42·43 **in
entrambi**. Il componente era giusto, l'istanza pure — era il ritaglio a 1× troppo piccolo
per far vedere 3 pixel.

> È la regola già scritta due volte in questo file, e vale anche quando il confronto visivo
> è **il** cancello: **serve a scegliere dove misurare, non a emettere il verdetto.** Delle
> tre differenze «viste» in questo passo, due erano vere e una non esisteva.

## Chiusa

**Σ|Δ| 0** — 2131 · 1887 · 1855 · 1889, il kit al pixel. Blocchi 8,44 / 6,25 / 6,43 / 4,85 %.
Residuo dichiarato: il **segnaposto `ico-pin`** (asset raster del kit assente in libreria, già
dichiarato come tale su `cerca-mappa`) — è il picco 135–148 nella banda dei riquadri, ed è un
buco di library da segnalare, non un difetto da correggere qui.
