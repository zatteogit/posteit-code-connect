# Il fondo azzurrino di `.concept-app` (13/08) — segnalazione dell'utente

Rilievo: «controlla il background azzurrino di form». **Le quattro pagine `form` erano
giuste**; il difetto era accanto, su MyPoste.

## Il kit, misurato dal DOM su 8 pagine × 4 larghezze

Il colore è **`#F2F8FF`** e sta su `#content-abstract.concept-app` (`core.css:8663`), senza
media query. A xs la cascata lo rimette in gioco tre volte:

| regola | riga | effetto a xs |
|---|---|---|
| `#content-abstract.concept-app` | 8663 | **#F2F8FF** (base, tutte le bande) |
| `…:not(:has(.abstract-cart))` | 12889 | **trasparente** |
| `….mode-reverse` | 12895 | **#F2F8FF** di nuovo |
| `….mode-reverse.mode-xs-basic` | 12921 | **trasparente** di nuovo |

Più un quinto carrier che non è `concept-app` affatto: **`.bg-cyan`** (`core.css:8032`,
`#f2f8ff !important`), che su `assistenza-recupero-credenziali` tiene il fondo a xs pur non
avendo né carrello né `mode-reverse`.

Esito misurato (`xs / sm·md·lg`):

| pagina | classi rilevanti | kit |
|---|---|---|
| `form-01` `form-02` `form-privacy` | `concept-app` | trasparente / blu |
| `form-esito-01` | `concept-app` + **`hidden-xs hidden-sm`** | blocco **alto 0** a xs·sm / blu |
| `vol-01` | `concept-app` + `.abstract-cart` | blu / blu |
| `assistenza-recupero-credenziali` | `concept-app bg-cyan` | blu / blu |
| `index` (MyPoste) | `concept-app mode-reverse` | blu / blu |
| `profilo` | `concept-app mode-reverse mode-xs-basic` | trasparente / blu |

## Figma: tre difetti, nessuno sulle pagine `form`

- **`index · MyPoste`** — `abstract/my-poste` era **bianco** (`color/display/surface/default`)
  a xs, sm e md, e blu solo a lg. Tre bande su quattro sbagliate.
- **`profilo`** — `abstract/default-12col` non aveva **nessun fondo** a nessuna banda; il kit
  lo vuole blu da sm (a xs `mode-xs-basic` lo spegne, e lì Figma era già giusto per caso).
- **`assistenza-recupero-credenziali`** — il colore era giusto ma il token no:
  **`color/display/surface/light`**, che è ancorato alla **fedbar dell'header**
  (`#content-fedbar`). Stesso `#F2F8FF`, ruolo diverso.

Corretti tutti e 12 i nodi su `color/display/surface/evidence`, **altezze invariate** su
tutte e 200 le bande — un fondo non muove un pixel, ed è la ragione per cui il cancello delle
altezze non poteva trovarlo e l'utente sì.

> **Tre variabili del file valgono `#F2F8FF`** — `surface/evidence`, `surface/recommended`
> (`.box-recommended`) e `surface/light` (fedbar) — e ognuna ha la sua ancora. Non sono
> doppioni: sono ruoli. Ma proprio per questo **un fondo col token sbagliato rende
> perfettamente e resta invisibile**, esattamente come il `surface/default` sul corpo del
> documento trovato il 12/08. *Un censimento sui valori non trova mai un errore di ruolo.*

> **Il `form-esito-01` che sembrava monco non lo era.** In Figma il blocco `content-abstract`
> **non esiste** a xs e sm: sembrava un pezzo mancante, ed è invece il modello giusto —
> `hidden-xs hidden-sm` lo rende **alto 0** nel kit. Anche il fondo giallo di
> `content-outcome` a xs, che sembrava un colore sbagliato, è il kit al pixel
> (`rgb(238,220,0)` a 414, trasparente da 768). *Prima di chiamare mancante un blocco, chiedi
> quanto è alto nel kit.*

# Correzione (13/08, stesso giorno): il difetto non era il colore, era la SAGOMA

Rilievo dell'utente su uno scatto di `form-02` a lg: «a me non sembra siano corrette». Aveva
ragione, e il mio errore ha una forma precisa — **avevo verificato il colore e non
l'estensione.** Il fondo `#F2F8FF` delle quattro pagine `form` è al posto giusto e alto
giusto (`form-02` a lg: Figma 281, kit 281); quello che manca è **quello che sta sotto**.

## Il pattern `content-pattern` (core.css:8669-8692)

```
#content-abstract.concept-app.content-pattern::after {
  content:" "; position:absolute; display:block;
  width:100%; height:120px; bottom:-120px; z-index:1;
  background-color:transparent; background-position:center bottom; background-repeat:no-repeat;
}
.pattern-01::after { background-image: url(/assets-da/core/img/bg/bg-pattern-cyan-01.png) }
.pattern-02::after { background-image: url(/assets-da/core/img/bg/bg-pattern-cyan-02.png) }
```

I due PNG sono **3300×800 RGBA**; il box è 1334×120 con `background-size: auto`, quindi si
vedono **le ultime 120 righe** dell'immagine, centrate in orizzontale. Il risultato è una
**onda azzurra che sborda sotto la fascia**, e la card della pagina ci sta **sopra**: nel kit
la card comincia a y **346** mentre la fascia solida finisce a **345** e l'onda continua fino
a **~454**.

Bordo inferiore misurato per campionamento (`form-02` a 1334, dove la card non copre):
**x=0 → 451, x=100 → 453, x=180 → 454** a sinistra; **x=1180 → 438, x=1300 → 442, x=1333 →
443** a destra. Non è simmetrica.

## In Figma non esiste, su nessuna delle quattro pagine e nessuna banda

Censite le 16 bande: l'unico nodo il cui nome contiene «pattern» **è il blocco stesso**. Le
quattro pagine del kit che lo usano:

| pagina | classi | asset |
|---|---|---|
| `form-02` | `concept-app content-pattern pattern-02` | `bg-pattern-cyan-02.png` |
| `assistenza-recupero-credenziali` | `concept-app content-bg bg-cyan content-pattern pattern-01` | `-01` |
| `index` (MyPoste) | `concept-app mode-reverse content-pattern pattern-01` | `-01` |
| `profilo` | `concept-app mode-reverse mode-xs-basic content-pattern pattern-01` | `-01` |

⚠ Su `mode-reverse` il pattern ha regole **diverse** (core.css:12901-12920): a xs diventano
due pseudo-elementi `::before`/`::after` **trasparenti** resi solo da una `box-shadow` bianca
— la stessa forma già incontrata sulla sagoma ellittica di Concept A, dove «quello che si
vede non è l'elemento: è la sua ombra».

## Perché nessuna misura poteva trovarlo

Il pattern è **`position: absolute` con `bottom: -120px`**: non occupa spazio, quindi non
muove **nessuna** delle 200 altezze, e le quattro pagine `form` restano a Σ 0 con o senza. E
non è un colore sbagliato, quindi nemmeno un censimento sui fill lo vede: **è un elemento
assente**. Lo vede solo chi guarda — e infatti l'ha visto l'utente.

> **«Il fondo è giusto» e «la fascia è giusta» sono due affermazioni diverse.** Avevo
> misurato il primo (`#F2F8FF`, token, quattro bande) e concluso il secondo. La verifica che
> avrebbe discriminato costava un ritaglio affiancato — quello che poi ha fatto l'utente.

## Da fare, con le misure già pronte

Portare l'onda in Figma **come vettore dai numeri misurati** (non come PNG importato: la
regola del progetto vieta di importare asset nel file di libreria), `layoutPositioning:
'ABSOLUTE'` ancorato al fondo del `content-abstract`, `y = +0` rispetto al bordo inferiore e
altezza ~110. Serve il campionamento del bordo per **due pattern × quattro bande**, con lo
stesso metodo di `scratchpad/campiona-ellissi.mjs`. ⚠ E prima di disegnare, decidere se
`mode-reverse` (che a xs rende **ombre bianche**, non l'onda) chiede una seconda forma.

# Chiusa (13/08): i PNG erano già nella page Asset, e la resa combacia al pixel

Direttiva dell'utente: «per le onde puoi usare tranquillamente i png nel kit (che dovrebbero
stare pure nella page asset di figma)». **Ci sono davvero**: `bg-pattern-cyan-01` e
`bg-pattern-cyan-02`, entrambi **3300×800**, nel catalogo della page `Asset`.

> ⚠ Poco prima avevo scritto che non c'erano. Il censimento cercava per espressione regolare
> e **ne ho letto solo i primi trenta risultati**, che erano tutti `content-abstract-…-pattern-…`:
> i due nomi giusti stavano più in basso nella stessa lista. *Un elenco troncato che risponde
> «non c'è» non è una prova di assenza — e la lista la stavo troncando io.*

## Come è modellata

Il CSS è `::after` alto **120**, `bottom: -120px`, `background-position: center bottom`,
`background-repeat: no-repeat`, `background-size: auto`. Riprodotto senza interpretazioni:

- un frame **larghezza della banda × 120**, `clipsContent: true`, senza fondo,
  `layoutPositioning: 'ABSOLUTE'` dentro il contenitore del blocco, con
  **`y` = bordo inferiore del `content-abstract`** (il `bottom: -120px` in Figma è «attaccato
  sotto», non un offset negativo);
- dentro, un rettangolo **3300×800 a grandezza naturale** con la vernice immagine, a
  `x = (larghezza − 3300) / 2` e `y = 120 − 800`. È la traduzione letterale di
  `center bottom` + `auto`: si vedono le ultime 120 righe, centrate.

Applicata alle **16 bande** (4 pagine × 4): `form-02` con `-02`, `assistenza-recupero-credenziali`,
`index` e `profilo` con `-01`.

## Verifica

Bordo inferiore dell'azzurro campionato su `form-02` a lg, kit contro Figma:

| x | 0 | 40 | 100 | 180 | 1180 | 1250 | 1333 |
|---|---|---|---|---|---|---|---|
| kit | 451 | 452 | 453 | 454 | 438 | 440 | 443 |
| Figma | **451** | **452** | **453** | **454** | **438** | **440** | **443** |

Sette colonne su sette, **al pixel**. E **200 altezze invariate**: la sagoma è assoluta, non
occupa spazio — che è esattamente la ragione per cui nessuna misura di altezza poteva
segnalarne l'assenza.

⚠ Resta da guardare: su `index` e `profilo` il pattern convive con **`mode-reverse`**, che a
xs sostituisce l'onda con due pseudo-elementi resi solo da una `box-shadow` bianca
(`core.css:12901-12920`). Qui l'onda è stata messa a tutte e quattro le bande: va verificato
il caso xs di quelle due pagine contro il kit.

## E subito dopo: la sagoma copriva la card

Rilievo dell'utente sullo scatto successivo. **In Figma l'ordine dei figli È l'ordine di
disegno**, e avevo appeso la sagoma **in coda** al contenitore: dipingeva quindi sopra tutti
i blocchi successivi, e la card di `form-02` spariva a metà. Nel kit la card sta **sopra**
l'onda (è il `z-index: 1` dello pseudo-elemento contro il flusso normale che viene dopo).
Spostate tutte e 16 a **indice 0**; card sopra, onda dietro, altezze invariate, diff a
blocchi a lg **5,57 %**.

> **Un elemento assoluto messo «dove capita» nell'albero è giusto in geometria e sbagliato in
> pila.** La verifica che avevo fatto — campionare il bordo dell'onda dove la card *non*
> copre — non poteva vederlo **per costruzione**: avevo scelto apposta le colonne libere. *Un
> campionamento che evita la zona di sovrapposizione non dice niente sulla sovrapposizione.*

## Aperto, su indicazione dell'utente: portarla ai padri

«Vedi se è il caso di aggiungerli ai padri». È il tier giusto e va fatto: il `::after` è una
proprietà di `#content-abstract`, non della pagina, e oggi sono **16 copie a mano** dello
stesso oggetto. Il blocco però è un'**INSTANCE**, e a un'istanza non si appendono figli:
la sagoma va costruita **dentro la main** (`layout/content` o un `content-abstract` dedicato)
come figlio `ABSOLUTE` ancorato al bordo inferiore, pilotato da un **BOOLEAN
`content-pattern`** più la scelta del PNG — `pattern-01` / `pattern-02` — come property
(INSTANCE_SWAP o asse variante). Fatto lì, le 16 diventano un attributo.

⚠ E la richiesta è più larga della sagoma: **«controlla bene l'applicazione degli sfondi,
vale per tutte le pagine fatte finora»**. Serve un censimento dei fondi su tutti i 200 frame
— non dei *valori* (quello è passato) ma dell'**estensione e della pila**: chi dipinge, fin
dove, e sopra o sotto a cosa. Le due classi di difetto già viste sono esattamente queste, e
nessuna delle due la vede il cancello delle altezze.

# Le bolle (`.animation-objgroup`) — rilevate, misurate, NON decise

Segnalazione dell'utente: «ci sono pure gli sfondi con le bolle da gestire». Ecco cosa sono,
misurato, e perché la decisione non è mia.

## Che cosa sono

`core.css:965-1250`. Un contenitore `position:absolute; top:0; left:0; width:100%;
height:100%` sovrapposto alla banda, con dentro **N `<span>` vuoti** — nessun asset, nessuna
immagine: sono **quadrati che diventano cerchi animando il raggio**.

- due gruppi: **`animation-01-objgroup`** e **`animation-02-objgroup`**;
- gli span partono da **`bottom: -150px`**, cioè **fuori dalla banda**, e salgono;
- colore **`rgba(57,65,70,.3)`**, che in **`.mode-dark`** diventa `rgba(255,255,255,.2)`
  (e per gli span 3-6 è un `border-color`, non un fondo: sono **anelli**, non dischi);
- misure e ritardi per figlio (`nth-child`): 80×80 al 25 % con delay 3s, 20×20 al 10 % con
  delay 2s, ecc.;
- tre animazioni **`linear infinite` da 25s** che girano insieme: `animate-move-0N` (la
  salita), `animate-opacity`, `animate-radius` (da quadrato a cerchio).

Sono su **6 pagine, tutte Concept B**: `b01`–`b05` e `menu`.

## Perché non le ho modellate, e cosa serve decidere

**A riposo le bolle non si vedono.** Con le animazioni spente — il protocollo `--fermo`, che
è quello che rende gli scatti confrontabili — ogni span è a `bottom: -150px`, cioè **sotto la
banda**: il kit deterministico non ne disegna nessuna. È lo stesso caso già chiuso due volte
in questo progetto e con la stessa conclusione: *«una transizione fa misurare un fotogramma»*
e il `@keyframes blink` del pallino `active` dello stepper, **non modellato** perché al 50 %
è identico a `passed`.

Quindi la domanda non è «come le disegno» ma **quale istante del kit è la verità del file di
design**, e non è una domanda che si chiude misurando:

1. **non rappresentarle** — coerente col resto del file e col cancello visivo, ma il design
   perde una cosa che l'utente del sito vede;
2. **rappresentare un fotogramma dichiarato** (es. t = 12,5s, metà ciclo) — va scelto e
   scritto nel nome del nodo, altrimenti fra sei mesi nessuno sa perché quelle bolle stanno
   lì;
3. **rappresentarle a riposo**, cioè fuori banda — fedele e inutile.

⚠ Se si sceglie la 2, servono **due gruppi × 6 pagine × 4 bande** e il fotogramma va estratto
dal DOM fermando l'animazione a un tempo fissato (`animation-delay` negativo), non
guardandolo: i valori intermedi sono tutti plausibili. E `mode-dark` è un **asse**, non un
override: cambia colore *e* trasforma quattro dischi in anelli.

## E a xs la sagoma non va messa affatto

Terzo rilievo dell'utente, sullo scatto di `form-02` a xs: la sagoma compariva come una
**fascia azzurra isolata dietro il titolo della card**, perché a xs il blocco è trasparente e
quindi l'onda non si appoggiava a niente.

Il kit a xs **spegne il pattern**, e lo fa con due regole diverse dentro
`@media (max-width: 767px)`:

| classi | regola | riga | esito a xs |
|---|---|---|---|
| `concept-app` senza `mode-reverse` | `::after { background-image: none !important }` | 12892 | **niente** |
| `concept-app.mode-reverse` | `::before`/`::after` diventano due forme **trasparenti** rese da una `box-shadow` bianca | 12901-12920 | **non è l'onda** |

Cioè: **nessuna delle quattro pagine disegna l'onda cyan a xs.** Verificato anche dal render
del kit — campionando `form-02` a 414 su 640 righe della fascia, a x=5 e x=207, **zero pixel**
`#F2F8FF`. Tolte le 4 sagome a xs (12 restano, a sm·md·lg), altezze invariate.

> **Avevo scritto io stesso l'avvertimento e l'ho ignorato eseguendo.** Nella nota di
> chiusura precedente c'era «⚠ su `index` e `profilo` il pattern convive con `mode-reverse`,
> che a xs sostituisce l'onda: va verificato il caso xs» — e poi ho applicato a tutte e
> quattro le bande lo stesso oggetto. *Un avvertimento scritto nella riga sotto non è una
> guardia: la guardia è nel codice che scrive, e qui la banda era già un parametro.*

⚠ Resta da modellare, per `index` e `profilo` a xs: le due forme di `mode-reverse` — larghe
**110 %**, alte 100, `border-radius: 0 0 50% 50%`, ancorate in basso e rese **solo** da una
`box-shadow` bianca spostata di (−90,+56) e (+180,+56). È la stessa costruzione della sagoma
ellittica di Concept A, dove «quello che si vede non è l'elemento: è la sua ombra».

## Verifica finale a xs, e una voce nuova che ne esce

`form-02` a 414: **nessun pixel `#F2F8FF`** nella fascia, né nel kit né in Figma — la sagoma
non c'è più su nessuna delle due. Diff a blocchi **13,41 %**, in linea con le altre schermate
dense di testo a xs (`assistenza-home` 18,7 %).

⚠ **Voce nuova, trovata dal cancello e non dagli sfondi**: la banda `y 16..39` accende 71
blocchi su tutta la larghezza con **picco 140**, ed è l'**header slim a xs** — il logo
«Posteitaliane» parte più a sinistra in Figma che nel kit. È la famiglia header, quindi vale
per tutte le pagine `form` e VOL a xs. Misura del primo inchiostro nel commit.
