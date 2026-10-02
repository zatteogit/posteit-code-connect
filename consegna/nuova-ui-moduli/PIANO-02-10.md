# Nuova UI degli elementi di modulo — piano dopo le richieste del 02/10

Stato al 02/10 sera. Tutte le richieste di oggi, con che cosa è fatto (HTML, Figma), che cosa manca e in che ordine
chiuderlo. Le decisioni aperte sono in fondo: vanno prese prima dei passi che le toccano.

## 1. Richieste di oggi: stato

| # | richiesta | HTML | Figma | manca |
|---|---|---|---|---|
| 1 | non «kit oggi»: dire che cosa si vede | ✓ | ✓ tavole e scatti | — (INVENTARIO, `docs/campi-boxati-adeguamento-kit.md` e `pagina.html` sistemati il 02/10 notte) |
| 2 | calendario a sinistra, non cliccabile | ✓ | ✓ (era già in testa) | — |
| 3 | WIP in ordine, informazioni aggregate | — | ✓ sei sezioni, casi nuovi in «casistiche» | guida e anatomia non aggiornate (passo C) |
| 4 | interruttore leggibile e allineato | ✓ 28 × 18, testo a 36 | ✓ set aggiornati | tavola «prova · pomello» ferma alle proposte A/B/C |
| 5 | focus ring vecchio nell'HTML | ✓ proposta attiva di default | ✓ token di proposta, distacco 2 | — |
| 6 | «focus ring», non «anello di fuoco» | ✓ | ✓ | — (sistemati il 02/10 notte, anche i commenti di `boxed.css`) |
| 7 | stress a tutte le larghezze | ✓ finestra 320–1440 e campo 120–560 | ✗ | scatti dello stress sulla larghezza del campo nella tavola «stress» |
| 8 | fondo dei campi | ✓ `#F7F7F9` | ✓ token `…/surface/field` | — |
| 9 | campo valido: due hint | ✓ | ✓ set e istanze | — |
| 10 | password sull'artefatto | ✓ pubblicato protetto; dal 02/10 sera la chiede una volta sola | — | — |
| 11 | box allineati accanto ai gruppi | ✓ sonda verde | ✗ | controllare le schermate Figma con gruppi affiancati |
| 12 | autocomplete sulla ricerca + nota | ✓ | ✓ C8 | — |
| 13 | mostra password con l'icona | ✓ | ✓ C11 | — |
| 14 | scelte in box: checkbox, evidenziate e no | ✓ | ✓ C13 | asse `control=radio|checkbox` sul set; tag che esce col titolo lungo |
| 15 | orario | ✓ | ✓ C10 | — |
| 16 | M17 + M22 uniti e in HTML | ✓ | ✓ | — |
| 17 | messaggi medi e piccoli con la × | ✓ solo grande e medio | ✓ C14 | il piccolo resta senza × (decisione del 02/10 sera) |
| 18 | tendina custom con bandiere, campi misti | ✓ | ✓ C9, C15 | bandiere che la libreria non ha (segnalate) |
| 19 | icone nel campo: scenari e consiglio | ✓ link d'aiuto sotto l'IBAN | ✓ C12 | regola nella guida (passo C) |
| 20 | tendina con icona e dati ricchi | ✓ | ✓ C15 | — |
| 21 | maiuscolo automatico e feedback durante la compilazione | ✓ | ✓ C16, `requirement_boxed` | — |

## 2. Che cosa manca davvero, per strato

**HTML**
- ✓ Maiuscolo automatico (IBAN, codice fiscale, codice sconto): JS che converte mentre si scrive senza spostare il cursore,
  più `autocapitalize="characters"` per le tastiere del telefono (INVENTARIO Q15).
- ✓ Feedback mentre si scrive: IBAN che conta e controlla a fine (mod 97), requisiti della password che si spuntano (Q16, Q17).
- ✓ **axe**: `axe-core` installato nella cartella di lavoro e passato a `verifica-js.mjs` con la variabile `AXE`; gira in
  chiaro e in scuro su tutti i pezzi (0 violazioni al 02/10 notte). ⚠ Senza la variabile lo script lo salta: va sempre
  passata.

**Figma: componenti**
- La lista dei suggerimenti oggi è un frame disegnato a mano in ogni caso: va fatta componente (building block) con la
  voce in quattro forme: testo, bandiera, icona, dati ricchi.
- Tendina custom: un componente `select_boxed` con icona o bandiera in testa, invece del campo di testo con la freccia.
- `toggle-boxed-group`: asse `control=radio|checkbox` e titolo che va a capo col tag.
- `text-field_boxed`: maiuscolo e feedback progressivo da rappresentare (nota che conta, requisiti della password).

**Figma: tavole**
- Guida: regole nuove (icone nel campo, due hint del valido, campi misti, tendina custom, risposta che si chiude).
- Anatomia: `validation-text`.
- Interazione: scatto delle aree di tocco (interruttore cambiato).
- Prova pomello: la decisione (28 × 18) e le alternative scartate.
- Schermate: il modulo di prova Figma non ha i pezzi nuovi.
- Stress: gli scatti dello stress sulla larghezza del campo.

**Documenti**
- README: tabella «Dimensioni e spaziature» (interruttori), «Verifica fatta».
- ✓ INVENTARIO e pagina.html: «kit oggi» e «anello» (02/10 notte).
- Code Connect: template di `text-field_boxed` con `validation-text`; i due gate (`check_template_names`,
  `check_template_enums`) dopo le property nuove.

## 3. Ordine proposto

| passo | che cosa | perché in quest'ordine |
|---|---|---|
| A | pubblicare l'artefatto con la password | è pronto e l'hai chiesto; oggi è aperto a chiunque abbia il link |
| B | HTML: maiuscolo + feedback progressivo; axe installato e rieseguito | chiude l'HTML prima di disegnarlo |
| C | Figma componenti: lista suggerimenti, tendina custom, box a checkbox, messaggio piccolo, testo che conta | le tavole poi usano i componenti invece dei frame a mano |
| D | Figma tavole: guida, anatomia, interazione, pomello, schermate, stress | dipendono da C |
| E | documenti e Code Connect, gate | dipendono da C e D |
| F | ripubblicare l'artefatto (protetto), commit, diario | chiusura |

## 4. Decisioni aperte (servono a te o al gruppo)

Prese il 02/10: password scelta da Matteo; feedback mentre si scrive = solo aiuti, errori a valore completo; maiuscolo
solo sui codici; in Figma componenti veri.

4. Già aperte da prima, per il gruppo di design: focus ring blu, hover, raggio 16, fondo dei campi, interruttore 28 × 18,
   piccolo con la ×.

## 5. Richieste del 02/10 sera (seconda tornata) — in coda al piano, con priorità

Stato del passo C al momento della richiesta: fatti in Figma `option_boxed` (voce: testo, icona, bandiera, dati ricchi;
state default|hover|active|empty × selected), `listbox_boxed` (slot Items), `select_boxed` con icona o bandiera in testa,
`requirement_boxed` (todo|done) e il caso C16; le otto liste disegnate a mano sono ora istanze. Non fatti: asse
`control` su `toggle-boxed-group` e × sul piccolo, perché stanno su page di libreria fuori dal WIP (il secondo ora cade, v. 2).

| prio | richiesta | che cosa faccio | dove |
|---|---|---|---|
| P1 | password dell’artefatto solo la prima volta | lo sblocco ricorda la password nel browser di chi apre (localStorage, con try/catch: in privato la richiede) | `proteggi.py` |
| P1 | togliere la × dai messaggi piccoli | via da HTML e da C14; resta sul medio | HTML, Figma C14, README |
| P1 | nota sul text-transform | la nota del campo dice «Scrivi pure in minuscolo: lo trasformiamo in maiuscolo» | HTML, Figma C16, guida |
| P1 | «Deve avere» più simile a oggi | misuro come il kit rende oggi i requisiti della password e ci riallineo lista e componente | HTML, `requirement_boxed`, C16 |
| P1 | tavole Figma asciugate: solo ciò che serve al gruppo di design per valutare | via da Figma le righe per chi scrive l’HTML (FATTIBILITÀ, classi, attributi, JS, file): restano nell’artefatto e nel README. In tavola restano la scelta, quando si usa, il comportamento visibile e l’accessibilità in una riga; le fonti in breve | Figma (casistiche, guida, confronti), artefatto |
| P1 | prove «i» DENTRO e FUORI dal box, da fare davvero (correzione del 02/10 sera: C12 era un consiglio, non la chiusura) | in HTML e in Figma tre prove affiancate sullo stesso campo: (A) «i» cliccabile in coda nel box, (B) «i» cliccabile fuori dal box sulla stessa riga, (C) link d'aiuto sotto la nota; M9 (colore della «i») torna aperta | HTML (sezione prove), Figma C12 |
| P1 | icone cliccabili e icone indicative: quando e che aspetto | guida: icona di tipo (indicativa, decorativa, neutra, niente hover né focus) contro icona comando (cliccabile: `#1A1C1E` come nel kit, in scuro bianca — deciso il 02/10 —, disco all'hover, focus ring, area 48, nome accessibile); casi limite (stato nell'etichetta, icone nelle voci di lista, icone nei messaggi) | README, artefatto, Figma guida |
| P1 | riepilogo errori in alto: link agli errori più eleganti | proposta di forma (elenco più leggibile, ancore che portano al campo e al focus, conteggio nel titolo) con alternative, sul modello GOV.UK Error summary | HTML, Figma |
| P1 | hover curati ovunque (es. la × dei messaggi) | censimento degli hover di ogni pezzo interattivo nuovo o toccato (×, link d’aiuto, chip, voci di lista, bottoni nel box, interruttore, calendario): ognuno con un hover coerente con la proposta, solo su `(hover: hover)` | HTML, Figma (varianti hover) |
| P1 | check aspetto interruttore in HTML | scatti a 414 e 1440, confronto con Figma 28 × 18 | HTML |
| P1 | icone in tendina: mini illustrazioni delle carte di pagamento | al posto delle icone di linea, gli asset `Payment Icon` della libreria | HTML (stessi file), Figma C15 |
| P2 | errori e warning: hint singolo o doppio come per il valido | messaggio di errore/attenzione + nota grigia che resta; property sulle varianti error e warning | HTML, set boxed, anatomia |
| P2 | campi «congelati» (codice sconto applicato) | rivedere la UX/UI: stato, azione per modificare/togliere, lettura per AT; proposta con alternative | HTML, Figma, guida |
| P2 | stati di caricamento asincrono | interruttore in attesa, autocomplete che cerca, skeleton di campi e liste; `aria-busy` e annunci | HTML, Figma (componenti + caso) |
| P2 | tutti gli stati e le varianti in HTML, pre e post compilazione dove serve | matrice componente × stato; sezione «stati» nella pagina di prova (es. tendina ricca con autocomplete, vuota e compilata) | HTML |
| P2 | microinterazioni e animazioni curate in ogni pezzo, dove servono | censimento pezzo per pezzo (apertura elenchi, voce attiva, spunta dei requisiti, chip che si chiude, conferma del valido, caricamento, interruttore, calendario): durata e curva dal repertorio di Foundations (≤ 0,5 s per le risposte), niente movimento se `prefers-reduced-motion`; specifica motion in Figma accanto al componente | HTML, Figma (motion), README |
| P2 | artefatto: confronto prima/dopo su ogni sezione dove serve | per ogni sezione della pagina di prova, accanto alla proposta la regola attuale (KIT HTML) quando la differenza è visibile; dove non c’è un «prima» si dice | artefatto |
| P2 | modo chiaro, modo scuro e «chiaro su fondi colorati» | censimento dei fondi del kit su cui un modulo può stare (bianco, grigio, azzurro, giallo, blu/scuro); ogni pezzo provato su ciascuno: contrasto di bordo, testo, focus ring e hover (WCAG 1.4.3 e 1.4.11); il modo scuro esiste solo se il kit lo prevede, altrimenti si dice e si propone | HTML, artefatto, Figma (tavola di prova) |
| P3 | resto del passo C, poi D, E, F | come sopra | — |

Ordine: prima i P1 (sono correzioni a cose già visibili), poi i P2 in quest’ordine (errori/warning → congelati → caricamento →
matrice stati → microinterazioni, che si fanno sull’insieme completo degli stati), poi D, E, F. Ogni giro aggiorna questa tabella.


## 6. Rilettura dell'intera conversazione (02/10 sera): che cosa mancava dal piano

| prio | voce dimenticata | che cosa faccio |
|---|---|---|
| P1 | regole di processo | **grammatica del kit as-is il più possibile** (classi, componenti, misure, testi del kit), deviando solo dove la qualità ne soffre e dicendo perché; link all'artefatto a ogni giro; piano aggiornato a ogni richiesta; nelle tavole IN COMUNE / DIFFERENZE / CONSIGLIO, fonti con link, niente sigle, «box» e non «scatola», niente nomi di persone |
| P2 | periodo di date (intervallo) e date evidenziate/disabilitate nel calendario | in HTML manca l'intervallo (dal–al): calendario con selezione di periodo, stati del giorno nel periodo; in Figma il caso |
| P2 | suffisso variabile compilabile in un box a parte (unità di misura) | esempio HTML + Figma, accanto al prefisso a tendina |
| P2 | accessibilità dei pezzi custom con lettori di schermo veri | prova con NVDA/VoiceOver/TalkBack non fattibile da qui: preparo il protocollo di prova (passi e atteso) per chi la fa |
| P2 | aree di tocco a 48 portate nei componenti Figma | comandi nel campo 48 × 64, × del messaggio 48, stacco titolo → opzioni 8: nei set boxed |
| P2 | stress della larghezza del campo in Figma | scatti di `audit/stress-campi-*.png` nella tavola stress (era §1 riga 7) |
| P3 | etichette delle misure delle anatomie: regola raffinata per i gap, 5 conflitti residui | censimento dei casi e regola, sul main (RESIDUI §135) |
| P3 | residui del branch | etichette del `link` in hover allo stile `.component/link/medium-hover`; gate Code Connect rosso per `focused` → `active` della text-area |
| P3 | segnalazioni al kit | focus ring #E47701 sotto 3:1 su #FDFDFD; scroll orizzontale di 6 px su form-01 a 360/414: voci in CENSIMENTO.md |
| P3 | difetti dei centesimi in `text-field_boxed` e cartiglio del «selettore boxed» (aperti il 01/10) | verifica se sono chiusi; se no, si chiudono |
| — | risposte di Matteo (02/10 sera) | page di libreria fuori dal WIP: **non ancora** (l'asse `control` resta fermo); modifiche sul main (etichette senza righine, callout): **confermate**; risposte ai commenti di Marina: **non servono**, le bozze si archiviano |

## 7. Ogni messaggio di Matteo, con stato e fase (rilettura del 02/10 notte)

Stato: ✓ fatto · ◐ in parte · ○ da fare · D decisione del gruppo di design · ? da ricontrollare. Fase: A–F (§3), P1/P2/P3
(§5–§6), «regola» = regola di lavoro permanente.

| # | quando | messaggio (in breve) | stato | fase |
|---:|---|---|:---:|---|
| 1 | 30/09 | Ricostruire in WIP la bozza dei campi boxati e testarli per fattibilità nel kit | ✓ | — |
| 2 | 30/09 | Token Figma se serve | ✓ (va revocato) | regola |
| 3 | 01/10 | Stressarli su form più complessi (provamatteoVOL) | ✓ | — |
| 4 | 01/10 | Quei form come esempio in WIP | ✓ | — |
| 5 | 01/10 | Illustrazione del minore dal file, distanziata bene; piccoli miglioramenti | ✓ | — |
| 6 | 01/10 | Documentazione minuziosa: specifiche e anatomia | ◐ anatomia senza `validation-text`/`feedback-text`, componenti nuovi senza anatomia | D |
| 7 | 01/10 | Verifica visiva e correzione delle brutture | ✓ (si ripete a ogni giro) | regola |
| 8 | 01/10 | Allineare campi con label esterna e interna | ✓ | — |
| 9 | 01/10 | Spaziature e leggibilità, anche a11y | ✓ | — |
| 10 | 01/10 | Casi estremi (label lunghe): cambiare l'asset o do/don't | ? | P3 |
| 11 | 01/10 | Blocchi OTP più ravvicinati | ✓ | — |
| 12 | 01/10 | Leggibilità del form, spaziature | ✓ | — |
| 13 | 01/10 | OTP: togliere lo stondo ai blocchi in mezzo? | ✓ | — |
| 14 | 01/10 | Campi (soprattutto OTP) in fill della colonna? | ✓ | — |
| 15 | 01/10 | Nessuna decisione: documentazione completa + approfondimento per chi adegua il kit | ✓ (si aggiorna) | E |
| 16 | 01/10 | Mancano casistiche di input e combinazioni | ✓ | — |
| 17 | 01/10 | Gli stress test di zoom sono fatti bene? | ✓ | — |
| 18 | 01/10 | Documentare TUTTE le modifiche rispetto al kit, anche layout e non-input | ✓ INVENTARIO §Q (Q1–Q55 del 02/10, le ultime 26 aggiunte nella verifica di allineamento) | — |
| 19 | 01/10 | Su che file lavori? | ✓ | — |
| 20 | 01/10 | Non cambiare il kit: solo studio e indicazioni | ✓ | regola |
| 21 | 01/10 | Il branch è giusto, procedi | ✓ | — |
| 22 | 01/10 | OTP: niente varianti per cifre, uno slot con regole | ✓ | — |
| 23 | 01/10 | Motion e animazioni nelle specifiche | ◐ HTML: fatto anche sui pezzi del 02/10 · ○ specifica motion Figma | P2 microinterazioni |
| 24 | 01/10 | Non vedo modifiche sul branch | ✓ | — |
| 25 | 01/10 | Lavora solo nella page WIP | ✓ | regola |
| 26 | 01/10 | Tieni le 8 caselle | ✓ | — |
| 27 | 01/10 | I due set viaggiano in parallelo; commenti di Marina | ✓ | — |
| 28 | 01/10 | Token per i commenti | ✓ | — |
| 29 | 01/10 | Spaziatura OTP a 4 | ✓ | — |
| 30 | 01/10 | La 4 va fatta | ✓ | — |
| 31 | 01/10 | Etichette delle misure: stessa logica sul main | ◐ 5 conflitti | P3 |
| 32 | 01/10 | Centesimi fissi = «,00» | ✓ | — |
| 33 | 01/10 | Regola raffinata per le etichette dei gap | ○ | P3 |
| 34 | 01/10 | Cambiare il grigio di fondo dei box | ✓ | — |
| 35 | 01/10 | Lo zoom non sembra zoomato | ✓ | — |
| 36 | 01/10 | Commento di Marina; campi dei consulenti nel file POLO | ✓ | — |
| 37 | 01/10 | Confronto grafico diretto e dettagliato | ✓ | — |
| 38 | 01/10 | Main: regole per i callout | ✓ (confermato 02/10) | — |
| 39 | 01/10 | Numero fuori striscia senza righine | ✓ (confermato 02/10) | — |
| 40 | 01/10 | Codice sconto con Applica/Rimuovi | ✓ (congelato dal 02/10) | — |
| 41 | 01/10 | Tutte le casistiche che il kit ha, disabled compreso | ✓ | — |
| 42 | 01/10 | Guide e confronto; focus da tastiera vs da clic; soluzione migliore | ✓ | — |
| 43 | 01/10 | Asset «selettore» con razionali per il web | ✓ | — |
| 44 | 01/10 | Niente «come vuole Marina» | ✓ | regola |
| 45 | 01/10 | Confronto altri elementi: principali / correlati / nice to have | ✓ | — |
| 46 | 01/10 | Zoom realistico: interfaccia e solo testo | ✓ | — |
| 47 | 01/10 | «Cos'è sta roba?» (cerchio con freccia) | ✓ | — |
| 48 | 01/10 | Rigore sulla selezione con la × (Sì/No) | ✓ (M17) | — |
| 49 | 01/10 | Resa dei componenti app non corretta | ✓ | — |
| 50 | 01/10 | Scrivere per intero, niente sigle | ✓ | regola |
| 51 | 01/10 | Descrizioni: IN COMUNE / DIFFERENZE | ✓ | regola |
| 52 | 01/10 | Rinominare «nuova UI elementi form» | ✓ | — |
| 53 | 01/10 | Ancora casino, controllare tutto | ✓ | — |
| 54 | 01/10 | IN COMUNE / DIFFERENZE / CONSIGLIO | ✓ | regola |
| 55 | 01/10 | Formato netto (DIFFERENZE in blu, tema in grassetto) | ✓ | regola |
| 56 | 01/10 | «scatola» → box | ✓ | regola |
| 57 | 01/10 | Residui; «,00€» fisso non si capisce; fonti ai consigli; altri miglioramenti | ✓ | — |
| 58 | 01/10 | Animazione al focus e durante la digitazione | ◐ HTML ✓ (bordo, scelte in box, interruttore, voci) · ○ Figma | P2 microinterazioni |
| 59 | 01/10 | Due casi: «,00€» forzato e centesimi separati | ✓ | — |
| 60 | 01/10 | Il tratteggio funziona per il disabled? | ✓ | D |
| 61 | 01/10 | Oggi non ci sono i boxed: la soluzione che convince di più; «,00» in altro colore? | ✓ | — |
| 62 | 01/10 | Link nelle fonti | ✓ | regola |
| 63 | 01/10 | «,00» più piccolo? | ✓ | — |
| 64 | 01/10 | Perché è un radio? | ✓ | — |
| 65 | 01/10 | «,00» che segue la cifra in HTML? | ✓ | — |
| 66 | 01/10 | Alternative al tratteggio per il disabled | ✓ | D |
| 67 | 01/10 | L'euro sempre dopo la cifra | ✓ | — |
| 68 | 01/10 | Niente campi lunghi per gli importi | ✓ | — |
| 69a | 01/10 | Prefisso fisso e suffisso (variabile e fisso); compilabili in un campo separato | ✓ HTML (peso + unità) · ○ Figma | D |
| 69b | 01/10 | Autocomplete | ✓ | — |
| 69c | 01/10 | Date/time picker: **periodo**, date evidenziate o disabilitate | ✓ HTML periodo libero (chip + Dal/Al); ○ periodo con disponibilità (calendario con intervallo) · ○ Figma | P2 · D |
| 69d | 01/10 | «Altre idee»: casistiche non coperte | ◐ | P3 |
| 70 | 01/10 | Togliere da Figma i riferimenti al CSS del kit, segnandoli | ✓ | regola |
| 71 | 01/10 | Allineamento a sinistra o a destra nel campo, con fonti | ✓ | — |
| 72 | 01/10 | Titoletti A B C in blu, distanziati | ✓ | — |
| 73 | 01/10 | Date/time picker: tutte le casistiche, quando quello di sistema | ✓ (C3b) | — |
| 74 | 01/10 | Verificare a fondo a11y e fattibilità dei picker | ◐ manca la prova con lettori di schermo veri | P2 (§6) |
| 75 | 01/10 | Switch modificato, più pratico sul web | ✓ | — |
| 76 | 01/10 | Accanto a check e radio | ✓ | — |
| 77 | 01/10 | Nel kit ci sono messaggi con la × | ✓ | — |
| 78 | 01/10 | Recuperare tutti i messaggi | ✓ | — |
| 79 | 01/10 | Freccia della tendina disallineata | ✓ | — |
| 80 | 01/10 | Vedi se puoi fare di meglio (switch) | ✓ | — |
| 81 | 01/10 | Anche gli altri switch e checkbox | ✓ | — |
| 82 | 01/10 | Colori e proporzioni | ✓ | — |
| 83 | 01/10 | Manopola proporzionata a check e radio | ✓ (28 × 18) | D |
| 84 | 01/10 | Il titoletto nel kit? | ✓ | — |
| 85 | 01/10 | Raggio 8 → 16 | ✓ | D |
| 86 | 01/10 | Glifo di checkbox e toggle | ✓ | — |
| 87 | 01/10 | Stiamo qui per migliorare | ✓ | regola |
| 88 | 01/10 | Confronto visivo col kit as-is per ciò che cambia | ◐ | P2 confronto nell'artefatto |
| 89 | 01/10 | Perché il ring senza tastiera? Form completo per il kit | ✓ | — |
| 90 | 01/10 | Uno switch per il light mode? | ◐ solo nella pagina d'approfondimento | P2 chiaro/scuro |
| 91 | 01/10 | JS nuovo se serve | ✓ | regola |
| 92 | 01/10 | Separare il form dallo «spiegone», tutti i campi | ✓ | — |
| 93 | 01/10 | Calendario, file, ring inatteso sull'OTP | ✓ | — |
| 94 | 01/10 | Tap su tutto il box dei radio | ✓ | — |
| 95 | 01/10 | Dimensione icone, hint allineati | ✓ | — |
| 96 | 01/10 | Correggi e adegua Figma | ✓ | — |
| 97 | 02/10 | Dimensioni perfette (altezze, spaziature) | ◐ aree di tocco 48 non portate nei componenti Figma | P2 (§6) |
| 98 | 02/10 | Focus ring stesso colore del focus, con distacco | ✓ | D |
| 99 | 02/10 | Hover di link e bottoni | ✓ HTML · ○ Figma | D |
| 100 | 02/10 | Tutto anche su Figma | ◐ continuo | C, D |
| 101 | 02/10 | Spunta dei toggle strana | ✓ | — |
| 102 | 02/10 | OTP selected con bordo più spesso | ✓ | — |
| 103 | 02/10 | Non «kit oggi»; calendario a sinistra non cliccabile; ordine in Figma | ✓ (anche `docs/campi-boxati-adeguamento-kit.md` e `pagina.html`, 02/10 notte) | — |
| 104 | 02/10 | Toggle leggibile su mobile; vecchio focus ring nell'HTML | ✓ | — |
| 105 | 02/10 | «focus ring», non «anello di fuoco» | ✓ (anche `docs/campi-boxati-adeguamento-kit.md` e i commenti di `boxed.css`, 02/10 notte) | — |
| 106 | 02/10 | Campi a tutte le larghezze | ✓ HTML · ○ scatti in Figma | P2 (§6) |
| 107 | 02/10 | Password sull'artefatto | ✓ | — |
| 108 | 02/10 | Larghezza del campo, non breakpoint | ✓ HTML · ○ Figma | P2 (§6) |
| 109 | 02/10 | Valido con due hint | ✓ | — |
| 110 | 02/10 | Fondo #FDFDFD (degli input) | ✓ | — |
| 111 | 02/10 | Troppo chiaro: l'ottimale | ✓ #F7F7F9 | D |
| 112 | 02/10 | Vada per la tua proposta | ✓ | — |
| 113a | 02/10 | Evitare disallineamenti (email vs prefisso) | ✓ | — |
| 113b | 02/10 | Autocomplete sulla ricerca + hint | ✓ | — |
| 113c | 02/10 | Mostra/nascondi con l'icona | ✓ (dal 02/10 sera solo icona) | — |
| 113d | 02/10 | Radio boxed con check, evidenziate e no | ✓ HTML · ○ asse `control` sul set (page di libreria: «non ancora») | bloccato |
| 113e | 02/10 | Time picker e HTML dei campi | ✓ | — |
| 113f | 02/10 | M17 + M22 in HTML | ✓ | — |
| 113g | 02/10 | Messaggi medi/piccoli con la × | ✓ (piccolo poi senza) | — |
| 114 | 02/10 | Label allineate accanto a check e radio | ✓ | — |
| 115 | 02/10 | Tendine custom (bandiere) e miste con/senza autocomplete | ✓ | — |
| 116 | 02/10 | «i» o calendario cliccabili: fuori dal box? entrambi i casi? | ✓ prove A/B/C | D (M9) |
| 117 | 02/10 | Link dell'artefatto | ✓ | regola |
| 118 | 02/10 | Scenari e consiglio | ✓ | — |
| 119 | 02/10 | Tendina con icona e dati ricchi | ✓ | — |
| 120 | 02/10 | Maiuscolo e feedback durante la compilazione | ✓ | — |
| 121 | 02/10 | Fermarsi, piano | ✓ | — |
| 122 | 02/10 | Domande con alternative | ✓ | — |
| 123a | 02/10 | Ogni richiesta nel piano, con priorità; aggiornarmi | ✓ | regola |
| 123b | 02/10 | Check aspetto toggle in HTML | ✓ | — |
| 123c | 02/10 | Password solo la prima volta | ✓ | — |
| 123d | 02/10 | Tutti gli stati/varianti in HTML, pre e post compilazione | ✓ sezione «Stati dei campi» (29 celle, 10 pezzi, generata da `genera-stati.py`), con la tendina ricca con autocomplete · ○ Figma | D |
| 123e | 02/10 | Mini illustrazioni delle carte in tendina | ✓ | — |
| 123f | 02/10 | «Deve avere» come oggi | ✓ | — |
| 123g | 02/10 | Via la × dai piccoli | ✓ | — |
| 123h | 02/10 | Nota sul text-transform | ✓ | — |
| 123i | 02/10 | Stati di caricamento asincrono (toggle, autocomplete, skeleton) | ✓ HTML (scelte: ottimista, riga «Cerco…», skeleton) · ○ Figma | D |
| 123j | 02/10 | Errori e warning: hint singolo o doppio | ✓ (OTP ancora no) | P2 |
| 123k | 02/10 | UX/UI dei campi congelati | ✓ HTML · ○ Figma | D |
| 124 | 02/10 | Microinterazioni curate maniacalmente | ◐ HTML ✓: apertura elenchi e calendario, aiuto, messaggi, campo congelato, transizioni di hover e di stato, uscita delle voci del riepilogo; tutto ≤ 0,2 s ease-out, fermo con `prefers-reduced-motion` · ○ specifica motion Figma | P2 |
| 125 | 02/10 | Occhio agli hover (× dei messaggi) | ✓ HTML: censimento di 31 pezzi, regola per famiglia (README) · ○ Figma | D |
| 126 | 02/10 | In tavola solo ciò che serve al gruppo; HTML nell'artefatto | ◐ casistiche e confronti asciugati; testo HTML ancora da portare nell'artefatto | P1 → P2 artefatto |
| 127a | 02/10 | Confronto in ogni sezione dell'artefatto | ✓ blocco «Confronto con il KIT HTML» in fondo a ogni sezione: che cosa cambia + scatti affiancati KIT HTML / nuova UI a 1024 (`confronto-sezioni.mjs`, testi in `confronto-dati.py`) | — |
| 127b | 02/10 | Chiaro, scuro e chiaro su fondi colorati | ✓ HTML: sezione 9 «Campi su fondi diversi» (censimento: nel kit i campi stanno su bianco 128, pagina 26, motivo 3, grigio 2, azzurro 1; zero su scuro o saturo). Azzurro: bordo 2,95:1 → proposta #8A8B8E 3,2:1; giallo e blu: campi nel pannello bianco; tema scuro: proposta (#1A1C1E, box #2F3134, bordo #909194 5,4:1, casella #9FC0FF). Icona d'errore chiara da chiedere alla libreria · ○ Figma | D |
| 128 | 02/10 | Link all'artefatto più spesso | ✓ | regola |
| 129 | 02/10 | Link agli errori nel riepilogo più eleganti | ✓ HTML · ○ Figma | D |
| 130 | 02/10 | Rileggi la conversazione | ✓ (§6) | — |
| 131 | 02/10 | 1. libreria non ancora 2. main sì 3. Marina non serve | ✓ | — |
| 132 | 02/10 | Hover centrati sulle × | ✓ HTML · ○ Figma (stati hover) | D |
| 133 | 02/10 | Grammatica del kit as-is il più possibile | ✓ | regola |
| 134 | 02/10 | Tutta la storia della «i» | ✓ | — |
| 135 | 02/10 | Procedi | ✓ | — |
| 136 | 02/10 | Le prove «i» dentro/fuori vanno fatte | ✓ HTML e C12 | D (M9) |
| 137 | 02/10 | Icona cliccabile o indicativa, con l'aspetto | ✓ README · ○ guida Figma | D |
| 138 | 02/10 | Etichetta «Elenco» sulla freccia dei campi misti (facoltativa) | ✓ Paese e Motivo | — |
| 139 | 02/10 | Togliere mostra/nascondi con la parola | ✓ | — |
| 140 | 02/10 | Cartella a destra? A sinistra indica, a destra si clicca | ✓ | — |
| 141 | 02/10 | Tabella dei messaggi con le fasi | ✓ questa | — |
| 142 | 02/10 | Domande con le opzioni dove serve | ✓ | regola |
| 144 | 02/10 | Alla fine verifica di allineamento fra quanto fatto e scritto, Figma e kit | ◐ documenti ↔ HTML ✓ (02/10 notte, §8) · ○ Figma ↔ HTML (agente in Figma) | F |
| 143 | 02/10 | Risposte: interruttore ottimista, «Cerco…», skeleton, «Elenco» anche sul Motivo, **cestino** (non la ×) per togliere il file | ✓ HTML · ○ Figma | D |
| 145 | 02/10 | Aggiorna anche i contenuti del confronto | ◐ tavola di confronto: M6·M7, M9, M10, M11, M14, M20 aggiornate, M24–M29 nuove, sintesi; in corso pulizia termini tecnici e colonna «piano» · ✓ confronto nelle sezioni dell'artefatto | D, P2 |
| 146 | 02/10 | Spunta dell'interruttore minuscola e decentrata | ✓ HTML (4 × 7,5, inchiostro centrato a 0,2 px) · ○ Figma (pomello) | D |
| 147 | 02/10 | Clic sulla «i» → tip come da kit | ✓ HTML: prove A e B col popover del kit (sopra la «i»), Esc e clic fuori lo chiudono; C resta sotto il campo · ◐ Figma (M9, C12) | D |
| 148 | 02/10 | Freccia di «Elenco»: giù da chiusa, nera | ✓ HTML (la freccia segue l'elenco anche dopo la scelta) · ◐ Figma | D |
| 149 | 02/10 | Colore del messaggio d'attenzione: accessibilità | ✓ verificato: testo #A85700 5,13:1 sul fondo pagina (AA); bordo e icona #DF7400 del kit 3,11:1 (sopra il 3:1 degli elementi grafici, di poco) | — |
| 150 | 02/10 | Esiti dell'interruttore che salva: positivo, negativo e neutro | ✓ HTML («Notifiche via SMS»: neutro, testo scuro che resta) · ◐ Figma (C18, M26) | D |
| 151 | 02/10 | A che punto il piano? Dov'è il tema scuro, dove i campi su fondo colorato? | ✓ HTML (127b) · ○ Figma | P2 |
| 152 | 02/10 | Togliere l'interruttore focus ring nuovi/vecchi, solo nuovi | ✓ | — |
| 153 | 02/10 | «Confronto con il KIT HTML» → «… attuale» | ✓ | — |
| 154 | 02/10 | I contenuti del confronto non sono la fotografia attuale: rivederli uno per uno | ✓ scatti dai pezzi veri delle pagine del kit (`confronto-kit-vero.mjs` + `compone-kit-vero.py`), voci riscritte una per una su misure lette dal DOM, abbinamento per titolo di sezione | — |
| 155 | 02/10 | Codice via SMS con doppio messaggio (123j) | ✓ HTML: stati valido, attenzione ed errore con esito + nota · ○ Figma | D |
| 156 | 02/10 | Dal/Al del periodo senza calendario | ✓ campi in cifre gg/mm/aaaa, barre automatiche, errori sul campo che sbaglia (data che non esiste, dopo oggi, oltre 12 mesi, Al prima di Dal) · ○ Figma | D |
| 157 | 02/10 | Il time picker non c'era davvero | ✓ HTML: pannello degli orari come il calendario (mattina/pomeriggio, passo 15, pieni barrati, frecce/Invio/Esc), campo scrivibile in 24 ore con i due punti automatici e controllo di apertura, passo e disponibilità · ○ Figma | D |
| 158 | 02/10 | La spunta dei chip appare dopo un po' | ✓ era l'immagine del kit scaricata al primo clic: ora si carica con la pagina | — |
| 159 | 02/10 | Caricamento di più file con l'area di trascinamento | ✓ HTML: area del kit col raggio dei box, «Scegli i file» vero bottone, un box per file (nome, peso, barra, esito, cestino), controlli di formato, peso e numero · ○ Figma | D |
| 160 | 02/10 | Tema scuro: switch globale, ispirato al kit app | ✓ HTML: «Tema scuro» nella fascia (ricorda la scelta, segue il sistema), tutta la pagina; palette dell'app (#252628, box #313335, bordo #989B9F, giallo #EEDC00 per l'interazione, errore #F2A6A6), axe e sonda dei contrasti puliti; icone d'esito chiare in attesa della libreria (SEGNALAZIONE §25) · ○ Figma | D |
| 161 | 02/10 | Prefisso tagliato («+3…») | ✓ box del prefisso con bandiera a 160: «+353» e «+1268» stanno interi | — |
| 162 | 02/10 | Prosegui col piano | ✓ in corso: Figma (orario, periodo, fondi, codice via SMS; matrice degli stati, stress di larghezza, tocco 48) | D |
| 163 | 02/10 | Stepper numerico non valutato: censimento di tutti i controlli che mancano per un set completo | ✓ `CENSIMENTO-CONTROLLI.md`: al censimento 60 controlli, 38 coperti, 3 in parte, 19 mancanti · ✓ aggiornato al 02/10 notte: 63 righe, 52 coperti, 1 in parte, 10 mancanti; P1 nessuno, P2 4, P3 7 | P2/P3 |
| 164 | 02/10 | Footer semplice senza «Crescere sostenibili» | ✓ la riga in fondo del kit (come cerca e assistenza), senza fascia logo/social e senza il marchio | — |
| 165 | 02/10 | Il confronto non è allineato: priorità, rivedere ogni contenuto | ✓ artefatto: scatti rifatti (kit con l'area di trascinamento, nuova UI con «Altro periodo» aperto), voci riviste una per una contro il modulo di oggi (orario, Dal/Al senza calendario, più file, codice via SMS, interruttore, «i», fondi e tema scuro) · ◐ tavola Figma di confronto (agente) | P1 |
| 166 | 02/10 | Chip della risposta chiusa in scuro: giallo | ✓ | — |
| 167 | 02/10 | Icona del caricamento deformata | ✓ 62 × 48 come l'immagine del kit | — |
| 168 | 02/10 | Hover dei bottoni in scuro (azzurro del chiaro) | ✓ l'hover chiaro ora esclude il tema scuro | — |
| 169 | 02/10 | Domande e risposte sui controlli mancanti | ✓ stepper costruito sui riferimenti; intervallo con UN calendario a due tocchi; barra di ricerca in box; codice via SMS: caselle + prova del campo unico; indirizzo ricerca + campi; segmentato per 2-3 opzioni; tutto in parallelo | — |
| 170 | 02/10 | Controlli mancanti, in parallelo | ✓ consegnati i quattro gruppi in `nuovi/` (date 105 OK, numeri 190, ricerca 146, selezione 76; axe pulito in chiaro e scuro) · ◐ integrazione nel modulo con test, riepilogo errori e voci di confronto (agente) · ◐ Figma, tavole C23 e seguenti (agente) | P1/P2 |
| 171 | 02/10 | Decisioni di coerenza emerse dalle consegne | Invio senza voce scelta chiude l'elenco dell'autocomplete ✓ · comandi nel box (×, occhio, cestino, «i», −/+) **tutti neri** in chiaro e bianchi in scuro, come il KIT HTML attuale (deciso da Matteo il 02/10) · hover della chip scelta #1456C0 (scuro #DAC900) come il primario — **superato in serata**: il fondo resta #0047BB e il testo si sottolinea sulle multiple, nessun hover sulle singole (riga 177) · hover dei giorni #F5F5F7 (misurato nel modulo), fascia del periodo #F2F8FF · campo unico del codice senza maxlength · `data-validazione-propria`: la validazione generica non cancella più gli errori dei controlli che si validano da sé (difetto anche di «Altro periodo») | P1 |
| 172 | 02/10 | Commenti Figma su M0 e M5: «prove distanze fra campi 16 vs 24 sui diversi breakpoint» e «trovare alternativa con la X» (l'icona d'errore si confonde con la × che svuota) | ✓ prove in HTML in «Prove da decidere» (artefatto v40): stacco 24 / 16 / «16 a xs, 24 da sm» (consiglio: misto) · icona d'errore attuale / A pillola «!» / B icone del kit cerchio-triangolo-spunta / C ottagono (consiglio: B); verifica-js 192 OK · ○ Figma M0 e M5 dopo la scelta | P1 |
| 173 | 02/10 | OTP: icone ed etichetta sbagliate | ✓ pillola 20 × 14,4 non più schiacciata, legenda nel colore dello stato, esito e nota a filo delle caselle (v39) · ◐ set OTP in Figma | — |
| 174 | 02/10 | Niente hover su «Elenco» disabilitato | ✓ nessun hover sui comandi dei campi disabilitati, sonda su 20 disabilitati (v41) · ◐ riga nella tavola hover Figma | — |
| 175 | 02/10 | Commenti Figma: decisioni prese su M1·M2·M8, M3, M4, M5, M6·M7; etichetta in attenzione #A85700; M20 col messaggio medio; «inserire in confronti»; segmentato come decisione del gruppo; anatomia option 5-6 col contesto; cerchio azzurro e fascia del periodo percepibile; proposte della barra di ricerca | ✓ Figma: pill di stato su ogni riquadro (deciso / da decidere), sintesi in quattro elenchi, M31–M45 nuovi, M20 col medio, M44 pomello, M37 segmentato, anatomia option col contesto, C23 filtri · ✓ HTML (v42): etichetta d'attenzione #A85700, fascia del periodo col filo a ≥3:1 e cerchio azzurro, quattro varianti della barra di ricerca, filtri in pagina + alternativa B · ○ Figma: calendario e barra di ricerca | P1 |
| 176 | 02/10 | Note (hint) solo dove servono a capire le differenze | ✓ 10 note tolte, restano dove spiegano un formato, uno stato o una differenza dal kit | — |
| 177 | 02/10 | Hover accessibili (ribadito) | ✓ 51 elementi × 2 temi, 5 difetti corretti (etichetta che bloccava il puntatore, link del riepilogo a 24, 6 hover fuori da `(hover: hover)`, chip scelta che cambiava blu, cerchio grigio del calendario); sonda e tabella nel README · ○ riportare in Figma | P1 |
| 178 | 02/10 | Calendario dell'intervallo: versione con conferma per chiudere | ✓ HTML (v44): alternativa B con Annulla / Conferma (spento finché manca un estremo), consiglio B per il periodo; mezza fascia solo se il giorno accanto è nella stessa riga; 265 OK · ○ Figma | P1 |
| 179 | 02/10 | Pattern da Zenit (relazione `ZENIT-PATTERN.md`): portare opzione non disponibile col motivo, indirizzi salvati con «Un altro indirizzo», importo minimo/massimo, tessere a icona come filtro (+ gerarchia del pannello filtri) | ✓ HTML (02/10 notte): scelta non disponibile col motivo in «Pagamento» (tendina del conto e scelte in box), indirizzi salvati con «Un altro indirizzo» e importo «Da»/«A» in «Ricerca e indirizzo», tessere a icona come primo livello del pannello B (prova filtri, senza «Applica»: i filtri sono nel browser); verifiche in `verifica-js.mjs` (321 OK), scatti `scatti/zenit-*.png` · ✓ voci di confronto nelle tre sezioni · ✓ specifica per Figma nel README · ○ Figma | P1/P2 |

**Cose che questa tabella ha fatto emergere e che il piano non aveva**
- **Anatomia** (6): mancano le anatomie dei componenti nuovi (`option_boxed`, `listbox_boxed`, `requirement_boxed`, tendina custom) e del doppio messaggio (`feedback-text`) → D.
- ✓ **INVENTARIO di tutte le differenze** (18): §Q Q1–Q55, completato il 02/10 notte.
- **Casi C17–C20 in Figma** (campo congelato, stati di caricamento, riepilogo errori, hover per famiglia): ✓ nella tavola «casistiche», page WIP.
- **Stati hover in Figma** (99, 132): le varianti hover dei componenti nuovi e dei comandi nel box non ci sono → D.
- **OTP con doppio messaggio** (123j) → P2.
- **Campo congelato, riepilogo errori e prove «i» nelle tavole Figma** (123k, 129, 136, 137) → D.
- **Testo per l'HTML tolto da Figma da portare nell'artefatto** (126) → P2 artefatto.
- **Casi estremi e «altre idee»** (10, 69d): ricontrollare che i do/don't delle label lunghe ci siano e fare il giro delle casistiche mancanti → P3.

## 8. Verifica di allineamento documenti ↔ HTML (02/10 notte, richiesta 144)

Riletti README, CENSIMENTO-CONTROLLI, ZENIT-PATTERN, le `NOTE.md` di `nuovi/`, l'INVENTARIO e
`docs/campi-boxati-adeguamento-kit.md` contro l'include, i fogli e lo script del modulo. Corretto:

- **icone comando** nel box: ovunque `#1A1C1E` (in scuro bianche), non più il blu d'interazione (INVENTARIO Q21, BRIEF);
- **hover delle chip scelte**: fondo che resta `#0047BB` e testo sottolineato sulle multiple, niente hover sulle singole
  (INVENTARIO Q28, riga 171 qui sopra); dischi dei comandi al 10% (8% su «i» e stepper: da allineare nel CSS);
- **etichetta d'attenzione** `#A85700` decisa (INVENTARIO B7, C5, F6, M6, decisioni aperte);
- **«i»**: A e B col popover del KIT HTML attuale, C sotto il campo (README, Q20);
- **focus ring e hover proposti**: caricati sempre dalla pagina d'esempio, senza interruttore (README, Q27);
- **orario**: campo con il pannello degli orari, non più `type=time` (README, Q9, docs §15);
- **sezioni del modulo** nel README: 17 righe invece di 9;
- **CENSIMENTO-CONTROLLI**: 11 righe passate a «sì», tre righe nuove dai pattern Zenit, conti e priorità rifatti;
- **INVENTARIO**: 26 voci nuove (Q30–Q55) per le differenze dal KIT HTML attuale introdotte dal 02/10 sera;
- termini: «box» e non «scatola», «focus ring», «KIT HTML attuale» in INVENTARIO, docs, `pagina.html`, README della cartella
  di studio e commenti di `boxed.css`;
- fonti del confronto: v. `scratchpad/campi-boxati/confronto-dati.py` (link verificati);
- difetti del KIT HTML attuale portati in `CENSIMENTO.md` (radice).

Resta: Figma ↔ HTML (lo fa l'agente in Figma) e le voci in `RESIDUI.md` §136.
