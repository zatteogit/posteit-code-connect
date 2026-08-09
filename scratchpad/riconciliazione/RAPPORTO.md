# Riconciliazione delle 49 pagine — eseguita (08/08)

Chiude il **passo 1** del punto di ripresa lasciato dalla sessione `login`
(«le mains di Containment e Section sono cresciute di 2 con la ricetta della
superficie, ho riconciliato solo la sezione `login`; sulle altre le istanze
possono leggere geometrie vecchie»).

Stato di partenza in [`baseline-08-08.tsv`](baseline-08-08.tsv), stato finale in
[`dopo-08-08.tsv`](dopo-08-08.tsv) — **164 frame di pagina**, tutti già
`VERTICAL/AUTO` (o `HORIZONTAL/AUTO` per i due contenitori a griglia di Form e
MyPoste). Il baseline è stato stampato *prima* di scrivere: è anche l'undo.

## Che cosa è stato fatto

Per ogni frame di pagina, tutti i discendenti auto-layout raccolti e ordinati
**dal più profondo al meno profondo**, e su quelli con `primaryAxisSizingMode`
già `AUTO` un **giro FIXED → AUTO**, che è ciò che forza Figma a ricalcolare la
scatola invece di riusare quella in cache. **~18.800 frame** toccati su
**160 frame di pagina** (i 4 di `login` erano già stati fatti).

## Esito: 148 frame fermi, 16 mossi, tutti in accorciamento

| pagina | banda | prima | dopo | delta |
|---|---|---|---|---|
| `brand` | sm | 10580 | **9668** | **−912** |
| `brand` | md | 9320 | **8408** | **−912** |
| `brand` | lg | 8006 | **7358** | **−648** |
| `gamma` | xs | 6282 | **6138** | **−144** |
| `gamma` | sm | 4289 | **4217** | −72 |
| `gamma` | md | 4213 | **4141** | −72 |
| `brand` | xs | 11327,03 | **11255,03** | −72 |
| `cerca-risultati` | xs · sm · md | 4097 · 2721 · 2737 | **4073 · 2697 · 2713** | −24 ×3 |
| `menu` | xs · sm | 2425 · 1719 | **2401 · 1695** | −24 ×2 |
| `scheda-default` | xs · sm · md · lg | 10410,76 · 8348,21 · 8084,91 · 7857,35 | **10386,76 · 8324,21 · 8060,91 · 7833,35** | −24 ×4 |

**Somma −3048. Tutti e sedici i delta sono multipli esatti di 24**, e nessuno
cresce. Cinque pagine su cinquanta portavano gioco fantasma; le altre
quarantacinque erano già coerenti.

## Le verifiche, e perché servivano tutte e tre

1. **Nessuno sbordamento creato.** Sulle pagine mosse il peggior sbordamento è
   **7,5px** su `label-wrap`, e compare identico sulle pagine **non** mosse. Non
   è una conseguenza: è il **main** `.atom/top-menu-item` (page Navigation,
   `label-wrap` alto 31), dove il difetto esiste già. → voce nuova, sotto.
2. **Coerenza interna.** Dopo il giro, sulle pagine mosse e sui controlli, ogni
   frame `VERTICAL/AUTO` misura la propria somma di contenuto: il residuo
   peggiore è **esattamente 2**, sempre su nodi chiamati `wrap`. Non è
   incoerenza — è il bordo 1+1 di `strokesIncludedInLayout`, che la mia formula
   di «altezza naturale» non somma. `login`, riconciliata dalla sessione
   precedente, dà **0 su 31**.
3. **Contro il kit.** Misurate le altezze del kit per le pagine mosse
   (`altezze-kit.mjs`): `brand` e `gamma` erano **troppo alte** e si sono
   avvicinate parecchio (brand sm 10580 → 9668 contro un kit di **5401**);
   `scheda-default` e `menu` sono **troppo corte** e i −24 le allontanano di
   pochissimo. Il verdetto non è però «più vicino al kit»: è **«il frame ora
   dichiara ciò che contiene»**, e le due pagine corte restano corte per la
   ragione già a catalogo (sei blocchi interi assenti in `scheda-default`, il
   pannello flyout assente in `menu`).

## Tre cose imparate

> **Un campione di due pagine su cinquanta non è un campione, è un aneddoto.**
> Le prime due pagine provate — `appuntamenti-home` e `hub-indice`, 259 frame —
> non si sono mosse di un pixel, e stavo per dichiarare l'intero passo un no-op.
> Le cinque pagine che avevano davvero gioco erano altre. *Quando il costo di
> eseguire è meccanico e il costo di sbagliare la dichiarazione è una voce falsa
> in un documento di consegne, si esegue tutto e si riporta il delta.*

> **Tre rilevatori di «geometria stantia» falliti prima di quello giusto**, e
> tutti e tre per lo stesso motivo: misuravano una quantità che *dipende da
> altro*. (a) altezza naturale contro dichiarata → un figlio `FILL` o
> `SPACE_BETWEEN` la rende priva di senso; (b) la stessa cosa sul solo asse
> verticale → una cella Bootstrap **fissa per scelta** non è stantia; (c)
> istanza contro main → i main rendono al **modo di default della collection**,
> quindi metà delle differenze sono responsive e non staleness. Il rilevatore
> che ha funzionato non misura niente: **scrive e guarda se qualcosa si muove**.
> Con il baseline stampato prima, è anche l'unico reversibile.

> **La firma «tutti multipli di 24» dice che non è deriva.** Prima di chiamarla
> tale va cercato il vincolo che la produrrebbe di proposito: 24 è il gutter
> Bootstrap (12+12) e l'`itemSpacing` più comune del file. Il gioco fantasma è
> **un intervallo contato e non reso**, ripetuto — 38 volte su `brand` sm. Che
> le altre 45 pagine siano a zero dice che non è una proprietà del modello.

## Voce nuova aperta da questo giro

**`.atom/top-menu-item` sborda di 7,5px sul main** (page Navigation,
`label-wrap` 3076:9578 e gemelli, alto **31**, `clipsContent: false`). Il kit dà
alla voce di menu `16/32 semibold`, quindi la scatola dovrebbe essere **32** e
il testo starci dentro. Presente su tutte e sei le varianti misurate e su ogni
istanza dell'header, cioè su tutte e 50 le pagine. **Non misurata kit-side in
questo giro** — è un rilievo, non ancora una diagnosi.

## Come si rifà

```
node scratchpad/riconciliazione/altezze-kit.mjs brand,gamma,menu,scheda-default 414,768,1024,1334
```

Lato Figma: raccogliere i discendenti auto-layout di un frame di pagina, ordinare
per profondità decrescente, e su quelli `AUTO` fare `FIXED` → `AUTO`
**risolvendo l'id a ogni passo** (`getNodeByIdAsync`) — scrivere dentro
un'istanza annidata **rigenera gli id dei fratelli**, e una lista di riferimenti
raccolta in anticipo fa fallire la chiamata a metà. Con gli id risolti volta per
volta i «mancanti» si contano e si saltano: **~530 su 18.800**, tutti in
sottoalberi di istanze.
