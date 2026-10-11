# Multidevice · «45 milioni di esperienze» · v24 — sorgente del render

Questo pacchetto rigenera da zero il video `multidevice_45milioni_v24.mp4`. Non è un progetto
After Effects: il video è una **pagina HTML** (CSS 3D + JavaScript) che Chromium, pilotato da
Playwright, fotografa fotogramma per fotogramma. L'audio è sintetizzato in Python. ffmpeg
composita tutto.

Prova di fedeltà fatta prima di impacchettare: dal pacchetto, 3 fotogrammi per ognuna delle tre
passate (5 s, 33,3 s, 68,3 s) sono **identici al pixel** a quelli del render originale; l'audio
rigenerato è **identico al byte**; `scene24.html` e `Multidevice_v24.jsx` rigenerati sono identici.

## Requisiti

- Node ≥ 18 e `npm install` nella radice (installa `playwright@1.56.1`, la versione usata), poi
  `npx playwright install chromium-headless-shell` se non hai già un Chromium.
- Python 3.11 con `pip install -r requirements.txt` (numpy, scipy, Pillow).
- ffmpeg con libx264 e AAC (l'originale usava ffmpeg 7.0.2 statico).

Variabili d'ambiente:

| variabile | a cosa serve | default |
|---|---|---|
| `FFMPEG` | eseguibile di ffmpeg | `ffmpeg` |
| `CHROMIUM_PATH` | eseguibile di Chromium | il Chromium headless di Playwright |
| `PLAYWRIGHT_MODULE` | percorso del modulo playwright, se non è in `node_modules` | `playwright`, poi `playwright-core` |
| `WORKERS` | processi paralleli per passata (`render_tutto.sh`) | 4 |

Per avere pixel identici all'originale usa lo stesso motore: Playwright 1.56.1 →
`chromium_headless_shell-1194` (es. `CHROMIUM_PATH=…/chromium_headless_shell-1194/chrome-linux/headless_shell`).
Un altro Chromium funziona, ma antialiasing e sfocature possono scostarsi di qualche livello.

## Ordine della pipeline

```
render/build24.py      → render/scene24.html               (assembla la scena)
render/bake24.js       → render/bake24.json                (solo per After Effects)
render/rec24.js × 3    → frames/fr24b, fr24d, fr24t        (4470 PNG 2560×1600 ciascuna)
audio_src/music24.py   → assets/audio/{musica,effetti,mix}_v24.wav
after_effects/gen_jsx24.py → after_effects/Multidevice_v24.jsx
tools/finalize24.sh    → output/*.mp4, passate AE, zip AE
```

Tutto in un colpo: `bash render_tutto.sh` (dalla radice). A mano:

```bash
python3 render/build24.py
SCENE=scene24.html PASS=bg  node render/rec24.js frames/fr24b 0 4 &   # worker 0 di 4; lancia anche 1, 2, 3
SCENE=scene24.html PASS=dev node render/rec24.js frames/fr24d 0 4 &
SCENE=scene24.html PASS=top node render/rec24.js frames/fr24t 0 4 &
python3 audio_src/music24.py
bash tools/finalize24.sh
```

`rec24.js <out> <worker> <nworkers> [fps=60] [dsf=1.6] [maxframes]` salta i PNG già presenti, quindi si
interrompe e si riprende. Per una prova parziale: `START=2000 END=2001 PASS=dev node render/rec24.js frames/prova 0 1`.
Per un'anteprima veloce di singoli istanti (tutte le passate insieme): `node render/t24.js 5,33.3,68.3` → `render/t24/`.

Tempi indicativi: una passata intera è qualche minuto con 4 worker; l'audio ~25 s.

## Le tre passate

La scena è una sola; il parametro `?pass=` (blocco CSS in `module24.js`, righe ~177-182) nasconde gli
elementi che non appartengono alla passata:

| cartella | `PASS` | contenuto | formato |
|---|---|---|---|
| `fr24b` | `bg` | fondo grigio `#F0EFEC`, alone colorato del tema, fondo giallo | RGB opaco |
| `fr24d` | `dev` | dispositivi, schermi, ombre a terra, smartphone d'apertura, logo finale | RGBA |
| `fr24t` | `top` | testi («Un'app unica», «45 milioni di esperienze»), velo d'apertura | RGBA |

`tools/fixrgba.py` forza RGBA sui PNG che Chromium scrive senza alfa (succede sui fotogrammi pieni),
altrimenti l'`overlay` di ffmpeg li tratterebbe male.

## Uscite

- `output/multidevice_v24_2560.mp4` — master 2560×1600, 60 fps, x264 crf 16, AAC 256k.
- `output/multidevice_45milioni_v24.mp4` — consegna 1920×1200 lanczos, 3,1 Mbit/s (max 4,5), AAC 192k.
- `after_effects/passate/dispositivi_{colore,matte}.mp4` e `output/multidevice_v24_AE_progetto.zip`.

La scena è 1600×1000 CSS px a `deviceScaleFactor` 1,6 = 2560×1600. Durata 74,5 s = 4470 fotogrammi.

## File

### `render/` — la scena (codice e immagini nella stessa struttura relativa dell'originale)

| file | ruolo |
|---|---|
| `scene24_head.js` | HTML + CSS + motore: geometria del pieghevole a libro, materiali, curve (`bez`, `track`), elenco dei temi, `render(t)` |
| `module24.js` | resto della scena: telefoni generici, flip, schermi alla 1C, line-up, muro, passate, apertura/chiusura con l'intro 1C |
| `tl24.js` | **timeline**: tutti i movimenti e i tempi |
| `build24.py` | concatena i tre file + i JSON in `scene24.html` (va rilanciato dopo ogni modifica) |
| `scene24.html` | la scena assemblata, quella che si fotografa |
| `rec24.js` | renderer delle passate |
| `t24.js` | anteprime di singoli istanti |
| `bake24.js` / `bake24.json` | campiona alone, testi e fondo giallo a 30 fps per lo script AE |
| `shrec24.js` / `shrec24_[0-3].json` | registrazione grezza del rettangolo dei dispositivi 3D (per le ombre) |
| `shtab24.json` | tabella **smussata** delle ombre a terra (60 fps) letta dalla scena |
| `rowcol16s.json`, `sets16/meta.json`, `pages23/meta.json` | metadati delle schermate (luminanza, colore delle righe, altezze) iniettati da `build24.py` |
| `_browser.js` | avvio di Playwright/Chromium comune agli script |

### Altro

| cartella | contenuto |
|---|---|
| `audio_src/music24.py` | generatore di musica ed effetti |
| `assets/audio/` | i tre WAV prodotti (48 kHz, 16 bit, stereo) |
| `tools/` | `finalize24.sh` (composito e consegna), `fixrgba.py` |
| `after_effects/` | `gen_jsx24.py`, `Multidevice_v24.jsx`, LEGGIMI del pacchetto AE, logo, font Inter ExtraBold; `passate/` si riempie con `finalize24.sh` |
| `frames/`, `output/` | vuote: le riempie il render |
| `render_tutto.sh` | pipeline completa |

## Dove cambiare le schermate

Tutte le immagini sono PNG in `render/`, a 2× (402 pt di larghezza telefono = 804 px). Si sostituiscono
**con lo stesso nome e la stessa misura**; se cambia l'altezza di una home o di una pagina, rilancia
`build24.py` solo se cambi anche i metadati (vedi sotto).

| file | dispositivo / uso | misura |
|---|---|---|
| `sets10/<tema>/l.png` | pieghevole a libro, metà sinistra dello schermo interno | 477×669 |
| `sets10/<tema>/r.png` | pieghevole a libro, metà destra | 474×669 |
| `sets22/<tema>/c.png` | pieghevole a libro, display esterno (anche le tessere del muro) | 466×678 |
| `sets16/<tema>/content.png` | home scorrevole dei telefoni (line-up, eroi, flip, coppie, muro) | 804 × altezza variabile (1940–4758) |
| `sets16/<tema>/bar_and.png`, `bar_ios.png` | barra di navigazione in basso, Android / iOS | 804×220 (o 250) |
| `sets16/<tema>/bar_cut.png`, `bar_cut_ios.png` | barra ritagliata sotto il foro camera (manca per `qw`, che non la usa) | 804×220 |
| `pages23/<tema>/pat_c.png` | pagina Patrimonio (tap su card) — `notte`, `nazionale` | 804×2868–2884 |
| `pages23/<tema>/ope_c.png` + `ope_bar.png` | tab Operazioni e la sua barra — `rosa-iri`, `peanuts` | 804×4060–4416, 804×220 |
| `pages23/<tema>/bac_c.png` | Bacheca (tap sulla campanella) — `giallo-iri` | 804×2300 |
| `th0_*.png`, `th1_*.png` | sorgenti iniziali del libro, sostituite subito dai `sets10`/`sets22` | come sopra |
| `c_screen_blur.png`, `l_cont_blur.png`, `r_cont_blur.png` | copie sfocate per la sfocatura progressiva del libro | 466×678, 477×669, 474×669 |
| `lens.png` | lente della fotocamera | 44×44 |
| `logo.svg` | logo Poste Italiane (intro 1C e chiusura) | vettoriale |
| `fonts/Inter-*.woff2` | Inter 400, 600, 800 | — |

I 14 temi (`<tema>`) e il colore dell'alone sono in `scene24_head.js`, costante `THEMES` (~riga 116):
`qw, minimal-chiara, minimal-scura, glass, glass-scura-giallo, aurora, notte, rosa-iri, giallo-iri,
nazionale, peanuts, big-hero-6, one-piece, disney` — l'indice (0…13) è quello usato in `tl24.js` (`P.k`).
`sets16/meta.json` e `pages23/meta.json` portano altezza, luminanza (per scegliere il colore della
barra di stato) e il colore riga per riga (`rc`, per il fondo che si vede durante gli scroll): se sostituisci
un'immagine con contenuti molto diversi, quei valori vanno ricalcolati (lo script che li produceva non fa
parte della v24, vedi in fondo).

L'intro 1C (smartphone su giallo in apertura e chiusura) **non è un video**: è ricostruita in HTML con
`logo.svg` in `module24.js` (dalla riga ~232, «coreografia dell'intro 1C», tempi misurati a mano
sull'animazione di riferimento).

## Dove sta la geometria dei dispositivi

- **Pieghevole a libro**: `scene24_head.js` righe 28-100. `W=498, H=715` mezza scocca, `T=14` spessore,
  `R=76` raggio esterno (concentrico al display interno 54 + cornice 22), `RH=1.5` raggio lato cerniera;
  cerniera e dorso cilindrico in `spine(alpha)`; colore `BASE` (titanio) e luce `LIGHT`. Gli schermi e i
  loro raggi (54 interno, 60/7,5 esterno) sono negli `innerHTML` delle righe 68-75.
- **Telefoni generici e flip**: `module24.js`, oggetto `DEVS` (~riga 69): per ciascuno `sw` larghezza
  schermo, `bez` cornice, `r` raggio scocca, `sr` raggio schermo, `vh` altezza viewport in pt, `hole`
  (foro centrale `c`, laterale `l`, isola `di`), `T` spessore, colori. Le lastre 3D sono `slab()`.
- **Ombre a terra**: `setFloorFrom()` in `scene24_head.js` (~riga 345) legge `shtab24.json`.

## Dove stanno movimenti e tempi — `tl24.js`

La timeline è **a strati**, ognuno rimappa il tempo di quello sotto:

1. `TL12(t)` — la coreografia storica (libro, eroi, flip), con chiavi tipo
   `K.Y=[[0,0],[6.0,0],[6.8,-10],[7.6,0],…]` = coppie `[secondi, valore]` interpolate da `track()` con
   easing `io`. Esempio: `K.s` è la scala del libro, `K.rz`/`K.rx` le rotazioni, `alphaAt(t)` l'apertura
   (0 → 180° fra `OPEN=[7.6,11.4]`). `WH=[23.0,27.6,…]` sono gli istanti delle «frustate» fra un eroe e il
   successivo, `HERO` assegna dispositivo e tema.
2. `TLb(t)` — riallinea alla griglia 120 BPM con `MAP` (tempo nuovo → tempo vecchio), aggiunge le coppie
   (`PAIRS`), il muro finale e la chiusura.
3. `TL(u)` — **quella usata**: sposta tutto di `OFF=6.0` s per far posto all'apertura nello smartphone,
   e definisce apertura (zoom, «Un'app unica», iride) e chiusura (giallo a cerchio, intro 1C, logo).

Ogni strato restituisce un oggetto posa `P` (rotazioni, scale, opacità, tema `P.k`, flussi di schermo
`F` con scroll/tap/pagina); `render(t)` lo applica al DOM. `seg(t,a,b)` normalizza un intervallo in 0…1,
`sm`/`io`/`bez(...)` sono gli easing.

Se sposti tempi o pose dei dispositivi 3D, **le ombre smussate restano quelle vecchie**: rilancia
`shrec24.js` (4 worker: `node render/shrec24.js 0 4` … `3 4`) e rigenera `shtab24.json`; in alternativa
cancella `shtab24.json` e rilancia `build24.py`: la scena calcola le ombre dal vivo (funziona, ma può
tremolare nelle aperture). Poi `bake24.js` + `gen_jsx24.py` se ti serve il progetto AE.

## Audio (`audio_src/music24.py`)

Sintesi deterministica (seme fisso 11), 48 kHz, 74,5 s, **120 BPM: 1 battuta = 2 s, 1 beat = 0,5 s**.
Giro di quattro accordi (`CH`, uno ogni 2 s), pad caldo, piano elettrico FM in sedicesimi, cassa sui
beat 1 e 3 da 14 s, spazzole e shaker da 30 s, basso a ogni battuta, vibrafono sugli accenti del marchio
(0,47 · 2,42 · 6,15 · 14 · 69,03 s). Gli effetti stanno su un bus separato (swoosh alle frustate 30, 34,
38, 42, 53, 58 s; tick sui tap; riser; impatto del giallo a 68,95 s). Riverbero, EQ, saturazione «a nastro».
Uscite: `musica_v24.wav`, `effetti_v24.wav`, `mix_v24.wav` (effetti a −4 dB; è quella del video).
Se sposti un evento in `tl24.js`, sposta il suono corrispondente qui: i tempi sono scritti a mano.

## Griglia dei tempi (dal LEGGIMI del pacchetto AE)

| tempo | momento |
|---|---|
| 0–3,2 s | smartphone su giallo: intro 1C |
| 3–4,5 s | zoom dentro lo schermo |
| 4,9–8,3 s | «Un'app unica» → «45 milioni di esperienze» |
| 7,9–8,6 s | iride sul line-up |
| 8,3–14 s | line-up (home a cascata) |
| 14–18 s | apertura del pieghevole a libro |
| 20–21,4 s | cambio tema in dissolvenza |
| 24–30 s | modalità tenda con widget spedizione |
| 30 · 34 · 38 s | eroi: Premium (card → Patrimonio), Rosa (tab Operazioni), Gialla (campanella → Bacheca) |
| 42–53 s | flip: display esterno, apertura, card → Patrimonio, posa flex con titolo PST |
| 53 · 58 s | coppie (Peanuts → Operazioni) |
| 63–66,4 s | muro di tutte le versioni |
| 66,6 s | «45 milioni di esperienze» |
| 68,4 s | entra il giallo |
| 69–71,7 s | intro 1C a tutto schermo |
| 71,7–74,5 s | Poste Italiane su giallo |

## Stranezze note

- La scena chiede `sets16/qw/bar_cut.png` e `bar_cut_ios.png`, che non esistono: è solo il precaricamento
  (il tema `qw` ha `cut:false`), non si vede. Errore innocuo in console.
- `fr24b` esce RGB, le altre due RGBA: è voluto (`finalize24.sh` passa `fixrgba.py` solo su d e t).
- I commenti in `tl24.js` dicono «scene12/scene13, 64 s»: sono gli strati storici, la durata vera è
  `TEND=74.5`.
- Ogni worker rende i fotogrammi `i ≡ worker (mod n)` su una sola pagina; la scena è deterministica per `t`
  (verificato: un fotogramma reso da solo è identico a quello della sequenza).
- `bake24.json` non serve al video: solo a `gen_jsx24.py`.

## Cosa manca

- Lo **smussamento** che trasforma `shrec24_*.json` in `shtab24.json` era un comando inline mai salvato
  come script: la tabella è inclusa già calcolata (struttura: per chiave `{t0, dt=1/60, d:[[cx, w, y1]|null,…]}`).
- Gli script che hanno prodotto le immagini dei temi (`sets10`, `sets16`, `sets22`, `pages23` da Figma) e
  i metadati (`meta.json`, `rowcol16s.json`) appartengono a versioni precedenti e non sono inclusi.
- Il video di riferimento (29 MB) e le passate AE renderizzate non sono nello zip: si rigenerano.
