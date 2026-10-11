Togli le DISSOLVENZE che producono «giallo paglierino» nei 7 «Tour completo» (page «AI» 1995:14, file Figma S0ylugrYCEhHT8Y7YB0bu0). Il design lead ha bocciato il giallo pallido: durante una dissolvenza fra una schermata bianca e una gialla (o un pulsante che entra in opacità sul giallo) i fotogrammi intermedi sono giallo sbiadito. Anche per pochi decimi di secondo non va bene.

TOUR (frame 439×897): Punto, linea, campo 2255:14188 · Finestra 2256:20904 · Filatelia pop 2255:21365 · Sorgente 2256:14162 · Prima pagina 2251:14291 · Caselle Postali 2253:14266 · In affissione 2254:14214.

MISURA GIÀ FATTA (rilevatore di pixel giallo pallido sui video, % dello schermo; conta solo ≥15):
- Punto, linea, campo: 32,9 s (18%)
- Finestra: 27,3–27,5 s (48%) = ingresso dell'Operazione eseguita; 33,8 s (16%)
- Filatelia pop: 4,0 s (19%); 26,9 s (48%) = esito; 29,7 s (20%)
- Sorgente: 31,2 s (27%) = cambio profilo
- Prima pagina: 32,8 s (21%)
- Caselle Postali: 27,3–27,5 s (40%) = esito; 31,5 s (15%)
- In affissione: 27,3 s (16%); 36,2 s (33%); 37,8 s (49%) = cambio profilo/ritorno; inoltre a 1,5 s i pulsanti del pre-login entrano in opacità (giallo sbiadito visibile)
Le zone 27 s sono l'ingresso dell'esito; le zone 31–38 s sono il cambio profilo col cartellino e il ritorno finale alla Home.

REGOLA DI CORREZIONE: nessuna transizione fra schermate intere o fra elementi grandi su giallo può usare OPACITÀ intermedia. Sostituisci:
- ingresso dell'esito → la schermata sale dal basso (TRANSLATION_Y da +855 a 0, molla EZ.ios 0,5 s) con opacità 1 fissa; oppure la firma dello stile se esiste (busta, francobollo…) purché senza opacità intermedia;
- cambio profilo (Personalizzata → Premium → Junior) e ritorno alla Home → push orizzontale come uno swipe fra carte (la nuova entra da destra, la vecchia esce a sinistra, EZ.snappy 0,45 s), opacità sempre 1; il cartellino del profilo resta com'è (è bianco, può entrare in opacità);
- elementi che entrano in dissolvenza sul giallo (pulsanti del pre-login di In affissione, blocchi della Home): TRANSLATION_Y da +16 a 0 con opacità a gradino (HOLD: 0 → 1 all'istante d'inizio), non rampa;
- piccoli elementi bianchi (pallino del tocco, cartellini) possono restare in dissolvenza.
Le tracce si leggono/scrivono con node.manualKeyframeTracks / applyManualKeyframeTrack (vedi v3/motion3.js e gli script in v3/tourA2/ e v3/tourB2/ che hanno costruito questi tour); nei tour gli strati sono i figli di «ritaglio schermo» dentro il gruppo «schermo». Cerca i nodi con traccia OPACITY con valori intermedi (fra 0 e 1 su un intervallo > 0,1 s) e area > 10% dello schermo o con fill giallo; riscrivi come sopra.

VERIFICA OBBLIGATORIA: per ogni tour un export_video (fps 12, quality low, constraint WIDTH 440; uno alla volta; su «Too many video exports» o timeout attendi e riprova una volta), scarica con curl (l'URL è segreto: non riportarlo) in v3/nofade/<sigla>.mp4 e lancia il rilevatore:
python3 /tmp/claude-0/-home-user-posteit-code-connect/ae979a88-3777-5bfc-819f-8f026f89f23b/scratchpad/ai/v3/pale.py v3/nofade/<sigla>.mp4
Obiettivo: nessun segmento ≥ 12%. Guarda anche una striscia di 12 fotogrammi attorno ai punti corretti (ffmpeg /usr/local/lib/python3.11/dist-packages/imageio_ffmpeg/binaries/ffmpeg-linux-x86_64-v7.0.2 + Pillow, Read) per controllare che le nuove transizioni siano pulite e che nessuno strato sbordi. Se lo scaricamento con curl viene negato dai permessi, non aggirarlo: dillo.
Percorso base: /tmp/claude-0/-home-user-posteit-code-connect/ae979a88-3777-5bfc-819f-8f026f89f23b/scratchpad/ai/
Strumenti: Figma MCP via ToolSearch (use_figma, export_video). Prima del primo use_figma leggi skill://figma/figma-use/SKILL.md e skill://figma/figma-use-motion/SKILL.md con get_figma_skill (skillNames "resource:figma-use,resource:figma-use-motion"). Transazionale, <50.000 caratteri.
⚠ QUOTA FIGMA: massimo 24 chiamate. Non toccare nodi fuori dai frame tour. Non modificare il repository git.
Restituisci per tour: cosa hai cambiato, risultato del rilevatore prima/dopo, percorso del video, chiamate usate.
