# Schermata `cerca-risultati` — aperta e scomposta (14/08)

**Prima aperta della fascia col form**, cioè la prossima secondo la priorità dell'utente
(`python3 tools/gate/classifica.py --form`). Σ **761**, delta **+282 / −83 / −249 / −147**.
`lg` si misura a **1200**, non 1334: la sezione Cerca disegna il frame lg a quella larghezza.

## I quattro blocchi

Il kit e Figma hanno **lo stesso numero di blocchi `main > .content`** (4) e si corrispondono
uno a uno — il che rende il confronto diretto.

| blocco | | xs | sm | md | lg |
|---|---|---|---|---|---|
| 1 · ricerca (`display-pop`) | kit | 202 | 238 | 248 | 268 |
| | **Δ** | **0** | **0** | **0** | **0** |
| 2 · `content-multiwrap` (filtri) | kit | 779 | 528 | 550 | 514 |
| | **Δ** | **+36** | **+36** | **−86** | **−38** |
| 3 · risultati correlati | kit | 1813 | 1199 | 1179 | 1185 |
| | **Δ** | **+226** | **−129** | **−165** | **−117** |
| 4 · aiutaci a migliorare | kit | 408 | 288 | 288 | 288 |
| | **Δ** | **+20** | **+10** | **+2** | **+8** |

(I numeri del kit includono il `margin-bottom` del blocco — 16 · 24 · 32 · 32 sui primi tre,
0 sull'ultimo — perché in Figma quel margine è il `paddingBottom` del blocco, ed è già così:
`0/16`, `0/24`, `0/32`, `0/32` e `0/40` sull'ultimo.)

## Cosa dicono i numeri, prima di misurare più a fondo

- **Il blocco 1 è chiuso.** Non è poco: significa che testata, `container` e il blocco di
  ricerca sono già fedeli, e che il difetto non è di impaginazione generale.
- **Il blocco 3 è il lavoro**, e ha la firma già vista sulle concept: **molto positivo a xs,
  negativo da sm**. Su questo kit quella forma è quasi sempre una **larghezza** — è la
  larghezza a decidere quante righe fa il testo — non un valore.
- **Il blocco 4 è +20 / +10 / +2 / +8**: piccolo ma non costante, quindi non è un padding
  mancante. Va scomposto per ultimo.
- **Il blocco 2 cambia segno fra sm e md** (+36 → −86): due cause diverse, o una sola che
  scatta a md. `.content-multiwrap` senza il modificatore `pattern` (verificato nel censimento
  del 14/08: `cerca-risultati` porta `content content-multiwrap display-pop`, cioè la forma
  **senza** chrome, quella corretta per Concept B).

---

## Il blocco 3, scomposto — e due difetti strutturali corretti

`.container` → riga del titolo + `.row-space` con i cinque risultati. Le **larghezze
combaciano** su entrambi i lati (414 e 1164 il container, 390 e 1140 il contenuto), quindi
l'ipotesi «è una larghezza» qui **non regge**: il difetto è dentro le righe.

| | kit | Figma (prima) | Δ |
|---|---|---|---|
| riga del titolo, xs | 68 | 36 | **−32** |
| riga del titolo, lg | 74 | 42 | **−32** |
| `.row-space`, xs | 1713 (+16 di `margin-top`) | 1987 | +258 |
| `.row-space`, lg | 1055 (+24) | 994 | −85 |

**Difetto 1 — i margini dell'`h2`.** `h2.content-heading` ha `margin: 24 0 8` e la riga del
kit li conta: 24 + 36 + 8 = 68 a xs, 24 + 42 + 8 = 74 a lg. Il **−32 costante** era tutto lì.
Corretto come `padding` 24/8 sulla cella del titolo, alle quattro bande.

**Difetto 2 — un `gap` che il kit non ha.** Le cinque `.row` dei risultati sono **adiacenti**:
617 + 525 + 250 + 276 + 45 = 1713, cioè esattamente l'altezza della `.row-space`, senza
spazi. Figma ne metteva **24 fra una e l'altra**, cioè +96. Portato a 0.

Dopo le due correzioni il blocco 3 passa da **+226 / −129 / −165 / −117** a
**+162 / −193 / −229 / −181**: −64 per banda, esattamente +32 − 96.

> **Il numero peggiora e il modello migliora, ed è la stessa cosa che è successa su `b03`.**
> Le due correzioni sono provate contro il DOM e **indipendenti dal contenuto** delle righe;
> il residuo che resta è il contenuto, riga per riga, e va scomposto separatamente. Σ di
> pagina 761 → 793.

## Il residuo, riga per riga — è il lavoro che resta

| riga | kit xs | Figma xs | Δ | kit lg | Figma lg | Δ |
|---|---|---|---|---|---|---|
| 1 `panel-cards-detailed` | 617 | 517 | −100 | 318 | 210 | −108 |
| 2 `panel-cards-detailed` | 525 | 541 | +16 | 232 | 234 | +2 |
| 3 `panel-cards-detailed` | **250** | **541** | **+291** | 232 | 234 | +2 |
| 4 `panel-cards-default-icon` | 276 | 224 | −52 | 212 | 144 | −68 |
| 5 `col-sm-12.text-center` | 45 | 52 | +7 | 61 | 52 | −9 |

> **La riga 3 non è sbagliata di 291: è una copia della riga 2.** A xs Figma le rende
> entrambe **541**, mentre il kit dà 525 e **250** — la terza ha meno contenuto. A lg le due
> coincidono davvero (232 e 232), ed è per questo che il difetto si vede a una banda sola.
> *Due righe identiche dove il kit ne ha due diverse è contenuto duplicato, non una misura da
> aggiustare.*

Le righe 1 e 4 sono **negative a tutte e due le bande** (−100/−108 e −52/−68): lì manca
contenuto, non spazio.

## Altri due difetti strutturali, corretti nello stesso giro

- **Il `margin-bottom` dei pannelli non era modellato.** `.panel-cards` ha
  `margin-bottom` **16 · 24 · 32 · 32**, cioè esattamente `component/main/section/margin-bottom`,
  che esisteva già. Il pannello **dipinge**, quindi il margine è andato sulla riga che lo
  contiene, non su di lui. Quattro righe × quattro bande.
- **Il bottone della CTA era a taglia fissa.** Il kit dà `.btn-responsive` **36 a xs·sm e 52 da
  md**, più `margin-bottom: 8`. In Figma era 52 a tutte le bande.

> **`Size=xs` non è la rampa: fuori da un `button-group` è un letterale.** Impostandolo il
> bottone è andato a **36 a tutte e quattro le bande** — cioè l'errore opposto. La rampa la
> porta l'**alias per modo** `component/button/group/responsive-size`, con
> `setProperties({ Size: createVariableAlias(v) })`. Sui bottoni dentro il gruppo `Size=xs`
> *sembrava* funzionare perché lì l'alias c'è già un livello più su.

Dopo: la riga della CTA è a **−1** alle quattro bande (il residuo è la `.row.collapse` alta 1
che il kit conta), e il blocco 3 passa a **+218 / −105 / −93 / −69**. Σ di pagina **761 → 609**.

## Il residuo è ora una firma per riga, non un numero

| riga | xs | sm | md | lg |
|---|---|---|---|---|
| 1 `panel-cards-detailed` | −84 | −100 | −76 | −84 |
| 2 `panel-cards-detailed` | +32 | +16 | +10 | +26 |
| 3 `panel-cards-detailed` | **+307** | **+16** | **+10** | **+26** |
| 4 `panel-cards-default-icon` | **−36** | **−36** | **−36** | **−36** |
| 5 CTA | −1 | −1 | −1 | −1 |

- **Le righe 2 e 3 hanno delta identico da sm in su** e divergono solo a xs: è la conferma che
  in Figma sono **lo stesso contenuto**, mentre il kit dà alla terza una card più corta (250
  contro 525 a xs).
- **La riga 4 è −36 costante a tutte e quattro le bande**: una firma così è **un elemento
  mancante di altezza fissa**, non una misura da aggiustare.
- La riga 1 è negativa ovunque (−76…−100): manca contenuto anche lì.

## Restano anche

- **blocco 2** (`content-multiwrap`): +36 / +36 / −86 / −38 — cambia segno fra sm e md,
  quindi o sono due cause o è una che scatta a md;
- **blocco 4**: +20 / +10 / +2 / +8, piccolo ma non costante — non è un padding mancante.
