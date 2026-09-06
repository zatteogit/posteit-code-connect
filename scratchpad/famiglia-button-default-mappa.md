# La mappa delle famiglie dei bottoni: il residuo della voce 1, ri-censito (04/09)

Il residuo che la voce 1 di `RESIDUI.md` lasciava aperto diceva: *«dove il kit ha un
`.btn-xs.btn-default` e Figma lo modella con un'altra famiglia o non lo modella — `home` 17
contro 10, `brand` 13 contro 8, `posteid` 2 contro 0, `menu` e `b01` md·lg 1 contro 0,
`gamma` sm 6 contro 5. Va misurata per nodo, non per conteggio.»*

Ri-censito, **nessuno di quei numeri si riproduce**, e lo scarto vero è un decimo.

## La base dei due lati

**Kit**: `scratchpad/btn-default-padding.json`, 502 `.btn-default` resi su 50 pagine × 4
larghezze. Si divide in tre popolazioni che vanno tenute distinte, perché in Figma sono tre
famiglie:

| | n | famiglia Figma |
|---|---:|---|
| `.btn-link` (che azzera padding e raggio, `core.css:10322`) | **242** | `link` |
| `.btn-responsive` | **20** | `button-default Margin=responsive` |
| il resto | **240** | `button-default` |

**Figma**: camminata sui 200 frame contando le INSTANCE **rese** per set. ⚠ Il taglio `i % 4`
sui frame ordinati per nome non dà quattro quarti: dà **le quattro bande** — quindi
`i % 4 === 0` è la banda xs completa, tutte e 50 le pagine.

## Il join, e le tre correzioni che ha chiesto

- **`title-link` va escluso**: modella l'`<a>` dentro `h3.cards-text-heading`, che nel kit
  **non è un `.btn-default`** e quindi non sta nella base. Senza l'esclusione produce cinque
  falsi positivi, tutti pari al conteggio esatto dei `title-link` di quella pagina
  (`assistenza-home` +6, `serv-online-pagamenti` +8, `appuntamenti-home` +3, `hub-indice` +2,
  `serv-online-spedizioni` +2).
- **Gli slug divergono fra i due lati**: `bpol/carte` ↔ `carte`, `bpol/conti` ↔ `conti`,
  `index` ↔ `myposte-index`. Senza la mappa, tre pagine risultano interamente in scarto.
- ⚠ **Ho ri-digitato a mano il TSV della camminata e ci ho perso un token** (`link:1` su
  `vol-01`), che si è presentato come un difetto. Quinta volta.

## Esito: 11 nodi in scarto a xs, non decine

`home` **17 contro 17** e `brand` **13 contro 13**: combaciano. Il censimento che aveva
prodotto il «17 contro 10» non contava `button-default-on-intro` e non scendeva negli slot.

| pagina | btn kit / fig | link kit / fig |
|---|---|---|
| conti | 5 / 4 | 4 / 4 |
| carte | 3 / 2 | 4 / 4 |
| myposte-index | 1 / 0 | 20 / 20 |
| menu | 1 / 0 | 1 / 0 |
| posteid | 2 / 2 | 1 / 0 |
| bacheca | 0 / 0 | 4 / 2 |

## Il difetto grosso c'era, e nessun predicato di questo giro poteva vederlo

«Nascondi saldi» risultava **mancante** su conti e carte. Cercandolo per nome, c'è su tutte e
otto le bande — ed è un **FRAME grezzo** che si chiama
`button .btn.btn-default.btn-xs (Nascondi saldi)`, cioè un'istanza scollegata **col selettore
nel nome**.

> **Un censimento che conta le istanze per famiglia è cieco ai grezzi per costruzione**: un
> frame non è un'istanza, quindi «Figma non modella questo bottone» e «Figma lo modella con un
> frame grezzo» danno lo stesso numero. Sono due lavori diversi — costruire contro ricomporre.

E i due predicati del 04/09 non lo prendevano: quello per **nome** cerca il nome di un
componente (qui c'è un selettore), quello per **anatomia** (figlio diretto `focus-ring`) aveva
per perimetro le page di **libreria**, non le pagine di esempio.

⚠ E i `36×36` / `52×52` che sembravano «Nascondi saldi» modellato male **non sono lui**: il
loro nome dice `.btn-cta.btn-secondary.btn-responsive`, sono il pulsante flottante. I `30×30`
e `38×30` sono Condividi e Copia, corretti, con la ragione già scritta nel nome.

## Fatti del kit da non ri-derivare

`button.btn.btn-default.btn-xs.m-0` «Nascondi saldi» (`conti.shtml:160-176`, `carte` uguale),
dentro `.btn-container.btn-container-right` in `col-xs-2 col-sm-4`, misurato dal DOM a
414·768·1024·1334:

| | xs | sm · md · lg |
|---|---|---|
| etichetta (`span.hidden-xs`) | `display: none` | `block` |
| bottone | **34 × 30** | **133,05 × 36** |
| icona (`span.icon.ms-1`) | 24×24, a **5** da sinistra e **5** da destra | 24×24, a **5** da sinistra e **104,05** da destra |
| `.btn-container` | 39,66 × 30 | 213,33 × 36 (conti sm) |
| colonna | 63,66 × **38** | 237,33 × 36 |

I **104,05** si scompongono in `4,05` di whitespace fra i due `<span>` più i **100**
dell'etichetta — che in Figma il TEXT `label` misura già esatti.

> **`ms-1` / `me-1` sull'icona valgono +4, ed è il discriminante fra un icon-only da 30 e uno
> da 34.** «Nascondi saldi» (`conti:167`) e «Contatta» (`index:77`) hanno `class="icon ms-1"`
> e rendono **34**; Condividi e Copia (`conti:199`, `:211`) hanno `class="icon me-1"` e rendono
> 30 e 38. Chi taratura un bottone icon-only sulla misura di `button-icon` (30, che modella
> `.btn-cta`) sbaglia di 4 proprio dove il markup porta l'utility.

## La correzione: 8 nodi al kit alla cifra

Il modello Figma ha **due wrap annidati** e il bordo di 1px **incluso nel layout**
(`strokesIncludedInLayout: true`, la ricetta della superficie), quindi l'aritmetica è
`34 = 1 + 4 + 24 + 4 + 1` e `133,05 = 1 + 4 + 24 + 3,05 + 100 + 0 + 1`:

- `wrap` esterno: `paddingLeft 4`; `paddingRight` **4 a xs** (dove l'etichetta è spenta) e **0** da sm
- `wrap` interno: `itemSpacing` **3,05** da sm

Esito: **8 su 8** a `w = 34 / 133,05`, `h = 30 / 36`, icona a **5** dal bordo — il kit alla
cifra — e il **bordo destro non si è mosso** su nessuno (il bottone è allineato a destra e
cresce verso sinistra, come nel kit). Gate delle 200 altezze **identico riga per riga**
(impronte 3722701944 · 3799039282 · 3548158092 · 3036692565): una larghezza non muove
un'altezza, ed è la ragione per cui il difetto era sopravvissuto a ogni cancello numerico.

> ⚠ Due tentativi prima di quello giusto, e tutti e due per lo stesso motivo: **ho scritto il
> padding sulla radice invece che sul `wrap`**, e ho letto il risultato **nella stessa
> chiamata della scrittura**, che è stantia. La ricetta della famiglia era già scritta nel
> diario del 04/09 — *«il padding orizzontale di questo bottone è la SOMMA di due wrap
> annidati»* — e il bordo incluso spiega i 2px che restavano.

## Resta aperto, con la misura

- **«Contatta»** su `myposte-index`, 4 nodi: kit **34×30** a xs·md (l'etichetta è
  `hidden-xs hidden-md`) e **93,52×36** a sm·lg, con l'icona **in coda**; Figma dà
  `button-icon` 30×30 e `button-default` 90×36 — **−4** e **−3,52**, di nuovo il `ms-1`.
- **`posteid`**: manca il `.btn-link` «Alfredo Cutolo» (140,28×24).
- **`menu`**: mancano `.btn-responsive` «Scopri di più» (129,97×36) e `.btn-link` «Torna a
  tutti i prodotti e servizi» (206,27×24) — già noti dalla voce 12-bis.
- **`bacheca`**: due `.btn-link` 24×24 («Visualizza l'intero messaggio») da verificare.
- **~44 bottoni grezzi** col selettore nel nome, censiti col predicato *nome = tag seguito da
  selettore* (`/^(a|button|label|span|p|div)[. ]\s*[.a-z]/` **e** il nome contiene `.btn`, che
  esclude `button-group/…` perché dopo «button» c'è un trattino): su due bande sono 22 —
  `bacheca-messaggio` 3 `.btn-cta`, conti e carte 3 ciascuna, `login` 2. È una popolazione
  **diversa** dalle ~104 col nome nello schema vecchio già in coda.
