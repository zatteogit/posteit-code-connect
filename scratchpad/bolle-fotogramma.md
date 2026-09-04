# Le bolle `.animation-objgroup`: il fotogramma dichiarato, misurato (13/08)

Decisione dell'utente sulla voce 5 di HANDOFF: **rappresentare un fotogramma dichiarato**.
Scelto **t = 12,5 s** di orologio dal caricamento. Misura completa in
`scratchpad/bolle-spec.json` (spec per forma) e `scratchpad/bolle-kit.json` (grezzo per
pagina × banda); sonda `scratchpad/sonda-bolle.mjs`.

✅ **Misura e posa sono entrambe fatte** — v. «La posa, eseguita» in fondo. La sezione «Perche' la posa e' bloccata» e' un verdetto SBAGLIATO che ho poi corretto: resta come traccia, con la correzione sopra di essa.

## Come si ferma un fotogramma quando ogni pezzo ha il suo ciclo

`animation-delay` negativo **non basta**: ogni span ha la sua durata (25, 12, 20, 18, 12,
15 s) e il suo ritardo, quindi non esiste un «mezzo ciclo» comune e ogni span andrebbe
sfasato di un valore diverso. Un fotogramma dichiarato e' un **tempo di orologio**: si porta
ogni animazione a `currentTime = t` sulla **propria** linea temporale con la Web Animations
API, che tiene conto del ritardo da sola. 29 animazioni fermate per pagina.

## Cinque correzioni ai fatti che avevamo scritti

1. **Sono 5 pagine, non 6.** `b05` **non ha nessun `.animation-objgroup`**. CLAUDE.md diceva
   «b01–b05 e menu».
2. **I due gruppi non convivono**: `animation-01-objgroup` sta su `b01`, `b03`, `b04`, `menu`;
   `animation-02-objgroup` **solo su `b02`**.
3. **Gli span sono 10, non 6.** Il CSS ne stila `nth-child(1..6)`, il markup ne ha dieci: nel
   gruppo 01 i quattro in piu' cadono sulla regola base (20×20) e finiscono **sovrapposti nello
   stesso punto**. Nel gruppo 02 tutti e dieci sono distinti.
4. **Uno span non e' una bolla: e' un TRIANGOLO.** Il n. 4 del gruppo 01 e' `width:0;height:0`
   con `border-left/right: 50px transparent` e `border-bottom: 100px solid` — il trucco classico
   — piu' `border-radius: 8px`. Modellarlo come disco sarebbe sbagliato.
5. **`nth-child(6)` e' dichiarato due volte** (`core.css` ~1040 e ~1050) e vince il secondo: la
   prima regola (left 35 %, 40×40, `animate-move-06`) e' **CSS morto**. Difetto del kit da
   segnalare.

## Il modello, e i due invarianti che lo rendono semplice

Ogni span e' un **rettangolo arrotondato ruotato** (o un anello con bordo 4px, o il triangolo),
con opacita' e raggio a meta' morphing. Dalla matrice si estraggono angolo e traslazione;
verificato ricostruendo lo span 7 di `b01@1334`: calcolato (252,5, 244), misurato **(252,5,
244)**.

Misurato su 5 pagine × 4 bande, **due invarianti reggono senza eccezioni**:

- **forma, rotazione, opacita', raggio, bordo e colore sono costanti** fra pagine e bande —
  sono guidati dal tempo, non dalla dimensione: **0 span su 20 variano**;
- **la distanza dal FONDO del contenitore e' costante** — `bottom` e `ty` sono costanti, quindi
  in Figma il verticale si esprime **esattamente** con un vincolo `MAX`, a ogni banda e pagina,
  senza un solo numero per modo.

L'unica cosa che varia e' **`left`, che e' una percentuale** del contenitore (25 %, 10 %, 35 %,
40 %, 65 %, 50 %, 0 % per il gruppo 01). Figma non ha un vincolo «x proporzionale a forma fissa»
— `SCALE` scalerebbe anche la forma — ma **il binario sì**: v. «La posa, eseguita». Cosi' non
serve nessuna `x` per istanza, che e' bene perche' `relative-transform` non e' sovrascrivibile.

Temi: base `rgba(57, 65, 70, .3)`, `.mode-dark` `rgba(255, 255, 255, .2)` (per gli anelli e' il
`border-color`). `mode-dark` e' vero su `b01`, `b02`, `menu` e falso su `b03`, `b04`. **Non e' un
asse**: e' la collection `Theme`, quindi segue il modo della pagina.

## ⚠ CORREZIONE (stesso giorno): la posa NON e' bloccata, la ricerca era sbagliata

La sezione qui sotto e' **sbagliata** e resta come traccia dell'errore. Il nodo c'e'; a non
esistere era **la scatola che cercavo**.

Il contenitore delle bolle non e' l'immagine: e' la **colonna** `.col-sm-5.abstract-wrap`, che e'
`position: relative` — e `.animation-objgroup` e' `position:absolute; width:100%; height:100%`,
quindi il suo blocco contenitore e' il **padding box** di quella colonna, cioe' la colonna **con
i gutter**. `.picture-wrap` e `.animation-area` sono alti **0** da sm in su.

In Figma la colonna si chiama **`col-picture`** e misura **461** a lg, non 485: ha la `width`
legata a **`tech/grid/width/content/col-5`**, cioe' la colonna **senza** gutter — la convenzione
dichiarata del file («le due famiglie `tech/grid/width/{container,content}` sono la stessa
colonna misurata due volte, con e senza gutter»). Cercando 485×444 non potevo trovarla:
**quella scatola, per costruzione, non e' un nodo.**

| caso | kit (col gutter) | Figma `content` | Δw | Δw − 24 | Δh |
|---|---|---|---|---|---|
| b01 xs | 414×270 | 390×270 | −24 | **0** | 0 |
| b01 sm | 310×402 | 286×400 | −24 | **0** | −2 |
| b01 md | 401,66×416 | 378×432 | −23,66 | **0,34** | +16 |
| b01 lg | 485×444 | 461×412 | −24 | **0** | −32 |
| b04 lg | 485×370 | 461×362 | −24 | **0** | −8 |
| **b03 lg** | **582×495** | 461×440 | −121 | **−97** | −55 |

**Il modello della colonna e' gia' quello giusto, e non e' un'approssimazione**:
`layoutSizingVertical: 'FILL'` (= `align-items: stretch` del kit), `minHeight` legata a
`component/hero/picture/b-column-min-height` (= `min-height: 290/356`), `width` legata al token
di griglia. Non c'e' niente da «sistemare» li'.

La posa si fa quindi con una **conversione**, non con una correzione: il contenitore delle bolle
e' `col-picture` **piu' i suoi gutter** — larghezza `+24`, origine `x −12`.

### L'unico difetto vero che ne esce: `b03` a lg

Il kit da' alla colonna di `b03` la classe **`col-sm-5 col-lg-6`** (le altre quattro pagine hanno
solo `col-sm-5`), quindi a lg la colonna e' 6/12: **582** col gutter, 558 di contenuto. Figma
lega `content/col-5` sul main **condiviso** da tutte e cinque, quindi la colonna di `b03` e'
stretta **97px** a lg. E' la stessa classe gia' scritta per `col-md-10` — *una classe Bootstrap
con l'infisso di breakpoint e' un alias per modo, non una serie di numeri* — ma qui la differenza
e' **per pagina**, non per modo, e la `width` di un FRAME dentro un'istanza **non e'
sovrascrivibile**: chiede un asse variante o un main dedicato. Da decidere, non da eseguire al
volo.

Le differenze di **altezza** (−32, −55, −8, +16, −2, 0) non sono della colonna: la colonna e'
`FILL`, quindi eredita l'altezza della riga, che dipende dal contenuto della colonna di testo.
Sono difetti di pagina, e per le bolle non bloccano nulla — l'ancoraggio e' al **fondo** della
colonna, quindi le bolle seguono qualunque altezza essa abbia.

## ~~Perche' la posa e' bloccata~~ — SBAGLIATO, v. la correzione qui sopra

Il contenitore delle bolle e' il *picture wrap* dell'hero (`width:100%; height:100%`), e le sue
misure nel kit sono:

| | xs | sm | md | lg |
|---|---|---|---|---|
| larghezza | 414 | 310 | 401,66 | 485 (582 su `b03`) |
| altezza | 270 | 336–402 | 356–419 | 370–495 |

**In Figma non esiste un nodo con quelle dimensioni** su nessuna delle cinque pagine (cercato
con tolleranza ±2/±3 su tutto l'albero delle bande interessate: **zero candidati**). La colonna
immagine di Concept B in Figma e' modellata con una geometria diversa — e' la stessa voce
gia' scritta in CLAUDE.md: *«in Concept B la colonna e' alta davvero (`min-height` 290/356),
vincolata in altezza (270/370/470), larghezza in proporzione all'asset»*.

Posare le bolle su un contenitore di misura diversa **sposta tutte e dieci**, perche' `left` e'
una percentuale di quella larghezza e il vincolo `MAX` misura da quel fondo. Quindi la posa
**dipende dalla riconciliazione della colonna immagine di Concept B**, che e' un lavoro suo e
piu' grande di questo.

> **Una misura completa non e' un lavoro completabile.** Tutto il difficile e' fatto e
> verificato — il fotogramma, le forme, i due invarianti, i cinque fatti sbagliati corretti — e
> il passo che resta e' meccanico *a condizione* che il contenitore esista. Cercarlo e non
> trovarlo e' un risultato: dice che il prossimo lavoro non e' «disegnare le bolle» ma
> «riconciliare la colonna», e che farlo al contrario produrrebbe dieci forme messe bene su una
> scatola sbagliata.


# La posa, eseguita (13/08)

Sbloccata la geometria della colonna (v. la correzione qui sopra), le bolle sono in Figma.

## La forma, e perche' e' quella

Il vincolo che decide tutto: **`relative-transform` non e' sovrascrivibile su un'istanza**
(*This property cannot be overridden in an instance*) — verificato con un esperimento, non
dedotto. Quindi la `x` di una forma dentro un'istanza **non si scrive**, e siccome `left` e' una
percentuale del contenitore (che ha 5 larghezze diverse), un componente con posizioni assolute
sarebbe servito a una larghezza sola.

La soluzione e' il **binario**: ogni forma sta dentro un frame largo **0,01** con vincolo
`SCALE`, che porta la percentuale (`SCALE` scala la `x` col contenitore, e una larghezza di 0,01
resta 0,01); la forma dentro porta l'offset costante `boxW/2 + tx` con vincolo `MIN`, e in
verticale `MAX`, che e' esattamente il `bottom` costante del kit. **Cosi' un solo componente
serve tutte e cinque le larghezze**, xs fluido compreso.

- `.atom/animation-objgroup` **13835:5270**, asse `gruppo = 01 | 02`, 10 forme per variante.
- Colore: **`component/hero/bubble/fill`** nella collection **`Theme`** (light
  `rgba(57,65,70,.3)`, dark `rgba(255,255,255,.2)`). Il tema **non e' un asse**: segue il modo
  della pagina, che e' cio' che il kit fa con `mode-light`/`mode-dark`.
- Un'istanza per ognuna delle **5 varianti `concept=b`** di `hero/intro`, dentro `col-picture`,
  a `x = −12` e larga `col + 24` (il contenitore del kit e' la colonna **col gutter**), **a
  indice 0** — nel kit la foto sta sopra (`elementsFromPoint`: `img → picture →
  animation-objgroup`). Accesa da un BOOLEAN **`show-bubbles`** di default `false`; il gruppo si
  sceglie per pagina.

## Cancelli

| | esito |
|---|---|
| ricostruzione del modello contro il DOM | **0,019 px** di errore massimo su 200 span |
| posizioni Figma contro kit, 20 bande | **200 span, nessuno oltre 0,5 px** — Δx max **0,29** (l'arrotondamento del gutter a md, 401,66 contro 402), Δy max **0,01** |
| altezze | **200 su 200 invariate** |

Il Δy a 0,01 su tutte e venti le bande e' la prova che il vincolo `MAX` riproduce il `bottom`
costante **esattamente**, senza un solo numero per modo.

## Due errori miei, per memoria

> **`offsetWidth`/`offsetHeight` SONO il border box; sommare i bordi a mano no.** La prima
> versione della sonda faceva `width + borderTop + borderRight`, che e' giusto solo se i bordi
> sono uguali — e lo span-triangolo li ha **0/50/100/50**. Con quella formula la ricostruzione
> sbagliava di **98 px**; con `offsetWidth` va a **0,019**.

> **Ho ri-digitato a mano un TSV prodotto dalla macchina e ci ho messo dentro un errore.** Il
> confronto segnalava 23 px su `b04|sm`; riletto dal file, la Figma dava 254,97 come tutte le
> altre bande sm — avevo copiato il valore di md nella riga di sm. E' esattamente la classe che
> questo progetto ha gia' scritto: *spezzare la chiamata e' legittimo, ricucire due risposte a
> mano no*. La verifica che l'ha smascherata e' stata rileggere il file invece di credere al
> numero.

## Residuo dichiarato

Le altezze del contenitore in Figma non coincidono sempre con quelle del kit (per esempio
`b01` a lg: 412 contro 444) perche' la colonna e' `FILL` ed eredita l'altezza della riga, che
dipende dal contenuto della colonna di **testo**. Le bolle seguono il fondo della colonna, quindi
il residuo e' **ereditato dalla pagina, non introdotto qui** — ed e' la ragione per cui il
confronto e' fatto in coordinate relative al fondo.
