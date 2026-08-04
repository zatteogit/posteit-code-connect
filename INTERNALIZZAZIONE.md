# Internalizzare tutto ciò che non è icona o illustrazione

Inventario e piano per **UI Library - Poste.it** (`h5vaYJomRGgEPKXR1LsfYu`).

**Regola:** icone e illustrazioni restano librerie esterne; **tutto il resto deve essere
interno**. Questo documento dice quanto manca, cosa esiste già internamente, e perché non è
un'operazione da script.

## Quanto è grande

Circa **540 istanze** provengono da componenti di interfaccia esterni, su **oltre 40
component set distinti**.

| Page | Istanze esterne (UI) | Set distinti |
|---|---|---|
| Section | ~372 | 34 |
| Display | ~122 | 8 |
| Feedback | 29 | 2 |
| Input | 19 | 5 |
| Navigation | **0** | 0 |
| Action | 0 | 0 |

Navigation e Action sono già interamente interne. Il problema è concentrato su **Section**,
cioè sui componenti di pagina — che sono anche quelli che i consumatori usano di più.

## I casi principali

| Esterno | Istanze | Equivalente interno | Fattibilità dello scambio |
|---|---|---|---|
| `single-button/on-light` | 81 | `button/default` + `button/icon` + `button/text` | **non 1:1** |
| `button/href` | 81 | — (manca) | **da costruire** |
| `.atom/list/item-container` | 82 | `.building-blocks/list/item` | **non 1:1** |
| famiglia breadcrumb (5 componenti) | 64 | `breadcrumbs` + `.atom/breadcrumbs-item` | struttura da verificare |
| `list/container` | 25 | `List/Default` | **non 1:1** (slot) |
| `.atom/button-href-group` | 16 | `button-group/default` | da verificare |
| `CTA` | 16 | — | da chiarire cosa sia |
| `.atom/button-group/chip/single` | 15 | omonimo interno (`9187:14833`) | **due componenti con lo stesso nome** |
| `.atom/list/box-multi-item` | 15 | `Box-Rack` / `box-rack-item` | da verificare |

## Perché non è un'operazione da script

**`single-button/on-light` è meglio fattorizzato dell'equivalente interno.** L'esterno è
*un* component set da 56 varianti con `Type: primary | secondary | text`,
`Has Label: true | false` e `Icon Position: default | trailing`. Internamente le stesse cose
sono **tre componenti separati**: `button/default` (solo primary/secondary),
`button/icon` (l'equivalente di `Has Label=false`) e `button/text` (l'equivalente di
`Type=text`, con `Margin` al posto di `Size=xs-no-margin`).

Uno scambio quindi non è una sostituzione ma un **instradamento**: ogni istanza va portata
su uno dei tre interni a seconda dei suoi valori di variante, e gli override vanno
rimappati. Le property principali (`Label Text`, `Has Icon`, `Icon Type`) fortunatamente
hanno lo stesso nome, quindi quelle sopravvivono.

**`button/href` non ha equivalente interno e va costruito.** 102 varianti, con
`style: button | link` — cioè copre sia i bottoni sia i link — e soprattutto
**`Color: On Light | On Dark`**: è il tema modellato come variante, esattamente lo schema
che la collection `Theme` sostituisce. Internalizzarlo *dopo* aver adottato i modi significa
costruirne uno che di varianti ne ha la metà.

**`list/container` è peggiore dell'interno, non migliore.** Ha `items-number: 2|3|4|5`,
cioè il numero di figli cablato nella variante; `List/Default` ha `Items: SLOT`. Lo scambio
è un miglioramento netto, ma il contenuto delle istanze va rimesso dentro lo slot: non è
una sostituzione, è una ricomposizione.

**Il breadcrumb esiste in cinque versioni esterne** — `breadcrumb/2`, `breadcrumb/3`,
`breadcrumb`, `breadcrumb-items`, `breadcrumb-items-evolutivo` — per un totale di 64
istanze, mentre internamente ce n'è uno solo. Da notare che `breadcrumb/2` e l'interno
`breadcrumbs` **non hanno nessuna property**, né l'uno né l'altro: lo scambio è
strutturalmente banale, ma nessuno dei due è parametrizzabile, quindi va prima deciso come
va fatto quello interno.

**Due componenti si chiamano `.atom/button-group/chip/single`**, uno esterno e uno interno
(`9187:14833`). Chi progetta non ha modo di sapere quale sta usando.

## Fatto

### `.atom/button-group/chip/single` — i due omonimi, risolto

I due componenti hanno **schema di property identico**: stessi nomi, stessi tipi, stessi
valori di variante (`Has icon`, `Leading Icon Type`, `Label`, `State`, `Selected`,
`Checked`). Sono lo stesso componente duplicato in due file.

Le 15 istanze stavano tutte in `abstract/myposte-bacheca`, e i nomi delle varianti
coincidevano esattamente, quindi lo scambio ha conservato tutti gli override — le etichette
"Tutti", "Da fare", "Novità", "Avvisi", "Altro" sono intatte.

**Delta accettato:** l'esterno misura 108×34, l'interno 102×36. Dopo lo scambio i chip sono
leggermente più stretti e 2px più alti, e il contenuto sotto scorre di un paio di pixel.
Verificato a schermo prima/dopo. Non è un regresso: l'interno è quello mantenuto.

Restano **zero** istanze del chip esterno.

### `breadcrumb` — non è uno scambio, è una costruzione

Confrontati esterni e interno, lo scambio **non è possibile così com'è**:

| | Item | Property |
|---|---|---|
| `breadcrumb/2` (esterno) | 2 fissi | nessuna |
| `breadcrumb` (esterno) | `type: 2\|3\|4` | il numero come variante |
| `breadcrumbs` (interno) | **3 fissi** | nessuna |

Sostituire un breadcrumb da due voci con uno da tre non è una sostituzione. **Va prima dato
uno slot all'interno**, come ha già `List/Default` con `Items: SLOT`.

Una buona notizia sull'atomo: l'interno `.atom/breadcrumbs-item` usa
`level: root | middle | last`, che dice la posizione semantica, mentre l'esterno
`breadcrumb-items` usa `state: default | active`. Il modello interno è migliore, e va tenuto.

#### Il prerequisito è stato costruito

Due mancanze impedivano lo scambio, ed entrambe sono state colmate.

**`breadcrumbs` ora ha uno slot.** Aggiunta la property `Items: SLOT` — la stessa forma che
usa già `List/Default` — e le tre voci esistenti sono state spostate dentro. Il contenitore
accetta ora un numero qualsiasi di voci invece di tre fisse. Resa e dimensioni invariate
(247×24), verificato a schermo.

**`.atom/breadcrumbs-item` ora ha un'etichetta.** L'atomo aveva la sola property `level`: i
testi erano cablati per variante (`Home privati`, `Livello`, `Foglia`), quindi uno scambio
avrebbe perso le etichette dei breadcrumb esterni. Aggiunta la property `label` di tipo TEXT,
legata al layer etichetta di ciascuna delle tre varianti — `Home link`, `Level link`,
`Leaf link` — lasciando fuori il separatore `/` e la freccia `→`, che sono decorazione e non
contenuto.

Effetto collaterale accettato: le anteprime delle tre varianti dell'atomo mostrano ora tutte
il valore di default (`Voce`), perché una property TEXT ha un default solo. Le etichette
realistiche sono state rimesse come override sulle istanze dentro `breadcrumbs`, che quindi
continua a leggersi come prima.

#### `breadcrumb/2` — internalizzato, zero istanze esterne rimaste

**17 istanze scambiate** su otto componenti (`abstract/vol` ×4, e a coppie
`profilo-PosteId`, `default-6col`, `myposte-conti`, `myposte-bacheca`,
`registrazione-prelogin`, `logo-PosteID-Prelogin`, più `default-12col`). Tutte rendono
"/ Livello → Foglia", cioè il contenuto originale.

Scoperto lavorandoci: **solo il contenitore era esterno.** I due figli di `breadcrumb/2`
erano già istanze dell'atomo interno — il che ha anche prodotto una regressione temporanea,
perché aggiungendo la property `label` all'atomo quelle istanze hanno cominciato a mostrare
il default `Voce` al posto di `Livello`/`Foglia`. Lo scambio l'ha risolta.

**Tre trappole tecniche, per chi rifarà il procedimento:**

1. **Lo scambio e la modifica dello slot non stanno nella stessa chiamata.** Subito dopo
   `swapComponent` i figli dello slot non sono ancora materializzati: leggerli solleva
   `Node ... not found`. Servono due passaggi distinti.
2. **`componentProperties` non è leggibile sui figli di uno slot dentro un'istanza.** Il
   livello della voce va letto da `getMainComponentAsync()`, che invece funziona.
3. **Rimuovere un figlio invalida i riferimenti ai fratelli.** Il bersaglio va identificato
   *prima*, e va rimosso solo quello — con un `catch` silenzioso attorno
   all'identificazione si finisce per rimuovere il nodo sbagliato.

**Un dimensionamento da correggere sempre.** L'istanza scambiata eredita la larghezza fissa
di quella vecchia e tronca il contenuto — "Foglia" diventava "Fog". Va rimessa a `FILL`
quando il genitore è auto-layout.

#### La famiglia breadcrumb è internalizzata: zero istanze esterne

Scambiate anche le ultime 16 — `breadcrumb` ×14 e `breadcrumb/3` ×2 — riportando le
etichette voce per voce. I dieci dentro i quattro `hero/scheda-prodotto/*` portavano
**contenuto reale** e rendono di nuovo "Home privati / Pacchi → PosteDelivery Standard".

**Cinque componenti esterni eliminati in un colpo**: `breadcrumb/2`, `breadcrumb/3`,
`breadcrumb`, `breadcrumb-items`, `breadcrumb-items-evolutivo`. Oggi la page Section ha 34
istanze di `breadcrumbs` interno e 70 dell'atomo, e **nessun breadcrumb esterno**.

**Una quarta trappola, la più insidiosa.** Scrivere su un figlio dello slot invalida gli id
degli *altri figli*. Catturare tutti gli id in anticipo e poi scriverli in sequenza fallisce
dal secondo in poi — e fallisce **in silenzio**, lasciando le voci successive col valore di
default. Nel primo tentativo dieci breadcrumb sono rimasti con "Foglia" al posto di
"PosteDelivery Standard": l'errore era registrato ma il risultato sembrava plausibile.

La forma corretta è ri-risolvere l'istanza **e** ricatturare l'id del figlio **prima di
ogni singola scrittura**, e confrontare il valore attuale prima di scrivere per non
riscrivere inutilmente.

#### Rifattorizzazione C-NAV-03 — contratto posizionale eliminato

Il successivo consolidamento del 03/08/2026 ha sostituito `level=root|middle|last`
con il main `.atom/breadcrumbs-item` `11805:1531`: `current`, `first` e `trim`
sono assi indipendenti, mentre `label`, `href` e `title` sono TEXT property. Sono
stati migrati 84 riferimenti complessivi in 30 istanze fisiche di `breadcrumbs`,
inclusi 54 override SLOT; il legacy `2287:5564` è ghost a zero riferimenti.
Questa nota supera la precedente valutazione secondo cui `level` fosse il
modello migliore: era utile per la posizione, ma mescolava semantica current,
prefisso visuale e trim responsive.

Nota sul *getter*: `componentProperties` solleva errore sui figli di uno slot, ma
`setProperties` **funziona**. Il livello della voce va letto da `getMainComponentAsync()`.

### La lista — lo scambio va nel verso opposto a quanto sembrava

Rilevate 8 istanze di `list/container` (4 in `abstract/vol`, 4 in
`hero/scheda-prodotto/elenco`), ciascuna con 4 voci di contenuto reale, e 32
`.atom/list/item-container` **tutte annidate** dentro quelle: nessuna libera.

Confrontando la resa è emerso che i due bollini sono diversi:

| | Bollino |
|---|---|
| `.atom/list/item-container` | cerchio **giallo** con icona di spunta |
| `.building-blocks/list/item` `family=check` (interno) | cerchio **azzurro** con glifo di testo `✓` |

*Rettifica del 29 luglio, dal censimento.* Due dettagli di questa riga erano imprecisi, e
il secondo cambia la classificazione:

- Il difetto non era un «`✓` blu». Il glifo era già `#1a1c1e`, cioè **il colore giusto**:
  sbagliata era la **superficie**, `#dae2ff`. Il segno era anche un TEXT `✓` 13×20 dentro un
  frame 16×16 con `clipsContent`, quindi ritagliato.
- **`.atom/list/item-container` non è esterno.** `604:4343` ha `remote: false`, una key
  locale e `publishStatus: "CHANGED"`, ma `parent: null` e non compare su nessuna page —
  è un **main orfano**: pubblicato nella libreria, assente dalla tela. Va nella categoria
  «componenti duplicati» della Parte A, non fra le dipendenze esterne.

**Il kit dà ragione all'esterno.** `core.css` 10833-10855:

```css
.list-check li::before { background-color: #eedc00; border-radius: 1.5rem; }
.list-check li::after  { background-image: url(".../010a-check-m.svg"); }
```

Cerchio giallo Poste, con sopra l'icona `010a-check-m`. È esattamente quello che rende il
componente esterno, e **non** quello che rende l'interno.

Scambiare adesso allontanerebbe quindi la libreria dal codice invece di avvicinarla. È lo
stesso schema del breadcrumb — il prerequisito viene prima dello scambio — ma con una
differenza importante: lì l'interno era **meglio modellato** e mancava solo di struttura;
qui l'interno è **visivamente sbagliato rispetto alla sorgente**.

**Prerequisito: fatto il 29 luglio 2026.** `family=check` di `.building-blocks/list/item`
rende ora il cerchio giallo con l'icona, come fa il CSS. Due modifiche, ciascuna verificata
in una chiamata separata dalla scrittura:

1. **Ripuntata `semantic/color/list/check-surface`** da `primitive/color/blue/90` (`#dae2ff`)
   a `primitive/color/yellow/87` (`#eedc00`). La catena a tre livelli era già corretta —
   `component/list/check-surface` → semantico → primitiva — quindi è bastato **un solo
   puntamento**, senza toccare un nodo. Censito prima: il semantico è consumato da una sola
   variabile, legata a 4 nodi, tutti su Display; zero su Section, Template e Pagine.
2. **Sostituito il glifo con l'icona vera**: `Mark` (TEXT `✓`) → istanza di
   `dettaglio/010a-check-m` con `isMask: true` più un rettangolo `Semantic color` legato a
   `component/list/label/neutral`. È la convenzione che il set **già usa** nella famiglia
   `icon` (`Indicator` → `Icon library mask` + `Semantic color`), non una nuova. Il vettore
   risulta 10,09×7,31 a (2,95 / 4,34) contro 10,24×7,47 a (2,67 / 4) del bollino di
   `.atom/list/item-container`: stessa icona, stessa scala.

Il Code Connect **non cambia**: per `family=check` il template emette `<li>${label}</li>` e
il bollino lo disegnano `::before`/`::after`, quindi come Figma lo disegni è indifferente al
markup. Nessun `.figma.ts` da aggiornare.

Una nota che abbassa il rischio di quanto sopra: `.building-blocks/list/item` risulta
`UNPUBLISHED`, quindi la modifica **non raggiunge oggi nessun consumatore**. Il componente
pubblicato dei due è l'altro, `.atom/list/item-container` (`CHANGED`).

Da notare che l'interno ha comunque il modello migliore sul resto — sette famiglie
(`check`, `arrow`, `file`, `bordered`, `icon`, `inline`, `applfunction`), uno slot e le
property `label`/`meta` — contro un esterno che ha il numero di voci come variante e un solo
`has-bullet`.

### Un secondo prerequisito, emerso guardando il "prima" a schermo

Lo scambio **non è ancora sicuro**: la quarta voce di tutti e otto i contenitori è un
**link**, e nessuno dei due componenti lo modella.

Il censimento strutturale non lo mostrava — le property dell'istanza dicono solo
`has-bullet: true, size: md`. Lo mostra lo screenshot, e lo conferma `overrides`:

```
I2936:57517;604:4512;604:4211  overriddenFields: ["characters", "fills", "styledTextSegments"]
  textDecoration: UNDERLINE
  fill: #0047bb   <- letterale, boundVariables.color = null
```

La voce accanto, testo semplice, ha invece il fill **legato** a un token. Il link è quindi
un ritocco a mano su una singola istanza, non una property: `.atom/list/item-container` non
lo modella più di quanto lo modelli `.building-blocks/list/item`.

**Il kit dice che è un caso reale, non un capriccio.** `.list-check li` contiene `<a>` in 5
punti su 4 include, in due forme diverse:

```html
<li><a href="/demo/pagine/scheda.shtml#collapse05" title="…">Link a voce di accordion…</a></li>
<li>Disponibile anche con <a href="#" title="…">Prova di consegna</a> e in <a href="#">Contrassegno</a></li>
```

voce-intera-link e link in linea nel testo. Il template emette `<li>${label}</li>`: nessuna
delle due.

**E il token esiste già, inutilizzato.** `component/list/label/link` →
`semantic/color/interaction/default/label/enabled` → `primitive/color/blue/33` = **`#0047bb`**,
cioè esattamente il letterale scritto a mano. Su Section: **0** nodi legati a quel token,
**4** letterali `#0047bb`. Il componente interno aveva già previsto l'etichetta-link; non è
mai stata collegata.

Scambiare adesso perderebbe il link su otto istanze, e passerebbe per riuscito — è la stessa
forma dell'errore "Foglia" del breadcrumb. **Prima va deciso come si modella un item-link.**

### Lo slot è stato provato e riportato indietro: due ostacoli, uno insormontabile

La strada scelta era «slot al posto di `label`», che è quella che la regola
mode/slot/variant indica (la differenza è *cosa sta dentro il `<li>`*). Il pilota su
`family=check` è stato fatto e poi **revertito**. Geometria riverificata dopo il revert:
variante 32px, `List/Default` 96px, voci `[32,32,32]`, `label` riagganciata, zero slot
residui.

**1. Vincolo duro dell'API — uno slot e una property TEXT si escludono a vicenda.**

```
label.componentPropertyReferences = { characters: "label#10725:36" }
→ Error: in set_componentPropertyReferences:
  Cannot set component property references on slot sublayer
```

Spostare `Label` dentro lo slot gli fa **perdere** l'aggancio a `label#10725:36`, e
riagganciarlo è vietato. Quindi lo slot non è additivo: costa la property `label` per intero.
Conseguenze, entrambe reali:

- il testo di ogni voce si modifica solo nell'albero dei livelli, non nel pannello property —
  peggiora il caso semplice, che è la stragrande maggioranza;
- `instance.getString('label')` nel template Code Connect smette di restituire qualcosa per
  quella famiglia, quindi `building-blocks-list-item.figma.ts` va riscritto.

Questo non era prevedibile al momento della scelta: `createSlot()` è documentato, il divieto
sui sublayer no — non sta nell'indice di `figma-use` né in `slots.md`.

**2. Regressione di geometria non risolta.** Con lo slot, `List/Default` `family=check`
passava da 96 a **324px** e la prima voce da 32 a **108**, mentre i figli misurati sommavano
32. Impostare gli `slotSettings` espliciti (`displayEmptyByDefault: false`, `minChildren: 1`,
`stretchChildOnInsert: true`), copiati da quelli funzionanti di `Items` su `List/Default`,
**non l'ha corretta**. Lo slot riserva spazio che non compare nell'altezza dei suoi figli.
Non ho trovato la causa e non ho insistito.

Da notare che `List/Default` usa uno slot **senza** problemi: lì lo slot contiene *istanze*
ed è alto quanto loro. La differenza sembra essere lo slot come contenitore di **testo**
dentro una riga bassa, ma è un'ipotesi, non una diagnosi.

### Fatto: l'asse `link`, per la sola `family=check`

Il set passa da 14 a **15** varianti — non 28. L'asse `link=no|yes` è **dichiarato su tutte**
(Figma va in stato di errore se un asse non compare ovunque, come già successo con `icon`),
ma la variante `yes` esiste solo dove il kit la giustifica.

**Il campo è stato ristretto dalla sorgente, non a intuito.** `arrow`, `file` e
`applfunction` emettono già un `<a>` o un bottone, quindi per loro l'asse è inerte. Delle
restanti, cercando `<li><a` *dentro* le rispettive `<ul>`:

| classe | file | voci-link |
|---|---|---|
| `list-check` | 24 | **2** |
| `list-inline-basic` | 6 | 0 |
| `list-icon` | 2 | 0 |
| `list-bordered` | 1 | 0 |

Una prima conta grossolana (`<a>` entro 6 righe da `list-inline-basic`) ne dava **13** e mi
aveva quasi fatto costruire varianti per tre famiglie: quei link erano altrove nel file, non
dentro quelle liste.

Le due varianti `check` differiscono solo per ciò che devono: `deco NONE`/`UNDERLINE` e fill
legato a `component/list/label/neutral` / `component/list/label/link`. Stesso font, stessa
dimensione, `label#10725:36` agganciata a entrambe. Geometria invariata (32px; `List/Default`
96px, voci `[32,32,32]`); una sola sottolineatura in tutto il set.

**Due trappole incontrate, che valgono per chiunque tocchi varianti con property TEXT:**

1. **`clone()` perde i `componentPropertyReferences`.** La label della variante clonata
   tornava `refs: {}`: la property `label` non la pilotava più. Va riagganciata a mano dopo
   il clone — e fuori da uno slot si può.
2. **Gli `styledTextSegments` sono condivisi fra i nodi che referenziano la stessa property
   TEXT.** `setRangeTextDecoration` sulla variante `yes` ha sottolineato **anche** quella
   `no`, e il ripristino a `NONE` le ha ripulite entrambe. Il fill, che sta a livello di
   nodo, resta invece indipendente. La decorazione va quindi portata da un **text style**,
   che è anch'esso a livello di nodo: verificato con una prova reversibile prima di
   costruire.

Da qui il nuovo stile **`component (WIP)/list/list-item-link`**: identico a
`body/medium/regular` — stesse sei variabili semantiche legate, nessun tier saltato — tranne
`textDecoration: UNDERLINE`. Non ho usato `component (WIP)/link/*` perché sono tutti Semi
Bold e nel kit il link dentro la lista non ingrassa.

Il template `building-blocks-list-item.figma.ts` legge `link` ed emette
`<li><a href="#" title="…">…</a></li>`. `tsc` e `figma connect parse` puliti, 274 componenti.

**Resta il link in linea nel testo**, documentato come lacuna nota nel template: richiede
uno slot, che l'API non combina con una property TEXT.

### Fatto: lo scambio delle otto istanze

Su Section restano **zero** istanze di `list/container` e **zero** di
`.atom/list/item-container`. Gli otto contenitori sono ora `List/Default` `family=check` con
quattro voci ciascuno, la quarta su `link=yes`. Testi verificati uno per uno contro quelli
registrati prima dello scambio: tutti e 32 identici.

**Zero-shift dimostrato per numero, non a occhio.** Altezza di ogni contenitore prima e dopo:

| | 1140 | 940 | 720 | 336 | 461 | 264 | 372 | 336 |
|---|---|---|---|---|---|---|---|---|
| prima | 128 | 128 | 128 | 152 | 152 | 224 | 176 | 200 |
| dopo | 128 | 128 | 128 | 152 | 152 | 224 | 176 | 200 |

**Come è stato fatto, e perché non nel modo ovvio.** `swapComponent` preserva sizing e
posizione nel genitore, quindi lo scambio è diretto. La ricomposizione dello slot no:

- **Una sola scrittura per sottoalbero per chiamata.** Impostare l'etichetta della prima voce
  invalida l'id della seconda, e ri-risolvere lo slot *nella stessa chiamata* non basta —
  fallisce con `Node with id … not found`. Ri-derivare dalla radice stabile non aiuta: lo
  stato letto dopo una scrittura, nella stessa chiamata, non è affidabile. La forma che
  funziona è **batchare lo stesso indice su tutti e otto i contenitori**: sottoalberi diversi
  non si invalidano a vicenda. Quattro chiamate invece di trentadue.
- **La quarta voce va etichettata prima di entrare nello slot.** Creata come istanza della
  variante `link=yes`, scritta mentre è ancora un nodo indipendente, e solo dopo spostata.
- **`stretchChildOnInsert` non si applica a un `appendChild` da script.** Le quarte voci sono
  entrate a 360px dentro contenitori larghi 264-1140, e il contenitore da 264 è passato da
  224 a 200 perché il testo non andava più a capo. Il conteggio delle altezze l'ha rivelato;
  a schermo, su un contenitore largo, sarebbe stato invisibile. Corretto con
  `layoutSizingHorizontal = "FILL"` esplicito.

### Fatto: anche i 17 contenitori di Display

Su Display i contenitori sono **17**, tutti nodi diretti dentro le Card
(`Card/detailed/bg` e `Card/comparison/default`, per breakpoint e `recommended`); le voci
`.atom/list/item-container` erano tutte annidate dentro di essi, quindi sono sparite con lo
scambio. Contenuto tutto segnaposto, nessun link. Sedici avevano 3 voci, uno
(`389:2279`, `items-number=2`) ne aveva 2 — la terza voce di default dello slot è stata
**rimossa**, e in un'istanza si può.

Zero-shift verificato su tutte e 17: altezze, numero di voci, testi e larghezze identici al
prima. Zero residui dei due componenti su Display.

**Un difetto mio, che solo il confronto dei testi ha preso.** Nella chiamata per la terza
etichetta avevo cambiato i valori della mappa da array a stringa lasciando l'indicizzazione
`[IDX]`: ha scritto `"r"` — il terzo *carattere* — in tutti e 16 i contenitori. Le altezze
scese da 168 a 144 su quattro di essi erano il sintomo. Verificare solo i conteggi non
l'avrebbe visto; confrontare i testi sì.

### Il conteggio del documento era parziale: Pagine ne ha 60

Il censimento originale — «8 istanze di `list/container` e 32 voci, nessuna libera» — copriva
la **sola page Section**. Il totale reale nel file:

| page | `list/container` | `.atom/list/item-container` | stato |
|---|---|---|---|
| Section | 8 | 32 | **fatto** |
| Display | 17 | 50 | **fatto** |
| **Pagine** | **60** | **135** | da fare |
| Action, Input, Feedback, Navigation | 0 | 0 | — |

Pagine è cinque volte Section e Display messe insieme, ed è anche la page che per decisione
(PR #1) non diventa Code Connect: i suoi elementi vanno resi **frame**. Lo scambio lì non è
sprecato — un frame contiene comunque istanze — ma va deciso se farlo prima o dopo quella
trasformazione.

### Fatto: Pagine, 46 contenitori su 51. E «60» era un conteggio di riflessi

Il numero 60 è giusto come conteggio di istanze, ma **non è il numero di nodi da lavorare**.
Quindici dei sessanta hanno un id nella forma `I…;…`: non stanno su Pagine, sono il riflesso
di nodi che vivono dentro altri main component. Si riducono a **6 nodi sorgente**. Il lavoro
vero è quindi **45 contenitori diretti + 6 nei main = 51 nodi distinti**, e i 15 riflessi si
sistemano da soli quando si sistema la sorgente — la regola «prima la sorgente, poi le
istanze» applicata alla lettera.

I sei main non stanno su nessuna page. Hanno `parent: null`: sono **ghost main**, componenti
che Figma tiene vivi solo perché esistono istanze che li referenziano. È la stessa categoria
di `.atom/list/item-container` (`604:4343`), e **spiega perché i censimenti per page delle
sessioni precedenti dichiaravano zero residui**: quel residuo non è su una page, quindi un
censimento per page non lo può vedere. Tutti e sei risultano `UNPUBLISHED`, quindi
modificarli non raggiunge nessun consumatore.

| gruppo | nodi | riflessi | voci | esito |
|---|---|---|---|---|
| Pagine, diretti | 42 | — | 2 ciascuno | **fatto** |
| ghost main `card/detailed/default/{lg,md,sm,xs}` | 4 | 13 | 3 ciascuno | **fatto** |
| Pagine, diretti con link **in linea** | 3 | — | 2 ciascuno | **fatto** (secondo giro) |
| ghost main `headers/scheda-prodotto/base/{sm,xs}` | 2 | 2 | 4 ciascuno | **fatto** (secondo giro) |

Residuo su Pagine a lavoro finito: `list/container` **0**, `.atom/list/item-container` **0**,
`List/Default` a **80**. Con Section e Display già a zero, lo scambio è **completo su tutto
il file**; restano i due vecchi componenti da ritirare, che è la decisione parcheggiata.

**Zero-shift dimostrato su tutti e 46**, confrontando larghezza, altezza, altezza di ogni
singola voce **e il testo di ogni voce** contro il baseline: 42/42 e poi 17/17 (i 4 main più
i 13 riflessi) con zero differenze.

Il conteggio del documento diceva 135 voci; il censimento ne ha trovate **137**. Il primo
conteggio che ne trovava 128 era basso per un motivo che vale registrare:
`skipInvisibleInstanceChildren` era `true` e scartava figli invisibili. Su questa page conta
davvero — `3050:39143` vive dentro un antenato `visible: false` (un `Breakpoint=sm` non
attivo), e a seconda dello stato del flag i suoi figli si leggono come **zero**. Da qui in
avanti il flag va impostato esplicitamente a `false` in ogni chiamata, lettura o scrittura.

#### Quattro cose che hanno morso, tutte verificate

1. **`swapComponent` non preserva la larghezza di un figlio `FIXED`.** La nota della sessione
   precedente («preserva sizing e posizione») valeva per i contenitori `FILL`, che infatti
   hanno conservato la larghezza al millimetro. I 29 `FIXED` sono passati da **403 a 360**, la
   larghezza propria del main di destinazione. Il *modo* si conserva, il *valore* no. Vanno
   riportati a mano, e per farlo serve aver registrato `layoutSizingHorizontal` nel baseline —
   che il mio primo censimento **non aveva**: l'ho recuperato leggendolo da un gemello intatto,
   che è l'unico «prima» che resta dopo aver scritto.
2. **Rinominare un'istanza rende inutile ogni guard sul nome.** Il primo lotto ha rifiutato 9
   contenitori su 14 perché si chiamavano «Items number 2», «Items Number», «Items number» —
   non `list/container`. È lo stesso motivo per cui il conteggio per nome non tornava. Il guard
   giusto è l'identità del main (`mainComponent.parent.id === "263:4162"`), non il nome.
3. **Su uno slot ereditato, `setProperties` è un override *esclusivo*.** Finché il contenuto
   dello slot non è stato materializzato, un solo figlio per volta può portare un override:
   ogni chiamata riporta successo e **azzera in silenzio i fratelli**. Tre chiamate per tre
   etichette hanno lasciato corretta solo la terza; riscrivendo la prima è saltata la terza.
   Il sintomo è aritmetico, non nel valore di ritorno — l'altezza del contenitore cala perché
   le voci tornate al default non vanno più a capo. È il confronto dei **testi** ad averlo
   preso, non quello dei conteggi.
4. **Nei ghost main non si può rimuovere un figlio dello slot.**
   `Error: in remove: Removing this node is not allowed` — mentre sui 42 contenitori
   raggiungibili da una page la stessa rimozione funziona. Quindi la via d'uscita normale dal
   punto 3 (materializzare lo slot rimuovendo un figlio) è chiusa proprio dove serve.

   La via che funziona è **bypassare il sistema delle property**: pre-risolvere gli id dei
   nodi TEXT **prima di qualunque scrittura**, poi assegnare `characters` direttamente. Così
   i tre override si accumulano, al primo colpo. Le due popolazioni — contenitori su page e
   contenitori nei ghost main — richiedono ricette diverse, e il censimento che le distingue
   è il prefisso `I…;…` nell'id.

#### Il secondo giro: i cinque rimasti, chiusi

La modellazione del link è stata decisa leggendo il kit, che qui è chiaro
(`a { color: #0047bb; }`, underline da contesto — `.panel-cards .cards-content` — o da
hover), quindi non era una decisione da girare al team:

- **Link in linea** (`3068:30939`, `3070:41475`, `3070:49228`): scambio come gli altri 42,
  poi il range «Cerca Spedizioni» (17–33) rifatto sull'istanza con
  `setRangeTextDecoration(17,33,"UNDERLINE")` e `setRangeFills` con un paint **legato al
  token** `component/list/label/link` via `setBoundVariableForPaint` — che risolve
  esattamente il `#0047bb` che prima era un letterale scritto a mano. Il timore di §6 sugli
  `styledTextSegments` condivisi non si applica: quello vale fra **varianti del main** che
  condividono una property TEXT, non fra istanze, e infatti il file aveva già override di
  range per-istanza. Sanata anche l'incoerenza: il quarto contenitore con lo stesso testo
  (`3070:61831`) non aveva il link, ora ce l'ha — tre-su-quattro non era un contratto.
- **Voce-intera-link** nei due `headers/scheda-prodotto/base/*`: quarta voce come istanza
  della variante `link=yes` — che rende da sola underline + `#0047bb` legato al token —
  appesa allo slot, etichetta scritta per via diretta.

**Zero-shift verificato su tutti**: geometrie identiche al baseline (88/88/112/184 per i
link in linea, 152/200 per gli header, riflessi compresi) e censimento finale su Pagine a
**zero** per entrambi i vecchi componenti.

#### La trappola più costosa del giro: l'append che evapora

Nei due header il primo tentativo è stato: istanza `link=yes` preparata da staccata,
`appendChild` nello slot **del contenitore dentro il ghost main**. Ha riportato successo,
la struttura risultava a 4 voci per più chiamate di seguito, **perfino nei riflessi** — e
poi il figlio appeso **è sparito**, senza errore, lasciando lo slot a 3. Nel frattempo il
nodo «presente» aveva id irrisolvibili (`get_characters: Node not found` su un id appena
letto dall'albero). È la forma peggiore della classe «riesce e mente»: sopravvive anche a
una verifica in chiamata separata, e la prende solo una **verifica ripetuta a distanza**.

Altre due cose viste nello stesso giro:

- `setProperties` su un'istanza **staccata** funziona, ma l'override **non sopravvive
  all'ingresso in uno slot ereditato**: la voce entra e torna «Voce elenco». (In uno slot
  già materializzato — i 42 — sopravvive.)
- **La cura è togliere il ghost**: `page.appendChild(main)` ri-àncora un main con
  `parent: null` alla tela, e da lì append, etichetta diretta e sizing si comportano come
  nei casi normali, con persistenza ricontrollata a distanza di chiamate. I due main stanno
  ora su Pagine in una sezione nominata
  «.headers/scheda-prodotto — main ripristinati dalla tela (erano ghost)». I quattro
  `card/detailed/default/*` restano ghost — lì non serviva struttura, solo testi diretti —
  e riportarli sulla tela è in backlog.

## Ordine proposto

1. **La famiglia breadcrumb.** Cinque componenti esterni per un concetto solo, e l'interno
   esiste. È il caso con il rapporto istanze/complessità migliore — ma va prima data una
   struttura all'interno, che oggi non ha property.
2. **`.atom/button-group/chip/single`.** Due omonimi: va risolto perché è una fonte di
   errore silenzioso, indipendentemente dal resto.
3. **`list/container` e `.atom/list/item-container`.** 107 istanze verso componenti interni
   che esistono e sono meglio modellati. Ricomposizione dentro lo slot.
4. **`single-button/on-light`.** 81 istanze da instradare su tre componenti interni. Va
   fatto dopo aver deciso se l'interno debba restare diviso in tre o unificarsi come
   l'esterno — che su quell'asse è più sensato.
5. **`button/href`.** Da costruire internamente, e conviene farlo **dopo** l'adozione dei
   modi: `Color: On Light | On Dark` sparisce, e il componente nasce con la metà delle
   varianti.

## Da chiarire prima di cominciare

- **`CTA`, `Link-switch`, `back-sm-xs`, `card/dashboard`, `list-link/item`**: non è chiaro
  se abbiano un equivalente interno o vadano costruiti.
- **I token dello schema estraneo** — `color/primary/90`,
  `color/interactive/background/light` — seguono la stessa regola: se non sono di icone o
  illustrazioni, vanno interni. È anche ciò che oggi rende `header/pubblica` irraggiungibile
  dal tema.
- **Cosa succede alle istanze esistenti nei file dei consumatori.** Internalizzare cambia
  quale componente una libreria pubblica espone: va pianificato come migrazione annunciata,
  non come sostituzione silenziosa.

## Cosa resta legittimamente esterno

Icone (`base/*`, `dettaglio/*`, `Icon/*`, e le forme `NNNa-nome-m`) e illustrazioni
(`🎨 Illu_*`, `.Asset/*`, `Hero/*`, `Badge-80x80/*`, `Carte/*`, `Persone`, `generali/*`),
più il brand book (`🎨 Brand/PosteItaliane/*`).
