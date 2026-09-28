# Archivio descrizioni — variabili, collection `Responsive` (383)

Il testo tecnico che stava nelle descrizioni delle variabili di `Responsive` prima della
riscrittura del 19/09. La descrizione in Figma è ora scritta per chi lega il token: ruolo in una
frase, il discriminante contro il token che gli somiglia, e l’ancora del kit dove esiste. Misure
dal DOM, righe di `core.css`, verbali di correzione, conteggi di consumatori e cronologia stanno
qui. È una fotografia: non si aggiorna.

## Quattro cose scritte una volta

1. **Il marcatore ⚪ ORFANA PER COSTRUZIONE** compariva su decine di voci con tre formule fisse:
   «misura tecnica di riferimento (griglia, container, viewport): documenta il kit e non ha per
   forza un nodo che la consuma»; «valore di PROTOTIPAZIONE o di documentazione — serve a
   disegnare e a etichettare le tavole»; «la famiglia `tech/grid/*` è una tabella di traduzione
   completa: `col-9` esiste perché Bootstrap ha `col-9`, non perché qualcuno la usi oggi».
2. **Il marcatore 🔌 CABLAGGIO NON FINITO** (06/09): «zero consumatori sui quattro carrier, ma
   l’ancora nel kit c’è. Non è inventario morto: è un legame che nessuno ha ancora fatto.»
3. **La frase «non varia lungo l’asse della collection, candidato a scendere di collection»** era
   scritta da un generatore il 05/08 su tutti i token costanti ai quattro modi. La decisione non
   sta in una descrizione: sta in `PIANO.md`, e il censimento grezzo/risolto sta in `CLAUDE.md`.
4. **Il meccanismo della griglia** — le due famiglie `tech/grid/width/{container,content}/col-N`
   portavano **2 400 caratteri identici a testa, 61 kb in 24 variabili**: la derivazione di
   Bootstrap 3 (border-box globale, `.container` 744/964/1164, `.row` −12, `.col` +12, larghezze
   in percentuale), la regola `riga = box del .container`, `box col-N = (N/12) × riga`,
   `contenuto = box − 24`, il limite della base sola e la nota sui viewport di prototipazione.
   Tutto questo sta in `CLAUDE.md`, sezione «La griglia `tech`, dall’autore (01/08)», che è la
   fonte. ⚠ **E la copia nelle descrizioni era stantia**: dichiarava ancora «a sm la base in file
   è 743, e il vero è 744», cioè lo stato prima della ribasatura del 01/08, che ha portato sm a
   744 e xs a 767. Ventiquattro descrizioni che descrivevano un file di due mesi prima.

## `component/abstract`

**`advantage/list/font-size`** — `.display-pop .abstract-advantage .list-check { font-size: 1.125rem }`, core.css:14414, dentro `@media (min-width: 1200px)` (:14375). Il 18 dipende da DUE cose insieme: il blocco deve essere `display-pop` E si deve essere a lg. Per questo il token è letterale 16 a xs·sm·md e a lg diventa alias verso `component/abstract/advantage/font-size` (Typography Variant: 16 default, 18 pop): un portatore per Typography Variant da solo darebbe 18 anche a md, uno per Responsive da solo lo darebbe anche in display-default. ⚠ La stessa regola dichiara `line-height: 1.625rem` e NON la rende mai: `.list-check li { line-height: 1.5rem }` (:10826-10831) è più specifica e vince. Misurato 24 a 1200 e 1334 su `scheda-concept-a01-elenco`. Non esiste un gemello per l’interlinea, ed è voluto.

**`advantage/price-width`** — Cella prezzo dentro `.abstract-advantage » .row` (`col-xs-6 col-md-4`), al netto del gutter: box 187,5 · 217 · 187,4 · 226,3, contenuto 163,5 · 193 · 163,4 · 202,3. Frazione della riga ANNIDATA dentro `col-sm-7`, non del container. Misurata dal DOM su a01/a06/b01.

**`advantage/spec/font-size`** — `#content-abstract .abstract-advantage.abstract-advantage-list .abstract-advantage-list-item { font-size: 1.25rem }` (core.css:8826), riportato a `1rem` sotto 768 (:13004). Misurato dal DOM su `a03`: 16 · 20 · 20 · 20, peso 400. ⚠ L’interlinea resta 24 a tutte le bande, quindi NON è `body/large` (20/28): il portatore è lo stile `component/abstract/advantage/spec-item`, che lega questa variabile al solo `fontSize`. Consumatori: `a03` e `b03`, le uniche pagine con `.abstract-advantage-list`.

**`advantage/specs-max-width`** — Contenuto di `.advantage-specs` (`col-sm-12 col-md-10`): piena a xs·sm, 10/12 della riga annidata da md — box 468,6 · 565,8, contenuto 444,6 · 541,8. Misurata su a05-boxed.

**`concept-app/margin-bottom`** — `#content-abstract.concept-app.mode-reverse { margin-bottom: 32px }`, core.css:8690, senza media query (a xs `.mode-xs-basic` lo azzera, ma `myposte/index` non ha quella classe). ⚠ PORTATORE: non è il `paddingBottom` del blocco, perché quel blocco DIPINGE (il fondo azzurro di `mode-reverse`): il padding cadrebbe dentro la vernice e allungherebbe la fascia di 32. Si mette come `paddingTop` del blocco successivo, che non dipinge.

**`concept-app/padding-bottom`** — Padding inferiore di `#content-abstract.concept-app.mode-reverse`: 64 a ogni breakpoint. Misurato dal DOM il 01/08 su `private/myposte/index.shtml`. Il superiore segue il gemello piatto (24 a xs, 40 da sm).

**`concept/padding-bottom`** — Padding inferiore di `#content-abstract` quando È un concept (`.concept-a`, `.concept-b`, `.concept-app`): 16 a xs (:12882), 40 da sm perché la regola che porta 32 a sm (:13746, blocco 768-991) è scritta `:not(.concept-a, .concept-b, .concept-app)` e non li tocca — lì vale la base `padding: 40px 0` di :8658. Il gemello `component/abstract/padding-bottom` (16/32/40/40) resta giusto per l’abstract senza concept: due token perché il kit ha due regole.

**`funnel/breakpoint`** — Pilota dal modo l’asse `breakpoint` di `abstract-funnel`. Si applica sull’istanza con `setProperties({ breakpoint: createVariableAlias(v) })`, la stessa forma di `component/header/cta/label`. PERCHÉ SERVE: un asse variante non segue il modo, quindi traducendo una schermata da lg a xs l’abstract restava a 1334 dentro un frame da 360 e sbordava di 974 — misurato il 18/09 sullo stress test (RESIDUI §72z-delta). LIMITE: il legame vive sull’istanza, non sul default del set.

**`hero-heading/font-size`** — Scala misurata dal DOM su `banner` e `b01`, cinque larghezze: 28 · 28 · 36 · 48 (lg da 1200). Prima lo stile pescava dal semantico `heading/size/extralarge`, che a lg dava 36: un salto di tier e un valore sbagliato.

**`hero-heading/letter-spacing`** — 0,24 sempre (la base `#content-abstract-hero h2` batte la `.h1` per specificità: mai 0,19), 0,32 a lg per tutti.

**`hero-heading/line-height`** — 36 a xs e sm, 44 a md, 56 a lg via la variante pop. Misurata dal DOM su `home` il 07/08. NON è l’h1 dell’intro, che usa lo stile generico `heading/title-extralarge-h1` (42 a xs/sm).

**`hero/padding-bottom`** — Somma di due misure che in Figma cadono sullo stesso lato: i 37 costanti sotto la slide del carosello (6 di slide + 30 di margine + 1 di controls, misurati sul DOM) più i 16 di `margin-bottom` di `#content-abstract-hero`, che il kit dichiara con una regola ID senza media query, identici sulle cinque pagine che condividono l’hero (home, banner, landing, premium, milano-cortina) alle quattro bande. La variabile `abstract/hero/margin-bottom` è stata cancellata il 06/09, ritirata e a zero consumatori.

**`padding-bottom`** — `#content-abstract` senza `concept-*`: 16 a xs, 32 a sm (regola nel solo blocco 768-991), 40 a md e lg. Misurato dal DOM il 01/08.

**`padding-top`** — `#content-abstract`: 24 a xs, 40 da sm. core.css:8658 (`padding: 40px 0`, senza media query) e :12882-12884 (`@media max-width:767px` → `padding: 24px 0 16px 0`). Vale per tutti, concept o no: il `:not(...)` di :13746 cambia solo il bottom.

**`search/field/max-width`** — Contenuto di `.col-sm-10.col-sm-push-1` che contiene `.form-searchbar`, riga annidata dentro `col-structure`: frazione del BOX della colonna madre, quindi fuori da `tech/grid/width/*`. Misurata dal DOM: fluida a xs (351 a 375), 596 a sm, 645,44 a md, 784,33 a lg. A xs il valore è il tetto della banda (767−24).

**`search/form/padding-bottom`** — `.form-group { padding-bottom: 1.5rem }`, core.css:4809-4813, non responsive. Il blocco form misura 84 con l’input a 60 alle quattro larghezze.

**`search/heading/margin-bottom`** — `margin-bottom` di `h1,h2,.h1,.h2` (core.css:247-256, 8px) più `.mb-lg-3` (:4326, 1rem) che lo sovrascrive a lg: 8 · 8 · 8 · 16. Portato come `itemSpacing` fra titolo e campo.

**`search/heading/margin-top`** — `margin-top` di `h1,h2,.h1,.h2` (core.css:247-256, 24px, non responsive). Portato come `padding-top` del contenitore `col-structure`: il margin-top della riga sta un livello sopra.

**`search/row/margin-bottom`** — `.mb-1` (core.css:1954, 4) + `.mb-sm-3` (16) sulla riga di ricerca. Su 5 delle 6 pagine del gruppo Cerca: `cerca.shtml` non ce l’ha, quindi non è del componente ma della composizione di pagina.

**`search/row/margin-top`** — `.row.mt-4.mt-sm-6` dentro `#content-main` di `cerca.shtml:64` — `.mt-4` (:1902, 24), `.mt-sm-6` (:2904, 40). Misurato sulle 6 pagine del gruppo Cerca.

**`search/structure/max-width`** — Contenuto di `.col-md-10.col-md-push-1.col-structure` dentro `#content-main` (`cerca.shtml:63`). Misurata dal DOM: fluida a xs (351 a 375), 720 a sm (la colonna non è ancora md, quindi vale l’intero container), 779,33 a md, 946 a lg. `push-1` centra la colonna, quindi in Figma basta un FILL centrato con questo max-width.

**`subtitle/font-size` e `subtitle/line-height`** — `.abstract-subtitle`: 20/28 di base (core.css:8834). La regola `.display-pop .abstract-subtitle` che porta a 24/36 sta dentro `@media (min-width: 1200px)` (:14375, :14410), quindi il pop vale SOLO a lg.

## `component/accordion`, `advantage-detail-spec`, `box-frame`, `box-message`

**`accordion/body/padding-bottom`** — Somma di due cose che in CSS stanno su nodi diversi: il `padding-bottom: 1rem` di `.panel-body` più il `margin-bottom` della pillola che ci sta dentro (16 · 24 · 32 · 32, misurato dal DOM su `documentale`). Totale 32 · 40 · 48 · 48. Il padding superiore resta 8 e non è responsive.

**`accordion/group/margin-bottom`** — `margin-bottom` di `.panel-group`, 20px, il valore di Bootstrap, costante alle quattro bande. Misurato dal DOM su `cerca-spedizioni`. Non è un passo della scala (che a 20 non arriva: 16 poi 24): è un numero di vendor.

**`accordion/item/header-padding-y`** — SOMMA di due paddings annidati: `.panel-heading` dà 6 sopra e sotto, `.accordion-toggle` dà 4 — misurato dal DOM su `cerca-spedizioni` a 414 e 1334, identico. 6 + 4 = 10, e l’intestazione rende 40. ⚠ Valeva 12 (alias a `spacing/gap/md`) e non era un numero di questo elemento: era il gradino di scala più vicino. Corretto il 28/08, zero pixel mossi. Letterale di proposito: 10 non è un passo della scala.

**`advantage-detail-spec/border-distance`** — Rientro del contenuto dopo il filetto sinistro. Ancora: `ps-sm-4` (24) e `ps-md-5` (32) sullo stesso elemento, quindi 0 · 24 · 32 · 32. Legata a `minWidth` e `maxWidth` del nodo «border». Il valore 1 che si legge sul campo è il GREZZO, non quello reso. Rinominata il 04/09 dal gruppo `component/card/detailed/`.

**`advantage-detail-spec/boxed/padding-x` e `-y`** — `.advantage-detail-spec-boxed`: base `padding: 1rem 0.25rem` (core.css:11629-11645); a xs `padding: 0.25rem` (:13118) porta il VERTICALE a 4 e lascia l’orizzontale invariato — quindi l’orizzontale non è responsive, il verticale sì. Misurato dal DOM su b04: scatola 54 a xs e 78 da sm, con contenuto 44 in entrambi. ⚠ Il nodo porta la ricetta della superficie (stroke INSIDE + `strokesIncludedInLayout: true`), quindi qui va il padding del KIT e il pixel di bordo non si somma a mano: fino al 28/08 il nodo diceva 17/5 con `strokesIncludedInLayout: false`, e a xs quel +1 valeva un padding intero — la banda usciva 24 più alta del kit, invisibile perché i consumatori lo compensavano con un letterale per banda. Consumatori (28/08): 24 istanze su 8 schermate, dodici autorate in `abstract-advantage template=boxed` e dodici nello slot Corpo di `card-detailed-bg` su gamma.

**`advantage-detail-spec/has-border-left`** — Ancora: utility `border-sm-left` (core.css:2628 e :2773, dentro `@media min-width 768`): a xs non esiste, da sm sì. Legata al `visible` del nodo «border». Rinominata il 04/09: stava sotto `component/card/detailed/` e nessun nodo di quella famiglia la consuma.

**`box-frame/bar-width`** — `.box-frame::before { width: 4.125rem }` (core.css:11215) e `3.125rem` sotto 768 (:13089). È la barra colorata a sinistra: il fondo del box resta BIANCO (`background-color: #fff !important`, :11199), il colore di `.box-yellow`/`.box-cyan` lo prende solo lo `::before`.

**`box-frame/padding-y`** — Da sm lo porta il `.box-wrap` (`padding: .5rem`, core.css:11206); a xs il `.box-wrap` va a 0 e il padding è del box (`padding: .75rem 1rem .75rem 4.125rem`, :13082). Vale 12 a xs e 8 da sm: due portatori nel CSS, una misura sola nel reso.

**`box-message/margin-bottom`** — `.box-messages`: 16 a xs, 24 a sm, 32 da md. Famiglia rinominata il 06/09 da `component/message/*`, che non corrispondeva né a un set né a una classe.

**`box-message/panel-padding`** — `.box-messages`: 24 su tutti e quattro i breakpoint, non responsive (orizzontale 56 costante). Misurato dal DOM il 01/08 su form-01, vol-01, conti, scheda-default e posteid a 8 larghezze, con controprova geometrica indipendente (distanza fra bordo esterno e primo figlio in flusso: 25 in alto / 57 ai lati, padding + 1px di bordo). Il 16 che stava a xs veniva dal `margin-bottom`, la cui sequenza vera è 16·24·32·32.

## `component/box-summary`

**`account/{col-1-width,col-2-width,wrap-width}`** — Riepilogo conto/carta di `carte`. Misurato dal DOM alle quattro larghezze. Sono frazioni Bootstrap di una riga ANNIDATA (`col-xs-12 col-sm-10 col-md-9` dentro il pannello, poi `col-xs-12 col-sm-7 col-md-12 col-lg-6` e `col-sm-5 col-lg-6`), quindi fuori da `tech/grid/width/*`: oltre il primo livello il numero va calcolato, non cercato. LA PARTIZIONE NON È CONTIGUA: le due colonne stanno affiancate a sm e lg e impilate a xs e md — a md il pannello è stretto (458) perché sta accanto alla carta, a lg torna largo. Con `layoutWrap: WRAP` la somma `col-1 + 24 + col-2` supera la wrap-width proprio a xs e md, quindi l’impilamento esce da sé invece che da un cambio di `layoutMode`.

**`riepilogo-conti/{col-1-width,col-2-width,wrap-width}`** — Riepilogo di `conti` (IBAN e Saldo disponibile a sinistra, Intestato a e Saldo contabile a destra), `col-xs-12 col-sm-10` dentro il pannello, poi `col-sm-7 col-lg-7` e `col-sm-5 col-lg-5`. Partizione CONTIGUA, al contrario di quella di `carte`: i quattro campi si impilano solo a xs e stanno a due a due da sm in su, perché le classi sono `col-sm-*` senza infisso `md`.

**`riepilogo-conti/iban-buttons-gap`** — Distanza fra «Condividi» e «Copia» sotto l’IBAN. NON è un solo margine: sono DUE cose sommate. Il primo bottone porta `.me-sm-3` = `margin-right: 1rem` da 768 (0 a xs), e i due `button` sono inline-block separati da uno spazio nel markup, che a 14px Inter rende 4,47. Misurato dal DOM: 4,47 a 414 e 20,47 da 768. È la stessa forma già vista sui TEXT che huggano: uno spazio fra due inline-block è spaziatura di layout, non testo.

**`bg/{width,height,offset-right,offset-bottom}`** — `.box-pattern.box-pattern-01` su `.box-wrap` di `.box-summary`, immagine `assets-da/app/bpol/img/bg-conti.png` (@2x 400×240, nativo 200×120), `no-repeat`. Misurato dal DOM su `carte` e `conti`: `background-size` 180px a xs e 200px da sm; `background-position` `right 0 bottom 20px` a xs e `right 8px bottom 16px` da sm. L’altezza è `auto`, cioè la larghezza per il rapporto nativo. Gli scostamenti sono un PADDING di un contenitore ABSOLUTE ancorato in basso a destra, non una `x`/`y`: Figma non lega la posizione a una variabile, e lo scostamento cambia col breakpoint.

**`pattern/{width,height,inset}`** — `.box-rack.box-pattern-01` (core.css:11184), `bg-pattern-boxrack-01.png` (1140×434, PNG trasparente con una macchia color pesca in basso a destra), `background-size: 992px`, `background-position: right -4px bottom -4px`; sotto 768 (:13114) diventa 767px e `right bottom`, cioè scostamento ZERO. È il SECONDO sfondo del pannello: il primo è `bg-conti` su `.box-wrap`, che dipinge SOPRA perché sta su un figlio — in Figma l’ordine dei figli è l’ordine di disegno, quindi il pattern è il PRIMO figlio. PERCHÉ UN CONTENITORE E NON LA POSIZIONE DEL NODO: `relative-transform` non è sovrascrivibile su un’istanza, e legare la `width` del nodo rompe l’ancoraggio — cambiando larghezza col modo Figma lo estende a destra tenendo la x. Un contenitore con vincolo STRETCH segue il pannello a ogni modo, e l’allineamento MAX/MAX tiene l’immagine incollata all’angolo.

**`box/padding`** — 24, 16 sotto 768. Il kit lo scrive TRE volte con lo stesso scope e gli stessi valori — `.box-summary.box-rack` (core.css 5668 / 6691), `.box-summary.box-receipt .box-body` (5727 / 6694) e il `margin-bottom` di `.box-summary.box-receipt` (5722 / 6697): tre righe, una decisione sola, quindi un token solo.

**`box/bg-padding-right`** — La banda che tiene il testo lontano dall’icona di sfondo in `.box-summary.box-rack.box-bg.bg-config-01`. Misurato su `ui-elements-form`: a xs l’icona sta in basso a destra e non ruba spazio orizzontale, quindi 0; da sm sta in alto a destra e la banda vale 118.

## `component/breadcrumbs`

**`item/max-width`** — Etichetta di una voce intermedia con `trim=true`. 60px SOLO a md — core.css:14224, dentro `@media (min-width:992px) and (max-width:1199px)`: banda CHIUSA, quindi a lg il troncamento non c’è. Il 9999 vuol dire «nessun limite»: Figma non sa esprimere un maxWidth assente per modo, e `maxWidth` non è legabile su un TEXT — da qui il frame `label-clamp` che lo porta.

**`item/trim-descent`** — SOLO a md: core.css:14224 mette lo span a `display:inline-block` + `vertical-align:middle`, e un inline-block alto 24 allineato a metà fa crescere la line box del `li` da 24 a 25,1875, spingendo in basso di 1,1875 sia l’etichetta sia il separatore `::before`. Misurato dal DOM su approfondimento, glossario e a01 a 1024 e 1334, identico anche quando l’etichetta NON viene troncata (Mutui 38,7 e Pacchi 45,3 stanno sotto i 60px e scendono lo stesso: la regola cambia il display, non solo la larghezza). Portato come `paddingTop` della radice delle 4 varianti `trim=true`.

## `component/button`

**`group/margin`** — `margin-bottom` del `.btn-container`: 8 a xs, 0 da sm (core.css:12744, dentro `@media (max-width:767px)`). Misurato dal DOM su 474 contenitori × 4 larghezze il 19/08: 420 su 474 lo portano. Sta come `paddingBottom` della RADICE di `button-group`, la convenzione di questo file. ⚠ Da scollegare sulle istanze dove il consumatore scrive `my-*`, che SOSTITUISCE il margine invece di sommarcisi. Legato sulle quattro varianti dal 27/08 — fino ad allora le due `layout=stacked` non lo avevano, e tutti e sette i loro consumatori scrivevano lo stesso 8 a mano, banda per banda.

**`group/responsive-size`** — `.btn-responsive`: l’altezza del bottone dentro un `.btn-container`, 36 a xs e sm, 52 da md. Il token non porta un numero ma il VALORE della property `Size` (`xs` fino a sm, `default` da md), legato con `createVariableAlias` sulla property dell’istanza. Consumato dalle due varianti `responsive=true` del set più 68 istanze sulle pagine di esempio. ⚠ Non è un’orfana, e il 27/08 un censimento l’aveva data per tale: gli alias su PROPERTY non stanno nei `boundVariables` del nodo — si leggono in `instance.componentProperties[k].boundVariables.value`.

**`group/responsive-margin`** — Valore dell’asse «Margin» di `button-default` per il caso `.btn-responsive`. Nel kit `.btn-responsive.btn-default` ha `padding: 2px 8px` nelle due bande CHIUSE xs e sm (core.css:13494 e :13705) e cade sul `2px 24px` del `.btn-default` base da md. Consumatori misurati dal DOM: a03 · b01 · b03 · gamma · menu, 10 nodi resi sulle 50 pagine.

**`icon/responsive-size`** — Il kit dà a `.btn-cta` tre taglie e non due: 52 di base (`padding .125rem .813rem`, core.css:10011), 36 quando porta anche `.btn-responsive` (`padding 2px 5px`, :13501 a xs e :13712 a sm — bande CHIUSE, quindi torna a 52 da md), 30 con `.btn-xs` o `.btn-xxs` (:10019). NON usare `component/button/group/responsive-size`, che porta `xs` e darebbe 30.

**`icon/padding`** — La descrizione era **in inglese**, unica del file: «Internal padding of icon-only button wrap to center 24px icon within 46px area. Verify value against production render.» La verifica che chiedeva non risulta fatta.

## `component/card`

**`appointment/col-7-width`** — Cella `col-xs-7 col-md-8` dentro le card appuntamento, al netto del gutter — la usano DUE righe: `.panel-heading-subinfo` (etichetta + tag) e `.cards-content` (indirizzo + icone). Numeri calcolati, non cercati: la riga vale contenuto+24 (margine negativo di `.row`), la cella è 7/12 a xs·sm e 8/12 da md, e ogni cella restituisce 12+12 di padding. È questa larghezza a decidere se l’indirizzo va a capo su 2 o 3 righe: a xs 197,67 lo manda a 3, ed è metà della differenza di altezza fra le due card.

**`appointment/content-min-height`** — Equalizzazione di `.cards-content` nelle due card appuntamento (`.equalize-3`, utilita.js:315). `doEqualize` scrive `min-height` pari al MASSIMO del gruppo: qui la card ufficio (indirizzo su 2 righe + 8 di margin-bottom del `p` = 56) a sm, md e lg. A xs l’equalizzazione è SPENTA, quindi 0 — ed è per questo che nel kit le due card a xs sono alte 315 e 267.

**`call/number/font-size`** — `a.callnumber-elem` ha una sola regola in tutto il kit (core.css:9456, `1.25rem`, fuori da ogni media query): 20/28 semibold a tutti i breakpoint. Il 24 che stava a lg non ha ancora: misurato dal DOM su `assistenza-chiamaci` a 8 larghezze il 01/08, nessun elemento della card rende 24 a lg. Somiglia al valore xs-md dell’h2 del titolo finito sul nodo sbagliato.

**`call/number/padding-left`** — `.cards-content.ps-0.ps-sm-1`: 0 a xs, 4 da sm. Il lato destro nel kit è 0 a tutti i breakpoint. Rinominata il 01/08 da `padding-x`: il nome prometteva due lati, il kit ne ha uno solo.

**`default/panel-padding`** — `.panel-wrap`, il wrapper interno della card: 16 a xs, 24 da sm (_base-element.scss:1607 base, :6011 sotto 768). Misurato dal DOM il 01/08 su `ui-elements-cards`. ATTENZIONE: vale per la card NUDA (`.panel-cards-default`, `-picture`). Le varianti hanno padding propri che questo token non copre: `-default-icon` porta 96/104 su un lato, `-bg` da 130 a 160 sotto, `mode-ctaset` da 180 a 280 a destra, e `.panel-cards-basic`/`-reactive` stanno a 0. Sono 30 regole e 66 dichiarazioni dentro media query.

**`default/stretch-max-width` e `stretch-min-width`** — ⚠ SENZA ANCORA NEL KIT (verificato 01/08). Misurate tutte le card `mode-*-stretch` di home, brand e myposte alle 8 larghezze, più uno scan su ogni `.panel-cards` e `.panel-wrap*` di 5 pagine: `max-width` vale `none` ovunque, e nessun `min-width` è dichiarato a nessun breakpoint. Le uniche voci non nulle sono `min-width:auto` sui `.panel-wrap-right`, che è il valore iniziale di un item flex. Gli unici `max-width` della famiglia stanno sull’immagine (743px, 280px negli stretch: core.css:9098 e 9110); nelle card stretched l’unica misura fissa è `.picture-wrap` a 150px, e le `min-height` che si leggono dal DOM le scrive inline l’equalize JS. Il 312 coincide con `tech/container/inner-min-width` a xs; per il 471 non è stata trovata nessuna origine. Recuperate il 31/07 fra i cancellati-ancora-legati, coi valori originali e senza riscontro: sono vive su 4 componenti e vanno decise nel ciclo Containment.

**`detailed/advantage-margin`** — Margine verticale del blocco prezzo (`.advantage-detail-spec`): 0 a xs e sm, 8 sopra e sotto a md e lg (`.my-md-2`, core.css:3561). È un MARGINE, non un padding: sta fuori dal box che porta il filetto. Per questo il 01/08 il legame è stato spostato dal frame `row` alla radice della variante — prima gli 8px stavano dentro il box col bordo, e il filetto correva 16px più alto del kit.

**`detailed/advantage-padding-top` e `-bottom`** — `.pt-3` (core.css:2268) dà 16 sopra a xs e sm; a md e lg subentra `.py-md-1` (:3848), che impone padding simmetrico di 4 — le due regole hanno la stessa specificità e vince la seconda perché viene dopo. Il lato basso è quindi 0 a xs e sm e 4 da md. Misurato dal DOM su `gamma` a 8 larghezze il 01/08.

**`detailed/heading-max-width`** — Colonna che ospita `h3.h2.cards-text-heading` dentro `.panel-cards-detailed-bg` (`col-xs-12 col-sm-7 col-sm-push-5 col-md-4 col-md-push-4 col-lg-5 col-lg-push-3`). PERCHÉ SERVE: nel kit `.panel-body` ha un `margin-left` NEGATIVO (−315 / −329 / −298) che lo fa spanare l’INTERA card, immagine compresa, e poi spinge le colonne a destra con `col-*-push-*`. Figma modella il pannello come la sola colonna destra, quindi calcola le colonne su 610 invece che su 915: il titolo restava su una riga dove il kit lo manda a capo. È un clamp che riproduce il risultato di una struttura che il modello non ha — dichiarato come tale.

**`detailed/picture-shift`** — Il kit mette `left` sul `picture`: −10 a sm (core.css:13807), −3 a md (:14100), −6 a lg (:14361), 0 a xs. Qui il valore è il PADDING che riporta la foto, ancorata a −10 costante, al valore della banda: 0 / 0 / 7 / 4. Chi tocca il −10 dell’ancora deve ricalcolare tutti e quattro.

**`margin-bottom`** — `.panel.panel-cards`: `margin-bottom: 32px` (core.css:8999) è la BASE, quindi vale md e lg; la sm la riscrive a 24 in una BANDA CHIUSA (:13596-13787), la xs a 16 (:12703-13157). Cioè la rampa non cascata: 24 vale SOLO a sm. In Figma il portatore è il `counterAxisSpacing` della riga che avvolge le card PIÙ il suo `paddingBottom`: il margine dell’ultima riga conta, perché `.row` ha il clearfix di Bootstrap.

**`panel-wrap/padding`** — `.panel-cards .panel-wrap { padding: 24px }` (core.css:11034-11036); a xs 16px (:13168-13170). È responsive: il modello lo teneva fisso a 16, cioè il valore del solo xs, su tutte e quattro le bande.

**`picture/font-size` e `picture/line-height`** — `.panel-cards-picture .cards-content p`: base 16/24, 18/26 a lg quando il blocco è `.display-pop` (core.css:14434). A lg aliasa il gemello in Typography Variant, quindi fuori dal pop resta la base. NON riusa `component/section/body/*`, che è ancorata a `.main-pills` / `.box-editable-area`.

**`reactive/basic/pre-gap`** — `.panel-cards-reactive.panel-cards-basic .panel-wrap-pre { margin-bottom: 1.5rem }` (core.css:9200) e `1rem` nella banda chiusa sm (:13794). Partizione NON contigua: 24 · 16 · 24 · 24.

**`row-group/margin-bottom`** — `.panel-cards` dentro una `.row-group`: 24 (core.css:9030) e 16 a xs (:13156). In auto-layout è insieme il `counterAxisSpacing` fra due linee e il `paddingBottom` della riga — l’ultima linea lo tiene perché il `margin-bottom` negativo di `.row-fix` sta un livello più su.

**`service/*`** — `.cards-content` dentro `.panel-cards-service` porta `my-2 my-sm-3`, cioè 8 a xs e 16 da sm, che in Figma è il padding verticale del panel-body. `.cards-text-heading` 20px da sm e 16px a xs (myp.css:96-98), interlinea 30 costante. `.icon.icon-round` `3rem` (myp.css:30-37), `2rem` a xs (:99-103). `.icon-round.icon-round-yellow` `#FFF47E` da sm e TRASPARENTE a xs (:99-103) — stessa forma di `component/header/menu-icon/bg` ma altra ancora, quindi altro token; `.icon-round` senza `-yellow`, sulle card a fondo bianco, `#F2F8FF` da sm. `.mode-ctaset .panel-wrap { min-height: 168px }` (myp.css:44-47), `auto` a xs (:104-107) — sulla pagina le card rendono 294 perché `doEqualize` scrive il massimo del gruppo, che è equalizzazione e non il minimo del componente.

**`wizard/content-width`** — Contenuto della card wizard (`col-xs-7 col-sm-8`) dentro il pannello offcanvas destro. ⚠ NON è una frazione del `.container` di pagina: la riga vive nell’OFFCANVAS, largo 548 FISSO da sm. Fino al 01/08 era un alias su `tech/grid/width/content/col-7|col-8`, cioè la griglia del container: il RAPPORTO era giusto e la BASE sbagliata, con scarti fino a −474,67 a lg. Misurato dal DOM: 190,75 a 375 · 213,5 a 414 · 301,33 costante da 768 a 1334 — da sm in su è quindi UNA COSTANTE SOLA, non tre valori.

## `component/carousel`

**`b-item/{width-default,width-active,height,progress-partial}`** — Il puntino del carosello hero, misurato dal DOM su `home` a 414·768·1024·1334 (`#content-abstract-hero .slick-dots li button`, core.css 7097-7106 · 7356 · 7394 · 7456). La partizione è NON CONTIGUA (xs | sm+lg | md): il kit dichiara il puntino in tre blocchi chiusi, quindi md sta in mezzo a due bande uguali. Per questo il carrier è una variabile per modo e non un asse variante, il cui nome mentirebbe. `progress-partial` è il 42 % della larghezza del puntino attivo: il valore leggibile intermedio del continuo che `poste-it.js` scrive inline (`createHeroProg`, 452-517).

**`controls/gap`** — Distanza fra il bottone pausa e la lista dei puntini. Misurata dal DOM sul bordo destro di `.slick-autoplay-toggle-button` (sempre 30 di larghezza) e sul bordo sinistro di `.slick-dots`: 8 · 12 · 8 · 14. Esiste come variabile per modo e non come valore di variante perché `.carousel-b` tiene sm e lg nella stessa variante e i due valori sono diversi — con un letterale uno dei due sarebbe per forza sbagliato, e infatti i puntini stavano 6px a destra a xs, sm e lg.

**`h-scroll/viewport-width`** — Larghezza VISIBILE di `.slick-h-scroll`: la larghezza di contenuto della colonna + 18. Il 18 è la somma di due scostamenti che il modello di Figma non ha: i 12 di gutter della `.row` e i 6 di `margin: -8px -6px` che core.css:12694 mette sulla `.slick-list`. Misurato sul DOM di `scheda-default`: la `.slick-list` rende 426 · 756 · 976 · 1176 con contenuto 390 · 720 · 940 · 1140, e il bordo destro del ritaglio cade a `fine contenuto + 18` — che a md è quello che fa entrare la TERZA card (686+298 = 984 < 1000).

**`services/arrows-offset-top`** — Scarto verticale della coppia di frecce di «Operazioni veloci», usato SOLO dalla variante `breakpoint=md-lg`, che deve servire due bande con due valori. Nel kit `.slick-prev`/`.slick-next` hanno `top:-43px` (accessible-slick-theme.css:190) e −53px da 1200 (core.css:14459-14461); col `translateY(-50%)` di 18 il bordo alto della freccia sta a −61 dalla `.slick-list` e a −71 da 1200. Rispetto al TOP del componente — che include il `margin-top` di `.row-space` — lo scarto è −45 · −45 · −37 · −47. La coppia è ancorata alla costante −47 e scende col `paddingTop` di questo token: chi tocca quella y sposta le frecce a tutte le bande insieme.

**`services/item-width`** — `.keybtn.keybtn-large`. Misurata dal DOM su carte/conti/myposte-index: 119 · 122 · 119 · 144. NON è una scala: è la larghezza che slick calcola dividendo il `.slick-track` fra le 10 voci del markup — track 1190 · 1220 · 1190 · 1440. Per questo md e lg divergono pur stando nella stessa variante del set, che partiziona il NUMERO di voci e non la loro misura.

**`slick-list/row-margin-top`** — Il `margin-top` della `.row-space` meno gli 8 del `margin-top` NEGATIVO della `.slick-list`. Perché esiste: la `.slick-list` riserva `padding 8px 6px 15px 6px` per non tagliare l’OMBRA delle card, e cancella quel padding con un margine negativo. In Figma il padding va sulla pista, che ritaglia, e il margine negativo non esiste: si sottrae qui.

## `component/header`

**`brand/margin-x`** — core.css:12786-12790 dà a `#content-navbar .navbar .navbar-brand` `margin: 0 12px` dentro `@media (max-width:767px)`; da sm il margine è 0 (:8495). Portato come padding sul frame `navbar-brand`, che non dipinge — quindi il box cresce a 150+12+12 = 174, la misura della `.navbar-wrap` del kit a xs. ATTENZIONE alla lettura che ha azzerato questo token: misurato su una pagina con il gruppo di sinistra il marchio rende a 132..282 e sembra senza rientro, ma lì è CENTRATO fra due wrap uguali e i due 12 si compensano.

**`cta/label`** — Nel kit sono DUE bottoni: «Invia il tuo Pacco» con `hidden-xs` e «Invia ora» con `visible-xs btn-xs-expand` (includes-da/header/header-content-extra.html). Qui li unifica un driver per modo, la stessa forma di `component/button/group/responsive-size`: una STRING legata alla component property con `createVariableAlias`. Scope vuoti: è un driver, non un valore da scegliere a mano. Resta fuori dal modello la larghezza (a xs il kit espande il bottone: 359,5 a 767).

**`fedbar/padding-left`** — Il kit non lo scrive come padding ma come MARGINE NEGATIVO sul wrapper: `#content-fedbar .content-fedbar-wrap { margin: 0 -6px 0 -10px }` sotto 768 (core.css:12715) e nella banda chiusa 768-991 (:13736); da 992 vale `margin: 0 -6px 0 0` (:8221). Il container ha 12 di gutter, quindi il reso è 12 − 10 = 2 a xs e sm, 12 da md — verificato dal DOM su tre pagine. Il gemello a destra (−6) è già modellato dal `paddingRight` a 6.

**`fedbar/show-login-label`** — Nel kit lo span porta solo `sr-xs-only`: si vede da sm. Misurato: l’oggetto è 169,16 a 768, 1024 e 1334. A xs la fedbar non rende affatto.

**`logo/width`** — La `.navbar-brand` del kit, non l’artwork. core.css:8495-8500 dichiara `width:194px`, che coincide con la dimensione intrinseca di `logo-poste-italiane.png` (194×25, @2x 388×50). A xs (:12786-12796) diventa `width:auto` + `max-width:9.375rem`: misurato dal DOM 150×19,33. Il marchio Figma ha un rapporto d’aspetto diverso da quello del kit (7,40 contro 7,76), quindi il box si riproduce con un frame di questa larghezza e il logo centrato dentro: allargare l’istanza lo stirerebbe.

**`main/show-label-user`** — `navbar-content-default-logged.html:61` dà allo span `navbar-object-login sr-xs-only sr-sm-only`, quindi si vede da md. ⚠ NON è lo stesso della fedbar: lì lo span porta il solo `sr-xs-only` e si vede già a sm — quello è `component/header/fedbar/show-login-label`. Le due barre hanno due regole diverse, e le pagine le usano in esclusiva: `myposte/*` ha solo la navbar loggata, `appuntamenti-home` solo la fedbar loggata. Misurato dal DOM il 27/08: sulla fedbar il nome rende 114,72 già a 768.

**`main/show-left-group`** — Il gruppo di sinistra esiste solo da sm, negli ambiti my e vol. Nel kit è letterale: in `navbar-content-default-logged.html` il wrap di sinistra porta `hidden-xs`, e in `navbar-content-app.html` quel wrap è commentato del tutto. Conseguenza voluta: a xs il brand diventa il primo elemento e va a sinistra (logo a x=18 su myposte, login e form-01, sia a 375 sia a 767); da sm il gruppo torna e il brand si ricentra (287 a 768, 399 a 992, 503 a 1200).

**`main/show-search`** — Lente nella navbar, visibile a TUTTI i breakpoint: misurata dal DOM il 31/07 su home e landing a 375 e 767 — cerchio `.icon-round-yellow` 32×32 `#FFF47E`, a 16px dal bordo destro. Valeva `false` a xs: la lente spariva dalla board xs, dove il kit ce l’ha.

**`menu-icon/padding-x`** — A xs `#content-navbar .navbar .nav > li .navbar-object-mainmenu span.icon` vale `width:auto; padding:.25rem 0` (core.css:12721), quindi il cerchio si stringe sul glifo: 24 invece di 32. Da sm torna `.25rem` su quattro lati (:7811). Vale SOLO per il mainmenu: la lente ha `.icon-round-yellow` senza il modificatore xs e resta 32 a ogni banda.

**`show-assistenza-label`** — Visibile SOLO a lg. Non è di una barra sola, ed è letteralmente la stessa regola in due punti — lo span porta `sr-xs-only sr-sm-only sr-md-only` sia nella fedbar (`header-content-fedbar.html:62`) sia nella navbar loggata. Per questo il nome non nomina la barra. ⚠ La barra slim del flusso ha invece la sua regola (`sr-xs-only sr-sm-only`, cioè da md): è `component/header/slim/show-label-help`, una seconda ancora e non una convergenza.

**`slim/show-label-close`** — Misurato al CONFINE sul DOM (`.navbar-object .obj-label`): 991 → larghezza 0, 992 → 57,88, quindi l’etichetta compare da md, non da sm. Il valore `sm` era `true` ed è stato corretto il 12/08: si vedeva «✕ Chiudi» dove il kit rende la sola icona, ed è uscito dalla lettura regione per regione di `form-02 sm`.

**`slim/show-label-help`** — `navbar-content-app.html` e `-app-flusso.html`: lo span porta `sr-xs-only sr-sm-only`, quindi compare da md. Misurato dal DOM il 31/07 su `form-01`: 1×1 a 375 e 768, 85,4×20 a 992 e 1200.

**`top/show-actions`** — Azioni a destra nella fedbar (Assistenza, Area personale), visibili a TUTTI i breakpoint: misurate dal DOM il 31/07 su home a 375 e 767. A xs sono icone senza etichetta — le label le governano gli altri token. Valeva `false`: a xs spariva l’intero gruppo.

**`top/show-bar-from-sm`** — Presenza della fedbar sulle pagine che le danno `.hidden-xs`. Ancora: `pages/posteit/banner.shtml:22`, UNA pagina su 37 (le altre 34 hanno `class="content"` e 2 `content hide`). COME SI CONSUMA: si aliasa sulla property d’istanza `show-top-bar` del set `header`, cioè l’interruttore di pagina viene guidato dal token per modo invece che scritto a mano banda per banda. Legata sui quattro frame di `banner`. ⚠ Ripristinata il 27/08 dopo una deprecazione sbagliata.

**`wrap/padding`** — `tech/grid/margin` (12) meno i 6 del `margin: 0 -6` di `.navbar-wrap`. Il contenuto dell’header sborda di 6 oltre il padding del container su ENTRAMBI i lati: misurato dal DOM 08/08, gruppo destro a 408 su un viewport di 414 e a 1176 su 1200.

**I tre token superati**, che restano nel file marcati e non cancellati: `main/show-label-menu` — «il bottone Menu non nasconde un’etichetta: cambia FORMA — a xs il ramo collapsed (icona 24×32 senza cerchio), da sm il ramo extended (cerchio giallo 32 + etichetta). La presenza dell’etichetta è una conseguenza del ramo, non una domanda a sé» (27/08); `menu-icon/bg` — «il cerchio dietro l’icona non è un fondo che diventa trasparente a xs: a xs il ramo collapsed non ha proprio il cerchio. Il token modellava la vecchia forma a nodo unico» (27/08); `slim/show-label-notify` — «senza ancora nel kit: nella testata di flusso non esiste né l’etichetta notifiche né la campanella. I quattro modi valgono false, cioè il token non ha mai reso niente» (27/08).

## `component/footer`, `content-wrap`, `form`, `form-row`

**`footer/extra/gap`** — `.base-footer .mt-3 .mt-sm-0` — 16 a xs, 0 da sm (footer-content-extra.html:13). A xs il blocco link sta SOTTO il logo «Crescere sostenibili»; da sm gli sta a destra e la spaziatura la fa la riga.

**`footer/info/padding-y`** — `my-4 my-md-3` sulla `.row` di `footer-content-info.html`: 24 a xs/sm, 16 da md. Misurato dal DOM su `home` a 414/767/768/991/1024/1334: blocco `.content-footer-info` = 380/380/346/346/500/500, riga interna 332/332/298/298/468/468. Il margine NON collassa fuori dalla banda gialla (lo ferma il padding di `.col-sm-12`), quindi in Figma è padding del Row che dipinge.

**`footer/main/gap`** — Distanza fra il logo Poste e la `.social-bar`. A xs è `.mb-3` = 16 (impilati); da sm è `.me-sm-5` = 32 (affiancati). footer-content-main.html:6.

**`footer/main/logo-slot-height`** — DUE meccanismi diversi, stesso ruolo: a xs 24 = line-box di `.wrap-logo` (line-height 24 attorno a una img inline alta 16); da sm 32 = 16 dell’immagine più `.my-sm-2`. Misurato dal DOM, non dedotto dal CSS.

**`footer/main/padding-y`** — `.content-footer-main > .row.my-3.my-sm-4` — 16 e 24. Misurato dal DOM su `myposte/index` e `vol-01`: fascia gialla alta 104 a xs e 80 da sm.

**`content-wrap/padding-x`** — Non è una proprietà del componente `content-wrap` (che ha 1486 istanze, quasi tutte senza padding): è l’utility `px-3 px-sm-0` scritta nel markup, e nel kit la portano DUE pagine sole — `cerca-mappa` e `cerca-risultati-luoghi`. Esiste perché il valore era letterale su una e assente sull’altra. Ancora: core.css:2201 e :3117.

**`form/label/margin-bottom-with-icon`** — 5,1875 a xs e 1,1875 da sm. È la SOMMA di due cose che Figma non sa legare separate allo stesso campo: il `margin-bottom` della label (4, core.css:4818), azzerato da sm da `.form-inline .control-label` (bootstrap.css:2948), più 1,1875 costante di crescita della line box, che l’`img` inline dentro lo `span.icon` aggiunge alla legend (`.label-like .icon img`: width 1.25rem, padding-bottom 4 — core.css:4967).

**`form-row/breakpoint`** — Pilota dal modo l’asse `breakpoint` di `form-row` (sm-md-lg | xs). PERCHÉ SERVE: la variante xs impila le colonne conservando il contenuto degli slot (112 → 204, misurato), ma nessuno la muove traducendo una schermata: a 360 le due colonne restavano affiancate a 131 dove ne serve una piena da 302, e da lì uscivano gli altri sbordi. Nelle 204 bande `form-row` non ha consumatori: vive nelle ricomposizioni dello stress test. Verbale: RESIDUI §72z-delta.

## `component/hero`

**`a/min-height`** — `min-height` della sezione in Concept A: l’immagine è fuori flusso e non la alza. Misurato dal DOM su `a01` e `a06` alle quattro larghezze: 310 · 240 · 310 · 310 — ⚠ a xs vale 310, non 0 come diceva questo token fino al 27/08 (rampa sfalsata di una banda). Vale per `concept-a` e `concept-a mode-promo`, NON per Concept B, dove il DOM dà `min-height: 0` perché lì la colonna immagine occupa spazio davvero. ⚠ Non morde con il contenuto attuale.

**`breadcrumb/show`** — Compare da md. Kit: `div.col-sm-7.hidden-sm.hidden-xs` nelle 11 pagine `scheda-concept-*`. Diverso da `component/breadcrumbs/responsive-show`, che è `hidden-xs` soltanto.

**`heading/margin-top`** — `#content-abstract h1` ha `margin-top: 24px` da md e 0 sotto (core.css:12930 lo azzera a xs) — e siccome `.abstract` non ha padding né bordo, quel margine COLLASSA fuori e sposta in giù l’intero blocco. In Figma i margini non collassano: qui è un padding-top sul contenitore.

**`padding-bottom`** — `#content-abstract` — core.css:8658 (40) e :12882 (16 a xs). Diverso da `component/abstract/padding-bottom`, che vale 32 a sm perché modella `#content-abstract:not(.concept-a,.concept-b,.concept-app)` (:13746).

**`picture/a-offset`** — Padding-top del portatore `pic-holder`, che sta a y = −120 dentro la colonna: il bordo alto del pallone cade a −120 + questo valore, cioè −75,6 / −50 / −100 / −100 come il kit (core.css:8714, 13755, 12955). Non è una misura del kit: è la conversione di una posizione negativa in un padding positivo, l’unica forma che una variabile per modo può assumere in Figma.

**`picture/a-circle-offset`** — Padding-top del portatore `circle-holder`, che sta a y = −60: il cerchio celeste cade a −60 + questo valore, cioè +20 / +40 / +40 / −10 (core.css:8753, 12973, 13758, 14069).

**`picture/a-circle-size`** — Lato del cerchio celeste dietro il pallone (`bg-circle-source.png`). Kit: `#content-abstract.concept-a picture::before`. NON è parte dell’asset: lo disegna il componente.

**`picture/a-size`** — Lato del pallone fotografico di Concept A. Kit: `#content-abstract.concept-a picture img` — core.css:8812 (526), :12993 (340 a xs), :13765 (375 a sm), :14077 (500 a md).

**`picture/b-column-min-height`** — Kit: `#content-abstract.concept-b .abstract-wrap` — core.css:8745, :13769, :12942 (auto a xs).

**`picture/b-height`** — Kit: `#content-abstract.concept-b picture img max-height` — core.css:8817 (470), :13772 (370), :13001 (270).

**`picture/b-width`** — NON è una misura del kit: il kit vincola solo l’altezza e la larghezza segue in proporzione all’asset. Questi valori sono quelli dell’asset di esempio 580×470 (767×270 a xs). Sostituendo l’asset va rimisurata: l’invariante è `b-height`.

## `component/main`

**`card-grid/row-gap`** — Gutter VERTICALE di una griglia di card: `.row-group.row-fix` `margin-bottom` −24 (core.css:7786-7789), −16 a xs (:12704-12706), compensato dal `margin-bottom` della card. In auto-layout è il `counterAxisSpacing` della riga che va a capo. Il gutter orizzontale è `tech/grid/gutter-width`.

**`content-bg/default/padding-bottom`** — `.content-wrap.content-bg { padding-top: 32px }` (core.css:8010); `.content-bg { padding-bottom: 32px }` (:8014). Non responsive.

**`content-bg/grid/padding-bottom`** — Somma di due misure che in Figma cadono sullo stesso lato: `.content-bg` padding-bottom 32 più il `margin-bottom` di `.row-group.row-fix`, che vale −24 (core.css:7786) e −16 a xs (:12705). Rende 16 a xs e 8 da sm, cioè lo spazio sotto l’ultima card dentro un `.content-bg` è sempre 32. Gemello di `card-grid/row-gap`, che porta lo stesso margine col segno opposto.

**`heading/margin-top` e `heading/margin-bottom`** — `h1,h2,.h1,.h2,.title-*` — core.css:247-256 (`margin-top: 24px; margin-bottom: 8px`). Non responsive: nessuna media query li riscrive. Su `.content-heading` il margin-top è azzerato dal primo wrap di un `.content-multiwrap` (:8131); il margin-bottom resta.

**`multiwrap/adjacent-margin-top`** — `.content-multiwrap + .content-multiwrap` `margin-top: −32px` (core.css:8196). È una regola di ADIACENZA, non una proprietà della classe: il primo `.content-multiwrap` di un main non la prende, e su landing e premium il confine reso è −16 a xs, −8 a sm, 0 da md. Si porta come `itemSpacing` negativo sul contenitore che avvolge la coppia.

**`multiwrap/first-margin-top`** — `.content-multiwrap.content-multiwrap-pattern .content-wrap:first-of-type { margin-top: 28px }` (core.css:8148). Sta FUORI dal box dipinto: in Figma va sul padding dello slot Wrap di `content`, non sul wrap, che ha lo sfondo.

**`multiwrap/first-padding-top`** — Stessa regola (:8148), `padding-top: 16px`: sta DENTRO il box dipinto.

**`multiwrap/first-padding-bottom`** — `.content-multiwrap .content-wrap:first-of-type:not(.content-bg) { padding-bottom: 16px }` (core.css:8119-8121): la riga sopra (:8115-8117) azzera il padding-bottom di TUTTE le prime fasce, questa lo rimette a 16 solo su quelle senza sfondo. Misurato dal DOM su `assistenza-home` a 1200.

**`multiwrap/last-margin-bottom`** — `.content-wrap:last-of-type { margin-bottom: 32px }` (core.css:8153), fuori dal box dipinto come il gemello in alto.

**`multiwrap/last-padding-top`** — `.content-multiwrap .content-wrap:last-of-type { padding: 16px 0 32px 0 }` (core.css:8123-8125), lato superiore. Attenzione: se l’ultima fascia segue un’altra `.content-bg`, la regola :8127 riporta il padding-top a 0 — è il caso della fascia «Altri servizi» di `assistenza-home`.

**`multiwrap/padding-y`** — `.content-multiwrap.content-multiwrap-pattern { padding: 1px 0 }` (core.css:8144). È l’1px che impedisce al margine del primo `.content-wrap` di collassare fuori dal blocco. In Figma i margini non collassano, ma il pixel c’è nel render: il blocco è 2px più alto del suo contenuto.

**`multiwrap/padding-bottom`** — Somma di due misure sullo stesso lato: l’1px anti-collasso più il `margin-bottom` del `.content` (core.css:7993 = 32, :13603 = 24 a sm, :12712 = 16 a xs). Vale 1+16 · 1+24 · 1+32 · 1+32. Se serve il solo margine, è `component/main/section/margin-bottom`.

**`multiwrap/padding-bottom-before-multiwrap`** — Piede di un `.content-multiwrap` seguito da un ALTRO `.content-multiwrap` (landing e premium: mode-dark → form). È quel che resta dopo aver distribuito le spaziature dove le mette il kit: 32 sopra il titolo e 8 sotto, e il `margin-top` di `.row-space` sopra le righe di card. Il margine del blocco si fonde col `margin-top: −32` del successivo, e la somma è NEGATIVA a xs e sm — il kit fa sovrapporre i due blocchi di 16 e 8 px, dentro il piede del primo, che infatti va a 0.

**`multiwrap/pattern-band-height`** — `.content-multiwrap-pattern .content-wrap:first-of-type::before` e `:last-of-type::after { height: 28px }` (core.css:8157-8173), con `background-image bg-pattern-content-0N-cyan.png` a cavallo del bordo. Disegnata dal 19/08 come `.content-multiwrap-pattern`, e dal 28/08 le quattro varianti hanno l’altezza legata a questo token: prima era un 28 letterale.

**`outcome/background`** — core.css:4782 e :6687; `#content-outcome` giallo `#eedc00` a xs, trasparente da sm. Il colore cambia col modo senza variante breakpoint.

**`outcome/padding-top` e `padding-bottom`** — `#content-outcome { padding: 64px 0 }` (core.css:4782), e dentro `@media (max-width:767px)` diventa `padding: 32px 0 40px 0` (:6687-6690), la stessa regola che gli dà il fondo giallo. ⚠ La descrizione precedente diceva «non responsive: nessuna media query lo tocca»: era falsa, ed è il motivo per cui a xs il blocco era alto 56px di troppo.

**`paragraph/cell-margin-bottom`** — Stacco sotto una `.col-sm-12` con `mb-3` che contiene un `p`. Sono DUE margini: 16 sulla cella e 8 sul paragrafo. A xs la cella non galleggia, il margine del `p` esce e COLLASSA — max(8,16) = 16; da sm la cella galleggia (BFC), l’8 resta dentro e si SOMMA — 24. Misurato dal DOM su `cerca-spedizioni`.

**`row-space/margin-top`** — `.row-space` — core.css:7791 (24), riscritto a 16 da :12709 (xs) e :13600 (sm). Sommato al `margin-bottom` 8 dell’h2 dà i 32 misurati a lg.

**`section/last-padding-bottom`** — `main .content:last-of-type:not(.content-multiwrap) { padding-bottom: 40px }` (core.css:8006). Non responsive: misurato uguale a 375·768·992·1200.

**`section/margin-bottom`** — `.content { margin-bottom }` — core.css:7993 (32), :13603 (24 a sm), :12712 (16 a xs). Misurato dal DOM su 54 pagine × 4 larghezze. Il valore md/lg era 24 ed è stato corretto il 07/08 con zero consumatori.

## `component/offcanvas`

**`padding-left`, `padding-right`, `padding-top`, `width`, `obj-gap`** — Misurati dal DOM col drawer APERTO: il kit lo rende chiuso su tutte e 50 le pagine, quindi nessuna misura statica lo vede. La sonda: `node tools/gate/sonda_dom.mjs --pagina=cerca --js="document.querySelectorAll('.side-offcanvas').forEach(e=>e.classList.remove('side-offcanvas-close'))"`. Ancora: `.side-offcanvas` / `.right-side-offcanvas`, core.css 11993-12119 e 12831-12848. La larghezza è 548 da sm e `100vw` a xs, dove il 414 è il viewport di prototipazione: su un frame xs più largo il pannello va messo a FILL. `obj-gap` è il distacco fra i blocchi `.side-offcanvas-obj`, e anche fra il titolo `h2.title-large` e il primo blocco, perché nel kit il margine del titolo vale lo stesso numero.

**`close-right` e `close-top`** — La X (`.close.close-side-offcanvas`, 24×27, glifo `sprite.svg#009a-close-m`) sta a `x = W−44` / `y 20` a xs e `x = W−46` / `y 36` da sm. In Figma `x` e `y` non si legano a una variabile: il portatore è un frame `close-wrap` ABSOLUTE largo quanto il pannello, allineato a destra, col padding legato a queste due.

**`intro/flow-gap`** — È NEGATIVO perché compone due cose: il `margin-bottom` della banda (0 a xs, 24 da sm) MENO il `padding-top` del drawer (60 a xs, 84 da sm), che il contenuto scorrevole riapplica per conto suo. La differenza vale −60 a tutte e quattro le bande, ma resta una coincidenza del kit: se una delle due rampe cambiasse, l’altra non seguirebbe. È la controparte Figma del margine negativo con cui il kit fa uscire la banda dal padding del drawer.

**`intro/illustration-width` e `-height`** — `background-size` 160px a xs e 210px da sm (myp.css, `#menu-profilo .side-offcanvas-content-fixed`), ancorata a `right bottom 12px`. L’altezza è derivata a rapporto costante: l’asset `bg-sidebar-profilo` è 210×145 (@2x 420×290), quindi 160 di larghezza rende 110,48.

**`intro/padding-bottom`** — `.side-offcanvas-content-fixed`, core.css 12054-12063: `padding 84px 24px 0 48px` da sm e `60px 0 24px 24px` a xs. Il valore inferiore è l’unico dei quattro che non coincide col padding del drawer, perché a xs il kit sposta lì il distacco che da sm porta come `margin-bottom`.

**`intro/width`** — Nel kit sta in una `col-xs-9` dentro una `.row` annidata: vale `0,75 × (larghezza del wrap + 24) − 24`, cioè `0,75 × wrap − 6`. Wrap 390 a xs e 476 da sm. Figma non sa esprimere una frazione di riga, quindi il numero è per modo.

**`summary/padding` e `summary/padding-bottom`** — `.box-summary.box-rack.box-cyan` del drawer Profilo (`right-side-offcanvas-profilo.html`): 16 a xs, 24 da sm, misurato su `myposte-index` col drawer aperto. Il lato inferiore è il padding meno i 16 del `margin-bottom: -16` della `.row.row-fix` che ci sta dentro, che lo assorbe: 0 a xs e 8 da sm. Non è un valore scelto: è una differenza.

## `component/panel`

**`collection-link/heading-gap`** — Stacco fra l’h2 e la lista dentro `.main-pills-collection-link`. Non è un valore solo: sono DUE margini — `h2 { margin-bottom: 8 }` e `ul.list-arrow { margin-top: 8 }` — in due `col-md-12` diverse. Sotto 992 la colonna non galleggia, i margini escono e COLLASSANO a max(8,8) = 8; da md la colonna galleggia (BFC), ognuno resta dentro la sua e si SOMMANO a 16. Misurato dal DOM su `cerca-spedizioni`: riga 388 (xs) · 604 (sm) · 396 (md) · 396 (lg).

**`collection-link/item-min-width`** — Voce di `.list-tailback.list-arrow.list-arrow-large` AL NETTO del gutter: nel kit il `li` è largo metà della `ul`, che sborda di 12 per lato (`margin: 0 -12px`, core.css:10940), e porta `padding: 4px 12px 4px 40px` (:10945). Il gutter fra le due colonne è quindi 24, e va sull’`itemSpacing` della lista, non dentro la voce.

**`heading/font-size` e `heading/line-height`** — La `h2` dentro `.main-pills`. Alias al gemello responsive `semantic/typography/heading/{size,line-height}/medium`: 24/36 fino a md e, a lg, alias verso Typography Variant, che in modo pop vale 28/42. ⚠ Prima aliasava `typography/heading/size/large`, che è 28 COSTANTE: il kit invece dà 28/42 alla h2 della pillola SOLO sotto `.display-pop` (core.css:14393, `/* Pop generic */`, che elenca `.panel-cards-detailed`, `-detailed-bg`, `-default-call`, `-trendy` e `.main-pills`). Senza pop resta 24/36 — è il caso di `premium`.

**`lead/font-size` e `lead/line-height`** — Il `p` dentro `.main-pills-lead`: 20/28 da sm (core.css:9663), 16/24 a xs (:13459). ⚠ Da sm NON si può aliasare `typography/body/size/large`: quella rampa a lg va a 24 sotto pop, e il kit esclude esplicitamente `.main-pills-lead` dal pop (:14419, `:not(.main-pills-collection-link, .main-pills-lead, :has(.panel-group-accordion))`). Il solo portatore piatto è il primitivo.

**`lead/padding-x` e `lead/padding-y`** — `.main-pills-wrap` dentro `.main-pills-lead`: `padding: 3.5rem 6rem` da sm (core.css:9659) e 16px a xs (:13456). Misurato sul DOM di `landing`: a 1200 il wrap è 1138 e la `.row` dentro 970, cioè 96+96 meno i 24 di margine negativo della riga. 56 non sta sulla scala di spaziatura del file (48 → 64), quindi il valore verticale è letterale.

**`lead/radius`** — `border-radius: 8rem` = 128 da sm (core.css:9652), `0.5rem` = 8 a xs (:13451), dove il kit la riporta al raggio della card. ⚠ [16/09] Da sm portava l’alias `radius/full` (999) e NON 128: le due cose rendono identiche solo finché il pannello è alto meno di 256 — sopra, il browser clampa a metà altezza e 999 diventa h/2, 128 resta 128. Messo il letterale: la scala dei raggi del file è 0·4·8·16·24·32·999 e un gradino da 128 non esiste, e un legame inventato nasconderebbe il buco.

**`margin-bottom`** — `.main-pills`: 32 di base (core.css:9508), 24 a sm in banda chiusa 768-991 (:13949) e 16 a xs (:13345). Rampa che NON cascata, stessa forma di quella di `.panel-cards`. Non è `component/main/section/margin-bottom`, che ha gli stessi numeri ma è il margine del blocco `main > .content`: due ancore diverse, due token.

**`outcome/description-width`** — Il `p` della descrizione è `col-sm-8 col-sm-push-2` di una riga ANNIDATA dentro la pillola, quindi fuori da `tech/grid/width/*`. Misurata dal DOM su `form-esito-01` a 414/768/1024/1334. A sm è più STRETTA che a md, ed è l’unica ragione per cui la pagina a sm è più alta: il testo va su tre righe invece di due.

**`outcome/padding-bottom`** — Padding del wrap (16 xs / 24 sm+) PIÙ gli 8 di `margin-bottom` di `p.btn-container`, che in CSS escono dal contenuto e in auto-layout non hanno altro portatore. Include: `pills-light-genericform-esito.html`.

**`padding-bottom`** — Nasce come duplicato accidentale di `component/main/gap` — Figma lo aveva chiamato «gap 2» — e veniva usato su `paddingBottom`, cioè per una cosa diversa da quella che il nome diceva. I suoi 6 legami stanno tutti sulla page Backup, che spariràquando finirà la conversione delle pagine: a quel punto va ritirato con lei. Non ripuntarli su `component/main/gap`, che a xs vale 4 invece di 16 e cambierebbe la resa.

**`table/margin-bottom`** — 24 · 24 · 32 · 32. Non è il margine delle pillole (16·24·32·32) né quello del wrap della tabella (24 costante, core.css:11764): in CSS i due margini COLLASSANO e vince il maggiore, quindi a xs il 24 del wrap batte il 16 delle pillole. In auto-layout i margini non collassano, per questo il massimo va calcolato qui invece di sommare due padding.

**`xs-basic/border-width`** — `.main-pills-xs-basic { border: none }` a xs (core.css:13361): a xs il pannello non ha bordo, e il bordo vale 2px di scatola — quindi il carrier è lo SPESSORE, non il colore trasparente. Da sm torna `stroke/default`.

**`xs-basic/padding-x`** — `.main-pills-xs-basic .main-pills-wrap { padding-left: 0; padding-right: 0 }` (core.css:13371-13374). Da sm il wrap torna al padding normale della pillola. Il padding VERTICALE non è toccato: resta `component/card/default/panel-padding`.

**`xs-basic/surface`** — `.main-pills-xs-basic { background-color: transparent }` a xs (core.css:13369), bianca da sm come ogni `.main-pills`.

**`panel-cards/glossario/equalize-min-height`** — Il `min-height` che `doEqualize` (utilita.js:315) scrive sulle `.panel-cards-default` del glossario: è `equalize-group-N`, uno per lettera. Misurato dal DOM su `glossario`: 312 a sm, 240 a md, 216 a lg — e a xs l’equalizzazione È SPENTA, quindi 0 e le card restano a contenuto (248 / 176 / 224 / 200). È un numero MISURATO, non progettato: nel kit lo calcola il JS sul contenuto vero, e va rifatto se il contenuto cambia.

## `component/section`

**`body/font-size` e `body/line-height`** — Testo corrente dentro `.main-pills` / `.box-editable-area`. Base 16/24; la regola `.display-pop … .box-editable-area p` che porta a 18/26 vive dentro `@media (min-width: 1200px)` (core.css:14375, :14418), quindi il pop vale SOLO a lg, dove il valore è un alias verso Typography Variant.

**`heading/{font-size,line-height,letter-spacing}`** — Rampa di `.content-heading`, l’intestazione di un blocco `main > .content`: 24/36/0,16 fino a md e 28/42/0,19 a lg. È INCONDIZIONATA, non dipende da `.display-pop`: il kit la dichiara in core.css:14377, dentro `@media (min-width: 1200px)` e sotto il commento `/* Pop - cross */`, col selettore della sola classe `.content-heading` — a differenza della regola gemella subito sotto (`/* Pop generic */`, :14393), che vuole il pop.

**`heading-h4/{font-size,line-height,letter-spacing}`** — `.h4.content-heading`: 20/28/0 fino a md e 28/42/0,19 a lg. È la QUARTA rampa di `.content-heading`, e sono tutte diverse: sola `.content-heading` → 24·24·24·28; con `.h1` → 28·28·36·48; con `.h4` → 20·20·20·28. A lg vince la regola `/* Pop - cross */`, che non è condizionata da `.display-pop` e batte `.h4` per ordine di sorgente a pari specificità (entrambe 0,1,0).

## Le famiglie piccole di `component/*`

**`input/otp/gap`** — 4 a xs e sm, 8 da md. Misurato sul DOM (`ui-elements-form`, `.input-group-otp .form-control`, `margin-right`) e confermato nel CSS: la regola base è `margin: 0 0.5rem 0 0` (core.css:5700) e DUE bande chiuse la riportano a `0.25rem` (:6710 e :6750). Il valore base è quello di md/lg.

**`level-range/value/padding-x` e `-active`** — `.level-range > li.level-value`: 8px di base, 3px a xs (core.css:13464); lo stato active a xs vale 5 invece di 3 (:13468). Da sm i due stati coincidono. Misurato su 7 esemplari di `gamma`.

**`list-file/item-min-height`** — Il `min-height` che l’equalizzazione JS scrive sulle voci della lista file di `documentale`: 0 a xs, 98 a sm e md, 78 a lg. ⚠ NON è una regola CSS, e cercarla in `core.css` non la trova: né `.list-file`, né il suo `li`, né il `.box-rack` annidato dichiarano un `min-height` in tutto il kit. Lo scrive `utilita.js:315 doEqualize`, scope `equalize-wrap-*` da `start-script.js:29`.

**`list-file/item/margin-bottom`** — `.list-file li { margin-bottom: 1.1rem }` (core.css:11067-11070) = 17,6px, non responsive. L’orizzontale è il gutter della griglia.

**`list-file/padding-bottom`** — Due cose diverse per banda sullo stesso portatore. A xs il wrapper ha `mb-3` = 16 e le quattro voci sono impilate, quindi sotto l’ultima non c’è margine. Da sm il wrapper ha `mb-sm-0` = 0, ma le voci vanno a due per riga e la SECONDA riga eredita il `margin-bottom: 17,6` della terza voce — l’ultima ha margine 0, la terzultima no. Totale 16 · 17,6 · 17,6 · 17,6.

**`list-icon/item-gap`** — `.list-icon li { margin-bottom: 1.1rem }` (core.css:10757), azzerato sull’ultimo (:10762) = 17,6px. Markup: `form-01.shtml:135-148`.

**`list/margin-top`** — `ul { margin-top: 8px }` (core.css:10717-10721), costante alle quattro bande. Non è `utility/spacing/2`: quello è ancorato al passo 2 delle classi di utilità, e usarlo qui renderebbe falsa la sua descrizione. Il margine inferiore della lista non sta qui: nel kit lo porta l’utility della singola istanza.

**`login/form-column/width`** — `.main-pills .col-sm-12.col-md-10.col-md-push-1.col-lg-8.col-lg-push-2` di `login.shtml`, larghezza di CONTENUTO. Misurata dal DOM a 375/768/992/1200: 317 / 298 / 336 / 330,66. È una frazione di una riga ANNIDATA dentro `.main-pills-wrap`, quindi fuori da `tech/grid/width/*`. ATTENZIONE: a xs e sm la classe che vince è `col-sm-12`.

**`map/height`** — `.map { height }` — cerca.css:15-21 (37,5rem = 600) e :96-98 (21,875rem = 350 sotto 768). L’embed cartografico è reso da un `background-image` statico (`map-example.jpg`): non esiste un componente di libreria.

**`map/margin-bottom`** — `.map.mb-4` = 24. Lo spazio NETTO verso il blocco successivo è 24 a tutte e quattro le larghezze perché il `.row-fix` (−16/−24/−32/−32) cancella esattamente il `margin-bottom` del `.content` (16/24/32/32): resta solo il `mb-4`.

**`media_wizard/grid/image-width` e `-height`** — `img.img-responsive` dentro `col-sm-3` di `pills-light-wizard-02`: naturale 200×120, `max-width:100%` sulla colonna, `height:auto`. Quindi vale min(200, larghezza contenuto della colonna) e l’altezza segue a 3/5. Perché è un valore per modo e non una proporzione: `img-responsive` è una PERCENTUALE del genitore, e Figma non la sa esprimere — `targetAspectRatio` non esiste su INSTANCE in questa versione dell’API.

**`pagination/gap`** — Il `margin: 0 2` di `li > a` a xs e `0 3` da sm, cioè 4 e 6. Misurato su `carte`: passo fra le voci 36,8 a xs e 38,8 da sm, con la voce larga 32,8. Partizione `xs | sm-md-lg`.

**`price/value/font-size`** — `.price-detail .price-value`: 36 a xs, 40 da sm. Ancora: core.css:11704 (2,5rem) e :13134 (2,25rem). Misurato dal DOM su sei pagine × 4 bande, senza eccezioni. L’interlinea invece NON varia (34 per la cifra, 26 per il resto). ⚠ La descrizione precedente diceva «non responsive».

**`price/supvalue/font-size`** — `.price-detail .price-supvalue` e `.price-currency`: 20 a xs, 24 da sm. Ancora: core.css:11696 e :11719 (1,5rem), :13128 e :13143 (1,25rem).

**`search-filter/button-width`** — Colonna del bottone «Filtri»: 110 a xs e 100 da sm. `assets-da/app/cerca/css/cerca.css:99-103` (6,875rem) e :126-130 / :150-154 / :178-182 (6,25rem). Sostituisce `component/cerca/filter/button-width`, che nominava la PAGINA invece del componente.

**`search-filter/track-width`** — Larghezza della pista delle chip filtro (`.content-filter-slider`), FISSA e dichiarata per BANDA CHIUSA: sm 32,1875rem = 515, md 42,5rem = 680, lg 53,125rem = 850. Sono `min-width … and max-width …`: NON cascatano, ognuna vale per sé.

**`stepper/margin-top`** — 0 a xs, 32 da sm. La prosa precedente diceva «per `feedback` (stepper)»: `feedback` è il nome della PAGE, non della famiglia.

**`tab/container/margin-bottom`** — `.default-nav-tabs-container { margin-bottom: 1rem }` (core.css:10485-10486) e `0.5rem` sotto 768 (:13538-13540): 8 a xs e 16 da sm.

**`table/cap/col-{1,2,3}-width`** — Tabella CAP (`cerca-risultati-luoghi`, `.table.table-striped` dentro `.main-pills-basic`). Le quattro colonne del kit sono PROPORZIONALI e costanti — 27,42 / 33,52 / 19,05 / 20,00 % — e l’auto-layout divide lo spazio libero in parti UGUALI, quindi le prime tre sono fisse e la quarta resta FILL. A xs la tabella tiene la larghezza intrinseca 603,55 dentro un contenitore che ritaglia (`.table-responsive` scorre).

**`table/col-spacing`** — Distacco fra due `col-sm-12` della pillola GenericForm-Table. Si scompone in due margini su elementi diversi: 32 del `mb-5` della colonna e 24 del `margin-bottom` della `.table-wrap` dentro. Da sm la colonna GALLEGGIA, quindi il secondo resta dentro e i due si sommano a 56; a xs non galleggia, il 24 esce e COLLASSA col 32.

**`table/column/label-width`** — Prima colonna (etichetta) di una tabella a due colonne. Misurata dal DOM su `approfondimento` (`table.table-bordered`, `table-layout:auto`): 280,17 · 309,88 · 337,36 · 414,56, cioè il 46,27% costante della larghezza. NON è una proporzione: Figma distribuisce lo spazio libero fra i figli FILL in parti UGUALI, quindi due celle FILL escono identiche.

**`table/viewport/border-width`** — Cornice del viewport di scorrimento: 1 a xs, 0 da sm. Misurato sul DOM (`approfondimento`, `.table-wrap.table-responsive`): a 375 il wrapper ha `1px solid #DDDDDD` sui quattro lati e la tabella dentro ha bordo 0; da 768 il wrapper non ha bordo e la tabella ha `1px #C6C6C9`. La cornice non compare e non sparisce: PASSA dalla tabella al contenitore.

**`table/caption/show-top-border`** — Il kit dà alla caption in ALTO di una tabella bordata un `border-top 1px #C6C6C9` SOLO sotto 768 (core.css:13562). Sulle caption `-bottom` la regola perde per specificità contro `.table-bordered caption.caption-bottom` (:11854, `border-top:0`), quindi l’effetto è solo su `placement=top`: misurato dal DOM il 05/08.

**`tile/padding-x` e `padding-y`** — ⚠ Rinominata da `component/tile/padding` il 13/08: il kit dà al tile padding ASIMMETRICO — `.panel-tile .panel-heading` è `16px 24px !important` (core.css:5747) e `8px 16px !important` a xs (:6713) — quindi una variabile sola per i quattro lati non può essere fedele.

**`tile/row/actions-padding-top`** — Scostamento dall’alto della freccia d’azione dentro `.tile-col-addon`, che porta `align-content-start align-content-md-center`: in cima sotto 992, centrata da md. Misurato dal DOM su `bacheca`: l’svg 24×24 sta a 9,64 dal bordo della `.tile-row` sotto 992 e a 22,81 sopra. Il carrier è un padding perché né `constraints` né `layoutAlign` sono esprimibili per modo. 26/08: valori 6,64/19,81 → 9,64/22,81.

**`tile/row/padding-right-actions`** — Spazio riservato a destra nella riga tile per la colonna Actions, che è ABSOLUTE ancorata in alto a destra. Il carrier è un padding perché `layoutPositioning` NON è legabile a una variabile: così la fedeltà si ottiene senza un asse breakpoint, che avrebbe raddoppiato le varianti. Misurato sul DOM di `bacheca` (scratchpad/tile-kit.json): a xs 16, cioè il solo `margin-right` del `.tile-col`.

**`toggle-group/inline/item-max-width`** — Traduce il `max-width` percentuale di `.form-inline .form-check` (`display: inline-block`, `max-width: 100%`, core.css:4912-4916), che Figma non ha: l’item hugga sul contenuto e si ferma qui, così un’etichetta lunga va a capo invece di sbordare e i due item si impilano, come fa il kit.

**`toggle-group/inline/padding-bottom`** — Coda sotto la riga dei radio affiancati. A xs la riga è alta 38 (label `margin-bottom` 4 + discesa 6 della riga inline); da sm il `.form-group` diventa `inline-block` con `vertical-align: middle` e il label perde il margine: riga 28, coda 0. Misurato su `form-privacy` a 390/768/992/1200: form-group 70 a xs, 60 da sm.

## Che cosa è cambiato, in una riga

383 descrizioni riscritte, lunghezza media da oltre 500 a **230** caratteri; la più lunga è 441
(`utility/spacing/3`, che porta due avvisi). Escono i valori per modo, la catena di alias e
l’elenco degli ambiti — tre cose che il pannello di Figma mostra già — più le misure dal DOM, le
righe di CSS e i verbali, che stanno qui. Entra, dove esiste, il discriminante contro il token
che gli somiglia.

**Ambiti stretti su 183 variabili**, nessun pixel mosso, misurando prima quali campi le consumano
davvero. Restano aperti i **19 BOOLEAN** — Figma non offre ambiti per quel tipo, quindi
`ALL_SCOPES` non è una scelta — e **vuoti i 7 driver STRING**
(`tech/breakpoint/infix`, `component/header/cta/label`, i due `button/group/responsive-*`,
`button/icon/responsive-size`, `abstract/funnel/breakpoint`, `form-row/breakpoint`): si aliasano
su una property e non vanno offerti in nessun elenco.

⚠ **Il difetto più grosso trovato qui**: le 24 descrizioni di
`tech/grid/width/{container,content}/col-*` portavano 2 400 caratteri identici a testa — 61 kb in
tutto — e dichiaravano ancora la base `743` a sm, cioè lo stato del file **prima della ribasatura
del 01/08**, che ha portato sm a 744 e xs a 767. Due mesi di stantio in ventiquattro copie, e
nessun cancello poteva vederlo: a essere falsa era la prosa.

## 25/09 (giro 422) — 27 costanti spostate fuori da `Responsive`

Decisione dell'utente (§73): in `Responsive` restano solo le costanti con un **fratello che cambia**. Le 27 senza
fratello variabile (stesso genitore nel nome) sono state ricreate — stesso valore, ambiti, descrizione e code syntax —
in `Component` senza il prefisso `component/` (26) e in `Semantic` come `spacing/padding/none` (la ex
`semantic/layout/padding/none`, lo zero che alla scala mancava). Ricollegati 3 legami di stile, 1335 sulle page di
libreria e 381 sulle 204 bande; zero legami vecchi su 138 505 + 39 903 nodi; vecchie cancellate (384 → 357). Mappa
vecchio → nuovo in `scratchpad/responsive-costanti/mappa-25-09.json`.

Restano in `Responsive`, dichiarate: `component/panel/heading/{font-size,line-height}` (alias a variabili di
`Responsive` che cambiano per modo, quindi costanti solo sul grezzo) e `tech/grid/{margin,gutter-width}` (membri della
griglia, che in `Responsive` ha 47 variabili per modo).
