# Showreel «45 milioni di esperienze» — sorgente

Il video non è montato in un software video: è una **scena 3D in HTML/CSS** (l'iPhone Duo modellato in CSS 3D) animata da una timeline JavaScript, renderizzata fotogramma per fotogramma con Chromium.

## Vedere e scorrere
Apri `showreel.html` in Chrome. Nella console:
- `render(12.5)` porta la scena a 12,5 s;
- `TEND` è la durata totale (oggi 42,64 s).

## Dove si modifica (tutto in `showreel.html`, funzione `TL(t)` e costanti sopra)
| cosa | dove |
|---|---|
| temi mostrati e ordine | `THEMES` (ogni tema = cartella in `sets10/` con `c.png` Duo chiuso 466×678, `l.png`/`r.png` pannelli del Duo aperto) |
| pose del dispositivo (rotazioni, apertura, scala, posizione) | oggetto `K`: tracce `[tempo, valore]` per `Y`, `alpha` (apertura), `rz`, `rx`, `wy`, `s`, `ty`… |
| quale tema compare quando | `EV` (eventi) e `SW` (cambi «a spazzata» con sfocatura) |
| cambi rapidi con mosso | `WHIPS` |
| pause di lettura fra i cambi rapidi | `HOLDS` (punto in cui fermare il tempo, durata della pausa) |
| aperture/chiusure con l'effetto finestra alla Apple | `opens`, chiusure e `P.win` |
| titolo iniziale | `P.tag`, `P.intro` |
| muro finale | `buildWall()` e `P.wallP`, `P.wz` |
| chiusura sul logo | `P.wallDim`, `P.logo` |

Per sostituire un tema basta esportare da Figma il Duo chiuso (466×678) e il Duo aperto (951×669, tagliato in `l` 0–477 e `r` 477–951) nella sua cartella.

## Rigenerare il video
`./render.sh` → `showreel_1600x1000.mp4` e `showreel_1280.mp4` (30 fps, senza audio).
