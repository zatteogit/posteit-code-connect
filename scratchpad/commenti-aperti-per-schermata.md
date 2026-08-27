# I commenti aperti, proiettati sulle schermate (26/08)

Direttiva dell'utente: **prima di chiudere una schermata si controlla se ci sono commenti
aperti sopra.** I commenti non stanno nel Plugin API — solo nella REST — quindi:

```
FIGMA_TOKEN=… python3 tools/gate/commenti.py --nodi     # radici aperte, per node_id
FIGMA_TOKEN=… python3 tools/gate/commenti.py --json out.json
```

e poi si **proiettano** i pin: `client_meta` dà `node_id` + `node_offset`, si somma
l'offset al box del nodo e si scende finché si trova il frame `<slug> — <banda>`.

Stato al 26/08: **475 commenti**, 362 radici (**77 aperte**, 285 risolte), 113 risposte.
Delle 77 aperte, **11 cadono su un frame di pagina**, 15 su componenti/foundations,
**40 puntano a nodi che non esistono più** (thread storici del 2024-25: il pin resta,
il nodo no — `getNodeByIdAsync` risponde `null`).

| thread | data | schermata | testo | stato schermata |
|---|---|---|---|---|
| 1900834176 | 26/08 | `cerca-mappa — sm` | «mi sembra ci siano ancora problemi» | ✅ chiusa |
| 1900833054 | 26/08 | `hub-scheda — sm` | «sborda ancora» | ⬜ da fare |
| 1900828463 | 26/08 | `bacheca-messaggio — xs` | «qui non manca qualcosa?» | ⬜ da fare |
| 1900178717 | 26/08 | `myposte-index — sm` | «icona ancora sbagliata» | ⬜ riaperta |
| 1897083575 | 24/08 | `glossario — sm` | «verificare correttezza equalizzazione» | ✅ chiusa 26/08 |
| 1897076544 | 24/08 | `carte — sm` | «correggere spaziatura» | ✅ chiusa |
| 1895910471 | 23/08 | `brand — xs` | «check dimensioni» | ✅⚠ gate da rivalidare |
| 1895650889 | 21/08 | `brand — xs` | «verificare filtro» | ✅⚠ gate da rivalidare |
| 1895654595 | 21/08 | `cerca-spedizioni — sm` | «posizione freccia?» | ✅ chiusa |
| 1895654124 | 21/08 | `cerca-mappa — xs` | «importare illu kit» | ✅ chiusa |
| 1895653929 | 21/08 | `cerca-mappa-risultati — sm` | «non sfuma?» | 🔄 in corso |
| **1895656827** | 21/08 | **`cerca-risultati — sm`** | «img?» | **✅ chiusa e risposta il 26/08** |

> **Nove schermate dichiarate chiuse portano un commento aperto.** Non vuol dire che siano
> sbagliate — «aperto non vuol dire azionabile», e alcuni thread sono storici — ma vuol dire
> che il ciclo per schermata le ha chiuse **senza leggere la domanda che c'era sopra**. Da
> oggi il controllo è il passo 0 del ciclo.

Sui componenti (fuori dalle pagine d'esempio), gli aperti recenti sono le foundations —
`Color` ×2, `Spacing` ×2, `Radius`, `Stroke` — più `Buttons`, `Button Groups`, `breadcrumbs`,
`Form - Message`, `applicative`, `list`, `toggles`, `single-button/on-light`,
`input-field/special` ×2, `text-input`, `anteprima — xs 375`.
