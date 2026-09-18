# §86-b — le cinque famiglie di messaggio con un'icona, confrontate col DOM

`kit-frame-rack.tsv` è l'uscita di
`node tools/gate/sonda_msg_icona.mjs --tsv --sel=.box-frame,.box-rack <5 pagine>`,
55 righe, quattro bande. Le colonne che decidono sono le ultime due: `dCentri` (scarto fra il
centro dell'icona e il centro della **prima line box**) e `dBox` (scarto fra il centro
dell'icona e il centro del **box**).

## Le tre ricette, non una

| meccanismo | famiglie | la quantità che risponde |
|---|---|---|
| icona **ASSOLUTA**, posata con `top` + le utility del markup | `.box-messages` (§86) | `dCentri` |
| icona **ASSOLUTA**, **centrata sul box** | `.box-frame`, `.box-frame.box-yellow` | **`dBox`** |
| icona **IN FLUSSO**, in cima a un flex row | `.box-rack` | nessuna delle due: la posa è `padding-top` |

`dBox = 0` su **20 righe su 20** di `.box-frame` — cinque firme di classe, quattro bande, due
pagine. Non è una coincidenza: è la ricetta. E `dCentri` sulle stesse righe va da **0 a 52**,
perché è una funzione dell'altezza del box — cioè su questa famiglia lo scarto dalla prima
riga *non è un difetto*, è la resa voluta.

## Esito per famiglia

| famiglia Figma | kit | esito |
|---|---|---|
| `box-message-frame` | `.box-frame` | **identico**: 16 istanze vive su 16 (`index` e `ui-elements-form`, ×4 bande ×2 type), box e `icoTop` alla cifra |
| `box-message-rack-payment-card` | `.box-rack.flex.flex-row…gap-3` icona 48 | **identico** 4/4: 80/16 a xs, 96/24 da sm |
| `box-message-head-my-poste` | `.box-frame.box-yellow` (consulente) | **aperto**: icona 32 contro 30, box 82 contro 90 a xs, zero istanze vive trovate |
| `box-message-rack-custom` | `.box-rack.flex.flex-column.flex-sm-row` | **aperto**: a xs il kit mette l'icona a 65 (sotto il primo blocco), Figma a 16 · 72 |
| `box-message-rack-file` | `.box-rack.bg-cyan` › `.list-file` | **aperto**: box 62 contro **46 costante**, e nel kit non c'è nessun `.icon` |

## Due trappole pagate nello scrivere la sonda

1. **«la prima `.icon` del box» non è l'icona del messaggio.** Su `.box-rack` e `.box-frame` il
   box contiene anche le icone dei link in coda, e una `.icon` può essere **spenta** (0×0). Con
   la prima in ordine di documento uscivano scarti di **106** e **309**: non un difetto enorme,
   il predicato. Si prende la prima icona che RENDE, e il testo si cerca **dopo di lei**.
2. **Il primo nodo che si chiama `icon`, in Figma, è la barra colorata `::before`** di
   `.box-frame`, alta quanto il box. Il suo `dBox` è **0 per costruzione** e non dice niente:
   il glifo è l'icona vera, alta al più 48. *Una misura che torna a zero va guardata due volte:
   può essere la risposta, o può essere il nodo sbagliato che non poteva rispondere altro.*
