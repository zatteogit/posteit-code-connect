# L'involucro «puro» che era il portatore dell'utility di pagina (02/09)

Giro di raffinamento dei componenti (direttiva utente: *«no annidamenti inutili — ad es. ci
sono spesso degli slot che hanno un padre inutile»*). Il censimento ha trovato **un solo**
caso vero in tutta la libreria: su `hero-intro`, 18 varianti, lo SLOT `Advantage` dentro un
FRAME `abstract-advantage` senza fill, senza stroke, senza padding, senza gap, senza legami,
senza morsetti e con **un solo figlio**. Predicato soddisfatto in pieno.

L'ho rimosso, e le 18 varianti sono rimaste **identiche al pixel** (altezza e larghezza).
Il gate delle 204 altezze ha detto **+168**, con **16 righe mosse**.

## Che cosa portava davvero

`.abstract-advantage` **non ha padding proprio nel kit** — è scritto in `CLAUDE.md` da
settimane — e lo spazio sopra glielo dà l'**utility di pagina**:

| utility | pagine | padding-top |
|---|---|---|
| `pt-3` | a01 a02 a03 a06 b01 b02 b03 scheda-default serv-online-{pagamenti,spedizioni} menu menu-detail | 16 costante |
| `pt-2 pt-sm-3` | a05 b04 | 8 a xs, 16 da sm |
| nessuna | a04 b05 gamma assistenza-home | 0 |
| *(la classe non c'è)* | assistenza-chiamaci | — |

Quindi il nodo era **a zero sul main** — giustamente, perché il valore è per consumatore — e
portava il padding come **override su ogni istanza**. Il mio predicato ha letto il main e ha
concluso che il nodo non serviva.

> **Un involucro puro sul MAIN può essere il portatore di un valore PER CONSUMATORE, e la
> purezza del main non dice niente sull'uso.** Il predicato che decide non è «questo nodo
> porta qualcosa?» ma «questo nodo porta qualcosa **su una qualunque delle sue istanze**?».
> Costa una riga in più — `instance.overrides` su ogni consumatore — e l'avrei avuta gratis,
> perché il censimento dei consumatori è il passo che questo progetto mette prima di ogni
> scrittura su una main.

## Il secondo danno: la property rigenerata

Cinque varianti su diciotto (`xs a-promo`, `xs b`, `sm a`, `sm a-promo`, `sm b`) hanno preso
una property SLOT **nuova** (`Advantage2` … `Advantage6`, id `18523:*`): spostare uno slot fra
genitori dentro un COMPONENT_SET **rigenera l'identità della property** se il percorso nuovo
non combacia con quello che le sorelle hanno. La prima variante processata si ri-aggancia,
le altre no.

> ⚠ **E il ripristino non ripristina.** Ricreato l'involucro, le 12 varianti che avevano
> conservato la property si sono ri-agganciate; ma **gli override d'istanza che vivevano sul
> nodo rimosso sono persi per sempre** — il nodo nuovo ha un id nuovo, e Figma non ha nulla a
> cui ri-appaiarli. Il gate dopo il ripristino era **identico** a quello dopo la rimozione.
> *Su una main con consumatori, una rimozione di nodo non ha un undo.*

## Il controllo positivo che non bastava

Avevo fatto la prova, come prescritto: main finto, istanza, contenuto autorato nello slot,
spostamento, rilettura in chiamata pulita → contenuto sopravvissuto, property intatta.
Verde, e **inutile**: la prova aveva **un solo consumatore e nessun override sul nodo che
stavo rimuovendo**, cioè non conteneva né il meccanismo che si è rotto (l'override
per-consumatore) né quello che ha rigenerato la property (più varianti sorelle).

> **Un controllo positivo prova ciò che contiene.** Se il caso reale ha N consumatori con
> override e M varianti sorelle, il controllo deve avere N>1 e M>1 — altrimenti misura una
> configurazione più semplice di quella su cui scriverai, e passa.

## Come si è riparato

Il padding è tornato al posto giusto **legato al token**, che è meglio dell'override muto che
c'era prima: `utility/spacing/3` (16) e `utility/spacing/2-sm-3` (8/16) sull'involucro di ogni
istanza, col nome del nodo che dichiara l'utility del kit e il divieto di rimuoverlo.
**39 righe su 54 sono tornate al baseline alla cifra.**

Restano **15 righe** su 6 schermate, tutte sulle bande servite dalle cinque varianti con la
property rigenerata (più `assistenza-chiamaci`, dove il contenuto ereditato dello slot si è
**riacceso**: il kit lì non ha affatto `.abstract-advantage`, quindi lo slot va spento).

## Chiusura

**Gate 204 altezze**: **tutte e quattro le parti identiche alla cifra** al baseline —
168 658,6424 · 131 318,0096 · 130 040,3335 · 129 861,4197 = **559 878,4052**. Zero stantie,
zero sbordi, zero frame troppo grandi. La base **non è stata toccata**: era già il valore del
kit, ed è contro quella che il residuo si è chiuso.

Come si sono chiuse le 15 righe:

| riga | causa | rimedio |
|---|---|---|
| `assistenza-chiamaci` ×4 | l'involucro era **spento** (il kit lì non ha la classe): era il portatore anche della *presenza* | involucro `visible: false`, contenuto riacceso |
| a01·a02·a03·b01·b02·b03 sm, serv-online-* sm | override interni persi | clone del contenuto dalla **banda gemella sana** + `breakpoint=sm` |
| a06·b01·b02 xs | idem | clone dalla banda **sm** appena riparata + `breakpoint=xs` |
| a01·b01 sm, a06 xs | il `content` del prezzo a 16/0 dove il kit dà `py-1` = **4/4** | padding misurato |
| a03·b03 sm | bottoni a 52 dove `.btn-responsive` a sm rende **36** | `responsive=true` + `paddingTop 24` = mt 16 + margin del `.btn` 8 |
| b01 sm | il **secondo bottone era spento** (il kit li impila: `.btn-container` 104) | riacceso |
| serv-online-pagamenti sm | `paddingTop` di md | 24/8, i valori di sm |

### Il residuo di `a06 — xs`: era CONTENUTO, non padding

Avevo chiuso i −4 come «residuo dichiarato», scrivendo che il padding era quello misurato e
che il `price-info` di `a06` è più basso del gemello di `a01`. **Sbagliato in tutte e due le
metà.** La sonda sul kit a 414 dà la cella `.advantage-detail-spec py-1` alta **134** con
padding `4/0/4/0` e contenuto **126** — `price-info` 24 + `mb-1` 4, `price-detail` 34 + `mb-2`
8, `previous-offer` 24, `price-subinfo` 24 + `mb-2` 8 — quindi `price-info` **è** 24, e il
padding non c'entrava.

A divergere erano i **testi**: i quattro nodi del prezzo portavano i **default del set**
(`Advantage · 7 · ,00 · Lorem ipsum dolet`) invece delle stringhe del kit, e `Info` aveva
interlinea **20** invece di 24. Copiati testo e stile di testo dalla banda **md**, che era
sana, la cella esce **134** e la pagina **2335**, il kit alla cifra.

| nodo | prima | dopo |
|---|---|---|
| `Info` | «Advantage» h20 | **«A partire da» h24** |
| `Units` | «7» h34 | **«250»** h34 |
| `Cents` | «,00» h26 | **«mila»** h26 |
| `Subinfo` | «Lorem ipsum dolet» h24 | **«fino al 31/12/2016»** h24 |

> **Una diagnosi che nomina un numero plausibile è più pericolosa di un residuo senza causa,
> perché nessuno la riapre.** «Il padding è quello misurato, `price-info` è 24 dove il gemello
> ne fa 28» è una frase con dentro tre numeri veri e una conclusione falsa: i 4px non stavano
> nella scatola, stavano nell'**interlinea di un testo che nemmeno era quello del kit**. Il
> controllo che l'ha smentita non è rileggere la nota, è **scomporre la cella contro il kit
> voce per voce** — e le quattro voci tornano solo con le stringhe giuste.

> **E il gemello sano stava nella stessa schermata.** Le bande `sm`, `md` e `lg` di `a06`
> portavano i testi del kit; solo `xs` no. *L'incoerenza fra bande della stessa pagina è il
> rilevatore che non chiede il kit* — l'avevo davanti e ho cercato la causa nella geometria.

## Tre trappole ripagate, e una nuova

- **`setProperties` che cambia una variante azzera i padding dell'istanza** — successo tre
  volte in questo giro (su `responsive`, su `layout`, su `breakpoint`). Si riscrive dopo, in
  una chiamata a parte.
- **Cambiare `layout` cambia la property SLOT** (`Bottoni Inline` → `Bottoni Stacked`) **e
  svuota lo slot**: la variante si scrive PRIMA del contenuto, mai dopo.
- ⚠ **Un `use_figma` andato in timeout aveva applicato tutto** (quinta occorrenza): il clone
  c'era. Dopo un timeout si rilegge, non si ri-esegue.
- ⚠ **Nuova: un figlio di slot invisibile non fa huggare lo slot a zero.** Su
  `assistenza-chiamaci` spegnere il contenuto lasciava lo slot a 330; a spegnersi doveva
  essere l'**involucro**. E il contrario ha chiuso `b01 — sm`: un `visible = false; visible =
  true` messo lì per sbloccare una scatola stantia ha rivelato che il secondo bottone era
  spento da prima. *Il ciclo di sblocco che accende ciò che era spento non è un no-op: leggi
  `visible` prima di scriverlo.*
