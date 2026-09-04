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
| 11 | `.keybtn` `GEO` | 5 | `.atom/carousel-serviceso/sm-xs` `State=enabled\|hover` | ✅ (giro 1) |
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

---

## 6. La passata visiva sulle famiglie con stati (27/08)

Richiesta dell'utente: *«sì, lancia la passata visiva»*, dopo che quattro difetti di
`.atom/carousel-serviceso` — il cerchio di hover sfalsato di 8px, poi non concentrico —
erano stati trovati **guardando**, non misurando. Il controllo proposto e approvato:
*per ogni variante, centro e scatola di ogni figlio, confrontati fra le varianti dello
stesso set*.

**Perimetro**: 57 COMPONENT_SET con un asse che porta uno stato d'interazione vero o una
property `Focus Ring`. ⚠ Il filtro largo (che accetta anche `default` come valore di
stato) ne dà **72** e ci mette dentro `main-pills`, `Modal`, `Card/bg`: `default` non è
uno stato, è il nome che quasi ogni asse dà al suo primo valore.

**Cinque firme**: contenitore (proprietà di layout su cui una minoranza ≤30% dissente),
assoluto (figli `ABSOLUTE` a `(x,y)` divergenti), centraggio, nero puro, stato vuoto
(varianti che differiscono solo per l'asse di stato e hanno la stessa firma di render).

### Esito: 4 difetti veri, e tre firme su cinque avevano un difetto DENTRO

| famiglia | difetto | correzione |
|---|---|---|
| `toggle/single/checkbox-radio` | `wrap` **16** con dentro un segno da **18** su 2 varianti su 16 (`state=enabled, error=false, selected=false`) — il segno sborda di 1px per lato | wrap → 18 |
| `toggle/single/checkbox-radio` | `text.gap` **0** su 1 variante su 16 (`radio, selected=true`), 4 sulle altre 15 | gap → 4 |
| `Card/service` | 2 TEXT `h3.cards-text-heading` **`#000000` letterale** | legati a `color/neutral/10` |
| `abstract/vol` | 4 TEXT del breadcrumb (`Arrow`, `Separator`) con un **legame d'istanza divergente** dal main | rilegati a `Theme/text` |
| `text-field/text-field` | `state=default, feedback=valid, content=placeholder` con `input-text` a `paddingLeft 0` come il pattern `content=none`, contro gli 8 delle tre sorelle `content=placeholder` | padL → 8 (**0 consumatori**) |

Cancello: **200/200**, zero monche, zero stantie, gli unici sbordamenti sono i quattro
frame di `menu · Menu (drilldown aperto)`, già aperti. ⚠ La somma è **555.594,8827**
contro i 555.600,8827 dell'ultima lettura di questa sessione: **−6 che non è mio** — la
sola variante toccata con una superficie geometrica (`text-field valid/placeholder`) ha
**zero istanze**, e le altre due scritture allargano in orizzontale, cioè possono solo
far *crescere* un'altezza, mai calare. Un'altra sessione sta lavorando sulle schermate.

### Le tre firme che avevano un difetto dentro — e ognuna stava per produrre una «correzione» su una famiglia sana

> **Un rilevatore che scarta la RADICE dichiara identiche due varianti che differiscono
> solo lì.** La firma «stato vuoto» faceva `firma(v).slice(1)` per non confrontare il
> *nome* della variante (che porta l'asse, quindi differisce sempre) — e così buttava via
> anche fill, stroke e raggio del nodo variante. Tre famiglie sono uscite «con lo stato
> vuoto» ed erano **tutte e tre corrette al kit**: `.atom/slider-item` (pomello
> `#0047BB` → `#ADB5BD`), `toggle/element/checkbox-radio` (`#E2E2E6`/`#C6C6C9` sul non
> selezionato disabilitato) e `.atoms/carousel-b-item` (hover `#4270E4`, che il tema del
> vendor impone con `!important` sopra lo stile inline del JS). La correzione è tenere la
> radice e sostituirne il **nome** con `(ROOT)`. Rifatta così: **5 candidati, e il kit
> dice che tutti e cinque sono giusti.**

> **Il colore GREZZO di un fill legato non è quello che rende.** La firma «nero puro»
> leggeva `n.fills[].color` e accusava **352 TEXT**: 348 erano legati a
> `color/neutral/10`, che è un ALIAS e vale **#1A1C1E**. Il raw resta il valore che c'era
> prima del legame, ed è aritmeticamente nero solo per caso. È il gemello esatto della
> nota già scritta per gli effetti (*«`style.effects` legge i valori grezzi, non quelli
> risolti»*), applicata ai fill. I neri veri erano **4**: 2 letterali su `Card/service` e
> 2 legati a `color/neutral/0` — che è nero davvero, e ha già la sua voce aperta (1887
> vettori d'icona).

> **Un tratto con `opacity: 0` È il `border-color: transparent` del kit.** Filtrare su
> `visible !== false` non basta: 24 `wrap` di `button/text/*` uscivano con un tratto
> `#000000` o `#FFFFFF` e sono la resa giusta del bordo trasparente di `.btn-default`.
> Che il colore sotto la trasparenza sia bianco su una famiglia e nero su un'altra è
> cosmetico, e non si vede in nessun render.

### La regola del focus ring, che spiega dodici «buchi» inesistenti

Il ring manca su `State=enabled` in 4 varianti di `button/default/on-light`, 6 di
`button/icon/on-light` e 1 ciascuna di `button/text/{default,on-concept}`. **Non è un
buco: è il modello.** Il focus in Figma si compone come *variante + `Focus Ring`*, quindi
il ring deve stare sulla variante **la cui vernice coincide con quella del focus**:

| kit | focus rende come | variante che porta il ring |
|---|---|---|
| `.btn-primary` · `.btn-secondary` | hover | `hover` |
| `.btn-default` **non** `.btn-xs` (misurato su b03: bordo `#1A1C1E` + outline) | hover | `hover` |
| `.btn-xs.btn-default` (`core.css:10275-10285`: `:focus` → trasparente/trasparente) | enabled | `enabled` — e infatti ce l'ha |

Verificato che `link/default` ce l'ha su tutte e sei perché lì il focus è uno stato a sé.

### Quattro negativi provati, non assunti

- **Una chip selezionata non fa hover.** `.switch input + span.lever:hover` e
  `.switch input:checked + span.lever` hanno la **stessa specificità** (0,3,2) e vince
  l'ordine di sorgente, che dà ragione a `:checked` (`core.css:5864` contro `:5856`).
  Misurato dal DOM su `ui-elements-form`: sulla chip spunta l'hover dà **NESSUNA**
  differenza, su quella non spunta ne dà quattro. Quindi `Selected=true` con
  `enabled ≡ hover` è fedele, su tutte e due le famiglie di chip.
- **Le chip non hanno il ring del kit.** Il focus va sull'`input` (13×13, `absolute`) e
  disegna l'**outline di default dell'UA** — `auto 5px #101010`, offset −2 — non il
  `3px #E47701` di `core.css:1367`. Modellarlo sarebbe inventare uno stato.
- **`.btn-xs.btn-default:active` è identico a enabled** (`core.css:10275-10285` mette
  `:active`, `.active`, `:hover`, `:focus` nella stessa regola a trasparente/trasparente;
  solo `:hover` aggiunge la sottolineatura). Quindi `enabled ≡ pressed` su
  `button/text/on-concept` a `Size=xs` è fedele.
- **`.concept-b:not(.mode-dark) .btn-default`: hover e active rendono lo stesso**
  (bordo `#1A1C1E`), quindi anche `hover ≡ pressed` a `Size=default` è fedele.

### Segnalati e non toccati (chiedono una misura kit-side che è del ciclo per schermata)

- `.building-blocks/table/row-bordered`: `Cell 1`/`Cell 2` con `paddingBottom` **25**
  sulle 6 varianti `columns=2` e **24** sulle 24 restanti — è il pixel del
  `border-collapse` già documentato su `approfondimento`, e va deciso per famiglia.
- `text-field/search` `state=filled`: il bottone icona è `wrap 28×28` con padding 0 e il
  glifo di **default** (`019a-plus-m`) dove i fratelli hanno `50×50`, padding 11 e
  `025a-search-m`. È la trappola del «default della property» già pagata su `bacheca`.
- `slider` `state=default, value=0`: `clipsContent` invertito su due nodi e
  `progress indicator` a `x = −11` contro lo 0 delle altre tre varianti.
- `simple/icon` (Card): `col` con `cornerRadius 8` sulle 4 varianti `CTA-on-title=true`.

### Lo strumento

`tools/gate/sonda_stati.mjs` accetta ora **`--percorso=/pages/...`**, per misurare una
pagina che non sta in `scratchpad/pagine.tsv`. Quel file elenca le 50 di **produzione**,
ed è la base del ciclo per schermata; ma la direttiva del 04/08 dice che *tutto ciò che il
kit rende, demo comprese, va in Figma nella forma corretta*, e le chip `.switch/.lever`,
`file-upload` e `Modal` rendono **solo** su una pagina di galleria. Senza l'opzione quelle
famiglie non erano misurabili con lo strumento, e chi le verificava ripiegava sulla
**lettura del CSS** — che dice cosa è possibile, non cosa il kit rende. Le due prove più
forti di questo giro (la chip spunta che non fa hover, il ring UA) vengono da lì.
