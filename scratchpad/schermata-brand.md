# `brand` — aperta il 21/08: Σ 0,06 e sette difetti

Prima schermata aperta con **tutti i blocchi già a delta zero**. I dieci blocchi
`main > .content` combaciano col kit alle quattro bande a **≤ 0,03**:

| | xs | sm | md | lg |
|---|---|---|---|---|
| Σ\|Δ\| dei 10 blocchi | 0,04 | 0,02 | 0,02 | 0,02 |

> **Un delta piccolo non è una schermata quasi giusta, e qui non lo è nemmeno un delta piccolo
> BLOCCO PER BLOCCO.** La scomposizione a due livelli — che su `bacheca` e `appuntamenti-home`
> aveva nominato la causa da sola — su `brand` dice soltanto che non c'è niente da correggere
> *in altezza*. Tutti e sette i difetti trovati sono invisibili a qualunque misura di
> geometria: il cancello che li trova è uno solo, ed è l'affiancamento a scala 1.

Diff a blocchi 8×8 a xs: **21,19 % → 20,33 %** in due giri; a lg 12,20 % → 12,06 %.

## Chiusi

1. **Le quattro card `Card/picture/stretch` a xs erano `FIXED 360` in una riga da 390.**
   A sm, md e lg sono `FILL` — l'**incoerenza fra bande** lo nomina senza bisogno del kit. Il
   testo andava a capo 30px prima, e l'altezza non se ne accorgeva perché la card è clampata
   (`.line-clamp`, `max-height`): *un difetto assorbito da un clamp non muove un pixel*.
2. **`Come attivarla` e `Aenean fermentum nisi` allineate a sinistra a xs.** Il kit centra.
3. **Due link inline resi come testo normale** — `homepage poste.it` (infotabs) e
   `non consectetur nibh interdum` (showcase). Nel markup sono `<a>`; in Figma erano un
   segmento solo. Ora portano `UNDERLINE` e il colore legato a `interaction/label`.
4. **Dodici illustrazioni sbagliate**: il kit usa `ico-generic-risparmio` (moneta con le
   foglie) sette volte per pagina, e Figma rendeva due *equivalenti dichiarate* diverse —
   `Badge-80x80/Prodotti Type=Risparmio Postale` (un salvadanaio) e
   `Badge-80x80/Operazioni Type=Rendimenti`. Aggiunto l'asset vero alla page `Asset` e montato
   sulle quattro bande.

## La regola di `.main-pills h2`, misurata su nove pagine

**A xs è `center`, da sm è `start` — con due eccezioni, e stanno tutte e due nel markup:**

| caso | xs | sm+ |
|---|---|---|
| `.main-pills` (anche `-lead`, `-showcase`, `-collection-link`) | **center** | start |
| `.main-pills-basic` | left | start |
| h2 con l'utility **`text-left`** | left | left |

La terza riga è la più insidiosa: a lg rende `left` dove tutto il resto rende `start` — stesso
pixel, **valore dichiarato diverso**, ed è quello a dire che vince un'altra regola. Su
`cerca-spedizioni` sono cinque intestazioni su dieci.

⚠ **Censimento aperto, NON eseguito**: sui 200 frame, a xs, **11 intestazioni su 18** sono
`LEFT` dove la regola chiede `CENTER`, e stanno su sette schermate — cinque delle quali
**dichiarate chiuse** (`cerca`, `cerca-risultati`, `cerca-spedizioni`, `landing`, `premium`).
Non l'ho applicato in blocco perché il censimento Figma trova 18 intestazioni dove il kit ne
rende molte di più: il predicato (lo stile di testo) non le prende tutte, e una passata su un
predicato incompleto tocca le sbagliate. Va rifatto cercandole per **contenimento in
un'istanza `main-pills`**, non per stile.

## `resetOverrides()` dopo uno swap fa due cose diverse a seconda di dove sta il nodo

È la trappola cara di questo giro, e il costo è stato due giri di correzione.

> **Su un'istanza ANNIDATA nella struttura di un'altra istanza, `resetOverrides()` annulla
> anche lo `swapComponent` appena fatto** — perché lo swap *è* un override. Su un'istanza
> **autorata in pagina** invece lo swap sopravvive. Stessa coppia di righe, due esiti opposti,
> nessun errore: nove illustrazioni su dodici erano tornate al vecchio asset **col nome nuovo
> già scritto sopra**, cioè nella forma che un censimento sui nomi certifica come corretta.

> **E sulle tre autorate ha tolto il `layoutPositioning: ABSOLUTE`.** L'illustrazione è caduta
> nel flusso *dopo* l'etichetta, il `.keybtn-wrap` è passato da 120 a 184 sbordando dal
> genitore — e **le 200 altezze non si sono mosse di un millesimo**, perché il genitore è
> fisso. La firma è nel rapporto fra due scatole: un figlio più alto del padre.

La forma sicura, quando serve togliere una vernice ereditata, è **riassegnare `fills`
esplicitamente** invece di azzerare tutto.

Fatti del kit da non ri-derivare: `.keybtn-wrap` è alto **120** con `padding-top: 92`,
`background-position: 50% 0` e `background-size` **80 su `.keybtn-large`, 64 su `.keybtn`** —
la misura cambia con la classe, **non col breakpoint**; l'etichetta è 14/20 centrata.

## Chiusi nel secondo giro: il marchio e le frecce

**Il marchio Postepay.** Il kit usa `logo-postepay-brand.png` — la parola in due pesi, dritta;
Figma montava `Carta postepay · brand=postepay`, che è il logotipo **corsivo del prodotto
carta**. In library il marchio dritto non c'è (cercati `Postepay`, `Loghi`, `wordmark`): tornano
solo `Carta postepay` e `Poste Italiane`. Aggiunto alla page `Asset` per la cascata e montato
sulle quattro varianti del set.

> **Avere *un* logo di quel brand non è avere *quel* logo.** L'equivalente montata era remota,
> pubblicata, non ghost e semanticamente vicina: passa ogni censimento sui legami. A tradirla è
> il **rapporto d'aspetto** — 4,90 contro i 4,659 del kit — che a lg la rendeva 8px più larga a
> parità di altezza. È la stessa firma già scritta per il marchio della navbar.

**Le frecce di «Notizie».** Il kit ne rende due, 36×36 con gap 8, e la coppia sta **12 prima del
bordo destro del contenuto** a tutte e quattro le bande (misurato: 310/652/890/1145). In Figma
non c'erano — e il nome del nodo dell'intestazione, `content-heading (padding-right 116: il posto
delle frecce)`, dice che lo spazio era stato riservato e le frecce mai messe. Aggiunte come
istanze `ABSOLUTE` con vincolo `MAX/MIN`: **delta 0 su x e y alle quattro bande**.

**Il sottotitolo dell'abstract**, trovato per strada: `color/neutral/30` (#46474A) dove il kit dà
**#1A1C1E** su tutte e quattro le bande — un grigio attenuato al posto del colore di testo di
default. E il suo contenitore era 336 a xs in un'istanza da 390.

> **Un `minWidth` sulla main è un morsetto che `FILL` non batte, e da dentro l'istanza non si
> scrive.** Dopo aver messo il container a `FILL`, md è passato da 992 a 940 e **sm è rimasto a
> 744**: stessa scrittura, stesso round-trip, due esiti. La differenza era un `minWidth: 744`
> ereditato dalla main — che `overriddenFields` non elenca e che si vede **solo interrogandolo
> per nome**. *Quando la stessa leva funziona su una banda e non sull'altra, la banda ferma ha un
> vincolo in più, non meno propagazione.*

## Restano aperti

- La pista del carosello «Notizie» è più larga del kit (la prima card finisce a ~350 invece di
  ~325 a xs): è la stessa classe già chiusa su `home`, dove `.slick-list` vale la scatola del
  `.container` e non il suo contenuto.
- **Di sistema**: le 11 intestazioni `.main-pills h2` allineate a sinistra a xs (v. sopra).


## La freccia del select di «Come attivarla» (rilievo dell'utente)

Il kit non la disegna come elemento: è un **`background-image` sul `<select>` stesso** —
`007a-expand-more-m.svg`, `background-size: 20px`, `background-position: 100% 50%`. Cioè
**20×20, a filo del bordo destro del select e centrata in verticale**. Nel wrapper da 356×44
(padding `2px 16px`) cade a **(320, 12)**.

Due difetti diversi sullo stesso pattern, e il secondo si vedeva solo cercandolo:

| | prima | dopo |
|---|---|---|
| `brand` xs | **24×24 a y 29** — sbordava di 9px sotto il box | 20×20 a (320, 12) |
| `scheda-default` xs | **la freccia non c'era affatto** | 20×20 a (320, 12) |

> **La classe è quella già vista sulle bande: due consumatori dello stesso include, due difetti
> opposti.** Su `brand` la freccia c'era ed era sbagliata, su `scheda-default` mancava — e
> nessuno dei due muove un pixel di altezza, perché il wrapper è alto 44 per conto suo e
> l'icona è assoluta. Il `select` è `visible-xs`, quindi esiste **solo a xs**: cercarlo alle
> altre bande dà zero e sembra che il pattern non ci sia.

⚠ Nota di sonda: `.select-wrapper` **non compare in nessun CSS del kit** — né in `core.css` né
nei fogli d'app. La geometria si legge solo dal DOM renderizzato, che è poi la regola generale
di questo progetto.

## La pista del carosello «Notizie», e il token che mancava

Chiusa. Pista e prima card ora coincidono col kit alle quattro bande:

| | kit | Figma prima | Figma dopo |
|---|---|---|---|
| xs | 414 @ 0, card a 12 | 390 @ 12 | **414 @ 0, card a 12** |
| sm | 744 @ 12, card a 24 | 720 @ 24 | **744 @ 12, card a 24** |
| md | 964 @ 30, card a 42 | 940 @ 42 | **964 @ 30, card a 42** |
| lg | 1164 @ 85, card a 97 | 1140 @ 97 | **1164 @ 85, card a 97** |

> **Il passo era già esatto: sbagliava solo dove la pista TAGLIA.** Le card erano 321 · 348 ·
> 298 · 364 con gap 24, cioè un passo di 345 · 372 · 322 · 388 — il passo delle slide del kit,
> al pixel, a tutte e quattro le bande. A divergere era la larghezza della pista, e quindi
> quanto della card successiva si vede: 45px invece di 57 a xs. *Un carosello si può sbagliare
> nella finestra senza sbagliare in nessuno dei suoi contenuti.*

**Il modello del kit**: `.slick-list` è larga quanto la **scatola del `.container`** e non
quanto il suo contenuto — `margin: -8px -6px` + `padding: 8px 6px 15px`, che si annullano — e le
slide partono dal bordo del container, con il `col` interno che rientra di 12. Cioè il kit taglia
il carosello ai bordi del **container**, non della colonna.

**La ricetta per farlo in Figma esisteva già su `home`** e non l'avevo riconosciuta:
`minWidth` = `maxWidth` legati a un token di larghezza, su un figlio la cui colonna ha
`counterAxisAlignItems: CENTER`. Il figlio sborda **simmetricamente** di 12 per lato e cade
esattamente sul container. È l'emulazione del margine negativo che Figma non ha.

> **Il token giusto non c'era, e la guardia me l'ha detto prima di scrivere.** Avevo puntato
> `tech/grid/width/container/col-12`: a xs vale **767**, non 414, perché a xs il container del
> kit è *fluido* e quel token porta il tetto della banda. Il gemello `tech/viewport/default-width`
> è giusto a xs (414) e sbagliato da sm (768 contro 744). Nessuno dei due da solo, e nessun altro
> token del file, vale 414 · 744 · 964 · 1164.
> Creato **`tech/container/rendered-width`** come **alias per modo** — viewport a xs, scatola del
> container da sm — quindi **nessun numero nuovo**: segue da sola le ribasature della griglia.

⚠ **Restano ~8 caroselli `.slick-h-scroll` con la stessa firma**, su `home` (2), `index`,
`carte`, `scheda-default`, `a02`. Il token ora c'è; la passata va fatta **misurando ogni
carosello**, perché non tutti tagliano al container: quello di «Servizi in evidenza» su `home` è
legato a `tech/viewport/default-width`, cioè taglia al **viewport**, e va verificato contro il
kit prima di uniformarlo.
