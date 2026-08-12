# Il segnaposto della mappa — chiuso il 12/08

Richiesta dell'utente: «per il placeholder della mappa, puoi guardare nella page asset».
La page **Asset** ha due mappe (`mappa-offline` 850×500 e `mappa-offline-full` 1366×609) —
e **nessuna delle due è quella giusta**. L'asset che serviva non c'era.

## Il kit non fa un embed cartografico

Il nodo Figma si chiamava `map — SEGNAPOSTO: embed cartografico, nessun componente in
libreria`, con dentro un `dettaglio/000a-placeholder-c` e la nota «da chiedere a chi
possiede la library». Era un buco di library dichiarato, cioè la forma corretta — **per un
problema che non esiste**. Il kit rende una **immagine statica**:

```css
/* app/cerca/css/cerca.css:15-21 */
.map { height: 37.5rem;                                        /* 600 */
       background-image: url(/assets-da/app/cerca/img/map-example.jpg);
       background-position: center; background-size: cover; background-repeat: no-repeat }
@media (min-width: 360px) and (max-width: 767px) { .map { height: 21.875rem } }  /* 350 */
```

`map-example.jpg` è **5100×1202**, 407 kB, e nel kit sta da solo in
`assets-da/app/cerca/img/`. Le due `mappa-offline*` della page Asset sono un'altra cosa:
la prima la usa `cerca-spedizioni` come `<img class="img-responsive">`, la seconda **non la
usa nessuno**.

> **Un'immagine dichiarata nel CSS non compare in un censimento fatto sul markup.** La page
> Asset ha 112 asset presi anche da `assets-da/app/**` (c'è `Accesso@2x`, che sta in
> `app/login/img/`): non è una cartella saltata, è che `map-example.jpg` non è mai scritto
> in un `src`. Lo stesso errore, lo stesso giorno, in due punti: cercando `mappa` nel markup
> di `cerca-mappa.shtml` il `<div class="map">` risulta **vuoto** — c'è solo un commento
> `<!-- map area -->` — e da lì «il kit non renderizza niente» è una conclusione naturale e
> falsa. La sonda sul DOM stampa `backgroundImage` e chiude la questione in una riga.

> **Un segnaposto dichiarato è la forma giusta per la domanda giusta.** Quello qui era
> onesto, scritto bene, con la classe e le righe di CSS nel nome — e diceva una cosa non
> vera («nessun componente di embed cartografico in libreria»), perché la domanda era
> sbagliata. La regola dell'ancora vale anche al contrario: prima di dichiarare una lacuna,
> chiedi *che cosa* il kit renda davvero lì.

## Fatto

1. `map-example.jpg` caricato nel file (`imageHash b1158b67…`, **5100×1202 conservati**, Figma
   non l'ha ridotto) e aggiunto alla page **Asset**, griglia «Illustrazioni, mappe e UI»,
   subito dopo le due `mappa-offline` — stessa forma di card delle altre 111.
2. I quattro frame `map` di `cerca-mappa` (uno per banda, autorati nello slot `Wrap`):
   fill `IMAGE` in **`FILL`**, che è `background-size: cover`, centrato di default; tolti
   il segnaposto e la nota; rinominati
   `.map (cerca.css:15-21) — background-image map-example.jpg, cover, center`.
3. **Il `px-3 px-sm-0` del `content-wrap` non c'era.** A xs il kit dà alla mappa
   `x=16 w=382`, Figma la dava a tutta banda (`x=0 w=414`). Creato
   `component/main/utility/padding-x-3-sm-0` (**16 · 0 · 0 · 0**) e legato a
   `paddingLeft`/`paddingRight` dei quattro `content-wrap`. È un token dell'**utility**, non
   della mappa: nel kit la coppia compare due volte, su `cerca-mappa` (avvolge la mappa) e
   su `cerca-risultati-luoghi` (avvolge un pannello).

## Verifica

Ritaglio della banda della mappa, Figma contro lo scatto del kit alla stessa larghezza,
**a scala 1**:

| | media della differenza (0-255) | pixel con differenza > 16 |
|---|---|---|
| lg 1200 × 600 | **0,57** | 0,51 % |
| xs 414 × 350 (banda intera, margini compresi) | **0,58** | 0,35 % |

Il residuo è ricompressione JPEG e rasterizzazione. Le altezze di pagina non si sono mosse
(1337 · 1537 · 1709 · 1729): la scatola era già giusta, mancava solo la vernice.

> **Il crop combaciava anche prima di correggere il `px-3`, e non era una prova.** Con
> `cover` centrato, una finestra di 414 e una di 382 mostrano lo stesso punto dell'immagine
> al centro: il pixel 16 della prima *è* il pixel 0 della seconda, perché la differenza di
> larghezza è esattamente 32 e il centro non si muove. Confrontando la sola regione comune
> tornava tutto; il difetto stava nei 16px di margine per lato, cioè fuori dalla finestra
> che stavo confrontando.

## 📐 Aperto

`cerca-spedizioni` usa lo stesso `.map` con `mappa-offline.jpg` (850×500,
`img-responsive`), e in Figma **quel blocco non c'è affatto** — nessun nodo con `map` nel
nome sul frame lg. L'asset invece c'è già nella page Asset. Al turno di quella schermata
(Σ2197).
