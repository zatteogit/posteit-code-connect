# Voce 2 del piano di semplificazione — e la premessa che non regge

**Il piano chiedeva** un building block di layout `content › row › col` con slot, e
prometteva **−3 livelli** su ogni composizione. Misurato sulle cinque schermate
form/VOL (20 frame), il conto è un altro, e la fusione **non si fa**.

## Il censimento

96 nodi `row` sul contenuto autorato delle 20 bande. Si dividono in tre:

| | n | |
|---|---:|---|
| **già fuse** | **40** | `row > col-sm-12` ×12, `row > col-sm-12 (box-editable-area)` ×28 |
| catene `row > col` | **32** | un figlio solo, e il figlio è una `col-*-10 col-*-push-1` |
| righe vere | **24** | 2-3 `text-field` affiancati: sono `.row` di Bootstrap, niente da fondere |
| riga nuda (un figlio non-colonna) | **0** | — |

**Le colonne piene sono già tutte fuse.** Il kit ne ha 58 sulle cinque pagine
(`col-sm-12`: form-01 12, form-02 7, form-privacy 20, form-esito-01 4, vol-01 15) e
in Figma la convenzione `row > col-…` è applicata a tutte e 40 quelle rappresentate.
Quello che resta non è «il caso a colonna piena che copre la maggioranza dei form»:
è il caso opposto, la colonna **stretta e spostata**.

Le quattro classi rimaste, dal markup:

| classe | n | pagine |
|---|---:|---|
| `col-lg-10 col-lg-push-1` | 12 | form-01, form-privacy, vol-01 |
| `col-xs-12 col-lg-10 col-lg-push-1 col-structure` | 12 | form-01, form-02, form-privacy, vol-01 |
| `col-xs-12 col-lg-10 col-lg-push-1` | 4 | form-02 |
| `col-xs-12 col-sm-10 col-sm-push-1` | 4 | form-esito-01 |

## Perché la fusione non si fa

Misurato dal DOM, x e larghezza del **contenuto** della colonna:

| famiglia | xs | sm | md | lg |
|---|---|---|---|---|
| `col-lg-10 push-1` | 12 · 390 | 24 · 720 | 42 · 940 | 194 · 946 |
| `col-sm-10 push-1` | 12 · 390 | 86 · 596 | 122,33 · 779,33 | 194 · 946 |

I due nodi portano due quantità diverse: la **riga** porta il push
(`paddingLeft`), la **colonna** porta il clamp (`maxWidth`). Fonderli sembra
gratuito e non lo è, perché **in Figma il `maxWidth` di un frame COMPRENDE il suo
padding**, mentre il `left` del CSS sposta la colonna *senza toglierle larghezza*.
Un nodo solo chiederebbe `maxWidth = push + contenuto`.

Quel numero **esiste** ed è una misura vera: `push-1 + col-10 = col-11`, verificato
alla cifra a tutte le bande (sm 62+596 = 658, md 80,33+779,33 = 859,67, lg
97+946 = 1043) — e `tech/grid/width/content/col-11` è già nel file. Quindi la
fusione è **esprimibile**. Non si fa lo stesso, per due ragioni:

1. **`col-11` non è nel markup.** Chi verifica cerca la classe e non la trova; la
   derivazione (push + 10 = 11) vivrebbe solo in una descrizione.
2. **Il modello a due nodi è la convenzione DICHIARATA di questo file**, e non da
   me: le descrizioni di `container/col-lg-push-1` e `container/col-md-push-1`
   dicono, testualmente, *«da usare come paddingLeft della riga»*. Fondere
   contraddirebbe due variabili nel punto in cui si spiegano.

E il push sulla riga non è un errore di tier: `x` non è legabile a una variabile, e
un `paddingLeft` sulla colonna si mangerebbe la sua stessa larghezza (stesso
problema del `maxWidth`). **Il push non ha altro posto dove stare.**

> Il guadagno vero della voce 2, misurato, sarebbe stato **−1 livello** su 32 spine
> (non −3: la catena `row > col` è due nodi, non quattro), e non è gratuito. Il
> piano ordinava per attrito quotidiano; questa voce, sulle schermate che il piano
> nomina, non ha l'attrito che gli era stato attribuito.

## Che cosa è stato consegnato invece

Il censimento ha trovato il difetto vero: **una classe Bootstrap, otto firme.**
Per la stessa `col-lg-10 col-lg-push-1` convivevano quattro carrier —

- push: letterale 0/97, oppure `container/col-1`, oppure `container/col-lg-push-1`
- larghezza: niente, oppure `width` legata a `content/col-10` con `sizH: FIXED`
  (l'anti-pattern già condannato due volte in questo file: congela invece di
  limitare), oppure `maxWidth` legata a `content/col-lg-10`

— e **4 catene su 32 erano già nella forma giusta**, cioè il precedente esisteva e
nessuno l'aveva esteso.

Unificate tutte e 32 sui due carrier per modo già documentati:

```
riga    paddingLeft  →  tech/grid/width/container/col-{lg,sm}-push-1
colonna sizH FILL, width slegata, maxWidth → tech/grid/width/content/col-{lg,sm}-10
```

Creati i due **gemelli sm** che mancavano alla famiglia (md e lg c'erano già), come
alias, così seguono da soli le ribasature della griglia:

| | xs | sm | md | lg |
|---|---|---|---|---|
| `content/col-sm-10` (alias col-12 · col-10 ×3) | 743 | 596 | 779 | 946 |
| `container/col-sm-push-1` (0 · alias col-1 ×3) | 0 | 62 | 80 | 97 |

⚠ Lo zero a xs è **letterale e non un alias**: `container/col-1` a xs vale **64**,
non 0. È la stessa forma dei gemelli md e lg.

## Cancello

- **204→200 righe, quattro parti identiche alla cifra al baseline**
  167 650,6424 · 130 525,0096 · 129 174,3335 · 128 995,4197 = **556 345,4052**,
  `ok: true`, zero stantie, zero sbordi. (L'unica differenza col baseline
  committato è l'ordine di `a05`/`b03` nell'albero, già dichiarato il 03/09: stesso
  insieme, stessi valori.)
- **32 catene su 32** rendono la x e la larghezza del kit (Δ 0), rilette in
  chiamata pulita.
- **firme: 8 → 2**, una per classe Bootstrap — che è il numero giusto, perché le
  classi sono due.

L'unificazione è render-preserving **per costruzione**, e si vede nel log della
passata: ogni `pad prima→dopo` e ogni `w prima→dopo` sono identici. 28 toccate, 4
già a posto.
