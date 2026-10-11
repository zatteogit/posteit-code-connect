# Contenuti delle schermate scelte — riferimento Zenit

Fonte: Zenit · Libreria · Esperienza App (Figma `vR4xbby27RhF5ODl8iq4Pg`), schermate «In produzione» della Home
e template Pagina Operazioni, Bacheca, PWallet, più le mappature Card Finanziarie, Card Prodotto, Card Attività,
Vetrine commerciali, Header, Barra di navigazione. I testi completi estratti stanno in `zenit/*.txt` (una riga per
testo: y, x, testo) e in `zenit/zenit_alltext.json` (tutti i testi per pagina).

## Regole generali
- Si cambia **solo il contenuto non grafico**: testi, voci, ordine e presenza dei moduli, glifi delle icone
  quando l'icona deve corrispondere alla nuova voce. Stili, colori, font, raggi, effetti, dimensioni dei moduli:
  restano quelli della versione.
- **Niente UX inventata**: un modulo o una voce che non esiste in Zenit si toglie, oppure si sostituisce col
  modulo Zenit equivalente nella stessa posizione.
- **Eccezione decisa dall'utente: «Patrimonio», mai «Situazione finanziaria».** Zenit usa «Situazione finanziaria»
  come titolo del modulo: da noi resta «Patrimonio».
- I dati d'esempio (nomi, importi, date, numeri di carta) restano quelli della versione: sono dati, non UX.
- Niente claim inventati. Nei moduli promozionali si usano i testi di Zenit (sotto).
- Testo con apostrofo tipografico (’), «Ciao, Nome» con la virgola.

## Elementi comuni
- **Tab bar**: MyPoste · Operazioni · Pwallet · **Mappe** · Menu (decisione utente 08/10: come online).
- **Header post-login**: icone Bacheca · Cerca · Assistenza. Saluto «Ciao, <Nome>».
- **Header prelogin**: icone Mappa · Bacheca · Cerca · Assistenza.
- Disclaimer sotto le promo: «Messaggio pubblicitario con finalità promozionale».
- Voce operativa QR: **«Inquadra QR Code»** (non «Inquadra codice QR»).

## Prelogin riconosciuto (Zenit «Home (prelogin) – Multi patrimonio», 6019:4910)
1. «Ciao, <Nome>» · link «Non sei tu?» · bottone «Accedi».
2. Modulo **«Operazioni»** con 4 voci: «Cerca ufficio e prenota» · «Spedisci pacco» · «Operazioni a sportello» ·
   «P2P - Invia e ricevi denaro».
   (sostituisce «Senza accedere puoi» con Tracciare una spedizione / Cercare un Ufficio Postale / Prenotare un
   appuntamento / Pagare un bollettino)
3. Modulo **«Il tuo Pwallet»**: card «Scopri il Pwallet» · «Nel Pwallet puoi trovare facilmente le tue carte di
   pagamento, documenti personali, carte fedeltà e altri servizi utili.» · CTA «Inizia ora»
   (sostituisce la card «Novità · Poste Plus · Non è magia…»).
4. **Via** «Non hai un account? Registrati» (in Zenit non c'è).

## Prelogin non riconosciuto / Benvenuto (Zenit «Home – prelogin NON riconosciuto», 5946:14182)
- Titolo «Benvenuto in Poste Italiane» · bottone «Accedi» · poi «Operazioni» (stesse 4 voci) e «Il tuo Pwallet».
- Via «Non è solo un’app. È avere un Ufficio Postale sempre con te.» (claim non presente in Zenit).

## Home post-login
Profilo Zenit per versione: **Multi patrimonio** (6017:6533) per Quick Win, Minimal chiara/scura, Glass chiara/scura,
Aurora, Rosa, Giallo; **Premium** (6017:19586) per Notte (poste premium) e Nazionale (Premium × Azzurri);
**Under 18** (5983:38423) per Peanuts (Teen).

Ordine dei moduli (Multi patrimonio / Premium):
1. Header + «Ciao, <Nome>».
2. **«Operazioni»**: «Cerca ufficio e prenota» · «Richiesta passaporto» · «Ricarica Postepay» · «Bonifico SEPA».
3. **«Il tuo consulente»** · «Maria Cristina Bianchi» · CTA «Contatta» (Multi patrimonio e Premium).
4. **«Le tue attività»** (carosello): «Il tuo Ufficio Postale preferito» · <città> · <indirizzo> · «Prenota ora»;
   «Abilita il tuo Conto o la tua Carta» · «Per utilizzare tutti i servizi offerti dall’app» · «Abilita ora».
5. **«Patrimonio»** (Zenit: Situazione finanziaria) · voce «Liquidità» (Multi patrimonio) o «Patrimonio» (Premium) ·
   importo · «Valore totale».
6. **«Il mondo Poste»** · toggle «Nascondi saldo» · tessere: Conti, Libretti, Risparmio, Investimenti, Previdenza,
   Carte Postepay, Assicurazioni, Telefonia, Energia, Posta e pacchi — sottotitoli Zenit: «Saldo disponibile»,
   «Totale [prodotti]», «Totale previdenza», «Saldo totale», «Accedi ai servizi» (Posta e pacchi).
   Card in coda: «Hai ancora molto da scoprire» · «Tutto il mondo Poste». Link «Mostra altro».
7. **«Potrebbe interessarti»** (promo): «La perfetta soluzione assicurativa» · «Scopri di più»;
   «Poste Delivery Web» · «Spedisci pacchi online comodamente da casa a partire da 5,90€.» · «Invia ora».
   Altre promo ammesse (Vetrine Zenit): «PEC Postecertificata» · «La più semplice per il tuo domicilio digitale»;
   «Buoni e Libretti: risparmia con la garanzia dello Stato Italiano»; «Passa a PosteMobile e scegli l’offerta più
   adatta alle tue esigenze»; «Scopri le offerte del mondo assicurativo».
   Poi «Messaggio pubblicitario con finalità promozionale».
8. Tab bar.

Da togliere o sostituire (non in Zenit): card «Pagamento ricorrente · Apple Bill · L’11/05 riceverai un addebito
ricorrente…» → diventa la card attività «Abilita il tuo Conto o la tua Carta» (o «Il tuo Ufficio Postale preferito»);
«Per te» → «Potrebbe interessarti»; promo «Postepay Pay&Dream · Concorso · Usa la tua carta e prova a vincere…»,
«Fai un gesto d’amore», «Consenso digitale · Non perdere i vantaggi!», «Personalizza le consegne · Non è magia, è
Poste Plus…» → promo Zenit sopra; «Ufficio Postale preferito» → «Il tuo Ufficio Postale preferito»; «Vedi dettaglio»
nel Patrimonio → nessun link (Zenit non ce l’ha) oppure resta solo se la card porta alla pagina Patrimonio;
operazione «Traccia spedizione» / «Fai una donazione» / «Inquadra codice QR» → le 4 voci Zenit del punto 2.

**Under 18** (Peanuts): Operazioni «Cerca ufficio e prenota» · «Ricarica Postepay» · «P2P - Invia e ricevi denaro» ·
«Salvadanaio»; «Le tue attività» come sopra; «Il mondo Poste» con Libretti, Risparmio, Carte Postepay, Posta e pacchi
(«Spedizione in corso»); «Potrebbe interessarti»: «Piccoli passi per risparmiare» · «gestisci in modo responsabile le
risorse a disposizione, finanziarie e ambientali.»; «A scuola di economia» · «Parte integrante del programma di
educazione civica nelle scuole.»; niente Patrimonio, niente consulente.

## Operazioni (Zenit «Pagina Operazioni», 2189:8517)
- Titolo «Operazioni» · azione **«Personalizza»** (non «Modifica»).
- Ricerca: **«Di cosa hai bisogno?»** (non «Cerca fra le operazioni» / «Cerca in operazioni»).
- Sezioni nell'ordine, con queste voci:
  1. «Le tue operazioni salvate»: Ricarica Postepay · Chiara; Bonifico SEPA · Affitto casa; Ricarica telefonica ·
     Alfonso; Postagiro · Trasferimento mensile.
  2. «Ricarica»: Ricarica Postepay · Ricarica telefonica.
  3. «Vieni in Ufficio Postale»: Cerca ufficio e prenota · Preleva senza carta · Operazioni a sportello ·
     Richiesta passaporto.
  4. «Invia denaro»: Bonifico SEPA · Postagiro · P2P - Invia e richiedi denaro · Girofondo ·
     Bonifico detrazioni fiscali · Dona ora.
  5. «Paga»: Bollette e pagamenti · Bollo auto e moto · Inquadra QR Code · Domiciliazioni · Avvisi di pagamento ·
     Bollettino passaporto.
  6. «Spedisci e traccia»: Spedisci pacco · Spedisci posta · Traccia spedizione.
  7. «Gestisci operazioni ricorrenti»: Bonifico / Postagiro permanenti · Ricariche automatiche.
- Nessun badge «Novità» (in Zenit non c'è).

## Bacheca (Zenit «Bacheca», 2974:27991)
- Titolo «Bacheca» (senza contatore «(99+)»).
- Tab **«Messaggi» · «Documenti e contratti»**.
- Ricerca **«Cerca in posta in arrivo»** · azione «Seleziona».
- Filtri: **«Filtra»** · chip «Autorizzazioni» · «Pagamenti» · «Promemoria» · «Novità e offerte» ·
  «Comunicazioni contrattuali» · «Prodotti» · «Periodo».
- Messaggio: Categoria · Titolo · anteprima (max 2–3 righe) · data «26 giu 24» + ora · bottone eventuale.
  I messaggi d'esempio della versione restano, ma la riga categoria usa le categorie Zenit (Pagamenti, Promemoria,
  Autorizzazioni, Novità e offerte, Comunicazioni contrattuali, Prodotti).

## Patrimonio (pagina) — non esiste come template Zenit: si usa solo vocabolario Zenit
- Header di verticale (come «Verticale Liquidità» nell'Header Zenit): titolo «Patrimonio».
- Toggle «Mostra dettagli» → **«Nascondi saldo»**.
- Categorie: Liquidità · Risparmio · Investimenti · Previdenza (Zenit «Il mondo Poste»).
- Righe: «Conti BancoPosta» → «Conti»; «Carte Postepay»; «Portafoglio Buoni» → «Totale Buoni e Depositi»;
  «Fondi» / «Titoli» / «Gestioni patrimoniali» / «Polizze vita» → «Totale polizze vita e altri investimenti»
  (una riga), «Polizze previdenza» → «Totale previdenza».
- Modulo «Operazioni in corso · Qui visualizzi le operazioni finanziarie… · Linea investimento B · In fase di
  acquisto · Aggiornato il…» → **«Andamento del portafoglio»** · «Visualizza il rendimento generale dei tuoi prodotti
  di Risparmio e Investimenti.» · CTA «Analisi dei rendimenti».

## Carte Postepay (pagina) — «Verticale di prodotto (es.: Carte Postepay)» nell'Header Zenit
- Titolo «Carte Postepay» · carta + «Saldo disponibile».
- Bottoni «Gestisci» / «Dettagli» → **«Vai al dettaglio»** (Card Prodotto Zenit).
- Operazioni: voci della Pagina Operazioni (Ricarica Postepay, Bollette e pagamenti, Ricarica telefonica…).
- «Ultimi movimenti» resta (Zenit Card Prodotto). Movimenti d'esempio = dati.
- Card «ScontiPoste · Il programma fedeltà che ti permette di risparmiare facendo acquisti.» (Card Finanziarie
  Zenit) al posto di «Cashback del mese accreditato» se è una card e non un movimento.

## Duo (chiuso, aperto, portrait, tenda, laptop)
- Stesse regole della Home e delle pagine da cui derivano (le card «Pagamento ricorrente», le operazioni rapide,
  «Il mondo Poste»…). Il widget StandBy della tenda (spedizione) e la posa PST restano: sono contenuti di sistema,
  non schermate dell'app.

## Decisioni dal pilota (set 04 Glass chiara, 08/10) — valgono per tutti i set
- Card in testa alla Home (ex «Pagamento ricorrente») → **«Il tuo consulente»** · «Maria Cristina Bianchi» · «Contatta»
  (Multi patrimonio e Premium). In «Le tue attività» due card: «Il tuo Ufficio Postale preferito» e la card
  «Abilita il tuo Conto o la tua Carta» (clonata dalla prima). ⚠ Nella card Abilita il **titolo** è «Abilita il tuo
  Conto o la tua Carta», la **descrizione** «Per utilizzare tutti i servizi offerti dall’app», la CTA «Abilita ora»
  (il pilota li aveva invertiti, etichetta piccola = titolo Zenit: va corretto anche sul 04).
- Patrimonio in Home: etichetta «Liquidità» (Premium: «Patrimonio») + «Valore totale»; link «Privacy»/occhio nascosto
  se non esiste in Zenit; «Vedi dettaglio» resta (porta alla pagina Patrimonio).
- Bacheca: **non** si aggiungono i tab «Messaggi / Documenti e contratti» né «Seleziona» (decisione rinviata
  all’utente): si fanno solo «Filtra», chip Zenit nell’ordine Zenit, categorie Zenit, promo nascoste.
- Pagina Patrimonio: «Analisi dei rendimenti» come riga-link con chevron (come il 04).
- Duo portrait: se il pannello sopra la piega ha altezza fissa e l’etichetta «Liquidità» lo farebbe sbordare, si salta.
- Si **nasconde** (visible=false), non si cancella. Testi lunghi che vanno a capo: si allarga il contenitore, non si
  riduce il corpo.
- Se una schermata cambia altezza, si ricollocano le schermate della riga sotto nella stessa SECTION (niente
  sovrapposizioni) e si allarga la SECTION se serve.

## Decisioni dell'utente (08/10, dopo il pilota) — sostituiscono le voci precedenti dove in conflitto
1. **Bacheca: tab e «Seleziona» SI AGGIUNGONO.** Struttura Zenit (file `vR4xbby27RhF5ODl8iq4Pg`, nodo `2974:27991`,
   guardalo con get_screenshot): sotto il titolo «Bacheca» una riga di due tab **«Messaggi»** (attivo, con
   indicatore) · **«Documenti e contratti»**; sotto, il campo di ricerca **«Cerca in posta in arrivo»** con a destra
   il link **«Seleziona»**; poi la riga «Filtra» + chip. Si costruisce **col linguaggio grafico della versione**:
   tab clonati da un controllo a segmenti/tab già presente nel set (o dai chip, stato attivo = stile del chip
   selezionato), campo di ricerca clonato da un campo della versione (es. «Di cosa hai bisogno?» di Operazioni),
   «Seleziona» con lo stile dei link della versione. Se nella Bacheca c'è un bottone di ricerca flottante o un campo
   nascosto, il campo visibile lo sostituisce (nascondi il flottante). La schermata cresce: ricolloca ciò che sta sotto.
2. **«Telefonia · 2 · linee fibra» resta.**
3. **Pagine Patrimonio e Carte Postepay restano**, col solo vocabolario Zenit (come da sezioni sopra).

## Presenza del Pwallet (decisione utente 08/10: «come in Zenit»)
Dove sta il Pwallet in Zenit, misurato sui testi:
- **Tab bar** di ogni schermata post-login con navigazione: MyPoste · Operazioni · **Pwallet** · Mappa · Menu
  (Home Multi patrimonio, Premium e Under 18, Pagina Operazioni). Vale anche per le **Duo**: se la Duo ha una barra
  o un rail di navigazione, le voci sono queste cinque, nello stesso ordine, con Pwallet al centro.
- **Prelogin** (riconosciuto e non riconosciuto): modulo **«Il tuo Pwallet»** · card «Scopri il Pwallet» · «Nel Pwallet
  puoi trovare facilmente le tue carte di pagamento, documenti personali, carte fedeltà e altri servizi utili.» ·
  «Inizia ora». Va su **tutti** i prelogin dei set (oggi ce l'ha solo il 04).
- **Bacheca**: niente tab bar (in Zenit non c'è): non si aggiunge.
- **Home post-login**: nessun modulo Pwallet (Zenit non lo ha). Voci o tessere «Wallet»/«Pwallet» dentro la Home o
  dentro Operazioni (es. Peanuts Home: riga «Dividi con gli amici · Wallet · Abbonamenti · ScontiPoste») non sono
  Zenit: si sostituiscono con le voci Operazioni del profilo (Under 18: Cerca ufficio e prenota · Ricarica Postepay ·
  P2P - Invia e ricevi denaro · Salvadanaio).
- La pagina Pwallet di Zenit (template con «Cerca nel Pwallet», A portata di mano, Carte di pagamento, Documenti
  personali, Carte fedeltà) **non** si crea: non fa parte delle schermate scelte.

## PRELOGIN — regola definitiva (utente 08/10, sostituisce le voci sul prelogin sopra)
Riferimenti Zenit (file `vR4xbby27RhF5ODl8iq4Pg`, page «✅ PWallet»): riconosciuto **`2821:6061`** («01.07 Prelogin»,
Giada) e `2821:9252` («03.02 prelogin»); non riconosciuto **`2821:10137`**. Guardali con get_screenshot.
1. **Le operazioni in prelogin ci sono SEMPRE.** Dove un nostro prelogin le ha tolte (copertine «spente»,
   tipografiche, immersive, a nastro…) si **ripristinano**: modulo «Operazioni» subito sotto il blocco Accedi, con le
   voci del prelogin Zenit in produzione: «Cerca ufficio e prenota» · «Spedisci pacco» · «Operazioni a sportello» ·
   «P2P - Invia e ricevi denaro» (Under 18/Peanuts: le 4 voci Under 18). Si costruisce clonando il modulo Operazioni
   della Home dello stesso set (stesso stile della versione). Se il prelogin aveva «Senza accedere puoi» o simili, è
   quello il posto.
2. **Prelogin riconosciuto («Ciao, <Nome>» · «Non sei tu?» · Accedi) = Pwallet PIENO**, come 2821:6061:
   «Il tuo Pwallet» (con icona info) e poi quattro sezioni, ognuna col titolo e l’icona riordina/+ come in Zenit:
   - **«A portata di mano»**: pila di card — «Operazioni a sportello · Raccomandata» (dietro) e in primo piano
     «Prenotazione · MA400 · 11 mag 2024, 10:40 · Via Roma EUR, 45 · Vai al dettaglio».
   - **«Carte di pagamento»**: pila di due carte Postepay (****8241, «Saldo disponibile» con saldo mascherato
     «***,** €») + link «Inquadra QR Code per pagare». Le carte della versione, se ci sono, si riusano.
   - **«Documenti personali»** (+): pila Patente · Tessera sanitaria · Passaporto · Carta di identità Elettronica ·
     Codice fiscale (numeri mascherati «*********»), poi la card **«Postepass»** · «Inquadra il QR Code per
     identificarti in Ufficio Postale e accedere su poste.it» + link «Inquadra QR Code per identificarti».
   - **«Carte fedeltà»** (+): griglia 2×2 Equì · Esselunga · OVS · Tigotà (tessere col solo nome in testo, niente
     loghi inventati).
   Al posto della card «Scopri il Pwallet» (che il pilota aveva messo nel riconosciuto del 04: va sostituita).
3. **Prelogin non riconosciuto («Benvenuto in Poste Italiane» · Accedi)** = Operazioni + «Il tuo Pwallet» con la sola
   card empty state «Scopri il Pwallet» · «Nel Pwallet puoi trovare facilmente le tue carte di pagamento, documenti
   personali, carte fedeltà e altri servizi utili.» · «Inizia ora».
4. Tutto nel linguaggio grafico della versione (card, raggi, vetro, colori del set); i contenuti sono quelli Zenit.
   Il prelogin cresce molto: ricolloca le schermate della SECTION.

## Icona Pwallet (utente 08/10: «l’icona del wallet, solo leggermente armonizzata con le altre»)
- Nella tab bar (e nella navigazione delle Duo) l’icona di Pwallet è quella di Zenit: component set remoto
  **`generali/navigazione/pwallet`**, importabile nel nostro file con `figma.importComponentByKeyAsync(key)`
  (provato: funziona). Keys: outline s `128a4cffd93ac01408ef5e9d1e97532f56fbbfbb` · outline m
  `1667a61c822f386128df4b98ecb91e05a843ef3d` · outline l `dac1fc4f6cda1a3b9a3ba97b3f82a3ae746aeff7` · filled s
  `f93299b83253df72263234c0099b2eda622ae987` · filled m `13996e3ebf1f87a5de7a3720fc185efffe4cd8ff` · filled l
  `d8a25864615aa337f543852504ae29ffbb6a349a`. Outline se la voce è inattiva, filled se attiva.
- Si sostituisce l’icona attuale (es. `account_balance_wallet` o altro glifo) con un’**istanza** del componente
  remoto, non con un vettore incollato e non staccata.
- **Armonizzazione leggera**, solo override sull’istanza: stessa scatola delle icone sorelle (resize dell’istanza
  alla loro misura, centrata come loro), stesso colore delle sorelle (fill del vettore = colore delle icone inattive,
  o di quella attiva se Pwallet è attivo), stessa opacità. Se le sorelle hanno un ingombro ottico diverso (l’icona
  Zenit è larga 32×21), si può ridurre la scala di 1–2 px perché pesi come le altre. Niente ridisegno del glifo.

## App in produzione (screenshot dell'utente, 08/10) — `scratchpad/zenit/prod/22–26.png`
Riferimento complementare a Zenit: conferma e integra. Dove Zenit e produzione divergono vince Zenit, salvo dove
scritto qui.
- **Prelogin riconosciuto** (22.png): «Buongiorno, <Nome>» · «Non sei tu?» · Accedi → «Operazioni» (con frecce) →
  **«Il tuo Pwallet»** (icona info) → come prima card **«Il tuo cashback» · «Da inizio anno hai ricevuto:» ·
  «****,** €»** (importo mascherato, chevron) → «Carte di pagamento» (carta BancoPosta/Postepay ****6521)…
  Quindi nel Pwallet pieno del prelogin l’ordine è: Il tuo cashback → A portata di mano → Carte di pagamento →
  Documenti personali (+ Postepass) → Carte fedeltà.
- **Saluto**: «Buongiorno, <Nome>» è in produzione e anche in Zenit (03.02 prelogin): ammesso al posto di «Ciao,».
  Non cambiarlo dove la versione dice già «Ciao,»; usarlo solo se la versione ha un saluto diverso da entrambi.
- **«Potrebbe interessarti»** (23–26.png): sono promo vere, ammesse e preferite a quelle inventate. Titolo · testo ·
  CTA:
  - «Spedisci da casa in un attimo» · «Poste Delivery Web: prepara la spedizione e programma il ritiro del tuo pacco»
    · «Scopri di più»
  - «Postepay Pay&Win» · «Paga con la tua carta Postepay Evolution, Debit o Digital e prova a vincere» · «Vai»
    (→ una promo «Pay&Dream» della versione **si trasforma** in questa invece di essere nascosta)
  - «Poste Vita» · «Soluzioni d’investimento assicurativo per aiutarti a gestire i tuoi risparmi» · «Scopri di più»
  - «PEC Postecertifica» · «Il tuo spazio digitale per inviare i tuoi documenti in totale sicurezza» ·
    «Scopri le opzioni»
  - «Hai un Conto o una Evolution?» · «Collegali al tuo nuovo Libretto Smart e scopri offerte e funzionalità
    esclusive» · «Scopri di più» (prima della fila in produzione; screenshot non salvato)
  Poi «Messaggio pubblicitario con finalità promozionale». Le immagini delle promo restano quelle della versione.
- **Icona Pwallet**: in produzione è il portafoglio a «W» — è lo stesso glifo del componente Zenit
  `generali/navigazione/pwallet` (vedi sezione Icona): conferma la scelta.
- **Tab bar: «Mappe»** (decisione utente 08/10, come online) — prevale sulla riga «Tab bar … Mappa» in testa a questo
  file. Solo la voce della tab bar/navigazione: l’icona dell’header prelogin, se ha etichetta, resta «Mappa» come
  online. Dove il pilota o un agente ha già scritto «Mappa» nella tab bar (es. tutto il set 04), si riporta a «Mappe».

### Altri screenshot online (08/10, «per confronto») — `prod/27–31.png`
Confermano la specifica; non cambiano le regole salvo dove scritto.
- 27 · pagina Pwallet (non la creiamo): «Il tuo Pwallet» (i) · «Personalizza» · ricerca «Cerca» · card «Il tuo cashback»
  · «Carte di pagamento» · «Inquadra QR Code per pagare». Conferma testi e ordine del Pwallet pieno.
- 28 · Operazioni online: «Personalizza» confermato. Ricerca online «Cerca in operazioni», Zenit «Di cosa hai bisogno?»:
  **resta Zenit** (decisione da confermare con l’utente). Ordine sezioni online: salvate → Vieni in Ufficio Postale →
  Ricarica; Zenit: salvate → Ricarica → Vieni in Ufficio Postale — **resta Zenit**.
- 29 · «Il mondo Poste» online: Conti «725,11 € · Saldo disponibile» · Carte Postepay «2 · Carta Debit» · Assicurazioni ·
  Telefonia **«2 · Linee Fibra»** · Posta e pacchi «Accedi ai servizi» · Libretti · card «Hai ancora molto da scoprire ·
  Tutto il mondo Poste» · «Mostra altro». ⇒ la tessera Telefonia scrive **«Linee Fibra»** (maiuscole come online);
  Carte Postepay può usare «<n> · Carta Debit» se la tessera della versione ha già un conteggio.
- 30 · Home online: in testa (sotto l’header) un **carosello di comunicazioni** con indicatore a pallini:
  «Per te nuove funzionalità per gestire le notifiche relative alle fatture Fibra o bollette Energia.» · «Scopri di
  più». Poi Operazioni → «Le tue attività» («Il tuo Ufficio Postale preferito» · <ufficio> · <indirizzo>, con chiusura ×).
  ⇒ se una versione ha già un banner/hero in testa alla Home con un testo inventato, il testo diventa questo. Non si
  aggiunge un carosello dove non c’è.
- 31 · Prelogin online (parte bassa): Postepass con codice a barre · «Inquadra QR Code per identificarti» · «Carte
  fedeltà» (+, riordina) — online in empty state «Aggiungi carte fedeltà · Carica le tue carte fedeltà sull’App Poste
  Italiane per averle sempre a portata di mano. · Aggiungi le tue carte». Conferma il Pwallet pieno nel prelogin
  riconosciuto. Le Carte fedeltà restano popolate come Zenit (Equì, Esselunga, OVS, Tigotà).
- 32 (screenshot non salvato) · «Documenti personali» online (prelogin): pila con **Postepass** dietro e **Codice fiscale** in primo piano (card
  verde, dati mascherati «*******», codice a barre) · «Inquadra QR Code per identificarti». ⇒ nella pila dei documenti
  del Pwallet pieno la carta in primo piano può essere il Codice fiscale col codice a barre; i titoli restano quelli
  della lista Zenit.

## Chiarimenti del coordinatore (08/10, dopo i set 07 e 10)
- **Promo «Potrebbe interessarti»: si usano le promo ONLINE ovunque**, anche al posto di quelle delle Home Zenit
  («La perfetta soluzione assicurativa», «Poste Delivery Web» ecc.): sono i contenuti veri in produzione e l’utente li
  ha mandati come verifica. Ordine: «Hai un Conto o una Evolution?» · «Spedisci da casa in un attimo» · «Postepay
  Pay&Win» · «Poste Vita» · «PEC Postecertifica» (quante ne stanno nelle card della versione, nell’ordine).
- **Icona Pwallet outline che rende più chiara delle sorelle**: armonizzazione leggera ammessa — portarla alla stessa
  scatola delle sorelle (es. 24 invece di 22) e, se resta più sottile, aggiungere sul vettore un tratto dello stesso
  colore di 0,3–0,5 px (INSIDE/CENTER) per pareggiare il peso. Resta outline (voce inattiva) e resta istanza remota.

## «Le tue attività»: appuntamento in Ufficio Postale (utente 08/10, TUTTE le versioni, Home e Duo)
La card «Il tuo Ufficio Postale preferito» si **sostituisce** con la card dell’appuntamento preso in UP (esempio online mandato
dall’utente, non salvato come file):
- riga piccola **«Prenotazione»** · codice grande **«MA400»** · **«08 Ott 2026, 15:30»** (semibold) · indirizzo in
  MAIUSCOLO **«VIA RENZO DE FELICE SNC 2»** · CTA **«Vai al dettaglio →»**. Niente chiusura ×.
- Illustrazione a destra (persona che inquadra un QR su un totem): se la card della versione ha già uno spazio
  illustrazione, ci va un’illustrazione equivalente dalla library/dai componenti già nel file (non disegnarla);
  se non c’è spazio, la card resta solo testo.
- La card «Abilita il tuo Conto o la tua Carta» resta come seconda card del carosello. Stile della versione.

## Commenti Figma aperti dell'utente (08/10) — da applicare a TUTTI i set
1. **Schermate a tutta lunghezza** (commento su 2885:22671, «non parlavo solo di quelle delle operazioni»): ogni
   schermata del set — Home, Bacheca, Patrimonio, Carte, Prelogin, non solo Operazioni — si mostra intera, con tutto il
   contenuto della pagina Zenit/online corrispondente fino in fondo (niente pagina tagliata alla piega o finita a metà
   lista). Il frame cresce, la tab bar resta in fondo.
2. **Bacheca: doppioni «Eseguito»** (commento su 2885:22806): la riga meta «Pagamenti • Bollettino • Eseguito» e
   l’anteprima «Eseguito pagamento bollettino…» ripetono lo stato. Si toglie «• Eseguito» dalla riga meta (resta
   «Categoria • Tipo» + data/ora); l’anteprima resta. Vale per tutte le Bacheche.
3. **Tessera di vetro che rende più scura sul bordo destro** (commento su 2884:7252, «su tutte le glass»): l’ultima
   tessera del carosello sborda oltre i 402 px del frame; l’effetto GLASS campiona lo sfondo anche fuori dal frame,
   dove il «fondale» finisce, quindi rifrange il vuoto e diventa più scura. Correzione: il nodo fondale (es.
   `fondale · Aurora…` 2886:61004) si allarga oltre i bordi del frame (x −60, larghezza +120; il frame ritaglia
   comunque), così il vetro trova sfondo anche sotto la parte che sborda. Vale per ogni schermata Glass con caroselli
   che sbordano (Home, Prelogin, Duo).
4. **Numeri in privacy** (commento su 2884:7252, «un altro modo… vale su tutte»): niente asterischi. **Decisione
   utente 08/10: PALLINI.** pallini «••••,•• €» nel font e colore dell’importo, centrati sulla linea
   media delle cifre (non sulla base come gli asterischi), con i decimali più piccoli come le cifre vere; per numeri di
   carta/documento «•••• 8241».
- **Bacheca: nessuna promo** (coordinatore 08/10, per coerenza): Zenit non ne ha e online non è documentata. Le card
  Pay&Dream/Pay&Win in Bacheca restano nascoste ovunque — sul 07 e sul 10 erano state riaccese come Pay&Win: da
  rinascondere alla ripresa. La trasformazione Pay&Dream → Pay&Win vale solo per Home e Duo.

## Bacheca — layout rivisto (utente 08/10: «la doppia fila di pillole in alto non funziona; cerca e filtri floating,
## vedi Liquid Glass / Material Expressive») — SOSTITUISCE la disposizione descritta prima
I contenuti restano quelli Zenit; cambia dove stanno.
- **In alto, una fila sola**: titolo «Bacheca» + azione testuale «Seleziona» a destra; sotto, **una sola** fila: i due
  tab «Messaggi» · «Documenti e contratti» come controllo segmentato (stile della versione). Niente fila di chip, niente
  campo di ricerca in alto.
- **In basso, flottante** (dove nelle altre schermate sta la tab bar; la Bacheca non ha tab bar), sopra l’home
  indicator, con 16 px dai bordi — modello Apple Mail / Liquid Glass di iOS 26:
  - a sinistra un **bottone tondo «Filtra»** (glifo filtro/tune), vetro della versione, 48 px;
  - accanto, una **capsula di ricerca** «Cerca in posta in arrivo» con lente, vetro della versione, alta 48, che
    riempie il resto della riga.
  I chip Zenit (Autorizzazioni, Pagamenti, Promemoria, Novità e offerte, Comunicazioni contrattuali, Prodotti,
  Periodo) **non stanno sulla pagina**: si aprono dal bottone Filtra (non si disegna il pannello). Se si vuole mostrare
  un filtro attivo, un pallino/contatore sul bottone Filtra.
- La lista dei messaggi scorre sotto la barra flottante: lascia in fondo alla lista uno spazio pari alla barra + 24.
- Si riusano i pezzi già costruiti (campo «Cerca in posta in arrivo», eventuale bottone di ricerca flottante come
  2886:60193 sul 04) invece di crearne di nuovi; la fila di chip e il campo in alto si **nascondono**.
- Versioni **Android** (page 3301:28876, più avanti): stessa logica ma **Material 3 Expressive** — floating toolbar/
  search bar in basso, bottone filtro come FAB piccolo o icona nella toolbar, angoli e colori Material della versione.

## Commenti Figma dell'utente — secondo giro (08/10, 12:26–12:58)
1. **Cella messaggio della Bacheca, OVUNQUE** (commento su 08 Bacheca 2884:3208: «usiamo (ovunque) la versione più bassa
   che trovi in wip»): il modello è la Bacheca più in basso nella page «Team · WIP» (1258:2), cioè **1394:2063** (scura) e
   **1394:2667** (chiara), y 16081. Riga **piatta**, niente card: riga meta «Categoria • Tipo» in semibold + ora/data e
   graffetta a destra; sotto, anteprima regular su max 2 righe; **filetto sottile** fra una riga e l’altra; padding
   verticale ~16. Colori della versione. «• Eseguito» resta tolto dalla riga meta (commento precedente). Le card-messaggio
   (vetro o tessera) diventano righe piatte; la lista dei 17 messaggi del canone non cambia.
2. **Più strati di vetro in pila** (commento su 06 prelogin 2884:7252, A portata di mano): ogni livello GLASS sopra un
   altro GLASS rifrange il vetro sottostante e si scurisce/impasta. Regola, modello Apple Wallet: in una pila (A portata di
   mano, Carte di pagamento, Documenti personali) **solo la card in primo piano è vetro**; quelle dietro sono la stessa
   forma con **superficie piena** del colore della versione (opaca o ~90%), senza GLASS né background blur, con un filo di
   luce in alto; si vedono per 14–16 px. Vale per tutte le versioni Glass e per ogni pila.
3. **Nome troppo grande nei prelogin** (02 3053:9706 «fare più piccolo»; 03 2969:29930 «fix»): «Francesca Romana» sborda
   o è tagliato. Si riduce il corpo del nome finché sta su una riga nella larghezza utile (16 px di margine), uguale in tutte
   le versioni dello stesso impianto; nessun nome tagliato in nessun prelogin di nessun set.
4. **Header della Home 02** (3052:15944 e 3052:16177 «sistemare»): avatar «F» a sinistra, buco in mezzo e capsula delle
   icone tagliata a destra. Si ricompone: avatar · capsula icone interamente visibile a destra (margine 16), saluto «Ciao,
   Francesca Romana» sulla riga sotto, allineato al contenuto. Controllare lo stesso header in tutti i set.
5. **«Personalizza» sovrapposto all’icona** (03 Operazioni 2969:30288 «fix»): l’icona riordina e la parola si sovrappongono;
   icona + 6 px + testo, bottone allargato. Controllare in tutti i set.
