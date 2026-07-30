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
- **Dal capitolo 2 si lavora per agenti dove possibile**, con modello ed effort
  commisurati al compito: censimenti e letture fan-out ad agenti economici, scritture
  Figma e verifiche al livello alto. Le scritture sullo stesso file restano
  **sequenziali** — due sessioni che scrivono le stesse cose si sovrascrivono (visto
  succedere, ROADMAP «Nota operativa»).

---

## Capitoli

### 1. Liste — ✅ chiuso (2026-07-30)

51 nodi su 51, zero-shift verificato per numero e per schermo; censimento finale a zero
su tutto il file. Link in linea → range col token `component/list/label/link`; voce
intera → `link=yes`; i 2 ghost main `headers/scheda-prodotto/*` riportati sulla tela.
Resta fuori dal capitolo solo il ritiro dei due vecchi componenti (Parcheggio n. 1).

### 2. `button/href` — ✅ chiuso (2026-07-30)

Il censimento ha ribaltato la premessa: `button/href` **esisteva già, locale** — ghost
main `UNPUBLISHED` da 102 varianti con 597 istanze consumatrici (550 Pagine, 47
Section) — quindi niente da costruire: da **portare al tema**. Fatto con la stessa
convenzione dei 7 set già migrati: ri-ancorato su Action in sezione nominata (coi
fratelli `.atom/button-href-group` e il singleton `disabled`), 72 paint delle varianti
`enabled` ripuntati sui token `Theme` (`label`/`label-on-fill`, `icon`/`icon-on-fill`,
`border`, `background`), modi espliciti su tutte le 102 varianti (`On Light`→light,
`On Dark`→dark), hover/active lasciati su Semantic perché theme-invarianti. Ogni
rebinding verificato per **uguaglianza del colore risolto** prima della scrittura
(il cancello ha respinto e fatto correggere due difetti del classificatore), poi
verifica finale 72/72 + screenshot identico. L'asse `Color` è ora **funzionalmente
ridondante**: il dimezzamento è distruttivo e sta nel Parcheggio n. 3.

### 3. `header/pubblica` — internalizzare i token estranei ⬅ prossimo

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

- Skill `figma-code-sync`: aggiornata con le 5 trappole del capitolo liste (compresa
  l'append che evapora nei ghost main); la copia a livello utente non sa delle
  modifiche fatte qui (sincronizzare).
- I 4 ghost main `card/detailed/default/*` restano ghost (i 2 `headers/…` sono stati
  riportati sulla tela nel capitolo 1): decidere se riportare anche loro o ritirarli —
  collegato al Parcheggio n. 1.
- `060a-pin-drop-m` e `500a-cap-c`: nello sprite senza template, e non è una lacuna
  (nessuna pagina li rende).
- **`button/href` non ha lo stato `disabled`**, che il kit definisce (core.css
  10341–10372) — e la spia è il singleton `button href/secondary/button/xs/disabled/…`
  con 44 istanze: qualcuno l'ha dovuto forcare. Aggiungere le varianti `disabled`
  (non distruttivo) e riassorbire il singleton.
- **`button/href` secondary On Light non ha il fondo `#fff`** che il kit dichiara
  (10050) e che `button/default/on-light` binda a `Theme/surface`: oggi è
  trasparente. Su tela bianca è invisibile, dentro le composizioni no: va valutato
  sulle 597 istanze prima di dipingerlo.
- I 4 ghost main `card/detailed/default/*` restano ghost anche dopo il capitolo 2.
- Code Connect: 275 template pronti, mai pubblicati con `send_code_connect_mappings`
  (dipende dal Parcheggio n. 7).
