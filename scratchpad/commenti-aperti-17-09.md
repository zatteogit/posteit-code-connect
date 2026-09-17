# I 51 thread aperti su Figma, triati per NODO (17/09, giro 368)

Fotografia: `scratchpad/commenti-368.json` (1093 commenti, 619 radici, 51 aperte, 474 risposte).
Il censimento risolve il `client_meta.node_id` di ogni thread dentro Figma: **su 25 nodi, 5 sono vivi,
2 sono ghost e 18 non esistono affatto**. In thread: **6 vivi, 3 su ghost e 42 su nodi inesistenti** — cioe' 45 su 51 non hanno piu' un bersaglio.

> «Aperto» non vuol dire «azionabile» — lo dice gia' `tools/gate/commenti.py`. Quello che mancava era
> il numero: l'88% dei thread aperti di questo file (45 su 51) punta a materiale cancellato, e nessuno poteva saperlo
> senza risolvere gli id. *Un thread e' una nota attaccata a un nodo: quando il nodo muore, la nota
> resta aperta per sempre e nessun conteggio di «commenti aperti» dice che e' vuota.*

## Vivi — lavorati in questo giro

- `1930852298` · 2026-09-17 · **Layout · wrapper Elementi strutturali** — manca layer misure come i sottostanti
- `1930716084` · 2026-09-17 · **Pages · pagine — Homepage** — quando si allunga il titolo, si deve alzare la card e le due colonne si equalizzano
- `1930656208` · 2026-09-17 · **Foundations · wrapper Accessibility** — mettiamo Ab
- `1930657115` · 2026-09-17 · **Foundations · wrapper Accessibility** — mettiamo il livello (AA, AAA) e l'intestazione delle colonne
- `1930605100` · 2026-09-17 · **Pages · Container di Hub content** — manca icona
- `1928562779` · 2026-09-16 · **Display · wrapper Tables & figures** — forse il contenitore (viewport) dovrebbe essere il public component, e table un suo figlio... anche nei casi in cui non scrolla.

## Ghost: il nodo esiste per id ma ha `parent: null` (main cancellata)

- `847815219` · 2024-06-21 · COMPONENT_SET input-field/special (parent null) — Segnalare a HTML che i testi non possono essere arancioni
- `849089619` · 2024-06-22 · COMPONENT_SET input-field/special (parent null) — segnalare ad HTML colore diverso della virgola
- `759206236` · 2024-04-04 · COMPONENT_SET single-button/on-light (parent null) — segnalare a HTML: cambio colore icona button su hover e pressed

## Nodo inesistente: 44 thread su 18 id irrisolvibili

Da spuntare dall'interfaccia (la REST non sa risolvere: `POST /comments/:id/resolve` risponde 404).
Raggruppati per nodo, col numero di thread:

### `2882:34954` — 10 thread, l'ultimo del 2024-12-12

- `1061887271` · 2024-12-12 · margine a sinistra e destra è errato
- `1061888142` · 2024-12-12 · spazio è errato
- `1061888567` · 2024-12-12 · spazio errato
- `1061888819` · 2024-12-12 · spazio errato
- `1061893192` · 2024-12-12 · dimensione errato
- `1061895640` · 2024-12-12 · non torna il margine
- `1061896759` · 2024-12-12 · l'immagine è troppo piccolo
- `1061897924` · 2024-12-12 · l'onda non è corretta
- `1061899163` · 2024-12-12 · spazio errato
- `1061899333` · 2024-12-12 · spazio errato

### `3447:60586` — 10 thread, l'ultimo del 2024-12-03

- `1049585898` · 2024-12-03 · titolo troppo grande
- `1049592375` · 2024-12-03 · font troppo piccolo
- `1049592668` · 2024-12-03 · font troppo piccolo
- `1049593191` · 2024-12-03 · font troppo piccolo
- `1049593778` · 2024-12-03 · font troppo piccolo
- `1049594619` · 2024-12-03 · mancano tutte le card gialle
- `1049595115` · 2024-12-03 · è sbagliata l'onda
- `1049595424` · 2024-12-03 · troppo padding
- `1049595630` · 2024-12-03 · frecce grandi
- `1049595946` · 2024-12-03 · footer sbagliato

### `2583:5021` — 3 thread, l'ultimo del 2025-07-30

- `1362127683` · 2025-07-30 · rinominato da 40 a 50. MOLTO simile a quello in app.
- `1362147034` · 2025-07-30 · verificare e aggiornare
- `1362272715` · 2025-07-30 · rinominato in 25

### `107:375` — 3 thread, l'ultimo del 2024-06-13

- `757824733` · 2024-04-03 · correggere: 90
- `757827399` · 2024-04-03 · uniformare a evidence 60?
- `838549171` · 2024-06-13 · color di feedback chiari aggiornati come da richiesta di Luigi

### `2926:34515` — 2 thread, l'ultimo del 2024-12-19

- `1070376813` · 2024-12-19 · check spaziatura kit (perché 25?)
- `1070377722` · 2024-12-19 · check spaziatura kit (perché 1?)

### `2120:1416` — 2 thread, l'ultimo del 2024-06-24

- `848263371` · 2024-06-21 · segnalare a HTML colore bordo
- `850300367` · 2024-06-24 · segnalare ad HTML cambio colore a disabled-90

### `4049:127742` — 1 thread, l'ultimo del 2025-05-21

- `1266254381` · 2025-05-21 · @Matteo Sgambato la dimensione del font è errato

### `2625:23339` — 1 thread, l'ultimo del 2025-02-14

- `1133778461` · 2025-02-14 · rivedere max-widths

### `3417:18619` — 1 thread, l'ultimo del 2025-02-06

- `1122062736` · 2025-02-06 · check disattivi

### `3056:34972` — 1 thread, l'ultimo del 2025-01-30

- `1112911619` · 2025-01-30 · @Matteo Sgambato  frecce sono strane :-)

### `2924:30718` — 1 thread, l'ultimo del 2024-12-20

- `1072162367` · 2024-12-20 · queto spazio non è eccessivo?

### `896:4899` — 1 thread, l'ultimo del 2024-11-26

- `1040759370` · 2024-11-26 · OTP può avere stesa altezza degli altri campi? segnalare HTML

### `3665:27852` — 1 thread, l'ultimo del 2024-06-21

- `848280489` · 2024-06-21 · segnalare cambio grafica e interazione a HTML

### `2015:3270` — 1 thread, l'ultimo del 2024-06-18

- `843156074` · 2024-06-18 · importare card large mode

### `749:42463` — 1 thread, l'ultimo del 2024-06-17

- `841584032` · 2024-06-17 · form vecchi

### `263:36386` — 1 thread, l'ultimo del 2024-06-17

- `841576530` · 2024-06-17 · dalla 1.9 su xs il cerchio è centrato

### `884:7513` — 1 thread, l'ultimo del 2024-06-17

- `841569387` · 2024-06-17 · Segnalare a HTML: portare a 8 corner radius

### `2626:5970` — 1 thread, l'ultimo del 2024-04-21

- `777313082` · 2024-04-21 · segnalare cambio colore icona

