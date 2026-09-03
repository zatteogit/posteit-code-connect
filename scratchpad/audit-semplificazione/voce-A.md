# Voce A eseguita, e il prerequisito che ha trovato: 966 ritagli (03/09)

Il piano dava la voce A per «~220 nodi, da classificare, rischio basso». Il
censimento file-wide dice **1004 `row`** e **14 nodi sciolti**, e per strada ha
trovato una classe piu' grossa e piu' consequenziale che andava chiusa **prima**.

## Il censimento, su tutte e 200 le bande

Il taglio interlacciato `i % 4` su frame **ordinati per nome** raggruppa i
quattro breakpoint di ogni slug, quindi ogni parte e' **una banda** di tutti e
50 gli slug. E' un buon taglio (lo usa gia' `dump_altezze`), ma spiega perche' i
quattro numeri sembravano identici: 992 · 992 · 991 · 1008 frame strutturali non
sono un errore, sono le quattro bande.

| | per banda | file |
|---|---:|---:|
| frame strutturali **di pagina** (fuori dalle istanze, dentro gli slot) | ~996 | **3983** |
| famiglie di nome distinte | 136 | 136 |
| `row` | 252 · 252 · 252 · 248 | **1004** |
| **monofiglio e NUDI** (nessun portatore) | 38 · 40 · 47 · 53 | **178** |
| che ritagliano | ~276 | **1104** |

Il predicato di «nudo» e' quello del §0 del piano, piu' due cose che il piano
non diceva: **il gap e il wrap sono inerti con un figlio solo** (lezione della
voce 1) e **l'allineamento e' inerte solo se il figlio e' `FILL` su quell'asse**.
Con quest'ultima riga i `row` monofiglio nudi passano da 13 a 10 per banda: dei
65 `row` con un figlio non-colonna, **61 portano qualcosa** — `pad+bv` 83,
`pad` 33, e 12 portano solo un allineamento.

> **Il numero che ha spostato la stima non e' 178 ma 3983.** Meno del 5% dei
> frame strutturali di pagina non porta niente: il modello e' sano, e la
> «semplificazione meccanica» del piano non aveva la taglia che le si dava.

## Il prerequisito: 966 ritagli di pagina che il kit non ha

`clip` compariva come **unico** portatore su `main-pills-wrap` (9/banda),
`fieldset` (7), `tile-row` (4), `tile-col` (4), `col-sm-12` (3), `testo` (3).
Cioe': quei nodi non erano dissolvibili solo perche' portavano un ritaglio — e
il ritaglio e' il **default di `figma.createFrame()`**, la trappola gia' scritta
in questo repo.

**Il kit, misurato dal DOM su `vol-01` e `bacheca` a 414 e 1334** (`overflow`,
`overflowX`, `overflowY`):

| elemento | n | overflow |
|---|---:|---|
| `fieldset` · `.main-pills-wrap` · `.box-editable-area` · `.form-group` · `.panel-group` | 21 | **visible** |
| `.row` · `.container` · `.content-wrap` · `.btn-container` · `p` | 77 | **visible** |
| `.tile-wrap` · `.tile-row` · `.tile-col` · `.panel-tile` · `.list-arrow` | 43 | **visible** |
| `main` | 1 | hidden |
| `.img-responsive` (l'`<img>`, elemento sostituito) | 3 | clip |
| `h2` | 6 | visible 5, **hidden 1** (e' un `.sr-only`) |

**100 elementi su 100 visible**, alle due larghezze. Ritagliano solo `main`,
`.slick-list` e l'immagine — cioe' esattamente cio' che il censimento
dell'08/08 aveva gia' misurato, ma il **perimetro** di quel giro erano `.row` e
`col-*`: `fieldset`, `main-pills-wrap`, `box-editable-area`, `form-group` e i
`tile-*` non c'erano. *Un censimento chiuso e' la fine di quella domanda dentro
il perimetro che aveva* — sesta volta.

### La guardia, e il suo falso positivo dominante

Si toglie il ritaglio **solo dove nessun discendente sborda davvero** (la regola
dell'08/08). Alla prima corsa 37 nodi su 270 «sbordavano», e nel 90% dei casi il
figlio colpevole era **`motion · ripple`**: l'anello del bottone, che a riposo
ha `opacity: 0`. Non dipinge, quindi il ritaglio non nasconde nulla.

> **Un discendente conta solo se DIPINGE.** Filtrare su `visible !== false` non
> basta: `opacity: 0` e' visibile e non disegna. Col filtro giusto — opacita' non
> nulla piu' almeno un fill/stroke/effect visibile, o un TEXT — gli sbordi veri
> scendono da 37 a **4** su quella banda.

### Il conto, e i 39 che restano ritagliati

| banda | ritagli | legittimi | con raggio | **sbordano** | **tolti** |
|---|---:|---:|---:|---:|---:|
| lg | 270 | 19 | 6 | 4 | **241** |
| md | 269 | 18 | 6 | 10 | **235** |
| sm | 271 | 19 | 6 | 6 | **240** |
| xs | 294 | 19 | 6 | 19 | **250** |
| **tot** | **1104** | 75 | 24 | **39** | **966** |

Esclusi per nome (ritaglio vero del kit): `slick-list`, `img*`, `picture`,
`pic-holder`, `photo`, `graphic`, `bg-wrap`, `sr-only`, `carousel`,
`slick-track`, `binario`, `objgroup`, `content-filter-slider`, `scroll-content`.
Esclusi per **raggio**: un ritaglio su un nodo con `cornerRadius > 0` arrotonda
il contenuto, e toglierlo squadra gli angoli di un figlio che il fill arrotonda.

Il giro a secco e il giro di scrittura usano **lo stesso script con un flag**, e
hanno dato la stessa classificazione alla cifra: 241+235+240+250 = **966 tolti,
0 pendenti**.

### La zona cieca del tetto di profondita', misurata

La guardia scendeva **7 livelli**: e' il filtro che non si dichiara, e questo
repo lo ha gia' pagato quattro volte. Rimisurato senza tetto sui nodi ora senza
ritaglio: **9 casi su 317** in cui il discendente che sborda sta oltre il
settimo livello (2 a lg, 2 a md, 2 a sm, 3 a xs).

E su tutti e nove **`absoluteRenderBounds` coincide con `absoluteBoundingBox`**,
zero eccesso in larghezza e in altezza: il discendente e' trattenuto da un
ritaglio **interno** che la guardia ha correttamente lasciato in footer
(`box-editable-area` di `approfondimento`, `ul list-file` di `documentale`). Il
decimo caso — `cards-payment-03 · kit SVG` su `carte — xs` — ha
`absoluteRenderBounds === null`: non renderizza affatto.

> **La scatola dice che qualcosa sporge, il render dice se si vede.** Le due
> letture rispondono a due domande diverse, e la seconda e' quella che decide se
> un ritaglio era portante.

### I 39 sbordi veri, che sono un elenco di lavori

Tre famiglie, e solo la terza e' un difetto:

1. **emulazione di `hidden-*`** — `bacheca`: `tile-wrap data (hidden-md
   hidden-lg)` col figlio `Value` fuori di 260, `col-xs-12 col-sm-4 col-md-3
   (hidden-xs hidden-sm)` fuori di 145÷267. Nel kit quegli elementi rendono 0: il
   ritaglio E' il meccanismo con cui Figma li nasconde. Restano.
2. **scorrimento e sbordo per contratto** — `content-filter-slider` (509, la
   pista chip), `main-pills-wrap > .table-wrap.table-responsive` (`Cell 4` fuori
   di 215,5), `#content-menu — drilldown` (252), `row > img-estesa` su `brand` e
   `scheda-default` (177). Restano.
3. **contenuto nascosto, da misurare** — e sono voci nuove:
   - `hub-scheda`, `box-editable-area` / `Trascrizione del video`: il figlio
     `Label` esce di **370 · 537 · 596 · 910** sulle quattro bande;
   - `approfondimento — xs`, `box-editable-area` → `Rows` fuori di **248,94**
     (schermata dichiarata chiusa);
   - `carte`, `col-xs-12 col-sm-8 col-md-6 col-lg-5` → `Vector` **18,59** su
     tutte e quattro le bande;
   - `login — xs`, `main-pills-wrap login-content` → `Vector` **16,33**;
   - `documentale`, `ul list-file list-black list-tailback` → **2**;
   - `assistenza-home — xs`, `ul.list-unstyled.text-center` → `wrap` **151,5**.

## La voce A, misurata kit-side

Il piano diceva «`row` il cui unico figlio non e' una colonna: si scioglie», e
non aveva fatto il passo 2 del suo stesso predicato — **il nodo nomina un
elemento che il kit ha?** Un `row` nomina `.row`, quindi toglierlo perde
l'ancora. Misurato sul kit (202 file, token `row` esatto, escluso `flex-row`):

> **674 aperture di `.row`; il primo figlio e' una `col-*` in 667 casi, non lo e'
> in 7** — e sono **tre forme sole**: `right-side-offcanvas-bacheca.html`
> (`.content-heading-message-board`), `posteid.shtml` (`.container-spid`),
> `documentale.shtml` (`ul.list-file`).

Quindi un `row` con un figlio non-colonna, fuori da quelle tre forme, e'
un'**ancora falsa**: un `.row` che il kit non ha in quel punto. Il predicato del
piano era giusto e la sua conclusione no, e a separarle e' bastata una misura.

**Sciolti 14 nodi** (4 lg · 4 md · 3 sm · 3 xs): i due `slick-scroll
slick-scroll-items-evidence` di `home` e `brand`, `card-trendy-single` di `home`,
e il `link` di `glossario` a lg e md.

### E la regola di eredita' della voce 1 e' giusta a metà

La voce 1 aveva scritto: *«l'istanza eredita dal guscio il sizing, letto prima di
muovere»*. Applicata qui ha allargato il `link` di `glossario — lg` di **1023
px**: il guscio era `FILL` (1140) e il figlio `HUG` (117), e forzare `FILL` sul
figlio gli passa uno stiramento che il guscio assorbiva.

> **Un guscio `FILL` con un figlio `HUG` non trasmette il FILL al figlio: lo
> consuma.** La regola corretta e' che **il figlio conserva il proprio sizing**, e
> lo scioglimento e' geometry-preserving solo se (a) il figlio non e' `FILL` su un
> asse su cui il guscio non e' `FILL`, e (b) dove il figlio non riempie l'asse
> counter del nonno, il nonno allinea a `MIN`.

> **E il difetto non muoveva un'altezza: `dh` era 0.** Il cancello delle 200
> altezze non l'avrebbe visto — e' la classe «difetto di sola larghezza» che
> questo repo ha gia' pagato piu' volte. L'ha nominato la misura `dx/dy/dw/dh`
> messa *dentro* la passata. Riparato riportando il `link` a `FIXED 117`, la
> misura delle tre bande sorelle, con `x` invariata perche' il nonno e'
> `VERTICAL` + `counterAxisAlignItems: MIN`.

Con la regola corretta: **10 sciolti su 10, `dx = dy = dw = dh = 0` su ognuno**,
zero scarti dal pre-controllo, zero falliti.

> **Lo stesso nodo puo' essere un guscio nudo a due bande e un portatore alle
> altre due.** `row (mostra altri)` di `glossario` porta `paddingTop: 8` a sm e
> xs e niente a lg e md: sciolto dove non porta, tenuto dove porta. L'incoerenza
> fra bande che ne risulta non e' un difetto introdotto — e' la conseguenza
> fedele di due bande che davvero differiscono, e il predicato va applicato **per
> banda**, che e' cio' che un taglio interlacciato per banda fa da se'.
> ⚠ Voce nuova: quell'8 a sm/xs contro 0 a lg/md e' un'asimmetria di autorazione
> da verificare contro il kit nel prossimo giro di `glossario`.

## Cancello

- **200 righe, quattro parti identiche alla cifra** al baseline —
  167 650,6424 · 130 525,0096 · 129 174,3335 · 128 995,4197 = **556 345,4052**;
  `ok: true`, zero stantie, zero sbordi, zero `troppoGrandi`. Eseguito **due
  volte**: dopo i ritagli e dopo gli scioglimenti.
- **La base sul disco non si muove** (`git status` pulito su
  `scratchpad/ciclo-schermate/`), che e' la forma piu' economica di dire che il
  cancello non si e' mosso.
- Controllo visivo su `vol-01 — xs` (2295) e `bacheca — xs` (1163,89), le due
  schermate fra le piu' toccate: rendono ai loro valori chiusi, senza contenuto
  vagante. La pista chip di `bacheca` resta tagliata, ed e' giusto — e'
  `scroll-content-x`, nell'elenco dei ritagli veri.

> **Che il cancello non si muova non e' un effetto collaterale: e' la verifica.**
> Un ritaglio non impagina, quindi le altezze non possono muoversi; e uno
> scioglimento che conserva il sizing e' neutro per costruzione. Un delta ≠ 0
> avrebbe detto che il ritaglio era portante o che il sizing e' andato perso.

⚠ **L'undo dei 966 e' il censimento, non la lista degli id**: la risposta delle
quattro chiamate di scrittura e' stata troncata a 20 kb, quindi gli id non sono
tutti nel diario. La classificazione e' pero' riproducibile — lo stesso script
rieseguito ora trova **0 da togliere** — e la resa e' invariata per costruzione.

## Che cosa resta della semplificazione

I 178 monofiglio nudi meno i 14 sciolti fanno **164 nodi**, e **ognuno nomina un
elemento del kit**: `col-sm-12 > TEXT` (7/banda), `col-xs-12 > FRAME` (6),
`col-md-4 > INSTANCE` (5), `list-check`, `row > col`. Per il passo 2 del
predicato restano tutti. L'unica famiglia con un nome che il kit non ha e'
`colonna` (2/banda, **8** file-wide).

Quindi: **la parte meccanica della semplificazione e' finita, e vale 14 nodi su
3983.** Ora che i 966 ritagli non sono piu' un portatore, i candidati
ri-censiti restano quelli: togliere il ritaglio ha reso nudi soprattutto nodi
con **piu' di un figlio** (`main-pills-wrap`, `box-editable-area`, `fieldset`),
che non sono dissolvibili.

Restano dal piano, ri-ordinate sulla misura:

| | classe | misura | rischio |
|---|---|---|---|
| **B** | pin di modo ridondanti | 1162 pin, 21 discordanti | basso |
| **C** | `fieldset` / `box-editable-area` → componente | `fieldset` 12/banda, **0 monofiglio**, 3 firme di contenuto | medio |
| **D** | `container` + `content` | −1 livello, serve prova controllata su copia | **alto** |
| **E** | i ritagli sui MAIN di libreria | non censiti: un ritaglio sulla main propaga a ogni istanza | medio |

La **E** e' nuova e viene da questo giro: il perimetro qui erano i nodi *di
pagina*, e un `clipsContent` su una main non lo vede nessuna camminata che si
fermi agli slot.
