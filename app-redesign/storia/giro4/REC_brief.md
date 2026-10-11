# Brief · versioni team «recuperare» da declinare per bene (07/10)
Richiesta utente: «prendiamo le versioni in team wip - section da recuperare e decliniamole per bene come fatto per le altre (tutte le schermate)».

## Sorgente (NON modificare: si clona)
Page «Team · WIP» `1258:2`, SECTION `2871:9019` «recuperare». Tre versioni (Home), disegnate a 584 di larghezza (vanno riportate a 402):
- V1 · **Glass lavanda iridescente** — `2871:8652` (Home dentro l'istanza iPhone 17 Lavender `2871:8853`, gruppo `2871:8651`). Fondo pastello rosa-lilla con nastri diagonali giallo/viola, card vetro chiare, «Le tue attività», «Situazione finanziaria», «Operazioni».
- V2 · **Glass scura · nome giallo** — `2871:8242` (Home 584×1271, con «Main Section» lunga `2871:8243` 584×2835: Apple Bill, Operazioni, Situazione finanziaria/Patrimonio, Il mondo Poste, Hai ancora molto da scoprire, Le tue attività, Potrebbe interessarti, disclaimer).
- V3 · **Gialla piena · card di vetro** — `2871:8450` («Ciao, Marina», Il mondo Poste, Operazioni su fondo giallo).

## Dove si costruisce
Page «A · Glass Poste» `2467:15399`. Ogni versione ha la SUA sezione nuova, posata provvisoriamente FUORI dalla fila (il coordinatore la rimette in fila alla fine):
- V1 → SECTION «A6 · Glass lavanda (team, recuperata)» a x 14936, y 4000
- V2 → SECTION «A7 · Glass scura · nome giallo (team, recuperata)» a x 14936, y 9000
- V3 → SECTION «A8 · Gialla piena · card di vetro (team, recuperata)» a x 14936, y 14000
Dentro: margini 80, frame affiancati gap 80, etichetta sopra ogni frame nello stile delle sezioni A (guarda A1 `2469:23014`).

## «Tutte le schermate» — set per ogni versione
1. **Home** completa (scroll intero come la sorgente; per V1 e V3 completa la parte sotto con le stesse sezioni di V2/A1: Patrimonio, Il mondo Poste, Hai ancora molto da scoprire, Le tue attività, Potrebbe interessarti, disclaimer — contenuti CLONATI dalle Home esistenti, mai inventati).
2. **Operazioni** — contenuti dalla Glass Operazioni del team `2110:4367` (Cerca fra le operazioni, Vieni in Ufficio Postale, Ricarica, Invia denaro), nello stile della versione.
3. **Bacheca** — contenuti dalla Glass Bacheca `2110:4505` (tessere messaggi), nello stile della versione.
4. **Patrimonio** (dettaglio) — contenuti da Minimal `2119:4529`.
5. **Carte Postepay** — contenuti da Minimal `2119:4718` (carte: usa gli asset carta già nel file, invariati: Postepay gialla `2475:34920` ecc.; mai carte disegnate).
6. **Prelogin «giallona»** — come A5 `2544:838` (es. `2544:842`): logo Poste (istanza del main `2104:4218`) a y 72, istanza Zenit `header/pre-login` (key `9be04eba5bf1170369d58c85a4bc688f06a655b5`, riconosciuto, non staccata, FILL a 402), griglia 2×2 «Senza accedere puoi» (Tracciare una spedizione, Cercare un ufficio postale, Prenotare un appuntamento, Pagare un bollettino) allineata alle colonne Zenit, card Novità Poste Plus col ragazzo GRANDE e intero (come la card attuale di `2544:842`), «Non hai un account? Registrati». Parte alta giallona inequivocabile, sotto l'accenno del fondale della versione.
7. **Duo chiuso** e **Duo aperto** — come D7 `2631:8291` (es. Glass pulita chiara chiuso `2631:8292`, aperto `2631:8561`): istanze del component set iPhone Duo, barra verticale in Liquid Glass del kit Apple (vedi `glass_nativo.md`, sezione Duo), pillola attiva dentro il vetro, fondali continui sulla piega (niente riga al centro), aperto = «Il mondo Poste» a sinistra + Home a destra. Mettili nella stessa sezione della versione.

## Qualità («per bene», come le altre)
- Larghezza 402, status bar e safe area 62, Dynamic Island libera, home indicator; tab bar flottante con la **pillola attiva** «Selection kit Apple iOS 27» (capsula alta quanto la riga dei pulsanti, rientro 4, raggio pieno, icona+etichetta dentro): gialla #EEDC00 con contenuto #003575 su V1/V2/V3 (su V3, giallo su giallo vietato: la pillola gialla dentro una barra di vetro BIANCO 97% è ok; verifica).
- Vetro: **ricetta nativa Apple** di `glass_nativo.md` (Fill + Shadow + Glass Effect); sui fondi scuri modo Dark del kit; sul giallo pieno bianco 97% + solo Glass Effect.
- «Situazione finanziaria» → **Patrimonio**, sempre.
- Icone **#003575** (CTA e link #0047BB). Saluto «Ciao, <nome>» come nella sorgente ma in coerenza con Glass del team (22/24, senza punto); nomi e cifre invariati.
- Mai giallo su blu (V2: il nome giallo su fondo quasi nero è come la Glass scura del team A1 `2109:5081` → ammesso solo se il fondo è quasi nero, non blu: verifica il colore); mai giallo su giallo; **niente giallo pallido** (pixel con R>225, G>210, 70<B<205, R−B>40 < 12% del frame) — su V3 le card giallo chiaro di vetro della sorgente quasi certamente sforano: vanno bianche 97%.
- Contrasto AA su testi e link; niente testi tagliati, niente sovrapposizioni, frecce del carosello centrate, card Operazioni intere (niente icone tagliate o tessere a metà sul bordo, salvo il «peek» dichiarato del carosello con frecce).
- Niente claim inventati, niente numeri d'ordine decorativi, niente ufficio giallo 3D.
- Status bar bianca sui fondi scuri.

## Verifica
Screenshot a scala 1 di OGNI schermata (guardato), affiancato alla sorgente per la Home; misura giallo pallido e contrasti critici. Lascia la sezione con margini 80 e senza sovrapposizioni.

## Vincoli
Non modificare: Team · WIP (sorgenti), librerie, component set «iPhone Duo» `2265:25982` / «iPhone 18 Pro» `2265:25999`, sezione spec Apple, le Home esistenti delle page A–D (si clonano), matrice, showreel. Limite chiamate MCP: aspetta 2–5 min e RILEGGI lo stato prima di riprovare; lavora a lotti grandi. Niente REST col token; mai URL firmati nel testo; niente repo git; non rispondere ai commenti Figma.

## Report
Id della sezione e di ogni frame (Home, Operazioni, Bacheca, Patrimonio, Carte, Prelogin, Duo chiuso, Duo aperto), cosa hai cambiato rispetto alla sorgente, misure (giallo pallido, contrasti), dubbi.
