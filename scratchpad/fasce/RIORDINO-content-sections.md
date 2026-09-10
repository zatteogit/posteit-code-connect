# Il riordino della page «Content sections» (10/09)

Quattro richieste dell'utente, in una riga ciascuna: *«Fasce pronte non serve»*, *«tutti gli
elementi in content sections dovrebbero essere nel tier content»*, *«non ho capito la sezione
ricette»*, *«controlla sempre se e' necessaria una variante per breakpoint»*.

**Cancello**: 204 frame, `ok: true`, zero stantie e zero sbordi, e le **quattro impronte
identiche al baseline** — `1451243761 · 3716707128 · 1553767267 · 3976820568`, somma
678 931,6942 — rilette dopo ogni passo. Nessuna delle scritture poteva muovere una pagina, ed
era una previsione: il tier e' colore, la fila e' posizione, i pin nuovi coincidono col modo
che ogni consumatore gia' dichiara.

## 1. Il tier: passata esaustiva, non un elenco di nodi

Undici blocchi portavano `tier/public/*` e la pill diceva `COMPONENT`. La passata non enumera
i nodi: per **ogni** campo legato a una delle quattro variabili `tier/public/*` scrive il
valore risolto nel paint e poi rilega a `tier/content/*` — cinque legami per blocco, trovati
senza sapere com'e' fatto un cartiglio. Verifica in chiamata pulita: `residuiPublic: []`,
`divergenti: []`, **14 pill CONTENT su 14**.

> ⚠ **E la pill ha DUE stringhe.** Il testo era gia' `CONTENT` su alcuni e il **nome del
> layer** ancora `COMPONENT`: un censimento che legge `n.name` li ritrova tutti e fa sembrare
> che il lavoro non sia mai stato fatto. E' la lezione del 04/09 sulle 121 pill, ripagata —
> *una passata che corregge il contenuto non corregge il nome.*

## 2. «Fasce pronte» e «Ricette content»: la guardia che si rifiuta

Tutte e due cancellate con la stessa guardia — si conta quanti `COMPONENT`/`COMPONENT_SET`
contiene la sezione e ci si **rifiuta** se non e' zero. Su «Ricette content» i due componenti
erano stati spostati prima (`content-pills` e `content-search`), e il censimento **per nome**
sulla page conferma un componente per nome, zero duplicati: e' quella la prova che lo
spostamento non ha lasciato copie, non il fatto che la cancellazione sia riuscita.

> **Perche' «Ricette content» era incomprensibile, in cinque punti misurabili**: il nome del
> frame («Ricette content») non era il titolo mostrato («Modelli di fascia»); la sua
> descrizione rimandava al catalogo che stavamo cancellando; teneva due componenti scorrelati
> **senza cartiglio**; `content-pills` rendeva **visivamente vuoto** (il suo `main-pills` di
> default e' `tone=basic` con lo slot vuoto); e un frame `misure` ci sovrapponeva annotazioni
> 12/32 senza legenda. La cura non e' spiegarla: e' **una sezione per famiglia**, ognuna col
> suo cartiglio CONTENT, come «Content cards» gia' faceva.

## 3. Il default di uno slot e' un'anteprima, e qui non mostrava niente

`content-pills` e' un guscio: il suo slot e' vuoto per disegno — il contenuto lo mette il
consumatore. Sulla tela questo rende **due riquadri bianchi**, che e' esattamente cio' che
l'utente non capiva. Il cartiglio mostra ora un **esempio pieno** sopra il tray, clonato da un
consumatore reale.

> ⚠ **Un esempio clonato da un'altra BANDA si ritaglia, e il render lo dice mentre i numeri
> no.** La prima clonazione veniva da `landing — lg`, dove il contenitore e' autorato a 1140; il
> frame `Esempio completo` e' pinnato **md** (container 964, row 940), quindi il contenuto
> autorato sbordava e lo SLOT — che ha `clipsContent: true` — lo tagliava: «fino al 10% di
> sconto» finiva mozzato a meta' parola. Nessuna altezza si e' mossa. Riclonato da
> `landing — md`, cioe' dalla **stessa banda dell'esempio**, il testo entra e lo sbordo va a
> zero. *Prima di clonare del contenuto autorato, chiedi a quale banda e' stato autorato e a
> quale banda lo stai mettendo.*

> ⚠ **Il primo `appendChild` che materializza uno slot sta DA SOLO nella sua chiamata**, e il
> default ereditato si toglie **per posizione** nella chiamata dopo (`slot.children[0]`), mai
> per id: materializzare rigenera gli id di tutti i figli, quelli di default compresi.

## 4. Chi detta la larghezza e' il `sample tray`, e la sezione lo insegue

La sezione e' `FIXED`, blocco e body sono `FILL`, il **tray hugga**: quindi
`sezione = tray + 144` (80 di padding di sezione + 64 di padding del blocco). Con quella
formula «Content cards» passa 1480 → 1576 e «Content pills» 1574 → 1590, e gli sbordi vanno a
zero. E' la stessa forma gia' scritta il 03/09 — *la leva non e' sul blocco che mostra il
vuoto: e' sul dettatore.*

Trovato di passaggio e **preesistente**: in «Hero content double» il `col` e' `FIXED 380`
dentro un `body` orizzontale da 1738 ed esce di 32. Allargata dello sbordo esatto (1882 →
1914). Fila rifilata: origine `x = 0`, gutter **76** su tutti e sette gli stacchi, ordine
alfabetico, zero sbordi.

> ⚠ **Un testo `FIXED` piu' largo del padding del proprio contenitore sborda in silenzio.** La
> descrizione di «Content cards» era `FIXED 1400` dentro un `Title` da 1400 con padding 64:
> `HEIGHT` + `FILL` la riporta a 1272. Le sorelle erano a 500 e non si vedeva.

## 5. L'asse breakpoint, censito su tutta la page

Per ogni set: firma **strutturale** senza dimensioni, firma dei **legami** e dei **letterali**
di layout, e confronto a coppie dentro il gruppo formato dagli altri assi.

| | |
|---|---|
| set con asse `breakpoint` | **11** |
| giustificati (nessuna coppia identica) | **9** |
| `content-cards`, `content-pills` | **nessun asse breakpoint** ✅ — variabili per modo + slot |

Le due eccezioni, misurate e **non eseguite**:

- **`hero-intro`**: `md == lg` per struttura *e* legami *e* letterali, in **tre gruppi su sei**
  (`a|5+7`, `a-promo|5+7`, `b|5+7`). ⚠ Collassarle darebbe un asse **frastagliato** — `md-lg`
  per alcuni valori di `concept` e `md`/`lg` per gli altri, cioe' cinque valori dove il kit ha
  quattro bande. *Una coppia identica non autorizza il collasso finche' le sorelle dello stesso
  asse non lo sono: il collasso e' dell'ASSE, non della coppia.*
- **`abstract-login`**: `xs == sm`. Qui il collasso darebbe una partizione pulita (`xs-sm | md |
  lg`), ma va prima misurato **kit-side** che a 414 e 768 quel blocco renda davvero uguale — e
  `login` e' una schermata chiusa a Σ 0.

### E il difetto vero: quattro varianti che dichiarano una banda e non la pinnano

`hero-content-double` ha `breakpoint = xs|sm|md|lg` e **nessuna delle quattro porta un pin**:
sulla tela rendono tutte al default della collection (`xs`). E' il difetto speculare gia'
scritto — *una variante il cui nome dichiara un modo ma non porta il pin rende al default*.

Due misure prima di scrivere, e sono quelle che hanno reso l'operazione sicura:

1. **il pin e' inerte?** No: tre variabili del sottoalbero variano fra i modi
   (`semantic/typography/heading/{size,line-height,letter-spacing}/medium`). Un pin su un
   sottoalbero che non varia sarebbe rumore, e va misurato invece che dedotto.
2. **i consumatori usano la variante della propria banda?** Sì, **4 su 4** (`hub-scheda` xs, sm,
   md, lg). E' questo a rendere il pin innocuo per le pagine: il modo pinnato **coincide** con
   quello che il frame gia' dichiara. Se anche uno solo fosse disallineato, pinnare lo
   sposterebbe.

Scritti i quattro pin: varianti e consumatori **identici al centesimo** (412 · 724,75 · 415,5 ·
415,5). *Il valore del passo non e' un pixel: e' che le tre variabili tipografiche ora
risolvono nella banda che la variante dichiara — oggi coincidono perche' sulla tela
`Typography Variant` e' a `default`, dove la rampa e' piatta.*

## 6. Che cosa e' rimasto aperto

- `hero-intro`: le tre coppie `md == lg` (v. sopra — serve una decisione sull'asse, non una
  scrittura).
- `abstract-login`: `xs == sm`, da confermare dal DOM prima di collassare.
- `abstract-logo-postepay-text` e `hero-content-double` hanno **letterali di layout** dove un
  token esiste gia' (`component/hero/heading/margin-top` = 0·0·24·24): e' la classe piu'
  economica che resta, ed e' un giro di famiglia.

## 6. Il gergo «pills» fuori dalle descrizioni (direttiva utente, in corsa)

> «"pills" e' un gergo dei ns sviluppatori frontend, anche se e' in codice, non vuol dire
> molto. Chiamiamole contenitori almeno nelle descrizioni.»

Censite le occorrenze su tutto il file, **prima** di sostituire: **106 descrizioni di
componente** e **12 TEXT di prosa**. I bersagli sono **5 + 10**; il resto e' ancora.

| classe | esempi | che si fa |
|---|---|---|
| percorso del kit | `pills-light-genericform.html`, `pills-campaign-alfa-0N`, `pills-showcase-01a` | resta |
| classe o valore | `.panel-group-pills`, `.pills-wrap-accordion`, `presentation=pills`, `pill-inline` | resta |
| forma «a pillola» | puntino di carosello, badge `.input-state`, `raggio pillola` del campo, freccia di paginazione | resta |
| `pill` del cartiglio (39) | il distintivo di tier | resta |
| **il CONTENITORE** | `.main-pills` chiamato «pillola» in prosa | → **contenitore** |

Il predicato che separa non e' la parola ma **di che oggetto parla la frase**, e si legge solo
aprendo la frase: un `replace` su `/pillol|pills/` avrebbe rotto un centinaio di ancore.

**Come si leggono 106 corrispondenze senza aprirle una per una**: si estraggono ±28 caratteri
attorno a ogni occorrenza e si **raggruppa per frase**. Le tre classi legittime si riconoscono
a colpo d'occhio, e la piu' frequente (39 volte «lo portano questa riga e la pill del
cartiglio») esce in cima da se'.

**Scritto**: 10 TEXT di prosa — `16105:108594` e `16277:60` (Foundations), `18474:9561`,
`22019:182`, `22019:188`, `22019:200` (Content sections), `18478:10097`, `18475:5165`,
`18478:10006`, `18478:10019` (Layout) — e 5 descrizioni: `content-pills`, le due varianti
`tone=basic|xs-basic, breakpoint=xs` di `main-pills`, `.content-editable-area`,
`pill-showcase`. Lasciati **dichiarati** i due TEXT in cui «pillola» e' la forma di un puntino
(`18478:9824`) e di un comando di paginazione (`18477:7398`).

**Cancello**: 204 frame, `ok: true`, zero stantie, zero sbordi, quattro impronte identiche al
baseline (`1451243761 · 3716707128 · 1553767267 · 3976820568`). Una descrizione non e'
geometria — ed e' la sola verifica che serve.

> ⚠ **Le due `tone=*` portavano nove `&#39;`** accumulati da un giro precedente: riscritte in
> forma stabile (`’`), 702 → 693 caratteri. La guardia e' contare le entita' **dopo** la
> scrittura: zero su cinque.

> ⚠ **Due `desc` su Layout hanno cambiato numero di righe** (`18478:10097` 96 → 72,
> `18478:10006` 48 → 72): sono cartigli di libreria, non frame di pagina, quindi il cancello
> non li vede. Verificato a parte che su Foundations, Layout e Content sections non nascano
> sbordi — i 35 e 25 rilevati sono preesistenti e deliberati (anelli `.ripple`, binari delle
> bolle, overlay di griglia).
