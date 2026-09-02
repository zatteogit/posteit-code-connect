# I gusci vuoti — 459 su 33 pagine (26/08)

Rilievo dell'utente, in forma di commenti Figma lasciati stamattina: *«sparito il
contenuto»* (`assistenza-home`) e *«scomparsi...»* (`cerca-mappa-risultati`).
Proiettati i due pin sui nodi, puntano tutti e due allo stesso oggetto: un **FRAME
che porta il nome di un componente, occupa la scatola giusta e non ha figli**.

## La firma

Il predicato che li trova non chiede il kit e non chiede il nome:

```
FRAME · visibile · children.length === 0 · nessun fill visibile · nessuno stroke
      · larghezza > 8 e altezza > 8
```

Un frame che non dipinge e non contiene niente non rende **nulla**: e' un buco della
misura esatta del pezzo che manca. Per questo:

- **il cancello delle 200 altezze non lo vede**, perche' la scatola c'e' ed e' giusta;
- **il diff a blocchi lo vede appena**, perche' al suo posto c'e' lo sfondo di pagina;
- **lo vede l'occhio**, ed e' esattamente quello che i commenti dicono.

## Il conto

**459 gusci su 33 pagine.** Per famiglia (nome del frame):

| nome | n | che cosa manca |
|---|---|---|
| `link/lever` | 64 | il selettore di conto/carta |
| `.atom/button-group/chip/single` | 60 | le chip del filtro di ricerca |
| `button/default/on-light` | 58 | bottoni pieni |
| `Track` | 32 | la pista della progress bar |
| `btn-secondary btn-ellipsis` | 28 | i link della lista assistenza |
| `button/text/default` | 24 | bottoni testuali |
| `button.btn-xs.btn-default.btn-link` | 20 | link-bottone |
| `left` | 18 | (da verificare: puo' essere strutturale) |
| `link/default` · `btn-container *` · `.atom/button-group/chip/multiple` | 16 · 40 · 12 | |
| altri 12 nomi | ~87 | etichette letterali (`Elimina`, `Segna come letto`, …) |

Per pagina (bande sommate): `cerca-spedizioni` 48, `bpol/conti` 44, `bpol/carte` 44,
`bacheca` 42, `cerca-mappa` 36, `assistenza-home` 28, `brand` 28, `home` 23,
`form-privacy` 20, `login` 19, `vol-01` 19, `cerca-risultati-luoghi` 16,
`bacheca-messaggio` 16, `index` 12, `cerca-mappa-risultati` 12, `profilo` 8,
`form-01` 8, `form-02` 7, `documentale` 4, `glossario` 4, `gamma` 4, `landing` 4,
`premium` 4, `cerca-risultati` 4, `a02` 2, `form-esito-01` 3.

## Perche' e' una classe e non 459 casi

Il 25/08 una sessione ne ha chiusi **12 su `form-01`** («eliminate 12/12 shell vuote e
inserite 12/12 istanze Button canoniche»), trattandoli come un difetto di quella
schermata. Il censimento dice che non lo erano: la stessa firma sta su **33 pagine su
50**, e la ripartizione per banda e' quasi sempre **uguale su tutte e quattro** — cioe'
il guscio nasce una volta e viene duplicato con la banda.

> **Un difetto che occupa la scatola giusta e' il piu' longevo che ci sia.** Ogni cancello
> numerico di questo progetto lo conferma: le altezze tornano, i blocchi tornano, la
> struttura c'e'. A dirlo e' solo chi guarda — ed e' la direttiva dell'utente del 19/08
> (*attenzione alle cose che sfuggono alle misure ma non a una comparazione visiva
> accurata*) in forma di conto.

## Come si chiude, e perche' non e' meccanico

Il nome del guscio dice **quale** componente ci va, mai **con che contenuto**: l'etichetta
e' persa. Ricostruirla chiede il kit, pagina per pagina. Quindi:

1. il guscio si sostituisce con un'istanza del componente che il suo nome dichiara;
2. l'etichetta si legge dal markup del kit della **sua** pagina;
3. la scatola non deve muoversi — se si muove, il guscio non era della misura giusta e
   quello e' un secondo difetto.

⚠ Due nomi vanno verificati prima di toccarli, perche' potrebbero essere strutturali e non
gusci: **`left`** (18) e **`col`** (3). `Track` (32) invece e' un difetto certo: la pista
della progress bar senza fill non disegna la barra.

## Primo giro di chiusura (26/08) — 76 su 459, checksum invariato

Chiuse le tre pagine che i commenti nominavano: **`assistenza-home`** (28
`btn-secondary btn-ellipsis`), **`cerca-mappa`** (36 `.atom/button-group/chip/single`)
e **`cerca-mappa-risultati`** (12 `.atom/button-group/chip/multiple`). Ogni guscio
sostituito da un'istanza del componente che il suo nome dichiarava, con l'etichetta
letta dal markup del kit della sua pagina.

**Le 200 altezze sono rimaste identiche alla cifra — 557.250,8827 prima e dopo.** E'
la dimostrazione della classe: il guscio occupava la scatola giusta, quindi nessun
cancello numerico poteva vederlo, e riempirlo non muove un pixel.

> **La larghezza del guscio e' la verifica gratuita.** Ogni guscio portava la
> larghezza che il kit rende (`128 · 199 · 141 · 174 · 153 · 144 · 121 · 117 · 118`
> su `cerca-mappa`); l'istanza ricostruita dall'etichetta e dal padding del componente
> esce **identica al decimo**, `234,5` compreso — la chip selezionata, larga di quanto
> serve al segno di spunta. Un'altezza si azzecca col valore sbagliato; nove larghezze
> diverse che tornano tutte, no.

> ⚠ **`shape=round` non e' «la pillola», e' la chip CIRCOLARE.** Su
> `.atom/button-group/chip/single` la variante `round` ha `padding 2/2` (38×35, la chip
> di una lettera sola) e `default` ha `padding 2/20` — che e' proprio la pillola del kit
> (`.switch/.lever`, `core.css:5844-5911`, raggio 999 sul wrap). Scelta `round` per il
> nome, le nove chip sono uscite **36px piu' strette ciascuna**. Il controllo che l'ha
> smascherata non e' il nome della variante ma il confronto con la larghezza del guscio.

Restano **383 gusci su 23 pagine**: `cerca-spedizioni` 48, `bpol/conti` 44,
`bpol/carte` 44, `bacheca` 42, `brand` 28, `home` 23, `form-privacy` 20, `login` 19,
`vol-01` 19, `cerca-risultati-luoghi` 16, `bacheca-messaggio` 16, `index` 12,
`profilo` 8, `form-01` 8, `form-02` 7, `cerca-risultati` 4, `gamma` 4, `landing` 4,
`premium` 4, `documentale` 4, `glossario` 4, `form-esito-01` 3, `a02` 2.

## Secondo giro (26/08) — `conti` e `carte` svuotate della classe, 459 → 295

Chiusi gli **88** gusci delle due pagine bpol (11 per banda ciascuna). Il checksum delle
200 altezze **non si e' mosso di un centesimo** in tutto il giro: 557.250,8827 prima dei
76 di `assistenza-home`/`cerca-mappa*` e dopo gli 88 di `conti`/`carte`.

| guscio | quante | componente | esito |
|---|---|---|---|
| `link/lever` | 24 | `link/lever` `State=active` sul primo, `enabled` sugli altri | larghezze **esatte** al centesimo |
| `.atom/button-group/chip/single` | 24 | `shape=round`, terza `Selected=true` (il `checked` del markup) | 37×35 = guscio |
| `button/text/default` (Scarica Excel/Pdf) | 16 | `Size=xs, Margin=none`, icona `017a-file-download-m` | 121 e 115 contro 120,14 e 115,03 |
| `link/default` (Filtra / Filtri di ricerca) | 8 | `Has Icon=false`, etichetta per banda | 40 e 111 contro 39,17 e 110,17 |
| `button/icon/on-light` (CTA filtri) | 8 | `Type=secondary`, icona `042a-panorama-m` | 36 a xs·sm, 52 da md |
| Condividi · Copia (solo `conti`) | 8 | **due famiglie**: `button/icon/on-light` a xs, `button/text/default` da sm | 30/38 e 95/78, il kit al decimo |

> **La stessa cosa cambia famiglia col breakpoint, e va bene cosi'.** `Condividi` e `Copia`
> hanno l'etichetta `hidden-xs`: a xs il kit rende **solo l'icona** in una scatola alta 30,
> da sm icona + testo in una alta 36. `button/text/default` non ha un booleano per spegnere
> l'etichetta — quel caso e' **`button/icon/on-light`**. Ogni banda e' un frame a se', quindi
> montare due famiglie diverse non e' un compromesso: e' il modello.

> ⚠ **Due carrier per l'icona, di nuovo.** `setProperties({'Icon Type…': id})` sul bottone
> **non cambia il glifo**: l'istanza interna continua a rendere il default `019a-plus-m`.
> Si scrive la property *e* si fa `swapComponent` sul nodo, e si rilegge. E' la stessa
> trappola gia' pagata sulla X dell'header (13/08) e su `bacheca` (16/08).

> ⚠ **Un'istanza appena inserita puo' nascere `FIXED` alla larghezza della main.** Le otto
> `link/default` sono uscite **142** — la larghezza del componente — con l'etichetta gia'
> giusta: il cablaggio di `Has Icon` era corretto e il difetto era il sizing. Messe a `HUG`
> sono andate a **40 / 111**, cioe' il kit. *Prima di sospettare il cablaggio di una property,
> guarda `layoutSizingHorizontal`.*

> **Il divario di 8px su «Scarica Pdf» era del kit, e ha una causa scritta.** Il guscio dava
> 107 e il kit 115,03: la differenza e' `padding: 4px` per lato, che
> `.btn + .btn-xs.btn-default:not(.btn-cta)` (`core.css:9974`) da' al **secondo** `.btn` della
> riga — la regola posizionale gia' documentata il 05/08. Vale anche per `Copia`, secondo
> della sua riga. *Un residuo costante fra due fratelli identici e' quasi sempre una regola
> che guarda la posizione.*

⚠ Residuo dichiarato: `.atom/button-group/chip/single` rende **37** dove il kit da' **35,03**
(2px), e `button/icon/on-light` non ha una misura da **36** — ha solo 52 e 30 — quindi il CTA
filtri a xs·sm e' fissato sull'istanza, con la ragione nel nome del nodo.

**Restano 295 gusci su 21 pagine**: `cerca-spedizioni` 48, `bacheca` 42, `brand` 28,
`home` 23, `form-privacy` 20, `login` 19, `vol-01` 19, `cerca-risultati-luoghi` 16,
`bacheca-messaggio` 16, `index` 12, `profilo` 8, `form-01` 8, `form-02` 7, `gamma` 4,
`landing` 4, `premium` 4, `documentale` 4, `glossario` 4, `cerca-risultati` 4,
`form-esito-01` 3, `a02` 2.

## Terzo giro (26/08) — `cerca-spedizioni` e `bacheca`, e il primo falso positivo

Altri **60** gusci chiusi. Totale del giorno: **224**. Il predicato grezzo passa da 459 a
**237**, ma 32 di quelli non sono gusci (sotto) → **205 veri**, su 20 pagine.

| pagina | gusci | esito |
|---|---|---|
| `cerca-spedizioni` | 28 | 5 `show-more` per banda (`link/default` + `019a-plus-m`, «Dettagli spedizione») e 2 bottoni pieni («Richiedi» 52, «Partecipa» 36) |
| `bacheca` | 32 | 5 `link/lever` per banda (Tutti · Da fare · Novità · Altro · Avvisi) e 3 link d'azione con icona (`036a-delete-m`, `083a-mail-m`, `051a-forum-m`) |

Larghezze contro il kit: `show-more` **178** contro 177,39; «Richiedi» **112** contro 111,55;
«Partecipa» **107** contro 106,95; i cinque lever **74·91·86·75·83** contro
73,02·90,27·85,70·74,86·82,30. Le 200 altezze restano a **557.250,8827**.

### ⚠ Il primo falso positivo del predicato: `Track`

I 32 nodi chiamati **`Track`** dentro `div.progress.progress-rounded` **non sono gusci**:
sono il frame strutturale largo quanto la pista, e a dipingere e' il **genitore**
(`#EEF0FF`, il colore che il kit da' a `.progress.progress-rounded`); il segmento blu vive
nello SLOT `Segments` accanto. Un frame senza figli, senza fill e senza stroke **puo' essere
corretto**: qui e' un distanziatore.

> **Un predicato che descrive la firma di un difetto descrive anche i sosia di quella
> firma.** Il rimedio non e' raffinare il predicato — «e' strutturale» non e' una proprieta'
> leggibile — ma tenere un elenco **dichiarato** di nomi esclusi, che si allunga solo dopo
> aver guardato il nodo. Da verificare allo stesso modo, prima di toccarli: `left` (18) e
> `col` (3).

⚠ Aperto, trovato di passaggio: il raggio della pista e' **8** in Figma e **24** nel kit.

### Due errori miei, e come si sono visti

> **Un guscio invisibile sostituito da un'istanza torna VISIBILE.** «Segna come letto» e'
> `hidden-xs hidden-sm` (il kit lo nasconde sotto 992) e in Figma il guscio era spento: la
> mia istanza e' nata accesa, cioe' ho aggiunto un bottone dove il kit non ne ha. Le altezze
> non si sono mosse — il bottone e' inline — quindi **nessun cancello numerico lo avrebbe
> detto**. Si vede solo rileggendo `visible` prima e dopo. *Chi sostituisce un nodo eredita
> anche i suoi stati, non solo la sua scatola.*

> **La regola posizionale del `.btn`, terza volta.** «Elimina» usciva 84 contro i 95,55 del
> kit; e' il **secondo** `.btn` della riga, quindi prende `padding: 4px` per lato
> (`core.css:9974`). Con quello va a 92, e i 3,5 che restano sono metriche di testo — lo
> stesso residuo di «Segna come letto» (164 contro 167,03) e «Dal piu' recente» (145 contro
> 148,22), che secondi non sono.

## Quarto giro (26/08) — le mains di `trendy`, e altri due falsi positivi dichiarati

Altri **46** nodi chiusi, e le **200 altezze restano a 557.250,8827, identiche alla cifra**
prima e dopo ogni passo. E' il conto che rende leggibile la classe: un guscio ha *gia'* la
scatola giusta, quindi riempirlo non muove un pixel e **nessun cancello numerico puo'
accorgersi ne' del difetto ne' della correzione**.

| dove | nodi | esito |
|---|---|---|
| `trendy/single` + `trendy/stretch` (**mains**) | 10 | CTA `button/text/on-concept` `Size=xs`, «Scopri l'offerta» + `001b-arrow-forward-m` → **130** contro i 130,16 del kit |
| `home` | 8 | due `.btn.btn-xs.btn-secondary.m-0` per banda: «Vedi tutti» **104** contro 103,69, «Vai alla sezione notizie» **196** contro 195,52 |
| `login` | 16 | due `link/default` («Registrati» **103** contro 102,44, «Hai dimenticato le tue credenziali?» **294** contro 293,78) e due `.btn-responsive` («Accedi» **89/104** contro 88,84/103,53, «Accedi con PosteID» **174/201** contro 173,55/200,33) |
| `form-privacy` | 12 | «Conferma i tuoi dati» **390/202** contro 390/201,8, «Indietro» **390/110** contro 390/109,69, «Salva e continua dopo» **390/249** contro 390/248,5 (`button/text/default` + `047a-inventory-m`) |

> **`insertChild` che si rifiuta con «New parent is an instance or is inside of an instance»
> dice DOVE sta il guscio, non che non si possa riempire.** I tre `button/text/on-concept` di
> `home` non erano contenuto di pagina: stavano nelle **mains** di `trendy/single` e
> `trendy/stretch`, e il censimento per pagina li vedeva perche' li vede attraverso l'istanza.
> Il rifiuto e' stato la diagnosi: cercati nel set, erano su **tutte e dieci le varianti**, e
> una correzione sola le ha chiuse tutte. *Quando una scrittura di pagina viene respinta,
> chiedi a chi appartiene il nodo prima di cercare un'altra leva.*

> ⚠ **E il rifiuto e' costato l'intera chiamata.** `use_figma` e' transazionale: lo script
> riempiva i gusci di `home` *e* poi quelli del trendy, e l'errore sull'ultimo ha annullato
> anche i primi otto — che sembravano falliti per una ragione loro. *Un errore in fondo a uno
> script non e' un errore di cio' che sta in fondo.*

### Altri due falsi positivi, verificati come `Track`

- **`left`** (18 nodi, header, sm·md·lg e **mai a xs**). E' il gruppo di sinistra della testata,
  che su `login`, `form-*` e le pagine slim non ha contenuto: il frame resta vivo **apposta**,
  perche' nasconderlo rompe la simmetria che centra il marchio (regola scritta in `CLAUDE.md`
  il 31/07). Che sia assente a xs e' la conferma: li' `component/header/main/show-left-group`
  e' `false`, quindi non c'e' niente da bilanciare.
- **`col`** (3 nodi, `trendy/single`, sm·md·lg). E' il distanziatore che da' meta' pannello al
  contenuto: nel kit ogni `.row` del trendy ha un solo `col-sm-6` e l'altra meta' e' vuota. E
  anche qui **manca a xs**, dove il kit passa a `col-xs-12`.

> **Due falsi positivi su tre condividono la stessa prova, e non e' il kit: e' la banda che il
> nodo salta.** Un guscio per dimenticanza c'e' a tutte e quattro le bande, perche' nasce da
> una composizione ripetuta; un distanziatore deliberato compare **esattamente dove il modello
> lo richiede** e sparisce dove non serve. La partizione per banda e' un discriminante che si
> calcola **senza aprire il CSS**, e va guardata prima di andare a misurare.

Elenco dichiarato dei nomi esclusi dal predicato: **`Track`** (32), **`left`** (18), **`col`**
(3), e i nodi il cui nome dichiara gia' di essere uno spazio (`separator (spazio: 8 padding +
8 banda)`).

### Seconda meta' del giro: altri 44

| pagina | gusci | esito |
|---|---|---|
| `cerca-risultati-luoghi` | 16 | quattro `.btn.btn-xs.btn-primary` «Dettaglio» per banda, **104** contro 103,69, costante alle quattro |
| `bacheca-messaggio` | 16 | tre CTA icona `.btn-cta.btn-md` **52x52** (`036a-delete-m`, `076a-description-m`, `017a-file-download-m`) e «Scopri di piu'» **126/146** contro 125,97/145,97 |
| `vol-01` | 12 | «Avanti» **85** contro 84,58, «Prosegui» **390/119** contro 390/118,19, «Salva e continua dopo» **390/249** contro 390/248,5 |

⚠ Il conto di `vol-01` era **15** e i gusci veri sono **12**: gli altri tre erano `left`. Un
totale di censimento invecchia appena si allunga l'elenco delle esclusioni — si ricensisce
prima di aprire una pagina, non si riusa il numero della tabella.

> **Una `componentKey` costava 15k token e adesso costa un `grep`.** L'unico modo che avevo di
> risolvere il nome di un'icona era `search_design_system`, che accanto al componente
> restituisce decine di variabili e stili non richiesti. La library espone tutto in una
> chiamata REST (`GET /v1/files/:key/components`, **2932 componenti**): ora sta in
> `scratchpad/ciclo-schermate/chiavi-icone.tsv` e si interroga con
> `tools/gate/chiavi_icone.py <pezzo di nome>`. E' un **cache**, non una verita': chi non
> trova un nome ricarica (`--rifai`), non conclude che l'icona non esista.

### Terza parte: `bacheca` e `myposte-index`, e un compenso che esce allo scoperto

Altri **24**. Su `bacheca`: «Applica e cerca» (`.btn-responsive` + `025a-search-m`) **175/197**
contro 174,05/196,91, e le **otto frecce d'azione** dei tile. Su `myposte-index`: «Vedi tutti»
**104** contro 103,69, «Partecipa» **107** contro 106,95, e il link `show-details` **147** contro
146,75.

> **Un guscio puo' essere PORTANTE, e allora riempirlo bene sposta cio' che stava intorno.** La
> freccia del tile stava in un frame **30x30** — la misura di `button/icon/on-light Size=xs` — e
> il kit da' **24x24** (`.btn.btn-xs.btn-default.btn-link.m-0`). Messa l'icona alla sua misura
> vera, la scatola e' scesa a 24 e il glifo si e' alzato di 3px: perche'
> `component/tile/row/actions-padding-top` valeva **6,64 / 19,81**, cioe' i **9,64 / 22,81**
> misurati dal DOM **meno la centratura del 24 dentro il 30**. Il compenso non era scritto da
> nessuna parte — ne' nel nome del nodo ne' nella descrizione del token, che anzi dichiarava i
> valori del kit. Ritarato a 9,64 / 22,81, con la ragione in descrizione; consumatori: **solo gli
> 8 slot di `bacheca`**, verificato prima di toccarlo. Dopo: dy **9,64 · 9,64 · 22,81 · 22,81**,
> il kit alle quattro bande.

> **Il markup dice quale span esiste, il DOM quale si vede.** Il bottone `show-details` di
> `myposte-index` ne contiene due — `data-obj="collapsed"` con «Mostra saldo» e `data-obj="in"`
> con «Nascondi saldo» — e leggendo il file dall'alto si prende il primo. Reso: il primo misura
> **0x0** e il secondo **146,75**. Avevo gia' scritto «Mostra saldo» con l'occhio aperto; la
> misura ha corretto etichetta **e** icona (`016a-visibility-off-m`). *La regola dell'ancora vale
> sugli stati come sulle classi.*

### Coda: le undici pagine piccole, e la chiusura

Ultimi **38**, e con questi il predicato non trova **piu' niente**: censimento finale su
**200 frame su 200**, a taglio interlacciato (`PARTE = [0,2]` e `[1,2]`), **residui: `{}`**
in entrambe le meta'.

| pagina | gusci | contenuto, contro il kit |
|---|---|---|
| `profilo` | 8 | due `link/default` con freccia **in coda**: «Gestorum nominem» **181** contro 180,11, «Datus tuum gestorum» **196** contro 195,67 |
| `landing` + `premium` | 8 | «Annulla» **109** contro 108,36 e «Conferma i tuoi dati» **202** contro 201,8 |
| `form-02` | 4 | «Prosegui» **390/119** contro 390/118,19 |
| `gamma` · `glossario` | 8 | `show-more`: «Mostra altri» + `019a-plus-m`, **117** contro 116,41 |
| `documentale` | 4 | «Mostra altri risultati» **180** contro 179,11 |
| `cerca-risultati` | 4 | «Mostra altri» **148/167** contro 147,36/166,41 — qui e' un `.btn-responsive`, non un link |
| `a02` | 2 | «Spedisci online» **168** contro 167,36 |

**Conto del giro: 138 nodi riempiti in nove passi, e le 200 altezze ferme a 557.250,8827 —
identiche alla cifra a ogni singolo passo.**

> **Un guscio riempito con l'etichetta sbagliata si vede nella LARGHEZZA, e il controllo e'
> gratis.** Su `a02` avevo scritto «Prosegui» per analogia con `form-02` e `vol-01`: e' uscito
> **119** dove il kit da' **167,36**. Non serviva guardare — il confronto con la misura del kit,
> stampato accanto a ogni scrittura, lo ha nominato subito. L'etichetta vera («Spedisci online»)
> stava in un file che non avevo aperto perche' avevo cercato `a02.shtml`, che non esiste: la
> pagina e' `scheda-concept-a02-elenco-np.shtml`, e la mappa slug -> file sta in
> `scratchpad/pagine.tsv`. *Lo slug del ciclo non e' il nome del file, ed e' scritto da qualche
> parte: cercarlo costa meno che dedurlo.*

> **Il gap di un contenitore vuoto e' un valore che nessuno ha scelto.** I `btn-container-left`
> di `landing` e `premium` avevano `itemSpacing: 4` — invisibile finche' dentro non c'era
> niente. Il kit da' `margin-right: 8` al `.btn-secondary`, quindi 8. Corretto sui 8
> contenitori, con la ragione nel nome del nodo. *Riempire un guscio rende misurabili anche le
> proprieta' del guscio.*

⚠ **Il predicato ora risponde vuoto, e questo non vuol dire che non ci siano piu' segnaposto.**
Restano fuori per costruzione: i nodi con un fill o uno stroke (che il predicato scarta), quelli
sotto 8x8, quelli **invisibili**, e le quattro classi dichiarate (`Track`, `left`, `col`, i
distanziatori che si nominano). Un censimento chiuso e' la fine di *questa* domanda, non della
ricerca.

## Coda: i commenti che la chiusura dei gusci ha reso leggibili (26/08)

Chiusi i gusci, due dei commenti aperti dell'utente sono diventati misurabili.

### «check numero dots (vale ovunque)» — un difetto su 70

Censimento kit (`tools/gate/puntini_kit.mjs`, 50 pagine x 4 bande) contro i 200 frame: il numero
di puntini e' il numero di **pagine** del carosello, non di card. **Combaciano quasi tutti** — hero
5 su tutte e 20 le bande di `banner`/`home`/`landing`/`premium`/`milano-cortina`, `scheda-default`
11/6/4/4, `brand` 2,7 / 2,4 / 2,3 / 2,3, `home` 3,2,7 / 2,2,4 / 2,3 / 2,3, `a02` 4/2/2/2.

Un solo difetto: **`myposte-index` a xs aveva 2 puntini dove il kit ne rende 4** («Potrebbe
interessarti», 4 slide e una visibile sotto 768). Corretto.

> **Il nome di `mainComponent` e' il nome della VARIANTE, non del set.** Filtrando su
> `mainComponent.name` il censimento non trovava **nessun** puntino dell'hero: la sua main si chiama
> `breakpoint=sm-lg`. Il confronto giusto e' `mainComponent.parent.name` quando il parent e' un
> `COMPONENT_SET`. Non fallisce — risponde «assente», che su un censimento di completezza e' la
> risposta piu' pericolosa.

> **I figli EREDITATI di uno slot non si clonano.** Per aggiungere i due puntini mancanti,
> `clone()` sul figlio ereditato fallisce con «Node not found» anche ri-risolvendo l'id. Si crea
> un'istanza della sua **main** e la si appende: il primo `append` materializza lo slot e
> **rigenera gli id dei fratelli**, quindi il secondo va in una chiamata a parte.

### «icona ancora sbagliata» — e i due carrier non si comportano allo stesso modo

Il kit da' `001b-arrow-forward-m` in coda al «Contatta» di `myposte-index`
(`myposte/index.shtml:75-84`). La **main** di `box-message/head-my-poste` ce l'aveva gia' giusta su
entrambe le varianti: a portare il `+` erano gli **override delle istanze di pagina** — sm e lg sul
`button/text/on-concept`, xs e md sul `button/icon/on-light`.

> **La regola dei due carrier vale, ma non allo stesso modo per tutte le famiglie.** Su
> `button/text/default` (form-privacy) la sola `setProperties({'Icon Type'})` aveva cambiato anche
> il nodo; su `button/icon/on-light` (bacheca-messaggio) **no**: property giusta, glifo ancora al
> `+`, su 12 nodi. E la rilettura che lo dice non e' quella della property — e' quella del
> `mainComponent` dell'istanza annidata. *Si scrivono tutti e due e si rilegge il NODO, sempre.*

> **Un censimento sul glifo va filtrato su `Has Icon`.** La prima passata trovava **509** bottoni col
> `+` su meta' dei frame: quasi tutti hanno `Has Icon=false`, cioe' il `+` e' il default della
> property e non disegna niente. Filtrando sull'icona accesa il numero crolla, e i casi veri
> saltano fuori. *Contare i portatori non e' contare cio' che si vede.*

⚠ Aperti, misurati: il «Contatta» rende **30x30** a xs e md dove il kit da' **34x30**; e le CTA
delle card di `landing`/`premium` (`Card/reactive/icon` e `Card/picture/default`) portano l'etichetta
di default «Button» col `+` dove il kit da' **«Button label» senza icona, 123,27x36**
(`cards-reactive-basic-01`, `cards-picture-01`) e, sulla card di mezzo, `.btn-xs.btn-default` con la
freccia a **111,27**. Sono **main condivise**: il conto dei consumatori va fatto prima.

### Le CTA delle card: «Button» col `+` dove il kit ha «Button label» senza icona

Trovate dal censimento del `+` (sopra), su `landing` e `premium`. Il kit:

| include | bottone | reso |
|---|---|---|
| `cards-reactive-basic-01` (card 1 e 3) | `.btn.btn-xs.btn-primary` «Button label», **niente icona** | **123,27 x 36** |
| `cards-reactive-basic-02` (card 2) | `.btn.btn-xs.btn-default` + `001b-arrow-forward-m` in testa, «Button label» | **111,27 x 36** |
| `cards-picture-01` | `.btn.btn-xs.btn-primary` «Button label», niente icona | **123,27 x 36** |

Corretto: le main `picture/default` e `reactive/icon` portano ora l'etichetta del kit senza icona; su
`landing` e `premium` le tre card reactive per banda sono a **124 · 112 · 124** contro
123,27 · 111,27 · 123,27. **200 altezze a delta 0** dopo ognuno dei tre passi.

> **Correggere la main non basta quando l'istanza ha un override, e il censimento non lo dice.** Le
> card di `landing` portavano `Has Icon=true`, `Label Text=Button` e `Size=xs` **sull'istanza**: dopo
> aver corretto `reactive/icon` non si e' mossa una virgola, e la larghezza restava 116. Le card
> `picture/default` invece ereditavano, e la stessa correzione le ha sistemate tutte. *Prima di
> decidere il tier, leggi le property dell'ISTANZA, non solo quelle della main.*

> **Il `Margin` di `button/text/*` vale 8px di larghezza**, e con `Margin=default` la card di mezzo
> usciva **120** invece di 112. Il kit da' `padding: 2px 0` — nessun margine orizzontale — quindi la
> variante giusta e' `Margin=none`. Un asse che si legge come «spaziatura esterna» qui e' larghezza
> del bottone.

## La barra filtri di `cerca-mappa` (26/08) — «check arrows e sfumatura»

Il commento chiedeva di controllare frecce e sfumatura; il giro ne ha trovate **quattro** cose, e
la prima l'aveva mancata il mio stesso censimento.

> ⚠ **Il pavimento `> 8x8` del predicato nasconde i gusci COLLASSATI.** Il bottone «Filtri» era un
> `FRAME:button/default/on-light` **1x35**: vuoto, visibile, senza fill — un guscio a tutti gli
> effetti, invisibile al censimento perche' largo 1px. Rifatta la passata con il predicato
> complementare (`(w<8 && h>8) || (h<8 && w>8)`) su 200 frame su 200: **8 gusci collassati veri**
> (il «Filtri» su `cerca-mappa` e `cerca-mappa-risultati`, quattro bande ciascuno). Tutti gli altri
> hit sono **distanziatori che si dichiarano nel nome** (`slick-list margin-bottom (4 …)`,
> `col-sm-12 (.collapse chiuso: resta 1px…)`, `cart-detail (riga vuota, 1px)`). *Un predicato con
> una soglia e' un predicato con un punto cieco, e la soglia va interrogata, non solo dichiarata.*

Fatti del kit da non ri-derivare (`assets-da/app/cerca/css/cerca.css`, misurati dal DOM a 4 bande):

| | xs (<768) | sm | md | lg |
|---|---|---|---|---|
| `.container-slider-search` | 414 @0 | 744 @12 | 803,33 @110,33 | 970 @115 |
| `.content-filter-button` | 110, margini 10/10 | 100, margini **50**/10 | 100, 0/10 | 100, 0/10 |
| `.content-filter-slider` | `calc(100% − 137)` = 277 | 515 | 680 | 850 |
| `.slick-prev` (36x36) | fuori schermo | left −150 | −180 | −198 |
| `.slick-next` (36x36) | **display:none** | right −57 | −82 | −98 |
| `::after` (40x35) | **display:none** | right **50**, top 3 | right 0, top **0** | right 0, top 3 |

Il bottone e' `.btn.btn-xs.btn-secondary` + `063a-map-m` a **100,03 x 35** — 35, non i 36 di
`Size=xs`, perche' `.btn-filter-search` dichiara `height: 2.1875rem`.

> **Le due sfumature sono legate allo STATO delle frecce, non al breakpoint.**
> `:has(.slick-prev.slick-disabled)::before { display: none }`: al caricamento la prev e'
> disabilitata, quindi **la sfumatura sinistra non si rende mai** nello stato di default. Modellare
> «due sfumature simmetriche» sarebbe stato ragionevole e sbagliato.

> **Su `cerca-mappa-risultati` le frecce esistono a sm e basta**, perche' le sue **tre** chip
> stanno in 680 e slick non le crea; e le sfumature non ci sono a nessuna banda, spente da
> `.content-slider-item-selected`. *Lo stesso blocco su due pagine rende diverso, e il
> discriminante e' il contenuto, non la classe.*

> **`col-md-push-1` su una `col-md-10` E' la centratura**, e sommarci un `paddingLeft` la conta
> due volte. `cerca-mappa` centrava e usciva giusta; `cerca-mappa-risultati` centrava **e** aveva
> il padding legato a `container/col-md-push-1`, e finiva 28,5px piu' a destra. Tolto il padding,
> tenuta la centratura, con la ragione nel nome del nodo.

Creata **`tech/grid/width/container/col-md-10`** (alias `container/col-12` a xs·sm,
`container/col-10` da md), gemella di `content/col-md-10` e `container/col-md-push-1`: la colonna
era legata a `container/col-10` a tutte le bande e a sm rendeva **620** dove il kit da' **744**.
E il `p-0` e' stato modellato azzerando il padding del `container` del blocco, cosi' il box della
colonna coincide con quello del container (+24).

**Esito**: pista a **130 · 172 · 220,5 · 225** contro 130 · 172 · 220,33 · 225 e larghezze
277 · 515 · 680 · 850 esatte; frecce e sfumatura al pixel su tutte le bande che le hanno; **200
altezze a delta 0** e le due schermate chiuse ferme.
