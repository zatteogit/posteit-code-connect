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

## Che cosa resta

Comporre le dodici pillole, **una per volta**, verificando il cancello dopo ognuna. L'ordine piu'
economico parte dalle piccole, che validano il ciclo di composizione prima di attaccare
`GenericForm` (342 istanze, 38 famiglie): **[4] Popover** (272, 6 istanze, 8 famiglie) e
**[1] Square controls** (660, 14 istanze, **1 famiglia**).
