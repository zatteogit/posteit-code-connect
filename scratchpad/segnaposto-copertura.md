# Copertura degli override, famiglia per famiglia — misurata il 09/08

Precondizione del ciclo segnaposto (`ASSET-GRAFICI.md`): *prima di convertire una famiglia,
misurare la copertura degli override sulle sue pagine; se non arriva al 100 %, non è
convertibile.* Qui c'è la misura, su **tutte e 50 le pagine d'esempio**, non su un campione.

Metodo: quarto di page per chiamata (`i % 4 === PARTE`), ricorsione esplicita su `.children`
(`findAll` non attraversa gli SLOT), scrittura del **paint ricostruito** su ogni nodo con un
riempimento immagine, verifica **in chiamata separata** su `instance.overrides`. Attribuzione
alla famiglia tramite **l'ultimo segmento dell'id** (`I…;…;<seg>`), che è il nodo dentro il
main: da lì si risale al `COMPONENT_SET`.

**620 nodi bersaglio, 596 scritti, 0 mancanti.**

## Il risultato

| famiglia | copertura | riempimenti PROPRI nel main | verdetto |
|---|---|---|---|
| `.building-blocks/media/picture/image` | **164/164** | 3 | ✅ convertibile |
| `banner-campagna` | **56/56** | 6 | ✅ |
| `Card/reactive/default` | **48/48** | 3 | ✅ |
| `Card/comparison/default` | **44/44** | 1 | ✅ |
| `hero-homepage` | **35/35** | 4 | ✅ **già fatta** |
| `.building-blocks/media/detailed/image/vertical` | **27/27** | 3 | ✅ |
| `.building-blocks/media/trendy/background` | **12/12** | 3 | ✅ |
| `.building-blocks/media/trendy/subject` | **12/12** | 1 | ✅ |
| `.building-blocks/media/detailed/image/wide` | **9/9** | 1 | ✅ |
| `Footer-MiCo` | **4/4** | 3 | ✅ |
| *(main non risolto)* | 24/24 | — | da capire chi sono |
| `hero/intro` | **0/137** | 22 | 🛑 bloccata |
| `box-message/rack/custom` | **0/20** | 2 | 🛑 |
| `.atom/pill-showcase/image` | **0/12** | 12 | 🛑 |
| `Card/picture/stretch` | **0/8** | 1 | 🛑 |
| *(fuori da un componente)* | 0/8 | — | grezzi di pagina |
| `Card/call/default` | — nessun consumatore | 2 | ✅ (è **già** un segnaposto) |
| `.building-blocks/tile/content` | — nessun consumatore | 1 | ✅ |
| `OTP-item` | — nessun consumatore | 1 | ✅ |
| `file-upload` | — nessun consumatore | 2 | ✅ |

**Conto**: **9 famiglie / 24 riempimenti** convertibili subito col fissaggio già fatto;
**4 famiglie / 6 riempimenti** convertibili senza fissaggio perché nessuna pagina le consuma;
**4 famiglie / 37 riempimenti** bloccate; `hero-homepage` (4) già chiusa. Totale **71**.

## La correzione grossa: il censimento delle 29 famiglie era gonfio

`ASSET-GRAFICI.md` dava **29 famiglie e 157 riempimenti**. Il vero è **18 famiglie e 71
riempimenti propri**, e la differenza non è un dettaglio contabile: cambia *dove* si lavora.

> **Un nodo dentro un'istanza annidata non è della famiglia che lo contiene.** Il censimento
> vecchio risaliva al «COMPONENT più vicino», e per un nodo dentro un'istanza di
> `.building-blocks/media/trendy/background` posata dentro `Card/trendy/single` quel COMPONENT è
> **la card**. Così `Card/trendy/single` risultava avere 20 riempimenti: sono i 10+10 del
> building block, contati due volte e attribuiti al posto sbagliato. Il discriminante è l'id:
> **se contiene `;`, il nodo appartiene all'istanza annidata**, e va escluso.

La conseguenza pratica è netta: **il lavoro dei segnaposto sta sui building block, non sulle
card.** Undici famiglie — `Card/bg/default`, `Card/trendy/single`, `Card/trendy/stretch`,
`Card/detailed/bg`, `Card/detailed/bg-stretch`, `Card/picture/default`,
`.pattern/card/picture/mosaic{,-stretch}`, `Tile/Default`, `pill-showcase`, `codice_OTP` — **non
hanno nessun riempimento proprio** e prendono il segnaposto **per propagazione**, gratis, quando
si converte il bb che contengono.

## La classe che non registra l'override: 4 famiglie, e non si sa ancora perché

`hero/intro` era già nota. Se ne aggiungono tre — `box-message/rack/custom`,
`.atom/pill-showcase/image`, `Card/picture/stretch` — con lo **0 % netto**: 185 nodi su 620.

Due ipotesi **provate e scartate**, che vanno tenute perché costerebbero di nuovo:

1. **«L'override non si crea perché il valore è identico a quello del main.»** Falsa. Campionati
   sette nodi del quarto 2: **tutti e sette** hanno paint identico al main (stesso hash, stesso
   `scaleMode`) — e cinque su sette hanno registrato l'override lo stesso. L'identità del valore
   non discrimina.
2. **«La verifica guarda l'istanza sbagliata.»** Parzialmente vera, e corretta: l'override si
   registra sull'**istanza antenata più vicina**, non sulla radice — `layout/page-shell` ne
   elenca 2 in tutto, mentre `Card/reactive/default` ne elenca 10 e contiene il nostro. Se il
   nodo **è** esso stesso un'istanza, il giro va cominciato **da lui**. Corretta la sonda, il
   verdetto **non cambia**: `Card/picture/stretch` resta 0/8.

Quello che si vede, e che è il punto di ripartenza: nelle famiglie a 0 % l'istanza che dovrebbe
registrare ha **`overrides` vuoto o senza la voce** — `.atom/pill-showcase/image` ha `nOv: 0`
mentre il fratello `.building-blocks/media/detailed/image/wide`, nella stessa posizione della
stessa pagina, ha `nOv: 1` **e** la voce. Nessuna delle due porta alias sulle property variante,
quindi la trappola dell'alias-su-variante non è la spiegazione.

> **Una scrittura che non fallisce e non lascia traccia è il caso peggiore**, perché ogni
> rapporto la conta come fatta: qui **596 scritture riuscite** e **185 senza override**, nella
> stessa transazione e con lo stesso codice. La sola prova è rileggere `overrides` in chiamata
> separata — e questo è il motivo per cui la precondizione esiste.

## Come si prosegue

1. **Convertire le 13 famiglie verdi** (9 coperte + 4 senza consumatori), **24 + 6 = 30
   riempimenti**. Segnaposto con **un grigio per ruolo** e la **focus area disegnata dentro**,
   accesa da un booleano di componente `mostra-specifica` (default `true`) che le istanze di
   pagina spengono. Misure e focus area da `ASSET-GRAFICI.md`, non dal DOM.
2. **Dopo ogni famiglia**, rileggere la copertura di quella famiglia e uno screenshot di una
   pagina che la usa: la conversione è irreversibile senza il baseline degli hash, quindi
   **stampare gli hash prima di scrivere** (è l'undo).
3. **Le 4 bloccate** non si convertono: si rende prima il portatore raggiungibile dalla pagina,
   cioè si mette la foto **dentro uno SLOT** — la stessa mossa già decisa per `hero/intro`.
