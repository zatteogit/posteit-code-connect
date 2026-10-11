Giudizio: vincitore B «Filatelia pop»; innesti da A «Pulsantiera»: contatore a rulli sul valore facciale, adesivo 3D fustellato (contorno bianco 4), carta Green «schiaffata» nella Junior. Corretti in B: tre gesti firma → uno (il timbro); curve del kit → molle iOS; mondo Poste della Premium da righe con barre → griglia; il francobollo dell'esito non si inclina più (porta un importo); tolto il secondo livello d'ambiente del pre-login; tolto «I tuoi traguardi» nella Junior (suggeriva un obiettivo di risparmio, funzione inesistente per la Green); la striscia di navigazione resta negli hub.

# Playful Gamified · «Filatelia pop»
**Tagline:** il bordo dice che cosa fare: dentellato si legge, liscio si preme.

## 1. Giudizio A contro B
- **Direttore della Comunicazione.** A (tasti a scatto, torre di mattoncini, pioggia di adesivi) diverte, ma parla il neo-brutalismo del web 2023–25: «una start-up». B gioca con oggetti che in Italia sono solo di Poste (francobollo, annullo, busta, cartolina, etichetta), e con l'annullo la Filatelia di Poste gioca davvero ogni settimana. «Giocoso ma nostro.»
- **Direttore creativo.** B è l'unica Home della sestina che si riconosce dal **contorno**, anche in miniatura. Da A vengono i gesti migliori: i rulli e la carta sbattuta sul tavolo.
- **UX lead.** Il codice di B è una regola d'uso: **dentellato = informazione, liscio con labbro d'inchiostro = si preme**. Lo legge un dodicenne come un settantenne. Si costruisce con un componente `.stamp-edge` (file di cerchi ABSOLUTE in un frame con clip), quindi regge l'auto-layout. B però aveva tre gesti firma e niente molle.
- **Vince B**, con tre innesti da A.

## 2. Grande idea
La filatelia è stata la prima gamification della storia (si colleziona, si completa, si timbra), e l'ha inventata la posta. L'app è un foglio di francobolli sul campo giallo pieno: ogni prodotto è un francobollo e il saldo è il suo **valore facciale**, ogni conferma arriva con un **annullo che batte** e porta la data vera. Il gioco è fisico, non a punti: niente serie, medaglie o coriandoli.
- **Perché è Poste.** Blu su giallo pieno (logo, valori, annulli, CTA), oggetti dello sportello, persone delle «Storie italiane» come francobolli commemorativi, pittogramma PT (marchio storico dal 2022) come emblema del benvenuto. Nessun colore nuovo, nessuna mascotte.
- **Perché è estroso.** È il bordo a fare il segno (morsi da 10 a passo 16). La tab bar è una striscia di francobolli la cui voce attiva «si stacca», la ciambella diventa un foglietto ad area proporzionale, l'esito è un timbro da 176 che batte con la vibrazione. Dagli altri stili: niente linee nude (modern-minimal), niente rivista (editoriale), niente busta-finestra a tutto schermo (immersive), niente forme morbide in morph (neural-glass), niente tessere di dati (bento), niente affissione (ponte).

## 3. Sistema

### Palette e ruoli
| colore | ruolo | contrasto |
|---|---|---|
| #EEDC00 100 %, piatto | campo di Poste, Junior, pre-login, esito, hub; fascia Premium; carta Notte; etichetta «Pacco»; morsi e fori sul giallo | — |
| #1A1C1E | testo, titoli, contorno 2 px e **labbro** (ombra netta 0/4/0) di ciò che si preme | 12,10 sul giallo · 17,09 sul bianco |
| #0047BB | logo, valori ≥ 24 px 800, icone, annulli, CTA, voce attiva | 5,68 sul giallo · 8,02 sul bianco |
| #FFFFFF | la carta: francobolli, buste, cartoline, etichette, striscia | — |
| #5D5E61 / #46474A | secondario sul bianco / sul giallo | 6,48 / 6,58 |
| #00297A | tasto blu solo mentre è premuto | — |
| #002E5D | campo Premium; annulli e icone Premium sul bianco | 13,56 |
| #000000 / #1C1B1F | Notte: campo / buste e striscia | #EDEDED 17,94 · #D9D9D9 12,14 |
| #006D36 · #EFF9EC | Green (SEGNAPOSTO) · tessere Junior, solo sul bianco | 6,48 · 6,00 |
| #BA1B1B | badge notifiche | 4,56 sul giallo |

Vietati: #FFF47E, #FFF4B0, #FFF9D6, #DAC900 (il labbro del giro 2 ora è d'inchiostro), gradienti (anche quello ammesso: la carta è stampata piatta), opacità del giallo, ombre morbide, **#03338F**.

### Tipografia (Inter, cifre tabulari, sentence case, minimo 12)
| livello | px/interlinea · peso · tracking |
|---|---|
| Valore facciale XL · decimali ed € in apice | 64/64 800 −4 % · 28/32 700 −2 % |
| Valore L (Premium, Carte, Junior) | 56/56 800 −3 % |
| Titolo di schermata · titolo esito · claim pre-login | 40/44 · 36/40 · 32/36 — 800 |
| Titolo di sezione sul giallo | 28/32 800 −1,5 % |
| Titolo di card · importo nell'album | 20/24 700 · 24/28 700 |
| Corpo · corpo forte e link | 16/24 400 · 600 |
| Etichette dei francobolli-tasto · etichette, chip, tab | 14/18 600 · 12/16 600 +1 % |
| Fascia dell'annullo · codice di spedizione | 12/14 800 +4 % (20/24 nell'esito) · 16/20 700 +10 % |

Misure (Inter ExtraBold): «87.867» a 64 = 231 + «,22 €» 70 · «Operazione eseguita» a 36 = 343.

### Griglia, forme, superfici
- Margini 16, canalino 16, ritmo 8; 24 fra blocchi, titolo di sezione 12 sopra il blocco.
- **DENTELLATO = si legge.** Francobollo r0, morsi Ø10 passo 16 del colore del fondo (variabile `stamp/bite` per modo: giallo, navy, nero, bianco), foro pieno su ogni angolo, perforazione interna Ø6 passo 12 fra francobolli contigui, padding 24 (16 sotto i 140 di lato).
- **LISCIO CON LABBRO = si preme.** Tasto r16, pillola 999, contorno 2 d'inchiostro INSIDE, ombra netta 0/4/0 d'inchiostro (su navy e nero #D9D9D9). In Figma il contenitore aggiunge un paddingBottom di 4.
- **Carta senza labbro:** buste e cartoline r8 (patta a V in filetti 1 px #E2E2E6), etichette r4 con contorno 2, ricevute a zig-zag (denti 8×4). Angolini d'album 16×16 d'inchiostro.
- **Rotazioni** solo {−6, −4, −2, +3, +6}°, **mai su un oggetto che porta un importo**; a 0° oltre il 150 % di testo.
- **ADESIVO 3D** (da A): il 3D del file prende un contorno fustellato bianco di 4 (otto ombre bianche nette sull'alfa del PNG). Uno per schermata, esce di 16–26 px da un francobollo o da una busta, mai sopra un testo. Il bianco separa le luci chiare del render dal campo: nessun paglierino tocca il giallo.
- **Icone:** Material Symbols Rounded, FILL 1, peso 600, 24/32/40.
- **Figma:** `.stamp-edge` istanziato quattro volte ABSOLUTE in un frame con clip; stili `lip/ink` e `lip/light`; il resto è auto-layout.

### Dispositivi firma
1. **FRANCOBOLLO** (sopra): il saldo è il valore facciale, in basso a sinistra.
2. **ANNULLO.** Cerchio esterno 2 px e interno 1 px #0047BB; fascia fra due filetti con la **data vera** («11/05», «15/07/2024», «12 mag 2024»); cinque onde laterali (ampiezza 3, periodo 24, tratto 2). Misure 56 · 88 · 176; bianco su navy e nero. Decorativo: la data è sempre anche nel testo.
3. **CONTATORE A RULLI** (da A). Ogni cifra è un frame con clip 40×64 e la colonna 0–9 dentro; gira fino al valore una volta per sessione. Con «nascondi» si ferma su «•» («Importo nascosto»).
4. **ETICHETTA DI SPEDIZIONE.** r4, contorno 2, fascia di testa 48 d'inchiostro con «Pacco» su #EEDC00, codice a barre vettoriale (decorativo), codice 16/20 700 +10 %, percorso di quattro mini-annulli da 28.
5. **MAZZO.** Promo e carte impilate: davanti −2°, dietro +3°, sporgenti di 12.
6. **FOGLIETTO.** Nel Patrimonio la ciambella diventa un foglietto ad area proporzionale alla quota.

### Tab bar «La striscia»
Cinque francobolli uniti, 386×72 a x 8, y 760, sopra l'indicatore home; voci da 77,2×72. Carta bianca, morsi in alto, perforazione Ø6 fra le voci, bordo basso liscio con labbro 4. MyPoste home · Operazioni view_cozy · Pwallet account_balance_wallet · Mappe location_on · Menu dehaze; icona a y+14, etichetta 12/16 600 a y+44, inattive #5D5E61. **Attiva:** si stacca (y −8, −4°), fondo #0047BB, icona ed etichetta bianche, «selezionato». Al cambio la vecchia si riattacca e la nuova si stacca (molla snappy 0,3 s). Premium: morsi e attiva #002E5D, labbro #D9D9D9. Notte: #1C1B1F, attiva #EEDC00 con icona d'inchiostro. Resta negli hub (Patrimonio, Carte, Posta e pacchi); manca solo nell'Esito.

### Testate
- **Grande**, sul giallo (62–110): logo 150×19 a (16,76); search, notifications (badge, «Notifiche, nuove»), help in aree 44 a x 262/306/350. Help sempre lì, pre-login compreso.
- **«testata compatta»** (frame nascosto 402×98, `visible=false`): #EEDC00 pieno col **bordo basso dentellato** (morsi del colore della schermata: il margine di un foglio staccato). Riga 54–98 col logo 112 nelle Home, o il titolo 17/22 800 con arrow_back nelle interne; le tre icone. Compare quando il titolo grande passa sotto la status bar (snappy 0,3 s, y −8→0). Premium: logo «poste premium» e **bordo dritto**; Notte: morsi neri.

## 4. Movimento
**Firma: IL TIMBRO CHE BATTE.** È l'unica ricompensa, e conferma ciò che è successo, non premia la spesa. L'annullo parte da scala 1,6 e opacità 0 e arriva a 1 con molla bouncy (rimbalzo 0,25, 0,3 s: elemento piccolo). All'impatto (0,12 s) vibrazione media e il supporto trema di ±2 px per 0,12 s; poi le onde si rivelano con una maschera da sinistra (0,4 s). Batte **una volta per oggetto e per sessione**: benvenuto del pre-login, esito, primo mini-annullo della spedizione, aggiornamento del Patrimonio. In Home al massimo uno; nella Junior niente tremolio né suono.
- **Molle** (`CUSTOM_SPRING`, massa 1): smooth (rimbalzo 0, 0,45–0,6 s); snappy (0,15, 0,3 s); bouncy (0,25) solo per annullo, voce attiva e carta Green.
- **Risposte:** il tasto scende di 4 e il labbro va a 0 in 0,09 s; rilascio in snappy (0,24 s) con aptica leggera.
- **Rulli:** smooth, 0,6 s, 40 ms di sfalsamento da destra; fermi entro 0,8 s.
- **Scroll:** cubic-bezier(0.16, 1, 0.3, 1) su 1,5 s, flick 0,35 s, rimbalzo in cima 20 px. I blocchi si posano da y +16 (smooth 0,45 s, sfalsati di 50 ms, una volta per sessione).
- **Swipe del mazzo:** la cartolina scorre via (x −480, smooth 0,45 s), la seguente si raddrizza (snappy 0,3 s).
- **Ambiente** (solo pre-login, un livello): il foglio di francobolli va in deriva di una cella (x −104, y −124) in 36 s linear, senza stacchi; ogni 12 s un annullo batte su una cella bianca. Pausa 44×44. «Riduci movimento»: dissolvenze di 0,15 s, foglio fermo, annulli già impressi, rulli al valore.

**Demo in scocca (≈ 18 s).** (1) Pre-login t0 → t1, ambiente fino a 3 s, un annullo su una cella. (2) Tap su «Accedi» (201,632): la pillola scende; il benvenuto si stacca verso l'alto (y −900, smooth 0,5 s); le celle del foglio volano ai loro posti (smooth 0,6 s, sfalsate di 30 ms): la bolletta diventa la busta del promemoria, una cella bianca il francobollo del saldo, tre celle la striscia Operazioni. I rulli girano, la striscia sale; dati leggibili a 0,8 s. (3) Swipe sulle Operazioni (300 → 120, y 410), aggancio snappy. (4) Flick (201,700 → 201,240): scroll 0 → 900, compare la testata dentellata, l'album si posa. (5) Swipe del mazzo promo. (6) Tap su «Bonifico SEPA» → Esito col timbro. (7) «Traccia spedizione» → Posta e pacchi, batte il primo mini-annullo.

## 5. Schermate (402 × 874)

### Home Poste (ordine della A1)
- Testata sul giallo; 118–142 «Ciao, Antonella» 16/24 400.
- 158–286 **busta del promemoria** 370×128: etichetta «Pagamento ricorrente» (#0047BB r4, bianco), «Apple Bill» 20/24 700, «L’11/05 riceverai un addebito ricorrente,» / «se ancora attivo.» 14/20, close_small. Adesivo **bolletta** 88×90 che esce di 26 in alto a destra; mini-annullo 56 «11/05» sull'angolo basso.
- 306–338 «Operazioni» 28/32 800; 350–470 striscia di francobolli-tasto 112×120 (icone 40 #0047BB): «Inquadra codice QR» · «Traccia spedizione» · «Bonifico SEPA» · «Fai una donazione» (a metà, invita allo swipe).
- 494–744 **francobollo del saldo** 370×250: «Situazione finanziaria» + «nascondi» #0047BB; «Patrimonio»; **«87.867» 64 #0047BB a rulli + «,22 €»**; «Valore totale»; «Scopri di più» (nome «Scopri di più sul patrimonio»).
- Striscia a 760, MyPoste staccata.
- Sotto la piega: «Il mondo Poste»; **album 2 colonne di francobolli 177×136** con angolini: Conti «62.167,22 €» · Carte «867,22 €» / Telefonia «2 Linee fibra» · Libretti «889,90 €» / Posta e pacchi con etichetta blu «PostePlus» · Risparmio «5288,20 €»; «Saldo disponibile» 12/16. Cartolina 370×180: «Hai ancora molto» / «da scoprire» 24/28 800 e «Tutto il mondo Poste», con righe d'indirizzo e riquadro del francobollo. «mostra altro». «Potrebbe interessarti»: mazzo con payWin («Postepay Pay&Win», «Paga con la tua carta Postepay Evolution, Debit o Digital e prova a vincere», «Scopri Pay&Win») davanti e consegne («Personalizza le consegne», «Non è magia, è Poste Plus. Personalizza le consegne, come vuoi tu.», «Scopri di più») dietro. Disclaimer.

### Home Personalizzata — scelta dichiarata: tema «Notte», «Le tue attività» in cima, adesivo bustaBlu, suono del timbro
Menu › Personalizza (IPOTESI): Giorno/Notte, ordine dei blocchi (pressione lunga: il francobollo si stacca e si trascina), adesivo, suono e aptica, movimento. **Inversione dichiarata: giallo su nero, mai su blu.**
- 0–118 fascia gialla col bordo basso a morsi neri; da 118 #000000; «Ciao, Antonella» #EDEDED.
- 174–434 **francobollo del saldo GIALLO**, morsi neri: testi d'inchiostro, «87.867» 64 #0047BB a rulli, «Scopri di più» 16/24 700 d'inchiostro sottolineato (blu piccolo sul giallo no); adesivo bustaBlu in basso a destra.
- «Le tue attività» bianco; mazzo: **etichetta** «Pacco» · «Amazon EU» · codice a barre · «AA1234567899» · mini-annulli, il primo con «Presa in carico» · «Vai al dettaglio»; dietro, la cartolina «Il tuo Ufficio Postale preferito» · «Roma» · «Via Montenero Sabino 6» · «Prenota ora» (Home in produzione).
- Poi busta scura del promemoria (annullo bianco «11/05»), «Operazioni» con francobolli-tasto gialli (labbro #D9D9D9), album di francobolli gialli, cartolina «Hai ancora molto da scoprire», mazzo promo, disclaimer #D9D9D9. Striscia Notte.

### Home Premium («serie ordinaria»: niente rotazioni, ambiente o mazzo)
- 0–118 fascia gialla col logo «poste premium» blu, **bordo dritto**; da 118 #002E5D, zero giallo sotto. «Ciao, Antonella» bianco.
- 174–474 francobollo del saldo bianco (morsi navy): «Situazione finanziaria» + «nascondi»; adesivo **patrimonio** 100×100 tutto dentro il bianco; **«284.867» 56 #002E5D + «,22 €»** (rulli 0,8 s); «Valore totale»; «Scopri di più».
- 490–690 **raccomandata del consulente**: «Promemoria», «Maria Cristina Bianchi» 20/24 700, «Hai un appuntamento prenotato con il tuo consulente il giorno 5 luglio 2026» (data IPOTESI, da spostare in avanti), «Gestisci» (nome «Gestisci appuntamento»); annullo 72 #002E5D con la data, una volta per sessione.
- «Il mondo Poste»: **griglia 2×3 di francobolli bianchi 177×104, per importo**: Conti «262.167,22 €» · Risparmio «5288,20 €» / Libretti «889,90 €» · Carte «867,22 €» / Telefonia «2 Linee fibra» · Posta e pacchi «PostePlus». Niente barre. «Operazioni»: «Inquadra codice QR» · «Traccia spedizione» · «Bonifico SEPA» (icone navy, labbro #D9D9D9). Cartolina consegne con i suoi testi; disclaimer #D9D9D9. Tolti come nel file: «Hai ancora molto da scoprire», «Tutto il mondo Poste», «mostra altro», Pay&Win.

### Home Junior
- «Ciao, Gianluca». 158–410 **francobollo verde** #006D36 (SEGNAPOSTO), morsi gialli: «Postepay Green», «La carta che ti rende libero», **«1.676,23 €» 56 bianco a rulli** (IPOTESI di riuso, spazio normalizzato), «saldo disponibile». La **carta Green** (DA PRODURRE) 200×126, contorno e labbro 6, +6°, esce in alto a destra; all'ingresso è «schiaffata» (scala 1,15→1, −12°→+6°, bouncy 0,25 in 0,4 s).
- 426–538: busta «IPOTESI · Paghetta in arrivo» (senza labbro: si guarda; «IPOTESI · La decide il genitore») | tasto «IPOTESI · Invia ai tuoi amici» («fino a 200 € a operazione», limite residuo e conferma). 558–654: tasti «IPOTESI · Cashback ScontiPoste» · «IPOTESI · Biglietti del trasporto pubblico».
- «Operazioni»: «Inquadra codice QR» · «Traccia spedizione» · «Fai una donazione» (Bonifico SEPA da verificare).
- «Il mondo Poste»: **album 2×2** di francobolli #EFF9EC: «IPOTESI · Libretto Minori» «Scopri di più» · «IPOTESI · Buoni Minori» «12.123,88 €» «totale buoni» / Conti «12.987,89 €» «saldo disponibile» · Posta e Pacchi «PostePlus».
- Busta «Pagamento ricorrente» · «Netflix» · «L’11/05 riceverai un addebito ricorrente, se ancora attivo.»; cartolina payDream («Concorso», «Postepay Pay&Dream», «Usa la tua carta e prova a vincere fantastici premi.», IPOTESI legale); «Le tue attività»: «Ufficio Postale preferito» · «Peschiera del Garda» con adesivo ufficio e «Prenota ora»; «Hai ancora molto da scoprire» · «Tutto il mondo Poste» · «Mostra altro»; disclaimer. Tolti: Patrimonio, Telefonia, polizza vita; consenso nelle impostazioni. Nessun annullo dopo una spesa.

### Home · Zoom accessibile (Poste, testo al 200 %)
Rotazioni a 0°, niente mazzi né adesivi. Icone 32 in aree 56; saluto 32/40; «Apple Bill» 40/44, testo 32/40. Operazioni: tasti a riga intera 370×88 (icona 32 + etichetta 32/40). Saldo: «87.867» 64 con «,22 €» a capo 40/48, «Scopri di più» su riga propria. **Il mondo Poste diventa ELENCO:** un foglio bianco a tutta larghezza, righe ≥ 136 separate da perforazioni (icona 32, nome 32/40 700, importo 32/40 800 #0047BB a capo, «Saldo disponibile» 24/32). Striscia 402×104, icone 32, Large Content Viewer.

### Pre-login (scelta: «Foglio animato» predefinito · «Storie» · «Oggetti» · «Fermo», IPOTESI)
- Testata: logo 194×25; pausa («Metti in pausa l’animazione», IPOTESI, primo nel focus), «IT» (IPOTESI), help.
- 110–400 **il foglio** di francobolli ruotato −6°, oltre i bordi: celle 104×124 con i 3D, le foto donnaPacchi e famiglia (commemorativi) e celle con sole onde. Decorativo, nascosto al lettore.
- 372–744 **francobollo del benvenuto** 370×372, padding 20: annullo 64 con la data di oggi (dato di sistema) e pittogramma PT 48 (DA PRODURRE); «Non è solo un’app, è» / «avere un Ufficio» / «Postale sempre con te» 32/36 800 (325 su 330); «Accedi» (IPOTESI) pillola #0047BB con labbro; «Registrati» (IPOTESI) tasto bianco.
- 756–832 due tasti senza login: «Traccia spedizione» (verificato) · «Cerca Ufficio Postale» (IPOTESI).
- **t0 (0–0,9 s):** solo giallo; il foglio entra dal basso a destra (smooth 0,7 s), il benvenuto sale di 40 (+0,2 s); a 0,7 s batte l'annullo del giorno; a 0,8 s cadono i due tasti (snappy). **t1 (3 s):** deriva. **t2 (12 s):** un annullo batte su una cella bianca.

### Patrimonio (22:7918)
Campo giallo, striscia. arrow_back · swap_horiz · visibility_off · help. «Patrimonio» 40/44 800 + info. Selettore con labbro «Di» + «Giada Ferrarin» + expand_more. **«100.000» 64 #0047BB a rulli + «,00 €»**, «Valore totale», «Mostra dettagli» con switch 52×32. **Foglietto** 370×320 perforato: Investimenti 35 % 199×208 #0047BB (testi bianchi) | Liquidità 30 % 171×208 bianco / Previdenza 25 % 264×112 d'inchiostro (testi bianchi) | Risparmio 10 % 106×112 bianco con fascia tratteggiata. Colori rimappati, dichiarato (un francobollo giallo sul giallo non si vede). Poi quattro francobolli lunghi con le sottovoci del file; «Operazioni in corso» e il testo; due etichette: «Linea investimento C» «-5.000,00 €» «In fase di vendita» · «Linea investimento B» «2.500,00 €» «In fase di acquisto» (stato scritto, niente verde). Annullo 88 «12 mag 2024» accanto a «Aggiornato il 12 mag 2024 alle 12:00». Segnaposto omesso.

### Carte Postepay (163:30197)
«Carte Postepay» 40/44 800. **Mazzo:** Postepay Evolution (istanza vettoriale) 300×189 r16 con contorno e ombra netta 0/6/0 a −3°, la «Carta postepay» a +5°. **Francobollo del saldo** dritto: «****1234», «Saldo disponibile», **«2.000,00 €» 56 #0047BB a rulli**. Tasti «Gestisci» (blu) · «Dettagli» (bianco). «Operazioni»: «Ricarica Postepay» · «Bollette e pagamenti» · «Ricarica telefonica» · «Bonifico SEPA» (tagliato come nel file). «Ultimi movimenti» + «Cerca». **Ricevuta a zig-zag:** «Ricarica Postepay da carta» 18 gen «+100,00 €» · «Amazon Marketplace» 15 gen «−39,90 €» · «Cashback del mese accreditato» 12 gen «+5,20 €» · «Ricarica telefonica» 30 dic «−20,00 €» (segni e date IPOTESI).

### Operazione eseguita (2539:5373)
Campo giallo, senza striscia. 118–458 **francobollo dell'importo** 280×340, **dritto**: «150,00 €» 40/44 800 #0047BB e «Bonifico SEPA» (Riepilogo 2539:5355, dichiarato), adesivo bustaBlu in basso. **Annullo 176**, centro (310,420), fascia «15/07/2024» 20/24 800, onde lunghe 200, −8°. 520–600 «Operazione eseguita» / «con successo» 36/40 800; «La ricevuta del pagamento è disponibile» / «anche in Bacheca.»; ricevuta a strappo «Scarica ricevuta» | «Condividi ricevuta»; «Torna alla home» 370×56. **Sequenza:** 0–0,3 s il francobollo cala (smooth); 0,36 s batte l'annullo (bouncy, vibrazione, tremolio); 0,5–0,9 s le onde; 0,6 s testi e tasti (sfalsati di 60 ms). Junior: senza tremolio né suono; Premium: annullo senza onde e dati contabili (Type=Data 21:2641).

### Posta e pacchi (22:10818)
Campo giallo, striscia. arrow_back · help · close. «Posta e pacchi» 40/44; adesivo bustaBlu a cavallo del bordo destro. «Operazioni veloci»: «Spedisci posta» · «Traccia spedizione» · «Spedisci pacco» (icone IPOTESI tranne package_2; i badge illustrati escono). «Spedizioni in corso» (switch omesso). **Etichetta** 370×330: «Pacco», «Amazon EU», codice a barre, «AA1234567899», quattro mini-annulli (il primo pieno con «Presa in carico», batte entrando in vista), «Vai al dettaglio». Tasto «Posta e pacchi ricevuti» con la feritoia disegnata. «Servizi»: cartolina «Poste Plus» con consegne, «Salva e gestisci i tuoi indirizzi, personalizza le tue spedizioni.», «Gestisci le preferenze». Toccando «Traccia spedizione» una linea di scansione #0047BB passa sul codice (0,6 s).

## 6. Controllo regole e contrasti
- Giallo solo #EEDC00 al 100 %; il contorno bianco degli adesivi separa le luci dei 3D dal campo. Mai giallo su blu: sul #0047BB solo il bianco; in Premium niente giallo sotto la fascia; l'unica creatività giallo-su-blu è payWin (image 50); la Notte è giallo su nero, dichiarata. #03338F assente. Saluto 16/24 senza punto.
- Contenuti di content.json. IPOTESI: Accedi, Registrati, scorciatoie senza login, pausa, IT, data di sistema, etichette e microcopy Junior, saldo Green, data del consulente, segni e date dei movimenti, icone fuori dalla A1, rimappatura del foglietto. DA PRODURRE: carta Green, pittogramma PT. Omessi: segnaposto del Patrimonio, Tab/Tab.
- Mondo Poste ad album (griglia) in quattro Home, elenco solo nella Zoom.
- Contrasti: inchiostro/giallo 12,10 · blu/giallo 5,68 (≥ 24 o bold ≥ 18,66) · blu/bianco 8,02 · #5D5E61/bianco 6,48 · #46474A/giallo 6,58 · bianco/navy 13,56 · #D9D9D9/navy 9,61 · bianco/#006D36 6,48 · #006D36/#EFF9EC 6,00 · giallo/nero 14,87 · #D9D9D9/#1C1B1F 12,14. Carta bianca sul giallo 1,41: ciò che si preme ha contorno e labbro (12,10). Tocco ≥ 44 (striscia 77×72, Zoom ≥ 56); annulli, onde e codici a barre aria-hidden.

## 7. Punti aperti
1. Rischio «museo della posta»: un francobollo grande per schermata, più album e striscia. Da verificare nelle sei Home affiancate.
2. I francobolli non portano «ITALIA», valore postale né effigie: validazione di Filatelia e legale.
3. Labbro d'inchiostro e neo-brutalismo: prova a scala 1 sul giallo.
4. Adesivo fustellato: provare su un PNG che Figma calcoli le otto ombre sull'alfa.
5. «Operazioni» a 12/16 occupa 63 dei 71 pt della voce: in inglese o col testo grande, sole icone e Large Content Viewer.
6. L'annullo come ricompensa nella Junior va testato con ragazzi 10–17 anni e con i genitori.
