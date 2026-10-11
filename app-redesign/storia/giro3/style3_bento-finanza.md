# Caselle Postali — Bento / dati a tessere, giro 3

**Tagline: la Home è il muro delle caselle postali, e in ogni casella il numero è il re.**

Riferimenti del Benchmark: Revolut Risparmi, Hype, N26, Monzo, più il «denso e tecnico» di Merlin (deck p.7). Supera
`../v2/style_bento-finanza.json`, che aveva una griglia regolare a 2 colonne di tessere bianche identiche, numeri a 20,
icona in ogni tessera: era l'impianto comune in forma di griglia.

## 0. Angoli valutati e scelta

| | A · il trend all'estremo | B · il trend fuso con l'eredità |
|---|---|---|
| idea | muro bento a 4 colonne, tessere di 6 taglie, numeri fino a 64, zero icone nelle tessere | **il casellario dell'ufficio postale**: le cassette numerate a muro, ciascuna con la sua **targhetta** portanome |
| Direttore della Comunicazione | ordinato ma «da startup» | l'ufficio postale, i numeri, le caselle → sì |
| direttore creativo | è la griglia di tutte le fintech | la targhetta dà un'identità a ogni tessera senza aggiungere icone |
| UX / Figma | la densità regge col testo grande? | un muro componibile: 6 taglie, un componente con varianti |

**Scelta: A in B.** Il muro irregolare e denso della A, con le **targhette** del casellario al posto delle icone: il
nome del prodotto sta in una piccola cornice d'inchiostro, come sulle cassette. Il deck chiede di «razionalizzare le
icone» e «rendere più dinamiche le informazioni»: qui le icone escono dalle tessere e l'informazione si apre **dentro
il muro**, senza cambiare schermata. Il contatore a rulli è scartato: è la firma del playful-gamified.

## 1. Grande idea

- **Idea.** Il giallo `#EEDC00` è il **muro**; le tessere sono le **caselle**, strette l'una all'altra (gap 6), di
  taglie diverse secondo quanto conta il dato. Ogni casella ha:
  - in alto a sinistra una **targhetta** (cornice 1,5 d'inchiostro, raggio 4) col nome del prodotto;
  - un **numero protagonista** in blu, tagliato alla taglia della casella.
  Toccando una casella, questa **si apre nel muro**: si allarga a tutta larghezza e mostra il suo dettaglio, mentre le
  altre si **ricompongono** intorno con una molla. Il numero non si muove mai: si muovono le caselle.
- **Perché è Poste.** Il casellario, la cassetta numerata che si apre, lo sportello: è l'ufficio postale che tutti
  conoscono, reso con blu sopra il giallo. L'ordine è il valore di Poste per il Direttore: «struttura solida e
  coerente» (deck p.9).
- **Perché è estroso.** Nessun'altra Home ha una griglia irregolare a 4 colonne con numeri a 64 e la targhetta al
  posto dell'icona. Le proporzioni sono il messaggio: Conti è grande perché conta di più, Telefonia è una casella alta
  e stretta con un solo «2» enorme. Nel Patrimonio il bento diventa letteralmente il grafico: una **mappa ad aree**.

## 2. Sistema

### Palette e ruoli

| colore | ruolo | limiti |
|---|---|---|
| `#EEDC00` | il muro: fondo di ogni schermata Poste e Junior, base del dock, testata compatta | mai tessere gialle sul giallo, mai tinte chiare |
| `#FFFFFF` | la casella standard | — |
| `#1A1C1E` | casella «comandi» (Operazioni, casella attiva del dock), targhette, testo | una casella scura per schermata, al massimo due |
| `#2A2C2E` | celle dentro la casella scura | — |
| `#0047BB` | numeri protagonisti (sul bianco 8,02:1), link, CTA a tutta casella | sul giallo solo ≥ 24 px; al massimo una casella blu per schermata (la CTA dell'esito) |
| `#5D5E61` | didascalie **sul bianco** | — |
| `#036335` | entrate | — |
| `#002E5D` e `#0E3A6B` | Premium: il muro navy e le caselle del dock | — |

Niente gradienti: questo stile è **piatto** per scelta, e il giallo è solo pieno.

### Tipografia (Inter 800 per i numeri, cifre tabulari; la taglia del numero segue la taglia della casella)

| casella | numero intero | decimali | altro |
|---|---|---|---|
| 4×2 (378×186) | 64/60, −5 % | 28/28, 700 | — |
| 3×2 (282×186) | 56/52, −5 % | 24/24 | — |
| 2×1 (186×90) | 28/28, −3 % | 16/16 | — |
| 1×2 (90×186) | «2» a 64/60 | — | — |

| livello | misura |
|---|---|
| Targhetta | 13/16, 700, +2 %, sentence case, cornice alta 22 con padding 6/2 |
| Titolo di muro | 20/24, 800, −2 %, inchiostro sul giallo («Il mondo Poste») |
| Titolo in casella | 24/28, 800 |
| Corpo | 16/24, 400; nelle caselle piccole 14/20 (minimo 12/16 per le etichette delle celle) |
| Saluto | «Ciao, Antonella» 16/24, 400, senza punto |

### Griglia (il casellario)

- Margini 12; 4 colonne da 90; gutter 6, sia orizzontale sia verticale.
- Unità d'altezza: 90 (1u), 186 (2u), 282 (3u).
- **Sei taglie**: 1×1 90×90 · 2×1 186×90 · 1×2 90×186 · 2×2 186×186 · 3×2 282×186 · 4×2 378×186, più 4×1 e 4×N per le
  liste.
- Raggi: 14 sulle caselle fino a 2u, 18 sopra.
- Padding delle caselle: 14 (10 nelle 1×1).
- Il muro è **continuo**: fra i gruppi il titolo sta nel giallo, alto 32. Non ci sono spazi grandi, e l'aria c'è
  dentro le caselle.

### Forme e superfici

- **Casella**: rettangolo pieno, senza ombra e senza bordo, con la targhetta in alto a sinistra.
- In alto a destra `arrow_outward` 20 blu, che dice «si apre». È l'unica icona di navigazione in una casella.
- **Casella scura**: `#1A1C1E`, con celle `#2A2C2E` di raggio 10.
- **CTA**: casella blu 378×64 con raggio 14 e testo bianco 16/24 700, oppure un link blu 15/20 700 con freccia.
- Il 3D del file sta **dentro** le caselle, ritagliato ai bordi, come un pacco nella cassetta.

### Icone

- **Material Symbols Rounded**, FILL 0, peso 500, 24.
- Solo: nella casella Operazioni, nel dock, in testata e nelle azioni. **Mai nelle caselle-prodotto**, dove c'è la
  targhetta.
- Colori: bianco sul nero, blu sul bianco, inchiostro sul giallo in testata.

### Tab bar: il dock a caselle

- Una base `#EEDC00` piena di 402×106 (il muro continua), con dentro cinque caselle 70×56 (raggio 14, gap 7, x 12–390,
  y 776).
- Voci: MyPoste, Operazioni, Pwallet, Mappe, Menu. Icona 24 e etichetta 11/13 600 inchiostro sul bianco.
- **Casella attiva** `#1A1C1E` con icona FILL 1 e etichetta bianche.
- Il contenuto scorre **sotto** la base, che proietta `0 −4 12` `#1A1C1E` al 10 %.

### Testata compatta (frame nascosto «testata compatta», 402 × 106, `visible=false`)

- `#EEDC00` pieno. Logo Poste Italiane blu alto 18 a x 16.
- **Mini-casella** `#FFFFFF` 110×36 (raggio 10) a x 150 y 66 con «87.867,22 €» 16/20 800 blu: se «nascondi» è attivo,
  mostra «••••••».
- Icone `notifications`, `search`, `help` 24 inchiostro in aree di 44 (x 270 / 314 / 358).
- Compare a scroll 190: il numero protagonista **vola** nella mini-casella (elemento condiviso, molla Testata).

### Dispositivi firma (vettoriali)

1. **Targhetta**.
2. **Muro a 6 taglie**.
3. **Casella che si apre nel muro**: varianti chiusa/aperta dello stesso componente.
4. **Mappa ad aree** del Patrimonio.

## 3. Movimento

**Firma: il muro si ricompone.** Una casella toccata si apre **dentro il muro**: la sua larghezza passa a 4 colonne e
l'altezza cresce fino al dettaglio. Le caselle vicine scivolano ai nuovi posti (animazione FLIP) con la molla Casella.

- Il contenuto del dettaglio entra in dissolvenza quando la casella ha raggiunto il 60 % della misura (0,2 s).
- Si apre una casella alla volta. Si chiude con un secondo tocco, o aprendone un'altra.
- `arrow_outward` porta alla schermata intera: la casella aperta si allarga fino ai bordi.
- **Dove torna lo stesso gesto**: Accedi (il muro vivo si ricompone nella Home); «Mostra dettagli» e il cambio
  d'intestatario nel Patrimonio (la mappa ad aree si ridisegna); l'esito (le caselle scattano al loro posto).
- **I numeri non si muovono mai mentre sono leggibili**: si muovono le caselle. Il contatore a rulli è del
  playful-gamified.

**Esempio: Carte, da 2×1 a 4×3.** La casella aperta mostra:
- la carta vettoriale 160×100;
- «****1234», «Saldo disponibile», «867,22 €» 40 blu;
- «Gestisci» e «Dettagli»;
- due righe di «Ultimi movimenti» (Ricarica Postepay da carta 100,00 € · Amazon Marketplace 39,90 €).

Le parole sono tutte del verticale Carte Postepay.

| molla | valori | uso |
|---|---|---|
| Casella | 0,5/0 → 158/25,1 | la firma: apertura, chiusura, ricomposizione |
| Liscia | 0,45/0 → 195/27,9 | ingressi, dissolvenze di contenuto |
| Testata | 0,3/0 → 439/41,9 | mini-casella |
| Pressione | 0,25/0,15 → 632/42,7 | pressione di casella e dock (scala 0,96) |
| Dock | 0,3/0,15 → 439/35,6 | lo scambio della casella attiva |

- **Scroll**: `cubic-bezier(0.16, 1, 0.3, 1)` su 1,3 s. Il muro non ha agganci; in cima c'è un rimbalzo con la molla
  Casella.
- **Ingresso**: le caselle salgono di y +16 in ordine di lettura, sfalsate di 40 ms. Tutto leggibile entro 0,8 s.
- **«nascondi»**: dissolvenza incrociata di 0,2 s fra le cifre e «••••••».
- **Ambiente (solo pre-login)**: un muro di caselle che sale lento (12 px/s, ciclo continuo di 24 s), con pausa.
- **Riduci movimento**: le caselle cambiano misura senza scivolare (dissolvenza incrociata di 0,25 s fra i due
  layout); il muro del pre-login sta fermo.

**Demo in scocca**

1. Pre-login: il muro sale per 3 s → tocco su **Accedi** → le caselle in movimento si **ricompongono** nelle caselle
   della Home (0,5 s). Ingresso finito entro 0,8 s.
2. Tocco sulla casella **Carte**: si apre nel muro (4×3), Libretti, Posta e pacchi e Risparmio scivolano sotto →
   tocco su `arrow_outward` → si allarga nella schermata Carte Postepay → swipe sulle carte.
3. Indietro. Flick: il numero vola nella mini-casella della testata compatta; il muro scorre sotto il dock.
4. Tocco su **nascondi**: le cifre diventano «••••••».
5. **Patrimonio**: tocco su «Mostra dettagli», la mappa ad aree si ridisegna e le caselle di dettaglio si aprono sotto.
6. Esito: le caselle scattano al loro posto.

## 4. Schermate (402 × 874)

### 4.1 Home · Poste (lunghezza 1720)

- **Testata grande su giallo (62–118)**: logo blu 124 a x 16 y 76; icone blu a destra. y 126 «Ciao, Antonella».
- **Muro da y 160**:

| y | caselle |
|---|---|
| 160–346 | **4×2 bianca**: targhetta «Situazione finanziaria»; in alto a destra «nascondi» (`visibility_off` blu, area 44); «Patrimonio» 16/20 600; «87.867» 64 + «,22 €» 28 blu; «Valore totale» 13/16 `#5D5E61`; in basso a destra «Scopri di più» 15/20 700 blu con la freccia |
| 352–538 | **2×2 scura «Operazioni»**: targhetta bianca; 4 celle 80×68 con icona 24 e etichetta 12/14 600 bianche: «Inquadra codice QR», «Traccia spedizione», «Bonifico SEPA», «Fai una donazione». **2×2 bianca**: targhetta «Pagamento ricorrente»; «Apple Bill» 24/28 800; «L’11/05 riceverai un addebito ricorrente, se ancora attivo.» 14/20 |
| 552 | titolo di muro «Il mondo Poste» |
| 584–770 | **3×2 Conti**: «62.167» 56 + «,22 €», «Saldo disponibile». **1×2 Telefonia**: «2» 64 blu, «Linee fibra» 12/16 600 in basso |
| 776–866 | **2×1 Carte** «867,22 €» 28 · «Saldo disponibile» 12/16 · **2×1 Libretti** «889,90 €» · «Saldo disponibile» |
| 872–962 | **2×1 Posta e pacchi** «PostePlus» 24/28 800 blu · **2×1 Risparmio** «5288,20 €» · «Saldo disponibile» |
| 968–1012 | 4×1 senza fondo, con contorno 1,5 inchiostro: «mostra altro» 15/20 700 inchiostro |
| 1030–1216 | **4×2 bianca**: «Hai ancora molto⏎da scoprire» 24/28 800 inchiostro; pillola blu «Tutto il mondo Poste»; `bustaBlu` 170 ritagliato dal bordo destro, **dentro** la casella |
| 1230 | «Potrebbe interessarti» |
| 1262–1544 | **due 2×3**: immagine 186×112 in alto (`payWin`, `consegne`), sotto titolo 16/20 800, testo 13/18, link 14/20 700 blu. «Postepay Pay&Win» / «Paga con la tua carta Postepay Evolution, Debit o Digital e prova a vincere» / «Scopri Pay&Win» · «Personalizza le consegne» / «Non è magia, è Poste Plus. Personalizza le consegne, come vuoi tu.» / «Scopri di più» |
| 1556 | disclaimer 12/16 inchiostro sul giallo |

- **Ordine di lettura dichiarato** (VoiceOver): quello della A1 — Conti, Carte, Telefonia, Libretti, Posta e pacchi,
  Risparmio. A schermo Telefonia sta accanto a Conti per ragioni di taglia.
- Ogni casella è un solo elemento accessibile: «Conti, 62.167,22 euro, Saldo disponibile».

### 4.2 Home · Personalizzata — scelta dichiarata: «Muro bianco · caselle scelte dall'utente»

- **Muro**: `#FFFFFF`; caselle `#F2F3F5`. Il giallo resta nella testata (0–118) e nella **casella protagonista**:
  Patrimonio 4×2 `#EEDC00` piena con «87.867,22 €» 64 blu (≥ 24 px, 5,68:1).
- **Scelte dell'utente**:
  - Carte ingrandita a 2×2 («867,22 €» 44);
  - Conti ridotta a 4×1;
  - Telefonia nascosta;
  - aggiunta la casella «Le tue attività» 4×1: «Pacco» · «Amazon EU» · «AA1234567899» · «Presa in carico» · «Vai al
    dettaglio» (produzione).
- **Modalità «Modifica caselle»** (pressione lunga): maniglie di ridimensionamento agli angoli; le caselle si
  ridistribuiscono con la molla Casella.
- **Dock**: caselle `#F2F3F5`, attiva `#1A1C1E`.
- **Inversione**: nessuna.

### 4.3 Home · Premium

- **Fascia (0–118)**: `#EEDC00` a bordo dritto, logo «poste premium» blu.
- **Muro navy `#002E5D`** da 118 (il casellario in legno scuro). Niente giallo sotto la fascia.
- **Testa sul navy, senza casella**:
  - «Ciao, Antonella» `#FFFFFF`; targhetta bianca «Situazione finanziaria»; «Patrimonio»;
  - «284.867» 64 + «,22 €» `#FFFFFF`; «Valore totale» `#B9C6D6` (7,82:1); «nascondi»; «Scopri di più» bianchi.
- **4×2 bianca, consulente**: targhetta «Promemoria»; «Maria Cristina Bianchi» 24/28 800 `#002E5D`; «Hai un
  appuntamento prenotato con il tuo consulente il giorno 5 luglio 2026» 14/20 (data IPOTESI); pillola `#002E5D`
  «Gestisci».
- **4×1 bianca, «Operazioni»**: tre celle con icone `#002E5D`: «Inquadra codice QR» · «Traccia spedizione» · «Bonifico
  SEPA».
- **«Il mondo Poste»** (numeri `#002E5D`):
  - 4×1 Conti «262.167,22 €» 40/40 «Saldo disponibile»;
  - 2×1 Carte «867,22 €» «Saldo disponibile» · 2×1 Risparmio «5288,20 €»;
  - 2×1 Libretti «889,90 €» · 1×1 Telefonia «2» + «Linee fibra» · 1×1 Posta e pacchi «PostePlus» 16/20 800.
- **«Potrebbe interessarti»**: 4×2 con `consegne` e i testi; poi il disclaimer bianco.
- **Tolti**: il banner, Pay&Win e «mostra altro».
- **Dock**: base navy, caselle `#0E3A6B` con icone bianche (11,44:1); attiva `#FFFFFF` con icona navy.

### 4.4 Home · Junior (tema: raggi 22, targhette a pillola, caselle più grandi)

- **4×2 bianca, Green**:
  - la carta Postepay Green (SEGNAPOSTO) 150×95 inclinata di −6°, che esce in alto a destra;
  - targhetta «Carte Postepay»; «1.676» 64 + «,23 €» blu (IPOTESI saldo Green); «saldo disponibile»;
  - «La carta che ti rende libero» 14/20 700.
- **2×2 scura «Operazioni»**: «Inquadra codice QR», «Bonifico SEPA», «Traccia spedizione», «Fai una donazione».
- **2×2 bianca**: «Pagamento ricorrente» · «Netflix» · «L’11/05 riceverai un addebito ricorrente, se ancora attivo.»
- **4×1 «Le tue attività»**: «Ufficio Postale preferito» · «Peschiera del Garda» · «Prenota ora».
- **«Il mondo Poste»** (quattro 2×1; «Saldo con l'occhio» = «nascondi»):
  - Conti «12.987,89 €» «saldo disponibile»;
  - Risparmio «12.123,88 €» «totale buoni» («IPOTESI · Buoni Minori»);
  - Libretti «Scopri di più» («IPOTESI · Libretto Minori»);
  - Posta e Pacchi «PostePlus».
  - Telefonia è tolta.
- **Promo e servizio**:
  - 4×2 «Hai ancora molto da scoprire» · «Tutto il mondo Poste»; «Mostra altro»;
  - 2×3 `payDream`: «Concorso» · «Postepay Pay&Dream» · «Usa la tua carta e prova a vincere fantastici premi.»
    (IPOTESI legale);
  - 2×3 «Consenso digitale» · «Non perdere i vantaggi!» · «Gestisci i consensi digitali nelle impostazioni»;
  - disclaimer.
- Gli importi del file senza spazio sono normalizzati («12.987,89 €»): scelta tipografica dichiarata.

### 4.5 Home · Zoom accessibile (200 %)

- **Muro a una colonna**: caselle 378 × N, alte almeno 88.
- **Scala**: targhetta 24/30; numero 48/52 (Patrimonio su due righe: intero e decimali); corpo 32/40.
- **Il mondo Poste diventa elenco**: una casella per riga, con targhetta, numero ed etichetta impilati.
- **Operazioni**: la casella scura diventa quattro righe da 72, con icona e etichetta 28/34.
- **Dock**: caselle 70×72, etichette 13/16.
- **Casella che si apre**: con lo Zoom si apre sempre come schermata intera; con riduci movimento diventa una dissolvenza.

### 4.6 Pre-login t0 / t1 / t2 (scelta: Muro vivo · Foto · Solo giallo; qui «Muro vivo»)

- **Fascia (0–118)** `#EEDC00`: logo blu 150 a x 16 y 78; pausa: casella bianca 44 con `pause` («Metti in pausa
  l'animazione», IPOTESI).
- **Muro vivo (118–512)** sul giallo: caselle bianche 1×1 e 2×1 con dentro `ufficio`, `bustaBlu`, `bolletta`, `euro`,
  `calendario` e le foto `donnaPacchi` e `famiglia` ritagliate. Nessun testo nelle caselle che si muovono.
- **Pannello fermo (bianco 378×226, y 520–746)**: «Benvenuto in» 16/20 600; «Poste Italiane» 40/40 800 blu; «Non è solo
  un'app, è avere un Ufficio Postale sempre con te» 16/24; casella-CTA blu 354×56 «Accedi».
- **y 752–808**: 2×1 scura «Inquadra QR Code» (`qr_code_scanner`) · 2×1 bianca «Il tuo Pwallet».
- **Variante riconosciuta**: «Ciao, Giada» e «Non sei tu?» in testa al pannello.

| fotogramma | spostamento del muro |
|---|---|
| t0 = 0 s | 0 |
| t1 = 8 s | −96 |
| t2 = 16 s | −192; a 24 s −288, che è un modulo intero, quindi il ciclo non ha salti |

Pausa e riduci movimento: il muro sta fermo a t0.

### 4.7 Patrimonio

- **Testata**: `arrow_back`, «Patrimonio» 32/36 800 inchiostro; icone commuta, `visibility_off`, `help`.
- **4×2 bianca**: targhetta-selettore «Di Giada Ferrarin ▾»; «100.000» 64 + «,00 €» blu; «Valore totale»;
  interruttore «Mostra dettagli».
- **Mappa ad aree 378×300 (y 360–666)**: le aree sono proporzionali ai valori. Una sola casella scura (la più grande);
  le altre bianche. Le categorie si distinguono per dimensione e targhetta, non per tinta.
  - colonna sinistra 227: **Investimenti** 227×175 `#1A1C1E`, «35%» 56 bianco, «Investimenti», «35.000,00 €» ·
    **Previdenza** 227×119, «25%» 40 blu, «25.000,00 €»;
  - colonna destra 145: **Liquidità** 145×222, «30%» 48 blu, «30.000,00 €» · **Risparmio** 145×72, «10%» 28 blu,
    «Risparmio».
- **Sotto, una 4×N per categoria**, con le righe da 48 del file: Conti BancoPosta 5.000,00 € · Carte Postepay
  2.500,00 € · Libretti 2.500,00 € | Supersmart 5.000,00 € · Portafoglio Buoni 5.000,00 € | Fondi · Gestioni
  Patrimoniali · Titoli 10.000,00 € · Polizze vita 5.000,00 € | Polizze previdenza 25.000,00 €.
  - Con «Mostra dettagli» spento si vedono solo i totali.
- **4×2 «Operazioni in corso»**: il testo del file; «Linea investimento C» «-5.000,00 €» «In fase di vendita»;
  «Linea investimento B» «2.500,00 €» `#036335` «In fase di acquisto».
- **In fondo**: «Aggiornato il 12 mag 2024 alle 12:00». Il blocco segnaposto è omesso.

### 4.8 Carte Postepay

- **Testata**: «Carte Postepay» 32/36.
- **4×2 bianca**: carosello di carte vettoriali 250×158 (Postepay Evolution; la «Carta postepay» sporge), con aggancio
  a molla.
- **3×1**: targhetta «Saldo disponibile», «2.000» 40 + «,00 €» blu. **1×1**: «****1234» 14/18 600.
- **2×1 scura** «Gestisci» (`tune`) · **2×1 bianca** «Dettagli».
- Titolo di muro «Operazioni», poi **quattro 1×1** con icona 24 e etichetta 12/14: «Ricarica Postepay» · «Bollette e
  pagamenti» · «Ricarica telefonica» · «Bonifico SEPA».
- **«Ultimi movimenti»** con `search` («Cerca», area 44), poi una **4×4** di righe da 64 (sostituzione dichiarata;
  segni IPOTESI):
  - 18 gen «Ricarica Postepay da carta» 100,00 € `#036335`;
  - 15 gen «Amazon Marketplace» 39,90 €;
  - 12 gen «Cashback del mese accreditato» 5,20 € `#036335`;
  - 30 dic «Ricarica telefonica» 20,00 €.

### 4.9 Operazione eseguita

- **Muro**: `#EEDC00`.
- **4×4 bianca (y 100–478)**: l'illustrazione remota «Operazione - Completata - C» 200 al centro; «Operazione
  eseguita⏎con successo» 28/32 800 blu; «La ricevuta del pagamento è disponibile⏎anche in Bacheca.» 15/22 `#5D5E61`.
- **Due 2×1**: «Scarica ricevuta» (`download`) · «Condividi ricevuta» (`share`), 15/20 700 blu.
- **Casella-CTA blu 378×64** «Torna alla home», a y 786. È l'unica casella blu dell'app.
- **Movimento**: le quattro caselle scattano al loro posto a 60 ms l'una dall'altra (molla Casella); l'illustrazione
  entra per ultima (Pressione).

### 4.10 Posta e pacchi

- **Titolo**: «Posta e pacchi» 32/36 800 inchiostro; poi il titolo di muro «Operazioni veloci».
- **Caselle**: **2×2** «Traccia spedizione» con il badge Traccia-pacco a 80; a destra, impilate, **2×1** «Spedisci
  posta» e **2×1** «Spedisci pacco», con i badge a 48.
- **«Spedizioni in corso»**: **4×2** senza switch:
  - targhetta «Pacco»; «Amazon EU» 24/28 800;
  - «AA1234567899» 20/24 700 tabulare, +4 %;
  - «Presa in carico» con un quadratino `#036335` 8;
  - link «Vai al dettaglio».
- **4×1** «Posta e pacchi ricevuti» con `arrow_outward`.
- **«Servizi»**: **4×2** con l'illustrazione «Posteplus / Luce»: «Poste Plus» · «Salva e gestisci i tuoi indirizzi,
  personalizza le tue spedizioni.» · «Gestisci le preferenze».

## 5. Controllo regole e contrasti

| regola | verifica |
|---|---|
| giallo pieno | è il muro; nessuna tinta chiara, nessuna trasparenza, nessun gradiente |
| blu sopra giallo | nessun giallo su blu; la Premium ha la fascia a bordo dritto e niente giallo sul navy; la sola casella blu grande (CTA dell'esito) ha testo bianco |
| area | il giallo è più del 50 % dello schermo nelle versioni Poste e Junior; la Personalizzata «Muro bianco» è l'eccezione dichiarata, scelta dall'utente |
| `#03338F` | assente |
| saluto | 16/24 senza punto |
| contenuti | invariati; le targhette usano i nomi del file; IPOTESI marcate |
| mondo a griglia | griglia ovunque tranne Zoom |
| deck | cinque voci, Operazioni sempre al secondo livello del muro, icone ridotte (fuori dalle caselle-prodotto), informazioni «dinamiche» con la casella che si apre nel muro |

| contrasto | rapporto |
|---|---|
| blu su bianco | 8,02 |
| blu su giallo | 5,68 (solo ≥ 24 px) |
| inchiostro su giallo | 12,10 |
| bianco su `#1A1C1E` | 17,09 |
| bianco su `#2A2C2E` | 14,02 |
| `#5D5E61` su bianco | 6,48 |
| `#B9C6D6` su `#002E5D` | 7,82 |
| bianco su `#0E3A6B` | 11,44 |
| `#036335` su bianco | 7,39 |

Aree di tocco: celle 80×68, dock 70×56, 1×1 90×90.

## 6. Punti aperti

1. La ricomposizione in Figma Motion: ogni casella è un'istanza con le varianti chiusa/aperta; il muro è un'auto-layout
   GRID a 4 colonne con span. Smart Animate regge lo scivolamento solo se i nomi dei livelli restano stabili fra i due
   stati: va provato prima sul muro della Home (13 caselle).
2. I numeri a 64 nelle 3×2 con 6 cifre (Premium) non ci stanno: lì Conti passa a 4×1 a 40. Serve una regola di taglia
   automatica («numero più largo della casella → casella più grande»).
3. La mappa ad aree ha proporzioni approssimate a ±2 %: la regola di costruzione va condivisa col team dati.
4. La densità (gap 6) va provata col Direttore: la ricerca M3E sugli over 45 aiuta solo se i numeri restano grandi.
5. La Personalizzata «Muro bianco» è l'unica versione in cui il giallo non è il fondo: va dichiarata al Direttore come
   scelta dell'utente.
