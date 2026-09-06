# Residui — la raccolta unica (04/09)

Ogni voce aperta del progetto, in un posto solo. Fino a oggi vivevano sparse fra le code dei
giri in `CLAUDE.md`, la sezione «Aperte» di `HANDOFF.md` e i diari in `scratchpad/`: **25 voci
si dichiaravano aperte in `CLAUDE.md` e sei erano già state chiuse dai giri successivi**, senza
che niente lo dicesse. Questo file è la lista; i diari restano la prova.

**Come si legge.** Ogni voce porta la **misura** (non l'impressione), **dove sta la prova** e
**che cosa serve per chiuderla**. Le priorità:

| | |
|---|---|
| 🔴 | tocca la resa su più schermate, la misura c'è, si può eseguire |
| 🟡 | lavoro vero, ma chiede una misura kit-side o una decisione |
| ⚪ | coerenza o debito dichiarato: nessun pixel in gioco |

⚠ **Prima di eseguire una voce, ri-censirla.** È la regola più ripetuta di questo progetto e
l'ha confermata questa raccolta: *una voce di backlog con un numero dentro va ri-misurata prima
di eseguirla* — sei volte su venticinque il numero era vecchio, e due volte cambiava la causa.

---

## 🔴 Resa — la misura c'è, si esegue

### 1. ~~`button-default`: il kit ha TRE padding orizzontali~~ → **CHIUSA il 06/09**

Ri-censita prima di eseguirla, era **gia' chiusa**: l'asse `Margin` ha oggi i tre valori
(`default`=4, `none`=0, `responsive`=8) e il join per coordinate sui 204 frame da'
**177 coppie e zero divergenze** di `Size`/`Margin`, con le larghezze rese entro 1,5px.
Sotto c'era pero' un difetto vero, chiuso nello stesso giro: il template emetteva `m-0` su
164 bottoni dove il kit ne ha 12, e a md·lg mancava `Size=default, Margin=responsive`,
quindi `.btn-responsive` non veniva emessa mai. Dettaglio e cancello in
[`scratchpad/btn-default/RAPPORTO.md`](scratchpad/btn-default/RAPPORTO.md).

⚠ Residuo dichiarato: «Contatta» su `index · MyPoste` rende **90 contro 93,52**. Non e'
padding (`padX` 0 su tutti e due i lati) — e' il contenuto della coppia icona + gap +
etichetta, e vale un bottone su una pagina.

### 2. `outcome breakpoint=xs`: il testo va a capo alla larghezza sbagliata

Verificato **oggi**: `T:Description` è **390 × 144 a x = −27** dentro una variante da **336**.
L'inchiostro non esce (il ritaglio lo riporta a 336) ma il punto di andata a capo è quello di
390. Il kit su `form-esito-01` a 414 dà `#content-outcome` largo **414** e il `<p>` a
`x=12 w=390 h=48`: **390 è giusto**, a essere stretta è la variante — e l'altezza (48 contro
144) dice che è anche **contenuto diverso**. Quattro istanze vive.

### 3. Il separatore del breadcrumb, 3–4px più largo su 34 schermate

Kit: `/` **12,78** e `→` ~18,9, con **4,5** di whitespace fra i `li`. Figma: `wrap` 16 e 23 con
`itemSpacing` 0. A lg la terza voce parte a **294** dove il kit la mette a **297,95**.
Correzione di famiglia, **solo orizzontale** → nessuna altezza si muove.

### 4. La pista `slick-list` è modellata in DUE modi

Otto righe come la scatola CSS (`padding 8/·/15/·`, `clipsContent: true`); **sei** — `home` xs
×2 e tutte e quattro le bande di `brand` — senza il padding del vendor, quindi 23px più corte,
e **tre di quelle non ritagliano affatto** dove nel kit `.slick-list` è uno dei due soli
elementi che ritagliano. ⚠ La correzione è a geometria invariata ma **cambia il render**: il
ritaglio nasconde contenuto che oggi si vede.

⚠ Resta anche un **8 senza causa**: a xs la slide del kit è `card + 8` (422 contro 414),
costante a 360 · 375 · 600 · 767, e da sm slide == card. Non è margine, non è padding, non è
discesa di riga: è un'altezza che slick scrive **inline**. Va chiuso prima di eseguire.

📄 [`scratchpad/piste-caroselli.md`](scratchpad/piste-caroselli.md)

### 5. Il marchio del footer a xs: 117 contro 124

Su **tutte e 50 le pagine**, aperta dal 21/08. Il PNG del kit è 128×16 **con 2px trasparenti
per lato** → inchiostro 124; Figma scala sulla **scatola** della main remota (148×20) invece
che sul suo inchiostro (146,66×18,99). Quattro varianti su sei si correggono col padding del
`wrap-logo`; le due col wrap **fluido** no — `resize()` propaga la scatola e non la vernice, e
un box fisso interposto fa **crescere di 0,85 due schermate chiuse**.

---

## 🟡 Chiedono una misura kit-side o una decisione

### 6. Le spaziature senza precedente: 3622 letterali di prodotto

La fetta automatica è chiusa (**540** legati col precedente univoco e costante della famiglia).
Restano **102 rampe** (precedenti validi ma per modo: si legano solo dove il consumatore la
rampa la vuole davvero), **86 ambigui** (più candidati nella stessa famiglia) e **3622 senza
precedente**, che chiedono la misura kit-side **per famiglia**.

Le prime per frequenza: `card-default-call` (`itemSpacing` 8 ×34, `paddingBottom` 8 ×18),
`card-trendy-single` (i quattro padding 24 ×7), `card-picture-stretch` (`paddingRight` 15, il
padding del vendor sulla `.slick-list`).

⚠ **La trappola di questa classe**: `setBoundVariable` su un nodo di una MAIN **cancella
l'override** che un'istanza porta su quel campo. Le altezze sono il rilevatore completo per i
campi che governano un'altezza; il residuo di larghezza va censito a parte.

🔧 Passata rieseguibile: `tools/gate/lega_spaziature.js`
📄 [`scratchpad/spaziature-legate.md`](scratchpad/spaziature-legate.md)

### 7. 25 rampe `utility/spacing/*` senza un solo legame

Non è inventario morto: il kit usa quelle utility **2799 volte**. È **cablaggio non finito**, e
si fa per combinazione di classi leggendo il markup. ⚠ Le due letture dello stesso zero —
«togliamola» contro «colleghiamola» — si distinguono **solo guardando il kit**.

### 8. ~1300 `col-*` con la larghezza scritta a mano

Su 457 censiti, **128 hanno la larghezza legata e 329 portano un numero**. È la forma più
consequenziale dello spacing hardcoded: una larghezza sbagliata non muove l'altezza finché il
testo non cambia riga, quindi sopravvive a tutti e tre i cancelli. Il carrier esiste
(`tech/grid/width/*` e i gemelli con l'infisso): si fa **per combinazione di classi**, perché
lì il nome del nodo *è* la lista delle classi e la rampa attesa si deriva.

### 9. `profilo`: 30px che si compensano dentro una schermata a Σ 0

Le voci centrali della griglia card stanno **30px più in alto** che nel kit a sm, md e lg, e
l'ultima riga torna allineata — due difetti che si annullano. A md e lg le due card di una
stessa riga **non sono nemmeno allineate fra loro** (1439 e 1469 dove il kit dà 1469 a
entrambe).

### 10. `text-field-search`: il placeholder comincia 3px più in là

Figma **36** dal bordo dove il kit dà **33** (bordo 1 + padding 32). Famiglia con **97
istanze**, nessuna altezza lo vede. ⚠ Da riverificare: il padding letto oggi sulla prima
variante è `1/4`, non il `4` che la voce dichiarava.

### 11. `home`: la fascia del multiwrap occupa 592 dove il kit ne dà 530

È l'undicesima pagina con `.content-multiwrap-pattern` e **non ha preso l'onda**, perché il suo
`content-main` non porta i `component/main/multiwrap/*`: 29 di bianco sopra e 33 sotto mancano,
col totale che torna perché il contenuto interno è 62 più alto. **Due errori che si annullano,
su una schermata dichiarata chiusa.**

### 12. `advantage-detail-spec/contenitore`: tre portatori della stessa presenza

Il nodo `border` spento con un `maxWidth: 1` residuo del morsetto; il suo `visible` legato a
`component/card/detailed/advantage-has-border-left` — un token di un'**altra famiglia**; e la
property orfana `has border`, che ha default `true` e accenderebbe un bordo su ogni istanza (il
kit ne ha 21 su 36 senza).

### 13. Firme condivise ancora da componentizzare

Il `label-container` delle tre famiglie di input; `Copyright`/`List` fra `footer` e
`footer-milano-cortina`; il corpo di `card-trendy-single`/`-stretch`; `title + subtitlexx` fra
`abstract-default-12col` e `-6col`.

### 14. Lo SLOT al primo livello: `container`[FRAME] + `content`[SLOT]

Il livello di troppo è quella coppia — **22 casi**, nessuno puro, ma `.layout-content-wrap` è
il guscio di tutte e 204 le bande con **744 consumatori**. ⚠ Ricreare lo slot sul container
**rigenera l'id della property e svuota il contenuto autorato** dei 744: l'unica strada è
spostare il **nodo** slot conservandone l'identità, e va provata su materiale usa-e-getta con
N>1 consumatori **e un override sul nodo da togliere** — il controllo che è mancato il 02/09.

---

## ⚪ Coerenza e debito dichiarato

### 15. 22 stili di testo senza descrizione

Fra cui tutti e sei gli `heading/*` (voce aperta dal 16/08). Senza l'ancora la loro rampa **non
è falsificabile** contro il kit.

### 16. `component/search-filter/button-height` è orfana e ha il valore giusto

**35**, cioè 1px meno dei 36 di `.btn-xs`: va **cablata** sul bottone «Filtri», non cancellata.

### 17. `component/header/main/show-{collapsed,extended}-menu`

**Verificate oggi**: 0 consumatori su variabili, stili e su tutta la page `Navigation` (4274
nodi, non troncato) — cioè il set `header`, dove vivrebbero. ⚠ Manca il censimento sugli
**override d'istanza** delle 200 bande, che va a **timeout** con
`skipInvisibleInstanceChildren = false` e chiede un taglio a lotti. Finché quel censimento non
c'è, non si cancellano: la mitigazione della regola «deprecata = cancellata» *è* il censimento
sui quattro carrier.

### 18. `header` non ha un template Code Connect

È la famiglia che sta su tutte e 50 le pagine. La mappa include ⇄ variante è in
[`scratchpad/famiglia-header.md`](scratchpad/famiglia-header.md).

### 19. I dump Code Connect vanno rigenerati dopo ogni giro — **meta' coperta il 06/09**

Il gate delle property non si legge finche' sono stale. ⚠ E il 06/09 si e' visto che **non
tace: e' ROSSO** — `check_template_enums` accusava `Margin=responsive` come chiave morta
(era viva) e `check_template_props` sette property rinominate il 03/09. *In tutte e due le
direzioni la diagnosi e' la stessa: il confronto non e' col file, e' con una fotografia.*

**Coperta la meta' degli ASSI**, con una sorgente che si rigenera senza token:
`tools/dump_varianti.js` (due corse di `use_figma`) → `scratchpad/cc/varianti-vive.txt` →
`node tools/check_template_variants.mjs`. Ha trovato 5 difetti veri, chiusi, e ne lascia
**14 misurati** (v. sotto, voce 28) piu' 5 `// url=` che non risolvono.

**Chiusa il 06/09 anche la meta' delle PROPERTY**, col token passato in ambiente alla
singola chiamata (mai su file tracciato):
```
FIGMA_TOKEN=… node tools/dump_component_props_rest.mjs   # 344 bersagli, 6 non risolti
node tools/check_template_props.mjs scratchpad/component-props.json
node tools/check_template_enums.mjs
```
Dump rigenerato (era del 04/09): **325 → 344 bersagli**. I due gate tornano leggibili e
riportano **9 + 3** problemi, che sono le voci 28 e 31.

> **E i due gate CONVERGONO, che e' la verifica piu' forte disponibile.** Quello senza token
> ne dava 14 e quello REST 3 + 4: la differenza erano **sei falsi positivi miei**, letture
> `getEnum` su un'ISTANZA FIGLIA (`link.getEnum`, `image.getEnum`) confrontate con gli assi
> del PADRE — il gate REST le dichiara saltate («letture su istanze figlie, non confrontate»)
> e il mio no. ⚠ Il RICEVENTE fa parte del predicato. Piu' due falsi positivi da una chiave
> preceduta da un COMMENTO dentro la mappa: e' la terza calibrazione dello stesso estrattore,
> dopo l'inizio riga e il ricevente. Ora tutti e due dicono **7**, sugli stessi template.

### 20. `node.description` si ri-scappa a ogni scrittura

Sciolte tutte il 02/09 (222 → 2) e di nuovo il 04/09 sulle descrizioni toccate. **La classe si
rigenera**, quindi il censimento va rifatto dopo ogni giro che tocca le descrizioni, e mentre
si scrive si usano i caratteri tipografici (`«picture»`, `’`, `”`, `€`).

### 21. Gli altri sei italianismi della prosa

`campione`→`sample` (250 nodi), `cartiglio`→`caption` (9+11+3), `pista`→`track` (7+3),
`corsia`→`lane`, `guscio`→`shell`, `binario`→`rail`. ~1200 occorrenze in diari **datati**: il
valore sta nella regola in testa, non nella riscrittura retroattiva. Da qui in avanti la prosa
nuova usa il nome del sistema.

### 22. Motion: due cose che non sono arredo

Le schede vestono ancora `heading/small` — **stile di prodotto** — sul titolo (16 TEXT su
Foundations); e la UI simulata usa **dieci grigi diversi**: unificarla vuol dire decidere se la
simulazione debba usare i colori del kit o restare una scala di grigi neutra.

### 23. `.btn-xs-expand` non ha un carrier

Chiusa la metà costruttiva (l'asse `Full Width At Xs`, 27/08). Resta che le quattro pagine
consumatrici **non usano `button-group/default`**: il `.btn-container` è un FRAME grezzo, e
ogni bottone è avvolto in un altro FRAME grezzo **che porta il nome del componente**.

### 24. Le slide autorate in pagina restano frame sciolti

`home` mette la propria `slide-current` nello slot dell'hero: è contenuto editoriale diverso dal
default, quindi convertirla in istanza del building block è un lavoro **per schermata**, non uno
scambio meccanico.

### 25. 12 sottolineature di nodo intero a `textDecorationOffset: AUTO`

Da calibrare al loro tier di componente. ⚠ La calibrazione **si misura sul render**, non si
deriva: non segue l'em ma dove cade la baseline del nodo.

### 26. `hub-indice` resta a +2

Il suo contenitore dei lever non aveva la compensazione, e **il valore del kit non è stato
misurato**.

### 27. 28 rami remoti mergiati, che il proxy non lascia cancellare

Tutti e 28 i rami su `origin` (escluso `main`) hanno un **PR mergiato**: zero lavoro non
mergiato. Non si cancellano da qui — `git push origin --delete` risponde **403** dal proxy su
ogni ramo, anche completamente mergiato, e nessun tool MCP GitHub espone la cancellazione di un
ref (c'è `create_branch`, non il delete). Si ripuliscono dall'interfaccia GitHub, dove la
pagina *branches* ha il filtro «merged».

> ⚠ **Il predicato per «è mergiato» NON è il diff dei contenuti contro `main`.** Confrontandoli
> così, 27 rami su 28 risultano «divergenti» con centinaia di file — e la risposta si legge
> come «c'è lavoro non mergiato», che è falso: quei rami sono fermi a un punto vecchio della
> storia, quindi il diff è enorme **per costruzione**. E non è nemmeno `merge-base
> --is-ancestor`, che su uno **squash merge** risponde «non mergiato» su un ramo mergiato,
> perché l'SHA cambia. Il segnale che regge è il **PR con `merged_at`** — oppure il numero del
> PR nel log di `main`.

### 28. Sette disaccordi fra `getEnum` e assi vivi — **ri-censita il 06/09: erano 14**

Sei erano **falsi positivi del mio gate** (letture su istanze figlie attribuite al padre) e
uno una chiave preceduta da un commento: v. voce 19. I sette veri li dicono **tutti e due** i
gate, e si dividono in due classi.

**Il template legge un asse che il set non ha piu' (4).** `tile-content [expanded]`,
`tile-default [layout]`, `box-message-large [breakpoint]`, `lever-strip [alignment]`.

> ⚠ **Il caso `tile` non e' un difetto da correggere alla cieca: il file ha gia' fatto quello
> che i due template CHIEDONO.** Misurato: `tile-content` (10717:154) ha oggi il solo asse
> `layout = fluid|fixed|selectable`, `tile` (10718:165) il solo `expanded = false|true` — cioe'
> la separazione che il punto 5 di `tile-content` prescrive («`layout` va lasciata solo qui,
> dove decide davvero la struttura delle colonne») e che il punto 2 di `tile-default` chiede
> per `expanded`. A essere stali sono i TEMPLATE, che leggono ancora l'asse dell'altro.
> Conseguenza silenziosa: in `tile-default` `isExpandable = layout === 'fixed'` e' **sempre
> falso**, quindi il `.panel-collapse` e lo slot `Details` non vengono emessi MAI. La
> correzione non e' rimettere l'asse: e' decidere da che cosa `tile-default` debba dedurre
> l'espandibilita' — il candidato e' il contenuto dello slot `Details`, che nel set esiste
> **solo nella variante `expanded=true`**.

**Il set ha un valore che il template non mappa, o viceversa (3).** `button-icon [Size]
responsive` (non ha un corrispettivo nel kit, dove `.btn-icon` compare **una volta sola**:
`btn btn-icon btn-xs btn-primary`); `slider [value]` non mappa `25` e `75`;
`atom-pill-showcase-image [asset]` mappa `02`, che il set non ha piu'.

### 29. `menu` e `b01`: la stessa CTA cambia famiglia fra le bande

Misurato il 06/09: a **xs·sm** e' `button-default`, a **md·lg** e' `button-default_on-color`.
Le due pagine sono `concept-b` **`mode-dark`**, cioe' il caso 3 del kit
(`.mode-dark .btn-default` → bianco, `core.css:10081`), che il file modella col modo `dark`
della collection `Theme` su `button-default`; `_on-color` modella il caso 2
(`.concept-b:not(.mode-dark)`, etichetta neutra). *L'incoerenza fra bande della stessa pagina
e' il rilevatore, e non chiede il kit: qui il kit dice solo quale delle due ha ragione.*

⚠ E su `menu` la CTA **manca del tutto a xs·sm**: il kit ne rende due per banda (un
`.btn-primary` e un `.btn-responsive.btn-default`), Figma solo il primo. `menu` non e' una
schermata chiusa (Σ 12), quindi la voce entra nel suo giro.

### 30. Il nome dell'asse `Margin` dice una cosa e la geometria ne fa un'altra

Porta il **padding orizzontale** (0 / 4 / 8), e il nome ha gia' prodotto un difetto: il
template ci ha letto l'utility `m-0`. Mitigato scrivendolo nella descrizione dei due set — le
variant property non hanno una descrizione propria — ma il nome resta. Rinominarlo (`Padding`,
coi valori che nominano i tre casi del kit) e' una decisione di **vocabolario su una library
pubblicata**, come il ritiro di `/on-light`: si misura qui e si esegue quando chi possiede il
sistema lo decide.

### 31. Sei `// url=` che non risolvono piu'

`posteid-user-link` (15959:4455), `abstract-default-6col` (4289:38891) e i quattro
`carousel-h-scroll-*` (18205:132347 · 133590 · 135334 · 133210): `getNodeByIdAsync` risponde
**NULL** su tutti e sei, quindi i nodi sono cancellati, non solo scaricati. `abstract-default-6col`
e' quello **ritirato di proposito** (zero istanze, e nel kit a distinguerlo non e' un
componente ma la colonna che lo ospita): li' il template va rimosso, non ripuntato. Gli altri
cinque chiedono di trovare il gemello vivo e confrontarlo property per property, come si e'
fatto il 06/09 per i tre fantasma.

### 32. `.input-state`: i glifi sono equivalenti di libreria, non i tre `.svg` del kit

Misurato il 06/09 (diario in [`scratchpad/input-state-badge.md`](scratchpad/input-state-badge.md)).
Il kit disegna tre SVG autonomi 18×13 in `/assets-da/app/generic/img/`, ognuno pillola-stadio
piu' un **glifo nudo**; Figma monta tre **icone di libreria**, che nude lo sono ma con altre
proporzioni. Resi a larghezza 20:

| | kit | libreria |
|---|---|---|
| error | X 8,25×8,25 | 7,52×7,53 |
| warning | esclamativo 1,67×10 | 2,19×10,16 |
| success | spunta 9,84×7,33 | 8,83×6,39 |

Le **scatole** sono ora esatte (20 × 14,4375 nella label, 16 × 11,5556 su `.object-state`,
rapporto 18:13 su tutte e 94 le istanze): resta da scegliere il **gradino della cascata degli
asset** — tenere le equivalenti di libreria, oppure portare i tre `.svg` nella page `Asset` e
istanziarli. E' una decisione, non una misura: il template `atom-input-state.figma.ts` la
dichiara nel proprio punto 1 dal giorno in cui e' stato scritto.

---

## Archivi separati, che restano dove sono

| archivio | contenuto | stato |
|---|---|---|
| [`CENSIMENTO.md`](CENSIMENTO.md) §«Difetti del kit» | **29 voci** da segnalare al team HTML | vivo |
| [`SEGNALAZIONE-LIBRARY.md`](SEGNALAZIONE-LIBRARY.md) | buchi della library icone/illustrazioni | 15 §, 5 chiuse |
| commenti Figma | **95 radici aperte, 44 senza risposta** — tutte del 2024-2025 | v. sotto |

⚠ **Lo smistamento fra i due archivi è una regola**: difetto del **kit** in `CENSIMENTO.md`,
buco della **library** in `SEGNALAZIONE-LIBRARY.md`. Due voci erano finite nel file sbagliato, e
in un file indirizzato a chi possiede le icone nessuno le avrebbe mai lette.

⚠ **E i commenti: zero thread del 2026 senza risposta.** Le 44 mute sono tutte del 2024-2025 —
*aperto non vuol dire azionabile*, e su metà di quelle il pin **non risolve più a nessun nodo**
(`getNodeByIdAsync` → `null`). La **risoluzione** non passa dalla REST: la spunta la mette una
persona nell'interfaccia, ed è per questo che *la risposta è il verbale*.

---

## Chiuse dai giri successivi — quello che NON è più un residuo

Sei voci si dichiaravano aperte in `CLAUDE.md` ed erano già state chiuse. Vale la pena averle
scritte: *un residuo con un nome sbagliato è peggio di un residuo senza nome, perché nessuno lo
riapre* — e uno con un nome **giusto** ma già chiuso costa un giro a chi lo esegue.

| voce | chiusa da |
|---|---|
| la PILA (ordine di disegno fra fasce) | il giro «il pattern dell'hero stava davanti alla foto» (13/08) |
| l'illustrazione sopra il titolo, blocco 2 di `landing` | «un contenitore congelato al valore giusto» (19/08) |
| la `list-check` col «•» battuto nel testo | «il totale giusto coi pezzi sbagliati» (19/08) |
| `cards-picture-stretch-02` a xs, due righe invece di tre | il giro `maxLines` (26/08) |
| `hero-homepage`: sei property orfane | **verificato oggi**: le dichiarate sono 3 slot + l'asse `breakpoint` |
| `advantage-detail-spec/boxed` `padding-y` a `17/5` | **verificato oggi**: è `4/4` con `strokesIncludedInLayout: true` |
| `b05`: la scatola della foto a 580×470 | il giro di chiusura di `b05` (29/08) |
| voce E: i ritagli sui MAIN di libreria | il giro «voce E» (03/09): 1614 censiti, 4 reperti |
| **voce 1**: i tre padding di `button-default` | **ri-censita il 06/09: 177 coppie, zero divergenze** — l'asse aveva gia' i tre valori |

---

## Il cancello, che è il contesto di tutto

**200 altezze, `556 345,4052`** — 167 650,6424 · 130 525,0096 · 129 174,3335 · 128 995,4197,
verificato **riga per riga** contro `scratchpad/ciclo-schermate/grezzo/parti/p*.txt`. Zero
stantie, zero sbordi.

⚠ **I frame sono 204, le righe del ciclo 200.** Dal 06/09 la page porta anche
`ui-elements-form · UI Forms Elements`, una **vetrina** del kit che non e' fra le 50 pagine di
`pagine.tsv`: entra nel dump — dove il totale e' la guardia contro una schermata persa — e non
nel ciclo, che non ha una riga del kit contro cui giudicarla. Dichiarata in `FUORI_CICLO`
(`monta_altezze.py`) e nei totali attesi di `dump_altezze.js` e `unisci_altezze.py`. Il
checksum sopra e' e resta quello delle **200** righe del ciclo.

⚠ **Il cancello non è il totale, e non è nemmeno la somma di parte**: due errori di segno
opposto dentro la stessa parte danno la stessa somma — è già successo due volte. Il confronto
che tiene è `diff` su TSV ordinati.
