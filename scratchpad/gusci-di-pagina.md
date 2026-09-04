# I gusci di pagina: fondi renderizzati e ciò che c'è dietro (03/09)

Misura, non scrittura Figma. Catena: `tools/ssi_inline.py` → `python3 -m http.server`
dentro `kit_posteit_current/` → Playwright (Chromium preinstallato,
`PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers`). Protocollo del progetto: eager
loading via `preparaPagina`/`attendiImmagini`, niente scroll, transizioni spente
**dopo** il primo assestamento e **prima** di aprire lo stato via JS (mai
chiamando le funzioni commentate — non ce ne sono da chiamare, v. sotto).
Script: `scratchpad/sonda-gusci.mjs` → `scratchpad/gusci-di-pagina.json` (dump
completo). `npm install` è stato necessario (playwright-core non era
installato in questo container fresco).

Pagine misurate, alle quattro larghezze 414 · 768 · 1024 · 1334:

- **drilldown**: `menu.shtml` (`/pages/posteit/menu.shtml`) — **nessuna
  apertura via JS è stata necessaria o possibile**, v. §1.
- **offcanvas**: `home.shtml` per la sinistra (`siti-navigazione`), `login.shtml`
  per la destra (`assistenza-side`) — aperti cliccando i trigger reali via
  `element.click()` (non `pg.click()`, che falliva per "element not visible":
  i bottoni della fedbar/navbar non sono nel flusso visibile a ogni banda, ma
  sono comunque cliccabili via DOM e il click reale è quello che conta).
- **modal**: **non** su `login.shtml` (il trigger reale è rotto, v. §3) ma su
  `pages/ui-elements-form.shtml` — una pagina di galleria, **assente da
  `scratchpad/pagine.tsv`** (verificato: 0 occorrenze), esattamente come
  suggerito.

---

## 1. Drilldown menu (`menu.shtml`)

**Fatto misurato, non dedotto**: `grep -rn "drilldown"` su **tutti** i file
`.js` del kit (`assets-da` e `assets-custom`) non trova **nessuna**
occorrenza. Le «quattro funzioni commentate ~496-559» di `utilita.js` esistono
davvero (`navSideMenu`, `menuPanelOpn`, `menuBack`, `menuReset`) ma **operano
su `.offcanvas-panel`/`data-menu-lv`**, la struttura del *vecchio* «menu a
pannelli» (`#siti-navigazione`), non su `.drilldown-layer-wrap`/`#layer-0N`.
Per il drilldown non c'è **nessun** JS, né vivo né commentato: **il guscio
rende già "aperto" al semplice caricamento della pagina**, senza alcuna
manipolazione di classi o attributi. `menu.shtml` è, letteralmente, lo stato
aperto del drilldown fissato come pagina a sé — non serve aprirlo, va solo
misurato.

| elemento | bg reso | posizione | scatola (414 · 768 · 1024 · 1334) | riga core.css |
|---|---|---|---|---|
| `#content-menu` (`.content` che avvolge il nav) | `rgba(0,0,0,0.5)` | `fixed`, z-index 2, `left:0`, `top:auto`→risolve alla posizione statica (96/108/108/108px, cioè subito sotto l'header) | w=100% viewport, h=100vh (1000, la viewport della sonda) a tutte e quattro | 12121→`#overlay` è un'altra regola; il guscio è **12135** `#content-menu {…}` |
| `#drilldown-menu` (`nav.drilldown-menu`) | `rgba(0,0,0,0)` — **nessun fondo proprio** | `static` (nessuna regola CSS lo tocca affatto: `grep` su `core.css` non trova mai `#drilldown-menu` o `.drilldown-menu` come selettori, solo `.drilldown-menu-content …`) | 390×904 · 720×892 · 940×892 · 1140×892 | — (nessuna riga: il nodo non è stilato) |
| `.drilldown-menu-content` | `rgba(0,0,0,0)` | `static` | identica al nav | — |
| `#layer-01` (col-md-4, primo livello) | `rgba(0,0,0,0)` | `relative`; **`display:none` a 414 e 768** (classi Bootstrap `hidden-xs hidden-sm`), visibile da 1024 | 0×0 a xs/sm; 321,33×892 a 1024; 388×892 a 1334 | classi Bootstrap, non core.css |
| `#layer-02` (secondo livello) | idem | idem (`hidden-xs hidden-sm`) | idem | idem |
| `#layer-03` (terzo livello) | `rgba(0,0,0,0)` | `relative`, **sempre visibile** | 414×904 · 496×892 · 321,33×892 · 388×892 | — |
| `#layer-01::before` (pseudo, il "tappeto bianco") | **`rgb(255,255,255)`** | `absolute`, `top:0`, `left:-800px` (=`-50rem` a 16px root), `width:800px`, `height:100%` — **renderizza solo dove `#layer-01` renderizza** (da 1024: getComputedStyle su un host `display:none` a xs/sm restituisce comunque i valori dichiarati, ma `getBoundingClientRect` è 0×0 → non dipinge nulla) | a 1024: `right:321,33px` (cioè il suo bordo destro coincide col bordo sinistro di `#layer-01`); a 1334: `right:388px` | **12145** `.drilldown-menu-content #layer-01::before {…}` |
| `.drilldown-layer-wrap-visible` (il pannello di CIASCUN layer, incl. layer-03) | **`rgb(255,255,255)`** | `static`, dentro la colonna del suo layer | riempie la colonna del layer (es. a 1334: layer-01 388×892, layer-02 387×892, layer-03 386×892) | **12356** `.drilldown-menu-content .drilldown-layer-wrap-visible {…}` |
| `body` | `rgb(253,253,253)` = `#FDFDFD` | `static` | — | `core.css:7544` |

**Dietro**, risalendo da `#drilldown-menu`: `.container` (trasparente) →
`.content-wrap` (trasparente) → `#content-menu` (**`rgba(0,0,0,0.5)`**) — il
primo fondo non trasparente è proprio il guscio scuro del contenitore. Dietro
*quello*, per costruzione CSS (mai coperto da un elemento intermedio opaco),
c'è il `body` **`#FDFDFD`**.

### (a) Il drilldown dipinge un fondo proprio?

**No — è trasparente**, e lo è a due livelli distinti:

1. `#drilldown-menu`/`.drilldown-menu-content` (il `<nav>` e il suo wrapper)
   **non hanno alcuna regola CSS**: zero background, zero position. Sono
   invisibili come contenitori — quello che si vede sono solo i loro
   discendenti (`.drilldown-layer-wrap-visible`, bianco, e il tappeto
   `#layer-01::before`, bianco).
2. Il livello sopra, `#content-menu`, **è** invece un fondo proprio — ma è lo
   **scrim**: `rgba(0, 0, 0, 0.5)`, cioè nero (`#1A1C1E`? no: letterale
   `rgba(0,0,0,.5)`, **non** lo stesso valore di `#overlay` che usa
   `#1a1c1e`) — e copre solo l'area **non** coperta dai pannelli bianchi. Alle
   larghezze dove tutti e tre i layer sono visibili e le loro colonne
   riempiono l'intero `.container` (che a sua volta, essendo centrato, lascia
   margini a sinistra/destra dello schermo), è in quei margini laterali —
   fuori dal `.container` — che lo scrim resta visibile. A xs/sm, dove solo
   `layer-03` (col-sm-8, o full-width a xs) è mostrato, lo scrim resta visibile
   anche a **destra** della colonna (a sm: colonna 496 di 720 di
   `#drilldown-menu`, quindi 224px di larghezza a scrim scoperto dentro il
   `.container`, più i margini del `.container` stesso).

Quindi: **ciò che si vede dietro il drilldown NON è direttamente il `body`
`#FDFDFD`**, ma lo scrim nero al 50% (`rgba(0,0,0,.5)`) di `#content-menu`; il
`#FDFDFD` è un livello ancora più sotto, sempre coperto dallo scrim ovunque
`#content-menu` sia presente (cioè su tutta l'altezza della viewport dalla
header in giù).

---

## 2. Side-offcanvas

Aperto cliccando il trigger reale (`button[aria-controls="siti-navigazione"]`
su `home`, `button[aria-controls="assistenza-side"]` su `login`) — il
meccanismo (`offcanvasToggle`, `utilita.js:566`) **è vivo**, non commentato,
ed è cablato al caricamento da `start-script.js:439`
(`offcanvasToggle('.offcanvas-toggle', overlayOp)`); confermato dal DOM: dopo
il click la classe `side-offcanvas-close` sparisce e compaiono `#overlay` e
`.overlay.concealable`.

| elemento | bg reso | posizione | scatola | riga core.css |
|---|---|---|---|---|
| `.side-offcanvas` (sia `#siti-navigazione` sin. sia `#assistenza-side` dx.) | **`rgb(255,255,255)`** | `fixed`, z-index 1041, `top:0` | **414×1000 a xs** (non 390: la regola `width:100% !important` della banda `max-width:767px` vince su `.pi-xs.pi-mobile{width:100vw}`, e "100%" qui è il 100% del `<html>`, cioè 414 — confermato dal DOM); **548×1000 da sm in su**, invariante | `.side-offcanvas` base: **11997**; override xs: **12831**, dentro `@media (max-width:767px)` aperta a **12703** |
| padding | — | — | **`60/0/24/24` a 414**; **`84/24/24/48` da 768 in su** (invariante) | xs: **12831-12834**; base: **11997-12007** |
| posizione orizzontale | — | sinistra: `left:0`; destra: `right:0` (`translate(0,0)` in entrambi, aperto) | sin. sempre a `x=0`; dx. a `x = viewport−548` da sm (220 · 476 · 786), `x=0` a xs (piena larghezza) | **12018** `.left-side-offcanvas`, **12022** `.right-side-offcanvas` |
| `#overlay` (creato **dinamicamente** dal JS al click, non nel markup) | **`rgb(26,28,30)` = `#1A1C1E`** | `fixed`, copre l'intera viewport, z-index **1040** (sotto l'offcanvas, 1041) | 100vw×100vh a ogni larghezza | **12121-12131** |
| opacità di `#overlay` | **0.5** | — | — | **12128** |
| `#overlay` in flusso o fixed? | **`fixed`** | — | — | — |
| `html.overflow` dopo l'apertura | `hidden` (bdNoOverflow imposta `overflow:hidden` su `html` e `body` via JS, `utilita.js` in `overlayOn`) | — | — | — |

**Dietro** (da `.side-offcanvas`): `aside` (trasparente) → `body` **`#FDFDFD`**
(su `login`, classe `pattern-simple-01` — un pattern SVG che comunque lascia
il colore di base a `#FDFDFD` dove non dipinge); su `home` la catena passa
anche per `.container`/`.content-wrap`/`#content-sites-menu` (tutti
trasparenti) e `header.sticky` (trasparente) prima di `body`
(`pattern-bottom-02`, `#FDFDFD`).

Ma **fra l'offcanvas e il body c'è sempre `#overlay`**, z-index 1040 < 1041:
visivamente, dietro il pannello bianco si vede prima lo scrim
`#1A1C1E`-al-50%, e solo oltre lo scrim (cioè ai lati, dove l'offcanvas non
copre — qui l'offcanvas è largo quanto la viewport a xs, quindi lo scrim non
si vede affatto a 414; da sm in su lo spazio libero a lato dell'offcanvas
mostra lo scrim) il fondo pagina `#FDFDFD`.

---

## 3. Modal

**Il trigger reale di `#loginModal` (su `login.shtml`, produzione) è rotto**:
misurato, non dedotto. Il bottone è

```html
<button form="form-id090909" type="submit" formaction="#" data-toggle="modal" data-target="#loginModal" …>Accedi</button>
```

Bootstrap 3 (`bootstrap.js:1003`) chiama `e.preventDefault()` **solo se
`$this.is('a')`** — qui è un `<button type="submit">`, quindi il click
**sottomette il form** invece di (solo) aprire il modale. Verificato: url
prima `…/__gusci_login.html`, url dopo `…/pages/posteit-area/login/?#` su
tutte e quattro le larghezze, `#loginModal` **non esiste più nel DOM dopo il
click** (la pagina è stata sostituita dalla navigazione). Stessa sorte per
`cerca-spedizioni.shtml`, che ha un secondo modale di produzione
(`#modal-up-01`, classe `.modal-basic`) **senza alcun trigger nel markup** —
CSS e markup vivi, nessun modo di aprirlo dall'interfaccia (classe di difetto
già nota nel progetto: comportamento assente).

Il modale **rende solo su una pagina di galleria**:
`pages/ui-elements-form.shtml` (confermato: 0 occorrenze in
`scratchpad/pagine.tsv`, quindi fuori dal perimetro delle 50 pagine di
produzione), che include `pills-light-genericform-modal.html`. Lì il trigger è
un `<a href="#" data-toggle="modal" data-target="#myModal">`: essendo un
`<a>`, `preventDefault()` scatta e il modale si apre davvero. Misurato su
`#myModal`:

| elemento | bg reso | posizione | scatola (414 · 768 · 1024 · 1334) | riga |
|---|---|---|---|---|
| `.modal` (`#myModal.modal.fade.in`) | `rgba(0,0,0,0)` — **nessun fondo proprio** | `fixed`, copre tutta la viewport, z-index **1050** | 414×1000 · 768×1000 · 1024×1000 · 1334×1000 | bootstrap.css:**5853** (`display:none` di base, tolto da `.in`) |
| `.modal-dialog` | `rgba(0,0,0,0)` | `relative`, in flusso dentro `.modal` | **394×386,14 a 414** (margin 10px per lato); **600×338,14 da 768 in su**, centrato orizzontalmente (x = (viewport−600)/2 = 84 · 212 · 367); `y` **costante a 330,92** a tutte le bande ≥768 | bootstrap.css:**5884** |
| `.modal-content` | **`rgb(255,255,255)`** | coincide con `.modal-dialog` | idem | bootstrap.css:**5889** |
| `.modal-header` | **`rgb(238,220,0)` = `#EEDC00`** | `static`, in flusso | padding `16/24/16/24`, altezza contenuto-driven (70,14) | core.css:**9770** (`background-color:#eedc00`, oltre a bootstrap.css:5918 per il solo padding di base) |
| `.modal-backdrop` (creato **dinamicamente** da bootstrap.js, non nel markup) | **`rgb(0,0,0)` = `#000000`** | `fixed`, copre tutta la viewport, z-index **1040** (sotto il modal, 1050) | 100vw×100vh a ogni larghezza | bootstrap.css:**5901** |
| opacità di `.modal-backdrop` | **0.5** (classe `.in`) | — | — | bootstrap.css:**5914** |
| `body` dopo l'apertura | classe **`modal-open`** aggiunta (`overflow:hidden`, bootstrap.css:5850) | — | — | — |

**Dietro** (da `.modal-dialog`): `#myModal` stesso (trasparente) →
`.main-pills` della pagina (**`rgb(255,255,255)`**) — cioè, sulla pagina di
galleria, il primo fondo opaco sotto il dialogo non è il body ma un pannello
bianco della stessa pagina; irrilevante per il modello del componente, perché
comunque **fra il dialogo e qualunque cosa ci sia sotto c'è sempre il
backdrop** (`#000000` @ 0.5, z-index 1040), esattamente come per gli
offcanvas con `#overlay`.

---

## Due risposte esplicite

### (a) Il drilldown dipinge un fondo proprio, o è trasparente?

**È trasparente** (né `#drilldown-menu` né `.drilldown-menu-content` hanno
una singola regola CSS). Quello che si vede al posto del guscio sono i suoi
**discendenti**: i pannelli `.drilldown-layer-wrap-visible` (bianco pieno,
`#FFFFFF`) e, per il solo `#layer-01`, il tappeto `::before` (bianco, 800px,
serve a coprire lo spazio a sinistra della prima colonna). **Un livello
sopra** il `<nav>`, il contenitore `#content-menu` **sì** dipinge un fondo
proprio: `rgba(0,0,0,0.5)` — uno scrim nero al 50%, letterale (non lo stesso
token/valore di `#overlay`, che usa `#1a1c1e`). Dove i tre pannelli bianchi
non coprono tutta la larghezza dello scrim (ai lati del `.container`
centrato, o a destra dei layer nascosti a xs/sm), **quello che si vede è lo
scrim nero al 50%**, non direttamente il `#FDFDFD` del `body` — il body è
sotto lo scrim, sempre coperto da lui su tutta l'altezza della viewport.

### (b) Che cosa dovrebbe esserci dietro, per una resa fedele

| guscio | dietro necessario | valori |
|---|---|---|
| **drilldown-menu** | **fondo di pagina + scrim**, in quest'ordine dal basso: `#FDFDFD` (pagina) sotto uno scrim `rgba(0,0,0,0.5)` esteso a tutta la viewport dall'header in giù (`#content-menu`, che è il vero "guscio" dipingente — il `<nav>` stesso è trasparente e va modellato come tale, coi suoi pannelli bianchi sopra). Se il campione mostra solo `layer-03` (xs/sm) lo scrim resta visibile ai lati della colonna; se mostra tutti e tre i layer (md/lg) i pannelli bianchi riempiono l'intero `.container`, e lo scrim resta visibile solo nei margini esterni del `.container` centrato. |
| **side-offcanvas** | **fondo di pagina + scrim**: `#FDFDFD` sotto `#overlay` `rgba(26,28,30,0.5)` = `#1A1C1E` @ 50%, fixed, 100vw×100vh, z-index 1040 (l'offcanvas è 1041). A xs l'offcanvas riempie tutta la larghezza quindi lo scrim non è visibile lateralmente (solo se il campione mostra meno del 100% della larghezza va disegnato); da sm in su lo scrim va disegnato negli spazi laterali (viewport − 548px). |
| **modal** | **fondo di pagina + scrim**: qualunque cosa ci sia sotto (pagina, con tutti i suoi elementi), coperta da `.modal-backdrop` `rgb(0,0,0)` @ 0.5, fixed, 100vw×100vh, z-index 1040 (il modal è 1050). A differenza degli altri due il colore dello scrim è **`#000000` puro**, non `#1A1C1E`: sono due velature diverse per lo stesso ruolo (coerente con quanto già registrato altrove nel progetto per `#overlay` vs `.modal-backdrop` — due scrim diversi per la stessa funzione, su tutte le 50 pagine per il primo, sulle 2 col modale per il secondo). |

Tre gusci, tre valori di scrim diversi tutti misurati: `#content-menu`
`rgba(0,0,0,.5)`, `#overlay` `#1A1C1E`@.5, `.modal-backdrop` `#000000`@.5 — un
campione fedele di ciascuno deve portare il proprio, non un valore comune.

---

## Che cosa e' stato fatto, e la voce che la misura ha CHIUSO invece di aprire

L'utente aveva scelto tutte e tre le letture di «mancano sfondi "di pagina"».
La misura dal DOM ne ha eseguite due e ne ha **chiusa una**.

1. ✅ **Il sample tray porta il fondo di pagina.** `sample/surface` aliasa
   `color/display/surface/page` = `#FDFDFD`, cioe' il `<body>` del kit.
2. ✅ **Scrim dietro i gusci a tutto schermo.** Dentro il sample tray, un rettangolo
   `ABSOLUTE` con vincoli `STRETCH/STRETCH` sotto il campione, e padding 24 sul
   sample tray perche' il velo si veda attorno. La pila risultante e' quella del kit:
   **pagina → velo → guscio**. Verificato sul raster: il velo rende
   `(139,140,141)`, che e' `#1A1C1E` al 50 % su `#FDFDFD` **al livello**.
3. ⛔ **«Il guscio dipinge il suo fondo» — NON eseguita, e la misura dice perche'.**
   `#drilldown-menu` e `.drilldown-menu-content` sono **trasparenti**: zero regole
   CSS, `rgba(0,0,0,0)` reso a tutte e quattro le larghezze. Cio' che si vede sono
   i **discendenti** (`.drilldown-layer-wrap-visible` bianco, e il tappeto
   `#layer-01::before` bianco 800px) sopra il velo di `#content-menu`. Farlo
   dipingere sarebbe inventare un valore — e l'incoerenza con `offcanvas`, che
   invece dipinge, non e' un difetto: **`.side-offcanvas` dichiara
   `background-color:#fff` e il `<nav>` del drilldown non dichiara niente.**

> **Due fratelli che si comportano in modo diverso non sono per forza incoerenti:
> la domanda e' se il kit li tratta uguale.** Qui l'incoerenza in Figma
> *riproduce* un'asimmetria vera del CSS, e allinearla avrebbe rotto la fedelta'
> per guadagnare simmetria. Il rilevatore («fratelli che divergono») ha aperto il
> caso, e a chiuderlo e' stata la misura — nella direzione opposta a quella che
> tutti e tre, io e l'utente, davamo per scontata.

### Tre scrim, tre valori, e i token c'erano gia'

| guscio | scrim | valore | token Figma |
|---|---|---|---|
| drilldown | `#content-menu` | `rgba(0,0,0,.5)` | `color/display/overlay/backdrop` (→ `color/black/0`) |
| offcanvas | `#overlay` | `#1A1C1E` @ .5 | `color/display/overlay/scrim` (→ `color/black/10`) |
| modal | `.modal-backdrop` | `#000000` @ .5 | `color/display/overlay/backdrop` |

L'opacita' sta sull'**elemento**, non nel colore — in Figma nodo a `opacity 0.5`
e fill sul colore pieno: si modella il meccanismo. E il **modal in Figma lo scrim
ce l'ha gia'** come fill della propria variante (`#000000 @0.5`), quindi non e'
stato toccato.

> ⚠ **Correzione a una nota del 27/08.** «Il colore grezzo di un paint legato e'
> quello che rende, quindi riscrivilo col valore risolto **prima** di legare»:
> `figma.variables.setBoundVariableForPaint` **lo riscrive da se'** — costruito il
> paint con `#000000` e legato a `overlay/scrim`, il grezzo riletto era gia'
> `#1a1c1e`. La regola vale per i legami fatti in altro modo, non per questa API.
> *Verificato invece di assunto, e la verifica costava una rilettura.*

### Difetto del kit trovato di passaggio

Il trigger del modale di **produzione** e' rotto: su `login.shtml` `#loginModal` e'
un `<button type="submit">` e non un `<a>`, quindi Bootstrap 3 non chiama
`preventDefault()` e il click **sottomette il form** invece di aprire il modale
(misurato: la url cambia e `#loginModal` sparisce dal DOM). Su
`cerca-spedizioni.shtml` non c'e' proprio nessun trigger. Il modale apre solo
sulla pagina di galleria `pages/ui-elements-form.shtml`. → `CENSIMENTO.md`.
