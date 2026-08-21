# Commenti Figma aperti — triage del 18/08

Lettura REST del file e proiezione dei pin sui nodi correnti. Censimento: **337 commenti**,
**284 radici** (181 risolte, **103 aperte**) e 53 risposte. Le 12 radici create il 18/08
sono state controllate una per una; nessun thread è stato cancellato o marcato risolto.

| id | commento | consumer colpito | verdetto al 18/08 |
|---|---|---|---|
| 1888575987 | contenuto sbagliato? | `bacheca-messaggio · Messaggio — lg`, `main-pills` | azionabile: confrontare contenuto e struttura col markup della pagina |
| 1888575712 | check aspetto di questi box | `Elenco messaggi`, tile MyPoste | azionabile: verifica visiva per breakpoint prima di cambiare la main condivisa |
| 1888575015 | check posizioni button | Login PosteID `xs`, `col-md-7 (box-editable-area)` | azionabile: misurare i bounding box dei CTA contro il kit |
| 1888574120 | questi dovrebbero fillare | Form `xs`, `button/default/on-light` nel `btn-container` | azionabile: verificare la regola responsive del gruppo e portare i CTA a fill se confermata |
| 1888571945 | inserire da kit | `cerca-risultati-luoghi`, segnaposto tile | azionabile sul consumer indicato; non su `cerca-mappa-risultati` |
| 1888571581 | qui c'è il buco? | `cerca-risultati`, `col-picture` | azionabile: verificare immagine prevista e spazio del carrier |
| 1888571306 | frecce di scorrimento e sfumatura | `cerca-mappa-risultati — sm` | **frecce applicate**; sfumatura respinta perché il CSS del consumer la sopprime |
| 1888571086 | mettere icona corretta | chip selezionato di `cerca-mappa-risultati` | **corretto nella main**: check semplice `010a`, non success cerchiato `006a` |
| 1888570907 | allineare | CTA plus della card 2 `md` | **già conforme** a `SPACE_BETWEEN` / `pull-right`; nessuna scrittura |
| 1888570677 | prendere pin da kit | legenda del sibling `cerca-mappa` | azionabile sul sibling: asset `ico-pin-*` del kit, non sulla pagina risultati |
| 1888570358 | equalizzare altezze | `glossario · Glossario — lg`, griglia card | azionabile ma quasi chiuso: altezza pagina residua +0,16 per banda; misurare le card, non fissare il frame pagina |
| 1888568221 | è giusto che stiano qui? | set `main-pills` nella sezione `applicative` | decisione di ownership del design system, non difetto di pagina; non spostare senza una destinazione approvata |

## Thread storici tecnicamente aperti

Dodici radici hanno una chiusura già documentata nelle risposte e sono candidate a una
successiva pulizia, ma non sono state risolte automaticamente: `1876615393`, `1876614619`,
`1876408985`, `1876408340`, `1876407197`, `1876406606`, `1876406286`, `1876378459`,
`1876377557`, `1876301748`, `1876127260`, `1876015197`.

Non includere nella pulizia automatica `1876339897`, `1876406889`, `1876304638`: restano
ambigui o ancora azionabili.
