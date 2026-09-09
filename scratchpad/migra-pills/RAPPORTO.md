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
