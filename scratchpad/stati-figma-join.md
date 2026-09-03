# Gli stati del kit, e quali mancavano in Figma (26/08)

Richiesta: **cercare tutti gli stati presenti nel kit (hover ecc.) e, se non presenti su
Figma, implementarli.**

Il lato kit era gia' censito — `scratchpad/censimento-stati-nascosti.md` (20/08), 422 regole
d'interazione filtrate con la regola dell'ancora. Quel censimento pero' si chiudeva con una
riga rimasta inevasa:

> ⚠ La sonda degli stati **non e' stata committata**: se il ciclo vorra' un cancello sugli
> stati, va scritta come strumento in `tools/gate/`, non riscritta ogni volta — una sonda
> parallela e' un secondo protocollo che diverge in silenzio dal primo.

Quindi questo giro fa due cose: **scrive la sonda** (`tools/gate/sonda_stati.mjs`) e con
quella **ri-misura** i candidati prima di toccare Figma. Tre voci del censimento vecchio
sono cambiate alla rimisura, e una era un negativo falso — v. §4.

---

## 1. Cosa c'era gia' in Figma

Il lato Figma era molto piu' avanti di quanto la lista d'attacco del 20/08 lasciasse
credere: 17 famiglie portano `Focus Ring`, le quattro famiglie `button/*` hanno
`State = enabled | hover | pressed | disabled`, e sono modellati `Modal`,
`Offcanvas/Default` (coi due pannelli del drilldown), `.atom/skip-link`, i filetti di
scorrimento della tabella, `tab-content`, `.atom/level-range/value`, i puntini del
carosello, `link/lever`, `.building-blocks/table/row` (`state = default | hover`),
`.atom/pagination/item` (`default | active | hover | disabled`).

**Quindi il lavoro non era «implementare gli stati»: era trovare i quattro buchi rimasti**
in un modello quasi completo. Un censimento serve tanto a dire dove lavorare quanto a dire
dove NON lavorare.

## 2. I buchi trovati, e chiusi

| # | ancora nel kit | famiglia Figma | che cosa mancava | fatto |
|---|---|---|---|---|
| 1 | `.btn.btn-link:active` (core.css:10322 + bootstrap) | `link/default` | **`State=pressed`** — il kit da' `#00297A`, l'asse si fermava a `enabled\|hover` | +2 varianti |
| 2 | `.btn.btn-link:hover` | `link/default` | la variante `hover` portava la **underline giusta e il colore sbagliato**: `label` era legata a `.../label/enabled` | rilegata a `.../label/hover` |
| 3 | `.keybtn:hover` / `:focus` (core.css:12538, :12547) | `.atom/carousel-serviceso/sm-xs` | **nessun asse di stato**: era un COMPONENT nudo, zero property | set `State = enabled\|hover` + anello + `Focus Ring` |
| 4 | `.navbar-object:hover span::after` (core.css:8556) | `navbar/object` | l'asse `State` c'era e **le tre varianti erano identiche alla cifra**: hover non rendeva niente e `pressed` era inventato | underline costruita, `pressed` ritirato |
| 5 | `*:focus:not(.focus-mouse)` (core.css:1367-1400) | 15 famiglie focalizzabili | il **`Focus Ring`** — un valore solo che copre 50 pagine | +69 anelli |

### 2.1 `link/default` — il `pressed` che mancava

Misurato su `carte@1334`, `a.btn.btn-xs.btn-default.btn-link` non `.stretched-link`:

| | etichetta | decorazione |
|---|---|---|
| riposo | `#0047BB` | nessuna |
| hover | **`#4270E4`** | **underline** |
| focus | `#0047BB` | underline + anello 3px `#E47701` |
| active | **`#00297A`** | nessuna |

> **L'icona non cambia colore in nessuno stato** — misurato su `.icon svg`, il `fill` resta
> `#0047BB` a hover e ad active. Per questo `color/interaction/default/icon/hover` e
> `/pressed` aliasano lo stesso primitivo di `icon/enabled`: e' **fedele, non un difetto**,
> e senza la misura sarebbe stato «corretto» in un errore.

> **`.stretched-link` non chiede una famiglia sua.** E' `a.btn.btn-xs.btn-default.btn-link`
> piu' un `::after` **trasparente** esteso alla card: area di click, non resa. L'unica cosa
> che quel `::after` fa di visibile e' crescere di 2×1px su hover, cioe' il bordo che
> compare su una figura invisibile. Non si modella — ma spiega perche' il controllo positivo
> col mouse vero fallisce su queste pagine (§3).

### 2.2 `.keybtn` — l'anello che nessuna misura di altezza poteva vedere

`.keybtn-wrap::after` e' un cerchio con `opacity: 0` a riposo: **non rende, quindi non
esiste per nessuno dei tre cancelli del progetto**. Su hover (e su focus, che il CSS
dichiara nella stessa regola) diventa `opacity: 1`, `88×88`, bordo `1px #4270E4`,
`top: 0` del wrap, centrato, `z-index: -1` cioe' dietro l'icona.

> ⚠ **88 e' la misura di `.keybtn-large`**, l'unica forma usata dalle pagine vive
> (`home`, `myposte/index`, `brand`). Il `.keybtn` nudo chiede **72**, e le sue 3 occorrenze
> stanno tutte su `brand`. E il numero non si deduce dal nome della classe: le regole di
> dimensione a riposo sono su `.keybtn-wrap.keybtn-large::after`, ma nel markup il
> modificatore sta sul `.keybtn`, **non sul wrap** — quindi a riposo il cerchio resta 64
> anche nella forma large, e a cambiare e' solo la regola di hover. Scritto nella
> descrizione del set, perche' quando nascera' l'asse `size` (gia' in backlog) l'anello
> dovra' seguirlo.

### 2.3 `navbar/object` — tre varianti identiche alla cifra

L'asse `State = enabled | hover | pressed` esisteva e **non pilotava niente**: i tre alberi
erano uguali campo per campo. Il kit invece:

- `:hover` → barra **2px `#1A1C1E`** sotto l'etichetta — `span:nth-child(2)::after` con
  `bottom: 2`, `right: 0`, `width: calc(100% - 8px)` (core.css:8556). In Figma: frame
  `ABSOLUTE` con vincolo **STRETCH** orizzontale, cosi' segue l'etichetta a qualunque
  lunghezza invece di congelare i 44px misurati.
- `:active` → **nessuna differenza**. La variante `pressed` era inventata, ed e' stata
  ritirata.

> **Uno stato dichiarato che non rende niente e' peggio di uno stato assente**, perche' chi
> lo imposta crede di aver ottenuto qualcosa e nessuna lettura, presa da sola, lo dice. E'
> la stessa firma gia' pagata su `.atom/user` (property `label` che non pilotava nessun
> nodo) e su `has border`.

⚠ Corretti nello stesso giro, **a rischio zero perche' la famiglia ha 0 istanze**:
l'etichetta indossava `component/button/label/md` (16/**46**) invece di
`component/header/slim/label` (16/32, creato il 13/08 **proprio per questa ancora**), e
mancava il padding 6/10. La scatola passa da 46 a **44**, che e' la misura del kit. E' il
gemello esatto del difetto della barra slim — *comporre con la famiglia sbagliata non si
vede nella struttura, si vede nel corpo del testo* — sopravvissuto qui perche' una famiglia
senza consumatori non produce nessun numero.

### 2.4 Il ring di focus — 69 anelli, 15 famiglie

Il kit ha **un anello solo** per tutto (`outline: 3px solid #E47701`, core.css:1367-1400) e
lo accende **solo da tastiera**: ogni selettore e' `:focus:not(.focus-mouse)`, e
`.focus-mouse` la mette il JS sull'elemento al `focusin` che segue un `mousedown`
(`utilita.js:694-700`). In Figma la convenzione era gia' stabilita — un frame `focus-ring`
`ABSOLUTE`, `x/y = -3`, scatola `+6`, stroke 3 `INSIDE` legato a
`color/accessibility/border/focus`, `visible: false`, pilotato da una BOOLEAN — e mancava
sulle famiglie focalizzabili che seguono:

`.atom/pagination/item` (4) · `.atom/pagination/control` (4) · `.atom/tab/tab-item` (2) ·
`.atom/tab/vertical-item` (3) · `.atom/top-menu-item` (3) · `.atom/top-menu-action` (2) ·
`.atom/list/content-item` (3) · `.atom/breadcrumbs-item` (8) ·
`.building-blocks/drilldown/item` (6) · `.atom/menu-navigazione/item` (2) ·
`.building-blocks/accordion/item` (5) · `.building-blocks/list/item` (17) ·
`.atoms/carousel-arrow` (6) · `.atom/carousel-dot` (2) ·
`.building-blocks/footer/accordion-item` (2).

**69 varianti toccate, 0 mosse di un pixel** — l'anello e' `ABSOLUTE` e nasce spento.

## 3. La sonda: `tools/gate/sonda_stati.mjs`

Protocollo di misura identico a `sonda_dom.mjs` (eager prima del parse, niente scroll,
carosello fermo, transizioni spente **dopo** il carosello). In piu':

- **`--su=<selettore antenato>`**, perche' in questo kit la regola tipica e'
  `.keybtn:hover .keybtn-wrap::after`: il nodo che porta la pseudo-classe e il nodo che
  cambia **non sono lo stesso**. Forzare `:hover` sul nodo misurato restituisce «nessuna
  differenza» — un negativo falso che nessuna rilettura del rapporto smaschera. Con
  `--su='.keybtn'` lo stesso nodo passa da «NESSUNA DIFFERENZA» a undici proprieta' mosse.
- **il controllo positivo e' obbligatorio e la sonda si rifiuta** (uscita 3) se non reagisce
  o se non esiste sulla pagina. E' cio' che rende falsificabile ogni negativo del rapporto:
  un «hover: nessuna differenza» ottenuto con uno strumento che non ha attivato niente non
  e' una prova, e' un silenzio.
- il focus si accende con `el.focus()` **da script**, mai cliccando: un click genera
  `mousedown`, il JS aggiunge `.focus-mouse` e ogni regola di focus del kit si spegne.

## 4. Tre correzioni al censimento del 20/08

> **⚠ «`forcePseudoState` basta per `:focus`, non per `:hover`» e' FALSO su questo kit.**
> Misurato: `forcePseudoState(['hover'])` muove `.list-arrow li a` da `#0047BB` a `#4270E4`
> esattamente come il mouse vero. A non funzionare col mouse era il **controllo**, perche'
> stava sotto un overlay — in queste pagine `.stretched-link::after` copre l'intera card e
> intercetta il puntatore. **Il negativo era del trasporto, non del meccanismo**, ed e' la
> stessa lezione del collaudo di `serviSegnaposto` in un'altra forma.
>
> I due meccanismi non sono ridondanti, rispondono a **due domande diverse**: il forzato
> accende l'elemento *che hai chiesto*, il mouse accende l'elemento *che sta sopra*. La sonda
> li misura tutti e due e **la loro differenza e' un dato** (`mouseConcorda`). Il forzato e'
> anche l'unico che funziona **sotto la piega**: il mouse si muove in coordinate di viewport
> e il protocollo vieta lo scroll, quindi su un elemento a y=3000 misurerebbe un'altra cosa
> senza fallire.

> **`.fedbar-object` hover NON e' «nessuna differenza».** Il censimento lo dava come tale;
> misurato su `cerca@1334`, passa da `#1A1C1E` a **`#0047BB`** (core.css:8264, che dichiara
> `:hover` e `:focus` insieme). La variante `hover` di `.atom/top-menu-item` in Figma era
> quindi **gia' corretta**, e sulla riga del censimento sarebbe sembrata da rimuovere.

> **`.pi-targetarea` non chiede niente.** Il censimento la elencava fra le voci che
> «cambiano geometria» su hover/focus/`.active`. Misurata: hover **nessuna differenza**,
> active **nessuna differenza**, focus **solo l'anello**. E' coperta dal `Focus Ring`, non
> da un asse.

## 5. Cancello

**200 frame di pagina su 200, 50 pagine, zero geometrie stantie, checksum
`555.712,8827` identico alla cifra prima e dopo tutte le scritture.** E' la verifica che
conta: uno stato nuovo che nasce spento **deve** lasciare fermo ogni pixel, e un delta
diverso da zero sarebbe stato la prova di uno stato modellato dentro il flusso invece che
sopra.

I quattro `sbordi` su `menu · Menu (drilldown aperto)` sono **preesistenti** e identici nel
baseline: il drilldown aperto e' piu' alto del suo frame per costruzione.

## 6. Aperte, con la misura gia' fatta

- ✅ **`#overlay`** — chiuso al §5-bis: modellati tutti e due i veli.
- ⚠ **La underline di `hover` su `link/default`**, persa nel giro del `focus` e non
  ripristinabile via script (§5-bis). Un gesto nell'interfaccia.
- **`.atom/carousel-serviceso/sm-xs`**: manca l'asse `size` (64 · 80 · 108) — gia' in
  backlog — e ora anche l'anello di hover dovra' seguirlo (72 per `.keybtn`, 88 per
  `-large`). E l'etichetta indossa `component/button/label/xs` (14/**30**) dove il kit da'
  14/20, mentre `component/carousel/servizio/label` esiste e non la consuma nessuno: stessa
  classe di difetto di `navbar/object`, ma qui **con 35 istanze**, quindi non e' a rischio
  zero e va fatto misurando.
- **La underline di `:focus`** su `link/default` e sulle quattro `button/*` non e'
  esprimibile con l'asse attuale: il kit da' colore *enabled* + underline + anello, mentre
  la underline vive sulla variante `hover`, che cambia anche il colore. Residuo
  **dichiarato** nelle descrizioni, non silenzioso — e la scelta e' di coerenza d'asse: le
  cinque famiglie si comportano tutte allo stesso modo.

## 7. Riproducibilita'

```
node tools/gate/sonda_stati.mjs --pagina=brand --sel='.keybtn-wrap' --su='.keybtn' \
     --pseudo=::after --larghezze=1334
node tools/gate/sonda_stati.mjs --pagina=carte --sel='a.btn-link:not(.stretched-link)'
node tools/gate/sonda_stati.mjs --pagina=cerca \
     --sel='.navbar-object span:nth-child(2)' --su='.navbar-object' --pseudo=::after
```

Rapporti in `scratchpad/stati-*.json`.

---

## §7 — Card e caroselli (26/08): il rilievo dell'utente era giusto sulle card, mezzo sui caroselli

> *«Mi sembra che ci siano stati anche sulle card e sui carousel»*

Misurato prima di rispondere, con `tools/gate/sonda_stati.mjs`. **Sulle card aveva
ragione: nessuna delle 36 famiglie della page `Card` aveva un solo stato.** Sui caroselli
aveva ragione a metà — gli stati c'erano già, ma uno dei quattro atomi non sapeva
esprimere metà del proprio hover.

### Le card: `.stretched-link` non è area di click, è lo stato hover della CARD

`.stretched-link::after` (`core.css:9135`) è un pseudo-elemento **trasparente** che copre
l'intera card. A riposo non rende niente — ed è per questo che il censimento del 20/08 l'ha
archiviato come *«area di click, non resa»*. Misurato **in hover**, rende:

| | riposo | hover | focus (tastiera) |
|---|---|---|---|
| bordo | nessuno | **1px `#4270E4`** su tutti e quattro i lati | nessuno |
| anello | nessuno | nessuno | **outline 3px `#E47701`** |
| scatola | `W−2 × H` | `W × H+1` | invariata |

cioè **un filetto blu che traccia il perimetro della card** e, da tastiera, **l'anello di
focus attorno alla CARD e non attorno al link** (`a.stretched-link:focus::after`,
`core.css:1371`). Su `.panel-cards-service.mode-ctaset` il kit lo dice due volte, spegnendo
l'anello sui figli e riaccendendolo sull'`::after` (`core.css:1449`).

> **Un pseudo-elemento invisibile a riposo non è «niente»: è uno stato che non hai ancora
> misurato.** La classificazione del 20/08 non era sbagliata sui fatti — a riposo l'`::after`
> è davvero trasparente — era sbagliata sulla **domanda**: descriveva il riposo e concludeva
> sull'hover. È lo stesso errore, in forma nuova, del «non esiste ottenuto con uno strumento
> che non ha attivato nulla».

**I consumatori, misurati dal DOM** (non dedotti dal markup: `.stretched-link` compare in 5
include ma due non li include nessuno):

| kit | famiglia Figma | dove | raggio | pannello |
|---|---|---|---|---|
| `.panel-cards-service.mode-ctaset` | **`service`** | myposte-index ×10 | 12 | bordato |
| `.panel-cards-bg.mode-stretch.bg-config-01` | **`bg/config-01-stretch`** | myposte-index ×2 | 8 | bordato |
| `.panel-cards-default-icon` | **`simple/icon`** | brand ×3 | 8 | bordato |
| `.box-rack.box-cyan` | **`Box-message/rack/payment-card`** | conti ×2, carte ×2 | 8 | **senza bordo** |

**19 varianti, 38 overlay**, col modello già in uso nel file per il `Focus Ring`: un FRAME
`ABSOLUTE` con vincoli `STRETCH/STRETCH`, spento di default, pilotato da una BOOLEAN —
`Hover Border` (1px, `color/interaction/default/border/hover`) e `Focus Ring` (3px,
`color/accessibility/border/focus`). Nessuna variante nuova: raddoppiare le 12 di
`simple/icon` per una presenza sarebbe stata la macchina di segnaposto già criticata su
`button-group`, e nel kit l'hover **aggiunge un sovrapposto**, non cambia la card.

> **Gli insetti non sono uguali per tutte e quattro, e la causa è misurabile: l'`::after` si
> posiziona sul PADDING box del pannello.** Dove il pannello ha un bordo 1px l'`::after` parte
> rientrato di 1 e in hover cresce fino a `W` (`x=1, y=0, w=W, h=H+1`); dove il bordo non c'è
> parte a filo e cresce oltre (`x=0, y=−1, w=W+2, h=H+3`). Due regole, ognuna con la sua
> causa scritta nel nome del nodo — non un valore per famiglia da ricordare a memoria.

### I caroselli: due atomi già giusti, uno incompleto, uno che non rende nulla

- **`.atoms/carousel-arrow` — completa e corretta**, compreso ciò che la mia verifica del
  giro precedente aveva registrato a metà: in hover **il glifo passa da blu a bianco**
  (`001b-arrow-forward-m-primary33.svg` → `-neutral100.svg`), e il file lo aveva già.
  ⚠ E l'hover vale **solo per i caroselli ordinari**: `#content-abstract-hero .hero-arrows`
  lo annulla (`core.css:7175`), quindi le frecce dell'hero non hanno nessuno stato.
- **`.atoms/carousel-b-item` (puntini hero) — completa.** L'hover **cancella il gradiente di
  avanzamento** e mette un `#4270E4` pieno, quindi rende identico a qualunque `completion`:
  una sola variante di hover copre tutti i casi, e non è un'approssimazione.
- **`.atom/carousel-dot` — difetto vero, corretto.** `state = current | other | **hover**`
  metteva l'hover come **terzo valore dell'asse dell'identità**, largo 16: il puntino
  **attivo** in hover — che nel kit resta largo **28** — non era esprimibile.
  `.slick-dots li button:hover` è `!important` e batte sia `li button` sia
  `li.slick-active button`, quindi vale per tutti e due **senza toccare la larghezza**.
  Ristrutturato in `state = current|other` × `hover = no|yes`, **4 varianti**;
  i tre rename preservano gli id, quindi **236 istanze su 236 sopravvivono** (78 + 158,
  93 vive sulle pagine d'esempio) e la variante `hover` che ho rinominato ne aveva **0**.
  Cablato `ON_HOVER` dentro il gruppo su entrambe le identità; i due `ON_CLICK`
  preesistenti (`other → current`) sono stati **conservati**, non riscritti.
- **`.slick-autoplay-toggle-button` — l'hover del vendor non rende niente.** `opacity .75 → 1`
  è già annullato a monte: misurato, hover e riposo sono identici su `self` e su `::before`.
  Resta il solo anello di focus. Dichiarato, non modellato — uno stato che non rende è
  esattamente il difetto trovato su `navbar/object`.

> **Un asse che esiste non è un asse completo, e il rilevatore delle collisioni non lo vede.**
> Le tre varianti del puntino erano diverse fra loro alla cifra, quindi nessuna collisione;
> il `hover` c'era, quindi nessun buco nel join degli assi. La domanda che discrimina non è
> «l'hover esiste?» ma **«per ogni valore dell'identità, esiste il suo hover?»** — e la
> risposta era no per metà della famiglia.

### Cancello

**200 frame su 200, 50 pagine, zero geometrie stantie.** Gli overlay nascono spenti e le
scatole delle 19 varianti sono identiche a quelle lette *prima* della scrittura
(`service` 364×114, `bg/config-01-stretch` xs 743×358, `simple/icon` 690×128,55,
`rack/payment-card` 690×80): la prova che sono inerti sta lì, non nel totale.

⚠ **La base era stale di 47 righe su 200** rispetto a `grezzo/figma.tsv`, che risale a
`6cbe0f6` — la base di questo PR. Rigenerata. Nessuna delle 47 righe è delle famiglie
toccate qui, e `brand` (che consuma `simple/icon`) **non è fra le righe mosse**: il suo
Σ 296 è di lato kit, non di lato Figma.

⚠ **E il cancello riporta `ok: false` per un difetto che non è di questo giro**: i quattro
frame di `menu · Menu (drilldown aperto)` **sbordano** — contenuto più alto della scatola
di 1525 · 615 · 955 · 700. È esattamente la classe che la guardia sullo sbordamento è stata
scritta per prendere (frame di pagina che dichiara un'altezza e non segue il contenuto), ed
è aperta.

> **Terza volta che ribatto a mano un TSV prodotto dalla macchina e ci metto un errore.**
> `form-esito-01 — md` da 989 a 939,1875. L'ha preso la **guardia sulla somma** in un colpo
> (557 328,47 contro 557 378,2825): è quella la ragione per cui il totale va confrontato
> sempre, anche quando «si vede» che le righe ci sono tutte.
