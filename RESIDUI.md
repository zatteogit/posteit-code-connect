# Residui — la raccolta unica (04/09)

Ogni voce aperta del progetto, in un posto solo. Fino a oggi vivevano sparse fra le code dei
giri in `CLAUDE.md`, la sezione «Aperte» di `HANDOFF.md` e i diari in `scratchpad/`: **25 voci
si dichiaravano aperte in `CLAUDE.md` e sei erano già state chiuse dai giri successivi**, senza
che niente lo dicesse. Questo file è la lista; i diari restano la prova.

**Come si legge.** Ogni voce porta la **misura** (non l'impressione), **dove sta la prova** e
**che cosa serve per chiuderla**. Le priorità:

| | |
|---|---|
| 🔴 | tocca la resa su più schermate, la misura c'è, si può eseguire |
| 🟡 | lavoro vero, ma chiede una misura kit-side o una decisione |
| ⚪ | coerenza o debito dichiarato: nessun pixel in gioco |

⚠ **Prima di eseguire una voce, ri-censirla.** È la regola più ripetuta di questo progetto e
l'ha confermata questa raccolta: *una voce di backlog con un numero dentro va ri-misurata prima
di eseguirla* — sei volte su venticinque il numero era vecchio, e due volte cambiava la causa.

## ⟶ Stato al 25/09 (triage del giro 422) — l'indice che vale adesso

Tutte le voci con il titolo non barrato sono state rilette e ri-cercate in `DIARIO.md` e `HANDOFF.md`. **Circa 60 erano
chiuse di fatto** e **22 erano limiti da dichiarare**: ora il loro titolo lo dice (`✅ chiusa` / `⚪ dichiarata (triage
25/09)`), con la prova in una riga sotto. Quello che resta davvero aperto è qui, e solo qui:

**Decise dall'utente il 25/09**: §65-a + §82-a → *«la cosa che permette fedeltà al kit e facilità d'uso nella
composizione»*: righe e colonne a mano si portano sulle ricette pubblicate (fasce `content-*`, `form-row` nei pannelli),
e restano frame solo dove nessuna ricetta pubblicata le porta, dichiarato. §73 → in `Responsive` restano solo le
costanti con un **fratello che cambia** (es. `padding-top` costante accanto a un `padding-bottom` per modo); le altre si
spostano o si ricreano nella collection giusta. §55 → deprecato e cancellato. §81-bis → chiusa, e l'utente chiede di non
riproporla. Le sei decisioni minori (§32, §33, §37, §72-q, §85-b, §91-a) prendono il default conservativo: **si dichiara
la scelta attuale** nella descrizione o nella voce, senza cambiare il modello.

**Decisioni dell'utente (prima del 25/09)** — §32 (easing e delay di Motion: token o letterali), §33 (scala `opacity/*`, `#394146`),
§37 (`.box-rack`: base con asse o famiglie separate), §55 (`progress-profile-level`: ricostruire o deprecare),
§65-a + §82-a (le righe e colonne a mano sulle 204 bande), §72-q (default degli slot), §73 (le costanti di
`Responsive`, ✅ eseguita il 25/09), §81-bis (il token Figma del 12/09 è stato rigenerato?), §85-b (`recipe=xs-6`), §91-a (i 15 testi di
`Tassonomia`).

**Eseguite il 25/09 (giro 422)**:
- §79-b ✅ igiene di `Content sections` verde (y=0, gutter 80, alfabetico, margini uniformi); rinominata la sezione
  «Banner campagna» → `Banner campaign` (italianismo in un nome).
- §72-f ✅ `abstract-funnel` ha `has breadcrumb`; il breadcrumb è uno slot `Items`. §72-l ⚪ dichiarata: tre property
  fisse (Home/Sezione/Foglia) contraddirebbero lo slot, perché nel kit la profondità del breadcrumb varia, e un testo
  dentro uno slot non si lega all'ospite (CLAUDE.md, trappole).
- §72-j ✅ provata con un'istanza usa-e-getta: dentro una cornice lg l'`outcome` annidato in `content-outcome` risolve
  **lg** e si allarga a 946; il nome di variante `xs` è inerte (l'asse porta solo la larghezza di anteprima).
- §72 footer ✅ la variante md non ha `maxWidth`, quindi a lg riempie: il 1199 era della composizione del consumer.
  ⚠ **Trovato cercandolo**: `footer area=pubblica, breakpoint=md` era pinnata md, e il pin si stampa sulle istanze
  nuove — un footer trascinato in una pagina lg risolveva **md**. Censita la classe: **6 set, 19 varianti** in cui la
  variante più alta, che serve anche le bande sopra, era pinnata alla propria (`abstract-vol`, `card-bg-stretch`,
  `card-detailed-bg_stretch`, `card-wizard`, `media_wizard`, `box-message-default-medium`, più `footer`). Pin tolto
  dalla variante e messo sul **set** per l'anteprima; verificato con istanze usa-e-getta in cornice lg: risolvono lg
  **tutte**.
- §106-b ✅ le quattro `color/gradient/bg-color-custom-0{3,6}/*` dicono ora che nessuna pagina usa la classe, con la
  riga `Kit:`.
- §12-bis ✅ la `x` di `b01 — sm` (272,5 contro 241) era un **difetto della main di `button-group`**: le due varianti
  `layout=stacked, align=left` avevano lo slot `counterAxisAlignItems: CENTER`, cioè rendevano come `align=center`.
  Nel kit tutti i casi stacked sono `text-xs-center text-sm-left`. Main corretta (`MIN`); i 5 gruppi stacked a xs
  (`gamma`, `a03`, `b01`, `b03`, `menu`) tengono il centro con un override sullo slot, e la vetrina di
  `abstract-advantage template=tabella xs` pure; `b01` e `menu` a sm ora a 241/241 come il kit. Su `gamma` xs i due
  bottoni dell'abstract portavano i testi di default («Acquista online», «Button») e `Padding=adjacent`: ora «Spedisci
  online» e «Scopri di più» con `Padding=responsive`, 145 e 130 come il kit.
  ⚠ Lo scambio di variante `align=left → center` **perdeva il secondo bottone** (−52 px, fermato dalla guardia): gli
  override dei figli dello slot sono chiavati sugli id della variante di partenza.

- §65-d ✅ (dichiarata, niente da fare) il pin `pop` di `content-search` descrive il kit: il blocco di ricerca è `display-pop` su tutte e tre le pagine
  che lo usano (`cerca-risultati`, `-luoghi`, `cerca-spedizioni`), e le 12 istanze lo portano già.
- §65-e ✅ il titolo di `content-cards wrap=standalone` era su `color/text/default`, quello di `multiwrap` su `text`
  (`Theme`): ora tutti e due su `text`, che in light vale `#1a1c1e` come prima (zero pixel; nessuna delle 16 istanze
  standalone risolve `dark`). Il pin `Theme=dark` della multiwrap resta: è la classe `mode-dark` del kit.
- §72z-quinquies ✅ i «767» e «336» erano i **grezzi** al modo di default: sulle bande i `container` rendono 414 · 744 ·
  964 · 1164. Legato il `maxWidth` letterale 1199 della radice md a `tech/viewport/max-width` (vale 1199 a md).
- §72-t residuo ⚪ `btn-container-xs-center` non ha un carrier parametrico sicuro: legare `align` a una variabile per
  modo cambia variante, e lo scambio perde gli override dei figli dello slot. Si porta con l'override sullo slot,
  banda per banda (come i 5 casi di §12-bis).
- §25 ✅ nessun `text-underline-offset` nel kit, quindi l'`auto` di Chromium: le calibrazioni misurate in questo file
  danno **1 px** a 14, 16, 18 e 20 px. Portati a `1 PIXELS` 23 nodi nelle main, 5 + 39 fra `.breadcrumbs-item`,
  `media_wizard` e i testi annidati di abstract e `hero-intro`, 21 override sulle bande. Restano solo le calibrazioni
  puntuali già misurate (`card-default_call` 5% = 1 px, tre valori su `scheda-default`/`brand`). Nessuno stile staccato.
- §14-quater ✅ ri-censita: **8 blocchi su 221**, non 32, e la causa era la **larghezza della sezione**, non il padding.
  Allargate sei sezioni quanto serviva (+1 … +66), `box-message-head-my-poste` (+382) portato a `body` verticale con la
  didascalia sotto (il precedente del 04/09), fila di Display e Input ricollocata: zero sbordi, gutter 80.
- §40 = §72-e-bis ✅ `summary-field` ha l'asse `has-icon` con l'icona remota `016b-visibility-on-m`: le otto voci
  Password di `ui-elements-form` rendono l'icona a x 76,5 · y 29,64 come il kit, e l'hack `paddingBottom: 1,64` è tolto.
- §59 ✅ le CTA di `card-default` restano un frame (il `.pull-right` non ha carrier in `button-group`), in cima come nel
  kit, con la ragione nella descrizione. §36 ✅ non è un doppione: due cascate della stessa classe, scelta scritta nella
  descrizione di `list-file`. §38 ✅ misurata. §39 ✅ tag 128 → 134 contro 133,69 (scatola dell'icona a 24; 0,31 nominato).
- §28 ✅ le ultime 8 piste (`a02`, `scheda-default`) sono istanze di `.carousel-track`: 30 su 30. §72y-septies (`home`
  xs) ✅ card dei due caroselli a y 24 come il kit (riga 16/24). §75-l-bis ✅ zero default ereditati fra le istanze di
  `panel` negli slot. §66-a ✅ il giallo è del kit (`form-esito-01`, `hub-scheda`). §101-b ✅ nessun `.btn-cta` con testo.

**Lavoro in Figma, piccolo (S)** — ✅ **tutto eseguito il 25/09 (giro 422)**: le voci stanno nei blocchi «Eseguite» qui sopra.

**Lavoro in Figma, medio o grande (M/L)** — ✅ §65 chiusa il 28/09: 2082 → **1049** frame grezzi, tutti fuori ricetta per costruzione (categorie dichiarate nella voce); le righe migrate su `form-row` o sciolte, cancello identico 196/196. §121 era già chiusa il 25/09 (l'indice la teneva aperta). ✅ Chiuse il 28/09: §13, §23, §35, §44, §65-b, §24, §29, §64, §66, §68-r1, §72y-septies; §72z-septies era già chiusa il 18/09.

**Lavoro sul repo** — ✅ §65-c + §72y-octies chiuse il 25/09 (giro 422): template per le sette fasce `content-*`, i cinque `table-row_*` e i quattro asset scoperti; join fra `nomi-set.txt` e i template: **266 set, 0 scoperti**. Dichiarate anche le sei decisioni minori (§32, §33, §37, §72-q, §85-b, §91-a).

---

## Ordine di esecuzione (05/09) — deciso qui, non per voce

L'utente ha risposto alle quattro domande del 05/09 e ha lasciato a me priorità e ordine.
L'ordine non segue la gravità delle voci ma **il costo di sbagliare l'ordine**: prima ciò che
non muove pixel e toglie una trappola a chi verrà dopo, poi la resa, e per ultimo ciò che
cambia il numero di righe del cancello.

| # | voce | perché lì | stato |
|---:|---|---|---|
| 1 | **30 · `Icon Position`** | zero pixel, e finché i due vocabolari convivono ogni passata su famiglie miste porta la trappola `setProperties` che solleva | ✅ **fatta il 05/09** |
| 2 | **4 + 28 · piste dei caroselli** | l'unica 🔴, e la ri-misura dice che il congelamento è il compenso di un difetto di card: si apre `brand` e `home` | ✅ **fatta il 05/09** (voce 4 chiusa, voce 28 da 14 a 8) |
| 3 | **31 §1 + 8-bis · la famiglia `tile`** | stessa famiglia, un giro solo: gli assi in un posto solo *e* gli addon che il kit ha in due e Figma in uno | ✅ **fatta il 05/09** (8-bis chiusa, 31 §1 chiusa: 4+4 → 2+3 varianti) |
| 4 | **variabili motion contro il kit** (nuova, utente 05/09) | indipendente dalla resa: si verifica leggendo, non scrivendo | ✅ **fatta il 05/09** (scala esatta 24/24, `swing` ritarato, 61 descrizioni, 16 keyframe letterali legati) |
| 5 | **opacità legata a variabile** (nuova, utente 05/09) | capacità Figma nuova: prima si censisce chi oggi porta un colore con alpha letterale, poi si lega | ✅ **fatta il 05/09** (`COMPOSE_COLOR`, 8 valori su 12 convertiti, resa identica alla cifra) |
| 6 | **giro sui commenti aperti** (nuova, utente 05/09) | il passo 0 di ogni giro, qui come voce a sé perché la coda è ferma dal 04/09 | ✅ **fatta il 05/09** (4 radici del 04/09 senza risposta → 0; frecce e puntini di `home` a delta 0 su 10 coppie e 12 righe di puntini) |
| 7 | **31 §2-§6 · le decisioni minori già prese** | vetrina dei contenitori, secondo criterio del tier, anteprime per modo, `.media-detailed-image-vertical`, `.ripple` | ✅ **§2-§6 eseguite il 05/09.** §3 dove i due criteri concordano (4 famiglie, non 26); §2 ha ribaltato la propria premessa — `.offcanvas-item` legava un primitivo costante e i titoli rendevano il gap ereditato. Anche la vetrina di `.offcanvas-item` è costruita |
| 8 | **14-ter · `ui-elements-form` nel ciclo** | **ultima**: porta il cancello da 200 a 204 righe, quindi va a un punto pulito — interlacciata al lavoro di resa renderebbe ambiguo ogni confronto di impronta | 🔄 al 06/09: **dieci pillole su dieci** composte, montate in `#main` **nell'ordine del kit** e misurate. La schermata scende da Σ 30270,53 a **Σ 51,84** (Δ +2,84 / −46,87 / +1,07 / +1,06) e passa da ⬜ a 🔄. Restano il cancello **VISIVO** su tutta la pagina e due residui nominati: **`Message` a sm −48,02** (dichiarato da giri) e **`Table` +1,00 da sm, +2,51 a xs**; tutto il resto e' rumore di float. ⚠ **CORREZIONE del 06/09: il «+44,02 a lg» di `Message` ESISTE**, ed è lo stesso difetto del −48 di sm. Non era una scatola non ricalcolata: l'inchiostro della stringa su una riga è **715** e la scatola Figma gliene dà **714**, quindi le due righe sono forzate e 2998,40 non è un valore che il modello attuale possa produrre. ✅ **CHIUSA il 07/09**: Σ **2,10** e **cancello visivo eseguito** su tutte e quattro le bande (giro 19). Il ciclo per schermata non ha più schermate aperte |

> **Le due risposte dell'utente che vincolano l'ordine.** «Apro la schermata e correggo
> entrambi»: quando la correzione di un modello fa emergere un difetto su una schermata chiusa
> a Σ 0, le altezze si muovono finché non tornano al valore del **kit** — un Σ 0 ottenuto con
> un compenso non è un Σ 0. E `ui-elements-form` **entra nel ciclo**, col taglio dell'Iconset
> fatto lato kit in `ssi_inline.py` e non nascondendo un nodo in Figma.

---

## Decisioni dell'utente del 10/09 — nove risposte, e che cosa autorizzano

Prese rispondendo a tre giri di domande. **Ognuna è riportata anche in coda alla voce che
governa**: una decisione che vive in un posto solo è a un censimento di distanza dall'essere
cancellata (è la classe del grigio «Crescere sostenibili»).

| voce | decisione | che cosa autorizza |
|---|---|---|
| **68 · Code Connect** | **due rampe distinte** | si crea `recipe/xs-12-md-10-push-1` accanto a `xs-12-md-10`, si migrano le istanze e si riscrivono le due mappe dai nomi vivi. Il kit rende quella larghezza **57 volte col push e 8 senza**: stessa larghezza, due modelli |
| **66-b · tier** | **vince il criterio scritto** | `.carousel-dot` (140 istanze in slot) e `.progress-bar-item` (88) tornano **building block**, quindi pubblicati; `.progress-bar-circle` resta atom (0 autorate, il criterio concorda). Il retier del 09/09 si revoca **nominandolo**, come le due volte precedenti |
| **66-a · multiwrap** | **lo modellano entrambe** | `content-pills` prende lo stesso asse di `content-cards` e la sua descrizione, che oggi dichiara il contrario, va riscritta. Il kit ha il caso da tutt'e due le parti: **12 fasce card** con titolo separato (12 su 12 multiwrap) e **14 fasce a pillola** dentro un multiwrap |
| **67 · `form-fieldset`** | **asse visivo + property** | l'asse tiene solo ciò che si vede (`label-like` \| nessuna legend visibile); `sr-only` diventa una **property booleana non visiva letta solo da Code Connect**. Ragione: `.sr-only` è `position:absolute; width:1px; clip:rect(0,0,0,0)` (`bootstrap.css:1153`), quindi sul canvas è **indistinguibile** da «nessuna legend» — due varianti che rendono identiche non sono due varianti. Il template continua a emettere l'attributo, o si perde accessibilità nel markup generato |
| **67-bis · `cosa-ti-serve`** ✅ *fatto il 24/09 (giro 418): cartiglio EXAMPLE, 5 colori `tier/example/*`* | **diventa un ESEMPIO** (tier arancio) | né ritirato né tenuto come componente: 0 istanze e nessuna ancora nel kit lo rendono materiale di documentazione, non di libreria |
| **68 · fasce in bozza** | **costruiscile** | `content-campaign` e `content-showcase` prendono il proprio COMPONENT come le altre quattro, con la misura kit-side davanti |
| **63 · `menu`** | **congelata com'è** | resta nel ciclo con la divergenza **scritta nella descrizione**: modella lo stato «radice» del drilldown, che il kit non rende e non sa produrre (le quattro funzioni sono commentate). Niente ritiro, niente riempimento |
| **29 · `link-lever`** | **migra tutte e quattro** | `bacheca`, `conti`, `carte` e `hub-indice` passano dalla `ul` composta a mano al componente. Le prime tre sono schermate chiuse: migrazione **a geometria verificata** prima/dopo, non a fiducia |
| **60 · spaziature** | **opportunistico** | nessuna campagna dedicata sui 3622 letterali: si legano le spaziature di una famiglia **quando quella famiglia si apre per altro**, con la misura kit-side già in mano |

> **Una risposta dell'utente ha cambiato la domanda, non solo scelto fra le opzioni.** Sulla
> §67 avevo proposto tre valori d'asse (`sr-only \| label-like \| nessuna`) contando le forme del
> kit; la domanda giusta era *«questa differenza si VEDE?»*, e la risposta è no. Il criterio che
> separa un asse da una property non è quante forme ha il kit: è se il canvas le distingue — e
> `Is Link` era già il precedente, scritto in `CLAUDE.md`, che non avevo applicato.

> **Difetto del KIT da segnalare, uscito da qui**: il kit ha **59 fieldset e 49 legend**, quindi
> **10 fieldset senza nessun nome accessibile**. 42 su 59 portano `sr-only`, quindi la
> convenzione è chiara e quei dieci sono una dimenticanza, non una terza forma da modellare.
> Va in `CENSIMENTO.md`, non in una variante Figma.

---

## 🔴 Resa — la misura c'è, si esegue

### 1. ~~`button-default`: il kit ha TRE padding orizzontali~~ — CHIUSA il 04/09

**96 nodi corretti, zero pixel di altezza**, cancello identico riga per riga (impronte FNV
3722701944 · 3799039282 · 3548158092 · 3036692565). 85 istanze portate al valore di `Margin`
che la **posizione** impone (il fratello adiacente del kit, cercato in Figma dopo aver
risalito i wrapper monofiglio), 11 override di padding `4/4` tolti dalla radice — erano il
compensatore che rendeva il difetto invisibile — e il terzo caso costruito:
`Margin=responsive` (4 varianti) legato a **`component/button/group/responsive-margin`**,
gemello per modo di `responsive-size`. Corretta anche l'ancora falsa del template
(`Margin=none` → `m-0`, che è un'utility di margine ortogonale). Larghezze contro il kit
entro 0,9 su tutti e 96.

⚠ **La mappa delle famiglie è stata ri-censita il 04/09, e nessuno dei suoi numeri si
riproduceva**: `home` è **17 contro 17** e `brand` **13 contro 13** — il censimento che aveva
prodotto il «17 contro 10» non contava `button-default-on-intro` e non scendeva negli slot.
Lo scarto vero a xs è **11 nodi su 7 pagine**, e il difetto grosso era che «Nascondi saldi»
(conti e carte, 8 bande) risulta *mancante* perché è un **FRAME grezzo col selettore nel
nome** — e un censimento che conta le istanze per famiglia è cieco ai grezzi per costruzione.
Corretti gli 8 al kit alla cifra (34 / 133,05); il resto sta nella voce 12-ter.

📄 [`scratchpad/famiglia-button-default-padding.md`](scratchpad/famiglia-button-default-padding.md) §6

⚠ **Ri-censita il 06/09 dall'altra sessione, prima di eseguirla, e confermata chiusa**: il join
per coordinate fra il kit e i 204 frame di pagina dà **177 coppie e zero divergenze** di
`Size`/`Margin`, con le larghezze rese entro 1,5px. Sotto c'era però un difetto vero, chiuso
nello stesso giro: il **template** emetteva `m-0` su 164 bottoni dove il kit ne ha 12, e a md·lg
mancava la combinazione `Size=default, Margin=responsive`, quindi `.btn-responsive` non veniva
emessa mai. Dettaglio in [`scratchpad/btn-default/RAPPORTO.md`](scratchpad/btn-default/RAPPORTO.md).
*Due sessioni hanno misurato lo stesso fatto e scritto due implementazioni del template: a
decidere è stato il kit — `.btn-responsive` **sostituisce** `.btn-xs` (13 occorrenze, zero
insieme), quindi non si concatena.*

⚠ Residuo dichiarato: «Contatta» su `index · MyPoste` rende **90 contro 93,52**. Non è padding
(`padX` 0 su tutti e due i lati) — è il contenuto della coppia icona + gap + etichetta, e vale
un bottone su una pagina.

### 2. ~~`outcome breakpoint=xs`: il testo va a capo alla larghezza sbagliata~~ — CHIUSA il 04/09

**Ri-censita, e diceva il difetto sbagliato.** Sulle quattro istanze vive `Description` rende
`390 · 356 · 478,22 · 589,33`, cioè il kit al centesimo: il difetto di resa **non esisteva**.
Restavano due cose vere, tutte e due chiuse a **gate identico riga per riga** (impronte
3722701944 · 3799039282 · 3548158092 · 3036692565):

- **la tela della variante xs**, `FIXED 336` con dentro un TEXT `FIXED 390` ritagliato →
  portata a **390**, la larghezza che il kit dà alla `.main-pills` a 414. Le istanze sono
  `FILL`, quindi non si muovono;
- **l'illustrazione, resa l'11,5 % più piccola del kit** — il difetto vero, che la voce non
  nominava. Il PNG del kit non ha bordi trasparenti (inchiostro 161×141 = la scatola);
  l'illustrazione di library ha canvas 202,69×141 e inchiostro **142,1×125,25**. È la stessa
  (diff medio **4,06** per pixel fra i due render alla stessa scala). Corretta con un frame
  `img` che dichiara la scatola del kit, l'istanza riscalata di `141/125,25` e posata in
  assoluto: `img-wrap` da 202,69×181 a **161×181**, altezza invariata. Sul render a 414 il
  disco verde sta a `y 152..191` in entrambi.

⚠ La descrizione del set **dichiarava già** la divergenza, con la diagnosi sbagliata: aveva
confrontato il *canvas* dell'illustrazione remota (rapporto 1,4375) con l'*inchiostro* del PNG
(1,1418) e ne aveva concluso «due ritagli diversi, non si corregge senza deformare». I rapporti
d'inchiostro distano lo **0,64 %**.

📄 [`scratchpad/schermata-form-esito-01.md`](scratchpad/schermata-form-esito-01.md)

### 3. ~~Il separatore del breadcrumb, 3–4px più largo su 34 schermate~~ — CHIUSA il 04/09

**Il verso era sbagliato, e la voce si contraddiceva da sé** («più largo» e «parte a 294 dove
il kit la mette a 297,95» non stanno insieme). Il termine di paragone non è il `::before`
(12,78) ma la **giunzione** — che comprende i **4,5** di whitespace fra due `li`, resi al font
della `ol` e non a quello del `li` — e vale **17,28** per lo `/` e **23,88** per la freccia,
costante su tre pagine × due larghezze. Figma dava 16 e 23: più **stretto** di 1,28 e 0,88.

Portato il `wrap` a `FIXED` sulla giunzione del kit con `paddingLeft` 6,5 (5 varianti), e
sciolte le **124 istanze** che avevano tenuto la larghezza vecchia — la camminata del cancello
non scioglie un `HUG` dentro un'istanza, serve la perturbazione. Gate identico riga per riga,
zero sbordi su 80 breadcrumb resi.

⚠ **Residuo dichiarato, e la correzione lo fa PEGGIORARE**: l'inchiostro delle etichette
combacia col kit alla cifra, ma Figma arrotonda all'intero superiore la scatola di ogni TEXT,
e il separatore stretto compensava quell'accumulo (posizioni entro ±0,5 prima, entro +1,6
ora). Tenuta lo stesso perché la compensazione **dipendeva dal contenuto**: l'arrotondamento
vale fra 0 e 1 a seconda del testo, il separatore era fisso.

📄 [`scratchpad/famiglia-breadcrumb-separatore.md`](scratchpad/famiglia-breadcrumb-separatore.md)

### 4. ~~Cinque piste `slick-list` congelate~~ — CHIUSA il 05/09: **erano sei, e il difetto era la CARD**

Cancello: **quattro impronte identiche al baseline** (3722701944 · 3799039282 · 3548158092 ·
3036692565), zero stantie e zero sbordi — le otto bande di `brand` e `home` **non si sono mosse
di un centesimo** mentre il modello passava a quello del kit.

**La voce diceva il difetto sbagliato in tre punti.** Le piste congelate sono **sei** (non
cinque); i due caroselli di `home xs` erano **scambiati**; e soprattutto non era la pista a
essere corta — era **la card a essere alta**: `home` +16 e `brand` +24 alle quattro bande. Il
congelamento era il compenso, esattamente come la voce sospettava, ma di un difetto che non
nominava.

**Due cause, separate dal censimento**: 56 istanze vive di `card-default_news`, tutte e sole su
`home` e `brand`. (1) `paddingBottom: 16` sulla main, che il kit non ha — ora **legato a
`component/button/group/margin`** (8 a xs, 0 da sm), che è il `margin-bottom` del
`.btn-container` che su una `.panel-cards-basic` esce dalla card. (2) un override
`primaryAxisSizingMode: AUTO` sul `panel-heading-subinfo` delle sole 28 istanze di `brand`,
dove la main dice `FIXED 24` — la line box del kit.

**La ricetta, una per tutte e dieci le righe**: `paddingTop` 24 (xs·sm) / 32 (md·lg), pista
`traccia + 23` con `padV 8/15` e `AUTO`, `paddingBottom` **16**. Il 16 non è stato scelto: è
uscito come `riga − padT − pista` su tutte e dieci, cioè il valore che il CSS prevede
(32 del `.slick-dotted` meno i 16 che il margine negativo toglie al flusso).

📄 [`scratchpad/piste-caroselli.md`](scratchpad/piste-caroselli.md) §05/09

### 5. ~~Il marchio del footer a xs: 117 contro 124~~ — CHIUSA il 04/09

**192 bande su 200** rendono ora l'inchiostro `124 × 16,06` a `x = 2`; il kit dà `124 × 16` a
`x = 2`. Gate identico riga per riga.

Il difetto era di **due varianti su sei** (le `xs`, istanza a 118,4×16 → inchiostro
117,33×15,19); le altre quattro erano **già giuste** nella resa, con la scatola del kit
nascosta in due compensatori a due decimali (`pad` 1,43 orizzontale, 7,57 e 3,15 verticale).
Ora un frame **`logo` 128×16** dichiara la scatola dell'`img` e i padding del `wrap` tornano ai
valori del kit — **zero pixel di altezza**, perché le due varianti `HUG` perdono 0,85 dal
figlio e lo riprendono nel padding.

⚠ **Il render di pagina mentiva**: dopo la correzione dava ancora 118, e due richieste con
`maxDimension` diverso hanno restituito lo stesso file (md5 identico). Il raster del **nodo**
dà 124×16.

📄 [`scratchpad/famiglia-footer-marchio.md`](scratchpad/famiglia-footer-marchio.md)

### 5-bis. ~~`milano-cortina`: il marchio del footer è un TEXT dove il kit ha l'immagine~~ — CHIUSA il 04/09, non c'era

**La voce sbagliava l'ancora e il bersaglio.** Le righe 174-176 di
`footer-content-info-milano-cortina.html` — il `.wrap-logo` col marchio — sono **dentro un
commento HTML**: il kit lì non rende nessun marchio, e la sonda lo conferma
(`.wrap-logo non trovato` alle quattro bande). *La regola dell'ancora vale sui commenti HTML
come sul CSS morto* — quinta volta.

E il TEXT «Poste Italiane» 111×20 **non è un marchio**: sta dentro un frame `Copyright`, dice
`© Poste Italiane` ed è la prima delle tre parti di
`footer-content-extra.html:14` (`© Poste Italiane 2025 - Partita iva : 01114601006`). Il
modello è corretto su tutti e due i punti: il marchio commentato via non c'è, e il copyright
c'è.

---

### ~~5-ter. Il gap fra due bottoni affiancati~~ — CHIUSA il 04/09

Il kit ha **tre** gap fra due `.btn` adiacenti, e si scompongono invece di dedursi:
`gap = margin-right del primo + margin-left del secondo + whitespace inline`, dove il
whitespace vale **4,5** (l'avanzamento del carattere spazio in Inter Regular a 16) e c'e'
solo se nessuno dei due flotta e il contenitore non e' flex. Misurato su 50 pagine x 4
larghezze (`tools/gate/sonda_btn_gap.mjs`, base `scratchpad/btn-default/gap-kit.json`):

| gap | n | causa |
|---:|---:|---|
| **4,5** | 59 | solo whitespace (nessuna classe di allineamento) |
| **8** | 14 | `float: left` + `margin-right: 8` — `btn-container-left` (`landing`, `premium`) e `-flow` (`form-01`, `form-privacy`) |
| 20,5 | 3 | `me-3` (16) + whitespace, su `conti` |
| 16 | 1 | contenitore **flex** con `column-gap-3`, su `menu` a lg |
| negativi | 9 | il primo flotta a **destra**: ordine visivo invertito (`-flow`) |

**Il predicato che ha ordinato il lavoro non e' «e' un letterale»: e' «morde».** Sulle 200
bande `button-group` ha **144 istanze** e **124 hanno un bottone solo**, quindi il gap e'
inerte: quelle che mordono sono **20**, su sei pagine (`gamma`, `menu`, `menu-detail`,
`a03`, `b01`, `b03`) — e sono tutte e sei nel gruppo che il kit rende a **4,5**.

Fatto: creato **`measure/inline-space`** = 4,5 in `.Primitives` e legato all'`itemSpacing`
dei due slot `layout=inline` della main. ⚠ **Non in `spacing/gap/*`**: quella e' una scala
scelta (2·4·8·12·16·24·32) e un valore misurato che prende un nome di scala la fa sembrare
piu' fitta di quanto sia — la regola del 14/08 sulle frazioni, applicata a un valore che non
e' nemmeno una spaziatura ma una **metrica del carattere**. Il `layout=stacked` resta a 16,
che e' corretto (8+8 dei margini degli span `block-xs`).

Le 133 istanze inline hanno seguito la main: **6 override** (a 4, su `menu`, `menu-detail` e
`b01` a md e lg) ri-legati al token. **Cancello: 200 righe, quattro parti identiche riga per
riga** (556 345,4052) — un gap di 3,5px su bottoni corti non muove nessuna altezza, ed e'
esattamente la ragione per cui era sopravvissuto su sei schermate chiuse.

⚠ Aperta di striscio, e non e' questa voce: su `landing`, `premium`, `form-01` e
`form-privacy` il kit rende **due** bottoni affiancati e in Figma quelle istanze di
`button-group` ne hanno **uno solo** visibile — o il secondo e' un frame grezzo fuori dal
componente (documentato per `form-01`/`form-privacy`/`vol-01`), o manca. Da censire.

📄 [`scratchpad/btn-default/gap-kit.json`](scratchpad/btn-default/gap-kit.json)

---

### 6. ~~`text-field`: l'etichetta flottante sta 5px troppo in alto~~ — CHIUSA il 07/09

Eseguita nell'ordine che la voce prescriveva — **prima `select`** (controllo positivo della
ricetta), poi `text-field` — e ri-censita prima di scrivere, come la voce stessa chiedeva.
**Due dei suoi numeri erano vecchi e una delle sue premesse era falsa.**

| la voce diceva | la misura del 07/09 |
|---|---|
| «`text-field` ha 96 istanze vive su cinque schermate chiuse» | **224 su otto schermate**, sette chiuse |
| «`select` ha zero istanze vive» | ne ha **3 per banda** su `ui-elements-form`, composte nel giro 17 |
| «la banda dei 28 non è la stessa in tutte le varianti» | vero, e **non solo per `content=none`**: tre schermate non hanno affatto `.form-group-abs` |

**Il kit ha sei forme, non tre** (`tools/gate/sonda_label_abs.mjs`, **212 etichette su 51
pagine × 4 larghezze**, dati in `scratchpad/label-abs-kit.json`):

| forma | dove sta il box dell'etichetta | n |
|---|---:|---:|
| alzata, **senza** icona di stato | **3,16** dalla cima della banda | 112 |
| alzata, **con** l'icona di stato | **1,782** (inchiostro 4,782; icona a **7,94**) | 32 |
| a riposo **dentro** il campo | 34 | 64 |
| `.label-like.stable` (`top: 0`) | 0,16 | 4 |

**La ricetta, e perché un padding solo serve due figli.** `paddingTop: 2,32`,
`paddingBottom: 0` sul `label-container` (che resta `FIXED 28` con
`counterAxisAlignItems: CENTER`): il TEXT alto 24 esce a **3,16** e l'icona alta 14,44 a
**7,94** — tutti e due i valori del kit — perché **con `CENTER` conta solo la differenza dei
due padding, e ogni figlio si centra per conto proprio**. Il `2,32` è `2 × 3,16 − 4`, dove il
4 è l'avanzo della banda sul testo.

⚠ **Residuo dichiarato: 1,378 sulle varianti con icona.** `CENTER` fissa lo scarto fra i due
figli a `(24 − 14,44)/2 = 4,78`, e il kit ne chiede 6,16: la ricetta non può rendere esatte
tutte e due le forme. Scelto di rendere esatta l'icona **e** la forma senza icona (112 casi su
144), e di **nominare** il residuo nelle descrizioni dei tre set invece di nasconderlo.

**E la banda non è la stessa in tre schermate.** `landing`, `premium` e `cerca-spedizioni`
**non hanno nessun `.form-group-abs`**: le loro istanze modellano il `.form-group` **in
flusso** — etichetta `inline-block` con `margin-bottom: 4`, box a **1** dalla cima, che è la
discesa della riga inline (ed è anche il motivo per cui lì il gruppo misura 93 e non 92). Le
**32 istanze** (8 per banda) portano `paddingTop: 0, paddingBottom: 2`, con la ragione scritta
nel nome del nodo. ⚠ Quelle sei per banda avevano **già** un override di `paddingBottom`, cioè
la main non le raggiungeva: la scrittura sul `paddingTop` invece sì, e le ha lasciate in uno
stato ibrido finché non sono state portate alla ricetta in flusso. *Un override parziale su un
campo solo è la firma di un pattern diverso, non di una dimenticanza.*

**Fatto**: `text-field` (16 varianti), `select` (12 — ⚠ il frame della banda si chiamava
`label-text`, come il suo unico figlio TEXT: rinominato `label-container` con la ragione),
`text-area` (15, fatta nel giro 21). La misura, la ricetta e il residuo stanno ora nella
**descrizione dei tre set**.

**Cancello**: 204 frame, quattro impronte **identiche al baseline**
(`1451243761 · 3716707128 · 1553767267 · 3976820568`), `ok: true`, zero stantie e zero sbordi
— previsto prima di misurare, perché il contenitore resta `FIXED 28`. Cancello visivo a scala
1: «Telefono» (alzata, senza icona) da `dy=−5` a **`dx=0, dy=0`** con diff 7,74;
«Errore - Cognome» (con icona) a `dy=+1` diff **7,27** contro 11,88 a `dy=0`, cioè il residuo
di 1,378 previsto; «Codice fiscale» su `landing` (in flusso) a **`dx=0, dy=0`** diff 5,57.

📄 [`scratchpad/schermata-ui-elements-form.md`](scratchpad/schermata-ui-elements-form.md) §«L’etichetta flottante, chiusa (07/09)»

---

### 56 · ~~`select`: le varianti di feedback rendono un'icona che il kit non ha~~ — CHIUSA il 07/09

**Sei varianti spente, zero pixel**, cancello identico riga per riga sulle quattro parti
(impronte `1451243761 · 3716707128 · 1553767267 · 3976820568`, somma 678 931,6942), zero
stantie e zero sbordi. Il nodo `.input-state` resta nell'albero — spegnerlo è la forma
reversibile della decisione, e la ragione sta nella descrizione del set, che è dove il
prossimo censimento guarda prima di riaccenderlo.

**La misura** (`scratchpad/sonda-select-errore.mjs`, DOM di `ui-elements-form` a 414 e 1334,
identici): dei **cinque `.form-group.has-error`** resi, **quattro portano l'icona** (tre
`<input>` e una `<textarea>`) e **uno no, ed è il select**. E i tre `.form-group` il cui
controllo è un select — `default`, `disabled`, `has-error` — rendono l'etichetta **59,11 tutti
e tre**: non c'è niente che si sposti per far posto a un'icona. *Il positivo di controllo è
sulla stessa pagina, quindi l'assenza è una prova e non un selettore rotto.*

> ⚠ **Il predicato «il gruppo contiene un select» è troppo largo e assolve il caso
> contrario.** Alla prima corsa un `.form-group.has-warning` è uscito «col select **e** con
> l'icona», che avrebbe smentito la voce: lì il controllo è un `<input>` e il select è il
> **prefisso internazionale** dentro un `.input-group-addon`, quindi l'icona appartiene
> all'input. Il discriminante è che il select non stia in un addon — e senza quella riga la
> voce si sarebbe chiusa con la conclusione opposta.

> **E la voce diceva il difetto giusto sul tier sbagliato: la resa in pagina era già
> corretta.** Le quattro istanze vive — tutte su `ui-elements-form`, variante `error`, una per
> banda — avevano **già `visible: false`** come override, e rendono `labelW 60` (il kit dà
> 59,11, il pavimento di arrotondamento del TEXT già dichiarato). *Quando ogni consumatore
> corretto sovrascrive la stessa cosa, l'override non è una scelta editoriale: è la firma di
> una main sbagliata* — 4 su 4, e per questo la correzione non poteva muovere un pixel.

> **Nessuna BOOLEAN `show-state-icon`.** Era l'alternativa che la voce proponeva, ed è la forma
> che il file usa per una presenza; ma nel kit **nessun select la accenderebbe**, e una property
> che nessun consumatore usa è la macchina di segnaposto nascosti criticata altrove. La
> presenza si riapre il giorno in cui il kit la rende.

📄 [`scratchpad/sonda-select-errore.mjs`](scratchpad/sonda-select-errore.mjs) · descrizione del
set `select` (`2019:4719`), sezione «L'ICONA DI STATO NON VA SUL SELECT»

**E la stessa voce l'ha chiusa una seconda sessione, che ha trovato un difetto in più: cinque
varianti su sei cablavano quel nodo a `show-label`** — la property dell'**etichetta** — quindi
accendere la label avrebbe fatto comparire un badge che il kit sul `<select>` non ha. Inerte per
un accidente di composizione: i quattro consumatori vivi usano l'unica variante **non** cablata
(`error, content=placeholder`) e nessuno usa le altre cinque, ma tutte e dodici le istanze hanno
`show-label = true`, cioè esattamente il valore che lo avrebbe innescato. I tre gemelli —
`text-field`, `text-field-otp`, `text-area`, dove il kit l'icona ce l'ha — tengono il nodo
`visible: true` con `componentPropertyReferences` **vuoto**: è la variante di feedback a
dichiararlo, non una property. `select` era l'unico fuori riga. Rimosso il riferimento sulle sei
varianti; nodo lasciato spento e rinominato col divieto di ri-cablarlo.

> **Due sessioni parallele hanno chiuso la stessa voce con due misure diverse, e nessuna delle
> due è sbagliata: la prima ha spento il nodo, la seconda l'ha trovato già spento e ha nominato
> il cablaggio che restava sotto.** *Un merge fra due misure giuste non è una scelta fra due
> file: è la ricomposizione dei pezzi che ognuno dei due ha in più.*

**L'ancora, verificata dai due lati.** Il kit ha **tre** stati di `<select>` — default
(`pills-light-genericform.html:785`), disabled (`:800`), has-error (`:816`) — e in nessuno c'è
un `<img input-state-*>`. Le varianti `warning` e `valid` restano invece legittime, perché
`.has-warning .form-control` e `.has-success .form-control` esistono (`core.css:4956-4995`) e
valgono anche per un select.

<details><summary>La voce come era scritta</summary>


Trovata chiudendo la §6. Le varianti `feedback=error|warning|valid` di `select`
(`2019:4719`) portano l'icona di stato dentro il campo, come le sorelle di `text-field`. Nel
kit il `<select>` **non ce l'ha in nessuno stato**: l'icona è **markup esplicito**
(`<span class="icon"><img input-state-*.svg>`), presente in `pills-light-genericform.html`
alle righe **41-44** e **210-213** — cioè sugli `<input>` — e **assente alla 815**, che è il
select in errore. Misurato nel giro 17: l'etichetta rende 59,11 **in tutti e tre gli stati**,
quindi nel kit non c'è niente che si sposti per far posto a un'icona.

*È la regola dell'ancora applicata a un elemento invece che a una famiglia: `.form-control` in
errore è una cosa sola nel CSS, e a distinguere `<input>` da `<select>` è il markup — che
l'icona la scrive su uno e non sull'altro.*

**Che cosa serve per chiuderla**: censire i consumatori (al 07/09 `select` ha **3 istanze per
banda**, tutte su `ui-elements-form`, composte nel giro 17) e poi decidere il carrier — spegnere
il nodo sulle tre varianti, oppure una BOOLEAN `show-state-icon` di default `false`, che è la
forma che il file usa per una presenza. ⚠ Non è un difetto di valore: l'icona è quella giusta e
il colore pure, dopo il giro 23. È un elemento che nel kit non esiste.

📄 [`scratchpad/schermata-ui-elements-form.md`](scratchpad/schermata-ui-elements-form.md) §«L’etichetta flottante, chiusa (07/09)»

</details>

---

### 58. ~~L'atom `.media-detailed-image-wide` dipinge un segnaposto grigio~~ — CHIUSA il 07/09

**Trovata rispondendo al commento «usare immagini nell'atom» (`1914526724`), e il
ri-censimento ha detto PERCHE' la foto non c'era.** Cancello identico riga per riga
(impronte `1451243761 · 3716707128 · 1553767267 · 3976820568`, somma 678 931,6942), 204
frame, zero stantie e zero sbordi.

Le quattro istanze dell'atom dentro le varianti di `card-detailed-bg` puntavano a un
**ghost** (`8750:12966`, congiunzione completa verificata), non al gemello vivo omonimo
(`18462:11487`). Le pagine avevano aggirato la cosa da sole: su `cerca-risultati — xs` i tre
nodi portano la foto come **override** mentre la main restava grigia. E' la firma gia'
scritta — *quando ogni consumatore corretto sovrascrive la stessa cosa, l'override non e' una
scelta editoriale ma una main sbagliata* — con il ghost sotto.

**L'asset lo decide il kit, non il nome.** `cards-detailed-bg-01.html` da' `01b` a
`max-width: 767` (la forma **estesa**, 1486×570 @2x → 743×285) e `01a` da 768 (la
**verticale**, 620×1000 → 310×500). Era gia' nella page `Asset`: la cascata si e' chiusa al
**secondo gradino**, senza caricare niente.

> **Il gemello nella stessa famiglia era gia' corretto, ed e' quello che apre il caso senza
> il kit.** `.media-detailed-image-vertical` dipinge `01a@2x` nella **propria main**; il
> `wide` dipingeva un SOLID. Incoerenza fra fratelli; il kit ha detto solo quale dei due
> avesse ragione.

> ⚠ **La trappola dello `swapComponent` era armata su tutte e quattro.** Lo swap si porta
> dietro il `fills` del nodo che sostituisce: le istanze sono arrivate con il SOLID ereditato
> dal segnaposto del ghost, e `overrides` lo elencava su `18462:11488`. Si ripara scrivendo il
> valore della **main** — mai `resetOverrides()`, che annullerebbe lo swap.

> **La guardia che ha reso sicuro lo swap e' la firma geometrica, letta PRIMA di scrivere**:
> `655×275 | 743×285 | 334×275` identica sui due, quindi non poteva muovere un pixel — e
> infatti le quattro sono uscite `741×275` tutte e quattro. Ghost e vivo differivano **solo
> nei nomi**, e il ghost portava la specifica focus che il vivo aveva perso: riportata prima
> dello swap, altrimenti la migrazione avrebbe perso un dato.

> **Un nodo che dipinge l'asset vero non si chiama piu' SEGNAPOSTO.** Rinominato con la
> convenzione del gemello verticale — file, cartella, misura nativa, reso e focus — perche'
> altrimenti il nome dichiara un'ancora falsa e il prossimo censimento lo legge come un buco.

Verifica sul render: **82.440 colori distinti** dove prima era un grigio piatto, e diff medio
per canale **2,53** contro `01b@2x` ridotto, a offset **x=44 = centrato esatto** (contro
**113,33** del controllo negativo `01a`). *Il diff contro l'1x era 8,66: il residuo era il
file, non la foto — Figma porta l'@2x, ed e' la versione giusta da portare.*

---
### 57. ~~Il gap fra etichetta e icona in coda di `link`~~ — CHIUSA l'08/09: **erano due quantità, e a decidere è dove sta l'icona**

**Sei varianti (`link` e `title-link`), zero pixel** — cancello identico riga per riga sulle
quattro parti (`1451243761 · 3716707128 · 1553767267 · 3976820568`, somma 678 931,6942), zero
stantie e zero sbordi. Previsto prima di scrivere: il totale non cambia.

**La misura che l'ha chiusa.** La voce chiedeva «un censimento kit-side di quante icone in coda
portano davvero quel `margin-right: 4`: se è l'utility `ms-1`/`me-1` è per consumatore, se è una
regola della classe è del componente». Fatto su **988 `.btn` con icona**, 50 pagine × 414 e 1334
(`scratchpad/sonda-btn-icona-pos.mjs` → `scratchpad/btn-icona-pos.json`), e la risposta è
**tutte e due, per due quantità diverse**:

| trailing (141) | classe dell'icona | `margin-left` | gap testo⇄icona | coda dopo l'icona |
|---|---|---:|---:|---:|
| **108** | `icon` nuda | 0 | **0** | 4 |
| **33** | `icon ms-1` | 4 | **4** | 4 |

Il `margin-right: .25rem` di `.btn .icon` (`core.css:9998`) è una **regola di classe**, quindi
del componente; il `ms-1` è **utility**, quindi del consumatore. E la stessa dichiarazione rende
due cose opposte secondo la posizione: **in testa il margine È il gap** (4 su **581 casi su
581**, nessuna eccezione — `itemSpacing: 4` sulle varianti `leading` era già corretto e non è
stato toccato), **in coda cade dopo l'icona**.

**Il carrier.** `itemSpacing: 0` sulla radice delle tre varianti `trailing` e `paddingRight: 4`
sull'`icon-wrap` in coda, portato a `HUG` (24 → 28) — *il margine appartiene all'icona, non al
bottone*. Dopo, su sei varianti su sei: `label 0..33 · icona 33..57 · coda 4`, e il totale
identico (`33 + 28 = 33 + 4 + 24`).

> ⚠ **Il `paddingRight` su un `icon-wrap` `FIXED` non allarga il wrap: STRINGE l'icona.** La
> prova controllata su una variante ha mandato il glifo a `x = -2` dentro il wrap. E le tre
> sorelle divergevano già nel sizing (`hover` `HUG`, `enabled` e `pressed` `FIXED`) — l'incoerenza
> fra sorelle nominava il difetto prima che la scrittura lo producesse.

> **Un difetto che non muove la scatola è invisibile a tutti e tre i cancelli, per costruzione.**
> Totale identico prima e dopo, quindi né le 204 altezze né le fasce né il diff a blocchi
> potevano dirlo: l'unica misura che discrimina è l'**inchiostro** dei due raster a scala 1, dove
> con il blocco allineato a destra l'etichetta usciva 4 px più a sinistra.

⚠ **Residuo dichiarato, e non è di questa voce**: i 33 casi con `ms-1` sono **17 nodi distinti**,
di cui **7 con `.btn-link`** (`bacheca` ×3, `myposte-index` ×4). Quei sette erano corti di 4
**anche prima** della correzione (Figma `L+28`, kit `L+32`), quindi non sono stati peggiorati —
ma restano un override d'istanza da mettere, e cambia la **larghezza**: v. §61.

---


## 🟡 Chiedono una misura kit-side o una decisione

### ~~5-quater. `h6` non ha uno stile, e la scala heading ora lo mostra~~ — CHIUSA il 05/09

Creato **`heading/title-h6`** (14/20, letter-spacing 0,17, Semi Bold) col quartetto
`typography/heading/{size,line-height,letter-spacing,weight}/h6`, nella forma delle sei
sorelle: alias ai primitivi, cinque legami sullo stile. La scala della page Foundations passa
da sei righe a sette. Cancello: **quattro parti identiche riga per riga** al baseline
(3722701944 · 3799039282 · 3548158092 · 3036692565 = 556 345,4052), zero sbordi.

**Il censimento che la voce chiedeva, fatto.** `.h6` ha due consumatori nel kit e `<h6>` come
tag **zero** (grep sul markup, esclusi gli artefatti `__*.html`):

| consumatore | dove | resa |
|---|---|---|
| occhiello «Consiglio N» | `content-hero-double-01.html` ×3 → `hub-scheda` | `p.h6.mt-0.hidden-md.hidden-lg` — solo xs e sm |
| intestazioni di colonna | `footer-content-info.html` e la gemella milano-cortina, ~12 pagine | `h3.h6.block` — solo da md |

Misurato dal DOM alle quattro larghezze: **14/20 ls 0,17 peso 600, costante**, nessuna rampa.
Sotto 992 le colonne del footer diventano accordion e portano `component/footer/accordion-toggle`:
**non è un buco, è il kit** — e il modello Figma lo rispettava già.

Quindi la risposta alla domanda della voce è **no, non era inventario morto**: il primo
consumatore non aveva nessuno stile.

**E la consolidazione che il censimento ha reso obbligata.** `.component/footer/column-heading`
dichiarava come propria ancora **`h3.h6.block`**, cioè la classe `.h6` stessa — non due ancore
che convergono sullo stesso numero, **la stessa ancora scritta due volte**; e legava la rampa
**body** (`typography/body/size|line-height/small`) su un ruolo di heading, senza legare affatto
il letter-spacing. Ripuntati i **16 consumatori** su `heading/title-h6`: **zero pixel mossi** —
le metriche rese erano identiche, quindi è un cambio di carrier e si verifica dal fatto che non
muove niente. Censito poi sui carrier (143 742 nodi, `skipInvisibleInstanceChildren = false`):
zero residui, e **cancellato** (direttiva del 28/08). Stili di prodotto: **81 prima e dopo**.

**Chiusa strada facendo la coda di `hero-content-double`**: dieci TEXT su dieci senza nessuno
stile. Occhiello → `heading/title-h6`, corpo → `body/medium/regular`, titolo →
`heading/title-medium-h2` **con `Typography Variant = default` pinnato sul nodo**, perché il
kit a quella `h2` il pop non lo applica (le due regole sono scopate a `.content-heading` e ai
cinque contenitori di `/* Pop generic */`, e `.carousel-text-heading` non è in nessuno dei due:
misurata 24/36 a 1334). Senza il pin lo stile renderebbe **28/42 a lg**. La ragione sta nel nome
del nodo.

**Residuo dichiarato, non un difetto**: `heading/title-large` (28/42 peso **700**, costante) e
`heading/title-extralarge-h1` (28/42 peso 600, che da 992 va a 36/44) rendono **identici**
nell'anteprima del picker, che mostra il valore a xs. Il nome li distingue, la resa a xs no: è
un limite del picker, e la distinzione vive nelle descrizioni.

⚠ **Due difetti di Foundations trovati mentre si aggiornava la tavola.** Il campione di
`component/main-pills/heading` indossava **`.documentation/section-title`** — uno stile di
arredo che capita di essere 24/36 Bold — quindi la riga non documentava niente; ripuntato su
`.component/main/heading` (24/36 ls **0,19**), che è ciò che la sua stessa didascalia
dichiarava. E `component/main-pills/lead/paragraph` portava il nome di uno stile rinominato in
`.component/main/lead/paragraph`: *l'etichetta di un campione è una cache del nome*, e si
rigenera dallo stile che il campione indossa, mai dal nome del frame. Corretto anche il
conteggio della sezione, fermo a 63 dove gli stili di componente sono **59**.

### 60. Le spaziature senza precedente: 3622 letterali di prodotto — ✅ chiusa (triage 25/09)

> ✅ **Triage del 25/09 (giro 422)**: decisione dell'utente del 10/09: si legano quando la famiglia si riapre, nessuna campagna dedicata; la fetta automatica è chiusa.

> ✅ **DECISA il 10/09 — opportunistico.** Nessuna campagna dedicata: si legano le spaziature di
> una famiglia **quando quella famiglia si apre per altro**, con la misura kit-side già in mano.

*(era «§6», rinumerata l’08/09: la 6 e’ l’etichetta flottante di `text-field`, chiusa il 07/09.)*

La fetta automatica è chiusa (**540** legati col precedente univoco e costante della famiglia).
Restano **102 rampe** (precedenti validi ma per modo: si legano solo dove il consumatore la
rampa la vuole davvero), **86 ambigui** (più candidati nella stessa famiglia) e **3622 senza
precedente**, che chiedono la misura kit-side **per famiglia**.

Le prime per frequenza: `card-default-call` (`itemSpacing` 8 ×34, `paddingBottom` 8 ×18),
`card-trendy-single` (i quattro padding 24 ×7), `card-picture-stretch` (`paddingRight` 15, il
padding del vendor sulla `.slick-list`).

⚠ **La trappola di questa classe**: `setBoundVariable` su un nodo di una MAIN **cancella
l'override** che un'istanza porta su quel campo. Le altezze sono il rilevatore completo per i
campi che governano un'altezza; il residuo di larghezza va censito a parte.

🔧 Passata rieseguibile: `tools/gate/lega_spaziature.js`
📄 [`scratchpad/spaziature-legate.md`](scratchpad/spaziature-legate.md)

### 7. Le rampe `utility/spacing/*`: 31 orfane si collegano tutte, e le 8 che mancavano ora ci sono — ✅ chiusa (triage 25/09)

> ✅ **Triage del 25/09 (giro 422)**: il corpo chiude («nessuno è un lavoro rimandato»); il doppione dello stepper è chiuso nel giro 418.

Ri-censita il 04/09 sui quattro carrier (35 048 nodi delle page di libreria + alias + stili):
le orfane sono **31, non 25** — e le 7 costanti sono tutte vive.

E il kit-side dice che **nessuna va tolta**. `scratchpad/btnd/rampe_kit.py` ricostruisce, per
ogni elemento delle 50 pagine assemblate, la rampa di ogni proprietà di spaziatura nella forma
`N-sm-M-md-K` — che è esattamente il nome del token: **53 rampe distinte, 28 delle 31 orfane
con consumatori diretti** (325 usi in tutto: `3-sm-0` 65, `3-sm-2` 54, `2-sm-3` 41,
`4-md-3` 33, `3-sm-4-md-0` 32, `1-sm-2` 25 …).

⚠ Le tre che risultavano a zero — `0-sm-2-md-3`, `0-sm-4-md-5`, `0-sm-5-md-2` — **hanno
consumatori**: il kit **omette il valore base quando è 0** e scrive `my-sm-2 my-md-3`, mentre
il token lo esplicita. Normalizzando il base implicito sono **33, 3 e 33 usi**, tutti sul
`wrap-logo` del footer. *Un join che confronta due notazioni della stessa cosa produce tre
cancellazioni sbagliate, e la firma è che il «senza consumatori» compaia solo nella forma con
lo zero davanti.*

**Le 14 rampe «senza base» erano 8, ed è una misura, non una deduzione.** Le rampe sono
variabili **per modo** della collection `Responsive`: il valore a xs di una rampa senza base non
è indefinito, è **quello che l'elemento ha di suo**, e si legge dal DOM.
`scratchpad/btnd/rampe_senza_base.mjs` (50 pagine × 414·768·1024·1334) dà la quadrupla di
ognuna, e il join **per valori** coi 41 token esistenti dice che **sei delle quattordici non
mancavano affatto**:

| dichiarata nel markup | quadrupla misurata | token |
|---|---|---|
| `md-2` · `md-4` · `sm-4-md-5` · `sm-2-md-3` · `sm-5-md-2` | 0/0/8/8 · 0/0/24/24 · 0/24/32/32 · 0/8/16/16 · 0/32/8/8 | **esistono** (`0-…`) |
| `sm-2` (`my-1 mt-sm-2`) · `sm-3` (`my-1 mt-sm-3`) | 4/8/8/8 · 4/16/16/16 | **esistono** (`1-sm-2`, `1-sm-3`) |
| `md-1` (`pt-3 py-md-1`, lato top) · `sm-2` (`mb-3 my-sm-2`, bottom) · `sm-0` (bottom) | 16/16/4/4 · 16/8/8/8 · 8/0/0/0 | **esistono** (`3-md-1`, `3-sm-2`, `2-sm-0`) |

**Create le 8 che mancavano davvero**, per alias ai costanti come le sorelle, scopes
`WIDTH_HEIGHT, GAP`, con l'ancora misurata in descrizione:
`0-md-1` (0/0/4/4) · `0-md-3` (0/0/16/16) · `0-md-5` (0/0/32/32) · `0-sm-3` (0/16/16/16) ·
`0-sm-5` (0/32/32/32) · **`2-lg-3`** (8/8/8/16) · **`2-sm-1`** (8/4/4/4) · **`4-sm-0`**
(24/0/0/0). Famiglia **41 → 49**; gate identico riga per riga su tutte e quattro le parti — una
variabile senza consumatori non muove un pixel.

⚠ **Le ultime tre portano una dichiarazione, perché il loro nome mente sul markup**: il valore
base non viene da un'utility ma dal CSS dell'elemento — gli 8 di `2-lg-3` sono il
`margin-bottom` dell'`h2`, i 24 di `4-sm-0` il suo `margin-top`, gli 8 di `2-sm-1` un `mb-2`
su un'altra proprietà. Chi cerca `mb-2` o `mt-4` nel markup non li trova, ed è corretto così.

**Fuori dalla tokenizzazione, e dichiarato**: `m-auto` (è una **centratura**, in Figma un
allineamento, non un valore), il `padding-bottom: 10` della `.social-bar` (`core.css:11531`,
non un passo della scala) e il `-12` del margine negativo della `.row`, che questo file modella
col padding della colonna.

**Che cosa resta — misurato il 06/09, ed era un decimo di quello che la voce diceva.** Il
cablaggio non è «325+ nodi»: sui 204 frame di pagina le chiavi di spaziatura presenti a tutte
e quattro le bande sono **10 365**, e quelle che **variano** fra le bande sono **110 (1 %)** —
la spaziatura responsive delle pagine è già quasi tutta portata da variabili. Di quelle 110,
**72 coincidono per valore** con una rampa, ma il valore non decide il nome (8·0·0·0 è anche
`component/button/group/margin`, 16·24·24·24 è il valore di **dieci** token di componente, e i
valori composti cadono sui gradini per aritmetica). Il predicato falsificabile è la **classe
scritta nel nome del nodo**, con la cascata Bootstrap ricostruita per intero: **8 su 110**,
cablate il 06/09 (32 legami, 0 saltati, gate identico riga per riga). I 102 rifiutati sono in
tre classi — nominati da un token di componente ancorato, valori composti senza classe, e le
**misure locali già dichiarate nel nome** di `ui-elements-form`: nessuno è un lavoro rimandato.

✅ **Chiusa il 24/09 (giro 418)** — `component/stepper/margin-top` duplicava `utility/spacing/0-sm-5`
(0·32·32·32 risolti, identici ai quattro modi). L'ancora è **`row mt-sm-5`** attorno a `.stepper`
(`form-01.shtml:123`, `form-privacy`), cioè l'utility e non una misura del componente: il `paddingTop`
del main `stepper` (2354:8649), unico consumatore su 16 page di libreria e sulle 204 bande (19 622
nodi, zero legami), è ora legato a `utility/spacing/0-sm-5` e il doppione è cancellato. ⚠ La premessa
«scopes `GAP` soltanto, quindi su un `paddingTop` non è utilizzabile» era **falsa**: in Figma l'ambito
`GAP` copre gap **e** padding, e anche l'utility ha solo `GAP`.

✅ E il reperto di **pin** su `scheda-default` (0·24·24·24 contro `0-md-4` = 0·0·24·24) **non
riproduce più**: il 24/09 nessun nodo delle quattro bande è legato a `0-md-4`, e sulle 204 bande
(19 622 nodi, slot compresi) i nodi con un modo `Responsive` esplicito **diverso dalla propria
banda** sono **zero**. Sanato da un giro successivo al 06/09 (con ogni probabilità il collasso delle
varianti di `panel` a variabile per modo).

📄 [`scratchpad/pulizia-token-06-09.md`](scratchpad/pulizia-token-06-09.md) §passo 6

### 8. Le `col-*` con la larghezza scritta a mano — ridotta il 04/09: **il numero era il predicato** — ⚪ dichiarata (triage 25/09)

> ⚪ **Triage del 25/09 (giro 422)**: 15 numeri congelati su 16 combaciano al centesimo col kit: sono frazioni di righe annidate che nessun token di griglia può portare (limite del modello a una base sola). Il sedicesimo è 8-bis, chiusa.

**Fatto**: 42 conversioni `FIXED -> FILL` neutre, gate identico alla cifra su tutte e quattro
le parti (3722701944 / 3799039282 / 3548158092 / 3036692565, somma 556 345,4052), zero stantie
e zero sbordi. Restano **97 `FIXED` senza carrier**, e non sono un difetto di resa.

**La popolazione vera** (censita sui 200 frame, dentro gli SLOT e fuori dalle istanze):
**1289 `col-*` di pagina** - **1107 `FILL`**, 81 `FIXED` legati, **97 `FIXED` senza carrier**,
4 `HUG`. Il «329 su 457 portano un numero» contava anche i `FILL`, che sono la forma **giusta**
per una colonna piena e non chiedono nessun token: il predicato che ordina il lavoro non e'
«ha un carrier» ma `layoutSizingHorizontal`.

**Il rilevatore che ha partizionato i 137** e' quello che questo progetto usa quando il valore
da solo non si giudica: **scrivi `FILL` e guarda se si muove**, ripristinando chi si muove.
42 neutri (il congelamento se ne va senza muovere un pixel: quella cella e' piena, e `FILL` da'
lo stesso numero), 94 che si muovono - colonne **non piene** in righe con fratelli disuguali,
dove Figma divide lo spazio libero in parti **uguali** e `FILL` e' sbagliato per costruzione
(`col-sm-3` di `cerca-spedizioni` a sm: 149,5 -> 323).

**E i numeri congelati sono quelli del kit.** Misurati dal DOM 16 campioni su 5 pagine x 4
larghezze (`scratchpad/btnd/sonda_colfix.mjs`, dati in `colfix.json`), **15 combaciano al
centesimo**: `scheda-default` `col-sm-3` 149,5 / 164,33 / 206 e `col-sm-7` 410 / 444,59 /
541,83; `login` `col-sm-9` 496,5 / 661,5 / 811,5 e `col-md-5` 468,5 / 250 / 312,5; `posteid`
`col-md-7` 538,33 e `col-md-5` 377,66; `cerca-spedizioni` `col-sm-3` 149,5 / 204,5 / 254,5.
**Non e' un difetto di resa: e' un difetto di modello su valori che nessun token di griglia
puo' portare**, perche' sono frazioni di righe **annidate** (`.tile-col.flex-grow-2`,
`.panel-body`, celle dentro celle) o di ripartizioni miste - lo stesso limite gia' scritto per
`.building-blocks/table/row`. Cablarli chiede un carrier nuovo per famiglia, non `tech/grid/*`.

⚠ **Il sedicesimo e' il reperto, ed e' su una schermata CHIUSA a Sigma 0** - v. 8-bis.

⚠ **Fatto del kit da non ri-derivare: `gx-3` e' un gutter di 16 (8+8), non 24** - `padding: 8px`
sulla cella e `margin: 0 -8` sulla riga, misurato su `bacheca` alle quattro larghezze. Quindi
il contenuto di una cella `gx-3` e' `box - 16`; chi applica la convenzione `contenuto = box - 24`
di `tech/grid/width/*` a una riga `gx-3` sbaglia di 8. Le righe `.row` normali restano 12/12.

### 8-bis. ~~`bacheca`: la riga annidata del tile e' +3,19~~ — CHIUSA il 05/09: **erano due difetti, non uno**

Diario in [`scratchpad/famiglia-tile.md`](scratchpad/famiglia-tile.md); misure in
`scratchpad/tile-kit.json`, sonda `scratchpad/sonda-tile.mjs`.

⚠ **La voce diceva il difetto sbagliato in tre modi**, e il ri-censimento li ha corretti tutti:
Figma gli addon li ha **due** e non uno (`Leading` e `Actions`) — a essere sbagliata era la
**scatola** di `Leading`, 18 dove il kit da' 27,19; gli addon li ha **`bacheca` sola**, 8 istanze
e non «64 su 5 slug»; e **`posteid` non e' un consumatore**, i suoi sei `.panel-tile` rendono
**0x0** a tutte e quattro le bande.

**Il carrier esisteva e portava i valori sbagliati.** `component/tile/row/padding-right-actions`
valeva `0 · 46 · 46 · 46` e vale ora **`16 · 40 · 40 · 40`**: il 46 riservava per un `Actions` da
**30** (la scatola di `button-icon Size=xs`) invece che per i **24** del kit, e lo 0 a xs leggeva
l'uscita dal flusso come assenza di riserva, dimenticando che il `margin-right: 16` resta
(`.tile-col:has(+ .tile-col-addon)`, `core.css:5785`, ha specificita' maggiore del
`.tile-col { margin:0 }` della media query, `core.css:6716`) — e il kit infatti **sborda a xs**.

Con `Leading` a 27,19 (padding 5 / 4,19 sullo slot: il kit disegna la casella 18x18 a x=5) e gap
16, `Fields` esce **296,81 · 586,81 · 806,81 · 1006,81**, il kit alle quattro bande. Rimodellata
anche la `.row.gx-3` annidata — larga `Fields + 16` e sporgente di 8 per lato, celle a larghezza
di **scatola** `riga x N/12` — e le sue celle combaciano col kit al centesimo.

**Cancello: quattro impronte identiche alla cifra**, zero altezze mosse. Era di sola larghezza.

⚠ **Fatto del kit gia' misurato**: `gx-3` e' un gutter di **16** (8+8), non 24 - v. voce 8.

### 9. ~~`profilo`: 30px che si compensano dentro una schermata a Σ 0~~ — CHIUSA il 04/09

**Erano due voci, e una era già chiusa.** L'allineamento fra le card di una stessa riga
tornava da un giro precedente (tutte e cinque misurano 312 a md e 288 a lg, alle y del kit); e
la griglia era esatta alla cifra su tutte e quattro le bande.

I 30px erano **un campo solo**: il `panel-body` era `FILL/HUG` dove
`.panel-cards.mode-ctaset .panel-body` è `flex: 1` (`core.css:9164`), cioè assorbe lo slack che
`doEqualize` crea e tiene il footer a filo del fondo. Senza assorbimento lo slack finisce sotto
e il gruppo bottoni sale. Portato a `FILL` verticale su 15 card (5 × sm·md·lg): gruppo a
**223 · 247 · 223**, il kit alla cifra. ⚠ A xs resta `HUG`, ed è giusto — lì l'equalizzazione è
spenta e non c'è slack. Correzione sull'**istanza** perché `mode-ctaset` è un modificatore del
consumatore, non un asse di `card-default`, e `profilo` è l'unica pagina le cui card sono
`FILL` verticale. Diario in
[`scratchpad/schermata-profilo-2.md`](scratchpad/schermata-profilo-2.md).

### 10. ~~`text-field-search`: il placeholder comincia 3px più in là~~ — CHIUSA il 04/09, non c'era

Ri-misurata su tutti e due i lati. **Kit**: `.form-searchbar .form-control` ha
`border-left: 1px` e `padding-left: 32`, quindi il testo comincia a **33** (misurato su
`documentale` a 414 e 1334). **Figma**: il set porta `paddingLeft: 1` sulla radice e `32` sul
`Text Container`, e il TEXT esce a **x = 33** su tutte e tre le varianti — e su **tutte le
istanze di pagina**, censite: `x=33, padL=1` senza eccezioni. Il 36 non esiste.

⚠ E le «97 istanze» erano **36** sui frame di pagina (18 per metà del taglio): ottava volta che
un numero di backlog va ri-censito prima di essere usato per dimensionare un lavoro.

### 11. ~~`home`: la fascia del multiwrap occupa 592 dove il kit ne dà 530~~ — CHIUSA il 04/09

**La voce diceva il difetto sbagliato, e per metà descriveva una cosa che non c'era.** I vuoti
non mancavano: lo slot rendeva 566 · 574 · 626 · 592, cioè il `#content-main` del kit **alla
cifra**, e il `col-xs-12` portava `45/33` a xs·sm e `45/41` a md·lg — dove 45 è `1 + 28 + 16` e
33 è `32 + 1`, i numeri del kit. Mancavano invece **le due onde**: il blocco montava `.content`
generico invece di `.content-multiwrap`, che l'asse `pattern` ce l'ha e ha **già la variante
`02`** con l'asset giusto (`bg-pattern-content-02-cyan`). Nove pagine su dieci l'avevano; `home`
era la decima.

Fatto: swap del blocco a `.content-multiwrap pattern=02` sulle quattro bande, padding
riequilibrati perché la geometria non si muova, e l'onda inferiore **spenta a xs e sm**, dove il
kit non la rende (il `.content-wrap` che porta l'`::after` lì misura `h=0` a `y=0` nel
documento). Verifica: le quattro parti del cancello identiche alla cifra, e le due giunzioni
campionate riga per riga contro il kit — **conteggi di pixel identici, scarto di 1 px** (il
`padding: 1px` del blocco, già accettato su `a01`). Diario in
[`scratchpad/schermata-home.md`](scratchpad/schermata-home.md).

### 12. ~~`advantage-detail-spec/contenitore`: tre portatori della stessa presenza~~ — CHIUSA il 04/09

**Dei tre portatori ne restava uno, e non era quello che la voce descriveva.**

- La property orfana **`has border` non esiste più**: il set dichiara `has subinfo`, `has info`,
  `has regular price`, `type`, `color`. Rimossa da un giro sulle orfane.
- Il **`maxWidth: 1` non è un residuo del morsetto**: è il valore **GREZZO** del campo, che il
  legame scavalca. `minWidth` e `maxWidth` sono legati a un token per modo (`0 · 24 · 32 · 32`)
  e `resolveForConsumer` sul nodo dà **0** a xs, cioè il nodo sparisce dove il kit non ha il
  filetto. È la stessa forma già nota per i `fills`, col verso opposto: lì il render legge il
  grezzo, qui il layout risolve.
- Restava il **nome**: `component/card/detailed/advantage-{has-border-left,border-distance}`
  dichiarava un gruppo che **non ha nessun consumatore** di quei token — i nove sono le varianti
  di `.advantage-detail-spec-container`, censite su tutte le page di libreria. Rinominati in
  `component/advantage-detail-spec/{has-border-left,border-distance}`, con l'ancora nella
  descrizione (`border-sm-left` a `core.css:2628`/`:2773`; `ps-sm-4` + `ps-md-5`). Gate identico
  alla cifra: una rinomina non muove un pixel.

### 12-bis. La mappa delle famiglie dei bottoni — ridotta il 04/09: **il grosso era altrove** — ✅ chiusa il 25/09 (giro 422, v. indice)

Ri-censita prima di eseguirla, e i tre casi che la voce citava come «Figma **0**» erano tutti e
tre descritti male:

| | la voce diceva | la misura dice |
|---|---|---|
| `b01` | kit 1, Figma **0** | i quattro bottoni ci sono e combaciano al pixel — **tranne a sm**, dove Figma è a `x=272,5` contro i `241` del kit (**31,5 px**) |
| `menu` | kit 1, Figma **0** | c'è a md e lg (`button-default-on-intro`, 174×52, al pixel); manca a **xs e sm** |
| `posteid` | kit 2, Figma **0** | ci sono tutti e tre, **resi da FRAME grezzi** — istanze scollegate, non assenza |

Da `posteid` è uscito il difetto vero, che è di **libreria** e non di pagina: **14 istanze di
bottone scollegate dentro le main di tre famiglie su `Card`**, ricomposte il 04/09 a geometria
identica alla cifra (v. `CLAUDE.md`).

**Che cosa resta**, e ora è piccolo: lo scostamento di `b01 — sm`, i due `.btn-responsive` di
`menu` a xs·sm, e i tre `.btn-link` di `menu` (`Torna a tutti i prodotti`, `Bacheca`,
`Le tue prenotazioni`) che non compaiono fra le istanze rese. Il join geometrico per nodo è la
strada; la base kit con le coordinate è `scratchpad/btnd/kit-xy.json` (383 righe, 15 pagine × 4
larghezze), e il lato Figma si estrae con lo stesso script del giro del 04/09.

### 12-ter. ~~I bottoni grezzi col SELETTORE nel nome — ~44~~ — CHIUSA il 04/09: **erano 8**

**Il numero era il predicato, per la terza volta in un giorno.** «Nome = tag seguito da
selettore, e il nome contiene `.btn`» prende anche i **contenitori** (`p.btn-container.my-2`,
`p.text-md-right`, `p.btn-container-center`) e gli **involucri** — un FRAME il cui unico figlio
e’ gia’ un’istanza di bottone. A xs dava **12**; i grezzi veri erano **2**.

**Il predicato che regge e’ l’ANATOMIA**, lo stesso del 04/09 sulle page di libreria: un FRAME
con un figlio diretto chiamato `focus-ring`. Su tutti e 200 i frame: **8 grezzi**, e sono tutti
lo stesso bottone — «Nascondi saldi» di `conti` e `carte` × 4 bande. Gli **involucri sono 209
alla sola banda xs e sono legittimi**: `left`/`right` dell’header, `heading` con la ragione nel
nome, `content-filter-button`, `col-*`, `btn-container` — contenitori del kit che *contengono*
un bottone.

**Ricomposti**: il grezzo era uno solo, dentro il main `box-summary-account`, con l’anatomia
completa (root `HUG` + stroke incluso, due `wrap`, icona, TEXT `label` spento, `motion · ripple`,
`focus-ring`). Sostituito con un’istanza di `button-default` (`Size=xs, Margin=none,
Icon Position=default, Is Link=false` — nel kit e’ un «button»), e le 8 istanze riportate ai
valori per banda: **34x30 con l’icona a 5 da entrambi i lati** a xs, **133,05x36 con l’icona a 5
e 104,05 a destra** da sm — il kit alla cifra su 8 su 8. Il main rende **26x30**, identico al
grezzo che sostituisce, e il gate e’ identico su tutte e quattro le parti.

⚠ **`Has Label` ha reso possibile la ricomposizione**: senza, il caso a xs non era esprimibile
se non con un override `visible` muto. E il `ms-1` dell’icona resta scritto sull’istanza per
banda — gap 3,05 con l’etichetta, padding 4 senza — perche’ cambia carrier con la presenza.

**Restano** (misurati, non eseguiti): il `.btn-link` «Alfredo Cutolo» di `posteid` (140,28x24),
assente; `menu` senza `.btn-responsive` «Scopri di piu’» (129,97x36) e `.btn-link` «Torna a
tutti i prodotti e servizi» (206,27x24).

📄 [`scratchpad/famiglia-button-default-mappa.md`](scratchpad/famiglia-button-default-mappa.md)

### ~~12-quater~~. CHIUSA il 18/09 (giro 390): il predicato era inapplicabile, e ora c'è un rilevatore

**Misura di oggi: zero artefatti.** Ma la voce si chiudeva *«finché ogni sonda non ha il proprio
`finally`»*, e quel predicato non si può soddisfare — perché è sbagliato.

⚠ **A creare gli artefatti non sono le sonde: è `tools/ssi_inline.py`, e per contratto.** Assembla
una pagina del kit risolvendo le direttive SSI e la scrive dove gli si dice: quel file **è il suo
prodotto**, quindi non può cancellarlo da sé. A doverlo togliere è **chi lo ha chiamato** — e i
chiamanti sono **quarantatré**, di cui **dodici senza nessuna pulizia**, molti dei quali sonde di
giri passati che non gireranno più.

> **Una regola che nessuno può verificare non è una regola: è un promemoria, e decade.** Questa è
> decaduta due volte in tre giorni — 132 il 04/09, 4 il 07/09 — e ogni volta l'ha trovata un
> censimento *che stava misurando un'altra cosa*, col numero già gonfiato. *Quando il rimedio è
> «ricordarsi», il lavoro non è applicare il rimedio: è sostituirlo con una misura.*

**Sostituita da `tools/gate/artefatti.mjs`**: cammina il kit, conta i file che cominciano per `__`,
stampa **il perimetro accanto al risultato** (senza, uno zero non si distingue da una camminata che
non è partita) ed **esce 1** se ne trova; con `--pulisci` li rimuove. Il conto si fa sul filesystem
e non con `git status`, perché non sono tracciati e `git` non li vede — che è la ragione per cui
sono sopravvissuti per giorni.

Oggi: `artefatti trovati: 0`, uscita 0.

Testo originale della voce:

#### 12-quater. 132 artefatti `__*.html` erano rimasti dentro il kit

Trovati il 04/09 **da un censimento che li ha contati**: le etichette nascoste dentro un `.btn`
risultavano **132** e sono **31** — gli altri 101 erano copie assemblate dalle sonde
(`__gate_pag_*` di `scatta_pagine.mjs`, `__rb_*`, `__lk_*`, `__s12_*`, `__ssl.html`, `__fl.html`),
che duplicano le stesse pagine e quindi **moltiplicano ogni conteggio sul markup**.

Rimossi (`find kit_posteit_current -name ‘__*’ -delete`; non sono tracciati da git, quindi la
pulizia non tocca il repo). **Regola**: ogni censimento sul markup del kit deve escludere i file
che cominciano per `__`, e ogni sonda che assembla una pagina deve ripulirla in un `finally` —
un artefatto che sopravvive a una corsa fallita resta li’ per giorni.

⚠ **Ri-censita il 07/09: erano tornati a 4**, e non erano miei — `__gate_pag_form_01`,
`__gate_pag_landing`, `__sonda_home`, `__sonda_posteid`, cioè quattro sonde di giri diversi.
Rimossi. *La pulizia non chiude questa voce: si accumulano da sessioni diverse, e la voce resta
aperta finché ogni sonda non ha il proprio `finally`.*

### 13. ~~Firme condivise ancora da componentizzare~~ — ✅ chiusa il 28/09

> ✅ **Ri-censita il 28/09, firma per firma.**
> - **`title + subtitle` di `abstract-default-12col`/`-6col`**: i due set non esistono più, sono confluiti in
>   `abstract-default` (12/09). Niente da condividere.
> - **`label-container` di `text-field`, `select`, `text-area`**: è un frame con un testo solo, e lo stile è lo stesso
>   (`.component/form/label`) in tutte e tre le famiglie. La firma condivisa la porta già lo stile; un componente in più
>   sarebbe un annidamento senza resa. L'apparente eccezione — tre varianti di `text-area` su `body/medium/regular` — è
>   l'etichetta **flottante dentro il campo vuoto** (`content=none`), cioè un altro ruolo.
> - **`Copyright` fra `footer` e `footer_milano-cortina`**: identico nei 12 punti, ma sbagliato in tutti e 12 allo stesso
>   modo. Nel kit è **un testo solo** (`footer-content-extra.html`, `span.block.fs-small`), in Figma erano tre TEXT in un
>   frame `WRAP`, che andava a capo solo fra un pezzo e l'altro. Ridotto a un TEXT (`FILL`, centrato, altezza derivata a
>   xs; `HUG` a destra da sm). A 414 e da sm la resa non cambia (cancello identico, x 38 · largo 339 come il kit); a 360
>   ora va a capo dove va a capo il kit. Il componente condiviso non serve: la struttura è diventata un nodo.
> - **Corpo di `card-trendy-single`/`-stretch`**: identico sulle 10 varianti, e il confronto fra fratelli ha trovato due
>   difetti. (1) Su `single` md dark il `button-group` stava **dentro** `Copy` invece che accanto (nel kit `panel-body` ha
>   due `row` sorelle, uguali in chiaro e in scuro): spostato. (2) I bottoni stavano in un frame grezzo
>   `button-group/default › Bottoni`: sostituito su tutte e 10 le varianti da un'istanza di `button-group` (`inline`,
>   `left`, stessi legami di padding), col bottone spostato nello slot. Etichette delle 12 istanze di `home` intatte,
>   cancello identico.


Il `label-container` delle tre famiglie di input; `Copyright`/`List` fra `footer` e
`footer-milano-cortina`; il corpo di `card-trendy-single`/`-stretch`; `title + subtitlexx` fra
`abstract-default-12col` e `-6col`.

### 14. ~~Lo SLOT al primo livello: `container`[FRAME] + `content`[SLOT]~~ — CHIUSA il 04/09, **era già fatta**

`.content-wrap` (`12580:40`) ha **un figlio solo, ed è già lo SLOT `container`**: porta lui
`paddingLeft/Right`, `minWidth`, `maxWidth` e `layoutGrids`, tutti e cinque **legati**. Lo
spostamento era stato eseguito nel giro sulla voce 9 il 03/09 — *«uno SLOT sa portare tutto ciò
che un container porta, e spostarlo conserva id di nodo e id di property»* — e la voce non era
stata chiusa. La prova controllata che questa voce chiedeva non serve più: il lavoro è fatto e
verificato dal gate.

**Verificato che i consumatori non siano stati svuotati**: sui 200 frame ci sono **736 slot
`container`, 734 con contenuto e 2 vuoti** — e i due vuoti sono corretti. Sono i
`.content-wrap content-bg bg-cyan sr-only` di `assistenza-home` (larghi **1**, il `margin: -1px`
di Bootstrap già documentato): un wrap per soli lettori di schermo non ha contenuto visibile.

**E il censimento della forma su tutte le page di libreria dice che non ne restano.** FRAME
monofiglio il cui unico figlio è uno SLOT, dentro un componente: **39 casi, zero puri**. 16 su
Overlay (`body`/`footer` del modal: `pad` + `gap` + `paddingBottom` legato), 2 su Card
(`box-summary`: `pad`, `gap`, `fill`, raggio legato), 2 su Navigation (i pannelli
dell'offcanvas: `pad`, `gap`, un `componentPropertyReferences`), 1 su Section (`panel-body`
dell'accordion: `pad`). I **18 rimanenti** sono gli `abstract-advantage` di `hero-intro`, che
non portano niente sul main **e sono il caso del 02/09**: portano l'utility di pagina come
override su ogni istanza, e la ragione sta scritta nel nome del nodo — `NON rimuovere`, che è
il posto dove il prossimo censimento la legge prima di cancellare.

---

### 14-bis. ~~190 istanze di pagina rendono da un componente GHOST~~ — **CHIUSA il 10/09: zero**

✅ **Nessuna istanza di prodotto rende piu’ da un ghost.** Misurato camminando i **204 frame** in
quattro parti interlacciate, con **ricorsione esplicita su `children`** e
`skipInvisibleInstanceChildren = false`: **130 548 nodi, 29 106 istanze, 0 ghost**. Le quattro
righe che la voce nominava sono cadute una per una, e tre erano gia’ risolte da altri giri:

| la voce diceva | il 10/09 |
|---|---|
| ghost `.pill-showcase-image/02/desktop/top`, 8 istanze | **variante VIVA** del set (11777:50), 3 istanze |
| ghost `.pill-showcase-image/02/mobile/top`, 2 istanze | **variante VIVA** (11777:52), 1 istanza |
| ghost `posteid-logo-spid`, 2 istanze | l’id morto (15960:4452) **non risolve piu’**; il vivo (18462:11807) ne ha 4 |
| ghost `pill-showcase/xs/right`, 0 istanze | **confermato**: ghost, zero istanze, e `remove()` resta un no-op |

⚠ **E il perimetro con cui si misura cambia il numero di un quinto.** Lo stesso censimento fatto
con `findAllWithCriteria({types:['INSTANCE']})` e lo skip al suo default trova **24 032** istanze
invece di 29 106: **−5074, il 21%**, perche’ `findAll` non attraversa gli SLOT e lo skip nasconde
il nodo, non solo il suo contenuto. Su una parte sola il divario e’ +29% (7385 contro 5730). *Le
due misure danno lo stesso verdetto — zero — ma una lo dava su tre quarti del file: quando un
censimento assolve, il numero da guardare non e’ il risultato, e’ la popolazione.*

⚠ **Resta materiale morto che nessuno script puo’ togliere: i vecchi `pill-showcase/*`.** Ne sono
emersi **tre** — `pill-showcase/md/left`, `pill-showcase/md/right`, `pill-showcase/xs/right` —
tutti col nome nello schema a slash abolito il 03/09, **zero istanze proprie**, e ognuno contiene
al suo interno un’istanza di `.pill-showcase-image`: e’ cosi’ che si sono fatti vedere, perche’
un ghost non e’ enumerabile. `remove()` e’ un **no-op silenzioso** su tutti e tre (gia’ verificato
il 07/09 su `xs/right`, riletto in chiamata pulita). **Si cancellano dall’interfaccia, a mano.**

<details><summary>Come era la voce, prima della chiusura</summary>



**9 ghost e ~190 istanze → 3 ghost e 10 istanze**, con il gate identico riga per riga. Lo
swap è stato reso sicuro dal confronto della **firma strutturale** ghost ⇄ vivo: cinque
coppie su sei erano identiche nodo per nodo. La sesta —
`advantage-detail-spec-boxed`, 84 istanze — **non lo era, e il vivo era quello giusto**
(124,7 contro 122, cioè il 124,67 del kit): dopo lo swap i box rendono il kit al centesimo.

⚠ **Restano i tre `pill-showcase`** (10 istanze, `brand` e `scheda-default`): lì il vivo ha
un **modello diverso**, non lo stesso nome — `pill-showcase` con assi `breakpoint` ×
`picture-position` contro il ghost `pill-showcase/xs/right`, e `.pill-showcase-image` con
`asset` × `preview` × `focus` contro `.pill-showcase-image/02/mobile/top`. Mappare i nomi
vecchi sui valori nuovi chiede il kit davanti: è il giro di quelle due schermate.

**`.media-detailed-image-wide` chiusa il 07/09** (v. §58): 4 istanze migrate al gemello vivo
a firma geometrica identica, main dipinta con l'asset vero, ghost a zero istanze. Restano
**4 ghost e 14 istanze**.

⚠ **E una ri-misura dello stesso giorno aveva dichiarato «3 ghost, 8 istanze, ZERO sui 204
frame di pagina»: la seconda metà è FALSA, e la voce originale aveva ragione.** Camminate le
Pagine di esempio registrando il frame di banda che contiene ogni istanza: **10 su 10 stanno
dentro un frame di banda**, e sono due schermate **chiuse** — `scheda-default` (xs·sm·md·lg)
e `brand` (xs·sm·md·lg). La causa più probabile del falso zero è quella già scritta due volte
in questo repo: `getInstancesAsync` **non vede le istanze dentro uno SLOT**, e queste vivono
nello slot di `layout/page-shell`. *Una ri-misura che restringe un perimetro va guardata con
lo stesso sospetto di una che lo allarga: qui ha «corretto» un numero giusto con uno
sbagliato, e nella direzione che fa chiudere la voce.*

Censimento fresco (camminata su tutte le page, congiunzione completa
`parent === null && !remote && !removed`):

| ghost | istanze | dove |
|---|---:|---|
| `.pill-showcase-image/02/desktop/top` | 8 | `scheda-default` e `brand`, sm·md·lg |
| `.pill-showcase-image/02/mobile/top` | 2 | `scheda-default` e `brand`, xs |
| `pill-showcase/xs/right` | 2 | `scheda-default` e `brand`, xs |
| `posteid-logo-spid` | 2 | Containment / Section (vetrina) |

⚠ E `posteid-logo-spid` è quello che la **§52** dichiara «ripuntato al gemello vivo» il 06/09:
vero del **template**, falso del file. *Un `// url=` corretto sistema il lato codice, non il
lato file* — e il gate Code Connect, che parte dal codice, vede solo la prima delle due
popolazioni.

✅ **Chiusa la parte `pill-showcase` il 07/09.** Le **12 istanze di pagina** (`brand` ×4,
`scheda-default` ×8) sono migrate su `content_showcase`, e ogni banda è tornata al baseline
alla cifra — `brand` 6489,2446 · 5401,25 · 5617,25 · 5087,25, `scheda-default` 16253,9844 ·
11083,6904 · 10611,7773 · 10557,5996 — con le **quattro impronte del cancello identiche**
(1451243761 · 3716707128 · 1553767267 · 3976820568), 204 frame, zero stantie e zero sbordi.
La ricetta è quella già provata su `content_outcome`, **tre chiamate per lotto**: inserisci
l’istanza della fascia all’indice della vecchia dentro lo SLOT `main`; sposta la card nel
`Content` della nuova e rimuovi la vecchia catena; scrivi `FILL`/`HUG` sulla card **in una
chiamata a parte**, perché dopo un `appendChild` dentro uno slot i figli letti da
`parent.children` sono proxy stantii.

⚠ **Il ghost `pill-showcase/xs/right` (`8775:197994`) NON è cancellabile dal Plugin API.**
`remove()` è un **no-op silenzioso** sia con `parent: null` sia dopo averlo ri-ancorato a
`.backup`, e la rilettura in chiamata pulita restituisce ancora il nodo con
`removed: false`. Zero istanze (`getInstancesAsync`, più zero riscontri camminando i 204
frame di pagina e le page di libreria) e nessun template Code Connect che lo citi: è
materiale morto che resta finché qualcuno non lo cancella dall’interfaccia. *Riportare
«cancellato» sarebbe falso; il fatto è «ritirato e non cancellabile via script».*

📄 [`scratchpad/code-connect-04-09.md`](scratchpad/code-connect-04-09.md)

</details>

---

### 14-ter. ~~`ui-elements-form` — nel ciclo dal 05/09~~ — CHIUSA il 07/09

⚠ **Ri-censita il 09/09 prima di eseguirla, ed era già chiusa da due giorni.** La coda diceva
«restano il cancello **VISIVO** e il residuo `Table`»: il cancello visivo è stato eseguito nel
**giro 19 del 07/09** su tutte e quattro le bande (xs **non confrontabile** — il renderer cappa a
32768 px e 414×39819 esce a 0,823 —, sm 8,69 %, md 6,90 %, lg 5,20 %), con tre correzioni a
impronta invariata; e il residuo `Table` è dentro il Σ 2,10 dichiarato. `tools/gate/tavola_stato.py`
la porta in `CHIUSE` e `IN_CORSO` è **vuoto**: il ciclo per schermata non ha più nessuna schermata
aperta. *Ogni giro scrive la chiusura nella propria sezione, mai in quella dove la voce era stata
aperta — è la ragione per cui questo file esiste, e vale anche per le voci che ci stanno dentro.*
📄 [`scratchpad/schermata-ui-elements-form.md`](scratchpad/schermata-ui-elements-form.md) §giro 19

<details><summary>Storia della voce</summary>


Richiesta dell’utente (04/09): **aggiungere a «Pagine di esempio» `pages/ui-elements-form.shtml`,
escludendo la parte in fondo con lo sprite delle icone («Iconset»)**; e la decisione fra le due
domande: **entra nel ciclo**, quindi il cancello passa da 200 a 204 righe.

**Fatto il 05/09 — kit, strumenti e guscio dei quattro frame.**

| passo | esito |
|---|---|
| taglio dell’Iconset | `TAGLI` dichiarato in `tools/ssi_inline.py`, con guardia che **si rifiuta** se non aggancia (mutation test superato) |
| misura del kit | **40521,03 · 28874,72 · 28091,58 · 27561,06** |
| sezione in Figma | **«Design language system»**, fra Login e Drawer — v. sotto: la partizione la decide `index.shtml` |
| guscio dei frame | header 52/64, hero **a delta 0 alle quattro bande**, footer 265/177/177/177, blocco pillole vuoto |
| `ATTESI` | 200 → **204** in `dump_altezze.js` e in `unisci_altezze.py`; `DA_COSTRUIRE` svuotato |
| baseline | quattro parti rigenerate — **le 200 righe preesistenti IDENTICHE** riga per riga |
| tavola STATO | rigenerata a **54 righe**, quattro colonne alte uguale (1512 = 54 × 28), margini `[80,80,80,80]` |

**La sezione è nuova perché la partizione della page la decide il kit, e il kit la mette in un
altro gruppo.** Le quattordici sezioni della fila ricalcano, nell’ordine, i tredici titoli di
«Pagine esemplificative - Poste.it» di `index.shtml`; `ui-elements-form` non è lì — sta in
**«Design language system»** (`index.shtml:110-116`), insieme a `ui-elements-cards`,
`-components` e `-applicative-components`. Inserita fra Login e Drawer con gutter 200, spostando
a destra Drawer e STATO del suo ingombro esatto: i due gutter anomali preesistenti (**182** e
**804**) sono stati *conservati*, non corretti.

**⚠ La voce diceva «tredici pillole» e sono DODICI.** L’include dell’autocomplete
(`pills-light-autocomplete-example`) è dentro un commento HTML, insieme al suo `.main-pills`:
`ui-elements-form.shtml:116-119` apre `<!-- div class="main-pills">` e chiude su `</div>  -->`,
con l’include interno scritto `< !-- #include … -- >` apposta perché non chiuda il commento
esterno. Il DOM renderizzato dà **12 figli di `#main`** (14 blocchi − 1 commentato − l’Iconset
tagliato). È la sesta volta che *la regola dell’ancora vale sui commenti HTML*, e la prima in
cui il numero era in una voce di backlog.

**Lo scope, misurato.** 40.521 px a xs contro i 16.254 di `scheda-default`, cioè **2,5 volte**;
il totale del cancello passa da 556.345 a **559.239** col solo guscio, e arriverà a ~681.000 a
schermata chiusa (**+22 % in una pagina sola**). Il conteggio che dice quanto lavoro è:
**~1245 istanze per banda, ~5000 in tutto** — il join fra le classi rese e le ancore delle
famiglie Figma, per pillola:

| # | pillola | h a lg | istanze≈ | famiglie |
|---:|---|---:|---:|---:|
| 0 | GenericForm | 6668 | 342 | 38 |
| 1 | Square controls | 660 | 14 | 1 |
| 2 | GenericForm - Table | 4541 | 62 | 16 |
| ~~3~~ | ~~Modals~~ ✂ | ~~256~~ | 5 | 13 |
| ~~4~~ | ~~Popover~~ ✂ | ~~272~~ | 6 | 8 |
| 5 | Progress Bar | 328 | 27 | 4 |
| 6 | Summary | 1403 | 66 | 19 |
| 7 | Liste | 1192 | 50 | 24 |
| 8 | Message | 2998 | 70 | 18 |
| 9 | OtherElements | 2932 | 175 | 40 |
| 10 | Buttons - Light | 2612 | 214 | 13 |
| 11 | Buttons - Dark | 2724 | 214 | 13 |

**E la premessa della voce regge: è comporre istanze, non disegnare.** Sui token di classe che
il kit rende in quelle dodici pillole, **74 sono dichiarati da una famiglia**, 44 sono
modificatori di una base dichiarata, e i **19 senza nessuna base** sono quasi tutti modificatori
sullo *stesso elemento* (`box-danger`, `box-warning`, `box-info`, `box-success`, `box-grey`,
`box-green` su `box-rack`/`box-messages`) o pezzi di `main-pills` (`area-heading` ×84,
`box-heading` ×12). ⚠ Il primo join ne dava 79 e descriveva il proprio predicato: i dump
`scratchpad/gate/figma-*.json` coprono **11 page su 14** — mancano **Card, Layout, Extra** — e
senza quelle tre `box-editable-area`, `main-pills`, `popover` e mezza famiglia Card risultano
scoperte.

**Cinque pillole su DIECI, al 05/09 — la metà.** Sette giri: [4] **Popover**, [1] **Square
controls**, [5] **Progress Bar**, [3] **Modals**, [7] **Liste**, [6] **Summary**, [8]
**Message** — e a ognuno le quattro parti del cancello sono state confrontate **riga per riga**:
le 200 righe preesistenti **non si sono mai mosse, in nessuno dei sette giri**.

⚠ Le pillole composte sono sette e quelle in pagina cinque, perché **Modals e Popover sono state
tagliate su tutti e due i lati** dopo essere state composte (decisione dell'utente, 05/09: *«sono
solo box per triggerarli»* — la vetrina mostra l'innesco, il pannello vero vive `position: fixed`
fuori dal flusso, e le due famiglie hanno già la loro sezione su Overlay). Il taglio kit-side sta
in `tools/ssi_inline.py` e si **rifiuta** se il pattern non aggancia. Il conto della schermata è
quindi su **dieci**, ed è quello che l'aritmetica del blocco verifica alla cifra.

Σ contro il kit **122154,39 → 88447,74** (`classifica.py --form`: è la distanza dal kit,
non la somma delle pillole mancanti — comprende i loro margini).

Tutte a delta 0 contro il kit alle quattro bande tranne **Message**, che chiude tre bande su
quattro e resta a **+48,02 a sm** — un limite di sistema dell'auto-layout, non un valore
(§43). Restano **[10] Buttons - Light** (2612 a lg, 214 istanze), **[11] Buttons - Dark**
(2724, 214), **[9] OtherElements** (2932, 175), **[2] Table** (4541, 62) e **[0] GenericForm**
(6668, 342).

⚠ **Le due pillole Buttons sono 428 istanze di `.button-group`, ed è la voce §35** — la regola
del `.btn-container` è stata misurata il 05/09 proprio perché sono le prossime: l'altezza del
contenitore e il gap fra due sue linee sono lo **stesso** margine del `.btn`, 8 di default e 0
dentro una `.panel-cards`.

**Composta il 05/09 anche la [5] Progress Bar** — 312 · 328 · 328 · 328, il kit alla cifra —
con quattro correzioni di famiglia a geometria invariata sui quattro consumatori di
`layout=single`: raggio delle piste legato a `component/progress/radius` (8 → **24**, perché
tutte e 14 le occorrenze del kit portano `progress-rounded`), i `kind=extra` a 4/0/0/4 col
gradiente `transparent 50% → #fff`, il divisore a 1×16 legato a
`component/progress/divider-color`. Colori delle barre come **override d'istanza**: nel kit
`#eedc00` viene dal CSS e gli altri quattro da un attributo `style=`.

**Composta il 05/09 anche la [3] Modals** — poi **tagliata** insieme a [4] Popover, v. sopra;
la misura resta valida e la ricetta è servita alle pillole dopo. 308 · 256 · 256 · 256, il kit
alla cifra, tre righe e nessun numero di altezza scritto a mano: la riga 2 a xs è uscita **152** da sé, perché
i due bottoni non entrano in 356 e vanno a capo. I due `.modal` dell'include sono **fratelli**
del wrap e al primo paint non rendono (`display: none`, h=0 alle quattro bande): misurato, non
assunto, quindi non vanno in Figma.

**Composta il 05/09 anche la [7] Liste** — 1758,8 · 1335,6 · 1263,6 · 1191,6, il kit al
centesimo su nove celle e 29 stringhe per banda, Σ **115472,06 → 109818,46**. Con lei quattro
correzioni di famiglia misurate contro il kit (`list-item family=file` da 54 a **48**;
`list-file` padding e gap del componente a 0; `list-file-item` gap del `box-body` a 11 e
l'asse `breakpoint` che mancava; lo SLOT `Content` su `box-message-rack-file`) — e **un
incidente**, sotto.

⚠ **L'incidente: uno SLOT aggiunto a una main con SESSANTA consumatori.** Il censimento
diceva «0 consumatori» ed era falso per due ragioni indipendenti — `getInstancesAsync` non
vede le istanze dentro uno SLOT, e sulla pagina il layer non porta mai il nome del componente
(`li list-file-pdf`, `box-rack box-cyan`). Ne ha **60**, su quattro schermate, e **28 hanno
perso il testo autorato**: `documentale` xs −84, `form-privacy` xs −72 e sm −24, tutte e due
**chiuse**. Ricostruito dal kit — che è la sorgente migliore di quella persa — con
`tone = neutral` (le due `ul` portano `.list-black`) e, **su `documentale` sola**, lo stile a
**14/20**, perché lì la `ul` porta anche `fs-small`. Dopo: tutte e otto le bande al kit, con i
punti di andata a capo che coincidono. *Prima di toccare una main, quante istanze ha — con un
metodo che le veda tutte.*

**Che cosa resta**: comporre le altre **sette**, una per volta, dalle piccole alle grandi per
costo di composizione — le medie (**[6] Summary** 1403, **[8] Message** 2998), poi
**[10] Buttons - Light** (2612), **[9] OtherElements** (2932), **[2] GenericForm - Table**
(4541) e infine **[0] GenericForm** (6668, 342 istanze, 38 famiglie). Il blocco che le ospita è
già montato: `.content > .container > .row > .col-sm-12 > #main`, con `.content` a
`padding-bottom: 40` e il `container` legato a `tech/grid/margin` e ai due morsetti.

**[0] GenericForm — DIECI fieldset su dieci, chiusa il 06/09.** E' l'unica pillola composta
*a pezzi*, perche' vale da sola due terzi della schermata: 9834,03 / 6802,13 / 6682,13 / 6574,13
di form contro i 40521 della pagina. Il form esce **9834,04 / 6802,13 / 6682,13 / 6574,13**,
|Δ| ≤ 0,008 alle quattro bande, residuo **zero**. ⚠ **fs9 non aveva la classe `.separator`**:
padding 0, nessun filetto, quindi niente +16 — ed e' il motivo per cui il residuo predetto dal
giro 20 (896,25 su tre bande) e' uscito alla cifra.

⚠ Questo paragrafo e' una cache di un numero che cambia a ogni giro: **si ricalcola
(`kit − form`), non si aggiorna a mano.** Il 06/09 era stale di due giri e la tabella del
diario aveva ereditato la riga sbagliata.

Il giro 18 (fs6, «Campi checkbox e radio con label relative», 1408/944/920/872) ha portato al kit
anche **`toggle-group`** — zero istanze, quindi a rischio zero: label da `body/small/regular`
(14/**20**) a `.component/form/label` (14/**24**), che e' **lo stesso difetto gia' trovato il
19/08 su `.building-blocks/summary/field`**, sulla stessa classe e con la stessa firma; gap sotto
la legend da 6 a **4**; la coda di 10 dell'ultima riga sul `paddingBottom` dello SLOT e i 24 della
`.form-group` su quello del componente; e una BOOLEAN **`show-label`** per la legend `sr-only`.
Creati `color/gray/legend` e `color/text/legend` (#333333): nel kit `.label-like` rende **due
colori e il discriminante e' il TAG** — 96 «span» a #1A1C1E, 7 «legend» a #333333, che e'
`legend { color: #333333 }` di Bootstrap (`CENSIMENTO.md` 39).

⚠ **La ricetta di composizione, pagata nel giro 3 e valida per tutte e dieci**: si costruisce
la pillola su una **istanza di `main-pills` alla radice della page sandbox**, e si sposta
l'istanza finita dentro `#main`. Un `appendChild` nello slot di una `main-pills` già annidata
in `#main` **non attecchisce e non fallisce** — la chiamata risponde con gli id e alla
rilettura in chiamata pulita lo slot è vuoto. Isolato con un controllo positivo su due slot
diversi; lo spostamento conserva il contenuto.

⚠ **Difetto di famiglia trovato costruendo l’header, e non è di questa schermata.** Il set
`header` dichiara `show-menu`, `show-search`, `show-assistance`, `show-top-bar`, e **tre varianti
su cinque non ne referenziano NESSUNA**: solo `area=public, logged-user=no` le ha tutte e quattro,
`logged-user=yes, area=public` ne ha tre. Su `area=my`, `area=vol` e `sticky-cta=yes` i quattro
interruttori sono **inerti** — impostarli non muove un pixel, e il pannello li mostra lo stesso.
È la nona occorrenza della classe «una property che esiste, è impostata giusta e non pilota
niente», e la più larga finora. Qui l’header col solo marchio è stato ottenuto per **override
d’istanza** (spenti `assistenza`, `chiudi` e il gruppo `left`, a cui è stato tolto il legame a
`component/header/main/show-left-group`); il cablaggio delle BOOLEAN è un giro di famiglia su 50
pagine, da fare col suo censimento.

~~⚠ **Trovato di passaggio e non toccato**: due gutter divergono, `Login → Drawer` **182** e
`Drawer → STATO` **804**. L’804 può essere deliberato — stacca la tavola di documentazione dalla
fila delle schermate — quindi va chiesto prima di uniformare.~~ — **CHIUSA il 06/09, e l’ipotesi
era sbagliata.** Le stesse due sezioni erano anche le uniche due della page a stare a **`y = 72`**
mentre le altre quindici sono a `y = 0`: **le due anomalie condividono gli stessi due nodi**, ed è
la firma di una deriva, non di una decisione — se l’804 fosse stato voluto, chi l’aveva scelto non
avrebbe lasciato anche la `y` fuori riga. Riportate in fila (`y = 0`, gutter **200** su tutte e
sedici le giunzioni, page da `(0,0)`, zero materiale sciolto); il cancello è identico riga per
riga, perché spostare una SECTION muove i frame con sé e le altezze non cambiano.

> **Quando due anomalie indipendenti cadono sugli stessi nodi, non sono due ipotesi da valutare
> separatamente: sono un unico evento, e la spiegazione «è deliberato» deve renderne conto di
> tutte e due.**

</details>

### 14-quater. 32 blocchi di libreria in cui il campione sborda di 32-36 — misurata il 04/09 — ✅ chiusa il 25/09 (giro 422: erano 8 su 221, v. indice)

Il commento «quando c'e' cosi' poco spazio, spostiamo la didascalia sotto» ha aperto un censimento
che dice due cose diverse. La prima e' che **la colonna della didascalia e' 332 su 193 blocchi su
193**: «stretta» non e' l'eccezione, e' la convenzione. La seconda e' che **34 blocchi su 170 con
il `body` orizzontale sbordano davvero** — il `sample tray` piu' la colonna superano il box del
`body`.

Due dei 34 sbordavano di **+268** e **+225,5** (`button on dark` e `button-default`, cioe' i due
che l'utente ha visto): li' il campione non lascia spazio alla didascalia, e sono stati portati a
`body` VERTICALE con la colonna sotto e `maxWidth 1000`, che e' la misura di prosa gia' usata su
Foundations. Il gutter della fila di Action e' tornato a 76.

**Gli altri 32 sbordano di 32, 34 o 36** — un valore *sistematico*, quindi una causa sola: quasi
certamente il padding del `body` (16+16) che il `sample tray` non sottrae quando si dimensiona
sulla larghezza della sezione. Non e' il caso della didascalia schiacciata e non si chiude
impilando: si chiude trovando chi calcola quella larghezza. Elenco riproducibile col censimento
`figli contro il box del body` (§ diario del 04/09).

---

### ~~14-quinquies~~. Gli 843 elementi che il kit non mostra mai — ✅ decisa il 24/09: **sr-only non si disegna**

✅ Decisione dell'utente: *«tutto ciò che è sr-only non deve essere rappresentato in Figma»*, con l'informazione tenuta
in Code Connect (property su un nodo spento, o testo del template). Verificato il 24/09 che il file lo fa già: la
«label disegnata su `abstract-search`» della tabella sotto **era il placeholder del campo**, che nel kit è visibile
anch'esso (`cerca.shtml:86`), e la legend di `form-fieldset` è un TEXT spento legato a `Legend` e letto dal template
con la property `sr-only`. Niente da togliere.


Nasce dal thread «vanno resi tutti visibili come fatto per fieldset». Censito il kit su tutte e
50 le pagine (`scratchpad/btnd/sonda_sronly.mjs`, `sronly.json`): **1146 elementi con una classe
`sr-*`, di cui 843 non resi mai** e 303 resi (i `sr-xs-only` sono nascondimento *responsive*, e
in Figma sono gia' booleani per modo).

| forma | n | pagine | esempio | in Figma |
|---|---:|---:|---|---|
| `span.sr-only` | 563 | 50 | «di navigazione» | property `Label` con `Has Label=false` |
| `span.slick-sr-only` | 115 | 14 | «Precedente» | — |
| `p.sr-only` | 65 | 31 | «Primo livello lorem ipsum del menu» | — |
| `h2.sr-only` | 49 | 48 | «Lorem ipsum footer titulum» | — |
| `legend.sr-only` | 31 | 17 | «Condizioni di servizio» | segnaposto generico su `form-fieldset` |
| `h1.sr-only` | 17 | 17 | «Poste.it Homepage» | — |
| `label.sr-only` | 16 | 15 | «Cerca in Poste Italiane» | ✅ disegnata su `abstract-search` |
| `div`/`ol.sr-only` | 4 | 4 | i `carousel-indicators` | set dedicato, zero istanze |

**La regola proposta, che spiega perche' il fieldset e' giusto**: si disegna cio' che e'
**contenuto** della pagina (h1, h2, legend, label, p) — chi compone deve sapere che c'e' — e
resta **property** cio' che e' il **nome accessibile** di un controllo (lo `span` dentro un
bottone), dove il pannello e' il posto giusto e disegnarlo stamperebbe un'etichetta che il kit
non mostra mai.

⚠ **Il costo va deciso prima di eseguire.** Disegnare in flusso h1, h2 di footer, legend e p fa
crescere l'altezza di **48 pagine su 50**, cioe' sposta la base del ciclo — che e' misurata
contro il kit, dove quegli elementi non occupano nulla. La forma a costo zero e' un BOOLEAN
`show sr-only` sui set che li portano, **default false**, acceso sul campione della libreria.
In attesa della risposta sul thread.

⚠ **E non e' la stessa cosa dei 91 nodi `metadata/*`** (tab 70 · offcanvas-panel 8 · tab-panel 6
· tab-tab-item 6 · tab-content 1), che non sono elementi del kit ma i **portatori** di sette
property — e su `metadata/active` e `metadata/vertical` «visibile» *e' il valore del flag*, non
una scelta di resa.

---

### 14-sexies. ~~Le otto istanze di `accordion-header-closed-lg` su `vol-01`~~ — CHIUSA il 18/09: **la premessa era falsa**

Nasce dal thread «unificare» → **«perche’ closed e open dovrebbero essere due cose diverse?»**.
Non dovrebbero: `accordion-item` ha gia’ l’asse `state = closed | open`, e i due componenti
sciolti — `accordion-header-closed-lg` e `.accordion-header-VOL-open-true` — **dichiarano la
stessa ancora** (`.pills-wrap-accordion .accordion-toggle .icon-success` dentro
`.panel-group-pills`, `core.css:9682-9765`, `vol-01.shtml` 179-260). L’unica cosa che avevano in
piu’ era la **spunta di passo completato**, che la descrizione di `accordion-item` gia’
prometteva («icona +/-, **o check di stato per i pills**») e che non era mai stata costruita.

**Fatto il 04/09**: `accordion-item` ha ora la BOOLEAN **`has check`** (default `false`) sulle tre
varianti `presentation=pills`, con l’istanza remota `dettaglio/010a-check-m` 24×24 legata a
`color/feedback/icon/success`. Altezze delle varianti invariate (45 · 106 · 45), gate identico.
Misura del kit: toggle **356×36,45** a 414 (`24px/36px 700`, padding `0 24 0 0`), spunta **24×34**
`#006d36`, pannello chiuso 86,45.

**Ritirato** `.accordion-header-VOL-open-true`: zero consumatori vivi (censiti su 12 page di
libreria e su tutte e 200 le bande). ⚠ `remove()` su un COMPONENT con istanze ghost non cancella:
lo rende **ghost** (`removed: false`, `parent: null`, 6 istanze ghost). Tolti il blocco di
cartiglio rimasto vuoto e il template Code Connect.

⚠ **Resta `accordion-header-closed-lg`, e la ragione e’ una misura che smentisce lo strumento.**
`getInstancesAsync` lo dava a **10 istanze tutte ghost**; camminando i frame di pagina ce ne sono
**8 VIVE, tutte su `vol-01`** (2 per banda) — la trappola nota, in versione peggiore, perche’ qui
il conteggio sbagliato autorizzava una cancellazione.

---

#### Chiusura del 18/09: le due ancore coincidono, le due SCATOLE no

La migrazione prescritta qui sopra — «a `accordion-item presentation=pills, state=closed, has
check=true`, conservando la geometria» — **non si fa, e non perché costi: perché porterebbe la
pagina LONTANO dal kit.** Misurato prima di eseguire, sui due lati.

**Il kit** (`sonda_dom.mjs`, `vol-01`, quattro larghezze): il pannello chiuso è
`.panel.panel-pills` **86,45**, cioè `.panel-heading` **84,4531** più i due pixel di bordo del
pannello; l’intestazione è **identica a tutte e quattro le bande** (388 · 718 · 938 · 944 di
larghezza, padding `24/16` a xs e `24/32` da sm), col toggle a **36,4531** — la line box di un
titolo 24/36 — e la spunta 24×34.

**Figma**: le 8 istanze stanno nello SLOT `Content` di un’istanza di `panel` (390×86, stroke 1,
raggio 8, un’ombra), portano il padding del kit come override e rendono **84**. Il componente
modella quindi il `.panel-heading`, e bordo, raggio e ombra li porta l’**ospite**.
`accordion-item` modella invece l’**item intero** — bordo proprio nel padding `2/1/2/1`, toggle
`16/20` — cioè la geometria dell’accordion **standard**: le sue tre varianti `presentation=pills`
dichiarano l’ancora dei pills e rendono lo standard, e hanno **ZERO consumatori sulle 204 bande**
(una istanza per variante nella sola vetrina `Accordions`). Fondere i due set porterebbe ogni
intestazione **da 84 a 45**.

> ⚠ **Due componenti che dichiarano la STESSA ancora possono modellare due LIVELLI diversi della
> cascata.** Qui l’ancora coincide alla riga di CSS (`core.css:9682-9765`) e le scatole stanno a
> due livelli: `.panel-heading` da una parte, `.panel` intero dall’altra. *Prima di fondere due
> set si confrontano le SCATOLE, non le ancore* — l’ancora dice **quale** pezzo di kit modelli,
> non **a che livello**.

**E la Σ 3,63 di `vol-01` non è un residuo: è la somma di otto arrotondamenti dichiarati.** Il
ciclo la registra come `−0,91 ×4`, e −0,91 = **2 × 0,4531**, cioè le due intestazioni di ogni
banda: la scatola di un TEXT in Figma è intera, quindi la line box 36,4531 del kit rende 36. Otto
istanze × 0,4531 = **3,625**. Non c’è niente da inseguire, e ogni tentativo di recuperare quei
4 mm ripiegherebbe una line box dentro un padding.

**Fatto in questo giro** (cancello a impronte identiche 4/4, una rinomina non muove un pixel):

- `accordion-header-closed-lg` → **`accordion-header-pills`**, sui tre carrier del nome (il
  COMPONENT, il nome del blocco di documentazione, il TEXT del cartiglio) più il `// component=`
  del template, il suo `id:`, il nome del file e la fotografia `scratchpad/cc/nomi-set.txt`. Il
  nome portava **due particelle false**: `lg` non è un breakpoint (il template lo dichiarava dal
  06/08) e `closed` è smentito da **4 istanze vive su 8**, che scambiano `020a-minus-m` perché nel
  kit il primo pannello di `vol-01` è **aperto**;
- la misura del livello è scritta nelle descrizioni di **tutti e due** i set, perché è lì che il
  prossimo censimento guarda prima di fondere (regola §7);
- divergenza dichiarata nel template: **l’aperto e il chiuso si distinguono per uno SWAP, non per
  una property**, quindi Code Connect emette `aria-expanded="false"` anche sulle quattro
  intestazioni aperte. Il carrier giusto sarebbe un asse `state` coi due indicatori legati a
  `visible`; rifarlo ora costringerebbe le 8 istanze vive a perdere lo swap
  (`resetOverrides` annulla uno `swapComponent`).

---

## ⚪ Coerenza e debito dichiarato

### 15. ~~22 stili di testo senza descrizione~~ — CHIUSA il 04/09: **120 su 120**

Ogni ancora verificata contro il CSS o **misurata dal DOM** prima di scriverla, e ogni misura
combacia con lo stile alla cifra. In due tornate: dieci il mattino (i sei `heading/*` — la parte
che la voce nominava, aperta dal 16/08 — più i due label dei bottoni e le due note), dodici il
pomeriggio.

**Le sette misurate dal DOM** (`scratchpad/btnd/sonda_stili12.mjs`, `stili12.json`):

| stile | ancora | resa |
|---|---|---|
| `abstract/hero-heading` | `#content-abstract-hero h2.h1` | 28/36 ls 0,24 (xs `:7247`, sm `:7315`) · 36/44 base `:6965` · 48/56 ls 0,32 lg `:14455` |
| `pricing/detail-unit` | `.price-detail .price-value` | 40/34 ls −0,6 peso 700 `:11704`, 36/34 a xs `:13134` |
| `pricing/detail-cent` | `.price-currency\|supcurrency\|subcurrency` `:11696` **e** `.price-supvalue\|subvalue` `:11719` | 24/26 peso 600, 20/26 a xs |
| `pricing/detail-word` | `.price-value-text` `:11712` | 32/30 peso 600; l'ls −0,6 arriva da `.price-value`, con cui la classe è **sempre accoppiata** |
| `pricing/discount` | `p.previous-offer.fw-regular > del` | 16/24 peso 400, barrato dal `line-through` di default del `del` |
| `form/supporting-text` | `.form-group .note` `:4839` | corsivo 12/18 ls 0,6 — il corsivo lo dà il **contenitore**: `span.note` fuori dal form non è corsivo |
| `link/medium-hover` | `.btn-link:hover`, `.list-arrow li a:hover`, `.menu-navigazione li a:hover` | 16/24 peso 600 + underline; il colore resta al nodo |

**Un difetto di resa trovato misurando**: `.component/consultant-name/bold` portava peso **700**
dove il kit dà **600** — ed era per giunta un doppione, perché `span.h3.title-extrasmall` *è*
l'ancora di `heading/extrasmall`. I dieci consumatori sono stati ripuntati (sei main su Section,
quattro istanze di pagina che hanno seguito): **Semi Bold su tutte e quattro le bande**, gate
identico alla cifra.

### 15-bis. ~~Cinque stili senza consumatori di prodotto~~ — CANCELLATI il 04/09 (decisione dell'utente)

`.component/consultant-name/bold` · `.component/data/body` · `.component/link/small` ·
`.component/link/large` · `.component/link/large-hover`. **Stili 120 → 115**, tavola Typography
248 → 243 righe, SECTION riportata all'altezza del contenuto (12909 → 12249, margine inferiore
da 693 a 33, che è il residuo preesistente); gutter 80 uniformi e fila a y=0. Gate delle 200
altezze **identico riga per riga**.

La guardia eseguita prima di cancellare: **111 185 nodi** — le 200 bande in quattro parti con
`skipInvisibleInstanceChildren = false`, più tutte le page di libreria — e **un solo
consumatore per stile, il campione della tavola**.

⚠ **E il primo censimento ha risposto «STILE ASSENTE» su tutti e cinque**, perché cercava
`link/small` mentre il nome vero è `.component/link/small`: un «assente» che si legge come
«già cancellato» e avrebbe chiuso la voce senza fare niente. **Nona volta** che un predicato
per nome risponde niente senza fallire.

### 16. ~~`component/search-filter/button-height` è orfana e ha il valore giusto~~ — CHIUSA il 04/09

Cablata sugli **otto** bottoni «Filtri» (`cerca-mappa` e `cerca-mappa-risultati` × 4 bande), e
nel farlo è saltato fuori un difetto di resa: su `cerca-mappa` il `.content-filter-button` era
**35** dove il kit dà **41** — mancava il `padding: .1875rem 0` (`cerca.css:44`), che il token
`component/search-filter/padding-y` portava già e che nessuno aveva legato. Ora
`3 + 35 + 3 = 41`, il kit alla cifra, **senza muovere la pagina**: quella riga è guidata dalla
pista, non dal bottone.

⚠ E i due consumatori erano incompleti in **due modi diversi**: `cerca-mappa` non legava il
padding, `cerca-mappa-risultati` non legava larghezza e altezza (i valori erano giusti ma
letterali). Completati tutti e due; gate identico alla cifra.

### 17. ~~`component/header/main/show-{collapsed,extended}-menu`~~ — CANCELLATE il 04/09

Eseguito il censimento che mancava: **146 135 nodi** con
`skipInvisibleInstanceChildren = false` — le 200 bande in quattro parti (27 052 · 27 109 ·
28 472 · 28 472) più tutte le page di libreria (35 030) — più gli alias fra variabili e i
legami da stile. **Zero consumatori su tutti e quattro i carrier.** Cancellate: 930 → 928
variabili locali. Gate identico alla cifra.

### 18. ~~`header` non ha un template Code Connect~~ — CHIUSA il 04/09: c'era già

Ri-censita prima di eseguirla, ed era stale: `code-connect/section/header.figma.ts` esiste dal
**05/08**, 331 righe, e porta in testa proprio la mappa include ⇄ variante che la voce chiedeva
di scrivere (con il numero di pagine per combinazione, misurato il 27/08). Il gate delle property
lo conferma fra i 349 confrontati, senza drift.

> *Settima volta che una voce ri-censita prima di eseguirla non descriveva nessun lavoro* — e
> qui il lavoro era stato fatto quattro settimane prima della raccolta che lo dichiarava aperto.

### 19. ~~I tre dump Code Connect~~ — RIESEGUITI il 04/09, tutti e tre verdi

```
FIGMA_TOKEN=… node tools/dump_component_props_rest.mjs   → 349 bersagli risolti, 4 non risolti
node tools/check_template_props.mjs scratchpad/component-props.json
                                                          → 0 property lette e non dichiarate
FIGMA_TOKEN=… node tools/copertura_cc.mjs                 → 0 scoperti produttivi
```
I 4 «non risolti» e i 4 «orfani» sono gli stessi quattro, e sono **dichiarati** col marcatore
`cc-gate: nodo-assente-dichiarato`: i caroselli `slick-h-scroll` non sono componenti ma una
ricetta di composizione. Restano da rieseguire dopo ogni giro — *un gate che legge un dump stale
non è silenzioso: è verde.*

⚠ **E il 06/09 si è visto che un dump stale non tace sempre: può essere ROSSO.**
`check_template_enums` accusava `Margin=responsive` come chiave morta (era viva) e
`check_template_props` sette property rinominate il 03/09 — un rosso *per la fotografia*, cioè
illeggibile. *In tutte e due le direzioni la diagnosi è la stessa: il confronto non è col file,
è con una fotografia.* Rigenerati (**325 → 345 bersagli**), i due gate tornano leggibili.

**Coperta anche la metà degli ASSI, e senza token**: `tools/dump_varianti.js` (due corse di
`use_figma`) → `scratchpad/cc/varianti-vive.txt` → `node tools/check_template_variants.mjs`.

> **E i due gate CONVERGONO, che è la verifica più forte disponibile.** Quello senza token ne
> dava 14 e quello REST 3 + 4: la differenza erano **sei falsi positivi miei**, letture
> `getEnum` su un'ISTANZA FIGLIA (`link.getEnum`, `image.getEnum`) confrontate con gli assi del
> PADRE — il gate REST le dichiara saltate e il mio no. ⚠ **Il RICEVENTE fa parte del
> predicato.** Più due falsi positivi da una chiave preceduta da un COMMENTO dentro la mappa:
> terza calibrazione dello stesso estrattore, dopo l'inizio riga e il ricevente. Ora tutti e due
> dicono **7**, sugli stessi template — che sono la voce §49.

### 19-bis. ~~`.pill-showcase-image`: l’asse `asset` ha un valore, il kit ne ha due~~ — CHIUSA il 10/09: **il file l’ha gia’ risolta, e anche la domanda di modello e’ caduta**

Ri-censita prima di eseguirla, e nessuna delle due meta’ regge piu’:

- **l’asse ha tutti e due i valori.** `.pill-showcase-image` (11777:62) e’ vivo — non un ghost —
  con **sei varianti** (`asset=01|02` × `preview=desktop|mobile` × `focus=top|center|bottom`), e
  il template mappa gia’ `01` **e** `02`. Il gate degli enum e’ verde perche’ non c’e’ drift, non
  perche’ qualcuno l’abbia zittito.
- **la domanda di modello — asse contro contenuto del nodo — non esiste.** La voce diceva che
  nelle pagine l’asset non e’ un asse ma il contenuto: misurato, **tutte e sei le varianti di
  `pill-showcase` OSPITANO un’istanza dell’atom**, con la sua variante scelta
  (xs → `01/mobile/top`; sm·lg sinistra → `01/desktop/bottom`; sm·lg destra → `02/desktop/top`).
  Cioe’ l’asse c’e’, e’ usato, e le due fotografie del kit sono tutte e due in uso. Non ci sono
  due set che descrivono lo stesso oggetto in due modi: c’e’ una fascia che istanzia il suo atom.

> **Il numero che chiude una voce puo’ non essere una misura nuova ma una misura ALTRUI.** Qui
> non ho corretto niente: ho scoperto che un giro precedente aveva ricostruito la variante `02`
> dentro il set invece di lasciarla ghost. *Una voce di backlog e’ una traccia di dove guardare,
> mai una descrizione di che cosa e’ vero adesso* — e la traccia era buona, il difetto no.


Trovato il 04/09 dal gate degli enum (chiave morta `02`). **Non e’ un difetto di resa**, ed e’
la ragione per cui e’ una voce ⚪ e non 🔴: il set vive in un `sample tray` — arredo della
documentazione — e ha **zero istanze di pagina**. Le pagine usano `pill-showcase`, dove l’asset
non e’ un asse ma il **contenuto** del nodo, e le due posizioni portano due `imageHash` diversi
su tutte e quattro le bande (verificato su `brand` e `scheda-default`).

**Il kit pero’ ne ha due, e sono due fotografie**: `pills-showcase-01a/01b` e `02a/02b` esistono
tutti e quattro in `assets-da/publisher/img/prodotto/generic/`, con diff medio **122,1** per
canale (e `01a` e’ 310x650 mentre `02a` e’ 308x650). `pills-light-showcase-right.html` e’
incluso da `brand`, `scheda-default` e dalla galleria.

**Fatto**: il template e’ stato allineato al set (mappa il solo `01`) e porta la misura, cosi’
il gate torna verde senza nascondere il fatto. **Da decidere**: se l’asse debba essere completato
— e allora la domanda non e’ il valore ma il **modello**, perche’ due set descrivono lo stesso
oggetto in due modi (asse contro contenuto del nodo).

⚠ **Ri-censita il 07/09: il ghost che la §14-bis nominava come gemello di questa voce è
`.pill-showcase-image/02/desktop/top`, e le sue 2 istanze stanno sul blocco di libreria
`pill-showcase`, non sulle pagine.** Le 12 istanze di pagina sono migrate su
`content_showcase` e non toccano questo set. La domanda aperta resta quella di modello —
asse contro contenuto del nodo — e non è più bloccata da nessuna istanza di pagina.

### 20. `node.description` si ri-scappa a ogni scrittura — ✅ ri-censita il 24/09 (giro 418)

Corsa su 1 246 nodi, 1 079 variabili e tutti gli stili: **3** residui (`button-group-chip` `&gt;`, due stili di testo),
portati alla forma stabile (`›`, `‹a›`, e la `&` di un URL scritta a parole perché si riscapperebbe). Resta la regola:
si rifà dopo ogni giro che tocca le descrizioni.


Sciolte tutte il 02/09 (222 → 2) e di nuovo il 04/09 sulle descrizioni toccate. **La classe si
rigenera**, quindi il censimento va rifatto dopo ogni giro che tocca le descrizioni, e mentre
si scrive si usano i caratteri tipografici (`«picture»`, `’`, `”`, `€`).

### 21. Gli altri sei italianismi della prosa — ⚪ dichiarata (triage 25/09)

> ⚪ **Triage del 25/09 (giro 422)**: debito dichiarato dal ri-censimento del 07/09: i diari datati non si riscrivono, la regola vale per la prosa nuova.

`campione`→`sample` (250 nodi), `cartiglio`→`caption` (9+11+3), `pista`→`track` (7+3),
`corsia`→`lane`, `guscio`→`shell`, `binario`→`rail`. ~1200 occorrenze in diari **datati**: il
valore sta nella regola in testa, non nella riscrittura retroattiva. Da qui in avanti la prosa
nuova usa il nome del sistema.

### ~~22. Motion: due cose che non sono arredo~~ — ✅ superata (verificato il 24/09, giro 418)

Zero TEXT di Motion su `heading/small`; i dieci grigi sono stati unificati in §91-b-bis.


Le schede vestono ancora `heading/small` — **stile di prodotto** — sul titolo (16 TEXT su
Foundations); e la UI simulata usa **dieci grigi diversi**: unificarla vuol dire decidere se la
simulazione debba usare i colori del kit o restare una scala di grigi neutra.

### 23. ~~`.btn-xs-expand` non ha un carrier~~ — ✅ chiusa il 28/09

> ✅ **Chiusa il 28/09**: il carrier c'è, ed è un valore d'asse. Le pagine con `.btn-xs-expand` usano tutte
> `.btn-container-flow` (`form-01`, `form-privacy`, `form-02`, `vol-01`): il primario float a destra e gli altri a
> sinistra da sm (`core.css:9921-9929`), tutti a tutta larghezza e impilati a xs. `button-group` ha ora **`align=flow`**,
> due varianti (`layout=inline` da sm, `layout=stacked` a xs, `responsive=false`) con **due slot**, `Primary` e
> `Secondary`, e il booleano `has-secondary` (form-02 ha il solo «Prosegui»: senza, lo slot vuoto renderebbe 100×100).
> Due slot e non uno perché il gruppo dei secondari non si può fare con un `button-group` dentro lo slot di un altro
> (ciclo di parentela). Lo stacco a xs è **8**, non il 16 del `block-xs`: `.btn-xs-expand` è `display: block` con
> `margin: 8 0` che collassa, quindi la forma è sua e non si riusa `layout=stacked, align=left`.
> - **Migrate le 16 bande**: i frame grezzi `btn-container-*` sono sostituiti da istanze, i bottoni spostati negli slot
>   (etichette e override conservati). Posizioni contro il kit a 1440: secondari 247 · 365 (kit 247 · 364,69), primario
>   991 (991,2); su `form-02` primario a 1074 (1074,81). Cancello identico alla base.
> - ⚠ **La prima forma della variante inline era sbagliata e l'ha detto il layout, non il kit**: radice `WRAP` +
>   `SPACE_BETWEEN` faceva **stringere il genitore** (`col-structure` da 946 a 743, e la colonna scivolava da x 247 a
>   150 su tre pagine lg), e con un figlio solo metteva il primario a sinistra. La forma che regge: radice `NO_WRAP`
>   allineata `MAX`, slot `Secondary` in `FILL` allineato a sinistra. *Nascondendo l'istanza la colonna tornava a 946:
>   il rilevatore è stato togliere il sospettato, non rileggere.*
> - Template `button-group-default` col ramo `flow` (il primario viene prima nel markup, come nel kit); fotografie
>   `component-props*.json` e `varianti-vive.txt` aggiornate. Nello stesso giro allineati `drilldown-layer`
>   (`content=sections` + slot `Sections`) e `drilldown-separator` (property `Label`), che il gate ha trovato scoperti.


Chiusa la metà costruttiva (l'asse `Full Width At Xs`, 27/08). Resta che le quattro pagine
consumatrici **non usano `button-group/default`**: il `.btn-container` è un FRAME grezzo, e
ogni bottone è avvolto in un altro FRAME grezzo **che porta il nome del componente**.

### 24. ~~Le slide autorate in pagina restano frame sciolti~~ — ✅ chiusa il 28/09

> ✅ **Ri-censita il 28/09 (REST, 196 bande)**: gli slot `Slide` di `hero-homepage` contengono **solo istanze** di
> `hero-homepage-slide` su tutte le 16 bande che lo usano (`home`, `landing`, `premium`, `milano-cortina`). Nessun frame
> sciolto resta; la conversione di `home` è stata fatta da un giro successivo.

`home` mette la propria `slide-current` nello slot dell'hero: è contenuto editoriale diverso dal
default, quindi convertirla in istanza del building block è un lavoro **per schermata**, non uno
scambio meccanico.

### 25. 12 sottolineature di nodo intero a `textDecorationOffset: AUTO` — ✅ chiusa il 25/09 (giro 422, v. indice)

Da calibrare al loro tier di componente. ⚠ La calibrazione **si misura sul render**, non si
deriva: non segue l'em ma dove cade la baseline del nodo.

### 26. `hub-indice` resta a +2 — ✅ chiusa (triage 25/09)

> ✅ **Triage del 25/09 (giro 422)**: §107: 204 bande su 204 entro 0,5 px, `hub-indice` compreso.

Il suo contenitore dei lever non aveva la compensazione, e **il valore del kit non è stato
misurato**.

### 27. 28 rami remoti mergiati, che il proxy non lascia cancellare — ⚪ dichiarata (triage 25/09)

> ⚪ **Triage del 25/09 (giro 422)**: il proxy risponde 403 sul delete e nessuno strumento lo espone: la pulizia dei rami si fa dall'interfaccia GitHub.

Tutti e 28 i rami su `origin` (escluso `main`) hanno un **PR mergiato**: zero lavoro non
mergiato. Non si cancellano da qui — `git push origin --delete` risponde **403** dal proxy su
ogni ramo, anche completamente mergiato, e nessun tool MCP GitHub espone la cancellazione di un
ref (c'è `create_branch`, non il delete). Si ripuliscono dall'interfaccia GitHub, dove la
pagina *branches* ha il filtro «merged».

> ⚠ **Il predicato per «è mergiato» NON è il diff dei contenuti contro `main`.** Confrontandoli
> così, 27 rami su 28 risultano «divergenti» con centinaia di file — e la risposta si legge
> come «c'è lavoro non mergiato», che è falso: quei rami sono fermi a un punto vecchio della
> storia, quindi il diff è enorme **per costruzione**. E non è nemmeno `merge-base
> --is-ancestor`, che su uno **squash merge** risponde «non mergiato» su un ramo mergiato,
> perché l'SHA cambia. Il segnale che regge è il **PR con `merged_at`** — oppure il numero del
> PR nel log di `main`.

⚠ **Ri-censita il 07/09: sono 34**, non 28 — i sei in più sono i rami dei giri di settembre.
Il predicato non cambia e nemmeno l'ostacolo: il proxy risponde ancora 403. *Una voce che conta
una popolazione che cresce da sé va riletta col conteggio, non con la data.*

### 28. Le piste di carosello nelle altre ricette — **14 → 8** il 05/09 — ✅ chiusa il 25/09 (giro 422): **8 → 0**

> **Chiusa il 25/09 (giro 422).** Le otto piste di `a02` e `scheda-default` sono istanze di `.carousel-track` (19441:4986): istanza inserita al posto del frame, larghezza copiata (`FIXED` 426 · 756 · 976 · 1176), card spostate nello slot `slides` una per risoluzione dal frame di pagina (la prima da sola, poi le altre), frame vuoto rimosso. Posa riletta su tutte e otto: pista a **(−18, −8)**, alta la riga + 16, cioè la ricetta del 07/09 identica. Cancello identico 4/4. **30 piste su 30** sono ora il componente.

Il 04/09 era nato **`carousel-track`** (COMPONENT su Section, SLOT `Slides`) e ne erano stati
migrati **16**; il 05/09, nel giro di `brand` e `home`, ne sono stati migrati altri **sei** —
`home` xs ×2 e `brand` ×4, cioè tutta la ricetta `0/18/0/18`. **22 su 30**, gate a quattro
impronte identiche al baseline.

Restano **8 piste** in una ricetta sola:

| ricetta | n | dove |
|---|---:|---|
| `0/18/7/18` | 8 | `a02` ×4, `scheda-default` ×4 |

⚠ **Non si migrano in blocco, e la ragione è di modello.** Il border box di `.slick-list` vale
`contenuto + 23` (è quello a ritagliare: `padding 8px 6px 15px 6px`), mentre lo spazio che
occupa **nel flusso** vale `contenuto + 7`, perché il `margin: -8px -6px` del vendor ne toglie
16 — e Figma non ha margini negativi.

✅ **La RESA di quelle otto è chiusa il 07/09** (commento «ombra croppata», thread 1908193445),
e il modello che l'ha chiusa non è quello del genitore: **riga ad altezza FISSA pari al margin
box della pista (`traccia + 7`) con `primaryAxisAlignItems: 'CENTER'`, e pista `padV 8/15`
(`traccia + 23`)**. Con quel centraggio la pista sborda **8 sopra e 8 sotto**, che *è*
letteralmente il `margin: -8px … -8px` del vendor — e in orizzontale quelle stesse righe lo
facevano già (`counterAxisAlignItems: CENTER` su una riga da 940 con la pista a 976 dà `x = -18`).
Nessun valore inventato, posizione delle card invariata, quattro impronte identiche al baseline.

Resta aperto il solo **cambio di carrier**: sono ancora FRAME di pagina invece di istanze di
`.carousel-track`, quindi la ricetta è scritta otto volte. Si fa nel giro della loro schermata.

⚠ **E dal 07/09 la famiglia si chiama `.carousel-track` ed è tier STRUCTURE** (decisione
dell'utente, thread 1915507148: *«per me è un contenitore quindi non può essere un componente
usato dall'utente così com'è»*, dopo aver letto la misura che ne contava 22 istanze composte in
pagina). Il punto esclude dalla libreria pubblicata: le 22 istanze vive **non si staccano**, ma
una pista nuova non si inserisce più dal pannello — queste otto si migrano **duplicando
un'istanza esistente**, non inserendola.

> **La ricetta canonica, verificata su dieci righe il 05/09**: riga `paddingTop` 24 (xs·sm) /
> 32 (md·lg), pista `traccia + 23` con `padV 8/15` e `AUTO`, riga `paddingBottom` **16**. Il 16
> è i 32 del `.slick-dotted` meno i 16 di sporgenza — e su tutte e dieci è uscito per
> differenza prima di essere scritto.

⚠ E il giro del 04/09 aveva lasciato **6 piste con `pad 0/0/0/0` e un figlio solo**: sono i
caroselli **fade** (`banner-campaign`), dove una slide sostituisce l'altra e la traccia non
scorre. Non sono in questa lista.


### 29 · ~~`navigation-lever-strip` ha un consumatore su cinque~~ — CHIUSA il 28/09

> ✅ **Migrate tutte e quattro il 28/09**: `bacheca`, `conti`, `carte` e `hub-indice` (16 bande)
> usano ora il componente, e la `ul` a mano è cancellata. Verifica per banda: pose dei lever
> contro il piano catturato prima (`levcheck`), altezze delle 196 bande identiche alla versione
> di prima, cancello alla base (2416421249 · 1939563854 · 1220566705 · 760457131).
> - `conti` e `carte` portano `paddingTop: 0` sulla strip, come il loro contesto nel kit.
> - `hub-indice` era **sbagliata** e la migrazione l'ha portata al kit: la `ul` a mano stava a
>   padding 0 e gap 4, quindi i lever rendevano **8 px più in alto a xs e 16 da sm** (nel kit la
>   `ul` ha `padding: 8 0 12` e, da sm dove la colonna galleggia, anche il `margin-top: 8`, che a
>   xs collassa). Ora i lever stanno a **388 · 378 · 417 · 443**, cioè esattamente dove li rende il
>   kit, con la strip a `paddingTop` 8 a xs e 16 da sm. La differenza la assorbe il `paddingTop`
>   di `row-cards` (30,43 → 10,43 · 36 → 8 · 44 → 16 · 44 → 16), quindi le card non si muovono.
> - ⚠ **Residuo nominato, a xs**: i 2,43 che restano nel `paddingTop` di `row-cards` (il kit
>   vorrebbe 8) **compensano le card**: in Figma sono alte 315,72, nel kit 315,98 e 316,53. La
>   somma chiude esatta sul fondo (2092,28 nei due lati), mentre la prima card sta 2,43 più in
>   basso e l'ultima a +0,81. È l'arrotondamento della scatola TEXT (terza perdita della regola di
>   tolleranza), non è una distribuzione da correggere.

> ✅ **DECISA il 10/09 — migra tutte e quattro.** `bacheca`, `conti`, `carte` e `hub-indice`
> passano al componente. Le prime tre sono schermate chiuse: **a geometria verificata** prima e
> dopo, non a fiducia.

Nel kit la striscia `.scroll-content-x › ul.list-inline-basic › li › a.link-lever` sta su
**cinque** pagine — `brand` (5 voci, `mode-center`), `hub-indice` (2, `mode-center`),
`bacheca` (5), `conti` (2), `carte` (4) — e in Figma il componente ne serve **una sola**:
`brand`, su tutte e quattro le bande. Le altre quattro compongono la `ul` direttamente in
pagina.

Non è un difetto del set — misurato e chiuso il 04/09, geometria al kit e verifica visiva
allineata a `(0,0)` a 768 — è **copertura**: finché quelle quattro restano composte a mano,
una correzione alla famiglia non le raggiunge. Si chiude nel giro delle loro schermate
(`hub-indice` è aperta; `bacheca`, `conti` e `carte` sono chiuse, quindi lì la migrazione va
fatta a geometria verificata).

⚠ E porta con sé un residuo già dichiarato nella descrizione del set: **lo scorrimento non è
congelato**. Su `brand` a 414 il JS (`scrollTabsCentered`, `utilita.js:950`) porta
`scrollLeft` a **150**, e in Figma non è scrivibile per istanza — un offset dentro uno slot
chiederebbe un padding negativo o un figlio `ABSOLUTE`, e `relative-transform` non è
sovrascrivibile su un'istanza. Prove in
[`scratchpad/famiglia-lever-strip.md`](scratchpad/famiglia-lever-strip.md).


### 30 · ~~`Icon Position` ha due vocabolari~~ — CHIUSA il 05/09 (decisione dell'utente)

**`default` → `leading` sui due set che lo portavano**, e i quattro set dell'asse parlano ora
la stessa lingua. Cancello: **quattro impronte identiche al baseline** (3722701944 ·
3799039282 · 3548158092 · 3036692565), `tsc` pulito, i tre gate Code Connect verdi.

**Il conto, fatto prima di scrivere.** L'asse vive **solo su Action**, su quattro set —
censito su tutte e dodici le page di libreria, zero altrove:

| set | prima | varianti col vecchio valore |
|---|---|---:|
| `button-default` (`9175:60198`) | `default \| trailing` | **28** su 36 |
| `button-default_on-color` (`9225:20778`) | `default \| trailing` | **9** su 12 |
| `link` (`9187:15713`) | già `leading \| trailing` | — |
| `title-link` (`18625:592`) | già `leading \| trailing` | — |

Due template leggevano il vecchio valore (`button-text-default`, `button-text-on-intro`);
`button-default.figma.ts` lo nomina solo in un commento. Rigenerato il dump delle property
**nello stesso commit**, come chiede la sua nota in testa.

> **Rinominare il valore di una variante non cambia gli id**, quindi le istanze seguono da
> sole e il lavoro è tutto nel codice — è la stessa proprietà già sfruttata il 21/08 per
> `Card/picture/stretch`. La verifica che ne discende è la più forte disponibile: *un cambio
> di vocabolario si verifica dal fatto che NON muove niente.*

> **La ripartizione non è metà e metà, ed è il segno che la matrice è parziale per scelta.**
> 28 contro 8 e 9 contro 3: `button-default` realizza 36 delle 96 combinazioni possibili —
> solo quelle che il codice usa, che è la pratica dichiarata di questo file. Un censimento
> che si aspettasse 18/18 leggerebbe la differenza come un difetto.

⚠ **Trovato rigenerando il dump, e non era mio**: `abstract-default-6col` (`4289:38891`) non
risolve più — l'utente lo ha ritirato dopo la risposta del 04/09 («zero istanze, la
conclusione non è riclassificare, è ritirare»). Nessun template Code Connect lo cita; resta un
id morto nella lista di `tools/figma_description_plugin/code.js`, che è una fotografia e
invecchia con la fotografia.

---

### 31. Il ripristino del 04/09, e le sei decisioni che aspettano — aperta il 04/09 — ✅ chiusa (triage 25/09)

> ✅ **Triage del 25/09 (giro 422)**: i punti 1-6 sono ✅ nel corpo; restano solo scelte già dichiarate. Il rimando a «§3-bis» non ha mai avuto una voce: è un rinvio senza bersaglio, e non c'è niente da fare lì.

✅ **Ripristino ESEGUITO il 04/09.** L’utente ha ripristinato dalla cronologia versioni e le
dieci scritture buone dello stesso giorno sono state rifatte con
`scratchpad/ripristino-04-09.js` (idempotente): gate a **quattro impronte identiche al
baseline** — 3722701944 · 3799039282 · 3548158092 · 3036692565 — 200 frame, zero sbordi,
`bacheca` 1163,89 e `cerca-risultati-luoghi` 2131 di nuovo al loro valore. La ragione del
ripristino e’ in `CLAUDE.md`, sezione «Una prova distruttiva dentro una passata mista non ha
perimetro»: una prova con `remove()` aveva svuotato lo slot `Content` di 64 istanze di `tile`,
per −4430 su 16 frame di quattro schermate chiuse. Lo script resta come traccia di che cosa il
ripristino porta via insieme al danno.

**Le sei decisioni prese il 04/09** (l’utente ha risposto; §1 è eseguita il 05/09, §2-§6 no):

1. ✅ **Tiles — un asse in un posto solo — ESEGUITA il 05/09.** `tile` 4 → **2** varianti (asse
   `expanded`), `tile-content` 4 → **3** (asse `layout`); gate a **quattro impronte identiche al
   baseline**, `tsc` pulito, i tre gate Code Connect verdi e `component-props*.json` rigenerati.
   Diario in [`scratchpad/famiglia-tile.md`](scratchpad/famiglia-tile.md) §5.
   **Il predicato che l’ha autorizzata è che lo slot `Content` di `tile` è AUTORATO da tutti e 66
   i consumatori vivi**, quindi l’asse `layout` lì governava soltanto il contenuto di DEFAULT di
   uno slot che nessuno eredita: inerte su 66 su 66. ⚠ Il predicato «autorato o ereditato» non si
   scrive confrontando il PREFISSO dell’id del figlio col percorso dell’istanza — quello è vero
   anche per il contenuto autorato: si confronta l’**ultimo segmento** dell’id con l’insieme degli
   id che stanno dentro la main (`dentroMain: false` ⇒ autorato). Una prova positiva usa-e-getta —
   due varianti che condividono una property SLOT, due istanze con contenuto autorato,
   `setProperties` + `swapComponent`, rilettura in chiamata pulita — ha mostrato che il contenuto
   sopravvive: costruita perché il 04/09 una prova distruttiva aveva svuotato 64 slot.
   **E tutti e due i template Code Connect avevano già chiesto esattamente questa modifica, dai
   due lati**: `tile-content` scriveva che le due varianti `expanded` producono lo STESSO markup
   (l’espansione vive su elementi FUORI da `.tile-row`), `tile` che `layout` non decide niente lì.
   ⚠ `setProperties({layout:'fluid'})` sull’istanza dentro `expanded=true` falliva («Unable to find
   a variant with those property values») perché la combinazione non esisteva: si collassa PRIMA
   l’asse del figlio. Il `FRAME "Field / Stato"` — un’istanza scollegata — è stato ricomposto
   spostando dentro il `tile-field` della gemella **prima** di cancellarla.
   ⚠ **Aperta, e dichiarata nel template**: lo stato «espandibile ma CHIUSO» non è più
   rappresentabile — `expanded=false` non contiene il nodo slot `Details`, e aggiungercelo chiede
   `createSlot()`, che genera un id di property NUOVO (il set si ritroverebbe due `Details`). Il
   kit ce l’ha (`.panel-collapse.collapse` senza `.in`); oggi non lo usa nessun consumatore.
2. ✅ **I quattro `offcanvas-*-content` istanziano `.offcanvas-item` — ESEGUITO il 05/09** (scelta
   dell’utente fra le tre poste). ⚠ **E la ri-misura ha ribaltato la premessa su cui la voce era
   scritta: il valore NON era «giusto ovunque».**

   **Primo fatto**: i content sono **quattro**, non tre — il quarto si chiama
   `offcanvas-sites-panel-0`, non `offcanvas-*-content`, quindi il predicato sul nome lo
   perdeva.

   **Secondo fatto, quello che conta**: `.offcanvas-item`, `.offcanvas-panel`, i tre `content`,
   `offcanvas-sites-panel-0` e `offcanvas` hanno **tutti zero istanze in tutto il file** — e i
   drawer **non sono montati su nessuna pagina d’esempio** (cercati per nome sui frame: zero
   nodi `offcanvas` o `drilldown`). Quindi il «doppio portatore» non era in produzione: erano
   due modelli, tutti e due solo campioni sulla page Navigation. Il lavoro è puro modello, a
   costo zero di resa.

   > **Terzo fatto, e la voce diceva il contrario.** `.offcanvas-item` legava `paddingBottom` a
   > **`spacing/4` = 32 costante** — un primitivo — mentre i quattro content portavano
   > `component/offcanvas/obj-gap`, che è **24 a xs e 32 da sm**, cioè la rampa del kit
   > (`.side-offcanvas-content .side-offcanvas-obj { margin-bottom: 32 }`, `core.css:12050`, e
   > **24 sotto 767px**, `:12841` dentro `@media (max-width: 767px)`). Il componente che la voce
   > dava per «più fedele» sbagliava a xs di 8px **ed** era l’errore di tier già censito tre
   > volte in questo file. Istanziarlo così com’era avrebbe **introdotto** il difetto su quattro
   > drawer.

   **Quarto fatto: i titoli.** Il gap del contenitore cadeva anche fra il titolo e il primo obj,
   quindi i titoli rendevano **24 a xs e 32 da sm**. Il kit dà quattro valori diversi, uno per
   include, e nessuno è quello:

   | drawer | markup | margine del kit |
   |---|---|---|
   | assistenza | `«h2 class="title-large"»` (`right-side-offcanvas.html:19`) | **8** costante |
   | sites | `«h2 class="title-large"»` (`left-side-offcanvas-sites.html:28`) | **8** costante |
   | profilo | `mb-2 mb-sm-3` (`…-profilo.html:17`) | 8 / 16 |
   | bacheca | `mb-2 mb-sm-4` (`…-bacheca.html:22`) | 8 / 24 |

   `.title-large` ha `margin-bottom: 8px` di base (`core.css:249-257`), costante alle quattro
   bande. ⚠ La nota del 04/09 che dava «`mb-2 mb-sm-3`» come *il* margine del titolo era quella
   del **profilo**, e non vale per gli altri tre.

   **Fatto**: 10 `side-offcanvas-obj` avvolti in istanze di `.offcanvas-item`, contenitori a
   `gap 0` e `paddingBottom 0` (legami tolti), `.offcanvas-item` ri-legato alla rampa. I capi
   portano ora il margine del **kit**, non il gap ereditato — col portatore che esisteva già in
   tutti e tre i casi (`component/main/heading/margin-bottom` per l’8 costante,
   `utility/spacing/2-sm-4` per bacheca): **nessun token creato**.

   | content | prima | dopo | perché |
   |---|---:|---:|---|
   | `offcanvas-profilo-content` | 541,2 | **541,2** | nessun titolo: N gap + 1 padding = N padding |
   | `offcanvas-assistenza-content` | 1228 | **1212** | −16: titolo da 24 a 8 |
   | `offcanvas-sites-panel-0` | 298 | **282** | −16: idem |
   | `offcanvas-bacheca-content` | 609 | **617** | +8: la riga non aveva margine, il kit dà `mb-2` |

   **Cancello**: quattro impronte identiche al baseline (3722701944 · 3799039282 · 3548158092 ·
   3036692565), zero stantie, zero sbordi — e non è una fortuna: zero istanze significa zero
   propagazione, e la previsione era scritta prima di misurare.

   > ⚠ **Un TEXT non ha `paddingBottom`**, quindi il margine di un titolo lo porta per forza un
   > contenitore: `setBoundVariable('paddingBottom', …)` su un TEXT solleva *«invalid field for
   > text node»* e la chiamata transazionale non applica niente. I due titoli TEXT sono ora
   > dentro un `heading-wrap` con la ragione e la riga di CSS nel nome; dove il capo era già un
   > FRAME (bacheca) il legame ci va sopra direttamente.

   ✅ **Vetrina costruita** (`19788:14389`, sezione Offcanvas di Navigation, subito dopo il
   cartiglio del componente): `block — EXAMPLE / DOC · .offcanvas-item in uso`, che mostra
   `offcanvas-profilo-content` — tre item impilati — con la didascalia che nomina il
   meccanismo: *un gap si applica fra i figli, non dopo l’ultimo*, e il kit il margine dopo
   l’ultimo obj ce l’ha. Gate d’igiene di Navigation dopo l’inserimento: margini
   `[70,40,40,40]` su tutte e otto le sezioni, gutter **76 uniforme**, `y = 0`, zero sbordi.

   ⚠ **Trovato costruendola**: `.tab-content`, `.offcanvas-item` e `.offcanvas-panel` avevano
   il cartiglio con la pill **COMPONENT** e il titolo **senza il punto** — cioè incoerente col
   nome del proprio set. Sono i «tre nuovi» che il censimento del §3 aveva già contato fra i
   dieci: gli altri **sette sono su Layout e non si toccano**, perché lì la pill dice l’USO e
   il punto la pubblicazione (decisione del 03/09). Corretti: pill `ATOM`, titolo col punto,
   nome del blocco, e i cinque legami di tier per blocco.

   ⚠ **Restano fuori, e sono dichiarati**: `.tab-content` e `.offcanvas-panel` continuano ad
   avere **zero istanze** — il file li scavalca, e per loro vale ancora l’argomento originale
   della voce (una vetrina documenterebbe un modello che nessuno usa). `.tab-content` è
   comunque il caso senza ambiguità: ospita `tab-panel`, che esiste.

3. ✅ **Il secondo criterio del tier — ESEGUITO il 05/09 dove i due criteri CONCORDANO** (scelta
   dell’utente fra le tre poste). L’ask era: «lo usa l’utente?» **E** «ha una resa propria?» — un
   contenitore che esiste solo per contenere va in «.» anche se composto in pagina. Applicarlo
   alla lettera avrebbe spubblicato **26 famiglie**, fra cui `accordion`, `list`, `table`, `tab`,
   `pagination`, `breadcrumbs`, `steps`, `slider` e `button-group`. Misurando il secondo criterio
   invece di assumerlo, le famiglie sono **quattro**.

   **La misura**: per ognuna delle 26, quante istanze l’utente compone *davvero* — camminando i
   200 frame senza attraversare un’INSTANCE se non passando per uno SLOT (il predicato del tier
   già scritto in `CLAUDE.md`, con le sue due trappole: lo slot **genitore diretto**, non quello
   attraversato; l’istanza **autorata**, non quella ereditata). Le quattro bande concordano:
   **15 famiglie usate, 11 a zero su tutte e quattro.**

   ⚠ **E le 11 non sono una popolazione sola.** Contando le istanze *totali* — non solo le
   autorate — si separano in due gruppi che chiedono trattamenti opposti:

   | gruppo A — vive nella struttura interna di un’altra main | istanze | madri |
   |---|---:|---|
   | `.footer-social-bar` | 50 | `footer` 49 · `footer_milano-cortina` 1 |
   | `.breadcrumbs` | 37 | `hero-intro` 19 · `abstract-*` 18 |
   | `.button-group` | 36 | `abstract-advantage` 22 · `banner-campaign-slide` 14 |
   | `.footer-accordion` | 33 (**solo xs**) | `footer` 33 |

   Gruppo B — `link-icon`, `button-group-chip`, `box-summary`, `steps`, `slider`, `list-content`,
   `content-editable-area` — ha **zero istanze in assoluto**. Lì «l’utente non le compone» è vero
   **banalmente** e non dice nulla sul ruolo: il tier non si decide su un’assenza, e rinominarle
   le spubblicherebbe sulla base di un dato che non le riguarda. Non toccate. (Che `steps` e
   `content-editable-area` siano a zero mentre il kit le rende è un **buco di copertura**, non un
   fatto di tier: le pagine le modellano con frame grezzi. Voce a sé, §3-bis.)

   > ⚠ **`footer-accordion` compare SOLO a xs, e misurare la sola banda lg dava la risposta
   > sbagliata.** A lg il footer ha le colonne aperte e l’accordion non esiste: il primo
   > censimento delle istanze totali, fatto su lg, lo dava a **zero istanze** — cioè nel gruppo
   > B, quindi da non toccare. È il caso in cui una banda sola ribalta la classificazione, e la
   > firma che l’ha fatto sospettare era il kit: il footer a xs *è* un accordion.

   **Fatto**: quattro set rinominati col punto, quattro cartigli portati a `ATOM` (pill, titolo,
   nome del blocco) e **cinque legami di tier per blocco** ri-puntati da `tier/public/*` a
   `tier/atom/*` — con un solo predicato esaustivo («ogni nodo del blocco legato a `tier/public/X`
   passa a `tier/atom/X`»), non indovinando la struttura. Il grezzo è stato scritto col valore
   **risolto** prima di legare, perché è il grezzo a rendere: verificato in chiamata pulita, la
   radice dei quattro rende `#f5f5f7`, identico al blocco ATOM di riferimento. Allineati i quattro
   `// component=` dei template.

   **Cancello**: quattro impronte identiche al baseline (3722701944 · 3799039282 · 3548158092 ·
   3036692565), 200 frame, zero stantie, zero sbordi; `tsc` pulito, i tre gate Code Connect verdi
   (349 template, 189 enum, zero property non lette), copertura **zero scoperti**.

   ⚠ **Conseguenza da sapere**: `.button-group` e `.breadcrumbs` erano **pubblicate** e ora non lo
   sono. È il costo dichiarato del criterio — chi le riceve le riceve già montate dentro le card,
   gli hero e il footer, e il censimento dice che nessuno le inserisce a mano — ma è un cambio di
   stato reale della libreria, non una rinomina cosmetica.

   > **Una cache dei nomi diverge a ogni rinomina, e due delle tre trovate erano stale da
   > prima.** Cercando i quattro nomi nei TEXT delle page: il titolo del blocco EXAMPLE / DOC
   > costruito lo stesso giorno, e **due `desc` che citavano `button-group/chip`** — lo schema
   > vecchio con lo slash, abolito il 03/09. Corrette tutte e tre. *Un nome scritto a mano è la
   > data dell’ultima volta che qualcuno ha guardato quel nodo.*

4. ✅ **Anteprime per modo — ESEGUITA il 05/09, e la misura ha dimezzato il lavoro.**
   Due blocchi `EXAMPLE / DOC` costruiti: `button-group per breakpoint` (Action, `19751:38`) e
   `card-default per breakpoint` (Card, `19751:112188`). Le quattro parti del cancello identiche
   alla cifra (`3722701944 · 3799039282 · 3548158092 · 3036692565`), zero sbordi, gutter 76
   uniforme su tutte e due le page.

   **Il predicato che l’utente chiedeva («non un numero») è: il cambio di composizione altera
   l’INGOMBRO.** Le candidate non erano 6 ma **5** — `card-comparison` non esiste con quel nome —
   e delle cinque `header` l’anteprima ce l’aveva già. Misurato il nodo che ogni variabile
   governa:

   | famiglia | che cosa cambia fra le bande | ingombro | anteprima |
   |---|---|---:|---|
   | `header` | **8** punti (nav collassata/estesa, cinque etichette, gruppo di sinistra) | l’header intero | c’era già |
   | `card-default` | `ul.list-arrow` compare da sm | **574×184** | ✅ costruita |
   | `button-group` | `Size` xs → default sui bottoni | **+16 per bottone** | ✅ costruita |
   | `table-caption` | `line` (bordo alto) compare a xs | **1028×1** | no |
   | `.advantage-detail-spec-container` | `border` (filetto sinistro) da sm | **1×110** | no |

   Un filetto da 1px che compare non altera l’ingombro: quattro riquadri indistinguibili non
   insegnano niente, e la riga di prosa che già lo dice costa meno. `header` resta il metro —
   otto punti di composizione contro uno.

   ⚠ **`card-default` NON ha due portatori della stessa presenza**, e il kit lo dice:
   `<ul class="list-arrow list-bordered hidden-xs">` (`cards-default-01.html:9`). L’asse
   `content = standard | related-links` è la presenza logica (per istanza), la BOOLEAN per modo
   `component/card/simple/show-related-links` è `hidden-xs` — due domande ortogonali, cioè
   esattamente la fattorizzazione raccomandata. Quello che l’anteprima rende visibile e che
   nessuna variante da sola mostra: **a xs `content=related-links` rende identica a
   `content=standard`**, e la card passa da 366 a 188.
5. ✅ **`.media-detailed-image-vertical` — ESEGUITA il 05/09, con una correzione alla voce.**
   I quattro segnaposto grigi `#cdd1d8` portano ora `bancoposta/cards-detailed-bg-01a@2x`
   (620×1000, reso 310×500), preso dalla scheda già presente nella page `Asset`: **la cascata
   si chiude al SECONDO gradino**, niente da caricare. Campionato il render: zero pixel
   `#cdd1d8`, e i tre `focus` restituiscono colori diversi alla stessa riga — cioè l’asse
   discrimina davvero.

   ⚠ **La premessa della decisione non regge: «generic/» per QUESTO asset non esiste.** Misurato
   nel kit: `cards-detailed-bg-01a` sta in `bancoposta/` (con l’@2x, 620×1000) e in `postepay/`
   (solo 1x, 310×500), e in `generic/` non c’è nessun `cards-detailed-bg`. La regola «lo stesso
   nome esiste in tre cartelle» vale per `cards-picture-*` e `content-abstract-*`, non per
   questo — la nota che l’affermava, scritta il 04/09, era sbagliata. Scelto `bancoposta/`
   perché è la maggioranza: **quattro include su cinque** (`cards-detailed-bg-01`, `-03`,
   `-stretched-00`, `-stretched-01`) contro uno (`-02`, postepay). La scelta per consumatore
   resta sull’istanza, e **21 istanze su 21** delle pagine di esempio sovrascrivono già il fill.

   **Il fill è `FILL` e non `CROP` per una ragione geometrica**: il riquadro è 310×500, cioè
   il rapporto esatto dell’asset (0,62), quindi `FILL` non ritaglia niente. A ritagliare è la
   VARIANTE — una finestra 298×264 con `clipsContent` sul riquadro spostato in `y` (0 / −118 /
   −236): è lì che vive l’asse `focus`, non nella trasformazione dell’immagine.

6. ✅ **`.ripple` — atomo + blocco DOC — ESEGUITA il 05/09** (commento 1914009593).
   `block — ATOM · .ripple` sulla sezione `Buttons` di Action, clonato da
   `block — ATOM · .slider-item-label-container` di Input. La didascalia dichiara durata
   (1100 ms), curva (`out-quart`), il bordo 20 che si chiude a 0 e **i quattro colori** (bianco
   di default; `#4270E4` sul solo `.btn-default`; `#5D5E61` dentro `.concept-b` o
   `.panel-cards-trendy` non scuri; di nuovo bianco sotto `.mode-dark`); la descrizione del
   componente porta l’ancora e le esclusioni del JS. ⚠ La sezione `Buttons` era
   `layoutSizingVertical: FIXED` e il blocco nuovo ci sbordava di 156: portata a `HUG`
   (4922 → 5213,8), gutter 76/76 e zero sbordi su tutta la page.

✅ **La convenzione di naming e’ ESEGUITA il 04/09** (direttiva utente: «ok per la
convenzione con underscore, applicala»). `accordion` base · `accordion_posteid-credentials`
specializzazione · `accordion-item` building block · `.accordion-indicator` atomo:
l’underscore separa la base dal CONTESTO, e dentro ognuno dei due resta il kebab.
Quattordici set rinominati (cartigli e titoli compresi), 17 template Code Connect allineati,
gate a **quattro impronte identiche al baseline**, `tsc` pulito e i due gate Code Connect a
zero drift. Il metodo, il discriminante kit-side (specializzazione = classi concatenate col
punto sullo stesso elemento; pezzo = discendente) e le tre correzioni a me stesso stanno in
`CLAUDE.md`, sezione «L’underscore dice “stesso componente, altro contesto”». ⚠ Il vincolo
da non perdere: **`_` come PRIMO carattere esclude dalla pubblicazione**, esattamente come
`.` — ed e’ ora fra le eccezioni dichiarate della sezione Tassonomia di Foundations, al
posto del `.layout/` che il 03/09 era stato sciolto.

### 32 · Motion: le tre voci che la verifica del 05/09 ha aperto — ⚪ dichiarata il 25/09

> ⚪ **Dichiarata il 25/09 (giro 422), decisione conservativa dell'utente: si tiene la scelta attuale.** (1) i cursori e le annotazioni della tavola restano sui **primitivi** di easing, che sono il valore del kit, e i semantici restano vuoti finché un componente di prodotto non ne consuma uno: legarci un'annotazione sarebbe un'ancora falsa. (2) I delay restano **letterali** sulle tracce: otto su nove coincidono con una durata già in scala, e un ruolo `delay/*` senza consumatori di prodotto sarebbe una scala di sola tavola. (3) I 18 keyframe inerti delle `.ripple-ring` restano: non si scrivono sui sottolivelli e non rendono.

Chiusa la verifica dei 61 token (`scratchpad/motion-verifica.md`): la scala e’ esatta nei due
versi (24 durate del kit = 24 primitivi), `swing` e’ ritarato sul coseno, tutte e 61 le
descrizioni portano l’ancora, e i 16 keyframe effettivi che erano letterali sono legati.
Restano tre cose, tutte misurate e nessuna di resa.

1. **I 7 easing semantici hanno zero consumatori, i 6 primitivi ne hanno 162.** Non e’ un
   ricablaggio meccanico: ogni regime usa curve che il proprio livello semantico non ha
   (`response` usa `swing` e `linear`, `ambient` usa `swing`), e **un terzo dei legami e’
   ANNOTAZIONE** — 19 nodi `cursor · …` su 93, 385 keyframe. Il cursore che si muove e’ una
   scelta della tavola, non un valore del kit: legarlo a un semantico di prodotto sarebbe
   un’ancora falsa. Da decidere: token propri nella corsia `.Documentation`, oppure letterali
   dichiarati.
2. **I delay non hanno token.** Il kit ne rende nove — 100 · 200 · 300 · 400 · 2000 · 3000 ·
   4000 · **7000** · **15000** — e tutti tranne 7000 coincidono con una durata gia’ presente.
   Un delay e’ un ruolo diverso da una durata e oggi non ha un posto.
3. ⚠ **18 keyframe inerti portano ancora il vecchio valore letterale di `swing`**
   `(0.5,0,0.5,1)`: sono i primi keyframe delle tre tracce delle sei istanze `.ripple-ring`.
   Non sono raggiungibili — `applyManualKeyframeTrack` **non si scrive sui sottolivelli di
   un’istanza** — e sono inerti, quindi il costo e’ zero. Si chiudono solo spostando quelle
   tracce sulla main.

E una voce per la tavola, non per i token: **`2000ms` e’ dichiarato e non reso** (le due regole
a 2s sono sovrascritte o mai attivate) e va nel blocco «Dichiarato e non reso» di Foundations,
dove il token gia’ rimanda.

---

### 33 · L’opacità legata: le tre voci che restano — ⚪ dichiarata il 25/09

> ⚪ **Dichiarata il 25/09 (giro 422), decisione conservativa dell'utente: si tiene la scelta attuale.** (1) L'alfa resta un numero dentro l'espressione `COMPOSE_COLOR`: il kit non ha una scala di opacità, e inventarla sarebbe un livello senza ancora. (2) `#394146` resta un letterale **dichiarato** sul modo light di `component/hero/bubble/fill`: è un colore di una regola sola (`core.css:977`), non un gradino di palette. (3) È una regola per gli strumenti, non un difetto: resta scritta qui.

Chiuso il giro (`scratchpad/opacita-legata.md`): la capacità esiste come **espressione**
`VARIABLE_EXPRESSION` / `COMPOSE_COLOR` sul valore di una variabile COLOR — base come ALIAS,
alfa come numero **percentuale 0-100** o alias a una FLOAT — e otto valori traslucidi su dodici
sono stati convertiti a resa identica alla cifra. ⚠ Non e’ legabile ne’ l’opacita’ di un paint
(`setBoundVariableForPaint` accetta solo `color`) ne’ quella di un effetto; quella di un NODO
si’.

1. **L’alfa e’ ancora un letterale.** Le due ricorrenze vere sono **50%** (i due modi di
   `display/border-translucent`, una decisione sola scritta due volte) e la coppia **5 / 12**
   delle ombre, che e’ la scala di elevazione. Creare uno spazio `opacity/…` e’ un livello
   nuovo: senza un’ancora nel kit sarebbe una scala inventata. Da decidere.
2. **`#394146` non e’ nella palette.** E’ la base delle bolle in chiaro (`rgba(57,65,70,.3)`,
   core.css:977) e non ha un primitivo, quindi il modo light di `component/hero/bubble/fill`
   resta letterale. O entra nella scala, o resta dichiarato come one-off.
3. ⚠ **Gli strumenti che leggono `valuesByMode` devono conoscere la terza forma.** Un valore
   puo’ ora essere `VARIABLE_ALIAS`, un RGBA **oppure** `VARIABLE_EXPRESSION`: un censimento
   che si aspetta solo le prime due non trova `.r` e lo scarta o lo conta come letterale. I
   censimenti del 05/09 la gestiscono; gli altri vanno rivisti quando si toccano.


### 66. I blocchi spostati portano la struttura di cartiglio VECCHIA — ✅ chiusa il 28/09

> ✅ **28/09**: ri-censita, la proporzione era rovesciata (160 blocchi `Frame 1 + Frame 2 › body` contro 67 `Frame 1 + body`). `Frame 2` era un involucro puro (niente padding, fill o legami), quindi tutti e 160 sono stati portati alla forma senza involucro, con la guardia per blocco su altezza e larghezza: **227 cartigli su 227 `Frame 1 + body`**.

⚪ **Coerenza, zero resa.** I sette blocchi migrati dalla page WIP il 09/09 —
`media_wizard`, `box-message-head-my-poste`, `banner-campaign`, `banner-campaign-slide`,
`pill-showcase`, `.pill-showcase-image`, `.content-multiwrap-pattern` — hanno la struttura
`block › Frame 1 + Frame 2 › body`, mentre le sezioni che li ospitano (Display/Media,
Display/Boxes, Display/Caroselli, Layout) usano quella corrente `block › Frame 1 + body`. Due
generazioni affiancate dentro la stessa page.

**Che cosa serve**: travasare i figli di `body` da sotto `Frame 2` a un `body` figlio diretto
del blocco, copiando prima layout e sizing, e verificare che gli sbordi restino a zero. Il
cancello non puo' muoversi (e' arredo di documentazione), quindi la verifica e' **la geometria
del blocco prima e dopo**, per blocco.

⚠ **Aggiornata il 10/09**: il secondo giro ne ha spostati altri cinque nella stessa condizione —
`abstract-advantage` e i tre `advantage-detail-spec-*` (Display / Advantage), `abstract-search`
(Input), `outcome` (Feedback), `hero-homepage-slide` (Display / Caroselli), `.content-pattern` e
i due `.animation-objgroup-*` (Layout). E sulla WIP ci sono **due fasce sciolte senza cartiglio**
(`content-search`, `content-cards`) piu' una col tier sbagliato: `hero-content-double` porta la
pill **COMPONENT** dove tutte le altre fasce portano **CONTENT**.

### 67. ~~Sulla WIP restano tre non-fasce senza casa~~ — **CHIUSA il 10/09**

✅ **Eseguita**, insieme a `.content-pattern` e `.animation-objgroup-*`: dodici blocchi
spostati, quattro impronte del cancello identiche riga per riga al baseline. La WIP contiene
ora **solo fasce** — 8 frame, fila unica a `y = 0`, gutter 76.

| set | destinazione | perche' |
|---|---|---|
| `abstract-advantage` · `advantage-detail-spec-row` · `-boxed` · `.advantage-detail-spec-container` | **Display / Advantage** (sezione nuova) | cinque ospiti su due page: nessuna delle due la possiede, quindi una sezione sua, con la ragione nel titolo |
| `.content-pattern` (+ `-reverse`) · `.animation-objgroup-01` · `-02` | Layout / Elementi strutturali | accanto a `.content-multiwrap-pattern`, che e' la stessa classe di oggetto |
| `abstract-search` | Input / Text inputs | ancora `#content-main … .form-group.form-searchbar` |
| `outcome` | Feedback / Messages | ancora `#content-outcome`, `core.css:4782` |
| `cosa-ti-serve` | Layout / Elementi strutturali | **zero consumatori ovunque** — spostato con la dichiarazione che resta candidato al ritiro (§67-bis) |
| `hero-homepage-slide` | Display / Caroselli | accanto a `banner-campaign-slide` |

> **Una famiglia trasversale non appartiene alla maggioranza dei suoi ospiti.** Il primo giro
> l'aveva lasciata ferma proprio per questo, e la terza uscita non e' scegliere il gruppo piu'
> numeroso: e' una sezione sua. ⚠ E l'ospite va risolto al **COMPONENT_SET genitore** — leggere
> `c.name` di un COMPONENT dentro un set restituisce il nome della **variante**, quindi nessuna
> riga si abbina e il censimento sembra vuoto.

📄 `CLAUDE.md`, §«Una famiglia trasversale non appartiene alla maggioranza dei suoi ospiti»

### 67-bis. `cosa-ti-serve` ha zero consumatori e un'ancora che dichiara di non averne — ✅ chiusa (triage 25/09)

> ✅ **Triage del 25/09 (giro 422)**: fatto nel giro 418: cartiglio EXAMPLE coi colori `tier/example/*`.

> ✅ **DECISA il 10/09 — diventa un ESEMPIO (tier arancio).** Né ritirato né tenuto come
> componente: 0 istanze e nessuna ancora nel kit lo rendono materiale di documentazione.

🟡 **Decisione dell'utente, non una misura.** Il set ha **0 istanze in tutto il file** e la
descrizione dichiara «nessuna classe/componente dedicato nel kit: composizione ad hoc di
`.main-pills`». Spostato su Layout / Elementi strutturali per togliere la WIP dall'ambiguita',
non perche' quella sia la sua casa: la domanda aperta e' se debba esistere. Prima di ritirarlo,
il censimento sui quattro carrier (§«deprecata = cancellata», 28/08).

<details><summary>Come era, prima dell'esecuzione</summary>

⚪ Misurato il 09/09, non deciso.

| set | consumatori | perche' e' fermo |
|---|---|---|
| `advantage-detail-spec-row` · `-boxed` · `.advantage-detail-spec-container` | 24 · 84 · 0 in pagina | ospiti su **due page**: `abstract-vol` e `abstract-advantage` (fasce hero, WIP) piu' `card-detailed-bg` e `card-detailed-content` (Display/Card). Famiglia trasversale: assegnarla alla maggioranza sarebbe una scelta, non una misura |
| `outcome` | 4 | e' il contenuto della fascia `content-outcome`, e i due stanno gia' insieme nel frame «Outcome» |
| `cosa-ti-serve` | **0 ovunque** | ancora dichiarata «nessuna classe/componente dedicato nel kit: composizione ad hoc di `.main-pills`» — prima della destinazione va decisa la sua esistenza |

⚠ E `.content-pattern` / `.content-pattern-reverse` **restano**: i loro unici ospiti sono
`abstract-registrazione-prelogin` e `abstract-default`, cioe' le fasce hero della WIP.

</details>

### 68. Due fasce sono in bozza, e una nota le dava per fatte — ✅ chiusa (triage 25/09)

> ✅ **Triage del 25/09 (giro 422)**: §118 (giro 419): `content-showcase` e `content-campaign` sono set con asse `breakpoint`, identiche alla pagina.

> ✅ **DECISA il 10/09 — costruiscile.** `content-campaign` e `content-showcase` prendono il
> proprio COMPONENT come le altre quattro, con la misura kit-side davanti.

🟡 `content_campaign` e `content_showcase` hanno il blocco di cartiglio (`block — CONTENT · …`)
ma **nessun componente**: dentro c'e' solo un «Esempio completo» con un'istanza di `.content`
**generico** riempita a mano. Le fasce fatte hanno un `sample tray` col proprio COMPONENT
(`content-search`, `content-pills`, `content-cards`, `content-outcome`), e usano il trattino
invece del trattino basso.

⚠ **La nota del 07/09 di `CLAUDE.md` dava `content_campaign` per costruito (`21369:3885`) con
«56 istanze migrate su otto pagine».** Quel nodo **non risolve piu'**, e le 56 istanze — sulle
stesse otto pagine, alla cifra — sono di **`banner-campaign`**: la migrazione non c'e'.
Costruirle e' un giro di fascia, con la misura kit-side davanti.

### ~~69. I commenti degli strumenti citano il nome di page vecchio~~ — ✅ chiusa il 24/09 (giro 418)

La page oggi si chiama **«Pages»** (non «Templates», come diceva questa stessa voce: anche lei era stantia). I tre commenti
ora dicono «Pages» con l'id, che è la chiave vera.


⚪ «Pagine di esempio» si chiama **«Templates»**. `dump_altezze.js` indirizza la page per **id**
(`11039:77203`) e quindi funziona; a essere stali sono i commenti in testa, piu' quelli di
`monta_altezze.py` e `tavola_stato.py`. Nessun effetto sulla misura, un effetto su chi legge.

⚠ E la tassonomia delle page e' cambiata: non esistono piu' `Card`, `Containment`, `Section`,
`Data display` — `Display` le ha assorbite. Ogni censimento scritto sui nomi vecchi risponde
«zero» senza fallire.

### 70. `recipe/xs-12-sm-7` non ha un gemello di wrap, e le altre otto ce l'hanno — ⚪ dichiarata (triage 25/09)

> ⚪ **Triage del 25/09 (giro 422)**: non creato di proposito: zero righe WRAP consumatrici, e i legami spaiati non sono un difetto (CLAUDE.md); `grid-column` è un atom che nessuno compone.

⚪ Dopo il consolidamento del 10/09 la famiglia wrap ha **otto** token con un vocabolario solo
(`min-width/{md-4, md-6, md-8, sm-4, sm-6, sm-6-md-3, sm-6-md-4, sm-6-md-4-lg-3}`) e ognuno
combacia con una `recipe/*` per valore: xs sempre `col-6`, da sm gli stessi `col-N` della
ricetta. L'unica scoperta e' **`recipe/xs-12-sm-7`**, che sulla board porta `wrap —`.

**Non e' stato creato di proposito.** Il suo unico consumatore e' il campione `.grid-column` su
`Layout`, `layoutMode: NONE`: non c'e' nessuna riga che vada a capo, quindi il `minWidth` non
deciderebbe niente. Crearlo per simmetria sarebbe la variabile senza consumatore che la regola
del 06/09 vieta — e la famiglia `recipe/*` questo file la dichiara gia' *«costruita per i casi
che qualcuno ha incontrato, non per quelli che ricorrono»*.

⚠ Ma l'argomento non e' pulito: **`min-width/md-8` esiste** e anche `col-8` sta una colonna per
linea. Se qualcuno costruira' una riga `WRAP` di celle `col-sm-7`, il token va creato
(`xs: col-6`, `sm..lg: col-7`) — e finche' non succede, la lacuna e' scritta sulla board.

Chi lo chiude: **misurare i consumatori**, non guardare la simmetria della tabella.

---

## Ri-censimento del 07/09 — quali voci descrivono ancora il file

Le voci aperte sono **46**, e la regola di questo file dice che nessuna è azionabile finché non
è ri-censita. Fatto per quelle il cui claim si verifica con una lettura — struttura di un set,
conteggio di istanze, presenza di un file — in **cinque chiamate in sola lettura**.

| voce | che cosa dichiarava | 07/09 |
|---|---|---|
| **12-quater** | 132 artefatti `__*.html` nel kit | **0** — ne restavano 4 di giri altrui, rimossi. La classe resta: il rimedio non è la pulizia, è il `finally` in ogni sonda |
| **14-bis** | «3 ghost e 10 istanze» | **4 ghost e 14 istanze**, di cui **10 dentro frame di banda** su `scheda-default` e `brand` (due schermate chiuse). ⚠ Una ri-misura del 07/09 le dava a ZERO sui 204 frame: falso — `getInstancesAsync` non vede le istanze dentro uno SLOT |
| **19-bis** | `.pill-showcase-image` ha `asset=01`, il kit ne ha due | **live** — e il `02` **esiste, come ghost** (`11777:50`, nome nello schema con gli slash) con 2 istanze vive |
| **21** | sei italianismi nella prosa | debito **dichiarato**: `vassoio` ha 0 usi vivi (le 6 occorrenze sono citazioni dentro il giro che l'ha chiuso), gli altri sei ~600 e non si riscrivono retroattivamente |
| **23** | `.btn-xs-expand` non ha un carrier | metà chiusa (`Full Width At Xs` c'è su `button-default`, 40 varianti); resta la metà sui quattro consumatori, che non usano `.button-group` |
| **27** | 28 rami remoti mergiati | **34**, cresciuti; il proxy risponde ancora 403 sul delete |
| **34** | l'asse `tone` di `progress-bar-item` | **live**: `blue-light` e `blue-dark` valgono ancora lo stesso |
| **36** | `list family=file` e `list-file` modellano lo stesso `ul` | **live**: `list-file` è un COMPONENT con lo slot `Items` |
| **41** | quattro property `Content` su `box-summary` | **live, ed era l’ultimo — CHIUSA nello stesso giro**, v. sotto |
| **45** | `button-icon` non espone `Icon Type` | **live**: le sue property sono `Focus Ring`, `Is Link`, `Type`, `Size`, `State` |
| **46** | il logo di `box-message-rack-payment-card` | **live**: `Logo` è una `INSTANCE_SWAP` |
| **51** | il nome dell'asse `Margin` | **non stale**: la mitigazione (la ragione nella descrizione) c'è dal 06/09, e la rinomina è la decisione che la voce dichiara di aspettare |
| **53** | i glifi di `.input-state` sono equivalenti di libreria | **live**: `dettaglio/009a-close-m`, `053a-priority-high-m`, `010a-check-m`, tutti e tre `remote: true` |
| **55** | `progress-profile-level` | **live**: asse `breakpoint = lg-md-sm | xs`, due varianti |

### Quattro findings che il ri-censimento ha prodotto e che nessuna voce aveva

> **§19-bis e §14-bis sono lo STESSO difetto visto dai due lati.** Il set
> `.pill-showcase-image` è stato rifatto con gli assi e la variante `asset=02` non è mai stata
> ricostruita: i due consumatori continuano a rendere dal **ghost**, che porta il nome nello
> schema con gli slash (`/02/desktop/top`) abolito il 03/09. Chiudere l'una chiude l'altra —
> e nessuna delle due lo diceva, perché una conta gli assi e l'altra i genitori nulli.

> **§52 ha ripuntato i template e lasciato le istanze.** `posteid-logo-spid` (`15960:4452`) è
> dichiarato «ripuntato al gemello vivo» il 06/09, ed è vero **del template**: nel file le sue
> due istanze puntano ancora al morto. *Un `// url=` corretto sistema il lato codice, non il
> lato file* — sono due popolazioni, e il gate Code Connect vede solo la prima.

> **Il debito degli SLOT ripetuti è stato mitigato ovunque tranne che su `box-summary`, e non
> risolvendolo: NOMINANDOLO.** `main-pills` è sceso a **un** `Content`; `banner-campaign`,
> `.button-group`, `hero-homepage` e `pill-showcase` hanno rinominato ogni slot col ruolo che
> serve (`Slide Left MD`, `Buttons Inline Responsive`, `Body SM Left`…), quindi il pannello non
> mostra più N volte la stessa parola. `box-summary` ha ancora quattro `Content#…` identici. La
> §41 va quindi riscritta: non è «un limite dell'API che non si può chiudere», è **una
> convenzione che il file ha adottato e a cui manca un consumatore**.

> **La §41 si è chiusa nello stesso giro, e non con una misura nuova.** Bastava guardare che
> cosa avessero fatto nel frattempo le famiglie che la voce citava come compagne di sventura:
> quattro su quattro avevano rinominato i propri slot col ruolo. `box-summary` era l'ultimo, e
> la rinomina è costata una chiamata — `editComponentProperty` conserva l'id, quindi le 16
> istanze vive hanno tenuto il contenuto e il cancello è rimasto identico alla cifra.

> ⚠ **E il mio primo censimento le aveva nascoste tutte.** Leggevo
> `Object.keys(componentPropertyDefinitions)` collassando il suffisso `#id` con `k.split('#')[0]`
> — che è la forma giusta per *cercare* una property e quella sbagliata per *contarla*: le
> quattro `Content#20047:0`, `#20047:5`, `#20049:0`, `#20049:5` collassavano in una, e
> `box-summary` risultava a posto. *Un censimento che normalizza la chiave che sta contando non
> può contare i duplicati* — e la firma è che risponda «uno» proprio dove la voce dice «quattro».

---

## Archivi separati, che restano dove sono

| archivio | contenuto | stato |
|---|---|---|
| [`CENSIMENTO.md`](CENSIMENTO.md) §«Difetti del kit» | **29 voci** da segnalare al team HTML | vivo |
| [`SEGNALAZIONE-LIBRARY.md`](SEGNALAZIONE-LIBRARY.md) | buchi della library icone/illustrazioni | 15 §, 5 chiuse |
| commenti Figma | **95 radici aperte, 44 senza risposta** — tutte del 2024-2025 | v. sotto |

⚠ **Lo smistamento fra i due archivi è una regola**: difetto del **kit** in `CENSIMENTO.md`,
buco della **library** in `SEGNALAZIONE-LIBRARY.md`. Due voci erano finite nel file sbagliato, e
in un file indirizzato a chi possiede le icone nessuno le avrebbe mai lette.

⚠ **E i commenti: zero thread del 2026 senza risposta.** Le 44 mute sono tutte del 2024-2025 —
*aperto non vuol dire azionabile*, e su metà di quelle il pin **non risolve più a nessun nodo**
(`getNodeByIdAsync` → `null`). La **risoluzione** non passa dalla REST: la spunta la mette una
persona nell'interfaccia, ed è per questo che *la risposta è il verbale*.

---

## Chiuse dai giri successivi — quello che NON è più un residuo

Sei voci si dichiaravano aperte in `CLAUDE.md` ed erano già state chiuse. Vale la pena averle
scritte: *un residuo con un nome sbagliato è peggio di un residuo senza nome, perché nessuno lo
riapre* — e uno con un nome **giusto** ma già chiuso costa un giro a chi lo esegue.

| voce | chiusa da |
|---|---|
| la PILA (ordine di disegno fra fasce) | il giro «il pattern dell'hero stava davanti alla foto» (13/08) |
| l'illustrazione sopra il titolo, blocco 2 di `landing` | «un contenitore congelato al valore giusto» (19/08) |
| la `list-check` col «•» battuto nel testo | «il totale giusto coi pezzi sbagliati» (19/08) |
| `cards-picture-stretch-02` a xs, due righe invece di tre | il giro `maxLines` (26/08) |
| `hero-homepage`: sei property orfane | **verificato oggi**: le dichiarate sono 3 slot + l'asse `breakpoint` |
| `advantage-detail-spec/boxed` `padding-y` a `17/5` | **verificato oggi**: è `4/4` con `strokesIncludedInLayout: true` |
| `b05`: la scatola della foto a 580×470 | il giro di chiusura di `b05` (29/08) |
| voce E: i ritagli sui MAIN di libreria | il giro «voce E» (03/09): 1614 censiti, 4 reperti |

### 34 · ~~L'asse `tone` di `.progress-bar-item` non ha un'ancora nel kit~~ — **CHIUSA il 09/09** (decisione dell'utente: ritiro)

⚠ Il set si chiama **`.progress-bar-item`** dal 09/09 (retier ad ATOM, v. la voce 66-b): chi
lo cerca col nome vecchio non lo trova.

L'asse è stato **ritirato**: `.progress-bar-item` ha ora il solo `kind = standard | extra`, e il
colore diverso dal default è un **override di `fills` sull'istanza** — che è dove il kit lo
scrive.

**Il difetto era più largo di come la voce lo descriveva: nel file convivevano TRE vocabolari
per lo stesso colore**, e il template Code Connect era il posto in cui si vedeva.

| valore d'asse | Figma rendeva | il template emetteva | il kit scrive |
|---|---|---|---|
| `yellow` | `#eedc00` | **`#fbcd45`** | `#eedc00` (default CSS, `core.css:6534`) |
| `orange` | `#df7400` | `#f0873c` | `#f0873c` |
| `blue-light` | **`#0047bb`** | `#458cfb` | `#458cfb` |
| `blue-dark` | `#0047bb` | `#0047bb` | `#0047bb` |

> **Due valori d'asse che rendono identici non discriminano niente, e la causa erano i token
> di RUOLO sbagliato.** `blue-light` e `blue-dark` erano legati a `color/feedback/icon/info` e
> `color/interaction/default/background/enabled`, due semantici diversi con lo stesso valore;
> `orange` a `color/feedback/icon/warning` — cioè **token di ICONA su un fondo di barra**. Il
> valore non era sbagliato per caso: era sbagliato perché il ruolo lo era.

> **La decisione la chiude una domanda sola: DOVE il kit scrive il valore.** I quattro colori
> diversi dal default stanno in un attributo `style=` inline sul singolo `.progress-bar`
> (`pills-light-genericform-bar.html`), cioè sono **editoriali** — una scelta di chi compone
> quella barra, non una proprietà del componente. Completare l'asse coi valori veri non era
> l'alternativa: **tre di quei quattro colori fra i primitivi del file non esistono**, quindi
> allinearlo avrebbe voluto dire inventare una palette — la classe di difetto opposta a quella
> che l'asse sembrava avere.

**Il ritiro è a costo zero, e lo diceva il censimento prima di scrivere.** Sulle 204 bande le
istanze sono **108, tutte `tone=yellow`** (46 `standard` + 8 `extra` per metà, ripartizione
identica prima e dopo), su cinque pagine — `cerca-spedizioni` 10, `form-01` 2, `form-privacy` 2,
`vol-01` 2, `ui-elements-form` 38. Le sole tre non-`yellow` di tutto il file erano **campioni
di libreria** (`progress-bar` `layout=overlap` e `overlap-extra`): migrati a `yellow` con
l'override di `fills` legato al token che avevano, larghezza conservata (256 · 528 · 55),
grezzo uguale al risolto verificato in chiamata pulita. Solo dopo, la cancellazione.

**Cancello: 204 frame, quattro impronte identiche al baseline** (`1451243761 · 3716707128 ·
1553767267 · 3976820568`), zero stantie e zero sbordi; igiene della sezione `Progress` rifatta
dopo il rifilo della tela del set (1110×248 → 215×92): gutter **24 uniforme su undici
giunzioni**, margini `[70,40,40,40]`, zero sbordi.

> ⚠ **`setProperties` che cambia una variante resetta la larghezza dell'istanza**, anche su
> un'istanza autorata dentro un COMPONENT: le tre larghezze vanno catturate prima e riscritte
> dopo. E il paint si scrive col **grezzo risolto prima di legare** — è il grezzo che rende.

### 35 · ~~`.button-group`: l'altezza e il gap sono lo STESSO numero, e il carrier non c'è~~ — ✅ chiusa il 28/09

> ✅ **Chiusa il 28/09, ri-censita prima (REST, 196 bande) e rimisurata sul kit a 414 e 768.** Il carrier c'era già
> — `button/margin-bottom` (8, il `margin-bottom` del `.btn`) — ma solo le 68 istanze per banda della vetrina lo
> usavano, in override; la main portava `component/button/group/margin` (8 a xs, 0 da sm), che è il margine **del
> contenitore** e vale per il gruppo solo **dentro una card**, dove il kit azzera quello del bottone.
> - **Main**: `paddingBottom` delle 12 varianti non-flow legato a `button/margin-bottom`, cioè il caso normale del kit.
> - **Il caso card resta un override esplicito**, fissato nella stessa chiamata su chi lo ereditava: 26 istanze dentro
>   i componenti di libreria (`card-trendy-*`, `banner-campaign-slide`, esempi di documentazione); sulle bande le altre
>   erano già legate a mano. Il BOOLEAN proposto dalla voce non si può fare: una property non sceglie **quale
>   variabile** lega un campo, e un asse per un solo legame raddoppierebbe il set.
> - **Il difetto vero erano tre istanze per banda**, i corpi di `box-message-default-large` nella vetrina: da sm
>   rendevano il contenitore **44** dove il kit dà **52**, e il pagamento stava nello slot `Corpo`, in override a
>   `paddingBottom: 8`. *Due errori che si annullano*: la somma tornava, la distribuzione no. Nel kit il
>   `btn-container` chiude esattamente il `box-body` e l'unico 8 in più è il suo margine a xs: ora lo slot porta
>   `component/button/group/margin` e il bottone il suo margine. Contenitori a 52 come il kit, cancello identico alla base.
> - Descrizione di `component/button/group/margin` riscritta sul ruolo nuovo.


Aperta componendo la pillola [3] Modals come **due difetti**; la sonda
(`scratchpad/sonda-btn-container-regola.mjs`, 50 pagine × 4 larghezze, **1864 `.btn-container`
resi e 2542 `.btn`**) dice che è **uno solo**, e nomina il discriminante. Dati in
`scratchpad/btn-container-regola.json`.

**La regola del kit, in quattro righe di CSS.** L'altezza del `.btn-container` non ha un valore
proprio: è la scatola del margine del suo bottone.

```
.btn-container            = btn.marginTop + btn.height + btn.marginBottom
.btn-container .btn       margin-top: 8            core.css:9118
.btn                      margin-bottom: 8         core.css:9929
.panel-cards .btn         margin-bottom: 0    ⇐    core.css:9111   ← il discriminante
.btn-container            margin-bottom: 8 a xs    core.css:12743  ← il suo, FUORI dal box
```

| `btn` m | contenitore | gap fra due linee | casi |
|---|---|---|---:|
| **8 / 8** (default) | `btn + 16` | **16** | 1370 btn · 45 gap |
| **8 / 0** (dentro `.panel-cards`) | `btn + 8` | **8** | 1134 btn · 15 gap |
| 0 / 0 (`m-0` esplicito sul bottone) | `btn` | — | 36 btn |

Verificato in tutte e due le direzioni: `btn 24 → cont 32`, `36 → 44`, `52 → 60` con `mb: 0`;
`24 → 40`, `30 → 46`, `36 → 52`, `52 → 68` con `mb: 8`. **Nessun caso fuori dalla formula.**

> **Due difetti che si scoprono a distanza di giri sono un difetto solo quando condividono il
> carrier.** L'altezza del contenitore e la distanza fra due sue linee sembravano indipendenti —
> uno è un padding, l'altro un `counterAxisSpacing` — e sono lo **stesso** `margin-bottom` del
> `.btn`, letto una volta in verticale e una volta fra due line box. Il modello che ne esce ha
> **un** portatore invece di due, e nessuno dei due numeri va scritto: si derivano.

**Che cosa c'era scritto qui e non regge.** «`.btn-container` = `8 + 52 + 8` = 68 a ogni banda»
è vero per **193 casi su 2542** — un bottone `Size=default` fuori da una card. Il caso più
frequente (676) è `btn 24 → 32`. *Un numero misurato su un consumatore diventa una regola solo
dopo che qualcuno ha contato gli altri.*

**Le tre eccezioni, tutte nominate.** `.btn-xs-expand` a xs rende i bottoni `display: block`, e
allora i margini verticali di due fratelli **collassano**: `max(8,8) = 8`, non 16 — tre casi
(`form-01`, `form-privacy`, `vol-01`), ed è la regola del box model, non un'anomalia. I tre
`gap = −30` di `ui-elements-form` sono un **artefatto della sonda**: raggruppa le linee per `y`
esatta, e due bottoni `inline-flex` allineati alla baseline con altezze diverse hanno due `y` pur
stando sulla stessa riga. Il contatore vero è quindi **63 contenitori a più linee, non 66**.

**Che cosa serve per chiuderla — ora è un lavoro specificato.** In Figma il carrier deve essere
il **margine del bottone**, non un padding del gruppo: `paddingTop` costante 8, `paddingBottom` e
`counterAxisSpacing` legati allo **stesso** token, con due valori — 8 fuori da una card, 0 dentro
— cioè una BOOLEAN sul gruppo (`dentro una card`, default `false`) e non una variabile per modo,
perché il discriminante è l'**antenato**, non la banda. ⚠ Oggi il `paddingBottom` è legato a
`component/button/group/margin` (8 xs / 0 sm+), che è il `margin-bottom` del **contenitore**,
cioè un terzo valore che in Figma sta fuori dal gruppo: quel legame va **spostato**, non ritarato.

⚠ **È un giro di famiglia, non di schermata** (~685 istanze su 50 pagine), e va fatto con la sua
verifica: ogni consumatore che oggi riscrive il padding a mano deve poter tornare al main **senza
muovere la propria altezza**. La lista dei consumatori che lo riscrivono è già la prova che il
difetto è della main — `a01 lg` `24/8`, `gamma lg` `32/8`, `serv-online-pagamenti lg` `32/8`,
`a01 xs` `8/16`.

**Nel frattempo** le pillole Modals, Message e **[10] Buttons - Light** portano i valori come
override d'istanza, con la ragione nel nome del nodo.

⚠ **Il 05/09 il difetto si e' manifestato per la prima volta come un NUMERO invece che come una
nota**, ed e' la pillola Buttons a produrlo su scala: **34 righe** — cioe' 34 `.button-group` in
una schermata sola, 68 contando la gemella dark — ognuna delle quali usciva **60 dove il kit da'
68**, perche' il `paddingBottom` legato a `component/button/group/margin` risolve 0 da sm mentre
il `margin-bottom` del `.btn` vale 8. Legato `component/button/margin-bottom` sull'istanza, la
riga chiude alla cifra. *Un difetto di carrier che nessun consumatore aveva ancora esercitato in
quantita' resta una nota finche' non arriva la schermata che lo usa 34 volte.*


### 36 · `list family=file` e `list-file` modellano lo stesso `ul` — ✅ chiusa il 25/09 (giro 422): non sono un doppione

> **Chiusa il 25/09 (giro 422).** La premessa era falsa: le due famiglie hanno la stessa classe ma **due cascate**. Da solo, `.list-file li a` porta `padding-left: 35` e l'icona come `background-image` (il link tiene la larghezza e va a capo); dentro un `.box-rack` con un `.icon`, `core.css:11274` azzera rientro e sfondo e il link si allarga fino al box. `list family=file` modella la prima resa, `list-file` + `list-file-item` la seconda: nessuna fusione. La scelta fra le due è scritta nella descrizione di `list-file` (11867:10704), per chi compone.

Due famiglie Figma con la **stessa ancora** (`ul.list-file`, `core.css:11062-11145`), tutte e
due con `Items` come SLOT e gap 17,6, tutte e due usate. `list family=file` e' un valore
dell'asse della famiglia generica `list`; `list-file` e' un set a se'.

**Che cosa serve per chiuderla**: il censimento dei consumatori di ciascuna sui 204 frame e
sulle page di libreria, poi il consolidamento su quella con piu' consumatori — con
`swapComponent`, che conserva gli override per nome. ⚠ Prima del consolidamento va confrontata
la **firma strutturale** delle due: se e' identica lo swap non puo' muovere un pixel, e se non
lo e' il conto va fatto nodo per nodo (regola del 04/09 sui nove ghost).

### 37 · `.box-rack`: tre famiglie modellano specializzazioni e manca il contenitore — ⚪ dichiarata il 25/09

> ⚪ **Dichiarata il 25/09 (giro 422), decisione conservativa dell'utente: si tiene la scelta attuale.** Le famiglie restano separate (`box-message-rack-file`, `box-message-rack-custom`, i rack di `Box-Rack`): ognuna ha contenuto e consumatori propri, e chi compone sceglie per contenuto, non per tinta. Una base `box-rack` con un asse `tone` resta un'opzione, da riaprire se nasce una quarta specializzazione.

Nel kit `.box-rack` e' un contenitore generico (`core.css:11145+`) che porta fondo, raggio e
padding, e che i modificatori (`box-cyan`, `bg-cyan`, `box-danger`, `box-warning`,
`box-success`, `box-grey`, `box-green`, `box-recommended`) specializzano. In Figma esistono
`box-message-rack-file`, `box-message-rack-custom` e i rack dentro `Box-Rack` — cioe' tre
specializzazioni e **nessuna base**.

**Che cosa serve per chiuderla**: il censimento delle combinazioni di classe che il kit RENDE
(non di quelle che il CSS dichiara — la regola dell'ancora vale sulle combinazioni), e da li' la
decisione fra un asse `tone` su una famiglia sola e le famiglie separate che ci sono adesso.
⚠ Il nome porta gia' l'underscore del contesto (`box-message_rack-file`?) come domanda aperta:
la convenzione del 04/09 dice che l'underscore separa la base dal contesto, e qui la base
sarebbe `box-rack`.

### 38 · `list-file-item action=delete, breakpoint=xs`: struttura sì, contenuto non misurato — ✅ chiusa il 25/09 (giro 422)

> **Chiusa il 25/09 (giro 422).** Misurata a 414 su `pills-light-genericform-list.html` (l'unico include con `.box-rack.flex`): a xs l'azione è la parola `elimina` (`fs-small` semibold), perché l'icona è `hidden-xs`, ed è quello che la variante rende.

L'asse `breakpoint = xs | sm-md-lg` e' stato aggiunto il 05/09 (`.box-rack.flex.flex-column
.flex-sm-row`, `pills-light-genericform-list.html:86-122`) e le tre varianti `xs` sono state
costruite per **clone**, con `layoutMode: VERTICAL`, gap 8, `actions` in `FILL`+`MAX` e i
`componentPropertyReferences` ripristinati. Il **contenuto** della variante `action=delete` a
xs non e' stato misurato contro il kit: nella pillola Liste quella combinazione non compare.

**Che cosa serve per chiuderla**: misurarla nel giro **[0] GenericForm**, che e' l'unica altra
pillola in cui `.box-rack.flex` compare.

### 39 · Il tag `status=downloaded` e' 128 dove il kit ne da' 133,69 — ✅ chiusa il 25/09 (giro 422)

> **Chiusa il 25/09 (giro 422).** Il kit dà 133,69 = 10 + icona **24** + 4 + testo 85,69 + 10 (12/18, 600, spaziatura 0,6). In Figma la scatola dell'icona `input-state-success` era larga 18: portata a 24 col glifo ricentrato (+3) sulle due varianti `downloaded`, e il tag passa da 128 a **134**. Il residuo di **0,31** è l'avanzamento del testo (Figma arrotonda la scatola di un TEXT a intero): nominato, chiuso.

`.tag.tag-success` rende **133,69×24** (padding 3/10, margine 8/16/8/8, fondo `#eff9ec`, raggio
16, icona 24×24 con `margin-right: 4`); l'istanza in `list-file-item action=downloaded` e'
**128**. Lo scarto e' della **larghezza**, quindi non muove nessuna altezza — invisibile a tutti
e tre i cancelli.

**Che cosa serve per chiuderla**: leggere quale nodo governa la larghezza (`HUG` sul wrap contro
un morsetto), e confrontare l'inchiostro dell'etichetta con quello del kit prima di scrivere un
numero.

### 40 · `.summary-field` non sa portare l'icona inline del campo Password — ✅ chiusa il 25/09 (giro 422)

> **Chiusa il 25/09 (giro 422), e con lei §72-e-bis.** `summary-field` è diventato un set (23398:8000) con l'asse **`has-icon`** (`false|true`): la variante `true` mette il valore in una riga orizzontale con gap **4,5** (lo spazio fra testo e `<a>`) e un frame `a` con `paddingTop` **1,64** (la discesa dell'inline-block) attorno all'icona remota `016b-visibility-on-m` a 24, colore `color/interaction/default/icon/neutral` (`#1A1C1E`, misurato sul DOM). Il valore porta `textAutoResize: WIDTH_AND_HEIGHT` con l'altezza `HUG` (col `FILL` verticale la scrittura non attecchisce). Misura contro il kit a 1334: icona a **x 76,5 · y 29,64**, voce **53,64** + 24 di margine = **77,64**, identiche. Le otto istanze Password delle main di `ui-elements-form` e l'esempio su Display sono passate alla variante, e i `paddingBottom: 1,64` sulle celle sono tolti. Cancello identico 4/4, template Code Connect aggiornato (`has-icon` emette lo spazio e l'`<a>` del kit). ⚠ Il cambio di variante si era portato dietro sul `Value` un override `NONE` 71×25,64: va riscritto `WIDTH_AND_HEIGHT` su ogni istanza.

**Dove**: `.summary-field` (`11305:10474`), usata 12 volte nella pillola [6] Summary di
`ui-elements-form`.

**La misura**: nel kit il campo Password di `.box-rack` ha dentro `.form-control-static` un
`<a>` con un'icona a occhio **inline**, e la sua `.form-group` misura **77,64** invece di 76 —
l'1,64 è la discesa della line box che l'inline-block da 24 aggiunge a una riga da 16/24. Il
building block modella label + valore come due TEXT: un'icona inline dentro il valore non è
esprimibile, perché in Figma un TEXT non ospita un nodo.

**Come sta ora**: il di più è un `paddingBottom: 1,64` sulla cella che contiene quel campo, con
la ragione scritta nel nome del nodo. La scatola torna alla cifra alle quattro bande.

**Che cosa serve per chiuderla**: decidere se `.summary-field` debba esporre uno SLOT per il
valore (che permetterebbe l'icona vera) o se l'1,64 dichiarato basti — e il conto lo decide
**quante altre occorrenze** hanno un'icona inline nel valore, che al di fuori di questa pillola
non sono state censite.

### 41 · ~~Le quattro property `Content` di `box-summary`~~ — CHIUSA il 07/09

**Dove**: il set `box-summary` (`11305:81027`), quattro famiglie (`default`, `receipt`,
`rack-grey`, `rack-cyan`).

**Il fatto resta**: `createSlot()` genera un id di property nuovo a ogni chiamata, e dal Plugin
API non c'è modo di far condividere una property SLOT fra varianti costruite a mano — il set ne
dichiara quattro, `Content#20047:0`, `#20047:5`, `#20049:0`, `#20049:5`. A runtime non costa
niente: un'istanza risolve una variante sola, quindi `getSlot` non è mai ambiguo.

**Quello che è cambiato è la diagnosi.** La voce diceva «serve un modo, oggi assente, di riusare
la stessa property SLOT»: il ri-censimento del 07/09 dice che **le famiglie citate come compagne
di sventura hanno già chiuso**, e non aspettando l'API. `main-pills` è sceso a **un** `Content`;
`banner-campaign`, `.button-group`, `hero-homepage` e `pill-showcase` hanno **rinominato ogni
slot col ruolo che serve** — `Slide Left MD`, `Slide Right XS`, `Buttons Inline Responsive`,
`Body SM Left`. Il costo non era a runtime: era **di lettura**, e si paga con un nome.

**Fatto**: `Content Default` · `Content Rack Grey` · `Content Rack Cyan` · `Content Receipt`,
sulla property **e** sul nodo SLOT (*su uno SLOT il nome del nodo È il nome della property*).
`editComponentProperty` conserva l'id, quindi le **16 istanze vive** (4 varianti × 4 bande su
`ui-elements-form`) non hanno perso il contenuto — verificato in chiamata pulita, zero slot
vuoti. Cancello: 204 frame, **quattro impronte e quattro somme identiche alla cifra** al
baseline, `ok: true`, zero stantie e zero sbordi. `tsc` pulito e il gate degli assi invariato
(nessun template risolve `getSlot` su questo set: verificato prima di scrivere).

> **Una voce può essere vera nei fatti e sbagliata nella conclusione, e a smentirla non è una
> misura nuova: è guardare che cosa hanno fatto nel frattempo i suoi stessi esempi.** «È un
> limite dell'API» era vero e chiudeva la domanda; «il file ha adottato una convenzione e a
> questo set manca» era altrettanto vero e la riapriva.

### ~~42 · L'icona di sfondo del rack-cyan cambia ANCORAGGIO col breakpoint~~ — ✅ chiusa il 24/09 (giro 418)

**Fatto**: `ico-pin` (il pin giallo senza logo, 70×86) non è in library né fra i pin di `Image assets`, che hanno un
logo dentro: aggiunto a `Image assets` (terzo gradino della cascata) col PNG del kit, e segnalato
(`SEGNALAZIONE-LIBRARY.md` §21). In `box-summary family=rack-cyan` il segnaposto è diventato **due istanze**, una per
angolo: `ico-pin` 52,09×64 `MAX/MIN` a 24,24 con `visible` su `utility/display/hidden-xs`, e `ico-pin · xs` 56×68,8
`MAX/MAX` a 16,16 con `visible` sulla nuova `utility/display/visible-xs`. Riletto su `ui-elements-form`: xs r16 b15,6,
sm/md/lg r24 t24.


**Dove**: la cella [10] della pillola [6] Summary, `box-summary family=rack-cyan`.

**La misura**: `ico-pin@2x.png` è 70×86 e il kit lo rende come `background-image` del
`.box-wrap` — **56 × 68,8 a `right 16px bottom 16px`** a xs, **auto × 64 (52,09 × 64) a
`right 24px top 24px`** da sm. Non cambia solo la misura: cambia l'**angolo** a cui è ancorato,
e con lui il `padding-right` del wrap (0 a xs, 118 da sm, portato da
`component/summary/box/bg-padding-right`).

**Come sta ora**: un nodo `SEGNAPOSTO` 52,09×64 ancorato in alto a destra, che a xs è al posto
sbagliato.

**Che cosa serve per chiuderla**: due varianti, oppure un nodo per angolo pilotato da un booleano
per modo — e prima la cascata degli asset, perché `ico-pin` è già nella page `Asset` (usata dalla
legenda di `cerca-mappa`) ma **a un'altra misura**: lì è il pin della mappa 35×43, qui è
un'illustrazione di sfondo 70×86, e i due file potrebbero non essere lo stesso asset.

### 43 + 54 · ~~Il box medium: il 9/3 di Bootstrap scritto con `layoutGrow`~~ — **CHIUSA il 07/09**

Erano **due voci per lo stesso difetto con conclusioni opposte** — §43 ⚪ «limite di sistema,
tre uscite chiuse», §54 🔴 «si corregge sulla main» — e la ri-misura ha smentito il
**meccanismo** che tutte e due dichiaravano.

**Che cosa dicevano, ed era falso.** «Figma spartisce lo spazio libero in parti uguali e
conserva le basi». `layoutGrow` **è** onorato come peso; a restare fuori dalla ripartizione
proporzionale è il **padding orizzontale proprio** di ogni figlio `FILL` — una base, non il
minimo di contenuto. Provato per bisezione su un clone della variante md:

| padding txt / col | reso | Bootstrap |
|---|---|---|
| 12/12 · 12/12 | 693 / 247 | 705 / 235 |
| 0 · 12/12 | 687 / 253 | |
| 12/12 · 0 | 711 / 229 | |
| **0 · 0** | **705 / 235** | ✓ |

Le due basi devono essere **entrambe** zero — con basi diverse l'algebra non torna a nessun
peso — quindi il gutter deve uscire dal nodo che porta il peso. **Un frame genitore per
colonna**, che porta `layoutGrow` a padding 0, con la colonna esistente spostata dentro e il
proprio 12/12 intatto: nulla di ciò che sta in `txt` e `col` si muove. Prova controllata con
due consumatori e override sul nodo spostato: `name`, `paddingTop`, `characters` e
`styledTextSegments` sopravvivono tutti.

**E sotto ce n'era un secondo, che il primo nascondeva.** La colonna della CTA era `FILL` in
verticale, quindi non poteva **mai** dettare l'altezza della riga. Nel kit `.row` è un blocco
con colonne flottanti — l'altezza è il **massimo** delle due — e a lg con una riga sola di
testo a dettare è la CTA (bottone 36) contro la colonna di testo (8+24 = **32**): il box
usciva **82** dove il kit dà **86**, col bottone ritagliato dentro una colonna più corta di
lui (`absoluteRenderBounds` 32 su un figlio da 36). Invisibile finché il testo andava a capo
due volte, cioè finché il 9/3 era sbagliato. Portata a `HUG` sulle 8 varianti con CTA.

**Esito.** `ui-elements-form` da **Σ 51,84 a Σ 2,10** (−1,84 / −0,13 / −0,07 / −0,06), le due
righe mosse sono le sue — sm −48 e lg −44, tutte e due **verso il kit** — e le altre **202
righe del cancello identiche riga per riga**. Il meccanismo, la bisezione e il divieto di
rimettere il padding sul nodo che porta il peso stanno nella descrizione del set
(`2228:20499`).

⚠ **La perturbazione va sul nodo la cui altezza è cambiata, non su un antenato.** Corretta la
main, le 12 istanze vive sono rimaste stantie; `itemSpacing ± 0,01` sulla riga `Txt + CTA`
**non ha sciolto niente** — la scatola vecchia era quella della colonna CTA, due livelli più
sotto, e la firma era la solita: un genitore `HUG` di 32 con dentro un figlio da 36.

Prove: `scratchpad/schermata-ui-elements-form.md` §«Il +44 di `Message` a lg»,
`scratchpad/message-box2col-kit.json`.

### 44 · ~~`.box-messages-standing` non ha una famiglia Figma~~ — ✅ chiusa il 28/09

> ✅ **Chiusa il 28/09**: confrontate le strutture, lo standing **non** è un valore di `box-message-default-*` — non ha
> icona, né cornice, né `box-advice`: è una testa (stile `.component/box-messages-standing/heading`, 14/24) e un corpo
> libero. Quindi è una famiglia sua: componente **`box-messages-standing`** (page Feedback, sezione Messages, blocco
> COMPONENT) con la property `Heading` e lo slot `Body` (default: l'elenco e il paragrafo del kit). Nato dal frame
> grezzo, che era già costruito bene; le **8** occorrenze della vetrina (2 per banda) sono ora istanze, col contenuto
> spostato nello slot. Cancello identico. Template Code Connect `feedback/box-messages-standing.figma.ts`.


I due blocchi 4 e 5 della pillola Message sono la stessa `.box-messages-standing`, composta con
**frame grezzi**: nel file non esiste nessun set che la modelli. Costruita bene — esce **498**
con testa 30, corpo 460, `ul` 320, voci `[80, 40, 60, 40, 40, 60]` e `p` 140, i numeri del kit
voce per voce e senza che ne sia stato scritto uno — ma resta materiale di pagina.

**Fatti del kit misurati, che una famiglia futura non deve ri-derivare:**

- `.box-messages-standing :is(h1,h2,h3,h4,h5,h6)` e' **`font-size: 0.875rem`**
  (`core.css:11456`): la testa e' **14/24**, non la rampa `h3`. E' l'unica regola del kit che
  ridefinisce il corpo di un heading per contenitore, quindi un modello che vestisse
  `heading/title-small-h3` sarebbe sbagliato di 6px senza che nessuna scatola lo dica.
- `.box-advice a` e' **`text-decoration: underline`** (`core.css:160`): i link inline del corpo
  sono sottolineati **per la classe del box**, non per un'utility ne' per lo stato.
- Il box e' reso **506** a xs, **306** a sm, **286** a md e **206** a lg (con l'8 di
  `margin-bottom` della riga che lo contiene).

**La decisione, non ancora presa**: i due box sono **l'unico consumatore in tutto il kit**, e il
criterio gia' misurato su `cerca-risultati-luoghi` dice che una famiglia per un consumatore solo
si costruisce **se e solo se il guscio non esiste gia'**. Qui il guscio *somiglia* a
`box-message-default-*` — stessa `.box-advice.box-messages`, stessa icona tonda, stesso bordo —
ma il corpo e' un `ul` con voci a piu' righe e la testa ha un corpo suo. Prima di costruire va
fatto il confronto **struttura contro struttura** fra lo standing e le tre forme esistenti: se
la differenza e' solo la testa e il contenuto, e' un valore dell'asse esistente; se e' il corpo,
e' una famiglia.


---

## Il cancello, che è il contesto di tutto

**204 altezze, `678 931,6942`** — 207 469,8377 · 158 823,5955 · 156 673,8374 · 155 964,4236,
impronte `1451243761 · 3716707128 · 1553767267 · 3976820568`, verificate **riga per riga**
contro `scratchpad/ciclo-schermate/grezzo/parti/p*.txt`. Zero stantie, zero sbordi.

⚠ **Questa sezione era stale di quattro giri** (citava `590 486,0601` e le impronte del 05/09,
di quando `ui-elements-form` era composta a metà) e nessuno se n'era accorto, perché il gate lo
si rilancia sempre e si confronta col **repo**, mai con questo paragrafo. *Un numero scritto in
prosa accanto a uno che si rigenera è una copia in cache: o si rigenera anche lui, o va detto
che è una fotografia con una data.* Il valore vivo lo dà
`python3 tools/gate/impronta_altezze.py`.

`ui-elements-form` è entrata nel ciclo il 05/09 (204 righe invece di 200) ed è **chiusa il
07/09**: le sue quattro righe sono 39 819,1953 · 28 298,5859 · 27 499,5039 · 26 969,0039.

⚠ E in quel giro il cancello ha fatto **più** che confermare: il delta di lg era 44 più piccolo
di quanto la misura diretta della pillola prevedesse, e quei 44 erano una **lettura stantia** su
cui avevo già scritto una diagnosi completa di causa. *Il cancello ricalcola fino alle foglie per
costruzione, quindi è anche il rilevatore delle misure che non lo hanno fatto.*

⚠ **La verifica più economica è l'IMPRONTA, non il diff.** Si sostituisce nel TSV in repo la
sola riga che ci si aspetta mossa e si ricalcola con `tools/gate/impronta_altezze.py`: se il
numero coincide con quello che `dump_altezze.js` calcola dall'altro lato, **nessuna altra riga si
è mossa** — perché una qualunque differenza altrove cambierebbe l'hash. È un `diff` riga per riga
ridotto a un intero, e non chiede di ricucire il TSV a mano.

⚠ **Il cancello non è il totale, e non è nemmeno la somma di parte**: due errori di segno
opposto dentro la stessa parte danno la stessa somma — è già successo due volte.


### 45 · ~~`button-icon` non espone `Icon Type`~~ — ✅ CHIUSA il 12/09

Trovata componendo la pillola [10] Buttons di `ui-elements-form`, dove il kit mette la freccia
`001b-arrow-forward-m` su tutti e 48 i cta di lg. Il set (`9175:59885`, 36 varianti) dichiara
`Focus Ring`, `Is Link`, `Type`, `Size`, `State` — e **nessuna property per il glifo**, mentre le
famiglie sorelle che emettono un'icona (`button-solid`, `button-default`, `link-default`) hanno
tutte un `Icon Type` di tipo INSTANCE_SWAP.

**Il costo si paga sul consumatore**: il glifo va cambiato con `swapComponent` sull'istanza
annidata (percorso `wrap/wrap/<icona>`), quindi 48 swap per banda invece di 48 `setProperties`, e
soprattutto **il pannello di Figma non lo espone**: chi compone in interfaccia non ha modo di
scegliere l'icona senza entrare nell'albero. E' la stessa forma del difetto gia' chiuso sulla X
dell'header — *due portatori dello stesso glifo, e vince quello sul nodo* — vista dal caso in cui
il secondo portatore **non esiste affatto**.

⚠ **Prima di aggiungerla, va deciso se `Icon Type` appartenga a questa famiglia.** `button-icon`
modella `.btn-cta`, che nel kit porta **sempre** un glifo e mai un'etichetta: la property sarebbe
obbligatoria e non facoltativa, il che e' un contratto diverso da quello delle sorelle (dove
`Icon Type` e' governata da `Has Icon`).

**✅ IL CENSIMENTO CHE DECIDE E' FATTO (12/09), e la risposta e' si'.** Su tutto il markup del kit
(esclusi gli artefatti `__*`): **120 elementi `.btn-cta`, 18 file, NOVE glifi distinti**, e
**zero** elementi senza glifo.

| n | glifo |
|---:|---|
| 100 | `019a-plus-m` |
| 11 | `025a-search-m` |
| 3 | `042a-panorama-m` |
| 1 ciascuno | `001a-arrow-back-m` · `001b-arrow-forward-m` · `007b-expand-less-m` · `036a-delete-m` · `076a-description-m` · `017a-file-download-m` |

Quindi: `Icon Type` **appartiene** alla famiglia, e il contratto e' quello che l'entry sospettava
— **obbligatoria, senza `Has Icon`**, perche' 120 `.btn-cta` su 120 un glifo ce l'hanno. Il
default e' `019a-plus-m`, che da solo copre l'83%. *Resta da fare la scrittura*: INSTANCE_SWAP
sul SET (`9175:59885`, 36 varianti) piu' il `componentPropertyReferences` sul nodo icona di
ognuna — e le sei code lunghe da un'occorrenza dicono che senza la property il pannello non
permette di comporle affatto.

**✅ SCRITTA IL 12/09.** `Icon Type#22363:0`, INSTANCE_SWAP sul SET, **36 varianti su 36**
cablate (`componentPropertyReferences = { mainComponent }` sul nodo icona), `defaultValue`
`10528:15802` = `dettaglio/019a-plus-m`. **Zero altezze mosse** sulle varianti e **quattro
impronte identiche al baseline** (1451243761 · 3716707128 · 1553767267 · 3976820568). Nei
`preferredValues` otto dei nove glifi del censimento, cosi' il pannello li offre senza entrare
nell'albero; il nono, `007b-expand-less-m`, **non ha nessuna istanza in questo file** e quindi
non se ne puo' leggere la key — dichiarato nella descrizione del set, si aggiunge scegliendolo
una volta dalla library.

> ⚠ **`defaultValue` di una INSTANCE_SWAP vuole l'ID DEL NODO, non la key** — e il primo
> tentativo e' fallito con «Property value is incompatible with component property type»
> passando `icona.key`. La trappola era gia' scritta in `CLAUDE.md` («`Icon Type` vuole l'id del
> nodo, non la key») e l'avevo applicata al contrario. A dirmi la forma giusta e' stato leggere
> la definizione di una property INSTANCE_SWAP che esiste gia' nel file (`list-item`), invece di
> dedurla: `{type, defaultValue: '10528:15000', preferredValues: [{type:'COMPONENT', key}]}` —
> *l'id nel default, la key nei preferiti, nello stesso oggetto.*

> ⚠ **E scrivendo la descrizione del set ho aggiunto io un livello di escaping.** Il round-trip
> leggi→modifica→riscrivi ha portato `&amp;lt;a href&amp;gt;` a `&amp;amp;lt;` — **nove doppie**,
> la trappola gia' documentata, pagata mentre la citavo. Riparata decodificando fino al punto
> fisso (due giri) e riscrivendo nella **forma stabile**, che non contiene nessuno dei cinque
> caratteri: `«a href»`, `”`, `’`. Censimento dopo: **zero entita'**. *Una trappola scritta nella
> memoria non protegge chi scrive: protegge chi verifica — e il controllo che la trova costa una
> riga (`d.match(/&amp;(amp|lt|gt|quot|#\d+|apos);/g)`), da fare nella stessa chiamata.*

⚠ **E il censimento e' stato sbagliato una volta prima di essere giusto**: un `cd` in un comando
precedente aveva spostato la working directory, la radice relativa non esisteva piu' e la
camminata ha risposto **«0 glifi distinti» senza fallire** — cioe' la classe «un predicato che
risponde niente senza fallire», con la firma peggiore: uno zero che si legge come un'assoluzione
(*«il kit non mette mai un'icona li'»*). A smentirlo e' stato il conto della popolazione sana
accanto al risultato: 117 elementi `.btn-cta` trovati e 0 glifi e' un'incoerenza che si vede.

**Chiusa nello stesso giro, e non era un difetto.** Il censimento variante per variante dice che
le **nove `State=enabled`** (tre `Type` x tre `Size`) non referenziano `Focus Ring`, mentre le
altre 27 si': sembra la firma della property mezza cablata gia' pagata su `link-default` e su
`chip/single`. **Non lo e'.** Misurato dal DOM (`tools/gate/sonda_stati.mjs`, `.btn-cta.btn-primary`
a 1334), il focus di un cta abilitato rende la vernice dell'**hover** piu' l'anello
(`#0047BB` -> `#4270E4`, `outline 3px #E47701`), quindi in Figma si compone come *variante `hover`
+ `Focus Ring` acceso* e sulla `enabled` il riferimento sarebbe una bugia. E il ring sulle
`disabled` e' fedele anche lui: il kit disabilita i cta con la **classe** `.disabled` su un `<a
href>`, che resta focalizzabile — misurato, l'anello compare sulla vernice grigia di riposo.
*E' la regola gia' scritta — «il focus ring sta sulla variante la cui VERNICE coincide con quella
del focus» — e un censimento strutturale che non la conosce accusa il modello corretto.*

### 46 · Il logo di `box-message-rack-payment-card` non segue l'asset che ci scambi dentro — ✅ chiusa il 24/09 (giro 418)

✅ **Chiusa col modello di `payments-ppevo`, senza toccare la main del box.** Su `payments-mastercard`
(14480:38) l'immagine è scesa su un rettangolo interno **48×32,59** con vincoli `CENTER/CENTER`, e il
COMPONENT resta 48×32,59 senza fill e senza ritaglio: le istanze dirette non cambiano, e dove lo swap
impone la scatola 48×32 il vincolo tiene l'inchiostro alla misura del kit. Riletto in chiamata pulita
sulle 204 bande: **12 istanze** (`bpol/conti` e `bpol/carte` e `ui-elements-form`, quattro bande
ciascuna — il «7» sotto contava un'altra popolazione), tutte **box 48×32 · inchiostro 48×32,59**.
Il paragrafo sotto resta come cronaca.


**Che cosa.** Il nodo governato dalla property `Logo` (INSTANCE_SWAP) è **`FIXED` 48×32** nella
main, cioè la misura naturale di `payments-bp`, e **uno swap conserva la scatola del nodo che
sostituisce**. Il kit invece rende ogni logo alla propria misura, dentro uno `span.icon-48`
48×48 con `align-items: center`:

| asset | nativo | reso dal kit | reso da Figma |
|---|---|---|---|
| `payments-bp` | 48×32 | **48×32** | 48×32 ✓ |
| `payments-mastercard` | 53×36 | **48×32,5938** (`max-width: 100%`) | **47,11×32** ✗ |
| `payments-ppevo` | 42×28 | **42×28** | risolto, v. sotto |

**Dove.** 7 istanze su 3 pagine (`conti` 4, `carte` 2, `ui-elements-form` 1) per il mastercard —
e **`conti` e `carte` sono chiuse a Σ 0**. Censimento fatto camminando i 204 frame e
confrontando `mainComponent.id`: 19 istanze in tutto della famiglia.

**Perché non si corregge sull'istanza.** `resize()` sul logo è il **no-op silenzioso** noto
(nessun errore, valore invariato): è struttura interna di un'altra istanza. E una scatola sola
nella main non può essere giusta per tre asset di rapporto e misura diversi — portarla a
48×32,59 rimetterebbe a posto il mastercard e sposterebbe gli altri due.

**Come è stato risolto per `payments-ppevo`, e perché non basta per il mastercard.** Il
COMPONENT nuovo è **48×32** (la scatola che lo swap impone) e porta **dentro** un rettangolo
42×28 centrato con l'immagine e vincoli `CENTER`: l'inchiostro esce giusto senza toccare la
main. La stessa mossa sul mastercard significherebbe **cambiare un componente con 7
consumatori**, due dei quali su schermate chiuse — cioè un giro di famiglia, non una riga.

⚠ **La firma che rende questa classe invisibile**: con `scaleMode: FIT` e lo stesso rapporto
d'aspetto (42×28 e 48×32 sono tutti e due 1,5) l'immagine **riempie** la scatola, quindi non si
vede come letterbox ma come *un logo più grande*, e ogni lettura dell'API dice che è a posto.

**Costo di lasciarla**: 0,89 × 0,59 px di inchiostro su un logo da 48. **Costo di chiuderla**:
misurare i 7 consumatori e decidere se il modello giusto sia il rettangolo interno (come
`payments-ppevo`) su tutti e tre gli asset — che è la forma coerente, e la renderebbe una
correzione di catalogo invece che di componente.

### 47 · ~~Lo slider modella la percentuale PURA, il kit quella della corsa~~ — **CHIUSA il 07/09**

Il difetto **non esiste**: le 12 istanze vive rendono la traccia colorata e il pomello entro
**0,5 px** dal kit, e la bolla entro 0,75. La voce misurava il `progress indicator`, che e un
FRAME **senza fill, senza stroke, senza effect e senza ritaglio** — un contenitore che non
dipinge un pixel — e lo confrontava con la traccia **colorata** del kit. Il Δ che dichiarava
(`16·v/100` = 4 · 8 · 12) e' esattamente la differenza fra quel contenitore e l'inchiostro che
contiene.

**La misura che l’ha chiusa** (12 istanze × 3 grandezze, `progress indicator` letto a parte):

| v | traccia Δ | centro pomello Δ | centro bolla Δ |
|---:|---:|---:|---:|
| 25 | 0 · +0,5 · +0,5 · +0,5 | 0 · +0,5 · +0,5 · +0,5 | −0,25 · +0,25 ×3 |
| 50 | **0 alle quattro bande** | **0 alle quattro bande** | **0 alle quattro bande** |
| 75 | 0 · +0,5 · +0,5 · +0,5 | 0 · +0,5 · +0,5 · +0,5 | +0,25 · +0,75 ×3 |

Lo 0,5 e' l’arrotondamento a mezzo pixel di `(W−16)·v/100` dove cade su un frazionario
(163,5 → 164), non un difetto di modello.

**E il punto 3 — «va misurato il pomello vero» — ha riformulato gli altri tre.** Il pomello e'
**24**, non 16: `core.css:6389` lo dichiara (`width: 1.5rem; height: 1.5rem`) e il pixel lo
conferma (`scratchpad/sonda-pomello3.mjs`, 8 punti su 8; l’inchiostro costante di 20,5 e' la
corda del disco alla quota in cui la sua altezza e' 12, che per D = 24 vale `2√(144−36)` =
20,78). Il `16` del JS **non e' la larghezza del pomello** — il commento del sorgente lo dice,
«calcoli basati empiricamente sulle dimensioni della thumb» — quindi cadono:

- «la traccia finisce sul bordo SINISTRO del pomello»: falso. Il bordo sinistro sta a
  `(W−24)·v/100`, la traccia finisce a `(W−16)·v/100`: **il pomello sovrappone la coda della
  traccia di `8·v/100`** — 2 · 4 · 6 px, indipendente da `W`;
- il punto 2 («ri-ancorare il pomello col bordo sinistro sulla fine della traccia»): sarebbe
  stato un difetto introdotto. La relazione vera e' `centro − fine traccia = 12 − 0,08·v`, cioe'
  10 · 8 · 6, e Figma la rende gia' esatta;
- il punto 4: la deriva della bolla non e' `−9·v/100` ma **`−4 − v/100`** = −4,25 · −4,5 · −4,75,
  cioe' praticamente costante. Anche quella e' gia' resa.

**Fatti del kit da non ri-derivare**, con la formula presa dal sorgente e non inferita
(`utilita.js:973-1005`, `setRangeTrack`/`setRangeBubble`): traccia `(W−16)·v/100`, centro bolla
`(W−25)·v/100 + 8`, pomello **24×24** con centro `(W−24)·v/100 + 12`. Il disco grigio del
disabilitato e' un altro oggetto — `.form-range-disabled .form-range-track::after`, 24×24 a
`right: -1.25rem`, quindi centrato a `fine traccia + 8` — e coincide col pomello abilitato
**solo a v = 50**, che e' l’unico valore su cui il kit lo rende.
### 48 · ~~Il disco di `.input-state` è 20×14 dove l'inchiostro del kit è 20×14,4375~~ — **CHIUSA il 06/09**

Chiusa nello stesso giorno in cui è stata aperta, e la misura che chiedeva ha trovato **due** difetti invece di uno: la scatola (94 istanze su 94 ora al rapporto 18:13 del kit — 20 × 14,4375 nella label, 16 × 11,5556 su `.object-state`, che è la seconda ancora, non una scala sbagliata) e **37 istanze che montavano un'icona diversa dalla propria main con `overrides` VUOTO**. Il cancello non si è mosso, come previsto. Diario in [`scratchpad/input-state-badge.md`](scratchpad/input-state-badge.md); quello che resta è il **gradino della cascata degli asset**, in §53.

<details><summary>La misura di apertura, per il metodo</summary>


**Misura.** I tre SVG (`assets-da/app/generic/img/input-state-{success,warning,error}.svg`) sono
**18×13** con `rx 6.5`; `label .icon img` li rende a `width: 1.25rem` con `padding-bottom: 2`
(`core.css:4968`), quindi contenuto **20 × 14,4375** in una scatola da 20 × 16,44 — misurato dal
DOM su `ui-elements-form` e confermato campionando i pixel di uno screenshot d'elemento a
`deviceScaleFactor: 4`. In Figma le tre varianti sono **20 × 14**, raggio 8 (che su 14 di altezza
clampa a 7, quindi la forma a stadio è giusta in tutti e due).

**Δ = 0,4375 px in altezza**; il rapporto passa da 1,3853 (kit) a 1,4286 (Figma), cioè il disco è
il 3 % più schiacciato.

**Perché non è una riga.** Il set ha **135 istanze** — 55 `error`, 41 `warning`, 39 `success` —
quasi tutte dentro slot, su `ui-elements-form` e sulla page `Input`. E fra le `success` ce ne sono
**12 a 18 × 11,56**, che non sono una scala uniforme delle altre (11,56/18 = 0,642 contro
14/20 = 0,700): prima di toccare la main va misurato **che cosa rende il kit in quei dodici
punti** — sono gli indicatori dentro `list-file` (`pills-light-genericform-list.html:96,114`),
un'altra composizione e forse un'altra misura.

**Che cosa serve**: portare le tre varianti a 20 × 14,4375, rileggere le 135 istanze e verificare
il cancello — un'altezza di 0,44 dentro una label la cui line box è guidata dal testo *non
dovrebbe* muovere niente, ma è esattamente il genere di previsione che va misurata invece che
assunta.

**Costo di lasciarla**: 0,44 px su un'icona da 20, invisibile a scala 1. **Costo di chiuderla**:
un giro che misuri prima i due gruppi di consumatori.

</details>

### 49 · ~~Sette~~ ~~tre~~ **zero** disaccordi fra `getEnum` e assi vivi — **CHIUSA il 07/09**

I tre rimasti dopo il merge del 06/09 sono chiusi, e in tre modi diversi — che è il punto:
*la correzione di un disaccordo non è sempre «mappare il valore».*

| template | asse | esito |
|---|---|---|
| `input/slider` | `value` | **mappati tutti e cinque.** Il set aveva 5 valori (0·25·50·75·100), il template ne mappava 3, e i due mancanti — `25` e `75` — sono **quelli che il kit rende davvero**: i tre `input[type=range]` del kit valgono 25 · 75 · 50 (`pills-light-genericform-otherelements.html:723,739,755`). ⚠ E i loro `step` sono 25 · 0.1 · 5: una corrispondenza value→step su tre casi è una coincidenza del campione, non una regola, quindi `step` resta cablato e **dichiarato** |
| `feedback/box-message-large` | `breakpoint` | **lettura rimossa.** L'asse aveva **un valore solo** (`sm`), cioè non discriminava niente, ed è stato tolto dal set; oggi gli assi vivi sono il solo `state`. Il fatto del kit che dichiarava — la forma `large` **a xs non esiste**, con la cascata Bootstrap una variante `sm` vale sm-md-lg — resta in prosa nel template |
| `action/button-icon` | `Size` | ~~dichiarato, non mappato~~ → **MAPPATO l’8/09**: `responsive` → `btn-responsive`. La dichiarazione del 07/09 poggiava su un censimento sbagliato due volte — v. §49-bis |

**E la dichiarazione è stata resa leggibile dai gate**, con la stessa regola già pagata sui
quattro `carousel-h-scroll-*`: *un problema dichiarato che il gate non sa leggere degrada il
gate*, perché il totale diventa rumore permanente in cui il prossimo drift vero passa
inosservato. Marcatore nuovo, letto da **tutti e due** i gate che pongono questa domanda
(`check_template_variants.mjs` dal Plugin API, `check_template_enums.mjs` dal dump REST — una
dichiarazione letta da uno solo lascia l’altro rosso):

```
// cc-gate: valore-non-mappato-dichiarato: <Asse>=<valore>[,<valore>]
```

⚠ È per **coppia asse/valore**, non un interruttore per file: un valore nuovo sullo stesso asse
torna a essere un problema, che è esattamente il punto. Mutation test eseguito su tutti e due i
gate — marcatore rimosso, dichiarazione spostata su un altro valore, chiave morta aggiunta al
mapping: tre rossi su tre.

**Stato dei gate al 07/09**: `check_template_variants` **PROBLEMI 0** (4 nodi assenti dichiarati
+ 1 valore dichiarato), `check_template_enums` **nessun drift**, `tsc` pulito.

⛔ ~~Resta aperta la decisione di vocabolario: le 12 varianti `Size=responsive` di
`button-icon` non hanno né ancora né consumatori vivi, quindi andrebbero ritirate.~~
**REVOCATA l’8/09 — v. §49-bis: quel censimento era falso, e le varianti sono vive.**

<details><summary>La misura del `tile`, che resta valida come metodo</summary>

> ⚠ **Il caso `tile` non era un difetto da correggere alla cieca: il file aveva già fatto quello
> che i due template CHIEDONO.** `tile-content` (10717:154) ha il solo asse
> `layout = fluid|fixed|selectable`, `tile` (10718:165) il solo `expanded = false|true` — cioè
> la separazione che il punto 5 dell’uno prescrive e il punto 2 dell’altro chiede. A essere
> stali erano i TEMPLATE, che leggevano ancora l’asse dell’altro. Conseguenza silenziosa: in
> `tile-default` `isExpandable = layout === 'fixed'` era **sempre falso**, quindi il
> `.panel-collapse` e lo slot `Details` non venivano emessi MAI.

</details>

⚠ **E la copertura, riletta dal file vivo dopo il merge**: 264 componenti, **8 scoperti
produttivi** — le cinque `table-row_*` di vetrina su Data display e tre asset (`payments-ppevo`,
`ico-upload`, `payments-PagaPp`) — e **4 orfani**, che sono i `carousel-h-scroll-*` dichiarati
(§52). Gli 8 sono nati con l’altra sessione e non hanno ancora un template.

### 49-bis · Il censimento che autorizzava il ritiro di `button-icon` era falso — **CHIUSA l'8/09**

L'utente ha autorizzato il ritiro delle 12 varianti `Size=responsive` che la §49 dava per
«senza ancora né consumatori vivi». **Il ri-censimento prima di eseguire ha smentito tutte e
due le metà**, e la cancellazione avrebbe distrutto **48 istanze vive** senza undo.

| la §49 diceva | la misura dell'8/09 |
|---|---|
| «nel kit `.btn-icon` compare una volta sola e mai con `.btn-responsive`» | vero e **irrilevante**: l'ancora di questa famiglia è **`.btn-cta`**, dichiarata nel commento di apertura del template due righe sopra la mappatura. `.btn.btn-responsive.btn-cta` compare **26 volte**, 12 delle quali in `pills-light-genericform-btn.html` |
| «48 istanze, tutte su un FRAME orfano `Buttons Inline` con `parent === null`» | sono **48 istanze VIVE** su `ui-elements-form`, 12 per banda, dentro lo SLOT `Buttons Inline` di `button-group` |

**Fatti del kit da non ri-derivare**: `.btn-responsive.btn-cta` è dichiarata in **due bande
chiuse** — `core.css:13501` (`max-width: 767`) e `:13712` (`768–991`) — con `padding: 2px 5px`
sopra il `.btn-responsive` base (`padding: 2px 20px`, 14/30, `height: 2.25rem` = **36**). Da md
cade sulla regola base. ⚠ `.btn-responsive` **sostituisce** `.btn-xs`: nel kit non compaiono mai
insieme. Figma rende 36×36 a xs, coerente.

**Fatto**: `responsive → btn-responsive` mappato nel template, marcatore
`cc-gate: valore-non-mappato-dichiarato` rimosso (nessun uso vivo resta, il meccanismo sì).
`tsc` pulito, `check_template_variants` **PROBLEMI 0**, `check_template_enums` nessun drift.
Nessuna scrittura in Figma, quindi nessun cancello da rieseguire.

> **Due ragioni indipendenti che dicono entrambe «morto» sono ciò che rende credibile un
> censimento falso** — è la struttura del caso `box-message-rack-file` (05/09), dove
> `getInstancesAsync` cieco agli slot *e* il predicato per nome sbagliavano insieme. Con una
> ragione sola qualcosa emerge; con due, ogni verifica indipendente conferma lo zero.

> ⚠ **Risalendo il `parent` da un nodo raggiunto per id nudo, il contenuto autorato dentro uno
> SLOT porta alla radice del suo albero STACCATO, che ha `parent === null` e porta IL NOME DELLO
> SLOT.** Si legge come un frame di lavoro dimenticato — e qui il nome, `Buttons Inline`, lo
> rendeva perfino plausibile. Il test della «radice vera», introdotto il 07/09 proprio per
> smascherare i falsi ghost di `getInstancesAsync`, ne produce uno suo. Il censimento che regge
> cammina i **frame di pagina**, entrando in un'INSTANCE **solo attraverso uno SLOT**.

> **E la classe da censire non si sceglie a memoria: si legge nel componente che si sta per
> cancellare.** L'ancora giusta era scritta nel commento di apertura del template — *«nel kit è
> `.btn.btn-cta`»* — due righe sopra la mappatura che stavo dichiarando priva di ancora.


### 50 · `menu` e `b01`: la stessa CTA cambia famiglia fra le bande — ✅ chiusa il 24/09 (giro 418)

✅ **Chiusa nello stesso giro, anche la seconda metà.** (a) `menu` xs·sm: `btn-container` portato a `responsive=true,
layout=stacked` come `b01`, secondaria accesa («Scopri di più», `Size=xs`, `Padding=responsive`), `paddingBottom`
allineato a `b01` (8 · 0): gruppo 183×112 e 193×104, identico a `b01`. `a03`/`b03` sm la secondaria c'era ma col
default `Button`: etichetta e padding del kit, 205×36 a 4,5 dal primario come il kit (x 175,09 − 24 − 146,59); e il
`btn-container` di quelle due istanze portava una nota nel nome («· pt 24 = mt-3 a sm…»), riportato a `btn-container`.
(b) `b03` → **`button-default_on-color`** alle quattro bande, neutro `#1A1C1E` come il kit, freccia remota rimessa e
ricolorata su `text`; per farlo il set `_on-color` (9225:20778) ha ora **`Padding=responsive`** a `Size=xs` (tre
varianti, `wrap` interno 8/8 su `spacing/padding/small`, set allargato a 796 perché la griglia non sovrapponga).
(c) `b01`/`menu` md·lg → **`button-default`** come a xs·sm (`mode-dark` è il modo `dark` di Theme su
`button-default`): 174×52, bianco. Cancello identico 4/4 dopo le scritture sulle istanze.

🟡 **Ri-censita il 24/09 (giro 418), chiusa a metà.** La CTA secondaria vive nel contenuto di
default di uno slot di `hero-intro` concept b (`abstract-advantage` › `btn-container`), e su quattro
bande portava l'etichetta di **default** `Button` a 84 di larghezza: `a03` xs, `b01` xs e sm, `b03`
xs. Corrette con override di pagina (il default della main resta): etichetta del kit («Scopri di
più» su b01, «Acquista con operatore» su a03/b03) e **`Padding=responsive`**, che è
`.btn-responsive.btn-default` (2/8 a xs·sm) — rendono **130** e **205** contro 129,97 e 204,31 del
kit. **Resta aperto**: (a) la CTA secondaria **manca** su `menu` xs·sm e su `a03`/`b03` sm, dove il
kit la rende (misurato a 414 e 768); (b) su `b03` il kit la rende **neutra** (`rgb(26,28,30)`,
`concept-b` senza `mode-dark`), Figma **blu** a tutte le bande, cioè sarebbe
`button-default_on-color`; (c) la famiglia che cambia fra le bande su `b01`/`menu`
(`button-default` a xs·sm, `_on-color` a md·lg) rende bianco in tutti e due i casi, quindi è un
difetto di modello e non di resa.


A **xs·sm** è `button-default`, a **md·lg** è `button-default_on-color`. Le due pagine sono
`concept-b` **`mode-dark`**, cioè il caso 3 del kit (`.mode-dark .btn-default` → bianco,
`core.css:10081`), che il file modella col modo `dark` della collection `Theme` su
`button-default`; `_on-color` modella il caso 2 (`.concept-b:not(.mode-dark)`, etichetta
neutra). *L'incoerenza fra bande della stessa pagina è il rilevatore, e non chiede il kit: qui
il kit dice solo quale delle due ha ragione.*

⚠ E su `menu` la CTA **manca del tutto a xs·sm**: il kit ne rende due per banda (un
`.btn-primary` e un `.btn-responsive.btn-default`), Figma solo il primo. `menu` non è una
schermata chiusa (Σ 12), quindi la voce entra nel suo giro.

### 51 · ~~Il nome dell'asse `Margin` dice una cosa e la geometria ne fa un'altra~~ — **CHIUSA il 09/09** (decisione dell'utente)

Portava il **padding orizzontale** (0 / 4 / 8) e il nome aveva già prodotto un difetto: il
template ci aveva letto l'utility `m-0`. Rinominato in **`Padding`** su tutti e due i set che
lo hanno — `button-default` (9175:60198, 36 varianti) e `button-default_on-intro` (9225:20778,
16) — con i valori che nominano i casi del kit:

| prima | dopo | ancora nel kit |
|---|---|---|
| `default` | **`adjacent`** | `.btn + .btn-xs.btn-default:not(.btn-cta)` → `padding: 2px 4px` (`core.css:9974`) |
| `none` | `none` | `.btn-xs.btn-default:not(.btn-cta)` → `padding: 2px 0` (`:9967`) |
| `responsive` | `responsive` | `.btn-responsive.btn-default` → `2px 8px` a xs·sm (`:13494`, `:13705`) |

> **`default` non era il caso base: era il fratello adiacente.** In questo file `default` è la
> parola **riservata** a chi nel kit ha davvero una classe che finisce in `-default`, e qui
> nominava la regola che scatta *solo* quando un altro `.btn` precede — cioè il caso più
> particolare dei tre. Un nome che promette il caso base su una variante condizionata è la
> stessa classe di difetto del nome dell'asse: chi legge non ha modo di accorgersene, e la
> misura che lo smentisce sta in una riga di CSS.

**Cancello: 204 frame, quattro impronte identiche al baseline** (`1451243761 · 3716707128 ·
1553767267 · 3976820568`, somma 678 931,6942), zero stantie e zero sbordi. Una rinomina di
variante **conserva l'id**, quindi nessuna delle istanze si è mossa — ed è la sola verifica che
serve per un cambio di vocabolario.

Allineati nello stesso giro i sei template che leggevano l'asse (`button-text-default`,
`button-text-on-intro`, `button-default`, `button-icon`, `link-default`, `file-upload`):
`tsc` pulito, e residuo di `Margin` in `code-connect/` **zero**.

> ⚠ **E il gate che avrebbe dovuto verificarlo era ROSSO per la propria fotografia.**
> `check_template_variants` accusava `button-text-default` di leggere un asse `Padding`
> «assente», elencando come vivi `Size, Margin, …`: lo snapshot
> `scratchpad/cc/varianti-vive.txt` era stato generato con nomi di page **che non esistono
> più** (`Card`, `Containment`, `Data display`, `Section`, `Asset`), quindi metà libreria non
> c'era. `find` su un nome inesistente risponde `undefined`, il ciclo scrive `# MANCA <nome>`
> e tira dritto. Rigenerato sui nomi veri — **166 set** — il gate torna verde su questa voce.
> *Un gate che legge una fotografia vecchia non è silenzioso: è rosso per la fotografia, cioè
> un rosso che nessuno può leggere* — la voce 19 lo diceva del caso opposto, e vale identico
> qui. La lista dei nomi di page è ora una **cache dichiarata** in testa a
> `tools/dump_varianti.js`, con l'istruzione di rigenerarla da
> `figma.root.children.map(p => p.name)` prima di eseguire.

### 52 · ~~Sei `// url=` che non risolvono più~~ — **CHIUSA il 06/09**, dalle due sessioni insieme

`getNodeByIdAsync` rispondeva **NULL** su tutti e sei, quindi i nodi erano cancellati e non solo
scaricati. Chiusi in tre modi diversi, ed è la tassonomia che vale:

| | esito |
|---|---|
| `posteid-user-link` (15959:4455) · `posteid-logo-spid` (15960:4452) | **ripuntati** al gemello vivo (18462:11862 · 18462:11807), dopo il confronto property per property |
| `abstract-default-6col` (4289:38891) | **rimosso**: il componente era stato ritirato di proposito, e nel kit a distinguerlo non è un componente ma la colonna che lo ospita |
| i quattro `carousel-h-scroll-*` (18205:132347 · 133590 · 135334 · 133210) | **dichiarati** col marcatore `cc-gate: nodo-assente-dichiarato`: non sono componenti ma una ricetta di composizione |

> **Un `// url=` puntato a un fantasma non dà errore: il nodo risolve, ha le property giuste, il
> template compila.** Un gate che parte dal codice non lo vede per costruzione — guarda solo ciò
> che il codice cita. Lo trova solo il censimento dall'altro lato (`copertura_cc.mjs`).

### ~~53 · `.input-state`: i glifi sono equivalenti di libreria, non i tre `.svg` del kit~~ — CHIUSA il 07/09

**La decisione la prendevano gia' due direttive del progetto, e la piu' specifica vince.** La
voce la dava per aperta («tenere le equivalenti oppure portare i tre `.svg` nella page
`Asset`»): la **cascata degli asset** (19/08) vale per immagini e illustrazioni e manderebbe i
tre SVG nella page `Asset`, perche' in library non ci sono — verificato, `chiavi_icone.py
input-state` risponde zero sui 2932 componenti. Ma la regola delle **icone** e' piu' stretta e
copre esattamente questo oggetto: *ogni glifo si prende SEMPRE dalla library esterna come
istanza remota, mai importato nel file*, con la guardia che rifiuta un componente non `remote`.
Una X, un punto esclamativo e una spunta sono icone.

**E i due carrier sono gia' separati nel modello**: la **pillola** la disegna Figma (colore in
`component/input-state/background-*`, ancorato ai tre file dopo il giro 23), il **glifo** e'
un'istanza remota (`dettaglio/009a-close-m`, `053a-priority-high-m`, `010a-check-m`). Importare
l'SVG intero le rifonderebbe in un vettore solo, perdendo il legame del colore.

**Residuo dichiarato** (misurato il 06/09 a larghezza 20): X 7,52x7,53 contro 8,25x8,25,
esclamativo 2,19x10,16 contro 1,67x10, spunta 8,83x6,39 contro 9,84x7,33 — sotto 1,3px su un
glifo di 8, con le **scatole esatte** dal 06/09. Le due sole strade per recuperarlo — ridisegnare
l'icona o importare l'SVG — le vieta la stessa regola. Scritto nella descrizione del set, cosi'
il prossimo censimento non lo riapre.


### ~~55 · `progress-profile-level`~~ — ✅ cancellato il 25/09 (giro 422, decisione dell'utente)

> ✅ Il set **non era un fantasma** come diceva il triage: era vivo su Feedback, con **6 istanze tutte dentro main fantasma** (`myposte/profilo/head`, `pattern/myposte/profilo/head`, a loro volta usati solo da `template-myposte-profilo/*`, fantasmi anche quelli), e la classe `progress-profile-level` **non esiste nel kit**. Cancellato il blocco di documentazione col componente (l'id non si risolve più), tolto il template Code Connect, fotografia dei set a 266, e corretto `profile-completion-ring`, che emetteva quella stessa classe inesistente: ora emette `.circle-progress` con `--p1/--p2`, come il kit. Gate Code Connect a zero, `tsc` pulito.

Testo originale: `progress-profile-level`: la barra è 24 a xs e 48 da sm, e il numero non ha un'ancora

**Che cosa si sa.** Il set ha l'asse `breakpoint` e le due varianti differiscono per l'altezza
della `progress-bar`: **24 contro 48**. La differenza è strutturale, quindi l'asse è
giustificato — è uno dei dodici verificati nel passo 7 della pulizia — e **non è collassabile**
in una variabile per modo senza prima sapere che cosa rende il kit.

**Che cosa manca.** La misura kit-side: `.progress` nel kit è alta **12** (`core.css`, pista
`#eef0ff`, raggio 24 con `progress-rounded`, misurato il 05/09 su
`pills-light-genericform-bar`), e **né 24 né 48 sono quel valore**. Quindi delle due l'una: o
questa famiglia modella un elemento diverso (il ring di completamento del profilo, che nel kit
è un SVG inline 50×50 su `profilo`), oppure i due numeri sono autorati e non ancorati.

**Perché non è urgente e va comunque chiuso.** Il set ha **zero istanze vive** su tutte le
page — quindi non produce nessun pixel oggi — ma finché i due numeri non hanno un'ancora, la
famiglia dichiara una rampa che nessuno può verificare, e il primo consumatore la eredita.

**Che cosa serve per chiuderla**: misurare dal DOM l'elemento del kit che questa famiglia dice
di modellare (`profilo`, il ring di completamento; e `.progress` dove compare col profilo), poi
o legare i due valori a un token con l'ancora in descrizione, o dichiarare che sono
un'autorazione. ⚠ Il pin di modo su `breakpoint=xs` è stato aggiunto il 06/09 e non cambia
nulla di questo.

Misure del giro: `scratchpad/pulizia-token-06-09.md` §Passo 7.

### 59 · `cerca-mappa-risultati`: le due CTA sono un FRAME grezzo, e allineate al contrario — ✅ chiusa il 25/09 (giro 422)

> **Chiusa il 25/09 (giro 422).** Il frame non stava sulla pagina ma dentro la main `card-default` (8762:177038), quattro varianti. Ed è giusto che resti un frame: il secondo bottone flotta a destra (`.pull-right`) e `button-group` non sa esprimere «uno a sinistra, uno a destra». Rinominato (il `button-group/default` con lo slash era un nome stantio, non un'istanza staccata), bottoni **in cima** come nel kit, e la ragione scritta nella descrizione della famiglia.

**Che cosa si sa.** Sui sedici `.btn-container` di quella pagina il kit allinea i due bottoni
**in cima** (altezze 30 e 36), perche' il secondo porta `.pull-right` e quindi **flotta**: un
elemento fuori dal flusso inline non ha una baseline su cui centrarsi. In Figma quei bottoni
stanno in un **FRAME grezzo chiamato `button-group/default`** — lo schema con lo slash abolito
il 03/09, cioe' un'istanza scollegata — con `counterAxisAlignItems: CENTER`, che e' il valore
giusto per l'altro gruppo di consumatori e sbagliato per questo.

**Perche' non e' stata eseguita.** Essendo un frame grezzo non ha seguito la correzione della
main del 07/09, quindi il difetto e' **isolato** e non si propaga; e `cerca-mappa-risultati` e'
una schermata **chiusa**, quindi la ricomposizione dell'istanza (che e' il lavoro vero: un
frame grezzo va ricomposto, non allineato) va fatta nel suo giro, dove si misura anche che cosa
il grezzo porta di suo.

**Che cosa serve per chiuderla**: ricomporre l'istanza di `.button-group` con la firma
geometrica letta **prima** dello swap, poi l'allineamento in cima come override d'istanza con
la ragione (`.pull-right`, il float) nel nome del nodo — perche' e' l'eccezione, e senza la
ragione scritta il prossimo censimento la uniforma. Censimento: `scratchpad/sonda-btn-align-v.mjs`.


### 61 · ~~Il `ms-1` sull'icona in coda~~ — **CHIUSA l'08/09**

Non erano 7 nodi ma **26** — il censimento della voce contava i nodi *del kit* (7 elementi
distinti) invece delle *istanze Figma* (`myposte-index` 4 per banda, `bacheca` 2+2+3+3, perché
«Segna come letto» è `hidden-xs hidden-sm` e a xs e sm non rende).

Scritto `itemSpacing = 4` e rinominati **`link ms-1`**, così il nome dichiara l'utility che porta
il valore. La preoccupazione della voce — «4 px su un bottone corto possono spostare un punto di
andata a capo su due schermate chiuse» — non si è realizzata: eseguita insieme alla §62, le
larghezze finali coincidono col kit entro **+0,94** su undici firme su undici, e il cancello è
identico riga per riga.

Misure e tabella in
[`scratchpad/link-fixed-hug.md`](scratchpad/link-fixed-hug.md).

---

### 62 · ~~80 istanze di `link` sono `sizH: FIXED`~~ — **CHIUSA l'08/09**

Il ri-censimento ha **ribaltato la diagnosi**: le 80 sono quattro popolazioni, e il difetto
dominante non è il sizing ma il **contenuto**.

| gruppo | n | Δ contro il kit | che cos'era |
|---|---:|---|---|
| **contenuto sbagliato** (`myposte-index`) | 40 | da −68 a +54 | «Scopri i dettagli» dove il kit dà tre etichette diverse; **«Link»** — il default della property — dove il kit dà «Lorem ipsum» e «Vai al profilo finanziario» |
| contenuto giusto, larghezza sbagliata | 24 | +6,64 | «Vedi dettaglio» |
| **`FIXED` inerti al valore giusto** | 8 | +0,89 / +0,59 | `documentale`, `glossario` — nessun difetto di resa |
| larghezza sbagliata | 4 | **−21,42** | `login`: il `FIXED 217` **ritagliava** 22 px del naturale 239 |

Eseguita in tre passi, e l'ordine è il punto — **contenuto → gap → `HUG`**: con `HUG` per primo
la larghezza esce da un testo sbagliato, col gap dopo cambia una seconda volta. 40 `Label`
(`setProperties`, non `characters`), 26 `itemSpacing`, 80 `HUG` coi morsetti azzerati prima;
`dh = 0` su tutti e ottanta. Undici firme su undici entro **+0,94**, il pavimento di
arrotondamento della scatola di un TEXT.

Misure, join per coordinate e trappole in
[`scratchpad/link-fixed-hug.md`](scratchpad/link-fixed-hug.md).

---

### 63 · ~~I due `.btn-link` del drilldown~~ → **`menu` modella uno stato che il kit non rende** — 🟡 ri-censita l'08/09 — ✅ chiusa (triage 25/09)

> ✅ **Triage del 25/09 (giro 422)**: decisa il 10/09: «congelata com'è»; la descrizione dichiara il WIP.

> 🚧 **Dichiarata WIP il 24/09 (direttiva dell'utente: «sul menu specifichiamo che è WIP»)**: la descrizione di
> `drilldown-menu` apre con `🚧 WIP` e dice che cosa manca rispetto al kit (sezioni dashboard, separatore, gruppi, card)
> e che lo stato root non ha riscontro. Era l'azione che la decisione del 10/09 chiedeva e che non risultava fatta.
>
> ✅ **DECISA il 10/09 — congelata com'è.** Niente ritiro e niente riempimento: `menu` resta nel
> ciclo e la divergenza va **scritta nella descrizione**, perché il kit quello stato non lo rende
> e non sa produrlo.

La voce diceva «due link mancanti, si compongono nel giro di `menu`». Il ri-censimento ha
allargato il perimetro due volte e poi ha cambiato la domanda.

**1. Il modello Figma del drilldown è una frazione del kit.** `drilldown-layer` (asse
`content = custom | root | category | detail`) è **`Heading` + SLOT `Items` con N
`drilldown-item`**. Il kit mette in ogni layer una **pila di sezioni**
(`drilldown-section-wrap` › `drilldown-section` › `drilldown-section-obj`), e nessuna di
esse è modellata: manca la `drilldown-section-dashboard` (a lg **200** = `h3` + CTA **114**
e i due link **56**), la card `panel-cards-basic` (**218**), il separatore «Scopri
l'offerta» (**40**), i tre raggruppamenti `h4` (134 · 218 · 176). Costruire i due link
sarebbe costruire il **secondo** `drilldown-section-obj` senza il primo.

**2. `menu` rende il contenuto di DEFAULT dello slot, su tutte e quattro le bande.**

| frame | layer | item | il kit ne rende |
|---|---:|---:|---:|
| `menu — xs` / `— sm` | 1 | **4** | 9 |
| `menu — md` / `— lg` | 3 | **12** | 31 |
| `menu-detail — xs` / `— sm` | 1 | 9 | 9 ✔ |
| `menu-detail — md` / `— lg` | 3 | **31** | 31 ✔ |

Le dodici etichette di `menu` sono «Mutui e prestiti / Assicurazioni / Risparmio e
investimenti / Conti e invio denaro» ripetute tre volte, e nel markup del drilldown **non
compaiono**: è autorato solo l'`Heading` dei tre layer. `menu-detail` è invece corretta
voce per voce.

**3. E la domanda non è di modello, è di ANCORA.** Nel kit c'è **una sola** pagina che
include il drilldown, e `drilldown-menu.html` rende i tre livelli **già tutti aperti**. Le
quattro funzioni che cambierebbero stato — `navSideMenu`, `menuPanelOpn`, `menuBack`,
`menuReset` — sono **commentate** (`utilita.js:496-559`) e le loro chiamate pure
(`start-script.js:105-106`): è il difetto del kit già registrato in `CENSIMENTO.md`. Lo
stato «radice» che `menu` modella **il kit non lo rende e non sa produrlo**; lo stato reso
è uno solo, ed è quello di `menu-detail`. Conferma indipendente: `kit-altezze.tsv` dà a
**`b01`, `menu` e `menu-detail` le stesse quattro altezze** (2261 · 1809 · 1979,1875 ·
2034) — tre righe per un markup solo.

**Che cosa serve per chiuderla, e perché non è stata eseguita**: la scrittura dipende da una
**decisione dell'utente** — *ritirare `menu` come stato senza ancora* (e con lei un frame ×4
dalla page), oppure *riempirla copiando da `menu-detail` e poi costruire le sezioni*.
Riempire una schermata che modella uno stato che il kit non rende significa modellare meglio
una cosa che non c'è; ritirarne una dal ciclo è una scelta editoriale. La misura kit-side è
completa e sta in [`scratchpad/link-fixed-hug.md`](scratchpad/link-fixed-hug.md) §63 — i due
link compresi (link1 «Bacheca» **94,67×24** `padding: 2px 0`; link2 «Le tue prenotazioni»
**184,81×24** `padding: 2px 4px`; `column-gap: 16`; container **40** con una riga, **80** con
due).

---

---

### 64 · `myposte-index — xs`: uno sfasamento di +100 dentro la griglia card — ✅ chiusa il 28/09 (non descrive più niente)

> ✅ **Ri-misurata il 28/09**: le dieci `card-service` di `myposte-index — xs` stanno alle `y` del kit al centesimo
> (1738,64 · 1968,64 · 2198,64 · 2452,64 · 2682,64 · 2912,64 … contro le `y` del kit più i 62 della barra di Safari),
> e la banda è alta 5559,64 contro 5412 + 148 del kit. Lo sfasamento è stato assorbito da un giro successivo; la voce
> resta come traccia del metodo (il join per ordine, non per `y`).


Trovato dal join per coordinate della §62. Su `myposte-index` a **xs** le sei card «Vedi
dettaglio» stanno alle stesse `y` del kit fino alla quinta; fra la quinta e la sesta Figma
avanza di **+230** dove il kit avanza di **+130**. Sulle altre tre bande lo sfasamento non
c'è.

`myposte-index` è **chiusa a Σ 0**, quindi i 100 px sono **compensati altrove dentro la
stessa banda** — la firma dei due errori che si annullano, già pagata una decina di volte in
questo file. Un totale giusto con la distribuzione sbagliata non lo vede nessuno dei tre
cancelli: le altezze tornano, le fasce non lo toccano, il diff a blocchi lo legge come
antialiasing.

**Che cosa serve per chiuderla**: la scomposizione blocco per blocco di `myposte-index — xs`
contro il kit, che è il primo passo del giro di quella schermata. Il join che l'ha trovato è
in `scratchpad/btnlink-larghezze.json` (lato kit) e
[`scratchpad/link-fixed-hug.md`](scratchpad/link-fixed-hug.md) (lato Figma).

⚠ Corollario di metodo, pagato lì: **un join per `y` sbaglia esattamente gli abbinamenti che
stanno dopo lo sfasamento**. Dentro un gruppo omogeneo si indirizza **per ordine**, non per
coordinata — e il conto che ne esce (40 invece di 41) è la prova che il 41° era il falso
positivo.

---

### 65. Le pagine di esempio autorano righe e colonne a mano — 🟡 i QUATTRO passi CHIUSI il 09/09 (piu' il catalogo ripuntato), resta la coda dei 2470 grezzi — ✅ chiusa il 28/09 (1049 grezzi fuori ricetta, dichiarati)

> 🟡 **Ri-censita il 28/09 (REST, 196 bande, si entra nelle istanze solo dagli SLOT)**: restano **2082** frame grezzi
> `row`/`col*` (922 righe, 1160 colonne). **762 sono della vetrina `ui-elements-form`**; poi `scheda-default` 132,
> `cerca-risultati-luoghi` 76, `bacheca` 75, `home` 72, `assistenza-home` 70, `landing`/`premium` 65. Per ospite:
> `content` 603, `form-fieldset` 435, `content-wrap` 275, `panel` 259, `.grid-row` 199, `tile` 64, `content-cards` 64.
> È l'unica voce aperta di questo file, ed è una **campagna per famiglia**, non una passata: la direttiva del 25/09
> dice di portarli sulle ricette pubblicate dove esistono (`form-row` per le righe di campi nei `form-fieldset`, le fasce
> `content-*`) e di lasciarli frame dove nessuna ricetta li porta. L'ordine sensato è per ricetta: prima i 435 dei
> `form-fieldset` verso `form-row`, poi le fasce.
 >
 > 🟡 **28/09, primo lotto (`form-fieldset` → `form-row`)**: nel kit i fieldset di `ui-elements-form` sono in gran parte
 > `.row > .col-sm-12` impilate, e in Figma erano `row`/`col` verticali col solo padding verticale (niente fill, bordo o
 > padding orizzontale; il genitore `Content` ha gap 0 in tutti i 183 casi). Portate su **`form-row columns=1`**
 > (`breakpoint` dalla banda) le tre forme pulite: riga di sole colonne (una `form-row` per colonna: padding della riga in
 > testa e in coda, della colonna sullo slot `Column 1`, legami compresi), colonna sola, riga con contenuto diretto.
 > **112 frame → 142 `form-row`** su 24 bande (`ui-elements-form`, `form-01`, `form-02`, `vol-01`, `landing`, `premium`);
 > pose dei contenuti identiche **93 contenitori su 93** (hash di nome e scatola, prima e dopo, in chiamate pulite),
 > cancello identico 4/4. Grezzi **2082 → 1897**, nei `form-fieldset` **435 → 219**. Restano nei fieldset 71 righe di primo
 > livello: 20 di sole `.grid-column` e 51 miste (`col` + `.grid-column`, `container-switch`, `pagination-wrap`), più 31
 > righe annidate finite dentro le `form-row` (le griglie `col-sm-6`/`col-sm-3` della vetrina).
 >
 > 🟡 **28/09, secondo lotto**: le `.grid-column` delle righe restanti sono tutte `recipe=xs-12` con padding 0, cioè
 > colonne piene: lo script le tratta come le `col` (lo slot `content` passa su `Column 1` coi suoi padding), e ogni
 > contenuto diretto della riga diventa una `form-row` sua; il gap della riga, dove non è legato, va nel `paddingBottom`
 > delle `form-row` non ultime. Guardia per riga: salta se trova una colonna non verticale, una colonna più stretta della
 > riga o un gap legato. **68 righe migrate, 6 saltate**; pose identiche **52 contenitori su 52**, cancello identico 4/4.
 > Grezzi **1897 → 1712**, nei `form-fieldset` **219 → 33**.
 > **Fuori ricetta, dichiarati (13 righe di primo livello, tutte su `ui-elements-form`)**: le tre righe `.form-inline`
 > (sm, md, lg: colonne `HORIZONTAL` con gli spaziatori dell'allineamento inline-block; a xs il kit impila e la riga è
 > migrata), le tre col `col-md-10` del `box-summary` (904 su 1090: `form-row` non ha colonne strette; a xs è piena ed è
 > migrata), le griglie di `box-small` `col-sm-6 col-lg-4` (riga `WRAP` con `minWidth`, la forma che il file prescrive per
 > una soglia di colonne che cambia con la banda; `form-row` ha il numero di colonne fisso), e le `col` orizzontali dei
 > `box-messages` (il testo con `U+200B` e il bottone a destra). ⚠ Il xs di `form-inline` e `box-summary` è quindi
 > strutturato diverso dalle altre tre bande: è la resa del kit (a xs le colonne sono piene), non una svista.
 >
 > ✅ **28/09, passata universale su tutti gli ospiti (chiusa)**: decisione dell'utente — *sciogliere* i wrapper inerti
 > (niente padding, niente fondo, allineamento e gap uguali al genitore: i figli salgono al genitore col loro sizing) e
 > portare su **`form-row columns=1`** quelli col padding (padding, gap e allineamento sullo slot, legami compresi); le righe
 > `HORIZONTAL` di 2–3 colonne grezze uguali, gap 24, allineate in alto e senza padding orizzontale su **`columns=2|3`**
 > (solo da sm). La descrizione di `form-row` è allargata a *riga Bootstrap* (`Kit: .row › .col-*`), nome invariato.
 > Tre passate: grezzi **1712 → 1145 → 1049**, la terza trova 31 candidati annidati e li salta tutti — punto fermo.
 > Cancello delle altezze identico **196/196** dopo ogni passata (verificato ricommutando le bande e le `form-row`
 > annidate: le letture accusatrici erano stantie, tutte rientrate).
 > **Restano 1049 grezzi (363 righe, 686 colonne), fuori ricetta per costruzione** — il nome resta frame e la ragione è
 > la forma: `row-cards` e le altre righe `WRAP` col `minWidth` (la soglia che cambia con la banda); righe con genitore
 > `HORIZONTAL` (colonne vere affiancate); colonne coi morsetti `col-md-*`; righe con figli `ABSOLUTE` (decorazioni);
 > righe che dipingono (`tile-content`); righe multi-colonna a xs (`col-xs-6`); colonne di larghezza diversa o equalizzate
 > (`FILL` in altezza); righe `GRID`; le colonne `FIXED 1` con dentro contenuto nascosto (bpol, `gamma`, `bacheca`).
 > Per ospite: `content` 277, `form-row` 202 (righe annidate delle vetrine), `.grid-row` 177, `panel` 102, `content-wrap`
 > 69, `tile` 64, `tile-content` 50; per pagina `ui-elements-form` 254, `scheda-default` 93.
 > **Lezioni della passata** (costate una correzione ciascuna, già nello script): (1) sciogliendo una riga `HORIZONTAL` il
 > `FILL` in larghezza dei figli diventa `FILL` in altezza nel genitore `VERTICAL` (−1184,5 su `ui-elements-form` xs) —
 > il sizing si salva prima e si riscrive dopo; (2) spezzare una riga in N `form-row` somma N−1 volte il gap del
 > genitore (+96 su `profilo` xs) — lo split solo con gap genitore 0, altrimenti un solo slot; (3) una colonna `FIXED 1`
 > col contenuto nascosto non è un wrapper: portata su una `form-row` visibile, cresce — guardia `HUG` in altezza e
 > visibilità copiata; (4) il «nudge» di un campo legato lo slega (8 `content-heading` su `assistenza-*`, rilegati): per
 > forzare il ricalcolo si commuta il sizing, mai un valore.

> 🟡 **Triage del 25/09 (giro 422)**: la soglia di wrap a xs è dichiarata (vetrina e descrizione di `.grid-column`); 65-a aspetta la decisione dell'utente (con §82-a); 65-b, d, e e il residuo `#EEDC00` di 66-a sono lavoro Figma; 65-c è lavoro sui template (con 72y-octies).

⚠ **Il ramo che ha eseguito i quattro passi e quello che ha ri-misurato il residuo sono
due sessioni diverse dello stesso giorno**, riunite qui. La seconda ha letto il file vivo
invece del backlog prima di attaccare il passo 1, e ha trovato la famiglia gia' rifatta —
`git fetch && git log --oneline origin/claude/* --not origin/main`, la regola scritta dal
04/09, alla sua prima volta che paga. *Senza, la ri-misura avrebbe detto «la voce descrive
un modello che il file non ha piu'», che e' vero e **indistinguibile** da «qualcun altro
l'ha appena chiusa» — e le due diagnosi portano ad azioni opposte.*

**Il residuo — «restano due rampe delle dodici piu' frequenti» — e' chiuso il 09/09: ZERO
ricette da creare.** Ri-misurato il lato kit (`tools/gate/infissi_colonna.py` sulle 51 pagine
assemblate: 3299 celle, 79 rampe) e censiti i 57 token `tech/grid/*` in sola lettura, i due
numeri della voce sono esatti e **nessuno dei due e' un token mancante**:

| rampa | celle · file | perche' non chiede una ricetta |
|---|---|---|
| `12/12/10/10 push 0/0/1/1` | 57 · 34 | non e' una ricetta di colonna: sono **due carrier che esistono gia'** — `content/col-md-10` per la larghezza e `container/col-md-push-1` come `paddingLeft` della **riga**. E i due nodi sono la convenzione **dichiarata** (03/09): il `maxWidth` di Figma comprende il padding e il `left` del CSS no, quindi un nodo solo chiederebbe `maxWidth = push + contenuto` |
| `12/12/2/2` | 32 · 32 | e' **un include solo** — `footer-content-info.html:4`, incluso da 33 pagine — quindi non 32 posti da migrare ma il **footer**, che in Figma e' gia' una famiglia: le sue colonne stanno dentro la main, fuori dal perimetro dei gusci autorati |
| `6/4/2/2` | 30 · 2 | i campi del tile di `conti` e `carte`, cioe' contenuto dello SLOT `Fields` di `tile-content`, gia' modellato da `tile-field` (184 istanze autorate) |

> **Un conteggio di CELLE legge come un conteggio di POSTI, e su un include ripetuto sbaglia di
> trentadue volte.** «32 celle su 32 file» sembra la coda lunga da colmare; e' una riga di
> markup che 33 pagine includono. Il predicato che discrimina non e' quante celle: e' **quante
> combinazioni di classe distinte** le producono, e qui e' una (`col-md-2` nudo, ×32).

> **E la domanda «manca un token?» non si chiude sul token: si chiude sul PERIMETRO.**
> `content/col-md-2` davvero non esiste — c'e' solo `content/col-2` costante — ma nessuna delle
> tre rampe vive fra i gusci che §65 doveva migrare: due stanno dentro un componente e la terza
> ha gia' i suoi due carrier. *Creare la ricetta sarebbe stato corretto nel valore e inutile
> nell'uso.*


**Direttiva dell'utente (07/09)**: *«a regime, tutte le pagine di esempio dovrebbero essere
composte da component content»*, e poi *«il segreto sta nel sintetizzare in meno ricette
possibili»* e *«non ti fare ingannare dai nomi, che anzi andrebbero semplificati — tenute solo
le particelle che individuano le differenze dalla base»*.

**Misurato** (banda lg, 212 fasce su 51 pagine):

| livello | istanze | frame grezzi |
|---|---:|---:|
| `.content-wrap` | **168** | 1 |
| `row` | **0** | **174** |
| `col` | **0** | **198** |

Le fasce sono gia' tutte istanze (212 su 212); a essere autorato a mano e' il loro **guscio
interno**. `.grid-row` (17982:72, recipe `spaced · spaced-fixed · fixed · card-group ·
default`) e `.grid-column` (17982:61, recipe `full · half · third · quarter · wide · narrow ·
centered · full-desktop`) esistono su Layout da tempo. ⚠ Le istanze non sono zero come questa
voce dichiarava: sono **18**, tutte dentro le vetrine di verifica su Layout (6 di `.grid-row
recipe=base`, 12 di `.grid-column recipe=xs-12`) e **nessuna sulle Pagine di esempio**.

⚠ **E non li usava nessuno perche' non erano usabili** — corretto il 09/09, passo 1 qui sotto.
Le recipe di colonna erano **`FIXED`
calibrate su lg** — 1164 · 582 · 388 · 291 · 776 · 970 — **senza asse breakpoint e senza un
solo legame ai token di griglia** (`boundVariables` porta solo `paddingLeft`/`paddingRight`).
Chi compone una pagina a quattro bande non puo' usarle. Sono anche modellate col metodo che
questo file scarta: la ricetta giusta e' **`FILL` + `maxWidth` legato a
`tech/grid/width/content/recipe/*`** piu' `minWidth` legato a `tech/grid/wrap/*`, non una
larghezza fissa. E due recipe su otto erano **duplicati di valore**: `narrow` = `third` = 388,
`full-desktop` = `full` = 1164 — sciolti dalla rinomina sulle rampe, che per costruzione sono
distinte.

**Quante ricette servono davvero.** Normalizzando i nomi alle sole particelle che differiscono
dalla base (togliendo le utility `mt-*`/`mb-*`/`py-*`, gli hook `equalize-*`, `row-group` e i
suffissi editoriali) i gusci distinti passano da **100 a 81**, e le combinazioni di classe sono:

- **righe: 4** — `row` nudo 144, `row-space` 24, `row-space row-fix` 12, `row-fix` 8. Le cinque
  recipe attuali le coprono gia' tutte.
- **colonne: 33 osservate, e dieci coprono 176 su 198** — `col-12` ~76, `col-10 col-push-1` ~70,
  `col-picture`/`col-text` 40 (sono dell'hero, gia' componente), `col-12 col-4` 21,
  `col-12 col-6` 14, `col-12 col-6 col-3` 8, `col-12 col-6 col-4` 5, `col-12 col-7`/`col-5` 5,
  `col-12 col-8` 3, `col-8 col-push-2` 1.
- **`col-structure` e' ortogonale**: si aggiunge a `col-12` e a `col-10 col-push-1` senza
  cambiarne la larghezza — quindi e' un BOOLEANO, non un valore di recipe.

**Le rampe di COLONNA, misurate dal kit il 07/09** (`scratchpad/rampe_colonna.py`, 2120 celle,
artefatti `__*` esclusi): **95 rampe distinte, e dodici coprono l'86%**.

| rampa xs/sm/md/lg | celle | cum | nome della recipe |
|---|---:|---:|---|
| `12/12/12/12` | 1172 | 55,3% | `xs-12` |
| `12/6/6/6` | 176 | 63,6% | `xs-12-sm-6` |
| `12/4/4/4` | 100 | 68,3% | `xs-12-sm-4` |
| `12/6/4/4` | 91 | 72,6% | `xs-12-sm-6-md-4` |
| `12/7/7/7` | 61 | 75,5% | `xs-12-sm-7` |
| `12/12/10/10 push 0/0/1/1` + structure | 55 | 78,1% | `xs-12-md-10-push-1` |
| `12/12/12/12` + structure | 38 | 79,9% | `xs-12` + booleano |
| `6/4/2/2` | 36 | 81,6% | `xs-6-sm-4-md-2` |
| `12/6/3/3` | 28 | 82,9% | `xs-12-sm-6-md-3` |
| `12/12/6/6` | 21 | 83,9% | `xs-12-md-6` |
| `12/3/3/3` | 19 | 84,8% | `xs-12-sm-3` |
| `12/10/10/10 push 0/1/1/1` | 18 | 85,6% | `xs-12-sm-10-push-1` |

⚠ **E la misura conferma la trappola dell'infisso, con i due casi affiancati**: la forma
dominante del col-10 e' `12/12/10/10 push 0/0/1/1`, cioe' l'infisso e' **md** — ma esiste anche
`12/10/10/10 push 0/1/1/1`, infisso **sm**, su 18 celle e 18 file. Sono **due rampe diverse**, e
il nome del grezzo Figma (`col-10 col-push-1`) non le distingue: dedurlo dal nome avrebbe messo
sm dove il kit dice md su 55 celle. E' l'errore gia' pagato su `col-md-10`.

⚠ **`col-structure` e' confermato ORTOGONALE dal kit**: compare su `12/12/12/12` (38 celle) e su
`12/12/10/10 push` (55) senza cambiarne la larghezza — quindi booleano, non valore di recipe.

Lato kit il censimento delle RIGHE c'e' dal 08/08 e va riletto prima di costruire
(`tools/gate/censimento_ricette.py`, rieseguito il 07/09 su 216 file): **95 ricette di riga
distinte, 654 righe con ≥2 colonne** — 183 stabili, 187 che chiedono una soglia di wrap (e
**cinque transizioni coprono il 92,5%**: `1/2/2/2` 98, `1/3/3/3` 45, `1/2/3/3` 19, `1/2/4/4` 11,
`1/1/2/2` 6), 284 miste che chiedono larghezze esplicite. I dodici token
`tech/grid/width/container/col-N` esistono tutti, e sette `recipe/*` piu' dieci `wrap/*` pure.

**L'INFISSO di ogni rampa, misurato il 07/09** — il passo 1 qui sotto, eseguito
(`tools/gate/infissi_colonna.py`, sulle **51 pagine ASSEMBLATE**, che e' lo stesso perimetro dei
grezzi Figma: **3299 celle, 79 rampe, dodici coprono l'89,4%**). Per ogni rampa, le classi
letterali che la producono e se il token esiste gia':

| rampa xs/sm/md/lg | celle | file | classi con l'infisso | recipe |
|---|---:|---:|---|---|
| `12/12/12/12` | 1812 | 51 | `col-sm-12` ×1157 · `col-xs-12` ×622 · `col-md-12` ×32 | **nessuna** — e' `FILL` puro |
| `12/4/4/4` | 248 | 51 | `col-sm-4` ×217 · `col-xs-12 col-sm-4` ×31 | ❌ `xs-12-sm-4` |
| `7/8/8/8` | 153 | 51 | `col-xs-7 col-sm-8` ×153 | ❌ — e' l'hero, gia' componente |
| `5/4/4/4` | 153 | 51 | `col-xs-5 col-sm-4` ×153 | ❌ — hero |
| `12/6/6/6` | 153 | 24 | `col-sm-6` ×102 · `col-xs-12 col-sm-6` ×43 | ✅ `xs-12-sm-6` |
| `12/6/4/4` | 69 | 12 | `col-xs-12 col-sm-6 col-md-4` ×50 | ✅ `xs-12-sm-6-md-4` |
| `12/7/7/7` | 65 | 36 | `col-sm-7` ×51 | ❌ `xs-12-sm-7` |
| `12/8/8/8` | 64 | 51 | `col-sm-8` ×53 | ❌ `xs-12-sm-8` |
| `12/12/10/10 push 0/0/1/1` | 57 | 34 | `col-md-10 col-md-push-1` ×53 | ❌ `xs-12-md-10-push-1` |
| `12/12/10/10` | 49 | 35 | `col-md-10` ×32 · `col-sm-12 col-md-10` ×17 | ❌ `xs-12-md-10` |
| `6/6/6/6` | 36 | 17 | `col-xs-6` ×34 | ❌ `xs-6` |
| `12/12/2/2` | 32 | 32 | `col-md-2` ×32 | ❌ `xs-12-md-2` |

**Due su dodici esistono.** E i cinque `recipe/*` che ci sono e non compaiono qui
(`xs-12-md-4`, `xs-12-md-6`, `xs-12-md-8`, `xs-12-sm-6-md-3`, `xs-12-sm-6-md-4-lg-3`) servono
la coda, non la testa: la famiglia e' stata costruita per i casi incontrati, non per i piu'
frequenti.

> **Il numero che decide non e' 79: e' che la rampa piu' frequente non chiede nessun token.**
> `12/12/12/12` e' il **55% delle celle** ed e' la colonna piena — `FILL` senza `maxWidth`, che e'
> anche il modello che questo file prescrive. Il lavoro vero sono le undici rampe sotto, di cui
> due gia' coperte e due dell'hero: **sette token da creare**, non settantanove.

> ⚠ **Le 25 rampe «prodotte da piu' di una combinazione di classi» NON sono ambigue: sono
> sinonimi.** `col-sm-12` e `col-xs-12` danno tutte e due `12/12/12/12`, perche' a xs il default
> di Bootstrap e' 12 comunque; `col-sm-6` e `col-xs-12 col-sm-6` sono la stessa cosa scritta in
> due modi. **La rampa e' invariante rispetto alla forma di scrittura**, ed e' per questo che il
> token si nomina sulla rampa e non sulla classe. Il caso in cui invece le classi discriminano
> davvero e' l'altro, ed e' la ragione del passo: `12/12/10/10` (infisso **md**, 49 celle) e
> `12/10/10/10` (infisso **sm**, 18) sono **due rampe diverse** che un nome Figma `col-10`
> confonde.

**Che cosa serve per chiuderla, nell'ordine.**

1. ✅ **Rifare le recipe di `.grid-column`** — **ESEGUITO il 09/09.** Sette varianti legacy
   rinominate sulle rampe misurate, `FILL` + `maxWidth` legato alla ricetta + `minWidth` legato
   alla soglia, padding a 0 (il gutter lo porta l'`itemSpacing` della riga). Set da 2448 a 903
   di larghezza; descrizione riscritta in forma stabile; gate delle 204 altezze **identico riga
   per riga** (impronte `1451243761 · 3716707128 · 1553767267 · 3976820568`, somma 678 931,6942).

   | recipe legacy | rampa misurata | maxWidth | minWidth (soglia) |
   |---|---|---|---|
   | `full` (gia' rinominata) | **`xs-12`** | — | — (colonna piena, `FILL` puro) |
   | `half` | **`xs-12-sm-4`** | `recipe/xs-12-sm-4` ⟵ creato | `wrap/min-width/sm-4` |
   | `third` | **`xs-12-sm-6`** | `recipe/xs-12-sm-6` | `wrap/min-width/sm-6` |
   | `quarter` | **`xs-12-sm-6-md-4`** | `recipe/xs-12-sm-6-md-4` | `wrap/min-width/sm-6-md-4` |
   | `wide` | **`xs-12-sm-7`** | `recipe/xs-12-sm-7` ⟵ creato | nessuna (7/12 non lascia spazio a una seconda cella) |
   | `narrow` | **`xs-12-sm-8`** | `content/col-sm-8` → **`recipe/xs-12-sm-8`** (rinominata il 12/09, §85) | nessuna |
   | `centered` | **`xs-12-md-10`** | `content/col-md-10` → **`recipe/xs-12-md-10`** (rinominata il 12/09, §85) | nessuna |
   | `full-desktop` | **`xs-6`** | `content/col-6` | `content/col-6` (min = max: due per linea a ogni banda) |

2. ✅ **Migrare i grezzi su istanze delle due famiglie** — **ESEGUITO il 09/09**, la classe
   sicura. **471 frame sostituiti** (282 `.grid-column` + 189 `.grid-row`), a lotti col gate
   delle 204 altezze fra un lotto e l'altro; **residui migrabili: 0**. Nessuna main toccata: si
   sostituisce contenuto **autorato di pagina**, quindi la classe di disastro di `hero-intro`
   (02/09) non si applica. Gate finale **identico riga per riga** al baseline (impronte
   `1451243761 · 3716707128 · 1553767267 · 3976820568`, somma 678 931,6942), `stantie: []`,
   `sbordi: []`, e la guardia per frame — che solleva su qualunque variazione d'altezza del
   frame di banda — non e' mai scattata in 471 migrazioni.

   ⚠ **E il «372» del titolo era un numero di una banda sola** (lg), letto il 07/09. Contando
   tutte e quattro le bande i grezzi di riga/colonna sono **2941**: 471 migrati e **2470 che
   restano**, con la ragione di esclusione misurata per ognuno.

   | perche' NON e' stato migrato | n |
   |---|---:|
   | porta un **padding** proprio | 1459 |
   | `row` con **gap ≠ 24** (208 a 0, 42 a 16, 5 a 8, 4 a 12) | 259 |
   | porta un **morsetto** (`minWidth`/`maxWidth`) | 207 |
   | `layoutSizingHorizontal` **FIXED** (201) o **HUG** (1) | 202 |
   | porta **legami a variabile** | 188 |
   | **allineamento** diverso da `MIN`/`MIN` | 71 |
   | `layoutSizingVertical` **FIXED** (26) o **FILL** (6) | 32 |
   | `col` con **gap ≠ 0** | 26 |
   | porta un **counterAxisSpacing** | 15 |
   | ha un **figlio `FILL` in verticale** | 4 |
   | ⚠ **ciclo di parentela** (limite del motore, qui sotto) | 4 |
   | `col` non **verticale** | 3 |

   I 2470 **non sono un difetto**: sono grezzi che portano un valore che la recipe non ha, e
   migrarli chiede un **override per istanza** — cioe' un giro con la misura kit-side davanti,
   famiglia per famiglia, non una passata. Il grosso e' il padding: nel kit lo porta la `.col`
   e in Figma la recipe lo mette a 0, perche' il gutter e' l'`itemSpacing` della riga.

   ⚠ **Il nome del frame grezzo si copia sull'istanza**, perche' in questo file il nome porta le
   classi del kit (`col-structure`, `row-space row-fix`, `col-md-10 col-md-push-1`) — cioe' e'
   l'**ancora**. Un'istanza che prende il nome del componente perde l'unico posto in cui e'
   scritto quale colonna Bootstrap sta modellando.

   ⚠ **Figma rifiuta di annidare l'istanza di un componente dentro l'istanza dello STESSO
   componente**: colonna-in-colonna e riga-in-riga sono impossibili, colonna-in-riga e
   riga-in-colonna no. Quattro casi (tutti su `ui-elements-form — xs`, tutti colonna dentro
   colonna) restano grezzi **per limite del motore**, non per una scelta. La passata li
   riconosce risalendo gli antenati e saltandoli invece di fallire.

3. ✅ **La ricetta di contenuto: `content-pills`** — **ESEGUITO il 09/09.** Diario in
   [`scratchpad/ricetta-content-pills.md`](scratchpad/ricetta-content-pills.md), sonda
   rieseguibile in `scratchpad/censimento_fasce_pill.py`.

   ⚠ **Nessuno dei tre numeri della voce si riproduce, e la meta' che descriveva l'heading era
   falsa** — ed e' quella meta' ad aver reso il componente piu' semplice invece che piu'
   complicato.

   | | la voce diceva | misurato |
   |---|---:|---:|
   | fasce con una `main-pills` | 60 | **91** |
   | pagine | 31 | **42** |
   | pill totali | — | **118** |
   | fasce a **pill sola** | — | **82** |
   | «con l'heading opzionale» | 77 | v. sotto |

   Le 82 a pill sola sono **due popolazioni**: **68 fasce `.content` semplici, con l'heading di
   fascia in ZERO casi su 68**, e **14 `.content-multiwrap`, con l'heading in 13 su 14**.
   Quindi l'heading non e' una property opzionale della ricetta: e' il **segno che sei in
   un'altra fascia**, che ha gia' il proprio componente su Layout. Il confine e' leggibile
   anche senza il kit — i wrap delle multiwrap con pill portano un fondo (8 `bg-cyan`, 6
   `bg-white`), quelli delle 68 semplici no.

   ⚠ **CORREZIONE del 09/09 — la ripartizione NON e' «33 e 33».** Quel numero (che sta anche
   nel messaggio del commit `fc80331` e nel corpo del suo PR) veniva dalla lettura della
   colonna **piu' esterna** della catena. La rampa di una pill e' il **prodotto** di tutta la
   catena di `col-*` che la contiene, e su `a01` la colonna che decide sta **in mezzo**
   (`col-sm-12 › row › col-md-10 col-md-push-1 › #main › row › col-xs-12 › pill`): registrando
   la prima si legge `12/12/12/12`, registrando l'ultima anche. Corretto `componi()` in
   `scratchpad/censimento_fasce_pill.py`, la ripartizione vera delle 68 e':

   | rampa | fasce | pagine | variante |
   |---|---:|---:|---|
   | `12/12/10/10 push 0/0/1/1` | **46** | 30 | `stretta` |
   | `12/12/12/12` | **19** | 11 | `piena` |
   | `12/12/12/10 push 0/0/0/1` | 1 | `form-02` | `piena` + override |
   | `12/10/10/10 push 0/1/1/1` | 1 | `form-esito-01` | `piena` + override |
   | `12/7/5,83/5,83 push 0/0/1/1` | 1 | `scheda-default` blocco 18 | `piena` + override |

   I **toni** non sono un asse di questa ricetta: li porta gia' `main-pills` (`base` 38 ·
   `basic` 16 · `collection-link` 4 · `clear` 3 · `showcase` 3 · `clear lead` 2 · `xs-basic` 2).

   **Costruito**: `content-pills` **21834:5589**, sezione `Ricette content`, asse
   **`colonna = piena | stretta`**, struttura identica al fratello `content-cards`. Reso a lg
   **1164 / 1140 / 1140** e **97 + 946**, cioe' le fasce vere di `a01` e `approfondimento`.
   Cancello delle 204 altezze **identico riga per riga** (impronte `1451243761 · 3716707128 ·
   1553767267 · 3976820568`, somma 678 931,6942) — e non poteva muoversi, perche' il
   componente ha **zero istanze**.

   ⚠ **Debito**: due property SLOT invece di una (`pills piena`, `pills stretta`), il debito
   noto di `createSlot()`. Mitigato col nome-per-ruolo, come su `main-pills`,
   `banner-campaign`, `.button-group`, `hero-homepage` e `pill-showcase`.

4. ✅ **Migrare le 68 fasce su `content-pills`** — **ESEGUITO il 09/09** (direttiva
   dell'utente: *«migriamo le 68 fasce su content-pills»*). **229 blocchi**, tre cancelli
   verdi, riconciliazione per slug e classificazione delle 51 catene residue: v. il primo
   punto di «Che cosa resta aperto» qui sotto.

#### Cinque findings del passo 1, che correggono o restringono la voce

1. **`full` era gia' `xs-12` e gia' rifatta**: il passo 1 era in parte fatto, e la voce lo dava
   per intero da fare. *Ri-censire prima di eseguire vale anche sulle proprie liste.*
2. ⚠ **Le istanze non erano zero: erano 18** — 6 di `.grid-row recipe=base` e 12 di
   `.grid-column recipe=xs-12`, tutte dentro la vetrina di verifica «Griglia: colonna piena»
   su Layout. Nessuna sulle Pagine di esempio, quindi il rischio del passo resta zero, ma
   *«zero istanze» era un numero sbagliato*, e su un numero cosi' si decide se una scrittura
   sia sicura.
3. ⚠ **Due nomenclature per le soglie di wrap, con DUE duplicati esatti**:
   `wrap/xs-1-sm-2-md-3` ≡ `wrap/min-width/sm-6-md-4`, e `wrap/xs-1-sm-2-md-4` ≡
   `wrap/min-width/sm-6-md-3`. Una nomina la **transizione** (quante celle per linea a ogni
   banda), l'altra la **colonna**. Da consolidare, non da ampliare: qui si e' usata quella che
   esisteva, qualunque nome portasse.
4. ⚠ **Cinque token di griglia portavano `ALL_SCOPES`**, che `PIANO.md` vieta
   (*«scope stretti, mai ALL_SCOPES»*): `recipe/xs-12-md-4`, `recipe/xs-12-md-8`,
   `wrap/min-width/md-8`, `wrap/min-width/md-4`, `wrap/min-width/sm-4`. Uno scope aperto li
   offre in ogni campo del pannello, compresi quelli in cui una larghezza di colonna non
   significa niente. **Chiusa il 09/09**: portati a `WIDTH_HEIGHT`, che e' cio' che hanno gia'
   i loro quattordici fratelli diretti — famiglia `recipe/*` + `wrap/*` a **19 su 19**,
   residuo `ALL_SCOPES` **zero**. Uno scope non rende, quindi non muove un pixel.
5. ⚠ **`content/col-«infisso»-N` e `recipe/xs-12-…` sono la STESSA famiglia con due nomi**, e
   il conto della voce ne risente: le rampe a un solo scatto (`col-sm-8`, `col-md-10`,
   `col-sm-10`, `col-lg-10`) hanno gia' un token sotto `content/`, quindi i token davvero da
   creare erano **due** (`recipe/xs-12-sm-4`, `recipe/xs-12-sm-7`) e non i sette che la voce
   dichiarava.

#### ⚠ La soglia di wrap a xs e' un intervallo VUOTO — limite misurato, dichiarato

La vetrina nuova **«Griglia: ricetta responsiva verificata»** (`21771:66`, page Layout, frame
`Composizione`) prova `xs-12-sm-4` a sei larghezze di contenuto: **4 OK e 2 DIVERGE**.

| contenuto | reso | atteso | |
|---:|---|---|---|
| 336 | celle **360** ×3, una per linea | 336 | ✗ sborda |
| 351 | celle **360** ×3, una per linea | 351 | ✗ sborda |
| 390 | 390, una per linea | 390 | ✓ |
| 720 / 940 / 1140 | 224 / 297 / 364 ×3, una linea | idem | ✓ |

Non e' un valore sbagliato: **e' un intervallo vuoto**. A xs la riga e' fluida fra **336 e
743**, mentre la soglia di wrap e' una **costante**. Per impilare al tetto della banda serve
`minWidth > 371,5` (meta' di 743, gutter compreso); per non sbordare al pavimento serve
`minWidth ≤ 336`. Nessuna costante soddisfa tutte e due, e censite tutte e dieci le soglie del
file **risolvono a 360 a xs** (`content/col-6`), cioe' sono calibrate sul tetto — che e'
esattamente cio' che la regola scritta in `CLAUDE.md` dice («il valore xs di ogni variabile di
wrap e' `content/col-6`, sempre»).

> **In produzione e' LATENTE, e va detto insieme al limite.** Le bande xs del ciclo hanno
> viewport 414, cioe' **390 di contenuto**, e 360 < 390: la soglia morde solo **sotto 384 di
> contenuto**, che nessuna schermata rende. La vetrina espone il caso perche' misura anche 336
> e 351 apposta.

**Non corretto di proposito**: `wrap/min-width/sm-4` ha consumatori vivi, e cambiare la
convenzione delle soglie e' una decisione di sistema, non un numero. Il limite e' scritto nella
didascalia della vetrina e nella descrizione del set `.grid-column`, che sono i due posti in cui
chi la usa lo legge prima di sbatterci.

⚠ **Una correzione a una mia risposta precedente**, che sta nel thread 1915870265: avevo
contato le firme di CONTENUTO (69, di cui 58 uniche) e concluso che 58 non meritassero un
componente. Il predicato era sbagliato — raggruppavo per **nome di nodo**, e i nomi portano le
utility, quindi due gusci identici risultavano diversi perche' uno ha scritto `mt-4` nel nome e
l'altro no. La domanda non era quali contenuti si ripetono: era che **il guscio non e'
componentizzato**.

#### Che cosa resta aperto dopo i quattro passi

- ✅ **Le 68 fasce migrate su `content-pills`** — **ESEGUITO il 09/09**, passo 4. Rapporto e
  artefatti in [`scratchpad/migra-pills/RAPPORTO.md`](scratchpad/migra-pills/RAPPORTO.md);
  metodo e trappole in `CLAUDE.md`, sezione «Le 68 fasce migrate su `content-pills`».
  **229 blocchi** — 57 per banda a xs · md · lg e **58 a sm**, su **30 slug** — con tre
  cancelli: le 204 altezze **identiche riga per riga** al baseline (impronte
  `1451243761 · 3716707128 · 1553767267 · 3976820568`, somma 678 931,6942); le **229 pose
  identiche** prima/dopo; e le **229 pose conformi all'aritmetica Bootstrap del kit** entro
  0,5px. ⚠ Su una migrazione strutturale il cancello delle altezze e' necessario e **non
  sufficiente** — sostituire un guscio conserva il totale della pagina per costruzione — quindi
  la verifica che conta sono le pose.

  **Riconciliazione col kit, per slug**: `68 − 12 esclusi + 1 Figma-only = 57`.

  | slug | kit | Figma | perche' |
  |---|---:|---:|---|
  | `banner` | 1 | 0 | **non ha un frame Figma**: schermata ritirata dal ciclo |
  | `menu-detail` | 0 | **1** | schermata **Figma-only**, specchio di `menu` |
  | `scheda-default` | 13 | 10 | 3 esclusi, fra cui il singoletto `12/7/5,83/5,83` |
  | `brand` | 4 | 3 | 1 escluso |
  | `cerca` | 2 | 1 | 1 escluso: il `container` porta un `padX` proprio |
  | `cerca-risultati` | 1 | 0 | migrata **solo a sm** — incoerenza fra bande, da chiudere |
  | `cerca-risultati-luoghi` | 1 | 0 | catena senza `row` |
  | `form-02` · `form-esito-01` | 1+1 | 0 | i due singoletti di rampa |
  | `myposte-index` · `profilo` | 1+1 | 0 | la pill sta direttamente nello slot del blocco |

  **Le 51 catene residue per banda, classificate** (censimento in sola lettura,
  `scratchpad/migra-pills/residui-xs.tsv` — 108 catene a xs, 57 migrate e 51 no):

  | n | catena | slug | ragione |
  |---:|---|---|---|
  | 15 | `content-wrap[I] > container[S] > row > col > pill` | a01 a03–a06 b01–b05 landing premium menu menu-detail form-02 | **`.content-multiwrap`** (13 delle 14) + specchio `menu-detail` + singoletto `form-02` |
  | 10 | `content[I] > wrap[S] > container > row > col > #main > pill` | ui-elements-form | fasce **multi-pill** |
  | 5 | `content[S] > col > pill` | cerca-spedizioni | multi-pill |
  | 4 | `content-wrap[I] > container[S] > row > col-structure > pill` | form-01 ×2 · form-privacy ×2 | multi-pill |
  | 3 | `… > row > col > col > pill` | cerca-spedizioni | multi-pill, colonna annidata |
  | 3 | `… > row > pill.main-pills-collection-link` | cerca-spedizioni | multi-pill, pill figlia della riga |
  | 3 | `content-wrap[I] > container[S] > col > pill` | cerca · cerca-risultati · cerca-risultati-luoghi | catena **senza `row`** |
  | 2 | `content-wrap[I] > container[S] > col-structure > row > pill` | login | multi-pill |
  | 2 | `content-wrap[I] > container[S] > pill` | bacheca-messaggio · profilo | **nessun `row` ne' `col`** |
  | 2 | `content[S] > pill` | myposte-index · scheda-default | pill nello slot del blocco |
  | 1 | `… > col > row-cards > row-cards > pill` | home | righe annidate |
  | 1 | `content[S] > panel-group > accordion > … > pill` | documentale | pill **dentro un accordion** |

  Le prime sedici **non sono un difetto**: le multiwrap hanno gia' il proprio componente su
  Layout, e le multi-pill sono fuori dalle 68 per definizione (il kit conta 118 pill su 91
  fasce, e a pill sola sono 82, di cui **13** multiwrap — ri-misurato il 10/09, il 14 era vecchio). Le altre nove chiedono un giro con la
  misura kit-side davanti — non una passata.

  ⚠ **`cerca-risultati` e' migrata a sm e non alle altre tre bande**: e' un'incoerenza fra
  bande della stessa pagina, cioe' il rilevatore di questo progetto applicato a se' stesso. A
  xs, md e lg la catena e' `content-wrap[I] > container[S] > col > pill` — senza `row` — quindi
  il classificatore la scarta correttamente; a sm ha la forma canonica. Da uniformare nel giro
  che chiude le catene «senza `row`».
- ✅ **65-b, le catene non standard: chiusa il 28/09** (ri-censita via REST sulle 196 bande: catena di ogni `panel`
  che non sta in un `content-panel`, e nel kit la catena DOM a 414 · 768 · 1440).
  - **Migrate su `content-panel column=narrow`** le tre pagine che nel kit sono esattamente quella ricetta (pannello
    solo, `row` presente, stretto da md): `cerca` (seconda fascia), `cerca-risultati` e `index`, 12 bande. Su
    `cerca-risultati` sparisce anche l'incoerenza fra bande (a sm era già `content-panel`, ma `full`). Pose dei pannelli
    al kit (12/390 · 24/720 · 122/779 · 247/946), testi intatti, cancello identico. `index` perde la `.grid-column`
    composta a mano.
  - **Restano fuori, con la ragione misurata**: `form-02` (nel kit piena a md e stretta solo a lg: una rampa che la
    ricetta non ha); `cerca-risultati-luoghi` (la fascia porta anche un `p.fs-large`) e `profilo` (card e tag accanto
    al pannello): non sono fasce a pannello solo. `bacheca-messaggio` sta in una `content-multiwrap`, che ha la sua
    ricetta. Le catene multi-pannello (`ui-elements-form`, `form-01`, `form-privacy`, `login`, `vol-01`) e le multiwrap
    (`a01`–`b05`, `landing`, `premium`, `menu-detail`) erano già fuori per definizione.
- **I 2470 grezzi di riga/colonna del passo 2**, classificati per ragione di esclusione: il
  grosso e' il padding, e chiedono un override per istanza, cioe' un giro per famiglia.
- ✅ **ESEGUITO il 09/09 — le quattro voci a pill del catalogo `Fasce pronte` sono ripuntate
  su `content-pills`**: `02-pill-lead` → `colonna=piena`, `03-pill-dettagli` · `04-pill-link` ·
  `09-vetrina` → `colonna=stretta`. La variante e' stata scelta **dal kit** (`kit-68-fasce.tsv`,
  incrociando la didascalia di ogni scheda: `landing` blocco 1 rampa `12/12/12/12`;
  `scheda-default` blocchi `base` e `main-pills-collection-link` e `brand` blocco
  `main-pills-showcase`, rampa `12/12/10/10 push 0/0/1/1`), non dalla geometria Figma — che
  pero' la conferma: a 1024 (md, box 964) le quattro schede rendevano gia' `w 940 @ dx 42` e
  `w 779 @ dx 122`, cioe' l'aritmetica Bootstrap del passo 3 al pixel.

  **Posa identica riga per riga prima e dopo** su tutte e 12 le misure
  (`scratchpad/migra-pills/catalogo-pose-{prima,dopo}.tsv`), **card invariate**
  (1064×510 · 1064×1002 · 1064×506 · 1064×754), cancello delle 204 altezze **identico riga per
  riga** al baseline (impronte `1451243761 · 3716707128 · 1553767267 · 3976820568`, somma
  678 931,6942) — previsto prima di misurare, perche' il catalogo non sta su «Pagine di
  esempio» e nessuna main e' stata toccata. Igiene della page: **zero sbordi**.

  ⚠ Cio' che il componente **non** porta resta come override d'istanza, e su `02-pill-lead`
  erano due: `paddingTop` legato a `component/main/row-space/margin-top` sulla radice e
  `paddingBottom` legato a `component/main-pills/margin-bottom` sul `container`. E il pin
  `Typography Variant = pop` si copia dalla vecchia istanza: `content-pills` non lo porta di
  proposito (il pop e' una classe del blocco di pagina), quindi e' del consumatore.

  ⚠ **`09-vetrina` non contiene una `main-pills` ma una `pill-showcase`**, e lo slot la accetta:
  la ricetta modella la **fascia**, non che cosa ci sta dentro.

  ⚠ Il catalogo **e' il giunto che misura la migrazione**: 12 voci, di cui **9 su una ricetta
  dedicata** (`content-pills` ×4, `content-cards` ×3, `content-outcome`, `content-search`) e
  **3 ancora composizioni di `.content`** — `01-libera` (che e' la composizione libera per
  definizione), `08-campagna` e `12-avanzamento`. Quindi «componente dedicato» e «composizione
  documentata» non sono due convenzioni in concorrenza ma **il prima e il dopo dello stesso
  lavoro**. ⚠ Il node-id che `CLAUDE.md` cita il 07/09 per `content_campaign` non risolve
  perche' la page e' stata **rifatta**: il baseline committato di `copertura-cc.json` (07/09)
  elenca la page `Fasce Content` con `content_outcome` 21426:130895, `content_showcase`
  21426:131414 e `content_campaign` 21369:3885; oggi la page e' `Fasce content (WIP)` e al
  loro posto ci sono i quattro `content-*` col trattino. La campagna e' **tornata una
  composizione** (`08-campagna` porta un nodo `content-campaign-alfa`, istanza di `.content`).
- ⚠ **Nessuna delle quattro ricette ha un template Code Connect**: `copertura_cc.mjs` (09/09,
  col token — 19 pagine, 267 componenti vivi, 259 citati) elenca `content-outcome`,
  `content-search`, `content-cards` e `content-pills` fra i **14 scoperti produttivi**.
  Condizione **di pagina**, non regressione del passo 3, e con la stessa causa: una ricetta che
  documenta una composizione non ha un markup proprio da emettere. Da decidere per la pagina.
  ⚠ Nello stesso baseline sono comparsi fra gli scoperti `.carousel-b` e
  `progress-profile-level`, che **non sono di questo giro**.
- ⚠ **`Typography Variant`, incoerenza fra fratelli**: `content-search` pinna `pop`,
  `content-cards` e `content-pills` no. La misura sta dalla parte di chi non pinna — 52 delle
  68 fasce sono `display-pop` e 16 no, e in questo file il pop e' una classe del **blocco di
  pagina** — quindi la correzione probabile e' togliere il pin a `content-search`, ma il suo
  perimetro va misurato.
- ⚠ **`content-cards`, due carrier per lo stesso ruolo dentro lo stesso set**: la variante
  `title-layout=inline` lega il `fills` del titolo a `color/text/default`, `title-layout=separate`
  a `text` (collection `Theme`) — e la seconda pinna per giunta `Theme = dark`.

### 66-c · ~~Una sezione del diario vive in `scratchpad/CLAUDE.md`~~ — **CHIUSA il 09/09**

⚠ **Il numero porta una lettera perche' `66` e' occupato TRE volte**, su tre rami paralleli e
con tre contenuti diversi: `focused-rubin` lo da' a `content-cards title-layout=separate`,
`cosa-chiudere` al criterio del tier, `compassionate-meitner` a questa. Non e' un difetto di
forma — e' che tre sessioni hanno preso lo stesso numero libero lo stesso giorno, e al merge
nessuno le puo' appaiare. La `-c` dice **quale** delle tre e' questa; le altre due sono
state rinumerate **`66-a`** (`content-cards`) e **`66-b`** (il criterio del tier) al merge
del 09/09, con la nota di dove stavano — e' la ricetta gia' usata per i duplicati `6`,
`56` e `57`.

**Il difetto.** `scratchpad/CLAUDE.md` conteneva una **sezione intera del diario di progetto**
— «La sagoma `content-pattern` ai padri (13/08)», 42 righe — che nel `CLAUDE.md` di radice non
c'era. E' il costo, mai pagato, della trappola che il diario stesso registra: *la working
directory di Bash persiste fra una chiamata e l'altra, quindi un `cat >> CLAUDE.md` scritto
dopo un `cd` dimenticato finisce in `scratchpad/CLAUDE.md`*. La nota della trappola c'e' dal
04/09; la sezione non era mai stata rimessa a posto (commit `6022ee6`, 13/08 — **ventisette
giorni**).

**Trovata da `compassionate-meitner-11h5v0`, che l'ha documentata e lasciata aperta** (il file
e' ancora li' su quel ramo). Chiusa qui dopo aver verificato che nessuno la stesse gia'
riparando — che e' il controllo che questo stesso giro aveva appena imparato a fare **prima**
del lavoro invece che al merge.

**Fatto**: la sezione rimessa in `CLAUDE.md` **al suo posto cronologico** — in coda alla fila
del 13/08, prima di «Concept B … (14/08)», non appesa in fondo dove sarebbe finita fuori
sequenza di un mese; `scratchpad/CLAUDE.md` cancellato; giunzioni verificate a una riga vuota
per lato, e il diario di giro che la sezione cita
(`scratchpad/content-pattern-ai-padri.md`) c'e'.

> **Il capitolo mancava, non la conoscenza — e per questo nessuno lo cercava.** Il pattern e'
> citato **cinque volte** nel diario di radice come forma stabilita (*main per il meccanismo,
> istanza per la scelta*): il file rimandava a un precedente il cui verbale non esisteva, e
> ogni citazione lo faceva sembrare presente. E' la firma delle voci che sopravvivono piu' a
> lungo — *un riferimento a una prova assente si legge come la prova*.

> **Un `CLAUDE.md` dentro una sottocartella non e' un file di appunti: e' una MEMORIA scopata
> a quella directory**, che Claude Code carica lavorando li' dentro. Quindi il difetto non era
> solo che il capitolo mancasse dal diario: era che un pezzo di diario si applicasse a
> `scratchpad/` e a nient'altro. Corollario per chi cerca la classe: si censisce con
> `find . -name 'CLAUDE.md' -not -path './.git/*'` — la risposta giusta e' **uno**.

> **Il perimetro di una sezione spostata e' il suo contenuto, non la sua posizione**: dentro
> c'erano quattro lezioni (`>`), **due fatti API** (`constraints` non e' sovrascrivibile su
> un'istanza; `componentPropertyDefinitions` e' chiavato col suffisso `#id`, quindi una guardia
> `'nome' in def` e' sempre falsa) e un residuo dichiarato di 0,1875px. Un file di appunti non
> ha bisogno di essere letto prima di cancellarlo; questo si'.

### 66-a · `content-cards title-layout=separate` modella il caso multiwrap che `content-pills` dichiara di NON modellare — 🟡 misurata il 09/09 — ✅ chiusa (triage 25/09), residuo `#EEDC00` chiuso il 25/09

> **Il residuo `#EEDC00` (25/09, giro 422) non è un difetto.** Censite le fasce larghe quanto la banda con un fondo `#EEDC00` pieno, slot compresi: sono due, `content-outcome` su `form-esito-01` e `hero-content-double` su `hub-scheda`. Il kit a 414 dipinge **tutte e due** `rgb(238, 220, 0)`: `.content` su `form-esito-01` e `.item.active` su `hub-scheda`. Il giallo è del kit, e la fascia non è «fra le semplici»: è l'esito.

> ✅ **Triage del 25/09 (giro 422)**: eseguita (§71): la fascia è identica al kit.

> 🔄 **AVANZATA il 10/09 — e la misura ha cambiato due volte il contenuto della decisione.**
> Cancello a quattro impronte identiche riga per riga (1451243761 · 3716707128 · 1553767267 ·
> 3976820568), 204 frame, zero stantie, zero sbordi.
>
> **1. Le fasce a pillola dentro un multiwrap sono 13, non 14.** Ri-misurato sul kit assemblato
> (50 pagine di produzione): **81 fasce con UNA sola `main-pills`, 68 semplici, 13 multiwrap**.
> ⚠ Il predicato va scritto sul **token esatto** `main-pills`: con un confine di parola prende
> anche `main-pills-wrap`, che e' il wrapper, e ogni pillola risulta doppia — 102 fasce invece di
> 81, e **nessuna** con una sola. Un predicato che risponde «zero» senza fallire, per la terza
> volta in due giorni.
>
> **2. L'asse `title-layout` non fa quello che il nome dice**, e per questo su `content-pills` era
> inutilizzabile: quel set non ha nessun titolo. Confrontate le due varianti di `content-cards`,
> il titolo c'e' in tutt'e due; a cambiare sono il **fondo** (`separate` dipinge, `inline` no) e
> il **ritmo** (radice `paddingBottom` 32 → 8, heading `paddingTop` 24 → 32). Rinominato su
> decisione dell'utente: **`wrap: standalone | multiwrap`** — il nome del kit, in inglese, uguale
> sulle due sorelle.
>
> **3. E le due famiglie non duplicano `.content-multiwrap`: ci si compongono dentro.** Quello e'
> il CONTENITORE (slot `wraps`); `content-cards wrap=multiwrap` e' **uno dei wrap che ci vivono
> dentro**. La premessa della voce — «due famiglie prendono una decisione opposta sullo stesso
> fatto» — era quindi giusta a meta': la decisione opposta c'era, ma non era una duplicazione.
>
> **Fatto anche**: `content-pills` e' passato all'inglese (direttiva 03/09) — `colonna: piena |
> stretta` → **`column: full | narrow`**, slot `Pills Full` / `Pills Narrow`; gli id delle
> property non cambiano, quindi le istanze hanno tenuto il contenuto. E i due **letterali** di
> `wrap=multiwrap` (heading `paddingTop` 32, `paddingBottom` 8) sono stati **dichiarati** invece
> che legati: un valore con un consumatore solo, costante e fuori da ogni scala sta sul nodo
> (regola del 06/09), e un token creato per simmetria sarebbe una variabile senza consumatori.
>
> ✅ **MISURA RESA FATTA il 10/09, e la variante porta UN NUMERO SOLO.**
> `tools/gate/multiwrap_pill.mjs` — 50 pagine di produzione assemblate, quattro larghezze
> (414 · 768 · 1024 · 1334), **324 misure**: 272 su fasce semplici e 52 sulle tredici multiwrap.
>
> | | fascia semplice (68 × 4) | dentro un multiwrap (13 × 4) |
> |---|---|---|
> | `.content-wrap` per fascia | 1 | **2** |
> | chi dipinge | nessuno | **il wrap** — il `.content` mai, 52 su 52 |
> | padding del wrap | `[0, 0]` · 272 su 272 | **`[0, 32]` · 52 su 52, costante alle quattro bande** |
> | colore del fondo | — | 28 cyan `#F2F8FF`, 24 **trasparente** |
> | margini del `.content` | per banda (32 · 16 · 24) | **gli stessi**, stessa famiglia |
>
> **Quindi l'asse deve portare una cosa sola: il `paddingBottom` del `content-wrap`, 0 → 32.**
> Tutto il resto non e' del componente — il fondo lo decide il consumatore (il kit stesso si
> divide 7 contro 6), i due wrap sono il mestiere di `.content-multiwrap`, e i margini della
> radice non cambiano fra i due casi.
>
> ⚠ **`bg-white` non dipinge.** Rende `rgba(0,0,0,0)`: la classe c'e' e non mette nessun colore.
> Chi modellasse «bianco» ci metterebbe un bianco che il kit non ha — e su un fondo pagina
> `#FDFDFD` la differenza si vede.
>
> ⚠ **Il carrier esiste gia', con zero consumatori e il nome sbagliato.**
> `component/main/content-bg/padding-y` vale **32 costante** alle quattro bande e non e' legato a
> niente su `Content sections` ne' su `Layout`. Ma nel kit `.content-bg` e' `padding-bottom: 32px`
> **e basta** (`core.css:8014-8018`): il nome promette due lati dove ce n'e' uno. Va rinominato
> `component/main/content-bg/padding-bottom` nel giro che lo lega — *il nome e' il selettore, e
> qui il selettore ha un lato solo*.
>
> ⚠ **Un fuori-scala fra le semplici, non di questa voce**: una fascia dipinge `#EEDC00` (giallo)
> mentre le altre 271 non dipingono niente.
>
> ✅ **CHIUSA il 10/09 PER `content-pills`, e nel verso opposto: non deve modellare il caso.**
> Il booleano era gia' costruito a meta' quando una domanda dell'utente — *«non potrebbe essere
> uno slot?»* — ha mandato a misurare il livello, e il livello era sbagliato. Disfatto: property
> cancellata, nodo rimosso, cancello a **quattro impronte identiche** (1451243761 · 3716707128 ·
> 1553767267 · 3976820568), 204 frame, zero stantie.
>
> **1. Il `.content` col wrap a slot esiste gia', e si chiama `.content`.** Il set 12580:43 e' un
> COMPONENT con **un solo figlio: lo SLOT `wrap`**. Esporre il `content-wrap` di `content-pills`
> come slot la renderebbe un doppione di quello — e le toglierebbe la ragione di esistere, perche'
> tutto cio' che ne fa una ricetta (il `container` coi token di griglia, la `row` col push che
> porta l'asse `column`, lo slot della pillola dentro la riga) vive **dentro** il wrap.
>
> **2. Sul file vivo il caso multiwrap e' gia' composto come il kit.** Verificato su `landing` e
> `a01`, quattro bande ciascuna: `INSTANCE .content-multiwrap` › SLOT `wraps` › **due
> `INSTANCE content-wrap`**, ognuna col proprio SLOT `container` (piu' le due istanze
> `::before`/`::after` del pattern dove il kit lo rende).
>
> **3. Quindi il pezzo riusabile di quel caso e' il WRAP, non il `.content`** — e un'istanza di
> `content-pills`, la cui radice **e'** un `.content`, in quello slot non ci puo' stare: darebbe
> `.content-multiwrap › .content › .content-wrap`, un livello che il kit non ha. Il booleano
> avrebbe messo il `padding-bottom` giusto sul nodo sbagliato.
>
> ✅ **MISURATA anche la sorella, il 10/09. Non e' «al livello sbagliato»: e' APPIATTITA**, il che
> e' un difetto diverso e piu' preciso.
>
> **Lato kit** (50 pagine di produzione assemblate, predicato sulle classi `panel-cards`):
> **59 fasce `.content` contengono card, 48 semplici e 11 multiwrap** — e ognuna delle 11 e' un
> `.content.content-multiwrap` con **2 `.content-wrap` dentro** (3 su `home`). Identico al caso
> pillola. ⚠ Perimetro dichiarato: il piano contava 12 con un predicato sugli include
> `cards-*`, questo ne conta 11 sulle classi rese; la differenza e' il predicato, non il file.
>
> **Lato Figma** (le 10 schermate che nel kit hanno quelle fasce, 40 bande):
>
> | | |
> |---|---:|
> | istanze di `content-cards` | **24** |
> | di cui `wrap=standalone` | 16 |
> | di cui `wrap=multiwrap` | **8** |
> | dentro un `.content-multiwrap` | **0** |
> | schermate che usano la ricetta | **2 su 10** — solo `landing` e `premium` |
>
> **Tutte e 24 sono figlie dirette dello SLOT `main`.** Nessuna sta dentro un `.content-multiwrap`
> — mentre i `.content-multiwrap` vivi di quelle stesse schermate contengono, come devono, **due
> `INSTANCE content-wrap`**.
>
> Quindi `wrap=multiwrap` non modella *un wrap dentro un multiwrap*: modella **un `.content`
> piatto che fa le veci dell'intera fascia**, e nel farlo perde i due wrap e il `mode-dark` che il
> kit dichiara su `landing` e `premium` (`.content.content-multiwrap.mode-dark`, 2 wrap, 9 card).
>
> ⚠ **Il fatto che chiude la voce: la stessa struttura del kit e' modellata in DUE modi dentro lo
> stesso file.** Lato pillola, correttamente — `.content-multiwrap` › SLOT `wraps` › due
> `content-wrap`. Lato card, appiattita in un `.content` solo. Non e' una divergenza fra Figma e
> kit: e' una divergenza **interna**, ed e' esattamente il rilevatore che questo progetto tiene
> per il migliore (l'incoerenza fra fratelli), applicato a due famiglie sorelle.
>
> ⚠ E **9 delle 11 fasce card multiwrap del kit non passano da `content-cards`**: la ricetta e'
> usata su due schermate sole. Chiudere questa voce non copre le altre otto.
>
> 🔄 **DECISO il 10/09 (utente): «le porto alla composizione».** Le 8 istanze diventano
> `.content-multiwrap` › SLOT `wraps` › due `content-wrap`, come gia' fa il lato pillola, e
> l'asse `wrap` perde il valore `multiwrap`. **Preparazione fatta, esecuzione da fare.**
>
> **La ricetta bersaglio, letta dal file vivo:**
> `.content-multiwrap` set **18027:63** (`pattern=01|02|none`, SLOT `wraps#18027:2`) ·
> `.content-wrap` main **12580:40** (COMPONENT, VERTICAL, padding 0, nessun fill, SLOT
> `container#12580:0`). Esempio vivo su `landing — lg`: `pattern=none` con due `content-wrap`
> alti 82 e 421.
>
> **La forma del kit da riprodurre** (`landing.shtml`, `premium.shtml`):
> `.content.content-multiwrap.mode-dark` › wrap 1 `content-bg` col **titolo** «Domande frequenti»
> › wrap 2 `content-bg` con le **9 card**.
>
> **La posa di partenza, da conservare alla cifra** (`landing`, le quattro bande):
> xs `414 × 2108` · sm `768 × 1332` · md `1024 × 882` · lg `1334 × 858`; l'istanza sta in
> `SLOT main` **all'indice 6**, con `title="Domande frequenti"`, `has-title=true`.
> Oggi rende `heading` 1334×82 + SLOT `cards` 1164×768 = 850, piu' **8** di `paddingBottom`
> (`component/main/multiwrap/padding-bottom-prima-di-multiwrap`) = 858.
>
> **Le tre incognite che il PRIMO lotto deve chiudere, prima di toccare gli altri sette:**
> 1. **chi dipinge**: oggi la radice piatta porta un `GRADIENT_LINEAR` (e' il `mode-dark`); nel
>    kit il fondo sta sui **wrap** (`content-bg`) e il `mode-dark` sul `.content`. Va deciso su
>    quale nodo della composizione finisce, e verificato che renda identico;
> 2. **chi porta gli 8**: nella forma piatta e' il `paddingBottom` della radice; nella
>    composizione o e' `.content-multiwrap` o e' il consumatore;
> 3. **come entra il contenuto**: le card stanno in uno SLOT `cards` e vanno nel SLOT `container`
>    del secondo wrap — e dopo un `appendChild` dentro uno slot i figli letti da
>    `parent.children` sono **proxy stantii**, quindi il sizing si scrive in una chiamata a parte
>    (ricetta gia' provata sulla migrazione `pill-showcase` del 07/09, tre chiamate per lotto).
>
> ⚠ E gli id di queste istanze hanno la forma `I…;…;…` perche' vivono nello SLOT `main` di
> un'istanza di guscio: il contenuto autorato di uno slot **si indirizza con l'id NUDO**.
>
> ⚠⚠ **E la misura resa della fascia, fatta prima di scrivere, ha cambiato il criterio di
> accettazione: la migrazione non e' geometry-preserving, perche' la forma piatta e' GIA'
> SBAGLIATA su due bande.** Misurato il kit su `landing` e `premium`, quattro larghezze:
>
> | banda | kit | Figma | Δ |
> |---|---:|---:|---:|
> | xs | 2124 | 2108 | **−16** |
> | sm | 1340 | 1332 | **−8** |
> | md | 882 | 882 | 0 |
> | lg | 858 | 858 | 0 |
>
> E dove il totale torna, la **distribuzione** no: a lg il kit fa `wrap1 82 + wrap2 776` con il
> `.content` a `padding-bottom: 0`, mentre Figma fa `82 + 768` piu' **8** di `paddingBottom` sulla
> radice. Stesso numero, otto pixel spostati di nodo — la firma «due errori che si annullano», e
> qui il compenso e' proprio il token `padding-bottom-prima-di-multiwrap` che la forma piatta usa
> per pareggiare il conto.
>
> **Quindi il bersaglio della migrazione sono i numeri del KIT**, non la posa attuale: due
> `content-wrap` con `padding-top: 32` il primo e `padding-bottom: 32` il secondo (e' il
> `.content-bg`, `core.css:8014`), e il `.content` senza padding. Le quattro impronte del cancello
> **si muoveranno** — su due schermate dichiarate chiuse — e per la regola dell'utente del 05/09 e'
> il verso giusto: *quando la correzione di un modello fa emergere un difetto su una schermata a
> Σ 0, le altezze si muovono finche' non tornano al valore del kit.* Il baseline va rigenerato
> nello stesso giro, con il delta atteso dichiarato prima di misurarlo: **+16 a xs e +8 a sm su
> `landing` e su `premium`**, zero sulle altre due bande.
>
> ✅ **Superata (verificato il 24/09, giro 418)**: la variabile non esiste più col nome vecchio — oggi sono
> `component/main/content-bg/default/padding-bottom` e `.../grid/padding-bottom`. Resta da identificare la fascia che
> dipinge `#EEDC00` (nel kit i `bg-color-custom-*` sono gradienti, non un giallo pieno); il censimento sui primi livelli
> delle 204 bande va in timeout in una chiamata sola e va spezzato.
>
> ~~✅ **Resta buono, ed e' indipendente**: `component/main/content-bg/padding-y` → **`padding-bottom`**~~
> (zero consumatori, e nel kit `.content-bg` ha un lato solo, `core.css:8014-8018`).
>
> **La prova in sandbox, che resta valida per chiunque riprovi la strada delle varianti:**
> `clone()` su una variante di `content-pills` **perde uno SLOT su due** (`Pills Full` sparisce,
> `Content` resta) **e tutte le property**; appendere invece un COMPONENT nuovo al set lo rende
> una variante e `createSlot()` gli da' il suo slot, ma ogni variante si porta **una property
> slot propria**; e un set con nomi non `chiave=valore` fa **sollevare**
> `componentPropertyDefinitions` («Component set has existing errors»), quindi i nomi vanno
> scritti per primi o ogni censimento che passa di li' muore.
>
> ⚠ **E `remove()` su un COMPONENT non cancella: lo rende un ghost.** I due nodi di prova sono
> spariti dalla page (0 figli, zero residui) ma restano risolvibili per id con `removed: false`.
> E' la forma precisa del «no-op silenzioso» annotato su `pill-showcase/xs/right` — non e' che la
> chiamata non faccia niente: stacca il nodo dalla pagina e lo lascia vivere senza genitore.

**39 istanze.** Due famiglie sorelle prendono una decisione di modello opposta sullo stesso
fatto del kit, e nessuna delle due lo sa.

**La misura kit-side** (`.content` che contengono un `includes-da/object/cards-*`, tutte le
pagine di **produzione** — lo showcase `ui-elements-cards.shtml` escluso, vale 30 fasce da
solo): **44 fasce**, **23 con titolo in linea**, **12 con titolo separato**, 9 senza titolo. E
la partizione contro `content-multiwrap` è **perfetta nei due versi**: **12 su 12** dei
`separate` lo portano, **0 su 23** degli `inline`.

Cioè `title-layout=separate` **è** il caso `.content-multiwrap` — che è esattamente ciò che
`content-pills` dichiara in descrizione di **non** modellare, lasciandolo al consumatore.

**Che cosa decidere** (è una decisione di modello, non una misura):
- o `content-cards` smette di modellarlo e i 12 casi tornano composizione di pagina, come su
  `content-pills` — e allora le 39 istanze vanno migrate;
- o `content-pills` lo modella anche lui, e allora la sua descrizione va riscritta;
- o si dichiara che le due famiglie divergono di proposito, con la ragione in **entrambe** le
  descrizioni — che è l'unica uscita a costo zero, e va scritta perché altrimenti il prossimo
  censimento la riapre.

⚠ **E dentro `content-cards` l'asse porta due spaziature con carrier diversi fra i suoi due
valori**: heading container `paddingTop` **24** (`inline`) contro **32** (`separate`), radice
`paddingBottom` **32** contro **8** — su `inline` sono **legate a variabili**, su `separate`
**letterali**. L'incoerenza fra i due valori dello stesso asse non chiede il kit per essere
aperta; il valore giusto sì.

**Dove sta la prova**: `PIANO-FASCE-CONTENT.md` §12, e la descrizione di `content-cards`
(`21657:13590`), che porta l'ancora e i numeri.

---

## Giro del 09/09 — gli otto commenti aperti, chiusi

Passo 0 di un giro nuovo: **54 radici aperte, nove dal 01/09, otto senza risposta**. Tutti e
otto lavorati e con la risposta pubblicata nel thread (⚠ la REST **sa rispondere ma non
risolvere**: la spunta la mette una persona nell'interfaccia, quindi *la risposta è il
verbale*). Cancello: **204 frame, quattro impronte identiche riga per riga al baseline**
(`1451243761 · 3716707128 · 1553767267 · 3976820568`), zero stantie e zero sbordi, misurato
dopo ognuno dei sei interventi.

| thread | esito |
|---|---|
| «per i fieldset c'è un componente di layout apposta» + «hai reso con un component questo fieldset ma non il successivo» | **100 FRAME grezzi migrati** a istanze di `form-fieldset`: xs 24 · sm 25 · md 25 · lg 25, e dopo **26 istanze e zero grezzi su ognuna delle quattro bande** |
| «perché qui c'è questo bordo viola?» | `list-file` (`11867:10704`) portava lo stroke `#9747ff` dell'**arredo di Figma** su un COMPONENT che set non è. Tolto; 770×157,6 prima e dopo |
| «forse solo example va bene» | `EXAMPLE / DOC` → **`EXAMPLE`** su sette blocchi (14 nodi: nome del blocco + testo della pill), residuo **zero** |
| «dovrebbe essere un atom» ×3 | `.carousel-dot`, `.progress-bar-item`, `.progress-bar-circle` retierati ad ATOM (punto, pill, colori del tier). **Costo scritto nella voce 66** |
| «fix posizione» | quattro `slick-dots` larghi **743** (il valore di xs) in righe da 940 e 1140 → i puntini ~198px a sinistra del centro. Corretti; dodici contenitori su dodici al kit |
| «togliamo variante sr-only» | **non eseguito**: misurato e riportato, v. voce 67 |

> **La migrazione dei fieldset è geometry-preserving perché i due modelli portano il separatore
> con la stessa aritmetica, non perché il numero torna.** Il grezzo lo scrive come
> `paddingBottom 8 + strokeBottomWeight 8` (con `strokesIncludedInLayout`), la variante come
> figlio `separator` alto 16 = padTop 8 + stroke 8: migrando si mette `separator=true` e
> `paddingBottom=0`. Delta **0 su tutti e cento**, letto per nodo *dentro* la passata che
> scrive — e il cancello a fine giro è la conferma indipendente, non la prova.

> ⚠ **Due nodi non migrati, di proposito, e il predicato è la lezione.** Si chiamano
> `fieldset › .form-group · …`: non sono fieldset, sono la `.form-group` **dentro** il
> fieldset, e il nome comincia per «fieldset». Un predicato `/^fieldset/` li prende;
> `^fieldset(\.separator)?( ·|$)` no — perché descrive **l'elemento**, non chi lo nomina.

> **La passata si scrive raggruppando per GENITORE, non per bersaglio.** `insertChild`
> rigenera gli id dei fratelli, quindi una lista di target raccolta prima si invalida a metà;
> risolvendo invece il **genitore** per id a ogni giro e cercando il primo grezzo fra i suoi
> figli, ogni iterazione parte da uno stato fresco. Nel giro precedente due nodi erano falliti
> con «genitore non risolve» proprio per questo.

### ~~71~~ · CHIUSA il 18/09 (giro 381): la fascia è identica al kit e la pagina è a Σ 0 — a essere stale era la BASE

Ri-misurata prima di eseguire, come vuole la regola, e il difetto non c'era più:

| | kit (DOM, 18/09) | Figma | |
|---|---:|---:|---|
| fascia scura, xs | 2124 = 76 + 2048 | **2124 = 76 + 2048** | il −8 di §71 è sparito |
| `main` di `landing`, xs | 11211,94 | **11211,98** | +0,04 |
| `main` di `landing`, sm | 7279 | **7279** | 0 |

⚠⚠ **E il +8 che il join accusava veniva dalla BASE FIGMA, che era stale su due parti su quattro.** Il lato kit è stato ri-misurato per intero (`scatta_pagine.mjs --solo-misure --fermo`, 204 misure): **zero righe mosse**, quindi `kit-altezze.tsv` era giusto. A divergere era `grezzo/parti/p*.txt`, la fotografia del lato Figma: `p0` e `p1` portavano ancora i valori di prima della correzione (`landing xs 11536,98`, `sm 7528`), mentre `p2` e `p3` combaciavano.

> ⚠⚠ **E nessun cancello poteva vederlo, perché il cancello non legge quel file.** Le impronte di `impronte.txt` si calcolano **dal vivo** a ogni corsa e si confrontano fra loro: sono rimaste identiche per giri mentre il file su disco invecchiava. La prova sta nei numeri: le impronte ricalcolate su `p0.txt` e `p1.txt` danno **859278647** e **3725103013** contro i **1451243761** e **3716707128** del vivo — due parti su quattro — e nessuno le aveva mai messe a confronto, perché il gate confronta sé con sé. *Una base derivata tracciata è l'undo di una passata che non ne ha uno* (04/09, i 29 nomi troncati): se è stale, quell'undo non c'è più, e lo si scopre il giorno in cui serve. Rigenerate p0 e p1 dal vivo, con la guardia che l'impronta ricalcolata combaci e che le chiavi siano identiche riga per riga; `unisci_altezze.py` accetta (204 righe, 51 schermate, checksum 678931,6942).

⚠⚠ **E la sovrapposizione negativa in Figma C'È**: le due fasce stanno in un FRAME loro (`content-multiwrap + content-multiwrap`) con `itemSpacing: -32`, misurato su **otto nodi su otto** (`landing` e `premium` × 4 bande). Il «limite dichiarato» del 10/09 — «Figma non sa fare un gap negativo fra fratelli», e quindi «+16 a xs e +8 a sm» — era falso, ed è corretto in `CLAUDE.md`: il gap negativo è del **contenitore**, quindi non si nega *uno* stacco fra molti figli, ma due fasce si avvolgono in un frame e il gap lo si scrive.

Testo originale della voce:

### 71 · La migrazione delle 8 card multiwrap ha scoperto una compensazione — aperta il 10/09 — ✅ chiusa (triage 25/09)

> ✅ **Triage del 25/09 (giro 422)**: ~~71~~: chiusa il 18/09, fascia 2124 = kit, `landing` a Σ 0.

**Eseguita** (§66-a): le 8 istanze `content-cards wrap=multiwrap` di `landing` e `premium` sono
diventate `.content-multiwrap` › SLOT `wraps` › due `content-wrap`, come il lato pillola. La
struttura interna e' ora **quella del kit alla cifra**:

| banda | kit (fascia) | Figma dopo | prima |
|---|---|---|---|
| xs | 2124 = 76 + 2048 | **2116** = 76 + 2040 | 2108 |
| sm | 1340 = 76 + 1264 | **1340** ✅ | 1332 |
| md | 882 = 76 + 806 | **882** ✅ | 882 |
| lg | 858 = 82 + 776 | **858** ✅ | 858 |

⚠ **Ma il totale di pagina, che prima combaciava, ora non combacia piu' — e il verso lo spiega
tutto.** `landing` a xs: kit **11528,94**, Figma prima **11528,98** (Σ 0), Figma ora
**11536,98** (**+8**). Cioe': la pagina era a Σ 0 **per compensazione**, con la fascia corta di 16
e un **+16 da qualche altra parte**. Correggendo la fascia di +8 il conto si e' sbilanciato di
altrettanto. Lo stesso su `premium`, identico alla cifra.

**Restano due difetti distinti, e prima erano un numero solo. ✅ IDENTIFICATI TUTT'E DUE il
10/09**, e il conto torna alla cifra su tutte e quattro le bande:

1. **−8 dentro le righe di card a xs** — 🔴 **aperto e correggibile**. Il kit da' `wrap2 = 2048`
   (contenuto 2016 + 32 di `.content-bg`, con la riga che sborda 24 per il `margin-bottom: -24`
   del `row-group`), Figma ne rende 2040. Le righe sono 8 corte, e non e' un difetto di questa
   migrazione.
2. **Il «+16 non identificato» NON era altrove: era lo STACCO fra due fasce** — ⚪ **chiuso come
   limite dichiarato**. La fascia card e' seguita da una `.content-multiwrap`, che nel kit porta
   `margin-top: -32` **sempre**; sommato al `margin-bottom` di chi precede, lo stacco reso e'
   **negativo**:

   | banda | `mB` fascia card | `mT` multiwrap | stacco kit | Figma | Δ |
   |---|---:|---:|---:|---:|---:|
   | xs | 16 | −32 | **−16** | 0 | **+16** |
   | sm | 24 | −32 | **−8** | 0 | **+8** |
   | md | 32 | −32 | 0 | 0 | 0 |
   | lg | 32 | −32 | 0 | 0 | 0 |

   Misurato su `landing` **e** `premium`, identico alla cifra. Sommato al punto 1:

   | banda | stacco | fascia | totale | delta di pagina misurato |
   |---|---:|---:|---:|---:|
   | xs | +16 | −8 | **+8** | +8 ✅ |
   | sm | +8 | 0 | **+8** | +8 ✅ |
   | md · lg | 0 | 0 | 0 | 0 ✅ |

> **E la compensazione era proprio questa: la fascia card era costruita 16 CORTA a xs — 2108
> invece di 2124 — cioe' esattamente quanto serviva ad assorbire la sovrapposizione.** Non era
> un errore casuale: era il margine negativo del kit modellato **accorciando il vicino**. Il
> valore era plausibile, il totale tornava, e nessun cancello poteva vederlo.

**Decisione dell'utente (10/09): si dichiara il limite.** Figma non sa fare un gap negativo fra
fratelli di un auto-layout; ogni fascia resta alta quanto il kit e le due pagine restano a **+8**
su xs e sm. Le tre uscite erano: dichiarare (scelta), rimettere la compensazione con la ragione
scritta, o avvolgere le due fasce in un contenitore con `itemSpacing` negativo per banda — che
sarebbe fedele ma aggiunge un nodo che il kit non ha, e riaprirebbe la stessa domanda per **ogni**
`.content-multiwrap` del file. Il fatto e' salito in `CLAUDE.md` accanto alla regola dei margini
di segno opposto, perche' non riguarda queste due pagine: riguarda la classe.

> **Una schermata a Σ 0 non e' una schermata giusta: e' una schermata il cui errore fa somma
> zero.** Questa e' la prima volta in questo progetto che la compensazione viene **rotta di
> proposito**, e il costo e' che due schermate dichiarate chiuse ora sono a +8. Il verso e'
> quello giusto per la direttiva del 05/09 — *le altezze si muovono finche' non tornano al valore
> del kit* — ma il giro non e' finito finche' i due difetti sopra non sono chiusi tutt'e due.

📄 Cancello dopo la migrazione: impronte **859278647 · 3725103013 · 1553767267 · 3976820568**,
somma **678 963,6942** (era 678 931,6942), 204 frame, zero stantie, zero sbordi. Le due parti
ferme (md, lg) hanno l'impronta **identica** al baseline precedente, il che isola il cambiamento
esattamente dove doveva stare. Base rigenerata con `unisci_altezze.py` + `monta_altezze.py`, e le
impronte **ricalcolate dallo strumento python concordano alla cifra con quelle di Figma** — due
implementazioni indipendenti della stessa FNV.

### 66-b · Il criterio del tier: i tre retier del 09/09 lo contraddicono in due casi su tre — 🟡 aperta il 09/09 — ✅ chiusa (triage 25/09)

> ✅ **Triage del 25/09 (giro 422)**: il corpo dice «✅ CHIUSA il 10/09».

> ✅ **CHIUSA il 10/09 — eseguita, e il cancello non si e' mosso di un pixel.** `.carousel-dot`
> → **`carousel-dot`** e `.progress-bar-item` → **`progress-bar-item`**: nome senza punto (quindi
> pubblicati), blocco rinominato `block — BUILDING BLOCK · …`, pill portata a `BUILDING BLOCK`
> **legandola alla variabile del tier** invece di battere il colore, e descrizione riscritta.
> `.progress-bar-circle` resta atom, come il criterio dice (0 istanze autorate).
>
> **La revoca e' nominata, non sovrascritta.** Su `carousel-dot` il tier cambia per la **terza**
> volta (28/08 «pubblico», 02/09 «building block», 09/09 «atom», 10/09 di nuovo building block):
> le tre precedenti stanno scritte nella descrizione, perche' *una decisione che cambia senza che
> le altre siano nominate e' indistinguibile da una svista*.
>
> ⚠ **E la descrizione di `progress-bar-item` portava 108 dove la ri-misura dice 88**: corretto
> nello stesso giro. Un numero in una descrizione e' la fotografia del giorno in cui e' stato
> scritto, esattamente come in un backlog.
>
> ⚠ **Trovato eseguendo: `CLAUDE.md` dichiarava un prefisso che non esiste.** La tabella dei tier
> diceva building block = «`building-block-` in testa»; misurato il 10/09, **zero set su 254** lo
> portano, e la sezione del 04/09 dello stesso file lo dichiarava gia' abolito. Ne discende che
> **fra componente e building block il nome non discrimina**: a distinguerli sono la pill del
> cartiglio e la descrizione. La tavola **Tassonomia** su Foundations, che questo file tratta
> come una cache destinata a marcire, era invece **corretta** — a essere stale era la memoria.

I tre set sono ATOM come chiesto. **Ma il criterio scritto in `CLAUDE.md` direbbe building
block per due di loro**, e il costo non è teorico: il punto come primo carattere **esclude
dalla libreria pubblicata**, quindi quei componenti non si inseriscono più dal pannello.

Il predicato del progetto è: *«è figlio diretto di uno SLOT, oppure è composto direttamente in
pagina? Se sì, l'utente lo usa»* ⇒ building block. Censito sulle 204 bande, entrando in
un'INSTANCE **solo attraverso uno SLOT**:

| set | istanze autorate | dove | il criterio direbbe |
|---|---:|---|---|
| `.carousel-dot` | **140** | tutte figlie dirette dello SLOT `Dots` | building block |
| `.progress-bar-item` | **88** | tutte figlie dirette dello SLOT `Segments` | building block |
| `.progress-bar-circle` | **0** | — | atom ✅ |

⚠ **E su `.carousel-dot` il retier revoca DUE decisioni precedenti, tutte e due misurate**, che
la sua stessa descrizione portava scritte: il 28/08 «PUBBLICO, il punto è stato tolto» e il
02/09 «riclassificato da atom a BUILDING BLOCK». Sono state revocate **esplicitamente** nella
descrizione nuova invece che sovrascritte in silenzio — *una decisione che cambia per la terza
volta senza che le prime due siano nominate è indistinguibile da una svista.*

⚠ E il numero che avevo in appunto per `.progress-bar-item` era **108**; ri-misurato prima di
pubblicarlo è **88**. *Un numero in un backlog è la fotografia del giorno in cui è stato
scritto* — settima volta.

**Che cosa serve per chiuderla**: una regola, non tre decisioni. O il criterio resta quello
scritto (e allora questi due tornano building block), oppure se ne aggiunge uno che li copra —
per esempio *«un pezzo che vive solo dentro il proprio contenitore e non ha senso da solo è
atom anche se sta in uno slot»* — e allora va applicato a **tutta** la popolazione con quella
firma, non ai tre che sono stati notati.

### 67 · `form-fieldset`: togliere `sr-only` cancellerebbe la variante che porta tutti i consumatori — 🟡 aperta il 09/09 — ✅ chiusa (triage 25/09)

> ✅ **Triage del 25/09 (giro 422)**: variante rinominata `legend=hidden` + BOOLEAN `sr-only`; il difetto del kit è in CENSIMENTO §29.

> ✅ **CHIUSA il 10/09 — eseguita, cancello identico riga per riga.** In Figma la variante
> `legend=sr-only` e' stata **rinominata** `legend=hidden` (una rinomina non cambia l'id, quindi
> le 128 istanze vive hanno seguito senza perdere niente) e accanto e' nata
> **`sr-only#22075:0`**, BOOLEAN con default **true** — il caso accessibile e' quello normale,
> spegnerlo e' una scelta esplicita. Il template emette la legenda in tre modi: `label-like`
> visibile, `hidden` + `sr-only` ON → `«legend class=sr-only»`, `hidden` + OFF → **niente**.
>
> La ragione, che sta anche nella descrizione del set: `.sr-only` e' `position:absolute;
> width:1px; clip:rect(0,0,0,0)` (`bootstrap.css:1153`), quindi sul canvas «legenda sr-only» e
> «nessuna legenda» sono **indistinguibili**, e due varianti che rendono identiche non sono due
> varianti. Il difetto del kit che ne e' uscito — **23 fieldset su 59 senza un caption valido** —
> e' archiviato in `CENSIMENTO.md` §29, che e' il suo posto: non una terza variante Figma.

Il commento dice «togliamo variante sr-only». Non eseguito, e i numeri dicono perché.

⚠ **Il pin cade su `main-pills`** (`tone=default, breakpoint=sm`, page Layout), che varianti
`sr-only` non ne ha: il bersaglio è quasi certamente `form-fieldset`, e va confermato.

| | `sr-only` | `label-like` | senza legend |
|---|---:|---:|---:|
| **Figma** (istanze vive sulle 204 bande) | **128** | **0** | non modellata |
| **kit** (sorgente, `__*` esclusi) | **42** | **7** | **10** |

Il kit ha **59 fieldset e 49 legend**, quindi dieci fieldset senza nessuna legend — una terza
forma che il set non rappresenta. E la property `Legend` porta il **default** su tutte e 128 le
istanze, perché con `sr-only` la legend non si vede.

**Tre modelli possibili**, e la scelta è di design system:
1. **togliere `label-like`** (7 casi nel kit, 0 in Figma) e tenere `sr-only`: il set resta
   senza assi e i sette casi diventano un override;
2. **tenere l'asse com'è**: modella una differenza che il kit ha davvero, al costo di una
   variante inutilizzata;
3. **rifarlo a tre valori** — `sr-only | label-like | nessuna` — l'unico in cui il modello e il
   kit hanno lo stesso numero di forme.

Il 3 è quello che chiuderebbe anche i dieci fieldset senza legend, che oggi nessuna variante
rappresenta.


---

### 68 · Otto disaccordi Code Connect che il merge del 09/09 ha reso VISIBILI — 🔴 aperta il 09/09 — ✅ chiusa (triage 25/09)

> ✅ **Triage del 25/09 (giro 422)**: i due gate sono verdi (corpo); `component-props.json` rigenerato il 12/09 e il 24/09.

> ✅ **CHIUSA il 10/09 — e la decisione è cambiata mentre la si eseguiva.** I due gate sono
> verdi: `check_template_variants` **PROBLEMI: 0** (6 nodi assenti dichiarati) e
> `check_template_enums` «nessun drift», con `tsc` pulito.
>
> **Il push non è una seconda rampa: è una BOOLEAN.** La decisione presa era «due rampe
> distinte», e la lettura del set live l'ha smentita nello stesso giro: `.grid-column
> recipe=xs-12-md-10` porta il solo `maxWidth` legato e uno SLOT, **nessun padding** — il push
> in Figma sta nel `paddingLeft` della RIGA (`container/col-md-push-1`, convenzione del 03/09,
> perché il `maxWidth` di Figma comprende il padding e il `left` del CSS no). Le due rampe
> avrebbero reso **identiche** sul canvas. È il caso `sr-only` una seconda volta, a poche ore
> di distanza: creata `push-1#22070:0`, BOOLEAN non visiva letta solo da Code Connect.
>
> Gli altri cinque, e **due non erano «un valore non mappato» ma markup sbagliato su ogni
> istanza**:
>
> | template | che cosa emetteva | ora |
> |---|---|---|
> | `layout-grid-column` | `class="undefined"` su OGNI colonna (8 chiavi morte) | le 8 rampe vive, lette `col-<segmento>` |
> | `layout-grid-row` | `class="undefined"` su OGNI riga (`default` → `base`) | `base: 'row'` |
> | `table-row` | **sei celle sempre**: l'asse `columns` non esiste più, `getEnum` tornava `undefined` e `.slice(0, undefined)` non taglia niente | i tre BOOLEAN `show-cell-4/5/6`, uno per uno |
> | `layout-content-multiwrap` | `content-multiwrap-pattern` su **tutte** le fasce, dove il kit la scrive 12 volte su 68 | le due classi dentro il valore d'asse, più `none` |
> | `accordion_posteid-credentials` | quattro bande | `xs-sm` / `md-lg` |
>
> **I due «senza assi» erano due cose diverse**, e una ha cambiato l'azione:
> `progress-profile-level` (3969:30230) **risolve ma è un ghost** (`parent: null`) con **una
> sola variante** — la `lg-md-sm` c'era il 07/09 e oggi non c'è: tolta la chiave morta e
> dichiarato il nodo, la famiglia la decide §55. `.carousel-b` (2885:36225) **non risolve**, e
> ripuntarlo a `.carousel-dots` — che era il piano — sarebbe stato **sbagliato**: a sparire è
> il solo CONTENITORE, mentre il suo item `carousel-b-item` (2885:36222) è vivo col proprio
> template, e i puntini di quella famiglia sono i **progressivi** dell'hero (assi `state`,
> `completion`), non quelli di `.carousel-dot` (`state=current|other`, `hover`). Il gate
> sarebbe tornato verde su un modello sbagliato.

⚠ **Due residui nuovi, aperti da questo giro:**
- ✅ **Chiusa il 28/09 (§68-r1)**: i controlli ci sono e rendono come il kit. `hero-homepage` porta `.carousel-b` (i
  puntini, istanza) e le due frecce `ABSOLUTE`; il confronto a scala 1 di `landing` a 414 e 1440 li dà nella stessa
  posizione (frecce, pausa, puntini). Il contenitore del kit `hero-h-scroll-controls` non dipinge: è struttura, e un set
  suo sarebbe un annidamento senza resa. Le frecce del kit sono uno sprite PNG (`ico-campaign-arrow.png`), in Figma
  vettori: resa uguale, e l'asset va chiesto in `SEGNALAZIONE-LIBRARY.md` se si vuole l'istanza remota.
- ~~**la barra di controlli dell'hero non ha più un componente Figma.**~~ L'ancora nel kit è viva
  (`hero-h-scroll-controls`, `content-hero-00.html`), l'item pure: manca il contenitore. Era
  già il punto 5 delle DIVERGENZE di quel template, ora senza contenitore.
- **`scratchpad/component-props.json` è vecchio.** Il gate delle property porta **11 findings
  preesistenti** (nomi con la maiuscola diversa: `Office`, `Services`, `Slides`…) e quello
  delle property mai lette ne conta **106 su 61 template**. Il dump si rigenera solo con
  `FIGMA_TOKEN`; qui è stata aggiornata **la sola riga** di `.grid-column`, letta dall'API
  nello stesso giro. La rigenerazione intera è un lavoro suo.

> ⚠ **E un gate interrogato male risponde «0 su 0» invece di fallire.**
> `check_template_props_unread.mjs` con il dump sbagliato (quello «magro» invece del «ricco»)
> dà *«property dichiarate e mai lette: 0, su 0 template»* — che si legge come un'assoluzione.
> Col dump giusto sono 106. *Un gate che accetta l'argomento sbagliato senza sollevare è la
> stessa classe del tetto di profondità: risponde niente, e niente somiglia a tutto a posto.*

Non sono una regressione del merge: sono drift fra i template e il file vivo, che
`origin/main` **non poteva vedere** perché il suo `scratchpad/cc/varianti-vive.txt` era la
fotografia vecchia (173 righe, generata con nomi di page che non esistono più). Riunendo i
rami, lo snapshot fresco di #73 (166 righe) si è trovato accanto ai template di #69/#70, e il
gate ha smesso di tacere.

| | conteggio |
|---|---:|
| `origin/main`, snapshot vecchio | 7 |
| `#73` da solo, snapshot fresco | 17 |
| **dopo il merge** | **8 + 2 «senza assi»** |

> **La voce 19 dice «un gate che legge un dump stale non è silenzioso: è verde». Questo è lo
> stesso fatto visto dal lato del merge: due rami possono essere ognuno verde sul PROPRIO
> perimetro e rossi appena si guardano insieme, perché uno porta la misura e l'altro la
> fotografia con cui la si confronta.** Il conto che decide non è il numero di problemi ma
> **quale snapshot** lo produce: 7 su una fotografia cieca vale meno di 8 su una fresca.

**I due grossi, e perché NON si correggono a mano.** `#69`/`#70` hanno rifatto le recipe di
`.grid-column` e `.grid-row` in Figma e non hanno aggiornato i template: `getEnum` su un
valore che il set non ha restituisce `undefined`, quindi oggi **ogni colonna e ogni riga
emettono `class="undefined"`** — la firma già pagata tre volte (`Full Width At Xs`, `Is Link`,
`Icon Position`), col markup che resta valido e nessun gate di tipo che se ne accorga.

⚠ **E il rename non è una tabella di traduzione**: i nomi vecchi del template **non
corrispondono alle classi che emette** — `half` emette `col-sm-6` mentre la rampa nuova si
chiama `xs-12-sm-4`, `third` emette `col-sm-6 col-md-4` contro `xs-12-sm-6`. E `centered`
emette `col-md-10 col-md-push-1`, mentre il nome nuovo `xs-12-md-10` **il push non lo porta**:
è un secondo carrier (`container/col-md-push-1`), e decidere se il template debba emetterlo
è una domanda kit-side, non una rinomina.

**Che cosa serve per chiuderla**: misurare, per ognuna delle otto rampe vive, quali classi il
kit scrive davvero — la base c'è già (`tools/gate/infissi_colonna.py`, 51 pagine assemblate,
3299 celle, 79 rampe) — e poi riscrivere le due mappe dal nome della rampa, che *è* il
selettore. ⚠ Il nome nuovo si legge come `col-<segmento>` per segmento, e quella lettura è
corretta per sette rampe su otto: l'ottava è `centered`, ed è quella che va decisa.

**Gli altri sei**, più piccoli e ognuno con la propria causa:

| template | asse | disaccordo |
|---|---|---|
| `accordion-posteid-credentials` | `breakpoint` | il set ha `xs-sm`/`md-lg`, il template mappa `xs`/`sm`/`md`/`lg` |
| `table-row` | `columns` | l'asse **non esiste più** nel set (`10663:13760`): vivi `type`, `state` |
| `layout-content-multiwrap` | `pattern` | il set ha anche `none`, non mappato |
| `layout-grid-row` | `recipe` | `default` → **`base`**, cioè la parola riservata all'ancora (`PIANO.md`) |

E due «senza assi nello snapshot» — `progress-profile-level` (`3969:30230`) e
`.carousel-b` (`2885:36225`) — che vanno interrogati sul file vivo prima di dire se il nodo
non risolve più o se semplicemente non è un set.

📄 gate: `node tools/check_template_variants.mjs` e `node tools/check_template_enums.mjs`;
snapshot rigenerabile con `tools/dump_varianti.js`.

### 72 · Lo stress test sul funnel «Libretto Minori»: sei cose che la library non dà a chi compone — ✅ chiusa il 28/09

> ✅ **Chiusa il 28/09, i cinque punti rimasti.** **f**: `abstract-funnel` (ex `abstract-registrazione-prelogin`) ha
> `has breadcrumb` e il breadcrumb nascosto dove il kit lo nasconde; completa. **j**: `content-outcome` oggi ha lo slot
> `wrap`, quindi l'`outcome` dentro è contenuto autorato e la sua variante `breakpoint` si cambia direttamente, senza
> entrare in un'istanza annidata. **l**: l'istanza `.breadcrumbs` è **esposta** (`isExposedInstance`) sulle quattro
> varianti di `abstract-funnel`, quindi slot e voci del breadcrumb si modificano dal pannello dell'abstract; le tre
> property di testo proposte avrebbero duplicato uno slot che c'è già. **t `xs-center`**: dichiarato (§72-t). **footer
> md a lg**: sulle bande lg il footer è largo 1440 come la board, il 1199 non c'è più.

> 🟡 **Triage del 25/09 (giro 422)**: chiuse a, a-bis, b, c, d, e, g, g-bis, h, i, m, o, p, r, t, u, v, w, x, x-bis, x-ter, y, z; dichiarate k (il kit rende un'illustrazione sola) e n (senza ancora: zero `<a>` nei `.form-check`). **Restano**: e-bis (chiusa il 25/09 con §40), f e j (da verificare: breadcrumb di `abstract-funnel`, `outcome` annidato in `content-outcome`), l (voci del breadcrumb come property), q (dichiarata il 25/09: i default restano), il residuo `xs-center` di t, e il `footer` md a 1199.

Misurate ricomponendo 8 schermate di `provamatteoVOL` con sole istanze (verbale:
`scratchpad/stress-provamatteoVOL/README.md`, page «🧪 Stress test» del file
`ACiK7RvHunsoWjugIcG0Gu`). Ognuna è una decisione di library, non un difetto di resa.

| # | voce | misura | per chiudere |
|---|---|---|---|
| a | **il guscio di pagina non è importabile** | `.body/.content/.content-wrap/.grid-row/.grid-column`: 3 `importComponentByKeyAsync` FAIL su 3 dal consumer | pubblicare una ricetta di pagina (container › row › col con `recipe`) o documentare i numeri (1164/12, push-1 = 97, col 946) nella descrizione di `main-pills` |
| b | **default dei controlli contro il caso frequente** | `text-field.has-trailing-icon` TRUE (icona my-location), `select.show-label` FALSE; 12 campi su 12 hanno chiesto di ribaltarli | invertire i default (verificare i consumatori: gli override espliciti sopravvivono, quelli impliciti cambiano) |
| c | **`outcome` senza slot** | 2 esiti su 3 delle tavole hanno contenuto extra dentro il pannello (QR, paragrafo con link) | slot `Body` sotto Description, default vuoto |
| d | **radio/checkbox in linea** | 6 coppie in 3 schermate; `toggle-group` Items VERTICALE, `toggle-single` testo FILL | asse `layout=inline` su `toggle-group`, o testo HUG su `toggle-single` |
| e | **valore di sola lettura + link** | 2 blocchi su 05.02; il kit ha `box-editable-area` | misurare l'ancora e decidere se è un componente |
| f | **`abstract-registrazione-prelogin` lg nel consumer** | breadcrumb 1×33, figli che sollevano «node does not exist»; nessuna property lo governa | property `has breadcrumb` (come `abstract-default`) e misura del perché rende 1px fuori dalla library |

Non voci di library, ma da dire ai colleghi: misuratore di sicurezza password, onda sotto la
fascia titolo, OTP a 7, «Formati supportati» nella dropzone, azioni della modale centrate —
**nessuno è nel kit**.

**Stato al 10/09 sera (secondo giro, cancello a impronte identiche):** **b CHIUSA** (default
ribaltati su `text-field` e `select`, 20 istanze rese esplicite); **c per metà** (Title/Description
property; lo slot NON si aggiunge: il kit non ha contenuto extra nell'esito); **f per metà**
(`has breadcrumb` su md/lg, colonna FILL + breadcrumb HUG; xs e sm restano nascoste per kit);
**a** resta una decisione dell'utente (contraddice il tier STRUTTURA del 03/09) — nel frattempo
il guscio senza atomi è `content-stepper` (nuovo) + `content-pills column=narrow`; **d** e **e**
chiuse per **assenza di ancora** (`.radio-inline` solo sotto `.has-error`, `.box-editable-area`
è il wrapper del titolo).

**Stato al 10/09 notte (terzo giro, direttiva «se rende come il kit ed è più facile, fallo»):**
**a CHIUSA** — il guscio è pubblicato come building block (decisione dell'utente: la resa vince sul
tier; id invariati, zero pixel); **c CHIUSA** — SLOT `Body` con `has-body` default false, dichiarato
senza ancora; **d CHIUSA con l'ancora vera** — `.form-inline .form-check` (core.css:4913), resa in
`form-privacy`; il verdetto «assenza di ancora» del secondo giro cercava la classe di Bootstrap
invece della resa; **e** resta chiusa per assenza di ancora; **f** resta per metà (xs/sm
nascoste per kit). Verbale: README «Terzo giro».

| # | voce | misura | per chiudere |
|---|---|---|---|
| g | **la guardia del tier è stale** (`tools/gate/tier.js`) | vocabolario pre-03/09: `blocco —`, `COMPONENTE`, page `Card`/`Containment`/`Section`/`Data display`; non conosce i tier CONTENT / EXAMPLE / STRUCTURE della page `Content sections`; il SLOT `header` dentro il campione di `body` lo scambia per un cartiglio. Rieseguita a mano col vocabolario di oggi: 249 cartigli, 60 voci di cui **57** sono vocabolario ignoto, 3 erano blocchi col nome pre-rinomina (riallineati) | riscrivere PAGES, il prefisso `block —`, `DA_PILL` coi tier nuovi e le loro variabili `tier/*/pill`; escludere i `header` che sono SLOT |
| h | **`paddingLeft` 6 sulle righe AUTORATE dei 24 `toggle-group` in pagina** | le righe di default del main portavano 6 sulle righe 2-3 (kit 36 = 5+18+13) e sono corrette; le righe autorate nelle istanze (2·3·4 per gruppo) non si leggono con `findOne` — lo SLOT non si attraversa | camminata esplicita sui 24 gruppi, `paddingLeft` = 5 dove è 6; 1 px in x, nessuna altezza |
| i | **le voci che contano sulle bande di Figma come ancora** | `form-privacy` rendeva già i radio in linea a mano, e il secondo giro l'ha dichiarato «senza ancora» cercando nel CSS: la ricerca dell'ancora deve passare anche dalle 204 bande. Da rivedere con questo predicato la voce **e** (valore + link: c'è una banda che lo rende a mano?) | grep dei nomi dei layer delle 204 bande prima di chiudere una voce per «assenza di ancora» |

**Stato prima della pubblicazione (10/09, notte):** **h CHIUSA** (40 gruppi, 92 righe, tutte a 5);
**g CHIUSA come guardia** — `tier.js` riscritta col vocabolario di oggi, 225 cartigli, verde salvo le
due STRUCTURE pubblicate `main-pills` e `form-fieldset`, **dichiarate** nella guardia in attesa della
tua decisione (retier a building block, come il guscio, o STRUCTURE che resta pubblicata); **i
applicata ed e RIAPERTA E CHIUSA**: l'ancora del valore+link c'era (`carte`: `a.fs-small.text-underline`
sotto il valore; `ui-elements-form`: icona «visualizza» dentro il valore) — `summary-field` ha ora
`has-link`/`link`, ed è pubblicato come building block.

| # | voce | misura | per chiudere |
|---|---|---|---|
| e-bis | **icona «visualizza» dentro il valore di sola lettura** (password mascherata) | `pills-light-genericform-summary.html:156-166`, resa in `ui-elements-form`: `<a>` con `span.icon` + svg `016b-visibility-on-m` dentro il `p.form-control-static`, dopo gli asterischi. In Figma la banda lo rende a mano | property `has-icon` su `summary-field` con l'icona remota, misurando nel DOM offset e dimensione dell'svg dentro il `<p>` |
| g-bis | **`main-pills` e `form-fieldset`: STRUCTURE pubblicate** — **CHIUSA** (decisione dell'utente, 10/09 notte: STRUCTURE può essere pubblicata; `tier.js` non verifica più il punto su STRUCTURE e le nomina fra le dichiarate) | pill STRUCTURE, nome senza punto; `main-pills` è composto in pagina (e istanziato da `content-pills`), quindi «lo usa l'utente» | decisione dell'utente: retier a BUILDING BLOCK (pill, colore, blocco) oppure dichiarare che STRUCTURE può essere pubblicata; poi togliere la riga `STRUCTURE_PUBBLICATE_DICHIARATE` da `tier.js` |

| a-bis | **`grid-column` NON è in libreria dopo la pubblicazione** — CAUSA TROVATA: «Unused properties» (`push-1` letto solo da Code Connect); Figma esclude dal publish ogni componente con una property senza nodo. Nove set nello stesso stato, sei con `Is Link` stale in libreria coi nomi pre-03/09. Rimedio: 143 marcatori «carrier per Code Connect» (0×0, ABSOLUTE, senza fill, `visible` legato). **CHIUSA**: ripubblicato, `grid-column` importa dal consumer (8 varianti, `push-1` compreso) e i nove set stanno in libreria coi nomi di oggi. Censimento da rifare prima di ogni publish: `componentPropertyDefinitions` non-VARIANT senza `componentPropertyReferences` in nessuna variante | dal consumer `importComponentSetByKeyAsync` e l'import delle 8 varianti rispondono «not found» (anche dalla library stessa); gli altri 8 pezzi pubblicati oggi importano con `remote: true`. Il set è sano (unico, visibile, 8 varianti distinte, slot vuoti, property leggibili) | guardare il dialogo di pubblicazione: Figma elenca i componenti saltati con la ragione; ripubblicare selezionando `grid-column`. Poi rifare la prova dal consumer |

**Stato all'11/09 notte (quarto giro: cinque schermate nuove — 01.02, 11.01, 13.02, 15.01,
16.03.02 — composte dalla libreria PUBBLICATA, verbale README «Quarto giro»):** il guscio si compone
intero da componenti importati (`content-pills › grid-row › grid-column › main-pills`), zero frame di
struttura a mano; i pezzi mancanti per schermata scendono da 2–5 a 0–2. Restano, e sono voci nuove:

| # | voce | misura | per chiudere |
|---|---|---|---|
| j | **`outcome` dentro `content-outcome` eredita `breakpoint=xs`** | l'asse `breakpoint` dell'outcome è una VARIANTE, non un modo: pinnare Responsive lg sul frame di pagina non lo muove; l'utente deve entrare nell'istanza annidata e cambiare la variante (fatto a mano su 16.03.02) | esporre il `breakpoint` dell'outcome come property di `content-outcome`, oppure pilotare l'outcome dal modo (come `header`), che è la forma di questo file |
| k | **l'illustrazione dell'esito è fissa** (positivo) | il KO chiede lo swap manuale dell'istanza remota (fatto: «Operazione - Annullata - richiesta negata») | property instance-swap con `preferredValues` (esito ok / ko), o asse `outcome=ok\|ko` — prima misurare quante illustrazioni di esito rende il kit (`form-esito-01` una sola) |
| l | **le voci del breadcrumb di `abstract-registrazione-prelogin` non sono property** | «Label» / «Foglia» sono istanze annidate: si cambiano camminando dentro, da UI selezionando l'item | tre property di testo sull'abstract (`Home`, `Sezione`, `Foglia`), come `Title` |
| m | **gap 0 nello slot di `content-pills`** — **CORRETTA in library, da ripubblicare** | i pannelli nello slot si toccavano; sull'istanza di 15.01 sovrascritto a 32. In library l'`itemSpacing` dei due slot (`21834:5579`, `21834:5586`) è legato a `component/main-pills/margin-bottom` (16/24/32/32, `core.css:9509`); impronte identiche perché nessuna banda ha più di un figlio nello slot | ripubblicare; poi togliere l'override 32 su 15.01 e verificare che renda 32 da solo |
| n | **link inline nel label di `toggle-single`** («Leggi tutto», «Dichiaro di aver letto…») | la label è una property di testo, un range non sopravvive; nel kit **nessun `.form-check` porta un `<a>` nel label** (grep sui markup: zero) | **senza ancora**: non si fa; da dire ai colleghi (la tavola diverge dal kit) |
| o | **bottone «Entra con SPID»** (01.02) | il kit ha solo `.panel-tile-spid` (tile di stato in `posteid.shtml:304`), nessun bottone SPID | **senza ancora**: `button-solid` + icona, equivalente dichiarato nel nome del layer |

Resta aperta anche **e-bis** (icona dentro il valore di sola lettura) e la voce del `footer` md a
lg (1199 su 1334), che è del set e non di questo stress test.

**Stato all'11/09 (quinto giro, plug&play):** **m CHIUSA** (ripubblicata); **o CHIUSA** come equivalente
dichiarato; la library ha ora `panel` (ex main-pills) con intestazione a property, `form-row`,
`button-group` pubblicato, `footer area=funnel`. Voci nuove:

| # | voce | misura | per chiudere |
|---|---|---|---|
| p | **`content` + `content-wrap` in un componente solo?** | sui 54 assemblati 184 `.content` su 186 (esclusi i 64 `content-multiwrap`) hanno UN `.content-wrap`; il `.content` dipinge solo nelle 14 intestazioni, che hanno componente proprio | decisione dell'utente: fondere (fondo come property, slot = righe; −1 livello e −1 slot per fascia) o tenere i due livelli per fedeltà al DOM |
| q | ⚪ *dichiarata il 25/09, decisione conservativa: i default restano.* Mostrano che cosa va nello slot, `displayEmptyByDefault` non toglie l'altezza di uno slot vuoto (CLAUDE.md), e il censimento del 25/09 dice che **ogni** istanza di `content-panel` sulle 204 bande ha già sostituito il pannello di default. **slot con default da cancellare** (`toggle-group` 3 radio, `content-panel` un pannello) | chi inserisce deve prima togliere i default: 3 rimozioni per ogni gruppo di radio | ridurre i default a 1 dopo il censimento dei consumatori che li tengono (le bande di `form-privacy`), o `displayEmptyByDefault` |
| r | **le ricomposizioni della page di stress vanno rifatte coi pezzi nuovi** (form-row, intestazione, button-group) | oggi 05.02-DP usa grid-row/grid-column con i morsetti sciolti a mano; le altre 12 hanno ancora righe grezze, contenitori bottoni grezzi e titoli a mano | dopo la ripubblicazione: rifare e contare i passi per schermata |
| s | **`outcome` illustrazione fissa e `breakpoint` ereditato** (= j, k) | invariati | come j/k |

**Stato all'11/09 pomeriggio (sesto giro, correzioni a cancello identico — README «Sesto giro»):**
**r CHIUSA** (le 13 schermate usano body, content-stepper/content-panel, form-row, toggle-group,
summary-field, form-fieldset, button-group, `panel` con intestazione a property, footer funnel; censimento
dei nodi grezzi: restano solo TEXT di contenuto e i default di slot della library). Voci nuove:

| # | voce | misura | per chiudere |
|---|---|---|---|
| t | **`button-group`: l'allineamento non ha un carrier** | con lo slot HUG l'allineamento sulla radice viveva ma i bottoni non andavano a capo a xs (kit `.btn-container` impila: 136 vs 68, `ui-elements-form` xs −2712); con lo slot FILL+WRAP (rimesso) la radice è inerte. Il kit lo decide con CLASSI del contenitore, censite sui 54 assemblati: `btn-container` 237 (default, flusso a sinistra) · `-left` 71 · `-center` 20 · `-xs-center` 13 · `-right` 6 · `-flow` 4 · `-xs-left` 1 (core.css:9885-9930, :12744-12770) | asse `align=default\|left\|center\| **CHIUSA** (11/09 sera): asse `align=left\|center\|right` su `button-group` (12 varianti: `responsive × layout × align`; inline sul `primaryAxisAlignItems` dello slot, stacked sul `counterAxisAlignItems`; default `left`), cancello identico; Code Connect `button-group-default.figma.ts` legge `align` → `btn-container-center`/`-right`. Il caso `xs-center` (13) resta senza carrier. **Da fare dopo la ripubblicazione**: sul consumer `align=right` sugli 8 gruppi a destra e `align=center` su 01.02 (oggi hanno l'override sullo slot, che lo swap alla variante nuova rimpiazza) |
| u | **9 + 4 `label-text` NASCOSTI senza property** in `text-field` e `text-area` | duplicati dei label visibili (w 533, nessun `componentPropertyReferences`), rimasti da una migrazione; una scrittura su un nodo invisibile non si applica e la lettura di `layoutSizingHorizontal` risponde FIXED anche se è FILL | **CHIUSA** (11/09 sera, decisione dell'utente): cancellati i 13 (nessuna istanza li accendeva), cancello identico |
| v | **sette legami del `pop` erano sulla gemella Semantic costante — CAUSA NON NOTA** | `heading/title-extralarge-h1` (fs/lh/ls), `body/large/regular\|bold`, `.component/accordion/heading-checked`, `.component/price/offer-value` (fs), `.component/card/call/phone-number-link` (lh), `.component/modal/title` (ls); alias lg di `component/abstract/subtitle/*` e `component/card/picture/*`. Rimessi sulle gemelle Responsive (`lg → typography-variant`) e sui primitivi 18/26 dichiarati: cancello identico. Nessuna scrittura di questa sessione tocca stili o variabili, e ieri notte il cancello era identico — ma le corse subito dopo una scrittura sono risultate stantie tre volte oggi | **CHIUSA** (11/09 sera): l'utente ritiene di averli toccati senza volerlo; conta che tutto torni al kit, ed è tornato (cancello identico). La guardia è `tools/gate/pop_gemelle.js` (stili su Semantic con gemella Responsive che varia + variabili di componente con «pop» in descrizione e lg = md): va lanciata prima di ogni pubblicazione |
| w | **dopo la pubblicazione, sul consumer** — **FATTA** (11/09 sera): 152 swap a chiave, `has-media` sui 6 pannelli, allineamento sullo slot dei 9 `button-group`, screenshot `rc6-*` | il pannello di sola intestazione di 15.01 (slot `Content` vuoto = 100 px) è chiuso con `has-content` su `panel` (default acceso, cancello identico), ripubblicato e spento su quel pannello: 318 → 178 | — **CHIUSA** |

**Stato all'11/09 sera (settimo giro, chiusura prima dell'handoff — cancello identico su 4/4, README «Settimo
giro»):** **t CHIUSA**, **u CHIUSA**, **v CHIUSA**, **w CHIUSA**. Voci nuove, e una decisione già presa:

| # | voce | misura | per chiudere |
|---|---|---|---|
| x | **`component/panel/lead/line-height` a sm puntava a `body/line-height/small` (20)** — **CORRETTA** | la `p` del pannello lead rendeva 20/20 a sm dove il kit dà 20/28 (`core.css:9663`, 16/24 a xs `:13459`): landing e premium −32 a sm, cioè una riga d'interlinea × 4 righe. La descrizione della variabile diceva già «28 da sm»: è un alias ri-puntato, della stessa classe di §72v (l'utente ritiene di toccare le variabili senza volerlo). Rimesso su `large`, p1 identica | **la guardia `pop_gemelle.js` non lo vede** (guarda solo lg contro md): estenderla con un terzo predicato — per ogni variabile di componente `*/font-size\|line-height\|letter-spacing` la cui descrizione dichiara un valore «da sm», sm risolto ≠ md risolto è un difetto. E chiedere all'utente di non toccare le variabili tipografiche mentre gira un cancello |
| x-bis | **la `p` di default dello slot `Content` delle 4 varianti `tone=lead` di `panel` è `body/medium/regular` (16/24)** | il kit dà 20/28 da sm; le pagine sovrascrivono (landing/premium portano `component/panel/lead/font-size\|line-height` sul testo autorato), quindi il cancello non lo vede: è il default del main a essere infedele | legare `fontSize`/`lineHeight` della `p` di default (per segmento, `setRangeBoundVariable`) a `component/panel/lead/font-size\|line-height` sulle 4 varianti; poi cancello — muove solo chi non sovrascrive |
| y | **`content` + `content-wrap` da fondere** — **DECISO SÌ dall'utente (11/09)**, non ancora eseguito | censimento §72p: 303 blocchi; 16 FRAME grezzi negli slot wrap (`cerca-mappa`, `cerca-mappa-risultati`, `ui-elements-form`); 8 altri componenti dentro (`abstract-search`, `hero-content-double`); 4 fill su `posteid` | disegnare la ricetta (fondo come property, slot = righe, −1 livello e −1 slot per fascia), piano di migrazione per frame (una chiamata per frame, idempotente, posa `(x,y,w,h)` prima/dopo), Code Connect `section/*`; cancello identico atteso |
| z | **3 TEXT «stantii» per parte restano dopo il nudge** — **NON sono stantii** | il predicato «altezza / interlinea non intera» accusa anche i TEXT con `paragraphSpacing` (il `✓ Lorem…` della card-reactive_icon: 3 righe × 24 + 2 × 8 = 88) | il predicato del nudge deve escludere i TEXT con `paragraphSpacing > 0` o con più paragrafi; nessuna correzione di resa da fare |


**Stato al 12/09 (ottavo giro — cancello identico su 4/4: 1451243761 · 3716707128 · 1553767267 ·
3976820568, 204 frame, zero sbordi, misurato PRIMA e DOPO le scritture):**

| # | voce | esito |
|---|---|---|
| x | la guardia non vedeva il caso `sm` | **CHIUSA.** `tools/gate/pop_gemelle.js` ha ora un **terzo predicato**: una variabile di componente `*/font-size\|line-height\|letter-spacing` la cui **descrizione dichiara «da sm»** e che a sm risolve diverso da md. Popolazione: 31 variabili tipografiche di componente, **5** con «da sm» in descrizione (`price/value`, `price/supvalue`, `panel/lead` font-size e line-height, `card/service/heading`), tutte e cinque verdi oggi. La guardia intera risponde `{stili: [], variabili: [], daSm: [], ok: true}` |
| x-bis | la `p` del pannello lead è 16/24 dove il kit dà 20/28 da sm | **CHIUSA — e la voce nominava il nodo sbagliato.** Non è «la `p` di default dello slot `Content`»: lo slot `Content` delle quattro varianti `tone=lead` è **vuoto**. Il nodo è la **`p` dell'intestazione**, cioè il TEXT legato alla property `Description` (`has-description`), che nel kit è la `<p>` dentro `.box-editable-area` — e `.main-pills.main-pills-lead p` (core.css:9663) la prende comunque. Non serviva legare per segmento: **lo stile esisteva già**, `.component/panel/lead/paragraph`, con `fontSize`/`lineHeight` su `component/panel/lead/*` e tutto il resto identico a `body/medium/regular`. Applicato alle 4 varianti: xs resta 16/24, sm·md·lg passano a **20/28**. Cancello identico, perché i consumatori che la accendono sovrascrivono già |
| x-ter | lo stile si chiamava `.component/main/lead/paragraph` | **CHIUSA** (coerenza, zero pixel): `main` era la metà stale di `main-pills`, e conviveva con le variabili `component/panel/lead/*` — due nomi per la stessa famiglia, che §6 vieta. Rinominato **`.component/panel/lead/paragraph`**; rigenerata l'etichetta del campione su Foundations (`15789:291`), che è una cache del nome |
| z | i «3 TEXT stantii per parte» | **CHIUSA, e la causa vera era un'altra.** Versionato come `tools/gate/nudge_text.js`. Il predicato ingenuo accusa 38 (p0) e 100 (p2); sottraendo i paragrafi restano **97 per parte**; il termine che li spiega è **`textAutoResize !== 'HEIGHT'`** — 35 `NONE` + 62 `WIDTH_AND_HEIGHT`, identici a xs e a md perché sono componenti che rendono a ogni banda. Col predicato a tre termini i sospetti sono **zero** su p0 e p2, cioè predicato e cancello concordano. Nessuna correzione di resa |

**Prima della prossima pubblicazione — fatto oggi, da rifare quando la library cambia:** il censimento
delle **property senza nodo** (§72a-bis, la causa dell'esclusione silenziosa di `grid-column`) è verde su
**269 owner** — Action 13 · Display 96 · Input 21 · Navigation 39 · Layout 19 · Content sections 16 ·
Overlay 4 · Feedback 15 · Extra 2 · Image assets 44 · Foundations 0 · Pages 0. *Il perimetro è stampato
accanto al risultato apposta: uno zero su metà delle page si legge identico a uno zero su tutte.*

### 72y-bis · La fusione `content` + `content-wrap`: lo SCHELETRO c'è, la migrazione è una decisione — 🟡 misurata il 12/09 — ✅ chiusa (triage 25/09)

> ✅ **Triage del 25/09 (giro 422)**: l'utente ha scelto la migrazione completa; eseguita e chiusa in 72y-quinquies.

La voce §72y era decisa («Sì, fondi», 11/09) e non eseguita. Ri-censita prima di eseguirla, come vuole la
regola, **due numeri cambiano il quadro** — e vanno letti prima di dire sì una seconda volta.

**1. `content-wrap` non sparisce.** Il censimento degli OSPITI sulle 204 bande (parte 1, 51 frame) dà 124
istanze di `content-wrap` così distribuite: **71 dentro `content`**, **52 dentro `content-multiwrap`** (slot
`wraps`), **1 dentro `content-outcome`**. Nel kit è corretto così — una `.content-multiwrap` contiene più
`.content-wrap` — quindi la fusione **toglie un livello alle fasce 1:1, non un componente alla libreria**. Il
censimento del §72p diceva «184 su 186 hanno UN content-wrap» *escludendo i 64 multiwrap*, ed è quella
esclusione che la decisione non aveva sotto gli occhi.

**2. Il costo è ~300 blocchi, e si paga a chiamate.** `content` in pagina: **76 · 75 · ~76 · ~76** per parte,
cioè **≈303 blocchi**. La forma dello slot non è uniforme: su 76, **70** hanno esattamente un'istanza di
`content-wrap`, e **6 no** — `abstract-search`, `hero-content-double`, due `FRAME:row | content-wrap`, un
`FRAME:content-wrap` e un `FRAME:container` (sono i grezzi già noti di §65). Il pilota misurato oggi costa
**4 chiamate a blocco** (sposta le righe · togli il wrap svuotato · `has-wrap=false` · `has-container=true`),
comprimibili forse a 2: **600–1200 chiamate `use_figma`**, per **zero pixel di differenza**.

**Che cosa c'è già nel file (cancello identico su 4/4 — 1451243761 · 3716707128 · 1553767267 · 3976820568):**

| | |
|---|---|
| `content` ha lo slot **`container`** | la ricetta del contenitore copiata da `content-wrap`: `paddingLeft/Right` → `tech/grid/margin`, `minWidth` → `tech/container/min-width`, `maxWidth` → `tech/container/max-width`, `layoutGrids` coi tre legami; radice a `counterAxisAlignItems: CENTER` |
| property **`has-container`** (default **false**) | accende quello slot |
| property **`has-wrap`** (default **true**) | spegne il vecchio slot su un blocco migrato |
| **1 blocco migrato** | `assistenza-recupero-credenziali — xs`: 1441 prima, **1441** dopo, con un livello e uno slot in meno |
| lo stato è **dichiarato nella descrizione del set**, non solo qui | |

⚠ **E la trappola che è costata il giro: uno SLOT VUOTO rende 100 su OGNI istanza, e
`slotSettings.displayEmptyByDefault = false` non lo impedisce.** Il solo aggiungere lo slot è costato **+7400
su una parte** (74 blocchi × 100). Peggio: **il cancello ha assolto due volte di fila** — prima «identico»,
poi «+100», mentre il vero effetto era 74 volte tanto. A far emergere il numero vero è stata una scrittura su
**un'istanza**, che ha forzato il ricalcolo delle altre. *Dopo una scrittura strutturale su una main, una
corsa del cancello non è una prova: la prova è una corsa dopo aver toccato un consumatore.*

**Le tre uscite, e sono dell'utente:**

| | cosa vuol dire | costo | cosa si guadagna |
|---|---|---|---|
| **A — si migra** | ~303 blocchi, 600–1200 chiamate, più sessioni; poi si cancellano `wrap`, `has-wrap`, `has-container` | alto | chi compone inserisce **un** componente invece di due; −1 livello e −1 slot per fascia su tutto il file |
| **B — si tiene lo scheletro** | le fasce nuove si compongono nella forma corta, le 302 vecchie restano come sono; stato misto **dichiarato** | zero | il guadagno c'è da subito sul lavoro nuovo, senza toccare niente di esistente |
| **C — si torna indietro** | si tolgono slot e property, e si dà invece allo slot `wrap` un **contenuto di default** `content-wrap` | quasi zero | chi compone fa comunque un inserimento solo, ma i due livelli restano |

Finché non decidi, il file sta in **B**, che è l'unico stato sicuro da lasciare: cancello identico, nessun
pixel mosso, e ogni pezzo dichiarato dove il prossimo censimento va a leggere.

### 72y-ter · La parte 0 è migrata, e la migrazione ingenua PERDE gli override dei due livelli — 🔴 misurata e riparata il 12/09 — ✅ chiusa (triage 25/09)

> ✅ **Triage del 25/09 (giro 422)**: riparata alla cifra col kit; parti 1-3 fatte in 72y-quater.

**Fatto**: 69 blocchi su 31 frame della parte 0 (banda xs), **impronta identica al baseline**
(1451243761, delta 0, confermata in due corse). Decisione dell'utente: *«A — migro tutto»*.

**Il costo vero è una chiamata per FRAME, non quattro per blocco.** Il ciclo dentro una sola
`use_figma` funziona a una condizione: **non ridiscendere dentro un blocco `content` già
trattato**. Senza quella riga la camminata risolve i proxy del sottoalbero rimosso e solleva
«node does not exist», e siccome la chiamata è transazionale annulla anche i blocchi riusciti.
Con quella riga: 31 frame in 5 chiamate.

⚠ **E la migrazione ingenua è LOSSY: −244 su quattro schermate.** Spostare le sole righe butta
via tutto ciò che stava sui due livelli in mezzo — il `paddingTop`/`paddingBottom` e
l'`itemSpacing` dello slot `container` interno, e il padding dell'istanza `content-wrap`.

| schermata | perso | dove stava |
|---|---:|---|
| `posteid — xs` | −100 | padT 32 · padB 32 · gap 36 |
| `index · MyPoste — xs` | −88 | gap 8 ×3 · gap 16 · (padT 24 + gap 8) · padB 16 |
| `profilo — xs` | −24 | gap 24 |
| `scheda-default — xs` | −32 | gap 16 ×2 |

**Riparata, e il kit è l'arbitro esatto.** `scratchpad/ciclo-schermate/kit-altezze.tsv` a 414 dà
**1811,4531 · 5411,6406 · 2653 · 16253,9375**, cioè i valori del baseline: la migrazione aveva
rotto, non corretto. La ricostruzione non è una stima — su `profilo` e `scheda-default` i gemelli
`sm` danno 24 e 16+16, cioè **esattamente** il mancante; su `MyPoste` e `posteid` i gemelli
sbagliavano di 8 e 12, e i numeri veri sono usciti dalla **nuova sonda**
`tools/gate/sonda_content_wrap.mjs`, che misura riga per riga la geometria verticale dei blocchi
`.content` nel DOM: 8+8+8+16+(24+8)+16 = **88** e 32+32+36 = **100**, chiusi alla cifra.

> **Un gemello di un'altra banda è un indizio, non una misura.** Ha ragione due volte su quattro
> e sbaglia di 8 e 12 le altre due — cioè abbastanza da sembrare giusto. A chiudere è il
> **totale del kit**, che è l'unico numero che non dipende da come il difetto è distribuito.

⚠ **Il fatto che la fusione non può assorbire, e che apre l'asse:** il `.content` porta il proprio
`margin-bottom` modellato come `padding-bottom`, lecito «perché questo box non dipinge». Il
livello che dipinge è il `.content-wrap` — su `posteid` è `#f2f8ff`, `wrapPad 32/0/32/0`. Fusi in
un box solo, **il fondo si prende anche il margine**: con un box solo non c'è modo di evitarlo.
Da qui la decisione dell'utente di modellarlo come **asse** invece che come due slot spenti a
turno; i valori dell'asse restano da confermare (proposti `wrap = nested | flat`; `has-wrap =
true|false` è da evitare, perché `has-*` in questo file è la convenzione dei **booleani** e il
valore di un asse variante è la **stringa** `'true'`, che ogni script leggerebbe sbagliato).

**Restano**: le parti 1, 2 e 3 (≈234 blocchi, intatte e al baseline); il censimento dei blocchi
che **dipingono**, che sono quelli da tenere `nested`; e i 6 blocchi non standard per parte
(`abstract-search`, `hero-content-double`, i grezzi di §65).

**Censimento delle fasce che DIPINGONO (12/09, tutte e 204 le bande):** su **303 blocchi
`content`, ne dipingono OTTO** — e sono tutti di `posteid`, due per banda. Tutti gli altri 295
non hanno nessun fill. Quindi l'asse non serve a coprire una popolazione: serve a coprire **una
schermata**, e il suo ramo `nested` vale meno del 3% dei blocchi.

⚠ **E il modo in cui `posteid` porta il fondo è incoerente fra le bande** — che in questo file è
il rilevatore migliore. A `xs` il fill sta sul **`content`**; a `sm`, `md` e `lg` sta sul
`content` **e** sul `content-wrap` interno. Il kit non è ambiguo: a dipingere è
`.content-wrap`, `#f2f8ff` con `padding 32/0/32/0` (misurato a 414 dalla sonda). Quindi il ramo
`nested` non è solo il posto dove la fusione non arriva: è anche l'occasione per rimettere il
fondo **sul livello che il kit dipinge**, togliendolo dal `content` — che oggi lo stende anche
sotto il margine.

### 72y-quater · Migrazione completata su 273 blocchi, e la popolazione vera di `nested` — 🟡 12/09 — ✅ chiusa (triage 25/09)

> ✅ **Triage del 25/09 (giro 422)**: asse `wrap` in 72y-quinquies; `posteid` xs dichiarato in 72y-sexies.

**Fatto**: parti 1, 2 e 3 migrate con la routine **che trasferisce gli override** (il difetto della
parte 0): `paddingTop`/`paddingBottom` dello slot interno **sommati** a quelli dell'istanza
`content-wrap`, e il suo `itemSpacing`, riscritti sullo slot `container` di destinazione. Zero
padding orizzontale da trasferire su tutte e tre le parti — il 12 sta già sul legame
`tech/grid/margin`. **Le quattro impronte sono identiche al baseline**: 1451243761 · 3716707128 ·
1553767267 · 3976820568.

| parte | blocchi migrati |
|---|---:|
| 0 | 69 |
| 1 | 67 |
| 2 | 68 |
| 3 | 68 |
| **totale** | **273 su 303** |

> **La correzione non era «stare più attenti», era leggere prima di spostare.** La parte 0 ha
> perso 244 px perché lo spostamento delle righe scarta i due livelli in mezzo; le parti 1-3
> hanno lo stesso codice più tre righe di lettura **prima** del primo `appendChild`. Delta zero
> su 203 blocchi, senza nessuna riparazione dopo.

**I 30 blocchi che restano annidati — la popolazione della variante `nested`:**

| forma | n | dove |
|---|---:|---|
| `content-wrap` che **DIPINGE** | **6** | `posteid` sm · md · lg (due per banda) |
| `abstract-search` | 4 | `cerca` |
| `hero-content-double` | 4 | `hub-scheda` |
| `FRAME row + content-wrap` | 8 | `cerca-mappa`, `cerca-mappa-risultati` |
| `FRAME content-wrap` grezzo | 4 | `cerca-mappa` |
| `FRAME container` grezzo | 4 | `ui-elements-form` |

⚠ **E i due blocchi di `posteid — xs` sono già stati migrati a `flat`**, nel primo giro, prima
che la regola «salta chi dipinge» esistesse: portano il fondo sul `content`, cioè **steso anche
sotto il margine**. Vanno riportati a `nested` insieme agli altri sei, ed è la stessa scrittura
che normalizza il portatore del fondo (decisione dell'utente: sul livello che il kit dipinge).

⚠ **La costruzione dell'asse va PROVATA IN SANDBOX prima di toccare il set vivo**, e la ragione
è scritta in `CLAUDE.md`: `combineAsVariants` **ri-chiava le property** (i template Code Connect
vanno riallineati nello stesso passaggio), e cambiare variante **svuota lo slot** quando la
variante d'arrivo ha una property slot diversa. Qui le istanze da far passare per quel cambio
sono 30, e ognuna ha contenuto autorato dentro lo slot: una prova su due componenti usa-e-getta
costa una chiamata e dice se il contenuto sopravvive.

### 72y-quinquies · L'asse `wrap` è in piedi, e la fusione è chiusa — ✅ 12/09

`content` è un **COMPONENT_SET** con l'asse `wrap = flat | nested` (decisione dell'utente), una
sola property slot per ramo e **zero impalcatura**: `has-wrap` e `has-container` sono cancellate.
**Le quattro impronte sono identiche al baseline** — 1451243761 · 3716707128 · 1553767267 ·
3976820568, 204 frame, zero sbordi — misurate dopo *ognuno* dei tre passi (combine, spostamento
delle 30 istanze, rimozione dell'impalcatura).

| variante | slot | n |
|---|---|---:|
| `wrap=flat` | `container` (ricetta del contenitore: padding 12, morsetti 336/767, griglia 12 col., centraggio sulla radice) | **273** |
| `wrap=nested` | `wrap` (il `.content-wrap` come box suo) | **30** |

**La prova in sandbox che ha reso sicura la migrazione**, fatta prima di toccare le 303 istanze:
`combineAsVariants` **fonde due slot OMONIMI in una property sola** e il contenuto autorato
**segue** il cambio di variante; con nomi diversi restano due property e il contenuto viene
**parcheggiato**, tornando identico se si rientra nella variante d'origine. La variante `nested`
è stata quindi costruita con lo slot chiamato **`wrap`**, come quello che c'era: le 30 istanze
sono passate senza perdere un nodo. *Quattro chiamate su componenti usa-e-getta al posto di una
scommessa su centinaia di consumatori.*

**Code Connect**: `code-connect/template/layout-content.figma.ts` riscritto sull'asse — `url`
sul set (`22336-134722`), `getEnum('wrap', …)` con i due valori mappati, `flat` che emette
`.content-wrap > .container` da sé e `nested` che lascia parlare lo slot. `npx tsc --noEmit`
pulito, `figma connect parse` pulito.

⚠ **Il gate degli enum è ROSSO su uno snapshot vecchio, non su un drift** — la classe che
`CLAUDE.md` chiama «un gate che confronta col proprio snapshot sbaglia in tutti e due i versi».
Accusa `footer [area]` di avere la chiave morta `funnel`, e Figma dice
`area = pubblica | privata | funnel`: la chiave è viva, ed è lo snapshot a essere di prima
dell'11/09 (dice ancora `privata-dispositive-VOL-preventivatori` dove il set dice `privata`).
Il set `content` nuovo non c'è affatto, quindi il gate **non può** verificare il mio enum: l'ho
verificato leggendo il set. **Per rimetterlo verde serve rigenerare il dump**
(`FIGMA_TOKEN=… node tools/dump_component_props_rest.mjs`), che chiede un token di sola lettura
che questa sessione non ha.

**Restano aperte, e sono la coda di questo giro:**

| | |
|---|---|
| `posteid`, il fondo | Normalizzarlo sul livello che il kit dipinge (decisione dell'utente): oggi sta sul `content` a xs e su `content` **e** `content-wrap` da sm. Il kit dipinge `.content-wrap` (`#f2f8ff`, `padding 32/0/32/0`). |
| `posteid — xs`, due blocchi | Sono rimasti in `wrap=flat` perché il primo giro li aveva già migrati prima che esistesse la regola «salta chi dipinge»: vanno riportati a `nested`, e il loro `content-wrap` va **ricostruito** (l'istanza era stata rimossa). |
| cancello VISIVO | Un asse nuovo e 303 blocchi ristrutturati non muovono un pixel di altezza **per costruzione**: il confronto a scala 1 con il kit è l'unico che può vedere un colore o un ordine di disegno sbagliato. |
| snapshot Code Connect | Da rigenerare col token, poi i due gate. |

### 72y-sexies · `posteid`: la premessa della decisione era SBAGLIATA, e non c'è niente da normalizzare — ✅ 12/09

La decisione dell'utente («normalizza il fondo sul livello che il kit dipinge») poggiava su una
mia frase — *«il kit dipinge `.content-wrap`»* — che il DOM smentisce. La frase veniva da
`sonda_content_wrap.mjs`, che nella tabella a schermo stampava **solo la colonna del wrap**: il
campo `content.sfondo` era nel JSON e non lo avevo guardato.

**Che cosa dipinge davvero `posteid`, misurato a 414:**

| blocco | classi del `.content` | fondo del `.content` | classi del `.content-wrap` | fondo del wrap |
|---|---|---|---|---|
| #0 (64,27) | `content bg-cyan mb-0` | **`#f2f8ff`** | `content-wrap` | trasparente |
| #1 (154) | `content display-pop` | trasparente | `content-wrap` | trasparente |
| #2 (1276,19) | `content bg-cyan` | **`#f2f8ff`** | `content-wrap content-bg bg-cyan mode-light` (pad 32/0/32/0) | **`#f2f8ff`** |

**Figma rispecchia già esattamente questo**, su tutte e quattro le bande: gli otto blocchi
portano `#f2f8ff` sul `content`, e i tre grandi in forma `nested` lo portano **anche** sul
`content-wrap` interno. Nessuna scrittura da fare: la voce è chiusa perché il difetto non
esiste.

> **Una sonda che non stampa una colonna la cancella dal ragionamento.** Il dato giusto era
> già su disco dalla mattina, nello stesso file JSON da cui avevo tratto la distribuzione dei
> padding: a mancare non era la misura, era la riga di `console.log`. *Il correttivo è lo
> stesso già scritto per i censimenti — stampare accanto al risultato l'elenco di ciò che si
> è guardato — applicato a una sonda invece che a una camminata.*

**E il caso che decide l'asse resta, più forte di prima**: sul blocco #2 il kit dipinge **due
box**, non uno — il `.content` e il `.content-wrap` che ci sta dentro con un padding proprio di
32/32. Con un box solo non si tengono insieme «fondo del content» e «fondo del wrap con un
padding dentro»: è la ragione misurata per cui `wrap=nested` esiste.

⚠ **Scelta DICHIARATA, non un'incoerenza da uniformare**: i due blocchi di `posteid` a **xs**
restano `flat` mentre i gemelli a sm/md/lg sono `nested`. A xs la resa è identica — i due box
del kit portano lo **stesso** colore, quindi un box solo dipinge la stessa area, e il totale
combacia col kit (1811,4807 contro 1811,4531) — e riportarli a `nested` non è una scrittura di
property ma una **ricostruzione**: il cambio di variante **parcheggia** il contenuto dello slot
invece di spostarlo (misurato in sandbox), quindi servirebbero due spostamenti di nodi fuori e
dentro uno slot per zero pixel. Dichiarata nella descrizione del set, dove guarda il prossimo
censimento.

### 72y-septies · Il cancello VISIVO chiude la fusione, e trova tre difetti che nessuna altezza vedeva — ✅ 12/09

**La fusione è pulita.** Quattro schermate scattate a scala 1 e confrontate col kit alla stessa
larghezza (`scatta_pagine.mjs --fermo` da una parte, `get_screenshot` con `maxDimension` pari
all'altezza naturale dall'altra): su `profilo — xs` la firma delle fasce combacia **riga per
riga**, e l'unica differenza è il livello di scarto già dichiarato del rasterizzatore
(`#fdfdfd` → 252). Su `posteid`, `cerca-mappa` e `home` **tutti i bordi di fascia e tutti i
fondi combaciano**: le divergenze stanno *dentro* i blocchi, non ai loro confini — che è
esattamente ciò che la migrazione avrebbe potuto rompere e non ha rotto.

⚠ **E il tetto di 1024 di `get_screenshot` è il DEFAULT, non il limite.** Con
`maxDimension` pari all'altezza naturale il render esce a scala 1 anche su un frame alto
6703 (`home — xs`): l'affiancamento col kit non ha bisogno di nessun riscalamento. La riga di
`CLAUDE.md` che dava 1024 per tetto assoluto è stata corretta.

**I tre difetti, tutti PREESISTENTI alla fusione, tutti chiusi.** Nessuno dei tre muove
un'altezza: le quattro impronte restano `1451243761 · 3716707128 · 1553767267 · 3976820568`
(somme `207469,8377 · 158823,5955 · 156673,8374 · 155964,4236`), verificate in **due corse**.

1. **`posteid — xs`: due margini di coda ripiegati in un `itemSpacing` solo.** Lo slot
   `container` del terzo blocco portava `gap 36` e `padB 32`; il kit non ha **nessuno** stacco
   fra la riga delle card e la riga dell'accordion, e i 36 sono la somma di due margini di coda
   **diversi** — 16 sotto le card, 20 sotto l'accordion. Messi tutti e due sopra, l'accordion
   rendeva **20px più in basso** con altrettanti di vuoto in fondo, a totale invariato.
   Corretto: `gap 16`, `padB 52`. *Le bande sorelle avevano già la distribuzione giusta* —
   `gap` = margine di coda della prima riga, `padB` = margine di coda della seconda (sm 24/24,
   md·lg 32/32) — ed è l'**incoerenza fra fratelli** ad aver detto quale delle quattro sbaglia.

   | | kit: riga card · stacco · riga acc. | Figma prima: row-cards · gap · acc · padB |
   |---|---|---|
   | xs | 1050,19 · **0** · 122 | 1034,20 · **36** · 102 · 32 |
   | sm | 791,59 · 0 · 126 | 767,60 · 24 · 102 · 24 |
   | md | 430,59 · 0 · 118 | 398,60 · 32 · 86 · 32 |
   | lg | 406,59 · 0 · 118 | 374,60 · 32 · 86 · 32 |

2. ⚠ **`accordion_posteid-credentials`: un `top` assoluto misurato dall'origine sbagliata.**
   Il kit dà `.credenziali-attive` `position: absolute; top: 38.4px` — ma il blocco contenitore
   è il `.col-sm-12` **dentro** il `.panel-heading`, che sta 16 più in basso. In Figma i 38,4
   erano scritti a partire dal pannello, quindi lo stato rendeva **16px troppo in alto** — su
   `xs` **e** su `sm`, perché la variante è `breakpoint=xs-sm`. Corretto a `y 54,4`; l'inchiostro
   ora combacia a 1px su tutte e due le bande (kit `1414..1425` / `1171..1182`, Figma
   `1415..1426` / `1172..1183`). Il nodo è `ABSOLUTE`, quindi nessuna scatola si muove.

3. **`abstract-search` dipingeva un fondo BIANCO che il kit non ha.** `#FFFFFF` legato a
   `color/display/surface/default` sulla main, contro il `#FDFDFD` del `body` che il kit lascia
   vedere: misurato con `elementsFromPoint` a 414, sotto quel punto **niente** dipinge —
   `.content.display-pop`, `.content-wrap`, `.container`, la `.row` e la colonna sono tutte
   trasparenti. E `abstract-search` **non è una classe del kit** (zero occorrenze in CSS e
   markup): il bianco non ha ancora, e il fill è stato tolto. Vale per **24 istanze**, le sei
   schermate `cerca-*` su quattro bande.

> **Il confronto a blocchi accusa il TESTO, e il rilevatore che discrimina è l'INCHIOSTRO PER
> RIGHE.** `differenza.py --blocco 8 --soglia 16` dà il 3-8% di blocchi diversi su due pagine
> che combaciano, perché Chromium e il rasterizzatore di Figma non antialiasano i glifi allo
> stesso modo — e su `posteid` le tre regioni più estese erano tutte e tre testo identico.
> Quella che ha nominato il difetto è una scansione delle **righe con inchiostro** dentro la
> finestra sospetta: due liste di intervalli `(y0, y1)`, e la differenza fra i due `y0` *è* lo
> spostamento in pixel. Costa quattro righe di Python e separa «è più in basso di 20» da «è
> disegnato con un altro antialiasing».

**Restano aperte, e non sono della fusione**: le fasce di `cerca-mappa` fra 296 e 904 (la mappa
e la lista dei risultati: è uno dei 16 frame grezzi di §65); ✅ **chiuse il 28/09**: altezze dei blocchi al kit su
tutte e quattro le bande (`main` 850 · 1052 · 1070 · 1048 contro +0,02), e il confronto a scala 1 ha trovato due difetti
di sola posizione. (1) A xs la mappa andava a filo della board: nel kit la `content-wrap` ha `px-3 px-sm-0`, quindi
382 a x 16; portato con `paddingLeft/Right` legati a `spacing/padding/medium` sulla sola banda xs. (2) La legenda dei
pin stava 5 px a destra a xs e ~14 da sm: nel kit la `ul.list-inline` ha `margin-left: -5`, ogni `li` `padding: 0 5`
e `margin-right: 24`, e da sm la centratura **comprende** il margine di coda dell'ultima `li`. Portato con le `li` a
padding `0/10` (stessa larghezza, icona dove la mette il kit) e `paddingRight: 19` (24 − 5) su `list-inline`: icone
entro 1,4 px su tutte le bande (lo scarto sono le larghezze delle `li` arrotondate, 163 contro 162,92). Residuo nominato:
il testo delle voci sta **1,64 px più in basso**, perché nel kit la riga la decide `vertical-align: middle`
dell'immagine (asse sulla x-height) e in Figma il testo è centrato sulla scatola dell'icona; su `home`, l'offset verticale di
~8px del contenuto dentro le card dei due caroselli a xs (il `margin: -8px` del vendor: la
ricetta canonica è in §«piste slick», e quelle due righe non ci sono ancora passate — ✅ **chiuso il 25/09, giro 422**: le due righe erano 24/16 con la pista a 24 e la card a 32; nel kit la card sta in cima allo slider e la pista sborda 8 sopra. Portate a 16/24 (contenuto autorato, padding letterale): pista a 16, card a **24**, riga 452 e 485 invariate); e il
`SEGNAPOSTO — Card Trendy soggetto 520×360`, che è **dichiarato** e sta in
`SEGNALAZIONE-LIBRARY.md`, non qui. Il marchio grigio «Crescere sostenibili» compare come una
regione da ~114 blocchi su **ogni** schermata: è la censura voluta del 26/08, e va saltata
leggendo qualunque rapporto di questo cancello.

### 72y-octies · Lo snapshot Code Connect rigenerato: due drift veri, una collisione mia, e 11 voci che nessuno poteva leggere — ✅ chiusa (le 11 voci in §72y-nonies, i set scoperti il 25/09, `progress-profile-level` cancellato il 25/09)

Con un token REST fornito dall'utente lo snapshot (`scratchpad/component-props.json` +
`-ricco.json`) è stato rigenerato — **348 bersagli risolti su 353**, 255 sul file di libreria
e 93 su quello delle icone. I quattro gate hanno potuto girare per la prima volta da giorni.

**Chiusi in questo giro (tre).**

1. ⚠ **Collisione di nomi introdotta ieri da me.** Sul set `content` convivevano **due**
   property chiamate `wrap`: lo SLOT `wrap#22336:10` (dentro la variante `nested`) e l'asse
   VARIANT `wrap = flat | nested`. Figma lo accetta perché sono di tipo diverso, ma **Code
   Connect indirizza per NOME**: `getSlot('wrap')` risolveva sull'asse e il ramo `nested` del
   template emetteva spazzatura. Rinominato lo **slot** in `content-wrap` — la classe del kit
   che contiene, come `container` — e non l'asse, che è una decisione dell'utente.
   `editComponentProperty` conserva l'id: **6 blocchi `nested` su 6** della parte 0 hanno
   ancora il loro contenuto. Regola in `CLAUDE.md`, §Identità dei nodi.
2. **`footer [area]`: la chiave morta nascondeva una variante viva NON mappata.** L'11/09 il
   valore `privata-dispositive-VOL-preventivatori` è diventato `privata`; il template teneva il
   nome vecchio, quindi `privata` rendeva **`undefined`**. *Una chiave morta non fallisce: fa
   fallire la sua gemella viva, e le due cose si leggono come un problema solo.*
3. **`footer-mico [area]` ha un valore solo.** Il set `footer_milano-cortina` espone
   `area = pubblica` e basta: la variante privata è uscita l'11/09 col passaggio del footer dei
   funnel a `footer area=funnel`. Tolta la chiave morta e il ramo `privata`, che era codice
   irraggiungibile.

**Verifica**: `check_template_enums.mjs` **verde** (188 template, zero drift), `npx tsc
--noEmit` pulito.

> ⚠ **Avevo dato per «falso positivo da snapshot stale» un rosso che era mezzo vero.** Il
> 12/09 mattina avevo letto l'accusa su `footer [area]` e concluso che fosse solo la
> fotografia vecchia a non conoscere `funnel`. Lo era per `funnel`; non lo era per la coppia
> `privata-dispositive-VOL-preventivatori` morta e `privata` viva e non mappata. *Un gate che
> confronta col proprio snapshot sbaglia in tutti e due i versi — e questa è la seconda
> direzione, quella per cui un rosso che nessuno può leggere nasconde il drift vero: la
> risposta non è interpretare il rosso, è rigenerare la fotografia.*

**Restano aperte, misurate qui e non toccate.**

- ⚠ **`progress-profile-level` punta a un GHOST.** Il template (`// url=…node-id=3969-30230`)
  indirizza un `COMPONENT_SET` con `parent: null` — la forma esatta del ghost già documentata.
  Il vivo omonimo è `3966:106084`, ma è un **COMPONENT** senza set e **senza property**, dentro
  un `sample tray`: ripuntare l'url non basta, perché il template legge
  `getEnum('breakpoint', …)` e quel valore non esiste più. Chiude due righe del gate insieme
  (l'orfano e lo scoperto) e chiede una decisione in Figma: se quella famiglia debba avere un
  asse `breakpoint` — il ghost ne aveva uno con **una sola variante**, `xs`.
- **11 voci di `check_template_props.mjs`**, tutte della stessa classe: un template legge uno
  slot col nome generico dove il set dichiara **slot per variante**. `figure-table` legge
  `Figcaption`/`Table` e il set ha `Figcaption Bottom`/`Figcaption Top`; `table-default` legge
  `Caption`/`Rows` contro `Caption Bottom`/`Caption Top`/`Rows With…`; `carousel-services` legge
  `Services` e il set dichiara `services`; `carousel-track` legge `Slides` contro `slides`;
  `offcanvas-profile-content` legge `Intro`, `Email`, `Phone`, `Office` su un nodo che **non
  dichiara nessuna property**. La leva è quella misurata l'11/09 in sandbox — *due slot omonimi
  su due varianti diventano UNA property sola* — quindi la correzione è unificare i nomi in
  Figma, non rinominare nei template. Da fare per famiglia, col cancello delle altezze.
- ✅ *(chiusa il 25/09, giro 422: i set scoperti erano diventati 16, e hanno tutti un template — 266 su 266)* **12 set scoperti** dal gate di copertura (`content-search`, `content-stepper`,
  `.carousel-b`, i cinque `table-row_*`, `progress-profile-level`, tre asset immagine) e i
  **5 orfani dichiarati** (`cc-gate: nodo-assente-dichiarato`), che restano tali.
- ⚠ **`check_template_props_unread.mjs` non è un cancello ma un censimento**: 112 property
  dichiarate e mai lette su 63 template, con 6 saltati per lettura indiretta. Fra queste ci
  sono i quattro `Title`/`Description`/`has-body`/`Body` di `outcome`, che sono §72j/k.

### 72y-nonies · Le 11 voci del gate props erano TRE classi, e due si chiudono nel template — ✅ 12/09

Riprese da §72y-octies e chiuse: `check_template_props.mjs` dice ora **«nessuna property letta
e non dichiarata»**, `check_template_enums.mjs` zero drift su 187 template, `tsc` pulito.

| classe | n | dove si chiude |
|---|---:|---|
| **maiuscola sbagliata** (`Services`→`services`, `Slides`→`slides`) | 2 | template |
| **slot PER VARIANTE letti con un nome solo** (`figure-table`, `table-default`) | 4 | template, ramo sulla variante |
| **property lette su un nodo che non ne dichiara nessuna** (`offcanvas-profile-content`) | 5 | template, stringhe del kit |

> **Le prime due classi rendevano il template MUTO, non sbagliato.** `getSlot('Slides')` su uno
> slot che si chiama `slides` non solleva: restituisce niente, e la pista usciva vuota. Su
> `table-default` era peggio — il set ha `Rows With Top Caption` / `Rows With Bottom Caption` /
> `Rows Without Caption` e il template leggeva `Rows`: **la tabella usciva senza righe**, e la
> variante `caption` non era letta affatto. *Un template che non risolve niente non fallisce da
> nessuna parte: lo vede solo il gate che confronta le letture con le dichiarazioni.*

⚠ **E i nomi per variante NON si unificano in Figma.** Sembrava che la leva fosse quella già
misurata l'11/09 — *due slot omonimi su due varianti diventano UNA property sola* — ma quella
vale **al `combineAsVariants`**, non dopo. Provato il 12/09 su nodi usa-e-getta: rinominare
`Cap Top` in `Cap Bottom` dentro un set esistente non fonde niente e lascia
`["Cap Bottom#22355:2", "Cap Bottom#22355:3"]`, cioè **due property omonime** — esattamente la
collisione appena tolta da `content`. *La correzione «giusta a livello di modello» avrebbe
prodotto il difetto che stavo correggendo altrove: quattro chiamate su nodi usa-e-getta l'hanno
detto prima di toccare una famiglia viva.*

⚠ **Il quinto caso ha scoperto un limite di Figma, non un errore di indirizzamento.**
`offcanvas-profile-content` leggeva cinque `getString` su un COMPONENT che dichiara **zero**
property: tutte e cinque rendevano `undefined` e il pannello usciva vuoto. I testi stanno nel
contenuto **autorato** dello SLOT `Content` di due istanze di `.offcanvas-item`, e legarli a una
property del componente esterno **non si può**: via percorso «Cannot set component property
references on instance sublayer», via id nudo «Can only set component property references on
symbol sublayer». Le due viste sono le uniche che esistono e le rifiuta tutt'e due. Il template
emette ora le stringhe del kit verbatim (`right-side-offcanvas-profilo.html` righe 31, 52, 60,
66, 72), che **coincidono alla lettera** con quelle che Figma rende: non si perde niente.
*Resta aperto in Figma*: se quei valori devono diventare property, a esporle dev'essere
`.offcanvas-item`, oppure i testi devono uscire dal contenuto dello slot. Regola in `CLAUDE.md`.

### 72y-decies · Il gate di copertura non sapeva leggere le proprie dichiarazioni — ✅ 12/09

`copertura_cc.mjs` riportava **6 orfani** e `coperturaProduttivaCompleta: false`, e tutti e sei
i template portavano già `// cc-gate: nodo-assente-dichiarato` — lo stesso marcatore che
`check_template_props.mjs` legge dal 09/09. Un rosso permanente su cui nessuno può agire
nasconde il prossimo orfano vero quanto un verde: è la regola già scritta in `CLAUDE.md` («un
problema dichiarato che il gate non sa leggere DEGRADA il gate»), applicata al gate che non la
conosceva. Il gate ora separa `orfaniDichiarati` da `orfani` e basa il verdetto sui secondi:
**0 non dichiarati, 6 dichiarati e stampati** — esclusi dal verdetto, non dalla vista, come già
fa `scopertiArchivio`.

⚠ **`progress-profile-level` non era una voce da correggere, ed era scritto nel template.** La
nota dice: *«si ripunta quando la §55 decide la famiglia, non prima: ripuntarlo adesso vuol dire
inseguire un bersaglio che si muove»*. Risolti i due id: `3969:30230` è un `COMPONENT_SET` con
`parent: null` (ghost), `3966:106084` un `COMPONENT` **senza set e senza property** dentro un
`sample tray` sulla page Feedback — e il template legge `getEnum('breakpoint')`, che lì non
esiste. Ripuntare l'url non basta: resta legata a §55, come già dichiarato.

Il verdetto resta `false` per i **15 set scoperti**, che sono lavoro vero e non un gate degradato.

### 72z · Lo stress test sul CONTENUTO: quattro difetti che nessun cancello di altezza può vedere — ✅ α·β·δ chiuse, γ eseguita e dichiarata (18/09)

Ottavo giro sullo stress test, con una domanda diversa dai sette precedenti (posta
dall'utente): non *«si può comporre?»* ma **«ogni componente regge al variare del
contenuto — e regge COME IL KIT?»**. Verbale e misure:
[`scratchpad/stress-contenuto/README.md`](scratchpad/stress-contenuto/README.md);
sonda DOM nuova **`tools/gate/sonda_stress_contenuto.mjs`**; sezione Figma
«🔬 STRESS CONTENUTI» `11138:2232` coi cinque cloni A·B·C·D·E.

> **Il metodo, ed è il punto**: un componente può reggere un testo lungo e reggerlo **in un
> modo che il kit non ha**. A riposo i due lati combaciano, quindi nessun cancello di
> altezza e nessun confronto visivo statico lo vede: la divergenza **va provocata sui due
> lati con la stessa stringa**, e il numero che si confronta è il **delta**, non l'altezza.

**Regge, e rende come il kit** (7 prove su 11): label troncato a una riga (kit
`core.css:4849-4862` `nowrap` + ellissi + `max-width: calc(100% - 16px)`; Figma
`trunc=ENDING, maxLines=1` a 420 = 436−16 — **identico alla regola**); supporting text e
valore di sola lettura vanno a capo su tutt'e due i lati; **cambio variante su `text-field`,
`panel`, `toggle-group`, `form-row`: zero perdite e reversibile**, contenuto degli slot
compreso; riordino dentro lo slot; **inserimento di un campo nuovo dalla library, che nasce
351×92 e diventa da solo 896×92 FILL/HUG** (pannello +92 esatti); la pagina intera con 21
carrier allungati cresce di +306 **senza un solo sbordo**.

⚠ Il quarto è il contrario dell'avviso di `CLAUDE.md` («`setProperties` su una VARIANT
svuota lo SLOT»): non morde perché **gli slot hanno lo stesso nome su tutte le varianti** e
il combine li fonde. È la leva delle migrazioni, vista dal lato di chi compone.

| # | difetto | misura | per chiudere |
|---|---|---|---|
| α | **il VALORE del campo va a capo dove il kit tiene UNA RIGA** (`text-field`, `select`) | 155 car.: kit `.form-group` **64 invariato**, input **428×40 invariato** (un `<input>` non va a capo mai); Figma il TEXT `input-text` è `autoResize=HEIGHT, trunc=DISABLED` e passa **24 → 72**. Catena `wrap`(HUG 40) › `input`(**FIXED 40**) › frame(FILL 40) › TEXT(HUG 72), `clipsContent=false` ovunque → **l'inchiostro dipinge 12px fuori, sopra il label** (`bb.h=40`, `rb.h=63,27`; confermato allo screenshot). ⚠ Il fratello `cents` nello stesso componente è già `trunc=ENDING, maxLines=1` | `textTruncation='ENDING'` + `maxLines=1` sul TEXT `input-text` delle main `text-field` e `select`. **Approssimazione da dichiarare**: sull'`<input>` il kit rende `text-overflow: clip`, cioè taglia SENZA ellissi, e Figma non ha «una riga sola senza ellissi». NON tocca `text-area` (un `<textarea>` va a capo) né `summary-field` (è una `<p>`) |
| β | **il toggle INLINE impila dentro sé stesso invece di allargarsi** | stessa stringa da 149 car.: kit (`.form-inline .form-check {display:inline-block}`, `core.css:4912-4916`) item **848×52** e i due **IMPILATI** (dy 60, unità +60); Figma item **232×172** — sette righe dentro 196 — e i due **affiancati** (+144). Causa: la main è `FILL/HUG` col figlio `text` a **FILL**, l'istanza inline porta l'override HUG, ma **nessun ramo hugga** → larghezza congelata a 196 qualunque cosa ci scrivi. È la §97 applicata alla **larghezza** | `text` a HUG nel ramo inline (asse su `toggle-single`, o item HUG con `maxWidth`) + `layoutWrap: 'WRAP'` sullo slot `Items` quando `layout=inline`. ⚠ Figma non ha `max-width: 100%`: il cap lo porta una variabile per modo, o si dichiara il limite |
| γ | **`button-group`: cambiare `layout` butta via i bottoni** | quattro slot con nomi **diversi**; `inline → stacked` fa sparire il `button-solid` autorato e compaiono i **due bottoni di default** dell'altro slot. Parcheggiato, non distrutto (il ritorno lo restituisce) — ma in mezzo il lavoro è da rifare, **e costa dove serve di più**: a xs il kit impila, quindi chi traduce una schermata lo incontra per forza | **uno slot solo** con lo stesso nome su tutte e quattro le combinazioni — è la fusione che fa già funzionare `panel` e `toggle-group` — e `layout`/`responsive` che cambiano solo il layout di quello slot |
| δ | **tradurre a un altro breakpoint: due gesti bastano quasi, tre VARIANTI non seguono il modo** | `05.02-DP` lg 1334 → xs 360 con modo esplicito + larghezza: **1741,19** contro i **1746** della banda SM composta a mano. ⚠ I due totali quasi combaciano e **non provano niente** (le 3 istanze in più sono i `form-row` che SM non ha: il −4,81 è una somma di difetti che si compensano). Struttura per struttura: **24 sbordi** — `abstract-registrazione-prelogin` resta `breakpoint=lg`, **1334 dentro un frame da 360** (sborda **974**); `form-row` resta `sm-md-lg`, due colonne da **131** dove kit e banda SM danno un campo pieno da **302** (e da lì l'icona esce di 179); `panel` su SM porta ancora l'asse `breakpoint` **collassato in library**, cioè quell'istanza non è stata riscambiata | pilotare la banda dal **modo** dove si può (è la forma dell'`header` in questo file), o **dichiarare** quanti e quali cambi di variante costa una traduzione. ⚠ `form-row` la variante giusta **ce l'ha** (`sm-md-lg → xs` impila conservando tutt'e due le colonne, 112 → 204): il difetto non è che manchi, è che **nessuno la muove** |

#### 72a-bis · Le property SENZA NODO, e il verbale che per settimane non è esistito — ✅ verde, 18/09

⚠⚠ **Questa sezione è stata scritta il 18/09, ed è la prima volta che esiste.** Fino a oggi
`§72a-bis` era citata **cinque volte** — da `CLAUDE.md`, da `DIARIO.md`, due volte dai file dello
stress test e una da questo stesso file — sempre come il posto dove stava scritto il censimento da
rifare prima di ogni pubblicazione. *Non c'era.* È esattamente la classe di assenza che `CLAUDE.md`
dichiara in testa come la più duratura: **non un buco, un rinvio a un buco**, che nessuno cerca
perché i rimandi lo danno per stabilito. Il predicato è sopravvissuto per caso, in una riga di
[`scratchpad/stress-provamatteoVOL/HANDOFF.md`](scratchpad/stress-provamatteoVOL/HANDOFF.md):
*«`componentPropertyDefinitions` non-VARIANT senza `componentPropertyReferences`»*.

**Perché esiste.** Figma **non pubblica** un componente che ha una property senza nodo — «Unused
properties» nel dialogo di Publish. Non è un avviso: è un'esclusione **silenziosa** dal lato
dell'API (la key risponde «not found» e il resto della libreria esce normale). È ciò che ha tenuto
`grid-column` fuori dalla library, e per settimane le sei famiglie con `Is Link` ai nomi di prima
del 03/09. Il dialogo lo dice **solo a chi lo apre**, quindi il censimento va rifatto a ogni giro
che tocchi le property.

**Il predicato**: per ogni owner (COMPONENT_SET, o COMPONENT fuori da un set), ogni chiave di
`componentPropertyDefinitions` il cui `type` non è `VARIANT` deve comparire in almeno un
`componentPropertyReferences` di un discendente. Tre termini che decidono il risultato:

1. **le VARIANT si escludono** — non hanno bisogno di un nodo, e contarle accusa ogni set;
2. **`skipInvisibleInstanceChildren = false`** — i carrier sono `0×0 ABSOLUTE` col `visible`
   legato alla property, quindi **possono essere spenti**: col default del runtime il censimento
   non li vede e accusa proprio i set che sono stati riparati;
3. **dentro un'INSTANCE si legge il nodo ma non il riflesso** — i suoi figli sono la main di
   qualcun altro, e i loro riferimenti non sono di questo owner.

**Risultato del 18/09 — verde su 267 owner, 473 property, 17 page su 17:**

| gruppo di page | owner | property non-VARIANT | riferimenti visti | senza nodo |
|---|---:|---:|---:|---:|
| Action 13 · Overlay 4 · Feedback 15 · Extra 2 | 34 | 62 | 757 | **0** |
| Display | 95 | 224 | 866 | **0** |
| Input 21 · Navigation 39 · Layout 15 · Content sections 18 | 93 | 187 | 846 | **0** |
| Image assets 45 · Foundations 0 · Pages 0 · Cover 0 · .backup 0 | 45 | 0 | 0 | **0** |
| le tre page `---` | 0 | 0 | 0 | **0** |
| **totale** | **267** | **473** | **2 469** | **0** |

Per tipo: **TEXT 167 · BOOLEAN 163 · SLOT 120 · INSTANCE_SWAP 23**.

> ⚠ **Il perimetro precedente ne copriva 12, di page, e questo 17.** Le cinque in più — `Cover`,
> `.backup` e le **tre** chiamate `---` — sono tutte a zero owner, quindi il totale resta
> confrontabile; ma finché non erano visitate, *un set finito lì dentro sarebbe stato invisibile al
> censimento che doveva autorizzare la pubblicazione.* Un separatore è una page a tutti gli effetti.

**Ri-corsa il 24/09 (giro 416), prima di qualunque pubblicazione — verde**: 267 owner, **479** property non-VARIANT
(TEXT 167 · BOOLEAN 164 · SLOT 121 · INSTANCE_SWAP 27), **0 senza nodo**, 17 page su 17 separatori compresi, e il
controllo positivo di nuovo alla cifra: **135 carrier** (Action 132 · Navigation 1 · Layout 2). Le sei property in
più rispetto al 18/09 sono quelle nate nel frattempo (`has-suffix`, lo slot `Items` di `button-group-chip`, …), e
tutte hanno il loro nodo.

**Il controllo positivo, che è ciò che rende credibile lo zero.** Uno zero si legge identico a un
predicato rotto, quindi va falsificato: il censimento conta anche i nodi **«<prop> · carrier per
Code Connect»** e trova **135 carrier su 8 set** — `button-default` 40 · `button-icon` 36 ·
`button-solid` 32 · `button-default_on-color` 12 · `link` 6 · `title-link` 6 · `form-fieldset` 2 ·
`navigation-lever-strip` 1 — cioè **alla cifra** i numeri che `CLAUDE.md` dichiara dopo la rimozione
di `push-1`. E **8 property dipendono SOLO da quel carrier**: i sei `Is Link`, il `mode-center` di
`navigation-lever-strip` e lo `sr-only` di `form-fieldset`. *Togliendo quei nodi il censimento
accuserebbe otto set: sta guardando esattamente dove si decide la pubblicazione.*

**Fatto nello stesso giro: la fotografia dei nomi di set era stantia, ed è stata rigenerata.**
`scratchpad/cc/nomi-set.txt` dichiarava 268 owner, il file ne ha 267. Il **join per ID** — non per
nome: l'id è la chiave, il nome è la didascalia — spiega **ogni unità**:

| | |
|---|---|
| **usciti 2** | i due set marcati `⛔ DEPRECATO`, cancellati dall'utente dall'interfaccia **come la fotografia stessa prevedeva**: `posteid-user-link` (Display) e il `popover` vecchio (Overlay) |
| **entrato 1** | `business-account` (Image assets, `22628:38`) |
| **cambiati page 2** | `.content-pattern` e `.content-pattern-reverse`, da `Layout` a `Content sections` |

> **Un confronto dei soli CONTI avrebbe detto «−1», e si sarebbe letto come una perdita.** Sono
> **cinque** movimenti che quasi si annullano, e a dire quali è solo il join. *Il conto dice che c'è
> una differenza; i nomi dicono quale; l'id dice se è la stessa cosa.* Dopo la rigenerazione
> `tools/check_template_names.mjs` resta verde — ma prima era verde **contro una fotografia che
> conteneva due set cancellati**, che è il verde stantio già dichiarato in `CLAUDE.md`.

#### 72z-α · CHIUSA il 18/09 — cancello identico 4/4 su due corse

`textTruncation = 'ENDING'` + `maxLines = 1` su **25 TEXT `input-text`** — 13 su `text-field`
(`8841:166211`) e 12 su `select` (`2019:4719`). Il discriminante fra le due popolazioni dentro
`text-field` è il **sizing**, non il nome: i 16 `input-text` a `FIXED/HUG` sono i `cents`, ed
erano **già** `ENDING`/`maxLines 1` — cioè il fratello che dà ragione al kit.

**Il raggio d'azione è stato previsto PRIMA di scrivere**, ed è ciò che ha reso la correzione
sicura: sulle 204 bande i **304 `input-text` erano tutti alti 24**, nessuno andava a capo. Quindi
la correzione è a resa zero *per costruzione*, e infatti il cancello è identico — anche alla
**seconda corsa**, quella dopo aver toccato due consumatori, che è l'unica che vale.

**Prova funzionale, in chiamata pulita**: 155 caratteri nel valore di un campo largo 436 danno
`input-text` **420×24** — una riga — campo **436×92 invariato**, inchiostro fuori **0**. Prima
lo stesso nodo era **420×72** e dipingeva 12px fuori, sopra il label.

Dichiarato nelle descrizioni dei due set, con l'ancora e l'**approssimazione**: sull'`<input>` il
kit rende `text-overflow: clip`, cioè taglia **senza** ellissi, e Figma non ha «una riga sola
senza ellissi». L'ellissi è il prezzo — ed è la stessa che il label paga già, ma là è esatta
perché là il kit l'ellissi ce l'ha (`core.css:4849-4862`).

#### 72z-β · CHIUSA il 18/09 — il difetto era della MAIN, e il carrier è un ASSE

Tre misure nuove, e la prima rovescia la diagnosi del verbale:

1. **Sulle 204 bande i 16 item inline HUGGANO** (larghi 96 e 129, non 232) — ma **perché ogni
   consumatore sovrascrive le stesse quattro cose a mano**: `primaryAxisSizingMode`, `width`,
   `height`, `textAutoResize`. **Sedici su sedici.** *Quando ogni consumatore sovrascrive la
   stessa cosa, il difetto è della main* — e qui il costo non è la resa, è che comporre inline
   non è plug&play.
2. **Riprodotto da zero**: istanza vera di `toggle-single`, solo `HUG` sull'item, nessun altro
   override, etichetta lunga → **232×172 col testo fermo a 196**. Il `text` è `FILL` dentro un
   genitore che hugga, e Figma risolve la circolarità sulla larghezza **corrente** del figlio.
   Un solo override non basta: ne servono quattro.
3. **Sandbox a tre modelli** (contenitore 896 `HORIZONTAL` + `WRAP`, etichetta corta e lunga):

   | modello | corta | lunga | |
   |---|---|---|---|
   | `text` FILL (oggi) | 40 · 48, stessa riga | item **1142**, sborda **246** | ✗ |
   | `text` HUG | 40 · 48, stessa riga | item **1142**, sborda **246** | ✗ |
   | **`text` HUG + `maxWidth`** | 40 · 48, stessa riga | item **896×38**, sbordo **0**, **IMPILATI** | ✓ |

   Solo il terzo riproduce il kit (848×52 e impilati): è `inline-block; max-width: 100%` tradotto.

⚠ **E un cap GLOBALE non si può mettere, perché la main serve anche ai 20 gruppi `stacked`** (52
item): **51 hanno il testo su una riga e uno no** — «Accetto e sottoscrivo…» su `ui-elements-form
xs`, testo 320×**48**. Con `HUG` + un cap più largo di 320 quell'item tornerebbe a una riga e
sborderebbe: **il cancello si muoverebbe di −24 su quella banda**. *Il caso che vincola non è la
popolazione, è l'unico che va a capo.*

**Quindi il carrier è un asse sull'item**: `toggle-single` `width = fill | hug`, 16 → 32 varianti.
La mossa sicura è quella già documentata in `CLAUDE.md`: **rinominare** le 16 varianti esistenti
aggiungendo `width=fill` (rinominare NON cambia l'id, quindi le 68 istanze seguono e restano al
comportamento di oggi), poi **clonare** per il valore `hug`. ⚠ `clone()` perde i
`componentPropertyReferences` dei discendenti — qui `value` e `Focus Ring` — che vanno rimessi
**per nome di nodo**, mai per posizione, con la guardia `rimessi === attesi`. È un giro suo, col
suo cancello.


**Eseguita, cancello identico 4/4 su due corse.** Asse **`width = fill | hug`** su
`toggle-single-checkbox-radio` (`2054:1303`), 16 → **32 varianti**, più la variabile per modo
**`component/toggle-group/inline/item-max-width`** (354 · 634 · 854 · 860 = il contenitore meno i
36 dell'item).

⚠ **E il numero su cui avevo fondato il vincolo era sbagliato di sedici.** Avevo scritto «un solo
item stacked va a capo»: il censimento completo su *tutte* le istanze di `toggle-single` delle 204
bande dice **134 item, di cui 17 vanno a capo** — 16 su `form-privacy` (testi da 131 a 597
caratteri, contenitori 354 · 634 · 854 · 860) e uno su `ui-elements-form xs`, in un contenitore da
**320**. Il primo censimento guardava solo i `toggle-group` con `layout=stacked` e ne ha persi 16.
*La conclusione non cambia — un cap unico resta impossibile — ma la ragione sì: non è «l'unico che
va a capo», è che i contenitori vanno da 320 a 860 e un cap più largo del contenitore farebbe
sbordare il testo dall'item.*

| passo | esito |
|---|---|
| rinomina delle 16 varianti con `, width=fill` | asse aperto, **id invariati** (le 134 istanze seguono), chiavi `value#5154:0` e `Focus Ring#12064:5` intatte |
| 16 cloni `width=hug` | ⚠ il ri-aggancio dei `componentPropertyReferences` **per nome** ha sollevato: dentro l'item ci sono **due** nodi chiamati `text` (il FRAME e il TEXT), e `characters` è finito sul frame. La chiave che regge è **tipo + nome**, e la transazione ha annullato tutto — il verso giusto in cui fallire |
| cancello dopo l'asse | **identico 4/4**: le istanze esistenti sono rimaste `fill` |
| 32 item inline portati a `width=hug` | resa **96×28 e 129×28 identica** su tutte e quattro le bande, altezze dei frame invariate |
| cancello dopo i consumatori | **identico 4/4** — questa è la corsa che vale |

**Prova funzionale**: due item `hug` in un contenitore 896 pinnato a lg, etichetta da 149
caratteri → item **896×52**, **IMPILATI con dy 60**, sbordo **0**. Il kit dà 848×52 e **dy 60**:
stesso meccanismo e **lo stesso stacco alla cifra**. Prima: 232×172, sette righe, affiancati.

**Code Connect**: `width` **non si emette, di proposito** — nel kit la distinzione inline/stacked
la porta il *contenitore* (`.form-inline`), non l'item, e `<div class="form-check">` è identico
nei due casi. Dichiarato nel template (`cc-gate: property-non-letta-dichiarata`) e nella
descrizione del set; riga di snapshot rigenerata **dal Plugin API**, non scritta a mano; `tsc`
pulito e i due gate verdi.

#### 72z-γ · Eseguita il 18/09 — lo slot è uno solo, ma la PREMESSA era falsa

**Fatto**: `button-group` passa da **quattro** property slot a **una**, `Buttons`. La property dei
**328 consumatori** è stata **rinominata** (`editComponentProperty` conserva l'id → non si sono
svuotati); le altre nove varianti sono state convertite col metodo documentato **estrai → crea lo
slot omonimo → riappendi**, che fonde il nuovo slot nella property viva (`quanteButtons: 1`). Le
tre property rimaste orfane sono state cancellate: il set ha ora 4 property invece di 7.

⚠⚠ **E la premessa che giustificava γ è FALSA, misurata su un'istanza usa-e-getta**: con **una
sola** property, un bottone autorato **sparisce** passando da `inline` a `stacked` e **torna**
rimettendo `inline`. *Figma parcheggia il contenuto degli slot **per variante**, e il nome dello
slot non c'entra niente.* Quindi γ **non risolve** il problema per cui era stata decisa: chi cambia
`layout` deve comunque rifare i bottoni.

> **Il rimedio vero è un altro, e lo dice il kit**: `.btn-container` usa **float** con
> `margin-top: 8px` (`core.css:9885-9930`) e **non ha nessun modo colonna** — l'impilamento è
> *emergente dal wrap dei float*. Un solo layout `HORIZONTAL` + `WRAP` lo modellerebbe senza
> varianti da scambiare, e allora non ci sarebbe nessun contenuto da parcheggiare. Togliere
> l'asse `layout` (e forse `responsive`) è la correzione che γ avrebbe dovuto essere.

⚠ **E la conversione ha avuto un costo misurato, che il cancello ha trovato**: p0 **−166** e p1
**−2** su quattro schermate — `gamma` −52, `a03` −52, `b03` −52 a xs, `b01` −10 a xs e −2 a sm.
Causa: nel passaggio il secondo bottone **ereditato** è rimasto spento. Riacceso su tutte le
bande, il cancello è tornato **identico 4/4**.

⚠⚠ **Il censimento dei consumatori aveva mancato quelle quattro schermate DUE VOLTE, per due
ragioni diverse** — ed è la lezione del giro:

| | perché non le vedeva |
|---|---|
| primo censimento | `findAllWithCriteria` **non attraversa gli SLOT** (già scritto in `CLAUDE.md`, e ci sono ricascato) |
| secondo censimento | cercava `x.name === 'button-group'`, ma il layer si chiama **`btn-container`** — *il nome di un'istanza è il nome del LAYER, e il componente si risolve dalla main* |

Il censimento «328 consumatori, tutti sulla stessa variante» era quindi **falso in modo
rassicurante**: diceva che le nove varianti da convertire non avevano nessuno da perdere, e
invece ne avevano sette. *Un censimento che assolve è quello da rifare con un predicato
indipendente.*

**Code Connect**: il template componeva il nome dello slot a runtime
(`Buttons ${layout === 'stacked' ? …}`), che è una **lettura indiretta** — quindi nella lista dei
sei template che `check_template_props` **salta**, e nessun gate avrebbe visto i nomi morti:
`getSlot` avrebbe reso `undefined` e il gruppo sarebbe uscito vuoto. Ora legge `getSlot('Buttons')`,
costante, e il gate lo vede. `tsc` pulito, i due gate verdi.

#### 72z-sexies · Il censimento dei TESTI CHE NON POSSONO CRESCERE — 18/09

**Perché esiste.** Sei dei sette difetti trovati dallo stress a mano sono la stessa cosa detta in
modi diversi: **un testo che non può crescere** (α · λ · ι · κ), un contenitore che non va a capo
(β), un carrier che risolve sulla banda sbagliata (δ). Lo stress serviva a *scoprire* il predicato;
scoperto, si applica a tutta la libreria in una passata invece che componente per componente.

**Il predicato ha DUE firme, non una**, ed è la prima cosa che il censimento ha insegnato:

| | firma | chi l'ha prodotta |
|---|---|---|
| **A** | `layoutSizingHorizontal = FILL` **e** `textAutoResize ≠ HEIGHT` **e** non tronca → la larghezza gliela dà il genitore ma l'altezza non è derivata: il testo che va a capo viene **tagliato** | λ |
| **B** | `textAutoResize = WIDTH_AND_HEIGHT` dentro un antenato che **impone** la larghezza → **sfonda** invece di andare a capo | ι · κ |

**Perimetro e risultato: 267 owner, 1 616 TEXT, 17 page su 17.** La popolazione sana —
`FILL · HEIGHT`, cioè larghezza data e altezza derivata — è **1 074, il 66%**. I candidati sono
**11 firme, lo 0,7%**.

⚠ **E la firma B, così com'era, accusava 122 nodi su Display soli: il 15%, cioè descriveva sé
stessa.** Il termine che mancava è il **rapporto fra la larghezza del testo e quella del suo
contenitore** — su ι il testo riempiva l'89%, su κ l'87%: il primo carattere in più sfonda. Su
un'etichetta corta (`Currency`, `Cents`, `prezzo`) il rapporto è basso e `WIDTH_AND_HEIGHT` è il
modello. Con la soglia allo **0,7** i 122 diventano **2**, e la distribuzione dice che la soglia non
è arbitraria: sopra il 90% **nessuno**, fra 70 e 90 **due**, sotto **43**.

**I candidati, verificati KIT-SIDE uno per uno** — perché `NONE` non è di per sé un difetto, e α lo
aveva già dimostrato (dove il kit tronca, è la forma giusta):

| candidato | il kit | verdetto |
|---|---|---|
| `card-default_call · label` | **va a capo e il contenitore CRESCE**: 44 → 212 a lg, 44 → 128 a xs | 🔴 difetto, **non corretto** — v. sotto |
| `abstract-vol · Discount Info` | **va a capo**: 56 → 280 | ✅ **CORRETTO** |
| `square-control · Label` | va a capo **dentro una scatola che NON cresce** (il parent resta 195,38: la card ha aspect-ratio) | ✅ **assolto** — è lo stesso comportamento di `FILL·NONE` |
| `.button-group-chip-*` · label | **si allarga**, `white-space: nowrap` | ✅ **assolto** |
| `list-item · label` | ⚠ **misurato sulla family sbagliata** → rifatto: v. §72z-nonies | ✅ chiusa |

> **Il censimento propone, il kit decide — ed è questo che lo rende utile.** Due candidati su cinque
> sono stati **assolti dal kit**, e uno dei due (la chip al 100% di riempimento, il rapporto più alto
> di tutti) era il più sospetto della lista. *Un predicato che nessuna misura può smentire non sta
> cercando difetti: li sta dichiarando.*

**`abstract-vol` era un'incoerenza fra fratelli**: delle tre varianti con `Discount Info`, **due**
erano già `FILL/HEIGHT` e **una sola** (`breakpoint=xs`) era `HUG/WIDTH_AND_HEIGHT`. Allineata alle
sorelle, cancello identico.

⚠⚠ **`list-item`: ho misurato `.list-file-pdf`, che in Figma è `family=file` — e quella è già
`FILL/HEIGHT`.** Le due divergenti sono `family=inline` e `family=applfunction` (15 varianti su 17
sono sane). *Un selettore che trova un nodo plausibile è peggio di uno che non trova niente*: il kit
ha risposto «va a capo» su un elemento che **non è quello accusato**, e senza il controllo sulle
sorelle avrei corretto due varianti su una misura presa altrove. Da rifare con l'ancora giusta di
ognuna delle due family.

#### 72z-septies · `card-default_call`: il 15 era il `leadingTrim` — ✅ 18/09

Il difetto è vero e misurato: nel kit `a.callnumber-elem` **va a capo e fa crescere il contenitore**
(44 → 212 a lg); in Figma il TEXT è `FILL/FILL` + `textAutoResize: NONE` su **otto nodi** e non
cresce. Ma la correzione è stata **rimessa indietro**, e queste sono le tre cose che l'hanno fermata:

1. ⚠ **La prima scrittura non è attecchita, e la mia guardia non poteva vederlo.** `textAutoResize =
   'HEIGHT'` su un TEXT con `layoutSizingVertical: FILL` **torna a `NONE`**: o l'altezza la impone il
   layout, o la deriva il testo — sono mutuamente esclusivi. Non solleva. *E io me ne sono accorto
   solo alla rilettura in chiamata pulita, perché nel log avevo riletto `layoutSizingHorizontal` e
   non il campo che avevo scritto.* **La guardia deve rileggere IL CAMPO SCRITTO**, non uno accanto.
2. Con l'ordine giusto (`layoutSizingVertical = 'HUG'` prima, poi `ar`) la scrittura attecchisce —
   e la scatola esce **15**, con `absoluteRenderBounds` **17,74**: *non contiene il proprio
   inchiostro*. Non è geometria stantia: `absoluteBoundingBox` dice 15 anche dopo il ricalcolo fino
   alle foglie.
3. **Il 15 non si spiega.** I legami risolti nel contesto del nodo danno `fontSize 20`
   (`component/card/call/number/font-size`), `lineHeight 28`
   (`semantic/typography/body/line-height/large`), `weight 600`, e `getStyledTextSegments` conferma
   `fs=20 lh=28` sull'unico segmento. Un TEXT con interlinea 28 e altezza derivata deve essere alto
   28. **Non 15.**

> **Il `FILL` verticale stava mascherando una tipografia che non torna.** A riposo il TEXT rendeva
> 24 — il numero del kit — ma quel 24 non veniva dalla tipografia: veniva dallo **stiramento**
> imposto dalla riga, che l'icona del telefono tiene a 24. È la classe «due errori che si annullano»
> nella sua forma più difficile da vedere, perché *il valore giusto lo produceva il difetto*.

**Perché ho annullato invece di andare avanti**: la regola di questo file dice che quando una
correzione misurata peggiora — o qui, produce un numero che non so spiegare — il sospettato non è la
correzione ma ciò che quel totale stava compensando. Lo stato ripristinato è **esattamente** quello
di partenza (varianti 366 · 294 · 294 · 294, e il `36` della variante lg tornato al suo posto), e a
riposo rende il valore del kit. *Lasciare il file in uno stato che non so spiegare è peggio che
lasciarlo col difetto che so descrivere.*

**CHIUSA il 18/09 — il 15 era il `leadingTrim`, e la terza sorgente che sospettavo non c'era.**
Lo stile `.component/card/call/phone-number-link` porta **`leadingTrim: CAP_HEIGHT`**, ed è **l'unico
dei 118 stili di testo del file** ad avere un trim: con l'interlinea tagliata l'altezza derivata è
l'altezza delle maiuscole (≈15 per Inter Semi Bold a 20), non l'interlinea (28) — ed è anche il
motivo per cui l'inchiostro misurava 17,74. *Il rilevatore che l'ha trovato non è stato un carrier
in più: è l'incoerenza fra FRATELLI* — gli altri tre TEXT della stessa variante portano `NONE`, e
ognuno di loro è alto **esattamente** la propria interlinea (36→36, 28→28, 24→48 su due righe).

**E il numero del kit non è né 15 né 24: è 28.** `a.callnumber-elem` è un elemento **inline**, quindi
la sua `getBoundingClientRect().height` è la scatola inline del contenuto, non l'altezza della riga in
cui rende. L'altezza della riga la porta la **line box** del blocco, e si legge sul genitore:
`.cards-content py-2` misura **44 = 8 + 28 + 8** a *tutte e cinque* le larghezze sondate
(414 · 768 · 992 · 1200 · 1334). È lo stesso meccanismo già a verbale per il link di colonna del
footer, applicato a un altro elemento — e la prima volta l'avevo letto sul fratello invece che sul
bersaglio.

**Fatto**: `leadingTrim` → `NONE` sullo stile, con la ragione e le misure nella sua descrizione.
L'effetto è **esattamente uno**, e il censimento preventivo lo aveva predetto:

| consumatori | forma | effetto |
|---:|---|---|
| **32** | `ar=NONE`, `sv=FILL` (Pages 24, Display 8) | scatola **congelata**: non si muove, e il raster prima/dopo del set è **identico bit a bit** |
| **1** | Foundations, `WIDTH_AND_HEIGHT/HUG` | **15 → 28**, cioè la line box del kit |

> ⚠ **Il trim era inerte sui 32 e visibile sull'unica tavola che INSEGNA quello stile.** Il campione
> di Foundations mostrava da mesi il numero di telefono all'altezza delle maiuscole, 13px più corto
> della riga che documenta — e nessun cancello poteva vederlo, perché Foundations non è nelle 204
> bande. *Un difetto che vive solo dove il sistema si descrive non lo trova la misura di resa: lo
> trova il censimento del carrier.* La catena su Foundations è tutta `HUG`, quindi ha assorbito i 13
> senza sbordi; cancello **identico 4/4** dopo aver forzato il relayout su un consumatore.

**Resta aperto il pezzo STRUTTURALE, che è un'altra voce** (v. §72z-octies): il TEXT è ancora
`FILL/FILL` dentro una `row` `FIXED 40`, quindi un numero più lungo non manda a capo come nel kit
(`word-break: break-all`). E la misura di oggi ne scopre la causa: nella catena Figma il `py-2` di
`.cards-content` vale **2** (`col-fixed`, pad 2/0/2/0) e gli **8 mancanti** sono stati rimessi sul
frame dell'`<a>` (pad 8/0/8/0) — due errori che si annullano, totale 44 esatto e distribuzione
sbagliata. La forma fedele è padding **8/8 su `col-fixed`**, **0 sull'`<a>`**, label a `HUG` +
`textAutoResize: HEIGHT` → 28: `8 + 28 + 8 = 44`, cioè a totale invariato. Da fare in un giro suo,
perché tocca quattro varianti e va misurata sui consumatori.

#### 72z-octies · `form-row` a xs: l'impilamento del kit NON è una soglia di larghezza — ✅ chiusa (le 38 `form-row` del file di stress legate dopo la pulizia dei pin di `panel`: DIARIO, tabella dei token)

**Segnalato dall'utente su una resa**: nella banda tradotta a xs i campi restavano affiancati, con le
etichette troncate e «Provincia di nascita» sovrapposta a «Comune di nascita».

Il frame è `05.02 — E · TRADOTTA a xs` (`11144:2826`): le tre `form-row` erano rimaste
`breakpoint=sm-md-lg`, due colonne da **131** in un pannello da 286. Commutate a `xs`, le tre righe
passano a 184 · 204 · 214,19 e il frame a **1975,19** (+276), slot integri (2 figli prima, 2 dopo).

⚠ **Prima di commutarle ho quasi tolto l'asse.** `CLAUDE.md` dice dall'08/08 che impilare cambiando
`layoutMode` a `VERTICAL` è *«un trucco per banda, che si rompe al primo cambio di larghezza»*, e
`breakpoint=xs` di `form-row` è **esattamente** un `layoutMode: VERTICAL`. La misura del kit dice che
qui quel corollario **non si applica**, e lo dice con due numeri che stanno nel verso opposto a quello
che serve a una soglia (`tools/gate/…`, `form-01.shtml`, `.main-pills .row > .col-sm-6`):

| riga | `col-sm-6` | affiancate |
|---:|---:|---|
| 920 (lg 1334 · 1200) | 460 | sì |
| 914 (md 992) | 457 | sì |
| **694** (sm 768) | **347** | **sì** |
| **767** | 767 | **no** |
| 414 | 414 | no |

**A 767 la riga è più LARGA che a sm e i campi si impilano lo stesso.** Nessun `minWidth` può
riprodurlo: servirebbe una soglia che impila a 767 e non impila a 694, e l'intervallo è vuoto —
perché nel kit l'impilamento non è una soglia, è la **classe di breakpoint** (`col-xs-12 col-sm-6`),
che in Figma è la banda e la banda non si legge dalla larghezza del contenitore. *L'asse `breakpoint`
di `form-row` è quindi il carrier giusto, e il corollario dell'08/08 vale per le righe il cui
impilamento È una soglia — non per queste.* È la §4 letta bene: a decidere il carrier è chi porta
già quella distinzione, e qui il kit la porta con una media query.

**Due difetti trovati di passaggio dal censimento dei 38 consumatori** (`Column 2` in override `HUG`
dove la main dice `FILL`): i tre della banda xs, e **due già sbagliati a lg** su `16.01.02`, dove la
seconda colonna era **96** invece di 411 in una riga da 846. Corretti tutti e cinque, zero residui
alla rilettura in chiamata pulita, nessuno sbordo.

⚠⚠ **E il legame automatico NON si è potuto posare: il pin più VICINO vince.** §72z-δ aveva chiuso
dichiarando che su `form-row` il legame della property alla STRING per modo *«funziona da subito, e
va messo nelle ricomposizioni»*. Posandolo sui 38 consumatori, la guardia ha sollevato: il frame xs
tornava da 1975,19 a **1699,19**, cioè le tre righe risolvevano `sm-md-lg` dentro un frame pinnato a
`xs`. La causa sono **51 pin interni** nel file di stress — ogni istanza di `panel` porta un
`explicitVariableModes` proprio, e nella banda tradotta quel pin è rimasto a `lg` perché il frame è
stato clonato da un DP. *§72z-δ aveva scritto «un modo esplicito sulla MAIN pinna ogni sua istanza»;
la regola generale è più larga e più semplice — **fra il frame e il nodo vince il pin più vicino**, e
un'istanza pinnata è un pin come un altro.* La transazione ha annullato tutto, quindi il file resta
nello stato buono (varianti `xs` scritte a mano). Per chiudere: ripulire i pin di `panel` nelle
ricomposizioni, poi riposare il legame.

**✅ CHIUSA il 24/09 (giro 413)**: con i pin di `panel` tolti (§72z-decies) il legame regge — posato sulle 38
`form-row` del file di stress, tutte già sul valore che il token risolve nel loro frame; cancello per nodo
verde, riletto in chiamata pulita.

⚠ E una curiosità da non prendere per un difetto: la **stessa** collection
(key `bccb1bb1d19e65b9c7dd204e6a5a41c4f09bce69`) si legge **`Layout`** negli `explicitVariableModes`
dei frame e **`Responsive`** risolvendola dalle variabili. Avevo concluso che fossero due librerie
diverse e che il legame non potesse funzionare: falso, ed è la key ad averlo detto. *Due nomi per lo
stesso oggetto sono una didascalia che diverge, non due oggetti.*

#### 72z-decies · Il pannello a xs: `tone` sbagliato su 21 istanze, e un `:not()` letto a metà — ✅ 18/09

**Segnalato dall'utente su una resa**: *«ma sbaglio o su xs non si dovrebbero vedere i bordi del
pannello?»* — e aveva ragione, per una ragione che il file non aveva mai scritto.

`core.css:13349` è scritta `.main-pills:not(.main-pills-basic, .main-pills-xs-basic)`, quindi a xs
**ci sono due rese** e a sceglierle è la classe. Misurato sul DOM a 414 e a 1334:

| classe | 414 | 1334 |
|---|---|---|
| `.main-pills` nuda | bianco, bordo **1px `#e2e2e6`**, ombra none, wrap 16 | bianco, `#f3f3f3`, ombra, wrap 24 |
| `.main-pills-xs-basic` | **trasparente, bordo 0, ombra none**, wrap **`16/0/16/0`** | identica a sopra |
| `.main-pills-basic` | trasparente, bordo 0, wrap 0 | **trasparente anche a lg** |

Le popolazioni sul kit: **36 `basic`**, **6 `xs-basic`** — e quei sei sono *tutti e quattro* i form
del funnel generico (`form-01`, `form-02`, `form-privacy`, `form-esito-01`), cioè esattamente le
schermate che le ricomposizioni modellano.

**Il componente ce l'aveva già**: `panel` ha `tone=xs-basic` coi propri token per modo —
`component/panel/xs-basic/padding-x → 0`, `/border-width → 0`, `/surface → trasparente` a xs, e i
valori di `default` da sm. Il difetto era nella **composizione**: 21 istanze su 24 portavano
`tone=default` (le 3 `accent` sono `.main-pills-clear.bg-cyan` e restano). Commutate; a lg nessuna
si muove, perché da sm i due tone rendono identici.

⚠ **E c'era un secondo strato sotto**: **24 istanze su 24** portavano un `explicitVariableModes`
proprio, e nel frame tradotto era rimasto a `lg` dentro un frame `xs` — cioè anche col tone giusto
avrebbe dipinto la card. Tolti tutti: ora ogni pannello segue la banda del frame che lo ospita. È
la stessa regola di §72z-octies vista dal lato della resa invece che del legame.

Dopo, in chiamata pulita: i due pannelli xs rendono **fondo assente, spessore 0, `Content` largo
quanto il pannello** (336 su 336), e i 21 a lg restano `#ffffff` / `#f3f3f3` / ombra / contenuto 896.

> ⚠ **E la descrizione del set dichiarava il comportamento giusto senza eseguirlo**: diceva
> *«tone=default → .main-pills … **più .main-pills-xs-basic a xs**»*, mentre i token di `default`
> sono `component/card/default/panel-padding`, `stroke/default` e `color/display/surface/default`,
> cioè costanti. È la §7 dal rovescio: *chi leggeva la descrizione trovava la ragione e non andava a
> guardare il carrier* — ed è per questo che 21 istanze hanno tenuto il tone sbagliato senza che
> nessun censimento lo dicesse. Riscritta con le due rese misurate.

#### 72z-undecies · Stress «senza detach»: il campo di testo — ✅ tutte le voci chiuse (giri 415-416, 24/09)

**Direttiva dell'utente**: *«deve poter esser fatto di tutto senza dover detachare il componente»*.

**Il rilevatore**: Figma marca ogni frame nato da uno stacco con `detachedInfo`. Nel file VOL le 17
page dei colleghi hanno **zero istanze** e il **36-40%** dei frame staccati — le schermate originali
sono interamente staccate. Le **22 ricomposizioni** dello stress test ne hanno **zero**, slot compresi.
⚠ Il confronto «frame staccato contro main di oggi» **non dice perché** hanno staccato: dei 58 stacchi
della tavola 05.01 solo 6 sono principali (gli altri sono istanze annidate che si staccano insieme),
due chiavi non risolvono più, e le differenze che escono sono l'evoluzione della libreria dopo lo
stacco. *Un diff contro la main di oggi misura la storia della libreria, non il bisogno di chi ha
staccato.*

**Il metodo che regge parte dal kit**: `tools/gate/sonda_varianza_form.mjs` censisce le forme che un
`.form-group` assume sul DOM — **53 firme su 51 pagine**, zero saltate — e ogni forma è una cosa che
chi compone deve ottenere dal pannello. Contro le property di `text-field`:

| forma del kit | esempio | prima | ora |
|---|---|---|---|
| addon **prima**, testo | `+39` · `€` | `has-prefix`, ma il TIPO stava in un'istanza annidata non esposta | l'atom è **esposto**: `type` sul pannello |
| addon **dopo**, testo | `€` di «Importo parziale 1» | **impossibile senza staccare** | **`has-suffix`** (stesso atom, `monetary`) |
| prima + centesimi | «Importo parziale 2» | sì | sì |
| addon dopo, icona / bottone | occhio, calendario, `005a-info-m` | `has-trailing-icon` + `Icon Type` | invariato |
| stati, disabilitato, aiuto | | sì | sì |

Misurato su istanze usa-e-getta a 533, **solo dal pannello**: `+39` 47 (kit 46,53), `€` dopo 27 (26,64),
`€` prima 27 + campo 445 + centesimi 61 (kit 26,64 · 446,36 · 60). Tutti i residui sotto il pixel hanno
la causa scritta (scatola del TEXT arrotondata all'intero).

**Due difetti trovati di passaggio**:
1. **incoerenza fra sorelle**: nelle due varianti `state=disabled` il prefisso restava `state=enabled`, cioè
   dipinto attivo su un campo spento. Il kit (`input-group-addon-disabled`) dà `#909194` e filo tratteggiato
   `#c6c6c9`: esattamente la variante disabilitata dell'atom. **8 consumatori** sulle Pages ora sono più fedeli;
2. le tre varianti disabilitate dell'atom dipingevano **un filo loro** sotto quello del campo (`4,4` sopra
   `6,4`): tolto, come le abilitate — **22 pixel cambiati, tutti sulla riga del tratteggio**, il resto identico.

⚠ **Falso positivo della sonda, e va scritto**: «select con prefisso» era un campo di testo il cui addon è
un **selettore di prefisso** (`.input-group-addon-prefix`) — la sonda prendeva il primo `<select>` del gruppo
per il controllo. Lo copre già `type=phone-choice`.

**Restano aperti, con la misura**:
- ~~**centesimi 61 contro 60**~~ — ✅ **chiusa il 24/09 (giro 415)**: la causa era di modello. Il kit dà
  `min-width: 2.25rem` + `text-align: center` su un `<input>` (`core.css:5226-5229`), cioè un box da 36 che
  non dipende dal valore; Figma aveva un TEXT fisso da 21 fra due padding da 8. Ora il box è `FIXED` 36 col
  testo centrato: 60 a ogni valore, 12 istanze sulle Pages 61 → 60;
- ~~**`phone-choice` 94 contro 91,59**~~ — ✅ **chiusa il 24/09 (giro 415)**: il padding passa dal frame
  `prefix` all'atom per tipo (`phone`/`monetary` 8/8, `phone-choice` 8/4), frame `suffix` azzerato di
  conseguenza; 224 riflessioni del prefisso sulle Pages identiche;
- ~~**il colore dell'addon**~~ — ✅ **chiusa il 24/09 (giro 416)**, e la misura ha detto più di quanto chiedeva la
  voce: i colori sono **tre**, decisi dal contesto. A riposo `#555555` (il default di Bootstrap, che `core.css` non
  ristila: 13+1+2 addon su `ui-elements-form` e tutti quelli di form-01, vol-01, bacheca, conti e login); con un
  feedback `color: inherit` → `#1a1c1e` (`core.css:5012-5017`); disabilitato `#909194`. Il selettore di
  `phone-choice` è un `.form-control` e resta `#1a1c1e`; la virgola dei centesimi è il `::before` dell'addon e
  eredita `#555555` (in Figma era `#5d5e61`, un terzo grigio). Nuovi `color/gray/addon` (primitivo) e
  `input/addon/color` (Component); l'atom ha un valore d'asse in più, `state=feedback`, che le nove varianti con
  feedback di `text-field` accendono da sole. ⚠ Il colore NON poteva stare in un override sulla main: su
  un'istanza usa-e-getta, cambiando il `type` del prefisso l'override spariva e il simbolo tornava grigio.

Template Code Connect allineato (`has-suffix`, suffisso dopo l'input, divergenza 4 chiusa); fotografia
`scratchpad/component-props.json` aggiornata su tre voci che il 18/09 non conosceva. Cancello identico 4/4
dopo relayout forzato.

#### 72z-duodecies · Stress «senza detach»: la cardinalità fissa, e l'unico set che la sbagliava — ✅ chiusa (bande di cerca-mappa il 24/09; le tre forme dichiarate)

**La domanda giusta non è «che cosa si può cambiare», è «che cosa NON si può».** Senza staccare, Figma lascia
cambiare testi, varianti, property, istanze annidate (swap), e **nascondere** figli. Non lascia **aggiungere,
togliere o riordinare** figli fuori da uno SLOT. Quindi l'unico bisogno di stacco che un componente crea da sé è
la **cardinalità fissa**: un set con N figli ripetuti va bene solo se N è almeno il massimo che il kit rende —
il resto si ottiene nascondendo.

**Il censimento**, sui due lati:
- **file**: 19 set pubblici su 207 hanno figli ripetuti non-slot;
- **kit**: `tools/gate/sonda_cardinalita.mjs` (51 pagine a 1334, zero saltate, → `scratchpad/detach/cardinalita.json`)
  misura il massimo per contenitore.

| famiglia | massimo nel kit | Figma | |
|---|---:|---:|---|
| `social-bar` | 5 | 5 | ok |
| `fedbar-nav` | 5 (4 testi + logo TG Poste) | 4 + logo | ok |
| azioni della navbar | 3 | 3 | ok |
| OTP | 8 | 8 | ok |
| `list-check` nell'accordion, lista `bg-config` | 2 | ≥ 2 | ok |
| `panel-cards-comparison` (offerte · lista) | 2 · 5 | ≥ | ok |
| `steps` · paginazione | 4/6 · 5 | 6 · 7 | ok (si nasconde) |
| **chip** (`.container-switch`) | **9** (cerca-mappa) | **5, in un FRAME** | **stacco obbligato** |

**Il riscontro nelle Pages lo conferma**: le bande di `cerca-mappa` non usano `button-group-chip` ma **nove istanze
sciolte** dell'atom `.button-group-chip-single`, e `cerca-mappa-risultati` tre di `-multiple`. Chi le ha composte
non poteva fare altrimenti — e poteva farlo solo perché era un atom non pubblicato ma raggiungibile *dentro questo
file*: da libreria non ci sarebbe riuscito.

**Fatto**:
1. `row` di `button-group-chip` (9187:14817) → **SLOT `Items#23236:1`** su entrambe le varianti, con la ricetta
   «estrai, `createSlot` omonimo, riappendi» (una property sola, id delle varianti conservati, 529×51 invariato).
   Provato su un'istanza usa-e-getta con le **9 chip** di cerca-mappa: entrano, nessuno stacco;
2. la radice **ritaglia** (`clipsContent`): lo slot hugga 1222 dentro 529 e le chip uscivano dal bordo. Nel kit
   la riga **scorre** — `.scroll-content-x > ul { overflow-x: auto; flex-wrap: nowrap }` (`core.css:632`) — quindi
   il disegno a riposo è la parte che sta nella larghezza. Dichiarato nella descrizione del set (§7);
3. le due chip passano da **atom a building block** (`button-group-chip-single`, `-multiple`, senza punto): sono
   figli diretti di uno SLOT, quindi chi compone le usa — e da un'altra libreria un atom non si inserisce. Blocco,
   pill, titolo e colori del cartiglio (`tier/atom/*` → `tier/internal/*`) riallineati; `// component=` e
   `scratchpad/cc/nomi-set.txt` aggiornati, `check_template_names` a 0;
4. template `button-group-chip.figma.ts`: emette **tutte** le chip (il tetto a quattro era la cardinalità fissa),
   ognuna nel suo `<li class="mb-2">`, e il contenitore porta `scroll-content-x` perché ora il disegno ritaglia;
   fotografia `component-props.json` con `Items`. `tsc` pulito, i cinque gate a zero.

Cancello identico 4/4 dopo relayout forzato su un consumatore.

**Resta aperto**:
- ~~**le bande di `cerca-mappa` e `cerca-mappa-risultati` composte a mano**~~ — ✅ **chiusa il 24/09 (giro 416)**. Le
  sfumature sono della **fascia**: sono pseudo-elementi di `.slick-scroll-filter`, che avvolge il gruppo, e il
  `::before` si posiziona sul `.content-filter-button` (`left: 6.875rem`), che è un fratello del gruppo — e in Figma
  stavano già lì, sorelle della riga. Le 8 bande hanno ora un'istanza di `button-group-chip` con le 9 (o 3) chip
  nello slot `Items`, pose identiche alla fotografia su 8 bande su 8; lo slot porta `3/0/3/0`
  (`.slick-slider .slick-list`, `cerca.css:43`) invece dell'8 del gruppo. Di passaggio, due difetti della fascia:
  (1) la fila stava **12px a destra a tutte le bande** perché la colonna del kit è `p-0` (prende il box, non il
  contenuto): ora la colonna è `FIXED` al box — nuovo `tech/grid/width/container/recipe/xs-12-md-10`, gemello
  della ricetta di contenuto — centrata dalla riga e sbordante di 12 per lato, e rende 10 · 62 · 110,5 · 115 contro
  10 · 62 · 110,33 · 115 del kit (a xs, dove il box è fluido, 414: scelta dichiarata); (2) a xs la riga di
  `cerca-mappa-risultati` era `FIXED` 277 in una banda da 414 e sbordava: ora è 277 per costruzione;
- **le tre forme del kit** (`scroll-content-x` con `ul`, senza — che va a capo —, e label dirette dentro slick)
  non hanno una property che le distingua. Si differenziano solo quando le chip non stanno nella larghezza, e in
  produzione la forma che va a capo ha sempre poche chip: nessun asse finché un consumatore non lo chiede.

#### 72z-terdecies · Stress «senza detach»: le icone NON chiedono uno slot, chiedono di essere raggiungibili — ✅ 23/09

**Domanda dell'utente**: *«mettere slot intorno alle icone: se non è in library, devi staccare»*.

**Misurato in sandbox (text-field, `Icon Type`), riletto in chiamata pulita**: la property INSTANCE_SWAP accetta
un componente **locale, fuori dai `preferredValues`**, e l'istanza resta istanza (`detachedInfo` assente). Con un
componente 40×40 la scatola dell'icona resta **24×24 FIXED**. Quindi un'icona che manca in library **non obbliga a
staccare**: la si fa componente nel file di chi compone (o si prende l'equivalente, regola del 16/08) e si scambia.

**Perché uno slot sarebbe peggio**: perde la scatola del kit (lo slot hugga il contenuto, e vuoto rende 100×100),
perde il legame Code Connect (`Icon Type` → nome dell'icona), e **invita a incollare SVG**, cioè esattamente ciò che
la regola non negoziabile «icone dalla library come istanze remote» vieta. Lo slot resta il carrier giusto solo dove
il kit mette in quel punto contenuti **eterogenei** (icona *o* illustrazione *o* immagine), come `panel › Media`.

**Il difetto vero è un altro, e il censimento lo ha misurato** (13 page di libreria, 84 set pubblici con icone;
conteggi per variante, non per posizione): **1275** icone remote, di cui **166** scambiabili dal pannello, **435**
legate alla property di un'istanza annidata **non esposta**, **674** solo scendendo nei livelli. Non è uno stacco, è
**reperibilità**. ⚠ E il numero non è una lista di lavoro (classe 1): dentro ci sono le icone che il kit **non
cambia mai** — la freccia del `select`, il `+`/`−` dell'accordion, la X del `modal`, le frecce dei caroselli — per le
quali non esporre nulla è la forma giusta.

**Il lato kit** (`tools/gate/sonda_varianza_icone.mjs`, 51 pagine × 1334 e 414, zero saltate, →
`scratchpad/detach/varianza-icone.json`): per ogni icona dello sprite o dell'iconset resa sul DOM, la **posizione**
(prime tre classi significative degli antenati + ruolo bottone/link) e quante icone **diverse** ci compaiono.
**1828 icone in 102 posizioni: 77 hanno sempre la stessa icona**, cioè sono arredo. ⚠ Perimetro dichiarato: le icone
disegnate da CSS (`list-check`, `list-file`, frecce slick) non sono elementi e la sonda non le vede — le conosce
`sonda_pseudo.mjs`, e sono tutte arredo di famiglia. ⚠ E `042a-panorama-m` **è il segnaposto del kit**: dove compare
accanto a un'altra icona (`form-searchbar` su una pagina, il secondo bottone dell'IBAN su `conti`) non è una
variazione vera.

Le 25 posizioni variabili, raggruppate per famiglia e incrociate col file:

| posizione nel kit | icone | Figma | esito |
|---|---:|---|---|
| `.panel-cards-service .panel-heading` (tonda gialla) | 6 | `card-service` · property `icon` | già scambiabile |
| `.input-group-addon` | 4 | `text-field` · `Icon Type` + atom esposto (giro 408) | già scambiabile |
| `.switch .lever` (chip con icona) | 4 | `button-group-chip-single` / `-multiple` | **fatto: `Icon Type`** (4 + 2 nodi) |
| `.box-frame .picture-wrap` | 2 (info · calendario) | `box-message-frame` | **fatto: `Icon Type`** (8 nodi) |
| `.box-yellow .picture-wrap` | 2 (volto · info) | `box-message-head-my-poste` | **fatto: `Icon Type`** (2 nodi) |
| `.default-nav-tabs` | 2 | `tab-tab-item` · `Icon Type`, dentro lo slot `Items` | già scambiabile |
| `.list-unstyled` nelle card | 3 | `list-item` · `Icon Type` | già scambiabile |
| bottoni nei contenitori (`main-pills`, `tab-pane`, `content-wrap`, IBAN di `conti`) | 2-3 | bottoni **composti** negli slot o in banda | già scambiabili |
| bottoni **dentro** un componente (footer di card e box, `abstract-advantage`, `tile`) | **1** | annidati | arredo: sempre `001b-arrow-forward` |
| `social-bar`, `fedbar`, navbar | 1 per voce | liste fisse | arredo |

**Risultato**: delle 1275 icone del censimento Figma, quelle che il kit fa variare e che il pannello non raggiungeva
erano in **quattro set**, ora con `Icon Type` legata a ogni variante (merge dei riferimenti). ⚠ **Nessuno scambio
perso**: gli 8 consumatori di `box-message-frame` che avevano già il calendario lo conservano, e la property ora lo
riporta (72 istanze lette: 64 info + 8 calendario, zero divergenze; 12 + 184 + 125 sugli altri tre set, idem).
Template `box-message-frame` e `box-message-head-my-poste` passati da `findConnectedInstance('icon-<nome fisso>')`
a `getInstanceSwap('Icon Type')`: il primo sul `type=V` cercava un calendario che in Figma non c'è ed emetteva
l'icona vuota. Fotografia delle property aggiornata, cinque gate a zero, cancello identico 4/4 dopo relayout forzato.

**Preferiti (23/09, su richiesta dell'utente): FATTO.** Le 16 property di scambio d'icona hanno ora i
`preferredValues` misurati sul kit — per ogni property le icone che il kit mette nelle posizioni che quella property
modella, ordinate per numero di pagine e poi di occorrenze, senza il segnaposto `042a-panorama-m` e senza l'arredo di
header, fedbar e social bar (liste in `scratchpad/detach/preferiti-icone.json`):

| property | icone |
|---|---|
| `button-solid` · `button-default` · `button-icon` | 12: freccia avanti, cerca, più, scarica, inventario, occhio chiuso, condividi, chiudi, info, cestino, mappa, freccia indietro |
| `link` · `title-link` · `link-icon` | 7: freccia avanti, telefono, spunta, occhio, orologio, mappa, cestino |
| `link-lever` · le due chip | 4: redeem, spedizione, volto, salvadanaio |
| `card-service` | 6: portafoglio, carta, persona, sim, salvadanaio, spedizione |
| `text-field` | 6: occhio, info, cartella, calendario, occhio chiuso, posizione |
| `navbar-object` | 6: cerca, menu, aiuto, chiudi, notifiche, freccia indietro |
| `list-item` · `box-message-frame` · `box-message-head-my-poste` · `tab-tab-item` | 3 · 2 · 2 · 1 |

I preferiti che c'erano (`button-icon` 2, `list-item` 1, `text-field` 1) sono **conservati in coda**. Chiavi delle
property invariate (Code Connect e fotografia non si muovono), 32 key distinte tutte importabili. ⚠ Esclusi di
proposito: le 8 property che scambiano **illustrazioni** (card, caroselli, logo della carta: è un altro vocabolario),
`list-content-item` (il pallino, non un'icona del kit) e `box-message-rack-custom`, perché nel `box-rack` del kit
l'icona del box compare solo come segnaposto.

**Preferiti delle ILLUSTRAZIONI (24/09): FATTO.** Le 8 property che scambiano illustrazioni hanno i
`preferredValues` misurati sul DOM con `tools/gate/sonda_varianza_illustrazioni.mjs` (gemella di quella delle icone,
51 pagine × 2 larghezze, zero saltate, → `scratchpad/detach/varianza-illustrazioni.json`; liste in
`preferiti-illustrazioni.json`). ⚠ **Due carrier nel kit, non uno**: `<img>` *e* `background-image` — l'illustrazione di
`.panel-cards-default-icon` sta **inline sullo `.cards-wrap`** come sfondo, e la prima corsa, sulle sole `<img>`, non
vedeva né quella famiglia né i `keybtn` del carosello servizi, cioè i due consumatori più numerosi. *Una sonda che non
trova la famiglia più usata non dice che la famiglia non c'è: dice che il carrier è un altro.*

| property | preferiti, in ordine d'uso |
|---|---|
| `card-default_icon` · `Icon Type` | document, chiamaci, scrivici, vieni in posta, chatta |
| `carousel-services-item` · `Icon` | risparmio, document, sim, postepay (+1 già presente) |
| `card-reactive_icon` · `Image Type` | lettera, raccomandata |
| `card-default_call` · `Image Type` | assistenza-01, online |
| `box-message-rack-payment-card` · `Logo` | mastercard, bancoposta, PagaPp, postepay evolution |
| `card-bg-default` · `Flush Image Type` / `Image Type` | ico-flush-ufficio-postale / ico-cloud-scrivi |
| `card-wizard` · `Image Type` | risparmia-tempo |

Tutti componenti della page `Image assets` (secondo gradino della cascata), segnaposto esclusi. 20 key, tutte
risolvibili.

**Corretto al merge del 24/09 — i loghi NON mancavano.** Questa voce diceva che `payments-visa`, `-visa-electron`,
`-vpay` e `-maestro` non stavano «né in library né in `Image assets`»: stanno nella library illustrazioni come
**`Carte/Circuiti`** (page `Illustrazioni APP`), e `SEGNALAZIONE-LIBRARY.md` §16 lo registrava dal 06/09. ⚠ La ricerca
guardava i componenti **del file**, e una library che il file non ha ancora importato non ci compare: *un «non
trovato» nel file non è un «non esiste» nella library.* Aggiunti in coda ai preferiti del `Logo` (8 in tutto);
Mastercard resta la copia di `Image assets`, perché quella della library non scala col riquadro (§16).

~~**Aperto, e ora è uno solo**: `ico-generic-patrimonio`~~ — ✅ **chiusa il 24/09 (giro 416)**. Il disegno del kit è
una moneta gialla con l'euro, 25×25; fra i cinque candidati della library il più vicino è **`Patrimonio e
Rendimenti`** (la stessa moneta dentro un anello). In `box-message-rack-custom` c'era un rettangolo col **PNG del kit
incollato** come fill IMAGE, spento, e al suo posto si vedeva `076a-description`, che nel `.box-rack.box-cyan` del kit
non compare mai (la demo e `myposte/index` portano sempre la moneta). Ora l'equivalente remoto sta nella scatola del
kit, è il default di `Icon Type` (id della property conservato) e ha il nome `ico-generic-patrimonio → Patrimonio e
Rendimenti (equivalente di libreria)`; icona e rettangolo tolti. La richiesta dell'asset vero è
`SEGNALAZIONE-LIBRARY.md` §20.

#### 72z-nonies · Le due family divergenti di `list-item`: DICHIARATE, non uniformate — ✅ 18/09

La coda lasciata aperta da §72z-sexies. Le divergenti sono `family=inline` e `family=applfunction`
(`HUG/HUG` con il TEXT a `WIDTH_AND_HEIGHT`) contro le altre **15 su 17** (`FIXED/HUG` col Label a
`FILL/HEIGHT`). Misurato sul DOM, non letto nel CSS:

| family | ancora | allungando l'etichetta |
|---|---|---|
| `inline` | `.list-inline-basic li` — `white-space: nowrap` in un `ul` reso `display: flex` (`core.css:10788`) | **SI ALLARGA** 79,97 → 536,36, identico a 1334 e a 414 |
| `applfunction` | `.list-applfunction li` — `float: left` con dentro un `.btn` (`core.css:10811-10819`) | il bottone **hugga** la propria etichetta |

Le altre 15 modellano un `li` di blocco, che prende la riga e manda il testo a capo. **Non è un
difetto: è la stessa famiglia con due ancore diverse**, ed è la gemella della regola «prima di fondere
due set si confrontano le SCATOLE». Dichiarato nella descrizione del set, perché senza la riga il
prossimo censimento dei sizing le uniforma alle sorelle — §7.

#### 72z-quinquies · `abstract-registrazione-prelogin`: le larghezze di vetrina, e due morsetti da guardare — ✅ chiusa il 28/09

> ✅ **Ri-misurata il 28/09 sui consumatori (REST, 16 bande)**: i due morsetti sono **legati** — `maxWidth` della
> variante a `tech/viewport/max-width`, `min`/`maxWidth` del `container` a `tech/container/*` — e il «767» era la loro
> lettura al modo di default della main (xs). Sulle bande il `container` rende **744 · 964 · 1164** a x 12 · 30 · 138,
> come il kit. L'unica istanza fuori posto (`form-esito-01` sm, container a x 0) è **nascosta**, come l'abstract del kit
> (`hidden-sm hidden-xs`): non rende. Di passaggio riportata a `FILL` e al nome di oggi (`abstract-funnel`).

**Fatto**: le quattro varianti avevano larghezze di vetrina **incoerenti coi fratelli**, e
`breakpoint=lg` era largo **414** — la larghezza di *xs*. Il rilevatore è la coerenza fra fratelli,
misurata su tutti i set con asse `breakpoint`:

| set | xs | sm | md | lg |
|---|---:|---:|---:|---:|
| `abstract-login` · `abstract-logo` | 360 | 768 | 992 | 1200 |
| `abstract-default` · `abstract_my-poste` | 360 | 768 | 998 | 1200 |
| `modal` | 732 | 768 | 992 | 1200 |
| **`abstract-registrazione-prelogin`** (prima) | **767** | **767** | **1199** | **414** |

Cinque abstract su sei hanno la stessa forma: **non è «una scelta di design»** come su `modal`, è
l'unico fuori. Allineato a `360 · 768 · 992 · 1200` con `resize()` — l'altezza di `xs` sale da 182 a
**266** perché il testo riflue, che è la vetrina e non i consumatori (tutti `FILL`). Cancello
identico 4/4, verificato dopo un relayout forzato.

**Le anteprime per banda non servono** — era la voce aperta da δ, e il ri-censimento la chiude: quelle
esistono per l'`header`, che è una famiglia **unica pilotata dai modi** e senza asse; qui l'asse
`breakpoint` c'è, quindi le quattro bande sono già affiancate in vetrina.

🟡 **Due voci nuove, misurate e NON toccate** (un morsetto si toglie solo se è inerte sulla main,
inerte su ogni istanza viva **e** senza ancora — e il secondo termine qui costa un censimento che va
in timeout):

| # | misura |
|---|---|
| a | `breakpoint=sm` porta **`maxWidth: 767`**, cioè il tetto della banda **xs** su una variante sm: è il morsetto che ha impedito al `resize()` di arrivare a 768, e la variante è rimasta a 767. Il delta è 1px con la causa scritta, quindi chiuso come tolleranza — ma il *cap* è sbagliato di banda |
| b | il `container` dentro tutte e quattro le varianti ha **`min 336, max 767`**: a md e lg resta quindi **767** dove il kit dà **964** e **1164**. ⚠ È un difetto di **sola larghezza**, quindi nessun cancello di altezza può vederlo — la classe dichiarata in `CLAUDE.md`. Da chiudere misurando i consumatori, non la main |

#### 72z-γ-bis · L'asse `layout` HA un'ancora — γ CHIUSA come «non da fare», 18/09

⚠⚠ **La proposta di γ era falsa in tutti e due i suoi pezzi, e la misura la chiude.** §72z-γ diceva:
*«`.btn-container` usa float con `margin-top: 8` e non ha nessun modo colonna, quindi l'impilamento
è emergente dal wrap dei float; un solo layout `HORIZONTAL + WRAP` lo modellerebbe senza varianti da
scambiare»*. Misurato sul DOM il 18/09:

1. **I bottoni non sono float.** Su `gamma`, `a03`, `b03` e `b01` sono `inline-flex` dentro **un
   wrapper per bottone**: `<span class="block-xs">`. E `.block-xs` è
   `display: block !important` dentro `@media (max-width: 767px)` (`core.css:2436-2451`), presente in
   **17 file** del kit. L'impilamento a xs è **dichiarato**, non emergente.
2. **La prova che discrimina**: su `gamma` a xs i due bottoni sommano **274,66** in un contenitore di
   **390** — *ci starebbero in riga* — e il kit **li impila lo stesso**. Un modello a solo wrap li
   avrebbe affiancati.

> **Un «modo colonna» può esistere su un elemento che non è quello che stai guardando.** Cercavo la
> colonna sul `.btn-container` e non c'era; stava su un `<span>` in mezzo, che il CSS del contenitore
> non nomina. *Prima di dichiarare che un meccanismo non esiste, si guarda il markup reso — non la
> regola della classe che dà il nome al componente.*

**Il raggio d'azione, ri-misurato**: **436 consumatori** sulle 204 bande (non 328: quel numero veniva
da un censimento già dichiarato falso due volte). Di questi, `layout=stacked` ne ha **cinque** —
`gamma` xs, `a03` xs, `b03` xs, `b01` xs, `b01` sm — e **tre ci starebbero in riga**, cioè sono
esattamente i casi che solo l'asse sa rendere. `align=center` e `align=right`: **zero** consumatori.

⚠ **`b01` a sm è un caso a parte, e non è stato toccato**: a 768 la media query non si applica, quindi
lì il kit impila **per wrap** (contenitore 193, servono 235,5) mentre Figma usa la colonna forzata. A
riposo rende uguale, il meccanismo no.

**Corretto invece quello che la misura ha trovato: i tre gap.** Fra due `.btn` adiacenti il kit rende
**4,5** sul `.btn-container` nudo (sono inline-flex: è lo spazio del white-space) = `align=left`;
**8** su `-left`/`-right` (float con `margin: 8`) e **8** su `-center` (`margin-left 4` +
`margin-right 4`). Fra due **linee** del wrap rende **16**. In Figma erano `4,5` ovunque e
`counterAxisSpacing` 8 o 0: corretti tutti e dodici, e i consumatori rendono ora lo stacco **16** del
kit. Cancello identico 4/4, verificato **dopo** un relayout forzato.

⚠ **E `itemSpacing` vuol dire due cose diverse a seconda del `layoutMode` dello slot**: sulle sei
varianti `stacked` lo slot è `VERTICAL`, quindi `itemSpacing` **è** il gap verticale e vale 16.
Scritto senza guardare il `layoutMode`, le accorcia di 11,5 ciascuna — successo, e ripristinato nella
chiamata dopo.

#### 72z-ter · CHIUSA il 18/09 — era un FALSO POSITIVO del mio censimento

La voce diceva: *«in `action=delete, sm-md-lg` il frame `actions` è `HUG` a 24 di larghezza e contiene
un TEXT da 51: 27px di testo stanno fuori»*. **Non è vero, e il numero era sbagliato due volte.**

Il TEXT «elimina» ha **`visible: false`** su `sm-md-lg`, e a `xs` è **spenta l'icona**: il modello
riproduce esattamente le due classi del kit — `<span class="icon hidden-xs">` e
`<span class="visible-xs …">elimina</span>`. `actions` hugga a 24 perché 24 è il suo unico figlio
acceso. **Sbordo reale: zero.**

> **Il mio censimento sommava le larghezze dei figli senza chiedere se dipingono** — la classe di
> errore che `CLAUDE.md` chiama *«il predicato che manca più spesso è: questo nodo DIPINGE?»*, qui
> nella variante più economica da evitare, perché bastava leggere `visible`. E il numero riportato
> (27) non coincideva nemmeno col mio stesso calcolo di oggi (55,5): *un numero che non si riproduce
> è il primo segno che il predicato che lo ha prodotto non è quello che credi.*

Tolto il `clipsContent` da `actions` su tutte e due le varianti — non nascondeva niente e nel kit non
ha ancora — a delta zero.

⚠ **Difetto del KIT trovato qui** (→ `CENSIMENTO.md`): le **due** righe di `.list-file` in
`pills-light-genericform.html:719-760` sono **incoerenti fra loro**. La prima ha
`<span class="visible-xs fs-small fw-semibold">elimina</span>`, la seconda lo stesso span **senza
`visible-xs`** — quindi da sm la prima riga mostra la sola icona e la seconda mostra icona *e* testo.
Figma modella la prima.

#### 72z-quater · `outcome`: anche questo era un FALSO POSITIVO — CHIUSA il 18/09

La voce diceva *«`outcome` ha `clipsContent = true` e 18px di inchiostro fuori già nel baseline;
l'illustrazione `img` è un frame 161×141 con dentro un figlio 228,18×158,73»*. Sono due osservazioni
vere e **due conclusioni sbagliate**:

| | |
|---|---|
| i 18 px | sono **l'ombra**: `2 + 8 + 8` dello stile `elevation/responsive`. E a **xs sono zero**, perché a xs l'elevazione non c'è — il che è la firma che li identifica senza guardare altro |
| l'illustrazione | è **scalata di proposito**, e la descrizione del set lo dichiara da tempo: l'asset di library ha margine trasparente (inchiostro `142,1×125,25` su canvas `202,69×141`), e il fattore **1,12575 = 141/125,25** porta l'inchiostro ai `161×141` del kit. È posata in assoluto perché l'inchiostro cada al centro. **Il residuo è persino nominato**: la larghezza dell'inchiostro esce 159,97 contro 161 |

> **Tre voci aperte su quattro erano falsi positivi, e tutte e tre avevano la risposta GIÀ SCRITTA**:
> nel markup del kit (γ), nel campo `visible` dei nodi (ter), nella descrizione del set (quater). *Il
> costo di aprire una voce senza leggere ciò che il sistema dichiara di sé non è il lavoro di
> chiuderla: è che per giorni quella voce fa da prova a chi la legge.* È la §7 letta dal rovescio —
> la dichiarazione c'era, e a non guardarla sono stato io.

#### 72z-δ · CHIUSA il 18/09 — la banda dal MODO, e il pin che la rendeva inerte

**Fatto**: due STRING per modo — `component/abstract/registrazione-prelogin/breakpoint`
(xs·sm·md·lg) e `component/form-row/breakpoint` (xs / sm-md-lg) — legate alla property **VARIANT**
con `setProperties({ breakpoint: createVariableAlias(v) })` sui **16 consumatori** dell'abstract.
È la forma già in uso su `component/header/cta/label`.

⚠⚠ **E al primo colpo NON ha funzionato: il legame si posa, si rilegge `legato: true`, e non muove
niente.** Ri-pinnando il frame a xs la variante restava `lg`, l'istanza 1334 dentro 360, **sbordo
974** — cioè il difetto intatto. La causa l'ha isolata un **esperimento controllato**, una variabile
alla volta: nello stesso frame pinnato a xs,

| carrier | risolve | atteso |
|---|---|---|
| FLOAT su un frame semplice (`maxWidth`) | **354** | 354 ✓ |
| VARIANT sull'istanza | **lg** | xs ✗ |

Le quattro varianti dell'abstract erano **pinnate al proprio modo**, e *un modo esplicito sulla
main pinna ogni sua istanza ovunque: il modo del frame perde*. `CLAUDE.md` lo dice già — «keep
mains unpinned, pin the preview wrappers» — ma lo dice come regola di igiene, non come **la
condizione perché un asse si lasci pilotare dal modo**, che è il fatto nuovo.

**Tolti i quattro pin** (`clearExplicitVariableModeForCollection`): cancello **identico 4/4** —
le 16 istanze non si muovono, perché ogni frame è già della banda della sua variante. E la prova
rende:

| | prima di δ | dopo |
|---|---|---|
| variante al cambio di modo lg→xs | resta `lg` | **passa a `xs`** |
| istanza dentro un frame da 360 | **1334** | **360** |
| sbordo | **974** | **0** |

⚠ **Conseguenza dichiarata**: senza pin, le quattro varianti rendono sulla tela al modo di default
della collection (xs). Per vederle alle altre bande servono le **anteprime per banda**, come le
quattro colonne del set `header`. Dichiarato nella descrizione del set; le anteprime restano da
costruire.

`form-row` era **già** senza modo esplicito, quindi lì il legame funziona da subito — e non ha
consumatori sulle 204 bande: vive nelle ricomposizioni dello stress test, ed è lì che va messo.

#### 72z-bis · Il secondo giro: gli altri componenti di form — ✅ i tre difetti chiusi il 18/09

Perimetro: `file-upload`, `list-file`/`list-file-item`, `box-message-rack-file`,
`box-message-default-small`, `password-requirement`, `list`/`list-item`, `modal`, `outcome`,
`text-field-otp`. Sezione Figma «🔬 STRESS CONTENUTI · 2» coi cloni di 10.02, 09.03, 04.01.02,
16.01.02, 08.01.01 e la modale di 17. Verbale:
[`scratchpad/stress-contenuto/README.md`](scratchpad/stress-contenuto/README.md).

⚠⚠ **Tre difetti della SONDA, e vanno prima dei difetti del file, perché tre numeri erano
sbagliati e uno era già a verbale.** (a) `textContent` su un elemento che contiene markup ne
**cancella i figli** — quattro casi su quattro a **zero**, e uno zero si legge come un difetto
del kit; (b) la prima foglia con del testo non è la foglia che **rende** — il predicato pescava
un `sr-only` da 1×1 o il `<title>` di un SVG, che è la regola «`textContent` non è il testo
reso» già scritta in `CLAUDE.md`; (c) **le stringhe non arrivavano nella pagina**, e la sonda
appendeva `' ' + undefined`, cioè **dieci caratteri**.

> **A trovare (c) non è stato un errore, è stato il CONTATORE DEI CARATTERI**: `11→21`,
> `30→40`, `329→339`, `175→185` — sempre **+10**, su casi che non hanno niente in comune. *Una
> regolarità che attraversa casi indipendenti è della sonda, non del soggetto.* Ne discende la
> guardia: `scriviTesto` **solleva** se la stringa non è una stringa, e il conto dei caratteri
> si stampa accanto a ogni misura.

> **E la forma giusta per uno stress è AGGIUNGERE, non sostituire.** Sostituire può
> *accorciare*: due misure hanno dato delta **negativo** o **nullo** perché la mia stringa era
> più corta di quella che c'era — il `box-message` originale aveva **160** caratteri e la mia
> «lunga» ne aveva 163. Un nodo di testo appeso in coda non tocca gli elementi figli e non può
> che far crescere: è l'unica forma in cui il delta significa quello che dice.

**Regge e rende come il kit** (4 su 7): `text-field-otp` (label 24→48, supporting 24→72, campo
125→**197**); `box-message-default-small` (430 caratteri: 64→**104**, zero taglio);
`list-item` visibile (174 caratteri: due righe, cresce); `outcome` (Title 36→**72**,
Description 24→**72**, esito 649→**733**).

| # | difetto | misura | stato |
|---|---|---|---|
| ι | **`password-requirement` si allarga invece di andare a capo** | kit: l'ancora vera è **`.box-rack.box-small`** — *non* esiste una classe col nome del componente, e la mia prima ricerca dell'ancora l'aveva cercata così, trovando zero. È un **blocco**: larghezza **costante 358** a qualunque lunghezza, altezza **44 → 141**, righe successive a rientro **38** (`.object-state` ha `padding-left: 24` e il badge è un `::after` assoluto). Figma: l'item era `HUG/HUG` e cresceva in **larghezza fino a 1275** dentro un pannello da **896**, con l'altezza ferma a 44 | ✅ **CHIUSA 18/09** |
| κ | **`list-file-item` RITAGLIA, e non va a capo quando lo spazio finisce** | ⚠ il primo verbale confrontava **due forme diverse** e concludeva a rovescio: `core.css:11274` (`.box-wrap:has(.icon) a`) dà allo stesso selettore **due rese** — la forma semplice tiene la larghezza costante e va a capo, quella **in `.box-rack`** (che è quella modellata) **si allarga** fino al contenitore come fa Figma. Il difetto vero: radice e `box-body` avevano `clipsContent`, cioè Figma **tagliava** dove il kit ha `overflow: visible`; e il titolo `WIDTH_AND_HEIGHT` non andava a capo **nemmeno a spazio esaurito** | ✅ **CHIUSA 18/09** |
| λ | **il titolo della modale non va a capo** | kit: `.modal-header .modal-title` non ha `nowrap` — a lg header **70,1406 → 144,4219** (tre righe); interlinea `37,1429`. Figma: il TEXT era `textAutoResize = NONE` e `FILL/FIXED`, l'header restava **70,14** e l'inchiostro dipingeva **15,18 fuori**. ⚠ E la descrizione del set **lo dichiarava dal 05/08** (*«con un titolo lungo l'header cresce»*): la ragione era scritta, il carrier no | ✅ **CHIUSA 18/09** |

**Tutte e tre chiuse il 18/09**, cancello **identico 4/4** prima e dopo
(`1451243761 · 3716707128 · 1553767267 · 3976820568`), con la seconda corsa fatta **dopo aver
attraversato i 16 consumatori** di `list-file-item` — quindi non è il verde stantio già pagato.
Verbale e misure dei due lati:
[`scratchpad/stress-contenuto/README.md`](scratchpad/stress-contenuto/README.md) §terzo giro.

Cosa è stato scritto, in una riga per difetto: **λ** un solo nodo (`11961:72`, il `Modal title`
della main `.modal-header/kind=default`, più il gemello `kind` del `basic`) da `NONE` a `HEIGHT`
— le sei varianti di `modal` sono riflessi e hanno assorbito da sé; **ι** radice `FIXED`, badge
`ABSOLUTE` a `(0 , 5.6)` come il `::after` del kit, `box-heading` `FILL/HUG` con `minHeight: 24`
(il 24 era un **tetto**, ora è un **pavimento**), testo `HEIGHT`+`FILL`; **κ** `document-title`
`HEIGHT`+`FILL`, `box-body` `FILL` (quattro varianti su sei erano `HUG`), clip via da radice e
`box-body`.

**Le prove, sui numeri del kit**: λ 3 righe → header **145** contro 144,4219 (+0,58, che è
l'arrotondamento a intero della scatola di un TEXT già dichiarato in `CLAUDE.md`: si paga 0,58
per togliere 74); ι → larghezza costante **358**, altezza **120**, box-heading **330**, rientro
**38** (i due numeri del kit alla cifra); κ a 1090 con 215 caratteri → **86 / 54 / 1034**, cioè
i **tre** numeri del kit alla cifra.

**E due correzioni di misura al verbale precedente**, tutte e due dal lato kit: λ era «70 → 144»
e i valori veri sono **70,1406 → 144,4219**; ι era «44 → 164» ed è **44 → 141**. Erano state
prese con `undefined` nella stringa, come i quattro casi già corretti nel giro 2.

**Trovato mentre si correggeva λ, e corretto nello stesso giro**: il `paddingBottom` di
`.modal-header` era **17**, cioè 16 più il `border-bottom: 1px #e5e5e5` di Bootstrap che il kit
non toglie. Il totale tornava a 70,14 e **il filetto grigio sul giallo non si vedeva**: è la
classe «il valore giusto sul carrier sbagliato», e il totale esatto è precisamente la ragione per
cui nessun censimento poteva trovarlo. Ora è uno stroke bottom vero (`INSIDE` +
`strokesIncludedInLayout`), padding 16/16, altezza invariata. Caduto anche il `clipsContent`, che
nel kit non ha ancora (`overflow: visible`, misurato).

#### 72z-ter (voce originale) · ⛔ ASSORBITA — non aprire due volte

Questa voce diceva «27px di testo fuori sotto un clip» ed è stata **chiusa come falso positivo** lo
stesso giorno: il TEXT è `visible: false`, e il modello riproduce `hidden-xs`/`visible-xs` del kit.
La misura, il difetto del kit che ne è uscito e la lezione stanno in **§72z-ter (18/09)**, più sopra.
*Lasciata qui come rimando e non cancellata, perché una voce che sparisce si riapre: quello che non
deve restare è **una voce aperta e una chiusa sullo stesso difetto**, che è la firma dichiarata in
testa a `CLAUDE.md`.*

### 73 · `Responsive`: 70 variabili identiche ai quattro modi — e il numero che decide è 9, non 70 — ✅ chiusa il 25/09 (giro 422)

> **Chiusa il 25/09 (giro 422), con la regola dell'utente**: restano solo le costanti con un fratello che cambia. Oggi
> le costanti sul grezzo erano **71**: 40 hanno un fratello per modo e restano; delle 31 senza, **27** sono state
> ricreate in `Component` (senza prefisso) o in `Semantic` (`spacing/padding/none`), ricollegate su stili, libreria e
> bande (zero legami vecchi su 178 408 nodi) e cancellate: `Responsive` 384 → **357**, cancello identico 4/4 dopo un
> relayout forzato. Le altre **4** restano, dichiarate: `panel/heading/{font-size,line-height}` aliasano variabili che
> cambiano per modo (costanti solo sul grezzo, cioè la trappola «costante sul grezzo e sul risolto») e
> `tech/grid/{margin,gutter-width}` stanno con la griglia. Dettaglio in `docs/descrizioni-archivio/variabili-responsive.md`.

Rilievo dell'utente: *«nella collection responsive ci sono un bel po' di variabili che sono
identiche ai 4 mode»*. È vero, e la collection ha un contratto preciso — «cambia col contesto»
(criterio §1.1 del 06/09) — quindi una costante lì dentro **dichiara il falso**. Ma il conto
onesto riduce la lista di otto volte.

| | n | |
|---|---:|---|
| variabili in `Responsive` | **383** | |
| **variano** (sul valore RISOLTO) | **301** | fanno il loro lavoro |
| costanti ai quattro modi | **70** | il rilievo |
| · di cui con **sorelle che variano** nella stessa famiglia | **40** | *coerenza di famiglia*: spostarle spaccherebbe la famiglia fra due collection |
| · di cui in famiglie **tutte costanti** | **30** | i candidati, in 22 famiglie |
| · · che portano un **ALIAS** a un semantico o a un primitivo | **21** | §2-bis: un alias è *consumo della catena*, non una misura locale — sostituirlo con un letterale romperebbe la catena di tier |
| · · che portano un **LETTERALE** | **9** | i soli candidati veri |

⚠ **E tutti e nove i letterali hanno già una descrizione che li giustifica**, e sono la stessa
cosa: **aritmetica del kit che non ha nessun altro posto dove vivere** —
`component/accordion/item/header-padding-y` (10) è *«SOMMA di due padding che in CSS stanno su
due elementi»*, `component/header/wrap/padding` (6) è *«`tech/grid/margin` (12) meno i 6 del
`margin: 0 -6`»*, `component/abstract/hero/padding-bottom` (53) è *«somma di due misure che in
Figma cadono sullo stesso nodo»*, e i due `17,6` sono `1.1rem` del kit. Il criterio §1.4 li
tiene: sono **l'unico posto in cui quella derivazione è scritta**.

**Quindi la voce non è «togliere 70 variabili»: è che 30 stanno nella collection sbagliata** —
`Component` (modo unico `valore`) o `Semantic`, non `Responsive`. ⚠ E il costo non è simbolico:
**l'API non sposta una variabile fra collection**, quindi «correggere» vuol dire crearne una
nuova, ripuntare ogni consumatore e cancellare la vecchia — per **zero differenza di resa**. È
esattamente il caso in cui, dice `CLAUDE.md`, *la fedeltà non discrimina e si sceglie con altri
argomenti, dichiarando che è una scelta*. Proposta: **le 40 di coerenza restano e si dichiarano**
(altrimenti il prossimo censimento le ri-accusa), le 30 si spostano **per famiglia, dentro il
giro della schermata che le consuma**, non in una passata sola.

> ⚠ **Il predicato grezzo e quello risolto sbagliano in DIREZIONI OPPOSTE, e vanno fatti
> tutt'e due.** Costanti sul grezzo **71**, sul risolto **82**: non è che uno sia più severo.
> Uno (`tech/grid/wrap/min-width/sm-6`) porta **lo stesso alias** ai quattro modi e risolve
> `360 · 348 · 458 · 558` — sembra costante e è la forma giusta. Dodici fanno l'opposto:
> quattro alias *diversi* che risolvono allo stesso numero. *Un censimento sui valori grezzi e
> uno sui risolti non sono due precisioni della stessa domanda: sono due domande.*

> ⚠ **E le dodici erano un FALSO POSITIVO MIO, verificato prima di riportarlo.** Sembravano
> «il `pop` che non scatta»: il loro modo `lg` punta a `semantic/typography-variant/…` mentre
> `xs/sm/md` puntano al primitivo. Ma `Typography Variant` è una collection con modi
> **`default | pop`**, e il mio risolutore la leggeva al modo di **default** — che per contratto
> vale quanto la base. *Sono cablate bene.* È la trappola già scritta («il valore risolto
> coincide con quello di `xs`: è la firma dell'errore»), vista da un'altra faccia: **risolvere
> un alias che esce dalla collection al modo di default della collection d'arrivo inventa una
> coincidenza.** Un risolutore onesto o conosce il modo in vigore, o **dichiara** di non
> conoscerlo e non conclude.

### 74 · Le illustrazioni della page `Image assets` NON sono duplicati della library — ✅ 12/09, risposto sul thread

Commento aperto dell'utente (10/09, thread 1920406352 su `13191:106064`): *«controllare che le
illustrazioni non siano dei duplicati di cose presenti nella library dedicata. In quel caso,
toglierle da qui e sostituire le istanze»*. Tocca una regola non negoziabile — icone **e
illustrazioni** si prendono sempre dalla library esterna — quindi valeva una misura vera.

**Esito: zero duplicati, su 14 coppie confrontate a vista.**

| | n |
|---|---:|
| componenti locali in «Immagini di esempio» | **44** |
| catalogo della library esterna (REST `/v1/files/:key/components`) | **2932** componenti, **2173** nomi distinti |
| · di cui sulle pagine **Web** | 710 (291 Hero, 271 Badge-Reactive, 145 +3) |
| locali con almeno un nome plausibile | 25 su 39 |
| coppie verificate **visivamente** a scala 1 | 14 |
| duplicati trovati | **0** |

> ⚠ **Il join sui nomi produce candidati, non verdetti — e qui avrebbe sbagliato QUATTORDICI
> volte su quattordici.** `ico-cloud-lettera` ↔ «Lettera» fa **1.00** di somiglianza e sono due
> disegni che non si somigliano affatto: una scena con la buca delle lettere contro un badge con
> una busta. `ico-generic-business` è una valigetta, `ico-reactive-Business` un uomo in giacca.
> *La regola già scritta — «il nome di un file non identifica un asset: la CARTELLA fa parte
> dell'identità» — qui si legge al rovescio: **il nome somiglia proprio dove l'asset è diverso**,
> perché i due lati nominano lo stesso SOGGETTO con vocabolari diversi.*

> **E i punteggi più alti erano tutti sulla library sbagliata.** I 1.00 (`Lettera`,
> `Raccomandata`, `Risparmio`, `SIM`, `Risparmia tempo`) stanno su **`Illustrazioni APP`**, che
> per un kit **web** è un'altra library: stesso soggetto, altra mano. Un censimento che non
> separa le due pagine trova cinque «duplicati» che non esistono.

**La ragione per cui non ci sono duplicati è STRUTTURALE, e vale anche in futuro**: **38 delle
44** portano un fill `IMAGE`, cioè sono i **PNG che il kit stesso spedisce**, mentre la library
tiene illustrazioni **vettoriali**. Le due popolazioni non si sovrappongono per costruzione. I
casi davvero a rischio sono i **5 vettoriali** — `ico-cloud-lettera`, `ico-cloud-raccomandata`,
`ico-cloud-risparmia-tempo`, `ico-upload`, `payments-ppevo` — guardati uno per uno: disegni
diversi anche loro. I primi due erano già stati creati qui il 19/08 dopo un censimento che li
dava assenti dalla library, e la misura di oggi lo conferma.

⚠ **Trovato di passaggio, e aperto**: `cart-promo` (160×160, `17464:46`) rende un **cerchio
grigio pieno**. O è un segnaposto — e allora va dichiarato nel nome — o è una censura voluta come
il marchio «Crescere sostenibili», e allora va scritta: *ciò che è deliberato va dichiarato, o il
primo censimento lo ripristina*. Non l'ho toccato perché non so quale delle due sia.

**Risposta scritta sul thread** (1923521489). La REST non risolve — `POST /comments/:id/resolve`,
`PUT` e `PATCH` rispondono 404 e `resolved_at` è in sola lettura — quindi la spunta la mette una
persona nell'interfaccia, e la risposta è il verbale che ci trova chi lo riapre.

### 75 · `panel`: l'asse `breakpoint` è stato tolto — ✅ CHIUSA il 16/09, cancello identico 4/4

Il comando dell'utente (12/09) era **«migra!»**. Fatta: **20 varianti → 5**, una per `tone`,
219 consumatori ri-puntati, `breakpoint` sparito dalle property del set. La cronaca in
`DIARIO.md`; qui restano i **fatti** che il giro ha stabilito, perché tre di loro smentiscono
quello che §75 e §75-bis avevano scritto.

**1. L'asse non portava il padding, e nemmeno il difetto che gli avevo attribuito.** §75 aveva
già misurato che i quattro lati sono legati a `component/card/default/panel-padding`; il
passaggio che mancava è che **una variabile per modo risolve sulla banda del FRAME, non sulla
variante**. La prova non è un ragionamento ma le **otto istanze con la banda discordante** —
sei su `ui-elements-form` pinnate a `breakpoint=xs` su frame sm/md/lg, due su `scheda-default`
pinnate a `lg` su frame sm/md: rendono **24 tutte e otto**, cioè il valore della banda giusta.

> ⚠ **E qui questo file aveva scritto il contrario.** Una nota di giro diceva che quelle sei
> istanze «rendono 16 dove il kit dà 24» e che il collasso avrebbe corretto un difetto vero —
> al punto che l'avevo annunciato come un movimento atteso del cancello, da scrivere prima per
> non leggerlo come un danno. Il difetto non esisteva: bastava **leggere il padding risolto
> sulle istanze** invece di dedurlo dal fatto che la variante fosse pinnata. *Una previsione
> d'impatto scritta senza aprire i consumatori è un'ipotesi con l'aria di una misura, e costa
> di più quando è pessimista, perché autorizza in anticipo un movimento che poi non arriva.*

**2. Ciò che l'asse portava davvero, e che qualcuno doveva raccogliere, era `xs-basic`.** Su
tutte e cinque le famiglie la firma per banda, confrontata **campo per campo escludendo i campi
legati**, dà zero differenze — tranne `xs-basic`, dove a xs il kit azzera bordo, fondo e padding
orizzontale (`core.css:13360-13374`). Tre carrier per modo, tutti in `Responsive`:

| variabile | xs | sm · md · lg | ancora |
|---|---|---|---|
| `component/panel/xs-basic/padding-x` | 0 | → `spacing/padding/large` | `padding-left/right: 0` (:13371) |
| `component/panel/xs-basic/border-width` | 0 | → `stroke/default` | `border: none` (:13361) |
| `component/panel/xs-basic/surface` | → `color/transparent/full/0` | → `color/display/surface/default` | `background-color: transparent` (:13369) |

> **Il carrier del «niente bordo» è lo SPESSORE, non un colore trasparente.** Un bordo di 1px
> trasparente vale comunque **2px di scatola** — è già scritto in questo file per `main-pills-clear`,
> dove è il comportamento *giusto*. Qui il kit dice `border: none`, cioè zero scatola: legare il
> colore avrebbe dato il colore giusto e la geometria sbagliata, che è la classe di difetto che
> nessuna misura di colore vede.

> **La prima delle tre esisteva già, orfana e col tone sbagliato nel nome.**
> `component/panel/basic/padding-x` portava `0 · 24 · 24 · 24` e una descrizione che parlava per
> intero di `.main-pills-xs-basic`: il valore era giusto, il nome nominava il fratello, e nessun
> nodo la consumava. Rinominata `component/panel/xs-basic/padding-x` e legata. *Una variabile
> creata e mai cablata non è un residuo innocuo: è un nome che il prossimo censimento troverà e
> a cui crederà.*

**3. L'ombra non ha avuto bisogno di niente**, ed è la conferma che la ricetta della superficie
era già quella giusta: lo stile `elevation/responsive` a xs **non disegna**, quindi applicarlo a
tutte le bande *è* il comportamento del kit.

### ⚠ 75-a · Cambiare variante PERDE gli override della radice, e non lo dichiara — ✅ misurata

La passata è fallita al terzo nodo, e l'ha fermata la **guardia per nodo**: `login — xs`
374 → **258**, cioè un `paddingTop: 140` autorato tornato ai 24 della main. Siccome `use_figma` è
transazionale, il lotto intero è stato annullato e il file non ha mai visto il difetto.

La forma che regge è **cattura → scrivi → ri-scrivi ciò che è cambiato**, con un elenco di campi
dichiarato (padding, gap, sizing, raggi, spessori, `fills`/`strokes`/`effects`, morsetti,
`boundVariables` per campo) e la guardia sull'altezza che **solleva** su qualunque variazione.
Su 160 istanze i ripristini sono stati **tre**: il `paddingTop` di `login` e i quattro lati di
due pannelli di `vol-01`.

> ⚠ **E il campo che avrebbe fatto il danno più grande è quello che non si vede.** Le 214
> istanze hanno tutte `explicitVariableModes` fra i campi sovrascritti, e il valore
> dell'override è `{}` — cioè **sganciano** il modo che la variante pinna. Se il cambio di
> variante avesse fatto ereditare il pin `lg`, ogni pannello avrebbe reso i 24 di `lg` anche a
> xs, su tutte le 204 bande. Non è successo (verificato prima e dopo su ogni nodo), ma la
> passata lo ri-sgancia comunque: *un invariante che dipende da un default non verificato non è
> un invariante.*

### 75-b · Le quattro anteprime per banda, che è ciò che le venti varianti facevano davvero — ✅ chiusa (triage 25/09)

> ✅ **Triage del 25/09 (giro 422)**: lavoro fatto e misurato nel corpo, niente da eseguire.

Il costo dichiarato del collasso era la vetrina: un componente pilotato dai modi è invisibile
finché qualcuno non costruisce le anteprime. Ricomprato con **quattro colonne** dentro la
`sample tray` — `anteprima — xs 336 / sm 744 / md 964 / lg 1164` — ognuna con
`setExplicitVariableModeForCollection` sul proprio modo e le cinque tone dentro. Misurate: a xs
rendono `16/16/16/16`, `xs-basic` `16/0/16/0` con spessore **0** e fondo ad alfa **0**; da sm
`24` per tutte e `lead` `56/96`. È la stessa forma delle quattro colonne di `header`.

### 75-c · Il separatore: due nodi clonati, e un limite dichiarato — ⚪ dichiarata (triage 25/09)

> ⚪ **Triage del 25/09 (giro 422)**: il limite (la property si accende a ogni banda, il kit la rende sotto 768) è scritto nella descrizione del set; il censimento §72a-bis del 24/09 è verde.

`separator` + `banda` vivevano solo sulle varianti xs di `basic` e `xs-basic`, e §75-bis aveva
stabilito che era **giusto** — il nodo sta dove il kit ammette la classe. Con una variante sola
sono stati clonati sulle superstiti (`clone()` perde i `componentPropertyReferences`: rimessi
col **merge**, mai assegnando l'oggetto intero).

**Limite dichiarato**: la property ora si può accendere a ogni banda, mentre `core.css:6677-6686`
la rende solo sotto 768. Non è una perdita di fedeltà ma la metà che mancava: nel kit la classe
sta **nel markup a ogni banda** (`form-01`, `form-privacy`) ed è il CSS a renderla inerte da sm.
In questo file la banda la sceglie il frame, quindi sui frame sm/md/lg la property va spenta — ed
è quello che i consumatori vivi già fanno. Scritto nella descrizione del set.

> **Perché NON è stato messo il carrier 0×0 che §75-bis prometteva.** La regola misurata il
> 10/09 è che Figma esclude dal Publish una property **senza nodo**, non una property con un
> nodo su parte delle varianti — e `separator` un nodo ce l'ha sempre avuto. Resta vero che il
> dialogo è l'unico giudice: va guardato prima della prossima pubblicazione.

### ⚠ 75-d · `form-01` e `form-privacy` erano sul tone sbagliato, con la resa giusta — ✅ CHIUSA il 16/09

Trovato aprendo le due sole istanze del file col separatore acceso. Nel kit i **quattro**
pannelli di quelle due pagine sono `main-pills main-pills-xs-basic` (`form-01.shtml:112` e `:124`,
`form-privacy.shtml:87` e `:224`). In Figma erano composti così:

| frame | tone | padding | resa |
|---|---|---|---|
| xs | `basic` + **override `16/0/16/0` a mano** | 16/0/16/0 | giusta |
| sm · md · lg | `default` | 24/24/24/24 | giusta |

Cioè **due toni più un override manuale** dove il kit ha **una classe sola**, il cui unico
mestiere è essere quelle due cose. La resa è giusta a tutte e quattro le bande — quindi nessun
cancello di altezza, nessuna firma di fasce, nessun raster poteva vederlo. A sbagliare era il
**markup che ne usciva**: `main-pills-basic` o `main-pills` invece di `main-pills-xs-basic`.

Sedici istanze portate a `tone=xs-basic`: padding identico a tutte le bande e ora **legato**
(verticale su `component/card/default/panel-padding`, orizzontale sul token nuovo), spessore 0 e
fondo ad alfa 0 a xs, 1 e bianco da sm. **Altezze identiche una per una**, cancello identico 4/4.

> **È la classe 5 di `CLAUDE.md` nella sua forma pura, e questo caso ne aggiunge il sintomo che
> la tradisce: l'OVERRIDE COMPENSATIVO.** Chi compone scrive a mano il valore che il carrier
> giusto avrebbe dato da solo, e da quel momento la resa e il modello dicono due cose diverse
> senza mai contraddirsi in un numero. *Il rilevatore non è una misura: è chiedersi perché un
> pannello abbia un padding scritto a mano quando la famiglia ha un tone che lo porta.*

### 75-e · Il raggio di `lead` aliasava `radius/full` dove il kit dà 128 — ✅ CHIUSA il 16/09

Trovato leggendo le anteprime: `component/panel/lead/radius` da sm puntava a
`radius/full` (**999**) mentre la sua **descrizione** diceva «8rem = 128 da sm»
(`core.css:9652`). Non è un cavillo: 999 e 128 rendono **identici** finché il pannello è alto
meno di 256 — sopra, il browser clampa il raggio a metà altezza e 999 diventa `h/2` mentre 128
resta 128. La vetrina è alta 214, cioè esattamente sotto la soglia: *un difetto latente si
nasconde dietro il campione che lo dovrebbe mostrare.*

Messo il **letterale 128**: la scala dei raggi del file è `0 · 4 · 8 · 16 · 24 · 32 · 999` e un
gradino da 128 non c'è. Inventarne uno avrebbe nascosto il buco invece di colmarlo — stessa
decisione già presa in Foundations per lo `stroke/4`. Zero consumatori vivi, cancello identico.

> **La descrizione del token era giusta e il valore no**, che è il verso opposto del difetto che
> questo file ha pagato sulla griglia `tech` (dove a mentire era la descrizione). *Fra i due, il
> valore sbagliato con la descrizione giusta è il più fortunato: si trova rileggendo, e la
> descrizione dice già che cosa scrivere.*
### 75-f · Il thread di `panel` ha risposta: 1929205258. — ✅ chiusa (triage 25/09)

> ✅ **Triage del 25/09 (giro 422)**: verbale della risposta pubblicata, niente da eseguire.

### ⚠ 75-g · `posteid-user-link` era un doppione di `link` — ✅ CHIUSA il 16/09

Commento dell'utente (16/09, 1928508524, pin su `Accordions`): *«questo non dovrebbe stare qui…
non è roba di accordion ma specifico di abstract posteid»*. Il pin cade su
`block — COMPONENT · posteid-user-link`, e la risposta è più netta dello spostamento che chiedeva:
**quel componente non doveva esistere.**

Nel kit è `posteid.shtml:78-89`, e le sue classi sono `btn btn-xs btn-default btn-link` — cioè
l'ancora della famiglia `link`. Misurato nodo per nodo: `HORIZONTAL`, gap 4, padding 0, icona 24 +
TEXT 16/24 Semi Bold, stesso blu. Identico. Le quattro istanze (una per banda di `posteid`) sono
su `link / State=enabled, Icon Position=leading` con `Icon Type` = `dettaglio/080a-person-m` e
`Label` = «Alfredo Cutolo»: **141×24 identiche**, cancello identico 4/4. Il componente è marcato
`⛔ DEPRECATO` (zero istanze), il suo template Code Connect è stato rimosso, e la riga resta nella
fotografia dei nomi finché una persona non lo cancella dall'interfaccia.

> **Lo scambio ha anche chiuso un difetto che nessuno stava cercando: la label non aveva STILE.**
> `textStyleId` vuoto, contro la direttiva del 13/08 — e il `link` gliene ha dato uno insieme al
> legame del colore. *Un doppione non è solo ridondanza: è una copia che non riceve le correzioni
> fatte all'originale.*

> ⚠ **E la premessa del commento era imprecisa, il che non toglie niente alla conclusione.** Nel
> kit quel link non sta nell'abstract ma nella fascia `.content.bg-cyan` subito sotto l'header
> (logo PosteID a sinistra, link a destra) — ed è esattamente così che Figma lo compone. Il vicino
> `.posteid-logo-spid` invece **resta** dov'è: lo istanzia `accordion_posteid-credentials`, e §8
> dice che la casa la dà l'ospite. *Due blocchi accanto, due risposte opposte: a deciderlo non è
> il nome ma chi li usa.*

### 75-h · Il viewport della tabella: il tier era già giusto, la sua descrizione no — ✅ CHIUSA il 16/09

Commento dell'utente (16/09, 1928562779): *«forse il contenitore (viewport) dovrebbe essere il
public component, e table un suo figlio… anche nei casi in cui non scrolla»*. Lo è dal giro di
§90-d — ma la **descrizione del viewport si contraddiceva da sola**: sotto la riga «PUBLIC
COMPONENT · e questo il punto di ingresso della tabella» era rimasta la boilerplate vecchia
«BUILDING BLOCK · va in uno SLOT, non composto in pagina». È quella che si legge aprendo il
pannello. Tolta.

**Il conto del kit che rende la cosa non opinabile**: `13 <table>` e `13 .table-wrap.table-responsive`,
**uno a uno**, figure comprese (`pills-light-genericform-table.html`, `approfondimento.shtml`,
`cerca-risultati-luoghi.shtml`). Non esiste una tabella nuda. Il viewport non è l'involucro di
quando scrolla: è il wrapper che c'è sempre.

E la composizione viva lo rispettava già: le **40** istanze di `table` sulle quattro bande di
`ui-elements-form` sono tutte e quaranta dentro un viewport, anche quelle dentro una `figure`.

**L'unico posto del file dove una tabella stava ancora nuda era il DEFAULT dei due slot di
`figure-table`** — cioè ciò che si porta via chi compone una figure partendo dal componente:
markup senza `.table-wrap.table-responsive`, quindi senza scroll orizzontale. Corretto: i due slot
portano ora un `table-responsive-viewport` con la tabella dentro, e le altezze delle due varianti
sono invariate (372 e 393). Chiuse anche le due divergenze che i template si portavano dietro
(punto 5 di `figure-table`, punto 2 del viewport), che dicevano esattamente questo.

> **È il gemello del rilevatore «quando ogni consumatore SOVRASCRIVE la stessa cosa».** Qui i sei
> consumatori non sovrascrivevano: *autoravano* lo slot, e quindi il default non lo vedeva
> nessuno. Un default sbagliato dietro sei contenuti autorati non produce nessun difetto di resa e
> nessun numero — produce il markup sbagliato del **settimo** che comporrà. *Il default di uno
> slot va misurato contro il kit, non contro i consumatori: i consumatori l'hanno già superato.*

> ⚠ **E la sequenza per farlo è quella documentata, con una trappola pagata in diretta.** Inserire
> il viewport, spostarci dentro la tabella e spegnere il default ereditato sono **tre chiamate
> separate** (la materializzazione di uno slot sta da sola). Nella terza ho identificato il nodo da
> spegnere **per id**, e dopo lo spostamento gli id sono diventati percorsi d'istanza
> (`I…;…;…`): il confronto non ha agganciato niente, il ramo ha spento **tutti e due** i figli, e
> il `children` successivo è tornato **vuoto** perché `skipInvisibleInstanceChildren` vale `true` di
> default. Due trappole già scritte in `CLAUDE.md`, incontrate in fila. Il predicato che regge è la
> **misura** — si accende quello alto 288 e si spegne quello alto 368 — non l'identità.

### ⚠ 75-i · `abstract-login`: l'icona veniva da un `<svg>` COMMENTATO — ✅ CHIUSA il 16/09

Commento dell'utente (10/09, 1920324115): *«check posizione (e numero dei) link»*. Controllati
tutti e due, e **erano giusti**: un link solo come il kit, e a centrarlo è il
`counterAxisAlignItems: CENTER` del container, non una `x` scritta a mano. Aprendolo sono usciti
tre difetti che la domanda non nominava, e nessuno muoveva un'altezza — cancello identico 4/4.

| | prima | il kit | |
|---|---|---|---|
| etichetta | **«Link»** (il default della famiglia) | «Ipsum Business? Lorem qui» | `login.shtml:58` |
| icona | `dettaglio/000a-placeholder-c` | `business-account.svg` | `login.shtml:55` |
| larghezza | `FIXED` 217 | — | ora `HUG`, 239 |

> ⚠ **L'icona non era un segnaposto messo apposta: era modellata dal `<svg>` che nel markup è
> COMMENTATO** (`login.shtml:47-54`). Il commento nomina proprio `000a-placeholder-c`, quindi chi
> ha costruito il componente ha letto il markup e non il DOM. È la regola dell'ancora sui commenti
> HTML — *il markup dice cosa è scritto, il DOM cosa esiste* — e questa è la **quinta**
> occorrenza. La firma che l'avrebbe trovata senza il kit: un segnaposto dichiarato in un
> componente che non ha nessuna voce aperta in `SEGNALAZIONE-LIBRARY.md`.

> **E la descrizione del set riportava l'attributo `title` al posto del testo del link.** Diceva
> «Cliente Business? Accedi qui», che nel markup è il `title="…"`; il contenuto è un'altra
> stringa. *Due stringhe nello stesso tag, e quella che si legge per prima non è quella che si
> vede.* Corretta.

L'icona è ora il COMPONENT `business-account` sulla page `Asset`, creato dall'SVG del kit con la
cascata del 19/08 (20×20 `#0047BB` dentro la scatola 24 di `.icon`). Segnalazione alla library in
`SEGNALAZIONE-LIBRARY.md` §18, **col limite dichiarato**: da `use_figma` non si riesce a elencare
le librerie collegate, quindi «non c'è in library» qui è un *non verificato*, non un fatto.

Trovato di passaggio e corretto: su `breakpoint=lg` il frame del testo si chiamava
`title + subtitlexx` mentre le altre tre lo chiamano `Text Container`.

### 75-j · `outcome`: il template non leggeva NESSUNA delle sue quattro property — ✅ CHIUSA il 16/09

Commento dell'utente (12/09, 1923724127): *«la description non dovrebbe essere nel body?»*. Il kit
gli dà ragione: quel paragrafo sta dentro `<div class="box-editable-area">`
(`pills-light-genericform-esito.html:8`), cioè dentro un'area editabile da CMS, che per
definizione può contenere più di un `<p>` — e il carrier di «contenuto libero» è lo slot.

**Restano tutt'e due, e la ragione è il kit**: il `<p>` singolo è l'unica forma che il kit
pubblica, quindi togliere `Description` costringerebbe a comporre uno slot per scrivere una riga.
Ora stanno l'uno accanto all'altro dentro la stessa `box-editable-area`, nello stesso ordine in
cui stanno in Figma.

> ⚠ **Il difetto vero l'ha trovato la domanda, non la risposta: il template non leggeva NIENTE.**
> `Title`, `Description`, `has-body`, `Body` erano dichiarate in Figma e il template emetteva
> quattro segnaposto cablati — qualunque cosa si scrivesse nel pannello non usciva nel markup. Lo
> diceva già `tools/check_template_props_unread.mjs`, che è un **censimento e non un cancello**:
> 102 property dichiarate e mai lette su 59 template dopo questa correzione. *Un gate che nessuno
> è obbligato a leggere è una lista, e una lista lunga si smette di leggere.*

### 75-k · Le due vetrine vuote di `Content sections` — ✅ CHIUSA il 16/09, due ricette dedicate

Due commenti identici dell'utente (12/09, 1923723276 e 1923723228): *«dove sta?»*, su `Showcase` e
su `Banner campagna`. **Non stava da nessuna parte**: tutti e due i blocchi tenevano un'istanza di
`content / wrap=flat` con lo slot `container` **vuoto** — i 100×100 che uno slot vuoto rende. Su
undici blocchi della page, **nove** tenevano un COMPONENT vero e questi due no: il nome del blocco
prometteva una fascia mai costruita.

Messa la scelta all'utente fra riempire i campioni e costruire due ricette dedicate. **Risposta:
ricette dedicate.** Fatte, e il metodo che le rende fedeli non è averle disegnate bene:

> **Il campione di ognuna è il CLONE della composizione VIVA** — `scheda-default` per la campagna,
> `brand` per la vetrina. *Una vetrina costruita a mano è una seconda fonte che diverge; una
> clonata da un consumatore è fedele per costruzione, e il giorno in cui diverge lo fa perché è
> cambiato il consumatore.* Costa tre chiamate invece di dieci, e non richiede di ri-derivare
> niente.

| | catena clonata | dove viveva |
|---|---|---|
| `content-campaign` | `content-panel/column=full` › `Panel Full` › `panel/tone=basic` › `Content` › `banner-campaign` | `scheda-default` |
| `content-showcase` | `content/wrap=flat` › `container` › `row` › `col-structure` › `Content` › `panel-showcase` | `brand` |

Allineati anche i nomi alle nove sorelle — i blocchi erano `content_showcase` e `content_campaign`
con l'**underscore**, che per la regola del 04/09 vuol dire «stessa base, altro contesto» e qui non
c'entra: le nove sorelle sono tutte kebab (`content-cards`, `content-panel`, `content-search`,
`content-stepper`, `content-outcome`). E il frame del campione si chiamava `Esempio completo` dove
le sorelle hanno `sample tray`.

⚠ **Nessuna delle due ha un template Code Connect, ed è coerente**: nessuna delle nove sorelle ce
l'ha. Sono composizioni, e i pezzi dentro portano il proprio template con `nestable: true`.

### ⚠ 75-k-bis · Il secondo tempo NON si fa, e la ragione è che non è una migrazione — 🟡 dichiarata il 16/09 — ⚪ dichiarata (triage 25/09)

> ⚪ **Triage del 25/09 (giro 422)**: limite di Figma: lo slot `container` non è esponibile dall'ospite, e ri-puntare sostituirebbe il contenuto invece di migrarlo.

L'utente aveva scelto «due ricette dedicate **e ci ri-punto i 12 consumatori**». Le ricette sono
fatte; **il ri-puntamento no, e non per costo: perché non sarebbe una migrazione.**

Il modello, misurato: `content-showcase` contiene un'istanza di `content/wrap=flat`, e il
`panel-showcase` sta dentro lo slot `container` **di quell'istanza**. Ne discendono due fatti che
insieme chiudono la questione:

1. **Quello slot non è esponibile dall'ospite.** `CLAUDE.md` lo dichiara misurato (12/09,
   `offcanvas-profilo-content`): *il contenuto di uno slot non è parametrizzabile dall'ospite*, e
   Figma rifiuta il legame da tutt'e due le viste. Quindi `content-showcase` non può offrire un
   «metti qui il tuo pannello».
2. **Ri-puntare quindi non sposta il contenuto: lo sostituisce.** I 12 consumatori (4 su `brand`,
   8 su `scheda-default`) hanno ognuno i propri testi e le proprie immagini, autorati nello slot
   `container` della *loro* istanza di `content`. Scambiandoli su `content-showcase` prenderebbero
   il default della ricetta — cioè il clone di `brand` — e riportarli al loro contenuto vorrebbe
   dire **ri-batterlo a mano come override**, dodici volte.

> **Una migrazione sposta un carrier lasciando fermo il contenuto; questa lo cancella e chiede di
> riscriverlo.** Le due cose si somigliano solo finché non si guarda che cosa vive dentro lo slot.
> *Il costo non è l'argomento — l'argomento è che i 12 oggi rendono giusti, e l'operazione li
> espone a un rischio di fedeltà per un guadagno di sola tassonomia.*

**La replica della struttura (il terzo ramo) non salva niente.** Un `content-showcase` che
replichi `content-wrap › container › row › col` con uno SLOT proprio — la forma di
`content-search` — sarebbe ri-puntabile, ma duplicherebbe in un secondo posto il padding di fascia
e le larghezze del container, cioè metterebbe **due sorgenti** per la stessa misura. E resterebbe
comunque da spostare a mano il contenuto dei 12.

**Che cosa resta vero, e che cosa perde chi compone.** Un'istanza di `content-showcase` è
editabile nei suoi **contenuti** — testi e immagini sono sottolivelli di un'istanza annidata, e gli
override lì funzionano normalmente. Non è sostituibile il **pannello intero**. Per una fascia
vetrina è esattamente il grado di libertà giusto, ed è anche la forma di `content-stepper`.

⚠ **La scelta dell'utente non è stata disattesa: è stata eseguita fino al punto in cui la misura ha
detto che la seconda metà non era la cosa che sembrava.** Va riportata, perché l'opzione (b) era
stata presentata assumendo che il ri-puntamento fosse un'operazione di carrier — e non lo è.

### ⚠ 75-l · «`banner-campaign` ha zero consumatori» era FALSO, e il colpevole era il mio predicato — ✅ CHIUSA il 16/09

La voce precedente diceva che `banner-campaign` non ha istanze sulle 204 bande mentre il kit la
include su quattro pagine, e proponeva due rami di indagine di cui uno («quattro pagine con una
fascia mancante a Σ 0, cioè una compensazione») era allarmante. **Era tutto sbagliato, e non per
poco**: `banner-campaign` ha **28 istanze su otto pagine** — `landing`, `premium`,
`scheda-default` (3 per banda ciascuna), più `cerca`, `home`, `brand`, `serv-online-pagamenti`,
`serv-online-spedizioni`.

**Il difetto era nel predicato della camminata, ed è una precisazione della regola del tier.**
`CLAUDE.md` dice *«dentro un'INSTANCE si entra solo per raggiungere i suoi SLOT»*, e io l'avevo
scritto come `x.children.filter(c => c.type === 'SLOT')` — cioè **i figli DIRETTI**. Ma lo slot
può stare a qualunque profondità dentro il riflesso: su `content-panel` la catena è

```
INSTANCE content-panel > content-wrap > container > row > SLOT Panel Full > panel > SLOT Content > banner-campaign
```

Lo slot è al **quarto** livello. Il filtro sui figli diretti trova zero e **torna indietro**,
buttando via l'intero sottoalbero — senza fallire, e rispondendo un numero perfettamente
plausibile. È la classe 2 di `CLAUDE.md` nella sua forma peggiore: *un predicato che risponde
«niente» senza fallire*, e su quel niente erano già stati scritti un residuo e due risposte sui
thread.

> **La firma che l'avrebbe fermato prima è una che questo file si è già data e che non ho
> applicato: il conflitto fra due fonti.** Il kit dice che `pills-campaign-alfa-01.html` è incluso
> da quattro pagine di produzione; il censimento diceva zero. *Un censimento che contraddice il
> kit su una famiglia viva non è una scoperta: è un'ipotesi sul censimento* — e il costo di
> verificarla era una camminata su un consumatore, cioè una chiamata.

**Il predicato corretto**, che è ora anche in `CLAUDE.md`: si scende in **tutto**, e si conta solo
ciò che è stato raggiunto **attraverso** uno SLOT dall'ultimo confine d'istanza.

### ⚠ 75-l-bis · E il numero corretto risponde a un'ALTRA domanda — da tenere distinte — ✅ misurata il 25/09 (giro 422)

> **Misurata il 25/09 (giro 422): zero default ereditati.** Il predicato: un figlio di SLOT è *ereditato* se l'ultimo segmento del suo id coincide con un figlio dello slot omonimo nella main dell'ospite, altrimenti è *autorato*. Controllo sul primo esempio: la main `content-panel/column=narrow` ha come default il pannello `21834:5587`, l'istanza porta `…;21856:122587`, quindi autorato. Camminata a qualunque profondità sulle 204 bande: **110 · 111 · 111 · 111** istanze di `panel` raggiunte attraverso uno slot, **tutte autorate**. Con la camminata completa l'asimmetria «57 in più solo su md e lg» non si riproduce: era del predicato vecchio. Nessun ri-puntamento da fare.

Con il predicato giusto `panel` ha **271** istanze sulle 204 bande, contro le **214** del
predicato vecchio. Misurato di quei 57:

- stanno **tutti** sulle bande **md** e **lg**; su xs e sm i due predicati danno lo stesso numero
  (53 e 53). Sono sparsi su 39 combinazioni pagina/tone;
- **puntano tutti a una variante superstite** — `nonSuperstite: 0` — quindi la migrazione del §75
  non ha lasciato orfani, e infatti tutte e 271 leggono oggi `breakpoint: ASSENTE`;
- fra loro ci sono **3 `accent` e 2 `lead`**, cioè i due tone che §75-bis dava a **zero
  consumatori**. Quella frase è falsa.

> ⚠ **E qui ho ripetuto l'errore che stavo correggendo, nel giro stesso in cui lo correggevo.**
> La prima stesura di questa voce diceva che i 57 sono «i default EREDITATI degli slot» e ne
> faceva una tabella di due popolazioni. *Non l'avevo misurato*: era la spiegazione più comoda
> per una differenza che non capivo, scritta nella forma di un fatto. Almeno due dei 57 — i
> `lead` di `landing` e `premium` — sono certamente **autorati**, perché sono i pannelli
> `main-pills-lead` che quelle due pagine hanno nel kit. La distinzione autorato/ereditato resta
> **da misurare**, e va misurata *prima* di ri-puntare qualcosa: un default ereditato non si
> ri-punta, si cambia sulla main — e `instance.overrides` non basta a dirlo, perché è già
> dichiarato incompleto.

*Un numero che non torna chiede una causa, e la prima causa che spiega tutto senza costare una
misura è quasi sempre quella che si scrive e quasi mai quella vera.*

⚠ **Le due risposte già pubblicate sui thread 1923723276 e 1923723228 contengono la frase
sbagliata** e sono state corrette con un secondo messaggio: il verbale di una misura sbagliata non
si cancella, si smentisce dove è stato scritto.

### 76 · I tre commenti di tassonomia su `Layout` — ✅ CHIUSA il 16/09, e due erano già stati eseguiti

Tre commenti aperti dell'utente sullo stesso frame (`18474:9598`, «Layout - Elementi
strutturali»): *«questo non credo dovrebbe stare qui ma in display»* (1920401725), *«questi
dovrebbero stare vicino alle concept b»* (1920403025), *«questo dovrebbe stare in display»*
(1920403773).

⚠ **I pin non risolvono più, e questa è la prima cosa da dire.** Due cadono a `y` **14615** e
**15786** su un frame che oggi è alto **12715**: il frame si è accorciato dal 10/09, e il terzo
(9954) cade sul bordo fra due blocchi. *Una coordinata di commento è una fotografia con una
data, esattamente come un id in un diario* — e un censimento che li risolvesse per posizione
oggi nominerebbe blocchi a caso. I quattro bersagli sono stati identificati **per misura**.

**Il predicato che li trova, ed è la regola del 03/09 letta al rovescio.** Su **18** blocchi,
quattro hanno **zero SLOT e solo vettori**: dipingono e non contengono niente, cioè la
negazione di *«tutta la roba che non dipinge e contiene altra roba è STRUTTURA»*. Gli altri 14
hanno tutti almeno uno slot e non dipingono — stanno bene dove sono, e il censimento dice anche
questo.

**Le destinazioni le decidono gli OSPITI, non il tema** (§8), e su un caso il risultato
**contraddice il commento**:

| blocco | ospiti | page dell'ospite | destinazione |
|---|---|---|---|
| `.animation-objgroup-01` | `hero-intro` ×9, + bande `b01 b03 b04 b05 · Concept B` | Content sections | **accanto a Concept B** ✓ |
| `.animation-objgroup-02` | nessun COMPONENT; banda `b02 · Concept B` | — | **accanto a Concept B** ✓ |
| `.content-pattern` | `abstract-default` ×3, `abstract-registrazione-prelogin` ×3 | Content sections | **Content sections**, non Display |
| `.content-multiwrap-pattern` | `content-multiwrap` ×4 | **Layout** | **resta dov'è** |

> **Due dei tre commenti dicono «display», e la regola non manda nessuno dei due lì.** Il
> pattern del multiwrap ha per unico ospite il multiwrap, che vive su Layout: per la regola
> resta. Il `.content-pattern` va dove vivono le `abstract-*` che lo istanziano, cioè Content
> sections. *Il disaccordo è scritto nella risposta al thread, non appianato: se il criterio
> nella testa dell'utente è diverso da «la casa gliela dà l'ospite», la misura va rifatta su
> quello — ma con la regola scritta oggi Display non è la destinazione di nessuno dei quattro.*

⚠ **E il censimento degli ospiti ha risposto «tre mancanti» prima di essere giusto**, per la
trappola con quattordici occorrenze: il **tetto di profondità** (`d > 6`). `hero-intro` e le due
`abstract-*` stanno più in basso di sei livelli dentro la loro sezione, quindi la prima corsa le
dava introvabili e la conclusione sarebbe stata «`.content-pattern` non ha una casa». Fermandosi
sul **tipo** (`COMPONENT_SET`, e non si entra nelle INSTANCE) le trova tutte e tre.

### ⚠ 76-bis · Ri-censito prima di eseguire, e il quadro era cambiato — 16/09

`CLAUDE.md` dice di ri-censire prima di eseguire, e qui è servito due volte.

**1. Due dei quattro blocchi erano già stati spostati.** `.animation-objgroup-01` e `-02` stanno
su **`Display / Animazioni`**, non più su `Layout`: la sezione «Layout - Elementi strutturali» ha
oggi **16** blocchi contro i 18 che questa voce dichiarava. Cioè i due commenti «questo dovrebbe
stare in display» sono **già soddisfatti**, e la tabella qui sopra — che li mandava «accanto a
Concept B» — descriveva un piano, non lo stato. *Una voce di RESIDUI è una traccia di dove
guardare, mai una descrizione di che cosa è vero adesso: è la seconda volta in un giorno.*

**2. E il censimento degli ospiti andava rifatto comunque**, perché il predicato della camminata
era rotto (§75-l: si entrava in un'istanza solo dai suoi SLOT figli diretti). Rifatto col predicato
giusto, il risultato per i due blocchi che restavano **regge**:

| blocco | ospiti (predicato corretto) | dove sta | dove va |
|---|---|---|---|
| `.content-multiwrap-pattern` | `content-multiwrap` ×4 **[Layout]** | Layout | **resta** ✓ |
| `.content-pattern` | `abstract-registrazione-prelogin` ×3 · `abstract-default` ×3 **[Content sections]** | Layout | **Content sections** |

**Fatto: `.content-pattern` è su `Content sections`.** ⚠ E non dentro una delle due colonne della
sezione `Abstract`, ma **a livello di sezione**: i suoi sei ospiti stanno in **tutte e due** le
colonne (`abstract-registrazione-prelogin` nella prima, `abstract-default` nella seconda), quindi
la *page* è univoca e la *colonna* no. È §8 alla lettera — *quando due candidati hanno lo stesso
diritto, la risposta non è scegliere il più forte* — applicata un livello più in basso di dove la
regola era stata scritta.

Il blocco passa da 4340 a 3718 di larghezza (è `FILL`) e le due varianti del set **non si muovono**
(1334×120 tutt'e due, prima e dopo): l'id del COMPONENT non cambia, quindi nessuna istanza se ne
accorge. `Layout` perde 516 di altezza, `Content sections` ne guadagna 572.

**Cancello identico 4/4.** Igiene verde su tutt'e due le page: fila a `y=0`, partenza da 0, gutter
80, margini `70/40/40/40` uniformi, zero sezioni vuote — la `Composizione` di `Layout` che sembrava
vuota ha sei figli: a dirla vuota era il mio filtro sul prefisso `block `, non la sezione.

### 77 · I due `check` su `ui-elements-form`: uno non era un difetto, l'altro era 1px sulla main — ✅ 12/09

**«check overflow arancione» (1921347926) — NON è un difetto.** L'arancione è un **bordo**:
`.table-responsive.table-overflow-end { border-right: 2px solid #E47701 }` (core.css:11800), e
la classe la mette il **JS** al caricamento se `scrollWidth > clientWidth`
(`poste-it.js:611-615`). Quindi non è una proprietà del componente ma **della banda**.

| | kit | Figma |
|---|---|---|
| **xs** | 10/10 sbordano (505 in 353), bordo `2px rgb(228,119,1)` | 10 con `table-overflow-end`, `strokeRightWeight 2`, `228,119,1`, altri tre lati 0, slot Table 515 in viewport 356 |
| **sm · md · lg** | 0/10 sbordano (1090 = 1090), bordo `0px` | 10 ciascuna, nome nudo, bordo 0 |

Combacia, compreso il dettaglio che il bordo sta **solo a destra**. Niente da scrivere.

⚠ **Ma la domanda era un'altra, e il pin lo diceva.** Il commento sta a `y=16617`, cioè
esattamente sull'attacco della **figcaption**: l'utente non chiedeva *se* il bordo ci sia, ma
**fin dove arriva** — *«non so se la linea arancione debba esserci solo per alcune righe (no
legenda)»*. Rimisurato, e il criterio non è «legenda sì / legenda no»: è **se quel pezzo
SCORRE**.

| | dov'è | larghezza | scorre? | il bordo lo copre |
|---|---|---|---|---|
| `<caption>` | figlio del `<table>`, **dentro** il wrapper | **505,17** (= la tabella) | **sì**: a `scrollLeft 152` il suo left va a **−151** | **sì, ed è giusto** |
| `<figcaption>` | figlia della `.figure-table`, **fuori** | **356** (= il viewport) | no | no, ed è giusto |

*Accanto alla caption c'è davvero contenuto oltre il bordo destro — la caption stessa è tagliata
come le righe — quindi la linea lì porta informazione.* Non è una scelta di stile: è dove sta
l'elemento nel DOM, e Figma lo rispecchia **per costruzione** (la caption nello slot del table,
la figcaption in uno slot di `figure-table`). Numeri: wrap 350 con caption 57 contro 350/57 del
kit, 277 contro 277, 477 contro 478; sulla `figure-table` del pin wrap 440 e figure 541, cioè i
101 della figcaption restano fuori.

**Resta una domanda che è del KIT, non di Figma**: *dovrebbe* la `<caption>` scorrere
orizzontalmente insieme alla tabella? Oggi lo fa perché è un `<caption>` dentro un contenitore
`overflow-x: auto`. Se la risposta è no, è un difetto del kit da segnalare, e la forma sarebbe
una `<figcaption>` fuori dal wrapper — cioè il caso che il kit già usa altrove.

**«check allineamento icone (vale su tutti)» (1921341569) — era sulla MAIN.** L'icona è un frame
**`ABSOLUTE` con vincolo `MIN`**: la sua `y` è un numero scritto a mano, che per costruzione non
può seguire la prima riga. `large` porta 22,6 e il kit dà **22,59** (esatto); `medium` portava
**18,4** contro **19,39**. Corretto su **24 varianti su 24**, zero altezze mosse, quattro
impronte identiche al baseline.

> ⚠ **Avevo letto l'allineamento del `wrap` e l'avevo chiamato allineamento dell'icona.** Il
> primo censimento diceva «`large` usa MIN, `medium` usa CENTER» e da lì avevo proposto di
> uniformare i due allineamenti: `MIN`/`CENTER` erano il `counterAxisAlignItems` del **wrap**, e
> l'icona è `ABSOLUTE` in tutti e due i casi — quindi non c'era nessun allineamento da
> uniformare, solo un numero sbagliato di 1px. *Una proprietà letta sul nodo sbagliato produce
> una diagnosi che ha la forma giusta e il bersaglio sbagliato.*

⚠ **E il modello scelto con l'utente non riproduce il kit: dichiarato invece che costruito.**
Avevamo deciso «riga HUG sull'interlinea, icona centrata dentro». Misurando le due posizioni che
il kit produce su `medium` — **19,39** e **23,39** — si vede che hanno la **stessa interlinea
(24)** e la **stessa prima riga (24 alta)**: a cambiare è la composizione della **line box**,
perché l'icona è uno `span` inline `vertical-align: middle` **alto 32** dentro una riga da 24.

| | rect prima riga | centro riga | centro icona | Δ |
|---|---|---|---|---|
| `medium` caso base | 23,39 → 47,39 | **35,39** | **35,39** | **0** |
| `medium` altro caso | 31,39 → 55,39 | 43,39 | 39,39 | −4 |
| `large` | 28 → 52 | 40 | 38,59 | −1,41 |

*La riga scende di 8 e l'icona di 4 — esattamente la metà, che è la firma dell'allineamento
inline.* Una riga che hugga l'interlinea non può dare quella metà, perché l'interlinea nei due
casi **è identica**: il carrier non esiste in Figma. Scritto quindi il valore del **caso base**,
che è ciò che la main rende, e il limite resta **nominato**.

Risposte sui thread: 1923660014 · 1923660018.

### 78 · Quattro decisioni dell'utente eseguite: `outcome`, il frame `Hero`, la caption dichiarata — ✅ 12/09

Quattro domande poste con la misura in mano, e quattro risposte. Tre eseguite in questo giro, la
quarta (i nomi degli `abstract-*`) è una migrazione e resta aperta qui sotto.

**1. La `<caption>` che scorre è VOLUTA** (decisione dell'utente). Scritta nelle descrizioni di
`table` (10697:238) e `figure-table` (10698:192), in forma stabile — **zero entità** dopo la
scrittura. *Il fatto che si dichiara è la coppia*: la `<caption>` è figlia del `<table>`, sta
dentro il wrapper, è larga quanto la tabella e scorre, quindi il bordo arancione la copre ed è
giusto; la `<figcaption>` è figlia della `.figure-table`, sta fuori, è larga quanto il viewport e
non scorre, quindi il bordo non la copre. Chi vuole una didascalia ferma usa la seconda.

**2. `outcome` ha un frame suo su Feedback.** L'ancora è `#content-outcome` (core.css:4782), non
`.box-messages`: non è un messaggio di stato, è la pagina di esito di un funnel. Frame creato
nella forma degli altri (`_Status`, `Divider`, `Title`, VERTICAL gap 24, pad 70/40/40/40), blocco
spostato **1578×2282 prima e dopo**. «Messages» scende 8404 → 6098. Fila della page in ordine
alfabetico — Messages · Outcome · Progress · Tag — `y=0`, gutter **76** uniforme, zero
sovrapposizioni.

> ⚠ **E cercando dove metterlo ho trovato quello che sembrava un doppione e non lo è.** Su
> `Content sections` c'era già un frame «Outcome», ma contiene **`content-outcome`**, che è la
> **fascia** (uno SLOT `wrap` con dentro un `content-wrap`, tier CONTENT, consumatore
> `form-esito-01`); `outcome` è il **contenuto** che ci sta dentro, con le sue quattro varianti —
> e la descrizione di `content-outcome` lo dice già. *Due tier dello stesso elemento del kit non
> sono una duplicazione: sono il guscio e ciò che ci va.* Il frame delle fasce è stato rinominato
> **«Content outcome»**, così due frame non portano più lo stesso nome.

> ⚠ **E il mio censimento dei consumatori diceva `outcome: []`.** Non perché non ne abbia: perché
> il predicato faceva `return` al primo match, e `outcome` sta **dentro** `content-outcome`.
> *Un censimento che si ferma al primo componente trovato non conta ciò che quel componente
> contiene.*

**3. Il frame `Hero`, e l'incoerenza era all'incontrario.** `hero-content-double` ha per ancora
`#carousel-hero-double`, non `#content-abstract`: separarlo era **giusto**. A stare nel posto
sbagliato erano `hero-intro` e `hero-homepage`, che sono heroes anche loro e stavano dentro
«Abstract». «Hero content double» è diventato **«Hero»** e li contiene tutti e tre; `hero-intro`
(4675×4918) e `hero-homepage` (1964×3419) spostati **intatti**. «Abstract» scende 13009 → 8011 e
resta coi soli `abstract-*`. Il frame si è allargato dello **sbordo esatto** (1914 → 4755), come
la regola prevede, e la fila di `Content sections` è stata ricollocata: Abstract · Banner campagna
· Content cards · Content outcome · Content pills · Content search · Content stepper · Hero ·
Showcase, `y=0`, gutter 76, zero sovrapposizioni, zero materiale sciolto.

> **Di passaggio, un difetto d'ordine che la page aveva già**: «Content stepper» stava in fondo
> alla fila invece che fra «Content search» e «Hero». *Ricollocare una fila trova i difetti della
> fila, non solo quelli che hai introdotto tu.*

**Cancello**: quattro impronte identiche al baseline dopo ognuno dei tre passi
(1451243761 · 3716707128 · 1553767267 · 3976820568).

**4. RESTA APERTA — i nomi degli `abstract-*`, e la decisione è «una famiglia sola».** L'utente ha
scelto di fondere `abstract-my-poste`, `abstract-myposte-conti` e `abstract-myposte-bacheca` in
`abstract-default`, aggiungendo `has-greeting`, `has-account-states`, `has-search` ai suoi otto
booleani. È la regola del 31/07 — *una famiglia con assi ortogonali invece di N famiglie
parallele* — e toglie tre set dalla libreria. La misura che la rende possibile: **tutte e quattro
hanno la stessa ancora `#content-abstract`** e differiscono solo per ciò che aggiungono.

| set | aggiunge | varianti | consumatori da migrare |
|---|---|---:|---|
| `abstract-my-poste` | saluto + ultimo accesso + `box-message-head` | 4 | da censire |
| `abstract-myposte-conti` | stato dei conti | 3 | da censire |
| `abstract-myposte-bacheca` | campo di ricerca + bottone | 4 (asse `option`) | da censire |

⚠ **Non è una rinomina: è una migrazione con swap dei consumatori**, e va fatta col censimento
degli ospiti prima e il cancello dopo. ⚠ E `abstract-myposte-bacheca` ha un secondo asse
(`option`) che le altre non hanno: va deciso se sopravvive come booleano o se si perde.

---

## §79 — La fusione degli `abstract-*`: due set su tre, e i due booleani che non servivano (12/09)

Esecuzione della decisione §78.4 («una famiglia sola, booleani»). **Il censimento fatto prima di
eseguire ha cambiato la forma della fusione**, ed è la conferma dell'avvertenza in testa a questo
file: *una voce è una traccia di dove guardare, mai una descrizione di che cosa è vero adesso.*

### Il censimento dei consumatori

Camminata **esplicita** su `.children` con `skipInvisibleInstanceChildren = false`, entrando in
un'INSTANCE solo attraverso i suoi SLOT, su **tutte e 17 le page**. Risultato: **16 istanze su 4
pagine, e zero fuori da `Pages`** — nemmeno nei blocchi di documentazione, che mostrano i
COMPONENT_SET e non loro istanze.

| set | istanze | dove |
|---|---:|---|
| `abstract-my-poste` | 4 | `index · MyPoste` |
| `abstract-myposte-conti` | 8 | `bpol/conti`, `bpol/carte` |
| `abstract-myposte-bacheca` | 4 | `bacheca · Bacheca` |

### Due dei tre booleani proposti gatavano contenuto DUPLICATO

`abstract-myposte-bacheca` portava `list-inline-basic` + `text-field-search` + `button-solid`;
`abstract-myposte-conti` portava «Account States», che sono due `link-lever`. Nel kit **nessuno dei
due sta in `#content-abstract`**: stanno in `#content-filter` (`bacheca.shtml:69-95`,
`conti.shtml:81-95`), che è una fascia diversa e che in Figma **era già modellata** dalla `content`
subito sotto — l'ho aperta, contiene esattamente quei pezzi. E **dodici consumatori su dodici li
spegnevano**.

Quindi `has-search` e `has-account-states` non erano da costruire: quel contenuto era da
**eliminare**. Ed è caduta con loro anche la domanda sull'asse `option` di `bacheca`, che ha **un
solo valore** (`option=close`) e non discrimina niente: la cosa che avrebbe dovuto aprire è il campo
di ricerca, che esce dal componente.

> **Il rilevatore non è «chi accende», è «chi SPEGNE».** Un censimento sulle property accese
> avrebbe detto che i tre set differiscono per contenuto; quello che ha chiuso il caso guarda i
> nodi che ogni consumatore mette a `visible: false`, ed è la forma già scritta in `CLAUDE.md`
> («quando ogni consumatore SOVRASCRIVE la stessa cosa, il difetto è della main») applicata allo
> spegnimento invece che alla scrittura.

> ⚠ **E la divergenza era già scritta in `code-connect/pagine/README.md`**, riga 53: *«Intestazione
> e filtri sono due `.content` distinti … In Figma sono disegnati come un blocco unico»*. Era vera
> e ferma da settimane, in un file che si apre quando si scrive un template e non quando si
> censisce un set.

### Che cosa è stato fatto

1. **`bacheca` → `abstract-default`** (4 istanze). Quello che rendeva davvero era breadcrumb + h1,
   cioè `abstract-default` con `has breadcrumb` e tutto il resto spento. Altezze identiche alla
   cifra: container **83 · 83 · 109 · 121** e padding esterno **40 · 72 · 80 · 80**, cioè
   **123 · 155 · 189 · 201** come prima.
2. **`abstract-default` ha ora una `row`**, lo SLOT **`Side`** con `has-side` (spento di default) e
   **`has-title`**.
3. **`conti` e `carte` → `abstract-default`** (8 istanze), con la colonna destra autorata nello
   slot. Il modello regge **senza morsetti**: col blocco titolo `FILL` senza minimo, la soglia di
   wrap la detta la larghezza del contenuto dello slot, e i conti tornano —
   `720−24−286 = 410`, `940−24−378 = 538`, `1140−24−461 = 655`, cioè le colonne del kit.
4. **`abstract-my-poste` → `abstract_my-poste`**, e resta un set suo (decisione dell'utente, v. sotto).
5. I due set vuoti sono marcati **`⛔ DEPRECATO`** con la misura nella descrizione; la cancellazione
   la fa l'utente dall'interfaccia, perché `remove()` via script lascia un ghost.

**Cancello**: quattro impronte identiche al baseline dopo ognuno dei tre passi
(1451243761 · 3716707128 · 1553767267 · 3976820568). `tsc` pulito, `check_template_props` «nessuna
property letta e non dichiarata», `check_template_enums` zero drift su 185 template.

### Perché la terza fusione si ferma — decisione dell'utente, 12/09

`abstract-my-poste` chiedeva un **asse nuovo**, non un booleano: il padding esterno della fascia è
**88 · 104 · 104 · 104** contro i **40 · 72 · 80 · 80** di `abstract-default`, e viene da
`concept-app mode-reverse content-pattern pattern-01` sul `#content-abstract` di `index.shtml` —
cioè da una **classe**, non da una scelta locale. In Figma un booleano non può pilotare un padding:
può farlo solo una variabile per modo, e il modo lì è il breakpoint. Servirebbero **8 varianti
invece di 4** per servire **una pagina sola**.

L'utente ha scelto di fermarsi a due su tre, e la ragione sta già in questo progetto: *una property
opzionale che il kit non esercita mai è un secondo carrier per una scelta che il kit fa altrove.*
Il nome prende l'underscore — `abstract_my-poste`, «stesso componente, altro contesto» — e il
template Code Connect lo segue.

### Aperte (§79)

> 🟡 **Triage del 25/09 (giro 422)**: a chiusa (i due set deprecati non sono più nel file, fotografia del 24/09); b chiusa con riserva (igiene verde il 16/09, da ricontrollare con una lettura); c dichiarata (condizionale, nessun bisogno oggi).

- **a.** I due set `⛔ DEPRECATO` vanno **cancellati dall'interfaccia** alla prossima pubblicazione.
- **b.** Il blocco di documentazione su `Content sections` contiene ancora i due set deprecati:
  quando spariscono, la fila della page va ricollocata (passo 4 del ciclo).
- **c.** `abstract_my-poste` non ha una `row` né lo slot `Side`: se un giorno servisse una seconda
  colonna là dentro, la forma è quella di `abstract-default`.

---

## §80 — Il push della colonna si può sostituire con la centratura? (verifica, 12/09)

Domanda dell'utente: *«invece di avere il push della colonna, si può mettere semplicemente
sempre l'allineamento al centro?»* Verifica fatta, **non eseguita**: la risposta è sì su 120
nodi su 124, con tre limiti da scrivere e un difetto trovato di passaggio.

### Che cos'è il push oggi, misurato

**In Figma il `push-1` non sposta niente.** È un BOOLEAN di `grid-column` (`push-1#22070:0`)
il cui unico nodo è il carrier 0×0 aggiunto il 10/09 per far pubblicare il componente: lo
legge **solo Code Connect**, che emette `col-md-push-1`. Lo scostamento vero lo fa il
`paddingLeft` della **riga**, legato a uno dei tre `tech/grid/width/container/col-{sm,md,lg}-push-1`.

**Nel kit il push È una centratura** — misurato sul DOM renderizzato con
`tools/gate/sonda_push.mjs`, non dedotto dal CSS:

| banda | scatola sx | scatola dx | contenuto sx | contenuto dx |
|---|---:|---:|---:|---:|
| sm | 50 | 50 | 62 | 62 |
| md | 68,33 | 68,34 | 80,33 | 80,34 |
| lg | 85 | 85 | 97 | 97 |

### I numeri che decidono

- **124 nodi** portano un padding di push (120 su `Pages`, 4 sulle page di libreria), e
  **tutti e 124 hanno UN figlio solo** — la condizione esatta sotto cui «padding a sinistra»
  e «centrato» coincidono.
- **Il booleano `push-1` ha zero consumatori**: le 72 istanze di `grid-column` del file sono
  tutte `xs-12 push=false`.
- **L'aritmetica**: centrato = `(content/col-12 − content/col-10) / 2` → **64 · 62 · 80,5 · 97**;
  il token dà **64 · 62 · 80 · 97**. Tre bande identiche, e a md il centrato è **più vicino al
  kit** (80,33) di quanto lo sia il token.
- **Il movimento totale del cambio è quindi +0,5 px, e solo a md.** ⚠ Il cancello delle
  altezze **non può vederlo per costruzione**: è uno spostamento di sola larghezza.

**Il guadagno** non è mezzo pixel: spariscono **tre variabili** e, soprattutto, sparisce la
scelta *quale delle tre* — che oggi dipende dalla ricetta della colonna e si fa a mano. La
centratura è una cosa sola e vale a tutte le bande, perché dove la colonna è 12/12 centrare è
un no-op.

### I tre limiti, da scrivere se si esegue

1. **«Sempre» no: il predicato è «riga con UNA colonna più stretta di 12».** Una riga
   Bootstrap non deve chiudersi a 12 — `5+6` lascia 97 px vuoti ed è legittimo (CLAUDE.md) —
   e lì `CENTER` sposterebbe di mezzo slot. Oggi la condizione è vera 124 volte su 124, ma la
   regola va scritta col suo predicato, non come una convenzione universale.
2. **Nel kit il push non è sempre una centratura.** Su **143 elementi con un push**, **95 sono
   centrati e 48 no**: i `push-7`/`pull-5` sono **coppie di riordino** fra due colonne, non
   offset. Nessuno dei 48 è modellato da `grid-column`, che ha una sola ricetta a dieci
   (`xs-12-md-10`), quindi oggi non morde — ma modellare un riordino con la centratura sarebbe
   sbagliato.
3. **Il booleano resta.** Il suo lettore sta **fuori da Figma**: Code Connect emette
   `col-md-push-1`, che è il markup vero del kit. È la voce già scritta in CLAUDE.md —
   *«nessun nodo la referenzia» non è la definizione di orfana; la definizione è «nessuno la
   legge»*. ⚠ E un booleano **non può pilotare un allineamento** in Figma (solo `visible`,
   testo, instance-swap e varianti sono pilotabili da property): quindi la centratura sarebbe
   una **convenzione di composizione** sulla riga autorata, non una property — e nulla
   impedirebbe a un autore di centrare senza accendere il booleano, o viceversa.

### ⚠ E la verifica ha trovato un difetto che non stavo cercando

Su **`cerca-mappa-risultati`** (una riga, quattro bande) il `col` è legato a
**`container/col-md-10`** — la larghezza **con** gutter — mentre gli altri 120 usano
`content/col-N`. Con `padding: 0` e posizionato a 80, quella colonna rende **23 px più larga**
del kit: a md occupa `80 → 883` dove il kit dà `80,33 → 859,67`.

Non è un problema di allineamento, è il **legame sbagliato**: il nodo porta la misura della
scatola ed è posizionato con la coordinata del contenuto. È §5, *«il numero giusto misurato
dall'ORIGINE sbagliata»*.

> ⚠ **E la centratura lo NASCONDEREBBE.** Centrando, quel nodo diventerebbe simmetrico
> (68,5 / 68,5) e sembrerebbe a posto, restando largo un gutter di troppo. *L'asimmetria che
> oggi produce è l'unico sintomo che lo rivela*: va corretto **prima** del cambio di modello,
> non dopo.

### ✅ Chiusa il 12/09 — e la voce qui sopra descriveva male ciò che aveva misurato

**a, b e c sono tutte e tre fatte**, ma il giro che le chiude ha dovuto prima ri-misurare, e
tre affermazioni della voce non reggono. Cancello identico 4/4 prima e dopo
(`1451243761 · 3716707128 · 1553767267 · 3976820568`, 204 frame, zero sbordi,
`scratchpad/gate-provamatteo/after5/`).

**(a) era già eseguita.** La sessione interrotta dal limite ha applicato tutto dopo l'ultimo
messaggio: oggi i 120 nodi portano `paddingLeft` **letterale 0** e rendono centrati. Il
rilevatore non è un ricordo, è il **confine**: i 4 nodi su `sm-push-2`, che questa voce
escludeva esplicitamente dal lotto, avevano ancora il legame. *Un censimento difettoso non
riproduce il confine di un piano; un'esecuzione sì.* È la stessa regola già scritta in
`CLAUDE.md` per il timeout — **dopo un'interruzione si rilegge lo stato, non si ri-esegue** —
estesa da «un `use_figma` andato in timeout» a «una sessione tagliata a metà».

**(c) l'hai eseguita tu dall'interfaccia**, e si vede dalla lista: delle cinque variabili di
push presenti a inizio giro ne restano **due**, e le tre sparite sono **esattamente** le tre
che questa voce nominava (`container/col-{sm,md,lg}-push-1`). Due di loro rispondono ancora a
`getVariableByIdAsync` pur essendo assenti da `getLocalVariablesAsync`, che è la firma della
**deleted-but-still-bound**; la terza non risolve più. Nessuna aveva legami, quindi la
cancellazione è pulita.

### ⚠ Le tre affermazioni che non reggono

1. **«124 nodi portano un padding di push» era una descrizione sbagliata di una popolazione
   giusta.** I nodi sono quelli — 120 + 4 — ma 120 di loro il padding **non ce l'hanno**: la
   centratura la fanno `counterAxisAlignItems: CENTER` su una riga VERTICAL più un figlio
   `FILL` con `maxWidth`. Il numero era giusto e il meccanismo no, che è la classe §5 —
   *il valore giusto sul carrier sbagliato*, vista dal lato della lettura.
2. **I token di push erano cinque, non tre.** `container/col-sm-push-2` e
   `tech/grid/push/xs-0-sm-0-md-2-lg-3` non sono nominati da nessuna parte in §80, e il
   secondo sta su righe a **DUE figli** — cioè contraddice da solo il «tutti e 124 hanno un
   figlio solo» su cui la voce fonda l'equivalenza fra padding e centratura.
3. **«124» non era un conteggio di nodi ma di nodi visti da una camminata inaffidabile.** Una
   lettura di `boundVariables` fatta scorrendo 64 968 proxy interni d'istanza con
   `findAllWithCriteria` ha riportato **64 hit dove ce n'erano 8**, e le sei firme in più
   nominavano `paddingLeft` su nodi il cui `paddingLeft` non è legato affatto. La stessa
   camminata rifatta un'ora dopo ha dato 8. Il correttivo è in `CLAUDE.md`.

### Che cosa dice il kit, misurato (e «sempre» resta no)

`tools/gate/sonda_col_sola.mjs` — strumento nuovo, il **gemello** di `sonda_push.mjs`: quella
filtra su `[class*="-push-"]` e quindi, per costruzione, non può vedere le colonne strette
**senza** push, che sono proprio quelle su cui centrare sarebbe sbagliato. 23 pagine × 4 bande,
misure in `scratchpad/push-centratura/kit-colonne-singole.tsv`:

| colonna sola, più stretta della riga | n | resa |
|---|---:|---|
| **con** push | **90** | CENTRATO |
| con push | 2 | asimmetrico (le coppie `push-7`/`pull-5` di `brand`: riordino, non offset) |
| **senza** push | **62** | **a sinistra** |
| senza push | 6 | a destra (`col-xs-12 col-sm-8`) |

Cioè su 160 casi la centratura è giusta 90 volte e **sbagliata 68**. Il predicato non è «una
colonna sola» ed è più stretto di come §80 lo scriveva: è **«la colonna è spinta di
esattamente metà dell'avanzo»**. Il riferimento va preso sulla **riga**, non sul `.container`:
una riga annidata sta dentro una colonna già spostata, e misurare contro il container esterno
somma lo scostamento del padre a quello del figlio (è la regola della *rampa come prodotto
della catena*, vista sulle posizioni invece che sulle larghezze).

**Il controllo che la migrazione eseguita non avesse ecceduto**: nessuna riga Figma a figlio
singolo con un legame di larghezza è centrata su una rampa che il kit allinea a sinistra —
le `col-xs-9`, `col-sm-7` e `col-sm-6 col-md-7` del kit non sono modellate così. Verificato
sulle 17 sezioni di `Pages`.

### Fatto in questo giro

- **`cerca-mappa`, 4 col**: `maxWidth` da `tech/grid/width/container/col-md-10` (803/970, la
  scatola **con** gutter) al gemello di contenuto `tech/grid/width/content/col-md-10`
  (779/946). È lo stesso difetto che §80 aveva trovato e corretto sulla **sola** pagina
  sorella. Dopo: md `779` con sx/dx **80,5 / 80,5** (era 803 a sx 68,5), lg `946` a **97 / 97**;
  il kit dà 779,33 a 80,33 / 80,34. Altezze ferme (md 1775, lg 1753).
- **`assistenza-home`, 8 righe**: dal padding alla centratura — `counterAxisAlignItems` sulle
  4 verticali a un figlio, `primaryAxisAlignItems` sulle 4 orizzontali a due card, perché lì
  lo scostamento è del **gruppo** e il carrier è l'asse primario. A md la riga a figlio singolo
  passa da **161 / 160** a **160,5 / 160,5** (kit 160,66 / 160,69): la centratura non è solo
  un modello unico, è mezzo pixel più fedele. Le altre sette righe a pixel invariati.
- **Un modello solo in tutto il file**: `residuiPush: 0` su 19 439 nodi.
- Le due variabili rimaste (`container/col-sm-push-2` e `tech/grid/push/xs-0-sm-0-md-2-lg-3`)
  sono ora a **zero consumatori su cinque carrier** — alias fra variabili, legami da stile,
  `node.boundVariables`, alias su component property, **default dichiarato dei set** — e sono
  marcate `⛔ DEPRECATA` con la misura nella descrizione.

### ✅ Le quattro code, chiuse tutte lo stesso giorno (12/09, dopo le risposte dell'utente)

**§80-a — le due variabili cancellate.** `container/col-sm-push-2` e
`tech/grid/push/xs-0-sm-0-md-2-lg-3`, con la guardia sugli alias entranti e sui legami da stile
dentro la stessa passata: **1039 → 1037**, e nel file non resta **nessuna** variabile con `push`
nel nome. Le altre tre le aveva già cancellate l'utente dall'interfaccia.

**§80-b — il BOOLEAN `push-1` rimosso** (decisione dell'utente). Con lui gli **otto** frame
`push-1 · carrier per Code Connect` (0×0, uno per variante) che gli servivano solo per far
pubblicare `grid-column`, e il ramo del template `layout-grid-column.figma.ts`. `grid-column`
resta con `content` (SLOT) e `recipe` (VARIANT), tutt'e due con un nodo: pubblicabile.

> **La guardia che autorizza la rimozione non è «nessun nodo la referenzia»: è «che cosa cambia
> nell'output del suo unico lettore».** Tutte e **72** le istanze del file avevano
> `push-1 = false`, quindi il template emetteva lo stesso markup a prescindere — e la rimozione
> non cambia **un carattere**. Il controllo sta nella passata che scrive, e solleva se ne trova
> una accesa.

> ⚠ **E la cautela che avevo espresso era sovrastimata.** Avevo scritto che togliere il
> booleano «romperebbe l'ancora», perché nel kit `col-md-push-1` c'è 89 volte. Falso: il push
> **strutturale** lo emettono già come stringhe letterali i template che lo possiedono —
> `hero-intro` (`col-sm-5 col-sm-push-7` / `col-sm-7 col-sm-pull-5`), `outcome`
> (`col-sm-10 col-sm-push-1`, `col-sm-8 col-sm-push-2`), `card-detailed-bg`. A sparire è solo la
> versione **parametrica** su una `grid-column` sciolta, che nel kit non esiste come forma
> composta a mano. *Un'obiezione basata sul conteggio di una classe nel kit non regge finché non
> si guarda CHI la emette: la stessa classe può avere già tre portatori.*

**§80-c — le righe centrate senza legame di larghezza: erano 32, e sono tutte GIUSTE.** Non
serviva una correzione, serviva l'ancora, e per tutt'e due le famiglie è esplicita:

| dove | n | il figlio | ancora |
|---|---:|---|---|
| `assistenza-home` | 24 | un'icona `ico-generic-*` FIXED 64 | la card è `panel-cards-default-icon **mode-center**` |
| `brand · Pagina Brand` | 8 | `btn-container **btn-container-center**` HUG | `.btn-container-center { text-align: center }` (`core.css:9899`) |

Nessuna delle due è una colonna Bootstrap, quindi il predicato di questo giro non le toccava
davvero: la mia preoccupazione — «il kit su quelle pagine ha anche colonne a sinistra e a
destra» — era vera ma riguardava **altre** righe, quelle con il legame di larghezza, già
coperte. *Il censimento che apre una voce e quello che la chiude possono avere lo stesso
numero e popolazioni diverse: qui il discriminante non era l'allineamento, era «questo figlio
è una colonna?».*

**§80-d — la tavola di Foundations resta com'è**: `Demo › Tabella` documenta `col-md-push-1` e
`col-lg-push-1` come **classi del kit**, vive e 89 volte, con la loro glossa «Offset da MD in
poi». Non è una cache di nomi di token, quindi la cancellazione dei token non la tocca.

**Cancello dopo tutte e quattro**: impronte identiche (`1451243761 · 3716707128 · 1553767267 ·
3976820568`), 204 frame, zero sbordi; `tsc` 0, `check_template_variants` 0,
`check_template_enums` zero drift su 185, `check_template_props` nessuna property letta e non
dichiarata su 346, `copertura_cc` zero orfani non dichiarati.

⚠ **Decima occorrenza del timeout che aveva applicato tutto**: la chiamata che rimuoveva
property e carrier ha risposto timeout, e la rilettura l'ha trovata **completa** — zero
riferimenti `visible` penzolanti. Riletto lo stato, non ri-eseguito.

## §81 — Il gate delle varianti era rosso su quattro voci, e tutte e quattro erano la fotografia (12/09)

Trovato di passaggio chiudendo §80: `node tools/check_template_variants.mjs` rispondeva
**PROBLEMI: 4**, su un ramo in cui non avevo toccato né un template né un component set.

| voce | verdetto |
|---|---|
| `button-group-default` · asse `align` «ASSE ASSENTE» | **fotografia vecchia** — il set live ha `align: center, right, left` |
| `footer` · `area` «CHIAVI MORTE: privata» | **fotografia vecchia** — il set live ha `area: pubblica, privata, funnel` |
| `footer` · `area` «VALORI NON MAPPATI: privata-dispositive-VOL-preventivatori» | **fotografia vecchia** — quel valore nel set live non c'è |
| `footer-mico` · idem | **fotografia vecchia** — il set live ha il solo `pubblica` |

Lo snapshot (`scratchpad/cc/varianti-vive.txt`) era stato rigenerato al **quinto** giro (`7a61c66`)
e l'asse `align` è nato al **settimo** (`9bbdfb9`): la riga 5 diceva
`9187:14807=responsive:false,true;layout:inline,stacked` mentre il set ne ha tre di assi. Cioè il
commit che aggiunge un asse lascia rosso il gate che lo verifica, e nessuno se ne accorge finché
non lo si esegue — *un gate citato non è un gate eseguito.*

**Rigenerato** dal Plugin API, una `use_figma` per page in parallelo (il tool commutava page dentro
un ciclo, che la skill `figma-use` vieta). Ora **PROBLEMI: 0**, `check_template_enums` zero drift su
185 template, `tsc` pulito.

> **Il perimetro di una fotografia va dichiarato dentro la fotografia.** La lista di nomi di page
> del tool diceva ancora `Fasce content (WIP)`, che dal riordino si chiama `Content sections`: un
> `find` su un nome che non esiste risponde `undefined` e il ciclo va avanti, quindi il modo in cui
> questo snapshot muore è **per omissione silenziosa**, non per errore. È la stessa trappola già
> pagata il 09/09 e già scritta nei commenti del tool — sopravvissuta perché il rimedio era una
> nota e non del codice. Ora in testa al file c'è il perimetro con il conto dei set per page (167),
> che è l'unica cosa che rende leggibile un buco.

> **E due set mancano rispetto alla fotografia vecchia, per due ragioni diverse, verificate una per
> una**: `3988:100021` non risolve più (cancellato), `4028:131786` è il ghost
> `⛔ DEPRECATO — abstract-myposte-conti` che l'utente ha staccato dalla page — `parent: null`,
> `removed: false`, esattamente la forma che `CLAUDE.md` descrive per `remove()` su un COMPONENT.
> Nessuno dei due è citato da un template. *Un set che sparisce da un censimento per page non è
> per forza cancellato: può essere vivo e senza casa.*

### §81-bis — E i cinque cancelli, eseguiti tutti (12/09, col `FIGMA_TOKEN` dell'utente)

`copertura_cc` chiede un token REST e per questo era rimasto fuori da diversi giri. Eseguito:

| cancello | esito |
|---|---|
| `check_template_variants` | **PROBLEMI: 0** (dopo la rigenerazione di §81) |
| `check_template_enums` | **nessun drift**, 185 template |
| `check_template_props` | **nessuna property letta e non dichiarata**, 346 template, 5 nodi assenti *dichiarati* |
| `copertura_cc` | **0 orfani non dichiarati**, 0 scoperti deprecati, 6 orfani dichiarati, **15 scoperti produttivi** (il backlog noto, invariato) |
| `npx tsc --noEmit` | **0** |

> **Due fotografie nello stesso repo, e solo la più vecchia era stantia.** Rigenerati dalla REST
> anche `component-props.json` e `component-props-ricco.json`: escono **identici byte per byte** a
> quelli in repo, perché li aveva già rifatti il giro precedente (`04f4646`). `varianti-vive.txt`
> era invece fermo al quinto giro (`7a61c66`). *La staleness non è una proprietà del repo né dello
> strumento: è una proprietà di ogni singola fotografia, e va letta sulla sua data — il che vuol
> dire che «gli snapshot sono freschi» non è mai una risposta, «questo snapshot è del …» sì.*

⚠ Il token è stato passato **in ambiente sulla singola chiamata** e non compare in nessun file del
repo (verificato con un `grep` sul valore, non sul segnaposto). Essendo transitato in chiaro nel
transcript di una sessione remota, va comunque **rigenerato in Figma**.

## §82 — Che cosa di `Layout` viene usato davvero, e che cosa fa differenza (censimento, 12/09)

Domanda dell'utente: *«capire cosa in layout viene effettivamente usato E FA LA DIFFERENZA nella
costruzione delle pagine. Vedo ricette che si somigliano troppo, con valori che probabilmente
vengono applicati in locale e non tramite variabile.»*

Tradotta in tre predicati, perché «si somigliano troppo» da solo accusa mezza libreria — su questo
file «firma strutturale identica» ne accusa 555 su 990, cioè descrive sé stesso:

1. **viene usato?** — consumatori camminando le 204 bande, non `getInstancesAsync`;
2. **fa differenza?** — che cosa cambia fra varianti sorelle, radice **e** figli;
3. **chi porta il valore?** — legato o scritto sul nodo.

⚠ **Perimetro dichiarato**: la camminata entra in un'INSTANCE **solo attraverso i suoi SLOT**,
quindi un componente di Layout usato dentro gli interni di un altro componente è invisibile per
costruzione. Per gli atom (`.tab-panel`, `.offcanvas-panel`, `.content-*-pattern`) «zero in
composizione» è atteso e **non è un finding**; per `grid-row`, `grid-column`, `panel` e `content`,
che sono componenti di composizione, lo è.

### 1. Il numero di testa: la libreria di Layout non è usata dove conta

| | a mano | istanze | grezzo |
|---|---:|---:|---:|
| righe (`row*`) | **1016** | 171 | **86%** |
| colonne (`col*`) | **1214** | 247 | **83%** |

E le istanze che ci sono usano **una ricetta sola**: `grid-row recipe=base` **171 su 171**,
`grid-column recipe=xs-12` **247 su 247**. Cioè le altre quattro ricette di riga e le altre sette
di colonna hanno **zero consumatori in composizione**.

> **Due misure indipendenti che tornano alla cifra.** Il censimento dell'uso (per
> `mainComponent.parent`) e il conteggio grezzo-vs-istanza (per `type`) sono passate diverse e
> danno **171** e **247** tutt'e due. Non è una conferma di comodo: è il controllo che il
> predicato «è un'istanza di Layout» e il predicato «si chiama `row`/`col` ed è un FRAME»
> partizionino davvero la stessa popolazione.

⚠ **E questo ri-apre §65.** Quella voce — *«Le pagine di esempio autorano righe e colonne a
mano»* — è segnata «i QUATTRO passi CHIUSI il 09/09». I passi saranno anche stati fatti, ma la
migrazione **non è arrivata**: 86% e 83% non sono un residuo, sono lo stato. Va ri-misurata prima
di citarla, che è la regola generale su ogni voce di questo file.

### 2. `grid-row` è un 2×2 enumerato come cinque valori

Diffando i **figli** e non solo la radice, le cinque ricette differiscono per **un campo ciascuna**:

| ricetta | margine sopra | gap verticale fra le linee | usata |
|---|---|---|---:|
| `base` | — | `itemSpacing → g/gutter-width` | **171** |
| `spaced` | `paddingTop → c/main/row-space/margin-top` | — | 0 |
| `fixed` | — | `counterAxisSpacing → spacing/4` | 0 |
| `spaced-fixed` | `paddingTop` | `counterAxisSpacing → spacing/4` | 0 |
| `card-group` | — | `counterAxisSpacing → spacing/3` | 0 |

Sono **due domande indipendenti** — *ha il `row-space` sopra?* e *quale gap fra le linee?* —
enumerate nei loro esiti. È esattamente la lezione del 31/07 già scritta in `CLAUDE.md`: *si
fattorizzano le domande, non si enumerano gli esiti*; e `spaced-fixed` è la prova, perché il suo
nome **è** la congiunzione degli altri due.

### 3. Un asse che non fa niente, e uno che forse

- **`.content-multiwrap-pattern`, asse `bordo`**: 4 varianti (`pattern` × `bordo`), e diffando i
  figli restano **due** gruppi — `bordo=top` ≡ `bordo=bottom` per tutt'e due i pattern. L'asse ha
  due valori che producono lo stesso albero. O è morto, o doveva fare qualcosa e non lo fa.
- **`.offcanvas-panel`, asse `level`**: `none|0|1|2`, e le quattro varianti sono **identiche**
  radice e figli (`metadata/panel-id`, `metadata/menu-name`, SLOT `Items`). Da misurare più a
  fondo del secondo livello prima di concludere.

### 4. I valori scritti sul nodo dove il token esiste già

Questa è l'ipotesi dell'utente, e ha un caso pulito:

- ⚠ **`content-multiwrap` porta `itemSpacing: −32` LETTERALE**, e il token
  **`component/main/multiwrap/adjacent-margin-top` = −32 ai quattro modi ESISTE**, con l'ancora
  scritta (`.content-multiwrap + .content-multiwrap`, `core.css:8196`). Valore giusto, carrier
  sbagliato — e il token era stato creato apposta (PR #83) perché i due fatti del kit restassero
  due portatori distinti.
- **`panel tone=xs-basic` porta `paddingTop: 16` / `paddingBottom: 16` letterali**, dove il
  fratello `tone=basic` non porta padding e `tone=default`/`accent`/`lead` legano un token. È
  l'**incoerenza fra fratelli**, il rilevatore migliore del file: qui non dice ancora chi ha
  ragione, dice che due sorelle dello stesso asse rispondono in due modi.

> ⚠ **Ma l'ipotesi NON regge sulle larghezze, ed è il controllo che serviva.** Delle 1214 colonne
> a mano, **171 portano un `maxWidth` legato** e le altre **1043 non ne portano nessuno** — perché
> sono `FILL` a piena larghezza, che è la forma **giusta** e non chiede un token. Cioè sulle
> colonne il difetto non è «valore letterale invece che variabile»: è che la **ricetta** viene
> scavalcata, mentre il token no. *Contare anche la popolazione sana è ciò che distingue le due
> diagnosi, e portano a due lavori diversi.*

### 5. Il vocabolario di `grid-column`: due famiglie per la stessa quantità

Cinque ricette legano `tech/grid/width/content/recipe/xs-12-sm-*`, tre legano
`content/col-sm-8`, `content/col-md-10`, `content/col-6` (le prime due rinominate il 12/09, §85).
È la classe che `CLAUDE.md` nomina —
*due schemi per la stessa quantità avevano prodotto due token identici alla cifra*. E
`recipe=xs-12-sm-7` ha `maxWidth` **senza** `minWidth` mentre le sorelle hanno la coppia: è §70,
già aperta, qui confermata.

### Che cosa NON autorizza questo censimento

Nessuna cancellazione. Una ricetta a zero consumatori **in composizione** non è una ricetta morta:
il criterio resta l'**ancora nel kit**, e `spaced`/`fixed`/`card-group` mappano `row-space`,
`row-fix` e la griglia di card, che nel kit esistono. Il finding non è «togliamole», è: **il
modello enumera dove dovrebbe fattorizzare, e le pagine non lo usano comunque.**

### 6. Il gruppo di controllo: lo stress test VOL, dove qualcuno ha provato a usare la libreria sul serio

Il file di prova dell'utente — `ACiK7RvHunsoWjugIcG0Gu`, page «🧪 Stress test» `11014:2` — è il
controllo che a questo censimento mancava: dodici schermate del funnel VOL **ricomposte apposta**
con sole istanze della library pubblicata, cercando *«la maniera più pratica e fedele possibile»*.
Se anche lì la griglia non serve, il problema non è che le bande sono vecchie.

⚠ **Prima una correzione di lettura**: la page conta 72 istanze e **327 frame grezzi**, che
letti così direbbero il contrario. Ma le sezioni larghe (05.02 a 4020 px, 04.01.02 a 3580)
contengono **l'originale dei colleghi accanto alla ricomposizione**, e i 154 frame grezzi di
05.02 sono l'originale. Le ricomposizioni vere sono le sezioni a 2134:

| schermata | nodi | istanze | frame grezzi |
|---|---:|---:|---:|
| 09.03 · 10.02 · 15.01 · 13.02 · 11.01 | 14 | **6** | 2 |
| 01.02 | 13 | 5 | 2 |
| 16.03.02 | 19 | 6 | 5 |

**Sei istanze per schermata**: `body` · `header` · `abstract-registrazione-prelogin` ·
`content-stepper` · `content-panel` · `footer`. *Il numero non è basso perché la schermata è
semplice: è basso perché ogni pezzo è una fascia, e la fascia si porta dentro la propria
struttura.*

### 7. E la griglia non compare in NESSUNO dei due modi di comporre

| dove | `grid-row` / `grid-column` |
|---|---:|
| ricomposizioni dello stress test (12 schermate) | **0** |
| dentro i set di `Content sections` (11 set, tutte le varianti) | **0** |
| dentro i set di `Display` (73 set, tutte le varianti) | **0** |
| composizione sulle 204 bande | 171 + 247, ma contro 1016 + 1214 a mano |

Al loro posto, dentro le fasce, c'è il **`container`**: un FRAME che porta `paddingLeft`,
`maxWidth` e `minWidth` **legati direttamente ai token**. `abstract-login` e `abstract-logo`
non hanno **nessun** nodo `row`/`col`; `abstract-default`, `abstract-vol` e `abstract_my-poste`
ne hanno uno o due, e sono **frame a mano**, non istanze.

> **Convivono tre modi di fare la stessa cosa, e il terzo è quello che funziona.**
> (1) i componenti `grid-row`/`grid-column`, usati solo in composizione e solo nelle varianti
> banali; (2) i frame `row`/`col` a mano, 2230 sulle bande e qualcuno dentro le fasce;
> (3) il `container` della fascia che porta i token da sé, senza né l'uno né l'altro — ed è il
> modo che rende una schermata **sei istanze**.

> **Quindi la risposta alla domanda «che cosa fa la differenza in Layout» è: il CONTAINER.**
> Cioè il portatore del margine e della larghezza massima. La riga e la colonna, in questo
> sistema, non sono un'astrazione che chi compone usa: sono **struttura interna di una
> fascia**, e chi compone non le incontra mai. *Un componente esposto a chi compone e mai usato
> da chi compone non è poco usato: è al livello sbagliato.*

### Aperte, in ordine di valore

> 🟡 **Triage del 25/09 (giro 422)**: la coda di b è dichiarata (costo accettato su una popolazione vuota); a (le righe e colonne a mano) aspetta una decisione dell'utente, insieme a §65-a.

- **§82-a.** Le 1016 righe e 1214 colonne a mano: è la voce §65 da ri-misurare e ri-decidere, non
  da citare come chiusa. È di gran lunga il numero più grosso di questo file.
  🟡 **Ri-misurata e avviata il 25/09 (giro 422)**, dopo la decisione dell'utente (righe e colonne sulle ricette
  pubblicate, frame solo dove nessuna ricetta le porta). Per banda (xs e sm contate, md e lg della stessa forma):
  | classe | per banda | ricetta |
  |---|---:|---|
  | riga di **campi** (2-3 `text-field` affiancati) in `panel`/`form-fieldset` | 6 | `form-row` ✅ **fatto** |
  | riga con **un figlio solo** (titolo, colonna, blocco) | ~125 | nessuna: è annidamento, non una ricetta |
  | riga di **card** (figli tutti istanze di card/tile/box) | ~31 | da misurare contro `content-cards` |
  | riga di colonne con **una card ciascuna** | 6 | come sopra |
  | il resto (colonne miste, vetrina `ui-elements-form`, righe di testo) | ~100 | da classificare |

  ✅ **`form-row`: 24 righe su 24** (`form-01` 3, `form-02` 1, `vol-01` 2, × 4 bande), `columns` = numero di campi,
  `breakpoint` dalla banda, il `paddingTop: 16` della riga riportato sull'istanza. La procedura: istanza inserita
  all'indice della riga, `text-field` spostati negli slot `Column N` (sono istanze: si spostano senza perdere nulla),
  poi **in una chiamata successiva** `FILL`/`HUG` sui campi — ⚠ nello slot di una riga `HORIZONTAL` arrivano `FILL` in
  verticale e **collassano a 40** — e rimozione della riga svuotata, raccogliendo prima e scrivendo dopo (rimuovere
  durante la camminata invalida il proxy successivo e la transazione annulla tutto). ⚠ Una posa letta **fra due
  migrazioni dello stesso frame** è stantia (campi ancora collassati più su): la verifica si fa a fine frame, contro la
  banda gemella. Zero righe di campi residue, 24 istanze, **cancello identico 4/4**.

  ⚪ **Righe di card: dichiarate, non migrate** (decisione dell'utente, 25/09). `content-cards` tiene le card in righe-frame
  dentro il suo slot, esattamente come fa `content`: portarci le fasce sarebbe solo un cambio di nome. Delle fasce con
  righe di card, circa 10 per banda hanno la forma titolo + card; le altre (`glossario`, `cerca-mappa`, `bpol/*`, `index`,
  `assistenza-home`, la fascia con la lever strip di `brand`) sono composizioni miste. La riga-frame di card nello slot
  di una fascia **è** la forma voluta.

  🟡 **Involucri neutri: avviata, sospesa per un difetto dell'API** (decisione dell'utente: toglierli). Predicato: `.grid-column
  xs-12`, `.grid-row base` o frame `row`/`col` senza padding, fill, bordi, effetti, morsetti d'altezza, `FILL`×`HUG`, larga
  quanto l'interno del genitore `VERTICAL`, figli non `ABSOLUTE` e non `FILL` in verticale; con più figli, stesso layout e
  gap del genitore. A sm erano **126** (69 nella vetrina). Fatti **46** (il pilota `glossario` + 15 sulla vetrina + 30 sulle
  altre pagine): cancello sm **identico** alla baseline, resa verificata a occhio (`ui-elements-form`, `form-02`).
  ⚠ **Spostare nodi fra contenuti autorati di slot annidati guasta la VISTA PER PERCORSO dell'API**: i figli dei nodi
  spostati (e quelli delle istanze spostate) si leggono con l'id e il `parent` del `body` radice, quindi una camminata
  ricorsiva senza insieme dei visitati **non termina**. Il documento è integro (vista per id nudo corretta, resa e altezze
  identiche). Su `ui-elements-form` un reinserimento allo stesso indice via id nudo ha risanato tutti i 21 alias; sulle
  altre pagine ne restano **48** (in `brand` 2, `scheda-default` 14, `documentale` 4, `serv-online-*` 15, `form-*` 10,
  `vol-01` 3), su contenitori che sono istanze il cui percorso termina con l'id di un nodo della main — lì la vista nuda
  risolve alla main e il reinserimento non si può fare. Il censimento che li trova: camminata con confronto fra `parent`
  dichiarato e genitore di camminata. ⚠ E dopo l'appiattimento il `body` del frame resta alla scatola vecchia (+100 su
  `glossario`, +646 su `brand`) finché non si tocca un nodo autorato **dentro quel frame**. Restano 80 involucri a sm e
  tutti quelli di xs, md e lg: da riprendere solo con una forma di spostamento che non produca alias.

  🟡 **Ripresa il 26/09, con lo scopo dichiarato dall'utente: far funzionare «Select matching layers» fra le quattro
  bande.** Il criterio di Figma (help center, *Identify matching objects*): stesso nome, stessa posizione, **tutti gli
  antenati con lo stesso nome** eccetto i frame di primo livello, e solo dentro la stessa sezione. Le bande stavano in
  `SECTION › Container › <pagina> › <pagina> — <banda>`: il frame di banda era un ANTENATO, col suffisso diverso per
  costruzione, quindi **nessun layer poteva corrispondere**. ✅ **Le 204 bande sono ora a primo livello nella loro
  sezione** (tolti `Container`, `pagine — …` e i 50 frame di pagina, puri involucri d'impaginazione; stesse coordinate,
  stesso ordine, cancello identico 4/4). ⚠ Senza l'auto-layout del contenitore, una banda che cresce non spinge più giù
  la fila sotto: l'ordine della tavola va ricontrollato quando un'altezza cambia.
  ✅ **Involucri neutri tolti su tutte e quattro le bande, vetrina esclusa**: xs 83, sm 57, md 48, lg 43. ⚠ Trappola
  pagata: appiattendo una riga `HORIZONTAL` il figlio `FILL` porta con sé `layoutGrow = 1`, che nel genitore `VERTICAL`
  diventa `FILL` IN ALTEZZA — su `index` la colonna del nono blocco è collassata a 100 (−268 a xs, −148 a sm); riportata
  a `HUG`, cancello identico 4/4. Gli alias della vista per percorso si sono riassorbiti da soli; la guardia che li salta
  (`figlio.parent.id === involucro`) resta nello script.
  **Misura della convergenza** (percorsi di nomi comuni a tutte e quattro le bande, vetrina esclusa): **35%**, 43% con i
  nomi normalizzati (istanze = nome del set, frame senza nota fra parentesi). Le radici di divergenza residue NON sono
  involucri: sono **bande costruite in modo diverso** per la stessa pagina (`assistenza-chiamaci` ha la riga del
  pannello in quattro forme), fasce mancanti in una banda che spostano gli indici (`assistenza-home` xs), colonne strette
  solo da md (`col-md-10`, che restano mentre a xs/sm sono sparite), nomi divergenti e slot con nome per variante
  (`Slide` / `Slide Default`). Restano anche la vetrina (54 involucri a sm, tutti a xs/md/lg).
  ✅ **I cinque form armonizzati (26/09): `form-01`, `form-privacy`, `form-02`, `vol-01` al 100% di percorsi comuni,
  `form-esito-01` al 63%** — e lì la divergenza è del kit: `#content-abstract` è `hidden-sm hidden-xs`, quindi esiste solo
  a md/lg, e l'indice non ne risente perché conta solo fra fratelli omonimi. Tre interventi: lo stepper avvolto in
  `row (CENTER) › col` col `maxWidth` sulla ricetta (`xs-12-lg-10`), un `btn-group-left` a xs attorno a secondario e
  default, e **166 nomi normalizzati** (istanze = nome del set; frame senza note fra parentesi, senza ` — `/` · `, per le
  liste di classi la classe più lunga non-utility). ⚠ Su `form-esito-01` la colonna `col-sm-10 col-sm-push-1` stava **a
  sinistra** (dx 12 a sm/md/lg) dove il kit la centra: ora `row (CENTER) › col › Content` a tutte e quattro le bande,
  scostamenti 0 · 62 · 80,34 · 97 contro 0 · 62 · 80,33 · 97 del DOM, **senza push** (la centratura la porta la riga).
  Cancello identico 4/4. ⚠ Aperto: il cancello segnala `troppoGrandi` sulle quattro bande di `form-esito-01` — è
  l'alias §82-a (i figli di `col`/`outcome` si leggono col `body` come genitore), documento integro (69-89 nodi con
  l'insieme dei visitati); da ricontrollare, finora si è riassorbito da solo.
  **Prossimo**: la passata di pulizia dei nomi con nota su tutto il file (l'utente: «odio i nomi con le note»), poi
  l'armonizzazione pagina per pagina delle altre schermate.
  ✅ **Pulizia dei nomi con nota su tutto il file (26/09).** Perimetro dichiarato: l'interno dei componenti
  sulle page di libreria (212 layer) e le 204 bande (928 frame + 2 514 istanze, queste ultime col nome del set);
  **fuori** le tavole di documentazione, dove un'etichetta come `anteprima — xs 375` distingue i campioni, e i nomi
  che sono chiavi (frame di banda, SLOT, COMPONENT, set, cartigli `block — …`). Protetti i layer che Code Connect
  cerca per nome (`icon`, `list/level/4/3`, `list/container`, `Default State`, `Active State`). Le note tolte sono
  archiviate in `docs/descrizioni-archivio/note-dai-nomi.md`, perché alcune sono ragioni; l'unica proibizione
  (`.input-state` spento su `select`) era già dichiarata nella descrizione del set. Residuo: **zero** nomi con
  ` · `, ` — ` o parentesi, esclusi i marcati. Cancello identico 4/4. **Convergenza fra bande: 47%** (era 35%),
  form 93-100%; le più basse sono `bpol/carte` 3%, `bacheca-messaggio` 16%, `posteid` 21%, `a01` 25%,
  `b01`-`b04` 28-31%, `cerca` 28%, `menu`/`menu-detail` 30%, `ui-elements-form` 33%: bande costruite diversamente,
  da armonizzare una per una.
  ✅ **Armonizzate a mano (26/09), altezze identiche al riferimento**: `bpol/carte` 3% → **100%**
  (fasce nominate dall'id del kit, `content-filter`/`content-main`: con tutte le fasce chiamate `content`, una fascia
  assente in una banda sposta l'indice di tutte le successive; il carosello delle carte e la colonna della carta tenuti in
  tutte le bande, **spenti** dove il kit li nasconde con `hidden-*`; le 10 voci di «Operazioni veloci» a tutte le bande,
  come il DOM, invece di 4/6/8); `bacheca-messaggio` 16% → **100%** (xs ricostruita sulla forma di sm: `grid-row` +
  due `col`, colonne impilate a xs con `minWidth` 336 letterale — la riga del pannello a xs è 356, sotto la soglia di
  wrap convenzionale; il margine di 8 della colonna collassa a xs come nel kit); `posteid` 21% → **100%** (sei fasce
  `nested` a un solo wrap convertite a `flat`, spaziature del kit rimesse sullo `container` — 32 · 24/56 a sm, 32 ·
  32/64 a md-lg, misurate sul DOM — e la `grid-column` di xs/sm sostituita da un frame `col` come a md/lg).
  ✅ Poi: `a01` 25 → 57%, `b01`-`b05` 28-31 → 65-100%, `menu`/`menu-detail` 30 → 58/52%, `cerca` 28 → 49% (a xs il
  pannello del secondo blocco senza la `col` che le altre bande hanno: aggiunta, legata allo stesso token
  `recipe/xs-12-sm-10` o `xs-12-md-10`). **Convergenza complessiva 54%** (cancello identico 4/4). ⚠ Un censimento a
  `skipInvisibleInstanceChildren` di default **non vede i nodi spenti** e sottostima le pagine che li usano per i
  `hidden-*` (`bpol/carte`: 38% contro 97% contandoli, che è ciò che il multi-select di Figma fa).
  ✅ **(a) chiusa il 26/09**: `hero-intro` ha ora **uno** slot `Advantage` su 18 varianti (erano 6 property), 26 istanze
  migrate col contenuto parcheggiato e rimesso, due override di slot ripristinati (`serv-online-*` sm, `paddingBottom 8`),
  template Code Connect semplificato (`getSlot('Advantage')`), cancello identico 4/4. Pagine: `a03`/`a04`/`a05`/`b03`/
  `b04`/`b05`/`gamma`/`serv-online-*` al **100%**, `a01`/`a06`/`b01`/`b02` al 71%.
  ✅ Stessa procedura su `hero-homepage` (`Slide MD`, `Slide MD Wide` → `Slide`, 4 istanze md di `home`, `landing`,
  `premium`, `milano-cortina`; template semplificato). ✅ `scheda-default`: `col-structure` (la `col-md-10`, token
  `recipe/xs-12-md-10`) aggiunto anche a xs e sm nelle fasce 1, 2, 3, 6, dove vale la colonna piena. ✅ `documentale`:
  `ul list-file list-black list-tailback` e `li list-file-pdf col-6` ridotti (la regola voleva un trattino in ogni
  parola e il tag non ce l'ha).
  **Stato a fine giro (26/09)**: convergenza complessiva **57%** (35% a inizio lavoro), **23 pagine su 51 al 100%**, cancello
  identico 4/4. Le più basse e il perché: `ui-elements-form` 33% (la vetrina, da fare banda per banda), `documentale` 37%
  (lista `list-tailback` a colonne CSS da sm, come `cerca`), `bpol/carte` 38% contando senza gli spenti (97% con),
  `scheda-default` 47%, `home` 49% (varianti di `carousel-services` con alberi interni diversi: `services` a xs,
  `slick-list` da sm), `cerca` 49%, `approfondimento` 50% (`figure-table` a xs è `table-responsive-viewport`: resa del
  kit), `hub-indice` 55%, `menu-detail` 55%.
  ⚠ **Aperti, e sono del componente, non della pagina**: (a, storico) `hero-intro` aveva lo slot dei vantaggi **per variante**
  (`Advantage Default`, `Advantage SM A`, `Advantage XS B`, …): su ogni scheda Concept A/B la banda che usa uno slot
  diverso non corrisponde alle altre, ed è il residuo più grande di `a0x`/`b0x`/`menu`; si chiude solo ricostruendo il
  set con uno slot unico (combine), con la migrazione di ~44 istanze. (b) `abstract-advantage` ha una `row` in più
  nelle varianti md-lg. (c) `cerca`: la lista dei link utili nel kit è **una** `ul.list-tailback` che il CSS divide in
  colonne da sm; Figma la modella con due `grid-column` da sm e piatta a xs. (d) il drilldown di `menu`
  mostra più livelli a md/lg: resa del kit, non si tocca.
  ✅ **`home` 49% → 83%** (26/09): il carosello servizi ha lo slot chiamato `services` a tutte le bande e **10 voci**
  ovunque, nell'ordine del kit; a xs la slide dell'hero è un'istanza di `hero-homepage-slide` e non più un frame a mano,
  e la `card-trendy-single` non ha più la `col` in più; il pannello «Cliente Business» è `row › col (media) + col (list)`
  a tutte le bande — prima erano tre strutture (frame piatto a xs, `grid-row` con un frame e una `grid-column` a sm,
  due `grid-column` a md-lg) — con le larghezze del kit: 7+5 a sm (380,83 · 265,17), 6+6 a md-lg, impilate a xs con
  16 di stacco (`mt-3`). Cancello identico 4/4. Resta solo resa del kit: la fascia `content-multiwrap` è un carosello
  a xs/sm (`row` + `arrows`) e una griglia da md (`row-cards`), e i pallini del carosello notizie sono 7 · 4 · 3 · 3.
  ✅ **`documentale` 41% → 100%** (26/09): la lista dei PDF è una `list-tailback` `WRAP` con le quattro `list-file-pdf`
  direttamente dentro a tutte le bande, come l'unica `ul` del kit (le `li.col-sm-6` galleggiano da sm) — prima da sm erano
  due `grid-row`. La soglia di wrap è un token nuovo, `component/list-file/tailback-min-width` (col-6 a xs, 347 · 457 · 557
  da sm): `col-6` è calibrato sul primo livello del `.container`, e dentro il pannello dell'accordion, che toglie 1px per
  lato, due voci da 348 non stavano in 718 — **la riga sm sbordava di 2px**, ora voci 347 a x 0/371 e seconda riga a 115,6,
  identiche al DOM. Il campo di ricerca a xs ha la sua `col` come le altre bande (il centraggio della `col-xs-10 push-1`
  resta sul padding dello slot). Cancello identico 4/4. ⚠ `cerca` ha la stessa `list-tailback` modellata con due
  `grid-column` (punto (c) qui sopra): ~~la stessa ricetta la chiude~~ — **falso, misurato**: v. sotto.
  ✅ **`cerca` 52% → 100%** (26/09), e il punto (c) si chiude **al contrario** di quanto previsto. Il DOM a sm e md dice che
  la `list-tailback` di `cerca` NON va per righe: la prima voce va su due righe (56) e le `li` flottanti restano agganciate
  sotto di lei, quindi la terza finisce a destra sotto la seconda e la sinistra riparte a y 64 — colonne «Link · Modulo ·
  Lorem · Simula · Trasparenza» e «Promozioni · Simula · Trasparenza · Promozioni · Modulo», alte 192. Le due `grid-column`
  di Figma riproducevano **esattamente** questo (ordine, y, e i 12 di `paddingBottom` sulla prima voce); un `WRAP` avrebbe
  dato righe da 56 + 4×32 = 184 e un altro ordine. Allineata quindi **xs** alle altre bande: due `grid-column` impilate
  (voci 1-5 e 6-10, resa identica a una colonna sola), tolto il `minWidth` di wrap ormai inerte. Cancello identico 4/4.
  *Su `documentale` il `WRAP` è giusto perché le voci della stessa riga sono alte uguali (98/98, 78/78): lì il float non
  si aggancia.*
  ✅ **(b) chiusa il 26/09**: `abstract-advantage`, template `elenco`, ha a tutte le bande una `row` in **griglia** a 12
  colonne (lista 12/8, prezzo 6/4, bottone 6/12, come `col-xs-12 col-md-8` · `col-xs-6 col-md-4` · `col-xs-6 col-md-12` del
  kit); `elenco-np` ha a xs e sm la stessa `row(Items, col)` di md-lg, col distanziatore spento. Varianti alle altezze di
  prima, cancello identico 4/4 anche dopo il ricalcolo forzato dei consumatori. `a01`, `a06`, `b01`, `b02` al **100%**,
  `a02` al 91% (i pallini del carosello, resa del kit). **Stato complessivo (26/09, contando i nodi spenti)**: prima di questo
  giro media 82% e 18 pagine su 51 al 100%; dopo, 22 al 100%.
- ~~**§82-b.**~~ **CHIUSA il 12/09, uscita (ii)** (decisione dell'utente: «ok con la 2»).
  `grid-row` e `grid-column` sono **atom**: `.grid-row` e `.grid-column`, fuori dalla libreria
  pubblicata. Il tier sta in tre carrier e sono stati scritti tutti e tre — nome del set, nome del
  blocco (`block — ATOM · .grid-*`), testo della pill, e il fill della pill rilegato da
  `tier/internal/pill` a `tier/atom/pill`, col valore risolto scritto **prima** di legare.
  Descrizioni dei due set: la decisione e la sua misura, perché *ciò che è deliberato va
  dichiarato o il primo censimento lo ripristina*.
  **Cancello identico 4/4** (`scratchpad/gate-provamatteo/after6/`): 204 frame, zero stantie, zero
  sbordi. *Un cambio di tassonomia si verifica dal fatto che NON muove niente.*
  Verificato prima di scrivere che nel file di prova VOL non ci sono consumatori remoti (5 page
  su 27 lette, perimetro dichiarato) — e comunque l'azione è reversibile: togliere il punto
  ripubblica.
  ⚠ **Resta aperto il costo dichiarato**: un atom non si importa, quindi chi volesse comporre una
  riga a mano in Figma non ha più il componente. È esattamente la popolazione che la misura dice
  essere vuota — ma se un giorno smettesse di esserlo, il rilevatore è che qualcuno ricostruisca
  a mano una `row` dentro una page di libreria, non dentro una fascia.
- ⚠ **§82-c.** ~~`itemSpacing −32` di `content-multiwrap` legato al token che esiste già.~~
  **RIAPERTA il 12/09, con la premessa rovesciata: stesso numero, altro fatto.** Vedi §84-a.
- ~~**§82-d.**~~ **CHIUSA il 12/09 — l'asse NON era morto, e il diff che lo diceva ero io.** Vedi §84-b.
- ~~**§82-e.**~~ **CHIUSA il 12/09 — identiche di proposito, e ora dichiarato.** Vedi §84-c.
- ~~**§82-f.**~~ **CHIUSA il 12/09 — il verticale è il token, l'orizzontale è uno zero del kit.** Vedi §84-d.
- ~~**§82-g.**~~ **CHIUSA il 12/09**: non erano due famiglie in concorrenza, era un namespace che teneva insieme costanti e rampe. Vedi §85.

---

## §83 — Il nome di un set vive in tre cache fuori dal set, e nessuna si rompe

Trovato **di passaggio** chiudendo §82-b: la guardia del tier, rilanciata dopo il retier, ha
risposto `ok: false` con **tre difetti — nessuno dei due set appena retierati**. Erano tutti e
tre la stessa cosa, un nome vecchio rimasto in una didascalia:

| cartiglio | diceva | il set si chiama | da quando |
|---|---|---|---|
| `Content sections › block — CONTENT · abstract-logo-postepay-text` | `abstract-logo-postepay-text` | **`abstract-logo`** | rinomina non datata |
| `Content sections › block — CONTENT · abstract-my-poste` | `abstract-my-poste` | **`abstract_my-poste`** | underscore, 12/09 |
| `Action › block — BUILDING BLOCK · button-group` | pill legata a `tier/atom/pill` | il set è **pubblicato** (`button-group`, ex `.button-group`) | 11/09 |

I primi due sono la didascalia del blocco; il terzo è il **colore** della pill — cioè il carrier
che l'11/09 non è stato aggiornato insieme al nome e al testo. È la prova che i tre carrier del
tier servono: *uno solo che si può riscrivere per distrazione non basta*, e qui a smentire gli
altri due è stato il terzo.

Corretti tutti e tre. Guardia: **224 cartigli, `ok: true`**, `atom 53 · bb 51 · comp 90 · doc 6 ·
structure 8 · content 16`, con le due STRUCTURE pubblicate dichiarate (`panel`, `form-fieldset`).

### E la terza cache è fuori da Figma: il `// component=` dei template

Visto che il difetto aveva una forma, l'ho cercata dove il file la ripete: i **351**
`// component=` dei template Code Connect, join nome-per-nome coi **223** set delle page di
libreria. Fuori dagli asset (icone, illustrazioni e i membri di `Image assets`, che non sono in
quel perimetro) restano **17 nomi che non combaciano**, e ogni node-id citato **risolve**: non
sono puntatori rotti, sono didascalie vecchie.

- **quattro sono dichiarati** (`carousel/h-scroll/*`, marcatore `cc-gate: nodo-assente-dichiarato`
  — non sono componenti ma una ricetta di composizione) e restano;
- **undici erano rinomine**, allineati: `Ripple`→`.ripple`, `.input-OTP`→`.input-otp`,
  `text-field-OTP`→`text-field-otp`, più sei atom a cui il punto è stato aggiunto dopo la
  scrittura del template (`carousel-track`, `content-editable-area`, `offcanvas-item`,
  `offcanvas-panel`, `tab-content`, `tab-panel`) e `abstract-logo-Postepay+text`→`abstract-logo`;
- **due non erano varianti di scrittura, erano un ALTRO componente**:
  `feedback/atom-message-state.figma.ts` dichiarava `.message-state` e punta a
  `.box-message-default-small-icon`; `action/button-text-on-intro.figma.ts` dichiarava
  `button-default_on-intro` e punta a **`button-default_on-color`**. Il secondo è quello che
  costa: `button-default_on-intro` stava nella lista dei **quindici underscore** di `CLAUDE.md`,
  cioè la cache era anche lì, e lo stesso file nominava `button-default_on-color` due sezioni più
  su, nell'elenco delle famiglie con `Is Link`. *Un file che si contraddice su un nome non lo
  segnala: risponde con quello che gli chiedi.* Corretto in `CLAUDE.md`.

Dopo: **zero orfani** oltre ai quattro dichiarati; `npx tsc --noEmit` pulito; i tre cancelli Code
Connect verdi — `check_template_variants` PROBLEMI: 0 (5 nodi assenti dichiarati),
`check_template_enums` 185 template e nessun drift, `check_template_props` 346 template e
nessuna property letta e non dichiarata.

> **Il predicato che le trova costa una riga, e non è quello che si ha voglia di scrivere.** Le
> tre cache indirizzano tutte per **id**, quindi nessuna si rompe mai: il cartiglio disegna, il
> template compila, il gate degli enum è verde. L'unica domanda che le smaschera è *«il nome
> scritto qui accanto è ancora il nome di quel nodo?»* — cioè un join, non una verifica.

### ~~Aperta~~ — §83-a CHIUSA il 12/09

- ~~**§83-a.**~~ **Fatto, e NON dentro `ancore.mjs`.** Quello legge già il `// component=`, ma lo
  usa come chiave di un join con `scratchpad/gate/figma-*.json` — una fotografia di prima del
  riordino delle page (i suoi file si chiamano ancora `figma-containment`, `figma-action`, e
  `Containment` è confluita in `Display` il 03/09). Appendere lì il controllo avrebbe fondato un
  gate nuovo su uno snapshot stantio, cioè la trappola scritta due sezioni più su.
  Il gate sta quindi in **`tools/check_template_names.mjs`**, con la sua fotografia
  **`scratchpad/cc/nomi-set.txt`** — 267 set, rigenerata in una `use_figma` sola, col **perimetro
  dichiarato dentro la fotografia**: `Content sections 14 · Action 13 · Display 96 · Feedback 15 ·
  Input 21 · Navigation 39 · Overlay 4 · Layout 19 · Image assets 44 · Extra 2 · Foundations 0 =
  267`, più le esclusioni scritte (`Cover`, `Pages`, `.backup`, i tre separatori).
  Tre cose che fa e che non sono ovvie:
  1. **la fotografia si autoverifica**: se il conto dichiarato nell'intestazione non torna con le
     righe, esce `2` invece di emettere un verdetto. *Una fotografia troncata a metà non si vede —
     risponde a tutto, con meno nomi.*
  2. **le icone e le illustrazioni della library esterna sono DICHIARATE, non derogate**: 93
     template puntano a `base/…` e `dettaglio/…`, che per direttiva non negoziabile sono main
     **remoti** e quindi non possono essere set di questo file. Il gate li conta e li nomina,
     invece di filtrarli in silenzio.
  3. **un difetto esce col candidato**: il join sa già qual è il nome giusto (differenza di sola
     grafia, punto in testa, maiuscole) e lo stampa. *Un difetto senza candidato manda a cercare a
     mano ciò che il join sa già.*
  Verificato che **fallisca**, non solo che passi: rimettendo `Ripple` al posto di `.ripple` il
  gate risponde `PROBLEMI: 1` e nomina `.ripple`. Oggi: **258 confrontati, 93 remoti dichiarati,
  4 nodi assenti dichiarati, PROBLEMI: 0.**

---

## §84 — Le quattro code di §82, misurate una per una: tre chiuse, una rovesciata (12/09)

Regola di questo file: *una voce è una traccia di dove guardare, mai una descrizione di che cosa
è vero adesso.* Ri-censite prima di eseguire, **due su quattro non descrivevano più — o non
avevano mai descritto — il difetto che dichiaravano.**

### §84-a · `itemSpacing −32` di `content-multiwrap`: stesso numero, ALTRO FATTO — ⚠ §82-c rovesciata

§82-c diceva: *«valore giusto, carrier sbagliato — il token
`component/main/multiwrap/adjacent-margin-top` = −32 esiste già»*. È **falso**, e legarlo sarebbe
stato l'errore di classe 5 scritto in `CLAUDE.md` commesso sulla mia stessa diagnosi.

Due prove, nessuna delle quali chiede il DOM:

1. **Il −32 dipende dal pattern, la regola di adiacenza no.** `pattern=none` ha `itemSpacing: 0`,
   `pattern=01` e `02` hanno −32. La regola `.content-multiwrap + .content-multiwrap
   { margin-top: −32 }` (`core.css:8196`) vale per **qualunque** multiwrap adiacente a un altro:
   se fosse quella, il valore sarebbe lo stesso su tutt'e tre.
2. **L'albero dice che cosa separa davvero.** La variante è un auto-layout VERTICAL con tre figli:
   lo SLOT `wraps`, l'istanza `::before · pattern top` **`ABSOLUTE`** (fuori dal flusso) e un FRAME
   **`::after flow anchor` alto 32** che contiene il `::after`. In flusso ci sono due figli, quindi
   **un** gap: **−32 contro un'ancora alta 32**. Il −32 *è il meccanismo che annulla il contributo
   al flusso dell'ancora*, perché nel kit il `::after` è `position: absolute` e al flusso non dà
   niente (`_base-element.scss:689-708`).

> **Un token il cui nome nomina un fatto diverso non è un carrier migliore: è un accoppiamento.**
> Legandoli, il giorno in cui la regola di adiacenza cambiasse si romperebbe la cancellazione
> dell'`::after`, che con l'adiacenza non c'entra nulla. *La coincidenza fra due numeri è la firma
> che questo file usa per trovare i difetti; usarla per crearne uno è lo stesso errore al
> contrario.*

**Restava aperto**, e vale più della voce vecchia: `::before` e `::after` sono modellati in due modi
diversi dentro lo stesso componente. Il primo è `ABSOLUTE`; il secondo è un frame in flusso più un
gap negativo che lo compensa — **due numeri che devono restare uguali, scritti in due posti e senza
nessun legame dichiarato**. Avevo scritto che *«la forma nativa (`ABSOLUTE` con vincolo `MAX`)
toglie tutt'e due i numeri»*.

#### ✅ Misurato il 12/09 — il modello è giusto, e la mia proposta era sbagliata

Misura su `a01 · Concept A (Elenco) — lg`, l'istanza `pattern=01`:

| | y…y+h dentro l'istanza |
|---|---|
| istanza | `h = 704`, `padTop 1`, `padBottom 33`, `gap −32` |
| SLOT `wraps` | 1 … 671 |
| `::before` (ABSOLUTE) | 1 … 29 |
| primo `content-wrap` | **29** … 95 |
| ultimo `content-wrap` | 95 … **639** |
| `::after flow anchor` (in flusso, 32) | 639 … 671 |
| `::after` dentro l'ancora (28) | **639 … 667** |

E il kit: `.content-wrap:first-of-type { margin-top: 28px }` → i 28 vuoti fra 1 e 29, dove il
`::before` cade a `top: −28` del primo wrap; `.content-wrap:last-of-type { margin-bottom: 32px }` →
la banda 639…671, dove il `::after` cade a `bottom: −28` dell'ultimo wrap. **Combacia alla cifra**,
e `1 + 670 + 33 = 704` torna.

> ⚠ **E la «semplificazione» che avevo proposto avrebbe introdotto l'errore di classe 5 — il numero
> giusto misurato dall'ORIGINE sbagliata.** Nel kit il blocco contenitore dei due pseudo-elementi è
> il **`.content-wrap`**, non il multiwrap. Un `ABSOLUTE` in Figma si aggancia al **contenitore**:
> sarebbe caduto al posto giusto solo finché `paddingBottom` resta 33. L'ancora in flusso, invece,
> **segue l'ultimo wrap per costruzione** — che è esattamente ciò che fa il CSS. *La forma che
> sembrava più ingenua era quella fedele, e a dirlo non è stata l'eleganza del modello ma il blocco
> contenitore.*

Chiusa **scrivendo**, non cambiando: la descrizione del set ora porta il meccanismo, la misura di
controllo, il vincolo *«i due numeri devono restare uguali e nessun vincolo di Figma lo impone»* e
il divieto esplicito di rendere `ABSOLUTE` anche l'`::after`, con la ragione. Più i consumatori
vivi, censiti nello stesso giro: **`pattern=01` quaranta** (`a01`…`a06`, `bacheca-messaggio`,
`index`, `scheda-default`), **`pattern=02` quattro** (`home`), `pattern=none` 63.

> ⚠ **Nota di metodo, pagata due volte con un timeout.** La camminata che cercava le istanze si
> fermava **solo sui frame che le interessavano**, quindi scendeva dentro tutti gli altri 200 per
> intero: due `use_figma` in timeout di fila. Il predicato giusto è *fermarsi su OGNI frame di
> pagina* e filtrare dopo. *Un perimetro sbagliato non risponde «zero»: non risponde.*

### §84-b · L'asse `bordo` NON era morto, e il diff che lo diceva ero io — ✅

§82-d diceva: *«diffando i figli restano due gruppi — `bordo=top` ≡ `bordo=bottom`»*. Il diff
rifatto **fino alle foglie**, con firma su tipo, nome, scatola, layout, fill, stroke, testo,
`boundVariables` e `componentPropertyReferences`, lo confermava: firme identiche, radice e corpo,
su tutt'e quattro le varianti.

⚠ **E la firma non conteneva `x` e `y`, che sono l'UNICO campo che porta la differenza.**

Il modello è: un COMPONENT 1334×28 con `clipsContent`, dentro il quale sta un RECTANGLE **3300×100**
alla misura naturale dell'immagine. Il ritaglio lo decide la **posizione** del rettangolo:

| | `x` | `y` | mostra | kit |
|---|---:|---:|---|---|
| `bordo=top` | −983 | **0** | righe 0-27 | `background-position: center top` + `top: −28` |
| `bordo=bottom` | −983 | **−72** | righe 72-99 | `background-position: center bottom` + `bottom: −28` |

e −983 è esattamente `(1334 − 3300) / 2`, cioè il `center` orizzontale.

**Che i due ritagli siano diversi è misurato, non dedotto**: decodificando `bg-pattern-content-01-cyan.png`
e `-02-cyan.png` (3300×100, RGBA8) e confrontando le prime 28 righe con le ultime 28, **28 righe su 28
differiscono, su tutt'e due i pattern.**

**E dentro c'era un difetto vero**: `pattern=01, bordo=top` stava a **y 3** invece di 0 — tre righe di
scarto, con la sorella `pattern=02, bordo=top` già a 0 e il kit che dice 0. Corretto. Nessuna altezza
può vederlo (il rettangolo sta in un frame che ritaglia, `layoutMode: NONE`): è la classe *«un colore,
un ordine di disegno non impaginano»*. La prova è il **raster** del set, dove le quattro bande sono
visibilmente diverse fra loro.

Il meccanismo è ora scritto nella descrizione del set, col divieto esplicito di collassare l'asse.

> **Un diff strutturale è forte quanto i campi che ci metti dentro, e i campi che dimentichi non
> lasciano traccia nel risultato: lasciano un'UGUAGLIANZA.** Una firma senza `x`/`y` su un
> componente il cui modello *è* una posizione risponde «identiche» con la stessa faccia con cui
> risponderebbe la verità. *Prima di concludere che due varianti sono uguali, chiedi quale campo
> porterebbe la differenza se ci fosse — e verifica che la firma lo contenga.*

### §84-c · `.offcanvas-panel level`: identiche di proposito, e ora è scritto — ✅

Le quattro varianti sono identiche fino alle foglie **e devono esserlo**: la differenza non è di
resa ma di **markup**, e la legge solo Code Connect (`navigation/offcanvas-panel.figma.ts`) —
`none` emette `offcanvas-panel-show` senza attributi, `0` la stessa classe con
`data-menu-lv`/`data-menu-name`, `1` e `2` emettono `offcanvas-panel-hide` con gli attributi. È la
classe di `Is Link`: una property non visiva con un lettore fuori da Figma.

⚠ **Ma la regola ha il suo «secondo tempo», e qui dà un dato più forte di `push-1`: le istanze sono
ZERO.** Due misure indipendenti che concordano — la camminata onesta sulle 204 bande (18 393 nodi,
due parti interlacciate, entrando in un'istanza solo via SLOT) e su tutte le page di libreria
(18 826 nodi), più `getInstancesAsync` su tutte e quattro le varianti. Dove `push-1` era *«un lettore
solo, e ogni istanza gli passa lo stesso valore»*, qui non c'è nessuna istanza: l'asse **non è
esercitato**, non «emette sempre lo stesso markup».

Non si cancella: l'ancora nel kit c'è (`includes-da/navigation/left-side-offcanvas-sites.html`,
attributo `data-menu-lv`), e il criterio resta l'ancora. Scritta la dichiarazione nella descrizione
del set, col divieto di collassare — *ciò che è deliberato va dichiarato, o il primo censimento lo
ripristina*, e quattro varianti pixel-identiche sono la cosa più facile del file da «uniformare».

### §84-d · `panel tone=xs-basic`: il verticale è il token, l'orizzontale è uno ZERO del kit — ✅

§82-f diceva *«il padding 16/16 va legato o dichiarato locale»*, senza sapere quale delle due. Il
kit lo dice alla lettera, e sono **tutt'e due**:

```
@media (max-width: 767px) {                       /* core.css:12703 */
  .main-pills .main-pills-wrap      { padding: 16px }          /* :13357 */
  .main-pills-xs-basic .main-pills-wrap { padding-left: 0; padding-right: 0 }   /* :13372 */
}
```

Cioè a xs il **verticale** di `xs-basic` è lo stesso padding di ogni altro pannello — quindi
`component/card/default/panel-padding` (16 a xs, 24 da sm), lo stesso token che le tre sorelle
`default`/`accent`/`lead` e le sorelle sm/md/lg di `xs-basic` legavano già — e l'**orizzontale** è
uno **zero dichiarato dalla classe**, non un token mancante.

Legati `paddingTop` e `paddingBottom`, con la guardia che il token **risolva esattamente 16** sul
nodo prima di scrivere (`resolveForConsumer`, e la variante è pinnata al modo `xs`) e che l'altezza
non si muova: 326 → 326. Padding dopo: `16 / 0 / 16 / 0`, invariato.

> **Due zeri nello stesso set non sono lo stesso zero.** `tone=basic` azzera tutt'e quattro i lati a
> ogni banda (`.main-pills.main-pills-basic .main-pills-wrap { padding: 0 }`, `core.css:9549`);
> `tone=xs-basic` azzera **solo l'orizzontale e solo a xs**. Scritti nella descrizione con le due
> ancore separate: un censimento che vedesse quattro zeri e due li chiamerebbe incoerenza.

### Cancello

**Identico 4/4** — `1451243761 · 3716707128 · 1553767267 · 3976820568`, 204 frame, zero stantie,
zero sbordi, somme `207469,8377 · 158823,5955 · 156673,8374 · 155964,4236`. Necessario e **non
sufficiente** per §84-b, che è di sola posizione dentro un ritaglio: lì la prova è il raster.

---

## §85 — `grid-column`: non due famiglie in concorrenza, ma costanti e rampe nello stesso cassetto (12/09)

> 🟡 **Triage del 25/09 (giro 422)**: 85-a dichiarata (i legami spaiati non sono un difetto, e la colonna è un atom); 85-b aspetta una decisione dell'utente.

§82-g diceva *«cinque ricette legano `content/recipe/xs-12-sm-*`, tre legano `content/col-sm-8`,
`content/col-md-10`, `content/col-6`: due schemi per la stessa quantità»*. Risolvendo **tutti e 33**
i token di `tech/grid/width/content/*` e `tech/grid/wrap/min-width/*` ai quattro modi, il quadro è
un altro e più preciso.

### Non c'erano doppioni: c'era una collisione di namespace

Dentro `tech/grid/width/content/` convivevano **due cose diverse con la stessa forma di nome**:

| | che cos'è | esempio | ai quattro modi |
|---|---|---|---|
| `col-N` (12 token) | la larghezza **COSTANTE** di una colonna da N/12, banda per banda | `col-8` | `487 · 472 · 619 · 752` |
| `col-<bp>-N` (4 token) | una **RAMPA**: piena a xs, poi N/12 da quel breakpoint | `col-sm-8` | **`743`** · `472 · 619 · 752` |

⚠ **`col-8` e `col-sm-8` differiscono SOLO a xs.** Tre bande su quattro identiche alla cifra, i nomi
a tre caratteri di distanza, nello stesso cassetto. Chi sceglie l'uno per l'altro ha ragione da sm
in su e sbaglia a xs — che è esattamente la firma già pagata da questo file: *«il difetto tipico non
è il valore, è **dove** si applica — 124 px a sm su 19 pagine, invisibili a ogni cancello di
altezza»*. Lo stesso vale per `col-10` contro `col-sm-10`, `col-md-10`, `col-lg-10`.

E i doppioni veri non c'erano: `recipe/xs-12-sm-8` **non esisteva**, `col-md-8` nemmeno. Le due
forme non si sovrapponevano, **si spartivano** lo stesso spazio di nomi senza una regola.

### Quale forma vince, e non è per maggioranza

La forma infissa (`col-sm-8`) sa dire **solo rampe a due gradini**, e lo dice **implicitamente**: il
`xs-12` non è scritto da nessuna parte. La forma `recipe/` scrive la rampa per esteso ed è l'unica
capace di `xs-12-sm-6-md-4-lg-3`, che esiste. *Non vince perché è la maggioranza (9 contro 4): vince
perché l'altra non può esprimere il caso generale* — e `CLAUDE.md` avverte da tempo che in questo
file la maggioranza non è un argomento.

Rinominate le quattro, **id conservato**, quindi nessun consumatore se ne accorge:

`content/col-sm-8` → `content/recipe/xs-12-sm-8` · `col-sm-10` → `recipe/xs-12-sm-10` ·
`col-md-10` → `recipe/xs-12-md-10` · `col-lg-10` → `recipe/xs-12-lg-10`

Verificato in chiamata pulita: `content/` contiene ora **`col-1`…`col-12` e basta** — dodici
costanti, una scala completa — più la sottocartella `recipe/` con **13** rampe; `wrap/min-width/`
ne ha **8**. Residuo nel namespace delle costanti: **zero**. Ogni variabile porta in descrizione da
dove viene e perché.

### ⚠ E la vetrina del componente è una CACHE DEI NOMI — tre voci stantie su otto

La `sample tray` di `.grid-column` scrive il token nel **nome del frame** e nel **testo
dell'etichetta**. Sono due cache, e la rinomina le avrebbe lasciate indietro esattamente come le tre
di §83. Non corrette a mano: **rigenerate dal legame**, leggendo `boundVariables` della variante e
ricostruendo la stringa — così non possono divergere di nuovo senza che qualcuno tocchi il legame.

E la passata ha trovato **più di quello che avevo rotto io**: `box recipe=xs-12-sm-6` dichiarava
`min tech/grid/wrap/xs-1-sm-2`, un nome che **nella famiglia `wrap` non esiste** e non esisteva già
prima — il legame vero è `wrap/min-width/sm-6`. Stantio da chissà quando, su nome del frame *e*
etichetta.

> **Una correzione mirata trova i difetti che stai cercando; una rigenerata dalla fonte trova anche
> quelli che non sapevi.** Il costo è identico — una passata invece di due `sed` — e la differenza
> non è la diligenza, è **da dove si copia**.

Igiene della tavola verificata dopo (le etichette si sono allargate di ~47 px): nessuno sbordo a
nessun livello, dal frame `label` fino alla sezione. Cancello delle altezze **identico 4/4** —
una rinomina non muove un pixel.

### Resta aperto

- **§85-a.** Cinque rampe non hanno la gemella di wrap (`xs-12-lg-10`, `xs-12-md-10`,
  `xs-12-sm-10`, `xs-12-sm-7`, `xs-12-sm-8`). `CLAUDE.md` dice già che gli **spaiati non sono un
  difetto** — a deciderlo è il layout del GENITORE — ma il conto non era mai stato scritto: 13
  ricette contro 8 soglie.
- **§85-b** — ⚪ *dichiarata il 25/09, decisione conservativa: sinonimo legittimo.* A xs la soglia di wrap **è** `content/col-6` (CLAUDE.md, «la soglia a xs non dipende dalla ricetta»), quindi il pin su una sola variabile è esatto e `.grid-column` è un atom che nessuno compone. `recipe=xs-6` lega **lo stesso** token (`content/col-6`) a `minWidth` e a `maxWidth`.
  Per una colonna che è metà riga a ogni banda il pin è corretto; quello che stona è il
  **vocabolario**, perché la soglia di wrap ha la sua famiglia (`wrap/min-width/*`) e qui si usa
  quella delle larghezze. Da decidere se è un sinonimo legittimo o il carrier sbagliato.
- **~~§85-c~~ — CHIUSA il 17/09 (giro 369).** Gli otto nomi portano ora solo la ricetta
  (`box recipe=xs-12-sm-6`), e l'aritmetica resta nell'**etichetta visibile**, che è il contenuto
  della vetrina e non un nome: la specifica sta nella descrizione del set, dove è scritto anche
  che l'etichetta si rigenera da `boundVariables`. Zero pixel. Testo originale: I nomi dei frame della `sample tray` portano l'aritmetica (`box recipe=… · min … ·
  max …`), contro la direttiva del 04/09 — *il nome del layer è il nome dell'elemento, la specifica
  sta nella descrizione*. Sono otto, la convenzione è coerente, e cambiarla è un giro suo: qui i tre
  stantii sono stati riportati **alla convenzione esistente**, non a quella giusta.

---

## §86 — «io li vedo ancora disallineati»: il commento aveva ragione, e la risposta del 12/09 era mezza (12/09)

Thread Figma `1921341569`, «check allineamento icone (vale su tutti)». La risposta del 12/09 aveva
corretto `box-message-default-large` e dichiarato chiuso; l'utente ha riaperto con *«io li vedo
ancora disallineati…»*. Aveva ragione: **`medium` era rimasto sbagliato, e di 8 px.**

### Perché la prima diagnosi non bastava: il CSS dice metà della storia

`core.css:11318-11331` è netto e sembra esaustivo:

```
.box-messages-large  .icon.icon-round { position: absolute; left: 1rem; top: 1.35rem }
.box-messages-medium .icon.icon-round { position: absolute; left: 1rem; top: 1.15rem }
```

Ma il **markup** aggiunge utility sullo stesso elemento, e in `pills-light-genericform-message.html`
i quattro `medium` sono scritti in **due modi**:

| | icona | colonna del testo | bottone | asse Figma |
|---|---|---|---|---|
| `danger`, `warning` | `icon icon-round … **pt-2 mt-1**` | `col-… **pt-2**` | sì | `has-CTA=true` |
| `success`, `info` | `icon icon-round …` (nuda) | `col-xs-12` | no | `has-CTA=false` |

Su un elemento **assoluto** il `margin-top` sposta la **scatola** e il `padding-top` sposta il
**contenuto dentro** la scatola. Cioè il kit fa **seguire l'icona al testo** che il `pt-2` della
colonna ha spinto giù, e lo scarto fra i due centri resta **−1,61 in tutt'e due i casi**.

> **Leggere il CSS dice cosa è possibile, non cosa il kit rende — e qui la differenza non è un
> dettaglio: è metà della regola.** Le due utility non stanno nel foglio di stile, stanno
> nell'attributo `class`, e un calcolo fatto sul solo CSS sbaglia **di quanto valgono**, in modo
> perfettamente plausibile. *La prima risposta era aritmetica corretta su una fonte incompleta,
> che è il modo più efficace di sembrare rigorosi.*

### La misura, e lo strumento che la rifà

Nuovo `tools/gate/sonda_msg_icona.mjs` su `pages/ui-elements-form.shtml`, quattro bande (numeri
**identici** a xs/sm/md/lg). Misura la scatola dell'icona, quella del suo SVG e la **prima line
box** del testo — via `Range`, non il rettangolo del paragrafo, che su una `p` di tre righe è alto
quanto tutte e tre e il cui centro non è quello con cui l'occhio allinea.

| posa dell'inchiostro dal border box | kit | Figma prima | Figma dopo |
|---|---:|---:|---:|
| `large` | 26,59 | 26,6 | **26,6** |
| `medium` senza CTA | 23,39 | 23,39 | **23,39** |
| `medium` **con** CTA | 31,39 | **23,39** ✗ | **31,39** |

Corrette le **12** varianti `has-CTA=true`, verificate sulle **16 istanze vive** della pagina in
chiamata pulita e con ricalcolo fino alle foglie. **Cancello identico 4/4** — un figlio `ABSOLUTE`
non contribuisce al flusso, quindi non doveva muovere niente, e non l'ha mosso.

### ⚠ E il primo tentativo non era arrivato: la `y` di un ABSOLUTE non propaga

Avevo scritto la `y` del frame icona sulla main: **attecchisce**, la main la rilegge (23,39), e
un'istanza **creata dopo** la eredita. Le **16 istanze vive** restavano a 19,39 — e il
`paddingTop`, scritto nella stessa passata, era arrivato a tutte. Scrivere la `y` dentro
un'istanza **solleva** («This property cannot be overridden in an instance: relative-transform»).

La leva: il frame `ico` **non dipinge** (`fills: []`, nessun raggio, `ABSOLUTE`), quindi la sua
scatola non si vede e l'unica quantità fedele è la **posa dell'inchiostro**. L'offset è passato
dalla `y` al `paddingTop` (19,39 + 12 = 31,39), che propaga su ogni consumatore vivo. Il wrapper
passa da 32 a 36 di altezza: invisibile e senza effetti, perché non dipinge e sta fuori dal flusso.

> **Il discriminante fra «non propaga mai» e «queste istanze portano un override» costa
> un'istanza usa-e-getta**: si crea, si legge, si rimuove. Senza quella prova le due ipotesi
> portano a due lavori opposti — cambiare carrier, oppure ripulire override.

### Resta aperto, dichiarato — ✅ chiusa (triage 25/09)

> ✅ **Triage del 25/09 (giro 422)**: §86-a è nominata e chiusa (0,73 px con la causa scritta); §86-b è misurata e chiusa nella voce omonima qui sotto e nelle tre sotto-voci del giro 369.

- **§86-a.** Sul `small` l'inchiostro sta a **14** dove il kit dà **13,27**: 0,73 px, sotto la
  tolleranza dichiarata, e lo scarto fra i centri è **0** contro il **−0,23** del kit. Nominato,
  non inseguito — ed è il modo in cui questo file chiude un residuo.
- **§86-b.** Il commento diceva «vale su tutti» e sono state misurate le tre famiglie di
  `box-message-default-*`. Restano **non misurate** `box-message-frame`,
  `box-message-head-my-poste`, i tre `box-message-rack-*` e `.box-message-default-small-icon`:
  hanno un'icona, non è detto che abbiano la stessa ricetta, e nessuno le ha confrontate col DOM.

## ~~§87~~ — CHIUSA il 18/09 (giro 387): l'utente ha cancellato **l'originale** e tenuto la copia

**Risolta, ma non nel verso che questa voce prevedeva** — ed è la ragione per cui va riletta tutta.
L'utente ha cancellato `14272:107473`, cioè **l'originale**, e ha lasciato vivo `22542:125040`. Il
risultato è corretto: sulla page c'è **una sola** `index · MyPoste (area clienti)`, le sue quattro
bande sono `22542:125041/3/5/7`, e le altezze combaciano con la base in repo alla quarta cifra —
`5411,6401 · 4598,6401 · 4280,6396 · 4304,6396`. Geometricamente la copia **è** l'originale.

⚠ **Ma l'esclusione del gate era scritta sull'id della copia, quindi da quel momento il cancello
scartava le uniche bande vive**: `frameTotali: 200` e `n: 50` invece di 204 e 51. Si è **rifiutato**,
che è il verso giusto in cui sbagliare, e a dirlo è stato il **totale atteso** — non l'impronta, che
si sarebbe letta come «qualcosa si è mosso» e avrebbe mandato a cercare una geometria.

> ⚠⚠ **Una lista di esclusione scritta su un id è una fotografia con una data, e quando il problema
> che la giustificava viene risolto non diventa inerte: diventa il difetto.** Vale per ogni
> `ESCLUSI`, `TAGLIATE`, `dichiarato` di questo repo — sono tutte deroghe che sopravvivono alla
> loro ragione. *Il predicato che le tiene oneste non è rileggerle: è che il gate conti anche la
> popolazione SANA, perché è l'unico numero che cambia quando la deroga smette di servire.*

`tools/gate/dump_altezze.js` ha ora `ESCLUSI = []` con la storia scritta accanto, e le quattro
impronte sono tornate identiche al baseline (1451243761 · 3716707128 · 1553767267 · 3976820568).

Testo originale della voce:

### §87 — Il duplicato `22542:125040` su `MyPoste — pagine`: da cancellare dall'interfaccia — ✅ chiusa (l'utente ha cancellato l'originale, il duplicato è la banda viva)

**Che cos'è.** Quattro frame di pagina in più su `Pages / MyPoste / MyPoste — pagine`: un
duplicato delle quattro bande di `index · MyPoste (area clienti)`, nominato
`myposte-index · MyPoste (area clienti)`, id **`22542:125040`**, figli
`22542:125041 / 125043 / 125045 / 125047`, tutti **visibili**, 3900×5412, posato a `y=0` **sopra**
l'originale `14272:107473`, che sta a `y=5612`. Tutti i fratelli della page portano id `14272:*`.

**Come si è visto.** Non dall'impronta — dal **totale atteso** del cancello: `frameTotali: 208`
invece di 204. Che sia nuovo lo prova la base in repo, che ne conta 204 e porta quel nome quattro
volte (`scratchpad/ciclo-schermate/grezzo/parti/p*.txt`).

**Perché è aperto invece che chiuso.** È una cancellazione su una page di composizione, di un nodo
di provenienza incerta, su un file condiviso. Le due regole di questo file che valgono qui dicono
la stessa cosa: `remove()` su un COMPONENT non cancella ma lascia un **ghost**, e la cancellazione
vera si fa dall'interfaccia; e non si cancella ciò che non si è stabilito essere spazzatura —
*la «spazzatura» può essere un pezzo vero del kit modellato male*.

**Che cosa serve.** Che l'utente guardi i due sottoalberi affiancati e cancelli il duplicato
dall'interfaccia. Se invece è materiale suo, deliberato, va **dichiarato nel nome** — e allora il
totale atteso del gate sale a 208, che è la riga che se ne accorge.

**Nel frattempo.** Le quattro parti del cancello girano con
```js
const ESCLUSO = '22542:125040';   // duplicato NON nella base in repo — dichiarato, non cancellato
```
in testa alla camminata, e ognuna riporta `sottoalberiScartati: 1`. Con l'esclusione le impronte
sono identiche al baseline 4/4.

## §86-b — misurata: le cinque famiglie hanno TRE ricette, due combaciano, tre restano aperte — ✅ chiusa (triage 25/09: le tre aperte sono §86-b-1/2/3, chiuse nel giro 369)

La voce diceva «hanno un'icona, non è detto che abbiano la stessa ricetta, e nessuno le ha
confrontate col DOM». Confrontate: **non ce l'hanno**, e le ricette sono tre.

`tools/gate/sonda_msg_icona.mjs` ha ora `--sel`, perché `.box-frame` e `.box-rack` non sono
`.box-messages` e un selettore solo non le vede. Misure in
[`scratchpad/msg-icona/`](scratchpad/msg-icona/README.md).

| meccanismo | famiglie | la quantità che risponde |
|---|---|---|
| icona **ASSOLUTA** posata con `top` + le utility del markup | `.box-messages` (§86) | scarto dalla prima riga |
| icona **ASSOLUTA** **centrata sul box** | `.box-frame` e la sua variante gialla | scarto dal **centro del box** |
| icona **IN FLUSSO**, in cima a un flex row | `.box-rack` | nessuna delle due: la posa è il `padding-top` |

> **Su `.box-frame` lo scarto dalla prima riga va da 0 a 52 e non è un difetto: è la resa
> voluta.** `dBox = 0` su **20 righe su 20** — cinque firme di classe, quattro bande, due
> pagine — mentre `dCentri` è una funzione dell'altezza del box. *Applicare a una famiglia la
> metrica di una sorella non dà un numero sbagliato: dà un difetto che non esiste, e con
> l'aria di essere grosso.*

### Chiuse

- **`box-message-frame`** — **identico**, e non sulle varianti ma sulle **16 istanze vive**
  (`index` e `ui-elements-form`, quattro bande, `type=H` e `type=V`): box e `icoTop` alla
  cifra (V: 154/62 · 150/60 · 126/48 · 126/48 su `index`; H: 130/50 · 94/32 · 66/18 · 66/18).
- **`box-message-rack-payment-card`** — **identico** 4/4: `80 / icoTop 16` a xs, `96 / 24` da
  sm, icona 48 in flusso col `padding-top` della fascia.

### ~~Restano aperte, con la misura~~ — CHIUSE tutte e tre il 17/09 (giro 369)

**§86-b-1 · `box-message-head-my-poste` — il perimetro era il difetto, non la misura.** Le
istanze **ci sono**: camminando `index` ed entrando anche negli interni delle main si trovano su
tutte e quattro le bande, dentro il riflesso di `abstract_my-poste`. E rendono i numeri del kit:
**390×90 a xs**, 82 a sm·md·lg — cioè il `90` che la voce dava per mancante. Le due varianti a 82
sono le **anteprime** della libreria alle loro larghezze (378 e 461), non ciò che rende.
⚠ Resta l'icona, e il numero che decide è l'**inchiostro**, non la scatola: il kit ha uno `<span>`
di **30×30** con un `<use>` che disegna **24,88×24,88** centrato (misurato con `getBBox`, non col
rettangolo dello span); la libreria ha l'icona in una scatola di **32** con un vettore di **26**.
I due rapporti non coincidono (0,829 contro 0,8125), quindi portando la scatola a 30 — fatto —
l'inchiostro va a **24,38**: restano **0,5px**, e sono del rapporto dell'asset, non della posa.
Le varianti non si sono mosse, il cancello è identico 4/4.

**§86-b-2 · `box-message-rack-custom` — la voce misurava il nodo sbagliato.** I 65 di `icoTop` non
erano l'icona del box: erano la **freccia del link nel footer**, perché nel kit l'icona di quel
box è un `<img>` e la sonda cerca `.icon` — che lì è solo il glifo del «Vedi dettaglio». Misurato
il nodo giusto (`tools/gate/` non aveva il caso: sonda in `scratchpad/sonda_rack.mjs`), il kit a
xs dà **356×113,64** con l'`<img>` **25×25 a top 16, left 16**, il primo wrap `align-items: start`
e il secondo in **colonna** (body sopra, footer sotto). Figma dà **356×114**, icona **25×25 a 16**,
stessa impilatura: **identico** a 0,36 di arrotondamento. *E i «56px di distanza fra due istanze
della stessa variante» erano la stessa cosa: due frecce di link in due contesti diversi.*

**§86-b-3 · `box-message-rack-file` — il confronto era contro la pagina sbagliata.** La voce
misurava `.list-file-excel` su `ui-elements-applicative-components`, che **non è** una delle 204
bande. Leggendo la catena degli antenati delle sei istanze (la camminata che prima andava in
timeout, ora ristretta ai frame di `index` e `ui-elements-form`) si vede che modellano i box di
`ul.list-file.list-black.list-tailback` dentro `pills-light-genericform-list`, che vive **su
`ui-elements-form`** — cioè su una banda del ciclo. E le sei altezze combaciano col kit:
**110 · 259,2 · 134 · 86 · 86 · 110** su entrambi i lati. *Il «+16» era la differenza fra due
pagine diverse, non fra Figma e il kit.*

Testo originale delle tre voci:

- **§86-b-1 · `box-message-head-my-poste`.** L'icona è **32** dove il kit dà **30**; il centro
  coincide, quindi non muove niente (è assoluta) — ma è la scatola dell'asset, non l'inchiostro.
  E il box: il kit rende **90 · 82 · 82 · 82**, le due varianti Figma sono **82 tutt'e due**,
  cioè −8 a xs. ⚠ **Zero istanze vive trovate** sul frame `index`, dove il kit ha invece la sua
  ancora (`myposte/index.shtml:58-86`): può voler dire che la pagina non la istanzia, oppure che
  sta dentro gli interni di una main (`abstract_my-poste`) dove la camminata non entra per
  contratto. *Il limite è del perimetro, non della misura, e va risolto prima di chiamarlo
  difetto.*
- **§86-b-2 · `box-message-rack-custom`.** A xs il kit **impila** (`flex-column`, `.flex-sm-row`
  da 768) e l'icona finisce a `icoTop = 65`, cioè **sotto** il primo blocco di testo; in Figma
  sta a **16** sull'istanza di `index` e a **72** su quella di `ui-elements-form`. Due istanze
  della stessa variante `breakpoint=xs` a 56 px di distanza: prima di guardare il kit, è
  l'**incoerenza fra fratelli** che apre il caso.
- **§86-b-3 · `box-message-rack-file`.** Nel kit **non c'è nessun `.icon`**: il glifo è il
  `::before` di `.list-file-excel`, cioè un marcatore di lista. Il box rende **46 costante**
  alle quattro bande (`py-2` 8+8 su un `li` alto 30) contro i **62** di Figma: **+16**.
  ⚠ E la classe vive solo su `ui-elements-applicative-components.shtml` — che **non è una delle
  204 bande** — mentre in Figma la famiglia ha **6 istanze per banda sul frame
  `ui-elements-form`**, alte da 62 a 259,2 perché stirate in una riga di tile. Prima di
  correggere i 16 va stabilito **che cosa modellano quelle sei**: la catena degli antenati non
  è stata letta (la camminata sul frame è andata in timeout).

### E un difetto del kit, registrato dove va

> ⚪ **Triage del 25/09 (giro 422)**: dichiarato, il refuso `flex--row` è in CENSIMENTO §41.

`index.shtml` porta `class="box-frame box-yellow flex **flex--row** m-0"` — due trattini, e la
classe non esiste nel CSS. Benigno solo perché `row` è il default di `flex-direction`.
`CENSIMENTO.md` §41. *L'ha trovato il raggruppamento per firma di classi: un refuso in un
attributo `class` non produce un errore, produce una popolazione in più in un censimento.*

## §88 — L'auto-layout nel file: 93% delle varianti ce l'ha, e le 66 che non ce l'hanno sono modelli-posizione

Domanda dell'utente: *«perché i component set non sono fatti con auto layout? Per non creare
un'anteprima falsa?»* La premessa non reggeva, e la risposta vera è un'altra.

| | set (167) | varianti (974) |
|---|---:|---:|
| VERTICAL | 104 | 395 |
| HORIZONTAL | 19 | 513 |
| GRID | 6 | — |
| **NONE** | **38** | **66** |

**Il contenitore del set è arredo di tavola**: un'istanza punta a una *variante*, mai al set, e
il frame del set non rende da nessuna parte. Il suo `layoutMode` non può produrre un'anteprima
falsa, perché non produce nessuna anteprima. I 6 in `GRID` sono le famiglie bottone (32, 40, 36,
12 varianti), dove la griglia *è* la leggibilità: righe = un asse, colonne = un altro.

**L'anteprima falsa esiste, ma è un'altra trappola** — già scritta in `CLAUDE.md`: un componente
pilotato dai **modi** rende al default della collection, cioè `xs`, finché non si costruiscono le
colonne di anteprima. È il motivo per cui le misure di §86-b sono state prese sulle istanze vive
dei frame di pagina e non sui set.

### Le 66, misurate

**50 hanno zero o un figlio**: l'auto-layout lì non decide niente. Le **16 con ≥2 figli** sono
tutte modelli-posizione, e il **constraint** dice quale — è lui il meccanismo, non un'assenza di
meccanismo:

| constraint | esprime | dove |
|---|---|---|
| `SCALE/STRETCH` | posizione **a percentuale** | 16 rail di `.animation-objgroup-*` (`left 10%…85%`) |
| `STRETCH/STRETCH` | due figli **coestensivi** = stack | `progress-bar`: Track + SLOT Segments |
| `CENTER/MIN` | pattern centrato, ancorato in alto | 15 bolle di `.page-background` |
| `CENTER/CENTER` + `STRETCH/MAX` | play al centro **e** controlli a filo del fondo | `embed-video` |
| `MIN/MIN` su misura fissa | niente da impaginare | `.progress-bar-circle` 64×64, `profile-completion-ring` 50×50 |

> **La prova che il constraint funziona non è leggerlo, è aprire i consumatori.** Le **53 istanze
> vive** di `progress-bar` vanno da **356 a 1090** di larghezza e i figli seguono sempre — 0,5 px
> di arrotondamento sulle tre larghezze frazionarie (496,5 · 661,5 · 811,5), dentro la tolleranza
> dichiarata. *La firma del contenitore congelato non è «il genitore non ha auto-layout»: è «i
> figli non si muovono quando l'istanza cambia».*

**Eseguito**: la scelta è deliberata, quindi è stata **dichiarata** nella descrizione dei 10
owner, col meccanismo scritto per famiglia — regola §7, altrimenti il prossimo censimento la
ripristina. Cancello identico 4/4 (`scratchpad/gate-provamatteo/after10/`).

### §88-a — `popover` RIFATTO: il palloncino ora hugga — ✅ CHIUSA il 16/09

L'unico difetto vero uscito dal censimento dell'auto-layout. Il `Text` è `MIN/MIN` in un frame che
**non hugga**, e in più ha `textAutoResize: HEIGHT` — cioè **cresce mentre il palloncino no**: il
fumetto è calibrato su *questa* stringa e una più lunga ne esce. Classe «contenitore congelato al
valore giusto».

§88-a lasciava aperta la domanda che decide se sia un difetto vero: *il kit il popover lo rende mai
con un testo diverso da quello modellato?* Misurato con `tools/gate/sonda_popover.mjs` (dati in
`scratchpad/popover-kit.json`). **Sì, e ne rende tre scatole:**

| scatola | n | caratteri | bande |
|---|---:|---:|---|
| `144 × 102` | 44 | 57 e 69 | tutte |
| `144 × 259` | 6 | 115 | 414, 768 |
| `168,94 × 229` | 10 | 115 | 768, 992, 1334 |

Il testo doppio — le due pillole «eliminabili al click» di `pills-light-popover.html` — porta il
contenuto da **98 a 178** di altezza, e il palloncino a **259**. Figma può rendere solo la prima
riga di quella tabella.

> ⚠ **E la prima corsa della sonda aveva risposto «una sola misura», cioè la risposta sbagliata
> alla domanda giusta.** La pillola del popover è un **taglio dichiarato** di `ssi_inline.py`
> (decisione dell'utente, 05/09: la vetrina mostra l'innesco, non il pannello), quindi la sonda
> vedeva tre trigger invece di nove — quelli di `genericform`, tutti col testo corto. *Un taglio
> fatto per il cancello delle altezze non è un taglio valido per una misura di componente*, e non
> lo dichiara: dichiara solo di aver tagliato. La sonda ora ri-inietta il frammento dal server del
> kit e lo scrive nel proprio risultato (`reinserito: ok 6`).

**E c'è un terzo fatto che nessuno aveva**: il kit rende un `.popover-title`, che in Figma **non
esiste**. È lui a portare il popover a 168,94 di larghezza da sm in su — il titolo non è
vincolato ai 140 del contenuto, solo `.popover-content` lo è (`core.css:9833`).

#### La specifica del rifacimento, misurata dal DOM

| nodo | misura |
|---|---|
| `.popover` | fondo `#5D5E61` · bordo 1 `rgba(0,0,0,.2)` · raggio 6 · padding 1 · ombra `0 5 10 rgba(0,0,0,.2)` · `max-width` 276 |
| `.popover-title` | fondo `#5D5E61` · testo bianco 14/30 peso 600 · padding 8/14 · filetto sotto 1 `#EBEBEB` · **larghezza naturale**, non 140 |
| `.popover-content` | testo bianco 14/20 peso 400 · padding 9/14 · **larghezza 140 FISSA** (`core.css:9833`, col commento `/* test */` che è un difetto del kit da segnalare) |
| `.arrow` | triangolo CSS 22×11 (`top`/`bottom`) o 11×22 (`left`/`right`), `position: absolute`, fondo `#5D5E61` da `.arrow::after` |

**La forma Figma che ne discende**: radice auto-layout VERTICAL `HUG×HUG` con `maxWidth` 276, la
ricetta della superficie (`INSIDE` + `strokesIncludedInLayout`), il titolo come `FRAME` legato a
una BOOLEAN `has-title` (default spento: il kit lo rende su 2 pillole su 9), il contenuto `FIXED
140 × HUG` e la freccia in `ABSOLUTE` col constraint dal lato del `placement`.

⚠ **Non è una conversione, è una ricostruzione**: palloncino e freccia sono oggi un solo
`BOOLEAN_OPERATION` (`Union`), quindi il fondo *è* la stessa forma che disegna la punta, e le
quattro varianti hanno quattro Union diverse.

**Il rifacimento è SICURO**: `popover` ha **zero istanze** in tutto il file — 204 bande più nove
page di libreria, col predicato corretto di §75-l. Niente può rompersi.

⚠ Difetto del KIT segnalato: `.popover-content { width: 140px; /* test */ }`
(`core.css:9833-9836`) — `CENSIMENTO.md` §42. Un `width` fisso su un pannello che Bootstrap
dimensiona col contenuto, con un commento che dice «test», è un valore lasciato lì: è quello che
impedisce al popover di allargarsi fino ai 276 del `max-width`, e che lo fa **allungare** invece
che allargare.

#### Fatto, e la prova è che riproduce tutte e tre le scatole

| | kit | Figma dopo |
|---|---:|---:|
| testo corto (57 car.) | 102 | **102** |
| testo lungo (115 car.), senza titolo | 178 + 4 di scatola | **182** |
| testo lungo **con titolo**, da sm | 229 | **229** |

E i pezzi: `popover-content` **140×178** contro i 140×178 del DOM, `popover-title` alto **47**
contro 47, freccia **22×11** su top/bottom e **11×22** su left/right. Il nuovo modello è una radice
auto-layout che HUGGA con la ricetta della superficie, il titolo legato a `has-title` (spento di
default: il kit lo rende su 2 pillole su 9) e la freccia in `ABSOLUTE` col vincolo dal lato del
`placement`.

> **La freccia non è stata posata con una formula ma per VERIFICA.** Un poligono ruotato di 180°
> ha la scatola resa a `(x−w, y−h)`, quindi scrivere la posizione «giusta» la mette 22 a sinistra e
> 11 in alto di dove serve — e a 90° la regola cambia ancora. Invece di derivare la convenzione, la
> passata scrive, **rilegge `absoluteBoundingBox`** e corregge la differenza: quattro varianti,
> quattro rotazioni diverse, e la posa resa combacia al centesimo su tutt'e quattro. *Quando una
> trasformazione ha una convenzione che non ricordi, non cercarla: misurala.*

Il set vecchio (`11830:83`) è marcato `⛔ DEPRECATO — popover (palloncino fisso)`, **zero istanze
in tutto il file**, e la cancellazione la fa una persona dall'interfaccia. Template Code Connect
ri-puntato al nodo nuovo e alle property nuove, con `dismissible` che ora si **deriva** dal titolo
invece di essere una costante — nel kit le due cose coincidono 2 su 2 e 4 su 4.

**Cancello identico 4/4**; igiene di `Overlay` verde (tre sezioni a `y=0`, gutter 80, zero
sciolti).

### §88-b — `drilldown-separator`: tre `MIN/MIN` e zero consumatori — ⚪ dichiarata (triage 25/09)

> ⚪ **Triage del 25/09 (giro 422)**: zero consumatori: convertire calibrerebbe sul nulla. La scelta sta nella descrizione del set.

Linea, fondo dell'etichetta e `Label` sono tutti e tre `MIN/MIN` in un frame 364×24, cioè
appuntati in alto a sinistra. Oggi ha **zero istanze**, quindi non rende male da nessuna parte —
ma un consumatore che lo allarga vedrebbe la linea restare a 316 e l'etichetta fuori centro.

È anche l'unico dei dieci dove una conversione sarebbe *facile* e *corretta*: `bg text` porta già
un padding simmetrico di 12 attorno alla `Label` (119+126 contro 131+102), quindi hugga
naturalmente; e la radice vuole la linea `STRETCH` con l'etichetta centrata sopra. Non l'ho fatto
perché **non c'è un consumatore che dica se la misura 364 sia quella giusta**, e una conversione
senza un caso reale calibra sul nulla.

## ~~§89~~ — CHIUSA il 16/09: gutter a 80 su tutte e dieci le page

Eseguita (decisione dell'utente): 30 sezioni rispostate sulla sola `x`, guardia per nodo su
larghezza, altezza e `y`. Dieci page su dieci a **80**, tutte a `y=0`, partenza da 0. Cancello
identico 4/4. Il censimento che l'aveva aperta:

`CLAUDE.md` dichiara `.Documentation:section/gap` = **80** e il cancello dell'ordine della tavola
lo verifica. Misurato il 12/09 sulle dieci page di libreria:

| gutter | page |
|---:|---|
| **80** | Display (rifilata in questo giro) |
| **100** | Content sections · Action |
| **76** | Feedback · Input · Navigation · Overlay · Layout · Image assets (1 sola sezione) · Extra |

Cioè la regola vale su una page su dieci. ⚠ E il valore 76 è quello che `CLAUDE.md` già
registrava come deriva («Foundations lo rispetta, `Card` sta a 76 — la regola vecchia diceva 200
ed era stale»): non è nuovo, è **non censito**.

**Che cosa serve.** Una passata sola, meccanica e identica a quella fatta su Display: si ordina
la fila per `x`, si ripone ogni sezione a `cursore = precedente.x + precedente.w + 80`, con la
guardia che larghezza, altezza e `y` non si muovano. Non tocca nessun pixel di prodotto — il
cancello delle altezze è per costruzione insensibile a una page di documentazione.

**Perché è aperto.** Sono otto page e l'utente stava lavorando a mano proprio lì: spostare le sue
sezioni dentro una verifica che lui ha chiesto sarebbe stato il tipo di iniziativa che non si
prende. E prima di uniformare va deciso se **100** su Content sections e Action sia deliberato —
sono le due page con le sezioni più larghe, e un respiro maggiore fra fasce può essere una
scelta. *Se lo è, va dichiarato, o la prima passata lo cancella* (regola §7).

## §90 — Le code dei commenti del 16/09

Quattro voci su otto eseguite (DIARIO 16/09). Queste restano.

### ~~§90-a~~ — CHIUSA il 16/09: i due atom sono stati cancellati dall'utente

Verificato camminando le page (265 set, Display 98 → 96, zero blocchi residui). I due id
rispondono ancora con `parent: null`: sono ghost, ed è così che Figma cancella anche
dall'interfaccia. Template Code Connect e righe della fotografia rimossi.

### ~~§90-b~~ — CHIUSA il 16/09: il bordo imita la barra, e ora è legato

Misurato sul DOM di `appuntamenti-home`: il caso fedbar **rende**, col bordo `#F2F8FF`. In Figma
il puntino del fedbar aveva `#EEDC00`. La regola sotto: **il bordo imita il fondo della sua
barra** (anello di ritaglio) — quindi il tratto è ora **legato al token del fondo della riga**,
`color/display/surface/light` sul fedbar e `color/feedback/background/accent` sulla navbar, così
la relazione non può divergere. Testo originale della voce:

`core.css:7939-7944`: `#content-navbar .icon.icon-alert:before { border-color: #eedc00 }` e
`#content-fedbar .icon.icon-alert:before { border-color: #f2f8ff }`. In Figma tutti e due i
puntini hanno il tratto `#EEDC00`. Il caso fedbar (`header-content-fedbar-logged.html:68`) non è
stato misurato sul DOM in questo giro — su `myposte/index` rende solo quello di navbar — quindi
prima di aggiungere una variante va stabilito **se e dove il kit renda davvero quel secondo
caso**. Regola dell'ancora: si cerca la resa, non il selettore.

### §90-c — L'allineamento delle didascalie nei cartigli — ✅ chiusa (triage 25/09)

> ✅ **Triage del 25/09 (giro 422)**: doppione della ~~§90-c~~ più sotto: 223 cartigli legati.

Commento `1928513063`. Misurato: nel blocco il `body` è `SPACE_BETWEEN` col `sample tray` alto
**58** e la colonna della didascalia alta **176**, col testo centrato dentro. Quando il campione
è corto la didascalia gli finisce una sessantina di pixel più in basso. ⚠ **Non riguarda i due
blocchi del commento**: riguarda ogni cartiglio con un campione basso, quindi prima di toccare
un allineamento va contata la popolazione — quanti blocchi hanno il `sample tray` più corto
della colonna — o si corregge il caso che si sta guardando e si lascia il resto incoerente.

### §90-d — `table-responsive-viewport` come pubblico, `table` come suo figlio — ✅ chiusa (triage 25/09)

> ✅ **Triage del 25/09 (giro 422)**: doppione della ~~§90-d~~ più sotto: tier invertito.

Commento `1928562779`: *«forse il contenitore (viewport) dovrebbe essere il public component, e
table un suo figlio... anche nei casi in cui non scrolla»*. È un'inversione di modello, non una
correzione. Va misurato prima **quanti consumatori istanziano `table` senza il viewport**: sono
loro a pagare la migrazione, e il numero decide se l'inversione è una semplificazione o uno
spostamento di costo.

### ~~§90-e~~ — CHIUSA il 17/09 (giro 369): tutti e sei risultano RISOLTI

Verificato sulla fotografia dei commenti (`scratchpad/commenti-368b.json`): `1923724127`,
`1923723276`, `1923723228`, `1920411137`, `1920324115` e anche `1921341569` (§86) portano
`resolved_at`. Li ha spuntati l'utente dopo le risposte dei giri 359-366. *Una voce che elenca
thread «ancora aperti» è una cache dello stato dei thread, e si verifica risolvendola, non
rileggendola.* Testo originale:

`1923724127` «la description non dovrebbe essere nel body?» (Outcome) · `1923723276` e
`1923723228` «dove sta?» (Showcase e Banner campagna) · `1920411137` «ricontrollare ed
eventualmente aggiornare tutti i contenuti» (Foundations) · `1920324115` «check posizione (e
numero dei) link» (Abstract).

### ~~§90-c~~ — CHIUSA il 16/09: didascalia allineata al campione, una ricetta sola

Eseguita (decisione dell'utente: allineare alla prima riga). `col` 40→16 con top e bottom legati
a **`tier/caption/tray-padding`** — lo stesso token del tray, perché è quello il fatto — e `desc`
24→0. 223 cartigli, 223 legati, 72 blocchi accorciati e zero cresciuti. Tre `sample tray` col
padding letterale legati al token; due erano a 24. Il censimento che l'aveva aperta:

Censiti i **221** cartigli che hanno sia `sample tray` sia colonna della didascalia:

| | n |
|---|---:|
| campione **più corto** della didascalia (Δ < −8) | **48** |
| circa pari (|Δ| ≤ 8) | 3 |
| campione **più alto** | **170** |

I 48 stanno su 8 page (Display 16, Navigation 14, Feedback 6, Input 5, Layout 3, Action 2,
Content sections 1, Extra 1); i peggiori sono `divider-separator` (−174), `.carousel-dots`
(−144), `.tab-line` (−143). ⚠ **E l'allineamento della colonna è UNIFORME su tutti e 221**
(`MIN/MIN`, `sizV=HUG`): non c'è un difetto locale da correggere, c'è una **regola da scegliere**,
e qualunque regola si scelga tocca 221 blocchi con 170 che oggi stanno bene. *Il numero che
decide non è 48: è 170.*

### ~~§90-d~~ — CHIUSA il 16/09: tier invertito

Eseguita (decisione dell'utente): `table-responsive-viewport` è ora `COMPONENT`, `table` è
`BUILDING BLOCK`. Cinque legami per parte, i nomi dei blocchi, le pill e la dichiarazione in
prosa. ⚠ I **nomi dei set non cambiano** — fra i due tier pubblicati il nome non discrimina —
quindi nessun template Code Connect e nessuna riga della fotografia da toccare. Misura che la
sostiene, sotto:

Censite le istanze di `table` su tutto il file: **46**, di cui le **40 composte in pagina** (su
`ui-elements-form`) stanno **tutte dentro `table-responsive-viewport`**. Le 6 fuori sono dentro
le main di libreria — 2 in `figure-table`, 4 nelle varianti del viewport stesso. **Nessuno
compone `table` nudo.**

Quindi l'inversione proposta dal commento non sposta un costo: **descrive l'uso reale**. A non
concordare è il **tier**: `table` è `COMPONENT` (pubblico) e `table-responsive-viewport` è
`BUILDING BLOCK`, cioè la gerarchia dichiarata è il rovescio di quella usata. Invertirli vuol
dire cambiare che cosa la libreria pubblica e che cosa chi compone importa, quindi è una
decisione dell'utente e non una correzione — ma ora ha il numero che la sostiene: 40 su 40.

## §91 — Foundations: che cosa resta dopo il giro 359 (16/09)

Il commento `1920411137` («ricontrollare ed eventualmente aggiornare tutti i contenuti») ha
prodotto quattro correzioni — timbro, guscio di Motion, filetti, testi di Tassonomia — e
quattro voci aperte, tutte **con la misura**. Cronaca in `DIARIO.md`, giro 359.

### §91-a — I quindici testi legati per PROSSIMITÀ, non per convenzione — ⚪ dichiarata il 25/09

> ⚪ **Dichiarata il 25/09 (giro 422), decisione conservativa dell'utente: si tiene la scelta attuale.** I 15 testi restano su `text/strong`: la misura non decide fra `caption` ed `eyebrow`, e il difetto vero (un colore fuori palette) è chiuso.

Su `Tassonomia`, 48 dei 63 testi neri hanno preso il token che le nove sezioni sane usano per
quello stesso stile di testo (unanime su due stili, 40-contro-2 sul terzo). I **15 restanti**
— 5 intestazioni di tabella in maiuscolo (stile `a46870dd…`, 11/600) e 10 etichette d'esempio
(stile `0be84a9f…`, 13/500) — sono stati legati a **`text/strong`** perché è il token più
vicino al `#000000` che rendevano, non perché la page lo dica: sullo stesso stile le sorelle
danno `strong×69 · eyebrow×48` (e fra le sole maiuscole `heading×24 · caption×12 · eyebrow×2`)
e `row-label×113 · default×53`. Restringere ai fratelli veri — i TEXT dentro un frame
`intestazione`, `fs11 w600` — dà **due** occorrenze, discordi (`caption×1 · eyebrow×2`).

*La misura non decide, e va detto: è una scelta.* Chi disegna la tavola la cambia in un click
(sono due gruppi omogenei); il difetto vero — un colore fuori palette su un'intera sezione — è
chiuso in ogni caso.

### §91-b — ⚠ RISCRITTA il 17/09: la voce che stava qui era sbagliata in tutte e due le metà

La prima stesura (16/09) diceva: *«su Breakpoint il valore più frequente di tutta la page è
`#0f52e0` con 255 occorrenze, che è alla cifra `accent/info`: un campione che ha smesso di
legare il token»*, e metteva fra le cose da guardare la famiglia `overlay/*` come se fosse
orfana. Misurato il 17/09:

- i **255 `#0f52e0` non sono su Breakpoint ma su Motion**, e sono gli ELLIPSE `dot` delle sei
  curve di easing. Legati (nuovo `diagram/curve`, alias di `accent/info`): **voce chiusa**;
- la famiglia **`overlay/*` ha 139 consumatori sulla page `Layout`** — censita sui tre carrier
  (alias fra variabili 0, stili 0, nodi su 18 732 con `Pages` esclusa e dichiarata). Non è
  orfana, e Foundations non la usa perché sono i token dei diagrammi di griglia di un'altra
  page: **voce chiusa, era un falso positivo.**

*Il difetto della vecchia voce era di metodo, non di numero: avevo incrociato «il valore più
frequente della page» con «i letterali di questa sezione», che sono due censimenti diversi.*

### ~~§91-b-bis~~ — CHIUSA il 17/09 (giro 370): la classe «UI simulata» c'era, il predicato no

La voce chiedeva una decisione di colore sui 396 letterali di `Breakpoint, Grid & Layout`, e
l'utente ha scelto «estendo la banda dove ha senso». Il censimento per blocco ha cambiato la
premessa: in quei blocchi il colore **non** codifica la banda, codifica il **ruolo**, e sono i
blocchi a dichiararlo con la propria `Legenda` («Colonna», «Margin», «Gutter», «Offset (colonne
vuote)»). Eseguito su quella base — dieci token `diagram/*`, 436 nodi, zero colori non
classificati — e la banda applicata dove la banda è il soggetto: le barre di `Larghezza
Contenuto` (già legate) e i quattro badge di banda. Cronaca in `DIARIO.md`, giro 362.

**Che cosa resta letterale sulla page**, e con quale ragione:

| | fill | stroke | perché |
|---|---:|---:|---|
| Motion | 235 | 71 | UI **simulata** in movimento. ⚠ La dichiarazione del §9 di `scratchpad/verifica-foundations.md` copre gli **80 TEXT**, non i 306 paint: il resto è da ri-misurare |
| Accessibility | 3 | 33 | i 28 `#E0E0E3` sono i bordi dei controlli simulati — stessa classe di Motion, non misurata |
| Color · Spacing · Elevation · Typography · Radius · Stroke | 35 · 27 · 16 · 11 · 9 · 1 | 0 · 0 · 1 · 0 · 0 · 0 | non misurati uno per uno |
| Breakpoint · Tassonomia | **0** · **0** | **0** · 1 | chiusi |

**CHIUSA il 17/09 (giro 370), eseguendo il predicato che la voce stessa scriveva** — *questo
nodo simula un componente del kit, o disegna il diagramma della tavola?* Misurata su `Motion` e
`Accessibility`: **90 legami** in due passate, e i letterali di diagramma passano da 52 a **5**,
tutti dichiarati nel nome. Due variabili nuove in `.Documentation`: `swatch/border` (#E0E0E3, 28
consumatori, gemello dichiarato di `swatch/backdrop`) e `section/color/border/card` (#E5E7EB, 15
consumatori). Cronaca in `DIARIO.md`, giro 370; da lì escono due cose che valgono oltre la voce:

- **la discriminante non è nei nomi, è nei colori**: dentro le scene i letterali sono la palette
  del **kit** (`#0047BB`, `#404040`), fuori sono i grigi della documentazione;
- ⚠ **un predicato che eredita verso il basso sbaglia sul confine**, cioè sul nodo che porta il
  nome da cui eredita: le 15 card `Motion / …` risultavano «simulate» perché si chiamano `Modal`,
  `Popover`, `Side drawer`, mentre la card **ospita** la scena. Su quindici fratelli identici il
  censimento ne vedeva **uno**, e l'ho legato prima di accorgermene.

Resta aperta la sola scelta che non è una misura: `RESIDUI.md` §99.

Testo originale della voce: *«La classe che resta aperta ha un nome preciso: "UI simulata", e non
è mai stata misurata come popolazione. È dichiarata su 80 TEXT di Motion e vale plausibilmente per
i 306 paint di Motion e i 36 di Accessibility, ma "plausibilmente" è esattamente la parola che
questo file non accetta … Fino a quella misura, "è simulata" non è una dichiarazione: è un'ipotesi
che copre 342 nodi.»*

### §91-c — Il conteggio dei timbri è una cache, e adesso ha un censimento — ✅ chiusa (triage 25/09)

> ✅ **Triage del 25/09 (giro 422)**: descrizione riscritta col censimento al posto del numero (DIARIO giro 359).

I timbri `_Status` sono 75 su dieci page, e la descrizione della variabile ne dichiarava 67:
il numero era vero quando è stato scritto. La descrizione riscritta **non porta più il
numero**: porta il censimento che lo ricalcola (cercare i frame `_Status` e contare i TEXT
senza `boundVariables.characters`; se non sono zero, il timbro è tornato a essere una copia).

⚠ Il timbro di **Motion** non era nei 75: il suo frame si chiamava `" "`, quindi nessun
censimento scritto sul nome poteva vederlo — ed era l'unico del file a rendere `UI LIBRARY -
POSTE.IT` **senza versione**. È la stessa firma del §83: un censimento per nome risponde
«tutti a posto» sulla popolazione che riesce a vedere.

### §91-d — Il contenuto: che cosa è stato verificato il 17/09 e che cosa resta — ✅ chiusa (triage 25/09)

> ✅ **Triage del 25/09 (giro 422)**: chiusa nel corpo; la riga su `Breakpoint, Grid & Layout` la copre §117 (giro 421): valori misurati sul DOM e tavola rigenerata.

Aggiornata dopo il giro 361, che ha misurato invece di rimandare. **Verificato, con la
popolazione dichiarata:**

- i **197 campioni** delle sezioni di token legano il token che nominano — 22 confronti
  numerici (22/22) e 162 sull'alias dichiarato dall'etichetta (162/162 seguendo la catena fino
  al terminale). I 51 senza legame sono righe **senza campione**: voci di catalogo, un `—`, un
  campione largo zero, la grammatica dei nomi di `utility/spacing`;
- la **tabella `col-N`** — che `CLAUDE.md` dichiarava come l'unico punto capace di divergere in
  silenzio, perché `characters` non si lega a una variabile FLOAT — torna in **28 voci su 28**
  contro l'aritmetica `tech`.

**Resta da fare, e non è stato nemmeno cominciato:** la verifica contro il **DOM del kit**.
Quella di sopra è una verifica di coerenza *interna* (l'etichetta contro il token), non dice
niente su se il token porti il numero che il kit rende. Le due cose si confondono facilmente:
una tavola può essere perfettamente coerente con sé stessa e sbagliata su tutta la linea, ed è
esattamente la forma di difetto che il §5 di `CLAUDE.md` chiama «il valore giusto sul carrier
sbagliato» vista dall'altro lato.

**Le tre voci del 26/08 sono CHIUSE il 17/09 (giro 371), e tutte e tre erano stantie** — che è
esattamente la ragione per cui la regola dice di ri-misurare prima di eseguire. Cronaca in
`DIARIO.md`, giro 371; qui gli esiti:

| voce del 26/08 | che cosa dice la misura del 17/09 |
|---|---|
| «i **33 testi del cartiglio** con un colore fuori dai ruoli (#999999, #666666, #3366CC…)» | sbagliata nel **luogo** e nei valori: i letterali TEXT su Foundations sono **48**, di cui **47 su Motion** e uno su Accessibility già dichiarato nel nome. Non sono testi di cartiglio e non stanno su un badge di banda (quelli sono legati dal giro 362): sono i testi della **UI simulata** dentro le card di Motion, cioè la popolazione che l'altro punto dello stesso §9 dichiarava già. I colori sono quelli del **kit** (#333333, #1C1C1C, #5E5E5E, #404040, bianco su fondi scuri), non della palette di documentazione |
| «le due primitive `effect/drop-shadow/offset-y/2` e **`blur/2`** senza consumatore» | falsa in **entrambe** le metà: `blur/2` **non esiste** (la scala è 0 · 5 · 8 · 9 · 10 · 15 · 24), e `offset-y/2` ha un alias entrante — `elevation/raised/drop-shadow/offset-y`. Censite tutte e 17 le primitive d'ombra: **16 hanno un alias entrante**, e la diciassettesima (`blur/24`) è già marcata `⛔ DEPRECATA`. Le ha chiuse il giro 365 costruendo i sei livelli, senza che nessuno se ne accorgesse |
| «il cartiglio porta **tre scuri vicini**, probabilmente uno è di troppo» | la decisione **è già stata presa e dichiarata**: i tre (`text/default`, `text/heading`, `text/strong`) aliasano tutti `ink/strong` = #1A1C1E, e le descrizioni portano già il «ERA #000000 / #333333 / #1f1f1f». A distinguerli è il ruolo, con **225 · 121 · 327** consumatori distribuiti per sezione, e non si fondono: il giorno in cui le intestazioni prendono un altro scuro cambia un token invece di 121 nodi |

L'unico difetto vero uscito dalla ri-misura era **dentro le tre descrizioni**: dichiaravano
`53 · 109 · 154` nodi contro i `225 · 121 · 327` misurati — un numero in una descrizione è una
cache, §91-c. Riscritte col **censimento che lo ricalcola** invece del numero, più la ragione per
cui tre token che valgono lo stesso restano tre.

**Resta aperta la verifica contro il DOM del kit, e adesso ha uno stato per sezione** (giro 372):

| sezione | verificata contro il DOM? |
|---|---|
| `Stroke` | ✅ 26/08, `tools/gate/sonda_stroke.mjs` (50 pagine × 4, e ha cambiato la scala) |
| `Elevation` | ✅ 17/09 (giro 365), `tools/gate/sonda_ombre.mjs`: quattro valori d'ombra su tutto il kit |
| `Radius` | ✅ 17/09 (giro 372), `tools/gate/sonda_radius.mjs`: 51 pagine × 4, zero saltate. La scala regge gradino per gradino; il difetto stava nelle righe di commento (v. §100) |
| `Spacing` | ✅ 17/09 (giro 373), `tools/gate/sonda_spacing.mjs`: 51 pagine × 4, zero saltate, 133 881 lati. Non un inventario ma un **join**, e il lato sinistro era incompleto due volte (v. §101) |
| `Typography` | ✅ 17/09 (giro 374), `tools/gate/sonda_typo.mjs`: 51 pagine × 4, zero saltate. 65 firme visibili, **50 con uno stile dichiarato (l'88% degli elementi)**; quattro difetti veri in §102, e il join va fatto **per banda** perché dieci stili sono responsive |
| `Color` | ✅ 17/09 (giro 375), `tools/gate/sonda_colore.mjs`: 51 pagine × 4, zero saltate, 82 firme e **57 938 occorrenze**. Fuori palette **227, lo 0,39%**, e si classificano tutte; il difetto vero è uno (§103) |

**§91-d è CHIUSA**: tutte e sei le sezioni di misura sono state verificate contro il DOM. Quello
che resta sta in §100 (raggi), §101 (spaziature), §102 (tipografia) e §103 (colori) — e sono voci
con la misura, non verifiche da fare.
| `Breakpoint, Grid & Layout` | 🟡 verificata contro l'aritmetica `tech` (che viene da `bootstrap.css`), non contro il DOM renderizzato |

⚠ Il perimetro delle tre che restano è molto più largo: gli spessori erano **sei valori**, i raggi
**sedici firme**, mentre i margini e i corpi tipografici sono migliaia di occorrenze — quindi la
domanda non è «quali valori esistono» ma «quali valori la tavola DICHIARA, e il kit li rende?»,
che è un join e non un inventario.

## ~~§100~~ — CHIUSA il 18/09 (giro 390): due erano esatti, due sono rifiuti, e ora sono DICHIARATI in tavola

Le quattro righe, tutte risolte — e **la terza era una mia misura sbagliata**.

| valore | esito |
|---|---|
| **6,4px** | risolto dal giro 382: su `.form-range-track` è la categoria **pillola**, su `.dragging-upload-bordered` un raggio vero che il file porta già come letterale |
| **20%** | ⚠ **il file lo rende ESATTO**, e il «4,8 su 24» di questa voce era mio |
| **3px** (skip-link) | rifiuto dichiarato: romperebbe la scala moltiplicativa su 8, e il carrier nasce col componente, che non c'è |
| **6 · 7 · 20** (SPID) | rifiuto dichiarato per categoria: marchio di terzi disegnato in CSS |

### ⚠ Il 20% non chiedeva un carrier: chiedeva la scatola giusta

Il kit dà `.icon.icon-small-square { width: 2rem; height: 2rem; border-radius: 20%; }`
(`core.css:7898-7905`), cioè **32×32 e raggio 6,4**. In Figma le quattro varianti di
`.box-message-default-small-icon` sono **32×32 con `cornerRadius` 6,400000095367432** su tutte e
quattro: il 20% esatto, già lì.

> ⚠ **Questa voce diceva «approssimare col px alla misura nota (4,8 su 24)», e 24 non è il
> quadrato: è l'ICONA dentro.** Avevo preso la misura del figlio per quella del nodo che porta il
> raggio — la stessa famiglia del «predicato che manca più spesso: questo nodo DIPINGE?», vista sulla
> scatola invece che sull'inchiostro. *Una percentuale non si può valutare senza dire di che cosa è
> percentuale, e il denominatore va letto sul nodo che ha la regola.*

E il `6,4` che esce da qui è **lo stesso numero** della riga sopra, arrivato da un'altra regola:
`0.4rem` dichiarato là, `20%` di 32 qui. Due strade, un pixel.

### I due rifiuti ora stanno dove il prossimo censimento guarda

Aggiunta alla sezione `Radius` di Foundations una coda **«Che cosa il kit rende e la scala non
porta»** — un `Divider` più un blocco `Note`, clonati dalle forme esistenti della tavola così
portano i legami dei colori e gli stili di testo — con i tre casi e la ragione di ciascuno. Sezione
rifilata a mano da **1410 a 1869** (una SECTION non hugga), e la prosa verificata **col raster**:
a vedere un `perché` scritto con l'accento grave non è l'API.

> **Un rifiuto dichiarato solo in `RESIDUI.md` è un rifiuto che la tavola non conosce.** La regola
> §7 dice che il deliberato va scritto dove guarda chi censisce: per una tavola, quel posto è la
> tavola.

Testo originale della voce:

### §100 — Quattro raggi che il kit rende e la tavola non porta (17/09)

Dal censimento del giro 372 (`tools/gate/sonda_radius.mjs`, 51 pagine × 4 larghezze, dati in
`scratchpad/radius/censimento-kit.json`). Nessuno di questi è stato colmato: tre chiedono un
carrier che non esiste e uno si rifiuta per categoria.

| valore | popolazione | ancora | che cosa manca |
|---|---:|---|---|
| **3px** | **2 464 nodi su 51 pagine su 51** | `a.skip-link.sr-only-focusable-abs`, `button#skipBtnHelp` | il file non ha un 3 nella scala dei raggi, e non deve averlo: la scala è **moltiplicativa su 8** (0 · 4 · 8 · 16 · 24 · 32) e un 3 la romperebbe. Il carrier giusto è un token di componente — `component/skip-link/radius` — ma **il componente non c'è**, e il 28/08 ha insegnato che un fatto vero del kit non basta a salvare un token: serve una proprietà Figma che SIA quella quantità. ⚠ E si vede **solo da focus**, come il ring |
| **6,4px** (0,4rem) | 96 + 48 | `div.dragging-upload-bordered`, `div.form-range-track` | due ruoli su due pagine, nessuno dei due modellato in Figma. Stessa ragione di sopra |
| **20%** | 176 su 3 pagine | `span.icon.icon-small-square.icon-square-{info,success,…}` | è una **categoria che il file non ha**: proporzionale ma non un cerchio. `radius/full` dice «stadio o cerchio», `radius/N` dice un numero di px; «il 20% del lato» non ha carrier, e in Figma si può solo approssimare col px alla misura nota (4,8 su 24) |
| **6 · 7 · 20** | 8 nodi, 1 pagina | `div.spid-logo` | **rifiutato per categoria**, come i bordi da 50 e 100 del censimento degli spessori: è un marchio di terzi disegnato in CSS, non una scelta del sistema |

**Ri-misurata il 18/09 (giro 382), e tre righe su quattro cambiano.**

- **6,4px: non è un gradino mancante, sono DUE cose diverse.** Su `.form-range-track` il kit dichiara `height: 0.4rem` **e** `border-radius: 0.4rem` (`core.css:6483-6489`): raggio pari all'altezza, cioè la categoria **pillola** che questo file già ha — la stessa aritmetica dei bottoni, che dichiarano 30 e rendono 18. Su `.dragging-upload-bordered` (`core.css:6663-6666`) è invece un raggio vero su una scatola grande, e **il file lo porta già**: le tre varianti di `file-upload` hanno `6.400000095367432` letterale sul nodo, che per §2 è la forma giusta — un consumatore, costante, non un gradino di scala.
- ⚠ **E da qui è uscito un difetto di resa vero, corretto**: la traccia piena dello slider in Figma era un VECTOR a **spigolo vivo** (4 vertici, 4 segmenti dritti, `cornerRadius 0`) dove il kit rende una pillola. Arrotondata a metà altezza (3 su 6) sulle due varianti `active=true`; la traccia **vuota** resta a spigolo, ed è giusto — `::-webkit-slider-runnable-track` non ha `border-radius` (`core.css:6406-6412`). Verificato col raster.
- ⚠ **`cornerRadius` su un VECTOR è un NO-OP silenzioso**: scritto 999, rilegge **0**, e il legame a `radius/full` si posa lo stesso nei `boundVariables` — cioè il modello dichiarava un raggio che non dipingeva. Il raggio di un vettore sta **per vertice** (`vectorNetwork.vertices[i].cornerRadius`, via `setVectorNetworkAsync`); i quattro legami inerti sono stati tolti.
- **3px e 20%**: invariati. Lo `skip-link` non ha un componente (verificato sui nomi e sulle descrizioni di tutti i set), quindi il token nasce con lui; il 20% resta la categoria che il file non sa esprimere, dichiarata qui. Per lo SPID, niente: la voce esiste perché un censimento futuro lo ritroverà e deve trovare anche il rifiuto.

> **Un «valore fuori scala» può essere tre cose, e solo una chiede un token.** Qui lo stesso 6,4 era una **pillola** su un nodo, un **raggio vero** su un altro e un **difetto** su un terzo: separarli non ha richiesto una misura nuova, ha richiesto di guardare **l'altezza della scatola accanto al raggio**.


### ~~§91-e~~ — CHIUSA il 17/09 (giro 368): erano i campioni da 2px, e i dodici fratelli si chiamano `Spacer`

Misurato con lo screenshot del blocco, come la voce stessa chiedeva: i due 2×2 stanno nella colonna
dei campioni delle scale `PADDING · spazio interno` e `GAP · distanza in fila`, in fila coi quadrati
4 · 8 · 16 · 24 · 32 — e **quei dodici si chiamano tutti `Spacer`**. Non era un ruolo da accertare,
era una minoranza di due. Rinominati; zero pixel. Testo originale della voce:

In `Spacing`, dentro `Token Semantici > Contenuto > Row > Row`, due FRAME di **2×2** al 70% di
opacità (`#3873d9` e `#bf268c`) portano il nome `Divider` e sono l'unico figlio del proprio
`Row`. Sono i soli 2 dei 145 `Divider` della page a non essere legati, e sono esclusi di
proposito: un filetto è largo 1112 e alto 1, questi sono punti. I due colori stanno nel
registro blu/rosa che la sezione usa per **margin** e **padding**, quindi sono probabilmente i
marcatori di una misura — ma il ruolo non è stato accertato, e rinominarli su un'ipotesi
sarebbe scrivere nel nome una cosa che non ho misurato (direttiva del 04/09: il nome è il nome
dell'elemento). Da guardare con lo screenshot del blocco, non con l'API.

## §92 — CHIUSA il 17/09: i livelli sono sei, e il DOM ha deciso anche il carrier

Le tre domande che la voce lasciava aperte hanno tutte una risposta misurata (giro 365), e la
voce si chiude. Quello che resta aperto sta qui sotto, in §93.

1. **quali ombre il kit rende davvero**: misurate con `tools/gate/sonda_ombre.mjs` su 51 pagine
   × 2 bande, in quattro passaggi (riposo, scroll, overlay aperti, le due pillole tagliate
   reinserite). Cinque valori, e due fatti che il CSS non poteva dare: l'elevazione dei pannelli
   è **davvero spenta a xs** (zero a 414, 149 elementi a 1334) e l'ombra del dialogo è
   **responsive**, con la soglia fra 767 e 768;
2. **se `.back-to-top` è un livello o un token di componente**: è un livello, perché il kit
   rende la stessa ombra anche su `.floating-tgposte` — due consumatori che devono restare
   d'accordo, criterio §1.2;
3. **con quale convenzione**: primitive per **valore** (scelta dell'utente), quattro livelli
   semantici, quattro stili d'effetto. Costruito: 8 rinomine, 12 primitive nuove, 20 variabili
   semantiche, 4 stili, 17 nodi legati.

⚠ **E il carrier non è quello che il kit suggerisce.** Il dialogo cambia con una media query,
quindi il carrier fedele sarebbe una variabile per modo — che ho costruito e poi disfatto nello
stesso giro: il set `modal` ha già un asse `breakpoint` e le due ombre sono distribuite
correttamente su quello. *La domanda non è quale meccanismo abbia il kit, è chi porta già quella
distinzione in Figma.*

## §93 — CHIUSA il 17/09: tre voci su quattro erano perimetro, non lavoro

| voce | esito |
|---|---|
| `0 6 12 @17,5%` (`.dropdown-menu`) | la classe ha **zero occorrenze nel markup**, e lo sweep completo (51 pagine su 51) zero sul DOM: selettore senza bersaglio, come `segments-*`. Il silenzio della sonda era **corretto** |
| `0 1 2 @7,5%` (`.thumbnail`, `.list-group`) | sta **solo** in `bootstrap-theme.css`, che **nessuna pagina include**; e le tre classi hanno zero markup. Fuori perimetro da due direzioni |
| `0 1 1 @5%` (`.panel`, `.well`) | `.well` zero markup; `.panel` esiste ma rende **zero volte**: ogni `.panel` del kit porta un modificatore che la sovrascrive. Misurato, non dedotto |
| le `inset` | **altra famiglia**: sono incassi di campi e bottoni, non elevazione. Etichettate dalla sonda e tenute fuori dall'inventario per **categoria**, come i due `box-shadow` usati per disegnare una forma |
| `Accordion page` `0 2 12 s2 @6%` | **rimossa**: 13 viewport/stage fratelli su 13 non hanno ombra, e quel frame simula una PAGINA |
| le due `Swatch` `@0%` / `@5%` | ⚠ **la voce era sbagliata**: non sono un'ombra invisibile da togliere, sono i **campioni** dei token del colore d'ombra, e l'alfa zero è il contenuto (dimostra che `flat` non ha ombra). Il difetto vero era che il colore era **letterale**: legati, 4 su 4 |

**Copertura**: lo sweep completo dà **quattro** valori d'ombra esterna su tutto il kit, e sono
esattamente i quattro che il giro 365 ha tokenizzato.

## §94 — CHIUSA il 17/09 (giro 367): 341 accusati, 13 veri

Trovato chiudendo §93, e chiuso nello stesso giro: aggiungendo quattro righe alla `Token List`
dell'elevazione il blocco non è cresciuto — era `FIXED` **al numero esatto** del contenuto
precedente. Il censimento del sizing ha poi trovato la classe intera sulla sezione: **18 blocchi
FIXED e ritaglianti**, di cui **cinque congelati al valore esatto** del proprio contenuto
(`Testo`, `Display`, `Interazione`, `Feedback`, `Info`) — cinque trappole latenti.

Convertiti a `HUG`, e dove il frame era più alto del contenuto il numero non era una misura ma un
**pavimento**, quindi è passato a `minHeight` (le 11 rampe a 200 contro 148 di contenuto,
`Accessibilità` 200/126, `Effetti` 200/164). ⚠ Tre nodi erano stati presi di troppo: i `Divider`
da 1px, che dipingono col proprio fill e non hanno figli — là `FIXED` è il carrier giusto.

### Il seguito sulle altre page, eseguito il 17/09 (giro 367)

Perimetro: **undici page**; fuori `Pages`, `Cover`, `.backup` e **l'interno dei componenti** (la
camminata si ferma su `COMPONENT`, `COMPONENT_SET`, `INSTANCE`). Misure in
[`scratchpad/sizing-94-altre-page.md`](scratchpad/sizing-94-altre-page.md).

⚠ **Il predicato scritto qui sopra — «`FIXED` e `clipsContent` con altezza pari al contenuto più
il padding» — accusava 341 nodi sulla sola Foundations**, cioè descriveva sé stesso. Due difetti,
entrambi nella stima dell'hug e non nella soglia: la formula **dipende dall'asse** (sul counter
axis è `pt + max(figlio.h) + pb`; `max(figlio.y + figlio.h)` sovrastima coi figli centrati) e un
`layoutMode: 'NONE'` **legge `FIXED` sempre** senza poter huggare — 126 stage su Foundations.

A trovare i tredici veri è stata l'**incoerenza fra fratelli**, non la soglia:

| ruolo | popolazione | fuori riga | esito |
|---|---:|---:|---|
| wrapper di sezione | 60 | **1** (`Boxes`, Display, 5396 su 5391,52) | → `HUG` |
| timbro `_Status` | 76 | **12** (tutti Display, `h 58` esatto col ritaglio) | → `HUG`, 58 = 58 |

E censendo i timbri per **stile** invece che per altezza è uscito un difetto di un'altra classe:
**sei senza stile di testo** (11px letterali, colore letterale `rgb(0, 0.28, 0.73)` dove gli
altri 70 legano `text/page-status` → `#0047BB`) e **uno col padding fuori scala** (Motion,
20/36). Allineati; Motion cala di 16 e la sezione è stata rifilata, 9759 → 9743.

**Non toccati, con il numero scritto**: i **204 pavimenti** (righe della `Token List` a 48 su 28,
celle di Breakpoint a 80 su 72, campioni di Accessibility a 34 su 22) sono il **ritmo dichiarato
dalle tavole**, e un pavimento con aria sopra non è una trappola — la trappola è `h == hug` col
ritaglio. ⚠ E su quattro `Tabella` di Breakpoint la formula **non decide**: hanno tutti i figli
invisibili, quindi danno `hug = 0`, e in quello stato un frame `HUG` non collassa.

**Non difetti, ognuno per una ragione sua**: la freccia del `Popover` di Motion (19px fuori dalla
scatola per costruzione), i viewport con dentro una pagina più alta, il ripple più grande del
bottone, i due `animation-0N-objgroup`, e la cattura DEM su Extra (§95).

## ~~§95~~ — La cattura DEM su `Extra`: ✅ chiusa il 24/09 — **cattura dichiarata, ripulita** (decisione dell'utente)

✅ I quattro `Group` duplicati, tutti sotto il bordo del proprio frame e quindi interamente ritagliati, sono tolti (zero
pixel mossi). ⚠ Il blocco non contiene quattro catture ma **otto**: le quattro `DEM … · cattura N` a tabelle e le
quattro ex «Page N», che sono catture **piatte** delle stesse email (vettori e rettangoli): rinominate
`DEM <w>w · cattura piatta N`, e i loro `Frame` → `email`. Il cartiglio dichiara ora che sono catture di riferimento
e non componenti (e «la larghezza e fissa» è diventato «è fissa»). I nomi dei livelli interni restano quelli della
cattura: rinominarli vorrebbe dire inventarne il ruolo. ⚠ La page `Extra` tiene i blocchi sciolti, fuori da una
SECTION: condizione preesistente, non toccata.


Trovata dal censimento §94, e non è un difetto di resa: il blocco `DEM` (18474:115528) tiene
quattro catture di una email modellate come **tabelle annidate** (`Table › Body › Row › Data`),
prese com'erano. Le due che sbordano sono state fotografate: il testo non è né tagliato né
sovrapposto. Che cosa resta, misurato:

1. **97 celle `FIXED` al valore esatto del proprio contenuto** e 3 che sbordano di 26px: è la
   firma di una cattura, non di un modello. Nessuna cresce se il testo cambia;
2. **i nomi sono quelli del costruttore** — `Frame`, `Group`, `Rectangle`, `Vector` — contro la
   direttiva del 04/09 («il nome del layer è il nome dell'elemento»);
3. **dentro ognuna delle quattro `Page N` c'è un DUPLICATO nascosto dal ritaglio**: il `Frame`
   figlio è **alto il doppio** (1176 contro 2353, 926 contro 1854, 1287 contro 2575, 1175 contro
   2352) e porta un `Group` a `y = 1177` alto quanto il primo. Il ritaglio lo nasconde, quindi
   non si vede e non pesa sulla resa — pesa sul file.

**Per chiuderla serve una decisione, non una misura**: se la DEM va documentata come le altre
famiglie (allora si ricostruisce col vocabolario del kit) o se resta una cattura dichiarata
(allora si nominano i nodi e si toglie il duplicato). Nessun pixel in gioco in entrambi i casi.

## ~~§96~~ — CHIUSA a metà il 18/09 (giro 385): 23 cancellati via REST, 22 **Figma non me li lascia toccare**

> ✅ **25/09: chiusa del tutto.** L'utente ha spuntato dall'interfaccia i 23 thread marcati `CHIUDI2409`.

> **24/09 (giro 420)**: i **23** thread aperti rimasti sono tutti di un'altra autrice, quindi la REST non li può né spuntare né cancellare. Su ognuno c'è ora una risposta che contiene **`CHIUDI2409`**: basta cercare quella parola nel pannello commenti di Figma per trovarli tutti e spuntarli a mano. Verificato con una rilettura: 23 su 23 marcati.

**La REST non sa risolvere, ma sa cancellare** — e la voce diceva solo la prima metà. `POST /comments/:id/resolve` risponde **404** (nessun endpoint), ma `DELETE /v1/files/:key/comments/:id` **c'è**: la sonda non distruttiva su un id finto risponde **400** (*«comment_id must be a valid number»*), cioè l'endpoint esiste e il token ci arriva — un 403 avrebbe detto scope mancante, un 405 endpoint assente.

Ri-censiti prima di eseguire: **50** thread aperti (non 51), **45 senza bersaglio** — 42 su id irrisolvibili, 3 su un ghost — e **5 vivi**, tutti del 17-18/09, cioè il lavoro corrente. Decisione dell'utente: cancellarli tutti e 45.

| esito | n | |
|---|---:|---|
| **200** | **23** | i thread di cui l'utente è autore |
| **403** | **22** | quelli di un'altra persona |

> ⚠⚠ **Figma non lascia cancellare i commenti di qualcun altro, e non lo dice da nessuna parte finché non provi.** Il 403 è arrivato su **22 su 22** dei thread di `marina ulrika villani` e su **zero** dei 23 propri: non è una quota né un limite di traffico, è una regola sull'**autore**. *Una decisione che sembrava dell'utente — «cancello anche quelli degli altri?» — era già stata presa dall'API, e chiederla prima di provare è servito comunque: ha prodotto il backup.*

Stato dopo: **aperti 27** (5 vivi + 22 di terzi). I 22 restano, e per loro vale la voce originale: la spunta la mette una persona dall'interfaccia. Il testo integrale dei 45 è stato consegnato all'utente come file **prima** della cancellazione, e non entra nel repo — sono commenti di terzi (la stessa regola del `.gitignore` sui dump).

### Ri-censita e ri-provata il 18/09 (giro 386), su richiesta dell'utente — il 403 non era transitorio

Dump nuovo, **1086** commenti e **602** radici (25 e 23 in meno: sono i 23 cancellati con le loro risposte), **27 aperte**. Rapporto in [`scratchpad/commenti-aperti-18-09b.md`](scratchpad/commenti-aperti-18-09b.md), senza nessun testo di messaggio.

**La partizione coincide con l'autore, esattamente**: i **9** node id distinti sono 4 di Marina — `2882:34954` (10 thread), `3447:60586` (10), `4049:127742`, `3056:34972` — e sono **IRRISOLVIBILI tutti e quattro**; i 5 di Matteo sono **VIVI tutti e cinque** (`Scrim` su Overlay, `Tables & figures` su Display, `Tag` e `Messages` su Feedback, `pagine — Homepage` su Pages). *Non resta nessun orfano che io possa toccare, e nessun vivo da spuntare.*

Secondo tentativo sui 22: **22 × 403**, corpo identico e in chiaro — `{"message":"You are not allowed to delete that comment."}`. Con tre controlli per escludere le altre spiegazioni: `GET /v1/me` risponde `Matteo Sgambato` (token giusto, persona che possiede il file), `POST /comments/:id/resolve` risponde ancora **404**, e lo stesso token aveva dato **200 su 23** un'ora prima.

> ⚠ **Ri-provare a un giorno di distanza era il solo controllo che mancava, e ha confermato la regola invece di smentirla.** *Possedere il file dà il diritto di SPUNTARE un commento altrui, non di cancellarlo — e la spunta è esattamente ciò che la REST non sa fare.* I 22 si chiudono solo dall'interfaccia: una riga della lista dell'utente, e da qui nessuna leva.

Testo originale della voce:

### §96 — I 45 thread aperti senza bersaglio, da spuntare dall'interfaccia (17/09) — ✅ chiusa (28/09: zero thread di terzi aperti)

Censimento del giro 368, dati in
[`scratchpad/commenti-aperti-17-09.md`](scratchpad/commenti-aperti-17-09.md): risolvendo dentro
Figma il `client_meta.node_id` dei **51 thread aperti**, su 25 nodi **5 sono vivi**, 2 sono
**ghost** (`parent: null`: `input-field/special`, `single-button/on-light`) e **18 non esistono
affatto**. In thread: **6 vivi** (tutti del 16-17/09, lavorati nel giro 368), **3 su ghost**,
**42 su nodi inesistenti** — i più vecchi di dicembre 2024, su due nodi che tenevano dieci thread
ciascuno.

**Per chiuderla serve una mano sull'interfaccia, non una misura**: la REST sa rispondere e non sa
risolvere (`POST /comments/:id/resolve` → 404), quindi la spunta la mette una persona. La lista è
per nodo, con id e data, nel file citato.

> «Aperto» non vuol dire «azionabile» — lo dichiarava già `tools/gate/commenti.py`. Quello che
> mancava era il numero: **l'88% dei thread aperti punta a materiale cancellato**. *Un thread è
> una nota attaccata a un nodo: quando il nodo muore la nota resta, e nessun conteggio di
> «commenti aperti» dice che è vuota.*

**Aggiornamento del 24/09 (giro 417)**: rifatto il triage via REST col token dell'utente. **34** thread aperti:
**11 dell'utente**, tutti su nodi vivi e tutti lavorati nel giro (poi **cancellati**, l'unico modo di chiuderli via REST,
con backup del testo fuori dal repo); **23 di un'altra persona**, di cui **22 su 4 nodi irrisolvibili** (dicembre 2024 –
maggio 2025) e **1 recente** («allineament» su `assistenza-home`, corretto nel giro e con la risposta sul thread).
⚠ Restano quei **23**: la cancellazione di un commento altrui risponde 403, quindi **la spunta la mette l'utente
dall'interfaccia**.

## ~~§97~~ — CHIUSA il 18/09 (giro 391): il carrier fedele è un PAVIMENTO, non un morsetto

**Decisione dell'utente: la forma fedele.** Ma la misura del kit ha cambiato che cosa vuol dire — e il
risultato è molto più piccolo di quello che avevo proposto.

### Il kit non equalizza le card: equalizza il `panel-wrap`, e lo fa con `min-height`

Misurato sul DOM (`tools/gate/sonda_dom.mjs`, `home`, quattro larghezze):

| banda | scope del kit | bersaglio | valore |
|---|---|---|---:|
| xs | `equalize-group-4` (`equalize-forced`) | **la CARD** (`.panel-cards`) | `min-height: 389` |
| sm | idem | **la CARD** | `min-height: 397` |
| md | `equalize-mosaic-wrap-1` | **il `panel-wrap`** | `min-height: 210` |
| lg | idem | **il `panel-wrap`** | `min-height: 190` |

Due scope diversi, due bersagli diversi — perché a xs/sm le tre card sono affiancate e uguali, a md/lg
il mosaico è 1 grande + 2 piccole e a doversi allineare sono solo i pannelli di testo. E in tutti e
quattro i casi il carrier è **`min-height`**, cioè un **pavimento**: il contenuto che lo supera
**cresce**.

> ⚠⚠ **Il `FILL` di Figma e il `min-height` del kit non sono lo stesso meccanismo: uno è un morsetto,
> l'altro un pavimento.** È tutta qui la differenza che il commento aveva visto. *Il carrier fedele
> dell'equalizzazione non è `FILL`: è `HUG` più `minHeight`* — e quando l'ho capito la correzione è
> passata da «cambiare famiglia di card» a cinque proprietà.

### Che cosa è stato scritto

Le due famiglie del mosaico hanno **già** l'asse `breakpoint`, quindi non è servita nessuna variabile
per modo: il numero sta sulla variante. E le due famiglie vivono **solo su `home`** — 12 istanze, 3
per banda — quindi il raggio d'azione è chiuso.

| dove | prima | dopo |
|---|---|---|
| `card-picture_mosaic_stretch`, varianti **md** e **lg** | `panel-wrap` **FILL** | **HUG** + `minHeight` **208** (md) e **190** (lg) |
| istanze **md** (2) | card `FILL` | **HUG** |
| istanze **lg** (2) | card `FILL` | **HUG** |
| istanze **sm** (2) | card `FILL` | **HUG** + `minHeight` **397** |
| istanze **xs** (3) | già `HUG` | invariate |

⚠ **Il pavimento di `lg` era sbagliato al primo colpo, e il numero giusto non stava nella main.**
Avevo messo 208 — l'altezza naturale della variante, larga 690 — dove il kit dà **190**, perché
l'istanza in pagina è larga 558 e il testo va a capo diversamente. *Un `minHeight` su una main è una
costante, mentre il pavimento del kit è calcolato nel contesto: il numero si legge sull'ISTANZA, non
sulla variante.*

### La prova, che è quella che il commento chiedeva

Allungato il titolo della card nella **colonna destra** a md, da 30 a 60 px di altezza, e riletto in
chiamata pulita:

| | prima | dopo |
|---|---:|---:|
| `panel-wrap` | 208 | **216** |
| card | 212 | **220** |
| colonna destra | 472 | **480** |
| **riga** | 504 | **512** |
| banda md | 5569,69 | **5577,69** |

E a riposo, ripristinato il titolo: **delta 0 su tutte e quattro le bande** (6702,8408 · 5236,5386 ·
5569,6924 · 5138, identiche alla base in repo) e **quattro impronte identiche**. *Il modello è
cambiato, la geometria no* — che è la firma di una correzione di modello fatta bene.

### §97-bis — i due pixel «schiacciati» erano un BORDO CONTATO DUE VOLTE, e il pavimento li ha scoperti — chiusa il 18/09

La stesura del giro 391 lasciava nominato questo: *«a lg il `panel-wrap` rende 188 con un contenuto
di 190: due pixel schiacciati, pre-esistenti»*. Erano la metà visibile di una **coppia di errori che
si annullano**, e il pavimento — che è la correzione giusta — ne ha tolto uno solo, scoprendo
l'altro: `home` a **lg** è passata da **5138** (il valore del kit, esatto) a **5142**.

> ⚠⚠ **E il cancello del giro 391 era VERDE, due corse di fila, alla fine del giro e all'inizio di
> questo.** Il +4 è comparso solo quando una scrittura **estranea** — l'istanza dell'icona dentro
> `box-message-default-small`, §111 — ha forzato il relayout del file. Questo file dichiara già che
> «un cancello che assolve subito dopo una scrittura strutturale non è una prova»; qui la prova è
> arrivata **un giro dopo**, e il difetto si presentava come colpa dell'ultima scrittura fatta.
> *Un verde di fine giro su una scrittura strutturale non chiude niente: la prova è il primo
> relayout, e se non lo provochi tu lo provocherà il giro dopo, addosso a un altro sospettato.*

**Il conto dei due lati.** Il kit: `min-height` del gruppo **210** a md e **190** a lg
(`doEqualize`), card `.panel-cards-picture` **212** e **192** — cioè *pavimento + 2*, i due pixel
del bordo `border-box` del pannello, che non ha nessun wrapper intermedio bordato. Figma:
`card-picture_mosaic_stretch` portava **due** stroke da 1px `INSIDE` con
`strokesIncludedInLayout: true` — uno sulla radice e uno sul `wrap` — cioè **+4**, e il pavimento
di md era **208** invece di 210. Con 208+4 = 212 il totale di md tornava; con 190+4 = 194 quello di
lg no.

**Il rilevatore è stato l'incoerenza fra FRATELLI, e non ha avuto bisogno del kit per aprire il
caso**: su **18 varianti** della famiglia `card-picture*`, **16** portano lo stroke sul `wrap` e la
radice nuda; le due che lo portano su tutti e due sono `card-picture_mosaic_stretch` md e lg. Tolto
lo stroke di radice su quelle due e portato il pavimento di md a **210**: cancello a impronte
identiche 4/4 (1451243761 · 3716707128 · 1553767267 · 3976820568), `home` lg di nuovo a **5138** e
md fermo a 5569,6924.

Testo delle due stesure precedenti:

### ~~§97 — RIAPERTA il 18/09 (giro 387): la chiusura misurava lo sbordo A RIPOSO, e il difetto è LATENTE~~ — ✅ chiusa il 28/09

> ✅ **Ri-misurata il 28/09 muovendo il contenuto** (titolo della card destra del mosaico di `home` md allungato in una
> chiamata che solleva alla fine, quindi annullata): il titolo passa da 30 a 60, la card da **212 a 218**, la colonna
> da 472 a 478, la riga da 504 a 510, la banda da 5570 a 5576. La card è ora `HUG` con il **pavimento**
> dell'equalizzazione: cresce appena il contenuto supera il pavimento, e i 24 px assorbiti sono il pavimento stesso,
> cioè il `min-height` del kit. È la scelta (a) di questa voce, eseguita da un giro successivo. Resta il limite già
> dichiarato: il pavimento è un numero per istanza, non «il massimo dei fratelli».

Riaperta dall'utente su commento Figma (`1930716084`), con tre parole: *«no, quando il TITOLO si
allunga in questo caso la card non si alza!!»*. Il pin cade su `12602:23425` a `(2350, 1376)`, e
risolvendolo si arriva **esattamente** al `Heading 3` della prima card nella **colonna destra** del
mosaico di `home` a **md** — cioè la colonna `FILL`. Ha ragione lui, e la voce era stata chiusa su un
predicato che non poteva vedere questo caso.

### Perché la chiusura non teneva

Il censimento del giro 381 contava *«contenuto che eccede la scatola del figlio `FILL`»* — cioè lo
**sbordo di oggi**. Qui non sborda niente a riposo: i titoli sono corti e tutto ci sta. Il difetto è
l'**incapacità strutturale di crescere**, che si manifesta solo quando il contenuto cambia.

> ⚠⚠ **Un predicato che misura il sintomo a riposo non trova un difetto latente, e lo assolve con un
> numero.** È la classe «un clamp che assorbe» vista dall'altro lato: là il difetto c'è sempre e si
> vede solo dove il clamp non morde; qui il difetto è sempre, e non si vede **mai** finché il
> contenuto non si muove. *Il predicato che regge non guarda la scatola: guarda se esiste, nella
> catena, un nodo che HUGGA.*

### La misura, fatta muovendo davvero il contenuto

Allungato il titolo della card di destra da 30 a 60 px di altezza, in chiamata transazionale, e
riletto in chiamata pulita:

| | prima | dopo |
|---|---:|---:|
| titolo | 30 | **60** |
| card | 212 | **212** |
| colonna destra | 472 | **472** |
| riga | 504 | **504** |
| banda md | 5570 | **5570** |

**La catena, e dove si spezza.** Dalla riga in giù, il sizing verticale è:

```
row-cards   HUG        ← l'altezza la detta il figlio che hugga
├─ col sx   HUG  472   ← è LUI a dettare: unico nodo che hugga
└─ col dx   FILL 472
   └─ card-picture_mosaic_stretch  FILL 212   (HORIZONTAL)
      └─ wrap                      FILL 210   (HORIZONTAL, clipsContent)
         ├─ .media-picture-image   FILL 208
         └─ panel-wrap             FILL 208   ← contenuto 216: 8 px mangiati
            └─ Heading 3           HUG   60
```

Nella colonna destra **nessun nodo hugga**: è `FILL` a ogni livello fino alla foglia. Un genitore
`HUG` somma i contributi dei figli, e il contributo di un figlio `FILL` è il proprio **contenuto** —
ma se anche quel contenuto è `FILL`, non c'è nessun contributo da sommare. Quindi la colonna destra
vale **zero** nel calcolo della riga, e la riga segue solo la sinistra.

**Due cose provate e scartate come causa:**

1. *«manca il `FILL` sulla colonna sinistra»* — portata a `FILL` anche quella: **zero pixel mossi**
   (riga 504, entrambe 472), e il titolo lungo continua a non alzare niente. Ripristinata, perché
   con entrambe `FILL` si toglie l'unico nodo che definisce l'altezza;
2. *«è il ritaglio del `wrap`»* — spento `clipsContent`: la riga resta **504**. Il ritaglio decide se
   il di più si **vede**, non se il genitore **cresce**.

### E il limite che questo file dichiarava è FALSO

`CLAUDE.md` diceva che una riga con **tutti** i figli `FILL` sul counter axis collassa, perché niente
definisce l'altezza. Misurato in sandbox su tre righe gemelle (una per modo), lette in chiamata
pulita, poi allungando il contenuto del figlio **corto**:

| modo | riga | corto | alto | dopo aver allungato il CORTO |
|---|---:|---:|---:|---|
| tutti `HUG` | 60 | 15 | 60 | riga **120**, alto resta **60** → non equalizzato |
| uno `FILL` uno `HUG` | 60 | 60 | 60 | riga **120**, alto resta **60** → non equalizzato |
| **tutti `FILL`** | 60 | 60 | 60 | riga **120**, **tutti e due 120** → equalizzato nei due versi |

Non collassa: hugga al massimo del contenuto e stira tutti. **E nemmeno con `WRAP` acceso** — su una
linea dà `120/120/120`, su due linee ogni linea prende il proprio massimo (`120` e `60`). Il limite
vero è quello che il file dice già altrove — *in una riga `WRAP` Figma pareggia per LINEA e il kit per
GRUPPO* — mentre il «collasso» non esiste in questo runtime.

> **Il `FILL` su tutti i figli è dunque la forma GIUSTA, ed è la sandbox a dirlo: riproduce
> `doEqualize` in tutti e due i versi.** Non basta da solo perché la catena dentro la colonna deve
> contenere un nodo che hugga — e nel mosaico non ce n'è.

### Che cosa resta da decidere (è una scelta, non una misura)

La card del mosaico si chiama `card-picture_mosaic_stretch`: **è nata per seguire**, e per farla
spingere bisogna che `panel-wrap` (e quindi `wrap` e la card) huggi — cioè cambiare il modello di una
main condivisa. Due uscite, e la differenza non è tecnica:

- **(a)** la colonna usa la card **non-stretch** (che hugga) e a stirarla è la colonna: fedele al kit,
  dove `doEqualize` scrive `min-height` su ogni membro e **ognuno** può spingere;
- **(b)** resta lo `stretch` e si accetta che il titolo lungo venga tagliato, dichiarandolo.

La (a) è quella fedele. Prima di eseguirla va contato chi consuma `card-picture_mosaic_stretch` e
`card-picture_stretch`, perché la resa cambia dove il contenuto eccede — che è il punto.

Testo della chiusura del giro 381, che resta valido per le altre 1085 righe:

### ~~§97~~ — CHIUSA il 18/09 (giro 381): misurato, morde su 9 righe su 1086 e nessuna collassa

Il censimento che la voce chiedeva, fatto a **md** — la banda dove l'equalizzazione del kit morde e il wrap non c'è (a xs `doEqualize` è **spenta**, quindi lì il `FILL` non riproduce niente). Perimetro dichiarato: le **22 schermate che il kit equalizza** (grep di `equalize*` sul markup), **17 869 nodi**.

| | n |
|---|---:|
| righe `HORIZONTAL` con ≥2 figli | **1086** |
| con almeno un figlio `FILL` sul counter axis | **206** |
| tutti i figli `FILL` dentro una riga a misura data | 37 |
| tutti i figli `FILL` dentro una riga che **HUGGA** | **5** |
| contenuto che eccede la scatola del figlio `FILL` | **4** |

**E i cinque «collassi» non collassano.** Aperti uno per uno: in tutti e cinque l'altezza la detta un figlio il cui `hug` **coincide con la propria scatola** — `box-message-frame` 124/124, `box-rack` 96/96, `main-pills` 612 — mentre l'altro `FILL` è la **fascia colorata** di `.box-frame::before`, che deve stirarsi per costruzione (hug 30, resa 80 · 124 · 64). *Il `FILL` su tutti i figli è un difetto solo in una riga `WRAP`, dove la linea non ha chi la definisca: in una riga semplice Figma risolve sul contenuto, e il predicato che accusa senza aprire i casi conta un meccanismo per un difetto.*

I quattro veri sono piccoli e ora hanno un nome: `assistenza-home` `link > icon-wrap` **29/24**, `appuntamenti-home` `container > right` **46/44**, `landing` e `premium` `input > prefix` **44/40**. Nessuno ritaglia (`clipsContent: false`), quindi oggi sbordano invece di tagliare — ed è la classe «un difetto di sola larghezza non muove nessuna altezza» vista sul verticale.

**La decisione che la voce chiedeva non si prende**: il carrier resta `FILL`, perché su 206 righe il meccanismo regge e il `minHeight` per riga — l'alternativa — va scritto a mano e diverge al primo cambio di contenuto. Il limite resta dichiarato: *in Figma non esiste un carrier per «il massimo dei fratelli», quindi quale figlio è `HUG` è un'ipotesi sul contenuto.*

Testo originale della voce:

### §97 — Il `FILL` sul counter axis non fa crescere il figlio: lo taglia (17/09)

Misurato sul mosaico di `home` (commento `1930716084`, giro 368) allungando i titoli in una
chiamata transazionale e rimettendoli:

| direzione | titolo | esito |
|---|---|---|
| colonna `HUG` (sinistra) | 30 → 90 | card 448 → **508**, entrambe le colonne 472 → **532**, le due card strette 212 → **242**: equalizzazione corretta |
| colonna `FILL` (destra) | 30 → 60 | riga **ferma** a 504, card ferma a 212, il di più **tagliato** |

La ricetta di `CLAUDE.md` («il `FILL` va sui corti») è rispettata e resta giusta — ma il kit
pareggia con `min-height`, cioè è **simmetrico**: là anche la card «corta» può crescere e trascinare
il gruppo. In Figma non c'è un carrier per «il massimo dei fratelli»: se sono `FILL` tutti e due la
riga collassa.

**Che cosa chiude la voce**: censire quante righe equalizzate hanno il contenuto variabile **sul
lato `FILL`** (là il taglio è latente) e decidere se su quelle il portatore diventa un `minHeight`
per riga — che è simmetrico ma va scritto a mano e diverge al primo cambio di contenuto. Nessun
pixel in gioco oggi: il difetto è latente per costruzione.

## ~~§98~~ — CHIUSA il 18/09 (giro 382): la segnalazione è scritta, e chiede la cosa giusta

La voce si chiudeva con una segnalazione alla library, e la segnalazione c'era ma **nella forma sbagliata**: diceva «uno dei due rende nero dove il kit lo dà blu», cioè la lettura precedente alla correzione del 18/09. Riscritta in `SEGNALAZIONE-LIBRARY.md`: i due asset sono **una coppia di stati** (riposo e hover, 12 pagine), e quello che manca è un nome che lo dica.

> **Chiudere una voce con «va segnalato» non la chiude: la sposta.** E il file dove la si sposta invecchia come tutti gli altri — qui la segnalazione era rimasta ferma alla diagnosi di un giro prima, mentre la voce che la generava era già stata corretta. *Quando una voce si corregge, si corregge anche ciò che aveva prodotto.*

Testo originale della voce:

### §98 — `-primary33` in libreria è nero, e il nome promette il file blu del kit (17/09)

Trovata mettendo l'icona mancante su `hub-scheda` (giro 368). Il main **remoto**
`dettaglio/076a-description-m-primary33` rende **`26,26,26`**; il file del kit con lo stesso nome
(`assets-da/core/img/iconset/076a-description-m-primary33.svg`) è `fill="#0047BB"`. Il suffisso
nomina una variante di colore che l'asset non porta.

⚠ **E la conseguenza NON è «asset sbagliato»**, come avevo scritto nella descrizione di
`list-file-item` prima di misurare: in questo file **il colore di un'icona lo porta sempre un
token** — 14 istanze del file blu e 4 del file nero, tutte col fill legato, e nei due versi
opposti. Quindi il suffisso non discrimina niente qui e nessuna resa dipende da lui.

**Che cosa resta**: la segnalazione alla library (`SEGNALAZIONE-LIBRARY.md`), perché due asset che
rendono lo stesso colore con due nomi diversi sono una trappola per chi li sceglie dal pannello.
Nel frattempo la regola operativa è quella misurata: *si scegli l'asset per la forma e il colore lo
porta il token.*

⚠ **CORREZIONE del 18/09 (giro 377), e ribalta la frase «il suffisso non discrimina niente
qui»**: nel KIT `-primary33` discrimina, ed è **lo stato hover**. Il censimento degli stati misura
lo scambio di sorgente su `.list-file li a:hover` — `076a-description-m.svg` →
`076a-description-m-primary33.svg`, su **12 pagine**, e identico su `.list-file.list-black`,
`-excel`, `-pdf`, `-doc` — cioè il suffisso nomina la variante **di interazione** dell'asset, non
una variante di colore da scegliere a riposo. Resta vero che in Figma il colore lo porta il token
e che il main remoto rende nero; cambia la ragione per cui i due file esistono, e cambia che cosa
la segnalazione deve chiedere: *non «uno dei due è sbagliato», ma «questi due sono una coppia di
stati e il nome non lo dice»*. Il gemello nel drilldown è uno scambio di **forma**, non di colore
(`008a-navigate-next-m-primary33` → `001b-arrow-forward-m-primary33`, 1 pagina).

## ~~§99~~ — CHIUSA il 18/09 (giro 378): restano DUE, dichiarato — il fondale e il filetto

Trovata misurando i vicini dei 28 filetti di `Accessibility` (giro 370), e **non è un difetto da
correggere**: è una scelta che non è mai stata fatta, e ora ha i numeri.

La domanda è una sola — *come si vede un campione di colore chiaro su fondo bianco?* — e la tavola
la risolve in due modi, ognuno coerente al proprio interno:

| sezione | soluzione | popolazione | portatore |
|---|---|---:|---|
| `Color` | un **fondale** grigio sotto il campione | 119 nodi (e **136 campioni senza alcun tratto**) | `swatch/backdrop` = `#D5D5D5` |
| `Accessibility` | un **filetto** da 1px attorno al campione | 28 nodi | `swatch/border` = `#E0E0E3` (creato nel giro 370) |
| `Tassonomia` | un filetto più scuro attorno a un campione di **UI**, non di colore | 3 nodi | `sample/border` = `#C6C6C9` |

⚠ **La terza riga è un ruolo diverso e va tenuta fuori dalla decisione**: là il campione è una
mini-UI su una card, non una tinta da misurare. A confondere le prime due con la terza è il
**nome** (`sample —` in tutti e tre i casi), non il lavoro che fanno.

**CHIUSA il 18/09 (giro 378), decisione dell'utente: restano DUE, dichiarato.** La ragione è
scritta nelle descrizioni di **`swatch/border`** e **`swatch/backdrop`** — su `Color` il campione è
una tinta in una griglia e lo stacca il fondale; su `Accessibility` il campione *è* il soggetto
della misura di contrasto, e un bordo scuro aggiungerebbe un contrasto che compete con ciò che si
sta dimostrando. Zero pixel: entrambi i token portavano già il valore che i loro consumatori
rendevano. La terza riga (`sample/border` su `Tassonomia`) resta fuori: è un campione di **UI**.

⚠ **E scrivendo quelle due descrizioni ho ri-sbagliato la trappola che questo file dichiara**: la
prima stesura conteneva l'apostrofo **diritto**, uno dei cinque caratteri che `node.description`
ri-scappa a ogni scrittura — il censimento `/&(amp|lt|gt|quot|#\d+|apos);/` sulla mia stessa
scrittura ha risposto `true`. Riscritte con `’` (`String.fromCharCode(8217)`) e `—` (8212): quattro
descrizioni su quattro a **zero entità**. *Una trappola scritta in `CLAUDE.md` non protegge la
riga che la viola: la protegge solo il censimento fatto sulla propria scrittura, nella stessa
chiamata.*

Testo originale della richiesta di decisione: una decisione di chi disegna la tavola — fondale su
tutte, filetto su tutte, o le due cose restano perché le sezioni mostrano due cose diverse (su `Accessibility` il
campione è il *soggetto della misura di contrasto*, e un bordo scuro aggiunge un contrasto che
compete con ciò che si sta dimostrando; su `Color` il campione è una tinta in una griglia). Fino
alla decisione le due restano, dichiarate nella descrizione di `swatch/border`: **zero pixel in
gioco**, perché entrambi i token portano il valore che i loro consumatori rendevano già.

> **Una tavola può essere coerente in ogni sua sezione e incoerente nell'insieme, e nessun
> censimento per sezione lo vede.** I 28 filetti sono unanimi, i 136 fondali sono unanimi: il
> rilevatore che li mette in conflitto non è il valore ma la **domanda** — che è la stessa, e ha
> due risposte.

## §101 — 🟡 Spaziature: un gradino senza ancora e tre valori senza carrier (17/09) — ⚪ dichiarata (triage 25/09)

> ⚪ **Triage del 25/09 (giro 422)**: a e c fatte (giro 382); b e d dichiarate sotto.

Dal join del giro 373 (`tools/gate/sonda_spacing.mjs` + `scratchpad/spacing/confronta.py`, dati in
`scratchpad/spacing/censimento-kit.json`). La scala **regge**: quattordici gradini più tre
semantici, tutti ancorati nel DOM. Restano quattro voci, e nessuna si chiude senza una decisione.

### ~~§101-a~~ — CHIUSA il 18/09 (giro 382): l'11 non è una proprietà, è una DIFFERENZA

Il token è **giusto**, e la ragione per cui il grep rispondeva zero è che nel CSS quel numero non c'è: `.list-file li a` ha `padding-left: 35px` e un'icona di sfondo `background-size: 24px` (`core.css:11076-11084`), quindi lo stacco **reso** fra il media e il testo è `35 − 24 = 11`. In Figma il modello è equivalente alla cifra: `Indicator` 24 + `itemSpacing` 11 = 35. I consumatori sono **12** (non 11), tutti `list-item` delle famiglie `file` e `icon`, più un campione in Foundations. L'ancora è ora nella descrizione del token.

> **Un valore che il CSS non scrive non è un valore inventato: può essere una differenza.** Il predicato che aveva aperto la voce — *cerca l'11 nel CSS* — non poteva trovarlo, e quello che lo chiude non guarda il CSS: guarda **come è fatto il posto**. Icona di sfondo più padding è un idioma che questo kit usa ovunque, e in Figma diventa sempre due nodi e un gap: *la traduzione cambia il numero di quantità, non la geometria*.

Testo originale della voce:

#### §101-a — `spacing/gap/media` (11) non compare MAI nel kit, e ha 11 consumatori in Figma

`spacing/gap/media → measure/11`. Nel kit l'11 **non esiste**: non come `padding`, non come
`margin`, non come `row-gap`/`column-gap`, su 51 pagine × 4 larghezze (l'unico valore vicino è un
10,75 di centratura su una pagina). In Figma ha **11 legami su `itemSpacing`** più uno su `height`,
sulle page di libreria — perimetro dichiarato: `Pages` e `Cover` non camminate.

Non è un orfano (ha consumatori) e non è confermato (non ha ancora), quindi **non si cancella e
non si tiene**: è un valore che qualcuno ha **misurato sul render**, e la distanza fra l'icona e il
testo di un media object nel kit può essere prodotta da qualcosa che non è una proprietà di
spaziatura — una line box, un `vertical-align`, un `display: table-cell`.

**Che cosa chiude la voce**: aprire uno degli 11 nodi, trovare il suo corrispettivo nel kit e
misurare la distanza **RESA** fra le due scatole (non cercare l'11 nel CSS, che è già stato fatto e
risponde zero). Se la distanza resa è 11, il token è giusto e la descrizione deve dire *da dove*
viene; se non lo è, è un valore inventato e cade sotto la direttiva del 26/08.

### §101-b — Tre valori che il kit rende e nessuna delle 676 FLOAT porta — ⚪ dichiarata (triage 25/09)

> ⚪ **Triage del 25/09 (giro 422)**: 7 (skip-link) e 92 (`keybtn-wrap`) non hanno un componente in Figma, quindi il token nasce con lui; il 13 lo porta già `button-icon` come 2+11.

| valore | lati · pagine | portatore nel kit | |
|---:|---|---|---|
| **7** | 1 896 · **51 su 51** | `a.skip-link.sr-only-focusable-abs` | lo **skip-link**, che non è modellato in Figma. È lo stesso elemento del 3px di raggio (§100): un controllo di accessibilità presente su ogni pagina, che il file non ha. E si vede **solo da focus** |
| **13** | 408 · 15 | `.btn-cta` (`button.btn.btn-cta.btn-primary`) | il padding del bottone CTA. Il file ha `button/text/radius-xs` = 10 ma nessun token per questo padding |
| **92** | 203 · 5 | `span.keybtn-wrap` | **nessuna variabile del file porta 92** |

**Le tre ancore, misurate il 18/09 (giro 382)** — la metà che la voce chiedeva:

| valore | ancora esatta | il componente c'è in Figma? |
|---:|---|---|
| **7** | `a.skip-link.sr-only-focusable-abs`, e si vede solo da focus | **no** |
| **13** | `.btn-cta { padding: 0.125rem 0.813rem }` (`core.css:10011-10013`): `0.813rem` è il rem arrotondato di **13px** (l'esatto sarebbe `0.8125`), quindi il kit dichiara 13 e rende 13 | **in parte**: `.btn.btn-cta` è l'ancora dichiarata di `button-icon`, che però è un quadrato 52×52 senza padding; il portatore del 13 nel DOM è `button.btn.btn-cta.btn-primary`, cioè un CTA **con testo** |
| **92** | `.keybtn .keybtn-wrap { padding: 92px 8px 8px 8px }` con `background-size: 64px` a `center 0` (`core.css:12493-12500`): il 92 lascia posto all'icona da 64 più 28 di stacco — e la variante `extralarge` fa **122 con un'icona da 108**, cioè 14 di stacco, quindi non è una costante | **no**: nessun set nomina `keybtn` |

> ✅ **Il 13 chiuso il 25/09 (giro 422): il «CTA con testo» non esiste.** Misurati tutti i `.btn-cta` di `ui-elements-form` a 414 e 1334: **zero** hanno testo, sono tutti di sola icona. Il `.btn-cta` nudo rende **52×52** (2 + 13 + 24 + 13 + ... col bordo: la scatola quadrata), `.btn-responsive` 36×36 a xs con padding 2/5, `-xs`/`-xxs` 30×30 con padding 2. Il 13 è quindi il padding che centra un'icona da 24 in un quadrato da 52, e quel quadrato lo porta già `button-icon`: nessun token da creare.

**Che cosa resta**: per il 7 e per il 92, niente — il token nasce col componente, e i due componenti non ci sono (verificato sui nomi e sulle descrizioni di tutti i set delle page di libreria). Per il **13** resta una misura vera: dove sta il padding orizzontale nella famiglia dei bottoni, visto che la radice di `button-solid` e `button-default` ha `padding 0/0/0/0` e quindi lo porta un nodo interno. È un giro sulla famiglia bottoni, non una riga.

### §101-c — I cinque gradini alti hanno un'ancora sottilissima, e va scritta

`spacing/6` = 48 → **94 lati su 2 pagine** · `spacing/12` = 96 → 78 su 23 · `spacing/8` = 64 → 37 su
9 · `spacing/14` = 112 → **4 lati su 1 pagina** · `spacing/10` = 80 → **1 lato su 1 pagina**
(`div.carousel-wrap`). In Figma ognuno ha **un consumatore, ed è il proprio campione in tavola**.

Sono legittimi per §1.3 — *una scala si tiene intera* — e hanno un'ancora vera nel kit, quindi la
voce **non chiedeva una cancellazione**: chiedeva che l'ancora fosse scritta nella descrizione, perché è l'unica cosa che impedisce al prossimo censimento delle orfane di proporli. *Senza l'ancora per gradino, «verificato» significa solo «guardato»* (lezione del giro 372).

**✅ FATTO il 18/09 (giro 382)**: le cinque descrizioni portano ora l'elemento che rende quel numero nel DOM — `.form-range` e i bottoni di due vetrine per il 48, `#content-outcome` e il `body` per il 64, `div.carousel-wrap` per l'**unico** lato da 80, il `padding` del `body` sulle pattern per il 96, `div.cards-wrap.panel-wrap` per i quattro lati da 112.

### §101-d — ⚠ Il limite del predicato della centratura, dichiarato — ⚪ dichiarata (triage 25/09)

> ⚪ **Triage del 25/09 (giro 422)**: già dichiarato qui e in CLAUDE.md: la firma della centratura non può essere esatta.

Un `margin: auto` esce da `getComputedStyle` **in pixel**, quindi va riconosciuto per firma:
margini orizzontali simmetrici pari a metà dell'avanzo rispetto al genitore. La firma **non può
essere esatta**: un `margin: 0 24px` su un elemento il cui avanzo vale esattamente 48 è
indistinguibile da un `auto`. I tre grandi (`container` a 30 e 85, `navbar-brand` a 12) sono
certamente centrature; le firme piccole (`picture-wrap` 24 su 2 pagine, `img.pull-sm-left` 131 su
32) possono essere margini veri catturati dalla firma. In tutto 46 firme e 3 262 lati.

*Un predicato che non può essere esatto va dichiarato tale, non raffinato finché sembra esatto* — e
la conseguenza pratica è che la popolazione dei gradini 12 · 24 · 4 · 32 è un **limite inferiore**
di pochi punti percentuali.

## §102 — ✅ Tipografia: di quattro «difetti», UNO era del file (17/09; a–e chiuse il 18/09)

> ⚠ **Ri-misurata il 18/09 prima di eseguire (giro 379), e il verdetto è cambiato su due voci su
> tre.** §102-b era vera e è corretta; **§102-a e §102-c non erano difetti** — la prima confonde la
> `line-height` di un inline con la line box che rende, la seconda legge uno stile responsive al
> suo modo di default. Restano aperte §102-d e §102-e. *Su venti voci ri-misurate il 04/09 dodici
> non descrivevano più il difetto che dichiaravano: qui sono due su tre, e la causa è la stessa —
> il predicato, non il file.*

Dal join del giro 374 (`tools/gate/sonda_typo.mjs`, dati in `scratchpad/typo/`). L'unità è la
**combinazione** (corpo, interlinea, peso, spaziatura), e il lato sinistro è risolto **per banda**
perché dieci stili su 82 hanno i campi legati a variabili responsive.

### ~~§102-a~~ — CHIUSA il 18/09 (giro 379): NON era un difetto, e il file ha ragione

Ri-misurata prima di eseguire, come la regola chiede. Il `22` sta sull'`a`, che è **inline**: a
decidere l'altezza della riga è la **line box**, cioè il massimo fra lo strut del blocco (il `li`,
16/24) e gli inline che contiene. E il kit lo rende: il `li` misura **36 a una riga e 60 a due** —
12 di padding più **24 per riga**. La descrizione dello stile lo diceva già, misurata dal DOM su
`home` a 1024 e 1334; la voce l'aveva scritta il join, che confronta la dichiarazione dell'`a` col
valore dello stile.

> **Una `line-height` su un elemento INLINE non è l'altezza della riga in cui rende, e un TEXT di
> Figma deve portare la line box.** Le due quantità hanno lo stesso nome e la stessa unità, quindi
> un join non le distingue: a distinguerle è la scatola del blocco, che si misura una volta e vale
> per tutta la famiglia.

⚠ E la voce conteneva già la chiave, applicata al fratello: *«va verificato che lo stile gemello
`.component/footer/link` (14/24) sia invece giusto: nel kit quel 24 non è dichiarato, è ereditato»*.
Il meccanismo era lo stesso; l'avevo usato per assolvere l'altro e non per assolvere questo.

Testo originale della voce:

### §102-a — Il link di colonna del footer: dichiarato 14/24, il kit rende 14/22

**1 650 elementi su 33 pagine**, la divergenza tipografica più popolosa del file.
`footer .content-footer-info ul.footer-column li a { font-size: .875rem; line-height: 1.375rem }`
(`core.css:12585-12588`), **costante** — non è responsive: compare solo da md perché a xs e sm la
colonna sta in un **accordion chiuso** (`#accordion-footer-info`), quindi quei nodi non
renderizzano. `.component/footer/column-link` dichiara 14/**24**.

⚠ **Non è una correzione da fare a cuor leggero**: il footer sta su tutte le 204 bande, quindi 2px
di interlinea per riga di colonna muovono il cancello. Serve prima il conto: quante righe per
colonna, quante colonne per pagina, e se il footer è `HUG` o se l'altezza la detta altro. *E va
verificato che lo stile gemello `.component/footer/link` (14/24) sia invece giusto*: nel kit quel
24 non è dichiarato, è **eredit­ato** dal `16/24` del contenitore — cioè è la line box di un
antenato, che è un fatto vero e non un errore.

### ~~§102-b~~ — CORRETTA il 18/09 (giro 379): era l'unica vera delle tre

`.component/accordion/toggle` portava **Inter Bold** col `fontWeight` legato a
`typography/weight/bold`; ora è **Inter Semi Bold** legato a `typography/weight/semibold` — il
gemello **nella stessa collection** (`Semantic`), così la catena di tier non cambia (`Semantic` →
`Primitives`, 600).

**Perché era vera, e con due prove invece di una.** Lo stile dichiarava `700` con `ls 0`, e nel kit
quella combinazione **non è realizzata da nessuna firma**: i `16/20 600 ls 0` sono **180 elementi su
8 pagine**, e gli unici `700` su `a.accordion-toggle` sono **8 nodi su una pagina con `ls 0,16`** —
cioè un titolo, non questo. E il 600 il toggle non lo dichiara: lo **eredita** dall'`hN` che lo
contiene (`h1..h6 { font-weight: 600 }`, `core.css:260-292`), perché
`.panel-group-accordion .panel-heading .accordion-toggle` (`core.css:10682-10685`) porta solo
`line-height: 1.25rem`. Scritto nella descrizione dello stile.

**Cancello: identico 4/4** — impronte `1451243761 · 3716707128 · 1553767267 · 3976820568`, somme
`207469,8377 · 158823,5955 · 156673,8374 · 155964,4236`, 204 frame, zero sbordi, zero stantie. Un
peso non impagina, ed è la prima volta che questo file lo **misura** invece di dedurlo — con la
cautela che il cancello delle altezze non può vedere un peso per costruzione, quindi la prova della
resa è lo screenshot del set `accordion` (`scratchpad/typo/accordion-semibold.png`).
⚠ Il cancello è stato lanciato **dopo aver toccato un consumatore** (round-trip dei `characters` su
un TEXT dello stile): una corsa subito dopo una scrittura su uno STILE è stantia, e questo file l'ha
già pagato due volte.

Testo originale della voce:

### §102-b — `.component/accordion/toggle` dichiara Bold dove il kit rende Semi Bold

16/20: il kit rende **600** su 180 elementi in 8 pagine, lo stile dichiara **700**. È il
rilevatore più forte del giro perché **si conferma dai due versi del join**: la firma a 600 non ha
stile *e* lo stile a 700 non è realizzato da nessuna firma. Correzione di un campo, ma cambia il
peso di un titolo di accordion su 8 pagine: la resa si muove.

### ~~§102-c~~ — CHIUSA il 18/09 (giro 379): il file lo fa GIÀ, e la voce era la trappola dei modi

`component/abstract/subtitle/font-size` e `/line-height` stanno nella collection **`Responsive`**,
e a `lg` puntano a `semantic/typography-variant/body/size|line-height/large` — cioè al `pop`. Il
carrier c'è, è quello dei dieci fratelli, e la descrizione dello stile dichiara già la ragione
(`.display-pop .abstract-subtitle` vive dentro `@media (min-width: 1200px)`, `core.css:14375`).

⚠ **A dire il contrario è stato il join, e la ragione è la trappola che `CLAUDE.md` dichiara due
paragrafi sopra la sezione che l'ha scritta**: `getLocalTextStylesAsync` restituisce **un** valore
per campo, quello del modo di **default** (xs), quindi lo stile «legge» 20/28 anche quando a lg
risolve 24/36. Il giro 374 aveva risolto per banda il lato **kit** e non il lato **file**.

> **Un join «per banda» lo è solo se lo sono tutti e due i lati.** E il predicato che lo dice in una
> riga è *«questo stile ha campi legati?»*: se sì, il suo numero non è un numero — è quattro.

Testo originale della voce:

### §102-c — `.component/abstract/subtitle` è statico e il kit è responsive

Dichiarato 20/28 costante; a **lg** il kit rende **24/36** (57 elementi su 33 pagine,
`span.abstract-subtitle` e `p.fs-large`). È l'**undicesimo** stile responsive della famiglia: i
dieci che esistono coprono sei firme del kit, questo manca. Il carrier è lo stesso dei dieci —
legare `fontSize` e `lineHeight` a una variabile per modo, non creare un secondo stile.

### ~~§102-d~~ — CHIUSA il 18/09 (giro 382): il 300 è vero, ha un ruolo solo, e il file non ha dove metterlo

`16/24 w=300` (Light) su `span.kind.text-center`, 4 elementi su una pagina. Il predicato che la voce si dava — *il font caricato ha quel taglio?* — risponde **sì**, ma da solo non decide: il kit dichiara **tutti e nove** i tagli di Inter (100→900) in un blocco `@font-face` copiato intero, e dichiarare un font non è usarlo. Le domande che decidono sono altre due, e sono misurate:

| | |
|---|---|
| dove il kit **dichiara** 300 | quattro regole: `.fw-light`, `hN + .kind` (`core.css:9555-9562`) e i due `accordion-toggle::after` |
| `.fw-light` nel markup | **zero occorrenze** — utility mai usata |
| i due `::after` | il 300 dà forma al **glifo** `-` dell'accordion aperto, non a del testo — e in Figma `.accordion-indicator` è un COMPONENT_SET di **frame**, non un TEXT: quel peso non ha un carrier nel modello, e non deve averlo |
| TEXT in Light o Thin nella libreria | **0 su 36 245 nodi** |

Resta quindi **un solo ruolo testuale**: la riga `kind` sotto un titolo, su una pagina. Per §1 e §2 non merita una primitiva — un consumatore, costante, non un gradino di una scala dichiarata (quella del file è `400 · 600 · 700`) — e per la direttiva del 28/08 *un fatto vero del kit non basta a salvare un token: serve una proprietà Figma che SIA quella quantità*. Quando la riga `kind` verrà modellata, il peso va **sul nodo** con l'ancora nella descrizione.

> **Il predicato «il font ha quel taglio» è necessario e non sufficiente, e in questo kit non discrimina affatto**: dichiara nove tagli e ne usa quattro. *Una domanda che risponde sì su tutto non è un predicato, è una premessa* — e quella che discrimina non guarda il font, guarda **chi porta il peso**: un glifo disegnato come forma non ha un peso da modellare.

Le altre, tutte sotto i 60 elementi: `16/16` su `input-group-addon` (52, 6 pagine) · `18/24` su
`li` a lg (28, 7) · `16/32` su `label` · `18/26` e `16/22` bold su `strong` · `9/0` su `sup`
(interlinea zero) · `16/20` bold ls 0,16. ⚠ **Due sono testo SVG** (`tspan` 24/24, `text` 14/24):
dentro uno `<svg>` la tipografia non è uno stile del sistema — **fuori perimetro, dichiarato**.

### ~~§102-e~~ — CHIUSA il 18/09 (giro 382): misurati tutti e sei, zero falsificati

La voce diceva «non misurati», ed era la lettura giusta. Misurati adesso, uno per uno:

| stile | esito |
|---|---|
| `.component/modal/title` | ✅ **esatto alla cifra**: il kit rende `26 / 37,1429 / Bold / ls 0,16 / #1A1C1E`, identico alle quattro larghezze, e lo stile porta `37.14289855957031`. ⚠ Per misurarlo bisogna **ri-iniettare il frammento**: il modale è un **taglio dichiarato** di `ssi_inline.py` (decisione dell'utente, 05/09) e una sonda che non lo sa risponde «zero modali» — la stessa trappola già pagata su `sonda_popover.mjs` |
| i tre `.extra/cookie-banner/*` | ✅ **fuori perimetro, e il file lo dichiarava già**: sul blocco di `Extra` c'è scritto *«il banner delle preferenze cookie, iniettato da un servizio di terze parti»*. Nel kit la parola «cookie» compare **una volta sola**, in un link di footer (`footer-content-extra.html:15`): non c'è CSS, non c'è markup, non c'è JS. Non sono da cancellare e non sono da misurare: sono **dichiarati** |
| `.component/cart/title-bold` | ✅ ancora viva: la classe non è `cart-bar` ma **`#content-cart .cartbar-cart`** (`core.css:8617+`), resa da `vol-01`. Misurato dal DOM il 31/07, come dice la sua descrizione |
| `.component/abstract/heading-note` | ✅ ed è il caso del footer di §102-a una seconda volta: `.fs-extrasmall` **dichiara 12/18** (`core.css:401-405`, con `!important`), e lo stile Figma porta **24**. Misurato su 51 pagine × 2 larghezze: lo span è inline e i suoi genitori hanno `line-height: 24px` in tutte le firme tranne tre (`h3.h2` 36 e 42, `h2.h4` 28 e 42) — quindi **24 è la line box**, e 18 è la dichiarazione |

> **«Non misurato» non è un difetto, ed è la categoria che questo file dimentica più spesso.** Quattro stili su sei erano già giusti, e i due che sembravano divergere divergono **come deve fare un modello fedele**: uno perché il kit lo taglia dalla vetrina, l'altro perché una `line-height` su un elemento inline non è l'altezza della riga in cui rende. *La terza volta che questa lezione compare, vale la pena scriverla come predicato: prima di confrontare una `line-height` dichiarata con una scatola, chiedi se quell'elemento è inline.*

## §103 — 🟡 Colori: due token su una classe che non esiste, e tre da misurare (17/09) — ✅ chiusa (triage 25/09)

> ✅ **Triage del 25/09 (giro 422)**: a chiusa il 24/09 (token cancellati), b/c/d chiuse nel corpo.

Dal join del giro 375 (`tools/gate/sonda_colore.mjs`, dati in `scratchpad/colore/`). La palette
**regge**: su 57 938 occorrenze in sei ruoli, **227 stanno fuori** — lo 0,39% — e si classificano
tutte (marchi di terzi, default di Bootstrap mai ristilati, una tavolozza di `progress-bar-extra`,
due grigi di `dragging-upload`).

### ~~§103-a~~ — CENSITA il 18/09 (giro 378): quattro carrier su 181 948 nodi, e i due consumatori illegittimi sono spariti

**Il censimento che la direttiva del 28/08 chiede è fatto**, e la cancellazione è ora sicura: la fa
l'utente dall'interfaccia (`color/navy/premium` e `color/display/surface/premium`).

| carrier | esito |
|---|---|
| alias fra variabili | **solo la coppia interna** semantico → primitivo: nessun terzo |
| legami da stile | **0** su 132 stili (paint, text, effect, grid) |
| `node.boundVariables` | **4 nodi** su 181 948 (36 166 di libreria + 145 782 di `Pages` in quattro parti interlacciate + 106 di `.backup`, `skipInvisibleInstanceChildren = false`) |
| alias su property | **0** |

⚠ **E i quattro non erano quattro consumatori: due sono i campioni che documentano i token, e due
erano ARREDO DI FIGMA legato per errore.** Il `strokes` dei COMPONENT_SET
`abstract-registrazione-prelogin` e `abstract_my-poste` era legato a `color/display/surface/premium`
— e il censimento dei **fratelli** dice che cos'è quel tratto: dei 12 set dentro le `sample tray` di
`Content sections`, cinque portano `#9747FF` **letterale** e cinque non hanno tratto. `#9747FF` è il
contorno che **Figma** disegna attorno a un set di varianti: non è una decisione del sistema, è
cromo del canvas. Slegati il 18/09 e riportati al letterale dei cinque fratelli (verificato in
chiamata pulita: `strokesLegato: false`, `#9747FF`); zero pixel di prodotto, perché un'istanza
rende la **variante**, non il set.

> **Un censimento sui consumatori conta i legami, non i RUOLI — e i due numeri non coincidono.**
> «Quattro nodi» sembra una migrazione da fare; la domanda che chiude è *che cosa è quel nodo*, e
> la risposta era «il contorno che Figma disegna da sé». La regola c'era già scritta (§2: *arredo
> di Figma o materiale incollato non deve avere un token, mai*) e a trovarla è stato il predicato
> dei fratelli, non quello dei valori.

**I due campioni sono stati rimossi il 18/09 (giro 380), insieme a §105.** Non era la rimozione di
due nodi: il `Color Ramp` di `Ramp — Navy` aveva **un solo figlio**, che era `premium`, quindi
togliere il campione svuotava il blocco — e a cadere è stata la **banda intera** (regola
dell'ordine della tavola: niente blocchi vuoti). Il `Token List` di `Semantic — Display` è passato
da 16 voci a 15. Misura: il frame `Color` 10 077 → **9 825** (−252 = 200 della banda + 48 della
riga + 4 di gap), la sezione rifilata alla stessa altezza, fila di Foundations verificata (11
sezioni, tutte a `y=0`, gutter 80×10, zero sovrapposizioni) e **zero menzioni residue** di
`premium`/`navy` su 4 883 nodi della page. Cancello identico 4/4.

**Resta all'utente**: cancellare le due variabili dall'interfaccia (`color/navy/premium` e
`color/display/surface/premium`). Da ora la tavola non le documenta più, quindi la cancellazione
non lascia una cache che descrive un valore morto — il precedente è `component/main/radius`.

⚠ **La segnalazione kit-side è `CENSIMENTO.md` §44-bis**: una navbar premium disegnata nel CSS e
mai collegata è più probabilmente un pezzo che il kit ha perso che un token di troppo, e la voce
serve a chiederlo. I due token si cancellano comunque: se il kit risponde, il token rinasce col
componente.

Testo originale della voce:

### ~~§103-a~~ — `color/navy/premium` e `color/display/surface/premium`: ✅ chiusa (24/09, decisione dell'utente)

✅ I due token erano già stati cancellati dal giro del 18/09 (zero variabili `premium` nel file, riletto il 24/09); la
navbar mai collegata resta **segnalata al kit** in `CENSIMENTO.md` §44-bis. Decisione dell'utente del 24/09: se il kit
risponde che è un pezzo vero, il token rinasce col componente.


`#002E5D`. Il CSS esiste — `#content-navbar.content-navbar-premium { background-color: #002e5d }`,
`core.css:8519-8520` — e **`content-navbar-premium` non compare in nessun markup del kit**: zero
occorrenze su tutti gli `.html` e `.shtml`. È la classe di difetto già registrata in
`CENSIMENTO.md` per `segments-*` e `ctrl-btn-*`: una regola viva che nessuno attiva.

**Che cosa chiude la voce**: il censimento sui quattro carrier (alias fra variabili, legami da
stile, `node.boundVariables`, alias su property) e poi la **cancellazione**, che per la direttiva
del 28/08 la fa l'utente dall'interfaccia. ⚠ Prima però va verificato che non sia un **difetto del
KIT** da segnalare: una navbar premium disegnata e mai collegata è più probabilmente un pezzo che
il kit ha perso che un token di troppo — e in quel caso la voce va in `CENSIMENTO.md`, non qui.

### §103-b — Tre tinte dichiarate di cui il kit non porta traccia — **due su tre risolte il 18/09** — ✅ chiusa (triage 25/09)

> ✅ **Triage del 25/09 (giro 422)**: anche la terza riga è chiusa: `color/green/60` cancellato, campione tolto il 24/09.

| token | valore | stato |
|---|---|---|
| ~~`input/state/background-success`~~ | `#047B42` | ✅ **CHIUSA il 18/09 (giro 382): l'ancora c'è, ed è dentro un SVG.** `assets-da/app/generic/img/input-state-success.svg` — un badge 18×13 `rx 6.5` col fill `#047B42` e la spunta bianca — usato da `.object-state.state-success::after` (`core.css:7981`) e reso tre volte in `pills-light-genericform-otherelements.html`, più un `<img>` diretto in `pills-light-genericform.html`. Il grep del CSS rispondeva zero **perché il colore sta nel file dell'asset**, e la descrizione del token quell'ancora ce l'aveva già scritta: a sbagliare era il censimento, che ha guardato solo il testo del CSS |
| ~~`color/green/60`~~ | `#00A751` | ✅ **cancellato** (variabile già assente al 24/09; il campione orfano «60 #00A751» della rampa Green su Foundations tolto il 24/09, decisione dell'utente). ⛔ **era un gradino inventato, e il predicato che la voce chiedeva risponde NO.** La rampa la dichiara il **kit**, in `assets-da/core/css/dls/_variables.scss`, e ha **due** gradini: `$color_success_40: #006d36` e `$color_success_95: #EFF9EC`. Il `#00A751` non compare in nessuna forma in tutto il kit. Censimento sui quattro carrier: alias **0**, stili **0** su 132, `boundVariables` **1 su 175 632 nodi** — e quell'uno è il suo campione in tavola — property **0**. Scritto nella descrizione; **la cancellazione la fa l'utente**, e il campione va rimosso insieme |
| ~~`color/feedback/background/notification`~~ | `#FF0000` | **CHIUSA il 17/09 (giro 376)**: è reso, e l'ancora non stava in un altro foglio — il kit scrive `background-color: **red**`, la parola chiave, non l'esadecimale (`core.css:7930`), quindi un grep dell'hex risponde zero. Il censimento dei pseudo-elementi lo trova su `.icon.icon-alert::before`, 28 occorrenze su 7 pagine, 9,59×9,59 r=50% col bordo 1px colorato dal contesto (`#eedc00` su navbar, `#F2F8FF` su fedbar) |

### ~~§103-c~~ — `#DBE8F8`: ✅ colonna 3 chiusa il 24/09 (giro 418)

**Fatto**: il terzo layer (`content=detail`) di `drilldown-menu breakpoint=md-lg, state=detail` porta `#DBE8F8` letterale;
riletto sulle bande md e lg di `menu-detail`. A xs e sm il kit lo rende trasparente (misurato), quindi la variante xs-sm
non si tocca. ⚠ Il riquadro `#F2F8FF` in cima alle colonne 1 e 2 **non** è un colore da aggiungere: è la
`drilldown-section-dashboard`, una sezione che il modello non ha (§63).


**Il token non serve, e il kit è d'accordo**: `#DBE8F8` non è una voce di palette nemmeno per il kit, che lo scrive **letterale** in due punti del proprio SCSS (`dls/_base-element.scss:4874` e `:4915`) — non c'è nessun `$color_*` che lo dichiari. I due usi stanno **dentro lo stesso componente** (il menu drilldown, una pagina sola): per §2 è una misura locale, e sta sul nodo.

**Ma misurando i due usi è uscito un difetto vero.** Il drilldown a md e lg rende **tre colonne**, e ognuna ha la sua `.drilldown-section-dashboard`:

| | kit (DOM, md e lg) | Figma |
|---|---|---|
| colonna 1 e 2 | pannello `#F2F8FF` alto **240** (md) / **200** (lg) | `drilldown-item` con fondo `#F2F8FF` |
| **colonna 3** | pannello **`#DBE8F8` alto quanto la colonna** (892) | **bianco** |
| bordo sinistro colonna 2 | `1px #DBE8F8` | ✅ c'è, letterale |
| bordo sinistro colonna 3 | `2px #FFFFFF` | ✅ c'è |

Cioè il file porta i **due bordi** e non il **pannello**: la terza colonna del drilldown è azzurra nel kit e bianca in Figma, su due bande. È la classe «un colore non impagina» — nessun cancello di altezza poteva vederlo, e il censimento dei colori l'aveva registrato come *«il kit lo rende e il file lo conosce solo come campione»* senza che nessuno chiedesse **dove**.

**Che cosa resta**: dipingere il pannello della terza colonna. Non è una riga sola — `menu` e `menu-detail` sono le due schermate col **taglio dichiarato** al viewport (decisione dell'utente, 26/08) e la loro geometria è volutamente diversa dal kit, quindi la correzione va fatta nel giro che apre il menu, non di passaggio.

### ~~§103-d~~ — CHIUSA il 18/09 (giro 381): le tre righe sono misurate tutte e tre

Il join dice che 35 tinte di prodotto su 63 non sono rese, e **non è vero**: quindici di quelle
sono fuori dalla portata dello strumento, non assenti dal kit.

| che cosa la sonda non vede | perché | esempi |
|---|---|---|
| gli stop di **gradiente** | legge `background-color`, non `background-image` | i 14 `color/gradient/bg-color-custom-*`, e `#DAC900` che è uno stop di **conic-gradient** dell'anello utente |
| ~~i **pseudo-elementi**~~ | **CHIUSA il 17/09 (giro 376)** con `tools/gate/sonda_pseudo.mjs`: 34 848 pseudo-elementi su 51 pagine × 4, di cui **5 319 dipingono**. Le 14 tinte che dipingono hanno **tutte** un token, e tre non compaiono mai sugli elementi: `#FF0000` (badge), `#222427` (`progress/divider-color`), `#ADB5BD` (`form-range/muted`) — **zero fuori palette** | ⚠ E il selettore che avevo scritto era sbagliato: non `:disabled::-webkit-slider-track` ma `.form-range-track::after` (il pollice, 24×24 r=50px) e `.progress-bar.progress-bar-extra::before` (un filetto 1×16) |
| ~~gli **stati da interazione**~~ | **CHIUSA il 18/09 (giro 377)** con `tools/gate/sonda_stati_censimento.mjs`: 621 regole d'interazione dichiarate dai quattro fogli INCLUSI, 224 esercitate da almeno una delle 51 pagine, **139 con un effetto misurato**. `#4270E4` è l'hover di tutto il kit (non solo di slick) e ha due token; il repertorio degli stati è **chiuso e piccolo** (v. `CLAUDE.md`, «Gli stati d'interazione») | ⚠ E ne sono usciti due colori **fuori palette** che nessun censimento a riposo poteva vedere: `#204D74` e `#122B40` su `.btn:active:focus`, 980 bottoni su 51 pagine — difetto del KIT, `CENSIMENTO.md` §44 |

**La terza riga — i GRADIENTI — misurata il 18/09** (`tools/gate/sonda_gradienti.mjs`, 51 pagine × 4 larghezze, **zero saltate**, dati in `scratchpad/gradienti/`): **14 firme, 139 occorrenze, 127 dipingono**. La sonda legge `background-image` (più `mask-image` e i due pseudo), estrae le funzioni `*-gradient(` contando le parentesi — stessa lezione del selettore CSS e della tupla dell'alfa — e scarta le `url()`, che non sono gradienti.

**E il risultato rovescia la premessa: i 14 `color/gradient/*` non descrivono nessuno dei 14 gradienti che il kit rende.** Le sette famiglie `.bg-color-custom-0N` **non sono gradienti CSS**: sono `background-image: url(bg-gradient-<da>-<a>.svg)`, cioè **asset SVG** il cui nome di file porta i due stop — ed è dal nome del file che i token hanno preso il proprio. Una sonda sui gradienti non li vede per costruzione, e **non è un buco**: sono immagini.

| classe | regola CSS | markup | asset |
|---|---|---:|---|
| `bg-color-custom-01` | sì | 3 | sì |
| `-02` | sì | 2 | sì |
| `-03` | sì | **0** | sì |
| `-04` | sì | 1 | sì |
| `-05` | sì | 2 | sì |
| `-06` | sì | **0** | sì |
| **`-07`** | **no** | **0** | **no** |

Da cui due code, e sono in §106. Le 14 firme rese, invece, sono coperte: gli stop sono `#0047BB`, `#EEDC00`, `#DAC900`, `#E2E2E6`, `#F3F3F3`, `#F2F8FF` e il bianco — **tutti già token** — più i due grigi di `dragging-upload` (`#EEF0FF`, `#F6F6F6`) che questa stessa voce elencava già fra i fuori-palette, e il segnaposto di `landing`/`premium` (`CENSIMENTO.md` §45). L'anello utente si legge per intero, nelle sue due varianti: `conic-gradient(#0047BB 0→75%, #DAC900 75,2→100%)` su navbar e `#E2E2E6` altrove, **esattamente come `CLAUDE.md` lo descrive**.

> **Un censimento che chiude un perimetro può non trovare nessun difetto e valere lo stesso**: qui il dato non è una tinta fuori palette (zero), è che **una famiglia di token descrive una cosa diversa da quella che il suo nome promette**. Il join sui valori non poteva vederlo — cercava i colori dei token nel DOM e li trovava dentro un `<svg>`, dove nessuna sonda sugli elementi guarda.

## §104 — ⚪ I sei pseudo-elementi che dipingono e non hanno una famiglia (17/09) — ⚪ dichiarata (triage 25/09)

> ⚪ **Triage del 25/09 (giro 422)**: il lavoro lo autorizza il componente, e cinque pseudo su sei non ne hanno uno; il line-clamp è deciso dall'utente il 18/09 (CENSIMENTO §46).

Dal censimento del giro 376 (`tools/gate/sonda_pseudo.mjs`, 51 pagine × 4 larghezze, dati in
`scratchpad/pseudo/`). Delle 24 famiglie che il kit disegna con `::before`/`::after`, diciotto le
porta già un component set — verificate le tre più grosse coi numeri (`box-message-frame` ha il
frame `icon (::before)` 50/66 con `topLeftRadius: 8`; `list` family=check ha il disco `#EEDC00`;
`.tab-line` è `1140 × 1,01` `#C6C6C9`). Queste sei **non hanno nessuna famiglia**, e stanno tutte
su una o due pagine:

| che cos'è | selettore | misura | occ · pagine |
|---|---|---|---:|
| il contorno di selezione del box | `div.box-wrap::before` | bordo **2px `#0047BB`**, r=8, alla scatola del box | 4 · 1 |
| i puntini di troncamento | `p.line-clamp::before` + `::after` | `"..."` su fondo bianco 13,23×24, e una maschera bianca 16×16 che lo stacca dal testo | 120 · 3 |
| il pollice dello slider | `div.form-range-track::after` | 24×24 `#ADB5BD` r=50px (token `form-range/muted`, §100 lo cita per il raggio 6,4) | 4 · 1 |
| il velo bianco dei layer | `div#layer-0N::before` | 800×892 `#FFFFFF` | 3 · 1 |
| lo spaziatore dei decimali | `.input-group-addon-decimals` | `border-left: 1rem solid #fff` (`core.css:5222`) — **un bordo usato come vuoto**, non uno spessore | 12 · 1 |
| la sfumatura di scorrimento | `div.slick-scroll-filter::after` | 40×35, immagine | 3 · 1 |

**Perché è ⚪ e non 🟡**: nessuna di queste sei è un difetto di resa del file — sono pezzi che il
file non modella *affatto*, e per cinque su sei il componente che le ospiterebbe non c'è. La voce
esiste perché un censimento futuro le ritroverà, e deve trovare anche la popolazione: *il lavoro lo
autorizza il componente, non il pseudo-elemento.*

### ✅ Il `line-clamp`, misurato il 18/09 (giro 382) — e `maxLines` NON è il carrier fedele

La voce diceva «in Figma si modella con `maxLines`». Il file **lo fa già** (14 TEXT su `Display` e `Content sections` con `maxLines` 2 o 3), e il modello è un'altra cosa dal kit — due differenze, tutt'e due misurate:

1. **il kit non clampa per RIGHE, clampa per ALTEZZA**: `.line-clamp` è `overflow: hidden` più `max-height` in rem (`1.5rem` · `3rem` · `4.5rem`…, `core.css:449-512`), e i `...` sono un `::before` **in posizione assoluta a `right: 0; bottom: 0`** su fondo bianco, con un `::after` bianco 16×16 che lo stacca dal testo. Figma con `maxLines` mette i puntini **in linea** dove tronca; il kit li appoggia **all'angolo**, e siccome il testo è `text-align: justify` l'ultima riga finisce dove capita: i due esiti coincidono solo per caso;
2. ⚠ **il kit mostra i `...` anche quando NON tronca**, perché il `::before` non ha condizione. Misurato su 51 pagine × 4 larghezze (`scratchpad/clamp/clamp.mjs`): **60 elementi `.line-clamp`, 13 troncati e 47 no** — e i puntini dipingono su tutti e 60. Il conto torna col censimento dei pseudo, che ne contava 120: sono 60 elementi × due pseudo.

**Da cui la decisione, che è dell'utente** (`CENSIMENTO.md` §46): il file oggi rende **meglio** del kit in 47 casi su 60, e riprodurre la resa alla lettera vorrebbe dire disegnare dei puntini di troncamento su un testo intero. È la stessa forma di §106-c: *la fedeltà alla resa è il criterio finché la resa è una decisione; quando è un difetto, la fedeltà lo copia.*

⚠ **E il `.input-group-addon-decimals` va rifiutato per CATEGORIA**, come i triangoli da 50 e 100
del censimento degli spessori: `border-left: 1rem solid #fff` non è un tratto, è un vuoto. In
Figma è un `itemSpacing` o un padding, mai uno `stroke`. È la terza categoria di bordo-non-bordo
che questo kit usa, e adesso sono nominate tutte e tre.

## ~~§105~~ — CHIUSA il 18/09 (giro 380): la tavola `States` è su Foundations, e l'uscita 3 è la scelta dell'utente

**Decisione dell'utente (18/09): uscita 3 — una tavola in Foundations.** Non un asse `state` sulle famiglie interattive, che avrebbe moltiplicato per quattro le varianti delle famiglie con più consumatori del file; non il silenzio, che il prossimo censimento avrebbe letto come un buco. La sezione `States` (`22803:66`, 1320×1764) sta fra `Elevation` e `Motion`, costruita **clonando `Stroke`** perché ereditasse stili, legami e cartiglio, e porta quattro blocchi: *come si progetta uno stato* (cinque regole), *il repertorio* (cinque campioni legati ai token vivi), *gli scambi d'asset* (i due casi in cui a cambiare è il FILE), *che cosa NON c'è* (le 397 regole che nessuno aggancia, il ring che scompare su `:active:focus`, il perimetro della misura).

I cinque campioni non sono letterali: `color/accessibility/border/focus` + `stroke/focus-ring` come tratto 3px INSIDE, `color/interaction/default/border/hover` (due volte), `.../pressed`, `.../enabled`. È la regola del 04/09 applicata a una tavola: *dove non c'è un campione da cui rigenerare, l'unica difesa è il join* — qui il campione c'è, quindi la tavola non può divergere senza che qualcuno tocchi il legame.

> ⚠ **L'unico difetto uscito dal giro lo ha trovato lo SCREENSHOT, e nessuna API poteva vederlo**: dodici testi scrivevano le vocali accentate come vocale + apostrofo (`e’`, `Puo’`, `piu’`, `perche’`, `c’e’`), che è l'abitudine con cui questo repo scrive i propri `.md` e che **non attraversa il confine**: in un file di lavoro è una comodità, su una tavola di documentazione è prosa sbagliata. La geometria era esatta, gli stili intatti, il cancello verde. *Una tavola si giudica leggendola, e leggerla vuol dire guardarla.* Corretti tutti e dodici a stile intatto (`textStyleId` non vuoto su 45 TEXT su 45) e altezza invariata (1764).

Restano fuori, dichiarati nella tavola stessa: gli stati che chiedono un gesto composto e i gradienti (si leggono da `background-image`, non da `background-color`).

Testo originale della voce:

### §105 — Gli stati d'interazione: il file non li modella, e ora si sa quanto costerebbe (18/09)

Dal censimento del giro 377 (`tools/gate/sonda_stati_censimento.mjs`, dati in
`scratchpad/stati/`). **È una decisione, non un difetto**: la library non ha nessun asse di stato
(`state=hover|focus|pressed`) su nessuna famiglia, e finora non è mai stata posta la domanda
perché il ciclo per schermata misura il kit a riposo — le 204 bande non hanno stati.

**Il repertorio è chiuso e più piccolo di quanto sembri.** 621 regole dichiarate dai fogli
inclusi, 224 esercitate, 139 con un effetto misurato — ma i campi che cambiano sono **601 e non
1 981**: il 70% erano `currentColor` che segue il colore, o un `::before` che eredita. Quello che
il kit decide davvero, in tutto:

| stato | che cosa cambia | regole |
|---|---|---:|
| **focus** | `outline: 3px solid #E47701` (l'unico anello del kit) | 52 |
| **hover** su link | `text-decoration: underline`, e il colore a `#4270E4` | 15 + 6 |
| **hover** su bottone pieno | fondo `#FFFFFF → #4270E4`, testo a bianco, bordo che segue | 10 |
| **active** su bottone | fondo e bordo a `#00297A` | 10 |
| **focus** su campo | `border-bottom` 1 → 2px e `#909194 → #0047BB` | 7 |
| **hover** su lista file | scambio dell'ASSET: `076a-description-m` → `-primary33` | 5 |
| **hover** su voce di drilldown | scambio di FORMA: `navigate-next` → `arrow-forward` | 1 |

Tre colori e un anello, cioè **quattro decisioni** che hanno già tutte un token
(`color/interaction/default/border/hover` = `#4270E4`, `.../pressed` = `#00297A`,
`color/accessibility/border/focus` = `#E47701`, `stroke/focus-ring` = 3).

**Che cosa serve per chiudere**: una decisione di chi disegna la libreria, e le tre uscite sono
diverse di costo.
1. **Niente** — il file resta a riposo e lo dichiara: è la scelta implicita di oggi, e diventa
   difendibile solo se scritta (regola §7, o il prossimo censimento la legge come un buco).
2. **Un asse `state` sulle famiglie interattive** (`link`, i sei `button-*`, `text-field`,
   `list-file`, `tab`, `drilldown-item`): moltiplica le varianti per quattro sulle famiglie con
   più consumatori del file, e va contro «la variante è l'ULTIMO carrier».
3. **Una tavola di Foundations che documenta i quattro valori e i loro portatori**, senza
   toccare le famiglie. È l'uscita che costa meno e dice la stessa cosa: gli stati sono una
   regola del sistema (*un anello, tre colori*), non una proprietà di ogni componente.

La 3 è quella che questo file sceglierebbe se dovesse scegliere da sé — ma non gli tocca: le
Foundations sono una tavola, e che cosa ci va lo decide l'utente (direttiva del 26/08).

⚠ **Il ring ha un caso in cui SCOMPARE, e quello non è una decisione di modello ma un difetto del
kit**: `.btn:active:focus` porta `outline-color: transparent`. È `CENSIMENTO.md` §44, e va
segnalato kit-side prima di qualunque scelta qui, perché decide che cosa una tavola dovrebbe
documentare.


## §106 — 🟡 I gradienti del kit sono di DUE specie, e i token ne descrivono una sola (18/09) — ✅ chiusa (triage 25/09)

> ✅ **Triage del 25/09 (giro 422)**: a rinominato il 18/09, c deciso il 24/09; b e d dichiarate.

Dal censimento del giro 381 (`tools/gate/sonda_gradienti.mjs`, 51 pagine × 4 larghezze, zero
saltate, dati in `scratchpad/gradienti/`). La riga che restava aperta di §103-d è misurata: **14
firme, 139 occorrenze, 127 dipingono**. Nessuna tinta fuori palette. Quello che è uscito è un'altra
cosa — **la famiglia `color/gradient/*` non descrive i gradienti CSS del kit**, ma sette *asset SVG*
il cui nome di file porta i due stop (`bg-gradient-<da>-<a>.svg`).

### §106-a — ✅ Il settimo non era orfano, era mal chiamato — RINOMINATO il 18/09

`bg-color-custom-07` è l'unico della serie **senza regola CSS e senza asset in `core/img/bg/`**, e
sembrava la coppia da cancellare come i due `premium` di §103-a. Il censimento sui quattro carrier
dice l'opposto: alias fra variabili **0**, legami da stile **0** su 132, e `node.boundVariables`
**24 hit su 36 373 nodi** — cioè **12 nodi × 2 stop**, fra `hero-homepage-slide` (building block) e
`hero-homepage`. L'ancora c'è, e sta dove nessun grep di classi guarda: un `background-image`
**inline** in `includes-da/object/content-hero-00.html:26`, che punta a
`publisher/img/prodotto/postemobile/bg-gradient-7f00d9-580097.svg`.

La prova che il modello è giusto sta negli **offset**: l'SVG dichiara `14%` e `91%`, e i dodici
fill di Figma portano esattamente `14%` e `91%`. A essere falso era solo il **nome**, che prometteva
una classe `.bg-color-custom-07` inesistente. Rinominati in `color/gradient/hero-homepage-slide/
{from,to}`, con l'ancora scritta nella descrizione — erano anche gli unici due token di gradiente
**senza descrizione**, che è il modo in cui un nome falso sopravvive.

> ⚠ **«Nessuna classe, nessun asset, nessun markup» sono tre predicati sul KIT, e nessuno dei tre
> guarda dove la cosa vive davvero.** La serie si chiama `bg-color-custom-0N` perché sei fratelli
> vengono da una classe; il settimo viene da un `style` inline in un include, e porta il nome della
> famiglia per analogia. *Un nome dato per analogia è una didascalia, e la didascalia è l'unica
> cosa che nessuna misura verifica* — la stessa riga di `CLAUDE.md` sugli undici `// component=`
> stantii, vista sulle variabili.

### §106-b — ⚪ Due classi vive che nessun markup usa, dichiarate — ⚪ dichiarata (triage 25/09)

> ⚪ **Triage del 25/09 (giro 422)**: difetto del kit, già in CENSIMENTO; gli stili demo 03/06 sono cancellati (giro 413).

`.bg-color-custom-03` e `.bg-color-custom-06` hanno **regola CSS e asset**, e **zero occorrenze**
nel markup. È la classe di difetto già registrata in `CENSIMENTO.md` (`segments-*`,
`ctrl-btn-*`, `content-navbar-premium`): una regola viva che nessuno attiva. I quattro token
restano — l'asset c'è, la regola c'è, una pagina nuova può usarla — ma la popolazione va scritta,
o il prossimo censimento delle orfane li propone per la cancellazione e la risposta sarà di nuovo
questa.

| classe | regola | markup | asset |
|---|---|---:|---|
| `-01` · `-02` · `-04` · `-05` | sì | 3 · 2 · 1 · 2 | sì |
| `-03` · `-06` | sì | **0** | sì |

### ~~§106-c~~ — Il gradiente segnaposto di `landing`/`premium`: ✅ decisa il 24/09 — **(a) tenuto, dichiarato**

✅ Decisione dell'utente: resta finché il kit non risponde (`CENSIMENTO.md` §45). Gli 8 nodi (`landing` e `premium` ×
quattro bande) si chiamavano «SEGNAPOSTO: …», cioè il vocabolario di un difetto aperto contro la regola §7: rinominati
`content-multiwrap · gradiente inline del kit, tenuto di proposito (decisione 24/09, CENSIMENTO §45)`.


`CENSIMENTO.md` §45. Le due pagine portano la fascia `mode-dark` con uno `style` inline che è
l'output di un generatore (`#020024 → #79096F` con alfa `0.7819328414959734` → `#C900FF`), e le due
istanze Figma di `content-multiwrap` portano quel `GRADIENT_LINEAR` **letterale**. È fedeltà alla
resa, ed è la cosa giusta per default — ma il risultato è che nel design system c'è un gradiente
che nessuno ha deciso.

**Decisione che serve** (dell'utente, non di questo file): **(a)** tenerlo finché il kit non
risponde, dichiarandolo nel nome del nodo perché il prossimo censimento non lo «corregga» (regola
§7); **(b)** sostituirlo con un fondo scuro del sistema e dichiarare la divergenza. Il costo è lo
stesso — due istanze — e cambia solo quale dei due difetti resta nominato.

### §106-d — ⚪ Il perimetro che resta, dichiarato — ⚪ dichiarata (triage 25/09)

> ⚪ **Triage del 25/09 (giro 422)**: limite dello strumento, già dichiarato.

Un censimento dei gradienti **non vede** i gradienti dentro un `<svg>`: i sei
`bg-gradient-*.svg`, i `bg-poste-*.svg` (`#F4F8FF → #FFFFFF`) e lo sprite delle icone stanno fuori
dalla portata di `getComputedStyle`, esattamente come gli `stroke-width="1.5"` del censimento
degli spessori. *È la stessa frase, la terza volta: il perimetro di una sonda non è quante pagine
guarda, è la classe di nodo che sa descrivere.*


## §107 — ✅ Il ciclo per schermata è a Σ 0 su 204 bande su 204 (18/09, giro 381)

Il join completo — `kit-altezze.tsv` ri-misurato oggi × `grezzo/parti/p*.txt` rigenerato oggi,
chiavi normalizzate come fa `monta_altezze.py` (`capo.split(' · ')[0]` più i tre alias) — dà
**204 righe confrontabili su 204, zero senza riscontro**. È la prima volta che questo numero esiste
per intero: prima il confronto girava su 76 righe, perché una chiave che non combacia **sparisce
dal join senza errore**.

| | righe |
|---|---:|
| entro **0,5 px** | **181** |
| fra 0,5 e 2 px | **15** |
| ~~oltre~~ → **tagli dichiarati** (`menu`, `menu-detail`, 4 bande ciascuna) | 8 |
| difetti veri | **0** |

Le otto righe grosse sono le due schermate **tagliate di proposito** (decisione dell'utente,
26/08: il drilldown copre fino al fondo del viewport, e il frame è `FIXED` + `clipsContent`) —
`−1525` a xs, `−955` a md, `−700` a lg, `−615` a sm, identiche fra `menu` e `menu-detail`, che è
la firma di un taglio e non di un difetto.

Le quindici sotto i 2 px hanno tutte una **causa dichiarata**, ed è la tolleranza della
conversione che `CLAUDE.md` descrive in tre punti: `vol-01` porta **−0,9063** *identico alle
quattro bande* (= −58/64), `conti` e `carte` **−0,5156** su sette righe (= −33/64), e i due residui
di `login` e `assistenza-home` valgono ±1. *Un delta costante su quattro bande non è un difetto di
una banda: è un numero che cade sulla griglia di 1/64 px del browser da una parte e sul float32 di
Figma dall'altra* — ed è esattamente il caso in cui la direttiva dell'08/08 autorizza a smettere di
correggere, avendo però **nominato** il residuo.

> **Questa voce è il contro-esempio della prima riga di `RESIDUI.md`.** La sezione «🔴 Resa — la
> misura c'è, si esegue» elencava lavori veri; il join dice che di quei lavori **non ne resta
> nessuno sopra i 2 px**. Non perché siano stati chiusi tutti in questo giro, ma perché **le voci
> non si chiudono da sole quando il lavoro finisce**: si chiudono quando qualcuno ri-misura. *Il
> costo di un residuo non è il lavoro che descrive: è il lavoro che descrive e che non c'è più.*

---

## §108 — ✅ Le due domande dei commenti aperti: CHIUSE (18/09, giri 387 e 390)

Due dei cinque thread aperti dell'utente erano domande senza risposta. Misurate entrambe, con esiti
opposti: una era già fatta, l'altra ha tirato fuori due difetti che nessuno aveva chiesto.

### (a) ✅ `Tables & figures` — *«immagino che pure questa diventi un bb»* (`1931098380`)

**È già così, per undici famiglie su tredici.** Tier letto **per blocco** di documentazione (cartiglio
e set nello stesso blocco, che è il solo modo di appaiarli senza affidarsi all'ordine di camminata):

| tier | n | famiglie |
|---|---:|---|
| **BUILDING BLOCK** | **11** | `table`, `table-row`, `table-row_anagrafica`, `table-row_anagrafica-trasposta`, `table-row_pacchetti`, `table-row_pianeti`, `table-row_poster`, `table-row-bordered`, `table-row-cap`, `table-figcaption`, `table-caption` |
| **COMPONENT** | 2 | `table-responsive-viewport`, `figure-table` |

E la partizione è quella giusta secondo il criterio «lo usa l'utente?»: si compone il **contenitore**
(la figura, o il viewport che scrolla) e la tabella nuda va nello **slot**. *Niente da fare: la
risposta al commento è un censimento, non un lavoro.*

### (b) 🟡 Lo `Scrim` — *«li separerei e li renderei atom di modal, offcanvas…»* (`1932106015`)

**Il tier è già quello**: `.scrim` porta il punto come primo carattere, la pill dice `ATOM`, e i due
contesti sono già i due valori di un asse — `type=offcanvas` e `type=modal`. Separarlo in due set
duplicherebbe l'anatomia per togliere un asse che porta una scelta **per istanza**, che è esattamente
il caso in cui la variante è il carrier giusto (regola §4).

Ma misurandolo sono usciti **due difetti che il commento non chiedeva**:

| | misura |
|---|---|
| `type=modal` | fill `#000000`, `opacity 0.5` → **esatto**: è `.modal-backdrop.in` di Bootstrap (`bootstrap.css:5901` e `:5914`), incluso da `head-tag.html` |
| | ⚠ **zero consumatori**, e il set `modal` contiene **solo** `dialog`: in Figma un modale rende **senza il suo velo** |
| `type=offcanvas` | fill `#1a1c1e`, `opacity 0.5`, **16 consumatori** |
| | ⚠ **senza ancora**: in `core.css` non c'è nessun velo `rgba` a quel colore — il `#000000` di Bootstrap è l'unico velo dichiarato dal kit |

E nelle otto bande di `menu` / `menu-detail` — dove il velo del drilldown starebbe — di scrim non ce
n'è **nessuno** (368 nodi camminati).

> **Un commento che propone una ristrutturazione va misurato sul tier E sulla resa, perché le due
> risposte possono divergere.** Qui il tier era già a posto e la resa no: il modale non ha il velo, e
> il velo che esiste porta un colore che il kit non dichiara. *La domanda giusta non era «di chi è
> questo atomo», era «chi lo accende».*

**Che cosa serve per chiudere**: (1) misurare dove stanno i 16 consumatori di `type=offcanvas` — il
conto viene da `getInstancesAsync`, che questo file dichiara inaffidabile nei due versi, quindi va
rifatto camminando; (2) trovare l'ancora del `#1a1c1e` (o portarlo a `#000000`); (3) decidere se il
velo entra in `modal` come parte, che è la lettura utile del commento.

### ⚠ CHIUSA il 18/09 (giro 390), e DUE delle tre cose che avevo scritto erano sbagliate

**(1) I 16 consumatori ci sono, e sono i drawer.** Contati camminando (non con `getInstancesAsync`):
**16 istanze di `type=offcanvas`, tutte su `Pages`**, dentro i frame `drawer assistenza`,
`drawer bacheca` e sorelle — quattro drawer × quattro bande. Uso corretto.

**(2) ⚠ L'ancora del `#1a1c1e` ESISTE, e «senza ancora» era mio.** È **`#overlay`**,
`core.css:12121-12131`:

```css
#overlay { position: fixed; top:0; right:0; bottom:0; left:0; z-index: 1040;
           background-color: #1a1c1e; opacity: 0.5; width: 100vw; height: 100vh; }
```

ed è **codice vivo**: `overlayCreate()` (`utilita.js:420`) appende al body un div con `id`/`class`
`overlay`, `offcanvasToggle()` lo accende (`utilita.js:576`) e `start-script.js:439` lo aggancia a
`.offcanvas-toggle`.

> ⚠⚠ **Avevo cercato `rgba(...)` e il kit scrive il velo come TINTA PIENA più `opacity` su una riga
> a parte.** È la gemella esatta del `background-color: red` scritto col nome: *un grep su una
> notazione non vede l'altra, e risponde «non c'è» invece di «non so»*. Il costo era una voce che
> accusava il file di un valore inventato, quando il valore è il kit.

**(3) ⚠ Il modale NON rende senza velo: lo dipinge da sé, e anche questo era mio.** Tutte e **dieci**
le varianti di `modal` portano sul **proprio fondo** `#000000` al 50% — misurato 10 su 10, larghezze
732 · 768 · 992 · 1200. `type=modal` ha zero consumatori **perché la decisione ha due portatori**, non
perché manchi.

> **Un'istanza che non c'è e un valore dipinto sul genitore rendono identici, e solo il secondo
> predicato li distingue.** Avevo contato i consumatori dell'atomo e concluso sulla RESA: due domande
> diverse. *Il predicato che risponde alla seconda non è «chi istanzia questo», è «chi dipinge
> questo».*

**E il TERZO velo del kit il file lo modella già**: `#content-menu` (`core.css:12135`),
`rgba(0,0,0,0.5)` per il drilldown. Le **8** bande di `menu` e `menu-detail` lo portano come frame
dipinto — `#000000` al 50%, 414 · 768 · 1024 · 1334 — col **nome della classe del kit**. Nessun difetto.

**Che cosa resta, ed è una dichiarazione non un lavoro**: la duplicazione del velo modale è
**consapevole** — la resa è identica, la forma dipinta costa un nodo in meno, e *la resa vince sul
tier* (direttiva 10/09). Scritta nelle descrizioni di **tutt'e due** i set, perché è lì che il
prossimo censimento guarda: `.scrim` dice che `type=modal` non va cancellato (nel kit
`.modal-backdrop` è un elemento suo, quindi l'ancora c'è) e che chi vuole un portatore solo deve far
usare la variante a `modal`; `modal` dice che il fondo è dipinto di proposito e che le dieci varianti
non si ri-puntano senza decidere prima quale portatore resta.

---

## §109 — ~~L'unione dei tre `box-message`~~ — CHIUSA il 18/09 su decisione dell'utente: *«lascialo stare così, andiamo oltre»*

**Chiusa, non parcheggiata, e la differenza conta: non c'è niente in attesa.** Le tre uscite
(A · B · C) sono state misurate e messe all'utente sul thread Figma `1931036148`; la risposta è
stata di lasciare i tre set come sono. Quindi il `medium` resta a **24 varianti** e la tassonomia
resta divergente dal kit **di proposito** — una divergenza *decisa*, con la misura in fondo a
questa voce e la ragione in chiaro: il kit concatena `box-messages` + `box-messages-medium` +
`box-danger` sullo stesso elemento, quindi tre set sono la divergenza, e il costo di migrare i
consumatori è stato giudicato più alto del guadagno. Un censimento che ritrova «tre set dove il
kit ha una classe» deve leggere questa riga e **fermarsi**; se un giorno la decisione cambia, si
riapre come voce nuova, non si riesuma questa.

Restano validi e utili i due fatti misurati qui, che valgono fuori da questa voce: il rapporto non ha
un carrier per modo (`layoutGrow` non è legabile) e `.box-message-default-small-icon` porta i valori
di `state` in un vocabolario diverso dai fratelli — quello **sì** è un difetto aperto, e sta in §110.

Misure originali della voce:

### §109 — L'unione dei tre `box-message`: il kit la chiede, e una metà del piano NON è raggiungibile

Nasce dal commento `1931036148` e dal **«fallo»** dell'utente, e dalla scelta fra le due forme del
17/09: l'utente ha scelto l'**unione pulita a 12 varianti** (sciogliere prima l'asse `breakpoint` del
medium, poi unire). Ri-censendo prima di eseguire, la misura **conferma la prima metà e falsifica la
seconda**.

### Il kit chiede l'unione, e questo ribalta la mia raccomandazione del 17/09

Il 17/09 avevo propeso per **non** unire. Sbagliato, e per la ragione che questo file dichiara non
negoziabile: avevo pesato il costo di migrazione contro l'ancora. Il kit modella **una classe sola
con due modificatori concatenati sullo stesso elemento**:

```html
class="box-advice box-messages box-danger box-messages-medium"
```

e il CSS li concatena col punto — `.box-messages.box-messages-small`, `.box-messages.box-danger`
(`core.css:11333`, `:11379`). Cioè **size e state sono due modificatori della stessa classe base**:
tre set separati *sono* la divergenza, e la fedeltà batte il costo di migrazione.

### Prima metà: RAGGIUNGIBILE — `medium` da 24 a 12 varianti

`box-message-default-medium` ha `state` × `breakpoint`(xs/sm/md) × `has-CTA` = 24 varianti. Misurando
la firma a tutti gli altri assi fissi:

| gruppo | bande | firme distinte (esclusa la larghezza) |
|---|---|---:|
| `has-CTA=true` | 126 · 98 · 86 | **3** |
| `has-CTA=false` | 74 · 74 · 74 | 2 |

E le due firme del `has-CTA=false` **non sono un difetto né una differenza**: a xs la riga
`Txt + CTA` è `VERTICAL`, a sm e md è `HORIZONTAL + WRAP` — con **un figlio solo** rendono identiche.
Cioè su quella metà l'asse `breakpoint` **non porta niente**.

Da cui: `has-CTA` diventa un **BOOLEAN** (presenza → booleano, la regola del 31/07) e le varianti
passano da 24 a **12**. Verificato che sia equivalente: a xs spegnere il bottone dà esattamente la
variante `false`; a sm/md spegnere la colonna del bottone lascia la colonna del testo unica figlia
`FILL`, che prende i 940 pieni — identico al `false` di oggi, dove il `txt` è figlio diretto a 940.

### Seconda metà: NON raggiungibile — la differenza fra bande è un RAPPORTO

Con `has-CTA=true` l'asse `breakpoint` porta **le larghezze delle colonne**, e il kit lo dichiara
nel markup (`includes-da/object/pills-light-genericform-message.html:178` e `:209`), copia compresa:

```html
<div class="col-xs-12 col-sm-8  col-md-9  pt-2">        <!-- testo -->
<div class="col-xs-12 col-sm-4  col-md-3  text-sm-right"> <!-- bottone -->
```

In Figma quel rapporto è portato da **`layoutGrow`** — misurato: sm `2/1`, md `3/1`, cioè esattamente
8/4 e 9/3 — e **`layoutGrow` non si può legare a una variabile**:

```
a.setBoundVariable('layoutGrow', v)  →  SOLLEVA: Unknown field: 'layoutGrow'
a.setBoundVariable('minWidth',   v)  →  ACCETTATO
```

> ⚠⚠ **Un rapporto non ha un carrier per modo, e `minWidth` non lo sostituisce perché è un
> ASSOLUTO.** `layoutGrow` dà 8/4 esatto a **qualunque** larghezza — che è ciò che serve, perché il
> box segue la colonna che lo ospita e non è 940 in tutte le pagine. Sostituirlo con `minWidth` per
> modo scriverebbe pixel dove il kit dichiara una frazione: giusto nella vetrina, sbagliato in
> pagina. *Quando la quantità responsive è una proporzione e non una misura, l'asse variante è il
> solo carrier che Figma ha* — ed è l'eccezione alla regola «la variante è l'ultimo carrier».

Conseguenza diretta: in un set unico, `size=large` e `size=small` dovrebbero dichiarare un valore
per `breakpoint` che per loro non esiste. Le tre uscite, e nessuna è quella approvata:

| | forma | varianti | costo |
|---|---|---:|---|
| **A** | i tre set restano; `medium` 24 → 12 | **20** in tutto | nessun valore inventato, nessuna property fusa — ma divergente dal kit sulla tassonomia |
| **B** | un set, `size × state × breakpoint` con `breakpoint=all` su large e small | 20 | un valore d'asse che il kit non ha, e i 4 slot di large + il TEXT di small + il BOOLEAN esposti su **ogni** variante |
| **C** | un set `size × state` (12) e la riga del medium estratta in un building block col proprio asse `breakpoint` | 12 + 3 | fedele e pulito, ma la banda la deve impostare **chi compone**, contro il criterio del plug&play (11/09) |

**Non eseguita**: la scelta dell'utente era la forma a 12 varianti, che la misura dice irraggiungibile
senza pagare una delle tre voci di cui sopra. La prima metà (A) è buona in sé ed è il prerequisito di
qualunque unione, ma è anche una migrazione: 28 consumatori del `medium`, e togliere un asse VARIANT
vuol dire cancellare 12 varianti e ri-puntare le istanze che le usavano (`swapComponent` + booleano),
non una rinomina.

⚠ E il censimento ha trovato un **quarto** set nello stesso blocco che la mia risposta del 17/09 non
nominava: `.box-message-default-small-icon` (ATOM, 4 varianti) — con i valori di `state` scritti in
un **altro vocabolario**: `state=error small` invece di `danger`, e così per gli altri tre. È
incoerenza fra fratelli della stessa famiglia, e va sanata **prima** di qualunque unione, perché un
`combineAsVariants` su vocabolari diversi moltiplica i valori d'asse invece di fonderli.

---

## ~~§110~~ — CHIUSA il 18/09 (giro 389): vocabolario allineato ai fratelli, cancello identico 4/4

Rinominati i quattro valori dell'asse `state` — `error small → danger`, `warning small → warning`,
`success small → success`, `info small → info` — e **gli id delle quattro varianti non sono cambiati**
(verificato nella stessa passata), che è ciò che rende sicura la rinomina di un valore d'asse.

Allineato il **solo lettore**, `code-connect/feedback/atom-message-state.figma.ts`: tre mappe di enum
(classe del quadratino, id dello sprite, `<title>` accessibile) più il commento, dove la nota
«DIVERGENZE punto 1» passa da *«i nomi delle varianti contengono la taglia»* a metà risolta — il
vocabolario è sanato, ma la taglia resta cablata nel **nome del set** invece di essere un asse `size`,
e quella metà resta scritta lì.

> ⚠ **Il gate degli enum ha continuato a dare rosso dopo la correzione, e aveva ragione: legge una
> FOTOGRAFIA.** `check_template_enums.mjs` confronta i template con `scratchpad/component-props-ricco.json`,
> e il rosso diceva `VARIANTI VIVE NON MAPPATE: success small…` più `CHIAVI MORTE: success, warning,
> danger` — cioè accusava **esattamente il lavoro appena fatto**. Rigenerato dalla REST
> (`node tools/dump_component_props_rest.mjs`, 343 bersagli risolti su 348), il gate è tornato verde.
> *Aggiornare a mano la riga del vecchio dump — che è quello che ho provato per primo — non basta:
> la fotografia che il gate legge non è quella, e correggerne una copia sbagliata lascia il rosso
> dove era.*

**Cancelli**: enum **184 template, zero drift**; varianti **PROBLEMI 0**; nomi **PROBLEMI 0**
(«ogni `// component=` è un nome di set vivo»); `npx tsc --noEmit` pulito; altezze **identiche 4/4**
(1451243761 · 3716707128 · 1553767267 · 3976820568).

⚠ **Trovato di passaggio, e non è questa voce**: camminando `Feedback` e `Pages` l'atomo risulta a
**zero consumatori** — nessun set della famiglia lo istanzia, e i box large e medium si ricostruiscono
l'icona da soli, che è la seconda metà della nota del template. Aperto come §111.

Testo originale della voce:

### §110 — `.box-message-default-small-icon` porta `state` in un vocabolario diverso dai fratelli — ✅ chiusa (vocabolario sanato; la taglia nel nome resta con §109)

Estratta da §109, che è parcheggiata: questo invece resta aperto e non dipende da nessuna decisione
sull'unione.

Nel blocco `Messages` (page `Feedback`) convivono quattro set della stessa famiglia, e tre su quattro
scrivono i valori dell'asse `state` allo stesso modo:

| set | valori di `state` |
|---|---|
| `box-message-default-large` | `danger` · `warning` · `success` · `info` |
| `box-message-default-medium` | `danger` · `warning` · `success` · `info` |
| `box-message-default-small` | `danger` · `warning` · `success` · `info` |
| **`.box-message-default-small-icon`** | **`error small` · `warning small` · `success small` · `info small`** |

Due difetti in uno, e il secondo è quello che conta: il termine (`error` invece di `danger`, e il kit
dice **`box-danger`**) e il **suffisso `small`**, che ripete nel valore d'asse ciò che il nome del set
già dice — cioè la stessa classe di errore del `building-block-` abolito, vista su un valore invece
che su un nome.

> **L'incoerenza fra fratelli non chiede il kit per aprire il caso, e qui il kit arbitra comunque**:
> `core.css:11379` dà `.box-messages.box-danger`, quindi la maggioranza ha ragione e la minoranza è
> il difetto.

⚠ **Perché va sanato anche se l'unione non si fa**: `.box-message-default-small-icon` è il set che il
gate dei nomi trova citato da un `// component=` **stantio** (`.message-state` punta qui), quindi è già
un nodo che due cache nominano male. E un valore d'asse si rinomina **senza** perdere le istanze
(`editComponentProperty` conserva l'id solo per le property non-VARIANT: su un asse VARIANT si
rinomina la **variante**, e rinominare una variante non cambia il suo id).

**Costo**: 4 valori su 4 varianti, più il join dei template Code Connect che li indirizzano. Zero
pixel in gioco.

---

## §111 — ~~L'atomo dell'icona di stato ha ZERO consumatori~~ — CHIUSA il 18/09: ora ne ha quattro, e l'asse `size` non serve

**Fatto**: le quattro varianti di `box-message-default-small` ridisegnavano l'icona in un FRAME a
mano (`atom/message/state`) **pixel per pixel identico** all'atomo — 32×32, padding `4/4/4/4`,
raggio 6,4, stesso fill legato, stessa istanza remota dentro. Sostituito con un'**istanza**
dell'atomo, una per tono, con guardia per nodo sull'altezza: variante **53,6 invariata** su tutte
e quattro, scatola `Icon` 32×32 invariata, cancello a impronte identiche 4/4. L'atomo passa da
**1 consumatore** (la sola vetrina) a **5**.

**E l'uscita (2) — dargli un asse `size` — è falsificata dal kit, non rimandata.** Nel kit le due
taglie non sono due misure dello stesso elemento: sono **due classi diverse sullo stesso posto**,
`icon-small-square icon-square-*` (un quadrato smussato con un fondo di tono, che la library non
ha) e `icon-round icon-round-*` (un'icona tonda, che la library ha e che large e medium prendono
di lì come **istanza remota**). Un asse `size` unirebbe due elementi che il kit tiene distinti, e
non tocca quindi i tre set fratelli né dipende da §109. Scritto nella descrizione del set.

Testo originale della voce:

### §111 — L'atomo dell'icona di stato ha ZERO consumatori, e i box se la ricostruiscono da soli (18/09)

Uscito dal giro 389 misurando §110. `.box-message-default-small-icon` (4 varianti, ora `danger ·
warning · success · info`) **non è istanziato da nessuno**: camminata su `Feedback` e `Pages`, zero.

E la ragione la dice il suo stesso template Code Connect, in una nota che c'era già:

> *«la taglia non è una property: è cablata nel nome del valore \[ora: nel nome del SET]. Nel DLS le
> due taglie sono classi diverse sullo stesso posto — `icon-small-square icon-square-*` per i box
> small e `icon-round icon-round-*` per large e medium. Così com'è, i box large e medium non hanno un
> atomo che li serva e devono ricostruirsi l'icona da soli.»*

Cioè: l'atomo serve **una** delle tre taglie, e quella taglia non lo usa. Nei tre set fratelli l'icona
è un'istanza di un componente **remoto** della library icone (`Error Icon` dentro `box-message-default-medium`),
non di questo atomo.

**Il predicato che decide non è «quante istanze ha» ma «che cosa dovrebbe servire»**: un atomo a zero
consumatori è un candidato alla cancellazione *solo* se il ruolo che descrive è già portato da
qualcun altro. Qui lo è — dalle istanze remote — quindi le due uscite sono:

1. **cancellarlo** (previo censimento sui quattro carrier, direttiva 28/08), e accettare che la
   ricetta del quadratino colorato viva solo nel template Code Connect;
2. **dargli l'asse `size`** (`small` per `icon-small-square`, `round` per `icon-round`) e farlo usare
   da tutti e tre i box, che è la forma che il template chiede e che tolterebbe una ricostruzione a
   mano da large e medium.

La (2) è quella fedele — nel kit è **un posto** con due classi — ma tocca i tre set fratelli, quindi
va decisa insieme a `§109`, che è parcheggiata. Nessun pixel in gioco in nessuna delle due.

## §112 — ✅ Le sette voci che la riscrittura delle descrizioni ha messo allo scoperto (19/09; chiuse nei giri 402-405)

Riscrivere 1087 descrizioni è l'unica cosa che le legge tutte, e ne esce un elenco di cose vere che
stavano scritte **soltanto** là dentro — cioè a un giro di distanza dall'essere cancellate insieme
al testo che le conteneva. Le prime due sono voci aperte vecchie che nessun file tracciava; le altre
cinque sono nuove.

**a. I 162 keyframe di Motion legano il PRIMITIVO invece del semantico.** Lo dichiaravano le sei
`motion/*/easing/*` di `Semantic`: «oggi i keyframe della sezione Motion legano il primitivo invece
di questo semantico: 162 legami su Foundations scavalcano il tier. Ricablarli è voce aperta». In
`RESIDUI.md` non c'era, e nelle descrizioni nuove non c'è più: la scala semantica del movimento
esiste e non la consuma nessuno. Ricablare i 162 legami è un giro a sé, e va fatto sui keyframe,
dove `applyManualKeyframeTrack` scrive per campo.

**✅ CHIUSA il 19/09 (giro 403): non riproducibile, e il numero non descriveva niente di vivo.**
Tre censimenti indipendenti sulle page di libreria (33 229 nodi): `manualKeyframeTracks` **non vuoto
su ZERO nodi**, `reactions` che citano una variabile `motion/*` **ZERO**, `boundVariables` che legano
un `motion/*` — primitivo **o** semantico — **ZERO**. Cioè in questo file non esiste nessuna
animazione legata a un token: le schede di Motion sono disegni statici (le bezier ridisegnate dai
loro quattro numeri), non timeline. I 162 legami stavano scritti in una descrizione, e la
descrizione è sopravvissuta ai nodi. *Il correttivo non è un gate: è che una voce nata da una prosa
si ri-censisce prima di eseguirla, perché la prosa non si aggiorna da sé.* La scala `motion/*` resta
per il criterio §1.3 — una scala si tiene intera, e vale anche a zero consumatori.

**b. `color/neutral/0` è il nero puro, e 1887 vettori d'icona lo legano.** Il kit non ce l'ha: parte
da `#1a1c1e`, e le sue icone sono dipinte così. La descrizione lo diceva («voce aperta in backlog»)
e il backlog non lo conteneva. Le 1887 icone sono istanze di main **remoti**, quindi il ricablaggio
non si fa qui: va chiesto alla library delle icone. Qui resta la voce, e il token resta col suo
avvertimento.

**✅ CHIUSA il 19/09 (giro 404): passata a `SEGNALAZIONE-LIBRARY.md`, e il numero e la categoria
erano sbagliati tutti e due.** Ri-censito su tutte e 13 le page di libreria: i nodi che legano
`color/neutral/0` sono **139**, non 1887, e **non sono icone** — sono **illustrazioni**: 136 vettori
dentro sei asset remoti (`.Asset/Web/Tempo` 96, `.Asset/Persone/Uomo/In piedi` 16, `Risparmia tempo
Copy` 10, `Operazione - Completata - C` 8, `.Asset/Cross/Pavimento` 4, `Carte/Circuiti` 2). Le icone
non ne hanno **nemmeno uno**: il loro colore lo portano i token. Dei tre restanti, uno è il campione
della rampa su Foundations e **due erano correggibili qui** — la freccia `→` del breadcrumb, due
override neri dentro le varianti md e lg di `abstract-funnel`, mentre la main portava già `#1A1C1E`
legato a `Theme/text`. Riportati al token della main. *Il conteggio alto misurava i vettori dentro i
disegni, non i disegni: sei asset da chiedere, non centotrentasei nodi.*

**c. `color/info/*` — dieci semantici con un consumatore a testa, che rifanno i ruoli di
`color/feedback/*`.** Il censimento dei campi (19/09, 20 324 nodi sulle page di libreria) li trova
tutti a `fills: 1`, tranne `info/label/inverted` a 7: cioè vivono sul campione in tavola e quasi
nient'altro, mentre la famiglia `feedback` porta le stesse cinque varianti (accent, error, info,
success, warning) su fondi, bordi, icone ed etichette, con centinaia di consumatori. Non è un
difetto di resa: è **un secondo vocabolario per la stessa domanda**, e va deciso se la famiglia
serve o se i suoi dieci consumatori vanno spostati su `feedback`. Deciderlo chiede il kit, non la
misura in Figma: quali classi rendono un «blocco informativo» che non sia un `.box-messages`.

**✅ FATTO il 19/09 (giro 402)**, e la voce era giusta per **nove** su dieci. I nove hanno un gemello
già mostrato in tavola — e il gemello non si trova per nome, perché in `feedback` il `background` è la
tinta satura e il `surface` quella tenue, mentre in `info` il `background` era la tenue: cancellati
dopo il censimento sui quattro carrier (alias 0, stili 0, property 0, nodi solo il proprio campione).
I **23** consumatori di `info/label/inverted` — tre `button > Invia`, un campione della tavola di
contrasto e il `Page Number` di `state=hover|active` di `.pagination-item`, che si riflette su 15
istanze — ripuntati sui sei **main** a `color/interaction/default/label/inverted`.
⚠ **Il decimo non era un doppione**: `info/background/inverted` (`#5D5E61`) non ha nessun gemello ed è
il fondo del popover (`core.css:9809`), che in Figma stava su **24 fill letterali**. Rinominato
`color/popover/surface` e cablato (12 grigi più 8 bianchi su `color/text/inverted`). Il blocco
`Semantic — Info` è uscito dalla tavola, e `Semantic — Altri ruoli` passa da due ruoli a tre.

**d. Su `info` la coppia tenue è INVERTITA rispetto agli altri tre stati.** `feedback/surface/error`
aliasa `red/95` e `surface/error-light` aliasa `red/90`, cioè il «-light» è **più saturo**; idem su
`success` e `warning`. Su `info` invece `surface/info` è `blue/90` e `surface/info-light` è
`#f2f8ff`, cioè il «-light» è davvero più chiaro — ed è quello che il kit usa come fondo del box,
mentre la tinta più scura è l'icona. Le descrizioni nuove lo dichiarano voce per voce, perché non
si può dedurre dal nome; la correzione vera è **un nome**, e tocca quattro coppie e i loro
consumatori.

**✅ FATTO il 19/09 (giro 402)**, e la voce aveva l'inversione **dalla parte sbagliata**. Il kit
(`core.css:11359-11455`) dà al box e al quadrato dell'icona lo **stesso** colore su danger, warning e
success, e due colori diversi **solo** su info — e il modello lo rispettava già: `wrap` legato a
`surface/{error,warning,success}` e a `surface/info-light`, il quadrato a `surface/{error,warning,
success}` e a `surface/info`. Quindi su `info` il `-light` è vero e ha 15 consumatori, mentre sul trio
è falso (i gradini 90 sono più scuri dei 95) e **senza ancora**: `#FFDAD4` e `#FFDCC3` non compaiono in
nessun file del kit, `#CCEBC3` solo come `var $color_success_95` sovrascritta dalla riga dopo.
`error-light`, `success-light`, `warning-light` cancellati con le loro righe in tavola; la coppia di
`info` tiene il nome, con il discriminante nelle due descrizioni, e `surface/info-light` passa dal
letterale `#F2F8FF` all'alias `color/ice-blue/97`.

**e. Diciannove primitive sono legate direttamente dai nodi, senza un semantico che le nomini.**
Misurato il 19/09 incrociando gli alias fra collection e i legami dei nodi: su 180 primitive, 142
sono aliasate da un semantico o da un token di componente, 19 non lo sono **ma hanno nodi che le
legano** e 19 non hanno né alias né nodi. Le diciannove del mezzo sono il tier scavalcato:
`color/{yellow/97, yellow/90, yellow/80, blue/25, blue/60, ice-blue/95, ice-blue/98, gray/20,
gray/98, orange/20, transparent/dark/12}`, `radius/{4, 0-5}`, `spacing/{10, 12, 14}`,
`typography/line-height/6`, `stroke/4`, `measure/inline-space`. Gli ambiti vuoti impediscono di
aggiungerne altri; i legami che esistono restano, e chiuderli vuol dire creare il semantico che
manca — che per `stroke/4` la sua stessa descrizione dichiara come «un buco da colmare».

**✅ FATTO il 19/09 (giro 403), e le diciannove erano QUATTRO.** Ri-censite: 180 primitive, 139
aliasate da un semantico, **22** legate da un nodo senza nessuno che le nomini. Ma diciotto di quelle
ventidue hanno per unico consumatore **il proprio campione sulla rampa di Foundations**, che è la
documentazione della scala e non un tier scavalcato — è il caso §2-bis, e il predicato che non lo
esclude descrive sé stesso. (Tre sono comparse proprio oggi: `color/{green,orange,red}/90` hanno
perso il loro semantico quando sono stati cancellati i tre `surface/*-light`.) I quattro veri, tutti
legati da nodi di **prodotto**, hanno ora il semantico che mancava:

| primitivo | chi lo legava | semantico nuovo | ancora |
|---|---|---|---|
| `color/ice-blue/98` | 19 `bubble` di `.page-background` | **`color/page-background/bubble`** | il `fill` dei cerchi in `img/bg/bg-poste-*.svg` |
| `radius/0-5` | 4 nodi di `.progress-bar` | **`radius/small`** | `.progress` e `.progress-bar-extra`, `0.25rem` |
| `measure/inline-space` | 18 fra `itemSpacing` e `paddingLeft` | **`spacing/gap/inline`** | lo spazio reso fra due inline-block |
| `typography/line-height/6` | 4 `obj-label` di `.top-menu-action` | **nessuno, e non va creato** | il carrier giusto è uno STILE di testo, non una variabile (direttiva 13/08) |

⚠ **✅ FATTA il 19/09 (giro 405), e la riga qui sopra era sbagliata**: i quattro `obj-label` uno
stile **ce l'hanno già** — `.component/header/top-menu-action`, 16/32 Semi Bold — e il legame che
avevo letto sul nodo era il legame **dello stile**, riflesso lì. Il difetto era un piano più
sopra: su **78 stili** con un'interlinea legata, **77** legano un semantico o un token di
componente e **uno solo** legava un primitivo, ed era proprio quello — mentre il fratello
`.component/header/top-menu-item` lega `header/top-menu-item/line-height`. Nato il gemello
**`header/top-menu-action/line-height`** (Component, alias di `typography/line-height/6`, ambito
`LINE_HEIGHT`) e legato allo stile. Il valore è confermato dal kit: `#content-fedbar
.fedbar-object .obj-label` rende **16/32 semibold** con box 32, mentre il bottone che lo contiene
è alto 38 con interlinea 24. Cancello identico 4/4; `typography/line-height/6` resta senza
consumatori, e per il criterio §1.3 resta come gradino di scala.

Cancello identico 4/4, 1075 → 1078 variabili. ⚠ Il quarto resta aperto **come voce di tipografia**:
i quattro `obj-label` portano un'interlinea legata a mano invece di uno stile, e la correzione è
dare loro lo stile 16/32 dell'etichetta di menu — che è un'altra famiglia di lavoro.

**f. `tier/cs/*` — cinque token di arredo che nessun documento spiegava, e un viola sospetto.**
Erano cinque delle quattordici variabili senza descrizione. Misurati: `padding` 40 e `gap` 40
(15 consumatori), `radius` 5 (17), `surface` bianco (15), `stroke` **#9747FF** (17), tutti e cinque
su `Display` e `Feedback`. ⚠ `#9747FF` è **il viola con cui Figma disegna le sezioni per default**:
su un riquadro di documentazione ha tutta l'aria di un default mai ristilato, non di una scelta —
e la sigla `cs`, che nessun file spiega, è la seconda metà dello stesso dubbio. Da decidere:
ribattezzare col nome del ruolo e dare al bordo un colore dell'arredo, o dichiarare il viola.

**✅ FATTO il 19/09 (giro 402)**, e il sospetto era **infondato**: i consumatori sono nodi
`COMPONENT_SET`, e `padding 40 · gap 40 · radius 5 · fondo bianco · bordo #9747FF` sono esattamente
come Figma stessa disegna la cornice di un component set. Non un default dimenticato: la riproduzione
deliberata di quella cornice. Rinominati `component-set/{surface,stroke,radius,padding,gap}` — fuori
dal namespace `tier/*`, che è il vocabolario dei livelli di componente — e la ragione sta nelle cinque
descrizioni. `cs` era `component set`.

**g. Due verifiche che la prosa chiedeva e nessuno ha fatto.** `component/button/icon/padding` era
l'unica descrizione **in inglese** di tutto il file e finiva con «Verify value against production
render»: la verifica non risulta fatta da nessuna parte. E `radius/large` dichiarava «non ha
corrispettivo diretto nel kit, che tiene un raggio solo — verificarlo al ciclo dei tag»: il ciclo
dei tag è passato e la verifica non è registrata. Sono due misure da mezz'ora ciascuna, e finché
non si fanno i due token restano dichiarati come da verificare.

**✅ FATTE il 19/09 (giro 403)**, dal DOM renderizzato e non dal CSS
(`tools/gate/sonda_btn_icon.mjs`, tre pagine × quattro larghezze).

- **`component/button/icon/padding` è giusto.** `.btn.btn-cta` rende **52×52 con padding
  2 / 13,008** e un'icona da 24; in Figma il wrap esterno porta 2 e quello interno 11, che sommati
  danno i 13 orizzontali del kit e centrano l'icona nei 46 di contenuto. Stesso conto sulla taglia
  responsive (2 + 3 = 5, scatola 36) e su `xs`/`xxs` (2, scatola 30). La frase «Verify value against
  production render» esce dalla descrizione, e al suo posto c'è l'ancora.
- **`radius/large` è giusto, e l'ancora è diretta**: `.tag { border-radius: 1rem }`, cioè 16 esatti,
  su tutti e 42 i suoi consumatori. La frase «nel kit non ha un corrispettivo diretto» era falsa.
  ⚠ E il kit e il file **si dichiarano lo stesso numero**, quindi restano d'accordo a qualunque
  altezza del tag: convertirli a `radius/full` perché a 24 di altezza il raggio si satura sarebbe
  stato un peggioramento travestito da pulizia.
- ⚠ **Un consumatore su 42 era però l'altro caso**: i due dischi `Check` della `list-check` sono
  16×16 e legavano `radius/large`, mentre il kit lì dichiara **24** — un cerchio per saturazione.
  Ripuntati a `radius/full`, che è l'idioma di quella categoria. Zero pixel.

## §113 — ⚪ `button-icon Size=responsive`: componente cablato, la vetrina resta per decisione dell'utente (19/09) — ⚪ dichiarata (triage 25/09)

> ⚪ **Triage del 25/09 (giro 422)**: componente cablato (giri 404-406); la vetrina resta a `Size=default` per decisione dell'utente del 19/09.

Trovato misurando la verifica §112 g. Il kit (`tools/gate/sonda_btn_icon.mjs`, `ui-elements-form`,
quattro larghezze): `.btn.btn-responsive.btn-cta` rende **36×36 a 414 e 768** e **52×52 a 1024 e
1334** — cioè esattamente quello che la descrizione del set dichiara, *«36 su telefono e tablet e 52
da desktop»*. In Figma quella taglia non risponde: il wrap interno porta un **letterale 3**, quindi
la scatola resta 36 a tutte e quattro le bande.

- **Consumatori**: 48 istanze sulle 204 bande (8 per ciascuna delle 6 varianti `responsive`), zero
  sulle page di libreria.
- **Il carrier c'è già e lo usa la sorella**: `Size=default` porta `component/button/icon/padding`,
  una variabile per modo con 11 ai quattro modi. Basta un gemello `3 · 3 · 11 · 11` sul wrap interno
  delle dodici varianti `responsive`, e la scatola diventa 36 · 36 · 52 · 52 da sé.
- ⚠ **Ma la correzione MUOVE la resa** a md e lg (+16 per bottone), quindi non è una passata di
  igiene: chiede il confronto kit-Figma su `ui-elements-form` prima e dopo, e la base delle altezze
  in repo va **rigenerata**, non tenuta identica. È la ragione per cui non è stata fatta dentro la
  verifica che l'ha trovata.
- ⚠ **Secondo difetto nello stesso punto, più piccolo**: a 414 il `btn-default` responsive rende
  `border-radius: 10px` dove gli altri due tipi rendono 30 — in Figma il raggio di quella variante è
  legato a `radius/full` a tutte le bande, quindi lì il file dà una pillola e il kit un rettangolo
  smussato. Da misurare insieme al resto.

**Decisioni dell'utente, 19/09.** La **vetrina resta com'è**: la resa è già giusta a tutte le
bande, e ripuntare 48 sottolivelli d'istanza costa più di quello che rende. Il **raggio 10 a xs**
si misura e si corregge in un giro suo.

**🟡 META FATTA il 19/09 (giro 404): il componente è cablato, la vetrina no.** Nato
`component/button/icon/padding-responsive` (`3 · 3 · 11 · 11`) e legato sui dodici wrap interni
delle varianti `Size=responsive`: la taglia ora **risponde** — 36 su telefono e tablet, 52 da
desktop — e il cancello è identico 4/4, perché le uniche istanze vive stanno su `ui-elements-form`
a **xs e sm**, dove il valore non cambia.

⚠ **Resta la vetrina, e la misura dice perché**: a md e lg la riga «responsive» non è
`Size=responsive` con la scatola sbagliata — è `Size=default`, cioè **qualcuno l'ha scambiata a
mano** per ottenere i 52. Sono 48 istanze, e stanno **dentro altre istanze** (le varianti di un
component set di vetrina), quindi cambiarne la variante è la classe di scrittura che questo file
tratta con le pinze. *La resa è già giusta a tutte le bande: quello che si guadagna ripuntandole non
è un pixel, è che la vetrina nomini la variante che il kit rende* — e il markup che Code Connect
emette per quei 48 nodi oggi dice `.btn-cta` dove il kit dice `.btn-responsive .btn-cta`.

**🟢 CHIUSO il sotto-punto del raggio, 19/09 (giro 406) — ed erano tre difetti, non uno.** La voce
qui sopra lo scopava al bottone di sola icona e ai 10 pixel. Misurato:

1. **il raggio**: la regola è `.btn-responsive.btn-default { border-radius: 10px }`, scritta in
   **pixel** e non in rem, dentro le due media query sotto i 992 — e **non** porta il
   `:not(.btn-cta)` che invece porta la regola gemella della taglia `xs`. È per questo che in Figma
   `Size=xs` è pillola e `Size=responsive` no, a parità di numero;
2. **l'anello di focus**, che è l'unico posto in cui quei 10 si vedono, perché sul tertiary
   responsive il bottone non dipinge mai;
3. **il filetto**, che invece dipinge e stava sbagliato: il kit azzera bordo e fondo con
   `!important` in **ogni stato** sotto i 992, mentre in Figma hover e pressed portavano il blu di
   interazione a tutte le bande.

Cablati con quattro variabili per modo sul solo `Type=tertiary, Size=responsive`
(`radius-responsive` 10, `focus-ring-radius-responsive` 13, `border-hover-responsive` e
`border-pressed-responsive` trasparenti fin sotto i 992), verificati con due anteprime a modo
esplicito; cancello identico 4/4. Cronaca e trappole in `DIARIO.md`, giro 406.

**Resta aperta la sola vetrina**, per decisione dell'utente del 19/09 (le 48 istanze scambiate a
mano a `Size=default`): la resa è giusta, a essere sbagliato è il nome della variante e il markup
che Code Connect ne emette.

## §114 — 🟡 Nessuna variante `State=enabled` di `button-icon` ha l'anello di focus (19/09) — ✅ chiusa (triage 25/09)

> ✅ **Triage del 25/09 (giro 422)**: il corpo dice ✅ CHIUSA il 24/09 (giro 412), 21 varianti.

Trovato chiudendo §113. Il set dichiara la property `Focus Ring`, e il nodo `focus-ring` esiste
**solo** sulle varianti `hover`, `pressed` e `disabled`: sulle nove `State=enabled` (tre taglie ×
tre tipi) accendere la property non accende niente.

Nel kit focus e hover sono **stati indipendenti** — l'anello è `outline: 3px solid #E47701` su
`:focus:not(.focus-mouse)` e non richiede il passaggio del mouse — quindi il bottone a riposo col
fuoco da tastiera oggi non è rappresentabile: chi lo vuole mostrare deve scegliere `State=hover`,
che però cambia anche fondo e filetto.

- **Perimetro**: 9 varianti di `button-icon`. Da verificare se le famiglie sorelle (`button-solid`,
  `button-default`) hanno lo stesso buco, perché il modello dell'anello è lo stesso.
- **Costo**: un nodo `focus-ring` per variante, con la stessa geometria delle sorelle (scatola +3
  per lato, raggio del bottone +3) e il `visible` legato alla property che già esiste. Non muove
  nessuna altezza.
- ⚠ **Prima di eseguirlo va deciso se è un buco o una scelta**: un set che tiene il focus solo
  dentro gli altri stati è più piccolo, e la regola §7 dice che una scelta deliberata va
  **dichiarata nella descrizione del set** — oggi non lo è, quindi non si distingue da una
  dimenticanza.

**✅ CHIUSA il 24/09 (giro 412), e il perimetro era 21 varianti, non 9.** Mancava l'anello anche su
`button-solid` (8 `enabled`), `button-default` (3 su 10 — le altre sette ce l'avevano, quindi era un
buco e non una scelta) e `button-default_on-color` (1). Clonato dalla sorella `hover` con `visible`
legato alla property esistente, default `false`: nessuna istanza cambia, cancello identico 4/4. ⚠ Sulla
variante `button-default … Full Width At Xs=true, Padding=adjacent` l'anello è 132 dove la scatola +6
darebbe 131,92: l'arrotondamento è della sorella `hover`, copiato identico.

## §115 — 🟡 Quello che la pulizia del 24/09 lascia aperto (giro 412) — ✅ chiusa (triage 25/09)

> ✅ **Triage del 25/09 (giro 422)**: lavorata nei giri 413-418 (a–d).

Censimenti e strumenti in `DIARIO.md`, giro 412. Tutto ciò che si poteva chiudere a resa invariata è
chiuso; qui restano le cose che chiedono una decisione o una misura di famiglia.

### §115-a · Candidate alla cancellazione — ⛔ serve il sì dell'utente — ✅ chiusa (triage 25/09)

> ✅ **Triage del 25/09 (giro 422)**: cancellate con la conferma dell'utente (giro 413).

Zero consumatori sui quattro carrier (183 062 nodi, 17 page, istanze comprese; alias e stili; alias su
property), nessun ruolo di scala, nessun lavoro in sospeso che le aspetti:

| variabile | perché |
|---|---|
| `effect/drop-shadow/blur/24` | già `⛔ DEPRECATA` |
| `tier/padding/public`, `tier/padding/internal`, `tier/header/gap` (`.Documentation`) | «carrier storico»: la ricetta del cartiglio sta in `tier/caption` |
| `component/header/main/show-search` | `true` a tutte le bande: la lente c'è sempre, e il token esiste solo perché un tempo valeva `false` a xs |
| `component/header/top/show-bar-from-sm` | l'unico consumatore era `banner`, ritirata dal ciclo |

E due stili: `.demo/hero/concept-b/bg-03` e `bg-06` — le classi `bg-color-custom-03/06` hanno la regola
(`core.css:8044`, `:8056`) e **nessun markup** le usa. ⚠ La direttiva del 28/08 chiede il censimento
(fatto) e la conferma che il file non sia pubblicato (dichiarata il 19/09, da riconfermare).

### ~~§115-b · I `Message` di `box-message-default-medium` sono senza stile~~ — ✅ chiusa il 24/09 (giro 418)

I 24 di `-medium` portano `.component/message/body` dal giro 413; i 4 di `-large` avevano il solo range «Sospeso» in
grassetto senza stile (applicare lo stile base al range lo staccava). Nato il gemello **`.component/message/body-strong`**
(stessi legami, peso su `typography/weight/bold`) e applicato **per segmento**: riletto in chiamata pulita, altezza
invariata.


Dieci TEXT con la firma di `body/medium/regular` (la stessa di `.component/list/item-link` e
`.component/abstract/advantage/body`: la scelta è di ruolo, e il fratello `-large` porta
`body/medium/regular`). Lo stile ha `paragraphSpacing 8`, il nodo 0: applicarlo cambia la resa **solo**
su un messaggio a più paragrafi. Da decidere col kit: `.box-messages p` ha il margine di paragrafo?

### §115-c · Quindici variabili di componente senza consumatori, da misurare una per una — ✅ chiusa (triage 25/09)

> ✅ **Triage del 25/09 (giro 422)**: trattate una per una nel giro 413; le deprecate cancellate nel giro 414.

Non sono candidate alla cancellazione finché non si sa se descrivono un nodo che porta il valore a mano
(sette delle ventisette di oggi lo facevano): `box-message/margin-bottom`, `tile/field/gap`,
`card/wizard/content-width`, `carousel/h-scroll/viewport-width`, `tech/container/rendered-width`,
`utility/display/hidden-xs`, `button/group/responsive-margin`, `header/cta/label` (la STRING per modo
che nessuna istanza con `sticky-cta` usa, perché nessuna pagina rende lo stato scrollato),
`header/search/padding-right`, `abstract/heading/margin-bottom` (troppi 8 candidati per legarla senza
la misura), `progress/divider-color`, `form/fieldset-separator`, `size/icon/default`,
`header/slim/show-action-back`, `form-row/breakpoint` (è il lavoro di §72z-octies, non un'orfana).
E lo stile `.component/accordion/heading-checked`, che dichiara di non avere ancora un'ancora.

### §115-d · Divergenze fra fratelli che il rilevatore ha visto e non poteva decidere — ✅ chiusa (triage 25/09)

> ✅ **Triage del 25/09 (giro 422)**: corrette o tenute per scelta con la ragione scritta (giro 413).

Stesso nodo e stesso campo, legato in alcune varianti e letterale **diverso** in altre: non si legano
per costruzione, ma sono il posto in cui guardare quando la famiglia si apre per altro.
`box-message-default-medium` (`itemSpacing` 24 letterale su sm/md contro `spacing/gap/large`),
`drilldown-layer` (fondo delle voci letterale contro `color/display/surface/light`), `panel` (due tratti
letterali contro `semantic/elevation/responsive/border-color`), `text-field-search` (tratto 2 contro
`stroke/default`), `.user` (traccia dell'anello contro `header/user/ring-track`), `abstract-funnel`
(`maxWidth 1199` contro `tech/viewport/max-width`).

**⟶ Lavorata il 24/09 (giro 413).** §115-a: cancellate le sei variabili e i due stili (conferma dell'utente).
§115-b: chiusa con `.component/message/body` (`paragraphSpacing 0`, `core.css:11291`) su 28 testi; resta il
grassetto dei quattro `Message text` di large senza stile, perché via API un intervallo sovrascritto lo perde
(tutti i campi legati, peso compreso). §115-c: `header/search/padding-right` corretto a 9,98 e legato,
`progress/divider-color` legato (era un difetto di resa: `#46474A` contro `#222427`), `form/fieldset-separator`
cancellato (doppione), `form-row/breakpoint` legato sulle 38 `form-row` del file di stress; quattro marcate
**`⛔ DEPRECATA` e poi cancellate il 24/09 (giro 414, conferma dell'utente)**: `carousel/h-scroll/viewport-width`,
`tech/container/rendered-width`, `card/wizard/content-width`, `button/group/responsive-margin`;
`tile/field/gap` passa a §116; le altre dichiarate. §115-d: `drilldown-item` e la traccia di `.user` corretti,
le altre quattro sono modello e il perché è in `DIARIO.md`, giro 413.

## ~~§116~~ — ✅ CHIUSA il 24/09 (giro 414): la main porta la ricetta del `.tile-wrap`, 184 istanze su 184 invariate

Misurato `bacheca` sul kit: le sue 24 istanze erano giuste, col padding su un wrapper esterno. Main a 69
(padding legato a `component/tile/field/padding-y`, gap 4 su `component/tile/field/gap`, etichetta
`.component/form/label`), le 24 di `bacheca` ripristinate, le 160 di `conti`/`carte` identiche da sole; e
sistemato lo slot `Value` `FIXED` a 337 nelle istanze di default di `tile-content`, che sbordava in vetrina.
Resta, dichiarata, la doppia modellazione del padding (wrapper in `bacheca`, istanza altrove). Cronaca in
`DIARIO.md`, giro 414.

### §116 — `tile-field`: la main che 160 consumatori su 184 correggono (24/09) — ✅ chiusa il 24/09 (giro 414)

Misurato il 24/09 (giro 413, dettaglio in `DIARIO.md`). Kit (`conti`, 1334): `.tile-wrap` alto **69**, padding
`8/0/8/0`, etichetta con line box 24, valore con `margin-top: 0.25rem` (`core.css:5761-5767`). Main di
`tile-field`: **46**, padding 0, gap 2, etichetta `body/small/regular` 14/20. Consumatori sulle 204 bande:

| firma (pT · pB · gap · stile etichetta · +1 sotto l'etichetta) | istanze | dove |
|---|---:|---|
| 8 · 8 · 4 · `.component/form/label` · 1 | **160** | `conti`, `carte`, tutte le bande |
| 0 · 0 · 2 · `body/small/regular` · 0 | 8 | `bacheca` |
| 0 · 0 · 4 · `body/medium/bold` · 0 | 8 | `bacheca` |
| 16 · 0 · 2 · `body/small/regular` · 0 | 8 | `bacheca` |

**Piano**: (1) misurare il kit su `bacheca` (`right-side-offcanvas-bacheca.html`, `tile-wrap pt-0` e
`span.stable fw-bold`) per sapere se le 24 sono giuste o compensano; (2) portare la main alla ricetta dei 160
— padding legato, gap su `component/tile/field/gap` riportato a 4, etichetta `.component/form/label`; (3) dare
alle 24 di `bacheca` gli override che conservano la loro resa (o correggerle, secondo il punto 1); (4) cancello
e riflessi prima e dopo. Chiude anche `component/tile/field/gap`, che oggi vale il 2 sbagliato della main.

## ~~§117~~ — La famiglia `tech/grid/width/*` era arrotondata all'intero: ✅ chiusa il 25/09 (giro 421)

✅ **Il perimetro vero era 16 valori, non 48.** A sm (744/12 = 62) e a lg (1164/12 = 97) ogni colonna è già intera ed
esatta; a xs il container è fluido e nessun numero è fedele, quindi i valori xs restano la scelta dichiarata (e
`content/col-6` = 360 è ciò che fa impilare le mezze colonne sotto il tetto di 743). Restava **md**, sulle colonne con N
non multiplo di 3: `container/col-{1,2,4,5,7,8,10,11}` e le gemelle `content/`. Scritto il **valore usato** da Chrome,
misurato sul DOM a 992 e 1024 (`col-md-N` in un `.container` coi fogli veri): la griglia di 1/64, cioè `80.328125 ·
160.65625 · 321.328125 · 401.65625 · 562.328125 · 642.65625 · 803.328125 · 883.65625` (contenuto = −24). Sono
**esatti in float32**, quindi tre `col-4` più due gutter sommano 939,98 e non 940,00002: nessun wrap può scattare per
arrotondamento. Previsione per chiusura transitiva: 16 radici + 18 alias (ricette, soglie di wrap,
`component/card/default/stretch-max-width`), **72 legami autorati su 33 bande md** e **91 nelle main** di `Content
sections`, `Display`, `Navigation`, `Layout`. Relayout forzato rilegando tutti i 163, poi cancello **identico 4/4**.
Riletto: 63 legami su 72 rendono il decimale (i 9 interi sono ricette che a md puntano a col-3/6/9); il pulsante filtri
di `cerca-mappa` md sta a **110,336** contro 110,33 del kit. La tavola `Larghezza Contenuto` di Foundations è
rigenerata dalle variabili: cambiate le 4 righe md attese (`56,33 · 136,66 · 297,33 · 618,66`), 24 identiche.

Il testo che segue è la diagnosi del 24/09.

**Decisione dell'utente (24/09): si corregge, in un giro dedicato** — decimali del kit, previsione per chiusura
transitiva degli alias, cancello dopo relayout forzato.


Trovata nel giro 416 misurando la fila dei filtri di `cerca-mappa`, che a md rendeva 110,5 dove il kit dà 110,33.
**Tutti** i token `tech/grid/width/{container,content}/col-N` hanno valori interi, mentre il kit rende percentuali
della riga: `container/col-10` md vale **803** contro **803,33** (964 × 10/12), `col-1` md 80 contro 80,33, `col-5`
md 402 contro 401,67, `col-7` md 562 contro 562,33. Lo scarto è sempre sotto il mezzo pixel, e la causa è scritta
qui, quindi per la regola della tolleranza il residuo è **nominato**. Non è ancora **corretto**, però: il valore
che il kit USA è frazionario e intenzionale (una percentuale, non un rem arrotondato), quindi la fedeltà
chiede i decimali.

**Perché non l'ho fatto di passaggio**: 48 token con consumatori su tutte le 204 bande. Cambiare i valori sposta
ogni colonna di qualche decimo e può mandare a capo un testo che oggi sta al pixel, cioè muovere altezze che il
cancello oggi dà per identiche. Serve la previsione per chiusura transitiva degli alias (cfr. la ribasatura del
01/08) e un cancello dopo relayout forzato. Si esegue come giro a sé.

## ~~§118~~ — `content-showcase` e `content-campaign` non reggevano sotto md: ✅ chiusa il 24/09 (giro 419)

✅ Le due fasce sono ora **set con l'asse `breakpoint`** (xs · sm · md · lg), e ogni variante è la fascia che la
pagina `brand` rende giusta a quella banda, clonata dalla banda stessa: vetrina 945 · 670 · 582 · 572 e campaign 567 ·
435 · 451 · 451, **identiche alla cifra** alla pagina, con la variante interna giusta (`panel-showcase` xs · sm · sm ·
lg, perché a md il kit tiene il pannello sm; `banner-campaign` xs · sm · md · lg). La variante lg è la main di prima
(id conservato); ogni variante è pinnata al proprio valore d'asse, cioè il pin coerente. Il rimedio del legame STRING
resta scartato per le ragioni sotto. Le otto anteprime del giro 417 sono tolte, perché ora le mostrano le varianti.
**Consumatori sulle 204 bande: zero**, prima e dopo: le pagine compongono `panel-showcase` e `banner-campaign`
direttamente. Nessun template Code Connect punta alle due fasce; `nomi-set.txt` aggiornato sugli id dei set.
Sulla page `Content sections`, di passaggio: tolta un'istanza vuota di `content-panel` sciolta al primo livello, e
fila riportata a (0,0).

Il testo che segue è la diagnosi del 24/09 mattina.


Trovato costruendo le **anteprime per breakpoint** chieste dal commento su `Content sections` (quattro frame per fascia,
390 · 768 · 992 · 1200, col modo `Responsive` esplicito). Delle sette fasce guidate dai modi, cinque rendono giuste a
tutte le bande (`content-cards` passa da 1 a 2 a 4 colonne, `content-panel`, `content-search`, `content-stepper`,
`content-outcome` col fondo giallo a xs, che è del kit: `core.css:6687`). **Due no**:

- **`content-showcase`** contiene `panel-showcase` fissato a `breakpoint=lg`: a xs la colonna del testo si schiaccia e
  va a capo lettera per lettera (istanza alta 5 774);
- **`content-campaign`** contiene `banner-campaign` fissato a `breakpoint=lg` con una `campaign-slide` lg che porta 11
  override: a xs resta solo l'immagine, a sm i testi si sovrappongono.

⚠ **Il rimedio ovvio NON funziona, ed è stato provato**: legare l'asse `breakpoint` dell'istanza annidata a una STRING
per modo (la forma di `form-row`) fa cambiare variante, ma la sostituzione **scarta gli override della main** (titolo e
contenuto degli slot) su tutte le istanze, lg compresa. E le istanze create prima del legame non lo ricevono affatto.
Tolto il legame e la variabile nello stesso giro. La forma giusta è la stessa delle `abstract-*` della stessa page:
**un asse `breakpoint` sulla fascia**, con ogni variante autorata. Non è un giro di pulizia: gli slot per banda di
`panel-showcase` hanno nomi incoerenti (`Body XS Left`… nelle definizioni, `Body Right` sull'istanza), e va chiarito
prima.

## ~~§119~~ — L'anello di focus sul fondo della pagina fa 2,98: ✅ decisa il 24/09 — **Figma resta, si segnala al kit**

✅ Decisione dell'utente: `#E47701` resta com'è (fedeltà); lo scarto è in `CENSIMENTO.md` §50 come difetto del kit da
segnalare.


Emerso aggiungendo a Foundations › Accessibility il gruppo delle coppie per gli **elementi grafici** (soglia 3:1,
WCAG 1.4.11), che mancava. `color/accessibility/border/focus` (`#E47701`) fa **3,03** sul bianco di card e pannelli e
**2,98** sul fondo della pagina (`#FDFDFD`): sotto soglia per cinque centesimi, come il blu di hover dei link (4,4975).
È il colore del kit (`core.css:1367`), quindi non si corregge in Figma: **decisione di palette dell'utente**, e se la
si prende va segnalata al kit. Il resto del gruppo regge: bordo del campo a riposo 3,15, avviso 3,16, focus, errore
e valido fra 6,44 e 8,02; il disabilitato (1,70) è esente.


## ~~§120~~ — 89 istanze di `panel` puntavano a main GHOST: ✅ chiusa il 24/09 (giro 419)

Trovata costruendo il §118: a xs la fascia campaign di `brand` usava un pannello la cui main si chiama
`panel/basic/xs`, con `parent: null`. Sono le 15 varianti xs · sm · md cancellate quando `panel` è passato da 20 a 5
varianti: le istanze sulle pagine non erano state ripuntate. Rendevano, ma **nessuna correzione fatta sul set le
raggiungeva**. Il censimento che le trova è «istanza raggiunta da uno slot la cui main non ha la DOCUMENT fra gli
antenati e non è remota». Risultato: **89 su 11 932 istanze autorate**, tutte `panel/<tono>/<banda>`, su 20 pagine.
Ripuntate con `swapComponent` sulla variante viva del tono (`tone=basic`, `default`, `accent`, `lead`), con guardia
per nodo sulla posa. Il contenuto degli slot e le property si conservano (provato prima su una sola istanza, riletto in
chiamata pulita). Dopo: **zero ghost** e cancello identico 4/4.

## §121 — Varianti `breakpoint` che differiscono SOLO per la larghezza — ✅ chiusa il 25/09 (giro 422, rilievo dell'utente)

Rilievo dell'utente: *«mi pare di aver visto altre cose diverse fra breakpoint solo perché bloccate in larghezza… forse il
footer»*. Misurato il 25/09 su tutti i set con un asse `breakpoint`, confrontando le bande **adiacenti** (a parità degli
altri assi) su tipo, visibilità, layout, gap, padding, allineamenti, sizing, testo e stile, main delle istanze annidate,
fill: i campi legati si confrontano per **token**, non per valore, perché la stessa variabile risolve diversa su due
varianti pinnate a due bande. Larghezze e altezze escluse, poi contate a parte.

⚠ **Il primo censimento confrontava ogni banda con xs soltanto, e perdeva il caso che l'utente aveva visto**: sm = md = lg
con xs diversa (`modal size=default`) risultava «diverso» perché diverso da xs. *Un confronto contro un riferimento fisso
non vede le uguaglianze fra gli altri membri*: il predicato giusto confronta le coppie adiacenti.

**Il `footer` NON è di questa classe**: fra xs, sm e md cambiano layout (colonna → riga), allineamenti (`SPACE_BETWEEN`) e
la variante della social bar. Nemmeno `card-wizard` (immagine `col-xs-5` → `col-sm-4`: la colonna la decide la banda),
`outcome` (fondo `xs-basic` e testo `col-sm-8 col-sm-push-2` da sm), `content-showcase`/`content-campaign` (scelgono
varianti e immagini diverse dentro), `box-message-head-my-poste` (etichetta visibile solo in `lg-sm`). Lì la larghezza è
bloccata perché Figma non sa esprimere una colonna in percentuale, non perché la variante sia un doppione.

**Coppie identiche salvo la larghezza** (~50 in ~25 set), divise per costo:

| classe | set | che cosa serve |
|---|---|---|
| solo la radice | `modal` ✅, `box-message-frame` V, `card-picture_stretch` stretch, `card-picture_mosaic`, `card-picture_mosaic_stretch`, `card-posteid-data`, `abstract-advantage` tabella/boxed, `panel-showcase` (sm = lg), `hero-homepage-slide` (sm = sm-wide, md = md-wide), `abstract-login`, `abstract-logo`, `abstract-default` (md = lg), `box-message-default-medium` (sm = md, stessa larghezza) | collasso + `swapComponent` dei consumatori, pin di anteprima sul set |
| anche 1–7 larghezze interne `FIXED` | `card-bg-default` (`*-col-8` e sm = md), `card-bg-config-01_stretch`, `card-detailed-content`, `card-trendy-single`, `banner-campaign-slide`, `abstract-advantage` base/elenco/elenco-np, `outcome` (sm = md) | prima si scioglie il blocco (`FILL` o morsetto legato), poi si collassa |

**Giro del 25/09, primo gruppo — e il predicato era ancora incompleto.** Fuse e ripuntate con trasferimento degli
override (property, testi e visibilità per posizione, poi verifica delle firme in chiamata pulita): il cancello ha
trovato **4 regressioni** (`posteid` md −5,6, `home` lg +40, `documentale` lg +36, `ui-elements-form` lg +24), tutte su
coppie che il confronto dava per identiche perché **non leggeva altezze fisse, `minHeight`/`maxHeight`, pesi di
crescita e raggi**. Il confronto completo contro le varianti cancellate (lette come ghost) ha separato i casi:

| set | esito |
|---|---|
| `hero-homepage-slide` (sm = sm-wide, md = md-wide) | ✅ fuso: xs · sm · md · lg |
| `abstract-login` | ✅ fuso: `xs-sm` · `md-lg` |
| `abstract-logo` | ✅ fuso: xs · sm · `md-lg` (il `maxWidth` di radice a lg vale 9999: inerte) |
| `abstract-default` | ✅ fuso: xs · sm · `md-lg` — il `container` della variante lg aveva `minWidth`/`maxWidth` legati a `tech/container/*` (964 a md, 1164 a lg), la md era `FIXED` 964: legati i due token, la variante fusa è esatta alle due bande |
| `card-picture_mosaic` | ✅ `xs-sm` fuso; lg **ripristinata** (immagine 216, `maxHeight` del testo 81, raggi in alto non legati) |
| `card-picture_mosaic_stretch` | ✅ `xs-sm` fuso (resta la differenza di `clipsContent` sul `panel-wrap`, inerte sulle bande); lg **ripristinata** (pavimento 190, troncamento 54) |
| `card-posteid-data` | **ripristinato** com'era: a md le colonne `rack` sono alte 167, il pavimento dell'equalizzazione dei due corpi affiancati |
| `box-message-default-medium` | **ripristinato** com'era: con la CTA la colonna ha peso di crescita 3 a md e 2 a sm |
| `panel-showcase` | ✅ fuso in `xs` · `sm-md-lg` (v. sotto): sm e lg differivano solo per larghezza, pin e slot |

Le varianti ripristinate sono cloni della superstite con i campi della variante originale, confrontate campo per campo
(identiche) e con le istanze delle bande md e lg riportate sopra. **Cancello identico 4/4** alla fine.

**Secondo gruppo, col predicato completo** (altezze fisse, `minHeight`/`maxHeight`, pesi, raggi, ritaglio, morsetti
legati; solo le larghezze escluse). L'unico set in cui **tutti** i gruppi sono identici salvo la larghezza è
`banner-campaign-slide` (sm = md = lg, tutte e due le posizioni), e la sola larghezza che cambia è quella del
`picture-wrap`: 350 · 456 · 500, confermata sul DOM (`.campaign-alfa-element-wrap` a 768, 1024, 1334). ✅ Fuso in
`xs` · `sm-md-lg` col token nuovo `component/banner-campaign-slide/picture-width` (Responsive, 350 · 350 · 456 · 500);
ripuntate 4 istanze nelle main di `banner-campaign` e 30 slide autorate (28 sulle bande md e lg, 2 in
`content-campaign`), immagine a 456 a md e 500 a lg, firme identiche, cancello identico 4/4.

⚪ **Dichiarati, non fusi**: gli altri set hanno coppie identiche solo in parte, e fonderne una metà darebbe un asse con
valori misti (il collasso è dell'asse, non della coppia): `abstract-advantage` (md = lg su tabella, boxed e base; elenco
ed elenco-np differiscono), `card-bg-default` (solo `flush` in parte), `card-bg-config-01_stretch` (md = lg), `card-trendy-single`
(solo `light` md = lg), `box-message-frame` (solo `type=V`), `card-picture_stretch` (solo `layout=stretch`). Le altre
coppie del primo censimento differiscono per altezze, pavimenti o troncamenti: sono varianti vere.

✅ **`panel-showcase` fuso** (sm = lg, md non c'è). Il diff completo per posizione dava tre sole differenze: larghezza,
pin e **property dello slot** (`Body SM *` contro `Body LG *`). La ricetta «rinomina la property col nome dell'altra, estrai
e riappendi la variante» **non fonde** due slot esistenti (provato in sandbox: restano due `Body SM` omonime) — la fusione
per riappensione vale solo per uno slot **creato** sulla variante estratta. Quello che regge è il **contenuto
parcheggiato**: dopo lo swap a sm i figli autorati dello slot lg restano vivi, raggiungibili per **id nudo** (l'ultimo
segmento del percorso), e si spostano con `appendChild` nello slot SM risolto via percorso; il default che l'append
materializza si toglie per posizione in una chiamata successiva. Fatto sulle 4 istanze (1 in `content-showcase` lg, 3 sulle
bande lg di `brand` e `scheda-default`, compreso un FRAME autorato): ⚠ lo swap **perde l'override `paddingBottom: 8`
dello slot** (il margine dell'ultimo paragrafo, su 3 istanze su 4) — 540 → 532 finché non è stato riscritto. Firme
identiche a prima, zero istanze residue sulle 204 bande (23 003 istanze percorse), varianti lg cancellate con le due
property `Body LG *`, sm rinominate `sm-md-lg` e sbloccate, pin di anteprima `md` sul set, template e fotografia degli
assi aggiornati. **Cancello identico 4/4.**

**Eseguito**: `modal` — sm, md e lg di `size=default` e md, lg di `size=lg` fusi (10 → 6 varianti, nomi `sm-md-lg` e
`md-lg`, pin di anteprima spostato sul set), zero consumatori nel file, template Code Connect e fotografia degli assi
aggiornati. **Resta**: le altre righe della tabella, set per set, col censimento dei consumatori e la guardia per nodo
sulla posa; prima quelle a sola radice.

## §123 — Versioni aperte dei contenuti nascosti (direttiva utente del 26/09) — ✅ chiusa il 28/09

Censimento sul DOM (`tools/gate/sonda_nascosti.mjs`, 51 pagine su 51, a 414 e 1334, dati in
`scratchpad/nascosti/censimento.json`). 41 pagine hanno qualcosa di chiuso, ma su 30 è **solo il footer a xs** (5 voci a
fisarmonica, chiuse; da sm il footer è aperto per costruzione): quello si mostra una volta, sulla tavola del footer
(`footer-accordion-item state=open` esiste già). Le pagine con **contenuto** nascosto, da fare con una banda aperta per
breakpoint:

| pagina | a 414 | a 1334 |
|---|---|---|
| `scheda-default` | 6 accordion chiusi + 1 aperto (+ footer) | 6 + 1 |
| `documentale` | 3 + 1 | 3 + 1 |
| `serv-online-pagamenti` · `serv-online-spedizioni` · `assistenza-chiamaci` · `premium` | 6 + 1 | 6 + 1 |
| `landing` | 6 + 1 | 6 + 1 |
| `vol-01` | 1 + 1 accordion, 1 collapse | uguale |
| `posteid` | 1 accordion | 1 |
| `cerca-spedizioni` | 2 accordion + 5 collapse | uguale |
| `gamma` · `glossario` · `bacheca` · `conti` · `carte` · `cerca-risultati` | 1 collapse | 1 |

**Tab**: si aprono solo se il pannello mostra una composizione che non sta altrove — da verificare su `brand` (7),
`scheda-default` (7), `documentale` (2), `conti`/`carte` (2); **glossario escluso** per decisione dell'utente.
Troncamenti (`line-clamp` che taglia): **zero**. I link «scopri di più» contati dalla sonda sono navigazione, non
contenuto nascosto.

✅ **Pilota chiuso — `serv-online-pagamenti`** (26/09): quattro bande `— xs aperto` … `— lg aperto` a destra della lg,
sette voci aperte col contenuto del kit, e **Σ identica al kit aperto alla cifra** (7140,39 · 4802 · 4890 · 4490 = banda
chiusa + 3120 · 1824 · 1824 · 1536). Sezione `Servizi online` allargata a 8080 e le sezioni a destra spostate di +4020.
Per arrivarci è servita una correzione del componente, trovata solo perché la banda aperta non tornava di −3 per voce:
`.panel-group-accordion .panel + .panel` (`core.css:10664`) dà **1 px sopra e 2 sotto a ogni voce che ne segue
un'altra**, in qualunque stato — e `accordion-item` lo portava sulla variante `closed` e non sulla `open`, cioè era
modellato sulla posizione tipica (prima aperta, le altre chiuse). Ora è la property **`after-panel`** (default vero, due
distanziatori da 1 e 2), spenta sulle 36 prime voci (28 aperte, 4 chiuse di `cerca-spedizioni`, 4 delle bande aperte).
Di passaggio chiuso un difetto a riposo: la prima voce CHIUSA di `cerca-spedizioni` rendeva 45 dove il kit dà **42**
(il gruppo ora 87 = 42 + 45; la banda non si muove perché l'altezza la detta l'altra colonna). Cancello identico 4/4.
Da fare, nello stesso modo: `serv-online-spedizioni`, `assistenza-chiamaci`, `premium`, `landing`, `scheda-default`,
`documentale`, `vol-01`, `cerca-spedizioni`, i sei collapse singoli, e `posteid` per ultimo.
**27/09 — metodo rapido e stato.** `serv-online-spedizioni` e `assistenza-chiamaci` includono lo stesso
`pills-light-accordion-more.html` del pilota, e il loro `content-panel` è identico (stesso testo, 970 · 770 · 770 · 728):
la banda aperta si fa **clonando la banda chiusa** (a destra della lg, x 4046 · 4540 · 5388 · 6492, stessa riga) e
**sostituendo quel `content-panel` con un clone di quello aperto del pilota** (inserimento in una chiamata, rimozione del
vecchio per posizione nella successiva). `scheda-default` ha lo stesso testo e altezze diverse (946 · 754 · 762 · 720:
da misurare prima), `landing`/`premium` un altro contenuto.
- `serv-online-spedizioni — xs aperto` (`23585:38`): ✅ pannello 970 → 4090 (+3120, lo stesso delta del pilota).
- ✅ `serv-online-spedizioni` sm/md/lg (`23585:144319` · `145392` · `146454`): +1824 · +1824 · +1536.
- ✅ `assistenza-chiamaci` (`23587:731` · `2883` · `4728` · `6633`): +3120 · +1824 · +1824 · +1536; sezione `Assistenza`
  allargata a 8012, le sezioni a destra spostate di +3966.
- ✅ `scheda-default` (`23588:38` · `5159` · `9939` · `14681`): stesso pannello interno (930) ma `content-panel` con
  `paddingBottom` di pagina (16 · 24 · 32 · 32 contro i 40 del pilota) — copiato dal pannello chiuso sul clone; +3120 ·
  +1824 · +1824 · +1536. Sezione `Scheda prodotto e pagine di supporto` allargata.
- ✅ `landing` (`23591:38` · `3648` · `6846` · `10043`) e `premium` (`23591:170370` · `172726` · `175014` · `177343`):
  stessi delta. Sezione `Landing e Iniziative` allargata.
Cancello a 414 identico dopo tutte e sei (2219740741 · 2106819070 · 922286886 · 2391667777).
**Collapse singoli** (delta misurati con `tools/gate/sonda_aperto.mjs`, controllo positivo sul pilota alla cifra):
- ✅ `gamma` (`23593:1336` · `2509` · `3798` · `5091`): **+604 · +321 · +325 · +289** come il kit. La card nascosta era un
  segnaposto con l'aspetto della sorella `mode-img-top`; ora è il clone della card di `brand` che rende
  `cards-detailed-bg-02` (589 · 298 · 302 · 266, già alla cifra), anche nelle bande chiuse (nascosta), e la `col` porta
  il `paddingBottom` delle sorelle. Link «Nascondi» con `020a-minus-m` (remota).
- ✅ `cerca-risultati` (`23596:38` · `1907` · `3446` · `4850`): **+616 · +333 · +317 · +317**. La `col` del collapse era
  vuota: ci va `cards-detailed-bg-stretched-00`, cioè il clone della prima card; bottone «Nascondi» + meno.
- ✅ `glossario` (`23596:179435` · `180303` · `181123` · `181988`): **+552 · +672 · +528 · +480**. Le tre voci del
  `#result-f` non esistevano: tre `card-default` coi testi del kit (nascoste nelle bande chiuse).
- ✅ `bacheca` (`23598:179928` · `180765` · `181527` · `182273`): **+315 · +111 · +111 · +111**. Il collapse dei filtri
  era una `col` vuota: tre `text-field` (Dal e Al con `012a-calendar-month-m` e nota `gg/mm/aaaa`, Codice Spedizione),
  impilati a xs e in una GRID 12 con span 3 da sm; l'istanza rende già 112/92 come la `.form-group-abs` del kit.
- ✅ **`bpol/conti`** (`23601:38` · `23608:1248` · `23608:2240` · `23608:3309`): **+624 · +388 · +324 · +324** come il kit
  (pannello 601 · 365 · 305 · 305, identico). Il pannello filtri non esisteva: `collapseFilter` (margini 8/16 fino a sm,
  16/4 da md) con `panel tone=default` e nello slot `Content` il frame `filters` — ricerca + leve `button-group-chip-single`
  (impilate fino a sm, GRID 4+8 da md), `select` e due `text-field` con € (GRID span 4 da sm), `button-solid` +
  `button-default` (pieni a xs). ⚠ Il pixel mancante: nel kit la `col-xs-12` del collapse è alta **1 anche da chiusa**,
  e in Figma è il `paddingBottom: 1` della riga del filtro — nella banda aperta va a 0, o il delta esce 625.
- ✅ **`bpol/carte`** (`23609:38` · `1896` · `3457` · `4997`): **+624 · +388 · +324 · +324**, stessa composizione di `conti`.
- ✅ **`vol-01`** (`23611:635` · `23614:38` · `23614:664` · `23614:1268`): **−716 · −368 · −345 · −345** come il kit. L'accordion
  ha `data-parent`, quindi nel kit se ne apre uno per volta: la versione aperta è lo stato raggiungibile — riepilogo del
  carrello aperto, «Il tuo preventivo» aperto, «Dati personali» chiuso (la banda chiusa mostra l'altro) — e la pagina
  **si accorcia**. Pannelli 86 + 230 · 190 · 166 · 166, icone `+`/`−` scambiate, corpo nuovo col paragrafo del kit.
  ⚠ **Le tre varianti `accordion=open` di `abstract-vol` erano sbagliate** (+212 · +160 · +195 contro +196 · +172 · +171):
  impaginate come md (link dentro il blocco del titolo), titolo del collapse su `title-medium-h2` 24/36 con la
  visibilità legata per errore a `has subtitle`, e la seconda voce della lista `FIXED` a 56 col `meta` acceso. Rifatte
  come «variante chiusa + blocco del collapse» (i figli della chiusa clonati con i `componentPropertyReferences`
  rimessi per camminata parallela, il blocco con 16 sopra, titolo `h5` 16/20, 8, lista in `HUG` senza meta): ora
  aggiungono **+196 · +172 · +171**, alla cifra. A md il blocco prende il posto del segnaposto `cart-detail` da 1 px.
  ⚠ Un corpo clonato dentro lo slot annidato si portava una larghezza di 1114 (la vista per percorso era guasta): il
  corpo si crea nuovo, non si clona.- **Difetto trovato di passaggio e corretto — `button-default`**: **tutte le 40 varianti** portavano sull'etichetta
  `.component/button/label/xs-hover` (14/30 sottolineato), anche a riposo e in taglia `default`, quindi un'istanza nuova
  rendeva 36 sottolineata dove il kit dà `.btn.btn-default` a **52** (2/24, 16/46). Ora: `default` → `label/md` (hover →
  `label/md-hover`, stile nuovo = md sottolineato con gli stessi legami), `xs` → `label/xs` (hover → `xs-hover`). Le
  **775 istanze sulle bande** avevano già lo stile giusto per override (censimento REST: 427 `md`, 346 `xs`, 2 senza
  etichetta), e lo stile cambiato sulla main non raggiunge le istanze esistenti: gate identico 4/4.
**Restano** i contenuti diversi dal pilota, da comporre voce per voce dal kit: `documentale` (3+1 accordion, tab da
valutare), `vol-01` (1+1 accordion e un collapse), `cerca-spedizioni` (2 accordion + 5 collapse), i sei collapse singoli
(`gamma`, `glossario`, `bacheca`, `conti`, `carte`, `cerca-risultati`), i tab di `brand` e `scheda-default`, e `posteid`
per ultimo (chiede componenti che non esistono).
- ⚠ **Il censimento conta per difetto dove i collapse sono ANNIDATI**: su `posteid` dentro l'accordion «Le tue credenziali
  SPID» ci sono i riquadri delle credenziali (tile affiancati da md, sotto-accordion a xs/sm) che a pagina chiusa non si
  vedono. Il contenuto aperto di `posteid` (+988,64 · +948,64 · +481 · +481) chiede componenti che in Figma non esistono.

⚠ **Un accordion aperto per pagina, non tutti** (direttiva dell'utente, 27/09): «bastava aprirne uno solo». Da qui in
avanti la banda aperta apre il **primo** item (e i «Mostra altri» che contiene). `documentale` fatto così: le quattro bande
aperte hanno il primo item aperto e gli altri due chiusi, Δ **+400,8 · +231,2 · +231,2 · +191,2** contro **+400,78 ·
+231,19 · +231,19 · +191,19** del kit (`sonda_aperto.mjs … '--solo=#collapse01, #doc-01-result'`). Da sm il secondo elenco
non ha stacco sopra: il margine 17,6 dell'ultima voce in doppia colonna è già nell'altezza. Le pagine fatte prima con tutti
gli item aperti (spedizioni, assistenza-chiamaci, scheda-default, landing, premium, gamma, cerca-risultati, glossario,
bacheca, conti, carte, vol-01, serv-online-pagamenti) **restano come sono**: sono fedeli, solo più lunghe del necessario.

✅ **Bande aperte ridotte a quelle che portano qualcosa** (direttiva dell'utente, 28/09: «togli le versioni aperte che
non danno valore aggiunto, al limite apri solo il primo accordion»). **Tolte 40 bande**: `serv-online-pagamenti` (il
pilota), `serv-online-spedizioni`, `assistenza-chiamaci`, `scheda-default`, `landing`, `premium` — tutte lo stesso
`pills-light-accordion-more.html`, sette voci identiche in `lorem`, e la prima nel kit è **già aperta a pagina chiusa** (Δ 0
col solo primo item) —, `gamma` e `cerca-risultati` (la card nascosta è la copia di una card che sta altrove), `glossario`
(card-default con testo finto), `bpol/carte` (stesso pannello filtri di `conti`). `vol-01` l'ha tolta l'utente.
**Restano** `documentale` (primo item), `bpol/conti` (pannello filtri), `bacheca` (filtri con date), `cerca-spedizioni`
(il dettaglio con la timeline: «Informativa», testo finto, richiusa).
- ✅ **`cerca-spedizioni`** alla cifra: Δ **+652 · +580 · +580 · +580** (`sonda_aperto.mjs … '--solo=#collapse-dettaglio-01'`).
  Da sm il wrap del pannello ha stacco 4, quindi il `collapse` porta `paddingTop 12`. Timeline `steps`, nota
  `body/medium/italic`, «Scarica»/«Condividi» `button-default` xs.
- ✅ **Tavole sovrapposte**: page `Pages` reimpaginata in una chiamata — righe a 80 con stacco 80 e altezza = la banda più
  alta, sezioni rifilate (+80), sezioni in fila con stacco 80 (sette si restringono a 4046). Zero sovrapposizioni, zero bande
  fuori sezione (REST).
- ✅ **Showcase centrata** (commento `brand` lg): lo slot `container` di **`content wrap=flat`** allinea al centro
  (`counterAxisAlignItems: CENTER`), così le colonne `col-structure` morsettate (`col-md-10 col-md-push-1` e `col-lg-10
  col-lg-push-1`) rendono 80 a md e 97 a lg come il kit, su `brand`, `scheda-default`, `form-01`, `form-02`, `form-privacy`,
  `vol-01`. `glossario` md/lg ha l'override `MIN` sullo slot (il suo `col-md-10` non ha push). ⚠ La REST ha letto `x 0` fino a
  che non ho toccato i consumatori: geometria stantia dopo la scrittura sulla main.
- ✅ **Link dentro un `<p>`** (rilievo dell'utente): nel kit sono **tutti** `#0047BB` sottolineati peso 400 (43 su 19 pagine,
  `tools/gate/__pa.mjs`). Riconosciuti per **contesto** (18 caratteri prima, 12 dopo, dal DOM), non per stringa: la stessa
  frase compare anche fuori dal link. **168 link** portati a sottolineato + `VariableID:9037:24464`, **96 occorrenze non-link**
  riportate allo stato della versione delle 20:36 (una prima passata per stringa ne aveva sottolineate di troppo). Verifica
  REST: 168/168 e 96/96. «Visualizza il contenuto nascosto» non era un link di testo: è il `title` (e il `<title>` dell'SVG) dei link a icona
  «mostra password», e la sonda l'aveva letto come testo (`textContent` include i `<title>`). Chiusa il 28/09, v. sotto.

✅ **I 5 commenti chiusi** (28/09, risposta scritta in ogni thread via REST; la spunta la fa l'utente, la REST non risolve):
1. **`menu` md e `menu-detail` md**: `#content-menu` alto fino al fondo (1258), fondo = solo il velo nero al 50% (il bianco
   pieno sopra lo nascondeva), rettangolo bianco `drilldown-panel` da 0 a 994 dietro le colonne, `drilldown-menu` largo 964 da
   30 e colonne `FILL` in altezza: il render combacia col kit (bianco a 5·29, azzurro da 676, velo 126 a 995+).
2. **`drilldown-item`** a riposo senza fondo (era un bianco legato a `9035:24442`); **`drilldown-layer`**: stacco delle voci
   2 (kit `li` margin-bottom 2, passo 42), padding laterale 0 e slot `Items` `FILL` (le voci attraversano la colonna, come
   l'evidenza `#F2F8FF` del kit), titolo avvolto in `drilldown-heading` con 24 di rientro. Istanze delle tavole menu
   riallineate (lo slot delle istanze teneva 4).
3. **`safari-toolbar`**: `Fill` del vetro spento nella pillola, sulle due varianti.
4. **`brand`**: showcase centrata (vedi sopra) e **grassetto «Pellentesque quis»** (`<strong>` del kit) come range
   `body/medium/bold` su `brand` e `scheda-default`, 8 bande (su `brand` sm/md/lg era regolare).
Cancello identico 4/4, due corse.

✅ **`menu` e `menu-detail` sm e lg allineati al kit** (28/09, richiesta dell'utente). Stessa ricetta di md, coi numeri del kit
misurati sul DOM: `#content-menu` fisso da 108 al fondo della finestra (916 a sm e lg), fondo = solo il velo al 50%, pannello
bianco `drilldown-panel` da 0 al bordo del container (**508** a sm, **994** a md, **1302** a lg), `drilldown-menu` a **14 · 494** (sm,
una colonna) e **138 · 1164** (lg, tre colonne da 388), colonne a tutta altezza. Render REST contro kit alla stessa larghezza:
bianco, azzurro della terza colonna e velo (126) negli stessi punti.
✅ **Contenuto del menu allineato al kit** (28/09, richiesta dell'utente). La tavola `menu` (il primo livello da solo) è
stata **tolta** (decisione dell'utente): nel kit quello stato non compare in nessuna pagina. `menu-detail` è ricomposto
col contenuto di `menu.shtml` su due set nuovi, `drilldown-section` (`tone=default|dashboard|detail`, slot `Objects`,
ancora `.drilldown-section-wrap`) e `drilldown-section-obj` (`heading=h3|h4|none`, slot `Content`, ancora
`.drilldown-section-obj`), dentro la variante nuova `drilldown-layer content=sections` (slot `Sections`). Ci sono anche il
separatore «Scopri l'offerta» rifatto in auto-layout con la label come property e la variabile `component/drilldown/inset`
(16 a xs, 24 da sm), ora legata anche al `paddingLeft` di `drilldown-item`: a xs le voci stavano a 24 dal bordo e il kit dà 16.
Altezze delle sezioni identiche al kit a md e lg. Rientro delle voci misurato sul render REST: **39 · 54 · 162**, identico al kit a
sm, md e lg; a xs la colonna è a x 2 larga 412, come nel kit. I due set sono nei blocchi di Navigation, e il «WIP» di `drilldown-menu` è tolto:
`state=root` resta, dichiarato «nel kit non compare», perché fa da default negli slot. Il cancello ora conta **200 bande**,
con base **4249262311 · 1137460233 · 4133719857 · 540341935**; il confronto per banda con la versione delle 20:04 dà
differenze solo sulle quattro `menu` tolte.

✅ **«Visualizza il contenuto nascosto» — le icone degli addon di `text-field`** (28/09, richiesta dell'utente). Nel kit la
stringa è il `title` dei link a icona dentro `.input-group-addon` (mostra/nascondi password, e l'occhio del riepilogo dopo
gli asterischi). Gli occhi c'erano già tutti in Figma, al posto giusto e col colore giusto (`#1A1C1E`, 24×24; il riepilogo a
76,5 contro 77, y identica). A essere diversa era la **geometria dell'addon**, misurata sul DOM
(sonda temporanea sul DOM, 414 e 1440, non conservata):

| addon nel kit | icone | dal bordo destro | dall'alto |
|---|---|---:|---:|
| `<a>` (`inline-block`, interlinea 28, `.icon` larga 30) | calendario, occhio, posizione | 11 | **9,141** |
| senza link | cartella (upload) | 11 | 7,5 |
| `<button class="btn-addon">` | info; l'occhio del login | 12 | 7,5 |

Figma rendeva tutte a 12/7. Su `text-field` (16 varianti) il `Trailing Icon` è ora largo **46** (`8 + 30 + 8`) con
`paddingBottom` 1 (il bordo dell'addon). Il `container` è largo 30, hugga, e ha il raggio 4 del link. Dentro, un frame
`link line-box offset` alto 3,28 sta sopra l'icona, legato al booleano nuovo **`has-link`** (default acceso): acceso l'icona
cade a 9,14, spento a 7,5. Spento su 32 istanze: info 12, cartella 8, euro 8 e l'occhio del login 4. Verificato nel plugin a xs e lg:
link 11/9,14, cartella e info 11/7,5. Cancello identico 4/4.
✅ **Chiuse le due voci che restavano** (28/09, «chiudi i residui»). Misure del kit sul DOM (414 e 1440):
- **pulsante info**: l'addon è `8 + 32 + 8`, il `.btn-addon` è 32×26 con un bordo trasparente da 1 e l'icona a +4, quindi
  12 dal bordo destro e y 7,5 (**7** in errore, dove il bordo sotto è da 2). Nuovo booleano **`has-button`** (default spento)
  su `text-field`: due fili da 1px, `border-left` e `border-right`, ai lati dell'icona dentro il frame `btn-addon`
  (padding 3+3), che portano l'area a 32. Acceso sulle 12 info e sui 4 occhi del login, il cui `<butto` rende come un `.btn-addon`.
- **«€» di «Importo 1»**: nel kit è testo (`&euro;`), `8 + 10,64 + 8`, Inter 16 `#555555` (`#909194` da disabilitato), col
  centro del glifo a **19,5** (19 da disabilitato). Sugli 8 campi l'icona euro è spenta e acceso il **suffisso**, che il
  componente aveva già col «€».
- **Il `paddingBottom` degli addon è ora lo spessore del bordo inferiore** del campo: 1 nelle varianti `default/none`, 2
  nelle altre. Vale per il `Trailing Icon` e per l'istanza interna di prefisso e suffisso, portata da 42 a 40 (il frame
  esterno senza padding). Prima il testo stava 1,5 più in alto; 8 prefissi «€» portavano in più un override 2, riportato al valore della main.

Verifica nel plugin a xs e lg, contro il kit:

| addon | dal bordo | alto / centro |
|---|---|---|
| link | 11 | 9,14 (8,64 col bordo da 2) |
| info | 12 | 7,5 e 7 in errore |
| cartella | 11 | 7,5 |
| suffisso «€» | 337 / 8 | centro 19,5 e 19 |
| «+39» | 8 | centro 19,5 e 19 |

Censimento REST sulle 200 bande: 56 prefissi e suffissi visibili, **56** coerenti col bordo. Cancello identico 4/4.

✅ **28/09 — commenti Figma «lunga», «troppo lunga», «tagliata» e regola del primo accordion.**
- **`minHeight` solo sulle bande xs** (direttiva dell'utente): tolto da 53 bande sm, 53 md e 53 lg. Le `menu-detail`
  restano `FIXED` al viewport (sono una finestra, non una pagina). Si accorciano le pagine corte: `assistenza-recupero-credenziali`,
  `bacheca`, `form-02`, `form-esito-01`, `login`, `posteid`, `appuntamenti-home`.
- **«tagliata» (`brand` lg) non era un taglio**: la board rendeva 1024 perché il `body` era fermo a **759** e il `minHeight`
  lo copriva. Stessa cosa su `scheda-default` lg (`body` a 665, i figli ne sommavano 10 922). Sbloccati: **5087,25** e
  **10 557,6**. Controllo su tutte le bande «`body` contro la somma dei figli in flusso»: nessun'altra incoerente.
- **`cerca-spedizioni`**: le quattro bande chiuse le ha tolte l'utente («non servivano»), quindi il cancello scende a
  **196 bande** (conta i nomi senza «aperto»). Base: **2416421249 · 1939563854 · 1220566705 · 760457131**.
- **Primo accordion aperto** (direttiva ribadita): su `cerca-spedizioni — * aperto` «Informativa sul cerca spedizioni» ora è
  aperta e «Legenda» chiusa (stesso testo segnaposto). Crescita **+360 · +192 · +192 · +168**, identica al kit
  (`sonda_aperto.mjs --solo=#collapse01`). `documentale` apre già il primo; `bacheca` e `bpol/conti` aprono un collapse di filtri.

## §124 — Utility browser: versioni aggiornate dai kit Apple (in coda, 26/09) — ✅ chiusa il 27/09

Richiesta dell'utente: vedere se esistono versioni aggiornate delle utility browser su macOS 27, iOS and iPadOS 27 e
Safari (community Figma). Stato misurato: **nel file non c'è nessuna utility browser** riconoscibile dal nome (ricerca
REST su tutte le page, bande comprese: zero nodi e zero componenti remoti con safari/browser/status bar/window/mockup…),
e il file è abbonato solo alle due library Poste. Fra le library disponibili all'organizzazione ci sono già **iOS and
iPadOS 27** e **macOS 27** (oltre alle 26); **Safari** non è fra le library: è un file community da duplicare.
Aggiornamento (26/09): le utility esistenti sono in **«UI Library - Corporate»** (`utility-safari-navigation-bar-iphone`,
402×62, **solo la barra di stato**; `-ipad`, 1024×72, barra in alto del disegno pre-iOS 26), library non collegata a questo
file. Il file **Safari (Community)** (`5tlGmjRtutrwrLpGYRPTM7`, non pubblicato) ha il disegno attuale: `Toolbar - Bottom -
Safari` (86 · 50 ridotta · Loading, property URL), barra di stato 62, home indicator 34, set `Safari` iPhone 402×874.
**Decisioni dell'utente**: fonte = kit **iOS and iPadOS 27** (istanze remote); le barre **spingono la pagina** (le bande
xs crescono; il cancello va rifatto sul nuovo baseline, e la crescita dev'essere identica su ogni banda). Da applicare a
**tutte le bande xs**, eventualmente sm. ⏸ In attesa che il kit iOS 27 sia **collegato al file** (oggi risulta solo
disponibile: da script non si collega e la ricerca non ne dà le chiavi).

✅ **Eseguita il 27/09.** L'utente ha appoggiato sulla page `Extra` due istanze remote del kit iOS 27 — `Status bar -
iPhone 17 Pro` (402×62) e `Accessory Bar - iPhone/URL` (402×48). Ne sono nati due componenti locali, costruiti su
istanze remote (la regola degli asset è rispettata: niente è ricostruito):
- **`safari-status-bar`** (`23553:120`): `Status bar - iPhone`, senza fondo (la pagina si vede sotto, come nel kit);
- **`safari-toolbar`** (`23553:135`, 86): `Toolbar - Bottom - Safari` (indietro · indirizzo `poste.it` con lettura e
  ricarica · altro) con dietro `Scroll Edge Effect - Soft` (`Edge=Bottom`) e sopra `Home Indicator` ancorato al fondo.
⚠ **La prima versione era sbagliata**, e l'ha detto l'utente appoggiando su `Extra` l'esempio `Safari` del kit
(`23556:131919`): avevo usato `Accessory Bar - URL`, che è la barra della **tastiera** mentre si scrive l'indirizzo, e
la `Status bar - iPhone 17 Pro` con la Dynamic Island disegnata dentro (nell'esempio la disegna la cornice). I pezzi
giusti stanno **dentro** il componente `Safari`: rifatto il contenuto dei due main, le altezze restano 62 e 86 e il
cancello è identico. *Un pezzo con la forma giusta e il nome plausibile non è il pezzo giusto: il riferimento è la
composizione del kit, non l'elenco dei suoi componenti.*
Applicati alle **51 bande xs**, in testa e in coda al flusso: **+148 su 47 bande**, **+54** su `form-esito-01` (pagina
corta, prima tenuta a 896 dal `minHeight`), **0** su `menu` e `menu-detail`, che sono alte un viewport: lì la toolbar è
`ABSOLUTE` ancorata al fondo (`MAX`) e il pannello `#content-menu` è sceso di 62 sotto l'header. Sezioni della page
`Pages` ricollocate a righe (stacco 80, margini 80), zero sovrapposizioni. **Nuovo baseline del cancello**, parte 0:
**2219740741** (somma 215 041,8493); le altre tre invariate (2106819070 · 922286886 · 2391667777). Non applicate: le
bande sm (iPad) e i drawer.

✅ **Barre fisse in vista prototipo (27/09, richiesta dell'utente).** Nel flusso le barre spingevano la pagina ma
scorrevano con lei: in prototipo la toolbar si vedeva solo in fondo. Ora su **65 frame xs** (le 51 bande, le 13 aperte e il
pilota aperto, che le barre non le aveva e le ha ricevute: +148) nel flusso restano `status-bar-safe-area` 62 e
`toolbar-safe-area` 86 (vuote, `FILL`), e le due istanze sono gli ultimi due figli, `ABSOLUTE`, `STRETCH/MIN` e
`STRETCH/MAX`, con `numberOfFixedChildren = 2`. `scrollBehavior` in questo runtime **non esiste**. Guardia per frame
sull'altezza, cancello identico 4/4, resa sulla tela identica (screenshot di `documentale — xs`). ⚠ Da verificare
**nel prototipo** con il preset iPhone 11 Pro Max: il dispositivo del prototipo non si imposta da script.

✅ **`safari-toolbar` diventa un set** (27/09, richiesta dell'utente): `state=default` (86, stesso id `23553:135`, le 65
istanze non si muovono) e `state=minimized` (50, `Toolbar - Bottom - Safari` `State=Minimized` del kit iOS 27, effetto di
bordo stirato a 50, home indicator al fondo). Il prototipo non si anima allo scroll: trigger accettati `ON_CLICK · ON_HOVER ·
ON_PRESS · ON_DRAG · ON_MEDIA_END · MOUSE_* · AFTER_TIMEOUT`, `ON_SCROLL` rifiutato (misurato). ⚠ Lo screenshot del set
disegna lo `Scroll Edge Effect` a metà su fondo grigio: geometria giusta, sulle bande la resa è pulita.

✅ **Vetro dietro la barra di stato** (27/09, rilievo dell'utente): `safari-status-bar` ha in fondo alla pila lo `Scroll Edge
Effect - Soft` remoto con `Edge=Top`, `ABSOLUTE` `STRETCH/STRETCH` 414×62. ⚠ Nello stesso giro una rimozione delle barre,
rifiutata dall'utente, risultava **applicata** (parte 0 tornata a 1622668577, l'impronta di prima delle barre): ripristinate
su 66 frame (+148 su 63, +54 su `form-esito-01`, 0 sui due menu), cancello di nuovo **2219740741** alla cifra.

## §125 — Larghezze delle bande (26/09) — ✅ chiusa

✅ Decise e scritte in `CLAUDE.md` (xs 414, sm 768, md 1024, **lg 1440**). Eseguita la migrazione di lg: 51 bande + la banda
aperta a 1440, sezioni allargate e ricollocate con gli stacchi di prima (160 e 140: ⚠ non gli 80 della regola della
tavola, già così prima), variabili `tech/viewport/default-width` lg 1440 e `default-height` 896 · 1024 · 1366 · 1024.
Altezze identiche su tutte e quattro le parti (il kit non cambia altezza fra 1334 e 1440 su nessuna pagina); impronta
della parte 3 nuova, **1060848150**, perché la riga porta la larghezza. Quattro larghezze `FIXED` 1334 portate a `FILL`
(`hero-homepage` su `landing`/`premium`/`milano-cortina`, `hero-content-double` su `hub-scheda`) e il `heading` di
`content-cards wrap=standalone` sulla main. ✅ `tech/container/default-width` a xs **390 → 414** (27/09): zero consumatori diretti su 141 949 nodi delle bande
(REST) e sulle page di libreria, nessun alias entrante. Con la board di default a 414 il container fluido è largo 414,
coerente con `744 · 964 · 1164`, che da sm sono la scatola col padding.

## §126 — Stress test di larghezza (26/09): xs non si adatta, sm/md/lg sì — ✅ chiusa il 28/09 (residui nominati e dichiarati)

Metodo (`tools/gate/figma_rest.py sbordi`, `tools/gate/stress_confronto.py`, kit a 11 larghezze con
`tools/gate/sonda_altezze_larghezze.mjs`): tutte le bande di una banda portate a un bordo del breakpoint in una scrittura,
lettura REST, confronto con la base su **sbordi nuovi** (percorsi che escono dal ritaglio solo alla larghezza di stress)
e su **crescita d'altezza** contro quella del documento del kit fra le stesse due larghezze; poi ripristino (cancello
identico dopo il ripristino). ⚠ La REST dà per uno SLOT la scatola della main (lo slot `header` largo 1200 su 414):
gli slot si attraversano. Esiti:

| banda | bordo | sbordi nuovi | altezze come il kit |
|---|---|---:|---:|
| xs | 360 | 219 | 1 / 51 |
| xs | 767 | 44 (caroselli: slide `FIXED` 321, `carousel-services-item`) | 16 / 51 |
| sm | 991 | 0 | 45 / 51 → **51 / 51 al netto di un difetto del kit** (27/09): `index` −246 e `home`, `conti`, `carte`, `brand` −20 sono i caroselli `slick`, che a 991 esatti passano al layout md (breakpoint esclusivo contro `max-width: 991` del CSS; a 990 il kit è identico a 768) — CENSIMENTO §53 |
| md | 1199 · 992 | 0 · 5 (`hero-homepage`, `hero-content-double` `FIXED`) | 50 / 51 |
| lg | 1920 · 1200 | 0 · 25 decorativi (`pic-holder`, bolle, rail di Concept B) | 50 / 51 |

**Cause a xs, dal censimento dei legami di larghezza sulle 51 bande** (dati in scratchpad `stress/censimento_xs.json`):
1. **soglie di wrap a 360** (`tech/grid/wrap/min-width/*` 72 nodi, `tech/grid/width/content/col-6` 4,
   `component/list-file/tailback-min-width` 4): a 360 di board il contenuto è 336 e il `minWidth` sborda. ⚠ È il limite
   che questo file dichiarava «latente»: con le board libere nel breakpoint non lo è più. Una soglia a xs **non esiste**
   (l'intervallo è vuoto: per impilare a 767 servirebbe > 359,5, per non sbordare a 360 ≤ 336): il carrier è la **banda**
   — riga `VERTICAL` a xs sulle composizioni di pagina, variante `breakpoint` dove c'è — ed è una decisione da prendere
   perché rovescia il corollario «VERTICAL per banda è un trucco».
2. **misure di componente tarate su 414**: `component/toggle-group/inline/item-max-width` 354,
   `component/card/detailed/heading-max-width` 356, `component/abstract/advantage/specs-max-width` 351,
   `tech/viewport/default-width` usato come morsetto su 5 nodi.
3. **`FIXED` non legati a misura di 414**: `col` 356/358/313/390, `card-service`/`card-default_icon`/
   `card-picture_stretch`/`panel`/`slick-dots`/`carousel-dots` 390, `card-default_news`/`card-comparison` 321,
   `bg` e `::before · pattern top` 414, `tile-field`/`toggle-group`/`viewport-frame` 356, celle di tabella.
4. **board tagliate a un'altezza fissa** (`menu`, `menu-detail`: 736 · 1194 · 1024 · 1334, le vecchie altezze di
   viewport scritte a mano).
Legittimi e da non toccare: i limiti del breakpoint (`tech/viewport/min|max-width`, `tech/container/min|max-width`) e i
tetti a 743 delle `tech/grid/width/content/*` a xs, che non mordono mai.

**Eseguito il 26/09 (decisioni dell'utente: VERTICAL a xs, FILL tranne le slide, via il valore a xs, altezze di board
al viewport).**
- 28 righe di pagina e poi altre 20 portate a `VERTICAL` a xs coi figli `FILL`/`HUG`; lo stacco verticale travasato dal
  `counterAxisSpacing` all'`itemSpacing` (col legame, dove c'era). Le variabili di wrap `tech/grid/wrap/min-width/*` e
  `component/list-file/tailback-min-width` valgono 0 a xs; 4 legami `col-6` sciolti.
- ⚠ **`FILL` su un figlio di una riga `HORIZONTAL` con fratelli** lo fa spartire (`layoutGrow`) e lo stringe: 61 nodi
  crollati (390 → 35) al primo tentativo, ripristinati. Il `FILL` va solo dove il nodo sta da solo o dopo aver impilato.
- `component/toggle-group/inline/item-max-width`, `component/card/detailed/heading-max-width`,
  `component/abstract/advantage/specs-max-width`: a xs puntano a `tech/grid/width/content/col-12` (743, tetto che non
  morde). `carousel-services` xs senza i morsetti a `tech/viewport/default-width`.
- `minHeight` di **224** board legato a `tech/viewport/default-height`: 18 pagine corte portate al viewport (form,
  esiti, login md, bacheca md/lg…). `menu`/`menu-detail`: altezza **legata** (erano 736 · 1194 · 1024 · 1334 a mano).
  Drawer (frame `NONE`): altezza almeno il viewport, **lg portato a 1440** (era rimasto a 1200 dalla migrazione),
  `page-shell` e `.scrim` a `STRETCH/STRETCH`, `offcanvas` a tutta altezza. Sezioni ricollocate, zero sovrapposizioni.
- Trovato di passaggio: 19 `list-item` con `Content` **`FIXED 24`** in override (la main è `HUG`): su `brand` la prima
  voce della lista va su due righe e usciva dalla scatola, nascosta da un'altezza `FIXED` della card che era il valore
  del kit (589). Riportati a `HUG`; brand xs identico alla base.
- Cancello a 414 identico alla base su tutte le bande, salvo le 18 portate al viewport e i menu:
  **2855453306 · 2106819070 · 922286886 · 2391667777**.

**Ri-corsa xs a 360**: sbordi nuovi **219 → 172**, altezze come il kit **1 → 2 / 51**. Aperto:
- **uno scarto costante di −20** su una dozzina di pagine (assistenza-*, cerca-*, serv-online-*): causa comune da trovare;
- `col` `FIXED` su `cerca-mappa` (42 sbordi), `text-field` nei pannelli di `cerca-spedizioni` e form (29),
  `carousel-services-item` (15, slide: eccezione dichiarata), `circle-holder` dell'hero (12), `tile-field` (10);
- bpol `conti`/`carte` crescono di 345/369 dove il kit dà 10/68: i `Fields` di `tile` a xs sono **due colonne**
  (`col-xs-6`, 170+16+170), su uno SLOT non si può fare `GRID`, e restano `FIXED 356/170` — carrier da decidere
  (righe a coppie `FILL` dentro lo slot, o un asse della main);
- menu a 360: altezza legata al viewport, il contenuto sborda di 54 (`drilldown-layer`).

**27/09 — il −20 costante era il copyright del footer.** Nel kit «© Poste Italiane 2025 - Partita iva : 01114601006» è
un testo solo, largo **338,83** (14/ls 0,3), e a 336 va su due righe (244 + 91): +20. In Figma la riga `Copyright` è
tre TEXT in una riga `HORIZONTAL` senza wrap. Portata a `WRAP` (stacco 0, centrata) sulle 4 varianti xs dei footer;
la variante `area=funnel` **divergeva dal kit** (spaziatura 0 invece di 0,3, «2026», «iva:») ed è stata allineata allo
stile e al testo di `area=pubblica` su tutte le bande (224 istanze coerenti, nessun override). Il punto in cui va a capo
è diverso (Figma: dopo «2025», kit: dopo «iva :»), l'altezza no. Stress a 360: **altezze come il kit 2 → 30 / 51**.
Aperto dal conto per blocchi (`tools/gate/sonda_blocchi.mjs`): su `b04` l'hero cresce 62 contro 42 del kit e il footer
0 contro 20 (si compensano); `hub-scheda` e `bacheca-messaggio` +37/+39; `bpol/*` (i `Fields`), `ui-elements-form`,
`scheda-default`, `menu`, `cerca-spedizioni`, `a02`, `index`, `home`, `appuntamenti-home`, `assistenza-chiamaci`,
`bacheca` fra −48 e −266.

**27/09, stesso giro — le soglie di wrap scritte a mano.** Il censimento dei `minWidth` oltre 336 sulle 51 bande xs
(REST) dà 268 nodi: 200 sono il pavimento del breakpoint legato a `tech/viewport/min-width` (legittimi), **68 sono
letterali** (356 · 348 · 360 · 390) in 21 righe `WRAP`. Nove righe portate a `VERTICAL` (distacco travasato, figli
`FILL` senza `minWidth`). Le altre 12 sono lo slot `columns` di istanze di `.grid-row`, dove il `layoutMode` non si
scrive: **`.grid-row` ha ora l'asse `breakpoint`** (`sm-md-lg` le cinque ricette di prima, `xs` = `base` con lo slot
verticale), lo slot `columns#17982:9` è uno solo e il contenuto è rimasto su 12 istanze su 12. Template Code Connect
aggiornato (l'asse non cambia il markup, si legge e si dichiara), fotografie dei gate rigenerate dalla REST: enum 195
template senza deriva, varianti 0 problemi. Cancello a 414 identico. Stress 360: sbordi nuovi 172 → **118**, pagine
come il kit **31/51**. Il confronto per blocchi (kit `tools/gate/sonda_blocchi.mjs --tutte` contro Figma via REST, con
`header`/`footer` letti sull'istanza dentro lo slot) lascia, per causa da trovare:
- `ui-elements-form` passa da −267 a **+661**: prima i campi sbordavano, ora vanno a capo più del kit — da misurare
  campo per campo (`tools/gate/sonda_delta.mjs`);
- `bpol/*` +321 (i `Fields` a due colonne, v. sopra);
- `content-multiwrap` −72 su `a02` e su uno dei due di `scheda-default` (le tre `card-reactive` con `minWidth` 360:
  quella rimasta sta dentro una main), `index` −36;
- `slick-h-scroll` −54 su `home` e `brand`, −24 su `index`; `appuntamenti-home` −60; `assistenza-chiamaci` −53;
  `bacheca` −48; `hub-scheda` +30 ×2 e −24; `bacheca-messaggio` +39; `bpol/carte` `content-main` +34; `form-esito-01`
  −24; `posteid` −22; `b04` hero +20.

**27/09, terzo passaggio.** Stress 360: sbordi nuovi 118 → **100**, pagine come il kit 31/51; `ui-elements-form` da +661 a
**−72**. Chiusi:
- **soglie a mano sotto i 336** (il censimento di prima guardava solo sopra): 11 righe `WRAP` — 5 impilate
  (`cerca-mappa-risultati`, `cerca-risultati-luoghi`), 5 `.grid-row` su `breakpoint=xs` (landing, premium, profilo,
  bacheca-messaggio), e la riga `col-xs-6` dei `square-control` di `ui-elements-form` su una **GRID 2 colonne** (a 360
  i controlli 4:3 stavano uno per riga e crescevano di 99 ciascuno);
- **i `Fields` di `tile` su bpol** (10): lo slot non accetta la GRID, un frame **dentro** lo slot sì — `row` in GRID 2
  colonne col primo campo su due. bpol/conti ora cresce come il kit (68);
- **`keybtn` di brand**: `FIXED` 114×144 → `FILL` in larghezza (tre terzi, come `col-xs-4`) e `HUG` in altezza con
  l'avanzo come `paddingBottom`;
- **`embed-video`**: rapporto 16:9 bloccato su main e istanze (`lockAspectRatio`), l'altezza segue la larghezza (a 360:
  302 × 169,875 come il kit).
**Dichiarati, non difetti**: i caroselli `slick` (home, brand, index, a02, `scheda-default` e le `slide` di carte:
nel kit la slide è l'83% del contenitore, in Figma resta fissa per la decisione «FILL ovunque, tranne le slide»).
Restano: `form-esito-01` (titolo che in Figma va a capo e descrizione che no), `appuntamenti-home` (h3 e indirizzo
della card), `assistenza-chiamaci` (`media-left`, h2 «Cliente Business»), `hub-scheda` (`p` di `box-editable-area`
+96 contro kit), `b04` (le specifiche boxed), `bacheca-messaggio` (+39), `cerca-mappa` (25 sbordi di `col` `FIXED`),
`home` (`circle-holder` dell'hero, 12 sbordi).


**27/09, quarto passaggio.** Stress 360: sbordi nuovi 100 → **52**, pagine come il kit 31 → **32/51** (da rimisurare:
l'ultimo giro di correzioni è posteriore alla corsa). Chiusi:
- **card appuntamento** (`card-appointment-office`, `-consultant`): le righe `col-xs-7`/`col-xs-5` (indirizzo, etichetta
  col tag/icona) erano `FIXED 197,67`, cioè la misura di 414. Ora sono **GRID 12 colonne** (gap legato a
  `tech/grid/gutter-width`, span 7/5, traccia di riga `HUG`) e l'intestazione porta i 16 del `me-3` come `paddingRight`
  (nel kit l'`h3` inline va a capo perché il suo margine destro sta sulla riga). ⚠ A md/lg il kit dice `col-md-8/4`: lo
  span non si lega a una variabile (`setBoundVariable('gridColumnSpan')` → «Unknown field», provato), quindi resta 7/5 a
  tutte le bande — a md/lg la card è pareggiata `FIXED 275` e il testo non muove niente, ma è una differenza di
  larghezza **dichiarata**. ⚠ Convertendo a GRID il frame resta `FIXED` in altezza e la traccia nasce `FLEX`: vanno
  portati a `HUG` tutti e due, o il contenuto cresce e la riga no;
- **`media family=object`**: `media-body` `HUG` con testi `WIDTH_AND_HEIGHT` non andava mai a capo. Ora `FILL`, testi
  `HEIGHT`, `ms-2` (8) a sinistra e il `margin-bottom` del `p` (8) in fondo: a 360 il blocco cresce 53 come il kit;
- **`outcome` xs**: `Description` `FIXED 390` → `FILL` (kit `col-xs-12`);
- **`hero-content-double` xs**: `FIXED 412` (la somma del contenuto a 414) → `HUG`;
- **`cerca-mappa`/`-risultati`**: la barra filtri è `col-md-10 p-0` in una riga a margini negativi, cioè a tutta
  larghezza: slot `container` a padding 0 su quelle due bande, `col` `FILL`, e `row-cards` col proprio padding legato a
  `tech/grid/margin`;
- **righe `.grid-row sm-md-lg` con figli `FIXED 356` sulle bande xs** (9 su `ui-elements-form`, 1 su `login`, 1 su
  `bpol/conti`, 1 in `box-summary_account` di `bpol/carte`): `breakpoint=xs`, figli `FILL`;
- **righe `gx-3` negli slot `Fields` di `bacheca`**: `FIXED 313` (slot + 16 dei margini negativi) → `FILL` con le colonne
  a padding 0 (il −8 della riga annulla l'8 della cella);
- **`text-field-otp`**: `label-container`/`supporting-text-container` `FIXED 321` → `FILL` sulle 6 varianti;
- **`card-bg-config-01`** xs/sm: `heading` `FIXED 372` → `FILL`;
- **`bpol/carte`**: intestazione e binario del carosello `FIXED 390` → `FILL` (le slide restano fisse);
- **`bacheca-messaggio`**: il segnaposto `img-responsive` 1090×300 → `FILL` col rapporto bloccato;
- **`posteid`**: i `box-rack` `FIXED` all'altezza del kit (97/119) → `HUG` col residuo nel `paddingBottom` (29, 27: i 2px
  di differenza sono l'interlinea del valore, 24 in Figma contro 22 per riga nel kit — aperto, v. sotto); il logo SPID è
  un `img-responsive` (`FILL`, tetto 172, rapporto bloccato): −4,49 come il kit.
**Dichiarati, non difetti**: il cerchio dell'hero Concept A (`picture::before` 530px fissi, ritagliato da `<main>` anche
nel kit, 12 sbordi); il bottone di `card-posteid-data` (309 fisso anche nel kit, sborda dalla card a 360); le tab di
`documentale` (scorrono); i caroselli `slick` (a02, scheda-default, index, home, brand, bpol/carte).
Restano aperti: `ui-elements-form` −48 (da cercare fra i blocchi: le foglie tornano), `bacheca-messaggio` +24, `b04`
hero +20, `brand` (`content-panel` −24, `content` +20), `scheda-default` pannello +24, `menu` −198 (drilldown),
l'interlinea del valore di `card-posteid-data` (24 contro 22). Cancello a 414: parte 0 **1622668577** (somma
207883,8494: le 51 bande xs identiche alla base dello stress alla cifra; lo scarto di 0,0117 in somma sull'impronta di
inizio giro è un relayout rinfrescato, non geometria) · 2106819070 · 922286886 · 2391667777.

**27/09, quinto passaggio.** Stress 360: sbordi nuovi 52 → **48**, pagine come il kit **37/51**. Chiusi:
- **`bacheca`** (−48 → 0): le 24 istanze di `tile-field` (6 per banda) portavano gli slot `Label`/`Value` in override
  `HUG` contro la main `FILL`, quindi il valore restava largo 269 in un campo da 243 e non andava a capo. Riportati a
  `FILL` sulle quattro bande; unico consumatore con quell'override in tutto il file (censimento REST sulle 204 bande);
- **`b04`**: i testi dei tre box di `abstract-advantage` erano quelli di `content-hero-00` («150Gb in 4G+», «Costo
  mensile», «€8,99 e SMS»), non quelli della pagina («50Gb in 4G+», «A partire da», «€6,99»). Allineati sulle quattro
  bande: il +20 dell'hero a 360 era il terzo box che andava a capo su testi non del kit. *Un difetto di contenuto si
  presentava come un difetto di riflusso*;
- **`brand`**: tre testi della tab verticale e l'`option` della select `FIXED 356/272` → `FILL`;
- **`card-bg-config-01_stretch`** xs/sm: `heading` `FIXED 372` → `FILL` (gemello di `card-bg-config-01`).
**Dichiarati**: `bacheca-messaggio` +24 — la nota legale in corsivo 13,6/24 va a capo una riga in più in Figma a
larghezza identica (302 contro 301,75 del kit): rasterizzazione, non modello; `scheda-default` +24 — il testo attorno
al float dell'immagine è diviso a mano in due TEXT tarati su 414 (un float CSS non ha un equivalente in auto-layout);
`menu` −198 — la board è alta un viewport per decisione, il contenuto scorre.
Aperti: `ui-elements-form` −48 — ⚠ **la prima diagnosi era sbagliata**: attribuiva il −60 alle pillole «Popover» e
«Modals», che la vetrina **esclude di proposito** (decisione dell'utente del 05/09, tagli dichiarati in
`tools/ssi_inline.py`, ribadita il 27/09: le modali non vanno in Figma, il popover solo eventualmente aperto). Le sonde
le vedevano perché chiamavano `ssi_inline.py` con `pages/…` invece di `/pages/…`, e il taglio si applicava solo al
percorso con la barra: **corretto lo strumento** (percorso normalizzato). La causa vera del −48 è da ricercare con la
sonda corretta; `landing`/`premium` −15,5 (nella coppia `content-multiwrap`, da isolare); `posteid` +5,7 (interlinea del
valore 24 contro 22 e la colonna del logo). Cancello a 414 invariato: 1622668577 · 2106819070 · 922286886 · 2391667777.

**28/09, sesto passaggio — i tre aperti ri-misurati a 360** (board ridimensionate e riportate a 414, altezze lette
dal plugin dopo un relayout forzato: la prima lettura dopo il resize era la geometria a 414).
- `landing` e `premium` **chiusi**: `main` 11537,49 contro 11537,47 del kit, footer 285 = 285. Il −15,5 è stato
  assorbito dai giri del 27/09.
- `posteid` **chiuso**: `main` 1511,99 contro 1511,97, blocchi 59,79 e 1298,2 contro 59,78 e 1298,19.
- `ui-elements-form` da −48 a **−20,4**, tutto nel pannello «GenericForm - OtherElements» (gli altri nove tornano,
  «Table» ha un −1,51 **costante** alle due larghezze, quindi non è dello stress). Le tre cause, per fieldset:
  - **box-frame, −20 — dichiarato**: a 360 i due testi sono larghi 218 in tutti e due i lati, e «11 Settembre 2023,
    10:40. Viale» misura **218** in Figma (Inter 14, `ls` 0,3): ci sta, mentre Chromium la manda a capo. Tre righe nel
    kit, due in Figma. È rasterizzazione alla soglia, la stessa classe di `bacheca-messaggio`;
  - **tag, +2,5 — corretto**: il `tag-wrap` usava 4,5 (lo spazio orizzontale fra due `inline-flex`) anche come stacco
    verticale. Nel kit le righe di tag stanno a passo **26** (tag 24 nella line box di 24, più i 2 di fondo): stacco
    verticale portato a **2** sulle quattro bande. A 414 i tag stanno su una riga, quindi il cancello non si muove;
  - **fs-small, −1 — dichiarato**: nel kit la riga dei criteri password è alta **21 per riga**, perché la line box la
    decide lo strut del blocco (`.object-state`, 16 con `line-height: normal`) e non lo `span` 14/20. In Figma la
    riga è 20 più 1 di padding: esatta su una riga, un pixel corta per ogni riga in più. Portarla a 21 vorrebbe dire
    staccare lo stile di testo per un pixel che morde solo sotto 414.
  Cancello a 414 identico alla base (2416421249 · 1939563854 · 1220566705 · 760457131).

**27/09 — popover: decisione e correzione pronta.** L'utente: le modali in Figma **no**; il popover solo se sensato
aperto. Valutato con la misura (`tools/gate/sonda_popover_pos.mjs`, `scratchpad/popover-pos.json`, un popover aperto
per volta, 414/768/1024/1440): **la pillola aperta non si costruisce**. Nel kit si apre un palloncino per volta (sei
stati × quattro bande) e 4 inneschi su 6 lo aprono **fuori dallo schermo** a xs (difetto del kit, CENSIMENTO §52):
riprodurlo vorrebbe dire documentare un difetto. Resta il fatto utile, costante a tutte le bande: il palloncino si
**centra sull'innesco** e sta a **10px** (la freccia) dal suo lato.
✅ **Eseguito il 27/09 sera** (dopo il reset del limite del connettore): punto 2 sulle quattro varianti, punto 1
ritirato. Prova: istanza usa-e-getta `placement=right`, titolo «Dismissible popover», 115 caratteri → **167×227** in
layout, **169×229 dipinto** contro **168,94×229** del kit (lo 0,06 è la larghezza del testo del titolo: 137 in Figma,
136,94 in Chrome); senza titolo resta 142×100. Shot «dopo» dalla REST contro `prima_*`: **identici al pixel** sulle
quattro varianti. Il verbale di prima:
1. ~~bordo `OUTSIDE` → `INSIDE`~~ **RITIRATA dopo lo shot** (rilievo dell'utente: «se cambi il bordo ne modifichi
   l'aspetto»). Misurato a ×4 (`scratchpad/popover-shot/`, `prima_*` da REST, `kit_*` dal DOM a 1440): fondo dipinto
   **142 in tutti e due**, bordo semitrasparente **fuori** dal fondo in tutti e due. Il kit dichiara
   `background-clip: padding-box`, cioè proprio il bordo che non si stende sul grigio: **`OUTSIDE` è la sua
   traduzione**, e `INSIDE` avrebbe messo il nero al 20% sopra `#5D5E61`, cancellando il filo chiaro. Il 142×100 in
   layout è solo l'ingombro, che su un overlay posizionato non decide niente. *La ricetta della superficie vale per i
   pannelli OPACHI su fondo pagina; un bordo semitrasparente con `background-clip: padding-box` è l'altro caso.*
   Il residuo della **freccia 1px più corta** è chiuso il 27/09: i due vettori erano 22×10 e 20×9, portati a
   **22×11 e 20×10** con la base ferma sul palloncino; punta grigia misurata a ×4 **9,75 contro 9,75** del kit sui
   quattro lati (prima 8,75), shot in `scratchpad/popover-shot/freccia/` (`prima_*`, `dopo_*`);
2. il `Title` è `FIXED 99` e va sempre a capo; nel kit `.popover-title` segue il testo e allarga il palloncino
   (168,94 con «Dismissible popover»), mentre `.popover-content` resta 140 (`core.css:9833`): `Title` in
   `WIDTH_AND_HEIGHT` con `maxWidth = 244` (276 del tetto − 2 di bordo − 2 di padding − 28 di padding del titolo).
Prova dopo la scrittura: istanza usa-e-getta `placement=right`, `has-title`, titolo «Dismissible popover», testo di
115 caratteri → **168,94 × 229** come il kit da sm (oggi 142×257; in layout 166,94 × 227, perché il bordo resta
fuori). Poi lo shot «dopo» dalla REST contro `prima_*` (senza titolo deve essere identico al pixel), e il cancello.

**27/09 — progress bar `overlap-extra` (✅ chiusa).** Nel kit la traccia di `.progress-extra` è la colonna **−60** e i
segmenti sono **percentuali della traccia** (100% e 94%), col segmento extra fisso a **55** a +5 dalla traccia. In Figma
la traccia era già giusta, ma lo slot `Segments` era largo quanto la barra e i segmenti `LEFT` con le larghezze di 414:
a 360 uscivano. Main `11822:282`: slot alla larghezza della traccia (`STRETCH`, −60 a destra), segmenti `SCALE`, extra
`MAX` fuori dallo slot; le 16 istanze di `ui-elements-form` riportate alle percentuali del kit. Misurato: 414 →
296 · 278,24 · 55@301 (kit 296 · 278,23 · 55@301), 768 → 610 · 573,4 · 55@615 (kit 610 · 573,39 · 55@615), 360 →
242 · 227,48 · 55@247 (kit 242 · 227,47 · 55@247). Cancello invariato.

**27/09 — `ui-elements-form` a 360 (✅ chiusa, un residuo nominato).** Il −48 era la somma di tre difetti di MODELLO e
di una soglia. Misura pannello per pannello, kit contro Figma a 360 (board stretta e poi riportata a 414):
`10176,03/10176,04 · 1189,75 · 5106,27/5104,76 · 312 · 2275,28/2293,28 · 1886,75/1886,8 · 5812 · 4442,23/4423,32 · 4956 ·
5288` — sette pannelli su dieci alla cifra, il terzo con lo stesso −1,51 costante che ha a 414.
- p1 `file-upload` era `FIXED`: ora `HUG` (+24 a 360, invariato a riposo);
- p3 titolo della `table-figcaption placement=top` Semi Bold dove il kit dà `<strong>` 700: a 302 non andava a capo (+24);
- p5 la `Note` di `box-summary family=receipt`: la main era già stata portata a `.component/note/regular` (12/18, ls 0,
  come `.note`), ma **le quattro istanze di `ui-elements-form` portavano un override di stile** al vecchio
  `body/extrasmall/regular` (ls 0,6) e a 360 andavano su 4 righe dove il kit ne fa 3 (+18). Censite via REST su 204
  bande (4 su 4 con l'override), riallineate allo stile della main; altezze da 414 in su invariate;
- p8 **−18,9, nominato**: nel kit «11 Settembre 2023, 10:40. Viale» misura **218,09** in una scatola da **218** e va a
  capo per 0,09 px; Figma misura i glifi un filo più stretti e la parola ci sta. Stesso stile (14/20, ls 0,3): è la
  soglia di rasterizzazione, non il modello.
⚠ Il resize della board **non si propaga al contenuto autorato dello slot `main`** (body a 360, slot a 414, e la REST
legge le altezze di 414): serve il nudge di un padding del contenuto, in due chiamate. Cancello 4/4 identico.

**27/09 — `landing`/`premium` e `posteid` a 360 (✅ chiuse).** Misurate con lo slot `main` a 360 (board stretta, nudge,
riportata a 414):
- `landing`/`premium` **11537,49 contro 11537,47** del kit. Il −16 era lo stacco fra le due righe dei bottoni del form
  nella seconda `content-multiwrap`: `btn-container-left` in `WRAP` con `counterAxisSpacing: 0`, dove nel kit i bottoni
  flottano con `margin: 8` e fra due linee ci sono **16** (i margini dei float non collassano). Portato a 16 sugli otto
  nodi (4 bande × 2 pagine), altezze a 414 invariate. ⚠ **Latenti, dichiarati**: il censimento (REST, 204 bande) conta
  **156 altri** `btn-container*` in `WRAP` con lo stesso 0 (`btn-container` 112, `-center` 40, `-right` 4, su 13
  pagine); nessuno va a capo alle larghezze di verifica, e lo stacco verticale del kit per quelle varianti non è misurato;
- `posteid`, due cause. (1) Il valore del `box-rack` non ha un'interlinea di 22: `.form-control-static` porta
  `min-height: 2.5rem` (`core.css:4924`), quindi una riga rende **40** (38 → 40) e due **62**. Figma compensava col
  `paddingBottom` 29/27 per rack, esatto solo a numero di righe fisso. Ora nella main di `card-posteid-data` il field ha
  **`minHeight 54`** (24 + 4 + 26) a tutte le bande e i rack xs sono `HUG` con **`paddingBottom 27`**: esatto per ogni
  numero di righe; override delle istanze riallineati a 27. (2) La colonna destra della riga del logo era `FIXED 64` col
  link centrato: nel kit è `py-3` col link a **17,64** (16 + la line box) e alta **57,64**. A 414 non si vedeva (domina
  il logo, 64,27), a 360 sì (logo 59,78). Ora `HUG` con padding 17,64/16 e allineamento in alto su 4 bande: a 360 la riga
  rende 59,79 come il kit, da sm in su 64,28 invariata e il link sale di 2,36 al posto del kit. Cancello 4/4 identico.
- `brand` +20: i tre `keybtn` portavano `paddingBottom 20` al posto del `min-height: 144` del kit (`.keybtn`): a 360
  «Vieni in Poste» va su due righe, il wrap passa da 120 a 140 e il kit resta 144 mentre Figma cresceva a 164. Ora
  `paddingBottom 0` + `minHeight 144`, invariato a 414. Il −54 dello `slick-h-scroll` in coda resta il carosello
  dichiarato.

## §127 — Anatomia dei componenti, sul modello del Corporate (28/09, richiesta dell'utente) — ✅ chiusa il 28/09

Nel file **UI Library - Corporate** (`QWgXy1MfSjIrA8SHMT6Snk`) l'anatomia sta nelle Foundations, nei capitoli per
componente (06 Card «Struttura della card», 07 Bottone e 09 Campo input «Anatomia»). La forma: lastra `Specimen` con istanze vere,
richiami numerati (pallino da 20 e filetto tratteggiato da 21) e legenda «n · Nome» con la regola. È costruita a mano,
con due legende diverse fra Bottone e Campo input, quindi la forma non è ancora fissata.

✅ **Portata nel file Poste.it come cartigli DOCUMENTATION** (il tier EXAMPLE è stato rinominato il 28/09: 10 blocchi, 11 pill, 4 variabili `tier/documentation/*`, `tier.js`, Tassonomia), accanto al componente:
- `.doc-callout` (atom di documentazione, page `Extra`, sezione `Documentation`): asse `direction` (`down` · `up` · `right` · `left`) e testo
  `number`; pallino e filetto su `.Documentation accent/info`, numero su `.documentation/eyebrow`. È l'annotazione in blu
  della regola del 26/08;
- `block — DOCUMENTATION · button-solid anatomy` (Action): Primary e Secondary con icona; 1 Container (52/36, bordo 1 + 2 +
  riga 46/30, padding 24/20, raggio 30), 2 Label (Semi Bold 16/46 e 14/30), 3 Icon (24, `Has Icon`);
- `block — DOCUMENTATION · text-field anatomy` (Input, sezione `Text inputs` — dal 28/09: stava per errore in `Uploads`): 1 Label (16/24, 4 sopra il campo), 2 Prefix (addon, padding 0/8,
  `#555555`), 3 Supporting text (italic 12/18, ls 0,6, `#5D5E61`, 2 sotto), 4 Trailing icon (46 col link e 48 col
  pulsante, 11 e 12 dal bordo), 5 Bordo inferiore (1 `#909194`, 2 `#0047BB` a fuoco; campo alto 40, gruppo con 24 sotto);
- `block — DOCUMENTATION · card-default anatomy` (Display, `sample tray` pinnata a sm): 1 Container (la ricetta della superficie),
  2 Tag (sotto il titolo), 3 Titolo (Semi Bold 20/30, 8 sotto), 4 Testo (16/24, 8 sotto), 5 CTA (bottone xs).
Tutte le misure sono prese dal DOM del kit (`ui-elements-form`, `posteid`, `glossario`, 1440). Igiene di Action, Input e Display verde;
la sezione `Card` aveva i margini a 111/97/317/63 e ora sono a 80. Cancello identico.
⏸ **Aperte**:
- ~~**Foundations**~~ ✅ 28/09, decisione dell'utente: l'anatomia sta **solo nei cartigli**. Nel file Poste.it non ci sono capitoli per componente, e la regola del 26/08 («ciò che non è nel kit
  non va scritto in Foundations») esclude le linee guida d'uso che il Corporate ci mette (per esempio «massimo 3 parole»).
- ~~**Altri specimen**~~ ✅ 28/09: il Corporate ne ha aggiunti due, **10 · Text area** e **11 · Radio e checkbox**, portati
  con le misure del kit Poste.it (non del Corporate, che misura il suo kit):
  - `block — DOCUMENTATION · text-area anatomy` (Input, `Text inputs`): 1 Label (14/24, 4 sopra), 2 Campo (bordo intero
    1 `#CCCCCC`, raggio 8, padding 6/12), 3 Testo (16/22,86 dall'alto a sinistra; 6 righe = 151). ⚠ **Preparandolo è uscito
    un difetto della main**: il testo di `text-area` era centrato in verticale e 8 px a destra (`input-text` con
    `counterAxisAlignItems: CENTER` e `paddingLeft: 8` sopra i 12 del campo). Una `<textarea>` scrive dall'alto dopo il
    padding: corretto sulle 15 varianti (testo a 13/7 dal bordo, 14/8 col bordo da 2), altezze invariate. Nel kit le
    textarea della vetrina sono vuote, quindi la resa delle bande non cambia: il difetto mordeva chi compone e scrive;
  - `block — DOCUMENTATION · toggle-single-checkbox-radio anatomy` (Input, `Toggles`): 1 Controllo (18×18 a 5/8 dalla
    voce, verificato al pixel sul kit), 2 Selezione (pallino da 6; fondo pieno e spunta 6,39×11,19 tratto 2),
    3 Etichetta (16/24 a 36), 4 Gruppo (passo 38 impilate, 28,5 affiancate).
  Gli specimen futuri del Corporate si portano allo stesso modo; non è una voce aperta finché non ne escono altri.
- ~~Casa di `.doc-callout`~~ ✅ 28/09: blocco ATOM nella sezione `Documentation` della page `Extra`; le barre di Safari, che stavano sciolte al primo livello, sono nella sezione `Safari`.
✅ **Estesa il 28/09 sera (richiesta dell'utente: «mancano un sacco di anatomie» — «ovunque ce n'è bisogno, dove ci sono differenze sostanziali», più fasce principali e STRUCTURE)**: **78 anatomie nuove, 83 in tutto**, una per struttura distinta, generate con `tools/gate/anatomia.js` sul modello di `card-default anatomy` e messe davanti al blocco del componente. Action 6 (button-default, button-icon, link, link-lever, button-group, button-group-chip) · Input 9 (select, slider, OTP, search, toggle-group, boxed, switch, square-control, file-upload) · Feedback 9 · Overlay 2 (popover, modal) · Display 30 (le 13 card con struttura propria, accordion, box-summary, i box-message, liste, media, tabella, tile, banner, caroselli, video) · Navigation 12 · fasce 3 (hero-intro, hero-homepage, abstract-default) · STRUCTURE 7 (body, panel, content, content-wrap, content-multiwrap, form-row, form-fieldset), queste con le **sagome tratteggiate** (`area · <slot>`, `accent/info` all'8%) perché uno slot vuoto non dipinge. Misure lette dalle main, ogni blocco verificato allo screenshot (richiami riposizionati dove cadevano male, sei legende corrette dopo lo screenshot).
**Fuori, dichiarati**: le varianti che ripetono la struttura della famiglia (`title-link` = `link`, `card-*_stretch`, `accordion_posteid-credentials`, `toggle-element-*`), `link-icon`, `header-cart-bar`, `abstract-advantage` (guidato dai template) e `content-cards` (a 1040 le card riflussano in una colonna alta 2651: la fascia è coperta da `content`/`content-wrap` e dalle card).
⚠ **Trovato facendolo**: le anatomie di `text-area` e checkbox/radio erano **tagliate** — il `body` del modello è `FILL` in altezza dentro un blocco che hugga, e teneva i 620 del modello contro i 681 e 658 del contenuto. Ora `HUG` su tutti gli 83 blocchi.

## §128 — Lettura delle page: raggruppamento per componente (28/09, pilota su Navigation)

Rilievo dell'utente: *«mi sembra ci sia un bel po' di caos nella lettura delle varie page e sezioni»*. Cause censite: sezioni che mescolano famiglie (`navigation-lever-strip` dentro `Drilldown menu`, `Boxes` con box-message, `password-requirement`, `list-file`; `hero-homepage-slide` in `Caroselli`), pezzi staccati dal loro componente (tutti i COMPONENT, poi tutti i building block e gli atom), esempi DOCUMENTATION in posizioni diverse, nomi di sezione misti.

✅ **Pilota eseguito su Navigation** (decisione dell'utente «vai col pilota»). La forma:
- **ordine di lettura della page**, non alfabetico: Headers · Breadcrumbs · Tabs · Content lists · Pagination · Lever strips · Drilldown menu · Offcanvas · Social · Footer (gutter 80, y=0, anche nell'albero dei layer);
- **una sezione per famiglia**: nuova sezione `Lever strips` (clonata da `Social`) con `navigation-lever-strip`, la sua anatomia e `navigation-lever-item`, tolte da `Drilldown menu`;
- **dentro la sezione**: anatomia → componente → esempi d'uso → i suoi building block e atom, dal contenitore alla voce;
- **gruppi `group · <componente>`** solo dove la sezione ha più componenti (Headers: header, navbar-object, header-cart-bar · Tabs: tab, tab-vertical · Footer: footer, footer_milano-cortina e **`Condivisi`** per i quattro pezzi usati da entrambi). Il gruppo è un frame VERTICAL (gap 24, 32 sopra) col filetto della sezione e il titolo `.documentation/section-title`. Una sezione con un componente solo **è** il gruppo: niente livello in più.
`tools/gate/tier.js` cerca i cartigli fino a profondità 6, e col gruppo stanno a 4. Nessun set spostato di id: istanze e template non cambiano. Zero sovrapposizioni, niente fuori dai bordi.
⏸ **Da decidere dopo che l'utente l'ha guardato**: estendere alle altre sette page (Action, Input, Feedback, Overlay, Display, Content sections, Layout) e scrivere la regola in `CLAUDE.md`, dove oggi l'ordine della fila è «alfabetico» (il pilota lo sostituisce con l'ordine di lettura).

✅ **28/09 sera — prima tavola editoriale: `guide · header`** (direttiva dell'utente: *«va rivisto come se fossero tavole editoriali: la documentazione su fondo bianco, con una struttura chiara, che spiega anatomia, breakpoint, utilizzo, do e don't; poi le sezioni con gli oggetti, con spiegazioni minime»*; risposte: tavole in una **fascia sopra** le sezioni della stessa page, do e don't **anche con buone pratiche generali** purché marcate «Raccomandazione», pilota su **header**). La tavola: 1440, fondo `surface`, padding 96/80/120/80, capitoli con filetto, numero, titolo `.documentation/section-title` e un'apertura di due righe. **01 Anatomia** (il vassoio spostato qui dal cartiglio, legenda riscritta), **02 Configurazioni** (le sette combinazioni reali di ambito e autenticazione a 992 px, ognuna con la sua ricetta), **03 Breakpoint** (le anteprime per modo, spostate dal cartiglio), **04 Scroll** (a riposo, scorrendo, oltre 500 px), **05 Uso** (dove, misurato via REST sulle 196 bande: 32 pagine pubbliche, campagne, utente riconosciuto, area personale, flussi, PosteID; e come, property per property), **06 Da fare, da evitare** (tre coppie con esempi veri e quattro buone pratiche). I due cartigli DOCUMENTATION di header (anatomia e anteprime) non esistono più: il loro contenuto vive nella tavola. Le sezioni della page scendono sotto la tavola (160 di stacco).
Due regole di scrittura date dall'utente mentre la costruivo, e che valgono per tutte le tavole: **linguaggio da designer, chiaro e non banale**; **solo indicazioni utili** — niente «la barra è gialla»: si dice a che cosa serve una parte, quando si spegne, che cosa si rompe se la si tratta male; se non c'è niente di utile da dire, la voce si omette.
Nuovo atom **`.doc-prop`** (Extra › Documentation, accanto a `.doc-callout`): il chip con cui le tavole citano una property, con l'icona del tipo come nel pannello di Figma — interruttore acceso e spento per i booleani (lo stato è un dato: in una ricetta una property spenta si vede spenta), rombo per le varianti, T per i testi, riquadro tratteggiato per gli slot. Disegnato con forme, non con icone di library: è una simulazione d'interfaccia di documentazione, come il pallino del richiamo.
⚠ **Trovato facendolo**: una tavola che cresce **passa sotto** le sezioni posate quando era più corta, e lo screenshot di un suo capitolo esce vuoto. Le sezioni si riposano a ogni crescita (`y = tavola.height + 160`).
✅ **Rifiniture chieste dall'utente sulla tavola header (28/09 sera)**:
- **le property stanno DENTRO la frase**, al punto in cui servono: «Si accende e si spegne con [show-menu]», «Diventa una tendina in [xs] [sm]», «Va a sinistra in [xs] con [area=my] e [area=vol]». Un TEXT di Figma non contiene componenti, quindi la frase è una riga auto-layout `WRAP` con **una parola per nodo** e i chip in mezzo: va a capo come un testo. Legenda dell'anatomia su due righe di colonne da 284 invece di sette da 175, perché le frasi composte non si spezzino;
- `.doc-prop` ha il tipo **`mode`** (uno schermo): cita un breakpoint come si cita una property; le etichette delle bande nel capitolo Breakpoint sono chip di modo;
- **da fare / da evitare**: filetto di 4 px in testa all'esempio e pastiglia colorata (fondo al 12%, testo pieno). Il rosso è nuovo, `accent/danger` #C4262E nella collection della documentazione, gemello di `accent/success`: prima il «da evitare» era l'arancio bruno di `accent/warning`;
- **grigi alleggeriti** per la leggibilità: chip al 15% (erano al 30), fondi degli esempi al 18% (erano al 35).
⚠ **La trappola dell'opacità dopo il legame è tornata tre volte in un giro**: `setBoundVariableForPaint` + `Object.assign({opacity})` nella stessa espressione non tiene — il paint esce pieno (pastiglie rosse piene col testo rosso sopra, invisibile). Regge solo riscrivere l'opacità **dopo** aver assegnato i fills (`n.fills = n.fills.map(p => ({...p, opacity}))`). ⚠ E lo screenshot di un nodo già fotografato può tornare **dalla cache anche dopo la scrittura**: la verifica si fa su un nodo mai fotografato, o si leggono i valori.
⏸ **Prossimo passo, da decidere con l'utente**: il modello di tavola va bene? Se sì, si estende famiglia per famiglia (un generatore come `tools/gate/anatomia.js`, ma per capitoli), e le sezioni oggetti si alleggeriscono delle descrizioni lunghe.

## §129 — Page «Indice» dopo la Cover (28/09)

✅ **Fatta** (richiesta dell'utente: *«una pagina di indice dopo la cover, utile a trovare le cose: bella, semplice, utile»*). Frame `indice` 1920 sulla page `Indice` (`23888:7202`), fra `Cover` e il primo divisore. Tre domande, tre parti:
- **Come si legge**: i tre strati — *si legge* (DOCUMENTATION), *si trascina in pagina* (CONTENT, COMPONENT, BUILDING BLOCK, STRUCTURE), *vive dentro i componenti* (ATOM) — con le **pastiglie clonate dai cartigli veri**, quindi identiche a ciò che si vede sulle page;
- **Come si cerca**: le tre regole dei nomi (la classe del kit, l'underscore come contesto, il punto come interno);
- **Dove sta**: le page raggruppate come i **divisori di page** del file (Fondamenta e pagine · Componenti · Risorse), una card per page con la frase «a che cosa serve» e, sezione per sezione, un chip per ogni pezzo **colorato per tier e collegato al suo blocco** (`setRangeHyperlink` di tipo NODE: passandoci sopra Figma porta al cartiglio). Una famiglia con più di 50 pezzi (Display) va a tutta larghezza con le sezioni su tre colonne, così la griglia resta bilanciata.
**Si rigenera, non si corregge**: `tools/gate/indice.js` legge divisori, `guide · <x>`, cartigli `block — <TIER> · <nome>` (esclude le anatomie) e i set fuori dai cartigli (i 45 asset di Image assets, le barre di Safari: chip neutri). Solleva su una page senza descrizione (`DESC`) o fuori gruppo. Nuovo stile `.documentation/display` 64/72 per il titolo.
⚠ **Trovato facendolo**: fra `Cover` e `Foundations` c'è un **divisore** che un censimento per `loadAsync` sulle page non mostra; il primo tentativo contava i gruppi dal nome `---` e ha sollevato «page fuori gruppo». I gruppi si leggono da **`isPageDivider`**. E il file ha ora **18 page**: il perimetro di §72a-bis («17 page su 17») va ricontato alla prossima corsa — l'Indice non ha set, quindi il verde non cambia.
✅ **Testate di page (28/09, «fai quello che ti sembra più pulito»)**: `page-header · <page>` in (0,0) su 10 page di libreria (Foundations e Pages escluse: struttura loro), 1440, blu come l'Indice — gruppo, nome, a che cosa serve, **legenda dei tre strati con le pastiglie vere** (si legge · si trascina in pagina · interno) e **«In questa page»**: un chip-link per ogni guida e sezione, più «← Torna all'Indice». Il resto della page scende della testata + 160; l'offset sta in `sharedPluginData posteit/testata-offset`, quindi `tools/gate/testate.js` si rilancia senza accumulare spostamenti. I titoli delle card dell'Indice portano ora alla testata. Ordine interno delle sezioni invariato (anatomia → componente → pezzi): gli atom restano vicino alla loro famiglia, riconoscibili dalla pastiglia grigia.

✅ **28/09 — rilievo dell'utente: «ancora caotico», testata blu «pesantona», «unire breakpoint e utilizzo»**:
- **testate chiare**: bianche come le tavole guida, testo scuro, accento solo sull'occhiello e sul link all'Indice (`tools/gate/testate.js`, rilanciato: l'offset salvato ha riportato su il resto della page di 16-20 px senza accumuli);
- **`guide · header`: Breakpoint e Uso sono un capitolo solo, «03 Uso e breakpoint»**: in testa le quattro righe «che cosa cambia con la larghezza» (chip di modo + nota), poi **una riga per configurazione** (pubblico, utente riconosciuto, campagna, area personale, flusso operativo, solo marchio, barra da scroll) con dove si usa, perché, e **sotto la resa alle quattro bande** (xs e sm affiancate, md e lg sotto, ognuna col suo nome); chiude la tabella «Come» delle property. Campagna e Solo marchio, che prima non avevano un'anteprima, ora ce l'hanno (istanze con le property spente). Da fare/da evitare diventa 05. Le sezioni della page sono state riposate sotto la tavola (+905), zero sovrapposizioni.

✅ **28/09 notte — più page, ordinate e impaginate in orizzontale** (decisioni dell'utente: «più pagine, ma ordinate e impaginate bene», granularità *mista*, divisori + nome semplice; poi «descrizione e indice in ogni capofamiglia» e «sfruttare l'orizzontale col viewport medio»):
- **struttura**: 7 page di **categoria** in maiuscolo (con le famiglie piccole) e **20 page di famiglia**, divisori fra i gruppi; `guide · header` è passata su `Headers`. Sezioni spostate per nodo: id invariati, istanze e template non se ne accorgono;
- **testate** (`testate.js`) larghe 2880 su due colonne: a sinistra nome, descrizione, legenda; a destra, nelle categorie, **l'indice a schede delle famiglie** (nome-link, descrizione, componenti) e il sommario; nelle famiglie l'occhiello porta alla categoria;
- **impaginazione** (`impagina.js`, nuovo): sezioni su due colonne a mosaico; blocchi **due per riga** in 9 famiglie (Buttons, Button groups, Accordions, Boxes, Lists, Progress, Messages, Toggles, Offcanvas) e in 8 gruppi su 13 di Card; Card passa da 21 292×12 478 a 15 357×16 260 (il gruppo Trendy, alto 12 318, è il vincolo);
- **Indice** rigenerato per categorie (9 capitoli), radice conservata: stessi 219 cartigli di prima, nessuno perso nello spostamento.
⏸ Restano larghe per natura Abstract (5636), Hero (4755), Layout (5820), Image assets (4502): le fasce e gli asset sono larghi quanto la pagina che mostrano.
⏸ Le guide editoriali per le altre famiglie (richiesta «estendi il modello») ripartono su questa struttura: una `guide · <famiglia>` a sinistra nella page di famiglia. Materia prima pronta: `tools/gate/usi.py` (dove e con che configurazione compare ogni famiglia sulle 196 bande) e `tools/gate/famiglie.py` (cartigli, property, testi delle anatomie).
✅ **28/09 notte — correzione dell'impaginazione** (screenshot dell'utente: *«dovevi sfruttare in basso, non a destra»*; il metro è il viewport a zoom 100%, 1150–1400 px): testate tornate a **1440 su una colonna** (le categorie hanno le schede delle famiglie in colonna), page **impilate in verticale** (guide, poi sezioni, gap 160; dentro le SECTION gruppi impilati a margine 80), i frame `blocks` disfatti. **Categorie senza componenti** (richiesta dell'utente): solo descrizione e indice; le famiglie piccole sono uscite in page con nome parlante — Body sections, Links, Media, Summaries & showcases, Dividers, Tag, Outcome, Selects, Sliders, Uploads, Wayfinding, Social, Modals, Popovers, Scrim (⚠ lo spostamento era partito da un `use_figma` rifiutato, ed era già applicato: tenuto, dopo verifica REST). Documentazione su fondo bianco (`tier/documentation/surface` → `#FFFFFF`). Indice rigenerato: 9 capitoli, i titoli di categoria portano alla testata, le categorie non compaiono più come schede vuote. `nomi-set.txt` rigenerata per id (274 set, `check_template_names` a 0).
⚠ Le guide JSON in `scratchpad/guide/` (schema in `SCHEMA.md`) sono la materia prima del generatore `tools/gate/guida.js`, ancora da scrivere.

## §130 — Guide famiglia per famiglia (28/09)

✅ **Fatte**: 34 tavole `guide · <famiglia>`, una per page di famiglia, più `guide · header` (il modello). Generatore `tools/gate/guida.js`: clona intro, capitolo, riga di configurazione, righe delle bande, tabella d'uso, coppia da fare / da evitare e buona pratica dalla guida `header`, così la forma resta una sola; il blocco anatomia della page entra nel capitolo 01. Contenuti in `scratchpad/guide/<Page>.json` (schema `SCHEMA.md`), controllati da `tools/gate/guida_prep.py` contro `scratchpad/uso/famiglie.json` (set, property, valori ammessi, blocchi anatomia) prima di partire: 34 su 34 verdi. Uso dal censimento `scratchpad/uso/usi.json`; «Dal kit» verificato su CSS e markup dagli autori delle specifiche.
⚠ **Trovato generando**: un'istanza più larga dello stage messa in `FILL` non si stringe (lo stage hugga) e allarga la tavola — `hero` e `modal` avevano portato le guide a 1992 e 1513. Il carrier giusto è `rescale()` alla misura dello stage, che conserva la resa della variante; passata di correzione su 22 guide, tavole a 1440.
⏸ **Da verificare, segnalati da chi ha scritto le specifiche** (nessuno cambia la guida finché non è misurato):
- `abstract-advantage`: il cartiglio porta un testo residuo («· nome col punto ⇒ fuori dalla library…»);
- `abstract-default anatomy` ha la sola frase introduttiva, senza legenda; `link anatomy` nomina `title-link`, che non è un set;
- `text-field-otp`: nel kit le caselle stanno a 4 fino a sm e a 8 da md (`core.css` ~6710/6750): il componente è a 4 a tutte le bande?
- `offcanvas anatomy` dice «largo 414», il kit rende 548 da sm; `navigation-lever-strip anatomy` dice che `mode-center` «la centra», nel kit è solo uno scorrimento JS (`utilita.js:950`);
- `slider state=default` contro `enabled`: differenza non chiara, lasciato fuori dalla guida;
- `outcome` a xs (fondo giallo, 32/40, contenitore senza cornice): lo porta l'ospite `#content-outcome` + `.main-pills-xs-basic`, da provare sulle varianti del set;
- `modal`: le combinazioni `size`/`basic`/`breakpoint` scelte dal template Code Connect, da confermare sulle 6 varianti;
- il censimento d'uso non vede alcuni usi veri: il riquadro del consulente (`myposte/index`), `summary-field has-link` su carte, `content-stepper` (form-01, form-privacy, vol-01), `steps` (cerca-spedizioni, fuori dalle schermate censite) — `usi.py` va esteso prima di rigenerare le righe d'uso;
- `Tag` ha una guida pur essendo un atom (`.tag`): se la page resta, l'occhiello `ATOM` è giusto; se il tag va nei cartigli di chi lo usa, la guida si sposta.

✅ **28/09 notte — una guida per FAMIGLIA, non per page** (rilievo dell'utente su Wayfinding: «parlare di configurazioni e di anatomia su componenti completamente diversi è fuorviante»). Le sette guide miste sono state sostituite da **28 guide di famiglia**: Wayfinding 4 (breadcrumbs, pagination, list-content, navigation-lever-strip), Media 2 (embed-video, media), Carousels 2 (banner-campaign, carousel-services), Summaries & showcases 4 (box-summary, tile, object-related, panel-showcase), Boxes 5 (box-message-frame, box-message-head-my-poste, box-rack, password-requirement, list-file), Body sections 7 (una per fascia), Progress 4 (progress-bar, stepper, steps, profile-completion-ring). **56 guide** in tutto. Ogni guida porta in `posteit/sezione` la sezione della sua famiglia e `impagina.js` la mette subito prima (e ora riordina anche i layer, così il sommario della testata segue la lettura). Cancello 4/4 alla base.
⚠ Boxes, Carousels e Progress hanno una sezione sola: lì le guide stanno in fila davanti alla sezione unica. Se servisse l'aggancio guida → componente, la sezione va divisa per famiglia (come già su Body sections e Wayfinding).
✅ **Trovato guardando la guida**: la voce corrente di `.breadcrumbs-item` (`current=true`, 4 varianti) era sottolineata, e nel kit è uno `span`, non un link (`core.css:8905` contro `:8919`). Lo stile giusto c'era già (`.component/breadcrumbs/current`, senza sottolineatura) e nessuno lo usava: applicato, altezze invariate.
⏸ **Da verificare, segnalati dalle specifiche di famiglia**:
- `.breadcrumbs` a lg: nel kit il troncamento a 60 (`breadcrumb-md-trim-b`) vale solo a md, a lg le voci sono intere; l'archivio dice che in Figma `trim=clamp` sta su md **e** lg. Da misurare sulle bande lg;
- `navigation-lever-strip mode-center`: il kit lo usa su brand e hub-indice, `usi.json` dà hub-indice con `mode-center=false`;
- `list-content`: nessuna tavola lo usa, e la voce Figma ha un'icona che il menu dei siti del kit non ha (testo e punto sul sito corrente); ancora «non stabilita» nell'archivio: famiglia da rivedere o da deprecare;
- `media_wizard anatomy` dice «illustrazione a fianco o sopra», nel kit `grid` è una colonna a sinistra: da verificare sulla main;
- frecce e puntini dei caroselli stanno solo nella guida `banner-campaign`, ma li usano tutti i caroselli: se la page Carousels cresce, meritano una guida loro;
- `box-message-frame`: il colore della fascia potrebbe dipendere da `type`; `box-rack` padding 16/24 non confrontato con le variabili;
- consulente su `index`: nel file potrebbe essere un frame generico e non un'istanza di `box-message-head-my-poste` (usi.json non lo vede); `object-related` e `password-requirement` non sono nel censimento d'uso;
- `stepper` si stringe a dieci colonne solo da lg (`col-lg-10`), `content-panel column=narrow` da md: a md i due bordi non coincidono (è la rampa che ha tenuto `form-02` fuori ricetta). Serve una colonna «stretta da lg»?
- `profile-completion-ring`: il kit lo rende solo al 100% (nessun riferimento per i valori intermedi) con `color="#3f51b5"` fuori palette — da segnalare in `CENSIMENTO.md`; `progress-bar-item` non ha una property per il colore, e il confronto stimato/reale si legge per tinta (override del fill);
- `.progress-bar-circle` sta nella sezione Progress senza guida.

✅ **28/09 notte — testi, layout e verifica visiva delle anatomie** (rilievo dell'utente: «alcune cose non si possono leggere», «Impilati sul telefono», «una colonna lunghissima»). Guida di stile in `scratchpad/guide/STILE.md` (breakpoint xs/sm/md/lg, termini del mestiere, niente CSS né esadecimali); testi di 34 specifiche e 82 anatomie riscritti; 55 guide rigenerate con le configurazioni **in griglia** (tre, due o una card per riga dentro 1280) e, dove l'esempio è largo, **affiancate** (esempio a sinistra, testo a destra: 58 card). Anatomie: larghezza sul contenuto, legenda a 14 su 1–3 colonne (`anatomia_rifila.js`), richiami rifatti (`anatomia_callout.js`) e testi veri negli esemplari (`anatomia_testi.js`, mappa in `scratchpad/anatomie/esemplari-testi.json`, ~230 testi in 45 tavole).
⚠ **Trovato verificando**: i fili dei richiami si fermavano sul bordo della card perché la main di `.doc-callout` era HUG — un'istanza ridimensionata torna a 41 al primo relayout, e **tutti** i fili restavano a 21. Main portate a FIXED. E una camminata che scrive `characters` in un esemplare invalida i proxy dei fratelli: la passata si pianifica per posizione e ri-cammina a ogni scrittura.
✅ **Layout delle page** (rilievo dell'utente: «colonne infinite non è la soluzione», poi «disponiamole in orizzontale»): colonne affiancate — guida, poi una colonna per famiglia — e anatomia accanto al suo componente (`impagina.js`, terza forma).
⏸ **Aperti dalla revisione visiva** (`scratchpad/anatomie/revisione-visiva-2.md`): esemplari da ridisegnare — `modal` (overlay 990×1024), `offcanvas` (blocchi vuoti, 548 contro 414), `text-field-otp` (caselle senza bordo), `content-multiwrap` (le tre parti non si distinguono), `box-summary` (famiglia senza box), `hero-intro` (callout 1, 2, 5); icone scollegate in `carousel-services`, `square-control`, `navbar-object`, `list-file`; segnaposto rimasti negli **esempi delle guide** («Accordion standard 1», «Accordion item»…).

⏸ **§130 — Etichette di misura sugli esemplari piccoli** (28/09): su `.top-menu-item`, `navbar-object` e `button-icon` le etichette si sovrapponevano ai richiami e fra loro, e sono state spostate **a mano** fuori dall'esemplare (un'etichetta sola per il padding uniforme). `anatomia_misure.js` non lo sa fare: una nuova corsa le rimetterebbe dentro. Da portare nello script: padding uguale sui quattro lati → un'etichetta sola, fuori; su esemplari sotto i ~80 px le etichette stanno sempre fuori; controllo di collisione coi `.doc-callout`.

✅ **§130 — Card senza guida** (decisione dell'utente): le 13 famiglie di card hanno tutte la stessa forma, nessuna ha una guida. La specifica di `card-default` è parcheggiata in `scratchpad/guide/_sospese/`; se un giorno le guide servono, si fanno per tutte e 13, una per famiglia.

✅ **28/09 notte (tardi) — copy riscritti, atom trendy tolti** (rilievo dell'utente: «i copy sono ancora tremendi… impegnati»). Brief operativo in `scratchpad/guide/COPY.md` (sette difetti con prima/dopo, forme fisse: nomi fra apici → Semibold, «16 px» con lo spazio unificatore, xs/sm/md/lg, titoli veri delle pagine). **949 testi di anatomia** (215 tavole) riscritti in `scratchpad/anatomie/copy-out-{1,2,3}.json`, rivisti a mano (250 correzioni in `correzioni-copy.py`: frasi senza verbo, dubbi risolti leggendo le property sul file) e scritti con `tools/gate/anatomia_testi_scrivi.js`; 33 guide riscritte e rigenerate; `guide · header` riscritta a mano. `.media-trendy-subject` e `.media-trendy-background` cancellati (zero istanze su tutte le page): le card trendy prendono soggetto e fondo dalla page Image assets, con le proporzioni 520:360 bloccate e il tetto 520 — cancello 4/4 alla base.
⚠ **Trovato riscrivendo**: sette slot portavano ancora nomi italiani sfuggiti al 03/09 (`Corpo Danger/Warning/Success/Info` di `box-message-default-large`, `Campi` di `box-summary_account`, `Campi Accent/Default` di `card-service`): rinominati `Body *` / `Fields *` con `editComponentProperty`, che conserva l'id. Nessun template li legge.
⚠ **E il rifila riscriveva i testi vecchi**: `anatomia_rifila_prep.py` prendeva i testi da `testi-nuovi.json`, stantio da stanotte; ora li riscrive solo con `--testi`. Il rifila riapplica anche lo stile a tutto il testo, quindi dopo va ripassato `anatomia_testi_scrivi.js`.
⏸ **Dubbi aperti dagli autori dei copy** (nessuno cambia il testo finché non è misurato):
- `profile-completion-ring` misura 50, `.progress-bar-circle` 64×64: due taglie o un errore?
- ✅ `slider` disabilitato: letto sulle varianti, il tratto percorso resta blu primario e il fondo grigio (`slider state=disabled`, `.slider-item-track active=true, state=disabled`); le due anatomie ora dicono la stessa cosa;
- `footer_co-branding` (ex `footer_milano-cortina`): il marchio è più largo a xs (260) che da sm (210);
- `tab-tab-item`: interlinea 16/23, da confermare sul kit;
- `.breadcrumbs-item`: la voce corrente «preceduta dalla freccia» mentre le altre hanno « / »;
- `offcanvas`: la property `show-intro` accende il titolo (nome fuorviante);
- `hero`: «testo su sette colonne» e «5+6» non tornano con il nome dell'asse `5+7`;
- `Messages`: la configurazione «Avviso chiudibile» è costruita con `state=danger`;
- `box-message-head-my-poste` non ha usi censiti, ma nel kit apre MyPoste (censimento da estendere);
- `hero-content-double` padding 30/20 e `.offer-box` 8/16: ordine dei lati letto come verticale/orizzontale, da verificare sulla main;
- ✅ le frasi d'apertura senza breakpoint: 67 esemplari su set **senza** asse `breakpoint` (uguali a tutti i breakpoint, la frase va bene così); l'unico con l'asse era `modal`, corretto.
⏸ **Dubbi dalle anatomie nuove** (agenti A–D): `.top-menu-item` main alta 1,33 FIXED; `.atom/user` nome stantio dentro `header`; descrizione di `.input-state` non allineata; icona login di `.top-menu-action`; testi segnaposto negli esemplari offcanvas; tipi di `.scrim`; `.modal-header` basic; padding di `advantage-detail-spec-boxed`; `banner-campaign-slide` a sm; `figure-table` Figcaption FIXED 100 nella main; segnaposto in `tile-content`; blocchi con `@` nel nome; slot vuoto in `content-panel`; `abstract-funnel` a md.
✅ **Misure**: ridisegnate su tutte le 215 anatomie con il raggio anche sugli esemplari senza auto-layout (immagini, dot, barre): 175 con misure, 40 senza (immagini senza raggio, strutture senza padding).

✅ **Guide rigenerate tutte (33 specifiche, 56 guide)** col copy nuovo; testate, impaginazione e indice rilanciati (testate Δ0 su 45 page), cancello 4/4 alla base.
⏸ **Testi segnaposto negli esempi delle guide e nei vassoi dei componenti** («Value», «Lorem ipsum dolor sit», «Button», «Accordion standard 1»): sistemati solo gli esempi di `guide · button`. La leva è mettere le property TEXT nei `valori` delle specifiche (`guida.js` le applica con `setProperties`), famiglia per famiglia.

✅ **Misure leggibili** (rilievo dell'utente «nelle anatomie non vedo disegnati padding, raggi»): atom `.doc-measure` (`kind=band` padding, `kind=gap` gap, `kind=radius` raggio) con badge pieno ed etichetta bianca, arco sull'angolo per il raggio, un gap per contenitore, etichette che si scansano. `tools/gate/anatomia_misure.js` su 215 anatomie: 163 con misure, 11 solo raggio, 41 niente (immagini senza raggio, strutture senza padding).

✅ **Sezione «Comportamento» nelle anatomie** (rilievo dell'utente: «la card reactive mantiene le proporzioni… al contrario di altre che hanno l'area focus»): `tools/gate/comportamento.js` da `scratchpad/comportamento/<famiglia>.json`, casi affiancati sotto le parti — l'asset intero con l'area focus tratteggiata (numeri di `ASSET-GRAFICI.md`, in scala @1x anche su asset @2x), e istanze vere a larghezze/bande/stati diversi con «immagine intera» o l'area focus proiettata con la geometria del fill e tagliata sul primo antenato che ritaglia. Fatte 14: card-reactive, card-picture, card-comparison, card-trendy-single, banner-campaign, card-detailed-bg, text-field, select, accordion-item, button-group, toggle-boxed-group, panel, header, drilldown-menu. Cancello 4/4 identico.
- ✅ trovato così: **`card-reactive` usava `campaign-alfa-01b` (520×360) ritagliato in una cornice 743:360**, il kit usa `campaign-alfa-01a` (743×360) intero. Le tre varianti ora prendono `01a` dalla page Image assets, fill `FIT`.
⏸ **Comportamento ancora da fare**: `panel-showcase` (focus 334×275 estesa, verticale «scoperta dal contenuto»), `hero-intro` e `hero-homepage` (focus per banda, Concept A/B), `card-picture_mosaic` (fill `CROP`: la proiezione non è implementata), `footer` (a xs le colonne diventano accordion? da misurare sul kit prima di scriverlo), `carousel-services` (item parziale a xs, da misurare), `modal` (xs contro sm).
⏸ **Il builder non copia i contenuti degli SLOT quando cambia la variante**: su `button-group layout=stacked` le etichette dei bottoni sono state rimesse a mano. Una specifica nuova con `valori` su un set con slot va guardata nel render.

✅ **Anatomie, giro del 28/09** (rilievi dell'utente: raggio a cerchio, immagine leggera, comportamento separato se fitto, misure responsive, pillole nelle didascalie):
- raggio disegnato come **cerchio** tangente all'angolo; foto dell'esemplare a opacità 0,35; badge con i valori per banda quando il legame cambia (`16 · sm 24`, 114 etichette);
- il comportamento sta in un **blocco suo** (`block — DOCUMENTATION · <key> behaviour`), sotto la coppia anatomia/componente a tutta larghezza; `impagina.js` non lo appaia;
- atom **`.doc-prop`** (Extra › Documentation): interruttore acceso/spento, rombo, T, slot, ⇄ + nome + valore. `tools/gate/pillole.js`: 526 pillole in 409 parti (le property in grassetto nel testo) e la configurazione di 23 casi di comportamento.
⏸ **text-field: label flottante** (`.form-group-abs`, ~52 campi nel kit, `core.css:4851-4915`): dentro il campo come placeholder, sale sopra al focus o a campo pieno e passa 16 → 14. Figma modella solo la label fissa.
⏸ **In coda (decisione dell'utente)**: valori booleani coerenti (on/off, yes/no, true/false) nell'oggetto, nella famiglia e nel file; nomi di property coerenti in tutto il file.

✅ **Anatomie, testi del terzo giro** (rilievo dell'utente: «mettiamo le info che davvero contano… il comportamento al focus, che può essere diverso a seconda delle casistiche; alcune misure sono responsive»): 737 testi riscritti da quattro agenti sul brief `scratchpad/anatomie/giro3/BRIEF.md`, ogni comportamento verificato sul kit (CSS, JS, markup). Le misure le disegnano i badge, il testo dice che cosa succede, quando e con quale property. Pillole rigenerate: 781 in 468 parti.
⏸ **Differenze kit ⇄ Figma trovate dal giro** — l'elenco completo, con `file:riga`, sta in `scratchpad/anatomie/giro3/{A,B,C,D}/note.md`. Le più pesanti per la fedeltà:
- `text-field`/`text-area`/`select`: manca la **label flottante** (`.form-group-abs`, la maggioranza sui campi di testo); la label fissa di `text-field` è dichiarata 16/24 dove il kit rende 14/24; con un esito il kit mette l'**icona di esito davanti alla label** e lascia grigio il testo di aiuto;
- `text-field-otp`: stacco 4 px a xs e sm, 8 px da md (Figma: costante);
- `.slider-item-label-container`: il valore nel kit è semibold blu primario (Figma: Regular);
- `toggle-element-switch`: da disabilitato cambia solo il thumb acceso (le regole del track sono commentate);
- `file-upload`: «Annulla» è un bottone secondario;
- `header`: a xs e sm le voci della top bar si riducono a «Privati ▾»; allo scroll esce tutto l'header e risalendo torna la sola navbar — nessuna variante lo mostra;
- `offcanvas`: 548 px da sm e 100% a xs;
- `pagination`: le etichette sono «Prima» e «Ultima» (la property si chiama `has-dopo`);
- card: `card-picture_mosaic` tronca a tre righe (non due); `card-default_call` mostra l'illustrazione solo da md; `card-default content=related-links` nasconde i link a xs; `.posteid-logo-spid` sta su una linguetta blu solo da md; `card-detailed-bg` ha il filetto solo da md;
- messaggi: il bottone di chiusura di `box-message-default-large`/`-medium` **non chiude** (nessuno script) — difetto del kit da portare in `CENSIMENTO.md`; la CTA del medio va a destra da sm;
- `carousel-b-item`: la pill corrente è più larga solo a xs;
- varianti Figma senza riscontro nel kit: `list-file-item action=download|downloaded`, `media_wizard layout=grid`, `.panel-showcase-image focus=center|bottom`, raggio del divisore, anelli da 50 e 64 px;
- intestazioni: `.concept-app` tiene il titolo a sinistra a xs e toglie il fondo; `abstract-vol` ha «Mostra dettaglio» anche sotto il prezzo a xs e sm; a lg il titolo cresce ancora (l'asse si ferma a `md`);
- bottoni: la label non va mai a capo e con `Full Width At Xs` si tronca; `Padding=adjacent` è 4 px per lato; `.btn-responsive` non è un valore di `Size` su `button-solid`.

**Commenti del 28/09**: ✅ tutti lavorati e con risposta sul thread (129, prefisso «Claude:»; spuntarli resta all'utente). Restano:
- «Da evitare» ancora senza esempio: 76 lati, perché parlano di posizione nella pagina, contenuto degli slot o contesto (ragioni in `scratchpad/guide/esempi/*.json`).
- «Raffigura le casistiche» fatto su Buttons (`raffigura` in `guida.js`): da estendere alle altre guide con bande.
- Proprietà ambigue fra BOOLEAN e asse sì/no: `has-CTA`, `active` (coda §28).
- In attesa dell'utente: token nominati nella legenda delle anatomie (proposta sul thread di Messages); Tag in FEEDBACK o DISPLAY.

## §131 — Stress test di composizione delle tabelle (28/09, richiesta dell'utente)

Tavola `STRESS TEST · tabelle di poste.it` sulla page `.backup` (24312:179880): tre tabelle vere di poste.it rifatte
solo con `table` + `table-row` (slot `Cells`) + `.table-cell` — Posta ordinaria formati (due righe d'intestazione,
colonne raggruppate, nota su tutta la riga), Posta ordinaria tariffe (intestazione di riga, celle «—»), Conto
BancoPosta (angolo vuoto, spunte/croci, icona con testo). Esito: **si costruiscono tutte senza staccare niente**.
Corretto durante il test, cancello identico 4/4:
- `table`: gli slot delle righe erano `FIXED` (top), `FILL` (bottom) e `HUG` (none) — con `HUG` la tabella non si
  allargava oltre 800. Ora `FILL` su tutte le varianti (nel kit HTML la tabella è `width: 100%`).
- `.table-cell`: la property `icon` ha un default solo per tutte le varianti, e lo scambio sulle `error` l'aveva
  cambiato per tutte (spunte rese come croci). Default riportato alla spunta; sulle `error` l'icona non è più legata
  alla property ed è la croce fissa. Template allineato alle classi del kit (`icon-success`, `icon-error`).
- `.table-cell`: la line box dell'icona è 24 + discendente 1,64 (l'icona inline siede sulla linea di base): portata
  sul `paddingBottom` della line box. Senza, `ui-elements-form` perdeva 1,64 per tabella (−14,76 a xs/md/lg).

Restano aperti:
- **rowspan**: si compone (vetrina di `ui-elements-form`: frame `row rowspan=N` con una `table-row` alta N righe
  accanto a un frame verticale con le N righe), ma chiede un **frame grezzo**: non è plug&play. Proposta: nessun
  componente nuovo finché una pagina vera non lo chiede (nel kit HTML sta solo nella vetrina `ui-elements-form`).
- **larghezza delle colonne**: si decide cella per cella (`FIXED` o `FILL`), e una colonna raggruppata deve valere a
  mano la somma delle sue sottocolonne. Una `GRID` sulla tabella lo risolverebbe, ma non si applica a uno slot
  (RESIDUI §126): da valutare con l'utente.
- **migrazione dei tre generici** (`table-row-legacy`, `table-row-bordered`, `table-row-cap`) al modello a slot, anche
  sulle bande Scheda prodotto e Cerca.

**Prova GRID (28/09, richiesta dell'utente)** — frame `PROVA GRID · tabella A` su `.backup` (24317:447): la tabella A
rifatta come frame `layoutMode: GRID` 7×8 con `.table-cell` come figli diretti. Esito: colspan (`gridColumnSpan`) e
**rowspan** (`gridRowSpan`) nativi, colonne allineate per costruzione (larghezze dichiarate una volta, `FLEX` 1,5 e 1),
nessuna somma a mano. Due vincoli misurati:
- righe `HUG` + celle tutte `FILL` = righe collassate a 49 e testo tagliato (una cella `FILL` non conta per il `HUG`
  della traccia); celle tutte `HUG` = altezze giuste ma buchi sotto le celle più basse. Regge la forma **mista**: in
  ogni riga la cella più alta in `HUG`, le altre (e quelle con rowspan) in `FILL`. È l'equalizzazione di CLAUDE.md:
  se il testo di una cella `FILL` cresce oltre la riga viene tagliato, e chi compone deve spostare l'`HUG`.
- `GRID` non si applica a uno SLOT: in `table` la griglia sarebbe un frame dentro lo slot delle righe (come i `Fields`
  di `tile`, §126), e le celle perdono il `<tr>` — Code Connect non ricostruisce le righe da celle piatte.

## §132 — I caroselli di card stanno ~8 px più in basso che nel kit HTML (28/09 notte)

Misurato via REST e sul DOM (`tools/.tmp/dots.mjs`) su home, brand, a02, scheda-default, alle quattro bande: la
`.slick-list` rende 420 in tutti e due i lati, ma in Figma **comincia 7–9 px più in basso** (home sm: 1360 contro 1351),
e il cancello resta identico, quindi più sotto qualcosa è 8 più corto. I pallini erano stati messi alla **posizione
assoluta** del kit e risultavano 8 px troppo vicini alla card: ora sono agganciati allo **stacco** (12,81 dal fondo della
lista, 27,81 dalla card, 35,81 sul carosello notizie a xs), che è ciò che si vede. ⏸ Da trovare: il +8 sopra il carosello
e il −8 che lo compensa sotto. ⏸ `index`: il kit HTML non ha il carosello su quella pagina, e le quattro istanze di
pallini lì (xs/sm sotto le frecce, md/lg sopra la lista) non hanno un riferimento: da capire da dove viene quel blocco.

## §133 — Quello che la notte del 28/09 lascia aperto (page al singolare, Code Connect, impaginazione)

- ⏸ **Cancellare il vecchio `.doc-prop`** (23872:150114), marcato `⛔ DEPRECATO — .doc-prop`: lo fa l'utente
  dall'interfaccia. Il vivo è 24093:327.
- ⏸ **Copia di `guida.js` salvata in Figma stantia** (hash bd4b8dbed77d): prima di rigenerare una guida si ricarica
  con `tools/gate/guida_prep.py --carica`, o il generatore gira sulla versione vecchia (senza `ripete()` e senza le
  configurazioni solo-testo).
- ⏸ **Verifica visiva di guide e anatomie** su tutte le page, dopo il passaggio a «famiglia = un blocco solo»
  (`incorpora()`/`titola()` di `impagina.js`) e al singolare: finora guardate a campione, sulle page dei commenti.
- ⏸ **Passata finale** nell'ordine `testate.js` → `impagina.js` → `indice.js` dopo le ultime correzioni; le schede
  dell'indice nella testata elencano ancora le guide come voci separate dalle famiglie.
- ⚪ **Layout «griglie dentro 1440»**: superato dalla decisione del 28/09 notte (una riga orizzontale di colonne,
  CLAUDE.md regola 2 dell'ordine della tavola). Dichiarata, nessun lavoro.
- ⚪ **Code Connect, scoperti dichiarati**: `.doc-callout`, `.doc-measure`, `.doc-prop` (documentazione) e le due barre
  Safari (`safari-status-bar`, `safari-toolbar`: chrome del prototipo) non hanno markup nel kit HTML, quindi niente
  template. Copertura 266/271.
- ⏸ **`.carousel-b`**: il template elenca cinque divergenze Figma/codice ancora vere (icona di pausa dallo sprite invece
  del carattere di slick, posizione del bottone nel DOM, puntini generati da slick, nome opaco, contenitore
  `.hero-h-scroll` non modellato). Nessuna muove la resa; da decidere con l'utente se allineare.
- ⏸ **`drilldown-section tone=detail`**: nel kit HTML non è una classe ma la stessa `drilldown-section-dashboard`
  dentro `#layer-03`. Il valore d'asse è una comodità di Figma, dichiarata nel template; il carrier fedele sarebbe la
  posizione nel `drilldown-layer`, da valutare se il menu viene rimodellato.
- ⏸ **`drilldown-section-pinned`** (10 occorrenze nel kit, `core.css:12185` e `:12229`) non ha un valore d'asse su
  `drilldown-section`: toglie il margine sopra e il padding sotto degli oggetti. Da aggiungere se una composizione lo
  chiede.

## §134 — Ri-censimento delle voci aperte di §130–§133 (28/09, via REST)

Cancello alla base prima e dopo: **2416421249 · 1939563854 · 1220566705 · 760457131**, 196/196.

**Chiuse dalla misura** (lo stato del file non descrive più il difetto):
- §133 vecchio `.doc-prop` (23872:150114): **non esiste più**; l'unico set è 24093:327 su Extra.
- §133 schede dell'indice nelle testate che elencano le guide come voci separate: **zero** testi `guide ·` nelle
  testate di categoria (letta `page-header · NAVIGATION`: famiglie e componenti, niente guide).
- §130 `.top-menu-item` main alta 1,33 FIXED: le tre varianti sono **HUG 44**.
- §130 blocchi con `@` nel nome: **zero**.
- §130 `link anatomy` che nomina `title-link`: **zero** testi.

**Chiuse eseguendole** (piccole, cancello identico):
- §133 copia di `guida.js` in Figma stantia: ricaricata (`guida_prep.py --carica`), hash **4272552b7274** = quello del
  file. ⚠ Il runtime **riformatta** il sorgente di `LIB.toString()` (27 476 caratteri salvati contro 25 842 scritti):
  la lunghezza non è una verifica, lo sono l'hash e la presenza delle funzioni (`ripete`, `affianca`, `raffigura`).
- §130 `figure-table` Figcaption «FIXED 100 nella main»: il sospetto era giusto ma sull'**asse sbagliato** — l'altezza
  è HUG, la **larghezza** dello slot `Figcaption Top` era FIXED 100 con dentro una didascalia larga 800, e lo slot
  ritaglia: la variante `placement=top` rendeva «Confronto pia…». Slot e istanza a `FILL`, come `placement=bottom`.
  Render rifatto: didascalia intera.
- §130 testo residuo nel cartiglio di `abstract-advantage` («· nome col punto ⇒ fuori dalla library…», falso su un
  building block pubblicato): rimosso.
- §130 `.atom/user` dentro `header` e `.atom/breadcrumbs-item` nei default dello slot `Items` di `.breadcrumbs`: nomi
  di layer stantii, portati a `.user` e `.breadcrumbs-item` sulle main (4 nodi).

**Restano aperte, ri-misurate**:
- §130 testi segnaposto negli esempi delle guide: **193 in 16 guide** (`Button` 150, `Lorem ipsum*` 33, `Label` 5,
  `Value` 4, `Link` 1). ⚠ Non tutti i «Lorem» sono segnaposto: `mea examine`, `consectetur adipiscing elit.` e
  `sit amet consectetur` stanno nel markup del kit (2, 4 e 5 file) — quelli restano.
- §132 caroselli +8 / −8: non ri-misurata (chiede il DOM).
- §133 verifica visiva di guide e anatomie, passata finale `testate → impagina → indice`, `.carousel-b`,
  `drilldown-section tone=detail` e `-pinned`: invariate.
- Trovato di passaggio: nella scheda Offcanvas della testata NAVIGATION compare fra i componenti
  `offcanvas · esempio · offcanvas-item in uso`, che è un esempio di documentazione — `indice.js`/`testate.js` lo
  prendono per un set. Da escludere nello script.

### §134-bis — I nove dubbi di §130 misurati sul kit (28/09, sola lettura)

**Figma già giusto → chiusi** (sette):
- `text-field-otp`: il `wrap` lega `itemSpacing` a `component/input/otp/gap` = **4 · 4 · 8 · 8** (kit `core.css:5700-5705`
  8 di base, 4 a xs `:6710` e sm `:6750`). «Figma: costante» era la variabile **letta al modo di default** — la
  trappola di CLAUDE.md. Caselle 32×40, sempre 8.
- `.breadcrumbs` a lg: `breadcrumb-md-trim-b` vive solo in `@media (992–1199)` (`:14224`); in Figma il `maxWidth` di
  `label-clamp` è `component/breadcrumbs/item/max-width` = 9999 · 9999 · **60** · 9999, quindi `trim=clamp` a lg non
  tronca. Già fedele.
- `navigation-lever-strip mode-center`: sulla strip solo `brand.shtml:229` e `hub-indice.shtml:98`; nessuna regola
  CSS, solo lo scorrimento JS (`utilita.js:950`). Anatomia e template dicono già così.
- tab item 16/22,857 (`bootstrap.css:4010`, `1.42857143`): Figma identico, scatola 23 per il float32 documentato.
- `footer_co-branding`: `.partnership-area` max 260 a xs e 210 da sm (`milano-cortina.css:7/14/30/46`) = Figma.
- `hero-content-double` 30/20 (`:8884`) e `.offer-box` 8/16 (`:11581`): ordine dei lati giusto.
- `pagination`: «Prima»/«Ultima» nel kit e in Figma; le property sono `has-first`/`has-last`, `has-dopo` non esiste.

**Difetti Figma confermati → aperti**:
- **`offcanvas` a xs**: `component/offcanvas/width` = **414** · 548 · 548 · 548, larghezza `FIXED` del componente
  11315:454. Nel kit a xs è `width: 100% !important` (`core.css:12831`; `100vw` con `.pi-xs.pi-mobile`, `:12014`):
  414 è la misura di un **dispositivo**, contro la direttiva del 26/09. Oggi non si vede perché le tavole xs del drawer
  sono larghe 414; a 360 o 767 sbaglia. Correzione: a xs il pannello `FILL` della board, e il valore xs del token
  esce dal modello.
- **`.progress-bar-circle` 64×64**: ancorato a `.circle-progress`, che nel kit rende **32** (`2rem`, `:8356`); l'altra
  taglia vera è 50 (`profile-completion-ring`, `profilo.shtml:94`). Una taglia 64 nel kit non esiste. Tre istanze,
  tutte in tavole di documentazione: portarlo a 32 o marcarlo deprecato (decisione).

**Piccoli, trovati di passaggio**:
- anatomia `text-field-otp`: badge «r 4», ma il kit dà `border-radius: 0 !important` (`:5704`) e la main non ha raggio;
- anatomia `pagination`: layer `prop · has-prima` (24210:48960) e `prop · has-dopo` (24210:48965) coi nomi vecchi;
- `footer_co-branding`: layer `Mi-Co` e `logo-milano-cortina-2026`, contro la regola del 28/09 sul nome del partner;
- `hero-content-double`: raggio del pannello 24 in Figma contro `border-radius: 30px` nel kit (da misurare sul DOM:
  su un pannello basso potrebbe saturare).

### §134-ter — I residui di §134/§134-bis eseguiti (28/09 sera)

Cancello alle 196 bande identico alla base dopo ogni lotto (2416421249 · 1939563854 · 1220566705 · 760457131).

- ✅ **`offcanvas` a xs**: `component/offcanvas/width` a xs ora **aliasa `tech/viewport/default-width`** (il pannello è
  il viewport, non un 414 scritto a mano); `side-offcanvas-content-fixed` da FIXED a **FILL** nella main; sulle quattro
  tavole drawer xs l'istanza ha la larghezza **slegata** e il constraint **STRETCH**. Stress test (board portata a 360 e
  a 767 e riportata indietro in una transazione annullata): pannello, testata fissa, contenuto e `close-wrap` seguono la
  board **360/360/360/360** e **767/767/767/767**. Da sm resta 548. ⚠ Il `side-offcanvas-content-fixed` letto a 414 su
  una tavola sm era un nodo **nascosto** (assistenza, bacheca, siti): dove si vede (profilo) era già 548.
- ✅ **`.progress-bar-circle`**: ⛔ **DEPRECATO** (descrizione del set). Era un secondo modello dell'anello
  dell'avatar (`.circle-progress`, 32 px con l'iniziale), a 64 px e con una percentuale che il kit non ha; `.user` lo
  disegna già da sé e non lo istanzia. Tre istanze, tutte di documentazione: la guida `profile-completion-ring`
  («da fare/da evitare» rigenerato: ora cita `.user` da 32 px) e l'anatomia. Template: `atom-user` emette l'anello del
  kit direttamente invece di cercare un figlio che non c'è mai stato; `progress-bar-circle.figma.ts` porta la marcatura.
  **La cancellazione del set resta all'utente dall'interfaccia**, e il template va tolto insieme.
- ✅ `text-field-otp`: il raggio 4/4/0/0 della radice (non dipinge, non ritaglia: inerte) a 0 su sei varianti, tolto il
  badge «r 4» dall'anatomia. Il kit ha `border-radius: 0 !important`.
- ✅ Layer rinominati: `prop · has-prima/has-dopo` → `has-first/has-last` (anatomia pagination); `Mi-Co` →
  `partnership-area` (la classe del kit) e `logo-milano-cortina-2026` → `partner-logo` nelle tre main del footer.
- ✅ `hero-content-double`: il `Media panel` è dipinto (fondo bianco) e il kit rende **30** a sm, md e lg
  (`.carousel-obj-sublayer`, `core.css:8883`, misurato sul DOM di `hub-scheda`: 596×372,75 · 458×295,125 ·
  558×351,375, lontano dalla saturazione). Figma aveva 24: portato a 30 letterale, fuori scala e di un pannello solo
  (§«quando serve una variabile», punto 2). Altezze identiche al kit alla cifra.
- ✅ **Quattro blocchi d'esempio con la pill sbagliata** (`offcanvas · esempio`, `card-default · esempio`,
  `file-upload · esempio` in COMPONENT, `button-group · esempio` in BUILDING BLOCK) portati a **DOCUMENTATION**
  (nome, pill, superficie), come dice la decisione del 28/09. Era questo a far comparire l'esempio offcanvas fra i
  componenti della testata NAVIGATION.
- ✅ **Passata finale** `testate.js` → `impagina.js` → `indice.js`: testate Δ0 salvo NAVIGATION −36 (la voce
  d'esempio uscita), impaginazione idempotente. ⚠ **`indice.js` non conosceva il tier COMPOSITION**: i quattro
  contenuti pronti del drawer non comparivano nell'Indice. Aggiunto (mappa dei tier, contatore, legenda «Da usare»):
  ora l'Indice conta 55 guide, 17 fasce, **4 composizioni**, 85 componenti, 43 building block, 17 strutture, 48 interni.
  ⚠ La chiamata è andata in timeout **ed era applicata**: riletta via REST prima di rilanciare.
- ✅ **Segnaposto nelle guide**: contati sulla **visibilità effettiva** (nodo e antenati) sono **43**, non 193 — il
  censimento di §134 guardava solo il `visible` del nodo, e 150 stavano in rami spenti. Sostituiti 41 con testi del kit
  o plausibili (`(iva inclusa)` del `price-subinfo`, «Assistenza», «Contattaci», «Operazione completata», «Torna alla
  home», «Posta · Pacchi · Telegrammi»…); i 2 restanti sono i nomi delle property `Label` e `Value` di `tile` nelle
  pillole, e sono giusti. ⚠ Le scritture stanno sulle **istanze delle guide**, non nelle specifiche: una
  rigenerazione di quelle guide le perde finché i testi non passano nei `testi` di `scratchpad/guide/*.json`.
  Restano anche i lorem in forme diverse dal default (`Lorem ipsium dolor sit amet`, `Quisque ut massa…`).

### §134-quater — I tre commenti aperti del 28/09 (sera): lavorati e con risposta

Radici aperte al momento del giro: **3**, tutte dell'utente, tutte del 28/09. Risposte scritte sui thread (la spunta
resta all'utente). Cancello identico alla base dopo ogni scrittura.

- ✅ `1944096906` «deformate!» su `card-picture_stretch` md: **difetto vero**. La variante `format=estesa` dell'atom
  `.media-picture-image` (8820:26692) aveva l'immagine in `CROP` con trasformazione identità, cioè **stirata**: alla main
  larga 743 non si vedeva, ma ogni istanza a 556 o 470 (le quattro `layout=stacked`) schiacciava l'asset 743×195 di un
  quarto. Nel kit `.panel-cards-picture .picture-wrap` è alta 195, ritaglia, e la `picture` sta centrata alla misura
  naturale (`core.css:9332-9348`): in Figma è `FILL`. Corretta la main, render verificato.
  ⚠ **La REST chiama `STRETCH` quello che il Plugin API chiama `CROP`**: un censimento scritto su un lato non trova
  l'altro.
- ✅ `1944096826` sul Comportamento di `card-picture`: immagine sostituita con quella a nuvole e razzo (stesso formato,
  `6e6bd066…`) nei cinque nodi del blocco. ⚠ È una sostituzione **sulla tavola**: se `comportamento.js` rigenera il
  blocco, torna l'immagine dell'esemplare. Per renderla stabile va scambiata l'immagine dell'esemplare dell'anatomia.
- ✅ `1944203434` su `panel-showcase` (casi più rappresentativi e focus top/center/bottom): costruito il Comportamento
  (`scratchpad/comportamento/panel-showcase.json`) — asset verticale 310×650 con focus 278×270 in alto, al centro, in
  basso (ASSET-GRAFICI p.50), e tre vetrine vere a sm. ⚠ **Difetto trovato facendolo**: il `Title` di tutte e quattro le
  varianti era `WIDTH_AND_HEIGHT`, quindi non andava mai a capo e `panel-wrap` lo ritagliava («…risparmi, pagan»). Ora
  `FILL` + `HEIGHT`: con testo lungo la vetrina cresce **270 → 310** e la cornice scopre più immagine, come fa il kit
  con `min-height: 270` sulle due colonne più `equalize-wrap`. Nessuna banda cambia (i titoli veri stanno su una riga).
- `comportamento.js`: due chiavi nuove per un caso `istanza` — `annidati` (property di un'istanza annidata, per nome di
  layer) e `layer` (un testo per nome di layer, anche dentro uno slot); e titolo/corpo della parte si prendono **per
  tipo**, non per posizione, perché `pillole.js` ha messo la riga `props` in mezzo (la corsa cadeva su un FRAME).
  ⚠ Le sovrapposizioni lette nella **stessa chiamata** che cambia i testi usano la scatola vecchia: sono state
  ricalcolate in una chiamata separata.

### §134-quinquies — Quello che restava (28/09, notte)

Cancello alla base dopo ogni lotto (2416421249 · 1939563854 · 1220566705 · 760457131).

**§132 — ✅ chiusa: i caroselli di card erano 8 px più in basso, e la causa era un padding scambiato.** Misurati sul
DOM `home`, `brand`, `a02`, `scheda-default` e `index` alle quattro larghezze (lista slick contro `carousel-track`):
- `a02`, `scheda-default`, `index` combaciano già (liste e frecce alla cifra);
- `home` sm/md/lg e `brand` xs/sm/md/lg: la `row` che contiene la pista aveva **8 in più sopra e 8 in meno sotto**
  (xs 16/24 su home, ma 24/16 a sm e 32/16 a md-lg; brand 24/16 anche a xs). Otto righe portate a 16/24 (xs-sm) e
  24/24 (md-lg): liste a **Δ 0** su brand e home md/lg, **+1** sul primo carosello di home a xs e sm (c'era già a xs,
  è costante: il `padding-y` 1 del multiwrap, nominato). Altezze invariate per costruzione (guardia per riga).
  ⚠ **Il layout non si è ricalcolato**: padding 16 letto, figlio ancora a 24. Sbloccato con la procedura del repo
  (±1 in una chiamata, rimesso nella successiva) e riletto in chiamata pulita.
- ⚠ **La frase «il kit HTML non ha il carosello su `index`» era falsa**: `index` ne ha tre (`slick-h-scroll`), e i
  puntini ci sono sul terzo. Il difetto vero era un altro: a **md e lg** i puntini (ABSOLUTE, constraint BOTTOM) erano
  fermi a y 47,41, cioè **sopra** le card; portati a lista + 421,41 come a xs e sm (kit +422).

**§133 — `.carousel-b` ✅**: il nome non esisteva nel kit; ora il set è **`.hero-h-scroll-controls`** (la classe del
contenitore dei controlli), con blocco, cartiglio, anatomia, coppia, `nomi-set.txt` e template allineati (l'id Code
Connect `atoms-carousel-b` resta). Le altre quattro divergenze del template sono **⚪ dichiarate**: il glifo di pausa è
l'icona di library equivalente (15 contro 15,5 di inchiostro), il bottone nel DOM sta altrove ma rende nello stesso
punto, i puntini sono modellati perché il disegno li deve mostrare, `.hero-h-scroll` come contenitore non ha un
componente perché lo porta `hero-homepage`.

**§133 — `drilldown-section` ⚪ dichiarate**: `tone=detail` resta una comodità di Figma (dichiarata nel template);
`drilldown-section-pinned` (`drilldown-menu.html:144/229`, il bottone «indietro» a xs-sm) è **già reso** sulla tavola
`menu-detail` da una `drilldown-section` col padding sotto azzerato per override (26 di altezza, come il kit). Il
carrier giusto sarebbe un valore `pinned` dell'asse `tone`, ma il set ha uno SLOT e clonare una variante lo degrada a
FRAME: si fa quando la famiglia, dichiarata WIP, viene rimodellata.

**Stabilità delle correzioni fatte sulle tavole ✅**:
- i 14 «Lorem ipsum dolet» del `price-subinfo` erano il **default della main** `.advantage-detail-spec-container`: ora
  «(iva inclusa)», il testo del kit, su sei varianti;
- `guida.js` applica ora `testi` anche alle **configurazioni** (prima solo agli esempi), con un elenco di valori per le
  occorrenze ripetute (`"Button": ["Vai all’area personale", "Torna alla home"]`); i 18 testi corretti stanno nelle
  specifiche di 10 page;
- `card-picture`: l'immagine con i dettagli ai lati è ora anche nell'**esemplare** dell'anatomia, da cui
  `comportamento.js` la prende.

**Verifica di guide e anatomie su tutte le page ✅** — `tools/gate/verifica_doc.py` (nuovo), perimetro dichiarato:
45 page, 55 guide, 209 anatomie, 220 blocchi, 17 225 testi. Esiti:
- ⚠ **Il primo controllo del taglio era cieco**: la REST restituisce `absoluteRenderBounds` **già ritagliati** dagli
  antenati, quindi confrontarli col ritaglio non scatta mai (zero su 13 229 testi). Il controllo positivo sul caso noto
  (la didascalia di `figure-table`, fotografia di stamattina) ha detto zero; con la scatola non ritagliata dice 2.
- **taglio**: 157 grezzi, quasi tutti **voluti** (finestre di scorrimento, piste dei caroselli, viewport della tabella
  responsive, i due esempi «da evitare» di `banner-campaign` e `content-showcase`, che mostrano apposta il testo che
  sborda) o **inerti** (scatole di testo più larghe della cella con l'inchiostro dentro: «Valore» in una cella da 200).
  Uno vero: il badge «xs 16 · sm 24» della misura `padding left` di `drilldown-item`, tagliato dalla banda da 24 —
  l'etichetta è ora fuori dalla banda (istanza `kind=radius`, come fa `strette()`).
- **sovrapposizioni** 4, tutte volute (il ripple sopra il bottone, i richiami sopra il wireframe di `composizione`);
- **segnaposto** 3 veri: i tre «Link» di `offcanvas-assistenza-content`, corretti **sulla main** coi testi del kit
  («Chatta ora», «Richiedi contatto», «Chiama», `right-side-offcanvas.html`); il resto erano nomi di property nelle
  pillole, ora esclusi dal controllo; i sottotitoli «Lorem ipsium…» visibili di Abstract corretti e portati in spec;
- **apostrofi** al posto degli accenti: zero.

**`famiglie.json` rigenerata** (la fotografia su cui `guida_prep.py` valida le specifiche era di prima delle page al
singolare). ⚠ Con `depth=9` la REST calcola i `variantOptions` **solo dalle varianti lette**: `footer.area` perdeva
`funnel`, `link.Icon Position` perdeva `trailing`, e i set di Abstract sparivano. `famiglie.py` legge ora senza
`depth`. Le specifiche di `media` e `object-related` puntavano alle page vecchie: spostate in `Box.json` e `Link.json`.
Tutte le specifiche validano.

### §134-sexies — Sette commenti del 28/09 sera su `Pill showcase`: lavorati e con risposta

- foto dei tre casi «asset» del Comportamento: prendevano tutti la foto del focus in basso; ora ognuno la sua variante
  dell'atom (`sorgente` in `comportamento.js`), con la faccia dentro l'area focus;
- «perché trasparente?»: il caso clonava l'esemplare dell'anatomia con la foto a 0,35; `comportamento.js` rimette a 1
  le foto dei cloni;
- «più testo»: l'esemplare dell'anatomia ha quattro righe; poi «sistemare la guida dei padding»: misure ridisegnate con
  `anatomia_misure.js` sul solo blocco;
- «riordinare la section»: l'anatomia allargata dal Comportamento aveva spinto il componente fuori dal gruppo;
  `impagina.js` rilanciato sulla page;
- «non è vero»: due frasi false nell'anatomia di `.panel-showcase-image` — «uguale a tutti i breakpoint» (il taglio
  cambia fra xs e sm) e «nel kit il ritaglio parte sempre dall'alto» (ci sono `mode-img-top/-middle/-bottom` da sm).
  Corrette in Figma e nei file dei testi. ⚠ **Quella frase finale è aggiunta in automatico a ogni set senza asse
  `breakpoint`**, e il criterio non regge dove la banda la porta un altro asse o una classe (`.carousel-b-item`: a xs
  la barra dentro la pill non c'è, `.prog-dots { display: none }`, `core.css` nel media fino a 767). Restano 11
  occorrenze in Figma: da verificare una per una, non da dare per buone.

## §135 — Icone di `.backup` non ancora usate (01/10) — ✅ chiusa

- **Boolean**: resta l'occhio (decisione dell'utente, 01/10).
- **Nested instances**: fatta la variante `type=nested` di `.doc-prop` (`24591:693`), col glifo `24568:3709`.
  Necessaria: il censimento REST dà **13 set** con istanze annidate esposte (65 nodi), e in cinque anatomie la
  configurazione passa da lì. `pillole.js` riconosce le property degli `exposedInstances` dell'esemplare (se il set
  non ne ha una omonima) e scrive la pillola col nome dell'istanza e la property come valore; `pillole_prep.py`
  costruisce `CASI` con gli `annidati` e gli assi che cambiano della `sorgente`. Testi riscritti su abstract-funnel
  (`Items`), panel-showcase (`asset`, `focus`), navigation-lever-item (`Label Text`, `State`), modal (`title`):
  11 pillole nested, 6 sui casi del Comportamento di panel-showcase. ⚠ Il `clone()` della variante aveva perso i
  `componentPropertyReferences` dei testi (le pillole dicevano «property value»): rimessi per nome di nodo.

## §136 — Campi «boxed» in prova (30/09, WIP) — aperta

Verbale: `scratchpad/campi-boxati/README.md`. I quattro set stanno nella page WIP e **non** sono
pubblicabili così: decidere prima i punti a–b.

- **a. Colori e pesi della bozza contro la library** (decisione dell'utente/del design): fondo
  `#F9F9FA` → `neutral/97`, etichetta e valore Medium → Regular, valore `#000` → `#1A1C1E`, nota
  14/20 → nota del kit 12/18 corsivo. Oggi i componenti seguono la library; la tabella delle
  differenze sta nel verbale §4.
- **b. Dove vive**: un asse `appearance=underline|boxed` su `text-field`, `select`, `text-field-otp`
  (una famiglia, regola «assi ortogonali») o set `_boxed` separati come adesso. L'asse tocca le istanze vive
  di `text-field` (224 al 07/09, §6: da ricensire): va provato con la guardia per nodo sulle altezze.
  ⚠ **Indicazione dell'utente (01/10 sera): «i due set devono poter viaggiare parallelamente»** — i set
  convivono e si scambiano senza perdite (v. l). Non chiude b: il contratto comune vale per tutte e due le forme.
- **c. Il guscio di `form-01`**: `abstract-funnel has breadcrumb=false` rende 168 contro 169 del kit a
  lg, e lo stacco stepper → pannello è 1 corto a xs e lg. Non riguarda i campi; da misurare sulla
  banda `form-01` originale prima di attribuirlo.
- **d. Da provare** — ✓ **chiusa il 01/10** per anello di fuoco (ora sul box, `.input-group:has(:focus-visible)`) e
  stati warning/valid in Figma (anche su `select_boxed`, che non li aveva). ✓ E il `Focus Ring` come property
  (01/10 sera, v. l).
- **e. Letterali dichiarati**: padding 7/15 negli stati a bordo 2, `minHeight` 66, i 20 sopra
  l'`hr.separator` portati dal `paddingBottom` della riga precedente; il `paddingTop` 15 che centra il
  bottone xs sul box (09.03).
- **f. (01/10) Etichetta in attenzione `#DF7400` = 3,16:1**: non passa 1.4.3 nel kit. Proposta applicata
  nel boxed (etichetta neutra, arancio su bordo e icona); da decidere per `.has-warning` di tutto il kit.
- **g. (01/10) Ritmo del form boxed**: oggi è un override di composizione su `toggle-group` e
  `form-fieldset` nelle schermate WIP; carrier da decidere (densità del gruppo o regola di form).
- **h. (01/10) Documentazione** — ✓ **fatta in WIP il 01/10 senza prendere le decisioni a–b** (direttiva
  dell’utente): descrizioni dei 5 set, 4 anatomie con quote e «Comportamento e motion», `guide · campi boxed`,
  tavola `differenze · campi boxed` (60 voci in 10 sezioni). Se a–b cambiano il nome dei pezzi (asse
  `appearance` invece dei set `_boxed`) vanno rigenerate anatomie e guida (`scratchpad/campi-boxati/guida/WIP.json`).
- **i. (01/10) Decisioni aperte per il gruppo di design**, scritte in testa alla tavola delle differenze e in
  `docs/campi-boxati-adeguamento-kit.md` §8: dove vivono (b), etichetta in attenzione (f), ritmo (g), intero a
  destra nei centesimi, sola lettura senza box; dal 01/10 sera anche lo stato `focused` della `text-area` a filetto (l).
- **j. (01/10) Fatti del kit da segnalare a prescindere dal boxed**: `html, body { font-size: 16px }`
  (`core.css:133`) blocca la «dimensione caratteri» del browser su tutto il sito; `prefers-reduced-motion`
  ferma solo lo slider (`core.css:6514`); addon con corpo in px (`core.css:5156`).
- **k. (01/10) Composizione dei colleghi**: in 05.02 «Provincia di nascita» è un `text-field-otp` a 3 caselle.
  Non è un codice: nella guida è il «da evitare». Lasciato com’era, da segnalare a chi ha fatto la tavola VOL.
- **l. (01/10 sera) In parallelo coi set a filetto** — ✓ **fatto in WIP**: stessi nomi di property e di varianti
  di `text-field`, `select`, `text-area`, `text-field-otp`, `.input-otp`; `content` none·placeholder·value come nel
  kit (`label.stable` + segnaposto, misurato con `sonda-placeholder.mjs`), `Icon Type` = icona in coda (quella in
  testa è `Prefix Icon Type`), `has-cents-field`/`cents` con virgola fissa, `Focus Ring`, OTP con `valid` e
  `disabled`. Scambio d'istanza provato nei due versi sulle quattro coppie. ⚠ Resta **aperto**: lo stato `focused`
  della `text-area` a filetto (gli altri set a filetto dicono `active`) non passa nello scambio — ✓ **rinominato `active` nel
  branch il 01/10** (id invariati, template aggiornato); `check_template_enums` resta rosso su questa voce finché la
  fotografia del principale non vede il merge. Ciò che non passa per scelta del modello è dichiarato in `INVENTARIO.md` §L9.
- **m. (01/10 notte) Commenti di Marina** — letti via REST (quattro sul branch, 01/10 mattina):
  1. *«saremo costretti a mantenerli entrambi perché non abbiamo l'ok di propagazione sul web»* → è l'indicazione
     che regge l: due set paralleli.
  2. *«preferivo la versione con tutte le buche uguali»* (OTP) → ✓ **applicato in WIP**: caselle tutte uguali,
     raggio 16, asse `position` tolto (68 caselle ripuntate, 22 varianti rimosse); lo stacco, portato a 8 come
     la bozza, l'utente l'ha riportato a 4 lo stesso giorno. ⚠ Rovescia la
     proposta dell'utente del 01/10 (tondo solo all'esterno): resta **decisione aperta** (INVENTARIO I.7).
     A 320 con 8 caselle la casella è 33,5 × 66 e il raggio non satura.
  3. *«manca la €»* → ✓ **corretto**: il campo «Importo» di `form-boxed` lg era `content=none`, che spegne la riga
     del valore; nel kit con un'unità in coda l'etichetta è già alzata e l'€ si vede (misurato). Ora è
     `content=placeholder` col suggerimento vuoto; la regola è nella descrizione del set. Censimento: era l'unico.
  4. *«sull'app stanno dall'altra parte per fare spazio alla i»* (calendario in coda su 05.02) → ✓ **applicato** su
     indicazione dell'utente: calendario in testa nei 4 campi data di 05.02 e 10.02, coda alla «i» e ai comandi sul
     valore; guida, anatomia, esempi di motion e descrizione del set aggiornati (INVENTARIO D3, I.8).
  Le risposte sui thread non sono state pubblicate: si scrivono col nome dell'utente, quindi le decide lui.
- **n. (01/10 pomeriggio) Campi dei consulenti** — commento di Marina (*«guardiamo insieme i campi che avevano disegnato
  i consulenti? … vorrei stabilire le razionali»*, thread `1949080159`). Confronto fatto sul file dell'app
  (`SIfKRy1bIsBDh6EUelAXR9`, sezione «Prova preferita»): INVENTARIO §M, 15 righe. La struttura coincide (66, raggio 16,
  padding 8/16, 14/20 + 16/24); le differenze sono fondamenta (K), accessibilità (bordo `#989B9F` 2,79:1, fuoco da 1 px,
  OTP 44 × 54 con stacco 16 che non contiene 8 cifre) e **cinque decisioni per la chiamata**: colore della «i» (M9) e della
  freccia (M10), filetto del prefisso a tendina (M11), importo (M12), codice sconto con «Applica» e stato validato (M14).
- **o.** ✓ **chiusa per decisione il 01/10**: l’importo non si fa più coi centesimi nello stesso box (INVENTARIO M12 e §P: centesimi fissi in grigio dopo la cifra, oppure un campo solo, oppure due box). `has-cents-field` resta solo per lo scambio col set a filetto. Testo di allora: **(01/10 sera) Due difetti del set `text-field_boxed` trovati facendo la tavola di confronto**: con `has-cents-field`
  (1) l'intero sta a sinistra, mentre la proposta (INVENTARIO D7, `boxed.css`) lo vuole a destra; (2) fra intero e
  «,00» c'è lo stacco 8 della `value-row` («10 ,00»). Sulla tavola sono override d'istanza. Da correggere sulle varianti
  (stacco 0 col gruppo dei centesimi e allineamento a destra del valore) senza toccare i campi senza centesimi.
- **p. (01/10 notte) Codice sconto nel boxed** — fatto su richiesta dell'utente: `text-field_boxed` ha `has-action` (link
  della library in coda, «Applica» / «Rimuovi»). Aperti: lo stato «applicato» col fondo azzurro dell'app (oggi è l'esito
  valid del kit) e l'ancora nel kit (`.btn-link` dentro `.input-group`, da proporre a chi adegua il kit). Nel set a
  filetto non c'è: nello scambio non passa (INVENTARIO L9).
- **q.** ⚠ **aggiornata il 01/10**: nel file principale l’hover del `link` è già sottolineato; il difetto era solo nel branch (variante con icona in testa). Provando a correggerlo, nel branch ogni scrittura su sottolineatura o stile dell’etichetta si è propagata a tutte e sei le varianti, anche sostituendo il nodo: **oggi nel branch nessuna variante è sottolineata**. Da sistemare a mano in Figma prima del merge (stile `.component/link/medium-hover` sulle due varianti hover), o l’hover perde la sottolineatura anche nel principale. Testo di allora: **(01/10 notte) Il `link` della library in hover non sottolinea** (`9187:15713`, `State=hover`: `textDecoration`
  NONE, colore `#4270E4`), mentre nel kit il link in hover è sottolineato (`.btn.btn-link:hover`, `core.css:10332`, e
  le 21 regole di hover sui link). Fuori dalla page WIP: non toccato. Trovato facendo le casistiche del codice sconto.
  Il `link` non ha nemmeno uno stato disabilitato: nel boxed il grigio dell'azione disabilitata è un override sulle due
  varianti `state=disabled`.
- **r. (01/10 sera) Zoom e testo ingrandito, scatti reali** — tavola di stress, colonna «vista · zoom e testo reali»
  (sonda `scratchpad/campi-boxati/sonda-zoom-reale.mjs`). Da segnalare al kit: il campo a filetto si rompe col testo al
  200% di Android (altezze fisse in px); `form-01` a 414 scorre in orizzontale di 6 px (una `.row` più larga del
  contenitore); il «torna su» copre l’angolo del campo al 400% solo mentre si scorre (sparisce dopo 2 s, `poste-it.js:79-112`); `html, body { font-size: 16px }` blocca la dimensione caratteri.
- **s. (01/10 sera) Selettore boxed e altri controlli** — set in WIP (`block · selettore boxed`: `button-group-chip_boxed`,
  `-single_boxed`, `-multiple_boxed`), modificatore `.switch-boxed` in `boxed.css`, sezioni M17–M21 e piano degli
  interventi nel confronto, configurazione nella guida. Aperti: le opzioni lunghe in box invece che chip su più righe
  (N6, da decidere). ✓ Cartigli fatti il 01/10 (un blocco per set: COMPONENT il gruppo, BUILDING BLOCK le due chip).

- **t. (01/10) Da sviluppare, non da disegnare**: il calendario con giorni non disponibili e con intervallo (INVENTARIO P3)
  richiede un componente JavaScript nuovo; l’esempio W3C dichiara di non essere pronto per la produzione. Prima di farlo:
  censire nei servizi quanti casi hanno davvero date con disponibilità (se le date sono poche bastano le chip).
- **u. (01/10) Riferimenti al CSS del kit tolti dalle tavole** su indicazione dell’utente («per ora»): gli originali sono in
  `scratchpad/campi-boxati/riferimenti-kit-tolti-da-figma.md` (82 nodi). Le descrizioni dei set boxed non chiudono più con
  la riga `Kit:`, contro la regola del 19/09: da ripristinare quando l’utente lo dirà.

## §137 — Etichette delle misure: cinque conflitti da sistemare a mano (01/10) — ✓ chiusa il 01/10

Rimisurato il 01/10: restavano due sovrapposizioni, tutte e due fra etichetta e pallino («4.5» su `.level-range`, «120» su
`banner-campaign-slide`), spostate a mano e guardate. Il filo del pallino 5 di `banner-campaign-slide` attraversa la banda
da 120: è l’unico percorso dal testo al margine destro, accettato. Gli altri tre conflitti non c’erano più.

La regola «catene di quote» (`tools/gate/anatomia_misure.js`, DIARIO 01/10 (7)) non trova posto a cinque etichette
sul file principale; restano nella prima posizione candidata, sovrapposte. Da spostare a mano, guardandole:

- `.level-range` · gap 4.5
- `text-field` · padding interno 8
- `content-multiwrap` · gap + margin (`28 + 32 + xs 16 · sm 24 · md 32`): etichetta lunga, non sta nella banda
- `content` · padding bottom (`xs 16 · sm 24 · md 32`)
- `.grid-row` · padding top (`xs 16 · md 24`)

Le ultime tre hanno la stessa causa: un valore per banda scritto per esteso è più lungo della banda. Se ricorre, la
leva è nella regola (permettere il ripiego fuori anche alle quote dei padding esterni), non a mano.
Da guardare anche `card-bg-default` (`23843:38`): due «8» vicini, leggibili ma stretti.
- **Callout (01/10)**: passata `anatomia_callout_fuori.js` applicata, zero violazioni. Resta un filo che corre per il lungo
  dentro una fascia che non contiene il bersaglio: `banner-campaign-slide` #5 (padding interno). Da guardare a mano.

## §138 — Nuova UI dei moduli: che cosa lascia aperto il giro del 02/10 — aperta

Il giro è in `DIARIO.md` (02/10, «Nuova UI dei moduli»); stato richiesta per richiesta in
`consegna/nuova-ui-moduli/PIANO-02-10.md` §7–§8. Qui solo ciò che resta da fare, verificato il 02/10 notte contro il modulo.

- **a. Prove con i lettori di schermo veri** (NVDA, VoiceOver iOS e macOS, TalkBack). axe e le prove da tastiera
  (`verifica-js.mjs`, 321 OK) non le sostituiscono. Valgono soprattutto per i pezzi custom: tendina custom, autocomplete e
  selezione multipla, calendario e intervallo, pannello degli orari, stepper, cursore, segmentato, scelta non disponibile,
  codice a caselle contro campo unico, riepilogo degli errori. Da qui non si fanno: va preparato il protocollo (passi e
  atteso) per chi le fa.
- **b. Asset alla library per l'icona d'errore**, solo se il gruppo sceglie la forma **A** (pillola rossa col «!») o **C**
  (ottagono): `SEGNALAZIONE-LIBRARY.md` §26. Con **B** (consiglio) bastano le icone del kit. Restano comunque da chiedere le
  icone d'esito per fondo scuro (§25) e le mini illustrazioni delle carte (§23).
- **c. Tema scuro in Figma**: dove c’è, è a colori scritti, non a variabili con un modo «scuro».
  Se la proposta passa, il tema va portato su un modo delle collection colore (il KIT HTML attuale non ha un tema scuro:
  `tema-scuro-proposta.css` è la sola fonte).
- **d. Decisioni del gruppo di design, coi riquadri M della tavola di confronto**: la «i» dentro o fuori dal box (M9, prove
  A/B/C, consiglio C); stacco fra i campi 16 o 24 (M0, consiglio «16 a xs, 24 da sm»); icona dell'errore (M5, consiglio
  B); segmentato sì o no (M37); pomello dell'interruttore 28 × 14 / 18 (M44); fondo azzurro del codice applicato (M14);
  barra di ricerca A–D (consiglio C nelle pagine di ricerca, A nei moduli); filtri A o B; calendario del periodo con
  conferma (consiglio B); codice a caselle o campo unico. Già aperte da prima e valide per tutto il kit: focus ring blu con
  distacco, hover di link e bottoni, raggio 16, fondo dei campi `#F7F7F9`.
- **e. Figma ↔ HTML**: dei pezzi del 02/10 sera e notte in Figma mancano calendario del periodo (anche con conferma),
  barra di ricerca, i quattro pattern Zenit, stati hover dei comandi, specifica motion, aree di tocco 48 nei set, l'asse
  `control=radio|checkbox` su `toggle-boxed-group` (fermo: page di libreria fuori dal WIP). Lo segue l'agente in Figma.
- **f. ~~CSS da allineare~~ — chiusa il 02/10**: i dischi d'hover dei comandi a icona sono ora tutti all'8% (12% premuto),
  compresi «i» e − / + dello stepper (regole aggiunte dopo l'unificazione del censimento).
- **g. Difetti del KIT HTML attuale** trovati nel giro: `CENSIMENTO.md` §54–§60 (da segnalare a chi mantiene il kit).
