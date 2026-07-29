# Proposta — separare la collection che ha i modi

Documento di decisione per **UI Library - Poste.it** (`h5vaYJomRGgEPKXR1LsfYu`).
Complementare a [`MEDIAZIONE-FIGMA.md`](MEDIAZIONE-FIGMA.md), di cui corregge la
raccomandazione sul modo `dark`.

> **Stato: passi 0, 1, 2, 3 e 4 eseguiti.** Vedi [Cosa è già stato fatto](#cosa-è-già-stato-fatto)
> in fondo. Due passi hanno corretto il piano strada facendo: il 3 ha mostrato che servivano
> **otto** token e non sei, e il 2 che il fondo opaco sui contenitori — la parte con un costo
> visivo — **non serviva affatto**. Resta il passo 5, e il ritiro dei componenti `on-dark`,
> che è l'unica parte distruttiva.

## Il criterio, corretto

`MEDIAZIONE-FIGMA.md` proponeva di separare `Theme` **per tipo**: i 41 numeri da una parte,
i 105 colori dall'altra. È un taglio sbagliato.

Il taglio giusto è **per comportamento**: cosa cambia col tema e cosa no. Ne discendono due
cose che il taglio per tipo non dà.

**La prima è pratica.** In Figma la tendina per cambiare modo compare su un nodo solo se
quel nodo consuma **direttamente** variabili di una collection multi-modo — non basta
arrivarci per alias. Se la collection col modo resta piccola, la tendina appare **solo dove
serve** — su un bottone, su una card, su una sezione — invece che su qualunque cosa abbia un
padding. (Aveva una conseguenza da gestire — i contenitori non consumavano nulla — risolta
al passo 2 senza il fondo opaco che si temeva.)

**La seconda è che il grosso non sono i numeri.** Anche la maggior parte dei 105 colori non
cambia col tema: i colori di feedback, la rampa neutra, i colori delle illustrazioni, i
bordi di tabella. Separare solo i numeri lascerebbe una collection multi-modo da ~105
variabili, di cui una novantina con lo stesso valore nei due modi. Cioè lo stesso problema
di prima, in scala ridotta.

## Quali colori cambiano davvero: ricavato, non deciso

La libreria ha già la risposta scritta dentro, in due posti.

**Nei componenti che oggi fanno il tema a mano.** `Card/trendy/stretch` ha una property
`theme` con valori `light` e `dark`. Confrontando i token legati nelle due varianti:

| Solo in `light` | Solo in `dark` |
|---|---|
| `interaction/default/background/enabled` | `display/surface/default` |
| `interaction/default/border/enabled` | `interaction/default/border/inverted` |
| `text/default` | `interaction/default/label/inverted`, `neutral/0` |

**Nelle coppie di bottoni `on-light` / `on-dark`.** Stessa variante, stesso layer, token
diverso — e lo schema è identico:

| chiaro | scuro |
|---|---|
| `interaction/default/label/enabled` | `interaction/default/label/inverted` |
| `interaction/default/icon/enabled` | `interaction/default/icon/inverted` |
| `interaction/default/border/enabled` | `interaction/default/border/inverted` |
| `interaction/default/background/enabled` | `interaction/default/background/inverted` |

**I nomi dei token codificano già l'asse del contesto.** `/enabled` vuol dire "su chiaro",
`/inverted` "su scuro", `/on-brand` "su fondo brand". Oggi il contesto si sceglie
**prendendo un token diverso**; con un modo si sceglierebbe **cambiando modo**. È la stessa
informazione, spostata da dove costa a dove non costa.

## Il perimetro, con i numeri

Conteggio dei binding di colore su tutte e sei le page di libreria:

| Ruolo | chiaro | n. | scuro | n. | totale |
|---|---|---|---|---|---|
| testo | `text/default` | 1338 | `text/inverted` | 184 | **1522** |
| icona | `interaction/default/icon/enabled` | 590 | `…/icon/inverted` | 500 | **1090** |
| bordo | `interaction/default/border/enabled` | 314 | `…/border/inverted` | 90 | **404** |
| sfondo | `interaction/default/background/enabled` | 267 | `…/background/inverted` | 21 | **288** |
| etichetta | `interaction/default/label/enabled` | 27 | `…/label/inverted` | 43 | **70** |
| superficie | `display/surface/default` | 405 | — | — | **405** |

**Dodici variabili, circa 3.800 binding.** Collassate in una collection a due modi
diventano **sei variabili**.

Il resto di `Theme` — le altre ~93 colori e i 41 numeri — resta in una collection senza
modi, e nessun componente che consuma solo quelle mostra la tendina.

### Una variabile da NON portare nella collection col tema

`semantic/color/neutral/0` ha **1712 binding**, il numero più alto di tutti, e a prima
vista sembra il nero di sfondo del tema scuro. Non lo è: circa 1500 di quei binding stanno
**dentro le illustrazioni** della page Display, insieme ai token `🎨 Illu_*`. È il nero dei
disegni, e in un tema scuro deve restare nero.

Il nero di `Card/trendy` in scuro va quindi legato a `display/surface/default`, lasciando
che sia il modo a renderlo nero — non a `neutral/0`. È esattamente il tipo di errore che il
taglio per tipo non avrebbe intercettato.

## L'allineamento col codice, che qui viene gratis

Nel DLS il tema è un **contesto di sezione**: `.mode-light` / `.mode-dark` stanno sul
contenitore, mai sul bottone (`_base-element.scss` 2684-2760). Un modo di collection
applicato per sottoalbero è la stessa identica forma: si imposta su un nodo e scende ai
figli.

Oggi invece Figma esprime il contesto **duplicando i componenti** — `button/default/on-light`
e `on-dark` producono markup identico. Con il modo, quei quattro bottoni collassano in uno,
e collassano *nello stesso posto* in cui il CSS mette già la scelta.

Vale la pena dire il costo nascosto di come funziona oggi: `on-light` e `on-dark` hanno **id
di property diversi** per le stesse property (`Has Icon#9214:0` contro `Has Icon#143:277`).
Chi scambia un bottone con l'altro perde tutti gli override.

E il caso che dimostra perché serve **per sottoalbero** e non per file: `Card/trendy`
scuro è un'isola scura dentro una pagina chiara. Un modo per file non saprebbe
rappresentarla; un modo per nodo sì — ed è lo stesso motivo per cui nel CSS `.mode-dark` sta
sulla sezione.

## I trade-off, detti per intero

**1. Cambia il metodo di lavoro, non solo i token.** Oggi per fare un'etichetta bianca su
fondo scuro si sceglie il token `label/inverted`. Domani si imposta il modo `dark` sul
contenitore e si usa `label`. È più corretto — e soprattutto rende impossibile
l'incoerenza di un'etichetta `inverted` su fondo chiaro — ma è un'abitudine da cambiare, e
va spiegata.

**2. Circa 3.800 binding da rifare.** Non è un'operazione meccanica: `interaction/*` e
`text/*` non sono in corrispondenza uno-a-uno, e almeno i casi di `Card/trendy` vanno
guardati a mano. Va fatto per gruppi, verificando a schermo.

**3. `on-brand` è asimmetrico.** Esiste come `background/on-brand` e `border/on-brand`, non
per `label` e `icon`, ed è usato appena **6 volte**. Due strade: farne un terzo modo
(`light` / `dark` / `on-brand`), coerente col fatto che nel CSS anche il fondo brand è un
contesto di sezione; oppure lasciarlo fuori, visto quanto è poco usato. **Consiglio: terzo
modo**, perché altrimenti resta una terza convenzione accanto a due modi, cioè il problema
di oggi in piccolo.

**4. `text/*` e `label/*` sono lo stesso ruolo.** `text/default` è usato 1338 volte,
`label/enabled` 27, quasi solo sulla page Action: sono entrambi "il primo piano sulla
superficie corrente". La separazione è un'occasione per unificarli, ma aggiunge churn e si
può rimandare.

**5. Restano due schemi di nome che convivono.** Nella libreria compaiono anche
`color/primary/90` e `color/interactive/background/light`, che non seguono la convenzione
`semantic/color/…`: vengono da un'altra libreria. Da chiarire prima di consolidare, perché
un token di tema che arriva da fuori non lo governa questa collection.

## `Semantic` farà da alias a `Theme`? No

La domanda decide la struttura, e il file ha già la risposta: **gli alias vanno sempre da
più modi verso meno modi.**

| Da | A | n. |
|---|---|---|
| `Breakpoint` (4 modi) | `Theme` (1) | **290** |
| `Breakpoint` (4 modi) | `Typography Variant` (2) | 23 |
| `Breakpoint` (4 modi) | `Primitives` (1) | 226 |
| `Theme` (1 modo) | `Primitives` (1) | 143 |
| `Typography Variant` (2 modi) | `Primitives` (1) | 22 |

**Zero** variabili senza modi puntano a variabili con i modi. L'invariante è già rispettata,
e va tenuta, per tre ragioni.

**Invertirla creerebbe un difetto invisibile.** Una variabile in una collection senza modi
che fa da alias a una con i modi cambia valore col modo del nodo che la consuma, pur
dichiarando di non dipendere dal tema. È la stessa famiglia del modo `lg` pendente:
comportamento che non si vede dove lo si cerca.

**`Theme` e `Semantic` non sono due livelli, sono due fratelli.** Sono entrambe semantiche,
divise per asse di variazione e non per altezza. Tutte e due fanno da alias a `Primitives`.

**La regola generale, che la libreria già applica al responsive:**

> Una variabile vive nella collection dell'**asse lungo cui varia**. Se varia lungo due
> assi, vive in quella con più modi e fa da alias all'altra.

`component/card/*`, `component/list/*`, `component/header/*` non stanno infatti in `Theme`:
stanno in `Breakpoint`, perché variano col breakpoint, **e da lì fanno da alias a `Theme`
per il colore**. Sono le 290 relazioni contate sopra.

Conseguenza sulla migrazione: quelle 290 sono il meccanismo con cui i token di componente
ereditano la variazione di tema. Dopo la separazione vanno ripuntate una per una alla
collection giusta; quelle che atterrano sui dodici token del tema diventano tema-dipendenti,
che è l'esito voluto.

### La tendina appare solo col consumo diretto — e questo ha una conseguenza

Confermato: la tendina del modo compare solo dove il consumo della collection è **diretto**,
non attraverso un alias. È l'esito che si voleva — la tendina resta dove serve — ma ne
discende un problema da risolvere prima, non dopo.

Un componente che prende il colore *attraverso* un alias da `Breakpoint` **risolve comunque
il modo del tema**, risalendo la catena degli antenati: se nessun antenato lo fissa, ricade
sul modo di default della collection. Cioè dentro una sezione scura un token di componente
si disegnerebbe in chiaro, senza che nulla lo segnali. È la stessa forma del modo `lg`
pendente, e per le stesse ragioni non si vedrebbe.

**Perché la contromisura funzioni, il modo va potuto impostare sul contenitore** — che è
anche il punto in cui il CSS mette `.mode-light` / `.mode-dark`. Oggi però i contenitori non
consumano niente:

| Componente | La radice lega un token di tema? |
|---|---|
| `header/pubblica` | no — la radice non lega nulla |
| `header/privata` | no |
| `Footer` | no |
| `abstract/default-12col` | no |
| `hero/scheda-prodotto/base` | no |
| `hero-homepage` | no |
| `pill-showcase` | **sì** — `display/surface/default` |

Sei contenitori su sette non legano né fondo né bordo sul frame radice. Con la tendina sul
solo consumo diretto, **su quei sei il modo non sarebbe impostabile**.

**Correzione proposta:** i componenti di sezione legano `surface` sulla propria radice, anche
quando il valore è la superficie di pagina normale. È ciò che `.content` fa già nel CSS — la
sezione un fondo ce l'ha, solo che di solito è bianco — e dà alla tendina l'ancora giusta.

**Attenzione al costo visivo:** una radice senza fondo oggi è *trasparente*. Darle una
superficie opaca cambia la resa dove la sezione è appoggiata su uno sfondo colorato, nei file
che consumano la libreria. Va fatto guardando i casi, non in blocco.

Nota di passaggio: `header/pubblica` lega `color/interactive/background/light`, uno dei token
dello schema di nome estraneo segnalato più sotto — quindi il problema dei due schemi si
presenta proprio al livello dei contenitori.

### Tre variabili cancellate, ancora in uso

Dodici alias puntano fuori dalle collection locali. Uno è legittimo — `display/surface/brand`
punta al brand book (`🎨 Brand/PosteItaliane/pantone-3965-c`, remota). Gli altri **undici**
puntano a tre variabili che dichiarano `variableCollectionId = Theme` ma **non sono elencate
fra le sue variabili**: sono cancellate, e Figma le tiene risolvibili per non rompere gli
alias.

| Variabile cancellata | Chi la usa ancora |
|---|---|
| `semantic/elevation/drop-shadow/border-color/raised` | `elevation/raised/…` (4 modi), `elevation/resposive/…` (3 modi) |
| `semantic/color/effect/drop-shadow/none` | `component/main/section/shadow` (modo `xs`) |
| `semantic/color/effect/drop-shadow/raised` | `component/main/section/shadow` (modi `sm`, `md`, `lg`) |

Oggi risolvono e non si rompe niente, ma non sono modificabili — nell'interfaccia non si
trovano — e `Theme` contiene in realtà **149** variabili, non 146. Vanno ricreate come
variabili vive e gli alias ripuntati **prima** della separazione: una migrazione che se le
porta dietro le rende permanenti.

Nota minore emersa di passaggio: `semantic/elevation/resposive/…` ha un refuso nel nome
(`resposive` invece di `responsive`), ed è un token vivo.

## Percorso proposto, in quattro passi

Nessuno dei passi obbliga al successivo, e ognuno lascia il file in uno stato coerente.

0. **Ricreare le tre variabili cancellate** e ripuntarci gli undici alias, così non entrano
   nella migrazione da fantasmi.
1. **Creare la collection con i modi, vuota di conseguenze.** Sei variabili
   (`text`, `icon`, `border`, `background`, `label`, `surface`) con modi `light` e `dark`.
   I valori `light` si copiano dagli attuali `/enabled` e `/default`; i valori `dark` dagli
   attuali `/inverted`. **Nessun valore va inventato** — è la parte già scritta nella
   libreria.
2. **Dare una superficie ai contenitori**, così la tendina compare dove il CSS mette
   `.mode-*`: sei componenti di sezione su sette oggi non legano nulla sulla radice. Da
   fare caso per caso, controllando dove la trasparenza attuale è voluta.
3. **Migrare un componente pilota**: `Card/trendy/stretch`, che il tema ce l'ha già come
   property. Se dopo la migrazione la property `theme` si può togliere e sostituire con il
   modo sul nodo, il modello è verificato sul caso più difficile.
4. **Migrare la famiglia bottoni**, e a quel punto unificare `on-light`/`on-dark`/`on-white`
   in un solo `button/default` e un solo `button/text`. È il passo che ripaga di più: meno
   quattro componenti, e la fine del problema degli override persi.
5. **Spostare tutto il resto** di `Theme` — gli altri colori e i 41 numeri — nella
   collection senza modi.

**Nota tecnica sul passo 5:** la Plugin API **non sa spostare una variabile fra collection**.
Vanno ricreate e ribindate, quindi è una migrazione da pianificare, non un comando. Conviene
farla per ultima, quando il perimetro della collection col tema è stabile.

## Cosa resta da decidere

1. `on-brand` come terzo modo, o fuori?
2. Unificare `text/*` e `label/*` adesso o dopo?
3. Come si chiama la collection col tema, e come si chiama quella senza. (Suggerimento:
   quella col tema tenga il nome `Theme`, che così diventa vero; l'altra `Semantic`.)
   `Semantic` **non** farà da alias a `Theme` — vedi sopra: sono fratelli, non livelli, e
   la direzione degli alias resta da più modi verso meno modi.
4. I token che vengono da fuori (`color/primary/90`,
   `color/interactive/background/light`): si assorbono o si sostituiscono?

---

## Cosa è già stato fatto

### Passo 0 — le variabili cancellate, e una catena rotta due volte

Ricreate le tre variabili cancellate in `Semantic` e ripuntati gli undici alias vivi.

La verifica successiva ha però trovato un **secondo livello**: la variabile appena ricreata
puntava a `primitive/color/gray/96`, che era **anch'essa orfana**. La catena era rotta due
volte, e il primo giro di riparazione non l'avrebbe scoperto senza la riverifica.

`gray/96` vale `#f3f3f3`, cioè **esattamente quanto `gray/95`**, che è viva: non è stata
ricreata, l'alias è stato puntato su `gray/95`. Un duplicato in meno.

Oggi l'unico alias che esce dalle collection locali è quello legittimo al brand book
(`display/surface/brand` → `🎨 Brand/PosteItaliane/pantone-3965-c`).

### Passo 1 — le due collection

- La collection `Theme` esistente, 149 variabili, è stata rinominata **`Semantic`**: è
  quella senza modi.
- È stata creata una nuova collection **`Theme`** con tre modi: `light`, `dark`, `on-brand`.

Il terzo modo non è stato inventato: `button/text/on-brand` — il componente che vive
davvero su fondo brand — usa la famiglia `neutral` per il primo piano
(`label/neutral`, `icon/neutral`) e `on-brand` per fondo e bordo. I valori sono presi da lì.

### Il passo 3 ha corretto il modello: otto token, non sei

Il pilota su `Card/trendy/stretch` ha funzionato — le due varianti legano ora lo stesso
token `semantic/color/text` e il modo fa il resto — ma preparando la migrazione dei bottoni
è emerso un problema che avrebbe rotto la libreria in silenzio.

**`inverted` in questa libreria significa due cose diverse:**

1. *"su superficie scura"* — contesto di tema: l'etichetta di una card scura;
2. *"sul riempimento del controllo"* — contrasto locale **dentro** il tema chiaro:
   l'etichetta bianca di un bottone primario blu.

Mappare alla cieca tutti i `label/inverted` sul token di tema avrebbe reso, in modo `light`,
l'etichetta del bottone primario **blu su blu**. La sostituzione cieca era la strada
naturale, ed era sbagliata.

Servono quindi due ruoli in più, anch'essi ricavati e non inventati — in scuro il bottone
primario si inverte: fondo bianco, etichetta blu.

| token | light | dark | on-brand |
|---|---|---|---|
| `semantic/color/surface` | `#ffffff` | `#000000` | `#eedc00` |
| `semantic/color/text` | `#1a1c1e` | `#ffffff` | `#1a1c1e` |
| `semantic/color/interaction/label` | `#0047bb` | `#ffffff` | `#1a1c1e` |
| `semantic/color/interaction/icon` | `#0047bb` | `#ffffff` | `#1a1c1e` |
| `semantic/color/interaction/border` | `#0047bb` | `#ffffff` | `#fff47e` |
| `semantic/color/interaction/background` | `#0047bb` | `#ffffff` | `#fff47e` |
| **`semantic/color/interaction/label-on-fill`** | `#ffffff` | `#0047bb` | `#1a1c1e` |
| **`semantic/color/interaction/icon-on-fill`** | `#ffffff` | `#0047bb` | `#1a1c1e` |

La simmetria fra `label` e `label-on-fill` — esattamente opposti fra chiaro e scuro — è la
prova che il modello regge.

**Regola che ne discende, da tenere presente in tutta la migrazione:** un token si sceglie
in base a *su cosa poggia l'elemento*, non a *di che colore deve venire*. Un'etichetta su
superficie di pagina usa `label`; la stessa etichetta dentro un bottone pieno usa
`label-on-fill`. È la distinzione che oggi non esiste, ed è il motivo per cui `inverted` è
ambiguo.

### Cosa resta del pilota

Su `Card/trendy/stretch` la property `theme` **non è ancora eliminabile**: continua a
pilotare lo scambio dei bottoni annidati (`on-light` contro `on-dark`) e l'immagine di
sfondo. Diventerà eliminabile dopo il passo 4. Il pilota conferma quindi anche l'ordine dei
passi.

### Una lacuna emersa, da decidere

Gli stati `hover`, `pressed` e `disabled` **non hanno controparte invertita**: esistono
`background/hover`, `label/hover`, `icon/hover`, ma non `hover/inverted`. Oggi quindi un
bottone su fondo scuro usa gli stessi colori di hover di uno su fondo chiaro. Non è un
difetto introdotto dalla migrazione — c'era già — ma la migrazione lo rende visibile, e
prima o poi va deciso se gli stati debbano essere tema-dipendenti.

### Passo 4 iniziato — `button/default/on-light` migrato e verificato

Primo componente della famiglia bottoni migrato: **17 binding cambiati, 46 lasciati com'erano
con la ragione registrata**, e modo `light` fissato sulle sedici varianti.

**La regola non è una sostituzione uno-a-uno.** Dipende da cosa c'è sotto l'elemento:

| Situazione | Token di destinazione |
|---|---|
| fondo blu del primario (`background/enabled`) | `interaction/background`, e sopra `*-on-fill` |
| `background/inverted` sul secondario | `surface` — non è un fondo invertito, è la superficie di pagina sotto un bottone senza riempimento |
| bordo/icona/etichetta su superficie di pagina | `interaction/border` / `icon` / `label` |
| stati `hover`, `pressed`, `disabled` | **niente** — il loro fondo non è tema-dipendente, e migrare l'etichetta la renderebbe blu su blu in scuro |

**Verifica.** In modo `light` lo screenshot è identico alla baseline: la migrazione è
visivamente neutra, come deve essere. Commutando il modo su `dark`:

| | light | dark |
|---|---|---|
| secondario — bordo, icona, etichetta | `#0047bb` | `#ffffff` |
| primario — fondo | `#0047bb` | `#ffffff` |
| primario — etichetta e icona | `#ffffff` | `#0047bb` |

Il primario si inverte: fondo bianco, etichetta blu. **È esattamente ciò che
`button/default/on-dark` fa oggi come componente separato.** I due sono quindi
dimostrabilmente intercambiabili, e l'unificazione della famiglia è validata sul caso reale
invece che sulla carta.

**Cosa manca per chiudere il passo 4:** migrare gli altri cinque set della famiglia
(`button/default/on-dark`, `button/icon/on-light` e `on-dark`, `button/text/*`), poi
migrare le istanze che oggi usano i componenti `on-dark` e infine ritirarli. Il ritiro è
l'unica parte distruttiva per chi consuma la libreria e va fatta come operazione separata,
annunciata.

### Passo 4 completato — tutti e sette i set della famiglia bottoni

| Set | Modo fissato | Binding migrati |
|---|---|---|
| `button/default/on-light` | `light` | 17 |
| `button/default/on-dark` | `dark` | 16 |
| `button/icon/on-light` | `light` | 14 |
| `button/icon/on-dark` | `dark` | 22 |
| `button/text/on-white` | `light` | 11 |
| `button/text/on-light` | `light` | 24 |
| `button/text/on-dark` | `dark` | 26 |
| `button/text/on-brand` | `on-brand` | 9 |

Verificato a schermo: ogni set, nel proprio modo, rende come prima.

#### Due scoperte sui nomi

**`button/text/on-white` e `on-light` non sono due contesti di superficie.** Il primo ha
l'etichetta blu (`label/enabled`), il secondo neutra (`label/neutral`): è **enfasi**, non
tema. I nomi suggeriscono il contrario, e chi li legge sceglie in base alla superficie
quando invece deve scegliere in base all'importanza. Vanno rinominati — e soprattutto **non
vanno unificati**: sono due componenti diversi che continueranno a esistere entrambi.

**La famiglia `neutral` è il primo piano di pagina.** `label/neutral`, `icon/neutral` e
`border/neutral` valgono tutti `#1a1c1e`, esattamente quanto `text/default`. Mappare
`label/neutral` e `icon/neutral` su `semantic/color/text` è quindi neutro in chiaro e
diventa *corretto* in scuro, dove oggi resterebbero grigio scuro su fondo nero. Per
consentirlo gli scope di `semantic/color/text` sono stati allargati a `SHAPE_FILL`: il
primo piano vale per testo e icone allo stesso modo.

#### Un errore commesso e corretto, che vale la pena raccontare

Passando da regole scritte a mano per il primo set a una regola generica per i successivi,
ho migrato **anche le etichette degli stati `hover` e `pressed` dei set scuri**. Nei set
scuri il primo piano sulla superficie (`inverted`) e quello sul riempimento coincidono
entrambi in `label/inverted`, e la regola generica non li distingueva. Il risultato sarebbe
stato corretto in `dark` e **blu su blu** se qualcuno avesse commutato quel componente in
`light`.

Se ne è accorto il conteggio: 32 binding migrati su `on-dark` contro i 17 dell'equivalente
chiaro, a parità di struttura. Ventiquattro ripristinati.

La lezione è la stessa del resto del lavoro: **la regola generica era plausibile e
sbagliata**, e a scoprirlo non è stato un errore ma un numero che non tornava.

#### Lasciato com'era, da decidere

Le varianti `secondary, disabled` dei set **scuri** hanno il riempimento
`background/inverted`, cioè **bianco su una pagina scura**. Sembra un residuo copiato dai
set chiari. Non è stato toccato perché correggerlo non sarebbe una migrazione ma un cambio
di resa: va guardato e deciso.

#### Cosa resta del passo 4

I sette set sono ora **funzionalmente equivalenti a coppie**: `on-light` con modo `dark` dà
esattamente `on-dark`. Restano da migrare le istanze che usano i componenti `on-dark`, e poi
ritirarli. **Il ritiro è l'unica parte distruttiva** per chi consuma la libreria e va fatto
come operazione separata e annunciata.

### Passo 2 — non serviva il fondo opaco

Il passo 2 era "dare una superficie ai contenitori", con l'avvertenza che aveva un costo
visivo: una radice senza fondo è trasparente, e renderla opaca cambia la resa dove la
sezione è appoggiata su uno sfondo colorato.

**Verificata la premessa, quel costo si può evitare.** La tendina si valuta sulla selezione
e sul suo sottoalbero; quello che non conta è il consumo *per alias*. Bastava quindi che le
sezioni consumassero un token di tema **da qualche parte al loro interno** — e il candidato
naturale non è un fondo aggiunto, ma il primo piano che già hanno.

Migrati **419 layer di testo su 31 componenti** della page Section, da
`semantic/color/text/default` a `semantic/color/text`. Neutro in chiaro (`#1a1c1e` in
entrambi i casi, verificato a schermo e per risoluzione), e in scuro diventa bianco.

**Nessun modo è stato fissato sulle sezioni**, di proposito: una sezione deve *ereditare* il
tema da dove viene collocata, non imporlo. È esattamente il comportamento di
`.mode-light`/`.mode-dark`, che nel CSS stanno sul contenitore e scendono ai figli.

Esito sul consumo diretto:

| Componente | Binding di tema nel sottoalbero |
|---|---|
| `Footer` | 34 |
| `pill-showcase` | 3 |
| `abstract/default-12col` | 2 |
| `hero/scheda-prodotto/base` | 2 |
| `header/pubblica` | **0** |

`header/pubblica` resta l'unico scoperto, e per una ragione che si incastra con un rilievo
già noto: i suoi colori vengono da `color/interactive/background/light` e
`feedback/background/accent` — il primo è uno dei token dello **schema di nome estraneo**.
Finché quello non si risolve, l'header non è raggiungibile dal tema.

### Il secondo insieme di bottoni

Cercando perché i contenitori non consumassero nulla è emerso che **le sezioni non usano i
bottoni della page Action**: usano `single-button/on-light`, un component set il cui main
non sta su nessuna delle sei page di libreria. Lo stesso vale per `breadcrumb/2`.

La buona notizia è che quelle istanze **legano variabili locali** (`Semantic`), quindi il
tema può raggiungerle: non sono un'isola. Ma significa che la famiglia bottoni migrata al
passo 4 non è quella che le sezioni mostrano, e che nel file convivono **due insiemi di
bottoni paralleli**. È la voce A12 di `DIVERGENZE-FIGMA.md` — le dipendenze da librerie
esterne — vista dal lato dei token invece che da quello del markup.

### Passo 5 — era già soddisfatto, e cosa resta davvero

Il passo 5 era scritto come "spostare tutto il resto di `Theme` nella collection senza modi",
con la nota che la Plugin API non sa spostare una variabile fra collection e che quindi
sarebbe stata una migrazione pesante.

**Non è servito.** Rinominando la collection esistente in `Semantic` invece di crearne una
nuova e travasare, il resto è rimasto dov'era — in una collection che ora, per costruzione,
non ha modi. La migrazione variabile-per-variabile che si temeva è stata evitata dalla scelta
fatta al passo 1.

Quello che resta davvero è **finire di migrare i binding**. Fatto il passaggio sicuro su
tutte le page:

| Page | Layer migrati |
|---|---|
| Section | 419 |
| Display | 227 |
| Feedback | 104 |
| Input | 98 |
| Navigation | 8 |

**856 in totale**, tutti dal primo piano di pagina (`text/default` e la famiglia `neutral`)
al token `semantic/color/text`. È il sottoinsieme che si può migrare in blocco senza
giudizio, perché quel ruolo non dipende da cosa c'è sotto: è sempre il primo piano sulla
superficie corrente.

Adozione risultante:

| Page | Binding sul tema | Vecchi token di contesto |
|---|---|---|
| Section | 561 | 1191 |
| Display | 345 | 679 |
| Action | 147 | 118 |

**I binding rimasti non sono migrabili in blocco**, ed è la stessa ragione che ha reso
delicata la famiglia bottoni: `icon/enabled`, `border/enabled`, `background/enabled` e i loro
`inverted` vanno letti **in base a cosa c'è sotto l'elemento** — se poggia sulla superficie
di pagina o sul riempimento di un controllo. Vanno fatti per famiglia di componenti, come si
è fatto per i bottoni, verificando a schermo.

Va inoltre tenuto presente che il conteggio dei "rimasti" è gonfiato: comprende i nodi
**dentro le istanze**, che riflettono i binding del componente principale. Migrando un main
si migrano tutte le sue istanze in un colpo solo.
