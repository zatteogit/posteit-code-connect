# `ui-elements-form` — la schermata piu' grande del kit

Entrata nel ciclo il **05/09** (decisione dell'utente del 04/09). Il governo della voce sta in
`RESIDUI.md` §14-ter; qui stanno i **fatti misurati del kit**, che non vanno ri-derivati, e il
diario dei giri.

⚠ **Non viene dal gruppo «Pagine esemplificative» di `index.shtml`** ma da **«Design language
system»** (`index.shtml:110-116`), insieme a `ui-elements-cards`, `-components` e
`-applicative-components`: per questo in Figma sta in una sezione sua e non nelle quattordici
che ricalcano i tredici titoli dell'altro gruppo. **La partizione della page la decide il kit.**

⚠ **L'Iconset in fondo alla pagina e' tagliato KIT-SIDE**, in `tools/ssi_inline.py`: si taglia il
`.main-pills` che lo **avvolge**, non il solo include — un pannello vuoto renderebbe comunque
bordo, fondo e padding. La guardia si **rifiuta** se il pattern non aggancia (mutation test
superato): senza, un taglio che smette di agganciare e' un no-op che lascia la pagina valida e la
differenza si attribuisce a Figma.

## Altezze del kit (`tools/gate/scatta_pagine.mjs`, quattro larghezze)

| | xs 414 | sm 768 | md 1024 | lg 1334 |
|---|---:|---:|---:|---:|
| **documento** | **40521,03** | **28874,72** | **28091,58** | **27561,06** |
| header | 52 | 64 | 64 | 64 |
| main | 40204,03 | 28633,72 | 27850,58 | 27320,06 |
| footer | 265 | 177 | 177 | 177 |

E' **2,5 volte `scheda-default`** (16254 a xs), che era la piu' grande fino al 04/09.

## La forma: DUE blocchi `main > .content`, non tredici

Il `main` ha **due** figli a tutte e quattro le bande — l'hero (`#content-abstract`) e **un solo**
`.content` che contiene tutte e dodici le pillole. La guardia di forma (a) del cancello visivo
(«stesso numero di blocchi alle quattro bande») vale quindi con **2**, non con 13.

L'aritmetica del blocco chiude alla cifra alle quattro bande:

```
.content = Σ pillole + 12 × margin-bottom(.main-pills) + 40
                                    16 · 24 · 32 · 32     └ padding-bottom del .content
```

| | xs | sm | md | lg |
|---|---:|---:|---:|---:|
| Σ pillole | 39538,03 | 28065,72 | 27116,59 | 26586,07 |
| 12 × mb | 192 | 288 | 384 | 384 |
| padding-bottom | 40 | 40 | 40 | 40 |
| **`.content`** | **39770,03** | **28393,72** | **27540,58** | **27010,06** |

Il margine e' il gia' noto `component/main-pills/margin-bottom`; il `padding-bottom: 40` e' del
blocco. Il guscio da comporre e' quindi la ricetta gia' in uso sull'hero:
`.content` (pb 40) → `container` (padding legato a `tech/grid/margin`, i due morsetti) → `row` →
`col-sm-12` → `#main` → le dodici pillole.

## Le dodici pillole

⚠ **Sono DODICI, non tredici.** L'include dell'autocomplete
(`pills-light-autocomplete-example`) e' dentro un commento HTML **insieme al suo `.main-pills`**:
`ui-elements-form.shtml:116-119` apre `<!-- div class="main-pills">` e chiude su `</div>  -->`,
con l'include interno scritto `< !-- #include … -- >` apposta perche' non chiuda il commento
esterno. Il DOM rende **12 figli di `#main`** (14 blocchi − 1 commentato − l'Iconset tagliato).
E' la **sesta volta** che *la regola dell'ancora vale sui commenti HTML*, e la prima in cui il
numero sbagliato stava in una voce di backlog.

| # | titolo (`.area-heading`) | xs | sm | md | lg | figli | classi distinte | istanze≈ | famiglie |
|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 0 | GenericForm | 9912,03 | 6896,13 | 6776,13 | **6668,13** | 718 | 72 | 342 | 38 |
| 1 | Square controls | 1358,50 | 527,63 | 572,36 | **659,86** | 100 | 19 | 14 | 1 |
| 2 | GenericForm - Table | 4948,27 | 4976,92 | 4632,77 | **4540,77** | 412 | 27 | 62 | 16 |
| 3 | GenericForm - Modals | 308 | 256 | 256 | **256** | 92 | 10 | 5 | 13 |
| 4 | Popover | 360 | 272 | 272 | **272** | 16 | 7 | 6 | 8 |
| 5 | Progress Bar | 312 | 328 | 328 | **328** | 37 | 10 | 27 | 4 |
| 6 | GenericForm - Summary | 2221,28 | 1521,28 | 1421,28 | **1403,28** | 134 | 34 | 66 | 19 |
| 7 | Liste | 1758,75 | 1335,56 | 1263,56 | **1191,56** | 89 | 30 | 50 | 24 |
| 8 | GenericForm - Message | 4904 | 3436,78 | 3226,38 | **2998,38** | 251 | 50 | 70 | 18 |
| 9 | GenericForm - OtherElements | 4223,20 | 3363,42 | 3032,11 | **2932,09** | 457 | 75 | 175 | 40 |
| 10 | Buttons - Light Theme | 4476 | 2484 | 2612 | **2612** | 473 | 56 | 214 | 13 |
| 11 | Buttons - Dark Theme | 4756 | 2668 | 2724 | **2724** | 484 | 56 | 214 | 13 |

⚠ **Nessun testo nudo** dentro `#main`: `testoNudo: []`. Tutto il contenuto sta dentro un
elemento, quindi la composizione non ha nodi orfani da modellare a mano.

⚠ Le pillole **1**, **2**, **5**, **10** e **11** NON sono monotone in altezza: `Square controls`
fa 527 a sm e **659** a lg, `Progress Bar` 312 a xs e 328 da sm, i due blocchi Buttons scendono a
sm e risalgono a md. Una scatola che cresce col breakpoint non e' un difetto: e' la riga che
cambia numero di colonne.

## Header: bespoke, col solo marchio

⚠ L'header di questa pagina **non e' un include**: e' scritto a mano in
`ui-elements-form.shtml:22-50` ed e' un `<nav class="navbar navbar-default">` con **solo**
`.navbar-brand` + logo — niente fedbar, niente menu, niente lente, niente assistenza.

| | xs 414 | sm+ |
|---|---:|---:|
| `.navbar` | 402×**52** a x=6 | 732×**64** a x=18 |
| `.navbar-brand` | 150×52, `margin: 0 12` | 194×50, nessun margine |
| `#logo` | 150×19,33 a y=16,33 | 194×25 a y=19,5 |

I 18 di `x` a xs sono i 6 del `.navbar` piu' i 12 del `margin` del brand — la stessa aritmetica
gia' misurata il 13/08 su tutte le altre pagine.

## Hero: `#content-abstract.content.concept-a`

| | xs | sm | md | lg |
|---|---:|---:|---:|---:|
| altezza resa | **434** | **240** | **310** | **310** |
| `min-height` | 310 | 240 | 310 | 310 |
| padding | 24/0/16/0 | 40/0/40/0 | 40/0/40/0 | 40/0/40/0 |
| `overflow` | visible | visible | visible | visible |

**A sm e a md·lg l'altezza E' il `min-height`**: il contenuto non lo supera, quindi la colonna
immagine (che in Concept A e' alta 1 da sm) non conta. A xs il contenuto lo supera di 124.

## Giro 1 (05/09) — il guscio, e l'hero a delta 0

Costruiti sezione, contenitore, gruppo e i quattro frame di pagina; header ai valori del kit,
**hero a delta 0 alle quattro bande** (434/240/310/310) con `hero-intro concept=a`, slot advantage
spento e i testi del kit, footer 265/177/177/177, blocco pillole **vuoto**.

> **Il `paddingBottom: 8` sulla riga xs dell'hero non e' un numero inventato**: e' il
> `margin-bottom` del sottotitolo che a xs **esce** dalla colonna, perche' sotto 768 la
> `col-sm-12` non galleggia e non fa da BFC. E' la differenza CSS ⇄ auto-layout gia' documentata
> (in CSS due margini adiacenti collassano e un margine esce da un box senza padding ne' bordo;
> in auto-layout no), qui in forma di un solo pixel-gruppo.

> ⚠ **Il `#main` vuoto tiene i 100 px del `createFrame()`** — spariscono col primo contenuto. E
> `figma.createFrame()` nasce **FIXED 100×100 e RITAGLIANDO**: nel kit ne' `.row` ne' `col-*`
> ritagliano, quindi `clipsContent = false` va scritto a mano su ogni frame creato.

**Cancello**: 204 frame, quattro parti `ok: true`, zero stantie, zero sbordi, e **le 200 righe
preesistenti identiche riga per riga** — costruire tutto il guscio non ha mosso un pixel sulle
altre 50 schermate. Checksum 556345,4052 → **559239,4052** (= +2894, il solo guscio nuovo).

⚠ **`ATTESI` e' salito a 204 nello STESSO commit in cui i frame sono nati**, e l'ordine e'
vincolato nei due versi: finche' i frame non c'erano il cancello doveva restare a 200 (alzarlo
prima lo avrebbe fatto fallire per sempre), e ora che ci sono deve essere 204 (lasciarlo a 200
lo fa fallire allo stesso modo).

## Giro 2 (05/09) — la pillola [4] Popover, a delta 0 alle quattro bande

Prima delle dodici. Scelta perche' e' la piu' piccola con contenuto vero (272 a lg, 6 istanze,
8 famiglie): serve a validare il ciclo di composizione prima di attaccare `GenericForm`, che ne
ha 342.

**Esito**: `.main-pills` **360 · 272 · 272 · 272**, il kit alla cifra; wrap **206/162**,
**152/108**; righe 54 · 120/60 · 120/60. Frame **1167 · 817 · 895 · 895**, cioe' i valori
predetti dall'aritmetica prima di scrivere. Cancello: 204 frame, quattro parti `ok: true`, zero
stantie, zero sbordi, e **una sola riga mossa per parte** — verificato patchando i baseline e
confrontando l'impronta con quella che il dump ha riportato.

**Fatti del kit da non ri-derivare** (`pills-light-popover.html`, DOM alle quattro larghezze):
la pillola ha **DUE `.main-pills-wrap`** — l'unica delle dodici (le altre undici ne hanno uno) —
il primo con l'intestazione e quattro `button.btn.btn-secondary`, il secondo con due
`a.btn.btn-secondary`. `.box-editable-area.mb-4` misura **30** (l'altezza dell'`h3`) e il
`margin-bottom: 8` dell'`h3` **collassa** col `mb-4` della box, che non ha ne' padding ne' bordo:
netto **24**, quindi riga 54. I sei bottoni sono `padding: 2px 24px`, `16/46` peso 600, raggio
30, fondo bianco, bordo 1px `#0047BB`, `margin-bottom: 8`, larghi
**143,81 · 143,75 · 174,02 · 154,45 · 258,48 · 392,92**. Il gap fra due bottoni adiacenti e'
**4,5** — il whitespace inline, non un margine. `h3.area-heading` e' la regola base dell'`h3`
(20/30 peso 600): `.area-heading` aggiunge **solo** `margin-top: 24 !important`
(`core.css:346`), che qui `mt-0` uccide, e il bianco sotto `.mode-dark` (`:213`).

**Il modello, e l'unico override dichiarato.** `main-pills` fonde il contenitore e il **wrap** in
un nodo solo, ed e' corretto per le undici pillole a un wrap. Con due wrap non lo e': il padding
del kit sta sul wrap, quindi due wrap fanno `2 × (24+24)` dove il nodo fuso ne fa uno. La
correzione **non e' un letterale**: si azzera il padding sull'istanza e si lega **lo stesso
token** (`component/card/default/panel-padding`, 16 xs / 24 sm+) sui due `main-pills-wrap`. E'
una rilocazione del carrier, non una sua perdita — e per giunta e' **piu' vicina al kit** del
modello fuso, perche' nel kit `.main-pills` un padding proprio non ce l'ha.

**Il margine fra due pillole ha due portatori, e nel kit cambia nodo con la banda.** In auto-layout
il margine fra due `.main-pills` e' l'`itemSpacing` di `#main`; quello dell'ULTIMA esce da `#main`
e nel kit si ferma sulla `col-sm-12` da sm (che galleggia, quindi e' un BFC) e sul `container` a xs
(dove la `col-sm-12` non galleggia). Ne' l'una ne' l'altro dipingono e il totale e' identico,
quindi il portatore e' la **col a tutte e quattro le bande**, legato a
`component/main-pills/margin-bottom` — un letterale per banda non avrebbe nessun cancello.
Verifica: `.content` = Σ pillole + 12 × mb + 40, che chiude alla cifra (v. sopra).

**Token nuovo**: `component/button/margin-bottom` = **8 costante**, alias di `spacing/1`, ancora
`core.css:9940` (`.btn`, regola base senza media query). ⚠ **Non** e' il gemello
`component/button/margin-top`, che vale 8 anche lui ma e' ancorato a
`.btn-container .btn:first-child:nth-last-child(1)` (`:9118`): *due ancore diverse che convergono
sullo stesso numero restano due token*. In auto-layout lo portano il `counterAxisSpacing` della
riga `WRAP` (fra le linee) e il suo `paddingBottom` (dopo l'ultima), che e' la stessa aritmetica
della `.row-fix` — un gap non si applica dopo l'ultimo figlio.

> **La verifica che vale non e' l'altezza: e' il punto in cui i bottoni vanno a capo.** A xs il
> contenuto e' 356 e il kit impila `[left, top]` e `[bottom, right]`; a sm ce ne stanno quattro in
> 670. Non ho scritto nessun numero di altezza — le righe sono uscite 120 e 60 da se', e con loro
> i wrap e la pillola. *Un totale si azzecca col valore sbagliato, un punto di andata a capo no.*

### Quattro trappole dell'API, e la prima e' nuova

> ⚠ **Impostare `characters` su un TEXT NON ANCORA APPESO e poi appenderlo in uno SLOT fa
> scartare l'intero append, senza errore.** Il primo tentativo ha risposto con l'id del TEXT e lo
> stile applicato; alla rilettura in chiamata pulita lo slot era **vuoto**. Appendendo PRIMA e
> scrivendo `characters` DOPO, tiene. Costo: un'ora e una diagnosi sbagliata («l'autorazione di
> uno slot annidato non e' supportata»), smentita interrogando il file — su `posteid` uno slot
> dentro uno slot e' autorato da mesi.

> ⚠ **Il primo `appendChild` che materializza uno slot VUOTO deve stare da solo nella sua
> chiamata.** La regola era scritta per gli slot con contenuto di default; vale anche senza. Nel
> primo tentativo la stessa chiamata creava l'istanza, i due wrap, le righe, i sei bottoni e il
> testo: **e' sopravvissuta solo l'istanza**, e tutto il contenuto dello slot e' stato annullato
> al commit — di nuovo senza errore. Con l'append nudo e da solo, lo slot si materializza e da
> li' in poi si riempie in blocco.

> ⚠ **`getNodeByIdAsync` su un id rigenerato NON risponde `null`: risponde un PROXY ALIASATO.**
> Dopo la materializzazione dello slot, undici id diversi raccolti dalla chiamata precedente
> hanno risposto **tutti lo stesso nodo** — nome, scatola e genitore della pillola — e uno di
> essi riportava perfino `type: 'TEXT'` con la geometria della pillola. Una lettura che si fida
> di quegli id produce numeri plausibili e falsi. *Dopo una scrittura che tocca uno slot, gli id
> non si riusano: si ri-cammina.*

> ⚠ **`setProperties` che cambia una VARIANTE scarta l'override di PADDING dell'istanza** — si
> aggiunge a quello di larghezza gia' documentato. Passando il clone a `breakpoint=sm` il padding
> e' tornato a 24/24/24/24 (col binding del componente) e i wrap sono usciti 670 invece di 718.
> Va ri-applicato dopo ogni switch, e va **verificato**: sul secondo e terzo clone era
> sopravvissuto, quindi non e' deterministico.

**La forma che regge, e che vale per le altre undici pillole**: (1) istanza della variante xs in
`#main`, padding azzerato; (2) `appendChild` del primo wrap, **da solo**; (3) tutto il resto del
wrap in una chiamata; (4) append nello slot annidato (`box-editable-area`), **da solo**, poi
`characters` e stile; (5) property dei bottoni; (6) secondo wrap; (7) clone verso sm, switch di
variante, **ri-applicazione del padding**; (8) clone da sm verso md e lg. Otto chiamate, di cui
due sono un append nudo.

## Giro 3 (05/09) — la pillola [1] Square controls, e la famiglia che nessuno aveva mai usato

Delta di pagina **+1374,50 / +551,625 / +604,355 / +691,855**, che e' la pillola del kit
(1358,50 / 527,63 / 572,36 / 659,86) **piu' il `margin-bottom` di `.main-pills`** (16 · 24 · 32 ·
32) alle quattro bande, alla cifra. Cancello: 204 frame, `ok: true`, zero stantie e zero sbordi,
e le quattro parti confrontate riga per riga col baseline — **quattro righe mosse su 204, e sono
le quattro di `ui-elements-form`**.

### Fatti del kit da non ri-derivare

`.square-control-button` (`core.css:5596-5640`): `width: 100%`, **`aspect-ratio: 4/3`** (`2/1`
con `.ratio-2-1`), `min-height: 100px`, radius 8, fondo `#F2F8FF`, **`color: #000`**, bordo 1px
`#D8D8D8` (**2px `#0047BB`** da spuntato), padding 8, `display: flex`. Icona **22x22** in alto a
sinistra del contenuto; etichetta in basso, che comincia **2px a destra** del bordo sinistro del
contenuto (`margin-left: -1.25rem` dopo un'icona da 22). Etichetta **16/24 Bold** — e' il
`label { font-weight: bold }` di Bootstrap sopra il corpo base — con `margin-bottom: 5px`.

Le cinque righe della pillola, in altezza: **38 · 76 · 132,5 · 297 · 781** a xs;
38 · 76 · 121,63 · 121 · 121 a sm; 38 · 76 · 162,88 · 122,23 · 123,25 a md; 38 · 76 · 200,38 ·
147,23 · 148,25 a lg. Riga 0 = `h3` 30 + `margin-bottom` 8; riga 1 = 24 (`margin-top` di
`.area-heading`) + `h4` 28 + 24 (il `mb-4` che collassa con gli 8 dell'`h4`). Larghezze dei
controlli: riga 2 **170 / 155,5 / 210,5 / 260,5**, riga 3 **170 / 98,33 / 134,98 / 168,33**,
riga 4 **356 / 149,5 / 204,5 / 254,5**; le altezze sono `larghezza x 0,75` (o `x 0,5`) col
pavimento a 100.

> ⚠ **`gx-3` mette `--bs-gutter-x` sulla riga E SU OGNI DISCENDENTE** (`.gx-3, .gx-3 *`,
> `core.css:7762`), quindi anche una riga **annidata** dentro una cella `gx-3` ha il gutter 16.
> Un modello che applica il gutter alla sola riga esterna sbaglia le annidate senza fallire.

> **`col-xs-*` galleggia sempre, `col-sm-*` solo da 768 — e qui decide dove finiscono i 5px del
> `margin-bottom` dell'etichetta.** Nelle righe 2 e 3 (celle `col-xs-*`) restano dentro la cella;
> nella riga 4 (`col-sm-*`, che a xs non galleggia) escono e collassano col `mt-3` successivo.
> Nessun numero di altezza e' stato scritto: le righe escono dai padding che nominano margini
> veri del kit, e le larghezze dei controlli dal `FILL` dentro righe col gutter del kit.

### La famiglia era sbagliata, e correggerla e' costato zero

`square-control` (`11753:16908`) aveva **zero istanze vive** su tutto il file — verificato con
`getInstancesAsync` **variante per variante** prima di scrivere — quindi la correzione non poteva
muovere niente. Portate tutte e quattro le varianti a: padding 8, `strokeAlign INSIDE` +
`strokesIncludedInLayout: true` (la ricetta della superficie), `minHeight: 100`,
`layoutMode: HORIZONTAL` con `itemSpacing: -20`, icona **22x22** (`resize(24,24)` +
`rescale(22/24)`), etichetta su `body/medium/bold` con `textAlignVertical: BOTTOM`, property
`Label` cablata su tutte e quattro. Le due varianti spuntate legano `strokeWeight` a
`stroke/strong`.

Due token, tutti e due al tier del componente: **`component/square-control/border-default`**
(rinominata da `square-control/border-default`, con l'ancora e la dichiarazione che `#D8D8D8` non
ha un primitivo) e **`component/square-control/label-color`** (alias di `color/black/0`, scopes
`['TEXT_FILL']`).

> ⚠ **CORREZIONE a `CLAUDE.md`: `#000` compare una volta sola in `core.css` — riga 5607 — ed E'
> testo di pagina**, il `color` di `.square-control-button`. La giustificazione scritta tre volte
> nelle passate sul «nero puro» («l'unica occorrenza non e' testo di pagina: e' il fondo di un
> segnaposto») e' **falsa**. Le conclusioni di quelle passate reggono lo stesso — quell'elemento
> rende su una pagina sola e in Figma non aveva istanze — ma reggevano per un'altra ragione, e
> una prova sbagliata che sostiene una conclusione giusta e' esattamente cio' che nessuno
> riapre. (`#000000` in `core.css`: zero occorrenze.)

### Il difetto grosso non era in nessuno dei nodi che stavo scrivendo

> ⚠ **Gli `appendChild` dentro lo SLOT di una `main-pills` ANNIDATA in `#main` non attecchiscono
> — e non falliscono.** La chiamata risponde con gli id, la geometria e' plausibile, e alla
> rilettura in chiamata pulita lo slot e' vuoto. Isolato con un controllo positivo: sullo slot
> del **popover** (stessa forma, stessa page) l'append fallisce allo stesso modo, mentre
> un'istanza di `main-pills` **appesa alla radice della page sandbox** accetta l'append e cresce
> a `94 = 60 + 32 + 2`. **La ricetta che regge: si costruisce la pillola in sandbox, e si sposta
> l'istanza finita dentro `#main`** — verificato che lo spostamento conserva il contenuto dello
> slot.

> ⚠ **Un nodo appeso e poi ri-risolto per id puo' rispondere l'ISTANZA che lo contiene.**
> `getNodeByIdAsync` sugli id degli orfani restituiva `19882:38`, cioe' la pillola: un albero
> ricorsivo, e la camminata BFS del cancello che sbatte contro il tetto dei 3000 nodi. E
> `remove()` si rifiuta («Removing this node is not allowed»): si sposta il nodo alla radice
> della page (`page.appendChild(n)`) e **poi** lo si rimuove.

> ⚠ **`figma.currentPage` non e' dove credi dopo una prova in sandbox.** Era rimasta «Cover», e i
> frame creati sono nati su un'altra page. Non era la causa dell'aliasing, ma e' un rischio vero:
> `setCurrentPageAsync` prima di ogni chiamata che crea nodi.

> ⚠ **`layoutAlign = 'MIN'|'CENTER'|'MAX'` e' un no-op silenzioso** — la scrittura passa e la
> rilettura da' `INHERIT`. Quindi **l'allineamento per figlio sull'asse counter non esiste**:
> l'`align-self: flex-end` dell'etichetta si modella con etichetta `FILL/FILL` +
> `textAlignVertical: 'BOTTOM'` dentro una riga `HORIZONTAL`, e la sovrapposizione icona/etichetta
> con `itemSpacing: -20`.

> **Il morsetto, ancora — e stavolta era la mia stessa `resize` a crearlo.** Tre controlli
> rendevano 279,22x100 invece di 170x127,5: `minWidth: 279,2157` (che `overriddenFields` **non
> elenca**) rendeva `FILL` inerte, e `resize()` aveva congelato la larghezza perche' il `FILL` era
> stato applicato **prima**. L'ordine che regge e' `minWidth = null` → `layoutSizingVertical =
> FIXED` → `resize` → `layoutSizingHorizontal = FILL` → **`minWidth = null` di nuovo**, perche'
> dopo la `resize` ricompare un `minWidth: 133,333` derivato. Confermato sul render: scatole
> 17..187 e 203..373, gap 16.

> ⚠ **`get_metadata` e `get_screenshot` rifiutano un nodo dentro uno slot dentro un'istanza**
> («invalid node selection»): lo scatto va fatto mentre la pillola e' ancora in sandbox, a
> livello di page. E un PNG 294x1024 di un frame da 390x1359 e' **ridotto**: si richiede con
> `maxDimension` piu' grande del naturale.

## Giro 4 (05/09) — la pillola [5] «Progress Bar»

Composta la terza delle dodici: **312 · 328 · 328 · 328**, il kit alla cifra, con
`ui-elements-form` da Σ 118052,06 a **116652,06** (−1400, cioè la somma dei quattro
contributi: 328 + 352 + 360 + 360, dove i 24/32 in più sono il `margin-bottom` di
`.main-pills`). Le altre 50 schermate **ferme riga per riga**: impronte
`4259267445 · 2838268455 · 4247149275 · 3516959112`, ricalcolate in Python e coincidenti
con quelle del gate.

**Fatti del kit da non ri-derivare** (`pills-light-genericform-bar.html`, DOM a
414·768·1024·1334, `scratchpad/uiform-p5.json`):

- pillola **312 · 328 · 328 · 328**; wrap padding 16 a xs e 24 da sm; il `fieldset` è
  **278 a tutte e quattro le bande** (padding 0, margin 0, e nessun `«form»` che lo
  avvolga), la `legend.sr-only` rende 1×1 assoluta.
- riga 0 = **54** = `h3` 30 + i 24 del `mb-4` della `.box-editable-area`, che **collassa**
  col `margin-bottom: 8` dell'`h3` — quindi 24, non 32.
- riga 1 = **224** = cella A (12 + 16 di `pb`) + cella B (7×12 + 6×16 + 16).
- `.progress` (`core.css:6521`): alta **12**, fondo `#eef0ff`, `margin-bottom: 16`; il
  raggio dichiarato è `0.25rem` ma **tutte e 14 le occorrenze del kit portano
  `progress-rounded`**, quindi il valore reso è sempre **24**.
- `.progress-bar` (`:6534`): fondo `#eedc00`, **`color: transparent`** (il testo non rende
  mai), `min-width: 1.25rem` = **20**; dentro `.progress-multiple` è
  `position: absolute; top:0; left:0; padding:0`.
- `.progress.progress-extra-content { margin-right: 60 }`; `.progress-bar-extra` sta a
  `left: calc(100% + 5px)` con `linear-gradient(to right, transparent 50%, #fff)`, raggio
  **4/0/0/4**, e il suo `::before` è **1×16 `#222427` a `left:-3px; top:-4px`**.

**Le correzioni di famiglia**, tutte a geometria invariata sulle quattro schermate che
consumano `layout=single` (`form-01`, `form-privacy`, `vol-01`, `cerca-spedizioni`):
raggio delle tre piste e degli item legato a **`component/progress/radius`** (8 → 24, alias
di `radius/3`); i quattro `kind=extra` portati a 4/0/0/4 con gli stop del gradiente a
`[{0.5, bianco α0}, {1, bianco α1}]`; il divisore riportato a 1×16 con il fill legato a
**`component/progress/divider-color`**. `overlap`, `overlap-extra` e `kind=extra` hanno
**zero consumatori di pagina**, quindi il costo era misurato prima di scrivere.

> **Il colore delle barre è EDITORIALE, e a dirlo è dove il kit lo scrive.** `#eedc00` è il
> default del CSS; gli altri quattro — `#458cfb`, `#0047bb`, `#fbcd45`, `#f0873c` — stanno
> in un attributo `style=` sul singolo `.progress-bar`. Quindi vanno come override di
> `fills` sull'istanza, con la ragione nel nome del nodo, non come valori di un asse.

> ⚠ **L'asse `tone` di `progress-bar-item` non ha nessuna ancora nel kit, e non è stato né
> esteso né «corretto».** `blue-light` e `blue-dark` rendono **identici** (`#0047bb`),
> `orange` vale `#df7400` contro il `#f0873c` del kit, e **tre dei cinque colori del kit
> non hanno un primitivo**. Correggerlo verso valori che il design system non ha sarebbe
> inventare una palette: riportato in `RESIDUI.md`.

> ⚠ **`setBoundVariableForPaint` RESTITUISCE il paint legato, non muta l'argomento.** Per
> due giri i segmenti blu hanno reso `#eedc00`: prima il legame della main sopravviveva e
> contava solo il colore grezzo, poi scrivendo il grezzo il legame continuava a leggere
> `feedback/background/accent`. La forma che regge è
> `const legato = figma.variables.setBoundVariableForPaint(base, 'color', TOK); n.fills = [legato];`
> — e la verifica va letta in una **chiamata pulita**, dove i sei sono usciti tutti su
> `color/interaction/default/background/enabled`.

> **Un vincolo `MAX` non ri-posiziona un figlio di slot quando l'istanza cambia larghezza.**
> Il segmento `extra` restava a `x = 301` a sm: la `x` va scritta esplicitamente (615), e le
> altre tre bande erano giuste solo perché le avevo scritte io. Si aggiunge alla nota gemella
> già scritta per `MAX` sulle altezze: il vincolo conserva un offset, non lo ricalcola.

> **Il `Track` usciva 335,16 invece di 296, e la causa era `SCALE`.** Su `overlap-extra` il
> kit tiene un `margin-right: 60` **fisso**, quindi la pista deve restare `larghezza − 60`;
> col vincolo `SCALE` la pista si scalava con l'istanza (965/1025 × 356). Corretto sulla main
> con `constraints = {horizontal:'STRETCH', vertical:'MIN'}` — i `constraints` non sono
> sovrascrivibili su un'istanza — e i segmenti a `MIN`/`MIN`/`MAX`.

> ⚠ **Gli id delle celle si invalidano dopo una scrittura dentro lo slot.**
> `TypeError: cannot read property 'appendChild' of null` su un id raccolto due chiamate
> prima: si ri-cammina dall'istanza
> (`inst.children.find(c => c.type === 'SLOT').children[1].children[0]`), non si riusa l'id.

> ⚠ **`ReferenceError` su una guardia scritta male è il verso GIUSTO in cui fallire.**
> `const n = righe = testo.split('\n').length` assegna a una variabile non dichiarata sotto
> strict mode: la chiamata è transazionale, quindi si è fermata **prima** di scrivere una
> sola colonna della tavola STATO.

> ⚠ **`getMainComponentAsync` per istanza su 102 frame va in timeout a 60 s.** Il censimento
> dei consumatori si fa con `getInstancesAsync` per variante — sapendo che sbaglia in
> entrambe le direzioni — incrociato col fatto kit-side che `.progress` sta su quattro slug
> soli.

## Giro 5 (05/09) — la pillola [3] «Modals»

Quarta delle dodici, e la più piccola: **308 · 256 · 256 · 256**, il kit alla cifra, con
Σ **116652,06 → 115472,06**. Le altre 50 schermate ferme **riga per riga** (impronte
`3423526916 · 3703643079 · 2425359428 · 954242199`).

**Fatti del kit da non ri-derivare** (`pills-light-genericform-modal.html`, DOM a
414·768·1024·1334, `scratchpad/uiform-p3.json`):

- riga 0 = **44** = `h2.area-heading.mt-0` (24/36 peso 700) + il suo `margin-bottom: 8`.
  ⚠ A xs la cella misura **36** e la riga 44 — il margine **esce**, perché sotto 768 la
  `col-sm-12` non galleggia; da sm la cella è 44 perché galleggia ed è un BFC.
- riga 1 = **78** = 24 (il `margin-top` dell'`h3`, che esce dalla `.box-editable-area`:
  nessun padding, nessun bordo) + 30 + 24 (il `mb-4` del box, che **collassa** col
  `margin-bottom: 8` dell'`h3`).
- riga 2 = **84 da sm** e **152 a xs**. Il `.btn-container.my-2.clearfix` è 68 = 8 (il
  `margin-top` del `.btn`) + 52 + 8 (il suo `margin-bottom`); il `my-2` sta fuori e porta
  la cella a 84. A xs i due bottoni non entrano in 356 e vanno a capo: due line box da 68,
  perché **i margini verticali di due inline-block non collassano**.
- bottoni: `.btn-primary` **176,69×52** (fondo `#0047bb`, testo e svg bianchi) e
  `.btn-secondary` **182,86×52** (fondo bianco, testo e svg `#0047bb`); padding 2/24,
  raggio 30, 16/46 peso 600, icona `052a-chat-m` 24×24 con `margin-right: 4`.

> **I due `.modal` non vanno in Figma, ed è una MISURA e non un'assunzione.** Sono
> **fratelli** del `.main-pills-wrap`, non figli, e al primo paint rendono `display: none`
> con altezza **0 su tutte e quattro le bande** — la sonda li interroga apposta. È la regola
> degli stati nascosti (28/08): la pagina d'esempio rende ciò che il kit rende al primo
> paint, e il modale la sua famiglia ce l'ha già su Overlay.

> **La ricetta del `.btn-container` non si è progettata: si è LETTA dai consumatori
> chiusi.** `a01 lg` porta `pad 24/8`, `gamma lg` `32/8`, `a01 xs` `8/16` — cioè
> `paddingTop = utility + 8 (il margin-top del .btn)` e
> `paddingBottom = 8 (il suo margin-bottom) + l'utility`, scritti **come override
> d'istanza**. Qui `my-2` dà 16/16 a ogni banda, e la cella resta nuda. *Prima di
> decidere dove mettere un margine, guarda dove lo mettono le schermate che sono già a
> Σ 0.*

> **Il 152 di xs è uscito da sé, e per questo vale più del 256.** Non è stato scritto
> nessun numero per quella banda: con `pad 16/16`, `WRAP` e `counterAxisSpacing 16` i due
> bottoni vanno a capo perché non entrano — `16 + 52 + 16 + 52 + 16`. *Un totale si
> azzecca col valore sbagliato; un punto di andata a capo no.*

> ⚠ **Il `paddingBottom` del `.button-group` porta `component/button/group/margin`, che è
> il margine del CONTAINER (8 a xs, 0 da sm) e non quello del `.btn`.** Sotto un frame
> pinnato `lg` il gruppo esce quindi **60** dove il kit dà 68, e sono gli otto pixel che
> ogni consumatore riscrive a mano. Non è stato corretto qui: è un giro di famiglia con
> 685 istanze — `RESIDUI.md` §35.

> ⚠ **Il `counterAxisSpacing` dello slot è 8 e il kit ne dà 16.** Censito sul kit (50
> pagine × 4 larghezze, `scratchpad/sonda-btn-container-linee.mjs`): **67 `.btn-container`
> con ≥2 bottoni su ≥2 linee**, ~16 nel **70 %** dei casi e ~8 nel **27 %**. Due
> popolazioni, quindi il discriminante va isolato prima di toccare la main: correggerla
> sistemerebbe il 70 % e romperebbe il 27 %. Override sull'istanza, con la ragione nel
> nome del nodo.

> ⚠ **Gli id delle celle si invalidano dopo una scrittura dentro lo slot — di nuovo, e
> l'errore è arrivato due chiamate dopo** (`cannot read property 'appendChild' of null`).
> La forma che regge è ri-camminare dalla pillola (`slot.children[2].children[0]`) invece
> di riusare l'id raccolto prima.

> **Un `createInstance()` seguito da `layoutSizingHorizontal = 'FILL'` lascia l'altezza
> CONGELATA**, e `overrides` lo dice (`height,name,width` sulla radice). Si sblocca con
> `layoutSizingVertical = 'HUG'` — e il gruppo è comunque uscito 60, che è la prova che
> quel 60 non era geometria stantia ma il modello.

> ⚠ **79 artefatti `__*.html` erano rimasti nel kit da sonde di GIRI PRECEDENTI**
> (`__bol`, `__col`, `__tile`, `__mot`, `__crd`), nessuno tracciato. Non erano della sonda
> di questo giro, che il `finally` l'ha ripulita: si accumulano da sessioni diverse e
> nessuno se ne accorge finché un censimento sul markup non li conta — e allora **ogni
> conteggio sul kit risulta gonfiato**, che è la trappola già pagata il 04/09 sulle
> etichette nascoste (132 contro 31).

## Che cosa resta

**Otto pillole su dodici.** Σ **115472,06** (era 116652,06; −1180, la somma dei quattro
contributi). L'ordine resta dalle piccole alle grandi, per costo di composizione: **[4] Popover**
è già fatta, quindi tocca alle medie — **[7] Liste** (1192, 50 istanze, 24 famiglie), **[6]
Summary** (1403, 66, 19), **[8] Message** (2998, 70, 18) — e infine le tre grandi:
**[10] Buttons - Light** (2612, 214, 13), **[9] OtherElements** (2932, 175, 40),
**[2] GenericForm - Table** (4541, 62, 16) e **[0] GenericForm** (6668, 342, 38).

⚠ **La domanda aperta del giro 2 e' chiusa**: `[1] Square controls` ha un solo wrap, quindi ha
verificato il modello **fuso** di `main-pills` — quello che le altre dieci useranno — mentre il
popover aveva verificato l'eccezione a due wrap. Il modello fuso regge: padding del wrap sul nodo
che dipinge, e la pillola esce alla misura del kit alle quattro bande.
