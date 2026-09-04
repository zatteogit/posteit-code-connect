# `b05 · Concept B (Base)` — chiusa (29/08)

<!-- Il giro del 26/08 sta in `schermata-b04-b05.md`: apri questo per il ciclo per
     schermata (numeri + cancello visivo), quello per la storia dell'asse `concept`. -->

Ultima delle cinque Concept B. Σ **0** — **2039 · 1697 · 1919,1875 · 1946**, il kit alla
cifra; blocchi 8×8 **12,87 / 7,98 / 9,00 / 8,18 %**; 200 altezze **555 590,4052** su tutte e
quattro le parti, zero stantie e zero sbordi.

## `mode-promo` su concept-b non ha nessuna regola CSS

È l'unica `concept=b` che porta `mode-promo`, e le **undici** occorrenze della classe in
`core.css` sono tutte scopate a `concept-a`. La differenza di scatola viene solo dal
**rapporto d'aspetto dell'asset** — `content-abstract-promo-01` è 940×471 contro i 580×470
del limitless — dentro il modello di Concept B, che è *altezza vincolata per banda
(270 · 370 · 470), larghezza = altezza × rapporto*:

| banda | asset | foto (kit e Figma) |
|---|---|---|
| xs | `content-abstract-promo-xs-01` | 764,16 × 270 @ x −175,08, y 348 |
| sm | `content-abstract-promo-01` | 738,42 × 370 @ x 458, y 108 |
| md | idem | 938 × 470 @ x 604, y 108,19 |
| lg | idem | 938 × 470 @ x 679, y 107 |

Per questo il carrier è un **valore nuovo dell'asse `concept`** (`b-promo`, quattro varianti
clonate da `b`) e non un asse nuovo: la scatola della foto non è sovrascrivibile
dall'istanza, e `mode-promo` su concept-b non porta *nient'altro*.

## I 14 px di xs erano due difetti in uno

L'istanza di `.building-blocks/abstract-advantage` montava **`breakpoint=lg`** invece di `xs`
(bottone 52 dove `.btn-responsive` a xs dà 36) **e** aveva **`nota=false`** mentre il kit la
nota la rende a tutte e quattro le bande. Misurato dal DOM a 414:

```
.abstract-advantage  y 234  h 98
  p.fs-extrasmall (mt-1)   y 238  h 18   margini 4/8
  .btn-container (mt-3)    y 272  h 52   margini 16/0/8/0   → .btn 36 con margini 8/8
  4 + 18 + max(8,16) + 52 + 8 = 98
```

> **La variante che serviva era già esatta, e non c'era niente da costruire.**
> `template=base, breakpoint=xs` porta `nota` con `p=4/0` (h 22) e `btn-container` con
> `p=24/16` (h 76): **22 + 76 = 98**, il kit alla cifra. Il difetto non era un modello
> incompleto, era un'**istanza montata sulla banda sbagliata** — e la prova che discrimina
> le due diagnosi è aprire la variante prima di progettare.

⚠ Il modello di Figma **distribuisce** i margini diversamente dal kit e i totali tornano lo
stesso: a sm il kit fa `8 + 18 + 24 + 52 + 0 = 102`, Figma `nota 34 (8+18+8) + btnc 68
(24+36+8) = 102`. Confrontare i *pezzi* invece del totale accusa un modello sano.

## Il centraggio della foto a xs: 1,92 px, e la causa era sulla main

Il kit centra l'`<img>` nel `.picture-wrap`: `(390 − 764,16)/2 = −187,08`. La main teneva
`pic-holder` a **−208** su una colonna da 351, cioè **1,42 fuori centro**; col vincolo
`CENTER` l'istanza rendeva −177 contro i −175,08 del kit. Rimesso al centro esatto
(−206,58), l'istanza è uscita a −175,58 — **mezzo pixel**, che il vincolo arrotonda —
e ritarando **sulla resa dell'istanza** (−206,08) la foto esce a **−175,08 esatti**.

> **Un vincolo `CENTER` conserva lo scostamento dal centro, non ricentra**: la correzione si
> calcola sulla main e si **verifica sull'istanza**, perché fra le due c'è un arrotondamento
> che nessuna aritmetica prevede. Corretta anche la scatola di `picture`, rimasta a 767 —
> la misura dell'asset di `concept=b` — dal clone: non spostava nulla (la foto sta a x 0
> dentro di lei), ma dichiarava il falso.

## Residuo dichiarato: il sottotitolo a lg va a capo altrove

A lg — e **solo** a lg, dove il corpo passa a 24/36 per il `pop` — il kit rende
«300 GIGA a 8,99€ - Chiamate e SMS a / 18cent/min/SMS. Esclusiva online.» e Figma
«… e SMS a 18cent/ / min/SMS. Esclusiva online.». Scatola **558** in entrambi, font Inter
Regular 24/36 ls 0 in entrambi, stringa identica, e **altezza identica (72, due righe)**:
Chromium non spezza dentro `18cent/min/SMS.` (UAX#14, cifre + solidus), Figma spezza dopo la
prima `/`. È la classe già dichiarata su `vol-01` — *a scatola identica il line-breaking non
si riproduce* — e qui non costa un pixel. A xs, sm e md il punto di andata a capo **coincide**.

## Cancello visivo, regione per regione

| banda | regione in testa | minimo | diff |
|---|---|---|---|
| xs | 8..31 (28 blocchi, picco 98,9) | `(0,0)` | 7,51 |
| xs | 640..663 (30, picco 62,6) | `dy=+1` | 22,62 → **7,61** |
| xs | 128..151 (73) | `(0,0)` | 9,71 |
| sm | 512..543 (35, picco 73,2) | `dy=+1` | 18,23 → **5,89** |
| md | 616..639 (32, picco 65,7) | `dy=+1` | 28,52 → **7,80** |
| md | 720..783 (374, picco 45,5) | `(0,0)` | 12,88 |
| lg | 720..799 (456, picco 103,2) | `dy=+1` | 15,93 → **5,11** |
| lg | **368..391 (136, picco 102,2)** | nessuno abbassa | **39,30** ⇒ contenuto |

L'unica regione che nessuno scostamento abbassa è il sottotitolo di lg, cioè il residuo
dichiarato qui sopra. Hero, foto, mezzaluna, nota, bottone, breadcrumb e i tre blocchi
successivi coincidono al pixel su tutte e quattro le bande.

## Guardie di forma

Kit: **3 blocchi `main > .content` e 1 `<img>`, costanti alle quattro bande** (e la corsa su
tutte e 50 le pagine dà «0 in cui il kit stesso varia»). Figma: 3 blocchi costanti;
riempimenti immagine **1 · 2 · 2 · 2**.

> ⚠ La varianza di Figma è **attesa**, ed è il limite già dichiarato della guardia: la
> seconda immagine è l'**onda** `concept-b::after`, che il kit spegne a xs
> (`core.css:12948`). `<picture>` scambia il *file*, un background il breakpoint lo
> **accende e lo spegne** — quindi il conteggio dei riempimenti in Figma varia dove il
> conteggio degli `<img>` nel kit non può.

Il `.picture-pattern` resta **spento** su tutte e quattro le bande: nel markup di `b05` è
commentato via (`scheda-concept-b05-base.shtml:129-131`), come già censito nel giro di `b03`.

## L'anteprima di `b-promo`, e il default che nessun consumatore rende (04/09)

Commento dell'utente sulla variante `breakpoint=sm, concept=b-promo, columns=5+7` del set
`hero-intro` — *«fixare»*, poi *«il problema credo sia nell'immagine che è troppo bassa per
i contenuti proposti a sinistra»*. La foto era della misura giusta; a essere più alta di
qualunque consumatore era **la colonna di testo**, e la causa è il contenuto di **default**
dello slot.

**Il kit, misurato dal DOM su tutte e undici le pagine concept a 768** (sonda
`scratchpad/btnd/sonda_concept_colonne.mjs`, che stampa riga · heading · advantage · foto ·
colonna immagine per pagina):

| pag | classi | riga | head | adv | testo | foto |
|---|---|---:|---:|---:|---:|---:|
| a01 | concept-a | 400 | 106 | 286 | 400 | 375 |
| a02 | concept-a | 350 | 106 | 236 | 350 | 375 |
| a03 | concept-a | 397 | 78 | 311 | 397 | 375 |
| a04 | concept-a | 210 | 134 | 68 | 210 | 375 |
| a05 | concept-a | 308 | 78 | 222 | 308 | 375 |
| a06 | concept-a mode-promo | 436 | 106 | 322 | 436 | 375 |
| b01 | concept-b mode-dark | 402 | 106 | 288 | 402 | 370 |
| b02 | concept-b mode-dark | 350 | 106 | 236 | 350 | 370 |
| b03 | concept-b mode-light | 377 | 78 | 291 | 377 | 370 |
| b04 | concept-b mode-light | 336 | 106 | 222 | 336 | 370 |
| **b05** | **concept-b mode-promo** | **290** | 106 | **102** | **216** | **370** |

E la sezione di `b05` (sonda `scratchpad/btnd/sonda_b05_colonne.mjs`, quattro larghezze):
`min-height` della colonna immagine **290 a sm** e **356 a md·lg** (assente a xs, dove le
colonne si impilano); foto **764,16×270 · 738,42×370 · 938×470 · 938×470** con
`bottom: -40`; sezione **530 · 370 · 470,19 · 469**. A sm il testo è 216, quindi la riga
resta al `min-height` 290 e la foto (370) sporge 40 sopra e 40 sotto: copre **esattamente**
la sezione, che è `40 + 290 + 40`.

**In Figma** tutte e diciotto le varianti portavano come default `template=elenco` — il
template di `a01`, `a06` e `b01`. Su `b-promo` quel default fa la colonna di testo **452**,
la riga si allunga con lei, e la foto (ancorata al fondo col vincolo `MAX`, che era già
giusto) lascia **122px vuoti in cima**. Corretto: le quattro varianti `b-promo` hanno ora
`template=base, note=true`, che è ciò che b05 rende.

| banda | variante prima | variante dopo | sezione del kit |
|---|---:|---:|---:|
| xs | 794 | 558 | 530 |
| sm | **532** | **370** | **370** |
| md | 513 | **469** | 470,19 (con breadcrumb) |
| lg | 565 | **469** | **469** |

E il fondo della foto: `picTopSuVariante` **0** e `picFondoOltreVariante` **0** a sm, `−1`
e `0` a md·lg — cioè la foto copre la sezione dal bordo al bordo, e il pixel di sfasamento
a lg **è del kit** (sezione 469 = 40+33+356+40, foto a `y=−1` alta 470).

**Costo zero.** Le quattro istanze di pagina di `b05` autorano lo slot (98 · 102 · 118 ·
118, i valori del kit), quindi il gate delle 200 altezze è identico riga per riga —
impronte 3722701944 · 3799039282 · 3548158092 · 3036692565 — e `b05` resta a
2039 · 1697 · 1919,1875 · 1946.

**Cancello visivo**: affiancata al kit a scala 1, `sm` accende 589 blocchi su 4416 e `lg`
1225 su 8700, e **ogni regione accesa sta nella colonna di testo** (x fino a 391 a sm e 575
a lg): la metà destra, quella della foto, è pulita a tutte e due le bande.

⚠ **Le altre quattordici varianti tengono `elenco` di proposito**: `concept=a` serve cinque
pagine con cinque template diversi e `concept=b` quattro, quindi lì `elenco` è un
rappresentante come un altro; `a-promo` ha un consumatore solo (`a06`) e il suo template
**è** `elenco`. La ragione sta nella descrizione del set, così un giro di uniformazione non
la disfa.

⚠ **Residuo dichiarato**: a xs la variante esce 558 contro i 530 del kit. La differenza è
l'`h1` più sottotitolo di default del set, alti **134** dove `b05` ne fa **106** (il
sottotitolo segnaposto va su tre righe invece di due). È testo condiviso da tutte e 18 le
varianti, e a sm·md·lg non si vede perché il `min-height` della colonna immagine fa da
tetto.
