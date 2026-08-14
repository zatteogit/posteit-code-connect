# Schermata `cerca-risultati` — aperta e scomposta (14/08)

**Prima aperta della fascia col form**, cioè la prossima secondo la priorità dell'utente
(`python3 tools/gate/classifica.py --form`). Σ **761**, delta **+282 / −83 / −249 / −147**.
`lg` si misura a **1200**, non 1334: la sezione Cerca disegna il frame lg a quella larghezza.

## I quattro blocchi

Il kit e Figma hanno **lo stesso numero di blocchi `main > .content`** (4) e si corrispondono
uno a uno — il che rende il confronto diretto.

| blocco | | xs | sm | md | lg |
|---|---|---|---|---|---|
| 1 · ricerca (`display-pop`) | kit | 202 | 238 | 248 | 268 |
| | **Δ** | **0** | **0** | **0** | **0** |
| 2 · `content-multiwrap` (filtri) | kit | 779 | 528 | 550 | 514 |
| | **Δ** | **+36** | **+36** | **−86** | **−38** |
| 3 · risultati correlati | kit | 1813 | 1199 | 1179 | 1185 |
| | **Δ** | **+226** | **−129** | **−165** | **−117** |
| 4 · aiutaci a migliorare | kit | 408 | 288 | 288 | 288 |
| | **Δ** | **+20** | **+10** | **+2** | **+8** |

(I numeri del kit includono il `margin-bottom` del blocco — 16 · 24 · 32 · 32 sui primi tre,
0 sull'ultimo — perché in Figma quel margine è il `paddingBottom` del blocco, ed è già così:
`0/16`, `0/24`, `0/32`, `0/32` e `0/40` sull'ultimo.)

## Cosa dicono i numeri, prima di misurare più a fondo

- **Il blocco 1 è chiuso.** Non è poco: significa che testata, `container` e il blocco di
  ricerca sono già fedeli, e che il difetto non è di impaginazione generale.
- **Il blocco 3 è il lavoro**, e ha la firma già vista sulle concept: **molto positivo a xs,
  negativo da sm**. Su questo kit quella forma è quasi sempre una **larghezza** — è la
  larghezza a decidere quante righe fa il testo — non un valore.
- **Il blocco 4 è +20 / +10 / +2 / +8**: piccolo ma non costante, quindi non è un padding
  mancante. Va scomposto per ultimo.
- **Il blocco 2 cambia segno fra sm e md** (+36 → −86): due cause diverse, o una sola che
  scatta a md. `.content-multiwrap` senza il modificatore `pattern` (verificato nel censimento
  del 14/08: `cerca-risultati` porta `content content-multiwrap display-pop`, cioè la forma
  **senza** chrome, quella corretta per Concept B).

---

## Il blocco 3, scomposto — e due difetti strutturali corretti

`.container` → riga del titolo + `.row-space` con i cinque risultati. Le **larghezze
combaciano** su entrambi i lati (414 e 1164 il container, 390 e 1140 il contenuto), quindi
l'ipotesi «è una larghezza» qui **non regge**: il difetto è dentro le righe.

| | kit | Figma (prima) | Δ |
|---|---|---|---|
| riga del titolo, xs | 68 | 36 | **−32** |
| riga del titolo, lg | 74 | 42 | **−32** |
| `.row-space`, xs | 1713 (+16 di `margin-top`) | 1987 | +258 |
| `.row-space`, lg | 1055 (+24) | 994 | −85 |

**Difetto 1 — i margini dell'`h2`.** `h2.content-heading` ha `margin: 24 0 8` e la riga del
kit li conta: 24 + 36 + 8 = 68 a xs, 24 + 42 + 8 = 74 a lg. Il **−32 costante** era tutto lì.
Corretto come `padding` 24/8 sulla cella del titolo, alle quattro bande.

**Difetto 2 — un `gap` che il kit non ha.** Le cinque `.row` dei risultati sono **adiacenti**:
617 + 525 + 250 + 276 + 45 = 1713, cioè esattamente l'altezza della `.row-space`, senza
spazi. Figma ne metteva **24 fra una e l'altra**, cioè +96. Portato a 0.

Dopo le due correzioni il blocco 3 passa da **+226 / −129 / −165 / −117** a
**+162 / −193 / −229 / −181**: −64 per banda, esattamente +32 − 96.

> **Il numero peggiora e il modello migliora, ed è la stessa cosa che è successa su `b03`.**
> Le due correzioni sono provate contro il DOM e **indipendenti dal contenuto** delle righe;
> il residuo che resta è il contenuto, riga per riga, e va scomposto separatamente. Σ di
> pagina 761 → 793.

## Il residuo, riga per riga — è il lavoro che resta

| riga | kit xs | Figma xs | Δ | kit lg | Figma lg | Δ |
|---|---|---|---|---|---|---|
| 1 `panel-cards-detailed` | 617 | 517 | −100 | 318 | 210 | −108 |
| 2 `panel-cards-detailed` | 525 | 541 | +16 | 232 | 234 | +2 |
| 3 `panel-cards-detailed` | **250** | **541** | **+291** | 232 | 234 | +2 |
| 4 `panel-cards-default-icon` | 276 | 224 | −52 | 212 | 144 | −68 |
| 5 `col-sm-12.text-center` | 45 | 52 | +7 | 61 | 52 | −9 |

> **La riga 3 non è sbagliata di 291: è una copia della riga 2.** A xs Figma le rende
> entrambe **541**, mentre il kit dà 525 e **250** — la terza ha meno contenuto. A lg le due
> coincidono davvero (232 e 232), ed è per questo che il difetto si vede a una banda sola.
> *Due righe identiche dove il kit ne ha due diverse è contenuto duplicato, non una misura da
> aggiustare.*

Le righe 1 e 4 sono **negative a tutte e due le bande** (−100/−108 e −52/−68): lì manca
contenuto, non spazio.

## Altri due difetti strutturali, corretti nello stesso giro

- **Il `margin-bottom` dei pannelli non era modellato.** `.panel-cards` ha
  `margin-bottom` **16 · 24 · 32 · 32**, cioè esattamente `component/main/section/margin-bottom`,
  che esisteva già. Il pannello **dipinge**, quindi il margine è andato sulla riga che lo
  contiene, non su di lui. Quattro righe × quattro bande.
- **Il bottone della CTA era a taglia fissa.** Il kit dà `.btn-responsive` **36 a xs·sm e 52 da
  md**, più `margin-bottom: 8`. In Figma era 52 a tutte le bande.

> **`Size=xs` non è la rampa: fuori da un `button-group` è un letterale.** Impostandolo il
> bottone è andato a **36 a tutte e quattro le bande** — cioè l'errore opposto. La rampa la
> porta l'**alias per modo** `component/button/group/responsive-size`, con
> `setProperties({ Size: createVariableAlias(v) })`. Sui bottoni dentro il gruppo `Size=xs`
> *sembrava* funzionare perché lì l'alias c'è già un livello più su.

Dopo: la riga della CTA è a **−1** alle quattro bande (il residuo è la `.row.collapse` alta 1
che il kit conta), e il blocco 3 passa a **+218 / −105 / −93 / −69**. Σ di pagina **761 → 609**.

## Il residuo è ora una firma per riga, non un numero

| riga | xs | sm | md | lg |
|---|---|---|---|---|
| 1 `panel-cards-detailed` | −84 | −100 | −76 | −84 |
| 2 `panel-cards-detailed` | +32 | +16 | +10 | +26 |
| 3 `panel-cards-detailed` | **+307** | **+16** | **+10** | **+26** |
| 4 `panel-cards-default-icon` | **−36** | **−36** | **−36** | **−36** |
| 5 CTA | −1 | −1 | −1 | −1 |

- **Le righe 2 e 3 hanno delta identico da sm in su** e divergono solo a xs: è la conferma che
  in Figma sono **lo stesso contenuto**, mentre il kit dà alla terza una card più corta (250
  contro 525 a xs).
- **La riga 4 è −36 costante a tutte e quattro le bande**: una firma così è **un elemento
  mancante di altezza fissa**, non una misura da aggiustare.
- La riga 1 è negativa ovunque (−76…−100): manca contenuto anche lì.

## Restano anche

- **blocco 2** (`content-multiwrap`): +36 / +36 / −86 / −38 — cambia segno fra sm e md,
  quindi o sono due cause o è una che scatta a md;
- **blocco 4**: +20 / +10 / +2 / +8, piccolo ma non costante — non è un padding mancante.

---

# Secondo giro (14/08): il pin del modo, e il bottone che era `Size=default`

Σ **607 → 703**, e il modello è più vicino al kit di prima. Le due correzioni sono provate
contro il DOM e **indipendenti dal contenuto**; il residuo che resta è contenuto, e a quello
il numero di pagina non sa rispondere.

## 1 · Il pin `Responsive` sbagliato (raggio: tutto il file)

Aprendo il blocco 3 a lg, le tre card erano larghe **720 dentro un container da 1140**. Non
era geometria stantia né un `maxWidth` letterale: il legame a `tech/grid/width/content/col-12`
c'era ed era giusto, ma le tre istanze portavano un **pin `Responsive=sm` proprio**, sul frame
`— lg`. Il censimento che ne è uscito (196 frame, 57 pin discordi, 8 famiglie) sta in
[`../pin-modo/RAPPORTO.md`](../pin-modo/RAPPORTO.md). Qui: 4 pin tolti (le 3 card + il
`media-wizard` del blocco 4), pagina **2861 → 2863**.

## 2 · `.btn-xs` è 36 costante, non la rampa responsive

`Card/detailed/bg-stretch` montava due `Size=default` (**52**). Il kit dà
`.btn.btn-xs.btn-default` **36 a tutte e quattro le bande** — non è `.btn-responsive`, quindi
la rampa non c'entra — e `.btn-container` misura **44 costante** (8 di `margin-top` del `.btn`
+ 36), con margini propri `8/0/8/0` a xs e `8/0/0/0` da sm.

Portati a `Size=xs`, il gruppo passa a **52 a xs e 44 da sm**, cioè il kit al pixel.

| riga | xs | sm | md | lg |
|---|---|---|---|---|
| 2 `panel-cards-detailed-bg` | +16 | **0** | −6 | **0** |
| 3 idem | +291 | **0** | −6 | **0** |

**Righe 2 e 3 a delta zero a sm e lg.** Il set ha **un solo consumatore** (`cerca-risultati`,
12 istanze): la correzione sulla main non tocca nient'altro — verificato col checksum delle
196 altezze, che si sposta esattamente di 48×4 e di nient'altro.

> **Il `Size=xs` qui è giusto per la ragione opposta a quella per cui era sbagliato prima.**
> Sulla CTA del blocco 3 (primo giro) `Size=xs` produceva 36 a tutte le bande dove il kit
> vuole la rampa 36·36·52·52, e la rampa la porta l'alias per modo. Qui il kit **vuole**
> 36 costante, perché la classe è `.btn-xs` senza `.btn-responsive`. *La stessa scrittura è
> il difetto in un punto e la correzione dieci centimetri più in là: a decidere è la classe,
> non il componente.*

## 3 · Il `−6` a md, e la coppia che si annulla a lg

Resta un **−6 sul pannello a md e a lg**. A lg non si vede nel totale perché è compensato da
un **+6 del titolo della card**, e la causa di quel +6 è ora nominata (§4). *Due difetti di
segno opposto sulla stessa scatola danno un delta pulito a una banda e sbagliato all'altra:
è la firma della coppia che si annulla, ed è il motivo per cui md e lg divergevano.*

## 4 · Il `display-pop` è per BLOCCO, il pin di Figma è per PAGINA

Il titolo delle card rende **42 in Figma e 36 nel kit** a lg. La causa non è `h3` contro `h2`,
come avevo scritto prima di leggere la regola: `core.css:14393` dice

```
.display-pop *:is(.panel-cards-detailed, .panel-cards-detailed-bg, …) h2,
.display-pop *:is(…) .h2 { font-size: 1.75rem; line-height: 2.625rem }
```

e `.h2` **matcha eccome** un `h3 class="h2"`. Il discriminante è l'antenato: in
`cerca-risultati` **solo i blocchi 1 e 2 hanno `display-pop`**; i blocchi 3 e 4 sono
`<div class="content">` nudi. In Figma invece `Typography Variant=pop` è pinnato **sul frame
di pagina**, quindi vale per tutta la pagina.

Prova controllata, stessa pagina e stesso `.display-pop` nominale: la card del **blocco 2**
(dentro il blocco pop) rende **28/42** a lg, quelle del **blocco 3** rendono **24/36**.

⚠ **E non basta pinnare `default` sul blocco 3**, perché dentro convivono due regole diverse:
- `.content-heading` (il titolo «Risultati Correlati») è **28/42 a lg incondizionatamente** —
  `core.css:14377` non è scopato a `.display-pop`;
- il titolo della card è 28/42 **solo sotto `display-pop`**.

Le due divergono a lg (42 contro 36) e in Figma usano **lo stesso stile `heading/medium`**,
quindi nessun pin di modo può separarle. `heading/medium` modella correttamente il titolo
*della card* (pop-condizionale, alias a `Typography Variant` nella sola colonna lg, come da
regola del 13/08); a mancare è la rampa **incondizionata** di `.content-heading`.

## Cosa resta, in ordine di grandezza

| # | difetto | costo | |
|---|---|---|---|
| 1 | riga 1: Figma rende un **paragrafo** dove il kit ha una `.list-check` di **4 voci** (32·32·56·56 a xs, `li` con padding `4/0/4/24`, `ul` con margini 8/4) | −100 / −116 / −92 / −86 | contenuto |
| 2 | riga 3: è una **copia della riga 2**; nel kit **non ha il `<picture>`** (275 a xs, 200×h da sm) | +291 a xs | serve un booleano `mostra-immagine` sulla card |
| 3 | riga 4 (`Card/simple/icon`): manca la **CTA** — `.btn.btn-xs.btn-default` 36 costante dopo il `<p>` | −36 ×4 | booleano `CTA`, default `false` (10 include su 13 non ce l'hanno) |
| 4 | titolo card: `display-pop` per blocco (§4) | +6 a lg | rampa incondizionata per `.content-heading` |
| 5 | pannello a md e lg | −6 | da scomporre |
| 6 | riga 5 CTA | −1 ×4 | residuo dichiarato (`.row.collapse` alta 1) |
| 7 | blocco 2 e blocco 4 | +36/+36/−86/−38 e +20/+10/+2/+8 | non ancora aperti |

**Su `Card/simple/icon`**: il kit ha 13 include `cards-default-icon-*`; **3 hanno un bottone**
(00a uno, 02 tre, 09 due) e 10 no; **10 su 13 hanno il titolo come LINK**, 3 come TEXT. I due
assi sono indipendenti — 00a ha titolo-link *e* bottone — quindi la CTA è un **booleano**, non
un valore di `CTA-on-title`. Questa pagina è titolo TEXT + un bottone, cioè
`CTA-on-title=false` + `CTA=true`, e oggi l'istanza è a `CTA-on-title=true`: **sbagliata due
volte**.

---

# Terzo giro (14/08): tre difetti chiusi, e il gap che non c'era nel kit

Σ **703 → 430**, delta **−61 / −71 / −189 / −109**. Cancello delle 196 altezze:
**532224,40 → 532045,40**, e i −179 sono **esattamente** la somma delle quattro bande di
questa pagina — nessun'altra si è mossa.

| riga | prima (xs/sm/md/lg) | dopo | kit |
|---|---|---|---|
| 1 `panel-cards-detailed-bg` | −100 / −116 / −92 / −86 | −116 / −116 / −92 / −86 | 617 · 334 · 318 · 318 |
| 2 idem | **+16** / 0 / −6 / 0 | **0** / 0 / −6 / 0 | 525 · 242 · 232 · 232 |
| 3 idem | **+291** / 0 / −6 / 0 | **0** / **0** / −6 / 0 | 250 · 242 · 232 · 232 |
| 4 `panel-cards-default-icon` | **−36 ×4** | **0 ×4** | 276 · 228 · 212 · 212 |
| 5 CTA | −1 ×4 | −1 ×4 (residuo dichiarato) | 45 · 45 · 61 · 61 |

## 1 · La card icona non aveva la CTA mancante: aveva la variante sbagliata

`Card/simple/icon` era montata a **`CTA-on-title=true`**, dove il titolo *è* il link e la
card non ha bottone. Il kit di questa pagina scrive la card **inline** (non da include):
`h3.cards-text-heading` **senza link** + `<p>` + `<a class="btn btn-xs btn-default">`. Cioè
`CTA-on-title=false`, che **la CTA ce l'aveva già**.

> **Una voce di backlog che dice «manca un pezzo» va ri-misurata prima di costruirlo.** Il
> diario del secondo giro prometteva un booleano `CTA` nuovo sul set; il pezzo esisteva, e il
> difetto era di *selezione*. Costruirlo avrebbe aggiunto un secondo portatore della stessa
> presenza — la firma già pagata su `Icon Type`.

Due aggiustamenti sull'istanza, non sulla variante, perché il kit qui **non ha
`.btn-container`**: il `.btn` è figlio diretto di `.cards-content` e `.panel-cards .btn`
azzera il `margin-bottom` (`core.css:9112`), mentre il `margin-top: 8` viene **solo** da
`.btn-container .btn` (`:9118`) — che qui non c'è. Quindi il `button-group/default` va a
**padding 0** (era 8/0/8/0) e il bottone a `Size=xs` (36, non 52), col primario spento:
il kit ne ha **uno solo**.

> **La stessa famiglia serve due forme, e la differenza è d'istanza.** Le altre 36 istanze
> vive di `CTA-on-title=false` stanno su `brand` (include `cards-default-icon-00a`, che il
> `.btn-container` non ce l'ha ma **nemmeno il bottone**: quelle 12 sono sulla variante
> sbagliata, voce aperta) e su `serv-online-spedizioni` (`-02`, che il `.btn-container` **ce
> l'ha davvero**, con tre bottoni). Toccare la variante avrebbe rotto le seconde.

## 2 · `mostra-immagine`: il kit ha già la card senza `<picture>`

La riga 3 era una copia della 2. Nel kit non ha il blocco immagine — ed è una forma
**dichiarata dal kit stesso**: `cards-detailed-bg-stretched-02.html`, che il template Code
Connect già prevede (*«Se l'immagine manca il blocco sparisce del tutto»*). Aggiunto al set
un **BOOLEAN `mostra-immagine`, default `true`**, cablato sul nodo immagine di entrambe le
varianti: nessun consumatore si muove finché non lo si spegne.

> **Spegnere l'immagine non è togliere la colonna.**
> `.panel-cards-detailed-bg.mode-stretch .panel-wrap-right` è `calc(100% − 200px)`
> (`core.css:9284`) **anche nelle card senza `<picture>`** — verificato: a 768 la card senza
> immagine ha `panel-wrap` 518 come quella con immagine, a 1200 938 come l'altra. In un
> auto-layout orizzontale un figlio invisibile non occupa spazio, quindi il primo tentativo
> ha portato la riga 3 a **218 contro i 242 del kit**: giusta a xs, sbagliata a sm. Il
> rimedio è un contenitore `col-picture` **fisso a 200** dentro `wrap`, col booleano sul
> figlio: lo spazio resta, l'inchiostro no. A xs invece il nodo va tolto davvero, perché lì
> l'immagine è **in flusso sopra** il testo — ed è per questo che le due varianti portano il
> riferimento a due profondità diverse.

## 3 · A xs il kit non ha spazio fra immagine e pannello

Il `wrap` della variante `xs` aveva `itemSpacing: 16`. Il kit: `picture-wrap` 275 +
`panel-wrap` 324 + 2 di bordo = **601**, cioè il pannello misurato — **gap 0**. Valeva **+16
su ogni card della famiglia a xs**, ed è la spiegazione del `+16` della riga 2 che il secondo
giro aveva lasciato senza causa.

## Cosa resta

1. **riga 1, −116 / −116 / −92 / −86**: il kit ha una `.advantage-detail` con
   `ul.list-check.list-spaced.mb-1` di **4 voci** (188 · 164 · 140 · 140; `ul` 176 · 152 ·
   128 · 128 con margini 8/4; `li` padding `4/0/4/24`, 16/24), Figma un paragrafo. Le due
   forme sono **entrambe del kit** — `cards-detailed-bg-stretched-00.html` ha l'elenco,
   `-01`/`-02` il paragrafo — quindi è un **asse `corpo = paragrafo | elenco`**, non un
   booleano: cambia la struttura. Il riempimento esiste (`List/Default` 10725:209,
   `family=check`, con lo slot `Items` per il contenuto editoriale).
2. **−6 a md** sulle righe 2 e 3, e il **+6 del titolo a lg** (`display-pop` è per BLOCCO, il
   pin di Figma è per pagina — vedi §4 del secondo giro).
3. **blocco 2 e blocco 4**: +56 / +46 / −96 / −22 messi insieme, da scomporre.
4. **Contenuto segnaposto**: le card 2 e 3 rendono **due** bottoni dove il kit ne ha uno, e
   tutte le etichette dicono «Button». Non muove nessuna altezza — i due bottoni stanno sulla
   stessa riga — quindi nessun cancello numerico può vederlo.
