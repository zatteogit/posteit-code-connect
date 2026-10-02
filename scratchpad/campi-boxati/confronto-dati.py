"""Testi del confronto per sezione (artefatto del modulo): che cosa cambia rispetto al KIT HTML di oggi.
Ogni voce è verificata affiancando i due render: lo scatto «KIT HTML attuale» è fatto di pezzi presi dalle pagine
vere del kit (confronto-kit-vero.mjs + compone-kit-vero.py), lo scatto «nuova UI» è la sezione del modulo
(confronto-sezioni.mjs). Le misure vengono dal DOM (kit-pezzi/misure.json e la sonda sulla pagina del modulo).
costruisci-modulo.py abbina ogni voce alla sezione col TITOLO (h2), non con la posizione.
kit=False: nel kit non c'è niente da fotografare per quella sezione, si mostra solo il testo.
Forma di ogni voce: <strong>tema</strong>: com'è nel KIT HTML attuale → com'è nella nuova UI.
Ogni voce ha tre elenchi: comune=[…] (in comune col kit), cambia=[…] (le differenze) e consiglio=[…] (con le fonti
linkate); costruisci-modulo.py li mostra come «In comune», «Differenze» (in blu), «Consiglio»."""
# link delle fonti nei consigli
A = lambda url, t: '<a href="' + url + '" target="_blank" rel="noopener">' + t + '</a>'
SEZIONI = [
 dict(titolo='Dati personali', kit=True, comune=[
  "<strong>Grammatica</strong>: le classi del KIT HTML per campo, etichetta, nota ed errore (l’icona d’errore nell’etichetta, il rosso del kit), lo stesso font.",
  "<strong>Etichetta che sale</strong>: come nel kit, quando c’è un valore; cambia solo il posto, dentro il box.",
  "<strong>Radio</strong>: uguali al kit."], cambia=[
  "<strong>Campo</strong>: nel KIT HTML è una riga sotto il valore, alta 40, su fondo bianco, con l’etichetta che sale sopra la riga → un box alto 66, con bordo grigio su quattro lati, raggio 16 e fondo grigio chiarissimo; l’etichetta resta dentro il box e sale da 16 a 14 quando c’è un valore.",
  "<strong>Nota sotto il campo</strong>: corsivo da 12 → testo dritto da 14, stesso grigio.",
  "<strong>Errore</strong>: etichetta rossa con l’icona e riga rossa da 2, senza un messaggio sotto il campo → bordo rosso su tutto il box, etichetta rossa con l’icona e, sotto, il messaggio rosso da 14 seguito dalla nota grigia.",
  "<strong>Sola lettura</strong>: etichetta da 14 e valore grigio → stessa forma, ma valore in nero e allineato al testo dei campi, con la nota sotto.",
  "<strong>Data di nascita</strong>: nel KIT HTML una data è un campo solo, con il calendario a destra e la nota «gg/mm/aaaa» → tre box Giorno, Mese, Anno affiancati sotto la domanda.",
  "<strong>Tendina</strong>: riga sotto con la freccia → box come gli altri campi, con la freccia sulla riga del valore.",
  "<strong>Comune con i suggerimenti</strong> e <strong>Paese da scrivere o scegliere dall’elenco</strong>: nel KIT HTML non ci sono (l’esempio di suggerimenti della vetrina è spento).",
  "<strong>Domanda sopra le radio</strong>: nella vetrina del KIT HTML è da 14 regolare → semibold da 16."], consiglio=[
  "Messaggio d’errore sotto il campo, che dice che cosa fare (" + A('https://design-system.service.gov.uk/components/error-message/', 'GOV.UK, Error message') + "), e il riepilogo in cima al modulo (" + A('https://design-system.service.gov.uk/components/error-summary/', 'GOV.UK, Error summary') + ").",
  "Data di nascita in tre box Giorno, Mese, Anno (" + A('https://design-system.service.gov.uk/components/date-input/', 'GOV.UK, Date input') + ").",
  "Bordo del campo su quattro lati, almeno 3:1 sul fondo (" + A('https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html', 'WCAG 1.4.11') + "); elenco con suggerimenti come combobox (" + A('https://www.w3.org/WAI/ARIA/apg/patterns/combobox/', 'W3C APG, Combobox') + ")."]),
 dict(titolo='Contatti', kit=True, comune=[
  "<strong>Colori e icone d’esito</strong>: il verde del valido e l’arancio dell’attenzione del KIT HTML, con le sue icone nell’etichetta.",
  "<strong>Prefisso fisso</strong> (+39): testo fisso del campo, come nel kit."], cambia=[
  "<strong>Valido</strong>: etichetta verde con l’icona e riga verde da 2 → bordo verde su tutto il box e, sotto, «Indirizzo verificato» in verde prima della nota.",
  "<strong>Prefisso a tendina</strong>: nel KIT HTML il prefisso e il numero stanno sulla stessa riga, sotto un’unica etichetta → due box affiancati, Prefisso e Numero, sotto la domanda «Numero di cellulare».",
  "<strong>Prefisso con la bandiera</strong>: nel KIT HTML non c’è → tendina con la bandiera del paese e il prefisso, in un box largo 160 che tiene anche i prefissi a quattro cifre («+353», «+1268»).",
  "<strong>Prefisso fisso</strong> (+39): grigio prima del valore, sulla riga → dentro il box, sulla riga del valore.",
  "<strong>Attenzione</strong>: etichetta arancio con l’icona e riga arancio da 2; quell’arancio sul bianco fa 3,2:1 → bordo arancio e icona arancio, etichetta grigia; il messaggio sotto è in un arancio più scuro, a 5,2:1."], consiglio=[
  "Numero di telefono in un campo solo, con il prefisso a parte se serve l’estero (" + A('https://design-system.service.gov.uk/patterns/telephone-numbers/', 'GOV.UK, Telephone numbers') + ").",
  "Testo dell’attenzione almeno 4,5:1 (" + A('https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html', 'WCAG 1.4.3') + "): da qui l’arancio più scuro del messaggio."]),
 dict(titolo='Ricerca e indirizzo', kit=True, comune=[
  "<strong>Chip dei filtri</strong>: lo stesso markup delle chip del KIT HTML, con la spunta della scelta multipla e la chip scelta piena di blu (misure del modulo: 48, raggio 8, testo da 16).",
  "<strong>Periodo a chip</strong>: come nel pannello «Filtra» di conti, i periodi pronti sono chip a scelta singola.",
  "<strong>Lente</strong>: la stessa icona dell’iconset del kit."], cambia=[
  "<strong>Barra di ricerca</strong>: nel KIT HTML è una pillola alta 60, bianca, con l’etichetta nascosta e il testo segnaposto come unica scritta; il bottone tondo blu con la lente ha per nome un «title» e dentro l’icona c’è «Lorem ipsum» → box come gli altri campi, etichetta visibile che sale, lente a sinistra che indica, × per svuotare e «Cerca» scritto a destra; Invio cerca e un suggerimento scelto cerca subito.",
  "<strong>Indirizzo</strong>: nel KIT HTML non c’è (il modulo del kit ha solo campi singoli) → si cerca l’indirizzo e la scelta compila Via e numero civico, CAP, Comune e Provincia, che restano modificabili; chi non lo trova usa «Inseriscilo a mano», che apre i campi vuoti.",
  "<strong>CAP e Provincia</strong>: nel KIT HTML non ci sono → box corti; il CAP vuole 5 cifre, la provincia scritta per intero («Rieti») diventa la sigla; gli errori sotto il box, come gli altri campi.",
  "<strong>Chip a scelta multipla</strong>: su cerca-mappa sono radio con un nome diverso ciascuna, in un gruppo dichiarato a scelta singola: una volta scelte non si tolgono più e il lettore di schermo sente tanti gruppi da un’opzione → checkbox in un gruppo con la legenda.",
  "<strong>Filtri attivi</strong>: nel pannello di conti si applicano con «Applica e cerca» e a pannello chiuso non si vedono → si applicano subito, il numero dei movimenti si aggiorna e si annuncia; sopra l’elenco i filtri applicati come chip con la × e «Azzera filtri»."], consiglio=[
  "Barra boxed con «Cerca» scritto: il nome del comando è la parola che si vede (" + A('https://www.w3.org/WAI/WCAG22/Understanding/label-in-name.html', 'WCAG 2.5.3') + "), senza «title» né testo segnaposto (" + A('https://carbondesignsystem.com/components/search/usage/', 'Carbon, Search') + ").",
  "Indirizzo: ricerca più campi separati e modificabili, con la strada «a mano» sempre in vista (" + A('https://design-system.service.gov.uk/patterns/addresses/', 'GOV.UK, Addresses') + ").",
  "Filtri: checkbox in un gruppo con la legenda (" + A('https://design-system.service.gov.uk/components/checkboxes/', 'GOV.UK, Checkboxes') + ") e filtri applicati come chip da togliere (" + A('https://design-patterns.service.justice.gov.uk/patterns/filter-a-list/', 'Ministry of Justice, Filter a list') + ")."]),
 dict(titolo='Pagamento', kit=True, comune=[
  "<strong>€ e %</strong>: testo fisso del campo, come nel kit.",
  "<strong>Scelta fatta in box</strong>: bordo blu da 2 e fondo azzurro, come nel kit.",
  "<strong>Tendina semplice</strong>: l’elemento del kit."], cambia=[
  "<strong>Importi</strong>: nel KIT HTML il valore sta a sinistra, l’€ in fondo alla riga oppure prima del numero, e i centesimi in un secondo campo corto separato dalla virgola → valore allineato a destra con l’€ subito dopo, centesimi nello stesso box («50,00 €», «21,30 €»); lo stesso per «%».",
  "<strong>Euro e centesimi come due campi</strong>: due box affiancati con la virgola in mezzo e l’€ dopo; in errore, bordo rosso sui due box e messaggio sotto.",
  "<strong>Aiuto sul campo</strong>: nel KIT HTML è la «i» dentro il campo, che apre un popover → per l’IBAN un link sotto la nota, «Dove trovo l’IBAN?».",
  "<strong>Azione nel campo</strong> («Applica» del codice sconto): nel KIT HTML non c’è; un comando accanto a un campo è un bottone blu a pillola fuori dal campo, come «Carica» → una parola blu dentro il box, dopo il valore.",
  "<strong>Scelte in box</strong>: nel KIT HTML solo la scelta fatta ha il box, con bordo blu da 2, fondo azzurro e raggio 8; le altre sono radio senza bordo → ogni scelta sta in un box con bordo grigio e raggio 16, e la scelta fatta prende bordo blu da 2 e fondo azzurro.",
  "<strong>Checkbox in box</strong> (Servizi aggiuntivi): nel KIT HTML le scelte in box sono solo radio; per le checkbox c’è la checkbox semplice o la tessera quadrata con l’icona → stesso box delle radio.",
  "<strong>Tendine con l’immagine della carta o con l’icona del conto</strong>: nel KIT HTML non ci sono; la tendina mostra solo testo."], consiglio=[
  "Unità e valuta come testo fisso accanto al valore (" + A('https://designsystem.digital.gov/components/input-prefix-suffix/', 'U.S. Web Design System, Input prefix or suffix') + ").",
  "Aiuto scritto sotto il campo invece che nascosto dietro un’icona (" + A('https://design-system.service.gov.uk/components/text-input/', 'GOV.UK, Text input: hint') + ").",
  "Scelte in box per radio e checkbox, con l’area di tocco grande (" + A('https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html', 'WCAG 2.5.8') + ")."]),
 dict(titolo='Ritiro', kit=True, comune=[
  "<strong>Chip della fascia oraria</strong>: il markup del kit, la scelta fatta piena di blu.",
  "<strong>Area di testo</strong>: lo stesso elemento, con il bordo su quattro lati."], cambia=[
  "<strong>Data</strong>: icona del calendario a destra, che è un link «Apri il calendario» → icona a sinistra, che dice soltanto che è una data; il calendario si apre toccando il campo (o con Freccia giù) e il campo resta scrivibile.",
  "<strong>Fascia oraria a chip</strong>: chip alte 35, a pillola, testo da 14 → chip alte 48 con raggio 8, testo da 16; la scelta fatta resta blu piena.",
  "<strong>Ricerca dell’ufficio</strong>: nel KIT HTML la ricerca è una barra a pillola alta 60 con il bottone tondo blu a destra; il campo «Localizzami» ha l’icona a destra → box come gli altri campi, lente a sinistra; la × per svuotare compare quando c’è un valore.",
  "<strong>Ora</strong>: nel KIT HTML un campo per l’ora non c’è → orologio a sinistra e, toccando il campo, il pannello degli orari come il calendario: mattina e pomeriggio, ogni 15 minuti, quelli pieni barrati; si può anche scrivere l’ora in 24 ore (i due punti li mette il campo) e il campo dice se è fuori orario, fuori passo o già pieno.",
  "<strong>Peso e unità</strong>: nel KIT HTML un’unità è un testo fisso in fondo al campo, come l’€; una tendina per l’unità non c’è → due box affiancati, il peso e una tendina per l’unità.",
  "<strong>Note</strong>: area di testo col bordo grigio chiaro su quattro lati, raggio 8, etichetta sopra, nessun contatore → box come gli altri campi, raggio 16, etichetta dentro, e sotto il contatore che scala mentre si scrive («Hai ancora 200 caratteri»)."], consiglio=[
  "Calendario in un dialogo con la tastiera completa (" + A('https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/examples/datepicker-dialog/', 'W3C APG, Date Picker Dialog') + "); orari a pannello (" + A('https://m3.material.io/components/time-pickers/overview', 'Material 3, Time pickers') + ").",
  "Contatore che scala mentre si scrive (" + A('https://design-system.service.gov.uk/components/character-count/', 'GOV.UK, Character count') + ")."]),
 dict(titolo='Quantità e scelte brevi', kit=True, comune=[
  "<strong>Cursore</strong>: pomello tondo da 24 blu e pista sottile, come il cursore della vetrina del KIT HTML; è l’input nativo.",
  "<strong>Segmentato</strong>: il markup delle chip del kit, con la scelta piena di blu e il testo bianco."], cambia=[
  "<strong>Stepper − n +</strong>: nel KIT HTML non c’è; un numero si scrive in un campo → box con − e + ai lati del valore, frecce della tastiera come un controllo nativo, − spento al minimo e + al massimo; un valore fuori intervallo resta scritto e prende l’errore all’uscita («Al massimo 10 pezzi»).",
  "<strong>Cursore</strong>: nel KIT HTML c’è solo in vetrina, con la bolla del valore sopra il pomello; il focus del pomello è spento (da tastiera non si vede dove si è) e la parte piena della pista è giusta solo da 0 a 100; due esempi su tre puntano a un elenco di tacche che non esiste → niente bolla: il valore sta in un campo collegato con l’€, cursore e campo si muovono insieme; focus ring sul pomello; minimo e massimo sotto la pista.",
  "<strong>Controllo segmentato</strong>: nel KIT HTML c’è solo lo stile di una pillola azzurra, senza nessuna pagina che lo usi → una barra alta 48 con raggio 8, segmenti larghi uguali; è un gruppo di radio e cambia quale campo compilare (codice fiscale o partita IVA).",
  "<strong>Hover della scelta fatta</strong>: nel KIT HTML la chip scelta schiarisce → #1456C0, lo stesso del bottone primario; vale per tutte le chip del modulo."], consiglio=[
  "Stepper per piccole quantità, con le frecce della tastiera (" + A('https://www.w3.org/WAI/ARIA/apg/patterns/spinbutton/examples/quantity-spinbutton/', 'W3C APG, Quantity Spin Button') + "); per intervalli ampi un campo o il cursore (" + A('https://carbondesignsystem.com/components/number-input/usage/', 'Carbon, Number input') + ").",
  "Cursore sempre col campo collegato, per il valore preciso (" + A('https://carbondesignsystem.com/components/slider/usage/', 'Carbon, Slider') + ").",
  "Segmentato per 2 o 3 opzioni brevi; con etichette lunghe o più opzioni, le chip (" + A('https://m3.material.io/components/segmented-buttons/overview', 'Material 3, Segmented buttons') + ")."]),
 dict(titolo='Profilo', kit=True, comune=[
  "<strong>Chip</strong> a scelta singola e multipla: lo stesso markup del kit, con la spunta sulla scelta multipla.",
  "<strong>Radio</strong>: la tastiera nativa (frecce per scegliere)."], cambia=[
  "<strong>Chip</strong>, a scelta singola e multipla: alte 35, a pillola, testo da 14 → alte 48, raggio 8, testo da 16.",
  "<strong>Risposta singola</strong>: nel KIT HTML le chip restano tutte in vista → dopo la scelta resta solo la chip scelta, con la × per cambiarla, e sotto compare la domanda che ne dipende.",
  "<strong>Sì / No</strong>: nel KIT HTML due radio in linea, senza box → due scelte in box affiancate.",
  "<strong>Tessere quadrate con l’icona</strong>: ci sono nel KIT HTML, la nuova UI non le usa in questo modulo."], consiglio=[
  "Chip alte 48, per l’area di tocco (" + A('https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html', 'WCAG 2.5.8') + "; " + A('https://m3.material.io/components/chips/overview', 'Material 3, Chips') + ").",
  "Domanda che dipende dalla risposta subito sotto (" + A('https://design-system.service.gov.uk/components/radios/', 'GOV.UK, Radios: conditionally revealing') + ")."]),
 dict(titolo='Movimenti da scaricare', kit=True, comune=[
  "<strong>Periodi pronti a chip</strong>: come nel pannello «Filtra» di conti.",
  "<strong>Dal e Al</strong>: due campi affiancati con la nota «gg/mm/aaaa»."], cambia=[
  "<strong>Periodi pronti a chip</strong>: nel KIT HTML stanno nel pannello che si apre con «Filtra», chip alte 35 a pillola → chip alte 48 con raggio 8.",
  "<strong>Dal e Al</strong>: nel KIT HTML sono due campi a riga con il calendario a destra e la nota «gg/mm/aaaa» sotto ciascuno, sempre in vista nel pannello del filtro → compaiono solo scegliendo «Altro periodo»: due box senza calendario, la data si scrive in cifre (le barre le mette il campo), una nota sola per i due.",
  "<strong>Errori del periodo</strong>: nel KIT HTML non ci sono → sul campo che sbaglia, con il messaggio sotto la riga: data che non esiste, dopo oggi, più indietro di 12 mesi, «Al» prima di «Dal»."], consiglio=[
  "Date che la persona conosce già: si scrivono, senza calendario (" + A('https://design-system.service.gov.uk/patterns/dates/', 'GOV.UK, Dates') + ")."]),
 dict(titolo='Date: periodo e scadenza', kit=True, comune=[
  "<strong>Dal e Al</strong>: due campi affiancati con la nota «gg/mm/aaaa», come nel filtro di bacheca.",
  "<strong>Calendario</strong>: quello del modulo (stessi giorni, stessa tastiera), con in più la fascia del periodo."], cambia=[
  "<strong>Apertura del calendario</strong>: in bacheca l’icona a destra è un link «Apri il calendario» che non apre niente → l’icona sta a sinistra e indica; toccando il box (o con Freccia giù) si apre un calendario solo per i due campi.",
  "<strong>Due tocchi</strong>: nel KIT HTML non ci sono → il primo tocco fissa l’inizio, il secondo la fine; la fascia mostra il periodo e segue il puntatore; Esc o «Annulla» rimettono le date di prima.",
  "<strong>Limiti ed errori</strong>: nel KIT HTML non ci sono → i giorni fuori dai limiti sono barrati e non si scelgono; il messaggio va sul campo che sbaglia (data che non esiste, dopo oggi, più di 12 mesi indietro, «Al» prima di «Dal») ed entra nel riepilogo in cima al modulo.",
  "<strong>Rispetto ad «Altro periodo»</strong>: quello resta senza calendario (chi sceglie un periodo suo sa già le date); questo serve quando ci sono giorni non disponibili.",
  "<strong>Scadenza della carta</strong>: nel KIT HTML non c’è un campo (la scadenza compare solo disegnata sull’illustrazione della carta) → due box Mese e Anno, come la data di nascita, con il completamento automatico del browser per le carte; l’errore va sul pezzo sbagliato, la carta scaduta su tutti e due."], consiglio=[
  "Calendario a dialogo con la tastiera completa (" + A('https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/examples/datepicker-dialog/', 'W3C APG, Date Picker Dialog') + "); il periodo con inizio, fine e fascia (" + A('https://m3.material.io/components/date-pickers/overview', 'Material 3, Date pickers') + ").",
  "Mese e anno in due box, senza salto automatico da un box all’altro (" + A('https://design-system.service.gov.uk/components/date-input/', 'GOV.UK, Date input') + "), come chiede la scadenza GOV.UK Pay (" + A('https://github.com/alphagov/pay-frontend/blob/master/app/views/charge.njk', 'pay-frontend') + ")."]),
 dict(titolo='Documenti e accesso', kit=True, comune=[
  "<strong>Area di trascinamento</strong>: il bordo tratteggiato blu, «Trascina qui…» e il bottone, come nel kit.",
  "<strong>Password</strong>: l’occhio a destra per mostrarla.",
  "<strong>Codice via SMS</strong>: una cifra per casella."], cambia=[
  "<strong>Motivo da scrivere o scegliere dall’elenco</strong>: nel KIT HTML non c’è; c’è la tendina.",
  "<strong>Caricamento di un file</strong>: nel KIT HTML il campo ha la cartella a destra e accanto il bottone «Carica» → cartella a sinistra, nessun bottone (si tocca il box), e il cestino compare nel box solo quando un file è scelto.",
  "<strong>Caricamento di più file</strong>: nel KIT HTML c’è l’area di trascinamento grigia col tratteggio blu, «Trascina qui il documento oppure» e il bottone «Carica» (nella vetrina, a 1024, l’area si stringe a 100 px e taglia il testo; il campo file non si raggiunge da tastiera); i file caricati sono box azzurri con «elimina»; durante il caricamento l’area mostra la percentuale e «Annulla» → la stessa area col raggio 16 e il fondo dei campi, che si accende quando ci si trascinano sopra i file; «Scegli i file» è un bottone vero; sotto, un box bianco per file con nome, peso, barra di avanzamento, esito (verde caricato, rosso col motivo) e cestino; controlla formato, peso e numero.",
  "<strong>Password</strong>: occhio a destra, riga sotto, nessun elenco di requisiti → occhio a destra nel box; sotto, i requisiti in box grigi che diventano verdi con la spunta mentre si scrive.",
  "<strong>Codice via SMS</strong>: nella vetrina del kit otto caselle a riga, larghe 32 e alte 40, con un trattino, e la nota sotto → caselle a box larghe 48 e alte 66, raggio 16 (qui sono sei); negli esiti, il messaggio colorato sopra la nota, come gli altri campi.",
  "<strong>Disabilitato</strong>: riga tratteggiata grigia, testo ed etichetta grigi → box grigio pieno senza bordo, testo grigio."], consiglio=[
  "Caricamento con un bottone vero e l’elenco dei file sotto (" + A('https://design-system.service.gov.uk/components/file-upload/', 'GOV.UK, File upload') + ").",
  "Password con i requisiti in vista mentre si scrive (" + A('https://design-system.service.gov.uk/patterns/passwords/', 'GOV.UK, Passwords') + ").",
  "Codice via SMS con il completamento automatico del telefono (" + A('https://web.dev/articles/sms-otp-form', 'web.dev, SMS OTP form') + ")."]),
 dict(titolo='Più scelte e codice', kit=True, comune=[
  "<strong>Chip</strong>: le scelte fatte sono chip piene di blu con la ×, come la risposta che resta nella sezione Profilo.",
  "<strong>Caselle del codice</strong>: le stesse del modulo, nate dal codice usa e getta della vetrina del KIT HTML."], cambia=[
  "<strong>Selezione multipla da elenco</strong>: nel KIT HTML non c’è (l’unico elenco con suggerimenti, a scelta singola, è spento); con molte voci restano le chip a checkbox → campo con elenco filtrabile e caselle di spunta; le scelte diventano chip sotto il box, con la × e il contatore («3 scelti su 5»).",
  "<strong>Massimo e obbligo</strong>: nel KIT HTML non ci sono → arrivati al massimo il campo va in attenzione e dice che cosa fare («togline uno»); se la scelta è obbligatoria, all’invio il campo prende l’errore e la voce entra nel riepilogo in cima al modulo.",
  "<strong>Reinvio del codice</strong>: nel KIT HTML non c’è → sotto la nota «Non hai ricevuto il codice?» con l’attesa che scende (0:30), poi «Invialo di nuovo»; mentre invia, «Invio in corso…»; il codice scaduto è un’attenzione con «Invia un nuovo codice».",
  "<strong>Caselle</strong>: nella vetrina del kit otto caselle a riga, 32 × 40 → sei caselle a box, 48 × 66.",
  "<strong>Codice in un campo unico</strong> (prova): nel KIT HTML non c’è → un box solo, cifre spaziate; si incolla anche con spazi e trattini, e la lunghezza la controlla la validazione («Il codice ha 6 cifre: scrivile tutte, come nell’SMS»)."], consiglio=[
  "Selezione multipla: le scelte fuori dal box, ognuna col suo bottone, e annunci espliciti (" + A('https://www.24a11y.com/2019/select-your-poison/', 'Sarah Higley, Select your poison') + "; " + A('https://carbondesignsystem.com/components/dropdown/usage/', 'Carbon, Dropdown') + "); da provare con i lettori di schermo.",
  "Codice: il campo unico, che funziona anche senza JavaScript per il riempimento dall’SMS, per incollare e per il lettore di schermo (" + A('https://design-system.service.gov.uk/patterns/confirm-a-phone-number/', 'GOV.UK, Confirm a phone number') + "; " + A('https://web.dev/articles/sms-otp-form', 'web.dev, SMS OTP form') + ")."]),
 dict(titolo='Consensi e preferenze', kit=True, comune=[
  "<strong>Messaggi</strong> grande, medio e piccolo: uguali al kit.",
  "<strong>Checkbox</strong>: uguali al kit."], cambia=[
  "<strong>Domanda sopra le checkbox</strong>: in semibold da 16, come la domanda sopra le radio.",
  "<strong>Interruttore</strong>: nel KIT HTML un binario chiaro di 36 × 16 con il pomello da 20 che sporge sopra e sotto → binario di 28 × 18 col pomello dentro, blu pieno con la spunta quando è acceso; la descrizione va sotto l’etichetta, in grigio da 14.",
  "<strong>Salvataggio dell’interruttore</strong>: nel KIT HTML non c’è → scatta subito e, mentre salva, un anello nel pomello e «Salvataggio…» sotto; poi uno di tre esiti: «Salvato» in verde, che torna alla descrizione dopo un attimo; un esito neutro che resta, in testo scuro («Salvato: gli SMS partono entro 24 ore»); se non riesce, l’interruttore torna com’era e sotto compare il messaggio rosso.",
  "<strong>× dei messaggi</strong>: nel KIT HTML in hover non cambia → un disco del colore del messaggio, al 10%, centrato sulla ×."], consiglio=[
  "Interruttore per le impostazioni che valgono subito (" + A('https://www.w3.org/WAI/ARIA/apg/patterns/switch/', 'W3C APG, Switch') + "; " + A('https://m3.material.io/components/switch/overview', 'Material 3, Switch') + ").",
  "Esito del salvataggio annunciato senza spostare il focus (" + A('https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html', 'WCAG 4.1.3') + ")."]),
 dict(titolo='Prove da decidere · la «i» dentro o fuori dal box', kit=True, comune=[
  "<strong>A</strong>: la «i» dentro il campo con il popover grigio scuro del kit."], cambia=[
  "<strong>A · «i» dentro il box</strong>: è la forma del KIT HTML: la «i» nera a destra nel campo, al clic un popover grigio scuro sopra il campo → stessa posizione e stesso popover; la «i» resta nera come nel KIT HTML (tutti i comandi nel box sono neri, in scuro bianchi) e si riconosce come comando dal disco in hover, dal cursore e dal focus ring; Esc e un clic fuori chiudono il popover.",
  "<strong>B · «i» fuori dal box</strong> (stesso popover) e <strong>C · link sotto la nota</strong> (la spiegazione si apre sotto il campo): nel KIT HTML non ci sono; sono le alternative da decidere."], consiglio=[
  "Da decidere col gruppo di design. Il contenuto che si apre deve chiudersi con Esc e restare finché serve (" + A('https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html', 'WCAG 1.4.13') + "); per C, la spiegazione che si apre sotto il campo (" + A('https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/', 'W3C APG, Disclosure') + ")."]),
 dict(titolo='Prove da decidere · stacco fra i campi, 16 o 24', kit=True, comune=[
  "<strong>Stacco 24 nel campo</strong>: nel KIT HTML attuale lo stacco fra un campo e il successivo è il padding-bottom di 24 del <code>.form-group</code> (core.css, al posto dei 15 di margin-bottom di Bootstrap 3); il modulo boxed lo tiene, e anche il gruppo di radio ha 24 sotto.",
  "<strong>Stacco interno</strong>: box → messaggio o nota a 8 in tutte e tre le prove."], cambia=[
  "<strong>Misura sul modulo</strong> (sonda-stacchi.mjs, 360 · 414 · 768 · 1024 · 1440): fra due campi in colonna lo stacco è 24 a ogni larghezza, sia dopo il box sia dopo la nota o il messaggio; gli stacchi più grandi (44–388) vengono dalle righe a due colonne, dove la riga dopo parte sotto la colonna più alta.",
  "<strong>16 ovunque</strong>: il pezzo di prova (6 campi, un errore con messaggio e nota, una riga a due colonne, un gruppo di radio) scende da 707 a 659 a xs (−48, −7%) e da 499 a 467 da sm (−32, −6%); tutto il modulo a 414 da 16 725 a 16 137 (−588, −3,5%), a 1024 da 12 100 a 11 713 (−387).",
  "<strong>Prima schermata a 414 × 896</strong>: 5 campi interi su 6 con 24 e con 16, «Continua» sotto la piega in tutti e due i casi (a 996 e a 948); con le barre di Safari (finestra 748) 3 campi con 24, 4 con 16.",
  "<strong>Raggruppamento</strong>: con 16 la nota sta a 8 dal suo box e a 16 dal campo dopo (2 a 1), con 24 a 3 a 1: tutte e due si leggono. Da sm, nelle righe a due colonne, lo spazio fra le colonne è 24: con 16 in verticale le colonne sono più vicine in verticale che in orizzontale e la pagina si legge per colonne invece che per righe.",
  "<strong>16 a xs, 24 da sm</strong>: a xs c’è una colonna sola e il problema delle colonne non c’è; prende il guadagno di 16 dove lo schermo è corto e tiene 24 dove ci sono le righe a due colonne."], consiglio=[
  "Da decidere col gruppo di design. I numeri suggeriscono <strong>16 a xs, 24 da sm</strong>: è anche la scelta di GOV.UK, che dà al <code>.govuk-form-group</code> 20 su mobile e 30 da tablet (" + A('https://github.com/alphagov/govuk-frontend/blob/main/packages/govuk-frontend/src/govuk/objects/_form-group.mixin.scss', 'GOV.UK Frontend, form-group') + ", " + A('https://github.com/alphagov/govuk-frontend/blob/main/packages/govuk-frontend/src/govuk/settings/_spacing.scss', 'scala responsive 6') + "); USWDS tiene 24 fissi, come margin-top del <code>.usa-form-group</code> (" + A('https://github.com/uswds/uswds/blob/develop/packages/usa-form-group/src/styles/_usa-form-group.scss', 'USWDS, form group') + "); Carbon 32 fra i form item (" + A('https://carbondesignsystem.com/components/form/style/', 'Carbon, Form style') + "); Material 3 fissa solo i 4 fra box e testo di supporto (" + A('https://github.com/material-components/material-web/blob/main/tokens/_md-comp-filled-field.scss', 'material-web, supporting-text-top-space') + "), non lo stacco fra campi.",
  "<strong>Dove vive lo stacco</strong>: nel componente (come oggi, GOV.UK e USWDS) ogni campo si porta dietro il suo spazio, e l’ultimo campo prima del bottone ne lascia uno in più; nel contenitore (gap di una pila, come lo <code>Stack</code> di Carbon) il campo è neutro e lo spazio lo decide il modulo, ma con le righe Bootstrap (float e <code>.row</code>) un gap non attraversa le righe e andrebbe rifatto il markup. Per chi adegua il kit, la via corta: il valore lo decide il contenitore e il campo lo porta, con una variabile: <code>.form-ui-boxed { --stacco-campi: 1rem }</code>, da sm <code>1.5rem</code>, e <code>.form-group-boxed { padding-bottom: var(--stacco-campi, 1.5rem) }</code> (lo stesso per <code>fieldset.form-choices</code> e la nota sotto i gruppi di box). I moduli del kit che non usano il boxed non cambiano."]),
 dict(titolo='Prove da decidere · l’icona dell’errore', kit=True, comune=[
  "<strong>Attuale</strong>: le pillole d’esito del KIT HTML nell’etichetta (<code>input-state-error.svg</code>, <code>-warning</code>, <code>-success</code>), 20 × 14,4, con il nome «Errore:», «Attenzione:», «Valido:»."], cambia=[
  "<strong>Il problema</strong>: la pillola d’errore ha una × bianca, e nello stesso box la × nera (<code>009a-close-m</code>, 24) svuota il campo: due × nella stessa riga, una è un comando e l’altra no, e quella d’errore si legge come «cancella».",
  "<strong>Errore e attenzione si distinguono solo per il segno</strong>: stessa pillola, × contro !; rosso e arancio fra loro fanno 2,1:1, quindi senza il colore resta il segno da 9 px. E la pillola arancio sul box (#E47701 su #F7F7F9) fa 2,8:1, sotto il 3:1 delle forme (WCAG 1.4.11).",
  "<strong>A · pillola rossa con «!», attenzione a triangolo</strong>: niente più × d’esito; errore e attenzione hanno due forme (pillola, triangolo <code>004a-warning-m</code> del kit). Il triangolo è #A85700 (4,9:1 sul box, il colore dei messaggi d’attenzione). Asset nuovo: la pillola rossa col «!» (SEGNALAZIONE-LIBRARY §26).",
  "<strong>B · solo icone del kit</strong>: errore <code>003a-error-m</code> (cerchio con «!», la stessa del riepilogo degli errori in cima al modulo), attenzione <code>004a-warning-m</code> (triangolo), valido <code>010a-check-m</code>, a 20. Tre forme diverse, nessun asset nuovo; sono a contorno, più leggere delle pillole (6,0:1 l’errore sul box).",
  "<strong>C · ottagono rosso con «!»</strong>: forma nuova disegnata come le pillole, 16 × 16; resta pieno come oggi, ma a 16 l’ottagono si distingue poco da un cerchio e dalla pillola d’attenzione, che ha lo stesso «!».",
  "<strong>In scuro</strong>: in tutte le varianti forma nella tinta chiara dello stato e segno scuro, come le pillole del tema scuro proposto (errore #F2A6A6 6,5:1 sul box)."], consiglio=[
  "<strong>B</strong>: cerchio con «!» per l’errore e triangolo per l’attenzione è la coppia di Material (" + A('https://github.com/material-components/material-components-android/blob/master/lib/java/com/google/android/material/textfield/res/drawable/mtrl_ic_error.xml', 'mtrl_ic_error') + ") e di Carbon (" + A('https://github.com/carbon-design-system/carbon/blob/main/packages/react/src/internal/useNormalizedInputProps.tsx', 'WarningFilled per l’errore, WarningAltFilled per l’attenzione') + "); usa solo icone che il kit ha, ed è già l’icona del riepilogo degli errori. GOV.UK e USWDS non mettono icone: bordo rosso e messaggio, con «Error:» per il lettore di schermo (" + A('https://design-system.service.gov.uk/components/error-message/', 'GOV.UK, Error message') + ").",
  "Material, quando c’è l’errore, nasconde l’icona in coda (" + A('https://github.com/material-components/material-components-android/blob/master/lib/java/com/google/android/material/textfield/EndCompoundLayout.java', 'EndCompoundLayout') + "): da noi la × resta, perché svuotare serve proprio quando il valore è sbagliato; per questo l’errore non deve usare la stessa forma.",
  "Seconda scelta A, se il gruppo vuole tenere la forma piena delle pillole (va chiesta la pillola rossa col «!»). Forma diversa fra errore e attenzione anche senza colore (" + A('https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html', 'WCAG 1.4.1') + "), almeno 3:1 sul box (" + A('https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html', 'WCAG 1.4.11') + "). Default invariato finché il gruppo non decide."]),
 dict(titolo='Stati dei campi', kit=True, comune=[
  "<strong>Classi di stato</strong>: errore, attenzione e valido del kit, con le stesse icone nell’etichetta."], cambia=[
  "<strong>Esiti</strong>: nel KIT HTML errore, attenzione e valido li dicono solo l’etichetta colorata con l’icona e la riga da 2; non c’è un messaggio sotto il campo → bordo colorato su tutto il box, messaggio colorato sotto e poi la nota.",
  "<strong>Quali stati ci sono</strong>: la vetrina del kit mostra il campo di testo vuoto, in errore, in attenzione, valido, disabilitato e in sola lettura; la tendina vuota, disabilitata e in errore; l’area di testo in errore; il codice via SMS vuoto e valido → la nuova UI mostra ogni pezzo vuoto e compilato, con gli esiti, il disabilitato e la sola lettura dove servono.",
  "<strong>Codice via SMS</strong>: nella vetrina del kit vuoto e valido, senza messaggio → vuoto, compilato, valido, attenzione ed errore, ognuno con il messaggio sopra la nota.",
  "<strong>Pezzi senza un «prima»</strong>: tendina con la carta, tendina con i suggerimenti, campo misto, ricerca con suggerimenti, caricamento con il cestino: nel KIT HTML non ci sono."], consiglio=[
  "L’esito si dice anche a parole, non solo col colore (" + A('https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html', 'WCAG 1.4.1') + "), con il messaggio sotto il campo (" + A('https://design-system.service.gov.uk/components/error-message/', 'GOV.UK, Error message') + ")."]),
 dict(titolo='Campi su fondi diversi', kit=False, comune=[
  "<strong>Fondi</strong>: il pannello bianco, il fondo pagina e i fondi colorati del kit."], cambia=[
  "<strong>Fondi</strong>: nel KIT HTML i campi stanno sul pannello bianco, sul fondo pagina, sul fondo a motivo della ricerca, sul grigio chiaro della zona di caricamento e, una volta, sull’azzurro della scelta in box → la nuova UI li prova su tutti questi fondi e, in più, sul giallo e sul blu del kit dentro il pannello bianco.",
  "<strong>Azzurro</strong>: sul fondo #F2F8FF il bordo grigio dei box fa 2,95:1, sotto il 3:1 richiesto → proposta: bordo #8A8B8E (3,2:1) su quel fondo.",
  "<strong>Tema scuro</strong>: nel KIT HTML non esiste (le fasce scure del kit sono fondi blu) → proposta, presa dagli esempi scuri dell’app: fondo #252628, box #313335, bordo #989B9F, testo bianco, e il giallo #EEDC00 per focus, link, scelte e bottoni; si accende per tutta la pagina con «Tema scuro» nella fascia in alto. Le icone d’esito del kit su fondo scuro non reggono il contrasto: qui c’è un ripiego, in libreria vanno chieste le varianti."], consiglio=[
  "Bordo dei box almeno 3:1 su ogni fondo (" + A('https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html', 'WCAG 1.4.11') + "); testi almeno 4,5:1 anche nel tema scuro (" + A('https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html', 'WCAG 1.4.3') + ")."]),
]
