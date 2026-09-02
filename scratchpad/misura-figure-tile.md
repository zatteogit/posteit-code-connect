# Misura: `component/table/figure/padding-{x,y}` e `component/tile/{gap,margin}`

Sola misura. Metodo: markup del kit (`grep -rn`), regole CSS (`core.css`), DOM renderizzato
(`tools/gate/sonda_dom.mjs`, protocollo eager/no-scroll/carosello-fermo del progetto).

---

## 1. `component/table/figure/padding-x` e `component/table/figure/padding-y`

### Markup — dove compare `<figure>` / `figcaption`

```
grep -rn "<figure" kit_posteit_current/includes-da kit_posteit_current/pages
grep -rn "figcaption" kit_posteit_current/includes-da kit_posteit_current/pages
grep -rln "table-figure\|\.figure\b" kit_posteit_current/includes-da kit_posteit_current/pages
```

- `<figure>` compare in **due soli file** di tutto il kit:
  - `kit_posteit_current/includes-da/object/pills-light-genericform-table.html` (righe 236, 355,
    476, 514, 590) — un include incluso **solo** da `ui-elements-form.shtml`, che **non è** fra
    le 50 pagine di produzione (`scratchpad/pagine.tsv`, 50 righe, nessuna `ui-elements-form`).
  - `kit_posteit_current/pages/posteit/approfondimento.shtml` (righe 118, 162) — **l'unica
    pagina di produzione** con `<figure>`.
- Classe usata sempre e solo: **`figure-table`** (`.figure-table`, `.figure-table-bordered`,
  `.figure-table:not(.figure-table-bordered)`). Le classi `.table-figure` e `.figure`
  (nominate come sospette nel compito) **non esistono nel kit**: zero occorrenze in tutto
  `includes-da`/`pages`.
- Su `approfondimento.shtml` i due `<figcaption>` portano **solo** `class="figcaption-light"`
  — **non** la classe base `figcaption`. Sull'unica pagina di produzione la classe che le
  regole CSS richiedono (`.figcaption`, vedi sotto) **non è presente sul nodo**.
- `cerca-risultati-luoghi` e `glossario` (nominate nel compito come luoghi dove cercare) **non
  hanno nessun `<figure>` né `<figcaption>`**. `cerca-risultati-luoghi.shtml:306` ha una
  `<table class="table table-striped">` **nuda**, non avvolta in `<figure>`.

### CSS — `kit_posteit_current/assets-da/core/css/core.css`

```
grep -n "\.figure-table\|figcaption" kit_posteit_current/assets-da/core/css/core.css
```

- **Nessuna regola sull'elemento `<figure>` o su una classe `.figure`/`.table-figure`.**
  `grep -n "^figure\|[^-]figure {"` → zero risultati. Il selettore `figure` da solo non
  compare mai nel foglio.
- Tutte le regole sono su `.figure-table` (il contenitore) o su `.figure-table .figcaption`
  (il figlio), righe **11748–11860**:
  - `.figure-table` da solo: **nessuna dichiarazione di padding**, in nessun punto del file.
  - `.figure-table .figcaption { padding-bottom: 0.5rem }` (:11811)
  - `caption.caption-bottom, .figure-table .figcaption.caption-bottom { padding: 16px 24px }`
    (:11825)
  - `.figure-table:not(.figure-table-bordered) .figcaption.caption-bottom { padding: 16px 0px }`
    (:11829)
  - `.figure-table-bordered .figcaption.caption-bottom { border: 1px solid #c6c6c9; border-top: 0 }`
    (:11855, niente padding qui)
  - **Nessuna di queste regole varia per breakpoint**: zero `@media` nel blocco 11740–11870.

### Misura dal DOM

Comando (approfondimento, unica pagina di produzione):

```
node tools/gate/sonda_dom.mjs --pagina=approfondimento --larghezze=414,768,1024,1334 \
  --sel='.figure-table|@|.figure-table .figcaption' \
  --stili=paddingTop,paddingBottom,paddingLeft,paddingRight,marginTop,marginBottom,rowGap,columnGap,gap
```

Risultato — `.figure-table` (il `<figure>` stesso, due istanze sulla pagina):

| banda | #0 (`figure-table flex flex-column-reverse`) | #1 (`figure-table`) |
|---|---|---|
| 414 | w=356 h=509 **p=0/0/0/0** m=0/0/0/0 | w=356 h=413 **p=0/0/0/0** m=0/0/0/0 |
| 768 | w=670 h=437 **p=0/0/0/0** m=0/0/0/0 | w=670 h=389 **p=0/0/0/0** m=0/0/0/0 |
| 1024 | w=729,33 h=413 **p=0/0/0/0** m=0/0/0/0 | w=729,33 h=365 **p=0/0/0/0** m=0/0/0/0 |
| 1334 | w=896 h=413 **p=0/0/0/0** m=0/0/0/0 | w=896 h=365 **p=0/0/0/0** m=0/0/0/0 |

`.figure-table .figcaption` → **`{ nessuno: true }`** a tutte e quattro le larghezze: il
selettore non trova nulla, perché sulla pagina il figcaption porta solo `figcaption-light`.

Confermato interrogando l'elemento per TAG (non per classe), a riprova che non è un
problema di selettore ma del markup reale:

```
node tools/gate/sonda_dom.mjs --pagina=approfondimento --larghezze=414,768,1024,1334 \
  --sel='figcaption' \
  --stili=paddingTop,paddingBottom,paddingLeft,paddingRight,marginTop,marginBottom
```

| banda | figcaption #0 | figcaption #1 |
|---|---|---|
| 414 | w=356 h=168 **p=0/0/0/0** | w=356 h=96 **p=0/0/0/0** |
| 768 | w=670 h=96 **p=0/0/0/0** | w=670 h=72 **p=0/0/0/0** |
| 1024 | w=729,33 h=72 **p=0/0/0/0** | w=729,33 h=48 **p=0/0/0/0** |
| 1334 | w=896 h=72 **p=0/0/0/0** | w=896 h=48 **p=0/0/0/0** |

Entrambi renderizzano regolarmente (`w`/`h` > 0, non 0×0), quindi questi zero sono un valore
reso, non un "non renderizzato". Zero perché la classe `.figcaption` — quella che le regole
CSS chiedono — non è sul nodo: c'è solo `figcaption-light`, che nessuna regola tocca per il
padding.

Prova di controllo, sulla pagina di sola galleria dove il markup usa la classe piena
(`figcaption caption-bottom` ecc.), per mostrare che la regola CSS esiste ed è viva altrove —
**non** per sostenere che sia un'ancora di produzione:

```
node tools/gate/sonda_dom.mjs --percorso=/pages/ui-elements-form.shtml --larghezze=414,768,1024,1334 \
  --sel='.figure-table|@|.figure-table .figcaption' \
  --stili=paddingTop,paddingBottom,paddingLeft,paddingRight,marginTop,marginBottom
```

- `.figure-table` (5 istanze, bordate e no): **p=0/0/0/0 su tutte e 20 le combinazioni**
  (5 nodi × 4 bande) — il `<figure>` non ha mai padding, nemmeno lì.
- `.figure-table .figcaption` (5 istanze): padding **costante per classe, non per banda**
  — `figcaption.caption-bottom` (senza `-light`, senza `-bordered` sul figure) →
  `16/24/16/24` a tutte e 4 le bande; `figcaption` nudo → `0/0/8/0`;
  `figcaption.figcaption-light.caption-bottom` (figure non bordata) → `16/0/16/0`;
  `figcaption.figcaption-light.caption-bottom.note` → `16/0/16/0`;
  `figcaption.figcaption-light.caption-bottom` (figure bordata) → `16/24/16/24`.
  Nessuno di questi valori cambia fra 414/768/1024/1334.

### Verdetto

- **`component/table/figure/padding-x`**: **NESSUNA ANCORA.** Cercato: la classe `<figure>`
  del kit (`.figure-table`), le sue regole in `core.css` (righe 11748–11860), il render su
  tutte e quattro le bande, sull'unica pagina di produzione che ha un `<figure>` e sulla
  pagina di galleria che ne mostra tutte le combinazioni. Trovato: `<figure>` non ha **mai**
  un padding dichiarato in CSS, e il render lo conferma **0/0/0/0 su ogni consumatore, ogni
  banda**. Non varia per banda — quindi non è nemmeno "per modo": è semplicemente assente.
- **`component/table/figure/padding-y`**: **NESSUNA ANCORA**, stessa prova.
- Nota per chi decide: un padding **esiste**, ma sta sul **figlio `.figcaption`**, non sul
  `<figure>`, ed è **una costante per combinazione di classe**, non una rampa responsive
  (16/24/16/24 oppure 0/0/8/0 oppure 16/0/16/0, mai diversi per banda). E sull'unica pagina di
  produzione con `<figure>` (`approfondimento`) quel padding **non rende comunque**, perché il
  markup usa solo `figcaption-light` senza la classe base `figcaption`.

---

## 2. `component/tile/gap` e `component/tile/margin`

### Markup — dove compare `.panel-tile`

```
grep -rln "panel-tile" kit_posteit_current/includes-da kit_posteit_current/pages
```

Sei file: `right-side-offcanvas-bacheca.html`, `pills-light-genericform-tile.html`,
`cerca-risultati-luoghi.shtml`, `bacheca.shtml`, `conti.shtml`, `carte.shtml`,
`posteid.shtml` (+ `posteid.css`). Su tutte le pagine di produzione la classe sul nodo è
sempre `class="panel panel-tile …"` (mai `.table-figure`, non pertinente qui).

### CSS — `core.css`, righe 5738–5815 e 6713–6725

```
grep -n "\.panel-tile" kit_posteit_current/assets-da/core/css/core.css
```

- `.panel-tile { border: none; box-shadow: none; border-width: 1px; border-style: solid;
  border-color: #E2E2E6 !important; border-radius: 0 }` (:5738) — **nessun `margin` e nessun
  `gap`**.
- `.panel-tile .panel-heading { padding: 16px 24px !important }` (:5747), **8px 16px** sotto
  `@media (max-width: 767px)` (:6713) — è il carrier di `component/tile/padding-x/-y`
  (già in CLAUDE.md, non richiesto qui), non di gap/margin.
- `.panel-tile + .panel-tile { border-top: none }` (:5753) — **niente margin**: dice solo che
  fra due tile adiacenti sparisce un bordo doppio.
- `.panel-tile .tile-row .tile-col…` (:5773–5799) hanno `margin: 0`, `margin-left: 16px`,
  `margin-right: 16px` fra `tile-col` e `tile-col-addon` — spaziatura **interna** alla riga di
  un singolo tile, non fra tile diversi.
- Nessuna riga di `core.css`, in nessun punto del file (cercato l'intero foglio, non solo il
  blocco 5738–5815), dichiara `margin-top`, `margin-bottom` o `gap` su `.panel-tile` da solo.

### Misura dal DOM

Comando (ripetuto per ciascuna pagina):

```
node tools/gate/sonda_dom.mjs --pagina=<slug> --larghezze=414,768,1024,1334 \
  --sel='.panel-tile' \
  --stili=paddingTop,paddingBottom,paddingLeft,paddingRight,marginTop,marginBottom,rowGap,columnGap,gap
```

`<slug>` ∈ {bacheca, conti, carte, cerca-risultati-luoghi}. Per `posteid` vedi sotto (i tile
stanno dentro un accordion chiuso).

**bacheca / conti / carte / cerca-risultati-luoghi** — ogni `.panel-tile` reso: `p=0/0/0/0`,
`m=0/0/0/0`, `gap=normal` **su tutte le istanze e tutte le bande**, senza eccezioni. Due
tile consecutivi nella stessa colonna sono **contigui al pixel** (nessuno spazio fra loro):

| pagina | banda | tile #0 (y, h) | tile #1 (y, h) | gap = y1 − (y0+h0) |
|---|---|---|---|---|
| bacheca | 414 | y=440,91 h=208 | y=648,91 | **0,00** |
| bacheca | 768 | y=429,64 h=225 | y=654,64 | **0,00** |
| bacheca | 1024 | y=482 h=102 | y=584 | **0,00** |
| bacheca | 1334 | y=494 h=102 | y=596 | **0,00** |
| conti | 414 | y=1987,56 h=250 | y=2237,56 | **0,00** |
| conti | 1334 | y=1461,92 h=104 | y=1565,92 | **0,00** |
| carte | 414 | y=1860,31 h=250 | y=2110,31 | **0,00** |
| carte | 1334 | y=1467,92 h=104 | y=1571,92 | **0,00** |
| cerca-risultati-luoghi | 414 | y=342 h=199 | y=541 | **0,00** |
| cerca-risultati-luoghi | 1334 | y=426 h=94 | y=520 | **0,00** |

(Su `bacheca`/`conti`/`carte` compaiono anche 2 `.panel-tile` in più: sono l'offcanvas
Assistenza a destra, x≈438/816/1072/1382, un gruppo indipendente — stesso esito: p/m 0,
gap normal, contigui.)

**posteid** — i sei `.panel-tile-spid` (due varianti responsive, Desktop e Mobile, tre card
ciascuna) stanno dentro `<div id="collapseUno" class="panel-collapse collapse" …
aria-expanded="false">`, **chiuso di default**: con misura statica renderizzano `w=0,h=0` a
tutte le bande — dato riportato come tale, **non** come stile calcolato di un elemento reso
(cfr. istruzioni: "su un elemento non reso gli stili calcolati esistono e non significano
niente"). Aperto l'accordion (stato dinamico, come da metodo del progetto: "gli stati sticky
esistono solo scrollando" → qui vale l'analogo per gli stati collassati):

```
node tools/gate/sonda_dom.mjs --pagina=posteid --larghezze=414,768,1024,1334 \
  --sel='.panel-tile' \
  --stili=paddingTop,paddingBottom,paddingLeft,paddingRight,marginTop,marginBottom,rowGap,columnGap,gap \
  --js="document.getElementById('collapseUno').classList.add('in'); document.getElementById('collapseUno').classList.remove('collapse'); document.getElementById('collapseUno').setAttribute('aria-expanded','true');"
```

Con l'accordion aperto, i tile renderizzati (la variante Mobile a 414/768, la Desktop a
1024/1334 — l'altra resta 0×0 per `hidden-xs`/`hidden-sm`/`hidden-md`/`hidden-lg`) mostrano
**un margine reale, non nullo**:

| banda | tile #1 (primo) | tile #2 | tile #3 |
|---|---|---|---|
| 414 | m=0/0/**16**/0 | m=**16**/0/**16**/0 | m=**16**/0/**16**/0 |
| 768 | m=0/0/**24**/0 | m=**24**/0/**24**/0 | m=**24**/0/**24**/0 |
| 1024 | m=0/0/**32**/0 | m=**24**/0/**32**/0 | m=**24**/0/**32**/0 |
| 1334 | m=0/0/**32**/0 | m=**24**/0/**32**/0 | m=**24**/0/**32**/0 |

Verificato con `CSS.getMatchedStylesForNode` via CDP (`scratchpad/sonda-panel-tile-margin.mjs`,
sonda usa `ssi_inline.py` come `sonda_dom.mjs`, non il markup grezzo) **quale regola produce
questo margine**: non è `.panel-tile`, è

```
.panel-group-pills .panel { margin-bottom: 32px }                      /* core.css:9682 */
.panel-group-pills .panel + .panel { margin-top: 24px }                /* core.css:9746 */
@media (max-width: 767px) { .panel-group-pills .panel { margin-bottom: 16px } .panel-group-pills .panel + .panel { margin-top: 16px } }   /* :13584/:13592 */
@media (min-width: 768px) and (max-width: 991px) { .panel-group-pills .panel { margin-bottom: 24px } .panel-group-pills .panel + .panel { margin-top: 24px } }   /* :13968/:13971 */
```

`posteid.shtml:264` avvolge l'accordion in `<div class="panel-group panel-group-pills"
id="accordion">`: `.panel-group-pills .panel` è un **selettore discendente generico**, che
prende qualunque `.panel` annidato a qualunque profondità — e `.panel-tile-spid` porta anche
la classe base `.panel`. È lo stesso identico rilevatore già scritto altrove in questo
progetto: *«il margine sta sul nodo che dipinge/sull'antenato giusto, non su chi lo eredita
per caso»*. Nessuna riga della regola nomina `.panel-tile`, e infatti **su bacheca / conti /
carte / cerca-risultati-luoghi — dove il tile non sta dentro un `.panel-group-pills` — il
margine misurato è 0 su tutte le istanze**, coerente con l'assenza di quella regola in quei
contesti.

### Verdetto

- **`component/tile/gap`**: **NESSUNA ANCORA.** Cercato: `gap` in tutto `core.css` filtrato per
  "tile" (zero righe), la proprietà CSS `gap` misurata sul DOM (`gap: normal` su tutte le 21
  istanze rese, 5 pagine × 4 bande + posteid aperto). Nessun uso della proprietà `gap` in
  nessun punto della famiglia `.panel-tile`.
- **`component/tile/margin`**: **NESSUNA ANCORA su `.panel-tile`.** Su 4 pagine di produzione
  su 5 (bacheca, conti, carte, cerca-risultati-luoghi) il margine misurato è **0/0/0/0 su
  ogni istanza e ogni banda**: i tile sono contigui. Sull'unica pagina dove appare un margine
  non nullo (posteid, 16/24/32 per banda), la causa **non è `.panel-tile`**: è
  `.panel-group-pills .panel` / `.panel-group-pills .panel + .panel` — una regola generica di
  spaziatura degli accordion-a-pillola che il tile eredita per il solo fatto di portare la
  classe base `.panel` dentro quel contenitore specifico. Se si vuole modellare quel margine,
  l'ancora corretta è `.panel-group-pills .panel[+ .panel]`, non `component/tile/margin`.
