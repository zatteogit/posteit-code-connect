# `cerca-risultati` — Σ 0, e il cancello visivo (26/08)

Base: `3839 · 2804 · 2970 · 2960`, il kit al pixel alle quattro bande.
Checksum delle 200 altezze **555.640,8827 prima e dopo ogni intervento visivo**.
Diff a blocchi 8×8: **15,60 / 12,06 / 8,97 / 9,02 % → 14,40 / 9,08 / 6,57 / 6,02 %**.

## 0. Prima di chiudere: i commenti aperti sul nodo

Direttiva dell'utente (26/08): **prima di chiudere una schermata si controlla se ci sono
commenti aperti sopra.** I commenti non stanno nel Plugin API: solo nella REST
(`GET /v1/files/:key/comments`), e ora c'è `tools/gate/commenti.py` (`--aperti`, `--nodi`,
`--json`; il token si passa in ambiente, mai su file tracciato).

Stato al 26/08: **475 commenti**, 362 radici (**77 aperte**, 285 risolte), 113 risposte.
Proiettando i pin sui nodi — `client_meta` dà `node_id` + `node_offset`, e si prende il nodo
più piccolo che contiene il punto — su `cerca-risultati` ne cadeva **uno**: `1895656827`
del 21/08, «img?», dentro `content (risultati correlati) > Wrap > layout/content-wrap`.

La mia risposta di allora («è un buco di library dichiarato») era **superata**: la cascata
degli asset del 19/08 dice che se l'asset non è in library ma è nella page `Asset` si usa
quella, e le due schede `bancoposta/cards-detailed-bg-01a@2x` e `-01b@2x` c'erano. Le foto
infatti erano già dipinte e giuste. Il commento però puntava alla cosa giusta: **il difetto
era il resto della colonna**, e sono venuti fuori tre difetti veri (§2, §3, §4).

## 1. Il numero: la quarta card

Chiuso prima del giro visivo. La 4ª card (`panel-cards-default-icon`) era `+32` a xs e `+24`
da sm: Figma aveva un `button-group/default` con `paddingTop: 8` e un bottone da 52, dove il
kit ha un solo `<a class="btn btn-xs btn-default">` «Scopri di più» **dentro `.cards-content`**
— senza `.btn-container`, quindi senza gli 8 di `margin-top`.

## 2. Lo scostamento della foto è un `left`, non una centratura

Misura dal DOM (`.panel-cards-detailed-bg .picture-wrap-left picture`): il kit mette
**`left: -10` a sm** (`core.css:13807`), **`-3` a md** (`:14100`), **`-6` a lg** (`:14361`),
0 a xs. Vale per **tutte** le card della famiglia, `mode-stretch` compresa.

In Figma l'atomo `.atom/media/detailed/image/vertical` risolveva l'offset con un vincolo
**`CENTER`** sull'immagine: per la variante `scala=1` (immagine 310 in una colonna
291·304·298) la centratura dà −9,5 / −3 / −6, cioè **per caso** i valori del kit; per
`scala=stretch` (immagine 210 in una colonna 200) darebbe −5, e stava a **0**.

> **Due meccanismi che danno lo stesso numero su una variante non sono lo stesso
> meccanismo.** La centratura coincide col `left` del kit solo dove la colonna è larga
> quanto il kit l'ha disegnata; sulla variante stretch la coincidenza salta e l'errore
> arriva a 10px. Il carrier giusto è il valore che il CSS scrive, non quello che lo
> riproduce in un caso.

Costruita **`component/card/detailed/picture-shift`** (0 · 0 · 7 · 4). `x` non è legabile a
una variabile, quindi vale la conversione già usata per `hero/intro`: la foto è ancorata a
**−10 costante** dentro un frame `shift`, e il `paddingLeft` per modo la riporta al valore
della banda (`padding − 10` = −10 / −3 / −6). Il padding non può essere negativo: per questo
l'ancora è il valore più negativo e la variabile porta la differenza.

⚠ Convertendo la variante ad auto-layout il root è passato a HUG e la colonna è cresciuta a
210·217·214 dove il kit dà 200 — geometria giusta dentro, scatola sbagliata fuori.
`primaryAxisSizingMode`/`counterAxisSizingMode` a `FIXED` la rimettono a posto.

Esito: dx **−10 / −3 / −6** su tutte le card, colonne 200 al pixel.

## 3. Il kit lascia i 200px vuoti A DESTRA

`cards-detailed-bg-stretched-02` non ha `<picture>`. Il `.panel-wrap-right` resta
`calc(100% − 200px)` (518 · 738 · 938 misurati) **e il pannello è flex**, quindi con un solo
figlio il testo si piazza in testa e i 200px avanzano **a destra**. Figma teneva il
`col-picture` vuoto a sinistra e spingeva il testo di 200px.

Non è esprimibile con un booleano solo — Figma non lega un nodo alla **negazione** di un
BOOLEAN — quindi la forma è quella già usata per i pannelli del drawer: `col-picture.visible`
legato a `mostra-immagine`, e un `col-spazio` di 200 dopo il `Panel` legato a un
**`mostra-spazio`** nuovo (default `false`, così nessun consumatore con immagine si muove).

Sul consumatore: `mostra-spazio = true` sulle tre bande sm·md·lg della card senza foto.
Titolo a **dx 25** dal bordo della card, come il kit.

## 4. Il testo era centrato nella riga invece che ancorato in alto

Il `wrap` delle varianti `breakpoint=sm` aveva `counterAxisAlignItems: CENTER` col `Panel`
in `HUG`: in una riga da 200 un pannello da 192 usciva a **y+4**. Il kit dà al
`.panel-wrap-right` l'altezza della riga e `padding-top: 24`. `MIN` + `Panel` in `FILL`, e le
righe d'inchiostro combaciano (kit 1339·1381·1405·1450, Figma 1343→1339 ecc.).

## 5. Quello che ha trovato solo l'affiancamento

- **L'illustrazione del sondaggio era un altro asset.** Il kit dà `ico-cloud-online@2x`
  (200×120, `img-responsive m-auto`); Figma aveva `Risparmia tempo Copy` — remota,
  pubblicata, non ghost: passa ogni censimento sui legami. È lo stesso difetto trovato su
  `cerca-spedizioni` il 16/08, e allora `ico-cloud-online` non era in library; **oggi è nella
  page `Asset`** (`14743:115287`), quindi la cascata si chiude al secondo gradino. Scatole
  invariate (200×120 · 149,5×89,7 · 164,3×98,6 · 200×120 = il kit).
  ⚠ `resetOverrides()` dopo uno `swapComponent` su un'istanza annidata **annulla lo swap**:
  lo swap È un override. La prima passata è tornata indietro in silenzio.
- **La card «Elementum» aveva l'icona sbagliata e la taglia sbagliata.** Il kit:
  `.panel-cards-default-icon.mode-right.mode-large` → `background-size: 80px`,
  `background-position: calc(100% − 16px) 16px` (24 da sm), padding `16px 112px 16px 16px`
  (24 da sm). Figma: un `Badge-80x80/Info/Prosegui in app` (telefono viola) a 64×64 con
  `Icon size=default`. Il set `simple/icon` **aveva già** la variante `large` con la colonna
  a 80 e il testo a 560. Portata a `large` + `Icon Type = ico-generic-document` +
  `paddingRight 16`: pannello **388×258 · 718×202 · 938×178 · 1138×178** e testo
  **260 · 582 · 802 · 1002**, il kit alla cifra.
  ⚠ `setProperties` che cambia una VARIANTE azzera le property di testo: variante in una
  chiamata, testi e icona nella successiva.
- **Le due `h2.content-heading` erano a sinistra a xs.** `core.css:12874` le centra sotto
  768. Corrette «Risultati» e «Risultati Correlati» (la terza, `text-center`, era già giusta).
- **Il media-wizard a lg**: il kit centra l'immagine (200) nella colonna `col-sm-3` che a lg
  è larga 206 → +3, e il testo parte a 382. Figma la teneva a filo (152) e il testo a 376.
  `paddingLeft 3` sul contenitore esterno e `27` su quello del testo: immagine a **155**,
  testo a **382** largo **666**. A sm e md la colonna è più stretta dell'immagine, quindi
  l'immagine la riempie e Figma era **già esatto** (49 e 147,5 contro 49 e 147,3).

## 6. Residui dichiarati

- **La riga prezzo/CTA a sm è divisa 50/50 dove il kit dà `col-sm-3` + `col-sm-4`**
  (149,5 e 207,3 con 24 di gutter): i bottoni partono a 529,5 invece di 511,7, **18px**.
  Figma divide lo spazio libero fra i figli `FILL` in parti **uguali** e le proporzioni non
  sono esprimibili; `minWidth`/`maxWidth` e `resize()` non si scrivono dentro un'istanza. Il
  carrier è una variabile per modo sulla main di `detailed/bg`, che ha **44 istanze**: è un
  giro di famiglia, non di schermata.
- **Le tre foto a xs** accendono 1201 blocchi con picco ~33: stesso asset, stessa scatola
  (dx −178 contro i −177,5 del kit), diverso ricampionamento. È il pavimento di questa banda.
- **Il marchio «Crescere sostenibili» del piede** è il rettangolo grigio **voluto**
  (censura dichiarata, direttiva del 26/08), non un buco.
