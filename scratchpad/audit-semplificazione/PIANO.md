# Audit di semplificazione — piano (03/09)

Nasce da sei domande dell'utente sull'albero dei componenti, con l'invito a
essere contraddetto. Le misure qui sotto sono su **un quarto delle pagine di
esempio** (51 frame su 204, taglio interlacciato `i % 4 === 0`): moltiplicare
per ~4 per la stima sul file, e **ri-misurare prima di eseguire** — in questo
repo una voce di backlog ri-misurata cambia causa una volta su tre.

## 0. Il predicato che NON funziona, e quello che funziona

L'istinto «questo livello ha un figlio solo, quindi e' inutile» e' lo stesso che
il 02/09 ha rotto sedici righe su `hero-intro`: l'involucro era puro **sulla
main** e portava il padding come override su **ogni istanza**. Il figlio unico
non e' il test.

Il test che regge ha tre domande, in quest'ordine:

1. **Il nodo porta un valore su UNA QUALUNQUE delle sue istanze?**
   `instance.overrides` su tutti i consumatori, guardando i **campi** — non il
   conteggio: dopo la perturbazione del 02/09 quasi tutti portano
   `itemSpacing` + `primaryAxisSizingMode`, che su un frame monofiglio non
   dicono niente.
2. **Il nodo nomina un elemento che il kit ha?** Un `row` attorno a una `col`
   e' la griglia Bootstrap: toglierlo perde l'ancora anche se in Figma non porta
   valori.
3. **Il nodo e' il portatore di una property o di un riferimento?**
   `componentPropertyReferences` — e' quello che ha salvato `hamburger`.

Se le tre risposte sono no, il livello si scioglie.

## 1. Grezzi con il nome di un componente, sulle PAGINE DI ESEMPIO

**26 su 51 frame → stima ~104.** `button/default/on-light` 14, `link/default` 8,
`link/lever` 2, `button/text/default` 2 — tutti nello **schema vecchio con lo
slash**, cioe' nomi che nel file non esistono piu'.

> Il censimento dei componenti scollegati del 02/09 (59 → 0) guardava le page di
> **libreria**. Le pagine di esempio non sono mai state censite per questa
> classe, e un predicato scritto sui nomi di **oggi** non le vede: i nomi
> storici stanno nel diario, e vanno cercati anche quelli.

Sono involucri lasciati dietro dalla rinomina, spesso con l'istanza vera dentro
(`btn-container` › `button/default/on-light` [FRAME] › `building-block-button-solid`
[INSTANCE]). Si sciolgono: l'istanza prende il posto del guscio.

**Rischio**: basso, ma il guscio puo' portare padding/allineamento — passo 0 del
predicato prima di ogni scioglimento. **Cancello**: le 204 altezze devono restare
identiche alla cifra.

## 2. Le larghezze di colonna letterali — la classe piu' grossa

**457 `col-*` su 51 frame, e solo 128 hanno `width`/`minWidth`/`maxWidth`
legata**: **329 portano un numero scritto a mano**, cioe' ~1300 sul file.

E' la forma piu' consequenziale dello «spacing hardcoded»: una larghezza di
colonna sbagliata non muove l'altezza finche' il testo non cambia riga, quindi
sopravvive a tutti e tre i cancelli del ciclo. Il file ha gia' il carrier giusto
(`tech/grid/width/{container,content}/col-N` e i gemelli con l'infisso, es.
`col-md-10`): manca il cablaggio.

**Come**: per combinazione di classi, non per nodo. Si legge il nome (che *e'* la
lista delle classi), si risolve la rampa attesa per modo, si confronta col valore
reso, e si lega solo dove coincidono — dove non coincidono e' un difetto di resa
e va misurato contro il kit.

## 3. `col-*` NON si componentizza, e il numero lo dice

**117 combinazioni di classi distinte su un quarto del file** (`col-md-2`,
`col-md-10 col-md-push-1`, `col-xs-12 col-sm-6 col-md-3`, …): un component set
avrebbe ~200 varianti per un componente il cui unico lavoro e' una larghezza. E
`width`/`minWidth`/`maxWidth` **non si scrivono dentro un'istanza**, quindi una
`col` componentizzata non potrebbe esprimere la propria larghezza per
consumatore.

> **La griglia e' gia' componentizzata — come VARIABILI, non come componenti**, e
> quello e' l'unico carrier che funziona. La voce 2 e' il completamento di questa
> risposta, non la sua alternativa.

Stessa risposta per `panel-group`: **9 occorrenze** su 51 frame, cioe' non e' una
struttura ricorrente. Non paga un componente.

## 4. Le strutture che invece SONO ricorrenti

| nome | n | un figlio | nudi (no padding, gap, fill, stroke) |
|---|---:|---:|---:|
| `box-editable-area` | 43 | 3 | 1 |
| `btn-container` | 32 | 27 | 0 |
| `panel-wrap` | 27 | 3 | 10 |
| `panel-body` | 16 | 10 | 0 |
| `content-wrap` | 15 | 1 | 1 |
| `fieldset` | 12 | 0 | **9** |

Due letture diverse:

- **`btn-container` esiste gia' come componente** (`building-block-button-group`,
  con lo SLOT `Bottoni` dal 19/08) e queste 32 occorrenze sono frame grezzi che
  lo duplicano. Non e' «da componentizzare»: e' la voce 1 su un'altra famiglia.
- **`fieldset` e' 9 volte su 12 completamente nudo**: o e' un livello che
  documenta il markup (e allora la sua ragione va nel nome), o e' un candidato
  vero a diventare un componente con uno slot. Lo decide il kit — `fieldset` ha
  regole CSS proprie? — e il censimento delle firme di contenuto.
- `box-editable-area` e `panel-wrap` sono i due piu' frequenti e portano quasi
  sempre valori: prima si censiscono le firme, poi si decide.

**Il predicato che autorizza uno slot non e' «ha piu' di un figlio», e' «quanti
contenuti DIVERSI ci mettono i consumatori»**: e' cosi' che si e' deciso lo slot
di `button-group` (20 firme su 171 istanze) e quello di `Card/service` (5 firme
su 10).

## 4-bis. `panel-body`: la variante per xs e' il carrier sbagliato, il resto e' gia' li'

Proposta dell'utente: componente di Layout, variante per xs, spacing legato a
variabili responsive, slot per i fieldset. Misurata pezzo per pezzo.

**Nel kit `.panel-body` non ha una geometria propria: ne ha una per OSPITE.**
In `core.css` non esiste **nessuna** regola `.panel-body` nuda — sono tutte
scopate a chi la contiene:

| ospite | padding | responsive? |
|---|---|---|
| `.panel-cards .panel-body` (`:9052`) | `0` | no |
| `.panel-group-accordion .panel-body` (`:10708`) | `8 0 16 0` | no |
| `.panel-pills .panel-body` (`:9719`) | `0 32 24 32` → **`0 16 16 16` a xs** (`:13425`) | **si', `xs \| sm-md-lg`** |
| `.panel-group .panel-tile … .panel-body` (`:5803`) | `24` + fondo `#f2f8ff` + border-top | no |

La base `padding: 15px` la da' Bootstrap (`vendor/bootstrap/css/bootstrap.css:5441`)
e **nessun consumatore la usa nuda**. Misurato dal DOM su `vol-01` a 414·768·1024·1334:
`0/16/16/16` · `0/32/24/32` · `0/32/24/32` · `0/32/24/32`.

Ne discendono tre risposte:

1. **Un componente unico avrebbe bisogno di un asse `ospite` a quattro valori**,
   non di una variante di banda. Senza, appiattirebbe quattro geometrie in una.
2. **La variante per xs serve a UN ospite su quattro, e per due numeri.** Un
   valore che cambia col breakpoint senza cambiare la struttura e' una
   **variabile per modo** — e' la regola del file (*«misure → FLOAT per modo; solo
   cio' che resta e' variante»*). Una variante raddoppierebbe il set per portare
   `32→16` e `24→16`.
3. **Lo spacing e' gia' legato in 15 casi su 16** (banda xs, quarto dei frame).
   Quello che manca non e' il legame: e' che i valori resi **non tornano col kit**
   — `8/0/8/0` e `16/0/8/0` dove le regole danno `0` e `8/0/16/0`. Cioe' sono
   legati al token **sbagliato**, che nessun censimento sui letterali trova.

**Sugli slot**: sui 16 `panel-body` della banda xs ci sono **3 firme di contenuto**,
e quella del caso in questione (`context-abstract + fieldset + fieldset +
btn-container`) compare **una volta**. Con un consumatore solo uno slot non si
ripaga — il censimento va rifatto sulle quattro bande e su tutte le pagine con
`panel-group-pills` (`vol-01`, `form-01`, `form-privacy`) prima di decidere.
E i `fieldset` sono **12** sui 51 frame ma solo **1** sta dentro un `panel-body`:
gli altri 11 vivono altrove, quindi «slot per i fieldset» e «componentizzare
fieldset» sono due voci diverse.

## 5. Gli slot `wrap` e `content` sono giustificati; il livello di troppo e' altrove

| slot | n | un figlio | firme distinte | layout proprio |
|---|---:|---:|---:|---|
| `wrap` | 158 | 140 | **18** | nessuno: 158/158 `VERTICAL/FILL/gap0/pad0` |
| `content` | 185 | 165 | **55** | nessuno: 176/185 |

- **`wrap` resta**: 18 firme, e 18 consumatori ci mettono piu' di un figlio —
  che e' esattamente `.content-multiwrap`, cioe' una cardinalita' che il kit ha.
  Un `INSTANCE_SWAP` non la esprime.
- **`content` resta a maggior ragione**: 55 firme.
- **Il livello di troppo e' la coppia `container` [FRAME] + `content` [SLOT]**:
  lo slot non porta niente in 176 casi su 185, e un SLOT sa portare auto-layout e
  legami. In teoria si fondono.
  ⚠ **Ma il costo e' asimmetrico e non ha undo.** Ricreare lo slot sul
  `container` rigenera l'id della property e **svuota il contenuto autorato di
  185 consumatori** — e' il disastro del 02/09 a dieci volte la scala. L'unica
  strada e' spostare **il nodo SLOT** su per un livello conservandone l'identita'
  e cancellare il `container`, e va provata su una copia usa-e-getta con N>1
  consumatori e M>1 varianti prima di toccare la main.

## 6. `row`: non e' un livello inutile, ma un terzo non porta niente

**514 su 51 frame**; 235 con gap, 133 con padding, 55 `WRAP` — e **189 senza
niente**, 284 con un figlio solo.

Un `row` nomina `.row`, quindi il passo 2 del predicato lo salva: toglierlo perde
la lettura della griglia. Ma un `.row` in Bootstrap porta **sempre**
`margin: 0 -12`, e un `row` che in Figma non porta niente e' il segnale che
quel gutter e' modellato altrove (nel padding della `col`) — oppure che non e'
modellato affatto. I 189 sono una lista da **verificare**, non da cancellare.

## 7. I pin di modo sulle istanze

**1162 pin `Responsive` su istanze**, di cui **21 discordi dall'antenato**.

La stragrande maggioranza ripete la banda che il frame di pagina gia' dichiara —
compreso il `main-pills md` da cui e' partita la domanda (misurato: su
`landing — xs` pin `xs` e variante `xs`, su `sm` pin `sm` e variante `sm`).
Vale la regola del 14/08: *un pin che ripete l'antenato non ha ragione di
esistere, e finche' esiste la classe puo' ricomparire*.

I **21 discordi** vanno letti uno per uno prima di qualunque passata: alcuni sono
legittimi (`card-bg-stretch` non ha una variante `md`, quindi a md usa la `sm` —
ma il pin dovrebbe restare `md`, perche' il kit a md risolve le variabili di md),
altri no (`main-pills` variante `lg` pinnata `lg` dentro un frame `sm`).

⚠ **Un pin sulle page di LIBRERIA non e' ridondante**: li' non c'e' nessun frame
che dichiara la banda, ed e' il pin a far rendere la variante alla sua. Il
perimetro della passata sono le pagine di esempio.

## 8. Spacing letterale, il resto

Censimento del 27/08 (`tools/gate/censimento_letterali.js`): **2646 spaziature**,
1118 colori, 788 raggi, 636 morsetti, 558 stroke, 264 tipografia — e le
**26 rampe `utility/spacing/*` su 33 non hanno un solo legame**, mentre il kit
quelle utility le usa 2799 volte. Non e' inventario morto: e' **cablaggio non
finito**.

Non e' automatizzabile: `itemSpacing = 16` ha quattro candidati e la scelta
dipende dal **ruolo**. Si fa per famiglia, leggendo il markup — che pero' e'
esattamente cio' che rende la voce 2 (le larghezze di colonna) piu' conveniente:
li' il nome del nodo *e'* la classe, quindi la rampa attesa si deriva.

## 9. Il criterio che ordina tutto: l'uso quotidiano

Direttiva dell'utente (03/09): **la prima cosa in mente e' l'uso di tutti i giorni
che il team fa del file, e quell'uso e' comporre form, VOL e simili.** Il team
lamenta un raggruppamento eccessivo. *Non vanno esauditi su tutto: solo dove si
puo'.*

Questo ridefinisce la metrica. Non «quanti nodi ci sono» ma **quanti livelli
NAVIGABILI un designer deve aprire per arrivare a un nodo che puo' toccare** —
dentro un'ISTANZA il contenuto e' del main e non si naviga, si rientra in
territorio di pagina solo attraverso uno SLOT.

**Misurato sulle 5 schermate form/VOL a lg** (`form-01`, `form-02`,
`form-privacy`, `form-esito-01`, `vol-01`): 27 foglie navigabili, **profondita'
media 11,3 e massima 13**. Il cammino peggiore, su `form-01`:

```
wrap › content › row › col-xs-12 col-lg-10 col-lg-push-1 col-structure
  › Content › main-pills-wrap › row > col-sm-12 (box-editable-area)
  › ul.list-icon › li › testo › p
```

Il team ha ragione. Ma **il conto di quanto si puo' togliere e' modesto**, e va
detto prima di promettere:

| classe | su un quarto | togliibile? |
|---|---:|---|
| grezzi col nome vecchio (`button/default/on-light`…) | 5 nudi monofiglio sul solo `form-01` lg | **si', netto** |
| `row` + colonna **piena** (`col-*-12`) | 16, di cui **6 nude** | **si', si fondono** — il file ha gia' la convenzione (11 nodi `row > col-…`) |
| `row` il cui unico figlio **non e' una colonna** (heading, btn-container, pill) | 56, di cui **13 nude** | **si'** |
| `row` + colonna **stretta** (`col-md-10`, `col-sm-10`…) | 65, di cui **1 nuda** | **no**: 64 su 65 portano qualcosa |

Totale togliibile meccanicamente: **~19 righe su 137** per banda, cioe' ~76 sul
file — che sul cammino peggiore vale **circa 2 livelli su 13**, non sei.

### I due rimedi, e il secondo e' quello che il team chiede davvero

> **Quando il kit impone il livello, non si toglie l'albero: si accorcia il
> CAMMINO.** Un livello che porta un'ancora deve restare, ma non e' obbligatorio
> che il designer ci passi attraverso: se il contenuto e' esposto come property o
> come slot al **primo** livello, la profondita' dell'albero smette di essere
> attrito.

Sul cammino peggiore i 13 livelli si dividono in due meta' con due rimedi diversi:

- **I 4 di sopra** (`wrap › content › row › col-…`) sono la griglia. Si
  accorciano con un building block di layout che porti `content › row › col` in
  un nodo solo esponendo **uno slot** — il caso a colonna piena copre la
  maggioranza dei form. Guadagno: **−3 livelli, a colpo, su ogni composizione**.
- **I 6 di sotto** (`main-pills-wrap › row>col › ul.list-icon › li › testo › p`)
  sono contenuto di pagina: si accorciano **componentizzando la lista**
  (`ul.list-icon` con uno slot per le voci), non togliendo frame. Guadagno:
  **−3 livelli**.

Insieme valgono piu' del doppio di tutto lo scioglimento meccanico, e **non
tolgono una sola ancora**. E' qui che «si puo'».

## Ordine proposto

Ordinato per **attrito quotidiano sulla composizione di form e VOL** (voce 9),
non per taglia della classe.

| | classe | guadagno per il team | rischio | cancello |
|---|---|---|---|---|
| ~~1~~ **fatta** | grezzi col nome vecchio (voce 1) | −1 livello dove ci sono, **102 nodi** | basso | ✅ 200 altezze ferme |
| ~~2~~ **revocata** | building block di layout `content › row › col` con slot (voce 9) | ~~−3 livelli~~ → **−1, e non gratuito** (v. sotto) | — | ✅ 200 ferme, firme 8 → 2 |
| 3 | `ul.list-icon` e sorelle componentizzate (voce 9) | **−3 livelli** | medio | firme di contenuto prima |
| 4 | `row` nude: colonna piena fusa + figlio non-colonna (voce 6) | ~76 nodi, ~2 livelli | basso | 204 altezze ferme |
| 5 | pin di modo ridondanti (voce 7) | nessuno per il team, igiene | basso | 204 altezze ferme |
| ~~6~~ **fatta** | larghezze di colonna letterali (voce 2) | **124px a sm su 19 pagine** — l'unico difetto di RESA delle prime sei | medio | ✅ 200 ferme, disallineate 131 → 0 |
| 7 | `fieldset` / `box-editable-area` → componente (voce 4, 4-bis) | dipende dalle firme | medio | dipende dal censimento |
| 8 | `container` + `content` (voce 5) | −1 livello | **alto** | prova controllata prima |

Le voci 2 e 3 sono quelle che il team chiede davvero e **non tolgono una sola
ancora**; la 1 e la 4 sono meccaniche e si verificano dal fatto che non muovono
niente; la 6 non si vede nell'uso quotidiano ma e' la piu' grossa sulla fedelta';
la 8 si tocca solo dopo una prova controllata che conservi l'identita' dello slot.

---

## Voce 1, rimisurata (03/09): sono DUE classi, non una

Censimento sulla parte 0 del taglio interlacciato (**51 frame su 204**), col
predicato «FRAME **non dentro un'istanza** il cui nome e' nello schema vecchio
con lo slash». Regola di camminata: entrando in uno SLOT il contenuto torna di
pagina, entrando in un'ISTANZA no.

**26 su 51 frame → ~104 sul file**, la stima regge. Ma si dividono in due:

| classe | n (parte 0) | che cos'e' | che cosa si fa |
|---|---:|---|---|
| **guscio monofiglio puro** | **18** | un FRAME `HORIZONTAL`, padding 0, gap 0, `CENTER`, con dentro **una sola INSTANCE** — quella vera. `button/default/on-light` ×14, `link/lever` ×2, `button/text/default` ×2 | **si scioglie**: l'istanza prende il posto del guscio |
| **anatomia scollegata** | **8** | un FRAME con **quattro figli** (`icon-wrap` · `label` · `icon-wrap` · …), cioe' l'interno di un link autorato a mano. Tutti `link/default`, tutti su `assistenza-home` | **si ricompone in istanza**, scegliendo la variante dalla vernice e dalla geometria |

> **Lo stesso predicato pesca due popolazioni con due lavori opposti, e il
> discriminante costa una riga**: `figli.length === 1 && figli[0].type === 'INSTANCE'`.
> Senza quella riga, «sciogliere i gusci» avrebbe **cancellato** otto link
> lasciando i loro pezzi sciolti in pagina — il contrario di quel che serviva. La
> voce 1 del piano, scritta prima del censimento, diceva «si sciolgono: l'istanza
> prende il posto del guscio», e per otto casi su ventisei quell'istanza **non
> c'e'**.

⚠ **E la seconda classe e' il giro del 02/09 che ricompare fuori dal suo
perimetro.** Quel giro aveva chiuso i «componenti scollegati» 59 → 0 guardando le
page di **libreria**; questi otto stanno sulle **pagine di esempio**, che non
erano nel censimento. *Un censimento chiuso e' la fine di quella domanda dentro
il perimetro che aveva, non nel file.*

⚠ **Il censimento completo non e' stato finito**: tre parti in una sola
`use_figma` vanno in **timeout**. Va rifatto una parte per volta — oppure, meglio,
come **passata idempotente** al momento dell'esecuzione: cammina, sciogli quel che
riesci, ripeti finche' un giro non ne fa piu'. E' la forma che questo file usa gia'
per le scritture dentro le istanze annidate, e ha il vantaggio di essere anche il
censimento dei residui.

## Voce 2, rimisurata (03/09): la fusione non si fa, e il numero era un altro

Diario completo in [`voce-2.md`](voce-2.md). In sintesi, e in ordine di quanto
correggono il piano scritto sopra:

1. **Il guadagno non è −3 livelli, è −1.** La catena è `row > col`, cioè **due**
   nodi, non quattro. Il conto dei tre livelli veniva dal cammino peggiore
   (`… row › col-… › main-pills › main-pills-wrap › row > col-sm-12 › ul.list-icon
   › li › testo › p`), dove i livelli in più appartengono alla **voce 3**, non a
   questa.
2. **Il caso a colonna piena è già tutto fatto.** 40 nodi su 96 portano già la
   convenzione `row > col-sm-12`; le righe rimaste con un figlio solo sono **32**,
   e il figlio è sempre una `col-*-10 col-*-push-1`. Zero righe nude.
3. **E quelle 32 non si possono fondere senza rompere il modello.** In Figma il
   `maxWidth` di un frame comprende il suo padding, mentre il `left` del CSS
   sposta la colonna senza toglierle larghezza: un nodo solo chiederebbe
   `maxWidth = push + contenuto`. Quel numero esiste (`= content/col-11`,
   verificato alla cifra) ma **`col-11` non è nel markup**, e soprattutto le
   descrizioni di `container/col-{lg,md}-push-1` dichiarano il modello a due nodi
   — *«da usare come paddingLeft della riga»*.

**Consegnato al suo posto** l'unico difetto vero che il censimento ha trovato:
otto firme per una classe Bootstrap, unificate sui due carrier per modo già
documentati, più i due gemelli `sm` che mancavano alla famiglia
(`content/col-sm-10`, `container/col-sm-push-1`). Firme **8 → 2**, 32 catene su 32
alla resa del kit, 200 altezze identiche alla cifra.

> **La voce 6 del piano (le larghezze di colonna letterali) è ora più vicina**: su
> queste cinque schermate il cablaggio è completo, e la forma canonica —
> `sizH: FILL` + `maxWidth` legato al gemello per modo, mai `width` legata con
> `FIXED` — ha ora 32 precedenti invece di 4.

## Voce 3, misurata (03/09): non c'è niente da fare

Il piano chiedeva `ul.list-icon` e sorelle componentizzate, per **−3 livelli**. Censito su
tutte e 200 le bande:

- **223 istanze** di famiglie di lista (183 del set `list`, 28 `box-message-rack-file`, 12
  icone): **la componentizzazione è già fatta**, e i −3 livelli sono già pagati ovunque il
  componente sia usato.
- **109 contenitori `ul` grezzi**, e la maggioranza legittimamente: un `<ul>` è un
  contenitore, e i suoi figli sono già istanze (`list`, `list-item`, `link-lever`,
  `box-message-rack-file`, `chip`).
- Le liste **davvero grezze** (contenitore grezzo *e* figli grezzi) sono **24**, in **sei
  forme**, e **ogni forma ha esattamente un consumatore**: `ul.list-inline` (cerca-mappa),
  `ul.list-file.list-black` (bacheca-messaggio), `ul.list-inline-basic` (conti/carte),
  `ul list-file list-black list-tailback` (documentale), `ul.list-icon` (form-01).
- **`ul.list-icon` sono 4 nodi su una pagina sola** — nel kit la classe compare **2 volte in
  tutto**, una delle quali in un offcanvas.

> Il piano l'aveva nominata perché stava sul **cammino peggiore**, non perché fosse
> frequente. Costruire la famiglia sarebbe costruirla per un consumatore — il precedente di
> `cerca-risultati-luoghi` (13/08) dice di no.

**Correzione all'ordine.** Delle prime tre voci, misurate: la 1 era reale ed è fatta; la 2
non si fa e ha consegnato altro; la 3 è già fatta da tempo. **Il piano era ordinato su un
solo cammino peggiore invece che su un censimento**, ed è per questo che la voce con il
difetto di resa — la 6 — stava sesta.

## Voce A, eseguita (03/09): 14 nodi, e il prerequisito che ha trovato

Diario completo in [`voce-A.md`](voce-A.md). In ordine di quanto correggono il
piano scritto sopra:

1. **La taglia era sbagliata di un ordine di grandezza.** Non «~220 nodi da
   classificare»: su tutte e 200 le bande ci sono **3983 frame strutturali di
   pagina**, di cui **178 monofiglio e nudi** — meno del 5 %. E dei 65 `row` con
   un figlio non-colonna, **61 portano qualcosa** (`pad+bv` 83, `pad` 33, e 12
   il solo allineamento). Il modello e' sano.
2. **Il piano non aveva fatto il passo 2 del suo stesso predicato.** Un `row`
   nomina `.row`: toglierlo perde l'ancora. Misurato kit-side (202 file, token
   `row` esatto): **667 aperture di `.row` su 674 hanno una `col-*` come primo
   figlio, 7 no**, in tre forme sole (`posteid`, `documentale`, il drawer di
   bacheca). Fuori da quelle tre, un `row` con figlio non-colonna e' un'**ancora
   falsa** — e allora si scioglie. **14 nodi**, `dx=dy=dw=dh=0` su tutti.
3. **La regola di eredita' della voce 1 e' giusta a meta'.** Un guscio `FILL`
   con figlio `HUG` non trasmette il FILL: lo consuma. Applicarla ha allargato un
   `link` di **1023 px** — con `dh = 0`, cioe' invisibile al cancello delle 200
   altezze. La regola corretta: **il figlio conserva il proprio sizing**, e si
   scioglie solo se non e' `FILL` su un asse su cui il guscio non lo e' e se il
   nonno allinea a `MIN` dove il figlio non riempie.

**E il giro ha trovato prima una classe piu' grossa, che andava chiusa prima:**
`clip` era l'unico portatore su `main-pills-wrap`, `fieldset`, `tile-row`,
`tile-col`, `col-sm-12`, `testo` — e il kit, misurato dal DOM, da' **visible su
100 elementi su 100**. **1104 ritagli di pagina, 966 tolti** (75 legittimi, 24
con raggio, 39 che sbordano davvero e restano). Fra i 39 ci sono **sei voci di
contenuto nascosto** da misurare, la piu' grossa su `hub-scheda` (`Label` fuori
di 370÷910 px sulle quattro bande).

## Che cosa resta, ri-ordinato sulla misura

| | classe | misura | rischio |
|---|---|---|---|
| ~~**A**~~ **fatta** | `row` con un figlio NON-colonna | **14 nodi**; i 164 rimasti nominano tutti un elemento del kit | ✅ 200 altezze ferme |
| **B** | pin di modo ridondanti (voce 7) | 1162 pin, 21 discordanti | basso |
| **C** | `fieldset` / `box-editable-area` → componente (voce 4) | `fieldset` 12/banda, **0 monofiglio**, 3 firme | medio |
| **D** | `container` + `content` (voce 5) | −1 livello, serve prova controllata | **alto** |
| **E** | i ritagli sui **MAIN di libreria** | non censiti: il perimetro del 03/09 erano i nodi di pagina | medio |

E due code dichiarate dalla voce 6: le **8 catene `p-0`** (dove il carrier è il padding
della colonna, non il clamp) e le **4 righe annidate**, che chiedono la misura kit-side del
proprio contenitore prima di essere toccate.
