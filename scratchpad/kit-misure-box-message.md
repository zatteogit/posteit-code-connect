# Box messaggio — misure dal DOM renderizzato (05/08)

Misura mirata per decidere se le quattro COMPONENT sciolte
`state=danger|warning|success|info, breakpoint=xs` accanto al set
`box-message/default/large` siano le varianti `xs` mancanti del set oppure avanzi
da cancellare. **Nessuna scrittura su Figma.**

---

## Risposta secca

**Sì. Il kit rende la forma «large» sotto 768px, e la rende identica a come la rende
sopra.** Non c'è nessuna regola CSS che tolga, sostituisca o ridimensioni
`.box-messages-large` sotto la soglia: a 375 il box è largo **317** e ha
`padding 24/56/24/56`, `border-radius 8`, `border 1px` del colore di stato,
`background` del colore di stato, `min-height 69.6` — **gli stessi identici valori
che ha a 768, 992 e 1200**. L'unica cosa che cambia è la **larghezza**, e la
larghezza non è una proprietà della forma: è quella del contenitore
(`box = larghezza del genitore − 24`, invariabilmente, su 392 viewport campionati
da 320 a 1440).

Corollario che decide la domanda pratica: **328 e 585 non sono due breakpoint, sono
due punti della stessa retta, e cadono entrambi dentro `xs`.** Sulla pagina di
vetrina il box `large` misura **esattamente 328** a viewport **386** ed **esattamente
585** a viewport **643** — due larghezze che stanno tutte e due sotto 767. Il numero
che in Figma è dichiarato «sm» il kit lo produce a 643px di viewport.

Quindi: i quattro COMPONENT sciolti **non sono avanzi** — la forma che modellano il
kit la rende a `xs`. Ma **non sono nemmeno le varianti `xs` mancanti nella forma in
cui stanno adesso**: una larghezza fissa a `xs` è sbagliata per costruzione (a `xs`
il container Bootstrap è fluido, cfr. SKILL §7), e i due numeri 328/585 sono la
stessa misura campionata a caso. Il difetto vero del set è che **modella come asse
di breakpoint una cosa che nel kit è il contenitore**.

E un secondo avvertimento, perché la firma citata non discrimina: **il padding
`24/56/24/56` non appartiene a `large`, appartiene a `.box-messages`**
(`core.css:11306-11312`) e quindi vale **identico anche su `medium`**. Chi ha
scelto quelle quattro component sull'impronta del padding ha usato un'impronta che
non distingue le due forme. Il discriminante vero è misurato più sotto (§4).

---

## 1. Metodo

- `tools/ssi_inline.py` su 6 pagine → `__render_bm_*.html` dentro
  `kit_posteit_current/`, servite da `python3 -m http.server 8079`.
- Playwright (`playwright-core` locale, Chromium
  `/opt/pw-browsers/chromium-1194/chrome-linux/chrome`), un `browserContext` nuovo
  **per ogni larghezza** — nessun resize a caldo.
- Font verificato a ogni combinazione: `document.fonts.check('16px Inter')` = `true`
  ovunque (senza Inter ogni altezza da riflusso sarebbe sbagliata).
- Ogni esemplare misurato **da solo**, dichiarando pagina, larghezza e **larghezza
  del genitore**; niente `catch` silenziosi — ogni HTTP ≠ 200 o selettore non risolto
  fa fallire il processo.
- Larghezze: **375 · 414 · 767 · 768 · 992 · 1200** (due dentro `xs`, come impone la
  regola «una misura a una larghezza non è una regola di breakpoint»), più uno sweep
  1-px/10-px da 320 a 1440 (392 viewport) per l'indice per valore.
- La regola che decide è stata **chiesta al motore**, non dedotta:
  `CSS.getMatchedStylesForNode` via CDP (`context.newCDPSession`), sulle tre taglie,
  a 375/767/768/992/1200.

---

## 2. Censimento: dove sta la famiglia, e con quale forza d'ancora

CSS: **38 blocchi** in `core.css` citano `.box-messages*` (11280-11458, più due
`@media`). Nessun altro foglio del kit la tocca (`assets-da/**/*.css`: zero
occorrenze fuori da `core.css` e dai suoi `.min`/`.map`).

| forma | classe | markup | forza dell'ancora |
|---|---|---|---|
| **large** | `.box-messages.box-messages-large` | `includes-da/object/pills-light-genericform-message.html:17, 63, 91, 120` (4 stati) | **solo-vetrina** — l'include è incluso da `pages/ui-elements-form.shtml:154` e da nient'altro |
| **medium** | `.box-messages.box-messages-medium` | demo `…-message.html:165, 194, 217, 245` (4 stati) + **produzione**: `pages/posteit-area/form-generic/form-01.shtml:86`, `pages/posteit-area/form-generic/vol-01.shtml:152`, `pages/posteit-area/private/myposte/bpol/conti.shtml:110` (tutte e tre `box-danger`) | **produzione** |
| **small** | `.box-messages.box-messages-small` | demo `…-message.html:288, 301, 314, 327` (con `.box-advice`) e `341, 354, 368, 381` (senza) + **produzione**: `pages/posteit-area/iniziative/posteid/posteid.shtml:130, 205` (`box-success`), `pages/posteit/scheda-default.shtml:157` (`box-info`) | **produzione** |
| **standing** | `.box-messages-standing` | demo `…-message.html:400, 423` | **solo-vetrina** — e non ha *nessuna* classe di taglia: è una quarta forma, non una taglia |

La vetrina le nomina in prosa — `Box messages - Large` / `- Medium` / `- Small`
(`…-message.html:12, 157, 280`), sotto il titolo `GenericForm - Message` (`:4`).
Il vocabolario Figma («default/large», «default/medium», «default/small») viene da
lì.

Nota: `assets-da/core/js/start-script.js:190-191` aggancia `.box-messages` solo per
un handler `mouseup` sui link di `box-danger`/`box-error` — nessuno stato dinamico
che cambi la geometria. `changelog.txt:128` documenta la sola regola responsive che
esiste («margini verticali box-messages da 16 a 24 (cutpoint sm), da 24 a 32
(cutpoint md/lg)»).

---

## 3. Le tabelle: forma × larghezza

### 3a. LARGE — `pages/ui-elements-form.shtml`, stato `danger`, genitore `col-sm-12`

| vw | genitore | box w | box h | padding | radius | border | background | min-height | margin-bottom |
|---|---|---|---|---|---|---|---|---|---|
| 375 | 341 | **317** | 744 | 24/56/24/56 | 8 | 1px solid #BA1B1B | #FFE9E5 | 69.6 | 16 (`.mb-3`) |
| 414 | 380 | **356** | 648 | 24/56/24/56 | 8 | 1px solid #BA1B1B | #FFE9E5 | 69.6 | 16 |
| 767 | 733 | **709** | 392 | 24/56/24/56 | 8 | 1px solid #BA1B1B | #FFE9E5 | 69.6 | 16 |
| 768 | 694 | **670** | 384 | 24/56/24/56 | 8 | 1px solid #BA1B1B | #FFE9E5 | 69.6 | 16 |
| 992 | 914 | **890** | 336 | 24/56/24/56 | 8 | 1px solid #BA1B1B | #FFE9E5 | 69.6 | 16 |
| 1200 | 1114 | **1090** | 336 | 24/56/24/56 | 8 | 1px solid #BA1B1B | #FFE9E5 | 69.6 | 16 |

Gli altri tre stati, misurati alle stesse larghezze, differiscono **solo** per
`background`/`border-color`: `warning` #FFF0E5 / #DF7400, `success` #EFF9EC /
#006D36, `info` #F2F8FF / #0047BB. Tutto il resto è identico riga per riga.

L'altezza è l'unica cosa che si muove, ed è **riflusso di testo**, non una regola:
744→648 fra 375 e 414, cioè *dentro lo stesso breakpoint*.

### 3b. MEDIUM

Vetrina (`ui-elements-form`, `danger`, genitore `col-sm-12`):

| vw | genitore | box w | box h | padding | radius | border | background | min-h | margin-bottom |
|---|---|---|---|---|---|---|---|---|---|
| 375 | 341 | 317 | 206 | 24/56/24/56 | 8 | 1px #BA1B1B | #FFE9E5 | 69.6 | **16** |
| 414 | 380 | 356 | 182 | 24/56/24/56 | 8 | 1px #BA1B1B | #FFE9E5 | 69.6 | **16** |
| 767 | 733 | 709 | 158 | 24/56/24/56 | 8 | 1px #BA1B1B | #FFE9E5 | 69.6 | **16** |
| 768 | 694 | 670 | 106 | 24/56/24/56 | 8 | 1px #BA1B1B | #FFE9E5 | 69.6 | **24** |
| 992 | 914 | 890 | 106 | 24/56/24/56 | 8 | 1px #BA1B1B | #FFE9E5 | 69.6 | **32** |
| 1200 | 1114 | 1090 | 86 | 24/56/24/56 | 8 | 1px #BA1B1B | #FFE9E5 | 69.6 | **32** |

Produzione — `form-01.shtml:86` e `vol-01.shtml:152` (numeri identici fra le due
pagine, genitore `col-sm-12` dentro `col-xs-12 col-lg-10 col-lg-push-1 col-structure`):

| vw | genitore | box w | box h | margin-bottom |
|---|---|---|---|---|
| 375 | 375 | 351 | 198 | 16 |
| 414 | 414 | 390 | 174 | 16 |
| 767 | 767 | 743 | 150 | 16 |
| 768 | 744 | 720 | 98 | 24 |
| 992 | 964 | 940 | 98 | 32 |
| 1200 | 970 | 946 | 98 | 32 |

Produzione — `conti.shtml:110` (`mb-0`, quindi margine 0 a tutte le larghezze):
box **351 / 390 / 743 / 720 / 940 / 1140**, altezze 242/218/122/122/122/98.
Padding, raggio, bordo, fondo e `min-height` identici a tutte e sei le larghezze.

> **Stessa classe, sei larghezze di box diverse sulla stessa pagina e tre serie
> diverse fra le pagine (317…1090 in vetrina, 351…946 su form-01, 351…1140 su
> conti).** La larghezza non appartiene alla forma.

### 3c. SMALL — vetrina `danger` + produzione

| vw | vetrina genitore/box | scheda-default genitore/box | posteid genitore/box (2 esemplari) |
|---|---|---|---|
| 375 | 341 / 317 | 375 / 351 | 349 / 317 · 349 / 317 |
| 414 | 380 / 356 | 414 / 390 | 388 / 356 · 388 / 356 |
| 767 | 733 / 709 | 767 / 743 | 741 / 709 · 741 / 709 |
| 768 | 694 / 670 | 744 / 720 | 718 / 670 · 718 / 670 |
| 992 | 914 / 890 | 803.33 / 779.33 | 536.33 / 488.33 · 375.66 / **327.66** |
| 1200 | 1114 / 1090 | 970 / 946 | 653 / 605 · 459 / 411 |

Proprietà, costanti alle sei larghezze e su tutte le pagine:
`padding 8/8/8/50.4`, `border-radius 8`, `border: none`, `background #FFFFFF`,
`min-height 53.6`. Il colore di stato su `small` **non sta sul box** (è bianco per
tutti e quattro gli stati): sta solo sul quadratino dell'icona.

### 3d. STANDING — vetrina, 2 esemplari

box 317/356/709/670/890/1090, `padding 0`, `border-radius 0`, `border: none`,
`background: transparent`, `min-height 0`, `margin-bottom 0`. È un contenitore
`box-heading` + `box-body`, non un box colorato: la sola regola dedicata è
`core.css:11456` (`font-size: .875rem` sui titoli).

### 3e. Icona e pulsante di chiusura (costanti a tutte e sei le larghezze)

| forma | icona (classe, w×h) | icona dx,dy dal bordo box | dismiss w×h | dismiss dx da destra, dy da alto | `.box-body` margin-top |
|---|---|---|---|---|---|
| large | `icon icon-round` 32×32 | **17 , 22.59** | 24×24.27 | **22.59 , 22.59** | **20** |
| medium | `icon icon-round` 32×32 | **17 , 19.39** | 24×24.27 | **22.59 , 19.39** | **0** |
| small | `icon icon-small-square` 32×32 | 10 , 10 | — (nessun dismiss nel markup) | — | 0 |

I numeri tornano con il CSS più il bordo di 1px: `left: 1rem` → 16+1 = 17;
`top: 1.35rem` → 21.6+1 = **22.6** (large, `core.css:11324` e `:11350`);
`top: 1.15rem` → 18.4+1 = **19.4** (medium, `core.css:11328` e `:11354`);
`right: 1.35rem` → 22.6 (`core.css:11345` + `:11350`).

---

## 4. Che cosa distingue davvero le tre forme — e che cosa no

**Chiesto al motore** (`CSS.getMatchedStylesForNode`, sul box stesso, alle 5
larghezze). Le regole che matchano `.box-messages-large.box-danger` sono, in ordine
di cascata:

```
[-]                              *                        (reset)
[-]                              .mb-3                    margin-bottom:1rem !important
[-]                              .box-messages            margin-bottom:32px; position:relative;
                                                          padding:0 0 0 2.95rem; min-height:2.25rem
[-]                              .box-messages            background-color:#f0f0f3;
                                                          padding:1.5rem 3.5rem 1.5rem 3.5rem;
                                                          min-height:4.35rem; border:1px solid #f3f3f3;
                                                          border-radius:8px
[(max-width: 767px)]             .box-messages            margin-bottom:16px
[-]                              .box-messages.box-danger border-color:#ba1b1b; background-color:#ffe9e5
```

Tre fatti, tutti dal motore:

1. **`.box-messages-large` non matcha nessuna regola sul box.** La lista sopra è
   completa: `-large` non compare mai come selettore che colpisce l'elemento
   stesso. Le sue quattro regole (`core.css:11318-11326`, `:11341`, `:11350`)
   colpiscono solo **discendenti** — `.icon.icon-round`, `.box-body`,
   `.box-messages-dismiss`. Lo stesso vale per `-medium`. **Sul box, `large` e
   `medium` sono lo stesso elemento.** L'unica taglia che si vede sul box è
   `small`, che aggiunge `core.css:11399-11412` (padding 8/8/8/50.4, `border:0`,
   fondo bianco, `min-height 3.35rem`).
2. **Nessuna regola dichiara `width`, `max-width`, `min-width` o `flex-basis`.**
   Verificato due volte: dal motore (le liste sopra, a 375/767/768/992/1200, non
   contengono nessuna di quelle proprietà) e per testo (scansione dei 38 blocchi di
   `core.css` che citano `.box-messages*`: **0** dichiarano una larghezza). Il box
   è un `div` di flusso e prende la larghezza del genitore.
3. **Le uniche `@media` che colpiscono `.box-messages` cambiano `margin-bottom`.**
   `core.css:13094-13096` dentro `@media (max-width: 767px)` (aperto a `:12703`) →
   **16px**; `core.css:13642-13644` dentro `@media (min-width: 768px) and
   (max-width: 991px)` (aperto a `:13596`) → **24px**; base `core.css:11280-11285`
   → **32px** da 992 in su. A 992 e a 1200 nessuna `@media` matcha affatto.

Quindi il discriminante `large` ⇄ `medium` è **la geometria interna**, misurata in
§3e: icona e croce 3,2px più in basso su `large` (22.59 contro 19.39) e
`.box-body` con `margin-top: 20px` su `large`, `0` su `medium`. Nel markup la
ragione è visibile: `large` ha un `.box-heading` con un `h3` titolato
(`…-message.html:18-26`), `medium` no — il suo contenuto sta tutto in `.box-body`
(`…-message.html:166-…`).

---

## 5. Il padding `24/56/24/56` — dove sta davvero

Esiste, ed è **la firma di `.box-messages` base**, non di `large`:
`core.css:11306-11312`, `padding: 1.5rem 3.5rem 1.5rem 3.5rem` = **24 / 56 / 24 /
56** a 16px di root font-size (il DOM dice 16px, non i 10px di
`bootstrap.css:1081`).

Misurato: lo portano **large e medium**, in vetrina *e* in produzione, **a tutte e
sei le larghezze**, xs compresi. Non lo porta `small`, che lo sovrascrive a
`8 / 8 / 8 / 50.4` (`core.css:11399`, `.5rem .5rem .5rem 3.15rem`), né `standing`,
che ha padding 0.

Conseguenza per la decisione: **l'impronta scelta per riconoscere le quattro
component sciolte non discrimina fra `large` e `medium`.** Le altre proprietà
citate nella domanda hanno lo stesso problema: raggio 8, fill per stato e
`min-height 69.6` sono tutte del blocco base e valgono per entrambe le forme. Il
solo test che discrimina è la posizione della croce e dell'icona (22.59 vs 19.39) e
la presenza del titolo.

---

## 6. Indice per valore: 328 e 585 dove compaiono

Sweep sulla pagina di vetrina, 392 viewport da 320 a 1440 (passo 1 ai bordi,
passo 10 nel mezzo), più campionamenti mirati:

- **`box = genitore − 24` a ogni singolo viewport**, senza eccezioni: un solo
  valore di scarto su 392 righe. I 24 sono il gutter del `.col`
  (`bootstrap.css` `padding: 0 12`).
- **`large`, `medium` e `small` rendono la stessa identica larghezza a tutti e 392
  i viewport** — la funzione `w(vw)` è la stessa per le tre forme.
- Sotto 768 la larghezza è **continua**: `box = vw − 58` sulla pagina di vetrina
  (dove `.container` è fluido e ci sono due incassi di wrapper), `box = vw − 24` su
  `form-01`. Nessun plateau, nessun gradino: **a `xs` non esiste nessun numero
  fedele**.
- Da 768 in su la larghezza è a gradini, e sono i gradini del `.container`:
  744 → box 670 (vetrina) / 720 (form-01); 964 → 890 / 940; 1164 → 1090 / 946 (su
  `form-01` la colonna è `col-lg-10 col-lg-push-1`) / 1140 (su `conti`).

E il colpo che chiude la domanda:

| viewport | `.container` | box `large` | box `medium` | box `small` | box `standing` |
|---|---|---|---|---|---|
| **386** | 386 | **328** | **328** | **328** | **328** |
| **643** | 643 | **585** | **585** | **585** | **585** |
| 767 | 767 | 709 | 709 | 709 | 709 |
| 768 | 744 | 670 | 670 | 670 | 670 |
| 991 | 744 | 670 | 670 | 670 | 670 |
| 992 | 964 | 890 | 890 | 890 | 890 |
| 1199 | 964 | 890 | 890 | 890 | 890 |
| 1200 | 1164 | 1090 | 1090 | 1090 | 1090 |

**328 e 585 sono lo stesso valore campionato a due viewport diversi, e tutti e due i
viewport stanno dentro `xs`.** Il numero che il set Figma chiama `sm` il kit lo
rende a 643px di larghezza di finestra; il numero che le component sciolte chiamano
`xs` lo rende a 386. Nessuno dei due è un valore di breakpoint, e nessuno dei due è
un valore della forma.

---

## 7. Manca qualche forma?

Nel kit ci sono **quattro** forme sotto il cappello «box messaggio», non tre:
`large`, `medium`, `small` — più `.box-messages-standing`, che **non è una taglia**
(non ha classe di taglia, non ha fondo, non ha bordo, non ha raggio, non ha
padding) ma un blocco titolo+corpo con i titoli a 14px. È solo-vetrina, 2 esemplari.

Delle tre taglie di Figma **nessuna è senza ancora nel kit**. Il rapporto è
asimmetrico nell'altro senso: `large` è **solo-vetrina** (l'unica ancora è
`pills-light-genericform-message.html`, incluso solo da `ui-elements-form.shtml`),
mentre `medium` e `small` sono di produzione. Per la direttiva del 04/08 — «tutto
ciò che il kit rende, demo comprese, va in Figma nella forma corretta» — solo
vetrina non è una ragione per non modellarla; è una ragione per scriverlo nella
descrizione.

**Un «non esiste» provato**, invece, riguarda gli stati: `.box-messages` ha
esattamente quattro stati (`box-info`, `box-warning`, `box-danger`, `box-success`,
`core.css:11359-11397`). `box-error` compare **solo** in un selettore JS
(`start-script.js:191`) e **non ha nessuna regola CSS** in tutto il kit: è un
aggancio senza bersaglio, come `ctrl-btn-*`.

---

## 8. Che cosa ne segue per il set Figma (nessuna scrittura fatta)

1. Le quattro COMPONENT `breakpoint=xs` **non sono avanzi**: la forma che modellano
   il kit la rende sotto 768, con esattamente le stesse proprietà di box.
2. Ma **non vanno unite come varianti `xs` con larghezza 328**. A `xs` il container
   è fluido e la misura è continua: un numero per modo è sbagliato per costruzione
   (SKILL §7). La forma corretta è **larghezza FILL** — e allora l'asse
   `breakpoint` sul set `large` perde la sua ragione, perché **nessuna proprietà
   del box varia col breakpoint**. L'unica che varia è `margin-bottom`
   (16 / 24 / 32), che è un margine esterno, non geometria del componente.
3. Prima di unirle va deciso **di quale forma sono**: l'impronta `24/56/24/56` non
   lo dice (§5). Il test è misurabile Figma-side senza toccare il kit: se il figlio
   `close` sta a **22.59** dal bordo superiore e il corpo ha 20px di stacco →
   `large`; se sta a **19.39** e il corpo ha 0 → `medium`.
4. Se il `32` del padding `2/0/32/0` di quelle component modella il
   `margin-bottom` di `.box-messages`, **a `xs` il kit dice 16**, non 32
   (`core.css:13094`) — e a `sm` dice 24 (`core.css:13642`). Da verificare
   Figma-side.

---

## Limiti di questa misura

- **`large` è misurato solo sulla vetrina**, perché nel kit non c'è altro: nessuna
  pagina di produzione lo rende. Il numero di larghezza che ne esce è quindi quello
  della *sua* catena di contenitori (`main-pills-wrap`, incasso 16 a xs / 24 a sm+),
  non un numero universale. Le proprietà non-geometriche (padding, raggio, bordo,
  fondo, min-height) sono invece del blocco base e valgono ovunque — verificato
  sulle `medium` di produzione, che le condividono.
- **Quattro stati misurati su `large`, uno solo (`danger`) su `medium` in
  produzione**: nel kit di produzione `medium` compare *solo* in `box-danger`
  (3 pagine su 3). Gli altri tre stati di `medium` sono misurati in vetrina.
- **Nessun `hover`/`focus` attivato**: l'unica regola di stato è
  `core.css:11314` (colore dei link dentro large/medium in hover). Non è stata
  provata con un caso positivo di controllo, quindi qui non se ne afferma nulla.
- **Lo sweep 320-1440 ha passo 10 fra 340 e 1149**: i valori 328 e 585 sono stati
  confermati con campionamenti mirati (386 e 643), non trovati dallo sweep. Un
  «non compare mai» sullo sweep sarebbe stato un artefatto del passo — per questo
  la prova sta nella tabella §6, non nel risultato dello sweep.
- **La relazione `box = genitore − 24` è verificata su due pagine** (vetrina e
  form-01) per la catena completa di antenati; sulle altre quattro è verificata
  solo al primo livello (genitore diretto).
- **Le altezze non sono misure della forma**: dipendono dal testo di riempimento
  (Lorem ipsum in vetrina, testo reale in produzione) e cambiano *dentro* lo stesso
  breakpoint. Sono riportate per completezza, non come valori da modellare.
