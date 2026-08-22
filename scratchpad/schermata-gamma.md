# `gamma` — diario del giro

Aperta il 22/08 come mozzo del grappolo «da fare» (Σ 2373, +1088 · +737 · +271 · +277).
Dopo il primo giro: **Σ 1006** (+474 · +422 · +50 · +60).

## 1. La scomposizione, che chiude a tutte e quattro le bande

| banda | blocco | kit | Figma (dopo) | Δ |
|---|---|---|---|---|
| xs | `hero/intro` | 562 | 510 | −52 |
| | `content-main` | 2555 | 2611 | +56 |
| | I vantaggi | 848 | 882 | +34 |
| | **Link utili** | 470 | 906 | **+436** |
| sm | hero | 262 | 262 | **0** |
| | `content-main` | 1849 | 2117 | +268 |
| | I vantaggi | 608 | 540 | −68 |
| | **Link utili** | 334 | 556 | **+222** |
| md | hero | 345 | 345 | **0** |
| | `content-main` | 1805 | 1805 | **0** |
| | I vantaggi | 616 | 500 | −116 |
| | **Link utili** | 342 | 508 | **+166** |
| lg | hero | 373 | 373 | **0** |
| | `content-main` | 1777 | 1821 | +44 |
| | I vantaggi | 644 | 484 | −160 |
| | **Link utili** | 316 | 492 | **+176** |

## 2. `content-main`: un difetto dominante e tre valori mancanti

Il kit: `#main` → riga con l'`h2` «Scegli il tuo pacco», poi una `row row-space row-group`
con **sette** celle `col-sm-12` — cinque include di card, un `.collapse` e il `.show-more`.

> **La sesta card sta dentro un `.collapse` CHIUSO.** `#collapse-prodotti-01.row.collapse`
> è `display: none` e rende **0×0**: la cella che lo contiene rende **1**, il `min-height`
> della `.col-*` di Bootstrap. In Figma era una `Card/detailed/bg` intera — **+646 · +387 ·
> +301 · +297**, cioè quasi tutto il delta del blocco. È la classe già censita il 20/08:
> *ciò che nasce spento non lo vede nessun cancello*, qui vista dal lato opposto — ciò che
> nel kit è spento e in Figma è acceso.

Rimessi anche tre valori che la catena non portava:

| | kit | Figma prima |
|---|---|---|
| margini di `.content-heading` | 24/0/8/0 | nessuno |
| `margin-top` di `.row-space` | 16 · 16 · 24 · 24 (`component/main/row-space/margin-top`) | padding letterale 8 |
| `margin-bottom` dei `.panel-cards-*` | **16 · 24 · 24 · 24** | gap 16 sulla riga |
| `.show-more` | 24 di `.btn-link` + 8 di `margin-bottom` = 32 | 24 |

> **La rampa del margine delle card non è quella generica.** `component/main/section/margin-bottom`
> è 16/24/32/32; qui il pannello misura `margin-bottom: 24` a **sm, md e lg** — è
> `component/card/row-group/margin-bottom` (16/24/24/24), che esisteva già.

> **E il portatore è la cella, non un gap della riga.** Un `itemSpacing` uniforme metterebbe
> il margine anche dopo la cella del `.collapse`, che non ha pannello e quindi non ne ha
> nessuno: nel kit lo stacco fra la cella del collapse e `show-more` è **0**. Col padding
> sulla cella il conto torna da sé.

> **A xs quei margini ESCONO dalla cella e a sm+ ci restano dentro** — la regola del
> prefisso, di nuovo: le celle sono `col-sm-12`, quindi galleggiano solo da 768. A xs il kit
> misura la cella 384 con 16 di stacco dopo; a lg la misura 322 con stacco 0, e 322 = 298 +
> 24. **Il contributo è lo stesso, il portatore no.**

## 3. Che cosa resta, misurato

### Le cinque card (`content-main`)

In Figma le prime tre sono tre istanze **identiche** di `.building-blocks/card/details-content`
e le ultime tre di `Card/detailed/bg`; nel kit sono **cinque include diversi**.

| # | include | kit xs | kit sm | kit md | kit lg | Figma (tutte le bande) |
|---|---|---|---|---|---|---|
| 1 | `cards-detailed-recommended-01` | 384 | 284 | 292 | 298 | 368 · 360 · 308 · 314 |
| 2 | `cards-detailed-01` | 316 | 254 | 260 | 266 | 368 · 360 · 308 · 314 |
| 3 | `cards-detailed-levelrange-01` | 358 | 294 | 258 | 266 | 368 · 360 · 308 · 314 |
| 4 | `cards-detailed-bg-03` | 637 | 368 | 324 | 312 | 647 · 388 · 302 · 302 |
| 5 | `cards-detailed-bg-01` | 647 | 388 | 394 | 352 | 647 · 388 · 302 · 302 |

(altezze del **pannello**, senza il margine)

> **Tre card che rendono lo stesso numero dove il kit ne dà tre diversi sono contenuto
> mancante, non una geometria sbagliata.** Il terzo include porta per giunta un widget che
> gli altri non hanno (`levelrange`), e si vede nella firma: a xs il kit dà 358 contro i 316
> del secondo.

### «Link utili» — non è la pillola del kit

Il kit: `col-md-10 col-md-push-1` → `.row-fix` → `.main-pills.main-pills-collection-link`
con `pills-light-usefull-link-01`: `h2` (36/36/36/42, mb 8), `ul` con `margin-top: 16` e
`margin: 0 -12`, **dieci `li`** — la prima alta **56** (due righe) a xs·sm·md e 32 a lg, le
altre 32 — su **una colonna a xs** e **due da sm**.

Pillola: **430 · 294 · 302 · 276** (+ margine 16/24/32/32, mangiato dal `.row-fix`);
wrap padding 16 a xs e 24 da sm.

In Figma c'è una `main-pills` generica con dentro un `box-editable-area` a gap 24, e due
difetti di scatola:

- la colonna è **`col-sm-10 col-sm-push-1`** dove il kit dà `col-md-10 col-md-push-1` —
  l'infisso decide da quale banda si applica, e sotto 992 la colonna del kit è **piena**
  (è la stessa diagnosi già annotata su `assistenza-home` per `gamma` e `scheda-default`);
- l'istanza `main-pills` è **1164 dentro una colonna da 946** a lg e **336 dentro 390** a
  xs: la larghezza non segue il contenitore.

### «I vantaggi»

−68 · −116 · −160 da sm in su e +34 a xs: da scomporre.

### `hero/intro` a xs

−52. Le altre tre bande sono esatte.
