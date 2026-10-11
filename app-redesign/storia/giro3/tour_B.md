Realizza un «TOUR COMPLETO» animato in scocca iPhone con Figma Motion per le sezioni indicate sotto (page «AI» 1995:14, file Figma S0ylugrYCEhHT8Y7YB0bu0). Il design lead vuole che le demo facciano vedere TUTTE le schermate realizzate, non solo pre-login e Home. Nomi dei livelli in italiano.

Leggi prima /tmp/claude-0/-home-user-posteit-code-connect/ae979a88-3777-5bfc-819f-8f026f89f23b/scratchpad/ai/v3/demo_prompt.md (strumenti, helper motion3.js validato, regole del movimento, verifica video) e guarda gli script delle demo riuscite in v3/dR/ (prelude.js, body_mm.js…) e v3/demoB/ng1.js: il tour ne estende la struttura.

TOUR PER STILE (~38–45 s, un frame 439×897 per sezione, nome «<prefisso> · demo · Tour completo»), in quest'ordine, con le schermate CLONATE dalla sezione (mai modificare le originali):
1. Pre-login (ambiente dai fotogrammi t0/t1/t2, 3 s) → tap su «Accedi» → transizione con la firma dello stile (0,5–0,6 s).
2. Home Poste: flick e scroll con la testata compatta, ritorno in cima (6 s).
3. Tap su «Scopri di più» di Situazione finanziaria → PUSH iOS (la nuova schermata entra da destra, la precedente arretra a sinistra del 30% con un velo scuro del 10%, molla EZ.ios 0,5 s) → Patrimonio con uno scroll breve (4 s) → «indietro» (pop inverso).
4. Tap sulla tessera Carte del mondo Poste → push → Carte Postepay (3 s, uno swipe sul carosello delle carte se c'è) → indietro.
5. Tap sulla tessera Posta e pacchi → push → Posta e pacchi (3 s) → indietro.
6. Tap su «Bonifico SEPA» nelle Operazioni → Operazione eseguita con la firma dell'esito dello stile (3 s) → «Torna alla home».
7. CAMBIO PROFILO (dimostra le versioni): un cartellino in alto «Profilo: Personalizzata» / «Premium» / «Junior» / «Testo grande» (pillola bianca 14/20 Semi Bold inchiostro, 1,6 s ciascuno) e dissolvenza incrociata 0,4 s fra Home Personalizzata → Home Premium → Home Junior → Home Zoom accessibile, ognuna con un piccolo scroll di 120 px.
8. Chiusura: ritorno alla Home Poste in cima (fine = inizio della Home, per il loop).
Gesti: pallino di tocco (touchDot) nel punto giusto di ogni tap. Tab bar ferma durante gli scroll e presente nelle schermate che la hanno. Testata compatta dove esiste.
Se una schermata non esiste in una sezione, salta il passo (non inventare).
Posizione: nel blocco demo già esistente della sezione, alla DESTRA dell'ultima demo presente (passo 474, y della riga demo), con etichetta sopra (titolo «Tour completo», elenco dei passi, durata); allarga la sezione se serve (solo larghezza).
Budget di script: se un tour non sta in una chiamata sotto 50.000 caratteri, salva il prelude nel plugin data della sezione (setSharedPluginData, namespace «pst») e ricaricalo con eval, oppure dividi in due chiamate (la seconda aggiunge i passi 6–8 al frame già creato).

VERIFICA (obbligatoria): export_video (fps 12, quality low, constraint WIDTH 440) — UN export alla volta (Figma rifiuta export concorrenti: se risponde «Too many video exports», attendi e riprova) —, scarica con curl (l'URL è un segreto: non riportarlo), estrai 16 fotogrammi con /usr/local/lib/python3.11/dist-packages/imageio_ffmpeg/binaries/ffmpeg-linux-x86_64-v7.0.2 ai tempi chiave, una striscia con Pillow, Read. Controlla: ogni schermata compare nell'ordine, push e pop corretti (niente strati sotto visibili dove non devono), tap nel punto giusto, cartellini leggibili, loop pulito. Correggi una volta se serve.

SEZIONI: - «G3 · 5 · Prima pagina» 2120:6275 (prefisso «G3 · editoriale-storie»)
- «G3 · 6 · Caselle Postali» 2130:7409 («G3 · bento-finanza»)
- «G3 · 7 · In affissione» 2133:8753 («G3 · ponte-atl-btl»; nel cambio profilo aggiungi alla fine la variante «Percorso · Home Poste» 2191:10559 col cartellino «Variante Percorso»)
- «G3 · 0 · Le vostre proposte, raffinate» 2102:3013 (prefisso «G3 · team»): qui il tour è diverso — Quick Win → Minimal chiaro (scroll) → Minimal scuro → Minimal Operazioni → Minimal Bacheca → Glass chiaro (scroll) → Glass scuro → Glass Operazioni → Glass Bacheca → i 4 temi del Tema a scelta → Junior → Premium, con cartellino del nome a ogni cambio e dissolvenza 0,4 s; niente pre-login
⚠ QUOTA FIGMA: massimo 20 chiamate in totale (lettura skill comprese). Non modificare il repository git.
Restituisci per sezione: id del tour, durata, passi coperti (e saltati), esito della verifica (percorso della striscia), chiamate usate.

NOTA SUI PERMESSI: se lo scaricamento del video con curl ti viene negato dai permessi, NON aggirarlo e non riprovare: salta la verifica video, controlla le tracce leggendo i keyframe e restituisci gli id dei tour. La verifica video la farà la sessione principale.
