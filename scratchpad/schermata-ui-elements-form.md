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

## Che cosa resta

Undici pillole su dodici. Σ **121274,39** (era 122154,39). L'ordine resta dalle piccole alle
grandi: **[1] Square controls** (660, 14 istanze, **1 famiglia**), **[5] Progress Bar** (328, 27,
4), **[3] Modals** (256, 5, 13), poi le medie e infine `GenericForm` (6668, 342, 38).

⚠ E la prossima e' anche la prova di una domanda aperta: **[1] Square controls** ha **un solo
wrap**, quindi verifica il modello FUSO di `main-pills` — quello che le altre undici useranno —
mentre il popover ha verificato l'eccezione.
