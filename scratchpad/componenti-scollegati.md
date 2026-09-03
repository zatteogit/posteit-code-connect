# 38 componenti scollegati, ricomposti (02/09)

Seconda metà della direttiva utente sul raffinamento: *«componentizzazione delle strutture
ripetute in modo flessibile (con slot)»*. Il censimento delle **firme strutturali** dei
sottoalberi autorati dentro i componenti — tipi e nomi in preordine fino a profondità 3,
escludendo tutto ciò che sta dentro un'istanza — dà **499 firme, 25 condivise da due o più
famiglie**. Le prime due, con 8 famiglie e 95 + 81 occorrenze, sono la stessa cosa:
`F:wrap(I:icona, T:label)` e la sua versione con `E:motion`, cioè **l'anatomia interna di un
bottone**, autorata a mano dentro famiglie che un bottone dovrebbero istanziarlo.

## Il censimento che nomina la classe

Il predicato che la isola non è la firma ma il **nome**: un FRAME grezzo che si chiama come
un componente. Su 11 page di libreria: **59 nodi**, in 11 famiglie —
`modal` 12 · `box-message-default-medium` 12 · `card-bg-stretch` 10 · `header` 8 ·
`card-default-icon` 6 · `box-message-default-large` 4 · `box-message-rack-*` 3 ·
`card-reactive` · `card-comparison` · `list-file-item` 1 ciascuno.

Sono **istanze scollegate**, e due prove indipendenti lo dicono: hanno l'anatomia completa
del componente (il `wrap` con raggio 999, il `motion · ripple`, il `focus-ring`) e portano i
nomi che i set avevano **prima della rinomina** del 02/09 (`button/default/on-light`,
`button/text/on-concept`, `link/default`, `button/download`) — nomi che nel file non
esistono più. Gli id sono un blocco contiguo (`15818:*`): un evento unico.

## Che cosa autorizza la ricomposizione

Lo stesso predicato del giro sugli involucri, applicato al grezzo **e a tutti i suoi
discendenti** (372 nodi): quali override portano le istanze? **Zero contenuto editoriale.**
Ciò che si trova è il rumore della perturbazione (`itemSpacing`, `primaryAxisSizingMode`,
`counterAxisSizingMode`, e `boundVariables` — che è la firma di un `itemSpacing` scritto
dentro un'istanza, che cancella il legame) più `height`/`width` su nodi `ABSOLUTE`
(`ripple`, `focus-ring`) e sei `annotations`.

## La variante si sceglie dalla VERNICE misurata, non dal nome

`button/default/on-light` è un nome solo e nasconde due varianti: nel `modal` i «Close» hanno
fill `#ffffff` e stroke `#0047bb` → `Type=secondary`, i «Save changes» fill `#0047bb` →
`Type=primary`. La taglia la dice l'altezza: **52 = `Size=default`, 36 = `Size=xs`**.

Ricomposti **38 nodi**: `box-message-default-medium` 12, `modal` 12, `box-message-default-large`
4, `header` 1 (la CTA «Invia ora»), `list-file-item` 1, `card-bg-stretch` 4 e
`box-message-rack-custom` 2 (link). **Gate 204 altezze identico alla cifra a ogni lotto.**

## Quello che NON si ricompone, e perché

> **L'istanza rende la misura giusta solo se il grezzo modellava davvero quel componente.**
> I sei `link/default` di `card-default-icon` sono **190×30**, l'istanza ne dà **142×24**:
> non sono link, sono **titoli-link** — un `<a>` dentro `<h3 class="cards-text-heading">`,
> che l'ancora di `building-block-link` non copre. È la voce già aperta nel diario, e chi li
> ha scollegati lo ha fatto per cambiare la tipografia. Il discriminante è **l'altezza della
> scatola**: 24 è la scatola del link, 30 è quella del titolo. Restano grezzi (con `card-reactive`,
> 163×30) finché la voce non si chiude costruendo la variante che manca.

Restano fuori anche i 7 `button/text/on-concept` di `header` (bottoni della testata, alcuni
solo-icona: chiedono `building-block-button-icon`, da misurare), i 6 frame **vuoti** 69×28 di
`card-bg-stretch` e l'unico `button/text/default` vuoto di `card-comparison`.

## Tre trappole del giro

- ⚠ **`insertChild` dentro un COMPONENT rigenera gli id dei nodi vicini.** Una lista di id
  raccolta da un censimento **prima** delle scritture diventa inservibile a metà passata: la
  seconda corsa ha risposto «assente» su sette nodi che invece esistevano, con un id nuovo. Si
  ri-censisce per **nome**, non si riusa la lista.
- ⚠ **`getNodeByIdAsync` su un nodo appena invalidato non solleva: solleva il primo accesso a
  un suo CAMPO** (`in get_characters: The node … does not exist`). L'errore nomina un figlio,
  non la radice, e manda a cercare il difetto un livello sotto.
- ⚠ **`createInstance()` nasce alla larghezza della variante, e `layoutSizingHorizontal`
  copiato dal grezzo la CONGELA lì.** Quattro link sono rimasti `FIXED 142` con 242 di
  contenuto. Portati a `HUG` escono **238**, cioè la larghezza del grezzo alla cifra — che è
  anche la prova che la ricomposizione è fedele.

## Coda del giro

**Rimossi 7 gusci vuoti e spenti** — sei `link/default` 69×28 in `card-bg-stretch` e un
`button/text/default` 84×36 in `card-comparison`: frame senza figli, `visible: false`,
`absoluteRenderBounds === null`. Sono il residuo che lo scollegamento lascia quando l'istanza
svuotata era già nascosta; non possono mostrare niente nemmeno accesi.

**I sette dell'header restano, annotati nel nome** con misura, icona ed etichetta:
`26×30` menu ×2 · `129×28` «Vai a Poste.it» · `26×30` assistenza · `26×30` notifiche/Bacheca ·
`44×30` assistenza · `36×30` chiudi. Sono bottoni **solo-icona** (l'etichetta c'è ed è spenta),
e la famiglia va scelta misurando: `building-block-button-icon` non ha etichetta,
`building-block-button-default-on-intro` ce l'ha ma non ha un interruttore per spegnerla.
⚠ L'header sta su tutte e 50 le pagine e la sua altezza è fissa, quindi il gate numerico **non
vede** un errore lì: la verifica dovrà essere il confronto visivo.

**Conto del giro**: 59 grezzi → **14** (7 titoli-link + 7 header), 38 ricomposti in istanze,
7 rimossi. Gate 204 altezze **559 874,4052** — identico alla cifra a ognuno dei sei passi.

## Chiusura (02/09): 59 → 0

Le due code aperte sono state chiuse in due giri distinti.

**I sette dell'header erano undici**, e la famiglia era `navbar-object` — diario in
[`famiglia-navbar-object.md`](famiglia-navbar-object.md). I quattro in più portavano il
nome che il set aveva **prima della rinomina** (`navbar/object`), quindi il predicato per
nome non li vedeva.

**I sette titoli-link hanno avuto la loro famiglia**, `building-block-title-link`
(`18625:592`), clone di `building-block-link` ritipizzato:

| | `building-block-link` | `building-block-title-link` |
|---|---|---|
| ancora | `.btn.btn-link` (core.css:10322) | `a` dentro `h3.cards-text-heading` |
| corpo | 16/24 | **20/30 Semi Bold** |
| scatola | 24 | **30** |
| stile | `body/medium/semibold` | `heading/small` · `heading/small-hover` |

> **Il corpo non viene da una classe della card.** `.panel-cards .cards-text-heading`
> (core.css:9073) dichiara solo `margin-top: 0` e `color: inherit`: il 20/30 è la regola
> base di `h3`, il blu la regola generica `a`, l'hover `a:hover` (#4270E4 + underline). È
> per questo che due ancore diverse danno due famiglie e non un asse `size`: il markup
> emesso è un altro, e vale **solo dentro** l'`h3`.

> ⚠ **La propagazione dello stile fra varianti sorelle NON avviene su questa famiglia.** Su
> `link/default` una `setTextStyleIdAsync` su un'etichetta cambiava tutte e sei, e per
> quello l'underline di hover era stata dichiarata non scrivibile. Qui, scrivendo
> `heading/small` su tutte e sei e poi `heading/small-hover` sulle due hover, le sei tengono
> ognuna il proprio stile. *La regola era già scritta — «va provata per famiglia» — ed è
> l'unica ragione per cui questo stato è modellabile.*

> **E `heading/small-hover` esisteva già, senza consumatori**: 20/30 Semi Bold con
> `UNDERLINE`. Qualcuno aveva misurato lo stato del titolo-link e creato lo stile senza che
> ci fosse una famiglia da vestirci. *Prima di modellare un ruolo, chiedi chi lo porta già* —
> qui il pezzo mancante non era lo stile, era il componente.

⚠ **Quattro delle sette istanze sono nate a 142 invece che a 190**: `createInstance()` nasce
alla larghezza della variante e `layoutSizingHorizontal = 'FIXED'` copiato dal grezzo la
congela lì. Rimessa la larghezza autorata. È la stessa trappola già pagata nel giro
precedente, e la firma è identica: il sizing copiato è giusto, il valore no.

**Code Connect**: `code-connect/action/title-link.figma.ts` (id `title-link`), e i due
template delle card che cercavano il titolo — `card-simple-icon` e `card-reactive-default` —
ora chiamano `findConnectedInstance('title-link')`. Il primo dichiarava esplicitamente il
difetto: *«il nodo è un FRAME staccato, quindi `findConnectedInstance` non lo trova e
`ctaLabel` restava vuota … se e quando tornerà a essere un'istanza»*. È tornato.
`npx tsc --noEmit` pulito.

**Censimento finale** su undici page di libreria: **zero** frame grezzi col nome di un
componente nello schema vecchio, escluso ciò che non è un'istanza scollegata — tre blocchi di
documentazione su Action (`button/*` 1152×212, figlio `varianti`, dentro il cartiglio «button
— on dark») e cinque frame di artwork vettoriale su Feedback (`atom/message/state`,
`atom/profile-completion-ring`).

> ⚠ **Il predicato va tenuto stretto, e i due allargamenti provati lo dimostrano.** «Nome
> uguale a un componente vivo» dà **33** falsi positivi, perché esistono componenti chiamati
> `list`, `footer`, `steps`; «porta `focus-ring` o `motion · ripple`» ne dà **89**, perché
> quella è l'anatomia delle varianti dei bottoni stessi. Il predicato che discrimina è il
> **nome nello schema vecchio con lo slash**: un frame chiamato così è un'istanza scollegata
> prima della rinomina, un frame chiamato `footer` è un frame chiamato footer.

**Gate 204 altezze**: 168 658,6424 · 131 318,0096 · 130 040,3335 · 129 861,4197 =
**559 878,4052**, identico riga per riga, zero stantie e zero sbordi.
