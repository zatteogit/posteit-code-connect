# `profilo` — richiusa il 26/08 (Σ 60 → **0**)

> Il diario del primo giro è in [`schermata-profilo.md`](schermata-profilo.md). Questo è il
> giro successivo alla riapertura del 25/08.

**2653 · 2005 · 1735 · 1726**, il kit al pixel alle quattro bande. Diff a blocchi 8×8
**10,77 / 8,38 / 7,56 / 5,68 %**. La base si muove di **−60 esatti** — nessun'altra pagina.

## Passo 0 — il commento aperto puntava esattamente al nodo giusto

`1901184259` «colore icona sbagliato», pinnato sul Container della sezione MyPoste a offset
(2875, 6444). Proiettato: cade dentro `profilo — lg` a (309, 838), e il nodo più piccolo che
lo contiene è il **`Vector` dentro `icon-wrap`** di un `link/default` nel `btn-container` del
`box-summary`.

**Causa**: l'icona era legata a **`🎨 Illu_Cross/Nero`** — il colore di default che l'icona
remota si porta dietro — invece che al blu del link. La **main** di `link/default` è corretta:
tutte e sei le varianti legano il vettore a `color/interaction/default/icon/enabled` (e a
`.../icon/hover` sullo stato hover). A divergere erano gli **override d'istanza**.

Il kit non lascia margine: su `profilo` a 414/768/1024/1334 l'`svg` dentro
`a.btn.btn-xs.btn-default.btn-link` rende **`fill: rgb(0,71,187)`**, cioè lo stesso `color` del
link. Unica eccezione misurata: il link «Vai a Poste.it» dell'header, che è `rgb(26,28,30)` —
non è un `.btn-link` di contenuto.

Rilegati **16 vettori** (4 per banda), con la guardia *«si tocca solo se l'etichetta è legata a
`label/enabled`»*, cioè solo i link blu di contenuto. **Zero altezze mosse.**

> **Un colore non impagina**, ed è il motivo per cui questa classe sopravvive a ogni cancello
> numerico. La trova il pin di chi guarda, oppure un censimento che confronti l'**id della
> variabile** con quello della main — mai il valore.

**Censimento della classe su tutti i 200 frame** (predicato: vettore dentro un'istanza di
`link/default` non legato a `icon/enabled|hover`): `profilo` 16, **`bacheca` 24**, **`login` 8**.
Le altre due sono chiuse col gate eseguito e non le ho toccate a scatola chiusa — su `login` per
giunta i due vettori sono `[0,0,0]` **senza legame**, cioè un caso diverso. Voce aperta.

## Il numero: la CTA delle card era un bottone dove il kit dà un link

Le `y` dei quattro blocchi coincidono ai due lati a tutte le bande, e le altezze pure — tranne
`content-main` a xs: **1974 contro 1914**. Dentro, la riga delle card: **1374 contro 1314**,
cioè cinque card da **262** dove il kit dà **250**.

| | kit xs | Figma prima |
|---|---|---|
| `panel-heading` + tag | 72 | 38 + 34 = 72 ✓ |
| `panel-body` (+ `mt-3`) | 96 | 96 ✓ |
| `panel-footer` | **48** | **60** |

Il footer del kit è `8 (mt-2) + 8 (margin-top del .btn) + 24 + 8 (margin-bottom del .btn)`; in
Figma i padding del `button-group` erano giusti (16 sopra, 8 sotto) e a sbagliare era **il
bottone: 36 invece di 24**. Il markup dice
`<a class="btn btn-xs btn-default btn-link">Lorem ipsum<span class="icon">…001b-arrow-forward-m`
— cioè **`link/default`**, non `button/default/on-light`.

> **La famiglia giusta la decide la cascata, non il nome** — la lezione del ghost `CTA`,
> ripagata su una card. `.btn-link` (`core.css:10322`) azzera il padding e il raggio che
> `.btn-xs.btn-default` aveva appena messo e fissa `height: 1.5rem`: 24, non 36.

Scambiate le 20 istanze (5 card × 4 bande) con `link/default` `State=enabled, Icon
Position=trailing`, poi etichetta «Lorem ipsum» e `Has Icon = true`. La card è passata a
**250** e la pagina a **2653**, il kit al pixel.

> **Lo `swapComponent` funziona sull'istanza EREDITATA di uno slot.** Il bottone dentro
> `Bottoni` non era autorato in pagina: veniva dalla main di `simple/default`. Lo swap è un
> override, quindi attecchisce senza materializzare lo slot — e senza toccare le altre 52
> istanze della famiglia, che il kit vuole diverse (`assistenza-home` un `.btn-xs.btn-primary`,
> `cerca-mappa-risultati` due bottoni, `glossario` nessuno). *Il tipo di CTA è per pagina: sta
> nello slot, non sulla main.*

> ⚠ **Una `use_figma` che risponde «internal error» PUÒ aver applicato tutto.** La passata sulle
> property è morta con un errore interno; la ri-esecuzione ha risposto `gia` su tutte e cinque le
> card di xs, e le altre tre bande erano già scritte. *Dopo un errore si rilegge lo stato, non si
> ri-esegue alla cieca* — ed è il motivo per cui la passata era scritta idempotente.

## Fatti del kit da non ri-derivare

- La card `.panel-cards-default` di `profilo` a xs: `cards-wrap` padding **16/16** (24/24 da sm);
  `panel-heading` 72 = h3 30 (mb 8) + tag 24 (mt 2, mb 8); `panel-body.mt-3` 80 con `margin-top`
  16; `panel-footer` **48** a xs e **40** da sm — la differenza è il `margin-bottom: 8` che
  `core.css:12744` dà al `.btn-container` **solo a xs**.
- La riga delle card è `row row-group myp row-fix` con `margin-bottom: -16`, che mangia il
  margine dell'ultima cella: in auto-layout è `counterAxisSpacing 16` **senza coda**.
- `#content-abstract.concept-app.mode-reverse` porta `padding-bottom: 64` e `margin-bottom: 32`
  da sm, e a xs `.mode-xs-basic` li porta a 16 e 0.

## Le regioni residue, verificate

Con `scostamento.py` a lg: `dx=-1 dy=-1` sulla header (diff 11,01), `dx=0 dy=0` con diff medio
fra 5,04 e 14,01 sulle altre — antialiasing e sub-pixel, nessuno scostamento vero. Il link
«Gestorum nominem →» ora è blu con la freccia blu su entrambi i lati.

## La tavola, riscritta al secondo tentativo

Il primo tentativo si è fermato sul **limite di chiamate Figma MCP**, raggiunto a fine giro.
Ripreso poco dopo: gruppo di `profilo` da `🔄` a `✅`, quattro colonne riscritte (1484 = 53 × 28
ciascuna, cioè nessuna è andata a capo) e gate di igiene della sezione `[80, 80, 80, 80]`.

I due portatori dello stato tornano a concordare: **19 ✅ · 5 ✅⚠ · 25 ⬜ · 1 ✂**, che è anche
il riepilogo di `tavola_stato.py`.

> **Un limite di quota è una pausa, non un fallimento — a patto che la sorgente sia già
> scritta.** `tavola_stato.py` era aggiornato prima che la quota finisse, quindi la
> rigenerazione è stata un solo passo meccanico: il lavoro perso è stato zero. Se avessi tenuto
> lo stato solo sul canvas, il giro si sarebbe interrotto a metà con i due portatori divergenti
> e nessun modo di sapere quale avesse ragione.

---

## I 30px delle card: il `panel-body` non assorbiva lo slack dell'equalizzazione (04/09)

Chiusa la voce 9 di `RESIDUI.md` — *«le voci centrali della griglia card stanno 30px più in
alto che nel kit a sm, md e lg»*. Cancello: **parti 1, 2 e 3 identiche alla cifra**
(`3799039282 · 3548158092 · 3036692565`), zero sbordi. Un difetto di distribuzione interna a
una card di altezza fissa non muove nessuna altezza di pagina: è la ragione per cui era
sopravvissuto.

### Il kit (`scratchpad/btnd/sonda_profilo_dentro.mjs`)

`.panel-cards.mode-ctaset .panel-body { display:flex; flex-direction:column; **flex: 1** }`
(`core.css:9164`), e il `.panel-wrap` dello stesso modificatore ha `height: 100%` con
`min-height: 160px !important` (`:9154`). Cioè **il corpo assorbe tutto lo slack** che
`doEqualize` crea, e il footer resta a filo del fondo.

| banda | card | `min-height` scritto da `doEqualize` | body | footer a |
|---|---|---|---|---|
| xs 414 | 390×250 | — (a xs è spenta) | 80 | **185** |
| sm 768 | 348×288 | 288 | **110** (contenuto 80 + 30 di slack) | **223** |
| md 1024 | 297,33×312 | 312 | **134** (104 + 30) | **247** |
| lg 1334 | 364×288 | 288 | **110** | **223** |

### Il difetto, e dove NON era

La griglia era **già esatta**: x, y e misure delle cinque card coincidono col kit alla cifra a
tutte e quattro le bande (sm `876/876/1188/1188/1500`, md `870×3 · 1206×2`, lg `909×3 ·
1221×2`). Anche la seconda metà della voce — *«a md e lg le due card di una stessa riga non
sono allineate fra loro»* — era **già chiusa** da un giro successivo: tutte e cinque le card
misurano 312 a md e 288 a lg.

A divergere era **un solo campo**: il `panel-body` era `FILL/**HUG**` dove il kit lo vuole
`flex: 1`. Senza assorbimento lo slack finisce in fondo alla card e il gruppo bottoni sale di
30. Portato a `layoutSizingVertical: 'FILL'` su 15 card (5 × sm·md·lg): gruppo a **223 · 247 ·
223**, il kit alla cifra, e le altezze di pagina ferme (`2005 · 1735 · 1726`).

⚠ **A xs il body resta `HUG`, ed è giusto**: lì `doEqualize` è spenta, il `min-height` è `0` e
non c'è nessuno slack da assorbire — infatti il footer era già a 185 in entrambi.

### Perché la correzione è sull'ISTANZA e non sulla main

`mode-ctaset` è un **modificatore del consumatore**, non un asse di `card-default` (che ha
`mode = default | center` × `content = standard | related-links`): la regola `flex: 1` vale
solo su `.panel-cards.mode-ctaset`, che nel kit sta su quattro include e quattro pagine
`myposte`. Censite le istanze del set sui 200 frame: **solo `profilo` ha le card in `FILL`
verticale**, cioè è l'unica pagina che modella l'equalizzazione — le altre sono `HUG` e senza
slack la correzione sarebbe stata un no-op.

> ⚠ **E il censimento per nome ha fallito ancora**: il predicato cercava un discendente
> chiamato `panel-body`, e su tutte le pagine tranne `profilo` ha risposto `body:—`. Non
> perché il nodo manchi: perché lì si chiama con l'id della main, o con un altro nome. Il
> nodo si trova per **id di main** (`250:3384`), non per etichetta.
