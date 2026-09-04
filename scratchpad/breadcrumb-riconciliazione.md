# Il residuo delle breadcrumb — chiuso il 12/08

Richiesta dell'utente: «appena puoi risolvi il residuo delle breadcrumb». Era il **−1 a md**
che restava su `form-02`, `approfondimento` e `glossario` dopo averle chiuse, annotato tre
volte come «metrica di line-box inline, non un valore da modellare». **Era un valore da
modellare**, ed era il sintomo di uno stato del kit che Figma non usava su nessuna pagina.

Esito: le tre schermate vanno a **Σ0** (`glossario` a parte, v. sotto), e con loro `form-01`
e `banner`. **Cinque schermate a delta zero sulle quattro bande.**

## Che cosa succede davvero a md

Le 38 breadcrumb del kit hanno **una sola** combinazione di classi, ripetuta identica:
`breadcrumb breadcrumb-xs-trim-a breadcrumb-sm-trim-a breadcrumb-md-trim-b`. Sembrano tre
stati per breakpoint e **ne rende uno solo**, ma non è quello che credevo.

`breadcrumb-md-trim-b` (`core.css:14224`) sta dentro `@media (min-width:992px) and
(max-width:1199px)` — **banda chiusa** — e dice:

```css
.breadcrumb.breadcrumb-md-trim-b li + li:not(:last-child) span[data-trim=trim] {
  display: inline-block; vertical-align: middle;
  max-width: 60px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
```

Il `max-width: 60px` era già modellato (`component/breadcrumb/item/max-width`,
9999·9999·**60**·9999, portato dal frame `label-clamp`). **`vertical-align: middle` no.**
Un inline-block alto 24 allineato a metà dentro una line box di 24 la fa crescere a
**25,1875** e spinge in basso di **1,1875** sia l'etichetta sia il separatore `::before`,
che sta nello stesso `<li>`. La `<ol>` passa da 33 a **34,1875**.

Misurato dal DOM su `approfondimento`, `glossario` e `a01` a 414·768·1024·1334
(`scratchpad/breadcrumb-trim.mjs`):

| | 414 | 768 | 1024 | 1334 |
|---|---|---|---|---|
| `.breadcrumb` | 0 (contenitore `hidden-xs`) | 0 (`hidden-sm`) | **34,1875** | 33 |
| `<li>` con `data-trim` | — | — | **25,1875** | 24 |
| suo `<span>` | — | — | 24 `inline-block/middle` | 17 `inline/baseline` |

> **La discesa non dipende dal troncamento.** `Mutui` misura 38,7 e `Pacchi` 45,3 — sotto i
> 60px, quindi l'ellissi non compare — e scendono lo stesso: la regola cambia il **display**,
> non solo la larghezza. Un modello che accendesse il trim «solo dove il testo non ci sta»
> sarebbe giusto sull'ellissi e sbagliato sull'altezza.

Portato da **`component/breadcrumb/item/trim-descent`** (`13484:38`, Responsive,
0 · 0 · **1,1875** · 0) legato al `paddingTop` delle quattro varianti `trim=true` di
`.atom/breadcrumbs-item`. Il padding sulla radice, non su `label-clamp`: nel kit scende
anche il separatore.

## L'asse c'era e non lo usava nessuno

`trim` esisteva come asse variante dal 06/08. **Zero delle 74 voci breadcrumb delle pagine
d'esempio lo aveva a `true`.** Il modello era completo e inerte.

Acceso sulle **32 istanze** che nel markup portano `span[data-trim=trim]` — 15 pagine ×
2 bande (md e lg), più la seconda voce di `glossario`. A lg `trim=true` non fa nulla
(`max-width` 9999, discesa 0) ed è giusto così: **`trim` dichiara l'attributo del markup,
il breakpoint lo governano le variabili per modo.**

## Il censimento che ne è uscito: 30 frame su 200 non dicevano quello che dice il kit

Costruito l'atteso **dal markup** (`scratchpad/breadcrumb-atteso.json`: etichetta, `first`,
`current`, `trim`, e le bande in cui il contenitore non è `hidden-*`) e confrontato coi 200
frame. **30 differenze**, di cui il trim era solo una parte:

| difetto | frame | esito |
|---|---|---|
| `trim` mai acceso | 32 istanze | acceso |
| `scheda-default`: voci **segnaposto** `Livello`/`Foglia` | 2 | → `Pacchi` (trim) / `PosteDelivery Standard` |
| `hub-indice`, `hub-scheda`: **tre** voci dove il kit ne ha due | 4 | tolta l'intermedia, `Foglia` → `Hub Content` |
| `brand`: breadcrumb che **il kit non ha** (0 occorrenze in `brand.shtml`) | 2 | spento (−48 a md e lg) |
| prima voce con `first=false`, cioè col separatore davanti | 12 (`bacheca`, `conti`, `carte`, `vol-01`) | `first=true` |
| `conti`/`carte` a **xs**: le tre voci segnaposto | 2 | → `My Poste` / `Conti`·`Carte` |
| `a03`·`a04`·`a05`: ultima voce diversa dal kit | 6 | allineata al kit (v. sotto) |
| `profilo` e `bacheca-messaggio` a xs·sm: breadcrumb **assente** | 4 | 📐 aperto |

Verifica in call pulita: **30 → 4**, e i 4 sono l'unico difetto strutturale rimasto.

> **Un asse che nessuno usa non è un modello, è un'intenzione.** La descrizione del set
> diceva «il modello è completo e NON manca un asse breakpoint» — vero — e da lì avevo
> concluso che non ci fosse niente da fare. La domanda che mancava non era *«il componente
> sa fare X?»* ma *«qualcuno gli chiede X?»*. Fra le due c'è un censimento delle istanze.

> **Il residuo che ho archiviato tre volte come «metrica del testo» era la firma di uno
> stato mancante.** «Piccolo» e «senza causa» non sono la stessa cosa: la regola del progetto
> dice che un residuo si chiude quando è *nominato*, e «metrica di line-box» non nomina
> niente — è il nome della categoria, non della causa. La causa (`vertical-align: middle`
> dentro una banda chiusa) si è vista solo stampando `display` e `verticalAlign` **dello
> `<span>`**, cioè due livelli sotto il nodo di cui misuravo l'altezza.

### ⚠ Un difetto del kit riprodotto di proposito

In `a03`, `a04`, `a05` l'ultima voce del breadcrumb dice **`PosteDelivery Standard`** mentre
l'`<h1>` della stessa pagina dice `Creami EXTRA WOW 50`, `Offerta Luce e Gas`,
`Creami EXTRA WOW 300`. È copia-incolla nel kit, e Figma aveva le etichette **coerenti**,
cioè più sensate. Allineate al kit perché il criterio dichiarato è la fedeltà di resa e il
cancello visivo confronta con quello screenshot — ma è una scelta, non una misura: **basta
un `setProperties` per tornare indietro** se si preferisce tenere le etichette coerenti e
segnalare il difetto a chi possiede il kit.

## 📐 Aperto: il breadcrumb non c'è a xs·sm su `abstract/default-12col`

`profilo` e `bacheca-messaggio` hanno il contenitore `col-sm-7` (`col-sm-7 col-md-8` per
`profilo`) **senza `hidden-*`**: nel kit il breadcrumb si vede a tutte e quattro le bande.
In Figma le varianti `breakpoint=xs` e `breakpoint=sm` di `abstract/default-12col`
(**3155:74312**) non contengono affatto il nodo, e le due pagine lo perdono.

La visibilità a xs è una proprietà **della pagina**, non del breakpoint: 29 pagine su 34 la
nascondono, 5 (le MyPoste) no. Oggi è cablata nella variante. Il modello giusto è un
booleano sul set — ma va costruito misurando le due pagine, cioè al loro turno del ciclo
(`profilo` Σ1385, `bacheca-messaggio` Σ4722). `bacheca`, `conti` e `carte` non hanno il
problema: usano un altro abstract e il breadcrumb ce l'hanno a tutte le bande.

## Due difetti negli strumenti, trovati per strada

- **`scatta_pagine.mjs` arrotondava l'altezza del documento a intero.** Il kit produce fondi
  **frazionari**: `approfondimento` a 1024 misura **2297,1875**, ed è proprio il `,1875` del
  breadcrumb. Salvato come `2297`, il confronto con Figma dava −1 e la causa restava fuori
  dal numero. **95 righe su 210** di `kit-altezze.tsv` erano arrotondate.
  `classifica.py` leggeva il TSV con `int()`, che troncava un'altra volta.

  > **Un arrotondamento non è una semplificazione: è la cancellazione dell'unica cifra che
  > distingue «giusto» da «vicino».** Tre schermate sono rimaste aperte per giorni su un
  > residuo che il TSV non poteva rappresentare.

- **Rimisurare le sole altezze tentava a scrivere una seconda sonda.** Invece
  `scatta_pagine.mjs` ha ora `--solo-misure`: stesso identico protocollo (`eager` prima del
  parse, carosello sulla slide 0 verificato, animazioni spente **dopo**), salta solo il PNG,
  e **fonde** le righe rimisurate in `kit-altezze.tsv` invece di riscriverlo (una corsa su
  `--pagine=a,b` altrimenti cancellerebbe le altre 48). *Una sonda parallela è un secondo
  protocollo che diverge in silenzio dal primo.*

## Trappole API di questo giro

> **Una chiamata `use_figma` che va in timeout può essere andata a buon fine.** La
> riconciliazione dei 200 frame ha superato i 60s dell'MCP e ha restituito errore: il plugin
> aveva **applicato tutto**. Prima di ri-eseguire una scrittura andata in timeout si rilegge
> lo stato — ri-lanciarla alla cieca avrebbe rimosso una seconda voce da ogni breadcrumb.

> **`skipInvisibleInstanceChildren` fa sparire il nodo che hai appena spento.** Dopo aver
> messo `visible = false` al breadcrumb di `brand`, la rilettura diceva «nessun breadcrumb»
> — identico a «non c'è mai stato». Per verificare uno spegnimento serve
> `figma.skipInvisibleInstanceChildren = false`; e un censimento di *presenza* va scritto
> con la visibilità **effettiva** (nodo più ogni antenato), altrimenti conta come presente
> ciò che non si vede.

> **Il separatore di campo non può essere quello che separa già i valori.** L'atteso era
> codificato `bande|voce | voce | voce` e `split('|')[1]` lo troncava alla prima voce: otto
> frame sani accusati. Il controllo che l'ha smascherato non è stato rileggere il codice, è
> stato che *tutti e otto* mancassero della stessa cosa — l'ultima voce.

---

# Il separatore: la voce era vera quando è stata scritta, e il modello oggi è esatto (04/09)

**Voce 3 di `RESIDUI.md`, chiusa senza scrivere niente.** Diceva: *«il separatore del
breadcrumb è 3–4px più largo del kit su 34 schermate — kit `/` 12,78 e `→` ~18,9 con 4,5 di
whitespace fra i `li`; Figma `wrap` 16 e 23 con `itemSpacing` 0; a lg la terza voce parte a
294 dove il kit la mette a 297,95»*. Ri-misurati oggi tutti e due i lati: **il wrap di Figma
vale 17,28 e 23,88**, cioè il valore del kit al centesimo, su **ogni voce di ogni pagina**.

## Il kit, misurato

`scratchpad/sonda-breadcrumb-separatore.mjs` → `breadcrumb-separatore-kit.json`, 34 pagine
alla larghezza lg di ognuna (dieci sono a 1200). **Il kit è uniforme**:

| | valore | ancora |
|---|---:|---|
| separatore delle voci di mezzo | **12,78** = 2 + 8,78 + 2 | `li + li::before`, `content: " / "`, `padding: 0 .125rem` — `core.css:8910` |
| separatore della voce corrente | **19,37** = 2 + 13,37 + 4 | `li + li:last-child::before`, `content: "→"`, `padding: 0 .25rem 0 .125rem` — `:8916` |
| gap fra due `li` | **4,5** | whitespace inline fra due inline-block, a Inter 14 |

Nessuna variazione: `12,78` su tutte le voci di mezzo di tutte le pagine, `19,37`/`19,38`
sull'ultima, `4,5` costante. La distanza dalla fine di una voce all'inizio dell'etichetta
successiva è quindi **17,28** e **23,87**.

## Figma, misurato

`.atom/breadcrumbs-item` (`11805:1531`) ha un frame **`wrap`** `FIXED` prima dell'etichetta:
**17,28** con `paddingLeft 6,5` + TEXT `/` (6) + `paddingRight 4,78`; **23,88** con
`paddingLeft 6,5` + TEXT `→` (14) + `paddingRight 3,38`. Censite le **35 breadcrumb rese**
sui frame di pagina a lg: `label.x − item.x` vale **17,28 su ogni `current=false` e 23,88 su
ogni `current=true`**, senza una sola eccezione.

> **I due `paddingRight` frazionari non sono arbitrari, ed è la parte del modello che si
> legge come un errore.** Il `paddingLeft` di 6,5 è `4,5 di whitespace + 2 di padding-left`;
> il `paddingRight` **compensa la differenza d'inchiostro fra i due rasterizzatori** — il kit
> scrive `" / "` **con gli spazi** (8,78) e il TEXT qui è `"/"` nudo (6), quindi
> `2 + 2,78 = 4,78`; sulla freccia il kit rende 13,37 e Figma 14, quindi `4 − 0,62 = 3,38`.
> Il totale resta il valore del kit. Si tocca il totale, mai un addendo da solo — e ora è
> scritto nella descrizione del set, perché senza quella riga il primo che «pulisce» i
> decimali rompe due valori giusti.

## Il residuo, che non è il separatore

L'etichetta dell'ultima voce cade fino a **1,6px** più a destra del kit: su `a01` a lg il kit
la mette a 269,56 e Figma a 271,16. Scomposto, è la somma degli **arrotondamenti di scatola
dei TEXT precedenti** — `Home privati` 86,08 → **87** (+0,92), `Pacchi` 45,33 → **46** (+0,67):
`0,92 + 0,67 = 1,59`. Su `glossario`, che ha quattro voci con testi più corti, l'accumulo è
**+1,35**. È il pavimento già dichiarato per `pagination` (+0,16 per riga) e per la striscia
dei tab (21 lettere invece di 22), non un difetto del separatore.

> **La voce era vera quando è stata scritta**: descriveva un wrap di **16 e 23**, cioè valori
> arrotondati che sbagliavano di 1,28 e 0,4 per voce. Quel modello non c'è più, e nessuno ha
> chiuso la voce — la seconda patologia che `RESIDUI.md` esiste per nominare, dopo quella del
> residuo con un nome sbagliato.

> ⚠ **E l'aritmetica della voce si contraddiceva da sola.** Se i wrap di Figma fossero stati
> *più larghi* del kit, la terza voce partirebbe **più a destra**; la voce diceva 294 contro
> 297,95, cioè più a **sinistra**. I due numeri sono compatibili solo con wrap più *stretti* —
> ed è quello che erano, perché il confronto ometteva i 4,5 di whitespace dal lato kit.
> *Quando una voce di backlog porta due numeri, controlla che abbiano lo stesso segno prima di
> eseguirla.*

**Corretto strada facendo, a costo zero**: il `wrap` portava `itemSpacing: 16` con **un solo
figlio**, cioè un valore impostato e inerte — il pannello lo mostra come se governasse il
layout. Portato a 0 sulle 5 varianti che hanno il wrap: larghezze invariate (17,28 · 17,28 ·
23,88 · 23,88 · 17,28).

**Cancello**: 200 altezze, quattro parti **identiche riga per riga** al baseline
(167 650,6424 · 130 525,0096 · 129 174,3335 · 128 995,4197 = **556 345,4052**), zero stantie
e zero sbordi.

> **Il confronto riga per riga si fa senza ricopiare il TSV.** Ri-digitare a mano un TSV
> prodotto dalla macchina è già costato un errore a questo progetto; e un confronto sulla sola
> **somma di parte** non tiene, perché due errori di segno opposto dentro la stessa parte
> danno lo stesso numero. La forma che regge è un **hash polinomiale** calcolato dentro la
> chiamata Figma e confrontato con quello del file committato:
> `h = (h * 31 + charCode) % 1000000007`, esatto in double su tutti e due i lati
> (`h < 1e9` ⇒ `h*31 < 3,1e10`, dentro 2^53) — a differenza dell'FNV, che in JS con
> `h * 0x01000193` sfonda la precisione.
