# Archivio descrizioni — variabili, collection `Semantic` (265)

Questo file conserva il **testo tecnico** che stava nelle descrizioni delle variabili di
`Semantic` prima della riscrittura del 19/09. La descrizione in Figma è ora scritta **per chi
sceglie la variabile** quando compone: dice che cos’è, quando si prende quella e non la
sorella, e chiude con l’ancora del kit dove esiste. Misure, righe di `core.css`, verbali di
decisione, conteggi di consumatori e cronologia stanno qui.

È una **fotografia**, non un documento vivo: non si aggiorna. Se una misura qui dentro serve
a un giro futuro, si ri-misura.

## Tre abbreviazioni dichiarate

Le descrizioni non erano 265 testi distinti: erano **108 forme**, di cui 22 ripetute su più
variabili. Dove il testo era generato da un modello, il modello sta qui **una volta** con
l’elenco dei membri; dove il testo era proprio, sta verbatim. Nelle voci `motion/*` il
preambolo del regime e il congedo «ORFANA PER COSTRUZIONE» sono scritti una volta per regime,
e di ogni voce resta la parte distintiva.

### T1 — il modello «Ruolo / Risolve / Ambiti» (65 variabili)

> `<famiglia, una frase>`. Ruolo: `**<ruolo>**`, variante `` `<variante>` ``. Risolve:
> `` `<nome>` `` → `` `<alias>` `` = `**#HEX**`. Ambiti: `<elenco degli ambiti>`.

Le frasi di famiglia usate: «Colore di **contenimento**: superfici, bordi e veli dei
contenitori» · «Colore di un messaggio o campo in **stato di feedback** (errore, avviso,
successo, info)» · «Colore di un elemento **interattivo** (bottoni, link, controlli)» ·
«Colore di un **effetto** (ombra)» · «Colore del **testo** per ruolo» · «Gradino della **scala
neutra semantica**: alias diretto alla rampa primitiva omonima».

Membri: `color/display/border/{accent,default}` · `color/display/overlay/{light-80,light-90}` ·
`color/display/surface/{brand,evidence}` · `color/effect/drop-shadow/{none,raised}` ·
`color/feedback/background/{accent,error,info,success,warning}` · `color/feedback/border/info` ·
`color/feedback/icon/{error,info,inverted,success,warning}` ·
`color/feedback/label/{default,error,success,warning}` ·
`color/feedback/surface/{error,error-light,evidence,info,success,success-light,warning,warning-light}` ·
`color/info/background/{accent,default,error,inverted,success,warning}` ·
`color/info/icon/{default,inverted}` · `color/info/label/{default,inverted}` ·
`color/interaction/default/background/{disabled,enabled,inverted,on-brand,selected}` ·
`color/interaction/default/border/{accent,disabled,hover,inverted,neutral,on-brand}` ·
`color/interaction/default/icon/{disabled,enabled,hover,inverted,neutral,pressed}` ·
`color/interaction/default/label/{disabled,enabled,inverted,neutral}` ·
`color/interaction/default/surface/{accent,enabled,selected}` ·
`color/neutral/{10,30,40,90,97,100}` · `color/text/{accent,default,hint,inverted}`.

Tre membri portavano in coda una frase misurata in più, che si conserva:

- **`color/display/surface/default`** — «ANCORA misurata: `.form-control { background-color:
  #fff }` — la superficie del campo in ogni stato tranne `disabled`, che è trasparente.
  Consumata dai 51 nodi campo di Input.»
- **`color/feedback/border/success`** — «ANCORA misurata: `.has-success .form-control`
  (`core.css:5006-5009`), bordo basso 2px.» · **`color/feedback/border/warning`** — idem su
  `.has-warning .form-control` (`core.css:5001-5004`).
- **`color/neutral/60`** — «ANCORA misurata: il bordo **a riposo** dei campi — `input[type=…],
  select.form-control { border-bottom: 1px solid #909194 }` (`core.css:5087`). NON è il colore
  del disabilitato: quello è `neutral/80`.» · **`color/neutral/80`** — «ANCORA misurata: il
  bordo del campo **disabilitato**, 2px **tratteggiato** con pattern `[6,4]` (`core.css:5137,
  5251, 5268, 5275`); e bordo/segno dei controlli disabilitati.»

### T2 — «Ingrediente dell’ombra al livello X» (11 variabili)

> Ingrediente dell’ombra al livello ’<X>’, <glossa>; (<campo>). Non legarlo a mano su un nodo:
> usare l’effect style elevation/<X>, che monta insieme tutti gli ingredienti.

Glosse: `flat` → «cioè nessuna ombra: la separazione la fa il bordo»; `raised` → «l’ombra
leggera di una card sollevata». Membri: `elevation/{flat,raised}/border-color` e
`elevation/{flat,raised}/drop-shadow/{blur,color,offset-x,offset-y,spread}`.

### T3 — i tre regimi di `motion/*` (31 variabili)

Ogni voce apriva col preambolo del proprio regime e chiudeva col congedo comune.

- **RISPOSTA** — «≤0,6s, una transizione fra due stati: troppo breve perché l’occhio la segua,
  quindi non si percepisce il movimento ma che qualcosa è cambiato. Si ferma dove la lasci. Nel
  kit sono le `transition` CSS.»
- **INGRESSO E USCITA** — «0,5–4s, keyframes a iterazione singola (e le animazioni jQuery):
  percorrono un arco intero e arrivano in fondo qualunque cosa succeda.»
- **AMBIENTE** — «3–45s, cicli infiniti: non chiedono attenzione e non finiscono mai. Quasi
  sempre `linear`, perché un ciclo con easing pulsa.»
- Congedo comune — «⚠ Zero consumatori, e non possono averne: in Figma la durata di una
  timeline è un numero, non un campo legabile. La scala è documentazione — l’indice N è un
  ordinale crescente dentro il regime, non un ruolo. Misurato il 05/09; verifica in
  `scratchpad/motion-verifica.md`. ⚪ ORFANA PER COSTRUZIONE (06/09).» Sulle easing il congedo
  era invece «⚠ Oggi i keyframe della sezione Motion legano il PRIMITIVO invece di questo
  semantico: 162 legami su Foundations scavalcano il tier. Ricablarli è voce aperta.»

Le parti distintive, una riga per variabile:

| variabile | valore e ancora |
|---|---|
| `motion/response/duration/1` | 100ms — `.progress-bar` width e la corsa del pomello del toggle |
| `motion/ambient/duration/1` | 3000ms — il `blink` di `.steps`, l’unico ciclo non lineare |
| `motion/ambient/duration/2` | 11000ms — bolla n. 10 del gruppo `-02` |
| `motion/ambient/duration/3` | 12000ms — bolle n. 2 e 5 del gruppo `-01`, n. 2 del `-02` |
| `motion/ambient/duration/5` | 18000ms — bolla n. 4 dei gruppi `-01` e `-02` |
| `motion/ambient/duration/7` | 25000ms — il valore base delle bolle, su tutti e dieci gli span prima delle riscritture `nth-child` |
| `motion/ambient/duration/9` | 45000ms — bolla n. 8 del gruppo `-02`. La durata più lunga del kit |
| `motion/ambient/easing/default` | `linear`. La curva di tutti i cicli infiniti: le dieci bolle di `.animation-objgroup` e `progress-bar-stripes` |
| `motion/ambient/easing/pulse` | `ease-in-out`. Unico ciclo infinito NON lineare: il `blink` del pallino attivo di `.steps` (`core.css:11984`), 3s |
| `motion/enter-exit/duration/1` | 500ms — il keyframe `zooming` e slick `speed` su otto caroselli |
| `motion/enter-exit/duration/2` | 700ms — i quattro keyframe del testo al cambio slide dell’hero |
| `motion/enter-exit/duration/3` | 1000ms — back-to-top `fadeIn`, e slick `speed` di hero e campagna |
| `motion/enter-exit/duration/4` | 1100ms — `.ripple` |
| `motion/enter-exit/duration/6` | 2000ms — ⚠ dichiarato e non reso: le due regole a 2s sono sovrascritte o mai attivate |
| `motion/enter-exit/duration/7` | 4000ms — il `fadeIn` delle immagini dell’hero e dei `.picture-pattern`, e `enlargeWidth` della tracking bar. Il valore più frequente fra le animazioni del kit |
| `motion/enter-exit/easing/default` | `ease-in-out`. Ancora: `.item` figlio diretto di `.carousel-inner` di bootstrap e i keyframe del testo dell’hero |
| `motion/enter-exit/easing/jquery` | Il default di jQuery, che è un COSENO e non una bezier: approssimazione dichiarata del primitivo `motion/easing/swing`. Ancora: le 5 chiamate `.animate()`/`fadeIn`/`fadeOut` senza easing esplicito |
| `motion/enter-exit/easing/ripple` | `out-quart` = `cubic-bezier(0.165,0.84,0.44,1)`. Ancora unica: `.ripple` (`core.css:712`) |

Le durate `response/2..8` e `ambient/4,6,8` portavano lo stesso preambolo con il proprio
numero di millisecondi e nessuna ancora ulteriore.

### T4 — «Token tipografico che non varia» (21 variabili)

> Token tipografico che non varia: ne’ col breakpoint ne’ con la variante pop. Vive qui e non
> in Breakpoint proprio per questo — se comparisse in Breakpoint, ogni nodo che lo consuma
> mostrerebbe la tendina dei modi senza che cambi nulla.

Membri: `typography/font-family` · `typography/body/size/{extrasmall,small,medium,extralarge}` ·
`typography/body/line-height/{extrasmall,small,medium,extralarge}` ·
`typography/body/letter-spacing/{extrasmall,small}` · `typography/body/paragraph-spacing/medium` ·
`typography/heading/size/{extrasmall,small}` · `typography/heading/line-height/{extrasmall,small}` ·
`typography/heading/letter-spacing/extrasmall` ·
`typography/heading/weight/{extrasmall,small,medium,extralarge}`.

### T5 — «⚠ Varia, ma dal nome non si vede» (11 variabili, tre forme)

> ⚠ Varia, ma dal nome non si vede: alias al gemello in Responsive (default `<rampa>`; pop a lg
> → `<valore>`). Meccanismo della forma A — la variazione si risolve nel contesto del nodo che
> lo consuma. Vedi HANDOFF §0.

Con, su alcune, la coda «[pop] Aliasa il gemello Typography Variant `<nome>`: risponde al modo
pop (`.display-pop`, ≥1200). Ricablato il 31/07.»

Rampe dichiarate: `heading/size/large` → default 28·28·36·36, pop 48 · `heading/size/medium` →
default 24 su tutti, pop 28 · `body/size/large` → default 20, pop 24. Membri:
`typography/heading/{letter-spacing,line-height,size}/{large,extralarge}` ·
`typography/heading/{line-height,size}/medium` · `typography/heading/letter-spacing/medium` ·
`typography/body/{line-height,size}/large`.

### T6 — i passi di `spacing/padding` e `spacing/gap` (16 variabili)

> Usare come spazio interno (padding) da `<N>px`. Vive in Semantic perche’ non cambia col
> breakpoint ne’ col tema.

Identico per `gap` con «come distanza fra elementi in fila (gap)». Su `compact-block` e
`compact-inline` seguiva «Misura fuori scala, nata per un caso denso specifico: preferire i
passi normali quando possibile»; su `gap/none`, «Vale 0: serve per azzerare esplicitamente uno
spazio, cosi’ che si veda che e’ una scelta e non una dimenticanza».

⚠ **Difetto trovato il 19/09 — quattro paddings dichiaravano lo stesso numero.**
`spacing/padding/{extralarge,2xlarge,3xlarge,4xlarge}` portavano tutte e quattro «da 32px», e
valgono **32 · 40 · 48 · 64**.

### T7 — `spacing/margin/*` (6 variabili) ⚠ difetto

Tutte e sei portavano, **byte per byte**, questo testo:

> Lo spazio esterno, 8px. E’ l’unico margin tokenizzato: i fratelli `xxs`/`xs`/`md`/`lg` erano
> gradini costruiti per simmetria e non li usava nessuno, quindi sono stati cancellati. Il kit i
> margini li scrive numerici (`.m-{bp}-{0..6}`), quindi qui non c’e’ una scala da rispecchiare:
> c’e’ questo valore, usato da 179 nodi.

La scala esiste ed è intera — `extrasmall 4 · small 8 · medium 16 · large 24 · extralarge 32 ·
2xlarge 40` — quindi la frase «è l’unico margin tokenizzato» è falsa su tutte e sei, e il «8px»
è vero su una. Il testo era corretto quando `small` era sola; è stato copiato sui cinque
fratelli nati dopo. Nessun cancello poteva vederlo: a essere falsa era la prosa.

### T8 — `size/icon/*` (3 variabili) ⚠ difetto

> [kit] .icon / .icon svg = 1.5rem = 24px (core.css 7799-7809). Ricreata il 31/07 al posto della
> defunta icon-size/default.
>
> ⚪ ORFANA PER COSTRUZIONE (06/09): le icone sono istanze di main REMOTI e portano la propria
> misura: in questo file non c’e’ un nodo che possa consumarla.

Stesso testo su `default`, `large`, `extralarge`, che valgono **24 · 32 · 48**: l’ancora
`1.5rem = 24px` è vera solo sulla prima.

### T9 — il verbale dei tre `pressed` (3 variabili)

> [05/08] Ripuntato da `color/blue/25` (#03338F) a `color/blue/20` (#00297A): il valore che
> portava NON COMPARE IN NESSUN FOGLIO del kit — zero occorrenze di `03338f` in tutti i
> css/scss — mentre `#00297A` compare 5 volte in core.css ed e’ dichiarato in
> dls/_variables.scss, esattamente sugli stati `:active` di `.btn-primary`, `.btn-secondary` e
> `.btn-default` (core.css:10210-10236). L’errore non era nella primitiva ma nella SCELTA del
> gradino: quella giusta esisteva gia’ un gradino piu’ in la’.

Membri: `color/interaction/default/{background,border,label}/pressed`.

### T10 — la famiglia `h4` (3 variabili)

> [kit] `h4, .h4 { font-size: 1.25rem; line-height: 1.75rem; letter-spacing: 0 }` —
> core.css:317-322. Stessa TAGLIA di `heading/title-small-h3` (che modella l’`h3`, 20/30) ma
> interlinea 28: due ancore diverse, due token. Costante a tutte le bande.

Membri: `typography/heading/{size,line-height,letter-spacing}/h4`.

### T11 — la famiglia `h6` (4 variabili)

Ancora comune: «core.css:284 (peso 600, margini 16/8) e :334 (14/20, letter-spacing 0,17).
Misurato dal DOM su hub-scheda e sul footer di home alle quattro larghezze: costante, nessuna
rampa responsive.» Parti proprie: corpo **14px** (alias del primitivo, come i gemelli della
famiglia) · interlinea **20px** · spaziatura **0,17px**, lo stesso primitivo di h5, che nel kit
ha la medesima spaziatura · peso **Semi Bold**, dalla regola che il kit condivide con h5.

### T12 — i quattro livelli di elevazione nuovi

- **`elevation/floating/*`** — «Livello «floating»: l ombra di un pulsante flottante, «1 1 5
  rgba(50,50,50,.65)» su «.back-to-top» e «.floating-tgposte». Misurata sul DOM dopo lo scroll,
  perche «.back-to-top» e display:none finche non si scrolla: COSTANTE alle quattro bande. E l
  unico dei tre livelli nuovi che NON viene da bootstrap. Non legarlo a mano: si usa lo stile
  «.elevation/floating».»
- **`elevation/popover/*`** — «Livello «popover»: l ombra del palloncino, «0 5 10 rgba(0,0,0,.2)»
  su «.popover». Misurata sul DOM aprendo il popover col metodo show di bootstrap, perche a
  riposo l elemento non esiste: COSTANTE alle quattro bande.»
- **`elevation/overlay/*`** — «Livello «overlay»: l ombra del dialogo da sm in su, «0 5px 15px
  rgba(0,0,0,.5)» su «.modal-content». Misurata sul DOM aprendo il modale a 768 e 1334.» ·
  **`elevation/overlay-xs/*`** — «la sua forma a xs: «0 3px 9px rgba(0,0,0,.5)». Misurata sul DOM
  a 414 e 767, con la soglia verificata fra 767 e 768.»
- Verbale condiviso dai due `overlay` — «⚠ PERCHE DUE LIVELLI COSTANTI E NON UNA VARIABILE PER
  MODO: nel kit l ombra del dialogo cambia con una MEDIA QUERY, e il carrier fedele di «cambia
  col contesto» sarebbe una variabile per modo. Ma il set «modal» ha gia un asse «breakpoint», e
  le due ombre sono distribuite correttamente su quello: un token per modo risolverebbe sulla
  banda del FRAME che ospita l istanza, non sulla variante scelta, quindi su un frame lg la
  variante xs renderebbe l ombra di lg. Un livello per forma tiene il numero fuori dai nodi e
  lascia la banda al carrier che la porta davvero.»

## Le voci con prosa propria, verbatim

### `color/*`

**`color/accessibility/border/focus`** — Colore riservato all’**accessibilità**. Ruolo: **bordo**, variante `focus`. Risolve: `color/accessibility/border/focus` → `color/orange/focus` = **#E47701**. ANCORA misurata: `outline: 3px solid #E47701`, offset 0, su ogni elemento a fuoco (`core.css:1380-1392`, ripetuta a `:1428` per `:focus-visible`, spenta col mouse a `:1405`). Consumata dai 108 nodi `focus-ring` delle 12 famiglie interattive. Ambiti: STROKE_COLOR.

**`color/accessibility/label/selection`** — Testo dentro la selezione. Kit: `::selection { color: #1a1c1e }` — core.css:654. Il kit NON disegna nessun bordo di selezione: la selezione e’ solo la coppia fondo+testo.

**`color/accessibility/surface/selection`** — Fondo della selezione del testo. Kit: `::selection { background: #eedc00 }` — core.css:654. Vale su tutta la pagina, senza media query e senza eccezioni: il kit non ha un secondo ::selection. Contrasto con il suo label: 12,10:1.

**`color/display/border/separator`** — Colore del filetto che separa due blocchi: #F0F0F3. Ancora nel kit: `.main-pills-basic.separator` / `.main-pills-xs-basic.separator`, `core.css:6679`, dentro `@media (max-width:767px)` — cioe’ il separatore ESISTE SOLO A xs, e da sm la classe e’ inerte. Completa la famiglia `component/divider/separator/{border-width,padding-bottom}`, che portava i due 8 e non il colore. Non e’ `color/display/surface/grey` (stesso valore, ruolo diverso: quello e’ la superficie di `.box-grey`).

**`color/display/overlay/backdrop`** — Velo sotto la modale. [kit] .modal-backdrop — bootstrap.css:5901 (`fixed; inset:0; z-index:1040; background-color:#000000`) + .modal-backdrop.in :5914 (`opacity: .5`). Vive su 2 pagine (login, cerca-spedizioni). ⚠ DIFETTO DEL KIT, non del design system: convive con #overlay, che ha lo STESSO ruolo e lo STESSO z-index 1040 ma colore #1a1c1e. Il kit dichiara due veli per la stessa cosa; qui sono modellati tutti e due perche’ il kit li rende tutti e due. Da segnalare a chi possiede il kit.

**`color/display/overlay/scrim`** — Velo sotto il drawer/offcanvas. [kit] #overlay — core.css:12121: `position:fixed; inset:0; z-index:1040; background-color:#1a1c1e; opacity:0.5`. L’elemento NON esiste in nessun markup: lo crea overlayCreate() (utilita.js:421-443) su 49 pagine su 50 (l’unica senza e’ posteid). L’opacita’ e’ dell’ELEMENTO, non del colore: in Figma si modella col nodo a opacity 0.5 e il fill sul colore pieno, come il kit dichiara.

**`color/display/surface/brand-secondary`** — Blu del marchio nel logo Poste Italiane (glifo). Recupera la variabile cancellata color/surface/brand/secondary (#0047bb).

**`color/display/surface/dark`** — Superficie scura di display (#00297a): il fondo della card trendy in modalità dark (kit .panel-cards-trendy.mode-dark, core.css:9477-9479). Rinominata per ruolo il 30/07 (era color/card/dark-surface).

**`color/display/surface/grey`** — [kit] .box-grey #F0F0F3 (core.css 11250) — superficie box/rack grigia; alias di color/neutral/93

**`color/display/surface/light`** — Superficie chiara dell’header (fedbar) e anello dell’indicatore non letti. Kit: #content-fedbar background #f2f8ff, core.css 8206. Recupera la variabile cancellata color/interactive/background/light.

**`color/display/surface/media`** — Superficie dei riquadri media (#eef0ff). Rinominata per ruolo il 30/07 (era color/card/media-surface).

**`color/display/surface/page`** — Fondo della PAGINA (il `body` del kit): #FDFDFD, `core.css:7544`, senza media query. Non e’ `surface/default`, che e’ il bianco delle superfici di contenimento (card, pannelli): il corpo del documento non e’ una card, e usare li’ il bianco e’ un errore di RUOLO che si vede solo affiancando il render — 253 contro 255. Alias di `color/gray/99`, che il kit chiama `$color_base` (_variables.scss:8).

**`color/display/surface/recommended`** — Superficie degli elementi consigliati (#f2f8ff). Rinominata per ruolo il 30/07 (era color/card/recommended-surface). ⚠ Il kit per .panel-cards-recommended cambia solo il bordo (#eedc00, core.css:9225): il fondo va riscontrato al giro fine delle card.

**`color/feedback/background/notification`** — Fondo del pallino di notifica (header, campanella). Alias di `color/red/notification`. NON e’ il rosso di errore: `color/feedback/background/error` vale #ba1b1b ed e’ un altro ruolo. Il bordo 1px del pallino lo da’ il CONTESTO — `#eedc00` dentro `#content-navbar`, `#f2f8ff` dentro `#content-fedbar` (core.css:7939-7945) — quindi non appartiene a questo token.

**`color/feedback/border/error`** — (T1) + ANCORA misurata: `.has-error .form-control { border-color: #ba1b1b !important; border-bottom-width: 2px }` (`core.css:4996-4999`).

**`color/feedback/surface/info-light`** — Fondo dei box messaggio info: #f2f8ff (kit core.css:11359-11367). Corretto il 30/07: valeva #eef0ff, che non è il fondo info del kit. La tinta più scura dell’icona quadrata info è color/feedback/surface/info (#dae2ff, :11447-11454).

**`color/interaction/control/border/disabled`** — Bordo del CONTROLLO disabilitato (radio, checkbox): #C6C6C9. Serve perche’ il ruolo omonimo del bottone vale un altro colore — `interaction/default/border/disabled` e’ #E2E2E6, ed e’ giusto li’: misurato dal DOM il 05/08, `.btn.btn-primary.disabled` e `.btn.btn-secondary.disabled` rendono border #E2E2E6. Il controllo invece rende bordo #C6C6C9 su fondo #E2E2E6 (scratchpad/kit-misure-toggle.md, righe della tabella `disabled`, ancore core.css:5426-5440 e 5519-5531). Prima del 05/08 i toggle legavano direttamente `color/neutral/80`, che e’ un nome di SCALA e non di ruolo: stesso valore, nessuna intenzione registrata.

**`color/interaction/control/icon/disabled`** — Segno del CONTROLLO disabilitato (il pallino del radio, la spunta del checkbox): #C6C6C9, lo stesso valore del bordo e per la stessa ragione. Il kit NON sbianca il segno da disabilitato e non tocca il testo, che resta #1A1C1E.

**`color/interaction/default/background/hover`** — (T1) + ANCORA misurata: `.btn-primary:hover`, `:focus` **e** `:active` condividono la dichiarazione (`core.css:10126-10130`) — per questo un bottone a fuoco rende i colori dell’hover.

**`color/interaction/default/background/secondary-disabled`** — Fondo del bottone SECONDARY DISABILITATO: #FFFFFF, costante nei due temi — per questo sta in `Semantic` e non in `Theme`. Misurato dal DOM il 05/08: dentro `.mode-dark` un `.btn-secondary.disabled` rende `background-color: rgb(255,255,255)` mentre l’enabled rende trasparente. E’ il `!important` del kit che tiene il bianco anche a tema scuro.

**`color/interaction/default/border/enabled`** — (T1) + ANCORA misurata: il blu del bordo a fuoco dei campi (`.form-group:not(.has-*) .form-control:focus`, `core.css:4949`) e il bordo dei bottoni primary/secondary (`:10126`).

**`color/interaction/default/border/transparent`** — (T1, senza Risolve) + [kit] E’ il bordo che il kit dichiara per **riservare lo spazio senza disegnarlo**: `.btn-default` ha `border: 1px solid transparent` a riposo e diventa `1px #0047BB` all’hover (core.css:10220) — senza il bordo trasparente l’elemento si sposterebbe di 1px entrando in hover. Non e’ «nessun bordo»: e’ un bordo che non dipinge, e per questo ha un ruolo suo accanto a `enabled`/`hover`/`pressed`.

**`color/interaction/default/label/hover`** — (T1) + ATTENZIONE: sul kit l’hover dei text button **non cambia colore** (misurato col mouse vero, atto 49). Questo token vale per gli elementi che invece lo cambiano; non usarlo come «colore dell’hover» per default.

**`color/list/check-surface`** — Superficie del bollino delle liste .list-check. Sorgente: core.css 10847-10853 — .list-check li::before ha background-color #eedc00 e border-radius, cioe un cerchio giallo Poste; l’icona 010a-check-m gli va sopra via ::after. Era puntata a primitive/color/blue/90 (#dae2ff), che nel kit non esiste.

**`color/neutral/0`** — Nero puro #000000. NON esiste nella scala del kit, che parte da $color_neutral_10 = #1a1c1e: le icone del kit sono dipinte #1a1c1e, non nere. 1887 vettori d’icona lo legano ancora — voce aperta in backlog.

**`color/neutral/95`** — #F0F0F3 = $color_neutral_95 del kit (_variables.scss:17). Si chiamava neutral/93 fino al 01/08: la numerazione Figma era sfalsata perche’ $border_default e $color_base erano stati infilati nella rampa.

**`color/neutral/96`** — #F3F3F3 — NON e’ un gradino della scala neutral del kit: e’ il colore dentro $border_default (1px solid #F3F3F3, _variables.scss:58). Numerato 96 perche’ per luminosita’ sta fra il 95 (#F0F0F3) e il 97 (#F5F5F7), e perche’ il 95 spetta al gradino vero del kit. Consumato da component/main/section/divider.

**`color/neutral/99`** — #FDFDFD = $color_base del kit (_variables.scss:8). Non e’ un gradino della scala neutral: e’ il fondo di base, numerato 99 perche’ sta fra il 97 e il bianco.

**`color/text/legend`** — Colore della legend di un gruppo di controlli — `legend.label-like` dentro `.form-group`. Alias di color/gray/legend (#333333). [kit] bootstrap.css:2505-2513 da `legend { color: #333333 }` e `.label-like` (core.css:4821) non lo sovrascrive, quindi la legend di un fieldset rende #333333 mentre la STESSA classe su uno «span» rende #1A1C1E. Il difetto e del kit — un colore che non sta nella palette, che affiora solo sulle legend — ed e registrato in CENSIMENTO.md; qui si modella la resa.

**`color/tile/details-surface`** — Token `color/tile/details-surface`. Valori per modo — default **#F2F8FF**. Catena: → `color/ice-blue/97`. Ambiti: FRAME_FILL, SHAPE_FILL.

### `radius/*`, `spacing/*`, `stroke/*`

**`radius/default`** — **Il** raggio: 8px. Nel kit e’ `$radius_default` e non ha fratelli — non esiste una scala di raggi. Si chiamava `sm`, che faceva credere a una scala che non c’e’. Lo indossano oltre duemila nodi: card, riquadri, controlli.

**`radius/full`** — Raggio ’pieno’ (999px): rende l’elemento una pillola o un cerchio a seconda delle proporzioni. Non e’ una misura, e’ un’istruzione: non usarlo dove serve un raggio preciso.

**`radius/large`** — Raggio ampio, 16px: lo usa solo il tag (`component/tag/radius`) piu’ una manciata di nodi su Section. Non ha corrispettivo diretto nel kit, che tiene un raggio solo — verificarlo al ciclo dei tag.

**`radius/none`** — Nessun raggio: angoli vivi. Usarlo esplicitamente invece di lasciare 0, cosi’ si legge come una scelta.

**`spacing/gap/media`** — Usare come distanza fra elementi in fila (gap) da 11px. Vive in Semantic perche’ non cambia col breakpoint ne’ col tema. Misura fuori scala, legata all’accostamento di un media al suo contenuto. [ancora, core.css:11076-11084] Non è una proprieta’ del CSS: è la DIFFERENZA fra il padding-left di .list-file li a (35px) e la sua icona di sfondo (background-size: 24px), cioè lo stacco RESO fra il media e il testo. Per questo un grep di 11 nel CSS risponde zero. In Figma il modello è equivalente: Indicator 24 + itemSpacing 11 = 35. Consumatori: 12, tutti list-item delle famiglie file e icon.

**`spacing/padding/pill-inline`** — Padding orizzontale delle pillole compatte: bottoni .btn-xs (core.css:9953) e switch/chip (core.css:5848), 1.25rem = 20. Letterale di proposito: nessuna primitiva risolve a 20, e il gradino sta fra md=16 e lg=24 (Parcheggio n. 11).

**`stroke/default`** — Spessore di bordo standard, 1px: bordi di card, campi, tabelle.

**`stroke/focus-ring`** — Spessore dell’anello di focus: 3px. Gemello di color/accessibility/border/focus, che ne porta gia’ il colore (#E47701). Nel kit e’ un outline (core.css 1365 · 1390 · 1438 · 1452 · 10403) e si accende SOLO da focus; in Figma non esistono outline, quindi si disegna come stroke. Da non confondere con stroke/strong, che vale 2 ed e’ il focus dei CAMPI (border-width 2px, core.css:4953).

**`stroke/section`** — 8px: non e’ un bordo ma il filo spesso che separa due sezioni di pagina. Non usarlo su un componente.

**`stroke/strong`** — Bordo marcato, 2px: per lo stato a fuoco e per i bordi che devono farsi notare.

### `typography/*` e `utility/*`

**`typography/body/letter-spacing/{extralarge,large,medium}` e `typography/heading/letter-spacing/small`** — Tracking del corpo (dei titoli), passo `<passo>` (`<N>px`): oggi **0**, come il kit. Vale zero anche in altri quattro token della scala, e restano nomi distinti di proposito — il valore coincide, il ruolo no. Se domani il kit dara’ un tracking a questo passo, si cambia qui e cambia solo qui; se fossero collassati in un token unico, la stessa modifica sarebbe una migrazione.

**`typography/body/line-height/compact`** — Interlinea 22px, piu’ stretta del passo medio (24). Il nome resta **generico e non legato a un componente** perche’ nel kit questo valore serve a due cose non parenti: la didascalia sotto le tabelle (`.figure-table .figcaption.caption-bottom`, core.css r. 11841) e i link della colonna del footer (`footer .content-footer-info ul.footer-column li a`, r. 12588). Chiamarlo `figcaption` sarebbe quindi sbagliato. Non e’ un passo della scala ordinale: sta fra small (20) e medium (24) e il kit non lo tratta come un passo. Va usato solo dove serve testo denso, non come alternativa generica a medium.

**`typography/heading/weight/h4`** — Peso di `.h4` / `h4`: **600**. [kit] misurato dal DOM su `profilo` (`h2.h4.content-heading`, 414 e 1334): `font-weight: 600` a tutte le bande. Non riusa `typography/heading/weight/extrasmall`, che ha lo stesso valore ma descrive la fascia **16/20**: due ancore diverse che convergono sullo stesso numero restano due token.

**`typography/heading/weight/large`** — Peso del titolo grande: **600**. [kit] `h1`, `.h1`, `.title-extralarge` — core.css:259-263. Misurato dal DOM su 50 pagine x 6 larghezze: l’h1 rende 600 a tutte le larghezze (28/42 fino a 991, 36/44 da 992, 48/56 a lg dentro .display-pop). Il 700 che questo token portava fino al 05/08 era il peso di `.title-large`, che e’ un ALTRO elemento (titolo di pannello off-canvas, costante) e ora ha il suo stile: component/offcanvas/title.

**`typography/letter-spacing-none`** — Tracking **esplicitamente nullo**, per testo che non appartiene alla scala: bottoni, link, etichette. Usarlo invece di lasciare 0 a mano, cosi’ si legge come una scelta e non come una dimenticanza. Se il testo sta nella scala, usa il tracking della sua famiglia e del suo passo.

**`typography/weight/{regular,semibold,bold}`** — Peso `<400|600|700>`. Alias della primitiva di prodotto.

**`utility/text/success`** — Colore del testo portato dall’utility `.text-success` — `color: #006d36 !important`, `core.css:428`. ANCORA. E’ una **utility di testo**, non un messaggio di feedback: per questo non riusa `color/feedback/label/success`, che ha lo stesso valore (alias dello stesso `color/green/40`) ma descrive «un messaggio o campo in stato di feedback». Due ancore diverse che convergono sullo stesso numero restano due token — la stessa ragione di `utility/border/color` e di `component/header/slim/label`. CONSUMATORI, misurati sul markup (28/08): **5 occorrenze in tutto il kit**, e sono tutte l’importo positivo di una riga movimento — `conti` x2, `carte` x2, piu’ una nella vetrina `pills-light-genericform-tile.html` (solo showcase). Il segno NEGATIVO non porta la classe: resta `color/text/default`. COSTANTE, quindi sta in `Semantic` e non in `Responsive`: il kit non la fa variare col breakpoint. ⚠ Le due sorelle nel CSS — `.text-evidence` (#df7400, `core.css:432`) e `.text-error` (`:436`) — sono **CSS morto**: zero occorrenze nel markup delle 50 pagine. Non hanno un token, e non devono averne uno finche’ qualcosa non le rende.

## Il censimento dei campi consumati (19/09)

Misurato sulle 12 page di libreria, **20 324 nodi**, `Pages` esclusa e dichiarata (i 204 frame di
esempio sono riflessi delle main, e gli interni d’istanza inventano legami — CLAUDE.md). Su 265
variabili, **212 hanno almeno un consumatore**. È la misura su cui sono stati stretti gli ambiti:

- i quattro livelli `elevation/{floating,overlay,overlay-xs,popover}` erano `ALL_SCOPES` e
  consumano **solo `effects`** (più un `fills` a testa, che è il campione in tavola): stretti a
  `EFFECT_FLOAT` / `EFFECT_COLOR` come i fratelli `flat` e `raised`, che li avevano già;
- `stroke/focus-ring` consuma `strokeTopWeight…` → `STROKE_FLOAT`;
- `typography/heading/{letter-spacing,line-height,size}/h4` e i quattro `h6` portavano ambiti
  incrociati (un corpo offerto anche come spaziatura): ognuno consuma **un campo solo**;
- `color/display/overlay/{light-80,light-90}` portavano anche `TEXT_FILL` e `STROKE_COLOR` e
  consumano un `fills`: stretti come i fratelli `backdrop` e `scrim`;
- **`typography/body/line-height/medium` tiene `WIDTH_HEIGHT` di proposito**: 24 nodi ci legano il
  `maxHeight` per tenere il testo a una riga. Le cinque sorelle che quell’ambito lo avevano senza
  usarlo (`body/line-height/{extrasmall,small,extralarge}`, `heading/line-height/{extrasmall,small}`)
  l’hanno perso;
- `color/display/surface/light` tiene `FRAME_FILL` **e** `STROKE_COLOR`: il secondo è l’anello
  dell’indicatore non letti, e il censimento lo conferma (`strokes: 1`);
- la rampa `color/neutral/*` tiene tutti e quattro gli ambiti di riempimento: è una rampa senza
  ruolo, e il censimento la trova sia su `fills` sia su `strokes` (l’80 su 265 tratti).

## Che cosa è cambiato, in una riga

265 descrizioni riscritte, lunghezza media da ~350 a **199** caratteri. Escono il valore
risolto, la catena di alias e l’elenco degli ambiti — **tre cose che il pannello di Figma mostra
già**, e che sono esattamente quelle che erano andate stantie. Entra, dove esiste, il
discriminante contro il token che gli somiglia. Le 31 voci `motion/*` sono le uniche sopra i 460
caratteri (massimo 557): portano il regime, che è la ragione per cui si sceglie un gradino
invece di un altro, l’ancora nel kit e la dichiarazione degli ambiti aperti di proposito.

**Ambiti stretti su 38 variabili**, nessun pixel mosso: 20 sui quattro livelli di elevazione,
12 sulla tipografia (i tre `h4`, i quattro `h6`, cinque interlinee che portavano anche
larghezza e altezza senza usarla), 5 sui colori (i due veli bianchi, la coppia della selezione,
l’utility di testo) e `stroke/focus-ring`. Restano su ALL_SCOPES le **31 `motion/*`**, e è una
scelta dichiarata in ogni descrizione: Figma non offre ambiti per i tipi durata e curva.

## Poscritto — giro 402 (19/09)

Questo file resta la fotografia del 19/09 e **non è stato riscritto**. Dodici delle 265 voci non
descrivono più una variabile viva, e la riga qui sotto è l'unica cosa che lo dice:

- i nove `color/info/{background/{accent,default,error,success,warning},icon/{default,inverted},
  label/{default,inverted}}` sono stati **cancellati**: avevano un gemello già in tavola nella
  famiglia `feedback` (dove però il `background` è la tinta satura e il `surface` quella tenue, cioè
  il gemello si trova per valore e non per nome);
- `color/info/background/inverted` è stato **rinominato `color/popover/surface`**: non era un
  doppione ma il fondo del popover (`.popover, .popover-title`), che in Figma stava su 24 fill
  letterali, ora cablati;
- `color/feedback/surface/{error-light,success-light,warning-light}` sono stati **cancellati**: i
  gradini 90 non compaiono in nessun file del kit, e il `-light` li chiamava più chiari mentre sono
  più scuri dei 95 omonimi;
- `color/feedback/surface/info-light` tiene il nome — è l'unico `-light` della famiglia, ed è vero —
  ma il suo valore non è più il letterale `#F2F8FF`: aliasa `color/ice-blue/97`.

La cronaca sta in `DIARIO.md`, giro 402; le voci chiuse in `RESIDUI §112 c` e `§112 d`.

