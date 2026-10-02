"""Testi del confronto per sezione (artefatto del modulo): che cosa cambia rispetto al KIT HTML di oggi.
Ogni voce è verificata affiancando i due render: lo scatto «KIT HTML attuale» è fatto di pezzi presi dalle pagine
vere del kit (confronto-kit-vero.mjs + compone-kit-vero.py), lo scatto «nuova UI» è la sezione del modulo
(confronto-sezioni.mjs). Le misure vengono dal DOM (kit-pezzi/misure.json e la sonda sulla pagina del modulo).
costruisci-modulo.py abbina ogni voce alla sezione col TITOLO (h2), non con la posizione.
kit=False: nel kit non c'è niente da fotografare per quella sezione, si mostra solo il testo.
Forma di ogni voce: <strong>tema</strong>: com'è nel KIT HTML attuale → com'è nella nuova UI."""
SEZIONI = [
 dict(titolo='Dati personali', kit=True, cambia=[
  "<strong>Campo</strong>: nel KIT HTML è una riga sotto il valore, alta 40, su fondo bianco, con l’etichetta che sale sopra la riga → un box alto 66, con bordo grigio su quattro lati, raggio 16 e fondo grigio chiarissimo; l’etichetta resta dentro il box e sale da 16 a 14 quando c’è un valore.",
  "<strong>Nota sotto il campo</strong>: corsivo da 12 → testo dritto da 14, stesso grigio.",
  "<strong>Errore</strong>: etichetta rossa con l’icona e riga rossa da 2, senza un messaggio sotto il campo → bordo rosso su tutto il box, etichetta rossa con l’icona e, sotto, il messaggio rosso da 14 seguito dalla nota grigia.",
  "<strong>Sola lettura</strong>: etichetta da 14 e valore grigio → stessa forma, ma valore in nero e allineato al testo dei campi, con la nota sotto.",
  "<strong>Data di nascita</strong>: nel KIT HTML una data è un campo solo, con il calendario a destra e la nota «gg/mm/aaaa» → tre box Giorno, Mese, Anno affiancati sotto la domanda.",
  "<strong>Tendina</strong>: riga sotto con la freccia → box come gli altri campi, con la freccia sulla riga del valore.",
  "<strong>Comune con i suggerimenti</strong> e <strong>Paese da scrivere o scegliere dall’elenco</strong>: nel KIT HTML non ci sono (l’esempio di suggerimenti della vetrina è spento).",
  "<strong>Radio</strong>: uguali al kit. La domanda sopra è in semibold da 16; nella vetrina del kit è da 14 regolare."]),
 dict(titolo='Contatti', kit=True, cambia=[
  "<strong>Valido</strong>: etichetta verde con l’icona e riga verde da 2 → bordo verde su tutto il box e, sotto, «Indirizzo verificato» in verde prima della nota.",
  "<strong>Prefisso a tendina</strong>: nel KIT HTML il prefisso e il numero stanno sulla stessa riga, sotto un’unica etichetta → due box affiancati, Prefisso e Numero, sotto la domanda «Numero di cellulare».",
  "<strong>Prefisso con la bandiera</strong>: nel KIT HTML non c’è → tendina con la bandiera del paese e il prefisso, in un box largo 160 che tiene anche i prefissi a quattro cifre («+353», «+1268»).",
  "<strong>Prefisso fisso</strong> (+39): grigio prima del valore, sulla riga → dentro il box, sulla riga del valore.",
  "<strong>Attenzione</strong>: etichetta arancio con l’icona e riga arancio da 2; quell’arancio sul bianco fa 3,2:1 → bordo arancio e icona arancio, etichetta grigia; il messaggio sotto è in un arancio più scuro, a 5,2:1."]),
 dict(titolo='Pagamento', kit=True, cambia=[
  "<strong>Importi</strong>: nel KIT HTML il valore sta a sinistra, l’€ in fondo alla riga oppure prima del numero, e i centesimi in un secondo campo corto separato dalla virgola → valore allineato a destra con l’€ subito dopo, centesimi nello stesso box («50,00 €», «21,30 €»); lo stesso per «%».",
  "<strong>Euro e centesimi come due campi</strong>: due box affiancati con la virgola in mezzo e l’€ dopo; in errore, bordo rosso sui due box e messaggio sotto.",
  "<strong>Aiuto sul campo</strong>: nel KIT HTML è la «i» dentro il campo, che apre un popover → per l’IBAN un link sotto la nota, «Dove trovo l’IBAN?».",
  "<strong>Azione nel campo</strong> («Applica» del codice sconto): nel KIT HTML non c’è; un comando accanto a un campo è un bottone blu a pillola fuori dal campo, come «Carica» → una parola blu dentro il box, dopo il valore.",
  "<strong>Scelte in box</strong>: nel KIT HTML solo la scelta fatta ha il box, con bordo blu da 2, fondo azzurro e raggio 8; le altre sono radio senza bordo → ogni scelta sta in un box con bordo grigio e raggio 16, e la scelta fatta prende bordo blu da 2 e fondo azzurro.",
  "<strong>Checkbox in box</strong> (Servizi aggiuntivi): nel KIT HTML le scelte in box sono solo radio; per le checkbox c’è la checkbox semplice o la tessera quadrata con l’icona → stesso box delle radio.",
  "<strong>Tendine con l’immagine della carta o con l’icona del conto</strong>: nel KIT HTML non ci sono; la tendina mostra solo testo."]),
 dict(titolo='Ritiro', kit=True, cambia=[
  "<strong>Data</strong>: icona del calendario a destra, che è un link «Apri il calendario» → icona a sinistra, che dice soltanto che è una data; il calendario si apre toccando il campo (o con Freccia giù) e il campo resta scrivibile.",
  "<strong>Fascia oraria a chip</strong>: chip alte 35, a pillola, testo da 14 → chip alte 48 con raggio 8, testo da 16; la scelta fatta resta blu piena.",
  "<strong>Ricerca dell’ufficio</strong>: nel KIT HTML la ricerca è una barra a pillola alta 60 con il bottone tondo blu a destra; il campo «Localizzami» ha l’icona a destra → box come gli altri campi, lente a sinistra; la × per svuotare compare quando c’è un valore.",
  "<strong>Ora</strong>: nel KIT HTML un campo per l’ora non c’è → orologio a sinistra e, toccando il campo, il pannello degli orari come il calendario: mattina e pomeriggio, ogni 15 minuti, quelli pieni barrati; si può anche scrivere l’ora in 24 ore (i due punti li mette il campo) e il campo dice se è fuori orario, fuori passo o già pieno.",
  "<strong>Peso e unità</strong>: nel KIT HTML un’unità è un testo fisso in fondo al campo, come l’€; una tendina per l’unità non c’è → due box affiancati, il peso e una tendina per l’unità.",
  "<strong>Note</strong>: area di testo col bordo grigio chiaro su quattro lati, raggio 8, etichetta sopra, nessun contatore → box come gli altri campi, raggio 16, etichetta dentro, e sotto il contatore che scala mentre si scrive («Hai ancora 200 caratteri»)."]),
 dict(titolo='Profilo', kit=True, cambia=[
  "<strong>Chip</strong>, a scelta singola e multipla: alte 35, a pillola, testo da 14 → alte 48, raggio 8, testo da 16.",
  "<strong>Risposta singola</strong>: nel KIT HTML le chip restano tutte in vista → dopo la scelta resta solo la chip scelta, con la × per cambiarla, e sotto compare la domanda che ne dipende.",
  "<strong>Sì / No</strong>: nel KIT HTML due radio in linea, senza box → due scelte in box affiancate.",
  "<strong>Tessere quadrate con l’icona</strong>: ci sono nel KIT HTML, la nuova UI non le usa in questo modulo."]),
 dict(titolo='Movimenti da scaricare', kit=True, cambia=[
  "<strong>Periodi pronti a chip</strong>: nel KIT HTML stanno nel pannello che si apre con «Filtra», chip alte 35 a pillola → chip alte 48 con raggio 8.",
  "<strong>Dal e Al</strong>: nel KIT HTML sono due campi a riga con il calendario a destra e la nota «gg/mm/aaaa» sotto ciascuno, sempre in vista nel pannello del filtro → compaiono solo scegliendo «Altro periodo»: due box senza calendario, la data si scrive in cifre (le barre le mette il campo), una nota sola per i due.",
  "<strong>Errori del periodo</strong>: nel KIT HTML non ci sono → sul campo che sbaglia, con il messaggio sotto la riga: data che non esiste, dopo oggi, più indietro di 12 mesi, «Al» prima di «Dal»."]),
 dict(titolo='Documenti e accesso', kit=True, cambia=[
  "<strong>Motivo da scrivere o scegliere dall’elenco</strong>: nel KIT HTML non c’è; c’è la tendina.",
  "<strong>Caricamento di un file</strong>: nel KIT HTML il campo ha la cartella a destra e accanto il bottone «Carica» → cartella a sinistra, nessun bottone (si tocca il box), e il cestino compare nel box solo quando un file è scelto.",
  "<strong>Caricamento di più file</strong>: nel KIT HTML c’è l’area di trascinamento grigia col tratteggio blu, «Trascina qui il documento oppure» e il bottone «Carica» (nella vetrina, a 1024, l’area si stringe a 100 px e taglia il testo; il campo file non si raggiunge da tastiera); i file caricati sono box azzurri con «elimina»; durante il caricamento l’area mostra la percentuale e «Annulla» → la stessa area col raggio 16 e il fondo dei campi, che si accende quando ci si trascinano sopra i file; «Scegli i file» è un bottone vero; sotto, un box bianco per file con nome, peso, barra di avanzamento, esito (verde caricato, rosso col motivo) e cestino; controlla formato, peso e numero.",
  "<strong>Password</strong>: occhio a destra, riga sotto, nessun elenco di requisiti → occhio a destra nel box; sotto, i requisiti in box grigi che diventano verdi con la spunta mentre si scrive.",
  "<strong>Codice via SMS</strong>: nella vetrina del kit otto caselle a riga, larghe 32 e alte 40, con un trattino, e la nota sotto → caselle a box larghe 48 e alte 66, raggio 16 (qui sono sei); negli esiti, il messaggio colorato sopra la nota, come gli altri campi.",
  "<strong>Disabilitato</strong>: riga tratteggiata grigia, testo ed etichetta grigi → box grigio pieno senza bordo, testo grigio."]),
 dict(titolo='Consensi e preferenze', kit=True, cambia=[
  "<strong>Messaggi</strong> grande, medio e piccolo: uguali al kit.",
  "<strong>Checkbox</strong>: uguali al kit. La domanda sopra è in semibold da 16.",
  "<strong>Interruttore</strong>: nel KIT HTML un binario chiaro di 36 × 16 con il pomello da 20 che sporge sopra e sotto → binario di 28 × 18 col pomello dentro, blu pieno con la spunta quando è acceso; la descrizione va sotto l’etichetta, in grigio da 14.",
  "<strong>Salvataggio dell’interruttore</strong>: nel KIT HTML non c’è → scatta subito e, mentre salva, un anello nel pomello e «Salvataggio…» sotto; poi uno di tre esiti: «Salvato» in verde, che torna alla descrizione dopo un attimo; un esito neutro che resta, in testo scuro («Salvato: gli SMS partono entro 24 ore»); se non riesce, l’interruttore torna com’era e sotto compare il messaggio rosso.",
  "<strong>× dei messaggi</strong>: nel KIT HTML in hover non cambia → un disco del colore del messaggio, al 10%, centrato sulla ×."]),
 dict(titolo='Prove da decidere · la «i» dentro o fuori dal box', kit=True, cambia=[
  "<strong>A · «i» dentro il box</strong>: è la forma del KIT HTML: la «i» nera a destra nel campo, al clic un popover grigio scuro sopra il campo → stessa posizione e stesso popover; la «i» è blu perché si clicca, con il disco in hover; Esc e un clic fuori chiudono il popover.",
  "<strong>B · «i» fuori dal box</strong> (stesso popover) e <strong>C · link sotto la nota</strong> (la spiegazione si apre sotto il campo): nel KIT HTML non ci sono; sono le alternative da decidere."]),
 dict(titolo='Stati dei campi', kit=True, cambia=[
  "<strong>Esiti</strong>: nel KIT HTML errore, attenzione e valido li dicono solo l’etichetta colorata con l’icona e la riga da 2; non c’è un messaggio sotto il campo → bordo colorato su tutto il box, messaggio colorato sotto e poi la nota.",
  "<strong>Quali stati ci sono</strong>: la vetrina del kit mostra il campo di testo vuoto, in errore, in attenzione, valido, disabilitato e in sola lettura; la tendina vuota, disabilitata e in errore; l’area di testo in errore; il codice via SMS vuoto e valido → la nuova UI mostra ogni pezzo vuoto e compilato, con gli esiti, il disabilitato e la sola lettura dove servono.",
  "<strong>Codice via SMS</strong>: nella vetrina del kit vuoto e valido, senza messaggio → vuoto, compilato, valido, attenzione ed errore, ognuno con il messaggio sopra la nota.",
  "<strong>Pezzi senza un «prima»</strong>: tendina con la carta, tendina con i suggerimenti, campo misto, ricerca con suggerimenti, caricamento con il cestino: nel KIT HTML non ci sono."]),
 dict(titolo='Campi su fondi diversi', kit=False, cambia=[
  "<strong>Fondi</strong>: nel KIT HTML i campi stanno sul pannello bianco, sul fondo pagina, sul fondo a motivo della ricerca, sul grigio chiaro della zona di caricamento e, una volta, sull’azzurro della scelta in box → la nuova UI li prova su tutti questi fondi e, in più, sul giallo e sul blu del kit dentro il pannello bianco.",
  "<strong>Azzurro</strong>: sul fondo #F2F8FF il bordo grigio dei box fa 2,95:1, sotto il 3:1 richiesto → proposta: bordo #8A8B8E (3,2:1) su quel fondo.",
  "<strong>Tema scuro</strong>: nel KIT HTML non esiste (le fasce scure del kit sono fondi blu) → proposta, presa dagli esempi scuri dell’app: fondo #252628, box #313335, bordo #989B9F, testo bianco, e il giallo #EEDC00 per focus, link, scelte e bottoni; si accende per tutta la pagina con «Tema scuro» nella fascia in alto. Le icone d’esito del kit su fondo scuro non reggono il contrasto: qui c’è un ripiego, in libreria vanno chieste le varianti."]),
]
