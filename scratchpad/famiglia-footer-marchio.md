# Il marchio del footer, portato alla scatola del kit (04/09)

Chiusa la voce 5 di `RESIDUI.md`, aperta il 21/08 come *«il marchio del footer a xs rende
inchiostro 117 contro i 124 del kit, su tutte e 50 le pagine»*. **192 bande su 200** rendono
ora `124 × 16,06` di inchiostro a `x = 2`; il kit dà `124 × 16` a `x = 2`.

**Cancello**: 200 frame, quattro parti identiche riga per riga al baseline
(167 650,6424 · 130 525,0096 · 129 174,3335 · 128 995,4197 = **556 345,4052**, impronte
3722701944 · 3799039282 · 3548158092 · 3036692565), zero stantie, zero sbordi.

## Il kit

`<img src="logo-poste-italiane-medium.png">` dentro `.wrap-logo`, misurato dal DOM su `a01`:
**128 × 16 a tutte e quattro le bande** — nessuna regola lo ridimensiona. Il PNG è 128×16 con
**2px trasparenti per lato** (bbox alpha `2,0..126,16`), quindi l'inchiostro è **124 × 16**.

Il `.wrap-logo` invece cambia: `390×16` centrato a xs, `128×16` con `float: left` e margini
`8/32/8/0` a sm, `128,66×20` con `padding-top: 4` (`pt-md-1`) e margini `16/8/16/0` da md.

⚠ **I due file dell'`srcset` non sono lo stesso disegno scalato.** Il 1x ha 2px trasparenti
per lato e altezza 16; il @2x, riportato a scala 1, ne ha **1** e altezza **16,5**. Il
confronto va fatto col **1x**, perché è quello che il browser serve a `deviceScaleFactor: 1`,
cioè alla scala a cui questo progetto scatta il kit.

## Che cosa era davvero sbagliato

L'illustrazione di library è **148×20 di canvas con inchiostro 146,66×18,99** — rapporto
**7,724** contro il **7,75** del kit, cioè lo **0,33 %**.

| variante | istanza prima | inchiostro reso | verdetto |
|---|---|---|---|
| pubblica sm · md, privata sm · md | 125,13 × 16,85 | **124 × 16,00** | già **giusto** |
| pubblica xs, privata xs | 118,4 × 16 | **117,33 × 15,19** | il difetto |

> **Il difetto era di due varianti su sei, non di sei — e le quattro corrette lo erano con la
> scatola del kit nascosta in due compensatori.** Il `wrap` portava `paddingLeft/Right`
> **1,43** (cioè `(128 − 125,13)/2`) e `paddingTop/Bottom` **7,57** e **3,15** (cioè 8 e 4
> meno lo 0,85 di troppo dell'istanza). Valori a due decimali che non stanno su nessuna scala
> sono la firma di un aggiustamento fatto per far tornare un totale.

## La forma

Un frame **`logo` 128×16** — la scatola dell'`<img>` — con dentro l'istanza a `125,13×16,85`
posata in assoluto: l'inchiostro esce **124 × 16,06** a `x = 2`, e i 2px per lato *sono* il
margine trasparente del PNG, che così viene dal modello invece che da un padding. I padding
del `wrap` tornano ai valori del kit: **0** orizzontale, **8/8** a sm (`my-sm-2`), **4/0** da
md (`pt-md-1`).

Effetto sull'altezza: **nessuno**. Le due varianti `HUG` in verticale perdono 0,85 dal figlio
e lo riprendono nel padding; le quattro `FIXED` non si muovono.

> **La scatola dell'istanza resta 125,13×16,85, che NON è un rescale uniforme** (0,84547 in
> larghezza contro 0,8425 in altezza, cioè una deformazione dello 0,35 %). È la misura che le
> quattro varianti corrette già usavano e che rende `124 × 16` alla cifra; un rescale uniforme
> darebbe `124 × 16,06` o `123,57 × 16`. La deformazione è dichiarata, ed è **dello stesso
> ordine della differenza fra i due rapporti d'inchiostro** (0,33 %): non si sta piegando
> un'illustrazione, si sta assorbendo lo scarto fra due disegni quasi identici.

## Due code

- **`milano-cortina`** usa `footer-milano-cortina`, dove il marchio è un **TEXT «Poste
  Italiane» 111×20** invece dell'illustrazione, mentre il kit
  (`footer-content-info-milano-cortina.html:174-176`) ha lo **stesso** `<img>` dentro lo stesso
  `.wrap-logo`. Voce nuova: chiede la misura kit-side di quel footer, perché sostituirlo cambia
  111→124 di larghezza e 20→16 di altezza su una schermata chiusa.
- **`login`** ha il ramo spento un livello sopra (`Row: false`): è una scelta di pagina, già
  passata dal suo cancello visivo, non un effetto di questa correzione.

## E il render di pagina mentiva

Misurato il marchio nel PNG del frame `form-esito-01 — xs` **dopo** la correzione: `145..262 =
118`, cioè il valore vecchio. Due richieste con `maxDimension` diverso hanno restituito lo
stesso file (**md5 identico**): era la cache.

> **Il giudice è il raster del NODO, non quello della pagina.** Rasterizzato il solo frame
> `logo` (chiave di cache diversa), l'inchiostro esce **124 × 16 a x = 2** contro il fondo
> giallo della fedbar — il kit alla cifra. E la geometria lo diceva già: la `x` d'inizio
> coincideva col kit (145) in tutte e due le letture, ed è la larghezza che era vecchia:
> *quando un raster sbaglia solo una delle due estremità, non è la geometria a essere
> sbagliata.*
