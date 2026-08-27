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

## Che cosa resta, e perché non l'ho eseguito

Il censimento dei TEXT **sciolti senza stile** (esclusi istanze, componenti e set) dice che
il grosso di ciò che resta non è una passata: è una **decisione di generazione**.

| page | TEXT | con stile | senza |
|---|---:|---:|---:|
| Foundations | 1739 | 1673 | 66 |
| Asset | 172 | 0 | **172** |
| .backup | 107 | 16 | 91 |
| Containment | 94 | 52 | 42 |
| Card | 69 | 46 | 23 |
| Action | 39 | 21 | 18 |
| Section | 19 | 4 | 15 |
| Navigation | 4 | 0 | 4 |
| Data display · Feedback · Input · Layout | 104 | 104 | **0** |

### 1. Il corpo del cartiglio ha due colori, e uno dei due non è stato scelto

`desc` — la riga descrittiva sotto il titolo del cartiglio — è **Inter Regular 16/AUTO** su
tutte e tre le page, e il colore no:

| page | n | colore |
|---|---:|---|
| Card | 23 | **`#000000`** |
| Containment | 26 | **`#000000`** |
| Action | 9 | `#737373` |

Il nero puro è la classe già chiusa tre volte in questo file (`#000` compare **una volta**
in tutto `core.css`, ed è il fondo di un segnaposto): non è un valore scelto, è il default
di Figma. Ma **`#737373` non è la risposta**: su `#f2f8ff`, il fondo del cartiglio, rende
**4,39** — sotto il 4,5 che SC 1.4.3 chiede a un testo da 16px. `#1a1c1e` sullo stesso
fondo rende 16,0.

Decisione: quale colore per il corpo del cartiglio. E **16 è fuori dalla scala doc**, come
15 — se resta, va aggiunto `typography/size/16`.

### 2. Il titolo di page ha tre taglie per lo stesso ruolo

| page | nodo | metriche |
|---|---|---|
| Containment | `Title` | Inter **Bold 32** / AUTO / `#1f1f1f` |
| Action | `Title` | Inter **Bold 28** / lh 42 / `#1f1f1f` |
| Asset | `Asset / Intestazione` | Inter **Bold 40** / `#1f1f1f` |

E il sottotitolo di sezione è **Regular 16** su Action e **Regular 15** su Asset. Stesso
ruolo, due taglie.

### 3. Section ha ancora la generazione vecchia

13 blocchi **senza cartiglio**, col titolo come TEXT nudo **Inter Semi Bold 24 / `#000000`**
dentro un frame chiamato `blocco — COMPONENTE · <nome>`. I due cartigli veri di Section sono
la generazione nuova. Stilare i 24 vorrebbe dire consacrare la vecchia.

### 4. La page Asset è una generazione a sé, e ha la stessa incoerenza dentro

172 TEXT, **zero** con stile. La didascalia di una scheda di catalogo (`nome ⏎ misure`)
è **Regular 12** per 122 schede e **Regular 14** per 34 — stesso ruolo, due taglie.

### 5. `_Status` è l'unica popolazione pronta

`UI LIBRARY - POSTE.IT`, **Inter Bold 12 / lh 18 / `#0047bb`**, uniforme: 8 su Containment,
3 su Action, 0 su Card (dove il timbro non c'è). Un ruolo, una metrica, un colore. Chiede
uno stile `.doc/page-status` e un token di colore — e il colore **non** può aliasare
`text/default`, per la ragione al punto 6.

### 6. La corsia doc ha il nero puro nei propri token

`text/default`, `text/faint`, `text/muted`, `text/on-swatch` e `section/color/border/main`
valgono tutti e cinque **`#000000`**: cinque ruoli distinti su un valore che nessuno ha
scelto. Accanto convivono `text/heading` `#333333`, `text/strong` `#1f1f1f`,
`text/row-label` `#595959`, `text/block-title` `#1a1c1e` e `text/caption` = `text/eyebrow`
`#6e6e6e` — cioè **cinque quasi-neri** senza una scala dichiarata.

> **Legare l'arredo prima di aver deciso la scala significa cementare l'incoerenza.** È la
> ragione per cui i colori dei tier non sono stati tokenizzati e per cui i punti 1-4 restano
> aperti: un token creato adesso renderebbe *definitiva* una differenza che nessuno ha
> ancora scelto, e ogni censimento successivo la leggerebbe come voluta.

## Incoerenze dei tier (dal giro precedente, ancora aperte)

- I cartigli esistono su **4 page su 10**.
- Su Section convivono **tre generazioni**.
- Il tier pubblico è **bianco su Action** e **azzurro su Card e Containment**.
- Un **quarto tier** («ESEMPIO / DOC», arancio) esiste **solo su Action**.
- Un blocco di Containment ha il `filo` blu-pubblico su un corpo viola-interno.
