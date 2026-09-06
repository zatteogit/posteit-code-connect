# I quattro commenti del 04/09, lavorati (05/09)

Quattro radici aperte senza nessuna risposta, tutte del 04/09. **Cancello identico riga per
riga al baseline dopo ognuno dei quattro** — impronte `3722701944 · 3799039282 · 3548158092 ·
3036692565`, somme `167 650,6424 · 130 525,0096 · 129 174,3335 · 128 995,4197` =
**556 345,4052**, 200 frame, zero stantie, zero sbordi. Nessuno dei quattro muove un pixel
delle pagine di esempio: è la classe che le tre misure del ciclo non vedono.

⚠ La **risoluzione** non passa dalla REST (nessun endpoint: `POST/PUT/PATCH` su
`/comments/:id/resolve` rispondono 404, `resolved_at` è in sola lettura). La spunta la mette
una persona nell'interfaccia, quindi **la risposta è il verbale**.

---

## 1. «creiamo il cartiglio per queste animazioni» — `.ripple` (1914009593)

`block — ATOM · .ripple` creato sulla sezione `Buttons` di Action, clonando
`block — ATOM · .slider-item-label-container` da Input e travasandoci il COMPONENT.

**Il tier lo decide il predicato del progetto — «lo usa l'utente?» — non la somiglianza.**
Il ripple non si compone in pagina: vive dentro il bottone e ce lo inietta il JS al `mouseup`
(`poste-it.js:559-583`), quindi è un **atomo**, e il punto in testa al nome lo tiene fuori
dalla pubblicazione.

⚠ La sezione `Buttons` era `layoutSizingVertical: FIXED`: il blocco nuovo ci sbordava di 156.
Portata a `HUG` (4922 → 5118) — *il gate d'igiene è la riga dopo ogni scrittura che cambia
un'altezza, non una cosa di fine giro.*

---

## 2. «perché sotto singoli non c'è nulla?» — blocco Uploads (1914224296)

Mancava davvero: la colonna `.input-upload` del blocco `DOC · upload documenti` (Input,
`8857:91250`) era un guscio vuoto.

Misure dal DOM (`pages/ui-elements-form.shtml`, `.input-upload`, quattro larghezze) —
da non ri-derivare: `.form-group` **64** (label 24 + input 40); input **40**, 16/22,857,
`border-bottom 1px #909194`, padding 0/8; addon **46×40** con svg 24×24; bottone
`.btn-xs.btn-primary` **85,8×36**, 14/30 semibold, padding 2/20; `ul.list-file` due voci.
Da 1024 la riga è **92** con il campo a **dy 28** dalla sua cima e il bottone a **dy 16**
(il `mt-sm-3` del `.btn`).

Costruito con `text-field` + `button-solid` + `list-file-item` e i due nomi di file del kit.

> **Una property dichiarata che nessun nodo referenzia — ottava occorrenza.**
> `list-file-item` esponeva `Text` e nessuna delle tre varianti la citava nei
> `componentPropertyReferences`: il pannello mostrava il valore giusto e chi lo impostava non
> vedeva cambiare niente. Cablata su tutte e tre.

---

## 3. «fix posizione frecce (anche su altri breakpoint)» (1914215573)

Pin sul `.carousel-arrows` del blocco Notizie di `home — lg`. Misurato il kit dal DOM
(`scratchpad/sonda-frecce-dots.mjs`, `home` a 414·768·1024·1334, più `brand`, `conti`,
`carte`, `myposte-index` con `scratchpad/__tmp-frecce-consumatori.mjs`).

**Fatto del kit da non ri-derivare.** La coppia `.slick-prev + .slick-next` è **80×36**
(36 + 8 + 36) e il suo bordo destro sta a **24px dal bordo destro della `.row`** — che è la
scatola del `.container`, perché `.row` ha `margin: 0 -12`. Vale su **43 caroselli resi su
43** (5 pagine × 4 larghezze). `campaign-alfa` è un'altra famiglia: 17 a xs, 25 da sm.
Verticalmente `top: -43px` + `translateY(-18)`, e **−53 da 1200** (`core.css:14459`).

Tradotto nei due genitori che Figma usa: **24** quando il genitore è il `slick-scroll`
(la scatola del container) e **12** quando è la `col-xs-12` (il contenuto).

| difetto | dove | Δ |
|---|---|---|
| offset destro 36 invece di 24 | `carousel-services`, tutte e tre le varianti | −12 su 5 consumatori |
| `frecce` ancorato a un x fisso 651 nella colonna | Notizie, md e lg | −197 e −397 |
| `paddingTop: 10` spurio | Notizie, md | +10 in verticale |
| `frecce` 29px più in basso | `content-main`, xs e sm | +29 |

> **Lo stesso `paddingTop: 10` è la correzione in un posto e il difetto nell'altro.**
> `carousel-services` ha **una** variante `md-lg` e il kit dà `top −43` a md e `−53` a lg:
> siccome `relative-transform` non è sovrascrivibile su un'istanza, il padding è l'unica leva
> che resta, e infatti là il figlio esce a −37 a md e −47 a lg, cioè il kit. Sul `frecce` di
> Notizie, che ha un nodo per banda, lo stesso padding non compensa niente e sposta il figlio
> di 10. *Prima di togliere un valore che sembra spurio, chiedi che cosa stia compensando.*

> ⚠ **Il contenuto autorato di uno SLOT si scrive per id NUDO, non per il percorso `I…;…`.**
> Lo stesso nodo raggiunto camminando dalla page rifiuta `x` con *«cannot be overridden in an
> instance: relative-transform»*, e accettato da `getNodeByIdAsync('14990:117974')` si scrive
> senza storie. È la stessa distinzione già pagata su `layoutMode`/`minWidth`: **non è il tipo
> di nodo, è chi lo possiede** — qui vista dal lato di *come lo indirizzi*.

> ⚠ **E le coordinate ASSOLUTE lette per id nudo sono quelle dell'albero staccato dello
> slot, non quelle in pagina.** Il `container` radice ha `parent === null` e la sua origine è
> arbitraria: `col-xs-12` risultava a `y = −80`. Un'aritmetica `nuovaY = y + (kit − assoluta)`
> costruita su quella lettura sbaglia due volte di fila. La `y` **relativa** invece coincide
> nelle due rappresentazioni, ed è quella che si scrive.

Dopo: coppia di frecce a **delta 0 su tutte e dieci le occorrenze**, quattro bande.

---

## 4. «fix posizione dots» (1914216864)

Stesso blocco, stessa banda. Dei **dodici** `slick-dots` delle quattro bande di `home` ne
era sbagliato **uno**: quello del blocco Notizie a lg, largo **743** — cioè il valore di xs
(`tech/grid/width/content/col-12` a quel modo) — dentro una riga da 1140. Centro a
**468,5** dove il kit dà **667**. Portato alla larghezza della riga.

Gli altri undici erano già al centro del kit, e l'invariante verticale già scritto qui
(«il fondo dei puntini sta 16 sopra il fondo della riga, e sbordano di 8») regge su tutti.

**E l'hero.** `.atoms/carousel-b` è `ABSOLUTE` ancorato in basso dentro le varianti di
`hero-homepage`: nel kit i puntini stanno **5px sopra il fondo del contenuto** dell'hero a
tutte e quattro le bande, e la scatola Figma ne include **16** di margine ripiegato
(`Component:abstract/hero/margin-bottom`), quindi l'offset atteso è **21**. sm, md e lg lo
hanno; **xs stava a 19**. Corretto sulla variante, quindi vale anche per `landing`,
`premium` e `milano-cortina`.

> **Un difetto di sola larghezza non muove nessuna altezza, ed è per questo che era
> sopravvissuto.** Le 200 altezze, le fasce e il diff a blocchi sono ciechi per costruzione a
> un elemento assoluto centrato male: il gate identico alla cifra prima e dopo è insieme la
> prova che la correzione è arrivata e che era quella giusta.
