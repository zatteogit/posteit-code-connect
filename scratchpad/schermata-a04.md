# `a04` — Concept A (Base)

Kit: `pages/posteit/scheda-concept-a04-base.shtml`. Altezze
**2117 · 1663 · 1833,1875 · 1888** su tutti e due i lati: **Σ 0** sui numeri già prima
del giro. Quello che mancava era il **cancello visivo**, e ha trovato tre difetti — uno di
schermata, due di **sistema**, nessuno dei quali muove un pixel di altezza.

Blocchi 8×8: **12,13 / 8,80 / 8,64 / 8,59 % → 11,58 / 8,03 / 8,64 / 8,43 %**.
Cancello delle 200 altezze: quattro parti identiche al baseline
(167 922,6424 · 130 124,0096 · 129 016,3335 · 128 527,4197 = **555 590,4052**), zero sbordi,
riletto dopo ognuna delle tre correzioni.

⚠ **Passo 0 non eseguibile**: `FIGMA_TOKEN` non è in ambiente, quindi i commenti aperti non
si leggono.

## 1. L'intestazione «L'offerta» era centrata a xs

Kit: `<h2 class="content-heading text-left text-sm-center">` (`:117`), cioè **left a xs** e
center da sm — misurato dal DOM alle quattro larghezze:

| banda | x | w | align |
|---|---:|---:|---|
| 414 | 12 | 390 | **left** |
| 768 | 24 | 720 | center |
| 1024 | 42 | 940 | center |
| 1334 | 97 | 1140 | center |

In Figma le tre bande da sm erano già `CENTER`; **solo xs** era `CENTER` dove il kit dà
`LEFT`. Corretto sul nodo. L'`h1` («Offerta Luce e Gas») è invece `CENTER` a xs e `LEFT` da
sm su tutti e due i lati — è la regola già misurata il 07/08 sulle undici pagine concept, e
non andava toccata.

## 2. L'onda: 38 nodi su 80 larghi male, e a nasconderlo era un altro difetto

L'affiancamento a sm mostrava **la foto dell'hero che sborda sul blocco successivo**, e il
sospetto ovvio era l'ordine di disegno — la classe già pagata il 13/08 sul pattern dell'hero.
**Non lo era.** In Figma `hero/intro` è l'indice 0 del contenuto e `content-main` l'indice 1,
quindi l'onda dipinge sopra la foto **per costruzione**: se la foto si vedeva è perché l'onda
non arrivava fin lì.

Misurato il profilo del bordo superiore della fascia cyan, kit contro Figma, a sm:

| x | 20 | 80 | 140 | 200 | 260 | 320 | 380 | 560 | 620 | 680 | 740 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| kit | 427 | 427 | 427 | 427 | 425 | 424 | 421 | 412 | 410 | 409 | 408 |
| Figma **prima** | 426 | 424 | 422 | 419 | 416 | 413 | 427 | *foto* | *foto* | *foto* | *foto* |
| Figma **dopo** | 427 | 427 | 427 | 427 | 425 | 424 | 421 | 412 | 410 | 409 | 408 |

Il nodo `onda ::before` era **336 di larghezza su un frame da 768** — la misura del container
a xs — e il rettangolo dentro, che si centra da sé, veniva centrato su 336: `(3300−336)/2 =
1482`, cioè **la fase sbagliata**. Oltre x = 336 l'onda non c'era affatto, e la foto restava
scoperta.

Censite **tutte e 80** le onde delle 200 bande, con il ricalcolo forzato e leggendo `x`
relativo al genitore (l'`absoluteBoundingBox` era stantio e dava `x = −1024`, che si legge
come «il nodo è fuori dal frame» ed è falso): **38 sbagliate**, da 96 a 1602 su frame da 768
e 1334, su nove pagine — `myposte-index`, `bacheca-messaggio`, `a01`, `a03`, `a04`, `a05`,
`a06`, `scheda-default`. Portate tutte a `larghezza del genitore` e `x = 0`.

> **Il modello era giusto e le istanze no.** Il componente ha già la ricetta corretta —
> guscio `STRETCH`/`MIN` che ritaglia, rettangolo 3300×100 con vincolo `CENTER` che si
> ricentra da sé a ogni resize — e infatti `a02 md`, `a04 md` e `scheda-default md` erano
> esatte. A sbagliare era la **larghezza scritta sull'istanza** quando l'onda è stata posata,
> e il valore veniva dal genitore letto in un momento in cui era ancora quello di un'altra
> banda. *Un vincolo `CENTER` ricentra il contenuto e non corregge la scatola: se la scatola
> è sbagliata, il contenuto è centrato con precisione sul numero sbagliato.*

> **La fase di un motivo ripetuto è un rilevatore migliore della sua estensione.** Un'onda
> larga 336 invece di 768 si vede come «manca metà onda» solo dove qualcosa dietro la
> tradisce; ma **il punto in cui la curva sale o scende** è sbagliato lungo tutta la parte
> che c'è — e quello si legge campionando il bordo superiore a x fissi, senza sapere quanto
> sia larga.

> ⚠ **`absoluteBoundingBox` resta stantio anche dopo una camminata di ricalcolo, e la lettura
> sbagliata cambia la diagnosi.** Dava `xabs = −1024` su sei nodi, cioè un'intera larghezza
> di frame a sinistra: si legge come «il nodo è fuori dal frame», che è un difetto diverso e
> manda a cercare un'altra cosa. `n.x` — il valore di layout relativo al genitore — diceva
> `0` o `−176`, e su quello il conto torna.

## 3. La sottolineatura dei link inline, 2px più in basso — su 92 nodi

Il residuo del paragrafo con i link (`x 4..395, y 1012..1035` a xs) minimizzava a
`dx = 0, dy = 0` con diff medio 16,5: allineato e diverso. Campionando la riga di
sottolineatura (≥ 100 pixel blu sulla larghezza del link): kit **1026**, Figma **1028**.

È la classe già nota — `textDecorationOffset: AUTO` disegna ≈ 0,21 em sotto la baseline,
Chromium ≈ 0,07 em — e la calibrazione **si misura sul render, non si deriva**: a
`1 PIXELS` la riga esce **1026 con 143 pixel in entrambi**, identica.

Censimento su tutte le 200 bande, cercando i segmenti `UNDERLINE` con offset `AUTO` **dentro
TEXT a più segmenti** (cioè i link inline, non le sottolineature che un componente porta da
sé): **132 segmenti su 92 nodi**, in due sole taglie — **16/24** (90) e **18/26** (42, tutte
a lg, il corpo `display-pop`). Portati tutti a `1 PIXELS`.

> **La stessa calibrazione vale per tutte e due le taglie, e la verifica lo dimostra invece di
> assumerlo.** A 18/26 il conto dei pixel dà kit `glifi 802..814, filo 816` e Figma
> `glifi 803..815, filo 817`: la riga intera è più bassa di 1 per rasterizzazione, e la
> **distanza filo − glifi è 2 in entrambi**. *Prima di ritarare, chiedi se a essere spostata è
> la sottolineatura o tutta la riga.*

> **Il predicato che isola la classe è «TEXT con più di un segmento».** Le sottolineature di
> un nodo intero appartengono a un componente (`link/default` e sorelle) e vanno calibrate al
> loro tier, con la loro taglia: sono 12 sulle 200 bande e restano fuori di proposito.

## 4. Esito

Altezze **2117 · 1663 · 1833,1875 · 1888** — il kit alla cifra, **Σ 0**.
Blocchi 8×8 **11,58 / 8,03 / 8,64 / 8,43 %**, regioni lette una per una: dopo le tre
correzioni **nessuna** ha uno scostamento diverso da `dx = 0, dy = 0` o `dy = +1`, cioè
nessun difetto di posizione.

**Residui dichiarati, nessuno di questa schermata:**

- il marchio **«Crescere sostenibili»** è il grigio **deliberato** (deprecato, 26/08) — 131
  blocchi su 1559 a xs, l'8 % da solo;
- il resto è antialiasing: il kit rasterizza in **sub-pixel**, Figma in **scala di grigi**.
