# Multidevice · «45 milioni di esperienze» · v25 — sorgente del render

Evoluzione della v24 (la LEGGIMI della v24 resta valida per tutto ciò che qui non è detto: geometria dei
dispositivi, passate, struttura della timeline a strati). I file v24 sono ancora nella cartella per confronto;
quelli della v25 si chiamano `*25*`.

Consegna: `../multidevice_45milioni_v25.mp4` (1920×1200, 112,5 s) · master `output/multidevice_v25_2560.mp4`
(2560×1600, 60 fps) · foglio di controllo `check/sheet.png` · grafico delle ombre `check/ombre.png`.

## Che cosa è cambiato

### 1. Ombre «lampeggianti» — la causa vera

Misurata sulla consegna v24: nella fascia del pavimento, durante la posa a tenda (25–28 s), la luminanza salta
fra 225 (ombra) e 239 (fondo pulito) ogni 2–3 fotogrammi. La geometria dell'ombra (tabella `shtab24.json`) era
continua: sondata fotogramma per fotogramma (`tools/shprobe.js` + `tools/shanalyze.py`) non ha nessun salto di
larghezza o di base fuori dalle frustate. A mancare era **l'ombra intera in singoli fotogrammi**: riprodotto a
dsf 1,6 con 4 worker, ~5 % dei fotogrammi della tenda escono con l'alfa dell'ombra a **0** (4 su 60). Chromium
scattava lo screenshot prima di aver rasterizzato lo strato dell'ombra (a dsf 1,0 non succede).

Correzioni:
- `render/rec25.js` aspetta **due `requestAnimationFrame`** dopo `render(t)` prima dello screenshot (prova: 0 su
  120 fotogrammi nello stesso tratto, contro 4 su 60).
- cintura di sicurezza in `tools/render_chunks25.sh`: ogni blocco passa da `tools/flicker25.py`, che cerca i
  fotogrammi «isolati» (diversi da entrambi i vicini mentre i vicini si somigliano) e li rende di nuovo
  (registro in `check/render_log.txt`).
- la metrica dell'ombra per fotogramma (`check/metrica_ombre.csv`, fascia del pavimento) è disegnata in
  `check/ombre.png`.
- la tabella smussata ora si calcola con uno script salvato: `tools/shsmooth25.py` (la v24 l'aveva persa). Le
  tabelle v24 restano valide perché la scena v25 le interroga col **tempo v24** (`window.CUR_U`, vedi sotto);
  il nuovo telefono di Aurora ha la sua tabella (`D3_B3`, tempo v25, registrata con `render/shrec25.js`).

### 2. Più tempo per ogni proposta — `render/tl25.js`

Sopra gli strati v24 (`TL12 → TLb → TL24`) c'è uno strato nuovo: il tempo v25 `w` si mappa sul tempo v24 `u` con
la spezzata `WARP`. Le frustate restano a velocità 1, le pose in mezzo si allungano; due tratti sono **inseriti**
(u fermo, scena v24 vuota in quell'istante): l'eroe Aurora e il trio. Tutte le frustate cadono su battute pari
(griglia 120 BPM).

| tempo v25 | momento | v24 |
|---|---|---|
| 0–8,6 s | apertura: smartphone su giallo, intro 1C, «Un'app unica» → «45 milioni di esperienze» | identica |
| 8,6–16 s | line-up | 5,4 → 7,4 s |
| 16–20,5 s | apertura del pieghevole a libro (Glass chiara) | 4 → 4,5 s |
| 20,5–24 s | Glass chiara aperta | 2,1 → 3,5 s |
| 24–25,6 s | cambio tema in dissolvenza → **Glass scura** (prima era Aurora, che ora ha il suo momento) | |
| 25,6–30 s | Glass scura aperta | 2,6 → 4,4 s |
| 30–36 s | modalità tenda con widget spedizione | |
| **36–46 s** | **Aurora: telefono 3D col fondale animato** | nuovo (10 s) |
| 46–52 s | Premium (Notte): scorre, tocca la card Patrimonio → pagina Patrimonio | 4 → 6 s |
| 52–58 s | Rosa iridescente: tab Operazioni | 4 → 6 s |
| 58–64 s | Giallo iridescente: campanella → Bacheca | 4 → 6 s |
| 64–79 s | flip Nazionale: display esterno, apertura, card → Patrimonio, posa flex col titolo PST | 11 → 15 s |
| **79–86 s** | **trio Quick Win · Minimal chiara · Minimal scura** | nuovo (7 s) |
| 86–94 s | Peanuts + Big Hero 6 (Peanuts → Operazioni) | 5 → 8 s |
| 94–100 s | One Piece + Disney | 5 → 5,7 s |
| 100–104 s | muro di tutte le versioni | 3,4 → 4 s |
| 104–112,5 s | chiusura: «45 milioni di esperienze», giallo a cerchio, intro 1C, Poste Italiane | identica (+38 s) |

Altre rifiniture nella timeline: l'alone colorato non cambia più di colpo alla frustata ma sfuma su ±0,4 s
(`TL`, media triangolare del colore del tema; `P.gcol` in `scene25_head.js`); nei tratti inseriti il mosso di
camera della frustata successiva non resta acceso (in una prima prova sfocava tutta l'Aurora).

### 3. Aurora col fondale animato

In Figma (`S0ylugrYCEhHT8Y7YB0bu0`, page **ANIMAZIONI**, solo copie, nessun frame esistente modificato):
- section «Sorgenti multidevice v25 · copie per l'export (non sono originali)»: copie di Home e pagine dei
  temi 04–10 con barra di stato e tab bar nascoste, e il frame di movimento
  **`3799:39958` «06 · Aurora · Home · fondale animato (loop 10 s) · per multidevice v25»** (copia di
  `3727:6492`, 402×880, keyframe a mano su Cortina 1, Cortina 2 e Stelle: nastri che ondeggiano e respirano,
  stelle che brillano, loop di 10 s).
- section «Aurora · fasi del fondale animato (40 × 0,25 s, loop 10 s) · per multidevice v25»: 40 copie statiche
  (`3802:6096` … `3802:25518`, elenco in `dl/fasi_ids.txt`) con il fondale messo nella posa di ciascun istante.

`export_video` del server Figma è andato in timeout a ogni tentativo (anche a scala 1, 10 fps, e sul frame
animato già esistente), quindi il movimento è stato portato fuori **fase per fase**: le 40 copie esportate via
REST a scala 2 (vetro e sfocature rese da Figma, quindi le card glass lasciano vedere il fondale che si muove) →
`render/sets16/aurora/fasi/f00–f39.jpg`. Nella scena (`module25.js`, `setFlow` con `F.av`) due immagini
sovrapposte in dissolvenza fra fasi consecutive, in funzione del solo tempo: deterministico. La fase 0 e la 40
coincidono con la Home statica, quindi entrata e uscita sono senza stacco.

### 4. Schermate aggiornate ai frame Figma correnti (Base Glass 10/10)

Tutti i temi 04–10 erano rimasti alle versioni precedenti la Base Glass (impaginazione diversa: niente «Le tue
attività», Operazioni con altre voci, saluto più piccolo). Rifatti da Figma con `tools/figdl.py` (REST a scala 2,
token passato solo nell'ambiente del comando) e `tools/screens25.py`:

| tema | Home (`sets16/<tema>/content.png` + tab bar) | Duo aperto (`sets10` l/r) | Duo chiuso (`sets22` c) | pagine (`pages23`) |
|---|---|---|---|---|
| glass | 3725:238 | 3725:1752 | 3725:1449 | |
| glass-scura-giallo | 3725:2507 | 3725:3981 | 3725:3654 | |
| aurora | 3727:6492 | 3727:9003 | 3727:8580 | |
| notte | 3728:32861 | 3728:34575 | 3728:34220 | Patrimonio 3728:33818 |
| rosa-iri | 3727:10242 | 3727:12106 | 3727:11771 | Operazioni 3727:10648 + barra |
| giallo-iri | 3728:35521 | 3728:37372 | 3728:37031 | Bacheca 3728:36092 |
| nazionale | 3728:38360 | 3728:40368 | 3728:39963 | Patrimonio 3728:39465 |

La tab bar flottante (`bar_cut*.png`) prende il colore dal frame completo e la forma/ombra dalla tab bar
esportata da sola. `tools/screens25.py` ricalcola anche i metadati (`sets16/meta.json`, `rowcol16s.json`,
`pages23/meta.json`): la semantica è scritta in testa allo script. Con la nuova impaginazione la card Patrimonio
sta a 818 pt: i flussi Premium e Nazionale ora **scorrono prima** e poi toccano la card (`flowHero`, `TL12`);
il tocco sulla tab Operazioni è stato spostato sulla nuova barra. Quick Win, Minimal e i temi licenziati non
sono stati toccati.

### 5. Audio — `audio_src/music25.py`

Stesso suono della v24, 112,5 s. Sezioni spostate sui tempi nuovi (cassa dal 16 s, spazzole dal 36 s, shaker
doppio 79–100 s, chiusura +38 s); soffi sulle frustate 36 · 46 · 52 · 58 · 64 · 79 · 86 · 94 s; tick e soffio sui
tocchi e sulle pagine letti da `audio_src/eventi25.json`, che `tools/eventi25.js` estrae dalla scena (niente
tempi scritti a mano); su Aurora un velo alto e cinque note di vibrafono.

## Pipeline v25

```bash
export NODE_PATH=/opt/node22/lib/node_modules     # o npm install nella radice
python3 render/build25.py                          # scene25.html
# solo se cambiano i tempi o la posa del telefono di Aurora:
for w in 0 1 2 3; do node render/shrec25.js $w 4 35.8 46.2 & done; wait
python3 tools/shsmooth25.py render D3_B3 && python3 render/build25.py
node tools/eventi25.js > audio_src/eventi25.json && python3 audio_src/music25.py
bash tools/render_chunks25.sh                       # ~50 min con 4 worker, blocchi da 450 fotogrammi
bash tools/finalize25.sh
```

Anteprima di singoli istanti: `node render/t25.js 41,48.5,70` → `render/t25/`. Sonda delle ombre:
`node tools/shprobe.js render/scene25.html check/probe25.json 0 1` + `python3 tools/shanalyze.py check/probe25.json`.

Differenza dalla v24: la v25 si rende in **una passata sola** (scena intera), a blocchi codificati subito in x264
quasi senza perdite (`output/chunks/`), perché 6750 PNG × 3 passate non stanno sul disco. Il pacchetto After
Effects (passate separate, `gen_jsx`) non è stato rigenerato: si ottiene ancora con `PASS=bg|dev|top` e
`rec25.js`, ma serve lo spazio per le tre cartelle.

## Verifica (render finale)

- `tools/flicker25.py` su tutti i 15 blocchi: **0 fotogrammi isolati** da rifare (`check/render_log.txt`).
- Fascia del pavimento sulle due consegne, stessa metrica (`check/ombre.png`): salti isolati **v24 20 · v25 0**;
  nella v24 sono il «pettine» della tenda (25–30 s), nella v25 la curva è continua. I picchi rimasti nel
  pannello delle differenze sono le frustate (cambi di dispositivo fuori campo, sotto il mosso di camera).
- Sonda geometrica (`tools/shanalyze.py check/probe25.json`): nessun salto di larghezza o di base; le
  comparse/scomparse delle ombre cadono tutte sugli istanti delle frustate, a dispositivo fuori campo.
- Consegna `multidevice_45milioni_v25.mp4`: 1920×1200, 60 fps, 112,5 s, 27,9 MiB (video 1,9 Mbit/s a due
  passate, AAC 160k). Master `output/multidevice_v25_2560.mp4`: 54 MiB.
