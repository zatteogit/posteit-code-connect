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

### 3. `header/pubblica` — ✅ chiuso (2026-07-30)

La diagnosi del documento era imprecisa: lo «schema estraneo» erano **tre variabili
locali cancellate ma ancora legate** (`color/interactive/background/light` #f2f8ff,
`color/surface/brand/secondary` #0047bb, `menu-icon-bg` — quest'ultima **modale per
breakpoint**: trasparente a xs, `#fff47e` altrove, kit-esatta). Irraggiungibili da
ogni picker, non da rinominare: **recuperate** ricreandole nella grammatica del file
— `semantic/color/display/surface/light` (alias `ice-blue/97`),
`semantic/color/display/surface/brand-secondary` (alias brand book `pantone-2728-c`,
come fa `display/surface/brand`), `component/header/menu-icon/bg` in Breakpoint coi
valori per modo copiati verbatim. Sei ripuntamenti (due alla sorgente nei main
`brand/logo/posteitaliane` e `.atom/main-menu-item`, più un override d'istanza
scovato dal test id-figlio≠id-main), e una correzione kit-esatta: l'icona account da
`Illu_Cross/Nero` #1a1a1a a `icon/neutral` **#1a1c1e** (core.css 8434). Censimento di
chiusura: 0 deleted-still-bound, 0 remoti su nodi propri, 0 dangling; geometrie
invariate; i remoti restanti stanno tutti dentro istanze brand/icone, dove la regola
li vuole. Render verificato contro la tabella del kit (fedbar `#f2f8ff` r.8206,
navbar `#eedc00` r.8417).

### 4. Debito strutturale visibile agli utenti — ✅ chiuso (2026-07-30)

Il censimento ha raffinato la diagnosi: le legature per-nodo non erano ad-hoc,
puntavano a **token semantici di tipografia vivi** (Breakpoint,
`semantic/typography/body/*`). Mancava solo il portatore. Creati **tre text style
che legano gli stessi token** — `component/table/caption` (600, 16/24),
`component/table/caption-body` (400, 16/24), `component/table/figcaption-bottom`
(400, 16/22 = kit r.11838) — e vestiti sui 12 nodi sorgente (5 varianti figcaption
+ `.atom/table/caption`); le istanze in `Figure/Table` e `Table/Default` ereditano.
Modalità per breakpoint preservata per costruzione (stessi token, portatore nuovo).
Ripuliti **11 fill bianchi non legati** dai gusci (`Caption`, `Rows`, `Table`,
`Figcaption` — il kit li dichiara trasparenti), scovando anche i due di striped e
hover che il primo censimento non aveva elencato. Verifica: geometrie identiche su
4 set, 12/12 con style, zero gusci residui, screenshot conforme.

### 5. Pagine → frame ⬅ prossimo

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
- **La famiglia header ha altri ghost main**, censiti nel capitolo 3 e non toccati:
  `main-header-DTO` (42 istanze), `header/privata/xs` (17),
  `header/VOL-dispositive-preventivi/xs` (12), più due accordion-header. Stessa cura
  del capitolo 1: `page.appendChild(main)`.
- **Cercare altri usi delle tre variabili cancellate** fuori da `header/pubblica`:
  il censimento del capitolo 3 copriva il solo set (i main `.atom/main-menu-item` e
  `brand/logo/posteitaliane` sono stati corretti alla sorgente, quindi i loro
  consumatori sono a posto ovunque; ma altri nodi del file potrebbero legare
  direttamente gli id cancellati).
- `header/pubblica`: il tema resta un asse aperto — il kit ha `.mode-dark` per la
  navbar (testo `#fff`, righe 8430–8579) e l'header non ha modi; valutare in un
  capitolo tema dedicato, non è internalizzazione.
- Code Connect: 275 template pronti, mai pubblicati con `send_code_connect_mappings`
  (dipende dal Parcheggio n. 7).
