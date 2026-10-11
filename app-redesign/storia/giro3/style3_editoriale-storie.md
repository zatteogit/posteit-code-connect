Giudizio: vincitore A «Prima pagina»; innesti da B «Emissione speciale»: testata compatta con testatina corrente e folio, colonna-datario nei movimenti, disciplina del vuoto «da lusso». Corretti in A: mondo Poste da sommario a elenco → pagina a colonne (griglia; il sommario resta solo nella Zoom); tab bar di sole parole → parole con icona su un piede bianco a filetto doppio (niente giallo e nero da segnaletica); Personalizzata a foto velata con cifra gialla → copertina fotografica con riquadro giallo, senza inversione; tolti odometro (è del playful) e parallassi; cifre a giustezza ricalcolate (88/76/108 uscivano dalla colonna); fascette e testo piccolo blu sul giallo → blu pieno con testo bianco, oppure inchiostro.

# Editoriale Storie · «Prima pagina»
**Tagline:** la tua Poste esce ogni volta che la apri.

## 1. Giudizio A contro B
- **Direttore della Comunicazione.** B (rivista più francobolli, annulli e buste) raddoppia la filatelia del playful e affolla la pagina: il «museo della posta». A legge il marchio com'è, una scritta blu in una fascia gialla, cioè una testata. E aggancia un'eredità vera e poco usata: Poste recapita i periodici da generazioni («Spedizione in abbonamento postale», Periodico ROC) e ha TG Poste, «Storie di Poste», «Storie italiane».
- **Direttore creativo.** A ha le mosse tipografiche più forti della sestina: la cifra calcolata per riempire esattamente 370 px, le pagine piene alternate, la testatina viva che dice dove sei.
- **UX lead.** A è testo, filetti e auto-layout, cioè la costruzione più semplice. Ma la tab bar senza icone e il mondo Poste a elenco non reggono (la seconda è vietata dal brief fuori dalla Zoom). B aveva una testata compatta migliore.
- **Vince A.**

## 2. Grande idea
L'app è una testata che esce ogni volta che la apri, e la Home è la **prima pagina** di un giornale con un solo lettore. Il logo è già una testata: sotto ci sono un filetto doppio e una **testatina viva** che cambia mentre scorri. Il numero che conta è il titolo di copertina, blu e composto **a giustezza**. Scorrere è sfogliare: pagina gialla (copertina), bianca (interni), fotografica (doppia pagina), gialla (quarta).
- **Perché è Poste.** Giallo campo e blu segno, come il logo; l'editoria periodica è un mestiere di Poste e lascia libero il territorio dei francobolli; le persone vere entrano come doppie pagine, dove una rivista mette il racconto; il tono è quello di una testata affidabile.
- **Perché è estroso.** Salto di scala 9:1 (12 → 104 px), zero card e zero ombre: la gerarchia la fanno scala, filetti e alternanza delle pagine. Operazioni a colonne di giornale, mondo Poste impaginato come un indice. Dagli altri stili: niente croce di linee né cartelli (modern-minimal), niente francobolli (playful), niente busta-finestra (immersive), niente vetro (neural-glass), niente tessere (bento), niente voce pubblicitaria (ponte ATL/BTL: qui l'Inter a giustezza è la voce della redazione, non dello spot).

## 3. Sistema

### Palette e ruoli
| colore | ruolo | contrasto |
|---|---|---|
| #EEDC00 100 % | copertina, quarta, pre-login, esito, fascia di testata, evidenziatore | — |
| #0047BB | logo, cifra, pillole, fascette, icone, numeri di pagina sul bianco | 5,68 sul giallo (cifre) · 8,02 sul bianco |
| #1A1C1E | titoli, testo, filetti, puntini, link sul giallo | 12,10 · 17,09 |
| #FFFFFF | pagine interne, piede, testo su blu | 8,02 su #0047BB |
| #46474A / #5D5E61 | secondario sul giallo / sul bianco | 6,58 / 6,48 |
| #002E5D | edizione Premium | bianco 13,56 · #EDEDED 11,58 · #D9D9D9 9,61 |
| #006D36 | carta Green (SEGNAPOSTO) | 6,48 |
| dati Patrimonio (file) | #0047BB · #93A7B8 · #EEDC00 · #02BBAC, sempre con contorno 1 px e percentuale scritta | — |
| #036335 | solo «2.500,00 €» in fase di acquisto, con freccia | 7,39 |

Vietati: #FFF47E, #DAC900, opacità e velature del giallo, gradienti (la carta di giornale è piatta), **#03338F**. **Regola:** una pagina gialla entra solo per traslazione o maschera, mai in dissolvenza, così nessun fotogramma è un giallo slavato.

### Tipografia (Inter 4.0, taglio Display da 32 in su, cifre tabulari, sentence case)
| livello | uso | px/interlinea · peso · tracking |
|---|---|---|
| D0 cifra | numero-titolo a giustezza | 72–104 / 0,9× · 800 · −5 % |
| apice | decimali ed €, 0,34× della cifra | 24–35 · 700 · −2 % |
| D1 · D1b | copertine («Hai ancora / molto da / scoprire») · esito | 64/60 · 56/56 · 800 · −4 % |
| D2 · D3 | titolo di pagina · percentuale di capitolo | 40/44 700 −3 % · 64/60 800 |
| H1 · H2 · H3 | strillo e rubrica · voce di colonna · etichetta di colonna | 28/32 700 · 22/28 600 · 20/24 600 |
| corpo grande · corpo · saluto | | 18/28 · 16/24 · 16/24 — 400 |
| occhiello · numero di pagina · piede | | 14/20 600 · 14/20 600 · 14/18 500/700 |
| fascetta · didascalia | | 12/16 600 · 400 |

**Cifra a giustezza** (Inter ExtraBold, intero + apice ≈ 370): «87.867,22 €» → **84** · «284.867,22 €» → **72** · «1.676,23 €» → **98** · «100.000,00 €» → **72** · «2.000,00 €» → **98** · «150,00 €» → **104** (tetto) · nel riquadro della Personalizzata (338) → **76**. Minimo 56: sotto, l'apice va a capo. In Figma: due TEXT in auto-layout allineati in alto, corpo dato per istanza.

### Griglia, forme, superfici
- Margini 16, colonna 370, 4 colonne da 80,5, canalino 16, ritmo 8.
- **Raggi:** 0 su tutto; 999 solo sulle pillole CTA (48); 16 solo sulle carte Postepay.
- **Tratti:** 1 px per righe e colonne, 2 px per aprire un blocco; **filetto doppio** 2 + 2 d'aria + 1 sotto la testata e, specchiato, sopra il piede.
- **Pagine** a tutta larghezza con tagli netti di colore; foto a vivo 402 × 320–440, didascalia sotto e mai sopra (tranne la copertina della Personalizzata).
- **Puntini di guida:** tratto 2 px, trattino [0, 6], capi tondi.
- **Oggetti** (carte, 3D) possono uscire dalla colonna, ruotati al massimo di 8°; un 3D per schermata.
- **Icone:** Material Symbols Rounded, FILL 0 (FILL 1 solo sulla voce attiva), peso 400 a 20/24 e 300 a 32; d'inchiostro o #0047BB, mai in cerchi.

### Dispositivi firma
1. **CIFRA A GIUSTEZZA.** #0047BB sul giallo e sul bianco, bianca sul navy. Con «nascondi» diventa • alla stessa misura («Importo nascosto»).
2. **TESTATA CON FILETTO DOPPIO E TESTATINA VIVA.** Fascia gialla 62–118 col logo 150 e le icone; filetto doppio 118–123; testatina 16/24 (124–164) col saluto o la sezione, «nascondi» a destra.
3. **STRILLO CON FASCETTA.** Il promemoria come strillo di copertina: fascetta r0 h24, 12/16 600, **#0047BB con testo bianco** (bianca con testo #002E5D sul navy); sotto, titolo 28/32 700 e testo 18/28.
4. **COLONNE.** Operazioni come colonne di giornale 124×128, filetto sinistro 1 px, icona 32 #0047BB, etichetta 20/24 600 su due righe; la quarta si vede per 14 px.
5. **PAGINA A COLONNE** (il mondo Poste, a griglia). Celle 185×128 in griglia 2×3, filetti 1 px (verticale a x 201): numero di pagina «01» 14/20 600 #0047BB, nome 22/28 600, valore 22/28 600, «Saldo disponibile» 14/20 #5D5E61. È l'indice di una rivista messo in pagina, non un elenco.
6. **EVIDENZIATORE.** Blocco #EEDC00 r0, alto quanto l'interlinea, dietro una parola d'inchiostro (voce attiva, «PostePlus»). Solo sul bianco.

### Tab bar «Piede»
Fascia bianca 402×98 (y 776–874), senza raggi né galleggiamento: filetto doppio d'inchiostro in testa, voci alte 59, indicatore 34. Cinque voci a larghezza di contenuto, spaziate in modo uguale su 370: icona 20 a y+8, parola 14/18 a y+32 (MyPoste · Operazioni · Pwallet · Mappe · Menu; home, view_cozy, account_balance_wallet, location_on, dehaze). Inattive: icona FILL 0 e parola 500 #5D5E61. **Attiva:** parola 700 d'inchiostro sull'evidenziatore alto 22, icona FILL 1 #0047BB, «selezionato» (tre segnali). Aree ≥ 50×59. Al cambio l'evidenziatore scorre in x e larghezza (snappy 0,32 s), senza sfumare. Premium: piede #002E5D, filetto bianco, attiva su blocco bianco con testo #002E5D.

### Testate
- **Grande:** vedi dispositivo 2. Help sempre nell'ultima posizione, pre-login compreso.
- **«testata compatta»** (frame nascosto 402×98, `visible=false`, innesto da B): #EEDC00 pieno; riga 54–98 con la **testatina corrente come titolo corrente di rivista** («02 · Operazioni», «03 · Il mondo Poste», «04 · Potrebbe interessarti», 16/24 600 d'inchiostro), notifications, search e help a destra; filetto doppio a y 93–98. Compare quando il logo passa sotto la status bar (snappy 0,3 s, per maschera). A ogni sezione la testatina **rotola** nella sua maschera (snappy 0,32 s). Interne: arrow_back e titolo 17/22 600. Premium: logo «poste premium», bordo dritto.

## 4. Movimento
**Firma: LA PAGINA SI COMPONE.** Ogni riga di titolo, e la cifra, entra come una riga di piombo: sale dalla propria maschera (y + interlinea → 0) con molla smooth, rimbalzo 0, in 0,5 s, sfalsata di 60 ms dall'alto. I filetti si tracciano da sinistra (scala X 0→1, 0,5 s). La testatina rotola con la stessa maschera. Niente odometro, parallasse o rimbalzi.
- **Molle** (`CUSTOM_SPRING`, massa 1): smooth, rimbalzo 0, 0,45–0,6 s (righe, pagine, otturatore); snappy, 0,15, 0,3 s (testatina, evidenziatore, testata compatta). Nessuna bouncy: la stampa non rimbalza.
- **Scroll:** cubic-bezier(0.16, 1, 0.3, 1) su 1,6 s, flick 0,35 s, rimbalzo in cima 20 px. **Pagine:** push da x 100 % a 0 (smooth 0,5 s), l'uscente a −24 % e scala 0,96. **Swipe** delle doppie pagine: la foto segue il dito 1:1, aggancio snappy.
- **Ambiente** (solo pre-login): una storia ogni 8 s, zoom 1,00→1,06 in 8 s linear, ciclo di 24 s, pausa prima nel focus. «Riduci movimento»: stato finale, storie ferme e a scorrimento manuale, maschere → dissolvenze di 0,15 s (le pagine gialle compaiono di taglio).

**Demo in scocca (≈ 18 s).** (1) Pre-login t0 → t1 (accorciato a 3 s), cambio di storia a maschera. (2) Tap su «Accedi» (201,768): la finestra della storia si chiude verso l'alto come un otturatore (altezza 360→0, smooth 0,6 s), le righe del titolo escono verso l'alto (0,4 s); testata e filetto doppio restano fermi (elemento condiviso); la testatina rotola da «Benvenuto in Poste Italiane» a «Ciao, Antonella»; strillo e cifra si compongono, le colonne si tracciano, il piede sale (smooth 0,5 s). Dati leggibili a 0,8 s dall'otturatore. (3) Flick (201,700 → 201,220): scroll 0 → 1.100 in 1,6 s, compare la testata compatta, la testatina rotola a «03 · Il mondo Poste». (4) Swipe payWin → consegne, «1/2» rotola a «2/2». (5) «Scopri di più» → Patrimonio (push), la barra si riempie a segmenti. (6) Esito: la pagina gialla sale a maschera, il titolo si compone.

## 5. Schermate (402 × 874)

### Home Poste («Prima pagina», ≈ 2.600 px)
- Copertina #EEDC00 0–784: testata; filetto doppio; testatina «Ciao, Antonella» + «nascondi».
- 176–304 **strillo**: fascetta #0047BB «Pagamento ricorrente» con notifications_active; close_small; «Apple Bill» 28/32 700; «L’11/05 riceverai un addebito ricorrente,» / «se ancora attivo.» 18/28.
- 320 filetto; 332–560: occhiello «Situazione finanziaria», «Patrimonio», **cifra «87.867» 84 #0047BB + «,22 €» 29**, «Valore totale», pillola «Scopri di più» (nome «Scopri di più sul patrimonio»).
- 584 filetto 2 px + «Operazioni»; 628–756 colonne «Inquadra codice QR» · «Traccia spedizione» · «Bonifico SEPA» · «Fai una donazione» (IPOTESI d'icona, 14 px visibili). 776 piede, MyPoste.
- **Pagina bianca:** «Il mondo Poste» D2; pagina a colonne 2×3: 01 Conti «62.167,22 €» «Saldo disponibile» · 02 Carte «867,22 €» «Saldo disponibile» / 03 Telefonia «2 Linee fibra» · 04 Libretti «889,90 €» «Saldo disponibile» / 05 Posta e pacchi «PostePlus» sull'evidenziatore · 06 Risparmio «5288,20 €» «Saldo disponibile». «mostra altro» #0047BB.
- **Quarta gialla** (h400): «Hai ancora / molto da / scoprire» D1 (riga più larga 312); «Tutto il mondo Poste» 18/28 600 d'inchiostro con freccia #0047BB; 3D ufficio 280 che esce dal bordo destro.
- **Pagina bianca:** «Potrebbe interessarti» e «1/2»; doppia pagina payWin 402×440 (image 50, dichiarata) con «Postepay Pay&Win», «Paga con la tua carta Postepay Evolution, Debit o Digital e prova a vincere», «Scopri Pay&Win»; allo swipe consegne con «Personalizza le consegne», «Non è magia, è Poste Plus. Personalizza le consegne, come vuoi tu.», «Scopri di più». Disclaimer.
- Unico spostamento rispetto alla A1: la situazione precede le operazioni, che restano nel primo schermo.

### Home Personalizzata — scelta dichiarata: copertina fotografica «famiglia», in copertina il Patrimonio, edizione chiara
Menu › «Scegli la copertina» (IPOTESI): tipografica, fotografica (Storie italiane, DA PRODURRE) o 3D; in copertina Patrimonio, Carte o il pacco in arrivo; ordine delle pagine; edizione chiara o scura. **Nessuna inversione, nessuna velatura.**
- Testata, filetto doppio, testatina «Ciao, Antonella» + «nascondi».
- 164–564 **foto famiglia a vivo 402×400**, a colori pieni.
- 484–720 **riquadro di copertina** #EEDC00 370×236 a x 16: morde la foto per 80 px, come il box di una copertina, e continua nella pagina gialla sotto. Dentro: «Situazione finanziaria», «Patrimonio», **cifra «87.867» 76 + «,22 €» 26**, «Valore totale», pillola «Scopri di più».
- 736 filetto + «Operazioni» (le colonne da 760, dichiarato come scelta dell'utente); poi strillo «Apple Bill», pagina a colonne del mondo Poste, quarta, promo, disclaimer.
- La foto entra con una maschera dall'alto (smooth 0,6 s), poi sale il riquadro e la cifra si compone.

### Home Premium («Edizione Premium»: consulente, patrimonio, prodotti, operazioni, una promo)
- 0–118 fascia gialla col logo «poste premium», affiancata al navy; da 118 #002E5D, zero giallo sotto. Testatina «Ciao, Antonella» #EDEDED.
- 174–418 **il consulente come un'intervista**: fascetta bianca «Promemoria»; «Maria Cristina Bianchi» 32/40 700 bianco (320 px); «Hai un appuntamento prenotato con il tuo consulente il giorno 5 luglio 2026» 18/28 (data IPOTESI, da spostare in avanti); pillola bianca «Gestisci» («Gestisci appuntamento»). Ritratto 160×200 DA PRODURRE.
- 442 filetto bianco; «Situazione finanziaria», «Patrimonio», **cifra «284.867» 72 bianca + «,22 €»**, «Valore totale», «Scopri di più». A 714 affiora «Il mondo Poste».
- Scorrendo: **pagina a colonne 2×3 sul navy, per importo**: 01 Conti «262.167,22 €» · 02 Risparmio «5288,20 €» / 03 Libretti «889,90 €» · 04 Carte «867,22 €» / 05 Telefonia «2 Linee fibra» · 06 Posta e pacchi «PostePlus» (su blocco bianco, niente giallo sul navy). Colonne «Inquadra codice QR» · «Traccia spedizione» · «Bonifico SEPA». Doppia pagina consegne con i suoi testi; disclaimer #D9D9D9. Tolti come nel file: «Hai ancora molto da scoprire», «Tutto il mondo Poste», «mostra altro», Pay&Win.

### Home Junior («Edizione Junior»)
- Copertina gialla; testatina «Ciao, Gianluca» + «nascondi» (il «Saldo con l'occhio»).
- 176–420 **carta Postepay Green** (SEGNAPOSTO) 370×233 r16, −4°, oltre il bordo destro di 12. 436–484 «La carta che ti / rende libero» 44/48 800 (poste.it). 500–596 **cifra «1.676» 98 + «,23 €»**, «saldo disponibile» (IPOTESI di riuso, spazio normalizzato).
- 640–768 due rubriche 28/32 con freccia: «IPOTESI · Invia ai tuoi amici» (fino a 200 € a operazione, conferma) · «IPOTESI · Paghetta in arrivo» (solo informazione).
- Scorrendo: colonne «Inquadra codice QR» · «Traccia spedizione» · «Fai una donazione». **Pagina a colonne 2×2**: 01 «IPOTESI · Libretto Minori» «Scopri di più» · 02 «IPOTESI · Buoni Minori» «12.123,88 €» «totale buoni» / 03 Conti «12.987,89 €» «saldo disponibile» · 04 Posta e Pacchi «PostePlus». Doppia pagina payDream («Concorso», «Postepay Pay&Dream», «Usa la tua carta e prova a vincere fantastici premi.», IPOTESI legale). Pagina gialla «Le tue attività»: «Ufficio Postale preferito», «Peschiera del Garda» D2, «Prenota ora». Strillo «Pagamento ricorrente» · «Netflix» · «L’11/05 riceverai un addebito ricorrente, se ancora attivo.». «Hai ancora molto da scoprire» · «Tutto il mondo Poste» · «Mostra altro».
- Tolti: Patrimonio 26.786,78 €, Telefonia, «Fai un gesto d’amore»; consenso nelle impostazioni. La carta entra da destra (smooth 0,6 s); niente celebrazioni.

### Home · Zoom accessibile (Poste, testo al 200 %)
Testatina 32/40; «Apple Bill» 40/44, testo 32/44. La cifra resta 84, l'apice a capo 48/56. Colonne delle operazioni → righe 402×88 (icona 32, etichetta 32/40). **Il mondo Poste diventa il SOMMARIO**, l'unico elenco: righe ≥ 128 con numero di pagina 24/32 #0047BB, voce 32/40 600, poi puntini e importo 32/40 700 a destra, «Saldo disponibile» 24/32. Promo impilate. Piede 104 con icone 32 e Large Content Viewer; tocco ≥ 56.

### Pre-login («Copertina del giorno»; scelta: «Storie» predefinita · «Tipografica» · «Oggetti», IPOTESI)
- Testata: logo 194×25; pausa («Metti in pausa l'animazione», IPOTESI, primo nel focus); help. Filetto doppio. Testatina «Benvenuto in Poste Italiane» (pre-login esistente) e «1/3» 14/20 600 **d'inchiostro**.
- 164–524 finestra della storia a vivo 402×360, senza testo sopra; 536 tre segmenti d'avanzamento.
- 552–672 «Non è solo un'app, è» / «avere un Ufficio» / «Postale sempre con te» 34/40 800 (riga più larga 345).
- 680–728 riga d'azione senza login fra filetti (etichetta d'inchiostro, freccia #0047BB). 744–792 «Accedi» (IPOTESI) 370×48; 800–840 «Registrati» (IPOTESI).
- **t0 (0 s):** famiglia, zoom 1,00→1,06; riga «Il tuo Pwallet» → «Scopri il wallet». **t1 (8 s):** donnaPacchi entra a maschera da destra (smooth 0,6 s), «1/3» → «2/3», riga «Traccia spedizione» (IPOTESI di posizione; senza login è verificato). **t2 (16 s):** resta il giallo, il 3D ufficio 340 esce dalla finestra fin sopra il titolo, riga «Cerca ufficio e prenota». A 24 s si torna a t0.
- Utente riconosciuto: «Ciao, Giada» e «Non sei tu?». Riduci movimento: t0 fermo.

### Patrimonio (22:7918, «L'inchiesta»)
Fascia gialla senza logo (arrow_back · swap_horiz · visibility_off · help), filetto doppio, pagina bianca. «Patrimonio» D2 + info #0047BB; «Di» + «Giada Ferrarin» + expand_more. **Cifra «100.000» 72 + «,00 €»**; «Valore totale» e «Mostra dettagli». Barra 370×32 con contorno: Liquidità #0047BB 111 · Risparmio #93A7B8 37 · Investimenti #EEDC00 129,5 · Previdenza #02BBAC 92,5 (blu e giallo non si toccano). Quattro capitoli aperti da filetto 2 px: percentuale D3, quadrato del colore con bordo, nome 28/32, totale a destra; sotto le voci del file coi puntini. «Operazioni in corso» e il testo; «Linea investimento C» · «In fase di vendita» · «-5.000,00 €»; «Linea investimento B» · «In fase di acquisto» · «2.500,00 €» #036335 con arrow_upward. Colophon «Aggiornato il 12 mag 2024 alle 12:00». Segnaposto omesso.

### Carte Postepay (163:30197, «Il ritratto della carta»)
Parte gialla: «Carte Postepay» D2; carosello con la Postepay Evolution (istanza vettoriale) 300×189 e la «Carta postepay» da x 328; «****1234»; **cifra «2.000» 98 + «,00 €»**; «Saldo disponibile»; pillola «Gestisci» e «Dettagli» d'inchiostro. Parte bianca: colonne «Ricarica Postepay» · «Bollette e pagamenti» · «Ricarica telefonica» · «Bonifico SEPA» (14 px, come nel file). «Ultimi movimenti» 32/40; «Cerca» su una riga 1 px. **Movimenti come cronaca, con la colonna-datario** (da B): «18» 20/24 700 sopra «gen» 12/16, descrizione 18/24 600, importo a destra: 18 gen Ricarica Postepay da carta 100,00 € · 15 gen Amazon Marketplace 39,90 € · 12 gen Cashback del mese accreditato 5,20 € · 30 dic Ricarica telefonica 20,00 € (segni e abbinamenti DA VERIFICARE). Allo swipe il saldo della carta nuova, assente nel file, è «***,** €».

### Operazione eseguita (2539:5373, «Ultima pagina»)
Pagina gialla senza piede. 132–300 «Operazione / eseguita con / successo» D1b · 316 filetto 2 px · 332–426 **cifra «150» 104 + «,00 €» 35** · 440–560 distinta coi puntini: «Beneficiario … Giada Ferrarin» · «Causale … Affitto» · «Data di esecuzione … 15/07/2024» (Riepilogo 2539:5355, composizione IPOTESI) · «La ricevuta del pagamento è disponibile» / «anche in Bacheca.» · due colonne «Scarica ricevuta» | «Condividi ricevuta» con icone #0047BB · 776–824 «Torna alla home». L'illustrazione esce: la festa è il titolo. Sequenza: pagina a maschera dal basso (0,6 s), titolo riga per riga, filetto tracciato, cifra, distinta e azioni. Premium: su navy con fascia gialla di 56 in testa.

### Posta e pacchi (22:10818, «La spedizione in prima pagina»)
Copertina gialla: arrow_back · help · close; «Posta e / pacchi» D1; filetto + «Spedizioni in corso» (switch omesso); fascetta #0047BB «Pacco»; «Amazon EU» 28/32; **il codice «AA1234567899» 40/44 800 #0047BB (302 px) è il titolo**; «Presa in carico»; «Vai al dettaglio». «Operazioni veloci»: «Spedisci posta» · «Traccia spedizione» · «Spedisci pacco» (icone IPOTESI tranne package_2). Pagina bianca: «Posta e pacchi ricevuti» con freccia; «Servizi»: doppia pagina donnaPacchi, «Poste Plus», «Salva e gestisci i tuoi indirizzi, personalizza le tue spedizioni.», «Gestisci le preferenze». Il codice si compone carattere per carattere (40 ms l'uno), la stessa grammatica della firma.

## 6. Controllo regole e contrasti
- Giallo solo #EEDC00 al 100 %, pagine gialle mai in dissolvenza. Mai giallo su blu: sul #0047BB solo il bianco; Premium senza giallo sotto la fascia (evidenziatore → blocco bianco); unica creatività giallo-su-blu payWin (image 50); la Personalizzata è blu su giallo sopra una foto. #03338F assente. Saluto 16/24 senza punto. Nessun blu piccolo sul giallo: numeri di pagina e link lì sono d'inchiostro.
- Contenuti di content.json. IPOTESI: Accedi, Registrati, pausa, «Scegli la copertina», righe d'azione del pre-login, etichette Junior, saldo Green, Pay&Dream per i minori, data del consulente, distinta dell'esito, date e segni dei movimenti, icone fuori dalla A1. DA PRODURRE: Storie italiane, foto della consulente, carta Green.
- Mondo Poste a colonne (griglia) in quattro Home, sommario solo nella Zoom.
- Contrasti: inchiostro/giallo 12,10 · blu/giallo 5,68 (cifre ≥ 24) · #46474A/giallo 6,58 · bianco/blu 8,02 · inchiostro/bianco 17,09 · #5D5E61/bianco 6,48 · bianco/navy 13,56 · #D9D9D9/navy 9,61 · bianco/#006D36 6,48 · #036335/bianco 7,39. Tocco ≥ 44 (piede ≥ 50×59, Zoom ≥ 56); puntini e numeri decorativi aria-hidden; la cifra si legge intera.

## 7. Punti aperti
1. Senza le foto Storie italiane, pre-login e Personalizzata perdono metà del racconto: licenze e produzione da decidere subito.
2. Senza card il raggruppamento dipende da filetti e spazio: verificare i capitoli del Patrimonio (≈ 2.100 px).
3. #93A7B8 e #02BBAC sotto 3:1 sul bianco: li reggono contorno e percentuali; in alternativa, motivi non cromatici.
4. La cifra a giustezza va ricalcolata per istanza: serve uno script.
5. Il riquadro della Personalizzata morde la foto: provare con foto chiare e scure, senza soggetti nella fascia coperta.
6. Il 3D ufficio ha luci giallo chiaro: verificarlo accanto alla quarta gialla.
