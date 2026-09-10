# `.grid-column`: le recipe rifatte sulle rampe misurate (09/09)

Passo 1 di `RESIDUI.md` §65. Il set `.grid-column` (`17982:61`, page Layout) era vivo e **non
usabile**: recipe `FIXED` calibrate su lg, senza asse breakpoint e senza un legame ai token di
griglia. Rifatto sulle rampe che il kit rende davvero
(`tools/gate/infissi_colonna.py`, 51 pagine assemblate, 3299 celle).

## La ricetta, che e' anche l'ordine delle scritture

```js
v.setBoundVariable('minWidth', null);
v.setBoundVariable('maxWidth', null);
v.setBoundVariable('paddingLeft', null);
v.setBoundVariable('paddingRight', null);
v.paddingLeft = 0; v.paddingRight = 0;
v.layoutSizingHorizontal = 'FIXED';
v.resize(wLg, v.height);
v.layoutSizingVertical = 'HUG';        // ⚠ resize congela il modo: HUG va DOPO
v.setBoundVariable('maxWidth', ricetta);
if (soglia) v.setBoundVariable('minWidth', soglia);
```

⚠ Sciogliere i legami **prima** di ridimensionare: un `maxWidth` legato clampa la `resize` al
valore risolto nel modo di default della collection (xs), e la tela esce a un numero che nessuno
ha scritto.

## La mappatura eseguita

| legacy | rampa | maxWidth | minWidth |
|---|---|---|---|
| `full` (gia' fatta) | `xs-12` | — | — |
| `half` | `xs-12-sm-4` | `recipe/xs-12-sm-4` ⟵ **creato** (`VariableID:21767:38`) | `wrap/min-width/sm-4` |
| `third` | `xs-12-sm-6` | `recipe/xs-12-sm-6` | `wrap/min-width/sm-6` |
| `quarter` | `xs-12-sm-6-md-4` | `recipe/xs-12-sm-6-md-4` | `wrap/min-width/sm-6-md-4` |
| `wide` | `xs-12-sm-7` | `recipe/xs-12-sm-7` ⟵ **creato** (`VariableID:21767:39`) | nessuna |
| `narrow` | `xs-12-sm-8` | `content/col-sm-8` | nessuna |
| `centered` | `xs-12-md-10` | `content/col-md-10` | nessuna |
| `full-desktop` | `xs-6` | `content/col-6` | `content/col-6` |

Le rampe a un solo scatto (7/12, 8/12, 10/12) **non hanno una soglia**: quella frazione non
lascia spazio a una seconda cella sulla stessa linea, quindi e' una per linea a ogni banda e il
`minWidth` non decide niente. Su `xs-6` min e max coincidono: due per linea sempre.

Set da **2448 a 903** di larghezza, 1520 di altezza; tela ricollocata; descrizione riscritta in
forma stabile (3681 caratteri, **0 entita'**).

## Le due vetrine di verifica (page Layout, frame `Composizione`)

- `21607:131373` **«Griglia: colonna piena verificata»** — `xs-12` a sei larghezze: **6 OK**.
- `21771:66` **«Griglia: ricetta responsiva verificata»** — `xs-12-sm-4`, tre celle:

| contenuto | reso | atteso | |
|---:|---|---|---|
| 336 | 360 ×3, una per linea | 336 | ✗ |
| 351 | 360 ×3, una per linea | 351 | ✗ |
| 390 | 390, una per linea | 390 | ✓ |
| 720 | 224 ×3, una linea | 224 | ✓ |
| 940 | 297 ×3, una linea | 297,33 | ✓ |
| 1140 | 364 ×3, una linea | 364 | ✓ |

I due DIVERGE sono l'**intervallo vuoto** (v. `CLAUDE.md`, sezione del 09/09): a xs la riga e'
fluida 336..743 e la soglia e' una costante — servirebbe `> 371,5` per impilare al tetto e
`≤ 336` per non sbordare al pavimento. Censite, **tutte e dieci** le soglie del file risolvono a
**360** a xs (`content/col-6`); `tech/container/inner-min-width` a xs vale 336 e
`content/col-4` 232. Latente in produzione: le bande xs del ciclo hanno 390 di contenuto.

## Cancello

204 frame, `ok: true` su tutte e quattro le parti, zero stantie e zero sbordi, impronte
`1451243761 · 3716707128 · 1553767267 · 3976820568` — **identiche riga per riga** al baseline in
repo (`scratchpad/ciclo-schermate/grezzo/parti/`), somma 678 931,6942.

## Coda: gli scope della famiglia

Censiti i 57 token `tech/grid/*`: la famiglia `recipe/*` + `wrap/*` usa **`WIDTH_HEIGHT`**, e
cinque erano rimasti su `ALL_SCOPES` (`recipe/xs-12-md-4`, `recipe/xs-12-md-8`,
`wrap/min-width/{md-8, md-4, sm-4}`). Portati a `WIDTH_HEIGHT`: **19 su 19**, residuo zero.
Uno scope non rende — nessun cancello da rieseguire.

⚠ Le due nomenclature delle soglie restano, con due duplicati esatti:
`wrap/xs-1-sm-2-md-3` ≡ `wrap/min-width/sm-6-md-4` e `wrap/xs-1-sm-2-md-4` ≡
`wrap/min-width/sm-6-md-3`. Da consolidare in un giro suo, non qui.
