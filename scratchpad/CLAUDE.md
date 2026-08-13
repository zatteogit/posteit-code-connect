
## La sagoma `content-pattern` ai padri (13/08) — e il tier lo decide chi condivide la main

Chiusa la voce 1 di HANDOFF: le 12 onde disegnate a mano nello slot di pagina sono diventate
un componente + un booleano sui tre set che le ospitano. **Zero differenza di resa** — 200
altezze ferme, bordo dell'azzurro a delta 0 su sette colonne. Dettaglio in
`scratchpad/content-pattern-ai-padri.md`.

Forma, secondo le regole di fattorizzazione già scritte qui (*presenza → booleano, scelta →
variante*): **`.atom/content-pattern`** (`13803:5119`, asse `pattern = 01|02`, che sono le due
classi del kit) + un **BOOLEAN `content-pattern` di default `false`** su
`abstract/registrazione-prelogin`, `abstract/default-12col` e `abstract/my-poste`. Le varianti
**xs non contengono il nodo** — il kit spegne l'onda sotto 768 — quindi il booleano lì è
**inerte per costruzione**, ed è scritto nelle descrizioni perché non si legga come una
dimenticanza.

> **Il tier giusto non si sceglie sul conto delle copie, si sceglie su chi altro tocca lo
> stesso main.** «12 copie a mano contro 9 inserimenti» è un risparmio di tre, e da solo non
> pagherebbe un componente nuovo. Il fatto che decide è un altro: `profilo` e
> `assistenza-recupero-credenziali` **condividono le stesse quattro main** di
> `default-12col`, che ha decine di altre istanze — e con le copie a mano quel fatto era
> invisibile. È il default `false` a rendere sicura la modifica su tutte le altre.

> **Un delta costante su tutte le colonne è la firma della sonda, non dell'oggetto.**
> Campionando il bordo dell'onda con tolleranza di colore ±6 usciva **+1 su tutte e sette** le
> colonne, e sembrava uno spostamento sistematico. Con la corrispondenza **esatta** di
> `#F2F8FF` il delta è **0 su sette**: il ±6 catturava la riga di antialiasing sotto il bordo.
> Un difetto reale ha quasi sempre una forma; se il delta è identico ovunque, il primo
> sospettato è il metro.

**Due fatti API da non ri-pagare.** `constraints` **non è sovrascrivibile su un'istanza**
(*«cannot be overridden in an instance: vertical-constraint»*): i vincoli si decidono quando si
costruisce la main e non c'è uscita per istanza — si aggiunge alla lista con `min-size` e
`stack-positioning`. E `componentPropertyDefinitions` è chiavato con il **suffisso `#id`**
(`content-pattern#13803:0`), quindi una guardia `'nome' in def` è **sempre falsa**: va
confrontato `k.split('#')[0]`. Qui la guardia sbagliata ha fermato la scrittura invece di
lasciarla passare a metà — è il verso giusto in cui fallire.

**Un vincolo `MAX` risolve la posizione a un INTERO.** L'unica banda su dodici il cui blocco ha
altezza frazionaria (`form-02 md`, 254,1875 contro i 254 della main) è anche l'unica in cui
l'onda non segue: resta a 254, cioè **0,1875px** sopra. Non è geometria stantia (il blocco è
già `AUTO` sull'asse primario, il round-trip è un no-op) e lo stesso vincolo risolve
correttamente differenze di +20 e −108. Residuo dichiarato, non difetto aperto.
