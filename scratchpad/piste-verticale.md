# Il verticale delle piste: una tensione dichiarata, e il difetto che stava sotto (02/09)

Seguito di [`piste-caroselli.md`](piste-caroselli.md), che aveva chiuso l'orizzontale e
lasciato aperto il verticale. Esito: **il verticale non si corregge** — e nel misurarlo e'
uscito il difetto vero, che e' di un'altra famiglia.

## Il fatto del kit (`slick-h-scroll`, DOM su 5 pagine x 4 larghezze)

`.slick-list` ha `padding: 8px 6px 15px 6px` e `margin: -8px -6px` (`core.css:12694`,
nessuna media query). Ne discendono **due quantita' diverse**, e sono entrambe vere:

| | valore | che cos'e' |
|---|---|---|
| **rettangolo che ritaglia** (border box) | `traccia + 23` — 8 sopra, 15 sotto | dove l'ombra puo' vivere |
| **spazio occupato nel flusso** | `traccia + 7` — 0 sopra, 7 sotto | quanto la pista spinge in giu' cio' che segue |

Misurato su **tutte** le piste `slick-h-scroll` di `home`, `brand`, `a02`, `scheda-default`
e `myposte-index`, alle quattro bande: **sopra 8, sotto 15**, senza una sola eccezione. Le
altre due famiglie di pista sono un'altra cosa e non c'entrano: `slick-scroll-items-evidence`
e `campaign-alfa` hanno `padding: 0` e `margin: 0 0 4px` (la regola del vendor), l'hero pure.

## In Figma un nodo solo non puo' essere tutti e due, e le tre forme sono tre letture

| | padY | che quantita' porta | dove sta il compenso |
|---|---|---|---|
| `myposte`, `home` (10 nodi) | **8/15** | il **ritaglio** | `padTop` dell'antenato scontato di 8 |
| `a02`, `scheda-default` (8) | **0/7** | il **flusso** | niente da scontare |
| `brand` (4) | **0/0** | ne' l'uno ne' l'altro | `padBottom` 39 = 32 + 7 |

> **La convenzione dei due riferimenti si verifica da se', ed e' questa: il `padTop`
> dell'antenato vale il `margin-top` del kit MENO 8.** Su `home` a md il kit da' 24 di
> `row-space margin-top` e Figma scrive 32; su `myposte` a md il kit da' 24 e Figma scrive
> 16. Tutti e due tornano — e nessuno dei due l'aveva scritto.

## Perche' non si corregge

Portare `a02`/`scheda-default` a `8/15` significa aggiungere **8 sopra**, e sopra la pista
non c'e' niente da cui scontarli: il primo antenato con un `paddingTop` e'
`content-wrap content-bg bg-cyan`, che **dipinge**. Accorciarlo di 8 sposta la fascia
azzurra; non accorciarlo fa scendere le card di 8 rispetto al kit. Sotto, lo sconto ci
sarebbe (`col-sm-12` `paddingBottom` 32 → 24), ma sposta i puntini, che sono stati calibrati
sul kit il 28/08 e oggi combaciano.

> **Il guadagno si misura, e qui e' piccolo: 8px di ombra al 5 %.** L'ombra della card
> estende **16 ± 2** (14 sopra e a sinistra, 18 sotto e a destra, per l'offset `2px 2px`),
> quindi il kit stesso ne rasa una parte con i suoi 8/15. Portare Figma da 0 a 8 recupera
> otto pixel di una vernice quasi invisibile, al prezzo di spostare un padding su un nodo
> che dipinge. *La regola del progetto dice che il raggio d'azione non e' una ragione per
> non correggere — ma qui non e' raggio d'azione: e' che il modello mette il ritaglio e il
> flusso sullo stesso nodo, e i due chiedono valori diversi.* Dichiarata, non eseguita.

## E cercando il verticale e' uscito il difetto vero: le card

Il rilevatore e' lo stesso dell'orizzontale — `absoluteRenderBounds` contro la scatola — e
letto in verticale dice una cosa che l'orizzontale non diceva:

| | pista | card | render della card |
|---|---|---|---|
| `home` md (pista 8/15) | 507 | 484 | sopra **8**, sotto 2 |
| `a02` md (pista 0/7) | 916 | 909 | sopra **0**, sotto 7 |
| **`brand` md (pista 0/0)** | **468** | **492** | **sotto −24** |

Su `brand` il render della card e' **piu' corto della card**: la pista, `FIXED` a 468, taglia
un contenuto da 492. E 468 e' **esattamente il valore del kit** (`.slick-track` a 1024).

> **Il kit da' alla card `.panel-cards-default` di quel carosello 414 · 390 · 468 · 390, e
> lo stesso include serve `home` e `brand`.** In Figma sono **484 su home** e **492 su
> brand**: la stessa card, due numeri diversi, tutti e due sbagliati. L'incoerenza fra
> consumatori nomina il difetto senza il kit; il kit dice di quanto.

> **E' l'alibi del contenitore congelato, in verticale.** `brand` sta a Σ 0 perche' la sua
> pista e' `FIXED` al numero giusto: nasconde 24px di contenuto per banda, e nessuna misura
> di altezza puo' vederlo. Su `home` la pista e' `HUG`, quindi il +16 esce — e siccome anche
> `home` e' a Σ 0, da qualche parte c'e' un −16 che lo compensa. Le due schermate vanno
> aperte insieme: portare la pista di `brand` a `HUG` senza correggere la card la farebbe
> crescere di 24 per banda, che e' *la misura che ricomincia a dire la verita'* ma lascia il
> difetto aperto a meta'.

## Il commento «questo nel kit e' bianco o possiamo farlo trasparente?»

Chiuso con la misura: **bianco, e non e' trasparibile.** `.steps > li:last-child::before`
e' `background-color: #fff` (`core.css:11974`) e sotto c'e' `.steps::before`, un tratto blu
`#0047bb` alto il **100 %** della lista. Prova sul reso (`scratchpad/sonda-steps.mjs`, con
l'accordion aperto e il campionamento della colonna x=9): il tratto della **prima** voce
rende `(198,198,201)` dove sotto e' blu — i `li::before` sono **coprenti**. Lo stesso vale
per il pallino, che ha `z-index: 1` e copre il tratto che gli passa dentro.

Il modello Figma e' **gia' corretto** su tutte e sei le varianti di `.atom/steps/item`
(linea `#ffffff` sulle tre `ultimo=true`, pallino bianco tranne `active`), tutto legato. La
differenza fra bianco e trasparente non si vede oggi perche' la lista sta su fondo bianco:
si vedrebbe appena finisse su una superficie colorata.

> **Il `4x76` delle varianti `ultimo=true` contro il `4x78` delle altre non e' un'incoerenza:
> e' il modello.** Le linee partono da `y=2` — i due pixel che compensano il
> `margin-top: -2px` di `.step-desc`, gia' documentato il 01/08 — quindi quelle da 78
> arrivano a 80 e si **sovrappongono** di 2 alla voce successiva, che e' cio' che serve per
> non lasciare un buco; l'ultima, che non ha niente da coprire, si ferma a 78.
