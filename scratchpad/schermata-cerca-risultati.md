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

## Cosa restava alla fine del secondo giro

1. ~~riga 1, l'elenco~~ · ~~riga 3, l'immagine~~ · ~~riga 4, la CTA~~ · ~~il `−6` di md~~ —
   **tutte chiuse**. Il blocco 3 e' a **delta 0 a xs, sm e md**.
2. **Il `+6` del titolo a lg**, che e' l'ultimo residuo del blocco 3 ed e' **sistemico**:
   `display-pop` nel kit e' per **blocco** (`cerca-risultati` ce l'ha sui blocchi 1 e 2, non
   sui blocchi 3 e 4), mentre in Figma `Typography Variant=pop` e' pinnato sul **frame di
   pagina**. Non basta pinnare `default` sui blocchi 3 e 4: dentro convivono due rampe che in
   Figma usano lo **stesso** stile `heading/medium` —
   `.content-heading` e' **28/42 a lg incondizionatamente** (`core.css:14377`, selettore NON
   scopato a `.display-pop`, verificato riga per riga), il titolo della card lo e' **solo
   sotto `display-pop`** (`:14393`). Serve prima uno stile con la rampa incondizionata per
   `.content-heading`, poi il pin `default` sui blocchi non-pop. Vale su tutte e 50 le pagine,
   quindi e' una voce di sistema, non di schermata.
3. **blocco 2 e blocco 4**: **+56 / +46 / −84 / −22** messi insieme (il blocco 3 vale
   −1 / −1 / −1 / +5). Da scomporre uno per uno — il blocco 2 cambia segno fra sm e md.
4. **Contenuto segnaposto**, che nessun cancello numerico puo' vedere: le card 2 e 3 rendono
   **due** bottoni dove il kit ne ha uno (stanno sulla stessa riga, quindi l'altezza non si
   muove) e tutte le etichette dicono «Button».
5. **Aperta fuori da questa schermata**: le **12 istanze** di `Card/simple/icon` su `brand`
   sono a `CTA-on-title=false`, ma il kit vi include `cards-default-icon-00a`, che ha il
   titolo **come link** e nessun bottone — cioe' `true`. Da verificare al turno di `brand`.

---

# Terzo giro (15/08): il blocco 2, e la lista che torna riga per riga

Σ **202 → 84**, delta **+19 / +9 / −35 / +21**. ⚠ La tabella «cosa resta» qui sopra era
**stale su cinque voci su sette**: le righe 1, 2 e 3 del blocco 3 erano già state chiuse dal
giro precedente e nessuno aveva rimisurato. Stato vero all'apertura di questo giro:

| blocco | xs | sm | md | lg |
|---|---|---|---|---|
| 1 · ricerca | 0 | 0 | 0 | 0 |
| 2 · `content-multiwrap` | +36 | +36 | −86 | −38 |
| 3 · risultati correlati | −1 | −1 | −1 | +5 |
| 4 · aiutaci a migliorare | +20 | +10 | +2 | +16 |

Il blocco 3 era **già chiuso**, riga per riga: 617·525·250·276 a xs contro le stesse quattro
del kit. Tutto il lavoro stava nel **blocco 2**, e dentro il blocco 2 in **una card sola**.

## La card, scomposta fino in fondo

`Card/detailed/bg` (set `9187:19182`, 24 istanze su 3 pagine: `cerca-risultati` 1 per banda,
`gamma` 3, `brand` 2). Kit: `.panel-cards.panel-cards-detailed-bg.mode-img-top`, include
`cards-detailed-bg-01`.

| difetto | tier | costo |
|---|---|---|
| il **tag** «Lorem ipsum» acceso in tutte e 8 le varianti | main | +40 a xs·sm |
| la lista aveva **3 voci segnaposto** dove il kit ne ha 4 reali | istanza | −44 a xs |
| il grassetto era `body/medium/bold`, **senza rampa pop** | stile nuovo | 2 voci su 4 a lg |
| `Content` di due voci su quattro con override `FIXED` | istanza | −24 a lg |
| il `col` della lista sottraeva il **gutter** su una colonna piena a xs | main | −24 a xs |
| i margini della `ul` (`8` sopra da `ul`, `4` sotto da `mb-1`) non modellati | main | −12 ×4 |
| lo spec prezzo aveva una riga **sconto** che il kit non ha | istanza | +32 |
| i due bottoni erano `Size=default` (52) contro `.btn-xs` (36) | main | +24 / +8 |
| il `mt-2` del `.btn-container` mancava | main | −8 |
| il `gap` di `Content` era 8 **anche fra le due righe**, dove il kit ha 0 | main | +8 ×4 |

Esito: blocco 2 a **delta 0 a xs, sm e lg** (779 · 528 · 514), e la lista **esatta voce per
voce** alle quattro bande (32,32,56,56 · 32,32,56,56 · 32,56,56,56 · 34,34,60,60).

> **Che le righe di testo tornino da sole è una prova più forte dell'altezza.** Un'altezza si
> azzecca col numero sbagliato; il punto in cui quattro voci diverse vanno a capo, a quattro
> larghezze diverse, no.

## Fatti del kit da non ri-derivare

- `ul { margin-top: 8px }` (`core.css:10717-10721`) vale per **ogni** lista del kit; il
  margine inferiore lo porta l'utility della singola lista (`.mb-1` = 4 qui).
- Il `<strong>` dentro `.list-check li` è `font-weight: 700` e **eredita il corpo dal `li`**,
  quindi segue la rampa pop: 16/24 a xs·sm·md, **18/26 a lg**.
- La dichiarazione del pop per questa card è `core.css:14425-14428` — quattro selettori in una
  sola regola, la stessa già mappata su `component/section/body` nel giro `a01`.
- Il `.btn-container` di questa card è `mt-2 clearfix`: 8 sopra il contenitore **più** 8 sopra
  ogni `.btn`. I due bottoni **si impilano a xs e sm** (colonne `col-xs-6`), affiancati da md.
- Lo spec prezzo è `price-info` + `price-detail` + `price-subinfo`, **senza sconto**:
  106 · 106 · 114 · 114.

## L'unico residuo aperto del blocco 2: il titolo a md (−36)

Nel kit l'`h3.h2.cards-text-heading` sta in `col-md-4 col-md-push-4` ed è largo **281**, quindi
va a **due righe** (72 invece di 36). In Figma è `FILL` su 610 e resta a una riga.

La causa è **strutturale e nota**: il kit dà a `.panel-body` un `margin-left` negativo
(−315 a sm, −329 a md, −298 a lg) che lo fa **spanare l'intera card**, immagine compresa, e
poi spinge le colonne a destra con `col-*-push-*`. Figma modella il pannello come la sola
colonna destra, quindi calcola le colonne su 610 invece che su 891. È la stessa ragione per cui
a sm la colonna della lista è **355 contro i 380,83 del kit** — differenza che lì non si vede
perché il testo va a capo negli stessi punti.

Due modelli possibili, e **nessuno dei due è un numero da scrivere a mano**:
1. rifare la card con `panel-body` a larghezza piena e colonne spinte (fedele, più costoso);
2. `maxWidth` sulla `Heading` della variante md — che riprodurrebbe il numero e **non** il
   meccanismo, e lascerebbe intatta la divergenza di sm.

Non scelto: va deciso guardando anche `gamma` e `brand`, che condividono la main.

## Cosa resta su questa schermata

| # | difetto | costo |
|---|---|---|
| 1 | **blocco 4** (`aiutaci a migliorare`), mai aperto | +20 / +10 / +2 / +16 |
| 2 | blocco 2 a md: il titolo in `col-md-4` (sopra) | −36 |
| 3 | blocco 3 a lg: il titolo della card rende 42 dove il kit dà 36 — `display-pop` è **per blocco** nel kit e **per pagina** in Figma | +6 |
| 4 | blocco 3, riga 5: la `.row.collapse` alta 1 | −1 ×3 |
| 5 | **contenuto segnaposto** nel blocco 3: le card 2 e 3 rendono **due** bottoni dove il kit ne ha uno, e le etichette dicono «Button» | 0 |

La voce 5 viene dal secondo giro e resta aperta: i due bottoni stanno sulla **stessa riga**,
quindi l'altezza non si muove e **nessun cancello numerico può vederla**. È la stessa classe
del contenuto segnaposto chiuso qui nel blocco 2 — si vede solo guardando.

La voce 3 è **di sistema, non di schermata**: vale su tutte e 50 le pagine. Serve prima uno
stile con la rampa **incondizionata** per `.content-heading` (`core.css:14377`, selettore non
scopato a `.display-pop`), e solo dopo il pin `default` sui blocchi non-pop — perché oggi le
due rampe condividono `heading/medium` e nessun pin di modo le separa.

⚠ **Aperta fuori da questa schermata**, dal secondo giro: le **12 istanze** di
`Card/simple/icon` su `brand` sono a `CTA-on-title=false`, ma il kit vi include
`cards-default-icon-00a`, che ha il titolo **come link** e nessun bottone — cioè `true`. Da
verificare al turno di `brand`.

---

# Quarto giro (15/08): il blocco 4, e un componente usato per due blocchi diversi

Σ **84 → 50**, delta **−1 / −1 / −37 / +11**. Il blocco 4 chiude a **delta 0 a xs, sm e md**
(408 · 288 · 288, il kit al pixel) e resta **+6 a lg**, che è la voce di sistema già nominata.

## Il difetto non era nel blocco: era nel componente

Il blocco 4 usa `media-wizard` (set `11760:2736`). La descrizione del set porta l'ancora
`.media.media-wizard` su `assistenza-recupero-credenziali` — e **`cerca-risultati` non ha
quella classe**. Cercando dove il kit renda davvero `.media-wizard`:

| include | classe | consumatori |
|---|---|---|
| `pills-light-wizard-05` | `.media.media-wizard` | `assistenza-recupero-credenziali` (+ showcase) |
| `pills-light-wizard-02` | griglia `col-sm-3` + `col-sm-9` | `cerca-spedizioni`, `myposte-index`, `scheda-default`, e `cerca-risultati` **inline** |

Sono **due blocchi diversi**, e Figma li modellava con **un componente solo**, fedele al
primo. Delle 6 pagine che lo istanziano, **5 hanno la forma sbagliata**.

Le differenze, misurate:

| | `wizard-05` (ancora) | `wizard-02` (le altre 5) |
|---|---|---|
| ordine a xs | testo sopra, immagine **sotto** | immagine **sopra**, testo sotto |
| ordine da sm | immagine a **destra** (`media-right`) | immagine a **sinistra** (`col-sm-3`) |
| titolo | `h2` 24/36 | **`h3` 20/30** (`heading/small`) |
| CTA | **link inline** dentro il `<p>` | **`.btn.btn-xs.btn-primary`** (36) |
| illustrazione | `ico-cloud-risparmia-tempo` | `ico-cloud-online` |

> **Il nome del componente diceva la verità, e l'ancora pure.** `Risparmia tempo Copy` è
> esattamente `ico-cloud-risparmia-tempo.png` del kit: il componente *è* `wizard-05`, ben
> fatto. Il difetto non è nel componente, è in **chi lo istanzia** — cinque pagine che
> hanno preso il pezzo più somigliante invece di quello giusto. È la stessa classe dei
> `content-multiwrap` sulle Concept B: token giusti, consumatori sbagliati.

## Costruito: l'asse `layout = media | grid`

Secondo le regole di fattorizzazione del file — *domande indipendenti → assi variante*,
*una famiglia sola con assi ortogonali, non N famiglie parallele* — le differenze sono
d'ordine e di struttura, quindi **un asse**, non una seconda famiglia. Default **`media`**,
così i cinque consumatori non migrati non si muovono di un pixel (verificato: fermi tutti).

4 varianti (`media`/`grid` × `xs`/`sm`). La `grid` porta: illustrazione **prima** (sopra a
xs, a sinistra da sm), `heading/small` al posto di `heading/medium`, un vero
`button/default/on-light` `Size=xs, Type=primary` al posto del `Link`, e i padding che
sostituiscono i margini del kit.

Aritmetica, da non ri-derivare:

- **xs = 266**: img 120 + box-editable 78 (`pt-2` 8 + h3 30 + mb 8 + p 24 + mb 8) +
  btn-container 68 (16 = `mt-2` 8 + margin-top del `.btn` 8, poi 36, poi 16);
- **sm+ = 130**: box-editable 70 (senza `pt-2`, che è `pt-sm-0`) + btn-container 60;
- fra l'`h2` della pillola e il blocco ci sono **32**, non 24: sono gli 8 di
  `margin-bottom` dell'`h2` **più** i 24 di `mt-4` della riga, e **non collassano** perché
  il clearfix di `.row` contiene il margine dell'`h2`.

Due token nuovi, `component/media-wizard/grid/image-{width,height}` (200·149,5·164,3·200 e
120·89,7·98,6·120): `img-responsive` è una **percentuale del genitore**, e Figma non la sa
esprimere — `targetAspectRatio` **non esiste su INSTANCE** in questa versione dell'API
(provato), e `FILL` con due figli divide lo spazio in parti **uguali**, non 3:9. ⚠ I valori
dipendono dalla larghezza della pillola che ospita il blocco: su un consumatore diverso
vanno rimisurati. Non toccano mai l'altezza della riga, che da sm è guidata dal testo.

> **Due scatole ferme a un valore che i loro figli contraddicono.** La colonna di testo
> restava **100** con dentro 70 + 60: era `FIXED 100` ereditata dalla variante `media`, e il
> blocco di testo `FILL` ci si schiacciava dentro a 40. Il round-trip di sizing non la
> scioglie — non era geometria stantia, era un **sizing sbagliato**. Le due si distinguono
> così: la stantia si scioglie ricalcolando, il sizing sbagliato torna al valore di prima.

## Cosa resta su questa schermata

| # | difetto | costo |
|---|---|---|
| 1 | blocco 2 a md: il titolo sta in `col-md-4` (281px) e va a due righe — **strutturale** | −36 |
| 2 | `display-pop` è **per blocco** nel kit e **per pagina** in Figma: +5 sul blocco 3 e +6 sul blocco 4 | +11 a lg |
| 3 | blocco 3, riga 5: la `.row.collapse` alta 1 | −1 ×3 |
| 4 | contenuto segnaposto nel blocco 3: due bottoni dove il kit ne ha uno | 0 |

**Aperta fuori da questa schermata, e ora misurata**: le altre **quattro** pagine che
istanziano `media-wizard` con la forma sbagliata — `cerca-spedizioni` e `myposte-index`
(che usano `wizard-02` verbatim, quindi basta `layout=grid`), `profilo` e
`bacheca-messaggio` (che hanno varianti proprie di `box-editable-area`, da misurare). Non
migrate qui: il ciclo è **una schermata alla volta**, e migrarle senza misurarle sarebbe
indovinare.

---

# Il cancello visivo, eseguito (15/08) — e dice che la schermata NON è chiusa

Σ è 50 e ogni residuo di altezza è nominato, ma il confronto a scala 1 col kit dà
**35,5 / 22,4 / 26,3 / 18,7 %** di blocchi 8×8 accesi — contro l'**8,4 %** di
`cerca-risultati-luoghi`, che è chiusa. **La schermata non è chiudibile allo stato attuale**,
e il motivo non è la geometria.

Le bande più accese, aperte una per una:

| banda | causa |
|---|---|
| xs y 376..663 (1713 blocchi, picco 232) | **la foto della card del blocco 2 è un'altra**: il kit ha una coppia al portatile, Figma una donna con l'ombrello |
| lg y 984..1279 e 1304..1511 | le foto delle card del blocco 3, stessa natura |
| tutte le bande delle card | le etichette dei bottoni dicevano **«Button»** |

Corrette le etichette (`Spedisci online` primario senza icona, `Scopri di più` con la freccia
`001b-arrow-forward-m`, come da markup): **196 altezze invariate**, perché i due bottoni stanno
sulla stessa riga e cambiano larghezza, non altezza.

Resta **il contenuto immagine**, che è la voce dominante e vale da sola la maggior parte dei
blocchi accesi. Non è un difetto di modello: le card portano un `SEGNAPOSTO` dichiarato e la
foto giusta va presa dal publisher (`assets-da/publisher/img/prodotto/bancoposta/…`).

> **Σ e cancello visivo misurano due cose diverse, e questa schermata lo dimostra meglio di
> ogni altra.** Le altezze combaciano entro 50 su 12.500 px di documento; la resa è lontana.
> Un ciclo che si fermasse a Σ dichiarerebbe chiusa una pagina con le foto sbagliate.

> **E una lezione già scritta, ripagata:** dallo screenshot ridotto avevo letto «i grassetti
> non rendono». Interrogati i segmenti, sono `Bold` tutti e cinque. *Il controllo visivo serve
> a scegliere dove misurare, non a emettere il verdetto* — vale anche quando il verdetto
> sembra ovvio.

## Le foto vere, dalla pagina Asset (15/08)

Direttiva dell'utente: le immagini si prendono dal kit, e stanno anche nella pagina **Asset**
del file. Ci sono: `cards-detailed-bg-01a@2x` e `01b@2x`, cioè **esattamente i due file** che
il kit chiede — `<source media="(max-width:767px)">` → **01b**, `(min-width:768px)` → **01a**.
Tutte le card della pagina usano quei due soli file (e `stretched-02` non ha immagine, come
già modellato).

Sostituiti i tre segnaposto per banda scambiando **solo l'`imageHash`**: `scaleMode` e
`imageTransform` restano, quindi il ritaglio sul focus dichiarato in `ASSET-GRAFICI.md` non si
perde. Override d'istanza, non sulla main: la foto è **contenuto editoriale di pagina**, e il
`SEGNAPOSTO` sulla main è lo stato giusto per chi non l'ha ancora scelta.

| banda | blocchi 8×8 prima | dopo |
|---|---|---|
| xs | 35,52 % | **19,33 %** |
| sm | 22,38 % | **17,96 %** |
| md | 26,30 % | **23,00 %** |
| lg | 18,68 % | **15,91 %** |

La banda della foto a xs passa da **1713 blocchi con picco 232** a **401 con picco 34**: la
foto è quella giusta e resta solo uno scarto di ritaglio, non di soggetto.

> **Il residuo di md non sono N difetti, è uno spostamento.** A md il frame rende 2933 contro i
> 2970 del kit: i −36 del titolo in `col-md-4` traslano **tutto ciò che sta sotto il blocco 2**,
> e un diff a blocchi lo accende riga per riga. È il motivo per cui md resta al 23 % mentre xs e
> sm, che hanno uno scarto di 1 px, stanno sotto il 20 %. *Prima di aprire una banda accesa in
> fondo alla pagina, guarda di quanto è sfasata la pagina.*

**Stato**: la schermata non è ancora chiudibile — un cancello visivo pulito su questo kit sta
sotto il 10 % — ma le due voci che restano sono **strutturale** (il titolo a md) e **di
sistema** (`display-pop` per blocco), non lavoro di schermata.

## Lo spostamento di md, sistemato (15/08)

Σ **50 → 14**, delta **−1 / −1 / −1 / +11**: le prime tre bande sono entro un pixel.
Blocchi 8×8 a md: **23,00 % → 12,97 %**.

Il difetto era il titolo della card, che a md il kit manda a capo e Figma no. Misurato dal DOM
sulla riga di `.panel-body`, la colonna che ospita `h3.h2.cards-text-heading`
(`col-xs-12 col-sm-7 col-sm-push-5 col-md-4 col-md-push-4 col-lg-5 col-lg-push-3`):

| banda | riga `.panel-body` | colonna del titolo | h3 |
|---|---|---|---|
| xs | 356 | `col-12` → **356** | 36 |
| sm | 694 | `col-7` → **380,83** | 36 |
| md | 915 | `col-4` → **280,98** | **72** |
| lg | 1090 | `col-5` → **430,16** | 42 |

Creato `component/card/detailed/heading-max-width` con quei quattro valori, legato al
`maxWidth` del frame `Heading` sulle 8 varianti (e il `Title` portato a `FILL`, perché il testo
vada a capo dentro il clamp). **A xs e sm il valore è ≥ il contenuto del pannello, quindi è
inerte**: morde solo a md.

> **È un clamp, e va detto che lo è.** Il meccanismo vero del kit è un `margin-left` negativo su
> `.panel-body` (−315 / −329 / −298) che lo fa spanare l'intera card, immagine compresa, con le
> colonne spinte a destra da `col-*-push-*`; Figma modella il pannello come la sola colonna
> destra e calcola le colonne su 610 invece che su 915. Il token riproduce il **risultato** di
> una struttura che il modello non ha — ed è scritto nella sua descrizione, perché chi lo
> rilegge non lo scambi per una misura del componente.

> **Il costo di uno spostamento non è il suo valore, è tutto quello che sta sotto.** I 36px
> valevano il 10 % dei blocchi accesi a md: non perché 36px siano tanti, ma perché traslavano
> ogni riga della pagina sotto il blocco 2. *Un delta piccolo in cima a una pagina lunga è il
> difetto più caro che esista in un diff visivo.*

`maxWidth` **non è legabile su un TEXT** (*invalid field for text node*): va sul frame che lo
contiene, e il testo dentro deve essere `FILL`.

**Cancello**: checksum 532309,4015 → 532345,4015, cioè **+36 esatti**, tutti su
`cerca-risultati` a md. `gamma` e `brand`, che condividono la card, **non si muovono**: i loro
titoli sono corti e il clamp non morde.

### Stato del cancello visivo

| banda | segnaposto | foto vere | + clamp |
|---|---|---|---|
| xs | 35,52 % | 19,33 % | 19,33 % |
| sm | 22,38 % | 17,96 % | 17,96 % |
| md | 26,30 % | 23,00 % | **12,97 %** |
| lg | 18,68 % | 15,91 % | 15,91 % |

Resta **+11 a lg**, che è il `display-pop` per blocco contro per pagina: voce di sistema, vale
su tutte e 50 le pagine.

## Il `display-pop` chiuso, e il blocco 3 riportato al contenuto del kit (15/08)

**Σ 14 → 4: delta −1 / −1 / −1 / −1.** La schermata ha ora **un** residuo di altezza, la
`.row.collapse` alta 1, e non quattro numeri diversi. Il `+11` di lg era il `display-pop`, ed
è stato chiuso come voce di sistema (`scratchpad/display-pop/RAPPORTO.md`): nel kit la classe
sta sul **blocco**, in Figma era pinnata sulla **pagina**. Qui il difetto locale era il TEXT
chiamato `h2.content-heading` del blocco 4, dove il kit ha un `h2` **senza nessuna classe**:
riportato a `heading/medium`, −6 a lg.

### I blocchi non si confrontano uno a uno: portano il margine come padding

| banda | blocco 1 | blocco 2 | blocco 3 | blocco 4 |
|---|---|---|---|---|
| xs kit → Figma | 186 → 202 | 763 → 779 | 1797 → 1812 | 408 → 408 |
| sm | 214 → 238 | 504 → 528 | 1175 → 1198 | 288 → 288 |
| md | 216 → 248 | 518 → 550 | 1147 → 1178 | 288 → 288 |
| lg | 236 → 268 | 482 → 514 | 1153 → 1184 | 288 → 288 |

> **Un `+16 / +24 / +32 / +32` costante su tre blocchi e `0` sul quarto non è un difetto: è
> `component/main/section/margin-bottom`.** Il kit mette il ritmo *fra* i blocchi, Figma lo
> mette **dentro** ognuno come `paddingBottom` — è la convenzione dichiarata del file, e per
> questo l'ultimo blocco non ce l'ha. Il conto chiude: kit `3154 + 3×16 = 3202` contro Figma
> `3201` a xs, cioè **il −1 della pagina**. *Prima di aprire una voce su una differenza
> costante, chiedi se le due quantità sono la stessa quantità.* Lo stesso vale un livello
> sotto: le quattro card del blocco 3 sono +32 ciascuna, e `4 × 32` è esattamente il gap che
> il kit mette fra le righe.

### Il contenuto del blocco 3, riportato al kit

Il cancello visivo a scala 1 ha nominato quello che nessun numero poteva: le card di
`Risultati Correlati` rendevano **etichette segnaposto**. Corretto sulle quattro bande, a
**altezza invariata** (1812 · 1198 · 1178 · 1184 prima e dopo):

- card 0: primario **«Spedisci online» senza icona** (il kit non ne ha) + testo «Scopri di
  più»; card 1 e 2: nel kit c'è **un bottone solo**, quindi il primario è spento; card 3
  (`Elementum`) era già giusta.
- i **quattro `<strong>`** delle voci di lista, che in Figma non c'erano: «Ufficio Postale»,
  «Standard», «Pensionati», «ISEE», «prelievi» — messi come range su
  `component/section/body-bold`, e la voce portata da `body/medium/regular` a
  `component/section/body`. Nel blocco 3, che **non** è pop, i due rendono lo stesso 16/24:
  il guadagno non è di pixel, è che ora la coppia segue il pin del blocco come nel kit.

Blocchi 8×8 a sm: **17,96 % → 17,38 %**; a lg **15,91 % → 11,94 %**.

### L'ultimo residuo visivo è l'inquadratura della foto, e non è una svista

Il kit rende `cards-detailed-bg-01a.jpg` con `object-fit: **fill**` in una scatola
**210 × 338,7** — cioè la scala l'asset 310×500 di **0,677**, senza deformarlo (i due rapporti
sono identici). Figma tiene il nodo a **310 × 500** e lo lascia **tagliare dal genitore**:
stessa immagine, inquadratura più stretta.

> Non è un difetto da correggere di slancio: `ASSET-GRAFICI.md` mette **Detailed BG estesa**
> fra i componenti **che non scalano** (fill `CROP` ancorato al focus), ed è direttiva
> dell'utente che per dimensioni e posizionamento delle immagini **la fonte sia il documento,
> non il DOM**. Le due fonti dicono cose diverse, e il nodo lo dichiara già nel proprio nome
> (`SEGNAPOSTO — Card Detailed BG verticale 310×500 min · focus 291×258 ancorato alto`).
> Voce da decidere, non da chiudere in silenzio.

### Il `−1` chiuso: è il `min-height: 1px` di Bootstrap (15/08)

**Delta 0 / 0 / 0 / 0 — 3839 · 2804 · 2970 · 2960, il kit al pixel.**

Il residuo non era della `.row.collapse`, che è `display: none` e misura **0**: era della
**colonna che la contiene**. Bootstrap 3 dà a ogni `.col-*` un `min-height: 1px`
(letto dal DOM: `minHeight: '1px'`, `h = 1`, **costante alle quattro larghezze**), quindi un
`col-sm-12` il cui unico figlio è collassato **non è alto 0, è alto 1**. Nel kit l'ultima
`.row` del blocco 3 vale **45** = `col-sm-12` vuota (1) + `col-sm-12.text-center` col bottone
(44); in Figma c'era solo la seconda.

Modellata come frame `col-sm-12 (#collapse-prodotti-01 chiusa) — 1px: min-height di .col-* in
Bootstrap`, `FILL` in larghezza e `FIXED 1` in altezza, sulle quattro bande. Cancello: **+4
esatti sul checksum**, uno per banda, tutti su questa schermata.

> **Un `−1` che non si muove fra le bande non è antialiasing: è un valore dichiarato.** Avevo
> attribuito il residuo alla `.row.collapse` per il nome, senza misurarla — e misurata dà 0.
> Il pixel stava un livello sopra, in una regola di framework che vale per **ogni colonna
> vuota del kit**: dove un `col-*` non ha contenuto in flusso, Figma deve dargli 1, non 0.

### La foto: le due fonti non erano in conflitto — è `mode-stretch` che scala (15/08)

Decisione dell'utente: **vince il kit, si scala l'asset.** Misurando per applicarla è venuto
fuori che la domanda era mal posta, e la risposta non contraddice `ASSET-GRAFICI.md`.

| | `.panel-cards-detailed-bg` | + `.mode-stretch` |
|---|---|---|
| `img` | **310** (`core.css:9267`) | **210** (`:9270`) → altezza `500 × 210/310 =` **338,7** |
| `.picture-wrap-left` | 298 | **200** (`:9252`) |
| `.panel-wrap-right` | `calc(100% − 298px)` | `calc(100% − 200px)` |

E la misura dal DOM lo conferma da sola: su **`gamma` e `brand`** — che usano `Card/detailed/bg`
senza stretch — il kit rende la foto **310×500, cioè l'asset a 1:1**, esattamente come la
modella Figma e come la documenta la linea guida. **Solo `cerca-risultati` la rende
210×338,7**, e solo perché le sue card sono `mode-stretch`.

> **Prima di scegliere fra due fonti che sembrano contraddirsi, chiedi se stanno parlando
> dello stesso caso.** Avevo posto la scelta come «documento contro resa» su tutta la famiglia
> Detailed BG: erano due casi diversi della stessa famiglia, e la misura su una **seconda
> consumatrice** (che qui costava una sonda) ha mostrato che il documento è giusto dove
> parla e il kit aggiunge una regola che il documento non copre.

**Da fare, tutto misurato**: nel set `.building-blocks/media/detailed/image/vertical`
(`8750:12957`, assi `focus` × booleano `mostra-specifica`) il frame `SEGNAPOSTO — Card
Detailed BG verticale 310×500` è **FIXED 310×500** con vincoli `CENTER/MIN` dentro un
genitore che ritaglia — giusto per i non-stretch. Serve la variante che scala: asse
**`scala = 1 | stretch`**, e la sola combinazione in più `focus=center-top, scala=stretch`
col frame a **210 × 338,7** (scala uniforme 0,6774, il `CROP` a trasformazione identità la
segue). Poi le due varianti `breakpoint=sm` di `Card/detailed/bg-stretch` (`8752:19308`)
puntano a quella. `col-picture` a **200** è già corretto: è il wrapper, e l'immagine gli
sborda di 10 per contratto (`position: absolute; left: 0; top: 0`, `core.css:9256`).

⚠ Il set ha **19 istanze** su parecchi componenti, molti dei quali ghost: la variante nuova va
aggiunta, **non** modificata quella esistente.

### La foto scalata, e il costo di rinominare un nodo prima di uno swap (15/08)

Applicata la decisione. Nel set `.building-blocks/media/detailed/image/vertical` (`8750:12957`)
è nato l'asse **`scala = 1 | stretch`**: le tre varianti esistenti sono `scala=1` (l'asset a
1:1, che è quel che rendono `gamma` e `brand`), e la sola combinazione in più
`focus=center-top, scala=stretch` (`14123:116817`) porta il frame a **210 × 338,71** — la
scala uniforme 0,677 di `.mode-stretch img { width: 210px }`. Le due varianti `breakpoint=sm`
di `Card/detailed/bg-stretch` puntano lì; le `xs` no, perché a xs il kit usa l'asset esteso
743×285 a 1:1.

**Esito: Σ|Δ| resta 0 alle quattro bande, checksum invariato, `gamma` e `brand` fermi.**
Blocchi 8×8:

| banda | prima del giro | ora |
|---|---|---|
| xs | 19,33 % | **16,13 %** |
| sm | 17,96 % | **12,99 %** |
| md | 12,97 % | **9,96 %** |
| lg | 15,91 % | **9,36 %** |

> **Gli override d'istanza si ritrovano per nome — ma solo se i nomi coincidono NEL MOMENTO
> dello swap, e rinominarli dopo non li riporta indietro.** Avevo creato la variante nuova
> *e* ribattezzato i suoi nodi per dire che scalavano: al cambio di `scala` le due foto di
> pagina e il `mostra-specifica=false` sono spariti **senza un errore**, e il render è passato
> da «foto con inquadratura sbagliata» a «riquadro grigio col tratteggio». Rimettere i nomi
> identici **non** li ha recuperati: gli override erano già stati scartati. Le foto sono state
> riapplicate a mano (hash `d8668ffc…`, `cards-detailed-bg-01a@2x`, letto dalla card del
> blocco 2 che non era stata toccata) e `mostra-specifica` spento sulla main.
> *Regola: prima si clona con i nomi INVARIATI e si fa lo swap, poi — se serve — si documenta
> nella descrizione. Il nome di un nodo dentro un componente è una chiave, non un'etichetta.*

> **E la perdita si è portata via anche una cosa giusta**: la terza card aveva in Figma una
> foto che il kit non le dà (`cards-detailed-bg-stretched-02.html` non ha nessun `<picture>`).
> Ripristinando solo le due che il kit vuole, quel difetto si è chiuso per strada — ma è stato
> il **markup**, non lo swap, a decidere: una guardia esplicita esclude «Prestiti BancoPosta 2».
> ⚠ A **xs** quella foto c'è ancora (743×285) e l'altezza è comunque giusta: va guardata.
