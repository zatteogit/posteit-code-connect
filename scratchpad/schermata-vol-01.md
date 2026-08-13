# Schermata `vol-01` — aperta il 13/08, Σ301,63

Scelta **con la misura**: `python3 tools/gate/classifica.py --form` la mette prima fra le
schermate davvero aperte della fascia «con form» (le quattro sopra di lei sono a Σ0, e
`glossario`·`documentale`·`login`·`cerca` sono chiuse con residuo dichiarato).

Delta di partenza: **−92,91 / −92,91 / −57,91 / −57,91** (xs · sm · md · lg).

> La firma è già un'informazione: il deficit è **identico dentro le due coppie di bande** e
> cambia di **35** fra loro. Non è rumore distribuito, sono poche cause con una soglia a md.

## Testata e piede combaciano: tutto il difetto sta in `main`

| | xs | sm | md | lg |
|---|---|---|---|---|
| header + footer, kit | 316,996 | 240,996 | 240,996 | 240,996 |
| header + footer, Figma | 317 | 241 | 241 | 241 |
| **`main`, kit** | **1978,91** | **1430,91** | **1472,91** | **1472,91** |
| **`main`, Figma** | **1886** | **1338** | **1415** | **1415** |
| Δ `main` | −92,91 | −92,91 | −57,91 | −57,91 |

Il Δ di `main` **è** il Δ di pagina: non c'è niente da cercare fuori.

## I tre blocchi, misurati (`tools/gate/sonda_dom.mjs`, `scratchpad/vol-01-kit.json`)

| blocco | banda | kit | Figma | Δ |
|---|---|---|---|---|
| `content-abstract` | xs | 236 | 252 | **+16** |
| | sm | 216 | 148 | **−68** |
| | md · lg | 274 | 241 | **−33** |
| `content-stepper` (+ margine) | tutte | 112 · 120 · 128 · 128 | 112 · 120 · 128 · 128 | **0** |
| `content-main` | xs | 1630,91 | 1522 | **−108,91** |
| | sm · md · lg | 1094,91 · 1070,91 | 1070 · 1046 | **−24,91** |

Somme: `+16 − 108,91 = −92,91` · `−68 − 24,91 = −92,91` · `−33 − 24,91 = −57,91`. Tornano
tutte e quattro.

**Lo stepper è esatto a tutte e quattro le bande**, margine compreso — ed è il secondo
stepper, costruito il 01/08 (atto 23). Una conferma indipendente che quel lavoro regge.

## `content-abstract` — il padding non è responsive e nel kit lo è

Il kit dà **`24/0/16/0` a xs** e **`40/0/40/0` da sm**; Figma ha **`24/0/24/0` a tutte e
quattro le bande**. Scorporando il padding dal contenuto:

| | padding kit | padding Figma | Δ padding | contenuto kit | contenuto Figma | Δ contenuto |
|---|---|---|---|---|---|---|
| xs | 24+16 = 40 | 48 | **+8** | 196 | 204 | **+8** |
| sm | 40+40 = 80 | 48 | **−32** | 136 | 100 | **−36** |
| md · lg | 80 | 48 | **−32** | 194 | 193 | **−1** |

Due difetti indipendenti, quindi, e vanno corretti separatamente: il **padding**, che sbaglia
a tutte e quattro le bande nello stesso modo, e il **contenuto**, che sbaglia solo a xs (+8) e
a sm (−36) — a md e lg è a −1.

⚠ La classe è `content-cart concept-app display-pop`, cioè un **`concept-*`**: va letta
insieme alla voce aperta durante `form-privacy` — `component/abstract/concept/padding-bottom`,
dove la regola che porta 32 a sm è `:not(concept-*)`. Prima di creare un token nuovo, cercare
quello che esiste già.

## `content-main` — −24,91 costante, più −84 a xs

Il **−24,91 comune alle quattro bande** è una causa sola; il **−84 in più a xs** è un'altra.
Non ancora scomposto.

> La frazione **`,91`** compare nel kit a tutte e quattro le bande e in Figma **mai**: è
> quasi certamente una metrica di testo (interlinea frazionaria), non una spaziatura. Da
> verificare prima di attribuirla, ma dice già dove non guardare.

`vol-01` usa `advantage-detail-spec`, chiusa il 13/08 nello stesso giro: quella correzione è
già dentro questi numeri.
