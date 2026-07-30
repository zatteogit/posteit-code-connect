# Piano di lavoro

Il documento che governa l'ordine. Si lavora **un capitolo alla volta**: si apre, si
chiude secondo la definizione di fatto, si passa al successivo. Tutto ciò che emerge
lavorando e non appartiene al capitolo aperto va in **Backlog**, non si fa al volo.

## L'obiettivo, in una riga

Un file Figma **allineato graficamente al kit HTML** (`kit_posteit_current/`), che è ciò
che alimenta il CMS in produzione: aspetto e comportamenti responsive si copiano da lì.
Dove Figma può fare meglio del kit — l'impianto a token è l'esempio — lo si fa, ma la
resa a schermo la detta il kit.

## Definizione di fatto (per ogni capitolo)

Un capitolo è chiuso quando ciò che è stato prodotto:

1. è **identico graficamente e nei comportamenti** a quello che c'è nel kit;
2. è **ordinato** — si vede bene sulla tela, page e sezioni al posto giusto;
3. è **usabile bene dagli utenti Figma** — property sensate nel pannello, componenti
   trovabili negli Assets, niente trappole silenziose;
4. la verifica è **per numero e per schermo**: censimento prima/dopo + screenshot
   contro il render del kit.

Se una delle quattro non regge, il capitolo non è chiuso.

## Regole d'ingaggio

- **Niente deviazioni.** Se lavorando emerge un difetto fuori capitolo, si annota in
  Backlog e si prosegue. Anche i miglioramenti alle skill si annotano e si fanno a
  capitolo chiuso.
- **Le decisioni distruttive o senza risposta nel kit** vanno nel Parcheggio decisioni,
  non bloccano il capitolo: si chiude il chiudibile e si dichiara il resto.
- Il metodo operativo resta quello della skill `figma-code-sync`: censire → cambiare →
  ricensire → schermo.

---

## Capitoli

### 1. Liste — chiudere ⬅ prossimo

Restano 5 contenitori su 51 (vedi `INTERNALIZZAZIONE.md`, «Fatto: Pagine, 46 su 51»):

- 3 con **link in linea** nel testo (`3068:30939`, `3070:41475`, `3070:49228`);
- 2 ghost main `headers/scheda-prodotto/base/{sm,xs}` con una **voce-intera-link**.

Il kit è chiaro (`a { color: #0047bb }`, underline solo da contesto o hover), quindi la
modellazione si decide qui, non al team: voce-intera-link → `link=yes`; link in linea →
override di range sull'istanza col token `component/list/label/link`, documentato come
limite del componente. Chiudere anche l'incoerenza dei tre-sottolineati-su-quattro.

### 2. `button/href` — costruire coi modi

102 varianti nell'esterno, con `Color: On Light | On Dark` modellato come variante.
Costruito ora, con la collection `Theme` già adottata, nasce con metà delle varianti.
È l'ultimo pezzo della famiglia bottoni che manca all'interno.

### 3. `header/pubblica` — internalizzare i token estranei

I suoi colori vengono da uno schema di nome esterno (`color/primary/90`,
`color/interactive/…`): non è icona né illustrazione, quindi per la regola va interno.
È anche ciò che oggi lo rende irraggiungibile dal tema.

### 4. Debito strutturale visibile agli utenti

- La tipografia di `.atom/table/figcaption` scavalca il carrier (nessun text style,
  cinque proprietà per nodo).
- I contenitori che dipingono dentro `Figure/Table` (fill bianchi su frame e slot).

Non cambia la resa su fondo bianco, ma viola il punto 3 della definizione di fatto.

### 5. Pagine → frame

La decisione è già presa (PR #1): i 30 elementi della page Pagine sono composizioni e
vanno resi frame. Capitolo grande, da fare per famiglie con la stessa disciplina
baseline → trasformazione → verifica.

### 6. Verifica responsive per famiglia

Confronto sistematico dei comportamenti ai breakpoint contro il kit (i modi `sm/md/lg`
contro le media query di `core.css`), famiglia per famiglia, con misura a soglia−1 e
soglia. Chiude l'obiettivo «comportamenti», non solo «aspetto».

---

## Parcheggio decisioni (team / distruttive)

Non bloccano nessun capitolo; vanno decise fuori, e ognuna ha già la sua scheda in
`HANDOFF.md` §4:

1. Ritiro di `.atom/list/item-container` (main orfano **pubblicato**).
2. Instradamento `single-button/on-light` (81 istanze): interno diviso in tre o
   unificato — la resa non decide, è modellazione.
3. Ritiro dei sette set `on-dark` (distruttivo, dopo migrazione dei consumatori).
4. Collisione di numerazione delle icone social (`503a`–`507a`).
5. Convenzioni di nome (~30 casi) e rinomina `button/text/on-white`/`on-light`.
6. `CTA`, `Link-switch`, `back-sm-xs`, `card/dashboard`, `list-link/item`: interno
   equivalente o da costruire.
7. **Pubblicazione** della libreria (niente è pubblicato; decisione umana).

## Backlog

Annotazioni raccolte lavorando, da fare a capitolo chiuso o mai:

- Skill `figma-code-sync`: già aggiornata con le 4 trappole del capitolo liste; la
  copia a livello utente non sa delle modifiche fatte qui (sincronizzare).
- I 6 ghost main scoperti (4 `card/detailed/default/*`, 2 `headers/…`) non stanno su
  nessuna page: decidere se riportarli sulla tela o ritirarli — collegato al
  Parcheggio n. 1.
- `060a-pin-drop-m` e `500a-cap-c`: nello sprite senza template, e non è una lacuna
  (nessuna pagina li rende).
- Code Connect: 275 template pronti, mai pubblicati con `send_code_connect_mappings`
  (dipende dal Parcheggio n. 7).
