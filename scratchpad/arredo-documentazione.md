# L'arredo delle page di libreria — censimento e decisioni aperte (27/08)

Corsia della documentazione: tutto ciò che sta **fuori** dai componenti sulle page di
libreria (cartigli, titoli di page, didascalie di catalogo). Non tocca la resa dei
componenti, quindi il cancello delle 200 altezze **non può muoversi** — ed è questo che
rende ogni scrittura qui verificabile con una prova forte.

## Fatto (27/08)

**122 TEXT dei cartigli portati a stile**, su 61 cartigli in quattro page:

| page | cartigli | pill → `.doc/tag-bold` | titolo → `.doc/block-title` |
|---|---:|---:|---:|
| Card | 23 | 23 | 23 |
| Containment | 26 | 26 | 26 |
| Action | 10 | 10 | 10 |
| Section | 2 | 2 | 2 |

Creati per l'occasione: `.Documentation::typography/size/15` (15 è **fuori** dalla scala
doc 9·10·11·12·13·14·18), `.Documentation::text/block-title` = `#1a1c1e`, e lo stile
`.doc/block-title` (Inter Semi Bold 15 / AUTO / ls 0). La pill combaciava già alla cifra
con `.doc/tag-bold` (Inter Bold 11 / AUTO / ls 0): nessuno stile nuovo.

**Cancello**: le quattro parti del dump identiche **riga per riga** al baseline in repo —
non solo la somma, ma l'FNV di ogni parte (`ccec9be` · `a7a84647` · `1fca469c` ·
`bbd1dd61`), totale **555 630,4052**. `ok: true`, zero stantie, zero sbordi.

> **Il tetto di profondità di una camminata è un filtro che non si dichiara — terza volta.**
> Il primo tentativo cercava `testata` con `d <= 3` e ha risposto `testateTrovate: 0` su
> tutte e quattro le page: non un errore, un **no-op** che si legge come «non c'è niente da
> fare». Le testate stanno a profondità **5** (page > SECTION > container > `blocco` >
> `Frame 1` > `testata`) e **6** su un cartiglio di Section. Si cammina senza tetto e ci si
> ferma sul **tipo** (`INSTANCE`), che è il confine vero.

## Unificato (27/08, direttiva «uniformiamo come possibile»)

Le quattro generazioni di arredo convergono sulla più curata — **Foundations** — e ciò
che restava di divergente è stato tokenizzato. **Nove page su dieci sono a zero**: nessun
TEXT sciolto senza stile, nessun colore letterale.

| page | testi | senza stile | senza colore |
|---|---:|---:|---:|
| Action · Card · Containment · Data display · Feedback · Input · Navigation · Section · Layout · Asset | 514 | **0** | **0** |
| Foundations | 1739 | 53 | 48 |

I 53 di Foundations sono **dichiarati**: 47 sono la UI *simulata* dentro le schede Motion
(bottoni, drawer, card, popover — imitano il prodotto, quindi non devono indossare gli
stili della documentazione), 4 sono i campioni dei tagli di Inter (dove il carattere *è* il
dato) e 1 è il campione «Aa» di un colore, che porta la dichiarazione nel proprio nome.

**Cancello**: le quattro parti del dump identiche **riga per riga** al baseline dopo ognuno
degli otto passi — FNV `ccec9be` · `a7a84647` · `1fca469c` · `bbd1dd61`, totale
**555 630,4052**.

### 1. La scala dei quasi-neri: sei valori → tre

`ink/strong` **#1a1c1e** · `ink/muted` **#595959** · `ink/faint` **#6e6e6e**, e i dieci
ruoli di testo ci aliasano sopra.

| ruolo | era | ora | nodi |
|---|---|---|---:|
| `text/default` `text/faint` `text/muted` `text/on-swatch` | **#000000** | ink/strong · ink/faint · ink/muted | 74 |
| `text/strong` | #1f1f1f | ink/strong | 154 |
| `text/heading` | #333333 | ink/strong | 109 |
| `text/row-label` | #595959 | ink/muted | 534 |
| `text/caption` `text/eyebrow` | #6e6e6e | ink/faint | 368 |
| `text/block-title` | #1a1c1e | ink/strong | 61 |

Il nero puro non era una scelta: è il default di Figma, e `#000` compare **una volta** in
tutto `core.css` come fondo di un segnaposto. `#1f1f1f` e `#333333` erano a un gradino da
`#1a1c1e` e indistinguibili. `#737373` — il grigio della generazione più recente — **non è
stato adottato**: su `#f2f8ff` rende **4,39**, sotto il 4,5 che SC 1.4.3 chiede a 16px.

### 2. Le tre intestazioni di page, e l'arredo che indossava stili DI PRODOTTO

Creati `.doc/page-status` (Bold 12/18), `.doc/page-title` (Bold 28/42), `.doc/body`
(Regular 16/24) — **99 nodi**. Le metriche sono quelle di Foundations, che però le portava
con `body/extrasmall/bold`, `heading/large` e `body/medium/regular`: **stili di prodotto su
materiale di documentazione**, quindi una correzione alla rampa del kit muoveva la
documentazione e viceversa.

- titolo di page: era **28 · 32 · 40** su Foundations/Action · Containment · Asset → **28**
- sottotitolo di sezione: era **16 · 15** su Action · Asset → **16**
- il `desc` del cartiglio è lo **stesso ruolo** del sottotitolo di page — una riga
  descrittiva sotto un titolo — e ora è lo stesso stile: era `#000000/AUTO` su Card e
  Containment e `#737373/24` su Action.

### 3. Il tier è un vocabolario, e ha due presentazioni

Create `tier/<public|internal|example>/{surface,border,pill,label}`; i due token che
esistevano (`tier/surface`, `tier/border-color`) sono diventati **`tier/lane/*`**, perché
dicevano «tier» senza dire *quale presentazione*:

| presentazione | dove | forma |
|---|---|---|
| **cartiglio** | Card, Containment, Action, Section (74 blocchi) | il colore codifica il livello, r20, pad 0/32 |
| **corsia** | Data display, Feedback (5 frame) | neutra: il livello lo dice l'etichetta; già interamente legata |

**74 cartigli, tre firme, zero letterali.** Le tre divergenze si sono chiuse *per
costruzione*, legando i token del livello: il fondo pubblico bianco di Action e Section
(9 blocchi) è tornato `#f2f8ff`, il blocco interno di Containment col filo pubblico ha
preso il proprio, e i due cartigli di Section col padding a zero sono andati a 0/32.

### 4. I 13 blocchi della generazione vecchia di Section, ricostruiti

Avevano il titolo come TEXT nudo Semi Bold 24 `#000000` e nessun cartiglio. Ricostruiti
con la ricetta letta da un cartiglio esistente (`testata` pad 16/24 gap 12 → `pill` pad
5/12 r999 + titolo; `filo` h1 STRETCH; `corpo` pad 24).

L'etichetta non è stata indovinata: **l'invariante «l'etichetta della pill è derivabile dal
nome del set» regge su tutti e 61 i cartigli preesistenti** (`.atom/*` → ATOM,
`.building-blocks/*` → BUILDING BLOCK, senza punto → COMPONENTE). Applicandola, due dei 13
sono risultati **mal etichettati**: `.atom/content-pattern` e `.atom/content-multiwrap-pattern`
si dichiaravano COMPONENTE nel nome del blocco e sono ATOM.

### 5. La page Asset

Creati `.doc/section-title` (Bold 24/36, la metrica che Foundations, Layout e Feedback già
usano) e `.doc/card-caption` (Regular 12/18) col gemello forte. **219 nodi**.

- didascalia di scheda: era **12 per 122 schede e 14 per 34** → 12
- titolo di sezione: era **28**, cioè la stessa taglia del titolo di page — la gerarchia
  non c'era → **28 (page) > 24 (sezione)**
- `.doc/card-caption` **non è** `.doc/caption` (Regular 10): quella è la didascalia di un
  *campione* nelle tavole di Foundations, una parola; questa sono due righe con un nome di
  file. Due ruoli, due taglie, e la distinzione è scritta nella descrizione perché il primo
  che le vede vicine è tentato di fonderle.

### 6. La coda di Foundations, e i quattro accenti

332 colori legati in tre passate. E le **13 tinte d'accento** ad hoc sono diventate
**quattro ruoli**: `accent/info` #0f52e0 (erano sette blu), `accent/warning` #994000 (erano
tre ambre), `accent/success` #2e7d45, `accent/notice` #bd268b.

> **Non una: quattro.** Nelle tavole l'hue *porta informazione* — verde BODY contro blu
> HEADING, magenta GAP contro blu MARGIN/PADDING: collassare tutto su un accento avrebbe
> cancellato la tassonomia che quelle tavole esistono per mostrare. Si collassano i sette
> blu che dicono la stessa cosa, non i quattro ruoli che dicono cose diverse.

Trovato di passaggio: un timbro di page diceva **«LIBRERIA UI - POSTE.IT»** dove gli altri
19 dicono «UI LIBRARY - POSTE.IT». Allineato.

### Che cosa resta aperto (e perché non è arredo)

- Le schede Motion vestono ancora `heading/small` (stile **di prodotto**) sul titolo e
  `.doc/motion-meta` sulla riga di meta: il colore ora è legato, lo stile del titolo no.
- La UI simulata dentro le schede Motion usa dieci grigi diversi (#1c1c1c, #333333,
  #3e3e3e, #404040, #4d4d4d, #5e5e5e, #666666, #111827, #6b7280 …). È materiale che
  **imita il prodotto**: unificarlo vorrebbe dire decidere se la simulazione debba usare i
  colori del kit o restare una scala di grigi neutra.
- La presentazione **a corsia** e quella **a cartiglio** restano due: unificarle è una
  scelta di layout, non di colore, e ora costa una riga perché il vocabolario è comune.
