# `carte` — aperta il 21/08

Prima schermata **aperta** della fascia col form (Σ 2), e come `scheda-default` è già a delta
zero in altezza: la decomposizione in blocchi lo conferma banda per banda.

| blocco | xs | sm | md | lg |
|---|---|---|---|---|
| `abstract/myposte-conti` | 0 | 0 | 0 | 0 |
| `content-filter` (selettore carta) | *spento a xs* | −0,02 | −0,02 | −0,02 |
| `content-main` (carta e riepilogo) | +0,01 | +0,00 | 0 | 0 |
| `content` (operazioni veloci) | 0 | 0 | 0 | 0 |
| `content` (movimenti) | **−0,50** | **−0,50** | **−0,50** | **−0,50** |

Il lavoro è quindi tutto di **cancello visivo**: blocchi 8×8 **11,26 %** a xs e **7,56 %** a lg.

## La pista dei `keybtn` era 4px a destra, su due schermate

Le prime otto regioni del diff a lg comprendevano due riquadri con `picco 114` e `109` — le
etichette delle piastrelle «Operazioni veloci». Il rilevatore di scostamento le ha nominate in
una riga: **`dx = +4`**, con la differenza che crolla da 30 a 8. Non un peso di testo (kit e
Figma sono tutti e due 14/20 Semi Bold), non un'interlinea: una **posizione**.

Misura dal DOM, `x` della prima piastrella alle quattro bande: **0 · 20 · 38 · 93**. La ricetta
del kit è di due pezzi:
- `.row.slick-scroll-items-evidence` ha `margin: 0 -12px`, cioè **annulla il padding del
  `.container`** e parte dal bordo del suo box;
- `.slick-list` ha `padding: 0 8px` **da sm in su** e **0 a xs**.

In Figma il primo pezzo mancava (la pista partiva dentro il padding, a +12) e il secondo pure
(nessun padding): −12 + 8 = **−4**, che è esattamente lo scostamento misurato.

Applicata la ricetta già scritta per `vol-01` — *si toglie il gutter al padding del contenitore e
lo si restituisce come 12/12 sugli altri figli* — su **8 bande** (`carte` e `conti`, che
condividono il blocco). Prima piastrella a **0 · 20 · 38 · 93** su tutte e otto, cioè il kit al
pixel; **200 altezze ferme alla cifra**.

> **Un padding che vale 8 da sm e 0 a xs si vede solo misurando tutte e quattro le bande.**
> Applicando l'8 anche a xs la prima piastrella usciva a 8 dove il kit la mette a 0: la
> correzione giusta su tre bande su quattro è comunque una correzione sbagliata.

## Stato dopo il primo giro

Blocchi 8×8: xs **11,26 → 10,60 %**, lg **7,56 → 7,24 %**. 200 altezze ferme alla cifra.

Regioni ancora in cima, misurate e classificate:

| | banda | causa |
|---|---|---|
| marchio del piede | xs (regione n. 1) | la voce di sistema già aperta: **117 contro 124** |
| riga «Numero movimenti / Risultati per pagina» | lg | scostamento verticale di ~5px **dentro** il blocco `Movimenti`, che nel totale è a −0,50: qualcosa sopra è più alto e qualcosa sotto più basso — da scomporre |
| chip delle carte | lg | `dx = +2` |
| **freccia di «Cerca operazioni»** | tutte | **+6px**, e la causa è di famiglia (sotto) |

> **Il vuoto fra testo e freccia è 6 nel kit e 12 in Figma, e l'inchiostro del testo finisce
> nello stesso identico pixel (201) in entrambi.** Il kit scrive `Cerca operazioni <span
> class="icon">`: lo **spazio è dentro il testo** e la scatola dell'icona attacca subito dopo.
> Figma usa la ricetta dichiarata di `link/default` — TEXT che hugga (e tronca lo spazio finale)
> più un `itemSpacing: 4` che lo rimpiazza — ma qui i due non si equivalgono. La famiglia ha
> molti consumatori: va misurata su **tutti**, non corretta su una pagina.
