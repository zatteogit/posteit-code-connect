# Le fasce a pillola migrate su `content-pills` (09/09)

Direttiva dell'utente: **«migriamo le 68 fasce su content-pills»**, seguito del passo 3 della
voce 65 di `RESIDUI.md` e della direttiva del 07/09 (*«a regime, tutte le pagine di esempio
dovrebbero essere composte da component content»*).

**Esito: 229 blocchi migrati** — 57 per banda a xs · md · lg e 58 a sm, su **30 slug**, con
i tre cancelli verdi. Artefatti in questa cartella:

| file | che cos'e' |
|---|---|
| `pose-prima.tsv` | 229 righe: `frame · tipo · x · y · w · h` **prima** della migrazione |
| `pose-dopo.tsv` | le stesse 229 righe rilette in chiamate pulite **dopo** |
| `residui-xs.tsv` | le 108 catene pill della banda xs, migrate e non — la classificazione |
| `kit-68-fasce.tsv` | le 68 fasce `.content` semplici del kit, con rampa e tono |

## I tre cancelli

1. **Le 204 altezze**, identiche riga per riga al baseline committato — impronte
   `1451243761 · 3716707128 · 1553767267 · 3976820568`, somma **678 931,6942**,
   `ok: true`, `stantie: []`, `sbordi: []`, `troppoGrandi: []`, `frameTotali: 204`.
2. **Le 229 pose**, `pose-prima` contro `pose-dopo` arrotondate a 2 decimali: **229 su 229
   identiche**. E' il cancello che conta qui, perche' una migrazione strutturale puo'
   conservare il totale della pagina e spostare tutto quello che ci sta dentro.
3. **L'aritmetica Bootstrap del kit**, ricalcolata su ognuna delle 229 pose entro 0,5px:
   **229 su 229 conformi**.

```
box(W, banda) = W  se xs (il .container e' FLUIDO)      altrimenti 744 / 964 / 1164
contenuto     = box - 24
piena   : w = contenuto,            x = (W - box)/2 + 12
stretta : w = box*10/12 - 24,       x = (W - box)/2 + 12 + box/12
```

⚠ **A sm `stretta` rende come `piena`**, perche' l'infisso `md` di `col-md-10 col-md-push-1`
non si applica sotto 992: 24 / 720 su tutte e due. E' il kit, non un difetto.

Firme distinte osservate, tutte coincidenti col kit:

| banda | W | piena `x/w` | stretta `x/w` |
|---|---:|---|---|
| lg | 1334 | 97 / 1140 | 194 / 946 |
| lg | 1200 | 30 / 1140 | 127 / 946 |
| md | 1024 | 42 / 940 | 122 / 779 |
| sm | 768 | 24 / 720 | 24 / 720 |
| xs | 414 | 12 / 390 | 12 / 390 |
| xs | 360 | 12 / 336 | — (`menu`, `menu-detail`: il drilldown ha il suo container) |

## La riconciliazione kit ⇄ Figma

Il kit ha **68 fasce `.content` semplici** a pillola sola; Figma ne ha migrate **57 per banda**.
Il join per slug nomina ogni scarto:

| slug | kit | Figma | perche' |
|---|---:|---:|---|
| `banner` | 1 | 0 | **non ha un frame Figma**: e' la schermata ritirata dal ciclo |
| `menu-detail` | 0 | **1** | schermata **Figma-only**, specchio di `menu` |
| `scheda-default` | 13 | 10 | 3 blocchi esclusi (fra cui il singoletto `12/7/5,83/5,83`) |
| `brand` | 4 | 3 | 1 escluso |
| `cerca` | 2 | 1 | 1 escluso — il `container` porta un `padX` proprio |
| `cerca-risultati` | 1 | 0 | migrata **solo a sm** |
| `cerca-risultati-luoghi` | 1 | 0 | catena senza `row` |
| `form-02` · `form-esito-01` | 1+1 | 0 | i due singoletti di rampa |
| `myposte-index` · `profilo` | 1+1 | 0 | la pill sta direttamente nello slot del blocco |

`68 - 12 esclusi + 1 Figma-only = 57`. ✓

## Le 51 catene residue della banda xs, classificate

Il censimento in sola lettura (`residui-xs.tsv`) trova **108 catene pill** a xs: **57 migrate**
(riconoscibili dallo slot `pills piena` / `pills stretta`) e **51 no**. Per forma:

| n | catena | slug | ragione |
|---:|---|---|---|
| 15 | `content-wrap[I] > container[S] > row > col > pill` | a01 a03–a06 b01–b05 landing premium menu menu-detail form-02 | **`.content-multiwrap`** (13 delle 14 del kit) + lo specchio `menu-detail` + il singoletto `form-02` |
| 10 | `content[I] > wrap[S] > container > row > col > #main > pill` | ui-elements-form | fasce **multi-pill** (vetrina) |
| 5 | `content[S] > col > pill` | cerca-spedizioni | multi-pill |
| 4 | `content-wrap[I] > container[S] > row > col-structure > pill` | form-01 ×2 · form-privacy ×2 | multi-pill |
| 3 | `… > row > col > col > pill` | cerca-spedizioni | multi-pill, colonna annidata |
| 3 | `… > row > pill.main-pills-collection-link` | cerca-spedizioni | multi-pill, pill figlia diretta della riga |
| 3 | `content-wrap[I] > container[S] > col > pill` | cerca · cerca-risultati · cerca-risultati-luoghi | catena **senza `row`** |
| 2 | `content-wrap[I] > container[S] > col-structure > row > pill` | login | multi-pill |
| 2 | `content-wrap[I] > container[S] > pill` | bacheca-messaggio · profilo | **nessun `row` ne' `col`** |
| 2 | `content[S] > pill` | myposte-index · scheda-default | pill direttamente nello slot del blocco |
| 1 | `… > col > row-cards > row-cards > pill` | home | righe annidate |
| 1 | `content[S] > panel-group > accordion > Items > accordion-item > Content > pill` | documentale | pill **dentro un accordion** |

Le prime sedici non sono un difetto: le multiwrap hanno gia' il proprio componente su Layout,
e le fasce multi-pill sono fuori dalle 68 per definizione (il kit ne conta 118 di pill su 91
fasce; a pill **sola** sono 82, e 14 di quelle sono multiwrap). Le altre chiedono un giro con
la misura kit-side davanti, non una passata.

## La guardia che mancava, e che cosa e' costata

Il classificatore controllava la **forma della catena** (`wrap` slot, `.content-wrap`,
`container` slot col padding 12/12) e non che **la pill fosse l'unico contenuto** del
contenitore. Su `profilo` il `container` tiene la pill **accanto a una griglia di card**:
migrandolo, la griglia e' finita fuori e la pagina e' scesa di **624**.

Non e' arrivata al file: la guardia per frame — che rilegge l'altezza del frame di banda
prima e dopo ogni singola sostituzione e **solleva** su qualunque variazione — ha fatto
annullare il lotto, perche' `use_figma` e' transazionale. Il predicato definitivo aggiunge
`children.length === 1` su ogni nodo della catena.

## Il metodo, cinque cose da non ri-pagare

Sono scritte per esteso nel diario di progetto (`CLAUDE.md`, sezione del 09/09). In sintesi:

1. **Un'istanza di un component SET espone TUTTE le property del set**, quindi `pills piena#…`
   e `pills stretta#…` sono presenti su ogni istanza di `content-pills`: la variante risolta si
   legge in `componentProperties['colonna'].value`, mai dalla presenza di una chiave.
2. **La rampa di una colonna e' il PRODOTTO di tutta la catena**, non uno dei due estremi — e
   le due letture sbagliate danno lo stesso numero proprio dove il difetto e' piu' grosso.
3. **A xs il `.container` e' fluido**, quindi una sonda che sottrae il gutter due volte accusa
   una banda intera con una firma uniforme (55 righe, tutte `x=12 w=390` contro `x=24 w=366`).
4. **Il predicato «e' migrata?» sul NOME non funziona**, perche' la migrazione copia sul
   l'istanza il nome del frame grezzo (che porta le classi del kit, cioe' l'ancora): si
   riconosce dallo **slot**, o da `mainComponent`.
5. **Dopo un `appendChild` in uno SLOT i riferimenti restano stantii anche ri-camminando**
   dalla nuova istanza: la posa si verifica in una **chiamata pulita** successiva.

---

## Il catalogo `Fasce pronte` ripuntato (09/09)

Direttiva dell'utente subito dopo il passo 4: *«ripuntiamo le quattro voci di Fasce pronte su
content-pills»*. Il catalogo (`21726:132446`, page `Fasce content (WIP)`) e' **il giunto che
misura la migrazione**: dodici schede, ognuna con **una** istanza dentro, e il `mainComponent`
di quell'istanza dice a che punto e'.

### Censimento prima

| scheda | main | didascalia (fonte nel kit) |
|---|---|---|
| `02-pill-lead` | `.content` | Landing · Main pills Lead · 1024 px |
| `03-pill-dettagli` | `.content` | Scheda prodotto · Descrizione · 1024 px |
| `04-pill-link` | `.content` | Scheda prodotto · Link utili · 1024 px |
| `09-vetrina` | `.content` | Brand · Aenean fermentum nisi · 1024 px |

Le altre otto: `content-cards` ×3, `content-outcome`, `content-search`, e tre composizioni
`.content` (`01-libera`, `08-campagna`, `12-avanzamento`).

### La variante scelta dal kit

Incrociando la didascalia con `kit-68-fasce.tsv`:

| scheda | riga del kit | rampa | tone | variante |
|---|---|---|---|---|
| `02-pill-lead` | `landing` blocco 1 | `12/12/12/12` | `main-pills-clear main-pills-lead` | **piena** |
| `03-pill-dettagli` | `scheda-default` blocchi `base` | `12/12/10/10 push0/0/1/1` | `base` | **stretta** |
| `04-pill-link` | `scheda-default` blocco 11 | `12/12/10/10 push0/0/1/1` | `main-pills-collection-link` | **stretta** |
| `09-vetrina` | `brand` blocco 7 | `12/12/10/10 push0/0/1/1` | `main-pills-showcase` | **stretta** |

E la geometria conferma, senza essere stata usata per decidere. A **1024** (md, box 964):

```
piena   : w = 964 − 24 = 940              x = (1024 − 964)/2 + 12 = 42
stretta : w = 964·10/12 − 24 = 779,33     x = 42 + 964/12 = 122,33
```

Le quattro schede rendevano gia' `940 @ 42` e `779 @ 122`.

### Che cosa la ricetta non porta

`content-pills` porta gia': `paddingBottom` = `component/main/section/margin-bottom` sulla
radice, `tech/grid/margin` ×2 + `tech/container/{min,max}-width` sul `container`,
`tech/grid/width/container/col-md-push-1` sul `row` e
`tech/grid/width/content/col-md-10` sullo slot (variante `stretta`).

Restano **override d'istanza**, e su `02-pill-lead` erano due:

- radice `paddingTop` → `component/main/row-space/margin-top`
- `container` `paddingBottom` → `component/main-pills/margin-bottom`

Piu' il pin `Typography Variant = pop`, che si copia dalla vecchia istanza su tutte e quattro:
la ricetta non lo porta di proposito (il pop e' una classe del blocco di pagina).

### Sequenza, e la trappola dello slot

Per ogni scheda, **due chiamate**:

1. `createInstance()` della variante giusta, `insertChild` all'indice della vecchia, nome
   `content`, `FIXED` a 1024, `HUG` in verticale, copia degli `explicitVariableModes`,
   **`appendChild` della pill nello slot** (questo materializza lo slot);
2. rimozione del figlio di default per **posizione** (`slot.children[0].remove()`), gli
   override extra, rimozione della vecchia istanza.

Il primo `appendChild` sta da solo perche' e' quello che materializza: rimuovere il default e
appendere il contenuto nella stessa chiamata annulla tutto senza fallire.

### Cancelli

| | esito |
|---|---|
| posa (12 misure: card, content, pill) | **identica riga per riga** prima/dopo |
| card | 1064×510 · 1064×1002 · 1064×506 · 1064×754, invariate |
| 204 altezze | impronte `1451243761 · 3716707128 · 1553767267 · 3976820568`, somma **678 931,6942** — identiche al baseline committato |
| igiene page `Fasce content` | **zero sbordi**, nessuna sovrapposizione |

Dopo: **9 voci su 12 su una ricetta dedicata**, 3 ancora composizioni.

### Di passaggio: uno sbordo preesistente

Il gate d'igiene ha trovato, nella sezione `Abstract` della stessa page, `row — COMPONENT`
`FIXED 4651` con dentro `block — COMPONENT · hero-intro` che hugga a **4675**: 24 px di
sbordo, **preesistente** e non di questo giro. Allargati riga e sezione dello sbordo esatto
(4731 → 4755), margini `[70,40,40,40]` conservati.
