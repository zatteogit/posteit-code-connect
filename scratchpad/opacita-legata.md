# L'opacità di un colore legata a una variabile (05/09)

Richiesta dell'utente: *«figma ha introdotto la possibilità di specificare opacità di una
variabile colore bindandola a una variabile: sfruttiamo questa possibilità»*. La capacità c'è,
non sta dove la si cerca, e il modo di trovarla vale quanto il risultato.

Cancello: **200 frame, quattro impronte identiche al baseline**, zero stantie; e la verifica
vera per un cambio di notazione di colore è che i **valori risolti** siano identici alla cifra —
**8 su 8**, letti in chiamata pulita con il modo pinnato su un frame usa-e-getta.

## 1. Dove NON è, misurato

Tutte prove controllate su materiale usa-e-getta, rimosso alla fine:

| tentativo | esito |
|---|---|
| `setBoundVariableForPaint(paint, 'opacity', v)` | **rifiutato** — *«Expected 'color'»*: l'unico campo legabile di un paint è il colore |
| `setBoundVariableForEffect(e, 'opacity', v)` | **rifiutato** — i campi sono `color · radius · spread · offsetX · offsetY` |
| `variabile.setBoundVariable('opacity', v)` | **non è una funzione**: una Variable non ha quel metodo |
| `valuesByMode` con `a: {VARIABLE_ALIAS}` o con una chiave `opacity` | **rifiutato** |
| `node.setBoundVariable('opacity', v)` | ✅ **funziona** — ma è l'opacità del NODO, un'altra cosa |

## 2. Dove è: il messaggio di validazione enumera le forme accettate

> **Un errore di validazione di Figma non dice solo che hai sbagliato: elenca tutto quello
> che avrebbe accettato.** Il messaggio di `setValueForMode`, letto per intero invece che
> troncato, contiene una quarta alternativa che nessuna delle mie ipotesi aveva toccato:
>
>     Invalid literal value, expected "COMPOSE_COLOR" at .expressionFunction
>     Invalid literal value, expected "VARIABLE_EXPRESSION" at .type
>     Required value missing at .expressionArguments
>
> Cioè: **il valore di una variabile COLOR può essere un'ESPRESSIONE.** L'ho trovata leggendo
> il rifiuto, non l'indice dell'API — che è come sono state trovate anche
> `applyManualKeyframeTrack` e `createSlot`.

La forma, ricavata per tentativi:

```js
v.setValueForMode(modo, {
  type: 'VARIABLE_EXPRESSION',
  expressionFunction: 'COMPOSE_COLOR',
  expressionArguments: [ /* base */ {type:'VARIABLE_ALIAS', id}, /* alfa */ 5 ]
})
```

- **La base dev'essere un ALIAS**: un colore letterale come primo argomento è rifiutato. È
  questo a rendere l'espressione utile — un colore traslucido smette di copiare un primitivo e
  comincia a seguirlo.
- L'alfa è un **numero oppure un alias a una FLOAT**.

> ⚠ **L'alfa è una PERCENTUALE 0-100, non una frazione — e sbagliarla non fallisce.**
> Misurato: `5 → 0,05`, `30 → 0,30`, `100 → 1`, e fuori scala si clampa (`120 → 1`, `−3 → 0`).
> Chi scrive `0.5` intendendo «metà» ottiene **mezzo per cento**, cioè un colore che non si
> vede, e nessun controllo protesta. La riga sta nella descrizione di tutti gli otto token
> convertiti.

## 3. Il censimento, e gli otto che valeva la pena convertire

Su 267 variabili COLOR, i valori **letterali** con alfa < 1 sono **dodici**. Il predicato che
separa il lavoro dal rumore non è «ha alfa» ma **«la sua base duplica un primitivo che
esiste?»** — perché è solo lì che l'espressione toglie una copia:

| token | modo | prima | ora |
|---|---|---|---|
| `color/transparent/dark/1` | — | `#000000 a .05` | `color/black/0` al **5%** |
| `color/transparent/dark/2` | — | `#000000 a .12` | `color/black/0` al **12%** |
| `color/white/overlay-80` | — | `#FFFFFF a .8` | `color/white/100` all'**80%** |
| `color/white/overlay-90` | — | `#FFFFFF a .9` | `color/white/100` al **90%** |
| `display/border-translucent` | light · dark | `#000000` · `#FFFFFF` a .5 | `black/0` · `white/100` al **50%** |
| `component/hero/bubble/fill` | dark | `#FFFFFF a .2` | `color/white/100` al **20%** |
| `section/color/border/main` | — | `#000000 a .2` | `color/black/0` al **20%** |

**I quattro non convertiti, con la ragione.** `color/transparent/full/0` e i due
`component/card/service/icon-bg-*` a xs hanno **alfa 0**: la base è irrilevante, e legarla
suggerirebbe una scelta che non c'è. E `component/hero/bubble/fill` a **light** è `#394146`,
un esadecimale che fra i primitivi **non esiste** — resta letterale, e la voce sta in
`RESIDUI.md`.

> **Un token traslucido è il posto dove una copia si nasconde meglio**, perché nessun
> censimento sui letterali di colore lo guarda: `color/transparent/dark/1` *era* nero puro
> scritto una seconda volta, e sarebbe rimasto nero anche se la palette avesse cambiato nero.

## 4. Il falso allarme che il metodo ha evitato

Il primo censimento stampava **un solo modo** per variabile, e dava
`component/hero/bubble/fill` ad alfa **0,2** mentre il kit dà `rgba(57,65,70,0.3)`: sembrava un
difetto. Leggendo **tutti** i modi, il token è esatto — `#394146 a .3` a light e `#FFFFFF a .2`
a dark — e il DOM lo conferma (`b03`/`b04` sono `mode-light` e rendono `rgba(57,65,70,.3)`;
`b01`/`b02`/`menu` sono `mode-dark` e rendono `rgba(255,255,255,.2)`).
*Su una collection con più modi, un censimento che ne legge uno accusa la metà del file.*

## 5. Le opacità di NODO: 363 letterali, e non sono una popolazione da legare

Censite su 34.010 nodi delle page di libreria: **363 opacità di nodo < 1, zero legate**. Ma il
grosso è **interno agli asset** — `Path`, `Group`, `Line`, `Rectangle`, `icon` dentro
illustrazioni importate (0,85 ×104, 0,549 ×6, 0,21 ×22, 0,32, 0,33, 0,12, 0,18) — cioè non
decisioni di design: legarle sarebbe un'ancora falsa. Le 104 a **0** sono un meccanismo (i
cursori spenti, il bordo trasparente che occupa scatola), non un valore.

> *Un censimento serve tanto a dire dove lavorare quanto a dire dove non lavorare*: qui il
> numero che decide non è 363, è **zero**.

## 6. Aperte

1. **L'alfa come variabile.** Oggi gli otto portano una percentuale **letterale**. Le due
   ricorrenze vere sono **50%** (i due modi di `display/border-translucent`, che è una
   decisione sola scritta due volte) e la coppia **5 / 12** delle ombre, che è la scala di
   elevazione. Creare `opacity/…` è un livello nuovo e va deciso: senza un'ancora nel kit
   sarebbe una scala inventata, che è il difetto che questo progetto evita.
2. **`#394146` non è nella palette.** È il colore base delle bolle in chiaro
   (`rgba(57,65,70,.3)`, core.css:977) e non ha un primitivo. O entra nella scala, o resta
   dichiarato come one-off.
3. ⚠ **Gli strumenti che leggono `valuesByMode` devono conoscere la terza forma.** Un valore
   può ora essere `VARIABLE_ALIAS`, un RGBA, **oppure** `VARIABLE_EXPRESSION`: un censimento
   che si aspetta solo le prime due legge un oggetto e non trova `.r`, quindi lo scarta o lo
   conta come letterale. I censimenti di questo giro lo gestiscono; gli altri no.
