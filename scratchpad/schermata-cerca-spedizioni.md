# Schermata `cerca-spedizioni` — apertura (16/08)

Scelta da `classifica.py --form` sulla base appena rigenerata (checksum **532.293,4715**,
nulla mosso dalla chiusura di `bacheca`). **Σ 2265,28**, delta
**−1203,64 / −356,55 / −364,55 / −340,55** (kit 6430,6406 · 4459,5469 · 4423,5469 · 4425,5469).

## Quattro blocchi, e l'aritmetica chiude a tutte e quattro le bande

Il kit ha **quattro** `main > .content` e Figma pure — la struttura è giusta. I margini del kit
sono il `paddingBottom` in Figma, quindi il confronto è (h + margine) contro (h con padding):

| blocco | kit xs · sm · md · lg | Figma xs · sm · md · lg | Δ |
|---|---|---|---|
| 1 ricerca (`display-pop`) | 202 · 238 · 248 · 268 | 202 · 238 · 248 · 268 | **0 · 0 · 0 · 0** |
| **2 tracking (`#content-main`)** | **3456 · 2532 · 2572 · 2548** | 2532 · 2216 · 2208 · 2208 | **−924 · −316 · −364 · −340** |
| 3 multiwrap (`bg-cyan`, `mb-6`) | 821,64 · 460,55 · 420,55 · 426,55 | 550 · 436 · 404 · 410 | −271,64 · −24,55 · −16,55 · −16,55 |
| 4 link utili | 1314 · 678 · 478 · 478 | 1306 · 662 · 494 · 494 | −8 · −16 · **+16** · **+16** |

Somma: −1203,64 · −356,55 · −364,55 · −340,55, cioè il delta di pagina. **Il blocco 1 è già a
delta 0 a tutte e quattro le bande**; il blocco 2 vale l'**80 %** del problema.

## Il blocco 2, scomposto fino alla singola pillola

Nel kit il blocco 2 è `col-xs-12.col-structure` con **due** `.row.row-space` (ognuna con
`margin-top` 16 a xs / 24 da sm):

```
xs  3440 = 16 + 2219 + 16 + 1189        lg  2516 = 24 + 1562 + 24 + 906
```

La seconda riga ha tre `col-sm-12` (588 · 185 · 368 a xs; 393 · 233 · 280 a lg). In Figma c'è
**un frame solo** con `paddingTop` 16/24, `gap` 16, un `p.fs-large` e otto `main-pills`.

Le otto pillole, kit contro Figma:

| pillola | kit xs · sm · md · lg | Figma xs · lg | Δ xs · lg |
|---|---|---|---|
| In Consegna | 407 · 270 · 270 · 270 | 246 · 238 | −161 · −32 |
| In Transito | 407 · 270 · 270 · 270 | 246 · 238 | −161 · −32 |
| Presa in carico | 406 · 270 · 270 · 270 | 246 · 238 | −160 · −32 |
| Consegnata | 411 · 270 · 270 · 270 | 246 · 238 | −165 · −32 |
| Restituita al mittente | 436 · 318 · 270 · 270 | 270 · 238 | −166 · −32 |
| richiesta informazioni | 588 · 385 · 385 · 361 | 498 · 364 | −90 · **+3** |
| Informazioni sulle spedizioni | 185 · 201 · 201 · 201 | 176 · 192 | −9 · −9 |
| Aiutaci a migliorare | 368 · 248 · 248 · 248 | 388 · 250 | **+20** · +2 |

> **La firma è netta: le prime cinque pillole sono corte di 32 esatti da sm in su.** Cinque
> pillole × 32 = 160, ed è quasi tutto il delta di lg (−340 meno le code delle altre tre e
> quella delle righe). *Un delta identico su cinque elementi consecutivi è un difetto solo,
> non cinque.*

> **A xs il regime cambia**: le stesse cinque pillole passano da 270 a **407-436**, cioè
> rifluiscono, e lo scarto sale a ~160 ciascuna. Prima di modellare va misurato **cosa** cresce
> dentro — non è detto che sia la stessa causa dei 32 di lg.

⚠ Da guardare per prime, perché cambiano il conto: la quinta pillola è **318 a sm e 270 da md**
(le altre quattro sono 270 ovunque), e la sesta scende a **361 a lg** da 385 — due riflussi
diversi dentro lo stesso gruppo. E `Aiutaci a migliorare` è l'unica **più alta** in Figma
(+20 a xs): un difetto di segno opposto in mezzo agli altri.

## La pillola, scomposta fino in fondo — e sono CINQUE difetti, non uno

Composizione della prima pillola («In Consegna»), kit contro Figma. Le due colonne di sinistra
sono misurate dal DOM, la terza è la differenza:

| pezzo | kit lg | Figma lg | Δ | causa |
|---|---|---|---|---|
| titolo (`col-sm-12.mb-3`) | 24 | 20 | −4 | il testo rende **16/24**; in Figma il TEXT è 20 |
| gap (`mb-3`) | 16 | 16 | 0 | ✓ |
| riga centrale | **144** | **112** | **−32** | vedi sotto |
| gap (`mb-3 mb-sm-1`) | **4** | 16 | **+12** | è `mb-sm-1` da sm, non `mb-3` |
| bottone (`col-sm-12`) | 32 | 24 | −8 | il `.btn` porta `margin-bottom: 8` |
| **contenuto** | **220** | **188** | **−32** | |

E la riga centrale:

| | kit | Figma | Δ |
|---|---|---|---|
| `col-sm-9` | 128 | 112 | −16 |
| — gap `progress` → `p` | **16** | 8 | −8 |
| — margine finale del `p` | **8** | 0 | −8 |
| `mb-3` della `col-sm-9` | **16** | 0 | −16 |
| `col-sm-3` (illustrazione) | **125** | 24 (segnaposto) | non guida a lg |

`(128 + 16) = 144` contro 112: **−32**, che chiude il conto della pillola.

> **A lg l'illustrazione non guida, a xs sì — ed è lì che il difetto esplode.** A lg la riga è
> `max(144, 125)` e i 125 dell'immagine sono coperti dalla colonna di testo; a xs le due colonne
> si impilano e la riga diventa `160 + 125 = 285` contro i 136 di Figma. Lo stesso segnaposto da
> 24×24 costa **0 a lg e 149 a xs**. *Un elemento che non guida a una banda non è un elemento
> che non conta: conta all'altra.*

Verifica del conto a xs: `24 + 16 + 285 + 16 + 32 = 373` (kit) contro `20 + 16 + 136 + 16 + 24 = 212`
(Figma) → **−161**, cioè esattamente lo scarto misurato sulla pillola. E il secondo gap a xs è
**16 in entrambi**, perché la classe è `mb-3 mb-sm-1`: sbagliato solo da sm.

## L'illustrazione: la pista in `SEGNALAZIONE-LIBRARY.md` era negativa

Il kit usa cinque `ico-cloud-tracking-*` (`in-consegna`, `in-transito`, `presa-in-carico`,
`consegnata`, `riconsegna`) da **193×125**. La segnalazione portava una pista da riverificare —
«`Badge-Reactive/Spedizioni` è pubblicata, probabile che uno sia adatto». **Verificata, e non lo
è**: il set esiste, si importa, e le sue 19 varianti sono badge di *servizio* quadrati **80×80**
(`ico-reactive-Spedisci`, `-Ricevi`, `-postel`…), nessuna delle quali è uno **stato**. Buco
confermato e documentato in `SEGNALAZIONE-LIBRARY.md` §7.

> Nel frattempo il segnaposto va portato alla **scatola giusta** (193×125): il buco è nel
> *glifo*, non nella geometria, e lasciarlo a 24×24 fa sbagliare l'altezza di otto pillole su
> quattro bande.

## Cosa manca ancora, prima di toccare


1. L'altezza kit del `p.fs-large` che apre il blocco (la sonda non l'ha agganciato: il
   selettore va scopato meglio). In Figma è **56 a xs e 28 a lg**.
2. Se le altre sette pillole hanno la **stessa** scomposizione: la sesta e l'ottava hanno
   scarti di segno e taglia diversi (+3 e +2 a lg, −90 e +20 a xs), quindi almeno una ha una
   causa in più o in meno.
3. Il blocco 3 e il blocco 4 non sono ancora scomposti: valgono insieme
   −279,64 / −40,55 / −0,55 / −0,55 e il blocco 4 **cambia segno** fra sm e md (−16 → +16),
   che è di solito la firma di un riflusso modellato alla banda sbagliata.
