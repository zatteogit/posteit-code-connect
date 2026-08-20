# `scheda-default` — la schermata più grande e più lontana

Base di partenza: **Σ 14 863,68** (−6091,27 / −3098,48 / −2863,69 / −2810,24). È la più
lontana dal kit rimasta, ed è **corta**: quasi ogni blocco ha meno contenuto del kit.
Diciannove blocchi `main > .content` su tutte e due i lati, stesso ordine.

## 1. La scomposizione, e cosa dice

| # | blocco | xs | sm | md | lg |
|---|---|---|---|---|---|
| 2 | `content-main` (descrizione) | −890 | −596 | −596 | −628 |
| 8 | `accordion-more` | −696 | −472 | −464 | −422 |
| 5 | `wizard-01` | −746 | −326 | −335 | −370 |
| 10 | `description-01` | −574 | −358 | −382 | −404 |
| 18 | `wizard-03` | −820 | −274 | −250 | −244 |
| 7 | `showcase-right` | −384 | −376 | −280 | −270 |
| 4 | `infotabs` | −238 | −266 | −266 | −272 |
| 15 | `cards-picture` | −447 | −141 | **+92** | **+68** |
| … | (le altre undici) | | | | |

> **Nessun blocco spiega la maggioranza del delta.** Non è il caso di `home`, dove due
> caroselli facevano l'89 %: qui il difetto è distribuito, ed è di **contenuto**. Il
> lavoro non è una diagnosi, è un montaggio — e la scomposizione serve a dire in che
> ordine.

## 2. La larghezza a sm, su undici blocchi in un colpo

Come su `brand`: i blocchi `col-md-10 col-md-push-1` applicavano lo scostamento **anche a
sm**, dove il kit lo fa partire da md. Ricablati su
`tech/grid/width/container/col-md-push-1` (`paddingLeft` della riga) e
`tech/grid/width/content/col-md-10` (`maxWidth` della colonna, che resta `FILL`) su
**undici blocchi × quattro bande**: a sm la colonna passa da **596 a 720**.

Effetto collaterale misurato: il blocco `infotabs` è salito da 234/258/266/266 a
**432/456/464/464** — la correzione di `tab/vertical` (otto voci, 382) fatta su `brand`
arriva qui appena la colonna smette di stringerla.

## 3. Le due vetrine: il corpo che avevo tolto io

`showcase-left` (blocco 6) e `showcase-right` (blocco 7) sono le due istanze di
`pill-showcase` che avevano perso il corpo quando l'ho trasformato in SLOT chiudendo
`brand`. Riautorate dal markup:

- **blocco 7** = `pills-light-showcase-right`, identico a quello di `brand`: h2 + tre `<p>`.
  Esce **945 · 670 · 582 · 572**, il kit al pixel.
- **blocco 6** = `pills-light-showcase-left`: h2 + `<p>` + `<p class="fs-extrasmall">` +
  `.btn-container` con **un** `.btn-xs.btn-primary`. Esce **633 · 350 · 358 · 330**, il kit
  al pixel.

> **Il `.btn-container` dentro una pillola non misura come dentro una card.** La famiglia
> `button-group/default` rende **44** (padding-top 8 + bottone 36), che è il caso
> `.panel-cards` — dove `core.css:9112` **azzera** il `margin-bottom` del `.btn`. Dentro
> `.main-pills` quel margine c'è, quindi il container del kit è **52**, e sopra ha il suo
> `margin-top: 8` che **non** collassa con l'8 di coda della `.box-editable-area`. In Figma:
> `paddingTop 16` (8 + 8) e `paddingBottom` 8, che a xs diventa 16 perché lì il container
> ha anche `margin-bottom: 8`. La causa sta nel nome del nodo.

E la trappola già nota, di nuovo: le due istanze erano `layoutSizingVertical: FIXED` a xs —
il numero giusto col contenuto sbagliato dentro. Sbloccate.

## 4. Stato

Σ **14 863,68 → 12 613,68**. Le altre 192 bande sommano **esattamente** al valore di prima:
solo `scheda-default` si è mossa.

Da fare, in ordine di taglia: blocco 2 (`content-main`, la pillola «Descrizione» con quattro
`h3`, tre `ul.list-check` e un `<p>` con immagine flottante), blocco 8 (`accordion-more`),
blocco 5 (`wizard-01`), blocco 10 (`description-01`), blocco 18 (`wizard-03`), blocco 4
(`infotabs`, ora a −40/−68/−68/−74), blocco 15 (`cards-picture`, l'unico **più alto** del kit
da md).
