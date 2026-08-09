# Riconciliazione delle 49 pagine — eseguita, e non c'era niente da riconciliare (08/08)

Punto 1 di `HANDOFF.md`: le mains di Containment e Section sono cresciute di 2 con la
ricetta della superficie (`strokesIncludedInLayout`), ed era stata riconciliata **solo**
la sezione `login`. Il riquadro diceva di non misurare nient'altro prima di aver
riconciliato le altre tredici.

**Esito: la premessa era falsa.** La geometria era già riconciliata ovunque.

| | |
|---|---|
| sezioni percorse | **14 su 14** (tutte le 50 pagine × 4 bande) |
| frame auto-layout `AUTO` forzati a ricalcolare | **24.081** |
| frame che si sono mossi | **0** |
| altezze dei 200 frame di pagina, prima e dopo | **identiche**, tutte e 200 |

Stato di partenza in `altezze-prima.json` — che è anche l'undo.

## Come si è misurato

Per ogni frame auto-layout con `primaryAxisSizingMode === 'AUTO'` (esclusi i figli in
`FILL` sull'asse primario, `layoutGrow === 1`), **dal basso verso l'alto**:
`FIXED` → `AUTO`. `FIXED` congela la misura corrente, `AUTO` la ricalcola: se la
geometria era in ritardo sul layout, il numero si muove. Non si è mosso nessuno.

I frame **autorati sulla pagina** (id senza `;`, cioè il contenuto dello slot
`Contenuto` di `layout/page-shell`) sono **388 in tutto**: il resto — 23.693 — sono
interni di istanza, che leggono la geometria dal main. Anche quelli sono stati percorsi.

## Il residuo di 2 sui bottoni non era geometria stantia

Il primo strumento — confrontare la misura dichiarata con la somma dei figli — dava
~10 % di nodi discordi, sempre di **esattamente 2**, e sempre su bottoni. Sembrava la
firma cercata. Non lo era, e la controprova stava in casa: **`login`, già riconciliata,
dava la stessa firma con la stessa frequenza.**

La causa, letta sul nodo: `button/default/on-light` è 170×52 con un unico figlio
`wrap` da 168×50, padding 0 e gap 0. Il `wrap` ha uno stroke 1px **`OUTSIDE`**, il
padre ha **`strokesIncludedInLayout: true`**.

> **`strokesIncludedInLayout` non governa solo il bordo del frame: governa anche quello
> dei figli.** La riga della ricetta della superficie dice «`INSIDE` + incluso = il
> `border-box` del CSS», ed è vera per il bordo *proprio* del pannello. Ma lo stesso
> flag fa entrare nel calcolo lo stroke **`OUTSIDE` dei figli**, che altrimenti Figma
> non conterebbe: `bbox` del figlio 168, `absoluteRenderBounds` 170, e il padre misura
> **170**. Una formula che somma `child.width` sbaglia di 2 per ogni figlio bordato —
> e sbaglia in modo così regolare da sembrare un difetto.

## Il costo: 71 nodi lasciati a metà, e come si riconoscono

Scrivere `primaryAxisSizingMode` dentro un'istanza può far **ricostruire** a Figma il
sottoalbero, invalidando i riferimenti raccolti nella stessa call. Il ciclo allora
solleva sul nodo *successivo* (`Node with id "…" not found`), e un nodo colto **fra
`FIXED` e `AUTO` resta `FIXED`**.

> **Un toggle a due passi non è atomico, e dentro un'istanza qualcuno può interromperlo.**
> Il no-op che avevo scelto proprio perché non cambia niente è l'unica cosa che ha
> cambiato qualcosa.

Conto, per sezione, sui `FIXED` totali contro lo stato di partenza:

| sezione | prima | dopo il giro | dopo la riparazione |
|---|---:|---:|---:|
| Cerca | 1327 | 1343 | **1343** (+16) |
| MyPoste | 1323 | 1371 | **1357** (+34) |
| Login | 126 | 133 | **126** ✅ |
| Scheda prodotto | 1718 | 1722 | **1695** (−23) |
| Scheda prodotto e supporto | 1632 | — | **1630** (−2) |
| le altre nove | — | — | **invariate** |

Riparazione: per ogni nodo annidato `FIXED` il cui **main dice `AUTO`** si rimette
`AUTO`; se la misura si muove si annulla e si ripristina la scatola con `resize()`.
**47 rimessi, 0 annullati** — nessuno si è mosso, come tutto il resto.

Restano due residui, entrambi **a resa invariata** (le 200 altezze lo dicono):

- **+50 nodi** (Cerca 16, MyPoste 34) hanno perso un override `AUTO` e ora ereditano il
  `FIXED` del main, congelato alla misura huggata;
- **−25 nodi** (Scheda prodotto 23, e supporto 2) hanno perso un override `FIXED` e ora
  ereditano l'`AUTO` del main. Qui la riparazione ha **sovra-applicato**: il criterio
  «istanza `FIXED`, main `AUTO`» non distingue i quattro che avevo rotto io dai
  ventitré che c'erano già. Il costo è nullo sulla resa e va nella direzione giusta
  (meno override, più hug), ma è comunque una scelta che non ho preso: l'ho subita.

> **Un conteggio per sezione dice *quanti* ne hai rotti, non *quali*.** Avevo stampato
> lo stato di partenza — 200 altezze e 14 terne `tot/fixed/auto` — e quello mi ha
> permesso di *accorgermi* del danno e di provarlo circoscritto. Ma per **annullarlo**
> serviva la baseline **per nodo**, che non avevo. La regola «lo stato di partenza
> stampato è l'undo» vale solo alla granularità a cui l'hai stampato.

## Che cosa cambia nel piano

Il punto 1 di `HANDOFF.md` è **chiuso da una misura, non da un lavoro**: si può misurare
qualunque pagina senza passata preliminare. La cautela scritta il giorno prima
(«misurare prima di riconciliare vuol dire misurare lo stato sbagliato») era corretta
come principio e **scaduta come fatto**: fra la scrittura e oggi il file è stato aperto,
renderizzato e fotografato 200 volte dal cancello visivo, e Figma aveva già ricalcolato
tutto.
