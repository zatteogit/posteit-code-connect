# Le intro concept, misurate — 11 pagine × 5 larghezze

Sonda `scratchpad/sonda-concept.mjs` → `scratchpad/concept.json`; lettura con
`scratchpad/leggi-concept.mjs [nodo…]`; screenshot d'elemento con
`scratchpad/scatta-concept.mjs`. Pagine: `scheda-concept-a01…a06`, `b01…b05`.
Larghezze 375 · **767** · 768 · 992 · 1200 (la 767 serve a separare il tetto
della banda xs dal primo valore di sm).

⚠ La sonda porta l'immagine in viewport con `scrollIntoView` prima di misurare
(sono `loading="lazy"`): **le `y` assolute non valgono niente**, le `x` e le
dimensioni sì. Tutte le posizioni verticali qui sotto vengono da `top`/`bottom`
computati, non da `getBoundingClientRect`.

## 0. Che cosa è un asse e che cosa no

Le 11 pagine si fattorizzano in **due domande indipendenti**:

| | valori | dove sta nel markup |
|---|---|---|
| **concept** | `a` · `a` + `mode-promo` · `b` | classi su `#content-abstract` |
| **contenuto** | `base` · `elenco` · `elenco-np` · `tabella` · `boxed` | cosa riempie `.abstract-advantage` |

Le due si incrociano per davvero: `a06-promo` è **elenco** con `mode-promo`, e
`b05-base` è **base** con `mode-promo` — cioè `mode-promo` **non è di concept A**,
come il nome delle pagine lascerebbe credere. Sono 11 pagine su 30 combinazioni
possibili, non 11 componenti.

`display-pop`, `content-bg`, `mode-dark`/`mode-light` e `bg-color-custom-0N`
stanno **solo** sulle pagine B e sono scelte editoriali per pagina (il colore di
fondo cambia da pagina a pagina), non un asse del componente.

## 1. Il guscio `#content-abstract`

| | xs | sm | md | lg |
|---|---|---|---|---|
| padding | `24/0/16/0` | `40/0/40/0` | id. | id. |
| **A** `min-height` | — | 240 | 310 | 310 |
| **A** overflow | **visible** — l'immagine esce dalla sezione | | | |
| **A** sfondo | nessuno | | | |
| **B** margin-bottom | 8 | 32 | 32 | 32 |
| **B** overflow | **hidden** | | | |
| **B** sfondo | pieno (`bg-color-custom-0N`) | | | |
| **B** `::after` | `background-image: none` → **non si vede** | 29px, `bg-pattern-content-01-white.png`, `bottom:-1` | id. | id. |

Altezze rese (a04-base / a06-promo / b01-elenco / b05-base):
`538·756·752·572` a xs, `290·516·482·370` a sm, `365·557·557·469` a lg.

## 2. Le due colonne

Stessa griglia in tutti e due i concept — `col-sm-7` testo + `col-sm-5`
immagine — ma **l'ordine nel DOM è invertito**, ed è quello che decide
l'impaginazione a xs:

| | ordine DOM | a xs si vede |
|---|---|---|
| **A** | picture, poi testo (`col-sm-push-7` / `col-sm-pull-5`) | **immagine sopra**, testo sotto e centrato |
| **B** | testo, poi picture (`row flex flex-xs-column align-items-stretch`) | **testo sopra**, immagine sotto |

`.abstract-wrap` è il **contenitore di posizionamento** (`position: relative`):
tutte le `left`/`top` della `picture` si risolvono su di lui, non sulla
`.picture-wrap` (che resta `static`) né sulla sezione. Verificato: a xs
`left: 50%` computa **187,5** su viewport 375 — cioè metà della colonna, che a xs
è larga quanto la riga.

Larghezze colonna immagine: **375 / 767 / 310 / 401,66 / 485** (col-lg-6 dove il
markup lo chiede: 582). Altezze:

| | xs | sm | md+ |
|---|---|---|---|
| **A** col immagine | 280 (260 promo) | **1** | **1** |
| **B** col immagine (`min-height`) | `auto` | 290 | 356 |

> **In Concept A l'immagine non occupa spazio.** Da sm in su la sua colonna è
> alta **1px**: l'altezza della sezione la fa il testo più il `min-height`, e
> l'immagine è un fuori-flusso che sborda in alto e in basso (`overflow:visible`).
> In Concept B invece la colonna è alta davvero e la riga è `align-items:stretch`,
> quindi la colonna immagine prende l'altezza del testo (misurate 402·416·444 su
> b01). È la differenza strutturale fra i due concept, e non si vede guardando
> l'immagine: si vede guardando la **colonna**.

## 3. L'immagine — il meccanismo

`#content-abstract picture { position: absolute }` **sempre**. La `.picture-wrap`
è alta **0** da sm in su e a xs è alta solo il suo `padding-top`:

| `.picture-wrap` padding-top | xs | sm+ |
|---|---|---|
| generico | 270 | 0 |
| `.concept-a` | **280** `!important` | 0 |
| `.concept-a.mode-promo` | **260** `!important` | 0 |
| `.concept-b` | 270 | 0 |

Il `<picture>` è quindi un **livello assoluto** dentro un contenitore che non lo
misura. In Figma è `layoutPositioning: 'ABSOLUTE'` dentro un genitore
auto-layout, che è esattamente la forma prescritta.

### 3a. Sorgenti — quante immagini servono davvero

Il `<picture>` cambia **file** col breakpoint, tramite `source[media]`:

| | bande | asset |
|---|---|---|
| **A** | **nessuna** `media` | 1 — `content-abstract-01` 526×526 |
| **A PROMO** | `≥768` / `≤767` | 2 — `content-abstract-08` 526×526 · `…-promo-xs-02` **767×271** |
| **B** | `≥1200` / `≥768` / `≤767` | 2 rese su 3 bande — `…-limitless-02` **580×470** (md+ e sm) · `…-limitless-xs-02` **767×270** |
| **B** (b05) | idem | `…-promo-01` **940×471** · `…-promo-xs-01` 767×271 |

Cioè il PDF dice 4 asset per Concept B (LG, MD, XS, background) e il kit ne
serve **due**: la banda `≥1200` e la banda `≥768` puntano allo stesso file nelle
cinque pagine b. Il background `svg` non è mai usato — `.picture-pattern` è
**commentato via** nel markup di tutte e cinque. Vale la regola: se non rende,
non si modella (ma la sua CSS esiste, `core.css:8771-8811`, e il PDF lo chiede:
è una **lacuna del kit di esempio**, non del modello).

### 3b. Concept A — il pallone

| | xs | sm | md | lg |
|---|---|---|---|---|
| `img` w=h | **340** | **375** | **500** | **526** |
| `picture` top | `-27%` (= −75,59 di 280) | −50 | −100 | −100 |
| `picture` x | `left:50% translateX(-50%)` → **centrata sulla colonna** | `left:12` | `left:12` | `left:12` |
| cerchio `::before` | 340, `top:20 right:-6%` | 375, `top:40 left:-70` | 500, `top:40 left:-70` | **530**, `top:-10 left:-70` |

Il cerchio celeste è `background-image: url(bg-circle-source.png)` su
`picture::before`, `z-index:-1`: **è del componente, non dell'asset** — il PDF lo
dice e il DOM lo conferma. La foto è già circolare e trasparente (webp con alpha).

A sm l'immagine è larga **375** dentro una colonna di **310**: sborda a destra di
65 e la sezione non la taglia (`overflow:visible`). Non è un difetto, è la forma.

### 3c. Concept A PROMO — differisce **solo a xs**

Tutte le regole `mode-promo` di concept A stanno dentro `@media (max-width:767px)`.
Da sm in su `a06-promo` è **identica** a concept A, cambia solo il file.

| xs | |
|---|---|
| `img` | `width:auto; height:auto` → **767×271 naturali**, centrata (sborda ai lati sotto 767) |
| `picture` top | −24 |
| cerchio | `background-image: none` — **non c'è** |
| `.picture-wrap` padding-top | 260 |
| sagoma | le due mezze ellissi (§3e) a `bottom: 24` |

### 3d. Concept B — l'immagine è vincolata in **altezza**

| | xs | sm | md | lg |
|---|---|---|---|---|
| `img` max-height | **270** | **370** | **470** | 470 |
| `img` max-width | — | — | **940** | 940 |
| `picture` | `left:50% translateX(-50%)`, `bottom:-8` | `left:12`, `bottom:-40` | id. | id. |

L'immagine **scala in proporzione all'altezza** e viene tagliata da
`overflow:hidden`. Verificato sui numeri: 580×470 a 370 di altezza → 456,59 di
larghezza (`370/470×580`); 940×471 a 270 → 764,16. Non c'è nessun `object-fit`:
è `fill 50% 50%` ovunque, cioè il default.

> **Il bordo destro dell'immagine coincide col bordo del viewport a tutte le
> larghezze, e non è una regola.** `x+w` fa 767,6 · 992,3 · 1200 su b01 e su b05:
> sembra un ancoraggio a destra, ed è l'esito aritmetico di `left:12` sulla
> colonna più una proporzione d'immagine. Cambiando asset cambia. Modellarlo come
> ancoraggio destro è la traduzione sbagliata di una coincidenza giusta.

### 3e. Le due mezze ellissi a xs — che non sono gli elementi che si vedono

`concept-b` a ogni contenuto, e `concept-a.mode-promo`, a **xs soltanto**:

```css
.picture-wrap::before, .picture-wrap::after {
  content:""; width:110%; height:100px; position:absolute;
  border-radius: 0% 0% 50% 50%; bottom:0; z-index:2; }
::before { left:-10px;  box-shadow: -90px 56px 0 0 #fff; }
::after  { right:-10px; box-shadow: 180px 56px 0 0 #fff; }
```

Misurate a 375: **412,5 × 100**, raggio `0/0/206,25/206,25`, sfondo **trasparente**.

> **Gli pseudo-elementi non si vedono: si vede la loro ombra.** Sono trasparenti;
> l'unica cosa che rende è la `box-shadow` senza sfocatura né spread, cioè una
> **copia solida bianca** della sagoma spostata di (−90,+56) e (+180,+56). Chi
> legge i numeri dell'elemento descrive una figura che non c'è — e la descrive
> bene, con le misure giuste. Lo screenshot chiude la domanda in un secondo:
> quello che si vede sono **due angoli bianchi che risalgono ai lati**, cioè
> l'immagine che finisce con un **arco convesso** verso il basso.

Su `concept-a.mode-promo` le due sagome stanno a `bottom: 24` invece che `0`.

### 3f. `.mode-img-{top,middle,bottom}` — la risposta alla domanda dei commenti

```css
@media (min-width: 768px) {
  .mode-img-top    .picture-wrap picture { top:0 !important; bottom:auto !important }
  .mode-img-bottom .picture-wrap picture { top:auto !important; bottom:0 !important }
  .mode-img-middle .picture-wrap picture { top:50% !important;
      transform:translateY(-50%) !important; bottom:0 !important; height:fit-content }
}
```

`core.css:3312-3323`. L'inquadratura verticale **è una classe modificatore
dichiarata**, attiva da 768 in su, e nessuna delle 11 pagine la usa. È la risposta
al commento «questa foto può essere ancora top, center o bottom… come lo abbiamo
gestito?»: il kit lo gestisce, con tre classi, e va portato in Figma come
proprietà — non è una scelta libera del designer.

## 4. Il valore in evidenza, ricontato

`text-emphasis` sul `.price-detail` c'è in `a03`, `a05`, `a06` e **non** in `a01`;
in B non c'è mai. Quindi «in Concept A il prezzo è blu» è vero per tre pagine su
quattro che hanno un prezzo, e **falso su `a01-elenco`**: è una scelta di pagina
correlata al concept, non una firma del concept. La riga corrispondente in
`ASSET-GRAFICI.md` va letta con questa correzione.

## 5. Le celle di `.abstract-advantage` — i cinque template (07/08)

Sonda `scratchpad/sonda-allineamento.mjs` → `scratchpad/allineamento.json`, 8 pagine ×
375·768·992·1200. Le misure sono **box di cella** (`col-*`, gutter 12+12 inclusi).

| template | celle | 375 | 768 | 992 | 1200 |
|---|---|---|---|---|---|
| `base` (a04, b05) | `col-sm-12` | 375 | 434 | 562,3 | 582 |
| `elenco` (a01, a06, b01) | `col-xs-12 col-md-8` lista | 375 | 434 | 374,9 | 452,7 |
| | `col-xs-6 col-md-4` prezzo | 187,5 | 217 | 187,4 | 226,3 |
| | `col-xs-6 col-md-12` bottone | 187,5 | 217 | 562,3 | 679 |
| `elenco-np` (a02, b02) | `col-xs-12` ×2 | 375 | 434 | 562,3 | 679 |
| `tabella` (a03, b03) | 4 righe + btn, `col-sm-12` | 375 | 434 | 562,3 | 582 |
| `boxed` (a05, b04) | `col-sm-12 col-md-10 advantage-specs` | 375 | 434 | 468,6 | 565,8 |
| | nota + bottone, `col-sm-12` | 375 | 434 | 562,3 | 679 |

**Solo `elenco` rifluisce**, e a **md**: a xs·sm la lista prende la riga e prezzo/bottone si
dividono quella sotto; da md lista 8/12 e prezzo 4/12, bottone a tutta larghezza sotto.
`boxed` cambia solo la larghezza della prima cella. `.advantage-specs` è `display:flex`
(core.css:11625), quindi le tre pillole stanno affiancate a tutte le larghezze.

Altezza della cella bottone: **60 · 52 · 84 · 84** nelle pagine `elenco` (`mt-md-3`), cioè
`8+36+16` a xs, `8+36+8` a sm e `24+52+8` da md. Nelle pagine con `mt-3` la cella fa 68 già
a sm: **è un'utility di pagina**, non una regola del template.

### Allineamento

`h1` e `.abstract-subtitle` sono **`text-align: center` a 375** su tutte e undici le pagine,
`start` da 768. Sembrano allineati a sinistra negli screenshot perché le due righe del
sottotitolo sono lunghe quasi uguali e il rientro di centratura vale una manciata di pixel.
`.abstract-advantage` è sempre `start`. Il `.btn-container` è **centrato a xs** in a02, a03,
a04, a05, b01 e b05, e **a sinistra** in a01 e a06: scelta di pagina.

## 6. Trappola della sonda

`scrollIntoView()` — usato per far decodificare le `<img loading="lazy"` — scorre **ogni
antenato scrollabile**, e `overflow:hidden` è scrollabile per programma. In Concept A non
succede niente (`overflow:visible`); in Concept B la **sezione stessa** resta scorsa, e ogni
offset del contenuto esce spostato della stessa quantità (misurato: 89 orizzontali e 87
verticali). `window.scrollTo(0,0)` non la rimette a posto: va azzerato `scrollLeft` e
`scrollTop` di ogni nodo. Vale per `sonda-concept.mjs`, che ha questo difetto — usare
`sonda-concept2.mjs`.
