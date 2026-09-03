# I gusci vuoti col nome di un componente (03/09)

Rilievo dell'utente: *«Vedo dei problemi su myposte index, prendi appuntamento, e
sulle trendy della hp.»* Tutte e tre le segnalazioni sono la stessa classe, e la
misura ne ha trovata una quarta che nessuno aveva ancora visto.

## Che cosa sono

Un **FRAME senza figli che porta il nome di un componente vivo**, alla scatola
esatta che la card avrebbe da istanza. Ne sono stati censiti **37**, in due
generazioni di nomi:

| classe | n | schermate | ha fill? |
|---|---:|---|---|
| `card-trendy-stretch` | 8 | `home` ×4 bande × 2 card | sì (`#e2e2e6` / `#00297a`) |
| `card-bg-config-01-stretch` | 8 | `index` (myposte) ×4 × 2 slide | no |
| `card-bg-config-01` | 4 | `index` ×4 | no |
| `card-appointment-consultant` | 4 | `appuntamenti-home` ×4 | no |
| `card-bg-stretch` | 3 | `scheda-default` xs·sm·md | no |
| `button-group/default` | 4 | `home` ×4 | no |
| `button/text/default` | 5 | `a02` ×3, `scheda-default` ×2 | no |
| `bg/stretch` | 1 | `scheda-default` lg | no |

Gli id delle prime cinque classi sono un **blocco contiguo**
`18431:117530…117557`: 28 nodi nati insieme, cioè un evento unico.

> ⚠ **Le ultime tre classi portano il nome nello schema VECCHIO, con lo slash**
> (`bg/stretch`, `button-group/default`, `button/text/default`), e il predicato
> «nome di un componente vivo» non le vede: quei nomi nel file non esistono più.
> È la regola già scritta il 02/09 — *ogni rinomina di famiglia lascia dietro i
> grezzi col nome vecchio* — e stavolta l'ha nominata un caso concreto: a lg
> `scheda-default` ha lo stesso guscio delle altre tre bande, e il censimento
> lo dava a 3 su 4 invece che a 4 su 4. **Un censimento per nome misura i nomi
> di oggi**; i nomi storici stanno nel diario, e vanno cercati anche quelli.

Stato di partenza (l'undo): [`stato-partenza.tsv`](stato-partenza.tsv).

## Perché nessun cancello li vedeva

- **Le 204 altezze**: la scatola del guscio è quella giusta al centesimo — su
  `home` 390×518,62 · 348×525,54 · 458×545,69 · 558×620 contro i
  518,61 · 525,53 · 545,69 · 620 del kit. È l'**alibi perfetto** già pagato tre
  volte in questo progetto (blocco 2 di `landing`, la riga di `card-picture`, il
  footer di `milano-cortina`), stavolta in forma pura: il contenitore non è
  congelato al totale giusto, *è* il totale giusto e basta.
- **Il censimento dei gusci vuoti del 26/08** (che aveva chiuso la classe a zero)
  ha come predicato «FRAME visibile, 0 figli, **senza fill**, senza stroke,
  >8×8»: gli otto di `home` hanno il fondo della card e sono fuori per
  costruzione. Gli altri 19 il predicato li prenderebbe — quindi sono nati dopo.
- **Il censimento dei componenti scollegati del 02/09** («59 grezzi → 0»)
  guardava le **page di libreria**. Questi vivono sulle pagine d'esempio.

> **Il predicato che li trova non è nessuno dei due: è «FRAME senza figli col
> nome di un componente vivo».** Il primo chiede l'assenza di vernice, il secondo
> il perimetro sbagliato. Ogni volta che una classe chiusa ricompare, il
> sospettato è il predicato che l'ha chiusa — e qui i predicati erano due, e
> sbagliavano in due modi diversi.

## Il giro su `home` (trendy)

Il main `card-trendy-stretch` è **sano e completo**: `theme = light | dark`,
property `heading` e `p`, sfondo per tema (due `imageHash`), CTA di default
`building-block-button-default-on-intro` `Size=xs` con l'icona in testa e
l'etichetta «Scopri l'offerta» — cioè il kit. Non c'era niente da costruire:
solo da istanziare.

Ricetta, per ogni guscio: si legge `layoutSizing`, indice e fill; si crea
l'istanza della variante che il fill dichiara (`#00297a` → dark); si inserisce
all'indice, si rimuove il guscio, si rimette il sizing; si scrivono `heading` e
`p` dal kit.

**Esito: otto istanze su otto alla scatola del kit, gate a delta zero** — le
quattro parti identiche alla cifra (168 658,6424 · 131 318,0096 · 130 040,3335 ·
129 861,4197 = **559 878,4052**), zero stantie, zero sbordi.

> **L'altezza è uscita da sé.** Nessun numero scritto: `HUG` verticale
> sull'istanza produce 620 a lg, 545,69 a md, 525,54 a sm — il kit al centesimo.
> È la verifica più forte che il modello sia fedele, e vale più del gate: un
> totale si azzecca col valore sbagliato, tre altezze naturali diverse per banda
> no.

Testi del kit (`cards-trendy-02.html` e `-03.html`, `home.shtml:366-369`):

| | light (02) | dark (03) |
|---|---|---|
| titolo | Poste Delivery Web | Nuova Postepay Digital |
| corpo | Spedire con noi è più conveniente. A partire da 5,90 €. Scopri le nuove tariffe nazionali per spedire online anche da casa. | **Puè** essere tua in pochi click. Gratis. E se hai SPID è ancora più facile e veloce! |

⚠ Il «Puè» è un **refuso del kit** (`Pu&egrave;` dove serve `Pu&ograve;`),
riprodotto per fedeltà e segnalato in `CENSIMENTO.md`.

## Il giro su `index` (myposte-index)

Dodici card: 8 `card-bg-config-01-stretch` (le due slide del carosello «In
evidenza», `cards-bg-03.html`) e 4 `card-bg-config-01` («Profilo finanziario»,
`cards-bg-04.html`). I due main sono sani, con `heading` come property TEXT e
il paragrafo come TEXT dentro il frame `p`.

**La variante `breakpoint` si sceglie dalla BANDA DEL FRAME, non dalla larghezza
della card.** A lg la card del carosello è larga 558 e la variante `lg` del main
1135: a divergere non è la banda ma il contenitore. Quello che le varianti
portano è il **padding-right, cioè la banda dell'immagine**, e quello sì cambia
col breakpoint — misurato dal DOM: stretch `16/16/160/16 · 24/240/24/24 ·
24/**180**/24/24 · 24/240/24/24`, bg-04 `16/16/160/16 · 24/**240**/24/24 ·
24/280/24/24 · 24/280/24/24`.

Esito, dopo aver scritto i testi del kit: **363 · 363 · 368** a xs,
**188 · 188 · 208** a sm, **210 · 210 · 184** a md, **188 · 188 · 184** a lg —
il kit alla cifra su tutte e dodici.

> **Il +24 della prima lettura era CONTENUTO, non modello.** Appena create, le
> `bg-config-01` uscivano 208 a lg contro i 184 del kit: il paragrafo di default
> è più lungo di quello della pagina e andava su tre righe invece di due. Scritto
> il testo, l'altezza è scesa da sé. *Prima di ritarare una scatola appena
> ricomposta, mettici dentro il contenuto vero.*

> **Nello slot `Bottoni` c'erano DUE bottoni, e uno era il default mai autorato**
> (`building-block-button-solid Size=default Type=primary`, 130×52) accanto al
> `building-block-link` che il kit chiede (`.btn.btn-xs.btn-default.btn-link`).
> È la firma già vista tre volte — su `Card/picture` che lo *sovrascrive*, su
> `simple/default` che lo *subisce*: qui nessuno aveva mai autorato, e il
> secondo bottone sborda senza muovere l'altezza perché la riga hugga sul più
> basso.

## Il giro su `appuntamenti-home`

Quattro card `card-appointment-consultant` (`cards-default-appuntamento-consulente.html`).
Il main è un **COMPONENT unico**, completo, e porta già come default i testi del
kit (`label` «Con il tuo consulente», `heading` «Mario Francesco Rossini»,
`address` «Via Regina Margherita 10, 00055 Ladispoli (RM)»). Non c'era niente da
scrivere: solo da istanziare e spegnere il secondo bottone di default.

**267 · 275 · 275 · 275**, il kit alla cifra — e il padding responsive (16 a xs,
24 da sm) arriva da una **variabile per modo**, senza varianti di breakpoint.

## La chiusura: nove falsi positivi e quattro difetti veri

Applicando il filtro sulla **resa effettiva** — nodo e antenati visibili — i
gusci rimasti si dividono in due:

| | n | esito |
|---|---:|---|
| `button-group/default` (home) · `button/text/default` (a02, scheda-default) | **9** | **spenti** (`visible: false`, `absoluteRenderBounds: null`) — sono contenuto **opzionale del main** che il consumatore non usa, e nel kit `cards-bg-00.html` non ha né paragrafo né CTA. Falsi positivi. |
| `card-bg-stretch` / `bg/stretch` (scheda-default) | **4** | **rendono**: sono l'ultimo difetto vero |

> **Terza volta oggi che il predicato deve filtrare sulla resa.** I neri puri
> erano 28 e sono uno; i gusci col nome di un componente erano 37 e i difetti
> veri 28. *Un predicato che non filtra su ciò che rende conta il materiale
> morto insieme a quello vivo* — e qui il materiale morto era il modello giusto
> (main per il meccanismo, istanza per la scelta).

### `scheda-default`: la card «Aiutaci a migliorare»

Il set `card-bg-stretch` ha due varianti (`xs`, `sm`) e modella `cards-bg-02`
(lista di link); il contenuto di questa pagina è `cards-bg-01.html` — heading +
`h3.mt-2.mt-sm-4` + `p` + CTA `.btn-xs.btn-primary` — e va nello **SLOT
`Corpo`**, aggiunto alla famiglia il 21/08 proprio per questo.

Quattro difetti trovati costruendo, e **tre erano nel main**:

- lo **slot stava prima dell'heading** nell'ordine dei figli: nel kit il corpo
  viene dopo. L'ordine dei figli non è sovrascrivibile in un'istanza, quindi la
  correzione è nel main.
- la variante `sm` aveva `padding 24/**0**/24/24` dove il kit dà **24/24/160/24**
  (il 160 è la banda dell'immagine) e `gap 0` dove il kit dà **32** (il `mt-sm-4`
  di 24 più il margine dell'`h2`).
- l'heading vestiva **`heading/small` (20/30)** dove `h2.cards-text-heading` è
  l'`h2` base, **24/36**: valeva 6px per card.
- il morsetto `minWidth 471 / maxWidth 472` sull'istanza, ereditato dalla
  variante — la classe già nota: si azzera, e la card passa da 471 a 380,17.

Il quarto era di composizione: il `.btn` porta `margin: 8px 0`, quindi il footer
ha **8 sopra e 8 sotto**, e il secondo mancava.

**Esito: 390×330 · 286×478 · 310,41×454 · 380,17×454** contro il kit
390×330 · 286×478 · 310,72×454 · 380,16×454 — e il gate resta identico alla
cifra su tutte e quattro le parti, perché la card sta in una colonna equalizzata
`FILL`.

> **La scomposizione contro il kit ha nominato le due cause a colpo sicuro.** A
> xs la card usciva 316 contro 330: heading 38 invece di 36 (+2 dal lato
> sbagliato) e 8 mancanti in fondo. `316 + 6 (heading a 24/36) + 8 (margine del
> btn) = 330`, alla cifra. *Un residuo di 14 che si scompone in 6 + 8 con due
> ancore nel CSS non è un residuo: sono due difetti.*

## Aperte

- `scheda-default`: ~~4 `card-bg-stretch`~~ **chiuse** (`cards-bg-01.html`) — il set ha due sole
  varianti (`xs`, `sm`) e modella `cards-bg-02` (lista di link), quindi il
  contenuto di questa pagina va nello **SLOT `Corpo`**: titolo, sottotitolo
  `h3.mt-2.mt-sm-4`, paragrafo, CTA `.btn-xs.btn-primary` «Partecipo».
  Kit: 390×330 · 286×478 · 310,72×454 · 380,16×454
- ~~`home` e `a02`: 9 gusci di bottone~~ **falsi positivi, sono spenti**
- ⚠ a **md** la variante `sm` porta `padding-bottom: 160` dove il kit dà **150**:
  il set non ha una variante `md`. Dichiarato, non corretto.
- ⚠ il `wrap` della card non sottrae il bordo di 1px per lato (`panel` 380,16 e
  `panel-wrap` 378,16 nel kit): vale ~2px in larghezza, e chiede la ricetta della
  superficie sul nodo che porta il padding.
- il soggetto delle trendy è lo **stesso segnaposto** sui due temi
  (`654dbe96`), mentre il kit dà `cards-trendy-02.png` e `-03.png`: cascata
  degli asset, da percorrere
- l'etichetta di default della CTA usa l'apostrofo tipografico `’` dove il kit
  ne ha uno dritto

## Le icone nere (terza segnalazione dell'utente)

Censimento dei `VECTOR` sui 204 frame, in due popolazioni: **nero puro senza
legame** e **legato a `🎨 Illu_Cross/Nero`** — la variabile della library
illustrazioni, `#1a1a1a`, remota.

> **Filtrando su ciò che RENDE davvero (nodo e antenati visibili) i neri puri
> scendono da 28 a UNO.** Gli altri 27 stanno tutti dentro
> `dettaglio/000a-placeholder-c` — l'icona segnaposto — dentro `link-lever`,
> dove `icon-wrap` è **spento** e cablato alla property `Has icon` (default
> `false`): il main è corretto e nel kit `.link-lever` in produzione non ha
> nessuna icona (l'icona esiste solo nella galleria). *Un predicato che non
> filtra sulla resa conta il materiale morto insieme a quello vivo.*

**Il difetto vero era nei MAIN, non nelle istanze**: ~85 vettori su 20 famiglie
legavano il colore che l'icona remota si porta, invece del token di ruolo.
Correggendo il main, ogni istanza che non lo sovrascrive segue.

**La ricetta viene dal kit**: `a svg { fill: #0047bb; color: #0047bb }`
(`core.css:149`), più `.icon.icon-black svg` → `#1a1c1e` e `.icon.icon-blue svg`
→ `#0047bb`. Cioè **l'svg segue `currentColor`**, e in Figma l'icona prende il
token **gemello** di quello del testo che le sta accanto:

| token del testo | token dell'icona |
|---|---|
| `color/interaction/default/label/enabled` | `color/interaction/default/icon/enabled` |
| `interaction/label-on-fill` | `interaction/icon-on-fill` |
| `interaction/label` · `text` | `interaction/icon` |
| `color/text/accent` | `color/interaction/default/icon/enabled` |
| `color/neutral/10` | `color/interaction/default/icon/neutral` |

**55 vettori rilegati** su Card, Containment, Feedback, Overlay, Navigation e
Section; gate parte 0 identica alla cifra (un colore non impagina). Saltati e
dichiarati: `card-wizard` ×4 (è `.Asset/Cross/Matita`, un'illustrazione, che il
colore se lo porta per contratto) e `box-message-rack-file` ×1 (il testo accanto
non ha token).

⚠ **Residuo dichiarato: le icone SCAMBIATE dal consumatore.** Dove la pagina
cambia l'icona con `INSTANCE_SWAP`, il componente remoto nuovo arriva col
proprio `Illu_Cross/Nero` e il legame del main non lo raggiunge — il nodo è un
altro. Su `index` sono 20, tutte dentro `card-service`. E lì **il kit rende
davvero nero**: `.icon.icon-round` non è né `.icon-black` né dentro un `<a>`,
quindi cade sul nero dell'user agent (difetto del kit n. 27, già registrato).
La differenza fra `#000000`, `#1a1a1a` e il `#1A1C1E` del token è invisibile;
il modello onesto è il token di ruolo.
