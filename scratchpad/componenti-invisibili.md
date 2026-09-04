# I componenti che non rendono, e dove si collocano (03/09)

Nasce da **nove commenti aperti** dell'utente fra il 31/08 e il 02/09 — sei
«collocare», piu' «e' nella page giusta?», «questo va qui?», «rendere
"visibili"» — con la risposta che li lega tutti:

> *«dobbiamo trovare una soluzione per gli elementi invisibili, che sono piu' di
> "layout"»*

## La misura: 11 su 216, e cinque sono gia' al posto giusto

Predicato: la variante di riferimento non ha **nessun discendente visibile con
fill, stroke o testo** — cioe' non porta inchiostro proprio, e cio' che si vede
in un'istanza viene sempre dal contenuto che qualcun altro ci mette.

| page | famiglia | varianti | note |
|---|---|---:|---|
| **Layout** | `.layout-body` · `.layout-content-wrap` · `.layout-content` · `.layout-grid-column` · `.layout-grid-row` | 1·1·1·8·5 | **5 su 7 famiglie della page** |
| Containment | `content-editable-area` | 1 | pinnata «questo va qui?» |
| Input | `form-fieldset` | 2 | pinnata «collocare» |
| Navigation | `tab-panel` · `tab-content` | 2·1 | pinnate «collocare» |
| Navigation | `offcanvas-item` · `offcanvas-panel` | 1·4 | pinnate «collocare» |

**L'affermazione dell'utente e' verificata**: gli invisibili sono **11** e la page
`Layout` ne contiene **5**; gli altri **6** stanno sparsi — e sono esattamente i
sei che ha pinnato. Il censimento non ha aggiunto nemmeno un caso che lui non
avesse gia' visto, il che dice che il rilevatore giusto qui era l'occhio.

## Ma «invisibile» sta per DUE cose, e le due chiedono risposte diverse

- **Strutturale** — non porta inchiostro **in Figma** perche' e' un contenitore:
  un `<fieldset>`, un `.tab-content`, una `.row`. Nel kit **si rende
  eccome**, semplicemente non dipinge nulla di suo. Sono gli 11 qui sopra.
- **`sr-only` nel kit** — dipinge in Figma, e **il kit lo nasconde**:
  `.carousel-indicator` (`clip: rect(0,0,0,0)`, misurato il 28/08), i 151 skip
  link, il testo dei puntini slick. Qui l'invisibilita' e' un **fatto del kit**,
  non una proprieta' del modello.

⚠ `.carousel-indicator` e' pinnato «collocare / invisibili» insieme agli altri, e
**non compare** nel censimento: ha un fill, quindi in Figma rende. Appartiene alla
seconda classe. *Due popolazioni che l'utente chiama con la stessa parola, e un
censimento costruito su una delle due definizioni ne perde meta' senza fallire.*

## Le tre forme possibili, e cosa costano

1. **Spostare i sei in `Layout`.** Riunisce la classe in un posto solo. ⚠ Ma
   `tab-panel` e `tab-content` appartengono alla famiglia `tab`, e `offcanvas-*`
   a `offcanvas`: spostarli spezza due famiglie in due page, che e' il difetto che
   il file evita da sempre (*il secondo segmento nomina la famiglia, non chi la
   ospita*).
2. **Lasciarli e MARCARLI.** Il cartiglio dichiara gia' il tier; si aggiunge il
   fatto che il componente non dipinge — ed e' cio' che la **scacchiera** del
   sample tray fa gia' per i campioni che rendono chiaro. Costo: nessuno spostamento,
   e la famiglia resta intera.
3. **Marcatore nel nome** (il punto, cioe' atom non pubblicato). ⚠ Ma
   `form-fieldset`, `tab-panel` e `offcanvas-panel` sono **usati negli slot**,
   quindi per il predicato del file sono building block pubblici: il punto li
   toglierebbe dalla libreria pubblicata. Da verificare consumatore per
   consumatore prima di proporlo.

**Non eseguito**: e' una decisione di vocabolario, e le tre non costano lo stesso.

---

## La forma scelta: il layer «anatomia» (decisione dell'utente, 03/09)

> *«Io pensavo a un layer assoluto sul frame del tier con le "guide" e i fill che
> ne rendano visibile l'anatomia»*

Nessuna delle tre che avevo proposto — ed e' migliore di tutte e tre, per una
ragione che vale la pena scrivere: **non sposta e non rinomina, MOSTRA**. Le tre
mie risposte erano tutte di catalogazione (dove metterlo, come chiamarlo); la
domanda vera di chi apre il file non e' «in che page sta» ma «che cosa c'e'
dentro, visto che non vedo niente». E' lo stesso spirito della scacchiera del
sample tray: rendere visibile cio' che non si vede, invece di dichiararlo a parole.

### Prototipo su `form-fieldset` — `scratchpad/anatomia-form-fieldset.png`

Dentro il sample tray, **dopo** il campione (quindi sopra), un FRAME `ABSOLUTE` con
vincoli `STRETCH/STRETCH` senza fill, e dentro **un rettangolo per ogni figlio
diretto di ogni variante**: fill del token `accent/info` (`#0f52e0`) al **7 %**,
tratto **tratteggiato** `[4,3]` 1px `INSIDE` allo stesso token al **55 %**,
raggio 2.

Il risultato mostra i tre box che prima non esistevano per l'occhio: `Legend`,
lo **SLOT** `Content` (vuoto), e il `separator`. E nella variante `legend=sr-only`
la legend e' un box **senza testo dentro** — cioe' il layer non solo mostra
l'anatomia, mostra *la differenza fra le due varianti*, che era invisibile.

⚠ **`figma.util.solidPaint(hex)` con `opacity` impostata PRIMA non sopravvive a
`setBoundVariableForPaint`**: il paint esce pieno. L'opacita' si applica **dopo**,
sul paint gia' legato (`Object.assign({}, p, {opacity})`). Il primo tentativo ha
disegnato sei rettangoli blu pieni che coprivano il campione — e il legame alla
variabile era gia' corretto, quindi nessuna lettura dei `boundVariables` lo
avrebbe detto: si vede solo nel raster.

⚠ E `variable.resolveForConsumer(figma.root)` restituisce **null**: il consumatore
dev'essere un NODO vero. Con `figma.root` l'errore e' un `TypeError` su `.value`,
che non nomina la causa.

**Non ancora applicato agli altri 10** — il prototipo va guardato prima.
