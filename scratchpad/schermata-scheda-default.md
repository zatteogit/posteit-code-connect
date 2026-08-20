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

## 5. Le tre pillole editoriali, a delta zero (20/08)

Chiusi i blocchi **2** (`content-main`, «Descrizione»), **10** (`description-01`) e **8**
(`accordion-more`): 1164·846·830·868, 848·608·616·644 e 946·754·762·720, cioè il kit al
pixel su dodici bande. Σ **12 613,68 → 6 817,47**.

**La `.box-editable-area` non ha un `gap` solo: ne ha due, e la sua struttura è quella dei
gruppi.** Le spaziature del kit escono da margini adiacenti che collassano —
`h2 mb 8` / `h3 mt 24 mb 8` / `p mb 8` / `ul m 8/8` — quindi `max(prev.mb, next.mt)` vale
**24 prima di ogni `h3`** e **8 dappertutto**. In auto-layout non si esprime con un
`itemSpacing`: si esprime con **un contenitore a gap 24 di gruppi a gap 8**, dove ogni
gruppo comincia con un `h3`. È la stessa lezione del `gap` piatto di `cerca-spedizioni`,
vista dal lato della composizione invece che della cella.

> **Il margine di coda del contenuto esce dal box e va nel padding del box.** Il
> `margin-bottom: 8` dell'ultimo figlio della `.box-editable-area` non è contenuto nel box
> (che non ha né padding né bordo) e si ferma sul `.main-pills-wrap`, che il padding ce
> l'ha: in Figma è un `paddingBottom: 8` sul box, con la causa nel nome del nodo.

**Il float si modella spezzando il testo, e il punto di rottura si MISURA.** Il `<p
class="clearfix">` con l'`<img class="pull-left">` rende a xs 3 righe accanto
all'immagine (larghezza `356 − 148`) e 4 sotto, a piena larghezza: il blocco flottante è
alto `8+55+8 = 71`, cioè meno di tre righe da 24, e la quarta parte sotto. Modellato come
frame verticale `[riga(img, testo-accanto), testo-sotto]`. Il punto di rottura non si
indovina: si trova **chiedendolo a Figma** — un TEXT di prova largo 208, prefissi di parola
crescenti, il primo che supera 72. Esce alla parola 11, e le due parti misurano 72 e 96 =
**168, il kit alla cifra**. Da sm in su il float non rilascia mai e basta la riga.

> **Un modello che vale a tre bande su quattro non si «aggiusta» alla quarta: si spezza.**
> Con la sola riga orizzontale, xs dava **216 contro 168** — il testo restava incolonnato a
> 208 per tutte e nove le righe. Il di più era esattamente il costo di non modellare il
> rilascio del float.

**La `.list-check` dentro una pillola `display-pop` chiede lo stile giusto sull'ETICHETTA,
non sulla lista.** `List/Default family=check` porta `body/medium/regular` (16/24 piatto);
il kit dà **18/26 a lg** (`core.css:14425`), che è `component/section/body`. Scritto sul
TEXT dentro ogni voce, le tre liste escono `162 · 68 · 94` a lg e `200 · 112 · 160` a xs,
il kit al pixel — comprese le voci che vanno a capo.

> **L'accordion è l'eccezione, e il `:not()` dell'ancora lo dice.** Dentro
> `.main-pills:has(.panel-group-accordion)` il pop **non** si applica: il corpo dei pannelli
> resta 16/24 a tutte le bande, e infatti a lg il `<p>` misura 72 e non 78. Modellare
> «tutte le pillole sono pop» avrebbe sbagliato di 6px per paragrafo su sette pannelli.

**Fatti del kit da non ri-derivare.** Il pannello chiuso dell'accordion misura **45**
(2 + toggle 40 + 2 + 1 di bordo), quello aperto `1 + 40 + collapse`; il `.panel-body` è
`padding 8/0/16/0` e il margine di coda del suo box aggiunge 8, quindi in Figma lo slot
`Content` della voce va a **8/0/24/0** con gap 8. La `.panel-group` porta il
`margin-bottom: 20` di Bootstrap, che diventa il `paddingBottom` dello slot `Content`
della pillola.

> **Le voci clonate dentro uno slot ereditano la geometria congelata della sorgente.**
> Quattro voci su sette rendevano **49** invece di 45 con gli stessi identici campi: il
> clone si porta dietro l'override `height, primaryAxisSizingMode, width` della voce da cui
> nasce. Si sciolgono rimettendo `layoutSizingVertical = 'HUG'`, e la firma è che
> l'incoerenza segue **la provenienza del clone**, non la posizione.
