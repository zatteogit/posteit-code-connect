# `b02 · Concept B (Elenco, no prezzo)` — cancello visivo (29/08)

**Chiusa senza correzioni**, ed è questo il risultato: i due difetti che `b02` aveva li ha
chiusi il giro di `b01`, perché erano **di famiglia** (v. `scratchpad/schermata-b01.md`) — la
partizione `xs | sm-md | lg` della `<picture>` sulle main `sm` e `md` di `concept=b`, e la
mezzaluna a xs sulla variante `xs, concept=b`. Il gate qui è servito a **verificarlo su un
secondo consumatore**, che è la sola prova che una correzione di famiglia sia arrivata.

- Σ **0**: 2209 · 1757 · 1979,1875 · 2034, il kit alla cifra.
- Blocchi 8×8 **13,36 / 9,07 / 9,21 / 8,83 %**.
- 200 altezze **555 590,4052**, identiche alla cifra.
- Mezzaluna: profilo del bordo inferiore identico al kit su **9 colonne su 9** (una a 1px).

## Guardie di forma, lato Figma

| | xs | sm | md | lg |
|---|---:|---:|---:|---:|
| kit — `<img>` · blocchi `main > .content` | 1 · 3 | 1 · 3 | 1 · 3 | 1 · 3 |
| Figma — riempimenti immagine · blocchi | **2** · 5 | 3 · 5 | 3 · 5 | 3 · 5 |

⚠ **I due conteggi non sono confrontabili in assoluto** — è il limite già dichiarato della
guardia: il kit conta gli `<img>` (il pattern e l'onda sono `background-image`, e le `ico-*`
sono `<img>` di qua e istanze vettoriali di là) e il predicato Figma prende anche i
`content-wrap`. L'invariante che vale è che **ciascun lato sia costante fra le sue quattro
bande** — e il kit lo è (50 pagine su 50).

> **La varianza 2/3/3/3 è ATTESA e riproduce il kit.** La terza immagine è l'**onda** —
> `#content-abstract.concept-b::after`, `bg-pattern-content-01-white.png` 3300×100 a
> `bottom: -1` — e il kit la **spegne a xs** (`background-image: none`, `core.css:12948`).
> È l'eccezione già dichiarata della guardia: `<picture><source>` scambia il file e non il
> numero di elementi, ma un **background** il breakpoint lo accende e lo spegne.
> ⚠ In Figma il nodo `onda` è alto **100** e non 29: mostra le prime 29 righe dell'asset
> perché la sezione **ritaglia** (`overflow: hidden` nel kit, `clipsContent` sulla main), che
> è esattamente ciò che fa il kit con `height: 29` + `background-position: top center` su un
> asset 3300×100 a scala 1:1.

## I residui, misurati

Tutte le regioni in testa al diff minimizzano a `(0,0)` o `(0,+1)`:

| regione | minimo | diff |
|---|---|---|
| lg 808..887 (484 blocchi, picco 103) | `dy=+1` | 5,11 |
| lg 952..999 (456 blocchi, picco 102) | `dy=+1` | 7,59 |
| lg 520..647 (hero) | `(0,0)` | 3,58 |
| md 488..623 (hero) | `(0,0)` | 4,68 |
| sm 376..519 (hero) | `(0,0)` | 5,01 |
| xs 664..775 (foto) | `(0,0)` | 16,65 |

> **Un picco di 100+ su una regione da 484 blocchi non è un difetto: è testo denso.** Le due
> regioni più calde di lg minimizzano a `dy=+1` con la differenza che si dimezza — la firma
> dell'antialiasing **sub-pixel** del kit contro quello in **scala di grigi** di Figma.

> ⚠ **E per la terza volta in questa sessione l'occhio ha visto uno spostamento che non
> c'è.** Nel ritaglio affiancato della foto a xs le braccia sembravano 25px più in basso in
> Figma. Il profilo dei pixel scuri riga per riga (x 120..300, passo 12) è **identico su 25
> righe su 25**: `scostamento` con raggio 6 aveva già detto `(0,0)`, e a sbagliare era la
> lettura del ritaglio.

La regione `xs 2072..2119` (picco 81,4) e le sue gemelle a sm e md sono il marchio «Crescere
sostenibili», grigio **deliberato**.
