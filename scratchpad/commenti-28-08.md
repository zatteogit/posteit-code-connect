# I quattro commenti aperti del 27-28/08, letti e lavorati

Passo 0 eseguito col token in ambiente (`tools/gate/commenti.py`, mai su file tracciato).
Stato: **514 commenti · 379 radici (56 aperte) · 135 risposte**. Delle 56 aperte, la
maggioranza è storica (pin su nodi che non risolvono più); quelle **azionabili e recenti**
erano quattro, più una già risposta in giornata (gli stati `pressed`).

> **Il pin non dice di che cosa parla.** `client_meta` dà `node_id` + `node_offset`: due dei
> quattro cadevano su un `Container` di sezione largo 3900×23255. Si proietta il punto e si
> prende il **nodo più piccolo che lo contiene** — e in tutti e quattro i casi il bersaglio
> era a dieci livelli di distanza dall'ancora.

## 1-2. I due «sistemare» (28/08) — materiale sciolto sulla page `Asset`

I pin cadevano sul COMPONENT `payments-mastercard` e nel vuoto fra due nodi a `y ≈ 9800`.
Il censimento li ha uniti in un difetto solo, e il conto lo rende inequivocabile: sulla page
`Asset` ci sono **38 COMPONENT**, di cui **34 dentro la propria scheda** e **4 con
`parent: PAGE`** — esattamente i quattro che l'utente ha indicato. Due (`payments-bp`,
`payments-mastercard`) stavano a **(0,0)**, cioè sovrapposti all'origine del catalogo.

| nodo | prima | dopo |
|---|---|---|
| `payments-bp` · `payments-mastercard` | COMPONENT a (0,0); la loro scheda nel catalogo conteneva un'**anteprima duplicata** (FRAME 352×196 con lo **stesso `imageHash`**) | il main entra nella scheda al posto del doppione; scheda rinominata `… 96×64 (reso 48×32)` |
| `ico-cloud-assistenza-01 181x128` | scheda già formata ma `layoutMode: NONE`, padding 0, sciolta | auto-layout `VERTICAL`, padding 12, gap 12, depositata nella griglia |
| `ico-cloud-risparmia-tempo` | COMPONENT nudo a (2444, 9800) | scheda costruita sul modello di una sorella e depositata |

Consumatori verificati **prima** di spostare: `payments-bp` 1 istanza viva, `payments-mastercard`
0, `ico-cloud-risparmia-tempo` 2 (`media-wizard` su Section). Riparentare un COMPONENT non
tocca le sue istanze.

> **La convenzione del catalogo non si sceglie, si conta.** 34 schede su 38 hanno la stessa
> forma — FRAME `VERTICAL`, padding 12, gap 12, larghezza 376, il COMPONENT **alla misura
> naturale** più una didascalia `<nome>\n<W>×<H> · <formato> del kit (@2x …) — <pagine>` con
> lo stile `S:ac44660b…`. La didascalia della scheda nuova è stata **clonata** da una sorella,
> così porta stile, colore e sizing senza sceglierli.

> **Un'anteprima con lo stesso `imageHash` del main non è un'anteprima: è un doppione.** La
> guardia che ha autorizzato la sostituzione confronta gli hash e si rifiuta se divergono —
> senza, avrei potuto cancellare un'anteprima che mostrava un altro asset.

### E i conteggi dichiarati nelle didascalie erano stale su cinque sezioni su sei

Rigenerati dai nodi: `Card e pill` 25 → **34**, `Illustrazioni` 12 → **48**, `Pattern` 22 →
**15**, `Background` 14 → **12**; l'intestazione da «116 asset unici» a **«152 schede …
più 6 varianti di focus su 2 soggetti»**. La frase dice ora **che cosa** conta — schede, che è
la quantità derivabile — invece di «asset unici», che non lo è.

> **La guardia sul numero ha corretto me.** Il mio primo conteggio delle varianti di focus
> dava **4** contro le 6 che il titolo dichiara: contavo `[titolo, consegne]` per soggetto
> invece dei figli dei due frame `consegne`. Con `if (focus !== 6) throw` la scrittura si è
> fermata. *Una didascalia rigenerata da un conteggio sbagliato è peggio di una stale: sembra
> fresca.*

**Cancello**: 38 COMPONENT, **zero fuori dalla propria scheda**, **zero nodi sciolti** al primo
livello, zero sovrapposizioni nella griglia; e le 200 altezze **identiche alla cifra** sulle
quattro parti — i componenti toccati sono consumati su Containment e Section, non sui frame di
pagina.

## 3. «colore icona» (27/08, `cerca-risultati`) — e la classe si chiude a due casi

Il pin cadeva sul `wrap` di un `button/default Size=xs, Type=primary` nel blocco «risultati
correlati». Il `Vector` dell'icona `019a-plus-m` era legato a **`🎨 Illu_Cross/Nero`** — il
colore che l'icona remota si porta dietro — quindi **nero su fondo `#0047BB`**, con l'etichetta
bianca accanto. Il **main** lega correttamente `interaction/icon-on-fill`: era un legame
d'istanza divergente, la classe già chiusa il 26/08 su `profilo`.

> **Il predicato ovvio è troppo largo, e il primo censimento lo ha dimostrato.** «Nodo legato a
> una variabile REMOTA» accusa centinaia di nodi sani: le icone e le illustrazioni della
> library portano legittimamente i propri colori (`Poste Italiane`, `tgposte`, `Badge-80x80/*`,
> `PosteID abilitato a SPID`). Il predicato che discrimina aggiunge il **contesto**: un
> `VECTOR` legato a un colore di libreria **dentro un'istanza di `button/*` o `link/*`**, dove
> i nostri main legano sempre un token di ruolo locale.

Con quel predicato, sulle 200 bande: **497 vettori dentro bottoni e link, 2 sbagliati** — e
sono `cerca-risultati` a **xs e sm**, mentre md e lg erano già giuste. Riportati a
`interaction/icon-on-fill`.

> ⚠ **Il render legge il colore GREZZO di un paint legato** (trappola del 27/08): il grezzo è
> stato riscritto col valore risolto *prima* di rilegare, altrimenti l'API avrebbe mostrato il
> token giusto e il raster avrebbe continuato a dipingere nero.

## 4. «check posizionamento dots (vale per tutti)» + «autolayout?» (27/08) — misurato, non corretto

Sul nodo pinnato (`scheda-default — xs`) **non c'è niente da correggere**: il contenitore *è*
auto-layout (`HORIZONTAL`, `CENTER`, `FILL`), lo slot `Dots` ha `gap 16` come il
`margin: 0 8px` degli `li`, e la posa combacia col kit — primo puntino a **x 33** contro 33,
contenitore a **y 8043** contro 8043; resta **0,59px** di centratura verticale (il kit centra
un `li` da 9,19 con `margin-top: -4` sul `button`, Figma centra i 13,19).

**Ma «vale per tutti» è letteralmente il dato.** Censite le **50 istanze** di `carousel-dots`
sulle 200 bande, sono posate in **tre modi**:

| forma | n | dove |
|---|---|---|
| `ABSOLUTE` (fuori flusso) | **36** | `banner-campaign`, `scheda-default`, `a02` … |
| `AUTO`, gap 15 sul genitore | **6** | `home xs` ×2, `brand` ×4 |
| `AUTO`, gap 0 | **8** | `home` sm·md·lg, `index · MyPoste` ×4 |

E il kit non lascia margine: `ul.slick-dots` è **`position: absolute`** su `scheda-default` a
xs **e su `home` a tutte e quattro le bande** (misurato). Quindi le **14 in flusso occupano
24px che nel kit non esistono**, e sei di esse ne aggiungono altri 15.

⚠ **Non corretto in questo giro, di proposito.** `home`, `brand` e `index · MyPoste` sono
chiuse a Σ ≈ 0: se 39px di flusso in più non si vedono nel totale, **c'è una compensazione
altrove** — la firma dei due difetti che si annullano. Correggere la posa senza prima trovare
il compensatore sposterebbe tre schermate chiuse. È il prossimo giro, e la misura che lo apre
è già qui.

> **L'incoerenza fra bande della stessa pagina è il rilevatore che non chiede il kit**: su
> `home` i puntini stanno a gap 15 a xs e a gap 0 da sm. Una delle due è sbagliata per
> costruzione, e quale lo dice il kit — tutte e due.

## 4-bis. I puntini posati: la compensazione era dentro la riga, e vale 8px (28/08)

Ripreso il giro che il §4 aveva lasciato aperto di proposito. La domanda era «dove sta il
compensatore che rende `home`, `brand` e `index · MyPoste` a Σ ≈ 0 se i puntini in flusso
occupano 24px (39 con la coda del gap) che il kit non ha?». **Non c'era nessun compensatore
altrove: sta dentro la riga stessa**, e il difetto vero è dieci volte più piccolo di quanto la
voce lasciasse credere.

### La misura

Kit, dal DOM su `home`, `brand`, `myposte-index` alle quattro larghezze
(`tools/gate/sonda_dom.mjs`, protocollo fermo):

| | invariante | casi |
|---|---|---|
| posizione | `dots.y = slickList.y + slickList.h + **8**` | **14 su 14** |
| flusso | `rowSpace.h = slickList.h + **16**` | 14 su 14 |
| posizione CSS | `ul.slick-dots { position: absolute }` | sempre |

Da cui la regola senza numeri per banda: **`row.bottom = slickList.bottom + 24`**, quindi il
fondo dei puntini sta **16px sopra il fondo della riga** e i puntini **sbordano di 8**. I 24
sono `.slick-slider.slick-dotted { margin-bottom: 32 }` meno il `margin-bottom: -8` della lista.

### Perché il totale tornava

Le 14 istanze in flusso occupavano **esattamente** quei 24. Cioè il modello sbagliato metteva
la cosa giusta nel posto sbagliato: il blocco chiudeva al pixel (verificato blocco per blocco
su `home` — nove blocchi su nove, `y` e `h` identici al kit) e i puntini rendevano **8px più
in alto**. Le sei righe con `gap 15` non facevano eccezione: lì la *pista* è modellata senza il
padding del vendor, quindi 15 + 8 = 23 di scarto dalla scatola del frame, e lo scarto dal box
CSS resta 8.

### Fatto

14 istanze a `layoutPositioning: 'ABSOLUTE'`, vincolo **MAX**, `y = row.height − 16`, col
`paddingBottom` della riga aumentato di `gap + 24` per tenerla alla stessa altezza.

- **Ogni riga invariata**: `hPrima === hDopo` su 14 su 14, con la guardia che si rifiuta.
- **Ogni puntino spostato di +8 esatti**, e la `y` risultante combacia col kit: 14 su 14,
  residui ≤ 0,04 (float).
- **Cancello**: 200 frame su 200, `ok: true`, zero monche, zero stantie, zero sbordamenti;
  le quattro parti a **167 922,6424 · 130 124,0096 · 129 016,3335 · 128 527,4197 =
  555 590,4052**, la p0 confrontata **riga per riga** col baseline e identica.

La regola sta ora nella descrizione di `atom/carousel-dots`, con le **due** pose distinte
(campagna a −15 dal pannello, carosello a +8 dalla lista) e il perché non vanno in flusso.

> **«Manca il compensatore» e «il compensatore è dentro» portano a due lavori diversi, e la
> voce di backlog aveva scelto il primo.** Cercare fuori dal blocco 39px che non esistono è
> costato zero solo perché la prima cosa misurata è stata il blocco: nove blocchi su nove
> identici al kit dicono, in un passo, che la compensazione è interna. *Prima di cercare una
> compensazione altrove, chiudi il contenitore più piccolo che contiene il difetto.*

> **Un difetto che sta interamente dentro una scatola giusta non è piccolo: è invisibile a
> tutti e tre i cancelli numerici.** Le altezze non lo vedono (la riga è giusta), le fasce non
> lo vedono (i puntini non toccano i due bordi), il diff a blocchi lo annega
> nell'antialiasing. Lo vede solo il confronto della `y` con quella del kit — e per farlo
> bisogna sapere che cosa confrontare, che è ciò che l'invariante serve a stabilire.

> **Un `gap` che vale 15 su sei righe e 0 sulle altre otto non è una scelta: è la firma di due
> modelli.** L'incoerenza fra bande della stessa pagina (`home` a gap 15 a xs e 0 da sm) è
> quella che aveva aperto il caso il 28/08, e non chiedeva il kit. Il kit ha detto quale dei
> due fosse giusto: **nessuno dei due**.

⚠ **Aperta, e nominata dalla stessa misura**: la **pista `slick-list` è modellata in due modi**.
Otto righe la modellano come la scatola CSS (`padding 8/·/15/·`, `clipsContent: true`); sei —
`home xs` ×2 e tutte e quattro le bande di `brand` — la modellano **senza il padding del
vendor**, quindi 23px più corta, e **tre di quelle non ritagliano affatto** (`home xs` ×2,
`brand xs`) dove nel kit la `.slick-list` è uno dei due soli elementi che ritagliano. Costo:
le ombre delle card vengono tagliate dove il ritaglio c'è al box sbagliato, e i vetrini fuori
schermo sbordano dove non c'è. La correzione è a geometria invariata — padding 8/15 alla
pista, `paddingTop −8` e `paddingBottom −15` alla riga — ma **cambia il render** (il ritaglio
nasconde contenuto che oggi si vede), quindi va misurata prima la larghezza, che nelle sei è
modellata in un terzo modo ancora (`0/12/0/12` su brand contro `8/18/15/18` su myposte).

## 4-ter. «A me pare che qualche problemino coi dots ancora ci sia» (rilievo dell'utente, 28/08)

Aveva ragione su tutti e due i punti che ha nominato — **«1317 × 24»** e **«è ancorata in
alto»** — e nessuno dei due era fra le 14 istanze del §4-bis. Sono **22 nodi in più**, in due
famiglie distinte, e il mio censimento non li aveva visti **per il nome**.

| difetto | dove | n |
|---|---|---|
| `w 1317` in un genitore da **940**, `x −188,5` | le due varianti **`breakpoint=md`** di `banner-campaign` (main) | 14 istanze |
| `w 1317` in un genitore da **940** | `scheda-default — md`, contenuto di pagina | 1 |
| vincolo verticale **`MIN`** dove la regola è `MAX` | gli 8 caroselli comparison di `a02` e `scheda-default` | 8 |
| vincolo orizzontale `MIN` dove la larghezza è quella del genitore | gli stessi 8 | 8 |

> **Il selettore per nome ha trovato oggetti diversi — quinta volta in questo file, e stavolta
> l'ho commesso io mentre chiudevo un giro sullo stesso oggetto.** Il mio censimento cercava
> `^slick-dots`; questi otto si chiamano **`.atoms/carousel-dots (11 pagine: 11 card…)`**, cioè
> portano il nome del componente invece di quello dell'elemento del kit. Il predicato non ha
> fallito: ha risposto «35 nodi, tutti a posto». Rifatto con `/dots/i` sono **78**, e i 43 in
> più contengono tutti e otto i difetti.

> **E l'incoerenza fra fratelli li nominava tutti senza il kit.** Sei varianti su otto di
> `banner-campaign` hanno `x 0` e la larghezza del pannello, due no; `a02 — md` ha 940 e la
> sua gemella `scheda-default — md` 1317. *Due gemelli che divergono su un numero sono il
> rilevatore più economico che ci sia, e non chiede nessuna misura del kit.*

> **Un difetto di sola larghezza e uno di solo vincolo sono invisibili ai tre cancelli
> numerici insieme.** Le altezze non li vedono (i puntini sono `ABSOLUTE`), le fasce non li
> vedono (non toccano i due bordi), e il diff a blocchi li annega. A nominarli è stato
> qualcuno che **guardava il file**, con il numero della scatola sotto gli occhi.

**Fatto**: le due varianti `md` della main portate a `x 0, w 940` (14 istanze seguono), gli
otto di `a02`/`scheda-default` a `STRETCH/MAX` e quello di `scheda-default — md` a 940.

**Verifica finale, con il predicato largo**: **78 nodi `dots` sulle 200 bande, zero fuori
regola** — tutti `ABSOLUTE`, `x 0`, larghezza uguale al genitore, `STRETCH/MAX`. E i due
invarianti di posa convivono puliti, misurati come sbordo sotto il genitore: **8** per i
caroselli `slick-h-scroll` (la regola del §4-bis) e **39** per la campagna (15 sotto il
pannello + 24 di altezza). Nessun terzo valore.

**Cancello**: 200/200 frame, `ok: true` sulle quattro parti, zero monche, stantie e sbordi;
somme **167 922,6424 · 130 124,0096 · 129 016,3335 · 128 527,4197 = 555 590,4052**, identiche
alla cifra.
