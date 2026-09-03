# `home` — cancello visivo (26/08)

`home` era **chiusa sui numeri** (Σ 0,06) e in `RIAPERTE_VISIVO`: questo giro esegue il
confronto affiancato alle quattro bande. Diff a blocchi 8×8
**16,54 / 12,17 / 8,52 / 7,12 % → 16,16 / 12,14 / 8,49 / 6,82 %**, e il **checksum delle 200
altezze è rimasto 555.652,88 alla cifra** per tutto il giro: nessuna delle correzioni sotto
muove un pixel, ed è il motivo per cui erano sopravvissute a ogni cancello numerico.

## Passo 0 — nessun commento

Nessun pin aperto è ancorato dentro i quattro frame di `home`, e nessuno sta sul Container
della sezione Homepage. Verificato risalendo la catena dei 38 nodi pinnati.

## Guardie di forma

Il kit passa **50 pagine su 50** (`misura_forma.mjs`): nessuna pagina varia il numero di
blocchi `main > .content` o di immagini fra le bande. È questo che rende ogni varianza in
Figma un difetto per costruzione.

## 1. Le illustrazioni del carosello servizi (16 nodi)

Il kit riusa **quattro** asset ciclicamente sulle otto voci — `ico-generic-sim`,
`-risparmio`, `-document`, `-ppay` — e in Figma erano tutte **equivalenti di libreria
dichiarate** nel nome (`ico-generic-risparmio → Rendimenti (equivalente di libreria)`).

La regola del 16/08 era stata seguita; la **cascata degli asset del 19/08 la supera**, e per
due dei quattro l'asset vero era **già nella page `Asset`**: `ico-generic-risparmio` (80×80,
creato da §11 il 21/08 per `brand`) e `ico-generic-document` (64×64). Su `home` nessuno li
aveva montati.

Scambiati **16 nodi** (2 a xs, 4 a sm, 5 a md, 5 a lg), tutti a 80×80 come dà il kit
(`background-size: 80px` di `.keybtn-large`).

> **La cascata era già stata percorsa per un'altra pagina, e nessuno l'aveva riportata qui.**
> §11 ha creato l'asset per i `.keybtn` di `brand`; `home` usa gli stessi quattro file del
> kit nello stesso carosello, e continuava a montare l'equivalente. *Un asset aggiunto alla
> page `Asset` chiude il buco solo per i consumatori che qualcuno va a ricablare.*

⚠ **Restano `ico-generic-sim` e `ico-generic-ppay`**, che nella page `Asset` non ci sono: per
loro vale ancora l'equivalente, e la resa combacia bene. Terzo gradino della cascata, da fare.

## 2. La pista del carosello non aveva il padding del kit (3 bande)

`.slick-list` del carosello servizi ha **`padding: 0 8`** da sm in su e **0 a xs** (misurato a
414/768/1024/1334). In Figma era 0 ovunque, quindi tutte le voci partivano 8px più a sinistra:
prima voce a **12 / 30 / 85** contro i **20 / 38 / 93** del kit. Il campionamento delle colonne
d'inchiostro sulle otto icone dava uno scarto **costante di −7/−8**, che è la firma di uno
spostamento e non di un contenuto diverso.

Dopo: 20 / 38 / 93, il kit al pixel. Le **larghezze** delle voci erano già giuste
(119 · 122 · 119 · 144).

## 3. Le card trendy scure: un pin `Theme = light` che scavalcava il contenitore

Nel kit `home` ha tre card trendy e **due sono `mode-dark`** (`cards-trendy-01` e `-03`;
`-02` è `mode-stretch` e basta). Su fondo scuro `.btn-default` prende la regola
`.mode-dark .btn-default` (`core.css:10069-10086`) e il testo è **bianco**; in Figma la CTA
rendeva **`#1A1C1E`**.

Due difetti sovrapposti:
1. le card `mode-dark` non avevano il pin **`Theme = dark`**;
2. il bottone dentro (`button/text/on-concept`) aveva un pin **`Theme = light` proprio**, che
   scavalcava il tema del contenitore anche dopo la correzione (1).

Corretti tutti e due: pin `dark` sulle due card scure, pin `light` **tolto** dai bottoni
dentro. Ora le CTA sono `[255,255,255]` sulle quattro bande. La card non scura è stata
saltata dalla guardia e resta nera, com'è nel kit.

> **La prima card rendeva già bianco, ma per un'altra strada**: il suo TEXT era legato a
> `color/text/inverted` (bianco fisso) invece che a `Theme/text`. Due card gemelle con due
> soluzioni diverse per lo stesso problema — l'incoerenza fra fratelli, che qui ha nominato il
> difetto senza bisogno del kit.

> ⚠ **E una sonda mia sbagliava il nome del modo.** Leggevo `coll.modes.find(m => m.id === v)`
> dove la chiave è **`modeId`**: il risultato era `undefined`, e per due giri ho creduto che il
> pin puntasse a una collection non locale — il difetto dei 17 componenti in backlog dal
> 01/08. Era un banale pin `light` sulla collection viva. *Un campo letto col nome sbagliato
> non dà errore: dà `undefined`, che si legge come «non trovato» e manda a cercare una causa
> più esotica di quella vera.*

## ⚠ Aperto, con la misura: la terza riga del paragrafo è ritagliata

Le quattro `cards-picture-stretch-02` a xs mostrano **due righe** dove il kit ne dà **tre**
(`<p class="line-clamp line-clamp-2 line-clamp-xs-3">`). Misurato in Figma: il TEXT è alto
**72** e porta `maxHeight: 72` — cioè **il clamp è modellato giusto** — ma il suo contenitore
`p` è alto **50** con `clipsContent: true` e `layoutSizingVertical: FILL`, quindi la terza riga
viene tagliata (`absoluteRenderBounds` 44).

Il contenitore prende 50 perché è `FILL` in un `wrap` che hugga: va portato a `HUG`, o il wrap
deve dargli 72. **Non l'ho fatto** perché la card cresce di 22 e `home` è a Σ 0,06: serve prima
la misura kit-side della card, che questa sonda non ha ottenuto —
`document.querySelector('.panel-cards-picture')` prende la **prima** card della pagina, che a
md e lg è dentro un carosello non renderizzato (h=0). *Terza volta in questa sessione che un
selettore generico misura l'oggetto sbagliato: va scopato al blocco.*

## Perché `home` resta ⬜

Il cancello è stato **eseguito** e ha prodotto tre correzioni verificate, ma lascia un difetto
**aperto e nominato** (la terza riga ritagliata, 4 card × 4 bande). Marcarla chiusa direbbe una
cosa falsa: si chiude quando quel residuo è misurato e risolto.

Il diff resta alto a xs (**16,16 %**) per la ragione già scritta il 19/08: `home` ha **18
riempimenti immagine**, quasi tutti segnaposto dichiarati, e ognuno accende la propria area
intera. *La percentuale dice dove guardare, non quanto sei lontano.*

---

# Secondo giro (26/08) — `home` chiusa: quattro difetti, checksum invariato

Diff a blocchi 8×8 **16,16 / 12,14 / 8,49 / 6,82 % → 13,19 / 10,97 / 8,45 / 6,57 %**, con le
**200 altezze ferme a 555.652,8827 alla cifra** dopo ognuna delle quattro correzioni. Σ resta
**0,06** (residuo di float, +0,0439 / +0,0073 / +0,0049 / 0).

## 1. Il clamp: da `maxHeight` emulato a `maxLines` nativo

Misura kit-side (`.equalize-group-2 .panel-cards-picture .cards-content p`, 4 larghezze):

| banda | corpo | `p` | `max-height` | righe rese |
|---|---|---|---|---|
| xs 414 | 16/24 | 72 | 72 | **3** |
| sm 768 | 16/24 | 48 | 48 | 2 |
| md 1024 | 16/24 | 48 | 48 | 2 |
| lg 1334 | **18/26** | **52** | **54** | 2 |

A lg il kit scrive due regole `#homepage`-scopate (`core.css:14433` e `:14443`, dentro
`@media (min-width:1200px)`): corpo `1.125rem/1.625rem` e `.line-clamp-2 { max-height: 3.375rem }`.
In Figma i due token c'erano già nella forma canonica del `pop` — `Responsive` con l'alias a
`Typography Variant` **solo nella colonna `lg`** — quindi il TEXT risolveva 18/26 correttamente.
Sbagliato era il clamp: `maxHeight: 48` con interlinea 26 lascia entrare **una riga sola**
(48 < 52), e infatti l'inchiostro misurava 17,59.

Portati tutti e otto i `picture/stretch` da `maxHeight` a **`maxLines`** (3 a xs, 2 altrove).
Dopo, su `home`: TEXT 72 / 48 / 48 / **52** e inchiostro 63,45 / 39,45 / 39,64 / **43,39** —
il kit al pixel. Le card sono `FIXED`, quindi zero altezze mosse.

> **Prima di progettare un'emulazione, cerca la proprietà che nomina la cosa.** `.line-clamp-2`
> vuol dire «due righe»: il kit lo emula con `max-height` perché il CSS lì non ha di meglio,
> Figma ha `maxLines`. Il modello a `maxHeight` è corretto solo finché l'interlinea non cambia
> — e a lg cambia. La prova che il file lo sapeva già: il TEXT `title` accanto, nella stessa
> card, usa `maxLines: 2`. *L'incoerenza fra fratelli era dentro lo stesso componente.*

## 2. L'immagine mosaic a xs è STIRATA, e `FILL` non sa stirare

`.mosaic-content .panel-cards-picture .picture-wrap picture img { height: 228px }` sotto 767
(`core.css:13315`), `195px` fra 768 e 991 (`:13903`); il `.picture-wrap` è **185** a entrambe.
L'`<img>` è 743×195 di natura, quindi a xs il kit la rende **743×228** con `object-fit: fill`,
cioè **distorta del 17 %**, centrata (x = −212) e ritagliata a 185.

Figma la rendeva con `scaleMode: FILL` su un frame 319×195: orizzontale giusto (la fetta
centrale a 1:1), verticale sbagliato. `FILL` conserva il rapporto e non può stirare; l'unico
carrier è **`CROP` con un `imageTransform`**, che mappa una fetta dell'immagine sull'intero
frame e quindi *può* essere anisotropo:

    imageTransform = [[w, 0, x], [0, h, y]]      // rettangolo di crop in coordinate normalizzate
    w = 319/743 = 0,429341     x = 212/743 = 0,285330
    h = 195/228 = 0,855263     y = 0

Applicato alle varianti `breakpoint=xs` di `picture/mosaic` e `picture/mosaic-stretch`. La
regione del diff passa da «nessuno scostamento la abbassa, 17,24» a **3,26 a dx0/dy0**, cioè
rumore di rasterizzazione.

> **Il valore giusto e il carrier giusto sono due domande diverse — e qui il valore c'era già.**
> Il nodo portava `imageTransform: [[1,0,0],[0,0.8552631735801697,0]]`, e 0,8552631 **è**
> 195/228: qualcuno aveva misurato lo stiramento e scritto la componente verticale. Ma con
> `scaleMode: FILL` l'`imageTransform` è **ignorato**, quindi la misura giusta stava lì inerte,
> e il nome del nodo lo dichiarava pure («reso 743×228 (object-fit: fill a xs)»). *Una diagnosi
> completa parcheggiata sul carrier sbagliato è indistinguibile da un difetto mai visto.*

## 3. Il `ms-2` del media object: 8px che nessun censimento dei valori trova

L'`h2` «Cliente Business??» partiva a **136** dove il kit la mette a **144**. Non era il gap del
media object (Figma 91 + 16 = 136, e il kit dà `.media-object` 91 + `.media-left` `padding-right`
16 = body a 136: identici): dentro `.media-body` il kit ha un **`<div class="ms-2">`** che avvolge
titolo e testo (`pills-light-media-object-01.html:31`), cioè `margin-left: 8`.

E il `media-body` era `HUG` a **227** a tutte e quattro le bande, dove il kit lo dà fluido
(249 / 273,83 / 245,66 / 329). Portato a `FILL` coi figli `FILL` e `paddingLeft` legato a
**`utility/spacing/2`**: 249 / 273,83 / **245,50** / 329 — delta 0, salvo −0,16 a md (il float
della griglia). Titolo e testo a 241 / 265,83 / 237,50 / 321.

`ms-2` compare in **un include solo** su quattro che usano `.media-body`, quindi il carrier è
l'**override d'istanza**, non la main.

## 4. `cards-picture-01b` dipingeva un'altra fotografia

Il secondo riquadro del carosello «In primo piano» a sm mostrava due persone a braccia aperte
dove il kit ha un primo piano. Prova, non impressione: **ricerca a finestra scorrevole** del
riquadro reso dentro il file `generic/cards-picture-01b.jpg` — il kit combacia a `(200,2)` con
diff **3,70** (e (743−346)/2 = 198,5), il render Figma non combacia in nessuna posizione (**37,19**
il migliore). Cercata su tutti i 279 asset del kit: nessun file scende sotto 35.

La **cascata degli asset** si è chiusa al secondo gradino — la page `Asset` ha la scheda
`cards-picture-01b` con l'hash giusto (`b1d6971381…`), diverso da quello che le due varianti
usavano (`6e6bd06608…`). Dopo lo scambio: figma **9,95** contro il kit **9,92** sullo stesso
ritaglio. sm da 12,05 a **10,97 %**.

> **Un asset vero ma di un'altra cosa passa ogni censimento sui legami** — il nodo si chiama
> `cards-picture-01b`, porta la scatola 743×195 e la focus area di `ASSET-GRAFICI.md`, e il fill
> è un'immagine pubblicata. A sbagliare è solo *quale* immagine, e lo dice il confronto col file.

## Che cosa resta acceso, e perché non è un difetto

- **xs, regione y 3696..4215 (2469 blocchi su 5629, il 44 % del diff)**: la fotografia blu di
  «Poste Delivery Web». Lo scostamento minimo è a **dx0 dy0 con diff 8,92** — allineata al
  pixel: è rumore di rasterizzazione su una foto grande. Al netto di quella regione, xs sta al
  **7,4 %**.
- **il marchio «Crescere sostenibili» del footer** (114 + 60 blocchi): rettangolo grigio
  **deliberato** (decisione utente del 26/08), non un buco.
- **sm, il paragrafo delle card `picture/stretch`** (608 + 398 blocchi): il kit manda «esigenze?»
  a capo e lo taglia col `...` di `.line-clamp:before`, Figma lo tiene su due righe. Misurato:
  la stringa `affidabile per gestire le tue esigenze?` è larga **283,03** in Chromium contro una
  scatola di **283** (298 − 15 di `padding-right`). **Tre centesimi di pixel** decidono l'andata a
  capo. Figma la misura appena più stretta e la fa entrare. Residuo dichiarato: l'unico modo di
  riprodurlo sarebbe restringere la scatola di 1px, cioè falsificare un'ancora
  (`.line-clamp { padding-right: 15px }`) per un difetto che non muove un pixel di altezza.

Allineamento e alignment del TEXT sono già quelli del kit (`JUSTIFIED`, larghezza 283, `maxLines: 2`,
`textTruncation: ENDING`): non c'era niente da correggere, e verificarlo è servito a non
correggere niente.

## Il dump che ha inventato sette movimenti

Al giro di verifica finale `dump_altezze.js` ha riportato **+1.725,4** sul totale, con sette
bande mosse su **tre schermate chiuse** — `brand` +249 a sm e +47,55 a lg,
`serv-online-pagamenti` +214,65 a md, `serv-online-spedizioni` +849 a sm — e `ok: true`,
`stantie: []`, `sbordi: []`.

Nessuna delle tre si era mossa. La camminata che scioglie la geometria stantia toccava
`absoluteBoundingBox` sui **primi tre figli** di ognuno dei **primi sessanta** nodi: un
campione. Su un albero ricalcolato solo in parte, `absoluteBoundingBox` del frame somma
sottoalberi freschi e sottoalberi stantii — e il numero che esce non è né il vecchio né il
nuovo, è **un fotogramma**. Rimisurate con la camminata completa (~1050 nodi a frame), tutte e
sette sono tornate al valore di prima e il checksum a **555.652,8827**.

La prova indipendente che non erano mie: `serv-online-pagamenti` e `serv-online-spedizioni`
non contengono **nessuna** istanza dei tre set toccati in questa sessione — censimento sui loro
frame, `{}`.

Rimedio in codice: `dump_altezze.js` cammina ora **fino alle foglie** e si spezza col **taglio
interlacciato** (`PARTE`/`PARTI`, quattro corse da 50 righe), che `unisci_altezze.py` già sapeva
ricucire — il file esisteva e descriveva un dump che non era mai stato scritto. Le guardie sulla
copertura e sui duplicati sono passate lì, dove hanno senso: col taglio interlacciato le quattro
bande di una schermata finiscono in parti diverse.

> **Una guardia che confronta `n.height` con `absoluteBoundingBox` non può vedere questo
> difetto: è il campione stesso a rendere l'abb fresco e `n.height` stantio.** Le due quantità
> divergono *per costruzione* dopo la camminata parziale, quindi la guardia tace proprio quando
> il numero è peggiore.

## 27/08 — `home` riaperta: tre bande richiuse correggendo il SET, lg resta a +40

L'utente ha lavorato su `home` (*«ho toccato anch'io un po' la home»*) e ha chiesto di
sistemare quel che non era venuto bene. Il dump dava **−20 / −20 / +32** su sm/md/lg.

### Il difetto era nel set, non nelle istanze (e l'utente l'aveva previsto)

Censite tutte e otto le varianti di **`picture/stretch`** (`417:4584`):

| gruppo | difetto | effetto |
|---|---|---|
| 4 varianti `stacked` | immagine `FIXED 185` con dentro un figlio da **195** | ritaglia 10px |
| 3 `stretch` su 4 (`xs` no) | `wrap` esterno `FILL` invece di `HUG` | ritaglia il contenuto |

Il kit: `.picture-wrap` è **195** a sm/md (card 383) e **190** a lg con `.panel-wrap` 190
(card 192). Corretto sul set — immagine `HUG` sulle `stacked`, `wrap` `HUG` sulle `stretch` —
**home xs/sm/md tornano esatte** (6702,84 · 5236,54 · 5569,69 contro il kit
6702,80 · 5236,53 · 5569,69) e `brand` e `index · MyPoste`, gli altri due consumatori, **non
si muovono di un pixel**.

> **L'incoerenza fra fratelli dentro il set nomina il difetto senza il kit**: `xs/stretch`
> aveva il `wrap` in `HUG` e le altre tre `stretch` in `FILL`; il kit dice poi quale dei due
> è giusto.

### E il `p` che ritagliava, con la stessa firma di sempre

Su `xs/stretch` il contenitore `p` era **`FILL` dentro un `wrap` `HUG`**: riceveva 50 mentre
il TEXT (con `maxLines: 3`, il modello giusto) ne chiedeva 72, e **ritagliava**. Portato a
`HUG` — a xs `doEqualize` è **spenta**, quindi l'altezza *è* il contenuto e l'assorbimento non
serve. Su `brand` le card sono passate da 204 a **234**, il kit.

> **Su `home` lo stesso difetto era invisibile perché la card era `FIXED 234`, cioè congelata
> al valore giusto** — l'alibi già documentato tre volte in questo progetto. Tolto il
> congelamento, la card resta 234 e la pagina non si muove: è così che si verifica che il
> modello, e non il numero, è tornato onesto.

### ⚠ Aperto: `home lg` +40, ed è il blocco mosaic

Causa **misurata e localizzata** in `content-main (In primo piano)`. Il kit dà la riga a
**432**:

| | kit | Figma |
|---|---|---|
| card colonna mosaic | **408** (216 di picture + 190 di panel + 2 di bordo) | 448 |
| card colonna stretch (×2) | **204** con gap 24 → colonna 432 | 212 → colonna 448 |
| riga: spazio sopra | `margin-top: 24` | `paddingTop: 32` |
| riga: spazio sotto | il `margin-bottom: -24` della `.row-fix` **cancella** il margine dell'ultima card | `paddingBottom: 24` sulle colonne |

È un giro sul set **`picture/mosaic`** / `picture/mosaic-stretch`, non su `home`: va misurato
il set contro il kit come si è fatto per `picture/stretch`.
