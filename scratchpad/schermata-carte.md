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

## La riga dei filtri: due gruppi che nel kit sono centrati e in Figma no

Il diff a lg metteva in cima «Numero movimenti: 243» (`picco 105`) e «Risultati per pagina»
(`picco 93`), e lo scostamento **non si chiudeva** con nessuna traslazione: `dy = −5` lasciava
la differenza a 36. Non era una posizione, era un **allineamento**.

Misura relativa al blocco `Movimenti`, a lg:

| | kit | Figma prima |
|---|---|---|
| «Numero movimenti: 243» | dy **298,14** | dy **290** |
| «Risultati per pagina» | dy **298,14** | dy **297,5** |

> **L'incoerenza sta dentro Figma, e si vede senza il kit**: i due testi della stessa riga erano
> a due `dy` diversi. Nel kit sono allo stesso pixel perché il wrap è
> `flex-row + align-items: center` e i due gruppi (alti 44 e 59) si centrano; in Figma il wrap
> aveva `counterAxisAlignItems: MIN`, quindi il gruppo corto restava attaccato in alto.

⚠ E vale **solo da md**: sotto 992 il wrap del kit è `flex-column` (`align-items: start`), e in
Figma è già `VERTICAL`. Applicato `CENTER` alle **4 bande md·lg** di `carte` e `conti`: i figli
escono a `7,5` e `0` dal bordo interno della riga, cioè i numeri del kit. 200 altezze ferme.

## Aperta, misurata: il pillolino di «Risultati per pagina» è 2px troppo largo

Il kit dà a `ul.container-switch` **130,09 × 59,02** costante alle quattro bande, con tre `a` di
**35,03 × 35,02** — cerchi — e un passo di **47,53** fra i `li` (8 di margine + 4,5 dello spazio
fra due `inline-block`).

Figma: `ul` **136**, tre chip **37 × 35**, gap **12,5**. Il **gap è modellato bene** (8 + 4,5); a
sbagliare è il chip, 37 invece di 35,03 — e il suo `wrap` è **35 × 33**, cioè un'ellisse dove il
kit ha un cerchio. Totale: 3 × 1,97 = **5,91** di troppo, che è esattamente lo scarto misurato
sulla `x` di «Risultati per pagina» (−6,23).

Non corretto qui: il chip è `.atom/button-group/chip/single`, un set di **8 varianti** la cui
ancora è il `.btn-group`, non `.container-switch`. Due ancore diverse restano due cose: prima di
toccarlo va misurato `.container-switch` dal kit e deciso se è la stessa famiglia.
