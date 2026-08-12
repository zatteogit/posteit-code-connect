# Schermata `form-01 · Form Funnel` — altezze chiuse, cancello visivo **non** superato

> **Stato: 🔄 in corso.** Altezze `+0,2 / +0,2 / +0,2 / +0,2` contro il kit
> (`2594 · 1828 · 1863 · 1875`) — il residuo di 0,2 è la parte frazionaria di due righe del
> kit (`365,19` e `245,19`). Blocchi 8×8 diversi **21,1 % a xs · 9,2 % a lg**, con **tre
> difetti visibili e nominati** che restano: sono loro a tenerla aperta, non i numeri.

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

**2 · Il piede era largo 1199 in un frame da 1334.** Un `maxWidth: 1199` (più un `minWidth`
992) sull'istanza del `Footer`, che i fratelli non hanno. Censito su tutti e 200 i frame.

> **Falso positivo evitato di nuovo, e per la stessa ragione di prima.** Il censimento
> diceva «49 frame `lg` usano la variante `breakpoint=md`». Il set del piede ha **tre bande**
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

## Da fare per chiudere

1. **Esporre l'icona del `box-advice`**, non cambiarla nel main. Il kit usa `009a-close-m`
   **dieci volte** e `003a-error-m` **otto** sulla stessa classe `icon-round-danger`: quindi
   l'icona è **contenuto di pagina**, non una regola del componente, e il modo giusto è una
   property `INSTANCE_SWAP` (o uno slot) su `box-message`, con la pagina che sceglie. Oggi il
   main la incolla dentro, e per questo tutte le pagine mostrano lo stesso glifo.
2. ~~Rimettere i due intervalli in grassetto nel testo.~~ **Fatto**: 8 nodi (`form-01` e
   `vol-01`, quattro bande ciascuna), altezze invariate.
3. **La cella del bottone non è una frazione di griglia.** Con `txt` sbloccato la colonna di
   testo misura 691 a lg dove il kit dà 642 (contenuto 618): la differenza è che nel kit il
   bottone occupa una cella `col-md-3` larga **214**, mentre in Figma hugga a **143**. Il testo
   va a capo una parola più tardi. Serve una cella per il bottone che valga 4/12 a sm e 3/12 da
   md — e Figma non ha le percentuali, quindi la scelta è fra `layoutGrow` proporzionale (da
   provare: 3 contro 1) e una banda `md` in più sul set.
4. **Leggere le regioni a xs, sm e md**: finora è stata letta solo `lg`. A xs il diff è 21,1 %,
   il più alto delle tre schermate lavorate.

## Residui già nominati, che non tengono aperta la schermata

- **`−1,19` al breakpoint md** su tutte e quattro le pagine della sezione Form: nel kit la riga
  del breadcrumb misura **34,19 a md** e **33 a lg** con lo stesso markup, lo stesso contenuto e
  lo stesso corpo (14/24). È una metrica di line-box inline a 1024, non una regola: Figma rende
  33 a tutte e due, ed è il numero dichiarato.
- **A 414 lo scatto del kit è largo 420**: la pagina scorre di 6px in orizzontale. Da capire su
  quale elemento — probabilmente un difetto del kit.
