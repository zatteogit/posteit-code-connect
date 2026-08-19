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

**Chiusi anche i primi tre il 19/08**, e la contabilità è questa:

- creato lo stile **`component/pagination/item`** — 16 / 22,857 (il `line-height: 1.42857` di
  Bootstrap), peso 400, letter-spacing normal. **Non** si riusa `body/small/regular`, che è
  l'utility `.fs-small` **condivisa** (14/20) che la paginazione indossava per sbaglio; e non
  si riusa `component/tab/label`, che ha gli **stessi numeri** ma un'altra ancora;
- voce e control a **32,8 × 34,84** con `minWidth 32,8`, e fondo **bianco** sulle voci di
  default (il kit dà `background-color: #fff` su `.pagination a`, dove Figma non aveva fill);
- gap su **`component/pagination/gap`**, variabile per modo `4 · 6 · 6 · 6` — partizione
  `xs | sm-md-lg`, misurata dal passo fra le voci (36,8 a xs, 38,8 da sm);
- **il debito è tornato dove sta nel kit**: `paddingBottom` del wrap **16,84 → 14**, che è
  `8` (margin-bottom della `ul`) + `6` (discesa della riga inline). Undici wrap su undici.

### ⚠ Il residuo che resta, e perché non si chiude

**+0,16 per riga di paginazione**, su 11 righe. La causa è precisa: il kit fa
`22,857 (line-height) + 12 (padding) = 34,857`, che rende **34,84**; Figma **arrotonda la
scatola di un TEXT** e la porta a **23**, quindi `23 + 12 = 35`.

Le *main* sono a 34,84 esatti — li ho fissati. A rendere 35 sono le **istanze di pagina**, che
portano un override di sizing `HUG` da prima: e `resize()` su un figlio dentro la **struttura
interna di un'istanza** è il no-op silenzioso già documentato, quindi da lì non si scrive.
L'unica leva sarebbe `resetOverrides()`, che però su `bacheca` spegnerebbe le voci «Prima» e
«Ultima», che sono contenuto.

> **Scelta dichiarata**: si tiene il padding a **14**, che è il valore del kit, e si nomina lo
> 0,16 — invece di rimetterlo nel wrap. Rimettercelo sarebbe *esattamente* il modo in cui era
> nato il debito da 2,84 che questo giro ha appena smontato: un residuo di componente
> parcheggiato un tier più su, dove nessuno lo riconosce più come tale.

### Il conto sulle tre consumatrici

| | prima | dopo |
|---|---|---|
| `carte` | Σ 2,61 (−0,65 ×4) | **Σ 2,00** (−0,49 / −0,49 / −0,50 / −0,50) |
| `conti` | Σ 2,62 (−0,66 ×4) | **Σ 2,00** (−0,50 ×4) |
| `bacheca` | Σ 0 | **Σ 0,47** (+0 / +0,16 ×3) |

`carte` e `conti` si **avvicinano** al kit; `bacheca` se ne allontana di 0,16 per banda —
il suo Σ0 era ottenuto col debito parcheggiato nel wrap, e adesso i pezzi sono giusti e il
totale porta l'arrotondamento. È lo stesso baratto già fatto il 13/08 sul tile di
`cerca-risultati-luoghi`: *una correzione giusta può allontanare il numero di pagina.*

## 4. Lo spazio prima dell'euro — chiuso a costo zero (19/08)

Il kit scrive `-15,35&euro;`, **senza spazio**, su tutte e cinque le righe di movimento
(`carte.shtml:998,1058,1119,1179,1238`; `conti.shtml:881,940,1000,1060,1119`); Figma rendeva
`-15,35 €`. Corretti **40 TEXT** — 5 righe × 4 bande × 2 pagine — con una passata sola, zero
mancanti, e rilettura in call pulita: `conSpazio: 0`, `senzaSpazio: 52`.

I dodici che **non** vanno toccati sono `24.800,00€` e `24.735,00€` (`carte.shtml:345`,
`conti.shtml:243,253`): erano già senza spazio. E nella stessa pagina il kit ha anche la forma
**con** lo spazio — `+ 0,00 &euro;` alle righe 1352-1391 — quindi il difetto non è «il kit non
mette mai lo spazio»: è che **queste cinque righe non ce l'hanno**. Una correzione fatta per
regola generale invece che per riga avrebbe rotto le altre.

> **Il cancello delle 196 altezze non si è mosso di un centesimo** — 546.504,0388 prima e
> dopo — ed era prevedibile: il testo è allineato a destra in una colonna che il contenuto non
> guida, quindi togliere ~4,4px di spazio non tocca nessuna scatola. È la firma della classe
> «difetto che nessuna misura può trovare», e infatti a nominarlo è stato il cancello visivo.

## 5. Aperte, misurate

1. Le tre voci metriche del §3 (corpo, scatola della voce, gap) — chiuse; resta il **+0,16**
   per riga, dichiarato lì.
