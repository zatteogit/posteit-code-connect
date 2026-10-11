# Sorgente — Neural Expressive & Liquid Glass, giro 3

**Tagline: una sola forma gialla viva guida l'app, cambia forma con ciò che tocchi, e il vetro sta solo sul bianco.**

Deck, trend 4 (Meta AI, Gemini, Merlin; Material 3 Expressive, iOS 26 Liquid Glass). Supera
`../v2/style_neural-glass.json`. Là c'erano una fascia gialla, macchie `#FFF47E` (paglierino, ora vietate) e un vetro
sopra il giallo, che per costruzione diventa `#FCFAD9`.

## 0. Angoli valutati e scelta

| | A · il trend all'estremo | B · il trend fuso con l'eredità |
|---|---|---|
| idea | canvas bianco arioso alla Gemini, una macchia gialla fluida che reagisce, moduli che cambiano forma, vetro ovunque | la libreria di forme M3E ribattezzata con la posta: **bollo** smerlato, **busta**, **arco** dell'ufficio, **pillola** |
| Direttore della Comunicazione | «dov'è il giallo?» | le forme sono di casa, ma senza un campo forte l'app resta bianca |
| direttore creativo | un segno vivo e unico: memorabile | un vocabolario coerente, a rischio di catalogo |
| UX / Figma | il vetro ovunque è la critica di NN/g; niente viola | forma = categoria: una ridondanza utile, come il colore in Gmail (deck p.4) |

**Scelta: fusione.** Dalla A la **Sorgente**, una grande forma gialla piena e viva che occupa più di metà della prima
schermata. Dalla B **«la forma dice che cosa è»**: saldi in tessere morbide, azioni in pillole, avvisi ed esiti in bolli
smerlati, luoghi in archi, posta in buste. Il vetro serve solo per la navigazione, **sopra il bianco o sopra una foto**.

## 1. Grande idea

- **Idea.** L'app è un canvas bianco e arioso, e al suo centro vive **una sola forma gialla** `#EEDC00`, la Sorgente.
  Ha il bordo a lobi morbidi (forma M3E «soft burst», 9 lobi) e dentro porta il logo, il saluto e il dato. Quando tocchi
  un oggetto, la forma toccata **diventa** la schermata successiva (morph M3E): una tessera diventa la carta, una pillola
  diventa il bollo dell'esito. La luce satura dentro la Sorgente si sposta verso il dito **solo durante il morph** e poi
  si ferma. È l'unico segno «intelligente»: nessun viola, nessuna scintilla, nessun assistente.
- **Perché è Poste.** Il giallo pieno è il segno più grande dello schermo e il blu ci sta sopra. Le forme sono oggetti
  postali (bollo, busta, arco dello sportello). Nel mondo espressivo di Google e Apple, Poste è quella che porta il
  colore **nel contenuto** e non nei controlli: è la regola di Apple («do it in the content layer»).
- **Perché è estroso.** Nessuna delle altre proposte ha il bianco come canvas e una forma organica come campo. Il layout
  cambia forma col contenuto (Meta AI), l'aria è quella di Gemini, il morph è M3E. Le sei Home affiancate: questa è
  l'unica **morbida**.

## 2. Sistema

### Palette e ruoli

| colore | ruolo | limiti |
|---|---|---|
| `#EEDC00` | la Sorgente, le capsule attive della tab bar, i bolli d'esito, il «seme» del banner | mai sotto vetro, mai in tinte chiare, mai su navy |
| `#FAE700 · #EEDC00 · #E4CF0C` | **luce della Sorgente**: gradiente radiale di raggio 380, stop 0 / 0,55 / 1, opacità 100 %, solo dentro la forma | il punto chiaro si muove solo durante le transizioni (≤ 0,6 s) e mai dietro un importo mentre lo leggi |
| `#FFFFFF` | canvas | — |
| `#F2F3F5` | «carta»: tessere, pillole, righe | — |
| vetro chiaro | `#FFFFFF` al 78 %, sfocatura 30, filo interno 1 px `#FFFFFF` al 70 %, contorno esterno 0,5 `#1A1C1E` al 10 % (il bordo scurito di iOS 27) | solo sopra bianco o foto |
| vetro fumé (Premium) | `#FFFFFF` al 10 %, sfocatura 24, filo `#FFFFFF` al 18 % | — |
| `#0047BB` | dato, CTA, icone su bianco | su giallo solo testo ≥ 24 px |
| `#1A1C1E` / `#5D5E61` | testo corrente / secondario | `#5D5E61` solo sul bianco pieno, mai sul vetro |
| `#036335` | entrate | — |
| `#002E5D`, `#013080 → #24598F` | Premium | — |

### Tipografia (Inter, tre pesi soli: 400, 500, 600; niente 800)

Il registro è calmo, alla Gemini: l'estro sta nella forma, non nel peso.

| livello | misura | uso |
|---|---|---|
| Dato | 56/60, 600, −3 % (decimali 32/36) | l'importo protagonista, `tnum` |
| Titolo L | 28/34, 600, −1,5 % | titoli di schermata, banner |
| Titolo | 20/26, 600, −0,5 % | titoli di sezione e di tessera |
| Importo in tessera | 28/32, 600 (decimali 16/20) | — |
| Corpo | 16/24, 400 · 16/24, 500 per le etichette delle pillole | saluto «Ciao, Antonella» 16/24 400 senza punto |
| Etichetta | 13/18, 500 | «Saldo disponibile», chip |
| Nota | 12/16, 400 | disclaimer, aggiornamento |

### Griglia

- Margini 24; 2 colonne da 171, gutter 12; ritmo verticale 8.
- Fra le sezioni 40: è l'aria che il deck chiede («più spazio fra gli elementi»).

### Il vocabolario delle forme (M3E, vettoriale, smussatura angoli 60 %)

| forma | geometria | significa | esempi |
|---|---|---|---|
| **Sorgente** | cerchio di raggio 320 con 9 lobi d'ampiezza 14, centro (201, 150). Il bordo scende a y 470 al centro e a y 399 ai lati | il marchio, il luogo del dato | testata di ogni schermata |
| **Tessera** | squircle con raggio 28 | un saldo, un importo | Conti, Carte, Libretti |
| **Pillola** | raggio 999, altezza 56 (44 nelle card) | un'azione | Operazioni, CTA |
| **Bollo** | cerchio a 12 lobi, ampiezza 6 % | un avviso, un esito | Promemoria, Operazione eseguita |
| **Busta** | squircle 28 con una V morbida al centro del lato superiore (larga 24, profonda 7) | posta e spedizioni | Posta e pacchi |
| **Arco** | lato superiore a tutto arco, angoli inferiori 28 | un luogo, una persona | Ufficio preferito, consulente |

- Ombra unica per le card su bianco: `0 8 24` `#1A1C1E` all'8 %.
- Nessun bordo, salvo le pillole fantasma (1,5 `#1A1C1E`).

### Icone

- **Material Symbols Rounded**, FILL 1, peso 400, 24.
- Colori: `#0047BB` sul bianco; `#1A1C1E` sul giallo e sul vetro; `#FFFFFF` su navy.

### Tab bar

- **Vetro chiaro** a pillola 354×62, raggio 31, a x 24 y 778: il contenuto sotto è bianco o foto.
- Cinque voci: MyPoste, Operazioni, Pwallet, Mappe, Menu. Icona 24 `#1A1C1E`, etichetta 11/13 500.
- La voce attiva è una **goccia** `#EEDC00` **opaca** 64×46 **sopra** il vetro (giallo su vetro-su-bianco = giallo
  pieno), con l'icona inchiostro. Cambiando voce, la goccia scorre e si allunga di 1,2 volte nella direzione del moto
  (molla Goccia).
- **Vetro adattivo**: quando sotto la barra passa un'area gialla (il seme del banner), il vetro diventa `#FFFFFF`
  pieno in 0,2 s. È lo stato «Riduci trasparenza», attivo per default anche con Zoom.
- In Premium: vetro fumé; goccia `#FFFFFF` con l'icona `#002E5D`, perché niente giallo sul navy.

### Testata compatta (frame nascosto «testata compatta», 402 × 106, `visible=false`)

- Una banda di vetro chiaro 402×106 sul contenuto bianco (la toolbar uniforme di iOS 27).
- Al centro la **Capsula**: la Sorgente contratta, una pillola `#EEDC00` **opaca** 168×40 a y 64, con il logo Poste
  Italiane blu alto 16.
- A sinistra un disco di vetro 40 con `notifications`; a destra `search` e `help`.
- Compare quando lo scroll supera 300: la Sorgente si **trasforma** nella Capsula (molla Testata). Tornando in cima,
  torna forma.

### Dispositivi firma

1. **Sorgente**: la forma gialla viva.
2. **Forma = categoria**.
3. **Goccia**: la voce attiva.
4. **Capsula**: la testata compatta.

## 3. Movimento

**Firma: la forma che diventa.** Il morph M3E fra la forma toccata e la forma d'arrivo:

- **Accedi → Home**: la Sorgente del pre-login si ritira nella cupola della Home.
- **Tessera Carte → carta Postepay**: la tessera `#F2F3F5` con raggio 28 diventa la carta 330×208 con raggio 16.
- **Pillola di conferma → Bollo d'esito**: la pillola fiorisce in un disco a 12 lobi largo 460.

| molla | valori | uso |
|---|---|---|
| Morph | 0,5/0,1 → 158/22,6 | la firma (le forme spaziali di M3E) |
| Liscia | 0,45/0 → 195/27,9 | ingressi |
| Testata | 0,3/0 → 439/41,9 | Sorgente ↔ Capsula |
| Goccia | 0,3/0,2 → 439/33,5 | goccia della tab, badge, icona d'esito |
| Luce | 0,8/0 → 62/15,7 | il punto chiaro del gradiente; parte e si ferma con il morph |

- **Scroll**: `cubic-bezier(0.16, 1, 0.3, 1)` su 1,5 s; rimbalzo in cima con la Liscia. La Sorgente scorre col
  contenuto: non c'è parallasse.
- **Ingressi**: titolo → dato → azioni a 50 ms, y +32 → 0.
- **Ambiente (solo pre-login)**: i lobi ruotano lentamente di 0 → 8° e ritorno in 20 s, più il punto di luce: un solo
  oggetto. Pausa sempre visibile.
- **Riduci movimento**: niente morph (dissolvenza incrociata 0,25 s); la Sorgente è ferma e il gradiente è fisso.
- **Vietato**: pulsazioni sui controlli, il vetro che «respira».

**Demo in scocca**

1. Pre-login 4 s d'ambiente → pausa e ripresa mostrate → tocco su **Accedi** → morph della Sorgente (0,5 s). Il saluto
   entra a 0,3 s, il dato a 0,35 s, il bollo del Promemoria a 0,4 s: il bollo cresce da 0,6 a 1 con la molla Goccia.
2. Flick: a 300 la Sorgente diventa Capsula e il vetro della testata si accende.
3. Swipe sulle pillole Operazioni → tocco su **Pwallet** e ritorno: si vede la goccia della tab che scorre.
4. Tocco sulla tessera **Carte**: morph nella carta; swipe fra le carte.
5. Pillola di conferma di un bonifico: fiorisce nel bollo d'esito.
6. **Torna alla home**: il bollo si ritira nella Sorgente.

## 4. Schermate (402 × 874)

### 4.1 Home · Poste (lunghezza 2040)

**Sorgente (0–470), luce ferma col punto chiaro in (120, 110)**

- Logo Poste Italiane blu 124 a x 24 y 74; icone `notifications`, `search`, `help` 24 inchiostro a destra.
- y 128 «Ciao, Antonella» 16/24 inchiostro.
- y 168 «Patrimonio» 13/18 500.
- y 190 «87.867» + «,22 €» 56/60 blu.
- y 256 «Valore totale» 13/18.
- y 284: pillole 40 (aree 44) «nascondi» fantasma e «Scopri di più» `#FFFFFF` con testo blu.

**Promemoria a cavallo del bordo (y 344–508, 354×164, `#FFFFFF`, ombra unica)**

- Bollo blu da 48 con `event_repeat` bianco.
- «Pagamento ricorrente» 13/18 `#5D5E61`; «Apple Bill» 20/26 600; «L’11/05 riceverai un addebito ricorrente,⏎se
  ancora attivo.» 16/24.

**Canvas bianco**

- **y 540 «Operazioni»**: pillole `#F2F3F5` alte 56, con icona blu e etichetta 16/20 500: «Inquadra codice QR» ·
  «Traccia spedizione» · «Bonifico SEPA» · «Fai una donazione» (la quarta tagliata dal bordo).
- **y 666 «Il mondo Poste»**: griglia 2×3 di 171×148, gap 12, da y 704 a 1172, nell'ordine della A1. Ogni tessera ha
  icona 24, nome 16/24 600, importo 28/32 blu e «Saldo disponibile» 13/18.
  - Conti «62.167,22 €» · Carte «867,22 €»;
  - Telefonia «2 Linee fibra» · Libretti «889,90 €»;
  - **Posta e pacchi in forma di Busta** «PostePlus» · Risparmio «5288,20 €».
- **y 1188**: «mostra altro» 16/24 600 blu.
- **Seme (y 1236–1456)**: forma gialla 354×220 con 6 lobi d'ampiezza 6. Dentro «Hai ancora molto⏎da scoprire» 28/34
  inchiostro e la pillola blu «Tutto il mondo Poste». `bustaBlu` 160 esce in alto a destra.
- **y 1488 «Potrebbe interessarti»**: foto 300×400 con raggio 32 e **didascalia di vetro sopra la foto** (inset 12,
  276×172).
  1. `payWin` · «Postepay Pay&Win» 20/26 · «Paga con la tua carta Postepay Evolution, Debit o Digital e prova a vincere»
     15/22 inchiostro · pillola «Scopri Pay&Win».
  2. `consegne` · «Personalizza le consegne» · «Non è magia, è Poste Plus. Personalizza le consegne, come vuoi tu.» ·
     «Scopri di più».
- **y 1916**: disclaimer 12/16 `#5D5E61`.

### 4.2 Home · Personalizzata — scelta dichiarata: «Forma Arco · sfondo foto Famiglia · vetro chiaro»

- **Canvas**: `famiglia` al vivo e fissa. Il contenuto scorre sopra, senza parallasse: si muove solo il contenuto.
- **Sorgente**: in forma di **Arco**, gialla piena da 0 a 330, con il bordo inferiore a tutto arco. È piena, quindi sta
  sopra la foto senza vetro.
- **Moduli**: tutte le tessere e le pillole sono **vetro chiaro sopra la foto**, con testo solo inchiostro (caso
  peggiore, foto nera sotto il vetro al 78 %: fondo `#C7C7C7`, inchiostro 10,2:1, blu 4,9:1). Il `#5D5E61` è escluso
  dal vetro.
- **Ordine per momento** (Meta AI, «moduli che cambiano col contenuto»): la mattina del giorno di un addebito il
  Promemoria sale sopra il dato. Solo l'ordine cambia, le parole no.
- **Pannello «La tua Sorgente»**: forme Onda / Arco / Bollo / Busta; sfondo Bianco / Foto / 3D; vetro Chiaro / Pieno.
- **Inversione**: nessuna.

### 4.3 Home · Premium

- **Fascia (0–118)**: `#EEDC00` a bordo dritto, logo «poste premium» blu.
- **Campo**: gradiente navy `#013080 → #24598F`. La Sorgente non c'è: sul navy il segno vivo è la **luce** del 3D
  `patrimonio`.
- **y 138**: «Ciao, Antonella» `#FFFFFF`; «Situazione finanziaria», «Patrimonio», «284.867,22 €» 56/60 `#FFFFFF`,
  «Valore totale», pillole fantasma bianche «nascondi» e «Scopri di più».
- **Tessera di vetro fumé sopra il 3D** `patrimonio` (monete, 240, a x 180 y 120): il vetro rifrange le monete, ed è
  l'unico punto dove il vetro fa vedere di cosa è capace.
- **Arco del consulente (vetro fumé, 354×220)**: `notifications_active`, «Promemoria» · «Maria Cristina Bianchi» 20/26
  600 · «Hai un appuntamento prenotato con il tuo consulente il giorno 5 luglio 2026» (data IPOTESI) · pillola
  `#FFFFFF` «Gestisci» con testo `#002E5D`.
- **«Operazioni»**: pillole fumé «Inquadra codice QR» · «Traccia spedizione» · «Bonifico SEPA».
- **«Il mondo Poste»**: tessere fumé, tutto il testo `#FFFFFF`.
  - Conti «262.167,22 €» «Saldo disponibile» · Carte «867,22 €» «Saldo disponibile»;
  - Libretti «889,90 €» · Risparmio «5288,20 €»;
  - Telefonia «2 Linee fibra» · Posta e pacchi (Busta) «PostePlus».
- **«Potrebbe interessarti»**: `consegne` con didascalia di vetro; poi il disclaimer.
- **Tolti**: il banner, Pay&Win e «mostra altro».
- **Tab bar**: fumé, goccia bianca.

### 4.4 Home · Junior (tema: la Sorgente a 12 lobi, più mossa; raggi 32)

- **Sorgente (0–500)**:
  - «Ciao, Gianluca»;
  - la carta Postepay Green (SEGNAPOSTO) 280×176 inclinata di −6°, sospesa dentro la forma;
  - «La carta che ti rende libero» 20/26 600 inchiostro;
  - «Carte Postepay» · «1.676,23 €» 56/60 blu (saldo Green: IPOTESI) · «saldo disponibile».
- **Pillole Operazioni**: «Inquadra codice QR» · «Bonifico SEPA» · «Traccia spedizione» · «Fai una donazione».
- **Bollo**: «Pagamento ricorrente» · «Netflix» · «L’11/05 riceverai un addebito ricorrente, se ancora attivo.»
- **Arco «Le tue attività»**: «Ufficio Postale preferito» · «Peschiera del Garda» · pillola «Prenota ora».
- **«Il mondo Poste»** (4 tessere, occhio = `visibility`):
  - Conti «12.987,89 €» «saldo disponibile»;
  - Risparmio «12.123,88 €» «totale buoni» («IPOTESI · Buoni Minori»);
  - Libretti «Scopri di più» («IPOTESI · Libretto Minori»);
  - Busta Posta e Pacchi «PostePlus».
  - Telefonia è tolta.
- **Promo e servizio**:
  - seme «Hai ancora molto da scoprire» · «Tutto il mondo Poste» · «Mostra altro»;
  - `payDream` con didascalia di vetro: «Concorso» · «Postepay Pay&Dream» · «Usa la tua carta e prova a vincere
    fantastici premi.» (IPOTESI legale);
  - Bollo «Consenso digitale» · «Non perdere i vantaggi!» · «Gestisci i consensi digitali nelle impostazioni»;
  - disclaimer.

### 4.5 Home · Zoom accessibile (200 %)

- **Scala**: Sorgente ridotta (0–340); corpo 32/40; dato 44/48 su due righe; titoli 36/44.
- **Il mondo Poste diventa elenco**: tessere 354 alte almeno 96, con il nome sopra e l'importo sotto.
- **Operazioni**: pillole impilate, una per riga, 354×64.
- **Vetro**: sempre pieno (Riduci trasparenza attivo); tab bar alta 84.
- **Morph**: sostituiti da dissolvenze se c'è anche riduci movimento.

### 4.6 Pre-login t0 / t1 / t2 (scelta: Sorgente · Foto · Tinta unita; qui «Sorgente»)

- **Sorgente (0–640)**: 9 lobi.
  - Logo blu 150 a x 24 y 78; pausa: disco `#FFFFFF` 44 a x 334 y 70 («Metti in pausa l'animazione», IPOTESI).
  - `ufficio` 3D 220 a x 150 y 150.
  - y 420 «Benvenuto in» 20/26 600 inchiostro; y 450 «Poste Italiane» 44/48 600 blu; y 506 «Non è solo un'app, è
    avere un Ufficio Postale sempre con te» 16/24.
- **Canvas bianco**:
  - pillola «Accedi» 354×56 a y 690;
  - y 762 pillole `#F2F3F5` 44: «Inquadra QR Code» · «Il tuo Pwallet».
- **Variante riconosciuta**: «Ciao, Giada» + «Non sei tu?» sopra la pillola.
- **Opzione Foto**: `donnaPacchi` al vivo e un pannello di vetro chiaro in basso: il vetro sta sopra la foto.

| fotogramma | rotazione dei lobi | luce |
|---|---|---|
| t0 = 0 s | 0° | (120, 180) |
| t1 = 5 s | 4° | (280, 320) |
| t2 = 10 s | 8° | (160, 460) |

Poi il moto torna indietro (ciclo di 20 s). Pausa e riduci movimento: t0 fermo.

### 4.7 Patrimonio

- **Arco giallo (0–330)**: «Patrimonio» 28/34; pillola bianca «Di Giada Ferrarin ▾»; «100.000,00 €» 56/60 blu;
  «Valore totale»; interruttore «Mostra dettagli» (binario attivo `#0047BB`).
- **Ciambella morbida** su bianco (diametro 220, spessore 28, estremi arrotondati, spazi di 6°). Colori ridisegnati e
  dichiarati: Liquidità `#0047BB`, Risparmio `#5D7A93` (4,5:1), Investimenti `#1A1C1E`, Previdenza `#00796B` (5,32:1).
  - Al centro, la categoria scelta: «35%» 40/44 600 e «Investimenti».
  - Toccando un arco, lo spessore passa da 28 a 36 (molla Goccia).
- **Legenda**: quattro tessere 171×120 con un punto di colore da 12, «30%» 28/32, «Liquidità», «30.000,00 €», e così
  per 10% Risparmio 10.000,00 € · 35% Investimenti 35.000,00 € · 25% Previdenza 25.000,00 €.
- **«Mostra dettagli»**: ogni tessera si trasforma in una tessera a tutta larghezza con le sottovoci del file (Conti
  BancoPosta 5.000,00 € … Polizze previdenza 25.000,00 €).
- **Tessera «Operazioni in corso»**: il testo del file, poi «Linea investimento C» «-5.000,00 €» «In fase di vendita»
  e «Linea investimento B» «2.500,00 €» (`#036335`) «In fase di acquisto».
- **In fondo**: «Aggiornato il 12 mag 2024 alle 12:00». Il blocco segnaposto è omesso.

### 4.8 Carte Postepay

- **Arco giallo (0–380)**: «Carte Postepay» 28/34; la carta vettoriale 330×208 a cavallo del bordo (y 230), la
  successiva sporge di 20 (swipe).
- **Sul bianco**: «****1234» 16/24 · «Saldo disponibile» 13/18 · «2.000,00 €» 56/60 blu.
- **Pillole**: «Gestisci» (blu) · «Dettagli» (`#F2F3F5`).
- **Pillole Operazioni**: «Ricarica Postepay» · «Bollette e pagamenti» · «Ricarica telefonica» · «Bonifico SEPA».
- **«Ultimi movimenti»**: pillola di vetro «Cerca» sul bianco.
- **Tessera `#F2F3F5` con 4 righe da 64** (sostituzione dichiarata; segni IPOTESI):
  - 18 gen «Ricarica Postepay da carta» 100,00 € `#036335`;
  - 15 gen «Amazon Marketplace» 39,90 €;
  - 12 gen «Cashback del mese accreditato» 5,20 € `#036335`;
  - 30 dic «Ricarica telefonica» 20,00 €.

### 4.9 Operazione eseguita

- **Canvas**: `#FFFFFF`.
- **Bollo giallo a 12 lobi**: diametro 460, centro (201, 230), esce dall'alto e dai lati. Dentro l'illustrazione remota
  «Operazione - Completata - C» a 220, che entra per ultima con la molla Goccia.
- **y 500**: «Operazione eseguita⏎con successo» 32/38 600 inchiostro.
- **y 584**: «La ricevuta del pagamento è disponibile⏎anche in Bacheca.» 16/24 `#5D5E61`.
- **Tessera (y 648–760)**: «Scarica ricevuta» e «Condividi ricevuta», 56 ciascuna, 16/24 600 blu.
- **CTA**: pillola «Torna alla home» 354×56 a y 786. Niente tab bar.

### 4.10 Posta e pacchi

- **Sorgente in forma di Busta (0–320**, V morbida sul bordo inferiore profonda 24): «Posta e pacchi» 34/40 600
  inchiostro.
- **Tre tessere bianche 110×132 a cavallo del bordo**, con i badge del file a 64: «Spedisci posta» · «Traccia
  spedizione» · «Spedisci pacco».
- **«Operazioni veloci»**: resta come titolo sopra le tessere, 13/18.
- **«Spedizioni in corso»**: Busta `#F2F3F5` 354×240, senza switch.
  - Chip «Pacco»; «Amazon EU» 20/26 600; «AA1234567899» 17/22 tabulare.
  - «Presa in carico» con un Bollo `#036335` da 12.
  - Pillola «Vai al dettaglio».
- **Pillola-riga**: «Posta e pacchi ricevuti» con la freccia.
- **«Servizi»**: tessera con l'illustrazione «Posteplus / Luce»: «Poste Plus» · «Salva e gestisci i tuoi indirizzi,
  personalizza le tue spedizioni.» · «Gestisci le preferenze».

## 5. Controllo regole e contrasti

| regola | verifica |
|---|---|
| giallo pieno | Sorgente, seme e bolli pieni. Il gradiente è solo saturo (L 46–49 %). **Mai vetro sopra il giallo**: la barra diventa piena quando passa sul seme |
| giallo predominante | nella prima schermata la Sorgente copre circa il 52 % e il blu meno del 4 % |
| mai giallo su blu | Premium: fascia a bordo dritto, goccia bianca, niente giallo sul navy |
| niente viola «AI» | nessuna scintilla, nessun campo «Chiedi» |
| contenuti | invariati; nuovi solo le IPOTESI dichiarate; `#03338F` assente; saluto 16/24 |
| deck | 5 voci in tab bar; Operazioni subito dopo il dato; un set di icone; i colori d'accento usati con misura |

| contrasto | rapporto |
|---|---|
| blu su giallo | 5,68 (≥ 24 px) |
| blu su `#FAE700` | 6,30 |
| blu su `#E4CF0C` | 5,05 |
| inchiostro su giallo | 12,10 |
| inchiostro su `#F2F3F5` | 15,39 |
| blu su `#F2F3F5` | 7,22 |
| `#5D5E61` su `#F2F3F5` | 5,84 |
| vetro sopra foto, caso peggiore: inchiostro | 10,2 |
| vetro sopra foto, caso peggiore: blu | 4,9 |
| bianco su `#24598F` | 7,24 |
| `#00796B` su bianco | 5,32 |

## 6. Punti aperti

1. Il morph fra forme con un numero diverso di vertici va costruito in Figma. La tessera diventa carta con Smart
   Animate e lo stesso numero di nodi; per Pillola → Bollo serve un tracciato intermedio.
2. La luce che segue il dito è simulata nelle demo (il punto del gradiente si sposta verso il tocco). In app è una
   `MeshGradient` o uno shader: da validare con lo sviluppo.
3. Il vetro della Premium sopra `patrimonio` è l'unico vetro «ricco»: da verificare la leggibilità sul render reale.
4. La ricolorazione della ciambella è dichiarata e va confermata dal team dati.
5. Il bianco come canvas sotto la piega va condiviso col Direttore: la risposta è la Sorgente sopra la piega e il
   giallo dei bolli nei momenti chiave.
