# Schermata `documentale` — passi 1-3 (in corso)

Settima schermata del ciclo, dopo `login`, `banner`, `form-02`, `form-01`,
`approfondimento`, `form-esito-01`. Σ|Δ| = 147,6 all'apertura.

## Passo 1-2 — header, footer e primo blocco erano già esatti

Il kit ha **tre** blocchi `main > .content`. Header (96·108·108·108), footer
(541·443·597·597) e `content-abstract` (238·214·253·281) **combaciano al pixel** su tutte e
quattro le bande — l'abstract lo deve alla correzione del `container` fatta al turno di
`approfondimento`.

| blocco | kit xs/sm/md/lg | Figma (prima) | Δ |
|---|---|---|---|
| `content-abstract` | 238 · 214 · 253 · 281 | uguale | **0** |
| `content (ricerca)` | 92 · 100 · 116 · 116 | 76 · 84 · 92 · 92 | **−16 · −16 · −24 · −24** |
| gap fra blocco 2 e 3 | 16 · 24 · 32 · 32 | **assente** | **−16 · −24 · −32 · −32** |
| `content (fogli informativi)` | 887,63 · 710,03 · 718,03 · 678,03 | 919,6 · 727,6 · 703,6 · 679,6 | **+31,97 · +17,57 · −14,43 · +1,57** |

I tre difetti si sommano esattamente ai `−0,4 / −22,4 / −70,4 / −54,4` di pagina — e a xs
si **annullavano quasi del tutto** (−16 −16 +31,97 = −0,03), che è il caso peggiore: una
schermata a Σ0,4 su una banda con tre difetti da decine di pixel ciascuno.

## Passo 3 — due chiusi, e non c'era niente da progettare

**Il blocco ricerca non aveva il `margin-top` di `.row-space`.** Nel kit il blocco vale
`row-space margin-top + pillola 60 + margin-bottom della pillola`, cioè
`16+60+16 · 16+60+24 · 24+60+32 · 24+60+32`. Il `margin-bottom` era già modellato come
`paddingBottom` del blocco; mancava il `margin-top`. Legato a
**`component/main/row-space/margin-top`** (16·16·24·24) — lo stesso token, sullo stesso tipo
di nodo, usato su `banner`.

**Il gap fra i due blocchi è il `margin-bottom` del secondo `.content`** (16·24·32·32), cioè
**`component/main/section/margin-bottom`**, che esisteva già con quei valori esatti. In
Figma è il `paddingTop` del blocco **successivo**: un nodo, un token, un ruolo — sommarlo al
`paddingBottom` del blocco precedente avrebbe messo due ruoli su un solo campo.

Esito: blocchi 1 e 2 a **delta 0 su quattro bande**.

## Aperto — il blocco 3, scomposto in tre pezzi

`content (fogli informativi)` = **tabs + titolo + pannelli**, e i tre sbagliano
indipendentemente:

| pezzo | kit xs/sm/md/lg | Figma | Δ |
|---|---|---|---|
| `row` dei tab | 89,84 · 97,84 · 97,84 · 97,84 | **87** a tutte le bande | −2,84 · −10,84 · −10,84 · −10,84 |
| `row` del titolo | 44 | **40** | −4 |
| `.panel-group` (accordion) | 713,78 · 528,19 · 536,19 · 496,19 | 752,6 · 560,6 · 536,6 · 512,6 | +38,82 · +32,41 · +0,41 · +16,41 |

Somma per banda: `+31,98 · +17,57 · −14,43 · +1,57` — cioè esattamente il residuo del
blocco. I due piccoli (tab e titolo) sono costanti e quindi facili; il terzo è l'accordion e
va misurato voce per voce.

> **La riga dei tab in Figma è 87 a tutte e quattro le bande, il kit la dà 89,84 a xs e
> 97,84 da sm.** Non è una variante che manca: è una famiglia che non risponde al
> breakpoint. Da verificare con `scatti.mjs` prima di correggere l'istanza.

## Passo 3, secondo giro — l'accordion, e cinque numeri che erano uno solo

Σ|Δ| **147,6 → 39,6**. Il blocco 3 è ora esatto in ogni sua parte tranne il contenuto
della pillola dentro la voce aperta.

| pezzo | kit | Figma (ora) |
|---|---|---|
| `row` dei tab | 89,84 · 97,84 · 97,84 · 97,84 | 91 · 99 · 99 · 99 → **+1,16, nominato** |
| `row` del titolo | 44 | **44** |
| padding del `panel-group` | 16 sopra, 20 sotto | **16 / 20** |
| voce **chiusa** dell'accordion | 45 | **45** |
| voce **aperta** | 586,78 · 401,19 · 409,19 · 369,19 | 583,6 · 399,6 · 383,6 · 359,6 |

Il residuo `−3,18 · −1,59 · −25,59 · −9,59` è **tutto** della pillola dentro la voce aperta
(501,6 · 309,6 · 285,6 · 261,6 contro 504,78 · 311,19 · 311,19 · 271,19): è l'elenco dei
documenti, contenuto di pagina.

### La voce chiusa era 73, e le ragioni erano quattro

Nessuna delle quattro era «un valore sbagliato»: erano quattro modelli diversi da quello
del kit, e si sommavano.

1. **La `Label` era `FIXED 128` in tutte e cinque le varianti del main.** Dentro un toggle
   largo 940 il testo andava a capo: 48 invece di 24, e la voce usciva 73. È la **catena
   FILL** di `scratchpad/catena-fill.md` in forma pura — il consumatore stira, il contenuto
   resta fermo. Portata a `FILL`: 24 istanze su due pagine (`documentale` e
   `scheda-default`), 12 delle quali andavano a capo, e sono le dodici di qui.
2. **L'interlinea era 24 dove il kit dà 20.** `.panel-group-accordion .panel-heading
   .accordion-toggle { line-height: 1.25rem }` (`core.css:10682-10685`). Nuovo stile
   **`component/accordion/toggle`**, copia di `body/medium/bold` con la sola interlinea
   diversa, legami tipografici della base conservati.
3. **Il chevron faceva altezza.** Nel kit è un `::after` **assoluto** dentro un `a` con
   `position: relative`, quindi non partecipa: l'altezza la fa il testo. In Figma era un
   figlio in flusso alto 24, e con l'etichetta a 20 era *lui* a dettare 24. Portato a
   `layoutPositioning: 'ABSOLUTE'`, ancorato `MAX`/`CENTER`.
4. **Il `.panel` chiuso ha padding e bordi che quello aperto non ha**: `1,008` sopra e `2`
   sotto, più il bordo `1+1` che entrambi hanno. In Figma l'item aveva il solo bordo
   inferiore. Aggiunto il superiore su tutte le varianti e il padding `1/2` sulle chiuse.

Ricomposto: `1 + 1 + (10+20+10) + 2 + 1 = 45`, il kit al pixel. E la voce **aperta**, che
del padding non ha nulla, `1 + 40 + corpo + 1`.

> **Quattro difetti che si sommano a +28 non si trovano guardando il numero: si trovano
> ricostruendo la scala.** Ognuno dei quattro, da solo, sarebbe stato scambiato per una
> tolleranza; insieme facevano una voce alta il 62 % in più. La scala del kit — bordo,
> padding, interlinea, e cosa *non* fa altezza — va scritta per intero prima di toccare
> qualunque valore.

> **Il `padding-bottom` del corpo porta due cose che in CSS stanno su nodi diversi**: i 16
> del `.panel-body` e il `margin-bottom` della pillola (16 · 24 · 32 · 32). In auto-layout
> il portatore è uno solo, quindi è una variabile per modo che vale la **somma**:
> `component/accordion/body/padding-bottom` = 32 · 40 · 48 · 48, con la composizione
> scritta in descrizione.

> **La Σ è peggiorata due volte prima di migliorare, e ogni volta era una compensazione che
> se ne andava.** Con le voci chiuse a +28 l'una, il difetto della voce aperta (−51 a md)
> era invisibile: 65,2 → 83,6 → 131,6 → **39,6**. Il numero di pagina non sa distinguere
> «ho rotto qualcosa» da «ho tolto il tappo»; solo la scala pezzo per pezzo lo sa.

Effetto collaterale misurato su `scheda-default`, l'altra consumatrice dell'accordion:
Σ 14.042,8 → **13.982,8** (era più corta, l'accordion è cresciuto).

## Passo 3, terzo giro — resta un nodo solo, e il suo numero è scritto

Σ|Δ| **67,2**, e il residuo è **tutto** di un nodo: la lista dei file dentro la voce
aperta. Ogni altro pezzo della pagina è ora esatto al pixel su tutte e quattro le bande.

| pezzo | kit | Figma |
|---|---|---|
| `box-editable-area mb-4` | 72 · 48 · 48 · 48 | **72 · 48 · 48 · 48** |
| `ul.list-file` (col margine a xs) | 400,78 · 231,19 · 231,19 · 191,19 | 437,6 · 245,6 · 221,6 · 197,6 |
| il link in fondo | 32 | **32** (24 + gli 8 di `margin-bottom` del `.btn-link`) |

Due correzioni di questo giro:

- il **testo** del `box-editable-area` era `HUG` a **414** dentro un contenitore da 390:
  sbordava e non andava mai a capo. A `FILL` va su due righe a xs, come il kit. E il
  `mb-4` vale **24**, non 16.
- il link in fondo è un `button.btn.btn-xs.btn-default.btn-link` (quindi `link/default`,
  alto 24) con `margin-bottom: 8`: gli 8 sono ora il `paddingBottom` del contenitore.

### Quello che resta, con le misure già prese

`ul.list-file` è una **riga Bootstrap con quattro `li.col-sm-6`**, non due righe
annidate: una colonna a xs, due da sm. Ogni voce ha `margin-bottom: 17,6`, e l'ultima no.

| banda | voci del kit | ul |
|---|---|---|
| xs | 78 · 98 · 78 · 78, impilate | 384,78 (+16 di `mb-3` = 400,78) |
| sm · md | 98 × 4, due per riga | 231,19 |
| lg | 78 × 4, due per riga | 191,19 |

In Figma sono **due frame `row`** con dentro due voci ciascuno, con gap 17,6 e un
`paddingBottom: 8` che nel kit non c'è. La forma giusta è quella della ricetta Bootstrap:
`HORIZONTAL` + `WRAP` + `minWidth`, quattro figli, gap 17,6.

> **Ogni correzione di questo giro ha fatto salire la Σ, e ogni volta era la stessa cosa.**
> 39,6 → 54 → 67,2: il `box-editable-area` era corto di 32 a xs e il link di 8 ovunque, e
> quei due errori *sottraevano* dove la lista *aggiunge*. Il valore del lavoro non è nella
> Σ ma nel fatto che i pezzi esatti sono passati da tre a cinque su sei, e il residuo ha
> ora **un solo indirizzo**.

---

## Chiusa: Σ|Δ| = 0,8 alle quattro bande

| | xs | sm | md | lg |
|---|---|---|---|---|
| pagina Figma / kit | 1870,8 / 1871 | 1599,2 / 1599 | 1824,2 / 1824 | 1812,2 / 1812 |
| Δ | **−0,2** | **+0,2** | **+0,2** | **+0,2** |
| blocchi 8×8 diversi | 14,75 % | 10,67 % | 9,14 % | 7,58 % |

Da **Σ147,6 a Σ0,8**. Passo 5 letto alle quattro bande: ogni regione superstite è
antialiasing di testo (stesse righe, stessi pixel, peso di rasterizzazione diverso) o il
filetto dei tab, spostato di 1px per la causa già nominata.

### La lista dei file: la ricetta Bootstrap, e l'equalizzazione che è un `min-height`

In Figma erano **due frame `row` da due voci**, con le voci larghe 187 anche a xs — dove il
kit le impila a piena larghezza. Rifatta con la ricetta del progetto:

- ogni voce ha ora la sua **cella** `li list-file-pdf col-sm-6` (frame `FILL` × `HUG`) col
  `minWidth` legato a **`tech/grid/width/content/col-6`** — 360 · 348 · 458 · 558. È il
  numero esatto che serve: a xs `2×360+24 = 744 > 390`, quindi impilano; a sm
  `2×348+24 = 720`, che è **precisamente** la larghezza della lista, quindi vanno a due.
  La variabile di wrap non è stata scelta: era già quella giusta;
- `component/list-file/padding-bottom` (**16 · 17,6 · 17,6 · 17,6**) porta due cose che nel
  CSS stanno su nodi diversi: a xs il `mb-3` del wrapper, da sm il `margin-bottom: 17,6`
  che la terzultima voce lascia sotto la seconda riga;
- **`component/list-file/item-min-height`** (0 · 98 · 98 · 78): l'equalizzazione del kit è
  JavaScript e scrive `min-height`, non `height` — quindi in Figma è *letteralmente* un
  `minHeight` sulla cella. A xs vale **0**, perché a xs l'equalizzazione è spenta.

> **Un `minHeight` su un figlio `FILL` è inerte.** Un figlio che riempie non contribuisce
> all'altezza di un genitore che hugga, quindi il suo minimo non alza niente: la cella
> restava 78 e la riga con lei. La sequenza che funziona è **cella `HUG` col minimo
> legato** (così il minimo *è* l'altezza) e **box interno `FILL`** (così il colore riempie
> la cella, come fa il `.box-rack` del kit). Con le celle a `FILL` la lista dava 211,2;
> con le celle a `HUG` dà **231,2**, il kit al centesimo.

> **A xs il kit non equalizza, e questo non è un dettaglio: è la ragione per cui il modello
> regge.** Le quattro voci a xs valgono 78 · 98 · 78 · 78 — altezze diverse — e con un
> `min-height` per modo che a xs vale 0 esce esattamente così. Se l'equalizzazione fosse
> attiva a tutte le bande, il gruppo attraverserebbe due righe visive e Figma, che pareggia
> per riga, non saprebbe esprimerlo.

E un difetto di tipografia trovato per strada, sul componente: il titolo del file era
**16/24** dove `.list-file` porta `fs-sm`, cioè **14/20** (`core.css:11076`). Applicato lo
stile `body/small/regular` sul main `box-message/rack/file` (**39 istanze**): la voce passa
da 86 a 78, e su quattro voci sono 32px.

---

# Richiusa il 26/08 — Σ 68,33 → **0,68**

**1870,8 · 1599,2 · 1824,2 · 1812,2** contro il kit 1870,625 · 1599,0313 · 1824,0313 ·
1812,0313: **+0,17 identico alle quattro bande**, cioè una causa sola e misurata. Diff a
blocchi 8×8 **12,74 / 8,49 / 7,32 / 6,38 % → 12,35 / 8,49 / 7,32 / 6,38 %**, checksum delle
200 altezze **+68 esatti** e nessun'altra pagina mossa.

## Passo 0 — i commenti aperti

Nessuno su questa schermata. Il pin più vicino (`1897083575`, «verificare correttezza
equalizzazione», sul Container della sezione «Scheda prodotto e pagine di supporto») proiettato
sui frame di pagina cade su **`glossario — sm`** a (296, 834), non qui.

> Il pin non è ancorato al componente: `client_meta` dà `node_id` + `node_offset`, e per sapere
> di *cosa* parla si proietta il punto e si prende il frame che lo contiene. Su un Container
> alto 23.208 px, «vicino per numerazione» non vuol dire niente.

## La scomposizione: tre blocchi, e il difetto sta tutto nel terzo a xs

Testa (`mainY`) **96 · 108 · 108 · 108** identica ai due lati. Contributi dei blocchi
(altezza + margine kit, contro altezza + `paddingTop` Figma):

| blocco | kit xs | Figma xs | Δ |
|---|---|---|---|
| 1 `content-abstract display-pop` | 238 | 238 | 0 |
| 2 `content` (ricerca) | 92 + mb 16 | 92 + pt 16 | 0 |
| 3 `content` (fogli informativi) | **887,63** | **819,8** | **−67,83** |

Dentro il terzo, l'aritmetica chiude di nuovo: riga tab, riga titolo e `panel-group` — e il
`panel-group` porta tutto il delta. Dentro ancora: `box-editable-area` 72 ✓, `link` ✓, e la
**`ul.list-file`** a **316,8** contro i **384,78** del kit.

## ⚠ Era una REGRESSIONE, non un difetto mai corretto

Il giro precedente aveva chiuso questa stessa lista — «rifatta con la ricetta del progetto…
`minWidth` legato a `tech/grid/width/content/col-6`… applicato lo stile `body/small/regular`
sul main» — e la pagina misurava **1870,8 · 1599,2 · 1824,2 · 1812,2**, cioè *esattamente* i
numeri di oggi. Fra quel giro e questo è tornata a **1802,8** a xs: gli override d'istanza
(`layoutGrow`, `primaryAxisSizingMode`, `textAutoResize`, `textStyleId`) sono ricomparsi sulle
quattro voci.

> **Un diario che dichiara chiusa una schermata non dice che lo sia ancora.** Il file vivo ha
> più di un autore, e una correzione fatta sulle **istanze** invece che sulla main non ha
> nessuna difesa contro un giro successivo che le ritocca. La difesa è la base rigenerata: è
> lei ad aver riaperto la voce, non un sospetto.

## La causa: il testo non andava a capo

Le quattro voci `box-rack` avevano il `box-body` in **`HUG`** e il TEXT in **`FIXED` a 623**
dentro un contenitore da 388: il testo stava su **una riga sola** e ogni voce era **16 più
bassa** (62 invece di 78). La main `Box-message/rack/file` era **corretta** (`FILL/HUG` su
entrambi, `textAutoResize: HEIGHT`): a divergere erano gli **override d'istanza** —
`layoutGrow, primaryAxisSizingMode` sul body e `layoutGrow, textAutoResize, textStyleId` sul
TEXT.

Rimessi a `FILL`, le altezze escono **da sé** ai valori del kit:

| | xs | sm | md | lg |
|---|---|---|---|---|
| voci | **78 / 98 / 78 / 78** | 98 × 4 | 98 × 4 | 78 × 4 |

> **Le altezze naturali che coincidono col kit voce per voce sono una prova più forte del
> totale.** A xs `doEqualize` è **spenta** e le quattro voci restano diverse (78/98/78/78); da
> sm il kit le pareggia e vengono tutte uguali. Il modello non è stato imposto: è uscito da
> solo appena il testo ha potuto andare a capo — e un punto di andata a capo non si azzecca col
> valore sbagliato.

> **Non era geometria stantia, ed è la prima cosa che ho provato.** Il round-trip del sizing sul
> `box-body` ha portato la sua larghezza da 658 a 356 ma **la voce è rimasta 62**: il TEXT aveva
> un override suo. Due override sullo stesso ramo, e correggerne uno solo lascia il numero
> identico — cioè la firma di «la leva non ha funzionato», che è falsa.

## Fatti del kit da non ri-derivare

- `.box-rack.box-cyan`: **padding 16 su quattro lati**, fondo `#F2F8FF`, raggio 8, **nessun
  bordo**, `display: block`; `.box-body` senza padding; il link è **14/20 peso 400 `#1A1C1E`**
  con `padding: 3px 0 3px 35px` (i 35 sono il posto dell'icona, un `::before` assoluto).
  Costanti alle quattro bande. Voce = 16 + testo + 16.
- `li.col-sm-6` della lista: padding `0 12`, **`margin-bottom: 17,6`** tranne l'ultimo,
  `min-height: 1px`.
- La searchbar: **`.form-searchbar .form-control`** (`core.css:5122`) è **una regola sola** per
  tutto il kit — `height: 60`, `border: 1px #909194`, `border-radius: 30`,
  `padding: 8px 60px 8px 32px`; il bottone è **assoluto** a `right: 4, top: 4`, 52×52.
- La striscia tab: `ul` `padding 4/0/24/0` e `li` con **`margin-bottom: -1px`**, quindi
  `4 + 46,844 − 1 + 24 = 73,844`. In Figma il −1 è già dentro il padding dello slot (`4/23`), ed
  è la traduzione giusta.

## `col-xs-push-1 col-xs-10`: il push simmetrico è un padding

Il cancello visivo ha nominato la searchbar: a xs il kit la stringe. Il markup dà
`col-xs-push-1 col-xs-10 col-sm-push-0 col-sm-12`, cioè a xs una colonna da **10/12 con push
1/12** dentro una `.row` che vale **414** (il box del contenitore più i due gutter negativi):
345 di colonna, **321** di contenuto, e a destra restano **34,5** come a sinistra.

> **Un `col-*-push-N` su una riga simmetrica non è un offset: è un centraggio** — regola già
> scritta, e qui si riduce a un `paddingLeft = paddingRight = 34,5` sullo slot, con la colonna a
> `FILL`. Risultato x **46,5** w **321** contro i **46,48 / 321** del kit.
>
> ⚠ Il numero è un letterale, e va detto perché: a xs il container del kit è **fluido**, quindi
> i token `tech/grid/width/container/col-*` — che hanno per base il tetto della banda (767) —
> darebbero `col-1 = 63,9`, non 34,5. La ragione sta nel nome del nodo.

## Il residuo +0,17, con la causa

`li` della striscia tab: **46,844** nel kit, **47** in Figma. Dentro, `label` ha padding 12/12 e
il TEXT è 22,844 → Figma lo arrotonda a **23**. È il pavimento già dichiarato per la
paginazione (`carte`) e per `glossario`: *la scatola di un TEXT si arrotonda a intero*. Ci si
aggiunge lo `Horizontal Divider` a **1,01** contro 1.

## Aperta, con la misura: il placeholder della searchbar è 3px troppo a destra

`text-field/search` somma `padding 4` sul root e `padding 32` sul `Text Container` → il testo
comincia a **36** dal bordo esterno; il kit dà **1 di bordo + 32 di padding = 33**. Il modello
fedele è quello del kit: bordo nel layout, bottone **assoluto** a `right 4` (nel kit lo è), e i
32 di padding sul testo.

**Non eseguito qui**: la famiglia ha **97 istanze** (91 `state=default`, 6 `filled`), quindi è
un giro suo — e la regola dice che un difetto dell'atomo si misura sui suoi consumatori prima
di toccarlo. Nessuna altezza cambia: si vede solo affiancando.

## Le regioni residue del gate, verificate una per una

Con `scostamento.py`: `dy=+1` che dimezza la differenza (rasterizzazione) sulle regioni del
titolo, del sottotitolo e del corpo a lg; `dx=0, dy=0` con diff medio fra 3,8 e 12,7
(antialiasing di testo) su tutte le altre. L'unica con uno scostamento vero è la searchbar
(`dx=+3`), cioè la voce aperta qui sopra.

> Il fondo azzurrino `#F4F8FF` sotto l'hero è il **pattern di pagina**, e c'è su tutti e due i
> lati: campionato `(244,248,255)` in entrambi. Non è una fascia mancante.

## Coda del giro: i due portatori dello stato divergevano su 21 pagine

Lo stato di ogni schermata vive in **due** posti — il marcatore nel nome del gruppo sulla page
«Pagine di esempio» e la tavola STATO, che si rigenera da `tools/gate/tavola_stato.py`.
Confrontati: **21 divergenze su 50**, in tutt'e due i versi (`assistenza-chiamaci`, `gamma`,
`hub-indice`, le due `serv-online` avevano ⬜ ed erano chiuse; `home`, `a01`, `b04`, `b05`,
`carte`, `conti`, `form-01`, `vol-01`, `cerca-spedizioni`, `cerca-risultati-luoghi` avevano ✅
ed erano state riaperte dal giro visivo del 25/08).

Rigenerati dai medesimi insiemi di `tavola_stato.py`: ora **18 ✅ · 5 ✅⚠ · 1 🔄 · 25 ⬜ · 1 ✂**
su entrambi i lati, e il conto coincide col riepilogo della tavola.

> **Un marcatore scritto a mano è una cache dello stato, e una cache che non si rigenera
> diverge.** Il file lo dice già per le etichette dei token («non hand-edit: regenerate labels
> from the actual bindings»); qui la stessa regola vale per il nome di un gruppo. Il costo della
> divergenza non è estetico: apri il file, vedi ✅ su `home` e concludi che è chiusa.
