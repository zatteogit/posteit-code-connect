# Brief I · Animazione di apertura (e chiusura) dell'iPhone Duo in Figma Motion
Leggi regole.md, duo_spec.md (in fondo la GRIGLIA A COLONNE) e fonti_duo.md. Carica le skill "resource:figma-use" e "resource:figma-use-motion".
Dove: sezione 2379:24494 (page AI), dentro il frame ZONA B 2379:24496. Lì trovi le basi: 2379:24497 «Duo aperto» (bezel + schermo 951×669) e 2379:24718 «Duo chiuso» (bezel + schermo 466×678), interfaccia Poste già impaginata secondo la griglia. Non modificare le basi: lavora su cloni.
Cosa ricostruire (dalle fonti, è un'interpretazione dichiarata, Apple non pubblica la specifica): quando il Duo si APRE lo schermo esterno diventa traslucido e l'interfaccia sfuma e si «stira» mentre il contenuto scala in continuità verso lo schermo interno; i controlli restano nella stessa posizione relativa (barra verticale a destra); lo stato è lo stesso (stessa Home, stesso scroll). Principio Apple: «a single experience adapting», niente cambi estremi.
Coreografia proposta (regolala se serve, ma dichiarala nella nota):
 0,00 s  Duo chiuso fermo (scocca chiusa, schermo 466×678).
 0,00–0,35 s  la scocca si apre: il bezel chiuso lascia il posto al bezel aperto, che cresce dalla cerniera (lato sinistro del chiuso) verso sinistra; lo schermo si allarga da 466 a 951 (maschera che si allarga ancorata a destra, dove resta la barra).
 0,10–0,45 s  il contenuto del chiuso (colonna primaria) sfuoca leggermente (layer blur 0→8→0) e si «stira»/scala fino a posarsi nel pannello sinistro (24–463); la barra verticale scivola da x 382 a x 867 senza cambiare forma (stessa posizione relativa rispetto al bordo destro).
 0,25–0,70 s  il pannello secondario (mondo Poste) entra dalla piega verso destra con una rivelazione a maschera (NON con una rampa di opacità su grandi campi: bianco in dissolvenza sul giallo = giallo pallido, vietato), card con leggero stagger 40 ms.
 0,70–1,00 s  assestamento con molla iOS misurata, niente rimbalzi vistosi.
 Pausa 1,5 s aperto, poi CHIUSURA speculare (il pannello destro rientra nella piega, la colonna primaria torna a 350, bezel si richiude), pausa, ciclo.
Output:
 1. Un frame di Motion «Studio Duo · apertura e chiusura (Figma Motion)» con la sequenza animata (tracce di keyframe), dimensione tale da contenere la scocca aperta (circa 1111×829 con margini), fondo neutro #F0EFEC.
 2. Una striscia di 5 fotogrammi statici della stessa sequenza (0 · 0,2 · 0,4 · 0,7 · 1,0 s) con didascalie tempo/azione, per chi guarda il file senza play.
 3. Una nota breve: cosa è animato, curve e durate, cosa è interpretazione (con rimando alle fonti in fonti_duo.md: Apple Tech Talk 111466, Gulf News, Android Headlines) e cosa fa «Riduci movimento» (dissolvenza incrociata breve senza stiramento né sfocatura).
Verifica: rilettura delle tracce, export_video (uno alla volta) e controllo leggero di 12 fotogrammi: nessun fotogramma con giallo pallido oltre il 12% (criterio R>225, G>210, 70<B<205, R−B>40), nessuna sovrapposizione rotta. Se il controllo permessi nega il download, non aggirarlo e dillo.
Resoconto breve in italiano, senza URL.
