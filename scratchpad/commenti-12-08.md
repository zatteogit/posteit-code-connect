# Gli otto commenti del 12/08 — che cosa dicevano e che cosa erano

L'utente ha lasciato **otto commenti nuovi** in Figma (sette sui form, uno su `banner`).
I commenti si leggono **solo dalla REST** (`GET /v1/files/:key/comments`): nessuno strumento
MCP li espone e il Plugin API non li vede. Il token lo fornisce l'utente e **non va scritto
in nessun file**.

Il pin non è ancorato al componente: `client_meta` dà `node_id` + `node_offset`, e il
`node_id` è il **contenitore di banda** (`Form — pagine`, `pagine — Homepage`), non la
pagina. Per sapere di che cosa parla un commento bisogna proiettare il punto e prendere il
**frame di pagina** che lo contiene, poi il nodo più piccolo dentro quello.

| # | pin (locale) | schermata | testo |
|---|---|---|---|
| 1 | 183, 2125 | `form-01` xs | «le label dovrebbero essere centrate» |
| 2 | 199, 1805 | `form-privacy` xs | «controllare spaziatura radio» |
| 3 | 394, 870 | `form-privacy` xs | «testo troncato» |
| 4 | 25, 1473 | `form-privacy` xs | «controllare aspetto del checkbox, mi sembra diverso dal kit» |
| 5 | 5, 1521 | `form-privacy` xs | «su kit non c'è questo margine per il separator» |
| 6 | 104, 1561 | `form-01` sm | «il button container … si potrebbe componentizzarlo?» |
| 7 | 450, 1556 | `form-01` sm | «questa spaziatura si può fare … raggruppando i button a sinistra» |
| 8 | 39, 325 | `banner` md | «come mai qui la freccia si sovrappone ai contenuti?» |

---

## 8 · La freccia di `banner` md — e una mia conclusione del 09/08 da correggere

Il kit **spegne le frecce del carosello hero in tre finestre strette**, e lo dice:

```css
/* Custom cutopoint banner hero (50px limit for left arrow) */
@media (min-width: 768px)  and (max-width: 818px)  { … display: none !important }
@media (min-width: 992px)  and (max-width: 1042px) { … }
@media (min-width: 1200px) and (max-width: 1250px) { … }
```
`core.css:7474-7492`

Misurato dal DOM di `banner` a **dodici larghezze**, per non fidarmi della lettura del CSS:

| finestra | frecce | y nel frame |
|---|---|---|
| ≤ 767 (xs) | **sì** | 462 |
| 768 – 818 | no | — |
| 819 – 991 | **sì** | 177 |
| 992 – 1042 | no | — |
| 1043 – 1199 | **sì** | 192 |
| 1200 – 1250 | no | — |
| ≥ 1251 | **sì** | 202 |

I frame di pagina sono 414 · 768 · 1024 · 1334, cioè **due dei quattro campioni cadono
dentro una finestra spenta**. A 1024 il kit nasconde la freccia *esattamente per la ragione
che l'utente ha visto*: lì entrerebbe nel contenuto.

**Non è una partizione di breakpoint: è un taglio di larghezza**, e il modello lo diceva già
a metà — il set aveva `sm` (818, frecce spente) e `sm-wide` (991, accese). Mancava la stessa
coppia a md. Fatto: `md` è ora la finestra **992–1042** (larghezza 1042, frecce spente) e
nasce **`md-wide`** (1199, accese, y 192). Corretta anche la y di `sm-wide`: **185 → 177**.

> **La variante che porta il nome nudo della banda dev'essere quella che rende alla
> larghezza di default del modo** (`tech/viewport/default-width`: 768, 1024, 1334). Con
> quella convenzione i frame di pagina prendono da soli la variante giusta e **nessuna
> istanza va ritoccata**: zero override per cinque pagine × quattro bande.

La finestra `1200–1250` **non è modellata**: nessun frame di pagina ci cade. Scritto nella
descrizione del set, così non sembra una dimenticanza.

> **Una mia conclusione del 09/08 era sbagliata, e vale la pena dire perché.** Avevo scritto
> «nel kit le frecce non si rendono affatto: `.hero-h-scroll-controls` misura 0 e 1 a tutte
> e quattro le larghezze». Il numero era giusto e la deduzione no: `.slick-prev` è
> **`position: absolute`**, quindi non contribuisce all'altezza del suo contenitore — un
> wrapper alto 0 è esattamente ciò che ci si aspetta quando l'unico figlio è assoluto.
> *Misurare l'altezza di un contenitore per decidere se un figlio assoluto esiste non è una
> misura: è una tautologia.*

Trovato per strada e corretto: nella variante `md` lo `Slide` era un **FRAME** dove nelle
altre quattro è uno **SLOT** — la firma della trappola nota (clonare una variante che
contiene uno slot produce un frame). Ripristinato su `md` e su `md-wide`.

---

## 1 · Le label dei bottoni espansi

Kit a 414: `.btn-xs-expand` → `display:block; width:100%; text-align:center`, e i tre bottoni
del `btn-container` sono **390×52** impilati con passo 60.

In Figma il bottone era già `FILL` 390, ma il **`wrap` interno** era `FILL` con
`primaryAxisAlignItems: MIN`: il contenuto restava a sinistra. Corretto nel **main**, su
**48 varianti di 3 famiglie** (`button/default/on-light`, `button/text/on-white`,
`button/text/on-light`) — `MIN → CENTER`.

**Zero larghezze di componente cambiate**: quando il bottone hugga (il caso normale)
l'allineamento non ha effetto; si vede solo quando qualcuno lo stira, che è esattamente
quello che fa `.btn-xs-expand`.

Verifica sulle tre CTA di `form-01` xs: 119/119, 165/165 e — sul terzo, che ha l'icona — il
**gruppo** icona+testo centrato (icona a 95,5 da sinistra, testo a 95,5 da destra). Il kit
mette l'icona a **93,77**: 1,73 di metrica del testo, dichiarato.

---

## 6 e 7 · Il `btn-container`

**7 — la spaziatura.** Il kit usa i float: `.btn-container-flow .btn { float:left }` e
`:not(.btn-default,.btn-secondary) { float:right }`. Misurato a 768: `[secondario 109,69]
[default 248,5] … [primario 201,8 a filo destro]`. In Figma c'era un frame **`spazio`**
largo `FILL` a fare da distanziatore. Rifatto come chiede l'utente: **gruppo a sinistra +
`SPACE_BETWEEN` nel genitore**, su **9 istanze** (3 pagine × 3 bande). Geometria identica
prima e dopo (0→367, primario a 518 contro il kit 0→366,19 e 518,2): la correzione è di
**modello**, non di pixel — ed è per questo che valeva la pena farla, perché lo spaziatore
si rompe al primo cambio di contenuto.

**6 — la componentizzazione. Il contenitore esiste già, e si chiama `button-group/default`**
(`9187:14807`), la cui descrizione dice testualmente «(.btn-container del kit)»: **877
istanze**, di cui 677 sulle pagine d'esempio. Non è quindi una struttura da inventare, ma
una da **generalizzare**.

Il conto che serve alla decisione:

| lato | numero |
|---|---|
| kit: occorrenze di `btn-container` | **835 in 165 file** |
| kit: classi di allineamento | 5 (`—`, `-left`, `-center`, `-right`, `-flow`) più gli infissi di breakpoint |
| Figma: istanze di `button-group/default` | **877** |
| Figma: frame `btn-container` costruiti a mano | **192** (125 sulle pagine, 67 su Section) |
| Figma: ricette di layout diverse per quei 192 | **13** |

Le 13 ricette per 5 classi sono la misura del problema. `button-group/default` non le copre
perché **fissa due bottoni** (primario + text button) e **un solo allineamento**: niente
SLOT, niente asse `align`.

**Raccomandazione**: generalizzare `button-group/default` con uno **SLOT** per i bottoni
(contenuto di default = la coppia attuale, così le 877 istanze non si muovono) e un asse
`align = start | center | right | left | flow`, con `flow` a due slot. La spaziatura di
pagina (`mt-2`, `my-3`, …) resta **fuori** dal componente: è utility, e vale la stessa
regola già applicata ai 16px sotto l'hero.

**Non eseguita adesso, e la ragione è di metodo**: toccare 877 istanze nel mezzo del ciclo
per schermata significa spostare pagine non ancora misurate. È un atto suo, con il suo
censimento e il suo cancello. Aperta in `PIANO-SCHERMATE.md`.

> Traccia trovata di passaggio e non chiusa: **85 dei 192 frame sono centrati** (`pa=CENTER`,
> gap 4) pur portando la classe nuda `btn-container`, che nel kit eredita l'allineamento del
> contenitore. 74 di quegli 85 stanno dentro `.building-blocks/abstract-advantage`, cioè le
> pagine concept — dove il kit centra a xs e allinea a sinistra da 768. Va misurato quando
> tocca a quelle schermate, non adesso.

---

## 2 · La spaziatura dei radio

Kit (414 e 768, identico): `.form-check` è `inline-block`, **95,09** e **128,75** di
larghezza, `margin: 8 24 0 0`; il secondo parte a 28,5 dalla fine del primo — **24 di margin
+ 4,5 dello spazio del markup**. Il `.form-group` è alto 70 a xs e 60 da sm: `8` (margin-top
del `.form-check`) + `38`/`28` + `24` di padding-bottom.

In Figma i due radio erano **`FIXED` a 232** dentro un contenitore da 390: il `form-group`
usciva **488**, cioè **98px fuori dal genitore**. Corretti **16 form-group** (4 pagine × 4
bande): radio a `HUG`, gap **28,5**, padding **8 / 24**. Le etichette huggano come le
`inline-block` del kit.

Risultato: 96 e 129 contro 95,09 e 128,75 del kit; il secondo parte a 124,5 contro 123,59.

---

## 3 · Il testo troncato

Kit: `.list-file a` è un blocco largo **358** che **va a capo su tre righe** (78 = 3×24 + 3+3
di padding).

In Figma il main `box-message/rack/file` aveva `box-body` in `HUG` e il titolo in
`WIDTH_AND_HEIGHT`: il testo restava su una riga e il `box-rack`, che è `FILL` a 390, lo
tagliava. Corretto **nel main** (63 istanze): `box-body` → `FILL`, titolo → `FILL` +
`textAutoResize: HEIGHT`. La radice del main non si muove (147×62), quindi nessuna istanza
cambia ingombro esterno.

Reso su `form-privacy` xs: testo **323×72** dentro un box **390×110**, cioè il kit
(`.box-rack` 390×110).

---

## 4 · L'aspetto del checkbox — è il `border-box`, un'altra volta

L'occhio dell'utente aveva ragione, e il difetto **non era una dimensione**.

Misura, per non fidarmi dell'impressione: scatto d'elemento del kit a **scala 6**
(`tools/gate/scatta_elemento.mjs`, nuovo) contro il render Figma della variante, e confronto
del **profilo dell'angolo** riga per riga — quanti pixel logici restano vuoti a sinistra:

| riga | kit | Figma | r=4 teorico | r=5 teorico |
|---|---|---|---|---|
| 0 | 2,21 | 3,07 | 2,06 | 2,82 |
| 1 | 0,90 | 1,51 | 0,88 | 1,43 |
| 2 | 0,30 | 0,63 | 0,29 | 0,67 |
| 3 | 0,05 | 0,25 | 0,03 | 0,23 |

Il kit ha **raggio esterno 4**, Figma **5**. La causa: il nodo era **16×16 con
`strokeAlign: OUTSIDE`** — reso 18×18 (giusto), ma **lo stroke esterno somma il proprio
spessore al raggio**, e per la stessa ragione la scatola di *layout* valeva 16 dove il kit
ne occupa 18.

Corretto su **tutte e 12 le varianti** di `toggle/element/checkbox-radio`: **18×18 con
`strokeAlign: INSIDE`**, figli spostati di +1. Poi le 16 varianti di
`toggle/single/checkbox-radio`: `padding-left` **6 → 5** e gap **14 → 13**, così il testo
resta a **36** dal bordo — che è il `padding-left: 2.25rem` del label nel kit. Nessuno dei
**112** consumatori sborda.

> **Un colore, una dimensione e una posizione possono essere tutti giusti e la resa essere
> sbagliata lo stesso.** Qui erano giusti tutti e tre: 18 resi, `#0047BB`, spunta 10,5×7,75 a
> (3,25 / 4,5). A sbagliare era **quale campo portava lo spessore**, e l'unico modo di
> vederlo era il pixel dell'angolo. È la terza volta che questo file paga `OUTSIDE` contro
> `INSIDE`; la prima fu il pomello dello switch, la seconda la ricetta della superficie.

---

## 5 · Il margine sotto il separator

Kit a xs: `.main-pills.separator` ha `padding: 0 12 8 12`, `margin: 0 -12 16 -12` e
**`border-bottom: 8px #F0F0F3`**. La banda grigia è quindi l'**ultima cosa** della pillola,
a filo del fondo, e sborda ±12 per attraversare tutta la banda.

In Figma la banda a tutta larghezza c'era già (0 → 414). A non esserci nel kit erano i **16px
sotto**: la pillola porta `paddingBottom: 16` e la banda stava *dentro*, quindi finiva 16px
sopra il fondo. Risolto portando la banda **fuori dal flusso** (`layoutPositioning:
ABSOLUTE`, vincoli `STRETCH` / `MAX`, `x = −12`, larghezza = genitore + 24) e lasciando al
suo posto il frame `separator` come solo spazio (8 di padding + 8 di banda = 16).

> **Un vincolo appena impostato non si applica da solo alle istanze già esistenti.** Dopo la
> modifica del main, l'istanza teneva la `y` letterale del main (286 dentro una pillola alta
> 1278). Il vincolo `MAX` si attiva su un **ridimensionamento** del genitore, e nessuno ne
> era avvenuto. Un giro `FIXED → resize → HUG` sull'istanza lo sveglia. È la stessa classe
> della «geometria stantia» del giro di riconciliazione: *la scrittura è arrivata, il
> ricalcolo no.*

Aperto e dichiarato: a **sm, md e lg il separator in Figma non esiste affatto** (nel kit è
`border-bottom: 1px #F3F3F3` + `margin-bottom: 24`). Va costruito quando `form-privacy`
arriva nel ciclo.

---

## Che cosa resta aperto su `form-privacy`

Non è ancora una schermata del ciclo: l'altezza xs è passata da **−262 a −62** con le
correzioni di cui sopra. Il residuo noto:

- il `.form-check` del kit è **38** a xs e **28** da sm; in Figma è 28 ovunque. I 10px sono
  `4` di `margin-bottom` del label più `6` di discesa della riga inline — misurati, non
  ancora modellati;
- la casella sta a `(5, 8)` dove il kit dà `(5,0 / 7,1)`: 0,9 verticali;
- il separator a sm/md/lg (sopra);
- il padding della pillola `tone=basic`, che è la voce aperta dal 12/08 con **80 istanze**.
