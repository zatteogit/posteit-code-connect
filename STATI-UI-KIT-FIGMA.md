# Censimento degli stati UI del kit e copertura Figma

Rilevazione live del **26 agosto 2026** sul file Figma `UI Library - Poste.it`, confrontata con componenti, CSS, JavaScript e Code Connect presenti nel repository.

## Sintesi

- **65 famiglie Figma** hanno almeno un asse riconducibile a stato, selezione, disclosure o avanzamento, oppure possiedono interazioni Prototype proprie. I container con sole interazioni ereditate da componenti annidati sono censiti a parte.
- **32 famiglie** espongono la proprietà booleana `Focus Ring`.
- **24 famiglie su 65** hanno almeno una transizione Prototype propria.
- Sono presenti **111 interazioni proprie** su **91 varianti sorgente**: 66 `ON_HOVER`, 44 `ON_PRESS`, 1 `ON_CLICK`.
- Tutte le azioni sono `CHANGE_TO`; solo 16 usano una transizione esplicita (14 dissolve e 2 smart animate).
- Non risultano interazioni `ON_KEY_DOWN`, `ON_DRAG`, timeout, apertura overlay o navigazione.

Le reazioni ereditate da istanze annidate non sono state attribuite al componente contenitore. Sono escluse le pagine di esempio e `.backup`.

### Legenda

| Esito | Significato |
|---|---|
| ✅ | Copertura coerente e sufficiente |
| ◐ | Stato presente, ma copertura parziale o solo manuale |
| ❌ | Stato o comportamento mancante |
| — | Prototype non necessario: stato semantico, configurazione o dato applicativo |

## Action

| Componente Figma | Varianti/stati presenti | Prototype presente | Valutazione |
|---|---|---|---|
| `link/default` | `enabled`, `hover`, `pressed`; `Focus Ring` | Hover e press tra le combinazioni valide | ✅ Stati puntatore completi; focus resta manuale |
| `link/lever` | `enabled`, `hover`, `active`; `Focus Ring` | Solo `enabled → hover` | ◐ Manca il passaggio/toggle verso `active` |
| `button-group/chip` | `Selection=multiple/single` | Nessuno | — È configurazione del gruppo, non uno stato runtime |
| `.atom/button-group/chip/multiple` | `enabled`, `hover`; `Selected=false/true`; `Checked=false/left/right` | Hover per le principali combinazioni | ◐ Manca click/toggle; `Selected` e `Checked` sovrappongono il concetto di selezione |
| `.atom/button-group/chip/single` | `enabled`, `hover`; `Selected=false/true` | Hover | ◐ Manca click/toggle verso selected |
| `button/default/on-light` | `enabled`, `hover`, `pressed`, `disabled`; `Focus Ring` | Hover e press per primary/secondary e taglie valide | ✅ Stati puntatore completi; focus manuale |
| `button/icon/on-light` | `enabled`, `hover`, `pressed`, `disabled`; `Focus Ring` | Hover e press per primary/secondary/tertiary | ✅ Stati puntatore completi; focus manuale |
| `button/text/default` | `enabled`, `hover`, `pressed`, `disabled`; `Focus Ring` | Hover e press per le combinazioni valide | ✅ Stati puntatore completi; focus manuale |
| `button/text/on-concept` | `enabled`, `hover`, `pressed`, `disabled`; `Focus Ring` | Hover e press per le combinazioni valide | ✅ Stati puntatore completi; focus manuale |
| `navbar/object` | `enabled`, `hover`; `Focus Ring` | Hover | ✅ Coerente col kit: il CSS non definisce un aspetto `:active` distinto. Code Connect è però rimasto indietro e tenta ancora `pressed` |

## Card

| Componente Figma | Varianti/stati presenti | Prototype presente | Valutazione |
|---|---|---|---|
| `.atom/level-range/value` | `active`, `default` | Nessuno | — Stato determinato dal dato visualizzato |
| `reactive/default` | `mode=default/center`; `cta-on-heading=true/false` | Nessuna reazione sulla card. Nelle due varianti con `cta-on-heading=false`, i button annidati ereditano hover e press dai rispettivi componenti | ◐ L'hover visibile in Figma appartiene ai button, non alla card. La variante con CTA sul titolo non ha invece un collegamento Prototype sul link |
| `reactive/icon` | `mode=center/center basic` | Nessuna reazione sulla card. Entrambe le varianti contengono button con hover e press ereditati | ◐ Anche qui il badge di interattività deriva dai button annidati; non esiste uno stato hover della superficie card |

Quindi le card reactive mostrano effettivamente interazioni hover in alcune varianti, ma non possiedono un asse `State=hover` né una reazione sulla radice della card. Nel conteggio principale le interazioni ereditate sono escluse per evitare di attribuire lo stesso hover sia al button sia al suo contenitore.

## Containment

| Componente Figma | Varianti/stati presenti | Prototype presente | Valutazione |
|---|---|---|---|
| `.building-blocks/accordion/item` | `closed`, `open`; `disabled=false/true`; presentazione standard/pills; `Focus Ring` | Press apre/chiude le varianti abilitate; disabled inerte | ✅ Disclosure coperta |
| `.atom/accordion/indicator` | `closed`, `open`; `disabled`, `default` | Nessuno | — Atomo interno comandato dall'accordion |
| `Tile/default` | `expanded=false/true` | Nessuno | ❌ Manca il comportamento di espansione |
| `.building-blocks/tile/content` | `expanded=false/true` | Nessuno | ◐ Stato duplicato rispetto al parent: dovrebbe essere derivato da `Tile/default` |
| `Password/requirement` | `met`, `unmet` | Nessuno | — Stato di validazione determinato dai dati |

Inoltre `.atom/accordion-header/closed/lg` e `.atom/accordion-header/VOL/open/true` sono ancora due componenti separati: vanno riuniti in un unico component set con `state=closed/open`.

## Data display

| Componente Figma | Varianti/stati presenti | Prototype presente | Valutazione |
|---|---|---|---|
| `.building-blocks/list/item` | `default`, `hover`, `first`, `rest`; `Focus Ring` | Hover solo su parte delle tipologie | ◐ Copertura parziale; `first/rest` è posizione strutturale, non stato interattivo |
| `Table/Default` | `default`, `bordered`, `striped`, `hover` | Nessuno | — `hover` qui abilita la capability della tabella, non è lo stato di una riga |
| `.building-blocks/table/row` | `default`, `hover` | Hover per le combinazioni valide | ✅ |
| `.building-blocks/table/row-bordered` | `default`, `hover` | Hover per le combinazioni valide | ✅ |
| `.building-blocks/table/row-cap` | solo `default` | Nessuno | ◐ Asse `state` a valore unico: va rimosso |

## Feedback

Gli stati di questa sezione sono esiti applicativi o avanzamenti, quindi non richiedono necessariamente una transizione Prototype interna.

| Componente Figma | Varianti/stati presenti | Prototype presente | Valutazione |
|---|---|---|---|
| `progress-bar-circle` | `25`, `50`, `75`, `100` | Nessuno | — Valore determinato dall'applicazione |
| `.atom/steps/item` | `default`, `active`, `passed` | Nessuno | — Stato determinato dal flusso |
| `.atom/tag` | base, recommended, success, warning, danger, info, evidence | Nessuno | — Tono semantico |
| `box-message/default/large` | danger, info, success, warning | Nessuno | — Tono semantico |
| `box-message/default/medium` | danger, info, success, warning | Nessuno | — Tono semantico |
| `box-message/default/small` | danger, info, success, warning | Nessuno | — Tono semantico |
| `.atom/message/state` | success, info, warning, error | Nessuno | — Esito applicativo |

## Input

| Componente Figma | Varianti/stati presenti | Prototype presente | Valutazione |
|---|---|---|---|
| `select` | `default`, `active`, `disabled`; feedback none/error/warning/valid; `Focus Ring` | Nessuno | ❌ Manca il comportamento focus/apertura/selezione |
| `slider` | `default`, `enabled`, `disabled` | Nessuno | ❌ Manca il drag/aggiornamento valore; `default` ed `enabled` sono duplicati |
| `.atom/slider-item/track` | `active=true/false`; `disabled/default` | Nessuno | ◐ Stato interno inventato rispetto al singolo track a gradiente del kit; disabled va posseduto dal parent |
| `.atom/slider-item` | `default`, `disabled` | Nessuno | ◐ Disabled duplicato rispetto allo slider |
| `text-field/text-field` | `active`, `default`, `disabled`; feedback none/error/warning/valid; `Focus Ring` | Nessuno | ◐ Varianti visive presenti, focus e input non dimostrati |
| `text-field/OTP` | `default`, `active`, `disabled`; feedback none/error/warning/valid | Nessuno | ◐ Varianti presenti, avanzamento tra celle non dimostrato |
| `text-field/search` | `default`, `filled`, `active`; `Focus Ring` | Nessuno | ◐ Varianti presenti, digitazione/clear non dimostrati |
| `text-area/text-area` | `default`, `disabled`, `focused`; feedback none/error/warning/valid; `Focus Ring` | Nessuno | ◐ Varianti presenti, focus manuale |
| `.atom/input/state` | error, warning, success | Nessuno | — Atomo semantico interno |
| `.atom/input/OTP` | default/active/disabled e feedback | Nessuno | — Atomo interno comandato dal field OTP |
| `toggle/boxed-group` | `selected=false/true`; `Focus Ring` | Nessuno | ❌ Manca il cambio selezione |
| `toggle/single/switch` | `enabled/disabled`; `selected=false/true`; `Focus Ring` | Nessuno | ❌ Manca click/toggle |
| `toggle/single/checkbox-radio` | `enabled/disabled`; `selected=false/true`; `error=false/true`; `Focus Ring` | Nessuno | ❌ Manca click/toggle |
| `toggle/element/switch` | `enabled/disabled`; `selected=false/true`; `Focus Ring` | Nessuno | ❌ Manca click/toggle |
| `toggle/element/checkbox-radio` | `enabled/disabled`; `selected=false/true`; `error=false/true` | Un solo `ON_CLICK`, su una sola combinazione checkbox già selezionata e in errore | ❌ Prototype gravemente incompleto e incoerente |
| `square-control` | `default`, `selected`; selection single/multiple; `Focus Ring` | Nessuno | ❌ Manca click/selezione |
| `file-upload` | `default`, `uploading`, `hover` | Hover | ◐ `uploading` esiste ma non è raggiungibile dal Prototype |

Gap di variante aggiuntivo: `.atom/text-input/input-field/prefix` non espone `enabled/disabled`, anche se il kit usa realmente `.input-group-addon-disabled`.

## Navigation

| Componente Figma | Varianti/stati presenti | Prototype presente | Valutazione |
|---|---|---|---|
| `.atom/breadcrumbs-item` | `current=false/true`; `Focus Ring` | Nessuno | — `current` dipende dalla pagina |
| `.atom/list/content-item` | `default`, `hover`, `selected`; `Focus Ring` | Hover | ◐ Manca click verso selected |
| `.atom/pagination/control` | `default`, `disabled`; `Focus Ring` | Nessuno | ◐ Stati visivi presenti; nessuna dimostrazione di navigazione/inertness |
| `.atom/pagination/item` | `default`, `active`, `hover`, `disabled`; `Focus Ring` | Hover | ◐ Manca click verso active |
| `.atom/tab/tab-item` | `default`, `selected`; `Focus Ring` | Nessuno | ❌ Manca `disabled` come variante e manca click verso selected |
| `.atom/tab/vertical-item` | `default`, `hover`, `active`; `Focus Ring` | Hover | ◐ Manca click verso active; nel kit manca inoltre `aria-selected` |
| `.atom/top-menu-item` | `active=false/true`; `default`, `hover`; `Focus Ring` | Hover | ◐ Manca apertura/chiusura del dropdown o offcanvas |
| `.atom/user` | Nessun asse di stato esplicito | Hover | ◐ Lo stato è implicito nelle varianti, non nominato |
| `header/cart-bar` | `closed`, `open` | Nessuno | ❌ Manca apertura/chiusura |
| `header` | `show-menu` e altre opzioni di visibilità | Nessuno | ❌ Mancano comportamento menu e stati sticky/scroll del kit |
| `.atom/top-menu-action` | `Focus Ring` | Nessuno | ◐ Risulta ancora in Figma, mentre la mappatura corrente lo considera ritirato: va rimosso o riattivato coerentemente |
| `.atom/menu-navigazione/item` | `default`, `active`; `Focus Ring` | Nessuno | ◐ Manca il cambio active |
| `.building-blocks/drilldown/item` | `default`, `hover`, `active`; `Focus Ring` | Hover | ◐ Manca click/apertura del livello successivo |

`Offcanvas/Default` non entra nelle 65 famiglie perché espone solo configurazioni di contenuto, non uno stato esplicito. Nel kit, però, possiede apertura, chiusura, `aria-hidden` e gestione del focus: in Figma mancano `closed/open` e il relativo flusso Prototype.

## Overlay

In questa pagina non è presente nessun component set con un asse di stato interattivo e non risultano reazioni Prototype proprie.

| Componente Figma | Varianti/configurazioni presenti | Cosa manca |
|---|---|---|
| `Modal` | Header, slot, dimensione, basic e breakpoint | `closed/open`, apertura/chiusura, backdrop dismiss, focus trap e restituzione del focus |
| `popover` | Contenuto, titolo, trigger label, dismissible, placement | `closed/open/dismissed`, apertura dal trigger e dismiss |
| `.atom/modal-header` | default/basic | Nessun gap di stato proprio: è un atomo interno |

Non è stato trovato un componente tooltip mappato nel kit Figma/Code Connect.

## Section

| Componente Figma | Varianti/stati presenti | Prototype presente | Valutazione |
|---|---|---|---|
| `.atom/carousel-serviceso/sm-xs` | `enabled`, `hover`; `Focus Ring` | Hover | ✅ Per lo stato puntatore |
| `.atoms/carousel-b-item` | `default`, `hover`, `active` | Hover | ◐ Il cambio slide/current resta esterno |
| `.atoms/carousel-arrows` | `next`, `both`, `previous` | Nessuno | ◐ Disponibilità direzionale presente, ma non collegata al carousel |
| `.atoms/carousel-arrow` | `enabled`, `hover`, `disabled`; `Focus Ring` | Hover | ◐ Manca click/cambio slide |
| `.atom/carousel-dot` | `current`, `other`; `Focus Ring` | Nessuno | ❌ Manca la variante `hover` realmente presente nel CSS e manca click verso current |
| `abstract/vol` | `close`, `open` | Nessuno | ❌ Manca apertura/chiusura |
| `.building-blocks/footer/accordion-item` | `closed`, `open`; `Focus Ring` | Nessuno | ❌ Manca apertura/chiusura |

`.atom/skip-link` espone solo `tipo=link/azione`. Il rendering corrisponde in pratica allo stato visibile su focus del kit, ma manca un asse esplicito `resting/focused` e non esiste una dimostrazione da tastiera.

## Gap trasversali ordinati per priorità

### 1. Mancano come variante o modello di stato

1. **Overlay e navigation shell:** `Modal`, `popover` e `Offcanvas/Default` non hanno `closed/open`; `header` non modella gli stati sticky/scroll.
2. **Accessibilità:** lo skip link non distingue `resting/focused`; il focus ring è una proprietà manuale anziché uno stato dimostrabile.
3. **Input:** manca `enabled/disabled` sul prefix; `tab-item` manca di `disabled`.
4. **Carousel:** `.atom/carousel-dot` manca di `hover`.
5. **Accordion legacy:** i due header closed/open sono componenti separati invece di varianti dello stesso set.
6. **Pulizia del modello:** eliminare `default` duplicato dello slider, lo `state=default` a valore unico di `row-cap` e la duplicazione degli stati tra parent e atomi interni.
7. **Chip:** separare chiaramente lo stato di selezione da una configurazione `check-position=none/left/right`. Code Connect usa ancora `Checked=false/true`, mentre Figma live espone `false/left/right`.

### 2. Varianti presenti, ma manca il comportamento Prototype

1. **Focus e tastiera:** nessuna delle 32 famiglie con `Focus Ring` ha una reazione da tastiera/focus.
2. **Controlli di form:** select, slider, toggle, checkbox/radio, square-control e file upload non completano i rispettivi flussi.
3. **Selezione/navigation:** chip, list item, pagination, tab, top menu e drilldown non raggiungono gli stati selected/active tramite click.
4. **Disclosure:** tile, cart bar, footer accordion e VOL non aprono/chiudono nel Prototype.
5. **Carousel:** frecce e dot non cambiano slide/current.
6. **Overlay:** modal, popover e offcanvas non dimostrano apertura, dismiss e gestione del focus.

### 3. Stati che non richiedono un Prototype interno

Progress, step, requirement password, messaggi, tag, breadcrumb current e level range sono guidati da dati o routing. Per questi è sufficiente che le varianti siano complete e nominate in modo coerente; un Prototype può essere aggiunto solo come scenario dimostrativo.

## Drift Figma ↔ Code Connect da correggere

- `navbar/object`: Figma live ha `enabled/hover`; il template tenta ancora `pressed`. Il kit non ha uno stile active distinto, quindi va aggiornato Code Connect.
- Chip multiple: Figma live usa `Checked=false/left/right`; il template usa ancora `false/true` e non può risolvere `left/right`.
- `.atom/top-menu-action`: è ancora presente nel file Figma ma risulta ritirato nella mappatura corrente.
- `link/default`: Figma live include ora `pressed`; lo snapshot locale del 25 agosto riportava solo `enabled/hover`.

## Criterio consigliato per chiudere i gap

Ogni componente interattivo dovrebbe avere un solo proprietario dello stato e seguire questo schema minimo:

1. proprietà Figma nominale coerente (`State`, `Selected`, `Expanded`, `Disabled`);
2. varianti per tutti gli aspetti realmente distinti nel CSS/DOM;
3. collegamenti Prototype fra stati raggiungibili dall'utente;
4. disabled inerte;
5. focus/keyboard documentati esplicitamente, anche quando il Prototype Figma non replica perfettamente il comportamento del browser;
6. stati applicativi separati dalle configurazioni strutturali e dai toni semantici.
