

## Pezzo 1 di 4: dal 24/09/2026 16:41 al 30/09/2026 10:06

QUOTA E CANALE FIGMA
- Figma MCP sul piano Enterprise: 600 chiamate al giorno e 20 al minuto. Sei agenti in parallelo l'hanno esaurita il 24/09 alle 19:46.
- Regole pratiche: tetto di circa 45 chiamate per costruttore, al massimo 4 costruttori insieme, una schermata intera per chiamata. Il 25/09 ne sono state usate circa 250 su 600 al giorno.
- Gli agenti si sono anche fermati per il limite settimanale d'uso dell'account; in quel caso si riprende a mano.

SICUREZZA E VINCOLI
- Gli URL presigned di screenshot, export e upload di Figma sono segreti e non si riportano.
- Non si toccano gli originali della WIP né la libreria template: si clona.
- Se un controllo dei permessi nega un'azione, non si aggira. Matteo ha autorizzato il download dei video esportati con un controllo leggero da 12 fotogrammi.
- `rm` solo con percorsi assoluti, via `find … -delete`.
- Niente Routine o check-in sui PR (CLAUDE.md del repo).
- Nel testo sorgente c'è un token Figma: non va mai riportato.

RILEVATORE DEL GIALLO PALLIDO (paglierino)
- Un pixel è pallido se R>225, G>210, 70<B<205 e R−B>40. La soglia per fotogramma o schermata è il 12%.
- Si applica ai fotogrammi dei video estratti con ffmpeg e ai render delle schermate.
- Le dissolvenze fra una schermata bianca e una gialla generano paglierino, fino al 48% dello schermo. Si sostituiscono con movimenti: l'esito sale dal basso, il cambio profilo scorre da destra come uno swipe, i pulsanti entrano con un piccolo scorrimento.
- Anche il vetro bianco semitrasparente sul giallo diventa crema: sul giallo le pillole e le card vanno in bianco pieno.

FIGMA MOTION
- Testata compatta nascosta in ogni schermata lunga, pronta per lo scroll.
- Molle iOS senza rimbalzo (un filo solo sugli elementi piccoli). Scroll decelerato in 1,2–1,8 s con rimbalzo in cima, status bar che compare scorrendo, dito della demo con un flick breve.
- Risposta al tocco 0,2–0,35 s; entrate 0,45–0,6 s; sfalsamento 40–60 ms.
- Ambiente solo nel pre-login, con ciclo ≥6 s.
- Difetti già corretti nel sandbox: la schermata sotto che si intravedeva a fine scroll, lo swipe che andava oltre l'ultima card, il taglio netto della fascia della status bar.
- L'export dei video lunghi o grandi da Figma va spesso in timeout. Ripiego: 440 px, oppure export a mano da Figma.
- Motion non ha prospettiva 3D: l'apertura «a libro» del Duo non si fa in Motion.

RENDER 3D DELL'APERTURA DUO (fuori Figma)
- Schermate esportate da Figma con i bezel Apple, montate in Chromium del container con prospettiva CSS 3D (rotateY), registrate fotogramma per fotogramma a 30 fps. MP4 per la presentazione, GIF a 30 fps caricata in Figma (con colori ridotti).
- Versione B frontale: prospettiva 3400.
- Scocca 3D, versione finale:
  - due metà con circa 3 mm di spessore in scala, fianchi in titanio blu con riflesso che cambia con la rotazione;
  - dorso cilindrico che da chiuso diventa la costa, modulo fotocamere generico senza mela, ombra di contatto a terra;
  - eliminati i filetti e le righine sulla piega e il filo bianco di 2 px che veniva dal ritaglio dello schermo sinistro.
- Continuità, regola delle fonti Apple:
  - lo schermo esterno ricompare identico, alla stessa scala e allineato al pixel, nel pannello DESTRO dell'aperto, e resta nitido;
  - il contenuto nuovo («Il mondo Poste») entra nel pannello sinistro;
  - lo schermo esterno non si sfoca mai;
  - il telefono resta fermo mentre si apre e il ricentraggio avviene prima della messa a fuoco.
- Blur v6, misurato sul video Apple:
  - niente dissolvenza fra un'immagine sfocata e una nitida;
  - raggio animato da 18 px a 0 in circa 0,33 s (circa 9 fotogrammi), con curva che accelera alla fine;
  - luminosità da −34% a 0 in circa 0,4 s, che parte un attimo prima;
  - scala da 1,06 a 1;
  - parte circa 0,3 s dopo l'assestamento del telefono.
- Cambio tema nella sequenza: le grafiche si scambiano solo mentre sono entrambe sfocate (circa 0,8 s), prima il pannello destro e il sinistro 0,1 s dopo. È un'interpretazione nostra: Apple non ha un riferimento per il cambio tema.

GEOMETRIE DEI DISPOSITIVI
- **iPhone 18 Pro:** bezel con schermo 402×874, ritaglio con raggio 60. La scocca vecchia, usata nei tour, aveva schermo 402×855.
- **iPhone Duo, dai bezel di Matteo:**
  - aperto 951×669, orizzontale, piega verticale a x≈475;
  - chiuso 465×677, poi usato 466×678; angoli asimmetrici (quasi dritti sul lato cerniera), foro fotocamera in alto a destra, lasciato libero un quadrato di 60 pt;
  - le prime stime, 626×890 e 466×678, erano sbagliate.
- **Griglia Duo** (regola di progetto, interpretazione nostra dalle fonti):
  - aperto: contenuto a sinistra 24–463 e a destra 487–843; 24 dal bordo, 24 prima della barra, 12+12 sulla piega; 4+4 colonne con gutter 16; titoli e prime card allineati fra i due pannelli; niente di cliccabile sulla piega;
  - navigazione: una sola barra verticale a DESTRA (ora e stato in verticale, azioni, tab solo icone, Cerca), mai due; la fotocamera del chiuso sta nella barra;
  - chiuso: una colonna da 16 a 366, 4 colonne da 75,5.
- Fonti dello studio: Apple HIG «Designing for iPhone Duo», i Tech Talk 111466 e 111463 (citazione: «elements like alerts move to the trailing side»), M3 layout, Android fold-aware, Microsoft Surface Duo.

TRAPPOLE TROVATE
- Le cifre tabulari negli importi non si impostano da script: vanno messe a mano in Figma.
- Il componente status bar «chiara (testo bianco)» in BACKUP rende il testo nero per le variabili legate. Nelle copie è corretto a mano; nella barra verticale Duo scura ora e Wi-Fi sono stati staccati dalla variabile.
- Uniformare un corpo da 13,74 a 14 px ha mandato a capo «Tutto il mondo Poste» in una casella fissa, con la freccia rimasta sulla prima riga (7 casi, corretti).
- Il grafico 3D del Patrimonio ha un fondo bianco incorporato: sul navy diventa una piastra, quindi nella Glass scura è spento.
- Gli asset 3D (ufficio, busta, bolletta, euro, calendario) sono stati ricaricati trasparenti. Sui campi gialli si usa la versione «adesivo fustellato» (bordo bianco che segue la sagoma, ombra leggera).
- Nel file non esistono in 3D trasparente il pacco, il salvadanaio e la carta.
- Il logo Poste in negativo non esiste come componente: è reso bianco sovrascrivendo i colori.
- La rimozione di «Situazione finanziaria» ha lasciato un po' d'aria in 30 schermate senza auto-layout.

SPECIFICA DEL GLASS+
- Superfici al 45–58% con blur 32–40, filo di luce a gradiente sul bordo, doppia ombra, fondale vivo sotto card, testata e tab bar flottante.
- Il glass precedente era bianco all'80% con blur 12 e si leggeva flat.
- Ritaglio dei personaggi nelle card: bordo 60–150 px dentro la card, con sfumatura.

TIPOGRAFIA DEL PONTE ATL/BTL
- Fatto: l'Annual Report 2025 usa Helvetica Neue LT Std. Il materiale di sportello è in Arial, il logo in Univers.
- Sostituto dichiarato: Archivo, perché Helvetica Neue non è su Google Fonts.
- Il corsivo manoscritto ha il segnaposto «Nothing You Could Do».


## Pezzo 2 di 4: dal 30/09/2026 10:07 al 07/10/2026 11:34 (sessione Redesign App Poste, file Figma S0ylugrYCEhHT8Y7YB0bu0)

VETRO NATIVO (file glass_nativo.md in scratchpad/ai/v4/, insieme a regole.md e glass_plus.md): due livelli stessa misura/raggio. «Fill + Shadow» sotto: 4 fill (#000 25%, #FFF 25%, #444 60% LINEAR_DODGE, #F8F8F8 20% LUMINOSITY) + 4 drop shadow (una morbida 2%, tre sottili LINEAR_BURN per il bordo). «Glass Effect» sopra: nessun fill, effetto {type:'GLASS', radius:6, refraction:0.7, depth:30, lightAngle:0, lightIntensity:0.25, dispersion:0.2, splay:0.2} + 3 inner shadow. Scrivibile via API. Adattamenti: fondo scuro/saturo → sostituire i 4 fill con un velo nella tinta del fondo al 20% (navy #0B1A3A); chiaro → fill Apple invariati; giallo pieno → bianco 97% con solo Glass Effect (vetro trasparente sul giallo = crema/paglierino; al 90% veniva #FBF9E6). Trappole: immagini sotto il vetro nativo vengono sfocate (grafico Patrimonio portato sopra); blend ereditato dal kit rende la pillola gialla pallida/sporca → blend normale; su fondo bianco il vetro quasi non si vede (servono macchie di luce dietro); sui controlli piccoli scuri tende al grigio.
DUO / APPLE: kit nel file: schermo 402×874 raggio ~62; Dynamic Island 94×36 tra y14 e y50 (in rete 126×37, tenuta la più larga come rispetto); status bar 62, safe area 62 sopra/34 sotto. Header Cielo: lastra staccata 20pt dai lati, angoli alti r42 (62−20, concentrici), bassi r28, alta 124 (scroll 106, logo scala 0,78), logo a y72; bottoni pillola 36→40 per aree tocco 44×44. Smart Animate: stessi nomi layer nei tre stati. Duo aperto: due schermi separati con canale 8–10px → far passare i fondali sopra la cerniera; specchiare fondali senza ribaltare personaggi/loghi. Lente camera esterna Ø37 in alto a destra (display interno senza fori). Duo chiuso: non duplicare campanella/cerca/aiuto fra contenuto e barra verticale. Status bar: nera su testata gialla, wifi/batteria abbassati 4px per restare sul fondo scuro.
TAVOLE DUO (ricetta pilota): portrait aperto 669×951 con tab bar orizzontale in basso, fascia piega 24px dalla guida page D; tenda = display ESTERNO ruotato orizzontale ~678×466, camera esterna su lato corto (assunta destra in basso, cerniera a sinistra — da confermare), contenuti in alto/controlli in basso; laptop = display interno con piega orizzontale, due metà ~669×475, widget PST in alto, controlli in basso (1G/1S/1M/1A/5A, «Apri in app», «Imposta avviso di prezzo»), piega segnata come guida fuori UI. Niente scocca, niente angoli. Fonti: Schlegel gist iPhone Duo Q&A, Crosley «Designing for iPhone Duo», Apple Newsroom «Apple unveils iPhone Duo», TidBITS, dev.ua. Widget PST: 24,68 € +0,78% chiusura 05/10 (Economia Italia), min 24,38 reale, max 24,71 plausibile, nota «Dati illustrativi · chiusura 05/10»; orari 09:00·13:00·17:30 e curva illustrativi.
SPEC ANIMAZIONI v2: due curve (pagine morbida senza rimbalzo 0,5 s; controlli vetro con leggero rimbalzo 0,35 s); un gesto alla volta con pause; tocco = pallino discreto, si gonfia solo il vetro toccato; push standard iOS, un solo zoom card Patrimonio→pagina; cambio tab: contenuto cambia subito, si muove solo la pillola; tab bar che si compatta scorrendo (iOS 26); Android solo pattern M3 (fade through tab, slide laterale, container transform, back predittivo una volta); sfondo vivo lento (Aurora la più ricca); stessa coreografia per piattaforma. Fonti WWDC25 «Meet Liquid Glass» (219), 323, 284; conor.fyi liquid-glass-reference; pub.dev material_expressive.
FIGMA/API: la REST (token dell'utente) serve solo per leggere (nodes, images, comments GET/POST reply {"message","comment_id"}, versions, nodes?version=) e per rispondere ai commenti; le scritture vanno via MCP use_figma. Gli agenti in background NON possono usare la REST (bloccati dal controllo permessi); servirebbe una regola di permesso Bash verso api.figma.com impostata dall'utente. MCP rate-limited: lotti grandi, rileggere lo stato prima di ripetere. Non si possono spostare nodi fra file via API; non si ripristinano versioni via API. GIF in Figma: ferme nell'editor, animate solo in presentazione; il renderer screenshot non le disegna. Limite upload Figma 10 MB. Spostare stati prototipo in altra sezione fa perdere i link (ricreati a mano). Risposte commenti con prefisso «Claude: fatto — …»; verificare l'abbinamento risposta/commento prima di pubblicare.
DATI: standard Patrimonio 26.788,00 € (conto 12.987,89 + carta 1.676,23 + buoni 12.123,88); Notte 256.786,78 € (conto 112.912,55; liquidità 45%, buoni 17%, investimenti 25%, previdenza 13%); Nazionale 284.867,22 € (conto 262.167, ~92% liquidità); Minimal Gianluca 87.867,22 € chiara/scura, 284.867,22 € premium, carta 867,22 €. Colori: rosa tema #A8124F, Peanuts rosso #D6182E, blu mare pirati #127ED5, verde «Eseguito» #00794C, Operazioni scura #111822, Glass scura A7 fondo (12,14,18), frecce promo #1A1C1E, #03338F (riservato a Punto linea campo ma usato in Quick Win/Minimal/Home rifinita).
VIDEO: showreel = pagina web 3D + timeline in codice, render Playwright→ffmpeg; 1140 fotogrammi nella v9.


## Pezzo 3 di 4: dal 2026-10-07 alle 11:35 al 2026-10-08 alle 19:40 (lo chunk3.txt è stato letto per intero, righe 1-2570)

**Figma, API e quote**
- Plugin API via `mcp__Figma__use_figma` con `skillNames` «resource:figma-use» (più figma-generate-design).
- La quota MCP è di **600 chiamate al giorno** per il seat Full Enterprise ed è condivisa fra tutti gli agenti.
  - Mitigazione: letture ed export via REST, con retry e sleep sui 429 e un nodo per richiesta (le richieste in batch si bloccano). MCP solo per scrivere, a blocchi grossi, massimo circa 100 chiamate per agente.
  - Il token di Matteo serve solo per leggere ed esportare: si passa inline e non va mai in file o report.
- Commenti:
  - risposte via `figma.comments.reply({uuid,message})`; l'uuid si legge dalla REST;
  - la REST non può risolvere i thread: vanno spuntati a mano.
- Motion:
  - keyframe con `applyManualKeyframeTrack({type:'PROPERTY',name},{keyframes:[{timelinePosition,value:{type:'FLOAT',value},easing}]})`;
  - easing disponibili: LINEAR, EASE_OUT, HOLD, CUSTOM_CUBIC_BEZIER, CUSTOM_SPRING;
  - Motion non anima i livelli dentro un'istanza: per questo la scocca contiene una copia dello schermo, da rifare se lo schermo cambia;
  - Motion è solo 2D (niente prospettiva);
  - `export_video` a scala 2 va spesso in timeout: si esporta a segmenti, oppure si monta la scocca fuori da Figma.
- Maschera del logo: nel logo di libreria a 265 px la «P» finisce a 28,6 px e la «o» comincia a 29,0. La maschera deve partire da 28,6.
- Cronologia versioni: tutti i salvataggi automatici risultano a nome di Matteo (agenti e GPT compresi), quindi non distingue chi ha fatto cosa.

**Icone nel testo**
- Le icone erano glifi dentro il TEXT («visibility Saldo»): vanno separate in un nodo proprio e centrate in auto-layout.
- Il font SF non era installato e Figma ridisegnava la stringa vecchia: si è passati a SF Pro.
- Una sola famiglia d'icone per set: Material Symbols Rounded.

**Tab bar a capsula, standard uniformato**
- Capsula 362×62, a 20 pt dal fondo, raggio 31.
- 5 slot da 70,4, con margine laterale di 5 pt.
- Pillola attiva 70×54.
- Icona 24, label 10 pt Semi Bold. «Operazioni» deve avere almeno 8 pt di margine per lato.
- Quick Win resta a barra piena.
- Glass chiara e Big Hero 6 hanno icone a 16.

**Duo, specifiche Apple (HIG «Designing for iPhone Duo», Tech Talk 111461/111463)**
- Barra verticale larga 84. Stato 48×86 a (879,24) sull'interno.
- Esterno: lente in cima, stato a y 74. Verticale: stato a (541,24).
- Griglia 24–463 / 487–843, piega a x 475, area sicura 0–867. Caroselli tagliati a 867 (scelta dell'assistente, non una misura Apple).
- Tessere da 356 (Quick Win 215). Minimal e Peanuts ricomposte con tessere da 211,5 e gap 16.
- Raggi misurati sul render, non dichiarati da Apple: interno 54, esterno 7,5 (lato cerniera) / 60 (lato libero), scocca 76; `cornerSmoothing` 0,6.
- La fascia gialla deve coprire tutto il blocco stato: fino a 128 sugli aperti, 178 sui chiusi.

**Status bar Android (fonte AOSP)**
- Pixel 8 shiba, telefono 402:
  - 420 dpi, barra 132 px = 50,3 dp;
  - foro Ø 27,6 dp centrato a y 25;
  - ora a 30,7 dp dal bordo, icone a 34,7 dp dal bordo destro;
  - ora 14 sp in Roboto Medium, Wi-Fi e rete 15 sp, batteria 7,8×13, 6 dp di stacco.
- Pixel Fold felix:
  - esterno 466×678: 50,7 dp, foro Ø 27,8;
  - interno: 41,9 dp, senza foro;
  - inset 23,05 / 27,05.
- Tenda (StandBy): nessuna status bar.
- Piega dello scroll del Pixel 8 (412×915): circa 893 px a larghezza 402.
- Status bar iOS usata sulle Minimal: 402×62, senza fondo, a y 0.

**Vetro (`RICETTA_VETRO.md`)**
- Il filo nero nasceva dal kit Apple: un'ombra dura in Linear Burn dentro «Fill + Shadow».
- Va spenta e sostituita da un filo di luce interno bianco da 1 px: 14% sulle versioni scure, 60% su quella chiara.
- Nelle pile solo la card davanti è in vetro; quelle dietro hanno superficie piena e si vedono per 14-16 px. La card davanti ha un'ombra verso l'alto e un filo di luce in cima.
- Lo sfondo delle Glass va allargato oltre i bordi dello schermo, altrimenti il vetro rifrange il vuoto e si scurisce.

**Carte Zenit**
- L'importo è un vettore «500,00 €». Nella pila del Pwallet si porta a opacità 0 (non hidden: altrimenti il logo Mastercard si sposta) e sopra si mettono come testi «Saldo disponibile» e «••••,•• €».
- Nella pagina Carte si usano le carte overview (logo + «****1234»), perché la variante detail `data-hidden` nasconde il logo. Il saldo vero sta solo sotto la carta.

**Canone dei dati**
- Standard: «Francesca Romana».
- Patrimonio Standard (valori fissati dall'assistente), totale 38.438,00 €:

| voce | valore | quota |
|---|---:|---:|
| Liquidità | 14.664,12 € | 38% |
| Risparmio | 12.123,88 € | 32% |
| Investimenti | 8.450,00 € | 22% |
| Previdenza | 3.200,00 € | 8% |

- Premium: 256.786,78 €.
- Carta: 1234.
- Bacheca: 17 messaggi.
- Appuntamento: «Prenotazione · MB601 · 08 Ott 2026, 15:30 · VIA RENZO DE FELICE SNC 2 · Vai al dettaglio».
- 5 promo online:
  - «Hai un Conto o una Evolution?»;
  - «Spedisci da casa in un attimo»;
  - «Postepay Pay&Win»;
  - «Poste Vita»;
  - «PEC Postecertifica».
- Banner in testa alla Home: «Per te nuove funzionalità per gestire le notifiche relative alle fatture Fibra o bollette Energia.» · «Scopri di più».
- Patrimonio del Giallo: Risparmio #93A7B8→#5C7387, Investimenti #EEDC00→#8A6A00, Previdenza #02BBAC→#00857A.
- Ticket 3D: 71×100, specchiato, a filo del margine destro (46 istanze).
- Stacco fra i moduli della Home Nazionale: 40 px.
- Ritmo delle Bacheche Glass: 12 px.

**Motore video**
- HTML/CSS 3D renderizzato con Playwright/Chromium e montato con ffmpeg in 3 passate (bg, dev, top).
- 60 fps, DSF 1,6 → 2560×1600, 4 worker a circa 60 fotogrammi al minuto.
- Non consuma token.
- Si possono ri-renderizzare solo tratti di fotogrammi.
- Nel pacchetto AE i telefoni sono una passata video colore + matte (il 3D CSS non si ricostruisce in AE). Fondo, alone, titoli, logo e audio sono modificabili.
- Gli script JSX non sono mai stati provati in After Effects: solo controllo della sintassi.

**Trappole del video già pagate**
- Il crossfade fra lo schermo nativo e il composito prospettico produce il «doppio bordo».
- Blur e velo vanno misurati sull'immagine (sinistra/destra a schermo), non nelle coordinate della faccia specchiata.
- La fascia della status bar va mediata su un tratto lungo di pagina, o lampeggia.
- Le ombre si calcolano da un percorso precalcolato, non dal riquadro proiettato.
- Un cerchio ritagliato dallo schermo diventa un rettangolo.
- Encoding UTF-8 degli accenti nei titoli (bug del primo render v23).
- Per fare spazio sono stati cancellati circa 13 GB di fotogrammi intermedi v13-v15.


## 08/10/2026 19:49 → 11/10/2026 21:12 (pezzo 4 di 4, l'ultimo in ordine cronologico)

**Vetro: regola di fattibilità** (in `zenit/rollout/RICETTA_VETRO.md`)
- iOS: si usano solo `.glassEffect(.regular / .clear)` più `.tint()`, `interactive`, ombre senza spread, `strokeBorder` (anche a gradiente), materiali standard, `RadialGradient`, `.blur()`.
- Rifrazione, profondità, dispersione e frost NON sono esposti dall'API.
- Il vetro di tab bar e pulsanti di sistema non si tinge e non accetta bordi custom.
- «Don't use Liquid Glass in the content layer» (HIG Materials): le card in vetro sono una scelta custom, fattibile ma fuori guideline. La citazione HIG è stata letta da una copia e va ricontrollata sulla pagina ufficiale.
- Android: nessun vetro nativo. Solo blur di sfondo con la libreria Haze (Android 12+, ripiego semitrasparente sui dispositivi più vecchi) più tinta, bordo e ombra. Gli shader AGSL richiedono Android 13+.

**Valori del kit Apple Regular in Figma**: refraction 0.7, depth 30, dispersion 0.2, splay 0.2, light 0.25, frost 7 (valore di sistema su tutti i componenti). Il «16» era una scelta nostra e rendeva le card più opache.

**Luci interne del team** (set scuri 05, 06, 07): INNER #E6E6E6 r30 più 2× #282828 r10. Sul Nazionale sono state tolte perché creavano aloni.

**Tinte per tema, ultimo stato noto**

| Tema | Tinta |
|---|---|
| 04 Glass chiara | #EEDC00 6% |
| 05 Glass scura | neutra + ciano #7CACC0 7%; velo #999999 17% Luminosity TOLTO; filetto #444447 1 px interno |
| 06 Aurora | nessuna tinta |
| 07 Notte | sfondo #08182F + immagine al 60%; card nero 28% |
| 08 Rosa | #FF6BAD 6%, poi velo rosa 12% e card piene #FFF4F8 |
| 09 Giallo | bianco 10% |
| 10 Nazionale | #2F7BEA 10% / blu notte trasparente |
| 11 Peanuts | #4FB3F6 7% |

- Fondo blu notte sotto il vetro delle card scure: #0B1A3A al 20%.
- Pile scure: la card davanti ha base al 94% nel colore del fondo.
- Aurora: fondale vivo del team (base #061944, continuazione specchiata) solo sulla Prelogin, più velo blu notte al 24%. Le altre schermate usano #0D1721 con l'aurora scura.
- Glass scura: gradiente navy #101B28→#0B121B.

**Luce della pillola**
- Bagliore della pillola: `.shadow(color: .yellow.opacity(0.55), radius: 7)`.
- `RadialGradient` giallo sopra il vetro e sotto il testo.
- `strokeBorder` con gradiente radiale: il bordo è giallo vicino alla pillola.
- La pillola deve essere gialla per fare luce.

**Campanella D**
- Glifo convertito con `figma.flatten([text])`, poi `figma.subtract([vec, ellipse])` dentro un contenitore 24×24 in layout NONE, posizionato ABSOLUTE sopra il glifo originale. Il glifo originale va reso trasparente con fill opacity 0, non con `visible=false`, che fa collassare il layout.
- Pallino da 10, blu nel chiaro e giallo nello scuro, senza bordo.
- Luce radiale sulla capsula più tratto di bordo luminoso.

**Icone del kit**: le istanze del kit usano blend LINEAR_DODGE/LINEAR_BURN (vibrancy), che altera i colori: #EEDC00 rende #FFFF50. Impostare PASS_THROUGH/NORMAL. Fatto sulle barre in alto e sui campi; la tab bar è stata lasciata.

**Regole della Base Glass**
- Tipografia: Inter, 19 stili «Base Glass/…» più «Titolo sottosezione» Semi Bold 17/22.

| Ruolo | Stile |
|---|---|
| Titolo pagina | Bold 28/34 |
| Saluto | «Ciao,» Regular 20/26 + nome Bold 28/34 (prima: 16/22) |
| Titolo sezione | Bold 20/26 |
| Titolo card | SB 17/22 |
| Titolo tessera | SB 16/21 |
| Importo grande | Bold 34/40, decimali SB 20 |
| Importo tessera | Bold 28/34, decimali 18 |
| Testo | Regular 14/20 |
| Testo forte | SB 14/20 |
| Link | SB 14/20 + icona freccia |
| Etichetta operazione | Medium 13/16 |
| Didascalia | Medium 12/16 |
| Pillola | SB 12/16 |
| Nota legale | Regular 10/13 |

- Duo scalati al 95%.
- Angoli: card e tessere 24; tile Operazioni e messaggi Bacheca 20; elementi interni 12; pillole, bottoni e barre a capsula.
- Spaziature:
  - margini 16;
  - 32 fra sezioni (24 fra le figlie del Pwallet);
  - 12 da titolo a contenuto;
  - padding card 16;
  - 12 fra tessere;
  - tessere compatte 105×110 con padding 12;
  - header → contenuto 16, 24 in Home;
  - spazio per la tab bar 112.
- Contrasti: verde di stato #00805A sui chiari, #00AC6C sugli scuri. In Bacheca: pilloline verdi per Pagato, Inviato, Ricevuto, Verificato; ambra per «Da pagare».
- Icone Material Symbols Rounded: 14 nelle pillole, 18 frecce link, 20 accanto ai titoli e nei campi, 24 tab bar e barre, 28 Operazioni.
- Frecce di scorrimento: capsula di vetro 72×28, chevron 18, freccia disabilitata al 30%. Aree di tocco 44×44 non sovrapposte. Icona delle tessere Operazioni a 12 dall'alto.
- Pile del Pwallet: la carta dietro scende 24 px con angoli inferiori 0; ombra a terra solo sull'ultima.
- Sfumatura gialla della Home: giallo pieno fino a 8 px sotto il nome, poi dissolvenza 70 px.
- Fondo header della Bacheca: vetro 402×118, 12% a riposo, 100% in scroll.
- Barra azioni Minimal: capsula h44, raggio 22, icone 24, larga 132 o 176, a 16 dal bordo e 72 dall'alto.
- Regola pillola/titolo: il titolo nomina, la pillola classifica, massimo una pillola per card.
- Spazio non separabile prima di «€».

**Motion di Figma**
- Le tracce stanno in `node.manualKeyframeTracks` come `{PROP:{keyframes:[{timelinePosition,value:{type,value},easing}]}}`. Tracce indicizzate: `fills:{'0':…}`, `effects:{'0':{RADIUS:…}}`.
- L'easing di un keyframe vale sul segmento che arriva a quel keyframe.
- Per copiare tracce fra nodi bisogna togliere gli id dei keyframe, altrimenti fallisce in silenzio.
- I figli dentro un GROUP non si animano: prima `figma.ungroup`.
- Durata: `frame.setTimelineDuration(frame.id, dur)`; `timelines` è in sola lettura.
- Export: `mcp__Figma__export_video` (nodeId, quality, fps, constraint SCALE).
- Fogli di fotogrammi con `motion1c/sheet.py` e ffmpeg in `/usr/local/lib/python3.11/dist-packages/imageio_ffmpeg/binaries/ffmpeg-linux-x86_64-v7.0.2`.
- Le scocche contengono COPIE delle schermate: vanno riaggiornate a mano.
- In auto-layout togliere o nascondere un figlio sposta il layout: usare opacity 0.

**Tooling**
- `use_figma`: skillNames «resource:figma-use», si carica con ToolSearch «select:mcp__Figma__use_figma,mcp__Figma__get_screenshot». È transazionale, timeout 60 s, ritorno massimo 20 kB. Un timeout può aver applicato tutto e può lasciare il runtime bloccato: rileggere lo stato prima di rieseguire.
- Impostare `figma.skipInvisibleInstanceChildren=false` per i censimenti.
- Le regex con   rompono il parser: usare `new RegExp`.
- `strokeWeight` e `fontName` possono valere `figma.mixed`.
- Gli array di fills ed effects sono copie: confrontare per tipo.
- `findOne` non esiste sui TEXT.
- Render REST: `python3 -I ../comments/r2/get.py <token> "<ids>" <scale>`, eseguito da `scratchpad/glassfix`, con retry.
- Commenti: GET/POST `/v1/files/:key/comments`, risposte nello stile «Claude: fatto — …». Da script non si risolvono: vanno spuntati a mano.
- Nodi cancellati: `/versions` e `nodes?version=`.
- Il token Figma passato inline NON va riportato.
- Codice dinamico in use_figma: `new (Object.getPrototypeOf(async function(){}).constructor)('RUN', src)`.

**Connettore Figma**: si è disconnesso più volte (10/10 pomeriggio, 11/10). Quando si riaggancia dopo un timeout, la sessione già aperta può non ricaricare i tool: spegnere e riaccendere il connettore o aprire una nuova sessione.

**Multidevice**
- Il lampeggio delle ombre veniva da Chromium, che scattava il fotogramma prima di disegnare lo strato dell'ombra. Ora il renderer attende il disegno e uno script rifà i fotogrammi sospetti.
- Lo script di smussatura delle ombre della v24 non era mai stato salvato.
- L'export video del fondale animato da Figma andava in timeout: si sono usati 40 frame statici.
- La resa al pixel richiede Playwright 1.56.1.

**Restyling poste.it**
- Motore con temi TH {gl, qw, mn}. Il fill del vetro Glass è `[white@a, #dddddd COLOR_BURN, #eedc00 DARKEN]`.
- Sfumatura: giallo, poi colore della campagna al 30% (home #ED6FD5, gamma #CFAB1C, prodotto giallo #F9E21F), poi fondo. Il viola #5D2EFF dà una banda marrone.
- Creatività ancorate a sinistra.
