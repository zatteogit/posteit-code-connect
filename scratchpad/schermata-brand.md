# `brand` — da Σ 14 077 a Σ 0,06

Base: checksum 536.641,0896 → **522.588,0901**. `brand` chiude a
**6489,24 · 5401,25 · 5617,25 · 5087,25** contro il kit
`6489,2344 · 5401,2656 · 5617,2656 · 5087,2656`: delta **+0,0102 / −0,0156 ×3**,
cioè i float e nient'altro. **Dieci blocchi su dieci a delta 0.**

Cancello sulle 196 bande: **180 ferme, 16 mosse** — le 4 di `brand` (il lavoro) e
**dodici a +2** su `bacheca xs`, `carte` sm·md·lg, `conti` ×4 e `hub-indice` ×4, che NON
sono state toccate (§9, aperta e nominata).

## 1. La scomposizione, e cosa dice il conto

| # | blocco | prima (xs/sm/md/lg) | dopo |
|---|---|---|---|
| 0 | `content-abstract` | +198 / +166 / +144 / +164 | 0 |
| 1 | campagna alfa | −48,98 / −49 / −57 / −57 | 0 |
| 2 | Servizi in evidenza | 0 | 0 |
| 3 | Servizi online utili | +1362 (xs) | 0 |
| 4 | `content-main` | −0,02 | −0,02 |
| 5 | Scopri la nostra offerta | +288 / +40 / +32 / +32 | 0 |
| 6 | infotabs | −382 / −426 / −426 / −432 | 0 |
| 7 | showcase | −384 / −236 / −140 / −220 | 0 |
| 8 | pills (wizard) | 0 / 0 / 0 / +2 | 0 |
| 9 | Notizie | 0 | 0 |

I due blocchi grossi — 6 e 7 — erano **vuoti**: dove il kit ha una pillola intera
(tab verticali + pannello, 456·500·500·506) Figma aveva una `tab/tab` alta 74, e dove
ha una vetrina con tre paragrafi ne aveva due generici. Il resto sono margini che
mancavano, non contenuto.

## 2. Blocco 3: `.keybtn` non è `.keybtn-large`, e la differenza è la scatola

A xs il kit ha **due righe che si escludono**: `hidden-xs` con tre
`cards-default-icon-00a` e `visible-xs equalize-forced` con tre `.keybtn` nudi
(`brand.shtml:193-215`, etichette **Paga · Spedisci · Vieni in Poste**). Figma
rendeva le card anche a xs: 1614 contro 236.

Fatti del kit da non ri-derivare: `.keybtn` (senza `-large`) ha `margin: 4px 0` e
`padding: 4px 0 0 0`; il `.keybtn-wrap` è `padding: 92px 8px 8px 8px`,
`background-position: center 0`, **`background-size: 64px`** (`core.css:12469` e
`:12493`) — `-large` cambia **solo** quel 64 in 80. A 414 la cella è
**113,98 × 144** e il wrap 120 = 92 + 20 (una riga 14/20) + 8.

> **I 144 non sono l'altezza naturale: sono un `min-height` scritto dal JS.** La voce
> misura 124 (4 + 120) e rende 144 perché `equalizeCycle('.equalize-group','.keybtn')`
> la pareggia con la `.keybtn-large` del blocco 2 — che sta in **un'altra `.row`**, e
> condivide lo scope solo perché `equalize-group-1` compare **due volte** nella pagina
> (`brand.shtml:102` e `:180`). *Un'altezza che non torna con la somma dei suoi pezzi è
> un'equalizzazione finché non si è guardato il `min-height` calcolato.*

Modellata come contenuto di pagina — riga `HORIZONTAL` con `paddingTop 20` (16 di
`.row-space` + 4 di margine della voce), `paddingBottom 4`, gap 24, tre celle
113,98 × 144, icona 64×64 `ABSOLUTE` in alto al centro dentro il wrap.

> **Non si è riusato `.atom/carousel-servizio/sm-xs`, e la ragione è la scatola.** Quella
> famiglia ha per ancora `.keybtn.keybtn-large`: pallino 80, padding 8, gap 12 — con
> un'etichetta a una riga renderebbe 128, non 144, e l'icona sarebbe più grande di 16.
> **Voce aperta**: alla famiglia manca l'asse `size` (il kit ha `default` 64, `large` 80,
> `extralarge` 108), e finché non c'è, `.keybtn` nudo — 3 occorrenze in tutto il kit,
> tutte su `brand` — resta contenuto di pagina.

⚠ E un difetto trovato di passaggio su quella famiglia: la sua etichetta indossa
**`component/button/label/xs`** (14/**30**) dove il kit dà 14/**20**, e lo stile giusto
— `component/carousel/servizio/label` — **esiste già e non lo consuma nessuno**. È il
gemello esatto della fedbar e della barra slim: *comporre con la famiglia sbagliata non
si vede nella struttura, si vede nel corpo del testo.* Non corretto qui perché la
famiglia ha 35 istanze su schermate chiuse: va misurato prima.

## 3. Blocco 6: la pillola infotabs, costruita con quello che c'era già

`tab/vertical` e `.atom/tab/vertical-item` **esistevano**. Mancavano quattro voci e
sei pixel:

> **La colonna del kit è `3 + 8×40 + 7×(3+2+3) + 3 = 382`, e il modello ne perdeva i
> 3+3 esterni.** Le `li` hanno `padding: 3px 0` e `margin-bottom: 2` (`core.css:10571`):
> con item 40 e gap 8 il passo di 48 è esatto, ma il padding della **prima** e
> dell'**ultima** non sta in nessun gap. Messo come `paddingTop`/`paddingBottom` del
> contenitore, la colonna esce 382 al pixel. Portate anche le voci da 4 a **8**, che è
> quello che l'include ha: `pills-light-infotabs.html` è usato da `brand` **e** da
> `scheda-default`, quindi la correzione vale per tutti e due i consumatori.

Geometria del kit da non ri-derivare (`.main-pills` 456·500·500·506):
`h2` 24/36 (28/42 a lg) con `margin-bottom: 8`; la `.col-sm-12.mt-4` ha `margin-top: 24`
che **a xs collassa** con quegli 8 (le `col-sm-*` non galleggiano sotto 768) e da sm si
somma → distacco **24 a xs, 32 da sm**; a xs i tab sono sostituiti da un
`.select-wrapper.select-cyan` (#EEF0FF, raggio 4, padding 2/16, **44** alto) dentro un
`.form-group` con `padding-bottom: 24` → **68**; la colonna destra è
`.vertical-tab-content { min-height: 240px }` (`core.css:10650`), e il pannello attivo è
`h3` 20/30 + due `<p>` con `margin-bottom: 8` ciascuno.

I testi escono **al pixel** ai quattro modi (xs 30/72/168, sm 30/72/120, md 30/48/120,
lg 30/52/104): è la prova che regge di più, perché un'altezza si azzecca col numero
sbagliato e un punto di andata a capo no.

⚠ `select-cyan` **non è modellato** nella famiglia `select` (lo dice la sua descrizione),
compare **una volta sola in tutto il kit** ed è quindi contenuto di pagina; l'icona è
`base/007a-expand-more-m`, remota, e il testo indossa `body/medium/regular` come il resto
della famiglia (il kit darebbe 16/22,857: dichiarato, non muove geometria).

## 4. Blocco 7: il corpo della vetrina è contenuto, quindi è uno SLOT

`pill-showcase` aveva `Heading + p + p + button-group` **fissi**, e i due consumatori
del kit chiedono cose diverse: `pills-light-showcase-right` ha **tre `<p>` e nessun
bottone**, `-left` ha `<p>` + `<p class="fs-extrasmall">` + un `.btn-container`. Non è
una variante: è contenuto. Le sei varianti hanno ora lo SLOT **`Corpo`** al posto dei
tre nodi, e la property `p#6290:0` rimasta orfana è stata cancellata con la guardia
«nessun nodo la cita».

Correzioni di geometria che ne sono uscite: le due varianti **xs** avevano
`cards-content` con `padding: 0 12` — cioè il gutter contato due volte, perché nel kit
`.main-pills-wrap` (16) → `.row` (−12) → `.col-xs-12` (+12) si **annullano**; il corpo è
largo quanto il contenuto del wrap.

> **Il figlio EREDITATO di uno slot non si toglie prima di aver materializzato lo slot.**
> Rimuoverlo e appendere i tre paragrafi nella stessa chiamata **annulla tutto e non
> fallisce**: la rilettura mostra lo slot col solo default. La sequenza che funziona è
> *append (materializza) → append → append → remove del default*, e il primo append va da
> solo. Dopo, i figli sono normali: `remove()` riesce.

Fatti del kit: la colonna immagine è **278 fissa** da sm e la vetrina è verticale a xs
(immagine 388×275 sopra); il pannello è `1 + contenuto + 1`.

## 5. Blocco 5: la card aveva due bottoni dove il kit ne ha uno

`Card/picture/stretch` (32 istanze vive: 16 su `home`, 16 su `brand`) portava
`button/default/on-light` **+** `button/text/default` a `Size=default`, cioè 52+52 in un
gruppo alto 128; il kit ha **un solo** `.btn.btn-xs.btn-default` — trasparente, raggio
10, 14/30, **36** alto, con `001b-arrow-forward-m` in testa e `margin-top: 8`. Spento il
primo, portato il secondo a `Size=xs`: il `button-group` esce **52 a xs / 44 da sm**,
esattamente il `.panel-footer` del kit.

> **`line-clamp` si modella con `maxLines`, non con un'altezza.** Il `<p>` della card è
> `line-clamp-2 line-clamp-xs-3`: con `maxLines` 2 (3 a xs) le varianti escono
> **234 · 383 · 383 · 188**, il kit al pixel, senza congelare niente.

> **`home` non si è mossa di un pixel — e non è una buona notizia.** Le sue 16 card sono
> `layoutSizingVertical: FIXED`, quindi la correzione della main non le tocca: erano
> **giuste per congelamento**, con dentro i due bottoni sbagliati. È l'alibi già
> documentato su `landing`, e resta aperto (§9).

La griglia: riga `WRAP` con `paddingTop` = `.row-space` (16·16·24·24),
`counterAxisSpacing` = `margin-bottom` della card (16·24·24·24) e **nessun padding in
coda** — che è ciò che fa il margine negativo di `.row-fix`. Le 16 card sono `FILL` con
`minWidth` legato a **`tech/grid/wrap/xs-1-sm-2`**: a xs impilano (2×360+24 > 390), da sm
stanno in due.

## 6. Blocco 0: la famiglia giusta esisteva e non la usava nessuno

Il kit ha qui `<h1><img class="h-brand-standard" ...></h1>` + `.abstract-subtitle` — e
in libreria c'è **`abstract/logo-Postepay+text`**, la cui descrizione cita
`brand.shtml:54-71` e dice «unica occorrenza del pattern in tutto il kit». Aveva **zero
istanze**: `brand` montava `abstract/default-12col`, cioè titolo + sottotitolo +
descrizione + bottone + onda, 198px di roba che il kit non ha.

Corretta la famiglia (gap 16 → **8**, che è il `margin-bottom` dell'`h1`;
`paddingBottom 8` del sottotitolo; `paddingTop 24` da md, che è il `margin-top`
dell'`h1`; logo alto **32 a xs, 44 da sm**, riscalato in proporzione perché il marchio
Figma ha un rapporto d'aspetto diverso da quello del kit; sottotitolo su
`component/abstract/subtitle`, che a lg rampa a 24/36 sotto `pop`; allineamento
**centro a xs**, sinistra da sm). Esce **144 · 160 · 192 · 200**, il kit al pixel.

⚠ E il blocco aveva un `paddingBottom` di 16/24/32/32 che il kit **non ha**:
`#content-abstract` misura `margin: 0` a tutte e quattro le bande.

## 7. Blocco 1: due margini e un pixel con un indirizzo

Mancavano il `margin-top` di `.row-space` (16·16·24·24) e i **33** sotto la campagna:
32 sono il `margin-bottom` di `.campaign-alfa`, **1** è la riga
`.campaign-alfa-controls`, che rende il `min-height: 1px` delle sue `.col-*` di
Bootstrap. Scritti sul nodo con la causa nel nome, perché un 33 senza spiegazione si
legge come errore.

## 8. Blocco 8: il testo nudo della pillola wizard non è `pop`

Il nodo si chiamava `box-editable-area` e indossava `component/section/body`, che a lg
rampa a 18/26. Nel kit lì c'è **testo nudo dentro `.main-pills-wrap`** (`brand.shtml:341`,
letteralmente `...`), che la regola pop non tocca (`core.css:14419` scopa
`.box-editable-area p`). Portato su `body/medium/regular` e rinominato: **−2 a lg**, zero
altrove. *Il nome del nodo dichiarava un'ancora che il markup non ha* — è la terza volta.

E le larghezze: i tre blocchi `col-md-10 col-md-push-1` avevano lo scostamento applicato
**anche a sm**, dove il kit lo fa partire da md. Ricablati su
`tech/grid/width/container/col-md-push-1` (`paddingLeft` della riga) e
`tech/grid/width/content/col-md-10` (`maxWidth` della colonna, che resta `FILL`).

## 9. Aperte, misurate

1. ~~Dodici bande a +2 su pagine non toccate~~ **CHIUSA nello stesso giro, e la causa
   non era il ricalcolo.** L'intersezione dei componenti delle quattro pagine dà **una
   riga sola che le accomuna: `link/lever`** — corretto da 29,25 a **31,25** in un giro
   *precedente*, dove la verifica «nessuna pagina si è mossa» era stata fatta su
   geometria stantia. Il +2 è esattamente quella crescita, emersa quando il ricalcolo
   l'ha propagata.

   > **Il valore giusto ha fatto saltare fuori la compensazione che lo nascondeva.** I
   > contenitori `ul.list-inline-basic` di `conti`, `carte` e `bacheca` avevano
   > `paddingBottom` **14,02** — un numero che non sta da nessuna parte nel kit, e che è
   > esattamente `43,27 − 29,25`, cioè il debito del lever parcheggiato un tier più su.
   > Il kit dà `ul` `padding 4/4/8/4` con `margin -4/-4/0/-4` e `<li>` `margin 0 4 4 0`:
   > il netto sotto la voce è **4 + 8 = 12** e sopra `−4 + 4 = 0`. Rimesso a 12,
   > `#content-filter` esce **43,25** contro i 43,27 del kit. `bacheca` 2,47 → **0,48**,
   > `carte` 5 → **2**, `conti` 6 → **2,06**.

   ⚠ Resta `hub-indice` (+2 su quattro bande): il suo contenitore dei lever ha padding 0,
   quindi non aveva compensazione — il suo delta va misurato col kit, e la schermata è
   comunque a Σ 463.
2. **Le 16 card di `home` sono ad altezza congelata** (`FIXED`), quindi la correzione di
   `Card/picture/stretch` non le ha toccate: rendono il numero giusto con dentro il
   contenuto sbagliato. Da sbloccare misurando, in un giro suo — `home` è chiusa a Σ 0 e
   non si tocca al buio.
3. **`.atom/carousel-servizio/sm-xs`**: manca l'asse `size` (64 · 80 · 108) e l'etichetta
   indossa lo stile dei bottoni (14/30 invece di 14/20). 35 istanze, su schermate chiuse.
4. **Debito di property**: `pill-showcase` ha ora **sei** property `Corpo`, una per
   variante — è il costo noto di `createSlot()`, che genera un id nuovo a ogni chiamata.
5. ~~Il cancello visivo non è ancora stato eseguito~~ **ESEGUITO, §11.**

## 10. Due trappole di misura pagate a fine giro

> **Un dump preso subito dopo una raffica di scritture legge un layout che si sta ancora
> assestando.** Il primo ri-dump dava `brand — lg` a **5007,25** e `scheda-default` a tre
> valori diversi da quelli veri; una chiamata dopo, sugli stessi nodi, `brand` era di
> nuovo **5087,25** (108 + 4382,25 + 597, che è anche l'aritmetica delle sue parti). Non
> fallisce e non si dichiara: produce un TSV valido con dentro un fotogramma. *Il
> `absoluteBoundingBox` forza il ricalcolo del nodo che interroghi, non lo aspetta.*

> **E a smascherarlo è stata la guardia sulla somma, non l'occhio.** Avevo patchato a mano
> le otto righe che sapevo cambiate e confrontato il totale con quello riportato da Figma:
> **divergeva di 740**. È esattamente la regola già scritta — *spezzare la chiamata è
> legittimo, ricucire due risposte a mano no* — in una forma che vale la pena aggiungere:
> **il confronto col totale rende il taglio a mano sicuro**, perché una riga dimenticata
> non passa.

## 11. Il cancello visivo: sei difetti, e le 196 altezze non si muovono di un centesimo

Diff a blocchi 8×8 contro il kit renderizzato alla stessa larghezza:
**21,1 / 14,1 / 13,6 / 11,7 %** (a lg si parte da 17,3). Checksum delle 196 altezze
**521.911,931 prima e dopo**: *ogni difetto di questo paragrafo era invisibile al cancello
numerico.*

### La card che dichiarava 145 e ne conteneva 336

Le tre card di «Servizi online utili» erano montate su **`CTA-on-title=false`** — la variante
col bottone — dove il kit dà `<h3><a class="stretched-link">Paga<icona></a></h3>`, cioè **il
titolo È il link e il bottone non esiste**. È la stessa diagnosi già fatta su
`cerca-risultati`, con lo stesso set, dal lato opposto.

> **La scatola era giusta e il contenuto usciva dal fondo.** L'istanza dichiarava 145 (il
> valore del kit) con dentro un `wrap` da **336**: `absoluteRenderBounds` 368. Non ritagliava
> nessuno, quindi il di più finiva **sopra il blocco successivo** — e le altezze di pagina
> tornavano tutte. *Una scatola incoerente coi propri figli è sempre un ritaglio che aspetta,
> e quando non ritaglia nessuno è un contenuto che si sovrappone.*

E il padding: `Card/simple/icon` aveva **16 letterale su tutte e dodici le varianti**, dove il
kit dà **16 a xs e 24 da sm** (misurato su `brand` e su `cerca-risultati`: `.panel-wrap`
`16/112/16/16` a 414, `24/112/24/24` a 1334). Legato a
`component/card/default/panel-padding`, che esisteva già. Il `padding-left: 104` del kit non
è padding: è `24 + icona 64 + gap 16`, e in Figma lo fanno l'icona e l'`itemSpacing`.

> **`doEqualize` arrotonda per ECCESSO.** `utilita.js:317` fa
> `Math.ceil(getBoundingClientRect().height)` e scrive il massimo come `min-height`: il kit
> rende **249 · 169 · 145** dove l'altezza naturale è 248,55 · 168,55 · 144,55. In Figma
> l'auto-layout somma esatto, quindi ogni gruppo equalizzato è fino a 1px più corto — **per
> costruzione**. Riprodotto con `minHeight` sulle card, che è letteralmente ciò che il kit
> scrive: blocco a **357 · 293 · 275**, il kit alla cifra.

### Il nome del file non identifica l'asset: la CARTELLA fa parte dell'identità

Le due card di `content-main` dipingevano **una coppia col portatile** dove il kit ha una
**carta Postepay su fondo giallo**. L'immagine non era un segnaposto: veniva dalla scheda
`cards-detailed-bg-01a@2x` della page `Asset`, che è **`bancoposta/`**. Il kit di `brand` usa
`postepay/cards-detailed-bg-01a.jpg` — stesso nome, altra cartella, altra fotografia (nel kit
lo stesso nome esiste in `postepay/`, `bancoposta/` e `generic/`).

Caricati i due file veri (`upload_assets`), aggiunte due schede alla page `Asset` col
**percorso nel nome** e rinominate le due preesistenti in `bancoposta/…`. È la forma peggiore
del difetto già descritto: *un buco tappato con un'illustrazione vera ma di un altro asset* —
qui aggravata dal fatto che a sbagliare era il **catalogo**, non il consumatore.

### Un override di pagina che sopravvive alla correzione del main

Le 32 istanze di `Card/picture/stretch` (16 su `brand`, 16 su `home`) portavano un
**override di `fills`** con una terza fotografia: correggere il main non le muoveva. Rimesse
tutte e 32 sull'asset del kit — `generic/cards-picture-02a.jpg` a xs e lg, `-02b.jpg` fra 768
e 1199, che è la partizione del `<picture>` (`max-width: 767` → 02a, `max-width: 1199` → 02b,
`<img src>` → 02a).

### Il resto, che è contenuto

- le due card di `content-main`: titolo **«Poste Lorem ipsum»**, le tre voci vere della
  `list-check` (senza `meta`, che il kit non ha), lo spec prezzo da `type=value` a
  **`type=word` `color=accent`** — cioè `price-value-text` + `text-emphasis` — con «Gratuita»
  e «fino al 31/12/2023», e i bottoni «Spedisci online» / «Scopri di più»;
- le 16 card picture: etichetta **«Lorem ipsum eius»** al posto di «Button», corretta sul
  **main**, quindi valida anche per `home` che usa lo stesso include.

### Residui dichiarati

1. Il **marchio Postepay**: il kit rende `logo-postepay-brand.png`, la library ha un vettore
   con un disegno diverso (corsivo). Stessa classe già dichiarata per il marchio della navbar.
2. Le tre **icone dei `.keybtn`** e la voce `Invio pacchi` del carosello: il kit usa
   `ico-generic-risparmio` (monete verdi), la library ha solo un salvadanaio arancione.
   Equivalenza dichiarata nel nome dei nodi e in `SEGNALAZIONE-LIBRARY.md` §9.
3. I **link dentro il testo** (`homepage poste.it`, `non consectetur nibh interdum`) e il
   grassetto di `Pellentesque quis`: sono stili di intervallo dentro un TEXT, e la loro
   scrittura è la trappola già documentata (`textRangeFills`).
