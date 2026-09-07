# `link`: il `ms-1` in coda, le 80 istanze `FIXED`, e il drilldown di `menu` — 08/09

Giro sulle tre voci che la §57 aveva lasciato aperte. **§61 e §62 chiuse ed eseguite**;
**§63 ri-censita e riscritta**: descriveva il difetto sbagliato, e il perimetro vero è
un giro di schermata su `menu` che chiede una decisione.

Cancello, dopo ognuno dei tre passi di scrittura: **204 frame, `ok: true`, zero stantie,
zero sbordi**, impronte `1451243761 · 3716707128 · 1553767267 · 3976820568` e somme
`207469,8377 · 158823,5955 · 156673,8374 · 155964,4236` (totale **678 931,6942**) —
identiche riga per riga al baseline in repo, verificate con
`tools/gate/impronta_altezze.py`.

---

## La base della misura

`scratchpad/sonda-btnlink-larghezze.mjs` → `scratchpad/btnlink-larghezze.json`
(**236 record**): ogni `.btn.btn-link` reso su `bacheca`, `myposte-index`, `documentale`,
`glossario`, `login` × 414 · 768 · 1024 · 1334, con `x`/`y` assoluti nel documento,
scatola, padding, classe dell'icona, `margin-left`/`right` dell'icona, il genitore e lo
spazio libero a destra.

Il lato Figma sta in `scratchpad/figma-link-firme.json`: **17 firme** aggregate su
`(slug, testo, larghezza, sizing, gap, posizione dell'icona)`.

> ⚠ **Il risultato di `use_figma` si tronca a 20 kb.** Il primo censimento (116 istanze
> con l'id-percorso da ~110 caratteri) è stato tagliato a metà senza fallire. Aggregare
> per **firma** invece di elencare i nodi lo riporta a una risposta leggibile — e le
> firme sono anche la forma in cui il join si fa.

> ⚠ **In SVG `tagName` è minuscolo.** Il filtro che escludeva il `«title»` di un'icona
> dal testo reso confrontava `p.tagName === 'TITLE'` e non agganciava mai: usciva «Vedi
> dettaglio Lorem ipsum» invece di «Vedi dettaglio», che nel join si legge come
> **contenuto sbagliato**. È la stessa trappola che la §63 nomina per il markup, in
> versione DOM.

---

## §61 — il `ms-1` sull'icona in coda

Il kit dà a `.btn .icon` un `margin-right: .25rem` di classe (`core.css:9998`); dove
l'icona è **in coda** quel margine cade *dopo* di lei, e il gap fra testo e icona lo
porta l'utility `ms-1` del consumatore — 4 px, presente su 33 dei 141 `.btn` con icona
in coda.

In Figma erano corti di 4 **26 nodi**: `myposte-index` 4 per banda, `bacheca` 2+2+3+3
(«Segna come letto» è `hidden-xs hidden-sm`, quindi a xs e sm non rende). Scritti
`itemSpacing = 4` e rinominati `link ms-1`, così il nome dichiara l'utility che porta il
valore.

---

## §62 — le 80 istanze `sizH: FIXED`

La voce diceva «80 istanze `FIXED` dove il kit dà un `«a»` inline: si portano a `HUG` e
si confronta col kit». Il ri-censimento le divide in **quattro popolazioni**, e il
difetto dominante non è il sizing:

| gruppo | n | Δ contro il kit | che cos'era davvero |
|---|---:|---|---|
| **contenuto sbagliato** (`myposte-index`) | 40 | da −68 a +54 | «Scopri i dettagli» dove il kit dà tre etichette diverse; **«Link»** — il default della property — dove il kit dà «Lorem ipsum» e «Vai al profilo finanziario»; «Vedi dettaglio» dove il kit dà «Scopri di più» |
| contenuto giusto, larghezza sbagliata | 24 | +6,64 | «Vedi dettaglio» |
| **`FIXED` inerti al valore giusto** | 8 | +0,89 / +0,59 | `documentale`, `glossario` — nessun difetto di resa |
| larghezza sbagliata | 4 | **−21,42** | `login`: il `FIXED 217` **ritagliava** 22 px del naturale 239 |

Cioè: su una schermata **chiusa a Σ 0** vivevano 40 etichette sbagliate — invisibili
perché un `.btn-link` in una riga che non guida l'altezza non muove nessuna altezza.

**Esecuzione in tre passi, e l'ordine è il punto**: contenuto → gap → `HUG`. Con `HUG`
scritto per primo la larghezza esce da un testo sbagliato; col gap scritto dopo il `HUG`
la larghezza cambia una seconda volta.

- **A** — 40 `Label` scritte col testo del kit (`setProperties`, non `characters`: il
  testo di un `link` è governato dalla property). **Zero pixel**, perché le scatole erano
  ancora congelate.
- **B** — §61, 26 nodi.
- **C** — `HUG` su **80 nodi**, con `minWidth`/`maxWidth` azzerati prima. `dh = 0` su
  tutti e ottanta.

**Esito, undici firme su undici entro +0,94** — cioè il pavimento di arrotondamento della
scatola di un TEXT, già dichiarato:

| testo | Figma | kit | Δ |
|---|---:|---:|---:|
| Scopri i dati del bonifico | 219 | 218,11 | +0,89 |
| Dettaglio | 103 | 102,50 | +0,50 |
| Riprendi | 97 | 96,06 | +0,94 |
| Lorem ipsum | 128 | 127,64 | +0,36 |
| Vedi dettaglio | 136 | 135,36 | +0,64 |
| Scopri di più | 124 | 123,97 | +0,03 |
| Vai alle comunicazioni | 204 | 203,22 | +0,78 |
| Vai al profilo finanziario | 209 | 208,63 | +0,37 |
| Mostra altri risultati | 180 | 179,11 | +0,89 |
| Mostra altri | 117 | 116,41 | +0,59 |
| Ipsum Business? Lorem qui | 239 | 238,42 | +0,58 |

### Le due trappole del join

> **Il join per TESTO lasciava quattro «nessun riscontro»**, e la causa è che il kit
> concatena due `sr-only` senza spazio («Vai a Poste.itVai a Poste.it»). Normalizzare la
> ripetizione li recupera — ma la chiave giusta sono le **coordinate**: `x`/`y` relativi
> al frame di banda coincidono alla cifra fra i due lati, perché i frame sono renderizzati
> alle larghezze del kit. Costo `10·|dy| + |dx|`, soglia `|dy| ≤ 8`.

> ⚠ **E un abbinamento su dieci sbagliava lo stesso**: a xs, fra la quinta e la sesta card
> «Vedi dettaglio» di `myposte-index`, c'è uno **sfasamento di +100** fra Figma e kit
> (Figma +230, kit +130) — su una schermata chiusa a Σ 0, quindi compensato altrove.
> Risolto indirizzando **per ordine dentro il gruppo** invece che per `y`; e il conto che
> ne esce (40 invece di 41) è la prova che il 41° era il falso positivo.

---

## §63 — ri-censita: la voce descrive il difetto sbagliato

La voce dice: «i due `.btn-link` del drilldown di `menu` non sono modellati; serve
comporli nel giro di `menu`». Il primo ri-censimento aveva già corretto due punti (il
blocco rende **solo da md**, perché la colonna è `hidden-xs hidden-sm`; a md i due link
**vanno a capo**). Il secondo ne corregge il perimetro, e lo allarga di molto.

### Che cosa il kit rende (DOM di `menu`, quattro bande)

| | 414 | 768 | 1024 | 1334 |
|---|---|---|---|---|
| `#layer-01` | **0×0** | **0×0** | 321,33×892 | 388×892 |
| `#layer-02` | **0×0** | **0×0** | 321,33×892 | 388×892 |
| `#layer-03` | 414×904 | 496×892 | 321,33×892 | 388×892 |

Ogni layer è una pila di `drilldown-section-wrap` › `drilldown-section` ›
`drilldown-section-obj`. A **lg**:

- **layer-01** — `drilldown-section-dashboard` **200** = obj1 **114** (`h3` «Area
  personale» + `btn-container` con `.btn-xs.btn-primary` «Vai a MyPoste») + obj2 **56**
  (i due `.btn-link` della §63; a md sono **96**, perché vanno a capo); poi un secondo
  wrap **822** = «Il mondo Poste» (`h3` + `ul` di 12 voci, **564**) + una card
  `panel-cards-basic` (**218**).
- **layer-02** — dashboard **200** = obj1 114 (`h3` «Conti e invio denaro» +
  `.btn-xs.btn-secondary` «I tuoi conti») + obj2 56 (`ul` con «Operazioni»); poi un wrap
  **604** = separatore «Scopri l'offerta» (40) + tre gruppi `h4` + `ul` (134, 218, 176).
- **layer-03** — un obj solo, **430** (`h3` «Operazioni» + `ul` di 9 voci).

Misure dei due link, da non ri-derivare: link1 «Bacheca» **94,67×24** con `padding: 2px 0`;
link2 «Le tue prenotazioni» **184,81×24** con **`padding: 2px 4px`** (la regola sul
fratello adiacente, §57); `column-gap: 16` dal `column-gap-3`; margini del `.btn` 8/8,
quindi il container è **40** con una riga sola e **80** con due.

### Che cosa Figma modella

`drilldown-layer` (set, asse `content = custom | root | category | detail`) è
**`Heading` + SLOT `Items` con N `drilldown-item`**, e basta. Non c'è nessuna
`drilldown-section-dashboard`, nessuna card, nessun separatore, nessun raggruppamento
`h4`. Il kit mette in ogni layer **una pila di sezioni**; Figma una lista piatta.

> **Costruire i due link dentro questo modello sarebbe costruire il SECONDO
> `drilldown-section-obj` senza il primo.** Il perimetro della voce non sono due link: è
> la sezione che li contiene, e sopra di lei il contenitore a sezioni che il componente
> non ha.

### E sotto c'era un difetto più grande: `menu` rende il contenuto di default

Censite le istanze nei soli frame `menu*`:

| frame | layer | item |
|---|---:|---:|
| `menu — xs` / `— sm` | 1 | **4** |
| `menu — md` / `— lg` | 3 | **12** |
| `menu-detail — xs` / `— sm` | 1 | 9 |
| `menu-detail — md` / `— lg` | 3 | **31** |

Il kit rende **31 voci** a md e lg (12 + 10 + 9) e **9** a xs e sm (il solo layer-03).
Cioè `menu-detail` è **autorata e corretta** voce per voce, e `menu` porta il **contenuto
di default** del componente su tutte e quattro le bande: le sue dodici etichette sono
«Mutui e prestiti / Assicurazioni / Risparmio e investimenti / Conti e invio denaro»
ripetute tre volte, e nel markup del drilldown **non compaiono**. È autorato solo
l'`Heading` dei tre layer.

### E la domanda che ne esce non è di modello, è di ancora

Nel kit c'è **una sola** pagina che include il drilldown (`menu.shtml`), e
`drilldown-menu.html` rende i tre livelli **già tutti aperti** (`drilldown-layer-wrap-visible`
su tutti e tre, `menu-item-active` su «Conti e invio denaro» e su «Operazioni»). Le quattro
funzioni che cambierebbero stato — `navSideMenu`, `menuPanelOpn`, `menuBack`, `menuReset` —
sono **commentate** in `utilita.js:496-559`, e le loro chiamate in `start-script.js:105-106`
pure: è il difetto del kit già registrato in `CENSIMENTO.md`.

Quindi lo stato che `menu` modella — un drilldown «radice», prima che l'utente scelga una
categoria — **il kit non lo rende e non sa produrlo**. Lo stato reso è uno solo, ed è
quello di `menu-detail`.

Conferma indipendente dalla base del ciclo: `kit-altezze.tsv` dà a **`b01`, `menu` e
`menu-detail` le stesse identiche quattro altezze** (2261 · 1809 · 1979,1875 · 2034) —
tre righe per un markup solo.

**Che cosa serve per chiudere, e perché non l'ho eseguito**: la scrittura giusta dipende
da una decisione — *ritirare `menu` come stato senza ancora* oppure *riempirla copiando
da `menu-detail` e poi costruire le sezioni* — e quella decisione è dell'utente, non mia.
Riempire una schermata che modella uno stato che il kit non rende sarebbe modellare
meglio una cosa che non c'è; ritirarne una dal ciclo è una scelta editoriale.
