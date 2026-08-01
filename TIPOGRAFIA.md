# La tipografia, per intero

Documento di riferimento della tipografia della libreria **UI Library - Poste.it**
(`h5vaYJomRGgEPKXR1LsfYu`), scritto il 30 luglio 2026 dopo la riorganizzazione dei
token. Serve a non riscoprire da zero un impianto che ha **due assi ortogonali** e un
comportamento che nessun censimento a un asse solo può vedere.

> ⚠ Ogni numero qui è stato **misurato**, non ricordato. Se lo rileggi fra sei mesi,
> ri-censisci prima di agire: questo è un resoconto con una data.

---

## 1. La regola del portatore, che viene prima di tutto

> **La tipografia sta sui text style. I text style legano le variabili. Un nodo non
> lega mai la tipografia per conto proprio.**

Perché conta: **13 style governano ciò che migliaia di legature per nodo governerebbero**,
e riordinare le legature per nodo lascia il sistema fragile esattamente com'era. I 50
text style di questo file legano tutti e cinque i campi (`fontFamily`, `fontSize`,
`fontWeight`, `lineHeight`, `letterSpacing`); due di essi ne legano anche
`paragraphSpacing`.

**Come si riconosce una scavalcata.** Un nodo TEXT riporta il legame **effettivo**:
un nodo che indossa uno style che lega `fontSize` dichiara un legame proprio che *non
ha*. Sul solo Containment un censimento ingenuo ha contato **3890 legature per nodo**;
il confronto fra l'id del nodo e l'id dello style che lo governa ne ha trovate reali
**zero** — 3795 ereditate dallo style e 95 che sembravano proprie ed erano ereditate dal
main del componente. **La stima ingenua sbagliava di circa cento volte.**

Il test esatto: risolvi l'ultimo segmento dell'id del figlio d'istanza
(`I<istanza>;<idNelMain>`) e confronta i due legami. Oppure — più semplice, e ciò che ha
funzionato qui — **ripunta prima gli style**: gli ereditati seguono da soli, e chi resta
legato al vecchio token è per definizione un legame reale.

Le scavalcate reali sopravvissute sono **17 nodi** (6 su Section, 4 su Input, 7 su
Feedback): nodi `Label` dentro istanze senza alcuno style. Vanno vestiti con uno style;
è in backlog.

---

## 2. I due assi, e come si compongono

| Collection | Modi | Cosa governa |
|---|---|---|
| **`Responsive`** | `xs · sm · md · lg` | la larghezza del viewport |
| **`Typography Variant`** | `default · pop` | il registro tipografico «pop» |

Sono **ortogonali**: ogni combinazione esiste, quindi lo spazio dei valori è una
matrice **4 × 2 = 8 celle**. Un censimento che fissa un asse e varia l'altro **non vede
metà del comportamento** — è l'errore che ho commesso e che ha richiesto di rifare il
conteggio.

### Il fatto che spiega tutto: `pop` scatta solo su `lg`

Nel kit, `.display-pop` esiste **solo dentro `@media (min-width: 1200px)`** — 31
occorrenze là dentro, **zero** fuori. Non è una scelta di Figma: è come è scritto il
codice.

E il modello Figma lo riproduce con precisione. Prendi
`Responsive:semantic/typography/heading/size/large`:

| | xs | sm | md | lg |
|---|---|---|---|---|
| **default** | 28 | 28 | 36 | 36 |
| **pop** | 28 | 28 | 36 | **48** |

Il meccanismo: i modi `xs`, `sm` e `md` di quella variabile **aliasano direttamente le
primitive**; **solo il modo `lg` aliasa `Typography Variant`**, che è l'unica collection
con l'asse pop. Ecco perché pop può cambiare il valore soltanto a `lg`.

**Conseguenza pratica:** un token che sembra costante sui quattro breakpoint può variare
in `pop`, e la differenza è invisibile se guardi solo la variante `default`. Undici token
si comportano esattamente così.

---

## 3. Dove vivono i token, e perché

Il criterio è quello generale del file: **una variabile vive nella collection dell'asse
lungo cui varia**, e il prefisso di tier si scrive solo dove la collection non lo dichiara
già.

> **Aggiornamento 30/07 sera (forma A):** `Semantic` contiene ora anche gli **11
> ruoli che variano** — `typography/heading/{size,line-height,letter-spacing}/{medium,large,extralarge}`
> e `typography/body/{size,line-height}/large` — come **alias al gemello di
> `Responsive`**, ognuno con la `$description` che dichiara la variazione (dal
> nome non si vede: è il costo documentato del meccanismo). I 23 legami dei 14
> text style che puntavano ai gemelli sono stati ripuntati sui ruoli: **ogni
> style lega ora `Semantic`** (o `Typography Variant`/`Component` per il tier
> componente), e «heading size medium» si trova sempre in `Semantic`. I gemelli
> in `Responsive` restano come portatori dell'asse. Chiuso così anche il buco
> `body/size/large` segnalato in backlog. Totale tipografici in `Semantic`: 55.

### 3.1 — `Semantic`, 44 token costanti · nome `typography/*` · un modo

Costanti su **tutte e otto le celle**. Stanno qui e non in `Responsive` per una ragione
che si vede a schermo: in `Responsive` ogni nodo che li consuma mostrerebbe la **tendina
dei modi** senza che cambi nulla — una falsa affordance. Prima della migrazione era il
caso di **1081 nodi su 1409 (77%)** sul solo Containment.

Nessun prefisso `semantic/`: la collection dichiara già il tier.

| Gruppo | Token |
|---|---|
| famiglia | `typography/font-family` → Inter |
| corpo, dimensione | `body/size/{extrasmall 12, small 14, medium 16, extralarge 32}` |
| corpo, interlinea | `body/line-height/{extrasmall 18, small 20, medium 24, extralarge 40, compact 22}` |
| corpo, tracking | `body/letter-spacing/{extrasmall 0.6, small 0.3, medium 0, large 0, extralarge 0}` |
| corpo, peso | `body/weight/{extrasmall,small,medium,large}/{regular 400, strong 700}` + `body/weight/extralarge` (400) |
| corpo, paragrafo | `body/paragraph-spacing/{extrasmall…extralarge}` — tutti 8 |
| titoli, dimensione | `heading/size/{extrasmall 16, small 20}` |
| titoli, interlinea | `heading/line-height/{extrasmall 20, small 30}` |
| titoli, tracking | `heading/letter-spacing/{extrasmall 0.17, small 0}` |
| titoli, peso | `heading/weight/{extrasmall 600, small 600, medium 700, large 700, extralarge 400}` |
| pesi sciolti | `weight/{regular 400, semibold 600, bold 700}`, `letter-spacing-none` |

Tutti aliasano una primitiva: la catena **primitiva → semantica → style** è intera, e
tutti e 44 hanno una `$description`.

### Tre scelte di scala, decise il 30/07 e tenute di proposito

Sembrano ridondanze e non lo sono. Se in futuro qualcuno le «pulisce», rileggere qui.

**a) Due namespace paralleli per il peso.** `typography/weight/{regular,semibold,bold}`
risolvono allo stesso valore delle primitive omonime, e convivono con
`body/weight/*` e `heading/weight/*`. **Si tengono** perché sono il peso *sciolto*: lo
usano i componenti che non appartengono a nessuna scala — bottoni, breadcrumb, link,
etichette — dove legare il peso a un «passo medio» sarebbe falso. Sono 31 legami di
style. Il passaggio in più è il punto in cui si potrà cambiare il peso dei componenti
senza toccare la scala tipografica.

**b) Cinque token valgono zero di tracking.** `body/letter-spacing/{medium,large,extralarge}`,
`heading/letter-spacing/small`, `letter-spacing-none` — 35 legami. **Si tengono tutti**:
il valore coincide, il ruolo no. Se il kit darà un tracking a un passo, si cambia solo
quel token; collassati in uno, la stessa modifica sarebbe una migrazione.

**c) `body/line-height/compact` (22) tiene un nome generico**, non `figcaption`. Il kit
usa `1.375rem` in **due punti non parenti**: la didascalia sotto le tabelle (r. 11841) e i
link della colonna del footer (r. 12588). Un nome di componente sarebbe una bugia sul
secondo. Non è un passo della scala — sta fra small (20) e medium (24) e il kit non lo
tratta come passo.

> Gap emerso da (c): in Figma quel token è legato da **un solo** style
> (`component/table/figcaption-bottom`), mentre nel kit i 22px valgono anche per i link
> del footer. Probabile che il footer li abbia come letterale. Da verificare nel **ciclo
> Section**.

### 3.2 — `Responsive`, 11 token · nome `semantic/typography/*` · quattro modi

Variano lungo almeno un asse. Qui il prefisso `semantic/` **resta**, perché la collection
dichiara l'**asse** e non il tier, e nella stessa collection convivono anche
`component/*` e `tech/*`.

> Dal 30/07 sera **nessuno style li lega direttamente**: sono consumati attraverso
> i ruoli-puntatore di `Semantic` (nota in testa a §3). Restano qui come portatori
> della variazione.

| Token | default (xs·sm·md·lg) | pop (xs·sm·md·lg) |
|---|---|---|
| `heading/size/large` | 28·28·36·36 | 28·28·36·**48** |
| `heading/size/extralarge` | 28·28·36·36 | 28·28·36·**48** |
| `heading/size/medium` | 24·24·24·24 | 24·24·24·**28** |
| `heading/line-height/large` | 42·42·44·44 | 42·42·44·**56** |
| `heading/line-height/extralarge` | 42·42·44·44 | 42·42·44·**56** |
| `heading/line-height/medium` | 36·36·36·36 | 36·36·36·**42** |
| `heading/letter-spacing/large` | 0.19·0.19·0.24·0.24 | 0.19·0.19·0.24·**0.30** |
| `heading/letter-spacing/extralarge` | 0.19·0.19·0.24·0.24 | 0.19·0.19·0.24·**0.30** |
| `heading/letter-spacing/medium` | 0.16 ×4 | 0.16·0.16·0.16·**0.19** |
| `body/size/large` | 20·20·20·20 | 20·20·20·**24** |
| `body/line-height/large` | 28·28·28·28 | 28·28·28·**36** |

Solo **due famiglie** variano già in `default`, e sono l'h1: `heading/{size,line-height,letter-spacing}/{large,extralarge}`. Le altre cinque righe variano **solo in pop, e solo a lg**.

### 3.3 — `Typography Variant`, 24 token · due modi

È il portatore dell'asse pop, consumato **attraverso** `Responsive` (23 alias entranti).
Contiene sia token semantici sia di componente, quindi qui i prefissi di tier **restano**.

**Rinominati il 30/07 in `variant/*`** (11 token): prima si chiamavano
`semantic/typography/heading/size/large` — **esattamente** come i loro omonimi in
`Responsive`. Strutturalmente serve che esistano entrambi (quello di `Responsive` aliasa
questo, ma solo nel modo `lg`); nel picker però erano indistinguibili, e chi legava l'uno
credendo di legare l'altro non aveva modo di accorgersene. Ora: `variant/heading/size/large`.

I 13 di componente usano `component/*/font-size`, non `*/size`: prima le due collection
chiamavano lo stesso concetto in due modi diversi e il picker li metteva in posti diversi.

~~Un orfano noto: `component/list-item/font-size` (16 → 18) non ha alias entranti — in backlog.~~
**Aggiornamento 30/07 sera:** con lo scioglimento di `Component` (forma A,
`HANDOFF.md` §0) i token di componente qui dentro sono consumati **direttamente**
dai portatori: `component/content-heading/*` e `component/list-item/font-size` dai
text style omonimi, senza più l'hop in `Component`. Sono invece rimasti **senza
alcun consumatore** i 4 gemelli `component/{area-heading,panel-card/heading}/*`:
non cancellati perché codificano la variante pop misurata sul kit — in backlog.

---

## 4. Corrispondenza col kit, riga per riga

Il kit è `kit_posteit_current/assets-da/core/css/core.css`. Ogni riga è stata verificata
sul codice, non dedotta.

| Regola del kit | Dove | Figma |
|---|---|---|
| `html, body { font-size: 16px }` | r. 133 | `typography/body/size/medium` = 16 |
| `body { font-family: "Inter"; font-weight: 400 }` | r. 138–142 | `font-family/default`, `weight/regular` |
| h1 `1.75rem/2.625rem/0.19px` | r. 292–299 | `heading/size/large` a xs/sm = 28 |
| h1 → `2.25rem/2.75rem/0.24px` a `min-width:992` **e** `min-width:1200` | r. 552–582 | `heading/size/large` a md/lg = 36 |
| h2 `1.5rem/2.25rem/0.16px` | r. 301–307 | `heading/size/medium` = 24 |
| h3 `1.25rem/1.875rem` · h4 `1.25rem/1.75rem` | r. 309–322 | `heading/size/small` = 20 |
| h5 `1rem/1.25rem/0.17px` · h6 `0.875rem/1.25rem` | r. 324–337 | `heading/size/extrasmall` = 16 |
| **h2–h6 non hanno alcuna ridichiarazione responsive** | tutto il file | quei token sono costanti ✓ |
| `.fs-medium 1rem/1.5rem` · `.fs-large 1.25rem/1.75rem` | r. 413–421 | `body/size/{medium,large}` |
| `.display-pop h1 3rem/3.5rem/0.32px` | r. 14383, dentro `min-width:1200` | non ancora modellato — vedi §6 |
| `.display-pop h2 → 1.75rem` | dentro `min-width:1200` | `heading/size/medium` pop a lg = 28 ✓ |
| `.display-pop .fs-large → 1.5rem/2.25rem` | dentro `min-width:1200` | `body/size/large` pop a lg = 24, interlinea 36 ✓ |
| `.table > … > th, td { line-height: 1.5rem }`, nient'altro | r. 11860–11870 | le celle **ereditano** da body: nessuno style dedicato |
| `caption { font-weight: 600 }` | r. 11805–11809 | `component/table/caption` |
| `.figcaption.caption-bottom { font-weight:400; line-height:1.375rem }` | r. 11838–11842 | `component/table/figcaption-bottom` 16/22 ✓ |

**Un solo font in tutto il kit: Inter.** I pesi registrati in `@font-face` vanno da 100 a
900; quelli usati nella scala sono **400, 600, 700**.

---

## 5. I 50 text style

Tre famiglie: `heading/` 6, `body/` 9, `component/` 35. Ognuno lega tutti e cinque i campi.

**I 14 che cambiano con `pop`** (e quindi, per §2, solo a `lg`):

| Style | dimensione | interlinea |
|---|---|---|
| `heading/extralarge` · `heading/large` | 36 → 48 | 44 → 56 |
| `heading/medium` | 24 → 28 | 36 → 42 |
| `body/large/regular` · `body/large/strong` | 20 → 24 | 28 → 36 |
| `component/abstract/subtitle` | 20 → 24 | 30 → 36 |
| `component/content-heading/medium` | 24 → 28 | 36 → 42 |
| `component/data/title-md` | 24 → 28 | 36 → 42 |
| `component/accordion/heading-checked` | 24 → 28 | 36 → 42 |
| `component/pricing/offer-value` | 24 → 28 | 30 |
| `component/pricing/price-detail-cent` | 24 → 28 | 26 |
| `component/link/lg` · `component/link/lg-hover` | 20 → 24 | 30 |
| `component/abstract/hero-heading` | *legame rotto* | 36 → 42 |

Gli altri 36 sono costanti su tutte e otto le celle.

**I più consumati**, per dare la scala: `heading/large` 700 istanze, `heading/small` 689,
`heading/medium` 636, `body/extrasmall/regular` 534, `body/medium/regular` 1560.

**Zero style legano una primitiva direttamente** (nessun salto di tier) e **zero style
sono senza legami**.

---

## 6. Difetti noti

1. **`component/abstract/hero-heading`: 2 binding sospesi** (`fontSize`, `letterSpacing`)
   verso id non risolvibili, con **27 consumatori**. La resa attuale è 28 / 36 / 0.19 e non
   cambia, ma nessun token la governa. Non è riparabile per uguaglianza di valore: nessun
   token vivo risolve a 28 **in tutte le celle** avendo il ruolo giusto — gli unici
   candidati esatti sono primitive, e legarle sarebbe un salto di tier travestito da
   riparazione. Serve la regola del kit per l'hero. **Ciclo Section.**
2. ~~**`.display-pop h1` non è modellato.**~~ **Chiuso il 01/08 — la voce era sbagliata.**
   Il terzo passo c'era: `heading/large` porta la scala dell'`h1` (28/42/0,19 a xs·sm →
   36/44/0,24 da md → **48/56/0,32** in pop a lg) ed era giusta su quattro celle su cinque.
   Il difetto erano **0,02px**: a `lg/pop` il letter-spacing valeva 0,30. Ripuntato l'**alias**
   `variant/heading/letter-spacing/large` @pop sulla primitiva 0,32 che esisteva già — **non**
   il valore, perché 0,30 è anche `typography/body/letter-spacing/small`, dove è corretto.
   Matrice 4×2 riletta in call separata: zero differenze. Resta aperto invece
   **`heading/extralarge`**, la cui scala non corrisponde a nessuna regola del kit.
3. **17 nodi `Label` legano la tipografia per nodo** invece di indossare uno style.
4. ~~**`component/list-item/size` in `Typography Variant` è orfano.**~~ Risolto il
   30/07 sera: lo lega direttamente il text style `component/list/list-item`.
5. **Refuso in un token vivo:** l'effect style `elevation/responsive` consuma
   `semantic/elevation/resposive/*` — manca la `n`.

---

## 7. Come è stata fatta la migrazione, e come si riverifica

Il 30/07 i 44 token costanti sono passati da `Responsive` a `Semantic`.

**Il cancello di accettazione era la matrice completa**, non il valore risolto: per tutti
e 55 i token e per tutti e 50 gli style, le **otto celle** `4 breakpoint × 2 varianti`
prima e dopo. La baseline è **timbrata nel documento** — page Foundations,
`sharedPluginData("typoMigration", "tokenMatrix")` e `"styleMatrix"` — così la verifica
non dipende da numeri ricopiati a mano.

Esito: **zero differenze** su 55 token e 50 style.

Ordine delle operazioni, che è la parte riusabile:

1. baseline della matrice, timbrata;
2. creare i nuovi token, **conservando l'alias alla primitiva**;
3. **ripuntare prima i text style** (212 legami su 50 style) — gli ereditati seguono da soli;
4. ripuntare gli alias fra variabili (4);
5. ripuntare i legami **reali** dei nodi, page per page, **a passate successive**:
   scrivere su un figlio d'istanza invalida gli id dei fratelli, quindi si ricammina
   l'albero a ogni giro e si scrive **un solo binding per sottoalbero d'istanza per
   passata**. Backup ha richiesto 227 rebind in 5 passate; con un ciclo su un array
   raccolto in anticipo la chiamata muore a metà;
6. cancellare i vecchi **solo dopo** aver verificato che nessuno style, nessuna variabile
   e nessun nodo li referenzi più;
7. ricalcolare la matrice e confrontarla con il timbro.

⚠ **Una trappola in cui sono caduto due volte in questa migrazione:** usare **sentinelle
diverse** fra baseline e verifica (`"NONLOCAL/<id>"` contro `"MANCANTE"` per la stessa
condizione) produce differenze inventate. Se un cancello segnala una differenza, prima di
credere al file **controlla che i due lati misurino la stessa cosa**.
