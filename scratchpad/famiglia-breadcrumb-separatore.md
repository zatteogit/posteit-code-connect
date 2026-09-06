# Il separatore del breadcrumb, misurato (04/09)

Chiusa la voce 3 di `RESIDUI.md`, aperta il 28/08 dal giro su `a02` come *«il separatore è
~3–4px **più largo** del kit, su 34 schermate»*. Ri-misurata, **il verso era sbagliato** — e
la voce si contraddiceva da sé: nella stessa riga diceva «più largo» e «a lg la terza voce
parte a 294 dove il kit la mette a 297,95», che è più **stretto**.

**Cancello**: 200 frame, quattro parti identiche riga per riga al baseline
(167 650,6424 · 130 525,0096 · 129 174,3335 · 128 995,4197 = **556 345,4052**, impronte
3722701944 · 3799039282 · 3548158092 · 3036692565), zero stantie, zero sbordi. La correzione
è **solo orizzontale**.

## La giunzione del kit, e perché non è la larghezza del `::before`

Misurata dal DOM su `a01`, `profilo` e `bacheca-messaggio` a 1024 e 1334 — **costante**:

| | `/` | `→` |
|---|---:|---:|
| `::before` (dentro il `li`) | 12,78 | 19,37 |
| whitespace fra due `li` | 4,5 | 4,5 |
| **giunzione** (fondo del contenuto → inizio del successivo) | **17,28** | **23,88** |

Scomposta (`core.css:8910` e `:8916`, e i glifi allo stile del `li`, Inter 600 14px):

```
4,5    whitespace del markup fra due `li` inline-block
2      padding-left del ::before (0.125rem)
5,31   il glifo «/»                     13,38  il glifo «→»
3,48   lo spazio finale di content " / "   —
2      padding-right                     4     (0.25rem)
────                                   ─────
17,29                                  23,88
```

> **Il whitespace fra due `li` è reso al font della `ol`, non a quello del `li`.** Sono
> **4,5** e non 3,48 perché `.breadcrumb` eredita i 16px del corpo mentre `.breadcrumb li`
> scende a 14. Un conto fatto col font del `li` sbaglia di 1,02 per giunzione e non torna con
> nessuna misura.

> **`content: " / "` ha due spazi e ne rende uno.** Lo spazio iniziale dello pseudo-elemento
> **collassa** con il whitespace del markup che lo precede sulla stessa riga: il `::before`
> misura 12,78 e non 16,26. È la ragione per cui la somma `2 + 12,25 + 2` non torna, e senza
> questo passaggio l'aritmetica resta aperta di 3,5.

## Il modello Figma, e la compensazione che nascondeva

`wrap` era **16** (`pad 5/5` + TEXT 6) e **23** (`pad 6/3` + TEXT 14), con il contenitore a
`gap 0`. Cioè: Figma non ha il whitespace del markup, e i separatori erano **più stretti**
della giunzione di 1,28 e 0,88.

Portato il `wrap` a `FIXED` sulla giunzione del kit — 17,28 e 23,88 — con **`paddingLeft`
6,5**, perché l'inchiostro cominci dove comincia nel kit (4,5 + 2). Cinque varianti:
`/` su `current=false, first=false, trim=false|clamp|dots`, `→` su `current=true, first=false,
trim=false|clamp`.

> ⚠ **La correzione peggiora la posizione cumulativa, e la ragione è un pavimento noto.**
> L'**inchiostro** delle etichette combacia col kit alla cifra — 59,39 · 62,86 · 58,33 ·
> 86,08 · 45,31 contro 59,39 · 62,88 · 58,34 · 86,08 · 45,33 — ma Figma arrotonda **all'intero
> superiore la scatola di ogni TEXT** (59,39 → 60, 86,08 → 87, 45,31 → 46). Il separatore
> stretto compensava quell'arrotondamento: le posizioni cadevano entro ±0,5, e ora stanno
> entro +1,6.

**Tenuta lo stesso, e il motivo non è di principio: la compensazione dipendeva dal
contenuto.** L'arrotondamento vale fra 0 e 1 a seconda del testo dell'etichetta, il
separatore è fisso: tarato su queste etichette, era sbagliato su qualunque altra. Il residuo
ha ora un nome — *l'accumulo dell'arrotondamento della scatola dei TEXT, fino a +1 per voce* —
e il modello dichiara la giunzione del kit invece di un numero che tornava per caso.

| | kit @1334 | Figma prima | Figma dopo |
|---|---:|---:|---:|
| `profilo` L2 | 83,27 | 83,00 | 83,88 |
| `bacheca-messaggio` L2 · L3 | 80,16 · 162,38 | 80,28 · 161,88 | 80,28 · 163,16 |
| `a01` L2 · L3 | 103,36 · 172,56 | 103,00 · 172,88 | 104,28 · 174,16 |

## Le voci non ricalcolano, e la camminata del cancello non basta

Corretto il `wrap` sulle main, **124 istanze su 124** hanno tenuto la larghezza vecchia (62
invece di 63,28): l'istanza `HUG` non ricalcola, e il `label-clamp` finiva a **sovrapporsi** al
separatore di 1,28.

> **La camminata BFS del cancello — che legge `absoluteBoundingBox` su ogni nodo — non
> scioglie un `HUG` dentro un'istanza.** L'ha sciolto la scrittura di perturbazione
> (`itemSpacing ± 0,01` e ritorno), con la guardia sui legami a variabile: **0 legate, 124
> mosse**, tutte di 0,88 o 1,28 esatti — cioè il delta atteso, che è anche la verifica che la
> passata ha toccato quello che doveva.

⚠ La firma che distingue i due casi: a **lg** la voce 2 di `a01` si era già mossa (104,28)
mentre a **md** no (103), *con lo stesso `wrap` a 17,28 su tutte e due*. Una geometria che
diverge fra due bande con i campi identici è stantia; se fosse un override, i campi
divergerebbero.

⚠ **Zero sbordi su 80 breadcrumb resi**: allargare le giunzioni di 1,28+0,88 non fa uscire
nessuna riga dal proprio contenitore (`Items` è `HORIZONTAL` senza wrap, largo quanto la
colonna).
