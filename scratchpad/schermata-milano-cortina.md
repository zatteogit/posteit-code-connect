# `milano-cortina` — Σ 52 → 0, e il footer che nessuna pagina condivide

Trentatreesima schermata del ciclo. **1765 · 1167 · 1366 · 1366**, il kit al pixel alle quattro
bande; diff a blocchi 8×8 **16,53 / 11,34 / 14,14 / 11,21 % → 6,92 / 5,14 / 6,00 / 5,25 %**.
Base delle 200 altezze: 555.652,8827 → **555.600,8827**, cioè **−52 esatti** — nessun'altra
schermata si è mossa.

## Passo 0 — i commenti aperti

68 radici aperte sul file, nessuna su `milano-cortina`: i 12 pin recenti proiettati sui frame
cadono su `index · MyPoste`, `login`, `cerca-mappa`, `hub-scheda`, `bacheca-messaggio`,
`glossario`, `brand`, `cerca-spedizioni` e uno sulla page Section.

## Il delta era tutto nel footer, e valeva +26 a xs e sm

`main` era **giusto a tutte e quattro le bande** (795 · 588 · 661 · 661, il kit alla cifra), e
l'header pure. Il footer: kit **874 · 471 · 597 · 597**, Figma **900 · 497 · 597 · 597**.

`Footer-MiCo` (set `7153:133065`, `area × breakpoint`) ha **un consumatore solo**, verificato
camminando i 200 frame di pagina: le quattro bande di `milano-cortina`. Correggerlo è scoped
per costruzione.

Scomposta la colonna `partnership` (`col-sm-5 col-sm-push-1 col-md-push-0 col-md-3`):

| | kit xs | Figma xs | kit sm | Figma sm |
|---|---|---|---|---|
| `h3.h6` (intestazione) | **20** | 30 | **20** | 30 |
| `ul.social-bar` | **58** (`pt-3` 16 + 32 + 10) | 58 | **32** (`p-sm-0`) | 58 |
| gap contenitore → marchio | **16** | 14 | **24** | 14 |
| `padding-bottom` colonna | **0** | 18 | **16** | 16 |
| **totale** | **378** | 404 | **326** | 352 |

> **Lo stesso +26 su due bande, e a comporlo sono pezzi diversi.** A xs viene da
> `10 − 2 + 18`; a sm da `10 + 26 − 10`. La somma coincide, la causa no: se avessi cercato un
> unico difetto da 26 non l'avrei trovato, e correggendo solo la banda che avevo in mano
> l'altra sarebbe rimasta sbagliata con lo stesso numero.

Fatti del kit da non ri-derivare: `h6, .h6` è **14/20, letter-spacing 0,17, peso 600**, con
`margin: 16px 0 8px` (`core.css:332` e `:284`); `ul.social-bar` ha `padding: 10px 0`
(`core.css:11531`), che `pt-3` porta a `16/10` e `p-sm-0` azzera; `.social-bar-container` ha
`margin-bottom` **16 a xs** e **24 da sm**.

## L'intestazione portava lo stile dei bottoni

Il TEXT dentro `Block` vestiva **`component/button/label/xs`** — 14/**30**, letter-spacing 0 —
dove il kit dà `.h6` 14/**20** ls 0,17. Lo stile giusto **esisteva già**: `component/footer/
column-heading`, con in descrizione `footer .content-footer-info h3.h6.block — Inter Semi Bold
14/20, letter-spacing 0,17`, e non lo usava nessuno.

> È il gemello esatto dei due difetti già scritti in `CLAUDE.md` — la voce di fedbar che
> «usava lo stile dei bottoni» (09/08) e la barra slim di `.navbar-object` (13/08). *Comporre
> con la famiglia sbagliata non si vede nella struttura: si vede nel corpo del testo* — qui
> nell'interlinea, e solo dove la colonna non è la più alta.

## Il footer a md: tre colonne congelate a 468

md era a **delta 0** e non voleva dire niente: le tre colonne di link erano
`layoutSizingVertical: FIXED` a **468** ciascuna, con dentro 382 · 408 · 382 di contenuto. Il
468 non era il risultato di niente — era dichiarato, e assorbiva ogni errore interno.

Il kit: `padding-top` **24** (gli 8 di `mt-2` sul blocco delle tre colonne più i 16 di
`margin-top` dell'`h3`), gap intestazione→lista **8**, gap lista→intestazione successiva **32**
(i margini `32` dell'`ul` e `16` dell'`h3` che collassano), `padding-bottom` **32**. Con quelli
e le colonne a `HUG`: **432 · 468 · 456 · 348** contro il kit 432 · 468 · 456 · 348 — e la riga
deriva 468 invece di dichiararlo.

> **Un contenitore congelato al numero giusto è l'alibi perfetto**, ed è la terza volta che
> compare in questo progetto (il blocco 2 di `landing`, la riga di `card-picture`, ora il
> footer). La firma è sempre la stessa: il totale torna e la distribuzione no.

### La voce di lista: 14/22 in una line box da 24

L'`a` del footer è **14/22 peso 400 ls normale** (`core.css:12585`), dentro un `li` **16/24** con
`padding: 6px 0`. Il **line box è quello del `li`**: un elemento inline non accorcia la riga del
blocco che lo contiene.

Figma usava `body/small/regular` (14/**20**, ls **0,3**) con `padding: 8/8`. Su una voce a una
riga i due modelli danno **lo stesso 36** (`8+20+8` e `6+24+6`); su quella a due righe danno
**56 contro 60**. Creato **`component/footer/link`** = Inter Regular 14/**24**, ls 0, e portato
il padding a 6/6 sulle 25 voci.

> **Un difetto invisibile finché il testo non va a capo** — e la ragione per cui l'interlinea
> è 24 e non 22 sta nella descrizione dello stile, altrimenti il primo che la «corregge» al
> valore dell'`a` rompe di nuovo le voci lunghe.

## Il marchio Milano Cortina: cascata chiusa al secondo gradino, e l'override di pagina

Il badge era un **SEGNAPOSTO** grigio 260×260 / 210×210 su tutte e quattro le bande — 1089
blocchi accesi a xs, il 59 % del diff di quella banda. L'asset era **già nella page `Asset`**
(`logo-milano-cortina-2026 1`, hash `9a2ff9e629…`): niente da caricare.

> ⚠ **Scritto sul main, il nome è propagato e la vernice no.** Le quattro istanze di pagina
> portavano un **override `fills`** (SOLID `#D9D9D9`): dopo la correzione il nodo si chiamava
> già `logo-milano-cortina-2026 …` e dipingeva ancora grigio. Il render lo ha detto senza
> equivoci — diff a blocchi **identico alla cifra** prima e dopo. *Quando una correzione sul
> main non muove un pixel, il sospettato non è la propagazione: è l'override.*

## La nota dell'hero, 8px più in basso

Nominata dallo scostamento: la regione a md aveva il minimo a `dy=+3` con diff 29,5 — non uno
spostamento pulito, quindi contenuto. Campionate le righe d'inchiostro: il blocco del titolo
combacia (301..338 in entrambi) e la nota parte a **378 nel kit** e **386 in Figma**.

Il kit: `<p class="fs-extrasmall … mt-1 mt-sm-2">` con margini **4/8 a xs** e **8/8 da sm**
(`content-hero-00.html:67`). Figma: `nota-wrap` con `padding [16, 0]` — stesso totale (52),
distribuzione sbagliata. Portato a **8/8** sulle cinque varianti da sm in su di
`.building-blocks/hero-slide`: **altezza invariata**, la nota sale di 8.

⚠ **La banda xs resta aperta, con la misura.** Lì il kit dà cella **36** con i margini 4/8 che
**escono** (a xs la `col-sm-12` non galleggia), Figma dà `nota-wrap` **56** con `padding [20,0]`
— e la colonna di testo dell'hero è `height: 310` **dichiarata dal kit**, quindi la differenza
non muove la pagina e non si vede nel diff. Va misurata insieme al resto della colonna xs.

## Che cosa resta acceso

- **xs y 484..727** (149 blocchi): l'hero, `dx0 dy0` diff **4,83** — rasterizzazione.
- **xs y 1624..1679 e md y 1288..1343**: il marchio «Crescere sostenibili», rettangolo grigio
  **deliberato** (decisione dell'utente, 26/08).
- **md y 788..863**: `dx0 dy0` diff 8,60 — rasterizzazione.

## Cancello

200 frame su 200, `ok: true`, zero monche, zero stantie, zero sbordamenti; checksum
**555.600,8827** (−52 esatti, tutto e solo `milano-cortina`). `landing` e `premium`, che
condividono `hero-slide`, sono rimaste a Σ 0.
