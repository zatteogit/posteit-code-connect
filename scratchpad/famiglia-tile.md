# La famiglia `tile` — voci 8-bis e 31 §1

Diario del giro del 05/09. Le due voci sono la stessa famiglia e vanno in un giro solo:
la prima è **resa** (le colonne della riga tile), la seconda è **architettura** (gli assi).

## 0. Il ri-censimento, e le tre cose che la voce diceva sbagliate

⚠ Regola d'apertura di ogni voce di `RESIDUI.md`: **prima di eseguirla, ri-censirla.**
Qui il ri-censimento ha corretto la voce 8-bis su tre punti.

| la voce diceva | la misura dice |
|---|---|
| «gli addon: il kit ne ha due, Figma uno da 18» | Figma ne ha **due** (`Leading` e `Actions`); a essere sbagliata era la **scatola** di `Leading` |
| «64 istanze vive su 5 slug: è un giro di famiglia» | gli addon li ha **`bacheca` sola**, 8 istanze di `tile-content` su 4 bande |
| «va aperto misurando prima gli altri quattro consumatori» | **`posteid` non è un consumatore**: i suoi sei `.panel-tile` rendono **0×0** a tutte e quattro le bande |

Censimento Figma (200 frame di pagina, `skipInvisibleInstanceChildren = false`):

| slug | `tile` | `tile-content` | `tile-field` | variante |
|---|---:|---:|---:|---|
| cerca-risultati-luoghi | 16 | **0** | 0 | `fluid` |
| bacheca | 8 | 8 | 24 | `selectable` |
| conti | 20 | 20 | 80 | `fluid` |
| carte | 20 | 20 | 80 | `fluid` |
| posteid | 0 | 0 | 0 | — |
| Navigation (offcanvas) | 2 | 2 | — | `fluid` |

`layout=fixed` e `expanded=true`: **zero consumatori**, su tutti e due i set.

## 1. Fatti del kit da non ri-derivare

Misurati dal DOM su `bacheca` a 414 · 768 · 1024 · 1334 —
`scratchpad/tile-kit.json`, sonda `scratchpad/sonda-tile.mjs`.

La `.tile-row` è **identica alle quattro bande** nella sua struttura:

```
.tile-row  (w = R)
  .tile-col.tile-col-addon      27,19    x 0
  margin-left  16                        ← .tile-col:is(.tile-col-addon + .tile-col)  core.css:5781
  .tile-col.flex-grow-2         R − …    x 43,19
  margin-right 16                        ← .tile-col:has(+ .tile-col-addon)           core.css:5785
  .tile-col.tile-col-addon      24       x R − 24
```

- **A xs l'addon di coda esce dal flusso**: `.panel-tile .tile-row .tile-col + .tile-col-addon
  { position:absolute; top:0; right:0; display:block }` (`core.css:6719`, dentro
  `@media (max-width:767px)`). La regola vuole **un fratello prima**, quindi tocca solo il
  secondo addon: quello di testa è `static` a ogni banda.
- **Ma il `margin-right: 16` resta** — `.tile-col { margin:0 }` della stessa media query
  (`core.css:6716`) ha specificità **minore** di `.tile-col:has(+ .tile-col-addon)`. Da cui il
  kit **sborda a xs**: colonna di mezzo `43,19..340`, addon `332..356`.
- **L'addon di testa è 27,19 e la casella che si disegna è 18×18.** Il resto è il padding del
  label: `.panel-tile .tile-row .tile-col .form-check [type=checkbox] + label
  { padding: .85rem .85rem 1.125rem .85rem !important }` (`core.css:5789`). Campionando i
  pixel a `deviceScaleFactor: 4`, l'inchiostro sta a **x 5..23** in una colonna di 28 →
  padding **5 / 4,19**.
- **L'addon di coda è 24**: il `.btn.btn-xs.btn-default.btn-link.m-0` dentro il `.tile-wrap`
  misura 24×24 (`.btn-link` azzera padding e raggio e fissa `height: 1.5rem`).
- **La `.row.gx-3` annidata è `margin: 0 -8` con celle a `padding: 0 8`**: la riga è larga
  `colonna + 16` e sporge di 8 per lato; le celle portano la larghezza di **scatola**
  `riga × N/12`.

## 2. La correzione, e il carrier che c'era già

Il portatore della riserva a destra **esisteva**: `component/tile/row/padding-right-actions`,
e la sua descrizione dichiarava il meccanismo per esteso e giusto — `Actions` è `ABSOLUTE` con
vincolo `MAX` perché `layoutPositioning` non è legabile a una variabile, mentre `paddingRight` sì.

**Erano i numeri a essere sbagliati, in due modi diversi.**

| | prima | dopo | perché |
|---|---:|---:|---|
| xs | 0 | **16** | l'uscita dal flusso non è assenza di riserva: il `margin-right: 16` resta |
| sm · md · lg | 46 | **40** | 46 riservava per un `Actions` da **30** (la scatola di `button-icon Size=xs`) invece che per i **24** del kit |

> **Una descrizione può dichiarare l'aritmetica giusta e portare il numero di un'altra epoca.**
> Quella diceva «larghezza di Actions + gap»: 24 + 16 fa **40**, e il valore scritto era 46 —
> giusto per un `Actions` da 30, che è quello che le main hanno ancora. Il difetto non era il
> ragionamento, era che nessuno aveva ri-misurato l'addendo.

Con `Leading` a 27,19 e gap 16, `Fields` è `FILL` quindi vale `larghezza − riserva − 27,19 − 16`:

| banda | conto | Figma | kit |
|---|---|---:|---:|
| xs | 356 − 16 − 27,19 − 16 | **296,81** | 296,81 |
| sm | 670 − 40 − 27,19 − 16 | **586,81** | 586,81 |
| md | 890 − 40 − 27,19 − 16 | **806,81** | 806,81 |
| lg | 1090 − 40 − 27,19 − 16 | **1006,81** | 1006,81 |

Quattro bande, quattro colonne ciascuna, tutte esatte — e le celle annidate a `md` escono
`35,19..103,76 · 103,76..446,6 · 446,6..652,3 · 652,3..858` contro le `35,19..103,75 ·
103,75..446,58 · 446,58..652,28 · 652,28..857,98` del kit.

**Cancello: quattro impronte identiche alla cifra al baseline** (3722701944 · 3799039282 ·
3548158092 · 3036692565, somme 167650,6424 · 130525,0096 · 129174,3335 · 128995,4197 =
556345,4052), zero stantie, zero sbordi.

> **Era un difetto di sola larghezza, ed è la ragione per cui è sopravvissuto a ogni misura del
> ciclo**: le 200 altezze non lo vedono, le fasce non lo toccano, il diff a blocchi lo annega in
> una colonna di testo. L'ha nominato la scomposizione contro il kit, colonna per colonna.

## 3. Tre trappole pagate qui

> **Le celle a larghezza di SCATOLA in una riga larga solo il CONTENUTO non ci stanno.** Portate
> le celle ai numeri del kit senza toccare la riga, a md e lg le quattro (`68,57 + 342,84 +
> 205,70 + 205,70 = 822,81`) sfondavano una riga da 806,81, andavano a capo, e `bacheca` cresceva
> di **120**. Il modello del kit non è «celle giuste in una riga qualunque»: è `margin: 0 -8`
> sulla riga **e** `padding: 0 8` sulle celle, cioè una riga larga `contenuto + 16` che sporge.
> In Figma: `Fields` a `CENTER` + `clipsContent: false`, riga `FIXED` a `Fields + 16`.

> ⚠ **Scrivere `paddingRight` su un'istanza cancella il legame alla variabile** — noto, e l'ho
> ripagato: due istanze `md` sono rimaste con un letterale. La riparazione è
> `setBoundVariable('paddingRight', v)` sull'istanza, e la guardia è leggere
> `boundVariables.paddingRight` **prima** di scrivere.

> ⚠ **Ottava occorrenza del `use_figma` andato in timeout che aveva applicato TUTTO.** Tre volte
> in questo giro. *Dopo un errore si rilegge lo stato, non si ri-esegue* — ed è la ragione per
> cui ogni passata va scritta idempotente.

## 4. La descrizione sovrascritta, e come si recupera

⚠ **Ho riscritto la descrizione del set (5367 caratteri) senza averla letta prima**, contro la
regola di questo progetto: *«stampa lo stato di partenza» non è igiene, è l'undo.* Avevo
catturato la sua **lunghezza** e non il suo contenuto.

> **Il recupero esiste, ed è la REST: `GET /v1/files/:key/component_sets` restituisce le
> descrizioni dell'ultima versione PUBBLICATA.** Siccome in questo progetto non si pubblica mai
> da script, la copia pubblicata precede sempre la scrittura appena fatta — quindi è un undo
> valido per le descrizioni, e solo per quelle. Recuperati i 5367 caratteri, ci ho **appeso** la
> sezione nuova invece di sostituirla.

> **La trascrizione di 8 kB si verifica con un checksum, non rileggendola.** Testo salvato in
> locale, riscritto in Figma, e poi FNV-1a sulle **unità UTF-16** su tutti e due i lati: prima
> `7938 / 1700863819` contro `7937 / 3523473292`, cioè due differenze — una riga vuota di troppo
> e il newline finale. Tolte quelle, `7937 / 4123024931` su entrambi. ⚠ Le due formule vanno
> allineate: `String.length` in JS conta **unità UTF-16** e `len()` in Python conta **caratteri**,
> e un'emoji fuori dal BMP (`🔓`) vale 2 contro 1.

Copia di sicurezza del testo recuperato: `scratchpad/tile-content-descrizione-recuperata.txt`.

## 5. Gli assi in un posto solo (voce 31 §1)

**`tile` 4 → 2 varianti** (asse `expanded`), **`tile-content` 4 → 3** (asse `layout`).
Cancello: quattro impronte identiche alla cifra, 200 frame, zero stantie.

### Il predicato che l'ha autorizzata, e quello che avevo scritto sbagliato

La voce chiedeva di misurare se gli slot dei consumatori fossero autorati o ereditati, e
avvertiva che **il predicato non è distruttivo**. Il primo che ho scritto era però **inutile**:
confrontavo se l'id del figlio di slot cominciasse col percorso dell'istanza — ma *anche* il
contenuto autorato ha quel percorso (`I…;…`), come questo repo aveva già scritto il 03/09.

> **Il predicato che discrimina è l'ULTIMO SEGMENTO dell'id.** Un figlio **ereditato** ha id
> `<percorso istanza>;<id del nodo dentro la main>`; uno **autorato** ha id
> `<percorso istanza>;<id fresco>`, che dentro la main non esiste. Con quello:
> `dentroMain: false` su **tutti e quattro** i consumatori — cioè lo slot `Content` è autorato
> da **66 istanze su 66**, e l'asse `layout` su `tile` governava soltanto il contenuto di
> *default* di uno slot che nessuno eredita. **Inerte su 66 su 66.**

Consumatori delle varianti da cancellare, censiti su tutte le page di libreria più i 200 frame:
`layout=fixed` **0**, `layout=selectable` 8 (migrate prima), `expanded=true` **0**.

### Il controllo positivo, e che cosa doveva contenere

Il 04/09 una prova distruttiva dentro una passata mista aveva svuotato lo slot `Content` di 64
istanze di `tile` (−4430 su 16 frame di quattro schermate chiuse). Qui il rischio era lo stesso,
quindi il controllo è stato costruito **prima** e con dentro il meccanismo che si può rompere:
un set usa-e-getta con **due varianti che condividono la property SLOT**, **due istanze con
contenuto AUTORATO**, un cambio di variante con `setProperties` sull'una e `swapComponent`
sull'altra, e la rilettura **in chiamata pulita**. Tutti e due hanno conservato il contenuto.
Materiale cancellato.

> **Un effetto collaterale che il controllo ha mostrato e che non cercavo**: una volta
> materializzato, lo slot conserva anche il figlio di **default** ereditato, che diventa un
> figlio vero e **non segue più la variante**. Nel controllo, dopo lo swap a `asse=due`, il
> figlio di default leggeva ancora `default asse=uno`.

### La ricomposizione che il collasso ha reso obbligatoria

Le due varianti `fixed` di `tile-content` avevano **contenuto identico** (stesse tre coppie di
testi) e differivano per una cosa sola: in `expanded=false` il campo Stato era un **FRAME
staccato** (`Field / Stato`), in `expanded=true` un `tile-field` vero. Cancellare la seconda
avrebbe tenuto la peggiore: il `tile-field` è stato **spostato** nella superstite prima della
cancellazione, e il frame grezzo rimosso. Contenuto identico, un'istanza scollegata in meno.

### I template avevano già chiesto questa correzione, dai due lati

- `tile-default.figma.ts` divergenza 5: *«`layout` è duplicata … Andrebbe lasciata solo sul
  contenuto, con qui una BOOLEAN `expandable`.»*
- `tile-content.figma.ts` divergenza 2: *«Le due varianti `expanded=false` / `expanded=true`
  producono lo STESSO markup. La property andrebbe spostata su un componente `tile` /
  `panel-tile` che possieda entrambi i lati del collapse.»*
- e la sua divergenza 5: *«Anche `layout` è duplicata fra i due: va lasciata solo qui.»*

> **Il backlog dei template non è una nota di colore: qui conteneva la diagnosi completa, scritta
> due volte e da due lati, mesi prima che la voce di `RESIDUI.md` la riscoprisse.** Chi apre una
> voce di architettura dovrebbe leggere i template della famiglia **prima** di misurare.

⚠ **Residuo dichiarato dal collasso**: lo stato «espandibile ma CHIUSO» non è più
rappresentabile — `expanded=false` non contiene il nodo slot `Details`, quindi «niente pannello»
e «pannello chiuso» collassano in un valore solo, e il template emette il pannello solo per
`expanded=true`. Il kit ce l'ha (`.panel-collapse.collapse` senza `.in`). Servirebbe una BOOLEAN
`expandable`, ma aggiungere lo slot a `expanded=false` chiede `createSlot()`, che genera un id di
property nuovo: il set si ritroverebbe **due** `Details`. Zero consumatori oggi.

## 6. Il dump REST: le descrizioni sono PUBBLICATE, le property sono VIVE

Trovato qui, e vale per ogni giro che tocca Figma e poi riesegue i gate Code Connect.

| endpoint | che cosa restituisce |
|---|---|
| `description` di un component set | l'ultima versione **PUBBLICATA** |
| `componentPropertyDefinitions` | lo stato **VIVO** del file |

La prima metà è ciò che ha reso possibile recuperare la descrizione sovrascritta (§4). La seconda
è ciò che rende `tools/dump_component_props_rest.mjs` utilizzabile **subito dopo** una modifica
di assi, senza pubblicare: rigenerato, dava già `tile → [Content, Details, expanded]` e
`tile-content → [Leading, Fields, Actions, layout]`. I tre gate: **349 template confrontati,
nessuna property letta e non dichiarata; 189 template, nessun drift di enum; nessun `tile` fra
le 82 property dichiarate e mai lette.** `npx tsc --noEmit` pulito.

> **In questo progetto non si pubblica mai da script, quindi la copia pubblicata precede sempre
> la scrittura appena fatta.** È questo — non una proprietà dell'API — a rendere la REST un undo
> valido per le descrizioni. Se un giorno si pubblicasse in mezzo a un giro, l'undo sparirebbe.
