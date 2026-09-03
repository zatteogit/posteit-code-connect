# La sezione «Tassonomia» su Foundations (03/09)

Nasce da una domanda dell'utente su un rendering di esempio — un explainer a otto
pannelli su «Atom vs Building Block vs Component» — e da una misura fatta **prima**
di rispondere.

## Che cosa dice davvero un cartiglio, misurato

**210 cartigli su 11 page, e una forma sola** (209 + 1 con una nota in piu'):
`pill` + `titolo` + `filo`, e accanto al campione una colonna `desc`.

| | |
|---|---|
| cartigli | 210 — Section 49 · Navigation 34 · Card 29 · Containment 29 · Input 21 · Feedback 14 · Action 11 · Data display 10 · Layout 7 · Overlay 4 · Extra 2 |
| tier | 117 COMPONENTE · 53 ATOM · 39 BUILDING BLOCK · 1 ESEMPIO/DOC |
| descrizione sul canvas | **210 su 210**, mediana 98 caratteri, min 27, max 222 |
| campione con COMPONENT_SET | 157, e **157 su 157** hanno la descrizione del set scritta |
| colore per tier | `surface` 210/210 · `pill` 210/210 · `border` 210/210 · `label` 191/210 → **210/210** |

La conclusione che ne esce e' contro-intuitiva: **il cartiglio non e' povero di dati,
e' completo.** Quello che manca rispetto a una tavola che insegna non e' un dato, e'
l'impaginazione — e i due oggetti hanno lavori diversi.

## I due oggetti

| | il cartiglio | l'explainer |
|---|---|---|
| quante volte si legge | 210 | una |
| che cosa deve fare | non rubare spazio al campione | insegnare |
| dove sta | su ogni page di libreria | Foundations |
| costo della decorazione | ×210 | ×1 |

Fonderli farebbe del file una rivista e del campione un'illustrazione. Quindi:
**l'explainer si fa**, il cartiglio **si rifinisce** (gerarchia fra titolo e
descrizione, il filo, il tier che oggi si legge solo dalla pill).

## La sezione, costruita — `18786:38`

x 12600 (dopo Accessibility, gutter 80), 1320 × 1908, margini `[0,0,0,0]`.
Convenzioni prese **clonando** da Accessibility: `_Status`, `Content`, `Divider`.
Stili dalla corsia `.documentation/*`.

| blocco | che cosa porta |
|---|---|
| **Il predicato** | la tabella dei tre livelli: livello · l'utente lo usa? · pubblicato · come si riconosce · N |
| **I tre livelli** | tre colonne col colore vero del tier, il conteggio, la definizione e un campione **istanziato** |
| **Come si legge un nome** | il secondo segmento nomina la FAMIGLIA, non l'ospite; `base` contro `default` |
| **Le eccezioni, dichiarate** | `.layout/`; fratelli di livello diverso; «usabile solo dentro» non si realizza |

I tre campioni: `.tag` (atom) · `building-block-button-default` (bb) ·
`text-field-search` (componente).

> **La scelta dei campioni e' meta' dell'insegnamento, e il criterio e' che
> sorprendano.** Il primo trio aveva `navbar-object` come componente: rende un
> generico «+ Button», cioe' non insegna niente e per giunta si confonde con un
> bottone vero. Il trio che tiene mette il **bottone fra i building block** — che e'
> il punto: in pagina non ci va da solo, ci va dentro il gruppo che lo ospita — e un
> **campo di ricerca** fra i componenti, che si riconosce subito come «composto in
> pagina». *Un esempio che conferma l'intuizione non insegna; uno che la corregge si'.*

> **La tassonomia non e' una gerarchia di annidamento, ed e' per questo che i tre
> campioni non sono una catena.** Il criterio e' l'USO — «lo usa l'utente?» — quindi
> tre esemplari separati sono piu' corretti di una finta catena atom → bb →
> componente, che suggerirebbe un contenimento che il predicato non guarda.

> **Il colore per tier non e' stato inventato per la tavola: e' lo stesso
> `tier/<livello>/{surface,border,pill,label}` che i 210 cartigli usano.** Chi legge
> la sezione impara un codice che poi ritrova su ogni page — e se un giorno il codice
> cambia, cambia in tutti e due i posti insieme perche' il portatore e' uno.

## Le 19 label letterali, chiuse strada facendo

Erano l'unica riga della tabella iniziale che non tornava (191 su 210), tutte su
`Data display` e `Feedback`. Legate a `tier/<livello>/label` deducendo il livello dal
**testo della pill**, con la guardia che confronta il colore **risolto** col letterale
prima di scrivere: **19 mossi, 0 saltati, zero pixel**. Il valore era gia' giusto — a
essere sbagliato era il portatore.

## Cancello

200 righe, quattro somme di parte **identiche alla cifra** al baseline:
167 650,6424 · 130 525,0096 · 129 174,3335 · 128 995,4197 = **556 345,4052**.

> ⚠ **Il diff grezzo della parte 0 accusava due movimenti che non esistono: erano due
> RIGHE SPOSTATE NELL'ALBERO.** `a05` e `b03` compaiono in un ordine diverso — qualcuno
> le ha riordinate sulla page — e i valori sono identici. Il dump segue l'ordine dei
> figli, quindi un riordino produce un diff che si legge come una misura mossa. Il
> controllo che discrimina e' il confronto **come insieme** (`diff <(sort a) <(sort b)`),
> che va fatto prima di aprire un'indagine su una schermata chiusa.
