# Piano di lavoro

Riscritto il 30 luglio 2026: il programma a capitoli lascia il posto a un
**programma a cicli**. Prima le fondamenta, portate a perfette; poi le categorie
di componenti, una alla volta, sempre con lo stesso ciclo. Tutto ciò che emerge
lavorando e non appartiene al ciclo aperto va in **Backlog con costo e priorità**,
non si fa al volo.

## L'obiettivo, in una riga

Un file Figma **allineato graficamente al kit HTML** (`kit_posteit_current/`), che è
ciò che alimenta il CMS in produzione: aspetto e comportamenti responsive si copiano
da lì. Dove Figma può fare meglio del kit — l'impianto a token è l'esempio — lo si
fa, ma la resa a schermo la detta il kit.

**La dottrina, precisata il 30/07:** il kit è verità per la **resa finale**; per
tutto il resto — tokenizzazione, struttura, organizzazione — si **media** fra il
parallelismo Figma/codice e l'uso pratico di Figma. E siamo in **refactoring
dichiarato**: si cancella ciò che va cancellato, pubblicato o no.

**Gerarchia di priorità, dettata dal team il 30/07 (discussione bottoni href):**
1. **l'aspetto grafico** (resa identica al kit);
2. **la praticità d'uso della library** per chi disegna;
3. il parallelismo col codice (Code Connect, markup) è **al servizio dei primi
   due, non comanda**: non deve mai costare complicazione d'uso in Figma.

## Il ciclo, uguale per ogni categoria

Prerequisito di tutto: **fondamenta perfette** (Ciclo 0). Poi, per ogni categoria:

1. **Componente per componente, contro il codice** — cosa sistemare, cosa togliere,
   cosa aggiungere. Il kit decide.
2. **Contro i criteri della skill** — token, tier, proprietà, descrizioni, slot,
   naming, scoping: tutto ciò che `figma-code-sync` sa misurare.
3. **Verifica visiva responsive contro il kit** — i modi contro le media query di
   `core.css`, misurando a soglia−1 e soglia.
4. **Ordine della tavola per la consultazione** — sezioni, lane, nomi negli Assets:
   il file deve essere consultabile, non solo giusto.
5. **Chiusura** — backlog aggiornato (costo e priorità sulle voci nuove),
   retrospettiva della skill: le trappole incontrate nel ciclo si annotano e, **se
   serve**, la skill si aggiorna e si rifà l'handoff. La skill sta in
   `.claude/skills/figma-code-sync/` ed è una **copia** di quella a livello utente:
   dopo ogni modifica **si sincronizzano** (`cp` in entrambe le direzioni no —
   il repo è la sorgente), altrimenti divergono in silenzio.

**Retrospettiva del riordino (30/07).** Cinque voci aggiunte alla skill: la gerarchia
del pannello Assets e l'ordine alfanumerico delle page (`library-surface.md` §3); «zero
riferimenti» è una claim sui portatori interrogati, e il reparenting invalida ogni
censimento per page (§1); il censimento che risolve gli alias mente sul livello
successivo, e il rilevatore di nomi-tautologici spara sui punti zero (§6a); la regola
del prefisso di tier e la direzione degli alias quando si ricrea in un'altra collection
(§5); e la ricetta **componente → frame**, che l'API non offre (§6d).

→ categoria successiva.

## Definizione di fatto (immutata)

Un ciclo è chiuso quando ciò che è stato prodotto:

1. è **identico graficamente e nei comportamenti** a quello che c'è nel kit;
2. è **ordinato** — si vede bene sulla tela, page e sezioni al posto giusto;
3. è **usabile bene dagli utenti Figma** — property sensate nel pannello, componenti
   trovabili negli Assets, niente trappole silenziose;
4. la verifica è **per numero e per schermo**: censimento prima/dopo + screenshot
   contro il render del kit.

## Regole d'ingaggio (immutate)

- **Niente deviazioni.** Ciò che emerge fuori ciclo va in Backlog, con costo e
  priorità stimati nel momento in cui emerge.
- **Le decisioni distruttive o senza risposta nel kit** vanno nel Parcheggio
  decisioni, non bloccano il ciclo.
- Il metodo operativo resta quello della skill `figma-code-sync`: censire →
  cambiare → ricensire → schermo.
- **Uso degli agenti, commisurato al compito** (deciso il 30/07):

  | Lavoro | Chi | Modello |
  |---|---|---|
  | Letture del kit — valori, selettori, righe | agente `Explore` | `sonnet` |
  | Censimenti Figma read-only, uno per page o collection | agenti in fan-out, **in un solo messaggio** | `sonnet` |
  | Giudizi: chi ha ragione, quale token, quale scope, cosa togliere | **loop principale** | alto |
  | **Scritture Figma** | **solo loop principale, sequenziali** | alto |

  Tre regole che rendono la delega sicura:

  1. **L'`Agent` tool non ha un parametro di effort**: l'effort si dosa
     **scegliendo il modello e restringendo il prompt**. Un prompt che chiede
     numeri costa poco; uno che chiede pareri costa e non serve.
  2. **Gli agenti restituiscono dati verificabili** — valori, `file:riga`,
     conteggi — **non conclusioni**. Il giudizio resta al loop principale, che è
     l'unico a conoscere il criterio (kit per la resa, mediazione per il resto).
     Un agente che conclude va ricontrollato, non creduto.
  3. **Mai due agenti che scrivono sullo stesso file Figma.** Il divieto è sulla
     **concorrenza**, non sulla delega: **un solo** agente che scrive, mentre il loop
     principale non scrive, è sicuro — ed è come è stato fatto il redesign di
     Foundations. Due sessioni che scrivono le stesse cose si sovrascrivono (visto
     succedere).
  4. **Chi delega una scrittura Figma deve dare un cancello di accettazione
     numerico.** Nel caso di Foundations: contare i nodi con `boundVariables` e i
     paint con `boundVariables.color` prima e dopo, e pretendere che **non
     diminuiscano**. Il rischio vero non è un layout brutto, è un redesign che
     sostituisce un campione **legato** con un colore letterale: la presentazione
     migliora e il campionario smette di essere affidabile, senza che nulla lo
     segnali. Un vincolo del genere va scritto nel prompt in modo esplicito, con la
     ragione, non dato per ovvio.

---

## Fase propedeutica — Riordino ✅ (2026-07-30)

**Il criterio dell'ordine**, deciso qui e mantenuto a ogni ciclo (passo 4):

1. **Page = categoria**, non tier: il tier lo dicono i prefissi (`.atom/`, …) e le
   lane dentro la page (Display ha già le lane per tier).
2. **Tutto sta in una SECTION nominata** — mai materiale sciolto sulla tela.
3. **Come funziona il pannello Assets** (misurato il 30/07, non dedotto):
   `page › contenitore più esterno nominato › slash-path del nome componente`.
   Conta il contenitore **più esterno** — la sezione — non ogni frame annidato.
   Ne discendono tre regole:
   - il nome della sezione **non deve ripetere** il prefisso dei componenti che
     contiene, altrimenti si ottiene un livello ridondante (`Cards › Card › bg`,
     non `Card › Card › bg`). Sezione al **plurale**, o nome del gruppo di
     famiglie: `Cards`, `Lists`, `Tiles`, `Accordions`, `Tables & figures`;
   - **niente slash nei nomi di sezione e di frame di documentazione**: lo slash è
     il separatore di cartella e crea livelli fantasma. Trattino lungo al suo posto;
   - **non usare la parola «component» negli Assets**: lì tutto è un componente,
     quindi non discrimina. Nei nomi dei token invece serve (`component/table/*`),
     perché marca il tier — e lì resta.
4. **Pubblico prima, interno dopo.** La leva vera è il punto: i componenti
   `.`-prefissati sono **invisibili nel pannello Assets**, quindi una lane di soli
   `.atom/*` non compare mai lì e va tenuta solo per la tela (nome `.`-prefissato).
5. **Ordine della tavola: fila unica.** Sezioni top-aligned a `y=0`, gutter fisso
   **200**, famiglie pubbliche in ordine alfabetico e lane `.`-prefissate in coda —
   così l'ordine sulla tela combacia con quello del pannello. **E la page parte da
   `(0,0)`** (aggiunto 01/08 su direttiva: una page che comincia altrove si apre
   sul vuoto). Il controllo va fatto a **due livelli**, dentro la section *e* sulla
   page: è il secondo quello che si dimentica. Cancello misurato — origine `(0,0)`,
   tutte a `y=0`, gutter costante, zero materiale sciolto al primo livello, zero
   sovrapposizioni fra fratelli, niente fuori bordo, **margine interno 80 su tutti
   e quattro i lati**, **sfondi uniformi**, **nessuna sezione vuota**.
   Il margine è **80** e non 100 perché sta sulla scala 8 del file. La misura
   `[minY, w−maxX, h−maxY, minX]` è anche il rilevatore di sbordamenti: un margine
   negativo *è* un componente che esce dalla sezione. Normalizzare le sezioni
   **prima**, rifilare la riga **dopo** (normalizzare cambia le larghezze).
   Procedura per esteso in `references/board-hygiene.md` della skill.
   Eseguito e verificato su tutte e 8 le page di libreria il 01/08.
6. **L'ordine del pannello Assets è alfanumerico, non quello del file.** Figma
   *«displays pages in alphanumeric order, not the order they are listed in the
   original file»*. Quindi i separatori `---` e l'ordine delle page governano la
   **tela e la lista**, non il pannello: lì l'unica leva è **il nome**.
7. **Materiale di servizio: non deve comparire dove si sceglie il materiale vero.**
   Tre leve, perché le tre categorie di oggetti si nascondono in modi diversi:
   - **componenti** → prefisso `.` (li rende invisibili in Assets e in
     instance-swap): è la leva già in uso per `.atom/`, `.building-blocks/`…;
   - **variabili** → il punto non funziona sui nomi: l'unica leva è **la
     collection**, che va prefissata `.` (come `.Primitives`). I token di
     documentazione vanno quindi in una collection dedicata, non mescolati ai veri;
   - **style** → l'unica leva è il nome, in una cartella marcata.
   Corollario: i campionari di Foundations restano **frame**, non componenti. Se
   servisse renderli componenti, vanno `.`-prefissati.
8. **Lo stato WIP si dichiara sulla sezione**, mai nel nome di page o style.
9. **Niente frame-guscio**: SECTION per raggruppare, FRAME solo se disegna qualcosa.
   Eccezione utile: i frame che raggruppano componenti **affini** vanno tenuti —
   Figma fa risalire in cima all'instance-swap i componenti che stanno nello stesso
   frame, quindi quei frame sono funzionali, non decorativi.
10. **Grammatica degli style**: `heading/`, `body/` = tier semantico; `component/` =
   tier componente.

Eseguito: suffissi WIP tolti dalle page; struttura finale **Cover · Foundations ·
--- · Action · Display · Feedback · Input · Navigation · --- · Section · Pagine di
esempio · --- · Backup · sandbox**; 10 sezioni senza nome nominate dal contenuto;
`Capcha`→`Captcha`; 4 randagi eliminati (2 TEXT «template-0», TEXT «1x»,
rettangolo-immagine «image 10»); collection `Primitives`→**`.Primitives`**
(privata); page «Template» (vuota) eliminata.

**Display è la page di riferimento dello schema** (fatta per intera): 7 sezioni in
fila unica a `y=0` con gutter 200 — `Cards · Accordions · Lists · Tables & figures ·
Tiles · .divider · .tag` — e 18 frame di documentazione con lo slash rinominati col
trattino (`Tier / Public components` → `Tier — Public components`). Da replicare
sulle altre page. La lane fine dentro ogni page (sectionare Input e Navigation, che
non hanno sezioni, sciogliere i frame-guscio) si fa nel ciclo della rispettiva
categoria.

## Ciclo 0 — Fondamenta ⬅ aperto

### Fatto il 30/07 sera — la decisione d'architettura, presa ed eseguita

**Forma A** (quella proposta dal team): i componenti consumano `Semantic`
direttamente; `Component` sciolta e ridotta a `modal/title/{font-size,line-height}`,
letterali di proposito (26/37 dal kit, `core.css:9778` + Bootstrap). Ripuntati 2
text style e 425 legami-sorgente/override (Data display 159, Feedback 56,
Containment 203, Foundations 7); Input, Section, Backup e Overlays sono andati a
zero da soli; 26 variabili cancellate a riferimenti zero su tutti e tre i
portatori; zero dangling su 12.677 binding ricontrollati. Resoconto completo con
la tabella dei numeri in `HANDOFF.md` §0.

Nota di metodo, buona da riusare: su Containment i 144 legami stavano su **radici
di istanza** già override-materializzate, e la riscrittura è andata a segno in
**una passata** — le cinque passate storiche di Backup servono solo quando gli override
non sono ancora materializzati.

**Completato in tarda serata anche il secondo pezzo della forma A:** 11 ruoli
`typography/*` creati in `Semantic` come alias ai gemelli di `Responsive` (con
`$description` che dichiara la variazione), 23 legami di 14 text style ripuntati,
zero residui. `Semantic` sale a 195. E la questione `on-brand` è chiusa: la
collection ha **due** modi come il kit (`.mode-light` 180 · `.mode-dark` 308
occorrenze); le board di Foundations dichiaravano «3 modi» e sono state corrette
(tre TEXT su «Theme — i due modi» e «Le collection»). Se `on-brand` debba nascere
— come tema o come variante di componente — è nel Parcheggio (n. 9).

### Fatto il 30/07

**Scopatura.** 508 variabili scopate: 119 fuori Personas con regola per suffisso
(**zero** casi ambigui residui) + 389 stringhe Personas a `TEXT_CONTENT`. Lasciate
apposta: 12 boolean (gli scope non filtrano i picker booleani) e 45 primitive a
scope vuoti (collection privata: non essere pickabili è l'esito voluto).

**Token di servizio → collection privata.** Le 10 `component/documentation/tier/*`
erano in `Semantic` e `Responsive` con `ALL_SCOPES`, cioè in ogni picker. Erano
**puri alias** e le 8 in `Responsive` avevano **valore identico in tutti e 4 i modi**
— non variavano lungo nessun asse. Ricreate in **`.Documentation`** (1 modo), con
scope stretti e `$description`, facendo scendere gli alias su collection a modo
singolo per non invertire l'invariante. **261 binding ripuntati** su Containment,
Data display e Feedback; vecchie cancellate; **zero riferimenti residui verificati
su 82.676 nodi**. Il salto di tier emerso su `tier/header/padding` (aliasava a
`primitive/spacing/0`) è stato chiuso con un letterale.

**Ordine nelle collection.** Il modo unico di `Semantic` si chiamava `light`,
residuo della rinomina di `Theme`: ora `default`. `Personas` → **`.Personas`**
(contenuto di prototipazione, non design token). I 24 nomi di
`Typography Variant` armonizzati: via il `-WIP` dai nomi di token, e aggiunto il
segmento `typography/` che mancava — erano indistinguibili da quelli di `Responsive`.

**Una lettura sbagliata, corretta dal controllo:** avevo concluso che
`Typography Variant` fosse una scala tipografica duplicata e morta. È **viva e
composta correttamente**: 23 delle 24 variabili hanno un alias entrante da
`Responsive`, quindi la catena è `Breakpoint (4 modi) → Typography Variant (2) →
.Primitives`, dai più modi verso i meno. Quello che avevo preso per valore letterale
era il valore *risolto* dal mio stesso resolver.

### Stato delle collection

Misurato il 30/07 sera, dopo lo scioglimento di `Component` e gli 11 ruoli
tipografici — **931 variabili**,
zero alias pendenti, zero deleted-still-bound, zero dangling sulle pagine
ricontrollate:

| Collection | Var | Modi | Ruolo |
|---|---|---|---|
| `.Primitives` | 132 | 1 | primitive, privata |
| `Semantic` | 195 | 1 | semantica senza assi (55 tipografici inclusi: 44 costanti + 11 ruoli-puntatore verso `Responsive`) |
| `Responsive` | 153 | xs/sm/md/lg | asse responsive |
| `.Personas` | 399 | Anna/Salvatore | contenuto di prototipazione, privata |
| `.Content` | 1 | 1 | contenuto di prodotto (`copyright-year`, 129 binding nel Footer) |
| `Typography Variant` | 24 | default/pop | asse tipografico «pop» |
| `Theme` | 8 | light/dark | asse tema — il terzo modo `on-brand` citato più sotto **non esiste nel file** (misurato 30/07 sera); in backlog |
| `.Documentation` | 17 | 1 | documentazione, privata: `tier/`, `section/`, `meta/` |
| `Component` | 2 | 1 | solo `modal/title/*`: la decisione di componente che il semantico non può nominare |

### Lo split component/semantic: perché non è fatto, e da dove partire

Il tier dovrebbe stare nella **collection**, non nel nome. Non ci sta perché **una
collection Figma ha un solo asse di modi**: con tre assi ortogonali (breakpoint, tema,
variante tipografica) sono gli assi a costringere la divisione, e il tier è finito nel
prefisso. Dividere per tier *dentro* l'asse (`Semantic · Breakpoint`,
`Component · Breakpoint`, `Tech · Breakpoint`…) darebbe il contratto di tier
misurabile per appartenenza invece che per parsing del nome — ma sono ~10 collection
e **l'API non sposta variabili fra collection**: si ricrea e si ripunta, su migliaia
di binding. Costo XL.

**Un'ipotesi scartata dal censimento, che vale registrare.** Avevo proposto una
collection `Component` a modo singolo per le **11 variabili di `Semantic` che portano
il nome di un componente** —
`elevation/drop-shadow/{offset-x,offset-y,blur,spread,color}/card`, `size/card/media`,
`color/card/{dark,media,recommended}-surface`, `color/table/overflow-indicator`,
`color/tile/details-surface`. **Sbagliato in premessa:** il token di componente
**esiste già al posto giusto**. La catena reale è

```
Responsive:component/card/media-height → Semantic:size/card/media → .Primitives:size/160 = 160
```

cioè componente → semantico → primitiva, la scala canonica dei tre tier. Quelle 11 non
sono token di componente senza casa: sono **hop intermedi nel tier semantico**, e non
c'è niente da spostare.

**Il difetto vero è di ruolo, non di collocazione.** La skill è esplicita: *«Do not
create a semantic token for one component. Promote it to the semantic tier once three
or more unrelated components need it.»* Qui ogni token serve **un solo** componente,
quindi non dovrebbe essere semantico. Il rimedio è **rinominare per ruolo invece che
per componente** (`color/card/dark-surface` → il ruolo che quel `blue/20` svolge
davvero), e la scelta del ruolo richiede il kit: è lavoro dei cicli di categoria —
Containment per card e tile, Data display per table — non di una migrazione a blocco.

Stato per token, censito il 30/07:

| | Riferimenti entranti |
|---|---|
| `size/card/media`, `color/card/{dark,media,recommended}-surface`, `color/tile/details-surface` | il rispettivo `component/*` in `Responsive` |
| le 5 `elevation/drop-shadow/*/card`, `color/table/overflow-indicator` | **nessuno**, né da variabili né da style |

⚠ Gli effect style **non** legano le 5 di elevazione: l'avevo supposto, ed è falso.
E «zero riferimenti» copre variabili e style, **non i nodi**: prima di cancellarle
serve un censimento a livello di nodo, come è servito per `Utility`.

**Il caso esemplare da sciogliere:** `size/160` è una primitiva **tautologica** (vale
160), **unico** membro del gruppo `size` e **unica** primitiva fuori dalla convenzione
ordinale del resto della collection (61 ordinali sane: `spacing/1`=8, `spacing/2`=16,
`typography/size/3`=16…), referenziata da una cosa sola. La forma giusta è **un token
solo**: `component/card/media-height` = 160, e via sia `size/card/media` sia `size/160`.

Nota sul falso positivo, per non ripetere l'errore: un rilevatore di «nome uguale al
valore» segnala anche le nove `.../0` che valgono 0 (`spacing/0`, `radius/0`,
`opacity/0`…). Non sono un difetto: un indice 0 che vale 0 è un inizio di scala
legittimo. L'unico caso vero era `size/160`.

**Sulla grammatica dei nomi**, per quando lo split si farà davvero: la skill, citando
Nathan Curtis, dice che *«there is no universally correct order; internal consistency
beats any particular choice. Pick one and enforce it.»* Il file ha già la sua, su 40
token di componente: `component/<famiglia>/[<elemento>/]<proprietà>`. Quella si tiene.

### Prossimo passo del Ciclo 0

1. ~~**`Utility` (8 var): censimento a livello di nodo, poi decidere.**~~ —
   **fatto, e la voce era già morta al 01/08**: la collection `Utility` **non
   esiste più**, spaccata come previsto. `section/*` e `meta/*` stanno oggi in
   `.Documentation` (17 var, tutte con descrizione) e l'anno di copyright è
   `.Content:copyright-year`, che il censimento nodi del 01/08 trova **vivo**:
   12 legami diretti su Section (i nodi `Year` del Footer) + 8 e 109 su figli
   d'istanza. Non era inutilizzata: era solo mai stata censita sui nodi.
2. ~~**`component/list-item/size` in Typography Variant**~~ — **risolto
   misurando**: quel nome non esiste più, oggi è
   `Typography Variant:component/list-item/font-size`. Censimento su **17 pagine
   su 17**: **1 solo legame**, sul nodo `Spedisci e paga` (11107:233) della
   tavola `Typography` in Foundations. Cioè **zero consumatori di prodotto, un
   consumatore documentale** — è un campione che lega il proprio token, per
   disegno. Non si cancella: cancellarlo rompe il campionario. Resta la domanda
   vera, che è di categoria e non di token: perché la lista non lo consuma.
3. ~~I 2 text style delle celle tabella e i 5 binding dangling~~ — **fatto in parte:**
   celle cancellate (duplicavano `body/medium/*`), 3 dangling su 5 riparati per
   uguaglianza di valore risolto. Stato degli style: **50, zero senza binding, 2
   dangling, zero che legano primitive direttamente.** I 2 residui stanno su
   `hero-heading` e richiedono il kit — vedi backlog.
4. ~~Foundations: mancano Spacing, Elevation, Radius, Grid & layout~~ — **fatto.**
   Foundations è ora una fila di 7 sezioni in ordine di lettura: `Color palette (WIP) ·
   Typography (WIP) · Spacing · Radius · Stroke · Elevation · Grid & layout`.
   **Ogni campione lega il proprio token** — le barre di Spacing hanno `width` legata,
   i quadrati di Radius i quattro raggi, le linee di Stroke lo `strokeTopWeight`,
   Elevation applica gli effect style veri. Un campionario con numeri scritti a mano è
   una bugia che aspetta di succedere; questo non può divergere.
   `Grid & layout` va oltre: **un modo esplicito per breakpoint**, quindi le quattro
   righe si misurano da sole, e l'etichetta `xs`/`sm`/`md`/`lg` non è scritta — viene da
   `tech/breakpoint/infix` legato a `characters`. Limite dichiarato in nota sulla tavola:
   le colonne di una layout grid sono un overlay **solo dell'editor** e non compaiono
   negli export.
   *Eccezione al criterio 5, deliberata:* Foundations è ordinata per **lettura** e non
   alfabeticamente, perché non ha presenza negli Assets e quindi non c'è nessun ordine
   di pannello da rispecchiare.

   **Color e Typography rifatti da zero.** Entrambi avevano lo stesso difetto, ed era
   grave: **le etichette erano scritte a mano e non corrispondevano più ai token.** Il
   board diceva `Primary-25`, `Secondary-87`, `Heading 1`, `Body xl`; nel file i token si
   chiamano `color/blue/25` e gli style `heading/extralarge`. Chi leggeva quel
   campionario e poi cercava nel picker **non trovava niente** — il caso limite di
   «un campionario con valori scritti a mano è una bugia che aspetta di succedere».

   `Color` ora ha, con ogni campione **legato** al token e i nomi veri:
   - **Brand** (i tre colori istituzionali) e le **rampe primitive complete**, 46
     campioni su 12 tinte, ordinate per luminosità;
   - **Semantic — i ruoli**, 107 campioni raggruppati per scopo (text, display,
     interaction, feedback, neutral, accessibility…), ognuno con la primitiva su cui
     atterra: **è il livello che si consuma disegnando, e prima non c'era affatto**;
   - **Theme — i tre modi affiancati**: tre colonne, ognuna un frame col modo impostato,
     gli stessi otto ruoli che cambiano da soli. È la vista che dimostra il tema;
   - **Contrasto**, WCAG AA per ogni coppia in ogni modo. Tutte e 12 passano
     (`light` 17.09:1, `dark` 21:1, `on-brand` 12.10:1 su testo/superficie).

   `Typography` ora ha 50 righe — heading, body, component — dove **il campione è
   renderizzato dal text style vero**, non è un'immagine di come dovrebbe venire. E
   segnala in blu **quali style cambiano dimensione col breakpoint**: era il
   comportamento più importante del file e il vecchio board non lo mostrava.
   Il board segnala anche i difetti: la riga rossa su `hero-heading` è il legame
   rotto ancora aperto.

   Un errore mio, corretto dal board stesso: la prima tabella di contrasto dava
   `on-brand` come **fallito** perché il mio resolver non seguiva gli alias fuori dal
   file, e la superficie brand arriva dal brand book. Un rosso falso manda a caccia di
   un problema che non esiste: ora il resolver segue anche i remoti, e ciò che resta
   irrisolvibile viene **dichiarato** invece di bocciato.

   **Sistemato anche quanto c'era già:** le tre sottosezioni di `Typography` si
   chiamavano `typography/global/headings|body|label` — con lo **slash**, che è il
   separatore di cartella e violava il criterio appena scritto: ora `Headings`, `Body`,
   `Label`. E dentro ognuna il frame si chiamava **`Global colors`**, copiato dalla
   tavola dei colori: un campionario tipografico intitolato «colori globali» manda fuori
   strada chi cerca. Ora `Headings — campionario` e simili.

### Le soglie dei breakpoint: corrette (30/07)

Il kit è **Bootstrap 3**: `xs <768 · sm 768–991 · md 992–1199 · lg ≥1200`. I due token
di intervallo dichiaravano invece le soglie Bootstrap 4/5 (576/768/992). Corretti:

| | xs | sm | md | lg |
|---|---|---|---|---|
| `tech/viewport/min-width` | **360** | 768 | 992 | 1200 |
| `tech/viewport/max-width` | 767 | 991 | 1199 | 9999 |

`xs` parte da **360 e non da 0**: è il **viewport minimo che il team supporta**, una
decisione nostra e non una soglia del framework. Scritto nella descrizione del token,
così non torna a sembrare un residuo.

**Il censimento prima di scrivere era indispensabile:** quei due token hanno **1403
binding sui nodi** (Backup 1070, Pagine di esempio 184, Section 144, Overlays 5), su
`minWidth`/`maxWidth` delle varianti di breakpoint — sono il meccanismo con cui ogni
variante è vincolata al proprio intervallo. Non era una modifica a due valori.

E ha smontato la mia previsione: **buona parte delle board era già sulla griglia
Bootstrap 3** (`sm @ 768` ×11, `md @ 998` ×10, `lg @ 1200` ×11 su Section) — erano i
token a essere sfalsati, non le board. Su Section ~30 nodi su 106 hanno cambiato
larghezza, e **non per clamp dal minimo** come avevo previsto: 24 sono *cresciuti*
perché vincolati dal **massimo** (da 575 a 767, il nuovo tetto di `xs`). Le coppie
modo/larghezza ora tornano tutte: `xs` a 360/414/767, `sm` a 768/991, `md` a
992/998/1024/1199, `lg` a 1200/1281/1334.

Da guardare nel passo responsive: un residuo `sm @ 767` e alcuni nodi senza modo
esplicito (a 1025 e 1033) che ereditano il default della collection.

### ⚠ Storia: come era prima della correzione

Emerso costruendo `Grid & layout`, ed è la cosa più consequenziale trovata nel Ciclo 0
perché tocca il **passo 3 di ogni ciclo futuro**.

| | xs | sm | md | lg |
|---|---|---|---|---|
| **kit** (`core.css`, media query) | `<768` | `768–991` | `992–1199` | `≥1200` |
| **Figma** (`tech/viewport/min-width` / `max-width`) | `360–575` | `576–767` | `768–991` | `≥992` |

**I nomi dei modi sono sfalsati di un passo.** Il `sm` di Figma (576–767) sta
interamente dentro l'`xs` del kit; il `md` di Figma è l'`sm` del kit; il `lg` di Figma
copre `md` e `lg` del kit. Il kit segue le soglie Bootstrap 3, questi due token le
Bootstrap 4/5.

E non è coerente nemmeno **dentro** il file: `tech/container/*` (390/744/964/1164) è
derivato dai container del kit, e le board dei componenti sono disegnate a
360/767/991/1200 — cioè a **soglia−1** delle soglie del kit. Quindi board e container
seguono il kit; `tech/viewport/min-width|max-width` no.

**Non esiste alcun token che porti le soglie vere del kit** (768/992/1200), che la skill
§7 vuole come valore di contratto con scope vuoti.

Fatto subito, perché sicuro e indipendente: le quattro soglie
(`tech/viewport/{min,max}-width`, `tech/container/{min,max}-width`) hanno ora **scope
vuoti** — sono contratti, non dimensioni, e non devono raggiungere un picker di
larghezza. Gli scope non rompono i binding esistenti.

**Non ho toccato i valori**, e non va fatto alla leggera: reinterpretare cosa
significhino `sm` e `md` ricalibra una collection da 231 variabili e ogni verifica
responsive futura. È una **decisione**, e sta nel Parcheggio.

**Il criterio usato per riparare un binding rotto**, da riusare: si lega solo a un
token che risolve **allo stesso valore in ogni modo** *e* ha il **ruolo giusto**. Se
l'unico candidato esatto è una primitiva, non si lega: sarebbe un salto di tier
travestito da riparazione. Se i candidati di ruolo giusto variano per modo, la
riparazione **cambierebbe la resa** e allora non è più una riparazione ma una
decisione, che vuole il kit e il ciclo della categoria.

Perfette vuol dire: passano i criteri della skill **e** combaciano col codice del
kit. Il perimetro:

- le **collection** (`Theme`, `Semantic`, `Responsive`, token di componente): tier
  senza salti, primitive private, scope stretti (mai `ALL_SCOPES`), `$description`
  ovunque, nessun deleted-still-bound, nessun alias a catena dove non è di disegno;
- gli **style** (text, effect, grid) come portatori che **legano i token**, non li
  scavalcano;
- i **nomi**: per funzione, non per valore.

Primo passo: censimento file-level delle collection e degli style, e il confronto
coi token che il kit dichiara davvero in `core.css`.

## Ciclo Navigation ✅ prima passata (30/07, notte fonda)

**Censimenti**: page piccola (9 set + 3 componenti: tab, pagination,
breadcrumbs, vertical nav) contro il contratto kit di header, breadcrumb,
tab (`.default-nav-tabs`/`.vertical-nav-tabs`), pagination, drilldown,
offcanvas e skip link. Su questa page **zero deleted-still-bound** su 1.597
binding e nessuna scavalcata tipografica. Il `list/content` è la
`.vertical-nav-tabs` del kit: al posto giusto.

**Fix (kit-decisi, verificati a schermo):**
- **Pagination fuori contratto** (`core.css:11461-11528`): default
  `#1a1c1e`→`color/neutral/30` (#46474a), hover `#dae2ff`→pieno
  `background/hover` con testo inverted, corrente → pieno
  `background/enabled` con testo inverted (il pattern delle chip).
- **Breadcrumb**: separatore «/» de-sottolineato (nel kit è un `::before`,
  mai sottolineato); freccia «→» dal nero puro a **`Theme:text`**, lo stesso
  token dei fratelli — che copre anche il breadcrumb dark del kit (`:8927-8931`).
- **Vertical nav**: il testo hover restava `#1a1c1e`, il kit non lo cambia
  (`:10635-10637`) → `label/enabled`.
- **Tavola**: 4 sezioni (`Breadcrumbs · Content lists · Pagination · Tabs`),
  fila alfabetica a `y=0`, gutter 200; **11 descrizioni** con classe kit e riga.

**Ghost header ri-ancorati (stessa notte):** trovati dalle istanze su Pagine
di esempio e Backup e riportati sulla tela con `page.appendChild` nella
sezione **`Headers`** di Navigation: `main-header-DTO` (set, 42 istanze
dirette), `header/privata/xs` (17), `header/VOL-dispositive-preventivi/xs`
(12), più i 2 accordion-header. Verifica: 5/5 catene padre fino a
`PAGE:Navigation`, istanze intatte. La voce di backlog «ghost famiglia
header» è **chiusa**. Emersa un'anomalia di naming: `atoms/accordion-header/…`
col prefisso `atoms/` (plurale, senza punto) contro la convenzione `.atom/` —
in backlog naming.

**Resta / backlog:**
- Stato `.pagination-disabled` delle frecce non modellato (`:11489-11498`) — S.
- ~~Varianti `trim` del breadcrumb non modellate~~ — **chiuso da C-NAV-03**:
  `trim` è asse indipendente sul main `11805:1531`, insieme a `current` e `first`.
- Drilldown e offcanvas: componenti Figma da individuare/verificare (il kit
  ha contratti ricchi; su questa page non ci sono) — M.
- L'asse `breakpoint` come **variante** su `tab/tab` e `tab/alfabeto` invece
  che come modi: valutare la migrazione al meccanismo dei modi — M, insieme
  alla rinomina property coordinata coi template.

### Ripresa C-NAV-01 — gate fase 0 (03/08/2026)

Il census completo corregge il backlog storico: `tab/alfabeto` non è un main
vivo da migrare ma un ghost `parent:null`; anche tutti i suoi 8 consumer sono
ghost. I 18 consumer di `tab/tab` sono a loro volta annidati in main ghost,
mentre il set sorgente `tab/tab` resta pubblicato sulla page Navigation. Non
vanno quindi eseguiti swap di istanze o interventi sui pannelli: non ci sono
pagine vive interessate.

La destinazione resta `tab/tab`, con `align=default|distributed` e slot
`Items`; il valore `center` è stato scartato perché nel kit la differenza reale
è `justify-content-between`. La cardinalità alfabetica verificata è 25
(`A–J`, `L–Z`), non 26. Prima di mutare il main va superata una probe isolata:
uno slot condiviso fra varianti deve conservarsi e accettare cardinalità
arbitraria. Nessuna mutazione Figma è stata eseguita in questa fase.

**Probe slot superata.** Due varianti temporanee con `createSlot()` sono
confluite in una sola property `SLOT Items`; le istanze hanno conservato il nodo
slot diretto e l'inserimento ha portato i figli 2→3. Il set temporaneo è stato
rimosso e la page non ha residui. Nota d'API: `getSlot` è un helper dei template
Code Connect, non un metodo disponibile sulle `INSTANCE` nel Plugin runtime;
le verifiche Figma devono attraversare il figlio `type=SLOT`.

**Candidato parallelo creato.** `11796:1734` convive temporaneamente col legacy
intatto `2447:3850`. Ha 8 varianti (`lg|md|sm|xs × default|distributed`), un
solo `SLOT Items`, zero booleani legacy, 10 item default e 25 alfabetici. Le
larghezze sono 1164/964/744/336 e tutte le altezze 47.01. Screenshot e census
confermano `SPACE_BETWEEN` solo su distributed/lg e overflow scrollabile sugli
altri breakpoint. Prima della promozione resta la probe a 26 item; nessun
consumer è stato scambiato.

**Gate 26 item superato.** Su `xs/distributed` lo slot è passato 25→26 con una
nuova istanza tab-item, mantenendo il componente 336×47.01 e la baseline a
y=46; il 26° item termina a x=1179, quindi l'eccedenza è esclusivamente
orizzontale. Il contenuto custom resta a 26 anche cambiando
`distributed→default→distributed`. GO alla promozione del candidato.

**C-NAV-01 chiuso.** `11796:1734` è ora l'unico `tab/tab` live: 8 varianti,
un `SLOT Items`, zero BOOLEAN, 10 item default e 25 distributed. Il legacy
`2447:3850` è ghost con 18 consumer tutti ghost; `tab/alfabeto` resta ghost con
8. Nessuno swap di pagina o pannello. Code Connect locale converge sul nuovo ID
e il parser passa; rimosso il template alfabetico separato. Gli export delle
varianti default/lg e distributed/lg sono integri; l'export del set intero ha
prodotto un'immagine incompleta in contrasto col census, quindi è registrato
come limite del renderer. Restano fuori lotto `label`, `tab-id`, disabled e il
legame ARIA/pannelli dell'atomo. Prossimo candidato: `C-NAV-03`.

### Ripresa C-NAV-03 — gate fase 0 (03/08/2026)

Il census code/Figma corregge la destinazione iniziale: `current` da solo non
copre il contratto reale. Su 38 breadcrumb del kit (96 item), i 58 item
navigabili condividono `li>a>span` e i 38 current usano
`li.active[aria-current="page"]` senza link; però `trim` è indipendente
(17 middle sì, 3 no), mentre `label`, `href` e `title` hanno valori distinti.

Il contratto candidato dell'atomo è quindi `label`, `href`, `title`, `current`,
`trim`, `first`. `first` non reintroduce il livello semantico: documenta la resa
posizionale dei pseudo-elementi CSS (`/` sugli intermedi, `→` sul current), che
lo slot del parent non può generare automaticamente. Il parent `breadcrumbs`
`6255:190657` resta proprietario della lista ordinata, delle classi responsive
e del già esistente `SLOT Items`; il set legacy `2287:5564` resta intatto come
rollback durante la costruzione candidate-first. Ricerca nella libreria locale:
nessuna terza destinazione breadcrumb. GO al candidato parallelo; nessun ritiro
prima dei gate strutturale, visivo e di preservazione override.

**Candidato e parent passati.** Creato `11805:1531` con 8 varianti
`current × first × trim` e tre TEXT property `label/href/title`. La probe
autocancellante conserva tutti i dati attraversando middle, current e root. I
soli tre consumer vivi del parent `breadcrumbs` sono stati scambiati mantenendo
ordine, label, dimensioni e parent 247×24; i ghost non sono stati toccati. Il
delta PNG è limitato a 57 pixel del glifo `→`, mentre struttura, style, token e
trasformazioni coincidono: gli export isolati sono integri. Code Connect usa il
nuovo contratto e lo slot senza limite cinque; parser valido. Resta il census
finale prima della promozione atomica e del ritiro legacy.

**C-NAV-03 chiuso.** `11805:1531` è il solo main vivo: 8 varianti
`current × first × trim`, property TEXT `label/href/title`, 84 riferimenti in
30 parent fisici. Tutti i 54 override legacy sono stati migrati senza alcun
delta geometrico; il consumer PosteDelivery `3055:34228` è byte-identico
prima/dopo. Il legacy `2287:5564` è ghost `parent:null` a zero riferimenti;
zero candidate/probe residui. Il parent conserva il suo `SLOT Items`; Code
Connect dell'atomo e del parent è aggiornato e il parser passa. Prossimo lotto:
`A-02` OTP.

### Gate A-02 — falso doppione CAPTCHA/OTP (03/08/2026)

Il confronto visuale Figma ha invalidato la premessa del lotto prima di ogni
mutation. `OTP-item` `2403:17522` non è una casella: è un rettangolo con fill
IMAGE che rende un CAPTCHA. `codice_OTP` `2403:17525` contiene una sola immagine
più le azioni Ascolta e Riprova. La famiglia Input, invece, è il vero campo OTP:
`.atom/input/OTP` ha 10 varianti e 48 consumer fisici; `text-field/OTP` ha 6
varianti con otto caselle ciascuna.

Verdetto: A-02 esce dagli interventi e diventa falso doppione. Zero modifiche
Figma; nessun assorbimento o ritiro. Rimossi i due Code Connect Section perché
generavano il DOM di otto input con ID duplicati per un componente CAPTCHA, in
contrasto sia col disegno sia col kit. I miglioramenti `index/id`, value, legend,
supporting text e slot restano backlog separato della vera famiglia OTP Input.
Prossimo lotto: `B-04`.

### Ripresa B-04 — gate fase 0 (03/08/2026)

Il census conferma che `progress-bar` `2393:14979` ha un solo consumer fisico,
nel stepper, mentre i due preset nominativi sono a zero. Il contratto del kit ha
tre carrier: `single`, `multiple` sovrapposto ed `extra`, che riserva 60 px e
sposta fuori barra un segmento fisso da 55 px; il divider resta il `::before`
documentale del segmento extra.

GO a due candidati in sequenza: item con `tone`, `kind=standard|extra`, `value`
e `label`; i quattro gradient correnti sono stati extra reali da riclassificare,
non da eliminare. Il parent usa `layout=single|overlap|overlap-extra` e slot
`Segments`. Il valore semantico alimenta Code Connect; la width Figma standard è
un override visuale documentato, mentre l'extra resta fisso a 55 px. Il legacy
resta rollback fino alla prova dei tre layout e allo swap byte-identico del
consumer `2354:8641`.

Fase 1 chiusa: creato item candidato `11820:284`, matrice 4×2 completa. Il probe
conferma width extra fissa 55 px, standard 40 px e persistenza di `value/label`
nei cambi di variante. Legacy intatto; prossimo gate sul parent con slot.

Fase 2 chiusa: parent candidato `11822:290`, tre layout e SLOT condiviso
`Segments#11822:7`. Il contenuto custom sopravvive ai cambi di variante; i probe
1/2/3 item e 1025→627 sono verdi. Il quarto item resta una violazione documentata
perché lo slot Figma non impone cardinalità. Prossimo gate: swap consumer e diff.

Fase 3 chiusa: `2354:8641` migrato al canonico, e il carrier `stepper`
`2354:8649` è byte-identico (SHA `5c0dfb…720a8`). Promossi item `11820:284` e
parent `11822:290`; parent/item legacy e i due preset sono ghost `parent:null`.
Code Connect parse verde, mentre `tsc --noEmit` conserva solo errori preesistenti
negli header Section e nessun errore B-04. Prossimo e ultimo lotto: `C-OVR-01`.

Gate C-OVR-01 chiuso: la premessa “popover con lista di link” è falsa. Il kit
ha un solo overlay Bootstrap runtime; `popover-link` non ha alcun consumer o
controparte DOM. NO-GO allo SLOT interattivo. GO a un clone documentale del
popover con property del trigger (`content/title/trigger-label/dismissible`) e
al ritiro del falso modello `popover-link` dopo il probe.

Fase 1 C-OVR-01 chiusa: candidato `11830:83`, quattro placement e property
`content/title/trigger-label/dismissible`; `content` è collegato al testo. Probe
verde ed export isolato byte-identico (SHA `331464…9548`). Prossimo gate su Code
Connect trigger-first e ritiro dei due set legacy a N=0.

Fase 2 C-OVR-01 chiusa: promosso `popover` `11830:83` nel container Overlays;
legacy `2131:5104` e falso modello `3504:57788` ghost `parent:null`, zero
riferimenti e zero loose node. Code Connect emette il trigger Bootstrap
button/click oppure anchor/focus; mapping `popover-link` rimosso e parse verde.
Export isolato byte-identico SHA `331464…9548`.

**Programma di fusione esaurito:** 10 interventi completati, 2 gate source-first
sospesi (`A-01`, `C-DAT-01`), nessun lotto applicabile rimanente.

## Ciclo Display — Containment ⬅ aperto (30/07, notte fonda)

**Censimenti**: tavola Containment (33 set + 8 componenti, 4 sezioni già a
norma — era la page di riferimento del riordino) contro i contratti kit di
card (98 blocchi-regola responsive misurati, non 112: numeri veri in
`core.css:13150-14361` + print `:4772`), tile (`.panel-tile`: niente ombra né
raggio, bordo `#E2E2E6`), accordion (**né hover né focus né disabled né
responsive**: le «6 regole» storiche erano dei `.panel-group-pills`), tag
(**raggio 16px confermato**, `core.css:10423` — il dubbio su `radius/large`
si chiude: esiste ed è davvero solo-tag) e divider.

**Verificato conforme senza toccare nulla:** cromatura card
(`semantic/elevation/responsive/border-color` = `#e2e2e6` a xs / `#f3f3f3`
a sm+, ombra nella composizione «responsive» piatta a xs — il contratto kit
riga per riga); tile; accordion (`#c6c6c9`); 283 TEXT sorgente tutti con style.

**Fix eseguiti e verificati:**
- **Il divider legava `neutral/95` (`#f3f3f3`, il grigio-bordo)** dove il kit
  dice `#f0f0f3` → rilegato a `color/neutral/93`. È la **prima vittima
  misurata** del nodo «numerazione neutral divergente» (backlog alta): il
  fix vale per il valore; la rinomina della rampa resta la decisione grossa.
- **47 binding alla collection esterna `colors` (`🎨 Illu_Cross/Bianco`)** sui
  badge illustrazione dentro `Card/simple/icon` → rilegati a
  `Semantic:color/display/surface/default`, lo stesso token del fondo card.
  **Zero binding esterni residui** sulla page.

**Seconda tranche — i token card e i doppioni:**

- **Verifica per-modo dei 24 `component/card/*`**: i variabili conformi sulle
  ancore forti (`default/panel-padding` 16·24·24·24 = kit; misure
  stretch/wizard da container), i costanti giusti (surface, radius 8,
  border-width 1, dark/light-surface = trendy, media-height 160, text).
  **Due token morti**: `card/border-color` (costante `#e2e2e6` — superato dal
  `semantic/elevation/responsive/border-color` che varia giusto; zero
  consumatori su Containment) e `card/padding` (gemello inerte di
  `default/panel-padding`, che ha 277 legami + 4 alias). **Candidati al
  ritiro** in backlog, col censimento file-wide obbligatorio prima (regola
  `Utility`). Da riscontrare col kit: `call/number/font-size` 24 a lg e
  `recommended-surface #f2f8ff` non trovano riga nel contratto censito.
- **I doppioni fantasma instradati e cancellati**: le 34 istanze del
  `button-group/default` ghost (9091:66824) e le 20 del `link` ghost
  (9105:15130) scambiate sui set veri di Action (parità di property
  verificata prima; l'asse `Size` del ghost link non aveva istanze);
  entrambi i ghost **cancellati a riferimenti zero**; card campione a
  schermo corretta coi bottoni standard.

**Resta del ciclo:** il giudizio sull'asse `disabled` dell'accordion (il kit
non lo ha — mediazione); `card-content-p` vs `body/medium/regular` (fusione:
resta parcheggiata, il kit rende identico e non decide); gli orfani restanti — chiusi
nella stessa notte salvo uno: `.atom/card-picture/image` instradato sul gemello
`.building-blocks/media/picture/image` (6/6 per formato, ghost cancellato a
zero) e `list/level/4/3` ri-ancorato nella lane `Tier — Atoms`; resta **solo**
`single-button/on-light` = Parcheggio n. 2; descrizioni delle famiglie
principali fatte (11), restanti minori; il tema «breakpoint come variante»
(14 set su 19) come decisione architetturale da pesare.

**Data display (seconda metà, 30/07 notte fonda):** page già in ordine (2
sezioni `Lists · Tables & figures` a y=0); liste e tabelle avevano già due
capitoli di lavoro alle spalle. Eseguita la voce assegnata al ciclo:
`Component:table/overflow-indicator` creato (#e47701 — si è rivelato
l'arancio del focus: è l'affordance dell'indicatore di scorrimento, colore
da tela), 4 stroke rilegati, la semantica battezzata male cancellata a zero.
E le **tre card-surface rinominate per ruolo**
(`color/display/surface/{dark,media,recommended}`): la voce «5 semantiche
battezzate su componente» scende a 1 (`list/check-surface`, giro liste). Trovate kit registrate: 5 classi card nel
markup senza CSS proprio, `.panel-cards-service` in `myp.css`, hook JS orfano
`.panel-cards-opacity`, refuso `cente` a `:13823`.

## Ciclo Feedback ✅ (30/07, notte fonda)

**La page più sana del file**: 3 sezioni già a norma (`Messages · Progress ·
.tag`), zero ghost, zero dangling, zero testi senza style su 971 nodi.

**Verificato conforme**: il **tag al 100%** (7 toni, fondi, testo `#1a1c1e`,
raggio, altezza = `core.css:10421-10482`); la **progress** (track `#eef0ff`,
barra `#eedc00`, resa a pillola = variante rounded; il kit non ha né toni né
responsive); i toni warning/danger/success dei **box messaggio**.

**Fix del tono info** (unica divergenza trovata): i fondi legavano
`color/interaction/default/surface/accent` (`#eef0ff`) — ruolo interaction su
superficie di feedback, valore non-kit. Corretto il **valore** di
`color/feedback/surface/info-light` a `#f2f8ff` (kit `:11359-11367`; guardie:
zero alias e zero consumatori preesistenti), 21 fondi box rilegati lì, e
l'icona quadrata info su `color/feedback/surface/info` (`#dae2ff` — l'incoerenza
**voluta** del kit, riprodotta e documentata). I 7 legami `accent` residui sono
della progress, dove `#eef0ff` è giusto. Riverifica 2/2 + screenshot.

**In backlog dal ciclo**: naming `error`/`danger` fra medium e large (il kit
dice `box-danger`) e i refusi `blu`/`blue` negli assi della progress —
entrambi in coordinata coi template CC; il **popover non sta su Feedback**
(contratto kit censito: fondo `#5d5e61`, testo bianco, frame Bootstrap; il set
Figma è da individuare — forse Overlays — o da costruire); tooltip, toast,
spinner e badge numerico **non esistono nel kit**: assenze verificate, non
lacune Figma. 8 descrizioni scritte.

## Ciclo Overlays ✅ (30/07, notte fonda)

Page in ordine (2 sezioni `Modals · Popovers`). **Il popover c'era**: set con i
4 placement + popover-link, conforme al kit (`#5d5e61`, testo bianco, freccia
nel colore del corpo — `core.css:9811-9836`); la voce «da individuare» si
chiude. Modale conforme (header `#eedc00` 16/24, titolo 26/37 già dal Ciclo 0,
dialog raggio 8 con clip). Fatti: rinomina di convenzione
`.atoms/modal-header` → `.atom/modal-header`; 4 descrizioni. In backlog:
due scarti da 2px sui raggi (kit/Bootstrap 6 dove Figma ha 8, popover e fondo
modale — S/bassa).

## Ciclo Section ✅ primo giro completo (30/07-31/07, notte)

**I tre difetti alti del file, chiusi:**
- **`hero-heading`**: creati `Responsive:component/abstract/hero-heading/{font-size,line-height,letter-spacing}`
  coi valori veri del kit — 28·28·36·48 / 36·36·44·56 / 0.24···0.32 — e
  ripuntato lo style: i 2 binding sospesi non esistono più, e il lineHeight
  mal-riparato pure. **Correzione storica**: la base era 36/44/0.24 (l'ID
  batte la `.h1`), con un **buco di authoring del kit a md** (manca l'override
  nel blocco 992-1199) riprodotto fedelmente e dichiarato nei token.
- **`content-heading` sull'asse giusto**: da variante pop a
  `Responsive:component/content-heading/*` (24···28 / 36···42 / 0.16···0.19,
  a lg **per tutti** — `_pop_theme.scss:18-22` non è governata da
  `.display-pop`); style e 3 campioni Foundations ripuntati, gemelli TV
  cancellati a zero.
- **I default sbagliati di abstract** in TV: advantage 18→16 e 26→24,
  subtitle 30→28 (kit confermato).

**Ordine della tavola**: 3 frame sciolti avvolti (`Applicative · Banner
campagna · Pill showcase`), `carousel-servizi`→`Carousel servizi`, fila unica
alfabetica di 10 sezioni a y=0 gutter 200.

**Registrato per il prossimo giro (lavori nominati, non improvvisabili):**
- ~~383 riferimenti a 53 variabili locali cancellate~~ ✅ **RECUPERO
  COMPLETATO il 31/07**: al censimento fresco erano 21 variabili × 289
  riferimenti (parte già guarita nei cicli). Ricreati 6 token nella
  grammatica (Responsive `tech/container/inner-min/max-width` coi valori
  originali per-modo 312·720·940·1140 / 719·720·940·1140,
  `banner/campaign/elevation-blur/-spread` con la struttura alias originale
  xs=0 sm+=8, Semantic `size/icon/default`=24, Component
  `button/default/height-md`=50 con nota Parcheggio 10); 265 rebind
  spacing/stroke/colori/booleani (guard sui valori risolti: la scala vera è
  gap/xs=4, gap/lg=16, padding/xxs=2), 8 ombre banner ripuntate
  (`setBoundVariableForEffect`), ombra colore → `elevation/raised` (che è
  esattamente la 2/2/8/8 @5% del kit). Coda: 12 height dentro il **ghost
  CTA** — binding morto nel main, curato nel set (12 varianti). **Verifica
  finale: 0 deleted-bound su Section.** E il follow-up è stato eseguito
  nello stesso giro: **censimento e cura su tutte le altre pagine** —
  Action, Data display, Overlays già a zero; curate Input (45: radius
  message→`radius/default`, superfici d'epoca→ruoli feedback/display,
  errore label per-range), Navigation (71: 20 testi orfani dei token
  tipografici morti → stile `body/medium/regular`, icone/accordion/gap),
  Containment (32: inner-min/max + nuova
  `component/card/default/stretch-min-width` 312/471), Feedback (12),
  Pagine di esempio (87 nodi: ombre banner, vecchia scala space/*→gap
  semantici, `component/message/panel-padding` 16/24 ricreata,
  `component/card/default/border-color` #E2E2E6/#F0F0F3 ricreata,
  show-label-notify ricreata), Foundations (1). **Verifica finale: 0
  deleted-bound su tutte le 10 pagine di libreria e composizione**
  (Backup e sandbox esclusi per direttiva). Totale del progetto: ~35
  variabili morte × ~560 riferimenti → 0, con 10 token ricreati nella
  grammatica.
- **149 istanze su 15 ghost root**: la mappa completa del Parcheggio n. 6
  con conteggi (`single-button/on-light` 72, `CTA` 16, `.atom/list/box-multi-item` 15,
  `back-sm-xs` 13, `Link-switch` 8, `list/bullet-link` 6+2, `input-field/default` 4,
  `card/dashboard` 4, `list/box-multi` 3, `list-link/item` 2, +4 singleton) —
  materiale per la decisione di consolidamento del team.
- 4 `Price Integer` senza style in `abstract/vol` → famiglia pricing (che ha
  i suoi difetti aperti in 2-ter); hero-subtitle contestuale (16/16/20/20 per
  breakpoint) non modellato; `.atoms/carousel-b*` e `.atoms/social-icons` col
  prefisso anomalo (naming).

## Ciclo Copertura kit→Figma ⬅ aperto — **censimento completo rifatto il 01/08**

> **Fotografia corrente: `CENSIMENTO.md`.** Due inventari completi e indipendenti
> (146 include · 73 famiglie CSS · 54 pagine del kit; **201 famiglie** Figma su 9 page)
> più il join meccanico in `scratchpad/join.py`. Quello che segue resta come **storia**
> del ciclo di costruzione del 30/07: è una matrice per famiglia, non un inventario, e
> copriva il lato Figma su 8 page su 17.
>
> **L'esito che conta**: il kit è sostanzialmente **coperto** — non c'è un buco di
> copertura, c'è un **buco di documentazione**. Delle 201 famiglie, **113 non citano
> nessuna classe del kit** e **68 non hanno proprio una descrizione**; delle 88 «senza
> riscontro», 54 non hanno niente da leggere. `banner-campagna` *è* `campaign-alfa`,
> `hero-homepage` *è* `#content-abstract-hero`: risultano scoperte solo perché nessuno
> l'ha scritto. Finché è così, ogni censimento futuro riparte da zero e «non esiste nel
> kit» è indistinguibile da «non l'ha scritto nessuno».

### La ricognizione del 30/07 (storia)


Direzione nuova, decisa dall'utente: si parte **dal kit** e si confronta col
Figma — se c'è, si rende uguale al kit; se non c'è, si crea nella sezione
giusta innestandolo nel sistema (token Semantic, stili, descrizione, Code
Connect). Niente import di screenshot dal plugin Chrome (valori letterali,
fuori grammatica): la ground truth visiva è il rendering locale del kit con
Chromium alle soglie 767/768, 991/992, 1199/1200.

**Fatto**: inventario completo degli include (~150 file) + ispezione
markup/CSS/JS dei ~20 mai censiti (agent sonnet) → matrice di copertura in
**`COPERTURA.md`**: verdetti conforme/allineato/da-costruire/da-estendere per
ogni famiglia, ordine di costruzione per dipendenza (liste stilate → media
object → media-wizard → embed video → social bar → object-related → box
summary → campaign alfa → btn-cta → drilldown/offcanvas → page-shell), più
estensioni 📐 sui set esistenti.

**Scoperte della ricognizione**: `pills-light-accordion-more copia.html` è un
duplicato byte-identico (da rimuovere dal kit); `sustainability.html` è
interamente commentato (non attivo); `cards-payment-00` è un SVG statico non
stilato da alcun CSS; l'autocomplete è libreria GOV.UK con CSS inline (⏸️
team); `funnel-stepper` ha lo stepper in `myp.css` (app), non in core (⏸️ team).

**Costruzione completata (30/07, stessa notte)** — tutti gli 11 punti
dell'ordine chiusi: liste allineate + arrow-large; Media/Default; Embed/Video;
Social bar (+ atomo mail); Object related; Box summary (+ token
display/surface/grey); campaign-alfa e btn-cta **già coperti** (banner-campagna,
has-label=false); drilldown + offcanvas costruiti da SPEC-NAVIGATION.md;
page-shell **già coperto** (board Grid & layout). Estensioni: pagination
disabled, hero-subtitle contestuale, tab verticali. In parcheggio per assenza
di markup: switch-round, ratio-3-7/16-9, breadcrumb-trim, autocomplete GOV.UK,
funnel-stepper. Lista renderer: select-cyan, composita drilldown 3-layer,
contenuti offcanvas, hero carousel-double.

**Backlog tipografia arricchito**: heading/medium ha letter-spacing 0 ma il
kit h2 usa +0.16; nuovo `body/medium/semibold` (16/24/600 — il vero peso kit
di fw-semibold/h4.fs-medium/tab verticali) con `component/object-related/heading`
identico da consolidare; nuovi `component/drilldown/heading` (22/30) e
`component/object-related/heading`, `component/abstract/hero-subtitle`
(responsive 16·16·20·20 / 24·24·28·28).

## Censimento inverso Figma→kit ✅ primo giro (30/07, sera)

Direttiva utente: la copertura vale nei due sensi — ciò che è sul Figma senza
ancora nel kit **si elimina**. Esito completo in **`ELIMINAZIONI.md`**:
- inventario di ~130 root su 8 pagine; ~32 sospetti verificati da agente su
  tutte le fonti (core, app, vendor, markup, pagine, JS);
- **7 set eliminati** (tab/mobile, tab/alfabeto, card/codice-sicurezza,
  nav-posteID, header/PosteID, abstract/profilo-PosteId,
  abstract/logo-PosteID-Prelogin) + 2 varianti Media duplicate del giorno;
- **3 salvati dal secondo controllo** (main-header-DTO = fedbar sotto
  nome-progetto; head-my-poste = banner consulente verbatim in
  myposte/index.shtml; carousel-b = dot-bar slick) → regola dell'ancora
  estesa nella skill: cercare anche stringhe di contenuto e equivalenti
  semantici;
- **registro consolidamenti** a 7 voci (tre sistemi di liste, famiglia
  header, circle-progress doppio, level-range doppio, .legacy accordion,
  bottoni on-* → Parcheggio 10, naming carousel-b/head-pill);
- correzioni: stepper e media-wizard sono CORE (non app); file-upload si
  chiama dragging-upload/input-upload.

## I tre assi, e cosa porta ciascuno (deciso il 30/07)

Il file confondeva tre informazioni diverse in un solo posto. Vanno tenute separate,
perché la skill lo dice e perché qui è già costato: **non confondere lo stato di
pubblicazione col tier** — un pattern può essere pubblico, un atomo può essere privato.

| Asse | Dove vive | Valori |
|---|---|---|
| **Funzione** — cosa fa | la **page** | Action · Containment · Data display · Feedback · Input · Navigation · Overlays · Section |
| **Tier** — cosa può consumare | il **prefisso del nome** + la lane dentro la page | `.atom/` → `.building-blocks/` → `.pattern/` → pubblico (senza punto) |
| **Visibilità** — chi lo deve trovare | il **punto** iniziale | col punto = invisibile negli Assets e in instance-swap |

Regola che ne discende: **il punto dice «interno», la parola dopo dice il tier.** Oggi
coincidono, e va bene; se domani un pattern dovesse diventare pubblico si toglie il
punto e resta `pattern/`, senza rinominare la gerarchia.

### Nomi dei token: scrivere il tier solo dove la collection non lo dice già

Stessa logica dell'eco negli Assets (`Cards › Card`): se la collection si chiama
`Semantic`, ogni variabile dentro chiamata `semantic/...` ripete l'ovvio.

> **Il prefisso porta il tier solo dove la collection non lo dichiara. Un gruppo che
> non discrimina niente va via.**

Applicato il 30/07 — 292 rinomine, i binding sono per id quindi non si rompe nulla:

| Collection | Prefisso | Perché |
|---|---|---|
| `.Primitives` | `primitive/` **via** | la collection è il tier |
| `Semantic` | `semantic/` **via** | idem |
| `Theme` | `semantic/` e poi anche `color/` **via** | tutte e 8 sono COLOR: `color/` era degenere. Ora legge `surface`, `text`, `interaction/label-on-fill` |
| `Responsive` | `semantic/` `component/` `tech/` **restano** | la collection dichiara l'**asse**, non il tier: qui il prefisso è l'unico posto dove il tier è registrato |
| `Typography Variant` | `semantic/` `component/` **restano** | idem, due tier convivono |
| `.Documentation` | `tier/` **resta** | namespace che può acquisire fratelli (`cover/`, `specimen/`) |
| `Semantic` | `color/` **resta** | discrimina davvero: 103 color contro elevation, spacing, radius, stroke, size |

**Conseguenza che sembra un'incoerenza e non lo è:** i token di elevazione si chiamano
`elevation/*` in `Semantic` e `semantic/elevation/*` in `Responsive`. Stesso tier, due
scritture, perché nella prima la collection dichiara il tier e nella seconda dichiara
l'asse.

⚠ **I documenti storici** (`MEDIAZIONE-FIGMA.md`, `DIVERGENZE-FIGMA.md`,
`PROPOSTA-TEMA.md`, `INTERNALIZZAZIONE.md`) citano i nomi **vecchi**: sono resoconti
con una data e non vanno riscritti. Per leggerli: togli `semantic/` e `primitive/`
dai nomi di token di `Semantic`, `Theme` e `.Primitives`; i `semantic/typography/*`,
`semantic/elevation/*` e `semantic/layout/*` di `Responsive` sono invariati.

**`.context-specific/` non è un tier, è uno stato** («legacy, fuori DLS»): va rinominato
`.legacy/` (2 componenti, `accordion-header/search/*`). In backlog.

### Composizione: Section, Template, Pagine

- **`Section` resta una page funzionale a pieno titolo**, non un tier intruso: il CMS in
  produzione **compone le pagine a partire dalle sezioni**, quindi «sezione» è
  vocabolario del dominio, non gergo Figma. È la ragione per cui non la rinomino
  `Patterns` — collide anche col prefisso `.pattern/`, che sta a livello di componente.
- **Nessuna page `Template`.** Le pagine d'esempio sono **frame** in «Pagine di
  esempio» (decisione PR #1: sono composizioni, non componenti, ed escono da Code
  Connect). La page `Template`, vuota, è stata eliminata.
- ~~**Il vero componente di tier template manca**: `layout/page-shell`~~ ✅ **costruito
  il 07/08**, insieme al resto del tier di layout che mancava — `layout/content`,
  `layout/content-wrap` e `.atom/skip-link`. Sta sulla page **Template** (che esiste ed
  era vuota), sezione «Layout di pagina». Gli `<aside>` offcanvas **non** ci stanno
  dentro: sono sovrapposizioni, e si compongono con `Offcanvas/Default` sopra la pagina.
- **`Backup` è temporanea**: muore quando finisce la conversione delle 24 pagine.

> **Ciclo Showcase, aperto il 07/08 — governo in [`SHOWCASE.md`](SHOWCASE.md).** Lì
> stanno i tredici gruppi dell'indice del kit (che è la tassonomia che «Pagine di
> esempio» deve rispecchiare), lo scheletro misurato su **54 pagine su 54**, la
> forma di `<main>` e del layer `.content` / `.content-wrap` / `.container`, i nove
> token creati o corretti, e la prima pagina costruita. Tre cose da non ri-derivare:
> gli **skip link sono due** (il terzo del README è un `<button>`, e la terza voce
> esiste solo nell'`index.shtml` del kit); `<main>` tiene una **sequenza piatta** di
> `.content` e `#content-main` è uno di quelli, non il loro genitore; a dipingere è
> **sempre** il `.content-wrap`, mai il `.content` — tranne nelle intestazioni.

> ## 🛑 Riapertura del Ciclo Showcase (08/08) — le 50 pagine sono **impaginate, non fatte**
>
> Il cancello di accettazione delle pagine d'esempio (`SHOWCASE.md` §3, punto 8:
> *«screenshot a scala 1 del frame confrontato col kit renderizzato alla stessa
> larghezza»*) **non è mai stato eseguito**. Al suo posto girava un confronto di altezze
> — che è la **somma** di tutti i difetti di una pagina, quindi non ne nomina nessuno.
> Rilievo dell'utente; verbale completo in `SHOWCASE.md` §4-novodecies.
>
> Il ciclo torna **aperto** con cinque voci, in quest'ordine:
>
> | # | voce | misura |
> |---|---|---|
> | 1 | **Cancello visivo sui 200 frame** | 50 pagine × 4 bande, affiancate al kit alla stessa larghezza. È lo strumento che decide *dove* misurare, non il verdetto |
> | 2 | **Contenuti veri** | sei pagine al 33-55 % di testo di default: `scheda-default` 162/310, `brand` 88/176, `home` 84/155, `landing` 62/112, `premium` 62/143, `gamma` 48/146. Le undici concept sono a 0-4 |
> | 3 | **Caroselli** | 28 istanze su 15 pagine, rese come pile invece che come file che scorrono |
> | 4 | **Immagini per banda** | 82 asset su 20 pagine, con la partizione e il taglio giusti e la versione `@2x` — prima leggere [`ASSET-GRAFICI.md`](ASSET-GRAFICI.md) |
> | 5 | **Le due guardie di forma**, permanenti | stesso numero di blocchi `.content` (fuori su 4 pagine) e **stesso numero di immagini alle quattro bande** (fuori su 10) |
>
> **Le guardie del punto 5 vanno per prime**, perché si calcolano **senza il kit** e in una
> chiamata sola: nel kit `<picture>` scambia la sorgente e non aggiunge elementi, quindi il
> numero di immagini di una pagina è costante sulle quattro bande — verificato su tutte e 20
> le pagine con immagini che scattano. In Figma `home` fa **30/36/28/28** e `brand`
> **8/18/10/12**. *Quattro frame della stessa pagina che non contengono lo stesso numero di
> immagini non sono la stessa pagina.*
>
> ⚠ **Trappola che invalida i censimenti già fatti su queste pagine**: `findAll` e
> `findAllWithCriteria` **non attraversano gli SLOT** (0 contro 155 testi sul frame
> `home · Homepage — lg`). Tutto il contenuto vive nello slot `Contenuto` di
> `layout/page-shell`. Ogni conclusione del tipo «zero segnaposto» o «zero istanze di X»
> presa con `find*` va rifatta con la ricorsione esplicita.
>
> **Due errori di metodo, che sono lo stesso errore**: `ASSET-GRAFICI.md` esisteva dal 06/08
> e non è stato riletto (due giorni a misurare dal DOM una cosa già scritta nel repo), e la
> regola del cancello visivo era già nella skill. *Un documento di progetto che non viene
> riletto costa come non averlo.*

### Layout di pagina: già tokenizzato, non documentato

Griglia, margini e container **sono già token** (`tech/grid/*`, `tech/container/*`, più i
grid style `grid-container` e `grid-content` bindabili) — cioè il livello che la skill
chiama «the template's own layout is a token layer» qui esiste. Manca la **documentazione**:
Foundations ha solo Color palette e Typography. Mancano **Spacing, Elevation, Radius,
Grid & layout**. In backlog, ed è parte del Ciclo 0.

### La griglia `tech`: come e perché è fatta così (dall'autore, 01/08 — verificata su Bootstrap)

Regola d'interpretazione, non un'ipotesi: **prima di leggere un valore di
`tech/grid/*` o `tech/container/*` come un difetto, si legge questo.**

#### 1. Il meccanismo, e il vincolo che lo produce

La famiglia **emula Bootstrap 3 dentro Figma, che non sa fare margini negativi.**
Verificato riga per riga in `assets-da/vendor/bootstrap/css/bootstrap.css`:

| fatto | dove |
|---|---|
| `box-sizing: border-box` globale | `:1070` |
| `.container` padding 12+12, width **744 · 964 · 1164** da 768/992/1200, **nessuna width sotto 768** | `:1584-1604` |
| `.row` margin `0 -12` | `:1611` |
| `.col-*` padding `0 12` | `:1623-1628` |
| le larghezze delle colonne sono **percentuali della riga** (`100%`, `50%`, `8.33333333%`) | `:1632-1667` |

Ne segue l'aritmetica esatta, e sono due misure per la stessa colonna:

```
riga        = box del .container            (i -12 restituiscono i 24 del padding)
box col-N   = (N/12) × box del .container   ← CON gutter
contenuto   = box col-N − 24                ← SENZA gutter
```

| famiglia | cos'è | col-12 a lg |
|---|---|---|
| `tech/grid/width/`**`container`**`/col-N` | **con gutter** — il box della colonna | 1164 |
| `tech/grid/width/`**`content`**`/col-N` | **senza gutter** — il contenuto visibile | 1140 |

**È un compromesso, ed è quello giusto:** senza margini negativi le due misure non si
ricavano l'una dall'altra dentro un frame, quindi vanno tenute entrambe. La costante 24
fra le due famiglie **è il gutter**. *(I nomi suggeriscono due griglie diverse: è un
limite del battesimo, non del meccanismo.)*

#### 2. Il limite del compromesso: una base sola

**In Bootstrap qualunque colonna si può ridividere in 12.** Una riga annidata vale il
**box** della colonna che la contiene, e da lì si ricomincia. Perciò:

> **il box (con gutter) è la misura *componibile* — si moltiplica; il contenuto (senza
> gutter) è *terminale*.** `col-6` dentro `col-10` a md fa `(6/12)×(10/12)×964 = 401,67`,
> e quel numero **nella tabella non c'è**.

Misurato dal DOM su `assistenza-recupero-credenziali.shtml` a md, e combacia con
l'aritmetica alla seconda cifra:

```
.container 964 → .row 964 → .col-md-10 803,33 → .row annidata 803,33
                → .col-xs-12 803,33 → contenuto 779,33
```

La famiglia porta **una base sola**, quindi copre il primo livello di annidamento
(`container/col-10` a md = 803, ed è proprio quello). Più a fondo il numero **va
calcolato, non cercato qui.** Ed è anche il motivo per cui prima di legare uno di
questi token bisogna verificare **di quale contenitore** la colonna sia davvero una
frazione: precedente già pagato, `component/card/wizard/content-width`, giusta di
rapporto e sbagliata di base perché la riga viveva in un offcanvas largo 548 fisso.

#### 3. I viewport

Seguono i breakpoint, ma **quelli di default sono di prototipazione**:
`tech/container/default-width` (390 · 744 · 964 · 1164) a xs porta una larghezza scelta
per prototipare in Figma, non una soglia che il kit dichiari. Da sm in su coincide col
container Bootstrap perché lì il container *è* un numero fisso.

#### 4. Cosa resta da correggere, e sono due cose di natura diversa

La base è il box del `.container` del breakpoint. **Combacia su tutte e 12 le colonne a
md (964) e lg (1164).**

- **A `sm` è un difetto oggettivo, di 1px.** In file vale 743; il vero è **744**. La
  prova non è il col-12 ma la *forma dell'errore*: con base 744 tornano le colonne 1-6 e
  sbagliano le 7-12 (`col-7` 434 contro 433, `col-12` 744 contro 743); con base 743
  tornano tutte e dodici. Ed è la **colonna xs copiata tale e quale**. Il DOM misura
  **744** a 768, 900 e 991, e `tech/container/default-width` dice 744 nello stesso file.
- **A `xs` non c'è un vero da trovare.** Il `.container` è fluido, quindi una base fissa
  è una **scelta di prototipazione da dichiarare**, non un valore da dedurre. Oggi vale
  743, che non è né la viewport di default (**390** → 366 senza gutter) né la cima della
  banda (**767** → 743 senza gutter). **È una decisione: Parcheggio n. 12.**

## Ciclo Action ⬅ aperto (iniziato il 30/07 sera)

**Fatto, verificato per numero e per schermo:**

- **Censimento doppio** (agenti read-only): tavola Action (15 set + 2 componenti,
  4 sezioni) contro il contratto `.btn-*` del kit (`core.css:9931-10440`: stati
  completi con disabled a 10341-10372, hover `#4270e4`, active `#00297a`, focus
  solo outline `#E47701`; niente `.display-pop`; responsive quasi tutto
  ripetizioni di valori — classi opt-in `.btn-*-responsive`, non media-driven).
- **`button/href`: asse `state` completato con `disabled`** (kit 10341-10372):
  +22 varianti (11 On Light + 11 On Dark), 102 → 124, clonate dalle `enabled`
  con `componentPropertyReferences` riagganciati a mano (trappola 1) e ripittura
  sulla convenzione di famiglia (`Semantic:color/interaction/default/*/disabled`;
  fondo secondary: `Theme:surface` in light, `Theme:interaction/background` in
  dark — il kit usa `!important`, quindi il bianco vince anche in dark).
- **Fondo `#fff` del secondary enabled** (kit r. 10050): fill `Theme:surface`
  aggiunto dove mancava — 4 varianti href On Light, 1 `button/default/on-light`,
  1 `button/icon/on-light` (2 l'avevano già: il difetto era a macchia, ora
  uniforme).
- **Singleton `button href/secondary/button/xs/disabled/false/before` assorbito e
  cancellato**: 77/77 istanze vere scambiate sulla variante nuova del set
  (riflessi a zero da soli), comprese 73 dentro ghost main. Legava una variabile
  **deleted-still-bound** della `Theme` locale (`component/action/button/icon/disabled`),
  che con lo scambio perde l'ultimo consumatore noto.
- **Ordine della tavola** (livello sezioni): rinomina `Button groups · Buttons ·
  Href buttons · Links`, fila unica a `y=0`, gutter 200, ordine alfabetico.

**Passo 1 sulle altre famiglie (30/07, tarda sera):**

- **`link/default` conforme al kit**: enabled `#0047bb` (`label/icon enabled`),
  hover `label/hover` + `UNDERLINE` — combacia con `a{color:#0047bb}` e
  `.btn-link:hover` (underline + `#4270e4`, `core.css:10332-10335`).
- **Chip / button-group: due verdetti sbagliati prima di quello giusto** (prima
  `.btn-filter`, poi `.square-control` — entrambi corretti dal team). La
  controparte vera è **`.switch`/`.lever`** — «Radio switch» (esclusiva) e
  «Checkbox switch» (additiva), `label.switch > input + span.lever` in
  `.container-switch` (`pills-light-genericform-otherelements.html:334` e
  `:447`, pagina dei form). E il confronto stato-per-stato **promuove il
  modello Figma**, che avevo dato per inventato:

  | | Figma `chip/*` | kit `.switch input + span.lever` (`core.css:5844-5911`) | |
  |---|---|---|---|
  | base | pillola, fondo bianco, bordo/testo blu | `#fff`, bordo `1px #0047bb`, testo `#0047bb`, raggio `1.875rem`, font 14/600 | ✔ |
  | hover | fondo `background/hover` + inverted | **pieno**: `#4270e4`, testo `#fff` (`:5856-5862`) | ✔ era giusto |
  | selected | fondo `background/enabled` + inverted | **pieno**: `#0047bb`, testo `#fff` (`:5864-5869`) | ✔ |
  | icona | 24, inverte su hover/selected | `1.5rem`, `fill #0047bb` → `#fff` (`:5833-5841`, `:5877-5880`) | ✔ |
  | check | solo su `multiple` selected (swap a `006a-success`) | **solo su checkbox** checked: icona nascosta, ✓ iniettato (`:5886-5911`) | ✔ |
  | stati | enabled/hover | **né disabled né responsive nel kit** | ✔ l'asse corto è giusto |
  | padding-x | 16 (`spacing/padding/md`) | **20** (`0.125rem 1.25rem`, `:5848`) | ⛔ vedi sotto |

  **Fix fatto**: nel set pubblico la riga `single` usava `006a-success` (il ✓)
  come icona di **tutte** le chip — esempio fuorviante (il kit non inietta
  check sul radio): swappata all'icona neutra della riga multiple, 5 istanze.

  **Il difetto vero è di scala, non di chip: manca il gradino 20.** Nessun
  token semantico di spacing risolve a 20, e infatti anche il **bottone xs**
  lega `spacing/padding/md = 16` dove il kit dice `2px 20px` (`core.css:9953`,
  identico allo switch). Due famiglie schiacciate a 16 dallo stesso buco →
  Parcheggio n. 11 (il nome del gradino tocca la collisione di vocabolario
  già in backlog).

  Differenze minori registrate: geometria del ✓ sul checkbox checked (testo a
  ~48px in Figma contro 56 del kit); variante kit `switch-round`
  (`:5871-5875`) non modellata.

**Passo 3 — responsive (30/07, notte):** l'`.atom/button-href-group` era cablato
bene ma su **due boolean cancellati** (`component/button/container/responsive-size-{xs,md}`,
deleted-still-bound): ricreati in `Responsive` (true/true/false/false e inverso)
con descrizione, 8 visibilità rilegate, zero morte. `button-group/default` aveva
l'asse `responsive` **inerte** (varianti identiche) e la base a taglia xs dove il
kit ha `.btn` = 52: base portata a `Size=default`, e in `responsive=true` la
`Size` delle istanze è ora **pilotata dal driver STRING**
`Responsive:component/button/group/responsive-size` (xs·xs·default·default — il
meccanismo sanzionato, esisteva già coi valori giusti). Verificato con binding e
screenshot.

**Passo 2/4 — descrizioni e chiusura:** 15 set con `description` che cita classe
kit e file:riga (incluse le note di Parcheggio sui casi ambigui: on-white/on-light,
on-brand, on-dark, href).

**Retrospettiva skill (passo 5):** tre fatti aggiunti a `SKILL.md` §6 —
`swapComponent` attacca dentro i ghost main (la trappola dell'evaporazione è
dell'`appendChild` negli slot); `clone()` in un set GRID si posiziona da solo;
un modo può pilotare un asse variante via STRING legata alla property
(`setProperties` + `createVariableAlias`), col gemello-trappola dei boolean di
visibilità deleted-still-bound.

**Il ciclo Action è chiuso** sui suoi passi; restano in backlog le voci emerse
(switch-round, geometria del check, ghost myposte) e nel Parcheggio le
decisioni 9-10.

## Ciclo Input ⬅ aperto (iniziato il 30/07, notte)

**Censimenti**: tavola Input (22 set + 1 componente, 340 nodi TEXT, 0 senza
style sui sorgenti) contro il contratto form del kit (`_forms.scss` →
`core.css:4822-5911`: campi a sottolineatura `#909194` h40, focus bordo 2px
`#0047bb` + outline `#E47701`, stati `#ba1b1b`/`#df7400`/`#006d36`, floating
label, note corsive senza varianti di stato, checkbox/radio a pseudo-elementi
senza hover, select con freccia SVG e variante mobile `select-cyan`, textarea
raggio 8 e disabled tratteggiato su 4 lati; responsive: 3 regole vere).

**Fatto:**

- **Il «doppione» `square-controls/sm` non era un doppione**: `2128:1661` è il
  ratio **2:1** del kit (255×128) col nome del 4:3 → rinominato
  `square-controls/ratio-2-1`. E la voce di backlog «square-control non
  modellato» era **sbagliata**: i set esistono su Input coi binding giusti
  (surface/evidence, bordo 1→2px `interaction/border/enabled`, raggio 8) e gli
  stati corti corretti (il kit non ha hover né disabled). Ri-censire prima di
  agire, sempre.
- **L'unico letterale sorgente di `text-field`** (icona di stato error
  `#ba1b1b` a mano) legato a `Semantic:color/feedback/icon/error`.
- **Ordine della tavola**: la page non aveva sezioni (5 frame sciolti) →
  avvolti in SECTION nominate al plurale, fila alfabetica a `y=0`
  (`Selects · Sliders · Text inputs · Toggles · Uploads`), gutter 200,
  margini 80 verificati non-negativi, screenshot ok.

**Seconda tranche (30/07, notte):**

- **Il backlog «17 Label» è chiuso con un solo style.** Creato
  `component/tag/label` (body extrasmall + semibold, gli stessi token che i 7
  Label dei main `.atom/tag` legavano per nodo — nessuno style esistente aveva
  quella combinazione) e vestito sui 7 main su Feedback: i 4 di Input e i 6 di
  Section seguono per eredità. Verificato: 4/4 su Input, zero scoperti nel set
  `toggle/boxed-group`.
- **Il TEXT «25%» non era un difetto**: due segmenti con due style legittimi
  (`body/extrasmall/strong` + `regular`) — il MIXED era la somma, non una
  scavalcata.
- **Confronto valore-per-valore dei campi**: h40 ✓, active 2px `#0047bb` ✓,
  error/warning/valid ✓, disabled tratteggiato ✓, textarea raggio 8 ✓ — e
  **un solo scostamento, sistematico**: il bordo a riposo legava
  `color/display/border/default` (`#e2e2e6`) dove il kit dice `#909194`
  (`$color_neutral_60`, `core.css:5090`). Rebind su `Semantic:color/neutral/60`
  (la grammatica già usata dai token delle liste): 14 stroke su text-field,
  select, textarea, search e OTP. E le tessere square-control avevano lo
  stesso token dove il kit ha `#D8D8D8` **hardcoded anche nel kit**: creato
  `Component:square-control/border-default` = #D8D8D8 (la regola di
  `modal/title`: decisione di componente che il semantico non può nominare) e
  legato sulle 3 varianti default. Riverifica: 4/4 valori = kit.
- **Descrizioni**: 15 set principali con classe kit e `file:riga`.

**Terza tranche (30/07, notte fonda):**

- **Toggle switch conforme al kit** (track 36×16 `#e2e2e6`→`#dae2ff`, pomello
  bianco col meno / blu col check) con **un fix**: acceso+disabled era identico
  ad acceso, il kit dice pomello `#4270e4` (`core.css:6052-6055`) → creato
  `Component:toggle/knob-on-disabled` (letterale: i soli semantici a quel
  valore hanno ruolo *hover*, legarli a disabled mentirebbe nel nome) e legato.
  Spento+disabled resta com'è di proposito: il blocco kit è commentato.
  Differenza minore registrata: pomello acceso 18px contro i 20 del kit.
- **Slider: due verdetti sbagliati in una tranche, poi i fatti.** Il kit HA lo
  slider (`.form-range`, `core.css:6357-6513`) e HA sia la **barra attiva blu**
  (`.form-range-track` `#0047bb` h6.4, `:6483-6489`, dimensionata dal JS
  `utilita.js:974-979`) sia la **bolla del valore**
  (`.form-range-rangeBubble` `#0047bb` 600, `:6471-6481`): il modello Figma
  era giusto in impianto. I difetti veri erano solo i grigi e le altezze:
  rail `#c6c6c9`→`#adb5bd` (`:6411`) e thumb disabled `#909194`→`#adb5bd`
  (`:6498`) via nuovo `Component:form-range/muted` (valore Bootstrap fuori
  rampa neutral), altezze barre 2→3.2 e 4→6.4. Verificato a schermo.
  Lezione ripetuta tre volte oggi: **prima il markup e il JS, poi il verdetto.**
- **Descrizioni complete**: +8 atom (23 totali sulla page), con le note di
  rinomina (`status`/`state`, «enabled error») e i difetti in programma.

**Chiusura (passo 5):** pomello del toggle acceso portato a 20 (kit
`1.25rem` in entrambi gli stati); retrospettiva nella skill — aggiunta a §1 la
regola «un censimento solo-CSS non può condannare un widget come inventato:
markup e JS prima del verdetto», costata tre verdetti sbagliati in un giorno
(chip, square-control, slider). **Il ciclo Input è chiuso.**

**In backlog dal ciclo:** variante mobile `select-cyan` (opt-in, solo xs:
fondo `#eef0ff` senza sottolineatura, `core.css:6706-6709`) — proposta:
variante `cyan` sul set select col fondo legato a un token `Responsive`
opt-in; costo M. Rinomine coordinate coi template CC (`status`/`state`,
`focused`/`active`, «enabled error»). Bolla del valore: verificare a schermo
la posizione sopra il thumb (kit `top:-100%`).

**In backlog (nuove):** incoerenze di naming fra set (`state` vs `status`,
`active` vs `focused`, il valore con spazio `"enabled error"`) — rinomina da
fare **in passaggio coordinato coi template Code Connect** (le property sono
stringhe nei template); ratio `3-7` e `16-9` del kit non modellati negli
square-controls; il main remoto anonimo `style=outline, size=s` (6 istanze) da
identificare.

**Trovate nuove (in backlog):** la famiglia di **~20 ghost COMPONENT_SET**
`pattern/myposte/*`, `myposte/*`, `pattern/homepage/*`, `MyPoste-1.10/*`,
`pattern/pagina-brand/2+2card` (ospitavano 73 istanze del singleton); 3 istanze
a 34px portate a 36 dallo swap (trappola 8, dentro ghost condannati);
`button/text/on-brand` senza `disabled` — il kit non ha un contesto on-brand,
legato al Parcheggio n. 9.

### Le categorie, in ordine (dopo il Ciclo 0)

Action → Input → Navigation → Display → Feedback → Section → Template → Pagine.
L'ordine si ridiscute a ogni chiusura. Pagine per ultima: il suo ciclo comprende la
ripresa della conversione interrotta (sotto).

---

## Il vecchio programma: stato al momento del cambio

- **Capitoli 1–4** — chiusi il 30/07, resoconti in `HANDOFF.md` §3–4.
- **Capitolo 5 (Pagine → frame) — interrotto a metà, stato congelato:**
  - La decisione, confermata dall'utente: convertire i 29 set in frame e
    **cancellare i set**, compresi i 26 pubblicati (`CHANGED`).
  - Fatto: **5 set su 29 → 20 frame**, per spostamento dei figli originali
    (bindings `minWidth`/`maxWidth`/`fills`, modi breakpoint espliciti e override
    preservati per costruzione — niente `createInstance`/`detachInstance`, che
    avrebbe perso i binding min/max). Pilota `template-template-form-esito`
    verificato **zero-diff** su 21 campi e a schermo; batch da 4 set
    (`template-Form - Base`, `Recupera Credenziali`, `cerca -cerca`,
    `Form - VOL`): 8 frame su 16 con **diff di soli conteggi**
    (`nText`/`nAll`/`nInstance` in calo, un binding `width` sparito su 2) —
    nessun contenuto perso (gusci a 0 figli, mosse = attese); la diagnosi non è
    stata fatta (sospetto: nodi che dopo lo spostamento risolvono invisibili).
  - Aggiornamento del riordino (stesso giorno): i **5 gusci svuotati sono stati
    cancellati** (refactoring autorizzato); i 20 frame stanno sulla page
    **«Pagine di esempio»** (`11039:77203`) — 16 con baseline in
    `sharedPluginData("ch5", "baseline")` (+ `fromVariant`), i 4 del pilota ne
    sono privi ma sono verificati zero-diff; la vecchia page coi 24 set restanti
    si chiama **«Backup»** (`2141:5010`). I 4 template Code Connect dei set
    cancellati sono stati rimossi dal repo (`tsc` e `parse` puliti, **271**).
  - Alla ripresa restano: la diagnosi degli 8, i 24 set rimanenti (97 varianti),
    la rimozione dei 12 template Code Connect di pagina restanti
    (`code-connect/pagine/README.md`), lo spostamento di `template-modale` fuori
    da Backup.
- **Capitolo 6 (responsive)** — assorbito nel passo 3 del ciclo.

---

## Parcheggio decisioni (team / distruttive)

Non bloccano nessun ciclo; ognuna ha la sua scheda in `HANDOFF.md` §4.

> **Nota 30/07:** l'autorizzazione al refactoring copre le **cancellazioni**, anche
> di componenti pubblicati. Le voci qui sotto restano parcheggiate solo dove c'è un
> vincolo tecnico d'ordine (migrare i consumatori prima di ritirare) o una scelta di
> modellazione — non per mancanza di autorizzazione.

1. ~~Ritiro di `.atom/list/item-container`~~ — **decaduta il 05/08**: il componente
   **non risiede su nessuna delle 10 page non vuote** (cercato per nome su tutte). O è
   già stato cancellato, o è un ghost che muore con le sue istanze. ⚠ Limite dichiarato:
   `findAllWithCriteria` non vede i `parent: null`, quindi questo è un «non risiede», non
   un «non esiste» — ma in nessuno dei due casi resta qualcosa da ritirare a mano.
2. ~~Instradamento `single-button/on-light` (81 istanze)~~ — **CHIUSA, e lo era già**:
   l'atto 38 (05/08) ha migrato le **57 istanze vive** sulle tre famiglie moderne
   (`button/default`, `button/text`, `button/icon`) — la mappatura che questa scheda
   chiamava «modellazione» è stata decisa lì, dagli assi. Ri-misurato il 05/08: il set è
   ghost con **536 istanze e ZERO vive**, tutte dentro altri ghost, e muore con loro.
   Il numero «81» non è mai stato aggiornato dal giorno in cui è stato scritto.
3. **Ritiro dei set `on-dark`** — **eseguito il 05/08 per i due set con consumatori**, e ogni
   passo è stato preceduto da una correzione, non da una migrazione. La scheda lo chiamava
   «modellazione»: era una catena di **difetti di valore**, e il ritiro è arrivato ultimo.
   - **`button/default/on-dark` ritirato** (16 varianti, 5 istanze migrate). Prerequisito: il
     fondo del secondary legava `Theme:surface` = **#000000** a dark, che il kit non dipinge
     mai. Corretto con due token di ruolo.
   - **`button/text/on-dark` ritirato** (16 varianti, 5 istanze migrate su
     `button/text/**on-white**` — il gemello che lega lo **stesso** token dell'etichetta).
     Prerequisiti, tutti misurati dal DOM: l'**hover era inventato** (Figma dava `#4270E4`, il
     kit non cambia colore); il **`pressed` valeva un colore che il kit non ha** — vedi sotto;
     e il pressed del text button **cambia col tema** (#00297A a light, bianco a dark), quindi
     ha avuto due token per modo. Dopo le correzioni: `on-white` risolto a dark coincide con
     `on-dark` su **16 varianti su 16**, e a light il pressed resta #00297A.
   - **`button/icon/on-dark` ritirato** (24 varianti, zero istanze) — ma **non era ridondante
     nemmeno lui**: 7 varianti su 24 divergevano, e su tutte aveva ragione `on-dark`. Due
     classi, entrambe con **incoerenza fra fratelli**: il fondo del secondary enabled legava
     `background/inverted` a taglia piena e `surface` a xs (due token diversi per lo stesso
     stato, ed entrambi sbagliati a dark — il kit rende **trasparente**); e il `secondary/xs`
     **disabled** non aveva alcun fondo dove la gemella a taglia piena ha bianco. Più
     l'icona del tertiary in hover/pressed, che nel kit **non cambia mai colore** —
     `interaction/icon`, misurato col mouse vero e col `:active` forzato via CDP (controllo
     positivo: il primary a light passa a #00297A). Dopo le correzioni: **24 su 24**, e il
     ritiro è diventato una cancellazione senza migrazione.

    **Direzione approvata dal team il 30/07.** Assorbe le voci 2 e 3 e il destino di
    `button/href`: **un'unica famiglia Button** che assorbe gli assi unici
    dell'href (link-look, taglia `lg`, icona dopo); la distinzione
    `<button>`/`<a>` portata da una **property non visiva** letta dal template
    Code Connect (Dev Mode resta giusto senza varianti grafiche doppie);
    migrazione delle 597 istanze href e dei consumatori `on-dark`/`single-button`;
    ritiro **annunciato** dei set ridondanti; una tavola di documentazione
    «stesso aspetto, markup diverso». Nel kit `.button-href` non esiste: è
    `.btn-*` su `<a>` — il parallelismo non giustifica il doppione, e ogni fix
    oggi si paga due volte (verificato coi fix disabled/#fff). Vincolo dettato
    dal team: la soluzione non deve complicare l'uso di Figma (gerarchia di
    priorità in testa al documento).
11. ~~**Il gradino 20 della scala di spacing**~~ — **approvato ed eseguito il
    30/07 sera** (`pill-inline`, conferma del team in chat). Creato
    `Semantic:spacing/padding/pill-inline` = 20 letterale (scope di `md`,
    `$description` che cita `core.css:9953` e `:5848` e il perché del
    letterale) e ripuntati i padding orizzontali: 8 varianti chip (da `md`=16),
    16 varianti `Size=xs` di `button/default/on-light|on-dark` (da `md`=16), e
    16 varianti xs con etichetta di `button/href` — che stavano a **24**, il
    padding del bottone md: terzo valore per la stessa misura, ora una sola
    fonte. 88 legami-sorgente verificati, screenshot corretti. Il vecchio testo
    della voce resta in history; la questione di scala generale (ordinali
    md/lg con un gradino in mezzo) resta nella «collisione di vocabolario» in
    backlog.
12. ~~**La base della griglia a `xs`**~~ — **decisa ed eseguita il 01/08**: base
    **767** (con gutter) / **743** (senza), cioè la cima della banda. Criteri dati
    dall'utente: *fedeltà di resa* e *praticità d'uso*, e puntano dalla stessa parte.
    **Fedeltà**: a xs il container è fluido, quindi l'unico numero *intrinseco al
    breakpoint* è il tetto della banda; 390 è una scelta di dispositivo e ha già il suo
    token (`tech/container/default-width`), e metterlo anche nella griglia collasserebbe
    una distinzione che il file fa apposta. **Praticità**: 767 alza tutti i valori,
    quindi i clamp si allentano e non stringono — 390 avrebbe forzato a rimpicciolire
    decine di varianti xs. Eseguita insieme alla correzione di `sm` (743 → 744), perché
    muovono gli stessi nodi. Atto 15.

## Ciclo Intro concept ⏳ aperto (06/08, atto 127)

**Costruito `hero/intro`** (set 12357:2958, page Section, sezione Abstract, colonna
`intro-concept` 12359:16698 con le 4 anteprime per modo): `concept` (a · a-promo · b) ×
`breakpoint` (xs | sm-md-lg) = 6 varianti, `contenuto` come **slot** `Advantage`.
Chiude il buco più grande del censimento — Concept B e Concept A PROMO non avevano
famiglia, e le quattro `hero/scheda-prodotto/*` modellavano solo la colonna del testo.
Misure in `scratchpad/kit-misure-concept.md`, prove e ragioni nell'atto 127.

| voce | priorità | resta da fare |
|---|---|---|
| ~~**Riempimenti dello slot `Advantage`**~~ — **chiuso il 06/08 (atto 128)** | — | Non c'era niente da estrarre: `List/Default` (family=check) e `.building-blocks/advantage-detail-spec/{contenitore,riga,boxed}` **esistono già**, e le quattro famiglie li istanziavano invece di contenerli. Lo slot ha ora un contenuto d'esempio (`esempio — elenco`). Trovati e corretti due difetti veri: il contenitore `.abstract-advantage` **non ha padding proprio** (0 su 11 pagine; il rientro lo porta l'utility per pagina — `pt-3`=16, `pt-2 pt-sm-3`=8/16, `base`=niente), e **la CTA sta dentro `.abstract-advantage`**, come cella della stessa `.row` del contenuto |
| ~~**L'impaginazione responsive dei cinque riempimenti**~~ — **chiuso il 07/08 (atto 134)** | — | La domanda «sono componenti o griglia Bootstrap?» l'ha decisa l'utente: **su CMS sono template selezionabili**, e un template è un'entità del sistema di authoring — ancora più forte di una classe CSS. Costruito **`.building-blocks/abstract-advantage` (12415:18271)**, `template` (base · elenco · elenco-np · tabella · boxed) × `breakpoint` (xs · sm · md-lg) = **15 varianti**, colonna `template-advantage` (12413:40) con le 4 anteprime per modo. Nello slot `Advantage` delle 9 varianti di `hero/intro` ora c'è un'**istanza**, e il `btn-container` fratello è sparito: nel kit il bottone è una **cella della stessa `.row`**. Misure delle celle in `scratchpad/allineamento.json` |
| ~~**Ritiro di `hero/scheda-prodotto/{base,elenco,boxed,tabella}`**~~ — **chiuso il 06/08 (atto 130)** | — | Spostate nella sezione **«Deprecati»** (12373:4211, page Section, in coda alla fila come eccezione dichiarata), non cancellate: un main cancellato non si può ri-ancorare e la library è pubblicata. Verificate prima con `getInstancesAsync` per variante, che vede i ghost: **zero istanze** su tutte e quattro, e niente di unico dentro — solo istanze di componenti che vivono per conto proprio |
| ~~**Altezza di Concept A a lg**~~ — **chiuso il 06/08 (atto 129)** | — | Scomposta voce per voce: `h1` ha `margin-top: 24` da md (e **collassa fuori** da `.abstract`, quindi in Figma è un padding sul contenitore, `component/hero/heading/margin-top`), i gap erano 16 dove il kit ha 8, il `.btn` porta 8/8 di margine e `.btn-container` altri 8 sotto **solo a xs**, e il bottone ora legge `component/button/group/responsive-size`. Ma il difetto residuo era un altro: le anteprime pinnavano **una sola** collection, e `component/abstract/subtitle/*` a lg diventa un **alias** verso `Typography Variant` — pinnato `pop` sul set e sulle quattro anteprime. Delta finale: **±1,19 ai quattro modi, 0 a lg** |
| **`.mode-img-{top,middle,bottom}`** | bassa | Modificatore dichiarato (`core.css:3312-3323`, da 768 in su) che **nessuna delle 11 pagine usa**: sposta il `<picture>` in alto, al centro o in basso. Oggi l'immagine è un livello ABSOLUTE e si sposta a mano. Se serve come proprietà, costa 3 varianti per concept |
| ~~**Il colore di fondo di Concept B**~~ — **chiuso il 07/08 (atto 132)** | — | Non erano colori: **sei SVG 4096×470 con un gradiente verticale a due stop**, e il `#EEF0FF` che avevo messo era il `background-color` di fallback di b05. Creati i **primi sei stili di paint del file** (`component/hero/concept-b/bg-01…06`, applicabili all'istanza perché il fondo è editoriale per pagina), più la tavolozza sulla board. `mode-light`/`mode-dark` non chiede varianti: è la collection **`Theme`**, con titolo e sottotitolo legati a `Theme:text` — anteprima `mode-dark` costruita |
| ~~**Il background `svg` di Concept B**~~ — **ritirata il 07/08 (atto 132)** | — | Era una mia confusione fra due asset. Il `4096×470 svg` che il PDF chiede **è** `bg-color-custom-0N`, e tutte e cinque le pagine b lo usano; quello commentato via è `.picture-pattern`, che è `940×470`. Due asset con lo stesso ruolo apparente si distinguono per le **misure**, non per il nome |
| **`component/button/group/responsive-size` è inutilizzabile con contenuto per istanza** | media | Scoperto il 07/08 (atto 132): **un alias su una property VARIANTE rende dipendente dal modo il valore di TUTTE le altre property dell'istanza**. Impostata `Label Text` mentre l'alias risolve a `xs`, a md e lg torna al default del set. `hero/intro` ha dovuto passare a tre bande di breakpoint con `Size` letterale. **Da verificare sugli altri consumatori dell'alias** — se ne hanno con testo personalizzato, hanno lo stesso difetto e non si vede |
| ~~**`myposte-bacheca-lg/-sm` fuori dalla famiglia `boxed`**~~ — **chiuso il 07/08 (atto 131)** | — | Erano due varianti di `.building-blocks/advantage-detail-spec/boxed` che modellavano il chip «Ricevuta» della bacheca: nel kit è `.box-rack.bg-cyan` che **avvolge** una `.list-file.list-black`, cioè l'annidamento **inverso** di `list/file/item` — nessuna variante può invertire un annidamento. Costruito `box-message/rack/file` (12377:10458, page Containment), 162,23×46 invariante alle 4 larghezze; **7 istanze migrate**, le due varianti rimosse, il set `boxed` da 4 varianti a **2**. `-sm` non aveva ancora affatto: le tre occorrenze del kit hanno classi identiche |
| **Il glifo nero della library è `#1a1a1a`, il kit rende `#000000`** | segnalare | Verificato su **un** glifo: `076a-description-m.svg` non dichiara `fill`, quindi rende nero pieno, mentre il main remoto disegna `#1a1a1a`. 26 valori su un canale, invisibili in pratica. Le icone vengono sempre dalla library esterna: è cosa da segnalare a chi la possiede, non da correggere qui. Da estendere agli altri glifi neri prima di aprire una segnalazione |
| **`textRangeFills` di `.building-blocks/list/item`: 7 main da chiudere a mano** | alta | Il TEXT porta due legami di colore — `boundVariables.fills` → `color/neutral/10` e `boundVariables.textRangeFills` → `color/interaction/default/label/enabled`: **vince l'intervallo**, e la lista dell'intro rendeva blu dove il kit dice `#1a1c1e`. Non è una vernice ma un legame, e **nessuna API di scrittura lo nomina**: `setRangeBoundVariable` non accetta il campo `fills`, `setBoundVariable('textRangeFills', …)` risponde *Unknown field*, e `setRangeFills` con una vernice ri-legata **tiene sulle istanze e viene annullata sulle main dentro un COMPONENT_SET** (verificato due volte in call separate). Le 23 istanze dentro i template sono corrette; le **7 main** restano da sistemare **a mano nell'editor** |
| **Proprietà annidate non esponibili da script** | media | `Voce 1…4` e `CTA` del set dei template stanno dentro istanze annidate che espongono già `label#…` e `Label Text#…`, ma `componentPropertyReferences` accetta solo `visible`, `characters` e `mainComponent`. Provato che **non serve** per non perdere il contenuto — gli override su istanze annidate sopravvivono al cambio di `breakpoint` e di `template`, Figma li ritrova per **nome** — ma la property resta la forma giusta e va aggiunta a mano se si vuole la garanzia |
| **Cambiando `concept` l'override d'immagine si perde** | bassa | Verificato con un esperimento: a·a-promo·b non si scambiano l'immagine. È coerente col kit (i tre concept usano file diversi, e `<picture>` cambia sorgente anche per breakpoint), ma va detto a chi userà la famiglia. Fra **breakpoint** invece l'immagine ora tiene, perché la catena è unica: `col-picture > pic-holder > picture > photo` in tutte e nove |
| **`type` è un asse a un valore solo su `advantage-detail-spec/boxed`** | bassa | Tolte le due varianti bacheca resta `type=stroke` da solo, che non porta più informazione. Togliere l'asse tocca **105 istanze**: rumore, non un difetto di fedeltà |

## Ciclo Assi responsive ✅ chiuso (06/08, atti 99-111)

**Chiuse tutte e due le metà.** Sottrattiva: −38 varianti su 14 famiglie (atto 99). Additiva:
delle **20** famiglie in lista, **9** rispondevano già ai modi, **8** non hanno bisogno di
nessun asse (misurate una per una, guardando), **2** risolte con variabili per modo
(`breadcrumbs`, `advantage-detail-spec/boxed`), **1** aperta come decisione — `tile/content`,
che chiede una *variante* perché a xs l'addon va `position: absolute` e Figma non sa pilotare
`layoutPositioning` con un mode.

> **Diciassette voci su venti erano rumore d'ancora.** Sei famiglie guardate a mano, sei ancore
> difettose, di quattro specie: selettore che prende un altro elemento; utility responsive
> dentro il selettore; livello sbagliato dell'albero; pagina che rende in un contesto d'app.
> Causa unica: **i selettori vengono dai template Code Connect, e un template descrive
> l'istanza in una pagina, non il componente.** Il prossimo lavoro di valore non è misurare di
> più — è **rifare le ancore**, che è anche l'unica via per cui i rapporti tornino a dire
> qualcosa.

### Storia (atto 99)

Direttiva: **«seguire il kit, creare meno varianti responsive possibile»**.

**Misura di base, da non ri-derivare** — 83 famiglie ancorate × 4 larghezze, due sonde
indipendenti sul DOM renderizzato (`tools/gate/scatti.mjs` per le proprietà e la scatola
dell'elemento ancorato, `tools/gate/riflusso.mjs` per l'impaginazione dei discendenti
fino a 12 livelli). **41 famiglie non rifluiscono affatto**; delle 42 che rifluiscono,
**sei** hanno bisogno di quattro bande distinte. Le forme frequenti sono `xs | sm-md-lg`
e `xs | sm | md-lg`. Rapporti in `scratchpad/gate/{scatti,riflusso}.txt`.

**Chiusa la metà sottrattiva: −38 varianti su 14 famiglie**, 8 istanze migrate con
`swapComponent`, zero istanze orfane nel file. Dettaglio e prove nell'atto 99 di
`ELIMINAZIONI.md`.

**Aperta la metà additiva — 14 famiglie a cui l'asse MANCA** (il kit cambia, la famiglia
non distingue). Costo M, priorità alta, e va misurata con gli stessi due strumenti prima
di aggiungere una sola variante — l'errore simmetrico a quello appena corretto sarebbe
crearne quattro dove il kit ne chiede due:

`Table/Default` · `Tile/Default` · `.building-blocks/tile/content` · `breadcrumbs`
(kit `md | lg`) · `button-group/default` · `button-group/chip` · `progress-bar/item`
(kit `xs-sm-md | lg`) · `.building-blocks/level-range` · `.atom/level-range/value` ·
`.atom/divider/separator` · `.atoms/carousel-arrows` · `Card/comparison/default` ·
`.pattern/card/news` · `.building-blocks/advantage-detail-spec/boxed`.

**E 4 famiglie con partizione diversa** (non «una di troppo»):
`.pattern/card/picture/mosaic-stretch`, `.atoms/carousel-b-item`,
`box-message/head-my-poste` (le varianti si chiamano `md-xs` e `lg-sm`: non sono bande
contigue), `Card/bg/config-01-stretch` — quest'ultima **da rileggere dopo il nuovo dump**,
perché con l'ancora corretta le sue 4 varianti risultano giuste.

> ⚠ **Primo passo obbligato del prossimo giro: rifare i dump.** ✅ **fatto il 06/08**
> (atto 100) — e rifacendoli sono usciti tre difetti degli strumenti, uno dei quali
> aveva già prodotto un verdetto sbagliato. La metà additiva **non è stata aperta**:
> l'elenco qui sopra è ancora quello vecchio e va riletto sui rapporti nuovi.

### ⚠ Stato dopo gli atti 102-103 (06/08): la lista MANCA va riletta, non eseguita

**«Metà additiva — famiglie a cui l'asse MANCA» è un nome che porta dentro l'assunzione
sbagliata.** Lo strumento misura *dove il kit scatta*; con **quale carrier** la libreria
risponde è una decisione separata, e la gerarchia dice *modo prima di slot prima di
variante*. Le prime tre voci lavorate danno tre esiti diversi e **nessuna** voleva un asse
variante:

| famiglia | esito |
|---|---|
| `.atom/divider/separator` | **nessun asse**: l'ancora prendeva un `div` di pillole invece di `hr.separator`. Voce cancellata. |
| `.atom/level-range/value` | asse reale, ma è un **valore** → due variabili per modo (`component/level-range/value/padding-x{,-active}`), non varianti. ✅ fatto |
| `button-group/default` | **risponde già** ai modi con una STRING per modo legata alla property `Size`. Aggiungerle un asse la peggiorerebbe. |

E il difetto di test che ne esce, che vale per tutte e venti:

> **Il test MANCA misura la presenza di un asse *variante*, non la responsività.** Cerca fra
> i nomi delle varianti una `breakpoint=…`. Una famiglia che risponde al breakpoint nel modo
> corretto — variabili per modo, STRING legate alle property — è per quel test
> indistinguibile da una che non risponde affatto, e il rimedio che l'etichetta suggerisce
> la **peggiorerebbe**. La domanda giusta è «risponde al breakpoint?», non «ha un asse?».

**Quindi l'ordine di lavoro non è l'elenco**: per ogni famiglia, prima *l'ancora regge?*
(due su tre non reggevano), poi *risponde già ai modi?*, poi *il carrier giusto è un valore
per modo o davvero una variante?*. Solo l'ultimo caso costruisce varianti.

### Rimisura del 06/08 (atto 115): MANCA 20 → **6**, e nessuna delle sei è quello che dice

Il difetto di test qui sopra è stato **eseguito**, non più solo annotato: `scatti.mjs` legge
ora `scratchpad/gate/permodo.tsv` (da `tools/gate/dump_permodo.js`) e distingue **MANCA** —
né varianti né legami per modo — da **PER MODO**, che sono **10 famiglie** che rispondevano
già col carrier giusto. Il censimento conta due carrier: i `boundVariables` dei nodi **e** gli
alias sulle property (`componentProperties[k].boundVariables.value`), che da soli spostano
`button-group/default` da «muto» a «risponde con `component/button/group/responsive-size`».

Delta completo: famiglie misurate 84 → 85, rifluiscono 43 → 42, impaginazione ferma 44 → 46,
DI TROPPO 2, DIVERSO 5 (invariati).

**Le 6 di MANCA, chiuse una per una il 06/08** (dettaglio e prove negli atti 115 e 116).
**Nessuna chiedeva una variante, e nessuna resta aperta.**

| famiglia | esito | lavoro |
|---|---|---|
| `progress-bar/item` | artefatto: larghezza scritta dal JS in percentuale | ✅ nessuno |
| `Embed/Video` | artefatto: `padding-bottom: 56,25%` del rapporto 16:9 | ✅ nessuno |
| `slider` | artefatto: il «riflusso» è `.form-range-track`, 25% di 301/654/874/1074 | ✅ nessuno |
| `breadcrumbs` | `trim-a` **non rende mai**: i 17 `span[data-trim]` stanno tutti in contenitori `hidden-sm hidden-xs`, e le 5 breadcrumb visibili a xs non ne hanno nessuno. Resta `trim-b` a md, che il modello **già** esprime (9999/9999/60/9999) | ✅ scritto nelle descrizioni, niente da costruire |
| `Table/Default` | il bordo **non cambia, cambia di proprietario**: sotto 768 passa dalla tabella al wrapper di scorrimento | ✅ `table/viewport-border` + `component/table/viewport/border-width` (1 a xs, 0 da sm) su `.building-blocks/table/responsive-viewport`, nodo `viewport-frame` |
| `text-field/OTP` | reale: il `margin-right` delle caselle è 4 a xs·sm e 8 da md (due bande chiuse) | ✅ `component/input/otp/gap` (alias a `spacing/gap/xs`·`sm`) sull'`itemSpacing` di `wrap`, e le 8 caselle da FILL a **FISSE 32** |

Chiusa per strada la voce di backlog sul filetto di scorrimento: è
`.table-responsive.table-overflow-{start,end} { border-{left,right}: 2px solid #E47701 }`
(core.css 11796-11802), **stato JS e non breakpoint** — e il set lo modellava **già**
correttamente con `position=none|start|middle|end`.

**Resta aperto (costo M, priorità media)**: verificare che le **12 PER MODO** partizionino come
il kit — il rapporto sa porre la domanda, non deciderla — e le **5 DIVERSO**. E un residuo
dichiarato: la casella OTP è alta **42** in Figma e **40** nel kit, difetto di
`.atom/input/OTP` e non del campo.

### Stato dopo l'atto 100 (06/08) — leggere prima di eseguire l'elenco qui sopra

**I dump sono freschi**, con un pezzo di strada in più: `dump_geometria.js` sfondava i
20 kb su Containment e Section e i due dump erano rimasti indietro di una sessione,
facendo risultare **sette famiglie come «non collassate» quando in Figma lo erano** (le
sette stanno tutte e sette su quelle due page). Ora il taglio della chiamata è un
parametro dichiarato — `PARTE = [quale, quante]` — e `tools/gate/unisci_geometria.mjs`
fonde le parti **rifiutandosi** se ne manca una o se il totale non torna.

**Due voci dell'elenco sono già cadute, e per ragioni opposte:**

- **`progress-bar/item`: il kit NON scatta, e il verdetto dello strumento è instabile.**
  La firma CSS — padding `0/10/0/10`, raggio 24, bordo 0, sfondo `#0047BB`, tipografia —
  è **identica** alle quattro larghezze, e l'impaginazione dei discendenti è ferma. Si
  muove solo la **larghezza**, che qui la scrive il JS in percentuale. Due esecuzioni a
  poche ore di distanza hanno dato `20 · 20,75 · 27,61 · 28,33` e poi
  `20 · 20 · 23,08 · 22,72`: nella prima le quattro larghezze sono distinte e la famiglia
  risulta **fluida** (scatola esclusa, nessuno scatto, fuori dalla lista); nella seconda
  xs e sm coincidono **per caso**, la scatola entra nella firma e la famiglia rientra in
  MANCA con `xs-sm | md | lg`. **Stesso kit, stessa ancora, verdetto opposto.**
  Non serve nessun asse: quella larghezza non è una proprietà del breakpoint.
- **`breadcrumbs` resta, e la riga «kit `md | lg`» è giusta ma per un motivo che non è
  quello scritto.** Fatti misurati, da non ri-derivare: il breadcrumb è dentro
  `hidden-sm hidden-xs` in **34 usi su 39** — sotto md non rende affatto; le uniche 5
  pagine che lo rendono a xs/sm sono le myposte, e **una sola** di quelle ha 3+ crumb
  (`bacheca-messaggio.shtml`), cioè è l'**unico posto del kit** in cui la regola
  `li + li:not(:last-child)` può accendersi sotto md. Le due rese sono davvero diverse —
  `trim-a` sostituisce l'etichetta intermedia con `…` (`a:after`), `trim-b` la tronca a
  `max-width:60px` — ma `trim-b` sta in `@media (min-width:992px) and (max-width:1199px)`,
  **banda chiusa**, quindi a lg il troncamento sparisce: misurato, lo span intermedio fa
  60px `inline-block` a 992 e 80,39px `inline` a 1200. Da qui il `md | lg`.
  ⚠ E un difetto del kit da segnalare: `data-trim="trim"` **non è mai emesso** sulle
  pagine dove il breadcrumb è visibile sotto md, quindi lì `trim-a` non nasconde niente e
  il `…` si somma all'etichetta invece di sostituirla.

**`.atoms/carousel-b-item` esce dalla lista «partizione diversa» con una diagnosi nuova**:
l'ancora era sbagliata (`.slick-dots li` prendeva i puntini di *tutti* i caroselli della
home e misurava il `<li>` invece del `<button>`). Corretta in
`#content-abstract-hero .slick-dots li button`. La partizione vera è **`xs | sm+lg | md`**
— tre varianti, e **non sono bande contigue**: `core.css` dichiara `0.5rem` a sm (`:7356`),
`0.375rem` a md (`:7394`) e di nuovo `0.5rem` a lg (`:7456`), in tre bande chiuse.
Questo **riabilita** i nomi di variante di `box-message/head-my-poste` (`md-xs`, `lg-sm`),
che erano in elenco come sospetti proprio perché non contigui: la forma esiste nel kit.

> **La fluidità si decide su quattro campioni, ed è un'euristica — non una misura.**
> «Quattro larghezze diverse ⇒ elemento fluido ⇒ la scatola non conta» regge finché la
> larghezza la decide il CSS. Dove la scrive il **JS in percentuale** — una barra di
> avanzamento, i puntini di un carosello — due bande possono venire larghe uguali per
> caso, la fluidità si spegne, la scatola entra nella firma e ne esce uno scatto che nel
> CSS non c'è. Non è correggibile dentro una sola esecuzione: **una scatola che cambia
> fra due esecuzioni non è una proprietà del breakpoint**, e per saperlo servono due
> misure. Nel frattempo `scatti.mjs` marca il caso invece di emettere un verdetto
> pulito — «solo la SCATOLA cambia, le proprietà CSS no» — ma **solo** quando nemmeno il
> riflusso discrimina, altrimenti metterebbe in dubbio famiglie come `Tile/Default`, che
> rifluisce davvero. Sospetti sulla lista attuale: **2 su 20** (`progress-bar/item`,
> `.building-blocks/tile/content`); gli altri 18 hanno una prova che non è la scatola.

> **Il kit non è mobile-first dove conta.** `bootstrap.css` usa solo `min-width`, ma
> `core.css` scrive quasi tutte le sue regole responsive in **bande chiuse**
> `(min-width … and max-width …)`. Una banda chiusa non cascata, quindi una proprietà può
> tornare al valore base e produrre una partizione **non contigua**. `scatti.mjs` ora
> riporta le **classi di valore** accanto alla partizione contigua e ha una sezione
> dedicata. Raggio d'azione misurato, da non gonfiare: **1 famiglia su 79**.

## Ciclo Commenti 07/08 ✅ chiuso (atti 142-166)

Dodici commenti nuovi dell'utente, letti dalla REST (`GET /v1/files/:key/comments`) e
proiettati sul nodo piu' piccolo che contiene il pin. Stato del file: **274 commenti, 235
radici, 100 aperte**.

| commento | esito |
|---|---|
| «questi dovrebbero essere bianchi» ×3 + «questa dovrebbe essere nera» | ✅ atto 142 — `textRangeFills` a `color/neutral/10` copriva `Theme/text` su **196 nodi**. Ma il quarto (Data display) resta **non capito**: v. sotto |
| «anche il button deve cambiare colore su sfondo scuro (vale per tutte)» | ✅ atto 142 — il pin `Theme=light` sull'istanza batteva il `Theme=dark` dell'antenato |
| «la barra di progresso rende molto diversamente dal kit» | ✅ atto 143 — 12 varianti su `xs \| sm-lg \| md`, riga 172/310 come la `ul` |
| «perche' non gli stili di testo? e la variante pop su lg?» | ✅ atto 144 — gli stili esistevano; il peso era Bold contro il 600 del kit; a lg i token erano letterali pop |
| «dei building blocks non serve l'anteprima» + «"qui sotto"??» | ✅ atto 145 — tolte le 4 anteprime di `template-advantage`, nota riscritta |
| «se sono superati li devi eliminare» | ✅ gia' fatto nell'atto 137 |
| «questa e' rimasta come l'avevo lasciata» (img di `hero-homepage/md`) | ⏳ aperto |
| «dobbiamo decidere se partire da xs o da lg per le tavole... io partirei da xs» | ⏳ **decisione da confermare** |

### Le due voci che restano, e perche' non le ho chiuse

**Le tavole partono da xs.** Censito l'ordine di lettura dei set con asse `breakpoint` sulla
sola page Section: **22 su 25 leggono `lg -> xs`**, cioe' il contrario di quello che l'utente
preferisce; i tre gia' a posto sono quelli costruiti negli ultimi giorni (`hero/intro`,
`.building-blocks/abstract-advantage`, `.atoms/carousel-b-item`). Lo sweep e' meccanico e a
rischio zero sulla resa, ma **la prima variante di un set e' quella di default** — quella che
esce quando qualcuno istanzia dal pannello Assets — quindi invertire l'ordine cambia il
default di 22 famiglie. Serve un si' esplicito su quel punto prima di eseguire.

**Il commento delle 08:17 su Data display** — «questa dovrebbe essere nera ma, non capisco il
perche', se la cambio mi cambiano anche tutte le altre». Il pin cade a (112, 16) dentro
`.building-blocks/list/item`, cioe' sulla **prima riga** (`family=check`), che misurata e' gia'
conforme al kit: disco `#EEDC00` (`color/list/check-surface`), glifo `#1A1C1E`
(`color/neutral/10`, come `010a-check-m.svg`), etichetta `#1A1C1E` via `Theme/text`. La
seconda meta' della frase e' spiegata — sei varianti condividono `Theme/text`, quindi
cambiarla le cambia tutte — ma **non si capisce quale elemento dovrebbe essere nero e non lo
e'**. Da chiedere invece che da indovinare.


### Chiusure e aperture del secondo giro (07/08, atti 146-148)

**Chiusi**: ordine delle tavole (42 set, confermato dall'utente), bullet del `.list-check`,
stati scuri dei bottoni (la voce di backlog era sbagliata: primary e secondary rendono identici
in chiaro e in scuro), pop sulle anteprime lg, i tre slot di `abstract-advantage`, e il check
«reggono anche in dark» sui 412 elementi di primo piano della sezione Abstract.

**Aperti da questo giro**, in ordine di valore:

- **Le voci di lista non seguono la rampa `pop`.** A lg col tema `pop` restano **16/24** dove il
  kit rende **18**. Il carrier: l'etichetta veste lo stile `body/medium/regular`, che lega
  `typography/body/size/medium` (Semantic, un modo solo). Il token giusto **esiste ed e'
  orfano**: `component/list-item/font-size` (default 16 - pop 18), zero consumatori fra stili e
  alias. Serve uno **stile di testo dedicato**, e prima va decisa l'interlinea: il kit ne rende
  **due diverse** nei due contesti (`18/24` nella colonna advantage, `18/26` dentro
  `box-editable-area`), quindi un token solo non basta e la domanda e' se sia il contenitore a
  doverla portare.
- **Il bullet in alto vale solo per `family=check`.** Le altre quattro famiglie della serie
  (`arrow`, `file`, `icon`, `arrow-large`) sono classi diverse del kit e **non le ho misurate**:
  hanno ancora `counterAxisAlignItems: CENTER`.
- **Un frame sciolto al primo livello della page Section**: `concept A - mode-promo`
  (12463:27528), l'istanza di prova dell'utente. Il cancello della tavola dice zero materiale
  sciolto: va dentro una section o cancellata, ma e' roba sua e va chiesto.
- **Il commento delle 08:17 su Data display** resta non capito (v. sopra).


### Tipografia: check e riparazione (atti 150-152, 07/08)

68 stili (58 testo, 6 colore, 2 effetto, 2 griglia), **48 firme distinte** fra quelli di testo risolvendo su 8 combinazioni. **Zero salti di tier.** La scala
dei titoli e' ora allineata al kit ai quattro breakpoint (verificato in call separata, 4/4 per
stile) e il duplicato `heading/large` = `heading/extralarge` non esiste piu':

| stile | kit | stato |
|---|---|---|
| `heading/extralarge` (`h1`) | 28/42/0,19 -> 36/44/0,24 da md, peso 600 | ✅ |
| `heading/large` (`.title-large`) | 28/42/0,19 costante, peso 700 | ✅ |
| `heading/medium` (`h2`) | 24/36/0,16 -> 28/42/0,19 a lg, peso 700 | ✅ |

**Aperto:**

- **I 6 prezzi di `abstract/vol`** stanno ancora su `heading/large`, che e' uno stile di
  titolo. Il kit da' `.price-currency` a **20/26 a xs e 24/26 a lg**, peso 600, e nessuno degli
  stili `component/pricing/*` copre quella rampa (`price-detail-cent` e' 24/26 costante). Serve
  **l'anatomia del prezzo** — intero, decimali, valuta — misurata su vol-01, non un
  ripuntamento a occhio.
- ⚠️ **La famiglia `component/link/*` va decisa per intera.** Nel kit **un link non ha una scala
  tipografica propria**: `a` eredita la misura del contesto, cambiano solo decorazione e colore,
  e non esistono `.link-xs`/`.link-sm`. Cinque dei sette membri (`xs`, `sm`, `sm-hover`, `lg`,
  `lg-hover`) hanno consumatori **solo sulla tavola dei campioni**; `md` ne ha una cinquantina
  veri. Ritirarne cinque su sette lascia una famiglia monca: o si ritira tutta ripuntando i
  consumatori di `md`, o si tiene tutta e si documenta perche'. **Non e' una pulizia, e' una
  decisione.**
- **Otto stili con consumatori solo su Foundations**: i cinque `link/*` di cui sopra piu'
  `heading/small-hover`, `body/extralarge/regular`, `component/note/regular`. La tavola dei
  campioni **e' un consumatore legittimo**: cancellare lo stile lascia la riga come specimen
  orfano, quindi ogni cancellazione va fatta **insieme** alla sua riga.
- **Duplicati veri con entrambi i lati vivi** (da decidere, non da eseguire): `heading/small-hover`
  = `card/phone-number-link`; `heading/large` = `offcanvas/title`; `table/caption` = `link/md` =
  `object-related/heading` = `body/medium/semibold`; `table/caption-body` = `card/card-content-p`
  = `body/medium/regular`; `button/label/xs` = `link/sm` (e la coppia hover).
- **`component/drilldown/heading`**: 22/30 Bold **senza nessun legame**, e **22 non sta sulla
  scala tipografica**. Da misurare dal kit prima di legarlo.
- **`component/abstract/hero-subtitle`**: tre campi su cinque letterali.
- **`component/card/phone-number-link` = `heading/small-hover`** a tutte e otto le
  combinazioni: duplicato vero, da fondere o da giustificare.
- Cinque coppie con **valori uguali e ruoli diversi** (`component/link/md` = `table/caption`,
  `button/label/xs` = `link/sm`, ...): non vanno fuse, vanno **documentate**.
- ⚠️ `typography/heading/*/medium` (Semantic) **salta ancora lo strato Responsive** e punta
  dritto su Typography Variant. Va bene per i cinque stili che lo consumano — nessuno di loro
  ha la rampa — ma e' una struttura che mente sul tier: se un domani uno di quei cinque dovesse
  diventare responsive, il posto giusto e' gia' li' e nessuno se ne accorgera'.

### Quando un token tipografico deve essere di componente (regola, 07/08)

Uno **stile di testo e' esso stesso un token composito**, e ha un tier come una variabile:
`heading/medium` e' un composito **semantico**, `component/button/label/xs` e' un composito **di
componente**. Le due scale corrono in parallelo e si toccano in un punto solo: lo stile **lega**
variabili, una per campo.

Da qui la regola, in ordine di applicazione:

1. **Il default e' semantico.** Un componente usa i token semantici finche' rende gli stessi
   numeri. Uno *stile* di componente puo' esistere lo stesso, legando solo token semantici:
   serve a dare un nome al **ruolo**, non a introdurre valori nuovi. E' il caso piu' frequente
   e il piu' sano.
2. **Si scende al tier di componente solo quando il valore e' una proprieta' del componente**,
   cioe' quando deriva dalla sua geometria e fuori di li' non vuol dire niente. Esempio vero:
   `component/button/label/md/line-height` = **46**, che e' l'altezza del bottone meno il
   padding — non e' un gradino della scala tipografica e non deve entrarci.
3. **Test operativo**: se sostituisci il token di componente con quello semantico, **cambia
   qualcosa?** Se no, il token di componente e' un doppione: aggiunge un punto di manutenzione
   e una possibilita' di divergenza, senza aggiungere informazione.

⚠️ **Il test va fatto su ruolo + valore, non sul valore.** Indicizzando per firma risolta (8
combinazioni) escono anche coppie che coincidono per caso — `component/accordion/indicator/size`
= 24 come `typography/size/6` — e non sono doppioni: un indicatore non e' un corpo di testo.

**Falliscono il test oggi (stesso ruolo, firma identica alle 8 combinazioni):**

| token di componente | duplica |
|---|---|
| `component/abstract/subtitle/{font-size,line-height}` | `semantic/typography/body/{size,line-height}/large` |
| `component/content-heading/{font-size,line-height,letter-spacing}` | `semantic/typography/heading/*/medium` |
| `component/abstract/hero-heading/font-size` | `semantic/typography/heading/size/extralarge` |

Nota: di `hero-heading` duplica **solo** la dimensione — l'interlinea e' 36 contro 42, ed e' una
proprieta' vera del carosello. E' l'esempio migliore della regola: **il tier si decide per
campo, non per token.**



### Chiusura del 07/08 (atti 165-166)

Tutti i commenti del 07/08 sono lavorati. Le due voci qui sopra:

- **le tavole partono da xs** — confermato dall'utente ed eseguito;
- **08:17** — chiuso su indicazione dell'utente, con la misura scritta nel thread.

Gli altri, uno per uno, con l'esito nel thread del commento (`POST /v1/files/:key/comments`
con `comment_id`): barra di progresso (atto 165), testo tagliato di `banner-campagna`,
larghezza dei box di `advantage-specs`, casistiche nelle anteprime, tenuta in dark, slot
gia' configurati, anteprime dei building block, spazio vuoto in Outcome, sbordamento di
`Carousel servizi`, icone social.

> **La REST non risolve un commento — e ora c'e' la prova, non l'impressione.** Otto forme
> provate, tutte 404, ma il verdetto vale perche' un `POST` di risposta sullo stesso thread
> risponde **200**: non e' il token, non e' il path base, l'endpoint non esiste. Risolvere
> resta un'azione da interfaccia; su ogni thread c'e' la risposta con l'esito, quindi e' un
> click.

### Aperto da qui (misurato oggi, non congetturato)

1. ~~**La sottolineatura dei link in dark.**~~ ✅ **CHIUSA il 07/08 (atto 167), e non
   perche' si sia trovato un rimedio: perche' non c'era il problema.** Sweep su **54 pagine**
   (`scratchpad/sweep-link-dark.mjs`, 0 non risolte): dieci rendono un `.mode-dark`, dentro ci
   sono **142 link e nessuno e' nudo** — 136 `.btn`, che dichiarano `text-decoration: none` e
   scavalcano la regola, e 6 voci di breadcrumb, che sono sottolineate **anche in chiaro**.
   Quindi `.mode-dark a` (`core.css:232`) su questo kit cambia solo il colore, che `Theme/text`
   gia' porta. Resta vero, ed e' una curiosita': `setBoundVariable('textDecoration', ...)`
   risponde *Unknown field* con STRING e con BOOLEAN.
2. **Le icone social non vengono dalla library.** Cinque varianti su sei di
   `.atoms/social-icons` sono vettori disegnati nel file; solo `mail` e' remota. Il kit usa
   lo sprite (`503a-facebook-c`, `504a-Instagram-c`, `505a-twitter-c`, `506a-youtube-c`,
   `507a-linkedin-c`) e nella library quelle icone non risultano: **da segnalare a chi
   possiede la library.** I vettori restano finche' non ci sono — un segnaposto qui
   peggiorerebbe la resa.
3. **Code Connect: 18 template su un node-id che non risolve, 2 su un set ghost.** Censito
   sui 163 template che puntano a questo file (143 sono a posto). Elenco e diagnosi in
   `scratchpad/cc-node-id-morti.md`. **Undici dei diciotto sono un difetto solo**: stanno in
   `code-connect/pagine/` e puntano a «Pagine di esempio», che e' stata svuotata — si
   chiudono col cap. 5. Le quattro `hero-scheda-prodotto/*` sono invece **disallineate, non
   morte**: la famiglia esiste, e' in «Deprecati» (atto 130), e basta ripuntare l'ancora.
4. **Il glifo di pausa e' diverso per costruzione** — kit 15,5 di inchiostro (font `slick`),
   library 15 (`dettaglio/057a-pause-m`). Non compensato di proposito; dichiarato sul
   componente. Da decidere col team se allineare lo sprite o accettarlo.
5. **`.atoms/carousel-arrows` rende 25,2** dove il kit misura **36×36** con 8 di stacco.
   Trovato misurando `banner-campagna`; non toccato perche' il componente ha altri
   consumatori.

## Backlog

Costo S/M/L e priorità alta/media/bassa, stimati quando la voce emerge.

| Voce | Costo | Priorità | Note |
|---|---|---|---|
| **Banner cookie** | M | media | **Aperta il 21/08** (richiesta utente). **Non è nel kit**: l'unica occorrenza di «cookie» in tutto `kit_posteit_current/` è la voce di piede «Preferenze Cookie» (`includes-da/footer/footer-content-extra.html:15`), e non esiste nessuna classe `.cookie*` in `core.css`. Va quindi preso **da poste.it in produzione**, che è una fonte diversa dal kit: prima di modellarlo va deciso *come* si misura (DOM della pagina live) e va scritto nell'ancora che la fonte non è il kit |
| **Bottone e video PiP «guarda il TGPoste»** | M | media | **Aperta il 21/08** (richiesta utente). Nel kit c'è **solo il logo**: `includes-da/header/header-content-fedbar.html:28-30` mette `img.logo-tgposte` (`logo-tg-poste@2x.png`) dentro un `a.pi-targetarea`, e `.logo-tgposte` **non ha nessuna regola CSS**. Il bottone e il video in picture-in-picture non ci sono — l'unica occorrenza di `picture-in-picture` è nell'attributo `allow` dell'iframe YouTube di `pills-light-content-video-youtube.html`, che è un'altra cosa. Anche questo va preso **da produzione** |
| **Bottone «back to top»** | S | media | **Aperta il 21/08** (richiesta utente), e questa **è nel kit**: `includes-da/footer/footer-content-extra.html:23` — `button.btn.btn-cta.btn-primary.back-to-top` con l'icona `007b-expand-less-m`. CSS a `core.css:10409`: `position: fixed`, `bottom: 20`, `right: 20`, `z-index: 100`, `display: none`, e un'**ombra propria** `1px 1px 5px rgba(50,50,50,0.65)` — non la ricetta della superficie. Lo accende il JS (`poste-it.js:91-112`) dopo **1200px** di scroll e lo spegne dopo 2s di inattività, quindi è **uno stato JS, non un breakpoint**. ⚠ È anche la voce che `CLAUDE.md` segnala come ambigua *per lo strumento*: in uno screenshot a pagina intera un `position: fixed` compare una volta sola, quindi il cancello visivo non lo giudica — si guarda sul nodo |
| **`.atoms/carousel-b-item` ha l'asse giusto e i numeri sbagliati su entrambe le bande** | S | media | **Aperta il 06/08** (atto 99). Figma dà 14×10 (`state=default`) e 20×10 a xs, 46×7 a sm; il kit rende **16×13,2** e **28×13,2** a xs (vendor `accessible-slick-theme.css:158-185`), **46×8** a sm, **46×6** a md, 46×8 a lg (`core.css:7356`, `:7394`, `:7456`). L'asse breakpoint **è giustificato** — è la scatola a portarlo, e per un pallino la scatola *è* il rendering — ma il kit ha **tre** rese distinte da sm in su e Figma due. I colori invece combaciano col vendor: `#909194` spento, `#4270e4` hover, `#0047bb` attivo. La famiglia modella la variante **progressiva** dell'hero (`.prog-dots`), non i pallini generici |
| **Le classi che il JS aggiunge o toglie col breakpoint non vanno nelle ancore** | S | media | **Aperta il 06/08** (atto 99) da un caso singolo già corretto: `Card/bg/config-01-stretch` chiedeva `.mode-ctaset`, che a xs il kit rimuove via JS — stesso nodo DOM, selettore che non trova niente a 375, e il verdetto che ne usciva era «una variante di troppo». Corretta quella; **le altre 82 ancore non sono state rilette con questa domanda**. Il controllo è meccanico: una famiglia che si misura a meno di quattro larghezze va segnalata come **non giudicata** invece che giudicata-stretta, e `misura_kit.mjs` oggi non lo distingue |
| ~~**L'hover dei text button e dei link è inventato**~~ | — | — | **CORRETTO il 05/08** (atto 49) insieme a un difetto più grosso trovato di fianco. L'hover: il kit **non cambia colore** — `.btn-default:hover` resta #0047BB a light e bianco a dark, `.btn.btn-link:hover` rende #0047BB e non il #4270E4 che il CSS dichiara alla riga 10332 (**il DOM decide**). Ripuntate le sole letture sbagliate: due varianti di `on-white` e l'hover di `link/default` — `on-light` e `on-dark` legavano già il token giusto, cioè **un'incoerenza fra fratelli dentro la stessa famiglia**, che è il segnale più forte. Resta aperto un dettaglio: il kit aggiunge la **sottolineatura** in hover anche al text button, e in Figma ce l'ha solo il link; portarla richiede un text style, perché gli `styledTextSegments` sono condivisi fra varianti che condividono la property TEXT |
| ~~**Il colore `pressed` dei bottoni non esiste nel kit**~~ | — | — | **CORRETTO il 05/08** (atto 49), ed è la lezione «indicizza per valore» al suo punto più netto: i tre token `interaction/default/{background,border,label}/pressed` aliasavano `color/blue/25` = **#03338F**, valore che compare **zero volte** in tutti i css/scss del kit, mentre **#00297A** compare 5 volte in `core.css` ed è dichiarato in `dls/_variables.scss` — esattamente sugli `:active` di primary, secondary e default. L'errore non era nella primitiva ma nella **scelta del gradino**: `color/blue/20` esisteva già col valore giusto. Ripuntati i tre alias; **29 nodi** in 4 famiglie ora rendono #00297A |
| ~~**La sottolineatura in hover manca ai text button**~~ | — | — | **CORRETTA il 05/08** (atto 58) — e per la **terza volta** in questa sessione il carrier giusto **esisteva già senza consumatori**: lo stile `component/button/label/xs-hover` c'era, con `textDecoration: UNDERLINE`, e **non lo indossava nessuno**. Misurato col mouse vero e con controllo positivo: `.btn-xs.btn-default` in hover **sottolinea**, a taglia **default non cambia niente** — e le varianti default indossano `component/button/label/md` senza sottolineatura, cioè erano **già corrette**. Ripuntate le sole **6** varianti `Size=xs, State=hover` delle due famiglie. La trappola degli `styledTextSegments` condivisi non si è mai presentata, perché la decorazione viaggia sullo **stile**, che è per nodo |
| ~~**`.building-blocks/list/item` non ha un parametro per il glifo**~~ | — | — | **FATTO il 05/08** (atto 47): aggiunta la property INSTANCE_SWAP `Icon Type`, agganciata alla **sola** variante `family=icon` — nelle altre il glifo non è contenuto ma **semantica della famiglia** (`check` porta la spunta, `arrow` la freccia, `file` il documento), e renderlo scambiabile sarebbe stato un parametro che invita a sbagliare. Misurato: nel kit i glifi sono **tre** (`064a-sim-card-m`, `066a-credit-card-m`, `070a-local-shipping-2-m`, 4 occorrenze ciascuno) — esattamente quelli del vecchio enum: i valori erano giusti, mancava la property. Il template ora **deriva il nome del file dal `codeConnectId()`** dell'istanza scambiata invece di riscriverlo |
| ~~**`text-field` ha il booleano dell'icona ma non lo swap**~~ | — | — | **FATTO il 05/08** (atto 47): aggiunta la property INSTANCE_SWAP `Icon Type` e agganciata a **tutte e 16** le varianti. Il nodo `Icon` c'era già ovunque, identico e non esposto: mancava solo il parametro. Ripristinata l'emissione dell'`.input-group-addon`, che senza icona risolta cadeva **per intero** — accendere `has-trailing-icon` non emetteva niente |
| ~~**Input: il bordo del campo disabilitato è legato al colore sbagliato**~~ | — | — | **CHIUSA il 05/08** (atto 52) — **e la voce era falsa su entrambe le domande che poneva.** Il colore era già giusto (`color/neutral/80` = #C6C6C9 = quel che rende il kit; #909194 è il colore dello stato **abilitato**, non del disabilitato) e la forma pure (input e select portano già `strokeBottomWeight` sul solo lato basso, non uno stroke sul box). La voce nasceva da una lettura corrotta — `borderTopColor` su un bordo di larghezza 0 — e il difetto vero, misurato leggendo **tutti e quattro i lati con larghezza *e* colore**, era un terzo: il bordo disabilitato è **tratteggiato** in tutte e tre le famiglie, e in Figma il tratteggio c'era già con **tre pattern diversi** (`[6,6]` su select, `[4,4]` su text-field e text-area) contro il `[6,4]` del kit |
| ~~**La pastiglia chip è alta 36 dove il kit dà 35.008**~~ | — | — | **CORRETTA il 05/08** (atto 58), e la diagnosi era giusta sul numero e muta sulla causa. Il 29,008 (`1.813rem`) **non è di una «chip»**: è di `.switch input + span.lever` (`core.css:5850`) e `.link-lever` (`:5920`), le due forme a pillola — e lo dice il template stesso, scritto in un giro precedente: «nel kit questo è lo switch/lever del DLS, non un chip: nel kit la parola non esiste». Le 12 etichette indossavano `component/button/label/xs` (interlinea **30**), che per i bottoni è **giusta** — misurato: `.btn-xs` dà esattamente `line-height: 30px` e altezza 36. Toccare quello stile condiviso avrebbe rotto i bottoni. Ripuntate allo stile **già esistente** `component/link/lever/label`, legato al token **già esistente** `link/lever/line-height` = 29,008. Altezze seguite: componente 36 → **35**, etichetta 30 → 29; il divario col kit passa da 0,992 a **0,008**, che è quanto Figma concede |
| **16 template Code Connect puntano a set fantasma** (erano 19) | M | media | **Ripreso uno per uno il 05/08** (atto 44) con la domanda «il kit rende ancora questa cosa?». Chiusi 3: `link/icon` **ri-ancorato** (era l'unico con istanze vive — 3, e l'ancora è esatta: 3 anchor con la sola icona in `cards-default-appuntamento-up.html:29,37,45`); `header/privata` e `header/VOL-dispositive-preventivi` **eliminati** con i loro template (0 istanze, coperti dalla famiglia viva `area = public·my·vol`, con guardia che legge `variantOptions` prima di cancellare). **I 16 che restano non sono cancellazioni**: hanno 0 istanze vive ma **ancora viva nel kit**, verificata una per una — `right-side-offcanvas-profilo.html` è incluso da **14** pagine, `navbar-content-default-logged.html` da 6, `navbar-content-app-flusso.html` da 2. La domanda è «chi lo modella adesso», e per PosteID serve una misura: **`posteid.shtml` non include nessun header**, quindi `header/PosteID` modella markup inline o niente. Le 10 pagine-template si chiudono con la conversione Pagine → frame (cap. 5): un frame non porta mappature Code Connect |
| ~~**Manca un controllo che confronti le property lette dai template con quelle dei componenti**~~ | — | — | **SCRITTO ED ESEGUITO il 05/08** (atto 45): `tools/check_template_props.mjs` + `tools/dump_component_props.js`. Alla prima esecuzione: **3 difetti veri** su 166 template (più i 2 già corretti a mano), e **due falsi positivi della guardia stessa**, trovati mutandola. Ora esce pulito. Storia della voce: **Difetto trovato il 05/08** (atto 44) e automatizzabile. `section/header-pubblica.figma.ts` puntava a un nodo **vivo**, quindi non era nella lista dei fantasmi, e leggeva `getEnum('state', …)` — property che sul componente **non esiste più** dal 31/07: `getEnum` restituiva `undefined` per ogni variante e l'oggetto profilo non veniva mai emesso. Né `parse` né `tsc` lo vedono: il primo controlla la forma del file, il secondo tratta i nomi di property come stringhe. Il controllo è meccanico — estrarre i `get*('…')` da ogni template, leggere `componentPropertyDefinitions` del nodo, e riportare le differenze in entrambe le direzioni |
| **Modificatori `.btn-*`: due chiusi, due da decidere, uno di un'altra famiglia** | S | media | **Misurati tutti in isolamento il 05/08** (atto 50, tabella in `scratchpad/kit-misure-tag-a-button.md`). **CHIUSI**: `btn-xs-expand` e `btn-ellipsis` → property BOOLEAN **non visive** su `button/default/on-light` (`Full Width At Xs`, `Truncate Label`), perché descrivono il rapporto col **contenitore** e la sizing mode non si lega a un modo. **DA DECIDERE**: `btn-xxs` è una **taglia** (padding 2, interlinea **20**, altezza 26, e da sola rende identica a `btn-xxs btn-cta`) ma serve un token semantico di interlinea 20 che non esiste — l'unico 20 è la primitiva `typography/line-height/2`; `btn-cta` con etichetta è un **modificatore di padding ortogonale a Size** (13 contro 24, e gap icona 0), e un booleano non può cambiare un padding. **NON È DEI BOTTONI**: `.btn-addon` smonta il bottone (`core.css:10305-10320`) ed è il trigger del popover dentro il campo — materia del `text-field`, il cui template oggi emette un `a` dove il kit usa quel `button` |
| **`text-area` chiama `focused` ciò che `select` e `text-field` chiamano `active`** | S | bassa | **Trovato il 05/08** (atto 52) allineando i bordi dei tre set: stesso stato del kit (`:focus`), stessa resa, due parole per l'asse `state`. È un'incoerenza di vocabolario dentro la stessa famiglia di componenti, quindi visibile senza nessun riferimento esterno. La rinomina tocca ogni consumatore e il template Code Connect: da fare dichiarandola, non di soppiatto |
| ~~**`text-field/search`: anello blu anche a riposo**~~ | — | — | **FALSA, chiusa il 05/08** (atto 53) poche ore dopo essere stata aperta. L'anello `#0047BB` `OUTSIDE` non e' del campo di ricerca: sta dentro le istanze annidate di `button/icon/on-light`, ed e' **giusto** — il bottone della searchbar e' `.btn.btn-cta.btn-primary`, che rende un bordo 1px `#0047BB` su fondo `#0047BB` (52x52, raggio 30). Il bordo proprio del campo e' corretto: 1px `#909194` `INSIDE`, raggio pieno, h 60, identico a tutte e quattro le larghezze. **Ho attribuito al genitore un nodo del figlio** — la stessa forma d'errore delle «191 istanze». Resta del `wrap` il solo `strokeAlign: OUTSIDE`, che e' il difetto di convenzione gia' registrato nella riga della pastiglia chip, non uno nuovo |
| ~~**L'anello di focus non è modellato da nessun componente**~~ | — | — | **CHIUSO il 05/08** (atti 54-57): **108 anelli su 12 famiglie**, più le 5 varianti di fuoco di Input. Meccanismo: frame `focus-ring` figlio del nodo reso, `ABSOLUTE`, `−3/−3`, `+6/+6`, stroke **3 INSIDE**, `STRETCH/STRETCH`, raggio `r > 0 ? r + 3 : 0` (pieno resta pieno), legato a `color/accessibility/border/focus` — che esisteva da sempre con **zero legami**. Su proposta dell'utente è una property **BOOLEAN `Focus Ring`, default `false`**, non un asse: il fuoco è presenza pura e resta ortogonale a taglia, tipo e stato. Il bersaglio è **misurato per famiglia, e non è mai scontato**: sui bottoni il `wrap`; sul checkbox/radio **tutta la riga** (il `label` copre l'intero `.form-check`, `padding-left: 36`); sullo switch **la sola pista** 36×16; sul boxed il **`::before` del `.box-wrap`** — nodo che in Figma esisteva già; sul square-control tutto il controllo. `toggle/element/checkbox-radio` resta **senza anello di proposito**: il kit non contorna mai la casella da sola |
| ~~**A fuoco esiste una TERZA resa che nessuna variante modella**~~ | — | — | **FALSA, chiusa il 05/08** (atto 67) — e l'avevo scritta io due atti prima. Avevo confrontato il fuoco con `enabled` e **mai con `hover`**. Rimisurato mettendo i due stati a confronto sulle stesse classi, ogni elemento da solo: `fuoco == hover` anche su `button/text/*` a `Size=default` e su `button/icon` `Type=tertiary` — quel bordo da trasparente a `#0047BB` **è** la resa dell'hover, già modellata. Tolto l'anello anche dalle **4** varianti `enabled` di quelle famiglie. L'unica dove il fuoco non è l'hover è `button/text/*` a **`Size=xs`**: l'hover **sottolinea** e il fuoco no, quindi lì il fuoco è davvero «enabled + anello» — e `hover` + anello sarebbe **sbagliato**. La regola di composizione dipende dalla taglia, ed è scritta nel template |
| **`State=hover` fa doppio servizio: è anche lo stato «a fuoco»** | S | bassa | **Conseguenza registrata il 05/08** (atto 56). Poiché sui bottoni pieni `:hover` e `:focus` condividono la dichiarazione, per disegnare un bottone a fuoco si sceglie `State=hover` + `Focus Ring=true`: i pixel sono giusti e **il nome mente sullo stato**. Il nome onesto sarebbe `hover-focus`, ma rinominare un valore di variante rompe ogni consumatore e ogni template. Registrato, non eseguito |
| ~~**`link/default` è l'unica famiglia il cui anello resta ritagliato**~~ | — | — | **fatto il 05/08 notte** (atto 74). Il kit rende sui link un anello **`:focus-visible`** `3px solid #E47701` con `outline-offset: 0` (`core.css:1417-1441`), cioè subito fuori dalla scatola da 24 — la stessa geometria già costruita (anello 148×30 su variante 142×24). `clipsContent` tolto dalle due varianti, con una guardia che chiede «si rivela qualcosa di **visibile** oltre all'anello?» e salta gli invisibili. Ora sono **68 anelli su 68** liberi. Diagnosi che ha portato qui (atto 69): la premessa era falsa due volte. (a) L'altezza **è già 24** dall'atto 17 — la riga citata come ostacolo è barrata in questa stessa tabella. (b) La sporgenza di 2px dell'`icon-wrap` in coda è un **fantasma dell'invisibilità**: quel nodo ha `visible:false` (property `Has Trailing Icon`, default off) e Figma non impagina ciò che non renderizza. Prova sui consumatori: delle **91** istanze su Containment, le **7 con l'icona in coda visibile** stanno a `dy=0`, sbordamento **0**. La guardia era troppo stretta — la domanda giusta è «togliendo il ritaglio si rivela qualcosa che ora è nascosto», e un nodo invisibile non si rivela così. Confronto fra fratelli: su **68 anelli** delle 7 famiglie di Action, `link/default` è **l'unico set con `clipsContent:true`**. Resta da eseguire la sola rimozione del ritaglio, dopo la conferma kit-side che `.btn-link:focus` rende davvero l'anello |
| ~~**`button/text/on-{white,light}`: quattro varianti su sedici hanno raggio 999**~~ | — | — | **VOCE FALSA, chiusa il 05/08 notte** (atto 74) misurando **5 131 letture di `.btn` reso** su 54 pagine × 6 larghezze. L'indice per valore dà quattro valori soli: **30, 10, 4, 0**. Il 30 è *dichiarato*: su un bottone alto 52 il browser lo taglia a **26 = metà altezza**, cioè una pillola piena (arco misurato al pixel a y≈25,5), ed è produzione — `btn btn-default btn-xs-expand` su tre pagine di form a tutte le larghezze, `btn btn-default btn-responsive` su cinque pagine da 992 (soglia verificata a 991/992). Le 4 a pillola sono la taglia `default` e sono **giuste**; le 12 a raggio 10 sono la taglia `xs` e sono giuste anche loro. Nota misurata: **il raggio 10 non è mai visibile** (sfondo e bordo trasparenti anche in hover, `core.css:10277`), il 30 sì (`.btn-default:hover` accende `1px #0047BB`, `:10220`) |
| **`link/default`: il gap dell'icona in coda non esiste nel kit** | S | media | **Trovato il 05/08 notte** (atto 74) nella misura di `.btn-link`. I 4px vengono da `margin-right:.25rem` (`core.css:9998`) e valgono **solo se l'icona precede il testo**; se la segue, il gap misurato è **0.00**. In Figma è un `itemSpacing` legato a `spacing/1-2`, che vale da **entrambe** le parti: con `Has Trailing Icon=true` il componente rende 4px che il kit non ha. Serve un carrier che distingua i due lati — o il gap si porta come `margin-right` dell'`icon-wrap` di sinistra invece che come gap del wrapper |
| **`abstract/myposte-bacheca` a xs: mancano le pillole e «Applica e cerca»** | M | media | **Trovato il 05/08 notte** (atto 74) mentre si toglieva la riga fantasma. Il kit rende a xs le pillole di filtro (`list-inline-basic`, **351×51,27** a 375 e 390×51,27 a 414, 8px sotto la barra, a scorrimento orizzontale) e il bottone «Applica e cerca» (**174,05×36** a xs/sm contro 196,91×52 a md/lg). La variante xs non ha né l'una né l'altro; **la variante md non ha le pillole**. E la riga fantasma appena rimossa occupava esattamente lo slot delle pillole: probabilmente è così che ci era finita |
| ~~**I campi non dipingono la loro superficie**~~ | — | — | **CORRETTO il 05/08** (atto 54), trovato mentre il `DROP_SHADOW` non rendeva. Il kit dà `.form-control { background-color: #fff }` in ogni stato tranne `disabled` (trasparente, misurato). In Figma **59 nodi campo su 59** avevano `fills: []`, e **nessun antenato** dipingeva al posto loro fino al component set: su tavola bianca invisibile, su qualunque superficie colorata no. Legati i **51** non-disabled a `color/display/surface/default` — il token che `text-field/search` usava già per la stessa cosa — e lasciati i **8** disabled senza fill. Il difetto non si sarebbe mai visto guardando la resa: è emerso perché un *altro* meccanismo dipendeva da esso |
| ~~**`text-field/search` non ha la variante `active` che i fratelli hanno**~~ | — | — | **COSTRUITA il 05/08** (atto 65). Asse ora `default | filled | active`. Misure dal kit: a fuoco il campo passa a **2px `#0047BB`** (legato a `color/interaction/default/border/enabled`) più l'anello `focus-ring` 3px `#E47701`, sporgenza `3/3/3/3` — stesso meccanismo delle altre famiglie. Il clone perdeva il `componentPropertyReferences` del `placeholder-text` (trappola nota): registrato **prima** di clonare e riattaccato dopo. Template aggiornato: `active` mappa a campo vuoto, perché `:focus` non porta classi |
| **Kit: `.link-lever` ha `padding: 0.125px` dove serviva `0.125rem`** | S | bassa | **Misurato il 05/08** (atto 63): `core.css:5920` scrive `padding: 0.125px 1.25rem` — **px** dove il gemello `.switch input + span.lever` (`:5850`) scrive `0.125rem`. Effetto misurato dal DOM: la pillola link è alta **31,27** contro i **35,02** dell'altra, a parità di tutto il resto. Figma **riproduce fedelmente il refuso** (`padding 0.125/20/0.125/20`), che è la cosa giusta finché il kit non lo corregge — ma va segnalato |
| **Kit: `.lever .icon` è una regola senza markup** | S | bassa | **Provato il 05/08** (atto 63): `core.css:5834-5837` dimensiona un'icona dentro la pillola, e **nessun `.lever` del kit ne contiene una** — né in produzione (`cerca-mappa*.shtml`: testo nudo) né nella vetrina (`pills-light-genericform-otherelements.html`: testo nudo). Stessa famiglia di `ctrl-btn-*`, l'handler JS senza bersaglio. Ne segue che il booleano `Has icon` della chip in Figma **modella uno stato che il kit non rende**: da decidere se ritirarlo o tenerlo come estensione dichiarata |
| **Kit: `.btn-md` e `.btn-overlay` sono classi senza nessuna regola CSS** | S | bassa | **Provato il 05/08** in tutti i fogli, con controllo positivo nella stessa passata (`.btn-xs` 14 regole, `.btn-addon` 4, `.btn-xxs` 2). `.btn-md` è scritta 3 volte in `bacheca-messaggio.shtml` e non fa niente — misurata, la resa è identica alla classe nuda a tutte e sei le larghezze; l'unico riscontro testuale è `.btn-md-expand`, che è un'altra classe. `.btn-overlay` (1 occorrenza) non ha regole da nessuna parte, ed è per questo che è **l'unica combinazione in cui `<a>` e `<button>` divergono**: senza `background` dichiarato, su `<button>` resta il `buttonface` dell'user agent. Stessa famiglia di `panel-cards-wizard`. Segnalazione al kit, non lavoro Figma |
| **Kit: un `<button>` con `href`** | S | bassa | `includes-da/navigation/right-side-offcanvas-bacheca.html` scrive `<button class="btn btn-xs btn-default mb-0 pb-0" href="/pages/posteit/gamma.shtml">`: `href` su `<button>` non fa niente. O è un `<a>`, o il link va altrove. Segnalazione al kit |
| ~~**La famiglia bottoni ha un padding orizzontale di troppo**~~ | — | — | **fatto il 31/07, e la diagnosi iniziale era sbagliata**: non era sistematico. Sommando i due wrap, `Size=default` fa 16+16+8+8 = **48**, esattamente il `.btn{padding:2px 24px}` del kit; era **solo `Size=xs`** a fare 20+20+4+4 = 48 dove `.btn-xs` dice **40**. Un fix «rimuovi il padding interno ovunque» avrebbe rotto la taglia default. Contratto verificato su **74 bottoni renderizzati** in 4 pagine di produzione: senza icona la larghezza e' `2×padding + 2×bordo + testo` con **delta 0.00** su ogni taglia; con icona si aggiungono `icona 24 + gap 4`. Eseguito: padding orizzontale del wrap interno legato a `Semantic:spacing/gap/none` su **24 varianti** (8 xs on-light, 8 xs on-dark, 4+4 chip). Esito: xs 124→**116**, chip 110→**102**, default **130 invariata** (controllo), CTA header 164→**156** contro i 155.53 del kit |
| ~~**Contratto kit dei bottoni testuali (`button/text/*`)**~~ | — | — | **fatto il 31/07**: il contratto e' `.btn-xs.btn-default:not(.btn-cta){padding:2px 0;border-radius:0.625rem}` (`core.css:9967`) e `.btn + .btn-xs.btn-default{padding:2px 4px}` (`:9974`) — cioe' **l'asse `Margin` di Figma modella il selettore fratello adiacente**, non un margine inventato: `none` = bottone isolato (0), `default` = bottone che ne segue un altro (4+4). Corretti: raggio **0 → 10** su 36 varianti xs dei tre set (si vede in hover, dove `.btn-default:hover` accende il bordo); padding di `on-light` `Margin=none` 8 → 0; e il **wrap esterno di `on-light` era `FIXED`**, che congelava la larghezza a 84 e rendeva l'asse `Margin` inerte → portato a `HUG` su 12 varianti. Verifica finale: **0 difformi** su padding, raggio e larghezza in tutti e tre i set |
| ~~**`button/text` taglia xs: e' `.btn-link`, la taglia default e' `.btn-default`**~~ | — | — | **deciso dall'utente il 31/07 — «comanda il kit» — ed eseguito.** L'asse `Size` porta davvero due classi del kit, e va bene: e' il kit ad averle entrambe (`btn btn-default btn-link btn-xs` compare **23 volte**, il bottone testuale piu' diffuso; senza `btn-link` solo 3). La `xs` era un **ibrido**: tipografia e bordo di `.btn-default` (14/30, bordo 1px) ma hover di `.btn-link` (underline #4270e4) — non corrispondeva a nessuna delle due. Allineata a `.btn-link.btn-xs`, che il DOM rende **16/24 peso 600, bordo 0** identico a xs e a lg: 36 label ripuntate su `component/link/md` e `component/link/md-hover` (esistevano gia' coi valori esatti, nessuno stile nuovo), 36 bordi bianchi rimossi, 4 wrap ancora `FIXED` portati a `HUG`. Verifica: **0 difformi**, larghezze **80** (Margin=none) e **88** (Margin=default), taglia `default` **130 invariata** come controllo |
| ~~Barra carrello: variante xs~~ | — | — | **chiusa il 01/08**: non era una variante — nessuna regola CSS per xs, il titolo rifluisce sotto ~401px. `HEADER-AMBITI.md` §4-bis e §9 |
| ~~`header/VOL state=default` rende 1192~~ | — | — | **decaduta il 01/08**: il componente è stato rimosso con gli altri vecchi header |
| **Asse `ambito` sul set header di flusso**, se il team vuole distinguere app e VOL | S | bassa | Oggi un solo componente copre entrambi: gli include differiscono in 3 righe e **una sola è visiva** — «Chiudi» compare da sm in VOL/login e da md nelle form-generic (`sr-xs-only` contro `sr-xs-only sr-sm-only`). Alle larghezze a cui le board rendono (lg) sono identici al pixel, quindi un secondo set sarebbe un **asse inerte**. La divergenza è scritta nella `$description` di `component/header/slim/show-label-close` |
| **Kit: `navbar-content-iniziative.html` è un duplicato morto** | S | bassa | Byte-identico a `navbar-content-landing.html` (stesso md5) e **non incluso da nessuna pagina** — `iniziative/premium/premium.shtml` include *landing*. Da rimuovere dal kit, come `pills-light-accordion-more copia.html`. Segnalazione, non lavoro Figma |
| **Kit: `ul.cart-prices` è `display:flex` senza direzione** | S | bassa | Le tre voci prezzo si dispongono **in riga** e i testi si toccano («…€ 100,00Canone annuo € 100,00…»). Probabile refuso del kit; riprodotto fedelmente quando la barra sarà costruita, con la nota |
| **Collisione di vocabolario**: `spacing/gap/sm` usa una lettera che nel kit significa *breakpoint*, in una collection i cui modi si chiamano `xs sm md lg` | M | media | Il kit riserva `xs/sm/md/lg` ai breakpoint e scrive le taglie per esteso. Ma i gradini vivi sono 7 e le parole disponibili 5: rinominare senza fondere non basta, e fondere **cambia la resa**. Evidenza nel censimento del 30/07 |
| ~~La numerazione `neutral` non è quella del kit~~ | — | — | **fatto il 01/08.** La rampa vive su **due strati** (`Semantic:color/neutral/N → .Primitives:color/gray/N`, specchio 1:1) e il difetto era su entrambi: `93` portava `#F0F0F3`, che il kit chiama **95**, e il `95` era occupato da `#F3F3F3` — il colore dentro `$border_default`, non un gradino. Rinumerato: `95→96` (che per luminosità è il suo posto, fra 95 e 97) e poi `93→95`. Verificato: **tutti e 9 i gradini del kit combaciano per numero e valore, nessuno perso**. Documentati anche i tre extra che il kit non ha (`96` = `$border_default`, `99` = `$color_base`, `98` e `20` senza corrispondenza) |
| ~~La tavola Color mentiva su 21 etichette~~ | — | — | **fatto il 01/08**, e solo 4 venivano dalla rinomina di oggi: le altre 17 erano bugie vecchie — 8 campioni etichettati `color/gray/10` dove legano `color/black/10`, i tre `color/card/*-surface` rinominati tempo fa in `display/surface/*`, `color/table/overflow-indicator` passato a `Component`. Corrette **derivando l'etichetta dal legame** invece che a mano, così il controllo si ripete: se un token viene rinominato, ri-eseguire quel passaggio riallinea la tavola da solo || **1887 vettori d'icona legati al nero puro** (`color/neutral/0`), mentre il kit dipinge le icone `#1a1c1e` | M | media | Tutti opachi, nessuno nascosto. Domanda aperta: inchiostro segnaposto sovrascritto dall'istanza, o icone sistematicamente una tacca più scure? Serve leggere gli override — ciclo delle icone |
| ~~**5 semantiche battezzate su un componente**~~ | — | — | **4 su 5 chiuse nel ciclo Display**: le tre card-surface rinominate per ruolo (`color/display/surface/{dark,media,recommended}`, binding per id intatti) e `table/overflow-indicator` migrata in `Component` (4 stroke rilegati, semantica cancellata a zero). Resta `color/list/check-surface` (il giallo del bollino): ruolo da decidere col kit al giro delle liste |
| ~~`typography/body/{letter-spacing,paragraph-spacing}/large` esistono ma `body/size/large` **no**~~ | — | — | **risolto il 30/07 sera**: `typography/body/{size,line-height}/large` ora esistono in `Semantic` come ruoli-puntatore verso `Responsive` (forma A) |
| `.Primitives:color/orange/**focus**` e `color/white/**overlay-80/90**` sono nomi di ruolo dentro rampe primitive | S | bassa | Violazione di tier oggettiva. `overlay-*` andrebbe espresso come variante di alpha |
| `radius/large` (16px) lo usa **solo** `component/tag/radius` | S | bassa | Il kit ha un raggio solo. Verificare al ciclo dei tag se quel 16px esiste davvero nel codice |
| **I 6 `Responsive:semantic/elevation/raised/*` sono costanti su tutti e 4 i modi**: puri passaggi dei token di `Semantic`. L'effect style `elevation/raised` potrebbe legare direttamente `Semantic`, e quei 6 uscire da `Responsive` | S | media | 1247 consumatori sullo style, ma il rebinding è sullo **style**, non sui nodi. È la pulizia dei costanti applicata all'elevazione |
| **`responsive` non è un livello, è una composizione** (piatto a `xs`, sollevato da `sm`): sta accanto a `flat` e `raised` che sono livelli veri | S | bassa | rinominarlo richiede di sapere a cosa serve — 25 consumatori. Ciclo della categoria che lo usa |
| `component/main/pills/padding-bottom` (ex `gap 2`) vive solo su Backup, 6 legami | S | bassa | si ritira con la page. **Non** ripuntarlo su `component/main/gap`: a `xs` vale 4 contro 16 e cambierebbe la resa |
| `.Personas`: **69 nomi contengono spazi** (`persona giuridica - rapp legale/…`) | S | bassa | contenuto di prototipazione, valore basso |
| ~~**`.display-pop h1` non è modellato**~~ | — | — | **fatto il 01/08** (atto 20), e **la voce era sbagliata**: il terzo passo c'era. Estratta la scala vera col contesto `@media` — 28/42/0,19 top-level · 36/44/0,24 da md · **48/56/0,32** in `.display-pop` dentro `min-width:1200` — e `heading/large` la modella su **quattro celle su cinque**. Il difetto erano **0,02px**: letter-spacing a lg/pop valeva 0,30. Ripuntato l'**alias** (non il valore: 0,30 è anche `body/letter-spacing/small`, dove è giusto) sulla primitiva 0,32 **che esisteva già**. Matrice 4×2 riletta in call separata: **zero differenze** |
| ~~**`Box-Rack` mescola due ancore del kit**~~ | — | — | **STANTIA, chiusa il 05/08** (atto 60): il componente **non esiste più nel file**. Cercato su tutte le page: gli unici nodi `box-*` sono i **4 `box-wrap::before`** dentro `toggle/boxed-group`. Era stato chiuso nell'**atto 31** insieme alla famiglia toggle del ciclo demo, e la riga non è mai stata aggiornata |
| ~~**`.legacy/accordion-header/search/parent` porta i colori di una classe morta**~~ **CHIUSA 01/08 (atti 24-25)** | S | — | i fill legati (`#eef0ff`/`#0047bb`) sono la coppia di **`.btn-filter`** (`core.css:10024`), che nel kit e' **codice morto** — zero markup, e `.btn-filter-search` e' una classe diversa. Il pattern vivo con le icone +/− sta su `.btn-link`/`.show-more` (`gamma.shtml:157-174`). ~~**191 istanze sul figlio**: si migra, non si cancella~~ — **il numero era del figlio**, che sta bene: il parent aveva **5 istanze, 1 sola viva**. **Ritirato** (atto 25) insieme alla variante `xs-2` di `abstract/myposte-conti`, che esisteva solo per ospitarlo. La lacuna emersa e' ora coperta da **`link/lever`** (`11696:282`). ~~Restano le sostituzioni del `Link-switch` esterno~~ — **verificato il 05/08: non ne restano.** Censite tutte le page: 23 istanze, tutte gia' sul `link/lever` locale, zero istanze esterne. La voce descriveva uno stato che non esisteva piu'. |
| ~~**Fedeltà delle 24 famiglie ancorate solo alle demo**~~ ✅ **chiuso il 05/08** | M | **alta** | **Direttiva utente 04/08:** tutto ciò che è nel kit, demo comprese, va mantenuto o costruito in Figma nella forma corretta. Non sono candidate al ritiro né materiale di seconda classe: `pills-light-genericform-*` e `ui-elements-*` diventano fonte di verità per resa, varianti e contenuto. Il ciclo dedicato verifica demo → famiglia Figma → viewport/stati → confronto render; `Box-Rack` separato il 05/08 (primo caso); **famiglia toggle chiusa** (atto 31): sette correzioni di valore e un solo vocabolario sugli assi. **Upload chiuso** (atto 32) e **modale chiusa** (atto 33): undici correzioni, l'asse `breakpoint` di `.atom/modal-header` ritirato perché le due varianti erano identiche, backdrop modellato. **Aperture della modale chiuse** (atto 34): asse `form = default|lg|basic` con matrice sparsa, `show-header`, `kind` sull'header. Restano nel perimetro `.pattern/card/wizard`, `.atom/slider-item`, `.atom/table/caption`. V. `CENSIMENTO.md` §10, `scratchpad/kit-misure-toggle.md` e `kit-misure-upload.md`. |
| ~~**35 candidati da togliere**~~ | — | — | **la lista non esiste piu'** (01/08, `CENSIMENTO.md` §10). Rifatta sulle ancore vere: **nessuna famiglia su 199 e' ancorata esclusivamente a materiale morto**. I 21 include morti del kit non sono la base di nessun componente — le 27 famiglie che ne toccano uno toccano anche un include vivo. Restava un residuo vero, `.legacy/…/search/parent`, **ritirato il 01/08** (atto 25: le 191 istanze erano del figlio, il parent ne aveva 1 viva), piu' i due ghost dichiarati nel nome, da fondere |
| ~~**DA COSTRUIRE: il secondo «stepper» del kit**~~ | — | — | **STANTIA, chiusa il 05/08** (atto 59): è stato **costruito il 01/08** (atto 23) e la riga non è mai stata aggiornata. Verificato in Figma: `.atom/steps/item` **11666:3035** (6 varianti) e il contenitore `steps` **11668:221** vivono nella sezione Progress di Feedback. Quinta voce di backlog falsa o stantia trovata in questa sessione |
| ~~**`heading/extralarge` non modella niente nel kit**~~ | — | — | **CORRETTA il 05/08** (atto 59), e il difetto era **un salto di anello, non i valori**. Il token in `Responsive` era costruito **bene** — `xs`/`sm` fissi, `md` proprio, e **solo `lg`** che defers alla variante tipografica, cioè esattamente `@media (min-width: 1200px)` di `core.css:14378-14392`. Ma il token `Semantic` che lo stile usa puntava **dritto a `variant/heading/*/extralarge`**, scavalcando il gemello responsive: per questo la scala pop scattava a tutti e quattro i breakpoint. Il fratello `large` faceva **già la cosa giusta** — incoerenza dentro la stessa famiglia, usata come **controllo positivo dentro lo script**, che si rifiuta di scrivere se `large` non segue il modello. Ripuntati i 3 alias. Ora risolve 28 a xs/sm, 36 a md, e **48 solo a `lg` in pop** |
| **Ritirare `heading/extralarge`: restano 3 nodi, tutti campioni di tavola** | S | media | **Quasi chiusa il 05/08 notte** (atto 75). I 4 consumatori reali sono stati ripuntati sull'ancora misurata: i 2 «54%» del `file-upload` su **`heading/medium`** (il kit rende 24/36/700 costante, `pills-light-genericform.html:631`), i 2 titoli di `abstract/vol` a xs sul nuovo **`component/abstract/cart-heading`** (20/28/600/0.19, `.content-cart h1` sotto 768). Restano **3 nodi**, tutti sulla lavagna Typography di Foundations: il ritiro è ora un **aggiornamento di tavola**, e le etichette dei campioni vanno **derivate dal legame**, non riscritte a mano |
| **`abstract/vol` a lg rende 36/44 dove il kit rende 48/56: modo non fissato** | S | media | **Trovato il 05/08 notte** (atto 75) misurando l'ancora del titolo. `#content-abstract.content-cart` è dentro **`.display-pop`**, quindi la tipografia va risolta nel modo `pop` di `Typography Variant`; le varianti del set rendono al modo `default`. Non è un valore sbagliato: è la classe «**pin mancante**» della skill, su un componente che dichiara da sé di essere pop. Attenzione a dove si mette il pin: sul main pinnerebbe **ogni istanza ovunque** |
| **I 455 override di Containment vanno ripuntati, non rimossi** | M | alta | **Sonda del 05/08 notte** (atto 75), reversibile e verificata in call separata: `setBoundVariable(campo, null)` su un'istanza **non ripristina l'ereditarietà** — lascia il campo **senza legame** e con il valore **congelato**, cioè scambia un salto di tier con un numero magico. Quindi la classe A del censimento è **omogenea**: 846 nodi da ripuntare, nessuna scorciatoia. Fatti i 4 `icon-wrap` dei main di `link/default` su Action (portano con sé **50 letture** su Containment) |
| ~~**Il peso di `heading/large` era quello di un altro elemento**~~ | — | — | **fatto il 05/08 notte** (atto 73). Misura kit-side su 50 pagine × 6 larghezze: `h1`/`.h1`/`.title-extralarge` rende peso **600** con rampa 28/42 → 36/44 (da 992) → 48/56 (lg in pop); `.title-large` rende **700 costante** ed è un elemento diverso (titolo di pannello off-canvas, escluso dai due `@media` — confermato dal motore). `heading/large` serviva **entrambe** le popolazioni. Ordine obbligato: creato prima `component/offcanvas/title` (28/42/700, tre token di componente letterali perché **nel tier semantico non esiste nessun costante a quei valori**), spostati i 2 pannelli (delta 0.00), e **solo dopo** portato `typography/heading/weight/large` da bold a semibold. Esito: **62 su 62** titoli di pagina ora a `Semi Bold`, 30 nodi a 28/42 e 32 a 36/44 |
| ~~**17 nodi `Label` legano la tipografia per nodo**~~ | — | — | **FALSA, chiusa il 05/08** (atto 58). Censite tutte e 8 le page dei componenti confrontando **id per id** il legame del nodo con quello del suo stile: **1561 legami ereditati, ZERO nodi senza stile, UN solo scostamento** — che non era nemmeno un override. La riga nasceva dal classificatore ingenuo contro cui mette in guardia la skill: un TEXT che indossa uno stile riporta il legame **dello stile**, e contarlo come per-nodo produce migliaia di falsi positivi. Il contratto del portatore è pulito: dopo la correzione, **1562 nodi con legami tipografici, 0 override, 0 senza stile** |
| ~~`component/abstract` 4/4 costante~~ — **lato tipografia chiuso il 01/08** | — | — | La voce descriveva lo stato di prima: oggi i token abstract sono **11**, e `hero-heading`/`hero-subtitle` erano già responsive e corretti. Chiuso il difetto vero: `subtitle/line-height` valeva **30** a xs/sm/md dove il kit dà **28**, e soprattutto lo style legava `Typography Variant` **direttamente** — quindi pop mordeva a ogni breakpoint invece che solo a `lg`. Ripuntato sui gemelli `Responsive`: la catena ora risolve 20/28 in tutte le combinazioni tranne lg+pop (24/36), come il DOM. I 12 nodi non si sono mossi (indossavano lo style: letture ereditate, non override) |
| ~~Il lato layout di `abstract`~~ — **chiuso il 01/08** | — | — | Mappati i rami del kit misurando il DOM invece di leggere il CSS: **il ramo piatto** (`content` senza `concept-*`) rende `24/16 · 40/32 · 40/40 · 40/40` e lo condividono **sette famiglie** — `default-12col`, `default-6col`, `myposte-conti`, `myposte-bacheca`, `login`, `registrazione-prelogin`, `logo-Postepay+text` (verificate su approfondimento, bacheca, conti, login, brand). **`concept-app mode-reverse`** (`my-poste`) tiene il fondo a **64** fisso. Creati `component/abstract/padding-{top,bottom}` e `component/abstract/concept-app/padding-bottom`, legati su **33 varianti**: zero difformità. Copertura del padding verticale della sezione dal 21% al **78%**. `abstract/vol` era già legato a `Semantic:spacing/padding/lg` |
| ~~**`abstract/search` non ha ancora nel kit**~~ | — | — | **FALSA, chiusa il 05/08** (atto 60). L'ancora è **viva e forte**: il testo verbatim «Cosa stai cercando?» compare in **tre pagine di produzione** (`cerca.shtml:72`, `cerca-spedizioni.shtml:69`, `cerca-risultati.shtml:73`), `.form-searchbar` in **13**, e il componente ha **19 istanze vive**. La descrizione del componente **la conteneva già** — `#content-main` + `.form-searchbar`, con il markup citato riga per riga. La riga cercava `#content-abstract`, cioè la **convenzione del nome di famiglia**, invece di quel che il componente disegna: è la regola dell'ancora applicata con la chiave sbagliata. Resta semmai una domanda di **nome**: `abstract/*` promette una famiglia a cui questo non appartiene |
| ~~**`hero-homepage` ha 16px di padding sotto che il kit non ha**~~ | — | — | **fatto il 01/08** (atto 18), e **la voce era sbagliata**: il kit i 16px ce li ha, come `margin-bottom` su `#content-abstract-hero` (`core.css:6944-6950`), **top-level senza media query** quindi a tutti e quattro i breakpoint. Difetto vero: portatore sbagliato su una radice che **dipinge un gradiente**, quindi i 16 venivano disegnati. Due operazioni, non una: `paddingBottom → 0` **e** box `470 → 454` (da solo il primo passo allargava il contenuto, perché la radice e' FIXED col figlio FILL). Conferma indipendente: i `controls` assoluti stavano gia' a `y=209`, centro di un box da 454. Box = contenuto = render su tutte e quattro |
| **`resize()` applica i vincoli ai figli ABSOLUTE** | — | — | trappola registrata: scendendo il frame di 16, i due `controls` con vincolo di centratura sono scivolati da 209 a 201 (meta' del delta). Baseline delle coordinate **prima** del resize e ripristino dopo |
| ~~**`.building-blocks/advantage`: il nome è generico perché il componente copre DUE ancore**~~ | — | — | **CHIUSA il 05/08** (atto 68) con la direttiva «seguiamo il kit» — e il kit dice **non spezzare**. Le due «ancore» non sono due contenitori: sono i due **contenuti alternativi di uno solo**. `div.advantage-detail-spec` (`col-xs-6 col-sm-4`, stesse classi di padding e bordo) ospita o la forma **prezzo** (`p.price-info` + `p.price-detail` con `.price-value`/`.price-supvalue`/`.price-currency`) o la forma **livello** (`div.level-detail` + `ul.level-range > li.level-value`) — `cards-detailed-recommended-01.html:26` e `cards-detailed-levelrange-01.html:26`. Un contenitore, un componente: l'asse `type` **è** la forma fedele. Rinominato `.building-blocks/advantage-detail-spec/contenitore`, così sta accanto ai due fratelli `/riga` e `/boxed` che portano già la classe vera, e la descrizione ora nomina il **contenitore** invece dei contenuti. ⚠ L'`id` Code Connect resta `building-blocks-advantage`: è referenziato da **3 template** e cambiarlo li romperebbe in silenzio. Il nome descrive, l'id referenzia |
| **`type=level`, `word` e `word small` hanno zero istanze ma ancora viva** | S | bassa | **Misurato il 05/08** (atto 68): delle 75 istanze del contenitore, **69 sono `type=value`** e **6 `value small`**; `level`, `word` e `word small` ne hanno **zero**. Non è un motivo per ritirarle — l'ancora c'è ed è di produzione: `gamma.shtml` include `cards-detailed-levelrange-01.html`, che rende `ul.level-range`. È però un dato sul **modello**: la descrizione del componente nominava come ancore proprio le due varianti che nessuno usa, e non nominava affatto quelle con 75 istanze |
| **Il tier semantico dello spacing si ferma a 32: manca il ruolo, non il valore** | S | media | **Riformulata il 05/08 notte** (atto 69). La riga diceva «la scala non ha i gradini 40 e 80»: falso. `.Primitives` ha `spacing/5`=**40** e `spacing/8`=**80** (più 48, 64, 96, 112). Quello che si ferma è **Semantic**, dove l'ultimo gradino è `spacing/padding/xl`=32 e `spacing/gap/xxl`=32. Il kit usa 40 per il padding di sezione quasi ovunque e 80 su `login`/`search`, e per questo i due token abstract nuovi sono letterali. Non manca un valore: manca un **ruolo** — e battezzarlo tocca la collisione di vocabolario (`xxl` è già preso da un gap di 32), che è la voce sotto. Le due si decidono insieme |
| ~~`panel-card` 2/2 costante contro 111 dichiarazioni~~ | — | — | **voce sbagliata su ogni punto, chiusa il 01/08.** (a) `.panel-card` **non esiste nel kit** — zero occorrenze; il wrapper della card è `cards-wrap panel-wrap`, e di quelle due solo `.panel-wrap` porta stile (`.cards-wrap` non è mai selezionata da nessun CSS: markup morto). (b) I token `panel-card` **non esistono più in Figma**, cancellati in una sessione precedente. (c) Il **111** era un conteggio per presenza del testo: contando per selettore colpito, `.panel-wrap` fa **30 regole / 66 dichiarazioni** e `.panel-cards` **4 / 9** — il grep ingenuo dava 47/103 e 101/206, cioè **97 falsi positivi** sul solo `.panel-cards`. (d) Il token che modella davvero quel padding, `component/card/default/panel-padding` = 16/24/24/24, **combacia col DOM** (misurato su ui-elements-cards). Documentato |
| ~~4 gemelli pop orfani in `Typography Variant`~~ | — | — | **voce morta**: `component/{area-heading,panel-card/heading}/*` non esistono più in Figma (ri-censito il 01/08, zero occorrenze). Cancellati in una sessione precedente senza barrare la voce |
| **La famiglia card verificata contro il kit — prima passata fatta il 01/08** | M | media | **Misurata dal DOM** su 14 pagine di produzione, 8 larghezze (due per breakpoint), con verifica del padding indipendente da `getComputedStyle`. Report in `scratchpad/kit-card-misure.md`, atto 11 in `ELIMINAZIONI.md`. Esiti: `default/panel-padding` (16/24) **confermato**; `default/border-color` era **sbagliato** e **rimosso** (v. sotto); `default/stretch-min-width` **senza ancora** (v. sotto). I token restano **12**. **Scoperti misurando**: (a) il padding della card **non è responsive, è per variante** — 16/24 vale per 10 combinazioni su 32 vive; `-basic`/`-wizard` 0, `-default-icon` 96/104/112 su un lato che dipende dal `mode-`, `-bg` 130-160 sotto e 180-280 a destra, **`-service` 16 fisso su tutti e 4 i modi** (caso che il piano non registrava); (b) **`gap` non esiste nella famiglia** — zero contenitori con `gap`, gli 8px sono margini dei figli: un `component/card/gap` non avrebbe ancora; (c) il raggio non cambia **mai** col breakpoint (8) ma cambia per variante (**12** su `-service`); (d) padding di heading/body/footer **0 ovunque**, unica eccezione `detailed-bg .panel-wrap-right .panel-body` (24 da sm); (e) **nessuna misura di media condivisa** dalla famiglia (195 · 150×186 · 291/304/298 · 200 · 64). **Seconda passata fatta il 01/08** (atto 13), i 10 residui misurati su `gamma`, `assistenza-chiamaci`, `home`, `brand`, `myposte`, nessuna demo: **3 reggono** (`advantage-padding-top`, `advantage-padding-bottom`, `call/number/has-border-left` — descrizioni scritte con la regola e il `file:riga`), **4 sbagliati e corretti**, **2 senza ancora**, **1 col valore giusto e la forma sbagliata**. Restano da decidere `detailed/padding-h` e `default/stretch-max-width` (senza ancora) e `wizard/content-width` (alias sbagliato), tutti e tre con la descrizione già riscritta su cosa è stato cercato e non trovato. Ciclo Containment |
| **`advantage`: il difetto era strutturale, non di valore** | — | — | **fatto il 01/08.** `advantage-margin` aveva il valore giusto ma nel kit quegli 8px sono un **margine**, fuori dal box col filetto; in Figma erano padding del `row`, che **contiene** il `border` → a md/lg il filetto correva **16px più alto** del kit. Legame spostato sulla **radice della variante**, 9 varianti. Verificato con sonda a modo esplicito (costruita e misurata in call separate, poi smontata): colonna **122** / box col bordo **106** a md e lg, **scarto 16**; a xs e sm scarto 0. Inoltre `advantage-border-distance` a xs 24 → **0** e creato `advantage-has-border-left` (BOOLEAN false·true·true·true → `visible`), perché il solo fix di valore avrebbe lasciato un frame largo 0 **che disegna comunque 1px**. Stessa forma e stessa regola del kit di `call/number/has-border-left` |
| ~~**`wizard/content-width` non è una frazione del container**~~ | — | — | **fatto il 01/08** (atto 19): era la voce con l'errore di resa più grande rimasta (**fino a −475px**). Rapporto giusto (`col-xs-7 col-sm-8`), base sbagliata: la riga vive nell'**offcanvas largo 548 fisso**. Corretto a **199,5 · 301,33 · 301,33 · 301,33** — da sm in su è **una costante sola**; a xs il valore è `(viewport−48)×7/12`, verificato esatto su due larghezze dentro lo stesso modo, quindi non modellabile per modo: preso il calcolo alla viewport di prototipazione 390 e **dichiarato come scelta**. Zero consumatori e zero alias entranti → resa zero |
| **Kit: `panel-cards-wizard` non ha nessuna regola CSS** | S | bassa | classe-segnaposto: l'aspetto viene tutto da `panel-cards-basic`. Segnalazione al kit |
| ~~**6 token «recuperati il 31/07» mai confrontati col kit**~~ — **controllati tutti il 01/08: sette su sette sbagliati** | — | — | Misurati su **54 pagine di produzione × 8 larghezze** (atto 13). Nessuno reggeva intero. **La firma dell'errore vale più dei numeri**: `inner-min-width` a xs dà 312 dove il giusto è 336, `inner-max-width` dà 719 dove il giusto è 743 — cioè **336−24** e **743−24**, il gutter pair sottratto **due volte** in entrambi. Errore sistematico, non due sviste. E prima del numero, un errore di forma: **a xs il container del kit è fluido**, il contenuto vale `viewport−24`, quindi non è un valore per modo ma un FILL. Da sm in su 720·940·1140 **confermati**, con `min` = `max`. Restano aperte le tre voci sotto |
| ~~**`tech/container/inner-{min,max}-width`: da rimodellare a xs**~~ | — | — | **fatto il 01/08, e la diagnosi del 31/07 aveva il locus sbagliato**: 719 non era un refuso di questo token ma **il valore che tutta la famiglia `tech/grid/width/*` porta a xs**. Misurato dal DOM su 2 pagine di produzione × 13 larghezze: il `.container` è **fluido a xs**, poi 744/964/1164 esterni → 720/940/1140 di contenuto; **743 compare una volta sola** (contenuto a 767) e **719 non compare mai**. Corretti al solo modo xs: min 312 → **336**, max 719 → **743**. Firma geometrica riletta in call separata su **36 nodi** (Containment + Section): **zero differenze** su `width`, `height` e `absoluteRenderBounds` — si sono mossi solo i clamp. Atto 14 |
| ~~**`button/default/height-md` = 50 non esiste nel kit**~~ | — | — | **fatto il 01/08, e la riga di backlog era sbagliata su tre punti.** (1) Non sono solo i `CTA` di `abstract/login`: 4 stanno lì, **8 in `abstract/vol`**. (2) **Esistono due variabili con lo stesso nome**: `Responsive:button/default/height-md` (356:1953) e `Component:button/default/height-md` (11353:43) — collisione di vocabolario, come `neutral/95` e le due `Theme`. (3) I 12 non erano legami ma **override d'istanza che ripetevano un valore già portato dal main** (le varianti `style=link` del set `CTA` legano quella di `Responsive`). Rimossi tutti e 12 con guardia «istanza == main», **0 differenze geometriche, 0 residui** su Section, Action, Pagine di esempio. Il token ha ora **zero legami su page vive** (8 su Backup): ritirabile, non cancellato per non fabbricare un deleted-still-bound. Atto 14 |
| ~~**La base della griglia a sm e a xs**~~ — 24 token × 2 modi | — | — | **fatto il 01/08** (atto 15). `sm` 743 → **744** (difetto oggettivo, lo smentiva `tech/container/default-width` nello stesso file); `xs` 743 → **767** (Parcheggio n. 12, decisa sui criteri *fedeltà* + *praticità*). 48 valori riscritti con guardia che aborta se i 24 token non partono tutti dalla base 743 a xs/sm **e** se md/lg non combaciano già con 964/1164. Firma geometrica riletta in call separata su **114 nodi** in 3 page: **12 si sono mossi, tutti in crescita** e tutti verso il valore misurato. Cancello della tavola a due livelli: zero sovrapposizioni, zero margini negativi, zero materiale sciolto |
| ~~**La base della griglia a xs è una decisione**~~ | — | — | **decisa ed eseguita**: 767/743. V. Parcheggio n. 12 per i criteri e atto 15 per le prove |
| ~~**Le board disegnate a 719**~~ | — | — | **fatto il 01/08**: **19 board** riportate al clamp corretto (743 a xs, 720 a sm) — 15 su Containment (`Card/bg/*`, `Card/detailed/*`, `Card/call/default`, `.building-blocks/card/details-content`), 4 su Section (`banner-campagna` ×2, `pill-showcase` ×2). E **6 clamp letterali sostituiti da legami** su `pill-showcase` ×2 e `cosa-ti-serve`. Residuo 719 su Containment: **zero** |
| ~~**20 nodi a 719 nella sezione `Footer`**~~ | — | — | **fatto il 01/08** (atto 21), e **la causa non era quella scritta**: il 719 non era digitato a mano, era il contenuto di un `Container` largo 743 con padding 12+12. Il 743 veniva dai clamp `tech/container/{min,max}-width` **risolti al modo xs** — perché **6 varianti su 12** dei set `Footer`/`Footer-MiCo` non avevano **nessun modo esplicito** e cadevano sul default della collection. Una board `breakpoint=md` rendeva xs. Pinnate al proprio breakpoint: container **964/940** a md e **744/720** a sm, cioè il `.container` del kit. Residuo 719: **zero** |
| ~~**Censire le varianti nome-breakpoint vs modo effettivo**~~ | — | — | **fatto il 01/08** (atto 22) su 8 page: **301 nodi** che dichiarano un breakpoint, **23 disallineati**, tutti corretti. Due forme: **pin assente** (17, cadono sul default `xs`) e **pin di un antenato che sovrascrive** (6 su Feedback, dentro `Form - Message` pinnato a lg). Verifica: 23/23 al modo giusto, residui **zero**, tavole pulite. Il falso positivo (`breakpoint=md-lg`) era del censimento: un nome multiplo va letto **tutto** — criterio di appartenenza, non uguaglianza al primo token. Convenzione del file per i nomi multipli: si pinna al **più grande dichiarato** |
| **Ripassare i 23 pin con la firma del sottoalbero** | S | media | limite dichiarato dell'atto 22: il baseline stivato era delle sole **radici** (21 su 23 invariate). Non è escluso un movimento interno che il cancello della tavola non intercetta. L'ipotesi è che molti pin siano **inerti** — nessun token del sottoalbero varia fra i modi — ma è un'ipotesi, non una misura |
| ~~**Il set `CTA` (2870:9162), ghost con 57 varianti**~~ | — | — | **fatto il 01/08** (atto 16): le **12 istanze vive** migrate su `link/default` con `swapComponent`, etichette rese verbatim, icona presente solo dove il markup ce l'ha, altezza **50 → 28**, zero istanze ghost residue su page vive. La famiglia giusta l'ha decisa la **cascata**, non il nome: `.btn.btn-link` (`core.css:10322`) azzera il `padding` e il `border-radius` che `.btn-xs.btn-default` aveva appena messo — quindi `link/default`, non `button/text/*`. Il ghost **non è morto**: 80 istanze su Backup, muore con quella page |
| ~~**`link/default` è 28 dove il kit rende 24**~~ | — | — | **fatto il 01/08** (atto 17), sotto la direttiva «sempre fedeltà di resa». `paddingTop`/`paddingBottom` ripuntati da `.Primitives:spacing/1-4` (2) a `.Primitives:spacing/0`, **lo stesso token che sinistra/destra già usavano sullo stesso nodo**. Guardia su legame, valore e risoluzione a 0 in ogni modo. Consumatori censiti su 8 page: **92 istanze**, solo Containment (80) e Section (12). **44/44 visibili** da 28 a **24**; le altre 48 sono **invisibili** e Figma non impagina ciò che non rende — verificato con sonda reversibile: resa visibile, una di esse è passata a 24 all'istante |
| ~~**L'`Icon Type` delle 4 istanze di login non è il disegno del kit**~~ | — | — | **CHIUSA il 05/08** (atto 64) con la direttiva dell'utente: **le icone si prendono sempre dalla library esterna**, quindi «importare l'asset» — una delle due opzioni che la riga proponeva — è esclusa in partenza. Cercata la valigetta fra le **146 icone web** della library: **non c'è**. Ma il kit stesso dice cosa voleva: sopra l'`<img>` di `login.shtml:55` c'è un `<use>` **commentato** che punta a `sprite.svg#000a-placeholder-c` — l'autore voleva il glifo dello sprite e ha ripiegato su un SVG one-off. Le 4 istanze ora portano `dettaglio/000a-placeholder-c` **dalla library**, icona **di testa** come nel kit (prima era una freccia avanti). Un segnaposto che si dichiara tale tiene visibile la lacuna; un glifo plausibile l'avrebbe nascosta |
| **Library icone: manca il glifo `business-account`** | S | bassa | **Trovato il 05/08** (atto 64): il kit rende una valigetta (`assets-da/app/login/img/business-account.svg`, 20×20, `#0047BB`) che **non esiste** fra le 146 icone web della library `wh4cIS4loTocyflgpCl1ce`. È una richiesta a chi possiede la library, non lavoro su questo file. Nel frattempo le 4 istanze portano `000a-placeholder-c`, che è anche ciò che il markup commentato del kit indicava |
| **2 token recuperati sono orfani puri**: `component/message/panel-padding` e `component/header/slim/show-label-notify` | S | media | **zero legami su nodi, zero alias, zero style** su Feedback, Section, Navigation e Backup. Il primo era anche sbagliato (il kit dà **24 a tutti e quattro** i breakpoint, non 16 a xs): valore corretto il 01/08 così non mente mentre aspetta. Il secondo è **vero ma appeso al componente sbagliato** — nella testata di flusso non esistono né campanella né label, e dove la campanella c'è la label «Bacheca» è `sr-only` a tutti i breakpoint. Il ritiro richiede il censimento sulle **17 page**, non fatto |
| **`component/card/default/stretch-min-width` (312/471) è viva ma senza ancora nel kit** | S | media | Nel kit **non esiste nessun `min-width` su `.panel-cards`** a nessun breakpoint: cercato in core.css (tutte le regole width/min/max sui selettori `panel-cards` e `stretch`), in `myp.css`, nel JS e nel DOM alle 8 larghezze. L'unica misura fissa delle stretched è `.picture-wrap` **150px**; le `min-height` le scrive **inline l'equalize JS**. 312 = `tech/container/inner-min-width` a xs; per il **471 nessuna origine**. Non cancellata: 4 componenti vivi su Containment la legano. Descrizione già riscritta per dire cosa è stato cercato e non trovato. Da decidere nel ciclo Containment: o è una necessità di layout Figma e va chiamata così, o si toglie |
| **I 2 gemelli pop `component/abstract/advantage/{font-size,line-height}` sono orfani su tutti e tre i portatori** | S | bassa | zero alias entranti, zero style, **zero nodi** su 17 pagine. Ripristinati il 31/07 «da orfani» e mai ricablati. **Non cancellare**, stessa ragione dei 4 gemelli pop di prima: codificano la variante pop misurata sul kit (16→18, 24→26). I consumatori arrivano col ciclo della categoria |
| Le famiglie senza alcuna regola responsive nel kit (`tag`, `modal`, `divider`, `accordion`, `pricing`, `data`) potrebbero uscire da `Responsive` | M | bassa | costanti veri: uscendo, spariscono le tendine dei modi che non fanno niente |
| **Kit: quattro varianti card morte** | S | bassa | `panel-cards-picture-stretch` esiste **solo in CSS** (il markup vivo usa `panel-cards-picture` + `mode-*-stretch`); `panel-cards-opacity` sta in CSS e in `start-script.js` ma in nessun markup; `panel-cards-default-cp` e `cards-default-icon-00a2.html` sono include che **nessuna pagina include**; `bg-config-default` nudo solo nella demo. Segnalazione al kit, non lavoro Figma |
| ~~**Descrizioni dei TOKEN**~~ | — | — | **CHIUSA il 05/08** (atto 66): **956 token su 956** hanno una descrizione, zero rimasti. Il conto della riga era sbagliato in modo istruttivo — non 707 ma **565**, e di quelli **399 erano `.Personas`**, cioè stringhe di **contenuto** (nomi, indirizzi, PAN) e non token di design: il buco vero era **166**. Le 87 semantiche di colore hanno catena di alias, valore risolto e — dove l'ho misurata in questa sessione — l'**ancora nel kit** con classe e riga (10 su 87). Le 79 `Responsive`/`Typography Variant` hanno i valori per modo e la catena. Le 399 `.Personas` hanno una descrizione **di gruppo** che dichiara cosa sono e, soprattutto, **che non sono token di design** |
| ~~Foundations: 34 nodi TEXT senza text style~~ | — | — | **risolto di conseguenza**: quei nodi stavano nei board sostituiti. Verificato dopo il redesign: **893 nodi di testo, 0 senza style** |
| `elevation/responsive` è un **campione vuoto**: l'ombra vale 0 nel modo `xs`, quindi in tavola non si vede niente | S | media | servono quattro campioni (uno per breakpoint) o uno con modo esplicito ed etichetta. La nota ora lo dichiara, ma la tavola resta muta |
| ~~**Refuso in un token vivo**: `semantic/elevation/resposive/*` senza la `n`~~ | — | — | **voce morta, verificata il 01/08**: le sei variabili si chiamano già `semantic/elevation/responsive/*`, scritte bene, e l'effect style le consuma con quel nome. Corretto in una sessione precedente senza aggiornare il backlog |
| Il board **Breakpoint** è l'unico elemento di Foundations non legato ai token | S | bassa | non si può legare: un intervallo in scala 1:2 non è un valore. Mitigato — i valori d'origine sono **registrati in `sharedPluginData("foundations","breakpointSource")`**, così un censimento rileva la divergenza, e la nota rimanda a `Grid & layout`, che si misura da solo |
| `spacing/gap/media` (11px) è **fuori tassonomia**: sta fra `sm` (8) e `md` (12) in una scala per il resto ordinale | S | bassa | il nome non dice né un ruolo né un posto nella scala |
| `.Content` ha **una sola variabile**: non è una collection, è un token con una collection intorno | S | bassa | valutare se assorbirla altrove quando emergerà un secondo token di contenuto |
| ~~2 text style senza binding delle celle tabella~~ | — | — | **cancellati**: il kit non dichiara tipografia sulle celle (`.table > … > th, td` r. 11860–11870 dà solo `line-height: 1.5rem`, il resto eredita da `body`: 16/400/Inter, r. 133–142). Legati correttamente sarebbero stati identici a `body/medium/regular` e `/strong`, che già esistono. 0 consumatori entrambi |
| ~~`component/abstract/hero-heading`: 2 binding dangling~~ | — | — | **voce morta**: ri-censita il 01/08, **nessun dangling**. I tre token esistono con valori per modo e descrizioni che citano il kit (28/28/36/48 · 36/36/44/56 · 0.24/0.24/0.24/0.32), e combaciano riga per riga col CSS. Risolta il 31/07 e mai barrata |
| `component/card/card-content-p` **duplica `body/medium/regular`** | M | media | **Duplicazione riconfermata il 05/08 notte** (atto 69) risolvendo entrambi in tutti e 8 i contesti: `16/24/400` identici, e **la stessa primitiva** (`typography/size/3`). Uno style di componente che non aggiunge niente al semantico. Ma **il conto dei consumatori è scritto tre volte con tre numeri**: 67 in HANDOFF, «90 contro 1560» qui. Nessuno ri-misurato: finché non lo è, la voce non è dimensionabile (stessa forma delle «191 istanze» dell'atto 24). Fusione da valutare nel **ciclo Containment**: è anche la domanda «il testo della card deve poter divergere da body?» |
| **Il cancello di fedeltà: 0 verde su 167, e il numero da far salire è «misurabili»** | L | alta | **Costruito ed eseguito il 05/08 notte** (atto 80): `tools/gate/dump_figma.js` (in `use_figma`, una chiamata per page) + `node tools/gate/gate_fedelta.mjs`. Prima esecuzione: **167 famiglie, 0 verde, 151 giallo, 16 rosso, 0 misurabili**. Zero verde non è un giudizio sulla resa: è che **nessuna famiglia porta un'ancora strutturata** `@ancora sel="…" pagina="…"`, quindi il confronto con la resa del kit non è nemmeno tentabile. Il lavoro è scrivere quelle ancore, famiglia per famiglia, partendo dai 16 rossi (14 senza ancora, 2 con un'ancora che nel kit non si trova: `breadcrumbs` e `.building-blocks/level-range`). Il cancello dichiara la propria copertura a ogni giro e stampa l'**età dei dump**, perché una fotografia presa prima di una correzione continua a riportarla. **56 ancore scritte al 06/08** — 10 il 05/08 a mano, **46 il 06/08** dai template Code Connect (atti 82-83). La catena è ora in quattro passi, tutti rieseguibili: `ancore.mjs --dai-template` estrae, **`vaglia.mjs`** scarta (selettore condiviso, sottoinsieme, sole utilità, famiglia inesistente in Figma), `--proponi` verifica che renda in produzione, **`--discrimina`** che prenda **una cosa sola**. Quest'ultimo è nato dal fatto che il terzo passo non basta: `.mb-2` è la radice vera del template di `stepper` e rende su 23 pagine, cioè supera `--proponi` misurando un margine a caso. Ed è `--discrimina` ad aver trovato il difetto dell'estrattore (una `class=` con interpolazione faceva scendere la regex al **figlio**): **una dozzina di famiglie era ancorata a un figlio**. Restano da ancorare le famiglie la cui classe distintiva vive in un `getEnum` invece che in un letterale, e i template la cui radice è interamente interpolata |
| **Il confronto Figma⇄kit gira: 23 candidate, in tre mucchi** | L | **alta** | **Chiuso il ciclo il 06/08** (atti 85-87): `tools/gate/misura_kit.mjs` (lato kit) + `tools/gate/dump_geometria.js` (lato Figma, una chiamata per page) + `tools/gate/confronta.mjs`. Stato: **66 famiglie confrontate — 11 senza differenze di resa, 23 candidate, 32 con sole differenze di modello**. Rapporto in `scratchpad/gate/confronto-1200.txt`. **Le 23 non sono 23 difetti**, e distinguerle è il lavoro: (a) *difetto del componente* — i quattro bordi (`pill-showcase` **`#F0F0F3`** contro `#F3F3F3`, che è il valore rimosso nell'atto 11 e sopravvissuto alla rimozione del token; `Card/comparison/default`, `.pattern/card/news`, `box-message/rack/custom` con `#E2E2E6`), `.atom/divider/separator` (raggio 0 e nessun bordo dove il kit dà 8 e `#F3F3F3`), `Table/Default` (nessun bordo dove il kit dà `#C6C6C9`), `.building-blocks/table/responsive-viewport` (bordo **arancione** `rgb(228,119,1)` che il kit non ha), `.atoms/social-icons` 36 contro 32, `.atoms/carousel-arrows` 25,2 contro 30, `.atoms/carousel-b-item` (pallino tondo alto 10 contro barretta alta 4); (b) *annidamento diverso* — la famiglia modella un livello più su o più giù (`.building-blocks/media/trendy/subject`: la foto è un *fill* in Figma e un `<img>` nel kit); (c) *residui da misurare a un altro breakpoint*. **Limiti dichiarati**: il confronto vale a **1200 e non altrove**, e la tipografia si confronta solo sotto i 64px d'altezza — sopra, «il primo testo» non è lo stesso testo nei due sistemi |
| **Tre collisioni vere: due famiglie Figma per un solo elemento del kit** | M | media | **Trovate il 06/08** (atto 84) dal vaglio delle ancore, ed è un dato sul MODELLO, non sull'ancora: queste famiglie hanno lo **stesso selettore E le stesse pagine**, quindi non c'è nessun modo di farle misurare due elementi diversi perché nel kit ce n'è uno solo. (a) `.pattern/card/appointment/{consultant,office}` → entrambe `.panel.panel-cards.panel-cards-default.panel-cards-default-up`: o sono due contenuti della stessa famiglia (e allora è un asse, non due famiglie) o una è di troppo. (b) `progress-livello-profilo` e `.atom/user` → entrambe `.navbar-object.offcanvas-toggle.ms-1`: qui il sospetto è una **gerarchia** — l'anello di progresso è una parte del bollino utente, non un fratello. (c) `abstract/default-12col`, `abstract/default-6col`, `abstract/registrazione-prelogin` → tutte `.content.display-pop` sullo stesso insieme di pagine: il 12col/6col è una differenza di **colonna**, che nella classe della radice non c'è. Nessuna delle tre si risolve scrivendo un'ancora: vanno guardate come domande sul modello |
| **L'asse `breakpoint` della famiglia `box-message` è inerte** | M | media | **Misurato il 05/08 notte** (atto 80) su **392 viewport** da 320 a 1440: il kit rende «large» sotto 768 **identico** a come lo rende sopra — stesso padding, raggio, bordo — e l'unica cosa che cambia è la larghezza, che è **quella del contenitore** (`box = genitore − 24` su tutti i campioni). Il box misura **328 a viewport 386** e **585 a viewport 643**, **entrambi dentro `xs`**: non due breakpoint, la stessa retta campionata due volte. La forma giusta è `FILL`, e le varianti per breakpoint di `large`, `medium` e `small` modellano una distinzione che il kit non fa. Ancore: `large` è **solo-vetrina**, `medium` e `small` sono produzione. Discriminante fra le taglie (misurato): croce a 22,59 dal bordo contro 19,39, e `box-body margin-top` 20 contro 0 — **non** il padding `24/56`, che è della base e vale identico su entrambe |
| **L'arretrato del tier: da 1 215 a 374, e 53 dei 374 non sono lavoro** | S | media | **Eseguito il 05/08 notte** (atto 76): **841 legami chiusi con 137 scritture**. Regola unica, per primitiva **e per campo** (il ruolo lo decide il campo: `padding*` → padding, `itemSpacing` → gap), con guardia che segue la catena di alias **in ogni modo del target** prima di scrivere. Action 50→11, Containment 590→**1→0**, Section 215→0, Navigation 295→218, Feedback 12→0. **I 455 di Containment erano letture ereditate, non override**: ripuntare i 2 main di `link/default` (10 legami) le ha chiuse tutte. Restano tre gruppi, tutti con una ragione: **200** di `tab/tab` (override veri, misura in corso), **103** `color/transparent/full/0` su `strokes` (classe B, ruolo non deducibile), **18** colori del bollino utente (B e C), più 49 campioni di Foundations che **devono** legare la primitiva e 4 su `.backup`. ⚠ Trappola registrata: `boundVariables.strokes`/`.fills` sono **array**, e una sonda che legge `ref.id` su un array restituisce zero per costruzione |
| ~~**1 215 legami diretti a `.Primitives`: l'arretrato del tier di mezzo, ora quantificato**~~ | — | — | **Censito il 05/08 notte** (atto 72), tutte le page, chiavato per **id** (due omonimie: `radius/full` e `typography/weight/semibold` esistono in entrambe le collection). 1 211 su page vive. **Classe A** (esiste un semantico che aliasa quella primitiva in *ogni* modo → resa zero per costruzione): **1 041 legami**, ma solo **846 nodi + 2 stili** da scrivere, perché 116 sono figli d'istanza che si correggono dal main. **Classe B** 115 (`strokes` su `color/transparent/full/0`: ruolo non deducibile). **Classe C** 6 (`color/yellow/80`: manca il ruolo). **Classe S** 49 (campioni della lavagna Color: **non toccare**, un campione di rampa primitiva deve legare la primitiva). ⚠ **455 della classe A non sono ripuntamenti ma probabili rimozioni**: override d'istanza di `link/default` che ripetono il main (forma dell'atto 14) — serve la guardia «istanza == main». Dettaglio per page e per famiglia in `scratchpad/censimento-salti-di-tier.md`. **Fatti**: i 2 stili (v. sotto). Tre page (`Data display`, `Input`, `Overlays`) hanno 2 264 nodi con legami e **zero** salti: il tier regge, questo è arretrato |
| ~~**I 121 legami che restano sono una domanda di vocabolario**~~ | — | — | **chiuso il 05/08 notte** (atto 78). Il ruolo mancante c'era, e si è visto guardando **cosa fa** l'elemento invece di che valore ha: `color/transparent/full/0` è il bordo che `.btn-default` dichiara **per riservare lo spazio senza disegnarlo** (a riposo `1px solid transparent`, in hover `1px #0047BB`, `core.css:10220`) → creato `Semantic:color/interaction/default/border/transparent`. I 18 colori del bollino utente non sono ruoli semantici ma valori di **quel** componente → `Component:header/user/ring-color` (#0047BB) e `header/user/ring-track` (#DAC900), letterali come gli altri colori di componente del file. **Da 1 215 a 53**, e tutti e 53 sono legittimi: 49 campioni di Foundations (che *devono* legare la primitiva) e 4 su `.backup` |
| **`abstract/myposte-bacheca` ha l'asse `option` con un valore solo** | S | bassa | **Trovato il 05/08 notte** (atto 78): tutte e quattro le varianti sono `option=close`; il valore `open` è morto con un ghost. Un asse con un'opzione sola non è un asse — ma rimuoverlo tocca i template Code Connect, quindi va dichiarato, non fatto di soppiatto |
| ~~**I 121 legami: voce originale**~~ | — | — | **Ultimo residuo dell'atto 77.** Tutti e 121 sono **colori legati a `strokes`**: `color/transparent/full/0` ×103 (Action 11, Containment 69, Section 23), `color/blue/33` ×12, `color/yellow/80` ×6. Non si ripuntano meccanicamente perché **manca il ruolo**: nel tier semantico quei valori esistono solo come token d'**ombra** (`EFFECT_COLOR`) e `yellow/80` non ha alcun semantico. Serve battezzare il ruolo del **bordo trasparente**, che nel kit è il trucco con cui un elemento riserva lo spazio del bordo senza disegnarlo. Decisione, non lavoro |
| ~~**`tab/tab`: il main dice 24, i 200 consumatori dicono 16**~~ | — | — | **chiuso il 05/08 notte** (atto 77): **il kit dice 20**, né l'uno né l'altro. 210 `<a>` misurati uno per uno su 4 pagine di produzione × 6 larghezze, tutti `12px 20px`; il `<li>` ha padding 0 su 210 misure su 210; la regola è `.default-nav-tabs > li > a` (`core.css:10530-10534`), specificità (0,1,3), che batte quella di Bootstrap. **Su 828 rilevamenti, 16 e 24 hanno zero occorrenze** come padding orizzontale in questa famiglia (esistono altrove: 24 è il `padding-bottom` della `<ul>`, 16 il `margin-bottom` del contenitore). Creato `Component:tab/label/padding-x`=20, legati i 2 main (che avevano 24 **letterale**) e ripuntati i 200 override: **142 etichette** ora rendono 20/20 legate al token. Un token solo ha chiuso insieme la fedeltà e l'ultimo salto di tier della page |
| ~~**`tab/tab`: il main dice 24, i 200 consumatori dicono 16** (voce originale)~~ | — | — | **Trovato il 05/08 notte** (atto 72) dentro il censimento dei tier, senza cercarlo. I 200 legami di `spacing/2` su `paddingLeft/Right` **non sono ereditati**: il main del figlio (`2447:21586`) non lega niente e vale **24** letterale; i 200 figli d'istanza valgono **16** legati alla primitiva. Rimuovere l'override cambierebbe la resa; ripuntarlo a `spacing/padding/md` è l'unica mossa a resa zero. Ma la domanda vera non è di tier: **quale dei due numeri è quello del kit?** Non misurato |
| ~~**I ghost sono 8, non 6**~~ | — | — | **chiusi tutti il 05/08 notte** (atti 78-79). Nessun ghost ha più istanze su page vive. **Ricostruiti** i 2 che erano dipendenze vive (`.icon/link/document`, `.icon/link/arrow-forward`: 16 istanze migrate, delta zero, guardia «main non remoto ⇒ rifiuta»); **tolti** i 2 il cui uso il kit non rende (la tendina di suggerimenti, la riga fantasma di `bacheca`); **migrati** `carosusel-b-item` e `text-field/search/filled/option`; **`back-sm-xs`** risolto per composizione dopo la misura — sostituito col breadcrumb dove il kit lo rende intero (MyPoste), tolto dove il kit non rende niente (`default-12col`, `default-6col`). `header/privata` muore con `.backup`. Le istanze residue stanno tutte dentro altri ghost. Diagnosi completa in `scratchpad/diagnosi-ghost-residui.md` |
| **Kit: `-xs-trim-a` e `-sm-trim-a` sono regole che non rendono mai** | S | bassa | **Provato il 05/08 notte** (atto 79) su 8 pagine × 5 larghezze: ogni pagina che potrebbe attivarle nasconde il breadcrumb sotto md (`hidden-sm hidden-xs`), quindi l'unico trim che si vede è `-md-trim-b`, nella banda 992-1199. Regole complete e senza rendering: stessa famiglia di `.btn-md` e `ctrl-btn-*`. Segnalazione al kit |
| ~~**I ghost: voce originale**~~ | — | — | **Ri-diagnosticati il 05/08 notte** (atto 71), in `scratchpad/diagnosi-ghost-residui.md`. `.icon/link/arrow-forward` (10 istanze) e `.atom/list/box-multi-item` (15) erano invisibili al censimento precedente perché non hanno **nessuna istanza di primo livello**. **Migrati e chiusi**: `carosusel-b-item/active/full/xs` e `text-field/search/filled/option` (1 istanza viva ciascuno, delta geometrico **zero**, genitori compresi). **Da ricostruire** (sono dipendenze di famiglie vive, main mai ancorati): `.icon/link/document`, `.icon/link/arrow-forward`. **Da migrare**: `back-sm-xs` → `link/default` (8 vive), `list/box-multi` → `List/Default` (3). **Sospeso in attesa di misura**: `accordion-search-sm-xs-a/xs/close`, v. riga sotto. **Lasciar morire**: `header/privata` (istanze solo su `.backup`). Nota di strumento: `ComponentNode.instances` **dipende dalle page caricate** (6→13 nella stessa sessione) e **non esiste sui COMPONENT_SET** |
| **La riga fantasma a xs di `abstract/myposte-bacheca`: spuria o pezzo vero modellato male?** | S | media | **Aperta il 05/08 notte** (atto 71). L'unica istanza viva di `accordion-search-sm-xs-a/xs/close` sta in **una variante su quattro**, solo `breakpoint=xs`, fra `Breadcrumb and Title` e `Search Container`; le altre tre larghezze non hanno niente al suo posto. Un'incoerenza dentro il set dice due cose opposte con la stessa forza, e la scelta fra **togliere** e **modellare bene** dipende da cosa rende `bacheca.shtml` in quel punto a 375. Misura kit-side richiesta: finché non c'è, **non si migra e non si toglie** |
| **`.building-blocks/list/item` non ha gli assi `has-subtitle` e `has-icon`** | S | media | **Trovato il 05/08 notte** (atto 71) confrontando le **strutture** dei componenti, non le descrizioni: il kit li rende (`bacheca.shtml:286`) e la famiglia viva non li espone. Stessa forma della scoperta dell'atto 26 sugli atomi `accordion-header/VOL`: il confronto strutturale trova un asse mancante dove il confronto per ancora vedeva un doppione |
| **`text-field/search` rende due bottoni dove `.form-searchbar` ne ha uno** | S | media | **Trovato il 05/08 notte** (atto 71). `core.css:5140-5143` dà `.form-searchbar .btn { position:absolute; right:.25rem; top:.25rem }` — cioè **un** bottone ancorato all'angolo, e ogni `.form-searchbar` del kit (14 pagine) ne ha esattamente uno. Due bottoni si sovrapporrebbero. Il difetto era del ghost appena ritirato **e** della famiglia viva che l'ha sostituito (uno `Size=xs` 50×30 e uno `Size=default` 50×52) |
| ~~**`elevation/responsive` è un campione vuoto**~~ | — | — | **fatto il 05/08 notte** (atto 70). Aggiunta la riga «un campione per breakpoint»: quattro contenitori con modo esplicito, `xs` piatto e `sm·md·lg` sollevati — verificato sui render bounds (132 contro 164). Il campione originale resta perché documenta una cosa vera (come rende lo style al modo di default), e la nota ora la dice invece di scusarsi. Il cancello d'ordine ha morso **due volte**: margine −308 dopo la riga nuova, e di nuovo 32 dopo che la **riscrittura del testo** ha allungato l'intestazione |
| ~~**Due stili legano una primitiva**~~ | — | — | **fatto il 05/08 notte** (atto 72). Su 56 stili di testo, 0 di paint, 2 di effetto e 2 di griglia, esattamente due: `component/link/lever/label`.`fontWeight` e `grid-content`.`grids[0].offset`. Ripuntati sui semantici omonimi/equivalenti, **peso e griglia resi invariati**, e le **79 letture di nodo che ne discendevano sono sparite da sole** — su Navigation le letture residue sulla primitiva sono passate a 0. Due scritture, nessun nodo toccato |
| ~~**3 anelli di focus su 68 hanno il raggio sbagliato**~~ | — | — | **fatto il 05/08 notte** (atto 69). Le 7 famiglie di Action rispettano una regola sola — `raggio anello = wrap a pillola ? 999 : wrap + 3` — su **65 anelli su 68**. I 3 fuori regola sono le varianti di `button/text/on-brand`: `wrap` a 999 e anello a **0**, cioè un anello quadro attorno a una pillola. Portati a 999 con guardia (aborta se il wrap non è a pillola, se l'anello non è a 0, o se non è nascosto per default), verificato in call separata. **Nessun riferimento esterno serviva**: bastava mettere in fila i fratelli |
| ~~**`button/icon/on-light` salta il tier: lega la primitiva del raggio**~~ | — | — | **fatto il 05/08 notte** (atto 69). Legava `.Primitives:radius/full` dove le altre sei famiglie legano `Semantic:radius/full`, e la primitiva porta nella propria descrizione «non legarla direttamente su un nodo». Il semantico **aliasa** quella primitiva in ogni modo → ripuntamento **a resa zero per costruzione**. Guardia che risolve i valori prima di scrivere; eseguiti **96 legami su 24 varianti** (4 angoli × 24); verifica in call separata: 96 su `Semantic`, 0 sulla primitiva, raggi e geometrie invariati |
| **`button/text/on-brand` tiene l'anello anche su `State=enabled`** | S | bassa | **Emersa il 05/08 notte** (atto 69) correggendo il raggio dei suoi 3 anelli. Sulle famiglie sorelle l'anello su `enabled` è stato **tolto** (atti 56 e 67), perché per `.btn-default` il fuoco *è* l'hover e «enabled + anello» disegna una resa che il kit non produce. Su `on-brand` non è ri-eseguibile la stessa misura: **il kit non ha un contesto on-brand** (Parcheggio n. 9), quindi la fedeltà non discrimina. Resta l'argomento di coerenza interna con le sorelle. Da decidere, non da eseguire di soppiatto |
| ~~Scopatura: 535 `ALL_SCOPES`~~ | — | — | **fatto**: 508 scopate, 0 ambigui |
| ~~10 variabili di servizio `component/documentation/tier/*`~~ | — | — | **fatto**: `.Documentation`, 261 binding ripuntati |
| ~~`Utility` (8 var): spaccare fra prodotto e documentazione~~ | — | — | **fatto**: `Content` (1 var, `copyright-year`, 129 binding nel Footer) + 7 token in `.Documentation`; 114 binding ripuntati |
| Le **11 semantiche battezzate col nome di un componente**: rinominare per ruolo, o sciogliere l'hop. Per famiglia, col kit alla mano | M | media | **non** serve una collection `Component`: il token di componente esiste già. Vedi «un'ipotesi scartata» |
| ~~Censimento nodo per le 6 senza riferimenti~~ | — | — | **fatto** su 13 page e oltre 84.000 nodi: le 5 `elevation/*/card` erano morte su tutti e tre i portatori → cancellate. `color/table/overflow-indicator` **era viva**: 8 binding sugli `strokes` delle varianti `position=*` di `.building-blocks/table/responsive-viewport` |
| ~~`size/160`: primitiva tautologica~~ | — | — | **fatto**: catena a tre livelli collassata in un token, `component/card/media-height` = 160 letterale su tutti i modi |
| ~~`color/table/overflow-indicator` battezzata col nome di un componente~~ | — | — | **fatto (ciclo Display, Data display)**: creato `Component:table/overflow-indicator` (#e47701 — è l'arancio del focus: affordance dell'indicatore di scorrimento, colore da tela), 4 stroke rilegati sulle varianti `position=*`, semantica cancellata a zero riferimenti |
| ~~`component/list-item/size` in Typography Variant: unico orfano senza alias entrante~~ | — | — | **risolto**: rinominato `component/list-item/font-size` il 30/07, e dal 30/07 sera lo lega direttamente il text style `component/list/list-item` (forma A) |
| **4 gemelli pop orfani in `Typography Variant`**: `component/{area-heading,panel-card/heading}/{font-size,line-height}` — con lo scioglimento di `Component` hanno perso l'unico alias entrante e nessun portatore li consuma | S | bassa | **non cancellare**: codificano la variante pop misurata sul kit (24→28, 36→42, 20→28, 30→42); i consumatori arriveranno coi cicli di categoria (Section per area-heading, Containment per panel-card) |
| ~~**Il modo `on-brand` di `Theme` non esiste nel file**~~ | — | — | **chiuso il 30/07 sera**: la collection ha 2 modi come il kit; le board di Foundations che dichiaravano «3 modi» sono state corrette. La scheda della collection ammetteva essa stessa che on-brand «non ha controparte nel codice». Se debba nascere → Parcheggio n. 9 |
| `Responsive`: **120 variabili su 231 hanno valore identico in tutti e 4 i modi** | L | media | **Parzialmente strumentata il 05/08** (atto 66): il generatore delle descrizioni confronta i valori per modo e, quando coincidono, **lo scrive nella descrizione del token stesso** — «non varia lungo l'asse della collection, candidato a scendere». Fatto sui **79** token che erano senza descrizione, di cui **36 sono costanti**. I restanti (che avevano già una descrizione) non sono stati toccati, quindi il conto di 120 non è ancora coperto per intero. Ma la decisione non cambia: spostarli di collection è una migrazione con consumatori, non una rifinitura |
| ~~`.context-specific/` → `.legacy/`~~ | — | — | **fatto**: `.legacy/accordion-header/search/{child,parent}`, entrambi `UNPUBLISHED` (331 e 5 istanze — il rename non le tocca, seguono il main). Descrizione aggiunta che dice la cosa utile: fuori dal DLS, non usare per lavoro nuovo, per un accordion c'è `Accordion/Default`. La lane si chiama ora «Legacy — fuori dal DLS, non usare per lavoro nuovo». I 2 template Code Connect rinominati di conseguenza, `tsc` e `parse` puliti a 271 |
| Ritiro dei 2 `.legacy/` | M | bassa | ha 331 istanze vive: va migrato prima, e annunciato. Non è urgente perché il prefisso ora dice già di non usarli |
| `layout/page-shell` con tre slot: l'unico componente di tier template, oggi mancante | M | media | skip link, ancora `<main>`, `<aside>` offcanvas — `code-connect/pagine/README.md` |
| ~~Foundations: mancano i campionari Spacing, Elevation, Radius, Grid & layout~~ | — | — | **già fatti** (redesign del 30/07): le sezioni esistono e sono state riordinate il 01/08. Voce rimasta aperta per dimenticanza |
| `elevation/pill (wip)`: WIP nel nome di uno style, contro il criterio 8 | S | bassa | promuovere o parcheggiare |
| Categoria `Display` è un sacco: contenimento (Card, Tile, Accordion) + dati (Table, List) + stato (tag) | M | media | vedi valutazione tassonomia; `tag` starebbe in Feedback |
| ~~Manca la categoria `Overlays`~~ | — | — | **già fatta**: la page `Overlays` esiste con `Modals` e `Popovers`. Voce rimasta aperta per dimenticanza |
| `Section` è un tier, non una funzione: intruso nella tassonomia funzionale | S | bassa | rinominare `Patterns`/`Blocks` o accettare |
| Riprendere Pagine → frame: diagnosi degli 8, 24 set, 12 template CC restanti, `template-modale` | L | media | decisione già presa; stato congelato sopra |
| ~~`button/href`: varianti `disabled` mancanti, riassorbire il singleton~~ | — | — | **fatto (Ciclo Action, 30/07 sera)**: +22 varianti disabled, singleton assorbito (77 istanze) e cancellato |
| ~~`button/href` secondary On Light senza il fondo `#fff` del kit (r. 10050)~~ | — | — | **fatto (Ciclo Action)**: fill `Theme:surface` su href (4), `button/default/on-light` (1), `button/icon/on-light` (1) |
| **8 ghost veri (non ~20), e le famiglie che la riga nominava non esistono più** | S | media | **Ri-censito il 05/08** (atto 62) risolvendo il main di **tutte** le 1562 istanze di primo livello su tutte le page. La riga nominava `pattern/myposte/*`, `myposte/*`, `pattern/homepage/*`, `MyPoste-1.10/*`: **nessuna di quelle compare**, sono morte con le page che le ospitavano. I ghost veri sono **8**, e la prima lettura ne dava 56 perché confondeva due cose: un main **remoto** ha `parent: null` esattamente come un ghost locale — 48 dei 56 erano librerie remote vive (icone, badge, carte, hero). Distinzione: `parent === null` **AND** `remote === false`. **Migrato** `link/default/lg/enabled` (7 istanze su Containment, alto 34 dove il vivo rende **24**, che è il valore del kit per `.btn-link`) → il ghost muore. **Restano 6** da guardare uno per uno: `.icon/link/document` (6), `back-sm-xs` (8), `list/box-multi` (3), `accordion-search-sm-xs-a/xs/close` (1), `carosusel-b-item/active/full/xs` (1), `text-field/search/filled/option` (1); più `header/privata` (2), che ha istanze **solo su `.backup`** e muore con quella |
| ~~Deleted-still-bound: 23 variabili, 226 legami~~ — **ricablate il 01/08** | — | — | Direttiva utente: **non riesumare roba sporca, ricablare sull'impianto nuovo** — e qui era la scelta giusta, perché i morti portavano nomi di uno schema superato, una collection `Theme` fantasma e una `neutral/95` **omonima di quella viva**. Ricablati **141 legami sulle sorgenti** (Section 85, Input 56) su token vivi scelti per **valore uguale e ruolo giusto**, non per solo valore: un indice per valore offriva sei candidati identici per `#1A1C1E`. Sorgenti ora pulite su entrambe le page |
| **`banner/campaign/shadow`: 10 legami, parcheggiato di proposito** | S | media | l'unico morto non ricablato: la catena diceva `elevation/…/raised` ma blur e spread valgono **0**, cioè piatto. Prima di legarlo va deciso quale elevazione sia — `Semantic:elevation/{flat,raised}/drop-shadow/color` esistono entrambi. Legarlo a occhio cambierebbe la resa |
| ~~**32 legami morti arrivano dalla LIBRERIA ICONE pubblicata**~~ | — | — | **CHIUSA il 05/08** (atto 61): non ci sono più. Il censimento su tutte le page dà **zero** legami non risolvibili e zero cancellati-ma-legati; i **53** legami a collection non locali sono librerie **vive** (`document-template`, `illustration-colors`), quasi tutti su Cover. La libreria icone ha evidentemente ripubblicato, oppure i nodi che li portavano sono stati sostituiti nei cicli successivi |
| ~~Deleted-still-bound: page non coperte~~ | — | — | **CHIUSA il 05/08** (atto 61): coperte **tutte** le page del file (13, escluse le separatrici), inclusa `.backup`. Esito: zero |
| ~~Geometria del ✓ sul checkbox checked~~ | — | — | **CORRETTA il 05/08** (atto 63), e i numeri veri sono **48 → 55,5**, non «48 vs 56». Il kit: `.switch input[type=checkbox]:checked + .lever` porta il `padding-left` a `calc(3.5rem - 0.5px)` = **55,5** e mette la spunta come **`::after` assoluto** 24×24 a `left: 20, top: 4`, **nascondendo** l'icona di testa (`core.css:5882-5909`). Figma modella la spunta come **icona di testa scambiata, in flusso**: stessa resa *purché il gap sia giusto*, e il gap era 4, che porta l'etichetta a 20+24+4 = **48**. Portato a **11,5** sulle due varianti `Checked=true` → etichetta a 55,5 e pillola più larga di 7,5, come nel kit. Non era un nodo mancante: era una distanza |
| ~~Ritiro dei vecchi header~~ | — | — | **fatto il 01/08**: sei main rimossi (`header/landing`, `header/privata`, `header/VOL-dispositive-preventivi` + `/xs`, `header/privata/xs`, `header/parti`), ghost compresi. L'utente ha svuotato «Pagine di esempio», quindi al momento della rimozione **nessuna istanza stava su una page viva**: 71 su Backup e 2 su sandbox, materiale da rifare. `main-header-DTO` era già stato demolito il 31/07. Zero residui verificati su Navigation |
| ~~Materiale sciolto su Containment~~ | — | — | **fatto**: `.building-blocks/summary/field` stava a `(15887, −80)`, fuori da tutto. Portato dentro la sezione «Box summary», che cresce a 1152 |
| ~~Foundations non partiva da `(0,0)`~~ | — | — | **fatto**: origine `(0, 2392)` con `Color` e `Typography` su una seconda fila. Ora fila unica da `(0,0)`, gutter 200, **ordine di lettura** (legenda, Color, Typography, Spacing, Radius, Stroke, Elevation, Breakpoint, Grid & layout) — l'eccezione all'ordine alfabetico resta quella già dichiarata |
| ~~Uniformità di sfondi, margini e distanze~~ | — | — | **fatto il 01/08 su tutte e 8 le page.** Erano in uso **sei convenzioni di margine insieme** (0·40·64·80·100·120·160): normalizzate a **80**. Trovati e chiusi **6 sbordamenti** — `Footer` −177, `Come leggere questa tavola` −84, `Accordions` −40, `Pill showcase` −16, `Navigation - Poste.it` −9, `Abstract` −1: i due piccoli non si vedono a occhio ed erano comunque componenti fuori dalla sezione. Sfondi: `Footer` non aveva fill (→ bianco), e Foundations aveva **due grigi a un valore di distanza** (`#ededed` → `#eeeeee`). Sezione vuota `Header` su Section rimossa. Il grigio di `Cards` e `Accordions` **resta**: serve a far vedere componenti bianchi su fondo bianco, quindi porta informazione |
| ~~`Messages` semivuota~~ | — | — | **fatto il 01/08.** La sezione era 6391 di larghezza e leggeva mezza vuota: la riga di vetrina aveva **sette colonne di cui tre col solo titolo** (`Box frame (personalizzabili)`, `Box rack (personalizzabili)`, `Box rack (small-version)`, 1122×36 accanto a una sorella alta 7172). Erano i titoli rimasti indietro dalla **ricategorizzazione** di `box-message/frame`, `Box-Rack`, `box-rack-item`, `box-message/rack/custom` da Feedback → Containment (`ELIMINAZIONI.md` §2). Rimossi: la sezione scende a **2905**. Cercato lo stesso difetto su Containment, Section e Data display: **nessun altro caso**. Il controllo del margine non lo vedeva — misura il bounding box, che qui toccava tutti e quattro i bordi |
| ~~`main-header-DTO` ghost~~ | — | — | non trovato in nessuna page: demolito il 31/07 col rifacimento della famiglia |
| ~~Offcanvas senza auto-layout~~ | — | — | **fatto il 01/08**: le due varianti erano `layoutMode: NONE` con tutto in assoluto. Convertite a VERTICAL, con `side-offcanvas-body` nuovo a portare il rientro 48/24 che due fratelli non possono avere con un padding solo, e gli strati decorativi (sfondo profilo, banda pattern) in `ABSOLUTE`. Zero-shift su 18 nodi |
| `.building-blocks/drilldown/separator` è ancora `layoutMode: NONE` | S | bassa | disegna solo una linea, ma per la direttiva auto-layout va guardato al ciclo Navigation |
| ~~Variante xs della barra carrello~~ | — | — | **voce mal posta, chiusa il 01/08**: non esiste nessuna regola CSS per xs e a 414 il kit fa 41 come a 768. Reso col riflusso del testo, non con una variante. `HEADER-AMBITI.md` §4-bis e §9 |
| ~~Cercare altri set col modo pinnato sul main~~ | — | — | **censito il 01/08** su Action, Navigation, Containment, Data display, Input, Section (**905** componenti; non coperte Feedback, Overlays, Foundations, Pagine di esempio, Backup, sandbox). 342 pin, ma **quasi tutti legittimi**: un variante `breakpoint=lg` pinnato a `lg`, o `Theme=dark` sulla metà `on-dark`, *è* quel modo. Data display e Input: **zero**. Il difetto è il pin su un asse **diverso** dall'asse di varianti — i quattro sotto |
| ~~**`.legacy/accordion-header/search/{child,parent}`** e ~~**`.atom/carousel-servizio/sm-xs`**~~ | — | — | **fatti il 01/08, ed erano tutti inerti** (atto 12). Enumerati **tutti** i legami dei sottoalberi — 7·7·7·7·6·9 — seguendo anche le catene di alias: **nessuno risolve un token che vari fra i modi di `Responsive`**. Un pin che non governa nessun valore variabile non fa niente, quindi toglierlo è a **resa invariata**. Tolto anche un quinto pin che non era nella lista: `.atom/accordion-header/VOL/open/true`, pinnata a `xs` con un nome che non nomina nessun breakpoint. Prova: firma geometrica stivata con `setSharedPluginData` e riletta in call separata — **0 differenze** su 7 nodi (Containment) e su **18 istanze su 18** (Section). `.atom/accordion-header/closed/lg` resta pinnata di proposito: il nome dichiara il breakpoint |
| ~~Censimento pin: sei page non coperte~~ | — | — | **chiuso il 01/08**: censite Feedback (123 comp, 71 pin), Overlays (15/4), Backup (126/99), Foundations · Pagine di esempio · sandbox (0 componenti). Copertura **completa**. Nessun difetto nuovo della forma nota; due classi nuove sotto |
| ~~**Pin a un modo che NON esiste**~~ | — | — | **CHIUSA il 05/08** (atto 61). Censiti **tutti** gli `explicitVariableModes` di **tutte** le page: 837 pin, di cui 42 difettosi. Il pin a un modo inesistente era **uno**, e non stava su Backup ma dentro `abstract/search`: il `container` della variante `breakpoint=lg` puntava al modo `4551:0`, **che non esiste**, scavalcando il pin corretto della variante. Non era inerte — governava **9 variabili**, quindi la variante `lg` risolveva al default della collection, cioè `xs`. Tolto (non riparato: i container di `md` e `xs` non hanno pin affatto, ed è la forma giusta). Ora **794 pin, zero difetti** |
| ~~**Pin a una collection non locale**~~ — **fatto il 01/08: erano 17, non 1** | — | — | `VariableCollectionId:120:8381` si risolve con `getVariableCollectionByIdAsync`: si chiama **`Theme`**, `remote: false`, un solo modo `Value`. È una **collection cancellata che risolve ancora per id** — il deleted-still-bound a livello di *collection* — e ne esiste **una viva con lo stesso nome** (`10858:38`, `light`/`dark`) che quei componenti consumano davvero. Pinnati: **11 su Action** (tutta la famiglia `button/*`, `button-group/*`, `link/default`), **5 su Section** (4 varianti `hero-homepage`, pinnate per giunta al modo `158:1` che nella collection morta **non esiste**, + il ghost `banner md`), **1 su Navigation**. Data display e Input: zero pin. **16 rimossi, 1 lasciato**. Prova: enumerati 246 + 175 + 9 legami, zero risolvono dalla morta; firma geometrica in call separata, **0 differenze**; `hero-homepage` ha conservato il suo pin `Responsive` legittimo. Atto 12 |
| ~~**La `Theme` cancellata è la casa dei morti-ancora-legati**~~ | — | — | **CHIUSA il 05/08** (atto 61) e la diagnosi era **mezza giusta**: la `Theme` cancellata (`VariableCollectionId:120:8381`) risolve ancora per id, ma **non ha più nessun legame di variabile** — censite tutte le page, **461 id distinti, ~71 000 legami, zero cancellati-ma-legati, zero non risolvibili**. Restavano solo **17 pin di modo** (Containment, Navigation, Section), tutti verificati **inerti** — nessuna variabile dei loro sottoalberi risolve in quella collection — e rimossi con una guardia che si rifiuta di scrivere se anche uno solo governa qualcosa |
| Nota (non difetto): `progress-livello-profilo / breakpoint=lg-md-sm` è pinnata a `lg` | S | bassa | il nome contiene `lg`, quindi il pin non lo contraddice — ma quella variante dichiara di valere anche per md e sm, e a quei modi rende comunque i valori di lg. Ciclo Feedback |
| ~~`header/VOL-dispositive-preventivi` (set) pinnato a `lg`~~ | — | — | **decaduta il 01/08**: componente rimosso |
| ~~`header/landing` e `header/privata` pinnati a `lg`~~ | — | — | **decaduta il 01/08**: componenti rimossi |
| ~~Alcuni set legano una collection **non locale** (`VariableCollectionId:120:8381`)~~ | — | — | **CHIUSA il 05/08** (atto 61): è la `Theme` cancellata, e i 17 pin residui sono stati rimossi dopo averli provati inerti |
| Il titolo della barra carrello rientra la seconda riga sotto ~401px (il kit la riporta a filo) | S | bassa | inerente al modello a due nodi TEXT; l'esattezza costa le property `label`/`product`. Scelta documentata in `HEADER-AMBITI.md` §9, da ribaltare solo se il team preferisce il nodo unico |
| ~~Cercare altri usi delle tre variabili cancellate fuori da `header/pubblica`~~ | — | — | **CHIUSA il 05/08** (atto 61): il censimento completo non trova **nessuna** variabile cancellata-ma-legata in tutto il file |
| ~~Skill `figma-code-sync`: la copia a livello utente non sa delle modifiche del repo~~ | — | — | **fatto**: le due copie sono ora identiche, e la sincronizzazione va rifatta a ogni retrospettiva |
| 4 ghost main `card/detailed/default/*` | S | bassa | legato al Parcheggio n. 1 |
| ~~Tema dark dell'header (`.mode-dark`, kit 8430–8579)~~ | — | — | **NON SI FA, chiusa il 05/08** (atto 67) sulla condizione posta dall'utente — «se viene usato nel kit, bisogna farlo» — e la condizione **non si verifica**. Le regole citate sono su **`#content-navbar`** (la navbar secondaria di pagina, non l'header del sito), e **nessuna pagina la rende scura**: zero occorrenze in `pages/` e in `includes-da/`. Verificato sul DOM delle **tre pagine di produzione** che usano `.mode-dark`, con **controllo positivo** (la classe c'è e fa effetto: fondo `#0047BB`, testo bianco): `#content-navbar` non è mai scuro né dentro uno scuro, `<header class="sticky">` nemmeno, e i `.navbar-object` sono **0 su 2** dentro un `.mode-dark`. È una famiglia di regole **senza bersaglio**, come `ctrl-btn-*` e `.lever .icon`: segnalazione al kit, non lavoro Figma |
| Pubblicare i 275 template Code Connect | S | bassa | dipende dal Parcheggio n. 7 |
| `060a-pin-drop-m` e `500a-cap-c` nello sprite senza template | — | — | non è una lacuna: nessuna pagina li rende |
| ~~**61 istanze vive del ghost `single-button/on-light`**~~ | — | — | **fatto il 05/08 (atto 38)**: erano **57** dopo la modale, migrate in tre destinazioni (52 `button/default`, 4 `button/text`, 1 `button/icon`), etichette conservate, **zero istanze vive residue**. Il costo vero era il riflusso: +2px su 57 bottoni hanno fatto uscire la page `Section` dal cancello con sei difetti, due dei quali preesistenti (`Banner campagna` a margine sinistro 120 e 2.458 in basso). Voce originale: | Scoperto il 05/08 (atto 36) misurando il footer della modale: il template lo dava per «libreria esterna», ma è `remote: false, parent: null` — un **ghost locale con 609 istanze, 73 vive**. Le 12 della modale sono migrate; restano **Section 35 `primary/default` + 16 `secondary/default` + 4 `text/default` + 5 `primary/xs` (4 senza label → famiglia icona), Input 1**. Ogni swap porta l'altezza da 50 a 52 e cambia la geometria di una composizione viva: va verificato lì, non in blocco |
| ~~**Altezze della famiglia bottoni**~~ | — | — | **fatto il 05/08 (atto 36)**, e i due indizi erano lo stesso difetto: `button/text/*` xs vestiva **16/24** (la tipografia del link) invece di **14/30**, e non aveva il bordo trasparente che porta i 36. Corrette 36 varianti sui tre set; `default → 52, xs → 36` come il kit. Misure in `scratchpad/kit-misure-bottoni.md` (6.288 misure su 54 pagine) |
| ~~**`.pattern/card/wizard` non è demo: è di produzione**~~ | — | — | **fatto il 05/08 (atto 41)**: assi `variant = default\|basic` × `breakpoint = sm\|xs` (md e lg rimosse: dentro il box non cambia nulla, la soglia 992 tocca solo un margin esterno), fondo bianco, padding 24/16 sul `.panel-wrap`, ombra misurata, e `link/default` al posto del gruppo bottoni. Dettagli: Misurato il 05/08 (atto 39, `scratchpad/kit-misure-residui.md`): l'ancora dichiarata `cards-wizard-01.html` è inclusa da **una sola pagina**, la demo; la copia vera è **inline** in `includes-da/navigation/right-side-offcanvas.html:112,155,198`, inclusa da **~50 pagine di produzione**, e ha `panel-cards-basic` in più (azzera fondo, bordo, ombra e padding). `.panel-cards-wizard` ha **zero regole CSS**: è un'etichetta su una `.panel-cards`. Le forme sono **due** (default/basic), non quattro breakpoint; le soglie vere sono 767/768 (padding 16→24, bordo, ombra) e 991/992 (solo `margin-bottom` 24→32), e a 1200 non cambia niente |
| ~~**`.atom/table/caption`: `caption-bottom` esiste e rende**~~ | — | — | **fatto il 05/08 (atto 40)**: costruiti i due assi ortogonali `placement = top\|bottom` × `tone = default\|light`, quattro varianti, altezze 40·40·57·57 a una riga. La divergenza del template era sbagliata due volte (mancava la property **e** la verifica che la classe esistesse). Dettagli: Misurato il 05/08 (atto 39): 6 regole in `core.min.css`, 8 nodi nel DOM, provato col toggle della classe — le caption si scambiano posizione, padding (16/24 ↔ 8/0), bordi e altezza (57 ↔ 40). Le caption del kit sono **cinque** in **tre** forme, con due discriminanti **ortogonali**: `caption-bottom` e `caption-light` (fondo `#F5F5F7`). `.caption` **non porta nulla** (il selettore è `caption, .caption`). L'unica regola responsive colpisce la sola caption **senza** `caption-bottom`. Serve l'asse in Figma, e va chiusa la divergenza del template |
