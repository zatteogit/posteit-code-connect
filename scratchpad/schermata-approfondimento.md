# Schermata `approfondimento` — passi 1-3, e la Σ che peggiora mentre la pagina migliora

Quinta schermata del ciclo, dopo `login`, `banner`, `form-02`, `form-01`.
Scelta con la misura: Σ|Δ| = 119, la più vicina fra quelle aperte.

## Passo 1-2 — il totale mentiva a due bande su quattro

Testata e piede **combaciano al pixel** alle quattro bande (96·108·108·108 e
541·443·597·597), quindi tutto il difetto sta in `main`. Tre blocchi
`main > .content`.

| banda | blocco 1 kit/Figma | blocco 2 kit/Figma | blocco 3 kit/Figma | pagina |
|---|---|---|---|---|
| xs | 154 / **206** `+52` | 1546 / **1502** `−44` | 98 / 100 `+2` | −6 |
| sm | 158 / **166** `+8` | 1268 / **1340** `+72` | 114 / 116 `+2` | +58 |
| md | 226,19 / 232 `+5,81` | 1220 / **1296** `+76` | 114 / 116 `+2` | +52 |
| lg | 245 / 244 `−1` | 1242 / **1270** `+28` | 114 / 116 `+2` | −3 |

> **A xs il totale di pagina era −6 e nascondeva +52 e −44.** A lg era −3 e nascondeva
> −1 e +28. È la seconda volta che succede in questo ciclo (la prima su `form-02` a lg):
> il confronto blocco per blocco costa una riga in più e non è facoltativo.

## Passo 3 — il blocco 1, chiuso

Un difetto solo spiegava il blocco 1 a **tre bande su quattro**.

**Il sottotitolo dell'abstract era 24/36 a tutte le bande; il kit lo dà 20/28 fino a md.**
`.abstract-subtitle` è `1.25rem/1.75rem` di base (`core.css:8834`); la regola
`.display-pop .abstract-subtitle` che porta a `1.5rem/2.25rem` vive **dentro
`@media (min-width: 1200px)`** (`core.css:14375`, `:14410`). Le pagine sono tutte
`display-pop`, e in Figma il frame pinna `Typography Variant = pop`: lo stile
`body/large/regular` risolveva quindi **24/36 ovunque**, mentre il kit lo fa solo a lg.

Corretto con lo stesso schema già usato per la lista dell'advantage — che nel CSS sta
nella regola immediatamente accanto:

- `component/abstract/subtitle/font-size` — `20 · 20 · 20 · →typography/body/size/large`
- `component/abstract/subtitle/line-height` — `28 · 28 · 28 · →typography/body/line-height/large`
- stile **`component/abstract/subtitle`**, copia di `body/large/regular` con quei due legami,
  applicato al `Subtitle` delle 4 varianti di `abstract/default-12col`.

> **Un legame può essere presente, semantico e corretto, e produrre lo stesso il numero
> sbagliato.** Qui il portatore giusto c'era già (`typography/body/size/large` → `variant/…`
> → `pop`): ad essere sbagliata era la **banda di applicazione**, che nel kit è una sola e in
> Figma erano quattro. Nessun censimento sui letterali lo trova; solo la misura per banda.

Altre due, misurate sullo stesso blocco:

- il **gap fra titolo e sottotitolo** era 16 dove il kit dà 8 (`h1 { margin-bottom: 8 }`);
- mancava il `margin-bottom: 8` **del sottotitolo**, che nel kit sta dentro il container:
  a xs il conto è `42 + 8 + 56 + 8 = 114`, e in Figma erano 106. Reso come `paddingBottom`
  del frame `title + subtitle`, che non dipinge.

**Esito del blocco 1: `0 · 0 · −2,19 · −1`.** I due residui sono il **breadcrumb**, che nel
kit misura 34,19 a md e 33 a lg contro i 24 di Figma — la metrica di line-box inline già
nominata su `form-02`, non un valore da riprodurre.

## La Σ è salita da 119 a 155, ed è il segno che ha funzionato

L'abstract è condiviso da **11 pagine**, tutte mosse dalla correzione. Contro il kit:
sei migliorate, tre peggiorate, una invariata; il totale delle undici scende da
**26.481 a 26.294**.

Fra le «peggiorate» c'è `approfondimento` stessa, da 119 a 155. Non è una regressione:
**il blocco 1 ora misura zero contro il kit**, e la Σ è salita perché il `+52` che
compensava il `−44` del blocco 2 non c'è più. Il numero di pagina era piccolo perché due
errori si annullavano.

> **Quando la Σ di pagina peggiora dopo una correzione verificata blocco per blocco, il
> sospettato non è la correzione: è la compensazione che è venuta a mancare.** L'unico modo
> di distinguere i due casi è avere il numero del blocco, non solo quello della pagina.

## Aperto — e i numeri sono pronti

| | kit | Figma | Δ |
|---|---|---|---|
| blocco 2 xs | 1546 | 1502 | **−44** |
| blocco 2 sm | 1268 | 1340 | **+72** |
| blocco 2 md | 1220 | 1296 | **+76** |
| blocco 2 lg | 1242 | 1270 | **+28** |
| blocco 3 (tutte e quattro) | 98 / 114 / 114 / 114 | 100 / 116 / 116 / 116 | **+2 costante** |

Il **+2 costante** su tutte e quattro le bande ha la firma di una causa sola — verosimilmente
il bordo `1+1` di `strokesIncludedInLayout`, come nel giro di riconciliazione. Da verificare
prima di correggere.

Restano poi i passi 4 e 5 (cancello visivo e lettura delle regioni).
