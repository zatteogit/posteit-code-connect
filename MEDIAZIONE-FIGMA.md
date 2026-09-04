# Mediazione fra la libreria Figma e il kit HTML

Documento di lavoro per la fase di intervento su **UI Library - Poste.it**
(`h5vaYJomRGgEPKXR1LsfYu`). Rilegge `DIVERGENZE-FIGMA.md` alla luce di una cosa che quel
documento non aveva guardato: **la libreria Figma ha un impianto a token che il kit HTML
non ha**.

## Perché serviva rileggerlo

`DIVERGENZE-FIGMA.md` è nato da un lavoro di traduzione: 274 template Code Connect che
portano i componenti Figma sul markup del kit. Guardare Figma *dal codice* è stato utile —
ha trovato errori veri — ma ha imposto un assunto implicito: **dove i due divergono, è
Figma a sbagliare**. La Parte A si intitola infatti "Da correggere in Figma".

Quell'assunto non regge. Il codice è la sorgente e non si tocca, ma **non è la misura di
tutto**: la libreria Figma porta esigenze d'uso che nel kit non esistono e non possono
esistere, perché sono esigenze di uno strumento di progetto, non di un runtime. Trattarle
come difetti significa smontare la parte della libreria che funziona meglio.

Questo documento tiene ferme le due sorgenti e media. Dove la divergenza è un errore, resta
un errore. Dove è il modo in cui Figma esprime una cosa che il CSS esprime altrimenti,
smette di essere una voce da correggere e diventa **un contratto da documentare**.

---

## L'impianto a token, che il documento precedente non aveva visto

La libreria ha sei collection di variabili e tredici modi:

| Collection | Variabili | Modi | Cosa porta |
|---|---|---|---|
| **Primitives** | 131 | `Mode 1` | valori grezzi |
| **Theme** | 146 | **`light` soltanto** | 144 semantiche di colore (`semantic/color/…`) |
| **Breakpoint** | 234 | `xs` `sm` `md` `lg` | tipografia, griglia, elevazioni e misure per componente |
| **Personas** | 399 | `Anna` `Salvatore` | **contenuto**: nomi, carte, preferiti — variabili STRING |
| **Typography Variant** | 24 | `default` `pop` | alternative tipografiche |
| **Utility** | 8 | `Mode 1` | fra cui `meta/document-version` |

Da qui discendono tre letture che ribaltano altrettante voci della Parte A.

### 1. I quattro bottoni non sono un duplicato: sono un modo mancante

`button/default/on-light` e `button/default/on-dark`, stessa variante
`Size=default, Type=secondary, State=enabled`:

| | label legata a | risolve |
|---|---|---|
| `on-light` | `semantic/color/interaction/default/label/enabled` | blu `0,71,187` |
| `on-dark` | `semantic/color/interaction/default/label/inverted` | bianco |

Non differiscono per struttura. Differiscono per **quale variabile semantica è legata a
mano**, perché la collection `Theme` ha **un solo modo, `light`**. Senza un modo `dark`,
l'unico modo di mostrare un bottone su fondo scuro è duplicare il componente e ricablare le
variabili.

Il kit fa la stessa cosa in modo nativo: `.mode-light` / `.mode-dark` stanno **sulla
sezione**, mai sul bottone (`_base-element.scss` 2684-2760). Le due strade coincidono. La
correzione non è "unificare quattro componenti" come atto di pulizia: è **aggiungere il
modo `dark` a `Theme`**, rilegare, e allora i quattro collassano da soli — e collassano
*nello stesso posto* in cui il CSS mette la scelta.

Costo aggiuntivo, oggi invisibile: `on-light` e `on-dark` hanno **id di property diversi**
per le stesse property (`Has Icon#9214:0` contro `Has Icon#143:277`). Chi scambia un
bottone con l'altro perde tutti gli override.

### 2. Le varianti `breakpoint` non sono rumore nel nome: sono il meccanismo

`DIVERGENZE-FIGMA.md` A8 metteva il breakpoint fra i "nomi che dicono *dove* si usa il
componente, non *com'è fatto*". **È sbagliato, e va corretto.**

Ogni variante di `Card/bg/default` fissa `explicitVariableModes` sulla collection
Breakpoint:

```
breakpoint=lg  → Breakpoint: lg     (1135px)
breakpoint=md  → Breakpoint: md      (940px)
breakpoint=sm  → Breakpoint: sm      (720px)
breakpoint=xs  → Breakpoint: xs      (719px)
```

La variante **è** il modo con cui il token responsive entra nel componente: l'equivalente
esatto della media query, espresso con l'unico meccanismo che Figma ha. Toglierla
significherebbe togliere il responsive dalla libreria.

Resta però un problema vero, che nessuno aveva visto: `lg-col-8` e `md-col-8` fissano lo
**stesso** modo di `lg` e `md` (616px contro 1135px, 458px contro 940px). La property
`breakpoint` sta quindi confondendo **due assi diversi** — il viewport, che pilota i token,
e lo span di colonna, che è un fatto di griglia. Vanno separati: `breakpoint` per il modo,
una seconda property (`span`, o `columns`) per la larghezza.

### 3. I testi non sono "cablati": alcuni sono già legati a un token di contenuto

A3.2 elencava ventotto componenti "senza **nessuna** property di testo, quindi non
utilizzabili così come sono". Ma `abstract/my-poste` lega davvero:

| layer | variabile |
|---|---|
| `Name` | `personal/name-first` |
| `Consultant Name` | `personal/name-full` |

Le Personas sono 399 variabili STRING su due modi (`Anna`, `Salvatore`): cambiando modo
cambia la persona rappresentata in tutta la libreria. È un impianto di **contenuto
tokenizzato** che il kit non ha e non può avere, ed è più avanzato di una property TEXT.

Quindi la voce va spaccata in tre, non trattata come una:

- **contenuto di persona** (nomi, conti, carte) → si lega alle Personas, che esistono già;
- **contenuto di prodotto** (titoli, testi commerciali) → serve la property TEXT;
- **contenuto contrattuale** → è urgente, vedi sotto.

---

## Il difetto che solo la lettura a token poteva trovare

**Undici componenti della page Section si disegnavano in desktop con le misure del
mobile.** Nessuno poteva accorgersene guardando il markup, perché il codice non c'entra:
il difetto vive interamente nel livello token.

Ogni variante `breakpoint=lg` di quegli undici componenti fissava il modo `4551:0` della
collection Breakpoint. Quel modo **non esiste**: i modi sono `xs=218:1`, `sm=360:1`,
`md=360:2`, `lg=360:3`. Un riferimento pendente non dà errore in Figma — ricade
silenziosamente sul primo modo della collection, che è `xs`.

Prova, con la variabile `component/feedback/message/max-width` che vale 607 in `xs`, 397 in
`sm`, 615 in `md` e 620 in `lg`:

| Variante | Modo fissato | Risolveva |
|---|---|---|
| `breakpoint=lg` | `4551:0`, inesistente | **607 — il valore di `xs`** |
| `breakpoint=md` | `360:2` | 615 ✓ |
| `breakpoint=sm` | `360:1` | 397 ✓ |
| `breakpoint=xs` | `218:1` | 607 ✓ |

I componenti colpiti sono quelli che aprono le pagine, cioè i più visibili della libreria:

- tutti e quattro gli `hero/scheda-prodotto/*` (`base`, `elenco`, `boxed`, `tabella`)
- `hero-homepage`
- `abstract/default-12col`, `abstract/default-6col`, `abstract/search`,
  `abstract/registrazione-prelogin`, `abstract/logo-PosteID-Prelogin`
- `carousel-services` (la variante `md-lg`)

**Corretto**: tutte e undici ripuntate sul modo `lg` reale, e riverificate — ora risolvono
620. Le altre cinque page (Display, Input, Feedback, Navigation, Action) sono state
scandite e sono pulite.

Una nota sulla dodicesima: `carousel-services` ha la variante chiamata `md-lg`, che per nome
copre due modi mentre Figma ne ammette uno solo. È stata puntata su `lg`, che è
certamente meglio del `xs` su cui ricadeva, ma **quale dei due modi debba coprire è una
domanda aperta**.

Questo è il miglior argomento a favore della riquadratura di tutto il documento: un difetto
di questa portata era invisibile finché si guardava Figma dal markup, perché nel markup non
lascia traccia.

---

## Il criterio

Ogni voce della Parte A riceve uno di tre verdetti:

| | | |
|---|---|---|
| **E** | **errore** | oggettivamente sbagliato: si corregge in Figma |
| **C** | **contratto** | Figma ha ragione: esprime con i suoi mezzi una cosa che il CSS esprime altrimenti. Non si tocca il componente, si documenta il legame verso il codice |
| **D** | **decisione** | serve il team: è progetto, non manutenzione |

---

## Rilettura della Parte A

| Voce | Verdetto | Perché |
|---|---|---|
| **A1** componenti che non producono markup | **C** | Il filetto di `.atom/tab/line`, il `+`/`−` dell'accordion, le frecce e i puntini dei caroselli **vanno disegnati**: senza, chi progetta non vede né può specificare lo stato. Che il CSS e slick li producano da soli non li rende superflui in Figma. Non vanno eliminati: vanno **marcati come non componibili** nella descrizione del componente. Il documento precedente proponeva l'eliminazione come esito preferito — è l'unica cosa da non fare |
| **A2** componenti duplicati | **misto** | I quattro bottoni sono il modo `dark` mancante (**D**, vedi sopra). `codice-OTP`/`text-field/OTP`, `Footer`/`Footer-MiCo`, `popover`/`popover-link`, `box-message/frame`/`head-my-poste`, `mosaic`/`mosaic-stretch`, `table/row`/`row-bordered` sono duplicazioni vere (**E**). `pill-showcase` verticale/estesa è **C**: il browser sceglie con una media query, Figma deve mostrarle entrambe — ma come due varianti di un componente, non due componenti |
| **A3.1** slot al posto di elenchi fissi | **E** | `List/Default` ha già lo slot: il modello esiste dentro la libreria stessa. `tab/tab` con otto BOOLEAN `has tab 3…10` è un aggiramento anteriore agli slot. Priorità a `text-field/OTP`, che oggi produce **HTML non valido** (otto elementi con lo stesso `id`) |
| **A3.2** testi cablati | **misto** | Da spaccare in tre come sopra. **E urgente** dove il testo è informazione contrattuale: il prezzo di `abstract/vol` è `Price Integer` "29" + `Price Decimal` ",99€", cablati, in un'intestazione di flusso d'acquisto. Nota: sono **due** layer per ragioni tipografiche, quindi non basta una property `price` |
| **A3.3** valori numerici resi come enum | **C** | Figma non ha numeri liberi nelle varianti. `progress-bar/step` a cinque valori non è un errore, è il massimo che lo strumento consente. Va documentato il contratto: il codice prende un numero, la libreria ne campiona alcuni |
| **A3.4** altre property mancanti | **E** | `caption-bottom` su `.atom/table/figcaption` è il caso peggiore: `Figure/Table` con `placement=bottom` **rende visibilmente sbagliato** |
| **A4** property sul componente sbagliato | **E** | Qui Figma e CSS concordano: la classe sta sul contenitore, e nemmeno in Figma un genitore può riscrivere il markup di un figlio |
| **A5** property duplicate genitore/figlio | **E** | Con l'avvertenza che Figma non ha inoltro di property: una parte della duplicazione è forzata dallo strumento, e va tolta solo dove uno slot la rende inutile |
| **A6** il valore non scende nel figlio | **E** | Errori veri, stessa causa in entrambe le sorgenti |
| **A7** istanze che puntano all'asset sbagliato | **E** | Oggettivo. Il disallineamento fra la numerazione delle icone social nello sprite e quella in Figma è prerequisito per il footer |
| **A8** nomi | **misto** | Refusi, spazi in coda, nomi automatici, lingua mista: **E**. Numeri di versione: **E**, e con una ragione in più — `Utility/meta/document-version` esiste già come token, quindi il suffisso `-1.10` nel nome duplica a mano una cosa già modellata. **Il breakpoint nel nome è C**, vedi sopra |
| **A9** componenti nella page sbagliata | **D** | |
| **A10** varianti disegnate ma mai implementate | **D** | Riquadratura: "mai implementate" non vuol dire "da eliminare". Con il codice come sorgente intoccabile, una variante che Figma ha e il kit no è quasi sempre **progetto in anticipo sul codice**, cioè backlog del kit — non scarto |
| **A11** combinazioni non realizzabili | **D** | Stessa riquadratura di A10 |
| **A12** dipendenze da librerie esterne | **D** | Il caso `template-Form - VOL` (sei componenti per un accordion che `Accordion/Default` copre con due property) resta il più costoso |
| **A13** legami di accessibilità fra due componenti | **C** | `aria-controls`, `data-menu-pnl`, gli `id` che reggono `aria-labelledby` non sono modellabili in Figma. Vanno documentati come contratto d'integrazione, non inseguiti con property |
| **A14** contenitori non modellati | **E** | `.hero-h-scroll`, `.main-pills-showcase`, `#content-navbar`, `#content-cart`. Il caso del carrello manca in tre punti: **il flusso d'acquisto è modellato a metà** |
| **A15** componenti senza controparte nel kit | **D** | Riquadratura come A10: sono candidati per il kit, non da rimuovere da Figma. Il "rinvia codice" accanto all'OTP è la cosa di cui un campo OTP ha più bisogno |
| **A16** varianti di layout che il kit ha e Figma no | **E** | |

---

## Trovato in questa sessione, non presente nel documento precedente

### Tre component set erano in stato di errore

`componentPropertyDefinitions` sollevava `Component set has existing errors`. **Finché un
set è in errore, Figma non riporta le sue property**: parte della valutazione fatta su
questi tre componenti era quindi al buio.

| Component set | Causa | Stato |
|---|---|---|
| `abstract/vol` | variante **duplicata**: `breakpoint=xs, accordion=open` presente due volte | **riparato** |
| `.building-blocks/tile/content` | `expanded` dichiarata solo sulle due varianti `layout=fixed`, assente su `fluid` e `selectable` | **riparato** |
| `.building-blocks/list/item` | `icon` dichiarata solo sulle 3 varianti `family=icon`, assente sulle altre 11 | **riparato** |

Sono due dei componenti su cui poggiano gli altri: `List/Default` consuma `list/item`,
`Tile/Default` consuma `tile/content`.

**Le property riemerse.** Riparati i set, Figma torna a riportare property che esistevano
e che nessuno poteva leggere:

| Component set | Property riemerse |
|---|---|
| `abstract/vol` | `has breadcrumb`, `has subtitle` |
| `.building-blocks/list/item` | `label`, `meta`, `show-meta` |
| `.building-blocks/tile/content` | `Leading`, `Fields`, `Actions` — tre **slot** |

Dei tre template corrispondenti, due leggevano già le property giuste. Il terzo,
`abstract-vol.figma.ts`, dichiarava in testa "il componente non ha NESSUNA property" e
ignorava tutte e quattro: **era stato scritto al buio, sul set in errore.** Riscritto —
`has breadcrumb` e `has subtitle` ora aprono e chiudono i rispettivi blocchi, `accordion`
emette `collapse in nojs-block` con l'`aria-expanded` corrispondente, e il markup del
prezzo recupera il blocco `.previous-offer` dello sconto che mancava.

Un rilievo che emerge solo ora che il set è leggibile: **`accordion` esiste su tutti e
quattro i breakpoint, `xs` compreso.** Il disegno prevede quindi il dettaglio dell'offerta
aperto anche dove il codice non dà modo di aprirlo, perché il toggle "Mostra dettaglio" è
`visible-md visible-lg`. Non è una divergenza di rendering: è il disegno che dice una cosa
che il codice non permette, proprio nel punto in cui l'utente decide se comprare.

### Tre nomi con spazio in coda, non uno

`DIVERGENZE-FIGMA.md` segnalava `abstract/myposte-bacheca `. Erano tre: anche
`abstract/login ` e `abstract/search `. Tutti e tre corretti.

### Una variante che rompe il Code Connect a runtime

`.atoms/social-icons` aveva la variante `social-media=x`, mentre
`atoms-social-icons.figma.ts` mappa `twitter` — e nello sprite del kit l'id è
`505a-twitter-c`. Un valore non mappato diventa `undefined` a runtime: quella variante non
produceva markup. Rinominata `twitter`.

Sullo stesso componente A7 è **mal riportato**: lo classificava fra le "istanze che puntano
all'asset sbagliato", ma non c'è nessuna istanza da sostituire — le cinque varianti sono
vettori disegnati a mano. Il disallineamento denunciato è però reale e **peggiore** di come
era descritto: nella libreria icone Figma le social **non esistono affatto**, e il range
`501a`-`510a` è occupato due volte con semantiche diverse (`myposte/501a` = assicurazioni,
`dettaglio/501a` = puntoposte).

### Quattro template che non producevano niente, per nessuna variante

Il caso `social-icons` era stato trovato per caso. Cercata sistematicamente su tutti e 274
i template, la stessa classe di difetto si è rivelata molto più diffusa: **238 chiamate
`getEnum` incrociate per `node-id` con i valori reali delle property Figma**.

Quattro sono **disgiunzioni totali** — mappatura e Figma non condividono *nessun* valore,
quindi `getEnum` restituisce `undefined` per qualunque variante selezionata, non solo per
una:

| Template | Property | Valori in Figma | Valori mappati |
|---|---|---|---|
| `atom-user` | `position` | `top`, `main` | `left`, `right` |
| `footer` | `area` | `pubblica`, `privata-dispositive-VOL-preventivatori` | `info`, `extra`, `main` |
| `footer-mico` | `area` | idem | idem |
| `header-pubblica` | `state` | `logged-in`, `not-logged-in`, `scrolled` | `default`, `logged` |

Più un valore mancante (`icon=none` su `list/item`, introdotto dalla riparazione del set) e
nove valori fantasma — mappati ma inesistenti in Figma. Tutti corretti; nessuna property
risultava invece chiamata con un nome inesistente.

I commenti di quei template dichiaravano tutti "tutti i valori sono mappati": riflettevano
uno stato di Figma precedente, e nulla segnalava che non fosse più vero. **È il difetto più
insidioso incontrato**, perché non produce errori — produce silenzio.

### Il footer: la property Figma era più corretta del codice

Il caso più istruttivo dei quattro. `area` era mappata su `info`/`extra`/`main`, cioè i nomi
dei tre include del kit, come se scegliesse *una porzione* del footer. In Figma i valori
sono `pubblica` e `privata-dispositive-VOL-preventivatori`, cioè l'**area di sito**.

Verificato sul kit, ha ragione Figma, e la corrispondenza è esatta:

| Area | Include |
|---|---|
| `home.shtml` (pubblica) | `footer-content-info` + `footer-content-extra` |
| `vol-01.shtml` (dispositive) | `footer-content-main` + `footer-content-extra` |

`footer-content-main.html` — logo e social senza colonne di link — compare in **zero**
pagine sotto `pages/posteit/` e in 15 sotto `pages/posteit-area/`. La property Figma nomina
la distinzione vera; le porzioni ne discendono. Il template è stato riscritto su questa
base, aggiungendo il blocco dell'area privata che prima non emetteva affatto.

Sui due footer emerge anche una lacuna: **il breakpoint `lg` non esiste**. Il set ha solo
`xs`, `sm` e `md` — manca proprio la variante desktop, quella in cui il footer si vede più
spesso.

### `header/pubblica`: una property per due assi ortogonali

`state` ha tre valori: `logged-in`, `not-logged-in` e `scrolled`. Ma `scrolled` non è un
terzo stato di autenticazione — è l'header nella forma compatta, **52px contro 96px**, e può
capitare sia da loggati sia da sloggati. Servono due property distinte: oggi la combinazione
"compatto e loggato" non è rappresentabile, benché sia il caso più comune per chi usa l'area
personale.

### Una mappatura enum incompleta, trovata correggendo un refuso

`popover.figma.ts` mappava `top`, `right`, `bottom` e `botton`, cioè quattro chiavi — ma le
varianti Figma erano `left`, `top`, `right`, `botton`. **`left` non era mappato affatto**,
ed è il valore di *default* della property; mentre era mappato un `bottom` che in Figma non
esisteva. Corretti entrambi i lati.

### La scansione strutturale sistematica

I tre set in errore e il modo pendente erano stati trovati per caso, partendo da un
componente. Le stesse classi di difetto sono poi state cercate su **tutte e sei le page**:
varianti duplicate, insiemi di property incoerenti fra varianti dello stesso set, varianti
nascoste, set illeggibili, modi di variabile pendenti.

Esito dopo le riparazioni: **le sei page sono pulite su tutte e cinque le classi.** Il
difetto del modo pendente riguardava la sola page Section.

Resta invece la fotografia di A3.2: **quindici componenti autonomi non hanno nessuna
property**. Due di questi — `.atom/tab/line` e `progress-bar/divider` — è corretto che non
ne abbiano, perché sono documentali. Gli altri tredici sono `Card/comparison/default`,
`.building-blocks/media/trendy/subject`, `.building-blocks/media/detailed/image/wide`,
`.pattern/card/news`, `.atom/divider/separator`, `.atom/pills-showcase/image/estesa`,
`.atom/carousel-serviceso/sm-xs`, `OTP-item`, `codice_OTP`, `progress-bar/blu-stimato-25%`,
`progress-bar/blu-reale-extra`, `stepper` e `breadcrumbs`.

### Maiuscole incoerenti nei nomi di property

Stessa property, nomi diversi da componente a componente: `breakpoint` contro `Breakpoint`
(`Card/bg/stretch`), `mode` contro `Mode` (`Card/picture/default`), `heading` contro
`Heading` (`Card/trendy/single`). Le property in Figma sono **case-sensitive**: sono
property diverse, e per Code Connect vanno mappate una per una.

---

## Riparazioni applicate

Modifiche salvate nel file Figma, **non pubblicate**: non si propagano a chi consuma la
libreria finché qualcuno non decide di pubblicare.

1. `abstract/vol` — rimossa la variante duplicata `breakpoint=xs, accordion=open`
   (`2937:61099`). Era **nascosta** (`visible: false`), larga 414px contro i 360px di tutte
   le altre `xs`, con 19 discendenti contro 41 e il prezzo spezzato in modo diverso dal
   gemello: un residuo di una versione precedente. Il set torna a 8 varianti e non è più in
   errore.
2. `.building-blocks/list/item` — dichiarata `icon=none` sulle 11 varianti che non
   dichiaravano `icon`. Nessuna variante rimossa, nessun contenuto perso.
3. `.building-blocks/tile/content` — dichiarata `expanded=false` sulle due varianti
   `layout=fluid` e `layout=selectable`.
4. **Il modo `lg` pendente** — undici varianti ripuntate dal modo inesistente `4551:0` al
   modo `lg` reale, e riverificate. Vedi la sezione dedicata sopra.

### Nomi di componente

5. `abstract/login ` → `abstract/login`
6. `abstract/search ` → `abstract/search`
7. `abstract/myposte-bacheca ` → `abstract/myposte-bacheca`
8. `.atoms/carosusel-b-item` → `.atoms/carousel-b-item`

I rinomini di componente non toccano il Code Connect: i template si legano al `node-id`,
non al nome.

### Nomi di property e di valore

Questi invece **toccano** il Code Connect, perché i template li leggono come stringhe e in
Figma sono case-sensitive: ogni riga è stata applicata su entrambi i lati nello stesso
passaggio.

| Componente | Prima | Dopo | Perché |
|---|---|---|---|
| `Card/detailed/bg` | `reccomended` | `recommended` | refuso |
| `.building-blocks/card/details-content` | `reccomended` | `recommended` | refuso |
| `toggle/boxed-group` | valore `reccomended` | `recommended` | refuso |
| `abstract/logo-PosteID-Prelogin` | `has-breacrumb-back` | `has-breadcrumb-back` | refuso |
| `popover` | valore `botton` | `bottom` | refuso |
| `popover`, `popover-link` | `Property 1` | `placement` | nome automatico di Figma |
| `carousel-services` | valore `breakpoint3` | `sm` | segnaposto mai rinominato; verificato che fissa il modo `sm` |
| `Card/bg/stretch` | `Breakpoint` | `breakpoint` | unico fuori riga contro ~65 |
| `Card/picture/default` | `Mode` | `mode` | unico fuori riga |
| `Card/trendy/single` | `Heading` | `heading` | unico fuori riga |
| `Card/reactive/icon` | `Image type` | `Image Type` | allineato ai fratelli |
| `.pattern/card/appointment/consultant` | `Image-type` | `Image Type` | allineato ai fratelli |
| `.atoms/social-icons` | valore `x` | `twitter` | non mappato dal template, `undefined` a runtime |
| `.atom/offer-box` | `discount-line1` | `discount-line-1` | incoerente col fratello `discount-line-2` nello stesso componente |
| `abstract/default-12col`, `-6col` | `has-second-button` | `has second button` | gli altri quattro booleani dello stesso componente usano lo spazio |

Le ultime due righe sono incoerenze **interne allo stesso componente**: difetti oggettivi a
prescindere da quale convenzione la libreria sceglierà (vedi Decisioni, punto 6).

### Una property che mancava

`.atom/top-menu-action` dichiarava l'icona segnaposto `dettaglio/000a-placeholder-c` fissa,
senza nessun modo di cambiarla — mentre nel kit le due azioni della fedbar usano icone
**diverse**: `028a-help-m` per l'assistenza (riga 51) e `027a-account-circle-m` per l'area
personale (riga 64). Non esisteva quindi "l'icona giusta" da sostituire, come A7 lasciava
intendere: mancava proprio il modo di sceglierla.

Aggiunta la property INSTANCE_SWAP `Icon Type` — il nome già in uso altrove nella libreria
— legata su entrambe le varianti, con `base/028a-help-m` come default. Il template passa da
`findConnectedInstance` su un id fisso, che si sarebbe rotto al primo scambio, a
`getInstanceSwap('Icon Type')`.

### Istanze icona

| Componente | Prima | Dopo |
|---|---|---|
| `.atom/message/state` `state=error` | `dettaglio/003b-error-m` | `base/003a-error-m` |
| `.atom/message/state` `state=info` | `dettaglio/005b-info-m` | `base/005a-info-m` |
| `.building-blocks/list/item` `icon=shipping` | `dettaglio/062a-my-location-m` | `dettaglio/070a-local-shipping-2-m` |
| `head-pill` (due istanze) | `Icon/Hardware/065a-phone-iphone-m` | `dettaglio/065a-phone-iphone-m` |

### Il solo componente che rendeva visibilmente sbagliato

`Figure/Table` con `placement=bottom` metteva la didascalia nel posto giusto nel DOM ma
**senza fondo, filetto e padding**, perché la classe `caption-bottom` che fa tutto il lavoro
sta sul figlio, e un genitore non può iniettare una classe nel markup di un figlio dentro
uno slot.

`.atom/table/figcaption` era un COMPONENT singolo; è stato convertito in un component set
con la property `placement`. I valori di stile vengono dal CSS del kit (`core.css`
11815-11840) e sono **legati ai token che già esistevano** — `semantic/color/neutral/97` per
il fondo `#f5f5f7`, `/80` per il filetto `#c6c6c9` — invece che cablati. L'istanza dentro
`Figure/Table` `placement=bottom` è stata puntata sulla variante corrispondente, e il
risultato verificato a schermo.

Due cose sono emerse strada facendo e sono annotate nel template: `Figure/Table` usa slot
con `allowPreferredValuesOnly: true`, quindi il set di componenti inseribili è vincolato; e
il padding di `caption-bottom` dipende da `figure-table-bordered`, che Figma non modella pur
essendo la forma più comune nel kit.

### Descrizioni (la correzione mediata di A1)

Marcati come **documentali, non componibili** invece di essere eliminati, con la ragione
tecnica scritta nella descrizione che si legge nel pannello risorse:
`.atoms/carousel-arrows`, `.atoms/carousel-b-item`, `.atoms/carousel-b`, `.atom/tab/line`,
`progress-bar/divider`. `.atom/accordion/indicator` aveva già una descrizione scritta a
mano, accurata: lasciata com'era.

Con lo stesso criterio sono stati scritti nella descrizione i **contratti di integrazione**
di A13 e A14 — le cose che Figma non può modellare come property e che quindi vanno dette a
chi progetta, invece di restare in un documento che nessuno apre mentre disegna:

| Componente | Contratto scritto nella descrizione |
|---|---|
| `.atom/top-menu-item`, `.atom/main-menu-item`, `.atom/user` | `aria-controls`, `data-menu-pnl` e gli `id` che reggono `aria-labelledby` sono per-istanza: senza, il bottone non apre nulla |
| `header/VOL-dispositive-preventivi` | la barra carrello `#content-cart` non esiste come componente: il flusso di acquisto è modellato a metà |
| `abstract/vol` | idem, più il buco di accessibilità del toggle `visible-md visible-lg` e il prezzo cablato |

### Verifiche

`npx tsc --noEmit` pulito, `npx figma connect parse` 274 componenti senza errori, dopo ogni
serie di modifiche.

---

## Decisioni aperte

### 1. Il modo `dark` — ma prima va separata la collection `Theme`

> **Questa voce è superata da [`PROPOSTA-TEMA.md`](PROPOSTA-TEMA.md), che va letto al suo
> posto.** Il criterio di separazione proposto qui sotto — dividere `Theme` *per tipo*, i
> numeri da una parte e i colori dall'altra — è sbagliato: il taglio giusto è *per
> comportamento*, cioè cosa cambia col tema e cosa no. Anche la maggior parte dei 105 colori
> non cambia col tema, e separare i soli numeri lascerebbe una collection multi-modo da ~105
> variabili di cui una novantina identiche nei due modi.
> Quel documento ricava dai componenti che oggi fanno il tema a mano il perimetro reale —
> **dodici variabili, circa 3.800 binding, che collassano in sei** — e propone un percorso
> in quattro passi.

Quanto segue resta valido come diagnosi di cosa c'è dentro `Theme` oggi.

**`Theme` non è una collection di tema.** Delle 146 variabili, **105 sono colori e 41 sono
numeri**:

| Cosa | Quante | Dipende dal tema? |
|---|---|---|
| `semantic/spacing/*` (padding, margin, gap) | 20 | no |
| `semantic/elevation/drop-shadow/*` (offset, blur, spread) | 12 | no |
| `semantic/radius/*` | 4 | no |
| `semantic/stroke/*` | 3 | no |
| `semantic/size/card/media` | 1 | no |
| colori | 105 | sì |

Aggiungere un modo a una collection obbliga **ogni** sua variabile a dichiarare un valore
per il nuovo modo. Farlo ora significherebbe duplicare 41 misure che non hanno nessuna
ragione di differire fra chiaro e scuro — e creare la trappola classica: si cambia un
padding in `light`, `dark` resta indietro, e nessuno se ne accorge finché non si guarda
nella modalità giusta.

**Secondo problema: uno strato che non aggiunge nulla.** I dodici `semantic/color/neutral/*`
sono alias 1:1 a `primitive/color/gray/*`, `white/100` e `black/0`. Rinominano una
primitiva senza attribuirle un significato: `neutral/30` non dice *a cosa serve* quel
grigio, come farebbero `border/default` o `text/hint`. Vanno o riempiti di semantica o
tolti, legando direttamente le primitive.

**Ordine di lavorazione che ne discende:**

1. Spostare le 41 variabili numeriche fuori da `Theme`, in una collection senza modi.
   Attenzione: la Plugin API **non sa spostare una variabile fra collection** — vanno
   ricreate e ribindate, quindi è una migrazione da pianificare, non un'operazione
   meccanica.
2. Decidere cosa fare dei dodici `neutral/*`.
3. Solo allora aggiungere il modo `dark` ai ~93 colori rimasti.

**Quanto del modo `dark` è già determinato dal disegno esistente.** Confrontando le tre
coppie di bottoni layer per layer, la regola emerge da sola e non va inventata:

| chiaro | scuro |
|---|---|
| `interaction/default/label/enabled` | `interaction/default/label/inverted` |
| `interaction/default/icon/enabled` | `interaction/default/icon/inverted` |
| `interaction/default/border/enabled` | `interaction/default/border/inverted` |
| `interaction/default/background/enabled` | `interaction/default/background/inverted` |

…e simmetricamente `inverted` → `enabled` sulle varianti `primary`. In scuro, insomma,
`enabled` e `inverted` si scambiano.

Il limite è che **`inverted` non è sistematico**: ce l'hanno la famiglia
`interaction/default` (30 variabili) e altre quattro. Per `display`, `feedback`, `text`,
`card`, `tile`, `table` e `accessibility` non esiste nessun token da cui dedurre il valore
scuro — lì è una decisione di design, e nessuno può prenderla al posto del team.

Quindi: circa un terzo del modo `dark` è già scritto nella libreria e si può ricavare
meccanicamente; il resto va disegnato.

### 2. `.building-blocks/list/item` — la property `icon`, oltre la riparazione

Figma non ha property condizionali: `icon` non può esistere solo quando `family=icon`. La
riparazione applicata è la minima — `icon=none` sulle altre 11 varianti — perché non
rimuove nulla e rimette subito il set in uno stato leggibile. Ha però un costo: `none`
significa "non pertinente", e la matrice ammette ora combinazioni prive di senso come
`family=check, icon=sim`.

La forma corretta è **`icon` come INSTANCE_SWAP invece che come variante**. Tutte le
varianti che mostrano un'icona la tengono già in un layer `Icon library mask`: legandogli
una property di swap, l'asse esce dalla matrice, le tre varianti `family=icon` collassano
in una, e si risolve anche A7 — `icon=card` punta oggi a una cornetta e `icon=shipping` a
un segnaposto — perché l'icona la sceglie chi progetta invece di essere cablata.

Costa di più e va deciso: elimina due varianti, quindi chi le sta usando in un file va
migrato.

### 3. `.building-blocks/tile/content` — la property `expanded`, oltre la riparazione

`expanded` ha senso solo per `layout=fixed`, che è l'unico che collassa. La riparazione
applicata è `expanded=false` sulle altre due varianti: rimette il set in stato leggibile,
ma lascia intendere che `fluid` e `selectable` possano espandersi, cosa che non fanno. La
forma corretta è `expanded` come property BOOLEAN invece che come variante.

### 4. `breakpoint` che conflà viewport e span di colonna

Separare `lg-col-8` / `md-col-8` in una seconda property, contro lasciarli dove sono. Si
aggiunge qui `carousel-services`, la cui variante si chiama `md-lg` e per nome copre due
modi mentre Figma ne ammette uno: va deciso quale dei due.

### 5. Le icone che non si possono correggere senza una decisione

Cinque voci di A7 non sono sostituzioni di asset, e vanno decise prima di poter essere
eseguite:

- **`.atom/input/state`** — il kit non usa lo sprite: usa tre file autonomi
  (`input-state-error/warning/success.svg`), che sono badge a pillola 18×13, non icone
  24×24. Nessun componente della libreria icone corrisponde: o si aggiungono tre
  componenti, o si decide di portare il kit allo sprite. **Indipendentemente da quella
  decisione, l'assegnazione attuale è sbagliata di suo**: `state=error` mostra una X di
  chiusura e `state=warning` un cerchio d'errore. Da notare che A7 attribuisce la X
  all'avviso: è l'errore.
- **`.atom/pagination/control`** — nel kit i controlli sono i caratteri `«` e `»`, non
  icone. Sostituirli è un cambio di forma del componente.
- ~~**`.atom/top-menu-action`**~~ — **risolto**: aggiunta la property INSTANCE_SWAP
  `Icon Type`, vedi sopra.
- **`.building-blocks/list/item`, `icon=card`** — il kit usa `066a-credit-card-m`, che
  **non esiste nella libreria icone Figma** (verificate entrambe le pagine, Icone Web e
  Icone App) e non ha Code Connect nel repo. Va prima aggiunto alla libreria.
- **`.atoms/carousel-b`** — l'icona di pausa del kit non è un asset: è `content: "⏸"` di
  un webfont del vendor, iniettato da slick. O si rimuove l'istanza da Figma, o si cambia
  il kit — che però è la sorgente.

Si aggiunge `head-pill`: il prefisso è stato corretto, ma nel kit quel componente **non ha
nessuna icona**, quindi la property `has icon` non ha controparte. Se si decide che
l'icona non deve esistere, la correzione giusta è rimuovere le istanze, non riallinearle.

### 6. Le convenzioni di nome, che sono una scelta e non un errore

Il censimento ha trovato una quarantina di nomi di property non uniformi. Quelli oggettivi
sono già corretti (tabella sopra). I restanti sono **decisioni di convenzione**, e vanno
prese una volta per tutta la libreria invece che caso per caso:

- **Separatore nei booleani.** Oggi convivono `has subtitle` (12 componenti), `has
  breadcrumb` (9) con lo spazio, e `has-second-button`, `has-breadcrumb` col trattino —
  a volte **nello stesso componente**. La forma con lo spazio è oggi maggioritaria: va
  deciso se è quella giusta o se si passa al trattino, non dato per scontato.
- **Maiuscole sulla page Action.** `Label Text`, `Has Icon`, `Type`, `State`: la page è
  internamente coerente, ma il resto della libreria usa minuscolo (`state` compare in 41
  file). Uniformare tocca 11 template in un colpo solo — è fattibile, ma è una scelta di
  convenzione, non la correzione di un refuso.
- **Italiano e inglese misti.** `formato`, `valore`, `versus`, `has-prima`/`has-dopo`,
  `blu` dentro enum che altrove usano `blue`.
- **Sinonimi per lo stesso concetto.** `status` contro `state`, `selection` contro
  `selected`, `close` contro `closed`, `Label` contro `Label Text`.

---

## Cosa NON va fatto

Raccolto qui perché il documento precedente lo proponeva e sarebbe un danno:

- **Non eliminare i componenti di A1.** Vanno marcati come non componibili, non rimossi.
- **Non togliere le varianti `breakpoint`.** Sono il meccanismo con cui i token responsive
  entrano nel componente.
- **Non rimuovere i componenti di A15 e le varianti di A10/A11** perché il kit non li ha:
  sono candidati per il kit.
- **Non pubblicare la libreria** senza una decisione esplicita: la pubblicazione è il
  momento in cui tutto questo raggiunge chi la consuma.
