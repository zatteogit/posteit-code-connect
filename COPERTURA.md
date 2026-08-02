# Copertura kit → Figma

Matrice di copertura del ciclo «dal kit al Figma»: per ogni famiglia del kit HTML
(`kit_posteit_current/`) si registra se in Figma esiste un componente
corrispondente, se è già conforme al kit, se è stato allineato in questa
sessione, o se manca e va costruito.

**Fonte di verità**: il kit renderizzato (core.css + markup `includes-da/` + JS
`assets-da/core/js/`). Nessun import da screenshot o dal plugin Chrome di Figma:
per la ground truth visiva si usa il rendering locale con Chromium alle
larghezze soglia (767/768, 991/992, 1199/1200).

**Legenda verdetti**
- ✅ **conforme** — verificato nei cicli per categoria, nessuna deviazione residua
- 🔧 **allineato** — deviazione trovata e corretta in questa sessione
- 🏗️ **da costruire** — esiste nel kit, manca in Figma: si crea nella sezione giusta, agganciato a token/stili, con descrizione e template Code Connect
- 📐 **da estendere** — il componente Figma esiste ma manca una variante/asse che il kit prevede
- ⏸️ **parcheggio** — decisione rimandata al team (v. PIANO.md § Parcheggio)
- 🧩 **composizione** — non serve un componente dedicato: è un assemblaggio di componenti già coperti (griglia + tipografia + bottoni)
- 🚫 **escluso** — presente nei sorgenti del kit ma non è un componente da libreria (asset statico, codice commentato, CSS fuori da core)

---

## 1. Componenti base (verificati nei cicli per categoria)

| Famiglia kit | Classi | Figma (pagina) | Verdetto | Note |
|---|---|---|---|---|
| Button | `.btn`, `.btn-primary/-secondary/-tertiary` | Action | 🔧 | disabled, secondary #fff, pill-inline; consolidamento href approvato (Parcheggio n. 10) |
| Button CTA | `.btn-cta` | Action | ✅ | **già coperto**: è il bottone solo-icona = `button/href has-label=false` (md 52×52, xs 36×36, 3 type × 4 state, verificato 30/07) |
| Button filter (chips) | `.btn-filter` su checkbox/radio | Input | 🔧 | selezione additiva/esclusiva; chips = form control vestito da button |
| Link | `.link`, varianti | Action | ✅ | |
| Link lever (pillola-filtro) | `a.link-lever` | Action | ✅ | **costruita il 02/08** (atto 27): `link/lever` 11696:282, `State = enabled\|hover\|active` + `Has icon` (**solo vetrina**). Misurata su 5 pagine di produzione × 10 larghezze: `testo + 42` × **31.265625**, gap fra pillole **8**, **nessuna regola responsive**. 23 istanze migrate. Gemella di `.switch/.lever`: blocchi CSS identici tranne `padding: 0.125px` contro `0.125rem` — 3.75px di altezza, refuso del kit |
| Badge/Tag | `.badge`, tag | Data display | 🔧 | stile testo component/tag/label creato |
| Checkbox/Radio | `.form-check` | Input | ✅ | |
| Square control | `.square-control` | Input | 🔧 | border #D8D8D8; ratio 3-7/16-9 mancanti (📐) |
| Switch/Toggle | `.switch`/`.lever` | Input | 🔧 | knob-on-disabled; switch-round mancante (📐); **interlinea 30 / altezza 36 che il kit non rende mai** — misurato 29.008 e 35.015625 su 7 pagine × 10 larghezze (atto 27). Il 30 arriva da `component/button/label/xs`, condiviso coi bottoni: serve uno stile proprio |
| Slider | `.form-range` | Input | 🔧 | track/bubble da markup+JS (utilita.js) |
| Campi testo | `.form-control` | Input | 🔧 | field borders |
| Select | select custom | Input | 📐 | select-cyan mancante |
| Autocomplete | `.autocomplete` | Input | vedi § 2 | |
| Navbar/Header | header/* (10 include) | Navigation | 🔧 | **un componente per ambito** (direttiva 31/07): `header/pubblica` (default+scrolled), `header/privata` (estratta dal composito), `header/VOL-dispositive-preventivi` (flussi). 🏗️ ambiti kit ancora da modellare: carrello, landing, iniziative, app/registrazione (navbar-content-*.html). Demolita la generazione parallela main-header-DTO (59 varianti) |
| Breadcrumb | `.breadcrumb` | Navigation | 📐 | varianti trim mancanti |
| Pagination | `.pagination` | Navigation | 🔧 | fills; stato disabled mancante (📐) |
| Tab | `.nav-tabs` | Navigation | ✅ | |
| Drilldown menu | `navigation/drilldown-menu.html` | — | 🏗️ | |
| Offcanvas | `navigation/*-offcanvas*.html` (4) | — | 🏗️ | left sites, right default/bacheca/profilo |
| Card (tutte le famiglie) | `.card*` (~70 include) | Containment | ✅/🔧 | censite nel ciclo Display |
| Accordion | `.accordion` | Containment | ✅ | |
| Table | `.table` | Data display | 🔧 | overflow-indicator #e47701 |
| Divider | `.divider` | Data display | 🔧 | neutral/93 |
| Alert/Message | `.box-message` | Feedback | 🔧 | tono info |
| Modal | `.modal` | Overlays | 🔧 | title 26/37 |
| Popover/Tooltip | `.popover` | Overlays | ✅ | |
| Hero | `content-hero-00` | Section | 🔧 | hero-heading responsive; hero-subtitle contestuale mancante (📐) |
| Footer | footer/* (5 include) | Section | ✅ | |
| Layout/page-shell | struttura pagina | Foundations | ✅ | **già coperto**: board «Grid & layout» — container 744/964/1164 (Bootstrap kit custom, padding 12), 12 colonne gutter 24, guidato dal modo Breakpoint (verificato 30/07) |

## 2. Include mai censiti (esito ispezione markup + core.css + JS)

Ispezione condotta su markup e CSS reali (righe citate da core.css), secondo la
regola della skill: mai condannare un widget senza aver letto markup e JS.

| Include | Widget | Classi chiave (core.css) | Verdetto | Note |
|---|---|---|---|---|
| pills-light-usefull-link-01/02 | Lista «link utili» a freccia | `list-arrow` (L10873), `list-tailback` (L10863) | 🧩 | coperta da `List/Default` family arrow/arrow-large (allineata 30/07); tailback = helper layout, non modellato |
| pills-light-media-object-01 | Media object (icona + testo) | `media` (L9845), `list-arrow-large` (L10931) | 🏗️ | il `.media` manca; la lista è coperta da List family=arrow-large (creata 30/07) |
| pills-light-wizard-01..05 | Blocchi CTA promo (icona + testo + bottone) | `media-wizard` (L9866), `box-editable-area` (L9641) | 🏗️ | -04/-05 sono il componente `media-wizard` vero; -01/-03 sono griglie icona+testo (🧩) |
| pills-light-genericform-summary | Box riepilogo dati (4 varianti) | `box-summary` (L5659), `box-receipt` (L5722), `box-rack`, `label-like` (L4821) | 🏗️ | famiglia summary: base, receipt, rack/grey, rack/cyan |
| pills-campaign-alfa-00..04 | Banner promozionale, statico o carosello | `campaign-alfa*` (L6777+) | ✅ | **esiste già**: set `banner-campagna` su Section, 8 varianti (left/right × xs/sm/md/lg); geometria lg verificata conforme (1140×362, picture 500/520, pad 24, #F2F8FF, radius 8, frecce carosello). Da sanare nel giro di recupero delle 53 variabili cancellate (`banner/campaign/*`) |
| object-related-01..03 | Teaser «contenuto correlato» | `object-related-wrap` (L10995) | 🏗️ | -03 aggiunge heading link |
| pills-light-infotabs | Tab verticali + select equivalente mobile | `vertical-nav-tabs` (L10562) | 📐 | estensione del set Tab (asse orientamento); la select mobile è già coperta |
| content-hero-double-01 | Carosello hero doppia colonna | `carousel-double` (L8868) | 📐 | variante della famiglia hero (carousel Bootstrap, 50/50, indicatori) |
| pills-light-content-social | Barra condivisione social + blocco articolo | `social-bar` (L11531), `icon-round` (L7811) | 🏗️ | il blocco articolo è 🧩 |
| pills-light-description(-01/-02) | Blocco descrittivo con lista «check» | `list-check` (L10822) | 🧩 | lista coperta da `List/Default` family=check (verificata 30/07); il resto è composizione |
| pills-light-content-video-basic/youtube | Embed video responsive 16:9 | `embed-responsive` (Bootstrap), `list-file` (L11062) | 🏗️ | frame embed 16:9 da creare; `List` family=file esiste (allineata 30/07) |
| pills-light-autocomplete-example | Autocomplete accessibile (lib GOV.UK) | `autocomplete__*` (CSS inline nel file) | ⏸️ | libreria terza con CSS non in core.css: chiedere al team se è canone |
| funnel-stepper | Barra avanzamento step funnel | `progress-multiple` (L6555, core); `.stepper` (myp.css, app) | ⏸️ | metà core metà app: chiedere al team se lo stepper è libreria |
| cerca-spedizioni (stati spedizione) | Lista verticale dei passi con pallini e descrizioni — il **secondo** «stepper» del DLS | `.steps` (L11899-11990, core); `.steps-vertical` **senza regole** | 🔧 | **costruito il 01/08** (atto 23): `steps` 11668:221 + `.atom/steps/item` 11666:3035 (`state` × `ultimo`), pagina Feedback. Misurato dal DOM su 9 larghezze: **nessuna regola responsive**. Code Connect per entrambi |
| pills-light-content-titlekind | Card bio (titolo + qualifica) | `kind` (L9555) | 🧩 | tipografia esistente |
| pills-light-genericform-wizard-01 | media-wizard + form data/fascia oraria | `form-group-abs` (L4816) | 🧩 | composizione di media-wizard + campi form |
| pills-light-genericform-esito | Schermata esito/conferma | — | 🧩 | testo + bottone standard |
| cards-payment-00 | Illustrazione SVG carta di pagamento | `payment-card` (non stilata in alcun CSS) | 🚫 | asset statico, non componente |
| sustainability | Overlay risparmio energetico | `overlay-sustainability-content` | 🚫 | intero contenuto commentato in HTML, non attivo |
| pills-light-accordion-more copia | — | — | 🚫 | duplicato byte-identico di accordion-more: da rimuovere dal kit |

## 3. Ordine di costruzione (🏗️, per dipendenza)

Prima i primitivi riusati da altri, poi i composti che li consumano.

1. ~~**Liste stilate**~~ ✅ **fatto (30/07)** — scoperto che `List/Default`
   (7 famiglie) e `.building-blocks/list/item` (15 varianti) esistevano già su
   Data display. Allineati al kit: glifo arrow 16px (era 24, che è la taglia
   *large*), hover arrow/file con underline (grammatica `a:hover` del kit),
   hover file che resta blu enabled #0047BB, gap file 17.6 (1.1rem), ritmo
   bordered 18.4/0 (1.15rem), underline spurio tolto da default e da
   `link=yes` a riposo (10 override). Creata famiglia **arrow-large**
   (glifo 24, testo a 30) su item e contenitore. Quirk documentati in
   descrizione: `.list-file-pdf a:hover` senza underline, pdf/doc stessa
   icona, tailback e arrow+bordered non modellati.
2. ~~**Media object**~~ ✅ **fatto (30/07)** — set `Media/Default` su
   Containment (sezione «Media», riga alfabetica ricomposta): family=object
   (icona 91×83 + h2 + paragrafo, gap 16/8), stili heading/medium e
   body/medium/regular, fill color/neutral/10, props TEXT title/body.
   Registrato: heading/medium ha ls 0, il kit h2 usa +0.16 (backlog
   tipografia).
3. ~~**Media wizard**~~ ✅ **già coperto** (scoperto nel censimento inverso):
   esiste il set responsive `media-wizard` su Section (bg default/accent ×
   breakpoint xs-lg, has-button, larghezze container reali) — le mie
   varianti family=wizard/wizard-small create in giornata erano un
   **duplicato a zero istanze: eliminate** (prima applicazione della regola
   inversa). Da verificare in quel set la resa di wizard-05
   (media-wrap-small 130).
4. ~~**Embed video 16:9**~~ ✅ **fatto (30/07)** — `Embed/Video` su Containment
   (sezione «Embed»): 640×360 nero con play segnaposto; in descrizione la
   regola fluida del kit (padding-bottom 56.25%) e la copertura di
   video-basic + video-youtube.
5. ~~**Social bar**~~ ✅ **fatto (30/07)** — `Social bar/Default` su Data
   display (sezione «Social bar»): testo + 4 cerchi blu 32px istanze di
   `.atoms/social-icons` (Section), estesa con la variante
   **social-media=mail** (glifo 083a-mail-m importato dalla library icone,
   ricolorato bianco). Gap 6, padding verticale 10 — valori kit.
6. ~~**Object related**~~ ✅ **fatto (30/07)** — set `Object related/Default`
   su Containment (sezione «Object related»): heading=no (corpo linkato blu)
   e heading=yes (titolo 16/24 semibold con nuovo stile
   `component/object-related/heading` + corpo neutro), freccia 20px
   ricolorata sul token enabled.
7. ~~**Box summary**~~ ✅ **fatto (30/07)** — set `Box summary/Default` su
   Containment (sezione «Box summary») con
   `.building-blocks/summary/field` (label 14/24 + valore 16/24, props TEXT).
   family=default / rack-grey / rack-cyan (padding 24, radius 8, superfici
   nuovo token `color/display/surface/grey` → neutral/93 e /light) /
   receipt (bordo e hr tratteggiati neutral/60, righe prezzo, TOTALE, nota
   12/18). Non modellati (in descrizione): icona visibility, griglia
   col-sm-*.
8. ~~**Campaign alfa**~~ ✅ **già esistente** — set `banner-campagna` su
   Section (8 varianti responsive), geometria lg conforme al kit; resta il
   recupero delle variabili cancellate (progetto registrato in PIANO).
9. ~~**Button CTA**~~ ✅ **già coperto** — `button/href has-label=false`
   (icon-only 52×52 md / 36×36 xs) è esattamente `.btn-cta`; nessuna
   costruzione necessaria.
10. ~~**Drilldown menu** + **Offcanvas**~~ ✅ **fatto (30/07)** — spec
    completa in **SPEC-NAVIGATION.md** (righe core.css citate). Costruiti su
    Navigation (sezioni «Drilldown» e «Offcanvas», fila alfabetizzata):
    - `.building-blocks/drilldown/item` — 6 varianti (state × chevron):
      chevron 008a-navigate-next → freccia 001b su hover/active, underline,
      superfici light; stile `body/medium/semibold`.
    - `.building-blocks/drilldown/separator` («Scopri l'offerta», linea #ccc).
    - `drilldown/layer` — colonna lg 388 con h3 22/30 (nuovo stile
      `component/drilldown/heading`) e voci; larghezze md/sm/xs in
      descrizione.
    - `Offcanvas/Default` — pannello 548 (padding 84/24/24/48, chiudi
      009a-close-m a 36/22, titolo heading/large) con varianti
      header=default | profilo (blocco fisso 220 #F2F8FF con pattern e
      immagine segnaposto).
    Restano di composizione (non componenti): i contenuti interni delle 4
    varianti offcanvas e la composita drilldown a 3 layer — da assemblare in
    «Pagine di esempio» con verifica renderer. Nota spec: il mostra/nascondi
    di #content-menu non è nel JS del kit (script applicativo esterno) — da
    chiedere al team.
11. ~~**Layout/page-shell**~~ ✅ **già coperto** — board «Grid & layout» su
    Foundations: container 744/964/1164 (il Bootstrap del kit è custom:
    padding 12, non 15), 12 colonne gutter 24 offset 12, misure lette dal
    modo Breakpoint. Conforme ai numeri del vendor CSS (bootstrap.css
    1584-1628).

Estensioni 📐 (su set esistenti, senza rompere le istanze): hero
carousel-double.
- ~~tab verticali~~ ✅ **fatto (30/07)**: `.atom/tab/vertical-item`
  (default/hover/active — pill radius 8, bullet «•» attivo, superfici
  color/display/surface/light) + contenitore `tab/vertical` nella sezione
  Tabs di Navigation. Nuovo stile **`body/medium/semibold`** (16/24/600,
  il vero peso kit: body/medium/strong è Bold; component/object-related/
  heading è identico → candidato consolidamento).
- ~~breadcrumb trim~~ → ⏸️ **parcheggio**: `.breadcrumb-trim-a/-b`
  (core.css 8934-8977) senza alcun uso in markup/JS del kit.
- select-cyan → 🖥️ **lista renderer**: usato solo come faccia mobile di
  infotabs (#EEF0FF, radius 4, select form-control dentro): l'interazione
  wrapper+select richiede la ground truth visiva con Chromium prima di
  modellare.
- ~~hero-subtitle contestuale~~ ✅ **fatto (30/07)**: token
  `Responsive:component/abstract/hero-subtitle/{font-size 16·16·20·20,
  line-height 24·24·28·28}` + stile `component/abstract/hero-subtitle`
  bound (pattern hero-heading). Verificato che component/abstract/subtitle
  era già sano (bound alla variabile corretta 20/28).
- ~~square-control 3-7/16-9~~ → ⏸️ **parcheggio**: come switch-round, le
  classi `.ratio-3-7`/`.ratio-16-9` esistono in core.css (5649-5655) ma
  nessun include le usa — solo `ratio-2-1` è esercitata (4 occorrenze in
  genericform-square-controls, già modellata).
- ~~pagination disabled~~ ✅ **fatto (30/07)**: `state=disabled` su
  `.atom/pagination/item` e nuovo asse state su `.atom/pagination/control`
  (back/forwards), testo e freccia su color/neutral/60 #909194 (core.css
  11489-11498).
- ~~switch-round~~ → ⏸️ **parcheggio**: la classe esiste in core.css (5871)
  ma nessun include la usa — niente markup, niente ground truth (regola
  della skill: mai costruire da solo CSS).

Parcheggio ⏸️ da questa ricognizione: autocomplete GOV.UK, funnel-stepper
(CSS in app, non in core).

Regole per ogni costruzione: componente nella sezione giusta della pagina
Figma corrispondente, agganciato a token Semantic e stili di testo, con
descrizione e template Code Connect; verifica visiva col renderer Chromium
locale alle soglie 767/768, 991/992, 1199/1200.
