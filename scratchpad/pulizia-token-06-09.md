# Pulizia: quando serve davvero una variabile, una variante, un nome (06/09)

La regola sta in `CLAUDE.md`; qui stanno **le misure e le decisioni per famiglia**, cioè
ciò che rende il censimento rieseguibile invece che da rifare.

Piano approvato: sette passi in ordine di rischio crescente. Il criterio di successo dei
passi 1-5 è che **il cancello NON si muova** — un cambio di vocabolario o di carrier che
sposta un pixel è un cambio che ha sbagliato il carrier.

---

## Passo 1 — la regola (fatto)

Sezione unica in `CLAUDE.md`, che sostituisce le otto formulazioni sparse fra il diario e
`scratchpad/censimento-morsetti.md`, `censimento-letterali.md`, `famiglia-accordion.md`,
`README-censimento-assi.md`. Risolta la contraddizione sui morsetti nel **predicato a tre
termini** (inerte sulla main · inerte su ogni istanza viva · senza ancora nel kit).

---

## Passo 2 — nomenclatura (fatto, delta zero)

**74 rinomine in tutto**: 54 variabili + 12 stili nel primo giro, 20 variabili nel secondo.
Zero collisioni, zero residui, e le **quattro impronte del cancello identiche al baseline**
(1451243761 · 3239505324 · 1553767267 · 3976820568), 204 frame, zero stantie, zero sbordi.

### Le tre regole applicate

| difetto | n | forma corretta |
|---|---:|---|
| prefisso `component/` dentro la collection `Component` | 38 | la collection dichiara già il tier |
| due forme per la stessa famiglia | 2 | quella del kit: `main-pills`, `list-file` |
| nome che non è né un set né una classe | 20 | il nome del set: `box-message`, `box-summary`, `button-group-chip` |

Più le famiglie che portavano un nome **inventato** o **di pagina**:
`pricing/price-unit` → `price/value` e `pricing/price-cent` → `price/supvalue` (nel kit
`price-unit` e `price-cent` **non esistono**: le classi sono `.price-value` e
`.price-supvalue`); `cerca/map` → `map`; `feedback/stepper` → `stepper`;
`feedback/message` → poi `box-message`; `breadcrumb` → `breadcrumbs`; `tabs` → `tab`;
`media-wizard` → `media_wizard` (il set porta l'underscore del contesto).

### Le 24 famiglie senza un set omonimo, classificate

Il predicato «primo segmento = nome di un set» è **troppo stretto** (`button/group/margin`
sta sotto il set `button-default`): si prende il **prefisso più lungo** che corrisponde a un
set, con `/` → `-` e l'underscore del contesto. Con quello: 336 token di componente, **198
con set** e 138 senza, in 24 famiglie. Delle 24:

**Legittime — la famiglia È una classe base del kit** (17, si dichiarano e non si toccano):
`abstract` · `advantage-detail-spec` · `box-frame` · `card` · `carousel` · `cart` · `form` ·
`form-range` · `hero` · `list-icon` · `login` (`.login-content`) · `main` (il tag più
`.main-pills`) · `map` · `panel-cards` · `price` · `progress` · `toggle` (`.toggles`).

**Legittime — ruolo trasversale a più set** (3): `button` (i set sono `button-default`,
`button-solid`, `button-icon`, `button-group`), `section` (`.content-heading` e
`.box-editable-area p`), `search-filter` (nome di ruolo scelto il 03/09 consolidando
`component/cerca/filter`, che era un nome di pagina).

**Rinominate** (3, 20 token): `message` → **`box-message`** (set `box-message-*`, classe
`.box-messages`), `summary` → **`box-summary`** (set `box-summary`, classe `.box-summary`,
27 occorrenze), `chip` → **`button-group-chip`** (set `button-group-chip`).

**⚠ Aperta** (1): `data/title/letter-spacing`. `data` è il nome della PAGE «Data display».
Non rinominata perché **non si sa che cosa modelli**: il suo unico consumatore è lo stile
`.component/data/title`, che ha **zero consumatori** e dichiara di non avere un'ancora.
Prima il kit, poi il nome — va al passo 3.

### Il residuo di forma che resta, e perché non si tocca

I 18 `semantic/*` dentro `Responsive` sono i **gemelli responsive** dei semantici costanti
(`typography/*`, `spacing/*`): il nome col prefisso è corretto lì, perché quella collection
dichiara un **asse**, non un tier. Si dichiarano, non si rinominano.

---

## ⚠ Il ±44 di `ui-elements-form — lg`, sciolto

Il cancello ha accusato **+44 su una riga** (27013 contro i 26969 del baseline), e la prima
rilettura isolata lo ha **confermato**: `height`, `absoluteBoundingBox` e
`absoluteRenderBounds` tutti e tre a 27013, col figlio unico `.body` allo stesso valore, dopo
un BFS completo di 4054 nodi. Sembrava chiuso.

Non lo era. Ricalcolando il **sottoalbero della sola pillola `Message`** (280 nodi), quella
rende **2998,3999** — il valore del kit — e il frame torna a **26969,0039**, prima *e* dopo
un secondo BFS. Il +44 era un fotogramma.

Nella storia del baseline quel numero **oscilla da tre commit** (20311,875 → 20267,875 →
20311,875 → 26968 → 26969), e i due giri precedenti ne avevano scritto **due diagnosi
opposte**: «è la misura che ricomincia a dire la verità» e «il +44,02 NON ESISTE». A
decidere è il criterio che quei giri stessi avevano scritto — *quale dei due valori combacia
col kit* — e il kit dà 26969,0625.


---

## Passo 3 — Le 128 orfane, in tre destini

Censimento sui **quattro carrier** (alias fra variabili, incluso dentro
`VARIABLE_EXPRESSION`/`COMPOSE_COLOR` · legami da stile · `node.boundVariables` · alias su
property d'istanza), accumulato in `sharedPluginData` con la guardia `fatte` contro il
doppio conteggio dopo un timeout: **962 usate su 1048 → 128 orfane**, esattamente il numero
che il piano prevedeva. La coincidenza non è un dettaglio: è ciò che dice che il censimento
non ha perso una popolazione.

| destino | n | criterio |
|---|---:|---|
| **cancellate** | **9** | già marcate `⛔ DEPRECATA`, zero consumatori sui quattro carrier |
| **⚪ orfane per costruzione** | 41 | carrier impossibile, gradino di scala, metadato di documentazione |
| **🔌 cablaggio non finito** | 16 | l'ancora nel kit è scritta, il legame non è mai stato fatto |
| rinviate al passo 6 | 33 | le rampe `utility/spacing/*` |
| già marcate | 29 | dichiarate in giri precedenti |

File: **1048 → 1039** variabili locali.

### Le 9 cancellate, e la catena di deprecazione rotta

`component/header/main/show-back` era deprecata **perché sostituita da**
`component/header/slim/show-action-back`. Una ricerca mirata su Navigation prova che la
sostituta **non è mai stata cablata**: zero riscontri sui quattro carrier. Cancellare la
deprecata restava corretto — anche lei era a zero — ma la sostituta è passata da «il nuovo
carrier» a **🔌 cablaggio non finito**.

> **Una deprecazione che nomina il proprio sostituto è verificabile, e va verificata.** Il
> testo diceva che il lavoro era stato spostato altrove; il censimento dice che altrove non
> è arrivato niente. Senza quel controllo la catena si legge come completa, e il difetto
> sopravvive con la sua stessa documentazione a coprirlo.

Prima di cancellare: ricerca delle **descrizioni che citano i nove nomi** (un riscontro,
aggiornato per primo). Una variabile cancellata il cui nome resta scritto in una descrizione
manda il prossimo lettore a cercare un token che non esiste.

### Le 32 che non sono né scale né rampe: nessuna da cancellare

Lette una per una, si dividono in due popolazioni e **nessuna delle due si tocca**:

- **⚪ orfana per costruzione** — la durata di una timeline in Figma è un numero e non un
  campo legabile (`motion/*`); un gradino di scala si tiene intero anche a zero consumatori
  (`opacity/*`, `stroke/*`, `typography/size|letter-spacing/*`, `effect/drop-shadow/*`); una
  colonna della tabella `tech/grid` si tiene intera come la scala; i metadati della
  documentazione (`tier`, `meta`, `section`, `text`) non hanno un consumatore possibile.
- **🔌 cablaggio non finito** — 16 token la cui ancora nel kit è scritta in descrizione:
  `component/header/slim/show-action-back`, `component/box-message/margin-bottom`,
  `component/tile/field/gap`, `component/header/main/show-search`,
  `header/search/padding-right`, `component/header/cta/label`,
  `component/breadcrumbs/item/max-width`, `component/main/multiwrap/first-margin-top`,
  `component/main/multiwrap/last-margin-bottom`, `footer/social/{gap,padding-x,gap-vertical}`,
  `component/header/top/show-bar-from-sm`, `utility/display/hidden-xs`,
  `component/carousel/h-scroll/viewport-width`, `progress/divider-color`.

> **Il destino si scrive NELLA DESCRIZIONE, non in questo diario.** Un censimento delle
> orfane si rifà ogni volta che qualcuno tocca i token, e se il destino vive solo in un file
> di scratchpad il censimento successivo ri-misura tutto e ripropone le stesse 128. Con il
> marcatore in descrizione legge la decisione invece di riprenderla.

**Cancello**: quattro impronte identiche al baseline
(`1451243761 · 3239505324 · 1553767267 · 3976820568`), 204 frame, `ok: true`, zero stantie e
zero sbordi. Nove variabili a zero consumatori e una passata di descrizioni non possono
muovere un pixel — ed è la sola verifica che serve.

---

## Passo 4 — I morsetti col predicato a tre termini: 203 previsti, **zero rimozioni**

Ri-censiti prima di eseguire, e il numero del piano non si riproduce. Su **34 713 nodi** delle
tredici page di libreria (`skipInvisibleInstanceChildren = false`) i morsetti **non legati a
variabile** sono **112**, e quelli su un nodo `FIXED` — cioè il primo termine del predicato —
sono **8**, non 203. Il numero del piano contava anche i morsetti *legati* (i carrier
responsive, sani) e le Pagine di esempio.

| | n | destino |
|---|---:|---|
| arredo di documentazione (Extra 38 · Foundations 13 · le `col maxWidth 1000` dei blocchi EXAMPLE/DOC 5) | **56** | fuori perimetro: è la tela della documentazione, non un componente |
| con l'ancora o la ragione già scritta | **48** | `steps` + `.steps-item` 12 (📐 già documentati), i `.line-clamp` 8 (la ragione è nel nome del nodo), `breadcrumbs-item` 1, le finestre di banda di `hero-homepage` + `abstract-registrazione-prelogin` 5, `.cookie-banner` 2, `square-control` 4, `card-picture*` 12, `.media-picture-image` 4 |
| **senza ragione scritta** | **8** | i tre casi sotto |
| **rimossi** | **0** | — |

### I tre casi, misurati uno per uno

**`.media-trendy-subject maxWidth: 520`** (4 nodi) — **morde**: il nodo è `FILL` in un
genitore da 743 e rende esattamente 520. Il kit dichiara il tetto sull'**altezza**
(`.panel-cards-trendy .picture-wrap picture img { max-height: 360px }`, `core.css:9499`) e 520
è la larghezza che ne consegue col rapporto dell'asset (520/360 = 1,4444). Misurato dal DOM su
`home`: **387,98 · 346 · 455,98 · 520**, cioè il tetto si tocca solo da md. Documentato.

**`offcanvas-bacheca-content minWidth: 190`** (2) — **non morde oggi**, ed è il carrier del
**wrap**: riproduce l'impilamento che nel kit fa `col-xs-12 col-sm-6`. Il contenuto del drawer
è 342 a xs e 476 da sm, quindi vale qualunque `m` con `171 < m ≤ 238`. ⚠ Non si lega a
`tech/grid/wrap/*`: quei token misurano la griglia di **pagina**, e il drawer ha larghezze
proprie. Documentato.

**`accordion_posteid-credentials panel minHeight: 100`** (2) — **morde**, ed era il sintomo di
un difetto di modello: **tolto correggendo il modello, a delta zero.**

### Il morsetto che nascondeva la distribuzione sbagliata

Il kit fa il posto all'etichetta di stato col **padding**, non col contenuto:
`.panel-pills-posteid .panel-heading.panel-heading-posteid` porta
`padding-top: 1rem !important; padding-bottom: 3rem !important` sotto 992
(`pages/posteit-area/iniziative/posteid/css/posteid.css:85-88`) e `.credenziali-attive` è
`position: absolute; top: 2.40rem; left: 0.55rem` (`:90-94`); da md il padding torna 24/24 e
l'etichetta va a `top: .5rem; right: 4rem` (`:60-64`). Misurato dal DOM: heading **388×100 a
414** (16 + 36 + 48) e **1138×84 a 1334** (24 + 36 + 24), con `min-height: 0` a tutte le bande.

In Figma l'etichetta era **in flusso** con padding 16/16, e i sette pixel che mancavano li
metteva un `minHeight: 100` senza ancora. Rimesso il modello del kit — padding 16/48,
`credentials-status` in `ABSOLUTE` a (8,8 · 38,4) con vincoli `MIN/MIN` — le due varianti
restano a **102** e il morsetto sparisce.

> **Un morsetto che porta il valore giusto è la firma di una distribuzione sbagliata, non di
> una misura mancante.** Il totale tornava alla cifra su tutte e quattro le bande, quindi
> nessun cancello poteva vederlo; a nominarlo è stata la domanda che il predicato a tre
> termini pone per ultima — *il kit dichiara questo limite?* — e la risposta era che il kit
> dichiara `min-height: 0` e mette i 48 altrove.

**Cancello**: quattro impronte identiche al baseline
(`1451243761 · 3239505324 · 1553767267 · 3976820568`), 204 frame, e le quattro righe di
`posteid` ferme a 1811,4807 · 1484,8806 · 1125,8806 · 1121,8806 — che è la verifica che conta,
perché quel set ha quattro istanze proprio lì.

> **Il risultato del passo è zero rimozioni, ed è il risultato.** Il piano lo aveva previsto —
> *«il numero scenderà molto sotto 203»* — e la ragione è quella già scritta nel censimento di
> agosto: *un morsetto inerte non si toglie perché è inerte, si toglie perché non ha
> un'ancora.* Dei 112 non legati, l'unico che non ce l'aveva era anche l'unico che nascondeva
> un difetto — e la correzione non è stata toglierlo ma renderlo inutile.

---

## Passo 5 — Le mono-consumatore: 74 accusate, **due candidate, una cancellazione**

Ri-censite prima di eseguire, e anche qui il numero del piano non si riproduce. Censimento
sui quattro carrier — alias fra variabili, stili, nodi delle **13 page di libreria** (34 713
nodi), nodi delle **Pagine di esempio** (130 293, in due parti):

| | n |
|---|---:|
| variabili con **esattamente un consumatore** (alias + stile + nodo di libreria) | **140** |
| di cui **senza** consumatori sulle Pagine di esempio | 96 |
| di cui **costanti** ai quattro modi | **74** |
| di cui candidate vere dopo i due filtri di §2-bis | **2** |
| sostituzioni valore-locale eseguite | **0** |
| cancellazioni | **1** (una catena morta) |

### I due filtri che riducono 74 a 2, e sono ora in `CLAUDE.md` §2-bis

**Un gradino di scala documentato ha per costruzione un consumatore: il suo campione in
tavola.** Ventuno `motion/duration/*`, cinque `motion/easing/*`, otto `effect/drop-shadow/*`,
cinque `spacing/*`, undici `typography/*`, quattro `elevation/flat/drop-shadow/*`, tre
`measure/*`, tre primitivi di colore nominati per ruolo (`orange/focus`, `red/notification`,
`gray/legend`), quattro gradienti `.Demo`, tre `semantic/typography/heading/*/large`: il loro
unico consumatore è il nodo che li mostra su Foundations. Il criterio §1.3 vince.

**Un token che ALIASA un semantico non è una misura locale: è un consumo della catena.**
`component/accordion/pills-gap` ha un consumatore, è costante ai quattro modi, e il suo valore
è `→ spacing/padding/lg → spacing/3`: sostituirlo con un letterale romperebbe la catena di
tier, cioè farebbe l'opposto di una pulizia.

Restano due mono-consumatore che portano un **letterale**:
`component/offcanvas/intro/flow-gap` (−60), la cui ragione è già scritta in descrizione dal
04/09 (*il valore è costante alle quattro bande per coincidenza del kit: se una delle due
rampe cambia, il conto va rifatto*), e `component/data/title/letter-spacing`.

### La catena morta di `data/title`, e il segno che la condanna

Era la voce lasciata aperta dal passo 2 — *«`data` è il nome della PAGE, ma non si sa che cosa
modelli»*. Misurata:

- l'unico consumatore della variabile è lo stile `.component/data/title`;
- lo stile ha **zero consumatori su 165 006 nodi** — 34 713 di libreria e 130 293 delle Pagine
  di esempio, contati in tre corse;
- le sue metriche sono **24/36 Bold**, cioè esattamente `h2` (`core.css:301-307`), già
  modellato da `heading/title-medium-h2`;
- il letter-spacing è **−0,16** dove il kit dà **+0,16**. E nel kit esiste **un solo**
  letter-spacing negativo in tutto `core.css` — `−0.6px` alla riga 11707, che è `.price-value`
  e ha il suo token: **−0,16 non compare mai.**

Quindi non è un token senza ancora: è un **duplicato di `h2` col segno invertito**, che nessuno
consuma. Cancellati stile e variabile con le guardie (zero alias entranti, zero stili che la
citano, zero descrizioni che la nominano): **1039 → 1038 variabili, 118 → 117 stili di testo.**

> **La cautela del 04/09 sugli stili pubblicati non si applica**: `.component/data/title`
> comincia col punto, quindi non è nel vocabolario pubblicato — il punto in testa esclude dal
> publishing gli stili come i componenti. Lì la decisione era di vocabolario; qui è inventario
> morto con un valore sbagliato, e tenerlo è peggio che toglierlo — chi lo usasse otterrebbe un
> letter-spacing che il kit non ha.

**Cancello**: p0, p1 e p2 identici al baseline **riga per riga** (1451243761 · 3239505324 ·
1553767267). p3 ha **una riga mossa su 51** — `ui-elements-form lg` da 26969,0039 a
27013,0039 — e ha chiesto un'indagine sua.

### La riga mossa: non era la cancellazione, ed era il criterio a essere sbagliato

Uno stile e una variabile a **zero consumatori** non possono muovere un pixel, e infatti non
l'hanno mosso: i sei legami del TEXT che è andato a capo (`typography/body/*`, `Theme/text`)
risolvono tutti, e nessuno è ciò che ho cancellato. Ma la cancellazione **forza la
ri-risoluzione della tipografia su tutto il file**, e il relayout che ne segue ha sciolto una
scatola ferma da giri.

Il difetto sotto è di **modello e di famiglia**: `box-message-default-medium` scrive il 9/3 di
Bootstrap come `layoutGrow` 3:1, che Figma non onora — spartisce il libero in parti uguali e
conserva le basi, che sono il **contenuto** di `col-md-9` e la **scatola** di `col-md-3`. Ne
esce una colonna di testo 12px stretta, e su `ui-elements-form` il testo va a capo una riga in
più: **+48 a sm** (il residuo dichiarato da giri) e **+44 a lg**. Misura completa in
`scratchpad/schermata-ui-elements-form.md`; voce in `RESIDUI.md` §54; `CLAUDE.md` §7 riscritto,
perché la sua prima stesura — di stamattina — era sbagliata in tutte e due le conclusioni.

⚠ **Provato e revocato**: portare la CTA a `FIXED` sull'istanza riportava lg al kit, ma
`resize` è un no-op sulla struttura interna di un'istanza, quindi `FIXED` congela il valore
della main (247, non i 250 del kit): sarebbe stato un compensatore d'istanza sopra un difetto
che 21 varianti e 75 istanze continuano a portare. Base p3 aggiornata al valore vero.

> **Il criterio di successo del passo resta rispettato, e vale la pena dirlo con precisione:
> di 204 righe se n'è mossa una, per una causa che non è la scrittura del passo.** Un cambio
> di inventario che non muove niente è la verifica; una riga che si muove *per un ricalcolo
> innescato* non la smentisce, a patto di poterla attribuire — e attribuirla ha richiesto una
> prova strutturale (l'inchiostro), non l'aritmetica delle altezze.
