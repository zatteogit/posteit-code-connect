# Schermata `form-01 · Form Funnel` — ✅ chiusa

> **Stato: ✅.** Altezze `+0,2` alle quattro bande contro il kit
> (`2594 · 1828 · 1863 · 1875`) — il residuo di 0,2 è la parte frazionaria di due righe del
> kit (`365,19` e `245,19`). Blocchi 8×8 diversi **21,1 → 16,3 · 13,6 → 12,5 · — → 8,9 ·
> 9,2 → 8,0 %**. Regioni lette una per una alle quattro bande: tutte testo, il marchio (un
> vettore remoto) e una **differenza di sillabazione** su `col-md-9`, che è il motore di
> testo, non la geometria — il contenitore misura ora `276 · 606 · 826 · 832`, cioè
> `.box-heading` del kit **al pixel**.

Quarta schermata del ciclo. Condivide la struttura con `form-02` (chiusa), e la prima cosa
fatta è stata cercare **se i difetti di quella si ripetono qui**.

## Le sette correzioni, tutte dal CSS

| | difetto | ancora nel kit | dove |
|---|---|---|---|
| 1 | `mt-sm-5` valeva 32 anche a xs | il margine parte **da sm** | censiti i 200 frame: **2** sbagliati (`form-01`, `form-privacy`) |
| 2 | pillole a xs su `tone=default` | `.main-pills-xs-basic`, `core.css:13360` | censite le 20 istanze della classe: **4** su `tone=default` |
| 3 | `h2.area-heading` senza il suo `margin-top: 24` a xs | `mt-sm-0` lo azzera da sm | censo su 200 bande: **2** nodi |
| 4 | il `p` senza `margin-bottom: 8` | vale a tutte le bande | censo su 200 bande: **4** nodi |
| 5 | `btn-container` senza `margin-bottom: 8` a xs | 0 da sm | 1 nodo |
| 6 | blocco 1 con `padding-bottom` 32 a sm | il kit dà 40 | 1 nodo |
| 7 | colonna dell'abstract con `padding-top` **25** | l'`h1` ha `margin-top: 24` da md | 4 pagine della sezione Form |

**Il `separator` è diventato un booleano di componente** (definizione di fatto, punto 4). Nel
kit è una classe su 5 elementi (`.main-pills-basic.separator`, `.main-pills-xs-basic.separator`,
`core.css:6677-6686`) che a xs aggiunge `border-bottom: 8px #F0F0F3` e `padding-bottom: 8`,
con la banda che sborda di 12 per lato fino ai bordi del container. In Figma non esisteva.

I due portatori numerici **c'erano già** — `component/divider/separator/border-width` e
`.../padding-bottom`, entrambi 8 — e mancava solo il colore: creato
**`color/display/border/separator`** (alias di `color/neutral/95`), che *non* è
`color/display/surface/grey`: stesso valore, ruolo diverso. Il booleano `separator` sta sul
set `main-pills` e il nodo che governa vive **solo sulla variante `tone=basic, breakpoint=xs`**,
perché da sm la classe del kit è inerte — la proprietà resta esposta e non fa niente, esattamente
come nel CSS.

> **Prima si guarda cosa c'è.** Dei tre portatori che servivano, due esistevano da mesi con la
> descrizione giusta. Cercare `divider|separator` fra le variabili è costata una chiamata e ha
> evitato di crearne due doppie.

## La compensazione che ha nascosto tutto

Prima delle correzioni, `form-01 — xs` misurava **+4** contro il kit: sembrava quasi chiusa.
Dopo aver tolto due cose che il CSS dichiara — il margine `mt-sm-5` e i bordi delle pillole
basic — è andata a **−80**.

Il +4 era la somma di `+32` (margine di troppo), `+4` (due bordi di troppo), `+50` (testo che
andava a capo perché il contenuto era 32px più stretto) e `−80` di contenuto mancante.

> **Un delta piccolo non è una schermata quasi giusta: è una schermata di cui non sai niente.**
> Il controllo che separa le cause è il confronto **blocco per blocco**, e dentro il blocco il
> confronto **nodo per nodo**. Il totale di pagina non discrimina mai.

E la stessa cosa in piccolo sulla correzione 7: portare il `padding-top` da 25 a 24 — che è il
valore che il CSS dichiara — ha spostato `form-02 md` da **0** a **−1**, perché lì il +1
compensava il **−1,19** del breadcrumb. Il 25 resta sbagliato; il −1,19 è ora nominato (v. sotto).

## I tre difetti che tengono aperta la schermata

Tutti e tre sul **`box-advice`** (`box-message/default/medium`), letti sull'affiancamento a
scala 1 a lg:

1. **L'icona è quella sbagliata.** Il kit usa `009a-close-m` (una ✕); Figma istanzia
   `dettaglio/003b-error-m` (un `!` nel cerchio). Tutte e due sono istanze di main **remoti**,
   quindi è una scelta sbagliata, non un buco di library: si scambia con l'icona giusta.
2. **Il testo ha perso i corsivi in grassetto.** Il kit scrive
   `<strong>Messaggio breve</strong>, con bottone, utilizzando <strong>col-xs-12, col-sm-8,
   col-md-9</strong> in questa porzione.`; in Figma è **un unico segmento Regular** di 91
   caratteri.
3. **La colonna di testo è larga 397 dove il kit dà 618** (a lg). La classe è
   `col-xs-12 col-sm-8 col-md-9`, cioè la colonna **si allarga da md** — e il set
   `box-message/default/medium` ha **solo due bande, `xs` e `sm`**. Manca la banda `md+`.

> **Attenzione al falso positivo che ho quasi scritto.** Il primo censimento diceva «6 istanze
> usano la variante `breakpoint=sm` su frame md e lg»: sembrava un difetto, ed è la **cascata**.
> Con due bande sole, `sm` *è* «sm e oltre», e confrontare le etichette invece dei **tagli**
> produce sei accuse false. Il difetto vero è un altro: quel taglio non basta, perché il kit
> cambia proporzione a md.

## Passo 5, giro del 12/08 — quattro difetti chiusi a lg (9,15 % → 8,72 %)

**1 · `txt` aveva un `maxWidth: 397` inventato.** La colonna di testo del `box-advice` è
`FILL grow=1` e restava larga 397 dentro un genitore di 608 · 828 · 834. Non era una
larghezza congelata: era un **tetto** sul main, `maxWidth` 397 sulle varianti `sm` e 607 su
quelle `xs`, senza nessuna ancora nel kit (lì la colonna è una frazione di griglia,
`col-sm-8 col-md-9`, senza tetto). Tolto su **10 varianti**; poi le 6 istanze hanno avuto
bisogno del giro `FIXED → resize → FILL`, e ora misurano 465 · 685 · 691.

> **Il giro che sblocca una larghezza congelata viene TOSATO dal tetto.** Avevo provato il
> `FIXED → resize → FILL` mentre `maxWidth` era ancora 397: la `resize` a 691 veniva
> ricondotta a 397 e il risultato era indistinguibile da un no-op. Prima si toglie il tetto,
> poi si sblocca. *Quando una scrittura non attecchisce, cerca il vincolo prima di cercare
> il bug.*

**2 · Il footer era largo 1199 in un frame da 1334.** Un `maxWidth: 1199` (più un `minWidth`
992) sull'istanza del `Footer`, che i fratelli non hanno. Censito su tutti e 200 i frame.

> **Falso positivo evitato di nuovo, e per la stessa ragione di prima.** Il censimento
> diceva «49 frame `lg` usano la variante `breakpoint=md`». Il set del footer ha **tre bande**
> — `xs · sm · md` — quindi `md` *è* «md e oltre»: è la cascata, non un difetto. Il difetto
> vero era **uno solo**, ed era un tetto d'istanza.

**3 · «Guarda come fare» aveva perso lo stile link.** Nel kit è un `<a>` dentro il
paragrafo: blu e sottolineato. In Figma era un unico segmento nero. Rimesso con
`setRangeFills` su una vernice **ri-legata** a `color/interaction/default/label/enabled` — il
token il cui ruolo è «elemento interattivo: bottoni, link, controlli» — più
`setRangeTextDecoration`.

**4 · L'icona.** Scambiata con `009a-close-m` su 8 nodi (`form-01` e `vol-01`, quattro bande),
verificando che il main sia **remoto**. La voce di modello è scritta sul set: l'icona è
contenuto e vorrebbe una property `INSTANCE_SWAP`, ma una property di set ha **un solo
default**, quindi legarla farebbe perdere la corrispondenza stato→icona che oggi tiene
coerenti i 12 consumatori. Va prezzata prima di farla.

## Il `box-advice`, chiuso in tre passaggi (12/08, secondo giro)

**La ricetta della superficie.** Il bordo stava sul `wrap` con `strokeAlign: OUTSIDE` e
`strokesIncludedInLayout: false`, e un `paddingTop: 2` sulla radice lo emulava. Contenuto
**2px più largo** del kit, e il testo andava a capo un pezzo di parola più tardi. Messa la
ricetta (`INSIDE` + incluso) e tolto il padding-2: il contenuto è ora `276 · 606 · 826 · 832`,
cioè `.box-heading` del kit alle quattro bande, e la scatola torna a `174 / 98`.

**La cella del bottone.** Nel kit il bottone occupa `col-sm-4 col-md-3`, non hugga. Aggiunta
una cella `col (col-sm-4 col-md-3)` e la proporzione fatta con **`layoutGrow`**, che in Figma
divide esattamente: 384/128 su 512, cioè 75/25.

**La banda `md` che mancava al set.** Il kit cambia frazione a md (`8/4` a sm, `9/3` da md) e
il set aveva due bande sole. Aggiunte 4 varianti `breakpoint=md` e riportata `sm` alla **sua**
proporzione. Le 6 istanze md/lg spostate sulla banda nuova.

> **Una sola proporzione per tre bande non è un'approssimazione, è una scelta fra due errori.**
> Con `3:1` il testo era +60 a sm e +7,5 a md/lg; con `2:1` +9 a sm e −61 a md/lg. Nessuno dei
> due è il kit, e il numero che lo dice è la differenza fra i **tagli**: xs|sm contro
> xs|sm|md+.

> **Il selettore `name === 'wrap'` ha preso anche i bottoni.** La ricetta della superficie è
> finita su 12 `wrap` di `button/*` annidati dentro il box, che hanno la loro. Ripristinati
> distinguendoli dal **padding**: 24/56 è il box, 2/20 è il bottone. *Quando due famiglie
> chiamano un nodo allo stesso modo, il discriminante è una misura, non il nome.*

## Da fare per chiudere

1. **Esporre l'icona del `box-advice`**, non cambiarla nel main. Il kit usa `009a-close-m`
   **dieci volte** e `003a-error-m` **otto** sulla stessa classe `icon-round-danger`: quindi
   l'icona è **contenuto di pagina**, non una regola del componente, e il modo giusto è una
   property `INSTANCE_SWAP` (o uno slot) su `box-message`, con la pagina che sceglie. Oggi il
   main la incolla dentro, e per questo tutte le pagine mostrano lo stesso glifo.
2. ~~Rimettere i due intervalli in grassetto nel testo.~~ **Fatto**: 8 nodi (`form-01` e
   `vol-01`, quattro bande ciascuna), altezze invariate.
3. ~~**La cella del bottone non è una frazione di griglia.**~~ **Fatto**, v. sopra. Testo originale: Con `txt` sbloccato la colonna di
   testo misura 691 a lg dove il kit dà 642 (contenuto 618): la differenza è che nel kit il
   bottone occupa una cella `col-md-3` larga **214**, mentre in Figma hugga a **143**. Il testo
   va a capo una parola più tardi. Serve una cella per il bottone che valga 4/12 a sm e 3/12 da
   md — e Figma non ha le percentuali, quindi la scelta è fra `layoutGrow` proporzionale (da
   provare: 3 contro 1) e una banda `md` in più sul set.
4. ~~Leggere le regioni a xs, sm e md.~~ **Fatto**: lette alle quattro bande. Tutte le regioni
   superstiti sono testo, il marchio (vettore remoto), o la sillabazione di `col-md-9`.

## Residui già nominati, che non tengono aperta la schermata

- **`−1,19` al breakpoint md** su tutte e quattro le pagine della sezione Form: nel kit la riga
  del breadcrumb misura **34,19 a md** e **33 a lg** con lo stesso markup, lo stesso contenuto e
  lo stesso corpo (14/24). È una metrica di line-box inline a 1024, non una regola: Figma rende
  33 a tutte e due, ed è il numero dichiarato.
- **A 414 lo scatto del kit è largo 420**: la pagina scorre di 6px in orizzontale. Da capire su
  quale elemento — probabilmente un difetto del kit.

---

## Il cancello visivo di `form-01`, eseguito (28/08) — tre difetti, zero pixel

`form-01` era a **Σ 0** dai numeri e stava fra le riaperte perché il cancello visivo non era
mai stato eseguito. Eseguito alle quattro bande: blocchi 8×8
**15,87 / 12,05 / 8,56 / 6,95 % → 12,37 / 9,25 / 6,13 / 5,42 %**, con le **200 altezze
identiche alla cifra** dopo ognuno dei tre interventi (167 922,6424 · 130 124,0096 ·
129 016,3335 · 128 527,4197 = **555 590,4052**, `ok: true`, zero stantie, zero sbordi, e le
quattro righe di `form-01` uguali al baseline: 2594,2 · 1828,2 · 1863,2 · 1875,2).

**Passo 0**: dei 56 thread aperti sul file, **soltanto due sono ancorati a «Pagine di
esempio»** — e sono i due del 27/08 già lavorati in questa sessione. Gli altri 54 puntano a
nodi delle page di libreria o a nodi che non risolvono più.

### 1. Il campo in errore aveva un'icona in coda che il kit non ha

`forms-vol-example-01.html:18-25`: il `.form-group.form-group-abs.has-error` porta l'icona
**dentro la label** (l'`<img> input-state-error.svg` prima del testo «Errore - Cognome») e
**niente in coda all'input**. In Figma `has-trailing-icon` era `true` su tutte e quattro le
bande, e disegnava `062a-my-location-m` — che è il **default della property `Icon Type`**.
Spento: scatola **92 invariata** su tutte e quattro.

### 2. Il campo Telefono aveva la label dentro invece che sopra

Il kit ha **due** pattern di campo, e questo li usa tutti e due nella stessa pagina:

| markup | resa | variante Figma |
|---|---|---|
| `form-group form-group-abs` + `label.control-label` | label flottante, a riposo **dentro** il campo | `content=none` |
| `form-group form-group-abs` + `label.control-label.**stable**` | label **sopra**, il campo resta libero | `content=placeholder` |

Il Telefono è il secondo (`forms-vol-example-01.html`, `<label for="1005" class="control-label
stable">`) e in più ha un `.input-group-addon` con **+39**. In Figma era `content=none`, quindi
rendeva **«+39  Telefono»** sulla stessa riga dentro il campo. Portato a `content=placeholder`
col `placeholder` **vuoto** — che è ciò che il kit ha (`value=""`, `placeholder=""`): la label
torna sopra e nel campo resta il solo addon. Scatola **112 invariata** su tutte e quattro.

> **`label-container` è `FIXED 28`, quindi accendere o spegnere la label non muove niente** —
> la nota del 19/08, ed è la ragione per cui il difetto è sopravvissuto a ogni cancello
> numerico. E `setProperties` va scritto **una property per chiamata**: la variante prima, il
> placeholder dopo, altrimenti il cambio di variante azzera le property di testo.

### 3. I due padding del wrapper della lista consigli erano SCAMBIATI

Il difetto che valeva il grosso del diff. La `ul.list-icon` del kit ha
`margin: 8px 0 16px`; in Figma il wrapper `row > col-sm-12 (box-editable-area)` — che è il
portatore convenzionale di quei margini, perché non dipinge — aveva **`paddingTop: 16` e
`paddingBottom: 8`**.

> **Due errori che si annullano, e la firma è che il totale torna.** `16 + 8` e `8 + 16`
> fanno 24 in entrambi i casi: l'altezza della pagina era esatta al pixel e il wrapper aveva
> l'altezza giusta — **il blocco intero stava 8px più in basso**. Nessuna misura di altezza
> poteva vederlo.

> **Lo strumento che l'ha nominato è lo scostamento, non l'occhio.** Le tre regioni più calde
> a xs minimizzavano tutte a `dy=+4` **col raggio della ricerca esaurito**: allargando a 14 il
> minimo è **`dy=+8` esatto su tutte e tre**, con diff che crolla da 25÷31 a 6,7÷8,9. Poi una
> scansione della `y` lungo la pagina ha dato il perimetro della banda spostata — allineata
> fino a 1670, spostata di 8 da 1680, riallineata da 2080 — cioè esattamente la lista, e il
> `btn-container` sotto già al posto giusto (2093,2 su tutti e due i lati).

Dopo: **`dy=0` su tutte e quattro le bande** in ogni sonda lungo la pagina, e xs da 15,87 a
12,37 %.

### Guardie di forma

Kit: **1 `<img>` e 3 blocchi `main > .content` costanti** alle quattro bande. Figma: **0
immagini e 5 blocchi costanti**. Le due popolazioni non sono confrontabili in assoluto (la
sola immagine del kit è il marchio «Crescere sostenibili» del footer, che in Figma è il
rettangolo grigio **deliberato**); a contare è che nessuno dei due varii, e nessuno dei due
varia.

### Residui dichiarati

Il diff residuo è antialiasing su una pagina stretta e densa di testo: tutte le regioni in
testa minimizzano a `dx/dy` fra −1 e +1 con diff 6÷13, tranne quella del marchio del footer,
dove nessuno scostamento aiuta — ed è il grigio deliberato.
