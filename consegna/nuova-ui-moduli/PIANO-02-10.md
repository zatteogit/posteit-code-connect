# Nuova UI degli elementi di modulo — piano dopo le richieste del 02/10

Stato al 02/10 sera. Tutte le richieste di oggi, con che cosa è fatto (HTML, Figma), che cosa manca e in che ordine
chiuderlo. Le decisioni aperte sono in fondo: vanno prese prima dei passi che le toccano.

## 1. Richieste di oggi: stato

| # | richiesta | HTML | Figma | manca |
|---|---|---|---|---|
| 1 | non «kit oggi»: dire che cosa si vede | ✓ | ✓ tavole e scatti | `scratchpad/campi-boxati/INVENTARIO.md` (23) e `pagina.html` (15) |
| 2 | calendario a sinistra, non cliccabile | ✓ | ✓ (era già in testa) | — |
| 3 | WIP in ordine, informazioni aggregate | — | ✓ sei sezioni, casi nuovi in «casistiche» | guida e anatomia non aggiornate (passo C) |
| 4 | interruttore leggibile e allineato | ✓ 28 × 18, testo a 36 | ✓ set aggiornati | tavola «prova · pomello» ferma alle proposte A/B/C |
| 5 | focus ring vecchio nell'HTML | ✓ proposta attiva di default | ✓ token di proposta, distacco 2 | — |
| 6 | «focus ring», non «anello di fuoco» | ✓ | ✓ | INVENTARIO, pagina.html (come #1) |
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
- Maiuscolo automatico (IBAN, codice fiscale, codice sconto): JS che converte mentre si scrive senza spostare il cursore,
  più `autocapitalize="characters"` per le tastiere del telefono. Solo CSS non basta: il valore inviato resterebbe minuscolo.
- Feedback mentre si scrive:
  - IBAN: la nota conta i caratteri; a IBAN completo il controllo delle cifre (mod 97) dice subito se torna; prima di
    completarlo, nessun errore;
  - password: i requisiti si spuntano uno alla volta (testo e icona, non solo colore).
- ⚠ Gli **axe** delle verifiche non sono girati da giorni: `axe-core` non è installato e lo script salta il controllo
  senza dirlo. Va installato e rieseguito su tutti i pezzi nuovi.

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
- INVENTARIO e pagina.html: «kit oggi» e «anello».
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
| P1 | icone cliccabili e icone indicative: quando e che aspetto | guida: icona di tipo (indicativa, decorativa, neutra, niente hover né focus) contro icona comando (cliccabile: colore d'interazione, hover, focus ring, area 48, nome accessibile); casi limite (stato nell'etichetta, icone nelle voci di lista, icone nei messaggi) | README, artefatto, Figma guida |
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
