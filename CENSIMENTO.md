# Censimento kit ⇄ Figma (01/08)

Censimento completo dei due lati e loro differenza, per sapere **cosa aggiungere,
cosa togliere, cosa sistemare**.

Sostituisce come fotografia `COPERTURA.md`, che resta valido come **storia** del ciclo
di costruzione del 30/07 ma è una matrice per famiglia, non un inventario, e copriva il
lato Figma su 8 page su 17.

> **Questo documento è un'ipotesi con una data.** In questa sessione sono state
> ribaltate **sette** voci scritte con la stessa cura (`.display-pop h1`, i 16px
> dell'hero, i 719 del Footer, `height-md`, `min-width`, la base della griglia,
> l'ancora del ghost `CTA`). Nessuna riga della lista «da togliere» va eseguita senza
> ri-applicare la **regola dell'ancora**.

---

## 1. Metodo, e i suoi limiti dichiarati

Due inventari indipendenti, entrambi in sola lettura, poi un join meccanico
(`scratchpad/join.py`) che **propone** e non decide.

**Chiavi di join, in ordine di forza**

1. **classe del kit citata nella `description` Figma** — è la convenzione che il
   progetto segue da giorni ed è il legame più affidabile: `campaign-alfa` ↔
   `banner-campaign` non si aggancerebbe mai per somiglianza di nome. **70 abbinamenti**
2. nome Figma normalizzato **uguale** a una classe — 14
3. **contenimento** fra nome e classe — 29 (i più fragili, da rileggere a mano)

### ⚠ La settima fonte, aggiunta dopo il primo giro: **lo showcase**

Il kit ha pagine di vetrina che **nominano a parole** i componenti —
`pages/ui-elements-{components,cards,form,applicative-components}.shtml` e `index.shtml`.
Le loro intestazioni sono **il nome che il kit da' al componente**, ed e' una fonte che
il primo giro del join **non guardava**.

Non e' un dettaglio: **invalida parte della lista «da togliere»**. Quattro candidati
sono nominati esplicitamente nello showcase.

| titolo nello showcase | famiglia Figma | era classificata |
|---|---|---|
| «Cards Appuntamento consulente» | `.pattern/card/appointment/consultant` | candidata da togliere |
| «Cards Comparison (Center mode)» | `Card/comparison/default` | candidata da togliere |
| «Cards Bg (Config-01 - Stretch mode)» | `Card/bg/config-01-stretch` | candidata da togliere |
| «Cosa ti serve per richiedere Postepay Digital» | `cosa-ti-serve` | candidata da togliere |

Piu' «Pills Showcase - Vetrina (Left/Right)» per `pill-showcase` e «Banner di campagna
(Left, Carousel)» per `banner-campaign`.

> **Un componente nominato nello showcase e' ancorato, anche senza una classe CSS
> dedicata.** Lo showcase e' la dichiarazione che il kit fa di se': cercarvi il nome
> costa un grep e vale piu' di qualunque somiglianza fra identificatori. Da qui in poi
> e' la **fonte 7** della regola dell'ancora, e va cercata **prima** di scrivere «non
> trovata» — non solo negli `<h2>`, ma nei commenti HTML, negli attributi `title` e nelle
> stringhe di contenuto.

**Limiti, dichiarati perché cambiano la lettura dei numeri**

- **I ghost non sono rilevabili con questo metodo.** Il flag `ghost=no` su tutte e 201
  le righe **non è una prova di assenza**: il rilevamento gira dentro
  `findAllWithCriteria` sulla page, che per costruzione non può trovare un nodo
  `parent: null`. Per i ghost serve una passata diversa.
- **258 id** sono citati come main da istanze vive ma non compaiono fra le 201 famiglie:
  quasi certamente la **libreria icone pubblicata** (risolvibili per id, non enumerabili
  da questo file). Coerente con la voce di backlog sui 32 legami morti che arrivano da lì.
- Il conteggio istanze è **per page**, non di file: una famiglia «a zero istanze» può
  essere consumata da una page non censita.
- Il join è **sintattico**. Le 88 famiglie «senza riscontro» non sono componenti
  inventati: v. §4, dove si vede che la causa dominante è un'altra.

---

## 2. Il kit, in numeri

146 include · 73 famiglie CSS · 54 pagine.

| | | |
|---|---|---|
| include **vivi** — inclusi da ≥1 pagina di produzione | **101** | |
| include **solo-demo** — solo da `ui-elements-*` | **24** | ⚠ |
| include **morti** — nessun `#include` li referenzia, né il JS | **21** | ⚠ |
| famiglie CSS vive / morte / ambigue | 71 / 1 / 1 | |
| pagine di produzione / demo | 50 / 4 | |

### Il quarto asse: la forza dell'ancora

Non tutte le ancore valgono uguale, e il progetto ha già una regola esplicita —
*misurare sulle pagine di produzione, mai sulle demo*. Le famiglie Figma abbinate,
classificate per **dove vive** la loro ancora:

| ancora nel kit | famiglie Figma |
|---|---|
| solo include **vivi** | **46** |
| vivi + solo-demo | 39 |
| vivi + solo-demo + **morti** | 19 |
| vivi + morti | 8 |
| **solo-demo soltanto** | **1** |

Le ultime righe non sono difetti automatici — un include morto può essere l'unico
markup rimasto di un pezzo ancora usato altrove — ma sono **il posto dove guardare**.

### Difetti del kit da segnalare al team

> **Questo è l'archivio delle segnalazioni al team HTML, ed è l'unico.** La regola di
> smistamento è una sola: **un difetto del KIT sta qui; un buco della LIBRARY di icone e
> illustrazioni sta in `SEGNALAZIONE-LIBRARY.md`.** Le due liste hanno destinatari diversi.
> Ogni voce porta l'ancora (`file:riga`), la misura che la prova e, dove serve, il conto dei
> consumatori — perché una segnalazione senza il numero non è azionabile e chi la riceve non
> può verificarla.
>
> ⚠ **E un difetto scritto nel diario non è un difetto archiviato.** Il 28/08 il controllo
> ha trovato **dodici** voci misurate nei giri di agosto che vivevano solo in prosa dentro
> `CLAUDE.md` — dove si tramanda il metodo, non dove si estrae una lista — più una archiviata
> nel file sbagliato. Recuperate come 15-26. Il passo che mancava costa una riga: **quando un
> giro trova un difetto del kit, la voce si scrive QUI nello stesso giro**, e il diario ci
> rimanda.


1. **`pages/posteit/milano-cortina.shtml:49`** include
   `/includes-da/navigation/left-side-offcanvas.html`, che **non esiste** (esiste solo
   `left-side-offcanvas-sites.html`). SSI lo ignora in silenzio: include rotto in una
   pagina di produzione.
2. **`segments-*`** (core.css:6276, 21 regole) è **morta per ammissione del CSS
   stesso**: sta sotto il commento *«radio segmented control with old classes name (da
   cancellare quando situazione stabile)»*.
3. **`ctrl-btn-*`** (core.css:6065, 41 regole) è **ambigua**: nessun markup la usa, ma
   `utilita.js:866` la cerca (`$('.radio-segmented-control-wrapper label.ctrl-btn')`) —
   e nemmeno il contenitore esiste in un markup. **Un handler vivo senza bersaglio.**
4. `includes-da/object/sustainability.html` è interamente dentro un commento HTML.
5. `pills-light-accordion-more copia.html` è un duplicato byte-identico.
6. `payment-card` non ha **nessuna** regola in `core.css` (solo SVG in `myp.css`, che è
   app, non libreria).
7. **`.show-details`** (`myposte/index.shtml:420`, il toggle «Mostra saldo / Nascondi
   saldo» in testa a «Il mondo Poste») è un **bersaglio senza handler**: la classe non
   compare in nessun JS né in nessun CSS del kit — solo in quel markup. Il bottone non ha
   nemmeno `data-toggle`, quindi la classe `.collapsed` che governa i due `span[data-obj]`
   (`core.css:7947-7956`) non viene mai messa: la regola `:not(.collapsed)` vince per
   sempre, e il controllo resta **congelato** sullo stato «Nascondi saldo». È il gemello
   rovesciato del difetto 3 — lì un handler senza bersaglio, qui un bersaglio senza
   handler. In Figma è modellato per come **rende**, che è l'unica cosa misurabile.

---

8. **Il `calc` del drawer mobile è sconfitto dal proprio `!important`.** `core.css:12832-12836`
   dichiara, in quest'ordine, `width: 100% !important` e poi `width: calc(100vw - 24px)`: la
   seconda riga non ha `!important` e **perde**. Misurato dal DOM su `menu` a 414: il pannello
   rende **414**, cioè il viewport pieno, non 390. Chi legge il CSS trova il `calc` e ci crede —
   è un difetto che si legge come una feature, ed è costato un nodo Figma modellato a 296 in un
   viewport da 320.

---

**Trovati costruendo la sezione Accessibility di Foundations (26/08).** Misurati dal DOM
renderizzato su 50 pagine, non letti dal CSS.

9. **Cinque pagine hanno DUE `<h1>`, una non ne ha nessuno.** `form-01`, `form-02`,
   `form-esito-01`, `form-privacy` e `vol-01` portano un `h1.sr-only` («Modulo di richiesta —
   Lorem ipsum») **più** l'`h1` visibile della pagina; `bacheca-messaggio.shtml` non ne ha
   alcuno. Le altre 48 su 54 ne hanno esattamente uno. L'`h1` nascosto esiste per dare un
   titolo alle pagine che non lo mostrano: dove il titolo visibile c'è, è un doppione.
10. **L'unica `<img>` senza `alt` di tutto il kit** è il segnaposto esterno di
    `bacheca-messaggio.shtml:117` (`//fakeimg.pl/1090x300`), che è già il difetto 8-bis della
    rete. Le altre 197 sono a posto: 180 con alternativa descrittiva e 17 con `alt=""` perché
    decorative — che è la scelta giusta, non una dimenticanza.
11. **`prefers-reduced-motion` è dichiarata una volta e non spegne niente.** `core.css:6514`
    la usa per azzerare la `transition` del pomello di `input[type=range]` — che è una
    transizione **senza stato d'arrivo** (`:active` rimette lo stesso colore, il `box-shadow`
    di focus è commentato). Quindi oggi nessuna animazione del kit risponde alla preferenza di
    sistema, comprese quelle in ciclo infinito delle bolle di Concept B.

12. **Il blu di hover e fuoco dei link manca la soglia di contrasto per un’inezia.**
    `a:hover, a:focus { color: #4270e4 }` (`core.css:153-155`) rende **4,4975 sul bianco puro**
    e **4,42 sul `#FDFDFD` del `body`**, contro il 4,5 che SC 1.4.3 chiede al testo corrente.
    Sul bianco manca per **25 decimillesimi**: il colore è quasi certamente stato scelto *per*
    fare 4,5, ed è il fondo pagina a spingerlo sotto — quindi il difetto nasce dalla coppia,
    non dal colore.
    È l’unico colore di testo del kit che non regge, e non compare in nessun censimento
    statico perché né hover né fuoco si vedono in una pagina ferma.
    **Il peso sta in `:focus`, non in hover.** Su hover l’applicabilità è discussa — WCAG
    valuta il contenuto *presentato*, e uno stato transitorio raggiungibile col solo mouse
    è argomentabile; ma nessuna delle cinque eccezioni di SC 1.4.3 lo copre, e la pratica
    corrente lo tratta come vincolante. Su `:focus` non c’è margine: è lo stato in cui legge
    chi naviga da tastiera. **SC 1.4.1 invece regge**, perché la stessa dichiarazione porta
    `text-decoration: underline`: il colore non è mai l’unico veicolo.
    Lo stesso valore è usato come fondo su `.switch … :hover` e `.link-lever:hover`, dove
    la soglia è 3 e regge.
    **C’è una terza strada, ed è migliore delle due che avevo scritto.** Su `:focus` il kit
    disegna già l’anello arancione (`a:focus:not(.stretched-link)`, `core.css:1370`), quindi
    lì il cambio di colore è **ridondante**: il fuoco si vede dall’anello, non dal blu più
    chiaro. Separando il selettore — `:focus` che resta a `#0047bb` (7,88) e la schiaritura
    che sopravvive per il solo `:hover` — cade la metà non discutibile del difetto **senza
    toccare la palette**, e resta esposto solo il caso su cui l’applicabilità è argomentabile.
    Nota: il ring **non** salva SC 1.4.3, che riguarda il leggere le lettere; risponde a
    SC 2.4.7 e a SC 1.4.1. Cambia la correzione, non il verdetto.

13. **L’anello di fuoco non arriva a 3:1 su nessuna superficie tranne il bianco puro.**
    `outline: 3px solid #E47701` (`core.css:1363-1391`) è l’unico indicatore di fuoco del
    kit, e SC 1.4.11 chiede **3:1** contro il colore adiacente. Misurato sul reso, 50 pagine
    × 2 larghezze, mettendo a fuoco da **tastiera** ogni interattivo — **1.995 anelli**, tutti
    con `outline-offset: 0`, cioè a filo dell’elemento:

    | fondo dietro l’anello | rapporto | anelli | |
    |---|---|---|---|
    | `#FFFFFF` — card e pannelli | **3,03** | 859 | ✓ |
    | `#FDFDFD` — corpo del documento | 2,98 | 421 | ✗ |
    | `#EEDC00` — giallo del marchio | **2,14** | 300 | ✗ |
    | `#F2F8FF` — azzurro di servizio | 2,83 | 275 | ✗ |
    | `#0047BB` — blu | 2,65 | 132 | ✗ |
    | `#EEF0FF` · `#FFE9E5` | 2,67 · 2,60 | 8 | ✗ |

    **1.136 anelli su 1.995 — il 57% — stanno sotto la soglia**, e il caso peggiore è la
    barra del marchio. Il 3,03 sul bianco dice che il colore è stato calibrato **contro il
    bianco puro**: è la stessa firma del difetto 12, dove `#4270e4` fa 4,4975 sul bianco e
    scende a 4,42 sul `#FDFDFD` del `body`. Due valori indipendenti, tutti e due tarati su un
    fondo che il kit non usa.
    La libreria conosce già il rimedio — un filo bianco fra il controllo e l’anello, come sul
    cursore della barra di scorrimento — e nel kit lo applica a **3 anelli su 1.995**.

14. **La didascalia della focus area di Card Trendy contraddice il proprio disegno.**
    `docs/Posteit_assetGrafici_agenzie_20072026.pdf` p.53 scrive «Area focus: **basso sx**
    334*360 px», e il diagramma accanto disegna quel rettangolo **a filo dell'angolo in basso
    a DESTRA** del quadrato 1138×1138 (misurato sul PDF: distanza dal bordo destro **0**, dal
    bordo basso **0**). Ha ragione il disegno, e lo conferma il CSS: `.panel-cards-trendy`
    ancora lo sfondo con `background-position: 100% 100%`, quindi la focus è esattamente la
    parte che sopravvive a ogni banda (la card più stretta è 390 > 334). È un refuso di due
    lettere in una linea guida di consegna, ma manda l'agenzia a comporre l'asset dal lato
    sbagliato — e chi verifica il codice contro il documento apre un conflitto che non esiste.

---

**Recuperati dai diari il 28/08.** Erano stati misurati nei giri di agosto e scritti
**solo in prosa** dentro `CLAUDE.md`, cioè nel posto dove si tramanda il metodo e non in
quello da cui si estrae una segnalazione. È lo stesso difetto che questo file censisce
altrove: *un fatto vero che non sta nel campo giusto è un fatto che il sistema non usa.*

15. **Le quattro funzioni che aprono i pannelli del menu sono COMMENTATE, e il loro
    markup è vivo su 31 pagine.** `assets-da/core/js/utilita.js:496-559` tiene dentro
    `/* */` `navSideMenu`, `menuPanelOpn`, `menuBack` e `menuReset`. Il CSS che anima i
    pannelli è vivo (`.offcanvas-panel`, `translateX(±488px)` + `height: 0`, 0,5s,
    `core.css:12443`) e il markup pure — `left-side-offcanvas-sites.html` è incluso da
    **31 pagine**, e i tre `right-side-offcanvas*` da altre. Risultato: il livello 1 del
    drawer («Business» e sorelle) **non si apre**, e il pulsante `back-side-panel` non
    torna indietro. CSS e markup di produzione senza il comportamento che li governa.
16. **Trentasette pagine hanno un bottone `aria-controls="drilldown-menu"` e l'elemento
    esiste su UNA.** `includes-da/header/navbar-content-default.html` (35 pagine) e
    `-landing.html` (2) emettono il bottone; `includes-da/navigation/drilldown-menu.html`
    è incluso **solo da `pages/posteit/menu.shtml`**. Su 36 pagine su 37 l'attributo punta
    a un id che nel documento non c'è: per uno screen reader è un riferimento rotto, e per
    chi legge il markup è un menu che sembra esistere ovunque.
17. **`#content-cart` esiste su una pagina sola ed è nascosto.**
    `pages/posteit-area/form-generic/vol-01.shtml:29` — `<div class="content hide"
    id="content-cart">`. La barra carrello ha un include proprio
    (`includes-da/header/navbar-content-carrello.html`) e nessuna pagina la rende: da
    decidere se è materiale vivo mai attivato o un residuo.
18. **Refuso in una classe: `bordeer-sm-bottom-not`.**
    `pages/posteit-area/private/myposte/bacheca.shtml:241`, sul primo `.panel-tile`. La
    classe giusta è `border-sm-bottom-not`; così com'è non corrisponde a nessuna regola.
    Si **misura**: a xs, md e lg il primo tile è 1px più basso del secondo (208/209,
    102/103) e a **sm sono identici** (225/225), perché è l'unica banda in cui quella
    classe non doveva fare niente. *Una regolarità che salta esattamente una banda ha una
    causa, e qui è un refuso.*
19. **`.gap-*` condivide la scala di `.m*`/`.p*` fino al passo 4 e diverge al 5.**
    `.gap-5` vale **1rem** (`core.css:1713`) dove `.mt-5` vale **2rem** (`:1906`), e
    `.gap-6` non esiste mentre `.mt-6` sì. Oggi è **inerte** — nelle 50 pagine si usa solo
    `gap-3`, 26 volte — ma la sintassi promette una scala unica e la mantiene su cinque
    passi su sei. *Una regolarità che regge su cinque casi su sei non è una regola: è
    cinque casi*, ed è il tipo di trappola che morde il primo che scrive `gap-5`.
20. **`spacer-xs-*` è un'intera famiglia di utility che nessun CSS definisce.**
    `spacer-xs-top-40`, `-bottom-40`, `-right-20`, `-bottom-10`, `-bottom-20` compaiono nel
    markup (`bacheca-messaggio.shtml:116`, `pills-light-description.html:36`,
    `pills-light-genericform-list.html:18`) e **zero** volte in tutti i CSS del kit. Sul
    `.DEM_contenuto` di `bacheca-messaggio` il padding reso è `0` a ogni banda. O manca il
    foglio che le definisce, o sono il residuo di un sistema di spaziatura precedente.
21. **`.text-evidence` e `.text-error` sono dichiarate e non usate.** `core.css:432` e
    `:436` (`#df7400` e `#ba1b1b`, entrambe `!important`), **zero occorrenze** in tutto il
    markup. Da tenere o da togliere, ma vanno decise: sono due colori di stato senza
    consumatori, e `#ba1b1b` non compare in nessun altro punto della palette.
22. **Due `transition` senza stato d'arrivo, sulla stessa famiglia.**
    `.panel-cards { transition: all 0.25s }` (`core.css:9019`) e
    `.panel-cards .picture-wrap { transition: all 0.25s }` (`:9094`): **`.panel-cards:hover`
    e `.picture-wrap:hover` non esistono in nessun foglio del kit**. Non animano niente, e
    intanto dichiarano che la card ha un comportamento al passaggio del mouse — che è ciò
    che ha portato a cercarlo in Figma. Gemelle del difetto 3 (*un handler senza bersaglio*)
    e del difetto 11 (`prefers-reduced-motion` che non spegne niente): il kit accumula
    dichiarazioni di movimento che nessuno esercita.
23. **`.panel-cards-picture-stretch` e `.keybtn-extralarge` sono CSS morto** — 32 e 15
    regole, su quattro bande ciascuna, e **zero occorrenze nel markup**. La resa dello
    «stretch» la fanno `.panel-cards-picture` più uno dei quattro `mode-{xs,sm,md,lg}-stretch`;
    la `.keybtn` grande la fa `.keybtn-large`. ⚠ Da segnalare anche perché la prima **era
    l'ancora dichiarata** di due famiglie Figma: chi verifica il modello contro quella regola
    misura qualcosa che nessuna pagina rende.
24. **`includes-da/object/pills-light-login.html` ha un `<img>` con DUE attributi `class` e
    non è incluso da nessuna pagina.** Riga 74: `class="img-responsive center" src="…"
    class="mt-4 mb-4 center-block"`. Il parser tiene il primo e butta il secondo, quindi i
    margini dichiarati non si applicano; e siccome l'include è morto, il difetto non si vede
    mai. Due cose da decidere insieme: se l'include serve, e come deve rendere.
25. **Il claim del badge «Crescere sostenibili» cambia con la densità.**
    `crescere-sostenibili.png` (1x, 152×49) dice **«Per un 2030 a zero emissioni»**,
    `crescere-sostenibili@2x.png` (303×97) dice **«Per un 2030 carbon neutral»**: a densità 2
    il kit serve una versione **vecchia** del marchio. ⚠ Il badge è **deprecato per decisione
    del design** e in Figma resta volutamente censurato — quindi la segnalazione è al kit,
    non alla library. Dettaglio in `SEGNALAZIONE-LIBRARY.md §2`.
26. **`.box-messages` inverte l'etichetta di `.btn-primary` in hover — blu su blu.**
    `.box-messages-large.box-messages a:hover` ha specificità (0,3,1) e batte
    `.btn-primary:hover { color: #fff }` (0,2,0): il bottone rende **`#0047BB` su `#4270E4`**,
    contrasto ≈ 1,7:1, con l'icona che resta bianca perché la regola sull'svg non viene
    toccata. La correzione appartiene al kit — `a:not(.btn):hover`, come già fa
    `.panel-cards .cards-content a:not(.btn)` a `core.css:160`. Misure e tabella in
    `SEGNALAZIONE-LIBRARY.md §14`, dove era stato archiviato per errore: è un difetto del
    **kit**, non un buco della library.

27. **Un'icona senza classe di colore rende al NERO DI DEFAULT del browser.** `.icon svg`
    (`core.css:7806`) dichiara solo `height` e `width`; il colore lo danno i modificatori
    (`.icon-black` → `#1a1c1e` a `:7886`, `.icon-blue`, e le regole dei bottoni). Dove non ce
    n'è nessuno il glifo cade sul `fill` iniziale dell'UA, cioè **`#000000`** — un valore che
    in tutto `core.css` compare **una volta sola**, e non come colore d'inchiostro. Misurato
    dal DOM su `appuntamenti-home` a 414 e 1334: i **quattro `button.close`** dei drawer
    (`left-side-offcanvas-sites`, `right-side-offcanvas`, `-profilo`, `-bacheca`, quindi su
    quasi tutte le 50 pagine) rendono `rgb(0, 0, 0)` a entrambe le larghezze. Non è un difetto
    di resa vistoso — il nero puro e il `#1A1C1E` si distinguono a fatica — ma è l'unico
    inchiostro del kit che nessuno ha scelto, e chi lo porta in un design system ci mette un
    colore fuori palette. ⚠ Il conto è dei soli `button.close`: il censimento di **tutte** le
    `.icon` senza modificatore non è stato fatto.

28. **La stessa classe `.navbar-object` rende DIVERSA su `<a>` e su `<button>`, e la differenza
    non è voluta.** `core.css:8523` le dà `display: flex; padding: 6px` e `:8533` porta il
    padding a `6px 10px` a chi non ha `.icon-round`. Su un `<button>` è quello che succede. Su
    un `<a>` no: vincono due regole più specifiche che parlano di *link di navigazione*, non di
    questo componente — `.nav > li > a` di Bootstrap (`display: block`, 0,2,1) e
    `#content-navbar .navbar-nav > li > a:not(.btn-link) { line-height: 35px }`
    (`core.css:8508`, 1,3,1). Conseguenze misurate dal DOM (`home` e `form-01`, 414·768·1024·1334):

    | | `button.navbar-object` | `a.navbar-object` |
    |---|---|---|
    | display | flex | **block** |
    | altezza | **44** | **47** |
    | padding senza `.icon-round` | 6/10 | **6/6** |
    | spazio bianco fra i due `<span>` | assorbito dal flex | **~4px veri** |

    Quindi la lente dell'header pubblica esce **47,98 × 47** invece di 44×44 (il markup ha un
    a capo fra `</span>` e `<span class="obj-label">`), e il «Chiudi» della barra app esce
    **36 × 47** invece di 44×44 — 36 e non 40 perché lì i due span sono scritti attaccati. Due
    bottoni della stessa barra, con le stesse classi, larghi 44 e 36. In Figma è modellata la
    resa del `<button>`, che è quella voluta, e le due deviazioni stanno come override
    dichiarati sulle istanze (v. descrizione del set `navbar-object`).

29. **23 `<fieldset>` su 59 non hanno un caption valido, e 13 `<legend>` stanno dentro un
    `<div>`.** Misura sul sorgente (artefatti `__*` esclusi): **59 `<fieldset>`, 49 `<legend>`,
    ma solo 36 sono primo figlio del `<fieldset>`** — cioè solo 36 fanno da caption del gruppo.
    Le altre 13 stanno dentro un `<div class="form-group">`
    (`includes-da/object/pills-light-genericform.html:424, 452, 546, 849, 869, 887, 906, 930,
    951, 968, 1003`; `includes-da/navigation/right-side-offcanvas-bacheca.html:47`;
    `pages/posteit-area/private/myposte/bacheca.shtml:198`), e lì il browser non le tratta come
    nome del gruppo: `<legend>` è caption solo se è il **primo figlio** del `<fieldset>`. Sei
    file hanno fieldset senza nessuna legend — `pills-light-genericform-message.html` (3 su 3),
    `-square-controls.html`, `-list.html`, `-otherelements.html` (5 su 10),
    `cerca-mappa.shtml`, `cerca-mappa-risultati.shtml`.

    ⚠ **Severità graduata, e va detta**: **14 delle 15 legend con `id` sono referenziate da un
    `aria-labelledby`** sui singoli `<input>`, quindi il nome accessibile arriva comunque —
    il difetto è **strutturale**, non una perdita di accessibilità su tutta la linea. Le due
    eccezioni sì: `mylegradinline1-offcanvas` (`right-side-offcanvas-bacheca.html:47`), il cui
    id **nessuno referenzia**, e `bacheca.shtml:195-223`, che ha **due `<legend>` dentro lo
    stesso `<fieldset>`** — l'HTML ne ammette uno.

    La convenzione del kit è chiara e non è in discussione: delle 49 legend, **42 sono
    `sr-only`** e 7 `label-like`. Quindi i fieldset scoperti sono una dimenticanza, non una
    terza forma da modellare. In Figma infatti non lo sono: `sr-only` è
    `position:absolute; width:1px; clip:rect(0,0,0,0)` (`bootstrap.css:1153`), quindi sul
    canvas è indistinguibile da «nessuna legend», e la distinzione vive come property letta da
    Code Connect (v. `RESIDUI.md` §67, decisione del 10/09).

## 3. Figma, in numeri

201 famiglie (SET + componenti non-variante) su 9 page.

| tier | famiglie | | | |
|---|---|---|---|---|
| pubblico | 139 | **senza descrizione** | **68** | su 201 |
| `.atom/` | 34 | **senza citazione del kit** | **113** | su 201 |
| `.building-blocks/` | 20 | **zero istanze** (per page) | **96** | su 201 |
| `.pattern/` | 6 | | | |
| `.legacy/` | 2 | | | |

---

## 4. Il risultato del join, e il titolo non è quello atteso

| | |
|---|---|
| famiglie Figma **abbinate** a un'ancora del kit | **113** |
| famiglie Figma **senza riscontro** | **88** |
| include del kit **senza componente Figma** | **15** (quasi tutti falsi negativi, v. §5) |

**Il kit è sostanzialmente coperto.** Non c'è un buco di copertura: c'è un **buco di
documentazione**. Le 88 «senza riscontro» si spiegano quasi tutte così:

| | famiglie |
|---|---|
| **senza descrizione** e zero istanze | **35** |
| senza descrizione, ma con istanze | 19 |
| con descrizione (che però non cita il kit) e con istanze | 20 |
| con descrizione, zero istanze | 14 |

**54 su 88 non hanno proprio una descrizione.** Il join non le trova perché non c'è
niente da leggere, non perché il kit non le contenga: `banner-campaign` **è**
`campaign-alfa`, `hero-homepage` **è** `#content-abstract-hero`, `Table/Default` **è**
`.table`, `Embed/Video` **è** `embed-responsive`. Tutte e quattro risultano «senza
riscontro» solo perché nessuno l'ha scritto.

> **La conseguenza operativa è che la voce «707 descrizioni da scrivere» non è
> igiene: è ciò che rende il sistema censibile.** Finché due terzi delle famiglie non
> dichiarano la propria ancora, ogni censimento futuro ripartirà da zero e ogni verdetto
> «non esiste nel kit» sarà indistinguibile da «non l'ha scritto nessuno».

---

## 5. DA AGGIUNGERE

La lista dei 15 include senza componente si sgonfia quasi tutta alla lettura: **il
matcher ha prodotto falsi negativi** perché quei componenti in Figma ci sono, con un
nome che non somiglia alla classe e senza descrizione che la citi.

| include | esito |
|---|---|
| `pills-light-content-video-basic` · `-youtube` | **falso negativo**: `Embed/Video` esiste (costruito il 30/07) |
| `pills-light-popover` | **falso negativo**: Popover esiste su Overlays |
| `pills-light-showcase-right` | **falso negativo**: `pill-showcase` esiste su Section |
| `pills-light-content-titlekind` | 🧩 composizione (classe `kind` + tipografia) |
| `cards-payment-00..03` (vive) · `04..06` (morte) | 🚫 asset statico: `payment-card` non ha CSS in core |
| `pills-light-autocomplete-example` | ⏸️ parcheggio: libreria GOV.UK con CSS inline |
| `utilities/head-tag` · `footer-tag` | 🚫 non sono componenti: `<head>` e script |

### ⚠ Una lacuna vera, trovata dopo (fonte 8) — **chiusa il 01/08**

**Nel kit esistono DUE controlli chiamati «stepper», e il secondo non era coperto da
nessuna famiglia Figma**: `<ol class="steps steps-vertical">` — lista verticale di passi,
`core.css:11899-11990`, resa da `pages/.../cerca-spedizioni.shtml`. È diverso dal
`stepper` di Figma (che è `.progress.progress-multiple.progress-rounded`) e non aveva
controparte. **È l'unica voce «da aggiungere» che il censimento abbia prodotto.**

> **Costruito** (atto 23 di `ELIMINAZIONI.md`): `.atom/steps/item` **11666:3035**
> (`state = default|active|passed` × `ultimo`) e il contenitore `steps` **11668:221**,
> nella sezione Progress di Feedback, accanto all'omonimo con cui non va confuso. Misurato
> dal DOM su nove larghezze: **nessuna regola responsive**, e `.steps-vertical` **non ha
> nessuna regola CSS** in tutto il kit. Template Code Connect per entrambi.

L'ha trovata `stepper.figma.ts` — cioè il template Code Connect di un *altro* componente,
che nominava il caso omonimo per distinguersene.

**Per il resto, da aggiungere: niente di nuovo.** Restano aperte solo le voci già parcheggiate
(autocomplete GOV.UK, funnel-stepper, switch-round, ratio-3-7/16-9, breadcrumb-trim,
select-cyan, carousel-double) — tutte ferme per **assenza di markup** o per decisione del
team, non per svista.

---

## 6. DA TOGLIERE — **candidati, non verdetti**

> ⚠⚠ **Questa lista e' gia' stata smentita in parte.** Il primo giro non guardava lo
> showcase (§1): **almeno quattro** dei candidati qui sotto sono nominati per esteso in
> `pages/ui-elements-*.shtml`. La lista resta utile come *ordine di verifica*, non come
> elenco di condanne — ed e' esattamente il motivo per cui non ne e' stata eseguita
> nemmeno una riga.

⚠ Ogni riga va verificata con la **regola dell'ancora** prima di toccarla: cercare in
`core.css`, CSS app, vendor, **tutti** i markup, il JS, le **stringhe di contenuto
visibile** e gli **stati dinamici** (sticky/scroll/aperto esistono solo dopo scroll o JS).
Questo progetto ha già salvato tre componenti proprio all'ultimo controllo.

### 6a. Priorità: zero istanze **e** nessuna descrizione (35)

È l'intersezione che conta: niente che li consumi, e niente che dichiari perché
esistano. Fra questi, i più netti:

`Card/comparison/default` · `progress-bar/blu-reale-extra` · `progress-bar/blu-stimato-25%`
· `codice_OTP` · `toggle/boxed-group` · `abstract/default-12col` · `abstract/default-6col`
· `hero/scheda-prodotto/base` · `hero/scheda-prodotto/tabella` · `cosa-ti-serve` ·
`pill-showcase` (0 istanze) · `Footer-MiCo` (0 istanze) · `.pattern/card/appointment/consultant`
· `.pattern/card/appointment/office` · `.pattern/card/picture/mosaic-stretch` ·
`Card/bg/config-01-stretch`

I nomi con un **numero dentro** (`blu-stimato-25%`, `config-01`, `default-12col`) sono i
più sospetti: un valore congelato in un nome è quasi sempre un esemplare, non un
componente.

### 6b. Doppioni da consolidare, non da cancellare

- **`file-upload` × 3**: `file-upload` (0 ist.), `file-upload_small` (0 ist.) e
  **`file-upload (ghost ri-ancorato — da consolidare…)`** (1 ist.) — il nome stesso
  chiede la fusione.
- **`.atom/pill-showcase/image/verticale`** vs **`.atom/pills-showcase/image/estesa`** —
  **singolare e plurale nello stesso prefisso**: un refuso che spezza la famiglia in due.
- `banner md (ghost ri-ancorato)` — 37 istanze: v. Parcheggio, e ricordare che lega le
  due variabili della `Theme` cancellata.

### 6c. Da NON toccare, benché non abbinati

- **`.atom/*` e `.building-blocks/*`** (54 famiglie) modellano **sotto-parti** che nel
  kit non hanno una classe propria (`top-menu-item`, `media/trendy/subject`). Legittimi:
  serve la descrizione che dica di che pezzo sono parte, non la cancellazione.
- **`on-dark` / `on-brand`**: il progetto ha già stabilito che le famiglie `on-*` sono
  **costrutti Figma**, non classi del kit → Parcheggio 3 e 10.
- **`.legacy/accordion-header/search/child` ha 191 istanze**: si migra, non si cancella.
- **`stepper`** (12 istanze): ⏸️ il CSS sta in `myp.css` (app), non in core.

---

## 7. DA SISTEMARE

In ordine di quanto sbloccano.

1. **Scrivere l'ancora nelle descrizioni** — 68 famiglie non hanno descrizione, 113 non
   citano il kit. Formato già in uso: classe + `core.css:riga`. **È il prerequisito di
   ogni censimento futuro** (§4).
2. **Ri-censire i ghost con un metodo che li veda** — la passata per page non può
   trovarli. Sono ancora aperti ~20 `pattern/myposte/*` e il set `CTA` (80 istanze su
   Backup).
3. **I 21 include morti e i 24 solo-demo del kit**: decidere con voi se sono materiale
   in disuso da rimuovere dal kit o casi che la libreria deve continuare a coprire.
   `object-related-01/02/03` è il caso limite — **morti nel kit, ma il componente Figma
   è stato costruito da lì il 30/07**.
4. **I 6 difetti del kit** elencati in §2.
5. **Rifacimento Backup**: 24 delle 88 famiglie senza riscontro stanno lì, e con quella
   page se ne vanno da sole.

---

## 8. Riproducibilità

```
scratchpad/kit-inventario.tsv      146 include + 73 famiglie CSS + 54 pagine
scratchpad/figma-inventario.tsv    201 famiglie, 13 colonne
scratchpad/join.py                 python3 join.py
scratchpad/join-abbinati.tsv       113
scratchpad/join-solo-figma.tsv      88
scratchpad/join-solo-kit.tsv        15
```

Il join si rifà in un secondo dopo ogni modifica alle descrizioni: **è il modo per
misurare i progressi del punto 7.1** — ogni descrizione scritta bene sposta una riga da
«senza riscontro» ad «abbinata».


---

## 9. Ancoraggio eseguito (01/08) — il buco di documentazione è chiuso

Le 86 famiglie senza citazione (escluso Backup) sono state ancorate, in tre lotti
paralleli. **Zero «non trovata».**

| lotto | famiglie | certa | probabile | non trovata |
|---|---|---|---|---|
| Containment | 25 | 25 | — | — |
| Section | 30 | 28 | 2 | — |
| Navigation · Overlays · Feedback · Input · Action · Data display | 31 | 20 | 11 | — |

### La misura, riletta da Figma

| | prima | dopo |
|---|---|---|
| famiglie su page vive | 174 | 174 |
| **senza descrizione** | **41** | **0** |
| **senza citazione del kit** | **86** | **0** |

Ogni famiglia dichiara ora classe, riga di `core.css`, markup che la rende, e — dove
serve — nome nello showcase.

### Due fonti che non avevo dato, e le hanno trovate gli agenti

- **Fonte 7, lo showcase** (§1): decisiva per Containment, dove i titoli
  `<h3 class="area-heading">` di `ui-elements-form.shtml` ancorano da soli
  «Box frame (personalizzabili)», «Box rack (small-version)».
- **Fonte 8, i file Code Connect del repo** — `code-connect/**/*.figma.ts` contengono
  già citazioni riga-per-riga al kit, scritte da chi aveva il kit sotto mano. Sono la
  fonte più vicina a una risposta pronta, **e vanno riverificate**: v. il difetto qui
  sotto.

### Difetti trovati mentre si ancorava

1. **`abstract-search.figma.ts` è sbagliato**: dichiara `#content-abstract` /
   `.abstract-heading`, ma `cerca.shtml` rende `#content-main` con un `<h2>`. Chiude
   con una risposta la vecchia voce «`abstract/search` non ha ancora nel kit»: **l'ancora
   c'è, è il template Code Connect a descriverla male.**
2. **`stepper` non ha CSS proprio, da nessuna parte** — né in `core.css` né in `myp.css`.
   L'indizio che avevo dato agli agenti («sta in myp.css») era sbagliato e uno di loro
   l'ha verificato invece di fidarsi: il wrapper si appoggia solo a
   `.progress.progress-multiple.progress-rounded`. Correzione del backlog.
3. **`.atom/pills-showcase/image/estesa` non è un doppione** di
   `.atom/pill-showcase/image/verticale`: è il **secondo `<source>` dello stesso
   `<picture>`**. Il «singolare/plurale da consolidare» di §6b **cade**.
4. **`.pattern/card/appointment/office` e `/consultant` condividono la stessa classe**
   (`.panel-cards-default-up`): differiscono nel markup interno, non nel CSS.
5. **`Box-Rack` è il checklist dei requisiti password** — i testi Figma sono verbatim
   («Lunghezza da 8 a 16 caratteri»). Il nome generico nascondeva la funzione.
6. **`Footer-MiCo`** si distingue per `.partnership-area`, definita in
   `assets-da/custom/milano-cortina/css/milano-cortina.css:7` — **fuori da core**.

### ⚠ E un difetto della misura, che è mio

Il primo conteggio dava **6 famiglie ancora senza citazione**. Erano un artefatto:
l'estrattore pretendeva **almeno un trattino** nel nome della classe, e le classi del
kit senza trattino — `.breadcrumb`, `.progress`, `.lever`, `.toggles`, `.switch`,
`.media`, `.table`, `.kind` — non potevano corrispondere. Lette a mano, tutte e sei
citavano correttamente (`.toggles/.lever` core.css:5953-6055, `.breadcrumb` :8893-8931).

> **È la seconda volta in questa sessione che una regola di censimento mia sottostima**
> (la prima: il confronto nome-variante prendeva il *primo token* di `breakpoint=md-lg`).
> Entrambe le volte l'artefatto somigliava a un risultato. Il segnale affidabile per una
> classe non è la sua **forma** ma il suo **contesto** — il punto iniziale o
> `class="…"` — e una regola che filtra i candidati per forma va mutation-header prima
> di crederle. Regex corretta e documentata in `join.py` e `riconta.py`.


### Seguito: la passata Code Connect (fonte 8)

Rilanciata sui lotti dopo la scoperta. Su Navigation/Overlays/Feedback/Input/Action/Data
display, **28 famiglie su 31 avevano già un `.figma.ts` pre-verificato** — mancava solo
per `drilldown/layer`. Tutte e 31 sono passate a confidenza **certa**.

**La fonte ha corretto tre errori dell'agente**, non del kit — ed è il modo giusto di
usarla: come secondo parere, non come sorgente da copiare.

1. **`button/text/on-light` era stato ancorato a `.btn.btn-link`** (`core.css:10322`) —
   che è l'ancora di **`link/default`**. La classe giusta è `.btn.btn-default`
   (`:10057`). È **esattamente la confusione dell'atto 16**, in cui la cascata di
   `.btn-link` fa scegliere la famiglia sbagliata: ci è caduto anche un secondo lettore,
   il che conferma che non era una svista ma una trappola strutturale del CSS.
2. `.atom/button-group/chip/multiple` citava una pagina che usa `<input type="radio">` —
   cioè l'ancora di `chip/**single**`. Corretta con la pagina a checkbox.
3. `toggle/single/switch` citava la sezione showcase «Checkbox switch», che usa
   `.switch/.lever` (il pattern chip), invece di «Radio toggle», che usa `.toggles/.lever`
   (il vero interruttore). Il template Code Connect avvisa esplicitamente della trappola.

**Zero divergenze Code Connect ↔ kit** in questo lotto, a differenza di
`abstract-search.figma.ts` del lotto Section.

### Fonte 9: i sorgenti SCSS

Emersa in coda: `assets-da/core/css/dls/**.scss` sono i **sorgenti** da cui `core.css` è
generato, e non erano stati guardati nella prima passata. Utili quando una regola in
`core.css` è compilata e la sua intenzione si legge meglio nel sorgente.


### Bilancio finale dell'ancoraggio

| lotto | famiglie | certa | probabile | non trovata |
|---|---|---|---|---|
| Containment | 25 | 20 | 5 | — |
| Section | 30 | 28 | 2 | — |
| Navigation · Overlays · Feedback · Input · Action · Data display | 31 | 31 | — | — |
| **totale** | **86** | **79** | **7** | **0** |

Le 5 `probabile` di Containment includono **due retrocessioni da `certa`**, decise
dall'agente dopo la passata Code Connect. È il comportamento giusto: la confidenza è
un'affermazione sull'evidenza, non sul lavoro fatto, e va **abbassata** quando
l'evidenza si complica.

### Tre difetti veri emersi dalla riverifica

1. **`Box-Rack` è internamente incoerente — due ancore in un componente solo.** La
   property TEXT ha come `defaultValue` il testo verbatim della **checklist requisiti
   password** («Lunghezza da 8 a 16 caratteri», da
   `pills-light-genericform-otherelements.html`, stato via pseudo-elemento e **senza
   icone**), ma le sue istanze figlie sono davvero `.atom/input/state` →
   `input-state-success.svg`, che appartiene alla **lista download documenti**
   (`pills-light-genericform-list.html:110-116`, tag + icona + bottone «Scarica di
   nuovo»). Verificate entrambe sul kit: **sono vere entrambe**, e il componente ne
   mescola due. Non è stata scelta una lettura arbitraria: sono documentate tutte e due
   e la confidenza è scesa a `probabile`.
2. **`.legacy/accordion-header/search/parent` porta i colori di una classe morta.** I
   fill legati sul nodo (`#eef0ff` / `#0047bb`) sono la coppia esatta di **`.btn-filter`**
   (`core.css:10024`) — che nel kit è **codice morto**: zero markup reale, e l'unica
   stringa simile (`.btn-filter-search`) è una classe diversa. Il pattern vivo con le
   icone +/− sta su `.btn-link` / `.show-more` (`gamma.shtml:157-174`). Il componente ha
   **191 istanze** sul figlio.

   > **Riverificato il 01/08 (atto 24): la causa è giusta, i due bersagli no.**
   > `.btn-filter` è morta davvero — e la prova è per valore: su 9 pagine × 2 larghezze ×
   > 2 stati l'unico elemento che rende `#eef0ff` in tutto il kit è la pista di
   > `.progress.progress-rounded`; la coppia `#eef0ff`+`#0047bb` non compare mai. Ma le
   > **191 istanze sono del figlio, su Backup**, e il figlio sta bene: il *parent* ha 5
   > istanze, **una sola su una page viva**. E quell'unica non è né un filtro né un
   > accordion: è un **selettore di conto** (`a.link-lever`, `conti.shtml`) dentro
   > `abstract/myposte-conti`, su **una variante su cinque**. Il parent non è fedele
   > nemmeno alla classe morta (52/2-24/38/4 contro 48/12-16/20/8): **va ritirato, non
   > riparato**. Restano tre opzioni per l'unica istanza viva — decisione umana.
   >
   > **RITIRATO il 01/08 (atto 25).** E il perimetro si è allargato di un passo: `xs-1` e
   > `xs-2` non erano due breakpoint ma **due rese alternative dello stesso selettore di
   > conto** — xs-1 le pillole (quello che il kit rende), xs-2 una barra piena col chevron
   > che il kit non rende a nessuna larghezza. Tolta l'istanza, xs-2 restava senza il suo
   > unico contenuto proprio: eliminata la variante intera (costo: **1 istanza, su Backup,
   > dentro un frame chiamato `breakpoint=breakpoint5`**), rinominata `xs-1` → `xs`. Il set
   > espone ora i 4 breakpoint del kit; le 4 varianti superstiti hanno checksum identico.
3. **`.atom/level-range/value` aveva colori inventati** — `#0047bb` attivo e `#e2e2e6`
   default, mai verificati sul CSS. Il kit non cambia **mai** il colore del testo:
   `.active` aggiunge solo `font-weight:600` e un cerchio giallo `#eedc00` dietro il
   numero via `::before`. Corretto.

> Il terzo è la conferma che il rischio dichiarato all'inizio era reale, e che il modo di
> contenerlo funziona: **la riverifica contro il kit ha trovato valori inventati che
> nessun censimento di sola geometria avrebbe visto**, perché erano scritti in una
> descrizione e non in un nodo.


---

## 10. La lista «da togliere», rifatta sulle ancore vere — e **quasi niente va tolto**

La §6 era una lista di candidati dedotta da *assenza di descrizione*. Ora che ogni
famiglia dichiara classe, riga e markup, la domanda si puo' fare bene: non «somiglia a
una classe» ma **dove vive il markup che la rende**. `scratchpad/forza-ancora.py`.

### Le 86 appena ancorate

| esito | famiglie | |
|---|---|---|
| **viva** — markup in una pagina di produzione o in un include vivo | **54** | tenere |
| **solo-demo** — markup solo in `ui-elements-*` / include solo-demo | **23** | ⚠ decisione |
| **sotto-parte** — nessuna classe propria, modella un pezzo di un'altra | 6 | tenere |
| **da leggere** — markup non riconducibile a un file singolo | 3 | |
| **classe-morta** | **1** | candidato |
| **ancorata solo a un include morto** | **0** | — |

### Le altre 113 (dal join, per stato degli include abbinati)

| | famiglie |
|---|---|
| solo include vivi | 46 |
| vivi + solo-demo | 39 |
| vivi + solo-demo + morti | 19 |
| vivi + morti | 8 |
| solo-demo soltanto | 1 |
| **solo morti** | **0** |

### La conclusione, che ribalta la §6

> **Nessuna famiglia, su 199, e' ancorata esclusivamente a materiale morto.** Le 27 che
> toccano un include morto ne toccano anche uno vivo. I 21 include morti del kit **non
> sono la base di nessun componente Figma**: la preoccupazione con cui era partito il
> censimento — «`object-related` e' stato costruito da include che nessuno include» — e'
> vera sul kit e **innocua sulla libreria**, perche' quelle famiglie hanno anche
> un'ancora viva.

**Quindi non c'e' una lista «da togliere».** C'e' **una** decisione, e non e' una
cancellazione:

### Direttiva successiva: le 24 famiglie solo-demo sono in scope

Dal 04/08 la decisione è presa: **ogni cosa resa dal kit, demo comprese, deve
esistere in Figma nella forma corretta**. Queste famiglie non sono candidate al
ritiro, né semplicemente da marcare: le demo sono fonte di verità per il loro
contratto visivo e comportamentale. La lista seguente è quindi il perimetro del
ciclo di fedeltà demo, non una scelta di prodotto aperta.

Sono la libreria che documenta il **catalogo dei form e delle vetrine** —
`pills-light-genericform-*` e `ui-elements-*` — cioe' materiale che **nessuna pagina di
produzione rende**. Fra queste: `Modal`, `popover`, `popover-link`, `breadcrumbs` (30
istanze), `file-upload`, `square-controls/sm`, i due `progress-bar`, i quattro `toggle/*`,
`box-message/frame`, `Box-Rack`, `codice_OTP`, `media-wizard`, `.pattern/card/wizard`.

**Non sono un errore.** Un design system documenta anche cio' che il sito non usa oggi.
Ma vanno **dichiarate**, perche' oggi sono indistinguibili dalle altre e il progetto ha
una regola esplicita — *misurare sulle pagine di produzione, mai sulle demo* — che su
queste **non e' applicabile**: non c'e' una pagina di produzione su cui misurarle.

Per ciascuna si deve verificare il render della demo alle soglie responsive, gli
stati realmente presenti e il mapping Code Connect; una divergenza va corretta in
Figma, non ignorata perché il componente non compare su una pagina di produzione.

**Avanzamento del ciclo.** `Box-Rack` separato nelle sue due ancore il 05/08; la **famiglia
toggle** (`toggle/group`, `toggle/boxed-group`, `toggle/single/switch`, `toggle/element/switch`
e le due sorelle checkbox-radio) chiusa lo stesso giorno — misure in
`scratchpad/kit-misure-toggle.md`, atto 31 di `ELIMINAZIONI.md`. **Upload chiuso** lo stesso
giorno (atto 32, `scratchpad/kit-misure-upload.md`) e **modale chiusa** (atto 33,
`scratchpad/kit-misure-modal.md`). Restano `.pattern/card/wizard`, `.atom/slider-item`,
`.atom/table/caption`.

**Un dato del censimento era sbagliato in tutte e tre le colonne**: il terzo main upload era
registrato come «file-upload (ghost ri-ancorato), 5 varianti, 532, 1 istanza». E' invece un
gemello di `file-upload_small` — 4 varianti, 392 — e teneva **sei** istanze, tutte quelle
della board, mentre il set vivo ne aveva zero. I ghost non sono rilevabili per page
(limite gia' dichiarato in §11): quando una riga li riguarda, va riletta dal main, non dal
censimento.

Una cosa che il primo giro insegna sul metodo: **misurare su una demo non e' misurare peggio,
e' misurare senza rete.** Sulla produzione una regola sbagliata la smentiscono dieci pagine;
qui l'unico controllo e' misurare **due larghezze dentro lo stesso breakpoint** e forzare gli
stati — e senza quello un riflusso di testo si travestiva da regola di modo.

### I due residui veri

- **`.legacy/accordion-header/search/parent`** — unica `classe-morta`: i colori vengono
  da `.btn-filter`, che nel kit non ha markup. ~~191 istanze sul figlio: **si migra**.~~
  **Corretto il 01/08 (atto 24)**: le 191 sono del *figlio*, su Backup, e il figlio è
  ancorato bene. Il parent ha **1 sola istanza viva** e non è fedele nemmeno alla classe
  morta: **si ritira**. **Ritirato il 01/08 (atto 25)**, insieme alla variante `xs-2` che
  esisteva solo per ospitarlo. Resta ghost con 5 istanze fra Backup e main ghost: muore con
  Backup. Buco di copertura che ne esce: **`.link-lever` non ha una famiglia Figma**.
- **`banner md (ghost ri-ancorato)`** e **`file-upload (ghost — da consolidare)`**:
  duplicati dichiarati nel nome, da fondere con l'originale.

### ⚠ Due difetti del classificatore, corretti

1. `.atom/tag` era finito in `classe-morta` perche' la nota diceva «tag-recommended e
   tag-evidence nel CSS ma nessun markup li usa» — parlava di **due toni**, non della
   classe, e la stessa riga citava **tre pagine di produzione**. Corretto: `classe-morta`
   solo se **non** c'e' markup di produzione. Una regex sul testo di una nota non basta,
   va incrociata col dato.
2. L'analisi copre le **86 appena ancorate**; le altre 113 sono classificate col join di
   stamattina, che e' piu' grossolano (per classe, non per markup). Le conclusioni valgono
   su entrambe solo perche' **entrambe danno zero** sul bucket che conta.

29. **`cards-trendy-03.html` scrive `Pu&egrave;` dove serve `Pu&ograve;`** — la card
    «Nuova Postepay Digital» della home rende «**Puè** essere tua in pochi click».
    Unica occorrenza in tutto il kit; riprodotta in Figma per fedeltà.

30. **Il trigger del modale di produzione è rotto: il click sottomette il form invece di
    aprirlo.** Su `pages/posteit/login.shtml` il bottone che punta a `#loginModal` è un
    `<button type="submit">` dentro il form, non un `<a>`: Bootstrap 3 chiama
    `preventDefault()` solo sugli `<a>` (`vendor/bootstrap/js/bootstrap.js`, handler
    `data-toggle="modal"`), quindi il form parte e il modale non si apre mai — misurato dal
    DOM: la `url` cambia e `#loginModal` sparisce. Su `pages/posteit/cerca-spedizioni.shtml`
    il markup del modale c'è e **nessun trigger lo apre**. Conseguenza: il modale rende
    soltanto sulla pagina di galleria `pages/ui-elements-form.shtml`, che non è di
    produzione — cioè **su nessuna delle 50 pagine il modale è raggiungibile**.

31. **Tre veli per lo stesso ruolo, con tre valori diversi.** `#overlay` è `#1a1c1e` @ .5
    (`core.css:12121`, 49 pagine su 50, iniettato da `overlayCreate()`); `.modal-backdrop`
    è `#000000` @ .5 (`vendor/bootstrap/css/bootstrap.css:5901`, stesso z-index 1040);
    `#content-menu` — il velo del drilldown — è `rgba(0,0,0,.5)` (`core.css:12135`), cioè
    il valore di Bootstrap e non quello del kit. Due sono già registrati insieme al §
    «stati nascosti»; il terzo è nuovo. In Figma sono modellati come sono, perché
    unificarli sarebbe una decisione del kit e non del design system.

32. **`.previous-offer s` è CSS morto, e disegna un barrato che il kit non rende mai.**
    `core.css:11599-11612` azzera la decorazione del tag `s` e mette al suo posto una riga
    ruotata di −30° con un `::after`; `:11595` gli dà anche un corpo dedicato
    (`.offer-box.previous-offer s span { font-size: 1.25rem }`). Ma nel markup del kit quel
    tag **non compare mai**: le sei occorrenze del prezzo barrato sono tutte `<del>`
    (`cards-detailed-recommended-01.html:37`, `cards-comparison-01.html:25`, `vol-01.shtml:89`,
    `scheda-default.shtml:127`, `scheda-concept-b03.shtml:131`, `scheda-concept-a03.shtml:141`).
    Misurato dal DOM su `gamma` e `scheda-default` a 414 e 1334: `.previous-offer s` = **0 nodi**,
    e il barrato reso è il `line-through` di default del `<del>`. O il markup doveva usare `s`,
    o le tre regole vanno tolte: finché convivono, chi legge il CSS modella una figura che non
    esiste. In Figma è modellato ciò che il kit **rende** (`.component/pricing/discount`,
    16/24 peso 400 con `line-through`).

33. **`brand` include tre volte la stessa card, e le due varianti pronte non le usa nessuno.**
    `brand.shtml:184-190` include `cards-default-icon-00a.html` **tre volte** dentro la riga
    `hidden-xs` di «Servizi online utili»: tre card identiche col titolo **«Paga»** e l'icona
    `ico-generic-document`. Accanto, nella stessa cartella, `cards-default-icon-00a1.html`
    («Spedisci») e `-00a2.html` («Vieni in Poste») esistono, sono scritte, e **non le include
    nessuna pagina** — verificato su tutto `pages/` e `includes-da/`: zero consumatori. La
    firma e' quella di un copia-incolla: la riga `visible-xs` accanto rende invece i tre
    `.keybtn`, che sono tre servizi **diversi**. In Figma e' riprodotto com'e' (tre «Paga»),
    perche' il criterio e' la fedelta' alla resa; ma se i tre servizi dovevano essere diversi,
    e' il markup a essere sbagliato, non il design.

34. **`h4` e `h3` differiscono per la sola interlinea, e nel verso sbagliato.** Nella scala
    tipografica (`core.css:309-322`, **nessuna media query**) `h3, .h3, .title-small` vale
    `1.25rem / 1.875rem` = **20/30** e `h4, .h4` vale `1.25rem / 1.75rem` = **20/28**: stesso
    corpo, stessa spaziatura (0), stesso peso (600). E' l'unico gradino della scala che **non
    cambia corpo** — h2 24, h3 20, h4 **20**, h5 16, h6 14 — e cambia l'interlinea *stringendola*
    su un livello piu' piccolo, mentre la convenzione tipografica e' l'opposto (piu' il corpo
    scende, piu' l'interlinea si allarga in proporzione). Le due rampe sono anche l'unica coppia
    della scala che un lettore non puo' distinguere guardando un titolo isolato.
    Misurato dal DOM su 50 pagine x 4 larghezze: la rampa **h4 e' resa da 9 elementi per banda su
    4 pagine** (`assistenza-chiamaci` ×6 e `myposte-index` ×2 via `cards-default-call-01/02` e
    `cards-default-up`, `bacheca-messaggio` ×1), la rampa **h3 da ~229 per banda su 36 pagine**;
    e **nessuno dei 139 elementi a corpo 20 cambia firma fra le quattro bande**. Se i due gradini
    dovevano essere lo stesso, la correzione costa una riga di CSS e in Figma un token; se
    dovevano essere diversi, e' il **corpo** a dover cambiare, non l'interlinea. In Figma sono
    modellati tutti e due (`heading/small` 20/30 e `heading/h4` 20/28), perche' il criterio e' la
    fedelta' alla resa — ma la voce resta aperta finche' il team non decide.
    ⚠ Da non confondere con `.h4.content-heading` (solo `profilo`): li' il 20/28 sotto 1200 e il
    **28/42** da 1200 vengono da `/* Pop - cross */` (`core.css:14377`), che vince su `.h4` per
    ordine di sorgente a pari specificita' — quella e' una rampa vera e ha il suo stile
    (`.component/section/heading-h4`).

35. **`.animation-03-objgroup` e' CSS morto.** `core.css` dichiara per intero il terzo gruppo
    di bolle — dieci `span:nth-child(N)` con durate, delay, dimensioni e colori propri, righe
    ~1230-1330 — e **nessun markup lo porta**: zero occorrenze di `animation-03-objgroup` in
    tutto `pages/` e `includes-da/`. Misurato dal DOM su 50 pagine: i gruppi resi sono solo
    `-01` (9 pagine) e `-02` (6). Non orfana nessun valore — le durate 11s, 35s e 45s che il
    `-03` porta vivono anche sul `-02` — quindi e' peso di manutenzione, non un buco.
    ⚠ Nello stesso blocco c'e' un secondo difetto, piu' insidioso perche' *rende*:
    `.animation-objgroup.animation-01-objgroup span:nth-child(6)` e' dichiarato **due volte**
    con lo stesso selettore (`core.css:1040` e `:1051`), quindi vince il secondo e la prima
    dichiarazione — `animate-move-06`, `20s`, delay `7s`, cerchio 40x40 con bordo — non rende
    mai. La bolla resa e' `animate-move-07`, `15s`, delay `3s`, 110x110.

36. **`defaultbutton`: uno spazio mancante nell'etichetta di un bottone della vetrina.**
    `includes-da/object/pills-light-genericform-btn.html`, sezione «Buttons icon», prima riga:
    il terzo bottone porta `defaultbutton` dove i suoi undici gemelli — nelle altre sedici
    sezioni della stessa pillola e nella riga disabilitata subito sotto — scrivono
    `default button`. Rende su `ui-elements-form` alle quattro larghezze, ed e' l'unica
    occorrenza in tutto il kit. Riprodotto in Figma per fedelta' alla resa.

37. **Il secondo file dell'elenco upload perde `visible-xs`, e la parola «elimina» compare
    anche da sm.** `includes-da/object/pills-light-genericform.html:735` scrive
    `«span class="fs-small fw-semibold"»elimina«/span»` dove la riga gemella a `:754` — e ogni
    altra occorrenza del pattern — scrive `«span class="visible-xs fs-small fw-semibold"»`.
    L'intenzione e' chiara e la dice l'altro span della stessa `«a»`, che porta `hidden-xs`
    sull'icona: **icona da sm, parola a xs**. Misurato dal DOM su `ui-elements-form` a 414 e
    1334, il secondo `li` diverge dal primo in due modi:

    | | primo `li` | secondo `li` |
    |---|---|---|
    | 1334 — larghezza del link | **24** (sola icona) | **79** (icona + 4,5 + 50,5 di testo) |
    | 414 — altezza del link | **26** (span `block`, 20) | **30** (span `inline`, line box 24) |
    | 414 — altezza del `li` | **88** | **92** |

    I 4px di altezza a xs sono la conseguenza aritmetica: senza `visible-xs` lo span resta
    `inline`, quindi la sua line box e' lo strut dell'`«a»` (16/24) invece dei 20 del blocco.
    Riprodotto in Figma per fedelta' alla resa, con la ragione scritta nel nome del nodo.

38. **`qualitaà`: la parola e l'entita' scritte tutte e due.**
    `includes-da/object/pills-light-genericform.html:963` chiude il paragrafo del blocco
    `.form-inline` con `sondaggi di qualita&agrave; personalizzati`: l'autore ha scritto la
    parola **senza** accento *e* l'entita', e il browser rende **«qualitaà»**. Unica occorrenza
    nel kit (le altre nove `qualit&agrave;` sono corrette, compreso il paragrafo che sta sei
    righe piu' su nello stesso fieldset).

    Il refuso non e' cosmetico: quel carattere in piu' **cambia il punto di andata a capo a
    xs**. Il paragrafo e' largo 356 e passa da **6 righe (144) a 7 (168)**, quindi la colonna
    da 222 a 246 e il fieldset da 1384 a **1408** — misurato in Figma prima e dopo la
    correzione della stringa, e con le altre tre bande ferme alla cifra. Riprodotto verbatim
    per fedelta' alla resa.

39. **`legend { color: #333333 }` di Bootstrap affiora sulle legend dei fieldset.**
    `assets-da/vendor/bootstrap/css/bootstrap.css:2505-2513`, e `.label-like` (core.css:4821)
    non lo sovrascrive. Conseguenza: **la stessa classe rende due colori, e il discriminante e'
    il TAG** — su un «legend» #333333, su uno «span» #1A1C1E (ereditato dal corpo). Nel kit
    `.label-like` sta su **96 «span» e 7 «legend»**. `#333333` non appartiene alla palette del
    kit: la rampa dei grigi e' virata al blu (`#2f3337`, `#46474a`), questo e' un grigio neutro
    puro e compare **solo** qui. Modellato in Figma come `color/gray/legend` +
    `color/text/legend`, fuori dalla rampa e nominati per ruolo — la stessa forma di
    `color/orange/focus` e `color/red/notification`.

40. **`textarea` e' l'unico membro senza classe di una lista di selettori, quindi e' l'unico a
    perdere contro Bootstrap.** `core.css:5075-5092` dichiara `border: none; border-bottom: 1px
    solid #909194; padding: 0px 8px; height: 2.5rem` per una lista di quattordici selettori. Di
    questi, **dodici sono `input[type=…]`** — che con l'attributo valgono (0,1,1) — e uno e'
    `select.form-control`, (0,1,1): tutti e tredici battono `.form-control` di Bootstrap, che e'
    (0,1,0). **`textarea` e' un selettore di elemento nudo, (0,0,1), e perde.**

    Misurato dal DOM su `ui-elements-form` alle quattro larghezze: l'`«input»` rende `padding:
    0 8px`, `height: 40`, `border-radius: 0` e il filetto inferiore del kit — cioe' cio' che
    l'autore ha scritto; il `«textarea»` rende `padding: 6px 12px`, `height: auto` e **`border:
    1px solid #CCCCCC` su tutti e quattro i lati**, cioe' `.form-control` di Bootstrap
    (`bootstrap.css:2567-2584`). `#CCCCCC` non appartiene alla palette del kit — la rampa dei
    grigi e' virata al blu (`#C6C6C9`, `#909194`) — ed e' la stessa classe gia' registrata per
    il `buttonface` di `.btn-overlay` (§…) e per il nero dell'user agent sulle icone senza
    modificatore di colore (§27): **un default del vendor che affiora dove la regola del kit
    non arriva.**

    ⚠ Due delle tre conseguenze sono benigne e una no. `height: auto` **serve**, perche' senza
    di lui l'attributo `rows="6"` non avrebbe effetto e la textarea resterebbe alta 40; il
    padding 6/12 e' una differenza di respiro. Il bordo no: una textarea incorniciata di grigio
    chiaro su quattro lati e' un altro oggetto rispetto ai campi sottolineati che le stanno
    accanto nella stessa pillola.

    In Figma e' modellato **com'e' reso** (`text-area/border-default` = `#CCCCCC`, raggio 8,
    quattro lati), che e' il criterio di questo progetto; la segnalazione riguarda il kit.
    Rimedio suggerito: `textarea.form-control` invece di `textarea` nella lista — una parola,
    e la riga `textarea.form-control { border-radius: 0.5rem }` a `core.css:5538` dimostra che
    l'autore quella forma la conosce.

41. **`flex--row`: un trattino di troppo, e la classe non esiste.**
    `pages/posteit-area/private/myposte/index.shtml` — il terzo `.box-frame` della pagina porta
    `class="box-frame box-yellow flex flex--row m-0"`. La classe del kit è `flex-row`
    (`core.css`, utility del flex); `flex--row` non compare **da nessuna parte** nel CSS, quindi
    la regola non si applica e il box resta alla direzione di default di `.flex`, cioè `row`.

    ⚠ **Il refuso è benigno per un motivo che non regge da solo**: `flex-direction` vale `row`
    di default, quindi togliere la classe non cambia nulla *a questa larghezza*. Ma la sorella
    `flex-sm-row` esiste e serve a **cambiare direzione da 768 in su**, e un autore che
    correggesse `flex--row` in `flex-column` o in `flex-sm-row` scoprirebbe che la pagina si
    comportava come si comporta per default, non per scelta scritta.

    Trovato misurando §86-b: il censimento raggruppava i `.box-frame` per **firma di classi**, e
    due firme che dovevano essere una sola sono rimaste distinte. *Un refuso in un attributo
    `class` non produce un errore: produce una popolazione in più in un censimento, ed è l'unico
    posto dove si vede.* Rimedio: `flex-row`.

## §42 — `.popover-content { width: 140px; /* test */ }` (16/09)

`core.css:9833-9836`. Un `width` **fisso** su un pannello che Bootstrap dimensiona col contenuto,
con un commento che dice letteralmente `/* test */`.

**Che cosa produce, misurato** (`tools/gate/sonda_popover.mjs`, `scratchpad/popover-kit.json`): il
`.popover` dichiara `max-width: 276px` e non lo raggiunge **mai** dal lato del contenuto — il
contenuto resta 140 e il popover 144, e l'unica cosa che può allargarlo è il `.popover-title`, che
quel `width` non ce l'ha (144 → **168,94** da sm in su, quando c'è un titolo). Il risultato è che
un testo lungo non si allarga: si **allunga**, da 98 a 178 di altezza su 115 caratteri.

Non è un difetto di resa — il kit rende quello che rende, e Figma ora lo riproduce alla cifra
(102 · 182 · 229). È un valore **lasciato lì**: il commento lo dichiara da sé, e finché resta,
`max-width: 276` è una riga che non governa niente.

## §43 — `.tag-recommended` ripete i valori di `.tag` (17/09)

`core.css:10421` dà a `.tag` `background-color: #eedc00` e `color: #1a1c1e`; `core.css:10454`
dà a `.tag-recommended` **gli stessi due valori**. È un modificatore che non modifica niente:
nel DOM le due rese sono indistinguibili, ed è per questo che in Figma le varianti `tone=base` e
`tone=recommended` hanno la firma identica (78×24, stesso fondo, stesso testo) — non è un
duplicato della libreria, è il kit.

**DECISIONE DELL'UTENTE (18/09): `recommended` DEVE distinguersi, e la domanda al kit è COME.**
Non è quindi codice morto da togliere: è una regola mai scritta. Quello che serve dal kit è una
decisione di disegno — un fondo diverso, un'icona, un bordo — e finché non arriva Figma tiene la
variante `tone=recommended` per la regola dell'ancora, con la ragione dichiarata nella descrizione
del set `.tag`.

> *Una classe chiamata `recommended` che rende identica alla base non è una scelta: è un
> modificatore a cui nessuno ha dato un valore.* La prova che lo distingue da un duplicato è che il
> nome porta un'intenzione — «consigliato» è un'informazione che il markup vuole dire — mentre il
> CSS non la rende visibile a nessuno.

## §44 — `:active:focus` su un bottone torna ai valori di BOOTSTRAP, e il ring sparisce (18/09)

Misurato col censimento degli stati (`tools/gate/sonda_stati_censimento.mjs`, giro 377, dati in
`scratchpad/stati/censimento-kit.json`): il kit ristila `.btn:active` coi propri valori —
`background` e `border` a **`#00297A`**, cioè `color/blue/20` — ma **non ristila la
combinazione `:active:focus`**, che resta quella di Bootstrap. Su un `a.btn.btn-responsive`,
51 pagine su 51 e **980 bottoni**:

| | `.btn:active` (kit) | `.btn:active:focus` (Bootstrap) |
|---|---|---|
| `background-color` | `#00297A` | **`#204D74`** |
| `border-color` | `#00297A` | **`#122B40`** |
| `outline` | nessuno | **`3px solid transparent`, offset −2** |

Due conseguenze, e la seconda è la più grave:

1. i due colori sono **fuori palette** — il censimento dei colori del 17/09 non poteva vederli
   perché esistono solo da interazione, e nessuno dei due ha un token (`#204D74` e `#122B40`
   sono il `darken()` di Bootstrap su `.btn-default`);
2. **l'`outline` diventa trasparente**, quindi premendo un bottone che ha il fuoco da tastiera
   il ring `3px #E47701` — l'unico anello di tutto il kit, `core.css:1367` — **scompare**. È lo
   stato in cui un utente da tastiera passa ogni volta che attiva un bottone con Invio o Spazio.

La combinazione si raggiunge anche col mouse (il `mousedown` dà il fuoco e poi l'active), dove
`.focus-mouse` spegne il ring ma **non** riporta i colori: lì si vede solo il `#204D74`.

Rimedio kit-side: aggiungere `.btn:active:focus` (e `.btn:active:focus:not(:focus-visible)`)
all'elenco che già porta i valori del kit su `.btn:active`, oppure togliere la regola di
Bootstrap dalla cascata. In Figma non c'è niente da correggere: il file **non modella gli stati
di interazione** — v. `RESIDUI.md` §105.

> **Un difetto che vive solo nell'INCROCIO di due stati non lo trova nessun censimento a
> riposo, e nemmeno uno che provi gli stati uno per uno.** `:active` è giusto, `:focus` è
> giusto, `:active:focus` no — e in CSS la specificità della coppia batte le due regole singole.
> Il predicato che lo trova è leggere i selettori **come li dichiara il foglio**, combinazioni
> comprese, invece di enumerare gli stati che ci si aspetta.

## §44-bis — `content-navbar-premium`: la regola è viva, la classe non esiste in nessun markup (18/09)

`core.css:8519-8520` dichiara `#content-navbar.content-navbar-premium { background-color: #002e5d }`
e la classe **`content-navbar-premium` non compare in NESSUN file** del kit: zero occorrenze su
tutti gli `.html` e `.shtml`. È la terza occorrenza della stessa classe di difetto già registrata
qui — `segments-*` morta per ammissione del CSS, `ctrl-btn-*` handler JS senza bersaglio: *una
regola viva senza nessuno che la attivi*.

Il colore l'ha trovato il censimento del DOM del 17/09 dal lato opposto: `#002E5D` è fra le tinte
che il file **dichiara** e il kit **non rende** — e lì la spiegazione ovvia («un token di troppo»)
era sbagliata, perché il CSS ce l'ha.

**Che cosa serve dal kit**: sapere se la navbar premium è un pezzo **perso** (il markup che la
portava è stato rimosso, e allora la regola va ricollegata o cancellata) o **futuro** (sta lì per
una variante d'ambito mai spedita). Nel frattempo in Figma i due token che la modellavano —
`color/navy/premium` e `color/display/surface/premium` — sono marcati `⛔ DEPRECATA` col censimento
sui quattro carrier in descrizione, e vengono cancellati: se il kit risponde, il token rinasce col
componente.

> **Un token senza ancora e una regola senza markup sono lo stesso difetto visto dai due lati, e
> solo uno dei due lati sa quale dei due va corretto.** Dal lato Figma la voce si legge «questo
> token non serve»; dal lato kit si legge «questa regola non la attiva nessuno». Cancellare il
> token chiude la prima e lascia aperta la seconda — ed è per questo che la voce sta qui e non
> solo in `RESIDUI.md`.


## §45 — Il gradiente segnaposto di un generatore, lasciato in due pagine di produzione (18/09)

`landing.shtml:200` e `premium.shtml:185` portano la fascia scura con un **attributo `style`**:

```html
<div class="content content-multiwrap mode-dark" style="background: rgb(2, 0, 36); background:
    linear-gradient(90deg, rgba(2,0,36,1) 0%, rgba(121,9,111,0.7819328414959734) 50%,
    rgba(201,0,255,1) 100%);">
```

Nero-viola-magenta con un'alfa a **sedici cifre decimali**: è l'output letterale di un generatore
di gradienti CSS lasciato al suo valore di default. Non è una tinta del sistema — `#020024`,
`#79096F` e `#C900FF` non compaiono da nessun'altra parte nel kit — e non è nemmeno una classe:
è uno `style` inline su una pagina di esempio che il kit usa come riferimento di resa.

Il censimento dei gradienti del 18/09 (`tools/gate/sonda_gradienti.mjs`, 51 pagine × 4 larghezze)
lo trova in **8 occorrenze su 2 pagine**, e dipinge a tutte e quattro le bande.

⚠ **E Figma lo riproduce alla cifra**: le due istanze di `content-multiwrap` di `landing` e
`premium` portano un `GRADIENT_LINEAR [#020024 #79096F #C900FF]` **letterale**, non legato. È la
regola della fedeltà applicata bene a una sorgente sbagliata: *il kit è la fonte di verità del
rendering, non della tavolozza*, e qui il rendering è il default di un generatore.

**Che cosa serve dal kit**: la tinta vera della fascia `mode-dark`, o la conferma che lo `style`
inline è un residuo da togliere. La decisione su che cosa fare in Figma nel frattempo — tenerlo
(fedeltà) o sostituirlo con un fondo del sistema (igiene della tavolozza) — sta in `RESIDUI.md`
§106: non la prende questo file, ma va presa, perché finché resta implicita il gradiente è nel
design system senza che nessuno l'abbia scelto. **Presa il 24/09**: si tiene, dichiarato nel nome dei nodi, finché il
kit non risponde.

> **Un valore con troppe cifre è una firma.** `0.7819328414959734` non è una decisione di
> nessuno: nessun designer scrive sedici decimali di alfa. Il numero stesso dice da dove viene il
> pezzo, e il predicato costa un'occhiata — *più precisione di quanta ne possa portare
> un'intenzione.*


## §46 — I puntini di troncamento compaiono anche quando non c'è niente da troncare (18/09)

`.line-clamp::before` porta `content: "..."` **senza condizione** (`core.css:460-471`): è un
`::before` in posizione assoluta a `right: 0; bottom: 0` con fondo bianco, affiancato da un
`::after` bianco 16×16 che lo stacca dal testo. Il clamp vero lo fa `max-height` più
`overflow: hidden`, e i puntini **non sanno** se quel clamp abbia tagliato qualcosa.

Misurato sul DOM, 51 pagine × 4 larghezze (`scratchpad/clamp/clamp.mjs`, dati in
`clamp.json`): **60 elementi `.line-clamp`, e solo 13 sono davvero troncati** —
`scrollHeight > clientHeight`. Sugli altri **47** i tre puntini si vedono su un testo che finisce
da sé, e sono l'unica cosa che l'utente legge come «qui manca del testo».

**Che cosa serve dal kit**: la regola del `::before` dovrebbe essere condizionata al troncamento —
in CSS puro non si può, ma il JS che il kit già carica potrebbe aggiungere una classe quando
`scrollHeight > clientHeight`, come fa `doEqualize` per le altezze. In alternativa i puntini vanno
tolti e il troncamento resta muto, che è il comportamento di `-webkit-line-clamp`.

**DECISIONE DELL'UTENTE (18/09): Figma TIENE la propria resa, e la divergenza è dichiarata.** Il
file usa `maxLines`, quindi mostra i puntini **solo dove tronca davvero**: 13 casi su 60 invece di
60 su 60. È una divergenza voluta dalla resa del kit, ed è l'unica di questo tipo presa finora.

> **La fedeltà alla resa è il criterio finché la resa è una DECISIONE; quando è un difetto, la
> fedeltà lo copia.** Riprodurre il kit alla lettera qui vorrebbe dire disegnare «…» in fondo a
> 47 testi che finiscono da sé — cioè mettere nel design system la cosa che questa segnalazione
> chiede di togliere. *Il confine non è «quanto è grande la differenza»: è se dall'altra parte
> c'è qualcuno che ha scelto.*

> **Un pezzo che non ha uno stato «spento» non è un pezzo, è una decorazione.** Il `::before` è
> disegnato bene — fondo bianco, maschera, posizione — e nessuno gli ha dato la condizione che lo
> rende informativo. È lo stesso difetto di `ctrl-btn-*` visto dall'altro lato: là un
> comportamento senza nessuno che lo inneschi, qui un segnale che si accende sempre.


## §47 — `$color_success_95` vale due colori diversi in due file del kit (18/09)

| file | dichiarazione |
|---|---|
| `assets-da/core/css/dls/_variables.scss:42` | `$color_success_95: #EFF9EC` |
| `assets-da/core/js/poste-it.js:41` | `var $color_success_95 = "#ccebc3"` |

Stesso nome, due valori — e non sono vicini: `#EFF9EC` è un verde quasi bianco, `#CCEBC3` è un
verde chiaro pieno. Il CSS compilato porta `#EFF9EC` (8 file, `core.css` compreso), il JS porta
l'altro e nessuno dei due sa dell'altro.

Trovato dal verso opposto, censendo la rampa `green` del design system (`RESIDUI.md` §103-b): in
Figma la rampa ha **quattro** gradini (`40 · 60 · 90 · 95`) e il kit ne dichiara **due**. Dei due
in più, `color/green/90` = `#CCEBC3` ha per unica ancora la riga del JS, cioè il valore che il JS
chiama `95`; `color/green/60` = `#00A751` non compare da nessuna parte.

**Che cosa serve dal kit**: quale dei due è il `success 95`, e se il `#CCEBC3` sia un gradino a sé
(e allora gli manca un nome) o un residuo. Finché non arriva, in Figma i due gradini restano e la
loro ancora è scritta com'è — una nel CSS, una in una variabile JavaScript.

> **Una variabile duplicata in due linguaggi è una fonte di verità e mezza.** Il CSS si compila e
> il JS no, quindi il secondo valore non viene mai verificato da niente: si vede solo mettendo i
> due file uno accanto all'altro, che è una cosa che nessun censimento fa se non gli si dice di
> guardare **fuori dal CSS**.

## §48 — Le due righe di `.list-file` si comportano in modo diverso da sm in su (18/09)

`includes-da/object/pills-light-genericform.html:719-760` rende due `<li class="list-file-excel">`
che nelle intenzioni sono la stessa riga — stesso box, stesso link di eliminazione. Il markup
dell'azione però differisce di **una classe**:

| | icona | testo «elimina» |
|---|---|---|
| primo `<li>` | `<span class="icon hidden-xs">` | `<span class="visible-xs fs-small fw-semibold">` |
| secondo `<li>` | `<span class="icon hidden-xs">` | `<span class="fs-small fw-semibold">` — **senza `visible-xs`** |

Conseguenza resa: **a xs** le due righe sono identiche (icona nascosta, testo mostrato); **da sm** la
prima mostra la sola icona e la seconda mostra **icona e testo insieme**. Nessuna delle due forme è
dichiarata da nessuna parte, e la seconda non compare in nessun'altra pagina del kit.

Figma modella la **prima** (`list-file-item / action=delete`: a `sm-md-lg` l'icona accesa e il TEXT
spento, a `xs` il contrario), che è la forma coerente con `hidden-xs`/`visible-xs` — e va bene così.

> **Un'incoerenza fra due elementi gemelli nello stesso include è più difficile da vedere di una
> fra due pagine**, perché chi guarda la pagina vede due righe che *sembrano* uguali: la differenza
> scatta solo sopra una soglia di viewport, cioè quando nessuno le sta confrontando. L'ha trovata un
> censimento su Figma che cercava tutt'altro — un testo che credevo tagliato — e il predicato che
> l'ha fatta emergere è stato leggere `visible` sui nodi invece di sommarne le larghezze.

### §49 · L'icona nella legenda di un campo OTP alza il campo di 2,81 (18/09)

Misurato sul DOM (`ui-elements-form.shtml`, 1334, `tools/gate/…sonda_allineamento.mjs`). In ogni riga
di form con due `col-sm-6` il kit **allinea** i controlli alla cifra: la `.control-label` di
`.form-group-abs` è in posizione assoluta (`top: 3,16`) e non occupa flusso, quindi il controllo parte
sempre a **28** dalla cima della colonna e finisce a **68** — delta **0** su cinque righe miste su
cinque, anche fra un campo abilitato e uno `disabled`.

L'unica coppia che non torna sono i due OTP affiancati di `pills-light-genericform.html:419-448`:
quello con `has-success` porta un'icona dentro la `<legend class="label-like control-label stable">`, e
l'icona cambia la **line box** della legenda — 25,19 invece di 28. Il campo sotto risale di **2,81**,
e le due colonne gemelle rendono disallineate.

Non è un difetto di Figma: `text-field-otp` con `feedback` riproduce lo stesso 25,19, quindi la
libreria è fedele. Da segnalare al kit perché **due controlli gemelli in una riga non devono sfasarsi
per la presenza di un'icona nell'etichetta** — il rimedio kit-side è dare alla legenda un'altezza di
riga esplicita invece di lasciarla derivare dall'inline più alto.


### §50 · L'anello di focus non arriva a 3:1 sul fondo della pagina (24/09)

`outline: 3px solid #E47701` (`core.css:1367`) è il solo anello di focus del kit. Sul bianco di card e pannelli fa
**3,03:1**, sul fondo pagina `#FDFDFD` **2,98:1**: sotto la soglia di WCAG 1.4.11 (componenti e stati grafici, 3:1)
per due centesimi, e proprio sulla superficie su cui cade il focus dei link sciolti nel corpo della pagina. Figma
resta fedele al kit (decisione dell'utente del 24/09, `RESIDUI.md` §119); **il rimedio è kit-side**: una tinta di
poco più scura (intorno a `#DE7200`) regge 3:1 su entrambe le superfici senza cambiare la famiglia del colore.

### §51 · «Vemduto» nell'intestazione della tabella Marte / Venere (25/09)

`includes-da/object/pills-light-genericform-table.html:492`, quarta sottocolonna del secondo piano di
intestazione: `Vemduto` dove le altre tre dicono `Prodotto` / `Venduto`. È un refuso di contenuto e
non tocca la resa; il template Code Connect di `table-row_pianeti` emette «Venduto» e lo dichiara.

### §52 · I popover della vetrina escono dallo schermo: Bootstrap 3 non ribalta il lato (27/09)

`includes-da/object/pills-light-popover.html`: sei inneschi con `data-container="body"` e `data-placement` fisso
(`left`, `top`, `bottom`, `right`) oppure assente, che in Bootstrap 3 vale `right`. Senza `auto` il lato non si
ribalta quando manca spazio, e misurato sul DOM (`tools/gate/sonda_popover_pos.mjs`, dati in
`scratchpad/popover-pos.json`, un popover aperto per volta):

| innesco | 414 | 768 | 1024 | 1440 |
|---|---|---|---|---|
| `Popover left` | esce a sinistra | esce | esce | dentro |
| `Popover right` | esce a destra | esce | dentro | dentro |
| `eliminabile al click` (auto → right) | esce | dentro | dentro | dentro |
| `eliminabile … custom template` | esce | esce | dentro | dentro |

Dove esce, il palloncino viene anche **stretto** dallo spazio che resta (144 invece di 168,94) e il titolo va a capo.
Rimedio nel kit: `data-placement="auto right"` (o `auto left`), che Bootstrap 3 supporta.

### §53 · A 991 px esatti i caroselli `slick` passano al layout md (27/09)

`poste-it.js:327-338` configura `.slick-scroll-items-evidence` con `slidesToShow: 8` e `responsive: [{ breakpoint: 991,
settings: { slidesToShow: 6 } }, …]`. Slick applica un breakpoint solo per larghezze **strettamente minori** del valore,
mentre il CSS del kit chiude sm con `max-width: 991px` (incluso). Quindi a 991 esatti la pagina è sm per il CSS e md per
il carosello: i `keybtn` passano da 122 a 91 di larghezza, il testo va a capo una volta di più e il `min-height` sale a
164. Misurato (`tools/gate/sonda_blocchi.mjs <pagina> --larghezze=768,990,991`): **identico a 768 fino a 990**, e a 991 +20 su
`home`, `brand`, `myposte/index`, `bpol/conti`, `bpol/carte`, più +226 sullo `slick-h-scroll` di `myposte/index`.
Rimedio nel kit: `breakpoint: 992` (e lo stesso scarto di 1 sugli altri `responsive` scritti sui bordi CSS).

## §49 — Tag troncato `<butto` nel campo password di `login` (28/09)

`pages/posteit-area/login/login.shtml:115` apre `<butto class="btn btn-addon" type="button" …>` e chiude con `</button>`. Il
browser crea un elemento sconosciuto `butto` con le classi `btn btn-addon`: non è un pulsante, quindi niente tastiera né ruolo.
Per fortuna rende come il `<button>` degli altri addon (occhio a 12 dal bordo, y 7,5). Rimedio: `<button`.

## §50 — L'anello di focus arancione non raggiunge 3:1 su quasi nessun fondo del sito (28/09)

`core.css:1363-1391`: `outline: 3px solid #E47701` su tutti i controlli, solo da tastiera (`:focus-visible`). Il
contrasto dell'arancione contro i colori adiacenti, calcolato con la formula WCAG: **3,03:1 sul bianco**, 2,98 sul fondo
pagina `#FDFDFD`, 2,83 sull'azzurro della fedbar `#F2F8FF`, **2,65 sul blu dei bottoni `#0047BB`**, **2,14 sul giallo
della navbar `#EEDC00`**; supera la soglia solo su antracite (5,65) e blu scuro (4,34). Il criterio 1.4.11 (contrasto
dei componenti non testuali) chiede 3:1: l'anello lo raggiunge per un soffio sul bianco e lo manca altrove. Lo spessore
(3 px) è a posto. Proposta da discutere: un arancione più scuro, o un doppio anello (arancione + bianco interno).

**Ri-misurato il 02/10** (nuova UI dei moduli, `consegna/nuova-ui-moduli/README.md`, «Dimensioni e spaziature»). Sul grigio del
campo `#F7F7F9` il contrasto è **2,78:1**; la soglia di WCAG 2.2 1.4.11 (3:1) è mancata su fondo pagina e su campo, e tenuta solo
sul bianco (3,03). **Proposta minima per il kit: `#DA7201`**, la stessa tinta scurita di poco, che arriva a 3,03–3,30:1 su tutti
e quattro i fondi misurati. Va cambiata in tutto il kit o in nessun posto: due colori di
focus ring nella stessa pagina sono peggio di uno al limite. In alternativa la nuova UI propone il **blu `#0047BB` con distacco di
2 px** e alone bianco (tecnica W3C C40): 7,88:1 sul fondo pagina, 5,68 sul giallo della navbar, e l'alone regge i fondi blu e scuri
(`focus-ring-proposta.css`, non inclusa nel modulo). Questa voce e §50 del 24/09 descrivono lo stesso difetto: vale la più recente.

### §54 · `form-01.shtml` scorre in orizzontale di 6 px a 360 e 414 (02/10)

`pages/posteit-area/form-generic/form-01.shtml`, finestra di **360 e 414 px**: la pagina scorre in orizzontale di **6 px**.
A sbordare è l'**header**, una `.row` più larga del contenitore (la struttura di pagina, non il modulo): il difetto si presenta
identico su `form-01.shtml` così com'è e sulla pagina con la nuova UI, che ha lo stesso guscio, quindi **non viene dai campi**.
Misurato il 02/10 con la sonda della nuova UI (`consegna/nuova-ui-moduli/verifica.mjs`, `scrollWidth` contro `clientWidth` a 360
e 414). Conseguenza: a larghezza mobile compare uno scroll orizzontale involontario (WCAG 1.4.10 chiede di non scorrere in due
direzioni a 320 CSS px). Rimedio nel kit: individuare la `.row` dell'header che eccede il contenitore e riportarla dentro (causa esatta da misurare).

### §55 · Cursore della vetrina: due esempi su tre puntano a un `datalist` che non esiste (02/10)

`includes-da/object/pills-light-genericform-otherelements.html:723` e `:739`: gli `input type="range"` hanno
`list="marcator0"` e `list="marcator1"`, ma i `datalist` si chiamano `marcatori0` e `marcatori1` (`:726`, `:742`). Il terzo
esempio (`:755`, `marcatori2`) è giusto. Verificato sul DOM di `ui-elements-form.shtml` il 02/10 notte: `input.list` vale
`null` sui primi due, quindi le tacche del cursore non sono collegate. Rimedio: correggere i due `list` (o gli id).
*Non è un difetto*, e lo scrivo perché è stato creduto tale: il blocco commentato `core.css:6377-6384` (focus del pomello
con `orange`) è un doppione morto; il focus vero c'è a `core.css:1458-1464` (anello `#E47701` da 4 px attorno al pomello,
provato da tastiera). Il suo contrasto ricade nel §50.

### §56 · Radio disabilitate senza il motivo, e due attributi `class` sulla stessa etichetta (02/10)

`includes-da/object/pills-light-genericform.html:859-878` (vetrina `ui-elements-form`): le radio spente sono `disabled` e il
perché non c'è — l'etichetta dice «Radio di esempio 3 - Disabled». Una scelta spenta senza motivo non si capisce (WCAG
1.4.1 se resta il solo grigio; GOV.UK e W3C APG raccomandano di dire perché, o di non mostrarla). Nella stessa riga le
`label` hanno **due** attributi `class` (`class="control-label" … class="disabled"`): il browser tiene il primo, quindi
`.disabled` non arriva mai. E la `legend` sta dentro un `div.form-group` invece di essere il primo figlio del `fieldset`,
quindi non dà il nome al gruppo (lo recupera in parte l'`aria-labelledby` delle radio). Rimedio proposto nella nuova UI
(INVENTARIO Q43): `aria-disabled` col motivo in un `.tag` collegato da `aria-describedby`.

### §57 · La pillola d'attenzione `#E47701` dell'etichetta sta sotto 3:1 (02/10)

`assets-da/app/generic/img/input-state-warning.svg` (usata da `core.css:7986`): pillola piena `#E47701`. Contrasto
(formula WCAG 2.2): **3,03:1** sul bianco del pannello, **2,98:1** sul fondo pagina `#FDFDFD`, **2,83:1** sul fondo dei
campi della nuova UI `#F7F7F9`. È un oggetto grafico che porta lo stato (WCAG 1.4.11 chiede 3:1): sul fondo pagina non ci
arriva. È la stessa tinta del focus ring (§50) e va decisa insieme; nella nuova UI le prove A e B dell'icona d'errore usano
il triangolo `#A85700` (4,9:1 sul box).

### §58 · Filtri «Importo minimo» e «Importo massimo» di conti e carte: `type="number"`, € prima, nessuna regola fra i due (02/10)

`pages/posteit-area/private/myposte/bpol/conti.shtml:676-704` e `carte.shtml:792-820`: due `input type="number"` con
l'addon `&euro;` **prima** del numero e `value="540.00"` in tutti e quattro. Nessun `min`/`max`, nessuno script che controlli
che il massimo non sia sotto il minimo: si invia con «Applica e cerca» qualunque coppia. `type="number"` cambia il valore con
la rotella del mouse e mostra il punto decimale («540.00»), contro la scrittura italiana; GOV.UK lo sconsiglia per gli importi.
Proposta nella nuova UI: INVENTARIO Q45 (testo con `inputmode="decimal"`, € dopo la cifra, errore sul solo «A»).

### §59 · Filtri di `cerca-mappa`: un `radiogroup` di radio che hanno un nome ciascuna, più un bottone (02/10)

`pages/posteit-area/cerca/cerca-mappa.shtml:109`: `fieldset role="radiogroup" aria-label="filtro di ricerca"` contiene il
bottone «Filtri» e nove chip `input type="radio"` con `name` tutti diversi (`options-choose22` … `30`). Ogni radio è un
gruppo da sola: una volta scelta **non si toglie più**, le frecce non passano dall'una all'altra, e il lettore di schermo
annuncia un gruppo a scelta singola che si comporta come nove scelte indipendenti. Rimedio: checkbox in un `fieldset` con
la legenda (filtri a scelta multipla) e il bottone fuori dal gruppo. Nella nuova UI: INVENTARIO Q42.
⚠ La prima stesura in `consegna/nuova-ui-moduli/CENSIMENTO-CONTROLLI.md` §2 diceva «contiene bottoni, non radio»: le radio
ci sono, il difetto è il nome diverso per ciascuna.

### §60 · I comandi nel campo della vetrina sono link `<a href="#">`, non bottoni (02/10)

`includes-da/object/pills-light-genericform.html:336` (occhio della password, `title="Visualizza il contenuto nascosto"`) e
`:382` («Localizzami»): il comando dentro l'addon è un `<a href="#">` col solo `title`. Un link senza destinazione porta in
cima alla pagina se lo script manca, si annuncia come link e non come comando, e non dice lo stato (mostrata / nascosta).
Rimedio: `<button type="button">` col nome dell'azione e `aria-pressed` per l'occhio (nella nuova UI: INVENTARIO Q10).
