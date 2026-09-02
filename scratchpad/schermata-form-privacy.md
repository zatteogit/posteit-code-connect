# Schermata `form-privacy` — chiusa il 12/08 (Σ|Δ| = 0)

Ottava schermata del ciclo, dopo `login`, `banner`, `form-02`, `form-01`,
`approfondimento`, `form-esito-01`, `documentale`. Prima della fascia «con form» a essere
affrontata dopo il riordino: **13 controlli**, la più densa del kit.

| | xs | sm | md | lg |
|---|---|---|---|---|
| pagina Figma / kit | **3093 / 3093** | **2299 / 2299** | **2262 / 2262** | **2274 / 2274** |
| `content-abstract` | 132 | 130 | 189 | 201 |
| `content-stepper` (+ gap di sezione) | 80 | 120 | 128 | 128 |
| `content-main` | 2564 | 1808 | 1704 | 1704 |
| pillola 1 / pillola 2 | 1404 / 892 | 998 / 654 | 902 / 630 | 902 / 630 |
| blocchi 8×8 diversi | 17,22 % | 11,92 % | 10,28 % | 7,05 % |

Da **Σ156** (−62 / +26 / +34 / +34) a **Σ0**. Le percentuali di blocchi sono alte perché
la pagina è 3093px di testo fitto a 414: ogni riga di etichetta accende blocchi. **La
percentuale misura la densità, non il difetto** — il verdetto lo dà la classificazione
delle regioni (passo 5, sotto).

## La scala del kit, misurata dal DOM

`content-main` = pillola + margine + pillola + margine + `btn-container` + coda + 40 di
padding-bottom:

| | xs | sm | md · lg |
|---|---|---|---|
| pillola 1 | 1404 | 998 | 902 |
| margine | 16 | 24 | 32 |
| pillola 2 | 892 | 654 | 630 |
| margine | 16 | 24 | 32 |
| `btn-container` | 188 | 68 | 68 |
| coda (`margin-bottom` del btn-container) | 8 | — | — |
| padding-bottom di `#content-main` | 40 | 40 | 40 |

Dentro ogni pillola: `box-editable-area` (`h2` + `p`) + N `fieldset`. A xs la pillola 1
porta il modificatore **`separator`** (già modellato come booleano): `padding 0 12 8` +
`border-bottom: 8px #f0f0f3` + margini `−12` — cioè va a filo di viewport.

## I quattro difetti, e nessuno era dove il delta di pagina puntava

Il delta di pagina diceva «−62 a xs, +34 alle altre». La scomposizione blocco per blocco
ha trovato **quattro** cause indipendenti, due delle quali si annullavano.

### 1 · Il `.form-check` porta 10 sotto di sé, e il modello li dava solo *fra* i fratelli

Nel kit `.form-check` in contesto **blocco** è alto `etichetta + 4 + 6`: 4 è il
`margin-bottom: 0.25rem` di `.control-label` (`core.css:4820`), 6 è la **discesa della
riga inline** — l'etichetta è `inline-block` dentro un blocco, quindi il line box aggiunge
il descender. In Figma il componente è alto quanto la sola etichetta e i 10 stavano nel
**`gap`** del contenitore.

> **Un `gap` riproduce lo spazio *fra* i fratelli, mai quello *dopo l'ultimo*.** Con due
> `.form-check` per fieldset il passo era giusto e mancava sempre la coda: **−10 per
> fieldset**, cioè −30 per pillola, a tutte e quattro le bande. Un difetto che si ripete
> identico N volte non è N difetti: è un modello che perde un termine.

Corretto sul contenitore — `paddingBottom += gap` sui 12 `form-group` in contesto blocco —
perché la costante **non è una proprietà del componente**: in contesto `inline` il kit dà
28 (`.form-inline` azzera il margine dell'etichetta) e a xs, dove `.form-inline` non si
applica affatto, dà di nuovo 38. Tre valori per lo stesso componente in tre contesti: un
`paddingBottom` fisso nel main sarebbe stato sbagliato due volte su tre.
📐 **Atto aperto**: asse `inline` su `toggle/single/checkbox-radio` (oggi 16 varianti,
56 istanze su 2 pagine) — richiede di rendere VERTICALE la radice, che è orizzontale.

### 2 · `.form-relative.form-inline` aveva un padding-bottom inventato

16px sotto ogni blocco `<p> + form-group`, che il kit non ha (i quattro blocchi sono
contigui: 1444→1560→1676→1792). **−16 × 4 = −64** sulla pillola 2 da sm in su.

### 3 · A xs il titolo perdeva il suo `margin-top`

`.area-heading { margin-top: 24px !important }` (`core.css:346`), azzerato da `mt-sm-0`
da sm. Il margine esce da `.box-editable-area` — che non ha né padding né bordo — quindi
in Figma è un `paddingTop` del portatore: **−24 per pillola, solo a xs**.

### 4 · La coda del `btn-container`

`margin-bottom: 8` del `.btn-container` a xs, senza portatore in auto-layout: 8 di
`paddingBottom` sulla colonna. **−8**.

> **Due difetti che si annullano sono più difficili da vedere di uno grosso.** La pillola
> 2 a xs era **esatta** (892/892) e conteneva due errori: −24 del titolo e +24 del
> fieldset (4 blocchi × +6). Il delta di quel blocco non conteneva nessuna informazione;
> l'ha trovata solo la scomposizione dei figli.

## Il quinto, trovato dal passo 5: un `letter-spacing` col segno invertito

Le prime due regioni per somma di differenza (≈10.000 ciascuna, picco 194 su 255) erano i
due `h2`: **stessa scatola, glifi diversi**. Il kit dà `h2 { letter-spacing: 0.16px }`
(`core.css:298`), Figma aveva **−0,16**. Il segno.

Censiti tutti i TEXT 24/36 delle pagine d'esempio: **188, di cui 20 senza stile di
testo — e tutti e 20 a −0,16**, su `form-01` e `form-privacy`. Lo stile giusto esisteva
già (`heading/medium`, Inter Bold 24/36 **+0,16**): applicato ai 20, **altezze invariate**,
e le due regioni sono scese da 9989 e 9888 a 2213 e 1385.

> **Il difetto di carrier e il difetto di valore erano lo stesso difetto.** Erano
> letterali *perché* nessuno aveva applicato lo stile, ed erano sbagliati *perché* il
> valore letterale era stato digitato a mano col segno invertito. Un censimento sui
> letterali li avrebbe trovati senza sapere che erano sbagliati; uno sui valori non li
> avrebbe trovati affatto, perché 0,16 di spaziatura non sposta nessuna scatola.

## Il token dell'abstract: due regole nel kit, due token

`content-abstract` a sm era **−8**. La causa non è nel nodo ma nella regola:

```css
@media (min-width: 768px) and (max-width: 991px) {
  #content-abstract:not(.concept-a, .concept-b, .concept-app) { padding: 40px 0 32px 0; }
}
```

Il `32` a sm vale **solo per l'abstract che NON è un concept**; per gli altri resta la
base `padding: 40px 0` (`core.css:8658`). La famiglia `abstract/registrazione-prelogin` è
usata **solo** da istanze `concept-app` (verificate tutte e 78), quindi legava il token
sbagliato. Creato `component/abstract/concept/padding-bottom` (**16 · 40 · 40 · 40**,
`13426:38`) e legato alle 4 varianti; `component/abstract/padding-bottom` (16/32/40/40)
resta giusto per l'abstract senza concept. **Due token perché il kit ha due regole.**

Raggio d'azione misurato dopo, non previsto: rilette le altezze di tutti i frame di
pagina, **si è mossa solo `form-privacy`** (e `brand` di −1, che è il filetto dei tab di
un altro atto). L'istanza a sm non aveva ricalcolato da sé — geometria stantia, sbloccata
col round-trip di sizing.

## Passo 5 — le otto regioni, classificate

Alle quattro bande ogni regione accesa ricade in una delle tre classi note:

- il marchio **«Posteitaliane»** (vettore remoto: regioni 1 e 4 a xs, 3 e 5 a lg);
- **antialiasing del testo** (paragrafi, etichette dei controlli, piede — picchi ≤38);
- lo scarto di **1px** della scatola di testo: l'inchiostro degli `h2` comincia a 1360 nel
  kit e 1361 in Figma, con lo stesso numero di righe. Stessa firma su tutti i titoli.

Verificate al pixel due regioni che *sembravano* spostate: il bottone «Salva e continua
dopo» (kit x108-307, Figma x110-304, stessa y) e il paragrafo lungo (kit x12-372 y2019-2082,
Figma x13-372 y2019-2082). Tipografia del bottone identica al kit (Inter Semi Bold 16/46,
spaziatura 0): i 5px di inchiostro in meno sono hinting, non geometria.

> **Uno scarto visto in un ritaglio va misurato prima di essere creduto.** Due delle otto
> regioni sembravano disallineate orizzontalmente e non lo erano.

## Il kit scorre in orizzontale a xs, e non per colpa di questa pagina

Lo scatto del kit a 414 è largo **420**. Sonda sul DOM: `document.scrollWidth = 420`, e
l'unico elemento che sborda è la `.row` dentro `.content-navbar-wrap` — **la testata**,
a `x = −6`, larga 426. È la composizione già nota (`wrap margin 0 −6` + `.row margin 0 −12`
dentro un `.col` con `padding 0 12`) e vale su **tutte e 50 le pagine**.

Non falsa il confronto — la finestra di scorrimento parte da `x = 0`, quindi le prime 414
colonne dello scatto sono le stesse di Figma, e `blocchi.py` confronta il comune — ma è un
difetto del kit da segnalare, non da riprodurre.

## Aperti, misurati, non chiusi qui

- 📐 **Asse `inline` su `toggle/single/checkbox-radio`** (sopra). Finché non c'è, i 10 di
  coda li porta il contenitore, e l'invariante da controllare è `paddingBottom extra == gap`.
- 📐 **`component/main-pills/heading` porta +0,19** dove il kit dà +0,16 per `h2`: 0,19 è
  la spaziatura di `h1`. Da verificare sulle pagine che lo usano (168 TEXT hanno uno stile,
  non tutti questo).
- 📐 **`glossario`**: la barra tab rende **75** invece di 74 e il margine sotto è 8 a tutte
  le bande dove il kit dà 8 a xs e **16 da sm**. È la sua schermata, non questa.

## 27/08 — cancello visivo ESEGUITO: i bottoni non si allargavano a xs

La schermata era `✅⚠`, cioè chiusa sui numeri col cancello visivo **ereditato, non
eseguito**. Σ era e resta **0** (3093 · 2299 · 2262 · 2274, il kit al pixel); il gate ha
trovato un difetto che **nessun numero poteva vedere**, ed era di quattro schermate.

### Il difetto

A xs i tre bottoni del `.btn-container` rendono **390** — l'intera larghezza del contenuto
— e in Figma rendevano 202 / 110 / 247.

L'ancora è **`.btn-xs-expand`** (`core.css:13477`, dentro `@media (max-width: 767px)`):

```
width: 100%;  text-align: center;  display: block;
margin-left: 0 !important;  margin-right: 0 !important;
overflow: hidden;  text-overflow: ellipsis;
```

Misurato dal DOM su questa pagina alle quattro larghezze — **la classe vale solo a xs**:

| banda | bottone 1 | bottone 2 | bottone 3 |
|---|---:|---:|---:|
| **xs** | **390** | **390** | **390** |
| sm · md · lg | 201,8 | 109,69 | 248,5 |

Cioè Figma a xs rendeva le larghezze di **sm+**: l'espansione mancava del tutto.

### Perché nessuna misura lo vedeva

`.btn-xs-expand` cambia la **larghezza**, non l'altezza: il bottone resta 52, il
contenitore verticale resta 188, la pagina resta 3093. Il cancello delle 200 altezze è
cieco per costruzione — e lo ha confermato la correzione, che ha lasciato **le quattro
somme di parte identiche alla cifra**.

E il diff a blocchi lo mostrava appena: 18,56 % prima, 17,14 % dopo. Su una banda stretta e
densa di testo la percentuale è dominata dall'antialiasing, non dalla geometria. **L'ha
trovato guardando la pagina affiancata a scala 1.**

### Dove stava, e la leva

La struttura in Figma è `btn-container → FRAME → INSTANCE (390, FILL) → wrap`. **L'istanza
era già larga 390**: a essere `HUG` era il **`wrap` interno, cioè il nodo che dipinge la
pillola**. Prova controllata su un bottone (scritto, letto, ripristinato): `wrap` a `FILL`
dà **388 + 2 di bordo = 390** e l'etichetta esce centrata a 195 = 390/2, che è il
`text-align: center` della stessa regola. Nessun numero inventato.

> **Una scatola giusta un livello sopra nasconde quella sbagliata un livello sotto.**
> Chiunque avesse letto la larghezza dell'*istanza* avrebbe trovato 390 e concluso che il
> bottone era a posto. Il nodo da misurare è quello che **dipinge**, e i due non
> coincidono.

### Raggio d'azione: quattro schermate, non una

`.btn-xs-expand` compare in 8 file del kit. Il censimento **sul reso** (non sul markup) ne
scarta due: su `carte` e `conti` gli elementi con quella classe misurano **0×0**, cioè non
si rendono a xs. I consumatori veri sono **nove bottoni su quattro schermate**:

| schermata | bottoni | etichette |
|---|---:|---|
| `form-01` | 3 | Conferma i tuoi dati · Indietro · Salva e continua dopo |
| `form-02` | 1 | Prosegui |
| `form-privacy` | 3 | Conferma i tuoi dati · Indietro · Salva e continua dopo |
| `vol-01` | 2 | Prosegui · Salva e continua dopo |

Corretti tutti e nove: lasciarne tre sbagliati sapendolo sarebbe stato peggio che uscire
dal perimetro della schermata, e la correzione è **provabilmente neutra sull'altezza**.

> ⚠ **Il censimento ha evitato un errore vero.** `vol-01` ha **due** `btn-container` a xs, e
> il secondo — «Avanti», dentro l'accordion — nel markup **non porta la classe**. Un
> selettore su `btn-container` l'avrebbe allargato; quello che tiene è `btn-container-flow`,
> che è la classe che i quattro consumatori condividono.

> **Tre dei nove non muovono un pixel visibile**, e non è una ragione per saltarli: sono i
> `.btn-default`, che hanno **fondo trasparente**, quindi di loro si vede solo l'etichetta,
> già centrata. La scatola però era 247 invece di 390 — differenza di area cliccabile, che
> un render non mostra.

### Esito

Larghezza resa **390 su tutti e nove** (kit 390), `wrap` a `FILL`, altezza 52, frame ai
valori di base. Cancello: **200/200 frame, le quattro somme di parte identiche alla cifra**
(167922,6424 · 130124,0096 · 129016,3335 · 128527,4197), zero monche, zero stantie, zero
sbordamenti. Sul PNG: bottoni a `12..401` in **entrambi**, dove prima Figma dava 106..307 e
152..261.

### Che cosa resta acceso, e perché non è un difetto

Il 17,14 % a xs è **antialiasing di rasterizzatore**: lo scatto del kit usa
**antialiasing sub-pixel** (Chromium), l'export di Figma **in scala di grigi**. Campionando
la stessa riga di testo, il kit porta pixel `(40,77,148)` e `(153,84,43)` — le frange
colorate del sub-pixel — accanto al `(26,28,30)` dominante; Figma porta solo grigi attorno
allo stesso `(26,28,30)`. **Il colore del testo è lo stesso in tutti e due.** È la ragione
per cui il confronto a scorrimento trova `dx=+1` uniforme su ogni regione mentre i **bordi
d'inchiostro coincidono a 0** su tutte le bande misurate.

### Aperte, nominate

- ⚠ **`.btn-xs-expand` non ha un carrier**: la correzione è un override d'istanza su nove
  nodi, invisibile a qualunque censimento. Il kit la applica **per bottone e solo a xs**,
  quindi un asse di variante sulla famiglia bottoni sarebbe sproporzionato — ma finché non
  c'è, la classe può ricomparire su un consumatore nuovo senza che niente lo dica.
- ⚠ **Queste quattro pagine non usano `button-group/default`**: il `.btn-container` è un
  FRAME grezzo, e ogni bottone è avvolto in un altro FRAME **grezzo che porta il nome del
  componente**. È materiale da ricondurre al componente, ed è un giro suo.

## 27/08, seguito — l'asse `Full Width At Xs`, e la BOOLEAN orfana che c'era già

Direttiva dell'utente: *«secondo me per i button andrebbe prevista la variante»*. Giusta —
l'override d'istanza dei nove bottoni era invisibile a qualunque censimento, ed era la voce
che avevo lasciato aperta. Costruendola è venuto fuori che **l'intenzione era già scritta
nel file**.

### `button/default/on-light` dichiarava già `Full Width At Xs`, e non pilotava niente

La property esisteva come **BOOLEAN**, default `false`. Censite tutte e 16 le varianti:
**zero `componentPropertyReferences`** che la citino, e `wrap` a `HUG` su tutte. È la
**sesta** occorrenza in questo progetto della classe «una property che esiste, è impostata
giusta e non pilota niente» — dopo `.atom/user`, `has border`, `has CTA`, `Icon Type` di
`link/default` e `heading` di `simple/icon`.

E `button/text/default` — che serve al `.btn-default` del kit — la property non ce l'aveva
affatto.

> **Una BOOLEAN di componente non poteva funzionare, e la ragione è meccanica**: pilota
> `visible`, `characters` e `mainComponent`, **non `layoutSizingHorizontal`**. Per il sizing
> l'unico portatore che Figma offre è la **variante**. Chi ha dichiarato quella property
> aveva individuato il fatto del kit e scelto il carrier che non poteva portarlo.

### La forma dell'asse

`Full Width At Xs = false | true`, **ortogonale a `Size`** — e non è una scelta di eleganza,
è il kit: `includes-da/header/header-content-extra.html:13` combina **`.btn-xs` con
`.btn-xs-expand`** sullo stesso bottone. Come valore di `Size` la combinazione sarebbe
inesprimibile.

| set | varianti | riferimenti per metà |
|---|---|---|
| `button/default/on-light` | 16 → **32** | 59 / 59 |
| `button/text/default` | 16 → **32** | 51 / 51 |

Metà `false` tutte `HUG`, metà `true` tutte `FILL`. Il nome resta quello che la BOOLEAN
aveva già: è il nome della classe del kit, e porta l'ancora con sé.

### Le due cose che hanno reso sicura l'operazione

> **Rinominare una variante non ne cambia l'id.** Le 32 istanze esistenti puntano ai nodi
> rinominati (`…, Full Width At Xs=false`) e non se ne sono accorte: **le quattro somme di
> parte del dump sono identiche alla cifra** dopo aver aggiunto un asse a due delle famiglie
> più usate del file.

> **`clone()` perde i `componentPropertyReferences` dei discendenti**, quindi ogni clone li
> ha ripristinati copiandoli dalla sorgente **per percorso** (`indice:nome`), con la guardia
> `rimessi === attesi.size` che si rifiuta. Il conto finale per metà — 59/59 e 51/51 — è la
> prova che nessun legame property⇄nodo è andato perso.

### Lo scambio sulle nove istanze

> **La trappola nota morde solo quando variante e testo si scrivono NELLA STESSA chiamata.**
> La nota dice «`setProperties` che cambia una VARIANTE azzera le property di testo»:
> scrivendo **solo** `Full Width At Xs` in una chiamata separata, etichette, `Has Icon`,
> `Is Link` e `Icon Type` sono sopravvissuti tutti e nove — verificato contro la cattura
> fatta prima.

> **E l'override di `wrap` non è sopravvissuto allo scambio**, che è quello che si vuole:
> provato riportando un'istanza a `=false`, `wrap` legge `HUG`, cioè segue il main. Non
> resta un forzante nascosto che renderebbe `=false` una bugia. (Il `resa: 390` letto
> nella stessa call era la rilettura stantia, non un residuo.)

### Esito

Resa **390 su tutti e nove** (kit 390), diff a blocchi a xs **17,14 %** e bottoni a
`12..401` in entrambi — **identico al risultato ottenuto con l'override**, che è la verifica
giusta di un cambio di portatore: *non deve muovere niente*. Cancello: 200/200 frame, quattro
somme di parte invariate alla cifra.

L'ancora sta ora nella **descrizione di tutti e due i set**, con i consumatori censiti e la
nota sulla BOOLEAN sostituita.

⚠ **Resta aperta** l'altra voce: queste quattro pagine **non usano `button-group/default`** —
il `.btn-container` è un FRAME grezzo e ogni bottone è avvolto in un altro FRAME grezzo che
porta il nome del componente.

## 27/08, terzo tempo — perché il portatore NON può stare sul contenitore

Due proposte dell'utente, tutte e due ragionevoli, tutte e due misurate prima di rispondere:
*«l'altra possibilità è creare delle varianti del contenitore, vedendo ovviamente se è sempre
quello»* e *«se è solo xs, forse converrebbe un component set a parte, perché in Figma mettere
un asse e usarlo solo su alcune varianti viene segnalato come errore»*.

### 1. «Se è sempre quello» — sì, ed è la premessa giusta

Sonda `scratchpad/sonda-btn-container-expand.mjs` (50 pagine × 414, per ogni
`[class*=btn-container]` conta i `.btn` e quanti portano `.btn-xs-expand`):

| schermata | contenitore | btn | con expand |
|---|---|---:|---:|
| form-01 | `btn-container btn-container-xs-center btn-container-flow` | 3 | 3 |
| form-privacy | idem | 3 | 3 |
| form-02 | idem | 1 | 1 |
| vol-01 | idem | 2 | 2 |
| conti | `btn-container btn-container-xs-center clearfix` | 2 | 2 *(resi 0)* |
| carte | idem | 2 | 2 *(resi 0)* |

**Contenitori misti: zero.** La classe è sempre su *tutti* i bottoni del contenitore, quindi
è davvero una proprietà del gruppo — la premessa regge.

### 2. Ma non è deducibile dalla classe del contenitore

La scorciatoia che stavo per prendere («è sempre `btn-container-xs-center`, quindi lo decide
la classe») è **falsa**: sei file portano `btn-container-xs-center` con **zero**
`btn-xs-expand` — `pills-light-wizard-01/02/03`, `cerca-risultati`, `a02`, `b02`. È una
scelta editoriale per contenitore, non una conseguenza della classe.

### 3. E il contenitore non può portarla comunque — questo è il fatto che decide

L'ipotesi economica era: `wrap` sempre `FILL` sulla main, e a decidere è il sizing
dell'**istanza**, che il contenitore controlla. Zero varianti nuove.

Provata, con la lettura in **chiamata pulita** (tre chiamate: scrivi, leggi, ripristina):

| | prima | istanza portata a `HUG` |
|---|---|---|
| `layoutSizingHorizontal` istanza | FILL | **HUG** |
| larghezza resa | 390 | **390** |
| `wrap` | FILL 388 | FILL 388 |

**Con `wrap` a `FILL`, l'istanza a `HUG` non hugga.** Il figlio `FILL` rende il vincolo
degenere e Figma tiene la larghezza. Quindi la distinzione **deve** stare dentro il
componente: un contenitore può decidere il sizing delle istanze nel proprio slot, ma non
raggiunge il `wrap` interno del bottone — e un componente non può impostare le *property* di
istanze che la pagina ha messo nel suo slot.

> **Una proprietà che è «del gruppo» nel kit non è per questo esprimibile sul gruppo in
> Figma.** Le due domande — *chi la decide* e *chi la può portare* — hanno risposte diverse, e
> solo la seconda è vincolata dal motore.

### 4. L'asse non introduce nessuna matrice incompleta

Verificato calcolando il prodotto cartesiano contro le varianti presenti:

| set | assi | varianti | possibili | mancanti | era già parziale? | ogni combinazione ha il gemello |
|---|---|---:|---:|---:|---|---|
| `button/default/on-light` | Size(2)×Type(2)×State(4)×FW(2) | 32 | 32 | **0** | no (era 16/16) | ✅ |
| `button/text/default` | Size(2)×Margin(2)×State(4)×IconPos(2)×FW(2) | 32 | 64 | 32 | **sì** (era 16/32) | ✅ |

`button/default/on-light` è **completo**, prima e dopo. `button/text/default` era **già**
parziale per costruzione — realizza solo le combinazioni che il codice usa, che è la pratica
dichiarata di questo file — e l'asse nuovo ne ha raddoppiato la forma **senza aggiungere
buchi relativi**: ogni combinazione preesistente ha il suo gemello `true`. La condizione «asse
usato solo su alcune varianti» non è stata introdotta da questa modifica.

### 5. Perché non un set a parte

Sarebbe la **famiglia parallela** che questo file scarta per una ragione economica scritta:
*«con N famiglie ogni fix dal kit si paga N volte»*. Un `button/…/expand` andrebbe tenuto
allineato a mano su colori, stati, ripple, focus ring e ogni futura correzione del bottone —
e non risolverebbe niente che l'asse non risolva, visto che la matrice è a posto.

### 6. Le varianti nuove non si vedevano — ed era un ritaglio, due tier più su (27/08)

Rilievo dell'utente: *«forse non le vedo le varianti perché clippate dal contenitore?»*. Sì, e
la catena aveva **due** anelli, entrambi introdotti dalla mia costruzione dell'asse.

**Primo anello — la cella della griglia.** I due set sono `layoutMode: 'GRID'`, 4 righe × 4
colonne, una variante per cella. `clone()` + `appendChild()` copia anche
`gridRowAnchorIndex`/`gridColumnAnchorIndex`: i 16 cloni sono finiti **nella stessa cella
della sorgente**, sovrapposti al pixel. Il conto delle celle uniche era 16 su 32 figli, e
nessuna delle mie verifiche lo guardava — erano tutte strutturali (numero di varianti,
riferimenti di property, sizing del `wrap`) o rese attraverso le istanze di pagina.

Rimedio: `gridRowCount = 8` (previo `resize` in altezza, perché le righe sono `FLEX 1` e in
una scatola `FIXED` otto righe si stringerebbero a 26px), poi
`figlio.setGridChildPosition(riga + 4, colonna)` — le `=false` restano nelle righe 0-3, le
`=true` vanno nelle 4-7, stessa colonna. Dopo: 32 celle uniche, zero sovrapposizioni
geometriche fra fratelli, zero nodi fuori dai bordi.

| | `button/default/on-light` | `button/text/default` |
|---|---|---|
| scatola | 675 × 363 → **675 × 670** | 674 × 363 → **674 × 670** |
| griglia | 4×4 → **8×4** | 4×4 → **8×4** |
| celle uniche | 16 → **32** | 16 → **32** |

**Secondo anello — il contenitore che ritaglia.** Sistemata la griglia, `on-light` continuava
a rendere **427** invece di 670, con 8 varianti a `absoluteRenderBounds === null`. Non era un
valore: quelle 8 avevano ogni campo identico ai gemelli `=false` che rendevano, e
`hover, FW=true`, di forma identica, rendeva. Il numero lo ha detto: il set sta a `y = 564`,
`564 + 427 = 991`, ed è **esattamente il fondo dell'antenato `corpo`**, che ha
`clipsContent: true`, è `HORIZONTAL`, e aveva `counterAxisSizingMode: 'FIXED'` a **491**
mentre il suo contenuto era già a **774**. Portato ad `AUTO`, `corpo` è passato a 798 e il set
rende 670 con tutte e 32 le varianti visibili.

`button/text/default` non aveva il difetto perché il suo `corpo` era già capiente — cioè la
stessa modifica ha prodotto due esiti opposti su due set gemelli, e il discriminante non stava
nei set.

**Gate d'igiene, che la crescita aveva sporcato.** Sulla page `Action` due sezioni sbordavano:
`Buttons` a **−558** (di cui 307 aggiunti da me) e `Links` a **−64**, preesistente. Portate
all'altezza del contenuto con `resizeWithoutConstraints`. Dopo: tre sezioni a `y = 0`, fila
unica, gutter **76** uniforme (la convenzione di questa page, non gli 80 di Foundations),
margini `[0,0,0,0]` su tutte e tre, zero sovrapposizioni, zero materiale sciolto.

**Cancello**: 200 frame su 200, quattro parti `ok: true`, zero stantie, zero sbordi, e le
quattro parti del dump **identiche riga per riga** a quelle in repo — checksum
**555.590,4052** prima e dopo. Aggiungere un asse a due delle famiglie più usate del file non
ha mosso un pixel.

⚠ E le due righe anomale dell'ultimo giro — `cerca-spedizioni — lg` a 100 e
`index · MyPoste — md` a 630 — sono rientrate da sole ai loro valori (4425,55 e 4280,64) senza
che nessuno abbia toccato quei frame. Erano un fotogramma di un file che qualcun altro stava
scrivendo: la scelta di **non** scriverle nella base era quella giusta.
