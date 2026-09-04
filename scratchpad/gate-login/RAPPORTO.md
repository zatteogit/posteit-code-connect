# Cancello visivo — `login` (08/08)

Affiancamento a **scala 1** del kit renderizzato e dei frame Figma, alle quattro larghezze
del board: **414 · 768 · 1024 · 1200** (la banda md è 1024, non 992).

## Controllo 1 — altezza

| banda | kit | Figma | delta |
|---|---|---|---|
| 414 | 1446 | 1445 | **−1** |
| 768 | 1295 | **1295** | **0** |
| 1024 | 1309 | **1309** | **0** |
| 1200 | 1285 | **1285** | **0** |

Il −1 è la cella del logo dell'extra-service, alta 1px nel kit (`margin: -96px` la
collassa) e assoluta in Figma.

## Controllo 2 — confronto quantitativo, non a occhio

`tools/gate/differenza.py` (nuovo). **Il confronto va fatto a blocchi, non per pixel**:
Chromium e il rasterizzatore di Figma non antialiasano il testo allo stesso modo, e un
diff per pixel segna ogni glifo — dava il **9-15 %** di differenza su pagine che a occhio
sono identiche. A blocchi 8×8 con soglia 24 restano **6,5-11 %**, e ogni regione ha un
nome.

Le regioni superstiti sono, in ordine di estensione, **i quattro segnaposto dichiarati**
(QR 240×240, launcher BP e pp, «Crescere sostenibili», `business-account.svg`) più una:
l'**header**, v. sotto. Tutto il resto — intestazioni, campi, link, bottoni, pillola
extra-service, footer — combacia.

## Corretti in questo giro (otto)

| difetto | com'era | ora |
|---|---|---|
| link «Hai dimenticato le tue credenziali?» | `FIXED` 142 con label 266: **sbordava e a xs·md era tagliato a metà parola** | `HUG` 294 (kit 293,8), centrato |
| cerchio del pattern di sfondo | assente | ellisse `#F4F8FF` r375 a `cx 520 + (W−2300)/2`, `y −127`. **A 414 non è visibile** e non va messa |
| cupola gialla dietro il QR | assente | ellisse `#EEDC00`, `rx = 0,7·elW`, `ry = 0,35·elH`, centro `(elW/2, 320 + elH/2)` |
| cinque fondi bianchi nella pillola QR | coprivano la cupola | tolti |
| icona dell'occhio | `dettaglio/062a-my-location-m` (un puntatore GPS) | `base/016b-visibility-on-m`, remota |
| logo PosteID a sm | 172 → tagliato dalla colonna | **149,5×42**, che è la misura che il kit gli dà a sm |
| bottone «Accedi con PosteID» | centrato a tutte le bande | `start` a xs·sm, `center` da md |
| `Size` dello stesso bottone | letterale: 201 ovunque | alias a `component/button/group/responsive-size` → **174** a xs·sm, **201** da md (kit 173,5 / 200,3) |

> **La prova della cupola è il campionamento, non l'occhio.** Il profilo del kit sale a
> **y=737** al centro e **785** ai bordi; il modello di ellisse predice **738,3** e
> **786,3**, e dopo la correzione i due profili combaciano a **0-1 px** su sedici colonne.

> **Un testo troncato non cambia l'altezza della pagina**, ed è per questo che il link
> delle credenziali è sopravvissuto a tredici giri di misura verticale.

## Due falsi positivi dell'occhio, smontati dai pixel

- **il footer «bianco» in Figma contro l'azzurro del kit**: falso. Campionati, sono
  **entrambi `(242,248,255)`**. Stavo per correggere un componente sano;
- **lo sfondo di pagina `#FDFDFD`**: falso in effetto. Il `body` dichiara `#FDFDFD`, ma ci
  poggia sopra `bg-poste-simple-01.svg` (2300×6000) che comincia con un **rettangolo
  bianco** e copre l'intero viewport. Il fondo reso è bianco, come in Figma. *Misura il
  valore efficace, non quello dichiarato.*

## Resta aperto: l'header, misurato

L'unica regione non spiegata dai segnaposto. Estensione orizzontale del **logo**
(inchiostro blu, non scatola):

| banda | kit | Figma | |
|---|---|---|---|
| lg | 505–694 (**190**) | 508–689 (**182**) | 8 più stretto, stesso centro |
| md | 417–606 (190) | 420–601 (182) | idem |
| sm | 289–478 (190) | 292–473 (182) | idem |
| xs | 20–165 (**146**) | 13–158 (146) | **stessa larghezza, 7px più a sinistra** |

Sono due difetti diversi: da sm il logo è **disegnato più piccolo** dentro la sua scatola
(la scatola è giusta — `component/header/logo/width` vale 194); a xs la larghezza è giusta
e sbaglia il **margine sinistro**. È il componente `header`, condiviso da tutte e 50 le
pagine: chiede un giro suo, con la misura del kit sul suo lato sinistro.

## Voci non-difetto, dichiarate

- **segnaposto**: QR, BP, pp, «Crescere sostenibili», `business-account.svg` — v.
  `SEGNALAZIONE-LIBRARY.md` (due classi: *pubblicare* e *creare*);
- **«torna su»** a xs: `position: fixed`, in uno screenshot a pagina intera compare una
  volta sola. Si giudica sul nodo;
- **a xs il documento del kit è largo 420 contro un viewport di 414**: sborda di 6px in
  orizzontale. Comportamento del kit, non riproducibile e probabilmente **un suo difetto**.

---

## Giro 2 del cancello (08/08) — l'header

**Corretto**: il logo non riempiva la sua scatola. `navbar-brand` è largo giusto
(150 a xs, 194 da sm, legato a `component/header/logo/width`), ma il figlio
`Poste Italiane` era **`FIXED` a 148/185** invece di riempirlo. Portato a `FILL` su tutte
e quattro le varianti del set `header`: ora vale 150 e 194, come la scatola.

E di nuovo la **geometria stantia**: dopo la scrittura sul main le istanze continuavano a
misurare 185. Riconciliate risalendo la catena degli antenati auto-layout dal brand in su.

| | kit | Figma prima | Figma dopo |
|---|---|---|---|
| inchiostro del logo a lg | 505–694 (**190**) | 508–689 (182) | **503–694 (192)** |

Bordo destro **esatto**; restano **2px a sinistra**, ed è il margine interno del vettore
della library, diverso da quello dell'SVG del kit. Residuo con causa scritta.

## Stato finale

Confronto a blocchi 8×8, soglia 24, a lg: **6,53 %**, e le regioni sono, in ordine:

| regione | che cos'è |
|---|---|
| y 608–840 | **QR** — segnaposto dichiarato |
| y 976–1064 | pillola extra-service: il **logo PosteID** è un'istanza della library, il kit un PNG |
| y 480–568 | **launcher BP e pp** — segnaposto dichiarati |
| y 1208–1256 | **«Crescere sostenibili»** — segnaposto dichiarato |
| y 432–464 | testo «Non hai un account?» / «Bancoposta e PostePay»: **solo antialiasing** |
| y 16–48 | header: i 2px del logo più il gruppo destro |

**Ogni regione superstite è o un segnaposto dichiarato o un residuo nominato.** I
segnaposto si chiudono quando la library pubblica o crea (v. `SEGNALAZIONE-LIBRARY.md`);
non dipendono da questo file.

## Resta, misurato e non eseguito

**Il brand a xs parte da 12 e il kit da 18.** La causa è strutturale: il kit ha
`container` (padding 12) → `navbar-wrap` (`margin: 0 -6`) → `navbar-brand` (padding-left
12) = 18. In Figma il livello `navbar-wrap` non c'è e il brand siede sul padding del
container. Serve un valore **per modo** (6 a xs, 0 da sm) sul contenitore del brand —
cioè una variabile nuova, quindi una decisione di naming. Vale su tutte e 50 le pagine.


## Giro 3 — il box PosteID, guardato da vicino (segnalazione dell'utente)

Avevo liquidato la regione `y 976–1064` come «istanza della library contro un PNG». Non
era tutto lì. Misurato al pixel:

| | kit | Figma |
|---|---|---|
| banda azzurra (y 1040) | x **31..337** | x **31..337** ✅ |
| inchiostro del logo | x 96..267, y **1010..1055** (46 alto) | x 97..267, y **1013..1060** (48 alto) |
| riquadro giallo «ID» | 168..216 × 1010..1056 | 169..216 × 1013..1060 |

Due cose distinte, e solo una era mia:

- **a sm il logo era allineato in alto** (`primaryAxisAlignItems: MIN`) invece che centrato
  nella cella equalizzata. **Corretto**: ora `CENTER`, come a md e lg;
- **a md e lg la cella era già centrata**: i 3px di scarto sono l'**offset interno del
  vettore della library** — la sua area di disegno è 48 dove il PNG del kit ne rende 46.
  È la stessa classe dei 2px del logo di header. Non si tocca: la regola non negoziabile
  vieta di ridisegnare gli asset della library. **Da segnalare a chi la possiede**, insieme
  agli altri.

> **«È un segnaposto» non è una spiegazione, è una scorciatoia.** La regione conteneva
> anche un difetto vero — un allineamento sbagliato a una banda su tre — e l'avevo
> archiviata perché *parte* di quello che ci vedevo era atteso. Quando una regione ha una
> causa nota, va comunque misurata: la causa nota spiega *quanto* spiega.


## Giro 4 — i bianchi letterali (segnalazione dell'utente)

Erano **64 sulla sola sezione `login`**, contro 123 legati. E non sono innocui: sono
esattamente i fondi che coprivano la cupola gialla del QR.

Il discriminante è **che cosa dipinge il kit**:

- **frame strutturali** — `row`, `col-structure`, `col-lg-8`, `h2`, `p.text-center`,
  `main-pills-wrap`, `col-sm-3` — nel kit **non dipingono niente**: righe, colonne,
  intestazioni e paragrafi sono trasparenti. Il bianco lì è invisibile su fondo bianco e
  si nota solo quando qualcosa passa dietro. **Tolti: 60.**
- **la tela** (i quattro frame banda) è bianca davvero — la dipinge il rettangolo
  dell'SVG di sfondo. **Legata** a `color/display/surface/default`, non lasciata letterale.

Verifica: confronto a blocchi a lg **6,55 % → 6,31 %**, e la regione del box PosteID cala
da 255 a 204 blocchi. Nessuna regressione.

### Quanti ne restano, misurati

| dove | legati | **letterali** |
|---|---:|---:|
| Containment (componenti) | 261 | **4** |
| Pagine di esempio (13 sezioni) | 3.695 | **369** |
| di cui `Login` | — | **0** ✅ |

**I componenti sono sani**: il problema è tutto nelle **composizioni**, cioè nei frame
autorati sulla pagina. Le prime tre sezioni ne concentrano più della metà: Assistenza
**142**, Scheda prodotto **51**, Scheda prodotto e supporto **29**.

La regola applicata a `login` è generale e meccanica, ma **non va eseguita alla cieca su
49 pagine**: su ogni pagina serve la stessa domanda — questo bianco è la tela, una
superficie vera, o un frame strutturale? Le prime due si legano, la terza si toglie.


## Giro 5 — la regola sui bianchi, corretta dall'utente

> *«Se un `fff` è letterale è sbagliato a prescindere.»*

La mia distinzione precedente — «tela sì, frame strutturale no» — riguardava **dove va il
bianco**, non **se possa restare letterale**. Sono due domande separate e le avevo fuse:

1. **letterale o legato**: mai letterale, senza eccezioni. Non è una questione di resa
   (un `#ffffff` scritto a mano rende identico al token) ma di **tier**: un letterale è
   invisibile a ogni censimento, a ogni cambio di tema e a ogni ricerca per token;
2. **legare o togliere**: qui sì che serve il kit. Se il kit lì dipinge, si lega; se non
   dipinge, si toglie.

### E un bianco **legato** può essere sbagliato lo stesso

Segnalato dall'utente sull'abstract, ed era vero. `content-abstract` portava
`#ffffff → color/display/surface/default`: token giusto, **superficie inesistente**. Il
kit dà `main > .content` **trasparente** — misurato, `rgba(0,0,0,0)` a tutte le larghezze
— e quel bianco copriva il cerchio del pattern di sfondo. Tolto dalle 4 varianti del set
`abstract/login`. Verificato al pixel: la colonna x=40 ora combacia col kit a y 80·150·220
e resta bianca da 400 in giù, come il kit.

> **Legare un valore non lo rende giusto: lo rende tracciabile.** Un token corretto su una
> superficie che non esiste è un difetto che nessun censimento sui letterali troverà mai,
> perché a quel censimento risulta sano.

### Passata eseguita

| | prima | dopo |
|---|---:|---:|
| bianchi **legati** (pagine d'esempio) | 3.695 | **3.843** |
| bianchi **letterali** | **369** | **0** |

Le tele di banda sono state **legate** a `color/display/surface/default`; i frame
strutturali autorati sulla pagina — righe, colonne, wrapper — **svuotati**. Confronto a
blocchi su `login` lg invariato a **6,31 %**: nessuna regressione, come atteso, perché
quei fondi erano invisibili finché non ci passava qualcosa dietro.

> **La chiamata è andata in timeout ed era passata.** Seconda volta in questa sessione:
> «timed out» dice che la risposta non è tornata, non che lo script non ha girato. Il
> conteggio riletto prima di ri-eseguire ha evitato una seconda passata su 92.000 nodi.


## Giro 6 — il logo di header a xs

Il kit lo mette a **18** dal bordo, Figma a 12. La catena del kit:
`.container` padding **12** → `.navbar-wrap` `margin: 0 -6` → `.navbar-brand` padding **12**
= **18**. In Figma il livello `navbar-wrap` non esiste, quindi la deviazione netta (+6) va
messa altrove — e **non** sul `container`, il cui padding è legato a `tech/grid/margin`,
token condiviso da tutto il file.

Modellata sul brand: creata `component/header/brand/margin-left` (Responsive, **6** a xs,
**0** da sm — da sm il brand è centrato e il valore non ha effetto), legata al suo
`paddingLeft`; il `navbar-brand` passa a `HUG` e la larghezza del logo si lega a
`component/header/logo/width`. Risultato: brand a x=12 largo 156, logo a **18..168**, che
è la scatola del kit.

| | kit | prima | dopo |
|---|---|---|---|
| logo a xs | 20..165 | 13..159 | **18..165** |

Bordo destro **esatto**; i 2px a sinistra sono il margine interno del vettore della
library, già nominato a lg. Confronto a blocchi a xs: **7,23 % → 6,96 %**.

> **Terza volta la geometria stantia, e stavolta mi ha quasi fatto sbagliare diagnosi.**
> Dopo la scrittura lo screenshot dava ancora 12 e la geometria diceva `paddingLeft: 6`,
> `width: 156`, brand a x=12 — cioè logo a 18. I due dati erano incompatibili, e il torto
> era dello screenshot. *Quando la geometria e il pixel non concordano dopo una scrittura,
> ri-scatta prima di riaprire il modello.*

⚠ **Non è il logo**: le icone a destra dell'header sono **63 di larghezza nel kit e 54 in
Figma** — differiscono fra loro, non solo di posizione. È una voce a sé.


## Giro 7 — le icone a destra dell'header: **tentata e annullata**

Misura del kit a xs (`ul.nav.navbar-nav`, x 320..408):

| | scatola | padding | contenuto |
|---|---|---|---|
| `button.offcanvas-toggle` | **44** | 6/10 | svg 24 a x 330 |
| `a.navbar-object` | **36** | 6/6 | svg 24 a x 378 |
| gap fra i due | **8** (margin 4 + 4) | | |

Figma: due `button/text/on-light` da **26** con gap 16, gruppo che finisce a 402 invece di
408 — di nuovo i 6 del `navbar-wrap`, stavolta a destra.

**Due tentativi, entrambi sbagliati, entrambi annullati:**

1. *padding 10 e 6 sui due bottoni.* Le quattro varianti partivano da larghezze **diverse**
   (46/46, 26/44, 26/44, 26/26): sommare lo stesso padding a stati diversi non porta allo
   stesso risultato. Alcune varianti sono finite a 66;
2. *larghezze fisse 44 e 36 sul main.* Le istanze sulla pagina sono **`HUG`**, e il sizing
   mode è dell'istanza, non del main: la resa non è cambiata dove doveva e l'inchiostro è
   **peggiorato** da 54 a 47 (kit 64). Confronto a blocchi 6,96 % → 7,04 %.

Ripristinato lo stato di partenza variante per variante, dal report del primo tentativo.

> **Lo stato di partenza stampato è l'undo, e stavolta è servito davvero.** Senza quelle
> quattro righe (`gap` e larghezze prima della scrittura) non avrei potuto rimettere a
> posto quattro varianti che partivano ognuna da valori suoi.

> **Una correzione che peggiora la misura va annullata, non difesa.** Il difetto è reale e
> misurato, ma l'ho attaccato dal tier sbagliato due volte di fila. Serve capire prima
> *perché* le quattro varianti hanno bottoni diversi — probabilmente sono elementi diversi
> del kit (toggle offcanvas, chiudi, assistenza) e non lo stesso bottone in stati diversi.

**Resta aperto**, con la misura pronta: bottoni **44** e **36**, gap **8**, gruppo che
sborda di **6** oltre il padding del container (lo stesso `navbar-wrap` già modellato a
sinistra con `component/header/brand/margin-left`).


## Giro 8 — le icone dell'header, misurate sulle quattro aree e corrette

L'ipotesi del giro 7 era giusta: **le quattro varianti hanno bottoni diversi perché sono
elementi diversi del kit**, non lo stesso bottone in stati diversi. Misurato su quattro
pagine (`home`, `bacheca`, `conti`, `login`) a 414 e 1200 — non ri-derivare:

| pagina | area | gruppo a destra, a xs |
|---|---|---|
| `login` | non loggata | Assistenza **44** (pad 10) + Chiudi **36** (pad 6) = 88 |
| `bacheca` · `conti` | privata | Assistenza 44 + Bacheca 44 + utente 44 (pad 6) = 152 |
| `home` | pubblica | fedbar: Assistenza 44 + Area personale 44; navbar: Menu 36 e Cerca 48 |

**La regola sotto è uniforme**: `.navbar-object` / `.fedbar-object` con icona 24 hanno
padding orizzontale **10** (→ 44) oppure **6** (→ 36), e fra due voci ci sono **8**
(`margin` 4 + 4). A lg gli stessi bottoni **mostrano l'etichetta** e crescono —
Assistenza 137, Chiudi 94, utente 167 — quindi la larghezza a xs non è un valore da
congelare ma il risultato di `icona + padding`.

**Corretto** sulla variante che `login` usa davvero — che è **`area=vol`**, non `public`:
padding **9** e **5** (non 10 e 6: la base del bottone Figma è 26, cioè icona 24 più 1+1),
gap **8**. Risultato 44 e 36, esatti.

| inchiostro delle icone a xs | kit | prima del giro 7 | ora |
|---|---|---|---|
| | 332..395 (**64**) | 338..392 (54) | **327..387 (61)** |

**Resta**: il gruppo è **~5px a sinistra**, ed è lo stesso `-6` del `navbar-wrap` già
modellato a sinistra col `component/header/brand/margin-left`. A destra non si può fare
con un padding — servirebbe un padding **negativo** — quindi la via è
`layoutPositioning: 'ABSOLUTE'` sul gruppo, ancorato a destra con offset −6: legittimo,
perché il margine negativo del kit è letteralmente «fuori dal flusso». Non eseguito.

> **Una variante si identifica interrogandola, non deducendola dal nome della pagina.**
> Davo per scontato che `login` usasse `area=public`: usa `area=vol`. Se avessi corretto
> «la variante pubblica» avrei scritto valori giusti sul componente sbagliato — e la
> verifica visiva su `login` non avrebbe mostrato nulla, perché quella variante non la
> rende.


## Giro 9 — il `margin: 0 -6` del `navbar-wrap`, modellato una volta per entrambi i lati

Il difetto residuo dell'header non erano due difetti ma **uno solo, simmetrico**: il kit ha
`.container` padding **12** e dentro `.navbar-wrap` con `margin: 0 -6`, quindi la scatola
utile dell'header comincia a **6** e finisce a **larghezza − 6**. Poi il brand aggiunge i
suoi **12** a sinistra.

In Figma il livello `navbar-wrap` non esiste, quindi la deviazione si porta sui due nodi
che restano:

- **`container`** dell'header: padding legato alla nuova
  `component/header/wrap/padding` = **6** a tutti i modi (`tech/grid/margin` 12 meno i 6 del
  margine negativo). Sostituisce il legame a `tech/grid/margin`, ed è giusto così: la
  scatola utile dell'header **non è** quella del container di pagina;
- **`navbar-brand`**: `component/header/brand/margin-left` portata da 6 a **12** a xs
  (0 da sm, dove il brand è centrato).

| a xs | kit | prima | ora |
|---|---|---|---|
| logo | 20..165 | 13..159 | **18..165** |
| gruppo icone | 332..395 (64) | 338..392 (54) | **333..393 (61)** |
| fine del gruppo (geometria) | 408 | 402 | **408** ✅ |
| fine del gruppo a lg | 1176 | 1170 | **1176** ✅ |

I 3px di inchiostro che restano sulle icone e i 2 sul logo sono la **geometria interna dei
vettori della library**, già nominata: la regola vieta di ridisegnarli.

> **Il difetto era uno, e l'avevo contato due volte** — «logo spostato» e «icone spostate»
> — perché guardavo i due estremi invece della scatola che li contiene. Cercare la causa
> comune *prima* di correggere avrebbe evitato tre tentativi: il primo giro avrebbe dovuto
> chiedersi perché **entrambi** i lati sbagliavano di 6.

Confronto a blocchi a xs: **7,04 % → 6,94 %**, e l'header non ha più difetti di posizione.

