# Il gate degli assi che non dipende dal token (06/09) — `check_template_variants.mjs`

## Perche' esiste

`check_template_enums.mjs` fa la stessa domanda — *i `getEnum` dei template combaciano con
gli assi variante dei set?* — leggendo `scratchpad/component-props-ricco.json`, che si
rigenera **solo con `FIGMA_TOKEN` in ambiente**. Il 06/09, senza token, quel dump era fermo
al 04/09 e i due gate erano **rossi**:

- `check_template_enums`: «`Margin` CHIAVI MORTE: responsive» — falso, il valore era vivo;
- `check_template_props`: sette «property letta ma non dichiarata» (`Subtitle`, `columns`,
  `show-bubbles`, `show-bg`, `container`…) — sono le **rinomine degli italianismi del
  03/09**, gia' recepite dai template e non dalla fotografia.

> **Un gate che legge un dump stale non e' silenzioso: e' verde** — cosi' dice la voce 19 di
> `RESIDUI.md`, e descrive il caso in cui la fotografia e' *piu' vecchia del difetto*. Qui il
> caso e' l'opposto e costa uguale: **rosso per la fotografia**, cioe' un rosso che nessuno
> puo' leggere. In tutte e due le direzioni la diagnosi e' la stessa — *il confronto non e'
> col file, e' con una fotografia*.

Il rimedio non e' un gate migliore, e' una **sorgente che si rigeneri con gli strumenti che
si hanno**: `tools/dump_varianti.js` fotografa gli assi dal Plugin API in due corse di
`use_figma`, e `check_template_variants.mjs` confronta.

⚠ Copre **meta'** della domanda: gli assi variante. La meta' «property dichiarate contro
property lette» (BOOLEAN, TEXT, INSTANCE_SWAP) resta a `check_template_props.mjs` e al dump
REST — cioe' al token. La voce 19 non si chiude qui.

## Che cosa ha trovato

Prima corsa: **27 problemi**. Dopo le correzioni del giro: **14**, piu' 5 template il cui
`// url=` punta a un nodo che non risolve.

⚠ E la prima corsa ne conteneva **13 falsi positivi**, tutti della stessa forma: il mio
estrattore di chiavi cercava `chiave:` **a inizio riga**, quindi su un oggetto scritto su una
riga sola (`{ lg: 'lg', md: 'md', sm: 'sm', xs: 'xs' }`) ne leggeva **una su quattro** e
riportava tre «valori non mappati» inesistenti. *Un censimento che accusa il 50 % della
popolazione sta descrivendo il proprio predicato* — ottava volta in questo file, e la
calibrazione e' costata un caso aperto a mano.

### Chiuse in questo giro

| | |
|---|---|
| `button-text-default` · `button-text-on-intro` `[Icon Position]` | chiave `default` MORTA, valore `leading` non mappato → `iconPosition === 'leading'` sempre falso, **l'icona in testa non veniva emessa mai** |
| `button-text-default` `[Margin]` | mancava `responsive`, e `none` emetteva `m-0` a sproposito |
| `atom-button-group-chip-single` | `// url=` a un **fantasma** (`9187:14833`, `parent: null`) → vivo `18462:10174`, property identiche |
| `media-trendy-background` | fantasma `8847:24784` → vivo `18462:11680` |
| `advantage-detail-spec-boxed` | fantasma `3159:56454` (col vecchio prefisso `building-block-`) → vivo `18462:11905` |

> **Un `// url=` puntato a un fantasma non da' errore**: il nodo risolve, ha le property
> giuste, il template compila. Semplicemente non e' il componente che qualcuno usa — e nessun
> gate che parta dal codice lo vede, perche' per costruzione guarda solo cio' che il codice
> cita. Lo trova solo il confronto con gli assi **vivi**, che parte dall'altro lato.

### Aperte, misurate (14)

**Asse assente** — il template legge un `getEnum` su una property che il set non ha piu':
`card-simple-icon [Icon Position]`, `tile-content [expanded]` e `tile-default [layout]` (⚠ i
due assi sembrano **scambiati** fra i due set), `figure-table [bordered]`,
`box-message-large [breakpoint]`, `lever-strip [alignment]`, `abstract-default-12col`,
`abstract-my-poste` e `abstract-registrazione-prelogin` `[pattern]`, `pill-showcase [focus]`.

**Chiave morta**: `atom-pill-showcase-image [asset]` mappa `02`, il set ha solo `01`.

**Valori non mappati**: `button-icon [Size] responsive` (⚠ nel kit `.btn-icon` compare **una
volta sola**, `btn btn-icon btn-xs btn-primary`, mai con `btn-responsive`: che cosa debba
emettere va misurato, non indovinato), `slider [value] 25, 75`, `atoms-social-icons
[social-media] instagram, mail`.

**Nodo che non risolve** (5): `abstract-default-6col` (zero istanze, gia' proposto per il
ritiro il 03/09) e i quattro `carousel-h-scroll-*`, che **si dichiarano gia'** come puntati a
id morti e chiedono di non essere ripuntati a caso.
