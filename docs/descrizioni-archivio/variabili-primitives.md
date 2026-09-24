# Archivio descrizioni — variabili, collection `.Primitives` (180)

Il testo tecnico che stava nelle descrizioni prima della riscrittura del 19/09. `.Primitives` è
privata — il punto in testa al nome la esclude dalla libreria pubblicata — e contiene i valori
grezzi: quelli che si scelgono attraverso un semantico e non direttamente. Una fotografia: non si
aggiorna.

## Il testo condiviso, una volta

**97 variabili su 180** portavano, byte per byte, questo:

> Valore grezzo della scala, senza contesto d’uso. Non legarla direttamente su un nodo: si usa un
> token semantico (o di componente) che la referenzia. La collection e’ privata proprio per
> questo — se hai bisogno di un valore che qui non c’e’, il posto giusto e’ il tier semantico, non
> un’altra primitiva.

Ed è il caso in cui una descrizione identica su valori diversi **non** è un difetto: il testo non
dice niente del valore, dice che cos’è il tier.

## I colori nominati per RUOLO invece che per gradino

Stanno fuori dalla rampa e la descrizione lo dichiarava ogni volta, perché è la ragione per cui
esistono: `color/gray/bubble` #394146 (da `rgba(57,65,70,.3)`, core.css:977 — cade fra gray/20 e
gray/30) · `color/gray/legend` #333333 (il grigio che il VENDOR dà alla legend, bootstrap.css:2505-2513:
la rampa dei grigi è virata al blu, questo è neutro puro) · `color/gray/shadow` #323232 (l’ombra del
pulsante flottante, `rgba(50,50,50,.65)`) · `color/red/50` #FF0000 (il pallino di notifica: il kit
scrive la PAROLA CHIAVE `red`, non un colore di palette) · `color/orange/focus` · `color/ice-blue/98`
#F4F8FF (le bolle degli sfondi di pagina, `bg-poste-*.svg`) — vicina ma diversa da `ice-blue/97`
#F2F8FF, che è il fondo della fedbar · `color/yellow/80` #DAC900 (traccia del circle-progress sulla
navbar gialla). E i gradini extra rispetto al kit: `gray/20` #2F3337 e `gray/98` #FAFAFA, «non
presenti in _variables.scss».

`color/gray/95` #F0F0F3 è il `$color_neutral_95` del kit, rinominata da 93 il 01/08 per allinearsi
alla numerazione del codice; `gray/96` #F3F3F3 è il colore di `$border_default` e non un gradino;
`gray/99` #FDFDFD è `$color_base`, il fondo di base.

**I trasparenti** sono espressioni `COMPOSE_COLOR` (base + alfa in percentuale 0-100):
`transparent/dark/5` è il velo delle superfici elevate («NERO PURO, come il kit: `rgba(0,0,0,.05)`
misurato dal DOM; decisione dell’utente, conta il kit»), `dark/20` l’ombra del popover, `dark/50`
quella del dialogo (stesso alfa alle quattro bande, mentre offset e blur cambiano),
`shadow/65` l’ombra del pulsante flottante, la cui base non è il nero ma `color/gray/shadow`.
`transparent/full/0` era un letterale #FFFFFF a 0% mentre le sorelle erano già espressioni: una
incoerenza fra sorelle della stessa famiglia, sanata.

## Le altre famiglie

**`measure/*`** — «10px (11px, 3px) misurati dal kit, NON un gradino della scala di spaziatura.
Rinominati il 14/08 da `spacing/5-4`, `spacing/11-8`, `spacing/3-8`: la notazione a frazione (⅜,
1¼, 1⅜) li faceva sembrare una posizione della scala, e la faceva sembrare più fitta di quanto
sia.» E `measure/inline-space`: «lo SPAZIO INLINE fra due elementi inline-block, 4,5px, che è
l’avanzamento del carattere spazio in Inter Regular a 16px (0,28125em × 16). Non è una spaziatura
scelta da qualcuno: è il nodo di testo che il browser lascia fra due tag nel sorgente.»

**`spacing/*`** — I passi bassi citavano la scala di Bootstrap («BS spacer-3 = $spacer = 16px»),
e tre erano dichiarati «Figma only (not in BS spacer scale)»: `1-4` = 2px, `3-2` = 12px, `5` = 40px.
I passi alti portano invece il verbale della rinomina del 14/08: «la coda della scala girava al
passo 16 tenendo un nome che prometteva il passo 8, e il contratto `nome × 8 = px` reggeva 13
volte su 17» — da cui `spacing/{8,10,12,14}` = 64, 80, 96, 112.

**`stroke/*`** — «in questa scala il NOME È IL VALORE in pixel, non un indice: a differenza di
spacing e radius, che sono scale moltiplicative su base 8, gli spessori del kit sono un insieme di
sei valori senza passo». Le ancore misurate: `stroke/1` su 16 351 lati in tutte e 50 le pagine;
`stroke/2` su 71 lati in 7 pagine (il fuoco dei campi e il filetto arancio del viewport delle
tabelle); `stroke/3` il solo ring di focus (`outline-width`, che in CSS non occupa spazio e in
Figma si disegna come tratto); `stroke/4` l’anello delle forme animate di Concept B (672 lati su 9
pagine) e il pallino di `.steps` — «non ha un token semantico perché non ha ancora un ruolo: è un
buco da colmare, e un legame inventato lo nasconderebbe»; `stroke/8` il filo fra due sezioni;
`stroke/0` «non è l’assenza della proprietà: un bordo a 0 è ciò che il kit dichiara quando la
cornice passa da un elemento a un altro».

**`opacity/*`** — Tutte e otto: «Argomento ALFA di `COMPOSE_COLOR`, in PERCENTUALE 0-100 (⚠ chi
scrive 0.5 intendendo metà ottiene mezzo per cento, e non fallisce). La famiglia è nominata per
VALORE e non per indice, come `stroke/*`: le opacità del kit non sono una scala — nei CSS ce ne
sono decine di valori distinti.»

**`typography/line-height/2-5` e `3-5`** — 22px, «sta fra line-height/2 (20) e /3 (24), da cui il
nome: serve alla didascalia in basso delle tabelle (core.css:11841)»; e 26px, «mezzo gradino fra 3
e 4. ⚠ NON CABLATO DI PROPOSITO: il 10/09 legare qui il modo pop di `abstract/advantage/line-height`
ha spostato la resa di 30px.»

**`effect/drop-shadow/*`** — `offset-y/1` è «la y del pulsante flottante»; `offset-y/3` porta il
verbale di un errore e della sua correzione lo stesso giorno: «⚠ MARCATA DEPRECATA IL 17/09 PER
ERRORE, E LA MARCATURA È STATA TOLTA LO STESSO GIORNO: l’ANCORA c’è ed è il modale». E
`blur/24` resta invece **⛔ DEPRECATA (17/09)**, senza ancora e senza consumatori: «un blur di 24
ha ZERO occorrenze fra le ombre esterne vive del kit — l’inventario dà blur 8 (raised), 15 e 9 (il
modale), 10 (il popover), 5 (il pulsante flottante), 2 e 1».

## `motion/*` — la scala documentata del kit

Le 24 durate e le 6 curve portavano tutte il congedo «le durate non hanno un consumatore possibile
in Figma: la durata di una timeline è un numero, non un campo legabile a una variabile. Questi 24
primitivi sono la scala DOCUMENTATA del kit — completa e esatta nei due versi: 24 valori nel kit,
24 qui». Le ancore, una riga per valore:

| ms | ancora nel kit |
|---:|---|
| 100 | `.progress-bar` width e la corsa del pomello del toggle (core.css:6544, :6023) |
| 150 | `.fade` opacity e `.form-control` border-color: è il tempo del fuoco su un campo |
| 200 | la label flottante `.form-group-abs` (core.css:4865), più `.img-thumbnail` di bootstrap |
| 250 | lo sticky header. ⚠ Le altre due regole a 0,25s — `.panel-cards` e la sua `.picture-wrap` — sono transizioni SENZA bersaglio: `.panel-cards:hover` non esiste in tutto il kit |
| 300 | il fondo della pista del toggle (:6002), `#content-abstract-hero .slick-list`, `.modal.fade .modal-dialog` |
| 350 | `.collapsing` di bootstrap: il tempo di apertura di ogni accordion, tile e pannello |
| 400 | `body:not(.no-js) .side-offcanvas` (:12011), l’apertura dei drawer; e il default di jQuery `.animate()` |
| 500 | il keyframe `zooming`, slick `speed: 500` su otto caroselli, gli scroll dolci. ⚠ Le due transizioni a 0,5s — frecce dell’hero e `.offcanvas-panel` — non hanno bersaglio |
| 600 | `.item` di `.carousel-inner`, viva su `hub-scheda`, l’unica pagina che usa `.carousel` invece di slick; e il `fadeOut("slow")` del back-to-top. ⚠ Lo 0,6s di `.progress-bar` è sovrascritto a 0,1s |
| 700 | i quattro keyframe che `poste-it.js:442-447` applica al testo al cambio slide |
| 1000 | back-to-top `fadeIn(1000)` e lo scroll a 0; slick `speed` di hero e campagna. ⚠ `fadeInUp` a 1s è dichiarato e non reso: la classe sta solo dentro un commento HTML |
| 1100 | `.ripple` (core.css:712): l’anello 140×140 con bordo 20 che si espande al `mouseup` |
| 1500 | `startScrollandFocus` (utilita.js:852). ⚠ I due keyframe `scrollDown` e `ScrollUp` sono dichiarati e non resi |
| 2000 | ⚠ DICHIARATO E NON RESO: `progress-bar-stripes` chiede `.progress.active`, che nessuna pagina porta, e il `fadeIn` dei `.picture-pattern` è riscritto a 4s dalle regole `.pattern-0N` |
| 3000 | il `blink` del pallino attivo di `.steps` (:11984): il ciclo d’ambiente più corto e l’unico non lineare |
| 4000 | il valore più frequente del kit: 12 regole — `fadeIn` sulle sei immagini dell’hero e sui cinque `.picture-pattern`, `enlargeWidth` della tracking bar |
| 11000 · 12000 · 15000 · 18000 · 20000 · 25000 · 35000 · 45000 | le dieci bolle di `.animation-objgroup`, con i loro delay. Il 25000 è il valore base che tutti e dieci gli span portano prima che le regole `nth-child` lo riscrivano; il 45000 è la durata più lunga del kit. ⚠ Sul 15000 la regola è dichiarata due volte per lo stesso selettore: vince la seconda (15s/3s), quindi la prima (20s/7s) è CSS morto — ma né 20s né 7s restano orfani, perché vivono su altre bolle |

Le curve: `ease` (11 transizioni e 2 animazioni), `ease-in-out` (9 transizioni e 6 animazioni, fra
cui il `blink`), `ease-out` (13 animazioni e 4 transizioni), `linear` («32 dichiarazioni su 83
regole con movimento: è la più usata del kit», e la curva dell’ambiente), `out-quart` («una sola
ancora in tutto il kit: `.ripple`»), `swing` («⚠ NON è una bezier: è il default di jQuery ed è un
COSENO — 0,5 − cos(πt)/2. Il kit lo rende su 5 chiamate senza easing esplicito»). Tutte misurate
dal CSSOM e dal DOM il 05/09, sonde `scratchpad/sonda-motion.mjs` e `sonda-bolle-tempi.mjs`.

## `.Demo` (14) — i gradienti

Sei gradienti editoriali più uno della slide hero, due stop ciascuno. Il testo diceva, per ognuno:
«primo (secondo) stop del gradiente `.bg-color-custom-0N` (`bg-gradient-<hex>-<hex>.svg`), offset
N%». Gli offset misurati: 01 → 0/82 · 02 → 0/67 · 03 → 41/100 · 04 → 10/52 · 05 → 0/100 ·
06 → 38/100 · hero → 14/91.

Sulla coppia della slide hero: «non viene da una classe: l’asset
`publisher/img/prodotto/postemobile/bg-gradient-7f00d9-580097.svg` è applicato **inline** su
`.content-wrap.concept-b.content-bg.mode-dark` da `includes-da/object/content-hero-00.html:26`.
Consumatori: 12 nodi fra `hero-homepage-slide` e `hero-homepage`. Si chiamava `bg-color-custom-07`,
e quella classe nel kit NON esiste: le sei vere si fermano a 06.»

## Che cosa è cambiato

180 + 14 descrizioni riscritte. Le 97 che portavano il testo del tier lo portano ancora, più corto,
e le altre aggiungono una riga sola: l’ancora, o la ragione per cui quel valore sta fuori dalla
rampa. Media 306 caratteri, massimo sotto i 480.

**Ambiti: vuoti su 150 primitive su 180** — un primitivo non si sceglie, si sceglie il semantico che
lo nomina. La decisione è stata presa misurando, non per principio: **142** delle 180 sono aliasate
da un semantico o da un token di componente, **19** non lo sono ma hanno nodi che le legano
direttamente (tier scavalcato, RESIDUI) e **19** non hanno né alias né nodi. Fra queste ultime ci
sono tutte e otto le `opacity/*`, e infatti nasconderle non costa niente.

⚠ **Le 30 `motion/*` restano ALL_SCOPES perché non si può fare altrimenti**: `variable.scopes` su un
TIMING o un EASING solleva «Cannot set scopes on this variable type». Non è una scelta di questo
file, è il tipo — e un censimento degli ambiti aperti che le accusa sta descrivendo il proprio
predicato.
