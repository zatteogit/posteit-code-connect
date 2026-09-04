<!-- ⚠ Due diari indipendenti della STESSA schermata, scritti da due sessioni che
     lavoravano in parallelo sullo STESSO file Figma vivo, riuniti al merge di #43
     (21/08). Non sono un doppione da risolvere scegliendo: il lavoro nel file c'e'
     una volta sola, a divergere e' il RACCONTO — ognuno e' entrato da un blocco
     diverso e ha nominato difetti che l'altro non ha visto. Si tengono tutti e due,
     in ordine di arrivo, e la seconda parte e' quella piu' recente.
     Regola di lettura: dove i due danno numeri diversi per la stessa quantita', ha
     ragione la MISURA piu' recente, non il diario piu' lungo — e la base va comunque
     rigenerata dal file vivo prima di fidarsene. -->

# Schermata `home` — diario del ciclo per schermata

Kit: `pages/posteit/home.shtml`. Frame Figma: `home · Homepage — {xs,sm,md,lg}`
(`12704:65514`, `12704:82266`, `12704:91959`, `12603:56132`), page «Pagine di esempio».
Aperta il 19/08 con Σ **9923** — la piu' lontana dal kit fra le schermate con form.

## 1. La scomposizione, e i dieci blocchi contro nove

Header e footer combaciano al pixel (96/108/108/108 e 541/443/597/597): **tutto il
delta sta in `main`**. Il kit rende **nove** blocchi `main > .content`, Figma ne ha
**dieci** — e non e' un blocco in piu' a caso: Figma spezza in due il blocco che nel kit
contiene sia «Cerca spedizioni» (una `.row.visible-md.visible-lg`) sia «Servizi in
evidenza», e in fondo tiene un `content (pills basic)` che nel kit **non esiste**
(`.main-pills-basic` sta *dentro* il blocco della campagna, non e' un blocco suo).

Allineamento e delta di partenza (contributo = altezza + margine, cioe' cio' che il
blocco porta al flusso):

| kit | Figma | xs | sm | md | lg |
|---|---|---|---|---|---|
| hero (`content-multiwrap`) | 0 `hero-homepage` | 0 | 0 | 0 | 0 |
| `content` (Cerca sped. + Servizi) | 1+2 | +48 | −246 | −128 | −96 |
| `content-main` (mosaic) | 3 | **+1936** | +665 | +556 | +596 |
| `content` (campagna alfa) | 4 | +11 | −33 | −33 | −33 |
| `content` (picture-stretch ×4) | 5 | +372 | +124 | +124 | +122 |
| `content` (trendy-01) + `content` (trendy-02/03) | 6 | +204 | +232 | +204 | +130 |
| — | 7 `pills basic` | +74 | +98 | +106 | +108 |
| `content` (media object) | 8 | −146 | −63 | −63 | −63 |
| `content slick-h-scroll` (Notizie) | 9 | **+2481** | +1207 | +675 | +753 |
| **Σ** | | **+4980** | **+1984** | **+1441** | **+1517** |

L'aritmetica torna alla cifra a tutte e quattro le bande, e questo e' il cancello della
scomposizione: due dei nove pezzi — Notizie e content-main — spiegano da soli l'89 % del
delta a xs. Sono **gli stessi due**: nel kit sono caroselli `slick-h-scroll`, in Figma
righe `WRAP` che impilano le card.

## 2. Notizie — chiuso a delta 0 alle quattro bande (19/08)

Il modello del kit, misurato dal DOM (`sonda_dom.mjs`) e da non ri-derivare:

| | xs | sm | md | lg |
|---|---|---|---|---|
| blocco | **645** | **605** | **699** | **627** |
| `margin-top` della `.content-heading` | 24 | 24 | 24 | 24 |
| `.content-heading` | 36 | 36 | 36 | 42 |
| suo `margin-bottom` + `.row-space` `margin-top` | 8+16 | 8+16 | 8+24 | 8+24 |
| pista (`.slick-track`) | 422 | 390 | 468 | 390 |
| card (`.panel-cards`) | 321×414 | 348×390 | 298×468 | 364×390 |
| gutter fra le card | 24 | 24 | 24 | 24 |
| **distacco pista → puntini** | **15** | 15 | 15 | 15 |
| `ul.slick-dots` | 24 | 24 | 24 | 24 |
| `.row-space` `margin-top` della CTA | 16 | 16 | 24 | 24 |
| `.btn-container.btn-container-center` | **44** | 36 | 36 | 36 |
| `padding-bottom` del blocco | 40 | 40 | 40 | 40 |

I 44 di xs sono 36 + il `margin-bottom: 8` che `.btn-container` ha **solo a xs**
(`core.css:12744`) e che resta dentro la `col-xs-12` perche' quella galleggia.

Il **15** e' costante alle quattro bande, ed e' esattamente cio' che la descrizione di
`.atoms/carousel-dots` gia' dichiarava («va posata 15px SOTTO il fondo del pannello»):
il componente dei puntini costruito il 19/08 per la campagna serve questo carosello
senza una riga di lavoro in piu' — stesso tema slick di default, stessi 28/16 × 13,19,
stesso gap 16.

**In Figma**: la `row row-space` diventa il contenitore verticale `[pista, slick-dots]`
con `itemSpacing 15`; la pista e' `HORIZONTAL` + `NO_WRAP` + **`clipsContent`**, altezza
fissa; le 7 card sono `FIXED` alle misure del kit. Sotto, una `row row-space (CTA)`
centrata con `button-group/default` e un `button/default/on-light` `Size=xs Type=secondary`.

> **La CTA non e' un bottone di testo, ed e' il campionamento della vernice a dirlo.**
> `.btn.btn-xs.btn-secondary.m-0` sembra parente di `.btn-xs.btn-default` — la coppia che
> la lezione del ghost `CTA` mandava su `button/text/*` — ma rende **fondo bianco, bordo
> 1px `#0047BB`, raggio 30**, cioe' un secondario contornato. Avevo gia' istanziato
> `button/text/default` quando l'ho misurato: 196 contro 195,52 di larghezza col
> componente giusto, 187 con quello sbagliato. *Prima di scegliere la famiglia, campiona
> il colore: due bottoni con la stessa classe base possono stare in due famiglie diverse.*

> **Una sonda scopata al blocco e non all'elemento misura l'oggetto sbagliato senza
> errore.** `.content.slick-h-scroll .btn` pescava i bottoni **dentro le card di
> notizia** (131,61 × 36, padding 2/0, trasparenti) e non la CTA del blocco (195,52 × 36,
> padding 2/20, bianca col bordo blu). Due bottoni veri, misure plausibili entrambe, e il
> selettore non fallisce: il discriminante e' stato `.btn-container-center`.

### Tre trappole dello SLOT, pagate qui

> **I figli EREDITATI di uno slot non si rimuovono, ma si spengono.** `remove()` su un
> figlio ereditato di `button-group/default` non solleva e non fa niente — il mio ciclo
> con `try/catch` ha riportato `tolti: 0` e sarebbe passato per riuscito. `visible = false`
> invece attecchisce. La conseguenza pratica e' che un gruppo con **un** bottone si
> costruisce spegnendo i due ereditati e appendendo il proprio.

> **E per leggerli devi prima disattivare `skipInvisibleInstanceChildren`.** Dopo averli
> spenti, `slot.children` ne restituiva **uno**: la lettura successiva ha creduto che il
> mio bottone fosse sparito. E' la trappola gia' scritta per `layout/page-shell`, qui in
> forma piu' cattiva perche' e' il tuo stesso spegnimento a farli sparire.

> **Una scrittura dentro uno slot appena creato invalida i fratelli nella STESSA call.**
> Creare l'istanza del gruppo e poi iterare `slot.children` fallisce con «Node not found»
> sul primo figlio. La forma che funziona e' **clonare un gruppo gia' corretto**: il clone
> porta con se' gli override, cioe' i due ereditati spenti e il bottone giusto. Le bande
> xs, sm e md sono state fatte cosi', clonando quella di lg.

**Esito**: blocco **645 · 605 · 699 · 627**, il kit al pixel; pagina 11638,99 · 7221 ·
7011 · 6655 → **9157,99 · 6014 · 6336 · 5902**; Σ **9923 → 4807**. Cancello: 196 altezze,
**195 ferme**, la sola `home` mossa, e il calo del totale (546.504,04 → 541.388,04)
coincide alla cifra con la somma delle sue quattro bande.

## 3. `content-main`: due forme, una per banda (19/08)

Il kit ha **tre** `.content-wrap` dentro `#content-main`, e ne rende due per banda:
l'intestazione, poi — a xs e sm — un `slick-h-scroll` di tre card (`hidden-md hidden-lg`),
oppure — da md — la **griglia mosaic** (`hidden-xs hidden-sm`): a sinistra la card grande,
a destra due `stretch` impilate. Figma ne aveva una sola, con **sei** card in un `WRAP`:
l'unione delle due forme.

Aritmetica del blocco, da non ri-derivare (`padding: 1px 0` del blocco,
`margin-top: 28` + `padding-top: 16` sul primo wrap, `padding-bottom: 32` sull'ultimo,
`margin-bottom: 32` sull'ultimo **solo da md**):

| | xs | sm | md | lg |
|---|---|---|---|---|
| blocco | 566 | 574 | 626 | 592 |
| `paddingTop` della colonna (1+28+16) | 45 | 45 | 45 | 45 |
| intestazione | 36 | 36 | 36 | 42 |
| `paddingTop` della riga (8 + `.row-space`) | 24 | 24 | 32 | 32 |
| riga | 428 | 436 | 472 | 432 |
| `paddingBottom` della colonna | 33 | 33 | 41 | 41 |

Il `paddingBottom` di md e lg e' `32 + 32 + 1 − 24`: i due 32 sono il padding e il margine
dell'ultimo wrap, l'1 e' il padding del blocco, e i **−24** sono il `margin-bottom` negativo
della `.row-fix`. Un numero composto cosi' va scritto, non lasciato come letterale muto.

La pista di xs e sm e' la stessa forma di Notizie — `[pista, slick-dots]` con **gap 15** —
e la griglia di md e lg e' due colonne `FILL` con `paddingBottom 24` (il `margin-bottom`
delle card), che e' quanto basta perche' entrambe misurino 472 e 432.

## 4. Il blocco che nel kit non esiste, e l'intestazione stampata due volte (19/08)

- **`content (pills basic)` non ha ancora nel kit**: e' un `content-wrap (wizard)` con dentro
  una `main-pills` larga **1164 dentro una colonna da 946** e un TEXT `...`. Il
  `.main-pills-basic` del kit sta *dentro* il blocco della campagna e non e' un blocco suo.
  Tolto dalle quattro bande: −74 / −98 / −106 / −108.
- **Il blocco `picture-stretch` portava una `content-heading` «In primo piano» che il kit
  ha COMMENTATO VIA** (`home.shtml:220-232`). Quella vera sta in `content-main`, ed e' resa
  li'. E' il difetto «un'intestazione stampata due volte» che il cancello visivo dell'08/08
  aveva gia' nominato senza diagnosi.

> **Un blocco commentato via nel markup e' materiale che qualcuno ha guardato e deciso di
> non rendere: in Figma diventa un difetto che nessun numero spiega.** Il kit lo tiene per
> memoria, e chi ha costruito la pagina in Figma l'ha letto come contenuto. La regola
> dell'ancora vale sui commenti HTML come sul CSS morto — *leggere il markup dice cosa e'
> POSSIBILE, non cosa il kit RENDE*.

Con l'intestazione via, il blocco e' la sola griglia `row row-fix row-group`: quattro card
`col-xs-12 col-sm-6` in un `WRAP` con `itemSpacing 24` e **`counterAxisSpacing` pari al
`margin-bottom` delle card** (16 · 24 · 24 · 24). Cosi' l'ultima riga non porta il margine —
che e' esattamente quello che fa il `margin-bottom` negativo della `.row-fix` — e il conto
esce **984 · 790 · 790 · 408** senza un numero inventato.

## 5. Il trendy sono due blocchi, non uno (19/08)

Il kit ha `cards-trendy-01` da sola in un blocco a tutta larghezza e `cards-trendy-02`+`-03`
in un blocco a due `col-sm-6`. Figma ne faceva **un blocco solo con tre card a tutta
larghezza**. Clonata l'istanza `content` e spartite le card: `content (trendy singola)`
**534,61 · 384 · 392 · 392** e `content (trendy coppia)` **1041,22 · 549,53 · 577,69 · 652**,
il kit al pixel.

> **Il `resize()` che non attecchisce e non solleva era di nuovo un morsetto.** Le due card
> della coppia restavano larghe 720 / 940 / 1140 e la riga andava a capo, quindi il blocco
> usciva alto il doppio. `minWidth === maxWidth === larghezza della colonna` — e
> `overriddenFields` non li elenca, quindi vanno **interrogati per nome**. Qui pero' si
> scrivono: sono contenuto **autorato di pagina**, non struttura interna di un'istanza.
> *La regola non e' «i morsetti non si scrivono»: e' «non si scrivono dentro un'istanza».*

## 6. Il media object, e il bordo che `main-pills` accent non aveva (19/08)

Nel kit il blocco e' un `.main-pills.main-pills-clear.mode-light.bg-cyan` — cioe' la
variante **`tone=accent`** — alto **229 · 146 · 146 · 146**, con dentro il media a sinistra
e una `ul.list-arrow.list-arrow-large` a destra (`col-sm-7 col-md-6` + `col-sm-5 col-md-6`);
a xs i due si impilano con `mt-3`. In Figma c'era **il solo media, nudo, 83 a tutte e
quattro le bande**: mancavano il pannello e la lista.

> **L'incoerenza fra fratelli dentro un set, di nuovo, e senza bisogno del kit.**
> `tone=default`, `tone=xs-basic` (da sm) e `tone=lead` portano tutti uno stroke 1px con
> `strokesIncludedInLayout: true`; **`tone=accent` non ne aveva nessuno**. Il kit non lascia
> margine: `.main-pills-clear` mette `border-color: transparent` (`core.css:9541`), ma il
> bordo **resta e occupa 2px di scatola** — misurato `bw=1px` sul DOM. `tone=lead` aveva
> gia' la forma giusta (stroke a `opacity: 0`, incluso nel layout) e l'ho copiata.

Il difetto valeva **2px per pillola accent** e si vedeva solo sommando: il blocco usciva
243 · 168 · 176 · 176 contro i 245 · 170 · 178 · 178 del kit, cioe' **−2 a tutte e quattro
le bande**, la firma di una costante. Effetto fuori da `home`: due pagine (`assistenza-chiamaci`,
`assistenza-recupero-credenziali`), entrambe lontane dal kit di centinaia di pixel.

> **Spostare un nodo dentro uno SLOT ne rigenera l'id, e `parent.children` resta stantio
> nella stessa call.** `riga.appendChild(media)` seguito da `riga.children[0].layoutSizing…`
> fallisce con «Node not found» — non solo il riferimento raccolto prima, ma anche quello
> **appena riletto dal genitore**. La forma che funziona e' spezzare: una call costruisce la
> struttura e sposta i nodi, la successiva ci scrive sopra il sizing ricamminando.

## 7. La campagna: 32 di margine, 1 misurato, e 44 di contenuto (19/08)

`.campaign-alfa` ha `margin-bottom: 32`, che in Figma non c'era; piu' **1px** che il
`.main-pills-wrap` porta e che non ho saputo attribuire (il pannello e' `bt=0 bb=0` e
`padding: 0`, e la somma `362 + 32` fa 394 contro i 395 misurati). I due stanno nel
`paddingBottom` della colonna, col nome del nodo che li elenca — un 33 senza spiegazione si
legge come errore.

Esito: **419 · 427 · 427** a sm · md · lg, il kit al pixel. A **xs resta +44,02**, ed e' la
**slide**: Figma la rende 495,99 dove il kit ne da' 451,98. Non e' un margine, e' contenuto —
il testo della slide di `home` a xs.

## 8. Il blocco «Cerca spedizioni + Servizi in evidenza», misurato per intero

E' l'ultimo aperto, ed e' una **costruzione**, non una correzione: quello che manca in Figma
non esiste ancora come composizione. La misura pero' e' completa — il giro che lo chiude
non deve ri-misurare niente.

**Il kit ne fa UN blocco solo con cinque righe**, di cui due si escludono a vicenda:

| riga | classe | xs | sm | md | lg |
|---|---|---|---|---|---|
| R_cerca (in testa) | `row mt-3 equalize-wrap equalize-wrap-1 **visible-md visible-lg**` | — | — | 240 | 216 |
| R_head | `row` (h2 `.content-heading`) | 68 | 68 | 68 | 74 |
| R_track | `row row-space equalize-group equalize-group-1` | 172 | 172 | 172 | 172 |
| R_cta | `row` (`.btn-container-center`) | 44 | 36 | 36 | 36 |
| R_cerca (in coda) | `row mt-3 equalize-wrap equalize-wrap-1 **visible-xs visible-sm**` | 454 | 356 | — | — |

Ordine: **xs · sm** `[head, track, cta, cerca]`; **md · lg** `[cerca, head, track, cta]`.
Margini fra le righe: `mt-3` = **16** su R_cerca a ogni banda; `.row-space` = **16 · 16 · 24 ·
24** su R_track. Il conto chiude alla cifra: xs `68+16+172+44+16+454 = 770`;
sm `68+16+172+36+16+356 = 664`; md `16+240+68+24+172+36 = 556`;
lg `16+216+74+24+172+36 = 538`.

**Dentro R_cerca** c'e' una `.row.row-space` (mt 16 · 16 · 24 · 24; a xs e sm anche `.row-fix`,
che toglie il margine dell'ultima cella) con due celle:

| | xs | sm | md | lg |
|---|---|---|---|---|
| `.main-pills.obj-wrap` (`col-md-5`) | 390×140 | 720×156 | 377,66×**182** | 461×158 |
| `.panel-cards-bg` (`col-xs-12 col-md-7`) | 390×282 | 720×160 | 538,33×184 | 655×160 |
| `margin-bottom` di entrambe | 16 | 24 | 32 | 32 |

⚠ Il **182 di md** non e' derivabile dal contenuto: il `.main-pills-wrap` misura **154 a sm,
md e lg** (24 + 106 + 24) e 138 a xs, quindi la pillola dovrebbe essere 156 ovunque da sm.
E' l'**equalizzazione JS** (`equalize-wrap-1`) a gonfiarla, e non pareggia le due celle
(182 contro 184 a md, 158 contro 160 a lg, 156 contro 160 a sm): il bersaglio e' un nodo
piu' dentro, non il pannello. **Si modellano i numeri misurati per banda.**

**La pillola**: `.main-pills` bianca, raggio 8, bordo 1px, wrap con padding 16 (xs) / 24
(sm+); dentro, `h3` **20/30** con `margin-bottom: 8` e una `.form-group.form-searchbar.mt-2`
alta **60** (`margin-top: 8`), input bianco raggio **30**, bordo 1px, padding `8/60/8/32`.
Contenuto = `30 + 8 + 8 + 60 = 106` a tutte e quattro le bande.

**La pista dei servizi** e' `.slick-scroll` **164** + gli **8** di `margin-bottom` di
`.slick-scroll-items-evidence` → 172. La voce e' `.keybtn.keybtn-large` (`core.css:12469`,
`:12483`, `:12493`): larga **119 · 122 · 119 · 144**, alta 144, `margin: 4px 0`,
`padding-top: 4`, raggio 8, etichetta **14/20 semibold** centrata, icona **80×80** in alto al
centro (`background-size: 80px`, `background-position: center 0`), `padding: 92px 8px 8px`.

> **E i componenti ci sono gia'.** `carousel-services` (set `3514:50248`, varianti
> `breakpoint = xs | sm | md-lg`) e `.atom/carousel-serviceso/sm-xs` (`3514:49867`) hanno
> **l'ancora di questa riga scritta in descrizione**, `home.shtml:117-121` compreso. Prima di
> costruire la pista, si istanzia quella.

**Cosa c'e' in Figma oggi, e perche' non basta**: due blocchi al posto di uno.
`content (Cerca spedizioni)` contiene un'istanza di **`abstract/search`** — che e' un'altra
cosa: la sezione di ricerca di `cerca`, larga **1200 dentro una colonna da 1140**, con un
prompt da 44. `content (Servizi in evidenza)` contiene l'intestazione e **due**
`Card/bg/default`, che sono le due occorrenze di `cards-bg-02` (una per gruppo di bande):
nel kit ne rende **una sola per banda**, e sta **dentro R_cerca**, non in un blocco suo.
Mancano del tutto la pista dei servizi e la riga CTA «Vedi tutti».

## 9. Il blocco costruito, e i 44 px che erano della sonda (19/08)

Costruito il blocco secondo il §8: **786 · 688 · 588 · 570**, il kit al pixel. I due blocchi
Figma sono diventati uno; `abstract/search` — che e' un'altra cosa, la sezione di ricerca di
`cerca`, larga 1200 dentro una colonna da 1140 — e' stato tolto; la pillola e' ora una
`main-pills tone=default` con dentro un `h3` `heading/small` (20/30) e un `text-field/search`
(60), che misurano `30 + 16 + 60 = 106` di contenuto **a tutte e quattro le bande**, e la
larghezza esce 356 · 670 · 327,66 · 411 — i numeri del kit. La pista dei servizi e'
`carousel-services`, che gia' portava l'ancora di questa riga in descrizione.

> **Il `counterAxisSpacing` e il `paddingBottom` sono lo stesso margine visto in due
> regimi.** Le due celle di R_cerca hanno `margin-bottom` 16 · 24 · 32 · 32: a xs e sm si
> impilano e il margine e' il **gap fra le linee** del `WRAP` (senza coda: e' cio' che fa la
> `.row-fix`); a md e lg stanno su una linea sola e lo stesso margine e' il **`paddingBottom`
> della riga**. Un modello solo, due portatori, e nessun numero inventato.

### E il residuo di 44 px non era di Figma: era della sonda

Chiuso il blocco, `home` restava a **+44,02 a xs** e la causa sembrava scritta: «la slide
della campagna, contenuto». Misurando le due slide pezzo per pezzo, la differenza era tutta
nel blocco di testo — Figma 156, kit 112 — e Figma rendeva un titolo («Poste Guidare Sicuri»,
36 + 8 di margine = **44**) che nel DOM del kit **non occupava nessuna riga**.

La causa e' in `tools/ssi_inline.py`. Il kit scrive, una volta sola in tutto il repo
(`home.shtml:296`):

```
<!--#set var="h-opn" value="<h3 class=\"h2\">" -->
```

`mod_include` tratta `\"` come una virgoletta **escaped** dentro il valore quotato; il mio
lettore di attributi era `"([^"]*)"`, quindi il valore si troncava a `<h3 class=\` e la
pagina assemblata emetteva `<h3 class=\Poste Guidare Sicuri</h3>`. Il browser lo digerisce,
la pagina resta valida, e il titolo **non rende**.

Riparato (`(?:\\.|[^"\\])*` piu' lo scarto delle sequenze di escape), il kit a 414 passa da
**6658,80 a 6702,80** — esattamente i 44 px — e `home` chiude a **Σ 0**.

> **E' la seconda volta che questa riga di codice costa una diagnosi sbagliata.** Il 12/08 la
> classe negata `[^>]*?` sulla direttiva faceva rispondere «var mai impostata»; oggi la stessa
> classe negata **dentro** il valore ha fatto sparire un titolo. La firma e' la peggiore
> possibile: **la pagina resta valida**, il render riesce, l'altezza e' plausibile, e la
> differenza si attribuisce a Figma — con tanto di causa scritta e credibile («contenuto della
> slide»). *Un residuo con una causa plausibile e' piu' pericoloso di un residuo senza causa,
> perche' nessuno lo riapre.*

**Esito: `home` a Σ 0** — 6702,82 · 5236,53 · 5569,69 · 5138 contro 6702,80 · 5236,53 ·
5569,69 · 5138, cioe' 0,03 di float su quattro bande. Dalla Σ 9923 di stamattina.

## 10. Il cancello visivo: tre difetti a delta di altezza zero (19/08)

Chiusa in altezza, la schermata e' stata affiancata al kit a scala 1 (`blocchi.py` +
riquadri a 414). Le guardie di forma passano su **entrambi i lati**: il kit 50 pagine su 50
senza varianza (`home`: 24 immagini e 9 blocchi a tutte e quattro le bande), Figma **9 blocchi
e 18 immagini** a tutte e quattro. Il confronto ha trovato tre difetti che **non muovono un
pixel di altezza**, e li ha trovati tutti e tre in un riquadro:

1. **Le `content-heading` erano centrate a xs.** Il kit: `.content-heading { text-align:
   center }` sotto 768 (`core.css:12874`), **ma** `.mosaic-content .content-heading` e
   `.slick-h-scroll .content-heading` tornano a **`left` con `padding-right: 116px`**
   (`:12877`) — e su `home` tutte e quattro portano anche l'utility `text-left text-sm-center`,
   che vince. I 116px non sono decorativi: sono **il posto delle frecce**.
2. **I puntini del carosello mosaic erano sette.** Erano il clone di quelli di Notizie, che ha
   sette card; il mosaic ne ha **tre**.
3. **Le frecce del carosello servizi non si vedevano.** ⚠ `figma.createAutoLayout()` crea un
   frame con **`clipsContent: true`**, e le frecce di `carousel-services` sono `ABSOLUTE`
   **sopra** la scatola del componente (stanno nella riga dell'intestazione, che e' il motivo
   dei 116px). Dieci righe nuove per banda ritagliavano; nel kit `.row` e `.col-*` **non hanno
   `overflow`** — misurato 282/282 e 403/403 l'08/08. Tolto il ritaglio da tutte tranne la
   `slick-list (pista)`, che ritaglia per contratto.

> **Un frame appena creato ritaglia, e il difetto che produce non e' il suo.** Le frecce
> c'erano, erano visibili, erano al posto giusto (`y` 880 dentro la riga 857-925) — e non
> renderizzavano. Il `clipsContent: true` di default e' la trappola gemella di quella gia'
> scritta per lo SLOT («nasce con un fill BIANCO»): un valore di default sensato per un frame
> di composizione e sbagliato per una `.row` di Bootstrap.

Il diff a blocchi resta al **45 %** a xs, e non e' un voto: la pagina ha **18 riempimenti
immagine**, quasi tutti segnaposto dichiarati, e ognuno accende la sua area intera.

## 11. Aperte, misurate

Σ **9923 → 0**. Resta una voce sola, e non muove pixel:

1. **il `+1` del `.main-pills-wrap` della campagna**: `.campaign-alfa` misura 362 con
   `margin-bottom: 32` e il wrap che la contiene ne misura **395**, non 394. Il pannello ha
   `bt=0 bb=0` e `padding: 0`. Misurato, modellato nel `paddingBottom` della colonna col nome
   che lo dichiara, **non attribuito**.

2. **La pista dei servizi parte 12px piu' a destra del kit.** Le voci sono larghe 119 in
   entrambi, ma nel kit la prima sta a `x=0` — la `.slick-list` esce dal container a
   sinistra — e in Figma al bordo del contenuto. E' una proprieta' di `carousel-services`,
   condivisa con `myposte-index`, `conti` e `carte`: si tocca in un giro suo.
3. **Le `content-heading` centrate a xs non sono solo di `home`.** Un censimento parziale (5
   sezioni su 15) trova `appuntamenti-home` 1, `landing` 3, `premium` 3, `brand` 5. Ma la
   regola **non e' universale**: il kit usa sei combinazioni di classe diverse
   (`content-heading` nuda 65 volte, `text-left text-sm-center` 20, `text-center` 16, …), e a
   xs la base e' `center`. Va misurato per intestazione, non asserito per famiglia.

Le guardie di forma e l'affiancamento a scala 1 sono **passati** (§10).

---

<!-- ══ secondo diario: sessione parallela (ramo di #43), riunito al merge del 21/08 ══ -->

# `home` — le card picture, il clamp e gli asset del kit (20/08)

Giro aperto su richiesta dell'utente: *«il clamp non è quello del kit, alcune card non hanno
sfondo. Metti contenuti del kit. usa stili semantici propri dove serve»*, poi *«verifica anche
il taglio della card che avviene sul margine destro»* e *«mancano pure le frecce del carousel»*.

Esito: **6702,84 · 5236,54 · 5569,69 · 5138** contro il kit **6702,80 · 5236,53 · 5569,69 ·
5138** (Δ 0,04 / 0,01 / 0 / 0); diff a blocchi 8×8 **16,81 / 14,97 / 14,13 / 12,28 % →
15,61 / 11,18 / 11,12 / 9,97 %**. Le 200 bande della page: somma invariata sulle chiuse,
`brand` riportata a Δ 0,02 (v. sotto), `myposte-index` — che era e resta aperta — si muove.

## `.line-clamp` non è un troncamento: è un box con `max-height` e un `::before` incollato

`core.css:449` — `overflow:hidden`, `position:relative`, **`text-align: justify`**,
**`padding-right: 15px`**, `max-height` per classe. I tre puntini sono `:before`
(`content:"..."`, assoluto a `right:0 bottom:0`, `background:#fff`), quindi **non dipendono dal
testo**: ci sono sempre, e si vedono solo quando il testo trabocca — misurato dal DOM
(`scrollH` contro `max-height`) sulle quattro bande.

| famiglia | classi | max-height xs·sm·md·lg | puntini |
|---|---|---|---|
| `.pattern/card/picture/mosaic` | `line-clamp-3` | 72 · 72 · 72 · **81** | xs, sm |
| `.pattern/card/picture/mosaic-stretch` | `line-clamp-2 -sm-3 -xs-3` | 72 · 72 · **48** · **54** | md |
| `Card/picture/stretch` | `line-clamp-2 -xs-3` | 72 · **48** · 48 · **54** | sm |

> **Il modello giusto è `HUG` + `maxHeight`, non `FIXED`.** Con `FIXED` il taglio morde sempre;
> col `maxHeight` morde solo se il testo lo supera, che è ciò che fa `max-height` in CSS. La
> differenza si vede a lg, dove il testo sta in 52 e il clamp vale 81: con `FIXED` la card
> cresceva di 29.

> **A lg il corpo è 18/26, e la rampa esisteva già.**
> `#homepage .display-pop .panel-cards-picture .cards-content p` (`core.css:14434`). Creato
> `component/card/picture/{font-size,line-height}` in `Responsive` — 16/24 a xs·sm·md, alias al
> gemello in `Typography Variant` a lg — e lo stile **`component/card/picture/body`**. NON riusa
> `component/section/body`, che ha gli stessi numeri ma è ancorata a `.main-pills`.

## «Alcune card non hanno sfondo»: era vero, ed era una variante su quattro

`mosaic-stretch` **xs e sm** non avevano nessun nodo che dipinge — la radice portava bordo
(trasparente) e raggio ma `fills: []`, e non c'era il `wrap` che md e lg hanno. Corollario del
giro: le ombre erano **due** su sm·md·lg (`elevation/responsive` sulla radice *più*
`elevation/raised` sul nodo che dipinge). Normalizzato secondo la ricetta: **un solo nodo
dipinge**, e porta fondo, bordo (`semantic/elevation/responsive/border-color`), raggio e
**`elevation/responsive`**.

## Il padding del `panel-wrap` era letterale, e sbagliato a sm

Kit: **16 a xs, 24 da sm** su tutti e quattro i lati (`.panel-wrap`, misurato su 4 bande).
Figma aveva `24/16/24/16` a sm e su tutte le bande di `mosaic-stretch`. Legato a
`component/card/panel-wrap/padding`, che esisteva già coi valori giusti.

## Gli asset: i quattro file del kit erano già nella page `Asset`

`cards-picture-mosaic-04a` (≤991) e `-04c` (≥992) per la mosaic; `cards-picture-01b` / `-01a`
per la stretch. I segnaposto grigi erano posizionati **alla misura nativa e all'offset giusto**:
bastava sostituire la vernice. Le finestre di ritaglio combaciano col kit al pixel su tutte le
bande. Spenta anche la property `show-spec`, che disegnava il rettangolo tratteggiato
della focus area sopra la foto.

`ico-flush-ufficio-postale@2x` **non era in library né nella page Asset**: aggiunto alla page
`Asset` (cascata del 19/08) e messo come istanza in `Card/bg/default`. Il kit lo rende
`background-size: **170px** a xs, **190px** da sm` con `background-position: 100% 100%` sul
padding box — cioè 170×127,5 / 190×142,5 ancorati in basso a destra, non 200×120 centrati.

## Le frecce, e il difetto che il legame ha svegliato

Il kit dà le frecce al carosello mosaic a **xs e sm** (a md/lg il blocco non è un carosello):
mancavano. Aggiunte a `x 310 / 652`, `y 1607 / 1298`, delta 0.

Sul carosello «Servizi in evidenza» il difetto era più grosso e valeva anche altrove:

> **La pista `.slick-list` è larga quanto la SCATOLA del `.container`** (414 · 744 · 964 · 1164),
> non quanto il suo contenuto: ci arriva col `margin: 0 -12` della `.row`. Il portatore in Figma
> è il clamp `minWidth`/`maxWidth`, e va **legato** (`tech/grid/width/container/col-12`, e
> `tech/viewport/default-width` a xs, dove il container è fluido) — era letterale **1164 su una
> variante `md-lg`**, quindi a md sborda di 200 e le frecce finiscono fuori dal viewport.
> L'eccedenza va ripartita sui due lati (`counterAxisAlignItems: CENTER` sulla colonna), non
> lasciata tutta a destra.

> **Un pin inerte diventa vivo quando leghi il valore che mascherava.** L'istanza della pista sul
> frame **md** era pinnata `Responsive = lg`: con il clamp letterale non produceva nessuna
> differenza, col clamp legato ha prodotto i 200px. È la classe già censita il 14/08, e la firma
> è sempre la stessa — un discendente che dichiara una banda diversa da quella del frame che lo
> contiene. Tolti tutti i pin `Responsive` ridondanti dai 4 frame di `home`.

> **«Vedi tutti» non era scentrato: era allineato a MIN dentro un contenitore più largo.** Lo
> SLOT dei bottoni di `btn-container-center` va a `CENTER`. ⚠ Non si corregge sul main
> `button-group/default`, che serve anche i `.btn-container` **senza** `text-center`: manca un
> asse di allineamento alla famiglia, e finché non c'è resta un override d'istanza.

## Il numero giusto coi pezzi sbagliati, due volte nello stesso giro

- Le due card `mosaic-stretch` a sm sono 373 dove il kit dà 397, perché
  «affidabile per gestire le tue esigenze?» misura **283,03px** in Chromium contro i 283
  disponibili e va a capo, mentre Figma la fa stare. Non è un residuo da dichiarare: il kit
  **equalizza** quella riga (`equalize-group-4 equalize-forced`, quindi anche a xs), e il modello
  fedele è `FILL` sulle corte e `HUG` sulla più alta. 397 · 397 · 397.
- `brand` era a Δ 0,01 **per compensazione**: le sue 4 card `Card/picture/stretch` avevano il
  testo segnaposto e un `p` alto 56 invece di 48, e i due errori si annullavano. Messo il
  contenuto del kit sono scese a 375 — cioè l'altezza *naturale* giusta — e la pagina è andata a
  −16. Il pezzo mancante era l'equalizzazione: `doEqualize` scrive `min-height` **383 a sm·md,
  188 a lg, 0 a xs** (misurato dal DOM su `brand`), e quel minimo viene da un altro elemento
  dello stesso scope numerato, che sta su un'altra riga — quindi il `FILL` per riga di Figma non
  lo può produrre. Portato come **`minHeight` sull'istanza di pagina**, che è contenuto autorato
  e si lascia scrivere. `brand` torna a Δ 0,02 con i pezzi giusti.

> **`minHeight` si scrive su un'istanza autorata in pagina.** La nota «non sovrascrivibile in
> un'istanza» vale per la struttura interna di un'istanza, non per un'istanza che è contenuto
> della pagina — stessa distinzione già pagata su `layoutMode` in `cerca-spedizioni`.

> **Il genitore di una card in una riga `WRAP` non è la sua cella.** Ho scritto l'altezza di
> equalizzazione su `c.parent` credendolo la cella: era la riga con dentro tutte e quattro, e le
> quattro card sono collassate a 1px. Il rilevatore è stato il totale di pagina (−700), non la
> lettura del nodo.

## Aperte, misurate

- `Card/bg/default`: le due varianti `img-position=default` e `=flush` differivano **anche** per
  il clamp `col-sm-9` su `card-content` (presente solo su `default`). Allineato; ma l'asse
  `img-position` mescola due cose — quale illustrazione e come è ancorata — e andrebbe separato.
- Le frecce a **md** restano 10px più in alto del kit: la variante `md-lg` è condivisa e il kit
  le vuole a `y` diverse (918 contro 890). Chiede o un asse in più o un token per modo.
- `mosaic-stretch` md·lg: la card ha **due** bordi (radice trasparente `incl:true` + `wrap`), che
  si annullano nel totale ma spostano di 1px il bordo dipinto e stringono il `panel-wrap` di 2.
- Il campaign banner «PosteMobile» rende un viola pieno dove il kit ha un gradiente.
- L'icona del blocco «media object» a sm non è quella del kit (valigetta contro valigetta con
  disco giallo e lucchetto).

## Secondo giro (21/08): ciò che il cancello visivo trova e nessun'altezza vede

Diff a blocchi 8×8 **15,6 / 11,2 / 11,1 / 10,0 % → 8,44 / 9,41 / ~8,3 / 7,27 %**, con le
**200 altezze ferme alla cifra** (542.969,1287 prima e dopo) e tutte le schermate chiuse a
Δ≈0 — `assistenza-chiamaci`, che condivide `Media/Default`, esattamente a **0**.

> **Un ritaglio ridotto mi ha fatto scrivere due voci di backlog false.** Avevo lasciato
> aperte «il banner campagna rende un viola pieno dove il kit ha un gradiente» e «la CTA
> dell'hero è allineata a destra nel kit». Campionando la colonna x=740 il gradiente è
> **identico riga per riga** (127,0,217 → 88,0,151): la voce non esisteva. E la CTA non è a
> destra, è **centrata** (`.btn-container.text-xs-center.text-sm-left`): a destra ce l'aveva
> messa il bordo del ritaglio. *Terza e quarta voce ri-misurata che cambia causa in due
> giorni: la lista si scrive per ricordare dove guardare, non cosa è vero.*

**La CTA dell'hero a xs.** Stessa firma di «Vedi tutti»: il `btn-container` è `CENTER`, ma il
suo SLOT è `MIN` e il bottone resta a sinistra. Centrato lo slot **solo a xs** (kit
`133,7 · 24 · 42 · 97`, Figma `133,5 · 24 · 42 · 97`). ⚠ Non si corregge sul main
`abstract-advantage`: la classe è **per consumatore** — l'hero e Concept B ce l'hanno,
Concept A no (`btn-container mt-md-3`, allineato a sinistra a tutte le bande).

**L'icona del media object.** Il kit usa `ico-generic-business@2x.png` (182×166, reso
**91×83**); Figma aveva un `Badge-80x80/Info/Consulente` remoto, cioè un'equivalente di
library di misura diversa. Aggiunto l'asset alla page `Asset` (cascata del 19/08) e messo sul
main a 91×83 — posizione e scatola combaciano col kit alle quattro bande. ⚠ L'icona è
**editoriale per consumatore** (`assistenza-chiamaci` usa `ico-cloud-call-me` e
`ico-cloud-risparmia-tempo`): il default vale per `home`, gli altri vanno scambiati
sull'istanza e i loro asset aggiunti.

**La card news, due difetti in fila.**

> **La scatola di uno `<span>` inline non entra nell'altezza del suo blocco.**
> `.panel-heading-subinfo` misura **24** (la line box), mentre lo `<span class="news-date">`
> ne misura 30 perché ha un `padding-bottom: 8` che stacca il filetto giallo. Figma sommava
> tutto e faceva 34, e il `mb-4` era modellato come gap 16 invece di 24. Rimessi: subinfo
> **FIXED 24** con `clipsContent: false` (il filetto deve continuare a vedersi) e gap **24**.
> Il `panel-heading` torna a 138, il titolo a 5648,8 e il paragrafo a 5746,8 — il kit al
> decimo.

> **`\n` in Figma apre un PARAGRAFO, e ci somma il `paragraphSpacing` dello stile.** Il kit
> ha un `<br>`, cioè un a capo di RIGA: `body/medium/regular` porta `paragraphSpacing: 8`, e
> quegli 8 comparivano in mezzo al testo — le prime sei righe combaciavano e le ultime tre
> erano spostate di 8. Il carattere giusto è **U+2028 (LINE SEPARATOR)**, che va a capo senza
> aprire un paragrafo: il `p` passa da 248 a 240 sul main e da 224 a **216** in pagina, cioè
> il valore del kit. ⚠ Il testo sta in una component property, quindi si scrive con
> `editComponentProperty(..., {defaultValue})`, non sul TEXT; e **il carattere letterale
> spezza il parser** dello script — va scritto `String.fromCharCode(0x2028)`.

**Il ritaglio dell'immagine mosaic a xs, e come si esprime un `object-fit: fill`.** Il kit
rende l'`<img>` **743×228** in una finestra alta 185: l'asset è 743×**195**, quindi è
**stirato**, non ritagliato in proporzione. Il frame che porta l'immagine sta dentro
un'istanza del building block `media/picture/image` e **`resize()` è un no-op silenzioso**
(nessun errore, la rilettura dà il valore vecchio). La leva che resta è il **paint**, che
sulle istanze si sovrascrive: `scaleMode: 'CROP'` con `imageTransform [[1,0,0],[0,195/228,0]]`
— il frame intero mostra i primi 195/228 dell'immagine, e la finestra visibile ne mostra i
primi 185/228, che è esattamente il kit. Da sola questa correzione vale **2,25 punti** di
blocchi accesi a xs.

## `home` chiusa a Σ 0,06 (26/08) — il ritaglio del mosaic che mancava a md e lg

Rilievo dell'utente, commento Figma 1900181395: **«check altezze»**, con il pin su `home` a md.
La pagina era a **+39 a md e +59 a lg**, ferma a Σ 98,06 con xs e sm già esatti.

La scomposizione blocco per blocco ha messo tutto il delta nel blocco 2 (`content-main`, il
mosaic); dentro il blocco, la causa è una sola. `picture/mosaic` (`417:4370`) è un
`COMPONENT_SET` con **una variante per breakpoint**: `xs` e `sm` avevano
`.atom/media/picture/image` fissato a **185** (l'altezza del `.mosaic-picture-wrap` del kit),
`md` e `lg` erano rimaste in `HUG` sull'altezza **naturale dell'asset, 275**, dove il kit
ritaglia a **236** e **216** (`core.css:13318` e `:13906`).

```js
const ALT = {'breakpoint=md': 236, 'breakpoint=lg': 216};
const set = await figma.getNodeByIdAsync('417:4370');
for (const v of set.children) {
  const h = ALT[v.name]; if (!h) continue;
  const img = v.children[0].children.find(c => /picture\/image/.test(c.name));
  img.layoutSizingVertical = 'FIXED';
  img.resize(img.width, h);
}
```

Esito: `home` md **5608,6924 → 5569,6924** e lg **5197 → 5138**, cioè i 5569,6875 e 5138 del
kit. Nient'altro si è mosso: il totale delle 200 altezze passa da 557.250,8827 a
**557.152,8827**, e la differenza è esattamente `39 + 59`.

> **Due varianti dello stesso set con due regimi di sizing sono un'incoerenza fra fratelli, e
> non chiede il kit per essere vista.** Due varianti in `FIXED` a un valore misurato e due in
> `HUG` sull'altezza naturale dell'asset: il kit è servito solo a dire **quali due numeri**
> mettere nelle seconde. È la stessa forma già pagata su `Card/simple/icon` (dieci in `HUG`,
> due in `FIXED`) e su `banner-campaign` (sei varianti col booleano cablato, due no).

> **Un delta che compare solo alle due bande larghe è una scatola che a xs e sm era già
> clampata.** A xs e sm il ritaglio c'era; a md e lg no, e l'asset ci metteva la propria
> altezza naturale. Un difetto che risparmia esattamente le bande dove un clamp morde non è
> un valore sbagliato: è un clamp che manca.

## `home` lg, +40: il meccanismo del mosaic è `panel + 26`, e nessuno l'aveva letto (28/08)

Scomposizione blocco per blocco, kit contro Figma, alle due bande larghe: **a md tutti e nove
i blocchi combaciano alla cifra**; a lg ne diverge **uno solo**, `content-main (In primo
piano)`, di **+40**. Dentro il blocco, `padding-top` (45), intestazione (42), lo stacco
intestazione⇄riga (32) e il `padding-bottom` (41) sono esatti: a divergere è la sola riga
mosaic, **472 contro 432**.

### Il meccanismo del kit, che è due funzioni e non un numero

`start-script.js:32` → `equalizeCycle('.equalize-mosaic-wrap', '.mosaic-wrap', mosaicPictureHeight)`:

1. **`doEqualize` pareggia i TRE `.mosaic-wrap`** — cioè il `panel-wrap` della card grande e i
   due `panel-wrap-right` delle card affiancate — scrivendo `min-height` pari al massimo delle
   altezze naturali;
2. **`mosaicPictureHeight()`** (`utilita.js:371-379`) scrive poi sulla `.mosaic-picture-wrap`
   un `min-height` = **`.mosaic-wrap` + 26**.

Da cui l'aritmetica di tutta la riga, con `P` = il pannello equalizzato:

| | formula | lg (P=190) | md (P=210) |
|---|---|---|---|
| `.mosaic-picture-wrap` | `P + 26` | 216 | 236 |
| card grande | `2 + (P+26) + P` = `2P + 28` | 408 | 448 |
| card affiancata | `2 + P` | 192 | 212 |
| colonna 1 | card + 24 = `2P + 52` | 432 | 472 |
| colonna 2 | `2(P+2) + 24 + 24` = `2P + 52` | 432 | 472 |

> **Il 26 non è una misura: è il numero che rende le due colonne uguali.** `2P+28+24` e
> `2(P+2)+48` coincidono per ogni `P` solo se lo scarto è `2·2 + 24 − 2 = 26`. Chi lo legge
> come un'altezza cerca nel CSS un valore che non c'è; chi lo legge come un vincolo capisce
> perché la riga chiude sempre.

`P` è **il massimo dei tre naturali**, e i tre naturali non sono uguali: a **md** comanda la
card grande (24+30+8+**80**+44+24 = 210, il suo `<p>` è `line-clamp-3` e in una colonna da 458
va su tre righe), le due affiancate ne chiedono 186; a **lg** la colonna è 558, il testo sta su
due righe in tutte e tre, e i tre naturali valgono **190** identici. Misurato dal DOM su
`home` a 1024 e 1334.

### Il difetto: a lg il driver è invertito

A md il modello Figma è quello giusto — colonna 1 `HUG` sulla card grande, colonna 2 `FILL` —
e infatti md è esatta. A lg le stesse due colonne sono **tutte e due `FILL`**, e a comandare
resta il **210 congelato** nel `wrap` delle due card affiancate: `212 + 24 + 212 + 24 = 472`,
cioè il numero di md. La colonna della card grande si adegua e la sua card passa da 408 a 448
per `FILL`, pur avendo **già dentro i valori giusti** (picture 216, pannello 190 in `HUG`).

> **Un `FIXED` copiato dalla banda accanto è l'alibi perfetto due volte**: a md porta il numero
> giusto (è il valore equalizzato), a lg porta il numero di md — e siccome è lui a *guidare*,
> la banda sbagliata trascina con sé anche i nodi che erano corretti. La firma è che il nodo
> con i valori giusti (la card grande) è quello che si muove.

### La correzione: nessun numero, solo i modi di sizing

| | prima (lg) | dopo (lg) | kit |
|---|---|---|---|
| colonna 1 (mosaic) | `FILL` | **`HUG`** — guida | 432 |
| istanza `picture/mosaic` + `wrap` interno | `FILL` | **`HUG`** | card 408 |
| colonna 2 (stretch) | `FILL` | `FILL` | 432 |
| le due `picture/mosaic-stretch` + il loro `wrap` | `HUG` / `FIXED 210` | **`FILL`** | card 192 |

Esito: riga **464** (32 di `paddingTop` + 432), colonne **432 · 432**, card **408 · 192 · 192**
— il kit alla cifra. La stessa forma applicata a **md** è **zero pixel** (504 · 472 · 472,
card 448 · 212 · 212 identiche prima e dopo): lì il 210 congelato *era* il valore equalizzato,
quindi il difetto era di meccanismo e non di numero, e si vede solo cambiando banda.

**Cancello**: 200 frame su 200, `ok: true` sulle quattro parti, **zero stantie e zero
sbordi**; le parti 0·1·2 identiche alla cifra al baseline (167.922,6424 · 130.124,0096 ·
129.016,3335) e la sola parte 3 mossa, da 128.567,4197 a **128.527,4197** — **−40 esatti**.
Totale **555.590,4052**. `home` chiude a **Σ 0,06**: 6702,84 · 5236,54 · 5569,69 · **5138**
contro 6702,80 · 5236,53 · 5569,69 · 5138.

**Cancello visivo** sul blocco, a scala 1: il profilo delle transizioni a `x = 400` è
**identico** nei due render (1321 · 1376 · 1442 · 1456 · 1484 · 1513 · **1537**, cioè anche il
confine picture⇄pannello della card grande), e l'affiancamento non mostra nessuna differenza
di contenuto. Diff a blocchi 8×8 di tutta la pagina: **5,86 %**, con le due regioni della
banda mosaic che minimizzano a `dy=+1` (7,70 e 8,31) — rasterizzazione, non spostamento.

> **Correzione a una mia voce di backlog: delle tre cause che elencava, due non esistevano.**
> Diceva «`paddingTop` 32 dove il kit dà 24» e «un `paddingBottom` di 24 che il `.row-fix`
> cancella». Misurati: il 32 **è** giusto — è `margin-bottom: 8` della `h2` più
> `margin-top: 24` della `.row-space`, due margini adiacenti su lati opposti di un confine di
> `.content-wrap`, che non collassano perché il primo è dentro una colonna che galleggia — e
> il `paddingBottom` di coda vale 41, cioè `−24 (.row-fix) + 32 + 32 + 1`, anch'esso esatto.
> La causa era **una sola**, e le altre due erano numeri letti senza il loro meccanismo. *È la
> quinta volta che una voce ri-misurata prima di eseguirla cambia il conto delle cause.*

## Il clamp che c'era su una variante su quattro (28/08)

Trovato aprendo il giro sui puntini, e non è di quel giro: è una `line-clamp` mancante.

**Fatto del kit, già misurato il 26/08 e scritto in questo stesso diario**:
`.pattern/card/picture/mosaic` porta `.line-clamp-3`, cioè `max-height` **72 · 72 · 72 · 81**.
In Figma il `maxHeight` stava su **`breakpoint=sm` e basta**. Su `home — xs` il `<p>` rendeva
**96** (quattro righe invece di tre), quindi la card usciva **413 dove il kit dà 389** — e le
altre due card della stessa pista, che il clamp ce l'hanno, stavano a 389.

Messo il clamp sulle tre varianti mancanti: `home xs` da 413 a **389**, `sm`/`md`/`lg` ferme
(a md il testo è già 72 e a lg 52, quindi il clamp è **inerte** sui consumatori di oggi).
Cancello: quattro parti identiche alla cifra (**555 590,4052**), zero sbordi.

> **Un clamp mancante non muove un pixel di pagina quando il contenitore è `FIXED` al valore
> giusto: la card sborda e basta.** La pista era `FIXED 389` — il numero del kit — con dentro
> 413, cioè l'alibi perfetto per l'ennesima volta in questo file. E il difetto non si vede
> nemmeno guardando la card da sola: si vede confrontandola **con le sue due sorelle nella
> stessa pista**, che sono 389.

> **La mia stessa tabella del 26/08 conteneva i quattro numeri e nessuno li aveva messi nei
> campi.** È il gemello di `hero-homepage` (le tre finestre strette misurate, scritte in
> descrizione, e mai riportate nei morsetti): *una misura scritta in prosa e non messa in un
> campo è una misura che il file non usa*. Ora i valori sono nella nota `[clamp]` del set, che
> prima descriveva il meccanismo e taceva la rampa.

> **E l'incoerenza fra fratelli aveva la maggioranza dalla parte del torto** — tre varianti
> senza clamp contro una con. Il rilevatore apre il caso senza il kit; a dire chi ha ragione è
> stato il kit, e stavolta era la minoranza.

## La pista `slick-list`: tre convenzioni, e quella giusta è già nel file (28/08, misurata e non eseguita)

Aperta dal giro sui puntini, misurata per intero, **non corretta**: il conto costi/benefici
dice che è coerenza, non resa. Qui la misura, così il prossimo giro non la rifà.

**Il kit** (`core.css:12694`, senza media query): `.slick-h-scroll .slick-list { margin: -8px -6px;
padding: 8px 6px 15px 6px }` e `overflow: hidden`. Misurato dal DOM su `home` alle quattro
larghezze: la **scatola** della pista è `container box + 12` (6 per lato) e la sua **area di
contenuto è esattamente il container box**, cioè `contenuto + 24` — la prima card comincia al
bordo sinistro del contenuto, perché la slide è `card + 24` di gutter. Quindi in Figma, dove le
card stanno nella pista con `gap 24`:

> **pista = card + 36 in larghezza (padding 18 per lato: 6 del vendor + 12 di mezzo gutter),
> `+8` sopra e `+15` sotto, `clipsContent: true`, `x = −18`.**

**Le tre convenzioni sulle 14 righe:**

| gruppo | n | larghezza | x | padding | ritaglia |
|---|---|---|---|---|---|
| `index · MyPoste` — **corretta** | 4 | riga+36 | −18 | `8/18/15/18` | ✓ |
| `home` sm·md·lg | 4 | riga | 0 | `8/0/15/0` | ✓ |
| `brand` ×4 | 4 | riga+24 | −12 | `0/12/0/12` | 3 sì, 1 no |
| `home` xs ×2 | 2 | riga | 0 | `0/0/0/0` | ✗ |

**Tutte e quattro mettono la prima card nello stesso punto**: la differenza è solo *quanto
margine di ritaglio* c'è attorno. E la correzione sarebbe a geometria invariata, con
un'aritmetica che chiude da sola — portando la pista a `HUG` con `8/15`, il `paddingTop` della
riga scende al `margin-top` della `.row-space` (16·16·24·24) e il `paddingBottom` a **24** su
tutte e quattordici: le tre convenzioni collassano in una ricetta sola.

⚠ **Perché non è stato fatto: su queste 14 righe non c'è nessuna ombra da proteggere.** Le card
sono `.panel-cards-basic`, che il kit **esclude** dalla regola dell'ombra e che non dipinge; e
`.slick-h-scroll .slick-list .slick-slide:not(.slick-active) .panel-cards { box-shadow: none }`
toglie l'ombra anche alle altre. Censite: `news/default` **nessun effetto**, `picture/default`
nessuno, e l'unico `picture/mosaic-stretch` con un `DROP_SHADOW` ce l'ha a **spread 0 e raggio
0**. L'unica differenza di resa che resta è **quanti pixel della card successiva si vedono al
margine destro** — 18 nel kit, 12 o 0 in Figma.

⚠ **E resta un 8 non spiegato, che va chiuso prima di eseguire.** A xs la slide del kit è
`card + 8` (422 contro 414 su Notizie, misurato a 360 · 375 · 600 · 767: **costante**), mentre
da sm slide == card. Non è margine (le `.panel` hanno `margin: 0`), non è padding, non è
discesa di riga (`float: left`): è un'altezza che **slick scrive inline** sulla slide e sulla
colonna. Finché non ha una causa, la ricetta a xs non chiude — e su `content-main`, dove la
slide è 389 come la card, non c'è.

> **Prima di unificare un modello, chiedi che cosa il modello sbagliato sta perdendo.** Qui la
> risposta è «qualche pixel di una card che non ha ombra», e cambia la priorità del lavoro. La
> misura resta buona: costava un'ora e vale finché nessuno tocca le piste.

---

## Le due onde del multiwrap, montate (04/09)

Ri-censita la voce 11 di `RESIDUI.md` prima di eseguirla, e **diceva il difetto sbagliato**.
La voce: *«la fascia del multiwrap occupa 592 dove il kit ne dà 530 … 29 di bianco sopra e 33
sotto mancano, col totale che torna perché il contenuto interno è 62 più alto»*.

**I vuoti c'erano.** Lo slot `wrap` del blocco rendeva **566 · 574 · 626 · 592**, cioè il
`#content-main` del kit alla cifra, e il `col-xs-12` dentro portava `45/33` a xs·sm e `45/41` a
md·lg — dove **45 = 1 + 28 + 16** (padding del blocco + `margin-top` del primo wrap +
`padding-top`) e **33 = 32 + 1**. Numeri del kit, al posto giusto.

**Mancavano le onde**, su tutte e quattro le bande.

### Il kit, misurato (`scratchpad/btnd/sonda_onde_y.mjs`)

`#content-main` è `content display-pop content-multiwrap content-multiwrap-pattern pattern-02
mosaic-content`, `padding: 1px 0`; il primo `.content-wrap` ha `margin-top: 28` e
`padding-top: 16`; le onde sono il `::before` del primo wrap (`top: -28`) e l'`::after`
dell'ultimo (`bottom: -28`), alte **28**, con `bg-pattern-content-02-cyan.png` (3300×100) a
grandezza naturale.

y assolute nel documento, e **il fatto che decide il modello**:

| banda | blocco | onda alta | wrap che porta l'`::after` | onda bassa |
|---|---|---|---|---|
| xs 414 | 1563..2129 | **1564..1592** | `h=0` a `y=0` | **non si rende** |
| sm 768 | 1254..1828 | **1255..1283** | `h=0` a `y=0` | **non si rende** |
| md 1024 | 1219..1845 | **1220..1248** | 1308..1812 | **1812..1840** |
| lg 1334 | 1201..1793 | **1202..1230** | 1296..1760 | **1760..1788** |

Cioè: l'onda **alta** c'è a tutte e quattro le bande, quella **bassa** solo da md — perché
sotto 992 il wrap che la porta è nascosto.

### Il componente c'era già, con la variante giusta

`.content-multiwrap` (set 18027:63) ha l'asse `pattern` con i valori `01` e `02`, e la variante
`02` porta l'asset `bg-pattern-content-02-cyan`. Struttura: SLOT `wraps` con `pad 28/32` (il
`margin-top` del primo wrap e il `margin-bottom` dell'ultimo), `::before` **ABSOLUTE** a `y=0`,
e un `FRAME « ::after flow anchor »` alto 32 **in flusso** con `itemSpacing: -32` sulla radice,
che è il meccanismo con cui l'onda bassa si posa a filo dell'ultimo wrap senza allungare il
blocco.

Il blocco di `home` montava **`.content` generico**. Nove pagine su dieci avevano già le onde
(`a01`–`a06`, `index`, `bacheca-messaggio`, `scheda-default` ×2): `home` era la decima.

### Che cosa è stato scritto

| banda | slot `wraps` | `col-xs-12` (da → a) | `::after flow anchor` | blocco |
|---|---|---|---|---|
| xs | 28/**0** | 45/33 → **17/33** | **spento** | 582 → 582 |
| sm | 28/**0** | 45/33 → **17/33** | **spento** | 598 → 598 |
| md | 28/32 | 45/41 → **17/9** | acceso, `y=594` | 658 → 658 |
| lg | 28/32 | 45/41 → **17/9** | acceso, `y=560` | 624 → 624 |

Il `17` è il `45` meno i 28 che ora porta lo slot: il contenuto resta **esattamente dov'era**.

### Le verifiche

- **Cancello**: quattro parti identiche alla cifra al baseline — `167 650,6424` /
  `130 525,0096` / `129 174,3335` / `128 995,4197` = **556 345,4052**, impronte
  `3722701944 · 3799039282 · 3548158092 · 3036692565`, zero stantie e zero sbordi. Un
  decoratore assoluto non può muovere un'altezza, ed è la ragione per cui l'assenza era
  sopravvissuta a ogni cancello numerico.
- **Le y del blocco rispetto al frame di pagina coincidono col kit alla cifra** su tutte e
  quattro le bande (1563 · 1254 · 1219 · 1201): conferma indipendente, ottenuta senza guardare
  un pixel.
- **Campionamento riga per riga delle due giunzioni a lg**: i conteggi dei pixel cyan sono
  **identici alla cifra** (108, 101, 95, 91, 87, 83, 80, 77, 74, 71, 69, 66, 63, …) con uno
  scarto costante di **1 px** — il `padding: 1px` del blocco, che il modello non porta e che su
  `a01` era già stato accettato. La *fase* del motivo combacia, che è la prova che l'asset e la
  posa sono quelli giusti.
- **A xs** l'onda alta combacia allo stesso modo e in fondo il kit non ne ha nessuna, come il
  modello.

### Due lezioni

> **Il fondo cyan lo dipinge il `.content-wrap`, non il blocco: accorciarlo per far posto al
> padding dello slot accorcia la VERNICE.** Alla prima passata avevo dato allo slot `pad 28/32`
> a tutte e quattro le bande, come la variante; a xs la fascia cyan è finita **29 px prima** del
> kit (2098 contro 2127) con l'altezza del blocco esatta. A xs e sm il 32 dello slot non ha
> controparte nel kit — l'ultimo wrap reso lì non ha `margin-bottom` — e va restituito al `col`,
> che è il nodo che dipinge. *Un padding spostato da un nodo che dipinge a uno che non dipinge
> conserva il totale e sposta il bordo del colore.*

> ⚠ **Lo `swapComponent` fra due componenti con property SLOT diverse svuota lo slot — ma il
> contenuto NON è perso: diventa un frame orfano recuperabile per il suo id LOCALE**, cioè
> l'ultimo segmento del percorso `I…;…` letto **prima** dello swap (`12604:40567`,
> `12704:65543`, …). L'id letto *dopo* aver toccato lo slot nella stessa chiamata è un altro e
> non risolve. La procedura che regge è in due chiamate: una fa lo swap e restituisce l'id, la
> seconda recupera e ri-appende.
