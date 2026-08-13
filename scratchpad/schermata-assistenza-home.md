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

## Passo 2 — il blocco 5 scomposto, e il margine corretto

Il −52,09 / −46 / −38 / −38 del blocco 5 si divide in **tre** cause, e l'aritmetica torna:

| causa | xs | sm | md | lg |
|---|---|---|---|---|
| primo `content-wrap` (`sr-only`) **nascosto** in Figma, nel kit alto 32 | −31 | −31 | −31 | −31 |
| corpo del secondo `content-wrap` | −13,09 | −7 | −7 | −7 |
| **margine** del blocco | −8 | −8 | 0 | 0 |
| | −52,09 | −46 | −38 | −38 |

### Il margine era legato, ed era il legame sbagliato

I blocchi 4 e 5 **non seguono il ritmo `.content`**: portano le utility `mb-4 mb-sm-5`, cioè
**24 a xs e 32 da sm**. In Figma il `paddingBottom` era legato a
`component/main/section/margin-bottom` (16 · 24 · 32 · 32), che a md·lg dà lo stesso numero
*per coincidenza* e a xs·sm sbaglia di 8.

> **Un errore di RUOLO, non di valore**: il legame c'era, e nessun censimento sui letterali
> lo trova. È lo stesso genere del `surface/default` messo sul corpo del documento, e la
> firma è sempre la stessa — *sbaglia solo alle bande dove i due token divergono*.

Slegato e messo 24 · 32 · 32 · 32 su entrambi i blocchi: pagine **4483 · 4525 · 4056 ·
3864**, Σ|Δ| **316,28 → 284,28**.

## Prossimo passo — e una domanda aperta, non una diagnosi

Resta il **primo `content-wrap`**, che vale −31 a tutte e quattro le bande. In Figma è
`content-wrap content-bg bg-cyan sr-only` con `visible: false`; nel kit rende **1×32**, cioè
largo un pixel e alto 32, con `margin: -1` su tutti i lati — e la differenza fra il blocco
(512,09) e il secondo wrap (481,09) è esattamente **31**.

⚠ **Non renderlo visibile così com'è.** In Figma quell'istanza è larga quanto la banda e
alta 132 con fondo cyan: accenderla dipingerebbe una fascia che nel kit non si vede. E prima
di modellarlo va risolta una contraddizione: se `sr-only` lo rende `position: absolute`,
l'elemento **non dovrebbe occupare spazio nel flusso**, e allora i 31 verrebbero da
tutt'altro. La misura che discrimina è `position` e `height` calcolati su quel nodo — da
fare prima di scrivere qualunque cosa.

Poi restano: il corpo del secondo wrap (−13,09 / −7 ×3), il blocco 4 a xs (−82, che cambia
segno da sm), il blocco 1 (−16 / −16 / −8 / −8, firma da padding) e i minori.
