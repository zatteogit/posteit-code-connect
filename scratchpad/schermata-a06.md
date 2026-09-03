# `a06 · Concept A (Promo)` — cancello visivo (28/08)

Σ era **0** dai numeri (2335 · 1889 · 2025,1875 · 2080 = il kit alla cifra); mancava il gate.
Frame: xs `12627:28064`, sm `12627:28001`, md `12627:27938`, lg `12598:727`.

**Diff a blocchi 8×8: 14,40 / 8,39 / 9,03 / 8,83 % → 13,11 / 8,32 / 8,92 / 8,75 %.**
**200 altezze identiche alla cifra prima e dopo ognuno dei quattro interventi**
(167 922,6424 · 130 124,0096 · 129 016,3335 · 128 527,4197 = **555 590,4052**, zero stantie).

Passo 0: nessun commento aperto proiettato su questa schermata.

---

## 1. L'`h1` non dipingeva, e la causa era l'ordine di disegno di una riga

A xs il titolo «Poste Delivery Standard» non compariva. Esperimento controllato — spento
`sagoma-ellittica`, il titolo appare a 390..416 — quindi era il vettore bianco a coprirlo.

Il meccanismo è **`itemReverseZIndex: true`** sul frame `row` dentro `container`, che fa
dipingere `col-picture` (indice 0) per **ultimo**. Censite le 14 varianti di `hero/intro`
(`12357:2958`): tutte le `concept-a` a `revZ=false`, tutte le `concept-b` a `revZ=true` con
le colonne in ordine opposto — **`breakpoint=xs, concept=a-promo, colonne=5+7` era l'unica
fuori riga**.

Il kit concorda: `#content-abstract.concept-a .abstract-wrap:not(:has(.picture-wrap))
{ z-index: 3 }` (`core.css:12966`, dentro `@media (max-width:767px)`) mette la colonna di
testo **sopra** la sagoma, che ha `z-index: 2`. Messo `revZ = false`; consumatore unico
`a06 xs`. Diff a xs 14,40 → **14,07 %**.

> **L'incoerenza fra fratelli dentro un set nomina il difetto senza il kit**: 13 varianti su
> 14 coerenti col proprio concept, una sola fuori. Il kit è servito solo a dire quale dei due
> ordini fosse quello giusto.

---

## 2. La sagoma di `mode-promo`, ricalcolata dalla formula

Misurato l'arco bianco sui due render a xs (x da 4 a 412, passo 34):

| | 4 | 38 | 72 | 106 | 140 | 174 | 208 | 242 | 276 | 310 | 344 | 378 | 412 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| kit, cima | 324 | 337 | 345 | 350 | 354 | 356 | 356 | 355 | 353 | 350 | 344 | 336 | 323 |
| Figma, prima | 323 | 334 | 340 | 344 | 347 | 348 | 348 | 348 | 347 | 344 | 340 | 334 | 320 |
| Figma, dopo | 324 | 337 | 345 | 350 | 353 | 355 | 356 | 355 | 353 | 350 | 344 | 337 | 322 |

e il **fondo era piatto a 433** dove il kit lo dà curvo, 404..412.

Il modello è quello già scritto per `mode-reverse`: **il bianco visibile è l'OMBRA meno la
FIGURA**, perché una `box-shadow` esterna è ritagliata fuori dal border-box di chi la getta.
I valori di questo selettore (`core.css:13008-13032`, dentro `@media (max-width:767px)`):

```
.picture-wrap::before/::after   width 110%   height 100   border-radius 0 0 50% 50%   bottom 24
  ::before   left: -10    box-shadow  -90px 56px 0 0 #fff
  ::after    right: -10   box-shadow  180px 56px 0 0 #fff
```

Il **blocco contenitore non è `.picture-wrap`** — è `static` — ma `.abstract-wrap`, l'unico
antenato posizionato: a 414 misura x 0..414, y 120..380, quindi il fondo degli pseudo sta a
**y 356** e la larghezza è `1,1 × 414 = 455,4`.

Formula e controllo in **`scratchpad/calcola-mode-promo.py`**; il codice che l'ha scritta in
Figma porta le stesse sei righe di geometria, non i 1410 vertici (il `d` della polilinea è
**19 kB**, oltre il limite di una chiamata). Scatola risultante: **704 × 100 a x = −100,
y = 312** in coordinate di pagina — verificata sul render, 11 colonne su 13 esatte e 2 a 1px.

> **La sagoma è fedele alla banda per cui è calcolata, e sull'altra va ricalcolata, non
> stirata**: gli offset dell'ombra sono **assoluti** (−90 e +180) mentre larghezza e raggi
> sono percentuali, quindi la forma non è invariante di scala. Il vincolo `SCALE` che la
> famiglia usa è quindi un'approssimazione dichiarata: i valori scritti sulla **main** sono
> quelli di pagina divisi per `390/351`, così lo `SCALE` li riporta esatti a **414**, che è
> la banda che il cancello confronta.

---

## 3. Il prezzo era nero dove `.text-emphasis` lo vuole blu

`a06:113` dà `<p class="price-detail text-emphasis">`; misurato dal DOM a 768:
`price-value` **40px `rgb(0,71,187)`**, `price-supvalue` e `price-currency` 24px blu,
mentre `price-info`, `previous-offer` e `price-subinfo` restano `rgb(26,28,30)`. È
esattamente il contratto della property **`color = default | accent`** che
`.building-blocks/advantage-detail-spec/contenitore` porta da sempre: quattro istanze da
`default` ad `accent`, e i sei testi sopravvivono al cambio di variante (verificati prima e
dopo, uguali su 4 su 4).

**Censimento della famiglia sulle 200 bande** — chi porta un prezzo e con quale colore:
`a06`, `scheda-default`, `vol-01` → `accent`; `a01`, `b01`, `menu`, `cerca-risultati`,
`assistenza-chiamaci` → `default`. Combacia col kit voce per voce (`text-emphasis` sta su
`a03`, `a06`, `scheda-default`, `vol-01`, `cards-detailed-bg-02`,
`cards-detailed-recommended-01`, e su nessuno degli altri).

### E md e lg portavano il contenuto di default

`Info=Advantage · Units=7 · Cents=,00 · Subinfo=Lorem ipsum dolet` invece di
`A partire da · 250 · mila · fino al 31/12/2016`. Otto TEXT su due bande, scritti con la
passata idempotente (**una scrittura per sottoalbero per giro**, perché scrivere dentro
un'istanza annidata rigenera gli id dei fratelli): 4 giri × 2, poi `pendenti: 0`.

---

## 4. L'intestazione centrata dove il kit la mette a sinistra

`a06:147` dà `<h2 class="content-heading text-left text-sm-center">`, cioè **left a xs** e
center da sm — misurato: `textAlign` `left` a 414 e `center` a 768 · 1024 · 1334. In Figma
era `CENTER` a tutte e quattro le bande.

**Censimento kit-side**: 20 occorrenze di `content-heading … text-sm-center` su 13 pagine
(tutte e undici le concept, più `brand` ×3, `home` ×3, `menu`, `scheda-default`). Join in
Figma **per testo** sui frame xs: **25 corrette, 1 sbagliata — `a05`**, corretta nello
stesso giro (diff a xs 11,62 → **11,35 %**). Le due «divergenze» su `scheda-default` sono
falsi positivi del join: i nodi trovati si chiamano `h3` e `label` e non sono intestazioni
di blocco.

> ⚠ Il secondo `content-heading` di `a06` (`:180`, «Lorem ipsum title») è **dentro un
> commento HTML**, quindi non va in Figma — e infatti non c'è. La regola dell'ancora vale
> sui commenti come sul CSS morto, terza volta dopo `home` e `scheda-default`.

---

## 5. Che cosa resta acceso, e perché non è un difetto

Su tutte le regioni in testa al diff delle quattro bande lo scostamento minimizza a
`(0,0)` o `(0,±1)` con diff medio 4÷8 — antialiasing **sub-pixel** del kit contro quello in
**scala di grigi** di Figma. Le due sole regioni con un contenuto diverso sono voci aperte
note e non di questa schermata:

- **il marchio del footer a xs** (117 di inchiostro contro i 124 del kit, su tutte e 50 le
  pagine, aperta dal 21/08);
- il badge **«Crescere sostenibili»**, grigio **deliberato** (decisione dell'utente, 26/08).

⚠ A md il render Figma è 1px più alto del kit (2026 contro 2025) perché Figma arrotonda in su
un'altezza `.1875`: `blocchi.py` lo dichiara e confronta sull'area comune.
