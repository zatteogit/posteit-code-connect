<!-- Due giri indipendenti sulla stessa schermata, di due sessioni diverse sullo STESSO file
     Figma, riuniti al merge del 20/08. Il primo (PR #39) ha chiuso `carte` e `conti`
     insieme partendo dal blocco Movimenti; il secondo (PR #41) ha verificato la struttura
     e ha nominato il difetto di `pagination`. Nessuno dei due sostituisce l'altro. -->

# `carte` e `conti` — il blocco Movimenti, che è lo stesso blocco su due pagine

Ventitreesimo/venticinquesimo giro del ciclo per schermata. Aperte insieme perché nel
**kit sono la stessa pagina a meno di tre blocchi**, e il blocco che pesa è condiviso.

## Perché si aprono insieme, e perché si comincia da Movimenti

Blocchi `main > .content`, altezze kit (414 · 768 · 1024 · 1334):

| | `carte` | `conti` |
|---|---|---|
| 1 `content display-pop` #content-abstract | 171 · 155 · 189 · 201 | **identico** |
| 2 #content-filter | `hidden-xs` → **0** · 43,27 · 43,27 · 43,27 | 43,27 ×4 |
| 3 box-advice danger | — | 218 · 122 · 122 · 98 |
| 4 #content-main | 836,02 · 752,83 · 540 · 434 | 670 · 402 · 298 · 298 |
| 5 Operazioni veloci | 276 · 268 · 276 · 282 | **identico** |
| 6 **Movimenti** | 1828,14 · 1353,5 · 992,5 · 968,5 | **identico** |

Tre blocchi su sei sono **letteralmente lo stesso markup** (verificato col diff
whitespace-insensitive dei due `.shtml`): l'intestazione, «Operazioni veloci» e
«Movimenti». Il delta di pagina si ripartisce così (Figma − kit):

| blocco | carte xs/sm/md/lg | conti xs/sm/md/lg |
|---|---|---|
| 1 | +12 / +11 / −13 / −13 | +12 / +11 / −13 / −13 |
| 2 | **+157** / +47,23 / +55,23 / +17,98 | +39,23 / +9,98 / +17,98 / +17,98 |
| 3 | — | −8 / +48 / +32 / +32 |
| 4 | −166,02 / −98,83 / −190 / −84 | −306 / −70 / −106 / −106 |
| 5 | −38 / −4 / −4 / −4 | −38 / −4 / −4 / −4 |
| 6 | **−1221,14 / −666,5 / −305,5 / −281,5** | **−1184,14 / −757,5 / −404,5 / −380,5** |

**Movimenti da solo vale 5198 dei 6679 di Σ complessivo — il 78 %.** È il giro.

> **Lo stesso blocco del kit è modellato in due modi diversi, e nessuno dei due è
> quello giusto.** Su `carte` Movimenti è `nav-tabs + h2 + 5 Tile/Default + pagination`;
> su `conti` è `nav-tabs + box-rack + h2 + toolbar + filtri + tabella`. Nel kit è **una
> cosa sola**, e contiene *tutti* quei pezzi. Nessuna delle due pagine, presa da sola,
> dice che l'altra esiste: la divergenza si vede solo mettendole accanto — ed è la stessa
> forma già pagata su `cerca` («una pagina che corregge i propri difetti per override li
> nasconde a tutte le altre»), qui col difetto ripartito invece che nascosto.

## Il kit, misurato — spec del blocco Movimenti (non ri-derivare)

`#content` → `.content-wrap` → `.container` → `.row` → `.col-sm-12` →
`.default-nav-tabs-container.scroll-content-x` (**75,64** a tutte e quattro le bande),
poi `.row > .col-xs-12 > .tab-content > #tab-movimenti`, che ha **cinque righe**:

| riga | xs | sm | md | lg | margini (`my-*`) |
|---|---|---|---|---|---|
| A `.box-rack` «Cerca operazioni» | 177,64 | 96 | 96 | 96 | il box ha `mb-3` = 16 dentro la riga |
| B toolbar (h2 + filtri) | 45 | 45 | 61 | 61 | `my-1 mt-sm-3` → mt 4·16·16·16, mb 4 |
| C filtri (conteggio, download, switch) | 155,02 | 103,02 | 59,02 | 59,02 | `my-1 my-md-2` → 4·4·8·8 sopra e sotto |
| D lista `.panel-tile` ×5 | 1222 | 861 | 540 | 516 | `my-3 my-md-2` → 16·16·8·8 |
| E `.pagination-wrap` | 56,84 | 56,84 | 56,84 | 56,84 | — |

`#tab-movimenti` = 1696,5 · 1213,86 · 852,86 · **828,86**, e l'aritmetica torna coi
**margini adiacenti che collassano**: a lg `96 + 16 + 61 + 8 + 59,02 + 8 + 516 + 8 + 56,84
= 828,86`.

### A — `.box-rack flex flex-row box-cyan mb-3 gap-3`

Padding **16** sui quattro lati, `gap: 16`, due `.box-wrap`: l'icona (larga **28**) e il
contenuto. Da sm il secondo wrap è `row` + `justify-content-between` → paragrafo su due
righe (**48**) e bottone a destra: box `16+48+16` = **80**, più `mb-3` = 96 di riga.
A xs il wrap è `column`: paragrafo **96** (4 righe) + `mb 8` + `.box-footer` **25,64** →
129,64, box **161,64**, riga 177,64.

> Il 25,64 del footer non è il bottone: il `.btn` è alto 24 ed è **inline-block dentro un
> blocco**, quindi la line box prende ascendente e discendente del 16/24 attorno alla
> baseline. È lo stesso 25,64 già misurato su `bacheca`.

Testo: «Visualizza le tue operazioni contabilizzate, eseguite o ancora in lavorazione e,
infine, il dettaglio dei tuoi bonifici e Postagiro.» — CTA «Cerca operazioni» +
`001b-arrow-forward-m`; icona di sinistra `042a-panorama-m`.

### B — toolbar

`.flex.align-items-center.justify-content-between`: `h2.mt-0` «Elenco movimenti»
(**36**, `mb 8`) a sinistra; a destra `label.btn.btn-xs.btn-default.btn-link` (**24**,
`mb 8`) col testo **«Filtra» a xs** (`.visible-xs`) e **«Filtri di ricerca» da sm**
(`.hidden-xs`), più `button.btn.btn-cta.btn-secondary.btn-responsive.ms-2`
(**36** a xs·sm, **52** da md) con `042a-panorama-m`.
Altezza del gruppo destro = `max(24+8, btn+8)` → 44 a xs·sm, 60 da md; la riga aggiunge
**1** perché la seconda `.col-xs-12` porta il `.collapse` chiuso, che rende 1 (il
`min-height` di Bootstrap).

### C — filtri

Contenitore `flex-column flex-md-row … justify-content-md-between`: **colonna fino a sm,
riga da md**. Due gruppi, ognuno `flex-column flex-sm-row`:

- sinistro: `span.block-xs.me-3` «Numero movimenti: **243**» (24) + due
  `button.btn.btn-xs.btn-default` «Scarica Excel» / «Scarica Pdf»
  (`017a-file-download-m`, **36** alti, margine `4/0/8/0` a xs e `4/8/4/8` da sm) →
  **72** a xs (colonna), **44** da sm (riga);
- destro: `span#lbl-page-res-01.me-3` «Risultati per pagina» (24) + `.container-switch`
  (**59,02**) → **83,02** a xs, **59,02** da sm.

Il `.container-switch` è `ul.list-inline-basic` con padding `8/0/8/0` e tre
`label.switch.switch-round.my-1` di **35,03 × 35,02** (margine 4 sopra e sotto,
passo 47,53 → distacco 12,5 fra `li` inline-block): `8 + 4 + 35,02 + 4 + 8` = **59,02**.
Valori **30 · 20 · 10**, attivo il **10**.

Somma: xs `72 + 83,02` = 155,02; sm `44 + 59,02` = 103,02; md·lg `max(44; 59,02)` = 59,02.
**La partizione è `xs | sm | md-lg`.**

### D — cinque `.panel panel-tile`

| | xs | sm | md | lg |
|---|---|---|---|---|
| altezze | 250 · 249 · 249 · 249 · **225** | 173 · 172 ×4 | 104 · 103 · 103 · **127** · 103 | 104 · 103 ×4 |

`.panel-tile .panel-heading` è `16px 24px` e a xs `8px 16px`; il primo tile è **+1**
perché `.panel-tile + .panel-tile { border-top: none }`. Dentro, `.tile-row > .tile-col >
.row.gx-3` (margine −8) con **quattro celle**:

| cella | classi | lg |
|---|---|---|
| descrizione | `col-xs-12 col-sm-12 col-md-6` | 553 |
| data contabile | `col-xs-6 col-sm-4 col-md-2` | 184,33 |
| data valuta | `col-xs-6 col-sm-4 col-md-2` | 184,33 |
| importo | `col-xs-6 col-sm-4 col-md-2` + `.tile-wrap.text-md-right` | 184,33 |

Ogni cella: `.tile-wrap` (padding `8/0/8/0`) → `.form-group` **53** = `span.label-like`
(20) + `p.form-control-static` (24) + 9 di line box; a xs la prima cella va a capo e fa
**77**. Riga = 69 a md·lg (una linea), 137 a sm (`12 + 4+4+4` → due linee), 231/207 a xs.

Contenuto (verbatim, importo e descrizione in `fw-bold`):

| # | etichetta | valore | data contabile | data valuta | importo |
|---|---|---|---|---|---|
| 1 | Pagamento Pos | Esercente Ortofrutticola Di Leo - Roma N.83682 | 18/06/2024 | 18/06/2024 | −15,35 € |
| 2 | Stipendio/pensione | Retribuzione mensile Poste Italiane Mag 2024 | 27/05/2024 | 27/05/2024 | +1.680,35 € |
| 3 | Pagamento POS | Pagamento POS Sale e Pepe Srl - Ladispoli(Rm) | 18/05/2024 | 18/05/2024 | −8,95 € |
| 4 | Prelievo ATM | ATM Poste 28/04/2024 08.59 ATM N. 14 Ufficio Postale - Roma | 28/04/2024 | 28/04/2024 | −250,00 € |
| 5 | Accredito Cashback ScontiPoste | Flusso Sconti 0022032620 - 00829034 | 14/06/2024 | 14/06/2024 | +24,03 € |

> **Il contenuto dei tile di `carte` viene da un'altra schermata.** In Figma i cinque
> `Tile/Default` portano «Denominazione fondo», «Valore quota», «BancoPosta MIX 3 —
> Classe A», «Valore in patrimonio netto (in milioni di euro)»: è il tile di un **fondo
> d'investimento**, non di un movimento di carta. Le istanze sono sane, i main sono vivi,
> i legami ci sono: nessun censimento strutturale lo vede, e l'altezza lo vede solo di
> striscio (66 contro 69). Lo vede il testo.

### E — `.pagination-wrap`

**56,84** a tutte e quattro le bande = `8` (margine della `ul`) + **34,84** (la voce) +
`8` + **6** di line box degli `li` inline-block. Numeri già stabiliti su `bacheca`, dove
erano stati messi in un `paddingBottom` del wrap col perché scritto nel nome del nodo.

## Eseguito il 19/08 — la lista dei movimenti, e il difetto della base che ha scoperchiato

### 1. `.building-blocks/tile/field` era corto di 23px, e i suoi consumatori stanno tutti qui

Il building block modella `.tile-wrap` (lo dice la sua descrizione, con l'ancora su
*questa* pagina) e rendeva **46** dove il kit dà **69**. Prima di toccarlo, il censimento:
**100 istanze, tutte su `carte`, tutte dentro Movimenti** — nessun altro consumatore in
tutto il file. Il raggio d'azione coincideva con la schermata su cui stavo lavorando,
quindi si correggeva alla radice senza rischio.

| | prima | dopo | perché |
|---|---|---|---|
| stile del Label | `body/small/regular` 14/**20** | **`component/form/label`** 14/**24** | `.label-like` è 14px e l'interlinea la eredita dal blocco: 24 |
| `paddingBottom` del Label | 0 | **1** | la line box di uno `<span>` **inline** 14/24 dentro un blocco 16/24 è 24,75 → 25 |
| `itemSpacing` | 2 | **4** | `.panel-tile .form-control-static { margin-top: .25rem }` (`core.css:5761`) |
| padding del campo | 0 | **8/0/8/0** | `.tile-wrap` |

`8 + 25 + 4 + 24 + 8` = **69**, il `.tile-wrap` del kit al pixel.

### 2. Lo slot `Value` era `HUG`, e per questo il testo non andava mai a capo

Corretti stili e padding, i tile restavano corti di **24 esatti** a xs (tutti e quattro
i primi) e a md (il solo quarto). Un delta uguale a **una riga di testo** su un
sottoinsieme che dipende dalla larghezza è la firma di un'andata a capo mancata, non di
un valore sbagliato.

Due cause in fila, e la prima nasconde la seconda:

- il TEXT era `textAutoResize: 'WIDTH_AND_HEIGHT'`, che **ignora il `FILL`**;
- messo `HEIGHT`, il testo continuava a non andare a capo perché lo **slot `Value` era
  `HUG`** e cresceva oltre la cella (494 dentro un campo da 437). Sulla **main** lo slot
  era già `FILL`: era un override d'istanza, e nessuna correzione al tier giusto poteva
  toglierlo.

> **Uno slot che hugga trasforma un contenitore in un righello.** Il campo dichiarava 437,
> il testo ne misurava 494, e la geometria era internamente coerente in entrambi: nessuna
> lettura del singolo nodo lo dice. Lo dice il confronto fra il campo e il suo contenuto —
> la regola «il segnale è una relazione, non un numero».

Contenuto riscritto per intero: i cinque tile portavano «Denominazione fondo», «Valore
quota», «BancoPosta MIX 3 — Classe A», cioè il tile di un **fondo d'investimento** preso
da un'altra schermata, e avevano **cinque** campi dove il kit ne ha quattro.

**Esito: 20 tile su 20 a delta 0 alle quattro bande** — `250·249·249·249·225`,
`173·172×4`, `104·103·103·127·103`, `104·103×4`. Le due andate a capo (la descrizione a
xs, l'ATM a md) escono da sole: sono la prova che la larghezza è giusta, perché un punto
di andata a capo non si azzecca col numero sbagliato.

### 3. Il cancello non si muoveva, e non perché non fosse successo niente

Dopo tutto questo il checksum delle 196 altezze era **identico alla cifra**. Il blocco
misurava 1404 a xs (era 607) e il frame di pagina continuava a dire 2172.

**I frame di pagina di tutta la sezione MyPoste — 24 su 196 — hanno
`primaryAxisSizingMode: 'FIXED'`.** Dichiarano un'altezza e se la tengono mentre dentro
cresce qualunque cosa. Rilevatore: la differenza fra il frame e il suo unico figlio.
Portati tutti e 24 ad `AUTO`.

> **Un cancello che non si muove ha due letture opposte** — «non è successo niente» e
> «non lo sto misurando» — e costano l'una l'opposto dell'altra. A separarle non è
> guardare meglio il numero: è un secondo rilevatore che non condivida la quantità col
> primo. Qui il primo misurava un'altezza dichiarata, il secondo una **relazione**
> (contenitore ⇄ contenuto).

### 4. E la prima cosa che il rilevatore nuovo ha trovato è stata una mia regressione

Sbloccati i frame, `bacheca` — chiusa a Σ 0 da tre giorni — usciva **+34 a tutte e
quattro le bande**. Ho scritto in consegna che era un difetto preesistente che il frame
congelato nascondeva. **Falso, e la prova che era falso stava nella forma del numero**:
+34 costante su quattro bande è *una causa sola*, e una causa sola comparsa proprio nel
giro in cui avevo toccato un building block condiviso non è una coincidenza.

Il difetto era il mio censimento. Aveva un tetto di profondità (`if (p > 14) return`), e
su `bacheca` le istanze di `.building-blocks/tile/field` stanno a **profondità 16**:
frame → page-shell → main → slot → blocco → slot → content-wrap → container → slot →
`Tile/Default` → slot → `tile/content` → slot `Fields` → `row gx-3` → cella → `tile-wrap`
→ campo. Il censimento ha risposto **«100 istanze, tutte su `carte`»** senza fallire, e su
quella riga ho deciso di correggere la main.

> **Un tetto di profondità è un filtro che non si dichiara.** Il censimento non ha detto
> «ho smesso di scendere»: ha detto un numero. Ed era il numero su cui poggiava l'unica
> ragione per cui la correzione alla radice sembrava sicura.

E la correzione era anche **sbagliata di tier**, il che si vede solo avendo il secondo
consumatore davanti: il building block modella la `.form-group`, non il `.tile-wrap`. Su
`bacheca` il `.tile-wrap` è un frame **autorato in pagina**, quindi mettere il suo padding
dentro il campo lo applicava **due volte** (8+8+53+8+8 = 85 dove il kit dà 68). E le due
pagine hanno label diverse — `.label-like` **14px** su `carte`, `span.stable.fw-bold`
**16px** su `bacheca` — che rendono la stessa line box da 24 per due ragioni diverse: il
`+1` di arrotondamento vale per la prima e non per la seconda.

Ritirata dalla main (padding 0, gap 2, label su `body/small/regular`, niente `+1`) e
rimessa sulle **80 istanze di `carte`**, dove il consumatore è uno solo e noto:
`bacheca` torna a **delta 0 su quattro bande** — ora con la scatola che segue davvero il
contenuto — e i 20 tile di `carte` restano a delta 0.

Base: **539.659,4715 → 541.261,8311**, e la differenza è tutta `carte`. Guardia aggiunta a
`tools/gate/dump_altezze.js`: il dump restituisce `ok: false` e l'elenco `sbordi` se un
frame di pagina non contiene il proprio contenuto.

### 4. Le righe del blocco ricomposte coi margini del kit

`#tab-movimenti` è ora un auto-layout verticale a gap 0 in cui **ogni riga porta il
proprio `margin-top` come `paddingTop`** — i margini adiacenti in CSS collassano, quindi
il valore da scrivere è il massimo dei due, non la somma:

| riga | xs | sm | md | lg | da |
|---|---|---|---|---|---|
| nav-tabs | 8 / 8 | 8 / 16 | 8 / 16 | 8 / 16 | `margin-top` della `ul` + `margin-bottom` del container |
| B toolbar | 4 | 16 | 16 | 16 | `my-1 mt-sm-3` |
| C filtri | 4 | 4 | 8 | 8 | `my-1 my-md-2` |
| D lista | 16 | 16 | 8 | 8 | `my-3 my-md-2` |
| E paginazione | 16 | 16 | 8 | 8 | idem, collassato col precedente |

E la riga E porta **`8 + 32 + 16,84`**: gli 8 del `margin` della `ul`, la voce, e poi 8 di
margine + 6 di line box degli `li` inline-block + 2,84 di differenza fra la voce del kit
(34,84) e quella di Figma (32) — i tre scarti già stabiliti su `bacheca`.

Costruita anche la **riga B** con i suoi tre pezzi: `h2` (36, `margin-bottom` 8), la label
`.btn.btn-xs.btn-default.btn-link` — testo **«Filtra» a xs** e «Filtri di ricerca» da sm,
che nel kit sono `.visible-xs`/`.hidden-xs` — e il bottone
`.btn-cta.btn-secondary.btn-responsive` con `042a-panorama-m`. La riga porta un
`paddingBottom: 1`, che è il `.collapse` chiuso (il `min-height` di ogni `.col-*` di
Bootstrap). Esce **49 · 61 · 77 · 77**, il kit al pixel.

> ⚠ **Buco di famiglia, dichiarato**: `button/icon/on-light` ha `Size = default` (52) e
> `xs` (30), e il kit qui chiede **36** — la taglia di `.btn-responsive`, che
> `button/default/on-light` ha e la famiglia icon-only no. A xs e sm il bottone è quindi
> un'istanza `Size=default` ridimensionata, **con la ragione scritta nel nome del nodo**.
> La correzione giusta è un valore `Size` in più sul set, e va misurata sui suoi
> consumatori.

### 5. La riga C, e la famiglia che c'era già

`.container-switch` non chiedeva un componente nuovo: la famiglia è
**`.atom/button-group/chip/single`**, e a dirlo non è la forma ma **l'ancora scritta nella
sua descrizione** — «Chip esclusiva (radio `.switch`/`.lever`, `core.css:5844-5911`)», cioè
le stesse righe che stilano queste tre pillole. Ha già `shape = default | round`, e
`round` è il caso qui (35 × 35 contro i 35,03 × 35,02 del kit).

> **Il candidato che sembrava giusto era un altro.** `square-control` ha il nome e la forma
> quadrata, ma la sua descrizione dice `.square-control` con `aspect-ratio: 4/3` e varianti
> 168 × 126: è una **tessera**, non una pillola. In questo kit `.lever` indica due cose
> diverse e il discriminante è l'antenato — sceglierla dalla forma sarebbe stato il modo
> documentato di sbagliare famiglia. **Il modo giusto è leggere l'ancora dei candidati e
> tenere quello che cita le stesse righe di CSS.**

Costruita su quattro bande, coi due riflussi che il kit dichiara —
`flex-column flex-md-row` sull'esterno (colonna fino a sm) e `flex-column flex-sm-row` sui
due gruppi (colonna solo a xs). Esce **159 · 107 · 67 · 67** contro
159,02 · 107,02 · 67,02 · 67,02: il residuo di 0,02 è la pillola, alta 35 dove il kit dà
35,02. `.btn.btn-xs.btn-default` è `button/text/default` `Size=xs, Margin=none` (36), coi
margini portati dal frame che lo avvolge (`mb-2 mt-1` a xs, `my-sm-1 mx-sm-2` da sm) —
l'icona è `base/017a-file-download-m`, importata dalla library, non ridisegnata.

**Stato del blocco: −179,30 · −97,66 · −97,66 · −97,66**, ed è tutto nominato:

| | xs | sm | md | lg |
|---|---|---|---|---|
| riga A `box-rack` | 177,64 | 96 | 96 | 96 |
| interno della nav-tabs | 1,64 | 1,64 | 1,64 | 1,64 |
| pillola del container-switch | 0,02 | 0,02 | 0,02 | 0,02 |
| **somma** | **179,30** | **97,66** | **97,66** | **97,66** |

`carte` passa da **Σ 3085 a Σ 1082,67**.

### Perché la riga A non è stata costruita in questo giro

Il `box-rack` esiste già in Figma (`box-message/rack/custom`, `breakpoint = xs |
sm-md-lg`) e `conti` ne ha un'istanza proprio in questo blocco — ma rende **64/72/64/64**
dove il kit dà **80 · 80 · 80 · 161,64**, e le differenze stanno nella **struttura interna
dell'istanza** (il wrap dell'icona è largo 64 dove il kit dà 28; i padding sono
`8/16/8/0` e `4/16/4/0` dove il kit dà 16 su tutti e quattro i lati), che dall'esterno non
si scrive. Va corretta la main, e la main ha **consumatori su tre pagine** (`index`,
`conti`, `carte`): nessuna chiusa, quindi si può fare — ma chiede il suo censimento,
perché i cinque consumatori potrebbero modellare `.box-rack` diversi.

La riga C chiede invece di stabilire **quale famiglia modella `.container-switch`**: nel
kit è `ul.list-inline-basic` con tre `label.switch.switch-round` da 35,03 × 35,02, e
`.lever` in questo kit indica **due cose diverse** — il discriminante è l'antenato, non la
classe. Sceglierla a occhio è il modo documentato di sbagliare famiglia.

### 6. Il blocco portato su `conti`, e i `clipsContent` che nascevano accesi

Rilievo dell'utente, arrivato mentre travasavo: *«occhio ai clip content»*. Aveva ragione,
e il difetto era sistematico: **`figma.createAutoLayout()` nasce con `clipsContent: true`**.
Ognuna delle righe, colonne, gruppi flex e `li` che avevo creato ritagliava — **20 frame
per banda**, e fra questi la riga dei tile, che avrebbe tagliato le loro ombre. Nel kit
righe e colonne non hanno `overflow`: ritagliano **solo `<main>` e `.slick-list`**
(misurato l'08/08, `.row` `visible` 282/282 e `col-*` 403/403). Spenti tutti: **101 frame**
sulle cinque bande toccate, zero residui.

> **Un difetto che nasce dal costruttore non si vede rileggendo il proprio script**, perché
> nello script non c'è: nessuna riga dice `clipsContent = true`. Si vede solo interrogando
> il nodo — ed è la stessa classe dei 2.072 nodi ri-legati di agosto, dove a mentire era il
> *default* e non la scrittura. Da qui in avanti, ogni frame creato in questo file va
> dichiarato: `clipsContent = false` salvo prova contraria.

Le quattro righe finite (`toolbar`, `filtri`, `Lista tile`, `pagination-wrap`) sono state
**clonate su `conti`**, che nel kit ha lo stesso identico blocco — verificato confrontando
i cinque tile campo per campo, non solo le altezze. Al loro posto c'erano quattro
segnaposto: un `h2` sciolto, una toolbar fatta di **due TEXT** (con «⌕ Filtra» battuto nel
testo), una riga filtri di **due TEXT**, e una **tabella di tre frame grezzi** dove il kit
ha cinque `.panel-tile` — più nessuna paginazione.

**Esito del giro sulle due pagine:**

| | prima | dopo | residuo del blocco Movimenti |
|---|---|---|---|
| `carte` | Σ 3085 | **Σ 1082,67** | −179,30 · −97,66 · −97,66 · −97,66 |
| `conti` | Σ 3594,45 | **Σ 956,09** | −43,30 · −9,66 · −17,66 · −17,66 |

Su `conti` il residuo è **solo il `box-rack`**, che c'era già ed è corto di 41,64 · 8 · 16 ·
16; su `carte` è il `box-rack` che manca del tutto. Le altre due voci — 1,64 dell'interno
della nav-tabs e 0,02 della pillola — sono le stesse su entrambe.

### 7. Il `box-rack`, e la descrizione che dichiarava un'ancora solo-demo

Il censimento — questa volta **senza tetto di profondità**, e con la profondità massima
raggiunta (**27**) e i tagli (**0**) nel risultato — dà **6 istanze su 3 pagine**:
`myposte-index` 1, `conti` 3, `carte` 2.

La misura kit-side dei consumatori (`scratchpad/kit-misure-box-rack.md`, 14 esemplari ×
4 bande) dice però una cosa che il conteggio non poteva dire: **nel kit ci sono quattro
forme distinte di `.box-rack`**, e questo set ne modellava **zero**. La sua descrizione lo
diceva già, e nessuno l'aveva letta fino in fondo: *«Solo demo: nessuna pagina di produzione
lo include»* — era ancorato a `pills-light-genericform-otherelements.html`, un include di
galleria, e la geometria non combaciava con nessuna delle quattro forme vere.

| forma | classi | dove | scatola xs · sm · md · lg |
|---|---|---|---|
| **A** informativo | `.flex.flex-row.box-cyan.{my-3\|mb-3}.gap-3` | index, `conti`/`carte` in Movimenti | **161,64 · 80 · 80 · 80** |
| B carta di pagamento | `+ .py-3.py-sm-4`, icona 48, **mai colonna** | `conti`×2, `carte`×2 in `#content-main` | 80 · 96 · 96 · 96 |
| C riepilogo hero | `.box-summary.box-bg.box-pattern-01.shadow` | `conti`, `carte` in testa | padding del root **azzerato** da `.box-rack.box-bg{padding:0}` |
| D | `.box-summary.box-yellow` dentro `.panel-cards-service`, raggio 16 da `myp.css` | solo index | — |

Rifatto sulla **Forma A**, che è quella di Movimenti: root `padding 16` sui quattro lati e
`gap 16` (erano 0 e 0, col padding emulato dentro i figli), icona `4 + 24` (il wrap era
largo 64), contenuto **colonna a xs e riga da 768** — la soglia è esattamente 768
(`core.css:2650`) — e `align-items-start` a xs contro `-sm-center` da sm.

> **La CTA era della famiglia sbagliata, e lo dice la cascata.** Era un
> `button/text/on-light` (36 alto); nel kit è `<a class="btn btn-xs btn-default btn-link>`,
> cioè **`link/default`** — `.btn-link` azzera padding e raggio e fissa `height: 1.5rem`
> (`core.css:10322`). Il `.box-footer` misura **25,64** e non 24 perché quel link è
> inline-block dentro un blocco: è la line box, ed è la stessa costante già pagata due
> volte in questa schermata.

> **E il testo era 14/20 dove il kit dà 16/24** — `body/small/regular` invece di
> `body/medium/regular`. Il difetto non si vedeva nella scatola ma nel **numero di righe**:
> con 14/20 il paragrafo stava su 1 riga a lg e 3 a xs, dove il kit ne fa 2 e 4. Corretto,
> la scatola è uscita **161,64 · 80 · 80 · 80** senza toccare un solo numero di altezza —
> è il conto che si chiude da sé quando la tipografia è giusta.

### Esito del giro

**Il blocco Movimenti è a −1,66 su tutte e otto le bande** (due pagine × quattro), e il
residuo è nominato: **1,64** dell'interno della nav-tabs (`ul` con padding `4/0/24/0` e
`li` a margine −1, contro i 74 del componente condiviso) e **0,02** della pillola del
container-switch.

| | prima | dopo |
|---|---|---|
| `carte` | Σ 3085 | **Σ 592,47** |
| `conti` | Σ 3594,45 | **Σ 797,53** |
| le due insieme | 6679 | **1390** |

⚠ **`myposte-index` si è mossa di +9,44** (Σ 5150,56 → 5160): ha una Forma A anche lei, e la
correzione della main l'ha raggiunta. È una schermata aperta e lontana, e il movimento è la
main che diventa giusta — ma va detto, non scoperto dopo.

⚠ **Le 4 istanze di Forma B** (`conti` e `carte`, blocchi `#content-main`) ora rendono la
Forma A. Erano già sbagliate — la main non modellava nemmeno loro — e i due blocchi sono
aperti, quindi nessuna schermata chiusa si muove; ma **la famiglia ha bisogno di un asse
`forma`**, e le misure per costruirlo sono già in `scratchpad/kit-misure-box-rack.md`.

## Il cancello visivo, e le tre cose che nessun numero diceva (19/08)

Affiancamento a scala 1 alle quattro bande (`tools/gate/scatta_pagine.mjs --fermo` +
`tools/gate/affianca.py`). Il blocco Movimenti regge il confronto; il resto della pagina no,
e i tre difetti più vistosi **non muovevano nessuna altezza in modo leggibile**.

### 1. «Operazioni veloci»: otto icone identiche e cinque etichette sbagliate

Il carosello rendeva **otto volte la stessa lampadina gialla** e, dalla quinta voce in poi,
otto volte «Preventivo Luce e Gas». Il kit ha **dieci voci** con **quattro icone che
ciclano** (`ico-generic-sim` · `-risparmio` · `-document` · `-ppay`), e le stesse dieci voci
compaiono **identiche su `carte`, `conti` e `myposte-index`**: la correzione va sulla main —
una volta per tre pagine.

Le quattro `ico-generic-*` non sono in library col loro nome; scelte le **equivalenti**,
guardandole invece di dedurle dal nome (le ho affiancate in uno scatto prima di decidere):

| kit | equivalente di libreria | perché |
|---|---|---|
| `ico-generic-sim` | `Badge-80x80/Prodotti Type=SIM` | stessa SIM viola, disegno quasi identico |
| `ico-generic-document` | `Badge-80x80/Operazioni Type=Bollette-Pagamenti` | stesso documento azzurro con € e moneta |
| `ico-generic-risparmio` | `Badge-80x80/Operazioni Type=Rendimenti` | moneta € con freccia verde |
| `ico-generic-ppay` | `Badge-80x80/Operazioni Type=Ricarica-Postepay` | carta Postepay gialla |

> **Il nome della variante non è il criterio: lo è il disegno.** `Type=Risparmio Postale`
> sembrava l'equivalente ovvia di `ico-generic-risparmio` — è un **salvadanaio**, dove il kit
> ha una moneta con le frecce. La scelta si fa affiancando gli scatti; il nome serve a
> restringere i candidati, non a chiudere.

Geometria rifatta sulla misura del kit: voce **144 di altezza a tutte le bande**
(l'equalizzazione JS è `equalize-forced`, quindi non si spegne a xs), **gap 0** — nel kit le
voci sono adiacenti, passo x = larghezza della voce — e larghezza per modo
**119 · 122 · 119 · 144**, che è `.slick-track / 10`. Quest'ultima è una **variabile per
modo** e non una variante, perché **md e lg divergono dentro la stessa variante** del set,
che partiziona il *numero* di voci (4 · 6 · 8) e non la loro misura.

L'aritmetica del blocco chiude su tutte e quattro le bande:
`h2 (36·36·36·42) + 8 + row-space (16·16·24·24) + slick 164 + 8 + btn 36 + (8 a xs)` =
**276 · 268 · 276 · 282**. Il `.slick-scroll` è **164** = 4 + 144 + 4 + 8 + 4, cioè i margini
di `.keybtn` e il `margin-bottom` del `<p>`. **Blocco a delta 0 su tutte e otto le bande.**

### 2. Una nota di lavoro che renderizzava nella pagina

Su tutte e quattro le bande di `carte` c'era un TEXT visibile — *«⚠ .payment-card
(myp.css:82-89): è un SVG statico senza CSS proprio nel kit, e non ha famiglia Figma. Non
disegnata.»* — dentro la cella del riepilogo. È informazione giusta nel posto sbagliato: una
dichiarazione va nel **nome del nodo** (o nella descrizione del componente), non nel
contenuto, altrimenti finisce nello screenshot che si consegna. Spenta, e il testo è passato
al nome della cella.

### 3. Il selettore carta a xs, che il kit non rende

`#content-filter` è `.hidden-xs` (`bootstrap.css:6672`): a 414 il kit rende **0**. In Figma
rendeva **157**. Spento, con la ragione nel nome — era il `+157` che compariva nel primo
censimento dei blocchi e che avevo archiviato come «da capire».


## La forma B del box-rack, costruita (19/08)

Le due righe «Carta di debito» / «Carta di credito» di `conti` e `carte` — **16 istanze** —
rendevano la **forma A** (icona 24, contenuto che riflette a 768) dove il kit dà la **forma B**.
Costruito **`box-message/rack/payment-card`** (`14447:124455`, sezione Boxes di Containment) e
sostituite tutte e sedici: **80 a xs e 96 da sm**, larghezze `390 · 720 · 458 · 655` su `carte`
e `390 · 348 · 297 · 364` su `conti` — il kit al pixel su tutte e otto le bande. Σ `carte`
647 → **530**, `conti` 644 → **608**; le altre 188 bande ferme.

> **Non è un asse di `box-message/rack/custom`, ed è la misura a dirlo.** Le due forme
> condividono solo `.box-rack`. A ha icona 24 e **riflette a 768** (`.flex-sm-row`); B ha icona
> **48** e non riflette a nessuna banda — «è una forma piatta», verificato sui figli alle
> quattro larghezze. Un asse `forma` su `custom` avrebbe fatto ereditare a B l'asse
> `breakpoint`, che per B non fa niente: **una property che dichiara una responsività che il
> componente non ha è peggio della sua assenza** (lezione di `button-group/default`, ripagata).

> **Il footer torna al pixel senza scrivere un numero.** Il kit dà `.box-footer` **28 × 25,64**.
> Il 25,64 è la line box del `.btn-link`, la costante già pagata su `.pagination-wrap` e
> `.tile-wrap`. Il 28 esce da solo mettendo `link/default` in `HUG` con l'etichetta **vuota**:
> icona 24 + il gap 4 del link. *Quando un numero cade da sé da una struttura giusta, è la
> struttura a essere confermata — non il numero a essere azzeccato.*

> **L'altezza non la detta il contenuto ma l'icona.** `.box-body` misura 48 con due righe e 24
> con una, e la scatola resta 80/96 in tutti e due i casi perché a comandare è l'icona da 48.
> Per questo la seconda riga è un BOOLEAN e non una variante.

**Asset, e la cascata applicata alla lettera.** «Carta di credito» usa `Carte/Circuiti`
`Type=Mastercard` dalla library esterna — **48×32, che è esattamente la misura resa dal kit**
(`payments-mastercard@2x.png` è 106×72 e `img-responsive` lo porta a 48 di larghezza). «Carta
di debito» no: `payments-bp` **in library non c'è** (cercata il 19/08; l'unica famiglia vicina
porta i circuiti, non la carta BancoPosta), quindi è stato **aggiunto alla page `Asset`** come
COMPONENT 48×32 più la scheda di catalogo nella forma delle altre.

> **`addComponentProperty` per un INSTANCE_SWAP vuole l'id del NODO, non la key** — con la key
> risponde *«Property value is incompatible with component property type»*, e la key c'era ed
> era valida. È la stessa trappola già scritta per `setProperties` su `Icon Type`: vale per
> tutte e due le API, e conviene provarle in una chiamata di diagnosi invece di dedurlo.


## Il pannello di riepilogo, costruito (19/08) — `box-summary/riepilogo`

Il blocco `#content-main` di `carte` rendeva un **pannello di login** («Nome utente /
giovannipaolo.quasimodo / Password / Cellulare») dove il kit ha il riepilogo della carta.
Non era contenuto sbagliato per distrazione: era il **default della main**
`Box summary/Default family=rack-cyan`, la cui ancora è il riepilogo di un *form*
(`pills-light-genericform-summary.html`), non quello di un conto.

Costruito **`box-summary/riepilogo`** (`14449:124501`, sezione Boxes) — la **forma C** del
censimento `scratchpad/kit-misure-box-rack.md` — e messo sulle quattro bande di `carte`:
**390×292 · 720×186 · 458×300 · 655×194**, il kit al pixel. Σ `carte` **498 → 198**, e le
altre 192 bande ferme.

Fatti del kit da non ri-derivare: padding **16/16/24/16**; riga del titolo **72 · 42 · 72 ·
42** (l'`h2.h3.mt-1` è 20/30 con margini 4/8 e va a capo dove la colonna è stretta); stacco
fra le due righe **16 · 16 · 24 · 24**, cioè `component/main/row-space/margin-top`, che
esisteva già; `.shadow` è `2px 2px 8px 8px rgba(0,0,0,.05)` **senza media query**
(`core.css:1490`), quindi `elevation/raised` e non `elevation/responsive`.

> **Il padding inferiore è 8, non 24, e non è un errore.** La seconda riga porta `.row-fix`,
> cioè un `margin-bottom: -16` che esce dal pannello e si sottrae al padding di 24. In
> auto-layout un margine negativo non esiste: si scrive il netto. È la stessa conversione già
> fatta su `cerca-spedizioni`, e va detta nella descrizione perché un 8 senza spiegazione si
> legge come errore.

> **La partizione delle due colonne NON è contigua**: affiancate a **sm e lg**, impilate a
> **xs e md** — a md il pannello è stretto (458) perché sta accanto alla carta, a lg torna
> largo. Non serve cambiare `layoutMode` per banda: con `HORIZONTAL + WRAP` e tre larghezze
> per modo, la somma `col-1 + 24 + col-2` supera la larghezza del contenitore proprio a xs e
> md, e l'impilamento esce **da sé**. È la ricetta già scritta («`HORIZONTAL` + `WRAP` +
> `minWidth` dà la stessa geometria *e* il comportamento»), applicata a colonne di larghezza
> diversa, dove il carrier è la `width` invece del `minWidth`.

> **Un figlio ABSOLUTE non si accorge che il genitore è cresciuto.** Lo sfondo decorativo,
> agganciato con `appendChild` prima che il pannello avesse la sua altezza, aveva una `y`
> ferma al valore di quel momento: con vincolo `MAX` l'errore si è **propagato identico a
> tutte e quattro le istanze** (92px sotto il fondo, quindi ritagliato via). `MAX` conserva la
> distanza dal fondo — se quella distanza è sbagliata sul main, è sbagliata ovunque. Si scrive
> `y = altezzaGenitore − altezzaNodo` **dopo** che il genitore ha finito di crescere.

> **E lo sbaglio non si vedeva nei numeri**: il pannello misurava 194 e il kit pure. Lo ha
> trovato l'affiancamento a scala 1 — l'illustrazione era ridotta a una fettina in fondo.

Lo sfondo è modellato con quattro variabili per modo — `component/summary/bg/{width,height}`
(180×108 a xs, 200×120 da sm) e `.../offset-{right,bottom}` (0/20 a xs, 8/16 da sm) — perché
nel kit cambiano col breakpoint **sia** `background-size` **sia** `background-position`, e
Figma non lega `x` e `y` a una variabile: il carrier è il padding di un contenitore ABSOLUTE
ancorato in basso a destra.

Creata anche **`utility/display/hidden-xs`** (false a xs, true da sm), che è la metà
«nascondi» della coppia `hidden-*`/`visible-*` — 8 classi e 494 usi nelle 50 pagine, e finora
senza nessun token. La porta l'etichetta del bottone «Nascondi saldi», che nel kit è uno
`<span class="hidden-xs">`.

⚠ **Resta `conti`**: stesso pannello, ma **quattro** campi in una griglia 2×2 (IBAN, Intestato
a, Saldo disponibile, Saldo contabile) e scatola 462 · 274 · 282 · 282. Il componente è già
pronto — i campi stanno in uno SLOT proprio perché il numero cambia per pagina — e va
autorato lì.


## `conti`: lo stesso pannello, quattro campi (19/08)

Il componente era già pronto — i campi stanno in uno SLOT proprio perché il loro numero cambia
per pagina — e `conti` lo riempie con **quattro** campi in una griglia 2×2 (IBAN + due bottoni,
Intestato a, Saldo disponibile, Saldo contabile). Pannello **462 · 274 · 282 · 282**, celle
esatte al centesimo, Σ `conti` **592 → 211**.

> **Il padding inferiore del pannello NON è del componente: è una utility di pagina.**
> `conti` scrive `box-wrap p-3` (16 su quattro lati), `carte` scrive `box-wrap p-3 pb-4` (24
> sotto). Col `margin-bottom: -16` di `.row-fix` il netto è **0** per `conti` e **8** per
> `carte`. Il valore comune va sulla main e la differenza resta override d'istanza — la regola
> già scritta per `abstract-advantage` e le sue due consumatrici.

> **In auto-layout un `itemSpacing` NEGATIVO è lecito, ed è l'unica forma che un margine
> negativo può assumere.** Il `.btn-container` sotto l'IBAN porta `mt-n3 mt-sm-n4`, cioè −16 a
> xs e −24 da sm: risale dentro il `padding-bottom` della `.form-group` sopra. Un padding non
> può essere negativo, un gap sì. Modellato con `utility/spacing/n3-sm-n4`, che è la metà
> negativa della scala dell'autore.

> **Il gap fra i due bottoni non è un margine: sono due cose sommate.** `.me-sm-3` vale 16 da
> 768 e 0 a xs, e i due `<button>` sono **inline-block** separati da uno spazio nel markup, che
> a 14px Inter rende **4,47**. Il DOM dà 4,47 a xs e 20,47 da sm. È la stessa forma già vista
> sui TEXT che huggano: uno spazio fra due inline-block è spaziatura di layout, non testo.

> **Tre letture sbagliate in un giro, tutte per la stessa ragione: leggere nella call che
> scrive.** La cella dell'IBAN ha dato 144 invece di 120 (il gap negativo «non applicato»), i
> quattro campi hanno dato 216/100/132/132 (frame appena creati, ancora al default 100×100
> perché non avevo scritto il sizing), e il pannello 430 invece di 282. In chiamata pulita:
> 120, 120/76/80/80, 282. *Una geometria letta subito dopo la scrittura non è una misura: è il
> valore di prima.*

> **E un legame che non attecchisce non lo dice.** `setBoundVariable('width', …)` sulla cella
> dell'IBAN — l'unica che aveva anche `itemSpacing` legato nello stesso ciclo — **non è mai
> stato scritto**: `boundVariables.width` risultava assente su tutte e quattro le bande, e la
> cella portava a ogni banda il numero di lg. Il difetto si vede solo interrogando il legame,
> non il valore: a lg il valore era giusto. *Dopo aver legato una variabile, controlla che il
> legame ci sia — non che il numero torni.*

⚠ **Residuo nominato, e non è del pannello**: a sm `conti` passa da −14,68 a **+91,32**. Il
pannello ora è giusto (274 contro i 168 di prima): il +91 era già lì, mascherato da un pannello
troppo corto. È la firma già documentata — *un difetto e una compensazione danno il numero
giusto su un elemento e sbagliato sull'altro* — e va cercato negli altri blocchi di `conti` a sm.


## Il ritaglio sui filtri e il colore della paginazione (19/08, rilievi dell'utente)

Due cose che nessun cancello di altezza poteva vedere, e la prima ha corretto anche un numero.

### `clipsContent` sui filtri iniziali

Censimento col criterio dello SLOT — *entrando in un'ISTANZA il contenuto è del main, entrando
in uno SLOT torna di pagina* — sui frame di `conti` e `carte`. Trovato `ul.list-inline-basic`
che **ritaglia su tutte e otto le bande**: è la riga di chip del selettore conto, cioè
esattamente i «filtri iniziali». Nel kit `.list-inline-basic` (`core.css:10781`) dichiara
padding, margin e `list-style` e **nessun `overflow`**: non ritaglia.

Spenti con la guardia già in uso — *solo dove nessun discendente sborda davvero* — e la guardia
ha lavorato: ha **tenuto** il `slick-h-scroll` di `carte` a xs (che nel kit ritaglia davvero) e
la cella che ospita la nota di lacuna, larga 675 e invisibile.

> **Il ritaglio non era solo un difetto visivo: valeva 76px su `conti` a xs.** Tolto, la riga
> dei chip è tornata alla sua altezza vera e la schermata è passata da Σ 109 a **56,25**. È il
> gemello della lezione già scritta sui frame di pagina congelati: *un contenitore che nasconde
> il proprio contenuto fa mentire ogni misura che si fermi a lui.*

### La paginazione: il numero attivo era scuro su blu

Il kit dà la voce attiva **bianca su `#0047BB`** e le altre **`#46474A`**; Figma rendeva
**tutte** `#1a1c1e`, quindi il «2» attivo era quasi invisibile sul blu.

> **Il componente era giusto e l'istanza no, ma NON per un override che `overrides` elenchi.**
> `.atom/pagination/item` ha `state=active` con fondo `#0047bb` e testo legato a
> `color/info/label/inverted`, e `state=default` legato a `color/neutral/30`: tutto corretto.
> Sulle istanze `overrides` riportava solo `counterAxisSizingMode`/`primaryAxisSizingMode` — e
> il testo era comunque `#1a1c1e`. La causa è che l'istanza porta un **legame diverso**:
> `boundVariables.fills` puntava a `color/text/default` invece che alla variabile del main. *Un
> legame sovrascritto non compare in `overrides`: si vede solo confrontando l'id della
> variabile fra main e istanza.* Riallineate **56 voci su 8 bande**, ognuna alla variabile
> della propria variante.

E due differenze di contenuto trovate nello stesso ritaglio: le voci «Prima» e «Ultima» nel kit
portano `class="hide"` (esistono nel markup e non si rendono), e il `<nav>` è `text-center`.
Spente le prime, centrata la riga.

⚠ Residuo nominato: `.pagination-wrap` rende **64,84** contro i **56,84** del kit a lg — 8px che
non sono della paginazione (il blocco Movimenti resta a −1,66, quindi c'è una compensazione
dentro lo stesso blocco).

## Quattro rilievi visivi dell'utente, e nessuno muoveva un'altezza (19/08)

Rilievi: *«mancano icone sui tab, filtri di ricerca è troppo lontano dalla sua icona, le
label di operazioni veloci vanno a capo diversamente e mancano le frecce del carousel»*, poi
*«le icone dei tab dovrebbero essere blu»*. Tre erano difetti veri, uno no — e il modo di
saperlo non era guardare meglio, era misurare.

- **Le frecce del carosello mancavano davvero.** slick le inietta a runtime su OGNI
  carosello, quindi ci sono a tutte le bande: 36x36, `right: 68`/`24` dalla riga slick,
  `top: -43` (`-53` da 1200, core.css:14459) col `translateY(-50%)`. Il componente esisteva
  gia' — `.atoms/carousel-arrows` `active=next` — e non era mai stato messo. Aggiunto a
  `carousel-services` (3 varianti) e al carosello `carte payment` di xs: x resa **310 · 652 ·
  890 · 1145**, il kit al pixel.
- **L'asse icona dei tab mancava, ed era gia' scritto nella descrizione del set** come 📐 dal
  giro precedente. Costruito su `.atom/tab/tab-item`: `Has Icon` + `Icon Type`, gap 4, e il
  glifo **blu** (`color/interaction/default/icon/enabled`) perche' nel kit `a svg { fill:
  #0047bb }` — verificato con la sonda sia sul tab attivo sia sugli altri. Voce 47 → 48
  (kit 48,64), barra 74 → 75 (kit 75,64).
- **«Filtri di ricerca» era a 39px dal bottone invece che a 8**, e non per il gap: il gap
  era gia' 8. L'istanza di `link/default` era **`FIXED` a 142** con dentro un testo da 111.
  Censite tutte le `link/default` delle otto bande MyPoste: **16 su 32 erano FIXED 142**, e
  l'altra meta' — «Cerca operazioni» — sbordava invece di stringere (ink 160 in una scatola
  142). Portate a `HUG`: 111 · 40 · 160, contro i 110,17 · 39,17 · 159,17 del kit.

> **Una scatola FIXED sbaglia in due direzioni opposte con lo stesso valore.** Le stesse
> 142 unita' rendevano un'etichetta da 111 «lontana 39» e una da 160 «sbordante di 18»: il
> difetto e' uno solo, e nessuna delle due descrizioni lo nomina. Il rilevatore che lo
> trova in una riga e' `layoutSizingHorizontal === 'FIXED'` su un'istanza che dovrebbe
> huggare, non il confronto con il kit.

- **Le label di «Operazioni veloci» invece vanno a capo esattamente come nel kit.** Misurato
  su entrambi i lati: il kit spezza «Bollette e / pagamenti» e «Ricariche / telefoniche», e
  Figma fa lo stesso. Il sospetto nasceva da una lettura sbagliata dell'inchiostro (70,24 =
  «pagamenti», non «e pagamenti»); la prova che decide e' una **prova controllata** — creare
  i tre pezzi di stringa fuori tela e misurarne la larghezza (`Bollette` 50,57, `Bollette e`
  62,34, `pagamenti` 70,24) — non il confronto di due numeri plausibili.

## Il pin «pading sbagliato» era il glifo, non il padding (19/08)

Geometria del `box-rack · Cerca operazioni` misurata su entrambi i lati: 1140x80 a lg,
padding 16, colonna icona 28 (24 + il `margin-left: 4` di `.icon.ms-1`), gap 16, testo 904 e
footer 160 — **tutto esatto**. A divergere era l'icona: `dettaglio/076a-description-m` (un
documento) dove `carte.shtml:614` e `conti.shtml:497` dichiarano `042a-panorama-m`.

> **Un glifo sbagliato a scatola uguale non muove nessun numero** — e' la stessa classe della
> X dell'header e del `+` di `bacheca`. Qui pero' il carrier non c'era proprio: il nodo
> `Description Icon` portava uno swap diretto **senza riferimento a property**. Aggiunta
> `Icon Type` al set `box-message/rack/custom`, default `076a-description-m` (cosi' gli altri
> consumatori non si muovono) e impostata a `042a-panorama-m` sulle otto bande.

## Il pin «o fai override su tutto, o su niente»: una property inerte (19/08)

`.atom/user` dichiara una property TEXT `label` con default **«Pierferdinando»** — il nome
che il kit scrive in `navbar-content-default-logged.html:65` — e **nessuna delle due varianti
la referenziava**: il TEXT portava «Anna Rita» a codice fisso, mentre l'iniziale nel disco
diceva «P». Le 24 bande con header loggato rendevano tutte la coppia incoerente.

> **Una property che esiste e non pilota niente e' peggio di una property che manca**: il
> pannello la mostra col valore giusto, e chi la imposta non vede cambiare nulla. Si trova
> solo leggendo `componentPropertyReferences` sul nodo, mai dal valore.

Collegata su entrambe le varianti: l'etichetta rende ora **115** contro i 114,72 del kit, e
il bottone utente **1076..1243** — la misura del kit al pixel (`.navbar-object.ms-1` x 1076,28
w 166,72). A xs e sm il `label-wrap` era gia' spento da una variabile per modo, come il
`sr-xs-only sr-sm-only` del kit.

## Il pin «sbagliato» sulle carte di pagamento: un SVG scalato a meta' (19/08)

`cards-payment-00..03` sono **un solo `<svg viewBox="0 0 461 292">`** ciascuna: testo e
grafica stanno a coordinate fisse e scalano insieme. Il kit lo rende **389,97 x 247,02**
(fattore 0,846), quindi i corpi diventano 24 → 20,30, 16 → 13,54, 14 → 11,84.

In Figma qualcuno aveva ridimensionato il frame a **360** con le costanti `SCALE`: box e
posizioni si erano scalati, **il corpo del testo no**. Risultato: `* * * * * * * * * * * *
7890` andava a capo tre volte e «Data di scadenza» si sovrapponeva a «12 / 25».

> **`SCALE` scala la scatola, non il font.** E' il difetto opposto a quello del vettore
> stirato di `landing`: li' l'inchiostro seguiva la scatola, qui non la segue, e nessuna
> misura di altezza poteva accorgersene perche' la scatola era coerente con se stessa.

Rifatte le quattro carte a **390 x 247,03** con i corpi scalati e `WIDTH_AND_HEIGHT` sui
testi, gap della pista **24** (il kit: card 390, passo 414), e ricomposto il blocco:
`h2.content-heading` 36 + gap 24 + pista 268,03 + 8 = **336,03**, contro i 336,02 del kit.

> **Il titolo era l'ultimo pezzo, e il nome del nodo lo nascondeva.** «Le tue carte» non
> aveva **nessuno stile** e rendeva 28/42 dove il kit da' 24/36: si chiamava «Le tue carte»,
> non «content-heading», quindi il giro di agosto che aveva applicato
> `component/section/heading` a 192 TEXT non lo aveva visto. *Il join per nome sbaglia
> sempre dalla stessa parte: per omissione.*

Il blocco chiude il residuo dichiarato **−58,02 di `carte` a xs**; la schermata passa a
**+11,35**, cioe' un difetto che il −58 mascherava e che ora e' visibile.

## `.scroll-content-x > ul` non va a capo: scorre (19/08)

Il selettore carta/conto andava a capo in Figma (fino a **141** di altezza a xs contro i
43,27 del kit). La regola e' `.scroll-content-x > ul { overflow-x: auto; overflow-y: hidden;
flex-wrap: nowrap; display: flex }` — **core.css:632**.

> ⚠ **Correzione a un mio giro precedente.** Avevo tolto il `clipsContent` da questa stessa
> riga scrivendo «il kit (core.css:10781) non dichiara nessun overflow»: `.list-inline-basic`
> da sola no, ma **l'antenato `.scroll-content-x` si'**. E' l'errore che il progetto si
> ripete da mesi — *leggere il CSS dice cosa e' POSSIBILE, non cosa il kit RENDE* — in forma
> di selettore discendente: il discriminante non era la classe della riga, era chi la ospita.

Rimesse a `NO_WRAP` + ritaglio, con `paddingBottom` **14,02** (2,02 di line box dell'inline-
block, 4 di `margin-bottom` del `li`, 8 di `padding-bottom` della `ul`), tutte e otto le
bande rendono **43,27**, e i blocchi `#content-filter` **67,27 · 75,27 · 75,27** (59,27 su
`conti` a xs, dove il blocco non e' `hidden-xs`): il kit al pixel.

**Stato**: `carte` Σ 114,67 → **46,19** (+11,35 · +7,52 · −13,66 · −13,66), `conti` 56,25 →
**40,32** (−10,66 · +18,34 · −5,66 · −5,66). I due −13,66 di `carte` e i due −5,66 di `conti`
sono lo stesso residuo a md e lg, quindi una causa sola per pagina.

## Il pin «abstract completamente sbagliato»: quattro difetti in un blocco (19/08)

`carte` Σ 46,19 → **5,45** (−0,65 · −3,48 · −0,66 · −0,66). Il blocco rende ora
**171 · 155 · 189 · 201**, il kit al pixel su tutte e quattro le bande.

Il kit (`#content-abstract`, carte.shtml:39-79) ha **due righe**: la prima col breadcrumb in
`col-sm-7`, la seconda con l'`h1` in `col-xs-12 col-sm-7` e il canale di accesso in
`col-xs-12 col-sm-5` — cioe' l'ultimo accesso sta **accanto al titolo**, non accanto al
breadcrumb. Figma lo metteva in fila col breadcrumb, e da li' seguivano tre errori
indipendenti:

| | kit | Figma prima |
|---|---|---|
| posizione dell'ultimo accesso | seconda riga, colonna destra | prima riga, accanto al breadcrumb |
| corpo dell'ultimo accesso | `fs-small` = **14/20**, regular, due righe = 40 | `body/extrasmall/bold` 12/18 = 36 |
| gap fra le righe | **0** (lo spazio lo porta il `padding-bottom: 8` del breadcrumb) | 24 a xs, 16 da sm |
| larghezza dell'istanza | piena (414 · 768 · 1024 · 1334) | **360 · 768 · 992 · 1200** |

> **Un'istanza piu' stretta del frame sposta tutto quello che contiene, e il `container`
> dentro la centra su una misura sbagliata.** A lg il breadcrumb usciva a x 30 invece che a
> 97: 67px, cioe' il difetto piu' visibile della pagina, e nessuna misura di ALTEZZA poteva
> nominarlo. Portate le istanze a `FILL`, il container torna a 1164 a x 85 — la misura del
> kit — su tutte e quattro le bande e su tutte e tre le pagine che condividono la famiglia.

La colonna destra porta la larghezza legata a **`tech/grid/width/content/col-5`** (286 ·
377,67 · 461) e quella sinistra e' `FILL`: la somma con l'`itemSpacing 24` da' esattamente il
contenuto del container, che e' la stessa aritmetica delle due famiglie
`tech/grid/width/{container,content}`. Il `margin-top: 24` da md dell'`h1` e l'`mt-md-4`
dell'ultimo accesso sono il `paddingTop` delle due colonne nella sola variante `md`.

> **`bacheca`, che condivide la famiglia ed e' a Σ 0, non si e' mossa di un pixel** — e' il
> cancello che rende la correzione difendibile: il suo abstract non ha la colonna destra, e
> la ristrutturazione non l'ha toccata.

**Stato**: `carte` **5,45**, `conti` **44,68** (−22,66 · +7,34 · +7,34 · +7,34). Il +7,34
uniforme su tre bande e' una causa sola, e la differenza con `carte` (che sulle stesse tre
bande sta a −0,66) e' **esattamente 8**.

## `paragraphSpacing` è 8 di default, e un `<br>` non è un paragrafo (19/08)

Chiuso il residuo dichiarato «`conti` box-message +8 uniforme (metriche del corsivo)»: la
causa non era il corsivo. Il `<p>` del messaggio ha un `<br>` in mezzo, che in Figma diventa
`\n` — cioè un **paragrafo nuovo** — e `paragraphSpacing` vale **8** per default. Il testo
rendeva `n×24 + 8` invece di `n×24`: 176 · 80 · 80 · 56 contro i 168 · 72 · 72 · 48 del kit.

> **La firma è aritmetica, e si legge senza il kit**: un testo con interlinea 24 la cui
> altezza non è multipla di 24 ha un paragrafo di troppo. Il `+8` era archiviato da giorni
> come «metriche del corsivo», che è una spiegazione plausibile e non produce nessun numero.

> ⚠ **`paragraphSpacing` non si scrive su un TEXT dentro un'istanza, e la rilettura mente.**
> Scritto `0`, la proprietà *rileggeva* 0 nella stessa call e nelle successive — e il render
> restava a 56. Il valore vero (8) è emerso solo **riscrivendo i `characters`**: dopo la
> riscrittura la proprietà dichiara 8, e a quel punto la scrittura a 0 attecchisce. Il
> round-trip `8 → 0` da solo non basta, e nemmeno il toggle di `visible` o il
> `counterAxisSizingMode` del genitore — le due leve che sbloccano la geometria stantia. *Non
> era geometria stantia: era una scrittura che non arrivava e una lettura che la confermava.*
> Ricetta: leggere i segmenti, riscrivere i `characters`, ripristinare i segmenti, poi `ps = 0`.

Corretto anche il **main**: sette varianti di `box-message/default/medium` avevano `ps = 8`
sul TEXT `Message`. Lì è inerte (nessuna ha un `\n`), quindi le 19 varianti non si muovono di
un pixel — ma è la ragione per cui ogni consumatore che ci mette un `<br>` eredita il difetto.

**Stato**: `conti` 44,68 → **32,64**, e le tre bande da sm sono a **−0,66**, cioè il residuo
di float già argomentato. Resta `conti` a xs, **−30,66**, tutto nel blocco «Riepilogo conto»
(Figma 656 contro i 686 del kit).

## `conti` chiusa a Σ 2,64 (19/08) — il titolo che non andava a capo

Ultimo residuo di `conti`: **−30,66 a xs**, tutto nel blocco «Riepilogo conto». Il difetto
era una **larghezza**, e produceva un numero a una banda sola.

Il kit dà alla riga del titolo del `box-summary` due colonne — `col-xs-10` (contenuto
**294,33**) col titolo e `col-xs-2` (contenuto **39,67**) col bottone «Nascondi saldi»
allineato a destra. A 294,33 «Conto BancoPosta 000398268» va a capo, e la riga misura
`4 + 30 + 30 + 8 = 72`. In Figma la colonna era **308** — il titolo stava su una riga e la
riga misurava 42.

> **I 13,67 che mancavano non sono un numero magico: sono `.btn-container-right`.** La
> colonna del bottone è larga 39,67 e il bottone ne occupa 26; il kit lo allinea a destra,
> quindi lo spazio in più sta **a sinistra**, cioè è un `paddingLeft`. Modellarlo come
> padding invece che come larghezza è l'unica strada percorribile — `resize()` su un figlio
> d'istanza è un no-op silenzioso — ed è anche quella fedele.

> ⚠ **E il padding da solo non bastava**: la colonna era `layoutSizingHorizontal: FIXED` a
> 26, quindi il padding c'era e non allargava niente. La rilettura in call pulita lo dice in
> una riga (`pad: [0,0,0,13.67]`, `w: 26`), la rilettura nella stessa call della scrittura
> no. Messa a `HUG`: 39,67, la colonna del titolo scende a 294,33, il titolo va a capo e il
> `box-summary` chiude a **462**, il kit al pixel.

**Stato del giro**: `conti` **2,64** e `carte` **5,45**, entrambe con tutte le bande a −0,66
tranne `carte` a sm (−3,48: i −0,66 più il residuo dichiarato di 2,82 dell'SVG della card).
`bacheca` resta a **0,00**.

## Un legame su `width` riporta l'istanza a FIXED, e il difetto ricompare (19/08)

Portate le istanze dell'abstract a `FILL`, il giro dopo `conti` era di nuovo larga **1200 su
1334** e il breadcrumb di nuovo a x 30. Non era una scrittura persa: l'istanza aveva la
`width` **legata a `tech/viewport/min-width`** — un token che non c'entra niente con la
larghezza di un blocco a tutta banda — e al primo ricalcolo la variabile riscrive il valore e
il nodo torna `FIXED`.

> È la lezione di `vol-01` in forma nuova: *finché il legame c'è, `layoutSizingHorizontal =
> FILL` non regge*. La firma che la distingue da una scrittura non arrivata è che il valore
> **ritorna** invece di non cambiare mai — e la si vede solo rileggendo in un giro successivo,
> non nella call che scrive.

Tolto con `setBoundVariable('width', null)` su tutte e **12** le istanze della famiglia (9 lo
avevano, comprese le 4 di `carte` che per ora rendevano giusto): container a
**85+1164 · 30+964 · 12+744 · 0+414**, il kit al pixel. **196 altezze identiche alla cifra**
— è una correzione di sola larghezza, e il cancello lo conferma. Blocchi 8x8 di `conti` a lg:
8,88 % → **8,56 %**.

## `carte` chiusa a Σ 2,61 (19/08)

**3459,51 · 2884,94 · 2377,11 · 2265,11** contro i **3460,16 · 2885,59 · 2377,77 · 2265,77**
del kit: **−0,65 / −0,65 / −0,66 / −0,66**, cioè il residuo di float già argomentato, uguale
su tutte e quattro le bande. Blocchi 8x8: **11,76 / 10,45 / 9,90 / 8,11 %** (erano 24,97 % a
sm prima del giro). `conti` chiude a **2,62** con la stessa firma; `bacheca` resta a **0,00**.

L'ultimo pezzo era la `.payment-card` del blocco «Carta e riepilogo»: il kit cappa l'svg a
`max-width: 456`, quindi rende **455,98 × 288,83** dentro un `.payment-card` di **294,83** —
i 6 in più sono la discesa della riga inline sotto l'svg, la stessa costante già trovata nel
carosello di xs. Figma teneva l'svg alla sua misura nativa 461×292 e non aveva i 6.

> **Lo stesso difetto costa 2,83 a una banda e zero alle altre tre**, perché da md la colonna
> della card non è la più alta della riga. Correggerlo comunque su tutte e quattro è ciò che
> rende la correzione una correzione e non una compensazione: il numero si muove solo dove
> deve, e le altre bande lo confermano restando ferme.

Delle sei note dell'utente sul file, cinque sono chiuse (icona del filtro, padding del
box-rack → era il glifo, abstract, «esce fuori, spagina» → era il `link/default` FIXED, carte
di pagamento, override del bollino utente). Nessuna delle sei muoveva un'altezza prima di
essere trovata guardando.

---

# `carte` — struttura verificata, e il difetto è del componente `pagination`

Base: checksum 546.502,2785. `carte` a **Σ 2,61** (−0,65 / −0,65 / −0,66 / −0,66), cioè le
altezze sono già al kit: la schermata è **costruita** (dall'utente) ma non **chiusa**, perché
mancava il passo 5 del ciclo.

## 1. La struttura è giusta, e la prova sono gli scostamenti cumulativi

Il confronto per blocco non si fa sulle altezze — il kit tiene i margini **fra** i blocchi,
Figma li ripiega **dentro** — ma sugli scostamenti cumulativi dalla cima di `main`:

| blocco | kit lg (h + margine) | Figma lg | scostamento |
|---|---|---|---|
| `abstract/myposte-conti` | 201 + 0 | 201 | 0 → 201 |
| `content-filter` | 43,27 + 32 | 75,27 | 201 → 276,27 |
| `content-main` | 434 + 32 | 466 | 276,27 → 742,27 |
| `content` (Operazioni veloci) | 282 + 32 | 314 | 742,27 → 1056,27 |
| `content` (Movimenti) | 968,5 + 0 | 967,84 | **−0,66** |

Gli scostamenti **coincidono col kit a tutte e quattro le bande** (i +32 a md·lg, +24 a sm,
+16 a xs sono i margini ripiegati). `content-filter` è `hidden-xs` e a xs infatti non c'è, su
tutti e due i lati. **Cinque blocchi per lato**: `#content-abstract` in Figma non si chiama
`content*` — è l'istanza `abstract/myposte-conti`, e un censimento che cerca il nome lo manca.

## 2. Il residuo di −0,66 è il `pagination-wrap`, ed è un debito dichiarato

Figma: `pagination-wrap` = padding 16 + `pagination` 32 + padding **16,84** = 64,84.
Kit: `.pagination-wrap` = **56,84** = 8 (margin dell'`ul`) + **34,84** + 8 + **6 di discesa
della riga inline** (l'`ul.pagination` è `inline-block` in un `nav.text-center`).

Lo `0,84` è la compensazione lasciata dal giro `bacheca` del 16/08 («la voce di paginazione
del kit è 34,84 e quella Figma 32»): il debito era stato messo nel wrap invece che nell'atomo.

## 3. Il componente `pagination` diverge dal kit in quattro punti — misurati

Kit (`carte` a 1334 e a 414, `ul.pagination > li > a`):

| | kit | Figma | dove |
|---|---|---|---|
| corpo del testo | **16 / 22,857** peso 400 | 14 / 20 | `.atom/pagination/item` → `Page Number` |
| voce | **32,8 × 34,84**, padding 6, raggio 8 | 32 × 32, `minWidth 32` | idem |
| gap fra voci | **6** a lg (`margin: 0 3`), **4** a xs (`0 2`) | 4 **letterale** | contenitore `pagination` 2250:10427 |
| prev / next | pillola **identica** alla voce con un TEXT `«` / `»` (glifo 8,64 × 20) | frame 32×32 **senza padding né raggio** con un'**icona vettoriale 24×24** | `.atom/pagination/control` 2250:10390 |

⚠ E un'incoerenza fra fratelli **dentro** l'item: la voce «1» ha padding `6/6/6/6`, le voci
«2»…«5» hanno `6/11,5/6/11,5`. Nel kit sono tutte identiche (32,8, padding 6): la larghezza la
tiene il `min-width`, non il padding.

**Chiuso ora il quarto punto**, che è quello visibile e a rischio zero: i 4 varianti di
`.atom/pagination/control` hanno ora la scatola dell'item (auto-layout, padding 6, raggio 8,
`minWidth 32`) e un TEXT col glifo del kit, allo stesso stile tipografico e col colore della
voce (`#46474A` default, `#909194` disabled). **Restano 32×32**, quindi le 196 altezze non si
muovono — verificato, delta 0.

**Chiusi anche i primi tre il 19/08**, e la contabilità è questa:

- creato lo stile **`component/pagination/item`** — 16 / 22,857 (il `line-height: 1.42857` di
  Bootstrap), peso 400, letter-spacing normal. **Non** si riusa `body/small/regular`, che è
  l'utility `.fs-small` **condivisa** (14/20) che la paginazione indossava per sbaglio; e non
  si riusa `component/tab/label`, che ha gli **stessi numeri** ma un'altra ancora;
- voce e control a **32,8 × 34,84** con `minWidth 32,8`, e fondo **bianco** sulle voci di
  default (il kit dà `background-color: #fff` su `.pagination a`, dove Figma non aveva fill);
- gap su **`component/pagination/gap`**, variabile per modo `4 · 6 · 6 · 6` — partizione
  `xs | sm-md-lg`, misurata dal passo fra le voci (36,8 a xs, 38,8 da sm);
- **il debito è tornato dove sta nel kit**: `paddingBottom` del wrap **16,84 → 14**, che è
  `8` (margin-bottom della `ul`) + `6` (discesa della riga inline). Undici wrap su undici.

### ⚠ Il residuo che resta, e perché non si chiude

**+0,16 per riga di paginazione**, su 11 righe. La causa è precisa: il kit fa
`22,857 (line-height) + 12 (padding) = 34,857`, che rende **34,84**; Figma **arrotonda la
scatola di un TEXT** e la porta a **23**, quindi `23 + 12 = 35`.

Le *main* sono a 34,84 esatti — li ho fissati. A rendere 35 sono le **istanze di pagina**, che
portano un override di sizing `HUG` da prima: e `resize()` su un figlio dentro la **struttura
interna di un'istanza** è il no-op silenzioso già documentato, quindi da lì non si scrive.
L'unica leva sarebbe `resetOverrides()`, che però su `bacheca` spegnerebbe le voci «Prima» e
«Ultima», che sono contenuto.

> **Scelta dichiarata**: si tiene il padding a **14**, che è il valore del kit, e si nomina lo
> 0,16 — invece di rimetterlo nel wrap. Rimettercelo sarebbe *esattamente* il modo in cui era
> nato il debito da 2,84 che questo giro ha appena smontato: un residuo di componente
> parcheggiato un tier più su, dove nessuno lo riconosce più come tale.

### Il conto sulle tre consumatrici

| | prima | dopo |
|---|---|---|
| `carte` | Σ 2,61 (−0,65 ×4) | **Σ 2,00** (−0,49 / −0,49 / −0,50 / −0,50) |
| `conti` | Σ 2,62 (−0,66 ×4) | **Σ 2,00** (−0,50 ×4) |
| `bacheca` | Σ 0 | **Σ 0,47** (+0 / +0,16 ×3) |

`carte` e `conti` si **avvicinano** al kit; `bacheca` se ne allontana di 0,16 per banda —
il suo Σ0 era ottenuto col debito parcheggiato nel wrap, e adesso i pezzi sono giusti e il
totale porta l'arrotondamento. È lo stesso baratto già fatto il 13/08 sul tile di
`cerca-risultati-luoghi`: *una correzione giusta può allontanare il numero di pagina.*

## 4. Lo spazio prima dell'euro — chiuso a costo zero (19/08)

Il kit scrive `-15,35&euro;`, **senza spazio**, su tutte e cinque le righe di movimento
(`carte.shtml:998,1058,1119,1179,1238`; `conti.shtml:881,940,1000,1060,1119`); Figma rendeva
`-15,35 €`. Corretti **40 TEXT** — 5 righe × 4 bande × 2 pagine — con una passata sola, zero
mancanti, e rilettura in call pulita: `conSpazio: 0`, `senzaSpazio: 52`.

I dodici che **non** vanno toccati sono `24.800,00€` e `24.735,00€` (`carte.shtml:345`,
`conti.shtml:243,253`): erano già senza spazio. E nella stessa pagina il kit ha anche la forma
**con** lo spazio — `+ 0,00 &euro;` alle righe 1352-1391 — quindi il difetto non è «il kit non
mette mai lo spazio»: è che **queste cinque righe non ce l'hanno**. Una correzione fatta per
regola generale invece che per riga avrebbe rotto le altre.

> **Il cancello delle 196 altezze non si è mosso di un centesimo** — 546.504,0388 prima e
> dopo — ed era prevedibile: il testo è allineato a destra in una colonna che il contenuto non
> guida, quindi togliere ~4,4px di spazio non tocca nessuna scatola. È la firma della classe
> «difetto che nessuna misura può trovare», e infatti a nominarlo è stato il cancello visivo.

## 5. Aperte, misurate

1. Le tre voci metriche del §3 (corpo, scatola della voce, gap) — chiuse; resta il **+0,16**
   per riga, dichiarato lì.

---

<!-- ══ secondo diario: sessione parallela (ramo di #43), riunito al merge del 21/08 ══ -->

# `carte` — aperta il 21/08

Prima schermata **aperta** della fascia col form (Σ 2), e come `scheda-default` è già a delta
zero in altezza: la decomposizione in blocchi lo conferma banda per banda.

| blocco | xs | sm | md | lg |
|---|---|---|---|---|
| `abstract/myposte-conti` | 0 | 0 | 0 | 0 |
| `content-filter` (selettore carta) | *spento a xs* | −0,02 | −0,02 | −0,02 |
| `content-main` (carta e riepilogo) | +0,01 | +0,00 | 0 | 0 |
| `content` (operazioni veloci) | 0 | 0 | 0 | 0 |
| `content` (movimenti) | **−0,50** | **−0,50** | **−0,50** | **−0,50** |

Il lavoro è quindi tutto di **cancello visivo**: blocchi 8×8 **11,26 %** a xs e **7,56 %** a lg.

## La pista dei `keybtn` era 4px a destra, su due schermate

Le prime otto regioni del diff a lg comprendevano due riquadri con `picco 114` e `109` — le
etichette delle piastrelle «Operazioni veloci». Il rilevatore di scostamento le ha nominate in
una riga: **`dx = +4`**, con la differenza che crolla da 30 a 8. Non un peso di testo (kit e
Figma sono tutti e due 14/20 Semi Bold), non un'interlinea: una **posizione**.

Misura dal DOM, `x` della prima piastrella alle quattro bande: **0 · 20 · 38 · 93**. La ricetta
del kit è di due pezzi:
- `.row.slick-scroll-items-evidence` ha `margin: 0 -12px`, cioè **annulla il padding del
  `.container`** e parte dal bordo del suo box;
- `.slick-list` ha `padding: 0 8px` **da sm in su** e **0 a xs**.

In Figma il primo pezzo mancava (la pista partiva dentro il padding, a +12) e il secondo pure
(nessun padding): −12 + 8 = **−4**, che è esattamente lo scostamento misurato.

Applicata la ricetta già scritta per `vol-01` — *si toglie il gutter al padding del contenitore e
lo si restituisce come 12/12 sugli altri figli* — su **8 bande** (`carte` e `conti`, che
condividono il blocco). Prima piastrella a **0 · 20 · 38 · 93** su tutte e otto, cioè il kit al
pixel; **200 altezze ferme alla cifra**.

> **Un padding che vale 8 da sm e 0 a xs si vede solo misurando tutte e quattro le bande.**
> Applicando l'8 anche a xs la prima piastrella usciva a 8 dove il kit la mette a 0: la
> correzione giusta su tre bande su quattro è comunque una correzione sbagliata.

## Stato dopo il primo giro

Blocchi 8×8: xs **11,26 → 10,60 %**, lg **7,56 → 7,24 %**. 200 altezze ferme alla cifra.

Regioni ancora in cima, misurate e classificate:

| | banda | causa |
|---|---|---|
| marchio del footer | xs (regione n. 1) | la voce di sistema già aperta: **117 contro 124** |
| riga «Numero movimenti / Risultati per pagina» | lg | scostamento verticale di ~5px **dentro** il blocco `Movimenti`, che nel totale è a −0,50: qualcosa sopra è più alto e qualcosa sotto più basso — da scomporre |
| chip delle carte | lg | `dx = +2` |
| **freccia di «Cerca operazioni»** | tutte | **+6px**, e la causa è di famiglia (sotto) |

> **Il vuoto fra testo e freccia è 6 nel kit e 12 in Figma, e l'inchiostro del testo finisce
> nello stesso identico pixel (201) in entrambi.** Il kit scrive `Cerca operazioni <span
> class="icon">`: lo **spazio è dentro il testo** e la scatola dell'icona attacca subito dopo.
> Figma usa la ricetta dichiarata di `link/default` — TEXT che hugga (e tronca lo spazio finale)
> più un `itemSpacing: 4` che lo rimpiazza — ma qui i due non si equivalgono. La famiglia ha
> molti consumatori: va misurata su **tutti**, non corretta su una pagina.

## La riga dei filtri: due gruppi che nel kit sono centrati e in Figma no

Il diff a lg metteva in cima «Numero movimenti: 243» (`picco 105`) e «Risultati per pagina»
(`picco 93`), e lo scostamento **non si chiudeva** con nessuna traslazione: `dy = −5` lasciava
la differenza a 36. Non era una posizione, era un **allineamento**.

Misura relativa al blocco `Movimenti`, a lg:

| | kit | Figma prima |
|---|---|---|
| «Numero movimenti: 243» | dy **298,14** | dy **290** |
| «Risultati per pagina» | dy **298,14** | dy **297,5** |

> **L'incoerenza sta dentro Figma, e si vede senza il kit**: i due testi della stessa riga erano
> a due `dy` diversi. Nel kit sono allo stesso pixel perché il wrap è
> `flex-row + align-items: center` e i due gruppi (alti 44 e 59) si centrano; in Figma il wrap
> aveva `counterAxisAlignItems: MIN`, quindi il gruppo corto restava attaccato in alto.

⚠ E vale **solo da md**: sotto 992 il wrap del kit è `flex-column` (`align-items: start`), e in
Figma è già `VERTICAL`. Applicato `CENTER` alle **4 bande md·lg** di `carte` e `conti`: i figli
escono a `7,5` e `0` dal bordo interno della riga, cioè i numeri del kit. 200 altezze ferme.

## Aperta, misurata: il pillolino di «Risultati per pagina» è 2px troppo largo

Il kit dà a `ul.container-switch` **130,09 × 59,02** costante alle quattro bande, con tre `a` di
**35,03 × 35,02** — cerchi — e un passo di **47,53** fra i `li` (8 di margine + 4,5 dello spazio
fra due `inline-block`).

Figma: `ul` **136**, tre chip **37 × 35**, gap **12,5**. Il **gap è modellato bene** (8 + 4,5); a
sbagliare è il chip, 37 invece di 35,03 — e il suo `wrap` è **35 × 33**, cioè un'ellisse dove il
kit ha un cerchio. Totale: 3 × 1,97 = **5,91** di troppo, che è esattamente lo scarto misurato
sulla `x` di «Risultati per pagina» (−6,23).

Non corretto qui: il chip è `.atom/button-group/chip/single`, un set di **8 varianti** la cui
ancora è il `.btn-group`, non `.container-switch`. Due ancore diverse restano due cose: prima di
toccarlo va misurato `.container-switch` dal kit e deciso se è la stessa famiglia.

---

## Il cancello visivo di `carte`, eseguito (28/08) — tre difetti, zero pixel

`carte` stava fra le `✅⚠`: chiusa sui numeri (Σ 2,00) col cancello visivo **ereditato** da
`conti`, mai eseguito. Eseguito alle quattro bande: blocchi 8×8 **10,99 / — / — / 7,23 % →
10,76 / 8,94 / 8,42 / 6,94 %**, e le **200 altezze identiche alla cifra prima e dopo ognuna
delle tre correzioni** (555 590,4052, quattro parti confrontate riga per riga col baseline).
Nessuno dei tre era visibile a un cancello numerico.

### 1. La property `Label` orfana sulle chip tonde

`.atom/button-group/chip/single` dichiara `Label`, e nelle quattro varianti **`shape=round`**
nessun TEXT la referenziava: le tre chip di «Risultati per pagina» rendevano il **default del
set** invece di 10 · 20 · 50. Le quattro `shape=default` il riferimento ce l'avevano — quindi
il difetto era di **metà famiglia**, e si vede solo confrontando le property dichiarate coi
`componentPropertyReferences` **variante per variante**.

Settima occorrenza della classe «una property che esiste, è impostata giusta e non pilota
niente», dopo `.atom/user`, `has border`, `has CTA`, `Icon Type` di `link/default`, `heading`
di `simple/icon` e `Full Width At Xs`. La firma è sempre la stessa: il pannello mostra il
valore giusto, chi lo imposta non vede cambiare nulla, e **nessuna lettura presa da sola lo
dice**.

### 2. Il `+` al posto della freccia di scaricamento

Sedici `button/text/default` (4 bande × 2 pagine) portavano `Icon Type = 019a-plus-m`, che è
il **default della property**, dove il kit dà `017a-file-download-m` sul bottone «Scarica
lista movimenti». È la trappola già pagata su `bacheca` — *il default di una property è
indistinguibile da una scelta finché non lo confronti col markup*.

### 3. Le 160 equivalenti di libreria dove l'asset vero esiste

Il censimento aperto il 27/08 contava **177 nodi** con un'equivalente dichiarata nel nome
mentre l'asset vero è ora nella page `Asset`; 17 erano stati chiusi su `brand`. Gli altri
**160**: `document` 93 · `risparmio` 27 · `ppay` 24 · `sim` 16, su `carte`, `conti`,
`myposte-index`, `home`, `bacheca` e `profilo`. Scambiati con lo `swapComponent` sul main
della page `Asset` e rinominati `<chiave>@2x — asset del kit, dalla page Asset`, così la
prossima passata non li riconta.

> **La cascata degli asset si percorre una volta e va ri-percorsa per ogni consumatore.**
> L'asset era stato creato nella page `Asset` giorni prima, per un'altra schermata: chiudere
> il buco lì non ricabla nessuno: *un asset aggiunto alla page `Asset` chiude il buco solo per
> i consumatori che qualcuno va a ricablare* — ed è per questo che il censimento va tenuto,
> non l'atto di creazione.

> **Il conto atteso era già scritto e ha fatto da guardia.** 177 meno i 17 di `brand` fa 160,
> ed è esattamente quello che la passata ha toccato: quando un censimento precedente dà un
> numero, ri-eseguirlo è la verifica più economica che esista — se la passata ne avesse
> toccati 158 o 163, il residuo sarebbe stato la domanda da porre.

---

## Il cancello visivo di `conti`, eseguito (28/08) — due difetti, zero pixel

`conti` era l'ultima delle tre pagine di questo diario a non aver mai avuto il proprio
cancello visivo: aveva ricevuto i tre fix di `carte` (condivide i blocchi) ed era rimasta
fra le riaperte, perché *ereditare un gate non è eseguirlo*. Eseguito alle quattro bande.

**Blocchi 8×8: 14,46 / 10,53 / 9,50 / 7,56 % → 14,45 / 10,44 / 9,49 / 7,50 %.** Cancello
delle 200 altezze **identico alla cifra** dopo tutti e due gli interventi — 167 922,6424 ·
130 124,0096 · 129 016,3335 · 128 527,4197 = **555 590,4052**, `ok: true`, zero stantie,
zero sbordi, e le righe di `conti` e `carte` uguali al baseline committato.

### 1. Gli importi positivi erano neri

Il kit dà `.text-success` — `color: #006d36 !important` (`core.css:428`) — al `<p>`
dell'importo delle sole righe **in accredito**: `+1.680,35€` e `+24,03€` su `conti`,
altrettante su `carte`. In Figma tutti e 40 gli importi delle due pagine erano
`#1A1C1E`, **legati** a `color/text/default`.

Creata **`utility/text/success`** (`Semantic`, alias di `color/green/40`) e legati i **16**
nodi positivi (2 per banda × 8 bande). Dopo: positivi `#006D36` ×16, negativi `#1A1C1E` ×24,
tutti legati, zero anomali; e il campionamento del PNG dà `(0,109,54)` su entrambi i lati.

> **Non riusa `color/feedback/label/success`**, che ha lo stesso identico valore (alias dello
> stesso `color/green/40`) ma un'altra ancora: quel token descrive «un messaggio o campo in
> stato di feedback», e `.text-success` è una **utility di testo**. Due ancore diverse che
> convergono sullo stesso numero restano due token — la ragione già scritta per
> `utility/border/color` e per `component/header/slim/label`.

> **E il difetto era anche su `carte`, che avevo dichiarato chiusa col cancello visivo poche
> ore prima.** Gli importi sono allineati a destra, in colonna stretta, e a scala ridotta il
> verde e il nero si distinguono male: l'ho visto solo affiancando `conti` a **scala 1** e
> campionando i pixel. *Un cancello visivo eseguito non è un cancello visivo che ha guardato
> tutto* — e la prova che discrimina non è l'occhio, è `Counter` sui pixel della regione.

### 2. L'etichetta «Preventivo luce e gas» non aveva il ritorno a capo del kit

Il kit scrive `Preventivo<br>luce e gas` — un a capo **autorato**, unico fra le dieci
etichette del carosello «Operazioni veloci», e presente su **tre pagine** (`conti`, `carte`,
`myposte-index`). In Figma `carte` e `myposte-index` lo avevano già (`"Preventivo\nluce e
gas"`); **`conti` no**, su tutte e quattro le bande, e rendeva «Preventivo luce / e gas».

Corretto sui quattro nodi: **altezza 40 e larghezza invariate su tutti e quattro** — la
scatola è la stessa perché in entrambi i casi il testo sta su due righe, ed è la ragione per
cui nessuna misura poteva vederlo.

> **L'incoerenza fra le tre consumatrici lo nomina senza il kit**: otto etichette su dodici
> portavano l'a capo e quattro no, ed erano tutte e quattro della stessa pagina.

### Le due guardie di forma

Lato kit `conti` rende **2 `<img>` e 6 blocchi `main > .content` costanti** alle quattro
bande: la guardia passa. Lato Figma i blocchi sono **13 costanti**, e le immagini
**8 · 10 · 12 · 12** — varianza **attesa**, e scomposta: quattro riempimenti costanti
(`bg-pattern-boxrack-01`, `bg-conti`, `payments-bp`, `payments-mastercard`) più le icone
delle operazioni veloci, **4 · 6 · 8 · 8**, cioè esattamente quante ne mostra il carosello
per banda. Nel kit quelle icone sono `background-image` inline sullo `.keybtn-wrap`, quindi
non entrano nel conteggio degli `<img>` — è il limite già dichiarato della guardia (b),
lo stesso caso di `profilo`.

### Il residuo

**−0,5156 identico alle quattro bande** (kit 3587,4063 · 2680,7656 · 2289,7656 · 2259,7656
contro 3586,8901 · 2680,25 · 2289,25 · 2259,25): è il residuo **già dichiarato** del
`pagination-wrap` — `22,857 + 12 = 34,857` che il kit rende 34,84 e Figma 35, perché la
scatola di un TEXT si arrotonda a intero. Stessa famiglia del residuo di `carte` (Σ 2,00),
e la scelta di tenerlo nel componente invece che nel wrap è argomentata sopra.

### Passo 0

56 radici aperte sul file, tutte del 2024-2025 tranne le due del 27/08 già lavorate in
questa sessione (`check posizionamento dots` — chiusa, 78 nodi su 78 in regola — e
`colore icona`, i cui due difetti veri erano su `cerca-risultati`). Nessuna nuova su `conti`.
