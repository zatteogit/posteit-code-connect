# Misure kit — `.box-rack`, tutti i consumatori di `myposte-index`, `conti`, `carte`

Solo misura. Nessuna scrittura su Figma. Metodo: `tools/gate/sonda_dom.mjs`, selettore
`.box-rack` (querySelectorAll, quindi TUTTI gli esemplari della pagina assemblata via SSI),
`--figli=3`, `--larghezze=414,768,1024,1334`, `--stili=backgroundColor,borderRadius,gap,
flexDirection,padding,display,justifyContent,alignItems`. Dump grezzi in
`scratchpad/box-rack-{myposte-index,conti,carte}.json`.

⚠ Il selettore trova **più** esemplari di quelli che si vedono grep-ando il sorgente `.shtml`
grezzo, perché SSI risolve gli include: su ognuna delle tre pagine compaiono anche **due forme
di `.box-rack` che stanno nell'offcanvas «Profilo»/«Bacheca»** condiviso da header
(`includes-da/navigation/right-side-offcanvas-profilo.html:46`,
`right-side-offcanvas-bacheca.html:128,213`). Sono **identiche byte per byte** e con le
**stesse identiche misure** sulle tre pagine (`box-summary box-rack box-cyan`: 342×365,19 a
xs; `box-rack bg-cyan inline-block m-0 mt-1 py-2 pe-5`: 162,23×46 ×2), stanno fuori dal
viewport (`x=438` / `x=455` a 414px di banda: il pannello scorrevole non è aperto) e non sono
contenuto delle tre pagine ma dell'header globale. **Escluse dall'analisi**: non sono
consumatori di `box-message/rack/custom` su queste tre pagine, sono un componente diverso
(l'offcanvas) che va censito a parte.

Restano **14 esemplari di pagina**: myposte-index 6, conti 4, carte 4. Si raggruppano in
**quattro forme distinte**, sotto A–D.

---

## Forma A — «informativo» (icona + testo + link)

**Classi**: `box-rack flex flex-row box-cyan my-3 gap-3` (myposte-index) /
`box-rack flex flex-row box-cyan mb-3 gap-3` (conti, carte)

| pagina | blocco | riga sorgente |
|---|---|---|
| myposte-index | «Il tuo patrimonio», sopra `#content-main` | 369 |
| conti | «Cerca operazioni», dentro `.tab-pane#tab-movimenti` | 491 |
| carte | «Cerca operazioni», dentro `.tab-pane#tab-movimenti` | 608 |

Conti e carte portano il **testo identico** («Visualizza le tue operazioni…») nello stesso
markup — è la stessa istanza di contenuto, non solo la stessa forma.

### Scatola (root)

| banda | myposte-index W×H | conti W×H | carte W×H | padding | gap | radius | fondo |
|---|---|---|---|---|---|---|---|
| 414 | 390×113,64 | 390×161,64 | 390×161,64 | 16/16/16/16 | 16px | 8px | `#F2F8FF` |
| 768 | 720×57,64 | 720×80 | 720×80 | 16/16/16/16 | 16px | 8px | `#F2F8FF` |
| 1024 | 940×57,64 | 940×80 | 940×80 | 16/16/16/16 | 16px | 8px | `#F2F8FF` |
| 1334 | 1140×57,64 | 1140×80 | 1140×80 | 16/16/16/16 | 16px | 8px | `#F2F8FF` |

Padding **costante** a tutte le bande (nessuna utility `py-*`): la scatola porta solo
`.box-rack` (16px, `core.css:11148-11155`), niente `.box-summary` a sovrascriverlo. La
larghezza è quella del `.col-sm-12` che la contiene — 390/720/940/1140, cioè il container
pieno: qui non c'è nessun clamp proprio del box-rack, `FILL` verticale del contenitore.

L'altezza varia **solo per lunghezza del contenuto** (myposte 113,64→57,64; conti/carte
161,64→80): la struttura e il punto di soglia sono uguali, cambia quanto testo entra su una
riga.

### Struttura interna

`box-rack` (flex, row) → **2 `.box-wrap`**:

1. **icona**: `<img>` nudo 25×25 (myposte, icona non wrappata in `.icon`) oppure
   `<span class="icon ms-1">` 24×24 (conti/carte, SVG dentro `.icon`, `core.css:7799`
   → 1,5rem = 24px);
2. **contenuto**: `flex-column` a xs, **`flex-sm-row`** da 768 (`core.css:2650`, dentro
   `@media (min-width:768px)` che parte a `core.css:2628`) → contiene `.box-body` (il `<p>`)
   e `.box-footer` (il link `.btn-link`).

**Soglia riga↔colonna: esattamente 768.** A 414 il secondo `.box-wrap` è `flexDirection:
column` (contenuto impilato: `.box-body` sopra, `.box-footer` sotto); da 768 è `row`
(`justify-content-sm-between`, `.box-body` e `.box-footer` affiancati). Verificato sui figli
(myposte-index, root idx0):

| banda | 2° box-wrap `flexDirection` | `.box-body` h | `.box-footer` h |
|---|---|---|---|
| 414 | column | 48 (+8 margin-bottom del `<p>`) | 25,64 |
| 768 | row | 24 | 25,64 |

`.box-footer` misura **25,64**, non 24: dentro c'è `<a class="btn btn-xs btn-default
btn-link">`, e la trappola già pagata (`btn-link` alza la line box oltre il font) si conferma
qui — è il footer stesso a portare il residuo di 1,64.

### Ancora CSS

| classe | `core.css` | dichiarazione |
|---|---|---|
| `.box-rack` | 11148 | `margin-bottom:16px; padding:16px; border-radius:.5rem` |
| `.flex` | 1533 | `display:flex !important` |
| `.flex-row` | 1541 | `flex-direction:row !important` |
| `.flex-column` | 1545 | `flex-direction:column !important` |
| `.gap-3` | 1705 | `gap:1rem !important` |
| `.box-cyan` | 11242 | `background-color:#f2f8ff` |
| `.my-3` | 1861 | `margin-top:1rem; margin-bottom:1rem !important` |
| `.mb-3` | 1962 | `margin-bottom:1rem !important` |
| `.flex-sm-row` | 2650 | dentro `@media (min-width:768px)` (apre 2628): `flex-direction:row !important` |
| `.flex-sm-grow-1` | 2665 | idem, `flex-grow:1 !important` |
| `.justify-content-sm-start`/`-between` | 2677 / 2686 | idem |
| `.align-items-sm-center` | 2701 | idem |
| `.icon` | 7799 | `width:1.5rem; height:1.5rem` |
| `.shadow` (non qui, per riferimento forma C) | 1490 | — |

---

## Forma B — «carta di pagamento» (icona 48 + testo due righe + link icona)

**Classi**: `box-rack flex flex-row box-cyan mb-3 py-3 py-sm-4 gap-3`

| pagina | blocco | righe sorgente |
|---|---|---|
| conti | Carta di debito / Carta di credito, accanto al riepilogo conto | 265, 297 |
| carte | Carta di debito / Carta di credito, sotto il riepilogo carta | 372, 403 |

### Scatola (root)

| banda | conti W×H | carte W×H | padding | gap | radius | fondo |
|---|---|---|---|---|---|---|
| 414 | 390×80 | 390×80 | 16/16/16/16 | 16px | 8px | `#F2F8FF` |
| 768 | 348×96 | 720×96 | **24/16/24/16** | 16px | 8px | `#F2F8FF` |
| 1024 | 297,33×96 | 458×96 | 24/16/24/16 | 16px | 8px | `#F2F8FF` |
| 1334 | 364×96 | 655×96 | 24/16/24/16 | 16px | 8px | `#F2F8FF` |

Le due carte (debito/credito) danno **lo stesso numero** su ogni pagina, alle quattro bande
(conti idx1=idx2, carte idx1=idx2): confermato dal dump, non solo dalla classe.

Il padding cambia **da 768**: `.py-3` (16, uguale al default) → `.py-sm-4` (24
top/bottom, `core.css:3161`, dentro `@media (min-width:768px)` aperto a 2628) — solo
verticale, l'orizzontale resta 16 dal `.box-rack` base. Altezza 80→96 segue esattamente
quel salto di padding (48 di contenuto fisso + 2×16 o 2×24).

**Le larghezze divergono fra conti e carte a parità di classe**, ed è il contesto di griglia
a deciderlo, non il box-rack: in conti ogni carta sta nel proprio `col-xs-12 col-sm-6
col-md-4` (fianco a fianco su una riga di 3, insieme al riepilogo `col-md-8`); in carte le
due carte sono **impilate come fratelli semplici** dentro l'unico `col-xs-12 col-sm-12
col-md-6 col-lg-7` che porta anche il riepilogo. È una differenza di **layout di pagina**,
non di forma del componente.

### Struttura interna

`box-rack` (flex, row, **mai colonna**, a nessuna banda) → 2 `.box-wrap`:

1. icona: `<span class="icon icon-48">` con `<img>` dentro — **48×48 fisso**
   (`core.css:7907`), `align-items-center`;
2. contenuto: `flex justify-content-between align-items-center flex-row flex-grow-1` —
   **sempre `row`**, mai `flex-column`/`flex-sm-row`: `.box-body` (48 di altezza, due
   `<span class="fw-bold block">` impilati) e `.box-footer` (28×25,64, solo icona) sempre
   affiancati, a ogni banda.

Verificato sui figli (conti, root idx1, 4 bande): 2° box-wrap resta `flexDirection: row` a
414/768/1024/1334, `.box-body` sempre 48 di altezza, `.box-footer` sempre 25,64 — **nessuna
soglia di riflusso**, è una forma piatta.

### Ancora CSS (in più rispetto ad A)

| classe | `core.css` | dichiarazione |
|---|---|---|
| `.icon.icon-48` | 7907 | `width:48px; height:48px` |
| `.py-3` | 2236 | `padding-top/bottom:1rem !important` |
| `.py-sm-4` | 3161 | dentro `@media (min-width:768px)`: `padding-top/bottom:1.5rem !important` |
| `.flex-grow-1` | 1561 | `flex-grow:1 !important` |
| `.justify-content-between` | 1589 | `justify-content:space-between !important` |
| `.align-items-center` | 1609 | `align-items:center !important` |

---

## Forma C — «riepilogo hero» con sfondo pattern (`box-summary … box-bg`)

**Classi**: `box-summary box-rack box-cyan box-bg bg-config-default box-pattern
box-pattern-01 shadow`

| pagina | blocco | riga sorgente |
|---|---|---|
| conti | riepilogo conto in testa alla pagina | 154 |
| carte | riepilogo carta in testa alla pagina | 305 |

### Scatola (root)

| banda | conti W×H | carte W×H | padding root | radius | fondo | ombra |
|---|---|---|---|---|---|---|
| 414 | 390×462 | 390×292 | 0/0/0/0 | 8px | `#F2F8FF` | sì (`.shadow`) |
| 768 | 720×274 | 720×186 | 0/0/0/0 | 8px | `#F2F8FF` | sì |
| 1024 | 618,66×282 | 458×300 | 0/0/0/0 | 8px | `#F2F8FF` | sì |
| 1334 | 752×282 | 655×194 | 0/0/0/0 | 8px | `#F2F8FF` | sì |

Padding del **root** azzerato da `.box-rack.box-bg{padding:0}` (`core.css:11158` — vince su
`.box-summary.box-rack{padding:24px}` per lo stesso numero di classi ma ordine successivo
nel foglio). Il padding vero sta sul `.box-wrap` interno, in **utility di pagina**, non nella
classe della famiglia:

| pagina | `.box-wrap` classi | padding misurato |
|---|---|---|
| conti | `box-wrap p-3` | 16/16/16/16 |
| carte | `box-wrap p-3 pb-4` | 16/16/**24**/16 |

Le larghezze seguono la colonna che le contiene (conti `col-xs-12 col-md-8`; carte
`col-xs-12 col-sm-12 col-md-6 col-lg-7`) — stesso principio di A/B, non è una proprietà del
box-rack.

**L'altezza è interamente guidata dal contenuto** (righe di IBAN/intestatario/saldi con
bottoni «Condividi»/«Copia» in conti; righe più corte in carte) e non converge a nessun
numero comune fra le due pagine né fra le bande: 462/274/282/282 contro 292/186/300/194. Non
c'è una soglia di riflusso singola da nominare — la struttura interna (`row`/`col-*`
Bootstrap standard, non `.box-wrap`/`.box-body`/`.box-footer`) fa il proprio riflusso a `md`
(`col-sm-7`/`col-sm-5` → si impilano sotto 768) indipendentemente dal box-rack che le ospita.

### Struttura interna (primo livello)

`box-rack.box-bg` → **1 solo `.box-wrap`** (niente icona separata, niente `.box-footer`) →
**1 `.box-body`** con dentro `row`/`col-*` di contenuto libero (titolo, bottoni,
IBAN/intestatario, due saldi). È l'unica delle quattro forme con **un solo `.box-wrap`**.

Lo sfondo `box-pattern-01` (`background-image: bg-pattern-boxrack-01.png`, `background-size`
767px a xs / 992px da sm) e `bg-config-default` (immagine conto/carta, `background-size`
180-200px, ancorata `bottom right`) sono **decorativi**, posizionati in background-position
sul `.box-wrap`, e non aggiungono spazio al box: non compaiono in nessuna misura di altezza.

### Ancora CSS (in più)

| classe | `core.css` | dichiarazione |
|---|---|---|
| `.box-summary.box-rack` | 5668 | `padding:24px` (sm+) |
| `.box-summary.box-rack` (xs) | 6691 | dentro `@media (max-width:767px)` aperto 6677: `padding:16px` — **non applicato qui**, vince `.box-rack.box-bg{padding:0}` |
| `.box-rack.box-bg` | 11158 | `padding:0` |
| `.box-rack.box-bg .box-wrap` | 11162 | `padding:24px; background-repeat:no-repeat` (⚠ non renderizzato: il markup usa `.p-3`/`.pb-4`, utility `!important`, che vince) |
| `.box-rack.box-bg.bg-config-default .box-wrap` | 11167 | `background-size:200px auto; background-position:bottom 16px right 8px` (sm+, default md/lg) |
| stessa, xs | 13105 | dentro `@media (max-width:767px)` aperto 12703: `background-size:180px auto; background-position:bottom 20px right 0` |
| `.box-rack.box-pattern-01` | 11184 | `background-image:…; background-position:right -4px bottom -4px; background-size:992px` (base, md/lg) |
| stessa, xs | 13114 | dentro il blocco 12703: `background-position:right bottom; background-size:767px` |
| stessa, sm | 13645 | dentro `@media (min-width:768) and (max-width:991)` aperto 13596: `background-size:992px; background-position:right bottom` |
| `.p-3` | 2170 | `padding:1rem !important` |
| `.pb-4` | 2328 | `padding-bottom:1.5rem !important` |
| `.shadow` | 1490 | `box-shadow: 2px 2px 8px 8px rgba(0,0,0,.05)` |

---

## Forma D — «riepilogo di servizio» dentro `.panel-cards-service` (`box-summary box-yellow`)

**Classi**: `box-rack box-summary box-yellow mt-1`

Solo su **myposte-index**, **5 istanze** dentro le card «dashboard-item» del blocco
«Il mondo Poste»: Conti (649), Carte Postepay (711), Servizi al cittadino (774), Telefonia
(846), Risparmio postale (909) — numeri di riga nel file assemblato via SSI
(`__assembled_myposte_index.html`, non nel sorgente `.shtml` diretto, che comunque riporta le
stesse 5 occorrenze a partire da riga 471).

### Scatola (root)

| banda | Conti | Carte Postepay | Servizi al cittadino | Telefonia | Risparmio postale |
|---|---|---|---|---|---|
| 414 | 356×88 | 356×88 | 356×**112** | 356×88 | 356×88 |
| 768 | 314×88 | 314×88 | 314×**136** | 314×88 | 314×88 |
| 1024 | 263,33×88 | 263,33×88 | 263,33×**136** | 263,33×88 | 263,33×88 |
| 1334 | 330×88 | 330×88 | 330×**136** | 330×88 | 330×88 |

Padding **16/16/16/16 a tutte le bande**, raggio **16px** (non 8!), margine 4/0/8/0
(`.mt-1`=4 top; il margine-bottom 8 non viene da nessuna utility scritta nel markup — è
`.dashboard-item .box-rack{margin-bottom:8px}` che sovrascrive il 16px base). Fondo
`#FFF47E` (`.box-yellow`).

**Questi due numeri (padding 16 costante, raggio 16) sono un difetto solo apparente rispetto
alle Forme A/B/C**: non sono la stessa classe `.box-rack` letta due volte, sono
**sovrascritte da un CSS applicativo**, non dal `core.css` generico:

```
.panel-cards-service .box-rack.box-summary { padding: 1rem; border-radius: 16px; }
```
— `assets-da/app/myposte/css/myp.css:55-56`. Specificità 3 classi
(`.panel-cards-service .box-rack.box-summary`), più alta della base
`.box-summary.box-rack` (2 classi, `core.css:5668`/`:6691`): vince a **qualunque** banda,
per questo il padding non cambia mai (16, mai 24) — la regola `!important`-free ma più
specifica scavalca sia il default sia l'override xs del core. Radius idem: sovrascrive
l'8px generico di `.box-rack` con 16px.

Il margine-bottom: `.dashboard-item .box-rack { margin-bottom: 8px }` — `myp.css:10-12` —
sovrascrive il 16px di `.box-rack` base (stessa specificità di 2 classi contro 1, vince per
specificità, non per ordine).

**La variazione di altezza (88 → 112/136) non è una forma diversa: è contenuto.** «Servizi al
cittadino» ha **due colonne `col-xs-6`** affiancate nel `.box-body` invece di una
`col-xs-12`, e l'etichetta «PEC (Posta elettronica certificata)» va a capo su due righe da
768 in su (356px→314px di colonna, ancora più stretta): la riga cresce da 56 a 80/104
di contenuto, il box-rack la segue in `HUG`. Le altre 4 hanno tutte lo stesso `.box-body`
(1 riga, `col-xs-12`, etichetta+valore) e danno **esattamente 88 a ogni banda**.

### Struttura interna

`box-rack` (**`display:block`, non flex**) → **niente `.box-wrap`, niente icona, niente
`.box-footer`** → **1 `.box-body`** → `.row.gx-2` → 1 o 2 `.col-xs-*` con `.form-group` >
`.label-like` + `.form-control-static.fs-large.fw-bold`. È la forma più povera delle quattro:
un contenitore di testo puro, mai flex, mai icona, mai link.

`.dashboard-item .box-rack .box-body { min-height: auto !important }` (`myp.css:14-16`) è
presente ma non produce differenze osservabili (il contenuto già eccede quel minimo).

### Ancora CSS (in più)

| classe | file:riga | dichiarazione |
|---|---|---|
| `.panel-cards-service .box-rack.box-summary` | `myp.css:55-56` | `padding:1rem; border-radius:16px` |
| `.dashboard-item .box-rack` | `myp.css:10-12` | `margin-bottom:8px` |
| `.dashboard-item .box-rack .box-body` | `myp.css:14-16` | `min-height:auto !important` |
| `.mt-1` | `core.css:1890` | `margin-top:.25rem !important` |
| `.box-yellow` | `core.css:11246` | `background-color:#fff47e` |

---

## Riepilogo — quante forme, e che cosa cambia

| forma | classi chiave | consumatori (pagina×n) | flex? | `.box-wrap` | icona | `.box-footer` | padding | radius | soglia riflusso |
|---|---|---|---|---|---|---|---|---|---|
| **A** informativo | `flex flex-row box-cyan {my-3\|mb-3} gap-3` | myposte-index×1, conti×1, carte×1 | sì, row | 2 | sì (varia) | sì | 16 costante | 8 | **768**: column→row |
| **B** carta pagamento | `flex flex-row box-cyan mb-3 py-3 py-sm-4 gap-3` | conti×2, carte×2 | sì, **sempre row** | 2 | sì, `.icon-48` 48×48 | sì | 16→24 (top/bot, da 768) | 8 | **nessuna** (mai colonna) |
| **C** hero riepilogo | `box-summary box-rack box-cyan box-bg box-pattern-01 shadow` | conti×1, carte×1 | no, block | **1** | no | no | 0 sul root, 16(/24) sul wrap | 8 | nessuna propria (il riflusso è dei `.row`/`col-*` interni) |
| **D** riepilogo servizio | `box-summary box-yellow mt-1` (dentro `.panel-cards-service`) | myposte-index×5 | **no, block** | **0** | no | no | **16 costante** (override app) | **16** (override app) | nessuna (block, HUG sul contenuto) |

**Punto 5 — la conclusione richiesta.**

- Sono **4 forme distinte**, non 1 e non 6: A/B/C/D differono per struttura (flex vs block,
  1 vs 2 `.box-wrap`, presenza di icona/footer), non solo per valori — la prova è che A e B
  hanno le **stesse classi-radice** (`flex flex-row box-cyan gap-3`) ma B non impila mai a
  nessuna banda mentre A impila sotto 768: è la struttura dei figli (`flex-column
  flex-sm-row` presente solo in A) a deciderlo, non un valore.
- A è **la stessa istanza di contenuto** su conti e carte (stesso testo, stesse 4 misure a
  ogni banda) e la stessa forma — solo margine diverso — su myposte-index: **un solo
  componente basta**, con `FILL` in larghezza (la colonna decide, non il box-rack).
- B è **identica per struttura e per numeri di padding/radius/gap** su conti e carte; cambia
  solo la **larghezza**, e quella è il contesto di griglia (col-md-4 affiancate su conti,
  fratelli in col-md-6 su carte), non la forma — prova: stessi padding (24/16/24/16 da 768),
  stessa altezza (96), stesso `flexDirection` a ogni banda sulle due pagine.
- C non ha una scatola comune: è editoriale, un solo `.box-wrap`/`.box-body` che ospita
  contenuto libero. Se la famiglia Figma la vuole rappresentare serve un asse per il
  **padding del wrap** (16 vs 16/16/24/16, la differenza conti↔carte) e nessun vincolo di
  altezza fisso.
- D è strutturalmente incompatibile con A/B/C (niente flex, niente `.box-wrap`, radius 16
  invece di 8, padding sempre 16 per un CSS applicativo diverso): se `box-message/rack/
  custom` deve coprire anche D serve un asse vero (struttura, non solo valore), non un
  parametro sulla forma A/B.
