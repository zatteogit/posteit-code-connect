# `serv-online-spedizioni` — Σ 1225,92 → 0 (20/08)

Ventinovesima schermata chiusa, e la gemella di `serv-online-pagamenti`: **4220,0947 · 3062 ·
3103 · 3021** contro il kit **4220,0781 · 3062 · 3103 · 3021**. Cinque blocchi su cinque a
delta 0. Diff a blocchi 8×8 a xs **17,82 % → 13,59 %**.

## La ricetta della gemella si applica quasi tutta, e questo è il dato

Il blocco 4 (`accordion`) aveva **lo stesso profilo esatto** di quello di
`serv-online-pagamenti` prima delle correzioni — **+2 / +34 / −6 / +24** — e le stesse quattro
cause: la colonna larga «riga meno col-1» invece del push, l'h2 su `heading/large`, i due
margini mancanti (8 dell'h2 e 20 della `.panel-group`), e dentro il pannello aperto il gap 16
invece di 8 e il `paddingBottom` 40 invece di 24. Applicata la stessa passata: **970 · 770 ·
770 · 728**, il kit al pixel, in una chiamata sola.

> **Quando due schermate condividono un include, il profilo del delta è la firma di quel
> pezzo, non della pagina.** Riconoscerla vale un giro intero: qui la diagnosi era già scritta
> e il lavoro è stato solo eseguire.

## Il blocco 0: il `<p>` c'era, ma a sm c'era un pezzo di un'altra pagina

Nello slot `Advantage` a sm, al posto del `<p>`, stava un'**istanza di
`.building-blocks/abstract-advantage template=elenco`** — un blocco che questa pagina non ha.
Alle altre tre bande il `<p>` c'era, con lo stesso difetto di stile della gemella
(`component/section/body`, che rampa a lg dove il kit dà 16/24 piatto) e senza il
`margin-bottom: 8`. Corretto con `component/abstract/advantage/body` e `paddingBottom: 8` sullo
slot: **578 · 338 · 345 · 341**.

## I due blocchi di card, e il conto che li separa

`cards-default-icon-01` e `-02` sono **due varianti diverse**, e il markup lo dice:

| include | titolo | bottoni | variante Figma |
|---|---|---|---|
| `-01` | `<h3><a>…<span class="icon">` | nessuno | **`CTA-on-title=true`** |
| `-02` | `<h3>` **nudo** | due `.btn-xs` | **`CTA-on-title=false`** |

Il blocco 2 usava `-01` nel kit e `CTA-on-title=false` in Figma: portava un `button-group` che
il kit non ha (+119 / +59 / +59). Il blocco 1 aveva la variante giusta ma i bottoni a
`Size=default` (52) dove il kit dà `.btn-xs` (36), con `Has Icon` su entrambi e le etichette al
default.

> **Il `+0,55` della line box vale solo dove c'è lo `<span>` inline.** `-01` ha il titolo dentro
> un `<a>` con l'icona: 30,55. `-02` ha il titolo nudo: **30**. La correzione messa ieri sulle
> sole varianti `CTA-on-title=true` è quindi mirata per costruzione — e questa pagina, che usa
> tutte e due, è la prova che il discriminante scelto era quello giusto.

> **`setProperties` che cambia una VARIANTE nella stessa chiamata azzera le property di testo.**
> Scritti `Size`, `Has Icon` e `Label Text` insieme, `Size` attecchisce (i bottoni vanno a 36) e
> le etichette tornano al default — senza errore, e il risultato dice `32 tocchi`. Si vede solo
> rileggendo. Serve **una chiamata per la variante e una per il testo**; e la seconda va
> ripetuta finché non riporta zero, perché scrivere dentro un'istanza annidata rigenera gli id
> dei fratelli (qui: 16 al primo giro, 16 al secondo).

> **Il wrap è venuto da sé, e questa è la verifica.** A sm il kit impila i due bottoni
> (`.btn-container` 88) perché «Button label» e «Lorem ipsum» non ci stanno in 218; con le
> etichette al default («Button», più corte) stavano affiancati e il gruppo faceva 44. Scritte
> le etichette giuste, il gruppo è passato a **52 · 88 · 44 · 44**, il kit al pixel, senza che
> io toccassi il layout. *Un punto di andata a capo non si azzecca col contenuto sbagliato.*

## Due margini identici, due esiti opposti — e a decidere è il genitore

I due blocchi di card hanno lo stesso `h2.content-heading` con `margin: 24/0/8/0`, e a xs si
comportano in modo diverso:

| blocco | genitore dell'h2 | a xs |
|---|---|---|
| 1 | una `.row` (clearfix di Bootstrap) | il `mb` 8 **resta dentro**: heading 68, poi il `mt` 16 della row-space si somma |
| 2 | una `col-sm-12`, che sotto 768 **non galleggia** | il `mb` 8 **esce** e collassa col `mt` 16: `max(8,16) = 16`, heading 60 |

> Avevo tolto il `paddingBottom` a tutti e due e il blocco 1 è finito a **−8**. La causa non è
> il margine: è **chi lo contiene**. Un clearfix è un BFC, una colonna non flottante no.

## E il giro ha riaperto — e richiuso — `home`

Il cancello profondo ha trovato `home|sm` a **5308,54** contro i 5236,54 della base: +72 su una
schermata chiusa. Non era una mia scrittura (fra i due cancelli avevo toccato solo istanze di
questa pagina): era **geometria stantia** che il ricalcolo ha fatto emergere, su un difetto che
c'era da prima.

Il nodo: `col-md-10 col-md-push-1` con la **`width` legata a `tech/grid/width/content/col-10`**
invece del `maxWidth` su `col-md-10`. A sm `col-10` vale 596 e il kit vuole 720, perché
l'infisso `md` non si applica sotto 992. Censimento sulle 200 bande: **13 nodi** con quella
firma, su `home` (3), `assistenza-chiamaci` (6) e `assistenza-recupero-credenziali` (4).
Corretti tutti con `FILL` + `maxWidth` su `col-md-10`, e il `paddingLeft` del genitore su
`container/col-md-push-1`. `home` è tornata a 5236,5386.

> **Una `width` legata e un `maxWidth` legato non sono la stessa cosa, e il nome del nodo non
> distingue.** Su 320 nodi che si chiamano `col-md-10`, 88 hanno il legame giusto, 138 nessuno,
> 81 un `maxWidth` diverso e **13 la `width` legata** — che è la sola firma sbagliata, perché
> congela la larghezza invece di limitarla.

> **La stessa passata ha corretto una schermata chiusa senza muoverne l'altezza**: su
> `cerca-mappa-risultati` il `col-md-push-1` non aveva nessun push a md e lg, e il kit invece lo
> dà (colonna a x 110,33 e 182). Uno scostamento non cambia l'altezza: nessun cancello numerico
> poteva vederlo.

## Il nero puro: 617 TEXT su 31 pagine

Il `<p>` dell'advantage rendeva **`#000000`** contro il `#1A1C1E` del kit — un `fills` SOLID non
legato. Censimento sulle 200 bande: **617 TEXT** con un solo paint SOLID nero puro, visibile e
senza nessun legame, su **31 pagine su 50**; `scheda-default` da sola ne ha 157.

La prova che autorizza la passata è del kit, non di Figma: **`#000` compare una volta sola in
tutto `core.css`** (riga 5607) e non è testo di pagina — è il fondo di un segnaposto. Il nero
puro non è mai il colore del testo del kit. Legati tutti e 617 a `color/text/default`, con la
guardia «un solo paint, SOLID, visibile, non legato»; **zero altezze mosse**, perché un colore
non impagina.

> **Quattro nodi su 617 sono falliti alla prima passata** con «Node not found» — la trappola
> nota degli id rigenerati. La forma che chiude è la passata **idempotente**, ripetuta finché
> non riporta zero: due giri.

## Il resto del cancello visivo

- L'hero dipingeva la stessa foto sbagliata della gemella; il kit dà `content-abstract-03`, che
  era **già nella page `Asset`** — secondo gradino della cascata. Diff a xs 17,82 → 14,00 %.
- I due `.content-heading` sono **centrati a xs** (`core.css:12874`) e a sinistra da sm: erano a
  sinistra ovunque. 14,00 → **13,59 %**.

**Cancello finale: 200 frame, checksum 542.823,3796 identico alla cifra, zero righe mosse.**

---

## Riapertura e richiusura (26/08) — Σ 192 → 0,02

Delta `+64 / +64 / +32 / +32`. Confrontando le **y** dei cinque blocchi, tutto scivola a
partire dal **terzo**: `content-abstract` e `content-main` cominciano dove devono, e
`funzionalità`, `campagna` e `accordion` sono spostati in basso dello stesso numero. Quindi
il difetto sta **dentro `content-main`**, ed è uno solo.

### Le CTA delle card erano `Size=default` col contenuto di default

Le quattro card della riga sono `.panel-cards-default-icon`, e il kit le misura
**252 · 304 · 236 · 212** (con `margin-bottom` 16 · 24 · 24 · 24, che in Figma è il
`counterAxisSpacing` della riga `WRAP` — già corretto). Figma le rendeva
**268 · 336 · 252 · 228**: +16 · +32 · +16 · +16, cioè **+64 / +64 / +32 / +32** una volta
moltiplicato per il numero di righe della griglia.

La causa: gli 8 bottoni per banda erano `Size: default` (52) con `Label Text: "Button"` —
il **contenuto di default dello slot**, mai autorato. Il kit dà due
`<a class="btn btn-xs …">` di **36**:

| | classe | etichetta | icona |
|---|---|---|---|
| primo | `btn-xs btn-primary` | «Button label» | **nessuna** |
| secondo | `btn-xs btn-default` | «Lorem ipsum» | `001b-arrow-forward-m` in testa |

Corretti `Size`, `Has Icon` e `Label Text` su 32 bottoni (8 × 4 bande). Le card escono a
**252 · 304 · 236 · 212**, il kit al pixel, e il `minHeight` che portavano — 304 · 236 · 212,
cioè esattamente i valori del kit — smette di essere inerte: era già giusto, era il
contenuto a superarlo.

> **Un `minHeight` giusto che non morde è la firma di un contenuto troppo alto.** Il modello
> dell'equalizzazione era corretto (il `min-height` che `doEqualize` scrive davvero); a
> sbagliare era ciò che ci stava dentro. *Prima di ritarare un clamp, guarda se è il
> contenuto a scavalcarlo.*

⚠ **Ordine delle scritture**: `setProperties` che cambia una VARIANTE azzera le property di
testo, quindi `Size` va scritto in una passata e `Label Text`/`Has Icon` in un'altra — e
ognuna va ripetuta finché il conteggio dei pendenti non va a zero, perché scrivere dentro
un'istanza annidata rigenera gli id dei fratelli (8 bersagli → 9 giri).

### Il cancello visivo: la campagna era specchiata

Diff a blocchi 8×8 a lg **15,32 %**, con **una regione da 6047 blocchi** alta 367px e larga
quanto la pagina: il banner campagna aveva **immagine a sinistra e testo a destra**, il kit
il contrario.

Il kit non lascia margine: `serv-online-spedizioni` include
`pills-campaign-alfa-**02**`, che porta `class="campaign-alfa campaign-alfa-right"`, e
`core.css:6826` dà a `.campaign-alfa-right .campaign-text-wrap` **`float: left`** — cioè
testo a sinistra, **immagine a destra**. (La gemella `serv-online-pagamenti` include `-01`,
`campaign-alfa-left`, `float: right`: immagine a sinistra. Il nome della classe indica dove
sta **l'immagine**.)

In Figma l'istanza era `position=left` su tutte e quattro le bande. Portata a `right`:
lg **15,32 % → 6,33 %**, e le **200 altezze non si sono mosse di un centesimo**.

> **La prova controllata è costata una chiamata e ha smentito il rischio che stavo per
> pagare.** `banner-campaign` ha una property SLOT `Slide` **per variante** (otto), e la
> regola già scritta dice che `setProperties` su una variante con una property SLOT diversa
> **svuota lo slot**. Qui non è successo: lo slot è sopravvissuto col contenuto intatto, e
> la `campaign-slide` dentro ha seguito il `position` da sola. *Un limite documentato va
> verificato nel proprio caso prima di progettarci attorno.*

## Esito

**4220,0947 · 3062 · 3103 · 3021** contro il kit 4220,0781 · 3062 · 3103 · 3021:
**+0,02 / 0 / 0 / 0**. Diff a blocchi **13,94 / 8,12 / 7,83 / 6,33 %**. Somma delle 200
altezze 555.936,8827 → **555.744,8827**, cioè **−192 esatti** = il Σ di questa schermata.

## Residui dichiarati

- **+0,02 a xs**: float.
- **Il marchio del footer** è il grigio dichiarato.
- **La fotografia dell'hero a xs** accende 218 blocchi con picco 42: **non è un crop
  diverso** — il cerchio combacia entro 1px su quattro righe e la maglietta gialla è alla
  stessa `x` (213..243 su entrambi). È la ri-codifica del raster.

## 27/08 — il «fotogramma» del 26/08 era un difetto vero, e valeva 849 px

Rilievo dell'utente: *«serv-online-spedizioni si è mossa»*. **+849 / +136 / +184** su sm/md/lg
contro una base che la dava a Σ 0. Richiusa a **4220,09 · 3062 · 3103 · 3021**, il kit alla
cifra su tutte e quattro.

> ⚠ **Il +849 a sm è ESATTAMENTE il numero che il 26/08 avevo archiviato come artefatto.**
> La nota diceva: «dopo una scrittura su un `imageHash` il dump ha riportato sette bande mosse
> su tre schermate chiuse — `brand` +249 a sm, `serv-online-spedizioni` +849 — rimisurate con
> la camminata completa, tutte e sette erano ferme». Sono ricomparsi identici, con la
> camminata completa, e questa volta la misura contro il **kit** dice che il difetto è reale.
> *Due numeri che ricompaiono identici a giorni di distanza non sono rumore: quella diagnosi
> ha chiuso un difetto vero chiamandolo artefatto della sonda.*

Il delta si è ridotto a **due blocchi** e a **una causa sola**: le card `col-xs-12 col-sm-6`
di `content-main` e di «funzionalità» erano `FIXED 360` a tutte e tre le bande (360 è la
larghezza della main), quindi a sm ne entrava **una per riga** invece di due e a md/lg due
invece che alla larghezza giusta.

| | card Figma | card kit | blocco `content-main` | blocco «funzionalità» |
|---|---:|---:|---|---|
| sm | 360 | **348** | 1396 → 740 | 470 → 277 |
| md | 360 | **458** | 756 → 620 | 269 ✅ |
| lg | 360 | **558** | 762 → 578 | 275 ✅ |

**I due token canonici esistevano già** — `tech/grid/wrap/xs-1-sm-2` su `minWidth` e
`tech/grid/width/content/recipe/xs-12-sm-6` su `maxWidth`, che è la coppia dichiarata per
`col-xs-12 col-sm-6`. Con `FILL` + i due legami le card escono **390 · 348 · 458 · 558**, cioè
`(riga − gutter)/2`, e le altezze vengono da sé.

> ⚠ **La chiamata è andata in timeout e aveva applicato TUTTO.** La regola già scritta —
> *dopo un timeout si rilegge lo stato, non si ri-esegue* — ha evitato di scrivere due volte.

⚠ Censimento di contorno: su 100 frame ci sono **44 righe `WRAP` con tutti i figli `FIXED` e
nessun `minWidth` legato**. La maggior parte è legittima (celle di contenuto diverso: i
`Fields` dei tile, le `row gx-3`), quindi il predicato da solo non discrimina — a distinguere
è il confronto col kit, cioè il ciclo per schermata. Ma è la firma della classe che ha mosso
due schermate chiuse in un giorno.
