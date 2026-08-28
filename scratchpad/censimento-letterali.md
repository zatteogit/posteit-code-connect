# Censimento dei valori letterali (27/08)

Nasce dall'aggiunta alla direttiva: *«tantissimi valori letterali, non al tier giusto e a
volte non legati a nessun token»*. Vero, e sono **tre popolazioni diverse** che chiedono tre
azioni diverse — la parte utile del censimento è separarle.

Strumento: `tools/gate/censimento_letterali.js`. Perimetro: le **10 page di libreria**.
Fuori dal perimetro e dichiarate: **Foundations** (è la tavola che documenta i valori, i
letterali lì sono il contenuto), **Asset** (catalogo), **Pagine di esempio** (censite l'08/08:
272 letterali su 222 frame grezzi e **zero override numerici sulle istanze**), **.backup**
(dichiarata inesistente).

## Il conto

| classe | Section | Card | Input | Contain. | Feedback | Navig. | Action | Data d. | Overlay | Layout | **tot** |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| spaziatura | 638 | 635 | 453 | 326 | 193 | 139 | 92 | 72 | 57 | 41 | **2646** |
| colore | 157 | 291 | 44 | 320 | 29 | 80 | 147 | 7 | 39 | 4 | **1118** |
| raggio | 139 | 147 | 127 | 109 | 34 | 95 | 68 | 32 | 17 | 20 | **788** |
| morsetto | 74 | 150 | 15 | 10 | 10 | 11 | 0 | **366** | 0 | 0 | **636** |
| stroke | 59 | 121 | 119 | 60 | 8 | 58 | 95 | 23 | 1 | 14 | **558** |
| tipografia | 37 | 69 | 0 | 103 | 8 | 9 | 38 | 0 | 0 | 0 | **264** |

**6010 letterali** — contati **per nodo**, non per campo, e solo dove il valore **disegna**.

## Due correzioni al predicato, e valgono più del numero

La prima corsa dava **2288 raggi e 1803 stroke sulla sola Section**. Erano due artefatti
sommati:

1. **contavo i quattro angoli e i quattro lati come quattro letterali** invece di uno per
   nodo — un fattore 4 secco;
2. **scendevo dentro le istanze**, quindi attribuivo a Section i colori dei vettori delle
   illustrazioni remote e il contenuto ereditato dai main. Su 7746 nodi di Section, **5742
   stanno dentro un'istanza**: tre quarti del conteggio non era di quella page.

> *Il contenuto di un'istanza va censito dove vive il suo main.* Fa eccezione il contenuto
> degli **SLOT**, che è autorato sul posto — e infatti il predicato accende il flag su
> `INSTANCE` e lo spegne su `SLOT`, che è la stessa regola già scritta per il tier.

⚠ E la calibrazione contro il giro dell'08/08 **non torna**, va detto: allora le spaziature
erano 2162 su Section e 1558 su Containment, oggi 638 e 326. Non è il file ad essere
migliorato: è il predicato ad essere un altro (per nodo, fuori dalle istanze). *Due numeri
prodotti da due predicati diversi non si confrontano*, e chiamarlo un miglioramento sarebbe
la firma peggiore.

## 1. Il colore si divide in tre, e solo un terzo è un difetto del design system

Indicizzando **per valore** contro i 70 token di colore del file:

**(a) Letterali con il token già disponibile → legare.** `ffffff`, `000000`, `0047bb`,
`f2f8ff`, `4270e4`, `f5f5f7`, `e2e2e6`, `eedc00`, `909194`, `46474a`, `eef0ff`, `1a1c1e`.
Il nero puro resta la classe più ostinata del file — chiusa tre volte (20/08, 26/08, 27/08)
sulle 200 bande delle pagine, e **mai sulle page di libreria**: 39 su Action, 61 su Card, 60
su Containment, 65 su Section, 22 su Overlay.

**(b) Arredo di Figma e materiale incollato → non è design system.** `9747ff` (il viola dei
segnaposto di Figma) con la sua famiglia `ddd5fb` · `f7f5ff` · `7a5af8` · `8a38f5`, più
`b9ccec` (75 occorrenze) e una dozzina di grigi generici — `4b5563` (Tailwind gray-600),
`d9d9d9` (il fill di default di un rettangolo Figma), `737373`, `959595`, `e0e0e0`, `f6f6f6`,
`cdd1d8`, `e3e3e6`, `ebe9e9`, `cbcfd6`, `f7f7f7`, `e5e5e5`. **Nessuno di questi ha un token,
e nessuno deve averlo**: sono la mobilia delle page di libreria.

**(c) Buchi veri → creare il semantico.**
- **`ff0000`** — il badge notifiche dell'header. Il kit lo dichiara (`#FF0000`, bordo 1px
  `#EEDC00`), Figma non ha un token per lui.
- **`1a1c1f`, 59 occorrenze** — a **un livello di distanza** da `1a1c1e`, che è il colore del
  testo del kit e ha il token. È il difetto «due grigi a un valore di distanza» in forma
  pura: nessun censimento indicizzato per valore lo trova, perché il valore *non* è quello
  del token. Da misurare: refuso da correggere, o colore vero senza ruolo.
- `047b42` (verde, Containment) e `f6dfc4` (Action): da leggere contro il kit.

## 2. La corsia di documentazione esiste, ed è stata costruita su una page sola

Il 26/08 Foundations è passata da **1154 TEXT senza stile a 172**, con 26 stili `.doc/*` e 57
variabili `.Documentation`. Le altre nove page di libreria **non hanno avuto quel giro**, e si
vede nel conto: dei 264 TEXT senza stile, **201 sono `(sciolto)`**, cioè arredo di page — 94
su Containment, 69 su Card, 38 su Action. Stessa cosa per il colore: **almeno 610 letterali su
1118 sono su materiale sciolto.**

> Non è un difetto dei componenti: è che la corsia della documentazione si ferma a
> Foundations. Ed è la classe più economica di tutte — **zero rischio sulla resa dei
> componenti**, perché tocca solo la mobilia.

## 3. La spaziatura è la classe più grande e la meno automatizzabile

2646 nodi, e la regola dell'08/08 regge: `itemSpacing = 16` ha quattro token candidati e la
scelta dipende dal **ruolo**. Si fa **per famiglia, misurando il kit** — mai in blocco. I
concentrati: `text-field/text-field` 157, `box-message/default/medium` 101, `Footer-MiCo` 68,
`.building-blocks/campaign-slide` 65, `call/default` 64, `text-area/text-area` 61.

## 4. I morsetti: 366 su Data display, e la diagnosi era sbagliata due volte

⚠ **Riletto il 28/08: questo paragrafo, come era scritto, diceva il falso.** Diceva che i 366
erano `minWidth`/`maxWidth` sulle celle e che portavano le proporzioni di `table-layout: auto`,
quindi «non sono un difetto, sono un modello dichiarato». Erano invece **`minHeight: 51`**,
senza ancora e senza ragione scritta, e **inerti**: il kit dà alla cella `padding: 24px` +
`line-height: 1.5rem` (`core.css:11860-11870`), quindi una cella a una riga misura
`24+24+24 = 72` e il pavimento a 51 non poteva mordere. Mordeva un caso solo — la cella vuota,
dove avrebbe tenuto 51 contro i 48 del kit.

**Erano già stati rimossi il 27/08**, con la guardia «solo dove il morsetto non morde»: righe
**72** (73 su `row-bordered`, il pixel del `border-collapse`) e celle **72** prima e dopo, 200
altezze identiche alla cifra. La ragione è scritta in tutte e tre le descrizioni dei set, con
il divieto di ri-aggiungerli.

E le **larghezze** proporzionali non erano portate dai morsetti: le porta una **variabile per
modo legata alla `width`** della cella, sulla main, con l'ultima cella `FILL` — misurato sui
consumatori vivi il 28/08. `row-bordered columns=2` (approfondimento) lega
`component/table/column/label-width` = 280,17 · 309,88 · 337,36 · 414,56, cioè il 46,27 %
costante; `row-cap` (cerca-risultati-luoghi) lega i tre `component/table/cap/col-N-width`, e
rende 312,56 / 382,17 / 217,2 / 228,07 a lg, cioè il 27,42 / 33,52 / 19,05 / 20,00 % del kit.
Nessuna delle due tabelle vive è regredita a colonne uguali; l'equipartizione che si vede sulle
main è il default della variante, non la resa.

> **Un censimento che conta quanti morsetti ci sono, e non QUALE campo e se morde, produce la
> conclusione opposta a quella giusta.** Qui ha trasformato un difetto inerte da rimuovere in
> un «modello dichiarato da documentare», e la voce è sopravvissuta un giorno intero perché il
> numero — 366, concentrato su due set — era coerente con la spiegazione sbagliata. La regola
> che l'avrebbe evitata era già scritta il 28/08 sui morsetti di Card (*«il predicato che
> ordina il lavoro non è "è un letterale": è "morde"»*), e non l'avevo applicata all'indietro
> alla mia stessa lista.

⚠ E i morsetti restano la classe che **`overriddenFields` non elenca**: ha già prodotto
quattro diagnosi sbagliate (`a01`, `Card/picture/stretch`, `Card/bg/config-01`,
`assistenza-chiamaci`). Un morsetto senza ragione scritta sopravvive a ogni censimento.

## Che fare, in ordine di rapporto valore/rischio

1. **L'arredo delle nove page** → corsia `.Documentation` + stili `.doc/*`, come Foundations.
   Non tocca nessun componente, quindi il cancello delle 200 altezze non può muoversi.
2. **Il nero puro e i letterali con token disponibile sulle main** → legare per ruolo. Un
   colore non impagina: il cancello resta fermo per costruzione, e la verifica è che resti
   fermo.
3. **I tre buchi veri** (`ff0000`, `1a1c1f`, `047b42`) → misurare il kit, creare il semantico
   col ruolo giusto. *Mai legare a un token che ha il valore giusto e il ruolo sbagliato* — è
   il difetto che nessun censimento sui valori trova.
4. **Le spaziature** → per famiglia, dentro il giro di quella famiglia. 2646 nodi non sono una
   passata: sono il lavoro di fondo di tutta la fase.
5. ~~**I morsetti delle tabelle** → non correggerli, **scriverli** nella descrizione dei due
   set.~~ **CHIUSA il 27/08, e con l'azione opposta**: erano `minHeight` inerti e sono stati
   **rimossi**, con la ragione scritta nelle descrizioni. V. §4, riscritto il 28/08.

---

## Eseguito il 27/08: i due colori senza token, e uno dei due non era un buco

Localizzati i nodi prima di decidere — ed è servito, perché ha diviso in due una lista che
sembrava omogenea.

### `1a1c1f` (59) e `b9ccec` (52) sono il CARTIGLIO, non i componenti

I 59 nodi `1a1c1f` sono TEXT chiamati come il componente, tutti sullo stesso percorso —
`blocco — COMPONENTE · X > Frame 1 > testata` — e i 52 `b9ccec` sono il `filo` colorato e lo
stroke degli stessi blocchi. **Nessuno dei due sta dentro un componente**: sono l'intestazione
del cartiglio di documentazione, ripetuta a mano su ogni blocco di Card, Containment e Action.

Quindi non è un difetto di resa: è la **corsia `.Documentation` che si ferma a Foundations**,
vista dal lato del colore. Va nella passata dell'arredo, non in quella dei componenti.

### `ff0000` — buco vero, chiuso

Due ELLIPSE `icon-alert` dentro `header`, **9,6 × 9,6**: `0.6rem` esatti, cioè il kit al
centesimo. Il kit lo scrive a `core.css:7935` come **`background-color: red`** — la *parola
chiave CSS*, non un colore di palette; è l'unica occorrenza in tutto `core.css`, ed è per
questo che nessuna ricerca per esadecimale lo trovava.

Creati, con l'ancora in descrizione:
- `.Primitives::color/red/notification` = `#FF0000`, **fuori dalla rampa** e nominato per
  ruolo invece che per gradino — il precedente in questo stesso file è `color/orange/focus`,
  che sta lì per la stessa ragione. La rampa dei rossi del design system è
  `color/red/40 = #ba1b1b`, che è un altro colore e un altro ruolo;
- `Semantic::color/feedback/background/notification`, alias del primo, con scritto che il
  bordo 1px del pallino **non gli appartiene**: lo dà il contesto (`#eedc00` in navbar,
  `#f2f8ff` in fedbar, `core.css:7939-7945`).

Legate le due ellissi. **Zero-render per costruzione**: stesso colore, cambia solo il carrier.

### `047b42` — non era un buco, era un valore sbagliato

Due VECTOR (`success indicator (kit pseudo-element)` in `Password/requirement`,
`input-state-success` in `.building-blocks/list/file/item`). Il verde di successo del kit è
**`#006d36`** — dieci occorrenze in `core.css`, di cui tre come `fill:` su SVG (7828, 11396,
11426), che è esattamente questo caso — e Figma ce l'ha già due volte
(`color/green/40`, `color/feedback/icon/success`). `#047b42` **non compare nel kit**.

Legati a `color/feedback/icon/success`. ⚠ Questa **cambia il colore reso**: è una correzione
di fedeltà verso il kit, non un no-op, e va detto.

> **La stessa lista conteneva un buco e un difetto, e li distingue solo la ricerca kit-side.**
> `ff0000` non c'era come esadecimale ma c'era come parola chiave; `047b42` non c'era affatto.
> Il controllo che rende leggibile quel «non c'era» è il **positivo**: `#1a1c1e` compare 61
> volte in `core.css`, quindi la grep funziona e l'assenza è una prova, non un selettore rotto.

### Il cancello

**200 frame su 200, `ok: true` su tutte e quattro le parti, zero stantie, zero sbordi**, e le
quattro somme di parte **identiche alla cifra** a quelle in repo:
`167 922,6424 · 130 124,0096 · 129 016,3335 · 128 567,4197` → **555 630,4052**, prima e dopo.

⚠ **Trovato di passaggio, e non toccato**: `scratchpad/ciclo-schermate/figma-altezze.tsv` è
**vuoto** (0 byte), mentre `grezzo/figma.tsv` e le quattro parti sono fresche di oggi. La
catena si è fermata fra `unisci_altezze.py` e `monta_altezze.py`. È base derivata del ciclo
per schermata, quindi si riporta e non si riscrive — ma è esattamente il difetto che il 13/08
aveva fatto ordinare le 50 schermate su numeri vecchi.
