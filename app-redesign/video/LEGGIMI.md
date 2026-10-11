# Video — dove stanno e cosa manca nel repo

| cosa | file | stato |
|---|---|---|
| Multidevice «45 milioni di esperienze» v26 (consegna) | `multidevice_45milioni_v26.mp4` 1920×1200, 60 fps, 118,5 s, 28 MB | non nel repo (binario) |
| idem, master | `multidevice_v26_2560.mp4` 2560×1600, 72 MB | non nel repo |
| Sorgente v26 | `v26/` — scena HTML/CSS 3D (`render/scene26.html`, `tl26.js`, `module26.js`), tool di verifica, generatore audio, script AE | **nel repo**, senza `assets/` (168 MB: schermate, frame v7, WAV) |
| Pacchetto After Effects | ultimo: v24 (`multidevice_v24_AE_progetto.zip`, 22 MB) + sorgente v24 in tre zip | non nel repo |
| Flusso 1C Minimal chiara v7 | `minimal_chiara_1C_v7_{login_home,navigazione}_loop[_solo_schermo].mp4` | non nel repo; il riferimento vivo è Figma (ANIMAZIONI) |
| Flusso Glass chiara | `flusso_glass_chiara_{schermo,scocca_iphone}_v2.mp4` | non nel repo |

Note di ogni versione in `note-versioni/` (v24, v25, showreel v9, apertura «libro» ae24, benvenuto AE) e in `v26/LEGGIMI.md`.

Per rifare il render serve la cartella `assets/` della v26: va ripresa dalla sessione che l'ha prodotta o dai
pacchetti consegnati. Playwright **1.56.1** e Chromium; `render_tutto.sh` lancia tutto.
