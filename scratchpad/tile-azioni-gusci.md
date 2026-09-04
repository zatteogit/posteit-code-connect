# I gusci d'azione del tile, e l'icona sbagliata nel building block (02/09)

Chiusi i due commenti «ico non visibile» sui tile di `bacheca`. Cancello: **quattro parti
identiche alla cifra** (168658,6424 · 131318,0096 · 130040,3335 · 129861,4197 =
**559878,4052**), zero sbordi, zero stantie — riempire un guscio 30x30 con un'icona 24x24
non muove un pixel, ed e' esattamente la classe che nessun cancello numerico vede.

## Il difetto

Tre nodi `azione` erano **gusci vuoti**: FRAME 30x30 visibili, senza figli, senza fill e
senza stroke, cioe' il posto di un bottone che nessuno ha mai messo. Stavano dentro un
ramo autorato **staccato** — l'antenato `15818:293592` ha `parent: null` — quindi il
censimento dei gusci del 26/08 non poteva vederli: camminava le page.

## L'icona era sbagliata anche dove il guscio era pieno

`tile/default` e `.building-blocks/tile/content` portavano
`dettaglio/061a-edit-location-alt-m` (un segnaposto geografico) dove il kit dichiara
`sprite.svg#002a-edit-m`
(`includes-da/object/pills-light-genericform-tile.html`, azioni del tile:
`002a-edit-m` · `019a-plus-m` · `020a-minus-m`, su
`a.btn.btn-xs.btn-default.btn-link.m-0` 24x24).

> **Il difetto era in tutti e due i set, e correggerne uno solo lascia in footer la causa.**
> Il building block e' cio' da cui i gusci sono stati ricostruiti: se l'icona sbagliata
> resta li', ogni ricostruzione successiva la ripropone. Corretti tutti e due.

## Due trappole

> **`remove()` su un figlio di slot autorato riesce e NON fa riemergere il default del
> building block.** L'autorazione e' appiccicosa: tolto il guscio vuoto, lo slot resta
> vuoto. Si ricostruisce **clonando il nodo del bb** dentro lo slot, una chiamata per
> variante — la stessa forma gia' scritta per i figli ereditati.

> **Il difetto non era nella schermata su cui cadeva il pin.** I due commenti erano
> pinnati su `bacheca`; la causa stava in un ramo staccato e in due set di libreria, e la
> correzione arriva a ogni consumatore del tile. *Il perimetro del giro non e' il
> perimetro del difetto* — e qui il pin indicava il sintomo piu' lontano dalla causa.
