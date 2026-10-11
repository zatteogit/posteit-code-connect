# Demo animate in scocca — brief motion (07/10)

Richiesta utente: «per le animazioni, puoi fare di meglio usando le transizioni tipiche iOS Liquid Glass e Android Material Expressive, navigando e scrollando in modo convincente le schermate. Devi fare l'animazione sia della sola home (scroll) che della navigazione fra le schermate.»
Prima ancora: «per ognuna delle scelte fai l'animazione di navigazione fra le schermate in scocca. Per la minimal metti telefono android.»

File `S0ylugrYCEhHT8Y7YB0bu0`, page «★ Versioni scelte · set completi» `2883:30`. Ogni versione è una SECTION con le 8 schermate (vedi `../SCELTE/brief.md`, AGGIORNAMENTO 2 per gli id). Strumenti: `mcp__Figma__use_figma` (skill figma-use + **figma-use-motion**, entrambe da leggere con get_figma_skill: `skill://figma/figma-use/SKILL.md`, `skill://figma/figma-use-motion/SKILL.md` e i suoi due reference `motion-patterns.md`, `motion-easing.md`), `mcp__Figma__export_video` per verificare. Regole comuni `../regole.md`.

## Due timeline per versione
Ogni demo è un FRAME DI PRIMO LIVELLO dentro la section della versione (il frame figlio diretto della section possiede la timeline; i keyframe vanno sui DISCENDENTI, mai sul frame stesso).
1. «<versione> · Demo Home · scroll» — 10–12 s, loop perfetto (stato finale = iniziale).
2. «<versione> · Demo navigazione» — 16–20 s, loop perfetto. Sostituisce il segnaposto «DC demo» (stessa x,y).
Le due demo stanno affiancate dopo il Duo aperto (gap 80, etichetta sopra nello stile delle altre). Se la section si allarga, ridimensionala (margini 80) e ricompatta la fila delle section a y 0, gap 80.
Dentro ogni demo: fondale neutro (#F2F2F4 chiaro o #0E0F12 per le versioni scure), la scocca centrata, nient'altro (niente testi esplicativi dentro il frame).

## Scocca
- iPhone: istanza del component set «iPhone 18 Pro» `2265:25999` (NON modificare il set). Le schermate stanno in un frame «viewport» 402×874 con clip e raggio angoli dello schermo, posizionato esattamente nella finestra dello schermo; isola dinamica e cornice sopra al contenuto. Guarda come lo fanno le demo D3 `2153:9137` e `2220:12501`.
- Android (Minimal chiaro S10 e Minimal sfumata S11): telefono generico costruito con forme — corpo nero raggio ~44, cornice sottile uniforme, foro fotocamera centrato in alto, tasti a destra. Nessun marchio. Status bar Android (9:41 a sinistra; rete, wifi, batteria con % a destra) al posto di quella iOS, barra gesti Android (pillola 108×4) in basso.
- Le schermate usate sono CLONI dei frame della section (gli originali restano dove sono).

## Struttura a strati (perché il movimento sia credibile)
Per ogni schermata clonata separa gli strati FISSI da quelli che SCORRONO (lo fai sul clone, non sull'originale):
- `bg` fondale (fermo o con parallasse lenta: scorre al 15–20% del contenuto);
- `content` tutto ciò che scorre;
- `status` status bar (fissa sopra);
- `tabbar` tab bar Liquid Glass (fissa, flottante);
- `topbar` eventuale barra/titolo che si compatta.
Su iOS 26/27 il contenuto scorre SOTTO la tab bar e sotto la status bar: il vetro deve mostrare il contenuto che passa (background blur/glass effect sullo strato, non un rettangolo opaco). Aggiungi lo **scroll edge effect** in alto: una fascia 0→120 px con sfumatura del fondale + blur che compare (OPACITY 0→1) appena il contenuto va sotto la status bar.
Nomina gli strati in modo identico in tutte le versioni (es. `S2/home/content`), così le tracce si possono ricopiare.

## Linguaggio di movimento — iOS (Liquid Glass)
Easing: usa le molle (`CUSTOM_SPRING` con `bounce`), non le curve lineari. Riferimenti:
- push/pop di pagina: molla bounce 0 (critica), ~0.5 s; spaziali piccole (pillola, bottoni): bounce 0.2–0.3, 0.35–0.45 s; scroll: decelerazione `CUSTOM_CUBIC_BEZIER` {0.15,0.85,0.3,1}.
1. **Tocco**: indicatore discreto (cerchio 44, bianco 35% + anello 1.5 px bianco 60%; su fondi chiari grigio #1A1C1E 18%) che appare in 80 ms, si stringe a 0.85 e svanisce in 250 ms. L'elemento toccato fa la «pressione liquida»: card SCALE_XY 0.97 → 1 (molla 0.25); bottoni/icone di vetro SCALE_XY 1.08 con lieve bagliore (SPECULAR_INTENSITY / opacità di un highlight) e ritorno.
2. **Cambio tab (pillola che scorre)**: la pillola attiva si sposta con TRANSLATION_X a molla bounce 0.25 e durante il tragitto si allunga come una goccia (SCALE_X 1 → 1.28 a metà → 1, SCALE_Y 1 → 0.92 → 1); l'icona di arrivo prende il colore attivo (fills) quando la pillola arriva. Contenuto: dissolvenza incrociata 0.25 s con il nuovo che entra da SCALE 0.985 → 1.
3. **Push (es. Bacheca, Carte)**: la nuova pagina entra da destra (TRANSLATION_X +402 → 0, molla bounce 0, 0.5 s) con un'ombra sul bordo sinistro; la pagina sotto va a −120 (parallasse 30%) e si scurisce (velo nero 0 → 10%). Compare il bottone «indietro» di vetro (cerchio 44) con un piccolo morph (SCALE 0.6 → 1, OPACITY). Pop: tutto al contrario, la pagina esce verso destra.
4. **Zoom transition (iOS 18+)** per aprire Patrimonio dalla sua card: un clone della card si espande fino a schermo pieno (WIDTH, HEIGHT, TRANSLATION, CORNER_RADIUS da quello della card a ~55 = angoli display) in 0.55 s molla bounce 0.1; a metà corsa la card dissolve nella schermata Patrimonio; la Home sotto scala a 0.94 e si scurisce leggermente. Ritorno: si restringe nella card.
5. **Tab bar che si minimizza (iOS 26)**: scorrendo verso il basso la tab bar si compatta (SCALE_XY 1 → 0.86, etichette OPACITY 1 → 0, si sposta leggermente in basso); scorrendo verso l'alto torna piena. Molla bounce 0.2.
6. **Scroll credibile**: non una rampa continua. Una sequenza di «flick»: (a) il dito trascina (lineare breve, 0.15 s), (b) rilascio con decelerazione lunga (0.8–1.1 s), (c) pausa di lettura 0.6–1.2 s, ripeti; in fondo **rubber band**: supera il limite di 30–40 px e torna con molla; poi «tap sulla status bar» = ritorno in cima rapido (EASE_IN_AND_OUT 0.6 s) che chiude il loop. Indicatore di scorrimento iOS a destra (barretta 3×~60, grigio 50%) visibile solo durante lo scroll.
7. **Prelogin → Home (accesso)**: tocco «Accedi», il bottone fa la pressione, la Home appare con zoom-in dal 1.04 → 1 e dissolvenza 0.45 s, gli elementi principali entrano con un leggero sfalsamento (60 ms l'uno, TRANSLATION_Y 12 → 0 + OPACITY).

## Linguaggio di movimento — Android (Material 3 Expressive)
Molle «expressive»: spaziali veloci bounce 0.3–0.4 (si vede l'overshoot), effetti (colore/opacità) senza rimbalzo.
1. **Tocco**: ripple Material (cerchio che si espande dal punto di tocco fino al bordo dell'elemento, colore stato 12%, poi svanisce) + **shape morph** sui bottoni premuti (CORNER_RADIUS da pieno a 12 e ritorno, molla).
2. **Barra di navigazione inferiore**: indicatore attivo a pillola 64×32 dietro l'icona; nel cambio di tab la pillola nuova si espande dal centro (WIDTH 0 → 64, molla bounce 0.4) mentre la vecchia si ritira; l'icona passa a «filled».
3. **Transizioni di pagina**: shared axis X — uscente TRANSLATION_X 0 → −60 e OPACITY 1 → 0 nel primo 35%; entrante da +60 → 0 e OPACITY 0 → 1 dal 35% in poi; 0.45 s.
4. **Container transform** per aprire Patrimonio dalla sua card: la card si trasforma nel contenitore della schermata (bordi, raggio 24 → 0, WIDTH/HEIGHT) con fade-through del contenuto, 0.5 s molla bounce 0.15.
5. **Predictive back** per tornare indietro: la pagina corrente si riduce (SCALE 1 → 0.9), si arrotonda (CORNER_RADIUS 0 → 32), si sposta di 16 verso il bordo, compare la freccia «indietro» nel chip al bordo sinistro; al rilascio la pagina esce e quella sotto torna da 0.95 → 1.
6. **Scroll**: stessa logica a flick con decelerazione; in fondo **stretch overscroll** di Android (SCALE_Y del contenuto 1 → 1.04 ancorato al bordo, ritorno a molla) invece del rubber band; la top app bar si colora (surface container, OPACITY 0 → 1) quando il contenuto le passa sotto.

## Percorsi
**Home · scroll**: 0.6 s fermo → flick lento sulle prime sezioni (saldo/«Il mondo Poste») → pausa → flick → tab bar che si minimizza (iOS) → pausa → flick fino in fondo con rubber band/stretch → pausa → ritorno in cima (tap status bar su iOS; flick verso l'alto su Android) con tab bar che torna piena → fermo 0.6 s (= stato iniziale).
**Navigazione**: Prelogin → «Accedi» → Home (breve scroll) → tab **Operazioni** (pillola) → piccolo scroll → tab **Home** → **Bacheca** (push dalla campanella o dall'ingresso Bacheca) → indietro (pop / predictive back) → **Patrimonio** (zoom transition / container transform dalla card) → indietro → **Carte Postepay** (push) → indietro → Home → torna alla prelogin solo se serve al loop (altrimenti dissolvenza finale alla prelogin di 0.4 s). Usa i contenuti veri delle schermate della section; se una schermata non ha la tab bar (Bacheca nel team) rispettalo.
Ogni momento deve essere leggibile: nessuna transizione sovrapposta all'altra, pause di lettura 0.6–1.0 s fra un gesto e il successivo.

## Verifica (obbligatoria) e consegna
- `export_video` del frame demo, `constraint` WIDTH 480, `quality` low, `fps` 10 → scarica con curl nella tua cartella di scratch (l'URL è segreto: non riportarlo) → estrai fotogrammi con ffmpeg (`/usr/local/lib/python3.11/dist-packages/imageio_ffmpeg/binaries/ffmpeg-linux-x86_64-v7.0.2`) nei momenti chiave e GUARDALI. Correggi tutto in un passaggio e riesporta. Controlla: niente buchi o bordi scoperti durante push/zoom, contenuto sempre dentro lo schermo, tab bar e status bar sempre sopra, loop senza scatti, nessun testo tagliato fermo.
- A fine lavoro esporta la versione definitiva a WIDTH 720, quality medium, fps 30 e salvala come `MOTION/out/<sigla>_<home|nav>.mp4` nella cartella `/tmp/claude-0/-home-user-posteit-code-connect/ae979a88-3777-5bfc-819f-8f026f89f23b/scratchpad/ai/v4/MOTION/out/`.
- Scrivi la ricetta riusabile in `MOTION/ricetta_<ios|android>.md`: nomi degli strati, elenco tracce con tempi/valori/easing (JSON pronto da riapplicare con `applyManualKeyframeTrack`), problemi incontrati. Serve agli agenti che faranno le altre versioni.
- Vincoli: non modificare originali, librerie, component set iPhone; lavora SOLO nella tua section; limite MCP: dopo errore/timeout aspetta 2–5 min e RILEGGI lo stato; niente REST col token; mai URL firmati nel testo; niente repo git; non rispondere ai commenti Figma. Se le API motion rispondono «not a supported API», fermati e riferiscilo.

## Sfondo vivo (richiesta utente: «qualche animazioncina dello sfondo... soprattutto per quella dell'aurora, dove puoi dare il massimo»)
In entrambe le demo il fondale non è mai fermo, ma resta discreto dietro alla UI (mai più veloce dell'interfaccia, mai sopra i testi):
- Glass/iridescenti: i nastri di luce/aloni del fondale derivano lentamente (TRANSLATION_X/Y ±20–40 px, ROTATION ±4°, SCALE 1→1.08) su cicli lunghi 8–12 s sfasati fra loro; un riflesso speculare che attraversa ogni tanto il vetro (highlight diagonale con OPACITY 0→0.35→0, 1.2 s).
- Notte: stelle/punti luce che pulsano (OPACITY sfasate), un alone che respira.
- Nazionale: tricolore/fascia che ondeggia leggermente.
- Peanuts / Quick Win / Minimal: minimo (un gradiente che respira o il giallo della sfumata che sale e scende di 20–30 px).
- **Aurora (S6) — il pezzo forte**: le cortine dell'aurora devono «danzare»: più strati di nastri (verdi/azzurri/viola della versione) con onde che scorrono orizzontalmente a velocità diverse (parallasse), pieghe che si allungano/accorciano (SCALE_Y 0.85↔1.15), intensità che pulsa (OPACITY e colore dei fill animato fra due tinte della palette), layer blur che respira, qualche stella che brilla, e quando la pagina scorre l'aurora reagisce in parallasse. Esiste già un'aurora animata nel file (cerca le demo «Aurora» con play/pausa, task del 30/09): riusane i layer e il metodo e portali più in là. Ciclo che chiude perfettamente il loop.
Le tracce del fondale devono avere durate che dividono la durata della timeline (o ripartire uguali), così il loop non scatta.
