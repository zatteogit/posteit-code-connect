# `carte` — struttura verificata, e il difetto è del componente `pagination`

Base: checksum 546.502,2785. `carte` a **Σ 2,61** (−0,65 / −0,65 / −0,66 / −0,66), cioè le
altezze sono già al kit: la schermata è **costruita** (dall'utente) ma non **chiusa**, perché
mancava il passo 5 del ciclo.

## 1. La struttura è giusta, e la prova sono gli scostamenti cumulativi

Il confronto per blocco non si fa sulle altezze — il kit tiene i margini **fra** i blocchi,
Figma li ripiega **dentro** — ma sugli scostamenti cumulativi dalla cima di `main`:

| blocco | kit lg (h + margine) | Figma lg | scostamento |
|---|---|---|---|
| `abstract/myposte-conti` | 201 + 0 | 201 | 0 → 201 |
| `content-filter` | 43,27 + 32 | 75,27 | 201 → 276,27 |
| `content-main` | 434 + 32 | 466 | 276,27 → 742,27 |
| `content` (Operazioni veloci) | 282 + 32 | 314 | 742,27 → 1056,27 |
| `content` (Movimenti) | 968,5 + 0 | 967,84 | **−0,66** |

Gli scostamenti **coincidono col kit a tutte e quattro le bande** (i +32 a md·lg, +24 a sm,
+16 a xs sono i margini ripiegati). `content-filter` è `hidden-xs` e a xs infatti non c'è, su
tutti e due i lati. **Cinque blocchi per lato**: `#content-abstract` in Figma non si chiama
`content*` — è l'istanza `abstract/myposte-conti`, e un censimento che cerca il nome lo manca.

## 2. Il residuo di −0,66 è il `pagination-wrap`, ed è un debito dichiarato

Figma: `pagination-wrap` = padding 16 + `pagination` 32 + padding **16,84** = 64,84.
Kit: `.pagination-wrap` = **56,84** = 8 (margin dell'`ul`) + **34,84** + 8 + **6 di discesa
della riga inline** (l'`ul.pagination` è `inline-block` in un `nav.text-center`).

Lo `0,84` è la compensazione lasciata dal giro `bacheca` del 16/08 («la voce di paginazione
del kit è 34,84 e quella Figma 32»): il debito era stato messo nel wrap invece che nell'atomo.

## 3. Il componente `pagination` diverge dal kit in quattro punti — misurati

Kit (`carte` a 1334 e a 414, `ul.pagination > li > a`):

| | kit | Figma | dove |
|---|---|---|---|
| corpo del testo | **16 / 22,857** peso 400 | 14 / 20 | `.atom/pagination/item` → `Page Number` |
| voce | **32,8 × 34,84**, padding 6, raggio 8 | 32 × 32, `minWidth 32` | idem |
| gap fra voci | **6** a lg (`margin: 0 3`), **4** a xs (`0 2`) | 4 **letterale** | contenitore `pagination` 2250:10427 |
| prev / next | pillola **identica** alla voce con un TEXT `«` / `»` (glifo 8,64 × 20) | frame 32×32 **senza padding né raggio** con un'**icona vettoriale 24×24** | `.atom/pagination/control` 2250:10390 |

⚠ E un'incoerenza fra fratelli **dentro** l'item: la voce «1» ha padding `6/6/6/6`, le voci
«2»…«5» hanno `6/11,5/6/11,5`. Nel kit sono tutte identiche (32,8, padding 6): la larghezza la
tiene il `min-width`, non il padding.

**Chiuso ora il quarto punto**, che è quello visibile e a rischio zero: i 4 varianti di
`.atom/pagination/control` hanno ora la scatola dell'item (auto-layout, padding 6, raggio 8,
`minWidth 32`) e un TEXT col glifo del kit, allo stesso stile tipografico e col colore della
voce (`#46474A` default, `#909194` disabled). **Restano 32×32**, quindi le 196 altezze non si
muovono — verificato, delta 0.

**Restano i primi tre**, e sono un giro loro perché muovono la geometria: portare la voce a
34,84 significa **+2,84 per riga di paginazione** e quindi togliere lo `0,84` dai wrap che lo
compensano (`carte`, `conti`, `bacheca`). Il numero è già tutto qui sopra.

## 4. Aperte, misurate

1. **Lo spazio prima dell'euro**: il kit scrive `-15,35&euro;` — **senza spazio** — e Figma
   rende `-15,35 €`. Cinque righe × 4 bande, e lo stesso su `conti`.
2. Le tre voci metriche del §3.
