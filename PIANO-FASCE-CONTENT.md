# Piano — Fasce content, Layout, e le misure visibili

Aperto il 09/09 su richiesta dell'utente: *«lo scopo è che sia fedele al kit, ma anche
molto semplice da usare»*, più tre cose nominate — il confine fra **Fasce content**,
**Layout** e **Pagine di esempio**, l'**overlay che rende visibili le strutture**, e la
confusione **nelle collection di variabili**.

**Passo 0 eseguito** (token fornito dall'utente in corsa, passato in ambiente alla singola
chiamata e mai su file tracciato): **1004 commenti · 579 radici, 64 aperte**. Quelle che
toccano questo piano sono **quattro «collocare»** sui componenti STRUCTURE di Layout
(`17996:112733`, `17996:2650`, `17988:112551`, `17988:112550`) — cioè la stessa domanda di
confine che il piano pone al §1 — più «da aggiornare» (`18474:9606`) e una sulla tassonomia
building block/atom (`18474:4447`). Nessun thread sull'overlay: non era mai stato chiesto
per iscritto sul file.

---

## 0. Quello che ho misurato prima di scrivere (09/09)

Nessun numero qui sotto viene da memoria: sono tutti di oggi.

### La page si chiama «Fasce content (WIP)» e ha 10 frame di primo livello

| frame | x | y | contenuto |
|---|---:|---:|---|
| Fasce pronte | 0 | 0 | catalogo di 12 composizioni |
| *Modelli e componenti interni* | 0 | 4825 | lane vuota (solo titolo + descrizione, h 82) |
| Ricette content | 0 | 4947 | `content-search`, `content-pills` |
| Content cards | 1962 | 4947 | `content-cards` |
| Banner campagna | 3924 | 4947 | `content_campaign`(?), `banner-campaign`, `-slide` |
| Pill showcase | 1962 | 7799 | `content_showcase`(?), `pill-showcase`, `.pill-showcase-image` |
| Outcome | 0 | 8084 | `content-outcome`, `outcome` |
| Hero content double | 0 | 12572 | `hero-content-double` |
| Applicative | 1962 | 13334 | `cosa-ti-serve`, `media_wizard`, `box-message-head-my-poste` |
| Abstract | 0 | 18731 | `hero-intro`, 9 `abstract-*`, 4 building block, 3 atom |

Non è una fila: sono blocchi posati a coordinate sparse su tre colonne, di altezza fra
82 e 19 905. Il gate d'igiene per SECTION non si applica (sono FRAME), ma sovrapposizioni
e ordine sì.

### Chi è usato davvero (204 bande delle Pagine di esempio, camminate)

| fascia | istanze |
|---|---:|
| **`content-pills`** | **229** |
| `content-cards` | 24 |
| `content-search` | 12 |
| `content-outcome` | 4 |
| `hero-intro` | 80 · `abstract-default` 40 · `abstract-search` 24 · `pill-showcase` 12 |
| `cosa-ti-serve`, `box-message-head-my-poste` | **0** |

⚠ Nel conteggio **non compare `banner-campaign`**, che otto pagine dovrebbero rendere: il
mio predicato entra in un'istanza solo per i suoi **SLOT figli diretti**, quindi perde i
rami dove lo slot è più profondo. Il numero delle fasce nuove regge (sono autorate in
pagina); quello dei componenti annidati è un **limite dichiarato** e va rifatto al passo 2.

### Sei blocchi su venti dichiarano un nome che il componente non ha

| il blocco dice | il componente si chiama |
|---|---|
| `advantage-detail-spec-riga` | `advantage-detail-spec-row` |
| `.advantage-detail-spec-contenitore` | `.advantage-detail-spec-container` |
| `banner-campagna` | `banner-campaign` |
| `banner-campagna-slide` | `banner-campaign-slide` |
| `content_outcome` | `content-outcome` |
| **`content_campaign`**, **`content_showcase`** | **nessuno: il blocco contiene un'istanza di `.content`** |

`21369:3885` — l'id che il diario del 07/09 dà per `content_campaign` — **risolve `null`**.

### Il catalogo «Fasce pronte»: 7 preset su 12 non sono una fascia

| preset | di che cosa è fatto |
|---|---|
| 06-cards-separate · 05-cards · 07-cards-heading | `content-cards` ✅ |
| 11-ricerca | `content-search` ✅ |
| 10-esito | `content-outcome` ✅ |
| 01-libera · 02-pill-lead · 03-pill-dettagli · 04-pill-link · 08-campagna · 09-vetrina · 12-avanzamento | **`.content` composta a mano** |

Questo è il punto «semplice da usare»: sette casi su dodici oggi non si prendono da un
pannello, si ricompongono.

> ⚠ **Questa tabella è SBAGLIATA, e la correzione sta al §12: i preset composti a mano sono
> TRE.** Il censimento aveva raggruppato per **nome del nodo** — e il nodo di ogni istanza di
> `content-pills` si chiama `content`, non `content-pills`. La riga resta com'era perché è la
> misura che ha aperto il passo 3, e il §12 dice perché era falsa.

### Le variabili: non è caos, sono tre cose precise

| collection | n | prefissi |
|---|---:|---|
| `.Primitives` (privata) | 164 | color, typography, motion, spacing, … |
| `Semantic` | 245 | color 114, typography 59, motion 31, … |
| **`Responsive`** (xs·sm·md·lg) | **407** | **component 245 · tech 69 · utility 50 · demo 25 · semantic 18** |
| `Component` (un modo, «valore») | 79 | nomi **nudi**: `card/…`, `tab/…`, `footer/…` |
| `Typography Variant` · `Theme` | 10 · 14 | |
| `.Documentation` (privata) | 116 | tier 47, typography 24, text 12, … |
| **`.Demo`** (privata) | **14** | color |

La regola dichiarata regge — *il tier si scrive nel nome solo dove la collection non lo
dice già* — quindi `component/*` in `Responsive` e nomi nudi in `Component` sono corretti.
Restano tre difetti veri:

1. **il materiale di demo sta in due posti**: `.Demo` (14) e `demo/*` dentro `Responsive` (25);
2. `Responsive` ospita **cinque spazi di nomi**, di cui uno (`demo`) non è di prodotto;
3. `Component` si chiama così ma i suoi nomi non portano il tier, mentre i suoi gemelli
   responsive sì: leggendo `card/default/panel-padding` non si sa in quale collection sta.

---

## 1. Il confine, che è una decisione prima che un lavoro

Il criterio che propongo è **il livello nell'albero del kit**, perché è misurabile e non
opinabile:

```
<body> › <main> › .content › .content-wrap › .container › .row › .col › contenuto
         └─ Layout ──────────┴───────────────────────────────────────┘
                  └─ Fasce content: una .content GIÀ CONFIGURATA ─────┘
```

- **Layout** = i contenitori nudi. Non si vedono, non decidono niente, si compongono.
  Ci stanno già: `.body`, `.content`, `.content-wrap`, `.content-multiwrap`, `.grid-row`,
  `.grid-column`, `.tab-*`, `.offcanvas-*`, `.page-background`, più `main-pills` e
  `form-fieldset` (che dipingono, quindi COMPONENT e non STRUCTURE).
- **Fasce content** = ciò che si trascina dentro `main` e **funziona da solo**: una fascia
  completa con il suo contenuto, il suo sfondo, la sua spaziatura.
- **Pagine di esempio** = pagine intere, cioè sequenze di fasce.

Corollario che decide il lavoro: **su Fasce content non ci vanno i pezzi che stanno DENTRO
una fascia** — gli `abstract-*`, i building block, gli atom. Quelli sono materiale di
famiglia e vivono sulla page della loro famiglia (Section/Card/…). Oggi «Abstract» ne
contiene 17 su 4731×19905 px, cioè metà page.

---

## 2. Il piano, in passi con un cancello ciascuno

Il cancello di riferimento è sempre lo stesso: `tools/gate/dump_altezze.js` in quattro
parti, confrontate **riga per riga** col baseline in repo (impronte, non somme).

| # | passo | costo | cancello |
|---|---|---|---|
| 1 | ✅ **Nomi allineati**: 5 blocchi rinominati + 1 pill stale | basso | impronte identiche |
| 2 | ✅ **`content_campaign` e `content_showcase` non esistono**: sono due preset composti a mano. `banner-campaign` rende su **8 pagine, ~56 istanze, zero ghost** | misura | — |
| 3 | ✅ **I preset composti a mano erano 3, non 7** (§12): 08 montato sulla fascia vera, 01 e 12 dichiarati esempi | medio | ✅ impronte identiche |
| 4 | ✅ **Censimento fatto, proposta al §6**. Restano da decidere i nomi delle due destinazioni | misura | — |
| 5 | ✅ **Overlay costruito** (§7): set `.documentation/measure-band`, sezione su Foundations, primo uso su `content-pills` | alto, nuovo | ✅ impronte identiche |
| 6 | **Variabili**: `demo` in un posto solo; i cinque spazi di `Responsive` dichiarati | basso | impronte identiche |
| 7 | **Igiene**: fila ordinata, sfondi, il `(WIP)` via | basso | impronte identiche |

Ogni passo si chiude prima di aprire il successivo, e ognuno è render-preserving **per
costruzione**: nessuno tocca la geometria delle 204 bande.

---

## 3. I sette preset: il predicato che li separa

Non si decide a occhio. Per ognuno dei sette:

1. **quante volte ricorre nel kit?** (misura sul markup assemblato delle 51 pagine)
2. **le sue istanze in Figma condividono una firma di contenuto o ne hanno una ciascuna?**

- ricorre spesso **e** ha una firma sola → **componente fascia** (come `content-pills`, 229);
- ricorre spesso **e** ogni consumatore mette dentro cose diverse → **fascia con SLOT**;
- ricorre una o due volte → **resta un esempio nel catalogo**, e va detto che è un esempio.

È lo stesso criterio che ha prodotto `content-pills`: la sua descrizione porta già la
misura (118 main-pills in 91 fasce su 42 pagine, 82 con una sola pillola).

---

## 4. L'overlay che rende visibili le strutture

Quello che l'utente chiede da tempo, e che **non risulta registrato in nessun archivio del
repo** (grep su tutti i `.md`: zero). Non è mai stato scritto: è un difetto mio di
registrazione, prima che di esecuzione.

**Che cosa deve mostrare** (dall'immagine di riferimento): una fascia tratteggiata in
diagonale sopra lo spazio, con un badge centrale che porta il valore — azzurro per il
margine, rosa per il padding, come le dev tools.

**Come si costruisce, e che cosa va provato prima:**

| pezzo | forma proposta | da verificare |
|---|---|---|
| le diagonali | fill `IMAGE` in `scaleMode: TILE` — la stessa tecnica della scacchiera del sample tray | ✅ già in uso nel file |
| il badge | frame + TEXT, raggio pieno | — |
| la posa | `layoutPositioning: 'ABSOLUTE'` con vincoli `STRETCH`, dentro il nodo che documenta | ✅ ricetta nota |
| **il numero** | ⚠ Figma **non lega `characters` a una variabile numerica** | o si scrive a mano (e diverge), o si usa una variabile **STRING per modo** — da provare su materiale usa-e-getta |

**Deciso (09/09)**: è un **layer del cartiglio**, non un booleano del componente. Sta in
`ABSOLUTE` dentro il blocco di documentazione, sopra il campione, e il campione non lo sa.
Questo è anche ciò che lo rende onesto: se stesse nel flusso cambierebbe la geometria di
ciò che documenta, e il campione smetterebbe di essere il componente.

---

## 4-bis. Le tre decisioni prese (09/09, utente)

1. **I pezzi interni escono da «Fasce content» e vanno su una page loro** — ma il nome
   «Section» non torna: *«troviamo il posto giusto»*. Quindi il passo 4 non è
   un'esecuzione, è **un censimento e una proposta**: per ognuno dei ~25 componenti, che
   cos'è nel kit e a quale famiglia appartiene. Almeno due gruppi sono già visibili — le
   **aperture di pagina** (`hero-*` + i nove `abstract-*` + i loro building block e atom) e
   i **contenuti di fascia** (`pill-showcase`, `banner-campaign`, `media_wizard`,
   `cosa-ti-serve`, `box-message-head-my-poste`, `outcome`), che potrebbero non andare
   nello stesso posto.
2. **L'overlay è un layer del CARTIGLIO, posato sopra** — non un booleano del componente.
   Vive nell'arredo della documentazione (`block` › `body` › `sample tray`), in
   `layoutPositioning: 'ABSOLUTE'` sopra il campione. Conseguenza importante: **non tocca
   mai il componente che documenta**, quindi il rischio per le 204 bande è nullo per
   costruzione, e non c'è nessun booleano da spegnere prima di uno scatto.
3. **Il numero si scrive a mano e il token sta nel nome del nodo** — la convenzione già in
   uso nel file: il badge dice `24`, il nome dice da dove viene. In **px**, come tutto il
   resto della documentazione.

---

## 5. Che cosa NON è in questo piano, e perché

- **Non si tocca la geometria delle 204 bande.** Se un passo la muove, è un difetto scoperto
  in corsa, si isola e si tratta a parte.
- **Non si rinominano le fasce** finché la convenzione non è decisa (§decisioni).
- **Non si cancella niente su `Responsive`**: 407 variabili con 245 consumatori di componente
  sono la spina dorsale del file, e «riordinare» lì è un giro suo.

---

## 6. Passo 4 — il censimento, e la proposta di collocazione

**34 componenti su «Fasce content (WIP)»**, ognuno con la sua ancora letta dalla descrizione.
Non si dividono in due gruppi ma in **tre**, e l'ancora li separa senza opinioni.

### A — Le aperture di pagina: 22 su 34, e sono una famiglia sola

Tutte ancorate a `#content-abstract` · `#content-abstract-hero` · `#carousel-hero-double`,
cioè al blocco che apre una pagina del kit.

| | componenti |
|---|---|
| hero | `hero-intro` (18 v) · `hero-homepage` (6) · `hero-homepage-slide` (6) · `hero-content-double` (4) |
| abstract | `abstract-default` · `-login` · `-my-poste` · `-myposte-conti` · `-myposte-bacheca` · `-registrazione-prelogin` · `-logo-postepay-text` · `-vol` · `-search` |
| advantage | `abstract-advantage` (20 v) · `advantage-detail-spec-row` · `-boxed` · `.advantage-detail-spec-container` |
| decorazioni | `.content-pattern` · `.content-pattern-reverse` · `.content-multiwrap-pattern` · `.animation-objgroup-01` · `-02` |

**Proposta: una page loro, che nel kit ha già un nome — `#content-abstract`.** Chiamarla
**«Abstract»** è la regola che questo file applica ovunque (*il nome del componente è il
selettore*): chi parte dal markup cerca `content-abstract` e la trova. È anche il motivo per
cui non è «Section»: «section» era un raggruppamento inventato in Figma, «abstract» è la
parola del kit.

### B — I contenuti di fascia: 8, e non vanno tutti nello stesso posto

Non aprono una pagina e non sono una fascia: stanno **dentro** una fascia, e ognuno appartiene
a una famiglia che una page ce l'ha già.

| componente | ancora | destinazione |
|---|---|---|
| `pill-showcase` · `.pill-showcase-image` | `.main-pills.main-pills-showcase` | **Containment** (dove sta già `box-message-frame`, `accordion`, `.carousel-track`) |
| `banner-campaign` · `banner-campaign-slide` | `.campaign-alfa` | **Containment** |
| `box-message-head-my-poste` | `.box-frame.box-yellow` | **Containment** |
| `media_wizard` | `.media.media-wizard` | **Card** |
| `outcome` | `#content-outcome` | **Feedback** |
| `cosa-ti-serve` | ⚠ ancora debole (`.shtml`), **0 istanze vive** | da misurare prima di spostare |

⚠ `outcome` e la fascia `content-outcome` **dichiarano la stessa ancora** (`#content-outcome`,
`core.css:4782`): o una delle due la sbaglia, o una è il contenuto dell'altra. Da sciogliere
prima di spostare — è la classe «due componenti per la stessa cosa» già pagata su
`component/cerca/filter/*`.

### C — Le fasce vere: 4, e restano

`content-pills` (229 istanze) · `content-cards` (24) · `content-search` (12) ·
`content-outcome` (4). Sono l'unica cosa che il §1 dice debba stare su questa page.

### Che cosa cambia per chi la usa

Oggi «Fasce content» ha 34 componenti e 12 preset, di cui **4 componenti e 5 preset** sono
davvero fasce. Dopo: **4 fasce + il catalogo**, e i pezzi tornano ognuno nella sua famiglia.
Il `(WIP)` nel nome della page cade quando questo è fatto.

---

## 7. Passo 5 — l'overlay, costruito

**`.documentation/measure-band`** (`21881:132351`, su Foundations): un asse solo,
`type = margin | padding` — azzurro lo spazio FUORI dal border box, rosa quello DENTRO, che è
la convenzione delle dev tools — e una property di testo `value` per il numero.

| pezzo | come è fatto |
|---|---|
| il tratteggio | fill `IMAGE` in `scaleMode: TILE`, tassello **8×8 RGBA** con le diagonali a 45° (`scratchpad/overlay/tile.py`, generato a mano con `zlib`), sopra un fill `SOLID` legato al token della banda, col nodo `band` a `opacity 0,5` |
| i colori | 5 variabili nuove in `.Documentation`: `overlay/{margin,padding}/{band,badge}` + `overlay/badge/label`. Bianco su `#1A5FA8` rende 6,6:1, su `#A83060` 6,1:1 |
| il numero | **a mano, in px** — Figma non lega i `characters` di un TEXT a una variabile numerica |
| il token | **nel nome del nodo istanza**: `overlay 32 = component/main/section/margin-bottom` |

**La struttura che la regge** (indicazione dell'utente, in corsa): le bande **non si posano
sciolte nel cartiglio**. Il campione si avvolge in un frame `campione`, e le bande stanno
dentro un frame `misure` in `ABSOLUTE` con vincoli `STRETCH` sopra di lui:

```
cartiglio › campione [frame, HUG]
              ├─ il componente          (in flusso)
              └─ misure [ABSOLUTE, STRETCH]
                   ├─ overlay 32 = …    (STRETCH · MIN)
                   ├─ overlay 12 = …    (MIN · MIN)
                   └─ overlay 12 = …    (MAX · MIN)
```

Così le coordinate delle bande sono **relative al campione e non al cartiglio**: il gruppo
resta solidale quando un blocco più su cresce, e `misure` è **un nodo solo da spegnere** prima
di uno scatto. Posate sciolte funzionano finché nessuno tocca il cartiglio, cioè fino al primo
giro.

**Primo uso, su `content-pills`**: i due token non sono stati indovinati ma **letti dai
`boundVariables` del campione** — `component/main/section/margin-bottom` (32, il margine sotto
la fascia) e `tech/grid/margin` (12, il padding laterale del container).

**Cancello**: 204 frame, `ok: true`, zero stantie e zero sbordi, **quattro impronte identiche
riga per riga al baseline** — `1451243761 · 3716707128 · 1553767267 · 3976820568`. Per
costruzione non poteva muoversi: l'overlay non tocca mai il componente che documenta.

⚠ Tre residui di igiene **preesistenti** sulla fila Foundations, non introdotti qui: `Color`
ha 56px di margine inferiore, `Spacing` 42, `Motion` `[70,40,31,40]` invece di `[0,0,0,0]`.

---

## 8. L'overlay applicato su Layout — e il censimento che ha cambiato il lavoro

Applicato ai blocchi STRUCTURE della page **Layout**, cioè quelli che rendono come cartigli
apparentemente vuoti. **Cancello: 204 frame, `ok: true`, zero stantie e zero sbordi, quattro
impronte identiche riga per riga al baseline** (`1451243761 · 3716707128 · 1553767267 ·
3976820568`) — previsto prima di scrivere, perché la struttura `campione`/`misure` non tocca
nessun valore del componente: i cinque `sample tray` misurano lo stesso box prima e dopo.

### Il predicato del censimento, e perché il primo era sbagliato

⚠ La prima camminata si fermava al **primo COMPONENT di ogni figlio di primo livello** della
page e ha risposto **due blocchi**, con un campione solo (`form-fieldset`). I quattordici
blocchi stanno **dentro** `Layout - Elementi strutturali`, quindi «il primo componente per
sottoalbero» li collassava tutti in uno — e la risposta era plausibile, non vuota. Il
predicato che regge scende senza fermarsi al primo contenitore e si arresta **sul tipo**
(`COMPONENT` / `COMPONENT_SET`), che è il confine vero fra il cartiglio e il campione.

### Quello che il censimento profondo ha detto: sei su dodici non hanno niente da mostrare

Misurate **tutte le varianti** di ogni set e i discendenti fino a profondità 3 — non la sola
radice, perché una spaziatura può stare sullo SLOT (`.content-wrap` la porta lì):

| componente | spaziatura | token |
|---|---|---|
| `.content-wrap` | slot `container` padding **12** per lato | `tech/grid/margin` |
| `.content` | padding-bottom **16** (margine sotto la fascia) | `component/main/section/margin-bottom` |
| `.content-multiwrap` (3 varianti) | padding-bottom **16** | `component/main/section/margin-bottom` |
| `.grid-row` (`spaced`, `spaced-fixed`) | padding-top **16** | `component/main/row-space/margin-top` |
| `.offcanvas-item` | padding-bottom **24** | `component/offcanvas/obj-gap` |
| **`.body`** | — | — |
| **`.grid-column`** (8 recipe su 8) | — | — |
| **`.content-editable-area`** | — | — |
| **`.tab-panel`** (2 varianti) | — | — |
| **`.tab-content`** | — | — |
| **`.offcanvas-panel`** (4 varianti) | — | — |
| **`.page-background`** | — | — |

**Sette blocchi su tredici non hanno nessuna spaziatura**, quindi l'overlay su di loro non
disegna niente — e non è una lacuna da riempire: è la misura. Sono contenitori puri, che nel
kit non portano né margini né padding propri. *Rendere visibile una struttura invisibile
funziona dove la struttura ha una geometria; dove non ce l'ha, l'overlay non è lo strumento e
inventare una banda modellerebbe una spaziatura che il kit non ha.*

⚠ **`.grid-column` a zero su tutte e otto le recipe è coerente, non un difetto.** In Bootstrap
ogni `.col-*` ha `padding: 0 12`, ma questo file modella il gutter come **`itemSpacing` della
riga** — ed è infatti dove sta: `.grid-row recipe=base` porta `columns` con `itemSpacing 24 =
tech/grid/gutter-width`. Quel gap però **non è disegnabile**: lo slot `columns` è vuoto, e un
gap fra zero elementi non ha uno spazio da marcare.

### Le nove bande posate

`.content-wrap` 2 (padding, rosa) · `.content` 1 · `.content-multiwrap` 3 (una per variante) ·
`.grid-row` 2 (sulle due recipe che hanno il margine) · `.offcanvas-item` 1 — tutte con il
valore **letto dai `boundVariables`** del nodo e il token nel nome dell'istanza.

⚠ Su un COMPONENT_SET le bande si posano **alle coordinate della variante** dentro `misure`,
con vincoli `MIN/MIN`: il valore cambia per variante, quindi una banda sola sul set intero
sarebbe falsa. È la stessa forma già usata su `content-pills`.

⚠ **`layoutPositioning = 'ABSOLUTE'` non si SCRIVE su un figlio di un frame senza
auto-layout** (*«Can only set layoutPositioning = ABSOLUTE if the parent node has layoutMode
!== NONE»*), anche se in lettura quel campo riporta già `ABSOLUTE` — su un genitore senza
auto-layout i figli sono assoluti per definizione. Il `misure` ha `layoutMode: NONE`, quindi
sulle bande la riga va omessa: bastano `x`/`y`. La chiamata che l'ha sollevata era
transazionale e non ha applicato niente, che è il verso giusto in cui fallire.

---

## 9. L'overlay non è un componente: bordi, colonne, e la rimozione

⚠ **§7 e §8 restano come archivio di ciò che è stato misurato, e descrivono un modello che non
esiste più**: i tre COMPONENT (`measure-band`, `measure-box`, `measure-grid`) sono stati
**cancellati** su decisione dell'utente — *«secondo me non servono i component per 'sta roba…
al limite variabili in collection documentation»*. Le misure e le trappole di quelle sezioni
valgono; la loro forma no.

### Che cosa resta e che cosa se ne va

| | |
|---|---|
| **resta** | le **4 variabili** in `.Documentation` — `overlay/box/{border,badge}` (#0E7C7B / #0B5F5E), `overlay/column/{fill,badge}` (#7C5CD6 / #5B3FA8) — e i **42 nodi già posati**, staccati, che restano dove sono |
| **se ne va** | i tre main, e la sezione **«Overlay di misura»** di Foundations |

**Un overlay è materiale POSATO, non un pezzo riusabile.** Nessuno lo inserisce dal pannello:
lo si disegna sopra il campione che si sta documentando, con il valore letto dai
`boundVariables` di quel campione. Tre componenti in una libreria pubblicata per una cosa che
non si istanzia sono tre righe in più nel catalogo e zero valore; i colori — che sono l'unica
parte davvero condivisa — li portano già le variabili.

**`detachInstance()` è la forma giusta della rimozione**: i 42 nodi restano al loro posto come
FRAME, e con l'istanza cade anche la property `label`, quindi i testi tornano TEXT ordinari
che si editano a mano — che è esattamente ciò che l'utente aveva scelto quando ha risposto
*«a mano, con il token nel nome del nodo»*. Cancellare le istanze avrebbe buttato via nove
bande, ventotto box e due griglie già posate.

⚠ **`measure-box` e `measure-grid` erano SCIOLTI al primo livello di Foundations** — cioè il
punto 3 del gate d'igiene violato da chi li aveva creati (io), e visibile solo leggendo la
catena dei genitori prima di cancellare. Il gate rieseguito dopo dà: 10 sezioni, gutter **80
uniforme**, `y = 0`, origine `(0,0)`, **zero materiale sciolto**.

### Le etichette non portano pixel, e la ragione è il contratto del componente

⚠ Le prime 28 etichette dei box scrivevano la misura della **tela di autorazione**
(`1200 × 100`), che è un numero stale e che **misdescrive un contenitore elastico**. La tela di
una variante è `FIXED` per costruzione: il contratto elastico non sta in
`layoutSizingHorizontal`, sta nei **clamp legati** (`minWidth`/`maxWidth` → `tech/grid/*`).
Riscritte tutte come `<classe/variante> · fluido` oppure
`<variante> · min <token> · max <token>` — per esempio
`recipe=xs-12-sm-4 · min tech/grid/wrap/min-width/sm-4 · max tech/grid/width/content/recipe/xs-12-sm-4`.

Le **bande** invece i pixel li tengono: 12, 16, 24 sono valori veri del kit, e il token sta nel
nome del nodo accanto al numero.

### La griglia, e la conferma di fedeltà che ha regalato

`measure-grid` posava 12 colonne `FILL` con `paddingLeft/Right` legati a `tech/grid/margin` e
`itemSpacing` a `tech/grid/gutter-width`. Su `.grid-row recipe=base` le colonne sono uscite di
**73** esatti — `(1140 − 11×24)/12` — cioè l'aritmetica Bootstrap alla cifra, senza che nessun
numero fosse scritto a mano. *Un overlay costruito sui token invece che sui numeri verifica il
componente che documenta.*

⚠ **`setBoundVariableForPaint` RESTITUISCE il paint legato e ne perde i campi non-colore**:
l'`opacity: 0.12` delle colonne spariva, e il render legge il **grezzo**. Si assegna
l'opacità sull'oggetto restituito, prima di scrivere `fills`. E le istanze restavano opache
con `overrides` che elencava solo `["height","name","width"]` — la classe già nota
*«un'istanza può divergere dalla main con `overrides` vuoto»*: si ripara copiando i `fills`
della main sulle 24 colonne.

### Cancello

**204 frame, `ok: true`, zero stantie e zero sbordi, quattro impronte identiche riga per riga
al baseline** — `1451243761 · 3716707128 · 1553767267 · 3976820568`, somma **678 931,6942** —
misurate dopo il detach, dopo la cancellazione dei main e dopo quella della sezione. Un overlay
non tocca mai il componente che documenta, quindi il cancello **non poteva** muoversi: era una
previsione, non una speranza.

⚠ **Aperta, e nominata**: `RESIDUI.md` §65 dichiara che le recipe di `.grid-column` non hanno
nessun legame ai token di griglia. Non è più vero — sono state rinominate (`xs-12`,
`xs-12-sm-4`, …) e portano i **clamp legati**, che è esattamente ciò che le etichette
dell'overlay leggono. La voce va ri-misurata prima di eseguirla.

---

## 10. Il tier dei due che dipingono, e l'alfa che diventa una variabile

### `form-fieldset` e `main-pills`: STRUCTURE nel cartiglio, senza il punto

Decisione dell'utente, presa **dopo** la misura e dichiarata come provvisoria: *«porta entrambi
a structure ma senza "."; poi decideremo bene cosa è da pubblicare e cosa no»*. Cioè il
**cartiglio** passa al tier (pill, colori `tier/structure/*`, nome del blocco) e il **nome del
set resta senza punto**, quindi tutti e due restano pubblicati. Sono i primi due STRUCTURE
senza punto: gli altri undici ce l'hanno.

**La misura diceva COMPONENT su tutti e due**, ed è la ragione per cui la decisione è stata
messa davanti alla scrittura invece che dopo:

| | istanze autorate in pagina | per banda | dipinge? |
|---|---:|---|---|
| **`main-pills`** | **443** | 110 · 111 · 111 · 111 | sì — 14 varianti su 22 con fondo + bordo + ombra + raggio 8 (`lead` raggio 128) |
| **`form-fieldset`** | **28** | 7 · 7 · 7 · 7 | sì — nodo figlio `separator` con uno stroke = `border-bottom: 8px #f0f0f3` (`core.css:4796`) |

`main-pills` è **il componente più composto del file**. Il criterio 1 («lo usa l'utente?») e il
criterio 2 («ha una resa propria?») concordano su COMPONENT per tutti e due, quindi la
promozione è una deroga — e il punto, che è ciò che *spubblica*, è stato tenuto fuori
apposta. **Separare la pill dal punto è ciò che rende la deroga reversibile**: la
classificazione si vede subito, la pubblicazione resta una decisione da prendere.

⚠ **Le otto varianti di `main-pills` che non dipingono sono fedeli al kit**, non un'incoerenza:
`tone=basic` a tutte le bande e `xs-basic@xs` non hanno fondo né bordo né ombra
(`.main-pills-basic`, `core.css:9529`). Un censimento della vernice che si fermasse alla
maggioranza le leggerebbe come un difetto.

⚠ E il predicato della vernice va portato **fino ai figli**: sulla radice `form-fieldset` è
nudo, e chi si ferma lì lo promuove. Il `separator` è un nodo figlio — la stessa forma con cui
questo file modella ogni filetto.

### `COMPOSE_COLOR` accetta un alias anche sull'ALFA

Fatto nuovo, provato su materiale usa-e-getta e poi cancellato:

```js
v.setValueForMode(modo, { type: 'VARIABLE_EXPRESSION', expressionFunction: 'COMPOSE_COLOR',
  expressionArguments: [ {type:'VARIABLE_ALIAS', id: base}, {type:'VARIABLE_ALIAS', id: alfaFloat} ] })
```

Risolve `{r,g,b,a}` col canale alfa preso dalla FLOAT. Il 05/09 era noto che la **base** deve
essere un alias (un letterale è rifiutato); ora si sa che **anche il secondo argomento lo
accetta**. ⚠ Resta una **percentuale 0-100**: chi scrive `0.5` intendendo metà ottiene mezzo
per cento, e nessuna protesta.

### Ma una scala di opacità non si crea, e a dirlo è il kit

Censite tutte le opacità dichiarate nei CSS del kit: **decine di valori distinti** — `0.15`
(124 occorrenze), `0`, `0.075`, `0.05`, `0.5`, `0.25`, `0.1`, `0.2`, `0.125`, `0.6`, `0.3`,
`0.175`, `0.65`, perfino `0.3882352941`. Il grosso viene da Bootstrap. **Non c'è nessuna scala
dichiarata**, quindi crearne una in Figma sarebbe inventare gradini — la regola già pagata
sulle frazioni di `spacing/*`: *un valore misurato che prende un nome di scala fa sembrare la
scala più fitta di quanto sia.*

E il criterio 2 non morde: sulle otto espressioni del file i valori di alfa sono
`0 · 5 · 12 · 20 · 30 · 50 · 80 · 90`, e l'unico che ricorre su **due** variabili (20) le ha su
famiglie scorrelate — un accordo che non deve restare. Quindi **le alfe restano numeri
nell'espressione**, tranne dove una manopola serve davvero.

### Dove il binding paga: le colonne dell'overlay

`overlay/column/fill` è ora `COMPOSE_COLOR(overlay/column/base, →overlay/column/opacity)`, con
l'alfa a **12** in una FLOAT nominata. Due ragioni, e nessuna è di eleganza:

- **l'alfa dentro la variabile non si perde.** Sul paint la portava `opacity`, che è
  esattamente il campo che `setBoundVariableForPaint` butta via restituendo un paint nuovo — ed
  è così che le 24 colonne erano tornate **opache** dopo il detach, con ogni lettura dell'API a
  dire che erano legate al token giusto;
- **è materiale di documentazione, e la manopola serve.** Ritoccare la trasparenza
  dell'overlay è una cosa che si fa guardando; con la FLOAT si fa in un punto e le 24 colonne
  seguono, senza aprire l'espressione.

⚠ `overlay/column/base` esiste **solo** perché `COMPOSE_COLOR` rifiuta un letterale come primo
argomento: è dichiarato nella sua descrizione, così nessuno la legge come un doppione.

### I letterali traslucidi: 4 → 1, e il residuo ha la ragione scritta

Il censimento delle variabili COLOR con alfa < 1 dà **10 espressioni e 1 letterale**:

- **`color/transparent/full/0`** era `#FFFFFF @0%` letterale mentre le sorelle
  `color/transparent/dark/1` e `/2` erano già espressioni su `color/black/0` — *incoerenza fra
  sorelle della stessa famiglia*, che è il rilevatore che non chiede il kit. Ora è
  `COMPOSE_COLOR(color/white/100, 0)`;
- **`component/card/service/icon-bg-{accent,default}`** al modo `xs` erano **`#000000 @0%`** —
  nero puro con alfa 0, cioè «trasparente» scritto come nero invisibile — mentre gli altri tre
  modi sono alias puliti. Ora aliasano `color/transparent/full/0`. *È la classe del «nero puro»
  che ricompare in forma traslucida, dove nessun censimento sui colori la guarda: l'alfa a zero
  rende identico qualunque rgb, quindi il valore non può tradirla.*
- **`component/hero/bubble/fill@light`** (`#394146 @30%`) **resta letterale, ed è dichiarato**:
  quell'esadecimale non esiste fra i primitivi, e portarlo a espressione vorrebbe dire crearne
  uno che nessun altro consuma.

**Cancello**: 204 frame, `ok: true`, zero stantie e zero sbordi, **quattro impronte identiche
riga per riga al baseline** — `1451243761 · 3716707128 · 1553767267 · 3976820568`. Previsto
prima di scrivere: i cartigli non stanno nelle pagine di esempio, e le tre variabili toccate
risolvono con **alfa 0** in entrambe le forme, quindi non un pixel.

## §11 — L'alfa dentro la variabile: 11 espressioni, zero letterali traslucidi

Chiusa la richiesta *«ok, puoi bindare 'ste trasparenze o no? :D»*. Il censimento in chiamata
pulita dà ora **11 espressioni `COMPOSE_COLOR`, tutte con l'alfa legata a una variabile, e
ZERO letterali traslucidi** in tutto il file. Cancello: 204 frame, `ok: true`, zero stantie e
zero sbordi, **quattro impronte identiche riga per riga al baseline**
(`1451243761 · 3716707128 · 1553767267 · 3976820568`, somma **678 931,6942**) — previsto prima
di scrivere, perché ogni alfa risolve al valore che aveva già.

> **`COMPOSE_COLOR` accetta un ALIAS anche sul secondo argomento, e questo cambia che cos'è un
> colore traslucido.** La forma documentata qui il 05/09 portava la base come alias e l'alfa
> come numero; con l'alias su tutti e due, un traslucido smette di *contenere* una decisione e
> comincia a **seguirne due** — il colore e la percentuale. ⚠ L'alfa resta una **percentuale
> 0-100**: `0.5` intendendo metà dà mezzo per cento, e non fallisce.

**La famiglia si chiama per VALORE** — `opacity/0 · 5 · 12 · 20 · 30 · 50 · 80 · 90`,
in `.Primitives`, scope `OPACITY` — e non per indice, perché **il kit non ha una scala di
opacità**: decine di valori distinti, quasi tutti di Bootstrap. È il precedente `stroke/*`
(28/08): *dove i valori non hanno un passo, l'indice non porta informazione e un nome di scala
fa sembrare la scala più fitta di quanto sia.* Le otto alfa del file sono esattamente quelle, e
l'unica che ricorre due volte lo fa fra famiglie che non hanno niente in comune.

> ⚠ **E una famiglia per INDICE esisteva già: `opacity/0..3` con valori `0 · 5 · 10 · 50`.** È
> la collisione di vocabolario di `button/default/height-md`, in forma peggiore — i due sistemi
> **coincidono su `opacity/0`** e divergono su tutto il resto, quindi convivevano senza che
> niente protestasse. La cancellazione è stata autorizzata dal censimento sui **quattro
> carrier** (alias fra variabili, stili, `boundVariables` di nodo, alias su property
> d'istanza): **zero consumatori su 135 761 nodi**. Cancellate `opacity/1,2,3` e
> `overlay/column/opacity`, che era diventata ridondante — `overlay/column/fill` punta ora
> dritto a `opacity/12`.
>
> ⚠ E la mia passata di creazione **ha sovrascritto la descrizione di `opacity/0` senza
> accorgersi che esisteva**: il valore coincideva nelle due convenzioni, quindi nessun danno di
> valore e nessun segnale. *Una scrittura «crea se non c'è» che non stampa quali nomi ha
> trovato già occupati non è una creazione: è un `set` mascherato.*

**Il residuo dichiarato del giro precedente si è chiuso creando il primitivo che mancava.**
`component/hero/bubble/fill@light` era `#394146 @30%` letterale «perché quell'esadecimale non
esiste fra i primitivi»: creato **`color/gray/bubble`**, nominato **per ruolo** e non come
gradino — cade fra `gray/20` (`#2f3337`) e `gray/30` (`#46474a`), quindi un indice sarebbe stato
un'ancora falsa. È la regola già applicata a `color/orange/focus`, `color/red/notification` e
`color/gray/legend`.

> ⚠ **Un'espressione può tornare letterale da sola, e la firma è che l'argomento non esista
> più.** `color/transparent/full/0` è stata riscritta due volte: la seconda chiamata è morta su
> `expressionArguments[1] of undefined` — cioè la variabile era di nuovo un RGBA. La prova
> controllata dice che **Figma NON normalizza `COMPOSE_COLOR` con alfa 0**: riscritta con
> l'alias a `opacity/0`, tiene. Il rilevatore non è rileggere nella stessa chiamata (che è
> stantia): è **rileggere in una chiamata pulita**.

> ⚠ **`resolveForConsumer(page)` risolve al modo di DEFAULT**, quindi non serve a leggere il
> «prima» di una variabile per modo: le due modalità di `display/border-translucent` e le due
> del `bubble/fill` restituivano tutte lo stesso numero. I valori per modo si leggono da
> `valuesByMode`, uno per uno.

Dove il legame paga davvero è l'**overlay di misura**: le 24 colonne della griglia sono
traslucide perché `overlay/column/fill` compone `overlay/column/base` con `opacity/12`, e
cambiare la trasparenza di tutte è ora **una riga**, non una passata su 24 nodi con la trappola
di `setBoundVariableForPaint` (che restituisce il paint legato e **perde `opacity`**) in
agguato a ogni giro.

## 12. Le fasce pronte: i preset composti a mano erano 3, non 7

Passo 3 eseguito. Il catalogo chiude a **10 fasce + 2 esempi dichiarati**, e la parte utile del
giro non è la correzione — è che il censimento che aveva aperto il passo **contava un'altra
cosa**. Cancello dopo ogni scrittura: **204 frame, `ok: true`, zero stantie, zero sbordi,
impronte `1451243761 · 3716707128 · 1553767267 · 3976820568`** (somma 678 931,6942), identiche
riga per riga al baseline.

| preset | il §0 diceva | la misura dice |
|---|---|---|
| 02 · 03 · 04 · 09 | composti a mano | **già istanze** di `content-pills` |
| 08-campagna | composto a mano | **vero, ed era l'unico stale** |
| 01-libera · 12-avanzamento | composti a mano | vero, **e fedele al kit**: restano esempi |

> **Un censimento chiavato sul NOME del nodo misura come qualcuno ha battezzato i layer, non
> di che cosa sono fatti.** L'istanza di `content-pills` sulla pagina si chiama `content` —
> perché quello è l'elemento del kit che modella — quindi quattro preset su sette risultavano
> «composizioni libere su `.content`». Il predicato che regge è `mainComponent` (e
> `mainComponent.parent` per il set), e costa la stessa chiamata. La riga sbagliata resta nel
> piano con la sua ⚠: *è la misura che ha aperto il passo, e riscriverla nasconderebbe perché
> il passo esiste.*

**L'unico stale, e come si è chiuso.** `08-campagna` montava un `.content` composto a mano dove
tutte e otto le pagine consumatrici usano **`content-pills colonna=piena`** — 14 blocchi a lg,
**una firma sola**. Sostituito **clonando il blocco vero** da `landing — md` invece di comporre:
1024 × 394 prima e dopo, cioè la scatola esatta del preset.

> **Il catalogo pinna `Responsive = md`, quindi la banda da cui si clona non è una preferenza:
> è ciò che rende lo scambio geometry-preserving per costruzione.** Stavo per prendere il
> blocco da `landing — lg`, dove misura un'altra cosa; il controllo costa una lettura di
> `explicitVariableModes` sul contenitore, e senza di quella la sostituzione sarebbe stata
> «giusta nel modello e sbagliata di 140 px».

⚠ **E `content_campaign` non esiste.** `CLAUDE.md` lo dichiara costruito a `21369:3885` con 56
istanze migrate: **quell'id non risolve**, e nessun componente con quel nome è nel file. Il
lavoro però è vivo — la funzione la fa `content-pills colonna=piena`, e **56 = 14 blocchi × 4
bande** è esattamente il numero che la nota stessa riporta. *Una nota può essere stale sul
COMPONENTE e vera sul risultato: prima di ricostruire ciò che una nota dichiara mancante, cerca
chi sta già facendo quel lavoro.*

**I due esempi sono fedeli, e adesso lo dichiarano.** `brand` compone quel blocco a mano nel
kit; il blocco stepper di `form-01` è un `.content` alto 120, cioè l'altezza esatta del preset.
Le loro didascalie portano ora « · composizione libera su `.content`: nel kit non esiste una
fascia per questo caso», e la testata del catalogo dice dieci contro due invece di lasciarlo
dedurre.

> ⚠ **`12-avanzamento` è però un candidato fascia, e non è stato costruito di proposito.**
> Ricorre **3 volte con firma identica** (`.content#content-stepper › .content-wrap ›
> .container › .row.mt-*-5 › .col-lg-10.col-lg-push-1`), cioè supera il predicato del §3 — e
> costruirlo tocca **tre schermate chiuse**. Il passo 3 chiedeva di decidere, non di eseguire:
> la decisione è scritta, l'esecuzione è un giro suo.

### Il prerequisito che mancava: `content-cards` non aveva descrizione

Scritta, con la misura kit-side — e la misura ha trovato un difetto di modello che nessuna
delle tre misure del ciclo poteva vedere.

**Fatti del kit da non ri-derivare** (`.content` che contengono un `includes-da/object/cards-*`,
tutte le pagine di produzione): **44 fasce**, di cui **23 con titolo in linea**, **12 con titolo
separato** e 9 senza titolo. ⚠ Lo **showcase** (`ui-elements-cards.shtml`) vale **30 fasce da
solo** ed è una popolazione a sé: il primo conteggio diceva 74 / 42, e la partizione non tornava.

> **Con lo showcase fuori, la partizione contro `content-multiwrap` diventa perfetta nei due
> versi: 12 su 12 dei `separate` lo portano, 0 su 23 degli `inline`.** Cioè
> `title-layout=separate` **è** il caso multiwrap — proprio quello che il fratello
> `content-pills` dichiara in descrizione di non modellare. Due famiglie sorelle, una decisione
> di modello opposta, e nessuna delle due lo sa: **39 istanze**, portate in `RESIDUI.md`.

> ⚠ E dentro `content-cards` l'asse porta **due spaziature** (heading container `paddingTop`
> 24 contro 32, radice `paddingBottom` 32 contro 8): su `inline` sono **legate**, su `separate`
> **letterali**. *L'incoerenza fra i due valori dello stesso asse non chiede il kit per essere
> aperta.*

Il titolo è invece una **presenza** — `has-title` BOOLEAN + property `title` — non un valore
dell'asse: modellarlo come terzo valore avrebbe moltiplicato le varianti per una domanda
ortogonale.

> ⚠ **Il predicato di sbordamento va scritto su `absoluteBoundingBox`, non su
> `absoluteRenderBounds`.** Il secondo **include le ombre**, e le card ne hanno 14-18 px: la
> prima corsa dava **63 sbordi** e sono **34**, tutti preesistenti e tutti fuori da «Fasce
> pronte». Un censimento che accusa il doppio della popolazione sta descrivendo il proprio
> predicato — ennesima volta, e stavolta il colpevole è un campo che si chiama quasi come
> quello giusto.
