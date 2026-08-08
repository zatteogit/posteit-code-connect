# Footer — misure dal DOM (08/08). NON ri-derivare.

Sonde: `scratchpad/__ft_probe.mjs`, `__ft_bande.mjs`, `__ft_info.mjs` (rigenerabili).
`tools/ssi_inline.py` + `python3 -m http.server 8077` dentro il kit, poi Playwright
(`/opt/pw-browsers/chromium-1194/chrome-linux/chrome`).
Pagine: `posteit/home.shtml` (info+extra), `posteit-area/private/myposte/index.shtml`
(main+extra), `posteit-area/login/login.shtml` (solo extra),
`posteit/scheda-concept-a01-elenco.shtml` (controllo).

> ⚠ **Il logo «Crescere sostenibili» è `loading="lazy"` e il footer sta sotto la piega.**
> Senza portare `#footer` in viewport e attendere il `load`, l'immagine non carica e il
> piede misura **25px in meno a xs e 1px in meno da sm** (161→136, 97→96). È la ragione
> per cui in giro circolavano i numeri «96/97» e «240·176·176»: erano misure a immagine
> scarica. Con l'immagine caricata `a01` dà 541/443/597/597, cioè esattamente il
> riferimento di SHOWCASE §4-quinquies — conferma indipendente della sonda.
> La sonda ora **fallisce** se una `#footer img` non è `complete`, invece di misurare.

## Altezze, a 414 · 768 · 1024 · 1334

| composizione | xs | sm | md | lg |
|---|---|---|---|---|
| `info` + `extra` (32 pagine) | **541** | **443** | **597** | **597** |
| `main` + `extra` (19 pagine) | **265** | **177** | **177** | **177** |
| solo `extra` (3: login, banner, milano-cortina) | **161** | **97** | **97** | **97** |

Per fascia: `info` 380·346·500·500 — `main` 104·80·80·80 — `extra` 161·97·97·97.

## Bande vere (14 larghezze: 320·375·414·600·767·768·900·991·992·1024·1199·1200·1334·1440)

- `main` ed `extra`: **un solo scatto, a 768** → `xs | sm-md-lg`.
- `info`: **due scatti** → `xs | sm | md-lg` (a xs/sm accordion, da md tre colonne).
- Da sm in su cambia solo la larghezza del `.container` (744·964·1164): è la griglia di
  pagina, non il componente. Per questo `breakpoint=md` copre md **e** lg.
- A **320** la extra sale a 181: è il copyright che va a capo. **Contenuto, non
  breakpoint** — a 375·414·600·767 vale 161 costante. (Stessa forma della barra carrello.)

## Fascia `main` (`footer-content-main.html`) — in Figma è **esatta**

Riga `my-3 my-sm-4` → margine **16 a xs, 24 da sm**; contenuto 72 (xs) / 32 (sm+).
- xs: logo centrato (`text-xs-center`) con `mb-3`=16 sotto, social bar centrata → 24+16+32=72.
- sm+: logo `pull-sm-left` 128×16 con `my-sm-2`=8/8 e `me-sm-5`=32; social bar a fianco,
  32 alta → riga 32.
- Logo Poste **128×16** a tutte le bande.
- Social bar **208** larga: `ul.social-bar li { padding: 0 3px }` (core.css:11539) → li 38,
  passo **42,5** (i 4,5 in più sono lo spazio fra `inline-block`), cerchio **32**
  (`.icon.icon-round`), svg **24** bianco su `#0047BB` (core.css:7858).
  In Figma: barra padding-x 3, gap **10,5**, cinque cerchi da 32 → 208. ✅ già così.

## Fascia `extra` (`footer-content-extra.html`) — in Figma è **esatta** dall'08/08

Riga `my-4` → margine **24/24 a tutte le bande**; contenuto 113 (xs) / **49** (sm+).
- Logo «Crescere Sostenibili» **152×49** ovunque: centrato a xs, `pull-sm-left` da sm.
- I 49 (non 48) vengono dal logo, che batte i 48 della lista: **97 è il numero giusto**,
  e i «96» in giro sono l'immagine scarica.
- `base-footer`: `mt-3 mt-sm-0` → 16 a xs, 0 da sm.
- Lista: due voci 14/20, scarto 8 (`li { margin-bottom: .5rem }`, core.css:12623;
  `:last-child` 0). Copyright `#1A1C1E`, «Preferenze Cookie» `#0047BB`. Centrate a xs,
  a destra da sm.
- Stringa **verbatim**: `© Poste Italiane 2025 - Partita iva : 01114601006`
  (spazio prima dei due punti).
- `.back-to-top` è `position:fixed; display:none` (core.css:10409): **non si modella**,
  compare solo via JS allo scroll.

## Fascia `info` (`footer-content-info.html`) — quella ancora da correggere

Riga `my-4 my-md-3` → margine **24/24 a xs·sm, 16/16 a md·lg**
(→ `component/footer/info/padding-y`, creato l'08/08).

- **xs/sm**: `.col-md-2` col logo sopra la social bar — a xs `ul.social-bar` ha `pt-3`
  (16) più i 10 di `core.css:11531`, quindi **58** alta; `.col-md-10` con l'**accordion**
  `.panel-group`: **5 pannelli** (Lorem ipsum · Area personale · Assistenza · Altri siti ·
  L'azienda — insieme **diverso** dalle 6 intestazioni di md), primo **42**, gli altri 45
  (42 + 3 di scarto), gruppo 222 + 20 di margine = **242**.
  Pannello: bordo 1px trasparente su tre lati + 1px `#5D5E61` sotto; testa padding 6/0;
  toggle 16/20 con padding 4/0 e **padding-left 24** per il chevron.
  A xs il blocco logo porta `mb-3`=16 sotto, a sm `mb-sm-4`=24 → riga 332 (xs) / 298 (sm).
- **md/lg**: `.col-md-2` (160,66 a 1024 / **194** a 1334) con logo e social bar
  **verticale** (`li { display:block; padding:3px 0 }`, core.css:14252 e :14363 →
  5 × 38 = **190**); `.col-md-10` con tre colonne (**267,77** a 1024 / **323,33** a 1334),
  riga **460** + `mt-2` 8 = **468**. `mb-md-0` azzera il margine del blocco logo.

### Scarti Figma ⇄ kit ancora aperti su questa fascia (08/08)

| variante | Figma | kit | delta |
|---|---|---|---|
| `pubblica/xs` | 572 | 380 | **+192** |
| `pubblica/sm` | 536 | 346 | **+190** |
| `pubblica/md` | 440 | 500 | **−60** |

Il contenuto **c'è ed è quello giusto** (etichette verbatim, `.atoms/social-icons`):
è sovradimensionato a xs/sm (6 voci da 70 invece di 5 da 42) e sottodimensionato a md
(colonne 243,7 invece di 267,77; riga 408 invece di 468).
