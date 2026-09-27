# Revisione visiva 2 delle 82 tavole «anatomia» — 27/09 (dopo la correzione)

Fonte: i PNG a scala 1 in `scratchpad/viz/anat2/a_<id>.png` (sessione 0a25a041), 82 su 82 guardati;
legende confrontate col disegno. Coordinate in px della tavola (origine in alto a sinistra del PNG).
Revisione precedente: `revisione-visiva.md`.

## Che cosa è migliorato

- **T1/T2 chiusi**: tutte le tavole sono larghe quanto il contenuto (658–1290), niente più bianco a destra.
- **T4 chiuso**: nessun pallino morde più il filetto dell'esemplare.
- **T3 chiuso a metà**: il filo del titolo ora arriva all'inchiostro su `card-bg-config-01`, `card-trendy-single`,
  `card-default_call`, `card-posteid-data`, `card-service`, `card-wizard`, `panel-showcase`, `box-message-head-my-poste` (2).
  Resta fermo sul bordo del contenitore su `card-default`, `card-bg-default`, `card-detailed-bg`, `panel`,
  `box-message-frame`, `box-message-head-my-poste` (3), `box-message-default-medium`, `popover`, `button-icon`,
  `button-group-chip`, `link-lever`, `profile-completion-ring`, `square-control` (v. sotto).
- La legenda a 14 px su 1–3 colonne si legge bene ovunque.

## Difetti trasversali rimasti (si correggono nel generatore, non tavola per tavola)

- **R1 — il filo si ferma sul BORDO del contenitore quando il bersaglio è dentro** (la regola «per i testi,
  all'inchiostro» non è applicata alle icone e ai testi che stanno a più di ~12 px dal bordo). 15 tavole, elencate sotto.
  Correzione: per ogni bersaglio TEXT/VECTOR/INSTANCE-icona calcolare il punto d'arrivo sull'`absoluteRenderBounds`
  del bersaglio, non sul primo antenato che dipinge.
- **R2 — filo orizzontale che BARRA un testo**: quando pallino e bersaglio stanno sulla stessa riga ma ai lati opposti,
  il filo attraversa l'inchiostro in mezzo (`accordion` 3, `select` 3, `toggle-boxed-group` 3,
  `card-appointment-office` 3). Correzione: il pallino va dal lato del bersaglio più vicino al bordo dell'esemplare
  (a destra per chevron, `+`, tag), mai dal lato opposto.
- **R3 — callout di property NON visive** (Famiglia, Stile, Tono, Presentazione, Breakpoint, Scorrimento, Layout, Dettagli):
  il pallino punta a un bordo qualsiasi. Dove l'esemplare non mostra la variante, la voce va in legenda **senza numero**
  (sotto un titoletto «Proprietà»), non come callout. Casi che ingannano: `accordion` 5, `list` 3, `box-summary` 3,
  `table-responsive-viewport` 3, `tile` 4, `form-fieldset` 3, `content-multiwrap` 1/3. Casi innocui (non segnati come
  difetto): `progress-bar` 3, `panel` 4, `navigation-lever-strip` 3, `form-row` 3, `button-icon` 3.
- **R4 — «Slot Items» puntato su un elemento singolo**: il filo arriva a una voce (stesso bersaglio del callout «Voce»),
  non al gruppo. `button-group` 1, `button-group-chip` 4, `carousel-services` 2, `toggle-group` 2,
  `navigation-lever-strip` 2. Correzione: bersaglio = lo spazio fra due voci (fx 0,5 dell'item spacing) o una graffa.
- **R5 — segnaposto rimasti**: «Button», «Button label», «Value», «Field label», «placeholder text», «value text»,
  «Etichetta/Valore», «List item», «Voce elenco», «Lorem ipsum…» e i titoli-nome-componente («Card Bg config default»,
  «Card Picture», «Card Reactive», «Card Detailed», «Card Trendy singola», «Card call», «Card wizard», «Pill showcase -
  Vetrina», «Box messages standing - Small»). 40 tavole.
- **R6 — lingua mista nei titoli di legenda**: `button-solid` (Container, Label), `card-default` (Container, CTA),
  `text-field` (Label, Prefix, Supporting text, Trailing icon), `text-field-otp` (Supporting text), `select`
  (Supporting text), `slider` e `progress-bar` (Track, Thumb), `toggle-single-switch` (Track, Thumb). E maiuscole
  incoerenti: «Slot items» (`list-content`) contro «Slot Items»; «Slot header/main/footer» (`body`).

## Tavole con difetti — CALLOUT

| page | anatomia | id | callout · che cosa non va · correzione |
|---|---|---|---|
| Abstract | abstract-default | 23851:548 | **6** galleggia nel vuoto (x 918, y 280): la sezione non ha contorno. Disegnare il contorno della sezione (tratteggio come `content-wrap`) e agganciarci il 6 dal bordo destro, a metà altezza. |
| Hero | hero-intro | 23851:38 | **1** nel vuoto sopra il titolo (y 270): stesso rimedio di abstract-default (contorno sezione). **5 · Vantaggi** punta alla riga vuota sotto l'elenco (y 584): il bersaglio è il blocco prezzo «Advantage 7,00€», portare il filo a x 149, y 655. **2** ha il pallino DENTRO la foto (x 917, y 427): portarlo fuori a destra della bolla (x ≥ 990) col filo al bordo della foto. |
| Hero | hero-homepage | 23851:319 | **3 · Vantaggi** punta al disclaimer «Costo attivazione…» (y 492): alzarlo a y 428, filo al bordo sinistro del primo riquadro. **4 · Immagine** finisce sullo scarabocchio arancione al bordo della slide (x 920): il bersaglio è il soggetto, filo fino a x ≈ 870, y 443. |
| Buttons | button-solid | 23693:862 | **2 · Label** si ferma sul bordo destro della pill (x 262): portare il pallino sotto la label (x 190, y 330) col filo all'inchiostro di «Button label». **3 · Icona** si ferma sul bordo inferiore (y 300) in tutti e due gli esemplari: filo fino al «+» (y 282). Il secondo esemplare ripete 1 e 3 senza dire che cosa mostra: toglierli o aggiungere in legenda «variante secondary». |
| Buttons | button-default | 23834:38 | **4 · Container** punta al «+» del secondo esemplare, cioè allo stesso bersaglio del 3: il contenitore non ha fondo, disegnarne il contorno tratteggiato (h 52) e agganciarci il 4. **1 · Padding** punta ai 40 px dopo «Annulla» senza nessuna quota: aggiungere una quota tratteggiata di 8 px fra label e bordo del contenitore. |
| Buttons | button-icon | 23834:163 | **2 · Icona** si ferma sul bordo del tondo (y 250): filo fino al «+» (y 268). |
| Button groups | button-group | 23835:168 | **1 · Slot Buttons** punta al solo bottone primario (R4): bersaglio = lo spazio fra i due bottoni (x 272, y 283), pallino sopra. **2 · Spaziatura** punta al bordo sinistro del bottone: disegnare la quota degli 8 sopra (o toglierlo, è R3). |
| Button groups | button-group-chip | 23834:697 | **4 · Slot Items** entra nell'ultima chip fino al testo «Chip» (R4): bersaglio = lo spazio fra due chip. **2 · Label** si ferma sul bordo inferiore della chip (y 292): filo fino a «Uffici» (y 280). **3 · Spunta** si ferma sul bordo superiore: filo fino alla spunta (y 270). |
| Links | link | 23834:278 | **3 · Container** punta alla freccia del secondo link, cioè a un'icona: il contenitore (alto 24, senza fondo) va disegnato tratteggiato e il 3 agganciato al suo bordo. |
| Links | link-lever | 23835:38 | **3 · Icona** si ferma sul bordo superiore della pill (y 250): filo fino all'icona (y 258). **2 · Label** si ferma sul bordo inferiore (y 280): filo fino a «Conto 001234». |
| Card | card-default | 23696:8031 | **3 · Titolo** si ferma sul bordo superiore della card (y 248): filo fino all'inchiostro (y 280) o pallino a sinistra del titolo. **2 · Tag** e **4 · Testo** finiscono sul bordo destro della card (x 610), il tag sta a x 155–233: portare 2 e 4 a sinistra (x 98) come l'1, fili al tag e al testo. **5 · CTA** si ferma sul bordo inferiore (y 487): filo fino al bottone (y 462). |
| Card | card-bg-default | 23843:38 | **2 · Titolo** si ferma sul bordo superiore (y 250): filo fino a y 280. **4 · Immagine** finisce nel bianco a destra della figura (x 820): filo fino a x 800. |
| Card | card-bg-config-01 | 23843:697 | **4 · Immagine** finisce sul bordo destro della card (x 845), 55 px dopo la figura: filo fino a x 790, y 365. |
| Card | card-detailed-bg | 23843:1082 | **2 · Titolo** si ferma sul bordo superiore (y 250): filo fino a y 283. **4 · Vantaggi** arriva alla nota «Lorem ipsum dolet» (y 615): il bersaglio è il prezzo, filo fino a «7,00€» (y 560). |
| Card | card-trendy-single | 23843:1321 | **4 · Soggetto** finisce sul bordo destro della card (x 845), 130 px dal telefono: filo fino a x 715, y 475. |
| Card | card-default_call | 23843:1459 | **4 · Numero** finisce nel bianco a x 820, 40 px dopo il numero: filo fino a x 785, y 346. |
| Card | card-posteid-data | 23843:1981 | **3 · Stato** finisce nel bianco a destra (x 820), lo stato sta a x 160–280: pallino a sinistra (x 98, y 338) col filo al tag verde. **4 · Campi** sale dal basso per 130 px e **attraversa il link del footer** («Visualizza dati…»): pallino a destra del terzo box (x 870, y 452). |
| Card | card-appointment-office | 23843:2923 | **3 · Tag** parte da sinistra e **barra «Nell'ufficio postale»** per 290 px fino al tag «170m» (R2), incrociando il filo del 2: portare il 3 sopra il tag (x 473, y 222) con filo verticale. |
| Accordions | accordion | 23846:38 | **3 · Indicatore** parte da sinistra e **barra «Accordion standard 1»** fino al «+» (R2). **1 · Voce** arriva al «+», cioè all'indicatore. Scambiare: 3 a destra sul «+» (dove oggi c'è l'1), 1 a sinistra sul filetto della voce (x 125, y 293). **5 · Presentazione** punta al filetto dell'ultima voce ma la variante pills non è disegnata (R3): togliere il numero. |
| Boxes | box-message-frame | 23846:351 | **1 · Box** arriva alla barra gialla, cioè allo stesso bersaglio del 2: agganciare l'1 al bordo destro del box (x 845, y 296). **4 · Testo** si ferma sul bordo superiore (y 250): filo fino a «Il tuo Cedolino» (y 264). |
| Boxes | box-message-head-my-poste | 23846:483 | **3 · Testo** si ferma sul bordo superiore (y 250), 25 px sopra il testo: filo fino a y 270. |
| Carousels | banner-campaign | 23846:2179 | **2 · Slide** arriva al titolo «Poste Guidare Sicuri»: la legenda parla dello slot Slide (immagine + pannello). Agganciare il 2 al bordo superiore della foto (x 300, y 250) o togliere l'ambiguità chiamandolo «Titolo». |
| Carousels | carousel-services | 23846:2389 | **1 · Voce** scende per 130 px **attraverso l'icona** fino alla label: fermarlo sul bordo del tondo (y 273). **2 · Slot services** punta alla label «Preventivo» della prima voce (R4): bersaglio = spazio fra prima e seconda voce (x 246, y 312). |
| Tables & figures | table-responsive-viewport | 23846:1657 | **3 · Stile** punta al testo «Etichetta» di una cella (R3): agganciarlo all'angolo della tabella o togliere il numero. |
| Lists | list | 23846:1002 | **1 · Voce** arriva al disco giallo e **2 · Segno** arriva al testo: sono **scambiati**. **3 · Famiglia** galleggia nel vuoto sotto la seconda lista (x 825, y 345) (R3): agganciarlo al bordo sinistro della lista a frecce o togliere il numero. |
| Media | embed-video | 23846:2793 | **2 · Play** scende per 170 px dentro il video nero: pallino a destra del video (x 800, y 429) col filo orizzontale al tondo — più corto e meno invadente. |
| Media | media | 23846:1196 | **3 · Testo** finisce nel bianco a destra di «Poste.it.» (x 318): filo a x 275. |
| Media | media_wizard | 23846:1294 | **2 · Illustrazione** finisce 25 px dopo l'illustrazione (x 860): filo fino a x 830. |
| Summaries & showcases | box-summary | 23846:235 | **2 · Campo** finisce nel vuoto a destra di «Nome utente» (x 284, y 255): filo a x 170. **1 · Slot** galleggia fra i campi senza contorno: disegnare il contorno dello slot. **3 · Famiglia** ha un filo di 490 px fino a «+39 12345678» (R3): togliere il numero o mostrare la famiglia `rack-grey`, che ha un box a cui agganciarsi. |
| Summaries & showcases | tile | 23846:1903 | **4 · Dettagli** punta al bordo inferiore del box, ma i dettagli non sono disegnati (expanded=false): mostrare `expanded=true` o togliere il numero. |
| Progress | progress-bar | 23840:38 | **1 · Track** arriva all'estremo sinistro, coperto dal segmento giallo: agganciarlo all'estremo destro della traccia (x 565, y 255). |
| Progress | profile-completion-ring | 23840:418 | **2 · Percentuale** si ferma sul bordo inferiore dell'anello (y 300): filo fino a «100%» (y 281). |
| Messages | box-message-default-large | 23840:506 | **5 · Chiusura** sale dal basso per 170 px dentro il box: pallino sopra la X (x 676, y 222) con filo di 45 px. |
| Messages | box-message-default-medium | 23840:625 | **2 · Icona** si ferma 25 px sopra l'icona (y 268): filo fino a y 284. |
| Text inputs | text-field | 23694:779 | **4 · Trailing icon** si ferma sul bordo superiore del campo (y 287), 20 px sopra l'occhio: filo fino a y 298. |
| Text inputs | text-field-otp | 23838:38 | **2 · Casella** ha il pallino 85 px sotto la riga (y 400): accorciarlo a y 345. **3 · Riga** arriva alla prima casella (stesso bersaglio del 2): agganciarlo allo spazio fra due caselle o a una graffa sotto la riga. |
| Text inputs | text-area | 23761:828 | **3 · Testo** ha il pallino **dentro il campo** (x 731, y 297), contro la regola: portarlo fuori a destra del campo (x 1000) col filo fino a «value text». |
| Toggles | toggle-group | 23838:191 | **2 · Slot Items** e **3 · Opzione** arrivano entrambi a un tondo di radio e il filo lo attraversa fino al testo: 3 si ferma sul bordo del tondo; 2 va sul gruppo (graffa o spazio fra la prima e la seconda opzione) (R4). |
| Toggles | toggle-boxed-group | 23837:649 | **3 · Tag** parte da sinistra e **barra il radio e «Value»** fino al tag (R2); **2 · Radio** scende nello spazio fra «Value» e il tag. Scambiare i lati: 2 a sinistra sul radio (x 156, y 283), 3 dall'alto sul tag (x 276, y 222). |
| Toggles | square-control | 23837:1041 | **3 · Label** si ferma sul bordo inferiore del tile (y 375), 20 px sotto «Pacco»: filo fino a y 362. |
| Selects | select | 23837:38 | **3 · Chevron** parte da sinistra e **barra «Rieti»** fino al chevron (R2); **2 · Campo** arriva al chevron. Scambiare: 3 a destra sul chevron, 2 a sinistra sul bordo del campo (x 149, y 297). |
| Footer | footer | 23848:1685 | **7 · Note legali** finisce nel vuoto a sinistra di «Preferenze Cookie» (x 811, y 665): filo a x 900. |
| Tabs | tab | 23848:443 | **3 · Filetto di base**: il pallino sta **sopra l'ultimo tab troncato «Et…»** (x 1050, y 280) e il filo non arriva al filetto. Accorciare la barra a 4–5 tab (v. contenuto) e agganciare il 3 all'estremo destro del filetto (y 309), pallino fuori a destra. |
| Wayfinding | .breadcrumbs | 23848:38 | **2 · Voce corrente** ha un filo di 500 px (pallino a x 843): pallino sopra «Foglia» (x 310, y 222). **3 · Slot Items** galleggia nel vuoto (x 471, y 283), 130 px dopo la fine del breadcrumb: agganciarlo sotto il separatore « / » (x 222). |
| Wayfinding | navigation-lever-strip | 23848:1405 | **2 · Slot Items** entra nella prima pill fino a «Carte», stesso bersaglio dell'1 (R4): bersaglio = spazio fra la prima e la seconda pill (x 209, y 273), pallino sotto. |
| Modals | modal | 23840:1272 | **1, 2, 4** attraversano 200–230 px di overlay: con l'overlay ridotto (v. contenuto) i fili si accorciano da soli. |
| Popovers | popover | 23840:1166 | **2 · Testo** si ferma sul bordo superiore del box (y 250): filo fino a y 263. |
| Layout | panel | 23851:1282 | **2 · Intestazione** si ferma sul bordo superiore della card (y 248), 45 px sopra il titolo: filo fino a y 282. |
| Layout | content-multiwrap | 23851:1562 | **1 · Pattern sopra**, **3 · Pattern sotto** e **2 · Slot wraps** puntano tutti alla stessa striscia alta 60: l'esemplare non mostra le tre parti. Dare allo slot `wraps` un'altezza visibile (due wrap da 80) con la fascia del pattern sopra e sotto, e agganciare 1 in alto, 3 in basso, 2 al centro. |
| Layout | form-fieldset | 23851:1758 | **3 · Separatore** punta al bordo dello slot, ma il filetto grigio non è disegnato: accendere `separator` nell'esemplare o togliere il numero. |

## Tavole con difetti — CONTENUTO dell'esemplare

| page | anatomia | id | che cosa non va · correzione |
|---|---|---|---|
| Abstract | abstract-default | 23851:548 | «Lorem ipsum» come titolo e **«Lorem ipsium dolor sit amet»** (refuso): «Spedire un pacco» / «Confronta le soluzioni e scegli quella giusta per te». «Button» → «Scopri di più». La legenda 5 parla di due bottoni, se ne vede uno: accendere `has second button`. |
| Hero | hero-intro | 23851:38 | Prima voce **«5, 10, 20, 30, 40, 50 30, 40, 50 e 100 Lettere di Vettura»** (numeri ripetuti) → «Scelta tra formati da 5, 10, 20, 50 e 100 Lettere di Vettura». «Lorem ipsum dolet» sotto il prezzo → «IVA inclusa». ~100 px di stage vuoto sotto il prezzo. |
| Buttons | button-solid | 23693:862 | «Button label» ×2 → «Conferma» / «Annulla». |
| Buttons | button-default | 23834:38 | Legenda 1 comincia con «adjacent e responsive…» (valori di property in minuscolo come soggetto): «I valori adjacent e responsive…». |
| Button groups | button-group | 23835:168 | «Button» ×5 → «Continua», «Indietro», «Annulla», «Salva bozza», «Conferma». Il terzo bottone testuale del secondo gruppo («+ Button») non ha callout né legenda: toglierlo o spiegarlo. |
| Button groups | button-group-chip | 23834:697 | «Chip», «Selected» → «Tutti», «Uffici postali», «Punti Poste», «Locker», «Tabaccherie». |
| Card | card-default | 23696:8031 | «Tag label» → «Novità»; «Button» → «Scopri di più». |
| Card | card-bg-default | 23843:38 | «Card Bg config default» → «Spedisci con Poste»; «Voce elenco» ×2 → «Spedizioni nazionali», «Spedizioni internazionali». |
| Card | card-bg-config-01 | 23843:697 | «Card Bg config 01» → «Buoni fruttiferi postali»; lorem → «Il risparmio garantito dallo Stato, senza costi di sottoscrizione.»; «Link» → «Scopri i Buoni». |
| Card | card-picture | 23843:826 | «Card Picture» → «Libretto Smart per i più piccoli»; lorem → testo reale; «Button label» → «Scopri di più». |
| Card | card-reactive | 23843:960 | «Card Reactive» → «Poste Guidare Sicuri»; lorem → «L'assicurazione auto con assistenza H24 e sconti per chi guida bene.» |
| Card | card-detailed-bg | 23843:1082 | «Card Detailed» → «Conto BancoPosta»; «Lorem ipsum dolet sicut amet sint simplicitur» ×3 → «Carta di debito inclusa», «App BancoPosta», «Bonifici online gratuiti»; «Lorem ipsum dolet» → «al mese». |
| Card | card-trendy-single | 23843:1321 | «Card Trendy singola» → «Postepay Evolution»; lorem → «La carta con IBAN per pagare, ricevere e inviare denaro.» |
| Card | card-default_call | 23843:1459 | «Card call» → «Contattaci»; «Lorem ipsum dolet» ×2 → «Numero verde», «Dall'estero»; lorem ×2 → «Dal lunedì al sabato, dalle 8.00 alle 20.00.» |
| Card | card-comparison | 23843:1591 | Titolo **«Poste Delivery Standard»** su un'immagine BancoPosta e un testo sul conto: → «Conto BancoPosta Standard». «Button label» → «Richiedi»; nota «lorem ipsum dolor sit amet» (minuscolo) → «Offerta valida fino al 31/12». Legenda 5 «I due bottoni»: se ne vede uno. |
| Card | card-service | 23843:1842 | «Titolo» → «Conto BancoPosta». |
| Card | card-posteid-data | 23843:1981 | **«Dati dell'dell'Organizzazione»** e **«Visualizza dati dell'dell'Organizzazione»** (parola doppia) → «Dati dell'Organizzazione» / «Visualizza dati dell'Organizzazione». L'email va a capo a metà parola su tre righe («…solfarolica / millocci@posteitalian / e.it»): usare «mario.rossi@posteitaliane.it». I due box «Nome utente» sono identici: → «Codice fiscale» e «Email». |
| Card | card-wizard | 23843:2152 | «Card wizard» → «Prenota un appuntamento»; lorem → testo reale; «Link» → «Prenota ora». |
| Card | card-default_news | 23843:2797 | «Mercoledi» senza accento → «Mercoledì». La card (280 px) sta a sinistra di uno stage da 590, con 300 px vuoti a destra: allargarla a 540 o stringere lo stage. |
| Accordions | accordion | 23846:38 | «Accordion standard 1/2/3» → «Come attivo il conto?», «Quanto costa?», «Come chiudo il conto?»; «Contenuto espandibile dell'accordion.» → risposta reale. |
| Boxes | list-file | 23846:833 | Due voci identiche «Condizioni generali di servizio» → la seconda «Foglio informativo». Il bottone «Scarica» ha l'icona «+»: usare l'icona download. Striscia bianca fra le due voci su fondo grigio: lo slot ha un fill, toglierlo. |
| Carousels | banner-campaign | 23846:2179 | Testo incoerente: banner RC Auto «Poste Guidare Sicuri» con «nuovi clienti che attivano una linea di investimento» → «…che sottoscrivono una polizza entro il 30 ottobre». |
| Carousels | carousel-services | 23846:2389 | Icone scollegate dalle label: SIM su «Preventivo luce e gas», monete su «Invio pacchi» e «Bollette e pagamenti», bolletta su «Ricariche telefoniche». Usare icone coerenti dalla library (pacco, auto, SIM…) o cambiare le label. |
| Tables & figures | table-responsive-viewport | 23846:1657 | «Etichetta» / «Valore» ×15 → tabella reale («Servizio · Canone · Attivazione · Durata»). Didascalia «Elenco dei clienti registrati nel sistema» è linguaggio da gestionale → «Confronto delle offerte». La legenda 2 cita il «filetto grigio fra le righe» e il disegno non lo ha. |
| Lists | list | 23846:1002 | «Voce elenco» ×6 → voci reali; nell'elenco a frecce la freccia è attaccata al testo («→Voce elenco»): manca il gap. Le voci check sono sottolineate nere come link: verificare la variante. |
| Media | media_wizard | 23846:1294 | «Accedi» è sottolineato dentro un bottone pieno: variante sbagliata (link dentro button-solid). |
| Summaries & showcases | box-summary | 23846:235 | La famiglia `default` non ha box: l'esemplare è testo sciolto su fondo grigio e i callout non hanno bersaglio. Mostrare `rack-grey`. ~90 px vuoti sotto. |
| Summaries & showcases | tile | 23846:1903 | «+0.12%» col punto → «+0,12%». |
| Summaries & showcases | object-related | 23846:1566 | «Lorem ipsum dolor sit amet conse adipisicing elit.» (lorem troncato) → «Scopri come aprire un Libretto Smart». |
| Summaries & showcases | panel-showcase | 23846:2077 | «Pill showcase - Vetrina» → «PosteID abilitato a SPID»; lorem → testo reale. Il pannello ha 150 px bianchi sotto il testo: accendere un bottone o accorciare l'immagine. Legenda 3 «Testo» descrive il pannello («Panel bianco con padding 24»): rinominare «Pannello». |
| Messages | box-message-default-large | 23840:506 | Titolo «Danger» → «Credenziali sospese». |
| Messages | box-message-default-medium | 23840:625 | «Messaggio, con bottone, utilizzando col-xs-12, col-sm-8, col-md-9 in questa porzione.» → «Completa il profilo per usare tutti i servizi.»; «primary button» → «Completa». |
| Messages | box-message-default-small | 23840:749 | Stesso testo da sviluppatore «Messaggio, con bottone, utilizzando col-xs-12…» (e il bottone non c'è) → «La richiesta è stata inviata.». La riga bianca su fondo #fafafa quasi non si vede: dare allo stage un fondo più scuro o un contorno alla riga. |
| Messages | box-messages-standing | 23840:852 | «Box messages standing - Small» → «Avviso»; 6 voci di lorem latino + paragrafo → due voci reali («Il servizio sarà sospeso domenica dalle 2 alle 6.» …). |
| Outcome | outcome | 23840:962 | «Lorem ipsum» → «Pagamento completato»; lorem latino → «Riceverai la ricevuta via email.»; «Button» → «Torna alla home». |
| Text inputs | text-field | 23694:779 | «Field label», «placeholder text», «Supporting text», «value text» → «Numero di cellulare», «333 1234567», «Ti invieremo un codice via SMS», «Password» / «••••••••». |
| Text inputs | text-field-otp | 23838:38 | Le caselle non hanno bordo (bianco su #fafafa, quasi invisibili) mentre la legenda 2 dice «Bordo grigio»: accendere il bordo o lo stato di default corretto. |
| Text inputs | text-area | 23761:828 | «Field label», «placeholder text», «value text» → «Messaggio», «Scrivi qui la tua richiesta», testo reale. |
| Toggles | toggle-single-checkbox-radio | 23761:865 | «Field label», «Value» ×3, «value text» → «Tipo di spedizione»: «Standard», «Express», «Ritiro in ufficio»; «Accetto le condizioni». |
| Toggles | toggle-group | 23838:191 | «Value» ×3 sotto «Come vuoi essere contattato?» → «Email», «SMS», «Telefono». |
| Toggles | toggle-boxed-group | 23837:649 | «Value» → «Carta di pagamento»; «Lorem ipsum dolet sicut» → «Credito, debito o prepagata». |
| Toggles | square-control | 23837:1041 | Icona generica «immagine» per «Pacco»: usare l'icona pacco della library. I due tile dicono entrambi «Pacco»: il secondo «Lettera». |
| Headers | navbar-object | 23848:1042 | «Menu» con l'icona «+»: usare l'icona menu (hamburger). |
| Footer | footer | 23848:1685 | Prima colonna «Lorem ipsum» → «Prodotti». La tavola dice «resa da sm in su» ma le colonne sono disegnate come accordion (resa xs, e la legenda 4 lo conferma): mostrare le colonne o cambiare la frase. |
| Tabs | tab | 23848:443 | «Lorem» + «Etichetta» ×8: la barra deborda e l'ultimo tab è **troncato «Et…»**, il filetto finisce prima dei tab. Ridurre a 4 tab reali («Conti», «Carte», «Risparmio», «Assicurazioni»). |
| Tabs | tab-vertical | 23848:672 | «In ufficiopostale» (manca lo spazio) → «In ufficio postale». |
| Offcanvas | offcanvas | 23848:1150 | I due blocchi sono **rettangoli grigi vuoti**: metterci il contenuto di `side-offcanvas-obj` («Chiama il numero verde», «Scrivici»). Il pannello è disegnato largo 548, la legenda 4 dice «largo 414». |
| Wayfinding | .breadcrumbs | 23848:38 | «Livello» / «Foglia» → «Conti e carte» / «Conto BancoPosta». |
| Wayfinding | list-content | 23848:163 | «List item» ×3 → «Poste.it», «PosteMobile», «Postepay». |
| Modals | modal | 23840:1272 | Overlay 990×1024 per una modale da 600×360: ridurlo a ~760×520. «Titolo modale», «Lorem ipsum», paragrafo latino, «+ Close» / «+ Save changes» (in inglese e con un «+» che non c'entra) → «Conferma l'operazione», testo reale, «Annulla» / «Conferma» senza icona. |
| Popovers | popover | 23840:1166 | «Vivamus sagittis lacus vel augue laoreet rutrum faucibus.» (demo Bootstrap) → «Il codice CVV è sul retro della carta.» |
| Layout | form-fieldset | 23851:1758 | «Titolo della sezione» → «Dati di spedizione». |

## Tavole ora pulite (15)

`box-message-rack-payment-card` 23846:609 · `password-requirement` 23846:734 · `stepper` 23840:147 · `steps` 23840:252 ·
`text-field-search` 23837:408 · `toggle-single-switch` 23838:323 · `slider` 23837:157 · `file-upload` 23837:1152 ·
`drilldown-menu` 23848:1264 · `pagination` 23848:294 · `social-bar` 23848:1570 · `body` 23851:1185 ·
`content-wrap` 23851:1475 · `content` 23851:1388 · `form-row` 23851:1663.

(Solo difetti di contenuto, callout a posto: `card-picture`, `card-reactive`, `card-comparison`, `card-service`,
`card-wizard`, `card-default_news`, `list-file`, `object-related`, `panel-showcase`, `box-message-default-small`,
`box-messages-standing`, `outcome`, `toggle-single-checkbox-radio`, `navbar-object`, `tab-vertical`, `offcanvas`,
`list-content`.)

## Conteggi

- pulite: **15**
- con difetti di callout: **50**
- con difetti di contenuto: **52**
- con entrambi: **35**

## Le 10 peggiori

1. `tab` 23848:443 — pallino sopra un tab troncato «Et…», barra che deborda, «Lorem/Etichetta» ×9.
2. `accordion` 23846:38 — filo che barra il titolo, 1 e 3 scambiati, 5 su una variante non disegnata, segnaposto.
3. `select` 23837:38 — filo che barra «Rieti», 2 e 3 scambiati.
4. `toggle-boxed-group` 23837:649 — filo che barra radio e label, 2 nel vuoto, «Value»/lorem.
5. `card-posteid-data` 23843:1981 — «dell'dell'» due volte, email spezzata su tre righe, box duplicati, 3 nel vuoto, 4 che attraversa il link.
6. `modal` 23840:1272 — overlay sproporzionato, fili da 200+ px, «Close/Save changes» con «+», tutto lorem.
7. `card-default` 23696:8031 — quattro callout su cinque fermi sul bordo della card.
8. `hero-intro` 23851:38 — 1 nel vuoto, 5 sulla riga vuota, 2 dentro la foto, numeri ripetuti nel testo.
9. `list` 23846:1002 — 1 e 2 scambiati, 3 nel vuoto, «Voce elenco» ×6.
10. `box-summary` 23846:235 — esemplare senza box, 2 nel vuoto, 3 con filo da 490 px.
