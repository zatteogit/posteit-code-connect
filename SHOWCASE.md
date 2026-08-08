# Section · Template · Pagine di esempio — lo showcase del kit in Figma

Come si riempiono le tre page di composizione, che cosa dice il kit, e che cosa
è stato costruito. Governo generale in `PIANO.md`; metodo in
`.claude/skills/figma-code-sync/SKILL.md`.

> **Aperto il 07/08.** Questo giro ha costruito il **tier di layout** (che mancava
> del tutto) e la **prima pagina d'esempio**. Il resto è elencato qui sotto con la
> misura già presa, così non va ri-derivata.

---

## 1. Che cosa dice lo showcase del kit

L'indice del kit (`kit_posteit_current/index.shtml`) è la fonte: sotto
«Pagine esemplificative - Poste.it» raggruppa le pagine in **tredici famiglie**,
ed è quella tassonomia che le sezioni di «Pagine di esempio» devono rispecchiare.

| Gruppo dello showcase | pagine |
|---|---|
| Homepage | `home`, `banner`, `menu` |
| Gamma prodotto | `gamma` |
| Pagina Brand | `brand` |
| Scheda prodotto e pagine di supporto | `scheda-default`, `approfondimento`, `documentale`, `glossario` |
| Scheda prodotto (focus «Intro») | 11 pagine `scheda-concept-a01…a06`, `b01…b05` |
| Form | `form-01`, `form-privacy`, `form-02`, `form-esito-01`, `vol-01` |
| MyPoste | `index`, `profilo`, `bacheca`, `bacheca-messaggio`, `conti`, `carte` |
| Servizi online | `serv-online-pagamenti`, `serv-online-spedizioni` |
| Assistenza | `assistenza-home`, `assistenza-chiamaci`, `assistenza-recupero-credenziali` |
| Cerca | `cerca`, `cerca-mappa`, `cerca-mappa-risultati`, `cerca-risultati`, `cerca-risultati-luoghi`, `cerca-spedizioni` |
| Hub content | `hub-indice`, `hub-scheda` |
| Gestione appuntamenti | `appuntamenti-home` |
| Landing e Iniziative | `landing`, `premium`, `posteid` |
| Login | `login` |

Fuori dall'indice ma nel kit: `milano-cortina` e le **quattro pagine
`ui-elements-*`**, che non sono pagine d'esempio ma la vetrina dei componenti —
sono la sorgente delle 24 famiglie «solo demo» del Ciclo demo, non materiale per
«Pagine di esempio».

> **Le pagine d'esempio sono 50, non 44.** Ho ripetuto «44» per mezzo ciclo: era il
> conteggio delle voci elencate nelle card dell'indice, non delle pagine. Il numero
> vero è `54 file .shtml − 4 ui-elements = **50**`. Conta perché è il denominatore di
> ogni percentuale di copertura che scriveremo dopo.

### Che cos'è una «sezione», nel vocabolario del kit

`includes-da/object/` — **124 file**, che sono le sezioni che il CMS compone.
Censiti per forza dell'ancora (`scratchpad/object-ancore.tsv`):

| forza | n. | che cosa sono |
|---|---|---|
| produzione | **81** | inclusi da almeno una pagina vera |
| solo demo | 23 | inclusi solo dalle `ui-elements-*` |
| morti | **20** | nessuna pagina li include |

Si dividono in due forme, e la distinzione decide dove vanno in Figma:

- **`pills-*.html`** — la radice è `.main-pills-wrap`: *sono* la sezione. In Figma
  è la famiglia **`main-pills`** (slot `Content` × `tone` × `breakpoint`).
- **`cards-*.html`** — la radice è `.panel.panel-cards…`: **non** sono sezioni, sono
  il *contenuto* di una riga dentro una sezione, e in Figma stanno già nelle
  famiglie `Card/*` della page Containment.

---

## 2. Lo scheletro di pagina, misurato (non ri-derivare)

Sonda su **tutte e 54 le pagine** (`scratchpad/sonda-scheletro.mjs` →
`scratchpad/scheletro.json`; corpus scoperto dal filesystem, zero fallimenti) e su
8 pagine × 4 larghezze per le misure fini (`scratchpad/sonda-shell.mjs`,
`scratchpad/sonda-content.mjs`).

### I fatti che valgono su 54 pagine su 54

- `<main id="accessibility-anchor" tabindex="-1">` — **54/54**.
- `<footer id="footer">`, senza classe — **54/54**.
- Gli skip link puntano sempre a `#accessibility-anchor` e `#footer` — **54/54**.
- `<header class="sticky">` su **44**; le 10 senza sono i cinque `form-generic`,
  `login` e le quattro `ui-elements-*`.
- `#content-sites-menu` su **32/54**.
- Un solo `<aside aria-labelledby="side-help-title">` su 46 pagine; **tre** aside
  (`assistenza-side`, `menu-profilo`, `bacheca-side`) sulle 8 pagine private.

> **Gli skip link sono DUE, non tre — e ce n'è anche un terzo che non è un link.**
> `code-connect/pagine/README.md` e `page-shell.html` ne dichiarano tre, con
> «Passa all'help» in mezzo. Misurato: `#skiplink a` sono **due** su tutte e 54 le
> pagine, e gli item intermedi (`Apri la barra di assistenza`, e su alcune pagine
> `Apri il menu`) sono **`<button>`**, non `<a>` — aprono un pannello offcanvas
> invece di saltare a un'ancora. La terza voce del README esiste solo
> nell'`index.shtml` del kit, che non è una delle 54.

> **E tutti gli item sono sovrapposti nello stesso punto.** Ogni item è
> `position:absolute; top:10px; left:0` rispetto al `nav`, quindi la lista non è
> una colonna: è una pila. Se ne vede **uno per volta**, quello che ha il focus. Un
> modello Figma che li impila in verticale disegna qualcosa che il kit non rende
> mai — ed era la lettura naturale finché non si guardano le `x`/`y` di ciascuno.

> **A riposo lo skip link non è nascosto: è dietro.** `z-index: -1` lo manda sotto
> lo sfondo del `body`; a fuoco diventa `1044`. Non esiste uno stato «enabled» da
> modellare, esiste **solo il focus**. Le due misure che cambiano col focus sono
> l'etichetta (`#0047BB` → `#4270E4`, più la sottolineatura) e l'anello
> (`outline: 3px solid #E47701`).

### Quale header e quale footer, per ogni pagina — censito, non indovinato

`tools/estrai_pagina.py --tutte` legge gli include di testata e piede delle 54
pagine (`scratchpad/pagine-contenuti.json`). Questa tabella evita di ri-derivare
l'`area` pagina per pagina, ed è dove si sbaglia più spesso:

| include navbar | header | include footer | Footer | pagine |
|---|---|---|---|---|
| `navbar-content-default` | `area=public`, `logged-user=no` | `footer-content-info` | `area=pubblica` | 31 |
| `navbar-content-default-logged` | `area=my`, `logged-user=yes` | `footer-content-main` | `area=privata-…` | 6 |
| `navbar-content-app` | `area=vol` | `footer-content-main` | `area=privata-…` | 4 |
| `navbar-content-app-flusso` | `area=vol` | `main` (vol-01) / **solo `extra`** (login) | — | 2 |
| `navbar-content-landing` | `area=public` + **`show-top-bar=false`** | `main` / `info` | — | 2 |
| `navbar-content-default` | `area=public` | `footer-content-info-milano-cortina` | **`Footer-MiCo`** | 1 |

`footer-content-extra` c'è **sempre**: è la barra in fondo, non un'alternativa. La
parte variabile è `info` / `main` / `info-milano-cortina` / niente — e «niente»
capita su due pagine sole, `login` e `banner`, che hanno il solo piede minimo.

> **La fedbar può essere nel markup e non essere resa.** `landing.shtml` e
> `premium.shtml` la portano su `class="content hide"`: un censimento che cerca la
> stringa `content-fedbar` risponde «c'è» ed è falso. È il motivo per cui l'ambito
> «landing» si esprime col booleano `show-top-bar=false` e non con un componente
> proprio. L'estrattore riporta `fedbarNelMarkup` **e** `fedbarResa` separati apposta:
> quando due colonne possono discordare, tenerle distinte è ciò che rende il dato
> riusabile invece che una trappola.

### La forma di `<main>`

`<main>` tiene una **sequenza piatta di blocchi `.content`** — non un contenitore
che li racchiude. `#content-main` è uno di quei blocchi, non il loro genitore: il
modello mentale del README («le sezioni vanno dentro `#content-main`») è sbagliato
di un livello, e le sezioni sono *sorelle* di `#content-main`.

```
main
├ .content#content-abstract     ← abstract/* o hero/*  (padding proprio, margin-bottom 0)
├ .content                      ← blocco di sezioni
│   └ .content-wrap             ← QUI sta lo sfondo della fascia
│       └ .container            ← 744 / 964 / 1164, padding 12
│           └ .main-pills-wrap  ← la sezione
└ .content:last-of-type         ← padding-bottom 40, margin-bottom 0
```

Misure, tutte dal DOM:

| che cosa | valore | riga di CSS |
|---|---|---|
| `.content` margin-bottom | **16 · 24 · 32 · 32** | `core.css:7993`, `:13603` (sm), `:12712` (xs) |
| ultimo `.content` padding-bottom | **40**, non responsive | `core.css:8006` |
| `#content-abstract` padding | 24/16 a xs, 40/40 da sm | — |
| `.container` larghezza | fluido · 744 · 964 · 1164, padding 12 | `bootstrap.css:1584-1604` |
| `.content-wrap.content-bg` padding-y | **32**, non responsive | `core.css:8010`, `:8014` |
| `.content-multiwrap-pattern` padding-y | **1** (anti-collasso) | `core.css:8144` |
| primo wrap del pattern | margin-top **28**, padding-top **16** | `core.css:8148` |
| ultimo wrap del pattern | margin-bottom **32** | `core.css:8153` |

`.content` **non dipinge**, tranne nelle intestazioni: su 856 blocchi misurati a
1200, gli unici con uno sfondo sono `concept-app`, `concept-b`, `content-cart`,
`bg-cyan` — tutti blocchi d'intestazione, che in Figma sono già coperti dai
componenti `abstract/*` e `hero/*`. Per il corpo della pagina, chi dipinge è
**sempre** il `.content-wrap`. È la ragione per cui in `layout/content` il margine
può viaggiare come padding: quel box non ha vernice da spostare.

---

## 3. Che cosa è stato costruito (page **Template**, sezione «Layout di pagina»)

Quattro componenti, il tier che mancava. Tutte le misure sono **legate a
variabili**: sulla pagina d'esempio non è rimasto un solo numero scritto a mano fra
quelli che ho messo io.

| componente | id | forma |
|---|---|---|
| `.atom/skip-link` | **12579:46** | `tipo = link \| azione` + property TEXT `Label` |
| `layout/content-wrap` | **12580:40** | slot `Contenuto`; `container` con griglia e padding legati |
| `layout/content` | **12580:43** | slot `Wrap` (1-3 figli); padding-bottom legato |
| `layout/page-shell` | **12580:47** | slot `Intestazione` · `Contenuto` · `Footer` + booleano `mostra-skip-link` |

- **`.atom/skip-link`** rende solo lo stato a fuoco (v. sopra). Bordo 1px `#46474A`
  reso come stroke `INSIDE` con lo spessore aggiunto a ogni padding (8/9), che è
  l'equivalente Figma del `border-box` del CSS: altezza **40** come il kit.
- **`layout/content-wrap`** porta la **griglia**: il nodo `container` veste lo stile
  `grid-container` (12 colonne, gutter e offset già legati a `tech/grid/*`) e ha
  `paddingLeft/Right` legati a `tech/grid/margin`. La larghezza è il clamp
  `tech/container/min-width`…`max-width`, quindi a xs resta **fluido** come il kit.
- **`layout/page-shell`** non contiene gli `<aside>`: sono sovrapposizioni, si
  compongono con `Offcanvas/Default` sopra la pagina. Il motivo sta nella
  descrizione del componente.

### Token creati o corretti

Tutti in `Responsive`, con la riga di `core.css` nella descrizione.

| token | valore | nota |
|---|---|---|
| `component/main/section/margin-bottom` | 16·24·**32·32** | **corretto**: valeva 16·24·24·24 |
| `component/main/section/last-padding-bottom` | 40 | nuovo |
| `component/main/multiwrap/padding-y` | 1 | nuovo |
| `component/main/multiwrap/first-margin-top` | 28 | nuovo |
| `component/main/multiwrap/first-padding-top` | 16 | nuovo |
| `component/main/multiwrap/last-margin-bottom` | 32 | nuovo |
| `component/main/multiwrap/padding-bottom` | 17·25·33·33 | nuovo, composito — v. sotto |
| `component/main/content-bg/padding-y` | 32 | nuovo |
| `component/main/multiwrap/pattern-band-height` | 28 | nuovo, misura accertata, **fascia non ancora disegnata** |

La correzione di `component/main/section/margin-bottom` è a resa invariata **per
prova, non per fiducia**: censiti i legami su tutte e nove le page di libreria più
gli alias entranti — **zero e zero**. Il token aveva già il ruolo giusto nel nome, e
minarne un gemello sarebbe stato il difetto peggiore dei due.

> **Un token composito è lecito quando è Figma a non saper esprimere la struttura,
> e allora la descrizione deve dire l'aritmetica.** `multiwrap/padding-bottom` vale
> `1 + margin-bottom`: due misure del kit che cadono sullo stesso lato dello stesso
> nodo, e un nodo Figma non lega due volte lo stesso campo. Stessa famiglia del
> doppio conteggio di `tech/grid/width/{container,content}` — un compromesso
> deliberato, che si distingue da un errore **solo** perché la descrizione lo dice.
> Dove invece i due valori cadono su nodi diversi (il margin-top del primo wrap sta
> sullo slot `Wrap`, il padding-top sul wrap) i token restano **puri**: prima si
> cerca il livello, poi si somma.

---

## 4. La prima pagina (page **Pagine di esempio**, sezione «Scheda prodotto»)

`Concept A (Elenco) — lg` (**12583:40**), 1200×1920, ricostruita dal kit
`pages/posteit/scheda-concept-a01-elenco.shtml` — **contenuti compresi**, non solo
struttura. Confronto con il render del kit alla stessa larghezza in
`scratchpad/kit-a01-1200.png` e `scratchpad/pagina-a01-v3.png`.

La struttura è volutamente **piatta**: sette livelli in tutto, e ogni livello ha una
riga di CSS che lo giustifica.

```
frame (Responsive=lg, Typography Variant=pop)
└ layout/page-shell
   ├ Intestazione → header area=public
   ├ main#accessibility-anchor
   │   ├ hero/intro concept=a                     ← #content-abstract
   │   ├ layout/content (multiwrap)               ← #content-main
   │   │   ├ layout/content-wrap bg-cyan → titolo «L'offerta»
   │   │   └ layout/content-wrap bg-cyan → row › col-10 › main-pills tone=basic › prosa
   │   └ layout/content (ultimo)                  ← .content:last-of-type
   │       └ layout/content-wrap → row › col-10 › main-pills tone=default
   └ Footer → Footer area=pubblica
```

`row` e `col-10` sono gli unici due frame «di sola struttura», e servono perché il
kit mette le pillole in `col-sm-10 col-sm-push-1`: la larghezza è legata a
`tech/grid/width/content/col-10` (946 a lg, il numero misurato) e lo scostamento a
`tech/grid/width/container/col-1` (97). Nessun numero è scritto a mano.

> **Una pagina deve fissare il modo di OGNI collection da cui dipende il suo
> contenuto, non solo di `Responsive`.** Fissato `Responsive=lg` e basta,
> `hero/intro` rendeva **480** invece di 508: `component/abstract/hero-heading` e
> `.../subtitle` a `lg` **cambiano portante** e diventano alias verso
> `Typography Variant`, che senza modo esplicito risolve al default `default`
> invece che a `pop` — e le undici pagine concept sono tutte `display-pop`. Lo
> scarto era 28px in un punto solo, cioè esattamente la firma descritta nell'atto
> 129: quando un token cambia portante a un breakpoint, la collection di
> destinazione entra nel rendering **solo lì**. Aggiunto `Typography Variant=pop`
> sul frame, l'istanza torna identica al main.

> **L'ordine dei pin è: istanza > variante > antenato.** Era noto che una variante
> pinnata batte l'antenato; qui serviva il gradino sopra. La variante
> `Footer · breakpoint=md` è pinnata a `md` ma **copre md e lg**, quindi dentro una
> pagina a 1200 il footer rendeva il container a **964**. Un
> `setExplicitVariableModeForCollection` sull'**istanza** lo riporta a 1164: il pin
> più vicino vince.

### I tre difetti di libreria che la pagina ha fatto emergere

Costruire una pagina è un test della libreria, e ne ha trovati tre che nessun
censimento aveva visto — tutti e tre **corretti alla sorgente**, non aggirati sulla
pagina.

> **`hero/intro`: le tre varianti `lg` avevano perso il collegamento alle property
> `Titolo` e `Sottotitolo`.** `setProperties` rispondeva senza errori e non cambiava
> niente — è la trappola del `clone()`, che azzera i `componentPropertyReferences`,
> e le nove varianti xs·sm·md le avevano tutte. Il costo non è solo cosmetico: su
> quelle tre varianti **il titolo non era impostabile dal pannello**, cioè la
> famiglia era inusabile proprio al breakpoint più usato. Riparate tutte e tre.
> Censimento che lo trova in due righe: per ogni variante di un set con property
> TEXT, confronta i `componentPropertyReferences` dei nodi omonimi — **una
> discrepanza fra sorelle è il segnale, e non serve nessun riferimento esterno.**

> **A `main-pills` mancava il tono `basic`.** Il kit ha `.main-pills.main-pills-basic`
> — trasparente, senza bordo né ombra, `padding: 0` a **ogni** larghezza
> (`core.css:9645` e `:9549`) — ed è la forma che usano le schede prodotto: 37
> occorrenze su 26 file. Il componente conosceva `default` (card) e `accent`, e la sua
> stessa descrizione ne elencava due su tre. Aggiunte le 4 varianti `tone=basic`.
> ⚠ Clonare una variante che contiene uno SLOT **restituisce un FRAME**: è successo
> tutte e quattro le volte, e si vede solo censendo `componentPropertyDefinitions`.

> **E il clamp che rendeva impossibile la seconda forma.** Ogni variante di
> `main-pills` portava `minWidth = maxWidth` = la larghezza del `.container`
> (336·720·940·1140): il componente assumeva di stare sempre a piena colonna. Ma
> `.main-pills` è un blocco, e il kit lo mette tanto a piena colonna quanto dentro
> `col-10`. Con `min == max` il clamp batte qualunque larghezza esplicita, quindi
> `resize()` e `FILL` riportavano 1140 senza errori. Tolto il clamp su tutte e 12 le
> varianti — **le istanze vive erano 2, entrambe su questa pagina**, quindi la
> rimozione è provatamente a costo zero. Il conteggio delle istanze prima di una
> modifica condivisa non è burocrazia: è ciò che ha trasformato una decisione
> rischiosa in una banale.

### Che cosa manca ancora a questa pagina

- La **fascia decorativa** di 28px sopra e sotto il blocco `bg-cyan`
  (`.content-multiwrap-pattern ::before/::after`, `core.css:8157-8173`): il token
  della misura c'è, l'asset `bg-pattern-content-01-cyan.png` no.
- I due link dentro la prosa («Poste Delivery Web», «servizi Instant») sono testo
  normale: nel kit sono `<a>` sottolineati. Vanno come range dentro il TEXT, oppure
  aspettano che si decida se la prosa merita un building block.
- Esiste solo la versione **lg**. Le altre tre bande si fanno scambiando il
  `breakpoint` delle istanze e il modo sul frame.

---

## 4-bis. Scrivere dentro un'istanza: una chiamata per sottoalbero

Riempire la pagina ha richiesto una quindicina di `use_figma` invece di una, e il
motivo va scritto perché costa ore ritrovarlo.

> **Dentro un'istanza, la PRIMA scrittura invalida gli id di tutto il sottoalbero —
> e nemmeno una traversata fresca nella stessa chiamata li ritrova.** Il §6c della
> skill dice «batch across subtrees, not within one»; qui il sottoalbero è più grande
> di quanto sembri. Scrivere l'etichetta di una voce di lista (dentro lo slot `Voci`)
> ha invalidato il nodo del **prezzo**, che è tre livelli più in su e in un altro
> ramo: l'unità di invalidazione è l'**istanza annidata**, non lo slot. Un tentativo
> con `getNodeByIdAsync` fresco per ogni scrittura fallisce allo stesso modo. E
> siccome `use_figma` è atomico, la chiamata che fallisce alla terza scrittura
> **annulla anche le prime due** — quindi non è nemmeno «un po' fatto».
>
> Ricetta che funziona: **una scrittura per istanza annidata per chiamata**,
> risolvendo il nodo per *percorso di nomi* e non per id (gli id cambiano a ogni
> append). Le property esposte sul livello alto sono l'eccezione utile: `Titolo` e
> `Sottotitolo` di `hero/intro` si impostano in una sola `setProperties` — motivo in
> più per cui il difetto dei riferimenti persi (§4) è caro: senza property esposte,
> ogni testo costa una chiamata.

> **Precisata dopo il giro dei sei gruppi, e la precisazione taglia il costo in due.**
> L'unità di invalidazione è l'**istanza annidata**, non il singolo nodo: quindi i TEXT
> che stanno **dentro la stessa istanza foglia** si scrivono tutti insieme (i cinque
> campi del blocco prezzo passano in una chiamata sola), mentre due nodi in istanze
> **sorelle** no — scrivere l'etichetta di una voce di lista invalida il prezzo, che è
> in un altro ramo. E la traversata fresca **non aggira il problema**: dopo una
> scrittura anche `walk()` dal frame di pagina esplode su `get_name`, perché gli array
> `children` sono stantii. Corollario che fa risparmiare di più: **le property si
> impostano PRIMA dell'`appendChild`**, mentre il nodo è ancora staccato — è l'unico
> modo per configurare N istanze in una chiamata sola.

## 4-ter. La ricetta per costruire una pagina — da seguire, non da reinventare

Otto passi. Chi ne salta uno produce una pagina che sembra giusta e non lo è.

1. **Leggi il markup della pagina**, non solo il CSS: `<main>` e i suoi `.content`,
   e gli `includes-da/object/*` che include. Il file
   `scratchpad/concept-contenuti.json` è l'esempio di che cosa estrarre.
2. **Misura dal DOM renderizzato** ciò che non è già in `SHOWCASE.md` §2:
   `python3 tools/ssi_inline.py /pages/… __x.html`, `python3 -m http.server 8077`
   dentro `kit_posteit_current`, poi Playwright. Mai leggere il CSS e dedurre.
3. **Frame di pagina** dentro la sezione dello showcase, con la larghezza **legata a
   `tech/viewport/default-width`** (414 · 768 · 1024 · 1334: legandola, il modo del
   frame decide la larghezza da solo) e **modo esplicito su ogni collection da cui
   dipende il contenuto** — `Responsive` sempre, e `Typography Variant=pop` **dove il
   kit mette `display-pop`**, che non è una proprietà della pagina ma **del singolo
   blocco `.content`**: v. il riquadro qui sotto.

> **`display-pop` sta sui blocchi, non sulle pagine, e il pin va messo dove sta la
> classe.** Sulle undici concept `display-pop` è su **tutti e tre** i blocchi, quindi
> il pin sul frame è corretto: `.display-pop .main-pills … .box-editable-area p` rende
> davvero 18/26 (`core.css:14419`). Su `form-01` e `form-02` è invece **solo su
> `#content-abstract`**, e pinnarlo sul frame gonfia anche il corpo e le intestazioni
> di sezione: lì il pin va sull'istanza dell'abstract. Nessuna delle due regole
> generalizza — si legge la classe blocco per blocco (`scratchpad/content-blocchi.json`
> ce l'ha già per tutte e 54 le pagine).
4. **Istanza di `layout/page-shell`**, e nei suoi tre slot: `header` con l'`area`
   giusta, la sequenza dei blocchi, `Footer` con l'`area` giusta.
5. **Un `layout/content` per ogni `.content` del kit**, e dentro un
   `layout/content-wrap` per ogni fascia. Lo sfondo va sul wrap. L'ultimo blocco
   prende `component/main/section/last-padding-bottom`.
6. **Niente numeri a mano.** Se una misura non ha un token, si crea il token con la
   riga di `core.css` nella descrizione. Le colonne stanno su `tech/grid/width/*`.
7. **Contenuti veri del kit**, non quelli di default dei componenti. È la differenza
   fra una pagina d'esempio e un segnaposto.
8. **Cancello**: screenshot a scala 1 del frame confrontato col kit renderizzato
   alla stessa larghezza; sezione con margine 80 sui quattro lati; zero frame grezzi
   che disegnano qualcosa.

> **Scrivere testo dentro le istanze: una scrittura per pagina, tutte le pagine
> nella stessa chiamata.** Dentro un'istanza la prima scrittura invalida gli id di
> tutto il sottoalbero (§4-bis), ma **frame diversi sono sottoalberi diversi**.
> Quindi non si itera sui campi di una pagina: si itera sulle **pagine** a campo
> fisso. Dieci pagine costano tre chiamate invece di trenta. È la forma
> «un indice per chiamata» del §6c della skill, applicata all'asse giusto.

> **Ancora un percorso, mai un nome.** Il selettore della CTA scritto
> `p.endsWith('/wrap/wrap/label')` ha pescato il bottone «Assistenza» dell'header su
> sette pagine: nell'albero di una pagina intera i nomi si ripetono, e il primo che
> matcha è quello dell'intestazione. Ancoralo a un antenato che discrimini
> (`/btn-container/`) **e stampa sempre il valore di partenza**: è ciò che ha reso
> il ripristino una chiamata sola invece di una ricostruzione.

> **Cambiare una property VARIANTE ri-semina il contenuto degli slot.** Impostare
> `concept=b` su `hero/intro` riporta l'advantage al default della nuova variante,
> quindi i testi vanno scritti **dopo** i cambi di variante, mai prima. Il tell è
> aritmetico: pagine diverse con altezze identiche.

## 4-quater. I difetti di libreria che le pagine hanno fatto emergere

Costruire le pagine è il test più severo che la libreria abbia avuto: ogni gruppo ne
ha trovati. Qui la lista con la prova; le correzioni già fatte sono marcate ✅.

**Dal tier di layout e dalle concept (§4)**
- ✅ `hero/intro`: le tre varianti `lg` avevano perso i riferimenti a `Titolo`/`Sottotitolo`.
- ✅ `hero/intro`: clippava tutte e 12 le varianti; nel kit Concept A ha `overflow: visible`.
- ✅ `main-pills`: mancava il tono `basic`; e il clamp `min == max` sulla larghezza
  rendeva impossibile la forma dentro `col-10`.
- ✅ `component/main/section/margin-bottom` valeva 24 a md e lg dove il kit dice 32.

**Dal gruppo MyPoste** — 6 pagine, e il primo è il più grosso del file
- ✅ **`Footer area=privata-dispositive-VOL-preventivatori` modella solo la barra in
  fondo.** Chiuso l'08/08 — ma **non come descritto qui**: la fascia `footer-content-main`
  c'era già in Figma, e i numeri di riferimento («240 · 176 · 176») erano una **misura
  sbagliata**. Vedi il riquadro «Il Footer rimisurato» in fondo a questa sezione.
- 🔴 `abstract/myposte-bacheca` e `abstract/myposte-conti` **inglobano `#content-filter`**,
  che nel kit è un `.content` distinto (bacheca 201+137, conti 201+43,27). La descrizione
  di bacheca lo dichiara, quella di conti no.
- 🔴 **`abstract/profilo-PosteId` non esiste**: la pagina profilo è resa con
  `abstract/default-12col`, che è a colonna piena dove il kit usa `col-sm-7 col-md-8` e
  non porta lo sfondo `concept-app.profile`.
- 📐 `abstract/myposte-conti` non ha la variante `lg` (solo xs·sm·md); `media-wizard` ha
  solo xs·sm; `box-message/default/medium` con `state=danger` esiste solo con
  `has-CTA=true`, mentre conti rende il box d'errore senza CTA.
- ✅ `List/Default family=inline` **non è** `.link-lever`: usata per i selettori conto
  rendeva link testuali. Sostituita con `link/lever`. Stessa classe di errore su
  `toggle/group`, che rendeva un gruppo radio dove il kit ha una checkbox singola.

> **Due popolazioni che si somigliano non sono la stessa.** `family=inline` e
> `link/lever` hanno lo stesso ruolo apparente — una fila di voci selezionabili — e
> rese diverse. La prova non è il nome ma la classe che il kit applica: `a.link-lever`.
> È la stessa lezione di `.btn-link` contro `button/text/*` (atto 16), su un'altra
> famiglia.

**Dal gruppo Homepage · Gamma · Brand** — 5 pagine
- 🔴→✅ **«Manca la famiglia bottoni `on-dark`» era la diagnosi sbagliata.** La resa è
  davvero rotta — `hero/intro concept=b` rende il primario **blu su blu** — ma la causa
  non è una famiglia mancante: v. «Il bottone scuro non è una famiglia» qui sotto.
- 🔴 `hero-homepage` a lg è alto **485 contro i 507 del kit**, e la barra del carosello
  sta **dentro** il pannello colorato invece che sotto (kit: pannello 1200×470 che
  finisce a y=578, puntini a y=584, pausa a x=24).
- ✅ `Footer` non sa rendere il **piede minimo** — solo `footer-content-extra`, che è il
  caso di `banner.shtml` e `login.shtml`. Chiuso l'08/08 con un BOOLEAN, ma **non col nome
  che avevo proposto**: `mostra-blocco-link` sarebbe falso su metà delle varianti, perché a
  `area=privata` la fascia superiore non è un blocco di link ma logo + social bar. Il nome
  giusto è **`mostra-fascia-superiore`** (default `true`), che regge su entrambe le aree.
  E le «169 istanze esistenti» erano un numero sbagliato: sono **169 ghost**, le vive sono
  **84**.
- 📐 `button-group/default` fissa «primario + text button», ma su `menu` e `gamma` il
  `.btn-container` è **primario + `.btn-default`** (secondario: raggio 30, padding 2/24,
  h 52 — non 2/16 senza raggio del text button). La scelta va esposta sul componente.
- 📐 `.panel-cards-detailed` non ha una famiglia pubblica: l'unico riscontro è
  `.building-blocks/card/details-content`, che si dichiara non autonomo.
- ✅ `hero-homepage`: la CTA portava un'icona `+` che il kit non rende
  (`.hero-h-scroll-element .btn` → zero `<svg>`). Corretto su tutte e 4 le varianti.
- ✅ Creato `component/main/heading/margin-bottom` = 8 (`core.css:247-256`): è il gemello
  di `component/hero/heading/margin-top`, che portava il `margin-top: 24` della **stessa
  regola** mentre il `margin-bottom: 8` non era portato da nessuno — ed è il motivo per
  cui il primo wrap di `#content-main` misurava 42 dove il kit dà 50.

> **Difetto del kit da segnalare: `.bg-white` non esiste.** Zero regole in tutto il CSS
> (`grep -rn '\.bg-white' assets-da/ --include=*.css` → 0, contro `.bg-cyan` a
> `core.css:8032`), e infatti `.content-wrap.content-bg.bg-white` rende
> `rgba(0,0,0,0)`. La classe è nel markup di `menu`, `a01` e altre. È la stessa
> famiglia di `.prog-dots`: una classe che c'è nel markup e non dipinge niente.

**Dal gruppo Form** — 5 pagine, e la conferma indipendente del difetto del footer
- ✅ **`Footer area=privata-…`**: chiuso l'08/08, delta 0 sulle tre bande. La conferma «da
  un secondo gruppo» non era una conferma indipendente: **entrambi i gruppi misuravano col
  logo lazy non caricato**, cioè lo stesso errore due volte. Due misure che concordano non
  si validano a vicenda se condividono la sonda.
- 🔴 **`heading/medium` è dichiarato 24/36 Bold e rende 28/42**: le variabili che lega
  risolvono ai valori di `heading/large`. E **nessuno stile della libreria rende 24/36
  Bold** in minuscolo — `component/data/title` ha i numeri giusti ma `textCase: UPPER`.
  Serve `component/section/area-heading`.
- 📐 `box-message/default/medium` non ha la banda `md`, ma il kit cambia le proporzioni
  lì (`col-sm-8/4` → `col-md-9/3`, misurato 642/214 a 1200 contro 637,5/212,5 a 992).
- 📐 `abstract/vol` non ha la banda `lg` (solo xs·sm·md); `outcome` non ha property TEXT
  e il suo titolo usa 28/42 dove il kit rende 24/36 (`h1.h2`).
- ✅ `stepper` (2354:8649) aveva un `paddingBottom` di 24 **senza ancora nel kit** → 88
  invece di 64. Corretto alla sorgente, con censimento prima: 50 istanze, tutte ghost.
- ✅ `box-message/rack/file` aveva padding 8/32/8/16 dove `.box-rack` dichiara **16 su
  quattro lati** (`core.css:11148`) → 46 invece di 62. Corretto alla sorgente.

> **`funnel-stepper.html` non è `.steps`.** È `.stepper` (che non ha nessuna regola CSS
> propria) più una `.progress.progress-multiple.progress-rounded`: alto 48, pista
> `#EEF0FF`, riempimento `#EEDC00` al 20%, raggio 24. Lo stepper a pallini costruito
> nell'atto 23 è un altro oggetto. Due cose che si chiamano «stepper» e non lo sono
> allo stesso modo: il nome dell'include non è l'ancora, la classe sì.

> **`main-pills-xs-basic` non è `tone=basic`.** Da sm in su rende `tone=default` — card
> bianca, raggio 8, ombra, padding 24. «basic» vale **solo a xs**. È la ragione per cui
> la descrizione del set distingue i tre toni: chi legge solo il nome della classe nel
> markup sbaglia banda.

**Dal gruppo Cerca** — 6 pagine
- ✅ **`abstract/search` era sbagliato a tutti e quattro i modi**: padding fisso 80/80 e
  nessun livello `col-structure`, rendeva **278·278·280·280** contro i **182·198·200·220**
  misurati. Corretto alla sorgente con due nodi nuovi e sei token; le 7 istanze
  preesistenti stanno tutte su `.backup`. Aggiunta anche la property `Titolo`, che non
  c'era (il placeholder diceva `placeholder-text`).
- ✅ `List/Default family=arrow-large`: lo slot `Items` era diventato un **FRAME** — e la
  conseguenza non è cosmetica, un'istanza non può ricevere figli fuori da uno slot,
  quindi quella variante era **inusabile**. Riparata.
- ✅ `.building-blocks/list/item family=arrow-large`: il TEXT `Label` aveva perso il
  riferimento alla property. Prova diretta: dieci link rendevano tutti «Voce elenco» pur
  con `setProperties` andato a buon fine. **Stessa firma di `hero/intro`.**
- 🔴 `Tile/Default layout=fixed`: `Content` è un FRAME, non uno SLOT (non riparato).
- 🔴 **`Table/Default`: la property SLOT `Caption` è cablata su ZERO varianti su quattro.**
- 🔴 `.building-blocks/list/item`: `link=yes` esiste solo per `family=check`, mentre nel
  kit ogni voce `list-arrow` è un `<a>`.

**Dal gruppo Scheda prodotto e supporto** — 4 pagine
- ✅ **`abstract/default-12col` e `-6col`: `has button=false` lasciava una fascia vuota di
  52 + 32 di gap.** Il booleano spegneva i due bottoni ma non il frame contenitore, che
  non aveva riferimenti. Censite prima: **8 istanze, tutte con `has button=false`**,
  tutte con gli 84px fantasma — comprese tre pagine vive costruite da altri.
- ✅ `Card/simple/default`: il padding di `.panel-wrap` era fisso a 16, cioè il valore del
  **solo xs** (`core.css:11034` e `:13168`). Tokenizzato. Aggiunto anche il booleano
  `has CTA`, che mancava: il kit rende `.panel-cards-default` anche senza `.panel-footer`.
- ✅ `.building-blocks/table/row-bordered` partiva da `columns=3`; il kit ne rende **due**
  su `approfondimento`. Aggiunte 6 varianti `columns=2`.
- 🔴 **`tab/tab` è 47 dove il kit rende 73,8**: la voce è 42 contro 46,8 (label 20 invece
  di 22,857, padding 8 invece di 12) e manca il `padding-bottom: 24` dell'`ul`. Vale
  −26,8 per ogni barra, su glossario e documentale.
- 🔴 `abstract/default-12col`: il container interno è 1152 dove il kit dà 1140 — porta
  `paddingLeft: 12` e nessun `paddingRight`.

> **Togliere un vincolo non libera una misura se un secondo portatore la tiene.** Il
> 07/08 avevo tolto da `main-pills` il clamp `min == max` credendo di aver liberato la
> larghezza; tutte e dodici le varianti avevano **anche `width` legata** a
> `tech/container/min-width`, e continuavano a imporre la larghezza del container a
> ogni istanza dentro `col-10`. Il censimento aveva letto i due campi che sospettavo,
> non tutti quelli che governano la stessa cosa. Ora sono slegate.

**Dal gruppo Login · Assistenza** — 4 pagine, e il censimento che rende azionabile il Footer
- ✅ **`Card/simple/default` aveva un clamp incoerente**: `minWidth` → `tech/container/min-width`
  risolve **1164** a lg mentre `maxWidth` → `content/col-12` risolve **1140**, cioè
  **min > max** — e il gemello `Card/simple/icon` porta il solo maxWidth. Rimosso. Prima
  della rimozione tutte le **86 istanze** leggevano 1164/964/744/336, cioè il clamp; dopo
  sono riemerse le larghezze vere già scritte sotto (364, 558, 348, 297, 224, 217). Il
  clamp le stava mascherando: la rimozione **corregge** 86 istanze, non le sposta a caso.
- ✅ `abstract/login`: mancavano il `margin-top: 24` dell'`h1` e gli 8+8 attorno al link.
  A lg passa da **184 a 224**, che è esattamente il kit.
- ✅ `hero/intro`: il `min-height` di `.concept-a` era letterale; ora lega
  `component/abstract/concept-a/min-height` = 310·**240**·310·310.
- 🔴 `Card/call/default` ha lo stesso clamp `min == max` (720/940/1140): la card non è
  collocabile in una colonna più stretta. Espone inoltre solo `title`.
- 🔴 `Card/simple/icon` con `CTA-on-title=true`: la property TEXT `heading` **non pilota
  niente** — il titolo è un'istanza `link/default` con la sua etichetta. `setProperties`
  torna senza errore e non cambia nulla. **È esattamente la riga che il censimento
  `cablaggio.js` aveva marcato «incoerente» su 6 varianti su 12**: due strade
  indipendenti, stessa conclusione.

> **Il Footer, censito per davvero.** Sulle 50 pagine d'esempio: **32 `info+extra`,
> 19 `main+extra`, 3 `extra` sola** (login, banner, milano-cortina). `footer-content-extra`
> c'è **sempre**. Il censimento regge; la diagnosi che ci avevo costruito sopra no — vedi
> il riquadro qui sotto.

### Il Footer rimisurato (08/08) — due difetti su tre erano già chiusi

Andato a ricostruire la famiglia, il primo risultato è stato **trovarla già a posto**: la
fascia `footer-content-main` (logo 128×16 + social bar 208, cerchi 32, gap 10,5) c'era su
tutte e tre le varianti `privata-…`, e il segnaposto «Crescere sostenibili» su tutte e sei.
**La descrizione del set non era falsa: era vera e incompleta.** Il documento era invecchiato
rispetto al file — la stessa classe di difetto già annotata su `HANDOFF.md` il 05/08.

> **Un'immagine `loading="lazy"` sotto la piega si misura come se non ci fosse.** Il logo
> «Crescere sostenibili» sta nel piede, il piede sta sotto la piega, e senza portarlo in
> viewport la sonda misura un'immagine mai caricata: il piede esce **25px corto a xs, 1px a
> sm**. È da lì che venivano i «96/97» e i «240 · 176 · 176» che questa sezione dava per
> misurati. Non erano una lettura sbagliata del CSS né una deduzione: erano una misura dal
> DOM, cioè la forma di prova su cui questo progetto si fida di più — e falsa lo stesso.
> Ogni sonda che misura sotto la piega deve **scorrere e attendere il caricamento** prima
> di leggere.

Kit a 414 · 768 · 1024 · 1334 (più 10 larghezze di controllo) — **non ri-derivare**:

| composizione | xs | sm | md | lg |
|---|---|---|---|---|
| `info`+`extra` (32 pagine) | 541 | 443 | 597 | 597 |
| `main`+`extra` (19 pagine) | 265 | 177 | 177 | 177 |
| solo `extra` (3 pagine) | 161 | 97 | 97 | 97 |

`main` ed `extra` hanno **un solo scatto, a 768**; `info` ne ha due. A 320 la extra sale a
181, ma è il copyright che va a capo: contenuto, non breakpoint. I 541/443/597/597 coincidono
col riferimento indipendente di §4-quinquies — conferma incrociata della sonda.

**Fatto**: token `component/footer/info/padding-y` (24·24·16·16), con scopes copiati dal
gemello `main/padding-y` invece che inventati; fascia extra a sm da **104 a 97** (il
`Container` era `HUG/FIXED` a 56 dove il kit hugga a 49 → `FILL/HUG` come a md); il **pin di
modo mancante** su `pubblica/xs`, unica delle sei senza; il BOOLEAN `mostra-fascia-superiore`;
copyright verbatim (`2026`→`2025`, e lo spazio prima dei due punti). Esito: **`area=privata-…`
a delta 0 su tutte e tre le bande**, fascia `extra` esatta su entrambe le aree ai quattro modi.

Verifica: firma geometrica stashata con `setSharedPluginData` prima di scrivere e riletta in
call separata — **84 istanze vive, 0 rotte**. I 67 delta sono tutti **convergenze**: prima la
stessa variante rendeva due altezze diverse (717/660 a xs, 640/624 a sm, 528/569 a md) a
seconda del modo dell'antenato. È il pin mancante che se ne va.

> **Un conteggio di istanze non è riproducibile se non dichiari quali page erano caricate.**
> Due censimenti nella stessa sessione hanno dato 81 e 84: `getInstancesAsync` vede solo le
> page in memoria, e una `setCurrentPageAsync` fatta nel frattempo ne aveva caricata un'altra.
> Da qui anche la correzione delle «169 istanze vive» che circolavano nei documenti: quelli
> sono i **ghost**.

### La fascia `info`, chiusa — e due delle tre diagnosi erano mie e sbagliate (08/08)

**`pubblica` a delta 0 su tutte e tre le bande**: `info` 380 · 346 · 500, piede intero
**541 · 443 · 597**, cioè il kit esatto. Verificato con firma stashata e riletta in call
separate, con `currentPage` sulla page che ospita i consumatori: **84 istanze vive prima,
84 dopo, 0 rotte**; le 67 che si sono mosse sono tutte e sole le `pubblica`, coi delta
previsti (−192 · −190 · +60).

Ma il valore del giro non sono i numeri: è che **il brief che avevo scritto io dava per
vere due cose false**, e le ha smentite chi è andato a misurare.

> **«Il contenuto c'è ed è quello giusto, è solo mal dimensionato» — falso.** L'accordion
> di xs/sm non aveva «una voce di troppo»: portava **l'elenco sbagliato**, cioè le sei
> intestazioni di md. Il kit a mobile rende `Lorem ipsum · Area personale · Assistenza ·
> Altri siti · L'azienda`: **quattro etichette su sei erano diverse**, e «Lorem ipsum»
> mancava. Avevo perfino scritto, correttamente, che «le 5 voci mobile sono un elenco
> diverso dalle 6 di md» — e poi ho classificato il difetto come dimensionale. **Sapere
> che due insiemi differiscono non è averli confrontati.**

> **«A md le colonne sono 243,7 dove il kit dà 267,77» — falsa come diagnosi.** 243,67 è la
> colonna **al netto del gutter**, 267,77 è **la stessa colonna coi 24 di gutter**: è la
> coppia `tech/grid/width/{container,content}` che questo progetto ha già documentato come
> «la stessa colonna misurata due volte, con e senza gutter». Le colonne di md erano **già
> giuste**, e io avevo confrontato due membri diversi della coppia. La contro-regola era
> scritta in `CLAUDE.md` da una settimana.

**Il difetto vero di md non era una larghezza: era uno stile di bottone su un `<h3>`.** Le
intestazioni di colonna portavano `component/button/label/xs` — 14/**30** — dove il kit
rende 14/20; e le voci da 70 di xs/sm avevano la stessa radice, `component/button/label/md`
(16/**46**). Nessun censimento di valori lo vede, perché **tutti i numeri sono coerenti con
sé stessi**: è la classe «il nome descrive chi lo indossa?», la quinta del §9 della skill,
quella che nessuno esegue.

Costruiti per chiuderlo: gli stili `component/footer/column-heading` (14/20 semibold,
ls 0,17), `component/footer/column-link` (14/**24** — la line-box del `<li>`, non i 22
dichiarati dall'`<a>`: è quella che rende) e `component/footer/accordion-toggle` (16/20);
più `component/footer/info/accordion-group-margin-bottom` = 20 e
`component/footer/social/gap-vertical` = 6.

> **`.atoms/social-icons`: il conteggio non voleva dire niente, la partizione sì.** Due
> censimenti nella stessa sessione hanno dato **94** e **518** istanze. Ma la domanda utile
> non era «quante»: era **quali**, e lì la risposta è netta — **45 istanze a 36×36, tutte
> dentro main ghost; tutte le vive erano già a 32**. La guardia stava *dentro* lo script
> distruttivo: prima di ridimensionare pretendeva che ogni istanza a 36 avesse una radice
> ghost, altrimenti `throw`.

> **`ssi_inline.py` stampava `ok` su una pagina inesistente.** Scriveva 36 byte di
> `<!-- MISSING … -->` e usciva 0; Playwright poi serviva quel file e la sonda restituiva
> numeri puliti, piccoli e plausibili. L'intestazione di `kit-misure-footer.md` cita
> `posteit/home.shtml` invece di `/pages/posteit/home.shtml`, ed è passata. Corretto: ora
> la pagina di partenza è una **precondizione** e gli include mancanti vengono **elencati**
> su stderr — così `milano-cortina.shtml:48` lo dichiara lo strumento, non un agente che
> ci inciampa. Stessa classe del `.catch(() => {})` che riportava «0 casi» col server giù:
> **un difetto che produce un numero credibile invece di un errore.**

**Restano aperte, dichiarate**: `breakpoint=md` pinnata a `md` ma copre md e lg (a 1334
risolve il container a 964 — rinomina con **59 istanze vive**); `Footer-MiCo` misura
962,4 · 962,4 · 728, numeri che nel kit non esistono, ed è un'apertura **nuova**; il marker
`+` dell'accordion è un'icona remota dove il kit ha un `content:"+"`, tenuta per la regola
sulle icone e dichiarata; il logo Poste è 118,4×16 contro i 128×16 del PNG perché il lockup
della library ha rapporto 7,4:1, e va deciso una volta per entrambe le fasce.

Due difetti fuori dal Footer, non toccati: `.atoms/social-icons` (2993:2104) è **36×36 dove
il kit rende un cerchio da 32** — la fascia `main` ridimensiona le sue istanze e compensa, la
`info` no, e il token `component/footer/social/size`=32 esiste e non è applicato lì: **è
l'atomo il difetto**. E la variante `breakpoint=md` **copre md e lg ma è pinnata a md**, quindi
a 1334 risolve il container a 964 invece di 1164: si chiude rinominando il valore in `md-lg` e
togliendo il pin, ma è una **rinomina con 59 istanze vive**.

Delta storici da cui era partito il giro: −41 (login), −68 (assistenza-home e chiamaci, e le
sei Cerca), −121 (recupero-credenziali e le cinque Form).

> **Una deduzione dal CSS smentita dalla misura, prima di scrivere.** Il `min-height` di
> `.concept-a` letto dal CSS dava 310 a tutte le bande; misurato dal DOM dà **240 a sm**,
> perché `core.css:13752` lo riscrive. Il valore che stava già in Figma era quello giusto.
> Il costo del metodo — misurare invece di dedurre — qui è stato *non* introdurre un
> difetto in un componente sano.

**Trappole API nuove, da aggiungere alla skill**

> **`skipInvisibleInstanceChildren` è `true` per default in `use_figma`.** Mettere
> `visible = false` mentre si itera `parent.children[i]` fa **collassare l'array**: il
> nodo scompare dalla vista e l'indice successivo punta a un nodo morto
> (`get_name: does not exist`). Serve uno snapshot `.slice()` prima di mutare. È il
> gemello della riga già nota — lì il flag ti nasconde nodi in lettura, qui te li toglie
> **sotto i piedi mentre scrivi**.

> **L'id restituito da `createInstance()` non è quello finale**: dopo l'append dentro uno
> slot il nodo diventa `I<shell>;<slot>;<id>`. Ogni riferimento preso prima dell'append
> va ricensito per traversata — ed è la ragione per cui in questo ciclo i nodi si
> risolvono per **percorso di nomi**, mai per id conservato.

> **Rimuovere i figli di uno SLOT: dalla coda funziona, dalla testa no.**
> `slot.children[0].remove()` in ciclo invalida gli id dei rimanenti alla seconda
> iterazione; `slot.children[len-1].remove()` li toglie tutti. E i figli **ereditati**
> di uno slot dentro un'istanza annidata non si possono rimuovere affatto — ma si
> possono **appendere**, e un solo append li materializza tutti in nodi reali,
> dopodiché la rimozione funziona. È la stessa «materializzazione» che sblocca gli
> override mutuamente esclusivi (§6a della skill), vista da un'altra porta.

> **Anche una lettura diagnostica in fondo allo script è una lettura dopo la scrittura.**
> `s.children.map(c => c.name)` messo in coda a uno script che aveva appena fatto un
> append ha fatto fallire l'**intero** script — e siccome le chiamate sono atomiche, ha
> annullato anche gli append riusciti. Il rapporto va costruito con quello che si sa
> **prima** di scrivere, non riletto dopo.

> ⚠ **Due osservazioni in tensione, e le tengo entrambe finché non le separo.** Un
> gruppo riporta che le property vanno impostate **prima** dell'`appendChild`, mentre
> il nodo è staccato; un altro che `setProperties` su un'istanza staccata **non
> sopravvive** all'ingresso in uno slot, e che riapplicarlo *dopo* l'append funziona.
> Sono due osservazioni reali su casi diversi (property VARIANT contro TEXT, genitore
> normale contro SLOT): finché non è isolato quale delle due dimensioni discrimina, la
> regola operativa è **verificare in una call separata dopo l'append**, che è l'unica
> che copre entrambi gli esiti.

> **Una scrittura diretta di `characters` su un TEXT governato da una property risponde
> «unexpected error»**: si passa da `setProperties`. E `counterAxisAlignItems` non
> accetta `STRETCH` (solo MIN/MAX/CENTER/BASELINE): l'equivalente è `layoutAlign =
> 'STRETCH'` su ogni figlio.

## 4-quinquies. Le quattro bande, e perché il confronto va fatto lì

Costruite le quattro bande di `a01` (xs 414 · sm 768 · md 1024 · lg 1334 — i valori di
`tech/viewport/default-width`) e confrontate col kit renderizzato alle stesse larghezze.
Riferimento del kit, misurato, da non ri-derivare:

| | xs | sm | md | lg |
|---|---|---|---|---|
| header | 96 | 108 | 108 | 108 |
| `#content-abstract` | 744 | 480 | 530,2 | 557 |
| `.container` | 414 (fluido) | 744 | 964 | 1164 |
| `#content-main` | 828 | 684 | 644 | 672 |
| ultimo blocco | 98 | 114 | 114 | 114 |
| footer | 541 | 443 | **597** | **597** |

Verdetto: **header esatto a tutte e quattro** (delta 0), ultimo blocco esatto, e due
difetti di **componente** che a una banda sola non si vedevano.

> **Il Footer sbaglia in due direzioni opposte, e questo cambia la diagnosi.** Delta
> misurati: **+119 a xs, +181 a sm, −69 a md e lg**. Finora il difetto era descritto
> come «manca la fascia principale», che spiega solo il segno negativo. Le varianti xs e
> sm sono invece **troppo alte**. Un difetto che cambia segno lungo l'asse non è una
> mancanza: è una famiglia costruita a una banda e propagata alle altre. Va rimisurato
> a tutte e quattro prima di ricostruirlo.
>
> Rimisurato l'08/08, e il cambio di segno **ha tenuto la promessa**: la fascia
> principale c'era già, il negativo veniva da una misura kit-side falsa (logo lazy) e il
> positivo dalla fascia `info` sovradimensionata. §4-quater, «Il Footer rimisurato».

> **L'advantage di `hero/intro` è corto di 28 a xs — e ci sono volute tre ipotesi
> sbagliate per trovarlo.** La prima: «il breadcrumb è visibile dove il kit lo nasconde»
> — falsa, nel componente è già `visible: false` a xs e sm. La seconda: «il sottotitolo
> va a capo diversamente» — vera fra istanza e main (56 contro 84), ma è **contenuto
> diverso**, non geometria: il main porta il testo di default, più lungo. Il difetto
> vero sta sotto: con lo stesso testo del kit, `.building-blocks/abstract-advantage`
> `template=elenco` rende **282 dove il kit rende 310**. Alle altre bande il kit dà
> 286 · 276 · 276.
>
> Le due ipotesi cadute non sono tempo perso, sono il metodo che funziona: la prima è
> caduta interrogando il componente invece dello screenshot, la seconda confrontando
> istanza **e** main **e** kit invece di due soli dei tre. Confrontare l'istanza col
> suo main dice se l'istanza è fedele al componente, mai se il componente è fedele al
> kit — ed è l'errore che il 07/08 mi aveva fatto chiudere l'hero a lg come «esatto»
> quando era corto di 49.

## 4-sexies. Il censimento del cablaggio, esteso — e il difetto d'uso più grosso del file

`tools/gate/cablaggio.js` girato su Containment, Data display, Section e Navigation.
Il risultato peggiore non è una property rotta: è una property **moltiplicata**.

> 🔴 **`hero/intro` ha TREDICI property `Advantage`, non una.** Cablaggio: cinque su
> **zero** varianti, sei su **una sola** ciascuna, una su sei. Somma: 12, cioè
> esattamente le dodici varianti — ognuna con la *sua* property invece di una condivisa.
> È la trappola documentata: `createSlot()` chiamato su una variante conia una property
> **per variante**, e su un COMPONENT_SET non esiste un `createSlot` unico. Chi apre il
> pannello di `hero/intro` vede tredici voci «Advantage» identiche e non sa quale usare.
> **Non cambia una virgola del rendering**, quindi nessuna verifica visiva lo trova: si
> vede solo leggendo `componentPropertyDefinitions`.
>
> Rimedio noto (skill §6a): tenere **una** chiave, ripuntare il
> `componentPropertyReferences.slotContentId` di tutti e dodici gli SLOT su quella,
> cancellare le dodici orfane. ⚠ **Non l'ho eseguito**: il contenuto di uno slot su
> un'istanza è memorizzato per chiave, e la famiglia ha 44 frame vivi fra le pagine
> d'esempio. Va fatto con una prova su una variante sola e la rilettura del contenuto
> delle istanze **prima** di propagare — non a fine sessione con altri agenti che
> scrivono sullo stesso file.

Altre property cablate su **zero** varianti, cioè inusabili per definizione:

| set | property | varianti |
|---|---|---|
| `Table/Default` | `Caption` [SLOT] | 4 |
| `.atom/breadcrumbs-item` | `href`, `title` [TEXT] | 8 |
| `.atom/user` | `label` [TEXT] | 2 |
| `header/cart-bar` | `label`, `product` [TEXT] | 2 |

> **`href` e `title` su `.atom/breadcrumbs-item` sono un caso diverso dagli altri, e la
> differenza conta.** Non sono property di *disegno*: sono metadati che il template Code
> Connect legge per emettere `<a href title>`. Che non piloti nessun nodo è **corretto**
> — un `href` non si disegna. Il censimento non può distinguerle da sé: quando una
> property «morta» ha un nome che appartiene al vocabolario dell'HTML e non a quello del
> disegno, prima di toccarla si guarda il template Code Connect che la legge. È la stessa
> distinzione di `Is Link` (atto 42): BOOLEAN **non visiva**, deliberata.

## 4-septies. La barra tab, chiusa — e il cancello che ha trovato i suoi gemelli (08/08)

`tab/tab` era in backlog come «47 dove il kit rende 73,8», cioè **−26,8 per ogni barra**.
Misurato dal DOM su `glossario.shtml` e `documentale.shtml` a **13 larghezze fra 375 e
1440**: la barra è **73,84 a tutte e tredici** — nessuna regola responsive, quindi
l'assenza dell'asse `breakpoint` (collassato il 06/08) è corretta.

Composizione dell'altezza, da non ri-derivare: `4` (padding-top della `ul`) + `46,84`
(la voce: 12 + **22,857** + 12) − `1` (il `margin-bottom:-1px` del `li`, Bootstrap) +
`24` (padding-bottom della `ul`). Il padding di 24 non è spazio vuoto: dentro ci vivono
l'indicatore blu (`li.active::after`, 3,2 di spessore, raggio 8/8/0/0, a −8,08 sotto la
voce) e il filetto grigio (`.default-nav-tabs-container::after`, **1** `#C6C6C9`, a
13,6 dal fondo, `left:3`, `calc(100% - 6px)`).

Fatto: 9 token in `Component` (`tab/label/padding-y`, `tab/label/line-height`,
`tab/item/trailing-space`, `tab/list/padding-{top,bottom,x}`,
`tab/indicator/{height,radius}`, `tab/rule/height`), i due stili
`component/tab/label{,-selected}`, lo SLOT `Items` promosso a `<ul>` (porta lui il
padding e il clipping), il filetto in `layoutPositioning: ABSOLUTE`. Esito: **75**, e le
5 istanze vive rendono tutte 75. Contenuto rimesso dal kit: glossario **a–z, 26 lettere,
attiva la F**; documentale «Persona · Previdenza · **Beni e animali**»; conti e carte
«**Movimenti** · Dettagli · Impostazioni» al posto di dieci «Lorem».

> **Residuo dichiarato: +1,16, e sono due cose di Figma, non del modello.** Figma non ha
> margini negativi, quindi il `margin-bottom:-1px` del `li` non è riproducibile (+1,00);
> e arrotonda a **23** la scatola di un testo con interlinea 22,857 (+0,16). Entrambe
> nominate, quindi **chiuse** per la regola di tolleranza (CLAUDE.md, direttiva 08/08).

### La tolleranza, e dove non vale (08/08)

Il kit è scritto in misure relative e Figma le esprime per forza in pixel. La conversione
perde qualcosa in **tre punti distinti**, e la barra tab li mostra tutti e tre nello
stesso componente:

| dove si perde | esempio dai tab | effetto |
|---|---|---|
| l'autore arrotonda il rem | `.063rem` sta per `.0625rem` = 1px | il valore scritto **non è** l'intenzione |
| il browser aggancia a 1/64 px | `.2rem` dichiarato rende **3,1875** | il reso non è la conversione |
| Figma: float32 e scatole di testo intere | `3.2` rilegge `3.200000047683716`; interlinea 22,857 → box **23** | +0,14 per riga |

> **Un residuo si chiude quando è nominato, non quando è piccolo.** La tolleranza
> autorizza a smettere di *correggere*, mai a smettere di *misurare* — e il
> contro-esempio è già in questo progetto: le caselle OTP erano sbagliate **di 1px** (33
> contro 32) ed era un difetto vero, rimasto invisibile proprio perché piccolo.

> **Quando il rem è la codifica lossy di un'intenzione in pixel, si modella il valore
> USATO.** `tab/rule/height` era 1,008 (= `.063rem × 16`) ed è stato portato a **1**: il
> browser rende 1px, e `1/16 = 0.0625` è più semplice di `0.063`, quindi il valore scritto
> nel CSS è un arrotondamento. Un token a 1,008 avrebbe copiato nel design system l'errore
> di chi ha scritto il foglio di stile. Gli altri rem della stessa famiglia sono
> intenzionali e restano convertiti: `-.505rem` → −8,08 e `.85rem` → 13,6, misurati esatti.

**Il test è meccanico, e vale la pena scriverlo.** Un valore `v` è la conversione di un rem
arrotondato se, ripartendo dal **pixel intero** e riscrivendo il rem con le *stesse cifre
decimali* del CSS, si riottiene il rem scritto:

| scritto nel CSS | ×16 | pixel intero /16 | ri-arrotondato | verdetto |
|---|---|---|---|---|
| `.063rem` | 1,008 | 1/16 = 0,0625 | **0,063** ✓ | arrotondato → modella **1** |
| `1.813rem` | 29,008 | 29/16 = 1,8125 | **1,813** ✓ | arrotondato → modella **29** |
| `2.19rem` | 35,04 | 35/16 = 2,1875 | **2,19** ✓ | arrotondato → modella **35** |
| `.2rem` | 3,2 | 3/16 = 0,1875 | 0,19 ✗ | intenzionale → resta **3,2** |
| `-.505rem` | −8,08 | −8/16 = −0,5 | −0,5 ✗ | intenzionale → resta **−8,08** |
| `.85rem` | 13,6 | 14/16 = 0,875 | 0,88 ✗ | intenzionale → resta **13,6** |

Passato su tutte le variabili FLOAT del file: **tre casi, tre corretti, zero residui**
(`tab/rule/height`, `link/lever/line-height`, `chip/round/min-width`). Non è una regola
generica sui decimali — `modal/title/line-height` = 37,1429 viene da un **rapporto**, non
da un pixel, ed è giusto lasciarlo.

> **La stessa pillola è «esatta» o «sbagliata di 2» a seconda di quale delle due altezze di
> Figma le chiedi.** `link/lever` ha `absoluteRenderBounds` **31,25** contro i 31,266 del
> kit — 0,016, cioè esatta — e scatola **29,25**, perché lo stroke è `OUTSIDE` e uno stroke
> esterno dipinge senza partecipare al dimensionamento. L'aspetto è giusto, il contributo
> al flusso è corto di 2. Farlo tornare anche nella scatola vuol dire `INSIDE` più il peso
> dello stroke dentro tutti e quattro i padding — e allora `link/lever/padding-y` smette di
> voler dire «padding». Con 34 istanze vive è una **scelta di modello**, non una correzione
> di valore, e va decisa come tale.

> **Difetto del kit da segnalare**: `.link-lever` dichiara `padding: 0.125px 1.25rem` —
> **px, non rem** (`core.css:5919`), mentre la regola gemella dello switch, identica in
> tutto il resto, dice `0.125rem` (`core.css:5848`). Il refuso **rende**, quindi Figma lo
> riproduce: il criterio è ciò che il kit disegna, non ciò che intendeva.

> **L'interlinea della linguetta non è quella del testo corrente, e i due valori si
> somigliano.** L'`<a>` eredita il `line-height: 1,42857` di Bootstrap → **22,857**;
> `typography/body/line-height/medium` vale **24**. Con il secondo la voce fa 48 invece
> di 46,84 — 1,16px di errore per voce, invisibile a occhio e sistematico.

> **`textContent` non è ciò che il browser rende.** Le lettere del glossario sono
> `<a class="text-uppercase">a</a>`: la sonda leggeva `a`, lo schermo mostra `A`. Stavo
> per «correggere» in minuscolo 26 etichette già giuste. La `k` mancante, invece, era un
> difetto vero: il preset Figma andava da A a J e poi a L.

> **Una guardia con `!==` su un FLOAT confronta la tua aritmetica, non il dato.** Figma
> conserva i FLOAT in **float32**: `3.2` rilegge `3.200000047683716`, e la guardia si è
> rifiutata di scrivere. Aveva ragione a fermarsi e torto sul perché — la tolleranza è
> parte della guardia, non un dettaglio.

> **Ancorare in basso non è più fedele: è più fragile.** L'indicatore ha `bottom` nel
> CSS, quindi il vincolo «giusto» sembrava `MAX`. Ma `MAX` conserva l'*offset dal fondo*,
> e le istanze lo avevano ricalcolato su un'altezza vecchia (42): l'indicatore usciva a
> 56,94 invece di 55,08. Con `MIN` le istanze ereditano la `y` del main e basta.

> **Un'altezza dichiarata può essere in ritardo sul render.** Due istanze leggevano
> `height: 47.01` con `absoluteRenderBounds.height: 75`. Non era un difetto: era layout
> non ricalcolato, e si sblocca con un giro `FIXED → HUG`. **Quando i due numeri
> discordano, il render è quello vero** — l'ho quasi scritto come regressione.

> **I figli EREDITATI di uno slot non si rimuovono, e la materializzazione non è visibile
> nella stessa call.** `remove()` su un figlio con id main-side (`…;11796:1301`) fallisce;
> un `appendChild` li materializza tutti, ma solo dalla call **successiva**. Due chiamate,
> non una — e una scrittura in blocco su 59 nodi dentro istanze annidate **riporta
> successo e non fa nulla**.

**Il cancello, rieseguito.** `tools/check_template_props.mjs` esisteva dal 05/08 e non
girava da allora perché il suo dump lato Figma non c'era. Rigenerato
(`scratchpad/component-props.json`, 145 componenti) ha trovato **la stessa classe di
difetto su altri due template**: `box-message-small` e `list-file-item` leggevano
`getEnum('breakpoint', …)` su componenti che quell'asse non lo dichiarano più dal 06/08.
Tolti. Restano **18 template che puntano a nodi inesistenti**, che è il backlog già noto.

> **Ricucire a mano la risposta di uno strumento introduce esattamente il difetto che lo
> strumento cerca.** Trascrivendo il dump ho perso una riga su 145, e il cancello l'ha
> riportata come «NODO ASSENTE DAL DUMP» — indistinguibile da un difetto vero finché non
> ho confrontato con l'elenco dei non risolti. È la regola di `unisci_geometria.mjs`
> applicata a un altro formato: **un taglio dichiarato si ricontrolla, un copia-incolla no.**

> **Il dump è una fotografia e invecchia col file.** Va rigenerato **nello stesso commit**
> di ogni cambio di property in Figma, altrimenti il primo fallimento credibile lo si
> spende a indagare la libreria invece dello strumento.

📐 **Aperto sulla famiglia tab**: manca l'asse **icona**. Su `bpol/conti.shtml` e
`bpol/carte.shtml` ogni linguetta porta uno `<span class="icon me-1">` di 24×24 prima del
testo (sprite `042a-panorama-m`, `005a-info-m`) e la barra passa da 73,84 a **75,64**.
Serve un BOOLEAN più un INSTANCE_SWAP verso la library icone esterna: finché non c'è,
quelle due pagine restano a −1,8. Mancano anche la property TEXT dell'etichetta (oggi è
un TEXT grezzo, una scrittura per voce) e lo stato `disabled`.

## 4-decies. L'advantage `elenco`, e due residui che non sono suoi (08/08)

`.building-blocks/abstract-advantage template=elenco` era in backlog come «282 dove il kit
rende 310 a xs». Rimisurato dal DOM a **11 larghezze**, il kit dà **310 · 310 · 286 · 262 ·
286 · 286 · 276 · 276 · 276 · 276** da 375 a 1334 — cioè, dentro la banda xs, tre valori
diversi. Non è una regola di breakpoint: è **testo che va a capo**. Il riferimento giusto
è la larghezza del viewport di default di ogni banda: 310 · 286 · 276 · 276.

Chiuse due cause, e nessuna era geometria:
- la **prima voce della lista era troncata** («Scelta tra diversi formati» invece della
  stringa intera del kit, che è lunga il doppio) → una riga in meno a ogni banda;
- mancava il **`mb-3 mb-md-0`** = 16 sotto la lista a xs e sm.

Da **−28 · −28 · −24 · −48** a **+12 · +12 · 0 · −24**.

I due residui hanno la causa misurata, e stanno altrove:

> **+12 a xs e sm — il padding di `.advantage-detail-spec` non è del componente.** La
> descrizione della famiglia la ancora a `pt-3 py-md-1 my-md-2 ps-sm-4` della card
> *detailed*; sulle pagine concept la **stessa classe** porta `py-1 ps-md-4`, cioè 4+4
> invece di 16+0. La differenza la portano le **utility della pagina**, quindi il padding
> verticale appartiene al consumatore, non al building block — ed è la stessa lezione già
> registrata per `.abstract-advantage`, che di padding proprio non ne ha. Nello stesso
> blocco: `price-info` e `price-subinfo` sono alte 20 dove il kit dà 24, e c'è una riga
> `discount-info` che questa pagina non rende.

> **−24 a lg — era una combinazione `pop × lg`, non un asse solo. ✅ Chiuso.**
> `.display-pop .abstract-advantage .list-check { font-size: 1.125rem }` sta dentro
> `@media (min-width: 1200px)` (`core.css:14375` e `:14414`): il corpo passa a 18 **solo**
> quando il blocco è `display-pop` **e** siamo a lg. Un token per `Typography Variant` da
> solo darebbe 18 anche a md; uno per `Responsive` da solo lo darebbe anche in
> `display-default`. Il portatore è quello che il file usa già per
> `component/abstract/subtitle/*`: **letterale a xs·sm·md e alias verso `Typography
> Variant` a lg** — `component/abstract/advantage/list/font-size`, letto dal nuovo stile
> `component/abstract/advantage/list-item`. Sonda pinnata a `lg`+`pop`: **276, il kit
> esatto**.
>
> ⚠ **Il legame va sullo STILE, non sul nodo.** `setBoundVariable('fontSize', …)` su un
> TEXT che indossa uno stile riporta successo e **non attecchisce**: 32 scritture, zero
> `boundVariables.fontSize` alla rilettura. Vince lo stile, sempre. È la riga «quale
> carrier porta questa proprietà» del §2 della skill, e l'ho pagata comunque.
>
> E il main a lg continua a rendere **16**, giustamente: non ha pin di `Typography
> Variant`, quindi risolve al default della collection. Il 18 esiste solo dove il blocco
> è `display-pop` — cioè su una sonda o su una pagina, non sulla tavola dei componenti.
>
> ⚠ E la stessa regola dichiara `line-height: 1.625rem` che il kit **non rende mai**:
> `.list-check li { line-height: 1.5rem }` (`core.css:10826-10831`) è più specifica e
> vince. Misurato 24 a 1200 e a 1334. Modellare 26 avrebbe messo in Figma un'altezza che
> nel kit non esiste — è la regola «guarda quale delle due vince» applicata a un valore
> che stava scritto nero su bianco nel CSS.

> **Un elemento più largo che va a capo di più è la firma di un cambio di corpo.** La voce
> «Restituzione gratuita in caso di mancata consegna» misura **32 in un box da 410 e 56 in
> uno da 428,7**: impossibile per il solo riflusso. È stato quel controsenso a far cercare
> il font invece della larghezza — e la larghezza in Figma era già esatta al centesimo
> (404,7 contro 404,66 del kit).

### Il cancello d'igiene sulle quattro page toccate (08/08)

Eseguito a **livello di page**, che è il livello che si dimentica, su Navigation ·
Containment · Data display · Section. Esito: zero materiale sciolto, gutter **200 unico**
su tutte e quattro, tutte le sezioni a `y=0`, zero sovrapposizioni fra sezioni.

Due difetti trovati e chiusi, e il secondo non si vedeva da dentro:
- `Containment › Boxes` aveva margine basso **64** invece di 80;
- `Section › Abstract` aveva margine basso **−616**, cioè il contenuto usciva dai bordi
  della sezione per 616px. Un margine negativo **è** uno sbordamento, ed è l'unica misura
  che lo dichiara: nessuna sovrapposizione fra fratelli, nessun nodo mancante, la sezione
  guardata da dentro sembrava a posto.

`Tabs` era rimasta con margine destro **141** dopo che `tab/tab` si era stretto da 1443 a
1196 — la conferma diretta della regola: **una scrittura che cambia una dimensione cambia
la tavola intorno**, e la tela non è auto-layout.

## 4-novies. Le ultime nove pagine — e le 50 sono in tela (08/08)

Servizi online ×2, Hub content ×2, Appuntamenti ×1, Landing e Iniziative ×4
(`landing`, `premium`, `posteid`, `milano-cortina`). Solo la banda `lg`, come da mandato.
Cancello d'igiene misurato in call di sola lettura: page da `(0,0)`, sezioni a `y=0`,
gutter **200** unico, margine **[80,80,80,80]** sulle quattro sezioni nuove, zero
materiale sciolto, zero frame grezzi che dipingono.

Testata esatta su tutte e nove: **108** dove la fedbar è resa, **64** su landing ·
premium · posteid — conferma indipendente che `show-top-bar=false` è la modellazione
giusta per le due landing.

Misure del kit da non ri-derivare: `.content-heading` ha **margin-top 24 e margin-bottom
8**, non responsive (`core.css:247-256`); `.row-space` ha **margin-top 24 a md·lg e 16 a
xs·sm** (`core.css:7791`, riscritto a `:12709` e `:13600`); il gutter di una griglia di
card è **24/24**, e **16/16 a xs** — ma `.row-fix` da solo vale −32/−24 mentre
`.row-group.row-fix` vale −24/−16, e queste griglie usano la seconda. Colonne a lg:
`col-md-7` → 655, `col-md-5` → 461, `col-4` → 364, `col-6` → 558, `col-10` → 946.

Due fatti sul kit che vanno segnalati a monte: **`milano-cortina.shtml:48` include
`/includes-da/navigation/left-side-offcanvas.html`, che non esiste** (esiste solo
`-sites.html`) — verificato su tutte e nove, è l'unico include mancante, ed è un
offcanvas, quindi non toglie nulla al flusso; e **`posteid` non ha nessun include di
navbar**: la testata è scritta inline nel markup (righe 21-64), caso unico nel kit.

Difetti di libreria nuovi, con la prova: `main-pills` porta nel suo slot `Content` un
figlio di default `media-wizard` che ogni composizione deve togliere a mano (13 istanze
su 6 pagine); `banner-campagna` è **−33 rispetto alla sua stessa ancora** (`.main-pills.main-pills-basic`
rende 395 = campaign 362 + 33 di controlli del carosello, la variante lg misura 362);
`Footer-MiCo` è **+131** (728 contro 597); mancano i toni `main-pills-lead` e
`main-pills-clear` (−204 su due pagine) e una famiglia per `content-hero-double-01`;
`abstract/default-12col` non espone nessuna property TEXT e il suo contenitore si chiama
`title + subtitlexx`.

> **Una lettura fatta in una chiamata che scrive non è una misura, anche quando nel
> sorgente precede la scrittura.** Due chiamate «pulite» hanno dato 2552 e 2874 per lo
> stesso frame: la prima aveva in coda il `resize` delle sezioni. L'arbitrato — `height`
> per due strade più `absoluteBoundingBox` e `absoluteRenderBounds`, in una call di sola
> lettura — dice **2874**, e con quel numero il delta della pagina passa da −401 a −79.
> Un rapporto con l'errore moltiplicato per cinque era già scritto.

## 4-octodecies. I caroselli: è Figma a rendere «senza slick», non la sonda (08/08)

Segnalazione dell'utente: «ho l'impressione che tu stia guardando il kit senza slick
attivo — vedo una serie di card dove ci dovrebbe essere un carosello».

**Verificato, e la sonda è pulita.** Audit su **tutte e 50 le pagine**: gli 11 selettori con
cui `poste-it.js` inizializza i caroselli trovano **28 elementi, 28 inizializzati, zero
contenitori orfani**; `jQuery` e `$.fn.slick` sono funzioni, e le altezze sono identiche
prima e dopo un'attesa esplicita di `.slick-initialized`. Le misure kit-side sono state
prese con slick attivo.

**Ma l'osservazione coglie un difetto vero, dall'altra parte del confronto: è Figma che
impila dove il kit scorre.**

| blocco | kit | Figma | Δ |
|---|---|---|---|
| `content slick-h-scroll` ↔ `content (Notizie)`, 7 slide, **lg** | **627** | **1380** | +753 |
| idem a **xs** | **645** | **3132** | **+2487** |
| `content-main` ↔ `content-main (In primo piano)`, **xs** | 566 | 2476 | **+1910** |

Su `home` il totale `main` è **+1974 a lg e +5379 a xs**, e due soli blocchi carosello ne
fanno +1383 e +4397. Il conto torna anche in astratto: i cinque caroselli di `home`
misurano **2105** come righe a 414 e ne misurerebbero **9843** impilati.

> **La correzione riguarda come avevo classificato il residuo, non i numeri.** Avevo
> riportato i delta positivi di `home`, `brand` e `gamma` come «disavanzo preesistente a
> `lg`», lasciando intendere **contenuto mancante**. È l'opposto: è contenuto **in
> eccesso**, perché Figma disegna tutte le N slide una sotto l'altra dove il kit ne mostra
> una riga sola. Il segno era giusto e la causa no — e una causa sbagliata su un delta
> grosso porta a cercare il difetto dove non è.

> **Un carosello è la scatola travestita da proprietà, come `Embed/Video`.** Nessun valore
> per modo lo esprime: la riga scorrevole è alta **una slide**, e la larghezza del track
> (2070 · 3840 · 5120 · 6670 su `home`) eccede il viewport per costruzione. Il modello
> giusto è un contenitore `HORIZONTAL` `NO_WRAP` con `clipsContent: true`, alto quanto una
> slide — non una pila, e nemmeno un WRAP.

⚠ **Vale su 15 pagine su 50** (le 28 istanze di carosello) e non è stato corretto: tocca
`main-pills`, `Card/trendy`, `.atoms/carousel-b` e le composizioni che li ospitano.
Va fatto **prima** di ri-giudicare qualunque delta positivo delle pagine con caroselli.

## 4-septdecies. Form e MyPoste: le ultime 33 bande — e le 117 sono in tela (08/08)

**33 frame.** Con questi, **tutte e 50 le pagine hanno le quattro bande**: 11 le avevano,
117 sono state costruite oggi.

Il cantiere ha introdotto due cose che gli altri non avevano.

**Lo scarto di banda, `Δ − Δlg`, come metrica primaria.** Un frame `xs` a −1513 con `lg` a
−377 è un errore *di banda* di 1136, non di 1513: i due numeri portano informazioni diverse
e vanno letti insieme. Sui 33 frame: **mediana 93, media 205, max 1136**, con **23 su 33
entro 150px**. `md` è la banda buona (10 su 11 entro ±126); `xs` porta quasi tutto il
residuo, e le tre righe peggiori sono **contenuto che a xs il kit rende e Figma non ha**,
non geometria sbagliata.

**La ricostruzione della griglia, invece del solo ripin.** Per ogni frame: `breakpoint`
risolto con la cascata Bootstrap (anche sulle opzioni composte `lg-sm`, `md-xs`,
`sm-md-lg`), pin `Responsive` riportato alla banda **risolta** e non a quella chiesta (una
variante di ripiego rende come sé stessa), poi la griglia — `12/12` → **FILL** perché a xs
il container del kit è fluido, `N<12` → FIXED legato a `tech/grid/width/content/col-N`, e la
**spinta `push` legata alla riga**, non alla colonna.

> **Una routine di trasformazione va eseguita sul caso in cui non deve fare niente.**
> È l'unico test che non richiede di conoscere la risposta — e qui ha trovato un difetto
> vero: eseguita su `lg`, dove il risultato atteso era «zero», ha portato `form-01` da
> 1863,2 a **1887,2**, perché la spinta era finita **anche** sulla colonna oltre che sulla
> riga. Riparata, la stessa routine su `lg` è un no-op misurato al decimo.

**Difetti nuovi, con la prova:**
- **`progress-livello-profilo` a xs: la riga interna non rifluisce.** Il blocco misura
  **1008** contro i **202** del kit; dentro, `col-5 > flex flex-row` è 390×888 dove a lg è
  461×264 — un contenitore orizzontale a 390 che non si impila e manda il testo a capo
  all'infinito. È da sola la voce più grossa del +495 di `profilo · xs`.
- **`abstract/default-12col` a xs·sm**: rende **334** e **310** contro **73** e **105** del
  kit; a md e lg è −9. Terzo cantiere a trovarlo, e sempre **solo alle bande piccole**.
- **Il carosello `slick-h-scroll`: la larghezza non è la griglia.** Su `index`,
  `col-xs-12 col-md-6` rende 345 · 372 · 482 · 582 — a xs e sm **non** va a piena riga,
  perché la larghezza la scrive slick. Impilare le card seguendo `col-xs-12` avvicinava il
  totale ed era **sbagliato per fedeltà**: il residuo è la traccia dello slider, che il
  modello non porta.
- **`.btn-container-flow` non si impilava a xs.** Trovato **guardando** (i bottoni uscivano
  dal bordo destro) e chiuso **misurando**: `.btn-xs-expanded` è `display:block` a 414 e
  `flex` da 768, e il contenitore misura 68 · 128 · 188 per 1 · 2 · 3 bottoni. `form-01 · xs`
  da −168 a **−48**.

> **`layoutSizingVertical = 'HUG'` fallisce in silenzio se un figlio è ancora `FILL` su
> quell'asse.** Il sintomo è un numero internamente impossibile — una riga alta 92 con
> dentro due campi da 46, `content-main` a 2040 con dentro colonne da 160 e 208. **I figli
> vanno liberati prima del genitore, dal più profondo al più superficiale.** Costo:
> `bpol/conti · xs` 3730 → 2074, `bpol/carte · sm` 3794 → 1884.

> **`use_figma` può andare in timeout a 60s e avere comunque applicato tutto.** Una chiamata
> è tornata come errore e la scrittura c'era ed era giusta. **Dopo un timeout si rilegge,
> non si ri-esegue alla cieca** — e conviene che lo script sia idempotente.

⚠ **Un'incoerenza fra sezioni introdotta oggi**: Form e MyPoste sono state ristrutturate in
una **pila di quattro righe** (`xs · sm · md · lg`, gutter 200), mentre le altre otto
sezioni tengono le quattro bande **affiancate per pagina**. Due layout per la stessa cosa
sulla stessa page: va scelto quale, e uniformato.

## 4-sexdecies. Homepage · Gamma · Brand · Scheda: 27 bande, e come si giudica una banda nuova (08/08)

**27 frame.** Header e footer **esatti al pixel a tutte e quattro le bande su tutte e nove
le pagine** (96·108·108·108 e 541·443·597·597, identici al DOM). Terzo cantiere su tre a
dire la stessa cosa: **la testata e il piede sono chiusi, il residuo è tutto in `main`**.

> **Il disavanzo di `lg` è quello che si è trovato, non quello che si è prodotto — e senza
> separarlo la tabella non si legge.** Il numero che giudica una banda nuova è lo scarto
> **responsive**: `Δbanda − Δlg`, che elimina la divergenza di contenuto già presente a lg.
> Letto così, `documentale`, `banner`, `approfondimento`, `glossario`, `menu` e
> `scheda-default` **rispondono al breakpoint come il kit** (|Δ| ≤ 80 su sm e md); restano
> fuori solo `brand` (+1950 · +2268 · +788) e `home` (+3481 · +560), e la causa è nei
> componenti.

**Chiusi durante il giro:**
- **`banner.shtml` nasconde la fedbar a xs, e la famiglia header non sapeva dirlo.** Ancora:
  `banner.shtml:22` porta `class="content hidden-xs"` su `#content-fedbar`, `home.shtml:19`
  no. Misurato: header **52** a 414 su banner contro **96** su home, 108 da sm su entrambe.
  `show-top-bar` è un BOOLEAN, quindi non poteva valere `false` a xs e `true` da sm. Risolto
  creando `component/header/top/show-bar-from-sm` (`Responsive`: false·true·true·true) e
  **legandola alla property**: è la forma «presenza → booleano, quasi sempre per modo» del
  §Metodo, applicata per la prima volta alla testata.
- **I 4 frame `lg` di «Scheda prodotto e supporto» non seguivano la ricetta** (larghezza
  **1200 letterale**, nessun legame, `clipsContent: true`): corretti *prima* di clonare, a
  resa invariata. Stessa anomalia segnalata dall'altro cantiere su Cerca/Assistenza/Login,
  dove invece è rimasta aperta.
- **Il pin `pop` sui 5 frame `lg` esistenti era sull'intero frame** anche sulle pagine
  MISTE: corretto blocco per blocco, con la mappatura Figma ⇄ kit verificata **per testo**
  e non per posizione. Costo: `home` 6625→6613, `documentale` 1717→1715, gli altri invariati.

**Difetti nuovi, con la prova:**

| difetto | prova |
|---|---|
| **`content (fogli informativi)` non risponde affatto al breakpoint** | 631,6 · 631,6 · 631,6 · 637,6 contro **887,6 · 710 · 718 · 678** del kit; lo screenshot a scala 1 mostra le quattro card **due per riga e sbordanti** dove il kit le impila |
| **`Card/detailed/bg` produce un ordinamento che il kit non ha** | «Catalogo prodotti» di `brand`: 933 · 3600 · 3174 · 2556 contro 1337 · **763** · 779 · 713. A xs Figma è più **corto**, a sm più **lungo di 2837**: non è uno scarto, è un'inversione |
| **`abstract-advantage` perde il secondo bottone a xs e sm** | a md/lg il `btn-container` ne ha due, a xs/sm uno, e non c'è property né nodo nascosto. Il kit di `menu.shtml` rende «Acquista online» **e** «Scopri di più» a tutte e quattro le larghezze |
| **`abstract/default-12col` è lungo di 112 a xs** | 350·238·304·280 contro 238·214·253·281; a lg è esatto (−1). Il difetto vive **solo alle bande piccole** |

> **Cambiare la variante `breakpoint` di `hero/intro` ri-semina il contenuto dello slot — e
> solo verso `xs`/`sm`, non verso `md`.** Su `menu` il blocco prezzo era tornato ai default
> del componente. Censite tutte e 27 le pagine: nessun'altra ha perso contenuto **proprio**.
> È la stessa meccanica del collasso delle chiavi (§4-undecies) vista dall'altro lato: lo
> slot ricorda per chiave, e cambiare variante è un'altra strada per perdere la memoria.

**Bande mancanti nei componenti, ripiego dichiarato**: `banner-campagna` e `pill-showcase`
non hanno `md` (usata `sm`: −25 e −110); `.pattern/card/wizard` ha solo xs·sm; `Footer` non
ha `lg` (usata `md`, che è la cascata giusta). Regola applicata: match esatto → intervallo
che contiene la banda → cascata verso il basso **mantenendo il suffisso** (`lg-col-8` →
`md-col-8`, non `md`).

## 4-quindecies. Cerca · Assistenza · Login: 30 bande, e le celle congelate a un numero di lg (08/08)

**30 frame**, 40 su 40 conformi alla ricetta. **Δ testata 0 su 40 confronti, Δ footer 0 su
40**: di nuovo tutto il residuo sta in `main`. Cablaggio delle bande: **171 pin
`Responsive`** interni e **132 property `breakpoint`** rimappati, con la regola validata
all'indietro (riprodotta su `lg` restituisce i valori già in tela su tutte e 12 le famiglie)
e 0 residui in call separata.

> **Il difetto sistemico di questo gruppo: celle di griglia congelate a un numero di `lg`.**
> Un difetto solo, due sintomi. In `cerca-mappa-risultati` quattro `panel-cards` sono FIXED
> a **461** dentro righe da 390/620/803/970: a sm e md ne entra **una per riga** invece di
> due (+323 / +315), a xs sfondano di 71. In `cerca` le voci di `list-arrow-large` sono
> FIXED a **448** e a sm rendono una colonna dove il kit ne fa due. È il gemello del difetto
> di `main-pills` trovato nell'altro cantiere: **una misura di colonna scritta come numero
> invece che come frazione della riga è corretta a una banda sola, e proprio a quella dove
> è stata costruita.**

> **Il wrapper `.content` di `#content-main` aggiunge 16 · 24 · 32 · 32 che il kit non ha**
> — costante per banda, identica su 5 pagine Cerca, **24 osservazioni**. Sono esattamente i
> valori di `component/main/section/margin-bottom`, corretto l'08/08 da 16·24·24·24 a
> 16·24·32·32: il token è giusto come valore e viene applicato dove il kit non lo mette. Da
> qui il prossimo passo, che è di **locus** e non di numero. `abstract/search` invece è
> **esatto** (182 · 198 · 200 · 220).

**Chiusi durante il giro:**
- **`login` usava il footer sbagliato a tutte e quattro le bande** (+104/+80/+80/+80). Nel
  kit login è `content-footer-extra`, una riga sola. La property esisteva già e nessuno la
  usava: `mostra-fascia-superiore = false` → 161·97·97·97, **Δ 0 esatto**. È il BOOLEAN
  costruito la mattina stessa sul Footer che ripaga il giorno dopo.
- **`login — xs` era +2615, ora −139.** Tre cause: la pillola QR è `col-sm-6 hidden-xs` e
  sotto 768 il kit **non la rende**; e le tre celle di `extra-service-content` erano FISSE a
  larghezze di `lg` — con la cella FILL schiacciata a **6px**, il testo impaginava su
  **2256** di altezza.
- I tre frame `lg` delle pagine «TUTTI» erano pinnati a `Typography Variant=default`: pin
  **inerte ma sbagliato**, corretto a resa invariata (1729 · 1513 · 1927 prima e dopo).

> **Un ripristino simmetrico non ripristina.** Provando a impilare le righe a xs
> (`layoutMode = VERTICAL` + celle FILL) il delta è **peggiorato** (−161 → −821); rimettere
> `HORIZONTAL/WRAP` e le larghezze **non ha riportato i numeri**, perché il cambio di
> `layoutMode` aveva congelato la **sizing verticale**. Ci è voluto `layoutSizingVertical =
> 'HUG'` esplicito su riga e celle. E la lezione di merito: *una riga WRAP con celle fisse
> sfonda ed è comunque più vicina al kit di una pila ingenua*, perché l'impaginazione dentro
> la cella dipende dalla sua larghezza.

⚠ **Aperto e non toccato**: i frame `lg` di queste 10 pagine sono larghi **1200 e non
legati** al token (che a lg dà 1334) e hanno `clipsContent: true` — cioè **non seguono la
ricetta**, a differenza delle 11 concept e dei 27 frame dell'altro cantiere. Uniformarli
rifà la resa di 10 pagine già misurate, quindi va fatto come passo dichiarato. Restano
aperti anche i delta di `assistenza-home` (−805 / −523), `assistenza-chiamaci` (−337 /
−349) e `cerca-spedizioni` (−1478 a xs), e il fatto che **`assistenza-home` a xs rende 6
blocchi dove il kit ne rende 5** (il secondo è alto 0 nel kit).

## 4-quaterdecies. Le prime 27 bande, e il difetto che spiega quasi tutti i delta (08/08)

Servizi online · Hub content · Appuntamenti · Landing e Iniziative: **27 frame** (9 pagine
× 3 bande). **Δ testata = 0 e Δ footer = 0 su 9 pagine × 4 bande**, unica eccezione il
footer di milano-cortina: tutto il residuo sta in `main`.

> **Clonare non basta, ed è la parte non ovvia della ricetta.** I frame `lg` pinnano
> `Responsive=lg` su 2-14 istanze *interne* e portano `breakpoint=lg` su **11 famiglie**.
> Senza ripuntarle, un clone a 414 renderizza contenuto `lg` dentro una scatola stretta —
> e la larghezza del frame, che è legata, sarebbe giusta lo stesso: **il frame sembra
> corretto e il contenuto no**. I bersagli annidati vanno a `null` alla prima scrittura nel
> sottoalbero (una pagina *è* un'unica istanza `page-shell`), quindi l'unica forma che
> funziona è un **ciclo di convergenza idempotente** — opzione esatta, poi composita che
> contiene la banda, poi cascata Bootstrap sulla maggiore ≤ banda — ripetuto fino a zero
> residui.

**Il difetto che spiega quasi tutto: `main-pills` a `sm` rende la griglia di `md`.** Il kit
dà `col-xs-12 col-sm-6 col-md-4`, cioè **1 · 2 · 3 · 3** card per riga; misurato su
`hub-indice` a 768 la colonna è **372** (due su 744). In Figma a sm sono **tre card da
224**. Il nodo si chiama `col-md-4`: **il gradino `col-sm-6` non è modellato affatto**. A md
e lg le larghezze tornano esatte (297 e 364, cioè box − 24 di gutter), che è ciò che rende
il difetto invisibile finché non si costruisce la banda sm. Da solo spiega i cinque grandi
negativi: hub-indice −324, appuntamenti −502, hub-scheda −398, landing −1464, premium −1466.
E a xs la stessa colonna rende **232** dove il contenitore di contenuto è **390**: non
riempie, le card escono strette e quindi alte — l'origine di *tutti* i positivi a xs.

Altri quattro, misurati da entrambi i lati e non corretti (componenti condivisi, con altri
agenti che scrivevano sullo stesso file):

| famiglia | kit (xs·sm·md·lg) | Figma | nota |
|---|---|---|---|
| `Footer-MiCo` | 874 · 471 · 597 · 597 | 962 · 962 · 728 · 728 | la variante `sm` rende **identica a xs** dove il kit dimezza |
| `hero-homepage` | 665 · 442 · 507 · 507 | 566 · 485 · 485 · 485 | il kit **scende a sm e risale a md**: partizione non contigua |
| `Embed/Video` | cresce con la larghezza | piatto | è `padding-bottom: 56,25%`: la scatola **è** la proprietà |
| `main-pills` | v. sopra | | 15 istanze nelle sole sezioni di questo giro |

> **Due `Container` esattamente sovrapposti a (80,80)** nella sezione «Servizi online»: uno
> è stato ritirato. Il criterio non è stato la data ma la misura — quello tenuto ha due TEXT
> in più (i blocchi di prosa ripristinati) ed è più vicino al kit su **entrambe** le pagine
> (−20 contro −342, +109 contro −195).

> **Una guardia «frame grezzi che dipingono» ha segnalato tutti e 36 i frame di pagina.**
> Falso positivo: un frame di pagina *deve* dipingere il proprio fondo. La regola vale per i
> frame grezzi che rendono contenuto da componente, e la guardia non sa distinguerli.

> **La testata non si misura su `<header>`.** La `sticky-wrap` è `position: fixed`, quindi
> il box di `<header>` vale **0 su 7 pagine su 9**: la misura giusta è `main.y` a scroll
> azzerato.

## 4-terdecies. Il bottone scuro non è una famiglia: è un modo che non si eredita (08/08)

Mandato: costruire `button/*/on-dark`. **Esito: non va costruita**, e la misura dice perché.

Il kit non ha una classe «bottone scuro». Ha **le stesse tre classi** che cambiano *valore*
sotto `.mode-dark` (`core.css` 10069-10084 riposo, 10260-10275 hover/pressed, 10277-10289
la deroga `.btn-xs`). Una differenza di **valore** si porta con un **modo** — e il modo
esiste già ed è giusto: la collection `Theme` con i token `interaction/*`, che le quattro
famiglie legano su ogni superficie. Confronto token-per-token contro le misure: **zero
divergenze**. Costruire quattro famiglie parallele avrebbe raddoppiato la manutenzione per
non aggiungere **un solo valore**.

> **Il difetto vero: tutti e 72 i main portano un pin `Theme=light`.** Un modo pinnato
> sulla variante batte quello del contenitore, quindi **il tema non si eredita** e un
> bottone messo su una superficie scura resta chiaro. È questa la causa del «blu su blu»,
> non l'assenza di una famiglia. La prova è stata costruire l'anteprima dentro un frame
> `Theme=dark` e vederla venire **tutta chiara**; pinnando `Theme=dark` sull'**istanza**
> rende esatto. Il file ha già il precedente giusto — `Card/trendy/stretch` mette l'asse
> `theme` **sul consumatore che dipinge**.

Misurato quanto costa toglierlo: su **Section**, 223 istanze di bottone, **8 si muovono** —
e sono esattamente quelle dentro `hero/intro concept=b` e dentro i frame
`concept B · mode-dark`. Su **Containment**, 147 istanze, **0 si muovono**. Cioè la
rimozione è a **resa invariata** ovunque il tema non sia già dichiarato scuro da un
antenato, e dove si muove, si muove nella direzione giusta.

⚠ **Non eseguita adesso, di proposito**: quattro agenti stanno riscrivendo «Pagine di
esempio», e far cambiare colore ai bottoni mentre misurano corromperebbe i loro confronti.
In coda, con il censimento della page da rifare quando è ferma (la traversata va in timeout
mentre la scrivono).

**Fatto invece subito, perché isolato**: `button/icon/on-light` aveva un **fill bianco a
raggio 0 sulla radice** di 4 varianti su 24 — un quadrato 52×52 dietro una pillola tonda.
Al chiaro è bianco su bianco e non si vede; allo scuro compare. Le altre 20 hanno la radice
non dipinta, e a dipingere sono `enabled` e `disabled` ma **non** `hover` e `pressed`:
incoerenza dentro il set, non una scelta. Tolto, con la guardia che pretendeva prima che
fosse il figlio `wrap` a dipingere la pillola (raggio 999).

### Misure del kit su fondo scuro, da non ri-derivare

Corpus **derivato, non digitato**: 54 pagine inlinate, `mode-dark` cercato negli HTML
risolti, e verificato che **nessun JS aggiunge la classe**. Sono **10** pagine, non 5 — il
brief ne elencava la metà. 121 bottoni distinti, 8 larghezze, hover reale con controllo
positivo. Il kit ha perfino una demo dedicata: `pills-dark-genericform-btn.html`, titolata
«Buttons - Dark Theme».

| tipo | enabled | hover / focus | pressed | disabled |
|---|---|---|---|---|
| `.btn-primary` | fondo **#FFF**, testo **#0047BB** | #4270E4 / #FFF | #00297A / #FFF | #E2E2E6 / #909194 |
| `.btn-secondary` | **trasparente**, testo #FFF, bordo #FFF | #4270E4 / #FFF | #00297A / #FFF | **fondo #FFF** / #909194 |
| `.btn-default` | trasparente, testo #FFF | bordo #FFF | bordo #FFF | testo #909194 |

Tre tipi, non due (`.btn-secondary` mancava dalla nota). **Nessun colore cambia col
breakpoint**: l'unico scatto responsive è la **taglia**, partizione `xs+sm | md+lg`.
`focus` **non è uno stato reso** — in ogni riga misurata `focus == hover`. E `disabled` non
ha nessuna regola `.mode-dark`: su scuro resta la palette chiara, incluso il
`.btn-secondary[disabled]` che è un **riquadro bianco su fondo scuro** — sgradevole, ma è
ciò che il kit rende.

> **`.btn-xxs` non serve in Figma**: misurato, `.btn-xs.btn-cta` e `.btn-xxs.btn-cta` sono
> la **stessa scatola** (30×30, padding 2, raggio 30). Cambia solo la `line-height`, che su
> un bottone senza etichetta non rende.

## 4-undecies. `hero/intro`: dodici property `Advantage` diventate una (08/08)

Il difetto d'uso più grosso del file è chiuso. Il pannello di `hero/intro` mostrava una
fila di voci «Advantage» identiche e chi componeva non sapeva quale usare; ora le property
del set sono **cinque**: `Titolo`, `Sottotitolo`, `Advantage`, `breakpoint`, `concept`.

**Il numero in circolazione era sbagliato**, e il censimento fatto ora dice un'altra cosa:
non 13 property «cinque su zero varianti, sei su una, una su sei», ma **12**, così
distribuite — **5 morte** (zero varianti), **6 usate da una variante ciascuna**, **1 usata
da sei**. Quella da sei (`Advantage#12461:26`) è la chiave tenuta; le altre 11 sono state
cancellate dopo aver ripuntato i sei SLOT superstiti.

**Il contenuto degli slot è memorizzato per chiave, e questo ha fatto danno — previsto,
misurato, riparato.** Ripuntando i sei SLOT, le istanze della variante
`breakpoint=lg, concept=a` hanno perso ciò che stava sotto la **loro** vecchia chiave:
**7 override di `template`** (boxed · base · elenco-np · tabella, tutti collassati su
`elenco`) e **2 nodi TEXT** aggiunti a mano — che erano i blocchi di prosa veri di
`serv-online-pagamenti` e `serv-online-spedizioni`. Le altre cinque varianti ripuntate non
hanno perso niente: **il danno è confinato alla variante la cui chiave portava override
per-istanza.**

> **La firma non è servita a dire «non si è rotto niente»: è servita a riparare.** Presa
> prima della scrittura con `setSharedPluginData` — 78 istanze con variante, contenuto
> dello slot e valore di `template` — e riletta in call separate, ha nominato le 9 istanze
> danneggiate una per una, e il ripristino è stato meccanico: 6 `setProperties` più 2 TEXT
> ricreati col testo salvato. Senza, il danno sarebbe stato **invisibile** (una card che
> rende `elenco` invece di `tabella` è plausibile) e **irrecuperabile** (nessuno sa a
> memoria quale delle cinque template stava su quale pagina).

> **Il conteggio delle istanze dipende ancora da dove sei.** 132 con `currentPage` sulle
> pagine d'esempio, di cui 78 con lo slot risolvibile (26 su Section, 52 su Pagine di
> esempio) e 54 dentro main ghost. Ho confrontato solo le 78, ed è il numero che ho
> dichiarato — non i 44 «frame vivi» che circolavano.

> **`deleteComponentProperty` funziona sul SET** anche per property coniate una per
> variante da `createSlot()`. Non serve trovare la variante proprietaria: 11 su 11
> cancellate in una chiamata, con la guardia che pretendeva prima una sola chiave in uso.

## 4-octies. I quattro difetti isolati del cablaggio, chiusi (08/08)

Tutti e quattro erano già censiti da `tools/gate/cablaggio.js` e da §4-quater; nessuno
cambiava il rendering, quindi nessuna verifica visiva li avrebbe trovati.

| difetto | esito |
|---|---|
| `Table/Default` · `Caption` SLOT cablata su **0 varianti su 4** | ✅ ricablata sulle 4 |
| `Tile/Default` · `Content` è un FRAME su `layout=fixed, expanded=false` | ✅ ricablato |
| `.building-blocks/tile/content` · `Leading`+`Fields`+`Actions` FRAME su `layout=fixed, expanded=true` | ✅ ricablati |
| `Card/call/default` · clamp `min == max` | ✅ tolto il solo `minWidth` |

> **Un FRAME legato a una property SLOT *diventa* uno SLOT.** La riparazione non richiede
> `createSlot()` — che su un COMPONENT_SET conierebbe una property per variante, cioè
> esattamente il difetto di `hero/intro`. Basta
> `nodo.componentPropertyReferences = { slotContentId: chiave }` con la chiave **già
> esistente**: Figma converte il tipo del nodo, e in una call pulita i quattro `Caption`
> rileggono `SLOT`. Provato anche dal lato uso: un'istanza sonda mostra ora entrambi gli
> slot nel pannello.

**`Card/call/default`, misurato prima di toccarlo.** Su `assistenza-chiamaci.shtml` a 7
larghezze la card rende **351 · 390 · 720 · 940 · 940 · 1140 · 1140**: il *contenuto* di
`col-xs-12`, fluido a xs. Cioè è FILL della colonna, con un tetto. Ma `minWidth` e
`maxWidth` legavano **entrambi** `tech/container/inner-{min,max}-width`, che da sm in su
risolvono allo stesso numero: la card non era collocabile in nessuna colonna più stretta
del container. Tolto il solo `minWidth` — le 4 istanze vive rendono 1140 prima e dopo.

> **`getInstancesAsync` vede solo le page caricate, e la firma esce vuota senza dirlo.**
> Ho stashato la firma geometrica *prima* della scrittura con `setSharedPluginData`, in una
> call che aveva `currentPage` su Containment: le 4 istanze vive stanno su «Pagine di
> esempio» e la firma è tornata **`[]`**. Un array vuoto non è un errore e non somiglia a
> uno: sembra «nessuna istanza da proteggere». È la stessa lezione del Footer (81 contro
> 84) nella sua forma peggiore, perché lì il numero era sbagliato e qui è zero. **Una
> firma va presa dalla page che ospita i consumatori**, e se esce vuota va trattata come
> un fallimento della sonda finché non si è provato il contrario.

**Chiusa anche una domanda aperta nella descrizione**: `component/card/call/number/font-size`
era annotato «dice 24 a lg: riga kit non trovata, da riscontrare». Misurato,
`a.callnumber-elem` rende **20/28 peso 600 a tutte e sette le larghezze**, e il token vale
già 20 ai quattro modi. Non c'era nessuna riga da trovare: era la **descrizione** a essere
invecchiata rispetto al file — la stessa cosa successa al `Footer` lo stesso giorno.

**`Card/simple/icon`, il difetto segnalato tre volte.** Con `CTA-on-title=true` la property
`heading` non pilota niente: il titolo **è** l'istanza `link/default` annidata, che porta la
sua `Label Text` (ed è già `isExposedInstance`, quindi il pannello la mostra). Il template
Code Connect lo faceva già bene (`link.getString('Label Text')`); a sbagliare era il
**pannello**, che offriva due controlli di cui uno muto. Rinominata la property in
**`heading (solo CTA-on-title=false)`**, così la condizione si legge dove si sbaglia.

> **Quando una property è inerte su metà delle varianti, la cura non è ricablarla: è farlo
> dire al nome.** Il portatore doppio *è* fedele — nel kit sono due elementi diversi, un
> `<h3>` e un `<a>` — quindi non c'è niente da unificare. Quello che si può togliere è
> l'ambiguità, e il posto giusto è l'unica cosa che chi compone legge davvero.

> **`isExposedInstance` è scrivibile dal Plugin API**, e non compare nell'indice della
> skill. È la via per esporre la property di un'istanza annidata — l'unica, dato che
> `componentPropertyReferences` accetta solo `characters`, `visible`, `mainComponent` e
> `slotContentId`. (Qui era già `true`: l'ho scoperto provando a scriverla.)

## 4-duodecies. La ricetta delle tre bande (08/08) — misurata, non inventata

Prima di aprire il cantiere da 117 frame, la forma esatta di una pagina a quattro bande,
estratta dalle 11 che le hanno già.

Ogni frame di pagina è:
- FRAME `layoutMode: VERTICAL`, sizing **`[FIXED, HUG]`**, `clipsContent: false`;
- **`width` legata a `tech/viewport/default-width`** (414 · 768 · 1024 · 1334);
- `explicitVariableModes` con `Responsive` = la banda;
- un figlio solo: un'istanza di `layout/page-shell`.

> **La larghezza è un legame, non un numero — ed è ciò che rende trattabili 117 frame.**
> Clonare il frame `lg` e cambiargli il modo pinnato lo **ridimensiona da solo**: non c'è
> nessun 414 da digitare, e nessuna occasione di digitarlo storto. Il lavoro vero non è
> creare i frame, è **verificare il riflusso** di ciò che c'è dentro e correggere i
> componenti a cui la banda manca.

### Il pin tipografico non è per pagina, ed è la parte che si sbaglia

`display-pop` sta sul singolo blocco `.content`, non sulla pagina. Censite tutte e 50 le
pagine del kit contando i blocchi pop sul totale (`scratchpad/pagine-display-pop.json`):

| caso | pagine | come si pinna |
|---|---|---|
| **tutti** i blocchi sono `display-pop` | **18** | `Typography Variant=pop` sul frame |
| **misti** | **28** | nessun pin sul frame, `pop` sui singoli blocchi |
| **nessun** blocco pop | **4** (login, bacheca-messaggio, banner, milano-cortina) | nessun pin |

La regola era già scritta bene in §4-ter («si legge la classe blocco per blocco»), e il
censimento non la corregge: la **quantifica**. Il caso misto, che sembrava l'eccezione di
`form-01`/`form-02`, è **la maggioranza** — 28 pagine su 50. Quindi «pinnare `pop` sul
frame» non è la regola con qualche eccezione: è il caso di **minoranza**, e la procedura
di default deve essere leggere il JSON e pinnare per blocco.

## 4-novodecies. Il cancello §8 non è mai stato eseguito (08/08)

Rilievo dell'utente, in due mosse: prima «vedo una serie di card dove ci dovrebbe essere
un carousel», poi «il mio sospetto si sposta sul fatto che tu non stia facendo una
verifica visiva accurata, altrimenti te ne saresti accorto». **Ha ragione, ed è la voce
più grossa aperta finora.** Il punto 8 della ricetta di §3 dice *«Cancello: screenshot a
scala 1 del frame confrontato col kit renderizzato alla stessa larghezza»*. Su nessuna
delle pagine dello showcase è stato eseguito: al suo posto è girato un confronto di
**altezze** (`main` del kit contro `main` di Figma), che è una proiezione a una dimensione
di un oggetto a due, e che per costruzione non vede né i contenuti né la disposizione.

> **Un delta di altezza è la somma di tutti i difetti, quindi non ne nomina nessuno.**
> Su `home` a lg il delta `main` è +1974: quel numero è compatibile con «tre caroselli
> impilati», con «metà dei testi sono segnaposto», e con «il blocco di ricerca è quello
> sbagliato» — e infatti erano vere tutte e tre. Un numero che sta bene con troppe cause
> non è una misura, è un alibi. Lo screenshot affiancato le separa in un colpo solo, e
> costa due comandi.

### Che cosa si vede, e che cosa dicono i numeri dietro

Confronto affiancato `home` (kit a 1334 contro frame `home · Homepage — lg`),
`scratchpad/confronto-home.png`:

| | kit | Figma |
|---|---|---|
| blocco 2 | «Cerca spedizioni» + «Cerca un ufficio e prenota», **due colonne** | «Cosa stai cercando?», **una ricerca centrata** |
| «Servizi in evidenza» | **carosello di 10 icone**, 8 visibili | **2 card** «Card Bg config default» |
| «In primo piano» | mosaico, 592 | griglia impilata, **1222** |
| trendy | 2 card affiancate, 620 | **3 card impilate**, 1174 |
| «Notizie» | carosello 7 slide, **3 visibili**, 627 | **griglia 3×3**, 1380 |

E il conto dei testi segnaposto (`lorem ipsum`, `Button`, `Link href`, `Card …`,
`config default`, `...`), walk manuale su tutti i TEXT del frame `lg`:

| pagina | segnaposto / testi | | pagina | segnaposto / testi |
|---|---|---|---|---|
| `scheda-default` | **162 / 310** | | `gamma` | 48 / 146 |
| `brand` | **88 / 176** | | `cerca-risultati` | 16 / 78 |
| `home` | **84 / 155** | | `serv-online-spedizioni` | 13 / 92 |
| `landing` | **62 / 112** | | `hub-indice` · `appuntamenti-home` · `cerca-spedizioni` | 12 |
| `premium` | 62 / 143 | | le **11 concept**, `banner`, `menu`, `glossario`, `cerca`, `cerca-mappa`, `milano-cortina`, `login` | **0–4** |

La partizione è netta e dice *quando* è successo: le undici concept — costruite nel giro
`hero/intro` con le misure in mano — sono pulite; le sei pagine costruite nel giro
«showcase» sono al **33–55 % di contenuto di default dei componenti**. È esattamente il
punto 7 della ricetta (*«Contenuti veri del kit, non quelli di default: è la differenza
fra una pagina d'esempio e un segnaposto»*), violato in massa.

### Ma «pulita» non vuol dire «giusta»: `a01` guardata da vicino

`scratchpad/confronto-a01.png`, la pagina con **1 segnaposto su 71**. Difetti visibili a
occhio, nessuno dei quali il confronto di altezze poteva vedere (kit 2080, Figma 2157):

1. **Due sovrapposizioni di testo vere** nel blocco «L'offerta» — «Maggiore efficacia
   della consegna…» stampa sopra «Giacenza gratuita di 15 gg…», e la voce
   «Restituzione gratuita al mittente…» sopra la successiva. È un difetto di layout, non
   di contenuto.
2. Il blocco «L'offerta» è **rientrato di circa un quarto di container**; nel kit parte
   dal bordo del `.container`.
3. **Etichetta CTA sbagliata**: kit «Spedisci online», Figma «Acquista online».
4. **Prezzo segnaposto**: kit «A partire da · 250 mila € · fino al 31/12/2016»,
   Figma «Advantage · 7,00 € · 8,99€ · Lorem ipsum dolet».
5. I **link inline** del corpo (`Poste Delivery Web`, `servizi Instant`,
   `Cerca Spedizioni`) sono neri invece che blu sottolineati.
6. **Icone social del footer sbagliate** (una è una freccia in giù) e il badge
   «Crescere sostenibili» è un **segnaposto ⊗** centrato invece del logo in basso a
   sinistra.

Sei difetti su una pagina che il conteggio dei segnaposto dava per sana.

### La segnalazione @2x, e dove porta davvero

Suggerimento dell'utente: «hai considerato che le immagini switchano @2x?». Misurato su
tutte e 50 le pagine a 414/1334 e a dPR 1/2 (`scratchpad/kit-picture.json`):

- **@2x è densità, non impaginazione.** 368 `<img>` cambiano file fra dPR 1 e dPR 2, e la
  **scatola cambia in 2 casi su 368, di ≤0,5px**. Il descrittore `2x` non tocca il layout.
  Conseguenza pratica: nessun numero misurato finora va rifatto, ma **l'asset da portare
  in Figma è il `@2x`** — a dPR 1 la sonda scarica la versione a metà risoluzione.
- **Il fatto grosso è l'altro, e non era censito**: **82 immagini su 20 pagine cambiano
  file col breakpoint**, via `<picture><source media>`, e non è un ridimensionamento —
  è un **taglio diverso**. `cards-detailed-bg-01`: **743×285 a xs, 310×500 da sm**
  (orizzontale contro verticale). `cards-picture-02`: 160×280 a xs, 743×195 a sm-md.

Partizioni misurate a 414·767·768·991·992·1199·1334 (`scratchpad/kit-picture-bande.json`):

| partizione | n. | |
|---|---|---|
| `xs \| sm-md-lg` | **41** | scatta a 768 |
| `xs \| sm-md \| lg` | **25** | tre file distinti, scatta a 768 e a 1200 |
| **`xs+lg \| sm-md`** | **8** | **non contigua** — l'immagine di xs torna a lg |
| `xs-sm \| md-lg` | 6 | scatta a 992 |
| altre | 2 | |

Le otto non contigue sono la stessa firma già vista sul puntino hero (§ *dump troncato*):
`core.css` scrive in bande chiuse, e le bande chiuse non cascatano.

**E il modello Figma sbaglia già la banda dove il caso è documentato.** Su `banner` il kit
fa `xs | sm-md | lg` (tre file: `-xs-`, `-sm-`, liscio); Figma porta `xs | sm | md-lg` —
il frame `md` monta l'asset di `lg`. Un'immagine su quattro bande, e il taglio è nel posto
sbagliato.

### Il controllo di forma che chiude la questione in una riga

Nel kit il numero di `<img>` di una pagina è **costante sulle quattro bande** — verificato
su tutte e 20 le pagine con immagini che scattano (`<picture>` scambia la sorgente, non
aggiunge o toglie elementi). In Figma **varia su dieci pagine**:

| pagina | Figma xs/sm/md/lg | | pagina | Figma xs/sm/md/lg |
|---|---|---|---|---|
| `home` | **30 / 36 / 28 / 28** | | `landing`, `premium` | 16 / 14 / 14 / 14 |
| `brand` | **8 / 18 / 10 / 12** | | `milano-cortina` | 5 / 3 / 3 / 3 |
| `gamma` | 5 / 8 / 8 / 11 | | `banner` | 4 / 2 / 2 / 2 |
| `cerca-risultati` | 4 / 8 / 8 / 9 | | `menu`, `a06`, `b01`–`b05` | 1 / 2 / 2 / 2 |

> **Quattro frame della stessa pagina che non contengono lo stesso numero di immagini non
> sono la stessa pagina.** È un invariante che non chiede di sapere *quale* immagine è
> giusta: si calcola senza il kit, in una chiamata, e su `home` avrebbe gridato da giorni.
> Su `banner` la differenza 4/2/2/2 ha già un nome — le **frecce del carosello** stanno
> solo nel frame `xs`.
>
> ⚠ Il conteggio assoluto kit-contro-Figma **non** è confrontabile: nel kit le `ico-*.png`
> sono `<img>`, in Figma sono istanze vettoriali della library remota. Vale la varianza
> *dentro* Figma, non il confronto dei totali.

### Trappola API trovata per strada

**`findAll` e `findAllWithCriteria` non attraversano gli SLOT.** Sul frame
`home · Homepage — lg`: `findAllWithCriteria({types:['TEXT']})` → **0**, `findAll` → **0**,
walk manuale su `.children` → **155**. Tutto il contenuto delle pagine d'esempio vive
dentro lo slot `Contenuto` di `layout/page-shell`, quindi **qualunque censimento fatto con
`findAll` su queste pagine ha risposto «niente» senza fallire**. Da qui in avanti, su
alberi che contengono SLOT si usa la ricorsione esplicita.

### Che cosa comporta

Il lavoro elencato in §5 va riordinato dietro a questo. Le pagine d'esempio non sono
finite: sono **impaginate**. Nell'ordine:

1. ✅ **Eseguire il cancello §8 su tutte e 50 le pagine** (200 frame): screenshot Figma
   contro kit alla stessa larghezza, affiancati. È lo strumento, non la conclusione — serve
   a decidere dove misurare. **Fatto l'08/08: 575 riquadri letti su 575, 167 righe di
   difetto. Risultato in `GATE-VISIVO.md`; rapporti di sezione in
   `scratchpad/gate-visivo/`.**
2. **Contenuti veri** sulle sei pagine al 33–55 % di segnaposto.
3. **Caroselli**: le 28 istanze su 15 pagine (§4-octodecies).
4. **Immagini per banda**: 82 asset su 20 pagine, con il taglio giusto per banda e la
   versione **@2x**.
5. ✅ **L'invariante «stesso numero di immagini sulle 4 bande»**, insieme a «stesso numero
   di blocchi `.content`». **Misurate l'08/08 su entrambi i lati**
   (`tools/gate/misura_forma.mjs`): il **kit le passa 50 su 50**, quindi ogni varianza in
   Figma è un difetto per costruzione. Figma: **15 pagine** con numero di immagini
   variabile, **1** con blocchi variabili. La lista dei `.content` fuori è cambiata —
   `home` +1, `cerca` −1, `login` +2, `form-esito-01` misto; `cerca-spedizioni` **ora
   torna**. Un elenco di findings è un'ipotesi con una data.

## 5. Aperto, in ordine

Stato: **50 pagine distinte, 200 frame — tutte e cinquanta hanno tutte e quattro le
bande.** Cancello di pagina passato in call pulita: 14 sezioni, partenza da `(0,0)`, tutte
a `y=0`, gutter **200** uniforme, **zero sovrapposizioni**, zero materiale sciolto,
margine `[80,80,80,80]` su tutte e quattordici, sfondo unico `#ffffff`.

> 🛑 **Quello stato è di igiene della tavola, non di fedeltà.** Il cancello §8 — lo
> screenshot a scala 1 contro il kit — **non era mai stato eseguito** (§4-novodecies), e la
> lista qui sotto è stata compilata sui **delta di altezza**, che sono la somma di tutti i
> difetti di una pagina. Va quindi letta come **incompleta e mal attribuita**: sopravvive
> come inventario di cose vere trovate, non come elenco di ciò che manca.
>
> ✅ **Eseguito l'08/08 → `GATE-VISIVO.md`.** L'ordine di lavoro vero è quello, non questo:
> i dieci difetti a raggio più largo (§3 di quel file) valgono decine di pagine ciascuno e
> stanno prima di tutte le voci qui sotto. Questa lista resta come inventario storico, e va
> ri-censita voce per voce prima di agirci — su `cerca-spedizioni` una voce si è già chiusa
> da sola.

### 1. ✅ Le tre bande — fatte

117 frame costruiti l'08/08 in quattro cantieri paralleli. Δ **testata e footer a zero**
su tutte le pagine misurate: il residuo è **tutto in `main`**, e le cause sono nella
lista 3.

⚠ Resta un'**incoerenza di layout introdotta lo stesso giorno**: `Form` e `MyPoste`
tengono le quattro bande in una **pila di righe**, le altre dodici sezioni le tengono
**affiancate per pagina**. Due layout per la stessa cosa sulla stessa page: va scelto
quale e uniformato.

### 2. Contenuti dichiarati mancanti dentro le pagine già in tela

Misurati, non stimati:

| che cosa | quanto | dove |
|---|---|---|
| corpi degli accordion `pills-light-accordion-more` (ci sono le 7 etichette vere, il corpo è quello di default) | −207 | 4 pagine |
| `forms-example-00`, la fascia cyan | −208 | landing, premium |
| toni `main-pills-lead` / `main-pills-clear`, che la famiglia non ha | −204 | landing, premium |
| `content-hero-double-01`: **nessuna famiglia Figma** | −415,5 | hub-scheda |
| titoli delle card che sono CTA — ora sbloccato, la property dice quale usare | — | 4 pagine |
| breadcrumb e CTA di `hero/intro` rimasti al default | — | serv-online ×2 |

### 3. Difetti di libreria, in ordine di raggio

| difetto | raggio |
|---|---|
| `Footer` `breakpoint=md` è pinnata a `md` ma copre md **e** lg | 59 istanze vive |
| **pin `Theme=light` su tutti e 72 i main dei bottoni**: il tema non si eredita, quindi un bottone su superficie scura resta chiaro | 8 istanze su Section, 21 `concept=b` su Pagine di esempio |
| `main-pills` porta `media-wizard` come figlio di default nello slot `Content` | 13 istanze, 6 pagine |
| `advantage-detail-spec`: padding del consumatore, `price-info`/`subinfo` 20 contro 24, una riga `discount-info` di troppo | +12 su `elenco` a xs·sm |
| `abstract/default-12col`: nessuna property TEXT, container 1152 contro 1140, frame `title + subtitlexx` | 8 istanze |
| `Footer-MiCo`: 962,4 · 962,4 · 728, numeri che nel kit non esistono | 1 pagina |
| `banner-campagna` −33 contro la sua stessa ancora | 1 famiglia |
| `hero-homepage` 485 contro 507 a lg, barra del carosello dentro il pannello | 1 pagina |
| `tab/tab`: manca l'asse **icona** (−1,8 su bpol), la property TEXT dell'etichetta, lo stato `disabled` | 2 pagine |
| `Card/simple/default`: i chip `.box-rack.box-cyan` non sono esposti, 300 contro 737 | posteid |
| `heading/medium` è dichiarato 24/36 e rende 28/42 | — |
| `box-message/default/medium` non ha la banda `md`; `abstract/vol` non ha `lg`; `.building-blocks/list/item` ha `link=yes` solo per `family=check` | — |
| `abstract/myposte-{bacheca,conti}` inglobano `#content-filter`; `abstract/profilo-PosteId` non esiste | 6 pagine MyPoste |
| `link/lever`: scatola corta di 2 (stroke `OUTSIDE`) — **scelta di modello**, non correzione | 34 istanze |
| `Footer/Row`: padding 16 letterali e un `itemSpacing` di **412** scritto a mano | — |

### 4. Code Connect

**18 template puntano a nodi che nel file non esistono** — set fantasma, elencati da
`node tools/check_template_props.mjs scratchpad/component-props.json`. Più la rinomina già
in backlog. ⚠ Il dump va rigenerato **nello stesso commit** di ogni cambio di property.

### 5. Da segnalare a chi possiede la library esterna

Glifi social Facebook · LinkedIn · YouTube che non somigliano ai marchi; logo Poste con
rapporto 7,4:1 invece di 8:1 (esce 118,4×16 dove il PNG è 128×16); asset mancanti —
`bg-pattern-content-0N-cyan.png`, `bg-pattern-cyan-02.png`, logo «Crescere sostenibili»,
l'embed della mappa, vari `ico-*`; `business-account.svg` di `login.shtml`.

### 6. Da segnalare a chi tiene il kit

`.bg-white` non ha **nessuna** regola CSS ed è nel markup di più pagine;
`milano-cortina.shtml:48` include un file inesistente (ora lo dichiara `ssi_inline.py`);
`.link-lever` scrive `padding: 0.125px` invece di `0.125rem`; `segments-*` è morta per
ammissione del CSS stesso; `ctrl-btn-*` è un handler JS senza bersaglio.

### 7. Fuori dal ciclo pagine

Rifacimento di **Backup** (dichiarata inesistente, 27 main che ci risiedono senza
consumatori fuori) e conversione **Pagine → frame** (`PIANO.md` cap. 5), che da sola
decide 9 dei 18 template fantasma. I 20 include morti e i 23 solo-demo di
`includes-da/object/` restano materiale del censimento inverso e del Ciclo demo.
