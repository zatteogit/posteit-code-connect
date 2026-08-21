# Schermata `profilo` — chiusa a Σ 0 (21/08)

**2653 · 2005 · 1735 · 1726**, il kit alla cifra alle quattro bande. Base di partenza
**544.321,6788** (200 frame, zero stantie, zero sbordi); dopo **544.113,6788**, e la somma
dei mossi coincide col Δ totale **alla cifra**: si sono mosse **8 bande su 200** — le
quattro di `profilo` (la correzione) e quattro di `bacheca-messaggio` (v. §4).

Prima schermata della fascia **post login**: la fascia «con form» è chiusa, e dentro la
fascia decide la distanza dal kit (`classifica.py --form`).

## 1. La scomposizione ha nominato il difetto in due misure

Il delta di pagina (−33 / −97 / −56 / −56) è **tutto in `main`**: testata e piede
combaciano al pixel (footer 265 · 177 · 177 · 177 su entrambi i lati). Dentro `main`,
dei quattro blocchi **tre sono a delta zero** e uno li porta tutti:

| blocco | kit (h + margin) | Figma prima | Δ |
|---|---|---|---|
| `abstract/default-12col` | 123 · 219 · 245 · 257 | 90 · 122 · 189 · 201 | **−33 / −97 / −56 / −56** |
| `content · Nome utente` | 81 · 89 · 97 · 124 | idem | 0 |
| `content · Livello profilo` | 218 · 136 · 120 · 120 | idem | 0 |
| `content-main · Dati e servizi` | 1914 · 1320 · 1032 · 984 | idem | 0 |

Scomponendo ancora — contenuto contro padding — il blocco si è diviso in **due difetti
indipendenti**, e nessuno dei due era quello che il numero di pagina suggeriva:

- **contenuto** 50 contro 83 a xs·sm, esatto a md·lg → **−33 su due bande**;
- **`paddingBottom`** 32 · 40 · 40 contro 96 → **−64 / −56 / −56**.

A sm i due si sommano e fanno il −97 che sembrava un caso a sé.

## 2. Una property che esiste e non pilota niente

Il `-33` è il **breadcrumb**. La famiglia `abstract/default-12col` (set 3155:74312,
asse `breakpoint`) dichiara `has breadcrumb#2918:0` (BOOLEAN, default `true`) e le
istanze di `profilo` la tenevano a `true` a tutte e quattro le bande — ma **nelle
varianti `xs` e `sm` il nodo `breadcrumbs` non esisteva affatto**: non nascosto,
assente dall'albero. `md` e `lg` ce l'hanno, cablato su quella property.

> **È la firma già pagata su `.atom/user` e su `has border`: il pannello mostra il
> valore giusto, chi lo imposta non vede cambiare niente, e nessuna lettura presa da
> sola lo dice.** Si trova solo confrontando le property dichiarate con i
> `componentPropertyReferences` **variante per variante** — cioè con l'incoerenza fra
> fratelli dentro il set, che non ha bisogno del kit.

## 3. Il censimento dei consumatori ha deciso il tier due volte

`abstract/default-12col` ha **10 pagine consumatrici** (40 istanze), quattro delle quali
**chiuse**. Prima di toccare la main ho misurato il kit su tutte e dieci.

**Il breadcrumb.** Nel markup c'è su 8 pagine su 10, con **classi identiche su tutte e
otto** (`breadcrumb breadcrumb-xs-trim-a breadcrumb-sm-trim-a breadcrumb-md-trim-b`).
Ma a xs·sm rende **0 su sei** e **33 su due**:

| | colonna che lo contiene | xs · sm | md · lg |
|---|---|---|---|
| assistenza-recupero-credenziali, hub-indice, hub-scheda, approfondimento, documentale, glossario | `col-sm-7 **hidden-sm hidden-xs**` | **0** | 33 |
| **profilo** | `col-sm-7 col-md-8` | **33** | 33 |
| **bacheca-messaggio** | `col-sm-7` | **33** | 33 |
| appuntamenti-home, posteid | *nessun breadcrumb* | — | — |

> **Il discriminante non è la classe dell'elemento: è l'antenato.** Le otto `ol` sono
> identiche fino all'ultima classe, e a decidere è la colonna che le contiene. Sulle sei
> pagine `hidden-*` **ogni `li` rende 0** — compreso quello senza `data-trim` — che è la
> firma di un antenato `display:none`, non di una regola sul breadcrumb: `getComputedStyle`
> sulla `ol` continua a dichiarare `display: block` e `padding-bottom: 8px`, e solo il
> `getBoundingClientRect` dice 0. Avevo cominciato a leggere le regole `*-trim-*`, che
> toccano gli `span` intermedi e non c'entrano niente.

Quindi la variante senza nodo era **accidentalmente giusta per sei consumatori su otto**,
ed è il motivo per cui il difetto è sopravvissuto. Ordine di esecuzione, scelto perché la
correzione atterrasse mirata:

1. `has breadcrumb = false` sulle **12 istanze xs·sm** delle sei pagine `hidden-*` —
   oggi un no-op (il nodo non c'è), domani ciò che le tiene ferme;
2. **poi** il nodo `breadcrumbs` aggiunto alle varianti `xs` e `sm`, cablato su
   `has breadcrumb`, padding `1/0/8/0` come a md·lg;
3. `itemSpacing` del `Container` **32 → 0** a xs·sm: nel kit l'`h1` prende
   `margin-top: 24` **solo da md**, e a md·lg il gap 24 lo porta già.

Le quattro pagine chiuse non si sono mosse di un pixel — ed era una previsione, non una
speranza: il censimento diceva in anticipo chi chiedeva cosa.

> **Il gap 32 era inerte, e lo dice il censimento delle property, non la struttura.**
> `has button = false` su **tutte e 40** le istanze: con un figlio visibile solo, il gap
> non produce nulla. Portarlo a 0 è quindi a rischio zero oggi; se un consumatore
> accendesse il bottone, nel kit il `.btn-container` porta comunque il proprio margine.

**Il padding.** `padding-bottom: 64` + `margin-bottom: 32` vengono da
`#content-abstract.concept-app.mode-reverse` (`core.css:8690`), **senza media query**; a
xs `.mode-xs-basic` li riporta a `16` e `0` (`core.css:12921`). Delle dieci consumatrici
**`profilo` è l'unica con `mode-reverse`** — e infatti il padding della main
(`24/16 · 40/32 · 40/40 · 40/40`) è giusto per le altre nove, quattro delle quali chiuse
a Σ≈0. Quindi il 96 è andato **come override d'istanza** su sm·md·lg, con la composizione
scritta nel nome del nodo (`pb 96 = padding-bottom 64 + margin-bottom 32 (core.css:8690)`):
un 96 senza spiegazione si rilegge come errore.

## 4. Il contenuto che nessuna altezza vede, e la geometria che si è sciolta

Comparso il nodo, i breadcrumb di xs·sm rendevano il **contenuto di default della main**
(«Home privati / Livello / Foglia») invece di «MyPoste → Il tuo profilo». Altezza
identica — 33 in entrambi i casi, perché niente va a capo — quindi **invisibile a tutte e
tre le misure numeriche del progetto**. Riautorati clonando le due voci da `md`, che
portano con sé le property (`label`, `title`, `first`, `current`).

Procedura, che è quella già scritta e va seguita alla lettera: **il primo `appendChild`
da solo nella sua chiamata** (è quello che materializza lo slot), poi il secondo, poi la
rimozione dei tre ereditati — che prima della materializzazione non si rimuovono e
**non falliscono**.

⚠ **`bacheca-messaggio` è calata di 253 · 197 a xs · sm, e non è una regressione: è la
misura che ricomincia a dire la verità.** Le sue istanze erano **congelate all'altezza
della main** (326 a xs), e toccare la main le ha sciolte. Sotto il congelamento c'era che
il frame `title + subtitlexx` è **`visible: false` a tutte e quattro le bande**: l'hero di
quella pagina non ha titolo. Difetto preesistente, non causato qui — e il congelamento
era esattamente l'alibi che lo teneva invisibile. La pagina è aperta a Σ 5172 e va nel suo
giro; il dato è già pronto lì.

## 5. Guardie di forma

Lato kit, `profilo` le passa: **4 blocchi `main > .content` e 0 immagini** a tutte e
quattro le bande, e `doc` = 2653 · 2005 · 1735 · 1726 — cioè la stessa quantità che il
dump Figma riporta, misurata da due catene indipendenti.

---

## 6. Il cancello visivo — sei difetti, e le 200 altezze non si sono mosse di un pixel

Diff a blocchi 8×8: **11,04 / 10,03 / 9,10 / 6,72 % → 10,05 / 7,91 / 7,24 / 5,45 %**, con il
checksum delle 200 bande **identico alla cifra (544.113,6788) prima e dopo**. Nessuno dei sei
difetti sotto era visibile a una misura di geometria: li ha nominati tutti l'affiancamento a
scala 1.

### 6.1 L'illustrazione dell'hero mancava, e la guardia delle immagini non poteva vederla

Nel kit `profilo` ha un'illustrazione in basso a destra dell'hero. **Non è un `<img>`**: è un
`background-image` di `myp.css` — `.concept-app.profile`, asset `bg-profilo-web-d@2x.png`
nativo **636×352** reso a **318×176** (`background-size: 318px`), con
`background-position: right calc((100vw − X)/2) bottom Y`. Misurato dal DOM:

| banda | right | bottom | nota |
|---|---|---|---|
| xs | — | — | `#content-abstract.profile { background-image: none }` |
| sm | 0 | 12 | `X = 768` |
| md | 16 | 12 | `X = 992` |
| lg | 97 | 4 | `X = 1140` |

⚠ Le tre X non sono un sistema: due sono **breakpoint** (768, 992) e la terza è la **larghezza
di contenuto** a lg (1140). È un'incoerenza dell'autore del kit, quindi i tre offset restano
letterali con la formula scritta nel nome del nodo.

> **Una guardia di forma può passare su entrambi i lati e non dire niente.** Il conteggio
> delle immagini dà **0 su tutte e quattro le bande nel kit**, perché la guardia conta gli
> `<img>` del DOM e questo è un background CSS. La guardia vale per la sua ipotesi —
> `<picture><source>` scambia il file senza cambiare il numero di elementi — e i background
> non la rispettano: il breakpoint li **accende e spegne**. Corollario: su una pagina con un
> background per banda, la varianza del conteggio in Figma (qui 0 · 2 · 2 · 2) è attesa, non
> un difetto.

Portato con la ricetta già usata per `content-pattern`: nodo `ABSOLUTE` con vincoli `MAX/MAX`
nelle varianti sm·md·lg + un BOOLEAN **`bg-profilo` di default `false`**, così le altre nove
consumatrici non vedono niente. A xs il nodo **non si aggiunge**, come per `content-pattern`.

### 6.2 Il pattern di `mode-reverse` è un altro oggetto

Il kit dà a `#content-abstract.concept-app.mode-reverse.content-pattern::after` una banda
**alta 28**, larga quanto la viewport, ancorata al **fondo del blocco** (`bottom: 0`), con
`bg-pattern-content-01-white.png` (3300×100) a grandezza naturale, `background-position: 50% 0%`
— quindi ritagliata a 28 dei suoi 100. A xs `display: none`.

Il nodo `content-pattern ::after` già modellato è la forma **non-reverse**: alto **120**, sotto
il blocco (`bottom: -120`), con l'asset **cyan**. Non è lo stesso oggetto e non è un valore
nuovo dell'asse `pattern`: sono due regole CSS diverse. Nodo e BOOLEAN dedicati
(`content-pattern-reverse`, default `false`).

**Cascata degli asset**: `bg-profilo-web-d@2x` non era né in library né nella page `Asset` →
terzo gradino, caricato e catalogato nella sezione «Illustrazioni, mappe e UI».
`bg-pattern-content-01-white` **c'era già** → secondo gradino, riusato per `imageHash`.
⚠ La mia prima ricerca lo dava per assente perché guardavo la sola sezione «Pattern
decorativi»: era in un'altra. *Una ricerca in catalogo va fatta su tutta la page.*

### 6.3 L'anello: la famiglia giusta non era quella che c'era

Il nodo portava un'istanza di **`progress-bar-circle`**, la cui descrizione dichiara l'ancora:
`.icon-circle-progress` della **testata** (`core.css:8352-8388`, disco bianco 32, anello
`#0047BB` da 0 a 270°). Qui il kit ha un **SVG inline 50×50** (`profilo.shtml:96-124`) con due
`<path>` a gradiente su `currentColor #3f51b5` che coprono il cerchio **intero**, e la cifra in
**nero bold 14**. Due ancore diverse, due oggetti.

Il modello non è stato dedotto ma **campionato**: 12 angoli sul render del kit danno una rampa
di opacità **lineare da 0 a 1 in senso orario partendo da ore 12**, cioè un gradiente conico.
Costruito `.atom/profile-completion-ring` (ellisse 46,15 + stroke 3,85 `CENTER` = scatola 50,
`GRADIENT_ANGULAR` con `gradientTransform [[0,-1,1],[1,0,0]]` per portare l'inizio da ore 3 a
ore 12). Verifica: **scarto ≤ 0,04 su 11 punti su 12**; il dodicesimo cade sulla
discontinuità, e campionando a 354/358/2/6° i due lati coincidono in entrambi.

> **Un consumatore solo, e comunque un componente.** La regola di `cerca-risultati-luoghi`
> («non costruire una famiglia per un consumatore») vale quando il **guscio esiste già**: qui
> non esisteva niente di adatto, e le alternative erano quattro copie a mano. Un COMPONENT
> con l'ancora in descrizione costa uno ed è falsificabile.

⚠ `getInstancesAsync` diceva **8 istanze** su `state=100%`: sono **4**, contate due volte
perché vivono nello slot di un'istanza. La trappola è già scritta, e va riletta ogni volta che
un conteggio decide un intervento.

### 6.4 Contenuto, e un a capo che non è un paragrafo

- **grassetto mancante**: il kit ha `<strong>levellum ROBUR (100%)</strong>`, peso **700**,
  colore invariato. Applicato come **range** (`setRangeFontName`), che non butta via lo stile;
- **un punto di troppo**: il kit finisce con «registrarum res», senza punto, su tutte e quattro;
- **il `<br class="visible-xs">`**: a xs il kit va a capo *prima* di «levellum». Reso con
  **U+2028 LINE SEPARATOR**, non con `\n`.

> **Il LINE SEPARATOR è il `<br>` di Figma.** Un `\n` è un paragrafo nuovo e si porta dietro
> il `paragraphSpacing` dello stile (qui 8, su `body/medium/regular`), che avrebbe fatto 56
> dove il kit dà 48; l'unica uscita sarebbe stata scrivere `paragraphSpacing` sul nodo, cioè
> **buttare via l'intero stile**. Con ` `: altezza **48 prima e dopo**, `textStyleId`
> conservato, `paragraphSpacing` intatto a 8.

### 6.5 L'allineamento del titolo a xs — misurato su tutti i consumatori, non dedotto

A xs il kit allinea l'`h1` dell'hero **a sinistra su due pagine e al centro su sette**:

| | xs | sm · md · lg |
|---|---|---|
| **`profilo`**, **`assistenza-recupero-credenziali`** (le due `concept-app`) | `left` | `start` |
| hub-indice, hub-scheda, posteid, appuntamenti-home, approfondimento, documentale, glossario | `center` | `start` |

`#content-abstract .abstract-heading` è `center` a xs, e `.concept-app` lo **riporta a `left`**
(`core.css:12898`, ripetuto in `myp.css`). La variante `xs` a `CENTER` è quindi **giusta per
sette consumatori su nove**: la correzione è un override d'istanza sulle due `concept-app`.

### 6.6 La correzione sbagliata che avevo appena fatto, e la verifica che la confermava

Avevo messo il `margin-bottom: 32` di `mode-reverse` nel **`paddingBottom` del blocco** (96 =
64 + 32). L'aritmetica delle altezze tornava a tutte e quattro le bande, e la verifica
programmatica di `right`/`bottom` dell'illustrazione dava **esattamente i valori del kit**.
Era sbagliata lo stesso: **quel blocco dipinge `#F2F8FF`**, quindi il fondo azzurro si
allungava di 32 e l'illustrazione ancorata `MAX` scendeva con lui.

> **La verifica confermava perché misurava la stessa quantità che avevo usato per
> costruire.** «`bottom` rispetto al box Figma» e «`bottom` rispetto al border box del kit»
> sono due quantità diverse appena il box Figma contiene un margine, e nessuna misura interna
> a Figma può accorgersene. A nominarlo è stato l'affiancamento, che confronta i **due lati**.

Rimediato con la regola già scritta: il margine è ora `paddingTop` del blocco successivo, che
**non dipinge**. La somma non cambia — hero 187·213·225 (il border box del kit) e blocco 2
121·129·156 — quindi le altezze di pagina restano a Σ 0 e il fondo azzurro finisce dove deve.

### 6.7 Quello che resta, misurato

Le regioni ancora accese hanno picchi 22-92 e sono state verificate una per una:

- **header** (`y 16..47`, picco 81,8): il marchio è **190 nel kit e 192 in Figma** — due pixel,
  cioè rasterizzazione. A occhio ne avevo stimati tredici;
- **blocco 3** (`y 448..495`): le transizioni di inchiostro combaciano a ≤1px (97/164/172/173/
  176/177/185… identiche);
- **xs**: primo inchiostro a delta **0** su anello, testo e nome; 1px sul titolo. Lo
  scostamento che «vedevo» era il separatore rosso del mio stesso affiancamento.

*Terza volta in questo giro che un ritaglio ridotto mostra un difetto inesistente: il confronto
visivo sceglie dove misurare, il verdetto lo dà il campionamento.*
