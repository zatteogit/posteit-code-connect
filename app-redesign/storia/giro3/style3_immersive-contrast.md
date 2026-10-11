# Finestra — Immersive & High-Contrast, giro 3

**Tagline: lo schermo è una busta gialla, e dalla finestra si vede la tua vita in grande.**

Deck, trend 2 (Revolut, Prime Video, Roblox; Netflix, Disney+). Supera `../v2/style_immersive-contrast.json`, dove
c'erano l'hero al 30 %, la card bianca e il carosello di locandine: era l'impianto comune ricolorato.

## 0. Angoli valutati e scelta

| | A · il trend all'estremo | B · il trend fuso con l'eredità |
|---|---|---|
| idea | tutto schermo, cifra a 120 px, binari di locandine alla Prime Video, buio di default | **la busta a finestra**: il giallo è il fronte della busta, il contenuto si vede da **una** finestra arrotondata |
| Direttore della Comunicazione | il buio di default è «Netflix, non Poste» → no | il giallo è il fronte della busta, il blu scrive l'indirizzo: la posta si riconosce a colpo d'occhio → sì |
| direttore creativo | forte, ma è la grammatica di tutte le app di streaming | un solo segno che fa da contenitore, da transizione e da testata: è proprietario |
| UX / Figma | binari orizzontali: poco adatti ai saldi | la finestra è una card con bordi chiari; la cifra grande aiuta chi ha più di 45 anni (ricerca M3E) |

**Scelta: B con la scala di A.** Dalla A prendo il campo pieno, la cifra eroica e le foto al vivo; dalla B la finestra,
che resta l'**unica cornice** del sistema, e la **patta** della busta come forma della testata compatta. Il buio esiste
solo come scelta dell'utente, nella Personalizzata.

## 1. Grande idea

- **Idea.** Ogni schermata è il fronte di una busta gialla, `#EEDC00` al 100 % da bordo a bordo. Sopra, scritto in
  blu come un indirizzo, c'è il **dato che conta**, in scala eroica (96 px). Tutto il resto si vede **attraverso
  finestre**: rettangoli bianchi o fotografici con raggio 28, senza bordo e senza ombra. L'immersione nasce dal giallo
  pieno e dalla scala, non dal buio.
- **Perché è Poste.** Il blu sta sopra il giallo come nel logo. La busta a finestra è l'oggetto postale più comune
  d'Italia (bollette, estratti conto). Il 3D del file (`ufficio`, `bolletta`, `bustaBlu`) esce dalle finestre come un
  pacco che non ci sta in una cassetta.
- **Perché è estroso.** La composizione è da manifesto, non da lista. Le sei Home affiancate si riconoscono per il
  numero enorme e per le finestre. La transizione firma (la finestra che si spalanca) è la stessa forma che fa da
  contenitore: non c'è un effetto aggiunto.

## 2. Sistema

### Palette e ruoli

| colore | ruolo | dove non va |
|---|---|---|
| `#EEDC00` | fronte della busta: campo di ogni schermata Poste e Junior, testata compatta, fondo finestra dell'app (niente lampi) | mai su blu, mai sotto vetro, mai in tinte chiare |
| `#FAE700 → #EEDC00 → #E4CF0C` | **occhio di bue**: gradiente radiale, raggio 560, stop 0 / 0,5 / 1, opacità 100 %. Solo nel pre-login e nell'esito, come luce del palco | mai nella Home, mai dietro un importo |
| `#0047BB` | l'indirizzo: la cifra eroica, i titoli ≥ 24 px, le CTA a pillola, le icone | testo < 24 px sul giallo (sul bianco va bene) |
| `#1A1C1E` | testo corrente, titoli di sezione, tab bar a pillola | — |
| `#FFFFFF` | interno delle finestre | — |
| `#5D5E61` | secondario **solo sul bianco** (6,48:1) | sul giallo |
| `#036335` | importi in entrata | — |
| `#002E5D` + gradiente `#013080 → #24598F` | campo della Premium | — |
| `#000000` / `#1C1C1E` | campo e finestre del tema Notte, **solo nella Personalizzata** | — |

**Regola d'area**: in ogni schermata Poste il giallo occupa più del 50 % dello schermo e il blu pieno non supera il 5 %.
Non esistono blocchi blu pieni, solo le CTA.

### Tipografia (Inter, cifre tabulari `tnum` su tutti gli importi)

| livello | misura | uso |
|---|---|---|
| Cifra eroica | 96/88, 800, −6 % | l'intero dell'importo protagonista (`87.867`) |
| Cifra eroica, decimali | 28/28, 700, allineati in alto come sul cartellino del prezzo | `,22 €` |
| Display | 48/48, 800, −4 % | «Poste Italiane» del pre-login, titolo dell'esito |
| Titolo di sezione | 32/36, 700, −3 % | «Operazioni», «Il mondo Poste», a sinistra come su un manifesto |
| Importo in finestra | 32/36, 800, −4 % (decimali 16/20 700) | tessere del mondo |
| Titolo in finestra | 24/28, 700, −1,5 % | «Apple Bill», titoli delle promo |
| Corpo | 16/24, 400 · forte 16/24, 600 | testo, saluto «Ciao, Antonella» (16/24 regular, senza punto) |
| Didascalia | 13/16, 600, +1 % | «Saldo disponibile», «Valore totale», chip |
| Nota legale | 12/16, 400 | disclaimer |

### Griglia

- 402 di larghezza; margini 20; 4 colonne da 83, gutter 10; ritmo verticale 8.
- Le finestre stanno sulla griglia (362 intere, 176 mezze); le foto possono andare al vivo (402).
- Tra una sezione e l'altra 32; fra il titolo di sezione e il contenuto 16.

### Forme e superfici

- **Finestra**: rettangolo con raggio 28 (smussatura angoli iOS 60 %), riempimento `#FFFFFF` o immagine, niente bordo
  e niente ombra. Padding 20 per le finestre intere e 16 per le mezze.
- **Patta**: la V della busta, profonda 14, con vertice al centro. Sta sul lato inferiore della testata compatta e
  proietta un'ombra `0 4 12` di `#1A1C1E` al 12 % sul contenuto che le scorre sotto.
- **Pillola CTA**: altezza 56 (48 dentro le finestre), raggio 999, `#0047BB` con testo `#FFFFFF` 16/24 600.
- **Chip**: altezza 28, raggio 14, contorno 1,5 `#1A1C1E`, testo 13/16 600. Mai chip gialli.
- **3D in uscita**: gli oggetti del file stanno a 150–220 px e sporgono di 30–50 px dal bordo superiore o destro della
  finestra (maschera solo in basso). Senza ombra portata: l'oggetto ha già la sua.

### Icone

- **Material Symbols Rounded**, FILL 0, peso 600 (pieno solo la voce attiva della tab bar), griglia ottica 24.
- Misure: 24 in tab bar e testata, 32 nelle finestre delle operazioni.
- Colori: `#0047BB` su bianco e sul giallo (contrasto grafico 5,68:1), `#FFFFFF` sulla pillola scura.
- Nomi: `qr_code_scanner`, `local_shipping`, `euro`, `volunteer_activism`, `account_balance`, `credit_card`,
  `savings`, `menu_book`, `router`, `package_2`, `notifications`, `search`, `help`, `visibility_off`, `arrow_forward`.

### Tab bar

- **Pillola d'inchiostro** `#1A1C1E`, 370×64, raggio 32, a 16 dal bordo e sopra l'area sicura (y 776).
- Cinque voci da 74: MyPoste, Operazioni, Pwallet, Mappe, Menu. Icona 24 `#FFFFFF`, etichetta 11/13 600 `#FFFFFF`.
- La voce attiva è una capsula `#FFFFFF` 66×52 con icona piena `#1A1C1E`.
- È l'unico «nero» del tema chiaro: è il contrasto alto del trend, senza blocchi scuri sul giallo.
- Sotto l'ultimo contenuto resta uno spazio di 120.

### Testata compatta (frame nascosto «testata compatta», 402 × 120, `visible=false`)

- Status bar 62, poi una fascia di 44 `#EEDC00` e la **patta** di 14.
- Dentro: logo Poste Italiane blu alto 18 (x 20); icone `notifications`, `search`, `help` 24 `#0047BB` in aree di 44
  (x 270 / 314 / 358).
- Compare quando la cifra eroica esce dallo schermo (scroll > 230): scende da −120 a 0 con molla 0,3/0.
- In Premium la fascia è gialla col logo «poste premium» blu, **con il bordo dritto** perché la patta non sporga sul
  navy.

### Dispositivi firma (tutti vettoriali)

1. **Finestra**: il contenitore unico.
2. **Patta**: la testata compatta.
3. **Cifra eroica**: un solo numero per schermata a 96.
4. **Occhio di bue**: la luce satura del palco, solo nel pre-login e nell'esito.

## 3. Movimento

**Firma: la finestra si spalanca.** L'elemento toccato è una finestra, e si allarga fino a diventare la schermata
successiva: il raggio passa da 28 a 0 e le dimensioni vanno fino a 402×874. È sempre lo stesso gesto: Accedi → Home,
tessera → verticale, CTA → esito.

**Molle** (risposta/rimbalzo → Figma massa 1, rigidezza/smorzamento)

| nome | valori | uso |
|---|---|---|
| Spalanca | 0,55/0 → 131/22,8 | la firma |
| Liscia | 0,45/0 → 195/27,9 | ingressi e uscite |
| Testata | 0,3/0 → 439/41,9 | testata compatta |
| Scatto | 0,25/0,15 → 632/42,7 | pressione (scala 0,97) e 3D che «si posa» |
| Aggancio | 0,4/0,05 → 247/29,8 | caroselli |

- **Scroll**: `cubic-bezier(0.16, 1, 0.3, 1)` su 1,4 s. In cima c'è un rimbalzo elastico di 24 px con la molla Liscia.
- **Gerarchia d'ingresso**: titolo → dato → azioni, sfalsati di 50 ms, spostamento y +24 → 0 con opacità 0 → 1. Tutto
  leggibile entro 0,8 s.
- **Ambiente (solo pre-login)**: un livello, l'occhio di bue che si sposta. Ciclo di 12 s. Pausa in alto a destra.
- **Riduci movimento**: la finestra fa una dissolvenza incrociata di 0,25 s invece di allargarsi, e la luce resta ferma
  al centro.

**Demo in scocca** (pallino del gesto: tocco 0,15 s; flick 0,35 s poi il contenuto decelera da solo)

1. Pre-login 3 s d'ambiente → tocco su **Accedi** (scala 0,97) → Face ID simulato 0,6 s.
2. La finestra della foto si spalanca (0,55 s). Dentro, la Home: saluto a 0,30 s, cifra a 0,35 s, finestra Promemoria
   a 0,40 s, Operazioni a 0,45 s.
3. Flick verso l'alto: a scroll 230 la patta scende. Swipe a sinistra sul binario Operazioni, con aggancio sulla
   terza finestra.
4. Flick fino a «Il mondo Poste» → tocco su **Carte**: la mezza finestra si spalanca nella finestra-carta del
   verticale Carte Postepay → swipe sul carosello delle carte.
5. Tocco su **Bonifico SEPA** → stacco (il flusso è fuori perimetro) → la CTA di conferma si spalanca nell'esito.
6. Esito: l'illustrazione si posa con la molla Scatto → tocco su **Torna alla home**, la finestra si richiude.

## 4. Schermate (402 × 874; y dall'alto; status bar 0–62)

### 4.1 Home · Poste (lunghezza 2420)

- **Campo**: `#EEDC00` pieno.
- **Testata grande (62–118)**: logo Poste Italiane blu, alto 24, a x 20 y 78; tre icone blu a destra.
- **y 138**: «Ciao, Antonella» 16/24 `#1A1C1E`.
- **y 178**: «Patrimonio» 16/24 600 inchiostro.
- **y 206**: cifra eroica «87.867» + «,22 €» in `#0047BB`, larga circa 330: da verificare sul testo reale.
- **y 302**: «Valore totale» 13/16 600 inchiostro; a destra «nascondi» 16/24 600 inchiostro con `visibility_off`,
  area di tocco 44.
- **y 338**: «Scopri di più» 16/24 600 inchiostro, con `arrow_forward` blu.
- **Finestra Promemoria (y 394–530, 362×136)**: chip «Pagamento ricorrente», «Apple Bill» 24/28, «L’11/05 riceverai
  un addebito ricorrente,⏎se ancora attivo.» 16/24 su una colonna di 230. `bolletta` 150×150 esce dall'angolo in alto
  a destra (x 238, y 352).
- **«Operazioni» (y 562)**: binario di finestre 116×120, gap 8, x 20/144/268/392. La quarta si vede per 10 px, come nel
  file.
  - Contenuto di ogni finestra: icona 32 blu, etichetta 15/20 600 su due righe.
  - Voci: «Inquadra ⏎codice QR», «Traccia ⏎spedizione», «Bonifico SEPA», «Fai una donazione».
- **«Il mondo Poste» (y 766)**: griglia 2×3 di mezze finestre 176×188, gap 10, da y 818 a 1402. L'ordine è quello della
  A1:
  - Conti «62.167,22 €» · Carte «867,22 €»;
  - Telefonia: «2» 72/64 800 blu + «Linee fibra» 16/24 600 · Libretti «889,90 €»;
  - Posta e pacchi: «PostePlus» 24/28 800 blu · Risparmio «5288,20 €».
  - In ogni finestra: nome 16/24 600 con icona 24 in alto; importo 32/36 a y+96; «Saldo disponibile» 13/16
    `#5D5E61` a y+156.
- **«mostra altro»**: y 1418, centrato, 16/24 600 inchiostro.
- **Finestra banner (y 1478–1718)**: «Hai ancora molto⏎da scoprire» 32/36 800 blu sul bianco; pillola «Tutto il mondo
  Poste». `bustaBlu` 190 esce in alto a destra. **Non si usa il raster `bannerScopri`**, perché ha il giallo sul blu.
- **«Potrebbe interessarti» (y 1750)**: carosello di finestre 330×460, gap 12, con aggancio.
  1. Foto `payWin` 330×240 in alto; sotto «Postepay Pay&Win» 24/28, «Paga con la tua carta Postepay Evolution, Debit o
     Digital e prova a vincere» 16/24, pillola «Scopri Pay&Win».
  2. `consegne` · «Personalizza le consegne» · «Non è magia, è Poste Plus. Personalizza le consegne, come vuoi tu.» ·
     «Scopri di più».
- **y 2278**: «Messaggio pubblicitario con finalità promozionale» 12/16.

### 4.2 Home · Personalizzata — scelta dichiarata: «Notte · finestra Famiglia · Carte in testa»

- **Campo**: `#000000`. In alto la **fascia-busta** `#EEDC00`, 0–118, con la patta e il logo blu: il marchio resta
  giallo con il blu sopra.
- **Saluto e cifra**: saluto `#FFFFFF` 16/24; cifra eroica «87.867,22 €» `#FFFFFF` (21:1). Mai blu sul nero (2,6:1).
- **Finestra fotografica (y 360–600)**: `famiglia` al vivo nella finestra, senza testo sopra, quindi senza inversione.
- **Scelta dell'utente**: Carte sale al primo posto del mondo; le finestre sono `#1C1C1E` con importi `#FFFFFF` e
  secondari `#C0C7D0` (9,98:1).
- **CTA**: pillola `#EEDC00` con testo `#1A1C1E` (12,05:1). È giallo su nero, non su blu: ammesso.
- **Tab bar**: pillola `#FFFFFF` con icone inchiostro; voce attiva capsula `#1A1C1E` con icona bianca.
- **Pannello «Personalizza»** (dal Menu): Tema Chiaro/Notte; Finestra Foto/3D/Solo giallo; Ordine del mondo.

### 4.3 Home · Premium

- **Fascia gialla (0–118)**: bordo dritto, logo «poste premium» blu.
- **Campo**: gradiente navy `#013080 → #24598F` verticale, affiancato alla fascia e non sovrapposto.
- **y 138**: «Ciao, Antonella» `#FFFFFF`.
- **y 178–300**: «Situazione finanziaria» 16/24 600; «Patrimonio»; cifra «284.867» 84/80 800 −6 % + «,22 €» 26,
  `#FFFFFF` (≥ 7,24:1 su tutto il gradiente); «Valore totale», «nascondi», «Scopri di più». `patrimonio` (monete) 200
  esce a destra, dietro la cifra, **senza toccarla**.
- **Finestra consulente (y 340–520, bianca)**:
  - `notifications_active` 24 blu e «Promemoria» 13/16;
  - «Maria Cristina Bianchi» 24/28 700 `#1A1C1E`;
  - «Hai un appuntamento prenotato con il tuo consulente il giorno 5 luglio 2026» 16/24 (data IPOTESI da spostare);
  - pillola `#002E5D` «Gestisci»;
  - monogramma «MB» in un disco navy da 48 (dispositivo, non contenuto).
- **«Operazioni»**: tre finestre bianche 114×120 con icone `#002E5D`: «Inquadra codice QR» · «Traccia spedizione» ·
  «Bonifico SEPA».
- **«Il mondo Poste»**: mezze finestre bianche, importi `#002E5D` 32/36:
  - Conti «262.167,22 €» «Saldo disponibile» · Carte «867,22 €» «Saldo disponibile»;
  - Libretti «889,90 €» · Risparmio «5288,20 €»;
  - Telefonia «2 Linee fibra» · Posta e pacchi «PostePlus».
- **«Potrebbe interessarti»**: una finestra `consegne` con i suoi testi; poi il disclaimer.
- **Tolti**: il banner, Pay&Win e «mostra altro».
- **Tab bar**: pillola `#FFFFFF`, voce attiva capsula `#002E5D`.

### 4.4 Home · Junior (grafica «a tema»: finestre con raggio 36, 3D più grandi)

- **Campo**: `#EEDC00`. «Ciao, Gianluca».
- **Finestra-carta (y 150–470)**:
  - la carta Postepay Green (SEGNAPOSTO) 300×190 inclinata di −4° esce dalla finestra in alto;
  - sotto, «La carta che ti rende libero» 24/28 700 inchiostro (poste.it);
  - «Carte Postepay» 13/16; cifra eroica «1.676,23 €» blu 96 (saldo della Green: IPOTESI); «saldo disponibile».
- **Operazioni**: «Inquadra codice QR» · «Bonifico SEPA» · «Traccia spedizione» · «Fai una donazione».
- **Finestra**: «Pagamento ricorrente» · «Netflix» · «L’11/05 riceverai un addebito ricorrente, se ancora attivo.»
- **«Le tue attività»**: «Ufficio Postale preferito» · «Peschiera del Garda» · «Prenota ora».
- **«Il mondo Poste»** (quattro mezze finestre; «Saldo con l'occhio» = `visibility_off`):
  - Conti «12.987,89 €» «saldo disponibile»;
  - Risparmio «12.123,88 €» «totale buoni» (livello «IPOTESI · Buoni Minori»);
  - Libretti «Scopri di più» («IPOTESI · Libretto Minori»);
  - Posta e Pacchi «PostePlus».
  - Telefonia è tolta: non è in target.
- **Promo e servizio**: «Hai ancora molto da scoprire» / «Tutto il mondo Poste» / «Mostra altro»; «Potrebbe
  interessarti»: `payDream` · «Concorso» · «Postepay Pay&Dream» · «Usa la tua carta e prova a vincere fantastici
  premi.» (IPOTESI legale); finestra «Consenso digitale» · «Non perdere i vantaggi!» · «Gestisci i consensi digitali
  nelle impostazioni»; disclaimer.
- Gli importi del file senza spazio («12.987,89€») sono normalizzati con lo spazio. È una scelta tipografica
  dichiarata.

### 4.5 Home · Zoom accessibile (Dimensione testo 200 %)

- **Scala**: corpo 32/40; titoli di sezione 44/48 700; cifra 64/64 800 («87.867,22 €» su due righe: intero e
  decimali); didascalie 26/32.
- **Il mondo Poste diventa elenco**: una finestra 362 per voce, alta almeno 120, con nome sopra e importo sotto,
  allineati a sinistra.
- **Operazioni**: quattro righe da 88 invece del binario. Il 3D è tolto; la patta resta.
- **Tab bar**: alta 80, etichette 13/16. Il resto (lettura continua, «Saldo disponibile» sempre letto dopo l'importo)
  è come nella Home Poste.

### 4.6 Pre-login t0 / t1 / t2 (sfondo scelto dall'utente: Foto · 3D · Solo luce; qui «Foto»)

- **Campo**: occhio di bue, gradiente radiale saturo.
- **Testata**: logo blu 150 a x 20 y 78. Pulsante pausa: disco `#FFFFFF` da 44 a x 338 y 70, `pause` inchiostro,
  etichetta accessibile «Metti in pausa l'animazione» (IPOTESI).
- **Finestra (y 150–570, 362×420)**: `donnaPacchi` (in alternativa `famiglia`, oppure `ufficio` 3D a 300 su bianco).
- **Testi**: y 598 «Benvenuto in» 20/28 600 inchiostro; y 626 «Poste Italiane» 48/48 800 blu; y 684 «Non è solo
  un'app, è avere un Ufficio Postale sempre con te» 16/24.
- **Azioni**: pillola «Accedi» 362×56 a y 740; y 804: «Inquadra QR Code» · «Il tuo Pwallet» 16/24 600 inchiostro, aree
  di 44.
- **Variante riconosciuta**: «Ciao, Giada» 16/24 sopra la pillola, «Non sei tu?» a destra.

| fotogramma | centro della luce |
|---|---|
| t0 = 0 s (ingresso finito a 0,8 s) | (100, 240) |
| t1 = 4 s | (300, 520) |
| t2 = 8 s | (140, 760); a 12 s torna a t0 |

- Si muove solo la luce, lineare lungo una curva chiusa; la foto e il testo sono fermi.
- In pausa o con riduci movimento la luce resta a (201, 300).

### 4.7 Patrimonio (lunghezza 1900)

- **Testata**: `arrow_back`, «Patrimonio» 32/36 700 inchiostro; icone di commutazione prodotto, `visibility_off` e
  `help` blu.
- **y 150**: selettore finestra-pillola bianca «Di Giada Ferrarin ▾» 16/24.
- **y 196**: cifra «100.000» 96 + «,00 €» blu; «Valore totale»; interruttore «Mostra dettagli».
- **Al posto della ciambella, quattro barre eroiche** in finestre intere, nell'ordine del file:
  - dentro ogni finestra: percentuale 56/56 800 blu («30%»), nome 24/28 700 («Liquidità»), importo 20/24 700
    («30.000,00 €»);
  - una barra `#0047BB` alta 12, raggio 6, lunga in proporzione (100 % = 322), su un binario `#E9EAEC`;
  - le categorie si distinguono per posizione ed etichetta, non per colore: tutto è leggibile anche senza tinte.
- **«Mostra dettagli»** apre le sottovoci con la molla Liscia:
  - Conti BancoPosta 5.000,00 € · Carte Postepay 2.500,00 € · Libretti 2.500,00 €;
  - Supersmart 5.000,00 € · Portafoglio Buoni 5.000,00 €;
  - Fondi, Gestioni Patrimoniali, Titoli 10.000,00 € ciascuno · Polizze vita 5.000,00 €;
  - Polizze previdenza 25.000,00 €.
- **Finestra «Operazioni in corso»**:
  - testo «Qui visualizzi le operazioni finanziarie che hai disposto ma che non sono state ancora eseguite.»;
  - «Linea investimento C» «-5.000,00 €» «In fase di vendita»;
  - «Linea investimento B» «2.500,00 €» in `#036335`, «In fase di acquisto».
- **In fondo**: «Aggiornato il 12 mag 2024 alle 12:00» 12/16. Il blocco segnaposto «Potrebbe interessarti» è omesso.

### 4.8 Carte Postepay

- **Testata**: «Carte Postepay» 32/36.
- **Finestra-carta (y 130–360)**: carosello di carte vettoriali 330×208 (Postepay Evolution; la «Carta postepay»
  successiva sporge di 24), con aggancio.
- **Saldo**: «****1234» 16/24 inchiostro; «Saldo disponibile» 13/16; cifra «2.000» 96 + «,00 €» blu.
- **Azioni**: due pillole 175×48: «Gestisci» piena blu, «Dettagli» `#FFFFFF` con testo blu.
- **«Operazioni»**: binario di finestre 116×120: «Ricarica Postepay» · «Bollette e pagamenti» · «Ricarica telefonica» ·
  «Bonifico SEPA».
- **«Ultimi movimenti» + «Cerca»**: campo-pillola bianco, 44.
- **Finestra con 4 righe da 72** (sostituzione dichiarata): data 13/16 `#5D5E61`, descrizione 16/24, importo 16/24 700
  a destra.
  - 18 gen «Ricarica Postepay da carta» 100,00 € (entrata, `#036335`: IPOTESI di segno);
  - 15 gen «Amazon Marketplace» 39,90 €;
  - 12 gen «Cashback del mese accreditato» 5,20 € (entrata);
  - 30 dic «Ricarica telefonica» 20,00 €.

### 4.9 Operazione eseguita

- **Campo**: occhio di bue fermo, centro (201, 260).
- **Finestra (y 110–430, 362×320)**: illustrazione remota «Operazione - Completata - C» 240, che si posa con la molla
  Scatto.
- **y 462**: «Operazione eseguita⏎con successo» 40/44 800 blu.
- **y 562**: «La ricevuta del pagamento è disponibile⏎anche in Bacheca.» 16/24 inchiostro.
- **Finestra azioni (y 626–738)**: due righe da 56, «Scarica ricevuta» (`download`) e «Condividi ricevuta» (`share`),
  16/24 600 blu.
- **CTA**: pillola «Torna alla home» 362×56 a y 770.
- **Movimento**: la finestra nasce dalla CTA di conferma (spalanca).

### 4.10 Posta e pacchi

- **Titolo**: «Posta e pacchi» 48/48 800 blu, a y 90.
- **«Operazioni veloci»**: tre finestre 114×140 con i badge del file (`Badge-80x80/Operazioni` Spedisci posta,
  Traccia-pacco, Spedisci pacco) a 80: «Spedisci posta» · «Traccia spedizione» · «Spedisci pacco».
- **«Spedizioni in corso»**: una finestra 362×248, senza lo switch dei segnaposto:
  - chip «Pacco»; «Amazon EU» 24/28 700; «AA1234567899» 20/24 600 +4 % tabulare;
  - «Presa in carico» 16/24 con un pallino `#036335` da 8;
  - pillola «Vai al dettaglio».
  - `bustaBlu` 150 esce in alto a destra.
- **Riga-finestra «Posta e pacchi ricevuti»** con `arrow_forward`.
- **«Servizi»**: finestra con l'illustrazione «Posteplus / Luce»; «Poste Plus» 24/28; «Salva e gestisci i tuoi
  indirizzi, personalizza le tue spedizioni.»; «Gestisci le preferenze».

## 5. Controllo regole e contrasti

| regola | verifica |
|---|---|
| giallo pieno | nessuna tinta chiara, nessuna opacità, nessun vetro. Il gradiente ha tappe con L 46–49 %, solo nel pre-login e nell'esito |
| mai giallo su blu | nessun blocco blu grande; `bannerScopri` escluso; Premium con la fascia a bordo dritto; Notte usa giallo su **nero** |
| `#03338F` | assente |
| saluto | 16/24, una riga, senza punto |
| contenuti | parole del file; nuovi solo le etichette IPOTESI dichiarate e il monogramma «MB» (dispositivo) |
| mondo a griglia | griglia ovunque tranne Zoom |
| architettura (deck) | 5 voci di tab bar; Operazioni subito dopo il dato; meno icone (un set, niente dischi colorati) |

| contrasto | rapporto |
|---|---|
| `#0047BB` su `#EEDC00` | 5,68 (solo ≥ 24 px o icone) |
| `#0047BB` su `#E4CF0C` (bordo della luce) | 5,05 |
| inchiostro su giallo | 12,10 |
| `#5D5E61` su bianco | 6,48 |
| bianco su `#1A1C1E` | 17,09 |
| bianco su `#24598F` | 7,24 |
| `#036335` su bianco | 7,39 |
| `#C0C7D0` su `#1C1C1E` | 9,98 |
| giallo su nero | 14,87 |

Aree di tocco ≥ 44 (tab 74×64). Pausa sull'ambiente di 12 s. Riduci movimento dichiarato.

## 6. Punti aperti

1. La larghezza della cifra a 96 è stimata: «284.867» richiede 84. Serve una prova col testo reale in Figma.
2. I 3D che escono dalle finestre vanno ritagliati solo in basso: serve una maschera per ciascuno.
3. Il segno degli importi dei movimenti è IPOTESI.
4. La Personalizzata Notte va validata col Direttore: il giallo resta solo nella fascia-busta e nelle CTA.
5. `bannerScopri` e `payWin`: da confermare quali siano le creatività con inversione ammessa (image 47 / 50). Qui
   `payWin` sta solo come foto, senza testo sopra.
