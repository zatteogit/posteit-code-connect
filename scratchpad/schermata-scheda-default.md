# `scheda-default` — la schermata più grande e più lontana

Base di partenza: **Σ 14 863,68** (−6091,27 / −3098,48 / −2863,69 / −2810,24). È la più
lontana dal kit rimasta, ed è **corta**: quasi ogni blocco ha meno contenuto del kit.
Diciannove blocchi `main > .content` su tutte e due i lati, stesso ordine.

## 1. La scomposizione, e cosa dice

| # | blocco | xs | sm | md | lg |
|---|---|---|---|---|---|
| 2 | `content-main` (descrizione) | −890 | −596 | −596 | −628 |
| 8 | `accordion-more` | −696 | −472 | −464 | −422 |
| 5 | `wizard-01` | −746 | −326 | −335 | −370 |
| 10 | `description-01` | −574 | −358 | −382 | −404 |
| 18 | `wizard-03` | −820 | −274 | −250 | −244 |
| 7 | `showcase-right` | −384 | −376 | −280 | −270 |
| 4 | `infotabs` | −238 | −266 | −266 | −272 |
| 15 | `cards-picture` | −447 | −141 | **+92** | **+68** |
| … | (le altre undici) | | | | |

> **Nessun blocco spiega la maggioranza del delta.** Non è il caso di `home`, dove due
> caroselli facevano l'89 %: qui il difetto è distribuito, ed è di **contenuto**. Il
> lavoro non è una diagnosi, è un montaggio — e la scomposizione serve a dire in che
> ordine.

## 2. La larghezza a sm, su undici blocchi in un colpo

Come su `brand`: i blocchi `col-md-10 col-md-push-1` applicavano lo scostamento **anche a
sm**, dove il kit lo fa partire da md. Ricablati su
`tech/grid/width/container/col-md-push-1` (`paddingLeft` della riga) e
`tech/grid/width/content/col-md-10` (`maxWidth` della colonna, che resta `FILL`) su
**undici blocchi × quattro bande**: a sm la colonna passa da **596 a 720**.

Effetto collaterale misurato: il blocco `infotabs` è salito da 234/258/266/266 a
**432/456/464/464** — la correzione di `tab/vertical` (otto voci, 382) fatta su `brand`
arriva qui appena la colonna smette di stringerla.

## 3. Le due vetrine: il corpo che avevo tolto io

`showcase-left` (blocco 6) e `showcase-right` (blocco 7) sono le due istanze di
`pill-showcase` che avevano perso il corpo quando l'ho trasformato in SLOT chiudendo
`brand`. Riautorate dal markup:

- **blocco 7** = `pills-light-showcase-right`, identico a quello di `brand`: h2 + tre `<p>`.
  Esce **945 · 670 · 582 · 572**, il kit al pixel.
- **blocco 6** = `pills-light-showcase-left`: h2 + `<p>` + `<p class="fs-extrasmall">` +
  `.btn-container` con **un** `.btn-xs.btn-primary`. Esce **633 · 350 · 358 · 330**, il kit
  al pixel.

> **Il `.btn-container` dentro una pillola non misura come dentro una card.** La famiglia
> `button-group/default` rende **44** (padding-top 8 + bottone 36), che è il caso
> `.panel-cards` — dove `core.css:9112` **azzera** il `margin-bottom` del `.btn`. Dentro
> `.main-pills` quel margine c'è, quindi il container del kit è **52**, e sopra ha il suo
> `margin-top: 8` che **non** collassa con l'8 di coda della `.box-editable-area`. In Figma:
> `paddingTop 16` (8 + 8) e `paddingBottom` 8, che a xs diventa 16 perché lì il container
> ha anche `margin-bottom: 8`. La causa sta nel nome del nodo.

E la trappola già nota, di nuovo: le due istanze erano `layoutSizingVertical: FIXED` a xs —
il numero giusto col contenuto sbagliato dentro. Sbloccate.

## 4. Stato

Σ **14 863,68 → 12 613,68**. Le altre 192 bande sommano **esattamente** al valore di prima:
solo `scheda-default` si è mossa.

Da fare, in ordine di taglia: blocco 2 (`content-main`, la pillola «Descrizione» con quattro
`h3`, tre `ul.list-check` e un `<p>` con immagine flottante), blocco 8 (`accordion-more`),
blocco 5 (`wizard-01`), blocco 10 (`description-01`), blocco 18 (`wizard-03`), blocco 4
(`infotabs`, ora a −40/−68/−68/−74), blocco 15 (`cards-picture`, l'unico **più alto** del kit
da md).

## 5. Le tre pillole editoriali, a delta zero (20/08)

Chiusi i blocchi **2** (`content-main`, «Descrizione»), **10** (`description-01`) e **8**
(`accordion-more`): 1164·846·830·868, 848·608·616·644 e 946·754·762·720, cioè il kit al
pixel su dodici bande. Σ **12 613,68 → 6 817,47**.

**La `.box-editable-area` non ha un `gap` solo: ne ha due, e la sua struttura è quella dei
gruppi.** Le spaziature del kit escono da margini adiacenti che collassano —
`h2 mb 8` / `h3 mt 24 mb 8` / `p mb 8` / `ul m 8/8` — quindi `max(prev.mb, next.mt)` vale
**24 prima di ogni `h3`** e **8 dappertutto**. In auto-layout non si esprime con un
`itemSpacing`: si esprime con **un contenitore a gap 24 di gruppi a gap 8**, dove ogni
gruppo comincia con un `h3`. È la stessa lezione del `gap` piatto di `cerca-spedizioni`,
vista dal lato della composizione invece che della cella.

> **Il margine di coda del contenuto esce dal box e va nel padding del box.** Il
> `margin-bottom: 8` dell'ultimo figlio della `.box-editable-area` non è contenuto nel box
> (che non ha né padding né bordo) e si ferma sul `.main-pills-wrap`, che il padding ce
> l'ha: in Figma è un `paddingBottom: 8` sul box, con la causa nel nome del nodo.

**Il float si modella spezzando il testo, e il punto di rottura si MISURA.** Il `<p
class="clearfix">` con l'`<img class="pull-left">` rende a xs 3 righe accanto
all'immagine (larghezza `356 − 148`) e 4 sotto, a piena larghezza: il blocco flottante è
alto `8+55+8 = 71`, cioè meno di tre righe da 24, e la quarta parte sotto. Modellato come
frame verticale `[riga(img, testo-accanto), testo-sotto]`. Il punto di rottura non si
indovina: si trova **chiedendolo a Figma** — un TEXT di prova largo 208, prefissi di parola
crescenti, il primo che supera 72. Esce alla parola 11, e le due parti misurano 72 e 96 =
**168, il kit alla cifra**. Da sm in su il float non rilascia mai e basta la riga.

> **Un modello che vale a tre bande su quattro non si «aggiusta» alla quarta: si spezza.**
> Con la sola riga orizzontale, xs dava **216 contro 168** — il testo restava incolonnato a
> 208 per tutte e nove le righe. Il di più era esattamente il costo di non modellare il
> rilascio del float.

**La `.list-check` dentro una pillola `display-pop` chiede lo stile giusto sull'ETICHETTA,
non sulla lista.** `List/Default family=check` porta `body/medium/regular` (16/24 piatto);
il kit dà **18/26 a lg** (`core.css:14425`), che è `component/section/body`. Scritto sul
TEXT dentro ogni voce, le tre liste escono `162 · 68 · 94` a lg e `200 · 112 · 160` a xs,
il kit al pixel — comprese le voci che vanno a capo.

> **L'accordion è l'eccezione, e il `:not()` dell'ancora lo dice.** Dentro
> `.main-pills:has(.panel-group-accordion)` il pop **non** si applica: il corpo dei pannelli
> resta 16/24 a tutte le bande, e infatti a lg il `<p>` misura 72 e non 78. Modellare
> «tutte le pillole sono pop» avrebbe sbagliato di 6px per paragrafo su sette pannelli.

**Fatti del kit da non ri-derivare.** Il pannello chiuso dell'accordion misura **45**
(2 + toggle 40 + 2 + 1 di bordo), quello aperto `1 + 40 + collapse`; il `.panel-body` è
`padding 8/0/16/0` e il margine di coda del suo box aggiunge 8, quindi in Figma lo slot
`Content` della voce va a **8/0/24/0** con gap 8. La `.panel-group` porta il
`margin-bottom: 20` di Bootstrap, che diventa il `paddingBottom` dello slot `Content`
della pillola.

> **Le voci clonate dentro uno slot ereditano la geometria congelata della sorgente.**
> Quattro voci su sette rendevano **49** invece di 45 con gli stessi identici campi: il
> clone si porta dietro l'override `height, primaryAxisSizingMode, width` della voce da cui
> nasce. Si sciolgono rimettendo `layoutSizingVertical = 'HUG'`, e la firma è che
> l'incoerenza segue **la provenienza del clone**, non la posizione.

## 6. I wizard, e la famiglia sbagliata (20/08)

Chiusi i blocchi **5** (`wizard-01`), **17** (`wizard-02`) e **16** (`campaign-alfa-01`).
Σ **12 613,68 → 3 893,40** — le altre 192 bande sommano **esattamente** al valore di
prima (532 882,2112 contro 524 161,931 + il movimento della sola `scheda-default`).

> **`.pattern/card/wizard` non è la famiglia di `pills-light-wizard-*`.** Modella
> `cards-wizard-01.html` — titolo, testo, link e illustrazione **a destra** dentro un
> `.panel-cards`. Gli include `pills-light-wizard-0N` sono un'altra cosa: `h2` e poi N
> `.row` da `col-sm-3` (illustrazione) + `col-sm-9` (`h3`, `p`, `.btn-container`). Il
> nome combacia, l'ancora no — ed è la terza volta in questo file che «comporre con la
> famiglia sbagliata non si vede nella struttura». Qui la sostanza è che **non esiste una
> famiglia**: è griglia Bootstrap, cioè contenuto di pagina.

**Fatti del kit da non ri-derivare.** L'`img.img-responsive` è 200×120 naturali e
`max-width: 100%`: sta a 200×120 a xs e lg, e scende a **149,47×89,69** a sm e
**164,31×98,59** a md, cioè la larghezza di contenuto della `col-sm-3`. La
`.box-editable-area` di questi wizard è `clearfix`, quindi **il `margin-bottom`
dell'ultimo figlio resta dentro** (nel blocco 2 invece esce); ha `pt-2 pt-sm-0`, cioè
`paddingTop` 8 a xs e 0 da sm. Il `.btn-container` dentro `.main-pills` misura **52**
(8 + 36 + 8): `core.css:9112` azzera il `margin-bottom` del `.btn` **solo dentro
`.panel-cards`**, e la variante `responsive=true, layout=inline` di
`button-group/default` porta `paddingBottom 0` proprio per quel caso — qui va rimesso a 8.

> **I blocchi 17 e 18 non sono `display-pop`, e i loro `h2` lo dicono.** Nel markup sono
> `class="content"` nudo: a lg il titolo resta **36** e il corpo **24**, dove in una
> pillola pop sarebbero 42 e 26. La verifica costa una riga — se il titolo esce 44 di
> riga, il pin non c'è ed è giusto così.

> **Il `<h2 class="content-heading">Lorem ipsum title</h2>` dei blocchi 17 e 18 è
> COMMENTATO VIA nel kit**, e in Figma era un TEXT vero. Stessa classe del blocco
> commentato di `home`: la regola dell'ancora vale sui commenti HTML.

> **Cambiare `layoutMode` reinterpreta il sizing dei figli.** Portando le righe wizard da
> `HORIZONTAL` a `VERTICAL` per impilare le colonne a xs, il `FILL` orizzontale (che è
> `layoutGrow = 1`) è diventato «dividetevi l'altezza»: le colonne uscivano 242 e 28.
> Vanno riscritti **tutti e due** gli assi dopo il cambio. E la riga resta con l'altezza
> **congelata** (`primaryAxisSizingMode: FIXED`) finché non la si rimette ad `AUTO`: dava
> 148 con dentro 198 di contenuto, cioè un numero incompatibile con i suoi stessi figli.

> **Clonare l'istanza di una famiglia con asse `breakpoint` porta con sé la banda della
> sorgente.** La pillola di `wizard-02` copiata da lg in xs rendeva il padding 24 invece
> di 16: 340 di contenuto invece di 356, e il `<p>` andava a capo. Non dà errore e la
> geometria resta plausibile — si vede solo confrontando la **larghezza** col kit.

**`campaign-alfa-01` è l'unico carosello della pagina**, e vale **+33**: il
`margin-bottom: 32` di `.campaign-alfa.campaign-scroll` più il pixel della riga
`.campaign-alfa-controls`, che rende 1. In Figma `has carousel` era `true` su tutti e tre
i blocchi campagna; nel kit `pills-campaign-alfa-00` e `-02` non hanno `campaign-scroll`,
quindi niente frecce e niente puntini. Corretto: `false` sui due, `true` sul terzo, e il
33 come `paddingBottom` della colonna.

⚠ **Aperta, misurata**: i tre blocchi campagna restano a **+4,01 a xs**. Il portatore è il
`paddingBottom: 4` del nodo `panel` sulla main di `banner-campagna` — il
`margin-bottom: 4` di `.slick-list`, che nel kit esiste **solo dove slick è
inizializzato** e da sm se lo mangia il `max-height: 362`. Il carrier giusto è un nodo
gated da `has carousel` sulla variante xs della main, ma la main è condivisa da 8 pagine
fra cui `landing` e `premium`, che sono **chiuse**: va fatto misurando anche loro.

## 7. Il blocco 18: due colonne equalizzate, e una famiglia senza consumatori (20/08)

Chiuso il blocco 18 (`wizard-03` + `cards-bg-01`) a **1072 · 518 · 494 · 494**, il kit al
pixel. Σ **3 893,40 → 2 305,40**; base rigenerata, somma 534 470,2112 — le altre 192 bande
**identiche alla cifra**.

Il blocco è una `.row.equalize-wrap.equalize-wrap-3` con `col-sm-7` (pillola wizard) e
`col-sm-5` (card bg). Da sm le due colonne sono **equalizzate dal JS**, cioè in Figma
`layoutSizingVertical: 'FILL'` **sulla più corta** — la card, che naturalmente misura 406
di wrap contro i 452 della pillola. A xs l'equalizzazione è spenta e la card vale la sua
altezza naturale, **330**: è l'unica banda in cui il contenuto della card conta, ed è per
questo che va costruito bene lì.

> **Una famiglia con zero consumatori si adatta, non si aggira.** `Card/bg/stretch`
> modellava solo `cards-bg-02` (una lista di link) e non ha nessuna istanza viva:
> `getInstancesAsync` ne trovava **due, tutte e due la mia**. Aggiunto uno SLOT `Corpo`
> spento di default — la forma già usata per `Card/reactive/icon` il 19/08 — invece di
> costruire la card a mano nella pagina. Costo: due property `Corpo`, una per variante,
> perché `createSlot()` genera un id nuovo a ogni chiamata.

> **`setProperties({breakpoint})` su una variante con una property SLOT diversa SVUOTA lo
> slot, e non fallisce.** Passando la card da `sm` a `xs` il corpo appena autorato è
> sparito: `componentProperties` mostra **due** `Corpo` e quello della variante d'arrivo è
> vuoto. Si riautora clonando dall'altra banda. È la stessa trappola pagata su `main-pills`
> in `landing`, qui in forma più pulita perché l'ho vista subito.

> **Il morsetto, terza volta.** La card usciva **471 di larghezza dentro una colonna da
> 380**, e `layoutSizingHorizontal = 'FILL'` non attecchiva. `minWidth = 471`,
> `maxWidth = 472` sulla main: non compaiono in `overriddenFields` e si vedono solo
> interrogandoli per nome. Su un'istanza autorata in pagina si azzerano (`= null`).

**Fatti del kit da non ri-derivare.** Il `.panel-cards-bg` naturale è
`padding-top + h2 36 + 8 + panel-body + 8 + panel-footer + 8 + padding-bottom`, dove il
padding del wrap è `16/16/130/16` a xs e `24/24/160/24` da sm — quei 130/160 sono lo spazio
riservato al `background-image`. Il `panel-body` **contiene** i margini dei suoi figli
(`h3` `mt-2 mt-sm-4` e `p` `mb-8`), quindi vale 78 a xs e 118 da sm; il `.panel-footer`
invece **li lascia uscire**, e i due 8 del `.btn` diventano il distacco sopra e sotto.

**La colonna del wizard-03 è `col-sm-4` / `col-sm-8`** (non 3/9 come `wizard-01`), e
l'immagine scende a **147,91 · 115,48 · 103,98** di larghezza secondo la banda; il
`.btn-container` della prima riga sta **fuori** dalla `.box-editable-area` e senza `mt-2`,
quello della seconda dentro la colonna con `mt-2`.

## 8. «Link utili»: i float, per la terza volta (20/08)

Blocco 11 a **446 · 318 · 334 · 308**, il kit al pixel. Σ **2 305,40 → 1 755,40**; somma
delle 196 bande 535 020,2112, con le altre 192 identiche alla cifra.

È la lista a due colonne già incontrata su `cerca` e `assistenza-home`, e la ripartizione
**si legge dalla `x` delle voci**, non si deduce: a sm e md la colonna sinistra prende
`0,3,5,7,9` e la destra `1,2,4,6,8` (la prima voce va a capo e occupa due righe); a lg,
dove tutte le voci sono alte uguale, l'alternanza torna pari/dispari. A xs le `li` non
sono `col-sm-6` e la lista è **una colonna sola** di dieci voci.

E il corollario di `cerca`, ripagato: fra la prima voce (56) e la successiva della stessa
colonna ci sono **8px** che nessuna delle due colonne spiega — il float scende sotto
l'**ultimo piazzato**, che sta nell'altra colonna. Sono un `paddingBottom` di `4 + 8` sulla
prima voce, con la causa nel nome del nodo.

**Fatti del kit da non ri-derivare.** `.list-tailback.list-arrow.list-arrow-large li` ha
`padding: 4px 12px 4px 40px` e la `ul` un `margin: 16px -12px 0` — cioè i 12 di gutter
stanno **dentro** il padding della voce, e nel modello a larghezza di contenuto la voce
porta `padding-left 28` (40 − 12) con l'icona da 24 e un `itemSpacing` di **4**. Il
`fw-semibold` è `body/medium/semibold`, non il `regular` di `List/Default`. La `col-md-12`
del titolo **galleggia solo da md**: sotto, il `margin-bottom` dell'`h2` esce e collassa
col `margin-top: 16` della `ul` (netto 16); da md resta dentro e i due si sommano (24).

## 9. Le quattro card reattive: la famiglia, il footer e la soglia di wrap (20/08)

Blocco 13 (`cards-reactive-basic-01` ×4) a **1564 · 840 · 510 · 492**, il kit al pixel.
Σ **1 755,40 → 1 359,93**; base 535 415,6858, le altre 192 bande identiche alla cifra.

Le card erano istanze di **`Card/reactive/default`** dove il markup dice
`panel-cards-basic panel-cards-reactive **mode-icon** mode-center`, cioè
`Card/reactive/icon` variante `mode=center basic`. Scambiate con `swapComponent`, poi
contenuto del kit (titolo, paragrafo, un solo `.btn-xs` «Button label»,
`ico-cloud-lettera` al posto del `Badge-80x80`) e la card è uscita **354 a lg** al primo
colpo.

> **Il `.btn-container` di queste card misura 44, e il `.panel-footer` che lo contiene 52 —
> ma 60 a xs.** I due 8 stanno su elementi diversi: `margin-top: 8` del `.btn` (che vale
> ovunque) e `margin-bottom: 8` del `.btn-container` (`core.css:12744`, **solo a xs**). In
> Figma: `paddingTop 8` sempre, `paddingBottom` **8 da sm e 16 a xs**. Valeva esattamente
> gli 8 px che mancavano alle quattro card di xs.

> **La soglia di wrap qui è disgiunta per banda, e non è un difetto del modello.** Perché il
> `WRAP` dia 2 card per linea a sm (720 di contenuto) serve `minWidth > 224`; perché ne dia 4
> a md (940) serve `minWidth ≤ 217`. L'intervallo è **vuoto**: è il caso già censito su 158
> righe del kit in cui «`FILL` è sbagliato per costruzione», e si risolve con un `minWidth`
> **per banda** — 360 · 348 · 211 · 267 — perché ogni banda è un frame a sé.

**Fatti del kit da non ri-derivare.** Il `margin-bottom: 32` del `.panel-wrap` **esce** dalla
card (`.panel-cards-basic` non ha padding) e collassa col `margin-bottom: 16/24` del
`.panel`: il netto è **32**, che in Figma è il `counterAxisSpacing` della riga; il
`paddingBottom` della riga è `32 − il margine negativo della .row-fix` (16 a xs, 24 da sm),
cioè **16 · 8 · 8 · 8**. L'`h2.content-heading` ha `margin: 24 0 8` e la sua riga li
**contiene** (68 a xs·sm·md, 74 a lg dove il titolo è 42 per la regola *pop cross*, che non
è condizionata a `.display-pop`); il distacco fino alla riga di card è il `margin-top` di
`.row-space`, cioè `component/main/row-space/margin-top` legato all'`itemSpacing` dello slot.

## 10. Le quattro `cards-picture`: stesso difetto, stessa forma (20/08)

Blocco 15 a **1680 · 914 · 539 · 545**, il kit al pixel. Σ **1 359,93 → 931,93**; base
535 843,6858, le altre 192 bande identiche alla cifra.

Difetto gemello del blocco 13, e la ricetta è la stessa: contenuto del kit (titolo, il
paragrafo vero, **un solo** `.btn-xs` al posto dei due `Size=default` di default) e la card
esce **415 a lg** al primo colpo, con `wrap` 218 spartito 38 · 80 · 52 come il kit.

La riga è un `WRAP` con `counterAxisSpacing` = il `margin-bottom` della card
(**16 a xs, 24 da sm**) e `paddingBottom 0`, perché il margine negativo della `.row-fix`
mangia esattamente quello dell'ultima riga di celle. Soglia di wrap per banda —
`minWidth` **360 · 348 · 211 · 267** — perché anche qui l'intervallo che darebbe 2 celle a
sm e 4 a md è vuoto.

> **Il totale giusto va scomposto anche quando torna.** A xs la card è uscita 383 come il
> kit *senza* che io toccassi il piede, e la tentazione era fermarsi lì. Scomposta:
> 38 · 56 · 60 contro 30+8 · 56 · 60 del kit — combacia parte per parte, e i 60 del piede a
> xs vengono da `component/button/group/margin` (8 a xs, 0 da sm) che il componente porta
> già. Se non avessi guardato, avrei archiviato come «giusto» un numero che poteva essere
> giusto per compensazione.

## 11. Il carosello comparison: la struttura del `content-multiwrap-pattern` (20/08)

Blocco 9 da **−105 / −89 / −185 / −113** a **+18 / +34 / −54 / +18**. Σ **931,93 →
423,93**; base 536 351,6858, le altre 192 bande identiche alla cifra.

Il difetto **non era nelle card**: era che il blocco non portava i margini che il pattern
dichiara. Il conto, a lg, torna alla cifra sommando cinque pezzi mancanti — `+28` di
`margin-top` del primo `.content-wrap`, `+32` di `margin-bottom` dell'ultimo, `+8` di
`margin-bottom` dell'`h2`, `+24` di `margin-top` della `.row-space`, `+32` di
`margin-bottom` della `.slick-h-scroll-items` — meno gli 11 di troppo delle card.

> **In CSS sono margini del primo e dell'ultimo figlio; in Figma sono padding del
> contenitore che li tiene.** `component/main/multiwrap/first-margin-top` (28) e
> `last-margin-bottom` (32) esistevano da tempo, con i valori giusti, **e non li consumava
> nessuno**: il posto dove legarli è lo SLOT `Wrap` del blocco, non il blocco stesso — il
> cui `paddingTop`/`paddingBottom` è già occupato da `padding-y` e `padding-bottom`.

**Fatti del kit da non ri-derivare.** La `.slick-h-scroll-items` rende **slide + 7**: la
`.slick-list` ha `padding: 8px 6px 15px 6px` e la slide ne sborda, quindi la riga non vale
né la lista (860 a lg) né la slide (837) ma 844. E la riga porta un `margin-bottom: 32`
che finisce nel `paddingBottom` della `col-sm-12`. Le slide sono larghe **321 · 348 · 298 ·
364**: il numero di card visibili cambia con la banda e non è deducibile dalla griglia.

⚠ **Residuo dichiarato**: le 11 card `Card/comparison/default` sono **larghe giuste e alte
sbagliate** — 855 a tutte le bande contro 829 · 821 · 909 · 837 del kit. La loro geometria
interna è congelata (il `wrap` resta 274 con la card a 364) e non riflette la larghezza;
`layoutSizingHorizontal = 'FILL'` sul wrap **collassa la card a 1 px di larghezza e 5553 di
altezza**, quindi la leva non è quella. È il prossimo lavoro del blocco, e vale
+18 / +34 / −54 / +18.

## 12. `cards-reactive-03`: la stessa struttura, e un'icona che si ridimensiona solo sulla main (20/08)

Blocco 3 a **974 · 502 · 494 · 500**, il kit al pixel. Σ **423,93 → 383,55**; base
536 328,0656, e la somma torna alla cifra con le sole due pagine attese in movimento.

Stessa ricetta di `content-multiwrap-pattern` del blocco 9 (i due margini del primo e
dell'ultimo `.content-wrap` come padding dello SLOT `Wrap`, l'8 dell'`h2`, il `margin-top`
della `.row-space`), più la famiglia giusta: le card erano `Card/reactive/default` dove il
markup dice `mode-center mode-icon` **senza** `panel-cards-basic`, cioè
`Card/reactive/icon` variante **`mode=center`**.

> **In una card `icon` non-basic i due padding verticali stanno su nodi diversi, e in Figma
> erano sullo stesso.** Il kit: `margin-top: 24` sul `.picture-wrap` (che il
> `.panel-wrap-pre` lascia uscire, quindi vale **24 a tutte le bande**) e `padding: 16/24`
> sul `.panel-wrap` (che è `component/card/default/panel-padding`). In Figma il wrap esterno
> portava 16/24 e il `panel-wrap` niente: a sm e md i due numeri coincidono e il totale
> tornava **per caso**; a xs sono scambiati e la card usciva **260 contro 252**.

> **Un'istanza dentro la struttura interna di un'altra istanza non si ridimensiona, e la
> leva è la main.** Il `Badge-80x80` restava 80 sotto `resize()`, sotto
> `layoutSizingVertical` e dopo lo `swapComponent`; nessun morsetto — è il no-op silenzioso
> già noto. Portato a **64** sulla main di `mode=center`, che ha **due** consumatori
> (`scheda-default` e `assistenza-recupero-credenziali`) — e i due includono **lo stesso
> file**, `cards-reactive-03.html`, quindi la correzione è giusta per entrambi.
> `assistenza-recupero-credenziali` è scesa da Σ 394 a **362** senza toccarla.

Aggiunto alla page `Asset`, per cascata, `ico-generic-placeholder` (COMPONENT 64×64 dal
`@2x` del kit).

## 13. `infotabs`: mancava il pannello, e a xs manca la nav (20/08)

Blocco 4 a **472 · 524 · 532 · 538**, il kit al pixel. Σ **383,55 → 142,36**; base
536 578,0656, le altre 192 bande identiche alla cifra.

Due difetti, e il primo era invisibile all'altezza:

> **Il `.tab-content` non c'era affatto, e da sm il totale tornava lo stesso.** Figma teneva
> nella pillola la sola istanza di `tab/vertical` (la colonna dei tab, 382). Nel kit le due
> colonne stanno affiancate — `col-sm-4` nav e `col-sm-8` pannello, con
> `min-height: 240` sul pannello — quindi da sm **la nav è la più alta e il pannello non
> compare in nessun numero**. Mancava il contenuto, non l'altezza.

> **A xs le due colonne si scambiano il posto, non si impilano.** La nav è `hidden-xs` e
> rende **0**; al suo posto compare un `select` `visible-xs` alto 44 dentro un
> `.form-group.mt-0` con `padding-bottom: 24` — cioè 68 — e il pannello vale 294. Il
> blocco a xs è `68 + 294 = 362`, non `382`, ed è da lì che venivano i 20 px di troppo.

Mancava anche l'`h2` «Come attivarla» sopra i tab (36 · 44 · 44 · 50 con il suo
`margin-bottom: 8`, e un `mt-4` = 24 sulla colonna dei tab, che in Figma è l'`itemSpacing`
dello slot `Content` della pillola).

**Fatti del kit da non ri-derivare.** L'`ul.nav` ha `margin-right: -8`, quindi la colonna
`col-sm-4` misura `contenuto − 24` e la lista ne sborda di 8: nel modello a larghezza di
contenuto la nav è **282,66 · 227,11 · 207,33** (lg · md · sm) e il pannello è `FILL`.
`.select-cyan` è `#EEF0FF`, raggio 4, padding `2/16`, alto **44**, e compare **una volta
sola in tutto il kit** — paga l'override, non una famiglia.

## 14. L'hero: il `pt-3` che mancava, e quel che resta dentro l'advantage (20/08)

Blocco 0 (`content-abstract concept-a`) da **−48 / −52 / −16 / −16** a
**−32 / −36 / 0 / 0**: md e lg sono il kit al pixel. Σ **142,36 → 110,36**; base
536 642,0656, le altre 192 bande identiche alla cifra.

Il pezzo mancante era **il `pt-3` dell'`.abstract-advantage`** — `padding-top: 16`, cioè
`utility/spacing/3` — che a md e lg era l'unico difetto del blocco. Le altezze del kit
tornano alla cifra: `24 (margin-top dell'h1, che esce da .abstract) + 136 + 8 (margin-bottom
del sottotitolo) + 276 = 444`.

⚠ **Residuo misurato, a xs e sm**: dentro `.building-blocks/abstract-advantage` la variante
usata sotto md rende **`Voci` 176 + gap 16 + riga 102 = 294** dove il kit dà
**lista 192 + prezzo 134 = 326** (a sm: 152 + 16 + 102 = 270 contro 168 + 138 = 306). Sono
due cose insieme — la lista è corta di 16 e la riga prezzo/bottone di 32 — più un gap di 16
che nel kit non c'è, perché le celle Bootstrap si impilano senza distacco. È contenuto del
building block, non della pagina.

## §15 — blocco 1 (`avviso`) e blocco 0 (hero) chiusi (20/08)

`scheda-default` **132,06** (+26 / +34 / −54 / +18). Restano il blocco 9 (carosello
`cards-comparison-01` ×11) e i due blocchi campagna a +4,01 a xs.

### Il blocco 0 (hero, `content-abstract concept-a`) — 776 · 516 · 530,19 · 557, il kit al pixel

Tre correzioni, e la terza si vedeva a una banda sola:

- `paddingTop` di `abstract-advantage` legato a `utility/spacing/3` (il `pt-3` del kit):
  da sola chiude md e lg;
- property `has regular price` a `true` sull'istanza di
  `.building-blocks/advantage-detail-spec/contenitore`: accende il frame `discount-info`
  (32) e lo spec passa 102 → 134, la misura del kit;
- `discount-info.paddingTop = 8` da sm (`my-1 mt-sm-2`: margin-top 4 a xs, 8 da sm) →
  spec 138 a sm, e cadono gli ultimi 4px.

### Il blocco 1 (`avviso`) — 108 · 88 · 88 · 77,6 contro il kit 108 · 88 · 88 · 77,59

Fatti del kit da non ri-derivare (`.box-messages.box-messages-small`, `core.css:11399-11417`):
padding **`0.5rem 0.5rem 0.5rem 3.15rem`** = 8/8/8/**50,4**, `margin-bottom: 24`, `border: 0`,
fondo `#fff`, **`min-height: 3.35rem`** = 53,6 — ed è il minimo, non il contenuto, a fare
l'altezza a lg (il contenuto ne chiede 44). L'icona è **`position: absolute` a `top:10
left:10`** (`:11414`), quindi **non contribuisce all'altezza**: il padding-left di 50,4 è il
posto che le si fa. Il corpo è `.box-body fs-small pt-2` — **14/20**, con 8 di padding-top —
in tutte e due le occorrenze del kit (`scheda-default` e `posteid`), quindi è della famiglia,
non della pagina.

Figma sbagliava quattro cose insieme e le prime tre si annullavano a metà: l'icona **in
flusso** (che a lg imponeva 32 dove il kit ne mette 0), il corpo a **16/24** invece di 14/20,
il `pt-2` assente e nessun `min-height`. Corretto sul **main** (4 varianti, `2230:23164`):
padding 8/8/8/50,4 · `minHeight` 53,6 · `Icon` in `layoutPositioning: 'ABSOLUTE'` a (10,10)
con vincoli MIN/MIN · `paddingTop: 8` su `Txt + CTA` · stile `body/small/regular`.

> **Un modello che mette in flusso ciò che il CSS mette fuori flusso sbaglia l'altezza solo
> dove il contenuto è corto.** Con tre righe di testo (xs) l'icona da 32 non è il massimo e
> non si vede; con una riga (lg) comanda lei, e il difetto vale 8px. La firma è che l'errore
> **cresce quando il contenuto si accorcia** — l'opposto di quello che si va a cercare.

> **Il `margin-bottom` del blocco e il `.row-fix` si annullano, quindi il `paddingBottom` è
> quello del BOX.** Il blocco portava 16 · 24 · 32 · 32 (il proprio margine) e il conto non
> tornava a nessuna banda; il valore giusto è **24 su tutte e quattro** — il `mb-4` della
> `.box-advice` — perché `.row-fix` porta esattamente `−(margine del blocco)`. Legato a
> `utility/spacing/4`. A md e lg il difetto era **negativo** (il blocco è 8px più corto del
> suo contenuto): una sovrapposizione, non uno spazio.

Il testo era ancora quello di default della main («Messaggio, con bottone, utilizzando
col-xs-12…»): sostituito con quello del kit, col primo pezzo sottolineato e `#0047BB` —
ed è **il numero di righe** (3 · 2 · 2 · 1) a chiudere le quattro bande, non l'altezza.

## §16 — il blocco 9 (11 card comparison): il morsetto, e il main che nessuno guardava (20/08)

`scheda-default` **Σ 132 → 20** (+14 / −2 / −2 / −2). Le altre 192 bande ferme alla cifra.

> **La card non era alta 855: era LARGA 272 con un morsetto.** `minWidth`/`maxWidth = 274` su
> tutte e 44 le istanze, e `overriddenFields` non li elenca — la card *sembrava* congelata in
> altezza mentre in realtà huggava al testo di una larghezza sbagliata. Il kit dà alla card la
> larghezza della **slide** (321 · 348 · 298 · 364), che è anche la larghezza del `slick-track`
> in Figma: il numero giusto era già lì accanto, nel fratello. Tolto il morsetto
> (`c.maxWidth = null` — si scrive, perché il contenuto è **autorato di pagina**) e messa la
> larghezza della traccia, il difetto è cambiato natura: da «altezza sbagliata» a «contenuto
> mancante», che è tutt'altro lavoro.

Fatti del kit da non ri-derivare (`cards-comparison-01.html`, misurati su 4 larghezze):
card = **2 (bordo) + 195 (picture) + panel-wrap**, con `panel-wrap` padding **16 a xs, 24 da sm**
(`component/card/default/panel-padding`, esisteva e non era legato); `heading` = h3 30 + mb 8 +
p (48·48·72·48) + mb 8 = **94 · 94 · 118 · 94**; `.list-check` **5 voci**, 184 a tutte le bande
(la prima va a capo: 56 + 32×4); **un solo bottone**, `.btn.btn-responsive.btn-primary`
(36 a xs·sm, 52 da md); `.panel-body > .row` = **490 · 466 · 530 · 482**.

Correzioni sulla main `Card/comparison/default` (389:2257), condivisa con `a02`:
padding legato al token per modo · `heading` gap 8 → **0** (il kit ha *un* margine, non due) ·
i testi del kit al posto dei Lorem ipsum · `responsive=true` sul `button-group` · secondo
bottone spento.

> **Un `resetOverrides()` su un'istanza annidata può essere la correzione, non la scorciatoia.**
> La `List/Default` dentro ogni card portava **2 voci col `meta` acceso** che nessuno aveva
> chiesto: erano override d'istanza che scavalcavano lo slot della main. Resettandoli entrano le
> 5 voci del kit e la lista esce **184**, cioè la `ul` del kit al pixel. Il segnale che l'ha
> nominato è che gli id dei figli ereditati **non corrispondevano** a quelli dello slot della
> main — due popolazioni diverse dietro la stessa apparenza.

> **La stessa correzione sulla main arriva a una banda e non alle altre.** Il secondo bottone
> spento sulla main è arrivato alle card di `xs` e `sm` e **non** a quelle di `md` e `lg`, che lo
> tenevano acceso per override: a md valeva **+52** (il gruppo andava a capo). *Dopo una
> correzione sulla main, la verifica non è «l'ho scritta»: è leggere tutte e quattro le bande.*

**Residuo dichiarato**: **−2 a sm · md · lg** e **+6 a xs** sulla card (`content` 638/622/710/638
contro 632/624/712/640), più i **+4,01 ×2** dei due blocchi campagna a xs — che sono il
`margin-bottom: 4` della `.slick-list` di ogni carosello, portato dal nodo `panel` della main
`banner-campagna`, condivisa con `landing` e `premium` (chiuse): va corretto misurando anche
quelle.

⚠ **`a02` non si è mossa di un pixel** pur condividendo `cards-comparison-01`: le sue card sono
modellate in un altro modo. È la prima verifica del nuovo ordine per grappolo, e dice che la
parentela *del kit* non implica la parentela *in Figma* — il grappolo indica dove guardare, non
cosa è già condiviso.

## §17 — chiuso il residuo dei due blocchi campagna (20/08)

**Σ 20 → 12** (`+6 / −2 / −2 / −2`). I `+4,01 ×2` che il §16 lasciava aperti — «il
`margin-bottom: 4` della `.slick-list` di ogni carosello, portato dal nodo `panel` della main
`banner-campagna`, condivisa con `landing` e `premium` (chiuse): va corretto misurando anche
quelle» — sono chiusi, e le due gemelle sono andate a **Σ 0** invece di muoversi in male.
Misura e correzione in [`schermata-landing.md`](schermata-landing.md), sezione del 20/08.

`scheda-default` usa `-00` + `-02` (senza carosello) + `-01` (con): due istanze × 4 = gli 8px
esatti. **Resta solo il residuo della card comparison**: `content` 638/622/710/638 contro
632/624/712/640 del kit, cioè `+6 / −2 / −2 / −2` — ed è l'unico difetto della schermata.

## §18 — la card comparison a delta 0, e quattro difetti che nessuna altezza vedeva (20/08)

**Σ 12 → 0,06**: `16253,98 · 11083,69 · 10611,78 · 10557,60` contro
`16253,94 · 11083,69 · 10611,78 · 10557,59`. La card è a **delta 0 su tutte e quattro le
bande**, pezzo per pezzo — `card`, `content`, `row`, `heading` — e tutte e 11 sono identiche.

### Il residuo era in due punti, e la scomposizione li ha separati

Kit `panel-wrap` **632 · 624 · 712 · 640** = `padding (16/24) + heading (94·94·118·94) + 16 +
panel-body (490·466·530·482) + padding`. In Figma `heading`, padding e gap 16 erano **esatti**:
tutto il difetto stava nel `row`, ed era **due difetti indipendenti**.

| | Figma prima | kit | causa |
|---|---|---|---|
| `cards-content` | 392 · 368 · 416 · 368 | 394 · 370 · 418 · 370 | l'`offer-box` |
| regione bottone + nota **a xs** | 104 | 96 | il `paddingBottom` del `button-group` |

**1 · L'`offer-box` era 64 e 64 dove il kit dà 56 e 66.** `.offer-box` dichiara
`line-height: 20px` (`core.css:11576`) e vale per tutto il suo contenuto; le due righe di
`previous-offer` sono 16/20 (box `8+40+8 = 56`) e in `offer-value` solo la **prima** è 24/30
(`.offer-box.offer-value span`, `:11618`), la seconda è 16/20 (box `8+30+20+8 = 66`). Figma
portava `component/pricing/discount` (16/**24**) e `body/medium/regular` (16/**24**), e i due
main erano per giunta **`primaryAxisSizingMode: FIXED` a 64** — cioè `type=offer` conteneva 70
di contenuto in una scatola da 64.

> **Le due scatole sono diverse apposta, e il contenitore lo sapeva già.** Nel kit i due
> inline-block stanno su una line box di **74** con il più basso centrato (`dy = 5`, misurato):
> in Figma `counterAxisAlignItems: CENTER` + `paddingBottom: 8` sul frame `offer-boxes` davano
> **già** 74 e dy 5 — appena i due atomi hanno preso l'altezza giusta, il contenitore è uscito
> esatto senza toccarlo. *Un modello giusto con gli ingredienti sbagliati non si vede finché
> non correggi gli ingredienti.*

> **Non si correggeva `component/pricing/discount`: ha 67 consumatori e un'altra ancora** — è
> il `.price-detail` di `.building-blocks/advantage-detail-spec`. Creato
> `component/pricing/offer-box/line` (16/20) con la variabile
> `component/pricing/offer-box/line-height` = 20, perché l'accoppiata 16/20 **non ha un nome
> nella scala semantica** e legare il primitivo salterebbe un tier. È la stessa forma di
> `cart/title/line-height`.

**2 · A xs il `margin-bottom` del `.btn-container` è inghiottito dal `mt-3` che segue.** In CSS
i due margini adiacenti collassano al **massimo** (`max(8, 16) = 16`); in auto-layout si
sommerebbero (`8 + gap 8 + paddingTop 8 = 24`). Il `paddingBottom` del `button-group` era
legato a `component/button/group/margin` (8 a xs): **scollegato e messo a 0**, con la ragione
nel nome del nodo. È la regola già scritta per `my-3` sul `.btn-container`, vista dall'altro
lato.

### E poi quattro difetti a delta di altezza ZERO

Il cancello delle 200 altezze è rimasto **identico alla cifra** mentre si chiudevano:

1. **Il carosello mostrava UNA card dove il kit ne mostra tre.** Il frame `slick-track`
   ritagliava alla larghezza di **una card** (364 a lg). Nel kit a ritagliare è la
   `.slick-list`, che è larga **contenuto + 36** — `margin: -8px -6px` (`core.css:12694`) su una
   `.row` che porta già −12 di gutter. Creato
   `component/carousel/h-scroll/viewport-width` (408 · 738 · 958 · 1158 = contenuto + 18, il
   solo bordo che conta perché a sinistra la traccia comincia dove comincia il contenuto).
   Card visibili dopo: **1 · 2 · 3 · 3**, il kit. ⚠ A **md** i 18 px sono ciò che fa entrare la
   **terza** card (686 + 298 = 984 < 1000): con un ritaglio alla sola larghezza di contenuto se
   ne vedrebbero due.
2. **L'immagine era di un altro asset.** Il kit dà
   `postepay/cards-comparison.jpg` (743×195, fondo giallo); Figma un segnaposto grigio con
   sopra il rettangolo della focus area, che **aveva uno stroke** e quindi disegnava. Asset
   caricato e aggiunto alla page `Asset` come `postepay/cards-comparison` (la cartella fa parte
   dell'identità), poi applicato alla main **e alle 44 istanze**, che lo sovrascrivevano tutte.
3. **`ut lorem` al posto di `al mese`**, e **`+ Button` al posto di `Button label`** — dove il
   kit non ha nessuna icona. ⚠ Le istanze di **md e lg** tenevano l'etichetta vecchia per
   override: la correzione sulla main è arrivata a xs e sm e non a loro. *Dopo una correzione
   sulla main, la verifica è leggere tutte e quattro le bande* — seconda volta su questa stessa
   card.
4. **Il `previous-offer` non era barrato.** Nel kit è un `<del>`, quindi `line-through` di
   default su tutte e due le righe.

### ⚠ Aperto su questo blocco, con le misure già fatte

Mancano **frecce e puntini** del carosello. Misurati dal DOM, relativi alla cima del blocco:

| | heading dy | prev dy | list dy | card dy | dots dy | blocco h |
|---|---|---|---|---|---|---|
| xs | 45 | 44 | 97 | 105 | 957 | 1038 |
| sm | 45 | 44 | 97 | 105 | 949 | 1030 |
| md | 45 | 52 | 105 | 113 | 1045 | 1126 |
| lg | 45 | 48 | 111 | 119 | 979 | 1060 |

Frecce **36×36 con gap 8**, e il bordo destro della seconda cade a `fine contenuto − 12`
(quindi `prev.x = fine contenuto − 92`, verificato alle quattro bande). Puntini: fascia alta
**24**, bottone **13,19** alto, **28** largo per la pagina corrente e **16** per le altre, gap
**16**, centrati sulla riga; il numero è il numero di **pagine** del carosello — **11 · 6 · 4 ·
4**. La fascia dei puntini sta a **23 px sotto il fondo della card, costante alle quattro
bande**. Vanno messi in `layoutPositioning: 'ABSOLUTE'`, perché il blocco è già a delta 0.

Restano inoltre da guardare, sul lato visivo, gli **altri diciotto blocchi** della schermata: il
diff a blocchi 8×8 sta a **19,65 / 17,4 / 16,1 / 14,6 %** e la sola regione già nominata è il
prezzo dell'advantage (contenuto segnaposto: «Advantage / 7,00 € / Lorem ipsum dolet» dove il
kit dà «A partire da / 250 mila€ / fino al 31/12/2016», e «Acquista online» invece di
«Spedisci online»).

## §19 — il cancello visivo: sei difetti, e le altezze non si sono mosse (20/08)

Diff a blocchi 8×8 **19,65 / 17,4 / 16,1 / 14,6 % → 16,56 / 11,18 / 10,19 / 8,96 %**: da sm in
su è **sotto la soglia del 12 %**. Le 200 altezze **identiche alla cifra** a ogni passo — nessuno
dei sei difetti sotto muoveva un pixel.

### 1 · Frecce e puntini del carosello comparison

Costruiti con le misure del §18: `.atoms/carousel-arrows` variante **`active=next`** (la prima
slide è attiva, quindi `prev` è disabilitata) `ABSOLUTE` nella riga del titolo a
`x = larghezza contenuto − 92` e `y = −1 · −1 · +7 · +3`; `.atoms/carousel-dots` `ABSOLUTE`
nella `col-sm-12` a `y = altezza card + 23`, largo quanto il contenuto, con **11 · 6 · 4 · 4**
puntini (il numero di **pagine**, non di card). Verificato: il primo puntino cade a `x` 508 · 552
· 584 dal bordo del contenuto, cioè il kit al pixel.

> **Un selettore per nome misura l'oggetto sbagliato anche DENTRO una pagina sola.** La prima
> verifica cercava `carousel-dots` camminando il frame e riportava «2 puntini» su tutte e quattro
> le bande: aveva trovato i puntini di **un altro carosello** della stessa pagina, perché la
> ricorsione assegnava senza fermarsi. È la regola già scritta per le pagine diverse, in forma
> più stretta — e la firma era che il numero era lo **stesso a tutte e quattro le bande**, dove
> il kit ne chiede quattro diversi.

### 2 · Il prezzo dell'advantage: contenuto e colore

Il kit (`scheda-default.shtml:105-140`) dà `price-info` **«A partire da»**, `price-detail`
**250 · mila · €**, `previous-offer` **8,99€** barrato, `price-subinfo`
**«fino al 31/12/2016»**, bottone **«Spedisci online»**. Figma portava «Advantage / 7,00 € /
Lorem ipsum dolet / Acquista online».

E il `<p class="price-detail **text-emphasis**">` è **blu**: l'asse `color` del set esisteva già
e le quattro istanze stavano su `default`. Portate su **`accent`**, che colora esattamente
`Units`/`Cents`/`Currency` (#0047BB) e lascia scuri `Info`/`Discount`/`Subinfo` — cioè il
`.text-emphasis` del kit. I sei testi hanno attraversato il cambio di variante **senza perdersi**
(verificato prima e dopo): i nomi dei nodi delle due varianti erano già stati allineati.

### 3 · L'immagine della prima `pill-showcase`

`pills-light-showcase-left.html` dà `pills-showcase-01b` a xs e `01a` da sm; Figma ne portava
un'altra su tutte e quattro le bande. Le due schede erano **già nella page `Asset`**: solo uno
scambio di `imageHash`.

### 4 · Il link e il grassetto della seconda `pill-showcase`

`pills-light-showcase-right.html` ha, dentro il `<p>`, un `<a>` (**#0047BB, sottolineato**, peso
400) e uno `<strong>` (**peso 700**, colore invariato) — misurati dal DOM. In Figma il paragrafo
era un unico segmento Regular. Applicati come **range**: `setRangeTextDecoration` +
`setRangeFills` con una vernice **ri-legata a `color/interaction/default/label/enabled`**
(costruita con `setBoundVariableForPaint`, perché `setRangeBoundVariable` non accetta `fills`), e
`setRangeFontName` per il grassetto. Altezza invariata alle quattro bande.

### 5 · La macchia gialla dell'illustrazione — un override, non un asset sbagliato

Le quattro `Card/reactive/icon` rendevano `ico-cloud-lettera` con una **macchia gialla**
(`#EEDC00`) dove l'SVG del kit ha `#F2F8FF`. L'asset era giusto: campionando la **main** nella
page `Asset` i colori coincidono con l'SVG uno per uno, e nel file non c'è **nessun giallo**. A
mentire erano le **16 istanze**, che portavano un `fills` sovrascritto e **legato a
`color/feedback/background/accent`** — il residuo di quando lì stava un segnaposto. Chiuso con
`resetOverrides()` sulla singola istanza dell'illustrazione (mai sul genitore).

> **La prova che discrimina non è guardare l'illustrazione: è guardare la MAIN e l'istanza
> separatamente.** Un asset con un colore sbagliato e un'istanza che lo sovrascrive rendono
> identici; solo il confronto fra i due dice quale dei due riparare, e qui la main non andava
> toccata.

### ⚠ Regioni ancora accese, per il prossimo giro

| banda | regione | blocchi | che cos'è |
|---|---|---|---|
| lg | `y 3672..4143` | 2360 | il `<p>` della seconda showcase: picco sceso da 239 a **100,8** dopo link e grassetto — resta da capire se è andata a capo diversa o solo antialiasing |
| lg | `y 5720..5783` · `7736..7783` · `9600..9751` | 599 · 497 · 467 | i `.btn-container` (picco 167-169): scostamento piccolo e costante, da misurare per colonne d'inchiostro |
| lg | `y 368..503` | 454 | la testata dell'abstract |
| xs | `y 5192..5471` · `4576..4839` | 575 · 418 | le due `pill-showcase` a xs |

## §20 — l'allineamento dei bottoni, e il bordo che nessuno aveva cablato (20/08)

Secondo giro del cancello visivo: **16,56 / 11,18 / 10,19 / 8,96 % → 15,80 / 10,63 / 9,73 /
8,47 %**, con le **200 altezze invariate** (delta −0,0002, il rumore dei float).

### 1 · I bottoni erano allineati a sinistra dove il kit li centra

Il campionamento delle colonne d'inchiostro l'ha nominato con una firma che non lascia
scampo: **uno scarto costante dentro la riga** — −86 su tutte e tre le card comparison, −72
su tutte e quattro le reactive. E i due numeri sono l'aritmetica del centraggio:
`(314 − 142)/2 = 86` e `(267 − 123)/2 = 72`.

> **In `button-group/default` l'allineamento del gruppo è INERTE, e il pannello mostra un
> valore che non governa niente.** Il gruppo dichiara `primaryAxisAlignItems: CENTER`, ma lo
> SLOT `Bottoni` è `MIN` **e `FILL`**: riempie il gruppo, quindi è lui a decidere, e ogni
> bottone `inline` del file rende **a sinistra**. È la firma peggiore — chi legge il
> componente crede che sia già centrato.

**Il carrier vero è lo slot, e si scrive sull'istanza** (verificato con un esperimento:
scritto `CENTER`, riletto in call pulita, ha tenuto). Corretto sulle **main** che lo devono
centrare per contratto del kit: `Card/comparison/default` (`btn-container-center` nel markup)
e le due varianti di `Card/reactive/icon` (`mode-center` → `text-align: center` sul
`.panel-cards`, e il `.btn` è un inline-block).

> **La misura che ha impedito la correzione sbagliata.** La tentazione era portare lo slot a
> `HUG` sulla main di `button-group/default`, così che l'allineamento del gruppo tornasse a
> governare — una riparazione di modello, su **685 istanze**. Nuovo strumento
> `tools/gate/sonda_btn_align.mjs` (50 pagine × 4 bande, confronto fra il centro del bottone
> e il centro del suo `.btn-container`): **453 contenitori, 294 a sinistra a tutte e quattro
> le bande e 92 centrati**, più 67 misti. Nel kit l'allineamento **non è del componente**: è
> il `text-align` ereditato, cioè lo decide il consumatore. Quindi la resa attuale — tutti a
> sinistra — è *accidentalmente giusta per la maggioranza*, e una riparazione in blocco
> avrebbe mosso 92 casi giusti insieme a quelli sbagliati. Voce di sistema aperta, non
> eseguita al buio.

### 2 · Il `border-md-left` dell'advantage-detail-spec: una property orfana e un morsetto

Il kit dà a `.advantage-detail-spec` (hero di `scheda-default`)
`py-1 ps-md-4 border-md-left`: **1px `#C6C6C9` a sinistra e 24 di padding, solo da md**.
Misurato: la scatola rende `12/183` · `24/193` · `416,88/163,44` · `549,66/202,33`, e il
bordo compare **solo a md e lg**.

In Figma la scatola era già esatta a tutte e quattro le bande, il `paddingLeft: 24` c'era —
e il bordo **non si vedeva**:

> **`has border` è una property ORFANA: nessun nodo la referenzia.** Il nodo `border` esiste,
> ha lo stroke giusto (`#C6C6C9`) ed è `visible: false` a mano. La property è per giunta
> `defaultValue: true`, quindi cablarla accenderebbe un bordo su **ogni** istanza della
> famiglia — e nel kit 21 occorrenze su 36 il bordo non ce l'hanno. Cablarla è un giro di
> famiglia, non una riga: **aperto e nominato, non eseguito**.

> **E il nodo `border` è il morsetto già documentato per `a01`: largo 32 con
> `minWidth = maxWidth = 32`.** Accendendolo, la card è passata da 138 a **162** a md — il
> testo andava a capo. La forma giusta è quella già scritta in questo progetto: **il bordo
> non è un fratello, è una proprietà del box che porta il padding** — `stroke` sul lato,
> `INSIDE`, `strokesIncludedInLayout: true`, sul nodo `content`. Con quella, la scatola torna
> `183 · 193 · 163,4 · 202,3` contro `183 · 193 · 163,44 · 202,33` del kit.

Creata **`utility/border/color`** (alias di `color/gray/80` = #C6C6C9) nella collection
`Semantic`, con l'ancora delle utility `border-*`.

> **L'unica variabile #C6C6C9 con un nome da bordo era `color/interaction/control/border/disabled`.**
> Valore giusto, **ruolo sbagliato**: è il contorno di un controllo spento, non un filetto
> divisorio. Legarci il bordo sarebbe stato il difetto che nessun censimento sui valori
> trova. ⚠ La variabile era nata in `Responsive` (dove vivono le `utility/spacing/*`, che
> però sono rampe per modo): un colore costante non ha asse di breakpoint, e sta in
> `Semantic`.

### ⚠ Regioni ancora accese

| banda | regione | blocchi | che cos'è |
|---|---|---|---|
| lg · sm | `3672..4143` · `3576..4151` | 2360 · 2146 | il `<p>` della seconda pill-showcase: picco 239 → **100,8**, resta l'andata a capo |
| lg | `9600..9751` | 467 | la pillola «Aiutaci a migliorare»: il bottone è **46px più in basso** che nel kit. Misure del kit già fatte (`cards-bg-01`: heading dy 25 h 36, body dy 69, `h3` `mt-2 mt-sm-4`, footer dy 195 h 44, `panel-wrap` padding `24/24/160/24`) |
| lg | `368..503` | 454 | il blocco prezzo: il bordo ora c'è, resta **1px di scarto verticale** sulle righe della lista |
| xs | `5192..5471` · `4576..4839` | 575 · 418 | le due `pill-showcase` a xs |

---

## §21 — Il cancello visivo, secondo giro: sette difetti, zero pixel (20/08)

Diff a blocchi 8×8: **lg 8,47 % → 8,07 %**, **xs 15,50 % → 13,94 %**. Le **200 altezze
identiche alla cifra a ogni passo** (`544.762,8527` prima e dopo), quindi nessuno dei
difetti sotto era visibile a un cancello numerico.

### 1. Il contenuto della card era ancorato in FONDO

`Card/bg/stretch` aveva `primaryAxisAlignItems: MAX` su tutte e due le varianti: quando
l'equalizzazione stira la card (`col-sm-5` FILL) lo slack andava **sopra** il contenuto,
e tutto scendeva di 46px a scatola invariata. Il kit non lascia margine — il `.panel-wrap`
è un blocco normale, quindi il contenuto sta in cima e lo slack in fondo, dove il
`padding-bottom: 160` tiene lo sfondo. Portato a `MIN`, e il `wrap` a `V:FILL` sulle
istanze (la `min-height` che l'equalizzazione JS scrive sul `.obj-wrap`) — **non sulla
main**, dove la card hugga e il cappio `FILL dentro HUG` congelerebbe l'altezza.

Dopo: heading `9491,6`, body `9535,6`, `h3` `9559,6`, footer `9661,6`, bottone `9669,6` —
il kit al centesimo a tutte e quattro le bande.

> **Un'illustrazione ancorata `MAX` non tradisce il difetto: si sposta col contenitore.**
> Avevo letto «l'illustrazione si è mossa con il testo, quindi è nel flusso»: era già
> `ABSOLUTE` con vincolo `MAX`, e a muoversi era il **wrap** intero. La prova che
> discrimina non è guardare chi si muove, è leggere `layoutPositioning`.

Corretto per strada l'inset dell'illustrazione sulla variante `sm`, che portava i valori di
`xs` (8/16 invece di 24/24): il kit dà `background-position: right 24px bottom 24px` da sm
in su e `right 8px bottom 16px` a xs (`core.css:9299`, `:13327`).

### 2. `ico-cloud-scrivi`, terzo gradino della cascata

Il fondo della card dipingeva **un'altra illustrazione della library** (persona con matita
grigia, ombra a terra, niente nuvola) dove il kit ha `ico-cloud-scrivi@2x.png` — nuvola
`#F2F8FF`, matita gialla con punta blu, maglia beige. Cercato in library: **non c'è**.
Cercato nella page `Asset`: non c'era. Aggiunto lì come COMPONENT **200×120** (la misura di
`background-size: 200px` sul naturale 400×240), `scaleMode: FIT`, accanto ai gemelli
`ico-cloud-online`, `-consulente`, `-ufficio-postale` già presenti.

### 3. L'illustrazione «Partecipa al sondaggio» era il PT dell'ufficio postale

Quattro nodi (uno per banda) dipingevano `ico-cloud-ufficio-postale` dove il markup dice
`ico-cloud-online`. Corretto scambiando l'`imageHash`. ⚠ I portatori sono **FRAME con un
fill immagine**, non istanze del catalogo: è una convenzione di tutto il file
(`img.img-responsive m-auto`), e convertirla è un lavoro di sistema, non di questa
schermata.

### 4. Il `box-message` modellava un `display:flex` che il kit ha commentato via

Il kit dichiara `display:flex` su `.box-messages-small` e `align-items:center` sul
`.box-body` **dentro un commento** (`core.css:11332-11341`): il contenitore è un blocco con
`padding: .5rem .5rem .5rem 3.15rem` e `min-height: 3.35rem` (`:11399`), e l'icona è
**assoluta** a `top:10 left:10` (`:11414`). In Figma l'icona era già assoluta, ma il
contenitore aveva `counterAxisAlignItems: CENTER`: con l'icona da 32 e il corpo da 28 il
testo scendeva di `(32−28)/2 = 2` … in realtà di **4,8**, perché il centraggio si calcola
sull'altezza del contenitore (53,6 − 16 = 37,6). Portato a `MIN` sulle 4 varianti del set.

### 5. Le sottolineature: Figma le disegna 2px più in basso del browser

**Indicazione dell'utente: in Figma la posizione della sottolineatura è regolabile.** Lo è,
e la differenza è sistematica: `textDecorationOffset: AUTO` rende **≈0,21em sotto la
baseline**, Chromium ≈0,07em. Su Inter 14 sono **2px**, e a scatola invariata nessun
cancello di altezza li vede.

| dove | corpo | prima | dopo | reso |
|---|---|---|---|---|
| `box-message` (link) | 14/20 | AUTO | **1 px** | kit 697, Figma 697 ✓ |
| `p` di `Card/comparison` | 18/26 | AUTO | **0,3 px** | kit 3720, Figma 3720 ✓ |
| `p` di `Card/comparison` | 16/24 | AUTO | 0,6 px | xs/sm/md |
| `.atom/breadcrumbs-item` | 14/24 | 10,6 **%** | **1 px** | 208 nodi su 50 pagine |

> **Il valore in PERCENT faceva cadere la linea a metà pixel.** 10,6 % di 14 = 1,484: la
> sottolineatura usciva a y 167,5 e Figma la spalmava su **due righe grigie** invece di una
> nera. Il kit disegna un 1px netto. La calibrazione fine (0,3 a 18px, 0,6 a 16px, 1 a
> 14px) non segue l'em: segue **dove cade la baseline del nodo**, e si misura sul render.

> **La regione che avevo classificato «antialiasing di testo» conteneva proprio questo.**
> §19 dava il `<p>` a lg y 3673,59 h 208 contro 3673,60 h 208 e concludeva «rasterizzazione
> pura»: la scatola era esatta e dentro c'era un link con la sottolineatura 3,3px più in
> basso. *Una banda sottile di differenza sotto una riga di testo somiglia
> all'antialiasing, e non lo è.*

> **Le istanze portano un override di RANGE che la main non scavalca.** Corretta la main del
> breadcrumb, le 208 istanze restavano a 10,6 %: il range style viaggia con i `characters`
> sovrascritti. Riscritte con quattro passate a taglio interlacciato (`PARTE = [quale,
> quante]`) più due di rastrello; ogni passata perde qualche nodo perché **scrivere dentro
> un'istanza annidata rigenera gli id dei fratelli**, quindi la passata è idempotente e si
> ripete finché `visti = 0`. Verifica in call pulita: **0 residui, 111 a 1px** sulla metà
> campionata.

### 6. Gli allineamenti: la classe non basta, si misura il reso

Il kit allinea i `.btn` col `text-align` **ereditato**, non con una proprietà del
componente: `btn-container clearfix` a y 3921 e `btn-container mt-2` a 5102 sono **centrati**
perché stanno dentro `.box-editable-area.text-center`. Una passata fatta sui nomi di classe
li avrebbe mancati tutti e due. La mappa giusta è quella misurata dal DOM
(`tools/gate/sonda_btn_align.mjs` per la classificazione, una sonda `y → text-align` per la
posa).

Corretti a xs: **10 titoli** (`.main-pills h2` è `center` a xs e `start` da sm — tranne le
tre `.area-heading`), **6 `box-editable-area`** (`text-center text-sm-left`), **2
`content-heading`** su tutte e quattro le bande (`Vantaggi` è `center` sempre, `Scegli
l'opzione` `text-left text-sm-center`), e **un `btn-container` largo 209 dentro una colonna
da 356**, che non era un problema di allineamento ma di scatola.

> **Il carrier dell'allineamento è lo SLOT, e a volte non è l'allineamento.** Su 80 gruppi,
> 76 avevano già lo slot a `CENTER` e rendevano comunque a sinistra: a spostare il bottone
> era la **larghezza FIXED del contenitore**. Prima di scrivere un allineamento, confronta
> la scatola.

### ⚠ Regioni ancora accese (aggiornate)

| banda | regione | somma | che cos'è |
|---|---|---|---|
| xs | `5200..5472` | 26015 | la foto `cards-comparison`: **ritaglio/scala diversi** |
| xs | `4616..4832` · `4688..4776` | 13210 · 13721 | il mockup del telefono: stessa classe |
| lg | `4296..4368` · `4448..4520` | 23734 · 21666 | due paragrafi **interi spostati di 1px a sinistra** |
| lg | `3744..4024` | 7408 | la foto, di nuovo |
| xs | `11056..11104` | 6827 | il bottone «Button label», ~2px più in basso |

### §21-bis — Secondo tempo: la scatola, non l'allineamento

- **Le due `pill-showcase` a xs**: l'immagine 743×285 era ancorata in **fondo** al wrap
  (`y = −10`, vincolo `MAX`) su tutte e sei le varianti `preview=mobile`; il kit la ancora
  in **cima** e ne taglia i 10px sotto (`core.css:13402`, `top: 0`; wrap `height: 275`,
  `:13397`). A xs la regola è incondizionata, quindi l'asse `focus` **non morde**.
- **I bottoni erano 8px più in alto** in dodici gruppi (4 a xs, 4+4+4 a sm/md/lg): il
  `paddingTop` del gruppo portava solo gli 8 del `.btn` e non l'`mt-2`/`mt-3` del
  consumatore. Corretto **calcolando il padding dalla y del `.btn` misurata nel kit** e
  togliendo altrettanto al `paddingBottom`, così l'altezza del gruppo non cambia: `8/8 →
  16/0` e `8/16 → 16/8`, h invariata a 52 e 60.
- **Il `.panel` di Bootstrap ha `border: 1px solid transparent` su QUATTRO lati.** Il kit
  colora solo il fondo (`core.css:10670`, `#C6C6C9`) e lascia gli altri tre trasparenti, ma
  tutti e quattro occupano scatola: `.panel` 896 di fuori, `.panel-body` **894 a x+1**. In
  Figma il sopra era modellato come `paddingTop: 1` e i lati mancavano — due paragrafi
  interi resi 1px a sinistra e 2px più larghi. Aggiunto `paddingLeft/Right: 1` alle 5
  varianti di `.building-blocks/accordion/item` (**198 istanze**): **200 altezze ferme**,
  nessun testo è andato a capo diversamente.
- **Lo spazio doppio dopo lo `</strong>`**: nel sorgente del kit ci sono due spazi, e
  **l'HTML li collassa**. Figma li rendeva entrambi. Tolti su quattro bande.

Diff a blocchi dopo il secondo tempo: **lg 8,47 % → 7,81 %**, **xs 15,50 % → 12,86 %**,
200 altezze a `544.762,8525` (il float della base) a ogni passo.

⚠ **Regioni ancora accese**: la foto `cards-comparison` (lg `3744..4024`, xs `5200..5472`)
— ritaglio/scala diversi, da confrontare con la focus area di `ASSET-GRAFICI.md`; e una
manciata di righe di testo sotto 6000 di somma.

### §21-ter — L'asse `focus` è `mode-img-*`, e un JPG che il kit stira

**Diff a blocchi: lg 8,47 % → 7,59 %, xs 15,50 % → 12,46 %.** 200 altezze a
`544.762,8525` a ogni passo.

> **L'asse `focus` di `.atom/pill-showcase/image` non è la focus area del documento asset:
> è `mode-img-{top,middle,bottom}` del kit** (`core.css:3312-3324`). Da **768** in su la
> classe sul `.main-pills` decide se l'immagine si ancora in alto, al centro o in basso
> dentro un `.picture-wrap` più corto di lei; sotto 768 le tre regole **non esistono**
> (`min-width: 768`) e vale il `top: 0` di `:13402`, quindi a xs l'asse è inerte. Su
> `scheda-default` la prima pillola è `mode-img-bottom` e la seconda `mode-img-top`, e le
> due istanze Figma erano già `focus=bottom` e `focus=top`: il modello era giusto e senza
> ancora scritta. Ora l'ancora c'è.

> **Un JPG che il kit stira di 2px non è un ritaglio diverso: è una scatola diversa.**
> `pills-showcase-02a.jpg` è nativamente **308×650**; `img { width: 310px }`
> (`core.css:9630`) lo porta a **310 × 654,22**. Figma lo teneva al naturale, e sull'intera
> foto ogni pixel era spostato — picco 67 su 280×256, cioè abbastanza da vedersi e troppo
> poco da sospettare un errore di modello. Il gemello `01a` è nativamente 310×650 e infatti
> combaciava. *Quando due asset della stessa famiglia si comportano diversamente, guarda le
> dimensioni native prima del CSS.*

Dopo: le **otto scatole** (wrap e immagine, due pillole × quattro bande) combaciano col kit
al centesimo. Le regioni rimaste sono tutte righe di testo sotto 6400 di somma.
