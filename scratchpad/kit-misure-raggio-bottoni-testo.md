# Il raggio dei bottoni del kit, misurato dal DOM — riferimento per `button/text/on-white` e `button/text/on-light`

Data: 2026-08-05. Misura kit-side, nessuna modifica a Figma proposta qui.

---

## 1. Metodo

| voce | valore |
|---|---|
| sorgente | `kit_posteit_current/`, include SSI risolti da `tools/ssi_inline.py` (prefisso `__k1_`) |
| pagine | **tutte e 54** sotto `pages/` — 50 di produzione + 4 di vetrina (`ui-elements-*`) |
| server | `python3 -m http.server 8077` dentro `kit_posteit_current` |
| motore | Chromium `/opt/pw-browsers/chromium-1194/chrome-linux/chrome` via `playwright-core` |
| larghezze | **375, 414, 768, 992, 1200, 1334**, più **767** e **991** per la soglia |
| strumento | `getComputedStyle().borderRadius` + `getBoundingClientRect` su **ogni** `.btn` reso; CDP `CSS.forcePseudoState` per `:hover`; screenshot d'elemento a `deviceScaleFactor: 4` e scansione pixel del profilo dell'angolo |
| popolazione | **5 131 letture di `.btn` reso** (6 288 nodi, 1 157 nascosti), 54 pagine |
| controlli | Inter caricato su tutte le 324 combinazioni pagina×larghezza; 0 pagine fallite; controllo positivo dell'hover (`.btn-primary` cambia sfondo); rilettura dopo il rilascio del pseudo-stato |

Ogni elemento è misurato da solo. L'indice **per valore** (§4) copre l'intera popolazione,
non un campione.

---

## 2. Risposte secche

1. **Sì: nel kit esiste un bottone di testo che rende un raggio a pillola.** È
   **`.btn.btn-default` senza classe di taglia** (o con `.btn-xs-expand`, che non è una taglia):
   `border-radius: 1.875rem` = **30px**, su un'altezza di **52**, quindi clampato a **26** =
   metà altezza = **pillola piena**. Misurato al pixel su screenshot 4×.
2. **Dove, in produzione**:
   - `btn btn-default btn-xs-expand` — `form-generic/form-01`, `form-generic/form-privacy`,
     `form-generic/vol-01` — «Salva e continua dopo» — **a tutte e 6 le larghezze**;
   - `btn btn-default btn-responsive` — `posteit/gamma`, `posteit/menu`,
     `scheda-concept-a03-tabella`, `scheda-concept-b01-elenco`, `scheda-concept-b03-tabella` —
     **solo a 992/1200/1334**; a 375/414/767/768/991 lo stesso elemento rende **10px**.
3. **In vetrina** si aggiungono `btn btn-default` nudo, `btn btn-cta btn-default`,
   `… btn-cta btn-default btn-xs`, `… btn-cta btn-default btn-xxs`, tutti **30px**
   (`ui-elements-form`). Il `.btn-cta` **esclude** dal raggio 10 anche le taglie xs/xxs, per via
   del `:not(.btn-cta)` in `core.css:9967`.
4. **Nessun valore ≥ 32, nessun `50%`, nessun `999px` compare mai.** L'indice per valore su
   5 131 letture dà **quattro soli valori**: `30px`, `10px`, `4px`, `0px`. I `2rem` (32) di
   `.btn-radio .btn-default.active` e i `20px` di `.btn-group-expand-2.btn-radio .btn` e di
   `.radio-segmented-control-wrapper .btn-group` **non renderizzano**: quelle classi sono
   **assenti da tutte e 54 le pagine** (§6).
5. **Il raggio 10 di `.btn-xs.btn-default` non è mai visibile**, e nemmeno il 30 lo è a riposo:
   `.btn-default` ha sfondo **e** bordo trasparenti (`core.css:10057-10062`). Il raggio si vede
   solo quando il bordo si accende, cioè **in `:hover`/`:focus`** — e lì il kit si divide:
   `.btn-default:hover` accende `border-color: #0047BB` (`core.css:10220-10226`), mentre
   `.btn-xs.btn-default:not(.btn-cta):hover` lo lascia **trasparente**
   (`core.css:10277-10286`). **Quindi il 10 px non è visibile in nessuno stato reso dal kit; il
   30 px sì.**
6. **Esiste una distinzione di superficie nel kit, ma non tocca il raggio.** Le classi sono
   `.mode-light` / `.mode-dark` / `.concept-b` / `.panel-cards-trendy`, e cambiano **solo il
   colore** di `.btn-default` (#0047BB / #1A1C1E / #FFFFFF). Il raggio è identico su tutte le
   superfici misurate (#FFFFFF, #FDFDFD, #F2F8FF, #EEF0FF, #EEDC00, #E2E2E6, #0047BB, #00297A).
   **Quattro varianti a pillola su sedici non possono venire dalla superficie**: vengono dalla
   taglia (`.btn-xs`/`.btn-xxs` sì o no), dal flag `.btn-cta`, e dal breakpoint via
   `.btn-responsive`.

---

## 3. Censimento CSS: ogni `border-radius` che tocca un selettore `.btn*`

Ricavato da uno scanner sui 6 file CSS non minificati del kit (`core.css`, `bootstrap.css`,
`bootstrap-theme.css`, `cerca.css`, `myp.css`, `milano-cortina.css`, `posteid.css`,
vendor slick). Colonna «rende?» = verificata dal DOM sulle 54 pagine.

| file:riga (selettore) | selettore | media query | valore | rende? |
|---|---|---|---|---|
| `core.css:9931` | `.btn` | — | **`1.875rem` = 30px** | **sì** (2 704 letture) |
| `core.css:9967` | `.btn-xs.btn-default:not(.btn-cta)` | — | **`.625rem` = 10px** | **sì** (639) |
| `core.css:10322` | `.btn.btn-link` | — | **`0 !important`** | **sì** (1 764) |
| `core.css:5202` | `.input-group-addon a, .input-group-addon .btn-addon` | — | `4px` | **sì** (24, login + vetrina) |
| `core.css:13494` | `.btn-responsive.btn-default, .btn-xs-responsive.btn-default` | `max-width: 767px` | `10px` | **sì** |
| `core.css:13705` | `.btn-responsive.btn-default, .btn-sm-responsive.btn-default` | `768–991px` | `10px` | **sì** |
| `core.css:6210` | `.radio-segmented-control-wrapper .btn-group` | — | `20px` | **no** — selettore assente |
| `core.css:6243` | `.btn-radio .btn-default.active` | — | `2rem !important` = 32px | **no** — assente |
| `core.css:6258` | `.btn-group-expand-2.btn-radio .btn` | — | `20px` | **no** — assente |
| `core.css:10024` | `.btn-filter` | — | `0` | **no** — assente |
| `core.css:12358` | `.menu-navigazione .menu-content a:not(.btn)` | — | `4px` | (non è un `.btn`) |
| `bootstrap.css:3009` | `.btn` | — | `4px` | soverchiato da `core.css:9931` |
| `bootstrap.css:3383` | `.btn-link` | — | `0` | soverchiato da `core.css:10322` (stesso valore) |
| `bootstrap.css:3416` | `.btn-lg, .btn-group-lg > .btn` | — | `6px` | **no** |
| `bootstrap.css:3423` | `.btn-sm, .btn-group-sm > .btn` | — | `3px` | **no** |
| `bootstrap.css:3430` | `.btn-xs, .btn-group-xs > .btn` | — | `3px` | soverchiato da `core.css:9931`/`9967` |
| `bootstrap.css:3667-3768` | 10 regole `.btn-group … > .btn …` | — | `0` / `4px` / angoli spenti | **no** — `.btn-group` assente |
| `bootstrap.css:3818/3841` | `.input-group-{lg,sm} … > .btn` | — | `6px` / `3px` | **no** |
| `bootstrap.css:3905/3918` | `.input-group … .input-group-btn … > .btn` | — | angoli spenti | **no** |

**32 regole in totale, 6 delle quali arrivano al render.**

---

## 4. Indice per valore: il raggio di ogni `.btn` reso

5 131 letture, 54 pagine, 6 larghezze. **Quattro valori, nessun altro.**

| valore | letture | pagine | famiglie che lo producono |
|---|---|---|---|
| **30px** | 2 704 | 51 | `.btn` senza `.btn-xs.btn-default:not(.btn-cta)`: tutti i `primary`/`secondary`, tutti i `.btn-cta`, `.btn-default` senza taglia, `.btn-default.btn-responsive` a md+ |
| **0px** | 1 764 | 54 | tutti e soli i `.btn-link` |
| **10px** | 639 | 21 | `.btn-xs.btn-default` senza `.btn-cta`; `.btn-default.btn-responsive` a xs/sm |
| **4px** | 24 | 2 | `.btn-addon` (lente della searchbar) |

### Tabella incrociata classe × larghezza (raggio reso)

| combinazione `.btn*` | 375 | 414 | 768 | 992 | 1200 | 1334 | letture | pagine (prod/tot) |
|---|---|---|---|---|---|---|---|---|
| `btn btn-default btn-link btn-xs` | 0 | 0 | 0 | 0 | 0 | 0 | 1 761 | 50/54 |
| `btn btn-default btn-link` | 0 | 0 | 0 | — | — | — | 3 | 1/1 |
| `btn btn-default btn-xs` | **10** | **10** | **10** | **10** | **10** | **10** | 564 | 15/17 |
| `btn btn-default btn-responsive` | **10** | **10** | **10** | **30** | **30** | **30** | 102 | 5/6 |
| `btn btn-cta btn-default btn-responsive` | **10** | **10** | **10** | **30** | **30** | **30** | 48 | 0/1 |
| `btn btn-default btn-xs-expand` | **30** | **30** | **30** | **30** | **30** | **30** | 18 | **3/3** |
| `btn btn-default` | 30 | 30 | 30 | 30 | 30 | 30 | 96 | 0/1 |
| `btn btn-cta btn-default` | 30 | 30 | 30 | 30 | 30 | 30 | 48 | 0/1 |
| `btn btn-cta btn-default btn-xs` | 30 | 30 | 30 | 30 | 30 | 30 | 48 | 0/1 |
| `btn btn-cta btn-default btn-xxs` | 30 | 30 | 30 | 30 | 30 | 30 | 48 | 0/1 |
| `btn btn-primary btn-xs` | 30 | 30 | 30 | 30 | 30 | 30 | 926 | 36/40 |
| `btn btn-primary btn-responsive` | 30 | 30 | 30 | 30 | 30 | 30 | 324 | 25/27 |
| `btn btn-secondary` / `btn-secondary btn-xs` | 30 | 30 | 30 | 30 | 30 | 30 | 150 / 135 | 2/3, 8/10 |
| `btn btn-primary` | 30 | 30 | 30 | 30 | 30 | 30 | 126 | 4/5 |
| `btn btn-cta btn-primary` (+ `btn-xs`, `btn-xxs`, `btn-responsive`) | 30 | 30 | 30 | 30 | 30 | 30 | 294 | — |
| `btn btn-primary btn-xs btn-xs-expand` | 30 | 30 | — | — | — | — | 28 | 14/14 |
| `btn btn-ellipsis btn-secondary` | — | — | 30 | 30 | 30 | 30 | 28 | 1/1 |
| `btn btn-addon` | **4** | 4 | 4 | 4 | 4 | 4 | 24 | 1/2 |

**L'unica riga che cambia col breakpoint è `.btn-default.btn-responsive`** (e la sua variante
`.btn-cta`). Tutte le altre sono costanti sulle 6 larghezze.

### La soglia, verificata a 767/768/991/992

Su `posteit/gamma`, elemento `.btn.btn-default.btn-responsive` («Scopri di più»):

| larghezza | raggio | altezza | padding | line-height | font-size | bordo in `:hover` |
|---|---|---|---|---|---|---|
| 375 | **10px** | 36 | `2px 8px` | 30px | 14px | **trasparente** |
| 414 | 10px | 36 | `2px 8px` | 30px | 14px | trasparente |
| 767 | 10px | 36 | `2px 8px` | 30px | 14px | trasparente |
| 768 | 10px | 36 | `2px 8px` | 30px | 14px | trasparente |
| 991 | 10px | 36 | `2px 8px` | 30px | 14px | trasparente |
| **992** | **30px** | **52** | `2px 24px` | 46px | 16px | **`#0047BB` 1px** |
| 1200 | 30px | 52 | `2px 24px` | 46px | 16px | `#0047BB` 1px |
| 1334 | 30px | 52 | `2px 24px` | 46px | 16px | `#0047BB` 1px |

La soglia è **992 = md**, esatta. Regole: `core.css:13487-13524` (`max-width: 767px`) e
`core.css:13698-13735` (`768–991px`) ridanno a `.btn-responsive` l'intero aspetto `xs`
(padding, font, line-height, altezza `2.25rem`, raggio 10) **e** spengono il bordo in hover
con `background-color: transparent !important; border-color: transparent !important`.
Due misure dentro lo stesso breakpoint (375 e 414; 768 e 991) confermano che non è riflusso.

---

## 5. Il raggio è visibile solo dove il bordo si accende

`.btn-default` a riposo: `background-color: transparent`, `border-color: transparent`,
`border-width: 1px` (`core.css:10057-10062` sopra `bootstrap.css:3021`, `border: 1px solid
transparent`). Quindi **a riposo il raggio non dipinge niente**: sullo screenshot 4× di un
`.btn-default` a riposo l'unico inchiostro è il testo.

Stato `:hover` forzato via CDP, con controllo positivo e rilascio:

| esemplare | raggio | bordo a riposo | **bordo in `:hover`** | sfondo in hover | raggio visibile? |
|---|---|---|---|---|---|
| `.btn.btn-default.btn-xs-expand` (form-01) | 30px | `1px transparent` | **`1px #0047BB`** | trasparente | **sì, pillola** |
| `.btn.btn-default.btn-responsive` @1200 (gamma) | 30px | `1px transparent` | **`1px #0047BB`** | trasparente | **sì, pillola** |
| `.btn.btn-cta.btn-default` (ui-elements-form) | 30px | `1px transparent` | **`1px #0047BB`** | trasparente | **sì, pillola** |
| `.btn.btn-xs.btn-default` (myposte/index) | 10px | `1px transparent` | `1px transparent` | trasparente | **no, mai** |
| `.btn.btn-default.btn-responsive` @375 | 10px | `1px transparent` | `1px transparent` | trasparente | **no** |
| `a.btn-link` | 0px | `0px` | `0px` | trasparente | n/a |
| `.btn.btn-primary` (controllo positivo) | 30px | `1px #0047BB` | `1px #4270E4` + fondo `#4270E4` | pieno | sì |

Il controllo positivo prova che `forcePseudoState` attiva davvero l'hover; il rilascio riporta
ogni valore a quello di riposo, quindi nessuna lettura è un fotogramma di `transition`.

Regole: `.btn-default:hover, .btn-default.focus, .btn-default:focus { border-color: #0047bb }`
(`core.css:10220-10226`) contro `.btn-xs.btn-default:not(.btn-cta):hover, …:focus
{ background-color: transparent; border-color: transparent }` (`core.css:10277-10286`), più
`.btn-xs.btn-default:not(.btn-cta):hover { text-decoration: underline !important }`
(`core.css:10288-10290`).

> **La conseguenza per la resa**: il raggio 10 esiste come valore calcolato e **non produce
> nessun pixel** in nessuno degli stati che il kit rende. Il raggio 30 sui bottoni di testo,
> invece, si vede — ed è una pillola piena, non un rettangolo arrotondato.

### La pillola misurata al pixel

Screenshot d'elemento 4× di `.btn.btn-default.btn-xs-expand` su `form-01` in `:hover`, box
248.5 × 52 → immagine 1000 × 212 px = 250 × 53 CSS. Profilo della prima colonna con
inchiostro blu, riga per riga:

```
y= 0.00 → x=25.50      y= 8.00 → x= 8.25      y=16.00 → x=3.00
y= 1.00 → x=19.50      y=10.00 → x= 6.50      y=20.00 → x=1.75
y= 2.00 → x=16.75      y=12.00 → x= 5.00      y=25.00 → x=1.00  ← punto più a sinistra
y= 4.00 → x=13.00      y=14.00 → x= 4.00      y=26.00 → x=1.00
```

L'arco tocca il fianco a **y ≈ 25–26 = metà di 52**, e parte a **x ≈ 25.5 ≈ 26** in cima:
l'angolo reso è **un quarto di cerchio di raggio 26**, non di 30. È il clamp CSS: la somma dei
due raggi verticali (30 + 30 = 60) supera l'altezza (52), quindi entrambi sono scalati di
52/60 = 0.8667 → **26**. **Il kit rende una pillola perfetta**, non un rettangolo a raggio 30.

---

## 6. I raggi che il CSS dichiara e il kit non rende mai

Censimento per selettore sulle 54 pagine (presenza nel DOM, non solo nel CSS). I conteggi di
nodi sono rilevati **a 1200**; le colonne «rende» del §4 coprono invece tutte e 6 le larghezze.

| selettore | nodi trovati | esito |
|---|---|---|
| `.btn-radio` | **0** | il `2rem` (32px) di `core.css:6243` **non rende mai** |
| `.radio-segmented-control-wrapper` | **0** | il `20px` di `core.css:6210` **non rende mai** |
| `.btn-group-expand-2` | **0** | il `20px` di `core.css:6258` **non rende mai** |
| `.btn-group` | **0** | le 10 regole d'angolo di Bootstrap **non rendono mai** |
| `.ctrl-btn` | **0** | (coerente con `CENSIMENTO.md`: handler JS senza bersaglio) |
| `.btn-filter` | **0** | coerente con l'atto 24 di `ELIMINAZIONI.md` |
| `.btn-xs-responsive` / `.btn-sm-responsive` | **0** | esistono solo nelle media query; il kit usa solo `.btn-responsive` |
| `.btn-overlay` | **0** | — |
| `.btn-cta` | 173 nodi, 118 resi, 54 pagine | raggio **sempre 30px** |
| `.btn-responsive` | 130 nodi, 110 resi, 29 pagine | 30px a md+, 10px a xs/sm se `.btn-default` |
| `.btn-xs-expand` | 29 nodi, 11 resi, 21 pagine | raggio **sempre 30px** |
| `.btn-xxs` | 24 nodi, 24 resi, 1 pagina (vetrina) | raggio **sempre 30px** |
| `.btn-addon` | 4 nodi, 4 resi, 2 pagine | 4px |

> Nessun valore di raggio ≥ 32 e nessun `50%` compare nel DOM di nessuna delle 54 pagine a
> nessuna delle 6 larghezze. **Il 999 di Figma non ha corrispondente nel kit; il valore che gli
> assomiglia è 30 dichiarato → 26 reso, ed è una pillola vera.**

---

## 7. La superficie: esiste, ma governa il colore, non il raggio

Il kit distingue davvero le superfici, con tre regole e un `:not()`:

| regola | file:riga | colore di `.btn-default` |
|---|---|---|
| `.btn-default, .mode-light .btn-default` | `core.css:10057-10062` | **#0047BB** (+ sfondo e bordo trasparenti) |
| `.concept-b:not(.mode-dark) .btn-default, .panel-cards-trendy:not(.mode-dark) .btn-default` | `core.css:10064-10067` | **#1A1C1E** |
| `.mode-dark .btn-default` | `core.css:10081-10085` | **#FFFFFF** |
| in hover/focus, gli stessi tre rami | `core.css:10220-10226`, `10238-10246`, `10260-10266` | bordo #0047BB / #1A1C1E / #FFF |

Misurato: superficie dipinta effettiva sotto ogni `.btn-default` reso × colore × raggio.

| superficie dipinta | catena di classi | colore | raggio | letture | pagine |
|---|---|---|---|---|---|
| `#FFFFFF` | — | #0047BB | **10** | 129 | myposte, posteid, cerca … |
| `#FFFFFF` | — | #0047BB | **30** | 75 | ui-elements-form |
| `#FDFDFD` | `.panel-cards-basic…` | #0047BB | 10 | 90 | brand, home, ui-elements-cards |
| `#FDFDFD` | — | #0047BB | **30** | 18 | **form-01, form-privacy, vol-01** |
| `#FDFDFD` | `.display-pop.concept-a` | #0047BB | 10 / **30** | 6 / 6 | gamma, scheda-concept-a03 |
| `#F2F8FF` | `.box-rack.box-cyan` | #0047BB | 10 | 30 | bpol/carte, bpol/conti, vetrina |
| `#EEF0FF` | `.concept-b.mode-light` | **#1A1C1E** | 10 / **30** | 3 / 3 | scheda-concept-b03-tabella |
| `#0047BB` | `.concept-b.mode-dark` | **#FFFFFF** | 10 / **30** | 6 / 6 | menu, scheda-concept-b01-elenco |
| `#0047BB` | `.mode-dark` | #FFFFFF | 30 / 10 | 75 / 27 | ui-elements-form |
| `#00297A` | `.panel-cards-trendy.mode-dark` | #FFFFFF | 10 | 24 | home, ui-elements-cards |
| `#E2E2E6` | `.panel-cards-trendy` (senza `mode-dark`) | **#1A1C1E** | 10 | 6 | home |

**Lettura**: per **ogni** superficie il kit rende sia il 10 sia il 30, e il discriminante è
sempre lo stesso — la taglia e il flag `.btn-cta`, mai la superficie. Le superfici chiare
distinte che il kit dipinge davvero sotto un `.btn-default` non-link sono **#FFFFFF, #FDFDFD,
#F2F8FF, #EEF0FF, #E2E2E6** (allargando ai `.btn-link` si aggiungono **#EEDC00** e **#FFE9E5**);
quelle scure sono **#0047BB e #00297A**. Le classi che
le pilotano sono `.mode-light` / `.mode-dark` / `.concept-a` / `.concept-b` /
`.panel-cards-trendy` / `.box-cyan` / `.box-yellow` / `.bg-cyan` / `.bg-yellow` /
`.bg-config-01` / `.bg-color-custom`.

Non esiste nel kit una classe `on-white` / `on-light`, né una coppia di regole che cambi il
raggio in funzione di un contenitore.

---

## 8. Riepilogo operativo: da cosa dipende il raggio di un bottone del kit

```
raggio = 0    ⟺  .btn-link                                  (core.css:10322, !important)
raggio = 4    ⟺  .btn-addon                                 (core.css:5202)
raggio = 10   ⟺  .btn-xs.btn-default   e NON .btn-cta       (core.css:9967)
              ∪  .btn-responsive.btn-default  sotto 992     (core.css:13494 / 13705)
raggio = 30   ⟺  tutto il resto                             (core.css:9931)
              →  reso come pillola quando 2×30 > altezza (sempre: 52, 36, 34 …)
```

Cioè: **`.btn-default` è a pillola per difetto; il raggio 10 è l'eccezione, e la porta la
taglia `xs`, non la superficie e non lo stato.** Il `.btn-cta` toglie l'eccezione e riporta a
pillola anche `xs` e `xxs`.

---

## 9. Limiti di questa misura

- **`.btn-cta.btn-default` non ha esemplari su pagine di produzione**: le 48 letture stanno
  tutte su `ui-elements-form`. Vale come resa del kit (direttiva del 04/08: anche le demo
  vanno in Figma nella forma corretta), ma non come uso di produzione — e i due fatti sono
  diversi.
- **`.btn-default` nudo** (senza `btn-xs`, senza `btn-xs-expand`, senza `btn-responsive`) è
  anch'esso solo di vetrina: 96 letture, tutte su `ui-elements-form`. In produzione lo stesso
  raggio arriva **solo** tramite `.btn-xs-expand` e `.btn-responsive`.
- **Non ho misurato `:active` né gli stati `disabled`/`readonly` in hover**. Esistono regole
  (`core.css:10228-10236`, `10382-10385`), e gli esemplari `disabled` sono presenti solo in
  vetrina; non li ho forzati.
- **Non ho misurato `.mode-dark` su pagine di produzione con `.btn-cta`**: la combinazione non
  è resa da nessuna delle 54 pagine.
- **Il clamp a 26 è misurato su un esemplare** (altezza 52). Sui bottoni `xs` (altezza 34–36) il
  clamp porta a 17–18 e non l'ho verificato al pixel, perché su `.btn-default` xs il bordo resta
  trasparente in ogni stato e quindi **non c'è niente da fotografare**; sui `primary`/`secondary`
  xs il bordo c'è ma sono fuori dal perimetro di questa domanda.
- **Le pagine sono servite inlinate e senza interazione**: accordion, `show-more`, off-canvas e
  modali sono misurati nello stato iniziale. Un bottone che esiste solo dentro una modale aperta
  non è in questo censimento — è il limite di forza dell'ancora, non una prova di assenza.
- **`ui-elements-applicative-components` e le altre pagine di vetrina** sono incluse nel
  conteggio ma marcate: le colonne «prod/tot» del §4 dicono quante pagine di produzione ha
  ciascuna combinazione.
- Il conteggio in «letture» è **pagina×larghezza**: un `.btn` dentro un include presente su 54
  pagine è contato 54 volte per larghezza. Serve a dimostrare l'invarianza di un valore, non a
  dimensionare un lavoro.
- **Non ho ispezionato i template Code Connect**: se `button/text/on-white` e `on-light`
  emettano o meno le classi qui misurate è fuori dal perimetro di questa sonda.
