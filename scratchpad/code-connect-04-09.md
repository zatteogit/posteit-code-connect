# I due gate Code Connect, riallineati (04/09)

Rigenerati i dump col token (voce 19 di `RESIDUI.md`) i due gate hanno smesso di tacere:
**6 problemi di accordo e 10 orfani**. Dopo il giro: **0 problemi** (4 dichiarati) e **4
orfani**, che sono gli stessi quattro dichiarati.

## Sei ghost, e i template erano rimasti sui vecchi

Il gate della copertura elencava dieci «template senza componente vivo». Interrogati per id,
**sei risolvono** — sono `COMPONENT`/`COMPONENT_SET` con `parent === null`, `remote === false`,
`removed === false`, cioè **ghost**: main cancellate che sopravvivono perché hanno istanze. E
ognuno ha un **gemello vivo con lo stesso nome**, con id in un blocco contiguo (`18462:10174`
… `18462:11905`): un rifacimento unico, dopo il quale i template sono rimasti a puntare ai
vecchi.

| template | ghost | vivo |
|---|---|---|
| `atom-button-group-chip-single` | `9187:14833` | `18462:10174` |
| `media-detailed-image-wide` | `8750:12966` | `18462:11487` |
| `media-trendy-background` | `8847:24784` | `18462:11680` |
| `posteid-logo-spid` | `15960:4452` | `18462:11807` |
| `posteid-user-link` | `15959:4455` | `18462:11862` |
| `advantage-detail-spec-boxed` | `3159:56454` | `18462:11905` |

Ripuntati tutti e sei: il gate dell'accordo passa senza nuovi drift, cioè le property dei vivi
combaciano con quelle che i template leggono.

> ⚠ **E ho rinominato una property su un GHOST prima di accorgermene.** Il gate diceva
> «`value-emphasis` letta e non dichiarata, dichiarate `type, valore-in-evidenza`»: ho letto
> un residuo del giro italianismi del 03/09 e ho rinominato — sul nodo che il template citava,
> che era il morto. Il vivo aveva **già** `value-emphasis`, e il difetto era di *indirizzo*,
> non di nome. *Prima di correggere il componente che un gate nomina, chiedi se quel
> componente è ancora vivo* — la prova è la congiunzione `parent === null && !remote &&
> !removed`, non il solo `parent`.

## Un problema dichiarato nasconde quelli veri

I quattro `carousel-h-scroll-*` puntano a un id morto **per una ragione scritta in testa al
file** dal giro che li ha creati: il carosello `slick-h-scroll` in questo file non è un
componente ma una **ricetta di composizione** applicata per pagina, e nessuno dei 38 nodi che
la portano è un `COMPONENT`. La mia ricerca indipendente (`carousel`, `scroll`, `mosaic`,
`news`, `promotion`, `box-message` su tutte le page) lo conferma: non esiste.

Finché il gate li contava come problemi, **«PROBLEMI: 4» era rumore permanente**, e il
prossimo drift vero ci sarebbe passato dentro. Ora il marcatore
**`// cc-gate: nodo-assente-dichiarato`** rende la dichiarazione leggibile dallo strumento,
che li elenca a parte ed esce 0. Mutation test eseguito: tolto il marcatore da uno dei
quattro, torna fra i problemi.

> È la stessa regola del grigio «Crescere sostenibili»: *un valore deliberato che non si
> dichiara viene ripristinato dal primo cancello che passa* — qui in forma di gate, dove una
> voce dichiarata che il gate non sa leggere **degrada il gate**.

## Tre asset scoperti, e uno è un segnaposto del kit

`logo-tg-poste`, `cart-promo`, `ico-consulente`: aggiunti alla page `Asset` in giri recenti e
mai mappati. È il buco strutturale del censimento che parte dal codice — *non può vedere un
componente nuovo*, perché la sua copertura è «tutto quello che ho già mappato».

Fatti del kit scritti nei tre template, da non ri-derivare: `logo-tg-poste` ha `src` **e**
`srcset` che puntano tutti e due all'@2x (è il markup del kit, non un refuso) e la voce
testuale accanto è commentata; **`cart-promo` è il segnaposto del kit** — un PNG 320×320 con
un disco `#D8D8D8` e nessun artwork, reso 100 a xs·sm e 160 da md, unica occorrenza
(`vol-01.shtml:97`) — quindi riprodurlo è fedeltà e sostituirlo sarebbe inventare contenuto;
`ico-consulente` è **51×51**, non 102, perché un `<img>` senza `width` prende la naturale del
file 1x.

## Aperta: 190 istanze di pagina rendono da un componente ghost

Censimento su metà dei frame (100 su 200, 9204 istanze, 437 main distinte): **94 istanze
puntano a 9 ghost**, su 14 pagine quasi tutte chiuse.

| ghost | istanze (su metà dei frame) | pagine |
|---|---:|---|
| `building-block-advantage-detail-spec-boxed` | 42 | gamma · home · landing · premium · milano-cortina · a05 · b04 |
| `.button-group-chip-single` | 30 | cerca-mappa · conti · carte |
| `.media-detailed-image-wide` | 7 | cerca-risultati · gamma · brand |
| `.media-trendy-background` | 6 | home |
| `posteid-user-link` · `posteid-logo-spid` | 3 | posteid |
| `pill-showcase/xs/right` + due `.pill-showcase-image/*` | 6 | brand · scheda-default |

### Eseguito lo stesso giorno: 9 ghost → 3, ~190 istanze → 10

**Ricensimento su tutti e 200 i frame: 18 521 istanze, 539 main distinte, 3 ghost e 10
istanze**, tutte della famiglia `pill-showcase` su `brand` e `scheda-default`. Il gate delle
altezze è **identico riga per riga** dopo ognuno dei due lotti.

Il criterio che ha reso sicuro lo swap è il **confronto della firma strutturale** ghost ⇄
vivo, non il nome: cinque coppie su sei sono risultate **identiche nodo per nodo** (25, 3, 7,
4 e 1 nodi), quindi lo swap non poteva muovere un pixel — e infatti non l'ha mosso.

> **La sesta non era identica, ed è il caso interessante:** `advantage-detail-spec-boxed`
> vivo è **124,7** dove il ghost è **122**, col TEXT `servizio` a 20 (una riga) invece di 40
> (due). Il kit dà **124,67 × 54 a xs** e **175,28 × 78 a lg** — cioè **il vivo è quello
> corretto**, ed era già stato costruito da un giro precedente senza migrare le istanze. Dopo
> lo swap i box rendono **124,67 × 54** a xs e **175,27 × 78** a lg: il kit al centesimo.
> ⚠ E il gate non si è mosso, perché le istanze erano `FILL` e prendevano già la larghezza
> dalla riga: **il difetto viveva sulla tela della variante**, che è esattamente il posto in
> cui nessuna misura di pagina lo poteva vedere.

⚠ **Restano i tre `pill-showcase`** (10 istanze): lì il vivo non ha lo stesso nome ma un
**altro modello** — `pill-showcase` con assi `breakpoint` × `picture-position` contro il
ghost `pill-showcase/xs/right`, e `.pill-showcase-image` con `asset` × `preview` × `focus`
contro `.pill-showcase-image/02/mobile/top`. Lo swap chiede di mappare i nomi vecchi sui
valori nuovi, e va fatto col kit davanti: è il giro di `brand` e `scheda-default`.
