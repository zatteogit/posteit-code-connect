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

Nota sul *getter*: `componentProperties` solleva errore sui figli di uno slot, ma
`setProperties` **funziona**. Il livello della voce va letto da `getMainComponentAsync()`.

### La lista — lo scambio va nel verso opposto a quanto sembrava

Rilevate 8 istanze di `list/container` (4 in `abstract/vol`, 4 in
`hero/scheda-prodotto/elenco`), ciascuna con 4 voci di contenuto reale, e 32
`.atom/list/item-container` **tutte annidate** dentro quelle: nessuna libera.

Confrontando la resa è emerso che i due bollini sono diversi:

| | Bollino |
|---|---|
| `.atom/list/item-container` (esterno) | cerchio **giallo** con icona di spunta |
| `.building-blocks/list/item` `family=check` (interno) | glifo **`✓` blu** |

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

**Prerequisito:** correggere `family=check` di `.building-blocks/list/item` perché renda il
cerchio giallo con l'icona, come fa il CSS. Solo dopo lo scambio è un miglioramento.

Da notare che l'interno ha comunque il modello migliore sul resto — sette famiglie
(`check`, `arrow`, `file`, `bordered`, `icon`, `inline`, `applfunction`), uno slot e le
property `label`/`meta` — contro un esterno che ha il numero di voci come variante e un solo
`has-bullet`.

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
