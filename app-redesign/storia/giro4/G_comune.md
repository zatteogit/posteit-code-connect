# Brief comune · conversione al vetro nativo (30/09 sera)
Leggi `R_comune.md` e SOPRATTUTTO `glass_nativo.md` (ricetta Apple + adattamento misurato sulla Nazionale). Direttiva utente: «per come applicare il glass, fai riferimento al kit Apple iOS 27».
## Metodo (lo stesso usato con successo sulla Nazionale `2403:26303`: guardala come esempio)
Per ogni SUPERFICIE DI VETRO fatta con la ricetta vecchia (nodo con effetto BACKGROUND_BLUR e/o fill bianco/navy traslucido + filo in gradiente + velo speculare):
1. toglile fill, BACKGROUND_BLUR, stroke a gradiente, velo speculare e ombre pesanti (le ombre del contenuto no);
2. inserisci come PRIMI figli (dietro al contenuto) due frame ABSOLUTE a tutta misura, stesso raggio, clip on: «Fill + Shadow» (fill secondo il fondo: 4 fill Apple sui fondi chiari neutri; UN fill tinta 20% su fondi scuri/saturi; card bianca 97% sul giallo pieno — e le 4 drop shadow Apple) e sopra «Glass Effect» (GLASS radius 6 refraction 0,7 depth 30 lightAngle 0 lightIntensity 0,25 dispersion 0,2 splay 0,2 + le 3 inner shadow Apple). Se il nodo è auto-layout, `layoutPositioning='ABSOLUTE'` + constraints STRETCH/STRETCH;
3. se il nodo non può avere figli (RECTANGLE usato come fondo), sostituiscilo con un frame che contiene i due livelli, stessa posizione e misura, e cancella il rettangolo vecchio.
Pillole, tab bar e dischi tondi: stessa ricetta, raggio 1000.
## Vincoli
- Non cambiare contenuti, testi, layout, asset. Solo il materiale del vetro.
- Verifica AA sui testi DOPO (il nativo è più trasparente): se non regge, alza il fill del livello «Fill + Shadow» a passi di 5% (massimo 40%) invece di tornare al blur.
- Giallo pallido < 12%. Screenshot scala 1 prima/dopo GUARDATI, per ogni frame.
- Rinomina i frame aggiungendo « · vetro nativo» in coda se non c'è già.
- Lavora frame per frame (una chiamata use_figma per frame o meno), transazionale: dopo un errore rileggi.
Output: per ogni frame id, n. superfici convertite, fill scelto, AA minimo, giallo pallido prima/dopo, dubbi.
