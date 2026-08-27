# I morsetti: 657 → 310, e la metà rimasta è classificata (27/08)

Un **morsetto** è un `minWidth` / `maxWidth` / `minHeight` / `maxHeight` scritto a mano.
Questo repo li ha pagati quattro volte — `a01`, `Card/picture/stretch`, `Card/bg/config-01`,
`assistenza-chiamaci` — e ogni volta con la stessa firma: *una geometria che non si lascia
scrivere e tutti i campi che tornano*, perché **`overriddenFields` non li elenca**. La regola
che ne era uscita: *un morsetto senza ragione scritta è peggio di un valore sbagliato, perché
sopravvive a ogni censimento e perché il clone se lo porta dietro.*

## Il conto

| | prima | ora |
|---|---:|---:|
| morsetti **non legati** a variabile | 657 | **310** |
| di cui **mordono** (la misura resa tocca il morsetto) | — | 148 |
| di cui **non mordono** (inerti oggi) | — | 162 |
| morsetti **legati** a variabile (i carrier responsive, sani) | 596 | 596 |

I 347 che sono andati via sono **una causa sola**: `minHeight: 51` su ogni cella dei tre set
di riga tabella (`row` 168, `row-bordered` 180, `row-cap` 18).

## Il `minHeight: 51` delle celle di tabella

**Il kit non dichiara nessun `min-height` sulle celle.** `.table > thead|tbody|tfoot > tr >
th|td` è `line-height: 1.5rem` + `padding: 24px` (`core.css:11860-11870`): una cella con una
riga di testo misura `24 + 24 + 24 = 72`, e un pavimento a 51 **non può mordere**. Toccava
solo il caso «cella vuota», dove avrebbe tenuto 51 contro i 48 del kit — cioè un
comportamento che nessuno ha scelto e che nessuna misura avrebbe mai mostrato.

Rimossi con la guardia «solo dove il morsetto non morde», che rende la scrittura neutra **per
costruzione**. Dopo: righe **72** (73 su `row-bordered`, il pixel del `border-collapse` già
documentato), celle **72**, zero morsetti residui, e le 200 altezze di pagina identiche alla
cifra — che conta, perché quei set hanno istanze vive su `approfondimento` e
`cerca-risultati-luoghi`.

La ragione è ora scritta **nella descrizione dei tre set**, nella forma «non ri-aggiungerli»:
senza, il primo che rifà una variante col clone se li riporta dietro.

> **Un morsetto inerte non si toglie perché è inerte: si toglie perché non ha un'ancora.**
> Il discriminante non è «morde o no» — un `maxWidth` che oggi non morde è esattamente il cap
> che serve quando il contenuto cresce. È «il kit dichiara questo limite?». Sulle celle di
> tabella la risposta è no, e la prova è una riga di CSS; sulle altre famiglie va cercata
> famiglia per famiglia, ed è il motivo per cui la passata si ferma qui.

## I 310 rimasti, classificati

**Mordono (148)** — sono load-bearing, e vanno o legati a un token o documentati:

| famiglia | campo | n |
|---|---|---:|
| `.building-blocks/campaign-slide` | maxWidth | 16 |
| `text-area/text-area` | minHeight | 15 |
| Foundations (arredo sciolto) | maxWidth · minHeight | 15 |
| `Card/bg/default` | maxWidth | 10 |
| `Card/picture/stretch` | maxWidth | 7 |
| `Card/trendy/single` · `.atom/steps/item` · `pill-showcase` | minHeight | 6 ciascuno |
| `.atom/pagination/{item,control}` | minWidth | 4 + 4 |
| altri 14 set | — | ≤4 |

**Non mordono (162)** — inerti oggi, quindi trappole: il valore non si vede, ma il clone se
lo porta e mordono al primo cambio di contenuto.

| famiglia | campo | n |
|---|---|---:|
| `.building-blocks/advantage-detail-spec/contenitore` | maxWidth (305,66 · 314,33) | 18 |
| `.building-blocks/campaign-slide` | maxWidth (590 · 448) | 16 |
| `Footer-MiCo` · `Footer` | maxWidth | 12 + 9 |
| `.building-blocks/details-content` | maxWidth | 8 |
| `Card/detailed/bg` · `/bg-stretch` | maxWidth · minHeight | 7 + 6 + 6 + 4 |
| `Card/call/default` | minHeight · maxHeight · maxWidth | 7 + 7 + 4 |
| altri | — | ≤6 |

⚠ I due valori di `advantage-detail-spec/contenitore` — **305,66** e **314,33** — hanno la
forma di frazioni di colonna, e per quel componente il file ha già
`component/abstract/advantage/price-width` e `.../specs-max-width` con la rampa per modo:
nessuno dei due però vale 305,66. È la voce da aprire per prima, perché è insieme la più
numerosa e quella in cui il carrier giusto probabilmente esiste già.

## Le descrizioni: il censimento del 01/08 era stale

`CENSIMENTO.md` dichiarava **68 famiglie senza descrizione**. Rimisurato: **232 set, 2 senza
descrizione** (i due `.atom/animation-objgroup`, ora scritte), **3 senza una classe** — di cui
due sono contratti dichiarati (`.atom/top-menu-item` «CONTRATTO DI INTEGRAZIONE», `popover`
«DOCUMENTARY») e il terzo, `List/Default`, nominava le sette classi **senza il punto**, quindi
nessun censimento per classe le trovava. Corretto.

Restano **86 descrizioni senza una riga di CSS**, di cui **29 su Asset**, dove una scheda di
catalogo non ha una riga di CSS da citare: il numero vero è 57.

> *Una voce di backlog con un numero dentro va ri-censita prima di eseguirla* — quarta volta.
> Qui il numero era 68 e la realtà 2, e la differenza è un mese di lavoro fatto da qualcun
> altro senza che la voce se ne accorgesse.
