# `appuntamenti-home` — Σ 655,36 → 114,79 (21/08)

Prima della fascia **post login**, aperta con `classifica.py --form`.

| | xs | sm | md | lg |
|---|---|---|---|---|
| kit | 1933,64 | 1711 | 1189 | 1215 |
| Figma | 1868,65 | 1664,10 | 1187,55 | 1213,55 |
| Δ | **−65** | **−46,90** | −1,45 | −1,45 |

Blocchi 1 e 3 combaciano col kit alle quattro bande. Il residuo è tutto nel blocco 2 —
le due card appuntamento non rifluiscono: il kit dà **315 + 267** a xs e **275 + 275**
(equalizzate) da sm, Figma dà 258/266 e 254/258. Le due famiglie
(`.pattern/card/appointment/office` `8775:196883` e `/consultant` `9403:88381`) non hanno
asse di breakpoint e hanno le interne fisse: è il lavoro che resta, ed è **di componente,
non di pagina**.

## Il legame sul main che rompe i consumatori senza breadcrumb

`component/hero/heading/margin-top` legato sul main di `abstract/default-12col` ha mosso
**9 consumatori di +24 a md e lg**, fra cui tre schermate chiuse (`approfondimento`,
`documentale`, `glossario`).

> **La causa non era il valore, era chi già occupava quello spazio.** Quelle pagine hanno
> un breadcrumb che porta i 24 del `margin-top` dell'`h1`; `appuntamenti-home` non ce l'ha,
> quindi lo stesso legame è giusto per una consumatrice e doppio per nove. Revocato sul main
> e applicato **per istanza** sui quattro frame di questa schermata, con la ragione nel nome
> del nodo — la forma già scritta per «la stessa main può servire due consumatori con utility
> diverse».

## L'equalizzazione si scrive sulla cella, non sul suo genitore

Portare l'altezza di equalizzazione su `c.parent` ha **collassato a 1px** le quattro card di
`brand`: il genitore non era la cella ma la **riga `WRAP` che le contiene tutte e quattro**,
e stirarla in altezza non dice niente alle celle.

> Il carrier fedele è **`minHeight` su ogni istanza di card** — che *è* scrivibile sul
> contenuto autorato di pagina — perché `doEqualize` scrive `min-height` pari al massimo
> delle altezze **naturali**, cioè deriva il numero dall'elemento che non tocca. È la stessa
> ricetta di `cerca-mappa-risultati`, vista dal lato del clamp invece che del `FILL`.

## Asset

Aggiunte alla page `Asset` per la cascata del 19/08 (kit → library → page Asset → si crea):
`ico-flush-ufficio-postale` **15065:118102** e `ico-generic-business` **15073:116999**,
COMPONENT 160×160 come le altre schede.

## Due voci di backlog mie, smentite dalla misura

- «il gradiente del banner campagna è sbagliato»: **identico riga per riga** — campionata la
  colonna x=740, `127,0,217` → `88,0,151` sui due lati.
- «la CTA dell'hero è allineata a destra»: è **centrata** in entrambi. Mi aveva ingannato il
  bordo del ritaglio.

> Terza e quarta volta che una voce di backlog ri-misurata cambia causa o sparisce. La lista
> si scrive per ricordare **dove guardare**, non cosa è vero.
