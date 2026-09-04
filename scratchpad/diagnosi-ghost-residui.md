# Diagnosi dei ghost main residui — 05/08

Agente **read-only**: nessuna scrittura sul file Figma `h5vaYJomRGgEPKXR1LsfYu`.
Metodo: censimento a fan-out (16 page, una `setCurrentPageAsync` per chiamata) di
**tutte** le istanze risolte al `mainComponent`, con il test corretto di ghost
(`parent === null && remote === false && removed === false`) applicato alla **radice
dell'albero del main** (per le varianti la radice è il COMPONENT_SET, non la variante),
più `ComponentNode.instances` letto per id.

---

## Tabella di sintesi

| ghost (id) | istanze vive **fuori** da `.backup` | forza dell'ancora | famiglia viva candidata | raccomandazione | costo |
|---|---|---|---|---|---|
| `.icon/link/document` **11928:183** | **13** (6 dirette nei main di `list/file/item`, 2 in `list/file`, 5 annidate su Input) | **produzione** — `.list-file li.list-file-* a` background `076a-description-m-primary33`, core.css:11103-11140 | nessun atomo equivalente; lo stesso glifo lo disegna `.building-blocks/list/item` `family=file` con la tecnica **maschera** | **ricostruire** come cittadino di prima classe su Containment, poi swap delle 6 dirette | **S** |
| `.icon/link/arrow-forward` **11923:182** ⚠ *non era in lista* | **10** (tutte override instance-swap dentro i main `box-message/frame` e `box-message/rack/custom`) | **produzione** — freccia blu: core.css:10892 (`.list-arrow li a::before`), 11005 (`.object-related`), 12332/12341 (drilldown) | `link/default` **9187:15713** fa **la stessa identica cosa inline** (istanza `base/001b-arrow-forward-m` + Vector legato a `#0047bb`) | **ricostruire** *oppure* sciogliere: è un imballaggio di ciò che `link/default` già fa | **S** |
| `back-sm-xs` **3818:30361** | **8** (nei 4 main vivi `abstract/*` su Section); altre **12** dentro **8 ghost** | l'**elemento** è produzione (`navbar-content-default-logged.html:12-21`, 6 pagine); l'**uso modellato** — sostituire il breadcrumb sotto sm — è **inesistente** | `link/default` **9187:15713** | **migrare** su `link/default` (`State=enabled`) | **M** |
| `list/box-multi` **2218:2323** (+ `.atom/list/box-multi-item` **2218:2000**, 15 istanze annidate) | **3** (dentro `abstract/myposte-bacheca` lg/md/sm) | contenitore = **produzione** (`.box-rack.box-cyan`, core.css:11148-11157); **uso a tendina di suggerimenti = morta** (unico markup: include con SSI malformata) | `List/Default` **10725:209** + `.building-blocks/list/item` **10725:95** `family=file` | **migrare** su `List/Default` dentro un `.box-rack`; **asse mancante scoperto** (sotto) | **M** |
| `accordion-search-sm-xs-a/xs/close` **2711:35846** | **1** (dentro `abstract/myposte-bacheca breakpoint=xs`); altre 2 dentro 2 ghost `template-*` | **morta** — nessun accordion in nessuna pagina `cerca*`; e il +/− del kit è generato dal CSS, non è lo sprite `019a-plus-m` | `.building-blocks/accordion/item` **10711:86** | **migrare** (`presentation=standard, state=closed`) | **S** |
| `carosusel-b-item/active/full/xs` **2675:32647** | **1** (il pallino `01` dentro `.atoms/carousel-b breakpoint=xs`); altre 14 dentro il ghost `atoms/carousel-dots` **2675:30805** | **produzione ma runtime** (slick genera i dot; `accessible-slick-theme.css:*`) | `.atoms/carousel-b-item` **2885:36222**, variante `state=active, completion=full, breakpoint=xs` — **stessa identica geometria** | **migrare** (1 solo `swapComponent`) | **S** |
| `text-field/search/filled/option` **3993:7564** | **1** (dentro `abstract/myposte-bacheca breakpoint=lg`); 1 dentro il ghost `hero/myposte-bacheca /lg/open` | **produzione** per la barra (`.form-searchbar`, core.css:5118-5137, 14 pagine); **il secondo bottone non esiste nel kit** | `text-field/search` **3993:6893**, `state=filled` — **è già il ghost, ricostruito** | **migrare** | **S** |
| `header/privata` **2901:4205** | **0** (2 istanze, entrambe su `.backup`, frame «sonda header privata — xs/lg») | superato dal set `header` 2889:15493 (`area=my`) | `header` **2889:15493** | **lasciar morire** | **nullo** |

---

## 0. Prima sorpresa: i ghost veri sono **8, non 6** — e il conteggio del 05/08 misurava un'altra popolazione

Il censimento di atto 62 aveva risolto «tutte le 1562 istanze di **primo livello**». Due
ghost sono invisibili a quel taglio perché **non hanno nessuna istanza di primo livello**:

- **`.icon/link/arrow-forward` (11923:182)** — 10 istanze, tutte annidate dentro istanze di
  `button/text/on-light` (override instance-swap sull'icona) dentro i main `box-message/*`;
- **`.atom/list/box-multi-item` (2218:2000)** — 15 istanze, tutte annidate dentro le 3
  istanze di `list/box-multi`.

E `.icon/link/document` risultava a **6** perché 6 è il numero delle istanze che sono figlie
dirette di un **main** (le 6 varianti di `list/file/item`): le altre 7 arrivano attraverso
istanze e non venivano contate.

### Lo scarto fra i due strumenti, misurato

| ghost | `findAllWithCriteria` per page (16 page) | `ComponentNode.instances` | dove sta la differenza |
|---|---|---|---|
| `.icon/link/document` | 13 | 13 | — (coincidono) |
| `.icon/link/arrow-forward` | 10 | 10 | — |
| `back-sm-xs` | 8 | **20** | **12 dentro 8 ghost main** |
| `accordion-search-sm-xs-a/xs/close` | 1 | **3** | 2 dentro 2 ghost `template-*` |
| `carosusel-b-item/active/full/xs` | 1 | **15** | **14 dentro il ghost `atoms/carousel-dots`** |
| `text-field/search/filled/option` | 1 | **2** | 1 dentro il ghost `hero/myposte-bacheca /lg/open` |
| `header/privata` | 2 (su `.backup`) | 2 | — |

> **La differenza è la misura di quanta parte della popolazione è già morta.** Per
> `carosusel-b-item` il rapporto è 14 a 1: il 93% dei consumatori sono ghost che consumano
> ghost. Il lavoro vero è **una** istanza.

⚠ **Limite misurato sul posto**: `ComponentNode.instances` dipende da quali page sono
caricate nella sessione. La **prima** lettura (fatta senza aver ancora attraversato le
page) dava `.icon/link/document` = 6, `.icon/link/arrow-forward` = 0, `back-sm-xs` = 20;
la **seconda**, dopo il fan-out, dava 13, 10, 20. I numeri della tabella sono la seconda
lettura, cioè il limite inferiore più alto. Un `.instances` letto «a freddo» **sotto-conta
in silenzio**, e la forma del sotto-conteggio (zero) è indistinguibile da «nessun
consumatore».

⚠ `.instances` **non esiste sui COMPONENT_SET** (`node.instances: no such property
'instances' on COMPONENT_SET node`): per `list/box-multi` e `.atom/list/box-multi-item` il
solo strumento disponibile è la scansione per page, che **non vede i ghost** — quindi per
quei due il numero in tabella è dichiaratamente un limite inferiore.

---

## 1. `.icon/link/document` — 11928:183

### a) Ri-censimento
13 istanze, **tutte su page vive**, nessuna su `.backup`:

| page | contenitore (risalendo alla section) | n |
|---|---|---|
| Containment | `Boxes` › `list/file/item` (COMPONENT_SET vivo, **2250:6299**) › variante × 6 › `box-body` › `document-icon` | 6 |
| Containment | `Boxes` › `list/file` (COMPONENT vivo, **11867:10704**) › `Items` › `I:list/file/item` › `box-body` | 2 |
| Input | `Uploads` › `upload` › … › `I:list/file/item` › `box-body` | 5 |

Nessun contenitore è ghost; nessuno sta su `.backup`. Le 6 della prima riga sono le uniche
da swappare: le altre 7 sono il main che traspare dalle istanze.

### b) Ancora nel kit — **produzione**
- CSS: `.list-file li.list-file-pdf|doc|excel a { background-image: url(.../076a-description-m-primary33.svg) }` —
  `kit_posteit_current/assets-da/core/css/core.css:11103-11140`.
- Markup di produzione: `pages/posteit-area/private/myposte/bacheca.shtml:285`,
  `pages/posteit-area/private/myposte/bacheca-messaggio.shtml:195`,
  `pages/posteit-area/form-generic/form-privacy.shtml:107`,
  `pages/posteit/documentale.shtml:233`.
- Il glifo è **blu**: la variante `-primary33` è il colore link.

### c) Chi lo modella adesso
Nessun atomo vivo equivalente. Lo stesso glifo compare in
`.building-blocks/list/item` **10725:95**, variante `family=file`, ma con una **tecnica
diversa**: `Icon library mask` (istanza remota `dettaglio/076a-description-m-primary33`, il
cui `Vector` è **nero `#1a1a1a`**) + un rettangolo `Semantic color` `#0047bb` che la
maschera. Il ghost invece tiene l'istanza remota e **lega il fill del `Vector` a `#0047bb`**
(`boundVariables.fills` presente).

> Due tecniche per lo stesso glifo nello stesso file. Non è una differenza cosmetica: la
> maschera è robusta a un cambio del main remoto, il fill legato no — ma il fill legato è
> quello che `link/default` usa già (§2), quindi la maggioranza del file è dalla parte del
> ghost.

### d) Raccomandazione — **ricostruire**, costo **S**
Il ghost **non è materiale morto**: è una dipendenza viva di due famiglie vive, e porta
un'informazione reale (il colore semantico legato). L'unico difetto è che il main **non sta
su nessuna page**. Forma: COMPONENT semplice 24×24, nessun asse (il colore è un solo valore
legato), da collocare su Containment accanto a `list/file`. Poi `swapComponent` sulle 6
istanze dirette; le 7 annidate seguono da sole.
Override/sizing da ripristinare: nessuno — le istanze sono 24×24 `FIXED` dentro un wrap 24,
e lo swap conserva la sizing mode, che qui è già quella giusta.

---

## 2. `.icon/link/arrow-forward` — 11923:182 ⚠ **non era nella lista dei 6**

### a) Ri-censimento
10 istanze, tutte su **Containment**, tutte **annidate dentro istanze** di
`button/text/on-light` (**9225:20778**, vivo) che stanno nei main:
`box-message/frame` (8: `type=H|V` × `breakpoint=xs|sm|md|lg`) e
`box-message/rack/custom` (2: `breakpoint=xs`, `sm-md-lg`).
Sono **override instance-swap** sull'icona del bottone: il main `button/text/on-light` porta
`dettaglio/019a-plus-m`, non la freccia. Nessuna su `.backup`, nessun contenitore ghost.

### b) Ancora nel kit — **produzione**
Freccia avanti blu: `001b-arrow-forward-m-primary33.svg` in
`core.css:10892` (`.list-arrow li a::before`), `core.css:11005`
(`.object-related .object-related-wrap:before`), `core.css:12332` e `12341`
(`.drilldown-menu-content … li.menu-item-active button`). Include e pagine di produzione la
rendono (drilldown-menu è incluso da tutte le pagine con header).

### c) Chi lo modella adesso — **e qui la scoperta**
`link/default` **9187:15713** costruisce l'icona **esattamente allo stesso modo**:
`icon-wrap` 24 › istanza `base/001b-arrow-forward-m` › `Vector` con `fills` **legato**
a `#0047bb`. Verificato leggendo i fill: identico, binding compreso.
Quindi `.icon/link/arrow-forward` **non aggiunge nulla** rispetto a ciò che la famiglia viva
già fa inline: è un imballaggio.

### d) Raccomandazione — **ricostruire** (o sciogliere), costo **S**
Due strade, entrambe legittime, e la scelta è di coerenza non di fedeltà:
1. **ricostruire** l'atomo come cittadino di prima classe insieme a `.icon/link/document`
   (§1) — coerente se si decide che gli atomi-icona-colorata esistono nel file;
2. **sciogliere**: sostituire le 10 istanze con un'istanza diretta di
   `base/001b-arrow-forward-m` + fill legato, cioè la forma che `link/default` usa già.
La (1) è preferibile solo se si applica **anche** a `link/default`, altrimenti si tengono in
footer due tecniche. In entrambi i casi il ghost muore.

---

## 3. `back-sm-xs` — 3818:30361

### a) Ri-censimento
**20** istanze totali. **8 su page viva** (Section, sezione `Abstract`), dentro i main vivi:

| contenitore (main vivo, Section › `Abstract`) | varianti | nome del layer |
|---|---|---|
| `abstract/default-12col` | `breakpoint=sm`, `xs` | `Breadcrumb` |
| `abstract/default-6col` | `breakpoint=sm`, `xs` | `Back Button` |
| `abstract/myposte-conti` | `breakpoint=sm`, `xs` | `Back Button` |
| `abstract/myposte-bacheca` | `breakpoint=sm|xs, option=close` | `Breadcrumb` |

Le altre **12 stanno dentro 8 ghost main** — invisibili a qualunque scansione per page:
`hero/myposte-bacheca-2` (2), `abstract/logo-PosteID-Prelogin` (2), `hero/default-12col` (2),
`abstract/profilo-PosteId` (2), `hero/myposte-conti/xs` (1), `hero/myposte-conti/sm` (1),
`hero/registrazione-prelogin/sm` (1), `abstract/myposte-conti/xs-2` (1).
*(`abstract/myposte-conti/xs-2` è la variante ritirata in atto 25: è ghost, non cancellata.)*

Nota di incoerenza già leggibile nei nomi: lo **stesso** componente è chiamato `Breadcrumb`
in due composizioni e `Back Button` in altre due.

### b) Ancora nel kit — **l'elemento sì, l'uso no**
- **L'elemento esiste**: `includes-da/header/navbar-content-default-logged.html:12-21` —
  `<a class="btn btn-xs btn-default btn-link m-0">` con `sprite.svg#001a-arrow-back-m` e
  l'etichetta **«Vai a Poste.it»**. Include di **produzione**: incluso da 6 pagine
  (`myposte/index`, `bacheca`, `profilo`, `bpol/conti`, `bpol/carte`, `bacheca-messaggio`).
- **L'uso modellato non esiste**: la stringa **«Torna indietro» non compare da nessuna parte
  nel kit** (grep su `*.shtml`, `*.html`, `*.css`, `*.js`: zero occorrenze). E il kit non
  sostituisce il breadcrumb sotto sm: lo **accorcia** —
  `.breadcrumb.breadcrumb-xs-trim-a li + li:not(:last-child) span[data-trim=trim]`,
  `core.css:13038-13057` (e `13910+` per `sm`). Verificato sulle pagine che ospitano quelle
  composizioni: `bacheca.shtml:43` e `bpol/conti.shtml:45` usano
  `breadcrumb-xs-trim-a breadcrumb-sm-trim-a breadcrumb-md-trim-b`, e nessuna pagina ha un
  link indietro `visible-xs`. In `approfondimento.shtml` il breadcrumb sparisce e basta
  (`hidden-sm hidden-xs`) — che è esattamente quanto già scritto in
  `code-connect/section/abstract-default-12col.figma.ts:72-77`.

Forza dell'ancora: **produzione per la classe, inesistente per il ruolo.**

### c) Chi lo modella adesso — `link/default` **9187:15713**
Diff strutturale (ghost → vivo):

| | `back-sm-xs` | `link/default` `State=enabled` |
|---|---|---|
| altezza | 24 | 24 (dichiarata; **rende 28**, difetto noto di atto 16) |
| layout | HORIZONTAL gap **8**, pad 0 | HORIZONTAL gap **4**, pad 0 |
| icona | istanza remota `001a-arrow-back-m` a **16×16** | `icon-wrap` 24 con `base/001b-arrow-forward-m` 24×24, **due** wrap (leading + trailing) |
| testo | «Torna indietro», hard-coded | `label`, property TEXT |
| stati | nessuno | `State=enabled|hover` |
| focus | assente | `focus-ring` |

Il vivo **copre di più** (stati, focus, icona in coda, label come property); il ghost non
porta nulla che manchi al vivo se non l'icona *back* e il gap 8 — e il gap 8 non ha ancora
nel kit (`.btn .icon` non impone 8).
Cascata: il ghost è alto 24 = `.btn.btn-link` (`core.css:10322`), **non** `.btn-xs.btn-default`
(raggio 10, padding 2) → la famiglia giusta è `link/default`, non `button/text/*`. È
letteralmente lo stesso ragionamento di atto 16 sul ghost `CTA`.

### d) Raccomandazione — **migrare**, costo **M**
`swapComponent` delle 8 istanze vive su `link/default` `State=enabled`, con:
- `label` = etichetta verbatim del kit («Vai a Poste.it») **se** si tiene il link;
- icona leading swappata su `001a-arrow-back-m`, `icon-wrap` trailing spento;
- ⚠ **dopo lo swap va rimessa la sizing mode**: lo swap conserva quella dell'istanza, quindi
  un'altezza `FIXED` a 24 sopravvive e nasconderebbe il difetto noto dei 28;
  `layoutSizingVertical = 'HUG'` esplicito su tutte e 8.

> **Ma la fedeltà chiede un passo in più, e va messo davanti a chi decide**: siccome il kit
> **non rende alcun link indietro** sotto sm nelle intestazioni, la mossa fedele è
> **togliere** le 8 istanze dalle 4 composizioni `abstract/*` e lasciare che il breadcrumb
> si accorci come fa il kit. La migrazione è il minimo che uccide il ghost senza decidere al
> posto dell'utente; la rimozione è ciò che il criterio «vince la fedeltà» indica.
> Le altre 12 istanze muoiono da sole con gli 8 ghost che le ospitano.

---

## 4. `list/box-multi` — 2218:2323 (e `.atom/list/box-multi-item` — 2218:2000)

### a) Ri-censimento
`list/box-multi`: **3** istanze, tutte su Section › `Abstract`, dentro il main vivo
`abstract/myposte-bacheca`, varianti `breakpoint=lg|md|sm, option=close`, dentro il frame
`Search Container`.
`.atom/list/box-multi-item`: **15** istanze, **tutte annidate** nelle 3 di sopra (5 per
istanza, nello SLOT `items`). Non è quindi una popolazione separata: è il contenuto del
padre che traspare. *(Il PIANO le contava come 15 «da migrare»: sono zero istanze
indipendenti — stessa forma dell'errore delle «191 istanze» di atto 24.)*
Nessuna su `.backup`. Per i COMPONENT_SET `.instances` non esiste: questi numeri sono un
**limite inferiore** (istanze dentro ghost non rilevabili).

### b) Ancora nel kit — **contenitore produzione, uso morto**
- **Contenitore**: `.box-rack.box-cyan` è produzione — `core.css:11148+`; markup in
  `pages/posteit-area/iniziative/posteid/posteid.shtml:156,167,178,231`,
  `pages/posteit-area/private/myposte/bpol/carte.shtml:953,984,1189`,
  `pages/posteit-area/private/myposte/bacheca.shtml:283` (variante `bg-cyan`).
  Il ghost lo rende **fedelmente**: fill `#f2f8ff`, padding 16, gap 16.
- **Uso** (tendina di suggerimenti sotto il campo di ricerca): **morto**. L'unico markup nel
  kit è `includes-da/object/pills-light-autocomplete-example.html` — e la sua direttiva SSI
  è **malformata**: `pages/ui-elements-form.shtml:118` scrive
  `< !-- #include virtual="/includes-da/object/pills-light-autocomplete-example.html"-- >`.
  Prova che non viene mai espansa: il render `__k1_ui-elements-form.html:1495` contiene la
  stringa **verbatim**, non il contenuto. Per di più quel file è una demo GOV.UK
  (`accessible-autocomplete`, `#1d70b8`, `#fafafa`), non design Poste.
  Nessuna pagina del kit rende una tendina di suggerimenti.

### c) Chi lo modella adesso — `.building-blocks/list/item` **10725:95** + `List/Default` **10725:209**
Diff strutturale della riga:

| | `.atom/list/box-multi-item` | `.building-blocks/list/item` `family=file` |
|---|---|---|
| layout | HORIZONTAL **gap 12**, pad 0 | HORIZONTAL **gap 11**, pad 3/0/3/0 |
| icona | `trailer-icon` 24 › `dettaglio/076a-description-m-primary33` (remota) | `Indicator` 24 › maschera + `Semantic color` |
| testo | `Title` 24 + `Subtitle` 18, **gap 0** | `Label` 24 + `Meta` 20, **gap 4** |
| assi | `state=default|blu|hover`, `has-subtitle`, `has-icon` | `family` (8) × `state` (default/hover) × `tone` (primary/neutral) × `link` |

I tre `state` del ghost mappano **senza residuo** sul vivo: `default` (titolo `#1a1c1e`) =
`tone=neutral`, `blu` (`#0047bb`) = `tone=primary`, `hover` = `state=hover`.
**Ma il vivo non ha i due booleani del ghost**: `has-subtitle` e `has-icon`. Nel kit la riga
senza sottotitolo esiste (`bacheca.shtml:285-288`: `<li class="list-file-excel"><a>Ricevuta 2</a></li>`,
senza `<span class="block note">`) e `.building-blocks/list/item` non la sa rendere.
→ **asse mancante sulla famiglia viva**, scoperto confrontando le strutture e non le
descrizioni.

### d) Raccomandazione — **migrare**, costo **M**
`swapComponent` delle 3 istanze su `List/Default` (`family=file`), dentro un contenitore
`.box-rack.box-cyan` (oggi modellato solo da `box-message/rack/custom` **2242:7701**: non
esiste una famiglia `Box-Rack` autonoma su nessuna page viva — verificato elencando i
componenti di Containment, Feedback, Overlays, Section).
Override/sizing: le istanze sono in uno SLOT `items` `FILL`; dopo lo swap vanno riportate a
`FILL` orizzontale, perché lo swap conserva la sizing mode dell'istanza sorgente (che è
`FIXED` a 108 nel main del ghost).
Da aprire come voce separata: **aggiungere `has-meta`/`has-icon` a `.building-blocks/list/item`**.

> E la stessa nota di §3: siccome la tendina di suggerimenti **non esiste nel kit**, la
> mossa fedele è toglierla da `abstract/myposte-bacheca`, non trasferirla.

---

## 5. `accordion-search-sm-xs-a/xs/close` — 2711:35846

### a) Ri-censimento
**3** istanze. **1 su page viva**: Section › `Abstract` › `abstract/myposte-bacheca`
`breakpoint=xs, option=close` › `container`, con nome di layer
**`.legacy/accordion-header/search/parent`** — un nome che non corrisponde al main.
Le altre 2 stanno dentro due **ghost**: `template-cerca-risultati` (2960:33163) e
`template-Cerca - Risultati Empty -1.10` (2966:37052).
Nessun componente chiamato `.legacy/accordion-header/search/parent` esiste su alcuna page
viva (elencati tutti i componenti di primo livello di Containment, Feedback, Overlays,
Section, Navigation, Input, Action, Data display): il nome sopravvive **solo come nome di
layer dell'istanza**.

### b) Ancora nel kit — **morta**
- Nessuna occorrenza di `accordion` in `pages/posteit-area/cerca/cerca-risultati.shtml`,
  `cerca-risultati-luoghi.shtml`, `cerca-mappa-risultati.shtml`. Il «mostra altro» di
  `cerca-risultati.shtml:290` è un `button.btn-responsive.btn-primary.collapsed.show-more`,
  non una riga di accordion.
- Gli accordion veri del kit stanno altrove (`vol-01`, `cerca-spedizioni:993+`, `posteid`,
  `documentale`, `right-side-offcanvas`, `pills-light-accordion-more`,
  `footer-content-info`) e il loro `+`/`−` è **generato dal CSS** (`.accordion-toggle`,
  `core.css:10664-10714`; cfr. la descrizione di `.atom/accordion/indicator` 10711:50).
  Il ghost invece incolla lo **sprite `019a-plus-m`**, che nel kit è l'icona di bottoni
  (`cerca-spedizioni.shtml:150`, `cerca-mappa-risultati.shtml:193`) — mai di un accordion.
- Il filtro di `bacheca.shtml` a xs è un `.collapse` (`#collapseExample`, riga 118) aperto
  dal **bottone della searchbar**, non da una riga-header.

### c) Chi lo modella adesso — `.building-blocks/accordion/item` **10711:86**
| | ghost | vivo `presentation=standard, state=closed` |
|---|---|---|
| box | 360×48 | Toggle 828×48 (+ SLOT `Content`) |
| padding | 12/**16**/12/**16** | 12/**24**/12/**0** |
| testo | 296×**20**, «Lorem ipsum dolor sit amet» | `Label` 24, property |
| indicatore | istanza remota `019a-plus-m` | istanza di `.atom/accordion/indicator` (pseudo-elementi CSS) |
| contenuto | **assente** | SLOT `Content` |

Il ghost non porta **niente** che manchi al vivo; il vivo porta il contenuto e l'indicatore
corretto. (È l'opposto del caso di `.atom/accordion-header/VOL` in atto 26, dove il
confronto strutturale aveva **salvato** i due atomi.)

### d) Raccomandazione — **migrare**, costo **S**
`swapComponent` dell'unica istanza viva su `.building-blocks/accordion/item`
(`presentation=standard, state=closed, disabled=false`).
⚠ Ripristini dopo lo swap: l'istanza è **360×48 `FIXED`**; lo swap conserva la sizing mode,
quindi la riga resterebbe larga 360 dentro un container che nel vivo è `FILL` →
`layoutSizingHorizontal = 'FILL'` e `layoutSizingVertical = 'HUG'` da rimettere a mano.
Le altre 2 istanze muoiono con i 2 ghost `template-*`.
Anche qui vale la nota di fedeltà: con l'ancora morta, la mossa fedele è **togliere** la
riga da `abstract/myposte-bacheca`.

---

## 6. `carosusel-b-item/active/full/xs` — 2675:32647

### a) Ri-censimento
**15** istanze. **1 su page viva**: Section › `Carousel servizi` › `Container` ›
`.atoms/carousel-b` (**2885:36225**, vivo) › `breakpoint=xs` › `wrap` › layer **`01`**.
Le altre **14 dentro il ghost `atoms/carousel-dots` (2675:30805)**.

> **Il segnale più forte è dentro il set**: nello stesso `wrap`, i pallini `02`-`05`
> puntano già a `.atoms/carousel-b-item` `state=default, completion=none, breakpoint=xs`
> (vivo). Solo `01` è rimasto sul ghost. Un'incoerenza fra fratelli, che non richiede
> nessun riferimento esterno per essere riconosciuta.

### b) Ancora nel kit — **produzione, ma generata a runtime**
I dot sono generati da slick: `assets-da/vendor/accessible-slick/css/accessible-slick-theme.css`
(`.slick-dots li button`, `.slick-dots li.slick-active button`), caricato dalle pagine di
produzione. Non c'è markup statico — ed è esattamente quanto dichiarano le descrizioni di
`.atoms/carousel-b` e `.atoms/carousel-b-item` («⚠️ DOCUMENTALE — NON COMPONIBILE… nel kit i
controlli li genera slick a runtime»).

### c) Chi lo modella adesso — `.atoms/carousel-b-item` **2885:36222**
| | ghost | vivo `state=active, completion=full, breakpoint=xs` |
|---|---|---|
| box | 20×10, raggio 8 | 20×10, raggio 8 |
| fill | `#0047bb` pieno, **nessun figlio** | base `#ffffff` + figlio `progress` 20×10 `#0047bb` |
| assi | nessuno (4 valori cotti nel nome) | `state` × `completion` × `breakpoint` (8 varianti) |

Stessa geometria al pixel. Il ghost **può rappresentare solo il 100%**: non ha lo strato
`progress` con cui il vivo modella il riempimento di autoplay. Non porta nulla in più.

### d) Raccomandazione — **migrare**, costo **S**
Un solo `swapComponent` sull'istanza `01`. Sizing: entrambe 20×10 `FIXED` → nessun
ripristino. Il ghost `atoms/carousel-dots` che ospita le altre 14 è a sua volta da
smaltire, ma è materiale già morto e non blocca nulla.

---

## 7. `text-field/search/filled/option` — 3993:7564

### a) Ri-censimento
**2** istanze. **1 su page viva**: Section › `Abstract` › `abstract/myposte-bacheca`
`breakpoint=lg, option=close` › `container` › `Search Container` › `Search Container`, con
nome di layer `text-field/search`. L'altra dentro il ghost `hero/myposte-bacheca /lg/open`
(3993:99641).

### b) Ancora nel kit — **produzione per la barra, inesistente per il secondo bottone**
- `.form-searchbar` è produzione: 14 pagine
  (`cerca*`, `assistenza-home`, `bacheca`, `conti`, `carte`, `documentale`, `home` ×2,
  `glossario`). CSS `core.css:5118-5137`: `height: 3.75rem` (= **60**, come il ghost),
  `border-radius: 1.875rem`, `border 1px #909194` → `2px #0047bb` al focus.
- `core.css:5140-5143`: **`.form-searchbar .btn { position:absolute; right:.25rem; top:.25rem }`** —
  cioè **un** bottone, ancorato all'angolo. Contate le occorrenze: **ogni** `.form-searchbar`
  del kit ha esattamente **un** `<button class="btn btn-cta btn-primary">`
  (`bacheca.shtml:80`, `home.shtml:83` e `:195`, `cerca.shtml`, `glossario.shtml`,
  `documentale.shtml`). Due bottoni si sovrapporrebbero: la regola li mette entrambi a
  `right:.25rem`.
- Il ghost ne ha **due** (`single-button/on-light` 50×28 ×2).

### c) Chi lo modella adesso — `text-field/search` **3993:6893**, `state=filled`
Il confronto è quasi un'identità: stesso box 277×60, stesso `pad 4`, stesso `gap 8`, stesso
`Text Container` 153×24 con il testo «Lorem ipsum». Differenza unica: il ghost usa
`single-button/on-light` (famiglia legacy, già in lista di sostituzione in
`DIVERGENZE-FIGMA.md`), il vivo usa `button/icon/on-light`.
**`state=filled` è il ghost, già ricostruito con la famiglia bottoni giusta.**
⚠ E porta con sé lo stesso difetto: anche il vivo ha **due** bottoni (uno `Size=xs` 50×30 e
uno `Size=default` 50×52) dove il kit ne rende uno.

### d) Raccomandazione — **migrare**, costo **S**
`swapComponent` dell'unica istanza viva su `text-field/search` `state=filled`.
Sizing: identica (277×60), nessun ripristino previsto; verificare comunque
`layoutSizingHorizontal` perché nella composizione il campo è dentro un `Search Container`
che potrebbe volerlo `FILL`.
Voce nuova da aprire, indipendente dal ghost: **`text-field/search` rende due bottoni dove
`.form-searchbar` ne ha uno** (`core.css:5140`).

---

## 8. `header/privata` — 2901:4205

### a) Ri-censimento
**2** istanze, entrambe su **`.backup`**, come figlie dirette della page: layer
`sonda header privata — xs` e `sonda header privata — lg`. Zero istanze fuori da `.backup`.
La descrizione del main lo dice già: «SUPERATO dal set `header` (area=my). Ri-ancorato il
31/07: era un ghost main. Da ritirare dopo la migrazione delle istanze.»

### b) Ancora nel kit — produzione, ma coperta altrove
L'header privato è produzione (`includes-da/header/navbar-content-default-logged.html`,
6 pagine) ed è modellato dal set `header` **2889:15493** con `area=my`.

### c) Chi lo modella adesso
`header` **2889:15493** (famiglia unica, `area` × `logged-user` × `sticky-cta` +
`show-top-bar`). Il ghost è un COMPONENT singolo 1200×64 con tre frame (`back`,
`navbar-brand`, `actions`) e nessun asse: copre **una** combinazione delle cinque.

### d) Raccomandazione — **lasciar morire**, costo **nullo**
Le sue uniche istanze stanno su una page dichiarata inesistente (atto 26). Nessuna azione:
muore con `.backup`.

---

## Sorprese, in breve

1. **I ghost veri sono 8, non 6.** `.icon/link/arrow-forward` e `.atom/list/box-multi-item`
   erano invisibili al censimento di atto 62 perché non hanno **nessuna** istanza di primo
   livello.
2. **Due dei ghost sono dipendenze vive di famiglie vive** (`.icon/link/document`,
   `.icon/link/arrow-forward`): non sono materiale ritirato, sono main **mai ancorati a una
   page**. La categoria «ghost» ne contiene due specie diverse, e la raccomandazione è
   opposta.
3. **`ComponentNode.instances` è dipendente dal caricamento delle page** e la stessa
   proprietà, letta due volte nella stessa sessione, ha dato 6→13, 0→10. Un `.instances`
   letto a freddo restituisce numeri piccoli e plausibili.
4. **`.instances` non esiste sui COMPONENT_SET**, quindi per due degli otto ghost non c'è
   nessuno strumento che veda le istanze ospitate dentro altri ghost.
5. **Un'ancora morta scoperta per la via del render, non del grep**: l'include
   dell'autocomplete *esiste*, la pagina che lo include *esiste*, ma la direttiva SSI è
   malformata e il file renderizzato la mostra verbatim.
6. **Un asse mancante trovato confrontando le strutture**: `.building-blocks/list/item` non
   ha `has-subtitle`/`has-icon`, che il kit invece rende (`bacheca.shtml:286`).
7. **Due difetti nuovi, indipendenti dai ghost**: `text-field/search` rende due bottoni dove
   `.form-searchbar` ne ha uno; e il file usa **due tecniche diverse** per colorare lo stesso
   glifo remoto (maschera in `.building-blocks/list/item`, fill legato in `link/default` e
   nei due `.icon/link/*`).
8. **Tre ghost su otto sono tenuti in vita da un uso che il kit non rende affatto**
   (`back-sm-xs`, `list/box-multi`, `accordion-search-*`): per questi la migrazione uccide il
   ghost ma conserva un elemento infedele. La mossa che il criterio di fedeltà indica è la
   rimozione dalle composizioni.

---

## Limiti di questa diagnosi

- **Nessuna misura dal DOM renderizzato.** Le ancore sono state stabilite leggendo CSS,
  markup e JS, e la forza dell'ancora leggendo chi include cosa. Le geometrie del kit citate
  (60px della searchbar, 24px di `.btn-link`, 20×10 del dot) vengono da CSS e da fatti già
  misurati e registrati in `CLAUDE.md`/atti, **non** da un `getComputedStyle` fatto oggi. Le
  differenze di pochi pixel dichiarate nei diff strutturali (gap 11 vs 12, content gap 0 vs
  4, subtitle 18 vs 20) sono **letture Figma-side**, e quale dei due valori sia quello del
  kit non è stato misurato: va fatto prima di scrivere.
- **Il conteggio dei COMPONENT_SET è un limite inferiore.** `list/box-multi` e
  `.atom/list/box-multi-item` non espongono `.instances`; istanze ospitate dentro ghost main
  non sono rilevabili per loro con nessuno strumento disponibile in `use_figma`.
- **`ComponentNode.instances` dipende dallo stato di caricamento delle page** (§0): i numeri
  riportati sono la lettura più alta ottenuta, non un massimo dimostrato. Una terza lettura,
  in una sessione con altre page caricate, potrebbe crescere ancora.
- **I ghost si trovano solo attraverso i loro consumatori.** Un ghost main con **zero**
  istanze è irraggiungibile: `findAllWithCriteria` non lo vede (nessuna page) e non c'è
  nessuna enumerazione globale dei main. Quindi «gli 8 ghost» significa «gli 8 ghost che
  qualcosa ancora referenzia»: non è una prova che non ce ne siano altri.
- **`skipInvisibleInstanceChildren` non è stato toccato**, ma la sua trappola resta: sui main
  si leggono i figli invisibili, sulle istanze no. Alcuni conteggi di figli potrebbero
  differire fra main e istanza.
- **Non ho verificato le geometrie ai 4 breakpoint.** I main renderizzano al modo di default
  della collection (`xs`); le anteprime per modo non sono state aperte. Un giudizio di
  «stessa geometria» (es. il pallino del carosello) vale al modo di default.
- **Nessuna verifica visiva.** Nessuno screenshot a scala 1 della board: i confronti sono
  strutturali (albero dei figli, misure dichiarate, fill risolti), non di resa.
- **Il costo S/M è una stima di operazioni**, non di tempo: conta gli `swapComponent` e i
  ripristini di sizing prevedibili, non il lavoro di verifica che ciascuno richiede.

---

# Appendice — la riga xs di bacheca, misurata

Aggiunta dopo la chiusura dei casi 6 e 7 (migrati, delta zero). Risponde al dubbio sul
caso 5: la riga ghost in `abstract/myposte-bacheca` è **spuria** o è «un pezzo vero del kit
modellato male»?

**Metodo.** `python3 tools/ssi_inline.py /pages/posteit-area/private/myposte/bacheca.shtml
__render_bacheca.html` → `python3 -m http.server 8077` dentro il kit → Playwright
(`/opt/pw-browsers/chromium-1194/chrome-linux/chrome`, `playwright-core`) →
`getBoundingClientRect` + `getComputedStyle` a **375 · 414 · 768 · 992 · 1200**.
Ogni elemento è misurato **da solo** (nessun confronto fra fratelli). Nessun `catch`
silenzioso: font non caricato, HTTP ≠ 200, selettore assente e alberi di lunghezza diversa
**lanciano**. Controllo del font superato a tutte le larghezze
(`body { font-family: Inter, sans-serif }`); zero `pageerror`.

## 1. Che cosa rende il kit fra titolo/breadcrumb e barra di ricerca

Flusso completo di `#content-abstract` + `#content-filter`, in ordine di documento, solo gli
elementi con **visibilità effettiva** (elemento **e ogni antenato**):

| ordine | elemento | 375 | 414 | 768 | 992 | 1200 |
|---|---|---|---|---|---|---|
| 1 | `ol.breadcrumb.breadcrumb-xs-trim-a.breadcrumb-sm-trim-a.breadcrumb-md-trim-b` (in `div.col-sm-7`) | 351×33 | 390×33 | 410×33 | 538×33 | 655×33 |
| 2 | `h1` «Bacheca» (in `.abstract-wrap > .abstract > .abstract-heading`) | 351×42, 28/42 | 390×42 | 720×42 | 940×44, 36/44 | 1140×56, 48/56 |
| 3 | `div.form-group.form-searchbar.pb-1.pb-sm-4` (in `div.col-sm-6`) | 351×64 | 390×64 | 348×84 | 458×84 | 558×84 |
| 4 | `ul.list-inline-basic` dentro `div.scroll-content-x` (in `div.col-sm-6`) | 351×51,27 | 390×51,27 | 348×51,27 | 458×51,27 | 558×51,27 |
| 5 | `div#collapseExample.collapse` | **display:none** | idem | idem | idem | idem |
| 6 | `button.btn.btn-responsive.btn-primary` «Applica e cerca» | 174,05×36 | 174,05×36 | 174,05×36 | 196,91×52 | 196,91×52 |

**Fra il punto 2 (`h1`) e il punto 3 (barra di ricerca) non c'è nulla, a nessuna delle cinque
larghezze.** Misurato con un test esplicito sulla posizione nel documento
(`compareDocumentPosition`, escludendo gli antenati della barra): la lista degli elementi
interposti è **vuota a 375, 414, 768, 992 e 1200**. La prima colonna di `#content-filter` è
la colonna della barra.

Unica differenza di **impaginazione** fra xs e sm+: a xs le pillole si accodano sotto la
barra (`pills.y − (searchbar.y + h) = **+8**`), da sm in poi stanno **accanto** nella seconda
`col-sm-6` (delta −76, cioè sulla stessa riga). È un riflusso di griglia, non un elemento in
più.

## 2. Il `.collapse` `#collapseExample`

| | 375 | 414 | 768 | 992 | 1200 |
|---|---|---|---|---|---|
| posizione nel flusso rispetto alla barra | **DOPO** | DOPO | DOPO | DOPO | DOPO |
| genitore | `div.col-sm-12` (terza colonna della riga) | idem | idem | idem | idem |
| a riposo | `display: none` | idem | idem | idem | idem |
| **altezza da chiuso** | **0** | 0 | 0 | 0 | 0 |
| aperto col click sul trigger | `display:block`, h **316**, y 298,27 | — | — | — | h **112**, y 349 |

- **Non è in quel punto**: sta **dopo** la barra *e* dopo le pillole, in una terza colonna.
- **Da chiuso non occupa niente**: `display:none`, box 0×0. Non è un accordion collassato
  con un header visibile — non ha header affatto.
- **Chi lo apre**: il bottone **dentro la barra di ricerca** —
  `button.btn.btn-cta.btn-primary` 52×52, `data-toggle="collapse"
  data-target="#collapseExample"` (`bacheca.shtml:80-88`), posizionato in assoluto a
  `right:.25rem; top:.25rem` da `core.css:5140-5143`. `aria-expanded` passa da `false` a
  `true` al click, a tutte le larghezze. **Il trigger è la lente, non una riga-header.**
- Comportamento **identico a tutte e cinque le larghezze**: non è un meccanismo di xs.
- *(Difetto del kit, marginale e da segnalare a parte: il bottone «Applica e cerca» sta in un
  `div.col-sm-12` **fuori** da `#collapseExample` — `bacheca.shtml:165-177` — quindi rende
  anche a pannello chiuso, a ogni larghezza.)*

## 3. Esiste qualcosa che rende **solo** a xs, in quella posizione?

**No — e il numero è zero, con controllo positivo.**

- Diff di visibilità effettiva sui **82 elementi** di `#content-abstract` + `#content-filter`,
  indicizzati per posizione e verificati allineati (stessa `sig` alle 5 larghezze):
  **0 elementi cambiano visibilità con la larghezza.**
- **Controllo positivo obbligatorio** (un «non esiste» ottenuto con uno strumento che non ha
  attivato nulla non è una prova): la stessa identica funzione applicata a tutto `<main>` —
  **239 elementi**, di cui **37 cambiano** visibilità con la larghezza. Lo strumento
  discrimina. Discrimina anche più a fondo: ha classificato correttamente `display:none` su
  `#collapseExample` e `box 0x0` sui `<title>` dentro gli `<svg>`.
- Dei 37, quelli visibili a xs e non a sm+ sono **zero**: sono tutti `hidden-xs hidden-sm`
  (visibili da md), `hidden-md hidden-lg` (visibili xs+sm) o `hide-xs` (la paginazione), e
  **nessuno** sta in `#content-abstract` o `#content-filter` — stanno tutti nella lista
  messaggi e nella paginazione, più in basso.

## 4. Il controllo che decide: assomiglia a una riga-header alta 48?

Il ghost disegna **336×48**, testo 16/20 a sinistra, sprite **`019a-plus-m`** 24 a destra.

- **Sprite `019a-plus-m` renderizzati in tutta la pagina `bacheca.shtml`: `0`.** Cercati
  scandendo ogni `<use>` e leggendo `xlink:href`/`href`. A 375 e a 1200. Zero.
- Elementi alti fra **44 e 52** in `#content-abstract` + `#content-filter`, a 375:
  `div.row` 375×50 (la riga del titolo), `button.btn-cta.btn-primary` **52×52** (la lente),
  `div.scroll-content-x` / `ul.list-inline-basic` **51,27** (le pillole). A 1200 in più il
  bottone «Applica e cerca» 196,91×52. **Nessuno è una riga a piena larghezza con testo a
  sinistra e un `+` a destra**: sono un quadrato di 52, una striscia di pillole e due righe
  di layout.

**Verdetto: la riga è spuria.** Non è «spazzatura che è un pezzo vero modellato male»: non
c'è nessun pezzo, in nessuno stato, statico o aperto, a nessuna delle cinque larghezze.

## 5. Ma il confronto ha trovato un difetto più grande, e va in una voce

Riletto il set `abstract/myposte-bacheca` **3988:100021** (sola lettura), figli del
`container` per variante:

| variante | figli del `container` (in ordine) |
|---|---|
| `breakpoint=lg, option=close` (3988:100022) | `Breadcrumb and Title` 1140×84 · **`list-inline-basic` 431×29** · `Search Container` 1140×384 · **`button/default/on-light` 197×52** |
| `breakpoint=md, option=close` (3988:100027) | `Breadcrumb and Title` 940×129 · `Search Container` 940×384 · **`button/default/on-light` 197×52** |
| `breakpoint=sm, option=close` (3988:100031) | `Breadcrumb and Title` 720×82 · **`list-inline-basic` 720×29** · `Search Container` 720×384 · **`button/default/on-light` 197×52** |
| `breakpoint=xs, option=close` (3988:100035) | `Breadcrumb and Title` 336×74 · **`I:.legacy/accordion-header/search/parent` 336×48 → main ghost `accordion-search-sm-xs-a/xs/close` 2711:35846** (nodo **3993:99622**) · `Search Container` 336×120 |

La variante xs non ha **una** anomalia, ne ha **tre**, e due sono per difetto:

1. porta la riga ghost che il kit non rende (§4);
2. **non ha `list-inline-basic`** — ma il kit rende le pillole **anche a xs**: `ul.list-inline-basic`
   **351×51,27** a 375 e **390×51,27** a 414, dentro `div.scroll-content-x` (scorrimento
   orizzontale: le `li` arrivano a x 450 in un contenitore largo 351), 8px sotto la barra
   (`bacheca.shtml:93-115`, `.link-lever` core.css:5913-5951);
3. **non ha il bottone «Applica e cerca»** — che il kit rende a xs a **174,05×36**
   (`btn-responsive`, `bacheca.shtml:167`), contro i **196,91×52** di md/lg che le altre tre
   varianti già portano a 197×52.

E la riga ghost **occupa esattamente lo slot** in cui lg e sm mettono `list-inline-basic`.
Non è una prova, ma è l'ipotesi più economica su come ci sia finita.

## 6. Raccomandazione aggiornata per il caso 5

- **Togliere** l'istanza **3993:99622** dalla variante `breakpoint=xs, option=close`
  (3988:100035). Non migrare: migrarla su `.building-blocks/accordion/item` conserverebbe in
  Figma un elemento che il kit non rende a nessuna larghezza. Costo **S**.
- Il main ghost `accordion-search-sm-xs-a/xs/close` **2711:35846** resta poi con 2 sole
  istanze, entrambe dentro i ghost `template-cerca-risultati` (2960:33163) e
  `template-Cerca - Risultati Empty -1.10` (2966:37052): muore con loro, senza altro lavoro.
- **Voce nuova, indipendente dal ghost**: `abstract/myposte-bacheca` `breakpoint=xs` è
  **incompleta**. Misure pronte per modellarla, da non ri-derivare:
  - pillole: `.scroll-content-x > ul.list-inline-basic`, **351×51,27** a 375 e **390×51,27**
    a 414 (altezza costante 51,27 a tutte e cinque le larghezze), `li` alte 31,27, gap 8 dalla
    barra, overflow orizzontale;
  - «Applica e cerca»: **174,05×36** a xs e sm, **196,91×52** a md e lg — cioè
    `button/default/on-light` `Size=xs`-equivalente a xs/sm e `Size=default` a md/lg;
  - impaginazione: a xs le pillole **sotto** la barra (+8); da sm **accanto**, seconda
    `col-sm-6`.

## 7. Igiene

File temporanei creati e **cancellati** a fine misura: `kit_posteit_current/__render_bacheca.html`
(prefisso `__`, già in gitignore) e il server `http.server` su :8077, terminato. Gli script
della sonda vivono nella scratchpad di sessione, fuori dall'albero del repo.

## Limiti di questa appendice

- Misurata **una sola pagina** (`bacheca.shtml`), che è però l'unica ancora dichiarata per
  quella composizione.
- Cinque larghezze, due dentro la banda xs (375 e 414) — la regola «due larghezze nello
  stesso breakpoint» è rispettata solo per xs; per sm/md/lg c'è una misura sola, quindi non
  distinguo una regola di modo da un riflusso in quelle bande.
- Lo stato **aperto** del collapse è stato misurato a 375 e 1200, non a 414/768/992.
- Non ho misurato la pagina `bacheca-messaggio.shtml`, né le pagine `cerca*` oltre alla
  ricerca statica di `accordion` già fatta nel corpo della diagnosi.
- La lettura del set Figma è di sola lettura e riporta le **dimensioni dichiarate**, non
  `absoluteRenderBounds`.
