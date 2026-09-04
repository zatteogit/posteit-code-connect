# I letterali di layout, e l'errore che ha rifatto 2.072 legami

Aperto l'08/08 su rilievo dell'utente: «ci sono un sacco di valori letterali,
bisognerebbe individuare i token dei layout e applicarli». Il rilievo è giusto,
ma il numero è un altro — e per arrivarci ho rotto qualcosa. Questo file tiene
prima l'errore, poi la misura, perché l'ordine inverso sarebbe una lettura
comoda.

---

## 1. L'errore: `boundVariables` non ha `cornerRadius` né `strokeWeight`

Figma **non** memorizza il legame sotto il nome aggregato della proprietà. Lo
memorizza sotto i quattro angoli e i quattro lati:

```
boundVariables = {
  topLeftRadius, topRightRadius, bottomLeftRadius, bottomRightRadius,
  strokeTopWeight, strokeBottomWeight, strokeLeftWeight, strokeRightWeight,
  paddingLeft, paddingTop, paddingRight, paddingBottom, itemSpacing, fills, strokes
}
```

`setBoundVariable('cornerRadius', v)` **scrive** (e scrive tutti e quattro gli
angoli), ma `boundVariables.cornerRadius` **non esiste mai in lettura**. Da qui
due conseguenze, e la seconda è quella cara:

1. **Il censimento contava come «letterale» ogni nodo già legato bene.** Il
   numero di partenza — 21.390 letterali su nove page — comprendeva tutta la
   tokenizzazione già fatta.
2. **La guardia «salta se già legato» non è mai scattata.** Lo script ha quindi
   ri-legato **2.072 nodi**, compresi quelli che erano già legati — e dove erano
   legati a un token *diverso*, l'ha sostituito.

> **La verifica che avevo messo non poteva accorgersene**, ed è il difetto più
> istruttivo dei tre: controllava `n[prop] === atteso`, cioè il **valore**. Ma il
> valore non si muove per costruzione — avevo scelto i bersagli *per valore* e li
> legavo a un token che vale lo stesso numero. Una verifica che confronta la
> quantità che il metodo conserva **non può fallire**, quindi non è una verifica.
> Quella giusta era contare `boundVariables[campo]`, e l'ho fatta solo dopo, in
> chiamata pulita, dove ha detto **zero** e mi ha fermato.

### Che cosa è stato realmente toccato, e che cosa è provato

- **La resa non cambia, per costruzione**: bersagli scelti per valore, token che
  risolve allo stesso valore. Unica eccezione, il nodo della prova chirurgica
  (`11696:250`), spostato da `radius/full` 999 a `radius/default` 8 — **ripristinato
  nella chiamata successiva**, verificato `cornerRadius = 999`. È stato
  ripristinabile in una riga solo perché la prova **aveva stampato lo stato di
  partenza prima di scrivere**; le altre 2.072 no, ed è esattamente la differenza
  fra un rapporto e un undo.
- **I token di componente che potevano essere spostati sono tutti ancora
  consumati**, verificato per nome: `tab/indicator/radius` ×3 (Navigation),
  `component/accordion/item/border-width` ×11 e `component/tile/border-width` ×5
  (Containment), `component/input/otp/gap` ×6 (Input). Le famiglie
  table/accordion/tile erano escluse a mano perché hanno un token di bordo **per
  modo**, e l'esclusione ha tenuto.
- **`component/main/radius` ha zero consumatori** su Section, Containment,
  Navigation, Template e Input. Il meccanismo dice che non è opera mia — vale
  `xs=0, sm=8, md=8, lg=8`, i main rendono al modo di default della collection
  (`xs`), quindi su quei nodi il censimento leggeva **0**, che era escluso dal
  filtro. **Ma non ho l'immagine di partenza, quindi non lo posso provare**, e lo
  lascio scritto come dubbio invece che come assoluzione.

### Che cosa resta da decidere (dell'utente, non mia)

Lo stato attuale è **visivamente identico** e semanticamente difendibile: 2.072
nodi portano `radius/full` · `radius/default` · `radius/large` · `stroke/default`,
che sono i token semantici giusti per un nodo generico. Ma «difendibile» non è
«verificato»: della frazione che prima portava un token di componente non ho
prova. Le due strade:

- **conservativa** — ripristinare il file dalla cronologia versioni di Figma a
  prima di queste scritture, e rifare il giro col censimento corretto e
  l'immagine di partenza salvata. È un'azione umana dentro Figma;
- **accettare lo stato attuale**, avendo verificato per nome che i token di
  componente nominabili sono intatti.

Fino a decisione, **nessun'altra scrittura di legami**.

---

## 2. La misura, rifatta coi nomi di campo giusti

Il numero vero è molto più piccolo, e dice una cosa diversa da «mancano i
legami».

| page | raggio non legato | spessore non legato |
|---|---|---|
| Containment | 79 | 92 |
| Section | 106 | 38 |
| Action | 35 | 70 |

E **il resto non è legabile**: sono i valori per cui un token semantico **non
esiste**. Verificato per scope su tutto il file:

| valore | candidati con lo scope giusto | semantico? |
|---|---|---|
| radius 999 | `.Primitives::radius/full`, `Semantic::radius/full` | ✅ `radius/full` |
| radius 8 | `radius/1`, `radius/default`, `component/main/radius`, `tab/indicator/radius`, `component/input/otp/gap` | ✅ `radius/default` |
| radius 16 | `radius/2`, `radius/large` | ✅ `radius/large` |
| **radius 32** | solo `.Primitives::radius/4` | ❌ **manca il semantico** |
| **radius 5 · 30 · 3 · 100** | nessuno | ❌ **manca il token** |
| stroke 1 | `stroke/2`, `stroke/default`, + 4 token di componente per modo | ✅ `stroke/default` |
| **stroke 1.5 · 3** | nessuno | ❌ **manca il token** |

> **La regola che disambigua non è il valore: è il tier.** Fra i candidati di uno
> stesso numero quello giusto è il **semantico** — un componente consuma semantici
> o token di componente, mai primitivi, e mai il token di un *altro* componente.
> Dove il semantico non esiste non si lega niente: è un buco da colmare, e
> inventare un legame lo nasconderebbe.

### Due terzi dei «letterali» non disegnano niente

Su Containment **6.607 letterali su 8.465 erano `strokeWeight` su nodi senza
vernice**; su Section 3.940. Figma mette `strokeWeight = 1` di default su ogni
frame, `strokes` vuoto compreso. Contarli è contare rumore: *si misura il valore
effettivo, non quello dichiarato.*

---

## 3. Dove i letterali sono veri: padding e gap

Questa parte del censimento **è valida** — `paddingLeft`/`itemSpacing` compaiono
in `boundVariables` col proprio nome, quindi il conteggio non ha il difetto di
sopra. E qui il numero è grosso: su Section **2.162** e su Containment **1.558**
valori di spaziatura non legati.

Ma **non sono automatizzabili**, ed è la ragione per cui non li ho toccati: lo
stesso numero ha troppi candidati, e la scelta dipende dal **ruolo**, non dal
valore. `itemSpacing = 16` propone `component/card/detailed/advantage-padding-top`,
`component/card/detailed/padding-h`, `component/card/default/panel-padding`,
`spacing/2` — e tre di questi sono token di *altri* componenti, quindi sbagliati
per costruzione su una famiglia diversa.

Le famiglie con più spaziature sciolte, da cui conviene partire una alla volta:

| Containment | | Section | |
|---|---|---|---|
| `Card/detailed/bg` | 194 | `.building-blocks/abstract-advantage` | 278 |
| `.building-blocks/card/details-content` | 166 | `carousel-services` | 263 |
| `Card/trendy/single` | 109 | `hero/intro` | 230 |
| `Card/call/default` | 107 | `banner-campaign` | 219 |
| `Card/bg/default` | 102 | `Footer` | 204 |

Il lavoro giusto è **per famiglia**: si misura dal DOM che cosa porta quella
spaziatura nel kit, e o esiste già un token di componente per quel ruolo, o si
crea con la riga di `core.css` nella descrizione. È il ciclo che il progetto già
fa — non un'operazione di massa.

---

## 4. E i letterali sulle pagine d'esempio? Non ce ne sono

Misurato sulla page «Pagine di esempio», 94.674 nodi:

- **272 letterali su 222 frame grezzi di composizione**, di cui 236 `strokeWeight`
  (senza vernice) e il resto sono i **gutter della tavola** (`itemSpacing` 120 e
  200): non sono valori di design;
- **zero override numerici sulle istanze**.

Cioè: la composizione delle pagine è pulita, e ogni letterale che si vede
*renderizzato* su una pagina d'esempio viene dal main. **Il difetto sta un tier
più giù**, e va corretto lì — dove una correzione vale per tutte le 200 bande
insieme.
