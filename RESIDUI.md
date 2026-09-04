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

### 1. `menu` xs e sm: un bottone che il kit rende e Figma tiene spento

Ri-misurata **oggi**, questa voce non è più quella del padding (v. «Chiuse», in fondo): il
padding di `button-default` combacia col kit su **215 istanze rese su 215**. Quello che resta
sono **due nodi**.

Su `menu` xs e sm lo slot `Bottoni` contiene un `button-solid` acceso e un `button-default`
**spento** col contenuto di default mai autorato (`Label Text = "Button"`, `Size=default`),
dove il kit rende `.btn.btn-responsive.btn-default` **129,97 × 36** («Scopri di più», icona
`001b-arrow-forward-m` in testa).

⚠ **Non è la stessa correzione già fatta su `gamma` sm**, e il discriminante è l'aritmetica
della riga: lì i due bottoni chiedono `144,69 + 4,5 + 129,97 = 279` in un container da 410 e
restano **affiancati** (altezza invariata); su `menu` ne chiedono 281 in un container da
**193**, quindi il kit li **impila** — `.btn-container` alto **104** a xs *e* sm, contro i 60
e 52 di Figma. Accendere il secondo cambia la geometria: va fatto nel giro della schermata,
con la scomposizione. `menu` non è fra le chiuse.

📄 [`scratchpad/famiglia-button-default-padding.md`](scratchpad/famiglia-button-default-padding.md) §1

### 1-bis. Il gap fra due bottoni affiancati: il kit ne ha DUE, Figma ne applica uno

Misurato **oggi** con `tools/gate/sonda_btn_gap.mjs` (50 pagine × 4 larghezze): delle **74
coppie di `.btn` davvero adiacenti** dentro un `.btn-container`, **59 rendono gap 4,5** (11
pagine) e **14 rendono gap 8** (4 pagine). Il discriminante ha un'ancora:
`.btn-container-flow .btn { float: left; margin-right: 8px }` (**`core.css:9921`**) — dove
quella classe c'è i bottoni **flottano** e il margine è dichiarato; dove non c'è, a separarli
è il **whitespace inline** fra due elementi inline-block, che a Inter 16 vale 4,5.

L'`itemSpacing` dello slot `Bottoni` di `button-group` vale **8 su tutti**: è il valore di
`-flow` applicato anche ai 59 che non lo sono. Effetto misurato su `gamma` sm: il secondo
bottone parte a **177** dove il kit lo mette a **173,19**.

**Difetto di sola larghezza** — invisibile alle 200 altezze, alle fasce e quasi al diff a
blocchi. È un giro di **famiglia** (`button-group` ha ~685 istanze), non una coda: chiede il
censimento di quante istanze stanno in un `.btn-container-flow` e quante no.

📄 [`scratchpad/famiglia-button-default-padding.md`](scratchpad/famiglia-button-default-padding.md) §2

---

## 🟡 Chiedono una misura kit-side o una decisione

### 4-bis. La pista `slick-list`: tre forme sul verticale, e una fedeltà da scegliere

**Ri-censita il 04/09** — la voce vecchia descriveva la ripartizione al contrario e va letta
nella tabella qui sotto, non nei suoi numeri. Trenta piste sulle 200 bande:

| padY | righe | dove | scarto dal netto del kit |
|---|---:|---|---:|
| **0/7** | 8 | `a02` ×4, `scheda-default` ×4 | ✓ |
| **8/15** | 16 | `index · MyPoste` ×12, `home` sm ×2 · md · lg | +16 |
| **0/0** | 6 | `home` xs ×2, `brand` ×4 | −7 |

Il netto del kit è **0/7**, il **border box** — quello che ritaglia — è `traccia + 23`
(`padding 8/6/15/6` + `margin -8/-6/-8/-6`, `core.css:12694`). In Figma un nodo solo non può
essere tutti e due. I compensi delle 22 righe divergenti sono **ricostruiti e tornano alla
cifra** nel genitore (`index` xs padTop 8 = `16 − 8`, padBottom 24 = `32 − 8`; `brand`
padBottom 39 = `32 + 7`).

⚠ **La forma fedele al ritaglio non è universale**, ed è per questo che la voce non è più 🔴:
portare `a02`/`scheda-default` a `8/15` chiede **−8 sopra** al genitore, e il primo antenato
con un padTop è `content-wrap content-bg`, **legato a variabile e condiviso**. ⚠ E le tre
forme non sono lo stesso tipo di nodo: su `index` la pista è un'**INSTANCE**, altrove un
**FRAME**.

**La decisione**: flusso (`0/7`, e il ritaglio rasa l'ombra più del kit) contro ritaglio
(`8/15`, col compenso nel genitore dove è rappresentabile). Va presa per tutte e 30 insieme —
una famiglia con due modelli dichiarati è peggio di una con un modello imperfetto.

📄 [`scratchpad/piste-caroselli.md`](scratchpad/piste-caroselli.md) §04/09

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

### 19. I tre dump Code Connect vanno rigenerati dopo ogni giro

Il gate delle property non si legge finché sono stale — e **un gate che legge un dump stale non
è silenzioso: è verde**. Servono il token in ambiente e tre comandi:
```
FIGMA_TOKEN=figd_… node tools/dump_component_props_rest.mjs
FIGMA_TOKEN=figd_… node tools/copertura_cc.mjs
node tools/check_template_props.mjs scratchpad/component-props.json
```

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
| **voce 2: `outcome breakpoint=xs`** | **la ri-misura del 04/09**: la variante xs è **390** (non 336) e le larghezze del `Description` combaciano **alle quattro bande**; il contenuto diverso è **solo sulla main**, mentre le 4 istanze vive hanno il testo e le altezze del kit. Il difetto vero era accanto e ora è chiuso: il bottone a xs largo 390 dove il kit lo tiene a **172,36 centrato** — main `FILL` contro le tre sorelle `HUG`, più un override sull'istanza |
| **voce 1: il padding di `button-default`** | **il join del 04/09: 215 istanze rese su 215, ZERO divergenti.** Il «133 contro 64» contava i nodi che **non rendono** — i secondi bottoni dello slot, spenti per contratto (631 dichiarate, 217 rese). E il «terzo caso da decidere» era già costruito: il set ha 36 varianti e `Margin = default \| none \| responsive`, coi tre padding a 0 · 4 · 8 come il kit |
| **voce 3: il separatore del breadcrumb** | **la ri-misura del 04/09**: il `wrap` di `.atom/breadcrumbs-item` vale **17,28** (`/`) e **23,88** (`→`), cioè `12,78 + 4,5` e `19,37 + 4,5` — il kit al centesimo, su **ogni voce delle 35 breadcrumb rese**. Il «16 e 23» descriveva un modello che il file non ha più, e i due numeri della voce avevano **segno opposto** (wrap più largo ⇒ voce più a destra, non a 294 contro 297,95): il confronto ometteva il whitespace dal lato kit. Il residuo di ≤1,6px è l'arrotondamento delle scatole dei TEXT precedenti, il pavimento già dichiarato |
| **voce 4: l'«8 senza causa» della slide** | **la misura del 04/09**: non è di slick e non è un'altezza inline. È il `margin-bottom: 8` che `core.css:12744` dà al `.btn-container` **solo a xs**, che attraversa `panel-footer` → `cards-wrap` → `.panel-cards-basic` — `padding-bottom: 0` e `border-bottom: 0` su tutti e tre — ed esce fino alla `col`: card 414, colonna 422. Succede **solo su `.panel-cards-basic`**, l'unica card che il kit lascia senza bordo, perché un bordo blocca il collasso. Il resto della voce è ri-censito come **4-bis** |
| **voce 5: il `logo` del footer a xs** | **la ri-misura del 04/09**: Figma rende **123,997×16,056 a dx = 2** dove il kit dà **124×16 a x = 2** (inchiostro letto sull'alpha del PNG) — una firma sola su **184 bande su 184**. Il modello descritto dalla voce (istanza remota scalata sulla scatola 148×20) non c'è più: oggi è un frame `logo` **128×16**, la scatola del kit, con l'istanza posata dentro. Le otto bande che risultavano «senza vettore» erano il flag `skipInvisibleInstanceChildren`, e `milano-cortina` non ce l'ha **nemmeno nel kit** — è dentro un commento HTML |

---

## Il cancello, che è il contesto di tutto

**200 altezze, `556 345,4052`** — 167 650,6424 · 130 525,0096 · 129 174,3335 · 128 995,4197,
verificato **riga per riga** contro `scratchpad/ciclo-schermate/grezzo/parti/p*.txt`. Zero
stantie, zero sbordi.

⚠ **Il cancello non è il totale, e non è nemmeno la somma di parte**: due errori di segno
opposto dentro la stessa parte danno la stessa somma — è già successo due volte. Il confronto
che tiene è `diff` su TSV ordinati.
