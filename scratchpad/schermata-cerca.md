# Schermata `cerca` — chiusa il 12/08 (Σ|Δ| = 19)

Nona schermata del ciclo. Aperta a **Σ249** (−24 / +103 / +95 / −27), chiusa a **Σ19**
(−3 / −8 / −8 / **0**). ⚠ La banda `lg` di questa sezione è a **1200**, non 1334.

| | xs | sm | md | lg (1200) |
|---|---|---|---|---|
| pagina Figma / kit | 1869 / **1872** | 1534 / **1542** | 1722 / **1730** | **1718 / 1718** |
| blocchi 8×8 diversi | 29,2 % | 28,2 % | 22,7 % | 15,5 % |
| … senza il segnaposto dichiarato | **18,7 %** | **17,2 %** | **11,4 %** | **6,4 %** |

Il segnaposto della Campaign Alfa da solo vale **36 · 39 · 50 · 59 %** dei blocchi accesi:
è una sola regione, grande e completamente diversa, e va tolta dal conto prima di leggere
la percentuale. Il nodo si dichiara (`SEGNAPOSTO — Banner Campaign Alfa estesa`) — la
library non ha l'asset e la regola del progetto è tenere la lacuna visibile.

## Il difetto più grosso era nella sonda, non in Figma

`tools/ssi_inline.py` risolveva gli include e poi buttava **tutte** le altre direttive con
una riga sola, commentata «anche le direttive echo/config **innocue** via». Non lo erano:
`pills-campaign-alfa-*.html` emette il proprio titolo come
`<!--#echo var="h-opn" -->Testo<!--#echo var="h-cls" -->`, e **la pagina che include
decide se è un `<h2>` o un `<h3>`**. Senza risoluzione il titolo perdeva il tag e rendeva
come testo corrente **16/24 invece di 24/36**.

> **Una pagina valida è il travestimento migliore di una sonda rotta.** Il render riusciva,
> le altezze erano plausibili, e la differenza si attribuiva a Figma: `cerca` a xs
> risultava **+45** e metà era la sonda. Rifatti gli scatti delle 11 pagine che usano
> `#set`: tre altezze mosse — `brand` +20, `cerca` +20, `home` **−24**, tutte a xs.

> **La classe negata non legge una direttiva SSI.** Primo tentativo con `[^>]*?`: il valore
> che serve è proprio `value="<h2>"`, cioè contiene un `>`. La direttiva non combaciava e
> `#echo` rispondeva «var mai impostata» — che sembra un difetto del kit.

## Le sei correzioni

1. **`col-md-10 col-md-push-1` era applicato già a sm.** Stesso difetto di `banner`, e le
   due variabili esistevano già: `tech/grid/width/content/col-md-10` sul `maxWidth` e
   `tech/grid/width/container/col-md-push-1` sul `paddingLeft` del genitore. Nessun numero
   nuovo. Larghezza della pillola `390 · 720 · 779,33 · 946`, il kit al pixel.
2. **La lista dei link utili era una colonna sola.** I dieci `li` portano `col-sm-6` e in
   Figma erano **`FIXED 448`**: a lg due entravano per accidente aritmetico, a xs/sm/md una
   sola. Rifatta con la ricetta Bootstrap (`HORIZONTAL` + `WRAP` + `minWidth` su figli
   `FILL`) e una variabile per modo, `component/main-pills/collection-link/item-min-width`
   = **356 · 335 · 364,5 · 448** — cioè tutto il contenitore a xs e metà da sm. Il valore a
   xs è la larghezza piena **di proposito**: è ciò che rende la colonna unica, e non un
   accidente della larghezza del contenitore.
3. **Sotto `campaign-alfa` mancavano 33 di coda**: 32 di `margin-bottom` più una `.row`
   **vuota alta 1** che sta dentro il wrap della pillola. Portati come `paddingBottom`
   della pillola, che con `main-pills-basic` non dipinge.
4. **Il titolo della lista prendeva il 28/42 di `.display-pop`** in un blocco che
   `display-pop` non ce l'ha, e lo **stacco titolo-lista** è `16 · 16 · 24 · 24`: sotto md
   `.col-md-12` non flotta, quindi i margini di `h2` (8) e `ul` (16) **collassano** a 16;
   da md flotta e si sommano a 24.
5. **`.fs-large` è 20/28**, non 24/36: i 24/36 arrivano da `.display-pop` dentro
   `@media (min-width: 1200px)` (`core.css:14403`), quindi valgono **solo a lg**. In Figma
   erano 24/36 a tutte e quattro le bande. Corretto anche il `<p class="fs-small">`, che
   come i fratelli porta `margin-bottom: 8`, e il `.btn-container`, che oltre ai 16 di
   `my-3` deve portare gli **8+8 di margine del `.btn`** — 24 per lato.
6. **Le voci della lista sono `fw-semibold`** (utility sulla `ul`), rese in Regular:
   applicato `body/medium/semibold`, che esisteva già.

## Due trappole di Figma, entrambe già note e ripetute

> **Il cappio `FILL` dentro `HUG`, stavolta in larghezza.** Il bottone «Scopri l'offerta»
> restava **130** contro i 142,16 del kit: dentro `button/default/on-light` il `wrap`
> interno era `FILL` dentro un genitore `HUG` e non ricalcolava mai — l'etichetta misurava
> 101 e il `wrap` restava 88. Aperto il cappio (`HUG`, il genitore misura, poi di nuovo
> `FILL`) esce **143**. Il `row` del `button-group` era a sua volta `FILL` con `grow 1` in
> un gruppo `HUG`, e stirava il bottone a tutta la colonna: nel kit il `.btn` è
> `inline-block` dentro un `.btn-container` block, quindi **hugga**.

> **Riapplicare uno stile a un TEXT dentro un'istanza non azzera l'override: lo riporta al
> MAIN.** Avevo corretto il titolo di `cerca` a lg scrivendo 24/36 a mano; vedendolo poi
> «senza stile» gli ho riapplicato `heading/medium`, e il titolo è tornato **28/42** —
> perché il main della pillola a lg porta il pop. La scrittura giusta è l'override
> esplicito. 📐 Resta la voce vera: **il main `main-pills` della banda lg ha il
> `display-pop` cablato dentro**, e il kit lo fa dipendere dal blocco che la contiene.

## Il residuo dichiarato: i float impacchettano diversamente dal wrap

I **−8 a sm e md** sono tutti nella lista a due colonne, e non sono un errore di valore.

Il kit dispone i dieci `li` con `float: left`: la prima voce è alta 56 (va a capo) e il
*clearing* apre un buco di 8px nella colonna sinistra → la `ul` rende **192**. Figma
impagina il wrap **per righe**, quindi mette 56 e 32 sulla stessa riga e la `ul` rende
**184**. La stessa differenza cambia anche **l'ordine**: il kit riempie sinistra
`#0,#3,#5,#7,#9` e destra `#1,#2,#4,#6,#8`, il wrap riempie per righe.

> **I due impacchettamenti coincidono solo quando le voci sono tutte della stessa
> altezza** — ed è esattamente il caso di `lg`, l'unica banda a delta zero. Riprodurre
> l'ordine dei float significherebbe riordinare i figli a mano **per banda**: geometria
> giusta, comportamento falso, e rotta al primo cambio di contenuto. È il corollario del
> `WRAP` già pagato l'08/08, applicato a un caso che non chiude.

Il **−3 a xs** è la scatola dell'immagine della campagna (Figma 187,03 contro 187,98).

## Aperti, misurati, non chiusi qui

- 📐 **Il piede si sposta di ~20px al suo interno a sm** (regione 2 del passo 5: le cinque
  voci dell'accordion del piede sono le stesse e stanno più in basso in Figma). L'altezza
  totale del piede combacia, quindi sopra e sotto si compensano. È l'include condiviso da
  **tutte e 50 le pagine**: va misurato al turno di una schermata dove il piede è il
  soggetto, non qui.
- 📐 **Il main `main-pills` della banda lg porta `display-pop` cablato**, mentre nel kit il
  pop dipende dal `.content` che contiene la pillola.
- 📐 **Segnaposto della Campaign Alfa**: buco di library dichiarato, da segnalare a chi
  possiede `wh4cIS4loTocyflgpCl1ce`.

---

## Riapertura e chiusura del +4 a xs (13/08)

Rimisurata dopo le correzioni di sonda del 12/08, `cerca` risultava **+4 a xs** (Σ20). Il
delta era **tutto dentro il blocco campagna** — testata, `content-main` e «link utili»
combaciavano al centesimo — e si scomponeva in **due difetti di segno opposto**:

| | kit | Figma | Δ |
|---|---|---|---|
| `picture-wrap` | 187,98 | 187,99 | +0,01 |
| blocco testo (`campaign-text-wrap`) | 308 | **316** | **+8** |
| coda `.slick-list` | **4** | assente | **−4** |

**I 4px in coda sono di vendor, non di questa pagina**: `.slick-slider .slick-list
{ margin-bottom: 4px }` (`accessible-slick-theme.css:129`) vale per **ogni** carosello del
kit. Mordono solo a xs, perche' da sm `.campaign-alfa.campaign-scroll` ha `max-height: 362px`
(`core.css:6801`) e il clamp li mangia — misurato: 501,97 a xs, **362 esatti** a sm·md·lg.

**Gli 8 in piu' erano un doppio conteggio del margine del bottone.** Il `.btn-container` degli
include e' sempre `btn-container my-3 clearfix` (tutti e cinque i `pills-campaign-alfa-0N`,
otto occorrenze), quindi il suo margine e' **16**, non gli 8 che `.btn-container` da' a xs
(`core.css:12744`): `my-3` vince. In Figma il frame `button-container` portava 16+16 e
l'istanza `button-group/default` dentro portava **anche** `component/button/group/margin` = 8.
La forma giusta: `button-container` a **24/24** (16 di `my-3` + gli 8+8 del `.btn`) e il token
del gruppo **scollegato e messo a 0** sulle due varianti xs.

## Correggere `cerca` ha aperto tre difetti della main, che `cerca` mascherava

`banner-campagna` (set **3416:10480**, 8 varianti) e' condiviso da **8 pagine** e 14 istanze a
xs. `cerca` era l'unica ad avere gli override che nascondevano il resto:

1. il `.btn` della campagna e' `btn btn-xs btn-primary` (**36**), la main diceva `Size=default`
   (**52**) **con icona**, dove il markup non ha nessun `<svg>`;
2. il `button-group/default` teneva **acceso un secondo bottone** (`button/text/on-white`, 52) —
   il kit ne ha **uno solo** in tutti e otto i `.btn-container`. Ed e' lui, non `Size`, a dettare
   l'altezza del gruppo: `max(36, 52)`;
3. `p-small` non aveva il `margin-bottom: 8` che `.fs-small` porta come i fratelli.

Corretti sulla main, i **14 blocchi campagna** rendono **501,99** contro i **501,97** del kit,
identici su `cerca` e su `serv-online-pagamenti` (stesso testo, misurato su entrambe).

## Cancelli

- `cerca` **+0 / −8 / −8 / +0** (Σ16): xs chiuso, il residuo di sm·md e' quello gia'
  argomentato dei float.
- Blocchi 8×8 a xs **29,2 % → 20,55 %**; la regione dominante (`y 304..503`, picco 169,8) e'
  il **segnaposto dichiarato** della Campaign Alfa.
- **Le 12 schermate chiuse restano ferme**, 42 pagine su 50 invariate. Le 7 mosse sono le altre
  consumatrici della campagna, **+4 per istanza** (i 4px di `.slick-list`): `home`, `brand`,
  `serv-online-pagamenti`, `serv-online-spedizioni` +4; `landing`, `premium`, `scheda-default`
  +12 (tre istanze ciascuna).
