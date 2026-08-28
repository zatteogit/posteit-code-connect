# Il drawer Assistenza aperto — misure e costruzione (28/08)

Richiesta dell'utente: *«ricostruisci il drawer assistenza aperto su pagine di esempio»*.

Il drawer è uno **stato nascosto**: `includes-da/navigation/right-side-offcanvas.html` è incluso
da **53 pagine** e nasce sempre `side-offcanvas-close` (translate ±548 + `visibility: hidden`),
quindi nessuna misura statica lo vede. Tutte le misure qui sotto vengono dal DOM col drawer
aperto:

```
node tools/gate/sonda_dom.mjs --pagina=cerca --larghezze=414,768,1024,1334 \
  --js="document.querySelectorAll('.side-offcanvas').forEach(e=>e.classList.remove('side-offcanvas-close'))" \
  --sel='...'
```

## 1. Il guscio

| | xs (414) | sm · md · lg |
|---|---|---|
| box | **414 × 100vh** (`100vw` di larghezza) | **548 × 100vh** |
| padding | **60 / 0 / 24 / 24** | **84 / 24 / 24 / 48** |
| fondo | bianco | bianco |
| posizione | `fixed`, `top 0`, `right 0`, `z-index 1041`, `overflow hidden` | idem |
| bottone chiudi | 24×27 a `x = W−44`, `y 20` | 24×27 a `x = W−46`, `y 36` |
| `.side-offcanvas-content-wrap` | **342** | **428** |

Il velo dietro è `#overlay` (`#1A1C1E` al 50 %), già modellato dal set `scrim tipo=offcanvas`.

## 2. Il contenuto

`h2.title-large` **«Assistenza»** — 28/42, peso 700, `letter-spacing 0,19`, `margin-bottom`
**24 a xs / 32 da sm** — poi cinque `.side-offcanvas-obj` distanti **24 a xs / 32 da sm**:

| # | classe | contenuto | altezza xs | altezza sm+ |
|---|---|---|---:|---:|
| 1 | `main-pills main-pills-basic` | `h3` «Scopri di più» + **accordion** (`panel-group-accordion`, primo pannello aperto), voci «Lorem ipsum voce 01…03» | **314** | **266** |
| 2 | `main-pills main-pills-basic` | `h3` «Scopri di più» + `list-arrow list-arrow-large fw-semibold` ×3 («Domande frequenti», «Video tutorial», «Recupero credenziali») | **134** | **134** |
| 3 | `panel-cards-basic panel-cards-wizard` | «Chiedi aiuto all'assistente digitale» → «Chatta ora» · `ico-cloud-chatbot` | **182** | **150** |
| 4 | idem | «Ti chiamiamo noi» → «Richiedi contatto» · `ico-cloud-consulente` | **182** | **150** |
| 5 | idem | «Chiamaci al numero verde» → «Chiama» · `ico-cloud-online` | **230** | **174** |

Somma verificata: xs `42+24+314+24+134+24+182+24+182+24+230 = 1204` (+24 di coda = **1228**, il
`side-offcanvas-content-wrap` misurato); sm `42+32+266+32+134+32+150+32+150+32+174 = 1076`
(+32 = **1108** ✓).

`.panel-cards-basic` azzera il padding del `.panel-wrap` (`core.css:9048`), quindi le tre card
del drawer hanno **padding 0** — la variante `default` con 16/24 modella l'altra forma, quella
della demo `cards-wizard-01.html`.

L'illustrazione delle card wizard è **128,47 × 90,86 a xs** e **126,64 × 89,56 da sm**: quasi
costante. ⚠ In Figma `wizard/default` la dà **159 (xs) → 121 (sm)**, cioè un'illustrazione che
*rimpicciolisce* di 38px dove il kit la tiene ferma. È un difetto di modello, non un asse.

## 3. Gli asset: la cascata si chiude al PRIMO gradino

Le tre illustrazioni sono in library, e il nome della variante coincide col testo della card:

| card | file del kit | variante di library |
|---|---|---|
| «Chiedi aiuto all'assistente digitale» | `ico-cloud-chatbot.png` | `Variant=AssistenzaChiediAssistenteDigitaleChatBot` |
| «Ti chiamiamo noi» | `ico-cloud-consulente.png` | `Variant=AssistenzaTiChiamiamoNoi` |
| «Chiamaci al numero verde» | `ico-cloud-online.png` | `Variant=AssistenzaChiamaci` |

Vanno usate come **istanze di main remoti**, non copiate nella page `Asset`.

## 4. Che cosa c'era già in Figma

`offcanvas/default` (**11315:81023**, page Navigation) — guscio 548 con `header = default |
profilo | sites | bacheca` e due `side-offcanvas-obj` vuoti come punti di composizione. La
descrizione riportava già le misure dal DOM. **Zero istanze in tutto il file**: era un
componente di catalogo mai composto.

Difetti trovati e corretti (28/08):

- **nessuna banda xs.** Aggiunte cinque variabili per modo invece di una variante (§6 del piano:
  se cambia solo un valore, il carrier è la variabile):
  `component/offcanvas/{width, padding-top, padding-right, padding-left, obj-gap}` =
  414·548 / 60·84 / 0·24 / 24·48 / 24·32.
- **`paddingBottom` 90** dove il kit dà **24**. Corretto (costante a tutte le bande).

Restano da fare: il contenuto (cinque `obj`), la correzione dell'illustrazione di
`wizard/default`, e l'istanziazione su una schermata di esempio.
