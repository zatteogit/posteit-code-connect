# Concept B: il pattern dietro al soggetto, e due sfondi sbagliati (29/08)

> Rilievo dell'utente: *«nei concept b, in parecchie manca il pattern dietro al soggetto
> principale. Ricordo che può esserci sia un pattern separato che no, che un'animazione»*

Chiuso. **200 altezze identiche alla cifra** (555 590,4052) — un decoratore assoluto dentro un
frame `layoutMode: NONE` non può muovere una scatola, ed è esattamente la ragione per cui la
mancanza era sopravvissuta a ogni cancello numerico.

## Le tre cose sono distinte

| | che cos'è | dove |
|---|---|---|
| `bg-color-custom-0N` | il **fondo** della sezione: SVG 4096×470, gradiente verticale a due stop | `#content-abstract` |
| `.picture-pattern pattern-0N` | il **pattern dietro al soggetto** — il rilievo | dentro `.picture-wrap` |
| `.animation-objgroup animation-0N-objgroup` | le **bolle** (l'animazione) | fratello di `.picture-wrap` |

## Censimento, dal DOM e non dal markup

| pagina | fondo | pattern | animazione |
|---|---|---|---|
| `b01` | `custom-01` | `pattern-02` → **`bg-pattern-abstract-dark-02`** | `animation-01` |
| `b02` | `custom-01` | `pattern-02` → **`-dark-02`** | `animation-02` |
| `b03` | `custom-04` | `pattern-03` | `animation-01` |
| `b04` | `custom-02` | `pattern-02` → `bg-pattern-abstract-02` | `animation-01` |
| `b05` | `custom-05` | **commentato via** | **commentato via** |
| `menu` | = `b01` | `pattern-02` → `-dark-02` | `animation-01` |

> ⚠ **Il grep sul markup dice che b05 ha tutt'e due; il DOM dice di no, e ha ragione il DOM:
> i due blocchi sono dentro un commento HTML.** È la quarta volta che la regola dell'ancora
> vale sui commenti come sul CSS morto (dopo `home`, `scheda-default`, `a06`) — e stavolta il
> commento mi ha fatto scrivere una nota che contraddiceva una misura giusta di due settimane
> prima.

> **`-dark-` non dipende dalla pagina, dipende dal FONDO**: la regola è
> `#content-abstract.concept-b.mode-dark .picture-pattern.pattern-02` (`core.css:8797`), quindi
> la stessa classe rende due file diversi. Chi mappa classe → asset senza guardare `mode-dark`
> sbaglia su tre pagine su quattro.

## La geometria, da `core.css:8771-8810` + le due bande

Il blocco contenitore **non è `.picture-wrap`** (che a sm+ è alto 0) ma la **colonna
`.abstract-wrap`**, cioè in Figma la scatola che `animation-objgroup` già occupa
(`col-picture` allargata di 12 per lato).

| | box | `background-size` | ancoraggio | reso in Figma |
|---|---|---|---|---|
| xs (`:12984`) | **880×270** | `auto 270px` → inchiostro **540×270** | `bottom center` | `FIT`, vincolo `CENTER/MAX` |
| sm (`:13779`) | **940×405** | `auto 470px` | `bottom left` (i 65px in cima sono tagliati) | **`CROP`** `[[1,0,0],[0,405/470,65/470]]`, `MIN/MAX` |
| md · lg | **940×470** | `auto 470px` | `bottom left` | `FILL`, `MIN/MAX` |

`bottom: -40px` a tutte le bande, `left: 0` da sm. Tutti e sei gli asset sono **940×470
nativi**, quindi `FIT`/`FILL` danno lo stesso risultato con l'@2x — la densità non entra nel
conto.

> **A sm `FILL` non basta: centra dove il kit ancora in basso.** La differenza è 32,5px di
> pattern, e si esprime solo con `CROP` più una trasformazione — la stessa scelta che il
> precedente dell'hero (`hero-slide`, `bg-pattern-abstract-04`) non aveva fatto.

## Come è modellato

Un RECTANGLE `picture-pattern` come **primo figlio** di `col-picture` (= dipinge sotto a
tutto, che è il `z-index: -1` del kit) nelle **cinque varianti `concept=b`** di `hero/intro`,
**spento di default** — esattamente la forma che `animation-objgroup` usa già lì: *main per il
meccanismo, istanza per la scelta*. Le pagine lo accendono e scelgono l'asset; `b05` lo lascia
spento e non si muove di un pixel.

Gli asset erano **già tutti e tre nella page `Asset`** (sezione «Pattern decorativi»): la
cascata si è chiusa al secondo gradino, senza caricare niente.

## E il gate ha trovato due sfondi sbagliati

Verificando il pattern su `b03` il fondo era **grigio-azzurro** dove il kit è ciano: `b03` e
`b04` portavano tutt'e due lo stile **`bg-05`**, che è quello di `b05`. E `b01`/`b02` avevano
il gradiente **letterale** invece dello stile `bg-01` (valori giusti, carrier sbagliato).

| | prima | dopo | kit (pixel campionati) |
|---|---|---|---|
| b01, b02 | letterale | **`bg-01`** | 67,126,123 → 22,121,187 |
| b03 | `bg-05` | **`bg-04`** | 87,191,236 → 116,211,243 |
| b04 | `bg-05` | **`bg-02`** | 239,188,47 → 239,214,1 |

Dopo: campioni identici a ≤1 livello, e `b03` a lg passa da **31,33 % a 7,55 %** di blocchi
accesi.

> **Tre pagine su cinque con lo stesso stile sbagliato è una firma, non tre casi**: `bg-05` è
> il default di chi ha duplicato una banda da `b05` senza cambiare il fondo. E i due letterali
> di `b01`/`b02` sono l'altra metà della stessa storia — un valore giusto messo a mano invece
> che preso dallo stile, quindi invisibile a ogni censimento sui valori.
