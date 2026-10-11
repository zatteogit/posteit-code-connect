# Flusso Minimal chiara · concept 1C — sorgente After Effects

## Come si apre
1. Scompatta la cartella: lo script e la cartella `assets` devono restare uno accanto all'altra.
2. In After Effects: **File › Script › Esegui file script…** e scegli `Flusso_1C_MinimalChiara.jsx`.
3. Lo script crea il progetto e apre la composizione **«Flusso 1C · telefono Android»** (1080×1350, 30 fps, 34,4 s, in loop).
   Font dei testi nativi: **Inter SemiBold** (se manca, AE lo sostituisce).

## Composizioni
- **Flusso 1C · telefono Android**: fondo, scocca Android generica, schermo (precomp con maschera arrotondata).
- **Schermo · Flusso 1C (2x)**, 804×1738: lo schermo da 402 pt a densità 2. Livelli, dal basso:
  - copertina gialla (gradiente, con maschera animata per altezza e raggio);
  - giallo pieno dello splash;
  - Benvenuto: titolo, sottotitolo, Registrati;
  - **Accedi**, elemento condiviso che sale;
  - icone in alto;
  - prelogin riconosciuta: «Ciao, Antonella», «Non sei tu?», «Potrebbe interessarti»;
  - icona dell'app «P»;
  - **logo Poste Italiane**, rivelato con *Linear Wipe* (completamento e sfumatura animati);
  - pagine Home, Operazioni e Patrimonio (precomp con scroll e velo);
  - **pannelli Carte e Bacheca**, con lo zoom contenitore (precomp scalata, maschera arrotondata, ombra, istantanea di partenza);
  - fondo della barra di stato, con il colore animato che segue il contenuto;
  - **tab bar** (precomp con l'indicatore che scorre);
  - barra dei gesti;
  - giallo dei passaggi da e verso la Home;
  - finestra dell'impronta (precomp con testi nativi);
  - gesto indietro;
  - indicatore di tocco;
  - barra di stato, con l'ora come testo nativo.
- **Pagina · …**, **Tab bar** e **Finestra impronta (BiometricPrompt)**: precomp modificabili singolarmente.

## Come sono fatte le chiavi
I valori sono campionati dal motore che ha generato il video, fotogramma per fotogramma (30 fps), e ridotti dove non cambiano. Tempi e curve sono quindi quelli del video di riferimento (`riferimento_flusso_1C.mp4`).

Per ritoccare un movimento conviene selezionare le chiavi di quel tratto e sostituirle con due chiavi e un *easy ease*.

## Limiti dichiarati
- **Scia di luce sul logo** (circa 3,0–3,7 s): non è inclusa. In AE si rifà con un livello di luce in maschera alfa sul logo.
- **Testi delle schermate**: le schermate sono immagini esportate da Figma (2x e 3x), quindi i loro testi non sono testo vivo.
- **Script non provato in After Effects**: ne ho verificato solo la sintassi, perché AE non è disponibile in questo ambiente. Se un passaggio dà errore, mandami il messaggio e lo correggo.
