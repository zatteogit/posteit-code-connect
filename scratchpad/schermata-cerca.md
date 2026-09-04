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

- 📐 **Il footer si sposta di ~20px al suo interno a sm** (regione 2 del passo 5: le cinque
  voci dell'accordion del footer sono le stesse e stanno più in basso in Figma). L'altezza
  totale del footer combacia, quindi sopra e sotto si compensano. È l'include condiviso da
  **tutte e 50 le pagine**: va misurato al turno di una schermata dove il footer è il
  soggetto, non qui.
- 📐 **Il main `main-pills` della banda lg porta `display-pop` cablato**, mentre nel kit il
  pop dipende dal `.content` che contiene la pillola.
- 📐 **Segnaposto della Campaign Alfa**: buco di library dichiarato, da segnalare a chi
  possiede `wh4cIS4loTocyflgpCl1ce`.

---

## Riapertura e chiusura del +4 a xs (13/08)

Rimisurata dopo le correzioni di sonda del 12/08, `cerca` risultava **+4 a xs** (Σ20). Il
delta era **tutto dentro il blocco campagna** — header, `content-main` e «link utili»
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

`banner-campaign` (set **3416:10480**, 8 varianti) e' condiviso da **8 pagine** e 14 istanze a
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

## Chiusa a Σ 0 (16/08) — e il residuo NON era «dei float»

`cerca` è **1871,99 · 1542 · 1730 · 1718**: **+0 / +0 / +0 / +0**. Cancello: **195 bande su
196 ferme**, e la variazione del totale (+16) coincide alla cifra con quella della schermata.

> **Il residuo era archiviato come «quello già argomentato dei float», e non lo era.** Un
> residuo di float è una frazione (0,55 · 0,0156 · 0,91); **−8 tondi su due bande e zero
> sulle altre due** non lo è mai stato. La riga era rimasta in consegna per tre giri perché
> aveva un'etichetta plausibile — *un residuo con un nome sbagliato è peggio di un residuo
> senza nome, perché nessuno lo riapre.*

Scomposto in un colpo: blocchi 1 e 2 (**ricerca** e **campagna**) combaciano al centesimo a
tutte e quattro le bande, e il delta è **tutto nel blocco «link utili»** — 470 · 334 · 342 ·
310 nel kit contro 470 · **326** · **334** · 310 in Figma. Dentro il blocco: gap dell'`h2`
giusto (16 · 16 · 24 · 24), pillola giusta, **lista** 184 contro 192 a sm e md.

### Il `WRAP` non sa fare l'impacchettamento dei float

La `ul.list-tailback` ha dieci `li.col-sm-6`, cioè dieci float a metà larghezza; la prima
voce va a capo e misura **56**. Misurata la `y` di ogni voce nel kit:

| | colonna sinistra | colonna destra | fondo |
|---|---|---|---|
| **sm · md** | 0 (y0, h56) · **3** (y**64**) · 5 (y96) · 7 (y128) · 9 (y160) | 1 (y0) · **2** (y32) · 4 (y64) · 6 (y96) · 8 (y128) | **192** / 160 |
| **lg** (tutte 32) | 0 · 2 · 4 · 6 · 8 | 1 · 3 · 5 · 7 · 9 | 160 / 160 |

In Figma la lista era un `HORIZONTAL + WRAP`, che impagina **per righe**: riga 1 alta
`max(56, 32)` = 56, poi quattro righe da 32 → **184**. I float non fanno righe: riempiono lo
**slot libero**, e la voce 2 finisce a destra a `y=32`, dentro la prima «riga».

> **Con voci di altezze diverse `WRAP` e float divergono, e la differenza non è un
> arrotondamento: è un modello diverso.** A lg le due formule danno lo stesso numero perché
> tutte le voci sono alte uguale — cioè la banda su cui si sarebbe fatta la verifica dà
> ragione al modello sbagliato.

Ricostruita a **due colonne** con la ripartizione **misurata dalla `x`**, non dedotta
dall'algoritmo — è la stessa lezione già scritta per `assistenza-home`, su un altro
consumatore che non era stato corretto.

> **E c'è uno scalino di 8 che nessuna delle due colonne spiega da sola.** La seconda voce di
> sinistra parte da **64**, non da 56: un float non si limita a stare sotto il precedente
> della sua colonna, scende sotto **l'ultimo piazzato** — la voce 2, che finisce a 64.
> Modellato come `paddingBottom` sulla voce alta, col nome che lo dice. ⚠ La voce ha già
> `padding: 4px 12px 4px 36px`: il valore da scrivere è **4 + 8 = 12**, non 8 — la prima
> scrittura ne ha aggiunti 4 e il conto è uscito 188.

> **Un `FILL` cambia significato quando il nodo cambia genitore.** Le dieci voci erano `FILL`
> sul counter axis di una riga orizzontale (= stirati in altezza); spostate in una colonna
> verticale, `FILL` è diventato «dividetevi l'altezza» e sono collassate a 20 ciascuna, con la
> lista a 100. Vanno rimesse a `HUG` **dopo** lo spostamento.

## Il `+` dell'accordion nel footer (16/08) — rilievo dell'utente

Il marker era **2px più in alto e 2px più vicino all'etichetta** del kit. Misurato campionando
le colonne di inchiostro sulla riga «Lorem ipsum» a sm, in coordinate **relative
all'etichetta** — perché il blocco del footer in Figma sta 1px più a sinistra, e in coordinate
assolute i due errori si confondono:

| | asta del `+` | etichetta | Δ |
|---|---|---|---|
| kit | x 34,5 · top **1193** | x 50 | **−15,5** |
| Figma prima | x 35,5 · top **1191** | x 49 | **−13,5** |
| Figma dopo | x 33,5 · top **1193** | x 49 | **−15,5** ✓ |

Nel kit il `+` è un `::after` — `font-size: 30`, `line-height: 12`, `top: 6`, `left: 0` dentro
un `padding-left: 24` (`core.css:10691` con l'override del footer: `left` invece di `right`,
nero invece di blu). In Figma è un'istanza remota `dettaglio/019a-plus-m` 24×24 in
`layoutPositioning: ABSOLUTE`, che era a `(0,0)`: portata a **`(−2, +2)`** sulle **due sole
varianti** del set `Footer` che hanno l'accordion (`area=pubblica`, `breakpoint=xs` e `sm`),
5 marker ciascuna. Il toggle non ritaglia, quindi la `x` negativa è sicura.

Cancello: **196 altezze identiche alla cifra** — spostare un figlio assoluto non tocca
l'impaginazione, ed è il motivo per cui questo difetto era sopravvissuto a ogni giro.

> **Un rilevatore che cerca «una barra orizzontale di N pixel» trova anche il logo.** La
> prima verifica automatica su una seconda pagina diceva «allineato, dx identico su entrambi
> i lati»: aveva agganciato la riga dei social, non un accordion. Il controllo che ha
> discriminato è stato **guardare il ritaglio**, che mostrava due righe diverse. *Un
> rilevatore geometrico senza un'ancora semantica misura l'oggetto sbagliato senza fallire.*

> **In coordinate assolute i due difetti si sommavano e si mascheravano**: il blocco del footer
> in Figma sta 1px a sinistra (sub-pixel del contenitore), quindi il `+` sembrava sbagliato di
> 1 invece che di 2. È la stessa lezione della sagoma di `mode-reverse`: *verificare in
> coordinate relative separa due difetti invece di sommarli.*

## Lo stato aperto dell'accordion del footer, disegnato (16/08)

Richiesta dell'utente. In Figma il `panel-collapse` **non esisteva**: il footer aveva solo lo
stato chiuso, costruito a mano dentro la main del `Footer` (un FRAME `accordion-toggle` con
`label` e `marker`, senza corpo). Ora c'è il set
**`.building-blocks/footer/accordion-item`** (`14246:119148`) con `state = closed | open` e
una property di testo `label`.

Misure dal DOM su `cerca`, aprendo l'accordion con un click nella sonda — **identiche a xs e
sm**, nessuna regola responsive:

| | kit | Figma |
|---|---|---|
| pannello chiuso | 42 (il primo) / 45 dal secondo | **42 / 45** ✓ |
| pannello aperto | **174** = 42 + 132 | **174** ✓ |
| `.panel-body` | 132, `padding: 8px 0 16px` | **132** ✓ |
| lista | 108 = 3 voci | **108** ✓ |
| voce | **36** | **36** ✓ |
| marker | `+` 30px chiuso, **`-` 40px** aperto | `019a-plus-m` / `020a-minus-m` |

> **La voce è 36 e non 34, e la causa è la stessa già vista sul `.label-like`.** Il kit dà
> `padding: 6px 0` (`core.css:12581`) attorno a un `<a>` di **14/22** (`:12585`): 6+22+6 = 34.
> Ma l'`<a>` è **inline**, e la riga la detta lo **strut del `li`**, che eredita 16/24. In
> Figma il padding è 7/7 — i 2 in più divisi come li divide l'half-leading — con la ragione
> scritta nel nome del nodo.

Il corpo dello stato aperto è uno **SLOT** (`Voci`): il contenuto delle cinque colonne del
footer è **editoriale** — link diversi e in numero diverso per colonna — quindi lo autora chi
usa il componente. Le tre voci di `cerca` restano come contenuto di default, ed è su quelle
che il pannello è verificato (3 × 36 = 108). Provato su un'istanza: aggiungendo una quarta
voce cresce di **esattamente 36**.

> **Lo slot va messo appena il contenuto è per consumatore, non quando il consumatore
> arriva.** Alla prima passata avevo cablato le tre voci come nodi fissi: geometricamente
> identico, e sbagliato — con cinque colonne che hanno liste diverse, un componente a
> contenuto fisso si usa una volta e poi si stacca. ⚠ Uno SLOT nasce con un **fill bianco** e
> senza auto-layout: vanno tolti e messo il layout della `ul` che sostituisce.

Il set è nato **clonando il pannello esistente** dalla main, non ricostruendolo: è il modo
più economico di garantire che il chiuso resti identico. Poi i **10 pannelli** delle due
varianti del `Footer` che hanno l'accordion (`area=pubblica`, xs e sm) sono diventati istanze,
con l'etichetta passata come property e il padding per posizione (1/1 sul primo, 2/3 dal
secondo) come override.

Cancello: **196 altezze identiche alla cifra** (534.566,4715 prima e dopo), e il footer reso
combacia con quello di prima.

> **Un componente nuovo può finire fuori dal contenitore che ritaglia, e lo screenshot lo dice
> con un numero strano.** Il set risultava largo **40** invece di 1560, e
> `absoluteRenderBounds` era `null`: non era un difetto del componente, era che il contenitore
> del footer ritaglia a 2648 e il set cominciava a 2608. I 40 erano *esattamente* la parte
> dentro. Allargata la sezione e rimessi i margini a 80 su tutti e quattro i lati.
