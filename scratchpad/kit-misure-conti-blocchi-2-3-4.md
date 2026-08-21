# Misure kit — `conti.shtml`, blocchi 2, 3, 4

Pagina: `kit_posteit_current/pages/posteit-area/private/myposte/bpol/conti.shtml`.
Protocollo: `tools/gate/sonda_dom.mjs` (eager forzato, niente scroll, carosello non presente in
questi tre blocchi), larghezze 414 · 768 · 1024 · 1334. Dump grezzi in
`scratchpad/conti-b2.json`, `conti-b3.json` (+ `conti-b3-wrap.json`), `conti-b4-top.json`,
`conti-b4-row1.json`, `conti-b4-summary.json`, `conti-b4-card2.json`, `conti-b4-card3.json`.

Nessuna scrittura su Figma, nessun commit. Blocchi 1, 5, 6 **non toccati** — di competenza di
un altro giro.

Le altezze totali dei tre blocchi, verificate contro l'enunciato del compito:

| blocco | 414 | 768 | 1024 | 1334 |
|---|---|---|---|---|
| 2 — `#content-filter` | 43.27 | 43.27 | 43.27 | 43.27 |
| 3 — box-advice danger | 218 | 122 | 122 | 98 |
| 4 — `#content-main` | 670 | 402 | 298 | 298 |

Tutte e tre confermate al pixel dai dump.

---

## Blocco 2 — `#content-filter` (selettore di conto)

### Scomposizione

| nodo | classi | 414 | 768 | 1024 | 1334 | m (T/R/B/L) | p (T/R/B/L) |
|---|---|---|---|---|---|---|---|
| `.content` | `content` id=content-filter | h 43.27 | h 43.27 | h 43.27 | h 43.27 | 0/0/**16→24→32→32**/0 | 0 |
| `.content-wrap` | — | = genitore | = | = | = | 0 | 0 |
| `.container` | — | w414 p 0/12/0/12 | w744 | w964 | w1164 | 0 | 0/12/0/12 |
| `.row` | — | w414 | w744 | w964 | w1164 | 0/**-12**/0/**-12** | 0 |
| `.col-sm-12` | — | w414 | w744 | w964 | w1164 | 0 | 0/12/0/12 |
| `.scroll-content-x` | — | w390 h47.27 | w720 | w940 | w1140 | 0 | 0 |
| `ul.list-inline-basic` | `mt-n1 pt-1 mx-n1 px-1` | w398 (=scrollx+8) h47.27 | w728 | w948 | w1148 | **-4/-4/0/-4** | **4/4/8/4** |
| `li.active` | — | x12 w253.06 h31.27 | x24 | x42 | x97 | 0/4/4/0 | 0 |
| `a.link-lever.active` | — | w253.06 h31.27 | idem | idem | idem | 0 | **0.125/20/0.125/20** |
| `li` (2°) | — | x273.06 w253.02 h31.27 | x285.06 | x303.06 | x358.06 | 0/0/4/4 | 0 |
| `a.link-lever` (2°) | — | w253.02 h31.27 | idem | idem | idem | 0 | 0.125/20/0.125/20 |

**Righe/colonne di primo livello**: `.content` → `.content-wrap` → `.container` (pad 12+12) →
`.row` (gutter Bootstrap −12/−12) → `.col-sm-12` (pad 12+12) → `.scroll-content-x` (nessun
padding proprio) → `ul` (margini/padding da `mt-n1 pt-1 mx-n1 px-1`) → `li` × 2 → `a.link-lever`.
Nessuna colonna Bootstrap con larghezza esplicita oltre `col-sm-12`: la fila di pillole non è
una griglia, è una lista inline.

### Riflusso — **nessuno**

Il blocco è **identico in struttura e altezza a tutte e quattro le larghezze** (43.27 costante).
Le due `li` misurano **253.06 / 253.02px a ogni banda**: non è un valore responsive, è la
larghezza *intrinseca* del testo del link (`white-space:nowrap`), che non cambia col
viewport — un caso da manuale della trappola «se una misura cambia fra due larghezze dentro la
stessa banda è contenuto»: qui la misura **non cambia mai**, il che prova che la larghezza non
dipende dal breakpoint.

`ul.list-inline-basic` ha `overflow-x:auto; flex-wrap:nowrap; display:flex`
(ancora sotto): a 414 la somma delle due pillole (253.06+253.02+8 margini ≈ 514) **supera**
i 390px disponibili — il blocco **scorre orizzontalmente, non va a capo**. Solo l'altezza
(governata dalla riga di testo, 31.27px + margini) è visibile nel totale; la larghezza
eccedente è tagliata dallo scroll orizzontale del `<ul>`.

Il solo numero che cambia per banda è il **margin-bottom** del `.content` (16 · 24 · 32 · 32),
che non è specifico di questo blocco: è la rampa generica `.content{margin-bottom}`.

### Ancore CSS

| classe | core.css | dichiarazione |
|---|---|---|
| `.content` | `:7993` | `margin-bottom: 32px` (base) |
| `.content` (xs) | `:12712-12714` (dentro `@media (max-width:767px)`) | `margin-bottom: 16px` |
| `.content` (sm) | `:13603-13605` (dentro `@media (min-width:768px) and (max-width:991px)`) | `margin-bottom: 24px` |
| `.container` | bootstrap.css | `padding: 0 12px` (kit-specifico, non lo stock 15px) |
| `.list-inline-basic` | `:10781-10786` | `padding-top:.5rem; padding-bottom:.5rem; margin-top:.5rem; list-style:none` |
| `.list-inline-basic li` | `:10788-10793` | `display:inline-block; margin-left:.25rem; margin-right:.25rem; white-space:nowrap` |
| `.list-inline-basic li:first-child` / `:last-child` | `:10795,10799` | azzerano il margine esterno |
| `.mt-n1 .mx-n1` (utility) | `1886` circa | margini negativi `!important` (−4px) |
| `.pt-1 .px-1` (utility) | | padding `!important` (4px) |
| `.scroll-content-x > ul` | `:632-637` | `overflow-x:auto; overflow-y:hidden; flex-wrap:nowrap; display:flex` — **scorre, non va a capo** |
| `.link-lever` | `:5913-5924` | `background:#fff; border:1px solid #0047bb; color:#0047bb; padding:.125px 1.25rem; font-size:.875rem; line-height:1.813rem(≈29px); border-radius:1.875rem(30px); font-weight:600 !important` |
| `.link-lever.active` | `:5943-5946` | `background:#0047bb; border-color:#0047bb` (testo diventa bianco via `:hover,.active{color:#fff}` a `:5935`) |

`.link-lever` è la stessa classe già annotata in `CLAUDE.md` come «l'unica istanza viva, un
selettore di conto» — qui è la **fonte primaria** di quell'osservazione: `conti.shtml` è
esattamente la pagina che la usa, ed è renderizzata dentro `#content-filter`.

### Testi

- Link 1 (attivo): testo visibile **"Conto BancoPosta 000398268"**, `title="Conto BancoPosta 000398268"`.
- Link 2: testo visibile **"Conto BancoPosta 000968268"**, ma `title="Conto BancoPosta 000398268"`
  (stesso title del primo — incoerenza del markup/contenuto segnaposto, non un difetto Figma:
  segnalarla se si copiano i title, ma il testo visibile è quello scritto sopra).

Nessuna icona in questo blocco.

### Classi Bootstrap → larghezza per modo

`.col-sm-12` unica colonna (12/12 a ogni banda): non è un carrier di reflow di griglia, va
modellato come contenitore a `FILL` semplice.

---

## Blocco 3 — box avviso (danger, box-advice)

### Scomposizione

| nodo | classi | 414 | 768 | 1024 | 1334 |
|---|---|---|---|---|---|
| `.content` | `content` (senza id) | h218 | h122 | h122 | h98 |
| `.container`→`.row`→`.col-sm-12` | — | come blocco 2 | idem | idem | idem |
| box | `box-advice box-messages box-danger box-messages-medium mb-0` | x12 y282.27 **w390 h218** | x24 **w720 h122** | x42 **w940 h122** | x97 **w1140 h98** |
| — padding box | — | **24/56/24/56** (T/R/B/L) costante a tutte le bande | idem | idem | idem |
| — bordo/raggio | — | `border:1px #ba1b1b; border-radius:8px` costante | idem | idem | idem |
| — bg | — | `#FFE9E5` costante | idem | idem | idem |
| icona (assoluta) | `.icon.icon-round.icon-round-danger` | 32×32, `top:18.4px left:16px` rel. al box | idem (posizione ricalcolata sul nuovo x/y del box) | idem | idem |
| — svg interno | — | 24×24, colore `#ba1b1b`, **transparent bg** (nessun fill sul cerchio) | idem | idem | idem |
| `.box-body` | — | x69 y307.27 **w276 h168** | x81 **w606 h72** | x99 **w826 h72** | x154 **w1026 h48** |
| `.row` (interna) | — | negativa −12/−12, w=box-body+24 | idem | idem | idem |
| `.col-xs-12` | — | p 0/12/0/12, w=box-body+24 | idem | idem | idem |
| `<p>` testo | — | w276 **h168** (4 righe) | w606 **h72** (2 righe) | w826 **h72** (2 righe) | w1026 **h48** (1 riga italic) |
| — 1° `<strong>` | — | h20, y309.27 | h20 y313.27 | h20 y355.27 | h20 y367.27 |
| — 2° `<strong>` | — | **riga nuova** (y333.27, +24) | **stessa riga** (y313.27) | stessa riga (y355.27) | stessa riga (y367.27) |
| — `<br>` | — | riga nuova (y357.27) | forza riga (y313.27→dopo comunque a capo) | forza riga | forza riga |
| — `<i>` (italic) | — | h92 (**≈4 righe**) | h44 (**2 righe**) | h44 (2 righe) | h20 (**1 riga**) |
| `button.close` | `close box-messages-dismiss` | 24×24.27, right≈21.6px dal bordo interno, top 18.4px | idem | idem | idem |

### Riflusso — **è contenuto (wrap del testo segnaposto), non un breakpoint della scatola**

La scatola del box (padding, bordo, raggio, colore, posizione dell'icona e del bottone chiudi)
è **identica a tutte e quattro le bande**: nessuna regola CSS responsiva la tocca. L'unica cosa
che cambia è **quante righe occupa il testo lorem-ipsum**, perché la larghezza disponibile per
il paragrafo cresce con la banda:

| banda | larghezza testo (`<p>`) | righe 1°blocco (strong+strong) | righe `<i>` |
|---|---|---|---|
| 414 | 276 | 2 (va a capo dopo "utilizzando") | ~4 |
| 768 | 606 | 1 | 2 |
| 1024 | 826 | 1 | 2 |
| 1334 | 1026 | 1 | 1 |

Questo è esattamente il caso descritto in `CLAUDE.md` — un contenuto segnaposto (lorem ipsum)
il cui wrap dipende dalla larghezza della colonna, non dal breakpoint in sé. **In Figma va
modellato come testo `AUTO-HEIGHT` dentro una colonna a larghezza di banda**, non con quattro
altezze fisse: il numero giusto emerge da solo se la larghezza del contenitore è quella
misurata sopra e il font è quello ancorato sotto. Le altezze del box (218/122/122/98) sono la
**conseguenza**, non il dato primario da fissare.

### Ancore CSS

| classe | core.css | dichiarazione |
|---|---|---|
| `.box-messages` (1ª regola) | `:11280-11285` | `margin-bottom:32px; padding:0 0 0 2.95rem; min-height:2.25rem` (poi sovrascritta) |
| `.box-messages` (2ª regola, vince) | `:11306-11311` | `background:#f0f0f3; padding:1.5rem 3.5rem; min-height:4.35rem; border:1px #F3F3F3; border-radius:8px` |
| `.box-messages.box-danger` | `:11379-11383` | `border-color:#ba1b1b; background-color:#FFE9E5` |
| `.box-messages.box-danger .icon-round-danger` | `:11384-11387` | `color:#ba1b1b; fill:#ba1b1b` — **nessun background**: il cerchio resta trasparente |
| `.box-messages-medium .icon.icon-round` | `:11319-11322,11328-11331` | `position:absolute; left:1rem; top:1.15rem` |
| `.box-messages .box-messages-dismiss` | `:11345-11347` | `position:absolute; right:1.35rem` |
| `.box-messages-medium .box-messages-dismiss` | `:11354-11356` | `top:1.15rem` |
| `.icon.icon-round` | `:7811-7817` | `width/height:2rem; border-radius:50%; padding:.25rem` |
| `.box-advice a` | `:159-161` | solo `text-decoration:underline` sui link (non presente qui, nessun link nel box) |
| `.close` (override kit) | `:8088-8090` | `opacity:1` (sovrascrive lo stock Bootstrap `opacity:.2`) |
| `.close` (Bootstrap stock) | `bootstrap.css:5824-5831` | `font-size:21px; font-weight:bold; line-height:1; color:#000` |
| `.mb-0` (utility) | `:1950` | `margin-bottom:0 !important` — annulla il margin-bottom di `.box-messages` sul box stesso (il margine del **blocco** `.content` resta quello generico 16/24/32/32) |

⚠ Nessuna regola CSS per `.box-messages-medium` tocca **padding** o **min-height**: la
`-medium` sposta solo la posizione di icona e bottone chiudi, non la scatola — che quindi resta
quella base (`padding 24/56/24/56`, costante a tutte le bande, mai responsiva).

### Testi e icone

- Icona: `sprite.svg#003a-error-m` (32×32 circle, colore `#ba1b1b`).
- Bottone chiudi: `sprite.svg#009a-close-m` (24×24), `aria-label="chiudi"`, `<title>chiudi</title>`.
- Testo (verbatim): **"Messaggio lungo, senza bottone, utilizzando col-xs-12 in questa
  porzione: "** *(con "Messaggio lungo" e "col-xs-12" in `<strong>`)*, poi `<br>`, poi in
  corsivo: *"Test ed hic consectetur do incurreret quem illum nescius elittest ed hic
  consectetur do incurreret quem illum nescius elit"*.

### Classi Bootstrap

`.col-sm-12` (contenitore) → `.col-xs-12` (testo, dentro la `.row` interna — l'icona non è una
colonna, è assoluta e fuori dal flusso). Nessuna colonna che cambi proporzione col breakpoint.

---

## Blocco 4 — `#content-main` (riepilogo conto + due card pagamento)

### Scomposizione di primo livello

| nodo | classi | 414 | 768 | 1024 | 1334 |
|---|---|---|---|---|---|
| `.content` id=content-main | — | h670, mb **16** | h402, mb **24** | h298, mb **32** | h298, mb **32** |
| `.container` | — | w414 p 0/12/0/12 | w744 | w964 | w1164 |
| `.row` | — | gutter −12/−12 | idem | idem | idem |
| `.col-sm-12.col-structure` | — | w414 p 0/12/0/12 | w744 | w964 | w1164 |
| `#main` | — | w390 (=content) | w720 | w940 | w1140 |
| `.row` (righe delle 3 card) | — | w414 (gutter −12/−12) | w744 | w964 | w1164 |

`.col-structure` **non ha nessuna regola CSS** in `core.css` — è solo un marcatore semantico,
non modella nulla in Figma (nessun token, nessuna geometria propria).

### Le tre card della riga (box-summary + 2 card pagamento) — riflusso a tre regimi

| nodo | classi Bootstrap | 414 (xs) | 768 (sm) | 1024 (md) | 1334 (lg) |
|---|---|---|---|---|---|
| card riepilogo | `col-xs-12 col-md-8` | w414 (**full**, col-md non attivo) | w744 (**full**, col-md non attivo) | w642.66 (**8/12**) | w776 (**8/12**) |
| card 1 "Carta di debito" | `col-xs-12 col-sm-6 col-md-4` | w414 (**full**) | w372 (**6/12, affiancata a card2**) | w321.33 (**4/12, impilata sopra card2**) | w388 (**4/12, impilata**) |
| card 2 "Carta di credito" | `col-xs-12 col-sm-6 col-md-4` | w414 (**full, sotto card1**) | w372 (**6/12, a fianco di card1**) | w321.33 (**4/12, sotto card1**) | w388 (**4/12, sotto card1**) |

**Tre layout distinti, non uno solo con clamp**:
1. **xs (<768)**: le tre card impilate a piena larghezza, in ordine di documento.
2. **sm (768–991)**: card riepilogo a piena larghezza sopra; le due card pagamento **affiancate**
   sotto (6+6=12).
3. **md-lg (≥992)**: card riepilogo a sinistra (8/12); le due card pagamento **impilate una
   sopra l'altra** nella colonna di destra (4/12) — perché 8+4+4=16>12, Bootstrap non ha
   spazio per la terza card sulla stessa riga e la fa scendere, ma la colonna di destra (4/12)
   resta libera dopo la prima card pagamento (che è più bassa della card riepilogo), quindi la
   seconda card pagamento si affianca ancora alla card riepilogo, non le cade sotto per intero.
   Verificato sui pixel: card2.y − card1.y = 112 (= altezza margine-box di card1), card2.x =
   card1.x, **non** = card-riepilogo.x.

Y misurate (assolute nel documento, per la sola conferma del meccanismo, non da ricopiare come
token): a 1024 — card riepilogo y=482.27 h(colonna)=298; card1 y=482.27 h=112; card2 y=594.27
(=482.27+112). A 1334 — card riepilogo y=470.27; card1 y=470.27; card2 y=582.27 (=470.27+112).

**In Figma**: non riproducibile con un solo `WRAP` orizzontale a `minWidth` (il caso è
esattamente quello già censito — «158 righe miste, dove FILL è sbagliato per costruzione» —
con l'aggravante che il 3° regime impila due figli DENTRO la stessa colonna mentre il 1°
regime li impila TUTTI E TRE): servono **tre configurazioni per banda** sul contenitore (o due
sotto-contenitori: uno per la card riepilogo con `maxWidth` legato a `tech/grid/width/content/
col-md-8`, uno verticale per le due card pagamento con `maxWidth` legato a
`tech/grid/width/content/col-md-4`, il sotto-contenitore va a `WRAP` da xs a sm e diventa
verticale fisso da md).

### Card riepilogo (`box-summary box-rack box-cyan box-bg bg-config-default box-pattern
box-pattern-01 shadow`) — struttura interna

| nodo | 414 | 768 | 1024 | 1334 |
|---|---|---|---|---|
| box (outer) | w390 h**462** mb16 p**0** (box-bg vince) | w720 h**274** | w618.66 h**282** | w752 h**282** |
| `.box-wrap` (`p-3`, bg inline `bg-conti@2x.png`) | w390 h462 **p 16/16/16/16** | w720 h274 p16 | w618.66 h282 p16 | w752 h282 p16 |
| `.box-body` | w358 **h446** | w688 **h258** | w586.66 **h266** | w720 **h266** |

⚠ **`.box-wrap` NON ha padding 24 come suggerirebbe `.box-rack.box-bg .box-wrap{padding:24px}`
(`core.css:11162-11165`, specificità 0,3,0)**: vince invece `.p-3{padding:1rem !important}`
(`:2170-2172`, specificità 0,1,0 ma `!important`), che porta il padding a **16px costante su
tutti i lati e a tutte le bande**. È l'`!important` a decidere, non la specificità — lo stesso
meccanismo già pagato su `p-3`/`py-sm-4` in altre schermate.

⚠ **`box-wrap.h − box-body.h = 16` a tutte e quattro le bande** (462−446=16, 274−258=16,
282−266=16, 282−266=16): sempre e solo il `padding-top`. Il `padding-bottom` (16, da `.p-3`)
è **esattamente cancellato** dal `margin-bottom:-16px` di `.row-fix` — ma non dalla rampa
generica di `.row-fix` (−16/−24/−32/−32), bensì da **`.box-rack .row-fix{margin-bottom:-16px}`**
(`core.css:11194-11196`, specificità 0,2,0, **nessuna media query**, quindi costante a tutte le
bande) che batte la regola generica responsiva. Risultato: **16(padding) − 16(margine) = 0 a
tutte e quattro le bande**, sempre, per costruzione — non è una coincidenza numerica di una
sola banda.

→ **In Figma**: il `box-wrap` va modellato con `paddingBottom = 0` (non 16), perché il
contenuto reale finisce a filo del bordo inferiore del box a ogni banda. Modellarlo con
padding 16/16/16/16 aggiungerebbe 16px di troppo in fondo alla card a ogni banda.

#### Riga intestazione (titolo + bottone "Nascondi saldi")

| nodo | Bootstrap | 414 | 768 | 1024 | 1334 |
|---|---|---|---|---|---|
| colonna titolo | `col-xs-10 col-sm-8` | w318.33 | w474.66 | w407.09 | w496 |
| `h2.h3.mt-1` | — | **h60 (2 righe)** | h30 (1 riga) | h30 | h30 |
| colonna bottone | `col-xs-2 col-sm-4` | w63.66 | w237.33 | w203.55 | w248 |
| `.btn-container.btn-container-right` | — | w39.66 h30 | w213.33 h36 | w179.55 h36 | w224 h36 |
| bottone "Nascondi saldi" | `.btn.btn-default.btn-xs.m-0` | **w34 h30** (solo icona, testo `.hidden-xs`) | **w133.05 h36** (icona+testo) | idem | idem |

Il titolo **va a capo su 2 righe solo a 414** perché la colonna è `col-xs-10` (10/12 di 390 =
325 lordi, 294.33 di contenuto) e il testo «Conto BancoPosta 000398268» a 20/30 semibold non
ci sta; da 768 la colonna diventa `col-sm-8` (proporzione **diversa**, non solo più larga) e il
testo entra su una riga. Il bottone passa da **30 a 36px di altezza** esattamente al salto
768: non è un cambio di `line-height` (resta 30px dichiarato in CSS a tutte le bande) ma
l'effetto della trappola già nota — **uno `<span>` inline (l'icona 24×24) alza la line box più
del proprio font quando è affiancato a testo reale**: a 414 il testo è `hidden-xs` (rimosso dal
DOM-flow), il bottone contiene solo l'icona e la riga resta 30; da 768 il testo torna visibile
e la riga sale a 36.

#### Riga IBAN + bottoni Condividi/Copia, e riga Intestatario

| nodo | Bootstrap | 414 | 768 | 1024 | 1334 |
|---|---|---|---|---|---|
| wrapper 10/12 | `col-xs-12 col-sm-10` | w382 (**full**, no col-sm-10 a xs... **attenzione**: a xs `col-xs-12` è comunque piena, ma da sm il wrapper occupa solo **10/12**, lasciando 2/12 non usati a destra) | w593.33 (10/12 di 712) | w508.88 | w620 |
| colonna IBAN | `col-xs-12 col-sm-7 col-lg-7` | w382 (**stack**, sopra ai bottoni) | w346.09 (**7/12, affiancata a Intestatario**) | w296.84 | w361.66 |
| colonna Condividi/Copia | `col-xs-12` (nessun modificatore sm/lg — **resta sempre 12/12 dentro la colonna IBAN**) | w382 (sotto IBAN) | w346.09 (sotto IBAN, dentro la stessa colonna 7/12) | w296.84 | w361.66 |
| colonna Intestatario | `col-xs-12 col-sm-5 col-lg-5` | w382 (**stack**, sotto Condividi/Copia) | w247.22 (**5/12, a fianco della colonna IBAN**) | w212.03 | w258.33 |

Reflow a **soglia 768**: a xs le tre unità (IBAN, bottoni, Intestatario) sono impilate in
un'unica colonna piena; da sm, IBAN+bottoni (7/12) e Intestatario (5/12) si affiancano.

I bottoni Condividi/Copia: **h30 a xs → h36 da sm** (stessa trappola dello span-icona+testo
del bottone precedente: qui il testo NON è mai `hidden-xs` — sempre presente — ma il salto
30→36 avviene comunque a 768, quindi la causa non è la presenza/assenza del testo ma un'altra
proprietà di banda; da verificare col cancello visivo se serve, qui riportato come dato).
`.btn-container.mt-n3.mt-sm-n4.mb-3`: margine top **-16 (mt-n3) a xs, poi -24 (mt-sm-n4) da
sm**, margine bottom **16 (mb-3)** costante.

Il `form-group` (IBAN, Intestatario) misura **h76 a tutte le bande** (label 14/24 + margin-
bottom 4 + valore 16/24 + `padding-bottom:24` del `.form-group`), **costante** — nessuna
responsività nel campo in sé, solo nella sua larghezza/colonna.

#### Riga Saldo disponibile / Saldo contabile

| nodo | Bootstrap | 414 | 768 | 1024 | 1334 |
|---|---|---|---|---|---|
| colonna Saldo disponibile | `col-xs-9 col-sm-7 col-lg-7` | w286.5 (**9/12**, IMPILATA sopra Saldo contabile) | w346.09 (7/12, affiancata) | w296.84 | w361.66 |
| colonna Saldo contabile | `col-xs-9 col-sm-5 col-lg-5` | w286.5 (**9/12**, sotto Saldo disp.) | w247.22 (5/12, affiancata) | w212.03 | w258.33 |

⚠ A xs le due colonne usano `col-xs-9` (non `col-xs-12`!): **9+9=18 > 12**, quindi Bootstrap le
impila comunque, ma ciascuna occupa solo **75% della larghezza** (286.5 di 382), lasciando
**96px vuoti a destra di ognuna** — un'asimmetria voluta del kit (o un refuso; da segnalare,
non da "correggere" senza kit di riferimento diverso). Da sm, `col-sm-7`/`col-sm-5` sommano 12
e si affiancano esattamente come IBAN/Intestatario.

`form-group` qui misura **h80** (vs 76 delle altre): il valore ha classe `fs-large fw-bold`
(20/28 invece di 16/24), quindi la riga valore è 4px più alta (28 vs 24), e il totale
sale di 4.

### Card pagamento (Carta di debito / Carta di credito) — struttura interna

| nodo | classi | 414 | 768 | 1024 | 1334 |
|---|---|---|---|---|---|
| card | `box-rack flex flex-row box-cyan mb-3 py-3 py-sm-4 gap-3` | h80 p**16**/16/16/16 | h96 p**24**/16/24/16 | h96 p24/16/24/16 | h96 p24/16/24/16 |
| icona pagamento | `.box-wrap.icon.icon-48` | 48×48 (icon-48), `<img>` interno **48×32** (aspect asset) | idem | idem | idem |
| testo (card 1, 2 righe) | `.box-body` | h48 (24+24) | h48 | h48 | h48 |
| testo (card 2, 1 riga) | `.box-body` | h24 | — (stessa forma) | — | — |
| link freccia | `.btn.btn-xs.btn-default.btn-link.m-0.stretched-link` | 28×24 | idem | idem | idem |

Padding top/bottom **16 a xs, 24 da sm** (`.py-3.py-sm-4`, `!important`, costante da sm a lg —
non una banda chiusa: il breakpoint è `min-width:768`, quindi cascata su sm/md/lg tutte
uguali). Padding left/right sempre 16 (dal `.box-rack` base, non toccato dalle utility py-*).
`gap-3` = 16px fra icona e blocco testo/footer (flex `gap`).

L'altezza della card è governata dall'**icona** (48×48, sempre la più alta), non dal testo:
card 1 (2 righe, box-body 48) e card 2 (1 riga, box-body 24) hanno la **stessa altezza card**
(80 xs / 96 sm+) perché `align-items:center` centra verticalmente entrambi i lati sul massimo,
che è sempre l'icona.

### Ancore CSS — blocco 4

| classe | core.css | dichiarazione |
|---|---|---|
| `.box-rack` | `:11148-11155` | `margin-bottom:16px; padding:16px; border-radius:.5rem` |
| `.box-rack.box-bg` | `:11158-11160` | `padding:0` |
| `.box-rack.box-bg .box-wrap` | `:11162-11165` | `padding:24px` — **battuta da `.p-3` `!important`** |
| `.box-rack.box-bg.bg-config-default .box-wrap` | `:11167-11170` | `background-size:200px auto; background-position:bottom 16px right 8px` (decorativo, non layout) |
| `.box-rack.box-pattern-01` | `:11184-11188` | `background-image:bg-pattern-boxrack-01.png; background-size:992px` (decorativo, sull'outer box) |
| `.box-rack .row-fix` | `:11194-11196` | `margin-bottom:-16px` — **costante**, batte la rampa generica di `.row-fix` |
| `.p-3` | `:2170-2172` | `padding:1rem !important` |
| `.py-3` | `:2236-2239` | `padding-top/bottom:1rem !important` |
| `.py-sm-4` (min-width:768) | `:3161-3164` | `padding-top/bottom:1.5rem !important` |
| `.gap-3` | `:1705-1707` | `gap:1rem !important` |
| `.mb-3` | `:1962-1964` | `margin-bottom:1rem !important` |
| `.row-space` | `:7791-7793` (+ override xs `:12709`, sm `:13600`) | rampa **16·16·24·24** |
| `.row-fix` (generica) | `:7777-7781` (+ override xs `:12704`, sm `:13597`) | rampa **-16·-24·-32·-32** — non applicabile qui, vedi sopra |
| `h3,.h3` | `:271-280,309-313` | `font-size:1.25rem(20px); line-height:1.875rem(30px); font-weight:600; margin-top:24px; margin-bottom:8px` |
| `.mt-1` (su `h2.h3.mt-1`) | utility | `margin-top:.25rem(4px) !important` |
| `.form-group` (semplice, NON `-abs`) | `:4809-4813` | `padding-bottom:1.5rem(24px); margin-bottom:0; margin-top:0` |
| `.control-label,.label-like` (base) | `:4820-4825` | `font-weight:400; font-size:.875rem(14px); margin-bottom:.25rem(4px); line-height:1.5rem(24px)` |
| `.form-control-static` (base) | `:4924-4928` | `padding-top:7px; min-height:2.5rem; color:#5d5e61` |
| `.box-summary .form-control-static` (vince, più specifica) | `:5672-5676` | `padding-top:0; padding-bottom:0; min-height:auto; color:#1a1c1e` |
| `.fs-large` | `:418-421` | `font-size:1.25rem(20px) !important; line-height:1.75rem(28px) !important` (non-pop qui: blocco 4 non è `display-pop`) |
| `.fw-bold` | `:396-398` | `font-weight:700 !important` |
| `.btn-xs` | `:9952-9958` circa | `font-size:.875rem; line-height:1.875rem(30px); height:auto` |
| `.btn-xs.btn-default:not(.btn-cta)` | `:9967-9971` | `border-radius:.625rem(10px); padding:2px 0` |
| `.btn + .btn-xs.btn-default:not(.btn-cta)` | `:9974-9976` | `padding:2px 4px` (bottone preceduto da un fratello `.btn`, es. "Copia") |
| `.icon.icon-48` | `:7907-7910` | `width/height:48px` |
| `.box-summary.box-rack` | `:5668-5670` | `padding:24px` — **anch'essa battuta da `.p-3`** sul `box-wrap` interno (nota: qui la regola è sull'outer, ma l'outer ha comunque `padding:0` da `box-bg`, quindi questa riga non produce nulla di visibile — la doppia regola `.box-summary.box-rack` / `.box-rack.box-bg` sullo stesso elemento è pareggiata a favore di `box-bg` per **ordine di sorgente**, essendo entrambe 0,2,0) |
| `.box-summary .form-group` | `:5708-5710` | `margin-top:0` (ridondante col base) |
| `.content-heading` | non presente in questo blocco | — |

### Testi e icone — blocco 4

- `h2.h3.mt-1`: **"Conto BancoPosta 000398268"**.
- Bottone: icona `sprite.svg#016a-visibility-off-m`, testo (visibile da sm) **"Nascondi saldi"**.
- IBAN — label **"IBAN"**, valore **"IT60X0542811101000000123456"**.
- Bottoni: **"Condividi"** (icona `sprite.svg#077a-share-m`), **"Copia"** (icona
  `sprite.svg#042a-panorama-m` — sì, l'icona è letteralmente un "panorama", non un'icona di
  copia: coerenza del kit da verificare/segnalare, non un errore di lettura).
- Intestatario — label **"Intestato a"**, valore **"Pierferdinando Rossi"**.
- Saldo disponibile — label **"Saldo disponibile"**, valore **"24.800,00€"**.
- Saldo contabile — label **"Saldo contabile"**, valore **"24.735,00€"**.
- Card 1: **"Carta di debito"** / **"****0392"**, link icona `sprite.svg#001b-arrow-forward-m`,
  `title="Vai alla pagina di dettaglio del tuo patrimonio"`.
- Card 2: **"Carta di credito"** (nessun secondo rigo), stessa icona/`title` del link.
- Sfondo decorativo box riepilogo: `background-image:url('/assets-da/app/bpol/img/bg-conti@2x.png')`
  inline sul `.box-wrap` (posizionato bottom-right, 200/180px a seconda banda) **+**
  `bg-pattern-boxrack-01.png` sull'outer (`box-pattern-01`, 992/767px a seconda banda) — due
  immagini di sfondo sovrapposte, entrambe puramente decorative, non strutturali.

---

## Fatti che cambiano il modello Figma (sintesi)

1. **Blocco 2 (`#content-filter`) non rifluisce affatto**: stessa altezza (43.27) e stessa
   geometria interna a tutte e 4 le bande; le pillole hanno larghezza *intrinseca costante*
   (253px) e la fila **scorre orizzontalmente** (`overflow-x:auto`), non va a capo — in Figma
   va modellata come riga a `HUG`/scroll, non come `WRAP`.
2. **Blocco 3 (box avviso danger)**: la scatola (padding 24/56/24/56, bordo, raggio, posizione
   icona/chiudi) è **costante a tutte le bande** — tutto il delta di altezza (218→122→122→98)
   viene dal wrap del testo segnaposto dentro un `<p>` la cui larghezza cresce con la banda.
   Va modellato come testo `AUTO-HEIGHT` in colonna a `FILL`, non con 4 altezze fisse.
3. **Blocco 4, riga delle tre card, ha TRE regimi di layout, non due**: xs = tre card
   impilate; sm = riepilogo pieno + due card pagamento **affiancate**; md-lg = riepilogo a
   8/12 + due card pagamento **impilate nella colonna 4/12** (non tre card impilate). Non
   riproducibile con un solo `WRAP`+`minWidth`: serve un sotto-contenitore verticale dedicato
   alle due card pagamento.
4. **Il `box-wrap` della card riepilogo ha `paddingBottom` effettivo 0, non 16**: il padding
   `p-3` (16px, `!important`) è cancellato esattamente da `.box-rack .row-fix{margin-bottom:
   -16px}` (costante, non responsiva) a **tutte** le bande — non un'approssimazione, un'identità
   aritmetica verificata sulle 4 larghezze (462−446=274−258=282−266=282−266=16, sempre e solo
   il padding-top).
5. **`.p-3`/`.py-3`/`.py-sm-4` (utility `!important`) battono le regole di componente anche
   quando hanno specificità CSS più bassa** — sia sul `box-wrap` (16 invece di 24) sia sulle
   due card pagamento (16→24 da sm). Un modello che seguisse solo la specificità dichiarerebbe
   il valore sbagliato.
6. **Il titolo `h2.h3` della card riepilogo va a 2 righe solo a xs** (colonna `col-xs-10`,
   294px di contenuto, testo che non ci sta), e i tre campi IBAN/Intestatario e Saldo
   disponibile/contabile cambiano ripartizione a **soglia 768** (stack pieno → 7/12+5/12), ma
   Saldo disponibile/contabile usano **`col-xs-9`** (non 12) a xs, lasciando 96px vuoti a
   destra di ciascuna — asimmetria del kit da riprodurre fedelmente, non da "pulire".
7. **L'altezza dei bottoni `.btn-xs` passa da 30 a 36px esattamente alla soglia 768**, in tutti
   e tre i casi presenti nel blocco (Nascondi saldi, Condividi, Copia) — coerente con la
   trappola già nota "uno span inline alza la line box più del proprio font", qui osservata
   tre volte nello stesso blocco.
8. **Le due card pagamento sono alte quanto la loro icona (48px + padding), non quanto il
   testo**: card con 1 riga di testo e card con 2 righe hanno la stessa altezza totale, perché
   `align-items:center` centra sul massimo dei due lati flessibili, e il massimo è sempre
   l'icona.
