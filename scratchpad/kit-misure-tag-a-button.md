# `<a class="btn">` contro `<button class="btn">` — misure dal DOM (05/08)

Serve a decidere **con che meccanismo** Figma porta la distinzione fra i due elementi che nel
kit indossano la stessa classe `.btn`: asse variante (se la resa cambia) oppure property non
visiva letta dal template Code Connect (se non cambia). È la metà mancante del **Parcheggio
10**, la cui altra metà — lo scioglimento di `button/href` — era già stata eseguita il 31/07.

Verità = **DOM renderizzato**. Le righe di `core.css` sono state cercate **dopo** la misura.

## Metodo

`tools/ssi_inline.py /pages/ui-elements-form.shtml` → `python3 -m http.server 8077` dentro
`kit_posteit_current/` → Playwright (`playwright-core`, Chromium
`/opt/pw-browsers/chromium-1194/chrome-linux/chrome`) → `getComputedStyle` +
`getBoundingClientRect`.

**Larghezze**: 375 · 768 · 992 · 1200. **49 proprietà calcolate** a confronto per coppia
(box, bordi, colori, tipografia, display, allineamenti, ombre, margini, cursore, transizioni).

**Tre forme dell'esperimento, e solo la terza è valida** — le prime due sono registrate perché
l'errore è istruttivo:

1. **Coppie trovate nella pagina**, raggruppate per set di classi `btn*`. Risultato: 21 coppie
   su 21 «diverse». **Falso**: la chiave ignorava le classi non-`btn` (`d-flex`, `m-0`, utility
   di margine), quindi confrontava elementi in contesti diversi.
2. **Coppie sintetiche affiancate** nello stesso contenitore. Risultato: 19 su 21 identiche,
   **2 diverse** di 8px di padding orizzontale. **Ancora falso** — v. sotto.
3. **Ogni elemento DA SOLO nel contenitore**, stessa classe, stesso testo, misurato uno alla
   volta. È la forma valida.

**Controllo positivo** in ogni passata: `btn btn-primary` contro `btn btn-primary btn-xs`
(stesso tag, classe diversa) → differiscono su `height, width, paddingRight, paddingLeft,
fontSize, lineHeight`. Lo strumento vede le differenze quando ci sono.

## Esito: 22 combinazioni su 23 sono identiche, a tutte e quattro le larghezze

Combinazioni misurate: `btn-primary` · `btn-secondary` · `btn-default`, ciascuna nuda e con
`btn-xs`; `btn-default btn-link` con e senza `btn-xs`; `btn-responsive` (primary e default);
`btn-cta` (primary, +`btn-xs`, +`btn-xxs`, +`btn-md`); `btn-xs-expand` (primary e default);
`disabled` (primary e secondary); `btn-ellipsis`; `btn-icon`; `btn-overlay`; `btn-addon`;
`btn-filter-search`.

**L'unica differenza vera è `.btn-overlay`**: su `<button>` il fondo calcolato è
`rgb(239, 239, 239)` — il `buttonface` dell'user agent — contro `rgba(0,0,0,0)` su `<a>`,
perché la classe non dichiara nessun `background`. Nel kit `.btn-overlay` esiste **solo su
`<a>`** (1 occorrenza di produzione, `cards-picture-stretch-mosaic-overlayclick-01.html`):
è una **trappola latente**, non uno stato che il kit rende. Segnalazione al kit, non lavoro
Figma.

> **La trappola di metodo che vale più del risultato.** Nella forma 2 due combinazioni
> davano `<a>` padding-x **0** e `<button>` padding-x **4** (59,31 contro 67,31 di larghezza).
> Sembrava una differenza di tag ed era una differenza di **posizione**: il kit ha
> `.btn + .btn-xs.btn-default:not(.btn-cta) { padding: 2px 4px }` (`core.css:9974`), che
> colpisce il **secondo** di due fratelli. Il controllo che lo scopre è invertire l'ordine:
>
> | combinazione | ordine | primo | secondo |
> |---|---|---|---|
> | `btn btn-default btn-xs` | `a` + `button` | a: 0px / 59,31 | button: 4px / 67,31 |
> | `btn btn-default btn-xs` | `button` + `a` | button: 0px / 59,31 | a: 4px / 67,31 |
> | `btn btn-default btn-link btn-xs` | `a` + `button` | a: 0px / 65,5 | button: 4px / 73,5 |
> | `btn btn-default btn-link btn-xs` | `button` + `a` | button: 0px / 65,5 | a: 4px / 73,5 |
>
> La differenza segue la **posizione**, non il tag — ed è già modellata in Figma dall'asse
> `Margin`. **Un esperimento a due fratelli non isola il tag in un kit che ha una regola sul
> fratello adiacente**, e la regola c'è proprio sulla combinazione su cui l'esperimento
> sbagliava.

## Quanti sono, e di chi sono — markup di produzione

Include risolti ricorsivamente dalle **51 pagine di produzione** (`pages/**/*.shtml` meno le
4 `ui-elements-*`, che sono la vetrina): 152 file di produzione, 28 solo-demo.

| famiglia Figma | classe discriminante | prod `<a>` | prod `<button>` |
|---|---|---:|---:|
| `button/default/on-{light,dark}` | `btn-primary` \| `btn-secondary` | 88 | 22 |
| `button/text/on-{white,light,dark}` | `btn-default` | 50 | 15 |
| `button/icon/on-{light,dark}` | `btn-cta` | 10 | **14** |
| `link/default` | `btn-link` | 50 | 22 |

**Entrambi i tag sono di produzione in tutte e quattro le famiglie**, e su `btn-cta` il
`<button>` è perfino la maggioranza. Esempi di produzione con `<button>`:
`includes-da/navigation/right-side-offcanvas-bacheca.html`,
`includes-da/navigation/left-side-offcanvas-sites.html`,
`includes-da/navigation/drilldown-menu.html`, `includes-da/footer/footer-content-extra.html`,
`pages/posteit-area/cerca/cerca-mappa.shtml`,
`pages/posteit-area/form-generic/form-01.shtml`.

Il kit scrive i `<button>` in tre forme: senza `type`, con `type="button"`, con
`type="submit"` (+ `form`/`formaction`). Il template emette `type="button"`, che è la forma
sicura e presente nel kit. Alcuni portano `title`, come gli `<a>`.

**Difetto del kit rilevato di passaggio**: `includes-da/navigation/right-side-offcanvas-bacheca.html`
ha un `<button … href="/pages/posteit/gamma.shtml">` — `href` su un `<button>` non fa niente.
Segnalazione al kit.

## Modificatori `.btn-*` che Figma non modella — misurati, non chiusi

Dallo stesso censimento, con la divisione produzione/demo (la direttiva del 04/08 mette
**anche le demo** in perimetro):

| modificatore | prod `<a>` | prod `<button>` | demo `<a>` | demo `<button>` | in Figma |
|---|---:|---:|---:|---:|---|
| `btn-xs` | 157 | 36 | 35 | 48 | sì (`Size=xs`) |
| `btn-cta` | 10 | 14 | 48 | 48 | solo dentro `button/icon` |
| `btn-responsive` | 29 | 5 | 37 | 24 | solo su `button-group/default` |
| `btn-xs-expand` | 1 | 13 | 2 | 0 | **no** |
| `btn-ellipsis` | 7 | 0 | 0 | 0 | **no** |
| `btn-md` | 3 | 0 | 0 | 0 | **no** |
| `btn-xxs` | 0 | 0 | 12 | 12 | **no** (solo demo) |
| `btn-filter-search` | 0 | 2 | 0 | 0 | **no** |
| `btn-overlay` | 1 | 0 | 0 | 0 | **no** |
| `btn-addon` | 0 | 0 | 0 | 3 | **no** (solo demo) |

Misure già prese nella stessa passata (etichetta «Invia ora», altezza a tutte le larghezze):
`btn-xxs` **63,31 × 26**; `btn-ellipsis` 115,50 × 52; `btn-addon` 67,50 × 22.

**`btn-xs-expand` è l'unica regola di modo vera della lista, ed è fluida.** Misurata a
**sei** larghezze, due dentro la banda xs come vuole la regola:

| | 375 | 414 | 600 | 767 | 768 | 1200 |
|---|---:|---:|---:|---:|---:|---:|
| `btn btn-primary btn-xs-expand` | 351 | 390 | 576 | 743 | 115,5 | 115,5 |
| contenitore | 351 | 390 | 576 | 743 | 720 | 1140 |

Sotto 768 il bottone vale **esattamente il contenitore**; da 768 torna alla larghezza
naturale. L'ancora, cercata dopo: `.btn-xs-expand { width: 100% }` in
`@media (max-width: 767px)` (`core.css:12703` apre il blocco, `:13477` la regola). In Figma
è dunque un **FILL sotto la soglia**, non un numero per modo — a xs il contenitore del kit è
fluido e qualunque numero congelato lì è sbagliato per costruzione.

**Due classi del kit non esistono in nessun foglio di stile** (controllo positivo nella
stessa passata: `.btn-xs` ha 14 regole in `core.css`, `.btn-addon` 4, `.btn-xxs` 2):

- **`.btn-md`** — zero regole ovunque; l'unico riscontro testuale è `.btn-md-expand`, che è
  un'altra classe. È scritta in `pages/posteit-area/private/myposte/bacheca-messaggio.shtml`
  (3 occorrenze) e non fa niente: misurata, `btn btn-cta btn-md btn-primary` dà **93,50 × 52**
  a tutte e sei le larghezze, identico a `btn btn-cta btn-primary` nudo. Stessa famiglia di
  difetto di `.panel-cards-wizard`. Segnalazione al kit.
- **`.btn-overlay`** — zero regole in ogni foglio. È anche l'unica combinazione in cui `<a>` e
  `<button>` divergono, e diverge *perché* la classe non dichiara niente: su `<button>` resta
  il fondo dell'user agent. Segnalazione al kit.

E una precisazione su `.btn-filter-search`: zero regole in `core.css` ma **vive**, in
`assets-da/app/cerca/css/cerca.css` — cercarla nel solo foglio core l'avrebbe dichiarata morta.

Nessuno di questi modificatori è stato chiuso in questa sessione: sono lotti di modellazione
con la misura già pronta.

---

## Addendum 05/08 — i cinque modificatori, misurati in isolamento

Contenitore da 200px, etichetta «Invia» (e una lunga dove serve), viewport 375 e 1200.

| caso | larghezza × altezza | padding | font / interlinea | note |
|---|---|---|---|---|
| `btn-primary` (base) | 86,42 × 52 | 2 / 24 | 16 / 46 | — |
| base **+ icona** | 114,42 × 52 | 2 / 24 | 16 / 46 | icona `margin-right` **4** |
| **`btn-cta`** + icona | 88,42 × 52 | 2 / **13,008** | 16 / 46 | icona `margin-right` **0** |
| **`btn-cta`** | 64,42 × 52 | 2 / **13,008** | 16 / 46 | — |
| `btn-xs` | 73,88 × 36 | 2 / 20 | 14 / 30 | — |
| `btn-xs` + `btn-cta` | 37,88 × 36 | 2 / **2** | 14 / 30 | — |
| **`btn-xxs`** | 37,88 × **26** | 2 / 2 | 14 / **20** | — |
| `btn-xxs` + `btn-cta` | 37,88 × 26 | 2 / 2 | 14 / 20 | **identico a `btn-xxs` da solo** |
| **`btn-ellipsis`** (testo lungo) | **200** × 52 | 2 / 24 | 16 / 46 | `max-width:100%`, tronca |
| base (testo lungo) | **325,75** × 52 | 2 / 24 | 16 / 46 | esce dal contenitore |
| **`btn-xs-expand`** | **200** a 375, 86,42 a 1200 | 2 / 24 | 16 / 46 | `width:100%` sotto 768 |

Tre conclusioni che decidono il modello:

1. **`btn-xxs` è una taglia autosufficiente**: da solo rende come `btn-xxs btn-cta`, quindi non
   ha bisogno del modificatore. Cambia padding **e** font-metrics (interlinea 20 contro 30),
   che è ciò che distingue una taglia da un modificatore di padding.
2. **`btn-cta` è un modificatore di padding**, non una taglia: 13,008 al posto di 24 a taglia
   piena, 2 con `btn-xs`, e azzera il `margin-right` dell'icona (`core.css:10011-10022`). È
   **ortogonale** all'asse Size, ed è la ragione per cui `button/icon` lo emette sempre.
3. **`btn-ellipsis` e `btn-xs-expand` non descrivono il bottone ma il suo rapporto col
   contenitore** — `max-width:100%` e `width:100%`. In Figma è la composizione a dichiararlo
   (istanza a FILL), quindi in libreria sono **property non visive** che servono a emettere la
   classe, come `Is Link`.

E uno che sposta la voce di famiglia: **`.btn-addon` non appartiene ai bottoni.** È
`.btn.btn-addon` (`core.css:10305-10320`): azzera fondo, padding, margini, `line-height` e il
gap dell'icona — cioè **smonta** il bottone. Nel kit è il trigger del popover dentro il campo
(`<button class="btn btn-addon" type="button" data-toggle="popover">`,
`pills-light-genericform.html:194,218,1085`), quindi è materia della famiglia **Input**: è
l'addon in coda del `text-field`, che oggi il template emette come `<a href title>`.
