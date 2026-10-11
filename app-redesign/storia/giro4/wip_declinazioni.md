# Declinazioni WIP · glass+ — copie degli originali dei colleghi (30/09)

File `S0ylugrYCEhHT8Y7YB0bu0`. Originali sulla page WIP `1258:2`: **non toccati**. La page WIP ha ancora 215 figli al primo livello, quindi nessun clone è rimasto lì.
Copie sulla page «AI» `1995:14`, nella nuova SECTION **`2446:14776` «G3 · 7 · Declinazioni WIP · glass+»**.

## Dove sta la sezione

- Posizione `x 3400, y 112600`, dimensioni 2972 × 5479, fondo `#F6F6F7` come G3 · 6.
- G3 · 6 `2399:14` finisce a y 110921, ma la sua riga «Cielo» (`2445:35326`) sborda fino a **y 112082**. Per questo la nuova sezione parte 518 px più sotto e non si sovrappone a niente.
- Dentro la sezione (coordinate relative alla sezione):
  - titolo di riga `2446:14777` «Originali WIP (copie)», Inter Bold 40, `#1A1C1F`, a (80, 80);
  - riga `2446:14778` «riga · Originali WIP (copie)»:
    - posizione (80, 170), dimensioni 2812 × 2489;
    - auto-layout orizzontale, gap 80, senza fondo, senza clip;
  - titolo di riga `2446:14779` «Declinazioni glass+» a (80, 2820).
  - **Riga libera per le declinazioni**:
    - parte da **(80, 2910)** relativo alla sezione, cioè **(3480, 115510)** assoluto;
    - lo spazio disponibile è 2812 × 2489, fino al margine inferiore di 80;
    - se le declinazioni sono più alte o più larghe, va allargata la sezione.

## Mappa id

| # | originale (WIP) | copia (AI) | nome della copia | L × A |
|---|---|---|---|---|
| 1 | `1811:7281` | `2446:14780` | Home · copia WIP | 402 × 2489 |
| 2 | `2364:25842` | `2446:14983` | G3 · team · Glass scuro · tema Disney · Home · copia WIP | 402 × 874 |
| 3 | `2369:26643` | `2446:15464` | G3 · team · Tema a scelta · Giallo · copia WIP | 402 × 2073 |
| 4 | `2369:26852` | `2446:28706` | G3 · team · Tema a scelta · Notte · copia WIP (la **BLU «poste premium»**) | 402 × 2073 |
| 5 | `2369:27062` | `2446:28916` | G3 · team · Tema a scelta · Aurora · copia WIP (la **SCURA con aurora**) | 402 × 2073 |
| 6 | `2369:27270` | `2446:29124` | G3 · team · Tema a scelta · Rosa · copia WIP | 402 × 2073 |

Note sulla scelta dei frame:
- **1 · Home base**: ho preso l'originale del collega `1811:7281` («Home», alla colonna x 39852). È l'unico frame con tutti i contenuti elencati: saluto, Apple Bill, Operazioni, Patrimonio, Il mondo Poste, «Hai ancora molto da scoprire», Peschiera del Garda, Per te, «Personalizza le consegne» con l'omino 3D e tab bar. In WIP ne esiste una versione **«Home · rifinita (30/09)» `2382:27943`**, quasi identica, con in più un bordo giallo sulla card Posta e Pacchi. Non l'ho clonata: se serviva quella, si sostituisce.
- **2 · Disney**: la versione cobranded dello screenshot è `2364:25842`, quella con Trilli, «Le tue carte Postepay» e Roblox store, fondale notte stellata. C'è una **seconda** «Glass scuro · tema Disney · Home» (`2371:28203`), con lo stesso nome ma un'altra resa: cielo azzurro con la casa coi palloncini (Up), testata gialla corta e «Ciao, Viola Sofia» sulla gialla. Non l'ho clonata.
- 3–6 sono le quattro varianti di «Tema a scelta», affiancate in WIP a y 13225. La Disney sta sopra la Aurora, come previsto.

---

## ★ PREFERITE dall'utente: la BLU «poste premium» (4) e la SCURA con aurora (5)

**PREFERITE dall'utente: tenere il carattere, rifinire senza stravolgere.**

### Che cosa le rende riuscite

**Fondale.**
- **Blu (Notte).**
  - Il frame ha 4 fill: `#08182F` pieno, un'IMMAGINE in TILE al 60%, `#000000` e una seconda IMMAGINE.
  - Il fondale che si vede è un blu profondo `#031641` → `#032B71`. Campionato ai bordi, sta sulle fasce `#001040`–`#001050`, con zone più chiare verso `#0047BB` dove passano le texture.
  - Sopra ci sono **linee topografiche sottili**, hairline di 1 px:
    - alcune **oro/ocra**, misurate in media `#C8A242`: sono lo 0,55% dei pixel, cioè poche e sottili;
    - altre **azzurre tenui**;
    - ci sono pallini oro sulle curve e una grana a puntini a destra.
  - L'effetto è «carta valori / mappa», elegante e non piatto.
  - Il logo «poste *premium*» è bianco, in corsivo, in alto a sinistra.
- **Scura (Aurora).**
  - Il frame ha 3 fill: `#061944`, un'IMMAGINE in FILL (foto di aurora) e un velo `#000000` al 30%.
  - Il fondale è un **navy quasi nero**, `#010B1F` / `#011C2F`.
  - Le **scie d'aurora** sono verde acqua e azzurre, misurate `#028583` → `#428F9D` e intorno all'11% dei pixel. Scendono in diagonale dietro le card: il vetro ha davvero qualcosa dietro, ed è il principio di glass+ applicato bene.

**Card di vetro traslucide.**
- Raggio 24.
- Blu: `#000000` al 28–30% più BACKGROUND_BLUR 24.
- Aurora: `#FFFFFF` al 10–12% più BACKGROUND_BLUR 24.
- Bordo 1 px INSIDE bianco al 12% sulla blu e al 16% sulla aurora: è il filo luminoso che dà spessore.
- Il fondale passa sotto le card e si legge: il vetro si vede a colpo d'occhio.

**Quick action a tessera di vetro.** Le Operazioni sono tessere 105 × 110, raggio 24, con lo stesso vetro delle card, icona bianca (Material Symbols 24) e etichetta bianca Inter Medium 14. La riga scorre e l'ultima tessera è tagliata: si capisce che è un carosello.

**Chip bianchi.**
- «Pagamento ricorrente», «PostePlus» e «Ufficio Postale preferito» sono pill bianche piene con testo `#1A1C1E` Inter Semi Bold 12.
- Sono l'unico bianco pieno della schermata, quindi fanno da punto di luce sul vetro scuro.
- Anche la card foto «Hai ancora molto da scoprire» resta chiara, e funziona da contrappunto.

**Tab bar di vetro.**
- È una pill flottante scura traslucida, con bordo luminoso sottile.
- La voce attiva «MyPoste» è una **pillola bianca piena** con icona e testo neri.
- Le altre quattro voci hanno icone ed etichette bianche.
- Ha contenuto sotto, cioè la fine del carosello Per te e il messaggio pubblicitario, quindi il vetro si legge.

**Tipografia.**
- Inter per tutto il testo: Bold 20 per i titoli di sezione, Bold 29 per le cifre, Semi Bold 16/18 e Medium 12/14 per il resto.
- Le icone sono in Material Symbols Rounded e Material Icons Round.
- La barra di stato è in SF Pro.
- Tutto il testo è bianco, con contrasti fra 12:1 e 19:1 sul fondale.

### Difetti visibili sulle due preferite, da rifinire senza stravolgere

1. **«Tutto il mondo Poste →» nella card «Hai ancora molto da scoprire».**
   - La segnalazione dell'utente è: link bianco su fondo chiaro, illeggibile.
   - **Negli originali WIP il link è `#0047BB`**, nodo `2369:26949` sulla blu e `2369:27159` sulla aurora. Sul fondo crema della foto (`#FAF4EB`) il contrasto misurato è **7,33:1**, cioè leggibile.
   - Quindi il bianco illeggibile che ha visto l'utente sta **in un'altra versione**: probabilmente una declinazione già fatta sulla page AI, o una resa in cui la card è stata velata.
   - Chi declina deve tenerlo **blu `#0047BB`** (link) oppure, se la card diventa scura, velare davvero la foto e mettere il link bianco. **Mai bianco su foto chiara.**
2. **Saluto a 22/24**, Inter Regular più Semi Bold, «Ciao, Francesca Romana».
   - La regola è 16/24: va ridotto.
   - Il contenitore «Greeting Container» è a **x = 5,5** con larghezza 402, quindi il testo parte a **x 22** mentre card e titoli partono a **x 16**: disallineamento di 6 px.
   - Il contenitore **sborda di 5,5 px a destra** del frame, perché il frame non ritaglia: è la fascia scura che si vede sul lato destro degli screenshot a 408 px.
   - Vale su tutte e quattro le varianti di tema.
3. **Home indicator nero su fondo scuro**: contrasto 1,59:1 sulla blu e **1,06:1** sulla aurora, cioè praticamente invisibile. Sui temi scuri va bianco.
4. **Freccia «←» di Operazioni e Per te (stato disabilitato)** al 35% di bianco: contrasto 2,1:1. È ammesso per un disabilitato, ma è al limite. Si può tenere, oppure portare al 45–50%.
5. **Vetro meno esasperato di glass+**:
   - blur 24 invece di 32–40;
   - bordo pieno 12–16% invece di un gradiente bianco 38% → 6%;
   - nessuna INNER_SHADOW di luce.
   - Rifinitura consigliata: blur 36, bordo a gradiente e inner shadow bianca al 18%. È un intervento di spessore, non di stile.
6. **Blu: linee oro su fondo blu.**
   - A rigore è «giallo su blu». Sono hairline ocra `#C8A242` e non giallo Poste `#EEDC00`, sono decorative, e all'utente piacciono.
   - Da tenere così: sottili, desaturate, mai `#EEDC00` e mai su testo o icone.
   - Il precedente da evitare è `1614:9112`, con icone gialle su blu (vedi sotto).
7. **Blu: il Patrimonio vale «256.786,78 €»**, mentre le altre tre varianti hanno «26.786,78 €». Probabilmente è voluto, perché il cliente Premium ha un patrimonio più alto. Se non lo è, è una cifra cambiata: da chiedere, non da correggere.
8. **Card «Hai ancora molto da scoprire» identica alla versione chiara**: foto su fondo crema, testo scuro. Sul tema scuro è l'unico blocco chiaro grande. Funziona come contrappunto, ma si può valutare una variante velata.
9. **Icone delle Operazioni bianche e non `#003575`**: corretto, perché sono temi scuri. L'eccezione dei temi vale.

---

## Descrizione delle altre varianti

### 1 · Home base gialla — `1811:7281`

**Palette.**
- Testata **gialla** `#EEDC00`/`#F0E56C` fino a circa y 300, che sfuma su neutro chiaro (`#F1F1F0`, `#F7F7F6`, `#F9F9F7`, circa 55% della superficie).
- Il giallo pallido misurato è 2,1%, sotto la soglia del 12%.

**Fondale.** È piatto: giallo in alto, grigio caldo sotto. Non ci sono macchie di luce.

**Card.**
- Card bianche piene, raggio circa 24, ombre morbide.
- Apple Bill è una card bianca che sporge sulla testata gialla.
- Patrimonio ha una card bianco-azzurra con un grafico a linee.
- Le quick action sono tessere `#F7F7F7`.

**Icone.**
- Le Operazioni sono **blu `#0047BB`**.
- La campanella è blu dentro una pill glass gialla.
- La tab bar è una pill bianca con la voce attiva **disco giallo** e icona e testo **blu**.

**Tipografia.**
- Il saluto è su due righe: «Ciao,» Medium 16 e «Francesca Romana» **Bold 24**, interlinea 28.

**Chiusura.** «Personalizza le consegne» con l'omino 3D e il pacco giallo 3D, card chiara e CTA pillola `#0047BB`.

**Problemi.**
- Saluto 24 e non 16/24.
- Icone `#0047BB` invece di `#003575`: non è un tema, quindi la regola vale.
- Card piatte, non vetro.
- Il giallo sfuma su bianco in testata: è il paglierino vietato, con la fascia di transizione intorno a y 300.
- Nella tab bar: giallo pieno con blu sopra, va bene.
- Le frecce del carosello sono dischi bianchi: ok.

### 2 · Disney cobranded «Posteitaliane × Disney» — `2364:25842`

**Palette e fondale.**
- Fascia di testata **gialla piena** `#EEDC00` con i loghi «Posteitaliane» (blu) × «Disney» (nero): giallo pieno con blu sopra, ok.
- Sotto c'è un fondale **navy notte stellata** (`#0E1643`, `#131A40`, `#0A1036`), con puntini di stelle e una scia diagonale luminosa.

**Card.** Vetro navy traslucido con bordo luminoso, nello stile delle due preferite. La card «Le tue carte Postepay» ha l'illustrazione **ufficiale** Trilli con il castello e resta invariata.

**Saluto.** «Ciao, Viola Sofia», **16/24**: corretto.

**Icone e tab bar.**
- Quick action a tessera di vetro con icone bianche.
- Tab bar di vetro con la voce attiva «MyPoste» in **oro `#F8CE7F`** su pill scura. È un colore di tema, e va conservato.

**Altro.** Il frame è corto (874) e si ferma alle Operazioni: «Il mondo Poste» finisce sotto la tab bar, sfocato, cioè è contenuto che scorre.

**Problemi.**
- La freccia «←» disabilitata ha contrasto 3,26:1.
- Il titolo «Il mondo Poste» sotto la tab bar è coperto per metà: è una scelta di presentazione, ma nella declinazione conviene far finire il frame con una card tagliata invece che con un titolo.
- Personaggi e marchi solo come asset ufficiali: in declinazione si clonano, mai ridisegnati.

### 3 · GIALLA piena — `2369:26643`

**Palette e fondale.**
- Fondale **giallo pieno** a gradiente lineare. I pixel dominanti sono `#F7E400`, `#EFDC00` e `#EDDB07`, dentro la gamma ammessa.
- Il giallo pallido misurato è 1,3%.

**Card.**
- Card **bianche piene** (`#FFFFFF`), raggio 24, con ombra `0 6 20 #1A1C1E` al 6%.
- Le quick action sono tessere `#F7F7F7`.

**Icone e tab bar.**
- Icone **blu `#0047BB`**, sia le quick action sia Libretti e Posta e Pacchi.
- Tab bar bianca con voce attiva pillola **blu `#0047BB`** e icona e testo bianchi.

**Tipografia.** Testi `#1A1C1E`, link `#0047BB`. Il saluto è a 22/24.

**Problemi.**
- **Giallo su giallo e giallo pallido**: la pill della top bar (campanella, cerca, aiuto) e i due dischi freccia di Operazioni e Per te sono vetro bianco al 65% sul giallo, e rendono giallino pallido `#F7F0A5`/`#F8F49A`.
- Card piatte, non vetro: sul giallo pieno il vetro non si legge. Qui la via glass+ è il **giallo pieno come campo** con card bianche piene, oppure un vetro bianco più opaco con un bordo netto.
- «valore totale» grigio `#6F7175` su card chiara: **4,39:1**, sotto AA per un testo da 12 px.
- Icone `#0047BB`: questo è il tema standard Poste, quindi la regola `#003575` si applica, o almeno va decisa.
- Saluto a 22.
- Greeting Container a x 5,5, che sborda di 5,5 px a destra.
- Home indicator nero su giallo: ok.

### 6 · ROSA — `2369:27270`

**Palette e fondale.**
- Il fondale è un'IMMAGINE rosa pastello (`#FFC0D2`, `#FFDBE5`, `#FFCBD9`) con un arco più chiaro in alto a sinistra e uno in basso.
- È un fondo liscio, senza luce viva.

**Card.** Bianche al 72–80% con BACKGROUND_BLUR 24: vetro leggero.

**Icone e testi.**
- Titoli di sezione, cifre e link sono **blu `#0047BB`**.
- Il chip PostePlus è giallo `#EEDC00`, su una card rosa trasparente.
- Tab bar vetro rosato con voce attiva blu.

**Problemi.**
- **Fuori brand**: glass_plus dice niente rosa o pesca da Revolut come fondale dominante. È la variante più lontana dal «deve dire Poste».
- Giallo PostePlus su card rosata, accettabile.
- «valore totale» a 4,53:1, al limite.
- Saluto a 22 e Greeting Container sbordante, come le altre varianti.

### Differenze fra le quattro varianti di tema

Le quattro condividono **lo stesso scheletro**, identico nodo per nodo:
- stesse card e stessi testi, 2073 px;
- stessa tab bar, un'istanza «Separate Search»;
- stesso carosello Per te con le card pubblicitarie (Pay&Dream, «Fai un gesto d'amore») invariate.

Cambiano solo:

| | fondale | vetro | testo e icone | titoli di sezione | tab attiva |
|---|---|---|---|---|---|
| Giallo | gradiente giallo pieno | nessuno: card bianche piene | `#1A1C1E` / icone `#0047BB` | neri | pill blu `#0047BB` |
| **Notte / Blu** | blu profondo con linee topografiche ocra e azzurre | nero 28–30%, blur 24 | bianco | bianchi | pill **bianca** |
| **Aurora** | navy quasi nero con aurora verde acqua e azzurra | bianco 10–12%, blur 24 | bianco | bianchi | pill **bianca** |
| Rosa | immagine rosa pastello | bianco 72–80%, blur 24 | `#1A1C1E` / blu `#0047BB` | **blu** | pill blu |

Sulla Blu cambiano anche il logo (appare «poste premium») e la cifra del Patrimonio (256.786,78).

---

## Altre versioni in WIP delle due preferite

- **`1614:9112` «Frame 35»** (585 × 1266, x 46113 y 10655): è il **precursore della Blu premium**.
  - Stesso fondale topografico blu, stessa immagine della Notte.
  - Saluto «Ciao, **Leonardo**» con il nome in **giallo**.
  - Icone delle quick action e campanella **gialle su blu**.
  - Chip «Pagamento ricorrente» giallo.
  - Viola «mai giallo su blu»: è il motivo per cui la versione Notte, con icone bianche e chip bianchi, funziona meglio.
- **`1394:8627` e `1394:8109` «Home»** (402 × 2109, x 38003 e 38434 y 12195): sono i **precursori scuri**.
  - Fondale navy con un bagliore verde e viola (8627 usa la stessa immagine della Notte).
  - Saluto e icone **gialli**, chip e PostePlus gialli, Castelnuovo del Garda.
  - Hanno ancora il titolo **«Situazione finanziaria»**, che non esiste più.
  - Sono l'antenato della Aurora, con giallo su scuro al posto del bianco.
- **`1394:1510` «Home»** (402 × 2489): versione scura della Home base, con saluto giallo e card di vetro scure.
- **`1923:7699` «Animazione dark»** (450 × 920, x 43478 y 12172): la Home scura dentro una scocca iPhone, con saluto e icone gialli. È l'animazione della versione scura.
- **Disney scura**: la **`2364:25842`** (la Disney clonata) è già la «Glass scuro · tema Disney», con fondale notte e card di vetro navy, cioè la Disney nello stile delle preferite. L'altra con lo stesso nome, **`2371:28203`**, è invece chiara (Up, cielo azzurro).
- In WIP **non ci sono** altre copie delle due immagini di fondale oltre a quelle elencate. Ho cercato per `imageHash` sull'intera page.

## Tabella dei problemi rispetto a regole.md e glass_plus.md

| problema | dove |
|---|---|
| Saluto non 16/24 | 1 (Bold 24/28 su due righe); 3, 4, 5, 6 (22/24). Solo la Disney 2 è corretta |
| Greeting Container a x 5,5, testo a 22 invece di 16, sborda 5,5 px | 3, 4, 5, 6 |
| Giallo pallido / giallo su giallo | 3 (pill della top bar e dischi freccia vetro bianco 65% su giallo); 1 (sfumatura giallo → bianco in testata) |
| Giallo su blu | 4, solo linee ocra decorative: accettato perché piace, tenerle desaturate. Precursori 1614:9112, 1394:8627 e 1394:8109: icone e saluti gialli su blu o nero |
| Icone `#0047BB` invece di `#003575` | 1 e 3 (Poste standard: la regola vale). 6 è un tema (si conserva). Su 4 e 5 le icone sono bianche: ok |
| Card piatte invece di vetro | 1, 3 (card bianche piene) |
| Vetro sotto la soglia glass+ (blur 24, bordo piatto, niente inner shadow) | 2, 4, 5, 6 |
| Contrasto | «valore totale» 4,39:1 su 3 e 4,53:1 su 6. Home indicator nero su 4 (1,59) e 5 (1,06). Frecce disabilitate 2,1:1 su 4 e 5 |
| Link «Tutto il mondo Poste →» | negli originali è `#0047BB` su crema (7,33:1). Il bianco illeggibile segnalato dall'utente non sta in questi originali: da non introdurre nelle declinazioni |
| Fuori brand (rosa dominante) | 6 |
| «Situazione finanziaria» | assente nei 6 clonati; presente nei precursori 1394:8627 e 1394:8109 |
| Sbordamenti | frame non ritagliati: il Greeting Container sborda di 5,5 px. Le Operazioni e il carosello Per te escono dal bordo ma sono ritagliati dal frame interno «Home» (voluto). La tab bar è dentro il frame su tutte e sei |

Screenshot di lavoro (non riportare gli URL): `scratchpad/ai/v4/P/wip7/`.
