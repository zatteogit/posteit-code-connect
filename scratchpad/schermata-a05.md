# `a05` — Concept A (Boxed)

Kit: `pages/posteit/scheda-concept-a05-boxed.shtml`. Altezze
**2179 · 1761 · 1959,1875 · 2006** su tutti e due i lati: **Σ 0** sui numeri già prima del
giro; mancava il **cancello visivo**.

Blocchi 8×8: **12,39 / 8,59 / 9,57 / 8,13 % → 11,62 / 7,67 / 9,05 / 7,64 %**, con le **200
altezze identiche alla cifra** (555 590,4052) dopo ognuna delle tre correzioni.

⚠ **Passo 0 non eseguibile**: `FIGMA_TOKEN` non è in ambiente.

## 1. L'asse c'era, e non lo usava nessuno

I tre valori dei box (`18cent`, `50Gb in 4G+`, `€6,99`) sono **blu** nel kit: il markup dà
`<p class="fs-medium fw-bold mb-0 text-emphasis">` (`:110`, `:120`, `:124`) e
`.text-emphasis` è `color: #0047bb !important` (`core.css:444`). In Figma erano neri.

Il set `.building-blocks/advantage-detail-spec/boxed` ha **già** l'asse
`valore-in-evidenza = True | False`, e la variante `True` rende `prezzo` a `rgb(0,71,187)`.
Censite le **84 istanze** sulle 200 bande: **tutte `False`**, cioè l'asse non aveva un solo
consumatore.

Il kit dice chi lo vuole, e sono 12 istanze su 84: `text-emphasis` sui valori dei box compare
**solo in `a05`** — `b04` e `content-hero-00` (che serve `home`, `banner`, `milano-cortina`,
`landing`, `premium`) danno `fs-medium fw-bold mb-0` nudo. Portate a `True` le 12 di a05.

> **Un asse costruito bene e mai usato non è una property orfana**: pilota qualcosa, la
> variante rende il valore giusto, e ogni censimento strutturale lo trova sano. A mancare era
> il **consumatore**, e a nominarlo è stato il kit — non il file.

> ⚠ **`setProperties` che cambia una variante invalida i FRATELLI, e ricamminare da una radice
> ri-fetchata nella stessa chiamata non basta.** I tre box sono fratelli dentro lo stesso
> SLOT: la prima passata ha scritto 4 su 12 e le altre 8 hanno risposto «Node not found»
> anche ri-risolvendo con `getNodeByIdAsync`. La forma che regge è la **passata idempotente**
> — raccogli gli id, prova a scrivere tutti, ripeti finché non ne resta nessuno: due giri,
> 4 + 8.

## 2. Il contenuto dei box e la nota

Kit contro Figma, prima:

| | kit | Figma |
|---|---|---|
| box 2 | «Internet» / **50Gb in 4G+** | «150Gb in 4G+» |
| box 3 | **«A partire da»** / **€6,99** | «Costo mensile» / «€8,99 e SMS» |
| nota | «Costo attivazione SIM 15€ da Ufficio Postale, 10€ online.**\<br\>**Il servizio è soggetto a condizioni di uso personale.» | un altro testo |

Il `<br>` va come **`U+2028`** (LINE SEPARATOR): con `\n` scatterebbe il `paragraphSpacing`
dello stile, e con uno spazio la nota starebbe su **una riga** a lg dove il kit ne fa due —
il kit la dà **36 = 2 × 18 a tutte e quattro le bande**, quindi la scelta si misura, non si
suppone. Dopo: 36 su quattro bande.

## 3. La nota era 8px più in basso — su sette pagine

Il residuo restava allineato (`dx = 0, dy = 0`) e diverso: campionando le righe d'inchiostro,
kit **348**, Figma **356**.

Aritmetica del kit a sm (da `.advantage-specs`, che finisce a 336):
`8` (`margin-bottom` del box, che resta dentro la colonna perché galleggia) + `8` (`mt-sm-2`
della nota) → nota a **344**; nota 36 → 380; `8` (`margin-bottom` del `<p>`) + `16` (`mt-3`
del container) + `8` (`margin-top` del `.btn`) → bottone a **412**.

In Figma il `Box` slot portava `paddingBottom: 8` **e** `nota-wrap` un `paddingTop: 16`:
16 di troppo in due nodi, cioè 8 in più del kit — con il bottone al posto giusto, perché il
`btn-container` ne aveva 8 in meno (24 invece di 32). **Due errori che si compensano**, e per
questo l'altezza del blocco era esatta.

Corretto **sulla main** (`abstract-advantage template=boxed`, varianti sm · md · lg):
`nota-wrap.paddingTop` 16 → **8**, `btn-container.paddingTop` 24 → **32**. Le altezze delle
varianti restano 206 · 222 · 222.

> **A xs era già giusto, e la somma lo dice.** Lì il kit dà `mb-3` (16) al box e `mt-1` (4)
> alla nota = 20; Figma aveva `Box.paddingBottom = 0` e `nota-wrap.paddingTop = 20` — **lo
> stesso totale portato da un nodo diverso**, quindi la nota cadeva al pixel giusto. Il
> difetto esisteva solo dove i due addendi non si sommavano allo stesso numero.

> **Il censimento delle utility per consumatore è ciò che autorizza la correzione sulla
> main.** Sette pagine usano `template=boxed` — `home`, `banner`, `landing`, `premium`,
> `milano-cortina`, `a05`, `b04` — e **tutte** danno alla nota `mt-1 mt-sm-2`: nessuna
> differenza da lasciare come override. *Quando i consumatori chiedono la stessa cosa, il tier
> è la main; quando chiedono cose diverse, la main porta il comune.*

> ⚠ **La geometria è rimasta stantia su tre bande su quattro dopo la correzione della main**,
> e la firma è un nodo che si contraddice: `nota-wrap` dichiarava `paddingTop: 8` e `h: 52`
> (che sarebbe 8 + 36 = 44). Né la camminata di ricalcolo né `absoluteBoundingBox` la
> sciolgono: serve la **scrittura di perturbazione** — `itemSpacing ± 0,01` e ritorno, con il
> legame a variabile ripristinato dopo, perché scriverlo dentro un'istanza lo cancella.

## 4. Esito

Altezze **2179 · 1761 · 1959,1875 · 2006** — il kit alla cifra, **Σ 0**.
Blocchi 8×8 **11,62 / 7,67 / 9,05 / 7,64 %**; regioni lette una per una alle quattro bande,
tutte a `dx = 0` con `dy` fra −1 e +1, cioè nessun difetto di posizione.

**Residui dichiarati, nessuno di questa schermata:** il grigio **deliberato** di «Crescere
sostenibili» (114 blocchi su 1612 a xs) e l'antialiasing sub-pixel del kit contro quello in
scala di grigi di Figma.

⚠ **Aperta, nominata dal censimento**: l'istanza **`b04 — md` monta `breakpoint=lg`** invece
di `md`. Va guardata nel giro di `b04`.

## 5. Seguito (28/08, dal giro su `a06`): l'intestazione era centrata

`a05:…` dà `<h2 class="content-heading text-left text-sm-center">L'offerta</h2>`, cioè
**left a xs**; in Figma era `CENTER` su tutte e quattro le bande. Trovata dal censimento
kit ⇄ Figma aperto su `a06`: 20 occorrenze della combinazione su 13 pagine, join per testo
sui frame xs, **25 corrette e una sola sbagliata — questa**. Corretta: diff a blocchi a xs
**11,62 → 11,35 %**, 200 altezze identiche alla cifra (un allineamento su un TEXT `FILL`
non muove nulla).

> **Il gate di una schermata trova difetti di un'altra, e il censimento è ciò che lo rende
> economico.** Il difetto era su `a05`, chiusa il giorno prima col suo cancello visivo
> eseguito: un'intestazione centrata invece che a sinistra in una colonna larga quanto la
> banda si vede solo se la si cerca.
