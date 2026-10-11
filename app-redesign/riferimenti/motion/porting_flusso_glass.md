# Flusso Glass in Motion: come portarlo su un'altra Glass

File `S0ylugrYCEhHT8Y7YB0bu0`, page «ANIMAZIONI» `2832:50458`.
Versione di riferimento: **Glass chiara, v2** (specifiche Liquid Glass di Apple, testata gialla a tutta larghezza, Face ID).
La v1 (`3100:10891`) è stata sostituita da G1 v2, che la rimuove da sé (`CFG.replace`).

| nodo | id |
|---|---|
| section «Flusso Glass · Glass chiara · Motion» | `3135:3534` |
| frame animato «Flusso Glass · Motion» (402×874, clip, raggio 55, possiede la timeline da 34,4 s) | `3135:3535` |
| frame «Flusso Glass · Motion · scocca iPhone 18 Pro» (clone dello schermo + istanza di `2265:26000`) | `3136:4201` |

Copie degli script v1: `g1_build_v1.js`, `g2_tracks_v1.js`, `cfg_scura_v1.js`, `porting_v1.md`.

Il flusso è prodotto da **due script parametrici**, che stanno in questa cartella:

| script | cosa fa |
|---|---|
| `g1_build.js` | costruisce i livelli a partire dalle schermate sorgente (le clona, non le tocca). Salva le misure in `sharedPluginData('motion','params')` del frame |
| `g2_tracks.js` | scrive tutte le tracce, leggendo i nodi **per nome** e le misure salvate da G1 |

Per portare il flusso su un'altra Glass si rilancia **G1 con un altro `CFG`** e poi **G2 con il nuovo id del frame**.
Non serve toccare le tracce a mano.

## 1. Mappa dei nodi (nomi stabili)

Le tracce stanno solo su questi contenitori.
Ogni `S/*` contiene **un solo** nodo-schermata (`schermata · <k> (clone di <id>)`).

| nodo | ruolo | tracce |
|---|---|---|
| `S/pre` | prelogin (testata gialla a tutta larghezza, bordo inferiore dritto) | SCALE e OPACITY |
| `G/accedi` (+ `G/accedi/luce`) | copia di «Accedi» sopra il prelogin, solo durante il tocco | OPACITY, SCALE (flessione 1,04) · luce: TX, TY, OPACITY, SCALE |
| `S/home` › `S/home/scroll` | Home | pagina: OPACITY, SCALE, TX (cambio di tab: esce con slide −20) · scroll: TY |
| `G/status-scrim/<vista>` (in `S/home`, `S/ope`, `S/pat`, `G/car/pagina`, `G/bac/pagina`) | scroll edge sotto la status bar, 62 pt, colore del fondo della vista alla profondità dello scroll | OPACITY (appare appena la vista scorre) |
| `G/bottom-scrim/<vista>` (in `S/home`, `S/ope`) | scroll edge sopra la tab bar, 140 pt, statico | nessuna |
| `S/ope` › `S/ope/scroll` | Operazioni | OPACITY, TX (entra con slide +20) · scroll: TY = −min(1000, H−874) |
| `G/velo` | velo nero delle sovrapposizioni | OPACITY |
| `S/pat` › `S/pat/scroll` | Patrimonio (push, pannello senza tab bar) | TX · scroll: TY |
| `G/donut/arco-i` (dentro `S/pat/scroll`) | ciambella ridisegnata come archi a tratto | `PATH_TRIM_END` 0→1 |
| `G/car` › `G/car/pagina` › `G/car/scroll` › schermata | pannello Carte che nasce dalla tessera | contenitore: W, H, TX, TY, raggio, SCALE (pressione), ombra · pagina: SCALE, TX, TY, OPACITY |
| `G/tessera` (+ `G/tessera/riflesso` › `luce`) | istantanea della tessera: il vetro è tolto (niente vetro su vetro dentro il pannello) | OPACITY, SCALE, TX, TY · luce radiale dal punto toccato |
| `G/carta-riflesso` (dentro `G/car/scroll`) | riflesso che passa una volta sulla Postepay | banda: TX |
| `G/bac` › `G/bac/pagina` › `G/bac/scroll` › schermata | pannello Bacheca che nasce dal controllo con la campanella | come `G/car` |
| `G/campanella` (+ `/riflesso` › `luce`) | istantanea del controllo (pillola con tre icone) | come `G/tessera` |
| `G/tabbar` | tab bar (Bottom Bar staccata dalla libreria) | ingresso e uscite: SCALE e OPACITY |
| `G/tabbar/capsula` | capsula dei pulsanti | SCALE (flessione 1,035 al tocco) |
| `G/tabbar/fondo-vetro` › `G/tabbar/ombra`, `G/tabbar/vetro` | fondo della capsula; tutti e tre a vincolo **MIN** | WIDTH (riduzione allo scroll: 360 → solo tab attiva) · `vetro`: effetto GLASS `REFRACTION_INTENSITY`, `SPECULAR_INTENSITY` (0 ↔ valore della versione all'ingresso e all'uscita), `SPECULAR_ANGLE` · `ombra`: DROP_SHADOW `RADIUS` ×1,8 sopra il testo |
| `G/tabbar/tab-1…5` | tab; 2–5 spariscono in riduzione | OPACITY |
| `G/tabbar/icona-1…5`, `G/tabbar/etichetta-1…5` | tinta attiva e inattiva (1 e 2, a fusione NORMAL: la LINEAR_BURN delle inattive renderebbe il blu attivo verde scuro sul giallo); le etichette spariscono in riduzione | colore del riempimento · OPACITY |
| `G/goccia` + `G/goccia/lente` | goccia della tab attiva: si allunga, poi si contrae con molla 0,15. La lente è **solo luce** (bianco 28%), non vetro | TX, WIDTH, SCALE_Y, OPACITY della lente |
| `G/tabbar/riflesso` › `luce` | luce radiale che parte dal punto toccato e attraversa le tab vicine | TX, TY, OPACITY, SCALE |
| `G/copertina` | giallo del launcher, che si ritira nella testata del prelogin con una molla e alla fine riscende a riempire lo schermo | W, H, TX, TY, raggio, OPACITY |
| `G/piastra`, `G/logo` | P che si apre e diventa il logo di libreria (maschera a larghezza animata), poi vola nella testata | come nel 1C, più TX, TY, SCALE verso `logoT` |
| `G/faceid` › `G/faceid/glifo`, `G/faceid/spunta-box` › `G/faceid/spunta` | Face ID: la Dynamic Island si espande in un riquadro nero 104×104 (raggio 30), glifo a tratto, spunta verde, si richiude | riquadro: W, H, TX, TY, raggio, OPACITY · glifo: OPACITY, SCALE · spunta: `PATH_TRIM_END` |
| `G/tocchi` › `G/tocco/1`, `G/tocco/2` | indicatori di tocco | TX, TY, OPACITY, SCALE |
| `G/status`, `G/indicatore` | status bar iOS e home indicator | statici, nessuna traccia |

Ogni schermata clonata viene pulita da G1: si tolgono `Bottom Bar*`, `Home Indicator` e `status bar`.
La status bar dentro un auto-layout invece si mette a opacità 0, così il layout non si sposta.

## 2. Cosa cambia da una Glass all'altra (il `CFG` di G1)

```js
const CFG={
 title:'Flusso Glass · <nome> · Motion', secX:<x libero sulla page>, secY:0,
 replace:'<id della section da sostituire>' | null,
 src:{pre:'<Prelogin>',home:'<Home>',ope:'<Operazioni>',bac:'<Bacheca>',pat:'<Patrimonio>',car:'<Carte Postepay>'},
 plate:'3052:15943', logoKey:'b177a6246bda3a588d6a701f1dc0bf11a7e67ccb',
 cop:{fillFrom:'<id del nodo giallo>'}            // G1 misura il rettangolo del nodo e ne copia il riempimento
   | {x,y,w,h,r, fillFromName:'<prefisso del nome>'}, // oppure il rettangolo scritto a mano
 logoT:{x,y,w},                 // dove finisce il logo del launcher; si misura sull'inchiostro del logo del prelogin
 island:{x:153,y:14,w:96,h:36}, // Dynamic Island, misurata sulla cornice iPhone 18 Pro
 scrim:{},                      // colori forzati dello scroll edge per vista, es. {home:'#F9F9F7'}
};
```

Rispetto alla v1 spariscono `badgeKey`, `checkKey` (l'impronta non c'è più) e `accedi`, `tabCenterY`: «Accedi» si trova cercando il testo che comincia con `Accedi` e risalendo al primo antenato largo almeno 200 e alto almeno 40.

Tutto il resto **lo misura G1 sulle schermate**:
- la tessera (il testo «Carte Postepay» e il suo `Detail Container` o `Card`);
- la pillola `Button Icons`;
- la tab bar `Bottom Bar` → `Tab Bar Buttons` / `BG` / `Selection` / `Tab 1…5`;
- il pulsante «Accedi» (testo + primo antenato ≥ 200×40);
- la ciambella (FRAME `ciambella*` con ELLIPSE ad arco);
- la carta (240–360 × 140–230 col nome «carta» o un riempimento immagine);
- le altezze delle schermate, da cui si calcolano gli scroll.

I **colori** dello scroll edge si leggono dal fondo di ogni vista alla profondità a cui scorre (anche dai gradienti).
I **colori** della tab bar e della goccia non si impostano: G1 stacca la Bottom Bar della versione di destinazione, quindi goccia, vetro e tinte attive e inattive sono già i suoi. G2 legge le tinte dalle icone 1 e 2 e le scambia al cambio di tab.

### Sorgenti già censite (page `2883:30`)

| versione | pre | home | ope | bac | pat | car |
|---|---|---|---|---|---|---|
| Glass chiara (`2883:31`) | 2884:30 | 2886:59584 | 2886:59787 | 2886:59867 | 2885:22323 | 2885:22516 |
| Glass scura (`2883:32`) | 2884:1096 | 2884:1147 | 2884:1396 | 2884:1505 | 2884:1672 | 2884:1842 |
| Aurora (`2883:36`) | 2884:7252 | 2884:7311 | 2885:45691 | 2885:46452 | 2885:46643 | 2885:46836 |
| Notte (`2883:35`) | 2884:6211 | 2884:6270 | 2885:22671 | 2885:22806 | 2885:22979 | 2885:23172 |
| Rosa iridescente (`2883:33`) | 2884:2807 | 2884:2861 | 2884:3099 | 2884:3208 | 2884:3387 | 2884:3546 |
| Giallo iridescente (`2883:34`) | 2884:4488 | 2884:4555 | 2884:4819 | 2884:4941 | 2884:5127 | 2884:5301 |
| Nazionale (`2883:37`) | da censire: la section non era nel censimento delle Glass | | | | | |

Per trovare gli id di una versione nuova: listare i figli della section e prendere i frame il cui nome contiene `Prelogin`, `Home` (escluso `Duo`), `Operazioni`, `Bacheca`, `Patrimonio`, `Carte Postepay`.

## 3. Procedura

1. **G1** (`g1_build.js`): sostituire `CFG` e lanciare con `use_figma` (una chiamata, circa 15 kB). Ritorna `R` (id del frame) e `P` (misure). Se c'è `replace`, rimuove prima la section vecchia; se una section con lo stesso titolo esiste ancora, si ferma.
2. **G2** (`g2_tracks.js`): sostituire `__ROOT__` con l'id `R` e lanciare. Ritorna il numero di tracce (sulla chiara v2: **135**, `skipped: []`), la timeline (34,4 s) e l'id del frame con la scocca iPhone, che G2 crea nella stessa section (`SCOCCA:null` per non crearlo).
   ⚠ Se dopo G2 si corregge una traccia, va corretta anche nella copia dentro la scocca, oppure si rigenera la scocca.
3. **Export**: a scala 2 l'export intero va in timeout, perché il vetro è costoso. Si esporta a segmenti con `seg_tpl.js`:
   - si sostituiscono `__SRC__` (= R), `__A__` e `__B__`;
   - si esporta il clone temporaneo, poi si rimuove;
   - si concatena con ffmpeg tagliando ogni segmento a `round(B·30) − round(A·30)` fotogrammi.
   - Tagli usati (nessuna animazione in volo): `0 · 4.3 · 8.1 · 11.8 · 14.75 · 18.22 · 22.6 · 26.7 · 30.87 · 34.4`.
4. **Controlli dopo il porting**, perché dipendono dal disegno della versione:
   - `cop` e `logoT`: dove si posa il giallo del launcher. `logoT` si verifica misurando l'inchiostro blu del logo nei fotogrammi a 3,85 s (logo in volo) e 4,25 s (logo del prelogin): sulla chiara la prima stima era sbagliata di (+1, +3) pt;
   - la pillola `Button Icons`, che deve esistere nella Home, e la tessera «Carte Postepay»;
   - la Bottom Bar della versione, che deve avere `Tab Bar Buttons`, `BG` e `Selection`;
   - il tocco sulla card Patrimonio (in G2 è approssimato a `tessera.y − 330 − 150`);
   - la tab bar ridotta (12,2–14 s): se il fondo resta largo, i livelli `fondo-vetro`, `vetro`, `ombra` non sono a vincolo MIN (con STRETCH la traccia WIDTH viene ricalcolata dal genitore e non si vede).

## 4. Prova di portabilità: Glass scura (eseguita con la v1)

Per rigenerarla con la v2: `cfg_scura.js` (v2) al posto del `CFG` di G1, poi G2 con il nuovo id. Il CFG v2 sostituisce la section della prova v1 (`replace:'3116:3418'`).

- **Esito.** Con `cfg_scura.js`, G1 e G2 sono girati **senza modificare gli script**. Il risultato è la section `3116:3418` «Flusso Glass · Glass scura · Motion (prova di portabilità)», frame `3116:3419`, con 104 tracce e 34,4 s, come sulla chiara.
- **Tinte.** G2 ha letto da sé le tinte della scura: attiva #003575, inattive bianco e #F5F5F5.
- **Export di controllo.** 0–4,3 s, a scala 1: `scura/seg_0_4.3.mp4`, foglio `scura/sheet.png`. Launcher, piastra → logo, copertina e prelogin scuro sono corretti, e la status bar bianca viene dalla Home scura.
- **Da rifinire.** Il punto di arrivo della copertina (`cop`) e del logo (`logoT`): sulla scura il giallo si posa sulla riga «logo su piastra», che però non è gialla, quindi la dissolvenza finale non è perfettamente continua. Si corregge solo nel `CFG`.

## 5. Export a scala 2 e montaggio nella scocca iPhone

- **Segmenti.** Ogni segmento si esporta a scala 2 e qualità alta. Poi:
  ```
  ffmpeg -i sN.mp4 -frames:v <n> … ; concat ; libx264 crf 21
  ```
  I fotogrammi per segmento sono `129 114 111 88 105 131 123 125 106` (totale 1032 = 34,4 s).
- **Scocca.** In Figma c'è `3136:4201`, creato da G2: un clone dello schermo con sopra un'istanza di «iPhone 18 Pro / Color=Black» (`2265:26000`). Il set non è stato modificato.
- **Montaggio del video.** La cornice è un'immagine con lo schermo trasparente, quindi:
  - sfondo #EDEDEA 1120×2080;
  - video dello schermo a (158,166);
  - cornice PNG (screenshot del solo telaio, 450×920 portato a 900×1840) a (110,120).

## 6. Cosa fa la v2 e dove sta, per specifica Apple

| specifica Liquid Glass | dove |
|---|---|
| comparsa e scomparsa modulando la lente, non solo l'opacità | G2, `G/tabbar/vetro`: `REFRACTION_INTENSITY` e `SPECULAR_INTENSITY` da 0 al valore della versione, insieme a SCALE 0,86→1 con molla |
| tocco: il vetro si flette e si illumina dal punto toccato, la luce si propaga al vetro vicino | G2, funzione `luce()` (ellisse a gradiente radiale che parte dal punto e si allarga ×2,6–3,4) + flessione SCALE su `G/accedi`, `G/tabbar/capsula`, contenitori dei morph |
| morph dal controllo | G2, funzione `morph()`: tessera → pannello Carte, campanella → pannello Bacheca |
| tab bar che si riduce scorrendo in giù e si riespande scorrendo in su | G2, blocco «riduzione allo scroll» |
| scroll edge morbido | G1, `scrim()`: `G/status-scrim/*` e `G/bottom-scrim/*` |
| ombra più forte sopra il testo | G2, `G/tabbar/ombra` RADIUS ×1,8 mentre la vista scorre sotto |
| niente vetro su vetro, vetro solo nel livello di navigazione | G1, `lit()` toglie il GLASS dalle istantanee; la lente della goccia è solo luce |
| angoli concentrici | i raggi derivano tutti dal contenitore: schermo 55, capsula = altezza/2, goccia = altezza/2, Face ID 30 dentro l'isola |
| Face ID nella Dynamic Island | G1 (`G/faceid`) e G2 (blocco «Face ID») |
