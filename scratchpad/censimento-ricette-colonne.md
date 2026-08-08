# Quante variabili servono davvero per il wrap (08/08)

Risposta al punto 1: **censire le ricette di colonna del kit prima di creare le
variabili**, invece di crearne una per ogni caso che capita sotto mano.

Strumento: `tools/gate/censimento_ricette.py` (rieseguibile, nessuna dipendenza —
legge il markup, non il DOM). È legittimo leggere il markup perché `col-*` è una
classe **statica**: quello che il DOM aggiunge — equalizzazione, JS — non cambia
*quante* colonne stanno su una riga a una data banda.

Definizione di cella, scelta per non essere ambigua: **figlio diretto di un `.row`
che dichiara una `col-(xs|sm|md|lg)-N`**. I figli senza `col-*` (clearfix, wrapper)
non sono colonne. Cascata Bootstrap risolta xs→sm→md→lg.

```
file letti            : 202
ricette distinte      : 95
righe con >=2 colonne : 380
  stabili (stesso n. di colonne a ogni banda) :  103  -> nessuna variabile
  MISTE  (figli di larghezza diversa)         :  158  -> FILL non basta, servono larghezze
  che CAMBIANO n. colonne, figli uguali       :  119  -> variabile di wrap
```

## Le righe che vogliono una soglia di wrap: cinque coprono il 92%

| transizione (xs/sm/md/lg) | righe | cumulata |
|---|---:|---:|
| `1/2/2/2` | 66 | 55,5% |
| `1/3/3/3` | 23 | 74,8% |
| `1/2/3/3` | 14 | 86,6% |
| `1/2/4/4` | 7 | 92,4% |
| `1/1/2/2` | 4 | 95,8% |
| `1/1/3/3` · `1/2/2/3` · `2/4/4/4` · `1/4/4/4` | 5 | 100% |

**Cinque variabili di soglia coprono 110 righe su 119.** Le quattro code sono una o
due righe ciascuna e si trattano a mano — o non si trattano affatto, se la riga sta in
una pagina sola.

> **La ricetta ha una regolarità che non avevo previsto: la prima cifra è quasi sempre
> `1`.** 118 righe su 119 impilano **tutto** a xs. Non è una coincidenza di
> contenuto, è aritmetica di banda: due mezze colonne chiedono `2×360+24 = 744` contro
> un tetto xs di **743**. Quindi la soglia a xs **non dipende dalla ricetta**: è sempre
> `tech/grid/width/content/col-6`, e una soglia sola serve tutte e cinque le variabili.
> Da sm in su la soglia è `content/col-N` con l'N della ricetta.

L'unica eccezione è `2/4/4/4`, **una riga**: a xs resta a due colonne perché le celle
sono strette. Si guarda a mano.

## La classe che le variabili di wrap **non** risolvono: 158 righe miste

Sono le righe con figli di larghezza diversa — `5+7`, `9+3`, `8+4+12`. Lì `FILL` è
sbagliato per costruzione: l'auto-layout distribuirebbe in parti uguali. Servono
**larghezze esplicite per modo**, legate a `tech/grid/width/content/col-N` — che è
esattamente l'idea dell'utente delle «variabili per undici, dieci, nove».

Ma il taglio utile è un altro, e alleggerisce il lavoro:

```
miste totali            : 158
  uguali a xs (12+12…)  : 122     -> a xs FILL basta; le larghezze servono solo da sm
  già miste a xs        :  36
```

**Su 122 righe su 158 la banda xs non chiede niente**: tutte le celle sono `col-xs-12`,
cioè larghezza piena. Le larghezze esplicite servono da sm in su.

Larghezze effettivamente usate dalle righe miste, per banda (celle, non righe):

| banda | col-N che compaiono |
|---|---|
| xs | 6 (62), 12 (33), 5·7 (7 ciascuno), 2·10 (2), 4·8·9 (1) |
| sm | 12 (77), 4·6 (68), 7 (45), 5 (42), 8 (28), 3 (19), 9·10 (12), 2 (2) |
| md | 4 (69), 12 (58), 2 (46), 5·7 (45·43), 8 (38), 3 (33), 6 (27), 9 (19), 10 (15), 1 (9) |
| lg | 4 (67), 12 (58), 2 (51), 5 (45), 7 (40), 8 (33), 6 (32), 9 (25), 3 (28), 10 (14), 1 (9) |

Cioè: da md in su **la tabella `content/col-1…12` serve quasi tutta**. Non c'è un
sottoinsieme piccolo da cui partire, e la famiglia `tech/grid/width/content/*` esiste
già completa — quindi il lavoro non è *creare* variabili, è **legarle**.

Le dieci forme miste più frequenti (xs · sm · md · lg):

```
  16 ×  12+12 · 5+7 · 5+7 · 5+7
  12 ×  12+12 · 7+5 · 7+5 · 7+5
  10 ×  12+6+6+6 · 12+4+4+4 · 6+2+2+2 · 6+2+2+2
   6 ×  12+12 · 3+9 · 3+9 · 3+9
   6 ×  12+12 · 12+10 · 12+10 · 12+10
   5 ×  12+12+12 · 12+12+12 · 10+12+12 · 10+12+12
   5 ×  12+12 · 9+3 · 9+3 · 9+3
   5 ×  12+6+6 · 12+6+6 · 8+4+12 · 8+4+12
   4 ×  7+5 · 8+4 · 8+4 · 8+4
   4 ×  12+12 · 7+5 · 7+5 · 6+6
```

`5+7` e `7+5` insieme fanno **28 righe**: è la forma più comune del kit dopo il wrap
semplice, ed è una coppia sola da modellare bene.

## Cosa ne discende, in ordine

1. **Cinque variabili di soglia** `tech/grid/wrap/min-width/<ricetta>` — la prima
   (`sm-6-md-3`) esiste già dalla prova dell'08/08. Tutte con `content/col-6` a xs.
2. **Le 122 righe miste che a xs sono piene**: FILL a xs, larghezza legata da sm.
3. Le 36 già miste a xs si guardano una per una.
4. Le 103 righe stabili non chiedono niente: sono già a posto o lo saranno col FILL.

> **Il numero che sposta la stima non è 380, è 103.** Più di una riga su quattro non ha
> bisogno di nessuna variabile, e prima del censimento le avrei toccate tutte. Un
> censimento serve tanto a dire *dove* lavorare quanto a dire **dove non lavorare**.

## Un limite dichiarato

Il censimento conta le righe **nel markup**, non le occorrenze rese: una riga dentro un
include usato da 30 pagine pesa 1. Va bene per dimensionare *quante variabili* servono
(la domanda posta), e **non** va bene per dare priorità fra le righe — per quello serve
pesare per numero di pagine che includono il file.
