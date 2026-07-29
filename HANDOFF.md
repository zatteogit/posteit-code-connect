# Passaggio di consegne — dalla mediazione all'internalizzazione

Documento di raccordo per chi riprende il lavoro sulla libreria Figma
**UI Library - Poste.it** (`h5vaYJomRGgEPKXR1LsfYu`). Sostituisce il precedente, che
riguardava il passaggio dal Code Connect al lavoro su Figma ed è stato assorbito.

---

## La regola che governa tutto

> **Il kit HTML in `kit_posteit_current/` è la sorgente e non si tocca.** Ma non è la
> misura di tutto: la libreria Figma porta esigenze che il kit non ha e non può avere —
> l'impianto a token. Dove i due divergono, prima di correggere si stabilisce **chi ha
> ragione**.

E la regola operativa aggiunta in questa sessione:

> **Icone e illustrazioni restano librerie esterne. Tutto il resto deve essere interno.**

---

## I cinque documenti, in ordine di lettura

| Documento | A cosa serve |
|---|---|
| `DIVERGENZE-FIGMA.md` | L'inventario originale, scritto guardando Figma **dal codice**. Utile, ma con un assunto sbagliato — **non leggerlo da solo** |
| `MEDIAZIONE-FIGMA.md` | Lo rilegge con tre verdetti — *errore*, *contratto*, *decisione* — e ne **ribalta tre voci** |
| `PROPOSTA-TEMA.md` | La struttura delle collection. **Piano eseguito**, con le correzioni emerse strada facendo |
| `INTERNALIZZAZIONE.md` | Cosa è ancora esterno, cosa esiste già internamente, e perché quasi nessuno scambio è meccanico |
| `code-connect/pagine/README.md` | Lo scheletro di pagina e la composizione delle otto famiglie |

---

## Stato al passaggio di consegne

### Fatto e verificato

| Ambito | Esito |
|---|---|
| Tre component set in stato di errore | riparati |
| Modo `lg` pendente su 11 componenti | corretto e riverificato |
| Quattro template che non producevano nulla | corretti |
| Collection `Theme` / `Semantic` | create, otto token su tre modi |
| Famiglia bottoni | 7 set su 7 migrati ai token di tema |
| Primo piano su tutte le page | 856 layer migrati |
| `.atom/button-group/chip/single` | internalizzato, 15 istanze |
| Famiglia breadcrumb | internalizzata, 33 istanze, **5 componenti esterni eliminati** |
| Verifiche codice | `tsc --noEmit` pulito, `figma connect parse` 274 componenti |

### **Niente è stato pubblicato in Figma.**

Tutte le modifiche sono salvate nel file ma **non raggiungono chi consuma la libreria**
finché qualcuno non decide di pubblicare. È una decisione umana e va presa con
consapevolezza: la sessione ha toccato token, componenti e istanze.

### Non fatto, di proposito

- **Il ritiro dei componenti `on-dark`.** I sette set bottoni sono ora funzionalmente
  equivalenti a coppie (`on-light` + modo `dark` = `on-dark`), ma i componenti duplicati
  esistono ancora. Ritirarli è **l'unica operazione distruttiva** per chi consuma la
  libreria, e va fatta dopo aver migrato le istanze nei file dei consumatori, come
  operazione annunciata.
- **Lo scambio della famiglia liste** — vedi sotto: il verso è opposto a quanto sembrava.

---

## Le quattro trappole tecniche, apprese sul campo

Chi lavora sugli slot dentro le istanze le incontrerà tutte.

1. **Scambio e modifica dello slot non stanno nella stessa chiamata.** Subito dopo
   `swapComponent` i figli dello slot non sono materializzati: leggerli solleva
   `Node ... not found`.
2. **`componentProperties` non è leggibile sui figli di uno slot dentro un'istanza**, ma
   `setProperties` **funziona**. Il dato che serve si legge da `getMainComponentAsync()`.
3. **Rimuovere un figlio invalida i riferimenti ai fratelli.** Il bersaglio va identificato
   *prima* e va rimosso **solo quello**: con un `catch` silenzioso attorno
   all'identificazione si finisce per rimuovere il nodo sbagliato.
4. **Scrivere su un figlio invalida gli id degli altri figli**, e fallisce **in silenzio**.
   Catturare tutti gli id in anticipo e scriverli in sequenza lascia le voci successive col
   valore di default. Va ri-risolto l'id **prima di ogni singola scrittura**.

E una regola di metodo che ha pagato più di tutte:

> **Confronta sempre l'esito atteso con quello reale, per numero.** Due difetti seri di
> questa sessione sono stati trovati da un conteggio che non tornava — 32 binding migrati
> contro 17 a parità di struttura, e dieci breadcrumb che dicevano "Foglia" invece di
> "PosteDelivery Standard". Entrambi sembravano plausibili a occhio.

---

## Da dove ripartire

### 1. Il bollino della lista — il prossimo passo naturale

`.building-blocks/list/item` con `family=check` rende un **`✓` blu**. Il kit rende un
**cerchio giallo `#eedc00` con sopra l'icona `010a-check-m`** (`core.css` 10833-10855). È
il componente **interno** a essere sbagliato.

Finché non si corregge, internalizzare le liste allontanerebbe la libreria dal codice invece
di avvicinarla — e passerebbe per un successo, perché il conteggio dei residui andrebbe a
zero.

**È un intervento circoscritto, verificabile a schermo, con la sorgente che dice esattamente
cosa fare.** Ma cambia la resa di un componente pubblicato: va deciso, non fatto di
straforo. Dopo, le istanze (8 contenitori + 32 voci su Section, più quelle su Display) si
scambiano col procedimento già collaudato sul breadcrumb.

### 2. `single-button/on-light` — 81 istanze, ma prima una decisione

L'esterno è **un** component set da 56 varianti; internamente le stesse cose sono **tre**
componenti (`button/default`, `button/icon`, `button/text`). Lo scambio è un
*instradamento*, non una sostituzione.

**Va deciso prima** se l'interno debba restare diviso in tre o unificarsi come l'esterno —
che su quell'asse è più sensato. Le property principali (`Label Text`, `Has Icon`,
`Icon Type`) hanno già lo stesso nome, quindi gli override sopravvivono comunque.

### 3. `button/href` — da costruire, e conviene farlo dopo

102 varianti, con `style: button | link` e **`Color: On Light | On Dark`** — il tema
modellato come variante, esattamente lo schema che la collection `Theme` sostituisce.
Costruirlo **dopo** aver adottato i modi significa farne uno con la metà delle varianti.

### 4. Le decisioni che restano al team

- **`header/pubblica` non è raggiungibile dal tema**: i suoi colori vengono da
  `color/interactive/background/light`, uno dei token di uno **schema di nome estraneo**
  (`color/primary/90`, `color/interactive/…`) che arriva da un'altra libreria. Va risolto
  prima, e ricade sotto la stessa regola dell'internalizzazione.
- **Gli stati `hover`, `pressed`, `disabled` non hanno controparte invertita.** Oggi un
  bottone su fondo scuro usa gli stessi colori di hover di uno su fondo chiaro. Non è un
  difetto introdotto dalla migrazione — c'era già — ma ora è visibile.
- **Le convenzioni di nome**: ~30 casi che non sono refusi ma scelte. Separatore spazio
  contro trattino nei booleani (oggi lo spazio è maggioritario, quindi passare al trattino
  *cambierebbe* la maggioranza), maiuscole della page Action, italiano/inglese misti.
- **`button/text/on-white` e `on-light` vanno rinominati.** Non sono due contesti di
  superficie: il primo ha l'etichetta blu, il secondo neutra. È **enfasi**, non tema — e i
  nomi dicono il contrario. **Non vanno unificati.**
- **Le varianti `secondary, disabled` dei set scuri** hanno riempimento bianco su pagina
  scura: sembra un residuo copiato dai set chiari, ma correggerlo è un cambio di resa.
- **`CTA`, `Link-switch`, `back-sm-xs`, `card/dashboard`, `list-link/item`**: non è chiaro
  se abbiano un equivalente interno o vadano costruiti.

---

## Cose da sapere prima di toccare Figma

- **MCP Figma** autenticato come `matteo.sgambato@posteitaliane.it`, seat Full sull'org
  enterprise `POSTE ITALIANE SPA`.
- **Prima di ogni chiamata a `use_figma` va caricata la skill `/figma-use`** — è
  obbligatorio.
- **I template Code Connect si legano al `node-id`, non al nome.** Rinominare un componente
  non rompe nulla; eliminarlo sì; ricrearlo da zero gli dà un id nuovo e va aggiornato il
  commento `url=` del template.
- **I nomi di property sono case-sensitive** e i template li leggono come stringhe:
  rinominarli in Figma richiede di aggiornare i template **nello stesso passaggio**.
- **Gli script `use_figma` sono atomici**: se uno fallisce, non viene applicato nulla. È
  successo più volte in questa sessione ed è ciò che ha evitato danni.

---

## Il repo

Verifiche da rieseguire dopo ogni modifica ai template:

```
npx tsc --noEmit
npx figma connect parse
```

274 componenti attesi, nessun errore, nessun `node-id` duplicato.
