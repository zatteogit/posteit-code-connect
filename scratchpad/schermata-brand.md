<!-- ⚠ Due diari indipendenti della STESSA schermata, scritti da due sessioni che
     lavoravano in parallelo sullo STESSO file Figma vivo, riuniti al merge di #43
     (21/08). Non sono un doppione da risolvere scegliendo: il lavoro nel file c'e'
     una volta sola, a divergere e' il RACCONTO — ognuno e' entrato da un blocco
     diverso e ha nominato difetti che l'altro non ha visto. Si tengono tutti e due,
     in ordine di arrivo, e la seconda parte e' quella piu' recente.
     Regola di lettura: dove i due danno numeri diversi per la stessa quantita', ha
     ragione la MISURA piu' recente, non il diario piu' lungo — e la base va comunque
     rigenerata dal file vivo prima di fidarsene. -->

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

> **Non si è riusato `.atom/carousel-serviceso/sm-xs`, e la ragione è la scatola.** Quella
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
3. **`.atom/carousel-serviceso/sm-xs`**: manca l'asse `size` (64 · 80 · 108) e l'etichetta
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

---

<!-- ══ secondo diario: sessione parallela (ramo di #43), riunito al merge del 21/08 ══ -->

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

## ⚠ In coda (rilievo dell'utente, 27/08): alcune card rendono lo stato HOVER

Nelle schermate inviate dall'utente si vedono card con **bordo blu 1px**, **link sottolineato**
e il tooltip del `title`: è lo stato `:hover` di `.stretched-link`, non quello a riposo.

L'ancora è già misurata (26/08, `scratchpad/stati-figma-join.md` §7): a riposo lo pseudo-elemento
che copre la card è **trasparente**; in hover `core.css:9146` gli mette **1px `#4270E4` su tutti
e quattro i lati**, e `a.stretched-link:focus::after` (`:1371`) mette l'anello di focus attorno
alla **card**, non attorno al link. Il carrier in Figma è la BOOLEAN dell'overlay aggiunta lo
stesso giorno su 19 varianti (38 overlay), **spenta di default**.

Quindi il sospetto è che su alcune istanze quella BOOLEAN sia **accesa**, o che la variante
montata sia `hover`. Da censire su tutti i 200 frame: nodi il cui overlay è visibile, o istanze
su una variante di stato diversa da `enabled`. Le card nelle immagini sembrano di MyPoste
(`Conti`, `Assicurazioni`, `Finanziamenti`) e una `Card/reactive`.

Non toccato in questo giro: è un censimento di sistema, non un difetto di `brand`.

## `brand` chiusa a Σ 0,06 (27/08) — il numero era tornato fuori posto, e la causa era latente

Rilievo dell'utente: *«rivedi brand che si è mossa»*. Vero: **+249 a sm e +47,53 a lg** contro
una base che la dava a delta 0 poche ore prima. Chiusa a **6489,24 · 5401,25 · 5617,25 ·
5087,25** (il kit ±0,02), e il cancello visivo a lg è passato da **11,97 % a 10,98 %**.

⚠ **Passo 0 non eseguito**: `FIGMA_TOKEN` non è in questo ambiente e i commenti stanno solo
nella REST — verificato anche dal plugin (`figma` non ha nessuna chiave di commenti, `fetch`
non esiste). Il commento lasciato dall'utente su `brand` non è stato letto.

### 1. Il difetto era una LARGHEZZA, e a xs/md non si vedeva

Il delta si è ridotto a **un blocco solo** — «Servizi online utili» — con la scomposizione:
le altre nove combaciano alla cifra.

| | Figma card | kit card | blocco Figma | blocco kit |
|---|---|---|---|---|
| sm | **232** | **224** | 606 | 357 |
| md | 297,33 ✅ | 297,33 | 293 | 293 |
| lg | **232** | **364** | 322,55 | 275 |

Le card sono `col-xs-12 col-sm-4`, cioè **un terzo della riga**; erano `FIXED 232` — la
larghezza della **main**. A md il numero coincideva per caso. A sm 3×232+48 = 744 > 720 e la
terza andava a capo, raddoppiando il blocco.

Portate a **`FILL`** — la ricetta del progetto per tre colonne pari — escono
**224 · 297,33 · 364**, il kit alla cifra, e **le altezze vengono da sé** (249 · 169 · 145)
senza scrivere un solo numero di altezza.

> **Un `FIXED` che coincide col kit è indistinguibile da uno sbagliato finché nessuno
> ricalcola.** Il valore giusto era il risultato di una scatola non ricalcolata, non del
> modello: al primo ricalcolo la cella torna alla larghezza che qualcuno le ha scritto. Con
> `FILL` quello stato non esiste — ed è per questo che la correzione non è «rimettere 224»
> ma «togliere il numero».

> **E md non si è mossa portandola a `FILL`.** È la verifica gratuita: dove il valore era
> già giusto la conversione è neutra, quindi ciò che si è mosso a sm e lg è il difetto.

### 2. Il carosello «Notizie», stesso numero

Le slide del kit sono **345 · 372 · 322 · 388** (card = slide − 24). Figma dava
321 · 348 · 298 a xs/sm/md — il kit al pixel — e **232 a lg**. Portate a 364: le card escono a
**97, 485, 873 × 364 × 390**, cioè il kit. Il passo era già giusto: sbagliava solo la larghezza.

### 3. Quattro difetti che nessun numero vedeva

Il cancello visivo, con le **200 altezze ferme alla cifra** a ogni passo:

- **«Scopri la nostra offerta» centrata da sm in su.** Il kit ha su questa pagina **due
  famiglie incrociate** di intestazione: `content-heading text-left text-sm-center` (left a
  xs, center da sm — «Servizi in evidenza», «Servizi online utili», «Notizie») e
  `content-heading` **nuda** (center a xs, `start` da sm — «Catalogo prodotti», «Scopri la
  nostra offerta»). Quattro su cinque erano giuste, e il gemello con la **stessa classe** era
  fra quelle: *incoerenza fra fratelli nella stessa pagina, che non chiede il kit.*
- **I titoli delle tre `simple/icon` erano il DEFAULT della property** («Card simple icon»
  invece di «Paga») — la voce aperta il 27/08 su `cerca-spedizioni`, chiusa qui.
- **L'icona di quelle card era un badge viola remoto** dove il kit dà `ico-generic-document`.
- **17 nodi portavano un'equivalente di libreria** dichiarata nel nome (`ico-generic-sim →
  SIM (equivalente…)`) dove l'asset vero ora esiste.

### 4. La cascata degli asset, chiusa al terzo gradino

`ico-generic-sim` e `ico-generic-ppay` non sono in library **e non erano nella page `Asset`**:
creati lì come COMPONENT 80×80 dagli `@2x` del kit (160×160 naturali), con l'ancora in
descrizione. Sono i due che la voce aperta su `home` (26/08) dava come mancanti.

⚠ **Censimento completo, da eseguire nei rispettivi giri**: sulle 200 bande restano **177
nodi** con un'equivalente dove l'asset vero esiste — `sim` 20, `ppay` 30, `document` 100,
`risparmio` 27, su `home`, `landing`, `premium`, `index · MyPoste`, `conti`, `carte`. Su
`brand` sono stati sostituiti tutti (17), a **misura invariata** (80×80 e 64×64).

> **Lo `swapComponent` si porta dietro i `fills` del nodo che sostituisce** — la trappola già
> pagata: dopo lo swap si riallinea con `n.fills = JSON.parse(JSON.stringify(main.fills))`,
> **non** con `resetOverrides()`, che annullerebbe lo swap stesso.
