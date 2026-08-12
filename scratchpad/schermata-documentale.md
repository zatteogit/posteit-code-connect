# Schermata `documentale` — passi 1-3 (in corso)

Settima schermata del ciclo, dopo `login`, `banner`, `form-02`, `form-01`,
`approfondimento`, `form-esito-01`. Σ|Δ| = 147,6 all'apertura.

## Passo 1-2 — testata, piede e primo blocco erano già esatti

Il kit ha **tre** blocchi `main > .content`. Testata (96·108·108·108), piede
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
