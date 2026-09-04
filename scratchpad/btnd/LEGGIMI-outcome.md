# `outcome` — le misure del giro del 04/09

Materiale di lavoro della voce 2 di `RESIDUI.md`. Il verdetto sta in
[`../schermata-form-esito-01.md`](../schermata-form-esito-01.md); qui ci sono le sonde e i
file su cui è stato dato.

| file | che cos'è |
|---|---|
| `sonda_outcome.mjs` | resa di `#content-outcome` alle quattro larghezze (root, h1, p, img, btn) |
| `sonda_outcome_img.mjs` | la catena dei contenitori dall'`img` a `#content-outcome`, con margini e padding |
| `soi2.mjs` | i quattro figli di `.text-xs-center` con la loro `y`: è il file che dà l'aritmetica del flusso |
| `fig-outcome-img.png` | render dell'INSTANCE `Image` **prima** della correzione (203×142, inchiostro 142×126) |
| `cmp-outcome.png` | i due inchiostri affiancati a 161×141 — è la prova che sono la stessa illustrazione (diff medio **4,06**) |
| `fig-wrap-dopo.png` | render di `img-wrap` **dopo** la correzione |

Restano i due render e il confronto, non gli scatti di pagina né i file intermedi: quelli si
rifanno in due righe, mentre `fig-outcome-img.png` è lo stato **prima** di una scrittura che
ha cambiato il nodo, cioè l'unica copia che non si ricostruisce.

⚠ Le sonde vanno eseguite **dalla radice del repo** (`node scratchpad/btnd/…`): da `/tmp` non
risolvono `playwright-core`.

⚠ Il render di `get_screenshot` ha il **fondo di pagina opaco** sotto (`#FCFCFC`): il bbox
sull'alpha risponde «pieno» e non isola niente. L'inchiostro si trova per differenza dal fondo.
