# Schermata `assistenza-home` — ciclo per schermata (aperta 13/08)

Scelta con `python3 tools/gate/classifica.py --form`: prima aperta dopo la chiusura di
`cerca-mappa`. **Σ|Δ| 316,28** — `−151,28 / −61 / −44 / −60`.

⚠ Sezione **Assistenza**: il frame `lg` è a **1200**, non 1334. Confronto visivo contro
`scratchpad/kit-render/assistenza-home-1200.png`.

Frame: xs `12704:75321` · sm `12704:75412` · md `12704:75503` · lg `12602:25249`.

## Passo 1 — testata e piede combaciano, il difetto è tutto in `main`

| | testata | `main` kit/Figma | piede | **Δ** |
|---|---|---|---|---|
| xs 414 | 96 = 96 | 3981,28 / 3830 | 541 = 541 | **−151,28** |
| sm 768 | 108 = 108 | 4019 / 3958 | 443 = 443 | **−61** |
| md 1024 | 108 = 108 | 3395 / 3351 | 597 = 597 | **−44** |
| lg 1200 | 108 = 108 | 3219 / 3159 | 597 = 597 | **−60** |

Terza schermata di fila con questa firma (dopo `banner` e `cerca-mappa`): testata e piede
al pixel, tutto il delta dentro `main`.

## I sei blocchi, e dove sta il difetto

Kit `.content` + il suo `margin-bottom`, contro l'altezza Figma (che il `paddingBottom`
include già).

| blocco | xs | sm | md | lg |
|---|---|---|---|---|
| 1 · `display-pop concept` | **−16** | **−16** | −8 | −8 |
| 2 · `content-multiwrap` | −16 † | −10 | −10 | −16 |
| 3 · `content` | −12,19 | −8 | −1 | −7 |
| 4 · `content-main` | **−82** | +16 | +18 | +12 |
| 5 · `content-multiwrap` | **−52,09** | **−46** | **−38** | **−38** |
| 6 · `display-pop` | +10 | +2 | −6 | −4 |

† a xs il kit rende il blocco 2 a **0×0** e in Figma è `visible: false`: coerente, ma è un
elemento che *esiste e non si vede*, quindi la guardia «stesso numero di blocchi a tutte le
bande» va letta con attenzione — sono 6 nel markup, 5 renderizzati a xs.

**Il difetto più regolare è il blocco 5** (`content content-multiwrap`): −52 · −46 · −38 ·
−38, presente a tutte e quattro le bande. Il **blocco 4** è il più grosso a xs (−82) ma
cambia segno da sm (+16 · +18 · +12), quindi sono due cause diverse, non una.

Il blocco 1 sbaglia di **−16 a xs·sm e −8 a md·lg**: una firma da padding, non da contenuto.
Il kit gli dà `p24/0/16/0` a xs e `p40/0/40/0` da sm.

## Prossimo passo

Scomporre il blocco 5 (il difetto regolare) e il blocco 4 a xs (il più grosso), in
quest'ordine: il primo vale 174 sommato sulle quattro bande, il secondo 82 su una sola.
