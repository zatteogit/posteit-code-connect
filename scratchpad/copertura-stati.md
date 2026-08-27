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
| 17 | `.list-arrow li a` | 50 | `.building-blocks/list/item` `state=default\|hover\|first\|rest` | ⚠ **§3.2** |
| 18 | `.slick-prev` / `.slick-next` | 50 | `.atoms/carousel-arrow` `state=enabled\|hover\|disabled` | ✅ — glifo blu→**bianco** compreso |
| 19 | `.slick-autoplay-toggle-button` | 50 | — | ✅ — **l'hover non rende nulla** (misurato: identico a riposo su `self` e `::before`) |
| 20 | `.nav-tabs > li > a` — `#0047BB → #4270E4` | 6 | `.atom/tab/tab-item` `tab state=default\|selected\|hover` | ✅ **costruito ora** |
| 21 | `.pagination > .active > a` | 3 | `.atom/pagination/item` `state=default\|active\|hover\|disabled` | ✅ — l'attiva **non fa hover** (misurato) |
| 22 | `.tab-content > .active` | 6 | struttura, non stato | — |
| 23 | `.level-value` `GEO` | 1 | `.atom/level-range/value` `state=active\|default` | ✅ |
| 24 | `span[data-trim=trim]` `GEO` | 50 markup | `.atom/breadcrumbs-item` | ✅ — il kit **non rende mai** `trim-a` (06/08) |
| 25 | `.carousel-indicators .active` | 1 | — | ⚠ carosello Bootstrap, non slick — da verificare |
| 26 | `.form-group:not(…)` | 28 | `text-field/*` | ✅ |
| 27 | `tr` / `td` / `th` | 2 | `.building-blocks/table/row{,-bordered}` `state=default\|hover` | ✅ |
| 28 | drilldown / menu-navigazione — hover sul `li` | 31 | `.atom/list/content-item` · `.building-blocks/drilldown/item` | ✅ · ⚠ **§3.3** |

**Conto: 25 coperte, 3 residui nominati.**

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

### 3.2 `.building-blocks/list/item` — `first`/`rest` e `hover` stanno su nodi diversi
`hover` è colore + underline sull'`<a>`; `first`/`rest` è il **bordo superiore del `<li>`**
(`.list-bordered`). Sono ortogonali, quindi «prima voce, in hover» non è esprimibile — è
la firma del puntino, con una conseguenza minore (nessuna geometria). Misurato: hover
rende **identico** su `first` e su `rest`, quindi oggi si esprime scegliendo `hover` e
perdendo il solo bordo.

### 3.3 Due famiglie sulla stessa ancora
`.atom/list/content-item` (`default|hover|selected`) e `.atom/menu-navigazione/item`
(`default|active`, **senza hover**) dichiarano entrambe `.menu-navigazione … li`
(core.css 12361-12440). La prima è completa, la seconda no. Non è un buco di copertura —
è un **doppione** da sciogliere: o le due modellano nodi diversi (`li` contro `a`) e le
descrizioni devono dirlo, oppure una va ritirata.

### 3.4 `.carousel-indicators` — 1 pagina
È il carosello **di Bootstrap**, non slick. Non risulta reso; da chiudere con la regola
dell'ancora.

---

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
