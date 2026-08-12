# Schermata `form-privacy` — chiusa il 12/08 (Σ|Δ| = 0)

Ottava schermata del ciclo, dopo `login`, `banner`, `form-02`, `form-01`,
`approfondimento`, `form-esito-01`, `documentale`. Prima della fascia «con form» a essere
affrontata dopo il riordino: **13 controlli**, la più densa del kit.

| | xs | sm | md | lg |
|---|---|---|---|---|
| pagina Figma / kit | **3093 / 3093** | **2299 / 2299** | **2262 / 2262** | **2274 / 2274** |
| `content-abstract` | 132 | 130 | 189 | 201 |
| `content-stepper` (+ gap di sezione) | 80 | 120 | 128 | 128 |
| `content-main` | 2564 | 1808 | 1704 | 1704 |
| pillola 1 / pillola 2 | 1404 / 892 | 998 / 654 | 902 / 630 | 902 / 630 |
| blocchi 8×8 diversi | 17,22 % | 11,92 % | 10,28 % | 7,05 % |

Da **Σ156** (−62 / +26 / +34 / +34) a **Σ0**. Le percentuali di blocchi sono alte perché
la pagina è 3093px di testo fitto a 414: ogni riga di etichetta accende blocchi. **La
percentuale misura la densità, non il difetto** — il verdetto lo dà la classificazione
delle regioni (passo 5, sotto).

## La scala del kit, misurata dal DOM

`content-main` = pillola + margine + pillola + margine + `btn-container` + coda + 40 di
padding-bottom:

| | xs | sm | md · lg |
|---|---|---|---|
| pillola 1 | 1404 | 998 | 902 |
| margine | 16 | 24 | 32 |
| pillola 2 | 892 | 654 | 630 |
| margine | 16 | 24 | 32 |
| `btn-container` | 188 | 68 | 68 |
| coda (`margin-bottom` del btn-container) | 8 | — | — |
| padding-bottom di `#content-main` | 40 | 40 | 40 |

Dentro ogni pillola: `box-editable-area` (`h2` + `p`) + N `fieldset`. A xs la pillola 1
porta il modificatore **`separator`** (già modellato come booleano): `padding 0 12 8` +
`border-bottom: 8px #f0f0f3` + margini `−12` — cioè va a filo di viewport.

## I quattro difetti, e nessuno era dove il delta di pagina puntava

Il delta di pagina diceva «−62 a xs, +34 alle altre». La scomposizione blocco per blocco
ha trovato **quattro** cause indipendenti, due delle quali si annullavano.

### 1 · Il `.form-check` porta 10 sotto di sé, e il modello li dava solo *fra* i fratelli

Nel kit `.form-check` in contesto **blocco** è alto `etichetta + 4 + 6`: 4 è il
`margin-bottom: 0.25rem` di `.control-label` (`core.css:4820`), 6 è la **discesa della
riga inline** — l'etichetta è `inline-block` dentro un blocco, quindi il line box aggiunge
il descender. In Figma il componente è alto quanto la sola etichetta e i 10 stavano nel
**`gap`** del contenitore.

> **Un `gap` riproduce lo spazio *fra* i fratelli, mai quello *dopo l'ultimo*.** Con due
> `.form-check` per fieldset il passo era giusto e mancava sempre la coda: **−10 per
> fieldset**, cioè −30 per pillola, a tutte e quattro le bande. Un difetto che si ripete
> identico N volte non è N difetti: è un modello che perde un termine.

Corretto sul contenitore — `paddingBottom += gap` sui 12 `form-group` in contesto blocco —
perché la costante **non è una proprietà del componente**: in contesto `inline` il kit dà
28 (`.form-inline` azzera il margine dell'etichetta) e a xs, dove `.form-inline` non si
applica affatto, dà di nuovo 38. Tre valori per lo stesso componente in tre contesti: un
`paddingBottom` fisso nel main sarebbe stato sbagliato due volte su tre.
📐 **Atto aperto**: asse `inline` su `toggle/single/checkbox-radio` (oggi 16 varianti,
56 istanze su 2 pagine) — richiede di rendere VERTICALE la radice, che è orizzontale.

### 2 · `.form-relative.form-inline` aveva un padding-bottom inventato

16px sotto ogni blocco `<p> + form-group`, che il kit non ha (i quattro blocchi sono
contigui: 1444→1560→1676→1792). **−16 × 4 = −64** sulla pillola 2 da sm in su.

### 3 · A xs il titolo perdeva il suo `margin-top`

`.area-heading { margin-top: 24px !important }` (`core.css:346`), azzerato da `mt-sm-0`
da sm. Il margine esce da `.box-editable-area` — che non ha né padding né bordo — quindi
in Figma è un `paddingTop` del portatore: **−24 per pillola, solo a xs**.

### 4 · La coda del `btn-container`

`margin-bottom: 8` del `.btn-container` a xs, senza portatore in auto-layout: 8 di
`paddingBottom` sulla colonna. **−8**.

> **Due difetti che si annullano sono più difficili da vedere di uno grosso.** La pillola
> 2 a xs era **esatta** (892/892) e conteneva due errori: −24 del titolo e +24 del
> fieldset (4 blocchi × +6). Il delta di quel blocco non conteneva nessuna informazione;
> l'ha trovata solo la scomposizione dei figli.

## Il quinto, trovato dal passo 5: un `letter-spacing` col segno invertito

Le prime due regioni per somma di differenza (≈10.000 ciascuna, picco 194 su 255) erano i
due `h2`: **stessa scatola, glifi diversi**. Il kit dà `h2 { letter-spacing: 0.16px }`
(`core.css:298`), Figma aveva **−0,16**. Il segno.

Censiti tutti i TEXT 24/36 delle pagine d'esempio: **188, di cui 20 senza stile di
testo — e tutti e 20 a −0,16**, su `form-01` e `form-privacy`. Lo stile giusto esisteva
già (`heading/medium`, Inter Bold 24/36 **+0,16**): applicato ai 20, **altezze invariate**,
e le due regioni sono scese da 9989 e 9888 a 2213 e 1385.

> **Il difetto di carrier e il difetto di valore erano lo stesso difetto.** Erano
> letterali *perché* nessuno aveva applicato lo stile, ed erano sbagliati *perché* il
> valore letterale era stato digitato a mano col segno invertito. Un censimento sui
> letterali li avrebbe trovati senza sapere che erano sbagliati; uno sui valori non li
> avrebbe trovati affatto, perché 0,16 di spaziatura non sposta nessuna scatola.

## Il token dell'abstract: due regole nel kit, due token

`content-abstract` a sm era **−8**. La causa non è nel nodo ma nella regola:

```css
@media (min-width: 768px) and (max-width: 991px) {
  #content-abstract:not(.concept-a, .concept-b, .concept-app) { padding: 40px 0 32px 0; }
}
```

Il `32` a sm vale **solo per l'abstract che NON è un concept**; per gli altri resta la
base `padding: 40px 0` (`core.css:8658`). La famiglia `abstract/registrazione-prelogin` è
usata **solo** da istanze `concept-app` (verificate tutte e 78), quindi legava il token
sbagliato. Creato `component/abstract/concept/padding-bottom` (**16 · 40 · 40 · 40**,
`13426:38`) e legato alle 4 varianti; `component/abstract/padding-bottom` (16/32/40/40)
resta giusto per l'abstract senza concept. **Due token perché il kit ha due regole.**

Raggio d'azione misurato dopo, non previsto: rilette le altezze di tutti i frame di
pagina, **si è mossa solo `form-privacy`** (e `brand` di −1, che è il filetto dei tab di
un altro atto). L'istanza a sm non aveva ricalcolato da sé — geometria stantia, sbloccata
col round-trip di sizing.

## Passo 5 — le otto regioni, classificate

Alle quattro bande ogni regione accesa ricade in una delle tre classi note:

- il marchio **«Posteitaliane»** (vettore remoto: regioni 1 e 4 a xs, 3 e 5 a lg);
- **antialiasing del testo** (paragrafi, etichette dei controlli, piede — picchi ≤38);
- lo scarto di **1px** della scatola di testo: l'inchiostro degli `h2` comincia a 1360 nel
  kit e 1361 in Figma, con lo stesso numero di righe. Stessa firma su tutti i titoli.

Verificate al pixel due regioni che *sembravano* spostate: il bottone «Salva e continua
dopo» (kit x108-307, Figma x110-304, stessa y) e il paragrafo lungo (kit x12-372 y2019-2082,
Figma x13-372 y2019-2082). Tipografia del bottone identica al kit (Inter Semi Bold 16/46,
spaziatura 0): i 5px di inchiostro in meno sono hinting, non geometria.

> **Uno scarto visto in un ritaglio va misurato prima di essere creduto.** Due delle otto
> regioni sembravano disallineate orizzontalmente e non lo erano.

## Il kit scorre in orizzontale a xs, e non per colpa di questa pagina

Lo scatto del kit a 414 è largo **420**. Sonda sul DOM: `document.scrollWidth = 420`, e
l'unico elemento che sborda è la `.row` dentro `.content-navbar-wrap` — **la testata**,
a `x = −6`, larga 426. È la composizione già nota (`wrap margin 0 −6` + `.row margin 0 −12`
dentro un `.col` con `padding 0 12`) e vale su **tutte e 50 le pagine**.

Non falsa il confronto — la finestra di scorrimento parte da `x = 0`, quindi le prime 414
colonne dello scatto sono le stesse di Figma, e `blocchi.py` confronta il comune — ma è un
difetto del kit da segnalare, non da riprodurre.

## Aperti, misurati, non chiusi qui

- 📐 **Asse `inline` su `toggle/single/checkbox-radio`** (sopra). Finché non c'è, i 10 di
  coda li porta il contenitore, e l'invariante da controllare è `paddingBottom extra == gap`.
- 📐 **`component/main-pills/heading` porta +0,19** dove il kit dà +0,16 per `h2`: 0,19 è
  la spaziatura di `h1`. Da verificare sulle pagine che lo usano (168 TEXT hanno uno stile,
  non tutti questo).
- 📐 **`glossario`**: la barra tab rende **75** invece di 74 e il margine sotto è 8 a tutte
  le bande dove il kit dà 8 a xs e **16 da sm**. È la sua schermata, non questa.
