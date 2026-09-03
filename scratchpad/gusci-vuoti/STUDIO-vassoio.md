# I componenti invisibili in libreria: studio (03/09)

Richiesta dell'utente: *«ci sono tanti commenti (vecchi e nuovi) aperti, tanti
dicono la stessa cosa. I componenti "invisibili" forse dovrebbero essere tutti su
layout, con un cartiglio particolare che li renda "visibili", studia come.»*

## I commenti dicono una cosa sola, e lo dice un commento

**145 radici aperte su 504**, di cui **70 scritte oggi**. Raggruppate per testo:

| testo | n |
|---|---:|
| «sfondo» (+ «sfodno», «manca sfondo», «sistemare sfondo», «mettere sfondo», «perché sfondo grigio?», «centrare e mettere su sfondo», «bianco o trasparente?») | **~40** |
| «tagliato» (+ «tagliato e senza sfondo») | **12** |
| «collocare» · «dovrebbero essere in layout» | **7** |
| «sicuri sia un public component?» · «sicuri non sia un bb?» | **4** |
| il resto (spaziature, font, singoli) | ~82, quasi tutti del 2024 |

E uno dei pin lo dichiara: **«sfondo (vale ovunque)»**. Non sono quaranta casi,
è **una decisione** presa una volta.

## L'anatomia, e dove cade il difetto

Le sezioni di libreria hanno la forma:

```
FRAME «<Sezione>»              padding 70/40/40/40
  _Status · Divider · Title
  FRAME «blocco — <TIER> · <nome>»   fill = colore del tier
    Frame 1 → testata: pill (COMPONENTE / BUILDING BLOCK / ATOM) + titolo + filo
    Frame 2 → corpo (H, gap 24)
      col  ← IL CAMPIONE          nessun fondo, clipsContent: true
      col  ← la descrizione       FIXED 380
```

Proiettando i pin, i «sfondo» cadono quasi tutti sul **primo `col`** — il
contenitore del campione — e i «tagliato» su nodi che quel `col` ritaglia.

**Censimento su dieci page** (`col` figlio di `corpo`):

| | n |
|---|---:|
| contenitori di campione | **416** |
| che **ritagliano** | 395 |
| **senza fondo** | 404 |
| con un figlio che **sborda davvero** | 9 (tutti su Card, `bg` Δ=82 in larghezza) |
| campioni in cui **non dipinge nulla** (né il nodo né i figli) | **44** |

E per fondo del campione: **347 trasparenti · 58 bianchi** · 4 chiarissimi ·
8 colorati · 1 immagine.

> **Il trasparente è la norma, non l'eccezione: l'82 % dei campioni non dipinge
> il proprio fondo**, ed è corretto — un bottone dipinge dentro, il suo frame
> radice no. Quello che manca non è un fondo *al componente*: è un **piano di
> appoggio** che dica dove il componente comincia e finisce.

## La proposta: il vassoio del campione

Il primo `col` di ogni `corpo` diventa un **vassoio dichiarato**:

| proprietà | valore | perché |
|---|---|---|
| fill | **scacchiera 16×16** (`#ffffff` / `#f2f2f4`) in `TILE` a 0,5 | è la convenzione universale per «qui non c'è niente»: risponde da sola a «è bianco o trasparente?», che è la domanda scritta due volte nei commenti |
| stroke | 1px `utility/border/color`, `INSIDE`, **tratteggio 4/4** | il perimetro del campione si vede anche quando il componente è bianco |
| padding | 16 | il campione non tocca il bordo |
| radius | 4 | distingue il vassoio dal componente, che ha i raggi del kit |
| `clipsContent` | **false** | chiude i «tagliato» senza toccare le misure |

Il tratteggio e la scacchiera sono **arredo della documentazione**, non design
di prodotto: appartengono alla corsia `.Documentation` come i cartigli.

**Prova eseguita** su `Section › Social` (2 blocchi): i due campioni passano da
52→84 e 48→80 di altezza (i 32 del padding) e la sezione **non cambia**
(1067 prima e dopo, perché il `col` della descrizione è più alto). Nello
screenshot la scacchiera si vede **attraverso** `social-bar`, che è trasparente,
e il tratteggio ne dà il perimetro.

## Che cosa NON risolve, e va deciso a parte

- **«dovrebbero essere in layout» / «collocare» (7 commenti).** Il vassoio rende
  visibile un componente; non dice se sta nella page giusta. I 44 campioni che
  non dipingono nulla sono di due specie diverse:
  - **gusci strutturali** — `.layout-content`, `.layout-content-wrap`,
    `content-editable-area`, `form-fieldset`, `toggle-group`: questi sì, il posto
    è **Layout**, ed è la proposta dell'utente;
  - **componenti veri senza fondo** — `breadcrumbs`, `tab`, `.carousel-arrow`,
    `.carousel-dots`, `building-block-link-lever`, `.icon-link-*`: restano dove
    sono, e il vassoio basta.

  La lista completa è nel censimento; lo spostamento è una decisione di
  tassonomia e va presa prima di eseguirla.
- **«sicuri sia un public component?» (4).** È la domanda del tier, e la risposta
  la dà il predicato già scritto in `CLAUDE.md`: *lo usa l'utente?* — figlio
  diretto di uno SLOT, oppure composto direttamente in pagina. Si misura, non si
  giudica.
- **I 9 sbordamenti veri di Card** (`bg` Δ=82): il campione è più largo della
  colonna perché l'asset di sfondo è 1140. Con `clipsContent: false` si vedrà
  tutto, e la colonna va allargata o il campione ridotto — da guardare caso per
  caso.

## Costo

416 contenitori, una passata sola, **zero effetti sulle 204 pagine d'esempio**
(l'arredo di libreria non le tocca). Il rischio è di vocabolario visivo, non di
fedeltà: per questo la prova sta su una sezione sola e la passata completa
aspetta il via libera.
