# Ricetta iOS · demo animate in scocca — v2 (pilota S2 · Glass scura · nome giallo, 07/10)

Segue `MOTION/brief_v2.md` (sostituisce la v1: niente ingressi sfalsati, niente dissolvenze incrociate fra tab, zoom senza doppia esposizione, niente pressione sulle card, niente sheen). Modello per S1, S3–S9 (iPhone): **stessa coreografia, stessi tempi, stesse curve**; cambiano solo i cloni di contenuto e i colori del fondale vivo.

Frame pilota (page `2883:30`, section S2 `2883:32`):
- **«S2 · Demo navigazione»** `2886:31763` — 530×1000, x 4549 y 188, **18,0 s**, loop
- **«S2 · Demo Home · scroll»** `2886:55675` — 530×1000, x 5159 y 188, **10,0 s**, loop
- etichette `2884:43570` e `2886:59578` (testo da aggiornare alle durate v2)

Script in `MOTION/S2/`:
| file | cosa fa |
|---|---|
| `build_nav.js` / `build_home.js` | costruiscono gli strati statici dai frame della section (rileggere prima gli id) |
| `lib_v2.js` | helper v2: `EZ` (le due curve + opacità), `kf`, `clearAll`, `gestures` (pallino v2), `scroll`, `mapScroll`, `highlight` (velo 6%), `driftV2` (fondale vivo), `setT` |
| `v2_nav.js` | **idempotente**: azzera tutte le tracce della demo navigazione, fa le modifiche statiche v2 (pallino 36, bottone indietro globale, veli di evidenziazione, via sheen e card-clone) e riscrive la coreografia |
| `v2_home.js` | idem per la demo Home (+ porta gli aloni della prelogin sul contenitore) |
| `fix_nav1.js` §1 | crea i testi gemelli `-alt` delle tab 1–2 (colore attivo/inattivo) |
| `seg.js` + `concat.sh` + `strip.py` | export finale a segmenti, montaggio, strisce di verifica |
Ordine per una versione nuova: `build_*` → `fix_nav1.js §1` → `lib_v2.js + v2_nav.js` / `lib_v2.js + v2_home.js` → verifica → export.

## 1 · Le due curve (sempre e solo queste)
| uso | easing | durata |
|---|---|---|
| pagina: push, pop, zoom | `CUSTOM_SPRING` bounce **0** | 0,50 s |
| controlli di vetro: pillola, tab bar che si compatta, bottone indietro | `CUSTOM_SPRING` bounce **0,15** | 0,35 s |
| opacità, colori | `EASE_OUT` | 0,20 s (0,06 nello zoom, 0,30 Prelogin→Home) |
| scroll: dito | `LINEAR` | 0,15 s |
| scroll: rilascio | `CUSTOM_CUBIC_BEZIER {0.15,0.85,0.3,1}` | 0,8–1,0 s |
| tap sulla status bar | `EASE_IN_AND_OUT` | 0,6 s |
| apparire/sparire a gradino | `HOLD` | — |

## 2 · Regola d'oro: tracce SOLO sui contenitori
Le tracce stanno su `Sx/nav/home`, `operazioni`, `patrimonio`, `patrimonio/page`, `carte`, `bacheca`, `tabbar`, `back`, `status`, `scrollbar`, `touch`… e su `…/content` solo per lo scroll (`TRANSLATION_Y` del nodo clone stesso, mai dei suoi figli). Così un clone di contenuto si **sostituisce senza rifare le tracce**: si cancella `…/content`, si clona la schermata nuova nello stesso contenitore, nello stesso indice, con lo stesso nome, e si ripetono le **operazioni statiche** sul clone:
- `fills = []` (il fondo è sul contenitore); rimuovere `Status Bar` (o opacity 0 se è dentro un auto-layout), `Bottom Bar`, `testata compatta`;
- Patrimonio e Carte: il frame `indietro` del clone a opacity 0 (lo sostituisce il bottone globale `Sx/nav/back`);
- Home: la `testata compatta` va spostata sul contenitore come `home/topbar` (fills/effects [], senza status bar, `paddingTop 63`); la Bottom Bar diventa `tabbar` (una volta sola: se si sostituisce solo la Home, la tab bar resta);
- Prelogin: il fill del clone va sul contenitore e il clone a `fills = []`; gli aloni `prelogin/bg` stanno sul contenitore, sotto al clone.

## 3 · Strati (invariati dalla v1, nomi identici in tutte le versioni)
```
«Sx · Demo navigazione»  530×1000, fill #0E0F12 (scure) / #F2F2F4 (chiare)
├─ Sx/nav/viewport   402×874 @ (64,63), r60, clip  ← possiede la timeline
│  ├─ prelogin   {bg, content}
│  ├─ home       {bg, content, edge, topbar, hl-tile, hl-card, veil}
│  ├─ operazioni {bg, content, edge}
│  ├─ patrimonio (contenitore zoom, r60, clip) {page {bg, content}}
│  ├─ carte      {bg, content}            (DROP_SHADOW x−6 r28 45%)
│  ├─ tabbar     Tab Bar Buttons {glass, pill, tab1{icon,icon-alt,label,label-alt}, tab2{…}, tab3–5}
│  ├─ bacheca    {bg, content}            (sopra la tab bar; DROP_SHADOW)
│  ├─ back       bottone indietro di vetro GLOBALE 44×44 @ (12,66): Fill+Shadow, Glass Effect, light, arrow
│  ├─ scrollbar · homeindicator · status
│  └─ touch-dark · touch   (36 px, senza anello: bianco 35% su scuro, nero 15% su chiaro/giallo)
└─ Sx/nav/phone · iPhone 18 Pro  (istanza 2265:26000 @ (64,63), bloccata, sopra a tutto)
```
Home demo: `viewport › home {bg, content, edge, topbar} · tabbar · scrollbar · homeindicator · status · touch · phone`.
- `edge` (scroll edge effect): 402×140, gradiente fondo 97% → 93% a 0,78 → 0, figlio «blur» 402×72 BACKGROUND_BLUR 14.
- `hl-card`, `hl-tile`: rettangoli bianchi r24 alla scatola del bersaglio **con la Home scorsa di 200** (card Patrimonio 16,427 370×119; tessera Carte 207,630 179×110), opacità 0 tranne il velo del tocco.
- Fondale vivo: 3 ellissi a gradiente radiale per contenitore (`glow-a` #EEDC00 15%, `glow-b` #2F6BFF 21%, `glow-c` #0047BB 21%; misure in `build_nav.js`).

## 4 · Coreografie (tempi effettivi del pilota)
### Navigazione — 18,0 s
| t (s) | gesto | cosa si muove |
|---|---|---|
| 0–1,4 | — | Prelogin ferma, fondale vivo |
| 1,40 | tocco «Accedi» (201,296), pallino scuro | — |
| 1,60–1,90 | — | **dissolvenza** Home 0→1 (0,30 EASE_OUT) + Home 1,02→1 (molla 0, 0,5) · status, home indicator, tab bar 0→1 insieme · Prelogin spenta (HOLD) a 1,96 |
| 3,00–4,00 | flick breve | Home 0→200 (dito 0,15 + rilascio 0,85) · edge 3,05 · topbar compatta 3,2 · scrollbar 3,0–4,2 · fondale −15% in parallasse |
| 4,40 | tocco sulla card Patrimonio (201,487) | velo 6% sulla card |
| 4,40–4,46 | — | pagina Patrimonio **opaca alla misura della card** (OPACITY 0→1 in 0,06) |
| 4,46–4,96 | — | **zoom**: contenitore TX 16→0, TY 427→0, W 370→402, H 119→874, raggio 24→60; page SCALE 0,92→1 (+TX/TY di compensazione); velo Home 0→15%; Home ferma |
| 4,75–5,10 | — | bottone indietro di vetro nasce: 0,85→1 (molla 0,15) + opacità 0,2 |
| 6,20 | tocco indietro (34,88) | bottone 1,06 + luce 14%, poi 0,85 e via |
| 6,25–6,81 | — | zoom inverso esatto; la pagina svanisce solo quando è tornata card (6,75–6,81) |
| 7,60 | tocco tab Operazioni (133,824) | **contenuto cambia nello stesso istante** (HOLD) · pillola TX 0→68 (molla 0,15, 0,35) con SCALE_X max 1,10 · colori icone/etichette a 7,75–7,95 |
| 9,00 | tocco tab Home (65,824) | idem al contrario |
| 10,20 | tocco campanella nella barra compatta (294,86) | — |
| 10,25–10,75 | — | **push Bacheca**: Bacheca 402→0 · Home e tab bar 0→−120 · velo 10% |
| 11,80–12,25 | swipe dal bordo, il dito trascina 10→230 | Bacheca 0→220 lineare · Home −120→−54 · velo 10→4,5% |
| 12,25–12,75 | rilascio | Bacheca →402, Home e tab bar →0 (molla 0) |
| 13,00 | tocco tessera Carte Postepay (296,685) | velo 6% |
| 13,05–13,55 | — | **push Carte** (tab bar ferma) · bottone indietro nasce 13,15–13,50 |
| 14,80 | tocco indietro | bottone 1,06 + luce; **pop** 14,85–15,35 |
| 16,00–16,95 | flick verso l'alto | Home 200→0 (nessun rubber band in cima) |
| 17,40–17,70 | — | **dissolvenza** alla Prelogin (0,30): Home, status, home indicator, tab bar →0; Prelogin riaccesa (HOLD) a 17,36 |
| 17,70–18,0 | — | Prelogin ferma (+1,4 s all'inizio del loop) |

### Home · scroll — 10,0 s
| t (s) | gesto | cosa si muove |
|---|---|---|
| 0–0,8 | — | fermo |
| 0,80–1,85 | flick | 0→420 (dito 0→60 in 0,15, rilascio 0,9) · edge 0,85 · topbar 0,95 |
| 3,05–4,10 | flick | 420→900 · **tab bar si compatta** 3,10–3,45 (molla 0,15): etichette e tab 2–5 via (0,2), il vetro si stringe da 360 a 88 intorno a MyPoste (WIDTH di «Fill + Shadow» e «Glass Effect»), la barra scende di 8 |
| 5,30–6,60 | flick fino in fondo | 900→1244 (rilascio 0,85) e **rubber band** di 18 px a 1226 (molla 0, 0,3) |
| 7,80 | tap sulla status bar (90,22: a sinistra, l'isola copre il centro) | 7,8–8,4 ritorno in cima EASE_IN_AND_OUT 0,6 · tab bar torna piena 7,85–8,20 |
| 8,4–10,0 | — | fermo (= stato iniziale) |

### Fondale vivo
`driftV2(group, T, C)`: sinusoidi campionate ogni quarto di ciclo (EASE_IN_AND_OUT), ciclo C che divide T (nav C 9 s → 2 cicli; home C 10 s), fasi sfasate fra le tre ellissi. Ampiezze: TX ≤ 18, TY ≤ 20 px; SCALE 0,98–1,04; OPACITY 0,76–1 su glow-c. Parallasse dello scroll −15%. Niente sheen, niente rotazione della luce del GLASS.

## 5 · Tracce (JSON — formato `[t, valore, easing]`, easing = curva DAL keyframe precedente)
Sigle: `page` = spring 0 · `ctrl` = spring 0,15 · `op` = EASE_OUT · `decel` = bezier {0.15,0.85,0.3,1} · `HOLD` · omesso = LINEAR. `S` = 200 (scroll della Home), `W` 402, `H` 874.
```json
{
 "nav": { "T": 18,
  "touch-dark (gestures)": [{"tap":1.4,"x":201,"y":296}],
  "home":       {"OPACITY":[[1.6,0],[1.9,1,"op"],[17.4,1],[17.7,0,"op"]], "SCALE_XY":[[1.6,1.02],[2.1,1,"page"]],
                 "TRANSLATION_X":[[10.25,0],[10.75,-120,"page"],[11.8,-120],[12.25,-54],[12.75,0,"page"],[13.05,0],[13.55,-120,"page"],[14.85,-120],[15.35,0,"page"]]},
  "prelogin":   {"OPACITY":[[1.95,1],[1.96,0,"HOLD"],[17.35,0],[17.36,1,"HOLD"]]},
  "status | homeindicator": {"OPACITY":[[1.6,0],[1.9,1,"op"],[17.4,1],[17.7,0,"op"]]},
  "tabbar":     {"OPACITY":[[1.6,0],[1.9,1,"op"],[17.4,1],[17.7,0,"op"]], "TRANSLATION_X":[[10.25,0],[10.75,-120,"page"],[11.8,-120],[12.25,-54],[12.75,0,"page"]]},
  "home/content (TY = −s)": {"s":[[3.0,0],[3.15,40],[4.0,200,"decel"],[16.0,200],[16.15,170],[16.95,0,"decel"]]},
  "home/bg (TY = −0,15·s)": "stesse chiavi", "scrollbar (TY = 718·s/1226)": "stesse chiavi",
  "scrollbar":  {"OPACITY":[[3.0,0],[3.1,1,"op"],[4.0,1],[4.2,0,"op"],[16.0,0],[16.1,1,"op"],[16.95,1],[17.15,0,"op"]]},
  "home/edge":  {"OPACITY":[[3.05,0],[3.25,1,"op"],[16.55,1],[16.75,0,"op"]]},
  "home/topbar":{"OPACITY":[[3.2,0],[3.4,1,"op"],[16.35,1],[16.55,0,"op"]]},
  "home/hl-card":{"OPACITY":[[4.39,0],[4.4,0.06,"HOLD"],[4.55,0.06],[4.7,0,"op"]]},
  "home/hl-tile":{"OPACITY":[[12.99,0],[13.0,0.06,"HOLD"],[13.15,0.06],[13.3,0,"op"]]},
  "patrimonio": {"OPACITY":[[4.4,0],[4.46,1,"op"],[6.75,1],[6.81,0,"op"]],
                 "TRANSLATION_X":[[4.46,16],[4.96,0,"page"],[6.25,0],[6.75,16,"page"]], "TRANSLATION_Y":[[4.46,427],[4.96,0,"page"],[6.25,0],[6.75,427,"page"]],
                 "WIDTH":[[4.46,370],[4.96,402,"page"],[6.25,402],[6.75,370,"page"]], "HEIGHT":[[4.46,119],[4.96,874,"page"],[6.25,874],[6.75,119,"page"]],
                 "CORNER_RADIUS":[[4.46,24],[4.96,60,"page"],[6.25,60],[6.75,24,"page"]]},
  "patrimonio/page": {"SCALE_XY":[[4.46,0.9204],[4.96,1,"page"],[6.25,1],[6.75,0.9204,"page"]],
                 "TRANSLATION_X":[[4.46,-16],[4.96,0,"page"],[6.25,0],[6.75,-16,"page"]], "TRANSLATION_Y":[[4.46,-34.79],[4.96,0,"page"],[6.25,0],[6.75,-34.79,"page"]]},
  "home/veil":  {"OPACITY":[[4.46,0],[4.96,0.15,"page"],[6.25,0.15],[6.75,0,"page"],[10.25,0],[10.75,0.10,"page"],[11.8,0.10],[12.25,0.045],[12.75,0,"page"],[13.05,0],[13.55,0.10,"page"],[14.85,0.10],[15.35,0,"page"]]},
  "back":       {"OPACITY":[[4.75,0],[4.95,1,"op"],[6.25,1],[6.45,0,"op"],[13.15,0],[13.35,1,"op"],[14.85,1],[15.05,0,"op"]],
                 "SCALE_XY":[[4.75,0.85],[5.1,1,"ctrl"],[6.2,1],[6.3,1.06,"op"],[6.45,0.85,"ctrl"],[13.15,0.85],[13.5,1,"ctrl"],[14.8,1],[14.9,1.06,"op"],[15.05,0.85,"ctrl"]]},
  "back/light": {"OPACITY":[[6.2,0],[6.28,0.14,"op"],[6.45,0,"op"],[14.8,0],[14.88,0.14,"op"],[15.05,0,"op"]]},
  "operazioni": {"OPACITY":[[7.6,0],[7.61,1,"HOLD"],[9.0,1],[9.01,0,"HOLD"]]},
  "tabbar/pill":{"TRANSLATION_X":[[7.6,0],[7.95,68,"ctrl"],[9.0,68],[9.35,0,"ctrl"]], "SCALE_X":[[7.6,1],[7.75,1.10,"op"],[7.95,1,"ctrl"],[9.0,1],[9.15,1.10,"op"],[9.35,1,"ctrl"]]},
  "tabbar/tab1/{icon,label}":     {"OPACITY":[[7.75,1],[7.95,0,"op"],[9.15,0],[9.35,1,"op"]]},
  "tabbar/tab1/{icon,label}-alt": {"OPACITY":[[7.75,0],[7.95,1,"op"],[9.15,1],[9.35,0,"op"]]},
  "tabbar/tab2/{icon,label}-alt": {"OPACITY":[[7.75,0],[7.95,1,"op"],[9.15,1],[9.35,0,"op"]]},
  "tabbar/tab2/{icon,label}":     {"OPACITY":[[7.75,1],[7.95,0,"op"],[9.15,0],[9.35,1,"op"]]},
  "bacheca":    {"OPACITY":[[10.24,0],[10.25,1,"HOLD"],[12.75,1],[12.76,0,"HOLD"]], "TRANSLATION_X":[[10.25,402],[10.75,0,"page"],[11.8,0],[12.25,220],[12.75,402,"page"]]},
  "carte":      {"OPACITY":[[13.04,0],[13.05,1,"HOLD"],[15.35,1],[15.36,0,"HOLD"]], "TRANSLATION_X":[[13.05,402],[13.55,0,"page"],[14.85,0],[15.35,402,"page"]]},
  "touch (gestures)": [{"drag":[3.0,3.15],"from":[300,620],"to":[300,580]},{"tap":4.4,"x":201,"y":487},{"tap":6.2,"x":34,"y":88},{"tap":7.6,"x":133,"y":824},{"tap":9.0,"x":65,"y":824},
                 {"tap":10.2,"x":294,"y":86},{"drag":[11.8,12.25],"from":[10,450],"to":[230,450]},{"tap":13.0,"x":296,"y":685},{"tap":14.8,"x":34,"y":88},{"drag":[16.0,16.15],"from":[300,420],"to":[300,450]}],
  "*/bg": "driftV2(T=18, C=9)"
 },
 "home": { "T": 10,
  "home/content (TY = −s)": {"s":[[0.8,0],[0.95,60],[1.85,420,"decel"],[3.05,420],[3.2,480],[4.1,900,"decel"],[5.3,900],[5.45,960],[6.3,1244,"decel"],[6.6,1226,"page"],[7.8,1226],[8.4,0,"EASE_IN_AND_OUT"]]},
  "home/bg (TY = −0,15·s)": "stesse chiavi", "scrollbar (TY = 718·s/1226, clamp)": "stesse chiavi",
  "scrollbar":  {"OPACITY":[[0.8,0],[0.9,1,"op"],[1.85,1],[2.05,0,"op"],[3.05,0],[3.15,1,"op"],[4.1,1],[4.3,0,"op"],[5.3,0],[5.4,1,"op"],[6.6,1],[6.8,0,"op"],[7.85,0],[7.95,1,"op"],[8.4,1],[8.6,0,"op"]]},
  "home/edge":  {"OPACITY":[[0.85,0],[1.05,1,"op"],[8.25,1],[8.45,0,"op"]]},
  "home/topbar":{"OPACITY":[[0.95,0],[1.15,1,"op"],[8.2,1],[8.4,0,"op"]]},
  "tabbar/glass/{Fill + Shadow, Glass Effect}": {"WIDTH":[[3.1,360],[3.45,88,"ctrl"],[7.85,88],[8.2,360,"ctrl"]]},
  "tabbar":     {"TRANSLATION_Y":[[3.1,0],[3.45,8,"ctrl"],[7.85,8],[8.2,0,"ctrl"]]},
  "tabbar/tab1..5/label + tabbar/tab2..5": {"OPACITY":[[3.1,1],[3.3,0,"op"],[7.95,0],[8.15,1,"op"]]},
  "touch (gestures)": [{"drag":[0.8,0.95],"from":[300,640],"to":[300,580]},{"drag":[3.05,3.2],"from":[300,660],"to":[300,600]},{"drag":[5.3,5.45],"from":[300,680],"to":[300,620]},{"tap":7.8,"x":90,"y":22}],
  "home/bg": "driftV2(T=10, C=10)"
 }
}
```
Pallino (`gestures`): compare in 0,08 (OPACITY EASE_OUT), resta 0,15, svanisce in 0,15; posizione a gradino (HOLD) 0,15 s prima; nei trascinamenti segue il dito LINEAR. Coordinate = centro del dito (il nodo 36×36 si sposta di x−18, y−18).

## 6 · Verifica fatta (fotogrammi a 15 fps sui tre momenti critici)
- **Entrata della Home** (1,57–1,90): mai vuota; per 0,30 s Prelogin e Home si sovrappongono (dissolvenza ammessa dallo spec, scuro su scuro).
- **Zoom** (4,4–5,0 e 6,2–6,8): la pagina è opaca. Nella prima stesura l'opacità durava 0,12 s mentre la molla era già partita e a 4,50 si vedeva la Home in trasparenza dentro la pagina; ora la pagina diventa opaca in 0,06 s **prima** che la geometria parta (e al ritorno svanisce solo dopo essere tornata card).
- **Cambio tab** (7,6 / 9,0): un solo contenuto visibile in ogni fotogramma; si muove solo la pillola.

## 7 · Trappole (v1 + v2)
1. **`export_video` va in timeout a 60 s oltre ~80–100 fotogrammi** (nessun jobId, nessuna cache). Verifiche: timeline intera a 360 px / 5 fps, oppure un clone ritagliato ([1,5–8,1] a 15 fps). Finale 720/30/medium: `seg.js` (clone con tracce ritagliate nella finestra [A,B], tagli in momenti di quiete) + `concat.sh` (toglie l'ultimo fotogramma di ogni segmento). Segmenti ≤ 2,4 s sulla navigazione, ≤ 1,9 s sulla Home; cancellare sempre l'ultimo clone.
2. **LAYER_BLUR sugli aloni rende l'export lentissimo** → ellissi a gradiente radiale.
3. **Le tracce `fills` su un TEXT non rendono nell'export** → testi gemelli in dissolvenza; il gemello navy va a `blendMode NORMAL` (le tab inattive del kit sono `LINEAR_DODGE`: navy su giallo diventerebbe pallido).
4. **Zoom con molla**: la molla parte veloce; qualsiasi dissolvenza che si sovrappone al movimento produce doppia esposizione → opacità a misura di card, prima o dopo la geometria, mai durante.
5. **Uno strato non in uso va spento in HOLD** (Prelogin, Bacheca, Carte, Patrimonio), anche per non mostrare le ombre sul bordo.
6. **Bersagli che scorrono**: con la Home scorsa i Top Controls escono dallo schermo → la campanella si tocca nella **barra compatta** (294,86). Card e tessera si toccano alla posizione con scroll 200.
7. **Bottone indietro**: se sta nel clone scorre e fa push con la pagina; il bottone di vetro iOS resta fermo nella barra → è uno strato globale `Sx/nav/back`, e il frame `indietro` nei cloni va a opacity 0.
8. **Tab bar minimizzata**: non scalare il vetro (gli angoli si deformano) → `WIDTH` dei due livelli del BG (raggio 1000, resta pillola), tab 2–5 ed etichette a 0.
9. Il pallino chiaro su un bottone giallo fa «giallo pallido» → pallino scuro (nero 15%) su Accedi; tap sulla status bar a x 90 (l'isola copre il centro).
10. Topbar compatta: è auto-layout, senza la sua status bar → `paddingTop 63`. Edge alto 140 e ≥ 93% fino a y 109, o il titolo compatto si legge sopra il contenuto.
11. Istanze: i sottolivelli non accettano tracce → `detachInstance()` su SeparateSearch, BG e Tab (nei cloni).
12. Le chiavi senza easing si rileggono come bezier (0.5,0,0.5,1): innocuo solo se il valore non cambia; `lib_v2.kf` mette LINEAR se omesso.
13. Dopo un limite di sessione o un timeout: rileggere tracce e figli delle demo (le scritture possono essere già applicate); gli script v2 sono idempotenti (`clearAll` + riscrittura).
