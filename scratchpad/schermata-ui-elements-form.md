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

⚠ **Rimisurate il 05/09 dopo i tagli kit-side** (`scratchpad/sonda-uiform-forma.mjs`, che a
differenza di `scatta_pagine.mjs` **non riscrive `kit-altezze.tsv`**). I numeri di prima —
40521,03 · 28874,72 · 28091,58 · 27561,06 — erano **precedenti al taglio di Modals e Popover** e
sono rimasti in questa tabella per un giro: la base in repo era gia' quella giusta, la tabella
del diario no. *Una tabella di fatti del kit e' una cache della misura, e diverge appena il kit
cambia sotto.*

| | xs 414 | sm 768 | md 1024 | lg 1334 |
|---|---:|---:|---:|---:|
| **documento** | **39821,03** | **28298,72** | **27499,58** | **26969,06** |
| header | 52 | 64 | 64 | 64 |
| main | 39504,03 | 28057,72 | 27258,58 | 26728,06 |
| footer | 265 | 177 | 177 | 177 |

E' **2,4 volte `scheda-default`** (16254 a xs), che era la piu' grande fino al 04/09.

## La forma: DUE blocchi `main > .content`, non tredici

Il `main` ha **due** figli a tutte e quattro le bande — l'hero (`#content-abstract`) e **un solo**
`.content` che contiene tutte e dieci le pillole. La guardia di forma (a) del cancello visivo
(«stesso numero di blocchi alle quattro bande») vale quindi con **2**, non con 13.

L'aritmetica del blocco chiude alla cifra alle quattro bande:

```
.content = Σ pillole + 10 × margin-bottom(.main-pills) + 40
                                    16 · 24 · 32 · 32     └ padding-bottom del .content
```

| | xs | sm | md | lg |
|---|---:|---:|---:|---:|
| hero (`#content-abstract`) | 434 | 240 | 310 | 310 |
| Σ pillole (10) | 38870,03 | 27537,72 | 26588,58 | 26058,06 |
| 10 × mb | 160 | 240 | 320 | 320 |
| padding-bottom | 40 | 40 | 40 | 40 |
| **`.content`** | **39070,03** | **27817,72** | **26948,58** | **26418,06** |

Il margine e' il gia' noto `component/main-pills/margin-bottom`; il `padding-bottom: 40` e' del
blocco. Il guscio da comporre e' quindi la ricetta gia' in uso sull'hero:
`.content` (pb 40) → `container` (padding legato a `tech/grid/margin`, i due morsetti) → `row` →
`col-sm-12` → `#main` → le dieci pillole.

## Le dieci pillole

⚠ **Sono DIECI**, dopo il taglio di **Modals** e **Popover** (decisione dell'utente, 05/09:
*«sono solo box per triggerarli»*) — eseguito su tutti e due i lati, in `tools/ssi_inline.py` e
sulla page. Le due restano in tabella barrate, perche' i giri 2 e 5 le hanno composte e la loro
misura resta valida: **cancellare le righe cancellerebbe la storia**, e il conto di 10 e' quello
che l'aritmetica del blocco verifica.

⚠ **Ed erano DODICI, non tredici.** L'include dell'autocomplete
(`pills-light-autocomplete-example`) e' dentro un commento HTML **insieme al suo `.main-pills`**:
`ui-elements-form.shtml:116-119` apre `<!-- div class="main-pills">` e chiude su `</div>  -->`,
con l'include interno scritto `< !-- #include … -- >` apposta perche' non chiuda il commento
esterno. Il DOM rendeva allora **12 figli di `#main`** (14 blocchi − 1 commentato − l'Iconset
tagliato); dopo il taglio di Modals e Popover ne rende **10**.
E' la **sesta volta** che *la regola dell'ancora vale sui commenti HTML*, e la prima in cui il
numero sbagliato stava in una voce di backlog.

| # | titolo (`.area-heading`) | xs | sm | md | lg | figli | classi distinte | istanze≈ | famiglie |
|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 0 | GenericForm | 9912,03 | 6896,13 | 6776,13 | **6668,13** | 718 | 72 | 342 | 38 |
| 1 | Square controls | 1358,50 | 527,63 | 572,36 | **659,86** | 100 | 19 | 14 | 1 |
| 2 | GenericForm - Table | 4948,27 | 4976,92 | 4632,77 | **4540,77** | 412 | 27 | 62 | 16 |
| ~~3~~ | ~~GenericForm - Modals~~ ✂ | ~~308~~ | ~~256~~ | ~~256~~ | ~~256~~ | 92 | 10 | 5 | 13 |
| ~~4~~ | ~~Popover~~ ✂ | ~~360~~ | ~~272~~ | ~~272~~ | ~~272~~ | 16 | 7 | 6 | 8 |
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

## Giro 6 (05/09) — la pillola [7] «Liste», e il censimento che diceva «0 consumatori»

Quinta delle dodici, e la piu' articolata finora: **1758,8 · 1335,6 · 1263,6 · 1191,6**
contro i 1758,75 · 1335,56 · 1263,56 · 1191,56 del kit, con **ogni cella al centesimo** e 29
stringhe identiche per banda. Σ **115472,06 → 109818,46**; le altre 50 schermate ferme riga
per riga (impronte `2580126894 · 3956710278 · 2696687554 · 2063287097`).

Un `fieldset` con UNA `.row` di nove celle `col-sm-12` che alternano intestazioni e blocchi
diversi — liste file, box-rack singoli, box-rack con bottone, e una griglia equalizzata di
quattro box. La sonda (`scratchpad/sonda-uiform-liste.mjs`) misura **ogni cella
separatamente**: le celle di una `.row` non hanno la stessa struttura, e un totale non dice
quale sia sbagliata.

**Fatti del kit da non ri-derivare** (`pills-light-genericform-list.html`, DOM a
414·768·1024·1334, `scratchpad/uiform-p7.json` e `uiform-p7-note.json`):

- celle a lg **38/60/137,59/60/313,19/60/181,59/60/231,19**, a md `…161,59…279,19`, a sm
  `…161,59/60/337,19/60/181,59/60/327,19`, a xs `30/28/315,19/28/385,19/56/233,59/28/492,78`;
- `.list-file li a` **16/24** con `padding: 3px 0 3px 35px` — i 35 sono il posto dell'icona
  (`background-position: left 2px`, `background-size: 24px`), blu `#0047bb` oppure
  **`#1a1c1e` sotto `.list-black`**, che cambia anche l'icona (`076a-description-m` invece di
  `-primary33`);
- `.note` e' **12/18 ls 0,6** e sta DENTRO l'`a`, quindi **eredita il colore del link**;
- `h3.area-heading.mt-0` 20/30 peso 600 margine 0/8; `h4.area-heading` 20/28 margine 24/8;
- `.list-file li` ha `margin-bottom: 17,6` tranne l'ultimo; i tre tipi di file (`pdf`, `doc`,
  `excel`) condividono lo **stesso glifo**: a distinguerli e' solo il colore, cioe' il tono;
- `.tag.tag-success` 133,69×24, padding 3/10, margine 8/16/8/8, fondo `#eff9ec`, raggio 16,
  icona 24×24 con `margin-right: 4`.

**Il kit ha DUE forme di `.box-rack` con `list-file`, e valgono per tutto il file:**

| | struttura | dove |
|---|---|---|
| **A** | `ul.list-file` › `li` › `.box-rack` › `.box-body` › `a` | pillola cella 8, `documentale` |
| **B** | `.box-rack` › `.box-body` › `ul.list-file` › `li` › `a` | pillola celle 3-4, `form-privacy`, `bacheca` |

Rendono identiche — in A l'icona e il rientro di 35 li da' il `li` esterno, in B quello
interno — ma la `<ul>` sta da due parti diverse. Il modello che le serve entrambe e' **uno
SLOT sul rack**: chi e' in forma B ci mette un `list`, chi e' in forma A un `list-item`.

**Correzioni di famiglia, tutte misurate contro il kit.** `list-item family=file`: `Content`
gap 4 → **0** (`li p { margin-bottom: 0 }`), `Meta` da `body/small/regular` a
**`body/extrasmall/regular`** e colore ri-legato alla stessa variabile della Label — le quattro
varianti da 54 a **48**, il valore del kit. `list-file`: padding e gap del componente da 40 a
**0** (`ul.list-file` ha `padding: 0`). `list-file-item`: `box-body` gap 8 → **11** (i 35 del
kit sono icona 24 + 11), il `tag-wrap` per i margini `m-2 me-3`, e l'asse **`breakpoint =
xs | sm-md-lg`** che mancava (`.box-rack.flex.flex-column.flex-sm-row`).

### ⚠ L'incidente: uno SLOT aggiunto a una main con SESSANTA consumatori

`box-message-rack-file` ha ricevuto il `Content` SLOT dopo un censimento che diceva **«0
consumatori»**. Ne ha **60**, su quattro schermate — `bacheca` 8, `documentale` 16,
`form-privacy` 12, `ui-elements-form` 24 — e **28 hanno perso il testo autorato**, prendendo
il default del nuovo slot. Il gate lo ha detto in dieci minuti: `documentale` xs **−84**,
`form-privacy` xs **−72** e sm **−24**, su due schermate **chiuse**.

> **Il censimento era falso per due ragioni indipendenti, ed e' la coppia a renderlo
> credibile.** `getInstancesAsync` non vede le istanze dentro uno SLOT (nota gia' scritta due
> volte in questo repo), e il predicato per NOME non le trova comunque: sulla pagina il layer
> si chiama `li list-file-pdf` e `box-rack box-cyan`, mai come il componente. Il censimento che
> regge cammina i 204 frame e confronta **`mainComponent.id`** — e costa una chiamata.

> **E' il disastro di `hero-intro` (02/09) ripetuto: aggiungere uno SLOT a una main con
> consumatori distrugge il loro contenuto autorato, e non c'e' undo.** La regola che avevo
> gia' scritto — *«il predicato non e' "questo nodo porta qualcosa?" ma "porta qualcosa su una
> qualunque delle sue ISTANZE?"»* — vale prima ancora: **quante istanze ha?**, con un metodo
> che le veda tutte.

> **Il contenuto si e' ricostruito dal KIT, che e' la sorgente migliore di quella persa.** Le
> quattro stringhe di `documentale` (`documentale.shtml:233-268`) e le tre di `form-privacy`
> (`form-privacy.shtml:105-205`), piu' `tone = neutral` (le due `ul` portano `.list-black`) e,
> **su `documentale` sola, lo stile a 14/20** — perche' li' la `ul` porta anche `fs-small`,
> mentre `form-privacy` no. *La stessa famiglia rende due corpi diversi, e a deciderlo e'
> un'utility del consumatore.*

> **Il difetto era invisibile a tre bande su quattro, e la ragione e' l'equalizzazione.** Su
> `documentale` i rack stanno in `.equalize-wrap-1`: da sm `doEqualize` scrive un `min-height`
> pari al massimo del gruppo, quindi un contenuto piu' corto non muove la scatola. A xs
> l'equalizzazione e' **spenta** e i −84 saltano fuori interi. *Un clamp che assorbe il difetto
> a tre bande su quattro e' la firma gia' pagata su `b04`: il difetto c'e' ovunque, e si vede
> dove il clamp non morde.*

> **La verifica che chiude non e' l'altezza: e' il numero di RIGHE.** Dopo il ripristino le
> etichette misurano 40/60/40/40 a xs e il kit da' `a` di 46/66/46/46 — i 6 pixel sono il
> `padding: 3px 0 3px` dell'`a`, che in Figma sta sull'item. Otto bande, ventotto rack, e ogni
> punto di andata a capo coincide col kit. *Un totale si azzecca col contenuto sbagliato; un
> punto di andata a capo no.*

> ⚠ **`Ricevuta 2` — il default che ha sovrascritto tutto — e' il testo VERO del kit su
> `bacheca`** (`bacheca.shtml`, due chip del tile). Per questo quelle otto istanze non si sono
> mosse ne' in altezza ne' in contenuto, e il gate non le ha segnalate: un default preso da un
> consumatore reale nasconde il danno che fa agli altri.

**Trappole del giro, tutte pagate.**

> **`setTextStyleIdAsync` va atteso.** Senza `await`, i cinque titoli sono rimasti al corpo di
> default e le celle uscivano 23/47 invece di 38/60.

> **I token di griglia risolvono al livello di PAGINA, non a quello della riga annidata.**
> `tech/grid/wrap/xs-1-sm-2` e `tech/grid/width/content/recipe/xs-12-sm-6` valgono tutti e due
> **558** (la `col-6` di pagina) e forzavano un rack per linea. Nella riga annidata il numero
> **si calcola**: `(ul − 24)/2` = 533 · 433 · 323, con la formula nel nome del nodo.

> **Clonando una variante orizzontale in una verticale, `primaryAxisAlignItems: SPACE_BETWEEN`
> resta e rende l'`itemSpacing` INERTE** — le xs uscivano 98/102 invece di 106/110. E il
> `layoutSizingVertical: 'FILL'` dei figli, ereditato dalla riga orizzontale, va riportato a
> `HUG`: *cambiare `layoutMode` reinterpreta il sizing dei figli*, quinta volta.

> **A xs i margini fra le celle collassati vivono nella RIGA**, non nelle celle: si scrivono
> come `paddingTop` della cella successiva (0/24/8/24/8/24/8/24/8), e la cella 8 ne chiede
> **16**, che sono 8 di gap piu' l'`mt-2` della sua `ul`, contenuto dalla `.row` interna.

## Giro 7 (05/09) — la pillola [6] «Summary», e le quattro forme di `.box-summary`

**2221,28 · 1521,28 · 1421,28 · 1403,28**, il kit alla cifra alle quattro bande, celle voce per
voce. Cancello: 204 frame, `ok: true`, zero stantie e zero sbordi, e le **quattro impronte
ricalcolate sul TSV in repo dopo aver sostituito la SOLA riga `ui-elements-form` coincidono con
quelle che Figma calcola dall'altro lato** (p0 1754249560 · p1 1883142970 · p2 663581702 ·
p3 3912516503) — cioe' nessun'altra riga si e' mossa. Delta di pagina **+2087,28 / +1545,28 /
+1453,28 / +1435,28**: da sm in giu' e' la pillola **piu' il `margin-bottom` di `.main-pills`**
(24 · 32 · 32), alla cifra.

E' l'unica delle dodici in cui `.box-summary` compare in **quattro forme** che non condividono
ne' padding ne' fondo, e le undici celle della `.row` alternano intestazioni, separatori e box.

### Fatti del kit da non ri-derivare

`hr.separator` (`core.css:4797-4807`) e' `border-bottom: 8px solid #f0f0f3` + `padding-bottom: 8`
→ **16**, `margin-bottom: 0`, e il `margin-top: 20` glielo da' il default `hr` di Bootstrap.
⚠ **Ha `clear`: a xs, dove non c'e' nessun float da schiarire, i 20 si vedono; da sm la
CLEARANCE se li mangia** e il gap prima del separatore e' **0**. E' il motivo per cui la stessa
cella vale 36 a xs e 16 da sm.

`.box-summary.box-receipt` (`:5722-5735`): bordo **1px dashed `#909194`**, `margin-bottom: 24`
(**16 a xs**, `:6697`), `.box-body` padding **24** (**16 a xs**, `:6694`), `hr` interno
tratteggiato con `margin: 16 0`. Contenuto: `h4.h5` 16/20 + `mb 8` + tre righe
`.flex.justify-content-between` da 20 + hr (16+1+16) + TOTALE 24 + nota `my-2` 12/18 — che va su
**3 righe a xs, 2 a sm·md, 1 a lg**, ed e' l'unica cosa che muove la scatola (215 · 197 · 197 ·
179 di contenuto).

`.box-summary` porta `margin-bottom: 16`: a xs **esce** dalla cella (che non galleggia) e
collassa col `margin-top: 20` del separatore che segue → si vede 20 e finisce nella cella del
separatore; **da sm resta dentro** la cella, che galleggia ed e' un BFC. Sull'ultima cella della
riga non esce mai, perche' `.row` ha il clearfix di Bootstrap.

`.box-summary.box-rack` ha padding **24** (**16 a xs**, `:6695`). Il `.box-wrap` di
`.box-bg.bg-config-01` ha `padding-right` **0 a xs** — li' l'icona di sfondo sta in basso a
destra (`background-position: right 16px bottom 16px`) e non ruba spazio orizzontale — e **118 da
sm**, dove sta in alto a destra.

La `.form-group` del summary e' **76**: `padding-bottom: 1.5rem` + `.label-like` 14/24 `block`
con `margin-bottom: 4` + `.form-control-static` 16/24. In Figma il `.summary-field` e' **52** e i
24 li porta il contenitore — gap della colonna, o `paddingBottom` della cella — perche' il kit
stesso li azzera con `pb-0`/`p-0 m-0` su altri consumatori.

La ripartizione delle colonne, per banda:

| | xs | sm | md | lg |
|---|---|---|---|---|
| box-summary riga 1 | tre `col-sm-4` impilate (356) | affiancate, **207,33** | 280,67 | 347,33 |
| rack-grey | impilate (324) | 622 · 299 · 299 | 842 · 409 · 409 | 1042 · 509 · 509 |
| rack-cyan | 332 · 332 · **243** (`col-xs-9`) | 528 · 252 · 252 | **233,33 x3** (`col-md-4`) | 300 x3 |
| receipt (`col-sm-10`) | piena | 554,33 | 737,66 | 904,33 |

### La stessa struttura, due distribuzioni — e la somma torna in tutte e due

A xs le celle del kit sono **30 · 921 · 16 · 30 · 249 · 16 · 30 · 245,64 · 16 · 60 · 261,64** e
la riga **2143,28**: la differenza sono i margini che **escono** dalle celle e collassano fra
loro. Da sm le celle galleggiano, i margini restano dentro, e la somma delle celle **e'** la
riga. Il modello Figma ripiega i margini nei padding, quindi a xs le celle valgono
**78 · 921 · 36 · 78 · 249 · 36 · 78 · 245,64 · 36 · 108 · 277,64** — stessa somma, altra
distribuzione — e da sm coincidono con quelle del kit.

> **Il clone verso sm non ha perso il contenuto dello slot, e la ragione si legge PRIMA di
> scrivere.** La trappola nota — *`setProperties` che cambia una variante con una property SLOT
> diversa svuota lo slot* — vale fra varianti che non la condividono. Qui `componentProperties`
> di due istanze di bande diverse porta lo **stesso** id (`Content#11765:0`): il debito delle
> property SLOT multiple di `main-pills` sta sull'asse `tone`, non su `breakpoint`. Un confronto
> di due righe evita di progettare il recupero del frame orfano.

> **Un difetto di sola larghezza dentro una scatola che torna: la riga del rack-cyan era 216 con
> figli da 308.** L'altezza usciva 277,64 — il valore del kit — perche' i campi non vanno a capo
> a nessuna delle due larghezze, quindi ne' le 204 altezze ne' le fasce ne' il diff a blocchi
> potevano vederlo. L'ha nominato la lettura della struttura: *un contenitore piu' stretto dei
> propri figli e' un difetto che non chiede il kit.*

> **E sotto c'era una variabile sbagliata a una banda sola.**
> `component/summary/box/bg-padding-right` valeva **24 a xs** dove il kit da' **0**: il numero
> era plausibile (24 e' il padding degli altri tre lati) e coerente con se stesso. A xs
> l'icona di sfondo cambia angolo, quindi la banda che la evita non serve — il valore giusto lo
> decide *dove sta l'icona*, non la simmetria col resto del padding.

> **In un `WRAP` la soglia e' `minWidth`, e la ripartizione del kit si esprime senza inventare
> numeri.** Le due righe dei rack hanno una cella piena e due mezze: `minWidth` = larghezza dello
> slot sulla prima (va da sola sulla linea) e meta' meno il gutter sulle altre due, che si
> dividono cio' che resta. A md il rack-cyan passa a tre `col-md-4` e le tre soglie diventano
> uguali: **nessuna variante nuova, tre numeri per banda**.

> **`counterAxisSpacing` e `paddingBottom` sono i due portatori del `row-fix`.** Il kit da' alla
> riga `margin-bottom: -16` e a ogni `.form-group` `padding-bottom: 24`: in Figma il 24 e' il
> **gap** (che non compare dopo l'ultima linea, come il margine negativo che lo cancella) e
> l'8 che resta e' il `paddingBottom`. Con quello la riga esce 213,64 a xs (tre campi impilati),
> 137,64 a sm (due linee) e 61,64 da md (una linea) — i tre valori del kit, senza scriverne
> nessuno.

## Giro 8 (05/09) — la pillola [8] «Message», e il limite dell'auto-layout sulle proporzioni

**Tre bande su quattro sono il kit alla cifra.** Resta **sm, a +48,02**, e la scomposizione lo
mette in **un blocco solo** — il secondo, «Box messages - Medium» — e dentro quello in **due box
su quattro**, gli unici che hanno una CTA accanto al testo. Il residuo ha una causa sola,
misurata e dichiarata nella descrizione del set.

| banda | kit | Figma | Δ | blocchi (kit ⇄ Figma) |
|---|---:|---:|---:|---|
| xs | 4904 | **4904** | **0** | 44 · 1766 · 1006 · 1042 · 506 · 506, tutti a delta 0 |
| sm | 3436,78 | 3484,8 | **+48,02** | solo il blocco 2: 718 ⇄ **766** |
| md | 3226,38 | **3226,4** | **+0,02** | tutti a delta 0 (il float del `fieldset`) |
| lg | 2998,38 | **2998,4** | **+0,02** | tutti a delta 0 |

I blocchi composti in questo giro sono il **3** («Small», tre box senza CTA) e i **4-5**, che
sono la stessa `.box-messages-standing` due volte. I primi due — Large e Medium — venivano dal
giro precedente.

### Il box standing, costruito senza scrivere un'altezza

Quattro e cinque sono nati da frame grezzi e sono usciti **498** con testa 30, corpo 460, `ul`
320, voci `[80, 40, 60, 40, 40, 60]` e `p` 140: i numeri del kit voce per voce, **senza che ne
sia stato scritto uno**. È la verifica più forte disponibile — un totale si azzecca col valore
sbagliato, sei altezze di voce diverse no.

**Fatti del kit da non ri-derivare.** `.box-messages-standing :is(h1,h2,h3,h4,h5,h6)` è
`font-size: 0.875rem` (`core.css:11456`), quindi la testa del box standing è **14/24** e non la
rampa `h3`; `.box-advice a` è `text-decoration: underline` (`core.css:160`), quindi i link
inline del corpo sono sottolineati **per la classe del box**, non per una utility. E i bottoni
di tutti e quattro i box medium sono `<button class="btn btn-xs btn-primary" type="button">`
**senza icona**: 142,84×36.

> ⚠ **`clone()` copia `explicitVariableModes`, e un clone verso un'altra banda si porta dietro
> il modo della banda di partenza.** I tre cloni della pillola avevano il pin `Responsive=xs`:
> il padding del wrap restava **16 invece di 24** e ogni larghezza di contenuto usciva 16 troppo
> larga. Il difetto non è del clone in sé — è che il pin *sopravvive* a uno spostamento che
> cambia il contesto. Tolti **tutti e 20** i pin ridondanti delle pillole della page: **solo i
> tre cloni si sono mossi**, che è insieme la correzione e la prova che gli altri diciassette
> ripetevano il modo che il frame di banda già dichiara (la classe già chiusa il 14/08, qui in
> forma di *effetto collaterale del clone*).

> **Il default di una property è indistinguibile da una scelta — ottava volta.** I bottoni dei
> box medium portavano `Has Icon: true` (171 di larghezza) dove il kit non ha nessuna icona
> (142,84). Corretto sulle 12 varianti CTA delle main, insieme a `Is Link=false`, perché il kit
> scrive `<button type="button">`.

> **Un `button-group` `FIXED` alla larghezza della variante va a capo dove il kit non lo fa.** Il
> gruppo era 241 in una colonna più stretta: a sm+ i due bottoni si impilavano e il gruppo usciva
> **84 invece di 52**. Portato a `FILL`, e il `paddingBottom` dello slot `Corpo` — che era un
> letterale 8 — legato a `component/button/group/margin` (8 a xs, 0 da sm). Poi rimesso l'8 come
> **override d'istanza sul gruppo**, perché lì il `.btn` porta comunque il proprio
> `margin-bottom` costante: la ragione sta nel nome del nodo, altrimenti si legge come un
> letterale di ritorno.

### Il residuo: Figma divide lo spazio LIBERO, Bootstrap divide la RIGA

Le due colonne del box medium sono `col-xs-12 col-sm-8 col-md-9` e `col-xs-12 col-sm-4
col-md-3`. Misurate:

| banda | riga | kit txt ⇄ col | Figma txt ⇄ col | Δ | costo in altezza |
|---|---:|---|---|---:|---:|
| sm | 580 | 386,67 ⇄ 193,33 | **378,67 ⇄ 201,33** | −8 / +8 | **+48** |
| md | 800 | 600 ⇄ 200 | **588 ⇄ 212** | −12 / +12 | 0 |
| lg | 1000 | 750 ⇄ 250 | **738 ⇄ 262** | −12 / +12 | 0 |

> **`layoutGrow` non ripartisce la riga: ripartisce lo spazio LIBERO sopra la base huggata di
> ogni figlio.** La base del testo è la sua larghezza minima, quella della colonna è il bottone
> (143) più il gutter (24) = **167**. La ripartizione sarebbe esatta se e solo se le due basi
> stessero già nel rapporto delle colonne (501:167 a md, 334:167 a sm): il termine costante che
> ne resta non lo cancella nessuna scelta di pesi. `minWidth` **non sposta la base** — provato,
> con la rilettura in **chiamata pulita**, perché nella stessa chiamata della scrittura la
> risposta era un falso «nessun effetto»; `width` e `minWidth` non si scrivono dentro un'istanza;
> e i sei consumatori hanno **quattro larghezze di riga diverse** (800, 850, 856, 1000), quindi
> nemmeno una variabile per modo può portarlo. È lo stesso limite di sistema già documentato per
> `.building-blocks/table/row`.

> **A pagare non è l'ampiezza del difetto, è il punto di rottura — e le due cose vanno in
> direzioni opposte.** Lo scarto è **più piccolo a sm** (−8) e **più grande a md e lg** (−12),
> ma costa 48 pixel a sm e **zero** alle altre due: là il paragrafo, pur avendo 12px in meno,
> va a capo esattamente dove va a capo nel kit. *Un difetto di larghezza produce un'altezza solo
> quando attraversa un punto di rottura, e quale banda lo attraversi non si deduce dal numero.*

> ⚠ **E la prima diagnosi accusava lg, perché era costruita su una lettura STANTIA.** Letti in
> chiamata pulita ma **senza aver ricalcolato i discendenti**, il blocco 2 a lg dava 654 e i suoi
> box 106/154/98/74 — cioè i numeri di prima che le larghezze fossero corrette. `absoluteBoundingBox`
> forza il ricalcolo **del nodo che interroghi, non dei suoi figli**: ci avevo scritto sopra un
> «+44,02 a lg» completo di causa, e la causa era plausibile. L'ha smentito il cancello, che
> ricalcola fino alle foglie per costruzione: la riga di `ui-elements-form` è cresciuta di
> **3030,4 e non di 3074,4**, cioè esattamente 44 in meno di quanto la mia misura prevedeva.
> *La regola «una verifica letta subito dopo una scrittura è stantia» vale anche quando la
> lettura ACCUSA invece di assolvere — e il numero che non torna è il solo modo di accorgersene.*

## Le due pillole Buttons: il kit misurato (05/09) — `scratchpad/uiform-btn.json`

Base per i giri [10] e [11]. Sonda `scratchpad/sonda-uiform-btn.mjs`, quattro larghezze; **non
ri-derivare**. ⚠ Non usa `scatta_pagine.mjs`, che riscriverebbe `kit-altezze.tsv`.

Altezze: **Light 4476 · 2484 · 2612 · 2612**, **Dark 4756 · 2668 · 2724 · 2724**. Le due pillole
sono lo **stesso file** a meno di tre righe — il titolo, due `«p»` di prosa che il dark aggiunge
dopo l'h3, e un h4 rinominato («Buttons Href responsive **globali**»). 52 figli il light, 54 il
dark; **17 sezioni, 34 righe, 102 bottoni** ciascuna.

### La forma: CINQUE colonne, e due sono `col-sm-6`

È questo a spiegare le altezze non monotone (4476 a xs → **2484** a sm → 2612 da md): le ultime
due colonne si **affiancano da sm**.

| col | classe | contenuto | h xs · sm · md · lg |
|---:|---|---|---|
| 0 | `col-sm-12` | l'`h3` del titolo | 30 · 38 · 38 · 38 |
| 1 | `col-sm-12` | sezioni 1-4 (Buttons, responsive, Href, Href responsive) | 1208 · 760 · 824 · 824 |
| 2 | `col-sm-12` | sezioni 5-9 (icon, icon Href, icon Href resp., xs, xs href) | 1756 · 932 · 964 · 964 |
| 3 | `col-sm-6` | sezioni 10-13 (cta Href · resp. · xs · xxs) | 672 · 704 · 736 · 736 |
| 4 | `col-sm-6` | sezioni 14-17 (cta · resp. · xs · xxs) | 672 · 704 · 736 · 736 |

### `col-sm-*` galleggia solo da 768, e la stessa colonna ha DUE comportamenti

Misurato sul reso, per ogni colonna, quanto spazio c'è fra il suo bordo e il primo/ultimo figlio:

| | sopra | sotto | gap fra due colonne |
|---|---:|---:|---:|
| **xs** | **0** | **0** | **24** |
| **sm · md · lg** | **24** (0 su col0) | **8** | **0** |

A xs le colonne **non galleggiano**, quindi il `margin-top: 24` del primo `h4` e il
`margin-bottom: 8` dell'ultimo `.btn-container` **escono** e collassano fra una colonna e
l'altra a `max(8, 24) = 24`; da sm le colonne sono BFC e se li tengono dentro. È la stessa regola
già scritta per l'hero e per `.col-sm-12` in generale, qui con **entrambi** i regimi visibili
nella stessa pillola.

**Il modello Figma che chiude a tutte e quattro le bande**, e non chiede nessun numero nuovo:

```
wrap        padding  16/24 sopra (component/card/default/panel-padding)  ·  24 sotto COSTANTE
colonne     paddingTop 0 a xs / 24 da sm   (0 sempre su col0: l'h3 ha mt-0)
            paddingBottom 0 a xs / 8 da sm
row         counterAxisSpacing 24 a xs / 0 da sm      itemSpacing 0, gutter nel padding 12/12
```

Verifica: xs `16 + 4338 + 4×24 + 24 = 4474`; sm `24 + 2434 + 24 = 2482`; md e lg
`24 + 2562 + 24 = 2610` — il wrap alla cifra, e la pillola è wrap + 2 di bordo.

⚠ **Il 24 di `paddingBottom` del wrap è lo stesso numero per due ragioni diverse**: a xs è
`16 di padding + 8 di margine che esce`, da sm è il padding e basta. Coincidono, e vanno
dichiarati, altrimenti il primo che lo lega a `panel-padding` (16/24) rompe xs di 8.

### Le 17 sezioni, e i tre assi che il kit esercita

Ogni sezione è `h4.area-heading` (28 alto, `margin: 24 0 8`) più **due** `.btn-container
btn-container-left my-2 clearfix`, che differiscono per il solo stato **disabilitato** — e ⚠ il
kit lo scrive in due modi: attributo `disabled` sui `«button»`, **classe** `.disabled` sugli
`«a»`. Sulla riga dei `«button»` le classi delle due righe sono quindi **identiche**, e la
seconda è comunque quella disabilitata.

| sezione | 414 | 768 | 1024 | 1334 |
|---|---|---|---|---|
| Buttons · Href | 52 | 52 | 52 | 52 |
| **responsive** (4 sezioni) | **36** | **36** | **52** | **52** |
| xs · xs href | 36 | 36 | 36 | 36 |
| cta · cta Href | 52 | 52 | 52 | 52 |
| **cta responsive** | **36** | **36** | **52** | **52** |
| cta xs · **cta xxs** | 30 | 30 | 30 | 30 |

`btn-responsive` è esattamente `component/button/group/responsive-size` (36 a xs·sm, 52 da md),
che il file ha già: **una istanza sola serve tutte e quattro le bande.**

⚠ **`btn-xs` e `btn-xxs` su un cta rendono IDENTICI** — 30×30 alle quattro bande — perché
`core.css:10019-10021` li dichiara **nello stesso blocco** (`padding: 0.125rem`). Fuori dal cta
sarebbero diversi (`btn-xs` è `2px 20px` / interlinea 30, `btn-xxs` `2px` / 20), ma nel kit
`btn-xxs` **compare solo su un cta** e solo in queste due vetrine: la sua regola base non rende
mai. In Figma **non chiedono due varianti**.

Altre misure: l'icona aggiunge **28** alla larghezza (24 di glifo + 4 di gap); l'altezza della
riga è la formula già misurata — `8 + btn + 8`, quindi **68 · 52 · 46** per bottoni da 52 · 36 ·
30 — e a xs, dove tre bottoni non stanno in 356, la riga va a capo e diventa `8 + 52 + 16 + 52 +
8 = 136` a due linee e **204** a tre, col 16 fra le linee che è la stessa coppia di margini.

⚠ La pillola dark porta il fondo blu come **stile inline** (`style="background-color:#0047bb"`
su `.main-pills.mode-dark`, `ui-elements-form.shtml:168`): è editoriale per istanza, non un
token del componente.

## Giro 9 (05/09) — la pillola [10] «Buttons - Light», 204 istanze in 34 righe

**4476 · 2484 · 2612 · 2612**, il kit alla cifra alle quattro bande, colonna per colonna:
lg `38/824/964/736/736`, md uguale, sm `38/760/932/704/704`, xs `30/1208/1756/672/672`.
Cancello: **204 righe, 4 mosse**, e sono le quattro di questa schermata — delta
`4492 · 2508 · 2644 · 2644`, cioè la pillola più il suo `margin-bottom` per banda
(16 · 24 · 32 · 32). Impronte `4246073387 · 3346462414 · 1573993517 · 3458711067`, zero
stantie, zero sbordi, `frameTotali: 204`.

> **Il modello per banda non chiede nessun numero nuovo, e la verifica è che i due regimi di
> `col-sm-*` escano da soli.** A xs le colonne non galleggiano: `paddingTop 0`,
> `paddingBottom 0`, e i margini che escono diventano il `counterAxisSpacing 24` della riga.
> Da sm sono BFC: `24/8` dentro ogni colonna e `counterAxisSpacing 0`. Un unico insieme di
> valori, due comportamenti, e le altezze si chiudono senza scrivere un'altezza.

> **La trappola documentata NON ha morso, e va detto quanto la nota che la dichiara.** Questo
> file scrive che «un alias su una property VARIANTE fa tornare le altre property al default
> del set agli altri modi»: clonando le istanze dalla variante risolta a lg e leggendo
> `componentProperties` alle quattro bande, **etichette, `Has Icon`, `Is Link` e `Icon Type`
> sopravvivono**. Con quella nota per buona avrei realizzato una variante letterale per banda,
> e a xs le sezioni 2 (`btn-responsive`) e 7 (`btn-xs`) sarebbero diventate
> **indistinguibili** — cioè il modello avrebbe perso l'informazione che sono due cose diverse.
> *Una trappola scritta in un diario è una misura datata: si riprova nel proprio caso.*

**Il buco di famiglia trovato componendo.** `.btn-cta` ha **tre** taglie nel kit — 52, 36
(`btn-responsive`) e 30 (`btn-xs`/`btn-xxs`, che su un cta rendono identici) — e `button-icon`
ne aveva **due**. Costruito `Size=responsive` (12 varianti, 36×36, padding interno 3) più
`component/button/icon/responsive-size`, con le ancore nella descrizione del set. Senza,
le sezioni 11 e 15 non erano esprimibili con una istanza sola.

> ⚠ **`button-icon` non ha una property `Icon Type`**: il glifo si cambia con `swapComponent`
> sull'istanza annidata (`wrap/wrap/<icona>`), 48 swap a lg. E il default di `Icon Type` sulle
> famiglie che ce l'hanno è `dettaglio/019a-plus-m`, non la freccia: va scritto esplicitamente
> (`16797:606`, `base/001b-arrow-forward-m`).

> ⚠ **Il `paddingBottom` di `.button-group` è legato a `component/button/group/margin`** (8 a
> xs, 0 da sm), che è il margine del **contenitore**, non del `.btn`: il gruppo usciva 60 dove
> il kit dà 68. Il portatore giusto è `component/button/margin-bottom` = 8, legato
> sull'istanza — è la voce §35 di `RESIDUI.md`, e qui è la prima volta che il difetto si
> manifesta come un numero invece che come una nota.

> **Creare un button-group dentro un'istanza annidata rigenera gli id dei fratelli**, quindi
> gli id dei 17 `gruppo` raccolti nella chiamata dello scheletro erano **stantii** alla
> chiamata successiva (`cannot read property 'children' of null`). Il costruttore risolve
> tutto **camminando** — `#main` → pillola per nome → slot → `row` → `columns[c].children[i]`
> — invece di indicizzare per id. E dopo aver tolto i figli ereditati dallo slot, i
> riferimenti si riprendono **freschi** (`slot.children.slice()`), mai quelli di prima.

⚠ **Difetto del kit trovato componendo** (`CENSIMENTO.md`): la prima riga della sezione
«Buttons icon» scrive **`defaultbutton`** senza spazio (`pills-light-genericform-btn.html`).
Riprodotto per fedeltà.

## Giro 10 (05/09) — la pillola [11] «Buttons - Dark», e i 144 neri puri che avevo appena scritto io

**4756 · 2668 · 2724 · 2724**, il kit alla cifra alle quattro bande **al primo colpo**, colonna
0 compresa (310 · 222 · 150 · 150). Cancello: **204 righe, 4 mosse**, e le quattro impronte
coincidono **esattamente** con quelle predette prima di eseguire il dump
(`3910328423 · 648609477 · 1978689714 · 1887442409`). Σ **76159,74 → 63183,74**.

> **La Dark è la Light meno tre righe di markup, quindi si CLONA — e il clone conserva tutto.**
> Il diff whitespace-insensitive dei due include dà: il titolo, due `«p»` di prosa che il dark
> aggiunge dopo l'h3, e un h4 rinominato. Verificato sul clone: **34 button-group e 17 h4 per
> banda**, altezze identiche, contenuto autorato dello slot intatto. L'unica differenza
> geometrica è la **colonna 0** — 310/222/150/150 invece di 30/38/38/38 — e le altre quattro
> colonne sono identiche alla cifra. *Prima di ricomporre una vetrina gemella, misura di quanto
> differisce: qui il lavoro vero erano due paragrafi.*

> **Il modo `Theme = dark` porta i sei colori dei bottoni senza costruire niente**, e combaciano
> col kit uno per uno: primary `#FFF` su testo `#0047BB`, secondary trasparente con testo e
> bordo bianchi, default trasparente, e i tre disabilitati `#E2E2E6`/`#909194`/bianco. ⚠ Due dei
> sei sembravano sbagliati finché la funzione di lettura non ha stampato l'**alpha**:
> `interaction/background-secondary` e `border/transparent` risolvono `rgba(255,255,255,**0**)`,
> cioè bianco trasparente, e un `hex()` che ignora il quarto canale li legge come `#FFFFFF`
> pieno. *Su un tema scuro, una lettura di colore senza alpha accusa i due token che il tema
> esiste per rendere invisibili.*

**Il fondo blu è un semantico che già c'era.** Il kit lo scrive **inline**
(`style="background-color:#0047bb"` su `.main-pills.mode-dark`, `ui-elements-form.shtml:168`),
cioè editoriale per pagina; in Figma il ruolo esiste — **`color/display/surface/brand-secondary`**,
alias del pantone 2728-C, `#0047BB` — e non è né un'interazione né un feedback. Legato lì invece
che scritto letterale: è il precedente della `progress-bar` di `cerca-spedizioni`, colorata
inline nel markup e ri-legata al semantico col ruolo giusto.

### I 144 TEXT neri puri, e la classe che torna per la quinta volta

Il censimento dei TEXT **autorati** delle due pillole (h3 + 17 h4 × 2 pillole × 4 bande = 36 per
banda) dice **144 su 144 con un fill `#000000` non legato**. Non è un difetto ereditato: l'ho
introdotto io componendo la Light nel giro precedente, e il clone l'ha propagato.

> **La correzione giusta non era «metti `#1A1C1E`»: era legare `Theme/text`**, che risolve
> `#1A1C1E` in light e `#FFFFFF` in dark. Una scrittura sola serve tutte e due le pillole, e la
> Dark è diventata corretta **per costruzione** invece che per una seconda passata. Nel kit è
> letteralmente lo stesso meccanismo: `.area-heading` non dichiara nessun colore
> (`core.css:346` porta solo il `margin-top`), lo eredita dal `body`, e
> `body .mode-dark .area-heading` (`:213`) lo porta a `#fff`.

> ⚠ **E il grezzo va scritto col valore risolto NEL CONTESTO del nodo prima di legare**, perché
> è il grezzo che rende: `tok.resolveForConsumer(n)` dà `#1A1C1E` sui nodi della Light e
> `#FFFFFF` su quelli della Dark, e senza quel passaggio la Light sarebbe rimasta nera con ogni
> lettura dell'API a dire che era a posto.

> **Il cancello non si è mosso di un pixel su 144 legami di colore**, ed è la prova che serviva:
> *un colore non impagina*, quindi la stessa passata che chiude una classe di difetti invisibile
> alle tre misure del ciclo è anche quella che nessuna delle tre poteva trovare.

> ⚠ **Il predicato «entra nelle istanze solo per raggiungere gli SLOT» va scritto, non
> ricordato.** La prima corsa del censimento si fermava su `INSTANCE` e ha risposto **zero TEXT**
> su quattro bande — che si legge come «non c'è niente da correggere», mentre il contenuto sta
> dentro lo slot `Content` di `main-pills`, cioè *dentro* un'istanza. È la trappola di `findAll`
> sugli SLOT, in versione scritta a mano.

**I due paragrafi, e la verifica che vale più dell'altezza.** `«p»` 16/24 regular con tre e due
`«strong»` a peso 700, e un `«br»` nel primo — portato con **U+2028**, che non è un paragrafo e
quindi non attiva il `paragraphSpacing: 8` dello stile. Le altezze escono **144/120 · 96/72 ·
48/48 · 48/48**, cioè 6+5 righe a xs, 4+3 a sm, 2+2 da md: *un'altezza si azzecca col valore
sbagliato, un punto di andata a capo no.* ⚠ In `p1` la stringa `'.btn-xs'` compare **due volte**
e solo la prima è in grassetto: la ricerca dei range parte dall'indice dopo la frase precedente,
mai dall'inizio.

## Che cosa resta

**Sette pillole su dieci.** Σ **63183,74** contro il kit — `classifica.py --form`, cioè la
**distanza** dal kit e non la somma delle pillole mancanti: comprende anche i loro
`margin-bottom`, che oggi non ci sono. ⚠ È la quantità che lo strumento produce, ed è quella da
citare: la somma delle altezze delle tre pillole che restano fa **62621,97**, e le due sono state
scambiate più volte in questo diario. L'ordine resta dalle piccole alle grandi, per costo di
composizione: **[9] OtherElements** (2932, 175 istanze, 40 famiglie), **[2] GenericForm - Table**
(4541, 62, 16) e infine **[0] GenericForm** (6668, 342, 38). Poi il riordino di `#main`
nell'ordine del kit — Buttons-Light e Dark sono la [10] e la [11] di 12 — e la tavola `STATO` con
`tools/gate/tavola_stato.py`.

⚠ **La domanda aperta del giro 2 e' chiusa**: `[1] Square controls` ha un solo wrap, quindi ha
verificato il modello **fuso** di `main-pills` — quello che le altre dieci useranno — mentre il
popover aveva verificato l'eccezione a due wrap. Il modello fuso regge: padding del wrap sul nodo
che dipinge, e la pillola esce alla misura del kit alle quattro bande.

⚠ **Aperte dal giro 6**, con la misura (v. `RESIDUI.md`): la duplicazione fra `list family=file`
e `list-file` — modellano tutte e due `ul.list-file`, tutte e due con `Items:SLOT` e gap 17,6;
la famiglia `.box-rack`, dove tre famiglie Figma modellano specializzazioni e manca il
contenitore generico; `list-file-item action=delete, breakpoint=xs`, costruita nella struttura
ma **col contenuto non misurato** (da verificare nel giro `[0] GenericForm`); e la larghezza
128 del tag `status=downloaded` contro i 133,69 del kit.

⚠ **Aperte dal giro 7**: `.summary-field` non sa portare l'icona a occhio che il kit mette
**inline** dentro `.form-control-static` del campo Password — modellata come `paddingBottom`
di 1,64 con la ragione nel nome del nodo; le quattro property `Content` di `box-summary`, che
sono il debito noto di `createSlot()`; e il segnaposto dell'icona di sfondo del rack-cyan
(`ico-pin@2x.png` 70x86, resa **52,09x64 a right 24 top 24** da sm e **56x68,8 a right 16
bottom 16** a xs), il cui ANCORAGGIO cambia banda — quindi non e' un nodo assoluto con un
vincolo solo.

⚠ **Aperte dal giro 8**: la ripartizione delle due colonne del box medium (v. `RESIDUI.md` §43 — è
un limite di sistema dell'auto-layout, non un valore da ritarare), e `.box-messages-standing` (§44),
che **non ha una famiglia Figma** ed e' stata composta con frame grezzi: i due box sono l'unico
consumatore in tutto il kit, quindi costruire una famiglia per uno solo e' la decisione che
`cerca-risultati-luoghi` aveva gia' misurato — si fa se e solo se il guscio non esiste gia'.

---

## Giro 10 — il blocco 2 di `[9] OtherElements`: «Box rack (personalizzabili)»

**511,64 · 423,64 · 295,64 · 295,64** contro i 511,6406 · 423,6406 · 295,6406 · 295,6406 del
kit — il kit al centesimo alle quattro bande. Le altre **203 righe del gate identiche riga per
riga** (quattro parti `ok: true`, zero stantie, zero sbordi); Σ della schermata **52 171 →
50 644,72**. Sonda: `scratchpad/__sonda_oe2.mjs`, dati in `/tmp/claude-0/oe2.json`.

### Che cosa contiene il blocco

`h3.area-heading` + un `.box-rack` **informativo** (forma A) + tre `.box-rack` **carta di
pagamento** (forma B), che nel kit sono `col-sm-6 col-md-4`, cioè **una per linea a xs, due a
sm, tre da md**.

**Fatti del kit da non ri-derivare** (DOM a 414 · 768 · 1024 · 1334):

| | valore |
|---|---|
| `fieldset.separator` | `padding-bottom: 8` + `border-bottom: 8` → **+16** sotto la riga |
| `h3.area-heading` | `margin: 24 0 8`; l'8 **collassa** col `mb-4` (24) del `.box-editable-area` → contributo **24 + 30 + 24** |
| il margine dell'`h3` **non esce dalla `.row`** | la `.row` ha il clearfix `::before` di Bootstrap, che blocca il collasso — per questo la prima `col` parte 24 dopo la riga |
| forma A (`mb-3 gap-3`) | padding **16** costante, gap 16, raggio 8, fondo `#F2F8FF`; **113,64 a xs**, 57,64 da sm |
| forma B (`my-3 py-3 py-sm-4 gap-3`) | padding **16 a xs / 24 da sm** → **80 a xs, 96 da sm**; icona in uno `span.icon-48` 48×48 centrato |
| i `my-3` di due carte adiacenti | **collassano a xs** (la `col-sm-6` non galleggia) e **non collassano da sm** |
| celle | 356 · 323 · 280,67 · 347,33, gutter 24 |

### Il modello, e perché le celle sono `FIXED`

`row` verticale con dentro tre gruppi: le due `col-sm-12` piene e una `row-group` in
**`HORIZONTAL` + `WRAP`** per le tre carte. Le celle sono **`FIXED` per banda**, non `FILL`:
in un `WRAP` Figma distribuisce lo spazio della linea fra i suoi figli, quindi la terza carta —
sola sulla seconda linea a sm — uscirebbe **670 invece di 323**. È il caso già censito in cui
*«`FILL` è sbagliato per costruzione»*, e il numero che si scrive è quello del kit.

Il margin collapsing si esprime col padding delle celle: **`0/16` a xs** (i `my-3` collassati
col `mb-3` della forma A) e **`16/16` da sm** (dove le colonne galleggiano e i margini restano
dentro). Con quello le due aritmetiche tornano da sole — xs `78 + 129,64 + 3×96`, sm
`78 + 73,64 + 2×128`, md/lg `78 + 73,64 + 128`.

> **Le due famiglie erano già al kit, e la responsività della forma B era già portata da una
> variabile per modo.** `box-message-rack-payment-card` lega `utility/spacing/3-sm-4` sul
> padding verticale: istanziata dentro un frame `sm`, esce **96** senza che nessuno scriva un
> numero. Il giro non ha costruito nessuna famiglia — ha composto, e le due altezze del kit
> sono uscite dal modello che c'era.

### Il logo che lo swap non sa ridimensionare

Il nodo `Logo` (INSTANCE_SWAP) nella main è **`FIXED` 48×32**, la misura naturale di
`payments-bp`, e **uno swap conserva la scatola del nodo che sostituisce**: `resize()`
sull'istanza è il no-op silenzioso noto (nessun errore, valore invariato), perché è struttura
interna di un'altra istanza.

> **Con `scaleMode: FIT` e lo stesso rapporto d'aspetto l'immagine riempie la scatola, quindi
> una scatola sbagliata non si vede come letterbox: si vede come un logo più grande.**
> `payments-ppevo` è 42×28 (rapporto 1,5, identico a 48×32): dentro la scatola della main
> sarebbe uscito **48×32**, sei pixel più largo del kit, con ogni lettura dell'API a dire che
> è a posto. Il rimedio non è la scatola del componente — che lo swap ignora — ma
> **l'inchiostro dentro di essa**: il COMPONENT è 48×32 e porta un rettangolo 42×28 centrato,
> con vincoli `CENTER`. Verificato in chiamata pulita: il figlio rende 42×28.
> ⚠ `absoluteRenderBounds` dell'**istanza** dice ancora 48×32 — è la nota già scritta
> (inaffidabile su un'istanza scalata): il dato che conta è il render bounds del figlio.

⚠ **Residuo dichiarato, e non è di questo giro**: `payments-mastercard` è 53×36 nativo e il kit
lo rende **48×32,5938** (`.img-responsive` con `max-width: 100%`); nella scatola 48×32 della
main il `FIT` lo porta a **47,11×32** — 0,89 × 0,59 di scarto. Il censimento dice che tocca
**7 istanze su 3 pagine**, e le altre due (`conti`, `carte`) sono **chiuse a Σ 0**: correggerlo
vuol dire cambiare la scatola nella main, che serve tre asset di misura diversa e non può
essere giusta per tutti e tre. `RESIDUI.md`.

### Il censimento prima di toccare la main

**19 istanze** di `box-message-rack-payment-card` sulle 204 bande — `conti` 8, `carte` 8, le
tre nuove — contate **camminando i frame e confrontando `mainComponent.id`**, mai con
`getInstancesAsync`. È la regola pagata nel giro «Liste», e qui ha detto in anticipo che
l'unica correzione sicura era sull'asset nuovo.

### Il riordino

I dieci blocchi del wrap erano nell'ordine di costruzione, non in quello del kit. Riordinati
con la chiave stabile — il **primo TEXT** di ogni blocco, cioè il titolo — una banda per
chiamata: **altezze invariate alla cifra** su tutte e quattro (3775,82 · 3047,23 · 2715,98 ·
2667,98). ⚠ La passata che le faceva tutte e quattro insieme è andata in **timeout**, e la
rilettura ha detto che **non aveva applicato niente**: la chiamata è transazionale, e il
verso giusto in cui fallire.

⚠ **Cascata degli asset, terzo gradino**: `payments-ppevo` non era né in library né nella page
`Asset` — creato lì dall'`@2x`, con in descrizione la ragione della scatola 48×32 e il divieto
di portarla a 42×28.

## Giro 11 — il blocco «Box rack (small-version)» di OtherElements

**413 · 266 · 266 · 214**, il kit alla cifra alle quattro bande, inserito all'indice 3 del wrap —
la posizione del kit, fra «Box rack (personalizzabili)» e «Tag». Σ della schermata
**50644,72 → 49485,72**, e il gate a quattro parti dice **204 frame, `ok: true`, zero stantie e
zero sbordi**, con le quattro impronte uguali a `baseline + il solo delta atteso`
(3818061065 · 1656318201 · 716382346 · 1549386370): **nessuna delle altre 200 righe si è mossa**.

**Fatti del kit da non ri-derivare** (`pills-light-genericform-otherelements.html:185-265`, DOM
alle quattro larghezze):

| | valore |
|---|---|
| `.box-rack.box-small` | `padding: 10px 14px` (`core.css:11190`) |
| `.object-state` | `padding: 0 0 0 1.5rem`, **`line-height: normal`** |
| il suo `::after` | **assoluto** 16×16 a `top: .35rem, left: 0` — `input-state-success.svg`, 18×13 nativo reso **16×11,56** |
| `.box-grey` · `.box-green` | `#f0f0f3` (`:11250`) · `#EFF9EC` (`:11254`) |
| il `margin-top: -8` della riga interna | si fonde col `mb-4` sopra → **16** |
| celle | 356 · 331 · 441 · 358 |

`box-small` e `object-state` hanno **esattamente un consumatore in tutto il kit**, ed è questo
blocco.

> **Due `paddingBottom` diversi su due box gemelli non sono un'incoerenza: sono due line box.**
> Il box verde misura 41 e il grigio 44 con lo stesso padding dichiarato, perché
> `.object-state` porta `line-height: normal` e lo span del grigio è un inline 14/20 dentro un
> blocco che gli dà una line box da 24. Il verde prende `paddingBottom: 1`, il grigio `4`, e in
> tutti e due la ragione sta nel **nome del nodo** — un numero frazionario senza causa scritta
> è quello che il prossimo censimento "pulisce".

> **`doEqualize` si riproduce con `minHeight`, e a xs si lascia stare.** Da sm il gruppo è
> pareggiato a **44** (il massimo dei due naturali); a xs l'equalizzazione è spenta e le celle
> restano **49/52** alternate, che è la resa del kit. Nessuna altezza scritta: il `minHeight`
> è letteralmente ciò che il JS scrive, e il resto lo fa il contenuto.

> **`.input-state` (899:4973) portava già l'ancora esatta** — `.object-state.state-success` —
> quindi il giro ha composto e non costruito: la famiglia c'era, con dentro l'icona giusta e
> la geometria del `::after`.

### ⚠ E la consegna del giro 10 era falsa: i blocchi 4-10 c'erano già

Avevo chiuso il giro precedente scrivendo «manca il blocco 3», e questo con «manca il blocco 4
(Tag)». Il primo era vero, il secondo no: aperto il wrap, i blocchi **4-10 erano già composti**
— Tag 144, Paginazione, Radio switch, Checkbox switch, Link switch, Toggle, Range — e con il
blocco 3 la pillola si chiude a **Σ 0,82** sulle quattro bande
(4222,82 · 3363,23 · 3031,98 · 2931,98 contro 4223,2031 · 3363,4219 · 3032,1094 · 2932,0938).

I residui sono tutti sulle **tre pillole con gli switch** e valgono frazioni di 1/32 e 1/16 per
banda: è l'aritmetica della riga inline di `.form-check` (28 + 4 di margine + 6 di discesa),
cioè il pavimento già dichiarato per la scatola di un TEXT che Figma arrotonda.

> **Una nota di consegna scritta senza guardare è una voce di backlog con dentro un numero, e
> vale lo stesso avvertimento** — ottava volta in questo file. «Manca il blocco 4» l'avevo
> dedotto dall'ordine del markup, non dall'albero: il costo qui è stato dieci minuti, ma la
> stessa frase in un giro successivo manda a **costruire** un blocco che esiste, ed è il modo
> più caro di sbagliare che questo progetto conosca.

## Che cosa resta della schermata

Il kit rende **dieci** pillole (Modal e Popover sono **tagli dichiarati** in
`tools/ssi_inline.py`, decisione dell'utente del 05/09: la vetrina mostra i bottoni che li
aprono, non il pannello, che vive fuori dal flusso). In Figma ce ne sono **nove** (⚠ questa tabella e' stata scritta al giro 11: la riga
`Table` e' stata chiusa dal giro 12, in coda):

| pillola | xs | sm | md | lg | |
|---|---:|---:|---:|---:|---|
| GenericForm | 9912,03 | 6896,13 | 6776,13 | 6668,13 | **manca** |
| Square controls | 1358,5 | 527,63 | 572,36 | 659,86 | ✓ |
| GenericForm - Table | 4948,27 | 4976,92 | 4632,77 | 4540,77 | ✓ (giro 12) |
| Progress Bar | 312 | 328 | 328 | 328 | ✓ |
| GenericForm - Summary | 2221,28 | 1521,28 | 1421,28 | 1403,28 | ✓ |
| Liste | 1758,75 | 1335,56 | 1263,56 | 1191,56 | ✓ |
| GenericForm - Message | 4904 | 3436,78 | 3226,38 | 2998,38 | ✓ |
| GenericForm - OtherElements | 4223,2 | 3363,42 | 3032,11 | 2932,09 | ✓ |
| Buttons - Light Theme | 4476 | 2484 | 2612 | 2612 | ✓ |
| Buttons - Dark Theme | 4756 | 2668 | 2724 | 2724 | ✓ |

Al giro 11 le due mancanti spiegavano **tutto** il Σ 49485,72 della schermata (delta
−14910,63 / −11873,18 / −11473 / −11228,95, contro 14892,30 / 11889,05 / 11424,90 / 11224,90 di
sole pillole più i due `margin-bottom` da 16). Chiusa `Table`, resta la sola `GenericForm`:
Σ **30288,53**, delta −9948,87 / −6873,26 / −6809,20 / −6657,19.

⚠ **E l'ordine delle otto in Figma non è quello del kit**: `Message` e `OtherElements` vanno
prima dei due `Buttons`. Il riordino si fa alla fine, con la chiave stabile (il primo TEXT di
ogni pillola) e una banda per chiamata — la passata che le fa tutte e quattro insieme va in
timeout, ed è transazionale.

**Manca la pillola `GenericForm`.**

---

## Giro 12 — `GenericForm - Table`: cinque tabelle, cinque set di riga (05/09)

**4945,76 · 4975,92 · 4631,76 · 4539,76** contro i 4948,27 · 4976,92 · 4632,77 · 4540,77 del
kit: **−2,51 / −1 / −1,01 / −1,01**, e ogni residuo ha un nome. Σ della schermata
**49485,72 → 30288,53**; le altre 50 schermate **ferme riga per riga** — quattro righe mosse su
204, e sono le quattro di questa pagina, ognuna di `pillola + gutter di banda`
(+4961,76 / +4999,92 / +4663,76 / +4571,76).

### Le undici colonne, misurate

`scratchpad/uiform-table-celle.json` (sonda `sonda-uiform-table-celle.mjs`, quattro larghezze).
Le altezze del kit **incluso il `margin-bottom`**, che è ciò che il modello Figma deve
riprodurre come `paddingBottom` della colonna:

| | xs | sm | md | lg |
|---|---:|---:|---:|---:|
| col0 (h3) | **30** | 78 | 78 | 78 |
| col1 anagrafica | 382 | 406 | 406 | 406 |
| col2 | 510 | 509 | 485 | 461 |
| col3 anagrafica-trasposta | 309 | 333 | 333 | 333 |
| col4 | 386,92 | 479,64 | 410,92 | 410,92 |
| col5 | 626,92 | 587,64 | 496,92 | 474,92 |
| col6 | 601,92 | 574,64 | 481,92 | 457,92 |
| col7 pacchetti | 512 | 470 | 448 | 426 |
| col8 | 468 | 448 | 426 | 426 |
| col9 pianeti | 454 | 478 | 454 | 454 |
| col10 poster | 541,5 | 519 | 519 | 519 |

> **Il modello di riga chiude a `73N + 1`, e il kit dà `73N + 2` sulla tabella a SEI righe.**
> Ogni riga Figma è `24 + 24 + 24 + 1` di tratto inferiore, e lo slot `Rows` aggiunge il tratto
> superiore: `73N + 1`. Il kit rende `73N + 1` sulle tabelle a 3 e 4 righe e **`73N + 2`** su
> quella a 6 — un mezzo pixel per riga che si accumula. È il pavimento già dichiarato per la
> scatola di un TEXT, e sta nella descrizione di `table-row_poster` invece che ritarato.

> **`col-sm-12` galleggia solo da 768, quindi il conto di col0 cambia con la banda.** A xs i
> margini dell'`h3` **escono** dalla colonna e cadono nella riga (col0 = 30); da sm la colonna
> è un BFC e restano dentro (78). Il modello Figma li tiene dentro a tutte e quattro le bande
> e la somma della riga torna lo stesso: la differenza è dove il margine è *contato*, non
> quanto vale.

> **La `figure` di col10 è `flex flex-column-reverse`**, quindi il `margin-bottom: 24` della
> figcaption cade **dentro** la figura (541,5 = wrap 440,5 + figcaption 77 + 24). Sulle figure
> a blocco di col5/col7/col8 i due margini −24 e +24 si annullano invece. *Stessa struttura di
> markup, due aritmetiche: a decidere è il `display` del contenitore.*

### Cinque tabelle, cinque set di riga — e non è un modello povero

`table-layout: auto` dà colonne proporzionali al contenuto intrinseco; Figma divide lo spazio
libero fra i figli `FILL` in parti **uguali**, e `width`/`minWidth`/`maxWidth` **non si scrivono
dentro un'istanza**. L'unico carrier è una **variabile per modo legata alla `width` della cella
su una main dedicata** — quindi una tabella con colonne diverse chiede il proprio set di riga.
Sono `table-row_anagrafica` `20359:715`, `_anagrafica-trasposta` `20366:676`, `_pacchetti`
`20368:676`, `_pianeti` `20371:679`, `_poster` `20371:744`.

> **Le quattro descrizioni nuove erano copie verbatim di quella di `anagrafica`** — cioè
> quattro **ancore false**, che mandano chi verifica sulla tabella sbagliata. Riscritte, e la
> numerazione portata da indice di **colonna** a indice di **tabella**, che è la chiave con cui
> il kit le nomina.

### Il rowspan: un contenitore, non una cella alta

La tabella poster ha `rowspan=3` e `rowspan=2`. Modellato con un frame orizzontale che tiene la
cella-guida in `layoutSizingVertical: 'FILL'` accanto a una **pila verticale** delle righe di
colore: la guida si stira sull'altezza della pila senza che nessuna altezza sia scritta.

```js
const lead = V['lead-cell'].createInstance();
cont.appendChild(lead);
lead.layoutSizingVertical = 'FILL';        // ← il rowspan
```

### ⚠ Il `FILL` sulle celle: giusto su una tabella su cinque

> **Il kit manda a capo il testo di una cella in UN punto solo di tutta la pillola** —
> `pacchetti` a sm, righe 0-2 = 97 = 24 + 48 + 24 + 1. Portate **tutte** le celle a `FILL`, sm
> è tornata a posto (era −207,16) e **xs è andata a +496,57**: a xs le colonne sono dimensionate
> esattamente sul contenuto intrinseco, e Figma misura le stringhe appena più larghe di
> Chromium, quindi il `FILL` produce capi che il kit non ha. Le quattro tabelle che non vanno
> mai a capo restano `HUG`; solo `pacchetti` è `FILL`, e le sue quattro larghezze di colonna a
> xs sono state **arrotondate in su** (214,45→215, 206,98→207, 181,66→182, 175,95→177), con il
> ⚠ nella descrizione di ogni token.
>
> *La tolleranza vale sulle misure, non sulle soglie di riflusso*: dove una scatola è
> dimensionata sul proprio testo, si arrotonda in su e si dichiara.

### Due trappole

> ⚠ **`slot.visible = false` su un'istanza è un no-op silenzioso**, e leggere `.visible` subito
> dopo solleva «node does not exist». Per la tabella senza didascalia serve la variante
> `caption=none`, non lo spegnimento dello slot.

> ⚠ **Il `p3` del gate accusava un `+44` che non esisteva**: il file di lavoro portava una
> modifica non committata (15696,1152) mentre il valore in HEAD (15740,1152) combaciava col
> file vivo. *Prima di aprire un'indagine su un delta, controlla che il baseline con cui lo
> confronti sia quello committato* — un albero di lavoro sporco è un baseline che mente.

**Restano**: la pillola `GenericForm` (9912,03 · 6896,13 · 6776,13 · 6668,13, la più grande
della pagina) e il **riordino** delle pillole nell'ordine del kit.

---

## Giro 15 — il fieldset 3 «Campi file upload», e la property che nessun nodo referenziava

Il fieldset chiude a **1138 · 1114 · 1114 · 1114**, il kit alla cifra, e il cancello
visivo a lg dà **3,58 %** di blocchi accesi — tutta rasterizzazione (fase del
tratteggio, antialiasing del testo).

Il fieldset è composto con la famiglia che c'era già: **`file-upload`** (`3665:27860`,
asse `state = default | hover | uploading`, **zero consumatori** fuori dalla vetrina di
Input). Non c'era niente da progettare — c'era da portarla al kit.

### La misura del kit

`.dragging-upload` è `margin-top: 24` + `padding-bottom: 24` (`core.css:6640`), quindi
la riga vale `24 + guscio + 24`. Il guscio `.dragging-upload-percentage` ha
`background: #f6f6f6`, `border: 1px solid #f6f6f6`, `border-radius: .4rem = 6,4` e
`p-3` (16); dentro, `.dragging-upload-bordered` ha `border: 2px dashed #0047bb`, stesso
raggio, stesso padding. La struttura è **identica alle quattro bande** — cambia solo la
larghezza della cella (`col-sm-6`: 356 a xs, dove sotto 768 vale l'intera riga, poi
323 · 433 · 533).

| | contenuto | bordato | guscio | riga |
|---|---:|---:|---:|---:|
| box 1 e 2 (`default`) | 24+48+8+48+8+73+8 = 217 | 253 | **287** | 335 |
| box 3 (`uploading`) | 24+36+8+48+8+68+8 = 200 | 236 | **270** | 318 |

E `row1` (il `.box-editable-area`) vale 134 a xs e 110 da sm: il `margin-top: 24`
dell'`h3` **esce dal box** (che non ha né padding né bordo) e il `margin-bottom: 8` del
`<p>` collassa col `mb-4` del box → `24 + box + 24`.

### Il difetto che bloccava: una property dichiarata che nessun nodo referenzia

Il bottone «Annulla» del box 3 rendeva **82 × 36** dove il kit dà **53,06 × 36**, e
l'istanza aveva `Has Icon: false` **con l'icona accesa**. Il difetto non era suo: su
`button-default` e `button-default_on-color` il nodo dell'icona **non referenziava
`Has Icon`** — dichiarata, impostata giusta, e senza nessun layer a leggerla. È la nona
occorrenza della classe.

> **A nominarla è stata l'incoerenza fra fratelli, e il conto la dimensiona senza il
> kit**: `link` 6/6, `title-link` 6/6, `button-solid` 32/32, **`button-default` 8/36**,
> **`button-default_on-color` 3/12**. Dentro `on-color` la partizione è pulita — le tre
> `Size=default` cablate, le nove `Size=xs` no — cioè la firma di un cablaggio fatto a
> metà, non di una dimenticanza sparsa.

> **Il censimento che ha autorizzato la scrittura conta chi chiede cosa, non quante
> istanze ci sono.** Sulle 204 bande le istanze delle 37 varianti scoperte sono **358**:
> **347 con `Has Icon: true`** — per loro cablare è un **no-op**, l'icona c'era e resta —
> e **11 con `false`**, tutte su `ui-elements-form`, cioè le uniche che il cablaggio
> corregge. La correzione era sicura *prima* di scriverla, e il gate lo conferma: **le
> quattro impronte identiche al baseline** (431589412 · 1247644613 · 4023977461 ·
> 2724304731).

⚠ E ha scoperto un difetto mio: a xs il «Scarica di nuovo» della pillola Liste indossava
**`body/medium/semibold`** (16/24) invece di `.component/button/label/xs` (14/30) — un
`textStyleId` sovrascritto sull'istanza. 130 × 30 contro i **114 × 36** del kit.
Riportato allo stile giusto; le altezze di pagina non si sono mosse, perché in quella
riga il bottone non è l'elemento più alto — *un difetto di altezza dentro una riga che un
fratello domina è invisibile al cancello, ed è la ragione per cui era sopravvissuto.*

### `file-upload` portata al kit

- **`uploading` era alta 287 come le sorelle, e il kit dà 270.** Il suo bordato aveva
  `padding [0,0,0,0]` e `gap 32`: numeri che non vengono da nessun margine del kit.
  Rimesso `[40,16,24,16] + gap 8` (cioè `16 + il margin-top 24 dell'h2` sopra e
  `16 + il margin-bottom 8` sotto), più un frame `p (button)` con `pad [24,0,8,0]` che
  porta i due margini del `.btn` — e il totale esce **236** da sé.
- **Il testo diceva «Documento_nomefile.pdf» e il kit dice «Documento.pdf»**, con
  `body/large/regular` (20/28) dove il kit dà 16/24 e un `\n` che faceva scattare il
  `paragraphSpacing` dello stile (56 invece di 48). Il `<br>` del kit va come
  **LINE SEPARATOR** (U+2028).
- **La ricetta della superficie**: i tre gusci erano `padding 17 + strokesIncludedInLayout:
  false`, che rende lo stesso numero e non è la ricetta di questo file. Portati a
  `padding 16 + incl: true` (e i bordati da `[42,18,26,18]` a `[40,16,24,16]`): **zero
  pixel**, e il modello smette di emulare il border-box con un padding gonfiato.

### L'asset: terzo gradino della cascata

`ico-upload.png` (62×48, `@2x` 124×96) non è in library **e non era nella page `Asset`**:
creata la scheda `ico-upload 62x48` col percorso nel nome e la descrizione che dichiara il
gradino. I due `SEGNAPOSTO — grafica upload 62×48` delle varianti `default` e `hover` sono
ora istanze — altezze invariate, perché il segnaposto era già alla misura giusta.

⚠ **`upload_assets` ha posato l'immagine su un frame della page «Cover»**, non sul nodo
chiesto: si legge l'`imageHash` dalla risposta, si scrive a mano nei `fills` e si rimuove
il nodo posato. La risposta dice `success` in entrambi i casi.

### Lo strumento

`tools/gate/sonda_uiform_fs.mjs` accetta ora `--scatti=<dir>` e salva lo **scatto
dell'elemento** a scala 1, una banda per file: è il lato kit del cancello visivo di un
fieldset. Uno scatto a pagina intera non serve — la pagina è alta 40k px e il fieldset ci
si perde. Il lato Figma si prende **clonando il fieldset alla radice della page sandbox**:
`get_screenshot` non accetta un percorso d'istanza (`I…;…`), e dopo una scrittura dentro
un'istanza l'id del nodo è comunque cambiato.

### Il conto della pillola GenericForm

| | xs | sm | md | lg |
|---|---:|---:|---:|---:|
| fs0 · Campi base | 1038 | 598 | 550 | 550 |
| fs1 · Campi con label | 2137,19 | 1187 | 1163 | 1163 |
| fs2 · Campi inline | 756 | 478 | 454 | 394 |
| **fs3 · Campi file upload** | **1138** | **1114** | **1114** | **1114** |
| form finora | 5069,19 | 3377 | 3281 | 3221 |
| form nel kit | 9834,03 | 6802,13 | 6682,13 | 6574,13 |

Restano i fieldset **4-9**: 675,59/486,88 · 426/310 · 1408/944/920/872 · 620/508 ·
403/280 · 1232,25/896,25. ⚠ **fs9 non ha la classe `.separator`** (padding 0, nessun
filetto).

## Giro 16 — il fieldset 4 «Campo file upload», e la sottolineatura che veniva dallo stile

**675,6 · 486,88 · 486,88 · 486,88** contro i **675,5938 · 486,875 ×3** del kit — i sei
millesimi sono il `gap 17,6` della lista, che Figma tiene in float32. Cancello delle 204
altezze **identico riga per riga al baseline** su tutte e quattro le parti (impronte
`431589412 · 1247644613 · 4023977461 · 2724304731`, somme 197522,8026 · 151950,4647 ·
149864,7085 · 149307,2947), zero stantie e zero sbordi.

### La scomposizione del kit, da non ri-derivare

`tools/gate/sonda_uiform_fs.mjs 4`, quattro larghezze. Il fieldset ha tre righe dentro la
`col-sm-12` di `row2`:

| | xs | sm · md · lg |
|---|---:|---:|
| row1 · box-editable-area | 110 | 110 |
| rowA · campo + bottone | 160 | 92 |
| rowB · campo + bottone | 160 | 92 |
| rowC · elenco dei file | 229,5938 | 176,875 |
| **fieldset** (+16 di `pb 8` e filetto 8) | **675,5938** | **486,875** |

- **rowA/rowB.** `col-sm-6` col `.form-group.form-group-abs` (`margin-top: 28`,
  `padding-bottom: 24`, contenuto 40) → **92**: è il «pattern 92» del `text-field` già
  documentato. La seconda `col-sm-6` porta un `.form-group` col `.btn.btn-xs.btn-primary`
  **85,7969×36** (14/30, padding 2/20) e `mt-sm-3` → `16 + 36 + 8 + 24 = 84` da sm, e
  `0 + 36 + 8 + 24 = 68` a xs, dove `mt-sm-3` non si applica. Da sm la riga vale `max(92, 84)`;
  a xs le due colonne si impilano e valgono `92 + 68 = 160`.
- **rowC.** `ul.list-file` con `margin: 8 0 16 0` e `padding: 0`, due `li.list-file-excel` col
  `margin-bottom: 1.1rem = 17,6` (l'ultimo 0). Il `.box-rack.my-3` dentro il `li` ha
  `margin: 16 0`, che **esce** dal `li` e dalla `ul` (nessuno dei due ha padding o bordo) e
  **collassa** col margine della `ul`: netto **16 sopra e 16 sotto**. In Figma è il padding
  `16/0/16/0` della colonna.
- **Il campo.** `.input-group` è `display: table`: input `.form-control` + `.input-group-addon`
  **46×40**, `padding: 0 8`, con dentro uno `span.icon` largo **30** e l'svg 24 centrato (a
  +11 dal bordo dell'addon). Fondo trasparente, e il `border-bottom: 1px #909194` corre sotto
  input e addon insieme (`core.css:5152`).

> **L'addon del kit ha DUE larghezze, e a distinguerle è chi avvolge l'icona.** Misurato su
> tutte le `.input-group` di `login` e `ui-elements-form` (22 esemplari × 2 larghezze):
> l'addon è **46** quando lo `span.icon` è figlio diretto (upload, calendario, geolocalizzazione)
> e **48** quando sta dentro un `«a»` o un `«button class="btn-addon"»` (la password di `login`,
> il popover informativo), perché `.input-group-addon a, .input-group-addon .btn-addon` sono
> `inline-block` con un `line-height` proprio (`core.css:5204`). L'icona segue: +8 nel primo
> caso, +9 nel secondo.

### Il residuo dichiarato: 1px sull'icona dell'addon

`text-field` modella il caso **48** — verificato sul consumatore vivo: la password di `login`
a lg ha input 282,66 + addon 48 con l'svg a **294,66**, e Figma dà `Trailing Icon` 48@282,66
col glifo a **294,66**, identico alla cifra. Usato per il caso **46** l'icona esce a 497 dove
il kit la mette a 498.

> **La larghezza di un FRAME dentro un'istanza non è sovrascrivibile, quindi la scelta non è
> fra due valori ma fra un pixel e un secondo carrier.** `has-trailing-icon` ha **4 consumatori
> vivi in tutto il file** (la password di `login`, una per banda) — censiti prima di decidere,
> con un predicato che filtra sulle `componentProperties` *sincrone* e chiama
> `getMainComponentAsync` solo dove serve, perché la camminata completa sulle 204 bande va in
> timeout. Correggere il main a 46 sposterebbe quei quattro di 2px **lontano** dal kit: il pixel
> si dichiara.

### Il difetto che il cancello visivo ha trovato: la sottolineatura veniva dallo stile

I titoli dei file erano **sottolineati** e il kit dichiara `text-decoration: none` su
`.list-file li a` (`core.css:11076-11085`). La sottolineatura non era sul nodo: era dello
**stile**, `.component/list/item-link`, la cui descrizione dichiara per ancora `.list-check li a`
di `pills-light-description.html` — cioè un altro elemento, dove la sottolineatura è giusta.

> **Uno stile sbagliato su un nodo si corregge cambiando lo stile che il nodo indossa, non lo
> stile.** Il carrier onesto è **`body/medium/regular`** — 16/24 Regular, esattamente le
> metriche di `.list-file li a`, col colore `#0047bb` che resta un legame del nodo
> (`color/text/accent`) — e lo dice la descrizione dello stile da cui sono uscito: *«identica a
> body/medium/regular tranne la sottolineatura»*. Sei varianti ripuntate, **6 istanze vive** su
> `ui-elements-form`, e il cancello non si è mosso di un centesimo: *una decorazione non
> impagina*, ed è la ragione per cui era sopravvissuta al giro 6, che quella pillola l'aveva
> chiusa.

### `list-file-item action=delete` portata al kit

Zero consumatori vivi (censimento sui frame delle quattro schermate che nel kit hanno
`.list-file`: le uniche istanze sono le sei della pillola Liste, tutte `download`/`downloaded`),
quindi la correzione era a rischio nullo.

- `breakpoint=sm-md-lg` era già esatta (**63,64**, kit 63,6406). Aggiunta l'etichetta
  «elimina» **spenta**, col gap legato a `measure/inline-space` (4,5).
- `breakpoint=xs` era **101,64** contro gli **88** del kit: il `box-rack` in `flex-column` non
  ha gap (era 8) e la colonna azioni a xs rende la parola, non l'icona — `pad 3/0/3/0` +
  etichetta `body/small/semibold` (14/20, `display: block`) = **26**, non i 31,64 dell'icona.

### Il difetto del kit, riprodotto (CENSIMENTO §37)

Il secondo `li` scrive `«span class="fs-small fw-semibold"»` **senza `visible-xs`**, dove il
primo — e ogni altra occorrenza del pattern — ce l'ha. Conseguenze misurate: a lg il link
azioni è **79** invece di 24 (icona + 4,5 + 50,5 di parola), a xs il `li` è **92** invece di
88, perché senza `visible-xs` lo span resta `inline` e la sua line box è lo strut dell'`«a»`
(24) invece dei 20 del blocco. In Figma: etichetta accesa come override sul secondo `li` da
sm, e `pad 5/5` sulla colonna azioni a xs, con la ragione nel nome del nodo.

### La trappola che ha prodotto la regione più calda del diff

> **Scrivere `characters` propaga a tutta la stringa lo stile del PRIMO carattere.** Il
> fieldset è nato clonando il 3, il cui `p` è «**Esempio di layout** upload con…» — grassetto
> 0..17 e regolare dopo. Sostituito il testo, tutto è diventato grassetto, e il
> `setRangeFontName(0, 17, Bold)` che seguiva era un **no-op**: scriveva Bold su ciò che era
> già Bold. Il diff a blocchi lo ha dato come la regione più calda della banda (picco **168**),
> e `scostamento.py` lo ha classificato subito — nessun `(dx,dy)` fra −8 e +8 abbassava la
> differenza, cioè *contenuto*, non spostamento. Si ripara scrivendo **tutte e due** le parti:
> `setRangeFontName(0, 17, Bold)` e `setRangeFontName(17, L, Regular)`.

Controllati per la stessa firma tutti i `p` dei cinque fieldset costruiti: **misti tutti**,
tranne il primo di `fs0`, che nel kit non ha il grassetto in testa.

### Il cancello visivo

| | xs | lg |
|---|---:|---:|
| blocchi 8×8 accesi | **9,12 %** | **5,04 %** |

Regioni residue, classificate con `scostamento.py` (raggio 8): titoli dei file `dy=0` con diff
**7,79** e **8,01** → allineati; riga del campo `dy=−1` diff 7,36 → rasterizzazione; «elimina»
`dx=−1` diff 16,5 → l'etichetta Figma è 51 dove il kit ne fa 50,5. Una sola regione è un
difetto vero, ed è di famiglia: l'**etichetta flottante 5px troppo in alto**
(`dy=−5`, diff 7,19 contro un picco di 91,2) — `RESIDUI.md` §6.

⚠ **Lo scatto Figma di un fieldset largo 1090 esce comunque a 1024**: `get_screenshot` ha un
tetto, e un `maxDimension` più grande non lo alza. A lg il confronto si fa riducendo il PNG del
kit allo stesso fattore — che misura forma e contenuto, non il sub-pixel; la geometria fine sta
già nel confronto numerico contro il DOM.

⚠ E **il clone di scatto va riempito di bianco**: un fieldset non ha fill, e sulla page sandbox
lascia passare il grigio del canvas. Senza, il diff a blocchi esce al **66 %** e non dice niente.

### Il conto della pillola GenericForm

| | xs | sm | md | lg |
|---|---:|---:|---:|---:|
| fs0 · Campi base | 1038 | 598 | 550 | 550 |
| fs1 · Campi con label | 2137,19 | 1187 | 1163 | 1163 |
| fs2 · Campi inline | 756 | 478 | 454 | 394 |
| fs3 · Campi file upload | 1138 | 1114 | 1114 | 1114 |
| **fs4 · Campo file upload** | **675,6** | **486,88** | **486,88** | **486,88** |
| form finora | 5744,79 | 3863,88 | 3767,88 | 3707,88 |
| form nel kit | 9834,03 | 6802,13 | 6682,13 | 6574,13 |

Restano i fieldset **5-9**: 426/310 · 1408/944/920/872 · 620/508 · 403/280 ·
1232,25/896,25. ⚠ **fs9 non ha la classe `.separator`** (padding 0, nessun filetto).

---

## Giro 17 (06/09) — il fieldset 5 «Campi selezionabili», e i tre difetti che il residuo per banda ha nominato

**426 · 310 · 310 · 310**, il kit alla cifra alle quattro bande. E il giro si e' allargato: il
cancello ha mosso una riga, l'indagine ha stabilito che la riga **vecchia** era quella
sbagliata, e la stessa aritmetica che l'ha stabilito ha nominato **due residui di guscio** che
nessuno aveva isolato — uno vero, di 26 pixel, su una banda sola.

### La misura del kit (`scratchpad/uiform-fs5.json`)

`pills-light-genericform.html:767-828`. `h3.area-heading` «Campi selezionabili», un `p` con due
`<strong>`, e **tre `<select>`** in altrettante `col-sm-6` — default, `disabled`, `has-error` —
ognuna con `<label class="control-label stable">Etichetta</label>`.

| | xs | sm · md · lg |
|---|---:|---:|
| riga 1 (h3 + p) | 134 | 110 |
| riga 2 (i tre campi) | 276 | 184 |
| padding + filetto | 8 + 8 | 8 + 8 |
| **fieldset** | **426** | **310** |

Le celle sono `(riga − 24)/2` — 356 (piena, a xs) · 323 · 433 · 533 — e ognuna misura **92**,
che e' il «pattern dei 92» gia' scritto per `form-group-abs`: `margin-top 28 + controllo 40 +
padding-bottom 24`.

### La famiglia `select` portata al kit

Il campo era **12 corto**: `content` misurava 28 dove `select.form-control` e'
`height: 2.5rem` (`core.css:5085-5116`). Corrette tutte e **12 le varianti** — `content` FIXED
40 con `counterAxisAlignItems: CENTER`, il testo `FILL` con `padding 0/0/0/8` e `gap 0`,
l'icona a **20x20** (`background-size: 1.25rem`). Bordi verificati per lato:
`#909194 w1` · `#c6c6c9 w2 tratteggiato` (disabled, `core.css:5263-5268`) · `#ba1b1b w2` ·
`#df7400 w2` · `#006d36 w2` · `#0047bb w2`.

> **In un `<select>` l'opzione vuota NON e' un `::placeholder`, e la pseudo-classe non combacia
> mai.** Prende il `color` dell'elemento — `#1A1C1E` in ogni stato tranne `disabled`, e **anche
> sotto `.has-error`**, che dichiara `color: inherit` (`core.css:4980-4982`). Cinque varianti
> `content=placeholder` erano legate al grigio del segnaposto: ri-legate a `Theme/text`. Ora
> `content=placeholder` e `content=value` rendono identiche, e **l'asse resta** perche' e'
> semantico (decide quale `<option>` porta `selected`) ed e' letto da
> `code-connect/input/select.figma.ts`: la ragione sta nella descrizione del set, cosi' il
> prossimo censimento non le collassa.

> **Il `<select>` in errore non ha l'icona di stato, e a dirlo e' il markup.** L'etichetta
> misura 59,11 in tutti e tre gli stati; l'icona d'errore nel kit e' markup esplicito
> (`<span class="icon"><img input-state-error.svg>`), presente alle righe 41-44 e 210-213 e
> **assente alla 815**. `.input-state` spenta sulle tre istanze in errore.

Zero consumatori vivi del set — censiti sui 204 frame in quattro parti interlacciate; i cinque
riscontri di `getInstancesAsync` stanno **dentro COMPONENT** di altre page. La correzione era
quindi a rischio zero, ed e' la ragione per cui si e' potuta fare prima di comporre il fieldset.

### Il cancello ha mosso una riga, e la riga vecchia era quella sbagliata

`ui-elements-form — lg` da **20311,875 a 20267,875**: −44, unica riga mossa su 204, con p0, p1
e p2 identiche alla cifra. E nel frame **non c'e' nessuna istanza di `select`** (censito con
`skipInvisibleInstanceChildren = false`, per `mainComponent`): la scrittura del giro non poteva
averlo causato.

> **Su una schermata a cui manca un componente intero, il totale non dice niente — ma il
> RESIDUO PER BANDA trasforma le quattro bande in quattro controlli indipendenti.** Il modello
> e' `kit doc − pillola mancante − il suo margine − Σ dei residui delle pillole gia' misurate`,
> e si calcola senza aprire un nodo. Col valore vecchio lg era a **−42,94** e le altre tre a
> +20,84 / −46,87 / +1,08; col valore nuovo lg va a **+1,06**, che e' il gemello di md. *La
> banda che non torna con le sorelle e' il difetto, e qui a non tornare era il baseline.*

Prove indipendenti, tutte concordi: le **nove pillole** del frame combaciano una per una col
kit misurato oggi (`Square controls` 659,86 · `Table` 4540,77 · `Progress Bar` 328 · `Summary`
1403,28 · `Liste` 1191,56 · `Message` 2998,38 · `Buttons Light` 2612 · `Buttons Dark` 2724 ·
`OtherElements` 2932,09), i gap sono 32 e il `col-sm-12` porta il suo `paddingBottom: 32`; header
64, `content-abstract` 310 e footer 177 sono i valori del kit. Baseline rigenerata.

### E la stessa aritmetica ha nominato i due residui rimasti

| banda | residuo del modello | dove |
|---|---:|---|
| xs | **−18** | `content-abstract` **408** contro 434 (−26) **e** footer **273** contro 265 (+8) |
| sm | **+48,02** | il residuo di `Message` gia' dichiarato al **giro 8** (blocco «Box messages - Medium», Figma divide lo spazio libero, Bootstrap divide la riga) |
| md | +0,015 | float |
| lg | +0,005 | float |

Il footer e' la prova piu' pulita: `profilo`, `form-01` e `form-02` — tutte chiuse — rendono
**265** a xs con la **stessa variante** (`privata-dispositive-VOL-preventivatori, xs`), e il kit
ne da' 265 su tutte e due le pagine misurate. Quindi il 273 di `ui-elements-form` era un
override, e lo era davvero: quattro TEXT (`© Poste Italiane`, l'anno, la partita IVA, «Preferenze
Cookie») vestivano **`body/medium/semibold`** dove il main da' `body/small/regular` — 16/24
invece di 14/20, cioe' gli 8 pixel.

### Venti TEXT con lo stesso stile sbagliato, su una banda sola

Trovato il footer, la stessa firma stava sull'hero: `h1` e `abstract-subtitle` a
`body/medium/semibold` dove il main da' `heading/title-extralarge-h1` (28/42 a xs) e
`.component/abstract/subtitle` (20/28). Sono esattamente i 26 pixel: `24 → 42` e `48 → 56`.

> **Il predicato «TEXT il cui stile diverge dal main» accusa 102 nodi su 943 istanze, e quasi
> tutti hanno ragione.** La composizione di pagina sovrascrive gli stili di proposito — celle di
> tabella in grassetto, `.component/abstract/advantage/list-item` sulle voci di lista,
> `label/xs` sui bottoni, gli intervalli scritti a mano. Il predicato che isola *questo* difetto
> e' piu' stretto di un grado: **porta QUESTO stile dove il main ne da' un altro** — e allora
> sono **21 occorrenze (16 nodi distinti) a xs e ZERO a sm, md e lg**. La partizione per banda
> non e' un dettaglio del rapporto: e' cio' che trasforma «venti difetti» in **un evento solo**,
> una passata di stile applicata al frame xs quando e' stato creato.

Riparati tutti e venti scrivendo **il valore del main** (per il solo `status-label`, che sul main
non ha stile, si stacca lo stile e si copiano `fontName`/`fontSize`/`lineHeight`/`letterSpacing`).
Il frame va a **29890,1602** contro i 29890,16 che il modello predice: residuo **0,0002**.

> **Il difetto era invisibile a tre bande su quattro, e la causa e' un clamp.**
> `#content-abstract.concept-a` ha un `min-height` che il kit rende **240 a sm e 310 da md**,
> mentre il contenuto ne chiede 194 · 253 · 225: una colonna di testo piu' corta non muove la
> scatola. A xs il clamp non c'e' (contenuto 434) e i 26 pixel saltano fuori interi. E i dieci
> `Label` delle square control — `semibold` dove il kit da' **bold** (`label { font-weight: bold }`
> di Bootstrap) — non muovono un pixel a nessuna banda: un peso sbagliato si vede guardando, non
> misurando.

### Il cancello

204 frame, `ok: true`, zero stantie e zero sbordi. Impronte **4117266960 · 1247644613 ·
4023977461 · 2215576801**, somme 197540,8026 · 151950,4647 · 149864,7085 · 149263,2947 —
**due righe mosse su 204** (`ui-elements-form` xs +18 e lg −44), confermate riga per riga col
`diff`, e la base rigenerata. Σ della schermata **30288,53 → 30314,53**, e il delta e' ora
`−9930,87 / −6873,26 / −6809,20 / −6701,19`: **tre bande su quattro spiegate al centesimo**
dalla sola pillola mancante, e la quarta dal residuo dichiarato di `Message`.

### Il conto della pillola GenericForm

| | xs | sm | md | lg |
|---|---:|---:|---:|---:|
| fs0 · Campi base | 1038 | 598 | 550 | 550 |
| fs1 · Campi con label | 2137,19 | 1187 | 1163 | 1163 |
| fs2 · Campi inline | 756 | 478 | 454 | 394 |
| fs3 · Campi file upload | 1138 | 1114 | 1114 | 1114 |
| fs4 · Campo file upload | 675,6 | 486,88 | 486,88 | 486,88 |
| **fs5 · Campi selezionabili** | **426** | **310** | **310** | **310** |
| form finora | 6170,79 | 4173,88 | 4077,88 | 4017,88 |
| form nel kit | 9834,03 | 6802,13 | 6682,13 | 6574,13 |

Restano i fieldset **6-9**: 1408/944/920/872 · 620/508 · 403/280 · 1232,25/896,25.
⚠ **fs9 non ha la classe `.separator`** (padding 0, nessun filetto).

---

## Giro 18 — fieldset 6 «Campi checkbox e radio con label relative»

Altezze **1408 · 944 · 920 · 872**, il kit alla cifra alle quattro bande, e ogni riga e ogni
cella al valore misurato dal DOM. Il form della pillola passa da 6170,79 / 4173,88 / 4077,88 /
4017,88 a **7578,79 / 5117,88 / 4997,88 / 4889,88**; restano i fieldset 7-9, che valgono
2255,25 / 1684,25 / 1684,25 / 1684,25 — cioe' esattamente il residuo verso il kit
(9834,03 − 7578,79 = 2255,24, e le altre tre bande alla cifra). *Il modello chiude prima di
essere finito, ed e' la verifica che i sei fieldset gia' costruiti sono giusti.*

### La misura del kit

`node tools/gate/sonda_uiform_fs.mjs 6 --scatti=scratchpad/fs6` → `scratchpad/uiform-fs6.json`.

| banda | row1 | row2 | row3 | + 16 | totale |
|---|---:|---:|---:|---:|---:|
| xs | 164 | 446 | 782 | 16 | **1408** |
| sm | 110 | 294 | 524 | 16 | **944** |
| md | 110 | 294 | 500 | 16 | **920** |
| lg | 110 | 294 | 452 | 16 | **872** |

Il **+16 di ogni fieldset** e' `fieldset.separator { border-bottom: 8px solid #f0f0f3;
padding-bottom: 8px }` (core.css:4796-4800) — il filetto e' un bordo da **otto** pixel, non
una riga sottile.

**La `.form-group` di un gruppo di controlli, dal DOM alle quattro bande** (identica a tutte):

```
.form-group              padding-bottom 24      (core.css:4809-4814, .form-group generico)
  legend.label-like      14/24 peso 400 #333333, margin-bottom 4
  .form-check   × N      38 = label 28 + 4 di margin-bottom + 6 di discesa della riga inline
```

da cui **128 (2 righe) · 166 (3) · 204 (4)**, e **100** quando la legend e' `sr-only`. Dentro,
`.form-check` e' `position: relative` con l'`«input»` **assoluto e `opacity: 0`** (12,5,9): il
segno lo disegnano i due pseudo-elementi del label — 18x18, radius 50% per il radio e 4 per il
checkbox, a `left 5` e `top 2+5` — e il label ha `padding: 4px 0 0 36px`, `line-height 24`.

### `toggle-group` portata al kit — e la stessa firma su una seconda famiglia

Il componente esisteva, con l'ancora e il passo 38 gia' scritti in descrizione, e **zero
istanze**: correggerlo e' costato zero rischio. Quattro cose divergevano:

| | prima | kit | portatore |
|---|---|---|---|
| corpo del label | `body/small/regular` 14/**20** | `.label-like` 14/**24** | `.component/form/label` |
| colore del label | `text` (#1A1C1E) | **#333333** | `color/text/legend` (nuovo) |
| gap sotto la legend | 6 | **4** (`margin-bottom` di `.label-like`) | `itemSpacing` |
| coda dell'ultima riga | — | **10** + **24** | `paddingBottom` dello SLOT + del componente |

> **Il difetto del corpo e' lo stesso gia' trovato il 19/08 su `.building-blocks/summary/field`,
> sulla stessa classe e con la stessa firma: la descrizione diceva gia' «label-like 14/24» e il
> valore diceva 14/20.** Due famiglie diverse, un difetto solo, e in tutti e due i casi lo
> stile giusto esisteva. *Quando una descrizione promette una metrica che il valore non ha, la
> prima cosa da chiedere e' su quante ALTRE famiglie quella stessa promessa e' scritta.*

> **La coda si scompone, e ogni pezzo va sul nodo che lo possiede.** I 10 dell'ultima riga sono
> il suo `margin-bottom` + la discesa della riga inline, quindi appartengono alla PILA delle
> righe: `paddingBottom` dello SLOT. I 24 sono il `padding-bottom` della `.form-group`, quindi
> del componente. Messi insieme su un nodo solo il numero tornerebbe uguale e la ragione
> sparirebbe — e il conto che li verifica e' che 24 + 4 + N·28 + (N−1)·10 + 10 + 24 dia **128,
> 166 e 204** senza un valore scritto a mano.

> **La legend `sr-only` e' una PRESENZA, quindi una BOOLEAN.** `show-label` (default `true`)
> spegne il `label-container` dove il kit scrive `class="sr-only"`: presente nel markup,
> invisibile nel render, e in Figma quindi fuori dal flusso — cosi' anche il gap di 4 non cade,
> che e' l'unico modo di ottenere i **100** del kit. Un `visible: false` d'istanza avrebbe dato
> lo stesso numero e nessuna dichiarazione.

### Il colore della legend: la stessa classe, due colori, e il discriminante e' il TAG

`legend { color: #333333 }` di Bootstrap (`bootstrap.css:2505-2513`) e `.label-like` non lo
sovrascrive. Nel kit `.label-like` sta su **96 «span» e 7 «legend»**: i primi rendono
`#1A1C1E`, i secondi `#333333` — verificato incrociando le misure dei sei fieldset gia' fatti
(ogni `.control-label`/`.label-like` su `«label»` da' `rgb(26,28,30)`; le sette legend di fs6
danno `rgb(51,51,51)`).

`#333333` non appartiene alla palette: la rampa dei grigi e' virata al blu (`gray/20` =
`#2f3337`, `gray/30` = `#46474a`), questo e' un grigio neutro puro e compare **solo** qui.
Creati `color/gray/legend` e `color/text/legend`, **fuori dalla rampa e nominati per ruolo** —
la stessa forma di `color/orange/focus` e `color/red/notification`, e per la stessa ragione:
*un valore misurato che prende un nome di scala fa sembrare la scala piu' fitta di quanto sia.*

### Un carattere che vale una riga

Il paragrafo del blocco `.form-inline` e' uscito **1384 invece di 1408 a xs**, con le altre tre
bande esatte. La causa: il kit scrive `sondaggi di qualita&agrave; personalizzati`, cioe' la
parola **senza** accento *e* l'entita', e rende **«qualitaà»** — un carattere in piu' del mio
testo (`CENSIMENTO.md` 38).

> **Un difetto di contenuto da un carattere e' invisibile finche' non cade su una soglia di
> riflusso.** A 356 di larghezza quel carattere porta il paragrafo da **6 righe (144) a 7
> (168)**, quindi la colonna da 222 a 246 e il fieldset da 1384 a **1408**; a sm, md e lg il
> paragrafo non si e' mosso di un pixel. *Il fatto che tre bande su quattro fossero gia' esatte
> e' la prova che il difetto era il carattere e non la struttura* — un errore di modello
> avrebbe sbagliato ovunque.

> **E il controllo che l'ha trovato non guarda il numero: confronta la STRINGA col markup
> decodificato.** Estratte tutte e ventotto le stringhe del fieldset dal sorgente con
> `html.unescape` e confrontate con quelle scritte: **ventisette identiche e una diversa di un
> carattere**, alla posizione 263. Cercare la causa dei 24 pixel nel layout sarebbe costato un
> giro.

### Il cancello

204 frame, `ok: true`, zero stantie e zero sbordi, **quattro impronte identiche al baseline** —
4117266960 · 1247644613 · 4023977461 · 2215576801, somme 197540,8026 · 151950,4647 ·
149864,7085 · 149263,2947. La pillola sta in sandbox su `.backup` e `toggle-group` ha zero
istanze: nessuna delle 204 bande poteva muoversi, ed e' una previsione, non una speranza.

### Il conto della pillola GenericForm

| | xs | sm | md | lg |
|---|---:|---:|---:|---:|
| fs0 · Campi base | 1038 | 598 | 550 | 550 |
| fs1 · Campi con label | 2137,19 | 1187 | 1163 | 1163 |
| fs2 · Campi inline | 756 | 478 | 454 | 394 |
| fs3 · Campi file upload | 1138 | 1114 | 1114 | 1114 |
| fs4 · Campo file upload | 675,6 | 486,88 | 486,88 | 486,88 |
| fs5 · Campi selezionabili | 426 | 310 | 310 | 310 |
| **fs6 · Campi checkbox e radio** | **1408** | **944** | **920** | **872** |
| form finora | 7578,79 | 5117,88 | 4997,88 | 4889,88 |
| form nel kit | 9834,03 | 6802,13 | 6682,13 | 6574,13 |
| **residuo** | **2255,24** | **1684,25** | **1684,25** | **1684,25** |

Restano i fieldset **7-9**: 620/508/508/508 · 403/280/280/280 · 1232,25/896,25/896,25/896,25 —
somma 2255,25 / 1684,25 / 1684,25 / 1684,25, cioe' il residuo alla cifra.
⚠ **fs9 non ha la classe `.separator`** (padding 0, nessun filetto).

## Giro 19 — fieldset 7 «Campi radio boxed» (06/09)

**620 · 508 · 508 · 508**, il kit alla cifra alle quattro bande, e il cancello **identico**:
204 frame, `ok: true`, zero stantie, zero sbordi, impronte 4117266960 · 1247644613 ·
4023977461 · 2215576801 (Σ 648619,2705). La pillola sta in sandbox e `toggle-boxed-group`
aveva **zero istanze**: nessuna delle 204 bande poteva muoversi, ed era una previsione.

### Il markup, e dove sta

`includes-da/**object**/pills-light-genericform.html` — non `includes-da/form/`, che non
esiste. Trovato con `grep -rl "Campi radio boxed"`, dopo un `FileNotFoundError` su un percorso
dedotto dal nome della pillola.

### Il bordo del box-rack: la specificita' decide, e il reso la conferma

```css
.box-recommended { border: 1px solid #eedc00 }                                       /* 11144 */
.box-rack { margin-bottom:16; position:relative; padding:16; border-radius:.5rem }    /* 11148 */
.box-rack:has(.form-check.form-boxed) .box-wrap::before {                            /* 5545  */
  height:100%; width:100%; content:" "; border-radius:.5rem; position:absolute; z-index:0 }
.box-rack:has(… input[type=radio]:checked) .box-wrap::before { border:2px solid #0047bb }  /* 5564 */
.box-rack:has(… input[type=radio]:checked) { background-color:#f2f8ff }              /* 5568  */
.box-recommended.box-rack:has(.form-check.form-boxed) { border-color: transparent }  /* 5572  */
.box-recommended.box-rack:has(.form-check.form-boxed) .box-wrap::before { border:1px solid #eedc00 }  /* 5576 */
```

La regola `:checked` (0,6,2) **batte** la `recommended` (0,5,1): il primo box — che porta
tutte e due le classi — rende **blu 2px** con fondo `#f2f8ff`, non giallo. Il bordo esterno
resta `1px solid rgba(0,0,0,0)`, cioe' **trasparente e occupante**.

> **Contare la specificita' a mano su una catena di `:has()` e' il tipo di conto che torna e
> sbaglia.** Il controllo che chiude e' misurare il `::before` reso — `2px solid rgb(0,71,187)`
> a 1088×120 — che dice anche *quale* dei due bordi si vede e su quale nodo sta.

### L'aritmetica, verificata alle quattro bande

```
line box della label = altezza + 6 (discesa dell'inline-block); + 4 di margin-bottom  → 10
box 1 (recommended, checked):  1 + 16 + [30 + 10 + 8 (ul mt) + 40 (li)] + 16 + 1 = 122   (xs 162)
box 2/3 (semplici, unchecked):     16 + [28 + 10 + 24]              + 16     =  94   (xs 118)
row2 = 122+16 + 94+16 + 94+16 + 24 (pb della .form-group) = 382                       (xs 470)
row1 = 24 (h3 mt) + 30 (h3) + 8 (h3 mb) + 24 (p) + 24 (mb-4) = 110                    (xs 134)
fieldset = 110 + 382 + 8 (separator pb) + 8 (filetto) = 508                           (xs 620)
```

⚠ **Il rientro dei loghi e' 31, non 36**: la `ul` porta `margin-left: -5`, quindi
`36 − 5`. La descrizione del set diceva 36 ed era sbagliata. Passo dei `li` **57,5** =
53 (immagine) + 4,5 (whitespace inline); `li` alto 40 = 36 + 4 di `pb-1`.

### `toggle-boxed-group` riconciliato — sette correzioni

| | prima | dopo |
|---|---|---|
| `acceptance-marks` | pad `[12,0,5,36]`, gap 8, HUG | pad `[10,0,4,31]`, gap **4,5** legato a `measure/inline-space`, `counterAxisSpacing` 4, `layoutWrap: WRAP`, FILL |
| le sei `Payment Icon` | 48×32 | **53×36** |
| prima icona | `Carte/Conto BancoPosta` (blu, remota) | **`payments-PagaPp`** (page `Asset`) |
| allineamento del Radio | MIN/CENTER sulle due recommended | MIN/**MAX** (il tag e' a filo sotto la label) |
| `toggle-single` text | TEXT `HEIGHT` dentro un frame `FILL` | TEXT `WIDTH_AND_HEIGHT`, frame `HUG` |
| etichetta del `.tag` | «Tag label» sulle due **visibili** | «Piu' rapido» (84, kit 84,1406) |
| wrap del tag | `paddingLeft: 0` | **4,5** legato a `measure/inline-space` |

Altezze delle quattro varianti: 151/151/153/153 → **152/152/154/154**. Descrizione riscritta
per intero in forma stabile (nessun `<`, `>`, `&`, `'`, `"`), 3794 caratteri, zero entita'.

> **Il degenere `FILL` dentro `HUG` costa 24 pixel e si presenta come un difetto di
> contenuto.** Scritte le tre etichette, il primo box e' passato da 122 a **146**: il frame
> `text` di `toggle-single` era `FILL` dentro un genitore che hugga, quindi il TEXT restava
> inchiodato a 44 e «Paga ora» andava a capo. Il rilevatore non e' l'altezza, e' la larghezza
> del TEXT confrontata con la sua stringa.

> **L'etichetta «Tag label» stava sulle due varianti in cui il tag e' VISIBILE, e «Piu'
> rapido» sulle due in cui e' spento.** Incoerenza fra fratelli preesistente, che non chiede
> il kit per essere aperta: chi aveva scritto il testo giusto l'aveva scritto dove non si
> vede.

> **Lo spazio inline fra l'etichetta e lo `«span.tag»` vale 4,5 e un TEXT che hugga lo
> tronca.** La riga usciva 196 contro i 199,73 del kit; il portatore e' il `paddingLeft` del
> wrap del tag, legato a `measure/inline-space` — lo stesso token del gap fra due `.btn`.
> Residuo dichiarato ≈0,77.

### L'asset: cascata al terzo gradino

`payments-PagaPp` non e' in library (la ricerca del 06/09 trova solo logotipi) e non era nella
page `Asset`: creata la scheda `payments-PagaPp 106×72 (reso 53×36)` clonando quella di
`payments-bp`, con l'@2x del kit.

> ⚠ **`upload_assets` ha posato l'immagine su un frame 400×300 della page «Cover»** invece che
> sul nodo chiesto — la trappola gia' documentata. Si legge l'`imageHash` dalla risposta, lo si
> scrive a mano nei `fills` del COMPONENT e **si rimuove il nodo posato**.

> ⚠ **Clonare la scheda di `payments-bp` produce un figlio di tipo COMPONENT**, cioe' un
> secondo `payments-bp`, non un'istanza. Si riconosce da `tipoVecchio: "COMPONENT"` e si
> rimuove dopo aver inserito il componente nuovo.

⚠ Per `SEGNALAZIONE-LIBRARY.md`: `Carte/Circuiti Type=Maestro` e `Type=Mastercard` **non
scalano il logo interno** col frame (gli altri quattro circuiti si'), e `payments-PagaPp` manca
in library.

### Il clone nelle altre tre bande: zero numeri scritti

Tutto dentro fs7 e' `FILL`, quindi il clone rifluisce da se': **620 / 508 / 508** al primo
colpo, con `134+470` e box `162/118/118` a xs (dove le due description vanno a capo e i sei
loghi si dispongono su due righe grazie al `WRAP`) e `110+382` con `122/94/94` alle altre tre.

> ⚠ **`getNodeByIdAsync('20632:4121')` ha smesso di risolvere** dopo le scritture dentro le
> main dei box: l'id indirizzabile e' diventato `I20447:3796;11763:3100;20632:4163`. Si
> ricammina da `pill.children[0].children.find(c => c.name === 'form').children[7]`.

### Il conto aggiornato

| | xs | sm | md | lg |
|---|---:|---:|---:|---:|
| form dopo fs7 | 8198,79 | 5625,88 | 5505,88 | 5397,88 |
| form nel kit | 9834,03 | 6802,13 | 6682,13 | 6574,13 |
| **residuo** | **1635,24** | **1176,25** | **1176,25** | **1176,25** |

Restano **fs8** (403/280/280/280) e **fs9** (1232,25/896,25/896,25/896,25) — somma
1635,25 / 1176,25 / 1176,25 / 1176,25, cioe' il residuo alla cifra.
⚠ **fs9 non ha la classe `.separator`**: padding 0, nessun filetto, quindi niente +16.

## Giro 20 — fieldset 8 «Campi con label relative» (06/09)

Fieldset **403 · 280 · 280 · 280**, il kit alla cifra alle quattro bande; form
**8601,7871 / 5905,8799 / 5785,8799 / 5677,8799**. Cancello: 204 righe, `ok: true`, zero
stantie e zero sbordi, quattro parti confrontate **riga per riga** — e la baseline di p3 e'
cambiata, per una ragione che non e' di questo giro (§ in fondo).

### Il kit, misurato (`node tools/gate/sonda_uiform_fs.mjs 8`)

Aritmetica verificata a tutte e quattro le larghezze, da non ri-derivare:

```
cella = 25 (line box del .control-label inline-block) + 4 (mb della label)
      + 40 (input) + 24 (pb della col) = 93
riga1 = 24 (mt dell'h3) + 30 (h3) + 24 (mb-4; il mb 8 dell'h3 ci collassa dentro) = 78
riga2 = 93 + 93 = 186   (due linee di float da sm)          — a xs 279, tre impilate
fieldset = 78 + 186 + 8 (pb del separator) + 8 (filetto) = 280            — a xs 403
```

⚠ A xs l'`h3` va a capo e la riga1 vale **108**.

Gli addon del kit, misurati: prefisso **«+39» 46,53** · **«€» 26,64** · bottone in coda
**48** · addon di sola icona **46**.

> **Il decimale non e' un secondo campo affiancato: e' un addon che porta il proprio
> bordo bianco.** `.input-group-addon-decimals` (`core.css:5220`) ha
> `border-left: 1rem solid #fff !important` e `padding: 0`, e il suo `input` ha
> `min-width: 2.25rem`; l'addon che lo precede prende `padding-left: 8` da
> `.input-group > .input-group-addon:last-child` (`:5188`). Quindi **16 + 8 + 36 = 60**, e
> la virgola **esiste** — e' il `::before` dell'addon (`:5231`, `left: -1rem`), non un
> carattere dentro il testo. Chi modella «due campi con una virgola in mezzo» inventa un
> elemento e sbaglia la larghezza di 16.

### Tre difetti di famiglia, ognuno censito prima di scrivere

Nessuno dei tre e' di questo fieldset: li ha nominati il fatto di doverlo comporre.

| difetto | censimento | esito |
|---|---|---|
| `.text-input-input-field-prefix` `type=monetary` con `padding [0,8,2,8]` dove i quattro fratelli hanno `[0,0,2,0]` | **zero consumatori vivi** | prefisso **27** contro i 26,64 del kit |
| il TEXT dei centesimi referenziava `cent-placeholder` in tre `content=value` su sei | le altre tre erano **gia'** su `cents` | property allineata sulle sei |
| `itemSpacing: 8` sul frame `input` di `text-field` | **20 istanze vive su cinque schermate chiuse** | 8 → **0** sulle 16 varianti |

> **L'incoerenza fra fratelli ha aperto tutti e tre i casi, e in due su tre la maggioranza
> era dalla parte del torto.** Sul prefisso `monetary` erano quattro contro uno; sui
> centesimi tre contro tre — cioe' un set spaccato a meta', che e' la firma piu' pulita di
> tutte: *nessuna misura del kit serve per sapere che una delle due meta' e' sbagliata.*

> **Il gap del frame `input` era un valore che il kit non ha.** Nel kit addon e input sono
> **a filo**: la distanza la portano i loro padding. Sugli addon in coda il confine cade
> identico (485 in tutti e due i modelli) — quindi il difetto era **inerte** su quel ramo —
> e sui prefissi il testo si sposta di **8,36 verso il kit**. Un difetto che vale zero su
> meta' della popolazione e' esattamente quello che sopravvive a un cancello.

> ⚠ **E il gap non e' bastato scriverlo: la geometria restava stantia.** Letto `input-text`
> a `x=35` e poi ancora a `x=55` **dopo** la scrittura, avevo concluso che non fosse
> attecchita; `gapIstanza: 0` e `gapMain: 0` dicevano il contrario. La sciolgono i due
> tocchi di perturbazione (`inp.itemSpacing = 0.01; inp.itemSpacing = 0`): **28 nodi da 55
> a 47** in sandbox. *Una lettura che conferma il valore vecchio due volte non e' una
> conferma: e' la stessa lettura stantia due volte.*

**E otto celle di fs1 portavano il prefisso telefonico dove il kit da' «€»** — difetto
preesistente che il giro su fs8 ha reso visibile, corretto con lo `state` che segue il campo
(`disabled` su «Importo totale 2»).

### La composizione: nessun numero d'altezza scritto

Struttura, la stessa dei sette fieldset precedenti: `fieldset.separator` (pad `[0,0,8,0]` +
filetto 8 legato, `INSIDE`, `strokesIncludedInLayout`) → `row` → `col-sm-12` (pad
`[24,0,24,0]`, che sono il `margin-top` dell'`h3` e il `mb-4` del box) → `box-editable-area`
gap 8 → `h3.area-heading`; poi la `row · WRAP` con gap 24 e le celle a `minWidth`/`maxWidth`
per banda (356 · 323 · 433 · 533).

Le tre celle: **[1]** `.form-group` con `input-group` e bottone `005a-info-m` in coda;
**[2]** `has-error` con l'icona `input-state-error.svg` **dentro la label**; **[3]**
`role=group` con prefisso «€», input e addon decimali.

> **Il +1 della `.form-group` semplice sta come override d'istanza, mai sul set.** Il kit ha
> **due** pattern di campo — `form-group-abs` con la label flottante misura **92**, la
> `.form-group` con la `control-label` inline-block ne misura **93**, e il pixel e' la line
> box di 25 contro i 24 del testo. E' la regola gia' pagata su `landing` il 19/08: mettere
> il +1 sul set rompe tre schermate chiuse.

Le altre tre bande sono cloni: tutto dentro il fieldset e' `FILL` sulla riga e vincolato dai
morsetti per banda, quindi rifluisce da se'.

### ⚠ La baseline di p3 era un fotogramma, e il +44 non e' di questo giro

Il cancello riportava p3 a `2724304731 / 149307,2947` contro i `2215576801 / 149263,2947`
in repo: **+44**, su una parte che questo giro non poteva toccare. Isolato prima di
scrivere qualunque cosa nella base:

- si e' mossa **una riga sola** — `ui-elements-form lg`, da 20267,875 a **20311,875**;
- il delta e' la pillola **`Message`**, che rende 3042,40 contro i 2998,38 del kit:
  **+44,02**, cioe' la stessa firma del residuo **+48,02** gia' dichiarato a sm;
- il frame lg contiene **zero istanze di `text-field`**, quindi nessuna scrittura del giro
  poteva raggiungerlo;
- tre letture indipendenti (`height`, `absoluteBoundingBox`, primo figlio) concordano su
  20311,875.

> **La baseline del giro precedente era una scatola non ricalcolata, e il residuo lg di
> `Message` ci stava dentro nascosto.** Non e' una regressione: e' la misura che ricomincia
> a dire la verita' — la stessa forma gia' vista sui frame di pagina `FIXED` e sul campione
> di ricalcolo. Il rilevatore che lo prova non e' l'impronta (che dice solo «qualcosa si e'
> mosso») ma il **confronto riga per riga** piu' la domanda *questa riga condivide qualcosa
> con cio' che ho scritto?*

Base aggiornata (`p3.txt` → `unisci_altezze.py` → `monta_altezze.py`), e
`impronta_altezze.py` conferma le quattro impronte contro Figma:

```
p0 4117266960 Σ 197540,8026 · p1 1247644613 Σ 151950,4647
p2 4023977461 Σ 149864,7085 · p3 2724304731 Σ 149307,2947     unione Σ 648663,2705
```

### Il conto aggiornato

| | xs | sm | md | lg |
|---|---:|---:|---:|---:|
| form dopo fs8 | 8601,79 | 5905,88 | 5785,88 | 5677,88 |
| form nel kit | 9834,03 | 6802,13 | 6682,13 | 6574,13 |
| **residuo** | **1232,24** | **896,25** | **896,25** | **896,25** |

Cioe' **fs9 alla cifra** (1232,25 / 896,25 / 896,25 / 896,25): e' l'unico che resta.
⚠ **fs9 non ha la classe `.separator`**: padding 0, nessun filetto, quindi niente +16.

> ⚠ **E la prima stesura di questa tabella portava 1176,25 su tre bande su quattro: e' la
> riga del giro PRECEDENTE, ricopiata a mano.** Sesta volta in questo repo che un dato
> prodotto dalla macchina viene ri-digitato e ci si mette dentro un errore — e stavolta la
> firma era leggibile senza ricalcolare: un residuo che non cala su tre bande dopo aver
> composto un fieldset alto 280 su tutte e quattro e' impossibile per costruzione. *Il
> controllo costa una riga di aritmetica: `kit − form`, calcolato invece che copiato.*


## Giro 21 — fieldset 9 «Textarea» (06/09): dieci su dieci

Ultimo fieldset. Il form esce **9834,0371 · 6802,1299 · 6682,1299 · 6574,1299** contro i
9834,03 · 6802,13 · 6682,13 · 6574,13 del kit — **|Δ| ≤ 0,008 alle quattro bande** — e il
fieldset **1232,25 · 896,25 · 896,25 · 896,25**, cioe' esattamente il residuo che il giro 20
aveva predetto. Σ della schermata **30270,53 → 22450,00**. Cancello: 204 righe, `ok: true`,
zero stantie e zero sbordi, **quattro impronte identiche alla baseline in repo** — ed era una
previsione, non una speranza, perche' il censimento diceva zero consumatori.

### Il kit, misurato (`scratchpad/uiform-fs9.json`, quattro bande)

Markup: `col-sm-12 > box-editable-area mb-4 > h3.area-heading`, poi **quattro righe**, ognuna
`col-sm-6 col-sm-push-6` (un `div.mt-0.mb-6.my-sm-4` con dentro un `p` che apre con uno
`strong`) + `col-sm-6 col-sm-pull-6` (`.form-group.form-group-abs` con `label.control-label` e
`textarea.form-control rows="6"`). Aritmetica, da non ri-derivare:

```
riga1 = 24 (mt dell'h3) + 30 (h3) + 24 (mb-4; il mb 8 dell'h3 collassa) = 78
campo = 28 (mt del .form-group-abs) + textarea + 24 (pb)
        textarea = 151,0625 con bordo 1px · 153,0625 con bordo 2px
testo (da sm) = 24 + 48|72 + 24 = 96|120        (my-sm-4)
testo (xs)    = 72, margini [0,0,40,0]          (mt-0 mb-6)
riga (da sm)  = max(campo, testo) = 203,0625 | 205,0625
riga (xs)     = 72 + 40 + 175,0625|177,0625 = 287,0625 | 289,0625
                       ↑ max(mb-6 40, mt del form-group 28)
```

Celle: xs 356 (impilate), sm 323, md 433, lg 533 = `(contenuto − 24)/2`. Vernice: base 1px
`#CCCCCC` su fondo `#FFFFFF` raggio 8; errore 2px `#BA1B1B`; valid 2px `#006D36`; disabled 2px
**tratteggiato** `#C6C6C9` a fondo trasparente, con la label `#909194`.

⚠ **fs9 non ha `.separator`**: padding 0, nessun filetto, niente +16. Il giro 20 l'aveva gia'
scritto e la misura lo conferma.

### `textarea` e' l'unico membro senza classe di una lista di quattordici selettori

`core.css:5075-5092` dichiara `border: none; border-bottom: 1px solid #909194; padding: 0 8px;
height: 2.5rem` per quattordici selettori. Dodici sono `input[type=…]` (specificita' 0,1,1) e
uno e' `select.form-control` (0,1,1): tutti battono `.form-control` di Bootstrap (0,1,0). Il
quattordicesimo e' **`textarea` nudo** (0,0,1), e **perde**. Misurato dal DOM: l'`input` rende
la regola del kit, la `textarea` rende `1px solid #CCCCCC` su quattro lati con `padding: 6px
12px` e `height: auto`.

> **`height: auto` serve** — senza, `rows="6"` non avrebbe effetto. Il difetto e' il **bordo**,
> e il rimedio e' una riga: `textarea.form-control` invece di `textarea`. Registrato come
> `CENSIMENTO.md` §40, e in Figma si modella la resa — cioe' il bordo di Bootstrap — perche' il
> criterio e' la fedelta' al reso.

### La famiglia `text-area`, riconciliata — e il censimento che l'ha resa gratis

Quattro correzioni sulle 15 varianti (`8841:158115`, page Input), tutte a **zero consumatori
vivi**: verificato con **due metodi che hanno punti ciechi diversi** — `getInstancesAsync` per
variante (che non vede le istanze dentro uno SLOT) e una camminata su tutte e 18 le page con
`skipInvisibleInstanceChildren = false` (~165k nodi). Zero da tutti e due, ed e' questo a
rendere il giro a rischio nullo.

1. **`strokesIncludedInLayout = true`** sul frame `input` di tutte e 15 — la ricetta della
   superficie, cioe' il `border-box` del CSS.
2. Il legame di **`minHeight` spostato da `input` a `input-text`**, e il token
   `component/text-area/min-height` ri-valorizzato **151,06 → 137,0625** (= 151,0625 − 12 di
   padding − 2 di bordo): cosi' la scatola **deriva** come `contenuto + 12 + 2 × spessore`
   invece di essere dichiarata.
3. I **quattro spessori per lato legati** a `stroke/default` (stati 1px) o `stroke/strong`
   (stati 2px). Prima: 4 varianti su 15 legavano `stroke/default`, undici scrivevano un **2
   letterale**.
4. `label-container`: `paddingTop 2,32`, `paddingBottom 0`.

Verifica in chiamata pulita: **15 su 15 al kit alla cifra** — 203,0625 con 1px e 205,0625 con
2px, **e il secondo numero non e' mai stato scritto**.

> **Con `counterAxisAlignItems: 'CENTER'` conta solo la DIFFERENZA dei due padding**, non i
> loro valori: `padTop − padBottom = 2 × 3,16 − 4 = 2,32` mette il testo alto 24 a 3,16 e
> l'icona di stato alta 14 a 8,16 (il kit da' 7,94). Le altezze non si muovono perche' la
> banda e' `FIXED 28`.

### L'etichetta flottante 5px troppo in alto — e perche' e' stata corretta solo qui

Il cancello visivo l'ha nominata; nessun cancello numerico poteva vederla, perche' la banda
della label e' `FIXED 28` e l'altezza non cambia. La causa e' in `core.css:4816-4920`:

```css
.form-group.form-group-abs { margin-top: 1.75rem }                            /* 4816 */
.form-group.form-group-abs label { left:8px; top:.375rem; position:absolute }  /* 4851 */
.form-group.form-group-abs label.active,
.form-group.form-group-abs label.stable {
  transform: translateY(-116%); font-size:.875rem; top:3px; left:0 !important } /* 4868 */
```

→ la label alzata sta a `28 − (1,16 × 24 − 3) = **3,16**` dalla cima della banda, e ne restano
**0,84** al campo. Con una label alta 25,1875 (le righe con icona) sono 1,7825.

> **La stessa ricetta e' aperta da giorni su `text-field` (`RESIDUI.md` §6) e li' resta
> aperta, perche' `label-container` serve DUE pattern e su `text-field` il caso e' ambiguo.**
> Qui non lo e': un grep sul markup dice che **tutte e quattro le textarea del kit sono
> `form-group-abs`**, quindi per `text-area` il pattern e' unico e la correzione e' esatta per
> costruzione. *Un difetto identico su due famiglie non e' la stessa correzione: a decidere e'
> quanti pattern del kit quella famiglia deve servire.*

### Il cancello visivo

`8,49 / 7,12 / 5,30 / 4,32 %` (soglia 12), ogni regione minimizza a **`(0,0)`**, le estensioni
d'inchiostro coincidono riga per riga, i colori dominanti combaciano e i secondari del kit sono
frange di antialiasing sub-pixel.

> ⚠ **Il primo diff diceva 76,61 %, e non era il fieldset.** La page `.backup` ha il canvas
> `#CCCCCC` e traspariva attraverso il fieldset trasparente, mentre lo scatto d'elemento del
> kit ha dietro il bianco della pillola. Avvolto ogni clone in un frame bianco: **9,06 %**.
> Poi **tutte** le regioni minimizzavano a `dy = −1` — lo scatto del kit e' 898px dove Figma ne
> rende 897, perche' l'origine dell'elemento e' frazionaria. Ritagliata una riga dal kit prima
> di confrontare: **4,71 %**. *Due volte di fila il numero grosso era del protocollo, non del
> file — e la firma di tutte e due e' che il diff sia UNIFORME.*

> ⚠ **`get_screenshot` non accetta un nodo dentro lo slot di un'istanza**: prima «Node ID must
> be in the format "123:456"» sul percorso `I…;…`, poi «invalid node selection» sull'id nudo.
> Si clona il fieldset alla radice di una page e si scatta li' — e poi si rimuove il clone,
> verificando che sia sparito.

### Il conto

| | xs | sm | md | lg |
|---|---:|---:|---:|---:|
| form Figma | 9834,0371 | 6802,1299 | 6682,1299 | 6574,1299 |
| form kit | 9834,03 | 6802,13 | 6682,13 | 6574,13 |
| **Δ** | **+0,0071** | **−0,0001** | **−0,0001** | **−0,0001** |

Fieldset a lg: `[550, 1163, 394, 1114, 486.88, 310, 872, 508, 280, 896.25]`.
**Dieci fieldset su dieci**, e nessun numero di altezza scritto: i padding nominano margini
veri del kit, le celle derivano da `FILL`, e i 205,0625 degli stati a 2px escono dal modello di
`text-area`.


## Le dieci pillole in `#main`, e il riordino all'ordine del kit (06/09)

Spostate dalla sandbox e riordinate: la schermata passa da **Σ 30270,53 a Σ 51,84**, e per la
prima volta il suo delta e' dello stesso ordine di grandezza delle altre cinquanta.

| | xs | sm | md | lg |
|---|---:|---:|---:|---:|
| frame Figma | 39818,20 | 28345,59 | 27498,50 | 26968,00 |
| kit | 39821,03 | 28298,72 | 27499,58 | 26969,06 |
| **Δ** | **+2,84** | **−46,87** | **+1,07** | **+1,06** |

**Il riordino e' l'unica scrittura di questo giro che si verifica da se'.** Il kit mette
`OtherElements` **fra `Message` e `Buttons - Light`**; in Figma era ultimo. Spostarlo lascia
`#main` **identico alla cifra** — 39011,20 · 27800,59 · 26875,50 · 26345,00 prima e dopo su
tutte e quattro le bande — perche' un riordino non cambia ne' i figli ne' i gap. *Una
scrittura che non puo' muovere niente si verifica dal fatto che non muove niente*, ed e' la
stessa forma dei cambi di vocabolario.

E la guardia che l'ha autorizzato non e' l'ordine atteso ma i **tre invarianti prima di
scrivere**: dieci figli, `OtherElements` a indice 9, `Message` a indice 6. Con l'ordine atteso
soltanto, un giro parziale rimetterebbe a posto la meta' sbagliata senza fallire.

### Il residuo, scomposto pillola per pillola

| pillola | xs | sm | md | lg |
|---|---:|---:|---:|---:|
| `Table` | **+2,51** | **+1,00** | **+1,01** | **+1,01** |
| `Message` | 0 | **−48,02** | 0 | 0 |
| `OtherElements` | +0,38 | +0,19 | +0,13 | +0,11 |
| le altre sette | ≤0,05 | ≤0,04 | ≤0,04 | ≤0,04 |
| **Σ di banda** | **2,95** | **49,26** | **1,21** | **1,19** |

Cioe' il residuo e' **due voci nominate** — `Message` a sm, gia' dichiarata da giri, e `Table`
fra +1 e +2,5 — piu' rumore di float. La somma delle cause torna col delta di frame alle
quattro bande, che e' la prova che la scomposizione e' completa.

> ⚠ **E il «+44,02 a lg di `Message`» dichiarato dal giro 20 NON ESISTE.** Misurato in chiamata
> pulita dopo il ricalcolo completo, `Message` a lg rende **2998,40** contro i 2998,375 del kit:
> +0,025. Il 3042,40 del giro 20 era **una scatola non ricalcolata**, e la riga di base
> `ui-elements-form lg = 20311,875` la portava dentro — tant'e' che il frame e' cresciuto di
> **6656,13** invece dei 6700,13 della pillola piu' il gap, cioe' **6700,13 − 44**.
>
> Il giro 20 aveva letto la stessa firma nel verso opposto («e' la misura che ricomincia a dire
> la verita'»). Il verso giusto lo decide **il confronto col kit**, non l'aritmetica interna: un
> valore stantio e uno fresco producono tutti e due un delta che «si spiega», e a distinguerli
> e' solo il numero del lato codice. *Quando una riga di base si muove senza che tu abbia
> scritto niente, la domanda non e' «da dove viene il delta» ma «quale dei due valori combacia
> col kit».*

### Il cancello

204 righe, `ok: true`, zero stantie, zero sbordi, e **una riga mossa per parte** — le quattro
di `ui-elements-form`, nient'altro nel file:

```
p0 3953303198 Σ 207468,8377   ui-elements-form xs  29890,1602 → 39818,1953  (+9928,04 = 9912,04 + gap 16)
p1  235469389 Σ 158870,5955                    sm  21425,4551 → 28345,5859  (+6920,13 = 6896,13 + gap 24)
p2 2670892638 Σ 156672,8374                    md  20690,3750 → 27498,5039  (+6808,13 = 6776,13 + gap 32)
p3  497455233 Σ 155963,4236                    lg  20311,8750 → 26968,0039  (+6656,13 = 6668,13 + 32 − 44)
```

Unione Σ **678975,6942**. La tavola STATO e il marcatore di gruppo sono rigenerati dagli
**stessi insiemi** (48 ✅ · 1 🔄 · 2 ✂ · 4 ⬜ drawer), colonne alte 1512 = 54 × 28 su tutte e
quattro — che e' la verifica che nessuna e' andata a capo, e non il conteggio dei `\n`.

⚠ `ui-elements-form` passa da ⬜ a **🔄**: non e' chiusa — restano il cancello **visivo** su
tutta la pagina e i due residui nominati — ma «da fare» descriveva lo stato di prima che la
composizione cominciasse. *Il marcatore e' l'unica cosa che il file tiene a mano, quindi e'
l'unica che nessuno strumento rigenera al posto suo.*


## Venticinque variabili per cinque tabelle di vetrina (06/09) — rilievo dell'utente

Domanda: **«ma hai creato delle variabili per gli esempi di tabelle?? perche'?»**. Si', e sono
**25** — `component/table/{anagrafica, anagrafica-trasposta, pacchetti, pianeti, poster}/col-N-width`
piu' tre `colgroup-*` — con **672 legami**, tutti sul campo `width` di FRAME, tutti dentro la
pillola `GenericForm - Table` di `ui-elements-form`: **zero alias entranti, zero legami da
stile, zero consumatori altrove**. E stavano in `Responsive`, **pubblicate**.

**Perche' esistono.** Nel kit `table-layout: auto` da' colonne proporzionali al contenuto;
Figma divide lo spazio libero fra i figli `FILL` in parti **uguali**; e la `width` di un frame
dentro un'istanza non si scrive. Ne discende — ed e' scritto qui dal 13/08 su
`.building-blocks/table/row` — che *l'unico carrier possibile e' una variabile per modo*.

**Verificato con una prova controllata, e il vincolo regge**: su una cella legata, `unbind`
riesce, `resize(300)` risponde **ok e non fa niente** (la larghezza ricade su quella della
main, 215 = il valore di xs) e il **ri-legamento e' anch'esso un no-op**. Cioe' le variabili
non sono una scelta di eleganza: senza, quelle colonne non possono portare una larghezza per
banda.

> ⚠ **E la prova ha rotto il nodo su cui l'ho fatta.** `setBoundVariable('width', null)`
> **attecchisce**, `setBoundVariable('width', v)` no: l'asimmetria lascia la cella slegata e
> senza modo di rimetterla a posto scrivendoci sopra. Si ripara con **`resetOverrides()`
> sull'istanza che la contiene** — che pero' cancella *tutti* gli override della riga, quindi
> va catturato prima lo stato (qui il `characters: ''` della cella d'angolo dell'intestazione,
> che e' contenuto vero) e riapplicato dopo. Verificato in chiamata pulita: **48 celle su 48
> legate, pillola 4539,7598 a lg, quattro frame identici alla cifra**.
>
> *Una prova distruttiva va fatta su materiale usa-e-getta* — regola gia' scritta il 04/09 e
> saltata di nuovo. Il corollario nuovo e' piu' stretto: **quando la scrittura inversa non e'
> disponibile, la prova non e' reversibile per costruzione**, e va progettata sapendolo.

**Ma l'obiezione e' fondata, ed e' una questione di TIER.** Quei numeri sono larghezze
**derivate dal contenuto** di cinque tabelle d'esempio: nessuno le sceglie, nessuno le riusa,
e il prefisso `component/` asseriva che fossero token di sistema. Il precedente che sembrava
autorizzarle — `component/table/cap/col-{1,2,3}-width` — nasce per una pagina di
**produzione** (`cerca-risultati-luoghi`), che e' un altro caso.

Fatto: rinominate **`demo/table/...`** e `hiddenFromPublishing = true` su tutte e 25. Restano
sotto `component/table/` solo le undici legittime — `cell/padding`, `caption-gap`,
`border-width`, `responsive-viewport/indicator-width`, `caption/show-top-border`,
`viewport/border-width`, `column/label-width`, le tre `cap/col-*` e `col-spacing`. **Zero
pixel mossi**, impronta di p3 identica (497455233).

> ⚠ **Il nome di una variabile NON puo' cominciare con un punto**: `.demo/…` risponde
> *«in set_name: invalid variable name»*, e la chiamata transazionale non applica niente. Il
> punto come primo carattere e' la classificazione del tier **per i componenti**; per le
> variabili l'esclusione dalla pubblicazione la fa **solo** `hiddenFromPublishing`, e il
> namespace e' una convenzione di lettura. (La collection `.Demo` esiste ed e' nascosta, ma ha
> **un modo solo**: non puo' ospitare una rampa a quattro bande.)

> **Il gruppo nel nome di un token e' un'affermazione verificabile — quarta volta.** Dopo
> `fedbar/show-assistenza-label`, `top/show-label-user` e i due
> `component/card/detailed/*` dell'advantage, qui a mentire era `component/` su
> venticinque token in un colpo. E il costo non e' di resa: e' che il picker della libreria
> pubblicata offriva venticinque larghezze di colonna di una vetrina come se fossero scelte
> di design.


## Giro 22 (06/09) — i dieci commenti dell'utente, e i tre difetti che nessuna altezza vedeva

Passo 0 del ciclo, con `FIGMA_TOKEN` in ambiente: dieci radici aperte del 06/09, tutte
proiettate sui nodi e tutte con risposta pubblicata. ⚠ La REST **sa rispondere ma non
risolvere** — nessun endpoint (`POST/PUT/PATCH .../resolve` rispondono 404, `resolved_at` e' in
sola lettura): la spunta la mette una persona, quindi **la risposta e' il verbale** e porta la
misura, la correzione e dove sta la prova.

Cancello: **204 frame, `ok: true`, zero stantie e zero sbordi**, quattro parti confrontate riga
per riga — **200 righe su 204 identiche**, e le quattro mosse sono `ui-elements-form`, **+1
ciascuna**, cioe' la pagina che si avvicina al kit. Impronte
`1451243761 · 3239505324 · 1553767267 · 3976820568`, totale **678 979,6942**.
`classifica.py --form`: **Σ 49,84** — `-1,84 / +47,87 / -0,07 / -0,06`.

### Le icone di `link-lever`: il nero della library, e il tier che avevo saltato

I quattro glifi e le etichette erano gia' giusti; a divergere era **il colore del vettore**,
legato a **`🎨 Illu_Cross/Nero`** — il colore che l'icona remota si porta dietro — invece che al
token di ruolo. Il kit non lascia margine: `a svg { fill: #0047bb }` (`core.css:149`), cioe'
**l'svg segue `currentColor`**, e misurato sugli otto `a.link-lever` a 414 e 1334 il fill e'
`#0047BB` sui tre non attivi e `#FFFFFF` sull'attivo, icona 24x24 con `margin-right: 8`,
identico alle due larghezze (`scratchpad/sonda-linklever.mjs`).

Corretti i **16 nodi di pagina** (12 `enabled` + 4 `active`) con la ricetta del grezzo-prima-del-
legame; zero residui al giro 17 della passata idempotente.

> ⚠ **E il tier giusto l'ho toccato dopo, rileggendo il set: le TRE varianti della main erano
> ancora sul nero della library.** «Source before instances» e' la prima delle tre regole, e
> l'avevo applicata al contrario — sedici istanze corrette sopra un main sbagliato. Corretto
> anche il main, con la ricetta che il kit detta senza inventare niente: **l'icona prende il
> token GEMELLO di quello dell'etichetta accanto** — `label/enabled` → `icon/enabled` (#0047bb),
> `label/inverted` → `icon/inverted` (#ffffff) — e la guardia si rifiuta se il gemello non
> esiste o se l'etichetta non e' legata a un token noto.

> **La correzione del main e' inerte per costruzione su ogni consumatore, e il censimento lo
> dice PRIMA di scrivere.** `icon-wrap` e' `visible: false` su tutte e tre le varianti e cablato
> alla BOOLEAN `Has icon`: le **215 istanze** del set (156 `enabled`, 59 `active`, di cui 104
> sulle pagine di esempio) l'icona non la mostrano — nel kit `.link-lever` **in produzione non
> ha nessuna icona**, esiste solo nella galleria. Quindi il main sbagliato non produceva un
> pixel di differenza, e il difetto era invisibile a tutti e tre i cancelli: e' proprio il caso
> in cui il tier conta piu' della resa, perche' il primo consumatore che accende l'icona la
> riceve nera.

### Lo slider: l'asse `value` enumerava tre valori e il kit ne rende tre ALTRI

Quattro difetti in uno, con una radice sola — il set `slider` aveva `value = 0 | 50 | 100`,
mentre le tre `.container-range-slider` del kit valgono **25, 75 e 50 (disabled)**. Costruite le
tre varianti che il codice usa davvero (`enabled/25` **20792:43**, `enabled/75` **20792:52**,
`disabled/50` **20792:66**; asse ora `0 · 50 · 100 · 25 · 75`) e ripuntate le **12 istanze**,
guidando lo scambio dal **nome del frame** (`form-range · value 25`, `… value 50, disabled`) e
riscrivendo la larghezza dopo `setProperties`, che la riporta a quella della variante d'arrivo.

> ⚠ **La bolla stava 13px fuori posto e il carrier non era scrivibile dov'e' il difetto.**
> `Slider Label` e' un sottolivello dell'INSTANCE `.slider-item`, quindi `x` risponde
> *«cannot be overridden in an instance: relative-transform»* e la chiamata transazionale
> annulla tutto. Si scrive sul **main** di `.slider-item` (`lab.x = (12 − 4,5) − 41,56/2 =
> **−13,28**`), che e' condiviso dalle dodici.

> ⚠ **E una variante rendeva «50» al posto di «25» per un override che avevo lasciato io** in
> una prova controllata di due giri prima. Il round-trip della variante **non lo scioglie**:
> viveva su `Slider Label.componentProperties` (`value#2276:0`, TEXT «50») ed e' caduto solo con
> `resetOverrides()` su quel nodo. *Una prova controllata va ripristinata nella stessa chiamata
> in cui la fai: un override lasciato dietro si presenta due giri dopo come un difetto del
> modello.*

**Fatti del kit da non ri-derivare** (`scratchpad/sonda-formrange.mjs`, 3 slider x 4 larghezze,
12 punti per formula, **esatte tutte e due**):

| | formula | verifica |
|---|---|---|
| traccia riempita `.form-range-track` | **`(W − 16)·v/100`** | 85 · 255 · 170 a W=356; 163,5 · 490,5 · 327 a 670; 218,5 · 655,5 · 437 a 890; 268,5 · 805,5 · 537 a 1090 |
| centro della bolla `output` | **`(W − 25)·v/100 + 8`** | `left` meno `translateX(−box/2)`, esatto a tutti e dodici i punti |

`output` e' 14/20 peso 600 `#0047BB`, `padding: 4px 12px`, raggio 4, `top: -32`; la `.form-range`
e' alta 32 con `margin-bottom: 48`, la label 24 con `margin-bottom: 24` → **81** di contenitore.
⚠ I due 16 e 25 non sono lo stesso numero: **16 e' la larghezza del pomello** (la traccia
riempita finisce sul suo bordo SINISTRO, non sul centro), **25 e' la costante che il kit usa per
la bolla** — quindi nel kit la bolla non e' centrata sul pomello, deriva a sinistra di `9v/100`.

⚠ **Residuo dichiarato, misurato a dodici punti** — `RESIDUI.md` §47: il componente modella la
percentuale **pura** (`W·v/100`), il kit la percentuale **della corsa** (`W−16`), e la
differenza e' `16·v/100` → **+4 / +8 / +12** a v = 25/50/75, costante alle quattro bande. Sulla
bolla il residuo e' **−5,94 / −0,39 / +7,17**, cioe' quasi zero a meta' corsa. Non e' un valore
da correggere ma una **forma**: il termine costante del kit non sopravvive a un ridimensionamento
proporzionale, e il vincolo `SCALE` e' l'unica cosa che tiene la variante coerente a quattro
larghezze da una sola tela.

### La tabella `pacchetti`: la cella che non detta l'altezza si fermava prima del bordo

Le righe combaciavano col kit alla cifra, e **le celle che non dettano l'altezza erano `HUG`**,
quindi piu' corte della propria riga: il filetto inferiore si fermava prima. **21 celle su 192**
(12 righe x 4 celle x 4 bande), **tutte a sm** — esattamente la banda in cui il kit manda a capo
il testo di una cella e la riga passa da 73 a 97.

Riparate con la procedura sicura, che non scrive nessun numero: si leggono i **naturali**
portando tutte le celle a `HUG`, si trova quella che detta il massimo, e si portano a `FILL`
**tutte tranne lei** — perche' *un `FILL` ha bisogno di qualcuno che non sia `FILL`*. Dopo:
righe 73 · 97 · 73 · 73 identiche a prima, **zero celle corte su 192**, 30 `FILL` a sm e 9 alle
altre tre bande.

### ⚠ Il falso +44 a lg, e il verso in cui la lettura stantia inganna

Dopo lo scambio delle dodici istanze il frame lg risultava **+44**. Ho sceso le dieci pillole
(tutte al kit al centesimo), header, `main` e footer, e il frame era in realta' fermo a
**26969,0039**: era una **lettura nella stessa chiamata della scrittura**. La regola era gia'
scritta qui — *una verifica che condivide la call con la scrittura non e' una prova* — ma sempre
nella forma «una correzione che sembra non arrivare». **Vale identica nel verso opposto**, e in
quello costa di piu': un difetto che *sembra comparire* manda a smontare pezzi sani, mentre uno
che sembra non arrivare fa solo ripetere la scrittura.


## Giro 23 (06/09) — «tranne le iconcine valid/warning»: il colore sta nell'ASSET, non nel CSS

Rilievo dell'utente, e la misura lo conferma alla lettera: **`error` era corretto, `success` e
`warning` no**. Quella partizione — due su tre — e' gia' mezza diagnosi, perche' un difetto di
modello sbaglierebbe tutte e tre.

**Fatto del kit da non ri-derivare.** L'indicatore di stato di un campo e' un `«img»` nel markup
(`«span class="icon"»«img src=".../input-state-warning.svg"»`, `pills-light-genericform.html:53`),
e **il disco porta il colore dell'SVG, non quello del CSS**. I due divergono su due stati su tre:

| stato | disco (fill dell'SVG) | etichetta e bordo (CSS) | coincidono? |
|---|---|---|---|
| success | **`#047B42`** | `#006D36` (`color/green/40`) | **no** |
| warning | **`#E47701`** | `#DF7400` (`color/orange/40`) | **no** |
| error | `#BA1B1B` | `#BA1B1B` (`color/red/40`) | **si'** |

`#047B42` compare **una volta sola in tutto il kit**, dentro `input-state-success.svg`; `#E47701`
solo dentro `input-state-warning.svg` — e come `color/orange/focus`, che pero' e' l'anello di
fuoco. I tre SVG sono 18x13 con `rx 6.5`, resi a `width: 1.25rem` con `padding-bottom: 2`
(`core.css:4968`), quindi **inchiostro 20 x 14,4375** in una scatola da 20 x 16,44.

**La causa era una mia correzione precedente.** Il giro del 03/09 aveva letto `#047B42` come *un
valore sbagliato* — «il verde di successo del kit e' `#006d36`… ⚠ questa cambia il colore reso» —
e lo aveva legato a `color/feedback/icon/success`. Il numero citato era vero (il CSS quel verde
ce l'ha) e la conclusione falsa: **due carrier diversi dello stesso campo portano due valori
diversi, e nessuno dei due e' sbagliato.**

> **«Il kit ha questo valore» non e' una prova finche' non dici DOVE.** `#006d36` sta nel CSS,
> `#047B42` nell'asset, e stanno nello stesso campo a un pixel di distanza. Il controllo che li
> separa costa un `grep` per file: *un colore va cercato in tutte e due le sorgenti, e il
> discriminante e' quale delle due dipinge il nodo che stai guardando.*

Fatto: tre token al tier del componente, ognuno con l'SVG in descrizione —
`component/input/state/background-{success,warning,error}`. I primi due **letterali dichiarati**
(uno non ha primitivo, l'altro coinciderebbe con `color/orange/focus`, che e' un'altra ancora);
il terzo **alias di `color/red/40`**, perche' li' e solo li' l'SVG usa davvero la rampa.
L'asimmetria fra i tre fratelli e' vera e sta scritta in tutte e tre le descrizioni.

Verificato **sul raster**, che e' l'unico giudice di un colore legato: campionando le tre fasce
del set escono `#ba1b1b · #e47701 · #047b42`, cioe' i tre fill degli SVG alla cifra. Cancello:
**204 frame, quattro impronte identiche al baseline** — un colore non impagina, ed e' la ragione
per cui il difetto e' sopravvissuto a tutti e tre i cancelli e l'ha nominato un essere umano che
guardava.

⚠ **Trovato misurando, non corretto**: il disco Figma e' **20 x 14** dove l'inchiostro del kit e'
**20 x 14,4375** — `RESIDUI.md` §48. E' 0,44 px su 135 istanze, quindi non e' una riga: chiede il
suo giro, che deve anche spiegare le **12 istanze a 18 x 11,56**, che non sono nemmeno una scala
uniforme delle altre (11,56/18 = 0,642 contro 14/20 = 0,7).

### E il render sbagliato mascherava un difetto vero: l'etichetta warning

Il secondo messaggio dell'utente — **«non e' un fatto di colori... e' proprio l'icona che non ha
il cerchio sul kit!»** — descriveva un affiancamento in cui su «Validato» non compariva nessuna
icona e su «Avviso» l'etichetta era nera. Interrogati i nodi vivi, i fill leggevano gia'
`#047b42` e `#e47701` e `.input-state` era visibile su tutte e tre le varianti: quel PNG
(`scratchpad/uiform-gate/figma-lg.png`) **precedeva la correzione dei colori**.

> **Un raster salvato su disco e' una fotografia con una data.** Prima di costruirci sopra una
> diagnosi, va confrontato con lo stato che l'API riporta adesso — e qui la diagnosi che stavo
> per scrivere («manca il cerchio») era su un oggetto che nel file non esisteva piu'.

Il censimento del set `text-field` (`8841:166211`) fatto per rispondere ha pero' isolato un
difetto vero, **e non serviva il kit per aprirlo**: nel gruppo `feedback=warning`,
`content=placeholder` e `content=value` portano `#df7400` legato a `color/feedback/label/warning`
e **`content=none` portava `#1a1c1e` legato a `text`**. Una variante su tre fuori riga, con le
altre due a dire qual e' il valore giusto — e il kit conferma
(`.has-warning label` = `rgb(223,116,0)`).

Legata (grezzo prima del legame, perche' il render legge il grezzo), riletta in **chiamata
pulita**: nove varianti di feedback su nove coerenti, grezzo uguale al risolto,
`error #ba1b1b · warning #df7400 · valid #006d36` ognuna col proprio token. Cancello: **204
frame, quattro impronte identiche riga per riga** al baseline
(`1451243761 · 3239505324 · 1553767267 · 3976820568`, somma 678 979,6942), `ok: true`, zero
stantie e zero sbordi.

> **La correzione ha reso visibile il difetto che il render sbagliato nascondeva.** Finche' la
> pagina rendeva un'icona senza disco, l'etichetta nera si leggeva come parte dello stesso
> guasto; corretto il disco, e' rimasta da sola ed e' diventata leggibile. *Chiudere un difetto
> e' anche il modo di scoprire quello che ci stava dietro.*


## Il +44 di `Message` a lg: un pixel, e il difetto e' della famiglia (06/09)

Il cancello ha riportato **una riga mossa su 204** — `ui-elements-form lg` da 26969,0039 a
**27013,0039** — durante un giro di pulizia delle variabili che non poteva raggiungere quella
pagina. Isolata fino alla causa; la riga di base e' stata aggiornata, il difetto NON e' stato
corretto (e' della main, non della schermata) ed e' in `RESIDUI.md`.

### La scomposizione

Il delta sta tutto nella pillola `GenericForm - Message` (3042,40 contro i **2998,38** del kit),
dentro il **secondo `fieldset.separator`** (654 contro 610) e dentro i **due soli box a due
colonne** — `danger` e `warning`, gli unici con `col-xs-12 col-sm-8 col-md-9` + `col-xs-12
col-sm-4 col-md-3`; `success` e `info`, che hanno solo `col-xs-12`, sono esatti a tutte e
quattro le bande.

| banda | kit `p` testo | Figma TEXT | Δ | righe kit | righe Figma |
|---|---:|---:|---:|---|---|
| xs | 242 | 242 | 0 | 3 / 8 | 3 / 8 ✓ |
| sm | 362,66 | 354,67 | **−7,99** | 2 / 5 | 3 / 6 ✗ **+48** |
| md | 576 | 564 | **−12** | 2 / 4 | 2 / 4 ✓ |
| lg | 726 | 714 | **−12** | 1 / 3 | 2 / 4 ✗ **+44** |

Cioe' **il +48 dichiarato a sm da giri e il +44 di lg sono lo stesso difetto sullo stesso
nodo**, e md e' esatta solo perche' li' i 12 non attraversano nessuna soglia di riflusso.

### La causa: `layoutGrow` non esprime una proporzione

La riga `Txt + CTA` porta `layoutGrow` **3** sul testo e **1** sulla CTA — cioe' il 9/3 di
Bootstrap scritto come se Figma lo onorasse. Non lo onora: **spartisce il LIBERO in parti
uguali e conserva le basi**. Sulla main (`box-message-default-medium`, tela 940) le basi sono
**681 e 235**, cioe' il testo porta il **contenuto** di `col-md-9` e la CTA la **scatola** di
`col-md-3`: libero `940 − 681 − 235 = 24`, +12 ciascuno, e ne escono 693/247 dove Bootstrap da'
705/235. E' la confusione fra le due famiglie `tech/grid/width/{content,container}` dentro una
riga sola, e si propaga alle istanze come 738/262 (lg) e 378,67/201,33 (sm).

### Un pixel

L'inchiostro della stringa del box `danger` **su una riga sola** e' **715**; la scatola Figma
gliene da' **714**, il kit **726**. Un pixel decide la seconda riga, la seconda riga decide i 20
del box, i 20 decidono i 44 della pagina.

> **Una scatola dimensionata al pixel sul proprio inchiostro non e' un residuo: e' un
> interruttore.** Il difetto di modello (12px) c'e' a tutte e quattro le bande e produce un
> numero solo dove la soglia cade in mezzo — ed e' anche la ragione per cui il valore ha
> oscillato fra 2998,40 e 3042,40 nei giri precedenti senza che nessuno trovasse la causa.

### Le tre misure che hanno chiuso la domanda

1. **Ricalcolo completo foglie-per-prime del frame** (5100 nodi, radice per ultima) piu'
   rilettura in **chiamata pulita**: 3042,40 tre volte. Non e' geometria stantia.
2. **Il clone su una page**: i box uscivano 86 e 130 (i valori del kit) — e il clone era
   **internamente incoerente**, `txt` alto 32 con dentro un TEXT alto 48. ⚠ *Un clone appena
   creato e' lui la scatola non ricalcolata: la firma non e' il numero che ti aspetti, e'
   l'incoerenza fra un genitore `HUG` e il figlio che contiene.*
3. **L'inchiostro su una riga** (`textAutoResize = 'WIDTH_AND_HEIGHT'` su un clone
   usa-e-getta): 715 > 714. A quella larghezza le due righe sono **forzate**, quindi 2998,40
   non e' un valore che il modello attuale possa produrre.

E la cancellazione del giro di pulizia e' **esclusa**: i sei legami del TEXT
(`typography/body/*`, `Theme/text`) risolvono tutti, e nessuno e' lo stile o la variabile
cancellati.

> **Cancellare uno stile non cambia nessun valore, ma FORZA la ri-risoluzione della
> tipografia su tutto il file — e un relayout puo' sciogliere una scatola che era ferma da
> giri.** Il numero nuovo non e' una regressione della cancellazione: e' la stessa firma gia'
> scritta qui («la misura che ricomincia a dire la verita'»), e a distinguerla da una
> regressione non e' l'aritmetica interna ma la **prova strutturale** — qui l'inchiostro.

### Che cosa NON e' stato fatto, e perche'

Provato e **revocato**: portare la CTA a `FIXED` sull'istanza di lg. La resa tornava al kit
(box 86 e 130, frame 26969), ma `resize` e' un **no-op silenzioso** — quei nodi sono struttura
interna di un'istanza — quindi `FIXED` congela il valore della main (**247**, non i 250 del
kit), e il risultato sarebbe stato un compensatore d'istanza sopra un difetto di famiglia: 21
varianti e **75 istanze** che continuano a sbagliare, con la pagina che torna verde. E' il
pattern che questo repo paga ogni volta. La correzione va sulla main; voce in `RESIDUI.md`.

## Il 9/3 corretto sulla main (07/09) — e il meccanismo che due voci davano per certo

Chiuse insieme `RESIDUI.md` §43 e §54, che descrivevano **lo stesso difetto con conclusioni
opposte** (⚪ «limite di sistema, tre uscite chiuse» contro 🔴 «si corregge sulla main») e con
lo **stesso meccanismo sbagliato**. La schermata passa da **Σ 51,84 a Σ 2,10**
(−1,84 / −0,13 / −0,07 / −0,06); il cancello muove **due righe su 204** — sm −48 e lg −44,
tutte e due verso il kit — e le altre **202 sono identiche riga per riga**.

### La misura che ha smentito la premessa

Il censimento delle **28 istanze vive su 4 slug** dice che lo scarto contro Bootstrap è
**costante** — `−12/+12` a md·lg e `−8/+8` a sm — su **tutte e sei le larghezze di riga**
(580, 630, 800, 850, 856, 1000). Uno scarto costante non è quello che produce «spartisce il
libero in parti uguali»: quella formula dà uno scarto che dipende dalle basi.

Bisezione su un clone della variante md, una variabile alla volta:

| padding txt / col | reso | Bootstrap |
|---|---|---|
| 12/12 · 12/12 | 693 / 247 | 705 / 235 |
| 0 · 12/12 | 687 / 253 | |
| 12/12 · 0 | 711 / 229 | |
| **0 · 0** | **705 / 235** | ✓ |

Cioè: **`layoutGrow` È onorato come peso**, e a restare fuori dalla ripartizione proporzionale
è il **padding orizzontale proprio** di ogni figlio `FILL` — una base, non il minimo di
contenuto. Le due basi devono essere **entrambe** zero: con basi diverse l'algebra non torna a
nessuna scelta di pesi.

⚠ **Il repro sintetico non riproduceva il fenomeno** (dava Bootstrap in ogni configurazione).
Inseguire la differenza fra il repro e il caso vero sarebbe stato il lavoro sbagliato: il
meccanismo si è provato **direttamente su un clone della variante reale**, che è l'unico posto
in cui la domanda ha senso.

### La forma della correzione: un nodo genitore, non un valore

Provate due strade; scelta quella in cui **niente di ciò che sta dentro `txt` e `col` si
muove**: un frame **genitore** per colonna, che porta il `layoutGrow` a padding 0, con la
colonna esistente spostata dentro e il proprio 12/12 intatto.

Controllo positivo prima di scrivere, con **due consumatori e un override sul nodo da
spostare**: `name`, `paddingTop`, `characters` e `styledTextSegments` sopravvivono tutti allo
spostamento. Reso: sm `618,667/321,333 → 626,667/313,333` (contenuti 602,667/289,333), md
`693/247 → 705/235` (contenuti 681/211) — Bootstrap alla cifra.

### E sotto ce n'era un secondo, che il primo nascondeva

Chiuso il 9/3, il cancello ha dato lg **−48** dove il kit ne voleva **−44**: residuo **−4**, e
tutto dentro il box `danger` (82 contro gli 86 del kit).

**La colonna della CTA era `FILL` in verticale**, quindi non poteva **mai** dettare l'altezza
della riga. Nel kit `.row` è un blocco con colonne flottanti — l'altezza è il **massimo** delle
due — e a lg con una riga sola di testo è la CTA a vincere: bottone **36** contro la colonna di
testo **32** (`pt-2` 8 + interlinea 24). Con `FILL` la colonna CTA seguiva la riga a 32 e il
bottone ci veniva **ritagliato dentro** (`absoluteRenderBounds` 32 su un figlio da 36).

> **Il difetto era invisibile finché il testo andava a capo due volte, cioè finché il 9/3 era
> sbagliato.** È la firma già pagata più volte qui: togliere un difetto rende visibile quello
> che stava nascondendo, e il sintomo compare **nello stesso giro** della correzione — dove si
> legge come una sua regressione.

Portate a `HUG` le 8 varianti con CTA (colonna e wrapper). Sulla tela: sm invariate a 98, md da
74 a **86** — che è esattamente il box `danger` del kit a lg.

⚠ **La perturbazione va sul nodo la cui altezza è cambiata, non su un antenato.** Le 12 istanze
vive sono rimaste stantie dopo la correzione della main; `itemSpacing ± 0,01` sulla riga
`Txt + CTA` **non ha sciolto niente** — la scatola vecchia era quella della colonna CTA, due
livelli più sotto. La firma era la solita, e si legge senza il kit: **un genitore `HUG` alto 32
con dentro un figlio da 36**.

### Il conto finale contro il kit

| banda | kit | Figma | Δ |
|---|---:|---:|---:|
| xs | 39821,0313 | 39819,1953 | −1,84 |
| sm | 28298,7188 | 28298,5859 | −0,13 |
| md | 27499,5781 | 27499,5039 | −0,07 |
| lg | 26969,0625 | 26969,0039 | −0,06 |

Box `.box-messages-medium` con CTA: lg **86 ⇄ 130**, md **106 ⇄ 154**, sm **106 ⇄ 178** — il
kit alla cifra su tutte e sei.

---

## L'etichetta flottante, chiusa (07/09) — sei forme, e la banda che non è la stessa

`RESIDUI.md` §6, aperta il 06/09 dal cancello visivo del fieldset 4 e allargata dal fieldset 5.
Eseguita nell'ordine che la voce prescriveva — **prima `select`**, che la voce dava a zero
consumatori e serviva da controllo positivo, poi `text-field`.

**Cancello**: 204 frame, quattro impronte **identiche al baseline**
(`1451243761 · 3716707128 · 1553767267 · 3976820568`), `ok: true`, zero stantie e zero sbordi
— previsto **prima** di misurare, perché il `label-container` resta `FIXED 28` e la correzione
è di due padding dentro una scatola che non cambia.

### La misura: 212 etichette, 51 pagine × 4 larghezze

`tools/gate/sonda_label_abs.mjs` legge, per ogni `.form-group`, la posizione del box
dell'etichetta **rispetto alla banda** che il `margin-top` riserva — non rispetto al documento,
che dipende da tutto ciò che sta sopra:

```js
const mt = parseFloat(sfg.marginTop) || 0
const bandaY = bfg.y - mt
… dallaBanda: r2(bl.y - bandaY), banda: r2(mt), allInput: r2(bi.y - (bl.y + bl.height))
```

Dati in `scratchpad/label-abs-kit.json`. Le forme sono **sei**, dove la voce ne dichiarava tre:

| forma | box dell'etichetta | n |
|---|---:|---:|
| alzata, senza icona di stato | **3,16** | 112 |
| alzata, **con** l'icona di stato | **1,782** (inchiostro 4,782; icona a **7,94**) | 32 |
| a riposo dentro il campo | 34 | 64 |
| `.label-like.stable` (`top: 0`) | 0,16 | 4 |

> **Il `top: 3px` del kit non è la posizione: è il punto da cui si sottrae il `translateY`.**
> `.form-group-abs label.stable` è `position: absolute; top: 3px; transform: translateY(-116%)`
> con interlinea 24, quindi `3 − 0,116 × 24 = 0,216`… e il box cade a **3,16**, non a 0,216,
> perché la percentuale del `translateY` è dell'**altezza del blocco** e il `top` è relativo al
> `.form-group`, non alla banda. È la ragione per cui la misura si prende dal DOM e non si
> deriva: due riferimenti diversi nello stesso ricalcolo.

### La ricetta, e perché un padding solo serve due figli di altezza diversa

`paddingTop: 2,32`, `paddingBottom: 0` (`counterAxisAlignItems` era già `CENTER`). Il TEXT
alto 24 esce a **3,16**, l'icona di stato alta 14,44 a **7,94**: tutti e due i valori del kit,
da **un** padding.

> **Con `CENTER` conta solo la DIFFERENZA dei due padding, e ogni figlio si centra per conto
> proprio.** `2,32 = 2 × 3,16 − 4`, dove il 4 è l'avanzo della banda sul testo
> (`28 − 24`). Quello che va ricalcolato per ogni famiglia non sono i due numeri: è
> **l'avanzo**, cioè `28 − altezza del figlio più alto`.

⚠ **Residuo dichiarato: 1,378 sulle varianti con icona.** `CENTER` fissa lo scarto fra i due
figli a `(24 − 14,44)/2 = 4,78` mentre il kit ne chiede 6,16: la ricetta non può rendere
esatte tutte e due le forme. Scelto di rendere esatta l'**icona** e la forma senza icona (112
casi su 144), e di **nominare** il residuo nelle descrizioni dei tre set — che è la stessa
scelta già fatta per l'arrotondamento della scatola di un TEXT.

### La premessa falsa della voce: tre schermate non hanno `.form-group-abs`

`landing`, `premium` e `cerca-spedizioni` modellano il `.form-group` **in flusso**: etichetta
`inline-block` con `margin-bottom: 4`, box a **1** dalla cima della banda — la discesa della
riga inline, che è anche il motivo per cui lì il gruppo misura **93** e non 92. Le **32
istanze** (8 per banda) portano `paddingTop: 0, paddingBottom: 2`, con la ragione nel nome del
nodo.

> ⚠ **Quelle sei per banda avevano già un override di `paddingBottom`, cioè la main non le
> raggiungeva — ma la scrittura sul `paddingTop` sì.** Per una chiamata sono rimaste in uno
> stato **ibrido**, che nessuna delle due ricette produce. *Un override che copre un campo solo
> di una coppia è la firma di un pattern diverso, non di una dimenticanza: prima di scrivere
> sulla main, guarda quali campi i consumatori sovrascrivono, non quanti.*

### E i numeri della voce erano vecchi in due modi

«96 istanze su cinque schermate chiuse» → **224 su otto**, sette chiuse. «`select` ha zero
istanze vive» → ne ha **3 per banda** su `ui-elements-form`, composte nel giro 17, cioè da
questo stesso diario. *Una voce di backlog invecchia mentre la si esegue*, e il costo qui
sarebbe stato correggere `select` senza ri-verificare la schermata che la usa.

⚠ Il frame della banda di `select` si chiamava **`label-text`**, come il suo unico figlio TEXT:
il censimento per nome rispondeva `lc: null` su quella famiglia e su `text-area` (che porta un
suffisso di ragione). Rinominato `label-container` con la ragione. *Un censimento per nome non
trova gli stessi oggetti in famiglie gemelle* — ennesima volta, e qui il predicato che regge è
la **struttura** (il frame `FIXED 28` figlio della radice), non il nome.

### Il cancello visivo

| regione | prima | dopo |
|---|---|---|
| «Telefono» (alzata, senza icona) | `dy=−5`, diff 7,19 contro 91,2 di picco | **`dx=0, dy=0`**, diff 7,74 |
| «Errore - Cognome» (con icona) | — | `dy=+1` diff **7,27** contro 11,88 a `dy=0` — il residuo di 1,378 previsto |
| «Codice fiscale» su `landing` (in flusso) | — | **`dx=0, dy=0`**, diff 5,57 |

⚠ Trovato di passaggio e **non chiuso**: le varianti `feedback=error|warning|valid` di `select`
in Figma rendono l'icona di stato, mentre nel kit il `<select>` in errore **non ce l'ha** — la
nota del 05/09 dice che quell'icona è markup esplicito, presente alle righe 41-44 e 210-213 e
**assente alla 815**. Da aprire come voce.

---

## Giro 19 (07/09) — la schermata chiusa, e tre rilievi su quattro non esistevano

Chiusa: Σ **2,10** (−1,84 / −0,13 / −0,07 / −0,06 contro il kit) e cancello visivo eseguito su
tutte e quattro le bande. Le **quattro impronte del gate sono identiche al baseline** dopo
ognuno dei tre interventi — `1451243761 · 3716707128 · 1553767267 · 3976820568`, somma
678 931,6942 — cioè nessuna delle correzioni muove un pixel di altezza, che è insieme la prova
che sono arrivate e che erano quelle giuste.

| banda | diff a blocchi 8×8 | nota |
|---|---|---|
| xs | 12,20 % | ⚠ **non confrontabile**: il renderer cappa a 32768 px, quindi 414×39819 esce a **0,823** e il ricampionamento aggiunge differenza su ogni glifo |
| sm | 8,69 % | scala 1 |
| md | 6,93 → **6,90 %** | scala 1 |
| lg | 5,28 → **5,20 %** | scala 1 |

### Il conto del giro: quattro rilievi, un difetto e mezzo

Il ritaglio affiancato del giro precedente aveva elencato quattro difetti. Misurati:

| rilievo | esito |
|---|---|
| il `+` sui `primary button` dei box-messages | **vero**, e più largo del rilievo: 4 per banda, **16 in tutto** |
| i `«div»` al posto di `<div>` in «Campi inline» | **vero**, 4 nodi |
| i `<strong>`/`<i>` mancanti nei box-messages medium | **vero ma su altri due nodi**, e per due letture di fila l'ho creduto falso |
| il link «Quid nostrur» in bold | **falso**: Semi Bold su tutti e due i lati, come il kit (peso 600) |

> **Il primo censimento diceva che i box-messages avevano già i `<strong>`, e ci ho creduto
> contro il ritaglio.** La regola del progetto è scritta al contrario — *census moved but looks
> wrong → believe the eye* — e l'ho applicata solo dopo che il diff a blocchi ha ripresentato
> la stessa regione con picco 140,6 e nessuno scostamento capace di abbassarla.

### ⚠ `getStyledTextSegments` è instabile alla PRIMA lettura di un TEXT annidato

La trappola che ha prodotto la diagnosi falsa, isolata cambiando **una** variabile alla volta
sullo stesso id-percorso, nella stessa chiamata:

| lettura | `skipInvisibleInstanceChildren` | segmenti |
|---|---|---|
| 1ª | `true` | `Regular:99 \| Italic:124` |
| 2ª | `false` | `Bold:15 \| Regular:27 \| Bold:35 \| Regular:22 \| Italic:124` |
| 3ª | `true` | `Bold:15 \| Regular:27 \| Bold:35 \| Regular:22 \| Italic:124` |

Non è il flag: è che **la prima interrogazione di un TEXT dentro un'istanza annidata restituisce
una segmentazione non ancora risolta** — il testo intero col font del primo carattere — e le
letture successive ne danno un'altra. Il giudice è il **raster fresco**: clonato il box sulla
page sandbox e scattato, la resa mostrava «Messaggio lungo» in **Regular**, cioè il difetto era
vero e tutte e tre le letture Bold erano false.

> ⚠ **E il controllo anti-cache va letto per quello che prova.** Due `get_screenshot` sullo
> stesso frame con `maxDimension` diverso hanno dato **md5 identico**, e l'ho letto come
> «render in cache»: sbagliato — il nodo *non era cambiato* fra le due richieste, quindi lo
> stesso byte è la risposta corretta. Dopo la correzione, lo stesso frame ha dato **md5
> diverso**: la cache è chiavata sul **contenuto del nodo**, non sul `maxDimension`. Un md5
> identico è una prova di cache solo se in mezzo hai scritto.

### I tre difetti, e come il kit li discrimina

**1. L'icona sui bottoni dei box-messages** (16 nodi, 4 per banda). Nel kit i `.btn-primary` con
icona e quelli senza si distinguono nel **testo**: `b.textContent` include il `<title>` dell'SVG,
quindi «Lorem ipsum primary button» *è* «primary button» con l'icona e «primary button» nudo è
senza. Le larghezze lo confermano — `btn-xs` **142,84 senza** e **170,84 con** (Δ 28 = icona 24
+ gap 4) — e in Figma erano 143 e 171 alla cifra.

> **Due predicati indipendenti hanno dato lo stesso insieme, ed è quello che ha autorizzato la
> scrittura**: il **contesto** (`wrap > Corpo > button-group · .btn-contai`, cioè la pillola
> Message) e il valore di `Icon Type` uguale al **default della property** (`10528:15802`, il
> `+`), contro il `16797:606` scelto dai bottoni corretti. Sedici nodi in entrambi i casi. La
> firma è quella già nota — *il default di una property è indistinguibile da una scelta finché
> non lo confronti col markup* — e nella stessa pillola **due fratelli erano già giusti**.

**2. I caporali di «Campi inline»** (4 nodi). Il `p` diceva `Il «div» contenitore ’.form-inline’`
dove il kit dà `Il <div> contenitore '.form-inline'`. È la **forma stabile delle descrizioni**
applicata per sbaglio a un TEXT di contenuto: quella convenzione esiste perché `node.description`
ri-scappa le entità a ogni scrittura, e sui `characters` non serve. A nominarlo non è servito il
kit: i **tre `p` fratelli** della stessa pillola (`.select-wrapper`, `.form-check`, `.box-rack`)
portano già `<div>` e l'apostrofo ASCII.

⚠ Le due sostituzioni hanno **la stessa lunghezza** (5 e 14 caratteri), quindi i confini dei
segmenti Bold (3-8 e 21-35) restano validi — ma `characters` propaga comunque il font del primo
carattere, quindi i range vanno **riscritti tutti e due**, Regular compreso.

**3. I due `<strong>` nei box-messages «con bottone»** (8 nodi). Indici calcolati sul testo
**Figma**, non su quello del kit: le stringhe portano `U+200B` dopo i trattini (`col-​xs-​12`),
quindi la sottostringa si cerca con una regex che li tolleri — `/col[\s\S]*?md[-​]*9/` — e
gli indici escono `[0,15]` e `[42,77]` su tutte e quattro le bande.

### ⚠ Aperta, misurata, non eseguita: il gap del link con icona in coda

Il quarto rilievo era falso sul **peso** e ha trovato un difetto sulla **distribuzione**. Il kit
dà a `a.btn.btn-xs.btn-default.btn-link`:

```
133,16 = 4 (padL) + 97,16 (testo) + 0 (gap) + 24 (icona) + 4 (margin-right icona) + 4 (padR)
```

cioè **gap 0** fra testo e icona, e lo spazio *dopo* l'icona. Figma ha **gap 4** e nessun margine
dopo: totale identico, distribuzione diversa, e il testo esce 4px più a sinistra (misurato
sull'inchiostro: kit testo 331..427 e freccia 432..446; Figma 327..423 e 433..447). È un giro di
**famiglia** — `link/default` ha ~129 istanze su schermate chiuse — quindi va aperto con il
censimento kit-side di quante icone in coda portano davvero quel `margin-right`, non eseguito qui.

⚠ E il `padding: 2px 4px` di quel link non contraddice la nota «`.btn-link` azzera il padding»:
quel link **segue un `.btn`**, quindi vince `.btn + .btn-xs.btn-default:not(.btn-cta)`
(`core.css:9974`), che è la stessa regola sul fratello adiacente già modellata come
`Margin=default`.
