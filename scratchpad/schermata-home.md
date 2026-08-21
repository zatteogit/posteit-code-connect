# `home` — le card picture, il clamp e gli asset del kit (20/08)

Giro aperto su richiesta dell'utente: *«il clamp non è quello del kit, alcune card non hanno
sfondo. Metti contenuti del kit. usa stili semantici propri dove serve»*, poi *«verifica anche
il taglio della card che avviene sul margine destro»* e *«mancano pure le frecce del carousel»*.

Esito: **6702,84 · 5236,54 · 5569,69 · 5138** contro il kit **6702,80 · 5236,53 · 5569,69 ·
5138** (Δ 0,04 / 0,01 / 0 / 0); diff a blocchi 8×8 **16,81 / 14,97 / 14,13 / 12,28 % →
15,61 / 11,18 / 11,12 / 9,97 %**. Le 200 bande della page: somma invariata sulle chiuse,
`brand` riportata a Δ 0,02 (v. sotto), `myposte-index` — che era e resta aperta — si muove.

## `.line-clamp` non è un troncamento: è un box con `max-height` e un `::before` incollato

`core.css:449` — `overflow:hidden`, `position:relative`, **`text-align: justify`**,
**`padding-right: 15px`**, `max-height` per classe. I tre puntini sono `:before`
(`content:"..."`, assoluto a `right:0 bottom:0`, `background:#fff`), quindi **non dipendono dal
testo**: ci sono sempre, e si vedono solo quando il testo trabocca — misurato dal DOM
(`scrollH` contro `max-height`) sulle quattro bande.

| famiglia | classi | max-height xs·sm·md·lg | puntini |
|---|---|---|---|
| `.pattern/card/picture/mosaic` | `line-clamp-3` | 72 · 72 · 72 · **81** | xs, sm |
| `.pattern/card/picture/mosaic-stretch` | `line-clamp-2 -sm-3 -xs-3` | 72 · 72 · **48** · **54** | md |
| `Card/picture/stretch` | `line-clamp-2 -xs-3` | 72 · **48** · 48 · **54** | sm |

> **Il modello giusto è `HUG` + `maxHeight`, non `FIXED`.** Con `FIXED` il taglio morde sempre;
> col `maxHeight` morde solo se il testo lo supera, che è ciò che fa `max-height` in CSS. La
> differenza si vede a lg, dove il testo sta in 52 e il clamp vale 81: con `FIXED` la card
> cresceva di 29.

> **A lg il corpo è 18/26, e la rampa esisteva già.**
> `#homepage .display-pop .panel-cards-picture .cards-content p` (`core.css:14434`). Creato
> `component/card/picture/{font-size,line-height}` in `Responsive` — 16/24 a xs·sm·md, alias al
> gemello in `Typography Variant` a lg — e lo stile **`component/card/picture/body`**. NON riusa
> `component/section/body`, che ha gli stessi numeri ma è ancorata a `.main-pills`.

## «Alcune card non hanno sfondo»: era vero, ed era una variante su quattro

`mosaic-stretch` **xs e sm** non avevano nessun nodo che dipinge — la radice portava bordo
(trasparente) e raggio ma `fills: []`, e non c'era il `wrap` che md e lg hanno. Corollario del
giro: le ombre erano **due** su sm·md·lg (`elevation/responsive` sulla radice *più*
`elevation/raised` sul nodo che dipinge). Normalizzato secondo la ricetta: **un solo nodo
dipinge**, e porta fondo, bordo (`semantic/elevation/responsive/border-color`), raggio e
**`elevation/responsive`**.

## Il padding del `panel-wrap` era letterale, e sbagliato a sm

Kit: **16 a xs, 24 da sm** su tutti e quattro i lati (`.panel-wrap`, misurato su 4 bande).
Figma aveva `24/16/24/16` a sm e su tutte le bande di `mosaic-stretch`. Legato a
`component/card/panel-wrap/padding`, che esisteva già coi valori giusti.

## Gli asset: i quattro file del kit erano già nella page `Asset`

`cards-picture-mosaic-04a` (≤991) e `-04c` (≥992) per la mosaic; `cards-picture-01b` / `-01a`
per la stretch. I segnaposto grigi erano posizionati **alla misura nativa e all'offset giusto**:
bastava sostituire la vernice. Le finestre di ritaglio combaciano col kit al pixel su tutte le
bande. Spenta anche la property `mostra-specifica`, che disegnava il rettangolo tratteggiato
della focus area sopra la foto.

`ico-flush-ufficio-postale@2x` **non era in library né nella page Asset**: aggiunto alla page
`Asset` (cascata del 19/08) e messo come istanza in `Card/bg/default`. Il kit lo rende
`background-size: **170px** a xs, **190px** da sm` con `background-position: 100% 100%` sul
padding box — cioè 170×127,5 / 190×142,5 ancorati in basso a destra, non 200×120 centrati.

## Le frecce, e il difetto che il legame ha svegliato

Il kit dà le frecce al carosello mosaic a **xs e sm** (a md/lg il blocco non è un carosello):
mancavano. Aggiunte a `x 310 / 652`, `y 1607 / 1298`, delta 0.

Sul carosello «Servizi in evidenza» il difetto era più grosso e valeva anche altrove:

> **La pista `.slick-list` è larga quanto la SCATOLA del `.container`** (414 · 744 · 964 · 1164),
> non quanto il suo contenuto: ci arriva col `margin: 0 -12` della `.row`. Il portatore in Figma
> è il clamp `minWidth`/`maxWidth`, e va **legato** (`tech/grid/width/container/col-12`, e
> `tech/viewport/default-width` a xs, dove il container è fluido) — era letterale **1164 su una
> variante `md-lg`**, quindi a md sborda di 200 e le frecce finiscono fuori dal viewport.
> L'eccedenza va ripartita sui due lati (`counterAxisAlignItems: CENTER` sulla colonna), non
> lasciata tutta a destra.

> **Un pin inerte diventa vivo quando leghi il valore che mascherava.** L'istanza della pista sul
> frame **md** era pinnata `Responsive = lg`: con il clamp letterale non produceva nessuna
> differenza, col clamp legato ha prodotto i 200px. È la classe già censita il 14/08, e la firma
> è sempre la stessa — un discendente che dichiara una banda diversa da quella del frame che lo
> contiene. Tolti tutti i pin `Responsive` ridondanti dai 4 frame di `home`.

> **«Vedi tutti» non era scentrato: era allineato a MIN dentro un contenitore più largo.** Lo
> SLOT dei bottoni di `btn-container-center` va a `CENTER`. ⚠ Non si corregge sul main
> `button-group/default`, che serve anche i `.btn-container` **senza** `text-center`: manca un
> asse di allineamento alla famiglia, e finché non c'è resta un override d'istanza.

## Il numero giusto coi pezzi sbagliati, due volte nello stesso giro

- Le due card `mosaic-stretch` a sm sono 373 dove il kit dà 397, perché
  «affidabile per gestire le tue esigenze?» misura **283,03px** in Chromium contro i 283
  disponibili e va a capo, mentre Figma la fa stare. Non è un residuo da dichiarare: il kit
  **equalizza** quella riga (`equalize-group-4 equalize-forced`, quindi anche a xs), e il modello
  fedele è `FILL` sulle corte e `HUG` sulla più alta. 397 · 397 · 397.
- `brand` era a Δ 0,01 **per compensazione**: le sue 4 card `Card/picture/stretch` avevano il
  testo segnaposto e un `p` alto 56 invece di 48, e i due errori si annullavano. Messo il
  contenuto del kit sono scese a 375 — cioè l'altezza *naturale* giusta — e la pagina è andata a
  −16. Il pezzo mancante era l'equalizzazione: `doEqualize` scrive `min-height` **383 a sm·md,
  188 a lg, 0 a xs** (misurato dal DOM su `brand`), e quel minimo viene da un altro elemento
  dello stesso scope numerato, che sta su un'altra riga — quindi il `FILL` per riga di Figma non
  lo può produrre. Portato come **`minHeight` sull'istanza di pagina**, che è contenuto autorato
  e si lascia scrivere. `brand` torna a Δ 0,02 con i pezzi giusti.

> **`minHeight` si scrive su un'istanza autorata in pagina.** La nota «non sovrascrivibile in
> un'istanza» vale per la struttura interna di un'istanza, non per un'istanza che è contenuto
> della pagina — stessa distinzione già pagata su `layoutMode` in `cerca-spedizioni`.

> **Il genitore di una card in una riga `WRAP` non è la sua cella.** Ho scritto l'altezza di
> equalizzazione su `c.parent` credendolo la cella: era la riga con dentro tutte e quattro, e le
> quattro card sono collassate a 1px. Il rilevatore è stato il totale di pagina (−700), non la
> lettura del nodo.

## Aperte, misurate

- `Card/bg/default`: le due varianti `img-position=default` e `=flush` differivano **anche** per
  il clamp `col-sm-9` su `card-content` (presente solo su `default`). Allineato; ma l'asse
  `img-position` mescola due cose — quale illustrazione e come è ancorata — e andrebbe separato.
- Le frecce a **md** restano 10px più in alto del kit: la variante `md-lg` è condivisa e il kit
  le vuole a `y` diverse (918 contro 890). Chiede o un asse in più o un token per modo.
- `mosaic-stretch` md·lg: la card ha **due** bordi (radice trasparente `incl:true` + `wrap`), che
  si annullano nel totale ma spostano di 1px il bordo dipinto e stringono il `panel-wrap` di 2.
- Il campaign banner «PosteMobile» rende un viola pieno dove il kit ha un gradiente.
- L'icona del blocco «media object» a sm non è quella del kit (valigetta contro valigetta con
  disco giallo e lucchetto).

## Secondo giro (21/08): ciò che il cancello visivo trova e nessun'altezza vede

Diff a blocchi 8×8 **15,6 / 11,2 / 11,1 / 10,0 % → 8,44 / 9,41 / ~8,3 / 7,27 %**, con le
**200 altezze ferme alla cifra** (542.969,1287 prima e dopo) e tutte le schermate chiuse a
Δ≈0 — `assistenza-chiamaci`, che condivide `Media/Default`, esattamente a **0**.

> **Un ritaglio ridotto mi ha fatto scrivere due voci di backlog false.** Avevo lasciato
> aperte «il banner campagna rende un viola pieno dove il kit ha un gradiente» e «la CTA
> dell'hero è allineata a destra nel kit». Campionando la colonna x=740 il gradiente è
> **identico riga per riga** (127,0,217 → 88,0,151): la voce non esisteva. E la CTA non è a
> destra, è **centrata** (`.btn-container.text-xs-center.text-sm-left`): a destra ce l'aveva
> messa il bordo del ritaglio. *Terza e quarta voce ri-misurata che cambia causa in due
> giorni: la lista si scrive per ricordare dove guardare, non cosa è vero.*

**La CTA dell'hero a xs.** Stessa firma di «Vedi tutti»: il `btn-container` è `CENTER`, ma il
suo SLOT è `MIN` e il bottone resta a sinistra. Centrato lo slot **solo a xs** (kit
`133,7 · 24 · 42 · 97`, Figma `133,5 · 24 · 42 · 97`). ⚠ Non si corregge sul main
`abstract-advantage`: la classe è **per consumatore** — l'hero e Concept B ce l'hanno,
Concept A no (`btn-container mt-md-3`, allineato a sinistra a tutte le bande).

**L'icona del media object.** Il kit usa `ico-generic-business@2x.png` (182×166, reso
**91×83**); Figma aveva un `Badge-80x80/Info/Consulente` remoto, cioè un'equivalente di
library di misura diversa. Aggiunto l'asset alla page `Asset` (cascata del 19/08) e messo sul
main a 91×83 — posizione e scatola combaciano col kit alle quattro bande. ⚠ L'icona è
**editoriale per consumatore** (`assistenza-chiamaci` usa `ico-cloud-call-me` e
`ico-cloud-risparmia-tempo`): il default vale per `home`, gli altri vanno scambiati
sull'istanza e i loro asset aggiunti.

**La card news, due difetti in fila.**

> **La scatola di uno `<span>` inline non entra nell'altezza del suo blocco.**
> `.panel-heading-subinfo` misura **24** (la line box), mentre lo `<span class="news-date">`
> ne misura 30 perché ha un `padding-bottom: 8` che stacca il filetto giallo. Figma sommava
> tutto e faceva 34, e il `mb-4` era modellato come gap 16 invece di 24. Rimessi: subinfo
> **FIXED 24** con `clipsContent: false` (il filetto deve continuare a vedersi) e gap **24**.
> Il `panel-heading` torna a 138, il titolo a 5648,8 e il paragrafo a 5746,8 — il kit al
> decimo.

> **`\n` in Figma apre un PARAGRAFO, e ci somma il `paragraphSpacing` dello stile.** Il kit
> ha un `<br>`, cioè un a capo di RIGA: `body/medium/regular` porta `paragraphSpacing: 8`, e
> quegli 8 comparivano in mezzo al testo — le prime sei righe combaciavano e le ultime tre
> erano spostate di 8. Il carattere giusto è **U+2028 (LINE SEPARATOR)**, che va a capo senza
> aprire un paragrafo: il `p` passa da 248 a 240 sul main e da 224 a **216** in pagina, cioè
> il valore del kit. ⚠ Il testo sta in una component property, quindi si scrive con
> `editComponentProperty(..., {defaultValue})`, non sul TEXT; e **il carattere letterale
> spezza il parser** dello script — va scritto `String.fromCharCode(0x2028)`.

**Il ritaglio dell'immagine mosaic a xs, e come si esprime un `object-fit: fill`.** Il kit
rende l'`<img>` **743×228** in una finestra alta 185: l'asset è 743×**195**, quindi è
**stirato**, non ritagliato in proporzione. Il frame che porta l'immagine sta dentro
un'istanza del building block `media/picture/image` e **`resize()` è un no-op silenzioso**
(nessun errore, la rilettura dà il valore vecchio). La leva che resta è il **paint**, che
sulle istanze si sovrascrive: `scaleMode: 'CROP'` con `imageTransform [[1,0,0],[0,195/228,0]]`
— il frame intero mostra i primi 195/228 dell'immagine, e la finestra visibile ne mostra i
primi 185/228, che è esattamente il kit. Da sola questa correzione vale **2,25 punti** di
blocchi accesi a xs.
