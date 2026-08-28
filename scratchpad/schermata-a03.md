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

## Che cosa resta

Dopo il giro, le regioni in testa hanno **inchiostro coincidente in orizzontale**: la prima
riga della tabella dà `102..255` su entrambi i lati (era 102..224), il sottotitolo `99..395`,
la cella destra `580..649` contro `580..648`. Resta uno **scarto verticale di 2-3px** dentro
la riga della tabella (kit 398..411, Figma 400..414), da misurare contro il centraggio
verticale del `.advantage-detail-spec` (`min-height: 46`, `align-items: center`, padding 8/4).

⚠ Il giro non è chiuso: `a03` resta `🔄` finché quel residuo non è nominato e le quattro
bande non sono lette regione per regione.
