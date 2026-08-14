# La sagoma `content-pattern` portata ai padri (13/08)

Voce 1 di HANDOFF, indicazione dell'utente: «vedi se e' il caso di aggiungerli ai padri».
Le 12 onde erano **frame disegnati a mano dentro lo slot di pagina**, uno per banda; il
`::after` del kit e' una proprieta' di `#content-abstract`, non della pagina.

Esito: **zero differenza di resa** — 200 altezze ferme, bordo dell'onda a delta 0 su sette
colonne, 12 onde esatte dove erano prima. Quello che cambia e' **dove vive il difetto la
prossima volta**.

## Il censimento, prima

12 frame `content-pattern ::after (bg-pattern-cyan-0N, …)`, `layoutPositioning: ABSOLUTE`,
indice 0 dello slot `Contenuto`, fratelli del blocco abstract — quindi **contenuto autorato
sulla page**, con la `x` del rettangolo calcolata a mano banda per banda
(`(larghezza − 3300) / 2`: −1266, −1138, −1050, −983).

I quattro consumatori poggiano su **tre** set diversi:

| pagina | set | pattern |
|---|---|---|
| `form-02` | `abstract/registrazione-prelogin` | `-02` |
| `assistenza-recupero-credenziali` | `abstract/default-12col` | `-01` |
| `profilo` | `abstract/default-12col` (**gli stessi main**) | `-01` |
| `index` | `abstract/my-poste` | `-01` |

## La forma scelta

Fattorizzata secondo le regole del file — *presenza → booleano, scelta → variante*:

- **`.atom/content-pattern`** (`13803:5119`), set con asse **`pattern = 01 | 02`**, che sono
  le due classi del kit. Ogni variante e' un riquadro `120` alto, `clipsContent`, senza fondo,
  col PNG **3300×800 a grandezza naturale** dentro. La novita' rispetto alle copie a mano:
  il rettangolo porta i **vincoli** `CENTER` / `MAX` invece di una `x` calcolata, cioe' *e'*
  `background-position: center bottom` — segue qualunque larghezza di banda senza aritmetica.
- un **BOOLEAN `content-pattern`** (default **false**) su ciascuno dei tre set abstract, che
  accende un'istanza dell'atomo `ABSOLUTE`, `STRETCH`/`MAX`, a **indice 0** (dietro al
  contenuto: nel kit la card sta sopra l'onda).
- le varianti **xs non contengono il nodo**: il kit spegne l'onda sotto 768
  (`background-image: none !important`, core.css:12892). Il booleano li' e' quindi **inerte**,
  ed e' scritto nella descrizione dei tre set perche' non si legga come dimenticanza.

Il default `false` e' cio' che rende la modifica sicura su `default-12col`, che ha decine di
istanze su pagine che l'onda non la vogliono: nessuna di loro cambia.

## I numeri

| cancello | esito |
|---|---|
| altezze delle 200 bande | **0 fuori tolleranza** su 200 chiavi combaciate |
| onde presenti | **12**, e sono le 12 giuste (sm·md·lg × 4 pagine), **nessuna a xs** |
| residui a mano | **0** |
| geometria contro le vecchie copie | `y`, larghezza e `x` del rettangolo **identiche** su 11 su 12 |
| bordo inferiore dell'azzurro, `form-02` lg | **delta 0** su 7 colonne contro la misura kit |

## I due residui, nominati

**Uno.** `form-02 md` e' l'unica banda il cui blocco ha altezza **frazionaria** (254,1875
contro i 254 della main), ed e' l'unica in cui l'onda non segue: resta a **254**, cioe'
**0,1875px** piu' in alto di dove stava la copia a mano. Non e' geometria stantia — il blocco
e' gia' `AUTO` sull'asse primario e il round-trip e' un no-op — ed e' l'unico caso su undici
in cui l'aggancio al fondo non e' esatto, mentre risolve correttamente anche differenze di 20
e di −108 px. La lettura piu' semplice compatibile con i dati e' che **la posizione di un
figlio assoluto risolta dal vincolo si arrotonda all'intero**, e la frazione si perde.
Sotto un quinto di pixel, causa scritta.

**Due.** `constraints` **non e' sovrascrivibile su un'istanza**
(*«This property cannot be overridden in an instance: vertical-constraint»*) — quindi la
scelta dei vincoli e' definitiva al momento in cui si costruisce la main, e non c'e' via di
uscita per istanza. Trappola nuova, da aggiungere alla lista.

## Due lezioni di metodo

> **Contare i consumatori non basta: bisogna chiedere quali di loro condividono la main.**
> «Dodici copie a mano contro nove inserimenti» e' un risparmio di tre, e da solo non
> giustificherebbe un componente nuovo. Il numero che decide e' un altro: `profilo` e
> `assistenza-recupero-credenziali` **condividono le stesse quattro main** di
> `abstract/default-12col`, che ha decine di altre istanze. Con le copie a mano quel fatto
> era invisibile; con un booleano di default `false` diventa la cosa che rende la modifica
> sicura. *Il tier giusto non si sceglie sul conto delle copie, si sceglie su chi altro
> tocca lo stesso main.*

> **Un delta costante su tutte le colonne e' la firma della sonda, non dell'oggetto.**
> Campionando il bordo dell'onda con una tolleranza di colore di ±6 uscivano **+1 su tutte e
> sette** le colonne, e sembrava uno spostamento sistematico da diagnosticare. Con la
> corrispondenza esatta di `#F2F8FF` il delta e' **0 su sette**: il ±6 catturava la riga di
> antialiasing sotto il bordo (`243,248,255` a y=452). Un difetto reale ha quasi sempre una
> forma; se il delta e' identico ovunque, il primo sospettato e' il metro.
