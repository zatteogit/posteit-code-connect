Giudizio: vincitore A «Punto, linea, campo»; innesti da B «Carta Valori»: griglia del mondo Poste (a linee), caselle del bollettino (solo sull'importo dell'Esito), testata compatta, Home Zoom «distinta», molle iOS. Corretti in A: niente molle → molle iOS; mondo Poste a elenco → griglia; contatore a rulli tolto (è del playful); parallasse della Junior tolta; aggiunte testata compatta e Zoom.

# Modern Minimal · «Punto, linea, campo»
**Tagline:** il giallo è l'interfaccia, il resto è una linea.

## 1. Giudizio A contro B
- **Direttore della Comunicazione.** B (francobollo, bollettino, annullo) rassicura, ma dentellatura e timbro sono il linguaggio del playful: due stili a francobolli nella sestina si annullano. A è la più classica per materiali (due colori, un carattere, zero effetti) e porta il corporate a ogni sezione: la `.heading` di posteitaliane.it (trattino giallo 48×8, titolo #03338F).
- **Direttore creativo.** A è l'unica Home senza nemmeno una card: numeri da 64 a 144 px blu sul giallo, cartelli che sporgono dal bordo, un trattino che diventa lo schermo. È l'estro in sottrazione che manca alla sestina.
- **UX lead.** A si costruisce con linee, rettangoli e testi in auto-layout, senza booleani, e ha bersagli ampi (celle 104, righe 48). Senza card il toccabile si legge meno: lo compensano disco blu, pressione d'inchiostro e frecce. B era più avanti sul brief v3 (molle, griglia, Zoom, testata compatta): sono gli innesti.
- **Vince A.** Le caselle del bollettino di B entrano riscritte con la grammatica di A (celle di sole linee): sono l’unico cenno postale, sull'importo pagato.

## 2. Grande idea
Tre primitive: il **campo** giallo #EEDC00 pieno da bordo a bordo, la **linea** d'inchiostro da 1 e 2 px, il **punto** blu #0047BB che vuol dire «azione». Niente card: il contenuto sta sul giallo, ordinato da linee e spazio; il bianco esiste solo come **cartello**, il titolo di sezione che sporge dal bordo come un'insegna. Una schermata, una cosa grande: il numero, blu sul giallo alla scala del logo.
- **Perché è Poste.** È la formula del logo (blu su giallo, 5,68:1) alla scala di un'insegna; il cartello è la `.heading` corporate diventata componente; la radice è la segnaletica di servizio italiana (Metropolitana Milanese, Noorda).
- **Perché è estroso.** Colore speso tutto sul canvas (Cash App 2024), saldo a 144 px, titolo che si aggancia e col trattino misura la lettura, trattino che all'accesso diventa lo schermo. Niente foto (immersive), vetro (neural-glass), tessere (bento), francobolli (playful), impaginazione da rivista (editoriale), font ATL (ponte).

## 3. Sistema

### Palette e ruoli
| colore | ruolo | contrasto |
|---|---|---|
| #EEDC00 100 %, piatto | campo di Home, Junior, pre-login, interne e righello; trattino 48×8 e list-check sul bianco | — |
| #1A1C1E | testo, linee, icone di servizio, pillola attiva, pressione | 12,10 sul giallo · 17,09 sul bianco |
| #0047BB | numeri ≥ 24 (o bold 20), icone ≥ 24, dischi, CTA, cifre nelle caselle | 5,68 sul giallo · 8,02 sul bianco |
| #FFFFFF | solo superficie: cartelli, fogli promo, Pwallet, consulente, passe-partout Green | — |
| **#03338F** | **solo titoli di sezione, solo dentro il cartello bianco** | 11,21 |
| #46474A / #5D5E61 | secondario sul giallo / sul bianco | 6,58 / 6,48 |
| #002E5D | campo Premium sotto la fascia gialla | bianco 13,56 · #D9D9D9 9,61 |
| #006D36 | carta Green (SEGNAPOSTO), sempre in passe-partout bianco | bianco 6,48 |
| #BA1B1B · #E47701 | badge (4,56 sul giallo) · focus 3 px con filo 1 px d'inchiostro | — |

Vietati: #FFF47E, #FFF4B0, #FFF9D6, #DAC900, gialli sotto il 100 %, gradienti (quello ammesso dal brief non si usa: è il riferimento piatto della sestina), ombre, sfocature, inchiostro velato.

### Tipografia (Inter, cifre tabulari, sentence case)
| livello | px/interlinea · peso · tracking |
|---|---|
| Numero-campo: 3 cifre (solo Personalizzata) · 4 · 5 · 6 | 144/128 · 96/96 · 80/80 · 64/64 — 700, −5 % |
| Decimali ed € in apice, sulla linea delle maiuscole | 32/40 (28/32 col 64) 600 −2 % |
| Display (pre-login, esito) · titolo di pagina | 56/56 · 48/48 — 700 −5 % |
| Cartello | 24/32 500 −1 % |
| Titolo di voce · importo in lista | 24/32 700 · 600 |
| Valore nelle celle del mondo Poste | 20/28 700 |
| Voce e link · corpo e saluto · secondario · etichette e tab | 16/24 600 · 16/24 400 · 14/20 400 · 12/16 500/600 |

Misure su Inter-Bold (colonna 370): «87.867» a 80 = 275 + «,22 €» 79 · «867» a 144 = 276 · «1.676» a 96 = 269 · «284.867» a 64 = 261 · «Hai ancora molto» a 48 = 358. Al massimo cinque corpi per schermata.

### Griglia, forme, superfici
- Margini 16, colonna 370, 4 colonne da 80,5, canalino 16, ritmo 8. Righe 48/56/64/72, celle 104 o 112.
- **Tre forme:** rettangolo a spigolo vivo; pillola 999 (CTA 56/48, chip h24 con filo 1 px, pillola attiva 56×32); disco (8 · 16 · 40 · 56 · 120 · 136). Eccezione: le carte di pagamento r16, il passe-partout Green r24.
- **Linee:** 1 px fra righe e celle, a filo da bordo a bordo; 2 px fra sezioni e sopra il righello. Tratteggio: linee 2 px a 45°, passo 6.
- **3D:** al massimo uno per schermata, in scala eroica e tagliato dal bordo.
- **Icone:** Material Symbols Rounded, FILL 0, wght 400, opsz 24/32; inchiostro sul giallo, #0047BB nelle operazioni, bianco nei dischi e sul navy.
- **Figma:** cartello = auto-layout orizzontale (padding 16/24, h72) col trattino come primo figlio; croce = griglia di frame coi soli tratti interni; numero = due TEXT allineati in alto. Nessun booleano.

### Dispositivi firma (vettoriali)
1. **CARTELLO.** Rettangolo bianco agganciato a x 0, h72, largo 16 + titolo + 24; trattino #EEDC00 48×8 a (16,16), titolo 24/32 500 #03338F a (16,32). Larghezze: «Situazione finanziaria» 281 · «Il mondo Poste» 207 · «Potrebbe interessarti» 278 · «Operazioni» 162. Scorrendo si aggancia sotto la testata compatta (y 98); il trattino cresce da 48 a (larghezza − 32) in proporzione alla sezione letta; il successivo spinge via il precedente. Intestazione di livello 2.
2. **NUMERO-CAMPO.** Uno per schermata, #0047BB sul giallo e bianco sul navy. «Nascondi»: ogni cifra diventa un disco da 0,3 em nella stessa larghezza; il lettore dice «Importo nascosto».
3. **CROCE.** Operazioni come celle di sole linee 1 px: 2×2 da 201×104, 3 da 134×104, nastro da 128×104. Icona 32 #0047BB a (16,16), etichetta 16/20 600 a (16,72). Premuta si riempie d'inchiostro.
4. **PUNTO BLU.** Disco #0047BB con glifo bianco. Ogni link è una riga da 48: etichetta 16/24 600 d'inchiostro, disco 40 con arrow_forward a x 346. Mai testo blu piccolo sul giallo.
5. **LINEA DEL PATRIMONIO.** Barra 370×24 in quattro segmenti (blu pieno · tratteggio · inchiostro · contorno 2 px), separati da 2 px di campo. Monocroma.
6. **CASELLE DEL BOLLETTINO** (da B). L'importo scritto nelle caselle del bollettino, celle di sole linee 1 px: interi 28×48 a 32/40 700 #0047BB, decimali 20×32, € 20/28, punto e virgola fuori dalle celle. Solo nell'Esito; per il lettore è un'etichetta unica.

### Tab bar «righello»
Non galleggia: è campo. 402×90 (56 + 34), linea 2 px d'inchiostro in testa (y 784), cinque celle da 80,4: MyPoste (home) · Operazioni (view_cozy) · Pwallet (account_balance_wallet) · Mappe (location_on) · Menu (dehaze). Icona 24 a y 796, etichetta 12/16 a y 828. Attiva: pillola d'inchiostro 56×32 dietro l'icona, icona bianca, etichetta 600, «selezionato»; inattive: icona d'inchiostro, etichetta 400 #46474A. La pillola scivola con molla snappy. Premium: fondo navy, linea 1 px bianca, pillola bianca con icona navy.

### Testate
- **Grande** (62–110): logo 150×19 a (16,76); notifications (badge), search, help a x 282/330/378, bersagli 48; help sempre a x 354–402, pre-login compreso.
- **«testata compatta»** (frame nascosto 402×98, `visible=false`): #EEDC00 pieno; riga 54–98 col logo 112×14 a (16,69) nelle Home o il titolo 17/22 600 centrato con arrow_back nelle interne, le tre icone, filo 1 px a y 97. Compare a scroll ≈ 56 (opacità e y −8→0, molla snappy 0,3 s); il cartello si aggancia subito sotto. Premium: fascia gialla col logo «poste premium», bordo dritto.

## 4. Movimento
**Firma: IL TRATTINO.** Il 48×8 del corporate è l'unico oggetto che si muove «di proposito»: all'accesso diventa lo schermo, scorrendo misura quanto hai letto. Il resto è risposta e gerarchia d'ingresso.
- **Molle** (Figma `CUSTOM_SPRING`, massa 1): smooth, rimbalzo 0, 0,45–0,6 s (ingressi, fogli, pagine); snappy, 0,15, 0,3 s (pillola, testata compatta, cartello spinto); bouncy, 0,22, 0,3 s (solo disco e spunta dell'esito).
- **Scroll:** cubic-bezier(0.16, 1, 0.3, 1) su 1,4–1,6 s, flick 0,35 s, rimbalzo in cima 20 px con ritorno smooth.
- **Risposte:** pressione 0,12 s, rilascio 0,2 s; «nascondi» 0,24 s (sfalsate di 20 ms).
- **Ingressi:** il numero sale di 24 px dalla sua maschera (smooth, 0,45 s), i decimali +80 ms; le linee si disegnano da sinistra (0,4 s, sfalsate di 60 ms); il cartello entra da sinistra la prima volta. Nessun rullo.
- **Ambiente** (solo pre-login): disco Ø136 che attraversa la zona in 36 s linear; pausa 44×44. «Riduci movimento»: dissolvenze di 0,15 s, numeri e trattini subito al valore, niente ambiente.

**Demo in scocca (≈ 18 s).** (1) Pre-login t0 → t2 più 3 s d'ambiente. (2) Tap su «Accedi» (201,618): il foglio d'accesso sale (smooth 0,5 s), Face ID (IPOTESI, 0,6 s); il suo trattino va a 402 di larghezza (0,25 s) e poi a 874 d'altezza (0,35 s): il giallo è la Home, che si compone (testata e promemoria, poi cartello e numero, poi la croce che si disegna). Dati leggibili a 0,8 s. (3) Flick (201,700 → 201,260): scroll 0 → 1.000 in 1,6 s; compare la testata compatta, i cartelli si agganciano e si spingono. (4) Swipe sui fogli promo, scatto snappy su passo 336. (5) «Scopri di più» → Patrimonio (smooth 0,5 s), la linea si riempie a segmenti (4 × 0,12 s). (6) Carte: swipe (320 → 80, y 300). (7) Esito.

## 5. Schermate (402 × 874)

### Home Poste (ordine della A1, campo per ≈ 2.260 px)
- 62–110 testata; 118–142 «Ciao, Antonella» 16/24 400.
- 158 linea 2 px. 160–288 promemoria a righe: notifications_active; chip «Pagamento ricorrente»; «Apple Bill» 24/32 700; «L’11/05 riceverai un addebito ricorrente,» / «se ancora attivo.» 14/20 #46474A; close_small (bersaglio 48).
- 312–384 cartello «Situazione finanziaria»; a destra «nascondi» 14/20 600 sottolineato con visibility_off. 400 «Patrimonio» · **432–512 «87.867» 80 #0047BB + «,22 €»** · 520 «Valore totale» · 548–596 riga-link «Scopri di più» (nome «Scopri di più sul patrimonio»).
- 620 linea 2 px; 644–716 cartello «Operazioni»; 732–940 croce 2×2: «Inquadra codice QR» · «Traccia spedizione» · «Bonifico SEPA» · «Fai una donazione» (volunteer_activism, IPOTESI d'icona; la quarta torna intera). La prima riga si vede sopra il righello.
- 988–1060 cartello «Il mondo Poste». **1076–1412 griglia 2×3 di celle 201×112** a linee: nome 16/24 600 a (16,16), icona 24 a (161,16), valore 20/28 700 a (16,56), «Saldo disponibile» 12/16 a (16,84). Conti «62.167,22 €» · Carte «867,22 €» / Telefonia «2 Linee fibra» · Libretti «889,90 €» / Posta e pacchi «PostePlus» · Risparmio «5288,20 €» (importi #0047BB, testi d'inchiostro). 1412–1468 «mostra altro».
- 1508–1604 «Hai ancora molto» / «da scoprire» 48/48 700 (il banner diventa tipografia; bannerScopri esce, dichiarato); riga-link «Tutto il mondo Poste».
- 1716–1788 cartello «Potrebbe interessarti»; due fogli bianchi 320×392 a scatto (passo 336): payWin «Postepay Pay&Win» · «Paga con la tua carta Postepay Evolution, Debit o Digital e prova a vincere» · «Scopri Pay&Win»; consegne «Personalizza le consegne» · «Non è magia, è Poste Plus. Personalizza le consegne, come vuoi tu.» · «Scopri di più». Disclaimer 12/16. Righello, MyPoste attiva.

### Home Personalizzata — scelta dichiarata: impaginazione «Pagine», numero in evidenza «Carte», campo «Giallo»
Menu › Aspetto (IPOTESI) offre: Indice/Pagine; numero fra Patrimonio, Conti, Carte, Libretti, Risparmio; campo Giallo/Nero (sul nero i cartelli restano bianchi e la CTA è gialla con testo d'inchiostro: giallo su nero, non su blu).
- Area pagine 150–784 a scatto verticale (smooth 0,45 s); indicatore a x 390 (dischi 8, attiva pillola 8×24); rotore VoiceOver «Pagine».
- **Pagina 1:** «Carte» 48/48 · **238–366 «867» 144/128 #0047BB + «,22 €»**, il numero più grande del set · «Saldo disponibile» + disco 48 «Apri Carte» · cartello «Operazioni» · quattro dischi 56 con «Inquadra / codice QR», «Traccia / spedizione», «Bonifico / SEPA», «Fai una / donazione». Da 768 sporge il cartello della pagina 2.
- Pagine 2–5 (ordine IPOTESI): Situazione finanziaria (87.867,22 €) · Il mondo Poste a **griglia 2×3** · promemoria e «Hai ancora molto da scoprire» · promo e disclaimer.

### Home Premium
- 0–118 fascia #EEDC00 col logo «poste premium» blu 84×39; da 118 campo #002E5D fino in fondo. **Nessun giallo sotto y 118.**
- «Ciao, Antonella» bianco. Cartello «di notte»: trattino bianco, «Situazione finanziaria» 24/32 500 bianco, «nascondi». «Patrimonio» · **«284.867» 64 bianco + «,22 €»** · «Valore totale» #D9D9D9 · «Scopri di più» con disco bianco.
- 458–682 **foglio del consulente** bianco 370×224 (una lettera): «Promemoria», «Maria Cristina Bianchi» 24/32 700, «Hai un appuntamento prenotato con il tuo consulente il giorno 5 luglio 2026» (data IPOTESI, da spostare in avanti), CTA «Gestisci» (nome «Gestisci appuntamento»).
- Scroll: «Il mondo Poste» a **griglia 2×3 a linee bianche, per importo**: Conti «262.167,22 €» · Risparmio «5288,20 €» / Libretti «889,90 €» · Carte «867,22 €» / Telefonia «2 Linee fibra» · Posta e pacchi «PostePlus». Croce a tre celle: «Inquadra codice QR» · «Traccia spedizione» · «Bonifico SEPA». Un foglio consegne con i suoi testi; disclaimer #D9D9D9. Tolti come nel file: «Hai ancora molto da scoprire», «Tutto il mondo Poste», «mostra altro», Pay&Win. Numero in 0,6 s; il trattino non cresce.

### Home Junior
- «Ciao, Gianluca». 158–397 passe-partout bianco r24 con la **carta Postepay Green** 354×223 r16 (SEGNAPOSTO, DA PRODURRE).
- «Saldo» + visibility_off («Saldo con l'occhio») · **«1.676» 96 #0047BB + «,23 €»** (IPOTESI: riuso come saldo Green; spazio normalizzato) · «La carta che ti rende libero».
- Croce a tre celle: «IPOTESI · Invia ai tuoi amici» (fino a 200 € a operazione, conferma prima) · «IPOTESI · Paghetta in arrivo» (solo informazione) · «IPOTESI · Cashback ScontiPoste».
- Cartello «Operazioni» **d'inchiostro** (niente #03338F nella Junior): «Inquadra codice QR» · «Traccia spedizione» · «Fai una donazione». Riga «Pagamento ricorrente» · «Netflix» · «L’11/05 riceverai un addebito ricorrente, se ancora attivo.»
- «Il mondo Poste» **griglia 2×2**: «IPOTESI · Libretto Minori» «Scopri di più» · «IPOTESI · Buoni Minori» «12.123,88 €» «totale buoni» / Conti «12.987,89 €» «saldo disponibile» · Posta e Pacchi «PostePlus». Poi payDream («Concorso», «Postepay Pay&Dream», «Usa la tua carta e prova a vincere fantastici premi.», IPOTESI legale), «Le tue attività» («Ufficio Postale preferito», «Peschiera del Garda», «Prenota ora»), «Hai ancora molto da scoprire» · «Tutto il mondo Poste» · «Mostra altro».
- Tolti: Patrimonio 26.786,78 €, Telefonia, «Fai un gesto d’amore»; consenso nelle impostazioni. La carta entra da destra (smooth 0,6 s), dritta; niente parallasse.

### Home · Zoom accessibile (Poste, testo al 200 %)
Icone 32 in bersagli 56; saluto 32/40; cartelli 40/48 (h96), non agganciati. Il numero resta 80, «,22 €» a capo 48/56. Promemoria: «Apple Bill» 40/48, testo 32/40. Operazioni: righe 402×88 (icona 32 + etichetta 32/40). **Il mondo Poste diventa ELENCO**, l'unico dello stile: righe ≥ 136, nome 32/40 600, valore 32/40 700 #0047BB a capo, «Saldo disponibile» 24/32, linee 1 px. Promo in lista. Righello 402×104, icone 32, Large Content Viewer.

### Pre-login
- **t0 (0 s):** solo campo e il logo vettoriale a 370 di larghezza, centrato: il marchio in scala d'insegna.
- **t1 (1,2 s):** il logo è in testata (smooth 0,7 s); la frase sale da cinque maschere (smooth 0,5 s, sfalsate di 80 ms) e sotto ogni riga si disegna una linea 1 px.
- **t2 (da 2 s):** composizione ferma più ambiente.
- Composizione: in testata «IT» (IPOTESI di posizione), pausa («Metti in pausa l'animazione», IPOTESI, prima di «Accedi» nel focus), help. 134–414 «Non è solo» / «un’app, è» / «avere un» / «Ufficio Postale» / «sempre con te» 56/56 700, a righe di registro. 414–574 ambiente a scelta (Menu › Aspetto, IPOTESI): «Punto» (predefinito), «Ufficio» (3D ufficio 176 tagliato dal bordo, deriva ±8 px in 24 s), «Foto» (famiglia, zoom 1,00→1,06 in 20 s), «Fermo»; niente sotto il testo. 590–646 «Accedi» (IPOTESI) 370×56. «Registrati» · «Hai dimenticato le credenziali?» (IPOTESI) d'inchiostro. 726–874 foglio Pwallet bianco: trattino-maniglia, «Il tuo Pwallet» #03338F, «A portata di mano»; tirato su (smooth 0,5 s): «Carte di pagamento» · «Documenti personali» · «Carte fedeltà», «Scopri il wallet», «Traccia spedizione» · «Cerca Ufficio Postale e Postamat» · «Assistenza» (IPOTESI), e la nota «Pwallet è subito disponibile quando apri l’app, ma le informazioni personali sono mostrate solo dopo l’autenticazione.»

### Patrimonio (22:7918)
arrow_back · sync_alt · visibility_off · help. «Patrimonio» 48/48 + info #0047BB; selettore «Di» + «Giada Ferrarin» + expand_more; **«100.000» 64 #0047BB + «,00 €»**; «Valore totale». Linea del patrimonio: Liquidità 30 % blu (109) · Risparmio 10 % tratteggio (36) · Investimenti 35 % inchiostro (127) · Previdenza 25 % contorno (91). «Mostra dettagli» con interruttore 52×32. Le quattro macro-categorie sono **cartelli**: riga del totale (campione, «30%» 24/32 700, «30.000,00 €» 24/32 600 #0047BB) e sottovoci da 56 come nel file. Cartello «Operazioni in corso» col testo del file; «Linea investimento C» · «In fase di vendita» · «-5.000,00 €» e «Linea investimento B» · «In fase di acquisto» · «2.500,00 €», col pallino .steps che pulsa (3 s); importi d'inchiostro, il verde esce. «Aggiornato il 12 mag 2024 alle 12:00». Segnaposto omesso.

### Carte Postepay (163:30197)
«Carte Postepay» 48/48. Carosello: Postepay Evolution (istanza vettoriale) 330×208 r16 con filo 1 px; la «Carta postepay» sporge di 40. «****1234» · «Saldo disponibile» · **«2.000» 96 #0047BB + «,00 €»**. Celle «Gestisci» | «Dettagli». Cartello «Operazioni», nastro: «Ricarica Postepay» · «Bollette e pagamenti» · «Ricarica telefonica» · «Bonifico SEPA» (tagliato come nel file). Cartello «Ultimi movimenti» + «Cerca». Righe da 64: «18 gen» Ricarica Postepay da carta «+100,00 €» · «15 gen» Amazon Marketplace «−39,90 €» · «12 gen» Cashback del mese accreditato «+5,20 €» · «30 dic» Ricarica telefonica «−20,00 €» (segni e date IPOTESI). Il saldo della seconda carta, assente nel file, resta a dischi.

### Operazione eseguita (2539:5373)
Campo giallo, senza righello. 110–230 disco #0047BB Ø120 a sinistra con spunta bianca · 254–422 «Operazione» / «eseguita» / «con successo» 56/56 · 446 linea 2 px · 462 «Bonifico SEPA» 14/20 600 · **490–538 caselle del bollettino «150,00 €»** (dal Riepilogo 2539:5355, dichiarato) · «La ricevuta del pagamento è disponibile» / «anche in Bacheca.» · righe «Scarica ricevuta» e «Condividi ricevuta» con icone #0047BB · 776–832 «Torna alla home». L'illustrazione esce: l'immagine è il disco. **Sequenza (1,1 s):** disco (bouncy, 0,3 s), spunta tracciata (0,3 s), titolo dalle maschere (sfalsato di 60 ms), celle che si disegnano e cifre (0,55 s), azioni (0,8 s). Premium su navy con disco bianco; Junior uguale alla Poste.

### Posta e pacchi (22:10818)
arrow_back · help · close. «Posta» / «e pacchi» 48/48; 3D bustaBlu 176 tagliato dal bordo destro (entra da destra, smooth 0,6 s, poi è ferma). Cartello «Operazioni veloci», croce: «Spedisci posta» · «Traccia spedizione» · «Spedisci pacco» (icone IPOTESI tranne package_2). Cartello «Spedizioni in corso» (switch omesso): chip «Pacco», «Amazon EU» 24/32 700, **«AA1234567899» 36/40 700 #0047BB (289 px) come numero-campo**, binario 2 px con quattro dischi Ø16 (il primo pieno, alone .steps), «Presa in carico», CTA «Vai al dettaglio». Riga-link «Posta e pacchi ricevuti». Cartello «Servizi»: «Poste Plus», «Salva e gestisci i tuoi indirizzi, personalizza le tue spedizioni.», «Gestisci le preferenze». Dal pre-login, «Traccia spedizione» senza login porta alla sola etichetta.

## 6. Controllo regole e contrasti
- Giallo solo #EEDC00 al 100 %, piatto. Mai giallo su blu: sul #0047BB solo il bianco, in Premium il giallo sta sopra y 118, le creatività sono immagini in fogli bianchi; il campo Nero è giallo su nero (dichiarato).
- #03338F solo qui, solo sui titoli di sezione, solo nel cartello bianco (11,21:1). Saluto 16/24 senza punto.
- Contenuti di content.json. IPOTESI: Accedi, Registrati, credenziali, IT, pausa, voci del pre-login, etichette Junior, Minori, saldo Green, data dell'appuntamento, segni e date dei movimenti, ordine delle Pagine, icone fuori dalla A1. DA PRODURRE: carta Green. Omessi: bannerScopri (resta il testo), illustrazione dell'esito, Tab/Tab, segnaposto del Patrimonio.
- Mondo Poste a griglia in quattro Home, elenco solo nella Zoom.
- Contrasti: inchiostro/giallo 12,10 · blu/giallo 5,68 (≥ 24 o bold 20) · #46474A/giallo 6,58 · bianco/blu 8,02 · #03338F/bianco 11,21 · #5D5E61/bianco 6,48 · bianco/navy 13,56 · #D9D9D9/navy 9,61 · bianco/#006D36 6,48. Tocco ≥ 48 (≥ 56 in Zoom).

## 7. Punti aperti
1. Testo diretto sul giallo a tutto schermo: prova su OLED alla luminosità massima; il campo Nero è il rimedio serale.
2. Due blu vicini (#03338F e #0047BB, 1,40:1): ripiego #03338F solo in Home Poste.
3. Senza card: validare con utenti over 60 che righe e celle si leggano toccabili.
4. Il trattino legato allo scroll va simulato a fotogrammi in Figma Motion e stimato in sviluppo.
5. Carta Green e verde ufficiale DA PRODURRE.
6. Se il direttore vuole più eredità, le caselle del bollettino si estendono al Patrimonio, non alla Home.
