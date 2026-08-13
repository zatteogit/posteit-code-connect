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
