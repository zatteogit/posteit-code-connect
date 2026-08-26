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

### Eseguito lo stesso giorno — il blocco chiude a sm·md·lg, resta xs

Censito prima di toccare: lo spec `riga` è usato **solo** da `template=tabella`, e solo su
`a03` e `b03` (16 istanze ciascuna, camminando i 200 frame). Nessuna schermata chiusa è
esposta — e la descrizione del set, che citava anche `a01-elenco`, era **stale**.

Quattro difetti nel set `.building-blocks/advantage-detail-spec/riga`, tutti misurati:

| | prima | kit |
|---|---|---|
| padding | `0/0/8/0` | **`8/4/8/4`** (`py-2 px-1`) |
| altezza | `FIXED 48` | **HUG + `min-height: 46`** (`core.css:8822`) |
| filetto | 1px **`#1a1c1e`** | 1px **`#c6c6c9`** (`.border-xs-bottom`, `core.css:2575`) |
| filetto in layout | `false` | **`true`** — in CSS l'altezza è auto, quindi il bordo si somma |

più il `type=price`, che nel kit **non ha nessun bordo**, e i due frame interni (`Data Info`,
`Price`) con un `paddingBottom: 4` che il kit non ha. Dopo: **46 · 59 · 46**.

Sulle pagine: lo slot `Righe` è **autorato per pagina**, quindi togliere la quarta riga dalla
main non la toglieva dalle otto bande — vanno tolte lì. E la nota è entrata come nodo della
main (`p.fs-extrasmall`, 12/18, `mt-1 mt-sm-2` = 4/8), con `a03` che la sovrascrive
(`fs-small mt-4` → 14/20, padding 24/8).

**Esito**: `b03` **−56 / −4 / +2 / +2**; il blocco `abstract-advantage` di `a03` passa a
**−48 / −4 / −4 / +2**. Cancello: **192 frame su 200 fermi**, e gli 8 mossi sono `a03` e `b03`.

### I due residui, nominati

1. **La cella prezzo è una composizione, non un numero.** Il kit fa `p.price-detail` un
   `display: table-row` con tre `table-cell`: `price-value` **36px/34** (40 a lg),
   `price-supvalue` e `price-currency` 20/26 — altezza **34**, quindi riga **50**. Figma ha un
   **testo solo** (`body/large/bold` 20/28, 24/36 su alcune bande), da cui riga 46 o 52. Vale
   −4 a xs·sm e +2 a md·lg. Il pezzo giusto **esiste già**: è il `price-detail` di
   `.building-blocks/advantage-detail-spec/contenitore`, portato a 34 nel giro `a01` del 13/08.
   *Non l'ho toccato: metterci una interlinea giusta con un corpo sbagliato sarebbe metà
   modello, e mezzo modello coerente rotto costa più del difetto.*
2. **I due bottoni non si impilano a xs.** Il kit li impila con `.block-xs` (`display:block`
   sugli `span`): 8+36+8 + 8+36+8 = **104**, contro i 52 di Figma → −52, l'intero residuo di
   xs. Il secondo bottone **c'era già e stava spento**; acceso, va alla taglia giusta con
   `Size=xs` (36 a xs·sm, 52 da md), e a sm·md·lg il gruppo torna esatto.

> **Il secondo bottone sembrava della famiglia sbagliata, e la misura ha salvato lo swap.**
> `button/text/on-white` accanto a un `button/default/on-light` è un'incoerenza che grida
> «swap»; ma `.btn-default` nel kit rende **fondo trasparente, bordo trasparente, raggio 10 a
> xs** — cioè esattamente `button/text/*`. Il set `button/default/on-light` non ha nemmeno un
> `Type=default`: avrei messo `secondary`, che è un bottone contornato, e il render lo avrebbe
> smentito. *Prima di uno swap «ovvio», campiona la vernice.*

> **`layoutMode` non è sovrascrivibile su un figlio d'istanza, e non lo dice.** Scrivendo
> `row.layoutMode = 'VERTICAL'` la chiamata è passata senza errore e la riga è rimasta
> `HORIZONTAL`: si aggiunge alla lista dei no-op silenziosi con `min-size`,
> `stack-positioning` e `relative-transform`. E l'asse che il componente offre per il caso —
> `button-group/default` `responsive=true` — **non fa niente**: provato e revocato, perché una
> property che dichiara una responsività che non c'è è peggio della sua assenza. Restano due
> strade, tutte e due di tier componente: rendere `responsive=true` davvero verticale, oppure
> una variante `breakpoint` del gruppo.

> **La geometria di un'istanza dentro uno slot resta stantia anche in call pulita.** A sm le
> tre righe dichiaravano `counterAxisSizingMode: AUTO`, `layoutSizingVertical: HUG`,
> `minHeight: 46` e padding 8/8 — e misuravano 48 tutte e tre, cioè il valore di prima. Le ha
> sbloccate il round-trip `AUTO → FIXED → AUTO` **sul solo asse counter**. *Una scatola che
> contraddice i propri campi non è un difetto di modello: è una scatola che nessuno ha
> ricalcolato.*

> **Azzerare il padding di un'istanza non toglie l'override: lo crea.** Volevo che le righe
> tornassero al padding della main e ho scritto `0`: le tre si sono schiacciate tutte sul
> `min-height` (138 invece di 151). Per tornare alla main si scrive **il valore della main**,
> letto da `mainComponent`.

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

---

## Chiusura del 25/08 — Σ 68 → 0

Ripresa la schermata sullo stato corrente, il residuo era ormai solo xs:
Figma **2184 · 1784 · 1982,1875 · 2085**, kit
**2252 · 1784 · 1982,1875 · 2085**. La causa era il gruppo CTA: la variante xs
era ancora `responsive=false, layout=inline`, mentre il kit avvolge entrambi i
bottoni in `span.block-xs`.

La variante xs di `button-group/default` ora usa `responsive=true,
layout=stacked`, conserva entrambe le CTA e misura **128px** inclusi i margini
16/8; la seconda CTA usa `001b-arrow-forward-m` e la label
`Acquista con operatore`. La stessa correzione condivisa porta anche `a03` xs
da 2308 a **2368**, quindi a Δ0 numerico su tutte le bande; `a03` resta però
aperta finché non passa il proprio cancello visivo.

La riga prezzo non è più un testo piatto. È stata ricostruita riusando i tre
nodi canonici di `.building-blocks/advantage-detail-spec/contenitore`:

| parte | xs | sm · md · lg | interlinea |
|---|---:|---:|---:|
| unità `6` | 36 | 40 | 34 |
| decimali `,99` | 20 | 24 | 26 |
| valuta `€` | 20 | 24 | 26 |

Le variabili responsive restano quelle canoniche; la riga conserva altezza
**50px** e le quattro pagine b03 restano esatte. Anche le tre CTA non-xs, che
nel file di esempio mostravano ancora il placeholder `Button`, sono state
impostate a `Acquista con operatore`.

### Cancello finale

- Figma: **2252 · 1784 · 1982,1875 · 2085**.
- Kit DOM: **2252 · 1784 · 1982,1875 · 2085**.
- Delta: **0 · 0 · 0 · 0**, Σ **0**.
- Dump globale: **200/200** frame, 50 pagine, nessuna pagina monca, nessun
  contenuto in sbordo e nessuna geometria stantia.
- Confronto visivo eseguito a 414, 768, 1024 e 1334. Restano solo residui
  dichiarati che non alterano la struttura: l'animazione del kit è viva mentre
  Figma mostra il fotogramma dichiarato, il logo sostenibilità è remoto e il
  back-to-top è runtime. Il text-button del design system usa ancora il token
  action blu dove il kit applica `btn-default`; il Code Connect emette il markup
  neutro del kit e il disallineamento va risolto nel componente, non con un
  override scollegato nella schermata.

`b03` è quindi chiusa sul ciclo per schermata; la prossima attività si sceglie
dalla classifica rigenerata, non da questo report.
