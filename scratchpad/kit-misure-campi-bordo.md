# Il bordo dei campi — misure dal DOM (05/08), da non ri-derivare

Metodo: `tools/ssi_inline.py` → `http.server:8077` → Playwright su `__render_btnform.html`
(markup di produzione: ogni campo dentro `.form-group.form-group-abs`).
Letti **tutti e quattro i lati**, larghezza **e** stile **e** colore, a **375 / 768 / 992 / 1200**.
Nessuna differenza fra le quattro larghezze: **il bordo dei campi non è responsive**.

| stato | `input` / `select` | `textarea` |
|---|---|---|
| default | **bottom** 1px solid `#909194` | **tutti e quattro** 1px solid `#CCCCCC` |
| `:focus` | bottom 2px solid `#0047BB` | tutti 2px solid `#0047BB` |
| `.has-error` | bottom 2px solid `#BA1B1B` | tutti 2px solid `#BA1B1B` |
| `.has-warning` | bottom 2px solid `#DF7400` | tutti 2px solid `#DF7400` |
| `.has-success` | bottom 2px solid `#006D36` | tutti 2px solid `#006D36` |
| `disabled` | bottom 2px **dashed** `#C6C6C9`, fondo trasparente | tutti 2px **dashed** `#C6C6C9`, fondo trasparente |

Altezza `input`/`select` **40 fissa in ogni stato** (border-box: il passaggio 1→2 mangia il contenuto).
La `textarea` invece **cresce di 2** (151.063 → 153.063): il suo box è dato dalle righe, il bordo si
aggiunge. Raggio: 0 su input/select, **8** sulla textarea (`textarea.form-control`, `core.css:5538`).

## Il tratteggio, misurato al pixel

Screenshot d'elemento a `deviceScaleFactor: 8`, scansione della riga di bordo:
`X48 .31 X49 .31 X48 .31 …` → tratto **6.06**, vuoto **3.9**, passo **9.94**.
Pattern = **`[6, 4]`**, cioè per un bordo da 2px il tratto vale 3× e il vuoto 2× lo spessore
(resa standard di Chromium). Il primo tratto parte pieno dal bordo sinistro.

Regole: `core.css:5137` (`border: 2px dashed #c6c6c9`), `:5251`, `:5268` (`border-bottom: 2px
dashed #c6c6c9`), `:5275` (textarea `[disabled]`/`[readonly]`).

## Perché la textarea è #CCCCCC e non #909194 — è la cascata, non un errore

```
core.css:5087   input[type=...], textarea, select.form-control { border:none; border-bottom:1px solid #909194 }
bootstrap:2567  .form-control { border: 1px solid #ccc }
```

`input[type=text]` = (0,1,1) e `select.form-control` = (0,1,1) **battono** `.form-control` = (0,1,0).
Ma nella stessa lista `textarea` è scritto come selettore di **tipo**, (0,0,1), e **perde**: la textarea
conserva il box di Bootstrap dove input e select prendono la sottolineatura del kit.
È una svista dell'autore del kit, ed è ciò che il kit **rende** — quindi è ciò che Figma deve rendere.

## ⚠ La trappola che ha prodotto una diagnosi falsa, e il controllo che la smonta

La prima misura del focus dava **`2px #909194`** — larghezza cambiata, colore no — e da lì usciva la
conclusione «il kit tiene il colore a riposo e raddoppia solo lo spessore, quindi il blu di Figma è
inventato»: una modifica su **5 varianti in 3 famiglie**, nella direzione sbagliata.

`.form-control` ha una **transizione** su `border-color`, e `getComputedStyle` letto subito dopo
`el.focus()` campiona **un fotogramma**. I valori intermedi sono tutti plausibili: letture successive
davano `rgb(111,128,157)` e `rgb(33,88,178)`, che sono punti sulla retta `#909194 → #0047BB`; il primo
fotogramma utile è *identico al valore di partenza*, ed è per questo che si legge come «nessun
cambiamento» invece che come «misura sbagliata».

Due contromisure, e serve la seconda:
1. **attendere** (900 ms) fra `focus()` e lettura, e altrettanto dopo `blur()`;
2. **chiedere al motore quali regole matchano** (`CSS.getMatchedStylesForNode` via CDP) invece di
   dedurlo dalla specificità. È quello che ha dato la risposta in una riga:
   `.form-group:not(.has-error,.has-warning,.has-success) .form-control:focus { border-color:#0047bb; border-width:2px }`.

Corollario di metodo: **una misura che coincide col valore di partenza non è una misura di «nessun
cambiamento»** finché non si è escluso che sia il fotogramma zero di una transizione.

Nota minore ma costosa: `#001b` **non è un selettore CSS valido** (un id non può cominciare per cifra) —
`DOM.querySelector` risponde `DOM Error while querying`, che si legge come un guasto del CDP. Usare
`[id="001b"]`.

---

# La searchbar e l'anello di focus (05/08)

Misurato su `__render_luoghi.html` (`.form-searchbar` di produzione) a **375 / 768 / 992 / 1200**:
nessuna differenza fra le quattro larghezze.

| | a riposo | a fuoco |
|---|---|---|
| `.form-searchbar .form-control` | box **1px solid `#909194`**, raggio **30**, h **60** | box **2px solid `#0047BB`** + `outline: 3px solid #E47701` |

La regola `.form-searchbar .form-control:focus` (`core.css:5130`) e' **vuota**: il blu arriva dalla
regola generica `.form-group:not(.has-error,.has-warning,.has-success) .form-control:focus`
(`core.css:4949`). Quindi «regola vuota» non vuol dire «nessun cambiamento».

Il bottone dentro la searchbar e' `.btn.btn-cta.btn-primary`, **52x52**, raggio 30, fondo `#0047BB`
e **bordo 1px `#0047BB`** — il bordo c'e' ed e' dello stesso colore del fondo.
`.form-searchbar .btn` (`core.css:5140`) aggiunge solo `position:absolute; right:.25rem; top:.25rem`.

## L'anello di focus, che nessun componente Figma modella

`outline: 3px solid #E47701`, `outline-offset: 0`, su **ogni** `.form-control` a fuoco.
Misurato per due strade con controllo positivo — Tab da tastiera e `el.focus()` programmatico —
con `:focus-visible` vero in entrambe: stesso risultato, quindi non e' un artefatto del modo in cui
si e' dato il fuoco.

Regola: `core.css:1380-1392` (`:focus:not(.focus-mouse)`), ripetuta a `:1428` per `:focus-visible`;
`:1405` la spegne (`outline-color: transparent !important`) quando il fuoco **non** e' `focus-visible`,
cioe' col mouse. Copre `.btn`, `.form-control`, checkbox e radio non-boxed, `.switch`, `.toggles`,
`.box-rack` e `.square-control`: praticamente ogni famiglia interattiva del kit.

In Figma il token `color/accessibility/border/focus` esiste, risolve ad `color/orange/focus` = `#E47701`,
ed e' legato da **zero nodi** su Input, Action, Containment e Feedback. E' un'intenzione registrata nel
livello token e mai realizzata sui componenti.

> Un token con zero legami non e' necessariamente morto: puo' essere una **promessa non mantenuta**.
> La distinzione la fa il kit — se il kit rende quella cosa, il difetto e' che manca il consumatore,
> non che avanza il token.
