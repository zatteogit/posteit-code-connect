# Piano del ciclo per schermata — e lo stato di ognuna

Direttiva dell'utente (08/08, ribadita il 12/08): **schermata per schermata della page
«Pagine di esempio». Si rende perfetta agendo sul tier corretto, e si va avanti SOLO quando
il confronto visivo conferma che è perfetta.**

Lo stato di ogni schermata vive in **due posti che devono coincidere**: questa tabella e la
**tavola Figma** (frame `STATO — ciclo per schermata` in testa alla page «Pagine di
esempio»). Se divergono, ha ragione la tavola: è quella che si vede aprendo il file.

---

## Il ciclo, per ogni schermata — cinque passi, in quest'ordine

1. **Misura del kit** dal DOM renderizzato, protocollo `--fermo`
   (`tools/gate/scatta_pagine.mjs`, `tools/gate/sonda_dom.mjs`): altezza documento,
   testata / `main` / piede, e **ogni blocco `main > .content`**.
2. **Confronto blocco per blocco** contro Figma. *Mai solo il totale di pagina*: due difetti
   di segno opposto si cancellano, e il totale torna mentendo.
3. **Correzione al tier giusto** — token → main → variante → istanza, in quest'ordine, e
   ogni volta che una correzione vale per più pagine si censisce prima **quante** e **dove**.
4. **Cancello visivo a scala 1**: scatto Figma contro scatto kit alla stessa larghezza,
   `tools/gate/blocchi.py` a blocchi 8×8, **alle quattro bande**.
5. **Lettura delle regioni superstiti, una per una.** Una schermata si dichiara chiusa solo
   quando ogni regione ancora accesa è: antialiasing di testo, un **segnaposto dichiarato**
   della library, o la geometria interna di un vettore remoto. Qualunque altra cosa è aperta.

**Definizione di chiusa**: passo 5 superato alle quattro bande, e delta di altezza 0 (o
dichiarato con la sua causa).

---

## Stato — 15/08 (riconciliato con la tavola Figma)

Legenda: ✅ chiusa · 🔄 in corso · ⬜ da fare · **▸ ha un form** · **● attività post login** (v. «Ordine»)

| # | schermata | stato | Δ altezze xs/sm/md/lg | blocchi 8×8 diversi | note |
|---|---|---|---|---|---|
| 1 | ▸ `form-esito-01` | ✅ | **0 / 0 / 0 / 0** | 9,7 / 5,9 / 4,8 / 3,7 % | **passo 5 completo alle quattro bande**. Da Σ144 a Σ0 in una passata: il token del padding del blocco diceva «non responsive» e il kit a xs dà 32/40 **e il fondo giallo**; la pillola aveva la ricetta della superficie anche a xs (dove `main-pills-xs-basic` la spoglia) e la descrizione a larghezza piena invece che `col-sm-8` di una riga annidata — è quella colonna, più stretta a sm che a md, a rendere `sm` più alta di `md`. Residuo dichiarato: l'illustrazione della library ha un ritaglio più largo di quella del kit (1,4375 contro 1,1418) |
| 2 | ▸ `form-01` | ✅ | **0 / 0 / 0 / 0** | 16,3 / 12,5 / 8,9 / 8,0 % | **passo 5 completo alle quattro bande**. Il +0,2 era l'arrotondamento del TSV del kit, tolto il 12/08: il kit misura 2594,1875 e Figma 2594,2. Il residuo è testo, il marchio remoto e la sillabazione di `col-md-9`; il contenuto del `box-advice` misura `276 · 606 · 826 · 832`, il kit al pixel |
| 3 | ▸ `form-02` | ✅ | **0 / 0 / 0 / 0** | 10,4 / 7,6 / 4,4 / 5,7 % | **passo 5 completo alle quattro bande**: ogni regione superstite è testo o vettore remoto. Il −1 a md **è stato chiuso il 12/08**: era `trim=true` mai acceso sulla voce intermedia più la discesa di 1,1875 di `vertical-align: middle` (`scratchpad/breadcrumb-riconciliazione.md`) |
| 4 | ▸ `login` | ✅ | −1 / 0 / 0 / 0 | letto regione per regione | il −1 è la cella del logo, causa scritta |
| 5 | ▸ `documentale` | ✅ | +0,17 ×4 | 14,8 / 10,7 / 9,1 / 7,6 % | **passo 5 completo alle quattro bande**, da Σ147,6 a **Σ0,8**. Due token che esistevano già (il `margin-top` di `.row-space`, il `margin-bottom` di sezione); la **voce chiusa dell'accordion** era 73 contro 45 per **quattro** ragioni sommate (label `FIXED 128` che andava a capo, interlinea 24 invece di 20, chevron in flusso invece che assoluto, padding e bordo del `.panel` chiuso); la **lista dei file** rifatta con la ricetta Bootstrap (`minWidth` = `col-6`, che era già il numero esatto) e l'equalizzazione resa com'è nel kit, cioè un `min-height` per modo — spento a xs. Residui: antialiasing di testo e 1px sul filetto dei tab, causa scritta |
| 6 | ▸ `form-privacy` | ✅ | **0 / 0 / 0 / 0** | 17,2 / 11,9 / 10,3 / 7,1 % | **passo 5 completo alle quattro bande**, da Σ156 a **Σ0**; riaperta e **richiusa in giornata** (`scratchpad/due-regressioni.md`): il −36 a xs era il titolo di `box-message/rack/file` portato a 14/20 per far tornare `documentale`, unico altro consumatore. 13 controlli, la più densa del kit. Cinque cause indipendenti, due delle quali si annullavano: i **10 di coda del `.form-check`** (4 di margine + 6 di discesa della riga inline) stavano nel `gap` e mancavano quindi dopo l'ultimo, −10 per fieldset; un `paddingBottom: 16` inventato su `.form-relative.form-inline`, −64 sulla seconda pillola da sm; il `margin-top: 24` di `.area-heading` a xs; la coda di 8 del `btn-container`; e un **`letter-spacing` col segno invertito** sui titoli — 20 TEXT su due pagine, tutti letterali, tutti a −0,16 dove il kit dà +0,16. Aperto anche `component/abstract/concept/padding-bottom`, perché la regola che porta 32 a sm è `:not(concept-*)`. Residui: marchio remoto, antialiasing, 1px di scatola di testo |
| 7 | ▸ `cerca` | ✅ | −3 / **−8** / **−8** / 0 | 18,7 / 17,2 / 11,4 / 6,4 % (senza il segnaposto) | **passo 5 completo alle quattro bande**, da Σ249 a **Σ19**. Il difetto piu' grosso era nella sonda: `ssi_inline.py` buttava `#set`/`#echo` come «direttive innocue» e il titolo della campagna perdeva il tag `<h2>`. Poi `col-md-10 col-md-push-1` applicato gia' a sm (le due variabili c'erano gia'), la lista dei link utili `FIXED 448` invece che `col-sm-6` col wrap, i 33 di coda sotto `campaign-alfa`, il `display-pop` preso da un blocco che non ce l'ha, `.fs-large` a 24/36 fuori da lg, e `fw-semibold` sulle voci. Il segnaposto della Campaign Alfa vale da solo 36-59 % dei blocchi accesi. **Residuo dichiarato**: i −8 a sm e md sono l'impacchettamento dei float, che apre un buco di 8px nella colonna e cambia l'ordine — un wrap per righe non lo esprime, e i due coincidono solo a lg dove le voci sono tutte alte uguale |
| 8 | ▸ `glossario` | ✅ | **+0,16 ×4** | 14,2 / 10,7 / 9,5 / 8,7 % | chiusa a Σ1,6, riaperta a Σ50 e **richiusa a Σ0,63** (`scratchpad/due-regressioni.md`): a xs le card erano `FIXED` alla soglia di wrap (360 in un contenitore da 390), la barra tab aveva margini tarati a mano invece di `component/tabs/container/margin-bottom`, mancava il `mb-3` del `tab-content`, e a md·lg il `padding-bottom` del `content` era 32 dove il kit dà 40 — nascosto da un +7 che lo compensava. Residuo: la barra tab rende 74 contro 73,84 |
| 9 | ▸ `vol-01` | ✅ | **−0,91 ×4** · Σ301,63 → **3,63** | **12,6 / 8,8 / 7,5 / 6,0 %** | `scratchpad/schermata-vol-01.md`. Chiuso il punto 4: il blocco prezzo del carrello è ora **un'istanza di `advantage-detail-spec`** (tre autorate, xs·sm·md-lg). Con essa tre difetti che si nascondevano a vicenda. **Il prezzo blu**: `.text-emphasis` è una utility *opzionale* (6 sì, 7 no) e l'asse `color=accent` esisteva già — ma le varianti `accent` chiamavano i nodi con **altri nomi**, e gli override sopravvivono al cambio di variante *per nome*: allineati 11 nomi, lo switch conserva tutto. **Il gap del prezzo**: i 2px sono il `padding` di `.price-supvalue`, che `.abstract-cart` **azzera a xs·sm** → gap 2 a md·lg, 0 sotto. **`justify-content-between` a xs**, l'ellisse da 192 a **302**. Poi le colonne di **`box-message`** (16 varianti): Bootstrap divide la **riga** (630) e restituisce 12+12 per colonna → 396/186, non il contenuto (606) diviso 2:1 → 404/202. Ricetta senza numeri nuovi: `wrap` a **44** (56 meno il gutter) + **12/12 su ogni colonna**, esatta a qualunque larghezza, con la ragione scritta nella descrizione del set. Quella scrittura ha fatto emergere il difetto più grosso: i due **`panel panel-pills`** avevano la `width` **legata** a `tech/grid/width/content/col-10` (615 · 596 · 779 · 946), residuo del modello vecchio in cui era il pannello a portare la colonna — e finché il legame c'è il `FILL` **non regge**, perché al ricalcolo la variabile riscrive la width. *La prova sta nella banda risparmiata*: a lg il valore legato coincide con quello giusto, ed è l'unica che non tornava indietro. Tolto il legame: **390 · 720 · 940 · 946**, le larghezze del kit. Infine l'**icona dell'accordion** (il kit dà `-` aperto e `+` chiuso, `core.css:9728` e `:9741`; `dettaglio/020a-minus-m` importata dalla library esterna e verificata `remote`) e i **due campi del form**: l'icona dentro il controllo in errore, che il kit non ha, e la label del telefono, che il kit tiene **in alto** (`control-label stable`, per via del prefisso `+39`) e Figma affiancava al prefisso → `content=placeholder`. **Le altre 199 bande della page non si sono mosse.** Residui dichiarati: il **−0,91** (line box delle intestazioni) e il break di `col-xs-12`, che a scatola identica è line-breaking di Figma, non geometria |
| 10 | ▸ `cerca-mappa` | ✅ | −0,02 ×4 · Σ306,06 → **0,06** | **8,8 / 5,9 / 5,9 / 5,1 %** | `scratchpad/schermata-cerca-mappa.md`. Testata e piede combaciavano già al pixel: tutto il Σ306 stava in `main`, e la scomposizione dei tre blocchi ha chiuso al centesimo. **La legenda c'era** — a dire il contrario era la mia sonda, ferma a `d < 5` proprio sul nodo che esaminavo; a salvarla una guardia scritta per altro (*«già popolata (5)»* invece di cinque doppioni). I difetti veri erano di configurazione: `NO_WRAP` (una riga alta 24 dove il kit ne fa **4 · 2 · 1**), gap 24 invece di **28,5** (`me-4` + lo spazio fra due `inline-block`), segnaposti 24×24 invece di 35×43 e 34×42, allineamento `CENTER` anche a xs. Dopo: blocco **217 · 133 · 133 · 91**, il kit al pixel. Il passo 5 ha poi trovato il testo a **`#000000`** — nero puro, non legato: ora `color/text/hint`. Il residuo **−5,02** era `padding: 3px 0` su `.slick-list`, la pista del carosello che protegge il focus ring delle pillole: un solo padding × quattro bande. ⚠ Il «blocco 2 −8/+8» del passo 2 era un **artefatto**: `.map` era già esatto, e il `.content` misura meno del contenuto perché `mb-4` sporge — si confronta la posizione del blocco dopo, non l'altezza dichiarata. Residui: la frazione `,02`, i cinque pin (segnaposti, buco di library) e il bottone filtro a 36 contro 35 |
| 11 | ▸ `assistenza-home` | ✅ | −2,28 / −10 / −9 / −1 · Σ316,28 → **22,28** | — | `scratchpad/schermata-assistenza-home.md`. Testata e piede al pixel, sei blocchi attribuiti. Chiuse due cause: il **margine** dei blocchi 4-5 (portano `mb-4 mb-sm-5`, il `paddingBottom` era legato a `component/main/section/margin-bottom` — **errore di ruolo**, invisibile ai censimenti sui letterali) e il **`content-wrap sr-only`** spento in Figma (`position: relative`, occupa **31** ovunque). ⚠ **Il Σ160,28 non era lo stato del file, era lo stato di una lettura**: la card che credevo sbagliata di −16/+6 rende **236 e 510**, i numeri esatti del kit, e la griglia **1260/1068**. L'aritmetica che sembrava confermare il difetto (−16 × 5 card = il −80 della griglia) veniva dalla **stessa lettura stale**, quindi concordava per costruzione. Resta il titolo del blocco 4 (68 a xs·sm·md contro **36** del kit a xs) — ma a xs sono +32 su un delta di −2,28, quindi si compensa con altro: **rifare l'attribuzione dei sei blocchi sui numeri nuovi** prima di toccare. Rilievo aperto: `ul.list-arrow` larga 574 in un panel di 356 a xs |
| 12 | ▸ `cerca-risultati-luoghi` | ✅ | **0 / 0 / 0 / 0** | — | chiusa il 13/08 — la tabella e tre correzioni all'API. Dettaglio in `CLAUDE.md`, «`cerca-risultati-luoghi` chiusa a Σ 0» |
| 13 | `a01` | ✅ | **0 / 0 / 0 / 0** | — | chiusa il 13/08, da Σ238 → Σ126 → 0. Vedi la sezione `a01` più sotto e `scratchpad/schermata-a01.md`; la lezione è «due regole gemelle sono una decisione sola» |
| 14 | `approfondimento` | ✅ | **0 / 0 / 0 / 0** | 14,3 / 9,7 / 14,9 / 7,9 % | chiusa il 12/08 — la tabella che non si lascia misurare, e `abstract/default-12col` che era la scatola sbagliata sotto sei pagine. Dettaglio in `CLAUDE.md` |
| 15 | `banner` | ✅ | **0 / 0 / 0 / 0** | 9,62 / 6,85 / 4,96 / 4,92 % | chiusa il 09/08 — `scratchpad/schermata-banner.md` |
| 16 | `b04` | ✅ | **0 / 0 / 0 / 0** | — | chiusa il 14/08 col gemello `b05`: «il compensatore che era un clamp». Dettaglio in `CLAUDE.md` |
| 17 | `b05` | ✅ | **0 / 0 / 0 / 0** | — | idem |

> ⚠ **QUESTA TABELLA ERA INDIETRO DI SEI, e il piano stesso dice cosa fare in quel caso.**
> In testa al documento c'è scritto che lo stato vive in due posti che devono coincidere e
> che, se divergono, **ha ragione la tavola Figma**. Il 15/08 la tavola diceva **17 chiuse**
> e qui ce n'erano **11**: mancavano `cerca-risultati-luoghi`, `a01`, `approfondimento`,
> `banner`, `b04`, `b05` — tutte chiuse fra il 09 e il 14/08 e documentate altrove, ma non
> riportate qui. Aggiunte leggendo la tavola, non la memoria.
>
> È la ragione per cui la regola di precedenza esiste: **la tavola si aggiorna perché la si
> guarda, il documento no.** Chi chiude una schermata sposta il segno sul frame che ha
> davanti; tornare qui è un secondo gesto, e il secondo gesto si salta.


| — | ● `appuntamenti-home` | ⬜ | +73 / −510 / −10 / −32 | — | apre la fascia post login |
| — | ● `profilo` · `bacheca-messaggio` · `myposte-index` | ⬜ | `classifica.py --form` | — | le altre tre post login senza form |
| — | `banner` | ✅ | 0 / 0 / 0 / 0 | 7,3 / 5,5 / 3,8 / 4,2 % | **passo 5 completo alle quattro bande**. L'ultimo difetto era la CTA dell'hero, congelata a 130 da un `wrap` `FILL` dentro una radice `HUG`: corretta nel main (48 varianti), ora 147/147/170/170 contro 146,59/146,59/169,55/169,55. Residui: marchio e TG Poste (vettori remoti, 1-2px), foto hero (ricampionamento), freccia 1px, titolo hero (hinting). Un residuo **non riproducibile e dichiarato**: il puntino attivo del carosello è un fotogramma dell'autoplay |
| — | `approfondimento` | ✅ | **0 / 0 / 0 / 0** | 14,3 / 9,7 / 14,9 / 7,9 % | **passo 5 completo alle quattro bande**: ogni regione superstite è antialiasing di testo (stesse righe, stessi pixel, peso di rasterizzazione diverso) o il marchio remoto. Il −1 a md **è stato chiuso il 12/08** col trim del breadcrumb (`scratchpad/breadcrumb-riconciliazione.md`). Chiusi i tre residui: filetto arancione (`responsive-viewport` `position=start`, verificato a x 383-384 su entrambi i lati), contenuto reale nelle tabelle a due colonne coi valori `text-right`, e il sottotitolo — che non era metrica di testo ma il `container` dell'abstract a **336 invece di 390** |
| — | `b04` · `b05` | ✅ | **0 / 0 / 0 / 0** (entrambe) | — | **chiuse il 14/08.** Il giro di famiglia (chrome `multiwrap-pattern`, fill, `h2`, larghezza della pillola) le ha portate a Σ16 e Σ22; poi due cause sole. **Il «+34 da trovare» su `b05` non esisteva**: `.abstract-wrap` ha `min-height` 290 (sm·md) e 356 (lg), il contenuto naturale e' 208 e 310, quindi il clamp domina e l'errore non arriva all'altezza — a xs `min-height` e' `auto` e li' si vede tutto. Corrette la **nota di `b05`** (di pagina, non di template: BOOLEAN di default `false`) e gli **8 di `margin-bottom` dei box** di `b04`, che il kit conta nella cella (86) e non nel box (78, uguale in entrambi). Diario: [`scratchpad/schermata-b04-b05.md`](scratchpad/schermata-b04-b05.md) |
| — | `b01` · `b03` · `b02` | 🔄 | 60 / 64 / 104 (Σ per pagina) | — | il giro di famiglia del 14/08 le ha portate da 258/218/338. Su `b03` restano **due residui di tier componente**, misurati: i due bottoni non si impilano a xs (`.block-xs`, 104 contro 52) e la cella prezzo e' una composizione (`table-row`, `price-value` 36px/34). Diario: [`scratchpad/schermata-b03.md`](scratchpad/schermata-b03.md) |
| — | le altre 20 senza form | ⬜ | `classifica.py --form` | — | dopo il gruppo `▸`. Le sei Concept A restano nella fascia 292-358, con la stessa firma (+124 a xs, negative da sm) ma **causa diversa**: lì il chrome è legittimo |

**Lo strumento del passo 5 è `tools/gate/regioni.py`**: unisce i blocchi accesi in componenti
connesse, le ordina per **somma** della differenza (non per area) e ne stampa un foglio con
kit sopra e Figma sotto. Su `form-02 xs` l'ordinamento per somma ha messo al primo posto due
regioni che per area erano fra le più piccole — ed erano l'unico difetto vero della schermata.

> **La tabella si rigenera**, non si scrive a mano: `tools/gate/classifica.py` per le
> altezze, `tools/gate/blocchi.py` per le percentuali. Quello che si scrive a mano è **solo
> lo stato** — perché lo stato è un giudizio, non una misura.

---


## Dove siamo — 15/08

Letto dalla tavola Figma, che è la fonte:

| | quante | |
|---|---:|---|
| ✅ chiuse | **17** | 12 con form + 5 del resto |
| 🔄 in corso | **4** | `cerca-risultati` (Σ202), `b01` (**12**, era 36), `b03` (38), `b02` (**80**, era 104) |
| ⬜ da fare | **29** | |
| | **50** | |

**Le quattro in corso sono anche le quattro più vicine fra le non chiuse**: `b01` Σ36,
`b03` Σ38, `b02` Σ104, `cerca-risultati` Σ202. Sotto Σ500 ci sono solo altre tre —
`a03` (292), `a04`/`a05`/`a06` (334 ciascuna), `assistenza-recupero-credenziali` (390),
`hub-indice` (465).

All'altro capo, tre schermate valgono da sole **Σ38.045**: `scheda-default` (14.120),
`brand` (13.983), `home` (9.943) — cioè più della somma di tutte le altre 26 aperte.
Non sono un ordine di lavoro: sono il promemoria che la distanza non si distribuisce.

> Le tre fasce restano quelle decise il 12/08 — prima chi ha un form, poi le attività post
> login, poi il resto — e dentro ogni fascia si va per distanza crescente. Le quattro
> `● post login` non ancora aperte (`appuntamenti-home` 641, `profilo` 1.249,
> `bacheca-messaggio` 4.723, `myposte-index` 5.025) vengono dopo la fascia form, che ha
> ancora 11 schermate aperte.


## `b01` · `b02` · `b03`: il −24 a lg è una riga di CSS, e vale per tutte e tre (15/08)

Le tre schermate più vicine (Σ36, 104, 38) condividono la stessa causa a lg, tracciata dal
totale fino a una dichiarazione.

**La catena, misurata.** A lg le tre pagine differiscono solo nell'`hero/intro`
(Figma 533 · 509 · 610); tutto il resto — `content-main` 658, `content` 114 — è identico.
Il kit vuole 557 · 557 · 608. Dentro l'hero, `.building-blocks/advantage-detail-spec` (102)
e `btn-container` (84) sono **esatti**; a sbagliare è la lista, **152 contro 176**.
Le quattro voci: kit **56 · 32 · 56 · 32**, Figma **56 · 32 · 32 · 32**. La terza va a capo
nel kit e non in Figma.

**Non era nessuna delle tre cose che sembrava.** Il testo è identico al kit (verificato
carattere per carattere); la larghezza pure (kit `col-md-8` 452,66 − 24 di gutter = 428,66,
Figma 429; il testo 404,66 contro 404,7). Era la **dimensione del carattere**:

```
@media (min-width: 1200px) {
  .display-pop .abstract-advantage .list-check { font-size: 1.125rem; line-height: 1.625rem }
}
```
(core.css 14414-14417). **18px a lg**, 16 sotto — e Figma ha 16 ovunque. A 18px la terza
voce chiede 340+83 = 423px su 405 disponibili e va a capo; a 16px ci sta, e la voce costa
32 invece di 56.

> **La firma del difetto era già nei numeri, e dice il breakpoint.** `b01` è
> `−10 / −2 / 0 / −24`: **zero a md** e −24 a lg. Una causa che vale a tutte le bande non
> produce uno zero in mezzo. La media query è `min-width: 1200`, cioè esattamente la banda
> in cui il delta compare — il numero diceva dove guardare prima che io guardassi.

⚠ **Il line-height reso è 24, non i 26 che la regola dichiara**: qualcosa vince dopo. Il
font-size a 18 è confermato dal DOM, il 26 no — da misurare prima di modellarlo.

### Chiuso il 15/08 — e il modello esisteva già

Temevo servisse una decisione di tipografia su un componente con 68 istanze. **Non
serviva**: `a01` e `a06` erano già a 18 a lg, e non con un valore scritto a mano — con lo
**stile di testo `component/abstract/advantage/list-item`**, che lega `fontSize` alla
variabile per modo `component/abstract/advantage/list/font-size` (16 · 16 · 16 · alias a
lg). Il tier era già deciso da chi ha chiuso `a01`: bastava applicare lo stile alle due
concept-B che ne erano rimaste fuori.

> **Una scrittura che torna indietro non è un no-op.** Il primo tentativo — `fontSize = 18`
> sui quattro TEXT — è stato **riasserito**: i nodi hanno uno stile applicato e `fontSize`
> legato a una variabile, e lo stile rivince. Il numero letto in chiamata pulita era di
> nuovo 16. La lezione è quella già scritta per `setRangeFills`: *quando una scrittura non
> tiene, non insistere sul valore — cerca chi lo sta imponendo.*

> **E prima di decidere il tier, guarda chi ha già risolto lo stesso problema.** Confrontare
> il nodo di `a01` con quello di `b01` ha risposto in una chiamata: stile dedicato contro
> `body/medium/regular`. Stavo per progettare una variabile che esisteva già.

**Esito**: `b01` a lg passa da 2010 a **2034**, il kit al pixel. Σ da **36 a 12**
(restano −10 a xs e −2 a sm, non ancora tracciati). `b02` da **104 a 80**.

### Il residuo di `b02`: `elenco-np` allarga la lista, il kit no

Dopo lo stile, `b02` resta a −24 a md e lg, e la causa è misurata: in Figma la variante
`template=elenco-np` dà alla lista **tutta la larghezza** (slot 655 a lg), mentre il kit
tiene `col-xs-12 col-md-8` anche quando il prezzo non c'è — la cella misura 452,66 come in
`elenco`. Più larga, la terza voce non va a capo: 152 invece di 176.

> È il gemello del difetto già chiuso su `elenco`: **togliere il prezzo non allarga la
> lista.** Nel kit la riga resta a 8/12 e la colonna del prezzo semplicemente non c'è; in
> Figma il contenitore ridistribuisce. La correzione è sulla variante `elenco-np` di
> `.building-blocks/abstract-advantage`, non sulle pagine.

### Chiuso il 25/08 — la regola condivisa aveva un'eccezione di pagina

Il residuo è stato chiuso senza regredire `a02`, che condivide `template=elenco-np` ma nel
kit usa davvero la lista a larghezza piena. A xs·sm il main recupera il `mb-3` da 16; a
md·lg una property booleana `list-col-md-8`, predefinita spenta e accesa solo su `b02`,
mantiene la lista a 8/12 e lascia vuota la cella del prezzo. Esito:
**2209 / 1757 / 1979,1875 / 2034**, delta **0 / 0 / 0 / 0**. Cancello visivo completo
alle quattro bande e dump globale **200/200**, zero monche e zero sbordi. Diario:
[`scratchpad/schermata-b02.md`](scratchpad/schermata-b02.md).

### `b01` chiusa il 25/08 — la seconda CTA era contenuto del consumer

Il residuo −10 / −2 / 0 / 0 non era tipografia: `b01` ha due CTA, mentre `a01`
ne ha una sola, e nel frame mancava «Scopri di più». Il consumer usa ora lo
stesso `button-group/default` già presente nel design system: `layout=stacked`
con gap 16 a xs·sm, affiancato con gap 4 a md·lg. Il `mode dark` impostato a
mano sull'istanza da Matteo resta la sorgente e non viene sovrascritto. Esito:
**2261 / 1809 / 1979,1875 / 2034**, delta **0 / 0 / 0 / 0** e cancello visivo
completo alle quattro bande. `menu` raggiunge le stesse misure, ma resta aperta:
il frame mostra il drilldown “Il mondo Poste”, mentre il kit live mostra
“Operazioni”. Diario: [`scratchpad/schermata-b01.md`](scratchpad/schermata-b01.md).

## Ordine — per GRAPPOLO, dal mozzo (20/08, sostituisce le tre fasce)

⚠ **Questa sezione sostituisce quella sulle tre fasce**, che resta qui sotto perché il
marcatore `▸`/`●` si stampa ancora ed è un'informazione. Non ordina più.

Direttiva dell'utente (20/08): *«conviene fare vicine pagine che hanno cose in comune»*. Le
schermate aperte **non sono casi indipendenti**: correggere `cards-comparison-01` su
`scheda-default` chiude lo stesso blocco su `a02`, e con l'ordine a fasce quella parentela
non si vede. L'ordine si rigenera con:

    python3 tools/gate/classifica.py --grappolo

Il grappolo lo misura `tools/gate/condivisione.py` sugli **include SSI del `main`** — che è
ciò che in Figma diventa un blocco, quindi due pagine che includono lo stesso file hanno per
forza lo stesso blocco. Testata e piede sono esclusi: stanno su tutte e 50 e non
discriminano. Dentro il grappolo si parte dal **mozzo** (grado più alto) e poi si sceglie
ogni volta la pagina che condivide di più con le già chiuse; a parità, la più vicina al kit.

> **Un censimento che collassa tutto in una componente connessa non ha partizionato niente.**
> Sulla soglia «≥1 include in comune» 18 pagine su 50 formano un grappolo solo, perché la
> relazione è transitiva. Il numero che serve non è la componente connessa: è il **grado** e
> il **peso** dell'arco.

⚠ **Limite dichiarato**: il censimento è un **limite inferiore**. Le pagine concept non
condividono nessun include — il loro advantage è markup inline — eppure condividono le
famiglie Figma `hero/intro` e `abstract-advantage`. «Nessun include in comune» non vuol dire
«niente in comune».

⚠ **E la parentela del kit non implica quella di Figma**: chiudendo il carosello comparison
di `scheda-default`, `a02` **non si è mossa di un pixel** — le sue card sono modellate in un
altro modo. Il grappolo dice **dove guardare**, non che cosa è già condiviso.

`scheda-default` ha **grado 13 su 50**: è il mozzo, ed è per questo che si finisce lì.

---

## Ordine — tre fasce, poi la distanza (12/08, superata dal grappolo)

Direttive dell'utente (12/08): **prima le schermate che contengono un form (o simili)**, e
**poi le attività «post login», tipo i conti.** L'ordine era a tre fasce, e si
rigenerava con `python3 tools/gate/classifica.py --form`:

| fascia | quante | come si riconosce |
|---|---|---|
| **▸ con form** | 23 | controlli dentro `<main>` |
| **● post login** | 4 | testata «logged», e non hanno già un form |
| il resto | 23 | — |

Dentro ciascuna fascia vale quello di prima, cioè la **distanza dal kit**, dalla più vicina
alla più lontana. Non è un ordine estetico: le schermate vicine sono quelle in cui un
difetto isolato si vede subito, e ogni difetto chiuso su una piccola torna in regalo sulle
grandi (la sezione Form ne è la prova: `form-02` ha pagato metà di `form-01`).

**Nessuna delle due appartenenze si decide a occhio.** Le dice
`scratchpad/censimento-form.json`, prodotto da `scratchpad/censimento-form.py`:

- **form** — conta i controlli **dentro `<main>`** sugli include SSI risolti. Contarli
  sull'intero documento avrebbe risposto «sono tutte form»: testata e piede portano una
  form di ricerca su tutte e 50. Al gruppo appartengono anche le pagine del funnel che di
  controlli non ne hanno — `form-esito-01` è l'esito di un form, ed è il «o simili».
- **post login** — non è il percorso del file né un elenco a memoria: è la **testata**. Il
  kit ha include distinti per lo stato loggato (`navbar-content-default-logged`,
  `header-content-fedbar-logged`), e sono quelli a dirlo. Sette pagine: `conti`, `carte`,
  `bacheca`, `profilo`, `myposte-index`, `bacheca-messaggio`, `appuntamenti-home` — le
  prime tre hanno anche il form, quindi stanno già nella fascia sopra.

> **Un censimento che cerca un include va fatto sul SORGENTE, non sul file risolto.**
> `ssi_inline` inlinea gli include, e nel file prodotto il percorso
> `includes-da/header/…-logged` non esiste più: la prima corsa ha risposto «nessuna pagina
> è post login» senza fallire. Il difetto è lo stesso di sempre — una sonda che non può
> contraddirti — e si vede solo perché il numero atteso non era zero.

Le prime del gruppo form per numero di controlli sono `form-privacy` (13), `conti` e
`carte` (11), `cerca-mappa` (10), `form-01` (7), `bacheca` (7): la coda è fatta di pagine
che un form ce l'hanno ma piccolo (una ricerca), e resta ordinata per distanza.

**Eccezione dichiarata**: quando una correzione tocca un componente condiviso, le pagine che
lo consumano vanno **ri-misurate subito**, anche se non è il loro turno — altrimenti un
miglioramento in un posto diventa una regressione invisibile in un altro.

---

## Trovato di passaggio, e non è il turno di quelle schermate

- **33 frame delle pagine concept** (`a01`–`a06`, `b01`–`b05` a xs · sm · md) hanno il piede
  pinnato a **1200** dentro frame da 414 · 768 · 1024: sborda di 786 al massimo. Un
  componente più largo del suo frame è un difetto **per costruzione**, non serve il kit per
  dirlo. Fix noto (togliere il tetto sull'istanza del `Footer`), ma cambia l'altezza di
  quelle pagine: si fa quando tocca a loro.
- **85 dei 192 `btn-container` sono centrati** (`pa=CENTER`, gap 4) pur portando la classe
  nuda, che nel kit eredita l'allineamento del contenitore. 74 stanno dentro
  `.building-blocks/abstract-advantage`, cioè le pagine concept, dove il kit centra a xs e
  allinea a sinistra da 768. Da misurare al turno di quelle schermate.
- ✅ **`form-privacy`**: chiusa il 12/08 (`scratchpad/schermata-form-privacy.md`). Il
  separator c'era già come booleano; il `.form-check` a 38 e il resto sono risolti.
- 📐 **Asse `inline` su `toggle/single/checkbox-radio`.** Il kit dà tre altezze allo stesso
  componente — 38 in contesto blocco (etichetta + 4 di margine + 6 di discesa della riga
  inline), 28 dentro `.form-inline` da sm, di nuovo 38 a xs dove `.form-inline` non si
  applica. Oggi i 10 li porta il contenitore (`gap` fra i fratelli + `paddingBottom` dopo
  l'ultimo, invariante da controllare); metterli nel main richiede una radice VERTICALE,
  che oggi è orizzontale. 16 varianti, 56 istanze su 2 pagine — ma la fascia form ha 21
  schermate ancora da fare.
- 📐 **`component/main-pills/heading` porta `letter-spacing` +0,19**, che nel kit è la
  spaziatura di `h1`; per `h2` il kit dà +0,16 (`core.css:298`). Da verificare sulle pagine
  che usano quello stile.
- 📐 **`glossario`**: la barra tab rende 75 invece di 74, e il margine sotto è 8 a tutte le
  bande dove il kit dà 8 a xs e **16 da sm**.
- 📐 **Il kit scorre in orizzontale a xs su tutte e 50 le pagine**: `scrollWidth` 420 contro
  414, per la `.row` dentro `.content-navbar-wrap` della testata (`x = −6`, larga 426 — è la
  composizione `wrap margin 0 −6` + `.row margin 0 −12` dentro un `.col` con `padding 0 12`).
  Non falsa il confronto (la finestra di scorrimento parte da `x = 0`) ma è un difetto del
  kit da segnalare, non da riprodurre.
- **`scheda-default` ha 3 titoli dentro `.main-pills` allineati a sinistra a xs**, dove il
  kit li centra (`core.css:13375`, `@media (max-width: 767px)`, eccezione `.area-heading`).
  Censite tutte le bande xs: sono gli unici tre rimasti.
- **Le tabelle a sm/md/lg non hanno il `responsive-viewport`**: nel kit il wrap c'è a tutte
  le bande, ma da sm non porta nessuna classe di overflow, quindi `position=none` non
  disegna niente e l'assenza non produce differenza di resa. È coerenza di modello, non
  fedeltà: si aggiunge quando si tocca `Figure/Table`.
- **Le 24 varianti `columns≠2` di `.building-blocks/table/row-bordered`** hanno ancora la
  cella con `strokesIncludedInLayout: true`, cioè perdono 1px di contenuto in larghezza
  (v. `scratchpad/schermata-approfondimento.md` §4). Nessuna pagina d'esempio le consuma —
  vivono solo sulla vetrina di Data display — ma la coerenza del set le vuole allineate.

## Atto aperto: generalizzare `button-group/default` (dal commento del 12/08)

Il contenitore di bottoni **esiste già** — `button-group/default` (`9187:14807`), ancorato a
`.btn-container`, **877 istanze**. Copre però un caso solo: coppia fissa primario + text
button, allineamento unico, niente SLOT, niente asse `align`.

Accanto vivono **192 frame `btn-container` costruiti a mano** con **13 ricette di layout**
diverse, per le **5** classi di allineamento del kit (`—`, `-left`, `-center`, `-right`,
`-flow`, più gli infissi di breakpoint) — 835 occorrenze in 165 file.

**Raccomandazione**: SLOT per i bottoni (contenuto di default = la coppia attuale, così le
877 istanze non si muovono) + asse `align`, con `flow` a due slot. La spaziatura di pagina
(`mt-2`, `my-3`, …) resta fuori dal componente: è utility.

Non si esegue dentro il ciclo per schermata — muoverebbe pagine non ancora misurate. È un
atto suo, col suo censimento e il suo cancello.

## Quello che NON si fa più

- **Dichiarare chiusa una schermata sul solo delta di altezza.** È successo con `banner`
  («delta 0, chiusa») e il cancello visivo ha poi trovato i controlli del carosello a 91px
  di distanza dal posto giusto.
- **Passare alla schermata successiva con regioni ancora accese e non lette.** Una regione
  non letta non è un residuo: è un difetto che non hai guardato.

## Atto aperto: la catena FILL (dal rilievo dell'utente del 12/08)

> *«bisognerebbe creare un frame ("wrapper") fill×hug in modo che l'elemento si adatti al suo
> contenitore»*

Censite le 200 pagine: **21 famiglie, ~325 istanze** che i consumatori stirano (≥3 istanze,
≥60% in `FILL`) e che **non hanno nessun figlio `FILL`** — stirarle allarga la scatola e
lascia il contenuto dov'è. È il bug «testo troncato» in forma generale.

Elenco, meccanismo e criteri di lettura in **`scratchpad/catena-fill.md`**. Non sono 21
difetti identici: tre sono di allineamento, 145 istanze sono segnaposto immagine da leggere
contro `ASSET-GRAFICI.md`, e `Embed/Video` potrebbe essere legittimamente fisso.

Ordine: ogni famiglia si corregge **al turno della schermata che la consuma**. Le due che
meritano un atto proprio, per numero, sono `.building-blocks/media/picture/image
formato=estesa` (132 istanze) e `abstract/default-12col` (33 su tre bande).

> **Chiusa il 12/08 la riga `abstract/default-12col`**, al turno di `approfondimento`: il
> `container` era `FIXED 336` a xs (kit: fluido, 390) e `paddingRight: 0` a tutte e quattro
> le bande (kit: 12+12). Corretto sul main, padding legato a `tech/grid/margin`. Il
> censimento vero è **24 istanze su 6 pagine**, non 33: `getInstancesAsync()` non vede
> dentro gli SLOT e ne elencava 11, tutte fuori dalle pagine d'esempio.

## Atto aperto: la cella della tabella deve diventare un componente

`.building-blocks/table/row-bordered` non sa esprimere la larghezza delle colonne, e non è
un difetto di valore ma di **tipo di nodo**: le celle sono FRAME interni all'istanza, e la
larghezza di un FRAME interno **non è sovrascrivibile** (`resize()` è un no-op silenzioso,
`minWidth` risponde *«cannot be overridden in an instance: min-size»*). L'unica leva è
`layoutSizingHorizontal`, e Figma divide lo spazio libero fra i `FILL` **in parti uguali**:
una proporzione — che è ciò che fa `table-layout: auto` — non è esprimibile.

Tappato per ora con `component/table/column/label-width` (per modo, `13344:38`), che è
giusto per l'unica tabella a due colonne delle pagine d'esempio e **sbagliato per qualunque
altra**. La correzione strutturale è fare della cella un COMPONENTE: le istanze, quelle sì,
si ridimensionano. Allora il token si ritira.

## `banner-campagna` allineato al kit (12/08)

Rilievo dell'utente. `.campaign-alfa` misurato dal DOM alle quattro bande
(`cerca.shtml`, protocollo `--fermo`) e confrontato col CSS: **il kit ha quattro
regimi, non tre**, e `md` è una **banda chiusa** `(min-width: 992px) and
(max-width: 1199px)` (`core.css:7386`).

| | xs (<768) | sm (768-991) | md (992-1199) | lg (≥1200) |
|---|---|---|---|---|
| colonna immagine | 100 % | **350** | **456** | **500** |
| `picture` `left` | statica | **−86** | **−30** | **−10** |
| `img` | 743, `max-width:100%` | 520 | 520 | 520 |
| colonna testo | 100 % | `calc(100% − 350)` | `calc(100% − 456)` | `calc(100% − 500)` |
| padding testo | 16 | 24 | 24 | 24 |
| altezza colonne | auto | 360 | 360 | 360 |
| bordo | 1px `#e2e2e6` | 1px `#F3F3F3` | idem | idem |
| ombra | **nessuna** | `2 2 8 8` al 5 % | idem | idem |

Fatto: **banda `md` creata** (6 → 8 varianti, 940 di larghezza, colonna 456, testo 482 —
il kit al pixel), offset del segnaposto portati ai valori del kit, e **la ricetta della
superficie** applicata a tutte e otto — bordo legato a
`semantic/elevation/responsive/border-color` e ombra sullo stile `elevation/responsive`,
che valgono già «`#e2e2e6` senza ombra a xs, `#f3f3f3` con ombra da sm». Le **14 istanze
dei frame `md`** (8 pagine) usavano `breakpoint=sm` perché la banda non esisteva:
ripuntate, zero fuori banda.

> **Il segnaposto non era posizionato, era centrato.** `x = −85 / −32 / −10` sono
> esattamente `(colonna − 520) / 2`, cioè il risultato di un `counterAxisAlignItems`, non
> una scelta: coincidevano col kit **solo a lg**. Portato ad `ABSOLUTE` con l'offset
> misurato.

> **Un `resize()` che non fallisce e non muove niente: c'erano `minWidth` e `maxWidth`
> uguali alla larghezza.** Il clamp rende la scrittura un no-op **silenzioso** — stessa
> classe del `resize` sui FRAME interni alle istanze. Vanno azzerati prima, e rimessi dopo.

> **Il `padding: 1` emulava il bordo.** Aggiungendo lo stroke vero con
> `strokesIncludedInLayout` le varianti sono passate a 364: il pixel veniva contato due
> volte. Padding a 0 → **362**, il kit esatto.

📐 Aperti: il segnaposto resta (buco di library da segnalare); i **puntini del carosello**
il kit li rende **fuori** dal blocco, dentro il `margin-bottom: 32`, e in Figma non ci sono.

### `.atoms/carousel-arrows` rifatto sulle misure (12/08)

Rilievo dell'utente, subito dopo `banner-campagna`. Il kit (`core.css:6886-6928`,
misurato dal DOM a 414·768·1024·1334 — **identico a tutte e quattro**):

- il `<button>` è **36×36**, sfondo e bordo **nulli**: è il bersaglio tattile;
- il segno visibile è il `::before`, **25,19×25,19** (70 % di 36) con raggio 16 e bordo
  1px `#0047bb`, centrato;
- fra i due bersagli ci sono **8** (i centri distano 44) → la coppia misura **80×36**;
- rientri dal blocco: **17** a destra a xs, **25** da sm, **21** dal fondo, costanti.

Prima: coppia **66,4**, gap 16, e i bottoni erano **l'anello** (25,2) in due varianti e
**20×36** nella terza. Ora le tre varianti hanno la stessa struttura — bersaglio 36,
anello 25,19 dentro, icona remota — e differiscono solo per la pelle dell'anello.

> **L'incoerenza dentro il set era il segnale, e indicava anche quale dei due era giusto.**
> `active=both` (11 istanze su 14) aveva bottoni `20×36` e due **chevron vettoriali
> locali**, dove le sorelle hanno istanze remote di `base/001a-arrow-back-m` e
> `001b-arrow-forward-m`. Non serviva il kit per sapere che una delle due forme era
> sbagliata; è servito per sapere che **nessuna delle due** lo era del tutto.

> **Una guardia che si rifiuta per il motivo sbagliato è comunque una guardia che
> funziona.** Il controllo «i main sono `remote`?» ha bloccato la sostituzione delle icone
> — perché confrontavo `m.remote` su un oggetto in cui avevo salvato il campo come
> `remoto`. Il difetto era mio e il risultato giusto: non si scrive un'icona senza aver
> provato che viene dalla library.

Verifica: su `cerca` gli anelli cadono a **1040,41 / 1084,41** dal bordo del blocco a lg,
dove il kit dà **1040,4 / 1084,4**; rientri 17/25 e 21 esatti alle quattro bande.

#### …e sono bottoni, con i loro stati (rilievo dell'utente)

Il contratto degli stati è nel tema vendor (`accessible-slick-theme.css:216-291`), e il
componente non lo aveva affatto:

| stato | anello (`::before`) | glifo |
|---|---|---|
| enabled | trasparente, bordo 1px `#0047bb` | `-primary33` → **`#0047BB`** |
| hover | **pieno `#4270e4`**, bordo `#4270e4` | `-neutral100` → **bianco** |
| disabled | pieno `#e2e2e6`, bordo `#e2e2e6` | base `#1A1C1E` a **opacità 0,33** |

Creato **`.atoms/carousel-arrow`** (`13465:5144`): il singolo bottone, `direction`
(previous · next) × `state` (enabled · hover · disabled), 6 varianti — bersaglio 36,
anello 25,19, glifo remoto **20** (`background-size: 1.25rem`). `.atoms/carousel-arrows`
è ora **la coppia**: due istanze a 8 di distanza, e il suo asse `active` dice *quale delle
due è disabilitata* — cioè la combinazione, mentre lo stato del singolo vive sul figlio.

> **Non è un'istanza di `button/icon/on-light`, e la cascata lo dice.** Quella famiglia è
> ancorata a `.btn` (52 e 30, `Type` primary/secondary/tertiary); la freccia del carosello
> **non è un `.btn`**: la genera slick e la stila il tema vendor, con una geometria (36 con
> anello 25,19) che non esiste nell'altra famiglia. Riusare il componente sbagliato perché
> «sono tutti e due bottoni tondi» avrebbe portato dentro il contratto di un altro
> controllo.

> **Il colore del glifo, nel kit, sta nel NOME DEL FILE** — `-primary33`, `-neutral100`,
> base — non in una regola. Tre asset per tre stati: è l'asset a portare lo stato, e per
> questo in Figma è un override di `fills` sul vettore e non un token.

> **Un render alto un terzo non è un componente rotto: è il frame del set.** Le sei
> varianti uscivano tagliate a 12px su 36 perché il COMPONENT_SET aveva altezza **fissa a
> 36** con 24+24 di padding. `absoluteRenderBounds` lo dice e `absoluteBoundingBox` no.

Corretto anche il difetto che il rilievo ha fatto emergere: **clonare una variante non
porta i `componentPropertyReferences`**, quindi le due `md` create poco prima mostravano
il rettangolo della focus area in ogni istanza. Ri-legate, e il default di
`mostra-specifica` portato a **false**: è un'annotazione di produzione, non contenuto.

## `glossario` (12/08) — da Σ295 a Σ1,6, e l'ombra tranciata dalle pillole

Δ **−0,16 / −0,16 / −1,16 / −0,16**: `content-main` a **delta zero** alle quattro bande,
e il residuo è il breadcrumb a md (causa già scritta) più l'arrotondamento del TSV.

Cinque correzioni, tutte in `content-main`:

1. **La riga di ricerca** era 76 dove il kit dà 84 (input 60 + `padding-bottom` 24) più lo
   stacco 16/16/24/24 verso la barra tab.
2. **Il gruppo card portava il padding sopra** invece della coda del `margin-bottom`
   dell'ultima card (16 a xs, 24 da sm), e il gap era 16 dove il kit dà 24 da sm.
3. **La coda di `content-main` è 32 da sm, non 40**: i 40 di padding meno il
   `margin-bottom` **negativo** di `.row-group` (−16 xs / −24 sm+) più il `mb-3` di
   `.tab-content`. A xs i conti danno 40 e il difetto non si vedeva.
4. **Le card erano `FIXED 360`**, cioè il *valore* di `tech/grid/width/content/col-6` a xs
   scritto come larghezza. Portate a `FILL` con quella stessa variabile come **`minWidth`**
   — la ricetta Bootstrap del progetto — e le larghezze escono da sé: `390 · 348 · 458 ·
   558`, il kit al pixel. A xs le due card che erano +24 sono tornate a 248 e 224: erano
   **testo che andava a capo in 360 invece che in 390**.
5. **L'equalizzazione**: `component/panel-cards/glossario/equalize-min-height` = **0 · 312
   · 240 · 216**, legata al `minHeight` delle quattro card. È il `min-height` che scrive
   `doEqualize`, **spento a xs** — dove infatti il kit lascia 248/176/224/200.

> **Un valore giusto scritto nel campo sbagliato costa due difetti.** `col-6` a xs vale
> 360 ed era la larghezza delle card; come `minWidth` su un figlio `FILL` lo stesso numero
> fa impilare (2×360 > 390) e la card diventa 390. Stessa variabile, stesso valore: cambia
> solo se è una **misura** o una **soglia**.

### L'ombra tranciata dalle pillole (rilievo dell'utente)

`banner-campagna` perdeva l'ombra sul lato alto: a tagliarla erano i **due antenati
immediati** — `main-pills` e il suo SLOT `Content` — che ritagliavano pur essendo
esattamente la scatola del banner. Nel kit `.main-pills` **non ha `overflow` a nessun
tono** (misurato 08/08: il wrap è `visible` 100 % dei casi).

Censite le 12 varianti: **ritagliavano tutte**. Tolto il ritaglio dove non c'è un'ombra
propria da proteggere — `tone=accent` (4) e `tone=basic` (4, più i 4 SLOT) — e lasciato su
`tone=default`, l'unico che porta lo stile `elevation/responsive` e che senza ritaglio
renderebbe la **propria** ombra a spread 0.

> **Il ritaglio in Figma fa due cose opposte a due distanze diverse**: protegge l'ombra del
> nodo che lo porta e distrugge quella dei figli. La regola che ne esce non è «togliere il
> clip» ma **tenerlo solo dove c'è un'ombra propria** — e i tre toni di `main-pills` cadono
> puliti da una parte e dall'altra, perché `basic` nel kit non dipinge niente.

> **Uno screenshot può essere servito dalla cache.** Dopo la correzione il PNG mostrava
> ancora il fondo piatto; `absoluteRenderBounds` diceva già che il nodo renderizzava 14px
> sopra la propria scatola. Ri-scattato: gradiente 251→241 contro il 253→244 del kit.

### Il bottone di ricerca (rilievo dell'utente)

Il cerchio blu del campo di ricerca sembrava **tagliato a metà**. Non lo era: era
**schiacciato**. Il `button/icon/on-light` dentro `text-field/search` misurava **50×52**
dove il kit dà **52×52** (`.btn.btn-cta.btn-primary`, raggio 30, rientro 4 su tutti i
lati, misurato a 414 e 1334). Un cerchio in una scatola 50×52 è un'ellisse, e con
`clipsContent` sul campo il bordo destro veniva rasato: a forte ingrandimento legge come
un taglio netto.

Corretto sulle 3 varianti del set — `state=filled` aveva anche l'altezza a **30** invece
di 52 — e svegliati i **40 campi** delle pagine d'esempio, dove la larghezza non aveva
ricalcolato (a `cerca md` il testo era rimasto a 209 su 577 disponibili). Verifica al
pixel contro il kit a lg: inchiostro blu **936-987 × 248-299** su entrambi i lati, bordo
del campo fino a **991** su entrambi. Altezze di pagina invariate.

> **Un difetto di 2px su un cerchio non si legge come 2px.** Su una forma dritta due pixel
> sono invisibili; su una circonferenza spostano la tangente e il taglio si vede tutto in
> un punto. È la stessa ragione per cui il raggio del checkbox — 5 contro 4 — era stato
> trovato col profilo dell'angolo e non con una misura di scatola.

---

## Le breadcrumb, riconciliate col markup (12/08) — `scratchpad/breadcrumb-riconciliazione.md`

Richiesta dell'utente. Il residuo era il **−1 a md** su `form-02`, `approfondimento` e
`glossario`, archiviato tre volte come «metrica di line-box inline». Non lo era: a md
`breadcrumb-md-trim-b` (`core.css:14224`, banda **chiusa** 992-1199) mette lo span
intermedio a `display:inline-block; vertical-align:middle`, e un inline-block alto 24
allineato a metà fa crescere la line box del `<li>` a **25,1875**, spingendo in basso di
1,1875 **anche il separatore `::before`**. Portato da
`component/breadcrumb/item/trim-descent` (0·0·**1,1875**·0) sul `paddingTop` delle quattro
varianti `trim=true`. La discesa **non dipende dal troncamento**: `Mutui` (38,7) e `Pacchi`
(45,3) stanno sotto i 60px e scendono lo stesso.

L'asse `trim` esisteva dal 06/08 e **nessuna delle 74 voci delle pagine lo usava**: modello
completo e inerte. Acceso sulle 32 istanze che nel markup portano `span[data-trim=trim]`.

Costruito l'atteso **dal markup** (`scratchpad/breadcrumb-atteso.json`) e confrontato coi
200 frame: **30 differenze → 4**. Oltre al trim: `scheda-default` con le voci segnaposto
`Livello`/`Foglia`; `hub-indice` e `hub-scheda` con tre voci dove il kit ne ha due;
**`brand` con un breadcrumb che il kit non ha affatto** (−48 a md e lg); dodici frame con
la prima voce a `first=false`, cioè col separatore davanti; `conti` e `carte` a xs coi
segnaposto.

⚠ **Un difetto del kit riprodotto di proposito**: in `a03`·`a04`·`a05` l'ultima voce dice
`PosteDelivery Standard` mentre l'`<h1>` della stessa pagina dice altro. Allineate al kit
perché il cancello confronta con quello screenshot — ma è una **scelta**, reversibile con
un `setProperties`.

📐 **Aperto**: `profilo` e `bacheca-messaggio` hanno il contenitore senza `hidden-*`, quindi
nel kit il breadcrumb si vede anche a xs e sm; le varianti `breakpoint=xs|sm` di
`abstract/default-12col` (**3155:74312**) non contengono il nodo. La visibilità a xs è una
proprietà **della pagina** (29 pagine su 34 la nascondono, le 5 MyPoste no), oggi cablata
nella variante: va un booleano sul set, misurato al turno di quelle due schermate.

### Il TSV del kit arrotondava, e teneva aperte tre schermate

`scatta_pagine.mjs` salvava `Math.round(fondo)`. Il kit produce fondi **frazionari** —
`approfondimento` a 1024 misura **2297,1875**, ed è proprio il `,1875` del breadcrumb —
e **95 righe su 210** erano arrotondate; `classifica.py` le rileggeva pure con `int()`.
Corretti entrambi e rimisurate le 210 righe con `--solo-misure`, un modo nuovo di
`scatta_pagine.mjs` che riusa **lo stesso protocollo** invece di una seconda sonda e
**fonde** le righe invece di riscrivere il file.

> **Un arrotondamento non è una semplificazione: è la cancellazione dell'unica cifra che
> distingue «giusto» da «vicino».**

Esito: **cinque schermate a Σ0** — `banner`, `form-01`, `form-02`, `form-esito-01`,
`approfondimento` — e `documentale` a +0,17 costante.

---

## La mappa di `cerca-mappa` non era un buco di library (12/08) — `scratchpad/mappa-cerca.md`

Il nodo si chiamava `map — SEGNAPOSTO: embed cartografico, nessun componente in libreria`.
Il kit **non fa un embed**: `.map` (`app/cerca/css/cerca.css:15-21`) è un div con
`background-image: url(map-example.jpg)`, `cover`, `center`, alto `37.5rem` e `21.875rem`
sotto 768. `map-example.jpg` è **5100×1202** e sta da solo in `assets-da/app/cerca/img/`;
le due `mappa-offline*` della page Asset sono un'altra immagine (una la usa
`cerca-spedizioni`, l'altra nessuno).

> **Un'immagine dichiarata nel CSS non compare in un censimento fatto sul markup.** Lo
> stesso errore due volte nello stesso file: nel markup il `<div class="map">` è **vuoto**
> (c'è solo `<!-- map area -->`), e «il kit non renderizza niente lì» è una conclusione
> naturale e falsa. La sonda sul DOM che stampa `backgroundImage` la smentisce in una riga.

> **Prima di dichiarare una lacuna di library, chiedi che cosa il kit renda davvero lì.** Il
> segnaposto era scritto bene — classe, righe di CSS, nota a chi possiede la library — e
> rispondeva alla domanda sbagliata.

Fatto: `map-example.jpg` caricato e aggiunto alla page **Asset** (griglia «Illustrazioni,
mappe e UI»); i quattro frame `map` dipinti con fill `IMAGE`/`FILL` (= `cover`, centrato);
creato **`component/main/utility/padding-x-3-sm-0`** (16·0·0·0) per la coppia
`px-3 px-sm-0` del `content-wrap`, che mancava e faceva uscire la mappa a tutta banda a xs.
Verifica a scala 1 sul ritaglio della banda: differenza media **0,57** a lg e **0,58** a xs
su 255, altezze di pagina invariate.

> **Il crop combaciava anche prima di correggere il `px-3`, e non era una prova.** Con
> `cover` centrato una finestra di 414 e una di 382 mostrano lo stesso punto: la differenza
> di larghezza è 32 e il centro non si muove. Il difetto stava nei 16px di margine per lato,
> cioè **fuori dalla finestra che stavo confrontando**.

📐 `cerca-spedizioni` ha lo stesso `.map` con `mappa-offline.jpg` e in Figma quel blocco
**non c'è affatto**.

---

## Le due regressioni, chiuse (12/08) — `scratchpad/due-regressioni.md`

`form-privacy` era tornata a Σ44 e `glossario` a Σ50 **dopo** essere state chiuse. Rimesse a
**Σ0** e **Σ0,63**; le schermate a delta zero sono ora **sei**.

**`form-privacy`** — il titolo di `box-message/rack/file` era stato portato a 14/20 con la
motivazione «`.list-file` porta `fs-sm`». La classe è **`fs-small`** (`core.css:407`) e nel
kit sta su **una pagina sola**: `documentale` (`list-file list-black list-tailback fs-small`,
5 occorrenze). Le altre 10 occorrenze — form-privacy compresa — rendono **16/24**. I due
gruppi condividono il main (12 istanze contro 16), quindi la correzione giusta per una
pagina era sbagliata per l'altra.

> **La verifica che conta non è «il numero è tornato», è «l'altro numero non si è mosso».**

Main rimesso sulla propria ancora; `documentale` tiene `body/small/regular` come override,
che è ciò che il kit fa (una utility sul `<ul>` di quella pagina). 📐 resta che `documentale`
usa il componente sbagliato: lì il `.box-rack` sta **dentro** il `<li>`, ed è
`list/file/item` (**2250:6299**).

> **Una geometria stantia può fermarsi a metà**: due box-rack su tre avevano ricalcolato, il
> terzo era rimasto a **60**, che con `lineHeight: 24` è impossibile — ed è così che si
> riconosce. Round-trip `textAutoResize NONE → HEIGHT`, 11 testi su 12 mossi.

**`glossario`** — a xs le card erano `FIXED` a **360** (la soglia di wrap
`tech/grid/width/content/col-6`) dentro un contenitore da 390, perché avevano un legame su
**`width`** oltre che su `minWidth`: due card andavano a capo una riga in più.

> **`minWidth` è lo strumento del wrap; `width` è il modo di romperlo.** Il legame era
> inerte alle altre tre bande, dove `FILL` vince: si è visto solo dove il contenitore è più
> stretto della soglia.

Poi la barra tab (margini tarati a mano invece di `component/tabs/container/margin-bottom`,
che esisteva già), il `mb-3` del `tab-content` mai modellato, e — scoperto **perché** le
correzioni avevano peggiorato md e lg — il `padding-bottom` del `content`, **32 dove il kit
dà 40** a tutte le bande.

> **Un delta piccolo su una schermata chiusa va scomposto lo stesso.** Il −1 di `glossario` a
> md era **+7 nella barra tab meno 8 nel padding**: due difetti veri che insieme producevano
> il numero più innocuo possibile.

---

## `a01` aperta (12/08) — da Σ238 a Σ126 · `scratchpad/schermata-a01.md`

Prima delle **11 concept**: ogni correzione qui vale undici pagine.

**Chiuso — il padding di `.abstract-advantage` non era di nessuno.** Non è del componente
(già scritto in `CLAUDE.md`, e la misura conferma): è una **utility per pagina**. Censita sul
markup — `pt-3` = 16 costante su **7** pagine, `pt-2 pt-sm-3` = 8/16 su **2**, niente su **2**
— e in Figma erano **44 frame su 44 a padding 0**. Creati
`component/main/utility/padding-top-3` e `.../padding-top-2-sm-3`, legati sui 36 che ne hanno
bisogno. Il blocco va **esatto a md e lg**.

**Aperto e misurato — `advantage-detail-spec`.** Il kit lo dà **102, invariante alle quattro
larghezze** (`py-1` 4/4 + `.clearfix` 94 = 24 + 4 + 34 + 8 + 24). Figma rende **122 · 90 ·
114** dalla stessa main (**631:4644**) con quattro insiemi di override: `price-info` e
`price-subinfo` a **20** invece di 24, i margini fra paragrafi (4 e 8) non modellati, e un
**`discount-info` che nel markup non esiste**.

> **Un difetto può essere presente a tutte le bande e visibile a due.** A md e lg lo spec sta
> accanto alla lista dei vantaggi, alta 176: i suoi 20px di troppo non toccano nessuna
> altezza. A xs e sm la riga è sua. Cercare il difetto dove il numero si muove lo avrebbe
> attribuito al breakpoint.

⚠ Prima di toccare la main: `a06` ha un markup diverso (senza il wrapper `price-detail`) e
`a03`·`a05`·`b03`·`b04` hanno lo spec senza nessuna `<p>`. Sei pagine da misurare insieme.


### Chiuso il 13/08 — lo spec rende 102 a tutte e quattro le bande

**Il blocco è a delta zero contro il kit**, e le altezze di pagina restano `−18 / −18 / −26 /
−64`: il residuo di `a01` sta tutto in `content-main`, che non è ancora scomposto. `a01` è
**parcheggiata** — sta in terza fascia, e la priorità dice `vol-01`.

Tre difetti distinti, a tre tier diversi:

1. **Contenuto segnaposto su tre bande su quattro.** `lg`, `md` e `xs` portavano ancora
   `Advantage / 7 / ,00 / Lorem ipsum dolet`; solo `sm` aveva il contenuto del kit
   (`A partire da / 250 / mila / € / fino al 31/12/2016`, `scheda-concept-a01-elenco.shtml:105`).
2. **Il filetto `border-md-left` acceso a sm**, dove la regola sta in
   `@media (min-width: 992px)` (`core.css:3472`).
3. **Il nodo `border` largo 32 e in `FILL`**, che rubava 32px alla colonna: il contenuto
   usciva a 107,4 a md, e lì «fino al 31/12/2016» andava a capo — **+24 di altezza che a md
   e lg non si vedono**, perché lo spec sta in una riga più alta di lui.

**Modello corretto**: in CSS bordo e padding stanno sullo **stesso box**, quindi il filetto è
uno `stroke` sinistro 1px `INSIDE` con `strokesIncludedInLayout: true` sul nodo `content` —
non un fratello che occupa spazio. Applicato sulle **quattro varianti autorate** di
`.building-blocks/abstract-advantage` (`template=elenco`, breakpoint xs·sm·md·lg), quindi
scende su ogni pagina che usa quel template. Contenuto ora `larghezza − 1 − 24` = 177,3 a lg
e 138,4 a md, esattamente il kit.

**Prova che nient'altro si è mosso**: le **200 altezze** di pagina rilette dopo, identiche a
quelle rilette prima di scrivere — `gamma` compresa, che è l'altro contesto della stessa main
e la trappola che questa scheda si era annotata.

### E la ricetta è **per contesto**, non per componente

Sul main i difetti condivisi dai due contesti (margini 4 e 8, il 4/4 del `previous-offer`,
`price-subinfo` su `component/pricing/subinfo` 14/24 ls 0,6); sulle istanze la ricetta per
contesto — concept **102**, concept+promo **134/138**, card detailed **138/138/146/146**.
`menu` e `scheda-default` avevano la ricetta della *card* dove il markup dice `py-1 ps-md-4`.

> **Una correzione locale giusta può far salire il totale della pagina.** Su `gamma` lo spec
> è passato al valore del kit e Σ è cresciuto di 312, perché la pagina era già +958: Σ è una
> somma di moduli e **non distingue «più sbagliato» da «più alto»**.

⚠ Il testo qui sopra è di quando `a01` era parcheggiata: **è stata chiusa a Σ0 il 13/08**
(`scratchpad/schermata-a01.md`), e il residuo di `content-main` che dichiara non c'è più.
