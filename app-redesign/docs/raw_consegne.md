

## Pezzo 1 di 4: dal 24/09/2026 16:41 al 30/09/2026 10:06

Nomi di file e percorsi locali NON riportati nella cronaca: vanno cercati nello scratchpad della sessione.

PRESENTAZIONI
- **25/09 10:28 · PPT giro 3:** 30 slide, 8 video demo, note per chi presenta e un PDF di anteprima con un fotogramma fermo al posto dei video.
  - Formato come le p.11–21 del deck del team: titolo e sottotitolo blu maiuscoli, trattino giallo, linguetta col logo, colonna «Caratteristiche».
  - Testi in Arial; numeri di pagina da 1.
  - La demo «Tema a scelta» non si esportava (3 timeout): sulla slide 26 ci sono le schermate statiche.
- **25/09 06:17 · bozza testi PPT,** 29 slide:
  - 1–3 apertura e regole;
  - 4–6 team raffinate;
  - 7 i sette stili affiancati;
  - 8–21 due slide per stile;
  - 22–24 dosi di giallo;
  - 25–28 «45 milioni»;
  - 29 spunti di discussione.
- **25/09 12:06 · PPT aggiornato:** 31 slide con 8 tour video da circa 40 s, più il PDF di anteprima, la slide TIM e i nuovi temi.
  - I tour di Filatelia pop, Sorgente e team sono a 440 px per i timeout dell'export.
  - È superato dalle grafiche successive: il PPT è in pausa.

VIDEO E ANIMAZIONI
- Video del sandbox Motion di test (cancellato).
- **25/09 · 7 tour rigenerati** (37–39 s, senza le versioni zoom, senza dissolvenze paglierine). Il pallido è a zero in 5 tour, al 6% in Sorgente e al 9% in Caselle Postali, dove è il colore del pre-login.
- **30/09 · Duo Poste:**
  - MP4 dell'animazione Motion piatta, con 12 fotogrammi (ora archiviata);
  - render 3D in MP4: A con rotazione e B frontale, versioni v5 e v6 (v6 attuale), più le GIF in Figma.
- **30/09 · sequenza Duo:** MP4 Poste → Glass chiara → Big Hero 6, poi Poste → Glass scura → Big Hero 6 (attuale), frontale 10 s e con rotazione 11 s, con le GIF in Figma.
- **30/09 · Glass team Duo:** due video Motion, chiaro e scuro (4,5 s, ora archiviati).
- **30/09 · aurora animata:** in Figma, ciclo 16 s; verificata solo a bassa risoluzione.

IMMAGINI E FILE DI LAVORO
- Varie immagini riepilogative e anteprime mandate a Matteo: stato attuale, panoramica dello studio Duo, Big Hero 6/Stitch, TIM Glass.
- Script di render Duo (Chromium + CSS 3D) salvato in locale: si rigenera in pochi minuti. Percorso non indicato.
- File di specifica `duo_spec.md` in cartella, corretto il 30/09: la regola giusta è che il chiuso diventa il pannello DESTRO dell'aperto.

REPO GIT
- Non modificato. Il branch citato nel riassunto, claude/peaceful-meitner-kolvhp, non è stato toccato.


## Pezzo 2 di 4: dal 30/09/2026 10:07 al 07/10/2026 11:34 (sessione Redesign App Poste, file Figma S0ylugrYCEhHT8Y7YB0bu0)

- Video Duo con fotocamera (30/09 13:36): apertura con rotazione, apertura frontale, sequenza temi frontale, sequenza temi con rotazione (MP4 in chat, GIF in D4).
- Animazioni apertura Duo delle 5 proposte vetrina (Quick Win, Minimal chiaro, Glass chiaro, Giallo, Premium): video in chat, GIF in D6. Il Glass chiaro era un giro indietro (vetro vecchio, saluto 16).
- Showreel «45 milioni di esperienze»: v1 30/09 14:51 (1600×1000, 30fps, 23 s; GIF 12fps in 00 · Matrice per limite 10MB Figma); bozza 38 s/15 proposte (30/09 23:13); bozza senza Cielo (02/10 10:14); v9 con musica 120 BPM composta dall'assistente (07/10); v10 senza musica 42,6 s (07/10 10:13); v11 ~67 s in render a fine pezzo (07/10). Non ancora caricato in Figma come frame «Play».
- Sorgente editabile showreel: zip 10 MB (ridotto da 36 MB) con showreel.html (pagina web 3D, in console render(12.5)), LEGGIMI.md, render.sh (richiede Node, Playwright, ffmpeg); temi = 3 PNG per cartella.
- Pacchetto AE/Premiere: richiesto, NON ancora fatto (previsto: livelli ProRes 4444 dispositivo/muro/titolo/logo + FCPXML; centinaia di MB, proposta consegna via Creative Cloud con ok utente).
- Piloti animazioni in scocca: Android Minimal chiaro (navigazione 20 s + scroll 10 s, timeline in sezione S10, prima versione); iOS Glass scura spec v2 (navigazione 18 s + scroll Home 10 s, inviati 07/10 09:47).
- Matrice miniature raster 2× (~2 MB) — page poi eliminata.
- Nessun percorso file locale esplicito citato per MP4/GIF nel pezzo (incerto).


## Pezzo 3 di 4: dal 2026-10-07 alle 11:35 al 2026-10-08 alle 19:40 (lo chunk3.txt è stato letto per intero, righe 1-2570)

Tutti i file sono stati inviati in chat con SendUserFile. I percorsi locali dei render non sono citati, salvo `scratchpad/zenit/...`.

**Showreel multidevice «45 milioni di esperienze»**
- **v11**: 67 s, solo Duo, senza musica (bozza).
- **v12**: 64 s, multidevice.
- **v13**:
  - video 1920×1200, 60 fps, 68 s, 26 MB, con musica;
  - master 2560×1600 (35 MB), non inviato;
  - pacchetto AE `Multidevice_v13.jsx` + zip + `dispositivi_colore.mp4` (da mettere in `passate/`) + font Inter ExtraBold in `font/`.
- **v14**: video + pacchetto AE `Multidevice_v14.jsx`.
- **v15**: video + pacchetto AE.
- **v16, v17, v18, v19**: mai consegnate (superate).
- **v20**: video + AE `Multidevice_v20.jsx`.
- **v21**: `multidevice_45milioni_v21.mp4`, `multidevice_v21_AE_progetto.zip`, `dispositivi_colore.mp4`.
- **v22**: 71 s, 1920×1200, 60 fps, più il pacchetto AE.
- **v23**: 74,5 s, più AE.
- **v24**: 74,5 s, più AE.
  - Effetti sonori su una traccia separata `effetti_v24.wav`.
  - In AE musica ed effetti sono due livelli audio.
  - Il fondo giallo finale ha la maschera circolare animata.
- **Ultima consegna valida: v24.**

**Flusso 1C, Minimal chiara (video HTML)**
- Animazione Benvenuto → utente riconosciuto: 9 s, telefono e solo schermo; rifatta senza link rapidi.
- Flusso completo: 32 s.
- v2: 34,4 s in loop.
- v3: con le schermate 1C, 34 s.
- **Sorgente AE** `flusso_1C_AE_sorgente.zip` (8 MB):
  - script `Flusso_1C_MinimalChiara.jsx`: comp 1080×1350, 30 fps, 34,4 s, precomp a 2x;
  - testi in Inter e LEGGIMI;
  - manca la scia di luce sul logo.

**Flusso 1C in Figma Motion**
- v1, fix della maschera, v4 (donut + micro-animazioni), v5, in versione solo schermo e in scocca Android.
- Il file compresso è da 6,5 MB, perché la 2x da 54 MB supera il limite di invio.

**Flusso Glass chiara in Figma Motion**
- v1 e v2, solo schermo e in scocca iPhone 18 Pro.
- Il video in scocca è montato fuori da Figma.

**File di lavoro in `scratchpad/zenit/`**
- `SPEC_ZENIT.md`, `CANONE.md`, `STRUTTURA.md`;
- `rollout/RIPRESA.md`, `rollout/RICETTA_VETRO.md`;
- `rollout/04fix|05|06/cancellati.json` (livelli nascosti cancellati);
- `prod/` (screenshot dell'app online, 22-31);
- file di stato per ogni set.


## 08/10/2026 19:49 → 11/10/2026 21:12 (pezzo 4 di 4, l'ultimo in ordine cronologico)

**Video Motion 1C (inviati all'utente)**
- v6: due MP4 da 34,4 s in loop. Uno in scocca Android 1080×1350 su fondo grigio, uno solo schermo a 2x.
- Sceneggiatura delle differenze: `ai/v4/MOTION1C/sceneggiatura_v6_delta.md`.
- Gli MP4 v6 hanno la status bar vecchia; per la v7 e successive fa fede Figma, non sono stati riesportati.
- Riferimento dell'utente in ingresso: `minimal_chiara_1C_flusso_v3_loop.mp4`.

**Durate delle tavole Motion v7/v8 in Figma**
- v7 navigazione 33,9 s.
- v7 login in loop 13,8 s.
- v8 navigazione 33,3 s.
- v8 login in loop 13,2 s.

**Sorgente multidevice v24 per GPT**, in tre ZIP da estrarre nella stessa cartella. Lo ZIP unico da 41 MB `multidevice_v24_sorgente_1_codice_asset.zip` non è mai partito (limite d'invio 30 MB).
- `multidevice_v24_sorgente_1a_codice_asset.zip` (17,7 MB): codice, font, logo, schermate tranne sets16, `LEGGIMI.md`.
- `multidevice_v24_sorgente_1b_schermate_sets16.zip` (25,2 MB).
- `multidevice_v24_sorgente_2_audio.zip` (31,7 MB): 3 WAV, cioè musica, effetti e mix.
- Contenuto: scena HTML con CSS 3D renderizzata in Chromium (Playwright 1.56.1), 3 passate a 2560×1600 e 60 fps, montaggio ffmpeg, script `render_tutto.sh`, generatore audio a 120 BPM, pacchetto After Effects precedente.
- Verifica: 3 fotogrammi identici al pixel.

**Multidevice v25**: 1920×1200, 60 fps, 112,5 s, 28 MB. Esiste anche un master 2560×1600 promesso. Nessun pacchetto After Effects.
- Scaletta:
  - 0–8,6 apertura;
  - 8,6–16 line-up;
  - 16–30 libro, Glass chiara poi scura;
  - 30–36 tenda;
  - 36–46 Aurora animata (40 fotogrammi in dissolvenza);
  - 46–64 Premium, Rosa, Gialla;
  - 64–79 Nazionale col flip;
  - 79–86 Quick Win e Minimal;
  - 86–100 Peanuts+BH6, One Piece+Disney;
  - 100–112,5 muro, «45 milioni di esperienze», chiusura sul giallo.

**Multidevice v26**: 118,5 s, 1920×1200, 28 MB. Modifiche:
- P non più tagliata;
- musica nuova in re maggiore a 120 BPM, piano elettrico, campane su Aurora, tic-tac sull'orologio;
- orologio 17:55 col flip fra 79,4 e 83 s; la lancetta delle ore risulta più lunga di quella dei minuti, difetto noto;
- apertura con la v7, ma con l'export precedente all'aggiornamento delle 16:09;
- bullet time; l'uscita del libro a 40 s resta veloce.
Nessun pacchetto After Effects.

**Documenti di regole nel repo**
- `zenit/rollout/RICETTA_VETRO.md`: regole vetro, tinte, base Glass, spaziature, barra azioni, campanella, sfumatura, fondo header, eccetera.
- `zenit/CANONE.md`, `SPEC_ZENIT.md`: decisioni di contenuto, MA400.

**Handoff del restyling di poste.it**
- PR #101 su zatteogit/posteit-code-connect, file `scratchpad/restyle-posteit/HANDOFF.md`, più copie vecchie del motore in `engine/`.
- Non è l'handoff dell'app richiesto dall'utente.
