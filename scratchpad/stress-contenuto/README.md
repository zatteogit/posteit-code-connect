# Stress test sul CONTENUTO — «i componenti di form reggono, e reggono come il kit?» (18/09)

Ottavo giro dello stress test su `provamatteoVOL` (`ACiK7RvHunsoWjugIcG0Gu`), page
«🧪 Stress test» `11014:2`, sezione nuova **«🔬 STRESS CONTENUTI»** `11138:2232`.

I sette giri precedenti (`../stress-provamatteoVOL/`) hanno risposto a *«si può
comporre?»*. Questo risponde a due domande diverse, poste dall'utente:

> **«provare che la composizione delle form sia davvero plug&play, e che ogni componente,
> per quanto si possano cambiare i contenuti, regga»** — e, subito dopo: **«non devi solo
> vedere che non si spacchi, ma se il comportamento è uguale a quello del kit»**; poi
> **«se switcho a un'altra variante, perdo i contenuti?»**, **«posso postare i campi
> all'interno dello slot?»**, **«è facile tradurlo in un altro breakpoint?»**

## Il metodo: la stessa stringa sui due lati

Un componente può reggere benissimo un testo lungo e reggerlo **in un modo che il kit non
ha**. Nessun cancello di altezza lo vede, perché a riposo i due lati combaciano: la
divergenza esiste solo al variare del contenuto, quindi va **provocata sui due lati con la
stessa stringa**.

| lato | come |
|---|---|
| **Figma** | quattro cloni della banda `05.02-DP` (lg 1334): **A** baseline · **B** testo lungo su 21 carrier · **C** cambio variante · **D** sposta/aggiungi · **E** traduzione a xs |
| **kit** | `tools/gate/sonda_stress_contenuto.mjs` — `vol-01`, `form-privacy`, `form-02` a **lg 1334** e **xs 414**, DOM renderizzato, `getBoundingClientRect` prima e dopo l'iniezione |

Il numero che conta è il **delta**, non l'altezza: è l'unico confrontabile, perché le
scatole di partenza dei due lati sono diverse.

Le scritture in Figma sono in forma **idempotente** — l'albero si ri-risolve prima di ogni
singola scrittura — perché una scrittura dentro un'istanza annidata rigenera gli id dei
fratelli (21 scritture, zero errori). Ogni misura è in **chiamata pulita**.

---

## Quello che regge — e rende come il kit

| # | prova | kit | Figma | |
|---|---|---|---|---|
| 1 | **label lungo sul campo** | `.form-group` **+0**; il label resta alto 24 e si allarga a **412** = 428−16, `nowrap` + ellissi (`core.css:4849-4862`, `max-width: calc(100% - 16px)`) | **+0**; `trunc=ENDING, maxLines=1`, larghezza **420** = 436−16 | ✅ identico, **alla regola** |
| 2 | **supporting text lungo** | va a capo, l'unità cresce (+36 a lg, +18 a xs) | va a capo, il campo cresce (+18) | ✅ stesso meccanismo |
| 3 | **valore di sola lettura lungo** (`p.form-control-static` ⇄ `summary-field`) | va a capo, +24 a lg / +48 a xs | va a capo | ✅ stesso meccanismo |
| 4 | **cambio variante** su `text-field` (`feedback`), `panel` (`tone`), `toggle-group` (`layout`), `form-row` (`columns`, `breakpoint`) | — | **zero perdite, reversibile**: property di testo, booleani, padding di radice e **contenuto degli slot** sopravvivono | ✅ |
| 5 | **riordino dentro lo slot** | — | `insertChild(0, nodo)` dentro lo slot di un'istanza: ordine cambiato, altezza del pannello **invariata** | ✅ |
| 6 | **inserire un campo nuovo dalla library** | — | `importComponentByKeyAsync` + `createInstance`: nasce **351×92**, appeso allo slot diventa **da solo 896×92 FILL/HUG**. Pannello **+92 esatti** | ✅ zero passi manuali |
| 7 | **la pagina non si spacca** | — | testo lungo su 21 carrier → **+306**, **zero sbordi**, zero inchiostro fuori dalla scatola | ✅ |

> **Il punto 4 non era scontato, ed è il contrario di quello che CLAUDE.md avvisa.** La
> regola dice che `setProperties` su una VARIANT azzera le property di testo e svuota lo
> slot: non morde qui perché **gli slot hanno lo stesso nome su tutte le varianti**, e il
> combine li fonde in una property sola. È la stessa proprietà che il file documenta come
> leva per le migrazioni, vista dal lato di chi compone.

---

## Quello che NON rende come il kit — quattro difetti, tutti misurati

### α · Il VALORE del campo va a capo dove il kit tiene una riga sola

**`text-field`, `select`.** Un `<input>` e un `<select>` non vanno a capo mai.

| | 155 caratteri nel valore |
|---|---|
| **kit** (DOM, lg e xs) | `.form-group` **64 invariato**, input **428×40 invariato**. `white-space: normal` ma è un `<input>`: il testo scorre su una riga |
| **Figma** | il TEXT `input-text` è `autoResize=HEIGHT, trunc=DISABLED, siz=FILL/HUG` → passa da **24 a 72** (tre righe) |

La catena dice dove si rompe:

```
text-field 436x92  HUG
 └ wrap    436x40  HUG
   └ input 436x40  FIXED          ← la scatola si ferma qui
     └ input-text (frame) 436x40  FILL
       └ TEXT input-text 420x72   HUG   ← il testo cresce lo stesso
```

`clipsContent = false` su tutta la catena: il campo **non cresce e non taglia**, quindi
l'inchiostro **dipinge 12px fuori** (`bb.h=40`, `rb.h=63,27`). Allo screenshot il valore
scrive **sopra il label** e attraversa la riga di base (`rc7-B-campo-sborda.png`).

⚠ **Il fratello dentro lo stesso componente ha già la forma giusta**: l'`input-text` del
campo `cents` è `trunc=ENDING, maxLines=1`. È l'incoerenza fra fratelli, e il kit arbitra a
favore della minoranza.

**Rimedio**: `textTruncation='ENDING'` + `maxLines=1` sul TEXT `input-text` delle main
`text-field` e `select`. **Approssimazione da dichiarare**: sull'`<input>` il kit rende
`text-overflow: clip` — taglia **senza** ellissi — e Figma non ha «una riga sola senza
ellissi». L'ellissi è il prezzo, ed è lo stesso che il label paga già (ma lì è esatto,
perché lì il kit l'ellissi ce l'ha). **Non** tocca `text-area` (un `<textarea>` va a capo)
né `summary-field` (è una `<p>`).

### β · Il toggle INLINE impila dentro sé stesso invece di allargarsi

Ancora: `.form-inline .form-check { display: inline-block; margin-right: 1.5rem; margin-top: .5rem }`
(`core.css:4912-4916`). Stessa stringa da 149 caratteri sui due lati:

| | item 1 | item 2 | unità |
|---|---|---|---|
| **kit** lg | **848×52** (due righe) | 128,75×28 | **IMPILATI** (dy 60), `.form-group` **+60** |
| **kit** xs | 366×110 | 128,75×38 | **IMPILATI** (dy 118), +118 |
| **Figma** | **232×172** (sette righe) | 232×172 | **affiancati**, +144 |

**Causa**: la main di `toggle-single-checkbox-radio` è `FILL/HUG` col figlio `text` a
**FILL**. Nel gruppo inline l'istanza porta l'override `primaryAxisSizingMode` (HUG) — ma
**nessun ramo hugga**, quindi il testo resta alla larghezza congelata **196** e l'item a
196+18+18 = **232**, qualunque cosa ci scrivi dentro.

> È la §97 di `CLAUDE.md` applicata alla **larghezza** invece che all'altezza: *il predicato
> che dice se una scatola si adatta davvero non è il sizing dei figli, è se in ogni ramo
> esiste un nodo che HUGGA* — e va provato **muovendo il contenuto**, perché a riposo non
> sborda niente.

**Rimedio**: `text` a HUG nel ramo inline (un asse su `toggle-single`, oppure l'item HUG con
un `maxWidth`), più `layoutWrap: 'WRAP'` sullo slot `Items` quando `layout=inline`.
⚠ Figma non ha `max-width: 100%`: il cap va portato da una variabile per modo, o dichiarato
come limite.

### γ · `button-group`: cambiare `layout` butta via i bottoni

Quattro slot con nomi **diversi** — `Buttons Inline`, `Buttons Inline Responsive`,
`Buttons Stacked`, `Buttons Stacked Responsive`.

| | slot vivo | contenuto |
|---|---|---|
| prima (`layout=inline`) | `Buttons Inline` | **1 · il button-solid autorato** |
| dopo (`layout=stacked`) | `Buttons Stacked` | **2 · button-solid + button-default** — i **default della main** |
| ritorno (`inline`) | `Buttons Inline` | 1 · il button-solid autorato |

Il contenuto non è distrutto, è **parcheggiato** — ma in mezzo chi compone vede i bottoni
sbagliati e deve rifare il lavoro nell'altro slot. E costa **esattamente dove serve di
più**: a xs il kit impila i bottoni, quindi chi traduce una schermata incontra il difetto
per forza.

**Rimedio**: **uno slot solo**, con lo stesso nome su tutte e quattro le combinazioni — è
la fusione che fa già funzionare `panel` e `toggle-group` (prova 4) — e `layout`/`responsive`
che cambiano solo il layout di quello slot.

### δ · Tradurre a un altro breakpoint: due gesti portano quasi tutto, tre varianti non seguono il modo

Traduzione di `05.02-DP` da lg 1334 a xs 360 con **due soli gesti** (modo esplicito xs +
larghezza), confrontata con la banda **SM composta a mano**, che è l'oracolo:

| | altezza | istanze |
|---|---|---|
| E tradotta | 1741,19 | 34 |
| SM a mano | 1746 | 31 |

⚠ **I due totali quasi combaciano e non provano niente**: le tre istanze in più sono i
`form-row` che la banda SM non ha, e il −4,81 è la somma di difetti che si compensano. È la
regola del file — *un delta di `main` è la somma di tutti i difetti, quindi non ne nomina
nessuno*. A nominarli è il confronto struttura per struttura, che dà **24 sbordi**:

| pezzo | che cosa fa | sbordo |
|---|---|---|
| `abstract-registrazione-prelogin` | resta `breakpoint=lg`: **1334 dentro un frame da 360** | **974** |
| `form-row` | resta `breakpoint=sm-md-lg`: due colonne affiancate da **131** dove il kit e la banda SM danno un campo pieno da **302** | da qui l'icona del campo esce di **179** |
| `panel` (banda SM) | porta ancora l'asse `breakpoint` che la library ha **collassato**: quell'istanza non è stata riscambiata | — |

⚠ **E `form-row` la variante giusta ce l'ha**: `breakpoint sm-md-lg → xs` impila conservando
tutt'e due le colonne (112 → 204, prova 4). Il difetto non è che manchi: è che **nessuno la
muove**, perché la banda è una variante e il modo non la tocca.

> **Sintomo dello stesso problema, dal lato umano**: la banda SM composta a mano **non usa
> `form-row`** (31 istanze contro 34). Chi ha composto ha *tolto* le righe invece di
> cambiarne la variante — cioè ha pagato a mano ciò che il modello sapeva già fare.

---

## Il perimetro, dichiarato

- **Coperti**: `text-field`, `select`, `text-field-otp`, `toggle-group`, `toggle-single`,
  `summary-field`, `form-row`, `form-fieldset`, `panel`, `button-group`, `link`,
  `button-solid`, `abstract-registrazione-prelogin`, `body`/`content-panel`/`content-stepper`.
- **Non coperti in questo giro** (stanno su altre schermate): `file-upload`, `list-file`,
  `box-message-rack-file`, `password-requirement`, `modal`, `outcome`, `list-item`.
- **Bande**: Figma lg 1334 e la traduzione a xs 360; kit lg 1334 e xs 414. Le bande sm e md
  **non sono state provate**.
- **Stati**: tutto a riposo. Focus, hover e i loro incroci restano fuori.
- La sonda misura il **meccanismo** (va a capo / non va a capo / impila); la **larghezza
  esatta** del nodo di supporting text sui due lati non è stata confrontata a parità di
  contenitore, ed è una domanda aperta a parte.

## File

| | |
|---|---|
| `tools/gate/sonda_stress_contenuto.mjs` | la sonda DOM, rilanciabile: `node tools/gate/sonda_stress_contenuto.mjs [--tsv]` |
| `rc7-B-stress.png` · `rc7-B-campo-sborda.png` | il clone B e il ritaglio che mostra il valore che scrive sopra il label |
| sezione Figma `11138:2232` | i cinque cloni A · B · C · D · E, lasciati sul file come vetrina |

---

## Esecuzione — α chiusa, β misurata (18/09, stesso giorno)

Decisione dell'utente: correggere tutti e quattro. Ordine: dal più sicuro al più strutturale,
col cancello delle altezze prima e dopo ogni passo.

### α — CHIUSA, cancello identico 4/4 su due corse

`textTruncation = 'ENDING'` + `maxLines = 1` su **25 TEXT `input-text`**: 13 su `text-field`,
12 su `select`. Il discriminante fra le due popolazioni dentro `text-field` è il **sizing** e
non il nome — i 16 a `FIXED/HUG` sono i `cents`, già corretti.

**Il raggio d'azione è stato previsto prima di scrivere**, ed è ciò che ha reso sicura la
correzione: sulle 204 bande i **304 `input-text` erano tutti alti 24**. Nessuno andava a capo,
quindi la correzione è a resa zero *per costruzione*. Guardia per nodo sull'altezza di ogni
variante durante la scrittura: zero mosse. Cancello identico anche alla **seconda corsa**,
quella dopo aver toccato due consumatori — l'unica che vale.

**Prova funzionale, in chiamata pulita**: 155 caratteri nel valore di un campo largo 436 →
`input-text` **420×24**, campo **436×92 invariato**, inchiostro fuori **0**. Prima: **420×72**
e 12px fuori, sopra il label.

Dichiarato nelle descrizioni dei due set, con l'ancora e l'approssimazione dell'ellissi.

### β — misurata, e la diagnosi del verbale sopra va corretta

Tre misure nuove, e la prima rovescia il quadro:

1. **Sulle 204 bande i 16 item inline huggano davvero** (96 e 129, non 232) — ma perché ogni
   consumatore sovrascrive a mano `primaryAxisSizingMode`, `width`, `height` e `textAutoResize`.
   **Sedici su sedici.** Il costo non è la resa: è che comporre inline non è plug&play.
2. **Riprodotto da zero**: istanza vera, solo `HUG` sull'item, nessun altro override, etichetta
   lunga → **232×172 col testo fermo a 196**. Il `text` è `FILL` dentro un genitore che hugga, e
   Figma risolve la circolarità sulla larghezza *corrente* del figlio. Un override non basta.
3. **Sandbox a tre modelli**: solo `text` **HUG + `maxWidth`** riproduce il kit (item 896×38,
   sbordo 0, impilati). È `inline-block; max-width: 100%` tradotto.

⚠ **Ma un cap globale non si può mettere**, perché la stessa main serve i 20 gruppi `stacked`
(52 item): **51 hanno il testo su una riga e uno no** — «Accetto e sottoscrivo…» su
`ui-elements-form xs`, testo 320×**48**. Con un cap più largo di 320 quell'item tornerebbe a una
riga e sborderebbe: il cancello si muoverebbe di −24. *Il caso che vincola non è la popolazione,
è l'unico che va a capo.*

**Quindi il carrier è un asse** — `toggle-single` `width = fill | hug`, 16 → 32 varianti — con la
mossa sicura già documentata: **rinominare** le 16 esistenti aggiungendo `width=fill` (rinominare
non cambia l'id, le 68 istanze seguono e restano al comportamento di oggi), poi **clonare** per
`hug`, rimettendo i `componentPropertyReferences` di `value` e `Focus Ring` **per nome di nodo**
con la guardia `rimessi === attesi`. È un giro suo, col suo cancello.

### γ e δ — non eseguite

Restano come misurate. `γ` è la ricostruzione degli slot di `button-group` (uno solo, stesso nome
su tutte e quattro le combinazioni) più il rimappaggio di Code Connect; `δ` è il passaggio della
banda dal carrier variante al carrier modo su `abstract-registrazione-prelogin` e `form-row`, che
tocca i consumatori. Ognuna è un giro con il proprio cancello: farne due a metà costa più che
farne una intera.

---

## Secondo giro dello stress: gli altri componenti di form (18/09)

Perimetro: `file-upload`, `list-file`/`list-file-item`, `box-message-rack-file`,
`box-message-default-small`, `password-requirement`, `list`/`list-item`, `modal`, `outcome`,
`text-field-otp`. Sezione Figma **«🔬 STRESS CONTENUTI · 2»** coi cloni di 10.02, 09.03,
04.01.02, 16.01.02, 08.01.01 e la modale di 17; lato kit la stessa sonda, estesa.

### ⚠ Tre difetti della SONDA, pagati prima di ogni misura

Vanno scritti per primi, perché tre numeri di questo giro erano sbagliati e uno era già finito
a verbale.

1. **`textContent = …` su un elemento che contiene MARKUP ne cancella i figli.** Quattro casi su
   quattro hanno misurato altezze a **zero** — e uno zero si legge come un difetto del kit, non
   come un difetto della sonda.
2. **La prima foglia con del testo non è la foglia che RENDE**: il predicato pescava un
   `sr-only` da 1×1 o il `<title>` dentro un SVG. *`textContent` non è il testo reso* — è già
   scritto in `CLAUDE.md`, e ci sono ricascato. Il predicato che regge: nessun figlio elemento,
   testo non vuoto, **fuori da un `svg`**, non `sr-only`, **con una scatola resa**, e fra i
   candidati vince quello di **area maggiore**.
3. ⚠⚠ **La stringa non arrivava nella pagina, e la sonda scriveva `undefined`.** Le cinque
   stringhe nuove non erano mai entrate nella tabella `L`: `' ' + undefined` sono **dieci
   caratteri**, quindi ogni caso «cresceva» di 10 e il delta diceva «non cresce» di un kit a cui
   non avevo scritto niente. **A trovarlo non è stato un errore, è stato il CONTATORE DEI
   CARATTERI**: `11→21`, `30→40`, `329→339`, `175→185` — sempre **+10**, su casi che non hanno
   niente in comune. *Una regolarità che attraversa casi indipendenti è della sonda, non del
   soggetto.* Ora `scriviTesto` **solleva** se la stringa non è una stringa, e il conto dei
   caratteri si stampa accanto a ogni misura.

> **E la forma giusta per uno stress è AGGIUNGERE, non sostituire.** Sostituire può
> *accorciare*: due misure di questo giro (il `list-item` del rack e il `box-message`) hanno dato
> un delta **negativo** o **nullo** perché la mia stringa era più corta di quella che c'era già —
> l'originale del box-message aveva **160 caratteri** e la mia «lunga» ne aveva 163. Un nodo di
> testo appeso in coda non tocca gli elementi figli e non può che far crescere.

### Regge, e rende come il kit

| componente | prova | esito |
|---|---|---|
| `text-field-otp` | label 56 car. + supporting 131 car. | label 24→**48**, supporting 24→**72**, campo 125→**197** ✓ |
| `box-message-default-small` | 430 caratteri | 64→**104**, Message 40→80, `inkGiu 0`, nessun taglio ✓ (kit: 336→360 a lg, stesso meccanismo) |
| `list-item` (visibile) | label 174 car. | 54, due righe, cresce ✓ |
| `outcome` | Title 143 car. + Description 223 car. | Title 36→**72**, Description 24→**72**, esito 649→**733** ✓ |

### Non rende come il kit — tre difetti

| # | difetto | kit | Figma |
|---|---|---|---|
| ι | **`password-requirement` si allarga invece di andare a capo** | `.box-rack.box-small` (l'ancora vera: **non** esiste una classe col nome del componente) va a capo **dentro** il contenitore: 44 → **164** a lg, «sta dentro» i 366 | l'item è `HUG/HUG` e cresce in **larghezza fino a 1275** dentro un pannello da **896**, altezza ferma a 44 |
| κ | **`list-file-item` non cresce e RITAGLIA** | `.list-file li a` è `display:block` senza troncamento e **va a capo**: a xs 88 → **112**, l'`a` su due righe | l'item resta **436×63,64**, i figli sbordano di **317** e **341**, e il genitore **ritaglia** |
| λ | **il titolo della modale non va a capo** | `.modal-header .modal-title` non ha `nowrap`: a lg l'header 70 → **144** (tre righe) e il dialogo 333 → **412**; a xs header → **219** | il TEXT è `textAutoResize = NONE` e `FILL/FIXED`: l'header resta **70,14** e l'inchiostro dipinge **15,18 fuori**. Allo screenshot la seconda riga **tocca il bordo** della fascia gialla (`rc8-modal-titolo-crop.png`) |

⚠ **Su κ una precisazione che la misura impone**: il mio nome di file è **una parola sola**
(underscore, nessuno spazio), quindi nemmeno il kit può mandarlo a capo — a xs l'`a` esce dal
`li` di 380px con `overflow: visible`. La divergenza resta e va detta così: **dove il kit
sborda in modo visibile, Figma taglia**; e con un nome *spezzabile* il kit va a capo e Figma
taglia lo stesso.

### Trovato di passaggio, non causato dallo stress

`outcome` ha `clipsContent = true` e **18px di inchiostro fuori** già nel baseline:
l'illustrazione `img` è un frame **161×141** con dentro un figlio **228,18×158,73**. Il ritaglio
dell'outcome lo nasconde. Da misurare a parte.

### Perimetro di questo giro, dichiarato

`file-upload` e `box-message-rack-file` sono stati **toccati ma non stressati** (non hanno
property di testo proprie: il contenuto sta nei figli). `text-area` **non è presente** in nessuna
delle schermate ricomposte. Bande: solo **lg** sul lato Figma, **lg e xs** sul lato kit. Stati:
tutto a riposo.

---

## Terzo giro (18/09) — ι, κ e λ corrette, e due numeri del verbale erano sbagliati

Cancello **identico 4/4** prima e dopo: `1451243761 · 3716707128 · 1553767267 · 3976820568`,
somme `207469,8377 · 158823,5955 · 156673,8374 · 155964,4236`, 204 frame, zero sbordi. La
seconda corsa è quella **dopo aver toccato i 16 consumatori** di `list-file-item`, quindi non
è il verde stantio che questo progetto ha già pagato due volte.

### λ · il titolo della modale ora cresce — e la descrizione lo diceva già dal 05/08

Un solo nodo da correggere: `11961:72`, il `Modal title` della main `.modal-header / kind=default`
(più il gemello `kind` di `kind=basic`). Le sei varianti di `modal` che lo mostrano sono **riflessi**,
e hanno assorbito da sé. `textAutoResize` da `NONE` a `HEIGHT`.

| | kit (DOM, `ui-elements-form`) | Figma prima | Figma dopo |
|---|---:|---:|---:|
| titolo a riposo | 37,1406 | 37,14 | **38** |
| header a riposo | 70,1406 | 70,14 | **71** |
| titolo a 3 righe | 111,4219 | 37,14 (non cresce) | **112** |
| header a 3 righe | **144,4219** | 70,14 | **145** |
| inchiostro fuori | — | **15,18** | **0** |

Il delta di **0,58** è l'arrotondamento a intero della scatola di un TEXT, che `CLAUDE.md`
dichiara già per l'interlinea 22,857 → 23. Qui l'interlinea è `37,1429` (26px × il moltiplicatore
1.42857143 di Bootstrap), e 3 × 37,1429 = 111,4287 → 112. *Si paga 0,58 per togliere 74.*

> **Una descrizione che dichiara il comportamento giusto non prova che il modello lo esegua.**
> La descrizione di `.modal-header` scriveva dal 05/08, testualmente: *«con un titolo lungo
> l'header cresce (misurato 70,14 → 181,56)»* — e l'header non cresceva. La ragione era scritta,
> il carrier no; e siccome la ragione era scritta, nessuno è andato a guardare il carrier.

**E il bordo era ripiegato nel padding.** `paddingBottom` era **17**, cioè 16 più il
`border-bottom: 1px #e5e5e5` di Bootstrap che il kit non toglie: il totale tornava a 70,14 e il
filetto grigio sul giallo **non si vedeva**. Ora è uno stroke bottom vero (`INSIDE` +
`strokesIncludedInLayout`) e il padding è 16/16. Altezza invariata. È la classe «il valore giusto
sul carrier sbagliato», e il totale che tornava è esattamente la ragione per cui nessun censimento
l'aveva vista.

**Il ritaglio è caduto** su tutte e due le varianti: nel kit `.modal-header` rende
`overflow: visible` (misurato). Con l'hug è inerte, ma era l'alibi che nascondeva il testo tagliato.

⚠ **Correzione al verbale del secondo giro**: là stava scritto «a lg l'header 70 → **144**», e i
numeri veri sono **70,1406 → 144,4219**. Misurati con `undefined` in mezzo, come i quattro casi
già corretti.

### ι · `password-requirement` va a capo invece di allargarsi

Kit, misurato sul DOM a lg e a xs (contenitore `col-sm-6 col-lg-4` da 366): `.box-rack.box-small`
è un **blocco**, larghezza **costante 358** a qualunque lunghezza, altezza **44 → 141**. Le righe
dopo la prima partono tutte a **37/38** dal bordo del box, perché `.object-state` ha
`padding-left: 24` e il badge è un `::after` **assoluto** dentro quel rientro.

Quattro cambi, e sono il terzo e il quarto a chiudere il difetto:

1. la radice non hugga più in larghezza (`FIXED`): chi la compone la mette `FILL`;
2. il badge diventa `ABSOLUTE` a `(0 , 5.6)` con constraint `MIN/MIN` — la forma del kit. Prima
   era un fratello in flusso con gap 8: a riposo rende uguale (16 + 8 = 24), ma con più righe
   `counterAxisAlignItems: CENTER` lo avrebbe portato a **metà** del blocco;
3. `box-heading` da `HUG/FIXED` a `FILL/HUG` con **`minHeight: 24`**. Il 24 era un tetto, ora è
   un **pavimento** — che è quello che quel numero voleva dire;
4. il testo da `WIDTH_AND_HEIGHT` a `HEIGHT` + `FILL`.

**Prova** (istanza larga 358, 209 caratteri): larghezza **costante 358**, altezza 44 → **120**,
box-heading **330** e rientro **38** — i due numeri che il kit rende alla cifra. Sbordo zero.

⚠ **Il contatore dei caratteri ha di nuovo fatto il suo lavoro**: `carPrima 65 → carDopo 315`
per una stringa da 179, cioè +250 invece di +180. Non era la sonda: era `trim()`, che toglieva
**148** caratteri di indentazione HTML prima dell'append e quasi nessuno dopo. Sul conto **grezzo**
`213 → 393` = **+180 esatti**. *Una discrepanza va spiegata anche quando la misura che conta non
ne dipende — costa una riga, e la riga dice qual è la sonda giusta.*

### κ · `list-file-item` non tagliava... il difetto che pensavo

⚠⚠ **Il verbale del secondo giro confrontava DUE FORME DIVERSE, e la conclusione era rovesciata.**
`core.css:11274` dice:

```css
.list-file .box-rack .box-wrap:has(.icon) a { background-image: none; padding: 3px 0; }
```

cioè **lo stesso selettore `.list-file li a` ha due rese**, e una regola con `:has()` le separa:

| | forma | rientro | come refluisce nel kit |
|---|---|---|---|
| **A** | `.list-file li a` semplice | `padding-left: 35` + `background-image` (l'icona **non** è un elemento) | larghezza **costante**, va a capo: a xs 48 → 120 → **168** |
| **B** | dentro `.box-rack` | l'icona **è** un elemento | **si allarga** fino al contenitore (254 → 960 a lg) e *poi* va a capo |

`list-file-item` modella la **B**; `list-file` (COMPONENT 11867:10704) la **A**. Il verbale
metteva Figma-B contro kit-A e ne concludeva «il kit va a capo dove Figma si allarga»: **falso**,
nella forma B il kit si allarga anche lui.

Il difetto vero, che resta, è duplice: (a) radice e `box-body` avevano `clipsContent`, quindi
Figma **tagliava** dove il kit ha `overflow: visible` e **mostra**; (b) il titolo era
`WIDTH_AND_HEIGHT`, quindi non andava a capo **nemmeno quando lo spazio finiva**.

Corretti: `document-title` → `HEIGHT` + `FILL`; `box-body` → `FILL` (quattro varianti su sei
erano `HUG`); clip via da radice e `box-body`.

**Prova a lg, istanza larga 1090 — la stessa larghezza del contenitore del kit — con la stessa
stringa da 215 caratteri**, e i tre numeri combaciano:

| | kit | Figma dopo |
|---|---:|---:|
| `li` / istanza | **86** | **86** |
| `a` / `box-body` | **54** | **54** |
| larghezza del link | **1034** | **1034** |
| righe | 2 | 2 |

> **Prima di applicare a un secondo caso il rimedio del primo, si confrontano le ANCORE.** Su ι
> il badge andava reso assoluto perché il kit lo mette in un rientro; su κ stavo per fare lo
> stesso, e sarebbe stato sbagliato — lì il kit **toglie** il rientro e l'icona è un elemento
> vero. Due elementi che si chiamano allo stesso modo possono avere due cascate diverse, e a
> separarle è una riga di CSS con `:has()` che nessun `grep` sul nome della classe fa emergere.

### Il raggio d'azione, misurato prima di ogni scrittura

| set | consumatori sulle bande | altrove | il cancello lo copre? |
|---|---:|---|---|
| `modal` | **0** su 204 (controllo positivo: 1496 istanze su 12 frame, 71 famiglie) | 0 su Overlay, Feedback, Display, Content sections (2582 istanze viste) | **no** |
| `password-requirement` | **0** su 204 | 0 su Display e Input (2073 istanze viste) — coerente con l'ancora SOLO-VETRINA dichiarata nella sua descrizione | **no** |
| `list-file-item` | **16**: 4 per banda, tutte su `ui-elements-form`, tutte `FILL/HUG` | — | **sì** |

> **Uno zero va falsificato prima di essere usato come assoluzione.** I primi due zeri sono stati
> creduti solo dopo un controllo positivo che contasse la **popolazione sana**: la stessa
> camminata, sullo stesso perimetro, vede 1496 istanze e 71 famiglie distinte. E il primo
> tentativo di censimento aveva risposto `frameTotali: 0` — l'em dash che non sopravvive al
> trasporto verso `use_figma`, trappola già scritta in `CLAUDE.md` e pagata un'altra volta.
