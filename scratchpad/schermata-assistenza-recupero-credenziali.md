# `assistenza-recupero-credenziali` — cancello visivo (29/08)

Σ era **0** dai numeri (1441 · 979 · 1022 · 1050, il kit alla cifra); mancava il gate.
Frame: xs `12704:75780`, sm `12704:75808`, md `12704:75836`, **lg `12602:25263`**.

**Diff a blocchi 8×8: 18,53 / 14,05 / 10,94 / 9,94 % → 9,11 / 7,96 / 7,09 / 6,54 %.**
**200 altezze identiche alla cifra** (167 922,6424 · 130 124,0096 · 129 016,3335 ·
128 527,4197 = **555 590,4052**, zero stantie) dopo ognuno dei sei interventi.

⚠ **Passo 0 non eseguibile**: `FIGMA_TOKEN` non è in ambiente in questa sessione.

---

## 0. Il frame lg di questa pagina è largo 1200, non 1334 — ed è la convenzione

Dieci frame `lg` su cinquanta sono **1200** (`assistenza-home`, `assistenza-chiamaci`,
`assistenza-recupero-credenziali`, `cerca`, `cerca-mappa`, `cerca-mappa-risultati`,
`cerca-risultati`, `cerca-risultati-luoghi`, `cerca-spedizioni`, `login`); gli altri quaranta
1334. Non è un difetto: `kit-altezze.tsv` porta **210 righe** e per quelle dieci pagine misura
il kit a **entrambe** le larghezze. Il gate visivo va quindi eseguito contro il PNG a **1200**,
e lo scatto va prodotto (`scatta_pagine.mjs --larghezze=1200`), perché la corsa di default ne
fa quattro e quella non c'è.

> *Confrontare un frame da 1200 con uno scatto da 1334 non fallisce: `blocchi.py` avverte e
> confronta l'area comune, e il numero che ne esce è plausibile.*

---

## 1. Due errori che si compensano dentro la card (e il totale tornava)

`cards-reactive-03.html` è `.panel.panel-cards.panel-cards-reactive.mode-center.mode-icon`.
Misure del kit, quattro bande — da non ri-derivare:

| | xs | sm | md | lg |
|---|---|---|---|---|
| `.picture-wrap` `margin-top` | **24** | 24 | 24 | 24 |
| `.cards-wrap.panel-wrap` padding | 16 | 24 | 24 | 24 |
| `.cards-text-heading` | 30 + `mb` 8 | | | |
| `.cards-content p` | 24 (**48 a sm**, va a capo) + `mb` 8 | | | |
| `.panel-footer` | **60** | 52 | 52 | 52 |
| `.btn-container` (`mt-2`) | 44 = `mt` 8 del `.btn` + 36 | | | |
| **card** | **252** | **284** | **260** | **260** |

Il `.panel-footer` è 60 a xs e 52 da sm perché `.btn-container` ha `margin-bottom: 8`
**solo a xs** (`core.css:12744`).

In Figma la card misurava **252 · 284 · 260 · 260**, cioè il kit — con due difetti che si
annullavano: il `wrap` aveva `paddingTop: 16` dove il kit dà **24** (−8) e il
`button-group` aveva `paddingTop: 8` con un bottone `Size=default` da 52 dove il kit dà
`8 + 8` e un `.btn-xs` da 36 (+8).

> **Un totale giusto ottenuto con due errori di segno opposto è il difetto che sopravvive a
> ogni cancello numerico**, e qui la prova che la correzione è una correzione è che *le
> altezze non si muovono*: card 252 · 284 · 260 · 260 prima e dopo, pagina identica.

Il `paddingTop: 16` del gruppo è la convenzione già misurata su `Card/picture`: **8 del
`.btn` + l'utility del consumatore**, che qui è `mt-2`.

## 2. Il contenuto di default dello slot, terza firma

Le otto CTA (2 card × 4 bande) portavano **due bottoni mai autorati** — `button/default
Size=default` («Button label») + `button/text/default` — dove il kit ha **un solo**
`a.btn.btn-primary.btn-xs` «Prosegui», 101,67 × 36, centrato. Il secondo è stato **spento**
(un figlio di slot dentro un'istanza non si rimuove, si nasconde).

## 3. L'icona era un'altra cosa, e il segnaposto è del KIT

Il kit carica `ico-generic-placeholder.png` — **il proprio segnaposto**, un disco giallo su
cerchio azzurro — reso **64 × 64** a tutte e quattro le bande. Figma montava
`Badge-80x80/Prodotti Type=Luce`, cioè una lampadina. La **cascata degli asset** si chiude al
secondo gradino: `ico-generic-placeholder` è nella page `Asset` (`14772:116894`), già 64 × 64.

> ⚠ Riprodurre il segnaposto del kit **è** fedeltà: non è un buco da colmare con altro. E lo
> `swapComponent` si porta dietro il `fills` del nodo che sostituisce — si riscrive col fill
> della main, **non** con `resetOverrides()`, che annullerebbe lo swap.

## 4. L'hero a sinistra: il discriminante è `concept-app`

`#content-abstract .abstract-heading { text-align: center }` (`core.css:12886`, dentro
`@media (max-width:767px)`) e `#content-abstract.concept-app .abstract-heading
{ text-align: left }` (`:12898`), che vince. Questa pagina ha `concept-app`, quindi a xs
l'`h1` e il sottotitolo sono **a sinistra**; in Figma erano centrati.

**Censimento dei dieci consumatori di `abstract/default-12col`**, kit a 414:

| left | center |
|---|---|
| `assistenza-recupero-credenziali`, `profilo` (le due `concept-app`) | `appuntamenti-home`, `hub-indice`, `hub-scheda`, `posteid`, `approfondimento`, `documentale`, `glossario` |

`profilo` aveva già l'override. Quindi la main resta **CENTER** — è giusta per sette su nove —
e la correzione è un **override d'istanza** su questa pagina sola. *Il censimento dice il
tier prima di scrivere.*

## 5. La pillola: il margine dell'`h2` era diventato un gap, e il totale tornava di nuovo

`.media-wizard .media-wrap` misura **100 a xs** (h2 36 + `mb` 8 + p 48 + `mb` 8) e **76 da sm**
(36 + 8 + 24 + 8). In Figma il contenitore dei due testi aveva `gap 16` e
`paddingBottom 0` — stesso totale, **distribuzione sbagliata**: il paragrafo usciva 8px più in
basso e la coda 8 più corta. A **xs era già giusto** (`gap 8`, `pb 8`), ed è l'incoerenza fra
bande della stessa pagina a nominarlo senza il kit.

> ⚠ Cercando il contenitore ho preso `TEXT.parent`, che è il **wrapper del titolo**, non il
> contenitore dei due testi: la prima scrittura ha aggiunto 8px a tutte e quattro le bande.
> *Quando si risale dall'inchiostro al contenitore, il nodo giusto è quello che contiene
> **entrambi** i figli fra cui vuoi mettere la spaziatura.*

## 6. «Poste Business» è un link inline

`<a href="#">` dentro il `<p>`: `rgb(0,71,187)` + `underline`, 114,8 × 20. Scritto come
**intervallo** (`setRangeFills` col paint ri-legato a
`color/interaction/default/label/enabled`, `setRangeTextDecoration`,
`setRangeTextDecorationOffset` a **1 PIXELS** — la calibrazione già stabilita: `AUTO` disegna
≈0,21em sotto la linea di base, Chromium ≈0,07em).

---

## Che cosa resta acceso, e perché non è un difetto

Su tutte le regioni in testa al diff delle quattro bande lo scostamento minimizza a `(0,0)` o
`(0,+1)` con diff medio 6÷8 — antialiasing **sub-pixel** del kit contro quello in **scala di
grigi** di Figma. Le due sole differenze di contenuto sono voci aperte note:

- **il marchio del footer a xs** (117 di inchiostro contro i 124 del kit, su tutte e 50 le
  pagine, aperta dal 21/08);
- il badge **«Crescere sostenibili»**, grigio **deliberato** (decisione dell'utente, 26/08).

La **firma delle fasce** a lg conferma: ogni transizione combacia, e l'unico scarto è il
`#FDFDFD` del fondo pagina reso 252 invece di 253 dall'export — la tolleranza di un livello
già dichiarata.
