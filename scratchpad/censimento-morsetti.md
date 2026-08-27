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

## Secondo giro: 310 → 253, e la guardia che ripristina da sola

Passata su cinque famiglie con la stessa forma — **fotografia della geometria, rimozione,
seconda fotografia, e ripristino automatico se qualcosa si è mosso.** È la guardia che rende
la scrittura sicura senza sapere in anticipo quale morsetto sia portante.

| famiglia | esito |
|---|---|
| `.building-blocks/advantage-detail-spec/contenitore` | **18 tolti**, 0 mossi |
| `Footer-MiCo` | **12 tolti**, 0 mossi |
| `Footer` | **9 tolti**, 0 mossi |
| `pill-showcase` | **14 tolti**, 0 mossi (il `minHeight: 270` **resta**: ha l'ancora, `core.css:9578`) |
| `.building-blocks/campaign-slide` | 32 **ripristinati** — 24 nodi si erano mossi |
| `cosa-ti-serve` | 8 ripristinati, poi risolti in altro modo (sotto) |

I 53 tolti erano tutti `maxWidth` **frazionari senza ancora** — 305,66 · 314,33 · 299,33 ·
429,33 — su TEXT che rendono 76, 180, 243 o 271: residuo di geometrie precedenti, inerti di
oltre cento pixel, invisibili a ogni misura e pronti a mordere al primo cambio di larghezza.
Il kit non dichiara `max-width` né su `.price-*` / `.level-*` (`core.css:11624-11700`,
`:10954-10989`) né sulle voci del piede.

> **La guardia che ripristina è più utile della diagnosi che la precede.** Su
> `campaign-slide` avevo la spiegazione giusta — le larghezze del kit sono **derivate**,
> `calc(100% − 350|456|500px)` (`core.css:6806`, `:7360`, `:7426`), quindi il carrier fedele
> è la colonna immagine e i cap sui testi sono un'emulazione — e la conclusione operativa
> sbagliata: quei cap oggi **portano** il layout, e toglierli muove 24 nodi. Il ripristino
> automatico ha trasformato un errore in una riga di rapporto.

## `cosa-ti-serve`: la larghezza legata, e il token di clamp che non può fare da tela

Le quattro varianti portavano la larghezza come coppia `minWidth`/`maxWidth` letterale, e
**lg era l'outlier**: 1164, la misura del `.container` CON i gutter, dove xs · sm · md
portavano quella del **contenuto** (336 · 720 · 940). Il set ha **zero istanze** e la sua
ancora è una composizione solo-demo, quindi correggerlo non costa nulla.

Ogni variante ha già il **modo esplicito** sulla collection `Responsive`, quindi una
variabile per modo si risolve per variante: sm · md · lg legano ora
`tech/grid/width/content/col-12` (720 · 940 · **1140**) e i morsetti spariscono.

> ⚠ **Ma a xs quel token non può essere la larghezza, e a dirlo è l'incoerenza fra fratelli
> — sulla MIA stessa correzione.** `content/col-12` a xs vale **743**, che è il *tetto della
> banda* (a xs il container del kit è fluido, quindi il token è un clamp), e una tela xs
> larga 743 sarebbe **più larga della sm (720)**. Un token di clamp non può fare da tela. La
> variante xs porta quindi un letterale **366** = `tech/container/default-width` (390, il
> dispositivo su cui si prototipa) meno i 12+12 di gutter, con la ragione scritta: il carrier
> misto è la conseguenza della fluidità, non un'incoerenza.

## I 253 rimasti

**136 mordono · 117 no.** Le famiglie in testa, e che cosa serve a ciascuna:

| famiglia | n | che cosa chiede |
|---|---:|---|
| `.building-blocks/campaign-slide` | 32 | il modello: colonna immagine FIXED 350·456·500 + colonna testo FILL, invece dei cap 590/448 sui testi |
| `Card/call/default` | 25 | misura kit-side (la descrizione già SPIEGA i suoi) |
| Foundations (arredo sciolto) | 21 | è la tela della documentazione, non un componente |
| `text-area/text-area` | 15 | `minHeight: 72` — il kit ha `min-height: 100px` a `core.css:5602`, da verificare |
| `Card/detailed/bg` · `/bg-stretch` | 24 | misura kit-side |
| `Card/bg/default` · `picture/stretch` · `picture/mosaic{,-stretch}` | 45 | idem |
| `.building-blocks/details-content` · `Box-message/frame` | 16 | idem |

Il metodo è quello che ha funzionato due volte: **cercare la regola del kit, e solo dopo
decidere fra legare, tenere documentando e togliere.** La guardia col ripristino rende ogni
tentativo reversibile a costo zero.
