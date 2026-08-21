# I cinque drawer del kit (20/08)

Rilievo dell'utente: «manca `menu` (con il drawer aperto)» e «dobbiamo mettere anche gli
altri drawer presenti». Censiti, misurati, e due varianti costruite.

> **Nel kit i drawer nascono CHIUSI su tutte e 50 le pagine**, e nessuna misura statica li
> vede: `.side-offcanvas` porta `side-offcanvas-close` nel markup, che vale `translate ±548px`
> + `visibility: hidden`. Sono la stessa classe di difetto degli stati sticky («esistono solo
> scrollando») — con l'aggravante che qui il markup c'è, quindi ogni censimento *di presenza*
> li conta e ogni censimento *di resa* li perde.

Strumento: `sonda_dom.mjs` ha ora **`--js=<espressione>`**, valutata nella pagina subito prima
di misurare e **dopo** aver spento le transizioni (accendere lo stato prima significherebbe
misurare un fotogramma dell'apertura). Esempio reale:

    node tools/gate/sonda_dom.mjs --pagina=home --larghezze=414,1334 \
      --js="document.querySelectorAll('.side-offcanvas').forEach(e=>e.classList.remove('side-offcanvas-close'))" \
      --sel='#siti-navigazione|@|#siti-navigazione .side-offcanvas-obj'

## I cinque

| file | id | lato | su | in Figma |
|---|---|---|---|---|
| `left-side-offcanvas-sites` | `#siti-navigazione` | **sinistra** | 31 pagine | ✅ costruito (`header=sites`) |
| `right-side-offcanvas` | `#assistenza-side` | destra | 53 pagine | già c'era (`header=default`) |
| `right-side-offcanvas-profilo` | `#menu-profilo` | destra | 14 pagine | già c'era (`header=profilo`) |
| `right-side-offcanvas-bacheca` | `#bacheca-side` | destra | 8 pagine | ✅ costruito (`header=bacheca`) |
| `drilldown-menu` | — | a tutto schermo | **1** (`menu.shtml`) | pezzi sì, composita no |

## Misure da non ri-derivare

Guscio comune (`core.css` 11993-12119, 12831-12848; `SPEC-NAVIGATION.md` §2): pannello **548**
(a xs `calc(100vw − 24)`, cioè 414 su viewport 414), `position: fixed` a tutta altezza — quindi
la sua ALTEZZA è il viewport, non il contenuto —, z-1041 sopra `#overlay` (#1A1C1E al 50 %).
Padding **84/24/24/48**, a xs **60/0/24/24**. `.side-offcanvas-content` ha `padding-right: 24`.
`.side-offcanvas-obj` distanziati **32** (24 a xs). `h2.title-large` **28/42** bold, `margin-bottom`
32 (24 a xs).

Chiusura: `sites` e `default` hanno il **glifo 24** a `top 36 / right 22` (xs `20/20`);
`bacheca` lo mette in un `icon-round-white` **32**.

> **`.icon-round-white` è letteralmente `background: #fff`** (`core.css:7862`), quindi su un
> pannello bianco **non si vede**. Cambia la *scatola* (32 invece di 24, e la X rientra di 4),
> non il colore. Scritto nella descrizione del set, perché un disco bianco su bianco si legge
> come un difetto e qualcuno lo «correggerebbe» dipingendolo.

Voce del menu siti (`.menu-navigazione .menu-section ul li`, `core.css` 12361-12440), misurata
su `home` a 414 e 1334: **40** = padding `8 0 8 28` + testo **16/24 semibold #0047BB**; margine
2 sopra e sotto che collassa fra fratelli → **gap 2**; raggio 8; attivo su **#F2F8FF**. La `ul`
porta `margin-top: 8`, che collassa col `margin-bottom: 32` del titolo → **il distacco è 32**.
Cinque voci = `5×40 + 4×2` = **208**, esattamente la `ul` del kit.

> **Non riusa `.building-blocks/drilldown/item`**, che ha le stesse metriche ma un'altra ancora
> (`core.css` 12273-12342). È la regola già scritta per `component/header/slim/label`: due
> ancore che convergono sugli stessi numeri restano due componenti.

> **`sites` è l'unico a due livelli** (`data-menu-lv` 0 e 1). Il secondo — «Business», 3 voci —
> nel kit rende **0** finché non lo si apre: modellato il solo livello 0, e il fatto sta nella
> descrizione. *Uno stato dentro uno stato: il drawer chiuso conteneva un pannello chiuso.*

## `menu.shtml`, e perché non è «una pagina col drawer»

Il `drilldown-menu` **non è un `.side-offcanvas`**: sta dentro `<header>`, è `position: fixed`
a tutto schermo (`#content-menu`, 1000 di altezza sul viewport) e **non contribuisce all'altezza
del documento**. La pagina sotto è una Concept B con tre blocchi di `main`
(`#content-abstract` dark, `#content-main` multiwrap, un terzo `.content`), più testata e piede:
è da lì che vengono i 2261 · 1809 · 1979,19 · 2034 della base.

⚠ Quindi `menu` si costruisce come **pagina normale + uno strato assoluto** sopra, non come
variante di un'altra schermata.

## `menu` costruita (20/08) — ed era `b01` con un velo sopra

> **Il diff del `main` e le altezze del kit dicono la stessa cosa, e la dicono in due modi
> indipendenti.** `menu.shtml` e `scheda-concept-b01-elenco.shtml` hanno il `main` identico —
> tre differenze in tutto, tutte in un attributo `title=` o in un a capo del sorgente, nessuna
> che renda — e il kit le misura **2261 · 1809 · 1979,1875 · 2034 a entrambe**. `menu` *è* b01
> più il drilldown: costruita clonandone il gruppo, non da zero.

Costo del non averlo cercato: la riga `menu` della tavola portava **Σ 508** (+58 / −132 / −138
/ −180), numeri **riportati** dalla base perché la schermata non era sulla page. Il valore vero
è **Σ 12**, cioè il residuo di b01 — e non c'era niente da costruire di nuovo. *Un numero
riportato è un numero di cui nessuno ha verificato l'ipotesi che lo genera.*

Il drilldown è un **velo assoluto**, non un blocco: `#content-menu` è `position: fixed`, `top`
= altezza della testata (96 a xs, 108 da sm), altezza = **viewport** (1000), fondo
**`rgba(0,0,0,.5)`** — è lo scrim — e le colonne bianche dentro sono alte quanto la banda
visibile (**904 · 892 · 892 · 892**). Non contribuisce all'altezza del documento, e infatti i
quattro frame non si sono mossi di un pixel aggiungendolo.

Costruito `drilldown/menu` (`breakpoint = xs-sm | md-lg`) sopra il `drilldown/layer` che c'era
già: **a xs e sm il kit rende UN solo strato** (gli altri due sono `display:none`, `w=0 h=0`),
**da md ne rende TRE** affiancati (321,33 a md; 388/387/386 a lg). Non è una differenza di
misura, è una differenza di struttura, e nessuna variabile per modo la sa portare.

⚠ **Residuo dichiarato**: i tre strati portano ancora il contenuto di default del `layer` (stesso
titolo e stesse quattro voci ×3). Il kit dà «Il mondo Poste» → «Conti e invio denaro» →
«Operazioni», con quattro `.drilldown-section-obj` per strato (114 · 96/56 · 564 · 242/218 a
md/lg) e un `.drilldown-section-separator` sul secondo. I titoli sono a posto, le voci no.
