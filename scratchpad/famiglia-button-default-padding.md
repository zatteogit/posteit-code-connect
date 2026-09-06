# `button-default`: il kit ha TRE padding orizzontali, Figma ne applica UNO (03/09)

Trovato aprendo la voce di sistema che il cancello visivo di `scheda-default` aveva
lasciato in coda — «69 bottoni su 9 pagine col contenuto di default dello slot». Quella
voce era **falsa** (v. §1), e ri-misurandola è saltato fuori questo, che è un difetto
vero e più largo.

**Stato: MISURATO, non eseguito.** La correzione tocca 165 istanze su 13 pagine, quasi
tutte chiuse a Σ 0, ed è un giro di famiglia: qui c'è la misura, il perimetro e la
ragione per cui il carrier esiste già a metà.

---

## 1. La voce che l'ha aperto era falsa, e il predicato lo dichiarava

Il diario di `scheda-default` chiudeva con: *«69 bottoni su 9 pagine portano a lg il
contenuto di default dello slot mai autorato — la firma è `Label Text === "Button"` e
`Has Icon === true` insieme»*.

Ri-censito con `figma.skipInvisibleInstanceChildren = false`, i nodi con
`Label Text === 'Button'` sono **160 sulla sola parte 0** del taglio — ma
`absoluteRenderBounds` è `null` su **159 su 160**: sono i secondi bottoni dello slot
`Bottoni`, spenti **per contratto**, cioè il default che il consumatore ha correttamente
scartato. Filtrando su ciò che RENDE, la popolazione è **4 nodi su 3 pagine**:

| | banda | etichetta resa | etichetta del kit |
|---|---|---|---|
| `a03` | sm | «Button» | **«Acquista con operatore»** |
| `b01` | xs · sm | «Button» | **«Scopri di più»** |
| `b03` | sm | «Button» | **«Acquista con operatore»** |

Corretti in una passata (widths 84 → 197 · 122 · 122 · 197), **200 altezze identiche alla
cifra su tutte e quattro le parti**: le tre pagine sono chiuse a Σ 0 e restano tali,
perché a sm i due bottoni erano già inline in una colonna larga abbastanza e a xs erano
già impilati.

> **Un predicato che non filtra su ciò che RENDE conta il materiale morto insieme a quello
> vivo — e qui il rapporto è 40 a 1.** La regola è scritta nel diario da settimane; la voce
> che ne è nata l'ha ignorata, e il numero (69) era abbastanza plausibile da non far
> sospettare nulla. *Una voce di backlog con un numero dentro va ri-censita prima di
> eseguirla*: sesta volta, e stavolta il numero era gonfio di quaranta volte.

⚠ **La firma giusta per questa classe non è `Label Text === "Button"`**: è quella
congiunzione **più** `absoluteRenderBounds !== null`. Senza il secondo termine il
censimento descrive lo slot, non la pagina.

---

## 2. Il kit: tre padding, e a sceglierli non è solo la classe

Le regole, in `core.css`:

| selettore | riga | padding |
|---|---:|---|
| `.btn-xs.btn-default:not(.btn-cta)` | 9967 | `2px **0**` |
| `.btn + .btn-xs.btn-default:not(.btn-cta)` | 9974 | `2px **4px**` |
| `.btn-responsive.btn-default` (bande xs e sm) | 13494 · 13705 | `2px **8px**`, raggio 10 |
| `.btn-default` base (md·lg, e `.btn-responsive` da md) | — | `2px **24px**` |

La seconda è una regola sul **fratello adiacente**, e la trappola è già scritta qui
(05/08): *«un confronto fra due fratelli non isola niente in un kit che ha regole sui
fratelli»*. Un grep sul markup la approssima e basta — il fratello adiacente nel DOM non è
il tag precedente nel file. Quindi si misura il **reso**: `tools/gate/sonda_btn_default.mjs`,
50 pagine × 4 larghezze, **502 `.btn-default` resi**, base in
`scratchpad/btn-default-padding.json`.

Tolti i `.btn-link` (242, che sono `building-block-link` e hanno la loro ancora):

| caso | padX | h | resi | pagine |
|---|---:|---:|---:|---:|
| `.btn-xs.btn-default` **da solo** | **0** | 36 · 30 | **164** | 9 |
| `.btn-xs.btn-default` **dopo un `.btn`** | **4** | 36 · 30 | **64** | 6 |
| `.btn-responsive.btn-default` a **xs·sm** | **8** | 36 | **10** | 5 |
| `.btn-responsive.btn-default` da **md** | 24 | 52 | 10 | 5 |
| `.btn-default` base (form) | 24 | 52 | 12 | 3 |

---

## 3. Figma: il carrier esiste già, e si chiama `Margin`

`button-default` (`9175:60198`, page Action, 32 varianti) ha gli assi
`Size · Margin · State · Icon Position · Full Width At Xs`. Il padding orizzontale è la
**somma di due wrap annidati**, e leggerne uno solo dà un numero sbagliato:

| variante | catena | padX |
|---|---|---:|
| `Size=default, Margin=default` | wrap 16 + wrap 8 | **24** ✓ |
| `Size=xs, Margin=default` | wrap 0 + wrap 4 | **4** |
| `Size=xs, Margin=none` | wrap 0 + wrap 0 | **0** |

Cioè **due dei tre casi del kit hanno già la loro variante**, e la scelta è per istanza.
Manca solo il terzo: **`.btn-responsive` a xs·sm chiede 8, e nessuna variante lo porta.**

> **Prima di progettare un carrier, guarda se l'asse c'è già con un altro nome.** `Margin`
> non suona come un asse di padding, e per mezz'ora ho cercato dove aggiungere una taglia:
> il valore `none` esisteva, portava esattamente lo `0` del caso maggioritario, e a
> mancare non era il modello ma **chi lo usa**.

---

## 4. La ripartizione è INVERTITA, ed è il difetto vero

Istanze **rese** di `button-default` sulle 200 bande: **183** — 165 a `Size=xs` e 18 a
`Size=default`. Le 18 a `Size=default` combaciano col kit al centesimo (174 contro 173,97;
259 contro 258,94). Le 165 a `Size=xs`:

| | padX | Figma | kit |
|---|---:|---:|---:|
| `Margin=default` | 4 | **133** | 64 |
| `Margin=none` | 0 | **32** | 164 |

Per pagina e banda (kit `solo/dopo/responsive` contro Figma `none/default`):

| pagina | kit | Figma | verso |
|---|---|---|---|
| `home` | **17/0/0** | 0/10 | ogni bottone è **8 troppo largo** |
| `brand` | 11/2/0 | 0/9 | idem |
| `cerca-risultati` | 3/2/0 | 0/5 | tre su cinque |
| `serv-online-spedizioni` | — | 0/4 | da verificare |
| `bpol/conti` · `bpol/carte` | 3/2 · 2/1 | 4/0 · 2/0 | **verso opposto**: qualcuno è 8 troppo stretto |
| `gamma` | 0/5/1 | 0/5 | i cinque sono giusti, il sesto è il responsive |
| `landing` · `premium` | — | 0/4 `none` | etichetta `Button label`: contenuto, non padding |

> **Un padding sbagliato qui non muove nessuna altezza: cambia solo la LARGHEZZA, e si vede
> solo se il testo va a capo.** È la classe «difetto di sola larghezza», invisibile alle 200
> altezze e alle fasce, e quasi invisibile al diff a blocchi su un bottone corto. Per questo
> sopravvive su schermate chiuse a Σ 0 — e per questo va corretta con il join, non a occhio.

---

## 5. Che cosa serve per eseguirla

1. **Il join per nodo**, che il join per etichetta non chiude da solo: su
   `cerca-risultati` cinque bottoni hanno la stessa etichetta e il kit ne dà tre `solo` e
   due `dopo` — la disambiguazione è **posizionale** (l'i-esima occorrenza nell'ordine del
   documento), non testuale.
2. **La mappa delle famiglie**: i conteggi non tornano (kit 17 contro Figma 10 su `home`)
   perché una parte dei `.btn-xs.btn-default` del kit in Figma è modellata da
   `building-block-link` o da `button-text-*`. Su `index`, `menu` e `posteid` Figma ha
   **zero** `button-default` dove il kit ne ha 1-2.
3. **La decisione sul terzo caso** (`.btn-responsive`, padX 8, 10 nodi su 5 pagine — `gamma`,
   `menu`, `a03`, `b01`, `b03`, solo xs e sm). Un valore nuovo sull'asse `Margin` è la forma
   che costa meno; l'override del padding sull'istanza sarebbe il letterale nascosto che
   questo file scarta.

**Perimetro dell'esecuzione**: 13 pagine, di cui `home`, `brand`, `cerca-risultati`,
`gamma`, `conti`, `carte`, `landing`, `premium`, `a03`, `b01`, `b03`, `index`,
`serv-online-spedizioni` — **tutte chiuse**. La verifica è che le 200 altezze non si
muovano (un padding orizzontale non impagina) **e** che le larghezze rese combacino col kit
bottone per bottone.

---

## 6. Eseguita (04/09) — 96 nodi, zero pixel

**Stato: CHIUSA** per la parte eseguibile. Cancello delle 200 altezze **identico riga per
riga** al baseline dopo ognuno dei tre interventi — quattro parti a
167 650,6424 · 130 525,0096 · 129 174,3335 · 128 995,4197, impronte FNV
3722701944 · 3799039282 · 3548158092 · 3036692565.

| intervento | nodi | verso |
|---|---:|---|
| `Margin` per posizione sui consumatori | **85** | home −36 · brand −26 · cerca-risultati −12 (default→none); conti +7 · carte +4 (none→default) |
| override di padding 4/4 tolti dalla radice | **11** | conti 7 · carte 4 |
| `Margin=responsive` legato per modo | **13** | a03 · b01 · b03 · gamma, xs·sm·md·lg |

**Larghezze rese contro il kit, dopo**: home «Consulta l'offerta» 148 contro 147,2 ·
«Lorem ipsum eius» 149 contro 148,81 · «Leggi la notizia» 132 contro 131,61; brand e
cerca-risultati 122/114 contro 121,97/113,97; conti «Scarica Excel» 121 contro 120,14,
«Scarica Pdf» 115 contro 115,03, «Condividi» 95 contro 94,13, «Copia» 78 contro 77,38;
a03/b03 xs·sm **205** contro 204,3 e md·lg 259 contro 258,9; b01/gamma **130** contro 130,0.
Tutte entro **0,9**, che è l'arrotondamento della scatola del TEXT.

### Il carrier era la posizione, e in Figma si legge senza trasportare il kit

Il join geometrico non è servito. Nel kit il discriminante fra `padding: 2px 0` e
`2px 4px` è il **fratello adiacente** (`.btn + .btn-xs.btn-default`), e in Figma la stessa
domanda si fa sull'albero: *dentro il contenitore, un fratello precedente contiene un
bottone?* La regola è locale, quindi la correzione si calcola dove si applica — e i
conteggi del kit (`home` 17/0, `brand` 11/2, `cerca-risultati` 3/2, `conti` 3/2,
`carte` 2/1, `gamma` 0/5, `serv-online-spedizioni` 0/4) restano la **guardia**, non
l'input: la passata si rifiuta se la ripartizione che calcola non è quella misurata.

⚠ **Ma il fratello va cercato dopo aver risalito i wrapper monofiglio.** In Figma
«Scarica Excel» e «Scarica Pdf» stanno in due FRAME grezzi separati, mentre nel kit sono
fratelli adiacenti: fermandosi al genitore diretto, il secondo risulta «da solo» e la
regola sbaglia su 8 nodi. Si risale finché il nodo è **figlio unico di un FRAME grezzo**
— mai attraverso uno SLOT o un'INSTANCE, che è dove il contenuto cambia proprietario.

### Il compensatore era un letterale sull'istanza, e il nome del nodo lo dichiarava

Portati i due «Scarica Pdf» a `Margin=default`, la larghezza è uscita **123 contro i 115,03
del kit**: +8 esatti. Il padding della variante si sommava a un **override di 4/4 sulla
radice dell'istanza**, e il nome del nodo lo diceva per esteso — *«button/text/default
(padding 4/4: è il secondo .btn della riga — .btn + .btn-xs.btn-default:not(.btn-cta),
core.css:9974)»*. Qualcuno aveva già trovato questo stesso difetto e l'aveva chiuso col
valore scritto a mano invece che con la property che esisteva per portarlo.

> **Due errori che si annullano, in forma di carrier: il valore era giusto e il
> portatore no.** Con `Margin=none` (padX 0) più l'override (4/4) la larghezza totale
> combaciava col kit, quindi nessuna misura poteva vederlo — e la mia correzione l'ha
> reso visibile *sembrando* una regressione. Gli override sono **11**, tutti su conti e
> carte, tutti `4/4` contro `main=0/0`: si tolgono scrivendo **il valore della main**,
> perché azzerare non toglie un override, ne crea uno.

> **Il nome del nodo portava anche il nome VECCHIO del set** (`button/text/default`, che
> nel file non esiste più): la firma di un intervento fatto quando la famiglia si chiamava
> così. Rinominati a `button-default`.

### Il terzo caso: 4 varianti e una variabile per modo

`Margin` ha ora **tre** valori. `responsive` esiste per `Size=xs` × i quattro `State` ×
`Icon Position=default` × `Full Width At Xs=false` — **4 varianti**, che è esattamente la
forma delle sorelle `Margin=default`: il set era **già parziale** (32 varianti su 64
combinazioni possibili), quindi realizzare solo ciò che il codice usa è la sua convenzione,
non un'eccezione.

Il carrier del valore è **`component/button/group/responsive-margin`** (STRING per modo:
xs·sm → `responsive`, md·lg → `default`), gemello di `responsive-size` che porta già `Size`
sulle stesse istanze. Con le due legate insieme una sola istanza esprime la rampa del kit
— padX 8 con h 36 sotto 992, padX 24 con h 52 sopra — e il letterale per banda sparisce.

⚠ `clone()` perde i `componentPropertyReferences` dei discendenti: rimessi **per percorso**
con la guardia `rimessi === attesi` (3 su 3 per variante). E la griglia del set si estende
in due passi — prima `resize`, poi `gridColumnCount`, poi `gridColumnSizes`, che è
vincolato al conteggio.

### Il template dichiarava un'ancora falsa

`button-text-default.figma.ts` (che punta a `button-default`: il nome del file è quello
vecchio) mappava `Margin=none` → **`m-0`**. È un'utility di **margine**, ortogonale, che
nel kit sta su alcune istanze e non su tutte quelle a padding 0: emetterla per ogni bottone
primo della riga stampa una classe che il kit non ha. La mappatura giusta non emette niente
per `default` e `none` — **il padding lo dà la cascata, non il markup** — ed emette
`btn-responsive` per il terzo valore, che è l'unico dei tre a essere davvero una classe.

### Che cosa resta, ed è la mappa delle famiglie

I conteggi kit e Figma non coincidono, e la differenza è dove il kit ha un
`.btn-xs.btn-default` che Figma modella con un'altra famiglia (o non modella):

| pagina | kit | Figma |
|---|---:|---:|
| `home` | 17 | 10 (8 a xs·sm) |
| `brand` | 13 | 8-9 |
| `posteid` | 2 | **0** |
| `menu` | 1 (responsive) | **0** |
| `b01` md·lg | 1 (responsive) | **0** |
| `gamma` sm | 6 | 5 |

Non è un difetto di padding: è il punto 2 del piano di questo diario — *la mappa delle
famiglie* — e va misurato per nodo, non per conteggio.


## `gamma` sm: il bottone acceso, e l'etichetta che le altre bande avevano già (04/09)

Della mappa delle famiglie qui sopra, una riga è stata eseguita: `gamma` sm rendeva **5**
`.btn-default` dove il kit ne dà 6. Il sesto era nello slot `Bottoni` — un `button-default`
**spento** col contenuto di default mai autorato (`Label Text = ”Button”`, `Size=default`),
la firma già nota alla quinta occorrenza. Acceso e portato a `Size=xs, Margin=responsive`:
rende **130×36** contro i **129,97×36** del kit.

> **Sicuro perché lo dice l'aritmetica della riga, non la banda.** Lì i due bottoni chiedono
> `144,69 + 4,5 + 129,97 = 279` in un container da 410: ci stanno **affiancati**, quindi il
> `.btn-container` resta 68 e accendere il secondo non muove l'altezza. Su `menu` gli stessi
> due ne chiedono 281 in un container da **193** e il kit li **impila** (`.btn-container` alto
> **104** a xs *e* sm, contro i 60 e 52 di Figma): lì la stessa correzione cambia la geometria
> e va fatta nel giro della schermata. *La correzione è a costo zero su una banda e apre un
> giro su un'altra, e a deciderlo è se la somma entra.*

E l'etichetta era **«Acquista online»** dove il kit (`gamma.shtml:301`) dice **«Spedisci
online»** — e lo dicevano già le altre tre bande. *L'incoerenza fra bande della stessa pagina è
il rilevatore che non chiede il kit*; il kit è servito solo a dire quale delle due avesse
ragione. Corretta: il bottone passa da 147 a **145** contro i 144,69 del kit, a pagina
invariata.

⚠ Resta il **gap** fra i due: Figma ne mette 8 dove il kit ne rende **4,5** — voce 5-ter di
`RESIDUI.md`, che è un giro di famiglia su `button-group` e non una coda di questo.
