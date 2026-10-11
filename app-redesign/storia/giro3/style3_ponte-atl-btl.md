# Stile 7 — «In affissione» · Ponte ATL/BTL

**Tagline:** *l'app parla con la voce della campagna: maiuscole leggere, firma gialla, persone vere.*

Fonti: `research_atl-btl.md` (F1–F19). Contenuti: `../v2/content.json`, citati parola per parola. Dove una frase compare in maiuscolo, cambia solo la resa (`textCase: UPPER`), non la stringa.

## 0. Due angoli, tre sguardi, una scelta

**Gli angoli.**
- **A — l'app come una CAMPAGNA.** La Home è un annuncio: maiuscolo Light, packshot 3D, claim in grassetto, firma col box giallo, barra dei settori, legale. Il pre-login è il cartello di uno spot.
- **B — l'app come l'UFFICIO POSTALE.** Fascia Polis, numero dello sportello, schermo del totem, ticket.

**I tre sguardi.**
- **Direttore Comunicazione.** Su A riconosce la *sua* stampa: carattere dell'Annual Report (F1), chiusura e claim. Però l'ATL mette il giallo *su nero*, quindi nella versione Poste va invertito: campo giallo e maiuscolo blu, come la Guida BTL (F2). B lo rassicura, ma rischia la «sala d'attesa».
- **Direttore creativo.** A è l'idea: il cartello «Storie italiane» col corsivo a mano è il segno più riconoscibile della comunicazione 2025–26 (F10). B è povero d'immagine, e il ticket appartiene agli stili postali.
- **UX e accessibilità.** Il maiuscolo Light regge solo da 28 px in su e mai sugli importi piccoli. Il corsivo non deve portare informazione da solo. Il legale va a 12/16, non ai corpi della stampa. Il rischio vero è il «volantino». B porta invece un wayfinding già noto a chi va allo sportello.

**Scelta (fusione): la campagna fa la voce, l'ufficio fa l'orientamento.**
- La gerarchia viene dall'ATL.
- Le superfici toccabili vengono dal BTL: lo schermo del totem.
- La navigazione è la barra dei settori.

Tre regole contro il volantino: **un** titolo maiuscolo per schermata, **un** packshot, corpo sempre in tondo.

## 1. Grande idea

Ogni schermata si chiude come un annuncio di Poste. **In alto il titolo** in maiuscolo leggero, **al centro l'oggetto** (packshot 3D o persona vera), **in basso la firma**. I numeri dell'utente prendono il posto dello slogan: il patrimonio è impaginato come «NON È SOLO UN'APP». La distanza da app e sito (Inter) non sta nel genere del carattere ma nel suo **uso pubblicitario** (interpretazione 1 della ricerca): maiuscolo, Light, interlinea stretta, grassetto solo sul claim.

## 2. Sistema

### Palette
Tutti i colori sono pieni, senza trasparenze.

- **Colori di marca.**
  - Campo: `#EEDC00`.
  - Blu d'azione e dei titoli: `#0047BB`.
  - Inchiostro: `#1A1C1E`.
  - Carta: `#FFFFFF`.
- **Colori di servizio.**
  - Filetto `#D9D9D4`, su carta: è decorativo e non porta contrasto.
  - Legale `#5C5F63`, su carta.
  - Positivo `#036335`.
  - Premium: navy `#002E5D`.
  - Nero-stampa `#12141E`, misurato sul fondo del key visual App P. Esiste solo nel tema «Stampa notte» della Personalizzata.
- **Gradiente**: nessuno.
- `#03338F`: mai.

### Tipografia
È l'unica eccezione alla regola «solo Inter».

- **Helvetica Neue** (F1, identificato; font locale macOS). Il **sostituto dichiarato** è **Archivo** (Google Fonts). Nome dei livelli: `Titolo · Helvetica Neue 45 Light [sost. Archivo Light]`.
- **Corsivo manoscritto**: non identificato (F10). Segnaposto **Nothing You Could Do** (Google Fonts); il lettering definitivo è **DA PRODURRE**.

| Ruolo | Taglio | Corpo/interlinea | Tracking | Colore su giallo |
|---|---|---|---|---|
| Affissione XL (pre-login, esito) | 75 Bold MAIUSC | 44/44 | −1 % | `#0047BB` |
| Affissione L (titolo di schermata) | 45 Light MAIUSC | 40/40 | −1 % | `#0047BB` |
| Affissione M (sezione principale) | 45 Light MAIUSC | 28/30 | 0 | `#0047BB` |
| Importo eroico | 45 Light, cifre tabulari | 64/64 (decimali ed € 28/28 in apice) | −2 % | `#0047BB` |
| Importo di cella | 75 Bold | 20/24 | 0 | `#1A1C1E` |
| Occhiello / settore | 65 Medium MAIUSC | 13/16 | +6 % | `#1A1C1E` |
| Corpo | 55 Roman | 16/24 | 0 | `#1A1C1E` |
| Claim / link | 75 Bold | 16/24 | 0 | `#0047BB` |
| Etichetta | 55 Roman | 13/16 | 0 | `#1A1C1E` |
| Tab | 65 Medium | 12/16 | 0 | `#1A1C1E` |
| Legale | 55 Roman | 12/16 | 0 | `#5C5F63` su carta |
| Corsivo firmato | Nothing You Could Do | 40–44 | 0 | `#0047BB` |

Vincoli d'uso:
- Il Light solo da 28 px in su.
- Il corsivo solo come seconda metà di una frase già leggibile in maiuscolo; l'etichetta di accessibilità porta la frase intera.

### Griglia e forme
- **Griglia**: margini 16, **6 colonne da 53,3 con canale 10** (370 utili); passo verticale 8. I titoli in affissione stanno tutti sul filo sinistro x 16, come nella stampa.
- **Raggio 0** per i segni ATL: firma, cartiglio, filetti, foto.
- **Raggio 16** per lo **schermo del totem**, la superficie toccabile.
- **Raggio 999** per la CTA a pillola del kit.
- Niente ombre, salvo l'ombra di contatto del packshot: ellisse `#1A1C1E` al 16 %, sfocatura 12, sotto l'oggetto.

### Dispositivi firma (tutti vettoriali)
1. **FIRMA.** Logo Poste Italiane blu dentro un rettangolo `#EEDC00` a raggio 0, con proporzione 4,9:1 come nella stampa (per esempio 118×24, logo 96×12 centrato).
   - Sul campo giallo la firma *è* il campo: il logo sta nudo.
   - Su carta, sul nero-stampa e sulle foto compare il box.
   - Non va mai sul navy (la Premium ha la fascia sopra).
2. **TITOLO IN AFFISSIONE.** Un solo testo maiuscolo per schermata, a bandiera sinistra, con gli a capo decisi a mano.
3. **CORSIVO FIRMATO.** È il cartello «Storie italiane»: il maiuscolo porta la prima metà della frase, il corsivo la seconda, con una sottolineatura a mano.
   - La sottolineatura è un tracciato 2 px `#0047BB`, largo quanto il corsivo + 24, con un'onda leggera.
   - Solo in tre punti: pre-login, esito e Personalizzata.
4. **BARRA DEI SETTORI.** La barra degli otto settori della stampa diventa la griglia del **mondo Poste** e la struttura della **tab bar**.
   - Cella: filetto verticale 2 px `#0047BB` a sinistra, a tutta altezza.
   - Rientro 12, occhiello MAIUSC 13/16, importo 20/24 Bold, etichetta 13/16.
   - Nessuna icona: il settore si riconosce dalla parola, come nella stampa. È anche la razionalizzazione delle icone chiesta dal deck.
5. **CARTIGLIO.** È il «**12.000** UFFICI POSTALI» di Delivery Business (F13).
   - Rettangolo a raggio 0, padding 4/8, alto 24.
   - Testo 13/16 MAIUSC Medium; un eventuale numero in Bold.
   - Carta su giallo (inchiostro sopra) oppure giallo su carta (blu sopra). Serve per gli stati e le categorie.
6. **SCHERMO DEL TOTEM.** È il Gestore delle attese (F17).
   - Pannello `#FFFFFF` a raggio 16 sul campo giallo, che raccoglie le **azioni** (operazioni).
   - Celle separate da filetti 1 px `#D9D9D4`.
   - Icona 28 `#0047BB` + etichetta 13/16.
7. **PACKSHOT.** Un solo 3D del file per schermata, in scala eroica, come l'ufficio nel palmo del key visual. Il suo posto è in basso a destra, sotto al titolo e mai dietro un importo.

**Icone**: **Material Symbols Rounded**, peso 400, riempimento 0 (1 sull'attivo), dichiarato.

### Tab bar
È la **barra dei settori**: fascia `#FFFFFF` 402×98 (64 + 34 di home indicator), con un filetto 1 px `#D9D9D4` in testa.
- **Celle.** Cinque celle da 80,4 separate da filetti verticali 1 px `#D9D9D4`: MyPoste, Operazioni, Pwallet, Mappe, Menu.
- **Cella inattiva.** Icona 24 `#1A1C1E` e etichetta 12/16 Medium, **non** in maiuscolo: «OPERAZIONI» in maiuscolo non entra in 80 px a un corpo leggibile.
- **Cella attiva.** Riempimento `#EEDC00` a tutta altezza (la firma in piccolo): icona piena e etichetta Bold, entrambe `#0047BB` (5,68:1).
- **Premium.** Attivo `#002E5D` con icona ed etichetta `#FFFFFF`.

### Testata grande → testata compatta
- **Testata grande**, sul campo: logo blu 150×19 a (16,78), campanella e aiuto 24 in bersagli 44 a x 314 e 358, «Ciao, Antonella» 16/24 Roman a (16,118).
- **Testata compatta**: frame nascosto **«testata compatta»** 402×106 (62 + 44), fondo `#FFFFFF`, filetto 1 px `#D9D9D4` sul bordo inferiore. Dentro: FIRMA 118×24 a (16,72), le stesse icone a destra, oppure il titolo di schermata 17/22 Medium centrato con «indietro».
- **Comportamento**: compare quando la testata grande ha superato y 150, con molla *snappy* in 0,3 s (opacità 0→1, y −8→0).
- **Varianti**:
  - Premium: fascia `#EEDC00` con logo premium blu, affiancata al navy.
  - «Stampa notte»: fondo `#12141E` con FIRMA gialla, come la stampa.

## 3. Movimento

Si usano molle iOS (Figma: massa 1).

| Nome | Uso | Durata / rimbalzo | Parametri |
|---|---|---|---|
| *smooth* | ingressi e transizioni | 0,5 s · 0 | rigidità 158, smorzamento 25 |
| *snappy* | risposte, testata, tab | 0,35 s · 0,15 | 322 / 30,5 |
| *piccola* | cartiglio, icona d'esito | 0,3 s · 0,2 | 439 / 33,5 |

- **Scroll**: cubic-bezier(0.16, 1, 0.3, 1) su 1,4 s, con rimbalzo elastico in cima di 24 px (*smooth*).
- **Caroselli**: aggancio *snappy*.
- **Gerarchia d'ingresso della Home.**
  - Il titolo sale riga per riga da maschere alte quanto la riga: +100 % → 0, *smooth*, sfalsato di 50 ms, come i titoli di testa.
  - Poi il dato: dissolvenza con y +8 → 0, a +120 ms.
  - Poi il totem e le celle, a +60 ms l'una.
  - Tutto è leggibile entro 0,8 s.
- **Gesto firma, uno solo: IL CORSIVO CHE SI FIRMA.**
  - Il tracciato del corsivo (convertito in contorni, *trim path* 0 → 100 %) si scrive in **0,6 s** con cubic-bezier(0.16, 1, 0.3, 1).
  - Poi la sottolineatura si traccia da sinistra in 0,25 s.
  - Accade solo nel pre-login (t1), nell'esito e al primo ingresso della Personalizzata.
  - Con «Riduci movimento»: dissolvenza in 0,2 s.
- **Continuità.** Il packshot del pre-login (l'ufficio) resta in scena e atterra nella sua posizione in Home (*smooth*, 0,5 s). Il resto della Home sale da sotto.
- **Vietati**: rulli numerici (sono di altri stili), parallasse, loop in app.

## 4. Schermate (402×874)

### 4.1 Home · Poste (la «stampa» in positivo)
Campo `#EEDC00` a tutta pagina; lunghezza della pagina circa 1720.

- **Testata grande** e **promemoria**.
  - Occhiello: CARTIGLIO carta «PAGAMENTO RICORRENTE» a (16,158).
  - «Apple Bill» 20/24 Bold a (16,190).
  - «L’11/05 riceverai un addebito ricorrente,⏎se ancora attivo.» 16/24 a (16,218).
- **SCHERMO DEL TOTEM** 370×104 a (16,290): carosello con quattro celle 96×104, la quarta tagliata.
  - «Inquadra ⏎codice QR» con `qr_code_scanner`.
  - «Traccia ⏎spedizione» con `local_shipping`.
  - «Bonifico SEPA» con `account_balance`.
  - «Fai una donazione» con `volunteer_activism`.
- **Il manifesto** (y 424–660).
  - Occhiello «SITUAZIONE FINANZIARIA» a (16,424); «nascondi» 14/20 Medium `#0047BB` con `visibility_off` 20, a filo di x 386 in un bersaglio 44.
  - «Patrimonio» 16/24 Medium a (16,452).
  - **«87.867»** 64/64 Light `#0047BB`, con «,22 €» 28 in apice, a (16,480).
  - «Valore totale» 16/24 a (16,552).
  - **«Scopri di più»** 16/24 Bold `#0047BB` con `arrow_forward` 20: è il claim in grassetto.
  - PACKSHOT `ufficio` 136×136 a (250,520).
- **«IL MONDO POSTE»** in Affissione M a (16,684).
  - BARRA DEI SETTORI su 2 colonne da 180 e 3 righe da 88 (canale 10, passo 96, y 728–1016):
    - «CONTI» · «62.167,22 €» · «Saldo disponibile»;
    - «CARTE» · «867,22 €» · «Saldo disponibile»;
    - «TELEFONIA» · «2 Linee fibra»;
    - «LIBRETTI» · «889,90 €» · «Saldo disponibile»;
    - «POSTA E PACCHI» · «PostePlus»;
    - «RISPARMIO» · «5288,20 €» · «Saldo disponibile».
  - Ogni cella 180×88 è toccabile per intero.
  - «mostra altro» 14/20 Medium `#0047BB` a (16,1024), bersaglio 44.
- **Mini-affissione** (1084–1284): carta `#FFFFFF` 370×200 a raggio 0.
  - «HAI ANCORA MOLTO⏎DA SCOPRIRE» 28/30 Light `#0047BB` a (16,16).
  - «Tutto il mondo Poste» 16 Bold `#0047BB` a (16,100).
  - FIRMA 118×24 a (16,160).
  - `bustaBlu` 120×120 a (234,64).
- **Promo, come un carosello social** (1308–1668). Due card 300 di larghezza, passo 310.
  - Immagine 300×300 a raggio 0: `payWin` e `consegne`, creatività ammesse col giallo su blu.
  - Sotto, una fascia carta con:
    - titolo 16/20 Bold: «Postepay Pay&Win» / «Personalizza le consegne»;
    - testo 14/20: «Paga con la tua carta Postepay Evolution, Debit o Digital e prova a vincere» / «Non è magia, è Poste Plus. Personalizza le consegne, come vuoi tu.»;
    - link Bold `#0047BB`: «Scopri Pay&Win» / «Scopri di più»;
    - legale «Messaggio pubblicitario con finalità promozionale» 12/16 `#5C5F63`.
- **Tab bar** su «MyPoste».
- **Demo.** Apertura con la gerarchia d'ingresso. Flick verso l'alto a 1,2 s (dito 0,35 s): scroll decelerato, con la testata compatta a y 150. Swipe del carosello promo a 3,5 s. Rimbalzo in cima a 5 s.

### 4.2 Home · Personalizzata — scelta mostrata: tema «Stampa notte» (inversione DICHIARATA)
È la creatività App P ricostruita, su campo `#12141E`.
- Saluto 16/24 `#FFFFFF`.
- **Cartello del titolo** giallo (`#EEDC00` su `#12141E`, 12,99:1). È il banner esistente promosso a titolo: «HAI ANCORA MOLTO» 40/40 Light a (16,150), seguito dal **corsivo che si firma** «da scoprire» 44 a (120,236). Sotto, «Tutto il mondo Poste» 16 Bold `#FFFFFF`.
- Totem bianco, con i testi in inchiostro.
- **Importo** «87.867» 64 Light `#FFFFFF` con «,22 €», accompagnato da «Patrimonio», «Valore totale» e «Scopri di più».
- **Barra dei settori identica alla stampa**:
  - filetti **gialli** da 2 px;
  - occhielli MAIUSC gialli;
  - importi `#FFFFFF`;
  - stesse 6 celle della versione Poste.
- **CTA** a pillola `#EEDC00` con testo `#1A1C1E` (12,1:1). Il blu `#0047BB` sul nero non raggiunge 3:1.
- **Packshot**: `ufficio` 220×220 con luce calda. La foto «mano» del key visual è **DA PRODURRE**.
- **Testate**: la testata compatta è `#12141E` con la FIRMA gialla, cioè la chiusura della stampa. La tab bar resta chiara.
- **Scelte dell'utente** (IPOTESI: Menu › Aspetto): Campo · Stampa notte · Foto (`famiglia` a tutto campo con fascia `#12141E` sotto il titolo).
- **Demo**: primo ingresso con il corsivo che si firma, poi flick e scroll.

### 4.3 Home · Premium (pagina stampa sul navy)
- Fascia `#EEDC00` 0–118 con logo **poste premium blu** 132×28 a (16,76), affiancata e non sovrapposta. Sotto, `#002E5D` fino alla tab bar.
- «Ciao, Antonella» 16/24 `#FFFFFF` a (16,134).
- **Titolo**: «L’INTERESSE⏎PIÙ ALTO⏎SIETE VOI» 36/36 Light `#FFFFFF` a (16,170). Dal sito, dichiarato in `content.json`.
- **Consulente in primo piano** (282–430).
  - Occhiello «PROMEMORIA» 13/16 `#FFFFFF` con `notifications_active`.
  - «Hai un appuntamento prenotato con il tuo consulente il giorno 5 luglio 2026» 16/24 `#FFFFFF`.
  - «MARIA CRISTINA BIANCHI» 13/16 Medium.
  - «Gestisci»: pillola `#FFFFFF` con testo `#002E5D` (13,56:1).
- **Patrimonio**: «SITUAZIONE FINANZIARIA» · «nascondi» · «Patrimonio» · **«284.867»** 64 Light `#FFFFFF` con «,22 €» · «Valore totale» · «Scopri di più» Bold.
- «Operazioni» nel totem, con «Inquadra codice QR», «Traccia spedizione», «Bonifico SEPA».
- **BARRA DEI SETTORI** con filetti `#FFFFFF`, in ordine finanziario:
  - Conti «262.167,22 €»;
  - Risparmio «5288,20 €»;
  - Libretti «889,90 €»;
  - Carte «867,22 €»;
  - Telefonia «2 Linee fibra»;
  - Posta e pacchi «PostePlus».
- «Potrebbe interessarti» + card `consegne` + legale.
- Zero giallo sul navy. Nessun packshot: il lusso è il vuoto.

### 4.4 Home · Junior (il cartello della scuola)
La voce è quella del film App P: **Bold** MAIUSC invece del Light. Campo giallo.
- «Ciao, Gianluca».
- **«CARTE POSTEPAY»** 40/40 Bold `#0047BB`.
- PACKSHOT: carta **Postepay Green** (SEGNAPOSTO vettoriale) 300×190, inclinata di −6° (statica), a (51,236).
- **«1.676,23€»** 64 Light `#0047BB` + «saldo disponibile» (IPOTESI: saldo della Green).
- Totem: «Inquadra codice QR», «Bonifico SEPA», «Traccia spedizione», «Fai una donazione».
- Promemoria: CARTIGLIO «PAGAMENTO RICORRENTE», «Netflix», «L’11/05 riceverai un addebito ricorrente, se ancora attivo.».
- **«IL MONDO POSTE»**: barra 2×2 con
  - «POSTA E PACCHI» · «PostePlus»;
  - «LIBRETTI» · «Scopri di più» (Libretto Minori);
  - «RISPARMIO» · «12.123,88€» · «totale buoni»;
  - la quarta cella «Mostra altro».
  - **Retrocessi** dietro «Mostra altro»: Conti e Telefonia.
- «Le tue attività»: «Ufficio Postale preferito» · «Peschiera del Garda» · «Prenota ora».
- «Potrebbe interessarti»: `payDream` con «Postepay Pay&Dream» (IPOTESI legale); «Consenso digitale».
- Legale.
- Livelli nuovi con prefisso «IPOTESI · ».

### 4.5 Home · Zoom accessibile (Dimensione testo 200 %)
- Corpo 32/40, occhielli 26/32 MAIUSC Medium.
- Titoli in **Roman**, mai Light: «IL MONDO POSTE» 40/44.
- Importi 48/52 Medium.
- Il mondo Poste diventa un **elenco a tutta larghezza**: righe 370 × ≥ 120, filetto 4 px `#0047BB`, occhiello, importo 36 Bold, etichetta 26. Ordine: Conti, Carte, Telefonia, Libretti, Posta e pacchi, Risparmio.
- Totem in verticale, con righe da 72: icona 32 ed etichetta 32 su una riga.
- Bersagli ≥ 56.
- Tab bar solo con icone 32, etichette nel Large Content Viewer di iOS.
- Niente packshot, niente corsivo.

### 4.6 Pre-login (lo spot)
- **t0 (0–0,8 s) · cartello di testa.**
  - Campo giallo; «BENVENUTO IN» 13/16 Medium +12 % `#0047BB` centrato a y 380.
  - **«POSTE ITALIANE»** 44/44 Bold centrato a y 404. È il «POSTE ITALIANE / PRESENTA» dei film, con parole del file.
- **t1 (0,8–2,4 s) · il key visual si compone.**
  - Il cartello sale e svanisce (*smooth*).
  - Il titolo entra per maschere: «NON È SOLO⏎UN’APP, È AVERE⏎UN UFFICIO⏎POSTALE» 40/40 Light `#0047BB` a (16,150).
  - Poi **il corsivo si firma**: «sempre con te» 44 a (132,318), con la sottolineatura. La frase è quella verificata della pagina ufficiale dell'app, ed è **la stessa headline della stampa App P**.
  - Il PACKSHOT `ufficio` 260×260 atterra a (124,388) con molla *piccola* (rimbalzo 0,1).
- **t2 (da 2,4 s) · fermo con ambiente.**
  - In alto a destra: «IT» e **pausa** «Metti in pausa l'animazione» (IPOTESI), bersagli 48.
  - In fondo: **«Accedi»** pillola `#0047BB` 370×56 a (16,694), testo `#FFFFFF` 17 Bold (8,02:1).
  - Totem 370×88 a (16,594) con «Inquadra⏎QR Code», «Cerca ufficio e prenota», «Bonifico⏎SEPA».
  - Link «Il tuo Pwallet» Bold a (16,766).
  - FIRMA nuda (logo blu 96×12) a (16,818).
- **Ambiente (un livello).** La luce delle vetrine dell'ufficio 3D si accende e si spegne in **12 s** (opacità di un piano di luce disegnato, 100 → 70 %). Il packshot deriva di ±4 px in 8 s. Niente si muove sotto il titolo.
- **Varianti a scelta**: Campo · Stampa notte (`#12141E`, titolo e corsivo gialli, CTA gialla) · Foto (`famiglia` a tutto campo con fascia `#12141E` 100 % sotto il titolo).
- **Riduci movimento**: solo dissolvenze, ambiente fermo.
- **Transizione Accedi → Home**: il packshot resta in scena e scende in (250,520), mentre la Home sale.

### 4.7 Patrimonio (22:7918)
- Campo giallo; testata con «Patrimonio» in **Affissione L** a (16,118).
- «Di» + «Giada Ferrarin» ▾ 16/24 Bold.
- **«100.000»** 64 Light + «,00 €», «Valore totale», toggle «Mostra dettagli».
- **Ciambella → barra dei settori proporzionale**: 370×40, segmenti a raggio 0 separati da filetti 2 px `#1A1C1E`, contorno 1 px `#1A1C1E` (3:1 grafico garantito dal filetto).
  - Liquidità 30 % `#0047BB`;
  - Risparmio 10 % `#FFFFFF`;
  - Investimenti 35 % `#1A1C1E`;
  - Previdenza 25 % tratteggio 45° `#1A1C1E` su `#FFFFFF`.
- Sotto, quattro sezioni a occhiello MAIUSC con percentuale 28 Light e totale:
  - «Liquidità» «30.000,00 €» → Conti BancoPosta / Carte Postepay / Libretti;
  - «Risparmio» «10.000,00 €» → Supersmart / Portafoglio Buoni;
  - «Investimenti» «35.000,00 €» → Fondi / Gestioni Patrimoniali / Titoli / Polizze vita;
  - «Previdenza» «25.000,00 €» → Polizze previdenza.
  - Ogni sezione è in un totem bianco con righe da 56.
- «Operazioni in corso» + testo.
  - «Linea investimento C» «-5.000,00 €», CARTIGLIO «IN FASE DI VENDITA».
  - «Linea investimento B» «2.500,00 €» `#036335`, CARTIGLIO «IN FASE DI ACQUISTO».
- «Aggiornato il 12 mag 2024 alle 12:00» 13/16. Il blocco segnaposto è omesso.
- **Demo**: la barra si riempie per segmenti da sinistra (*smooth*, sfalsati di 60 ms); tap su «Mostra dettagli».

### 4.8 Carte Postepay (163:30197)
- Campo giallo, titolo «CARTE POSTEPAY» 40 Light.
- **Packshot**: carta Postepay Evolution vettoriale 320×202 a raggio 16, con la gialla che si intravede a destra; swipe con aggancio.
- «****1234», «Saldo disponibile», **«2.000»** 64 Light + «,00 €».
- Pillole «Gestisci» (piena) e «Dettagli» (contorno 2 px `#0047BB`).
- Totem «Operazioni»: «Ricarica Postepay», «Bollette e pagamenti», «Ricarica telefonica», «Bonifico SEPA».
- «Ultimi movimenti» + `search` «Cerca», su carta bianca con righe da 64:
  - «18 gen» «Ricarica Postepay da carta» «+100,00 €» `#036335`;
  - «15 gen» «Amazon Marketplace» «−39,90 €»;
  - «12 gen» «Cashback del mese accreditato» «+5,20 €»;
  - «30 dic» «Ricarica telefonica» «−20,00 €».
  - Segni e ordine sono IPOTESI dalle sostituzioni.

### 4.9 Operazione eseguita (2539:5373) — il cartello di coda
- Campo giallo.
- **«OPERAZIONE⏎ESEGUITA»** 44/44 Bold `#0047BB` a (16,190); il **corsivo si firma**: «con successo» 44 a (120,286).
- `check_circle` 32 con molla *piccola*.
- «La ricevuta del pagamento è disponibile⏎anche in Bacheca.» 16/24 a (16,352).
- PACKSHOT `bustaBlu` 200×200 a (186,420).
- Totem 370×112 a (16,628) con «Scarica ricevuta» (`download`) e «Condividi ricevuta» (`share`).
- **«Torna alla home»** pillola `#0047BB` a (16,760).
- FIRMA nuda a (16,832).
- **Demo**: tap su «Paga» nel riepilogo, poi il maiuscolo per maschere (0,45 s), poi il corsivo (0,6 s), poi la busta (*piccola*); tutto leggibile a 1,3 s.

### 4.10 Posta e pacchi (22:10818)
- Campo giallo, «POSTA E PACCHI» 40 Light.
- **Foto** `donnaPacchi` 370×220 a raggio 0, con CARTIGLIO giallo su foto: «PACCO».
- Totem «Operazioni veloci»: «Spedisci posta», «Traccia spedizione», «Spedisci pacco».
- «Spedizioni in corso»: carta bianca con «Pacco» · «Amazon EU» · «AA1234567899» (13/16 cifre tabulari) · CARTIGLIO «PRESA IN CARICO» · «Vai al dettaglio». Switch omesso.
- «Posta e pacchi ricevuti» →.
- «Servizi»: «Poste Plus» · «Salva e gestisci i tuoi indirizzi, personalizza le tue spedizioni.» · «Gestisci le preferenze».

## 5. Controllo regole e contrasti

| Coppia | Rapporto | Uso |
|---|---|---|
| `#0047BB` su `#EEDC00` | 5,68 | titoli, importi, link Bold ≥ 16, tab attiva Bold 12 |
| `#1A1C1E` su `#EEDC00` | 12,1 | corpo, occhielli, celle |
| `#FFFFFF` su `#0047BB` | 8,02 | CTA |
| `#1A1C1E` su `#FFFFFF` | 17,09 | totem, promo |
| `#5C5F63` su `#FFFFFF` | 6,42 | legale 12/16 |
| `#036335` su `#FFFFFF` | 7,39 | importi positivi |
| `#FFFFFF` su `#002E5D` | 13,56 | Premium |
| `#EEDC00` su `#12141E` | 12,99 | solo «Stampa notte», dichiarato |
| `#1A1C1E` su `#EEDC00` (CTA notte) | 12,1 | |

- Giallo solo `#EEDC00` pieno; niente paglierino né gradienti.
- Mai giallo su blu; il nero-stampa non è blu, ed è comunque confinato alla Personalizzata dichiarata.
- Saluto piccolo, senza puntino.
- Contenuti invariati: le frasi maiuscole sono solo `textCase`.
- Tab a 5 voci.
- Bersagli ≥ 44 (≥ 56 in Zoom).
- Pausa sull'ambiente, «Riduci movimento» previsto.
- Light mai sotto i 28 px.
- Il corsivo non porta mai da solo informazione; l'etichetta di accessibilità contiene la frase intera.

## 6. Distinzione dagli altri sei stili

- **Cosa manca, rispetto agli altri:**
  - francobolli e annulli;
  - il cartello svizzero;
  - la testata di giornale;
  - i tasti a scatto;
  - il vetro;
  - il bento.
- **Cosa ha solo questo stile:**
  - un carattere diverso da Inter;
  - il maiuscolo Light;
  - il corsivo;
  - la chiusura con la firma.

## 7. Punti aperti
1. **Helvetica Neue** è font locale: serve la licenza desktop e web per l'app (Monotype) oppure si adotta Archivo. Da verificare in Figma le cifre tabulari di Archivo.
2. Il **corsivo**: il lettering originale delle «Storie italiane» va chiesto a SuperHumans. Nothing You Could Do è un segnaposto.
3. Il claim **«Tutto quello di cui hai bisogno»** è ATL verificato (F9, F11) ma non è in `content.json`: usarlo in app va autorizzato.
4. Premium: la data dell'appuntamento (5 luglio 2026) è passata e va spostata (IPOTESI).
5. La foto «mano con ufficio» per la Personalizzata è **DA PRODURRE**, oppure si ottiene in licenza dal key visual.
6. Il maiuscolo Light blu su giallo non esiste nell'ATL, che lo usa giallo su nero: è l'inversione che rende la campagna compatibile con la regola del campo. Va fatta vedere al Direttore accanto alla stampa originale.
