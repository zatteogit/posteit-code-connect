# `navbar-object`: da zero consumatori a 480 (02/09)

Ciclo per famiglia, dentro il giro di raffinamento dei componenti (direttiva utente:
*«no annidamenti inutili … componentizzazione delle strutture ripetute in modo
flessibile»*). La famiglia era stata costruita il 26/08 misurando gli stati, e da allora
aveva **0 istanze**: tutti i bottoni della testata erano frame grezzi.

**Cancello: 204 altezze identiche riga per riga al baseline** — 168 658,6424 ·
131 318,0096 · 130 040,3335 · 129 861,4197 = **559 878,4052**, zero stantie, zero sbordi.
Le righe dei bottoni della testata hanno altezza fissa (52 xs / 64 sm+), quindi il gate
numerico è cieco qui: la verifica vera è il confronto delle **x** contro il DOM.

## Il censimento: 11 grezzi, in due generazioni di nomi

Il giro precedente ne aveva trovati **7**, cercando i FRAME il cui nome è quello di un
componente. Ne mancavano **4**, e per una ragione che vale oltre questo caso: si chiamavano
`navbar/object`, cioè il nome che il set aveva **prima della rinomina** — il predicato
cercava `navbar-object`. Erano il menu esteso (×2) e la lente (×2).

> **Un censimento «per nome di componente» misura i nomi di OGGI.** Ogni rinomina di una
> famiglia lascia dietro di sé i grezzi battezzati col nome vecchio, e il predicato smette
> di vederli senza fallire. Il rimedio è cercare **anche** i nomi storici — che il diario
> conserva — oppure la **firma strutturale**, che una rinomina non tocca.

| # | dove | grezzo | kit |
|---|---|---|---|
| 1-2 | menu, `collapsed` | 26×30 | **36×44** a xs |
| 3-4 | menu, `extended` | 84×46 | **95,48×44** da sm |
| 5-6 | lente | 32×32 | **47,98×47** |
| 7 | «Vai a Poste.it» | 129×28 | **128,22×24**, ed è un `.btn-link` |
| 8 | assistenza (my) | 26×30 | 44×44 fino a md, **137,38×44** a lg |
| 9 | bacheca (my) | 26×30 | **44×44** sempre |
| 10 | assistenza (vol) | 44×30 | 44×44 a xs·sm, **137,38×44** da md |
| 11 | chiudi (vol) | 36×30 | **36×47** |

> **Le posizioni rese combaciavano già col kit prima del giro** (svg del menu a 12/28/46/101,
> lente a 370,02/712,02/950,02/1205,02): era un difetto di **modello**, non di resa —
> scatole interne sbagliate, nessuno stato, nessun anello di fuoco, e undici nodi che
> nessuna correzione della famiglia poteva raggiungere. Il valore del giro non è un pixel
> spostato: è che da qui in poi una correzione alla famiglia arriva a tutti.

## L'asse `icona`, e perché il padding della radice dipende da cosa c'è dentro

`.navbar-object` ha `padding: 6px` (`core.css:8523`) e `padding: 6px 10px` **solo se non
contiene `.icon-round`** (`:8533`, con `:not(:has())`). Quindi la radice non ha un padding
suo: ce l'ha in funzione del figlio. Da qui tre valori, ognuno con la sua ancora:

| valore | ancora | radice | icona | senza etichetta |
|---|---|---|---|---|
| `plain` | `:8533` + `:8537` (margin 4/0) | 6/10 | 24×32 nuda | **44×44** |
| `round` | `:7811`, `:7850` | 6/6 | cerchio 32 giallo | **44×44** |
| `round-menu` | + `:12734` e `:12721` | 6/6 | cerchio per modo | **36×44** xs, 95,48×44 da sm |

`round-menu` non chiede una variante per banda: due variabili per modo bastano —
`component/header/menu-icon/bg` (trasparente xs / giallo sm+, esisteva) sul fill e
**`component/header/menu-icon/padding-x`** (0 xs / 4 sm+, creata qui) sul padding
orizzontale. Con `HUG` il cerchio esce 24 a xs e 32 da sm da sé.

> **La domanda che ha deciso l'asse non è «quante forme ci sono» ma «da che cosa dipende il
> padding della radice».** Il set esistente aveva il padding di `plain` (6/10) col cerchio di
> `round`: internamente coerente, e sbagliato per tutte e due le forme del kit. Un set con
> zero consumatori non ha nessuno che se ne accorga.

## Il menu: due nodi diventano un'istanza sola

`hamburger` conteneva `collapsed` (26×30) ed `extended` (84×46), accesi da
`component/header/main/show-{collapsed,extended}-menu`. Con `round-menu` la stessa cosa la fa
**una istanza**, con `Has Label` legato per alias a `component/header/main/show-label-menu`
(false a xs, true da sm): 36×44 a xs e 96×44 da sm, cioè il kit.

> **Il contenitore `hamburger` non era un involucro puro: portava
> `componentPropertyReferences = {visible: 'show-menu'}`.** Sciolto spostando il riferimento
> sull'istanza — che è la stessa mossa già pagata al contrario sull'involucro di
> `hero-intro`, dove il portatore era invece un valore per consumatore. *Prima di sciogliere
> un involucro si guardano tutte e tre le cose che può portare: valori propri, override delle
> sue istanze, riferimenti di property.*

## I due difetti che il giro ha trovato sulla barra loggata

- **Gap 16 dove il kit dà 8.** `right` della variante `area=my` distanziava i bottoni di 16;
  nel kit assistenza→bacheca è **8** e bacheca→profilo **12**, cioè 8 più il `margin-left: 4`
  di `.ms-1` sul bottone profilo — messo sul `wrap` della bacheca, non sul profilo, così
  l'istanza `.user` non si tocca. Le sorelle `public` e `vol` avevano già 8: *l'incoerenza fra
  varianti sorelle è il rilevatore, e non chiede il kit.*
- ⚠ **Correggere la main non bastava: i 24 frame della sezione MyPoste portavano un override
  di `itemSpacing`**, il residuo della perturbazione del 02/09 («la leva puntata sull'albero»).
  Si toglie scrivendo **il valore della main** sull'istanza; azzerare non toglie l'override,
  lo crea. Dopo: assistenza 256, bacheca 308, profilo 364 a xs e 874/1020/1076 a lg — il kit
  al pixel.

> **La firma che distingue un override da una scatola stantia è che il ricalcolo non lo
> scioglie.** Una camminata completa su 12 227 nodi ha lasciato il gap a 16; una scrittura del
> valore della main l'ha chiuso. *Se il ricalcolo non basta, non era stantia.*

## Le due deviazioni dichiarate

Il kit rende `a.navbar-object` diverso da `button.navbar-object` (difetto **28** di
`CENSIMENTO.md`): 47 di altezza invece di 44, padding 6/6 invece di 6/10, e lo spazio bianco
del markup che diventa ~4px veri. Le varianti modellano la resa del `<button>` — quella
voluta — e le due deviazioni stanno come **override dichiarati nel nome del nodo**:

- lente: `paddingRight 9,98` = 6 del kit + 3,98 di spazio bianco → **47,98**, icona a +6;
- chiudi: `padding 6/6` invece di 6/10 → **36** senza etichetta, 93,88 da md.

> **Modellare la resa di un difetto lo rende permanente; ignorarla rompe la fedeltà.** La via
> di mezzo che questo file usa già: la main porta l'intenzione, l'istanza porta la deviazione
> **con la ragione scritta**, e il difetto va nell'archivio delle segnalazioni.

## Verifica

Confronto delle `x` contro il DOM del kit, per banda:

| pagina | banda | esito |
|---|---|---|
| `home` | xs·sm·md·lg | menu, marchio e lente **al centesimo** (menu x 6/18/36/91, svg 12/28/46/101; lente 360,02/702,02/940,02/1195,02) |
| `vol-01` | xs·sm·md·lg | assistenza 320/662/748/1003, chiudi 372/714/894/1149 — **esatti** |
| `myposte-index` | xs·lg | assistenza 256/874, bacheca 308/1020, profilo 364/1076 — **esatti** |

Residui dichiarati, tutti di metrica del carattere: «Menu» 44 contro 43,48, «Assistenza» 138
contro 137,38, «Vai a Poste.it» 129 contro 128,22.

## Aperte

- **`Is Link` non è fra le property di `building-block-link`**: il set dichiara `Label`,
  `Has Icon`, `Icon Type`, `Focus Ring`, `State`, `Icon Position`. La nota del 28/08 la dava
  ripristinata. Da riverificare col gate Code Connect, che quella property la legge.
- `component/header/main/show-collapsed-menu` e `show-extended-menu` non pilotano più il
  menu: da censire prima di ritirarle, perché possono avere altri consumatori.

## Coda: `Is Link` era sparita da tutti e cinque i set (02/09)

Aperta verificando il template del link ricomposto. `building-block-link` non dichiarava
`Is Link`; il censimento esteso alle dieci famiglie della page Action dice che **non la
dichiarava nessuna**, mentre **cinque template la leggono** — `link-default`,
`button-text-default`, `button-text-on-intro`, `button-icon`, `button-default`.

| set | template |
|---|---|
| `building-block-link` `9187:15713` | `link-default.figma.ts` |
| `building-block-button-default` `9175:60198` | `button-text-default.figma.ts` |
| `building-block-button-default-on-intro` `9225:20778` | `button-text-on-intro.figma.ts` |
| `building-block-button-icon` `9175:59885` | `button-icon.figma.ts` |
| `building-block-button-solid` `9175:59572` | `button-default.figma.ts` |

> **Il difetto e’ silenzioso perche’ il markup resta valido.** `getBoolean` su una property
> non dichiarata torna `undefined`, che e’ falsy: i cinque template emettevano **sempre
> `<button type="button">`**, dove il default della property e’ `<a href>` e il kit ha
> 50 `<a>` contro 22 `<button>`. Nessun errore, nessuna resa diversa in Figma, e nessun gate
> lo vede finche’ il dump delle property e’ vecchio. E’ la stessa firma gia’ pagata il 28/08
> con `Full Width At Xs` (`getBoolean` su un asse VARIANTE).

> **La causa piu’ probabile e’ un censimento delle property orfane.** `Is Link` e’ non
> visiva *per disegno* — nessun nodo la referenzia, perche’ a leggerla e’ solo Code Connect —
> quindi ogni predicato «property dichiarata che nessun nodo referenzia» la trova, e la
> propone per la cancellazione con la stessa forma delle sette orfane vere gia’ chiuse in
> questo file. Ripristinata su tutti e cinque, con la ragione **nella descrizione del set**:
> e’ l’unico posto dove il prossimo censimento la legge prima di cancellarla.

Il template di `navbar-object` e’ stato aggiornato all’asse nuovo: due mappe di stringhe
(`iconaSpan` per le classi dell’icona, `iconaRoot` per il modificatore `navbar-object-mainmenu`
della radice). `npx tsc --noEmit` pulito. ⚠ Su `navbar-object` `Is Link` **non** si aggiunge:
li’ il tag cambia davvero la resa (difetto 28), quindi non sarebbe una property non visiva ma
un asse — resta la divergenza 4 gia’ scritta nel template.

**Gate dopo il ripristino**: 204 altezze a 168 658,6424 · 131 318,0096 · 130 040,3335 ·
129 861,4197 = **559 878,4052**, zero stantie e zero sbordi.
