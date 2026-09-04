# Schermata `approfondimento` — passi 1-3, e la Σ che peggiora mentre la pagina migliora

Quinta schermata del ciclo, dopo `login`, `banner`, `form-02`, `form-01`.
Scelta con la misura: Σ|Δ| = 119, la più vicina fra quelle aperte.

## Passo 1-2 — il totale mentiva a due bande su quattro

Header e footer **combaciano al pixel** alle quattro bande (96·108·108·108 e
541·443·597·597), quindi tutto il difetto sta in `main`. Tre blocchi
`main > .content`.

| banda | blocco 1 kit/Figma | blocco 2 kit/Figma | blocco 3 kit/Figma | pagina |
|---|---|---|---|---|
| xs | 154 / **206** `+52` | 1546 / **1502** `−44` | 98 / 100 `+2` | −6 |
| sm | 158 / **166** `+8` | 1268 / **1340** `+72` | 114 / 116 `+2` | +58 |
| md | 226,19 / 232 `+5,81` | 1220 / **1296** `+76` | 114 / 116 `+2` | +52 |
| lg | 245 / 244 `−1` | 1242 / **1270** `+28` | 114 / 116 `+2` | −3 |

> **A xs il totale di pagina era −6 e nascondeva +52 e −44.** A lg era −3 e nascondeva
> −1 e +28. È la seconda volta che succede in questo ciclo (la prima su `form-02` a lg):
> il confronto blocco per blocco costa una riga in più e non è facoltativo.

## Passo 3 — il blocco 1, chiuso

Un difetto solo spiegava il blocco 1 a **tre bande su quattro**.

**Il sottotitolo dell'abstract era 24/36 a tutte le bande; il kit lo dà 20/28 fino a md.**
`.abstract-subtitle` è `1.25rem/1.75rem` di base (`core.css:8834`); la regola
`.display-pop .abstract-subtitle` che porta a `1.5rem/2.25rem` vive **dentro
`@media (min-width: 1200px)`** (`core.css:14375`, `:14410`). Le pagine sono tutte
`display-pop`, e in Figma il frame pinna `Typography Variant = pop`: lo stile
`body/large/regular` risolveva quindi **24/36 ovunque**, mentre il kit lo fa solo a lg.

Corretto con lo stesso schema già usato per la lista dell'advantage — che nel CSS sta
nella regola immediatamente accanto:

- `component/abstract/subtitle/font-size` — `20 · 20 · 20 · →typography/body/size/large`
- `component/abstract/subtitle/line-height` — `28 · 28 · 28 · →typography/body/line-height/large`
- stile **`component/abstract/subtitle`**, copia di `body/large/regular` con quei due legami,
  applicato al `Subtitle` delle 4 varianti di `abstract/default-12col`.

> **Un legame può essere presente, semantico e corretto, e produrre lo stesso il numero
> sbagliato.** Qui il portatore giusto c'era già (`typography/body/size/large` → `variant/…`
> → `pop`): ad essere sbagliata era la **banda di applicazione**, che nel kit è una sola e in
> Figma erano quattro. Nessun censimento sui letterali lo trova; solo la misura per banda.

Altre due, misurate sullo stesso blocco:

- il **gap fra titolo e sottotitolo** era 16 dove il kit dà 8 (`h1 { margin-bottom: 8 }`);
- mancava il `margin-bottom: 8` **del sottotitolo**, che nel kit sta dentro il container:
  a xs il conto è `42 + 8 + 56 + 8 = 114`, e in Figma erano 106. Reso come `paddingBottom`
  del frame `title + subtitle`, che non dipinge.

**Esito del blocco 1: `0 · 0 · −2,19 · −1`.** I due residui sono il **breadcrumb**, che nel
kit misura 34,19 a md e 33 a lg contro i 24 di Figma — la metrica di line-box inline già
nominata su `form-02`, non un valore da riprodurre.

## La Σ è salita da 119 a 155, ed è il segno che ha funzionato

L'abstract è condiviso da **11 pagine**, tutte mosse dalla correzione. Contro il kit:
sei migliorate, tre peggiorate, una invariata; il totale delle undici scende da
**26.481 a 26.294**.

Fra le «peggiorate» c'è `approfondimento` stessa, da 119 a 155. Non è una regressione:
**il blocco 1 ora misura zero contro il kit**, e la Σ è salita perché il `+52` che
compensava il `−44` del blocco 2 non c'è più. Il numero di pagina era piccolo perché due
errori si annullavano.

> **Quando la Σ di pagina peggiora dopo una correzione verificata blocco per blocco, il
> sospettato non è la correzione: è la compensazione che è venuta a mancare.** L'unico modo
> di distinguere i due casi è avere il numero del blocco, non solo quello della pagina.

## Aperto — e i numeri sono pronti

| | kit | Figma | Δ |
|---|---|---|---|
| blocco 2 xs | 1546 | 1502 | **−44** |
| blocco 2 sm | 1268 | 1340 | **+72** |
| blocco 2 md | 1220 | 1296 | **+76** |
| blocco 2 lg | 1242 | 1270 | **+28** |
| blocco 3 (tutte e quattro) | 98 / 114 / 114 / 114 | 100 / 116 / 116 / 116 | **+2 costante** |

Il **+2 costante** su tutte e quattro le bande ha la firma di una causa sola — verosimilmente
il bordo `1+1` di `strokesIncludedInLayout`, come nel giro di riconciliazione. Da verificare
prima di correggere.

Restano poi i passi 4 e 5 (cancello visivo e lettura delle regioni).

---

## Blocco 3 chiuso, blocco 2 ridotto a una causa sola (12/08, secondo giro)

### Blocco 3: `98 · 114 · 114 · 114`, il kit esatto

Il `+2` costante non era un bordo. Dentro la pillola c'è un `...` — che **è nel markup del
kit**, letteralmente — e Figma lo rendeva a **18/26** dove il kit lo eredita a **16/24**.
La pillola porta il bordo nel layout (`INSIDE` + `strokesIncludedInLayout`), quindi il conto
è `1 + 16 + contenuto + 16 + 1`: con 26 fa 60, con 24 fa 58, cioè il kit.

> **Due errori di segno opposto facevano +2.** Il contenuto era +4 (26 contro 24) e il
> bordo −2 (Figma lo contava nel layout, io no nel confronto). Un `+2` costante *sembra* un
> bordo, ed è la ragione per cui vale la pena aprire il nodo invece di applicare la
> spiegazione più comoda.

Sulle altre pagine restano **56 segnaposto `...` a 18** — stessa classe, da chiudere al
turno delle loro schermate.

### Il `display-pop` è una banda, non uno stato — e vale per tre portatori

Tutte e tre le regole `display-pop` che toccano questa pagina vivono dentro
**`@media (min-width: 1200px)`** (`core.css:14375`), quindi valgono **solo a lg**; in Figma
il frame pinna `Typography Variant = pop` e le risolveva a tutte e quattro le bande.

| ruolo | base | pop (solo lg) | ancora |
|---|---|---|---|
| `.abstract-subtitle` | 20/28 | 24/36 | `:14410` |
| `.box-editable-area p` dentro `.main-pills` | 16/24 | 18/26 | `:14418` |
| `h2` dentro `.main-pills` | 24/36 | 28/42 | `:14393` |

Chiusi tutti e tre con la stessa forma: variabile Responsive **letterale fino a md, alias
verso `Typography Variant` a lg**, letta da uno stile dedicato.
Per il corpo del testo lo stile **esisteva già** (`component/section/body`, **287 nodi**) ed
era giusto nel ruolo e sbagliato nella banda: corretto lì, non duplicato.

### Il `col-md-10` applicato anche a sm

Identico al difetto chiuso su `banner` il 09/08. La colonna era `FIXED` legata a
`content/col-10` a **tutte** le bande, e la riga aveva `padding-left` legato a
`container/col-1`: a sm l'area di testo usciva **546 invece di 670**, e tutto il testo andava
a capo prima. Rimesse le due variabili per modo già create allora — `col-md-10` come
**`maxWidth` su colonna `FILL`**, `col-md-push-1` come padding. A sm l'area è tornata **670**,
il kit esatto.

### Bilancio: quattro gruppi, due esatti a tutte le bande

Confronto con i **margini di testa inclusi** (il `gruppo` di Figma li porta come padding).

| | G1 `h2+p` | G2 `h3+figure` | G3 `h3+p` | G4 `figure` |
|---|---|---|---|---|
| xs | **0** | −99 | **0** | −49 |
| sm | **0** | −27 | **0** | −25 |
| md | **0** | −3 | **0** | −1 |
| lg | **0** | −3 | **0** | −1 |

> **Il primo confronto per gruppi dava `+52 / −75 / +68 / −25` e non era leggibile.** Il
> difetto era nel *mio* confronto: il `gruppo` di Figma include il margine di testa come
> padding, la mia misura kit partiva dal bordo dell'elemento. Aggiunto il margine, G3 è
> risultato **esatto senza toccare niente**. *Prima di correggere uno scarto, controlla che
> le due misure abbiano gli stessi estremi.*

**Resta una causa sola: la tabella.** `figure.figure-table` nel kit cresce quando il
viewport si stringe (la prima è **509** a xs contro **413** a lg); in Figma è **388 a tutte e
quattro le bande**. Sono i due `−99/−49` a xs e i `−27/−25` a sm; a md e lg valgono `−3/−1`,
cioè sono già giuste. È lavoro sulla famiglia `Table/Default`, che ha già una voce aperta sul
bordo a xs: si chiudono insieme.

Delta di pagina: **−148 · −52 · −6 · −5**, tutto attribuito.

### Raggio d'azione dei tre portatori: 22 pagine, e il conto aggregato

`component/section/body` è letto da **287 nodi**, quindi la correzione della banda esce dal
turno di questa schermata. Misurate tutte e 50 le schermate prima e dopo, contro il kit:

**22 pagine mosse, Σ totale 85.906 → 85.502.**

| migliorate | | peggiorate | |
|---|---|---|---|
| `gamma` | −252 | `a02` | +128 |
| `serv-online-spedizioni` | −184 | `a01` | +90 |
| `hub-scheda` | −92 | `scheda-default` | +78 |
| `menu`, `a04`–`a06`, `b01`–`b05` | −28 ciascuna | `approfondimento` | +56 |
| `home`, `brand` | −6 | `a03` | +34 |

Il `+56` di `approfondimento` è la compensazione che se ne va, e lo sappiamo perché i suoi
blocchi ora misurano zero. Le altre quattro sono pagine **non ancora misurate blocco per
blocco**: la regola CSS è globale e verificata sul DOM, quindi il sospetto è che anche lì due
errori si annullassero. Si legge al loro turno, non qui.

> **Un aggregato che migliora non assolve i singoli, e un singolo che peggiora non condanna
> la correzione.** L'unica prova che vale è il blocco: dove ce l'ho (`approfondimento`) il
> segno è certo, dove non ce l'ho è una domanda aperta con un numero accanto.

---

## Terzo giro: la figura, e i due box model (12/08)

`.table-wrap` è **293 a tutte e quattro le bande** — la tabella scrolla in orizzontale a xs,
non cresce. A rifluire è la **didascalia**: 168·96·72·72 la prima, 96·72·48·48 la seconda.

### Lo slot `Figcaption` era `FIXED` a 800

In `Figure/Table` **entrambi gli slot erano `FIXED` a 800** a ogni banda: la didascalia non
andava mai a capo, e restava 98 e 76 sempre. È la prima famiglia dell'elenco
`scratchpad/catena-fill.md` a essere chiusa, e si chiude esattamente per la ragione scritta
lì. Portati a `FILL`.

### Le due figure hanno box model diversi, e per questo misurano 413 e 365

Stessa struttura, stessa didascalia-logica, 48px di differenza. La causa è il
`margin-top: 24` di `.table-wrap`, che è **contestuale** (`h2|h3|h4|p + .figure-table
.table-wrap`, `core.css:11744-11752`) e soprattutto entra o non entra nella scatola:

- **`figure-table flex`** (la prima, `flex flex-column-reverse`): i margini **non collassano**,
  i 24 stanno **dentro** la figura → `413 = 24 + 293 + 24 + 72`;
- **`figure-table` block** (la seconda): i margini **collassano** fuori dal bordo alto, i 24
  stanno nella composizione → `365 = 293 + 24 + 48`.

> **Due nodi con lo stesso nome, lo stesso contenuto e la stessa regola CSS possono misurare
> diverso perché uno dei due è un contenitore flex.** Non è una proprietà dell'elemento né
> del margine: è una proprietà del *genitore*, e non compare in nessuna delle due misure che
> stavo confrontando.

Modellato: `gap 24` nel main (il `margin-bottom`, che vale sempre) e `paddingTop 24` sulla
sola figura flex. Il perché sta nella descrizione del set, così non si riapre.

### La didascalia: nel kit queste due non hanno `caption-bottom`

Nel kit ci sono **sette `<figcaption>` in tutto**, e queste due sono le uniche con la sola
classe `figcaption-light`. Le regole che danno padding `16 0`, fondo `#f5f5f7` e interlinea
**22** stanno tutte su `.figcaption.caption-bottom` (`core.css:11816-11846`): senza quella
classe il kit rende **padding 0, nessun fondo, 16/24**.

L'atomo Figma modella il caso `caption-bottom` — giustamente, è la maggioranza — quindi qui
le due istanze portano l'override. Più il `paragraphSpacing: 8`, che in Figma separava le due
righe della seconda didascalia mentre nel kit il `<br>` non aggiunge nulla.

Le otto didascalie combaciano ora col kit **al pixel**: `168·96·72·72` e `96·72·48·48`.

> Difetto del kit da segnalare: `figcaption-light` senza `caption-bottom` perde padding,
> fondo e interlinea. Cinque su sette ce l'hanno; queste due quasi certamente per svista.

### Esito

| | blocco 1 | blocco 2 | blocco 3 | figura 1 | figura 2 | pagina |
|---|---|---|---|---|---|---|
| xs | **0** | −10 | **0** | −5 | −5 | **−10** |
| sm | **0** | −10 | **0** | −5 | −5 | **−10** |
| md | −2,19 | −10 | **0** | −5 | −5 | **−12** |
| lg | −1 | −10 | **0** | −5 | −5 | **−11** |

Da `−148 · −52 · −6 · −5` a **`−10 · −10 · −12 · −11`**, e ogni pixel ha un nome:

- **−5 per figura** = la tabella, **288 in Figma contro 293 nel kit**. Una causa sola,
  costante alle quattro bande: è la famiglia `Table/Default`, che ha già una voce aperta sul
  bordo a xs. Si chiudono insieme.
- **−2,19 a md e −1 a lg** = il breadcrumb, metrica di line-box inline già nominata su
  `form-02`.

Restano i passi 4 e 5 (cancello visivo e lettura delle regioni), da fare dopo la tabella.

> **Tre volte in questa schermata l'altezza riportata era più piccola della somma dei
> figli** — la seconda figura dava 336 con dentro 288+24+48. Un giro `FIXED → HUG` la
> sblocca, ma la lezione è che *una geometria che non torna con i propri figli non è un
> difetto di modello: è un ricalcolo che non è avvenuto*, e va distinta prima di cercare la
> causa nel kit.

---

## Quarto giro: la tabella, e `approfondimento` a `0 · 0 · −2 · −1`

### La riga era 72 dove il kit dà 73, ed è ancora il `border-box`

Kit, misurato al DOM: cella `padding 24/24` + riga di testo 24 + **`border-bottom: 1`** in
border-box = **73**; tabella = 1 (bordo alto) + 4×73 = **293**. Con `border-collapse` i bordi
condivisi si fondono, e il DOM riporta i valori *usati*: `top 0 / bottom 1 / left 1`.

In Figma la cella era **72** con stroke 1 su **tutti e quattro i lati** e
`strokesIncludedInLayout: false`, e la tabella emulava il collapse con un **gap −1** fra le
righe: `4 × 72 − 3 = 285`. Due approssimazioni che quasi si compensano.

Corretto su **30 varianti, 180 celle**: `top 0 · right 0 · bottom 1 · left 1` con
`strokesIncludedInLayout: true` → cella **73**. Poi gap **0** fra le righe (ogni riga porta
il proprio bordo basso) e bordo **alto + destro** sul contenitore delle righe, che sono i due
lati che nel kit restano alla tabella. `Rows` = **293**, il kit esatto.

> **Il gap −1 non era un errore di valore: era un modello diverso.** Emulare il collapse
> spostando le righe l'una sull'altra dà il numero giusto per il *disegno* e quello sbagliato
> per la *scatola*, e i due si scoprono solo sommando quattro righe. La ricetta della
> superficie — bordo dentro il layout — lo risolve senza emulare niente.

### E ancora uno slot `FIXED`

Con la tabella a 293 la pagina non si muoveva: lo slot `Table` di `Figure/Table` era
**`FILL/FIXED`** e restava a 288. È il terzo slot fisso di questa famiglia — prima
`Figcaption` in orizzontale, ora `Table` in verticale. Portato a `HUG`.

### Esito

| | figura 1 | figura 2 | pagina |
|---|---|---|---|
| xs | **509 / 509** | **413 / 413** | **2451 / 2451** |
| sm | **437 / 437** | **389 / 389** | **2115 / 2115** |
| md | **413 / 413** | **365 / 365** | 2295 / 2297 (−2) |
| lg | **413 / 413** | **365 / 365** | 2337 / 2338 (−1) |

**Σ|Δ| = 3**, e i due pixel residui sono il breadcrumb (34,19 a md e 33 a lg contro 24), la
metrica di line-box inline già nominata su `form-02`.

Fra le 50 schermate si è mossa **solo questa**: sulle pagine d'esempio la tabella bordered
vive solo qui.

Restano i passi 4 e 5.

---

## Passi 4 e 5: il cancello visivo nomina tre residui

Blocchi 8×8 diversi: **17,4 / 12,3 / — / 9,3 %**. Più alti delle quattro schermate chiuse, e
le regioni dicono subito perché — non è testo sparso, sono **tre cose precise**.

**1 · Il contenuto delle tabelle è segnaposto.** Le regioni 2 e 3 (somma 5059 e 4462, le più
grandi dopo la prima) sono le due tabelle: il kit mostra i dati veri — «Importo da trasferire
(in euro)», «da 0,01 a 100,00» — e Figma «Etichetta / Valore», il default del componente. È
contenuto di pagina, non modello.

**2 · A xs la tabella del kit SCORRE, e Figma no.** Il kit rende una tabella larga
**604,94** dentro un wrap di 356 con `overflow-x: auto`, e accende il filetto arancione di
fine scorrimento: campionato a **x=383, `#E47701`**, esattamente il `table-overflow-end` di
`core.css:11796-11802`. In Figma la tabella sta nei 356 e di arancione non c'è **nessun
pixel**. È lo stato JS già noto — non un breakpoint — e qui si vede che va modellato, perché
a xs è la resa normale di questa pagina.

**3 · Il paragrafo dell'abstract va a capo una parola prima.** Kit: «Commissioni per il
trasferimento fondi / all'estero in tempo reale.»; Figma: «Commissioni per il trasferimento /
fondi all'estero in tempo reale.» Stessa larghezza (356) e stessa tipografia dopo le
correzioni di oggi, quindi è metrica di testo o una differenza nella stringa: da misurare
carattere per carattere prima di toccare qualcosa.

Nessuno dei tre è un'altezza — per questo la pagina è a **Σ3** e i blocchi restano al 17 %.

> **Un cancello visivo che accende il 17 % su una pagina esatta in altezza sta dicendo una
> cosa utile, non contraddittoria**: le due misure guardano assi diversi. L'altezza dice che
> la scatola è giusta; i blocchi dicono che dentro c'è scritto altro.

---

## Il breadcrumb: la scatola del kit è 33, non 24

Misurato dal DOM di `approfondimento` a 992 e 1200:

```
.breadcrumb   blocco, padding-bottom 8, font 16/24
  li          inline-block, 24, vertical-align: baseline  →  parte a y+1
box = 1 + 24 + 8 = 33
```

Il **+1** non è un arrotondamento: il `.breadcrumb` sta a y148 e il primo `li` a y149. È la
riga inline del blocco (line-height 24) sotto cui l'inline-block appoggia sulla baseline.
Misurato, non dedotto.

Il main Figma era **24** con padding 0. Portato a **33** (`paddingTop 1`, `paddingBottom 8`),
con l'anatomia scritta in descrizione.

**Ma il main ha 114 istanze in 12 contesti diversi**, e in ognuno lo spazio che segue era
stato tarato su un breadcrumb alto 24: il gap conteneva anche gli 8 mancanti. Tolti **8 dal
gap** dei **38 contenitori** che ospitano un breadcrumb dentro un main — `hero/intro`,
`abstract/default-12col`, `abstract/default-6col`, `abstract/myposte-*`,
`abstract/registrazione-prelogin`, `abstract/profilo-PosteId`, le quattro
`hero/scheda-prodotto/*`.

Esito su tutte e 50: **29 pagine mosse, 25 migliorate, 4 peggiorate di 2**, Σ totale
**85.294 → 85.208**. `approfondimento` da Σ3 a **Σ1** — a lg è ora esatta, e l'unico pixel
rimasto è il `−1` a md, dove un `<li>` rende 25,19 invece di 24 perché lo span del link
troncato esce 24 anziché 17. Metrica del testo, non un valore da modellare.

> **Un componente troppo corto non lascia un buco: lascia un gap gonfiato.** Gli 8px
> mancanti erano stati assorbiti dodici volte in dodici contenitori diversi, e ognuno
> sembrava un valore di design. Si riconoscono solo misurando il componente da solo.

## Il viewport della tabella: il componente c'è, e non si compone spostando

**Correzione di quanto scritto nel giro precedente**: il filetto arancione **esiste** in
libreria. È `.building-blocks/table/responsive-viewport` (`10695:83531`), page Data display,
con `position = none | start | middle | end` per i due indicatori da 2px, `#E47701`, gestiti
dal JS. La sua descrizione porta l'ancora `.table-wrap.table-responsive` e la pagina
**`/pages/posteit/approfondimento`**: è stato costruito proprio da questa schermata.

Ha **zero istanze**. E provando a comporlo si scopre perché.

> **Spostare un'istanza dentro lo slot di un altro componente RESETTA il contenuto dello
> slot al valore preferito.** La tabella spostata nel viewport ha perso le sue righe
> `.building-blocks/table/row-bordered` e si è ritrovata con le `row` normali — il primo
> `preferredValues` del set. Con loro sono tornate visibili la `Caption` nascosta e le
> altezze vecchie. Non è geometria stantia: è **contenuto perso**, e nessun risveglio lo
> riporta indietro.

Tentativo annullato e pagina ripristinata clonando la tabella gemella (attenzione: nel
frattempo gli slot chiamati `Table` erano **tre** e non due, perché anche il viewport ne ha
uno — la prima clonazione ha preso quella sbagliata). `approfondimento` è di nuovo a
**`0 · 0 · −1 · 0`**.

**Come si compone davvero**, per il prossimo giro: inserire il viewport nello slot della
figura e **costruire la tabella dentro di esso** — scegliendo `row-bordered` nello slot
`Rows` e riportando il contenuto — invece di trasferire quella esistente. Vale per xs, dove
il kit scorre: a sm, md e lg la tabella entra nel contenitore e la variante è `position=none`.

---

## Il viewport composto, e la tabella che finalmente dice quello che dice il kit (12/08)

Chiusi i tre residui che il passo 5 aveva nominato. Esito alle quattro bande:

| | xs | sm | md | lg |
|---|---|---|---|---|
| pagina Figma / kit | **2451 / 2451** | **2115 / 2115** | 2296 / 2297 | **2338 / 2338** |
| figura 1 / 2 | **509 / 413** | **437 / 389** | **413 / 365** | **413 / 365** |
| blocchi 8×8 diversi | 17,4 → **14,30 %** | 12,3 → **9,73 %** | — → **14,88 %** | 9,3 → **7,87 %** |

Σ|Δ| = **1**, ed è il breadcrumb a md già nominato. **Passo 5 superato alle quattro
bande**: ogni regione superstite è antialiasing di testo (kit e Figma rendono le stesse
righe, agli stessi pixel, con peso di rasterizzazione diverso) o il marchio «Poste
italiane», vettore remoto che sborda di 1px.

### 1 · Il filetto arancione: si compone COSTRUENDO, non spostando

`.building-blocks/table/responsive-viewport` inserito nello slot `Table` delle due figure
a xs, variante **`position=start`** — che è la resa del kit: `poste-it.js:615` mette
`table-overflow-end` quando lo scorrimento è a inizio corsa, e
`.table-responsive.table-overflow-end` (`core.css:11800`) dà **`border-right: 2px #E47701`**.
Verificato al pixel: l'arancione sta a **x 383-384** su entrambi i lati, dal fondo della
prima tabella a quello della seconda (kit 668-1657, Figma 667-1658).

Dentro il viewport la tabella è **FIXED 604,94** (la larghezza intrinseca del kit) e lo
slot `Rows` va portato a **FILL**: nasce `FIXED 800` e lascia le righe più larghe della
tabella, che poi il ritaglio nasconde.

### 2 · Il contenuto: due colonne, non quattro

Le righe erano `columns=4` coi tipi `header/row-header/data/footer` e il testo segnaposto
«Etichetta / Valore». Il kit ha **due** colonne e i tipi `header + 3× data`, con
`class="text-right"` sulla colonna dei valori (markup, riga 141). Portate a `columns=2`,
scritti i 64 testi reali, allineati a destra i 24 valori.

### 3 · La larghezza delle colonne non è sovrascrivibile per istanza

Il fatto da non ri-scoprire, provato con tre meccanismi:

> **La larghezza di un FRAME che appartiene alla struttura interna di un'istanza non si
> può cambiare.** `resize()` e `resizeWithoutConstraints()` sono **no-op silenziosi** (la
> lettura immediata restituisce il valore del main), e `minWidth`/`maxWidth` rispondono
> *«This property cannot be overridden in an instance: min-size»*. Si può invece
> sovrascrivere `layoutSizingHorizontal` (cioè `layoutGrow`/`layoutAlign`): è l'unica leva.

E la leva non basta, perché **Figma divide lo spazio libero fra i figli `FILL` in parti
uguali**: provato mettendo nel main le due celle a `370,2` e `429,8` e poi a `FILL` — sono
uscite **400,5 e 400,5**. Le basi vengono buttate via, quindi una proporzione (qui il
**46,27 % costante** della larghezza della tabella, che è ciò che fa `table-layout: auto`)
non è esprimibile con l'auto-layout.

La soluzione è il carrier che il progetto usa per le misure che cambiano col breakpoint:
**`component/table/column/label-width`** (`13344:38`, Responsive) =
`280,17 · 309,88 · 337,36 · 414,56`, legata alla `width` di `Cell 1` nelle sei varianti
`columns=2` di `.building-blocks/table/row-bordered`, con `Cell 2` a `FILL`. Le istanze
rendono al modo del loro frame, quindi ogni banda prende il numero giusto **senza un solo
override**. La descrizione del token dice che si ritira il giorno in cui la cella diventa
un COMPONENTE (le istanze, quelle sì, si ridimensionano).

### 4 · Il collapse CSS aggiunge il bordo all'altezza, non alla larghezza

Con la larghezza giusta l'intestazione **andava ancora a capo**, e per mezzo pixel: la
cella aveva `strokesIncludedInLayout: true` (la ricetta della superficie), quindi il
filetto da 1px si mangiava un pixel di contenuto — **231,17 disponibili contro 231,67 di
inchiostro**. Nel kit no: con `border-collapse: collapse` i bordi verticali sono
**condivisi col vicino** e il contenuto dispone di `larghezza − padding` intero (232,17).

Ma il bordo orizzontale l'altezza gliela aggiunge davvero (riga 73, non 72). Quindi la
coppia giusta è **`strokesIncludedInLayout: false` + 1px di `paddingBottom`**: 24+24+24+1.
Scritta nella descrizione del set.

> **La ricetta della superficie non è universale: vale per `border-collapse: separate`.**
> Una tabella collassa, e collassare è asimmetrico — toglie spazio in verticale e non in
> orizzontale. Applicare `border-box` a tutte e due le direzioni costa mezzo pixel, e
> mezzo pixel costa una riga di testo.

### 5 · Le istanze non si ridisegnano: il risveglio è parte della procedura

Tre volte in questa sessione la geometria letta era impossibile (righe da 800 dentro una
tabella da 604, celle 400,5+338,27 in una riga da 603,94, righe a 72 dopo che il main
diceva 73). Non è propagazione mancata: è **geometria stantia**. Il risveglio è un
`FIXED → resize(±1) → FILL/HUG` **sull'asse che si sta guardando** — e va fatto sull'asse
giusto: per la larghezza `layoutSizingHorizontal`, per l'altezza `layoutSizingVertical`.

> **Dopo una scrittura, la camminata dell'albero è stantia ma gli id sono buoni.** Leggere
> `componentProperties` o `mainComponent` su un nodo trovato camminando *prima* della
> scrittura fallisce con «Node with id … not found»; ri-camminare da una radice appena
> ri-fetchata e **ri-risolvere il nodo con `getNodeByIdAsync(nodo.id)`** funziona. È la
> forma generale della regola già scritta («si risolve l'id a ogni passo»): ricamminare
> serve a *trovare* l'id, ri-risolverlo serve a *usarlo*. Unica eccezione: `setProperties`
> che cambia una VARIANTE **cambia l'id del nodo**, quindi quel nodo lì non si rilegge —
> si ricammina.

### 6 · Il difetto grosso non era la tabella: era il container dell'abstract

Il passo 5 a xs metteva al primo posto, con distacco (somma 11524 contro 3972), il
sottotitolo dell'abstract, che nel kit sta su due righe con «fondi» in fondo alla prima e
in Figma andava a capo una parola prima. Non era metrica di testo: la scatola era **336
invece di 390**.

`abstract/default-12col` aveva il nodo `container` **`FIXED 336` a xs** (dove il kit lo dà
**fluido**: 414 − 24) e `paddingRight: 0` **a tutte e quattro le bande**, dove il kit dà
12+12. Il contenuto usciva `336 · 732 · 952 · 1152` contro il kit `390 · 720 · 940 · 1140`.

Corretto sul main: `container` a `FILL` a xs, e i due padding legati a **`tech/grid/margin`**
(12, «margine esterno della griglia, fra il bordo del container e la prima colonna») su
tutte e quattro le varianti.

**Raggio d'azione misurato prima di scrivere**: 6 pagine × 4 bande = 24 istanze
(`profilo`, `bacheca-messaggio`, `brand`, `approfondimento`, `documentale`, `glossario`).
Esito: **Σ 20.597 → 20.496**, tre pagine migliorate, nessuna peggiorata.

> **`getInstancesAsync()` non vede le istanze dentro uno SLOT.** Diceva «11 istanze» e
> tutte e undici erano fuori dalle pagine d'esempio; le 24 vere si trovano solo camminando
> i 200 frame e confrontando `mainComponent.parent.id`. È il gemello della trappola già
> nota (conta due volte lo stesso nodo): lo strumento non è affidabile *in nessuna delle
> due direzioni* su alberi con slot.

### 7 · `.main-pills h2` è centrato a xs

`core.css:13375-13378`, dentro `@media (max-width: 767px)`: **ogni `h2` dentro un
`.main-pills` è `text-align: center` a xs**, con `.area-heading` come sola eccezione.
L'allineamento non è legabile a una variabile, e i frame di pagina sono comunque uno per
banda: si scrive sul nodo della banda xs. Fatto qui («Tariffe»); censite le altre pagine,
**restano 3 titoli su `scheda-default`**.
