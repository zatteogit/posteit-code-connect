# `premium` — ventiquattresima schermata del ciclo

Σ|Δ| **2772 → 8,05** (`+8 / +0 / +0 / +0`): **11812,98 · 7786 · 6761 · 6659** contro il kit
`11804,94 · 7786 · 6761 · 6659`. Cancello: **192 bande su 196 ferme**, e le quattro mosse sono
`premium` sola — `landing` compresa, che non si è spostata di un pixel.

## Il rilievo dell'utente, misurato

> «c'è molto da sistemare anche nella struttura dei frame»

Censimento su tutti i 196 frame, contando **solo il contenuto autorato in pagina** — cioè ciò
che sta sotto uno SLOT, con la regola: *entrando in uno SLOT il contenuto è di pagina, entrando
in un'ISTANZA torna a essere del main finché non si incontra un altro SLOT*.

| | per banda |
|---|---|
| frame auto-layout di pagina | ~710 |
| con **altezza congelata** (`FIXED` sull'asse che porta l'altezza) | **28** |
| con `layoutMode: NONE` e più di un figlio | 10–13 |

**Di quei 28, dodici stanno su `premium`**, contro tre delle pagine sorelle. Non è un difetto di
sistema: è concentrato, e coincideva con la prima schermata aperta in classifica.

> **L'asse che porta l'altezza dipende dal `layoutMode`, e un censimento che guarda solo
> `primaryAxisSizingMode` conta le larghezze.** Su un frame `VERTICAL` l'altezza è il primario,
> su uno `HORIZONTAL` è il counter. Contando l'asse sbagliato uscivano **~145 frame per banda**
> «congelati» su 710 — il 20 %, un numero che avrebbe fatto aprire un giro di sistema. Contando
> quello giusto sono **28**, e la larghezza fissa (679 su 710) è il modello del file: le celle
> di griglia hanno una larghezza per banda, per costruzione.

> **E i dodici non erano tutti lo stesso difetto.** `slide-current`, `container`, `content`,
> `graphic` dentro l'hero portano **altezze che il kit dichiara** (`.abstract-wrap` è
> `height: 310` a xs, `min-height` 290/356 da sm): lì il `FIXED` è il modello, non un
> congelamento. Le `col-*` invece emulavano l'**equalizzazione** con un numero fisso uguale su
> tutte le celle — che è il «trucco per banda» che il progetto scarta, e che qui **nascondeva
> 92px di contenuto per cella**: sciolte a `HUG`, l'altezza naturale è saltata da 439 a 531.

## Le quattro correzioni

1. **Le celle equalizzate sciolte** (`layoutSizingVertical: 'HUG'`): il difetto vero è emerso
   e Σ è temporaneamente salita da 574 a 926. *Un totale che sale quando si toglie un
   congelamento non è una regressione: è la misura che ricomincia a dire la verità.*
2. **b5** (`campaign-alfa-01`): mancavano i **+33** del carosello — `margin-bottom: 32` di
   `.campaign-alfa` più l'`1` di `.campaign-alfa-controls` — e il margine di sezione era finito
   sullo stesso lato. Stessa correzione di `landing`.
3. **b7** (il form) e **b2 · b6 · b8 · b9**: riportati da `landing` con un clone.
4. **b1 a lg**: −6, ed era un difetto di **token**, non di pagina (sotto).

> **Riportare i blocchi da un'altra pagina è fedele solo se lo dice il markup, non le altezze.**
> I contributi dei dieci blocchi coincidono fra `landing` e `premium` a tutte e quattro le
> bande, il che è già un forte indizio; la prova è il diff degli include, che differiscono in
> **due righe sole** — `header-content-extra` e il footer — e in nessuna del `main`.

## Il difetto che valeva sei pixel e stava in una variabile

`component/main-pills/heading/{font-size,line-height}` a lg aliasava
`typography/heading/size/**large**`, che è **28 costante**. Ma il kit dà 28/42 alla `h2` della
pillola **solo sotto `.display-pop`** (`core.css:14393`, `/* Pop generic */`, che elenca
`.panel-cards-detailed`, `-detailed-bg`, `-default-call`, `-trendy` e `.main-pills`). Senza pop
resta 24/36 — ed è il caso di `premium`, il cui `content-main` non è `display-pop` mentre quello
di `landing` lo è. Ora aliasa il gemello pop-condizionato
(`semantic/typography/heading/size/medium`, che a lg va su `Typography Variant`).

> **La correzione è mirata per costruzione.** Dove il blocco è `pop` — cioè quasi ovunque — il
> valore reso non cambia di un pixel; cambia solo dove il kit il pop non ce l'ha. È il motivo
> per cui 192 bande su 196 sono rimaste ferme mentre si toccava un token condiviso.

> **Un pin che ripete il default della collection non ha ragione di esistere.** Avevo messo
> `Typography Variant = default` sui quattro blocchi `content-main` per correggere i −6: il
> default della collection *è* `default`, quindi il pin non faceva niente — a spostare il numero
> è stata la variabile. Tolti tutti e quattro.

## Residuo dichiarato

**+8,04 a xs**, identico a `landing`: i due `campaign-alfa` rendono le frecce del carosello
**in flusso** (`.atoms/carousel-arrows` dentro `content-wrap`), dove nel kit sono fuori flusso e
sulla card senza carosello non ci sono affatto. La famiglia `banner-campagna` è condivisa da
otto pagine: va misurata prima di toccarla.
