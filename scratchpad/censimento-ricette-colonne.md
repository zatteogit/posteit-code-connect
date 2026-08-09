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

## E il limite «o wrap, o equalize»? Non è superato — ma non morde

Domanda dell'utente. La risposta onesta è in due tempi.

**In teoria il limite resta e non è superabile con `WRAP` + `FILL`**: sono due modelli
di *scoping* diversi. Figma pareggia **per riga di wrap**; il kit pareggia **per gruppo
del selettore**, anche fra elementi su linee visive diverse. Finché una riga sta su una
linea sola i due coincidono; appena va a capo divergono, e nessuna combinazione di
proprietà di auto-layout li riconcilia.

**In pratica, su questo kit, i casi in cui morde sono zero.** Il sorgente distingue due
famiglie, e il commento dell'autore lo dichiara (`utilita.js:358`):

```
/* ciclo equalize su elementi di una stessa riga ----- equalize(".equalize* .panel-cards") */
```

| famiglia | dove | scoping | casi che vanno a capo da sm |
|---|---|---|---:|
| 14 scope **numerati** via `equalizeCycle` | `start-script.js:20-33` | per riga, a mano | **0** |
| 4 selettori **globali** (`.equalize`, `-1`, `-2`, `-3`) | `start-script.js:14-17` | nessuno | 2 file, v. sotto |

- **Gli scope numerati sono per riga per convenzione, e la convenzione regge.**
  Raggruppando le celle per *numero* (non per famiglia) e contando le linee visive a
  sm·md·lg: **zero** scope ha i membri su più di una linea. Il per-riga di Figma non è
  un'approssimazione, è la stessa cosa. Attenzione al falso positivo: le quattro celle
  di `assistenza-chiamaci` portano `equalize-wrap-1…4`, cioè **quattro gruppi da uno**,
  non un gruppo su quattro righe — contarle insieme fa apparire un conflitto che non c'è.
- **I due globali multi-riga**: in `login` i due `.equalize` sono le due pillole
  `col-sm-6` + `col-sm-6`, cioè **affiancate** — una linea sola, Figma le pareggia
  esatte. In `pills-light-posteid.html` no, ed è l'unico caso vero.

**L'unico caso non riproducibile non è un conflitto col wrap: è di annidamento.**
In `pills-light-posteid.html` `.equalize-1` sta su tre elementi — il logo
(`col-sm-3 > .extra-service-content-logo`), la cella `col-sm-9`, e il `btn-container`
che è **discendente** della `col-sm-9`. Pareggiare un box con un proprio discendente non
si fa con `FILL` a nessun breakpoint, e non c'entra il wrap. È il blocco extra-service,
cioè la pillola ancora aperta di `login`: si misura lì.

> **Un antenato può stare fuori dalla finestra che stai leggendo.** Le 11 card
> `panel-cards-comparison` di `scheda-default` sono `col-sm-4` in una `.row` sola: sulla
> carta 4 linee visive in un unico gruppo globale, cioè il conflitto in forma pura. Dal
> selettore `.slick-h-scroll .slick-h-scroll-items` avevo concluso che il carosello non
> si inizializzasse («manca l'antenato»). Il DOM dice `slick-initialized` e **una linea
> sola a 414·768·992·1200**, con `min-height` uniforme — nessun wrap, nessun conflitto.
> L'antenato `.slick-h-scroll` era a riga **328**; la mia finestra partiva da 336.

## Un limite dichiarato

Il censimento conta le righe **nel markup**, non le occorrenze rese: una riga dentro un
include usato da 30 pagine pesa 1. Va bene per dimensionare *quante variabili* servono
(la domanda posta), e **non** va bene per dare priorità fra le righe — per quello serve
pesare per numero di pagine che includono il file.
