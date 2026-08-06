# Che cosa rende il kit fra header e `h1`, alle quattro composizioni `abstract`

Misura del 05/08. Domanda d'origine: in Figma quattro composizioni `abstract` hanno,
**solo** alle varianti `xs` e `sm`, un'istanza del ghost `back-sm-xs` (link «Torna
indietro» con freccia), chiamata `Breadcrumb` in due composizioni e `Back Button` nelle
altre due. Serve sapere che cosa il kit mette in quello slot, pagina per pagina, perché
la mossa fedele è **togliere** oppure **sostituire con un breadcrumb**, e la risposta non
è la stessa per tutte e quattro.

---

## Metodo

1. `tools/ssi_inline.py` su otto pagine di produzione (`__render_*.html` dentro
   `kit_posteit_current/`, temporanei, cancellati a fine misura), `python3 -m http.server
   8077`, Playwright con `/opt/pw-browsers/chromium-1194/chrome-linux/chrome`.
2. Sonda `__probe_slot.js`: per ogni pagina × larghezza cammina **tutti** gli elementi in
   ordine di documento fra `</header>` e l'`h1` di `#content-abstract`, e per ciascuno
   riporta `getBoundingClientRect` + `display`/`visibility` + il verdetto **rende / non
   rende** (`display:none` o `visibility:hidden` o `getClientRects().length === 0`).
   Il breadcrumb è misurato **da solo**, voce per voce, insieme ai pseudo-elementi
   (`li::before` separatore, `a::after` puntini) e alle proprietà del trim
   (`text-indent`, `position`, `max-width`, `overflow`, `text-overflow`).
   Nessun `catch`: `h1` mancante, HTTP ≠ 200 o selettore assente fanno **uscire** lo
   script — ed è così che è saltata fuori `bacheca-messaggio`, che un `h1` non ce l'ha.
3. Larghezze del mandato **375 · 414 · 768 · 992 · 1200**, più una passata ai bordi
   (`__probe_bordo.js`) a **767 · 768 · 991 · 992 · 1199 · 1200**: due larghezze dentro
   la stessa banda per non scambiare un riflusso per una regola di modo.
4. Indice per valore, non per nome, sul link «indietro»: censimento di
   `#001a-arrow-back-m` in tutto il markup, dei testi `indietro|torna|vai a`, e dei
   selettori CSS che contengono `back`.
5. Censimento statico di **tutti e 38** i breadcrumb del kit (wrapper, numero di `li`,
   presenza di `data-trim`) per capire se le cinque pagine misurate sono un caso o una
   classe.

---

## Corrispondenza composizione ⇄ pagina — tre confermate, una da correggere

| composizione Figma | pagina | verdetto |
|---|---|---|
| `abstract/myposte-bacheca` | `pages/posteit-area/private/myposte/bacheca.shtml:38-66` | **confermata** — `#content-abstract` con `.row > .col-sm-7 > ol.breadcrumb` e `.row > .col-sm-12 > .abstract-wrap > .abstract > .abstract-heading > h1` |
| `abstract/myposte-conti` | `pages/posteit-area/private/myposte/bpol/conti.shtml:40-79` | **confermata** — stesso blocco, con in più la colonna destra `col-xs-12 col-sm-5` («BancoPosta online — Internet Banking») |
| `abstract/default-12col` | `pages/posteit/approfondimento.shtml:62-90` | **confermata**, ed è una **classe, non una pagina**: 33 pagine su 38 hanno lo stesso slot (v. sotto) |
| `abstract/default-6col` | — | **la pagina non esiste.** Nessun `#content-abstract` del kit mette l'`.abstract` su `col-sm-6`: le colonne usate sono `col-sm-12` (piatto), `col-sm-7`/`col-sm-5` (con immagine), `col-sm-7 col-lg-6`. Le due sole a **sei** colonne — e solo a `lg` — sono `scheda-concept-b03-tabella.shtml:71` e `scheda-concept-b05-base.shtml:71`, entrambe `col-sm-7 col-lg-6 abstract-wrap`. Misurate: **il loro slot breadcrumb è identico a quello di approfondimento** (`col-sm-7 hidden-sm hidden-xs`, 3 voci, 1 `data-trim`), quindi la risposta per `6col` coincide con quella per `12col`. Coerente con `code-connect/section/abstract-default-6col.figma.ts:8-10,59-65`, che già dichiara i due gemelli e sorgenti dalla stessa pagina |

### La classe, misurata sui 38 breadcrumb del kit

| wrapper del breadcrumb | pagine | `data-trim` |
|---|---|---|
| `col-sm-7 hidden-sm hidden-xs` / `col-sm-12 hidden-sm hidden-xs` | **33** | 15 |
| `col-sm-7` (senza `hidden-*`) | 4 — `bacheca`, `bacheca-messaggio`, `bpol/carte`, `bpol/conti` | **0** |
| `col-sm-7 col-md-8` (senza `hidden-*`) | 1 — `profilo` | **0** |

> **La linea di taglio non è il breakpoint, è l'ambito.** Le uniche cinque pagine in cui
> il breadcrumb sopravvive sotto `md` sono **le cinque di MyPoste**, e sono anche le
> uniche cinque che **non usano mai `data-trim`**. Fuori da MyPoste il breadcrumb è
> sempre `hidden-sm hidden-xs`, e in quel caso sotto `md` lo slot resta **vuoto**.

---

## Le quattro risposte secche

**`abstract/myposte-bacheca`** — a xs e sm il kit rende in quello slot **il breadcrumb
completo, identico a quello di md e lg**: `ol.breadcrumb.breadcrumb-xs-trim-a.breadcrumb-sm-trim-a.breadcrumb-md-trim-b`
con **due voci non accorciate** — `My Poste` (link) e `Bacheca` (`.active`) — alto **33px**,
largo quanto il container (351 a 375, 390 a 414, 410 a 768). A md e lg rende **lo stesso
breadcrumb, con le stesse due voci e la stessa altezza 33px**: cambia solo la larghezza
(538,33 a 992; 655 a 1200) e compare un `margin-top: 24px` sull'`h1`. **Nessun link
«indietro», a nessuna delle cinque larghezze.**

**`abstract/myposte-conti`** — identica: a xs e sm il kit rende **il breadcrumb completo a
due voci** `My Poste` / `Conti`, alto **33px**, non accorciato; a md e lg **lo stesso
breadcrumb**, stessa altezza, sola larghezza diversa. **Nessun link «indietro».**

**`abstract/default-12col`** — a xs e sm il kit **non rende niente**: il wrapper
`col-sm-7 hidden-sm hidden-xs` ha `display: none` da 0 a 991px, la sua `.row` resta alta
**0px**, e l'`h1` parte esattamente al `padding-top` della sezione (y = 120 a 375/414,
y = 148 a 768). A md e lg rende **il breadcrumb a tre voci** `Home privati / Moneygram /
Moneygram tariffe`, alto **34,19px a md** (dove `breadcrumb-md-trim-b` tronca la voce
intermedia a `max-width: 60px` con ellissi CSS) e **33px a lg** (nessun trim: la voce
torna larga 80,39). **Nessun link «indietro».**

**`abstract/default-6col`** — **stessa risposta di `12col`**, e vale per tutte e 33 le
pagine della classe: a xs e sm **niente**, a md e lg **il breadcrumb** (troncato a `md`,
intero a `lg`). Nessuna pagina del kit mette l'abstract su `col-sm-6`; le due a
`col-sm-7 col-lg-6` (`scheda-concept-b03-tabella`, `scheda-concept-b05-base`) hanno lo
stesso identico slot e sono state misurate a conferma.

---

## Tabelle

### A. Che cosa sta fra la fine dell'header e l'`h1`, in ordine di flusso

Colonna «slot» = gli elementi che **rendono** fra la fine dell'header e l'`h1`.
`y` dell'`h1` sempre misurata, per rendere leggibile il costo verticale dello slot.

| pagina | larghezza | fondo header | `#content-abstract` `padding-top` | slot (elementi che rendono) | altezza dello slot | `h1` y |
|---|---|---|---|---|---|---|
| approfondimento (12col) | 375 | 96 | 24 | `.content-wrap > .container > .row` **vuota** (il `.col-sm-7 hidden-sm hidden-xs` è `display:none`) | **0** | 120 |
| approfondimento | 414 | 96 | 24 | idem | **0** | 120 |
| approfondimento | 768 | 108 | 40 | idem | **0** | 148 |
| approfondimento | 992 | 108 | 40 | `.col-sm-7` 562,33×34,19 @ (14,148) → `ol.breadcrumb` 538,33×34,19 @ (26,148) | **34,19** | 206,19 |
| approfondimento | 1200 | 108 | 40 | `.col-sm-7` 679×33 @ (18,148) → `ol` 655×33 @ (30,148) | **33** | 205 |
| b05 / b03 (6col, `col-sm-7 col-lg-6`) | 375·414·768 | 96 / 108 | 24 / 40 | riga vuota, wrapper `display:none` | **0** | 120 / 148 |
| b05 / b03 | 992 | 108 | 40 | `ol` 538,33×34,19 @ (26,148) | **34,19** | 206,19 |
| b05 / b03 | 1200 | 108 | 40 | `ol` 655×33 @ (30,148) | **33** | 205 |
| bacheca | 375 | 52 | 24 | `.col-sm-7` 375×33 @ (0,76) → `ol` 351×33 @ (12,76) | **33** | 109 |
| bacheca | 414 | 52 | 24 | `.col-sm-7` 414×33 @ (0,76) → `ol` 390×33 @ (12,76) | **33** | 109 |
| bacheca | 768 | 64 | 40 | `.col-sm-7` 434×33 @ (12,104) → `ol` 410×33 @ (24,104) | **33** | 137 |
| bacheca | 992 | 64 | 40 | `.col-sm-7` 562,33×33 @ (14,104) → `ol` 538,33×33 @ (26,104) | **33** | 161 |
| bacheca | 1200 | 64 | 40 | `.col-sm-7` 679×33 @ (18,104) → `ol` 655×33 @ (30,104) | **33** | 161 |
| conti | 375·414·768·992·1200 | 52 / 64 | 24 / 40 | identici a bacheca, voce 2 più corta (`Conti`) | **33** | 109 / 109 / 137 / 161 / 161 |

Il `.container` a xs è **fluido**: a 767 l'`ol` di bacheca misura **743** (= 767 − 24), a
375 misura 351, a 414 misura 390. Nessun numero per modo è fedele a xs — è un `FILL`.

**Il salto di 24px dell'`h1` a md+**: l'`h1` prende `margin-top: 24px` da 992 in su (0
sotto), e insieme `font-size` 28/42 → 36/44 (md) → 48/56 (lg). Il margine collassa
attraverso `.abstract-heading`, `.abstract` e `.abstract-wrap` — che infatti risultano
tutti spostati di 24 — e si ferma sul clearfix `.row::before {content:" "; display:table}`.
Non è un padding del wrap: interrogati, `.abstract-wrap` e `.col` non hanno **nessuna**
regola di margine o padding verticale (`CSS.getMatchedStylesForNode`, 768 e 992: liste
vuote). Vale identico su bacheca e approfondimento, con e senza breadcrumb.

### B. Il breadcrumb, voce per voce

Le voci di MyPoste non cambiano **mai** con la larghezza, se non per la posizione.

| pagina | larghezza | voci rese | testo verbatim | box voce 1 | box voce 2 | box voce 3 |
|---|---|---|---|---|---|---|
| bacheca | 375 | 2 / 2 | `My Poste` · `Bacheca` | 62,88×24 @ (12,77) | 77,72×24 @ (79,38,77) | — |
| bacheca | 414 | 2 / 2 | idem | 62,88×24 @ (12,77) | 77,72×24 @ (79,38,77) | — |
| bacheca | 768 | 2 / 2 | idem | 62,88×24 @ (24,105) | 77,72×24 @ (91,38,105) | — |
| bacheca | 992 | 2 / 2 | idem | 62,88×24 @ (26,105) | 77,72×24 @ (93,38,105) | — |
| bacheca | 1200 | 2 / 2 | idem | 62,88×24 @ (30,105) | 77,72×24 @ (97,38,105) | — |
| conti | 375 | 2 / 2 | `My Poste` · `Conti` | 62,88×24 @ (12,77) | 55,81×24 @ (79,38,77) | — |
| conti | 1200 | 2 / 2 | idem | 62,88×24 @ (30,105) | 55,81×24 @ (97,38,105) | — |
| approfondimento | 375·414·768 | **0 / 3** | — (sottoalbero `display:none`) | — | — | — |
| approfondimento | 992 | 3 / 3 | `Home privati` · `Moneygram` **troncato** · `Moneygram tariffe` | 86,08×24 @ (26,149) | 72,78×25,19 @ (116,58,149), span **clampato a 60** | 144,38×24 @ (193,86,149) |
| approfondimento | 1200 | 3 / 3 | idem, **non troncato** | 86,08×24 @ (30,149) | 93,17×24 @ (120,58,149), span 80,39 | 144,38×24 @ (218,25,149) |

Costanti misurate su tutte le pagine e larghezze: `ol.breadcrumb` `font-size` 16 /
`line-height` 24, `padding: 0 0 8px`, `margin: 0`; ogni `li` è `inline-block` alto **24**;
il separatore è `li + li::before` con `content: " / "`, largo **12,78**; l'ultima voce ha
`li.active::before` con `content: "→"`, largo **19,37** (`x` dello span − `x` del `li`).

### C. Che cosa fa esattamente il *trim* — misurato, non letto

Le tre classi sono sempre presenti insieme sullo stesso `ol`
(`breadcrumb-xs-trim-a breadcrumb-sm-trim-a breadcrumb-md-trim-b`), ma fanno cose diverse
e **una delle tre non arriva mai allo schermo**.

| banda | regola attiva | effetto misurato |
|---|---|---|
| xs (< 768) e sm (768–991) | `-xs-trim-a` / `-sm-trim-a` (`core.css:13038-13057` e `13910-13929`) | **due metà separate**: (a) `span[data-trim=trim]` dentro `li + li:not(:last-child)` va a `text-indent: -9999px; position: absolute` — il testo esce dallo schermo, non viene accorciato; (b) `a::after { content: "..." }` sullo stesso `li` — i puntini. **La (a) dipende dall'attributo `data-trim`, la (b) no** |
| md (992–1199) | `-md-trim-b` (`core.css:14224-14234`) | `span[data-trim=trim]` → `max-width: 60px; overflow: hidden; text-overflow: ellipsis`. È un troncamento **visivo del testo**, non un nascondimento della voce. `a::after` = `none` |
| lg (≥ 1200) | **nessuna** | nessun `max-width`, nessun `::after`: voci intere |

Numeri, dalle pagine renderizzate:

- **approfondimento @ 992-1199**: `Moneygram` chiede **80,39** e ne ottiene **60**; l'`ol`
  passa da 33 a **34,19** di altezza (l'`inline-block` clampato alza la line-box di 1,19).
  A **1200** torna 80,39 e l'`ol` torna **33**.
- **glossario @ 992-1199** (4 voci, 2 `data-trim`, il caso più ricco del kit): `Mutui`
  38,70 → **38,70** (sotto il tetto, non tocca), `Mutuo BancoPosta` **127,88 → 60**.
- **Le regole `-xs-trim-a` / `-sm-trim-a` non rendono mai nel kit.** Verificato per
  costruzione sui 38 breadcrumb: **ogni pagina che porta `data-trim` porta anche
  `hidden-sm hidden-xs`** sul wrapper. A 375/414/768 lo `span[data-trim]` risulta bensì
  con `text-indent: -9999px` e `position: absolute`, e l'`a::after` bensì con
  `content: "..."` — ma dentro un sottoalbero `display:none`, quindi con
  `getClientRects().length === 0`. Presente nel calcolo, assente dal render.
- **L'unica volta che una metà del trim-a arriva davvero allo schermo è un difetto del
  kit**: `bacheca-messaggio.shtml:44` ha **tre** voci e **nessun `data-trim`**. La metà
  (a) non si applica, la metà (b) sì. A **375, 414 e 768** la voce intermedia rende
  **`Bacheca...`** — span 58,34 + puntini, `li` largo **86,81**. A **992 e 1200**
  l'`a::after` è `none` e lo stesso `li` misura **71,13**: i puntini costano **15,68**.
  Testo tagliato: zero. È un'ellissi che non elide niente.

> **Una regola può essere «attiva» e non rendere niente, e le due cose si misurano con
> strumenti diversi.** `getComputedStyle` dice che il trim-a a 375 è applicato; solo
> `getClientRects()` dice che non se ne vede nulla. Se avessi dedotto il comportamento
> dalle proprietà calcolate avrei modellato in Figma, per xs, un breadcrumb con le voci
> intermedie ridotte a puntini — che il kit non rende **in nessuna pagina**.

### D. Il link «indietro»: indice per valore

Cercato per **valore** (icona, testo, classe), non per nome.

| che cosa | dove | esito |
|---|---|---|
| stringa «Torna indietro» | tutto il kit | **0 occorrenze** (già provato dall'indagine precedente, non ri-derivato) |
| `#001a-arrow-back-m` nel markup di produzione | 4 punti: `includes-da/navigation/drilldown-menu.html:151,236`; `includes-da/navigation/left-side-offcanvas-sites.html:18`; `includes-da/object/content-hero-double-01.html:115`; `includes-da/header/navbar-content-default-logged.html:16` | **zero dentro un `#content-abstract`** |
| `#011b-arrow-back-ios-m` | solo `assets-da/core/img/iconset/sprite-viewer.html` (visore dello sprite) | mai usata in una pagina |
| testo «Indietro» | `pages/posteit-area/form-generic/form-01.shtml:160` e `form-privacy.shtml:327`, `button.btn.btn-secondary.btn-xs-expand` | dentro `#content-main`, sono i bottoni del wizard, **non** lo slot |
| classi CSS con `back` (esclusi `background`) | `.back-side-panel` (`core.css:12111`), `.back-to-top` (`core.css:10409`), `.list-tailback` (`core.css:10863`) | nessuna è un link indietro dell'abstract |

Sulle otto pagine renderizzate, a tutte e cinque le larghezze, **il numero di nodi
`arrow-back` dentro `#content-abstract` è zero**. Gli unici presenti stanno nell'`header`:

| pagina | nodo | classi | testo verbatim | 375 / 414 | 768 · 992 · 1200 |
|---|---|---|---|---|---|
| approfondimento, b05, b03, glossario | `<button>` | `btn btn-xs btn-default back-side-panel hide` | `I nostri siti` (title `Torna ai nostri siti`) | **non rende** (`.hide`) | **non rende** — è il pannello drill-down, lo apre il JS |
| bacheca, conti, bacheca-messaggio, profilo | `<a>` | `btn btn-xs btn-default btn-link m-0` (`includes-da/header/navbar-content-default-logged.html:12-20`) | **`Vai a Poste.it`** | **non rende** — antenato `.navbar-wrap.w-100.justify-content-start.hidden-xs` | **rende** 128,22×24 @ (18,20) a 768/992 e (24,20) a 1200 |

> **Esiste nel kit una freccia-indietro con etichetta, ma ha la polarità opposta a
> `back-sm-xs`.** È `Vai a Poste.it`, sta nella top bar dell'header loggato, e il kit la
> mostra **da sm in su** nascondendola a **xs** — cioè esattamente il contrario di un
> componente che dovrebbe comparire *solo* a xs e sm. E non sta nell'abstract.

**Conclusione della ricerca per valore**: in nessuna delle pagine misurate, a nessuna
delle cinque larghezze, esiste un link «indietro» — né freccia + testo, né sola freccia —
fra la fine dell'header e l'`h1`. Non è «non l'ho trovato»: è zero nodi con quell'icona
in quel sottoalbero su 8 pagine × 5 larghezze, più zero occorrenze della stringa e zero
classi candidate nel CSS.

### E. La differenza fra xs/sm e md/lg, in quello slot

| composizione | xs (375, 414) | sm (768) | md (992) | lg (1200) |
|---|---|---|---|---|
| `default-12col` / `default-6col` | **niente**, riga alta 0 | **niente**, riga alta 0 | breadcrumb 3 voci, **34,19** alto, voce intermedia clampata a 60 | breadcrumb 3 voci, **33** alto, voce intermedia intera |
| `myposte-bacheca` | breadcrumb 2 voci, 33 alto, `ol` 351 / 390 (fluido) | breadcrumb 2 voci, 33, `ol` 410 | idem, `ol` 538,33 | idem, `ol` 655 |
| `myposte-conti` | idem, voce 2 `Conti` | idem | idem | idem |

Il confine è netto e misurato ai bordi: `hidden-sm hidden-xs` tiene il wrapper a
`display:none` fino a **991** compreso e lo apre a **992**; `breadcrumb-md-trim-b` vale da
**992** a **1199** e si spegne a **1200**. Le due larghezze dentro `xs` (375 e 414) danno
lo stesso identico esito su tutte le pagine: la differenza fra loro è solo la larghezza
del container fluido, non una regola.

---

## Che cosa ne discende per Figma (misura, non decisione)

- Su **`default-12col`** e **`default-6col`** l'istanza `back-sm-xs` alle varianti `xs` e
  `sm` **non ha riscontro**: il kit lascia lo slot vuoto e la riga costa **0px**. La
  divergenza era già scritta in `code-connect/section/abstract-default-12col.figma.ts:72-77`;
  qui è misurata.
- Su **`myposte-bacheca`** e **`myposte-conti`** l'istanza `back-sm-xs` **occupa il posto
  di qualcosa che c'è davvero**: il breadcrumb, alto 33, con le stesse due voci delle
  varianti `md` e `lg`. La sostituzione fedele non è «un breadcrumb accorciato» — **niente
  viene accorciato**: è lo **stesso** breadcrumb delle altre due varianti, con la sola
  larghezza che cambia (e a `xs` deve essere `FILL`, perché il container è fluido).
- Il layer chiamato `Breadcrumb` in due composizioni e `Back Button` nelle altre due:
  **il nome giusto è quello delle due MyPoste**, ma per la ragione opposta a quella che
  suggerisce — lì un breadcrumb ci va, nelle altre due non ci va **niente**.

---

## Limiti di questa misura

1. **Non ho toccato Figma.** Tutto quanto sopra descrive il kit; l'abbinamento
   composizione ⇄ pagina è dedotto dal markup e dai file `code-connect/section/abstract-*.figma.ts`,
   non letto dal file di libreria. Che l'istanza `back-sm-xs` stia proprio nelle varianti
   `xs`/`sm` di quelle quattro composizioni è un dato che ho ricevuto, non verificato.
2. **`abstract/default-6col` non ha una pagina propria.** La risposta per `6col` è
   estrapolata da `12col` più due pagine a `col-sm-7 col-lg-6` misurate a conferma. Se in
   Figma `6col` differisce da `12col` per qualcosa che non sia la classe di colonna, questa
   misura non lo vede.
3. **Stati dinamici non coperti.** Ho misurato al caricamento, senza scroll e senza
   interazione. `:hover` e `:focus-visible` sul breadcrumb hanno regole proprie
   (`core.css:13052-13057`: i puntini spariscono e il testo rientra) che **non ho
   misurato**, perché a xs/sm il sottoalbero non rende comunque. E il pannello
   `.back-side-panel` lo apre il JS: l'ho classificato «non rende» al caricamento, il che
   è vero ma non dice che cosa faccia da aperto.
4. **Il conteggio dei 38 breadcrumb è statico** (regex sul markup), non renderizzato. Vale
   come censimento della **forma** — quale wrapper, quante voci, `data-trim` sì/no — e ho
   verificato per render solo le 8 pagine misurate. Le altre 30 le assumo per classe.
5. **Il difetto di `bacheca-messaggio` non l'ho esteso.** Ho provato che lì i puntini
   rendono senza troncare; non ho controllato se lo stesso accade su `carte` o `profilo`
   (entrambe a 2 voci, quindi la regola `li + li:not(:last-child)` non le tocca — ma è
   un'inferenza, non una misura).
6. **`bacheca-messaggio.shtml` non ha nessun `h1`** in tutto il `<main>` — l'ho scoperto
   perché la sonda è morta invece di restituire un numero plausibile. È un difetto del kit
   fuori dal perimetro di questa misura, ma va segnalato: quella pagina ha un
   `#content-abstract` che contiene **solo** il breadcrumb.
