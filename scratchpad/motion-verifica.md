# I 61 token motion, verificati contro il kit (05/09)

Richiesta dell'utente: **«verifica delle variabili motion create secondo kit»**. I token
c'erano — 30 primitivi (6 curve + 24 durate) e 31 semantici (7 curve + 24 durate, tutti
alias) — e **nessuno dei 61 aveva una descrizione**, quindi nessuna delle loro rampe era
falsificabile: la verifica comincia da lì.

Cancello: **200 frame, quattro impronte identiche al baseline** — 3722701944 · 3799039282 ·
3548158092 · 3036692565, somme 167650,6424 · 130525,0096 · 129174,3335 · 128995,4197 =
**556345,4052** — zero stantie. Un easing di keyframe e una descrizione non muovono un pixel,
ed è per questo che tutta questa classe è invisibile alle tre misure del ciclo.

Sonde nuove: `scratchpad/sonda-motion.mjs` (CSSOM di tutti i fogli, 5 pagine) e
`scratchpad/sonda-bolle-tempi.mjs` (DOM, 50 pagine). Dati in `motion-kit.json` e
`bolle-tempi-kit.json`.

## 1. La scala è completa e esatta nei due versi — 24 su 24

Unione delle durate che il kit rende (transizioni CSS ∪ animazioni CSS ∪ jQuery/slick):

    100 · 150 · 200 · 250 · 300 · 350 · 400 · 500 · 600 · 700 · 1000 · 1100 · 1500 ·
    2000 · 3000 · 4000 · 11000 · 12000 · 15000 · 18000 · 20000 · 25000 · 35000 · 45000

**Ventiquattro valori, e i primitivi sono ventiquattro: nessuno in più, nessuno in meno.**
Le curve: `linear`, `ease`, `ease-in-out`, `ease-out`, `cubic-bezier(.165,.84,.44,1)` nel CSS,
più `swing` che è il default di jQuery — sei, come i primitivi. Il join chiude in tutt'e due
le direzioni, ed è il risultato principale della verifica.

Restano fuori **per decisione già scritta** le due ATTESE di slick — `autoplaySpeed: 8000`
(hero e campagna) e `300000` (sotto 768) — che non sono durate di movimento. La ragione sta
ora nella descrizione dei 24 primitivi, così nessuno «completa» la scala.

## 2. `swing` è un coseno modellato con la bezier peggiore della famiglia

`swing` — il default di jQuery `.animate()`/`fadeIn`/`fadeOut`, che il kit rende su cinque
chiamate senza easing esplicito — **è un coseno**: `0,5 − cos(πt)/2`. Una variabile EASING di
Figma può portare solo una bezier, quindi il token è per forza un'approssimazione; ma quella
scelta era la peggiore disponibile.

| bezier | scarto massimo dal coseno |
|---|---:|
| `(0.5, 0, 0.5, 1)` — il valore che c'era | **0,04662** |
| `(0.42, 0, 0.58, 1)` — il `ease-in-out` di serie | 0,01872 |
| **`(0.364, 0, 0.636, 1)`** — miglior fit simmetrico | **0,00025** |

Ritarato sul terzo, con lo scarto e il divieto di tornare indietro scritti in descrizione.
Il valore di partenza, che è l'undo: `{x1:0.5, y1:0, x2:0.5, y2:1}`.

> **Il valore che sembra ovvio non è il migliore, e in questo caso è peggio del default.**
> `(0.5,0,0.5,1)` ha l'aria di «la simmetrica pura», quindi nessuno la mette in discussione;
> misurata, sbaglia due volte e mezzo più del `ease-in-out` che tutti considerano un ripiego.
> *Un'approssimazione va scelta calcolando lo scarto, non guardando i numeri.*

## 3. Le durate non hanno un consumatore possibile, e va detto

Censimento sui quattro carrier: le **48 durate** (24 primitivi + 24 semantici) hanno **zero
consumatori** — e non possono averne: in Figma la durata di una timeline è un numero
(`setTimelineDuration`), non un campo legabile a una variabile. Sono la scala **documentata**
del kit, come le colonne inutilizzate di `tech/grid`: si tengono e si dichiarano, non si
cancellano. Scritto in tutte e 48 le descrizioni.

Gli **easing** invece hanno 162 nodi consumatori, tutti sulla sezione Motion di Foundations.

## 4. Il censimento che contava gli easing sbagliava il predicato

Prima lettura: `swing` era il token più usato del file — 58 nodi, 248 keyframe. Falso come
misura di uso.

> **In una traccia di keyframe l'easing governa il segmento ENTRANTE, quindi è effettivo solo
> se il keyframe ha un predecessore E un valore diverso dal suo.** Il primo keyframe di ogni
> traccia e ogni keyframe di TENUTA (stesso valore del precedente) portano un easing che non
> governa niente. Su 1193 keyframe della sezione Motion, **592 sono effettivi e 601 inerti** —
> e `swing` sta 248 volte fra gli inerti contro **12** fra gli effettivi: era il riempitivo,
> non la curva. *Un censimento che conta i keyframe invece dei segmenti misura il riempitivo.*

Distribuzione **effettiva**, dopo la correzione del §5: `ease-out` 259 · `linear` 196 ·
`ease-in-out` 80 · `out-quart` 24 · `ease` 20 · `swing` 12.

⚠ Il predicato ha un limite dichiarato: **su una timeline che cicla, il primo keyframe governa
il segmento di riavvolgimento**, quindi «primo = inerte» vale solo per le animazioni a
iterazione singola. Per questo qui i primi keyframe non sono stati toccati.

## 5. I sedici keyframe che contavano portavano una curva che il kit non ha

Fra i 592 effettivi, **16 erano letterali** e tutti e sedici allo stesso valore:
`cubic-bezier(0.4, 0, 0.2, 1)` — la curva «standard» di Material Design, che **in tutto il kit
non compare mai**. E stavano esattamente sui momenti che le schede esistono per mostrare:

| nodo | il kit dice | ora |
|---|---|---|
| `Slick track · speed 500` ×6 | jQuery `.animate()` senza easing → `swing` | `swing` |
| `Desktop left drawer` ×2 · `Mobile left drawer` ×2 | `.side-offcanvas` `0,4s ease-out` (core.css:12011) | `ease-out` |
| `.modal-dialog` ×2 | `.modal.fade .modal-dialog` `0,3s ease-out` (bootstrap) | `ease-out` |
| `.collapsing · animated height` ×1 · `Second panel heading` ×2 | `.collapsing` `0,35s ease` (bootstrap) | `ease` |
| `Accordion page · scroll target` ×1 | scroll dolce jQuery → `swing` | `swing` |

Letterali effettivi **16 → 0**; conteggio dei keyframe e posizioni sulla timeline identici
prima e dopo, riletti in chiamata pulita.

> ⚠ **`applyManualKeyframeTrack` non si scrive sui sottolivelli di un'istanza** — *«Cannot
> write animations to instance sublayers via the plugin API»*. La chiamata è transazionale,
> quindi non lascia niente a metà. È il motivo per cui restano 18 keyframe col vecchio valore
> letterale di swing `(0.5,0,0.5,1)`: sono i primi keyframe delle tre tracce delle sei
> istanze `.ripple-ring`, sono **inerti**, e non sono raggiungibili via script. Residuo
> dichiarato, costo zero.

## 6. Quello che il kit dice e i diari no — tre correzioni

Misurato dal DOM su 50 pagine (`bolle-tempi-kit.json`), coi tempi risolti dalla cascata:

- **Il gruppo `-02` delle bolle NON è omogeneo a 25s.** `CLAUDE.md` lo dichiara («tutti a
  25s») e il reso dice `25 · 12 · 25 · 18 · 25 · 25 · 25 · **45** · **35** · **11**`. È da lì
  che vengono 45000, 35000 e 11000 — cioè tre primitivi che, con la nota vecchia, sarebbero
  sembrati senza ancora. I delay `0·2·4·0·0·3·7·15·2·0` invece combaciano.
- **Le bolle stanno su 9 pagine, non 5** (`-01` su 9, `-02` su 6): banner, home, menu, b01,
  b02, b03, b04, landing, premium, milano-cortina.
- ⚠ **`.animation-03-objgroup` è CSS morto**: zero occorrenze nel markup di tutto il kit. Non
  orfana nessuna durata — 11s, 35s e 45s vivono anche su `-02`. → `CENSIMENTO.md`.

E il caso che vale la pena tenere per la forma: `nth-child(6)` del gruppo `-01` è dichiarato
**due volte** per lo stesso selettore, e vince il secondo — quindi la resa è **15s/delay 3s** e
la regola `20s/delay 7s` è morta. Ma né 20s né 7s restano orfani, perché vivono su altre bolle.
*Una regola morta non orfana un valore finché lo stesso valore vive altrove: il censimento va
fatto sull'insieme dei valori resi, non regola per regola.*

## 7. Le transizioni senza bersaglio, e il valore che il kit dichiara e non rende

Quattro durate hanno regole che **non animano niente**, e la descrizione lo dice:
`.panel-cards` e `.panel-cards .picture-wrap` a 0,25s (`:hover` non esiste), le frecce
dell'hero e `.offcanvas-panel` a 0,5s (l'hover cambia solo il `cursor`; le funzioni del
drilldown sono commentate), il pomello del range a 0,15s. Nessuna resta orfana: 250ms vive
sullo sticky header, 500ms sul keyframe `zooming` e su slick, 150ms su `.fade` e sul fuoco di
`.form-control`.

**`2000ms` invece è dichiarato e non reso**: le sue due regole sono `progress-bar-stripes`
(chiede `.progress.active`, che nessuna pagina porta) e il `fadeIn` di
`#content-abstract.concept-b .picture-pattern`, che le regole `.pattern-0N` riscrivono a 4s —
misurato sul DOM, il pattern rende 4s su tutte e nove le pagine. Il token resta perché la
regola esiste, e va nel blocco «Dichiarato e non reso» di Foundations.

## 8. Aperte

- **I 7 easing semantici hanno zero consumatori e i 6 primitivi ne hanno 162**: i keyframe
  legano il primitivo. Non è un ricablaggio meccanico — misurato, ogni regime usa curve che il
  proprio livello semantico non ha (`response` usa `swing` e `linear`, `ambient` usa `swing`),
  e **un terzo dei legami è ANNOTAZIONE** (19 nodi `cursor · …` su 93, 385 keyframe): il
  cursore che si muove è una scelta della tavola, non un valore del kit, e legarlo a un
  semantico di prodotto sarebbe un'ancora falsa. Da decidere: o le annotazioni prendono token
  propri della corsia `.Documentation`, o restano letterali dichiarati.
- **I delay non hanno token.** Il kit ne rende nove — 100 · 200 · 300 · 400 · 2000 · 3000 ·
  4000 · **7000** · **15000** — e tutti tranne 7000 coincidono con una durata. Un delay è un
  ruolo diverso da una durata, e oggi non ha un posto.
- L'indice `N` dei semantici è un **ordinale dentro il regime**, non un ruolo: `response/
  duration/3` non dice «200ms» a chi legge. Dichiarato in descrizione; se un giorno servisse
  un nome, il criterio va deciso.
