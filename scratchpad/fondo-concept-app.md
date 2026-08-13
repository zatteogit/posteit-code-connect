# Il fondo azzurrino di `.concept-app` (13/08) — segnalazione dell'utente

Rilievo: «controlla il background azzurrino di form». **Le quattro pagine `form` erano
giuste**; il difetto era accanto, su MyPoste.

## Il kit, misurato dal DOM su 8 pagine × 4 larghezze

Il colore è **`#F2F8FF`** e sta su `#content-abstract.concept-app` (`core.css:8663`), senza
media query. A xs la cascata lo rimette in gioco tre volte:

| regola | riga | effetto a xs |
|---|---|---|
| `#content-abstract.concept-app` | 8663 | **#F2F8FF** (base, tutte le bande) |
| `…:not(:has(.abstract-cart))` | 12889 | **trasparente** |
| `….mode-reverse` | 12895 | **#F2F8FF** di nuovo |
| `….mode-reverse.mode-xs-basic` | 12921 | **trasparente** di nuovo |

Più un quinto carrier che non è `concept-app` affatto: **`.bg-cyan`** (`core.css:8032`,
`#f2f8ff !important`), che su `assistenza-recupero-credenziali` tiene il fondo a xs pur non
avendo né carrello né `mode-reverse`.

Esito misurato (`xs / sm·md·lg`):

| pagina | classi rilevanti | kit |
|---|---|---|
| `form-01` `form-02` `form-privacy` | `concept-app` | trasparente / blu |
| `form-esito-01` | `concept-app` + **`hidden-xs hidden-sm`** | blocco **alto 0** a xs·sm / blu |
| `vol-01` | `concept-app` + `.abstract-cart` | blu / blu |
| `assistenza-recupero-credenziali` | `concept-app bg-cyan` | blu / blu |
| `index` (MyPoste) | `concept-app mode-reverse` | blu / blu |
| `profilo` | `concept-app mode-reverse mode-xs-basic` | trasparente / blu |

## Figma: tre difetti, nessuno sulle pagine `form`

- **`index · MyPoste`** — `abstract/my-poste` era **bianco** (`color/display/surface/default`)
  a xs, sm e md, e blu solo a lg. Tre bande su quattro sbagliate.
- **`profilo`** — `abstract/default-12col` non aveva **nessun fondo** a nessuna banda; il kit
  lo vuole blu da sm (a xs `mode-xs-basic` lo spegne, e lì Figma era già giusto per caso).
- **`assistenza-recupero-credenziali`** — il colore era giusto ma il token no:
  **`color/display/surface/light`**, che è ancorato alla **fedbar dell'header**
  (`#content-fedbar`). Stesso `#F2F8FF`, ruolo diverso.

Corretti tutti e 12 i nodi su `color/display/surface/evidence`, **altezze invariate** su
tutte e 200 le bande — un fondo non muove un pixel, ed è la ragione per cui il cancello delle
altezze non poteva trovarlo e l'utente sì.

> **Tre variabili del file valgono `#F2F8FF`** — `surface/evidence`, `surface/recommended`
> (`.box-recommended`) e `surface/light` (fedbar) — e ognuna ha la sua ancora. Non sono
> doppioni: sono ruoli. Ma proprio per questo **un fondo col token sbagliato rende
> perfettamente e resta invisibile**, esattamente come il `surface/default` sul corpo del
> documento trovato il 12/08. *Un censimento sui valori non trova mai un errore di ruolo.*

> **Il `form-esito-01` che sembrava monco non lo era.** In Figma il blocco `content-abstract`
> **non esiste** a xs e sm: sembrava un pezzo mancante, ed è invece il modello giusto —
> `hidden-xs hidden-sm` lo rende **alto 0** nel kit. Anche il fondo giallo di
> `content-outcome` a xs, che sembrava un colore sbagliato, è il kit al pixel
> (`rgb(238,220,0)` a 414, trasparente da 768). *Prima di chiamare mancante un blocco, chiedi
> quanto è alto nel kit.*
