# `banner` ritirata dalle pagine di esempio (03/09)

Decisione dell'utente, in risposta al suo stesso commento «questa ha senso
tenerla?»: *«intendevo che non dà valore aggiunto come esempio, c'è già in hp»*.

## La premessa, verificata su tutti e due i lati

| lato | `banner` | `home` | solo in `banner` |
|---|---:|---:|---:|
| include SSI del kit | **8** | 33 | **0** |
| main Figma consumati | **33** | 65 | **0** |

`banner` e' un **sottoinsieme proprio** di `home`, sia nel kit sia in Figma. Come
esempio non aggiunge nulla, e la premessa dell'utente regge alla cifra.

> **Prima di cancellare quattro frame di una schermata chiusa a Σ0, la domanda non
> e' «e' ridondante?» ma «rispetto a che cosa, e misurato come?».** Due lati
> indipendenti che danno tutti e due l'insieme vuoto sono una prova; uno solo
> sarebbe stato un indizio — il kit poteva avere include diversi che rendono
> uguale, o Figma poteva modellare in piu' di quel che il markup dice.

⚠ **La cancellazione di frame di pagina non ha undo dal lato script.** Qui e'
sicura perche' sono FRAME, non componenti: nessuno li istanzia, e il conto dei
consumatori e' zero per costruzione. Su un main la risposta sarebbe stata la
sezione «Deprecati», che e' la forma reversibile della stessa decisione.

## Il conto

Rimosse le quattro bande — 1008 · 793 · 866 · 866 = **3533**. Cancello dopo:
**200 frame, 50 righe per parte**, totale **556 345,4052** contro i 559 878,4052
di prima: delta **−3533,0000**, residuo **+0,0000**. Cioe' e' uscita `banner` e
**nient'altro si e' mosso**; `stantie`, `sbordi` e `troppoGrandi` vuoti su tutte
e quattro le parti.

Base aggiornata e **verificata riga per riga**: le 50 righe della parte 3, le
uniche di cui avevo il TSV, combaciano con la base derivata su 50 su 50.

## Gli strumenti che dovevano saperlo

| file | che cosa e' cambiato |
|---|---|
| `dump_altezze.js` | `ATTESI` 204 → **200**, con la storia del numero (196 · 200 · 204 · 200) |
| `unisci_altezze.py` | idem, e la guardia `n != ATTESI//4` si e' **rifiutata** correttamente prima |
| `monta_altezze.py` | nuovo insieme **`RITIRATE`**, e il join col kit lo sottrae |
| `tavola_stato.py` | `banner` tolta da `CHIUSE` |
| tavola STATO su Figma | 54 → **53 righe**, quattro colonne alte **1484 uguale** (53 × 28: nessuna e' andata a capo), margini di sezione `[80,80,80,80]` |

> **`RITIRATA` non e' `FUORI_PAGE`, e confonderle avrebbe portato avanti un buco
> in silenzio.** `FUORI_PAGE` e' una schermata **ancora del ciclo** che sta fuori
> dalla page e tiene i valori dell'ultima base; `RITIRATA` e' una schermata che il
> **kit ha** ma che il ciclo non misura piu' per scelta editoriale. Senza il
> concetto nuovo, `monta_altezze.py` si rifiuta per sempre («chiavi non allineate
> col kit — mancanti: ['banner']») e chi lo rilegge fra un mese non sa se sia un
> ritiro voluto o una schermata persa. ⚠ E `kit-altezze.tsv` **tiene** le quattro
> righe di `banner`: misura il KIT, e il kit quella pagina ce l'ha.

⚠ **Le misure di `banner` non si buttano**: `scratchpad/schermata-banner.md` porta
i fatti dell'hero — `.content-wrap` 628·405·470·470, la costante 37, il carosello
in autoplay da fissare con `slickPause` — che servono a `home`, `landing`,
`premium` e `milano-cortina`, che quell'hero lo condividono.

## Una trappola pagata nel mezzo

> **Le quattro «parti» del gate non sono il taglio interlacciato: sono BLOCCHI
> CONTIGUI del TSV ricucito.** Le ho rigenerate con `i % 4`, e sono uscite
> quattro parti sbagliate con somme plausibili (150 656 · 128 905 · 152 111 ·
> 124 672 contro le vere 167 650 · 130 525 · 129 174 · 128 995). A smascherarlo e'
> stato il confronto della **prima riga** con quella che avevo misurato — non le
> somme, che sembravano ragionevoli. `unisci_altezze.py` concatena `p0+p1+p2+p3`
> in ordine, quindi le parti sono `righe[0:50]`, `[50:100]`, … e la ricostruzione
> giusta e' banale. *L'interlacciamento e' sui FRAME durante la camminata; il file
> ricucito e' un'altra cosa, e chi rigenera le parti dal file deve saperlo.*
>
> Ripristinate da git prima di rifarle: **stampare lo stato di partenza non e'
> igiene, e' l'undo** — e qui l'undo era `git checkout`.
