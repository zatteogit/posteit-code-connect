# Segnalazioni a chi possiede la library esterna

Buchi di copertura della library **UI Library - Illustrazioni, icone, brand**
(`wh4cIS4loTocyflgpCl1ce`) trovati lavorando su **UI Library - Poste.it**
(`h5vaYJomRGgEPKXR1LsfYu`).

Questo file esiste perché la regola non negoziabile del progetto è che **icone e
illustrazioni si prendono sempre dalla library esterna, mai importate o ridisegnate
nel file di libreria**. Quando il kit rende qualcosa che la library non offre, la
risposta è un **segnaposto dichiarato** più questa segnalazione.

---

## ⚠ La distinzione che cambia tutto: *assente* non è *non pubblicato*

Due richieste diverse, con due costi molto diversi, e per settimane le ho confuse in
una sola.

> **I componenti il cui nome comincia con `.` non sono pubblicati, e quindi non
> esistono per chi consuma la library.** `importComponentByKeyAsync` li rifiuta con
> *«Component with key … not found»* anche se il componente è lì, visibile, e la sua
> `key` è stata letta un secondo prima dal file stesso.

Provato, non supposto — **7 prove su 7**:

| componente | prefisso | import |
|---|---|---|
| `Loghi · PosteID abilitato a SPID · Version=default` | senza punto | **OK** |
| `Loghi · Launcher · app=Postepay tandem` | senza punto | **OK** |
| `Loghi · Launcher · app=PosteID` | senza punto | **OK** |
| `Assets · .Launcher · Type=pp` | **con punto** | fallito |
| `Assets · .Asset/Web/QRcode · Type=noFocus` | **con punto** | fallito |
| `Assets · .Pin` | **con punto** | fallito |
| `Assets · .Spid Logo` | **con punto** | fallito |

Il punto iniziale è la convenzione «interno/privato» del design system, ed è
**rispettata**: quei componenti sono deliberatamente non pubblicati. Il problema è che
la pagina **`🧩 Assets` è quasi interamente puntata** — 569 componenti, e sono proprio
gli asset raster che il kit usa di più. Le pagine `Icone Web`, `Icone App`,
`Illustrazioni Web` e `Loghi` invece **non** lo sono e si consumano senza attriti.

**Ne discendono due classi di richiesta, da tenere separate:**

- **PUBBLICARE** — l'asset esiste ed è giusto, basta esporlo. Costo quasi nullo.
- **CREARE** — l'asset non c'è proprio. Costo di produzione.

---

## Classe PUBBLICARE — esistono, non si possono consumare

| asset | dove | serve a |
|---|---|---|
| `.Launcher` (`Type=P` · `pp` · `ID` · `pb`) | `🧩 Assets` `2858:9935` | il launcher **pp** è, al pixel, il `pp@1x.png` del login |
| `.Asset/Web/QRcode` (`Slide` · `Focus` · `noFocus`) | `🧩 Assets` `2735:1575` | il QR di `login` |
| `.Pin` | `🧩 Assets` `2675:45848` | il `ico-pin` delle pagine `cerca` |
| `.Spid Logo` | `🧩 Assets` `2675:45847` | ricorrente nelle pagine SPID |

Pubblicare la pagina `Assets`, o almeno questi quattro, chiude da sola parecchi
segnaposto. **È la richiesta col miglior rapporto fra costo e resa di tutto questo
file.**

## Classe CREARE — non esistono

| asset | dove il kit lo usa | nota |
|---|---|---|
| **Marchi social**: Facebook, Instagram, X, YouTube, LinkedIn | footer di **tutte** le pagine | v. §1 |
| **Launcher BancoPosta** (quadrato giallo «BP») | `login` | i launcher pubblicati sono P · ID · TG · Postego · NoidiPoste · Poste Business · Postepay tandem · **BPIOL key** — che è un'altra cosa |
| **Logo «Crescere sostenibili»** | footer di tutte le pagine | 152×49 |
| `business-account.svg` | `login.shtml` | `<img>` one-off fuori dallo sprite |
| **`ico-campaign-arrow.png`** (sprite 72×36, due frecce 36×36 con ombra) | `hero-homepage`: `home`, `landing`, `premium`, `milano-cortina`, `banner` | in Figma sono due frame di vettori (`ombra` + `chevron`) dentro il set, cioè un'icona **ricostruita**: rende come il kit (confronto a scala 1, 28/09) ma va sostituita da un'istanza remota quando la library la avrà. Nessuna freccia della library porta l'ombra |
| **Embed cartografico** | `cerca-mappa*` | il kit rende un `background-image` statico; nessun componente di mappa |
| **`ico-cloud-tracking-*`** (5 stati, 193×125) | `cerca-spedizioni` | ✅ **chiusa il 27/08 dalla page `Asset`** — v. §7 |
| **`ico-cloud-online`** (200×120) | `cerca-spedizioni`, `myposte-index` | ✅ **nella page `Asset` dal 21/08** (200×120, «PNG del kit @2x 400×240»), insieme a `-consulente`, `-ufficio-postale`, `-scrivi`: la cascata degli asset è risolta al **secondo** gradino, non serve più l'equivalente. Resta aperta verso la library. — v. §7-bis e §9 |

---

## 1. I cinque marchi social — aperta

**La prova che non ci sono**: enumerazione completa di `wh4cIS4loTocyflgpCl1ce`,
**3.713 componenti su tutte e 17 le pagine**, più il conteggio raggruppato per set di
`Loghi` (15 gruppi) e `Assets` (72 gruppi). `Loghi` contiene solo marchi Poste più
**circuiti di pagamento** (Visa, Mastercard) e **operatori mobili** (TIM, Vodafone,
Wind, Fastweb): nessun social network.

> **La firma più forte non è il conteggio, è il buco nella serie.** La library ha
> `dettaglio/501a-puntoposte-c` e `502a-sportello-c` e si ferma lì, dove il kit
> continua con `503a-facebook-c`, `504a-Instagram-c`, `505a-twitter-c`,
> `506a-youtube-c`, `507a-linkedin-c`. Non è «una library senza icone social»: è **una
> serie interrotta**, che dice cosa aggiungere e con quale nome.

**Nel frattempo**: `.atoms/social-icons` (`2993:2104`) porta cinque **chip grigi
20×20** dentro il cerchio blu, col nodo che nomina il marchio mancante. I tracciati
originali stanno in [`scratchpad/social-glifi-rimossi.md`](scratchpad/social-glifi-rimossi.md)
e servono **solo** a verificare che il marchio nuovo renda la stessa figura.

> Da non ripetere: quei cinque VECTOR **non erano resi male** — a scala piena
> rendevano la f, la X, l'in, la fotocamera e il play, coi tracciati dello sprite del
> kit. La violazione era **di sola provenienza**, e vale da sola.

## 2. Badge «Crescere sostenibili» — **CHIUSA il 26/08: non è un buco, è una censura voluta**

Footer di ogni pagina: un frame grigio 152×49 in **sei** main del footer (`Section`).
**Il marchio è DEPRECATO e il grigio è deliberato** (decisione dell'utente, 26/08): non
va chiesto alla library, non va aggiunto alla page `Asset`, non va colmato. La ragione è
ora scritta nel **nome dei sei nodi** e nella **descrizione del set `Footer`**.

> **Un valore deliberato che non si dichiara viene ripristinato dal primo cancello che
> passa** — ed è successo esattamente questo. Il cancello visivo del 26/08 ha letto il
> rettangolo grigio come un buco di libreria, ha percorso la cascata degli asset fino al
> terzo gradino (non in library, non nella page `Asset` → aggiungilo), caricato l'`@2x`,
> creato il componente e sostituito i sei segnaposto. Revocato appena l'utente lo ha
> detto. Il nome del nodo diceva «SEGNAPOSTO», che è la parola che *invita* a colmarlo:
> mancava «deprecato».

⚠ **Difetto del kit trovato di passaggio, da segnalare a chi possiede il kit e NON da
modellare** — archiviato dal 28/08 come voce **25** di `CENSIMENTO.md` §«Difetti del kit da
segnalare al team», che è il posto da cui la lista si estrae. I due file dell'`srcset` portano **due claim diversi**:
`crescere-sostenibili.png` (1x, 152×49) dice **«Per un 2030 a zero emissioni»**,
`crescere-sostenibili@2x.png` (303×97) dice **«Per un 2030 carbon neutral»**. A densità 2
il kit serve una versione **vecchia** del marchio. Trovato caricando l'@2x — la versione
che questo progetto porta sempre in Figma — e vedendola rendere un claim che il render a
densità 1 non ha.

## 3. `login` — chiusa in parte

| asset | esito |
|---|---|
| `posteID@1x.png` 172×48 | ✅ **risolto**: è `Loghi · PosteID abilitato a SPID · Version=default`, identico. Scambiato su tutte e 4 le bande |
| `pp@1x.png` 72×72 | ✅ **colmato dalla page `Asset`** (27/08) — la richiesta alla library **resta aperta**: `.Launcher · Type=pp` esiste e non è pubblicato |
| `qr-login.png` 240×240 | ✅ **colmato dalla page `Asset`** (27/08) — richiesta aperta: `.Asset/Web/QRcode` esiste e non è pubblicato |
| `bp@1x.png` 72×72 | ✅ **colmato dalla page `Asset`** (27/08) — richiesta aperta: nessun launcher BancoPosta in library |
| `business-account.svg` 20×20 | ⏳ classe CREARE |

> **27/08 — terzo gradino della cascata, e non chiude la segnalazione.** I tre asset sono ora
> COMPONENT nella page `Asset` (`qr-login` 240×240, `login-bp` e `login-pp` 72×72, tutti caricati
> dall'@2x del kit) e le **nove** istanze delle tre bande di `login` non sono più frame grigi.
> *Una copia nella page `Asset` rende la pagina leggibile, non fa entrare l'asset nel design
> system*: finché la library non pubblica, le tre righe qui sopra restano richieste vive.
> Geometria invariata su tutte e nove — `img.qr-login` 298·408·508 × 288 e i due `p.text-center`
> 298·408·508 × 120 prima e dopo.

---

## La forma dei segnaposto, da qui in avanti

Direttiva utente (08/08): **se la library ha qualcosa di simile e adatto si prende da
lì; altrimenti frame grigio.**

- **Frame grigio `#E2E2E6`, raggio 4**, dimensionato sulla scatola dell'asset del kit,
  col nome che dichiara **quale** asset manca **e di quale classe è** (assente /
  non pubblicato). La classe nel nome non è pedanteria: è ciò che permette di
  riprendere in mano il file quando la library pubblica qualcosa.
- Resta `dettaglio/000a-placeholder-c` (remoto) dove il buco è una **icona** in uno
  slot da 24 e il segnaposto della library ci sta bene — oggi un solo caso in `login`,
  il `business-account.svg`.
- L'eccezione che ha fatto cambiare idea: sui **social** il segnaposto a croce, ripetuto
  cinque volte in ogni footer di 50 pagine, non leggeva come lacuna ma come guasto. *Un
  segnaposto deve dichiararsi, non gridare*: a 24×24 riempiva il cerchio e sembrava un
  fondo, a 20×20 lascia vedere l'anello blu e si legge per quello che è.


---

## 7. `ico-cloud-tracking-*` — **CHIUSA il 27/08 dalla page `Asset`** (aperta il 16/08)

> **Chiusa dal terzo gradino della cascata degli asset** (direttiva utente del 19/08:
> *se non è in library ma è nella page `Asset` → usa quella; se non è nemmeno lì →
> aggiungila*). Le cinque illustrazioni sono state create nella page `Asset` come
> COMPONENT alla misura naturale @1x — **193×125 · 194×125 · 183×124 · 183×129 ·
> 199×130** (in-consegna · in-transito · presa-in-carico · consegnata · riconsegna) —
> col PNG **@2x** del kit caricato come fill `FIT`, e le 20 istanze di
> `cerca-spedizioni` ci puntano. Gli equivalenti di libreria (`ConsegnaPortalettere`,
> `Tavola disegno 470`, `PreparaSpedizione`, `PPdaTeRiceviOggettoConsegnato`,
> `Reclami`) **non sono più in uso**.
>
> ⚠ **La richiesta alla library resta aperta**: l'asset vero non c'è, e una copia nella
> page `Asset` la rende consumabile senza renderla parte del design system. Quando le
> cinque illustrazioni entreranno in library, le istanze vanno ripuntate lì.
>
> ⚠ Nello stesso giro, per la stessa ragione: **`ico-generic-chiamaci` (64×64)** e
> **`ico-generic-vieniinposte` (64×65)**, le icone di due delle tre card assistenza —
> la terza (`ico-generic-scrivici`) era già nella page `Asset` dal 21/08.

### Storia della segnalazione (16/08)

Il kit rende cinque illustrazioni di **stato della spedizione** dentro le `main-pills` di
`cerca-spedizioni`, come `<img class="img-responsive m-auto">` da **193×125**:

`ico-cloud-tracking-in-consegna` · `-in-transito` · `-presa-in-carico` · `-consegnata` ·
`-riconsegna` (e i rispettivi `@2x`).

**La pista annotata in tabella era negativa, ed è stata verificata invece che ereditata.**
`Badge-Reactive/Spedizioni` è pubblicato e importabile (`importComponentSetByKeyAsync` riesce),
ma le sue **19 varianti sono un'altra famiglia**: badge di *servizio* quadrati **80×80**
(`ico-reactive-Spedisci`, `-SpedisciLettera`, `-spedisciPacco`, `-Ricevi`, `-RitiroDigitale`,
`-postel`, …). Nessuna è uno **stato** di tracking, e nessuna ha il formato 193×125.

Una seconda ricerca sull'intenzione («illustrazione stato spedizione in consegna tracking») non
trova nient'altro nella library: risponde `Puoi spedire e consegnare dove vuoi`, che è
un'illustrazione editoriale.

> **Una pista scritta in una tabella non è una verifica.** La riga diceva «probabile che uno sia
> adatto» sulla base del *nome del set*; il set esiste davvero, è pubblicato davvero, e non
> c'entra. Il costo di non controllare sarebbe stato mettere un badge di servizio da 80 al posto
> di un'illustrazione di stato da 193×125 — cioè un glifo plausibile che nasconde la lacuna,
> che è esattamente ciò che la regola del segnaposto esiste per evitare.

**Chiesto a chi possiede la library**: cinque illustrazioni di stato tracking, 193×125,
consegnate `@2x` come da `ASSET-GRAFICI.md`. Nel frattempo in Figma resta il segnaposto
dichiarato (`SEGNAPOSTO ico-cloud-tracking-*`), che va però portato alla **scatola giusta**
(193×125): il buco è nel *glifo*, non nella geometria, e lasciarlo a 24×24 fa sbagliare
l'altezza di otto pillole su quattro bande.
### 7-bis. `ico-cloud-online` — sesta della stessa famiglia (16/08)

Stessa pagina, stesso prefisso, stesso esito: **`ico-cloud-online.png` (200×120, `@2x`
disponibile) non è in libreria.** Cercata due volte (`cloud online sondaggio` e
`Illustrazioni Web ico-cloud`): la ricerca risponde `Badge-80x80/Info/Accesso servizi online
avanzati` — di nuovo un **badge di servizio quadrato**, non un'illustrazione. Rende
`.main-pills` «Aiutaci a migliorare» di `cerca-spedizioni`, colonna `col-xs-12 col-sm-3`,
scalata dal `img-responsive`: 200×120 a xs e lg, 149,47×89,69 a sm, 164,31×98,59 a md.

In Figma c'è ora il segnaposto dichiarato (`SEGNAPOSTO ico-cloud-online`), alla scatola giusta
per banda.

> **Il difetto non era il segnaposto: era un'illustrazione VERA al posto sbagliato.** Prima di
> questo giro quel nodo portava `Risparmia tempo Copy`, cioè l'illustrazione remota di
> `ico-cloud-risparmia-tempo` — l'asset di **un'altra pagina**, dentro un componente
> (`media-wizard`) che su questa pagina il kit non usa. Un glifo plausibile e pubblicato passa
> ogni censimento sui *legami* (l'istanza è remota, non è ghost, non è ricostruita) e ogni
> cancello sulle *altezze*: lo trova solo il confronto affiancato. **È il caso peggiore della
> regola del segnaposto — non un buco lasciato aperto, ma un buco tappato con la cosa
> sbagliata.**

**Chiesto a chi possiede la library**: `ico-cloud-online` (200×120, `@2x`), insieme alle cinque
di tracking del §7.


## 9. Correzione: le illustrazioni c'erano, ed era la ricerca a non trovarle (16/08)

⚠ **§7 e §7-bis vanno letti con questa in mano.** Avevo dichiarato `ico-cloud-tracking-*` e
`ico-cloud-online` «assenti in libreria» sulla base di `search_design_system`, interrogato
quattro volte con chiavi diverse: rispondeva sempre due risultati irrilevanti (un
`Badge-80x80` e una card di un'altra library). **Camminando la pagina `🔸 Illustrazioni Web`
del file `wh4cIS4loTocyflgpCl1ce` ci sono 22 set**, fra cui sette `Hero/*` con
**oltre 150 illustrazioni, tutte 200×120** — la scatola del kit.

> **Un «non esiste» ottenuto con uno strumento che non ha attivato nulla non è una prova.**
> La regola era già scritta nel diario (il `forcePseudoState` che non attiva `:hover`) e l'ho
> ripagata su un altro strumento: una ricerca semantica che risponde *qualcosa* è più
> insidiosa di una che fallisce, perché il risultato irrilevante si legge come «il meglio che
> c'è». Il controllo che discrimina costa una chiamata: **enumerare**, non cercare.

### Cosa resta davvero da chiedere

Le sei illustrazioni **esatte** del kit non ci sono: la library ha un'altra famiglia grafica
(niente nuvola azzurra di sfondo, palette con i pacchi gialli invece che kraft, figura più
piccola dentro la scatola). Su direttiva dell'utente sono state usate le **equivalenti**, con
la scelta scritta nel nome del nodo:

| asset del kit | equivalente di libreria | criterio |
|---|---|---|
| `ico-cloud-tracking-in-consegna` | `Hero/Corrispondenza e Spedizioni · ConsegnaPortalettere` | nome e soggetto coincidono |
| `ico-cloud-tracking-in-transito` | `… · Tavola disegno 470 copia 14` (scooter del corriere) | l'unico mezzo in movimento del set |
| `ico-cloud-tracking-presa-in-carico` | `… · PreparaSpedizione` | la spedizione presa in carico |
| `ico-cloud-tracking-consegnata` | `… · PPdaTeRiceviOggettoConsegnato` | è lo stato «consegnato» nel vocabolario della library |
| `ico-cloud-tracking-riconsegna` | `Hero/Servizi al Cittadino e Assistenza · Reclami` | l'unico stato «qualcosa da risolvere» |
| `ico-cloud-online` | `Hero/Cross · PartecipaAlSondaggio` | **corrisponde all'`alt` del kit**, parola per parola |

⚠ **Da segnalare comunque, e sono tre cose diverse.**
1. Le sei illustrazioni **della famiglia `ico-cloud-*`** (nuvola azzurra) non sono in library:
   o si consegnano, o si dichiara che la famiglia è deprecata e il kit va allineato.
2. **Due varianti pubblicate hanno un nome di scarto**: `Tavola disegno 470 copia 14` e
   `Tavola disegno 468 copia 15` in `Hero/Corrispondenza e Spedizioni`. Sono illustrazioni
   vere e usabili, ma con quel nome non le trova nessuno — ed è anche il motivo per cui una
   di loro è finita in uso qui senza poterla citare per quello che rappresenta.
3. `PPdaTeRiceviOggettoConsegnato` rende un **locker PuntoPoste**, cioè una modalità di
   consegna specifica: se serve un «consegnato» generico, in library non c'è.

## §8 — `ico-generic-document`, l'icona delle card «Domande frequenti» (19/08)

Il kit dà a `cards-default-icon-00b` un `background-image` da **160×160**,
`assets-da/core/img/ico/ico-generic-document@2x.png`: un documento azzurro con simbolo € e una
moneta d'oro, su cerchio `#F2F8FF`. In library **non c'è**.

| asset del kit | equivalente di libreria | criterio |
|---|---|---|
| `ico-generic-document` | `Badge-80x80/Info/Carica documento · BG Color=Grigio` | documento neutro su cerchio pallido — la più vicina per soggetto e per fondo |

Scartata `Badge-80x80/Info/Documenti`: le sue quattro varianti (`Fibra`, `Gas`, `SIM`, `Luce`)
portano un **glifo di prodotto** sopra il documento, che qui non c'entra.

⚠ **Il difetto che questa voce sostituisce era peggiore dell'assenza**: al suo posto c'era il
**default** della property `Icon Type` del set — `Badge-80x80/Info/Prosegui in app`, un telefono
viola — cioè un'illustrazione **vera, remota e pubblicata**, che passa ogni censimento sui
legami e rende una cosa che il kit non ha. È il caso già descritto in `CLAUDE.md`: *il caso
peggiore della regola del segnaposto non è un buco lasciato aperto, è un buco tappato con
un'illustrazione vera ma di un altro asset.*

## §9 — `ico-generic-risparmio` → **assorbita da §11** (21/08)

Questa voce chiedeva l'asset dei tre `.keybtn` di `brand` proponendo
`Badge-80x80/Prodotti Type=Risparmio Postale` come equivalente debole (nome giusto,
disegno diverso). **§11 la supera**: ha censito lo stesso file del kit in **sette**
punti invece di tre, ha trovato che al suo posto convivevano **due** equivalenti
diverse, e ha applicato la cascata degli asset creando `ico-generic-risparmio` come
COMPONENT sulla page `Asset`. Il numero resta per non rinumerare §10-§12.

> **Due sessioni hanno aperto la stessa voce a un giorno di distanza, e la seconda
> aveva ragione.** Non e' un doppione da tenere due volte: e' la prova che l'asset
> serviva davvero — la stessa conclusione che §11 trae dalle due equivalenti.

## §10 — `ico-consulente`, il cerchio giallo che la library non ha (21/08)

> **Aggiornata il 28/08 — la richiesta resta aperta, il segnaposto no.** L'asset è stato
> aggiunto alla page `Asset` (terzo gradino della cascata) come COMPONENT **51×51** dipinto
> con l'@2x del kit, e le quattro istanze di `appuntamenti-home` non montano più
> l'equivalente di libreria. *Una copia nella page `Asset` rende la pagina leggibile, non fa
> entrare l'asset nel design system*: il giorno in cui il `BG Color=Giallo` arriva, le
> istanze tornano alla library.
>
> ⚠ E la misura scritta qui sotto era sbagliata: il kit rende **51×51**, non 56×56 — 102×102
> è la scatola del file **@2x**, mentre l'`<img>` senza `width` prende la dimensione naturale
> del file **1x**. Misurato dal DOM a 414 e 1334: identico alle due bande.

`.pattern/card/appointment/consultant` (card «Con il tuo consulente» di `appuntamenti-home`)
usa `ico-consulente.png` / `@2x`, **102×102**, reso a ~~56×56~~ **51×51** dentro
`span.abs.abs-top.abs-right`.

Il soggetto **c'è ed è esatto**: `Badge-80x80/Info/Consulente` sulla library illustrazioni è
lo stesso busto. A mancare è **il fondo**: il kit ha il cerchio **giallo**, e il set espone
`BG Color = Default · Grigio · Rosso · Verde · Viola` — **nessun giallo**.

| kit | equivalente montato | perché |
|---|---|---|
| `ico-consulente` (busto su cerchio giallo) | `Badge-80x80/Info/Consulente · BG Color=Default` | soggetto identico, fondo lilla: è l'unica differenza, e il giallo non è offerto |

Scelta dichiarata nel nome del nodo
(`ico-consulente → Badge-80x80/Info/Consulente BG=Default (equivalente di libreria)`) e nella
descrizione del main, così è auditabile e si cambia in un click il giorno in cui il giallo
arriva.

> **Richiesta alla library**: aggiungere il valore `Giallo` al `BG Color` di
> `Badge-80x80/Info/Consulente` — non un'illustrazione nuova, un modo in più su un set che
> esiste già. È la forma più economica in cui questo buco si può chiudere.

## §11 — `ico-generic-risparmio`, e due equivalenti dove serviva l'asset (21/08)

`.keybtn-wrap` su `brand` porta `ico-generic-risparmio@2x.png` (naturale 160×160) **sette
volte**: quattro a **80** (`.keybtn-large`) e tre a **64** (`.keybtn`).

In library non esiste — cercati `risparmio`, `salvadanaio`, `moneta`, `euro`: tornano solo
`Cashback` e `Badge-Reactive/Monete Spese e Pagamenti`, altri disegni. Al suo posto c'erano
**due equivalenti dichiarate diverse per lo stesso asset**:

| dove | equivalente montata | resa |
|---|---|---|
| Servizi online utili (×3) | `Badge-80x80/Prodotti · Type=Risparmio Postale` | un salvadanaio |
| Servizi in evidenza + catalogo (×9 sulle 4 bande) | `Badge-80x80/Operazioni · Type=Rendimenti` | un disco giallo con freccia |

Entrambe erano dichiarate nel nome del nodo, quindi **la regola era stata seguita** — ma la
cascata del 19/08 la supera: *se non è in library e non è nella page `Asset`, si aggiunge alla
page `Asset`*. Fatto: `ico-generic-risparmio` è ora un COMPONENT 80×80 sulla page `Asset`, e le
dodici istanze lo montano alla scatola del kit (80 o 64).

> **Due equivalenti diverse per lo stesso asset sono il segnale che l'asset serviva davvero.**
> Finché la scelta è una, si legge come una decisione; quando lo stesso file del kit viene
> tappato in due modi in due blocchi della stessa pagina, quello che manca non è un'alternativa
> migliore — è l'originale.

> **Richiesta alla library**: `ico-generic-risparmio` come illustrazione a sé. È della stessa
> famiglia piatta di `ico-generic-sim`, `-document`, `-ppay`, che sul kit convivono nello
> stesso carosello: oggi di quella famiglia la library non ha nulla, e ogni pagina che la usa
> paga un'equivalente.

## §12 — `logo-postepay-brand`, e il logo giusto del brand sbagliato (21/08)

`#content-abstract` di `brand.shtml:62` rende `<img class="h-brand-standard">` con
`assets-da/core/img/loghi/logo-postepay-brand@2x.png` (naturale 410×87): la parola **dritta**,
in due pesi. È l'unica occorrenza del pattern in tutto il kit.

In library non c'è. Cercati `Postepay`, `Loghi`, `wordmark`, `marchio`: tornano
`Carta postepay` (il logotipo **corsivo** del prodotto carta) e `Poste Italiane`. Al suo posto
stava proprio `Carta postepay · brand=postepay`.

> **Avere *un* logo di quel brand non è avere *quel* logo.** L'equivalente era remota,
> pubblicata, non ghost e semanticamente vicina — passa ogni censimento sui legami. A tradirla
> è il **rapporto d'aspetto**: 4,90 contro i 4,659 del kit, cioè 8px più larga a lg a parità di
> altezza. È la stessa firma già annotata su `component/header/logo/width` per il marchio della
> navbar.

Aggiunto `logo-postepay-brand` alla page `Asset` (COMPONENT 205×44; il kit lo rende 205×44 da sm
e 149,08×32 a xs) e montato sulle quattro varianti di `abstract/logo-Postepay+text`.

> **Richiesta alla library**: il **marchio istituzionale Postepay** (dritto, due pesi), distinto
> dal logotipo di prodotto `Carta postepay`. Sono due marchi diversi e la library ne ha uno solo.

## §13 — l'icona del pin mappa, segnalata tre volte dall'utente (21/08)

Tre commenti Figma distinti — su `cerca-risultati-luoghi — md`, `cerca-risultati-luoghi — xs`
e `cerca-mappa — xs` — puntano allo **stesso nodo**: `tile-wrap > SEGNAPOSTO ico-pin (asset
raster)`. È il segnaposto del pin della mappa dentro il `.panel-tile` del risultato.

> **Tre pin su tre pagine diverse che convergono sullo stesso segnaposto sono la misura del
> buco, non tre osservazioni.** Il segnaposto è dichiarato e sta facendo il suo lavoro — si
> vede — ma finché resta, tre schermate su cinquanta rendono un rettangolo dove il kit
> disegna un'icona.

Per la **cascata degli asset** (library → page `Asset` → aggiungila alla page `Asset`) il
gradino giusto è il terzo: l'icona va importata dal kit e messa nella page `Asset` **una
volta**, così la prendono tutte e tre le pagine. ⚠ La scheda va nominata col **percorso**,
non col solo nome del file: la cartella fa parte dell'identità dell'asset (lezione di
`cards-detailed-bg-01a.jpg`, che esiste in `postepay/`, `bancoposta/` e `generic/` con
fotografie diverse).

> **Richiesta alla library**: il **pin della mappa** come icona pubblicata. Oggi non è né in
> `Icone Web` né in `Icone App`, e le tre pagine che ne hanno bisogno sono proprio quelle
> della ricerca luoghi.

### ✅ Eseguito il 27/08 — e i pin erano **tre**, non uno

Il segnaposto era **uno solo** e il kit ne rende **tre**, che è la parte che nessuno aveva
misurato: `ico-pin-pt` 35×43 («Ufficio Postale»), `ico-pin-puntoposte` 35×43 («Punto Poste»)
e `ico-pin-locker` **34×42** («Punto Poste Locker», che compare **tre volte** nella legenda).
Il locker è l'unico a non essere 35×43 — un pixel in meno per lato, ed è del kit, non un
arrotondamento.

Creati i tre COMPONENT nella page `Asset` (sezione «Illustrazioni, mappe e UI»), caricati
dall'@2x. Sostituiti **36** segnaposto: `cerca-mappa` 5 per banda (pt · puntoposte · locker ×3,
`cerca-mappa.shtml:218-235`) e `cerca-risultati-luoghi` 4 per banda (tutti `ico-pin-pt`,
`cerca-risultati-luoghi.shtml:141,179,217,255`). **Geometria invariata su tutti e 36** — i
`li.text-note` restano 163 · 145 · 200 e i `tile-wrap` non si muovono — e le 200 altezze del
cancello sono identiche alla cifra (555.630,4052 prima e dopo).

> **Un segnaposto solo per tre asset diversi non è un'approssimazione: è una domanda mai
> posta.** Il nome del nodo diceva «ico-pin» al singolare su tutti e cinque i posti della
> legenda, e la legenda è proprio il punto in cui il kit **distingue** i tre pin — cioè il
> segnaposto cancellava l'unica informazione che quel blocco esiste per dare.

⚠ La richiesta alla library **resta viva**: i tre pin non sono né in `Icone Web` né in
`Icone App`, e una copia nella page `Asset` rende la pagina leggibile, non fa entrare
l'asset nel design system.

## §14 — `.box-messages` inverte l'etichetta di `.btn-primary` in hover (28/08)

**Difetto del kit, contestuale, da correggere lato HTML — non modellato in Figma.**

⚠ **Sta nel file sbagliato, e resta qui solo perché le misure sono queste.** Questo file
raccoglie i buchi della **library** di icone e illustrazioni; un difetto del **kit** va in
`CENSIMENTO.md` §«Difetti del kit da segnalare al team», dove dal 28/08 è archiviato come
voce **26**.

Dentro un `.box-messages` (`-large` o `-medium`) la regola

```css
.box-messages-large.box-messages a:hover,
.box-messages-medium.box-messages a:hover { color: #0047bb; }
```

ha specificità **(0,3,1)** e batte `.btn-primary:hover { color: #fff }` (0,2,0). Il
risultato, misurato sul DOM di `form-01`@1334 con `CSS.getMatchedStylesForNode`:

| | fondo | etichetta | icona |
|---|---|---|---|
| `.btn-primary` a riposo | `#0047BB` | `#FFFFFF` | `#FFFFFF` |
| **`.btn-primary:hover` dentro `.box-messages`** | **`#4270E4`** | **`#0047BB`** | **`#FFFFFF`** |
| `.btn-primary:hover` altrove | `#4270E4` | `#FFFFFF` | `#FFFFFF` |

Cioè **blu su blu** — contrasto ≈ 1,7:1, sotto ogni soglia — e per giunta con
l'icona che resta bianca, perché la regola `.btn-primary:hover svg { fill: #fff }`
non viene toccata: nello stesso bottone convivono due colori per lo stesso ruolo.

La correzione appartiene al kit: la regola dei link di `.box-messages` deve
escludere i `.btn` (`a:not(.btn):hover`), come già fa `.panel-cards .cards-content
a:not(.btn)` a `core.css:160`. **In Figma non si modella**: è un effetto del
contesto, non uno stato della famiglia, e una variante che lo riproducesse
renderebbe permanente un difetto.
## §15 — Il marchio TG Poste (28/08)

Il kit rende `logo-tg-poste@2x.png` (226×82) in due punti — il marchio di fedbar
(`includes-da/header/header-content-fedbar.html:29` e la gemella `-logged`) — e la
produzione lo rende un terzo, dentro il bottone flottante «Guarda il TG Poste»
(`assets-custom/img/logo-tg-poste-2x.png`, **byte-identico**: stesso md5).

In library non c'è. Cercato sui 2932 componenti pubblicati: ci sono
`app=TGPoste, mode=light` e `mode=dark`, che sono l'**icona applicazione** — il quadrato
con gli angoli tondi e le due lettere — non il **marchio orizzontale** con «TG» in
riquadro bianco e «Poste» accanto. Sono due asset diversi con lo stesso nome parlato, e
la differenza si vede solo guardandoli: 48×48 quadrato contro 226×82.

> **Richiesta alla library**: il marchio TG Poste orizzontale fra i `Loghi`.

Terzo gradino della cascata eseguito: creato `logo-tg-poste` 226×82 nella page `Asset`
(sezione «Illustrazioni, mappe e UI»), dal PNG del kit. ⚠ Come sempre, una copia nella
page `Asset` rende la pagina leggibile e **non** fa entrare l'asset nel design system: la
richiesta resta viva.

## §16 — I loghi dei circuiti di pagamento: uno manca, due non scalano (06/09)

Il fieldset «Campi radio boxed» di `ui-elements-form` rende una fila di **sei** loghi
(`includes-da/object/pills-light-genericform.html`), tutti `53×36`:

| kit | in library |
|---|---|
| `payments-PagaPp` | ✗ **non c'e'** |
| `payments-visa` · `-visa-electron` · `-vpay` | `Carte/Circuiti` ✓ |
| `payments-maestro` · `-mastercard` | `Carte/Circuiti` ⚠ **non scalano** |

**Il primo manca.** Cercato sui componenti pubblicati: `Carta postepay` e' un set di
**logotipi** (la scritta), non la carta; `Carte/Conto BancoPosta` e' un'altra carta. Il
logo Postepay dei pagamenti — quadrato blu con la scritta bianca — in library non c'e'.
Terzo gradino della cascata eseguito: creata la scheda `payments-PagaPp 106×72 (reso
53×36)` nella page `Asset`, dall'@2x del kit.

**I due che ci sono hanno un difetto di costruzione.** Portando le sei istanze da 48×32 a
53×36, quattro circuiti su sei scalano il proprio artwork col frame; **Maestro e
Mastercard tengono il logo alla dimensione naturale** e lo lasciano piccolo dentro un
riquadro piu' grande. E' una proprieta' dei vincoli dentro quelle due varianti, quindi non
si corregge dal file che le consuma.

> **Richieste alla library**: (a) `payments-PagaPp` fra i loghi di pagamento; (b) i vincoli
> di `Carte/Circuiti Type=Maestro` e `Type=Mastercard` allineati alle altre quattro
> varianti, cosi' che il logo segua il frame.

⚠ Come sempre, la copia nella page `Asset` rende la pagina leggibile e **non** fa entrare
l'asset nel design system: la richiesta (a) resta viva.

## §17 — Gli asset che il funnel «Libretto Minori» usa e la library non ha (10/09)

Trovati ricomponendo le tavole dei colleghi (`provamatteoVOL`, page «🧪 Stress test»). Sono
asset che un funnel di prodotto **usa davvero**, quindi la richiesta non è teorica.

| asset nella tavola | dove | cercato in library | esito | segnaposto messo |
|---|---|---|---|---|
| avatar «minore» (volto di bambino in disco azzurro, 48) | ogni pannello 05–11 | «bambino minore avatar» → solo `libretti-minori` in *Zenit · Asset App* (library non collegata) | **assente** | ellisse 48 azzurra |
| illustrazione «persona seduta con smartphone e matita» | 08.01 Registrazione | «registrazione persona smartphone» → `Aggiorna Documento`, `Persone` (98px) | **nessuna equivalente** | tenuta `Operazione - Completata - C` di `outcome` |
| illustrazione «persona con monitor e freccia di upload» | 16.01.02 Manca poco | «monitor freccia caricamento» → zero nella library Poste | **assente** | idem |
| illustrazione «clipboard con alert e matita» | 17 Abbandona pratica | «clipboard documento alert» → `Completa la tua richiesta` (vicina, non uguale) | **equivalente possibile** | rettangolo 120×100 |
| QR code «P» | 16.01.02 | «QR code» → `qr-login` (page Asset) è un altro QR | **assente** | rettangolo 96 |

Trovate invece **senza buchi**: `base/002a-edit-m`, `dettaglio/021a-add-circle-m`,
`dettaglio/012a-calendar-month-m`, `base/016b-visibility-on-m`, `base/036a-delete-m`,
`dettaglio/063a-map-m`, `base/005a-info-m`, `dettaglio/076a-description-m-primary33`.

## §18 — `business-account`, l'icona del link di `login` (16/09)

Trovata rispondendo al commento «check posizione (e numero dei) link» su `abstract-login`.

| asset nel kit | dove | cercato in library | esito | cosa c'è adesso |
|---|---|---|---|---|
| `business-account.svg` (valigetta, 20×20, `#0047BB`) | `assets-da/app/login/img/`, reso da `login.shtml:55` | non enumerabile da qui (`figma.teamLibrary.getAvailableLibrariesAsync` non esiste in questo runtime) | **non verificabile** | COMPONENT `business-account` 24×24 sulla page `Asset`, creato dall'SVG del kit |

⚠ **Prima di oggi al suo posto c'era `dettaglio/000a-placeholder-c`, e non era un segnaposto
messo apposta: era l'icona modellata dal `<svg>` che nel markup è COMMENTATO**
(`login.shtml:47-54`). Il commento nomina proprio `000a-placeholder-c`, quindi chi ha
costruito il componente ha letto il markup e non il DOM — è la regola dell'ancora sui commenti
HTML, quinta occorrenza.

**Richiesta alla library**: `business-account` fra le icone, se non c'è già. La copia sulla page
`Asset` rende la pagina fedele e **non** fa entrare l'asset nel design system: la richiesta resta
viva, e se la library lo pubblica va scambiato (scritto anche nella descrizione del componente).

⚠ **E il limite del metodo va dichiarato**: da `use_figma` non si riesce a elencare le librerie
collegate, quindi «non c'è in library» qui è un *non verificato*, non un fatto — a differenza
delle righe di §17, dove la ricerca era stata fatta nell'interfaccia. La scatola 24×24 con dentro
il vettore 20×20 a `(2,2)` è anch'essa dichiarata: `.icon` vale `1.5rem` (`core.css:7799-7804`) e
un `<img>` senza regole di misura rende alla sua misura intrinseca dentro quel box, ma il
`vertical-align: middle` di un inline-block non è esattamente un centraggio — la differenza è
sotto il pixel e non è stata misurata sul DOM.

## 17/09 — `076a-description-m-primary33` rende NERO dove il kit lo dà blu

Trovato mettendo l'icona mancante sul link «Trascrizione del video» di `hub-scheda` (giro 368).

| | |
|---|---|
| main remoto | `dettaglio/076a-description-m-primary33` (key `3b40b056099f85c3ad5da5dc88219751740a6480`) |
| rende | `26,26,26` — misurato su un'istanza nuova, senza override |
| il kit, stesso nome | `assets-da/core/img/iconset/076a-description-m-primary33.svg` → `fill="#0047BB"` |
| il gemello | `dettaglio/076a-description-m` esiste in libreria, e rende anch'esso scuro |

Nel kit i due file sono **la stessa forma in due colori** e servono i due casi di `core.css`:
`.list-file li.list-file-pdf a` prende il blu (`-primary33`), `.list-file.list-black li.list-file-pdf a`
prende il nero. In libreria i due asset rendono **lo stesso** colore, quindi il suffisso promette
una variante che non c'è.

**Che cosa chiediamo**: o l'asset `-primary33` porta `#0047BB` come il file del kit, o il suffisso
esce dal nome — due nomi che rendono lo stesso colore sono una trappola per chi li sceglie dal
pannello.

⚠ **Non blocca il lavoro, e va detto perché**: in questo file il colore di un'icona lo porta
**sempre un token** (misurate 14 istanze del file blu e 4 del file nero, tutte col fill legato, nei
due versi opposti). Le quattro icone di `hub-scheda` sono legate a `color/text/accent`, cioè al
token del testo del link: così l'icona e la sua etichetta non possono divergere.


### ⚠ CORREZIONE del 18/09 — la richiesta cambia: non «uno dei due è sbagliato», ma «sono una COPPIA DI STATI»

Il censimento degli stati d'interazione (giro 377, `tools/gate/sonda_stati_censimento.mjs`, 51
pagine) misura che cosa fa davvero il suffisso `-primary33` nel kit: è **lo stato hover**.
`.list-file li a:hover` scambia la **sorgente** dell'icona — `076a-description-m.svg` →
`076a-description-m-primary33.svg` — su **12 pagine**, e identico sulle varianti `.list-black`,
`-excel`, `-pdf`, `-doc`. Il gemello nel drilldown scambia la **forma**
(`008a-navigate-next-m-primary33` → `001b-arrow-forward-m-primary33`, una pagina).

Quindi i due file **non sono un doppione né un errore di colore**: sono le due facce di uno stato,
e il nome non lo dice. Resta vero che il main remoto rende `26,26,26` mentre il file del kit è
`fill="#0047BB"`, e resta vero che qui il colore lo porta sempre un token.

**Che cosa chiediamo alla library, riformulato**: che la coppia sia **nominata come coppia** — un
suffisso che dica «stato», non un suffisso che sembra una variante di colore da scegliere a
riposo. Chi apre il pannello degli asset oggi vede due icone identiche con due nomi, e non ha modo
di sapere che una delle due è l'hover dell'altra.

> **Un nome che descrive un valore dove il sistema ha uno stato è una trappola silenziosa**: non
> produce un difetto di resa — il colore lo porta il token — produce una scelta sbagliata a chi
> compone, e quella non la vede nessun censimento sui pixel.

---

## Il nero puro dentro le illustrazioni remote (19/09)

**Che cosa chiediamo**: che i vettori delle illustrazioni non siano dipinti di **nero puro**.

Il kit non ha il nero: la sua rampa parte da **`#1A1C1E`** — `color/black/10`, che questo file
chiama `color/text/default` — e ogni glifo, filetto e testo del kit rende quel valore. Il nero puro
(`#000000`) compare in un posto solo, ed è dentro le illustrazioni che arrivano dalla library.

**La misura** (19/09, tutte le page di libreria, 13 page): **139 nodi** legano `color/neutral/0`,
cioè `color/black/0` = `#000000`. Di questi:

| dove | n | |
|---|---:|---|
| dentro istanze di main **remoti** | **136** | i vettori delle illustrazioni: `.Asset/Web/Tempo` (96), `.Asset/Persone/Uomo/In piedi` (16), `Risparmia tempo Copy` (10), `Operazione - Completata - C` (8), `.Asset/Cross/Pavimento` (4), `Carte/Circuiti` (2) |
| dentro main **locali** | 2 | la freccia del breadcrumb, **corretta in questo giro**: erano due override neri dentro `abstract-funnel`, e la main portava già `#1A1C1E` |
| sciolto su Foundations | 1 | il campione della rampa, che è la documentazione del gradino |

⚠ **Il numero e la categoria che questo repo si portava dietro erano sbagliati tutti e due**: una
voce aperta diceva «1887 vettori d'**icona**». Sono **136**, e non sono icone — sono
**illustrazioni**. Le icone (`Icone Web`, `Icone App`) non hanno un solo nodo nero: il colore lo
portano i token, come deve essere.

**Perché non lo correggiamo qui**: sono istanze di main remoti, e la regola non negoziabile di
questo progetto è che icone e illustrazioni arrivino dalla library come istanze, mai ricostruite né
ridipinte. Un override locale sul nero renderebbe la pagina giusta e la library sbagliata, e al
primo aggiornamento dell'asset tornerebbe nera.

**Che cosa serve, in concreto**: che nelle illustrazioni citate sopra il nero sia sostituito da
`#1A1C1E`. Sono sei asset, non centotrentasei nodi: il conteggio alto è il numero di vettori dentro
quei sei disegni.

## §19 — Gli asset del flusso MFA che la library non ha (23/09)

Trovati correggendo il file consumatore **UI - MFA rafforzamento accesso**
(`7kk8mlY1quum55JjOlSV75`, page `UI Poste.it · MFA`), dove erano vettori incollati.

| asset | dove | ricerca in library | stato nel file MFA |
|---|---|---|---|
| badge **Scarica su App Store** | Fase 2 · Accesso con app (desktop e mobile) | `App Store` → nessun risultato pertinente | vettori tenuti, nodo rinominato `badge App Store (non in library, segnalato)` |
| badge **Disponibile su Google Play** | idem | `Google Play` → nessun risultato pertinente | idem, `badge Google Play (…)` |
| **pallino di notifica** sul `Launcher` (`.icon-alert::before`: `0.6rem`, `red`, bordo 1px) | Scelta del metodo · pannello notifica (4 schermate) | `notifications-alert` → solo `dettaglio/notifications_unread` (icona campanella) e Zenit | ellisse tenuta, rinominata `badge notifica · .icon-alert::before (…)` |
| illustrazione `libretti-794` (persona con smartphone davanti all’Ufficio Postale) | modale Recupero e-mail / cellulare | nessuna identica | sostituita con **l’equivalente** `Prenotazioni e operazioni in Ufficio Postale` (230×160, portata a 200 di larghezza); nome del nodo nella forma della regola |
| icona **chiave** del link «Recupera nome utente o password» | Login e Solo credenziali (18 schermate) | nella library web non c’è; esiste solo in Zenit (`generali/base/chiave`) | istanza della chiave Zenit `style=outline, size=s` dentro il `link`, colorata col paint del link (decisione dell’utente, 23/09: il kit mette la freccia, il design vuole la chiave) |

**Che cosa chiediamo**: i due badge ufficiali degli store in `Loghi`, e un pallino di notifica
componibile sopra un `Launcher` (una property del `Launcher` basterebbe). L’illustrazione è la
richiesta meno urgente: l’equivalente rende la pagina leggibile, ma la scena è un’altra.

**Aggiunta alla richiesta**: la chiave anche nella library web, così il file non deve pescare da
Zenit.

## §20 — `ico-generic-patrimonio`, la moneta del riquadro informativo (24/09)

**Che cosa manca**: `assets-da/app/generic/img/ico-generic-patrimonio.png` (25×25, @2x 50×50), una moneta gialla
con l'euro su fondo trasparente. È il `<img>` di `.box-rack.box-cyan` in `myposte/index.shtml:372` e nella demo
`pills-light-genericform-otherelements.html:86`: l'unica illustrazione che il kit mette in quel riquadro.

**Cercato in library**: `Patrimonio` e i due `Scopri il Patrimonio` sono scene con persone (128×120, 230×160),
`Gestione patrimoniale` è un grafico. Il più vicino è **`Patrimonio e Rendimenti`** (40×40): la stessa moneta
gialla con l'euro, ma dentro un anello a due colori.

**Che cosa è stato fatto**: in `box-message-rack-custom` l'equivalente di libreria sta nella scatola del kit
(25×25), col nome `ico-generic-patrimonio → Patrimonio e Rendimenti (equivalente di libreria)`, ed è il valore di
default di `Icon Type`. Prima c'era un rettangolo col PNG del kit incollato come fill IMAGE, spento, e al suo posto
si vedeva l'icona `076a-description`, che nel kit lì non compare mai.

**Richiesta**: la moneta da sola, senza anello, in `Illustrazioni Web` (o fra le icone illustrate), 25×25 o
scalabile. Quando c'è, si cambia il default di `Icon Type` in un click.

## §21 — `ico-pin`, il pin giallo senza logo (24/09)

**Che cosa manca**: `assets-da/core/img/ico/ico-pin.png` (35×43, @2x 70×86), il pin giallo **pieno, senza logo**.
Il kit lo usa come illustrazione di sfondo del riquadro azzurro del riepilogo (`.box-summary.box-rack.box-cyan`):
56×68,8 in basso a destra a xs, 52,09×64 in alto a destra da sm.

**Cercato in library**: niente di equivalente (`Mappe` è un'altra illustrazione). In `Image assets` ci sono i tre pin
della mappa (`ico-pin-pt`, `-puntoposte`, `-locker`), ma hanno tutti un logo dentro.

**Che cosa è stato fatto**: aggiunto a `Image assets` come componente 70×86 col PNG del kit, terzo gradino della
cascata degli asset. **Richiesta**: pubblicarlo in `Illustrazioni Web` insieme agli altri pin; quando c'è, si scambia.

## §22 — `cards-picture-mosaic-04a`, la foto grande del mosaico (28/09) — ✅ CHIUSA

**Che cosa manca**: la fotografia della card grande di `card-picture_mosaic` (470×195 nell'anatomia), che nel kit HTML è
un'immagine di contenuto del mosaico delle offerte.

**Cercato in library**: nessuna fotografia equivalente. Le immagini di `mamma/figlia` sono state provate e scartate
dall'utente («non abbiamo mamma/figlia giusta per il mosaico qui»).

**Che cosa è stato fatto**: nell'anatomia l'immagine è un **segnaposto dichiarato** grigio `#E6E6EA`, nodo
`SEGNAPOSTO — cards-picture-mosaic-04a (manca in library)`. **Richiesta**: una foto di contenuto adatta al mosaico; quando
c'è, si mette al posto del segnaposto.

✅ **Chiusa il 28/09 notte** (commento dell'utente, «usa quella del paesaggio»): l'anatomia usa la foto del paesaggio che il
componente ha già nella sua main (`cards-picture-mosaic-04a`), schiarita come le altre foto delle anatomie. Il segnaposto è tolto.

## §15 — Bandiere dei paesi per la tendina dei prefissi (02/10)

La library illustrazioni e icone ha **una bandiera sola**, `Bandiere/Italia` (cercate per nome: Francia, Germania, Svizzera,
Austria, Belgio non esistono). La tendina custom dei prefissi (WIP, `casistiche · C15`) le usa nell'elenco: Italia è
l'istanza remota, le altre il segnaposto dichiarato `dettaglio/000a-placeholder-c`, col nome del nodo
`Bandiere/<paese> → segnaposto (manca in libreria)`. Nell'HTML della prova sono disegnate a bande in SVG da `form-boxed.js`
(solo per far vedere la resa). **Richiesta**: un set `Bandiere/*` 24 × 16 almeno per i paesi UE e i primi paesi di
provenienza (Albania, Marocco, Romania, Ucraina, Cina, Filippine, India, Brasile, Perù, Moldavia, Tunisia), col bordo grigio
da 1 per le bandiere chiare.

## §23 — Mini illustrazioni delle carte Postepay Evolution e BancoPosta (02/10 sera)

La tendina «Come vuoi pagare» della nuova UI dei moduli usa le mini illustrazioni delle carte del kit
(`assets-da/app/generic/img/payments-*.png`, 53 × 36, @2x). In libreria il set `Carte/Circuiti` ha Mastercard, Maestro,
Visa, Visa Electron e V Pay (48 × 32), ma **non** ha:

- `payments-ppevo` — Postepay Evolution (42 × 28 nel kit);
- `payments-bp` — carta BancoPosta (48 × 32 nel kit);
- `payments-PagaPp` — in Figma c'è solo come componente **locale** su `toggle-boxed-group`, non in libreria.

In Figma (WIP, caso C15) stanno come `dettaglio/000a-placeholder-c` 36 × 24 col nome
`payments-<nome> (…) → segnaposto (manca in libreria)`. Si chiede di aggiungerle a `Carte/Circuiti`, stessa scatola 48 × 32.

## §24 — `007b-expand-less-m`, la freccia «su» (02/10 sera)

Nei campi misti e nelle tendine custom la freccia si gira quando l'elenco è aperto (HTML: rotazione di 180°). In Figma la
rotazione non si può sovrascrivere dentro un'istanza, e la freccia «su» (`007b-expand-less-m`, che il kit ha in
`iconset/`) in libreria non risulta: il caso C9 aperto mostra quindi la freccia «giù». Si chiede di aggiungerla.

## §25 — Icone d'esito per fondo scuro (02/10 sera)

Le icone di stato dei campi (`input-state-error.svg`, `-success.svg`, `-warning.svg`, e lo stato dei requisiti) sono
pillole piene nei colori chiari del kit: sul box del tema scuro proposto (#313335) non reggono — errore #BA1B1B 1,97:1,
valido #047B42 2,37:1, attenzione #E47701 4,19:1 ma il segno bianco sopra fa 3,03:1 (servono 3:1 per un elemento
grafico, WCAG 1.4.11). **Si chiedono le varianti per fondo scuro**: pillola nella tinta chiara dello stato (#F2A6A6,
#7DD9A0, #FFB95C) e segno #1A1C1E. Ripiego nel modulo di prova (`tema-scuro-proposta.css`): lo stesso disegno in data
URI con quei colori (pillola sul box 6,51 · 7,43 · 7,46). Il kit non ha un tema scuro: la richiesta vale se la proposta
passa.

## §26 — Icona d'errore dei campi senza la × (02/10 notte) — da chiedere SOLO se il gruppo sceglie A o C

Commento in Figma sul riquadro M5 · errore: la pillola d'errore del kit (`input-state-error.svg`, × bianca su rosso) nel box
sta accanto alla × che svuota il campo (`009a-close-m`), e si legge come un comando o come «cancella». Prova nel modulo
(«Prove da decidere · l’icona dell’errore», `consegna/nuova-ui-moduli/`), tre alternative:

- **A** — la pillola del kit col segno «!» in rosso (`#BA1B1B`, segno bianco), cioè `input-state-warning.svg` ricolorata;
  l'attenzione passa al triangolo `004a-warning-m` dell'iconset. **Asset nuovo**: `input-state-error` con «!» (e la sua
  variante per fondo scuro, v. §25).
- **B** — solo icone che il kit ha già (`003a-error-m`, `004a-warning-m`, `010a-check-m`): **nessuna richiesta**.
- **C** — un ottagono pieno rosso con «!», disegnato come le pillole (16 × 16, segno 1,5 come la pillola d'attenzione).
  **Forma nuova** da chiedere.

Nel modulo le forme nuove sono SVG in linea, segnaposto della proposta. Consiglio della prova: B, quindi oggi niente da chiedere.
