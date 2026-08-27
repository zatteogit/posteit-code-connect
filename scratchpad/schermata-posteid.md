# Schermata `posteid`

## 23/08 — base corretta e fase 0 Figma

La schermata resta la prima aperta della classifica per grappolo, ma il vecchio
Σ **2348** era calcolato su una pagina kit diversa dall'originale: il renderer
SSI scrive il documento assemblato nella root del kit e il link relativo
`css/posteid.css` veniva quindi richiesto come `/css/posteid.css` (**404**).
`tools/ssi_inline.py` ora inserisce un `<base>` che conserva la directory URL
della pagina sorgente. La scansione delle 50 pagine trova un solo asset di
pagina relativo: proprio questo foglio di stile.

### Misura fresca

Protocollo: `scatta_pagine.mjs --solo-misure --rifai --fermo`, viewport
414 · 768 · 1024 · 1334.

| banda | kit corretto | Figma | Δ Figma−kit |
|---|---:|---:|---:|
| xs | 1811,4531 | 1139 | −672,4531 |
| sm | 1484,8594 | 879 | −605,8594 |
| md | 1125,8594 | 781 | −344,8594 |
| lg | 1121,8594 | 801 | −320,8594 |

Nuovo totale: **Σ 1944,0313**. La priorità non cambia.

La corsa completa sulle 50 pagine e quattro bande ha prodotto **200 render,
zero errori e zero mosse ulteriori** nel TSV: la sola variazione della base è
quindi `posteid`.

Il CSS ripristinato rende `.spid-logo` assoluto a desktop e nascosto fino a
991 px. L'header chiuso dell'accordion passa così dai 195 px della cattura
sbagliata a **102 · 102 · 86 · 86**. Le tre parti di `main` misurano:

| blocco | xs | sm | md | lg |
|---|---:|---:|---:|---:|
| fascia PosteID | 64,27 | 64,27 | 64,27 | 64,27 |
| abstract | 154 | 158 | 168 | 188 |
| `#content-main` | 1276,19 | 1021,59 | 652,59 | 628,59 |

## Commento aperto

Il commento Figma pertinente è «**da rivedere tutta**», ancorato alla
`col-xs-6 py-2`. È coerente con il cancello visivo: non è una rifinitura locale.
I quattro frame contengono solo `layout/page-shell`; il corpo usa due
`Card/simple/default` segnaposto, omette i due messaggi di stato e omette del
tutto l'header «Le tue credenziali SPID».

Frame su `Pagine di esempio`:

| banda | node id | dimensione corrente |
|---|---|---:|
| xs | `12704:165016` | 414 × 1139 |
| sm | `12704:164990` | 768 × 879 |
| md | `12704:164964` | 1024 × 781 |
| lg | `12634:53089` | 1334 × 801 |

## Fase 0 — riuso prima dell'estensione

Censimento read-only delle librerie sottoscritte:

- `Launcher`, variante PosteID, copre il logo 172 × 48;
- `box-message/default/small` copre i quattro stati, ma il testo non è una
  property: gap minimo, esporre `Message` come TEXT senza cambiare i default;
- `.building-blocks/summary/field` espone `label` e `value`;
- `Card/service` ha lo slot `Campi` ed è il pannello vivo più vicino per i dati;
- `Accordion/Default` con presentation `pills` e
  `.building-blocks/accordion/item` copre la riga credenziali;
- `main-pills` è il wrapper responsive vivo più vicino al pattern.

`Card/simple/default` è adatto a titolo/testo/CTA, non alle coppie
label-valore. `Box summary/Default` ha campi precomposti e senza slot, quindi
non va forzato. Non è emersa una famiglia completa `panel-pills-posteid`.

Piano poi eseguito: estensione retrocompatibile TEXT di
`box-message/default/small`, composizione dei due pannelli con componenti vivi
e contenitore auto-layout responsive, poi accordion pills chiuso.

## 23/08 — implementazione completata

### Componenti e proprietà

- `box-message/default/small` (`2230:23164`) espone ora la property TEXT
  `Message#15551:0`; i default delle varianti e il render preesistente sono
  rimasti invariati;
- nuovo set `Card/posteid-data` (`15560:5337`), matrice
  `kind=organization|operator × breakpoint=xs|sm|md|lg`, costruito con
  `box-message/default/small`, `.building-blocks/summary/field`,
  `button/text/default` e l'icona remota `001b-arrow-forward-m`;
- nuovo set `Accordion/posteid-credentials` (`15564:5371`), asse
  `breakpoint=xs|sm|md|lg`, con `.atom/tag`, icona remota e logo SPID remoto;
- il titolo della card operatore usa `heading/medium` (24/36 bold), come
  l'`h2` del kit; quello organizzazione resta `heading/small` (20/30 semibold),
  perché nel markup è un `h2.h3`.

Le otto card misurano, nell'ordine organizzazione/operatore:

| banda | larghezze | altezze |
|---|---:|---:|
| xs | 390 / 390 | 584,6 / 433,6 |
| sm | 720 / 720 | 368,6 / 374,6 |
| md | 538,3281 / 377,6563 | 392,6 / 398,6 |
| lg | 655 / 461 | 368,6 / 374,6 |

L'accordion misura **390×102 · 720×102 · 940×86 · 1140×86**. Tutte le
varianti sono prive di placeholder e riusano componenti o asset remoti della
library.

### Header e fascia PosteID

Il componente condiviso `header` (`2889:15493`) ha tre interruttori BOOLEAN
retrocompatibili, tutti `true` di default:

- `show-menu#15577:0`;
- `show-search#15577:6`;
- `show-assistance#15579:0`.

Le proprietà governano i contenuti, non i frame laterali. Sulle sole quattro
istanze PosteID valgono `false`; il componente `header` resta nella variante
`logged-user=no, area=public`, perché l'utente autenticato del sorgente non è
nell'header giallo ma nella fascia azzurra accanto al logo PosteID.

La fascia azzurra usa il logo remoto esatto `PosteID abilitato a SPID` a
172×48. Il vecchio `link/default` vuoto nella seconda colonna è stato sostituito
da quattro istanze del nuovo componente `PosteID/user-link` (`15959:4455`):
icona remota `dettaglio/080a-person-m`, label TEXT e override d'istanza
«Alfredo Cutolo». Il mapping Code Connect emette il markup reale
`.btn.btn-xs.btn-default.btn-link` di `posteid.shtml:78-89`.

## 25/08 — rifinitura visiva e comportamento lungo

- le 20 istanze `.building-blocks/summary/field` interne alle otto varianti
  `Card/posteid-data` sono ora `FILL` nella rispettiva rack: le email lunghe
  rifluiscono come `overflow-break-word` invece di essere tagliate;
- il testo «Le tue credenziali SPID» è un override sulle quattro istanze pagina,
  non una riscrittura dei master;
- `Accordion/posteid-credentials` usa `HUG` verticale lungo tutta la catena.
  La prova isolata a 390 px porta un titolo di quattro righe a 203 px senza
  clipping; la prova desktop a 940 px porta un titolo di tre righe a 158 px,
  mentre il logo assoluto non interferisce col flusso;
- nuovo asset locale `PosteID/logo-spid` (`15960:4452`) ricavato dal PNG sorgente
  72×35. Il fondino desktop è 130×85, colore `#0047BB`, raggi
  `6 20 20 7`; l'asset è posizionato a 24×24 come la classe `p-4` e il blocco è
  assoluto come `.spid-logo` nel CSS. Il guscio corto resta 86 px.

I due nuovi componenti hanno mapping Code Connect dedicati. Le sole scritture di
testo sono override d'istanza; i master conservano default riusabili.

### Equalizzazione delle due card

Il markup racchiude le card in `row equalize-group equalize-group-1` e
`globalEqualize()` applica `equalizeCycle('.equalize-group', '.panel-cards')`.
La misura nel browser dopo il caricamento dei font ha però individuato una corsa
temporale nel kit: lo script salva `min-height: 369px`, poi il titolo Operatore
rifluisce e la sua card cresce a 374,5938 px. La dichiarazione di equalizzazione
resta quindi inefficace di circa 5,6 px su sm, md e lg; a xs viene disattivata
esplicitamente.

Figma rappresenta l'intento del markup: sulle composizioni sm, md e lg la card
Organizzazione è stata portata all'altezza naturale della card Operatore
(374,6 / 398,6 / 374,6 px). Le varianti master e la banda xs restano invariate.
Su sm, dove le card sono impilate, questo aggiunge 6 px all'altezza della pagina;
su md e lg la riga era già governata dalla card più alta e il fondo non cambia.

### Esito del gate

| banda | kit | Figma | Δ Figma−kit |
|---|---:|---:|---:|
| xs | 1811,4531 | 1811,2 | −0,2531 |
| sm | 1484,8594 | 1490,2 | +5,3406 |
| md | 1125,8594 | 1125,6 | −0,2594 |
| lg | 1121,8594 | 1121,6 | −0,2594 |

Totale **Σ|Δ| = 6,1125**. Il dump completo trova **200/200 frame**, zero
schermate monche e zero sbordamenti. Il confronto a blocchi 8×8, dopo il
centraggio del marchio e lo stile corretto del titolo operatore, è
**8,88 / 7,27 / 7,07 / 6,58 %** prima dell'equalizzazione; la successiva
verifica a scala 1 conferma bordi inferiori uguali e nessun clipping sulle tre
bande corrette. Struttura, contenuti e geometria responsive sono allineati,
salvo lo scostamento intenzionale appena documentato. Resta il placeholder
grigio del marchio «Crescere sostenibili» nel footer: è un residuo condiviso
della library, esplicitamente fuori dalla composizione PosteID, non un difetto
della schermata.

Il thread «**da rivedere tutta**» è coperto dal lavoro, ma resta aperto nel file:
le interfacce Figma disponibili espongono creazione/lettura/eliminazione dei
commenti, non la risoluzione del thread. Va chiuso manualmente nell'interfaccia
Figma senza cancellarlo.

## 27/08 — l'equalizzazione non era una corsa: Σ 6,11 → 0,09

Il giro precedente aveva chiuso la schermata dichiarando **intenzionale** lo scarto di
+5,34 a sm: *«la misura nel browser ha individuato una corsa temporale nel kit … la
dichiarazione di equalizzazione resta inefficace di circa 5,6 px»*, e Figma rappresentava
**l'intento del markup** portando la card Organizzazione all'altezza della card Operatore.

**La premessa era falsa, e il controllo che la smentisce costa una sonda.** Se fosse una
corsa, il risultato dipenderebbe da quando arrivano i font. Non dipende:

| corsa (`scratchpad/sonda-posteid-equalize.mjs`, 768) | carte | documento |
|---|---|---|
| cache **fredda** | 369 / 374,59 | **1484,8594** |
| cache **calda** | 369 / 374,59 | **1484,8594** |
| cache calda, 2ª volta | 369 / 374,59 | **1484,8594** |
| equalizzazione **ri-eseguita** a font pronti | 375 / 375 | 1491,2656 |

Tre corse identiche alla cifra, `document.fonts.status === 'loaded'` in tutte e tre. Quello
che il kit rende è **369 / 374,59**, sempre, e non è un fotogramma: dopo che `doEqualize` ha
scritto il `min-height` nessuno lo ritocca più, quindi è lo stato finale della pagina.

E il valore che Figma portava non era nemmeno quello dell'intento: l'intento — cioè
l'equalizzazione ri-eseguita — dà **375 / 375 → 1491,27**, mentre Figma dava 374,6 / 374,6
→ 1490,2. *Una divergenza dichiarata va confrontata con la cosa che dichiara di
rappresentare: questa non combaciava con nessuna delle due.*

### Che cosa fa `doEqualize`, misurato

`utilita.js:315` prende `Math.max` di `Math.ceil(height)` — quindi se ha scritto **369** al
momento in cui è girato **entrambe** le card erano ≤ 368,59. Le naturali, col `min-height`
tolto:

| banda | naturale org. | naturale oper. | `min-height` scritto | reso |
|---|---:|---:|---:|---|
| xs | 584,59 | 433,59 | — (a xs è **spenta**) | 584,59 / 433,59 |
| sm | 368,59 | 374,59 | **369** = ceil(368,59) | **369 / 374,59** |
| md | 392,59 | 398,59 | **393** = ceil(392,59) | **393 / 398,59** |
| lg | 368,59 | 374,59 | **369** | **369 / 374,59** |

Il titolo Operatore rifluisce **dopo** che l'equalizzazione è girata, la sua card cresce di
5,594 e nessuno ripareggia. Il kit rende due card **disuguali**, per costruzione.

Costa altezza di pagina a **sm sola** perché lì le card sono impilate (369+24+374,59+24);
a md e lg stanno affiancate e la riga vale `max`, quindi alzare la prima non muove nulla —
ed è la ragione per cui il difetto si vedeva a una banda su quattro.

### Correzione

Le due card tornano `HUG` con il **`min-height` che il kit scrive letteralmente** — che è
anche ciò che CLAUDE.md prescrive per `doEqualize` («si riproduce con `minHeight`
sull'elemento, non congelando l'altezza»). A lg è servito togliere anche il `FILL`
verticale della `col-md-7`, che stirava la card all'altezza della riga.

| banda | carte prima | carte dopo | kit |
|---|---|---|---|
| xs | 584,6 / 433,6 (`FIXED`) | 584,6 / 433,6 (`HUG`) | 584,59 / 433,59 |
| sm | 374,6 / 374,6 | **369 / 374,6** | 369 / 374,59 |
| md | 398,6 / 398,6 | **393 / 398,6** | 393 / 398,59 |
| lg | 374,6 / 374,6 | **369 / 374,6** | 369 / 374,59 |

⚠ A xs le due card erano `FIXED` **al valore giusto**: portarle a `HUG` non ha mosso un
pixel (verificato prima/dopo nella stessa chiamata) — ma un `FIXED` al numero giusto è
l'alibi che questo progetto ha già pagato tre volte, e ora il modello è onesto a tutte e
quattro le bande.

> **`minHeight` SI SCRIVE sulle istanze dentro uno SLOT di pagina.** La nota «cannot be
> overridden in an instance: min-size» vale per la struttura interna di un'istanza; qui le
> card sono contenuto autorato nello slot di `layout/page-shell` e la scrittura passa. È la
> conferma, sul campo `min-size`, della regola già misurata il 16/08 per `layoutMode`.

### Il residuo, nominato: la fascia PosteID

Chiuse le card restava **−0,26 identico alle quattro bande**, cioè una causa sola. La
scomposizione per blocco la nomina in una riga:

| blocco | kit | Figma | Δ |
|---|---|---|---|
| fascia PosteID | **64,27** | **64** | **−0,27** |
| `#content-abstract` | 154 · 158 · 168 · 188 | idem | 0 |
| `#content-main` | 1276,19 · 1021,59 · 652,59 · 628,59 | +0,01 | +0,01 |

Il logo `posteID@2x.png` è **342×96**: a 172 di larghezza — la misura che il kit gli dà —
rende **48,2807**, non 48, e la colonna `py-2` fa `8 + 48,28 + 8 = 64,28`. In Figma
l'istanza remota stava alla sua scatola arrotondata 172×48. Portata a **172 × 48,2807**:
*la scatola è quella del kit, non quella dell'asset*.

### Esito

| banda | kit | Figma | Δ |
|---|---:|---:|---:|
| xs | 1811,4531 | 1811,4807 | +0,028 |
| sm | 1484,8594 | 1484,8806 | +0,021 |
| md | 1125,8594 | 1125,8806 | +0,021 |
| lg | 1121,8594 | 1121,8806 | +0,021 |

**Σ|Δ| = 6,11 → 0,09**, il pavimento dei float. Cancello: **200/200 frame**, zero monche,
zero stantie, zero sbordamenti; ognuna delle quattro parti del dump si è mossa **solo** del
delta di `posteid` — nient'altro nel file si è mosso. Checksum 555.594,8827 → **555.590,4052**.

### Cancello visivo

Blocchi 8×8: **12,78 / 8,38 / 8,04 / 7,01 %**. Nessuna differenza di contenuto:

- il **confronto a scorrimento** dà minimi a `dx,dy` fra −3 e +3 su tutte le regioni in
  testa al diff, con residui da antialiasing;
- il titolo dell'hero a lg ha **inchiostro largo 770 in entrambi** (kit x99..869, Figma
  x98..868): stessa stringa, stesso corpo, un pixel di scarto;
- la **firma delle fasce** a sm conferma la correzione con un metodo indipendente
  dall'altezza — fondo della prima card 697 (kit) contro 698 (Figma), stacco a 705 in
  entrambi, fondo della seconda 1096 contro 1097. Prima della correzione la prima card
  finiva ~5,6 più in basso.

Il 12,78 % a xs è densità di testo su una banda stretta, non un difetto: le tre regioni più
accese, guardate a scala 1, hanno contenuto identico — compreso il refuso **del kit**
«Dati dell'**dell'**Organizzazione», che Figma riproduce fedelmente.

⚠ **Passo 0 non eseguito**: `FIGMA_TOKEN` non è nell'ambiente di questa sessione, quindi i
commenti aperti non sono leggibili. Il thread «da rivedere tutta» risulta ancora aperto dal
giro del 23/08 e va chiuso a mano nell'interfaccia.
