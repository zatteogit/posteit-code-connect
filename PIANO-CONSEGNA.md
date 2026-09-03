# Piano di consegna — 09/08, per chi prende in mano il lavoro

Documento **autosufficiente**: contiene lo stato, le cose da fare in ordine, gli id dei nodi,
il cancello di accettazione di ciascuna e le trappole già pagate. Non sostituisce
`CLAUDE.md` (regole non negoziabili) né `PIANO.md` (governo generale): li **presuppone**.

- File Figma: **`h5vaYJomRGgEPKXR1LsfYu`** (UI Library - Poste.it). Library esterna di icone
  e illustrazioni: **`wh4cIS4loTocyflgpCl1ce`** — da lì si prendono, mai importando qui.
- Kit (fonte di verità del rendering): `kit_posteit_current/`.
- Ramo di sviluppo: **`claude/riprendi-i-lavori-34x66o`**, PR **#22** aperta.
- Skill da caricare sempre: `figma-code-sync` e `figma-use`.

## 0. Le cinque regole che decidono tutto

Sono in `CLAUDE.md` per esteso. Qui in forma corta, perché ogni voce del piano ci poggia.

1. **Vince la fedeltà al kit**, sempre, anche contro praticità e raggio d'azione.
2. **Verità = DOM renderizzato** sulle pagine di produzione, non lettura del CSS. Screenshot
   affiancato a **scala 1** come cancello, non i delta di altezza.
3. **Bidirezionale**, ma prima la *regola dell'ancora*: cercare la classe/riga di `core.css`
   prima di creare **e** prima di cancellare.
4. **Icone e illustrazioni dalla library esterna**, mai importate qui. Se manca, si usa un
   **segnaposto dichiarato** e si segnala il buco.
5. **Niente pubblicazione in Figma**: decisione umana, sempre.

E il passo che si salta sempre: **ordine della tavola prima di chiudere un giro**, a due
livelli (dentro la section *e* sulla page). Cancello misurato in `CLAUDE.md`; procedura in
`references/board-hygiene.md` della skill.

---

## 1. Stato al 09/08 — cosa è chiuso, e con quale prova

| | esito |
|---|---|
| **Cancello visivo sulle 50 pagine × 4 bande** | eseguito. 575 riquadri letti, **167 righe di difetto**. `GATE-VISIVO.md` + `scratchpad/gate-visivo/` |
| **Riconciliazione `FIXED → AUTO`** | eseguita su ~18.800 frame, 164 frame di pagina: **148 fermi, 16 mossi**, tutti in accorciamento. `scratchpad/riconciliazione/RAPPORTO.md` (il baseline TSV **è** l'undo) |
| **Ombre** | due classi chiuse: il `clipsContent` che tagliava le ombre *altrui* (1.384 frame) e quello che indeboliva **la propria** (68 nodi). `scratchpad/ombre-censimento.md` |
| **Schermata `login`** | chiusa |
| **Schermata `banner`** | altezze **1008 · 793 · 866 · 866** = kit al pixel, immagini 2·2·2·2, blocchi 8×8 diversi **31,8/29,7/28,8/21,3 % → ~9,4/6,0/5,0/4,6 %**. `scratchpad/schermata-banner.md`. ⚠ **due residui aperti**, v. §2.6 |
| **Header** | padding delle due righe (erano scambiati), gutter 8, stile voce fedbar, soglia del bottone Menu a **sm**, icona menu 24×32 a xs, `search/padding-right` applicato al main. Chiude anche i **7,5px di sbordamento** di `.atom/top-menu-item`, rimasti senza diagnosi dall'08/08 |
| **Chiaro/scuro dell'hero** | non è un asse: è il modo della collection `Theme`. Anteprima `12982:38` |
| **Page `Asset`** (già «Assets e utilities») | sezione `Immagini di esempio` 1760×5982: `foto` 24, `core/img/bg` 23, `varianti di focus` 2×3. Wordmark segnaposto rimosso da tutto il file |

---

## 2. Da fare, in ordine

L'ordine è quello giusto: **2.1 e 2.2 toccano la stessa tavola**, e 2.3 dipende da 2.2.
2.4 e 2.5 sono indipendenti e si possono dare a un altro agente in parallelo.

---

### 2.1 Smontare la colonna mista `intro-concept` — page **Section**, sezione **Abstract**

**Perché.** La fila della sezione è `8836:142621` (FRAME orizzontale, 6 figli). Cinque figli su
sei sono già **omogenei per tier** — ogni blocco si chiama `blocco — TIER · nome` e la
`LEGENDA` (`12426:38`) spiega i cinque tier. Il sesto, **`intro-concept` `12359:16698`**, è una
colonna **mista**: contiene 6 ANTEPRIMA + 1 COMPONENTE + 2 ESEMPIO/DOC impilati verticalmente.
Il risultato è che la stessa famiglia si legge in due modi diversi sulla stessa tavola —
esattamente il difetto che la direttiva dell'utente («carousel e intro sono simili ma diverse,
e devono essere presentate alla stessa maniera») chiedeva di togliere.

**I nove blocchi da ricollocare** (figli di `12359:16698`, misure attuali `w×h`):

| id | tier | nome | w×h |
|---|---|---|---|
| `12437:38` | ANTEPRIMA | anteprima — xs 375 | 729×3520 |
| `12437:46` | ANTEPRIMA | anteprima — sm 768 | 880×2488 |
| `12437:54` | ANTEPRIMA | anteprima — md 992 | 1104×2520 |
| `12437:62` | ANTEPRIMA | anteprima — lg 1200 | 1312×2632 |
| `12448:19942` | ANTEPRIMA | le 5 casistiche nello slot (lg) | 1312×3014 |
| `12562:19413` | ANTEPRIMA | le 5 casistiche nello slot (xs) | 886×3896 |
| `12437:78` | COMPONENTE | `hero/intro` | 4223×3034 |
| `12437:86` | ESEMPIO / DOC | sfondi Concept B — `.bg-color-custom-0N` | 1256×465 |
| `12437:94` | ESEMPIO / DOC | casistiche di contenuto dello slot Advantage | 996×1267 |

**Dove vanno.** Nei tier corrispondenti della fila, accanto ai blocchi omologhi già presenti:

| tier | già in fila |
|---|---|
| LEGENDA | `12426:38` |
| ANTEPRIMA | `12982:38` (hero-homepage — chiaro e scuro) |
| COMPONENTE | `13012:38` (hero-homepage carousel, contiene il set `3657:96423`) |
| BUILDING BLOCK | `12437:134` dentro `template-advantage` `12413:40` |

**Un difetto che si scopre facendolo, e va chiuso insieme.** Il figlio `content-abstract`
`8836:142622` contiene **10 COMPONENT_SET nudi** (`abstract/my-poste`, `abstract/default-12col`,
`abstract/default-6col`, `abstract/myposte-conti`, `abstract/login`, `abstract/search`,
`abstract/myposte-bacheca`, `abstract/registrazione-prelogin`, `abstract/vol`,
`abstract/logo-Postepay+text`) **senza il guscio `blocco — COMPONENTE · …`**. Sono componenti
a tutti gli effetti: o prendono il guscio come gli altri, o la legenda mente.

**Cancello di accettazione**
1. `12359:16698` non esiste più, e **nessuno** dei nove blocchi è rimasto orfano al primo
   livello della page;
2. ogni figlio della fila è **omogeneo per tier**, e l'ordine di lettura è
   LEGENDA → ANTEPRIMA → COMPONENTE → BUILDING BLOCK → ATOMO;
3. i 10 set di `content-abstract` hanno il guscio, oppure la legenda è stata corretta e la
   scelta è scritta;
4. **cancello della tavola completo** (`CLAUDE.md`, 7 punti): page da `(0,0)`, sezioni a `y=0`
   in fila unica con gutter 200, zero materiale sciolto, zero sovrapposizioni fra fratelli,
   margine interno **80** su quattro lati, sfondi uniformi, nessuna sezione vuota.

**Trappole già pagate**
- **`findAll` non attraversa gli SLOT.** Le anteprime di `hero/intro` hanno lo slot `Advantage`:
  qualunque censimento su quegli alberi fatto con `findAll` risponde «niente» **senza fallire**.
  Ricorsione esplicita su `.children`.
- **Normalizzare prima le sezioni e poi rifilare la riga**: normalizzare cambia le larghezze.
- **`resize()` congela il modo** (`AUTO` va rimesso *dopo* la resize, mai prima).
- Le chiamate a `use_figma` sono **transazionali**: una riga sbagliata in fondo annulla tutto
  quello che precede, e il rapporto risulta indistinguibile da un no-op. Dopo un errore,
  **rileggere lo stato prima di ri-eseguire**.

---

### 2.2 Unificare la `row` dell'hero-homepage con `.building-blocks/abstract-advantage`

**Perché.** `hero-homepage` (set `3657:96423`, mains xs `5028:121269`, sm `5030:123509`,
md `5030:123470`, lg `3657:96419`) e `hero/intro` (set `12357:2958`) rendono **lo stesso blocco
di contenuto** del kit — `ASSET-GRAFICI.md` lo dice esplicitamente: *il Banner Carousel **è**
Concept B in sequenza*. Il contenuto dell'intro è già un building block:
**`.building-blocks/abstract-advantage` `12415:18271`** (`template` = base · elenco · elenco-np ·
tabella · boxed × `breakpoint` = xs · sm · md-lg, 15 varianti). La `row` dell'hero-homepage lo
duplica a mano.

**Il lavoro.** Sostituire la `row` dell'hero con un'istanza di `12415:18271` a
**`template=boxed`**, dopo aver tolto dal blocco il **padding del guscio**: `ASSET-GRAFICI.md`
lo dà **diverso** fra i due contesti — **24/0/16/0** nell'intro di scheda e **16/0/32/0** nella
slide del carosello. Il padding è del **contenitore**, non del building block: finché sta dentro,
il blocco non è riusabile.

**Cancello di accettazione**
1. le altezze di `banner` restano **1008 · 793 · 866 · 866** alle quattro bande (è il numero che
   oggi combacia col kit: qualunque regressione si vede subito);
2. `home`, `landing`, `premium`, `milano-cortina` — le altre quattro pagine che condividono
   l'hero — **non si muovono** (misurate prima, con `--fermo`);
3. blocchi 8×8 diversi non peggiorano rispetto a `~9,4/6,0/5,0/4,6 %`;
4. le 5 casistiche dello slot rendono ancora, ai 4 modi.

**Trappole già pagate**
- **La stessa proprietà va allineata due volte, sul main e sull'istanza.** È successo tre volte
  nella sola schermata `banner`. *Se una scrittura sul main non muove la pagina, il nodo che
  comanda è l'istanza.*
- **Un cappio `FILL` dentro `HUG` congela l'altezza e assorbe le scritture in silenzio.**
- **Un alias su una property VARIANTE rende dipendente dal modo il valore di tutte le altre
  property di quell'istanza** — per questo `hero/intro` ha tre bande (`xs | sm | md-lg`) con
  `Size` letterale invece di un carrier solo.
- **Gli override su istanze annidate sopravvivono al cambio di variante perché Figma li ritrova
  per NOME**: se si sposta un nodo di profondità, l'override si perde. `photo` è stato
  normalizzato a `col-picture > pic-holder > picture > photo` proprio per questo — non rompere
  quel percorso.
- **Clonare una variante che contiene uno SLOT produce un FRAME**, in silenzio.

---

### 2.3 Lo SLOT del nastro delle slide

**Cosa si vuole** (direttiva utente): il contenitore che «fa scorrere» le slide — quelle non
correnti nascoste — deve essere uno **SLOT**, come il contenitore delle pillole.

**Cosa è successo al primo tentativo, e va risolto:** lo slot **non si ridimensionava con
l'istanza**, e il `container` perdeva i **1164 centrati**. Il tentativo è stato annullato
copiando i valori dalla variante `md` rimasta intatta.

**Da sapere prima di riprovare**
- `createSlot()` è un metodo del **COMPONENT**, non del global `figma`; nasce **senza
  auto-layout e con un fill BIANCO** (invisibile su board bianca).
- `findOne(n => n.type === 'SLOT')` trova il **primo** slot dell'albero, che dentro una variante
  può essere `Items` del breadcrumb: lo slot si prende dal suo **genitore**.
- Il container dell'hero a xs era `V:FILL` dentro una radice `V:HUG`: in quella coppia padding e
  gap arrivano all'istanza **senza muovere un pixel**.

**Cancello**: 1164 centrati a lg, altezze `banner` invariate, e le slide non correnti nascoste
in tutte e cinque le pagine che condividono l'hero.

---

### 2.4 Caricare i 97 asset del kit — page **Asset** *(indipendente, delegabile)*

Elenco pronto in **`scratchpad/kit-asset-foto.json`** (103 voci con nome, misure native,
percorso). La regola del 09/08 — *dove c'è il `@2x`, il `@1x` si toglie* — ne toglie **6**:
`Accesso@1x`, `cards-detailed-bg-01a`, `cards-detailed-bg-01b`, `mosaic-tab-01`,
`pills-description-01`, e `bg-sidebar-profilo` (già tolto dalla page). **103 → 97.**

> ⚠ **`profilo-menu` NON è una coppia.** Il suo «`@2x`» misura **74×52** contro i **592×416**
> del file base: rapporto 0,12. Il suffisso mente. Una regola scritta sui **nomi** avrebbe
> cancellato l'asset buono e tenuto la miniatura.

Restano da caricare, a lotti per cartella: `publisher/img/prodotto/generic` (47),
`postepay` (8), `bancoposta` · `pacchi` · `area/profilo` (4 ×3), `area/myposte` · `area/cerca` ·
`postemobile` (3 ×3), `area/login` (2), più **`bg-sostenibilita.webp`** da `core/img/bg`.

**Da sapere**
- `bg-sostenibilita.webp` va inviato col **content-type esplicito**: `curl -F` indovina
  dall'estensione e su `.webp` manda `application/octet-stream`, che il server rifiuta.
- **Figma deduplica le immagini per contenuto**: ricaricare restituisce lo **stesso
  `imageHash`**, quindi il caricamento è **idempotente** e non rompe i legami esistenti.
- `upload_assets` multipart con campo `file` usa il **nome del file** come nome del layer.
- Dove più formati portano lo stesso nome si prende il **`.webp`**, che è quello che il kit serve.
- Fuori perimetro per la regola 4: `core/img/iconset` (308), `core/img/ico` (88),
  `core/img/loghi` (25) — icone e marchi, vengono dalla library esterna.

**Cancello**: ordinati per cartella e nome, ciascuno con misure native in didascalia; sezione
riportata a margine **80** su quattro lati; nessun hash duplicato fra i blocchi.

---

### 2.5 I segnaposto nelle altre 28 famiglie *(indipendente, delegabile — ma con precondizione)*

La regola è stabilita e provata su `hero-homepage`: **il componente porta un segnaposto,
l'immagine editoriale è contenuto di pagina**. Censimento delle 29 famiglie in
`ASSET-GRAFICI.md`.

> ✅ **La precondizione è stata eseguita il 09/08**: copertura misurata su tutte e 50 le pagine,
> **620 nodi bersaglio, 596 scritti, 0 mancanti**. Risultato in
> **[`scratchpad/segnaposto-copertura.md`](scratchpad/segnaposto-copertura.md)** —
> **13 famiglie verdi (30 riempimenti)**, **4 bloccate (37)**, `hero-homepage` già chiusa.

**Convertibili ora**, con la copertura al 100 %: `.building-blocks/media/picture/image` (3
riempimenti), `banner-campaign` (6), `Card/reactive/default` (3), `Card/comparison/default` (1),
`.building-blocks/media/detailed/image/vertical` (3), `.../trendy/background` (3),
`.../trendy/subject` (1), `.../detailed/image/wide` (1), `Footer-MiCo` (3). E senza alcun
fissaggio, perché nessuna pagina le consuma: `Card/call/default` (2, **è già** un segnaposto),
`.building-blocks/tile/content` (1), `OTP-item` (1), `file-upload` (2).

**Bloccate**, 0 % netto: `hero/intro` (22), `.atom/pill-showcase/image` (12),
`box-message/rack/custom` (2), `Card/picture/stretch` (1). Non si convertono: prima va messa la
foto **dentro uno SLOT**, così diventa contenuto autorato e il segnaposto nel main non la tocca.

- **Il censimento «29 famiglie / 157 riempimenti» era gonfio**: il vero è **18 e 71**. Contava i
  nodi delle istanze annidate attribuendoli alla card che le ospita. **Il lavoro sta sui building
  block, non sulle card** — undici famiglie di card non hanno riempimenti propri e prendono il
  segnaposto per propagazione.
- **La causa dello 0 % resta aperta.** Scartate due ipotesi: non è l'identità del valore (sette
  nodi campionati, tutti identici al main, cinque hanno registrato lo stesso) e non è l'alias su
  property variante.
- Il segnaposto va fatto **con un grigio per ruolo** (soggetto vs sfondo) e con l'**area focus
  disegnata dentro** — direttiva utente: *«per le immagini che hanno un'area focus o di ritaglio,
  la metterei nel placeholder»*, *«sarà molto utile poi per testare le immagini vere»*.
- I «layer» vanno **differenziati** (v. `card trendy`) e le **istanze di esempio vanno lasciate**
  con l'immagine vera: la specifica sta nel componente, la foto nella pagina.
- La specifica di consegna va scritta nella **descrizione del main**, e va presa da
  `ASSET-GRAFICI.md`, **non dal DOM** (direttiva utente).

---

### 2.6 I due residui dichiarati di `banner`

1. **`bg-pattern-abstract-04`**: Figma lo dipinge **940×470** (che è la misura di
   `.picture-pattern`, e `ASSET-GRAFICI.md` lo dà per **commentato via**) mentre nel kit
   l'`<img>` rende **0×0**. O il modello è sbagliato, o l'ancora è sbagliata: va deciso
   guardando quale dei due elementi Figma sta modellando.
2. **Colonna di testo a xs**: Figma 260 contro kit 274. Invisibile all'altezza perché la colonna
   è fissa a **310** (`Component:abstract/hero/text-column-height`), quindi non compare in
   nessun delta — ma è un contenuto più corto di 14px.

---

### 2.7 Backlog più largo, per quando i primi sei sono chiusi

Sono tutte voci **aperte con la prova già raccolta**; l'ordine è per raggio d'azione.

| voce | dove | nota |
|---|---|---|
| **I dieci difetti a raggio più largo** | `GATE-VISIVO.md` §3 | nomi di componente usati come etichetta utente (≥9 pagine), CTA «Acquista online» (≥8), blocco prezzo segnaposto (≥6), `/` spurio nel breadcrumb (≥7), griglie che a xs non si impilano (≥6), note di sviluppo **stampate nella pagina** |
| **I blocchi assenti** | `GATE-VISIVO.md` §4 | `menu` senza pannello flyout, `bacheca-messaggio`, … |
| **Sette pagine sbagliano di 1 immagine a xs** | `GATE-VISIVO.md` §2 | `menu`, `a06`, `b01`–`b05`. **È una firma, non sette casi.** Se la causa è la sagoma vettoriale di Concept A a xs, l'invariante ha un'eccezione da **scrivere**; se non è quella, sono sette difetti. **Non deciso** |
| **`link/default` è 28 dove il kit rende 24** | famiglia link | padding 2+2 contro `padding:0`; legato a variabili, consumatori in tutto il file |
| **Rename Code Connect** | 168 template | **19 puntano a set fantasma**; 9 dei 19 li decide la conversione Pagine → frame (`PIANO.md` cap. 5) |
| **Bottoni `on-*`** | Containment | 10 istanze `on-dark` vive |
| **Page `.backup`** | — | l'utente l'ha **dichiarata inesistente**. 27 main ci risiedono, **nessuno con un consumatore fuori**. Non è un argomento per tenere in vita niente |
| **Buchi di library da segnalare** (non da disegnare) | library `wh4cIS4loTocyflgpCl1ce` | icona **pausa piena** (la library ha solo `dettaglio/057a-pause-m`, contornata); `business-account.svg` di `login.shtml`; logo «Crescere sostenibili» del footer. Tutti e tre resi con **segnaposto dichiarato nel nome** |
| **Domande verso chi possiede il documento asset** | `ASSET-GRAFICI.md` §finale | 5 voci, fra cui la focus area a `X 204` su un asset largo 160 |

---

## 3. Routine PR #22 — attiva, va portata avanti

Check-in **orario** via `send_later`, già armato (prossimo: 10:35Z).

- Ricontrollare stato, CI e mergeability. **Se nulla è cambiato: ri-armare in silenzio**, senza
  scrivere all'utente né commentare sulla PR.
- Fermarsi a **merge/close**.
- **Se la PR #21** (ramo `claude/riprendi-ipl654`) risulta merged → fare il merge di `main` dentro
  il ramo. `merge-tree` già verificato pulito: unico file in comune `CLAUDE.md`, sezioni che non
  si toccano.
- Scorciatoia: `list_pull_requests sort=updated`. Riferimenti: **#22 head `811110a`** (updated
  09/08 09:33:53), **#21 head `dc0651e`** (updated 08/08 23:09:40). *`updated_at` mosso ma head
  invariato = attività esterna, da guardare; head cambiato = miei push.*
- Nota già data all'utente, **non ripeterla**: #21 conclude «riconciliazione: 0 frame mossi»
  perché la mia era già passata, e la sua voce aperta n.2 «ombra senza pianoro» è quella chiusa
  col `clipsContent`.
- **Operativo**: i server MCP github e Figma si disconnettono spesso fra un check-in e l'altro —
  basta una `ToolSearch` (es. `+list_pull_requests`) per farli riconnettere.

---

## 4. Strumenti — cosa esiste già, da non riscrivere

| strumento | cosa fa |
|---|---|
| `tools/ssi_inline.py` | risolve gli include SSI del kit in un HTML servibile |
| `tools/gate/scatta_pagine.mjs` | rende le 50 pagine del kit a 414·768·1024·1334, scala 1, pagina intera. **`--fermo`** rende lo scatto deterministico (animazioni spente, carosello fissato sulla slide 0 **e verificato**). Gli scatti stanno in `scratchpad/kit-render/` (gitignored) e **non si rifanno**: lo script salta i presenti se non gli passi `--rifai` |
| `tools/gate/affianca.py` | affiancamento kit⇄Figma e taglio in riquadri leggibili |
| `tools/gate/blocchi.py` | diff a **blocchi 8×8** fra due PNG alla stessa scala. A blocchi e non al pixel perché i due rasterizzatori antialiasano il testo diversamente |
| `tools/gate/misura_forma.mjs` | le due guardie di forma (numero di `<img>`, numero di blocchi `main > .content`) |
| `tools/gate/scatti.mjs` · `riflusso.mjs` · `sonda_asse.mjs` | assi responsive: proprietà+scatola dell'elemento ancorato, impaginazione dei discendenti, smentita a mano di una riga di rapporto |
| `tools/gate/dump_geometria.js` + `unisci_geometria.mjs` | dump della geometria Figma con **taglio interlacciato** (`PARTE = [quale, quante]`); l'unione si **rifiuta** se manca una parte |
| `scratchpad/riconciliazione/hero-kit.mjs` | sonda dell'hero col carosello fissato |

**Protocollo di misura del kit, da non re-inventare**: `loading = eager` via `addInitScript`
**prima del parse**, **niente scroll**, carosello fissato con `slickPause` + `slickGoTo(0,true)`
e **verificato**. Chromium in `/opt/pw-browsers`, `playwright-core` da npm (è in
`package.json` — ci è voluto un container fresco per accorgersi che mancava).

---

## 5. Cinque errori che costerebbero di nuovo caro

Non sono aneddoti: ciascuno ha prodotto una diagnosi sbagliata già scritta e poi ritirata.

1. **Un delta di altezza è un alibi, non un'accusa.** È la somma di tutti i difetti della
   pagina, quindi non ne nomina nessuno. Serve a decidere **dove** misurare. Il verdetto lo dà
   lo screenshot affiancato a scala 1.
2. **Due misure che concordano non si validano a vicenda se condividono la sonda** — né se
   condividono il **protocollo**. Il footer di ogni pagina è stato misurato 25px corto per giorni,
   e su quel numero erano state costruite due diagnosi «indipendenti».
3. **Una verifica che confronta la quantità che il metodo conserva non può fallire, quindi non è
   una verifica.** Controllare `n[prop] === atteso` dopo un legame a un token che vale lo stesso
   numero torna identico col legame e col no-op: 2.072 nodi ri-legati per questo.
4. **Prima di dimensionare un lavoro sul numero di consumatori, chiedi di CHI sono** — e con un
   metodo che veda i ghost: `ComponentNode.instances` li vede, `findAllWithCriteria` no, e la
   differenza fra i due conteggi è essa stessa un dato. «191 istanze da migrare» erano 1.
5. **Uno scarto misurato batte uno scarto visto.** Delle cinque differenze elencate guardando due
   PNG ridotti, **tre non esistevano**.

E una di forma, la più recente: **i nomi delle page cambiano sotto le mani** (`Overlays` →
`Overlay`, `Assets e utilities` → `Asset`). Uno script che le cerca per nome muore con
`cannot read property 'loadAsync' of undefined`, cioè **senza dire quale nome mancava**: le
guardie devono restituire l'elenco di ciò che hanno saltato.
