# Schermata `cerca-mappa-risultati` — apertura (16/08)

Prima aperta della fascia col form dopo `cerca-risultati`. **Σ 940**, delta
**−97 / +355 / +347 / −141** (kit 1948,02 · 1470,02 · 1650,02 · 1670,02).

## La pagina è un blocco solo, e la testa combacia già

Il kit ha **un unico** `main > .content` (`display-pop`), quindi tutto il delta di pagina è
dentro. Dentro, due righe:

| | kit xs · sm · md · lg | Figma | Δ |
|---|---|---|---|
| **riga 1** — `row.mt-4.mt-sm-6.mb-1.mb-sm-3` (titolo + searchbar) | 186 · 214 · 216 · 236 | 186 · 214 · 216 · 236 | **0 · 0 · 0 · 0** |
| **riga 2** — `row.row-space` (filtri + risultati) | 1069,02 · 649,02 · 665,02 · 665,02 | 988 · 1020 · 1036 · 548 | **−81 · +371 · +371 · −117** |

> **Il blocco è uno e le righe sono due: la scomposizione costa una sonda e dimezza il
> problema.** La riga della ricerca è già esatta a tutte e quattro le bande — 236 a lg
> compreso, dove il titolo è `h2.h1.content-heading` (48/56) e non tocca la rampa cross.
> Tutto il lavoro sta nella seconda riga.

## La firma della seconda riga

Figma rende **1020 a sm e 1036 a md**, cioè quasi lo stesso valore di xs (988), mentre il kit
scende a **649/665**. E a lg Figma è **548** contro 665.

L'ipotesi da verificare per prima — non ancora provata — è che le card dei risultati
(`col-sm-6 col-md-6`, `panel panel-cards`) **non rifluiscano a due colonne da sm** in Figma e
restino impilate come a xs; a lg invece manca qualcosa, perché 548 è più corto del kit.

⚠ Da capire prima di toccare: il kit dà `col-md-10 col-md-push-1 col-structure p-0`, e la
colonna misura **41,02 a sm** contro **665,02 a md e lg**, con la riga a 649/665 in entrambi i
casi. Cioè a sm la colonna **non contiene** l'altezza della riga e da md sì: c'è una regola su
`.col-structure` (o un float che esce) che cambia chi porta l'altezza. Va letta
(`CSS.getMatchedStylesForNode`) prima di modellare, perché decide se in Figma la struttura è
una colonna o due.

## Fatti del kit già misurati, da non ri-derivare

- `.row.row-space` ha `margin-top` **16 · 16 · 24 · 24** — è l'utility di 53 file, già
  modellata da `component/main/row-space/margin-top`.
- La riga 1 porta `mt-4 mt-sm-6 mb-1 mb-sm-3`; in Figma è resa col `paddingBottom` del frame
  riga (4 a xs, 16 da sm) e il `paddingBottom: 40` del blocco.
- Il titolo è `h2.h1.content-heading text-center mb-lg-3`: **28 · 28 · 36 · 48** — la rampa
  `.h1`, non quella cross, ed è per questo che la riga 1 è già a delta 0.

## La seconda riga, scomposta — e l'aritmetica chiude a tutte e quattro le bande (16/08)

Il kit compone la riga 2 in tre pezzi, e i tre numeri tornano esatti:

```
riga 2 = barra filtri 41,02  +  40 (mt-6)  +  griglia dei risultati
xs 1069,02 = 41,02 + 40 + 988      sm 649,02 = 41,02 + 40 + 568
md  665,02 = 41,02 + 40 + 584      lg 665,02 = 41,02 + 40 + 584
```

La **barra filtri** (`.container-slider-search`) è **41,02 a tutte e quattro le bande**; la
**griglia** (`.row.row-space.mt-6`) è l'unica cosa che riflette: 4 card impilate a xs
(252 · 210 · 252 · 210), **2×2 da sm** (`col-sm-6 col-md-6`, float left) con card 284 a sm e
292 a md·lg.

In Figma la riga 2 misura 988 · 1020 · 1036 · 548, **e non contiene né la barra filtri né i
40**. Da qui i due difetti, che spiegano il delta al centesimo:

| | xs | sm | md | lg |
|---|---|---|---|---|
| barra filtri + `mt-6` assenti | −81,02 | −81,02 | −81,02 | −81,02 |
| griglia che non riflette | 0 | +452 | +452 | −36 |
| **totale** | **−81,02** | **+370,98** | **+370,98** | **−117,02** |
| osservato | −81 | +371 | +371 | −117 |

> **Due difetti che si sommano con segni diversi sembrano quattro difetti.** Il delta di
> pagina cambiava segno fra le bande (−97 · +355 · +347 · −141) e la lettura ovvia era «quattro
> problemi»: sono **due**, uno costante e uno che dipende dal riflusso, e la prova che sono
> quelli è che la somma torna a tutte e quattro le bande insieme.

## Cosa serve, misurato

1. **La barra filtri**, che in Figma non c'è. È `.container-slider-search`, alta **41,02**
   costante, con due elementi `pull-left` di larghezza dichiarata **per banda chiusa** in
   `assets-da/app/cerca/css/cerca.css` — non in `core.css`:

   | | xs (360-767) | sm (768-991) | md (992-1199) | lg (1200+) |
   |---|---|---|---|---|
   | `.content-filter-button` | **110** (`6.875rem`), margini 10/10 | **100**, ml **50** mr 10 | **100**, ml 0 mr 10 | **100**, ml 0 mr 10 |
   | `.content-filter-slider` | `calc(100% − 137)` | **515** (`32.1875rem`) | **680** (`42.5rem`) | **850** (`53.125rem`) |

   ⚠ Sono **bande chiuse** (`min-width … and max-width …`): non cascatano, quindi ognuna va
   letta per sé — è la trappola già scritta per `core.css`.
2. **Il riflusso della griglia**: `col-sm-6 col-md-6` con `float: left`, cioè in Figma
   `HORIZONTAL` + `WRAP` + `minWidth`, con la colonna a **372 · 401,67 · 485** e la card a
   **348 · 377,67 · 461**. A xs impilata, a piena larghezza.
3. **Il `−36` residuo a lg**: la griglia del kit è 584 a md **e** a lg, Figma 548 a lg. Da
   rimisurare dopo il riflusso: potrebbe sciogliersi da sé.

## Un falso indizio, chiuso subito

`cerca.css` dichiara `.map { height: 21.875rem }` (350px) **solo** nella banda xs, e sembrava
la chiave del delta. Nella pagina renderizzata **non esiste nessun `.map`**: la regola è per
`cerca-mappa`, che condivide il foglio d'app. *Un foglio di stile per applicazione descrive
più pagine di quella che stai misurando.*
