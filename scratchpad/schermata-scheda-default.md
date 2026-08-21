# `scheda-default` — chiusa il 21/08 a Σ 0,06

La pagina più grande del file (16.254 a xs, 19 blocchi) e mai aperta prima. Come `brand`,
**tutti i blocchi sono già a delta zero**:

| | xs | sm | md | lg |
|---|---|---|---|---|
| Σ\|Δ\| dei 19 blocchi | 0,05 | 0 | 0 | 0,01 |

Diff a blocchi 8×8 a xs: **12,11 %** — più basso di `brand` (20 %) non perché sia più fedele,
ma perché è meno densa di testo per pixel. *La percentuale non è confrontabile fra pagine di
densità diversa: dice dove guardare, non dà un voto.*

## Il blocco prezzo: il totale giusto con le righe nel posto sbagliato

Ordinando le 289 regioni di diff per gravità, la prima è il blocco prezzo dell'advantage.

| voce | kit (rel. allo spec) | Figma prima | dopo |
|---|---|---|---|
| `price-info` | 4 | 4 | 4 |
| `price-detail` | 32 | 32 | 32 |
| `discount` | **70** (xs) · **74** (lg) | 78 · 82 | **70 · 74** |
| `price-subinfo` | **98** · **102** | 106 · 110 | **98 · 102** |
| altezza dello spec | 134 · 138 | 134 · 138 | 134 · 138 |

> **Il totale era esatto e due righe su quattro erano nel posto sbagliato.** Figma aveva 8 di
> troppo fra `price-detail` e lo sconto (un `paddingBottom: 8` che nel kit non si vede: il
> `margin-bottom` di `.price-detail` è coperto dal `margin` dell'`inline-block`, e l'unico
> spazio reso è quello dell'inline-block — `my-1` = 4 a xs, `mt-sm-2` = 8 da sm) e 8 di meno in
> coda (manca il `margin-bottom: 8` di `.price-subinfo`). I due si annullavano, quindi
> **nessuna misura di altezza poteva vederlo**: la scatola è 134 in entrambi i casi.

La correzione è un **trasferimento** — 8 da `price-detail` a `price-subinfo` — quindi
**invariante per costruzione**: l'altezza di ognuna delle 8 varianti è identica prima e dopo, e
le 200 bande di pagina non si muovono di un millesimo. È la forma sicura per toccare un
componente condiviso da undici schermate chiuse (a01–a06, b01–b05, scheda-default).

> Il nono valore del set (`type=level`) non ha né `price-detail` né `price-subinfo`: la guardia
> lo salta invece di inventargli una firma.

## Chiuso anche

La freccia del `<select>` di «Come attivarla», che qui **mancava del tutto** (v.
`scratchpad/schermata-brand.md`).

## Da guardare ancora

Le altre regioni in cima alla classifica sono spostamenti sub-pixel (l'illustrazione del
wizard, ~4px in orizzontale) e antialiasing di testo: vanno misurate prima di chiamarle difetti.

## I link inline del corpo: 11 nel kit, 2 in Figma (21/08)

Il diff a blocchi a lg ha messo in cima due righe di testo dove il kit rende un **link**
(blu `#0047BB` + sottolineatura) e Figma un testo corrente nero. Censito il kit
(`scratchpad/sonda-link-inline.mjs`): **11 link inline del corpo**, tutti `#0047BB` +
`underline`, peso 400, stesso corpo del paragrafo che li contiene. In Figma erano **2**.

| | kit | Figma prima |
|---|---|---|
| `Nuove condizioni economiche` (box-messages) | blu, sottolineato | ✅ ma con blu **letterale** |
| `non consectetur nibh interdum` | blu, sottolineato | ✅ legato a `color/interaction/default/label/enabled` |
| gli altri **9** | blu, sottolineato | ❌ nero, senza sottolineatura |

Scritti come **intervalli di testo** (`setRangeFills` + `setRangeTextDecoration`) su 7 nodi
per banda, col paint **ri-legato** a `color/interaction/default/label/enabled` — che è il
portatore già usato dall'unico dei due esemplari fatti bene. Verifica in chiamata pulita:
**11 intervalli blu e sottolineati per banda su tutte e quattro**, e tutti legati (l'unico
letterale rimasto, quello del `box-messages`, è stato legato nello stesso giro).

**Cancello: 200 altezze, Σ 539.215,4913 — identica alla cifra prima e dopo.**

> **Prima di modellare un ruolo, chiedi chi lo porta già — e guarda se i due precedenti
> concordano.** Il file aveva due link inline fatti bene e li aveva fatti in **due modi
> diversi**: uno col blu letterale, uno legato al semantico. L'incoerenza fra fratelli dice
> quale dei due è il modello, senza bisogno del kit — ed è il legato, perché è l'unico che
> sopravvive a un cambio di palette.

> **Un difetto che non muove nessuna altezza non è un difetto piccolo: è un difetto che
> nessuna misura poteva trovare.** Nove link su undici erano testo nero in una libreria che
> il cancello delle 200 altezze certifica ferma alla cifra, e che il diff a blocchi accendeva
> come «antialiasing di testo» insieme a tutte le altre righe della pagina. Lo ha nominato il
> **ritaglio affiancato a scala 1**, che è l'unico strumento che distingue *testo diverso* da
> *testo spostato di un pixel*.

> **La domanda «testo diverso o testo spostato?» ha una risposta meccanica.** Per ogni
> regione si cerca lo scostamento `(dx,dy)` che minimizza la differenza
> (`tools/gate/scostamento.py`): se esiste un `dy = ±1` che la dimezza, è rasterizzazione; se
> nessuno scostamento la abbassa, è contenuto. Delle otto regioni in cima alla classifica,
> sei erano `dy=+1` e due erano i link.

## L'ombra che il kit dichiara e non rende

Il confronto delle **fasce** (`tools/gate/fasce_png.py`) — non le altezze, non i blocchi — ha
nominato una banda dove Figma dipinge un pannello con bordo e ombra e il kit lascia il fondo
pagina: il `box-message` dell'avviso «Nuove condizioni economiche».

Misura dal DOM su **tutte e cinque le pagine del kit che usano `.box-messages`**
(`scheda-default`, `form-01`, `vol-01`, `posteid`, `conti`) × 4 bande: **`box-shadow: none`
su tutte, sempre.** Il CSS lo dice due volte — il blocco `box-shadow` di
`.box-messages.box-messages-small` è **commentato** (`core.css:11402-11409`) e la regola base
non ne dichiara nessuna. Tolto lo stile `elevation/responsive` dalle 4 varianti di
`box-message/default/small` (`2230:23164`), con l'ancora scritta nella descrizione del set.
**200 altezze ferme alla cifra**; la fascia `623..675` combacia ora al pixel.

> **La ricetta della superficie non è universale, e questa è la terza eccezione.** Dopo la
> tabella (`border-collapse: separate`) e i controlli di `text-field/*`, il `box-message`:
> dipinge un fondo e un raggio **senza elevazione**. Applicargliela è un errore di *ruolo*,
> e nessun censimento sui valori lo trova — lo stile è quello giusto, applicato dove non va.

> **Il resto della famiglia non aveva il difetto, e questo è un dato.** Delle 27 varianti
> `box-message/*` del file solo le 4 di `small` portavano l'ombra: `medium` e `large` sono
> gusci trasparenti che dipingono più in basso. *Prima di allargare una correzione a una
> famiglia, censisci la famiglia: qui il raggio d'azione era un quarto di quello che sembrava.*

⚠ Aperta di passaggio: il kit dà **due** `.box-messages.box-messages-small` a `posteid`, e in
Figma quella schermata ne ha **zero istanze**. Non è di questo giro — `posteid` non è aperta —
ma il numero c'è.

## L'onda che mancava a dieci pagine (21/08)

Il confronto delle fasce ha nominato una seconda banda: dove il kit sfuma il blocco azzurro
nel bianco con un'**onda**, Figma taglia dritto. È il paio di pseudo-elementi di
`.content-multiwrap.content-multiwrap-pattern` (`core.css:8157-8194`), e in Figma **non
esisteva affatto**.

> **Prima di riusare una famiglia, chiedi quale REGOLA CSS la produce.** `.atom/content-pattern`
> c'era già e sembrava la stessa cosa: è un'altra regola
> (`#content-abstract.concept-app.content-pattern::after`), un altro asset
> (`bg-pattern-cyan-0N.png`, 3300×**800**, contro `bg-pattern-content-0N-cyan.png`, 3300×**100**)
> e un'altra altezza (**120** contro **28**). E c'è una differenza di forma che decide gli assi:
> quella è un pezzo solo sotto la fascia, questa è un **paio** — sopra e sotto il blocco.

Costruito **`.atom/content-multiwrap-pattern`** (`15136:5866`, page Section), assi
`pattern` (01 · 02) × `bordo` (top · bottom) = 4 varianti, con la costruzione già collaudata su
`.atom/content-pattern/reverse`: box alto 28 che ritaglia, dentro il PNG a grandezza naturale
col vincolo **CENTER** in orizzontale (che *è* `background-position: center`) e MIN/MAX in
verticale (che è `top` / `bottom`).

Misura dal DOM su `scheda-default` a 414·768·1024·1334: **nessuna varianza di banda** — 28 di
altezza, larghi quanto la banda, `50% 0%` e `50% 100%`, `background-size: auto`, sempre. A
differenza di `.atom/content-pattern`, a xs il kit **non** li spegne.

Posate **88 istanze** — 11 blocchi × 2 onde × 4 bande — su `scheda-default` (×2), `a01`–`a06`,
`myposte-index`, `bacheca-messaggio`, in `layoutPositioning: ABSOLUTE` dentro lo slot `Wrap`,
con vincolo verticale MIN (`y = 0`) e MAX (`y = altezzaSlot − 32`). **200 altezze ferme alla
cifra**: sono fuori flusso per costruzione, ed è esattamente il motivo per cui la loro assenza
è sopravvissuta a ogni cancello numerico da agosto.

> ⚠ **`home` è l'undicesima pagina e non ha preso l'onda, perché il suo blocco non è
> modellato.** Il suo `content-main` non porta i `component/main/multiwrap/*` e la fascia
> azzurra occupa **tutti i 592** dove il kit ne dà **530** (29 di bianco sopra, 33 sotto). Il
> totale del blocco torna lo stesso — 592 in entrambi — perché il contenuto interno è 62 più
> alto: due errori che si annullano. Le onde lì cadrebbero **dentro** l'azzurro, quindi la voce
> resta aperta con la misura, e l'onda si posa dopo. `home` è dichiarata chiusa a Σ 0,06.

## Le pillole showcase: centrate a xs, e non era il titolo

Il diff a **regioni** a xs ha messo in cima otto righe di testo con uno scostamento orizzontale
che **cambia riga per riga** (dx −7, −3, −3): la firma di un testo *centrato* letto come
allineato a sinistra, non di un margine sbagliato.

`core.css:13383`, dentro `@media (max-width: 767px)`:
`.main-pills.main-pills-showcase .box-editable-area, … .btn-container { text-align: center }`.
Misurato su entrambe le pagine che hanno la pillola (`scheda-default` ×2, `brand` ×1) alle
quattro bande: **center a xs, start da sm**, senza eccezioni.

In Figma il **titolo** era già centrato — lo copre la regola `.main-pills h2` già nota — ma gli
**8 paragrafi** erano a sinistra a xs, e il **`btn-container` era centrato a tutte e quattro le
bande**. Corretti entrambi i versi. 200 altezze ferme.

> **Una regola che centra un blocco intero non si vede dove il blocco ha un elemento solo.** Il
> titolo era giusto per un'altra ragione, e il fatto che *lui* fosse a posto rendeva la pillola
> plausibile a colpo d'occhio. Il rilevatore che li separa non è l'occhio: è che uno scostamento
> **costante** è un margine e uno **variabile riga per riga** è un allineamento.

## Il prezzo: una rampa che tre misure concordi avevano negato

Terza cosa nominata dal diff a regioni a xs, e la più istruttiva. `250 mila €` in Figma era
identico a xs e a lg; il kit lo rimpicciolisce a xs:

| | xs | sm · md · lg |
|---|---|---|
| `.price-detail .price-value` | **36**/34 | 40/34 |
| `.price-supvalue` e `.price-currency` | **20**/26 | 24/26 |

`core.css:11696·11704·11719` e la media query `max-width: 767px` a `:13128-13146`. Misurato dal
DOM su **sei pagine** (`scheda-default`, `a01`, `a06`, `b01`, `gamma`, `cerca-risultati`,
`menu`) × 4 bande, senza eccezioni. Le interlinee **non** variano.

> **Tre misure concordi non dicono niente su una rampa se condividono la banda.** La
> descrizione di `component/pricing/price-cent/font-size` diceva «**24, non responsive**» e
> portava la sua prova: «misurato sul DOM in TRE contesti» — `vol-01`, `a0…`, e un terzo. Tutti
> e tre **a lg**. È la stessa forma dell'errore già pagato sul marchio dell'header («una misura
> fatta dove due errori si annullano conferma qualunque cosa»), qui in versione temporale: una
> misura ripetuta *nella banda in cui la rampa è piatta* non può falsificarla.

> **E la rampa del carrello è un'altra, e va lasciata dov'è.** `.abstract-cart` dà 20/26 a
> **tutto** a xs *e* sm, poi la base da md (`core.css:6738`, `:6761`). Non consuma questi token
> — verificato: dei 200 frame, gli 8 slug che usano `component/pricing/detail-{unit,cent}` non
> includono `vol-01`. Due ancore diverse restano due token.

Corretti i due `font-size` al solo modo xs. **200 altezze ferme alla cifra** (le interlinee non
cambiano, e la riga è una sola), larghezze rese **70 · 40 · 14** a xs contro le **68,86 · 43,88
· 13,59** del kit. Diff a blocchi a xs **11,23 % → 11,19 %**.

## L'illustrazione: la scatola era giusta e l'inchiostro no

Quattro delle sei regioni in cima al diff a xs erano la stessa illustrazione ripetuta
(`ico-cloud-lettera`, le card reactive). La **scatola** combaciava al pixel — `picture-wrap`
390, istanza 160×160 a `dx = 115`, cioè centrata come nel kit — e a divergere era
**l'inchiostro**: il gruppo vettoriale dentro il componente misurava `158,3 × 148` a `(3,85, 6)`
dove l'SVG del kit dichiara `152,46 × 147,4` a `(4, 6)`.

Il valore giusto non si stima: `getBBox()` sul `<g>` dell'SVG, letto in Chromium, lo dà al
centesimo. Portati i due gruppi (`ico-cloud-lettera` e `ico-cloud-raccomandata`, entrambi
COMPONENT della page `Asset`) a quella scatola. Verifica **empirica** sul render, che è il
giudice: l'inchiostro dell'illustrazione sulla pagina è ora `x 131..275, y 10038..10184` — la
**stessa identica** bbox del kit. Diff a blocchi a xs **11,19 % → 10,66 %**, 200 altezze ferme.

> **Un'importazione SVG può stirare il disegno senza sbagliare la scatola.** Il componente era
> 160×160 come il `viewBox`, e ogni censimento dimensionale lo dava per giusto; a essere
> deformato era il contenuto, del 3,8 % in orizzontale. È il gemello del difetto di `landing`
> («il bounding box di un gruppo vettoriale non è il suo inchiostro»), visto dall'altro lato:
> lì la scatola era sbagliata e l'inchiostro andava trovato per interpolazione, qui la scatola
> era giusta e l'inchiostro **è dichiarato dal file**.

> **`x` e `y` di un nodo sono RELATIVE al genitore, e `absoluteBoundingBox` no.** Scrivendo
> `g.x = bb.x + spec.x` con `bb` assoluto ho spedito i due gruppi a `dx 505` e `dy 9463`. Non è
> un errore di calcolo: è aver letto in un sistema di coordinate e scritto nell'altro. Si
> riconosce subito perché il numero è assurdo — ed è l'unica ragione per cui non è costato nulla.

## Il marchio del footer, più piccolo del kit su tutte e 50 le pagine

Il diff a regioni a **sm** ha messo in cima una regione con `picco 150` sul piede: il marchio
`Posteitaliane`. Misurato l'inchiostro sui due PNG, `x 26..149` nel kit (**124 × 16**) e
`x 24..140` in Figma (**117 × 15**) — il 5,4 % più piccolo, e 2px più a sinistra.

La causa è la stessa dell'illustrazione, un piano più su: **l'istanza era stata dimensionata
sulla SCATOLA della main remota, non sul suo inchiostro.** La main `Type=transparent bg` è
148 × 20 con inchiostro 146,66 × 18,99; l'istanza a `118,4 × 16` (fattore 0,8) dà inchiostro
117,33 × 15,19. Il kit invece dichiara l'inchiostro: il PNG `logo-poste-italiane-medium.png` è
128 × 16 **con 2px trasparenti per lato**, quindi il disegno è 124 × 16.

Corrette **4 varianti su 6** del set `Footer` (`pubblica sm` e `md`, `privata sm` e `md`):
l'istanza va a `125,13 × 16,85` — il valore per cui l'inchiostro esce **124 × 16** — e il
`wrap-logo` le lascia esattamente quella larghezza col padding, compensando in verticale perché
l'altezza non cambi. Verifica sul render di pagina a sm: **123 contro i 124 del kit**, cioè
combacia a meno dell'antialiasing. **200 altezze ferme alla cifra.**

⚠ **Le due varianti `xs` sono state RIPORTATE INDIETRO, ed è la parte istruttiva.** Lì il wrap è
fluido (743, marchio centrato), quindi la misura non si può guidare col padding; provate le altre
due strade e fallite entrambe:
- **`resize()` sull'istanza**: la scatola propaga (l'istanza di pagina legge 125,13) ma la
  **vernice no** — il render resta 117. Non è la cache: due scatti con md5 diversi danno lo stesso
  numero, e `absoluteRenderBounds` del vettore resta 117,33 dopo `visible` off/on, dopo
  `resetOverrides()`, dopo `swapComponent` sulla stessa main e dopo un `resize` sull'istanza (che
  è un **no-op**: l'istanza è struttura interna di `Footer`).
- **`FILL` + `maxWidth` sul wrap fluido**: stesso esito.
- **un `logo-box` fisso dentro il wrap**: funziona sulla main e fa **crescere di 0,85 due
  schermate chiuse** (`cerca-mappa` e `cerca-risultati-luoghi`, che usano proprio la variante
  `pubblica xs` e il cui `wrap-logo` sull'istanza resta `HUG` mentre sulla main è `FIXED`).

Ripristinate a `118,4 × 16`, Σ torna alla cifra. **Voce aperta con la misura**: a xs il marchio del
piede è 117 dove il kit dà 124, su tutte le 50 pagine.

> **Il fattore di scala giusto non è quello che fa combaciare le scatole.** Il kit misura
> l'inchiostro (il PNG ha un margine trasparente), la library misura la scatola (il vettore ha
> un margine geometrico), e i due margini non sono lo stesso numero. Chi scala «128 → 118,4
> perché la main è 148» ottiene una scatola plausibile e un disegno più piccolo del 5 %.

> **La cache di `get_screenshot` ha mentito una seconda volta, e questa volta a favore
> dell'immobilismo.** Dopo la correzione lo scatto rendeva ancora 117 e il diff a blocchi era
> **identico alla cifra** — cioè la prova più convincente possibile che non fosse successo
> niente. A dirlo è stata la rilettura del nodo (125,13 su tutte e tre le bande, `overrides: 0`)
> e poi `await node.screenshot({scale: 4})`, che rasterizza al momento. *Un diff che non si
> muove non prova che il file non si sia mosso: prova che il PNG è lo stesso.*

> **Una misura guidata dal LAYOUT propaga alle istanze; una scritta con `resize()` su un'istanza
> annidata dentro un componente no.** È la differenza fra le quattro varianti che si sono
> corrette e le due che non si lasciano correggere, e vale come regola generale: quando una
> scrittura sulla main arriva all'istanza come *scatola* ma non come *resa*, il carrier
> sbagliato è la resize — si cerca il modo di far calcolare quella misura all'auto-layout.

> **Un delta di 1,7 su 539.215 ha nominato due schermate chiuse.** Il cancello delle 200 altezze
> non serve solo a dire «non è cambiato niente»: la sua cifra decimale dice *quali due pagine* si
> sono mosse e di quanto — qui `+0,85 × 2`, cioè esattamente l'altezza in più del marchio, su
> due delle tre pagine che usano la variante `pubblica xs`.

## Chiusura

| | xs | sm | md | lg |
|---|---|---|---|---|
| altezza | 16253,98 | 11083,69 | 10611,78 | 10557,60 |
| kit | 16253,94 | 11083,69 | 10611,78 | 10557,59 |
| Δ | +0,05 | +0 | −0 | +0 |
| blocchi 8×8 | **12,11 → 10,67 %** | **8,83 → 8,45 %** | **8,54 → 8,32 %** | **7,36 → 7,25 %** |

**Σ\|Δ\| 0,06**, cioè il kit al pixel su tutte e quattro le bande. Cancello delle 200 altezze
fermo alla cifra (539.215,4912) dopo ognuno dei sei interventi — che è il fatto centrale di
questo giro: **nessuno dei difetti trovati muoveva un pixel di altezza**, e nessuno sarebbe stato
trovato da una misura di geometria.

Residui dichiarati, tutti misurati:
1. **Antialiasing del testo**, che su una pagina lunga 16.000px domina il diff a blocchi. Il
   discriminante è meccanico: per ogni regione si cerca lo scostamento che minimizza la
   differenza — se esiste un `dy = ±1` che la dimezza è rasterizzazione, se nessuno la abbassa è
   contenuto.
2. **±2px sui paragrafi centrati** della pillola showcase: a scatola identica, Figma e Chromium
   centrano una riga in punti che distano fino a 2px, e lo scostamento **cambia riga per riga**.
3. **Il marchio del piede a xs**, 117 contro 124 (v. sopra: la correzione non propaga, ed è una
   voce di sistema, non di questa schermata).
4. **La foto della pillola showcase a md**, che differisce di ~2px nel crop interno a scatola
   uguale (regione larga e tenue, `picco 44`).

## Il quadratino dell'icona del `box-message` (21/08, rilievo dell'utente)

*«Mi sembra che icona e suo colore di sfondo non coincidono.»* Misurato, ed erano **tre** cose,
tutte sul quadratino `.icon.icon-small-square` di `box-message/default/small`.

| | kit | Figma prima |
|---|---|---|
| fondo, `state=info` | **`#DAE2FF`** (`core.css:11447`) | **`#F2F8FF`** — il ciano di pagina, via `color/feedback/surface/info-light` |
| fondo, gli altri tre stati | `#FFE9E5` · `#FFF0E5` · `#EFF9EC` | ✅ giusti, e legati ai fratelli `color/feedback/surface/{error,warning,success}` |
| raggio | `border-radius: 20%` di 32 = **6,4** (`core.css:7898`) | **4** su tutte e quattro |
| glifo | scatola **24**, inchiostro reso **20** | scatola **19,2**, inchiostro **16** |

> **Tre fratelli su quattro erano giusti, e il quarto sbagliava.** L'incoerenza dentro il set
> nomina il difetto *e* il token: gli altri tre usano `color/feedback/surface/{error,warning,
> success}`, quindi quello che manca è `color/feedback/surface/info` — che esiste, vale
> `#DAE2FF`, e non lo consumava nessuno. Chi aveva scelto `…/info-light` aveva preso un token
> **plausibile** (è pure «info») col valore della pagina, non quello del messaggio.

> **E il glifo era piccolo per un motivo che non si vede guardando il numero.** La scatola era
> 19,2 invece di 24 — ma l'inchiostro della libreria è l'83 % della scatola *come nel kit*
> (16/19,2 e 20/24 sono lo stesso rapporto), quindi portare la scatola a 24 porta l'inchiostro
> a 20 e chiude il difetto senza toccare l'icona. Il rapporto giusto è la prova che la libreria
> ha il glifo giusto: a sbagliare era solo la misura in cui era stato messo.

⚠ **E il glifo ha richiesto la stessa leva del marchio del piede**: un `resize()` sull'istanza
dell'icona ha spostato la **scatola** e non la **vernice** — l'inchiostro è rimasto 16, in alto a
sinistra invece che centrato. Ha funzionato dare l'**auto-layout** al quadratino (`HORIZONTAL`,
`CENTER`/`CENTER`, padding 4, 32×32 fisso) con l'icona a `FILL`, cioè far calcolare la misura al
layout. I 1-2 `VECTOR` residui di ogni variante — spenti, retaggio di quando il glifo non era
un'istanza — sono passati in `ABSOLUTE` per non entrare nel flusso.

200 altezze ferme alla cifra. Fondo verificato sul render di pagina (quadratino `#DAE2FF`,
32×32, alla stessa `x,y` del kit); glifo verificato sul render **del nodo**, perché il raster di
pagina di `get_screenshot` è tornato con **lo stesso md5** su due URL diversi — la cache già
documentata oggi.
