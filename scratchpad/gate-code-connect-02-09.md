# I gate Code Connect, resi leggibili (02/09)

`HANDOFF` apriva con «i tre dump sono STALE: gli stessi 329 template danno **43** problemi
contro il dump del 28 e **65** contro quello del 31, e il numero vero non lo sa nessuno».
Rigenerati dalla REST, il numero vero è **49**.

| gate | esito |
|---|---|
| `npx tsc --noEmit` | pulito |
| `check_template_enums` | 189 template, **nessun drift** |
| `check_template_props` | 345 confrontati, **49 problemi** |
| `copertura_cc` | 255 componenti vivi, **3 scoperti**, **4 orfani** |

## Il drift NON viene dal merge del 02/09

Confronto fra il dump in repo (31/08) e quello di oggi, per nodo:
**zero property sparite, zero property nuove** sui 236 nodi in comune. I 4 nodi che il
vecchio aveva e il nuovo no sono i `18205:*` (§B); i 20 in più sono i componenti nuovi.

> Il drift è **debito accumulato**, non una regressione del merge — e va detto, perché la
> voce in HANDOFF («i dump sono stale dopo il merge») invitava a leggerlo come tale.

## A. SLOT per variante — 4 voci, meccaniche

Il debito già documentato: `createSlot()` genera un **id di property nuovo a ogni
chiamata**, quindi un set con lo slot su N varianti dichiara N property con N nomi. I
template leggono il nome generico, che non esiste.

| template | legge | il set dichiara |
|---|---|---|
| `action/button-group-default` | `Bottoni` | `Bottoni Inline`, `Bottoni Inline Responsive`, `Bottoni Stacked`, `Bottoni Stacked Responsive` |
| `section/banner-campaign` | `Slide` | `Slide Left/Right × XS/SM/MD/LG` (8) |
| `section/hero-homepage` | `Slide` | `Slide Default`, `Slide MD`, `Slide MD Wide` |
| `section/pill-showcase` | `Corpo` | `Corpo XS/SM/LG × Left/Right` (6) |

## B. Nodo inesistente — 4 voci

`carousel-h-scroll-{news,mosaic,promotion,box-message}` puntano a `18205:*`, che **erano
nel dump del 31/08 e oggi non risolvono**. In Figma non esiste **nessun** `carousel/h-scroll/*`
(cercato su tutte le page: ci sono `carousel-services`, `carousel-b`, `carousel-arrows`,
`carousel-dots`, `carousel-indicator` e nient'altro). Sono anche i 4 ORFANI della copertura.

> Il kit compone la ricetta `slick-h-scroll` **in pagina** (`row row-space` + pista che
> ritaglia + dots assoluti), e in Figma non c'è una famiglia: o i quattro componenti si
> ricreano, o i quattro template si tolgono. È lavoro di qualcun altro: non toccati.

## C. Property che il componente non ha più — 41 voci

Nessuna ha un candidato per rinomina, tranne le sei segnate. Due sotto-tipi, e la
differenza decide la correzione:

**C1 — il concetto è vero nel kit, la property è sparita da Figma.** Qui la correzione
migliore è **ripristinare in Figma**, non mutilare il template:

- **`Is Link`** su `button/default`, `button/icon`, `button/text/default`,
  `button/text/on-intro`, `link/default` — **5 voci**. Il kit ha davvero entrambi i tag
  (199 `<a>` / 73 `<button>`; su `btn-cta` il `<button>` è maggioranza) e la misura del
  05/08 dice che 22 combinazioni di classe su 23 rendono identiche. Oggi **nessuno dei
  cinque set la dichiara**: il tag non è più pilotabile e `getBoolean` restituisce
  `undefined`, cioè la classe non viene emessa mai.
- `href` · `title` (breadcrumbs-item), `label` · `product` (header/cart-bar),
  `value` · `label` (progress-bar/item), `title` · `trigger-label` · `dismissible`
  (popover), `group-name` (toggle/group), `Condividi` (social-icons).

**C2 — il modello è cambiato e la property è stata cancellata a ragione.** Qui va
riscritto il template:

- `hero-homepage` `has-cta`, `has-head-pill`, `Pillole` — **già dichiarate orfane il
  19/08** in questo repo: nessun layer le referenziava dopo che il pannello è passato in
  `.building-blocks/hero-slide`. Cancellate poi in Figma; il template non lo sa.
- `advantage-detail-spec/contenitore` `has border` — orfana con default `true`, nominata
  il 20/08 come «bomba a orologeria» e poi rimossa.
- `Image Type` su `bg/config-01`, `bg/config-01-stretch`, `bg/stretch`,
  `appointment/consultant` (su `bg/default` esiste ancora); `has-cta` su `bg/default`
  (c'è `has-p`); `bordered` su `figure/table` (ora `Figcaption` + `Table` slot);
  `abstract-spacing` su `list/default` (ora `Items` slot + `family`);
  `Leading Icon Type` sulle chip; `Truncate Label` su `button/default`;
  `Icon Type` su `button/icon` e `button/text/on-intro`;
  `has subtitle` · `has body text` · `has button` su `abstract-myposte-conti`;
  `has breadcrumb` su `abstract-my-poste`; `has-small-text` · `has icon` su
  `advantage-detail-spec-boxed`; `has price info` su `box-message/head-my-poste`;
  `has-CTA` su `box-message/rack/custom`; `breakpoint` su `atoms-carousel-b-item`
  (collassato il 28/08: l'asse non esiste più, i valori sono per modo).

## Copertura: 3 scoperti

`logo-tg-poste`, `cart-promo`, `ico-consulente` — asset aggiunti alla page `Asset` senza
template. Sono la coda della cascata degli asset, non un difetto di modello.

## Perché non ho corretto

Delle 49, **8 sono meccaniche** (A e B) e **41 chiedono di decidere cosa il template debba
emettere adesso** — e per le cinque `Is Link` la scelta giusta è quasi certamente
l'opposto di toccare il codice: rimetterle in Figma. È un giro dedicato, non una passata.
