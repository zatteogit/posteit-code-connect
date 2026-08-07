
## Atto 163 — La mappa dei token sulla tavola, invece che nella testa di chi l'ha fatta (07/08)

Aggiunto alla sezione Typography di Foundations il blocco **«Dove stanno i token — tier e
collection»**, secondo in lettura subito dopo l'intestazione. Dice in una tabella dove vive
ciascuno dei sette incroci tier × collection, con quante variabili e **come si riconosce dal
nome**, e in due righe di prosa la ragione: i modi in Figma appartengono alla collection e non
alla variabile, quindi lo stesso tier semantico vive in tre collection a seconda dell'asse su
cui varia.

Costruito con gli **stili veri** della libreria (`heading/small`, `body/medium/regular`,
`body/extrasmall/{regular,bold}`) e in auto-layout, come gli altri blocchi della tavola: il
campione è il rendering, non un'immagine di come dovrebbe venire.

> **Il cancello della tavola ha trovato un difetto che non c'entrava con questo lavoro.** La
> sezione Typography aveva margine inferiore **−282**: il contenuto usciva dai bordi già prima,
> e nessuno se n'era accorto perché un margine negativo si vede solo se lo si misura. Ora
> `[80, 80, 80, 80]` su tutti e quattro i lati; nove sezioni in fila, tutte a `y=0`, gutter 200,
> zero sovrapposizioni.

> **Una regola che vive solo nel commit di chi l'ha applicata non è una regola: è un ricordo.**
> Il prefisso-che-dice-il-tier era vero prima e vero dopo, ma nessuno che apra il pannello delle
> variabili poteva dedurlo dalle sette caselle che vede. Scriverlo sulla tavola costa mezz'ora e
> toglie la domanda dal giro.
