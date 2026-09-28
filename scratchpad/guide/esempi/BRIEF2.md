# Esempi «da fare / da evitare» composti (28/09, secondo giro)

Rilievo dell'utente sui thread Figma: sui «?» delle card «da evitare» ha risposto **«non lo vedo»**. Le card
«da evitare» sono ancora senza immagine, perché l'errore che descrivono non si ottiene con le sole property di
un'istanza. Ora `tools/gate/guida.js` sa **comporre** un esempio: più pezzi, override di testi e visibilità,
segnaposto per il contesto. Compito: dare un esempio a **ogni** lato (`fare` ed `evitare`) delle coppie in
`scratchpad/guide/<Page>.json → da_fare.coppie[i]`, e rendere l'esempio **leggibile a colpo d'occhio**:
chi guarda la card deve vedere l'errore senza leggere il testo due volte.

## Il vocabolario di `esempio`

Un esempio è UNA di queste forme (i campi si combinano dentro la stessa forma):

**Istanza** — `{ "set": "<nome esatto>", "valori": {…}, … }`
- `valori`: property del set (VARIANT → stringa fra i valori ammessi, BOOLEAN → true/false, TEXT → stringa). Nomi in `scratchpad/uso/famiglie.json`.
- `modo`: `"xs" | "sm" | "md" | "lg"` — la banda Responsive in cui mostrarla (serve dove la resa cambia con la banda).
- `testi`: `{ "<nome del layer TEXT, o il suo testo attuale>": "nuovo testo" }` — override di un testo interno che non è una property.
- `nascondi` / `mostra`: `["<nome layer>", …]` — spegne o accende un layer interno (anche quelli nascosti).
- `annidati`: `{ "<nome di un'istanza interna>": { "<property>": valore } }` — cambia le property di un'istanza annidata (es. la label del bottone dentro un box).
- `tinte`: `{ "<nome layer>": "#RRGGBB" }` — ricolora un layer (solo per mostrare un errore di colore).
- `larghezza`, `altezza`: ridimensiona l'istanza (per mostrare un errore di misura).
- `riempi: true` (solo dentro `pezzi` verticali): il pezzo prende la larghezza della colonna.

**Composizione** — `{ "pezzi": [ esempio, esempio, … ], … }`
- `direzione`: `"VERTICAL"` (default) o `"HORIZONTAL"`; `gap` (default 16); `allinea`: `"inizio" | "centro" | "fine"` (asse trasversale); `centra: true` (asse principale).
- `larghezza`: la composizione è larga N px (serve per `acapo` e `centra`); `acapo: true` manda a capo i pezzi (solo orizzontale).
- `finestra`: N px — la fila si vede in una cornice larga N che la ritaglia (una fila che scorre); `scosta`: px (negativo = spostata a sinistra) oppure `"centro:<indice>"` per centrare il pezzo n.
- I pezzi possono essere a loro volta composizioni, segnaposto o titoli.

**Segnaposto** — `{ "segnaposto": "Elenco dei movimenti", "larghezza": 480, "altezza": 120 }`: un riquadro grigio con
una didascalia, per il contesto che non è il componente (il contenuto sotto, un form, il resto della pagina).

**Titolo** — `{ "titolo": "Movimenti e saldo", "stile": "heading/title-extralarge-h1" }`: un testo con uno stile di testo
locale del file (nome esatto; default `heading/title-medium-h2`). Serve per il titolo di pagina, un paragrafo, ecc.
Stili utili: `heading/title-extralarge-h1`, `heading/title-medium-h2`, `heading/title-small-h3`, `body/medium/regular`,
`body/small/regular`, `.documentation/note`.

Esempi fatti (guarda `scratchpad/guide/Wayfinding.json`): due voci selezionate in una lista (pezzi verticali di
`list-content-item`), la paginazione sopra un segnaposto «Elenco dei movimenti», le briciole con un titolo diverso
sotto, la fila di lever mandata a capo (`acapo` + `larghezza`), la fila che scorre (`finestra` + `scosta`).

## Regole

- **L'esempio mostra ciò che il testo dice.** Per un «da evitare» si costruisce la configurazione SBAGLIATA; per un
  «da fare» quella giusta, possibilmente con lo stesso contenuto, così le due card si confrontano. **Le due card di una
  coppia non devono essere identiche**: se lo sono, una delle due non dice niente.
- Override e composizioni sono ammessi: è documentazione dell'errore. Non si stacca mai un'istanza.
- Contenuti realistici del sito Poste (labels vere, italiano con apostrofi tipografici `’`), niente «Lorem» o «Button».
- Lo stage è largo al massimo **544 px**: un esempio più largo viene rimpicciolito e diventa illeggibile. Preferisci
  istanze alla misura naturale ≤ 544, oppure `finestra`, oppure una variante `xs`/`sm`.
- Se proprio non c'è niente di onesto da mostrare, `esempio: null` e una riga in `scratchpad/guide/esempi/<Page>.json`
  con `nota` che spiega perché. Deve essere l'eccezione.
- Non cambiare il testo delle coppie, salvo che l'esempio riveli che il testo è falso: allora correggi il testo e
  annotalo nel resoconto.

## Come trovare i nomi dei layer

- `scratchpad/uso/famiglie.json`: per ogni page, sezioni → blocchi → `set` con `id`, `nome`, `property` (tipo, default, valori).
- REST (non consuma la quota del connettore): `T=$(cat /tmp/claude-0/-home-user-posteit-code-connect/0a25a041-66ad-5fea-982b-f3530edd556c/scratchpad/.figma_token)`,
  poi `curl -s -H "X-Figma-Token: $T" "https://api.figma.com/v1/files/h5vaYJomRGgEPKXR1LsfYu/nodes?ids=<id>&depth=8"`
  (l'id del set; i layer nascosti hanno `"visible": false`). Il token non va mai scritto in un file tracciato.

## Esecuzione

1. Modifica `scratchpad/guide/<Page>.json` (solo `da_fare.coppie[*].{fare,evitare}.esempio`).
2. Valida e prepara: `python3 tools/gate/guida_prep.py --dafare "<Page>" > <scratchpad>/guide_run/<Page>_d.js`
   (per le page dove il brief dice «completa», usa `--corto` invece di `--dafare`). Un errore blocca: correggi.
3. Carica lo strumento con ToolSearch `select:mcp__Figma__use_figma`, poi chiama `use_figma` (fileKey
   `h5vaYJomRGgEPKXR1LsfYu`) incollando **alla lettera** il contenuto del file `_d.js`. La chiamata esegue la
   libreria già salvata nel file Figma: se risponde «libreria guida stantia», fermati e riferiscilo. Se solleva
   un errore (layer inesistente, property non ammessa…), la chiamata è annullata per intero: correggi e rilancia.
   Una page per chiamata; non più di una chiamata `use_figma` ogni 5 secondi.
4. Verifica a occhio: trova l'id del capitolo (`chapter · Da fare, da evitare` dentro `guide · <guida>`, per
   esempio con una chiamata `use_figma` di lettura che restituisce solo gli id), poi
   `<scratchpad>/shot.sh 1 <id>` e leggi il PNG in `<scratchpad>/shots/`. Controlla ogni coppia: l'errore si vede? Le
   due card sono diverse? Qualcosa è rimpicciolito, tagliato o sovrapposto? Correggi e rilancia finché non regge.
5. Non toccare altri file, non committare, non modificare `tools/gate/guida.js`, non pubblicare nulla in Figma.

## Resoconto

Per ogni page: quante coppie, quali esempi hai aggiunto (una riga ciascuno), quali restano `null` e perché, testi
di coppia corretti, e gli id dei capitoli rigenerati.
