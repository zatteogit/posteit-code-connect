# Voce 6 — 124 pixel a sm su 19 pagine, e nessuna altezza li vedeva

Il piano metteva la voce 6 (le larghezze di colonna letterali) **sesta**, con la nota
«nessun guadagno per il team, ma paga sulla fedeltà». È l'unica delle prime sei che
contenesse un difetto di **resa**, ed è il più grosso trovato in questa fase.

## Come è venuta fuori

Cercando il corpo della voce 2 su tutto il file. Il predicato: per ogni catena
`row > col-N-M col-N-push-P`, calcolare la resa attesa **dalla classe** e confrontarla
con quella misurata.

```
box della riga = larghezza del nodo riga + 24     (in Figma la riga porta il CONTENUTO)
box della colonna = (M/12) × box    se la banda della classe e attiva, altrimenti box
contenuto atteso  = box della colonna − 24
x attesa          = x della riga + (P/12) × box   se la banda del push e attiva, altrimenti 0
```

⚠ **Le prime due corse del predicato erano rotte, e le due firme lo dicevano.**

1. `dw +24 / dx −12` **uniformi su 136 catene su 140**: avevo usato il box CSS della
   riga dove il nodo Figma porta il **contenuto**. Un censimento che accusa il 97 %
   della popolazione descrive il proprio predicato.
2. Poi due sole catene con `dw −161`: la mia regex prendeva la **prima** classe di
   larghezza (`col-xs-12`) invece dell'**ultima attiva** (`col-md-10`).

Col predicato pulito: **280 catene, 16 rotte**, e **14 con una firma sola**.

## Il difetto

`col-md-10 col-md-push-1` a **sm**: reso **596 con 62 di push**, dove il kit dà
**720 senza push**. Misurato sul kit (a01 a 768): `col-md-10 col-md-push-1 col-structure`
rende `x 12, w 744` → contenuto **x 24, w 720**.

La causa è il **carrier senza infisso**:

| | usato | corretto |
|---|---|---|
| larghezza | `content/col-10` = 615 · **596** · 779 · 946 | `content/col-md-10` = 743 · **720** · 779 · 946 |
| push | `component/main/col-push-1/offset` = 0 · **62** · 80 · 97 | `container/col-md-push-1` = 0 · **0** · 80 · 97 |

I due coincidono a **md e lg**, e a xs sono entrambi inerti (container fluido). Divergono
**solo a sm** — che è esattamente la firma trovata: 14 casi, tutti `@sm`.

**Perché nessuna misura lo vedeva.** Su 17 delle 19 pagine il delta contro il kit a sm
era **0**: la colonna contiene una `main-pills` alta **74** il cui contenuto non va a capo
né a 596 né a 720. Un difetto di sola larghezza non muove un'altezza finché il testo non
cambia riga — e qui non la cambia. Le altezze, le fasce e il diff a blocchi erano tutti e
tre ciechi per costruzione.

> **E per un momento la diagnosi giusta è stata quella sbagliata.** Misurando il kit su
> `a01` a 768 ho trovato una `main-pills main-pills-basic` a **x 86, w 596** — cioè
> esattamente quello che Figma rendeva — e ho concluso che il **nome** del nodo fosse
> sbagliato. Falso: su quelle pagine ci sono **due** pillole, e sono in due colonne
> diverse.
>
> | pillola | colonna del kit | resa |
> |---|---|---|
> | `tone=basic` (h 514) | `col-sm-10 col-sm-push-1` | 86 · 596 — Figma **già giusta** |
> | `tone=default` (h 74) | `col-md-10 col-md-push-1 col-structure` | 24 · 720 — Figma **86 · 596** |
>
> Il controllo che le separa non è guardare meglio il nome: è **leggere gli antenati
> nel DOM** (`.main-pills` → `div.col-sm-10.col-sm-push-1` contro
> `div.col-xs-12` → `div.row.row-fix` → `div.col-md-10.col-md-push-1.col-structure`).
> Con la diagnosi sbagliata avrei rinominato 14 nodi corretti e lasciato il difetto.

## Che cosa è stato fatto

**131 catene ricablate** sui gemelli con l'infisso, derivando il carrier **dal nome della
classe nel nodo**, con una **guardia sul markup del kit**: la classe di push dichiarata dal
nodo deve esistere davvero in quella pagina (mappa slug → classi, estratta dai 50 sorgenti).

| gruppo | n | effetto |
|---|---:|---|
| `col-md-10 col-md-push-1` con carrier senza infisso | **62** | **596 → 720 e push 62 → 0 a sm**, su 19 pagine |
| `col-sm-10 col-sm-push-1` con carrier senza infisso | 48 | zero pixel: i due carrier danno gli stessi numeri |
| `col-sm-8 col-sm-push-2` | 4 | zero pixel |
| senza nessun legame | 5 | zero pixel |
| **esclusi e dichiarati** | 12 | 8 `p-0` (il padding della colonna *è* il carrier, geometria a tutta banda) e 4 righe annidate |

Creati i quattro **gemelli** che mancavano alla famiglia, tutti per alias:

| | xs | sm | md | lg |
|---|---|---|---|---|
| `content/col-sm-10` | 743 | 596 | 779 | 946 |
| `container/col-sm-push-1` | 0 | 62 | 80 | 97 |
| `content/col-sm-8` | 743 | 472 | 619 | 752 |
| `container/col-sm-push-2` | 0 | 124 | 161 | 194 |

⚠ Lo zero a xs è **letterale**: `container/col-1` a xs vale **64** e `col-2` altrettanto.

**E il doppione aperto dal 27/08 è chiuso.** `component/main/col-push-1/offset` (0·62·80·97)
era la copia «di comodo» di `container/col-sm-push-1`, su 118 nodi in 16 schermate, e la
nota diceva: *«non ricablabile in blocco: alcuni consumatori possono essere `col-sm-push-*`,
dove il 62 a sm è giusto»*. Il pezzo che mancava era proprio la **mappa pagina → classe**:
costruita, i consumatori si separano da soli. Ora è a **zero su tutti e quattro i carrier**
(alias, stili, nodi di libreria, nodi di pagina) ed è stata **cancellata**. Variabili locali
925 → 924.

## Cancello

- **200 righe, quattro parti a delta ZERO** — 167 650,6424 · 130 525,0096 · 129 174,3335 ·
  128 995,4197 = **556 345,4052**; zero stantie, zero sbordi.
- **31 colonne `col-md` a sm rendono 720** (erano 596), e la pillola `tone=default` di
  a01 · a02 · b01 · milano-cortina sta ora a **x 24 · w 720**, il kit alla cifra; la
  `tone=basic` resta a **86 · 596**, come prima e come il kit.
- **catene disallineate: 131 → 0** (esclusi i 12 dichiarati).

> **Che le altezze non si muovano non è un effetto collaterale: è la verifica.** 17 delle
> 19 pagine erano a delta 0 contro il kit a sm, quindi se la correzione avesse cambiato
> un'altezza le avrebbe allontanate dal kit. Il delta 0 su tutte e quattro le parti dice
> insieme che la correzione è arrivata e che era quella giusta.
