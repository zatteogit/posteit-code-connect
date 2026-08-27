# La tavola di copertura degli stati (27/08)

> **Perché esiste.** Alla domanda «gli stati ci sono tutti?» non si poteva rispondere con un
> numero. Le due metà del censimento esistevano da giorni e non erano mai state **unite**:
> il lato kit (20/08, `censimento-stati-nascosti.md` §3 — 422 regole filtrate con la regola
> dell'ancora) e il lato Figma (194 famiglie, 262 assi variante). Questa è la loro
> giunzione, con il **residuo esplicito**: è quello, non l'elenco dei coperti, la ragione
> del documento.

Rigenerabile: il lato Figma con una `use_figma` (§4), il lato kit misurando con
`tools/gate/sonda_stati.mjs`. Il join è per **classe**, che è l'ancora scritta nelle
descrizioni delle famiglie.

---

## 1. La tavola

`GEO` = lo stato muove la geometria. Ancore e numeri delle pagine dal §3 del 20/08.

| # | bersaglio nel kit | pagine | famiglia Figma | esito |
|---|---|---|---|---|
| 1 | `*` / `a` focalizzabile — `outline 3px #E47701` | 50 | **32 famiglie** con `Focus Ring` | ✅ |
| 2 | `.btn-primary` / `.btn-secondary` | 50 / 18 | `button/default/on-light` `State=enabled\|hover\|pressed\|disabled` | ✅ |
| 3 | `.btn.btn-xs.btn-default` | 50 | `button/text/default` · `button/text/on-concept` | ✅ |
| 4 | `.btn-responsive.btn-default` | 27 | idem (asse `responsive`) | ✅ |
| 5 | `.btn` base | 50 | le quattro `button/*` | ✅ |
| 6 | `.form-control` — bordo 1→2px `GEO` | 21 | `text-field/text-field` `state=active\|default\|disabled` | ✅ · ⚠ `readonly` non modellato |
| 7 | `label` flottante `GEO` | 27 | `text-field/text-field` `content=none` | ✅ |
| 8 | `[type=checkbox]` / `[type=radio]` `GEO` | 11 / 4 | `toggle/single/*` · `toggle/element/*` | ✅ |
| 9 | `.lever` (switch) | 4 | `toggle/element/switch` | ✅ — hover/active **non esistono** (misurato 05/08) |
| 10 | `.link-lever` `GEO` | 5 | `link/lever` `State=enabled\|hover\|active` | ✅ — l'attiva **non fa hover** (misurato) |
| 11 | `.keybtn` `GEO` | 5 | `.atom/carousel-servizio/sm-xs` `State=enabled\|hover` | ✅ (giro 1) |
| 12 | `.stretched-link` `GEO` | 4 | `service` · `bg/config-01-stretch` · `simple/icon` · `Box-message/rack/payment-card` — `Hover Border` + `Focus Ring` | ✅ (giro 4) |
| 13 | `.pi-targetarea` — `#1A1C1E → #0047BB`, **nessuna geometria** | 37 | `.atom/top-menu-item` `active=false\|true × state=default\|hover` | ✅ **chiusa §3.1** |
| 14 | `.fedbar-object` — `#1A1C1E → #0047BB` | 37 | `.atom/top-menu-action` `State=enabled\|hover` | ✅ **costruito ora** |
| 15 | `.navbar-object` `GEO` | 49 | `navbar/object` `State=enabled\|hover` | ✅ (giro 1) |
| 16 | `.accordion-toggle` `:focus` | 50 | `.building-blocks/accordion/item` + `Focus Ring` | ✅ |
| 17 | `.list-arrow li a` | 50 | `.building-blocks/list/item` `state=default\|hover\|first\|rest` | ✅ **§3.2** — hover identico su `first` e `rest` |
| 18 | `.slick-prev` / `.slick-next` | 50 | `.atoms/carousel-arrow` `state=enabled\|hover\|disabled` | ✅ — glifo blu→**bianco** compreso |
| 19 | `.slick-autoplay-toggle-button` | 50 | — | ✅ — **l'hover non rende nulla** (misurato: identico a riposo su `self` e `::before`) |
| 20 | `.nav-tabs > li > a` — `#0047BB → #4270E4` | 6 | `.atom/tab/tab-item` `tab state=default\|selected\|hover` | ✅ **costruito ora** |
| 21 | `.pagination > .active > a` | 3 | `.atom/pagination/item` `state=default\|active\|hover\|disabled` | ✅ — l'attiva **non fa hover** (misurato) |
| 22 | `.tab-content > .active` | 6 | struttura, non stato | — |
| 23 | `.level-value` `GEO` | 1 | `.atom/level-range/value` `state=active\|default` | ✅ |
| 24 | `span[data-trim=trim]` `GEO` | 50 markup | `.atom/breadcrumbs-item` | ✅ — il kit **non rende mai** `trim-a` (06/08) |
| 25 | `.carousel-indicators .active` — **nessun hover** | 1 | `.atom/carousel-indicator` `state=active\|default` | ✅ **costruito §3.4** |
| 26 | `.form-group:not(…)` | 28 | `text-field/*` | ✅ |
| 27 | `tr` / `td` / `th` | 2 | `.building-blocks/table/row{,-bordered}` `state=default\|hover` | ✅ |
| 28 | `.menu-navigazione … li` — hover su attiva **e** non attiva | 31 | `.atom/menu-navigazione/item` `state=default\|active × hover=no\|yes` | ✅ **§3.3** |

**Conto: 28 coperte, 0 residui.**

---

## 2. Il predicato che discrimina, e i quattro sospetti che ha smentito

Dopo il difetto del puntino (`state = current | other | hover`, dove il puntino **attivo**
in hover non era esprimibile) il sospetto era che la stessa firma fosse ovunque. Il
predicato non è «l'hover esiste?» ma:

> **per ogni valore dell'identità, esiste il suo hover?** — cioè: `X.identità:hover` è una
> **terza** resa, diversa sia da `X:hover` sia da `X.identità`?

Misurato (`scratchpad/` sonde una-tantum, 1334, `forcePseudoState`):

| famiglia | asse | `identità:hover` è una terza resa? |
|---|---|---|
| `.atom/pagination/item` | `default\|active\|hover\|disabled` | **no** — l'attiva è identica a sé stessa in hover |
| `.atom/tab/tab-item` | `default\|selected` | **no** — la selezionata non fa hover |
| `link/lever` | `enabled\|hover\|active` | **no** |
| `.atom/tab/vertical-item` | `default\|hover\|active` | **no** |

In tutti e quattro `.active` **batte** `:hover` nella cascata, quindi le rese sono
mutuamente esclusive e `hover` come valore dello stesso asse è **corretto**. Il puntino era
l'eccezione, non la regola — e la ragione è che lì l'hover è `!important` e vale anche
sull'attivo.

> **Un rilevatore strutturale non basta: la stessa forma d'asse è giusta in quattro casi e
> sbagliata in uno, e a decidere è il KIT.** Un censimento fatto solo sulla forma avrebbe
> proposto cinque rifacimenti, quattro dei quali avrebbero peggiorato il file.

---

## 3. I residui, nominati

### 3.1 `.pi-targetarea` — CHIUSA (27/08): aveva ragione il rilievo, non la tabella

Misurato dal DOM su `home` a 1334, `self` e `::after`, sulle voci attiva e non attiva:

| | hover | focus (tastiera) | `::after` |
|---|---|---|---|
| voce **non attiva** | `#1A1C1E → #0047BB`, **nient'altro** | anello 3px + stesso colore | **identico** |
| voce **attiva** | **identica a sé stessa** | solo l'anello | sottolineatura 3px `#0047BB`, `bottom −2,8`, raggio 8/8/0/0 |

**L'hover non muove nessuna geometria.** Le proprietà che il §3 del 20/08 elencava come
`GEO` — `border`, `bottom`, `height`, `left`, `padding` — sono quelle dell'**`::after` di
`.active`**, non dello stato d'interazione: il censimento aveva attribuito il pseudo-elemento
della voce corrente all'hover. Il `background: none; border: none; text-decoration: none` di
`core.css:8293-8299` è dichiarato **identico per la base e per hover/focus**: è un reset, non
un cambiamento, e chi legge solo l'elenco dei selettori lo conta come una differenza.

> **Due voci dello stesso censimento che si contraddicono si sciolgono misurando, e la
> perdente non è quella scritta peggio: è quella dedotta dai SELETTORI invece che dal reso.**

**Due sospetti aperti dal dump e smentiti dalla misura**, che valgono più della correzione:

- **la quarta variante che «manca» è giusta che manchi.** Il set è `active × state` con **tre**
  varianti: `active=true, state=hover` non c'è, e il kit dice che è corretto — la voce attiva
  **non fa hover**. È la stessa cascata di `pagination`, `nav-tabs` e `link-lever`.
- **l'`active-indicator` non è «acceso su tutte»**: è visibile in tutte e tre le varianti ma
  governato dall'**opacità** (0 su `active=false`, 1 su `active=true`), e sul reso solo la voce
  attiva mostra i 74×3. *`visible: true` e `absoluteRenderBounds` non rispondono alla stessa
  domanda, e un censimento che legge `visible` accusa un meccanismo sano.*

**Il difetto vero era uno solo, ed era il colore**: `state=hover` dipingeva `#4270E4` (legato a
`color/interaction/default/label/hover`) dove il kit dà **`#0047BB`**. Rilegato a
`color/interaction/default/label/enabled`. Allineata anche la `y` del chevron (13 → 10), che
divergeva dai fratelli senza ragione.

> **Nella fedbar l'hover PROMUOVE un'etichetta neutra a `#0047BB`; non porta un'etichetta già
> blu a `#4270E4`.** Vale per `.pi-targetarea` (la navigazione) e per `.fedbar-object` (le
> azioni), corretto lo stesso giorno con lo stesso valore. È il contrario della regola
> generale del kit, e per questo il token «ovvio» è quello sbagliato: `label/hover` ha il nome
> giusto e il valore sbagliato per questa ancora.

### 3.2 `.building-blocks/list/item` — CHIUSA: il caso non esprimibile non esiste

`first`/`rest` è il bordo superiore del `<li>` (`.list-bordered`), `hover` è colore + underline
sull'`<a>`: nodi diversi, quindi in teoria «prima voce, in hover» non è selezionabile. Misurato
su `assistenza-home` a 1334: **l'hover rende identico su `first` e su `rest`**
(`ident.hover vs base.hover: IDENTICI`), e nessuno dei due `li` cambia in hover. La
combinazione mancante non ha una resa propria: si ottiene scegliendo `hover`, e ciò che si
perde è solo il bordo — che appartiene alla voce, non allo stato. **Nessuna variante da
costruire.**

### 3.3 Il doppione — CHIUSO: erano due cose diverse, e una portava un'ancora falsa

Misurato dal DOM (`home`, drawer aperto) e dalle istanze:

| | `.atom/menu-navigazione/item` | `.atom/list/content-item` |
|---|---|---|
| scatola | **428×40, raggio 8** — il kit | 111×40, raggio 0 |
| dove vive | offcanvas: `side-offcanvas-obj < offcanvas-panel «I nostri siti» < header=sites` | `list/content`, page Navigation |
| istanze | 8, tutte vive | 33, di cui **30 orfane** |

La prima **è** la voce del menu; la seconda è un atomo di lista generico che portava in
descrizione l'ancora `.menu-navigazione` — **falsa**. Corrette le descrizioni; e va detto che
la correzione dell'hover del 26/08 su `list/content-item` era stata decisa sulla forza di
quell'ancora falsa (il valore resta difendibile, la giustificazione no).

**E l'asse era davvero misto.** Misurando l'hover forzato sul `li` e sull'`a` separatamente,
poi componendo:

| | riposo | con il puntatore sopra |
|---|---|---|
| non attiva | `#0047BB` | **`#4270E4` + underline** |
| attiva | `#0047BB`, fondo `#F2F8FF`, pallino `•` | **`#4270E4`**, senza underline, fondo e pallino invariati |

«Attiva + hover» è una terza resa: `state = default\|active` × **`hover = no\|yes`**, 4 varianti
— che è anche ciò che la descrizione della famiglia prometteva («SPEC-NAVIGATION.md § 2, riga
*Le 4 varianti*»). Legati anche i due `#0047bb` letterali a `color/text/accent`.

> **Due regole di hover su nodi diversi si compongono, e misurarne una sola dà il risultato
> sbagliato.** `li:hover a` (`core.css:12392`) porta il solo colore e vale anche sull'attiva;
> `li:not(.menu-item-active) a:hover` (`:12432`) aggiunge la underline e la esclude. Forzando
> la pseudo-classe su un nodo solo se ne vede una: il CDP non la propaga agli antenati.

### 3.4 `.carousel-indicators` — CHIUSA: l'ancora è viva, e la famiglia mancava

Non è morta: `content-hero-double-01.html` è incluso da **`hub-scheda`**, e i tre puntini
rendono. Misurato a 1334: `ul` assoluta, `bottom: 20`, centrata, `text-align: center`, alta 1
(i `li` sono inline-block e sbordano); **attivo 12×12** fondo bianco bordo 1px bianco raggio 10;
**default 10×10** trasparente bordo 1px bianco, `margin: 1` — cioè la stessa scatola di 12. Il
numero dentro non si rende (`text-indent: -999px`). **Hover misurato IDENTICO** su entrambe:
nessuno stato d'interazione, solo l'anello di focus.

Costruito **`.atom/carousel-indicator`** (`state = active | default` + `Focus Ring`), page
Section. ⚠ **Non composto** in `hero/content-double`, che oggi porta solo le frecce prev/next:
la composizione tocca la geometria di `hub-scheda` e spetta a chi possiede quella schermata.

## 4. Come si rigenera il lato Figma

```js
// in use_figma, fileKey h5vaYJomRGgEPKXR1LsfYu
const righe = []
const cerca = (n, d, pg) => { if (d > 10) return
  if (n.type === 'COMPONENT_SET') { for (const [k, v] of Object.entries(n.componentPropertyDefinitions || {}))
      if (v.type === 'VARIANT') righe.push({ fam: n.name, pg, asse: k, valori: v.variantOptions }); return }
  for (const c of n.children || []) cerca(c, d + 1, pg) }
for (const p of figma.root.children) { if (['Pagine di esempio','.backup','Cover','Asset'].includes(p.name)) continue
  await p.loadAsync(); cerca(p, 0, p.name) }
const PUNT = /^(hover|pressed|active|focus|focused|enabled)$/i
return JSON.stringify(righe.filter(r => r.valori.some(v => PUNT.test(v))), null, 1)
```

> ⚠ **Il predicato sul NOME dell'asse è la trappola.** La mia prima passata cercava
> `^state=` e ha mancato `.atom/tab/tab-item`, il cui asse si chiama **`tab state`** — e mi
> ha fatto scrivere «non modella l'attivo», che era falso. Nel file gli assi si chiamano in
> **83 modi diversi**: si filtra sui **valori**, mai sul nome.

---

## 5. Cancello

**200 frame su 200, 50 pagine, zero monche.** Le due famiglie costruite qui non muovono un
pixel di layout (sono solo colore), ma il giro ha **sciolto geometria stantia** su quattro
schermate che la base dava per derivate:

| schermata | Σ prima | Σ dopo |
|---|---|---|
| `serv-online-spedizioni` | 1216,12 | **0** |
| `brand` | 296,54 | **0** |
| `serv-online-pagamenti` | 216,60 | **0** |
| `milano-cortina` | 52 | **0** |

Le nove righe mosse valgono **−1777,40**, e portano tutte e quattro **esattamente sul
valore del kit**. Il totale scende da 557 378,2825 a **555 600,8827**.

> **Un totale che si muove dopo una scrittura che non può muovere pixel è geometria
> stantia che si scioglie, e va letto contro il KIT, non contro il baseline.** Un'ora prima
> avevo riportato quelle quattro schermate come «derivate, causa da attribuire»: la causa
> era che nessuno le aveva più ricalcolate. Il ciclo passa da **13 schermate aperte a 9**.
