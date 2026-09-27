# Revisione visiva delle 82 tavole «anatomia» — 27/09

Fonte: i PNG a scala 1 in `scratchpad/viz/anat/a_<id>.png` (sessione 0a25a041), legende da
`testi-attuali.json`. Guardate tutte e 82; le 8 tavole larghe 4340–4675 px sono state lette a
fette e misurate a pixel (inchiostro fino a x≈1115–1200, il resto è bianco).

Convenzioni: «stage» = area tratteggiata grigia con l'esemplare (quasi sempre larga 1115 e
posata a x=33). «Finisce sul bordo» = il filo del callout si ferma sul bordo del contenitore e
non raggiunge la parte che la legenda nomina, quindi si legge come un secondo richiamo al
contenitore.

## Difetti trasversali (valgono per molte tavole: si correggono una volta nel generatore)

- **T1 — tavola più larga del contenuto.** Lo stage è 1115 ma la cornice no. Casi gravi (≥ 400 px
  di bianco a destra): `hero-homepage` 4675 (≈3560 vuoti), le 7 di **Layout** 4340 (≈3150
  vuoti), `card-posteid-data` 2104, `card-trendy-single` 1884, `card-detailed-bg` e
  `card-default_call` 1804, `card-bg-default` e `card-bg-config-01` 1799, `text-field-otp`,
  `text-field-search` e `text-area` 1734, `navbar-object` 1732, `tab-vertical` 1696,
  `box-message-default-medium`, `-small` e `box-messages-standing` 1578. Casi lievi (125–195 px):
  le 5 di **Toggles** 1310, `card-picture` 1277 e le dieci a 1240 (`button-default`,
  `button-icon`, `button-group-chip`, `link-lever`, `card-reactive`, `card-comparison`,
  `card-service`, `card-wizard`, `card-default_news`, `card-appointment-office`). Da fare: la
  cornice hugga lo stage (1148 come le altre).
- **T2 — lo stage cambia larghezza da tavola a tavola**: 1115 quasi ovunque, 1150 `footer`,
  1160 `content`/`content-wrap`/`content-multiwrap`, 1200 `body`/`progress-bar`. Da fare: una
  larghezza sola.
- **T3 — il callout del «Titolo» (e simili) scende dall'alto e si ferma sul bordo superiore della
  card**, non sul testo: `card-default` 3, `card-bg-default` 2, `card-bg-config-01` 2,
  `card-detailed-bg` 2, `card-trendy-single` 2, `card-default_call` 2, `card-posteid-data` 2,
  `card-service` 2, `card-wizard` 2, `card-appointment-office` 2, `panel-showcase` 2, `panel` 2,
  `box-message-frame` 4, `box-message-head-my-poste` 3, `box-message-rack-payment-card` 3,
  `text-field-search` 2, `popover` 2. Da fare: allungare il filo fino all'inchiostro (o portare il
  callout a sinistra del testo, come fanno già `card-picture` e `card-reactive`).
- **T4 — callout in fila sul bordo SINISTRO che si sovrappongono al bordo dell'esemplare**
  (cerchio a 8–10 px dal bordo, ne morde il filetto): `card-picture` 2-3-4, `card-comparison`
  2…6, `drilldown-menu` 1-2, `box-message-head-my-poste` 2, `box-message-frame` 3,
  `password-requirement` 2.
- **T5 — testi segnaposto che ripetono il nome del componente o sono da sviluppatore**: «Card Bg
  config default», «Card Bg config 01», «Card Picture», «Card Reactive», «Card Detailed», «Card
  Trendy singola», «Card call», «Card wizard», «Pill showcase - Vetrina», «Box messages standing
  - Small», «Danger»; «Messaggio, con bottone, utilizzando col-xs-12, col-sm-8, col-md-9 in questa
  porzione.»; «primary button», «Close»/«Save changes», «Value», «List item», «Button label»,
  «Voce elenco». Da fare: contenuti plausibili del kit (come fanno già `card-default_news`,
  `card-appointment-office`, `steps`, `footer`).
- **T6 — lingua mista nei titoli di legenda**: `button-solid` (Container/Label/Icon), `text-field`
  (Label/Prefix/Supporting text/Trailing icon + «Bordo inferiore»), `text-field-otp`, `select`,
  `body` (header/main/footer minuscoli), `progress-bar` («layout» minuscolo), `card-default`
  («Container», «CTA») contro il resto in italiano. Da fare: un registro solo.

## Tavole con difetti

| page | anatomia | id | difetti concreti |
|---|---|---|---|
| Abstract | abstract-default | 23851:548 | **6 · Fascia** galleggia in alto a destra (x≈988, y≈303) nel vuoto: la fascia non ha contorno visibile perché ha lo stesso fondo dello stage, quindi il callout non punta a niente. Disegnare il contorno della fascia (tratteggio come in `content-wrap`) e agganciarci il 6 dal bordo sinistro. ~90 px di stage vuoto sotto il bottone. |
| Hero | hero-intro | 23851:38 | La peggiore del gruppo. **1 · Fascia** galleggia sopra-sinistra del titolo nel vuoto. **3 · Titolo** e **4 · Sottotitolo** stanno a destra (x≈655) e i fili finiscono nel bianco fra testo e foto, 150 px dopo la fine del titolo: portarli a sinistra del testo. **2 · Immagine** punta al bordo della bolla azzurra, non alla foto. **5 · Vantaggi** (slot Advantage = blocco prezzo in basso a sinistra) punta alla bolla sotto la foto, a 400 px dal prezzo: spostarlo a sinistra di «Advantage 7,00€». L'elenco a spunte (che non ha numero) si sovrappone alla bolla («consegna» entra nel cerchio). |
| Hero | hero-homepage | 23851:319 | T1 estremo: 4675 px per 1115 di contenuto. **3 · Vantaggi** punta al disclaimer «Costo attivazione…» (y≈507) e non ai tre riquadri (y 413–490): alzarlo a metà dei riquadri. **4 · Immagine** è posato DENTRO la slide sopra lo scarabocchio arancione (x≈964): portarlo fuori a destra della slide. 1 e 2 impilati a 40 px, 2 dentro il padding della slide. |
| Buttons | button-solid | 23693:862 | **2 · Label** esce dal bordo destro del bottone e si ferma sulla pillola, non sul testo: si legge come secondo «Container». Portarlo sotto «Button label». **3 · Icon** sul primo esemplare finisce sul bordo inferiore, non sul «+». Il secondo esemplare ripete 1 e 3 senza 2. T6. |
| Buttons | button-default | 23834:38 | T1 lieve. **4 · Contenitore** punta al vuoto a destra di «Annulla» (xs): il contenitore non si vede (nessun fondo), quindi disegnarne il contorno tratteggiato o toglierlo. **1 · Rientro** idem, punta a 40 px d'aria a sinistra dell'icona senza nessuna quota. |
| Buttons | button-icon | 23834:163 | T1 lieve. **2 · Icona** si ferma sul bordo del cerchio secondary, non sul «+». **3 · Tipo** (property) punta solo al tertiary: i tre esemplari sono i tre tipi ma senza didascalia; mettere sotto ognuno «primary / secondary / tertiary» e togliere il 3 o farne un bracket sui tre. |
| Button groups | button-group | 23835:168 | **1 · Slot Buttons** punta al solo primo bottone, non alla riga: serve un bracket sui due bottoni. **2 · Stacco** (8 sopra e 8 sotto) punta al fianco sinistro del bottone a metà altezza: la quota è verticale, non si vede. Etichette «Button» segnaposto (T5). |
| Button groups | button-group-chip | 23834:697 | T1 lieve. **4 · Riga** esce dal bordo destro dell'ultima chip e si legge come un'altra chip; bracket sulla riga. **3 · Spunta** si ferma sul bordo superiore della chip «Uffici», non sulla spunta. Due «Selected» di fila e tre «Chip» come testo: segnaposto. |
| Links | link | 23834:278 | **3 · Riga** si attacca alla freccia finale del secondo link: si legge come «Icona». Portarlo sotto l'intera riga o come bracket d'altezza 24. |
| Links | link-lever | 23835:38 | T1 lieve. **3 · Icona** si ferma sul bordo superiore della pillola sopra la ⊗, non sull'icona. |
| Card | card-default | 23696:8031 | **2 · Tag** e **4 · Testo** stanno sul bordo DESTRO della card (x≈845) e i fili finiscono sul bordo, a 400 e 110 px dal tag e dal testo: spostarli a sinistra (come 1). **3 · Titolo** e **5 · CTA** finiscono sul bordo superiore/inferiore della card (T3). Quattro callout su cinque puntano al contenitore. «Tag label», «Button» segnaposto. |
| Card | card-bg-default | 23843:38 | T1 (≈685 px vuoti). T3 su 2. **4 · Immagine** finisce nel padding destro, a 20 px dall'illustrazione, ambiguo col contenitore. Titolo «Card Bg config default» e «Voce elenco» (T5). |
| Card | card-bg-config-01 | 23843:697 | T1 (≈685). T3 su 2. **4 · Immagine** si attacca al bordo destro della card sopra il pattern azzurro, 55 px dopo l'illustrazione: allungare il filo fino alla figura. Titolo «Card Bg config 01» + lorem. |
| Card | card-picture | 23843:826 | T1 lieve. T4: i cerchi 2-3-4 mordono il bordo sinistro della card. «Card Picture» + lorem + «Button label». |
| Card | card-reactive | 23843:960 | T1 lieve. Titolo «Card Reactive» + lorem. |
| Card | card-detailed-bg | 23843:1082 | T1 (≈690). **3 · Elenco** è posato DENTRO la card a destra (x≈915) e il filo finisce nel bianco a 75 px dall'elenco: portarlo a sinistra delle spunte. **5 · Azioni** stesso problema, ambiguo col bordo. T3 su 2; **4 · Vantaggi** finisce sul bordo inferiore. «Card Detailed» + lorem ripetuto tre volte. |
| Card | card-trendy-single | 23843:1321 | T1 (≈770). **4 · Soggetto** si ferma sul bordo destro della card, 130 px dopo il telefono: allungare fino al soggetto. T3 su 2. «Card Trendy singola» + lorem. |
| Card | card-default_call | 23843:1459 | T1 (≈690). **4 · Numero** galleggia fuori a destra fra le due righe (y 396), 40 px dopo il numero: agganciarlo al primo «06 1234 5678» o alla colonna col filetto. T3 su 2. «Card call» + lorem. |
| Card | card-comparison | 23843:1591 | T1 lieve. T4 su 2…6. **3 · Prezzi** finisce a 35 px dal prezzo vecchio (testo centrato, fili corti). La legenda **5 · Azioni** dice «I due bottoni» e l'esemplare ne ha uno. Stage alto 1240 con card larga 270: molta aria ai lati. «Button label», «lorem ipsum dolor sit amet» come nota. |
| Card | card-service | 23843:1842 | T1 lieve. **1** e **2** incastrati nell'angolo in alto a sinistra (cerchi a 100 px fra loro, fili a 70 px), 2 finisce sul bordo (T3). Titolo «Titolo». |
| Card | card-posteid-data | 23843:1981 | T1 (≈990 px vuoti). **Refuso nel contenuto**: «Dati dell'dell'Organizzazione» e «Visualizza dati dell'dell'Organizzazione». Le e-mail vanno a capo a metà parola («posteitalian / e.it») nei riquadri da 197: usare un indirizzo più corto o dichiarare il troncamento. Due campi identici «Nome utente». T3 su 2. |
| Card | card-wizard | 23843:2152 | T1 lieve. 1 e 2 affollati nell'angolo. Legenda **3 · Testo** cita i bottoni (has-CTAs) ma l'esemplare mostra un link senza numero. «Card wizard» + lorem. |
| Card | card-appointment-office | 23843:2923 | T1 lieve. T3 su **2 · Etichetta**; 1 e 2 affollati nell'angolo. Le tre icone azione (freccia, orologio, mappa) non hanno numero: o si numerano o si dice in 5/6 che fanno parte dell'indirizzo. |
| Accordions | accordion | 23846:38 | **4 · Contenuto** galleggia a destra (x≈948, y≈396) sotto la riga del contenuto, a 400 px dal testo: portarlo a sinistra di «Contenuto espandibile…». **5 · Presentazione** (presentation=pills) punta al filetto dell'item 3, ma l'esemplare NON mostra la presentazione a pannello: callout che descrive una cosa assente → aggiungere l'esemplare pills o togliere il 5. **1 · Voce** punta al titolo dell'item 1, ambiguo con 2: bracket sull'intera voce. |
| Boxes | box-message-frame | 23846:351 | **3 · Icona** è posato sul bordo superiore della fascia gialla (lo morde) e il filo è nero su giallo; **1 · Riquadro** punta al fianco sinistro della FASCIA, cioè alla parte 2: spostare 1 sul bordo destro del riquadro bianco. T3 su 4. |
| Boxes | box-message-head-my-poste | 23846:483 | **2 · Icona** morde il bordo superiore della fascia. T3 su 3. |
| Boxes | box-message-rack-payment-card | 23846:609 | T3 su 3 (finisce sul bordo sopra «Carta di debito»). Lieve. |
| Boxes | password-requirement | 23846:734 | Mostrato solo lo stato soddisfatto; la legenda 1 parla del grigio «altrimenti»: aggiungere il secondo esemplare. **2 · Bollo** morde il bordo superiore della riga. |
| Boxes | list-file | 23846:833 | Solo 2 callout: icona del documento, nome, bottone «Scarica», tag «File scaricato» e link non hanno numero, e la legenda 1 li cita. Numerarli (3 · Icona, 4 · Nome, 5 · Azione). |
| Carousels | banner-campaign | 23846:2179 | **1 · Pannello** (fondo #F2F8FF) punta al bordo sinistro della FOTO, non al pannello azzurro: spostarlo sul bordo destro. **2 · Slide** finisce sul bordo superiore della foto: 1 e 2 si leggono scambiati. |
| Carousels | carousel-services | 23846:2389 | **Icone sbagliate/duplicate**: «Invio pacchi» e «Bollette e pagamenti» hanno la stessa moneta, «Bollo auto» e «Ricariche telefoniche» lo stesso documento, «Preventivo luce e gas» una SIM. **2 · Riga** punta al fianco della prima voce (ambiguo con 1): bracket sulla riga. |
| Tables & figures | table-responsive-viewport | 23846:1657 | Esemplare incoerente: la prima riga del corpo ha la cella «Etichetta» grigia e in grassetto, le altre due no; non si vede nessun filetto fra le righe, mentre la legenda **2 · Riga** dice «filetto 1 #C6C6C9 fra le righe». **2** punta all'intestazione, non a una riga. **3 · Stile** galleggia a destra della riga 3 senza bersaglio. **4 · Viewport** punta al bordo inferiore di una cella: lo scorrimento non è mostrato (tabella più stretta della colonna). Da rifare. |
| Lists | list | 23846:1002 | Esemplari sbilanciati: il primo attaccato a sinistra (x≈135), il secondo a x≈655. **1 · Voce** punta al disco giallo, cioè alla parte 2 (Segno). **3 · Famiglia** galleggia sotto l'elenco a frecce. Nell'elenco arrow la freccia tocca il testo («→Voce elenco», gap 0 contro gli 8 dichiarati) ed è minuscola. Le voci check sono nere, grassette e sottolineate come link: non è la resa del kit. |
| Media | embed-video | 23846:2793 | **2 · Play**: cerchio e filo dentro il riquadro nero, filo blu scuro su nero invisibile. Lieve. |
| Media | media | 23846:1196 | **3 · Testo** finisce nell'aria a destra di «Poste.it.». Lieve. |
| Media | media_wizard | 23846:1294 | Il bottone «Accedi» ha l'etichetta sottolineata dentro un bottone pieno e galleggia fra testo e illustrazione; non ha numero pur essendo citato in 1. Lieve. |
| Summaries & showcases | box-summary | 23846:235 | **1 · Slot** punta all'aria fra le due righe; **2 · Campo** scende nell'aria sopra «Nome utente» (x≈388, l'etichetta finisce a 315); **3 · Famiglia** (property) punta al valore del cellulare: callout di una property senza resa. L'esemplare è la famiglia default, senza riquadro: sembra testo sciolto. Mostrare rack-grey o rack-cyan e mettere 3 come didascalia. |
| Summaries & showcases | tile | 23846:1903 | **3 · Riga** esce dal bordo destro del riquadro come 1 esce dal sinistro: 1 e 3 indicano la stessa scatola. **4 · Dettagli** punta al bordo inferiore ma lo slot Details non è aperto: punta a niente. Mostrare expanded=true o togliere 4. |
| Summaries & showcases | object-related | 23846:1566 | Lorem troncato («conse adipisicing»); **2** finisce nell'aria. Lieve. |
| Summaries & showcases | panel-showcase | 23846:2077 | Titolo segnaposto **«Pill showcase - Vetrina»**: «pill» è uscito dai nomi l'11/09. **3 · Testo** esce dal bordo destro della card; la sua legenda descrive il pannello («Il pannello bianco con padding 24…»), non il testo: nome e testo non coincidono. T3 su 2. |
| Progress | progress-bar | 23840:38 | **1 · Binario** punta all'estremo sinistro, dove il segmento giallo copre il binario: spostarlo sulla parte lilla a destra. **3 · layout** minuscolo (T6) e punta a un punto del secondo esemplare invece di fare da didascalia ai due. Cerchio 1 attaccato al bordo dello stage. |
| Progress | steps | 23840:252 | **1** e **2** impilati a 26 px sullo stesso pallino. Sotto l'ultimo pallino («Presa in carico») resta un tratto bianco di ~50 px visibile sul grigio: la legenda 2 dice che «ultimo=true lo toglie». |
| Progress | profile-completion-ring | 23840:418 | Esemplare da 50 px in uno stage da 1080: illeggibile a scala 1, «100%» tocca il bordo interno dell'anello. A 100% l'anello è sfumato (non pieno). Ingrandire (×2) o mostrare 3 valori (0/50/100). **2 · Percentuale** si ferma sul fondo dell'anello, non sul testo. |
| Messages | box-message-default-large | 23840:506 | **3 · Titolo** scende nel padding del riquadro a destra di «Danger» (x≈480, il titolo finisce a 409). Titolo «Danger» = nome del tono. |
| Messages | box-message-default-medium | 23840:625 | T1 (≈460). Testo da sviluppatore («…col-xs-12, col-sm-8, col-md-9 in questa porzione.»), bottone «primary button» minuscolo. **4 · CTA** morde il bordo inferiore del riquadro. 2 e 3 incastrati. |
| Messages | box-message-default-small | 23840:749 | T1 (≈460). Il testo dice «Messaggio, con bottone…» e il bottone non c'è: segnaposto sbagliato. Riga bianca su stage #FAFAFA: il contorno quasi non si vede. |
| Messages | box-messages-standing | 23840:852 | T1 (≈460). Titolo segnaposto «Box messages standing - Small»; latino finto su 11 righe. **2 · Corpo** posato sul pallino dell'elenco: il filo attraversa il bullet. |
| Outcome | outcome | 23840:962 | **1 · Titolo** e **4 · Azioni** finiscono a x≈290 dentro la card, 200 px prima del titolo e del bottone centrati: allungare il filo o portarli sopra/sotto. «Lorem ipsum», latino, «Button». |
| Text inputs | text-field | 23694:779 | I due esemplari non sono allineati: il secondo è 10 px più in basso («Field label» a y 264 e 274). T6 (quattro titoli inglesi e «Bordo inferiore»). Segnaposto «Field label», «placeholder text», «value text». |
| Text inputs | text-field-otp | 23838:38 | T1 (≈620). **Caselle quasi invisibili**: bianco con bordo #E2E2E6 su #FAFAFA, a scala 1 si vedono solo i trattini. **3 · Riga** galleggia 35 px dopo l'ultima casella. |
| Text inputs | text-field-search | 23837:408 | T1 (≈620). T3 su 2. |
| Text inputs | text-area | 23761:828 | T1 (≈620). **3 · Testo** è posato DENTRO il campo subito dopo «value text»: sovrapposto al contenuto; portarlo fuori a destra del campo. Frase d'apertura diversa dalle altre («I numeri rimandano alla legenda.»). |
| Toggles | toggle-single-checkbox-radio | 23761:865 | T1 lieve. **4 · Gruppo** punta al vuoto fra radio 1 e 2: bracket sui tre radio. **3 · Etichetta** attaccato alla fine di «Value», affollato con 1. Checkbox a destra disallineata (y 335 contro 293) e con un altro segnaposto («value text» contro «Value»). |
| Toggles | toggle-group | 23838:191 | T1 lieve. **2 · Slot Items** galleggia a x≈785, 300 px a destra delle opzioni: punta a niente; bracket sui tre radio. «Value» ×3. |
| Toggles | toggle-boxed-group | 23837:649 | T1 lieve. **4 · Descrizione** esce dal bordo destro del riquadro, 180 px dopo il testo (ambiguo con 1). **3 · Tag** è posato dentro il riquadro accanto al tag; **5 · Marchi** morde il bordo inferiore. **2 · Pallino** scende su «Value» e non sul radio (25 px a sinistra). «Value», «Lorem ipsum dolet sicut». |
| Toggles | toggle-single-switch | 23838:323 | T1 lieve. Interruttore da 36×16 a scala 1: minuscolo, i callout 1 e 2 si leggono appena; ingrandire. |
| Toggles | square-control | 23837:1041 | T1 lieve. Icona segnaposto (galleria immagini) per «Pacco». **3 · Etichetta** finisce sul bordo inferiore della tessera a destra di «Pacco». |
| Sliders | slider | 23837:157 | **1 · Pista** punta all'estremo sinistro, che è coperto dal riempimento blu: spostarlo sulla parte grigia. Il valore «50» sopra il pomello non ha numero. |
| Uploads | file-upload | 23837:1152 | **3** e **5** sono posati SUL tratteggio (lo coprono). **4 · Testo** sta a destra del tratteggio e il filo finisce a 135 px dal testo centrato: portarlo accanto a «Trascina qui…». |
| Headers | navbar-object | 23848:1042 | T1 (≈615). Esemplare da 90 px con quattro callout stretti intorno (2 e 3 quasi si toccano): ingrandire ×2. Mostrato su grigio invece che sulla barra gialla, quindi il tondo #FFF47E non ha il suo contesto; icona «+» segnaposto; sottolineatura sempre accesa mentre la legenda 4 dice «col mouse sopra». |
| Footer | footer | 23848:1685 | La frase dice «da sm in su» ma l'esemplare è l'accordion di xs (5 voci con «+»): le colonne dei link da sm non si vedono. Legenda a 7 colonne da ~130 px: «4 · Colonne dei link» va su 6 righe. **7** finisce nell'aria fra copyright e «Preferenze Cookie». Prima voce «Lorem ipsum» fra voci vere. |
| Tabs | tab | 23848:443 | **Esemplare tagliato**: l'ultima linguetta è troncata a «Et». **2 · Etichetta** finisce sul filetto di base (ambiguo con 3). Selezionata «Lorem» contro «Etichetta» per le altre. |
| Tabs | tab-vertical | 23848:672 | T1 (≈580). **2 · Voce** è posato dentro la colonna dopo «Da casa». Refuso «In ufficiopostale». Colonna bianca su stage #FAFAFA: il contorno non si vede. |
| Drilldown menu | drilldown-menu | 23848:1264 | T4 su 1 e 2 (mordono il bordo del livello). **3 · Voci** e **4 · Livello** puntano tutti e due al bordo del pannello bianco: 3 va a bracket sulle quattro voci. |
| Offcanvas | offcanvas | 23848:1150 | **Blocchi vuoti**: i due side-offcanvas-obj sono rettangoli grigi senza contenuto. **1** e **2** sono posati DENTRO il pannello (x≈316, bordo a 299). Pannello bianco senza ombra su #FAFAFA: i bordi non si vedono, e **4 · Pannello** punta a un bordo invisibile. |
| Wayfinding | .breadcrumbs | 23848:38 | Il titolo della tavola porta il punto («.breadcrumbs — anatomy»), unica fra le 82. **3 · Riga** scende sotto «Home privati», ambiguo con 1. |
| Wayfinding | pagination | 23848:294 | **3** e **1** affiancati a 38 px sopra «« 1». La legenda **4 · Estremi** dice «prima» e «dopo», l'esemplare mostra «Prima» e «Ultima». |
| Wayfinding | list-content | 23848:163 | **2 · Icona** punta a un pallino di 6 px mentre la legenda dice 24×24. Segnaposto inglese «List item» ×3 dove la frase promette «I nostri siti». 1, 2, 3 stretti sulla prima voce. |
| Wayfinding | navigation-lever-strip | 23848:1405 | **2 · Riga** galleggia 130 px dopo «App», nel vuoto. **3 · Scorrimento** punta sotto «Paga con Postepay»: lo scorrimento non si vede (la striscia ci sta tutta); mostrare la striscia tagliata al bordo. |
| Social | social-bar | 23848:1570 | **3 · Riga** si attacca all'icona e-mail, ambiguo con 2 · Canale. Lieve. |
| Modals | modal | 23840:1272 | Velo 990×1025 con la finestra che ne occupa un quinto: tavola alta 1516 per lo più grigia. **1**, **2**, **3** sono posati sul velo e i fili si fermano a x≈285, prima della finestra (293): puntano al velo, non a intestazione/corpo/azioni. Bottoni «Close» e «Save changes» in inglese, entrambi con l'icona «+». «Titolo modale», «Lorem ipsum». Ridurre il velo a un margine di 40–60 attorno alla finestra e portare i callout sul bordo della finestra. |
| Popovers | popover | 23840:1166 | T3 su **2 · Testo** (si ferma sul bordo del fumetto, si legge come 1). Latino finto. Lieve. |
| Layout | body | 23851:1185 | T1 estremo (4340 per ~1200). Tre rettangoli azzurri identici e alti uguali per header, main e footer: non si capisce quale sia quale senza leggere la legenda. Almeno un'etichetta dentro ogni slot e altezze diverse. Titoli di legenda minuscoli (T6). |
| Layout | panel | 23851:1282 | T1 estremo. **4 · Tono** punta al bordo inferiore: una property senza resa; mostrare default/accent/lead affiancati o togliere il callout. T3 su 2. |
| Layout | content-wrap | 23851:1475 | T1 estremo. **2 · Container** è posato nella banda chiara destra della FASCIA (x≈1000, dentro il tratteggio esterno): si legge come fascia. Portarlo fuori a destra. |
| Layout | content-multiwrap | 23851:1562 | T1 estremo. **I tre callout 1-2-3 si sovrappongono** (cerchi da 20 a 15 px di passo, a x≈65). L'esemplare è una striscia alta 60 px: «Fasce» (lo slot wraps) è vuoto e alto quanto un pattern. Esemplare da ricostruire con due fasce vere e i pattern sopra/sotto. |
| Layout | content | 23851:1388 | T1 estremo. **1 · Container** è posato dentro la banda del Blocco (x≈193, fra 97 e 225). |
| Layout | form-fieldset | 23851:1758 | T1 estremo. **3 · Separatore** punta al bordo del contenuto, ma il filetto non è disegnato: punta a niente. Accendere separator nell'esemplare. |
| Layout | form-row | 23851:1663 | T1 estremo. **3 · Banda** (property breakpoint) punta al fondo della seconda colonna: mostrare la variante xs impilata accanto e togliere il callout. |

## Tavole senza difetti (o solo T1 lieve / segnaposto innocuo)

- Cards · `card-default_news` (23843:2797) — solo T1 lieve.
- Progress · `stepper` (23840:147).
- Selects · `select` (23837:38) — solo T6.
