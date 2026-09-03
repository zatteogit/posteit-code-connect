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
`:10954-10989`) né sulle voci del footer.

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

## Terzo giro: la textarea, e la sonda che non arrivava alle pagine di galleria (27/08)

`text-area/text-area` portava `minHeight: 72` sul nodo `input` di tutte e 15 le varianti —
un morsetto senza ancora, e **l'unica cosa che dava altezza al campo**: il contenuto ne
chiede 40, cioè una riga sola.

**Il kit rende 151,06.** `<textarea class="form-control" rows="6">`
(`includes-da/object/pills-light-genericform.html:1148`, **unica occorrenza in tutto il
kit**), `min-height: 0`, `padding: 6px 12px`, `line-height: 22,857` — cioè l'altezza viene
da `rows`, non da una regola CSS. Misurato dal DOM su `/pages/ui-elements-form.shtml` a 414
e 1334: **151,06 a entrambe** (153,06 sulla variante `disabled`, dove il bordo tratteggiato
è 2px invece di 1). Il set ha **zero istanze**, quindi la correzione è a rischio zero: le
varianti passano da 124 a **203,06** e le 200 altezze restano identiche alla cifra.

> **La mia nota precedente diceva `min-height: 100px` a `core.css:5602` — ed era di un altro
> elemento.** Quella riga è `.square-control-button`. Avevo scritto un'ancora plausibile
> senza aprirla: *un'ancora citata non è un'ancora verificata*, ed è lo stesso errore, in
> forma più piccola, del «gate citato non è un gate eseguito».

> **L'interlinea qui è 22,857, non 24**: `.form-control` eredita `line-height: 1.42857` da
> Bootstrap, non il corpo di testo del kit. Per questo l'altezza non è un multiplo di 24 e il
> morsetto resta un **letterale con la misura scritta**, non un token: non c'è nessuna scala
> del file che contenga 151,06.

> **L'anello di focus ha seguito da solo**, perché è `ABSOLUTE` con vincoli `STRETCH`:
> 333×157 contro i 327×151,06 del campo. È la prova che quel modello è quello giusto — un
> overlay a misura fissa avrebbe richiesto una seconda correzione, e nessuno se ne sarebbe
> accorto finché non l'avesse guardato.

### Lo strumento: `sonda_dom.mjs --percorso=`

La sonda generica accettava solo `--pagina=<slug>`, e gli slug vengono da
`scratchpad/pagine.tsv`, che elenca **le 50 pagine di produzione** — giustamente, è la base
del ciclo per schermata. Ma parecchi elementi del kit rendono **solo** su una pagina di
galleria: le chip `.switch/.lever`, `file-upload`, `Modal`, e appunto le `<textarea>`. Senza
quell'opzione chi li verifica ripiega sulla lettura del CSS, *che dice cosa è POSSIBILE, non
cosa il kit RENDE* — ed è esattamente come è nata la nota sbagliata qui sopra.

Aggiunta `--percorso=/pages/...`, la stessa che `sonda_stati.mjs` aveva già e da cui erano
venute le due prove più forti del giro sugli stati.

## `campaign-slide`: diagnosi completa, esecuzione rimandata al ciclo

I 32 morsetti sono `maxWidth` **590** sui testi e **448** sul `button-container`. Il modello
di lg è già quello giusto — `picture-wrap` FIXED **500** (il valore del kit) e `content-wrap`
FILL, che dà 638 e quindi 590 di testo — quindi a lg i cap sono **ridondanti**. A **xs** no:
lì il kit dà `.campaign-text-wrap { width: 100% }` (`core.css:7198-7206`), cioè il testo
occupa tutta la colonna (709), e il cap a 590 lo tiene stretto. Togliendolo il testo cresce,
va a capo meno, e **24 nodi si muovono**.

Quindi non è una pulizia di morsetti: è una correzione di **fedeltà a xs**, e
`banner-campaign` è consumata da **otto pagine**, diverse delle quali chiuse. Va fatta dentro
il ciclo per schermata, dove il delta si verifica contro il kit banda per banda — non qui.

## Quarto giro: 253 → 166, e la differenza fra «residuo» e «modello» (27/08)

| | valore |
|---|---:|
| morsetti **non legati** | **166** (136 mordono · 30 inerti) |
| morsetti **legati** a variabile (carrier responsive sani) | 594 |
| partenza del giro | 657 |

### Documentati, non rimossi — quattro famiglie in cui il morsetto È il modello

Il valore era già giusto e ancorato: mancava la ragione scritta, che è ciò che distingue un
modello da una trappola.

| famiglia | morsetto | ancora |
|---|---|---|
| `.atom/pagination/item` · `/control` | `minWidth: 32,8` | la voce del kit misura **32,8 × 34,84** (DOM su `carte`, 1334 e 414) |
| `.atom/steps/item` | `minHeight: 70` su `step-content` | `min-height: 4.375rem`, `core.css:11934` |
| `pill-showcase` | `minHeight: 270` su `panel-wrap` | `min-height: 270px !important`, `core.css:9578` e `:9601` |
| `text-area/text-area` | `minHeight` → **151,06** | `rows="6"` + `min-height: 0`, misurato dal DOM |

Le note portano il marcatore **📐 MORSETTO DOCUMENTATO**, così la prossima passata di
pulizia le riconosce e le salta invece di doverle ri-misurare.

### Rimossi — 87 residui, con il rollback che li ha separati dai portanti

Passata sulle tredici famiglie di Card e poi su tutte le altre page, con la stessa guardia:
fotografia, rimozione dei soli **inerti**, seconda fotografia, ripristino se qualcosa si
muove.

`call/default` **18** · `detailed/bg` 13 · `detailed/bg-stretch` 10 · `.building-blocks/details-content` 8 ·
`picture/mosaic` 7 · `Box-message/frame` 6 · `picture/stretch` 5 · `bg/config-01{,-stretch}` 4+4 ·
`cosa-ti-serve` 4 · `.atom/list/content-item` 3 · `bg/default` 2 · `picture/mosaic-stretch` 2 ·
`hero-homepage` 1.

**Nessuna famiglia ha mosso un nodo, e il cancello delle 200 altezze è identico alla cifra** —
che qui non è scontato: `simple/icon` ha 165 istanze, `picture/default` 220, `picture/stretch`
66, `call/default` 32. La guardia misura dentro il set; il cancello misura sulle pagine, ed è
il secondo a rendere sicura la passata.

> **Un morsetto inerte dentro il main può mordere su un'istanza dove il contenuto è diverso.**
> È la ragione per cui la guardia locale non basta e il cancello non è una formalità: la
> misura che autorizza la rimozione è quella sulle 200 bande, non quella sulla variante.

> **Su `call/default` la stessa famiglia aveva un residuo e un modello, e a distinguerli è il
> nodo.** `minHeight: 144` è l'altezza dell'illustrazione: sul segnaposto **morde** ed è il
> modello; copiato su radice, `wrap` e `row` era inerte, ed era residuo. Un censimento per
> valore li avrebbe trattati allo stesso modo; uno per nodo li separa.

⚠ E resta un'incoerenza fra fratelli da misurare: la radice di `call/default` porta
`minHeight: 144` su xs · sm · md e **166** su lg. Il 166 è il `min-height` di `.panel-wrap`
(`core.css:9303`), che appartiene a un'altra famiglia di card: o il kit lo dà anche a questa,
o è un valore migrato da un copia-incolla.

### Che cosa resta, e a chi tocca

Dei 166: **21 sono l'arredo sciolto di Foundations** (tela di documentazione, non componenti),
**32 sono `campaign-slide`** (diagnosi completa, esecuzione dentro il ciclo per schermata
perché muove otto pagine), **27 sono le quattro famiglie già documentate**. Gli **86 restanti**
sono su nove famiglie di Card e chiedono una misura kit-side ciascuna: è lavoro per famiglia,
non una passata.

---

## La regressione del giro morsetti, e la sua causa vera (27/08)

Dopo il giro sui morsetti il cancello ha smesso di stare fermo: **cinque righe su tre
schermate chiuse**, tutte fuori dal kit.

| schermata | banda | kit | letto | Δ |
|---|---|---:|---:|---:|
| `brand` | sm | 5401,25 | 5079,25 | −322 |
| `brand` | lg | 5087,25 | 4797,25 | −290 |
| `serv-online-pagamenti` | md | 3066 | 3975,55 | **+909,55** |
| `serv-online-pagamenti` | lg | 2954 | 3935,55 | **+981,55** |
| `assistenza-chiamaci` | sm | 2935 | 2919 | −16 |

**Non erano i morsetti: erano quattro righe che avevo convertito da `FIXED` a `FILL`.**
Il tentativo di riparazione del giro precedente («le celle di una riga `WRAP` con figli
tutti `FIXED` e larghi uguale dovrebbero essere `FILL`») aveva riportato «zero righe» e
l'avevo archiviato come non applicato. Aveva invece agganciato quattro righe, e in tutte
e quattro il predicato era sbagliato.

> **Un `FILL` senza `minWidth` non impila: distribuisce.** È scritto in CLAUDE.md da
> agosto, ed è esattamente il difetto che ho introdotto. Su
> `serv-online-pagamenti` le otto card `col-xs-12 col-sm-6 col-md-4` sono finite tutte
> **su una linea sola a 96,5 di larghezza** (940 − 7×24, diviso 8), col testo che andava
> a capo fino a 1536 di altezza: +909 su una pagina. Su `brand` le due card
> `col-xs-12` del catalogo, che il kit impila a tutta larghezza, si sono messe
> **affiancate a metà riga**: −322.

> **E il verso dell'errore era opposto nelle due schermate, il che ha reso la deriva
> illeggibile come somma.** Il totale si muoveva di +493,30 — la differenza fra un
> difetto che allunga e uno che accorcia — e nessuna somma poteva dire che erano due
> classi diverse. A separarle è stata la **scomposizione per blocco contro il kit**, che
> in un passo ha detto che tutto il Δ di `brand` stava in `content-main (Catalogo
> prodotti)` e tutto quello di `serv-online-pagamenti` in `content-main`.

**Ripristinato il modello che le bande NON toccate già usavano** — la larghezza si
calcola dalla riga, non si scrive: `(larghezza riga − gutter × (perLinea − 1)) / perLinea`,
con `perLinea` letto dal markup (`col-xs-12` → 1, `col-md-4` → 3). Le quattro schermate
sono tornate al kit al pixel: `brand` 5401,25 · 5617,25 · 5087,25,
`serv-online-pagamenti` 2978 · 3066 · 2954.

> **Il predicato che avrebbe evitato tutto è la classe Bootstrap, non la forma del nodo.**
> «Figli tutti `FIXED` e larghi uguale» descrive tanto una riga di tre `col-sm-4` (dove
> `FILL` è giusto e dà esattamente la larghezza del kit) quanto una riga di due
> `col-xs-12` (dove `FILL` è la rovina). La forma in Figma è la stessa; a distinguerle
> c'è solo il kit.

### `assistenza-chiamaci`: i −16, e questi sì erano un morsetto tolto

La causa era davvero il giro sui morsetti — ma il morsetto **nascondeva** un difetto di
modello, e toglierlo l'ha fatto emergere. `card/call/default breakpoint=sm` aveva una
**incoerenza fra fratelli dentro la stessa variante**: la prima riga di contatto senza il
`paddingBottom: 8` che la seconda (e tutta la variante `md`) hanno.

Kit, misurato dal DOM su `.equalize-wrap-1` a 768 e 1024 — **identico alle due bande**:
`panel-heading 36` + `h3 margin-bottom 8` + `row mt-2 8` + `row 92` = **144** di colonna
di testo, card **194**. Con due contatti: + `8` + `116` = 268, card **318**.

| | Heading | gap | riga 1 | riga 2 |
|---|---|---|---|---|
| `breakpoint=md` (fedele) | 44 (pb 8) | 8 | 92 (pb 8) | 92 |
| `breakpoint=sm` (prima) | 36 (pb 0) | 16 | **84** (pb 0) | 92 |

> **Due errori che si annullano su un caso e restano su un altro.** Con *due* righe di
> contatto i modelli danno lo stesso numero — `36+16+84+16+116 = 44+8+92+8+116 = 268` —
> quindi `cards-default-call-02` era esatta e nessun confronto su di lei poteva vedere
> niente. Il difetto compare **solo** sulla card a un contatto, dove i due 16 diventano
> uno solo: `36+16+84 = 136` contro i 144 del kit. È la ragione per cui il `minHeight`
> 144 sulla radice sembrava un valore corretto: teneva in footer il caso in cui il modello
> sbagliava.

⚠ **E il gap 16 era un override d'istanza, non solo un valore della main.** Corretta la
main, le quattro istanze hanno preso `Heading` e riga 1 e **non** il gap: la pagina è
salita a 2983 (+48 invece di +16) prima di scendere a **2935** quando l'override è stato
tolto sulle quattro istanze. *Una correzione sulla main che arriva a metà non è una
correzione parziale: è un terzo numero, che non è né il prima né il dopo.*

**Cancello finale**: 200 frame su 200, `ok: true`, zero sbordi, zero stantie, e le quattro
somme di parte **identiche alla cifra** al baseline —
167 922,6424 · 130 124,0096 · 129 016,3335 · 128 567,4197 = **555 630,4052**.

---

## I morsetti sulle RADICI delle varianti (28/08) — 603 istanze, 10 morsi, un componente

Il giro precedente aveva censito i morsetti sui **discendenti**. Le quattro voci rimaste
nominate (`hero-homepage maxW 818`, `registrazione-prelogin maxW 1199`,
`posteid-credentials minH 100` ×2) si sono rivelate la punta di un'altra popolazione: i
morsetti sulla **radice di una variante**, che non sono un residuo ma una **convenzione**.

**51 set hanno un asse `breakpoint`; 32 portano un morsetto di radice, 19 no.** Su 171
varianti.

### Sono DUE convenzioni, e il predicato ingenuo le confonde

| | che cosa dichiara | valori tipici | chi la usa |
|---|---|---|---|
| **A · banda del viewport** | la larghezza di schermo che la variante copre | `360..767 · 768..991 · 992..1199 · 1200..9999` | `abstract/*`, `hero-homepage`, `hero/intro`, `modal`, `footer*` |
| **B · larghezza di colonna** | la cella di griglia in cui la variante sta | `336..743 · 348..720 · 458..940 · 558..1140` | `bg/*`, `picture/*`, `detailed/*`, `trendy/single`, `call/default`, `banner-campaign` |

Il primo censimento confrontava ogni `minWidth` coi confini di banda del viewport e riportava
«`sm`: minW 348 sotto la banda (768)» su **sette set**: falsi positivi per costruzione — stava
confrontando la larghezza di una colonna con la larghezza di uno schermo. *Un censimento che
accusa un terzo della popolazione sta descrivendo il suo predicato, non il file.*

### Il dato che decide non è «è letterale» ma «morde»

Camminati i 200 frame di pagina in quattro parti: **603 istanze vive** dei 32 set. Un morsetto
morde quando la larghezza resa coincide col morsetto **e** il contenitore offrirebbe altro
spazio (o meno, per il `min`). Risultato: **10 morsi, tutti di `carousel-services`**, e tutti
nel verso `min` — la pista è più larga del suo contenitore.

Nove dei dieci sono **il modello giusto**: nel kit `.slick-list` è larga quanto la **scatola**
del `.container` (contenuto + 24) e sborda di 12 per lato, perché la `.row` che la contiene ha
`margin: 0 -12`. Misurato dal DOM su `brand`: `.slick-scroll` **390 · 720 · 940 · 1140**,
`.slick-list` **414 · 744 · 964 · 1164** a `x` = contenuto − 12.

### Il decimo era un difetto da 200px, e la causa è il pin del modo

La variante `md-lg` copre **due bande in cui quella larghezza diverge** (964 e 1164). Il
morsetto è legato a `tech/grid/width/container/col-12`, che i due valori li porta già — ma la
variante pinnava **`Responsive = lg`**, quindi risolveva 1164 sempre. Le cinque istanze a md
(`home`, `myposte-index`, `brand`, `carte`, `conti`) rendevano **1164 dentro 940**: 200px di
sbordo con l'altezza giusta.

Tolto il pin: le cinque passano a **964**, il kit al pixel, e i morsi vanno a **0**. Cancello
200 altezze identico alla cifra (555 630,4052) — una larghezza non muove le altezze, ed è la
ragione per cui il difetto era sopravvissuto a tutti i cancelli.

### Che cosa resta aperto, e non è urgente

- **Sentinella `9999`** come «nessun tetto» su 4 set (`hero-homepage`, `abstract/login`,
  `abstract/logo-Postepay+text`, `abstract/registrazione-prelogin`). È un numero magico dove
  `null` direbbe la stessa cosa senza mentire.
- **Intervalli duplicati fra varianti sorelle** (`hero-homepage` `md` e `md-wide` valgono
  entrambe 992..1199): il morsetto non discrimina le due, quindi non è lui a decidere quale si
  usa. Da capire se le due varianti hanno ancora una ragione.
- **Convenzione parziale**: `abstract/default-6col` (3 varianti su 4), `pill-showcase` (2 su
  6), `banner-campaign` (6 su 8), `accordion/posteid-credentials` (2 su 4).
- **`sizH` misto fra sorelle** su 6 set — `FILL` su alcune varianti e `FIXED` su altre dello
  stesso set. È l'incoerenza fra fratelli, il rilevatore che non chiede il kit.
- **Nessuno dei quattro morde**, quindi sono voci di coerenza, non di resa.

## Sentinella e finestre, chiuse (28/08)

**La sentinella `9999` è sparita**: quattro varianti `lg` (`hero-homepage`, `abstract/login`,
`abstract/registrazione-prelogin`, `abstract/logo-Postepay+text`) portavano `maxWidth: 9999`
per dire «nessun tetto». Messo `null`: le quattro larghezze restano identiche — era inerte, e
il numero magico mentiva solo a chi lo legge.

**`hero-homepage`: i morsetti non seguivano le finestre che la descrizione del set dichiara.**
Le sei varianti mappano le tre finestre strette in cui `core.css:7474-7492` spegne le frecce
del carosello — misurate dal DOM su `banner` a 12 larghezze e già scritte in descrizione dal
12/08. I numeri no:

| variante | finestra dichiarata | morsetto prima | dopo |
|---|---|---|---|
| xs | ≤767 | 360..767 | ✓ |
| sm | 768–818 | 768..818 | ✓ |
| sm-wide | 819–991 | **null**..991 | **819**..991 |
| md | 992–1042 | 992..**1199** | 992..**1042** |
| md-wide | 1043–1199 | **992**..1199 | **1043**..1199 |
| lg | ≥1200 | 1200..9999 | 1200..**null** |

Portata anche `md` da `FIXED` a `FILL` come le sue cinque sorelle. **Sei larghezze ferme,
cancello identico alla cifra.**

> **La descrizione conteneva la misura giusta e i campi non la seguivano.** Non è il caso di
> «una descrizione che promette una rampa che il valore non ha»: qui la descrizione era esatta,
> completa e datata, e nessuno aveva riportato i suoi numeri nei morsetti. *Una misura scritta
> in prosa e non messa in un campo è una misura che il file non usa.*

## `sizH` misto fra sorelle: due corretti, quattro dichiarati (28/08)

Sei set avevano varianti sorelle con `layoutSizingHorizontal` diverso. Misurate le istanze
vive prima di toccare: **sul `footer` le 25 istanze a md rendono tutte 1024 = larghezza del
frame, in `FILL`**, quindi il `FIXED` della main *non morde*. È igiene di modello, non di resa
— ma è la stessa firma che il 27/08 aveva morso su `md` di `hero-homepage`, e costa zero.

Corretti i due casi in cui una sola variante divergeva dalla maggioranza delle sorelle:

| set | variante | prima | dopo |
|---|---|---|---|
| `footer` | `pubblica, md` | `FIXED`, `992..null`, 1033 | `FILL`, `992..1199`, **1027** |
| `carousel-services` | `xs` | `FIXED` | `FILL` (min=max già congelava) |

Il footer `pubblica, md` era anche l'unico senza tetto mentre la gemella `privata, md` ha
`992..1199`: allineato. Dopo, le due gemelle misurano 1027 entrambe.

**Non toccati, e la ragione è il verso dell'errore.** `abstract/registrazione-prelogin`
(2 FILL / 2 FIXED), `abstract/logo-Postepay+text` (xs `HUG`, tre `FIXED`) e
`progress-profile-level` (1 / 1) non hanno una maggioranza, e la famiglia `abstract/*` è
`FIXED` quasi ovunque: uniformarli vorrebbe dire portare `FILL` → `FIXED`, cioè **congelare**,
che è il verso che in questo file produce gli alibi. Restano dichiarati.

> **Il criterio che ha deciso non è la simmetria ma il verso: `FIXED` → `FILL` sblocca e si
> verifica da sé (la larghezza o resta o va al valore della cella); `FILL` → `FIXED` congela, e
> un congelamento al valore giusto è indistinguibile da uno sbagliato finché nessuno ricalcola.**

## La convenzione NON viene completata, e questa è la conclusione

Quattro set hanno la convenzione a metà (`abstract/default-6col` 3/4, `pill-showcase` 2/6,
`banner-campaign` 6/8, `accordion/posteid-credentials` 2/4). **Non sono stati completati.**

La misura dice perché: su **603 istanze vive** il morsetto di radice ha morso **10 volte**, e
nove erano un fatto del kit da portare (lo sbordo della pista del carosello). Altrove è
**documentazione**: dichiara in quale banda o colonna la variante vive. Utile da leggere, e mai
esercitata. Completarla sui quattro parziali sarebbe simmetria estetica; estenderla ai 19 set
che non ce l'hanno e funzionano, di più.

Resta invece **utile il rilevatore**: due sorelle che dichiarano lo stesso intervallo, o una
sola che diverge nel sizing, sono incoerenze che si leggono senza il kit — ed è così che sono
usciti i 200px di `carousel-services` e le tre finestre di `hero-homepage`.
