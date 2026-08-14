# Schermata `b03` — e la famiglia Concept B, che era una sola diagnosi (14/08)

Scelta da `tools/gate/classifica.py` come prima aperta dopo `assistenza-home`: Σ **218**,
delta **+163 / +5 / −19 / −31**. HANDOFF avvertiva che «il +163 di `b03` a xs e il +124 di
`a04`/`a06` hanno la stessa forma» e suggeriva di scomporre una volta sola il blocco xs
comune. Il suggerimento era giusto sul metodo e **sbagliato sul perimetro**: la forma comune
non è delle concept, è delle **cinque Concept B**, e non riguarda il blocco xs ma il blocco
`#content-main` a tutte e quattro le bande.

**Esito: le cinque pagine da Σ 1340 a Σ 260** (b01 258→60, b02 338→104, b03 218→58,
b04 282→**16**, b05 244→**22**), con **180 frame su 200 fermi** e i 20 mossi che sono
esattamente le Concept B.

---

## 1. La scomposizione, e perché il totale non bastava

Testata e piede combaciano, quindi tutto il delta sta in `main`. Blocco per blocco
(kit dal DOM, protocollo `--fermo`; Figma dai 4 frame di pagina):

| blocco (margine incluso) | xs | sm | md | lg |
|---|---|---|---|---|
| `hero/intro` (`#content-abstract`) | −39 | −23 | −23 | −23 |
| `content-main` | **+202** | +28 | +4 | −8 |
| `.content` finale | 0 | 0 | 0 | 0 |

E dentro i due blocchi, **cinque cause che chiudono l'aritmetica a tutte e quattro le bande
insieme** — che è l'unico modo di sapere di averle nominate tutte:

| causa | xs | sm | md | lg |
|---|---|---|---|---|
| A. chrome `multiwrap-pattern` che il kit non dà a Concept B | +78 | +78 | +78 | +78 |
| B. `h2` del titolo: 42 fisso, e manca il `margin-bottom` 8 | −2 | −2 | −2 | −8 |
| C. pillola dell'offerta | +126 | −48 | −72 | −78 |
| D. `margin-bottom` dell'hero non modellato | −8 | −32 | −32 | −32 |
| E. `abstract-advantage` (**aperta**) | −31 | +9 | +9 | +9 |

> **Un delta di blocco è la somma di difetti che si annullano.** Il `+4` di `content-main`
> a md sembrava quasi chiuso: sono **+78 −2 −72**. Correggerne uno solo avrebbe fatto
> peggiorare il numero e sembrare un errore.

---

## 2. La causa A: le Concept B portavano il vestito delle Concept A

`#content-main` di `a01` è `.content-multiwrap.content-multiwrap-pattern.pattern-01`; quello
di `b03` è `.content-multiwrap` e basta. Il CSS (`core.css:8144-8156`) dice cosa aggiunge il
modificatore, e sono **78px esatti**:

| | dove | quanto |
|---|---|---|
| `padding: 1px 0` sul blocco | `:8144` | +2 |
| `margin-top: 28` sul primo wrap | `:8148` | +28 |
| `padding-top: 16` sul primo wrap | `:8148` | +16 |
| `margin-bottom: 32` sull'ultimo wrap | `:8153` | +32 |

**Il censimento è l'invariante, e va fatto sui due lati.** Kit: assemblate le 50 pagine con
`tools/ssi_inline.py` e cercata la classe → **10 pagine** la portano (`home` con `pattern-02`,
`scheda-default` ×2, `a01`–`a06`, `myposte-index`, `bacheca-messaggio`). Figma: censiti i 200
frame per «istanza di `layout/content` con `paddingTop === 1` o wrap a 28/32» → **14 pagine**.
La differenza sono le cinque `b0N`, su tutte e quattro le bande: **20 frame**.

> **I quattro token del chrome erano giusti.** `component/main/multiwrap/{padding-y,
> first-margin-top, last-margin-bottom, padding-bottom}` esistono, hanno l'ancora scritta in
> descrizione e i valori del kit. Il difetto non era nel token né nel valore: era **chi lo
> consuma**. Nessun censimento sui letterali, sulle geometrie o sui valori poteva trovarlo —
> il legame c'era, era ben fatto, ed era sulla pagina sbagliata.

Sulle 20 istanze: `paddingTop` sciolto a 0, `paddingBottom` **ri-legato** a
`component/main/section/margin-bottom` (16·24·32·32, cioè quello che il main
`layout/content` già porta), padding dello slot `Wrap` a 0/0, `paddingTop` del primo wrap a 0.

### Il difetto gemello che nessuna altezza vede

I due `.content-wrap` di Concept B sono `bg-white`, non `bg-cyan`. E **`.bg-white` non
dipinge bianco: rende `rgba(0,0,0,0)`** — trasparente, col `#FDFDFD` della pagina che passa.
Figma li dipingeva `color/display/surface/light` (#f2f8ff), cioè l'azzurrino delle Concept A,
su 40 nodi. Tolto il fill.

---

## 3. La causa B: `.content-heading` vestiva `heading/large`

Il kit, misurato su `b03` e `a01` alle quattro bande, dà **lo stesso identico h2** sulle due
famiglie: `text-left text-sm-center` → **`left` a xs e `center` da sm**; **24/36** a
xs·sm·md e **28/42** a lg; `margin-bottom: 8`. La regola `.content-multiwrap-pattern
.content-heading { text-align: center }` **perde** contro l'utility `.text-left` a xs.

In Figma b01–b05 avevano `heading/large` (28/42 a **tutte** le bande) e `CENTER` ovunque, e
il margine non c'era. `a01` a xs aveva già `heading/medium` + `LEFT`: **incoerenza fra
fratelli**, e vince chi ha ragione contro il kit.

`heading/medium` risolve **da sé** la rampa (24/36, e a lg alias verso `Typography Variant`
in modo `pop` → 28/42) — fatto già scritto in `CLAUDE.md` dal giro di `assistenza-home`, qui
solo riusato. Il `margin-bottom: 8` è andato sul `container` del wrap come `paddingBottom`,
legato allo **stesso portatore che usa `a01`** (`VariableID:12603:30691`): nessun numero nuovo.

Dopo: titolo **44 · 44 · 44 · 50**, il kit al pixel.

> Residuo aperto, non toccato: `a01` a lg veste ancora `heading/large`. Rende 28/42, cioè
> giusto, ma con il portatore sbagliato — e `a01` è a Σ0, quindi nessuna misura di altezza
> lo dirà mai. Da chiudere insieme alle altre cinque Concept A.

---

## 4. La causa C: una larghezza sbagliata, e i due segni che la tradiscono

`content-main` dopo A e B: **+126 / −48 / −72 / −78**. Un difetto che a xs allunga di 126 e a
lg accorcia di 78 non è un valore sbagliato: è **una larghezza sbagliata**, perché è la
larghezza a decidere quante righe fa il testo.

E infatti la `main-pills` dell'offerta era `FIXED` a **336 · 744 · 964 · 1164** dentro colonne
da **390 · 596 · 779,33 · 946**. Quei quattro numeri non sono casuali: sono le larghezze del
**`.container` di pagina**. La pillola era stata dimensionata come se fosse il contenitore
invece della colonna.

Nessun legame da sciogliere (era un letterale), nessun numero da inventare: `FILL` nella
propria colonna. Dopo, la pillola misura **658 · 514 · 466 · 488** — il kit al pixel, su
tutte e cinque le pagine.

> **Che le righe di testo tornino da sole è la prova più forte che la larghezza è giusta.**
> Un'altezza si può azzeccare con il numero sbagliato; il punto in cui un paragrafo va a capo
> no.

---

## 5. La causa D: un margine che non può stare dove stanno gli altri

Le cinque Concept B scrivono `mb-2 mb-sm-5` su `#content-abstract` → `margin-bottom`
**8 · 32 · 32 · 32** (`core.css:1958` = 0,5rem, `:2949` = 2rem). In Figma non c'era.

Il file ha già la convenzione (`component/main/utility/margin-bottom-4-sm-5`,
`…-5-md-6`), che porta il margine come **`paddingBottom` del blocco stesso**. **Qui non si
può**: il blocco che emette questo margine **dipinge** (`bg-color-custom-0N`, `mode-dark`),
e un padding cadrebbe *dentro* la vernice, allungando il fondo colorato di 32px. Il margine
va **fuori** dalla scatola dipinta, quindi lo porta il blocco successivo — `content-main`,
che non dipinge — come `paddingTop`.

Creata `component/main/utility/margin-bottom-2-sm-5` (8·32·32·32) con la ragione scritta
nella descrizione, e una **guardia nello script** che si rifiuta se il nodo ricevente ha un
fill.

---

## 6. Cosa resta: `abstract-advantage`, template `tabella` (causa E)

Residuo di `b03`: **−31 / +9 / +9 / +9**, tutto dentro `.abstract-advantage`.
Kit **339 · 291 · 307 · 307**; Figma **308 · ? · ? · 316**.

Misure kit già fatte, da non ri-derivare (`padding-top: 16` dall'utility `pt-3`, poi la `.row`):

| banda | spec 1 | spec 2 | spec 3 | nota | bottone | riga |
|---|---|---|---|---|---|---|
| xs 414 | 46 | 59 | 50 | 36 (`p` m 4/8) | 104 (m 16/8) | **323** |
| sm 768 | 46 | 59 | 50 | 52 (`p` 36 + m 8/8) | 68 (btn 52 + m 16/0) | **275** |
| md · lg | 46 | 59 | 50 | 52 | 84 (btn 68 + m 16/0) | **291** |

> **A xs le colonne non galleggiano, e questo cambia chi possiede i margini.** `.col-sm-12`
> è floated da sm (BFC → i margini dei figli restano dentro: la cella della nota misura 52) e
> a xs è un blocco normale (i margini escano e collassano: la cella misura 36 e i 4/16/8
> vivono nella riga). Il totale torna solo tenendone conto — e il `margin-bottom` finale
> conta perché `.row` ha il clearfix di Bootstrap.

Figma dà invece **quattro righe da 48** (`type=1-row`, `2-row`, `price`, `1-row`) con `gap 8`
e `padY 0/8` — cioè **16 fra una riga e l'altra, dove il kit ne ha 0** — più un
`btn-container`: la nota `p.fs-extrasmall` è modellata come se fosse una quarta riga di
specifica, e le tre righe vere sono tutte alte uguale dove il kit le dà **46 / 59 / 50**.

### Le tre righe, misurate dentro (e sono invarianti alle quattro bande)

`.advantage-detail-spec` porta `px-1 py-2` → padding **8/4/8/4**, e dentro un
`.flex.justify-content-between`:

| tipo | contenuto del flex | flex | spec |
|---|---|---|---|
| `1-row` | due `.abstract-advantage-list-item`, una riga da 24 ciascuno | 24 | **46** |
| `2-row` | a destra `span.block` 24 + `span.fs-extrasmall.block` **18** (12/18) | 42 | **59** |
| `price` | a destra un `.clearfix` con due `inline-block pull-left` (il secondo alto 34, `me-3` = 16 di margine sul primo) | 34 | **50** |

> Il **corpo** dei `.abstract-advantage-list-item` cambia col breakpoint (16 a xs, **20** da
> lg) ma l'**interlinea resta 24**: le scatole non si muovono. È il caso opposto a quello di
> `.list-check` del giro `a01`, dove un corpo sbagliato costava righe — qui non costa niente,
> e per questo il difetto delle tre righe è **identico alle quattro bande**.

### Il bersaglio, banda per banda

| banda | `Righe` (3 spec + nota) | `btn-container` | riga | + `pt-3` |
|---|---|---|---|---|
| xs | 155 + 4 + 36 = **195** | 16 + 104 + 8 = **128** | 323 | **339** |
| sm | 155 + 52 = **207** | 16 + 52 = **68** | 275 | **291** |
| md · lg | 155 + 52 = **207** | 16 + 68 = **84** | 291 | **307** |

Oggi Figma dà `Righe` **216** a tutte le bande e `btn-container` **76** a xs / **84** da sm:
a md e lg **il bottone è già giusto**, e tutto il residuo è nelle righe.

È lavoro di **tier componente** (`.building-blocks/abstract-advantage`, `template=tabella` ×
`breakpoint`) e tocca anche **`a03`**, che usa lo stesso template: va fatto misurando le due
pagine insieme, perché una correzione sul componente le muove tutte e due.

---

## Cancello

- **200 altezze**: 180 ferme, 20 mosse, e le 20 sono esattamente le Concept B. Le **quindici
  schermate chiuse non si sono mosse di un pixel.**
- Il delta per banda è **identico sulle cinque pagine** (−194 / +4 / +28 / +40): `content-main`
  è lo stesso blocco su tutte, quindi la stessa correzione **deve** dare lo stesso numero, e
  lo dà. È una verifica gratuita che nessuna delle cinque ha preso una correzione a metà.
- Pillola **658 · 514 · 466 · 488** e titolo **44 · 44 · 44 · 50** contro il kit: delta 0,
  su tutte e cinque.
- **Non chiusa**: manca il passo 4-5 (cancello visivo), che ha senso solo dopo la causa E.
