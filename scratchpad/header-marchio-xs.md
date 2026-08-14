# Il marchio dell'header a xs — 50 pagine su 50 a delta 0 (13/08)

Voce 4 di HANDOFF («l'header slim a xs: il logo parte a x=6 in Figma e a x=20 nel kit»).
Il rilievo era giusto nella direzione e sbagliato in tre cose: il numero non e' 20 ma **18**,
non riguarda solo l'header slim, e la causa non era un valore mancante ma **un token azzerato
da una misura fatta su una pagina sola**.

## Il kit, misurato dal DOM

`core.css:12786-12790`, dentro `@media (max-width:767px)`:

```
#content-navbar .navbar .navbar-brand { height: 3.25rem; width: auto; margin: 0 12px }
#content-navbar .navbar-brand > img   { max-width: 9.375rem }   /* 150 */
```

Da sm vale la regola base (`core.css:8495-8500`): `width: 194px`, nessun margine.

Il margine **c'e' su tutte e cinquanta le pagine** — `m=0/12/0/12` misurato su ognuna a 414.
Quello che cambia e' se si **vede**, e lo decide la presenza del gruppo di sinistra:

| famiglia | wrap a 414 | `.navbar-brand` |
|---|---|---|
| header pubblico (gruppo sinistro presente) | `(6,114) (120,174) (294,114)` | **132**, centrato: i due 12 si annullano |
| header my / VOL / slim (gruppo sinistro assente) | `(6,174) (180,228)` | **18**: il 12 di sinistra si vede |

Il discriminante **non e' il numero di wrap** — `profilo` ne ha tre e rende 18, perche' il
primo e' largo 0.

## Il difetto in Figma, e perche' era stato introdotto

`component/header/brand/margin-x` (allora `…/margin-left`, `VariableID:12856:38`) valeva
**0 a tutti e quattro i modi**, ed era legata al solo `paddingLeft` del frame `navbar-brand`.
La sua descrizione diceva perche':

> «misurato dal DOM, a 414 il kit rende `a.navbar-brand` a `132..282`, cioe' esattamente la
> larghezza del logo (150) senza rientro […] Il 12 che stava a xs spostava il logo di 6px a
> destra.»

`132..282` e' **una pagina con il gruppo di sinistra**. Li' il marchio e' centrato e togliere
il 12 non sposta niente — la misura era vera e la generalizzazione falsa. Sulle 12 pagine
senza gruppo sinistro (login, i quattro `form`, `vol-01`, le sei MyPoste) il marchio stava a
**6** invece che a 18.

> **Una misura fatta dove due errori si annullano non e' una misura debole: e' una misura che
> conferma qualunque cosa.** Il controllo che discrimina non e' ripetere su un'altra pagina a
> caso — e' chiedersi *quale meccanismo* rende invisibile il valore, e cercare la pagina in cui
> quel meccanismo non c'e'.

## La correzione

Un token solo, al tier giusto: `component/header/brand/margin-x` = **12 a xs, 0 da sm**,
legata a `paddingLeft` **e** `paddingRight` dei 4 `navbar-brand` del set `header`
(`2889:15493`). Padding-come-margine e' lecito qui perche' il frame **non dipinge**
(`fills: []`, verificato da una guardia prima di scrivere).

Il frame passa cosi' a 150+12+12 = **174**, che e' la larghezza della `.navbar-wrap` del kit a
xs. I fratelli `left` e `right` sono `FILL`: assorbono i 24 da soli, quindi la variante
pubblica resta centrata (114/174/114 a 414, esattamente il kit) e quella my/VOL scorre da 6 a
18. **Nessun numero nuovo, nessuna variante nuova.**

## La geometria stantia, e la leva minima

Le anteprime della sezione Headers hanno seguito da sole (istanze diritte del set). Le **200
bande delle pagine d'esempio no**: il marchio e' a otto livelli dentro `layout/page-shell`, e
la scatola era vecchia in due modi diversi contemporaneamente —

- a xs il fratello `right` **si sovrapponeva** al marchio (x=282 dove il marchio finiva a 306):
  la riga non aveva rifluito;
- a sm il logo teneva un offset interno di 12 **con `paddingLeft: 0`**: il marchio non aveva
  rifluito dentro.

Provate due leve su due frame di controllo prima di toccare le 200:

| leva | effetto |
|---|---|
| `layoutSizingHorizontal` `FIXED` → `HUG` **sul `navbar-brand` stesso** | risolve **entrambi** |
| round-trip `primaryAxisSizingMode` sul `container` | **niente in piu'** |

> **La leva minima non e' quella che sblocca l'antenato, e' quella che sblocca il nodo che ha
> cambiato dimensione.** Il giro dell'08/08 forzava `primaryAxisSizingMode` sugli antenati
> perche' li' a muoversi erano loro; qui a crescere e' il figlio, e ricalcolare lui fa rifluire
> il genitore per conseguenza. Un round-trip su un nodo `HUG` e' anche piu' sicuro: si torna al
> valore di partenza per costruzione, e non c'e' nessun asse «che non stai guardando» da
> cancellare.

Applicata ai 200 frame: **200 toccati, 186 mossi, 0 senza marchio, 0 non-HUG.**

## Cancelli

- **Altezze**: `scratchpad/ciclo-schermate/grezzo/figma.tsv` rigenerato — **diff vuoto sulle
  200 bande**. Una correzione orizzontale non deve muovere un'altezza, e non ne ha mossa
  nessuna.
- **Fedelta'**: kit contro Figma, `.navbar-brand` a 414 su **50 pagine su 50**, delta **0** su
  posizione e larghezza (`scratchpad/hdr-confronto.py`, misure in `scratchpad/hdr-kit/`).
  Il confronto verifica anche, di rimbalzo, che **l'assegnazione della famiglia d'header pagina
  per pagina in Figma coincida con quella del kit** su tutte e 50: era un'ipotesi mai
  controllata.
- **Anteprime** (sezione Headers, page Navigation): 20 marchi, xs `12/12 → 174` con logo 150,
  sm·md·lg `0/0 → 194` con logo 194.

## Residuo dichiarato

Il marchio Figma ha un **rapporto d'aspetto diverso** da quello del kit — 7,40 contro 7,76 —
gia' scritto nella descrizione di `component/header/logo/width`. A xs il kit rende
`150 × 19,33` e Figma `150 × 20,27`: **quasi un pixel di altezza**, dentro una barra alta 52,
e non e' correggibile senza allargare l'istanza (che stirerebbe il marchio). Resta la larghezza
il vincolo, che e' quella misurata.
