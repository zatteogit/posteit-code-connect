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
