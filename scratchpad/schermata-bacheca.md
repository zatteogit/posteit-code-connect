# Schermata `bacheca` — apertura (16/08)

Prima aperta della fascia col form dopo `cerca-mappa-risultati`. **Σ 1014,08 → 743,28**,
delta **−303,41 / −373 / −168,84 / −168,84 → −296,77 / −286,50 / −80 / −80**.
Cancello: **192 bande su 196 ferme**, tutte le 19 schermate chiuse immobili.

## Tre blocchi, e l'aritmetica chiude a tutte e quattro le bande

Il kit ha **tre** `main > .content`, e Figma pure — la struttura è giusta. Il delta si
scompone così (misura d'apertura):

| blocco | kit xs · sm · md · lg | Figma (prima) | Δ |
|---|---|---|---|
| 1 `abstract/myposte-bacheca` (`display-pop`) | 123 · 155 · 189 · 201 | 115 · 155 · 165 · 177 | −8 · 0 · −24 · −24 |
| 2 `content-filter` (`mb-2 mb-sm-4`, margine incluso) | 200,27 · 145 · 161 · 161 | 194,5 · 142,5 · 144 · 144 | −5,77 · −2,5 · −17 · −17 |
| 3 `content-main` (`pt-3`) | **523,64 · 636,48 · 393,84 · 393,84** | 234 · 266 · 266 · 266 | **−289,64 · −370,48 · −127,84 · −127,84** |

Somma: −303,41 · −372,98 · −168,84 · −168,84, cioè il delta di pagina. Il terzo blocco è il
**90 %** del problema, e dentro si scompone ancora — con lo stesso metodo, e chiude di nuovo:

| pezzo del blocco 3 | kit xs · sm · md · lg | Figma (prima) | Δ xs · lg |
|---|---|---|---|
| `pt-3` (padding superiore del blocco) | 16 | **0** | −16 · −16 |
| barra strumenti (`row` selezione + ordinamento) | 49,64 · 49,64 · 52 · 52 | 28 | −21,64 · −24 |
| tile 1 (`.panel.panel-tile`) | 208 · 225 · 102 · 102 | 67 · ? · ? · 83 | −141 · −19 |
| tile 2 | 209 · 225 · 103 · 103 | 67 · ? · ? · 83 | −142 · −20 |
| paginazione (`.pagination-wrap.mt-5.hide-xs`) | **1** · 80,84 · 80,84 · 80,84 | 32 | **+31** · −48,84 |

## Chiuso: i tre pezzi di pagina

**`pt-3` = 16.** Legato a `utility/spacing/3`.

**Barra strumenti — 49,64 · 49,64 · 52 · 52, il kit al pixel.** Il numero non è misterioso, è
la somma di due cose misurate:

- `.form-inline .form-group` ha **`padding-bottom: 24`**;
- il contenuto è **25,64 a xs·sm** e **28 da md**. A xs e sm il kit nasconde
  (`hidden-xs hidden-sm`) sia la casella «Seleziona tutti» sia il bottone «Segna come letto»,
  quindi resta il solo «Elimina»: un bottone `inline-flex` alto 24 dentro una riga 16/24, che
  produce una line box di **25,64**. Da md compare la casella, alta **28**, ed è lei a dettare.

In Figma la colonna sinistra aveva la **sola casella**, visibile a tutte le bande — cioè
esattamente il contrario del kit. Ricostruita: casella + frame `azioni` coi due bottoni, con
`visible` legato alla banda. Due numeri con la causa scritta nel nome del nodo: il
`paddingBottom: 1,64` della colonna a xs·sm (la line box) e il `paddingTop: 2` del frame
`azioni` da md — nel kit i bottoni stanno a `y=444` contro il `y=442` della casella.

> **`counterAxisAlignItems: 'BASELINE'` esiste e qui dà il numero sbagliato.** Allineando a
> baseline la colonna usciva **32** invece di 28: le baseline di una casella da 28 e di un
> bottone da 24 non si dispongono come nel browser. Il modello che torna è quello *misurato* —
> allineamento `MIN` e uno scostamento di 2px, che è ciò che il DOM dice. *L'opzione va provata
> prima di dichiarare non riproducibile una metrica di riga, ma provarla non vuol dire adottarla.*

**Paginazione — 1 · 80,84 · 80,84 · 80,84, il kit al pixel.** A xs `.pagination-wrap` è
`hide-xs`, cioè `display: none`, e la colonna che la contiene rende **1**: è il
`min-height: 1px` che Bootstrap mette su ogni `.col-*` — lo stesso `−1` già pagato su
`cerca-risultati`. Da sm: `mt-5` **32** + `nav` **48,84**, e il 48,84 si scompone in
`ul.pagination` 34,84 + il suo `margin-bottom` 8 + 6 di line box. In Figma la voce di
paginazione è 32 contro i 34,84 del kit: **l'atomo non è stato toccato** — è condiviso, e 2,84
px non giustificano una modifica alla main senza prima misurarne gli altri consumatori. I tre
scarti stanno in un `paddingBottom: 16,84` col nome del nodo che li elenca.

## Cosa resta: una causa sola, e non è di pagina

Il residuo (**−296,77 / −286,50 / −80 / −80**) è **tutto** nel tile più due code piccole:

| | xs | sm | md | lg |
|---|---|---|---|---|
| tile 1 + tile 2 | −283 | −284 | −39 | −39 |
| blocco 1 | −8 | 0 | −24 | −24 |
| blocco 2 | −5,77 | −2,5 | −17 | −17 |

**Il tile non rifluisce.** Nel kit `.panel-tile > .panel-heading > .tile-row` contiene un
`.row.gx-3` di quattro celle che **si impilano sotto 992** e stanno in riga da md:

| cella | xs | sm | md | lg |
|---|---|---|---|---|
| `col-xs-12 col-md-1` — icona 48 + data (mobile) | 56 | 56 | 64 | 64 |
| `col-xs-12 col-sm-10 col-md-5` — oggetto | 68 | 68 | 68 | 68 |
| `col-xs-12 col-sm-8 col-md-3` — allegato (`box-rack`) | 66 | 66 | 66 | 66 |
| `col-xs-12 col-sm-4 col-md-3` — data (`hidden-xs hidden-sm`) | 0 | 0 | 60 | 60 |
| **riga** | **190** | **190** | **68** | **68** |

E il pannello si ricostruisce esattamente dalla riga:
`panel = 1 (bordo) + padding-y del .panel-heading (8 a xs, 16 da sm) ×2 + riga + 1 (il
border-bottom trasparente del .panel-heading) + 1 (bordo inferiore del pannello)`.
→ 209 · 225 · 103 · 103 per il secondo tile, e **uno in meno** per il primo, che porta le
classi `-bottom-not`.

In Figma `.building-blocks/tile/content` è `HORIZONTAL` `NO_WRAP` e misura **48 a ogni banda**:
i campi non si impilano mai.

> **Non è un difetto di pagina: è un asse responsive che manca a una famiglia.** `Tile/Default`
> (`10718:165`) e `.building-blocks/tile/content` (`10717:154`) hanno gli assi
> `layout = fluid|fixed|selectable` e `expanded`, e **nessun asse di breakpoint**. La famiglia ha
> **64 istanze vive su 5 slug** (`bacheca`, `conti`, `carte`, `cerca-risultati-luoghi`,
> `myposte-index`): il giro va aperto misurando *quei* consumatori, non solo questa pagina —
> è la regola «prima di dimensionare un lavoro sul numero di consumatori, chiedi di chi sono».

⚠ **Un difetto del kit trovato di passaggio, da non correggere lato Figma.** Il primo tile porta
`border-xs-bottom-not **bordeer**-sm-bottom-not border-md-bottom-not border-lg-bottom-not`: la
seconda classe è **scritta male**. Si vede nel reso — a xs, md e lg il primo tile è 1px più
basso del secondo (208/209, 102/103), a **sm sono identici** (225/225), perché lì la classe non
esiste. È materiale da segnalazione al kit, non da modellare.

## Fatti del kit da non ri-derivare

- I tre blocchi hanno padding `24/16` (xs) · `40/32` (sm) · `40/40` (md·lg) il primo,
  nessuno il secondo (porta `mb-2 mb-sm-4` come **margine**, 8 · 24 · 24 · 24), `16/40` il terzo.
- `.form-inline .form-group` ha `padding-bottom: 24`; il `.form-check` è `hidden-xs hidden-sm`
  e alto 28; i bottoni `.btn-xs.btn-default.btn-link.mb-0.pb-0` sono alti 24 e la loro line box
  25,64.
- `.pagination-wrap` è `mt-5` (32) e `hide-xs`; `ul.pagination` 34,84 con `margin-bottom: 8`;
  le voci `.pagination a` hanno padding 6/6.

## Il censimento dei consumatori cambia la diagnosi (16/08)

La voce che avevo lasciato in consegna diceva «a `Tile/Default` manca un asse di breakpoint,
e la famiglia ha 64 istanze vive su 5 slug: il giro va aperto misurando quei consumatori».
Misurati — kit renderizzato, 5 pagine × 4 larghezze, altezza di `.tile-row`:

| pagina | xs | sm | md | lg | partizione |
|---|---|---|---|---|---|
| `cerca-risultati-luoghi` | 180 | 112 | 59 | 59 | `xs \| sm \| md-lg` |
| **`bacheca`** | **190** | **190** | **68** | **68** | **`xs-sm \| md-lg`** |
| `conti` | 231 | 138 | 69 | 69 | `xs \| sm \| md-lg` |
| `carte` | 231 | 138 | 69 | 69 | `xs \| sm \| md-lg` |
| `posteid` | 0 | 0 | 0 | 0 | non renderizzato |

> **Tre partizioni diverse su quattro consumatori vivi non sono un asse del componente: sono
> quattro contenuti diversi.** `bacheca` rifluisce a **992**, le altre tre a **768** — e il
> discriminante non è il tile, sono le classi Bootstrap delle celle *dentro* di esso. La
> conclusione che avevo scritto («manca un asse di breakpoint a `Tile/Default`») era la
> risposta giusta alla domanda sbagliata: un asse sulla famiglia costringerebbe quattro
> consumatori con soglie diverse a condividerne una.

**Dove sta davvero il riflusso.** Le quattro celle sono una `.row.gx-3` **annidata** dentro
`.tile-col.flex-grow-2`, e le loro larghezze sono pura aritmetica Bootstrap sulla larghezza di
quella colonna — non del container di pagina. Misurate:

| banda | area campi | `col-xs-12 col-md-1` | `col-xs-12 col-sm-10 col-md-5` | `col-xs-12 col-sm-8 col-md-3` | `col-xs-12 col-sm-4 col-md-3` |
|---|---|---|---|---|---|
| xs 414 | 312,81 | 312,81 × **56** | 312,81 × **68** | 312,81 × **66** | nascosta |
| sm 768 | 602,81 | 602,81 × 56 | **502,34** × 68 | **401,88** × 66 | nascosta |
| md 1024 | 822,80 | **68,56** × **64** | **342,83** × 68 | **205,70** × 66 | **205,70** × **60** |
| lg 1334 | 1022,80 | **85,23** × 64 | **426,17** × 68 | **255,70** × 66 | **255,70** × 60 |

A sm le celle valgono 12/12, 10/12 e 8/12 di 602,81: la seconda e la terza **non stanno sulla
stessa linea** (10 + 8 > 12), quindi si impilano tutte e tre → 56 + 68 + 66 = **190**. Da md
sono 1 + 5 + 3 + 3 = 12 → una linea sola, e la riga vale `max(64, 68, 66, 60)` = **68**. È lo
stesso numero misurato, ottenuto senza guardare l'altezza.

Composizione delle celle, misurata: la cella ha `padding: 0 8` (il gutter di `gx-3`), il
`.tile-wrap` dentro ha `padding: 8 0`. Da lì: cella 1 = 8 + form-group 52 + 8 = **68**;
cella 2 = 8 + (box-rack 46 + `mt-1` 4) + 8 = **66**; cella 0 = icona 48 con `pt-0 pt-md-2`,
cioè 48 + 8 = 56 a xs·sm e 8 + 48 + 8 = **64** da md.

## La prova che rende meccanico il prossimo giro

Lo slot `Fields` di `.building-blocks/tile/content` è **autorato in pagina**, e la domanda che
decideva il piano era se ci si potesse scrivere. Provato in chiamata controllata su `bacheca lg`:
creato un frame dentro lo slot, spostatoci dentro un figlio esistente, poi ripristinato lo stato
di partenza — **riuscito, e le quattro altezze della pagina sono rimaste identiche**
(867,14 · 890,98 · 904,84 · 916,84).

> **Quindi il riflusso si costruisce in PAGINA, non nel componente**: un frame
> `HORIZONTAL + WRAP` dentro lo slot, con le quattro celle a larghezza **fissa per banda** —
> e fissa, non `FILL`, perché le celle hanno larghezze **diverse** fra loro: è il caso in cui
> `FILL` è sbagliato per costruzione, e nessun `minWidth` unico può esprimerlo (a xs servirebbe
> `m > 153`, a md `m ≤ 190`, ma a sm servirebbe `m > 287` — l'intervallo è vuoto).

⚠ Due avvertenze per chi costruisce. **Su `bacheca` i `.panel-tile` renderizzati sono quattro,
non due**: il terzo e il quarto stanno nell'offcanvas (`right-side-offcanvas-bacheca.html`) e a
md/lg misurano 224/225 perché il pannello è stretto — una sonda non scopata a `main` li conta e
falsa la partizione. E `posteid` porta la classe nel markup ma **rende 0**: non è un consumatore
vivo, e vale la regola della forza dell'ancora.

## Il riflusso del tile, costruito in pagina (16/08) — Σ 743,28 → 122,28

Delta **−296,77 / −286,50 / −80 / −80 → −21,77 / −2,50 / −49 / −49**. Cancello: **192 bande su
196 ferme**, le 4 mosse sono le sue e valgono +275 / +284 / +31 / +31.

Costruita dentro lo slot `Fields` di ognuno degli otto tile (2 tile × 4 bande) una
`row gx-3` — `HORIZONTAL` + `WRAP`, `itemSpacing` e `counterAxisSpacing` a **0**, perché il
gutter di `gx-3` lo portano le celle col loro `padding: 0 8` — con le quattro celle:

| cella | contenuto | xs · sm | md · lg |
|---|---|---|---|
| `col-xs-12 col-md-1` | `tile-wrap` icona 48 (`pt-0 pt-md-2`) + `tile-wrap` data | **56** | **64** |
| `col-xs-12 col-sm-10 col-md-5` | `tile-wrap` 8/8 + campo (label 16/24 bold + gap 4 + value) | **68** | **68** |
| `col-xs-12 col-sm-8 col-md-3` | `tile-wrap` 12/8 + `box-message/rack/file` (padding 8/32/8/16) | **66** | **66** |
| `col-xs-12 col-sm-4 col-md-3` | `tile-wrap` 12/8 + campo con `pt-3` | nascosta | **60** |

Le larghezze non sono numeri copiati ma **frazioni della larghezza dello slot**: 12/12 · 12/12 ·
12/12 a xs, 12/12 · 10/12 · 8/12 a sm, 1/12 · 5/12 · 3/12 · 3/12 da md. È il modello vero —
Bootstrap è proporzionale — e si autocorregge se un giorno le colonne addon cambiano larghezza.
Il riflusso viene da sé: a sm 10/12 + 8/12 > 1, quindi la terza cella va a capo e la riga fa
56 + 68 + 66 = **190**; da md 1+5+3+3 = 12 e la riga fa `max(64, 68, 66, 60)` = **68**.

Tile risultanti: **208/209 · 225/225 · 102/103 · 102/103** — il kit al pixel a tutte e quattro
le bande. Il primo tile è 1px più basso perché gli è stato tolto il `strokeBottomWeight`, che è
ciò che fanno le classi `-bottom-not` — **tranne a sm**, dove la classe del kit è scritta male
(`bordeer-sm-bottom-not`) e infatti lì i due tile sono identici.

> **Il `margin-top: 4` di un `<p>` resta dentro o esce a seconda di chi lo precede.** Nella
> cella 1 il `p` è preceduto da uno `span` inline, quindi i 4px stanno *fra* i due e il
> `form-group` fa 24+4+24 = **52**; nella cella 3 il `p` è figlio unico, il margine esce dal
> `form-group` e si ferma sul `.tile-wrap`, che ha padding — quindi la cella fa 8+**4**+40+8 =
> **60** e non 56. Due celle con lo stesso wrapper e due aritmetiche diverse, e la differenza
> è il vicino.

> **Una scatola che dichiara 24+4+24 e misura 46 è stantia, non sbagliata.** Dopo aver scritto
> dentro l'istanza del campo, `height` restava il valore vecchio: il round-trip
> `FIXED → HUG` sull'asse verticale (più `counterAxisSizingMode` sul wrap) la sblocca, e
> `absoluteBoundingBox` è l'unico giudice.

> **Un componente scelto per il nome può essere l'oggetto sbagliato.** Per l'allegato avevo
> preso `family=rack-cyan` — che è **`Box summary/Default`**, alto 160 — invece di
> `box-message/rack/file`, la cui descrizione dice esattamente «`.box-rack.bg-cyan` che AVVOLGE
> una `.list-file.list-black`». La descrizione con l'ancora ha fatto il lavoro che il nome non
> faceva.

Corretto anche il **padding inferiore del blocco 2**: era 16/24/32/32 mentre il kit dà
`mb-2 mb-sm-4`, cioè **8/24/24/24** — legato a `utility/spacing/2-sm-4`.

## Chiusa (16/08) — Σ 1014,08 → **0**

Delta **+0,004 / −0,004 / −0,004 / −0,004**: le quattro altezze sono
**1163,91 · 1177,48 · 984,84 · 996,84** contro le 1163,9063 · 1177,4844 · 984,8438 · 996,8438
del kit, cioè residui sotto il centesimo di float. Cancello: **192 bande su 196 ferme**.
Blocchi 8×8: **11,48 / 8,76 / 8,09 / 6,49 %**.

### Blocco 1 — i margini dell'`h1` escono dalla catena

Il blocco 1 va a **123 · 155 · 189 · 201**, il kit al pixel, e la ragione è tutta in due
margini che **non stanno dove sembra**:

> **`.abstract-heading > .abstract > .abstract-wrap` non ha né padding né bordo, quindi i
> margini dell'`h1` la attraversano tutta.** Il `margin-top` (0 · 0 · 24 · 24) cade **fra le
> due `.row`** — in Figma è quindi il **gap** fra breadcrumb e titolo, non un padding — e il
> `margin-bottom` (8, costante) cade sotto il titolo. Da sm si fermano sulla `.col-sm-12`,
> che galleggia ed è un BFC; **a xs la colonna non galleggia e escono fino alla `.row`**, ed è
> per questo che lì la riga misura 8 più della sua colonna. Un solo meccanismo spiega
> entrambi gli scarti che avevo lasciato «da nominare».

Portatori: `component/hero/heading/margin-top` (esisteva già) e
`component/abstract/heading/margin-bottom` (creato, con la catena scritta in descrizione).

### Blocco 2 — quattro colonne, di cui una alta 1

| colonna | kit xs · sm · md · lg | portatore in Figma |
|---|---|---|
| `col-sm-6` searchbar | 64 · 84 · 84 · 84 | `paddingBottom` ← `utility/spacing/1-sm-4` (`pb-1 pb-sm-4`) |
| `col-sm-6` chip | 51,27 · 59,27 · 59,27 · 59,27 | `ul` con padding 8/8 **+ 6,02 di line box**; il `margin-top` 8 è il `paddingTop` della colonna da sm, e **il gap della riga a xs** |
| `col-sm-12` `.collapse` | **1** | un frame da 1px — il `min-height` della `.col-*` |
| `col-sm-12` bottone | 68 · 36 · 52 · 52 | `mt-3 mb-3` (16) solo a xs + `Size=xs` sotto md |

> **La pista delle chip è uno scroller, non un wrap.** `.scroll-content-x` **scorre e
> ritaglia**: in Figma andava a capo su due righe a xs, il che la rendeva 66,5 invece di
> 51,27. `NO_WRAP` + `clipsContent`.

> **Un residuo che si vede a una banda sola non è piccolo: è nascosto.** I 6,02 della line box
> degli `<li>` inline esistono a tutte e quattro le bande, ma da sm la colonna chip non è la
> più alta (comanda la searchbar a 84) e non si vedono. A xs le colonne si impilano e saltano
> fuori interi. *Chi avesse chiuso solo sm·md·lg avrebbe dichiarato il blocco a posto.*

### Il cancello visivo, e le tre cose che ha trovato a delta zero

1. **Due icone sbagliate**: la searchbar aveva la lente dove il kit ha `042a-panorama-m`, e il
   bottone «Applica e cerca» aveva il più dove il kit ha `025a-search-m`. Prese dalla library
   esterna con `importComponentByKeyAsync` e la guardia `remote === true`.
2. **L'icona d'azione del tile** era il più invece di `001b-arrow-forward-m`.
3. **Contenuto segnaposto** (placeholder «placeholder-text», «Nominativo / Alessandro Rossi»,
   casella spuntata) e l'allineamento degli addon, che nel kit è
   `align-content-start align-content-md-center` — in alto sotto 992, centrato da md.

> **`Icon Type` vuole l'id del NODO, non la key del componente.** `setProperties` con la key
> risponde *«Property value is incompatible with component property type»*. E i
> `preferredValues` della property **non sono l'icona giusta**: ci ho preso dentro la key del
> **più** credendola la freccia, e per tre giri lo swap «non è andato a segno» mentre invece
> andava a segno sull'icona sbagliata. *Quando una scrittura sembra non attecchire, controlla
> prima cosa stai scrivendo.*

> **I due portatori dell'icona vanno scritti tutti e due, e quale vince dipende da chi c'è.**
> Sul bottone della searchbar vinceva lo **swap sul nodo**; sul bottone d'azione del tile
> vinceva la **property**. È la stessa lezione della X dell'header, vista dai due lati.

### La freccia d'azione, chiusa (19/08) — e la prima diagnosi era sbagliata

Chiuso il residuo qui sopra, che era anche scritto male. Avevo attribuito la freccia centrata a
`counterAxisAlignItems: CENTER` sulla variante `layout=selectable` di
`.building-blocks/tile/content`, contro il `MIN` dei fratelli, e l'avevo portata a MIN: la
freccia non si è mossa di un pixel, perché **quella proprietà non la governa**. Lo slot
`Actions` è `layoutPositioning: ABSOLUTE` in tutte e tre le varianti, e un figlio assoluto
ignora l'allineamento del genitore. Il carrier vero è il suo **`constraints.vertical`**, che su
`selectable` valeva `CENTER` dove i due fratelli hanno `MIN`.

> **L'incoerenza fra fratelli aveva ragione sull'oggetto e io ho sbagliato la proprietà.** Il
> rilevatore ha indicato il nodo giusto — è la quarta volta in questo file che trova un difetto
> senza bisogno del kit — ma la prima proprietà divergente che si legge non è per forza quella
> che rende. La prova che discrimina costa una riga: **cambiarla e guardare se qualcosa si
> muove.** Non si è mossa, e quello era il dato.

**Misura del kit** (`bacheca`, DOM, quattro larghezze). Il `.tile-col-addon` porta
`align-content-start align-content-md-center`: la freccia sta **in cima a xs e sm** e
**centrata da 992**. L'svg 24×24 sta a **9,64** dal bordo della `.tile-row` a xs·sm e a
**22,81** a md·lg, cioè `(68 − 41,64)/2 + 9,64`. Non è un valore, è una rampa per modo — e a xs
la colonna è per giunta fuori flusso (`position:absolute; top:0`, `core.css:6719`).

**Modellato** con `component/tile/row/actions-padding-top` = **6,64 · 6,64 · 19,81 · 19,81**
(lo slot è 30×30 e il glifo ci sta dentro a +3) sul `paddingTop` dello slot, vincolo verticale
riportato a `MIN` e `y = 0`. Verificato in chiamata pulita: scostamento del glifo a **delta 0
sulle 8 istanze**, e le 196 altezze identiche alla cifra (**545.120,5101** prima e dopo).

> **Il padding è l'unico carrier per-modo quando l'alignment è la cosa che cambia col
> breakpoint.** Né `constraints` né `layoutAlign` sono legabili a una variabile, e nessuno dei
> due si esprime per modo. È lo stesso ragionamento già fatto per le posizioni di `hero/intro`
> («Figma non lega `x` e `y` a una variabile»): si sposta la domanda su una proprietà che una
> variabile sa portare.

> **`STRETCH`, provato prima, ricalcola `y` e altezza in funzione del genitore.** Sul main
> (righe da 48/118) sembrava giusto; sulle istanze — righe da 190 e 68 — dava scostamenti di
> **52,23** e **−22**, cioè la freccia sopra il bordo della riga. Con `MIN` la `y` resta quella
> del main e il padding fa tutto il lavoro. *Un vincolo che «adatta» è la scelta sbagliata
> quando ciò che vuoi è che il valore NON si adatti.*

> E la trappola già nota, ripagata: **`constraints` non è sovrascrivibile su un'istanza**
> (*«cannot be overridden in an instance: vertical-constraint»*). Si corregge sul main o da
> nessuna parte — e siccome `use_figma` è transazionale, il tentativo di scriverlo
> sull'istanza non ha lasciato niente a metà.

### L'iniziale del bollino utente: `A` dove il kit dice `P` (19/08)

Trovata affiancando la testata a scala 1, e vale per **tutte** le pagine con header loggato. Il
kit scrive la lettera a mano in due include — `header-content-fedbar-logged.html:81` e
`navbar-content-default-logged.html:61`, `<span class="fw-semibold" aria-hidden="true">P</span>`
— perché l'utente di prova è «Pierferdinando». In Figma era `A`, autorata in **un punto solo**
(le due varianti di `.atom/user`, `11496:4953` e `6693:95495`); l'header e le 200 bande la
ereditano.

> **È contenuto, non un valore di sistema**, e per questo nessun censimento strutturale lo
> trova: l'istanza è sana, il main è vivo, lo stile di testo è quello giusto, e la scatola non
> cambia di un pixel perché `A` e `P` sono larghe uguale a Inter Semi Bold 16. Terza cosa in
> questa schermata che si vede **solo guardando**, dopo le icone e il testo segnaposto.

---

## Riapertura e richiusura (26/08) — Σ 252,48 → 0,48

La fotografia live del 25/08 aveva riaperto la schermata con un delta
`-0 / +84,16 / +84,16 / +84,16`: **xs esatta e le altre tre fuori dello stesso numero**,
cioè un difetto che non esiste a xs.

Scomposizione in blocchi, e la causa esce al primo passo:

| blocco | kit (sm · md · lg) | Figma (prima) |
|---|---|---|
| `#content-abstract` | 155 · 189 · 201 | **239 · 273 · 285** |
| `#content-filter` (+ `mb-sm-4`) | 145 · 161 · 161 | 145 · 161 · 161 ✔ |
| `#content-main` | 636,48 · 393,84 · 393,84 | +0,16 ✔ |

Dentro l'hero, un figlio in più: **`button/default/on-light` alto 52, con un gap di 32
dal contenitore** — 84 esatti. Il markup del kit non lascia margine: `#content-abstract`
di `bacheca` ha **solo** la riga del breadcrumb e quella del titolo, nient'altro. Il nodo
è nella main `abstract/myposte-bacheca` insieme a `list-inline-basic` e `Search Container`,
che l'istanza **spegneva già entrambi**: era rimasto acceso solo lui. Spento sulle tre
istanze (a xs la variante non ce l'ha), l'hero esce a **155 · 189 · 201**, il kit al pixel.

## Il cancello visivo: due difetti a delta zero

Diff a blocchi 8×8 **12,09 / 7,64 / 7,62 / 5,90 %** (lg partiva da 6,33), con le altezze
ferme.

- **La paginazione era centrata, il kit la allinea a sinistra.** `.pagination-wrap` è
  `text-align: start` e la `ul` sta a `x = 24 · 42 · 97`, cioè al bordo del contenuto.
  In Figma `primaryAxisAlignItems` era `CENTER` su sm, md e lg (a xs era già `MIN`).
- **Le icone della barra strumenti erano in testa, il kit le mette in coda.** Il markup è
  `<button …>Segna come letto <span class="icon ms-1">…</span></button>` — etichetta e poi
  icona, con 4px di `margin-left` — e il DOM lo conferma su tutte le bande dove i link si
  vedono. `link/default` ha l'asse `Icon Position`: le tre istanze erano su `leading`.

> **E cambiare l'asse ha scoperto un difetto della famiglia.** Messo `trailing`, i tre link
> hanno cominciato a rendere **la freccia** al posto di busta, cestino e finestra — mentre
> `componentProperties` continuava a dichiarare gli id giusti (`083a-mail-m`,
> `036a-delete-m`, `051a-forum-m`). Non era un reset: nelle due varianti **`trailing`** di
> `link/default` **nessun nodo referenziava `Icon Type`**, né `Focus Ring`. Le due `leading`
> avevano tutti e tre i riferimenti; le `trailing` zero. Cablati (6 referenze), i glifi
> escono corretti — verificato risolvendo la main di ogni istanza icona, non guardando il
> PNG.
>
> Censimento prima di scrivere: fra le istanze `trailing` vive, `assistenza-home`, `profilo`
> e `myposte-index` hanno tutte `Icon Type = 10528:15153`, che è **anche il default** — per
> loro il cablaggio è un no-op, ed è quello che il cancello conferma.

## Esito

**1163,89 · 1177,64 · 985 · 997** contro il kit 1163,91 · 1177,48 · 984,84 · 996,84:
**−0,02 / +0,16 / +0,16 / +0,16**. Dump 200/200 `ok:true`, somma 556.172,8827 →
**555.920,8827**, cioè **−252 esatti** = il Σ di questa schermata: nessun'altra pagina si è
mossa.
