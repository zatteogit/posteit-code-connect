# `button-default`: la voce era chiusa, e sotto c'era un difetto di template (06/09)

Ri-censita la **voce 1 di `RESIDUI.md`** — *«il kit ha TRE padding orizzontali, Figma ne
applica uno»* — prima di eseguirla, come la regola impone. **Era gia' chiusa.** Sotto,
pero', c'era un difetto vero e piu' silenzioso: l'asse che porta quel padding e' mappato
male da due template Code Connect, e a md·lg non aveva nemmeno il valore che serve.

---

## 1. La voce, ri-misurata: zero divergenze su 177 coppie

**Lato kit**, rimisurato con `tools/gate/sonda_btn_default.mjs` (50 pagine x 4 larghezze,
piu' 1200 per le dieci pagine il cui frame `lg` e' 1200): **502 `.btn-default` resi, 260
non-link**, e la ripartizione riproduce alla cifra quella del 03/09 —

| caso | padX | resi | pagine |
|---|---:|---:|---:|
| `.btn-xs.btn-default` da solo (`core.css:9967`) | 0 | 164 | 9 |
| `.btn-xs.btn-default` dopo un `.btn` (`:9974`) | 4 | 64 | 6 |
| `.btn-responsive.btn-default` a xs·sm (`:13494`, `:13705`) | 8 | 10 | 5 |
| `.btn-responsive.btn-default` da md | 24 | 10 | 5 |
| `.btn-default` base (form) | 24 | 12 | 3 |

**Lato Figma**, join per COORDINATE sui 204 frame di pagina (|Δy| ≤ 14, costo
`10·|Δy| + |Δx|`): **200 istanze rese, 177 appaiate, zero divergenze di `Size`/`Margin`,
larghezze rese entro 1,5px** — l'unica sopra e' «Contatta» su `index · MyPoste`, 90 contro
93,52, ed e' contenuto (icona + gap + etichetta), non padding: `padX` e' 0 su tutti e due
i lati. I 10 spaiati kit-side sono i `.btn-default` che in Figma porta un'altra famiglia
(`link`, `button-solid`, `button-default_on-color`), gia' dichiarato.

E l'asse ha oggi **tre** valori — `default | none | responsive`, cioe' 4 / 0 / 8 di padding
(varianti larghe 84 / 76 / 92 con la stessa etichetta): il terzo caso, che la voce dava per
mancante, era stato costruito.

> **Sesta volta che una voce di backlog ri-censita cambia esito.** Il costo di non
> ri-censire non e' la precisione: e' che una lista sbagliata manda a lavorare su un
> difetto che non c'e'. Qui la ri-misura ha impiegato meno dell'esecuzione, ed e' quello
> che ha liberato il tempo per il difetto vero.

## 2. Il difetto vero: il template emette `m-0` su 164 bottoni dove il kit ne ha 12

`button-text-default.figma.ts` mappava `Margin=none` sull'utility **`m-0`**, e la sua
stessa coda, settanta righe piu' sotto, diceva l'opposto: *«la differenza segue la
posizione, non il tag, ed e' modellata dall'asse Margin»*. Due letture incompatibili dello
stesso asse nello stesso file.

Decide la misura. Sui 260 `.btn-default` non-link resi dal kit, **`m-0` sta su 12 dei 164 a
padding 0 e su 0 dei 64 a padding 4**: la correlazione non c'e'. `m-0` e' un'utility del
**consumatore** — come il `text-align` ereditato che decide l'allineamento del
`.btn-container` — e non ha carrier nel componente. Il template la emetteva su ogni
`Margin=none`, cioe' su 164 bottoni invece di 12.

> **Un asse il cui NOME dice una cosa e la cui geometria ne fa un'altra e' una trappola
> armata: il primo che scrive il template legge il nome.** La mitigazione non e' ricordarsene
> — le variant property non hanno descrizione — e' scriverlo nella descrizione del SET, che
> e' l'unico posto dove il prossimo lettore lo trova. Fatto su tutti e due i set.

## 3. `Margin=responsive` mancava a `Size=default`, e quindi la classe non usciva mai

`.btn-responsive` e' l'unico dei tre casi che **ha** una classe, e nel kit **sostituisce**
`.btn-xs` (13 occorrenze di `btn btn-responsive btn-default`, zero con `btn-xs`). A xs·sm il
bottone e' alto 36 con padX 8 → `Size=xs, Margin=responsive`; da md e' alto 52 con padX 24,
cioe' `Size=default` — e li' `Margin=responsive` **non esisteva**: il bottone era
indistinguibile da un `default` qualunque e il template non poteva emettere la classe.

Aggiunte quattro varianti `Size=default, Margin=responsive` (i quattro stati, `Icon
Position=leading`, `Full Width At Xs=false`), **geometria identica alla sorgente** — 130x52
contro 130x52 — in una sesta colonna della griglia del set (36 → 40 varianti). Le sei istanze
a md·lg di `gamma`, `a03` e `b03` sono passate a `responsive`: **174x52 e 259x52 prima e
dopo**.

⚠ `clone()` in un set `layoutMode: 'GRID'` copia `gridRowAnchorIndex`/`gridColumnAnchorIndex`
— il clone finisce nella **stessa cella** della sorgente, sovrapposto al pixel e invisibile.
E perde i `componentPropertyReferences` dei discendenti: rimessi per **percorso di nomi**,
con la guardia `rimessi === attesi` che si rifiuta.

## 4. Il cancello

**200 righe identiche riga per riga al baseline**, su tutte e quattro le parti:
167 650,6424 · 130 525,0096 · 129 174,3335 · 128 995,4197 = **556 345,4052**. Zero stantie,
zero sbordi.

> **Un padding orizzontale non impagina, quindi il cancello non poteva vedere ne' il difetto
> ne' la correzione** — ed e' esattamente la ragione per cui la voce era sopravvissuta su
> tredici schermate chiuse a Σ 0. Qui il cancello serve a provare che **niente si e' mosso**,
> che su una famiglia con 200 consumatori e' la sola verifica disponibile.

⚠ **La page ha 204 frame, non 200**: `ui-elements-form · UI Forms Elements` e' entrata dopo
l'ultimo baseline. E' una **vetrina** del kit (`ui-elements-*.shtml`), non una delle 50
pagine di `pagine.tsv`, quindi entra nel dump — dove il totale e' la guardia contro una
schermata persa — e non nel ciclo. Dichiarata in `FUORI_CICLO` (`monta_altezze.py`) e nei
totali attesi di `dump_altezze.js` e `unisci_altezze.py`, che si rifiutavano a 200.
