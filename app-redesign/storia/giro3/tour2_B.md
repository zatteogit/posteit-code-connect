RIGENERA i «Tour completo» in scocca iPhone (Figma Motion) per le sezioni indicate sotto (page «AI» 1995:14, file Figma S0ylugrYCEhHT8Y7YB0bu0). Motivo: le schermate sono state rifinite dopo che i tour erano stati costruiti (i tour sono CLONI, quindi mostrano la versione vecchia), e il design lead ha chiesto di TOGLIERE dal tour le versioni zoomate («Home Zoom accessibile / Testo grande»).

Gli script dei tour esistenti sono il punto di partenza: /tmp/claude-0/-home-user-posteit-code-connect/ae979a88-3777-5bfc-819f-8f026f89f23b/scratchpad/ai/v3/tourB/ (leggi lib/engine/main/run e gli script per sezione). Leggi anche v3/tour_prompt.md per la struttura dei passi e le regole del movimento, e v3/motion3.js (helper validato).

PER OGNI SEZIONE:
1. Trova il frame esistente «<prefisso> · demo · Tour completo» (id sotto) e annota posizione (x, y) e etichetta sopra; CANCELLALO (è un nostro clone di lavoro) e ricostruiscilo nella stessa posizione con le schermate ATTUALI della sezione (clonate, mai modificate).
2. Passi del tour: 1 pre-login → Accedi; 2 Home Poste con scroll e testata compatta; 3 push su Patrimonio e pop; 4 push su Carte Postepay e pop; 5 push su Posta e pacchi e pop; 6 Bonifico SEPA → Operazione eseguita → Torna alla home; 7 cambio profilo con cartellino SOLO fra Personalizzata → Premium → Junior (NIENTE Zoom/Testo grande); 8 ritorno alla Home Poste in cima (loop). Durata ~36 s.
3. Aggiorna l'etichetta sopra il tour (passi e durata; togli «Testo grande»).
4. Il ritaglio dello schermo DEVE funzionare (in alcuni tour la maschera non ritagliava nel render video: usa il frame «ritaglio schermo» 402×855 r60 con clipsContent e fai ritagliare ogni strato, come nella correzione già fatta). Nessuno strato deve vedersi sotto la tab bar nella fascia dell'indicatore home: la tab bar fissa va ancorata in basso e gli strati devono avere il fondo pieno fino a 855.
5. VERIFICA: UN export_video per tour (fps 12, quality low, constraint WIDTH 440; uno alla volta: se «Too many video exports» aspetta e riprova; se va in timeout riprova una volta), scarica con curl (l'URL è segreto: non riportarlo), 16 fotogrammi con /usr/local/lib/python3.11/dist-packages/imageio_ffmpeg/binaries/ffmpeg-linux-x86_64-v7.0.2, striscia con Pillow, Read. Controlla: schermate nell'ordine, versioni aggiornate (es. i titoli di «Punto, linea, campo» senza cartello bianco, Filatelia pop con una sola dentellatura per schermata, Sorgente con la forma gialla grande), nessuna zoomata, push/pop puliti, niente sbordi. Correggi una volta se serve. Salva il video scaricato come /tmp/claude-0/-home-user-posteit-code-connect/ae979a88-3777-5bfc-819f-8f026f89f23b/scratchpad/ai/v3/tourB/vid/<sigla>_v2.mp4.
Se lo scaricamento con curl ti viene negato dai permessi, NON aggirarlo: salta la verifica video e dillo.

SEZIONI: - «G3 · 5 · Prima pagina» 2120:6275, tour 2212:11181, sigla es
- «G3 · 6 · Caselle Postali» 2130:7409, tour 2213:11383, sigla bf
- «G3 · 7 · In affissione» 2133:8753, tour 2215:11785, sigla pa (nel cambio profilo tieni anche la «Variante Percorso · Home Poste · senza nastro» 2191:10559)
⚠ QUOTA FIGMA: massimo 14 chiamate in totale. Non modificare il repository git. Non toccare nodi fuori dai frame tour (salvo l'etichetta sopra).
Restituisci per sezione: id del nuovo tour, durata, esito della verifica (percorso della striscia), chiamate usate.
