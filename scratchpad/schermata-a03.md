# Schermata `a03` — tabella offerta, 25/08

`a03` partiva già a Σ **0**: **2368 · 1850 · 2048,1875 · 2151** coincidono
con il kit alle quattro bande. Il turno è quindi stato un cancello visivo e di
contenuto, non una correzione delle altezze.

## Difetti locali corretti

- la CTA secondaria mostrava il placeholder `Button` a sm, md e lg; le tre
  istanze ora dicono `Acquista con operatore`, come il kit e come l'istanza xs;
- il titolo `L'offerta` era centrato a xs, mentre il markup usa
  `text-left text-sm-center`: corretto l'override della sola istanza xs;
- nel corpo mancavano colore blu e sottolineatura di `Poste Delivery Web`,
  `servizi Instant` e `Cerca Spedizioni`; ripreso lo stesso trattamento inline
  già usato dalle istanze corrette della famiglia, senza cambiare i testi o i
  componenti condivisi;
- a xs il simbolo `€` del prezzo era tagliato: il label `A partire da` aveva
  conservato una larghezza `FILL` stantia di **276px** invece dei **261px**
  disponibili. Il gruppo prezzo finiva a x=401 oltre il bordo interno x=386;
  riconciliato il solo consumer xs, ora finisce esattamente a **x=386**.

## Verifica geometrica

La misura browser a md è stata confrontata nodo per nodo con Figma. Le coordinate
coincidono per `L'offerta` (**y 706,1875**), `Convenienza e velocità`
(**774,1875**), primo paragrafo (**812,1875**), `Anche online`
(**908,1875**), secondo paragrafo (**946,1875**) e
`Restituzione gratuita e Monitoraggio` (**1114,1875**). Anche le liste hanno lo
stesso box: il testo Figma parte 4px dentro il `li` alto 32/56px del kit.

| banda | kit | Figma | delta |
|---|---:|---:|---:|
| xs · 414 | 2368 | 2368 | 0 |
| sm · 768 | 1850 | 1850 | 0 |
| md · 1024 | 2048,1875 | 2048,1875 | 0 |
| lg · 1334 | 2151 | 2151 | 0 |

## Cancello

- confronto visivo eseguito a 414, 768, 1024 e 1334;
- CTA, allineamento responsive e link inline coincidono col kit;
- audit globale: **50/50** tavole, **200/200** frame responsive, nessuna tavola
  incompleta e nessun frame fuori bordo; somma live **564881,47**;
- il logo `Crescere sostenibili` resta il segnaposto dichiarato del master
  Footer (`logo assente in library`), comune a 196 istanze e non specifico di
  `a03`;
- il back-to-top che compare nello scatto xs è uno stato runtime `position:fixed`
  attivato dallo scroll della cattura e non entra nella geometria della tavola;
- `a03` è chiusa a Σ **0**.

La riconciliazione finale del dump ha inoltre trovato un cambio live non ancora
registrato su `milano-cortina`: **+26px** a xs e **+26px** a sm. Il cache locale e
la tavola di stato sono stati riallineati; quella schermata torna prima fra le
aperte con Σ **52**.

---

# Il cancello visivo (28/08)

Frame: `12627:27546` xs · `12627:27490` sm · `12627:27434` md · `12598:559` lg.
Kit **2368 · 1850 · 2048,1875 · 2151**, Figma identica: Σ **0** sui numeri.

Blocchi 8×8 (soglia 24) **4,60 / 3,84 / 4,78 / 5,07 %** → lg **4,64 %** dopo il giro.
**200 altezze identiche alla cifra** (555 590,4052) dopo ognuno degli interventi.

⚠ **Passo 0 non eseguibile**: `FIGMA_TOKEN` non è in ambiente in questa sessione.

## Che cosa ha trovato il gate

### 1. L'onda del multiwrap (chiusa, e vale per 10 pagine)

Il bordo fra il bianco e il blocco cyan è **curvo nel kit e dritto in Figma**: 80 nodi su 10
pagine, otto delle quali chiuse. Dettaglio in
[`onde-multiwrap-pattern.md`](onde-multiwrap-pattern.md).

### 2. Il titolo con il margine dentro l'interlinea (chiusa, a03–a06)

`content-heading` era **24/44 senza stile** (28/50 a lg) dove il kit dà 24/36 + `margin-bottom: 8`.
16 nodi corretti con `component/section/heading` + `paddingBottom: 8`. Stesso diario.

### 3. La tabella: tre difetti, tutti misurati dal kit

**Fatti del kit da non ri-derivare** (`#content-abstract .abstract-advantage.abstract-advantage-list`):

| | valore |
|---|---|
| `.advantage-detail-spec` | **46 · 59 · 50** di altezza, **identici alle quattro bande**; `min-height: 46` (`core.css:8822`) |
| `.abstract-advantage-list-item` | **16/24 a xs**, **20/24 da sm** (`core.css:8826`, e `:13004` sotto 768), peso 400 |
| `.previous-offer` | **16/24 a tutte le bande**, larghezza 44,5 |
| `.price-detail.text-emphasis` | **`#0047bb`** (`core.css:444`, `!important`) |
| `.btn.btn-responsive` | **36 (14/30) a xs·sm**, **52 (16/46) a md·lg**; larghezze 169,6 e 258,9 |

**a. Il prezzo era nero.** `.text-emphasis` è una utility **opzionale**: 6 `.price-detail` su
13 la portano. Fra le concept, `a03` e `a06` sì, `a01`/`b01`/`b03` no — quindi il carrier è
un asse, non un valore. Aggiunto **`color = default | accent`** a
`.building-blocks/advantage-detail-spec/riga` realizzando **solo la combinazione che il
codice usa** (`type=price, color=accent`), che è la pratica dichiarata del file. I tre TEXT
`Units`/`Cents`/`Currency` legano `color/text/accent`.

> **I consumatori del tipo `price` sono due, e il kit li separa**: `a03` (accent) e `b03`
> (default). Un asse su due consumatori si giustifica proprio perché *discrimina*: con un
> override sarebbe stato invisibile a ogni censimento.

**b. Le celle erano 16/24 a tutte le bande.** Creata
`component/abstract/advantage/spec/font-size` (**16 · 20 · 20 · 20**) e lo stile
**`component/abstract/advantage/spec-item`**, applicato a `servizio` e `prezzo` delle
quattro varianti. Dopo: 16/24 a xs e 20/24 da sm su `a03` **e** `b03`, righe **46 / 59 / 50**
come il kit, pagine invariate.

> ⚠ **Non è `body/large`**, che è 20/**28**: qui l'interlinea resta 24 mentre il corpo
> cambia, e per questo serve uno stile proprio. È la stessa ragione scritta nella descrizione
> del fratello `component/abstract/advantage/list-item` — che però modella `.list-check`,
> **un altro elemento**, con un'altra rampa (16 fino a md, pop a lg). *Due stili con nomi
> vicini e ancore diverse non si riusano l'uno per l'altro.*

**c. Il prezzo barrato era 14/24** (`component/form/label`) dove il kit dà **16/24**: portato
a `body/medium/regular`, larghezza da 39 a **45** contro i 44,5 del kit, `STRIKETHROUGH`
conservato.

### 4. Il secondo CTA era `.btn-xs`

Il kit dà a **tutti e due** i bottoni `.btn.btn-responsive` — 36 a xs·sm e **52 da md**. In
Figma il primario segue la rampa e il secondario era `Size=xs` su tutte e otto le bande di
`a03` e `b03`. Portato a `default` a md e lg: 52 di altezza, 16/46, larghezze **170** e
**259** contro 169,6 e 258,9 del kit. Le pagine non si muovono, perché nel `btn-container`
i due bottoni sono affiancati e l'altezza della riga era già 52.

### 5. Il `<br>` della nota

`<p class="fs-small mt-4">` porta un `<br>` esplicito. Messo come **`U+2028`** (LINE
SEPARATOR, non `\n`, che farebbe scattare il `paragraphSpacing` dello stile) su `a03` e
`b03` × 4 bande: altezze **60 · 40 · 40 · 40** su a03 e 36 su b03, identiche prima e dopo —
cambia solo *dove* la riga va a capo.

## 6. Il residuo verticale: la fetta di `min-height` sta SOTTO, non intorno

Misurato il kit dal DOM (`.advantage-detail-spec` e il suo primo figlio, quattro larghezze):

| banda | riga 1 | riga 2 | riga prezzo |
|---|---|---|---|
| xs 414 | y 502 h 46 · flex y **510** h 24 | y 548 h 59 · flex y **556** h 42 | y 607 h 50 · flex y **615** h 34 |
| sm 768 | 250 / **258** | 296 / **304** | 355 / **363** |
| md 1024 | 310,19 / **318,19** | 356,19 / **364,19** | 415,19 / **423,19** |
| lg 1334 | 385 / **393** | 431 / **439** | 490 / **498** |

Il flex interno parte **sempre** a `riga.y + 8`, cioè subito dopo il `padding-top`, e dentro
di lui `align-items: center` centra il testo. Quindi il testo del kit sta a `+8` sulla riga a
una riga sola, a `+17` su quella a due (24 centrato in 42) e a `+13` sulla riga prezzo (24 in
34). La riga misura 46 **compreso** il `border-bottom` di 1px, perché è border-box.

In Figma la riga era `counterAxisAlignItems: CENTER` con padding **8/8**: il `minHeight: 46`
spingeva la scatola a 46 e Figma **spartiva** i 5px di slack fra sopra e sotto, portando il
testo a `+10,5`. La correzione non tocca l'allineamento — che per le altre due righe è giusto,
perché lì il centraggio è quello del flex interno — ma il **padding**: `paddingBottom: 13` sulla
sola `type=1-row`, così il totale resta `8 + 24 + 13 + 1(stroke) = 46` e lo slack cade tutto
sotto, come nel `display: block` del kit.

⚠ Il primo tentativo, `paddingBottom: 14`, ha dato **47**: con `strokesIncludedInLayout: true`
lo stroke di 1px **si somma** alla scatola. Il conto da fare è `pt + contenuto + pb + stroke`.

**Dopo**, righe e testi su `a03` **e** `b03`, quattro bande, in call pulita:

    a03 xs  1-row 502/510 · 2-row 548/565 · price 607/620
    a03 sm  1-row 250/258 · 2-row 296/313 · price 355/368
    a03 md  1-row 310,19/318,19 · 2-row 356,19/373,19 · price 415,19/428,19
    a03 lg  1-row 385/393  · 2-row 431/448  · price 490/503

cioè il kit alla cifra a tutte e quattro le bande, su tutti e due i consumatori.

> ⚠ **La prima verifica diceva `+2,5` su b03 a xs·sm·md, e non era vero.** Era stata letta
> nella chiamata subito dopo quella che aveva riparato: `absoluteBoundingBox` non era ancora
> stato ricalcolato. Riletta una chiamata più tardi, senza scrivere niente in mezzo, dà `+8`
> su tutte e quattro. *Dopo una correzione la verifica va fatta in una chiamata SUCCESSIVA a
> quella che ripara* — la stessa regola già pagata su `vol-01`, qui dal lato di un falso
> positivo invece che di un falso negativo.

## 7. Il filetto della tabella: un token col valore giusto e il ruolo sbagliato

Campionando il pixel del filetto fra riga 2 e riga prezzo (x 200, y 430 a lg):

| | kit | Figma |
|---|---|---|
| a03 | `rgb(198,198,201)` = **#C6C6C9** | `rgb(26,28,30)` ✗ |

Lo stroke era legato a **`color/interaction/default/border/neutral`** (#1A1C1E), cioè un token
con il ruolo di *bordo interattivo*. L'ancora vera è l'utility `border-xs-bottom
border-sm-bottom` (`scheda-concept-a03-tabella.shtml:104` e `:116`) → `1px solid #c6c6c9`
(`core.css:2575`), e il token giusto **esisteva già**:
`component/advantage-detail-spec/border-color`, alias di `color/gray/80`.

**Ma i due consumatori vogliono due colori diversi**, e non è un difetto: `core.css:2599-2604`
dà `.mode-light .border-xs-bottom { border-color: #1a1c1e !important }`, e `b03` è
`concept-b … mode-light` (`scheda-concept-b03-tabella.shtml:66`) mentre `a03` non ha nessuna
classe di modo. Misurato dal DOM a 1334: a03 `rgb(198,198,201)`, b03 `rgb(26,28,30)`, **stesso
markup riga per riga**.

Fatto: la main torna al caso base (`border-color`, #C6C6C9) e le **8 righe bordate di b03**
(2 righe × 4 bande) portano l'override sul gemello nuovo
**`component/advantage-detail-spec/border-color-mode-light`** (alias di `color/black/10`),
con l'ancora e la ragione in descrizione. Censimento sui 200 frame: **24 istanze del set, 12 su
a03 e 12 su b03, zero altrove**, tutte col legame giusto.

> **Non si porta con la collection `Theme`, e il conto lo dice in una riga.** Nel kit gli stati
> sono **tre** — nessuna classe (#C6C6C9), `.mode-light` (#1A1C1E), `.mode-dark` (#C6C6C9, la
> regola non lo tocca) — e `Theme` ne ha **due**. Il modo `light` di Figma copre sia «nessuna
> classe» sia `.mode-light`: per il TESTO i due coincidono (#1A1C1E in entrambi) e per il
> BORDO no. *Una collection di tema non è un carrier universale del tema: lo è finché i suoi
> modi partizionano gli stati che il kit distingue davvero.*

> **Il carrier è l'ISTANZA perché a discriminare è una classe sull'ANTENATO.** È la forma già
> usata per `content-pattern`: main per il meccanismo (il filetto c'è, il caso base è quello
> del kit), istanza per la scelta. E la main porta il **caso base**, non la maggioranza: qui i
> consumatori sono uno e uno, e a rompere la parità è la cascata — `#C6C6C9` è la regola,
> `.mode-light` è la sovrascrittura.

## 8. Esito

Altezze **2368 · 1850 · 2048,1875 · 2151** — il kit alla cifra, **Σ 0**.
Cancello delle 200 altezze: quattro parti identiche al baseline
(167 922,6424 · 130 124,0096 · 129 016,3335 · 128 527,4197 = **555 590,4052**), zero sbordi.
*Nessuna delle correzioni di questo giro ha mosso un pixel*: la prima era una
**distribuzione** dentro una scatola già giusta, la seconda un colore.

Diff a blocchi 8×8: **12,69 / 8,96 / 9,48 / 8,37 % → 12,05 / 8,50 / 9,07 / 8,06 %**.

Regioni lette una per una, a tutte e quattro le bande. Le tre righe della tabella minimizzano
ora a `dx=0, dy=0` (diff medio 6,9 / 10,5 / 9,6); le quattro regioni più calde di lg
minimizzano a `dy=+1` con la differenza che crolla da 16÷22 a 4÷6, cioè rasterizzazione.

**Residui dichiarati, nessuno di questa schermata:**

- il marchio **«Crescere sostenibili»** è il grigio **deliberato** (deprecato, 26/08) — 114
  blocchi su 1819 a xs, cioè il 6 % da solo;
- il **marchio del footer a xs** rende inchiostro **117 contro i 124 del kit** (misurato:
  148..264 contro 145..268) — voce aperta dal 21/08 **su tutte e 50 le pagine**;
- il resto è antialiasing: il kit rasterizza in **sub-pixel** (frange colorate), Figma in
  **scala di grigi**, e su una banda stretta e densa di testo la percentuale parte alta per
  costruzione.
