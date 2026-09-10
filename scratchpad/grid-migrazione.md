# Le righe e le colonne delle pagine di esempio, sostituite (09/09)

Passo 2 della voce 65 di `RESIDUI.md`. Le pagine di esempio disegnavano il proprio guscio di
griglia a mano: frame chiamati `row`/`col-*` con l'auto-layout impostato a mano, invece di
istanze di `.grid-row` (17982:72) e `.grid-column` (17982:61), che esistono su Layout da
tempo. Questo giro ne ha sostituiti **471** — 282 colonne e 189 righe — su tutte e 204 le
bande, e il cancello delle altezze **non si e' mosso di un centesimo**.

## Il cancello

Quattro parti, impronte identiche riga per riga al baseline committato:

| parte | impronta | somma |
|---:|---:|---:|
| 0 | 1451243761 | 207 469,8377 |
| 1 | 3716707128 | 158 823,5955 |
| 2 | 1553767267 | 156 673,8374 |
| 3 | 3976820568 | 155 964,4236 |

Totale **678 931,6942**, 204 frame, `ok: true`, **zero stantie** e **zero sbordi** su tutte e
quattro. E non e' solo la verifica finale: la passata **contiene la propria guardia** — legge
l'altezza del frame di pagina prima e dopo ogni singola sostituzione e **solleva** se cambia di
piu' di un centesimo. Su 471 sostituzioni non e' mai scattata. *Su una passata strutturale la
verifica non e' il totale a fine giro: e' il delta per nodo, calcolato dallo script che scrive.*

## Che cosa e' stato sostituito, e che cosa no

Il predicato accetta un frame **autorato di pagina** (entrando in un'`INSTANCE` il contenuto e'
del main; si torna di pagina solo attraversando uno `SLOT`) il cui nome comincia per `row`/`col`
e che sia **neutro**: nessun padding, nessun morsetto, nessun legame a variabile, nessuna
vernice, allineamento a `MIN`, `FILL`/`HUG`, gap 0 per le colonne e 24 per le righe. Tutto cio'
che porta un valore proprio resta fuori, perche' l'istanza non potrebbe riceverlo.

**Residuo: 2470 frame grezzi**, classificati per il motivo che li esclude — e la classificazione
e' il piano del lotto successivo, non un elenco di scarti:

| motivo | n | |
|---|---:|---|
| padding | 1459 | il gutter o un rientro che l'istanza non porta |
| `row` con gap ≠ 24 | 259 | 208 a gap 0, 42 a 16, 5 a 8, 4 a 12 |
| morsetto (`min`/`maxWidth`) | 207 | |
| `sizH` FIXED / HUG | 202 | larghezza congelata |
| legami a variabile | 188 | gia' cablati: sono i piu' vicini a essere migrabili |
| allineamento ≠ MIN | 71 | |
| `sizV` FIXED / FILL | 32 | |
| `col` con gap ≠ 0 | 26 | |
| counterAxisSpacing ≠ 0 | 15 | |
| figlio `FILL` verticale | 4 | v. sotto |
| **ciclo** | **4** | v. sotto |
| altri | 4 | |

## Il limite strutturale: 4 casi non migrabili

**Figma rifiuta di mettere un'istanza di un componente dentro un'istanza dello STESSO
componente** — *«Cannot move node. Doing so would create a parenting cycle»*. Quindi una colonna
dentro un'altra colonna, o una riga dentro un'altra riga, non si possono migrare tutte e due:
o si migra quella esterna, o quella interna. Riga dentro colonna e colonna dentro riga vanno
benissimo — sono componenti diversi.

Sono **4 casi, tutti su `ui-elements-form — xs`**, tutti colonna-dentro-colonna. La guardia sta
nella passata: prima di sostituire, si verifica in tutte e due le direzioni — il candidato e'
**dentro** un'istanza della stessa famiglia? ne **contiene** una? — e in entrambi i casi si
salta. Senza quella guardia la chiamata solleva e, essendo transazionale, annulla anche le
sostituzioni riuscite prima.

## Il figlio `FILL` verticale, escluso di proposito

Un figlio con `layoutSizingVertical: FILL` dentro un genitore `HUG` collassa appena la
sostituzione aggiunge un livello (il contenuto passa dentro lo SLOT). Sono 4 casi, esclusi dal
predicato — non un difetto: e' che quella combinazione non sopravvive al cambio di profondita'.

## Tre trappole dell'API, pagate qui

> ⚠ **Dopo una scrittura dentro un'istanza annidata, ricamminare lo stesso frame nella STESSA
> chiamata da' proxy stantii** — `The node with id "I…;…;…" does not exist` su un nodo che
> esiste. E **ri-risolvere il frame di pagina per id non aiuta**: `getNodeByIdAsync` restituisce
> un albero **in cache**, cioe' la cache dei nodi vale per l'intera chiamata, non per il
> riferimento. Provato due volte (una ricamminando da `f`, una ri-risolvendo per id): stesso
> errore. La forma che regge e' **una sostituzione per frame di pagina per chiamata** — i frame
> sono sottoalberi disgiunti, quindi una passata ne fa tanti quanti sono i frame con un
> candidato. Costo: il giro si e' chiuso in ~120 chiamate invece di poche decine.

> **Una scatola letta PRIMA della scrittura puo' essere un valore mai ricalcolato, e la firma e'
> che sia internamente impossibile.** Tre volte la sostituzione ha prodotto un `divergenti` che
> non era un difetto: due celle `FILL` a peso uguale che misuravano 335 e 311 (una ripartizione
> che quel layout non puo' produrre — dopo davano 323 e 323, cioe' `323+24+323 = 670`, la riga);
> e **743**, che e' il tetto della banda xs, che compariva su bande md e lg. In tutti e tre i
> casi il valore nuovo seguiva la banda e **l'altezza del frame non si era mossa**: la guardia
> per-frame e' cio' che distingue «scatola stantia che si ricalcola» da «regressione».

> ⚠ **Un `use_figma` che risponde «An unexpected error occurred» PUO' aver applicato tutto** —
> decima occorrenza in questo progetto. Successo nella terzultima passata: il censimento dei
> residui ha mostrato che le tre sostituzioni erano andate a segno. *Dopo un errore si rilegge
> lo stato, non si ri-esegue.*

## Il nome del grezzo si conserva

La passata copia il nome del frame grezzo sull'istanza. In questo file il nome porta le classi
del kit (`col-structure`, `row-space row-fix`, `col-md-10 col-md-push-1`), che sono l'ancora:
perderle avrebbe reso i 471 nodi irreperibili a ogni censimento successivo, e la migrazione
sarebbe costata un'informazione invece di aggiungerne una.
