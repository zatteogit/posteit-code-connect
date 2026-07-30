# Passaggio di consegne

Per chi riprende il lavoro sulla libreria Figma **UI Library - Poste.it**
(`h5vaYJomRGgEPKXR1LsfYu`) senza avere il contesto delle sessioni precedenti.

Leggi questo file per intero prima di toccare qualcosa. È lungo mezz'ora di lavoro
risparmiata, non un adempimento.

**Dal 30 luglio il lavoro è governato da `PIANO.md`**, riscritto in giornata: non
più capitoli ma **cicli**. Prima le fondamenta portate a perfette (**Ciclo 0**,
aperto), poi una categoria alla volta (Action per prima) sempre con lo stesso
ciclo: verifica contro il codice → contro i criteri della skill → responsive
contro il kit → ordine della tavola → chiusura con backlog (costo e priorità) e
retrospettiva della skill. Leggi prima quello; questo file resta il come e lo
stato. Si lavora **per agenti dove possibile**, scritture Figma mai in parallelo
sullo stesso file. Attenzione: la conversione **Pagine → frame è interrotta a
metà**, stato congelato in `PIANO.md`.

---

## 1. Le due regole che governano ogni decisione

> **Il kit HTML in `kit_posteit_current/` è la sorgente e non si tocca.** Ma non è la
> misura di tutto: la libreria Figma porta esigenze che il kit non ha e non può avere
> — l'impianto a token. Dove i due divergono, prima di correggere si stabilisce **chi
> ha ragione**.

> **L'obiettivo di ogni decisione è la resa grafica identica a quella del kit.** Non
> «concettualmente corretta», non «coerente col design system»: identica a schermo.

La seconda è arrivata dopo, e cambia il modo di lavorare più di quanto sembri.
**«Questo cambia la resa» non è una ragione per fermarsi:** se la resa attuale
diverge dal kit, cambiarla *è* il lavoro. Restano da girare al team solo le decisioni
**distruttive** (ritirare un componente pubblicato) o quelle dove il kit non dà una
risposta — non quelle dove il kit è chiaro e la risposta costa fatica.

Regola operativa aggiunta strada facendo: **icone e illustrazioni restano librerie
esterne, tutto il resto deve essere interno.**

---

## 2. Il metodo, in cinque righe

Vale la pena seguirlo alla lettera: quasi tutti gli errori di queste sessioni sono
venuti dal saltarne un pezzo.

1. **Leggi il CSS del kit** e ricava i numeri veri. Non dedurli dalla struttura Figma.
2. **Censisci prima di scrivere**, e registra un baseline: altezze, testi, conteggi.
3. **Cambia l'unità più piccola che propaga di più** — spesso è un puntamento di
   variabile, non un nodo.
4. **Verifica in una chiamata separata** dalla scrittura, e **confronta il contenuto,
   non solo i conteggi**.
5. **Guarda uno screenshot della composizione**, non solo del componente isolato.

La skill `figma-code-sync` è nel repo in **`.claude/skills/figma-code-sync/`** e si
carica da sola in una sessione che lavora qui. Contiene il metodo per esteso e un
catalogo di trappole dell'API che sono costate ore: leggi almeno §1, §6 e
`references/slots.md` prima di scrivere su Figma.

---

## 3. Stato: cosa è fatto e cosa no

### ⚠ Niente è pubblicato in Figma

Tutte le modifiche sono **salvate nel file ma non pubblicate**: non raggiungono chi
consuma la libreria finché qualcuno non decide di pubblicare. È una decisione umana e
va presa con consapevolezza — le sessioni hanno toccato token, componenti e istanze.

Unica eccezione: la **libreria icone** `wh4cIS4loTocyflgpCl1ce` è stata pubblicata, e
`dettaglio/066a-credit-card-m` con lei.

### Code Connect

**271 template**, `tsc --noEmit` e `figma connect parse` puliti (4 rimossi il
30/07 insieme ai primi set di pagina convertiti e cancellati). Le sei page di
libreria sono complete (166/166 componenti), più 93 icone. I template **non sono mai
stati pubblicati** con `send_code_connect_mappings`.

La page **Pagine** per scelta non diventa Code Connect: quei 30 elementi sono
composizioni, non componenti, e in Figma vanno resi frame. Vedi
`code-connect/pagine/README.md`.

### Figma — fatto e verificato

| Ambito | Esito |
|---|---|
| Tre component set in stato di errore | riparati |
| Modo `lg` pendente su 11 componenti | corretto |
| Collection `Theme` / `Semantic` | create, otto token su tre modi |
| Famiglia bottoni | 7 set su 7 migrati ai token di tema |
| Primo piano su tutte le page | 856 layer migrati |
| Chip e breadcrumb | internalizzati, **5 componenti esterni eliminati** |
| Bollino delle liste | giallo `#eedc00` con l'icona vera, come il kit |
| Asse `link` su `.building-blocks/list/item` | 15 varianti, `yes` per la sola `check` |
| Indentazioni delle liste | allineate al kit famiglia per famiglia |
| Scambio `list/container` → `List/Default` | 25 contenitori, Section e Display, zero-shift |
| Icona `066a-credit-card-m` | creata dall'SVG del kit, pubblicata, agganciata |
| Didascalia tabelle | 5 varianti, `bordered` + `surface`, a filo con la tabella |
| Token `*/list/*` | scopati per tipo, via da `ALL_SCOPES` |
| Scambio delle liste su **Pagine** | **51 su 51, capitolo 1 chiuso**: zero residui su tutto il file |
| 4 ghost main `card/detailed/default/*` | scambiati alla sorgente, 13 riflessi sistemati con loro |
| Link nelle liste | in linea: range col token `component/list/label/link`; voce intera: `link=yes` |
| 2 ghost main `headers/scheda-prodotto/*` | **riportati sulla tela**, in sezione nominata su Pagine |
| `button/href` (capitolo 2) | ri-ancorato su Action coi fratelli; 72 paint `enabled` sui token `Theme`, modi espliciti su 102 varianti; asse `Color` ora ridondante |
| `header/pubblica` (capitolo 3) | 3 variabili **deleted-still-bound** recuperate nella grammatica del file; 6 ripuntamenti (2 alla sorgente); icona account al `#1a1c1e` del kit |
| Tipografia tabelle (capitolo 4) | 3 text style che **legano i token semantici** (`component/table/*`), 12 nodi vestiti, istanze ereditano |
| Gusci di `Figure/Table` (capitolo 4) | 11 fill bianchi non legati rimossi (il kit li dichiara trasparenti) |
| Pagine → frame (ex capitolo 5) | **interrotto a metà**: 5 set su 29 convertiti in 20 frame (pilota zero-diff; 8 frame con diff di soli conteggi da spiegare), gusci cancellati, frame su «Pagine di esempio» — stato e ripresa in `PIANO.md` |
| Riordino (fase propedeutica) | page senza WIP (`Backup` = ex Pagine, «Pagine di esempio» nuova casa dei frame), 10 sezioni nominate, 4 randagi eliminati, `.Primitives` privata, page Template (vuota) eliminata — criterio in `PIANO.md` |

---

## 4. Da dove ripartire, in ordine

> **L'ordine vero è in `PIANO.md`** (programma a cicli: Fondamenta, poi le
> categorie). I capitoli 1–4 sono chiusi; il 5 (Pagine → frame) è **interrotto a
> metà** con stato congelato in `PIANO.md`; il 6 è assorbito nel passo 3 del
> ciclo. Le sottosezioni chiuse qui sotto restano come resoconto; le aperte
> (4.2, 4.3, 4.5, 4.6) sono le **decisioni parcheggiate**.

### 4.1 — Pagine: **chiuso**. Lo scambio delle liste è completo su tutto il file

I «60 contenitori» erano un conteggio di **istanze**, non di nodi da lavorare: 15 dei 60
erano riflessi di appena **6 nodi sorgente** dentro altrettanti **ghost main**
(`parent: null`, `UNPUBLISHED`, su nessuna page). Nodi distinti: **51, tutti fatti**,
zero-shift verificato su larghezza, altezza, altezza di ogni voce e **testo di ogni
voce**. Censimento finale su Pagine: `list/container` **0**, `.atom/list/item-container`
**0**, `List/Default` **80**. Con Section e Display già a zero, restano solo i **due
vecchi componenti da ritirare** (decisione del team, §4.2).

Che quei sei main non stessero su nessuna page **spiega perché le sessioni precedenti
dichiaravano «zero residui»**: un censimento per page non può vedere un ghost main.

La modellazione del link è stata decisa **leggendo il kit** (`a { color: #0047bb }`,
underline da contesto o hover — quindi non era una decisione da team): link in linea come
override di range sull'istanza col token `component/list/label/link`; voce-intera-link
come variante `link=yes`. I due `headers/scheda-prodotto/base/{sm,xs}` sono stati
**riportati sulla tela** (`page.appendChild(main)`) perché nello slot dentro un ghost
main l'append **evapora in silenzio** — vedi trappola 11. Stanno su Pagine in una
sezione nominata; i quattro `card/detailed/default/*` restano ghost (in backlog).

Resoconto completo in `INTERNALIZZAZIONE.md`, sezioni «Fatto: Pagine, 46 su 51» e «Il
secondo giro».

### 4.2 — Quale dei due componenti lista ritirare

`.atom/list/item-container` (`604:4343`) è un **main orfano**: locale, `publishStatus`
`CHANGED`, `parent: null`, assente da ogni page. È quello **pubblicato**; l'interno
`.building-blocks/list/item` è `UNPUBLISHED`. Ritirare un pubblicato è l'unica
operazione distruttiva per chi consuma la libreria e va annunciata. **Decisione del
team.**

### 4.3 — `single-button/on-light`, 81 istanze

L'esterno è **un** component set da 56 varianti; internamente le stesse cose sono
**tre** componenti (`button/default`, `button/icon`, `button/text`). Lo scambio è un
*instradamento*, non una sostituzione. Va deciso prima se l'interno debba restare
diviso in tre o unificarsi come l'esterno — che su quell'asse è più sensato. Le
property principali (`Label Text`, `Has Icon`, `Icon Type`) hanno già lo stesso nome,
quindi gli override sopravvivono comunque.

Nota: il criterio «resa identica» **non** decide questo caso — tre componenti o uno
rendono uguale. È una scelta di modellazione, quindi è del team.

### 4.4 — `button/href`: **portato al tema** (capitolo 2 del PIANO, chiuso)

La premessa del documento era sbagliata, e il ri-censimento l'ha corretta:
`button/href` **non era da costruire** — esisteva già, locale, come **ghost main**
`UNPUBLISHED` da 102 varianti con 597 istanze (550 Pagine, 47 Section). L'asse
`Color: On Light | On Dark` usava i token Semantic `…/inverted`: il tema come token
diversi anziché come modi.

Fatto: ri-ancorato su Action (sezione «.button-href — main ripristinati dalla tela»),
72 paint `enabled` sui token `Theme` con la convenzione della famiglia
(`label`/`label-on-fill`, `icon`/`icon-on-fill`, `border`, `background`), modi
espliciti su tutte le 102 varianti, hover/active su Semantic come negli altri set.
Ogni rebinding verificato per uguaglianza di colore risolto; screenshot identico;
i colori risolti combaciano col contratto del kit riga per riga (`#0047bb`, inversione
dark, `#4270e4`/`#00297a` per gli stati).

L'asse `Color` è ora **ridondante come nelle coppie on-light/on-dark**: il
dimezzamento è distruttivo e ricade in §4.5. Due lacune trovate e messe in backlog:
manca lo stato `disabled` (il singleton da 44 istanze è la spia) e il secondary
On Light non ha il fondo `#fff` del kit.

### 4.5 — Il ritiro dei componenti `on-dark`

I sette set bottoni sono ora funzionalmente equivalenti a coppie (`on-light` + modo
`dark` = `on-dark`), ma i duplicati esistono ancora. Distruttivo: va fatto dopo aver
migrato le istanze nei file dei consumatori, come operazione annunciata.

### 4.6 — Le decisioni che restano al team

- ~~**`header/pubblica` non è raggiungibile dal tema**~~ **Risolto (capitolo 3 del
  PIANO).** La diagnosi era imprecisa: non era una libreria esterna ma **tre
  variabili locali cancellate e ancora legate** (deleted-still-bound). Recuperate
  nella grammatica del file (`semantic/color/display/surface/light`,
  `…/surface/brand-secondary` → brand book, `component/header/menu-icon/bg` coi modi
  breakpoint verbatim), sei ripuntamenti di cui due alla sorgente nei main e un
  override d'istanza, più l'icona account portata al `#1a1c1e` del kit. Censimento
  di chiusura pulito. Resta aperto — ma è un altro lavoro — il tema *dark*
  dell'header, che il kit ha (`.mode-dark`, righe 8430–8579) e Figma no.
- **Gli stati `hover`, `pressed`, `disabled` non hanno controparte invertita.** Un
  bottone su fondo scuro usa gli stessi colori di hover di uno su fondo chiaro. Non è
  un difetto introdotto dalla migrazione — c'era già — ma ora è visibile.
- **La collisione di numerazione delle icone social.** Nello sprite `503a`-`507a` sono
  facebook…linkedin; in Figma gli stessi numeri sono `myposte/503a-conti`…
  `507a-posta-pacchi`. **Stessi numeri, significati diversi**: non si risolve
  aggiungendo componenti, va deciso quale sistema rinumera. È il motivo per cui quei
  cinque id restano senza template Code Connect.
- **Le convenzioni di nome**: ~30 casi che non sono refusi ma scelte. Separatore spazio
  contro trattino nei booleani, maiuscole della page Action, italiano/inglese misti.
- **`button/text/on-white` e `on-light` vanno rinominati.** Non sono due contesti di
  superficie: il primo ha l'etichetta blu, il secondo neutra. È **enfasi**, non tema —
  e i nomi dicono il contrario. **Non vanno unificati.**
- **`CTA`, `Link-switch`, `back-sm-xs`, `card/dashboard`, `list-link/item`**: non è
  chiaro se abbiano un equivalente interno o vadano costruiti.

### 4.7 — Debito noto ~~, non urgente~~ — **risolto (capitolo 4 del PIANO)**

- ~~La tipografia della didascalia tabelle scavalca il carrier~~ **Fatto.** Le
  legature per-nodo puntavano a token semantici vivi: creati tre text style che
  legano **gli stessi token** (`component/table/caption`, `caption-body`,
  `figcaption-bottom`) e vestiti sui 12 nodi sorgente; le istanze ereditano, la
  modalità breakpoint è preservata per costruzione. Verificato: geometrie identiche,
  12/12 con style.
- ~~Contenitori che dipingono~~ **Fatto.** Ripuliti 11 fill bianchi non legati dai
  gusci di `Figure/Table` e `Table/Default` (il kit li dichiara trasparenti),
  compresi i due di `striped` e `hover` fuori dal censimento originale.
- **`060a-pin-drop-m` e `500a-cap-c`** sono nello sprite senza template — e **non sono
  una lacuna**: nessuna pagina li rende, compaiono solo in `sprite-viewer.html`.

---

## 5. I documenti, in ordine di lettura

| Documento | A cosa serve |
|---|---|
| **`PIANO.md`** | **il documento che governa**: capitoli, definizione di fatto, parcheggio decisioni, backlog |
| **`TIPOGRAFIA.md`** | la tipografia per intero: la regola del portatore, i **due assi** (breakpoint × variante pop) e perché pop scatta solo a `lg`, dove vive ogni token, la corrispondenza col kit riga per riga, i 50 style, i difetti noti e la procedura di migrazione riusabile |
| **`RESPONSIVE.md`** | **cosa cambia ai breakpoint e cosa no**, famiglia per famiglia: il modello Figma e il kit a confronto in una tabella sola. I disaccordi fra le due colonne **sono** i difetti — `abstract` immobile contro 66 regole, `divider` costante proprio sulle due proprietà che il kit muove, `pricing` che varia al breakpoint sbagliato. Contiene anche la regola per spostare i costanti fuori da `Responsive` e le tre soglie strette del kit che quattro modi non possono esprimere |
| **questo file** | punto d'ingresso, stato e metodo |
| `MEDIAZIONE-FIGMA.md` | i tre verdetti — *errore*, *contratto*, *decisione* — con cui leggere le divergenze |
| `DIVERGENZE-FIGMA.md` | l'inventario per tipo di intervento. **Non leggerlo da solo**: è scritto guardando Figma *dal codice*, e `MEDIAZIONE` ne ribalta tre voci |
| `INTERNALIZZAZIONE.md` | cosa è ancora esterno, e la procedura di scambio collaudata |
| `PROPOSTA-TEMA.md` | la struttura delle collection. Piano eseguito |
| `code-connect/pagine/README.md` | lo scheletro di pagina e le otto famiglie |

> ⚠ **Dal 30/07 i nomi dei token sono cambiati**: il prefisso di tier si scrive solo
> dove la collection non lo dichiara già, quindi `semantic/` e `primitive/` sono
> spariti dai nomi in `Semantic`, `Theme` e `.Primitives` (in `Theme` anche `color/`).
> Restano in `Responsive` e `Typography Variant`, dove convivono tier diversi. La
> regola completa e la tabella di lettura sono in `PIANO.md`. I documenti storici
> citano i nomi vecchi di proposito.

> ⚠ **Un documento di findings è un'ipotesi con una data.** Ri-censisci ogni voce prima
> di agire. In queste sessioni due voci in cima alle priorità erano **già state
> risolte** e il documento non era aggiornato, e una terza descriveva il difetto in
> modo sbagliato — il «✓ blu» era un glifo del colore giusto su una superficie
> sbagliata. Seguire la descrizione avrebbe fatto cambiare la cosa sbagliata.

---

## 6. Trappole dell'API che costano ore

Tutte incontrate sul campo, tutte verificate. Il catalogo completo è in
`.claude/skills/figma-code-sync/SKILL.md` §6, che le divide in **«riesce e mente»** e
**«fallisce rumorosamente»** — distinzione che conta, perché le mitigazioni sono
opposte.

Le undici che mordono più spesso — le ultime cinque raccolte sullo scambio delle liste
di Pagine:

1. **`clone()` perde i `componentPropertyReferences`.** Il layer clonato smette di
   rispondere alla property, in silenzio. Riagganciare a mano e verificare.
2. **Gli `styledTextSegments` sono condivisi** fra nodi che referenziano la stessa
   property TEXT: sottolineare una variante sottolinea anche l'altra. Il `fill`, che
   sta sul nodo, resta indipendente. La decorazione va portata da un **text style**.
3. **Uno slot non può contenere un layer legato a una property** — `Cannot set
   component property references on slot sublayer`. Lo slot **sostituisce** la
   property, non le si aggiunge: va messo in conto *prima* di proporlo.
4. **Una scrittura per sottoalbero per chiamata.** Scrivere su un figlio invalida i
   fratelli, e ri-risolverli nella stessa chiamata non basta. Batchare lo stesso
   indice su radici diverse è la forma che funziona.
5. **`stretchChildOnInsert` non vale per un `appendChild` da script** — il figlio entra
   a larghezza fissa.
6. **`absoluteBoundingBox` può essere in anticipo sul proprio `relativeTransform`.**
   La misura diceva «allineato», il render tornava 776 invece di 800. **La larghezza
   del PNG di `get_screenshot` è il controllo incrociato più economico che esista.**
7. **Su uno slot ancora ereditato, `setProperties` è un override *esclusivo*:** un solo
   figlio per volta lo tiene, e ogni chiamata azzera i fratelli riportando successo. Si
   risolve materializzando lo slot (rimuovendo o aggiungendo un figlio) oppure — dove
   la rimozione è vietata, cioè dentro un ghost main — pre-risolvendo gli id dei nodi
   TEXT **prima di ogni scrittura** e assegnando `characters` direttamente.
8. **`swapComponent` conserva il *modo* di sizing, non il *valore*.** Un contenitore
   `FILL` mantiene la larghezza; uno `FIXED` prende quella del main di destinazione
   (403 → 360, su 29 nodi). Registrare `layoutSizingHorizontal` nel baseline, non solo
   la larghezza.
9. **`skipInvisibleInstanceChildren` va impostato esplicitamente a `false` in ogni
   chiamata.** Nel file esistono contenitori dentro antenati `visible: false`
   (breakpoint non attivi): col flag sbagliato i loro figli si leggono come **zero**, e
   il censimento passa senza aver guardato niente.
10. **Un guard sul *nome* dell'istanza non regge:** 9 contenitori su 14 si chiamavano
    «Items number 2» invece di `list/container`. Il criterio è l'identità del main.
11. **L'`appendChild` in uno slot dentro un ghost main *evapora*.** Riporta successo,
    il figlio si legge presente per più chiamate — riflessi compresi — e poi sparisce
    senza errore. Una verifica in chiamata separata **non basta**: serve il ricontrollo
    a distanza. La spia precoce sono id irrisolvibili sui nodi «presenti». La cura è
    togliere il ghost: `page.appendChild(main)` ri-àncora il main alla tela e da lì
    tutto si comporta normalmente. (E un override impostato su un'istanza staccata non
    sopravvive all'ingresso in uno slot ereditato: etichettare **dopo** l'append, con
    scrittura diretta di `characters`.)

E due cose che non sono trappole ma limiti da conoscere:

- **La selezione dell'utente non è leggibile.** `figma.currentPage` si resetta alla
  prima page a ogni chiamata di `use_figma`, quindi `selection` torna vuota. Se
  qualcuno dice «guarda il nodo selezionato», chiedi nome o id.
- **Pubblicare non include i componenti nuovi.** Nel dialogo stanno in una sezione da
  spuntare a parte, quindi una pubblicazione può riuscire senza di loro — è successo.
  Verificare con `getPublishStatusAsync()` prima di dare per fatto un aggancio: finché
  un componente è `UNPUBLISHED`, `importComponentByKeyAsync` risponde
  `Component with key ... not found` dagli altri file.

---

## 7. Cose da sapere prima di toccare Figma

- **MCP Figma** autenticato come `matteo.sgambato@posteitaliane.it`, seat Full
  sull'org enterprise `POSTE ITALIANE SPA`.
- **Prima di ogni `use_figma` va caricata la skill `figma-use`** — è obbligatorio.
- **I template Code Connect si legano al `node-id`, non al nome.** Rinominare un
  componente non rompe nulla; eliminarlo sì; ricrearlo da zero gli dà un id nuovo e va
  aggiornato il commento `url=` del template.
- **I nomi di property sono case-sensitive** e i template li leggono come stringhe:
  rinominarli in Figma richiede di aggiornare i template **nello stesso passaggio**.
- **Gli script `use_figma` sono atomici**: se uno fallisce non viene applicato nulla.
  È ciò che ha evitato danni più volte.

---

## 8. Il repo

Verifiche da rieseguire dopo ogni modifica ai template:

```
npx tsc --noEmit
npx figma connect parse
```

271 componenti attesi, nessun errore, nessun `node-id` duplicato.

La skill `figma-code-sync` è versionata in `.claude/skills/figma-code-sync/`. È una
**copia** di quella a livello utente: se la modifichi qui, l'originale non lo sa.
