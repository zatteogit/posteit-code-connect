# Censimento dei salti di tier — nodi legati direttamente a `.Primitives`

File Figma `h5vaYJomRGgEPKXR1LsfYu`. Collection privata `.Primitives`
(`VariableCollectionId:34:78291`, **130 variabili, 1 solo modo** `Mode 1`).
Censimento **read-only**: nessuna scrittura sul file. Data: 05/08.

**Perimetro**: 16 page, chieste con una chiamata di scoperta (`figma.root.children`),
non indovinate. Cinque sono vuote (`Template`, `Pagine di esempio` e i tre separatori
`---`: 0 nodi). Non esiste più una page `sandbox`: **l'id `6650:2723` che la memoria
operativa attribuisce a «sandbox» è oggi la page `.backup`** — è la stessa page,
rinominata. Quindi `.backup` è l'unica page «dichiarata inesistente» e la conto a parte.

**Risultato in una riga: 1 215 legami diretti a `.Primitives`**, di cui **1 211 su page
vive** e **4 su `.backup`**. Ma i 1 211 sono quattro popolazioni con quattro azioni
diverse, e solo la prima è lavoro per-nodo.

---

## 1. Tabella di sintesi

`propri` = id senza `;` (nodo scrivibile). `ist.` = figli d'istanza (id con `;`).
`stile` = letture di nodo che **ripetono il legame di uno stile** e che **non sono state
contate** come legami per-nodo. `bk` = `.backup`.

| # | variabile primitiva | valore | campi legati | propri | ist. | stile | bk | classe | semantico proposto |
|---|---|---|---|---:|---:|---:|---:|:--:|---|
| 1 | `spacing/0` | 0 | `padding{L,T,R,B}`, `layoutGrids` | **420** | 0 | 31 | 0 | **A** | padding → `Responsive:semantic/layout/padding/none`; grid/gap → `Semantic:spacing/gap/none` |
| 2 | `spacing/1-2` | 4 | `itemSpacing` | **93** | 0 | 0 | 0 | **A** | `Semantic:spacing/gap/xs` |
| 3 | `spacing/1` | 8 | `paddingTop/Bottom`, `itemSpacing` | **104** | 0 | 0 | 0 | **A** | padding → `Semantic:spacing/padding/sm`; gap → `Semantic:spacing/gap/sm` |
| 4 | `spacing/2` | 16 | `padding{L,R,T}`, `itemSpacing` | **14** | **208** | 0 | 4 | **A** | padding → `Semantic:spacing/padding/md`; gap → `Semantic:spacing/gap/lg` |
| 5 | `typography/line-height/3` | 24 | `maxHeight` | **4** | 54 | 0 | 0 | **A** | `Semantic:typography/body/line-height/medium` |
| 6 | `radius/full` | 999 | 4 raggi d'angolo | **8** | 40 | 0 | 0 | **A** | `Semantic:radius/full` (`VariableID:9223:450`) ⚠ omonimia |
| 7 | `color/black/10` | #1A1C1E | `fills` (TEXT) | **3** | 14 | 0 | 0 | **A** | `Semantic:color/text/default` |
| 8 | `color/transparent/full/0` | #FFFFFF a=0 | `strokes` | **10** | 93 | 0 | 0 | **B** | solo `elevation/flat/drop-shadow/color` e `color/effect/drop-shadow/none`, **entrambi `EFFECT_COLOR`** — ruolo sbagliato |
| 9 | `color/blue/33` | #0047BB | `strokes` (ELLIPSE) | **2** | 10 | 0 | 0 | **B** | 11 candidati, 2 con `STROKE_COLOR`; **ruolo non deducibile** |
| 10 | `color/yellow/80` | #DAC900 | `strokes` (ELLIPSE) | **1** | 5 | 0 | 0 | **C** | **nessuno**: 0 alias, 0 candidati per valore |
| 11 | `typography/weight/semibold` | 600 | `fontWeight` | **0** | 0 | 48 | 0 | **A** *(sullo stile)* | `Semantic:typography/weight/semibold` (`VariableID:11155:78`) ⚠ omonimia |
| — | 46 primitive di colore | — | `fills` (campioni) | **49** | 0 | 0 | 0 | **S** | **nessuna correzione**: sono le lavagne dei campioni |
| | **totale** | | | **708** | **424** | **79** | **4** | | |

### Le quattro popolazioni

| popolazione | n. | azione |
|---|---:|---|
| **nodi propri, difetto vero** | **659** | ripuntare il nodo |
| **nodi propri, campioni di documentazione** | **49** | **non toccare** — un campione della rampa primitiva *deve* legare la primitiva, o la lavagna mente |
| **figli d'istanza ereditati** | **224** | non si scrive: si corregge il main, e si correggono da soli |
| **figli d'istanza con override reale** (`tab/tab`) | **200** | il main **non lega nulla**: qui l'override *è* il carrier |
| *(letture che sono dello stile, non del nodo)* | *79* | 2 scritture su 2 stili |
| *(`.backup`)* | *4* | materiale dichiarato inesistente |

### Totale classe A — legami correggibili a resa zero

| voce | legami |
|---|---:|
| nodi propri (esclusi i 49 campioni, esclusi B e C) | **646** |
| override reali su `tab/tab` | **200** |
| figli d'istanza ereditati che seguono un main di classe A | **116** |
| letture portate dai 2 stili di classe A | **79** |
| **totale classe A** | **1 041** |
| di cui **scritture effettivamente necessarie** | **846 nodi + 2 stili** |

Classe B: **115** legami (103 `transparent/full/0` + 12 `blue/33`).
Classe C: **6** legami (`yellow/80`).
Classe S (campioni): **49**. `.backup`: **4** (classe A per contenuto).

---

## 2. Gli stili che legano `.Primitives` — è un salto di tier di un altro tipo

Su **56 stili di testo, 0 di paint, 2 di effetto, 2 di griglia**, esattamente **due**
legano una primitiva. Sono due legami, non 79: le 79 letture di nodo che li riportano
sono la primitiva che traspare attraverso il carrier (§6a della skill).

| stile | tipo | campo | primitiva | letture di nodo che ne discendono | classe |
|---|---|---|---|---:|:--:|
| `component/link/lever/label` | TEXT | `fontWeight` | `typography/weight/semibold` | 48 | **A** → `Semantic:typography/weight/semibold` |
| `grid-content` | GRID | `grids[0].offset` | `spacing/0` | 31 | **A** → `Semantic:spacing/gap/none` |

Il gemello `grid-container` lega `offset` a `VariableID:423:5866`, che **non** è una
primitiva: la coppia è internamente incoerente, ed è l'incoerenza fra fratelli il
segnale più forte — non serve nessun riferimento esterno per vederla.

**Un effetto collaterale trovato dalla sonda, che non era l'oggetto del censimento**:
le etichette dei chip (`.atom/button-group/chip/single|multiple`, `button-group/chip`)
indossano lo stile **`component/link/lever/label`**. Non è un difetto di tier, ma è un
carrier che porta un nome di un'altra famiglia su 25 nodi.

---

## 3. Dettaglio per page

| page | id | nodi | con legami | legami a `.Primitives` |
|---|---|---:|---:|---:|
| Cover | 2141:4999 | 28 | 16 | 0 |
| Foundations | 2141:5002 | 1 627 | 1 287 | **49** (tutti campioni) |
| `---` | 2141:5004 | 0 | 0 | 0 |
| Action | 8827:39592 | 710 | 472 | **50** |
| Containment | 11060:11040 | 12 154 | 5 336 | **590** |
| Data display | 11060:11041 | 1 452 | 1 247 | **0** |
| Feedback | 8836:146135 | 672 | 383 | **12** (tutti dallo stile `grid-content`) |
| Input | 8827:18725 | 1 896 | 881 | **0** |
| Navigation | 3417:59841 | 1 896 | 1 216 | **295** |
| Overlays | 11060:11042 | 215 | 136 | **0** |
| `---` | 8856:7360 | 0 | 0 | 0 |
| Section | 8775:197490 | 5 020 | 2 843 | **215** |
| Template | 11517:83222 | 0 | 0 | 0 |
| Pagine di esempio | 11039:77203 | 0 | 0 | 0 |
| `---` | 2141:5011 | 0 | 0 | 0 |
| `.backup` | 6650:2723 | 699 | 189 | **4** |

Tre page (`Data display`, `Input`, `Overlays`) hanno **2 264 nodi con legami e zero
salti di tier**: sono la prova che il tier di mezzo *può* reggere in questo file, e
che i 1 211 non sono una condizione strutturale.

### 3.1 Containment — 590 legami, 455 propri, un solo difetto ripetuto

La quasi totalità è **una sola classe**: le istanze di `link/default` annidate nelle
card portano `itemSpacing → spacing/1-2` e `padding{L,T,R,B} → spacing/0`.

| famiglia (SET) | `spacing/1-2` itemSpacing | `spacing/0` padding ×4 | tot |
|---|---:|---:|---:|
| `Card/bg/default` | 60 | 240 | 300 |
| `Card/bg/stretch` | 20 | 80 | 100 |
| `Card/simple/icon` | 6 | 24 | 30 |
| `.pattern/card/wizard` | 4 | 16 | 20 |
| `Card/reactive/default` | 1 | 4 | 5 |
| | 91 | 364 | **455** |

Sono legami **propri** (id senza `;`) perché il nodo è l'istanza `link/default` stessa,
non un suo figlio. **Ma la sorgente è una sola**: il main `link/default`
(`9187:15726` / `9187:15732`, page Action) porta gli stessi cinque legami — verificato:
`{itemSpacing: spacing/1-2, paddingLeft/Top/Right/Bottom: spacing/0}`. Le 455 sono
**override d'istanza che ripetono un valore già portato dal main**: il caso già visto
su `button/default/height-md`. Vanno verificate una a una con la guardia
«istanza == main» prima di decidere se ripuntarle o **rimuoverle**.

Il resto: `typography/line-height/3 → maxHeight` su `icon-wrap` (50, tutti figli
d'istanza del main `9256:14542` su Action) e `color/transparent/full/0 → strokes` su
`wrap` (69, tutti figli d'istanza dei main dei bottoni su Action). Entrambi si
correggono **a monte, su Action**, e queste 119 righe spariscono da sole.

Più 16 letture portate dallo stile `grid-content` (nodi `row` di `Card/bg/default`,
`.pattern/card/wizard`, `Card/call/default`).

### 3.2 Navigation — 295 legami, di cui 200 sono una popolazione a sé

| gruppo | legami | propri | note |
|---|---:|---:|---|
| `tab/tab` — `spacing/2` su `paddingLeft/Right` | **200** | 0 | **override reali**, v. sotto |
| bollino utente `.atom/user` — `radius/full` ×4, `color/blue/33`, `color/black/10`, `color/yellow/80` | 82 | 13 | i main sono `11496:4952`, `11496:4951`, `11496:4953`, `6693:95494`, `11490:14207/14238` |
| `header` — `spacing/2` su `menu-item-wrap` padding L/R | 13 | 4 | main `3006:42576`, `11496:4841` |

**I 200 di `tab/tab` non sono ereditati.** Il main del figlio,
`2447:21586` («label», dentro `.atom/tab/tab-item` → `tab state=selected`), **non ha
nessun legame** (`boundVariables: {}`) e ha `paddingLeft/Right = 24` letterali. Il figlio
d'istanza `I11796:1416;2447:21586` ha `paddingLeft/Right = 16` **legati a
`spacing/2`**. Quindi:

- correggere il main **non li tocca**;
- rimuovere l'override **cambia la resa** (16 → 24) — non è il caso «override che
  ripete il main»;
- l'unica correzione a resa zero è **ripuntare l'override** a `spacing/padding/md`.

E ne esce un difetto separato, più grosso di questo censimento: **il main dice 24 dove
200 consumatori dicono 16.** Il valore del kit non è stato misurato qui.

### 3.3 Section — 215 legami, 162 propri

| famiglia | legami | campo |
|---|---:|---|
| `Footer-MiCo` | 69 | `spacing/1` padding T/B (66), `spacing/2` paddingTop (2), `spacing/1` itemSpacing (1) |
| `Footer` | 36 | `spacing/1` padding T/B (32), itemSpacing (2), `spacing/2` paddingTop (2) |
| `abstract/vol` | 32 | `spacing/0` padding ×4 su 8 istanze `link/default` |
| `abstract/login` | 20 | `spacing/0` padding ×4 (16) + `line-height/3` maxHeight (4) |
| `hero-homepage` | 12 | `spacing/2` itemSpacing+paddingTop (6), `spacing/1` paddingBottom (3), `grid-content` (3) |
| `pill-showcase`, `banner-campaign`, `hero/scheda-prodotto/tabella`, `abstract/my-poste`, `box-message/head-my-poste` | 23 | `color/transparent/full/0` strokes, **tutti figli d'istanza** |
| `abstract/myposte-bacheca`, `abstract/myposte-conti` | 23 | `fontWeight` — **letture dello stile lever**, non legami |

`Footer` e `Footer-MiCo` sono l'unico posto del file dove `spacing/1` è legato, e sono
**105 legami propri su due famiglie gemelle**: una sola correzione, pagata due volte
perché le famiglie sono due.

### 3.4 Foundations — 49 legami che **non** sono un difetto

Tutti e 49 stanno nella sezione `Color`, su nodi chiamati `legato`, dentro due lavagne:

- `Color > Primitive — rampe > <famiglia> > color/x/y > legato` (43)
- `Color > Brand > row > color/x/y > legato` (6, di cui 3 doppioni delle rampe:
  `yellow/87`, `blue/33`, `gray/40`)

Un campione di una rampa **primitiva** deve legare la primitiva: è la lavagna che
documenta la collection, e l'etichetta va derivata dal legame. Ripuntarli a un semantico
farebbe mentire la documentazione. **Classe S: nessuna correzione.**
(Il vero difetto qui è un altro e non è di tier: `Brand` ripete tre campioni che
`Primitive — rampe` ha già.)

### 3.5 `.backup` — 4 legami

`spacing/2` su `paddingLeft/Right` di `menu-item-wrap`, figli d'istanza dentro
`sonda header pubblica — md` e `— lg`. Ereditati dal main `3006:42576` su Navigation:
si correggono da soli, e comunque la page è dichiarata inesistente.

---

## 4. Classificazione, per esteso

### Classe A — ripuntabile a resa zero

Un semantico esiste **e aliasa quella primitiva in ogni modo**. `.Primitives` ha un
modo solo, quindi «ogni modo» è banale sul lato `Semantic` (1 modo) e **non banale** sul
lato `Responsive` (4 modi): l'unico candidato Responsive proposto,
`semantic/layout/padding/none`, aliasa `spacing/0` in **tutti e quattro** i modi —
verificato, non assunto.

| primitiva | semantico | collection | modi che aliasano | scopes |
|---|---|---|---|---|
| `spacing/0` | `semantic/layout/padding/none` | Responsive | xs,sm,md,lg (4/4) | `GAP` |
| `spacing/0` | `spacing/gap/none` | Semantic | default (1/1) | `GAP` |
| `spacing/1-2` | `spacing/gap/xs` | Semantic | 1/1 | `GAP` |
| `spacing/1` | `spacing/padding/sm` / `spacing/gap/sm` | Semantic | 1/1 | `GAP` |
| `spacing/2` | `spacing/padding/md` / `spacing/gap/lg` | Semantic | 1/1 | `GAP` |
| `typography/line-height/3` | `typography/body/line-height/medium` | Semantic | 1/1 | `WIDTH_HEIGHT\|LINE_HEIGHT` |
| `radius/full` | `radius/full` (`VariableID:9223:450`) | Semantic | 1/1 | `CORNER_RADIUS` |
| `color/black/10` | `color/text/default` | Semantic | 1/1 | `TEXT_FILL` |
| `typography/weight/semibold` | `typography/weight/semibold` (`VariableID:11155:78`) | Semantic | 1/1 | `FONT_WEIGHT` |

**La scelta è per ruolo, non per valore, e la differenza è enorme.** Per
`typography/line-height/3` l'indice per valore offre **17** candidati che risolvono tutti
24 — `tech/grid/gutter-width`, `spacing/padding/lg`, `size/icon/default`,
`component/table/cell/padding`… — e **uno solo** è un alias diretto alla primitiva. Per
`color/black/10` i candidati sono 9, per `spacing/0` sono 15. Il campo legato restringe:
`maxHeight` vuole `WIDTH_HEIGHT`, `fills` su TEXT vuole `TEXT_FILL`, `padding` vuole
`GAP`.

⚠ **Due omonimie da chiavare per id, non per nome**: `radius/full` e
`typography/weight/semibold` esistono **sia** in `.Primitives` **sia** in `Semantic`, e
il picker mostra entrambe. Un censimento che tallia per nome fonde due popolazioni.
È esattamente quello che rende leggibile il difetto n. 6: `button/icon/on-light` lega
**il semantico** (`9225:20900`, verificato) mentre `.atom/user` lega **la primitiva** —
stesso nome, stesso valore, due tier.

### Classe B — stesso valore, ruolo diverso

**`color/transparent/full/0`** (103 legami, campo `strokes`). Solo **2** semantici hanno
lo stesso valore in tutti i modi, e sono entrambi `EFFECT_COLOR`:
`elevation/flat/drop-shadow/color` e `color/effect/drop-shadow/none`. Il campo legato è
un **bordo**, non un'ombra. Legare un token d'ombra a uno stroke è a resa zero e
sbagliato di ruolo: il bordo trasparente qui è il trucco per tenere il `border-box`
(v. `.box-recommended` nella memoria operativa), e **quel ruolo nel tier semantico non
esiste**. Decisione da prendere: creare `color/border/none` (scope `STROKE_COLOR`) e poi
ripuntare, oppure dichiarare che i 103 restano.

**`color/blue/33`** (12 legami, campo `strokes` sull'ELLIPSE `progress` del bollino
utente). 11 candidati con lo stesso valore, tutti alias diretti; con scope
`STROKE_COLOR` restano `color/interaction/default/border/enabled` e
`color/feedback/border/info`. **Nessuno dei due è il ruolo**: l'anello di progresso non
è il bordo di un controllo interattivo né un bordo di feedback informativo. **Il ruolo
non è deducibile** — lo dichiaro invece di sceglierne uno.

### Classe C — nessun semantico

**`color/yellow/80`** (#DAC900, 6 legami). **Zero** alias entranti e **zero** candidati
per valore su 946 variabili locali. È la traccia dell'anello di progresso quando il
bollino sta sulla navbar gialla — un colore creato per un solo posto
(`VariableID:11423:38`, con `ALL_SCOPES`, che è a sua volta un difetto). Non è una
correzione: è una decisione se il ruolo «traccia di progresso su fondo di marca» debba
esistere nel tier di mezzo.

### Classe S — campioni

I 49 di Foundations. Non sono un salto di tier: sono il tier primitivo che documenta se
stesso.

---

## 5. Guardie di metodo

### 5.1 L'estrattore provato su righe di cui conoscevo la risposta

Cinque nodi riletti **uno a uno, in una call separata** da quella che li ha contati:

| nodo | attesa | letto | esito |
|---|---|---|---|
| `9256:14542` «icon-wrap» FRAME | legame proprio `maxHeight → line-height/3`, nessuno stile | esattamente quello, `textStyle: (nessuno)` | ✅ |
| `11696:258` «label» TEXT (`link/lever`) | legame **dello stile** | indossa `component/link/lever/label`, il cui `fontWeight` lega `VariableID:8912:17770`; il nodo riporta lo **stesso id** | ✅ classificato `viaStyle` |
| `9187:14836` «label» TEXT (chip) | ignota — ipotesi da verificare | indossa **lo stesso** stile lever | ✅ `viaStyle` corretto, + scoperta del riuso di stile |
| `9225:20900` «wrap» FRAME | `strokes → transparent/full/0`, e gli **altri** campi NON contati | strokes primitiva; `itemSpacing→spacing/gap/lg`, `padding→spacing/padding/xxs`, raggi→**`Semantic:radius/full`** | ✅ il filtro per id distingue le due `radius/full` |
| `9187:15726` COMPONENT `link/default` | 5 legami propri sul main | `itemSpacing→spacing/1-2`, `padding×4→spacing/0` | ✅ |

Il quarto è il più utile: sullo stesso nodo convivono una primitiva contata e un
`Semantic:radius/full` **non** contato, benché i due si chiamino uguale. Se il filtro
avesse usato il nome invece dell'id, quella riga avrebbe prodotto 4 falsi positivi.

Controllo positivo sul lato griglia: `grid-content` lega `offset` a
`VariableID:2628:33115` (= `spacing/0`), `grid-container` a `VariableID:423:5866` (non
primitiva). Il classificatore ha marcato `viaStyle` solo il primo.

### 5.2 Che cosa scartano i filtri, dichiarato

| filtro | scartati | perché |
|---|---:|---|
| `primIds.has(vid)` | **52 587** legami a variabili non-primitive | è la domanda: contano solo i salti di tier |
| `viaStyle` | **79** letture di nodo | sono legami dello stile, non del nodo (§6a) |
| `id.indexOf(';')` | **424** letture riclassificate | figli d'istanza: non si scrive lì |
| campioni Foundations | **49** | il carrier è corretto per costruzione |
| `.backup` | **4** | page dichiarata inesistente |

Nessun filtro scarta in silenzio: ogni riga sopra è un conteggio emesso dallo script.

### 5.3 I numeri sorprendenti trattati come ipotesi sul selettore

- **«590 su Containment»** → non era carico di lavoro: 455 sono override che ripetono
  un main solo, 119 sono figli d'istanza di main che stanno su un'**altra page**, 16
  sono uno stile. Il lavoro proprio di Containment è **zero**.
- **«200 su `tab/tab`»** → l'ipotesi naturale era «ereditati, si correggono dal main».
  Falsa: risolto il segmento finale dell'id con `getNodeByIdAsync`, il main
  `2447:21586` **non lega niente** e vale 24 contro i 16 delle istanze. Erano override
  veri, e il difetto ha cambiato natura.
- **«1 038 falsi positivi»** (il precedente citato dalla skill) → qui evitati: 79
  letture di TEXT/GRID sarebbero state contate come lavoro per-nodo, e sono 2 stili.
- **«49 su Foundations»** → un numero alto su una page di documentazione è il segnale
  che il selettore sta guardando i campioni, non i consumatori.

### 5.4 Un errore che ha fatto fallire tre page, e la sua forma

Il primo giro ha perso `Action`, `Navigation` e `Section` con
`TypeError: node.gridStyleId: no such property 'gridStyleId' on TEXT node`.
`gridStyleId` esiste solo su alcuni tipi di nodo, e leggerlo altrove **lancia** invece di
restituire `undefined` — la stessa forma del `.parent` che lancia (§6b). La guardia
`'prop' in node` dentro un `try` l'ha chiuso. Poiché `use_figma` è atomico, le tre call
fallite non hanno applicato nulla e il ritentativo è stato sicuro.
**Le altre 13 page erano andate a buon fine nello stesso messaggio**: un fan-out
parziale che sembra completo è il modo più facile per sotto-riportare.

---

## 6. Carrier coperti / non coperti

### Coperti

| carrier | come | esito |
|---|---|---|
| **nodi** | walk ricorsivo di tutte le 16 page, `node.boundVariables`, **tutti** i campi (non una lista bianca), gestendo i tre formati: alias singolo, **array** (`fills`, `strokes`, `effects`, `layoutGrids`, `letterSpacing`), e mappa (`componentProperties`) | 1 215 |
| **stili di testo** | 56 stili, `style.boundVariables` per ogni campo | 1 stile |
| **stili di paint** | `getLocalPaintStylesAsync()` | **0 stili nel file** — non «0 legami» |
| **stili di effetto** | 2 stili, legami dentro `effect.boundVariables` | 0 |
| **stili di griglia** | 2 stili, legami dentro `layoutGrid.boundVariables` | 1 stile |
| **alias fra variabili** | scansione delle 946 variabili locali, alias **diretti** verso le 11 primitive bersaglio, con copertura per modo | v. sotto |

**Alias variabile→primitiva, sui soli 11 bersagli**: fra gli aliasanti ce ne sono
**4 del tier component** che saltano il semantico *a livello di variabile*, non di nodo:
`Responsive:component/button/group/margin` (→ `spacing/0` a sm/md/lg, → `spacing/1` a
xs), `Responsive:component/form/row/gap` (→ `spacing/0` a xs),
`Responsive:component/header/menu-icon/bg` (→ `color/transparent/full/0` a xs),
`Theme:interaction/background-secondary` (→ `color/transparent/full/0` a dark).
Sono salti di tier veri, di un quinto tipo, e **non sono nel conteggio dei nodi**.

### Non coperti — dichiarati

| carrier | perché |
|---|---|
| **main ghost** (`parent: null`, `remote: false`, `removed: false`) | `findAllWithCriteria` e il walk per page **non li vedono**. Un legame su un ghost non compare in nessuna riga. Il complemento — `ComponentNode.instances` — non è stato girato. |
| **library esterna** `wh4cIS4loTocyflgpCl1ce` | icone e illustrazioni arrivano come istanze remote; i loro legami interni non sono censiti e non sono correggibili da questo file |
| **collection cancellate ma ancora risolvibili** | la memoria operativa registra una `Theme` cancellata che risolve ancora per id; `getLocalVariableCollectionsAsync()` non la restituisce, quindi una primitiva legata *attraverso* di lei non è visibile qui |
| **`componentPropertyDefinitions` dei set** | i `defaultValue` delle property possono portare un alias; letti solo di riflesso, via `boundVariables.componentProperties` sulle istanze |
| **variabili in `.Personas` / `.Content` / `.Documentation`** | censite come *aliasanti* (sono nel grafo), non come bersagli |
| **chiusura transitiva completa degli alias su tutte le 130 primitive** | calcolata solo sulle 11 legate. Le 209 variabili non-primitive che aliasano *una qualsiasi* primitiva sono un censimento a parte |

---

## 7. Limiti di questo censimento

1. **`ghost=no` non è una prova.** Vale la stessa dichiarazione di `CENSIMENTO.md`: i
   main senza parent non sono raggiungibili per page. Il numero 1 215 è **un limite
   inferiore**.

2. **Non ho potuto leggere la descrizione della collection.** `VariableCollection` non
   espone un campo `description` leggibile da qui: il valore letto è vuoto. La regola
   citata nel mandato («non legarla direttamente su un nodo») **non è stata verificata
   alla fonte** — il punto iniziale nel nome `.Primitives` resta l'unica prova
   strutturale che la collection si dichiara privata.

3. **Cinque righe verificate su 1 215.** Le sonde coprono i cinque *tipi* di riga
   (legame proprio su FRAME, lettura da stile di testo, lettura da stile di griglia,
   legame proprio su COMPONENT, omonimia primitiva/semantico), non un campione statistico.

4. **`skipInvisibleInstanceChildren` lasciato al default (`false`)**, quindi i figli
   invisibili sono stati letti. Ma nessuna colonna dice se il nodo **renderizza**: un
   legame su un nodo con `absoluteRenderBounds === null` è contato come gli altri, e
   correggerlo non muoverebbe un pixel — né in bene né in male.

5. **La classe A promette «resa zero» sull'alias, non sull'effetto.** Un semantico che
   aliasa la stessa primitiva in ogni modo dà lo stesso valore risolto **oggi**. Il
   giorno in cui quel semantico cambia, i nodi ripuntati si muovono: è il punto del
   tier, ed è una conseguenza voluta, non un rischio nascosto — ma va detto.

6. **I 455 di Containment sono classificati come classe A, non come rimozioni.** Se la
   guardia «istanza == main» dovesse dire che ripetono il main, l'azione giusta è
   **toglierli**, non ripuntarli, e il totale di classe A scenderebbe di 455. Quella
   misura non è stata fatta qui.

7. **Il difetto di `tab/tab` è più grosso del salto di tier.** Main a 24, 200 consumatori
   a 16: nessuna delle due cifre è stata confrontata col kit. Ripuntare i 200 a
   `spacing/padding/md` è a resa zero **e lascia in footer la contraddizione**.

8. **Una previsione d'impatto sui soli legami diretti è un limite inferiore.** Vale qui
   come per la griglia `tech`: prima di scrivere, la chiusura transitiva degli alias
   entranti va calcolata *dentro* lo script di previsione, non dedotta da questo
   documento.
