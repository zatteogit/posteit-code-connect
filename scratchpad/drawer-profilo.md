# Il drawer Profilo — thread 1905255174 «fai verifica visiva» (04/09)

Terzo e ultimo dei thread in cui l'utente aveva l'ultima parola. Il pin cade sul drawer
Profilo (`offcanvas`, main `11315:454`, page Navigation), che il kit include su **14 pagine**.

**Esito**: banda intro e contenuto al kit alle quattro bande, due template Code Connect
riscritti, due difetti di passaggio chiusi sul drawer bacheca, e le **200 altezze identiche
alla cifra** — impronte `3722701944 · 3799039282 · 3548158092 · 3036692565`.

---

## 0. Come si misura un drawer

Il kit rende **tutti** i `.side-offcanvas` chiusi (`side-offcanvas-close`,
`aria-hidden="true"`); li apre il JS. Per misurarli si toglie quella classe — e **solo su
quello che serve**: i quattro pannelli stanno tutti a `position: fixed` nello stesso punto,
quindi aprendoli insieme si impilano e lo scatto mostra il drawer sbagliato (nel primo giro
è uscito il pannello assistenza, bianco con i link blu, e ci ho costruito sopra mezza
diagnosi).

E lo scatto va fatto **sull'elemento**, non a pagina intera: un `position: fixed` in uno
screenshot full-page compare una volta sola e non dove lo si cerca.

Sonde (tutte in `scratchpad/btnd/`, perché uno script in `/tmp` non risolve
`playwright-core`):

| file | che cosa misura |
|---|---|
| `sonda_drawer_profilo.mjs` | l'albero del drawer aperto con margini e padding computati (env `PAG`, `BANDE`) |
| `sonda_drawer_wave.mjs` | il computed style dell'`::after` e le quattro righe dell'intro |
| `scatta_drawer.mjs` | screenshot d'elemento del drawer aperto (env `PAG`, `SEL`, `BANDE`, `DEST`) |
| `sonda_bacheca_drw.mjs` | i fill delle icone nel drawer bacheca |

⚠ Il percorso della pagina lo dà `scratchpad/pagine.tsv`, e **non si indovina**:
`profilo` sta in `/pages/posteit-area/private/myposte/profilo.shtml`, non in
`/pages/posteit/`. E `ssi_inline.py` vuole il percorso che comincia per `/pages/`.

---

## 1. Il difetto principale: il padding applicato due volte

Non era il contenuto. Nel kit `.side-offcanvas-content-fixed` porta

```css
/* core.css 12054-12063 */
margin:  -84px -24px 24px -48px;   /* xs: -60px 0 0 -24px */
padding:  84px  24px  0   48px;    /* xs:  60px 0 24px 24px */
```

cioè **il margine negativo annulla il padding del guscio**, la banda dipinge da bordo a bordo
e se lo riapplica per conto suo. In Figma il padding era applicato due volte:

| | Figma prima | kit |
|---|---|---|
| banda (sm) | 476×220 a (48, 84) | **548×246 a (0, 0)** |
| testo intro | (96, 168) | **(48, 84)** |
| tutto il resto | +34 | — |

**Figma non ha margini negativi, ma ha `itemSpacing` negativo.** Il modello:

- il **guscio** porta solo `padding-bottom: 24`; top, destra e sinistra a **0**;
- **banda** e **contenuto scorrevole** riapplicano `component/offcanvas/padding-{top,right,left}`,
  ognuno per sé;
- il `gap` del guscio è **−60** (`component/offcanvas/intro/flow-gap`) = il `margin-bottom`
  della banda (0 a xs, 24 da sm) **meno** il `padding-top` che il contenuto riapplica (60, 84).

> Il −60 vale a tutte e quattro le bande **per coincidenza del kit**: se una delle due rampe
> cambia, il conto va rifatto. Sta scritto nella descrizione del set.

**Il costo per i tre drawer senza intro è zero, e non per fortuna**: con `show-intro` spento il
guscio ha **un figlio solo di flusso** e un gap non si applica fra un elemento e sé stesso —
quindi il contenuto riparte dal `padding-top` come prima. Verificato: coordinate assolute
invariate su tutte e **12** le istanze (assistenza, sites, bacheca × 4 bande).

### ⚠ Figma non impagina ciò che non renderizza — e vale anche per le SCRITTURE

La banda è `visible: false` sulla main (`show-intro` ha default `false`).
`layoutSizingHorizontal = 'FILL'` su di lei era un **no-op silenzioso**: nessun errore, e la
rilettura confermava il valore vecchio. La regola era già scritta in questo repo per le
*letture* (un nodo invisibile tiene geometria stantia per sempre); vale identica per le
*scritture di layout*.

La sequenza che funziona: **accendere → lasciar impaginare → posare gli strati assoluti contro
la scatola vera → rispegnere**.

---

## 2. Il contenuto: 2 righe su 4, e la scala tipografica

Il markup dell'intro ha **quattro** righe; Figma ne aveva due, e il nome era 20/28.

| riga | kit | portatore Figma |
|---|---|---|
| «La tua area personale» | `span.fs-small` 14/20 in line box **24** | `body/small/regular`, i 4 di discesa sull'involucro `eyebrow` |
| nome utente | `h2.title-large` **28/42**, `mb-2 mb-sm-3` | `heading/large`, margine su `nome-utente` legato a `utility/spacing/2-sm-3` |
| «Il tuo profilo è di» | `span.block` 16/24 | `body/medium/regular` |
| livello | `span.block > strong` 16/24 | `body/medium/bold` |

Nel riquadro riepilogo: le quattro etichette sono **`.label-like` 14/24** (erano 16/24),
«Roberta Bianchi» è in grassetto, e le tre voci `ul.list-icon` avevano **l'icona mancante** —
`064a-sim-card-m`, `066a-credit-card-m`, `070a-local-shipping-2-m`, 24px a `left 2px`.

> **La semantica sfasata è del kit**: Email porta la SIM card, Telefono la carta di credito.
> Riprodotta verbatim, e dichiarata nel template — sostituirla lì renderebbe il template più
> sensato del codice che descrive.

«Esci» aveva la freccia in coda; il kit dà `035a-logout-m` **in testa**.

⚠ E i due TEXT creati da zero sono nati **`#000000`** — `figma.createText()` riempie di nero, e
uno stile di testo **non porta il fill**. Legati a `color/text/default` dopo aver scritto il
grezzo risolto: è la classe del «nero puro», che ricompare a ogni nodo nuovo.

---

## 3. L'illustrazione, e perché il vincolo MAX non bastava

Era `Impostazioni` della library illustrazioni: **un altro disegno**. Il kit usa
`bg-sidebar-profilo`, che è un **`background-image`, non un'illustrazione di libreria** —
quindi la cascata degli asset si chiude al **secondo gradino**: la scheda era già nella page
`Asset` (`13191:106111`, `imageHash 33480e9f1912`). Diff dell'area **29,24 → 0,10**.

⚠ **Una larghezza legata a variabile cresce verso DESTRA e scavalca un vincolo MAX.** Ancorata
con `MAX/MAX` e la `width` su `component/offcanvas/intro/illustration-width`, a sm/md/lg
l'illustrazione usciva a `x=388` con bordo destro **598** in una banda da 548. Il portatore che
regge è un **contenitore steso a tutta la banda**, `ABSOLUTE`, auto-layout orizzontale con
`primaryAxisAlignItems: MAX` e `counterAxisAlignItems: MAX` e `paddingBottom: 12`: lì
l'allineamento fa il lavoro che il vincolo non può fare, e la larghezza resta libera di crescere.

**L'onda** era un rettangolo bianco pieno largo 548 e spostato di 96. Nel kit è il `::after`:
largo `100% + 48 + 24` a `left: -48`, cioè una **finestra da 28 sul bordo superiore** del
pattern `bg-pattern-content-01-white` 3300×100 centrato.

---

## 4. Le misure finali

| | xs | sm |
|---|---|---|
| banda | 414×230 a (0,0) | 548×246 a (0,0) |
| `content-wrap` | 390×146 | 476×162 |
| `obj-intro` | 286,5×122 | 351×130 |
| righe (y) | 60 / 84 / 134 / 158 | 84 / 108 / 166 / 190 |
| pannello scorrevole (y) | 230 | 270 |

Diff a blocchi 8×8 del solo drawer: **7,18 % a xs**, **5,34 % a sm**.

**Cinque variabili nuove** in `Responsive`, gruppo `component/offcanvas/intro/`:

| | xs | sm | md | lg |
|---|---|---|---|---|
| `padding-bottom` | 24 | 0 | 0 | 0 |
| `flow-gap` | −60 | −60 | −60 | −60 |
| `width` | 286,5 | 351 | 351 | 351 |
| `illustration-width` | 160 | 210 | 210 | 210 |
| `illustration-height` | 110,48 | 145 | 145 | 145 |

> ⚠ `intro/width` è una `col-xs-9` dentro una `.row` **annidata**, cioè
> `0,75 × (wrap + 24) − 24`: una frazione, che Figma non sa esprimere. Il numero per modo è
> l'unico carrier, e la formula sta nella descrizione.

**Il cancello delle 200 altezze non poteva vedere niente di tutto questo**: un drawer non è nel
flusso di pagina. Le quattro impronte sono identiche alla cifra prima e dopo, ed è la ragione
per cui il difetto è sopravvissuto a ogni giro numerico.

---

## 5. I due template Code Connect emettevano markup inventato

- **`offcanvas-default`** metteva l'intro come `h2 + p` **dentro** il pannello scorrevole, e
  usava le classi `close-disk` / `close-icon`, che **non esistono in nessun foglio del kit**.
  Ora emette la banda vera, e la chiusura è una sola classe sullo `<span>` interno
  (`icon icon-round icon-round-white` per il disco, niente per la X nuda).
- **`offcanvas-profile-content`** emetteva un `<dl class="summary-list">` — **né la classe né il
  tag esistono nel kit**. Ora emette `.box-summary.box-rack.box-cyan` › `.box-body` ›
  `.row.row-fix` con la `.form-group` e la `ul.list-icon`.

⚠ `Panel ID`, `Accessible name` e `Title` **non sono property**, e le quattro forme del kit ne
vogliono quattro combinazioni distinte. Finché non tornano, il template le deriva dall'unico
segnale che ha: `show-intro` discrimina profilo (14 pagine) da tutti gli altri.

Gate: `npx tsc --noEmit` pulito, accordo property senza «letta e non dichiarata», nessun drift
di enum, copertura **0 scoperti / 4 orfani dichiarati**.

---

## 6. Di passaggio, sul drawer bacheca (stesso guscio)

- «Elimina» aveva l'icona **in coda**; il kit la mette in testa.
- Le due frecce dei tile erano **nere**, legate a `🎨 Illu_Cross/Nero` — il colore che l'icona
  remota si porta — invece del token di ruolo. Il kit dà `rgb(0,71,187)`; ri-legate a
  `color/interaction/default/icon/enabled`. È la classe già chiusa più volte: *un legame
  sovrascritto non compare in `overrides`*, si vede solo confrontando l'**id della variabile**
  fra istanza e main.
- Il glifo dentro il disco di chiusura era `ABSOLUTE` e finiva **502px fuori**, quindi la X non
  renderizzava — su profilo **e** su bacheca. `layoutPositioning = 'AUTO'` lo riporta a (4,4)
  nel disco da 32.

---

## 7. Trappole API pagate in questo giro

- **`setProperties({'Icon Position': 'leading'})` su `button-default` solleva** *«Unable to find
  a variant with those property values»*: quel set ha `default | trailing`, mentre
  `link/default` ha `leading | trailing`. Due famiglie, due vocabolari per lo stesso asse
  (v. `RESIDUI.md` §30).
- **`execSync(..., {stdio:'inherit'})`** sporca lo stdout e rende illeggibile il JSON di una
  sonda: `{stdio:'pipe'}`.
- **Un IIFE `async` dentro uno script `use_figma` ritorna prima di completare**, e il risultato
  esce con gli array vuoti. Il ciclo va in linea, con `await`.
- **Un tetto di profondità in un censimento di componenti** ha mancato le frecce a profondità
  ~10: è la trappola ricorrente, e si toglie il tetto invece di alzarlo.
- **Un render può arrivare dalla cache**: «Roberta Bianchi» sembrava ancora regular dopo aver
  applicato lo stile; con un `maxDimension` diverso usciva in grassetto.
