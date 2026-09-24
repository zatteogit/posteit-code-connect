# Archivio descrizioni — variabili, collection `Theme` (14) e `Typography Variant` (10)

Il testo tecnico che stava nelle descrizioni prima della riscrittura del 19/09. `Theme` ha i modi
`light` e `dark`, `Typography Variant` i modi `default` e `pop`: sono le due collection in cui il
valore cambia con una CLASSE del kit (`.mode-light`/`.mode-dark`, `.display-pop`) e non con la
banda. Una fotografia: non si aggiorna.

## `Theme`

**`component/button/ripple`** — Anello dell’animazione ripple del `.btn-default`: `.btn-default > .ripple { border-color:#4270e4 }` (core.css:742) e `.mode-dark .btn-default > .ripple { border-color:#fff }` (:751). Sui `.btn-primary`/`.btn-secondary` NON si usa: lì vale il `.ripple` base, che è bianco a entrambi i temi (:740).

**`component/hero/bubble/fill`** — Il colore delle bolle di `.animation-objgroup` (core.css:977). Base `rgba(57,65,70,.3)`; in `.mode-dark` diventa `rgba(255,255,255,.2)` (:1063). Per gli span 3, 5 e 6 del gruppo 01 non è un fondo ma un `border-color`: stesso valore, stessa variabile, portatore diverso. Sta in `Theme` e non su un asse perché è esattamente ciò che il kit fa con `mode-light`/`mode-dark`.

**`display/border-translucent`** — Nero al 50% in chiaro, bianco al 50% in scuro. Misurato sul kit: `.advantage-detail-spec-boxed` dichiara `border: 1px solid rgba(0,0,0,0.5)` (core.css:11629) e `.mode-dark` lo porta a `rgba(255,255,255,0.5)` (:11655). NON è `text` al 50%: il kit dice nero pieno, non #1A1C1E. 🔗 Dal 05/09 il valore non è più un RGBA letterale ma un’espressione `COMPOSE_COLOR`: base più alfa.

**`interaction/background-secondary`** — #FFFFFF a light, TRASPARENTE a dark. Non è `surface`: misurato dal DOM il 05/08 sulla vetrina scura (`pills-dark-genericform-btn.html`), `.mode-dark .btn-secondary` rende `background-color: transparent` (core.css:10075-10079), mentre `surface` a dark vale #000000 — cioè un nero che il kit non dipinge mai. A light i due coincidono.

**`interaction/border-pressed`** — Bordo del bottone TESTUALE premuto: #00297A a light, bianco a dark. Nel kit il bordo del text button esiste sempre ma è trasparente da enabled: è lo stato premuto (e l’hover a dark) a renderlo visibile.

**`interaction/label-pressed`** — #00297A a light, bianco a dark. Non è il `label/pressed` semantico, che è costante: il kit cambia colore col tema — `.btn-default.active{color:#00297a}` (core.css:10228-10236) contro `.mode-dark .btn-default.active{color:#fff}` (:10268-10275). Misurato dal DOM il 05/08.

**`interaction/label-on-fill`** — «Si sceglie in base a cosa c’è sotto l’elemento, non al colore che deve venire: è la distinzione che l’ambiguo `inverted` non faceva.»

## `Typography Variant`

Le dieci voci portavano tre testi, uno per coppia di ancore:

- `.fs-large`: base 20/28, `.display-pop` 24/36 (core.css 14403-14408) — default riallineato al kit il 31/07. Membri: `body/size/large`, `body/line-height/large`.
- `h1`/`.title-extralarge`: base 28/42/0,19, `.display-pop` 48/56/0,32 (core.css 14383-14392). Membri: `heading/{size,line-height,letter-spacing}/extralarge`.
- `h2`/`.title-medium`: base 24/36/0,16, `.display-pop` 28/42/0,19 (core.css 14393-14402). Membri: `heading/{size,line-height,letter-spacing}/medium`.

E i due `component/abstract/advantage/{font-size,line-height}`: «asse pop ripristinato il 31/07,
era stato eliminato da orfano perché gli stili non lo legavano più — difetto di cablaggio, non di
ancora. Valori `.display-pop`: core.css 14383-14431.»
