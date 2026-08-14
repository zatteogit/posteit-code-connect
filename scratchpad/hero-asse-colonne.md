# L'asse `colonne` su `hero/intro` (13/08)

Decisione dell'utente: **un asse variante** per la colonna di `b03`, che il kit vuole `col-lg-6`
mentre Figma legava `content/col-5` sul main condiviso. Eseguito — e la misura ha allargato la
voce prima di eseguirla.

## Quanti valori servono davvero

Misurato dal DOM su **12 pagine concept × 3 larghezze** (`scratchpad/hero-cols-kit.json`):
a **sm e md tutte e dodici sono identiche** (310/434 e 401,66/562,33). **L'asse morde solo a
lg**, e li' ci sono **tre** ripartizioni, non due:

| valore | pagine | a lg, col gutter | di contenuto | somma |
|---|---|---|---|---|
| `5+7` (default) | a01, a02, a05, a06, b01, b02, b04, menu — **8** | 485 / 679 | 461 / 655 | 1140 = riga |
| `5+6` | **a03, a04** | 485 / 582 | 461 / 558 | **1043**, restano 97 vuoti |
| `6+6` | **b03, b05** | 582 / 582 | 558 / 558 | 1140 = riga |

Tre cose che la voce di partenza non diceva:

1. **`b05` sta con `b03`** — anch'essa `col-lg-6` su entrambe le colonne.
2. **L'asse serve anche a `concept=a`**: `a03` e `a04` hanno
   `col-sm-7 col-sm-pull-5 **col-lg-6** col-lg-pull-5` sul testo, ma la colonna immagine resta
   `col-5`. Cambia **una sola** colonna.
3. **Su `a03`/`a04` la riga non si chiude**: 485+582 = 1067 su 1164, **97px vuoti**. Non e' un
   errore di misura — le colonne Bootstrap flottano e non devono riempire la riga. Un modello
   che le forzasse a sommare 12 sarebbe piu' «pulito» e sbagliato.

⚠ `a05` dichiara `col-lg-7`: e' una **ripetizione** del valore di sm, non un cambio. Conta come
default.

## Come e' stato costruito

Asse `colonne` aggiunto rinominando le 12 varianti (`, colonne=5+7`), poi **due** varianti nuove
clonate dalle rispettive `lg`: `lg, concept=b, colonne=6+6` e `lg, concept=a, colonne=5+6`.
Matrice **sparsa** — xs, sm e md esistono solo col default, perche' li' non serve altro.

Larghezze legate al token esistente **`tech/grid/width/content/col-6`** (558 a lg): nessun numero
nuovo.

## Cancelli

- **Colonne contro il kit: 36 confronti su 36 a delta 0** (12 pagine × sm/md/lg), con la
  ripartizione giusta per ognuna: 32 `5+7`, 2 `5+6`, 2 `6+6`.
- **Altezze**: **2 frame mossi su 200**, ed entrambi **verso** il kit —
  `a03|lg` da −191 a **−135**, `b03|lg` da −125 a **−69** (+56 ciascuno, il riflusso della
  colonna piu' stretta). 198 fermi, **nessuno allontanato**.
- Slot `Advantage` e titoli intatti sulle 4 pagine toccate; set finale con **6 property e 14
  varianti**.

## Tre trappole, di cui una nuova

**Nota (gia' documentata, e si e' manifestata):** clonare una variante che contiene uno SLOT
produce un **FRAME**, e il clone **perde i `componentPropertyReferences` dei discendenti** — qui
`h1` (`Titolo`), `abstract-subtitle` (`Sottotitolo`) e `Advantage`. Riparato con un confronto
generico nome-per-nome contro la variante d'origine, non a mano.

**Nuova:** **`createSlot()` crea anche una PROPERTY nuova sul set.** Ripuntare poi
`componentPropertyReferences` allo slot originale non la rimuove: resta **orfana**. Dopo le due
riparazioni il set aveva **tre** `Advantage` (`#12461:26`, `#13829:17`, `#13829:35`), e un
consumatore avrebbe visto tre slot. Trovata solo perche' ho riletto
`componentPropertyDefinitions` dopo aver scritto la descrizione. Rimosse con
`deleteComponentProperty`, previa guardia che nessuno SLOT le citasse — tutte e 14 le varianti
puntavano gia' all'originale.

**Nuova, minore:** `slotSettings` **non e' una proprieta' del nodo SLOT** (*no such property on
SLOT node*): sta sulla definizione della property, quindi non va copiata quando si ricostruisce
uno slot.

> **Una guardia su un totale assoluto genera falsi allarmi; quella sulla FORMA no.**
> `getInstancesAsync()` ha dato **98** prima della rinomina e **170** subito dopo, sullo stesso
> file: il conteggio dipende da quali page sono caricate, e raddoppia i nodi che vivono nello
> slot di un'istanza. La mia guardia `!== 98` ha bloccato la scrittura — giustamente, perche' non
> sapevo perche' — ma il controllo che decide e' **per variante**: riletto, era 98 identico voce
> per voce. *Quando un totale salta e la ripartizione no, a essere cambiato e' il contatore.*
