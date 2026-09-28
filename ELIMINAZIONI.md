# Censimento inverso Figma→kit — verdetti ed eliminazioni (30-31/07)

## Quarto atto (31/07, notte): pulizia strutturale su direttiva

«Header che non esistono, ombre illustrative, duplicati senza senso (href),
sezioni difformi, componenti fuori categoria — si può fare di meglio.»

1. **Ombra non-kit eliminata** da Offcanvas/Default (il kit separa il
   pannello solo con #overlay); censimento ombre sul resto: pulito.
2. **Ricategorizzazioni**: box-message/frame, Box-Rack, box-rack-item,
   box-message/rack/custom da Feedback → Containment (nuova sezione
   «Boxes», fila alfabetica ricomposta); box-message/head-my-poste
   (banner consulente) da Feedback → Section/Applicative.
3. **button/href SCIOLTO** (Parcheggio 10 eseguito): 124 varianti + 6 di
   .atom/button-href-group eliminate con la sezione vetrina «Href buttons».
   ~86 istanze vive ripuntate sulle famiglie moderne con mappa
   style=link/type=default→text, has-label=false→icon(tertiary),
   active→pressed, md→default; la taglia **lg non esiste nel kit** e non è
   stata portata. Migrate per pagina: Section 27, Feedback 18, Containment
   8, Input 9, PdE 4, Navigation 4, Overlays 2 + interni ghost. Backup
   lasciato orfano per direttiva (576+158 istanze). Il parallelismo href è
   documentato nelle descrizioni delle 7 famiglie (e nei template Code
   Connect).
4. **Tre ghost scoperti e ri-ancorati** durante la migrazione (la mappa dei
   15 cresce): `media-wizard` bis (2781:4610, ora accanto all'ufficiale su
   Section), `banner md` (2672:7326, in Banner campagna), `file-upload` bis
   (2606:5641, in Input/Uploads) — tutti marcati «da consolidare».
5. **Header: famiglia unica ESEGUITA** (registro voce 2 chiusa). Demoliti
   `main-header-DTO` (59 varianti — nome-progetto senza riscontro kit,
   errori interni di set), `header/privata` (lo stato logged-in del
   composito la copre) e `header/privata/xs`. Le 4 istanze vive della
   striscia federata su PdE erano **sovrapposte al pixel** alla row fedbar
   del composito adiacente (y0/h44, entrambe visibili): rimosse senza
   cambiare un pixel di rendering. Sopravvissuti: **`header/pubblica`**
   (LA header: fedbar+navbar per stato, dagli atomi) e
   `header/VOL-dispositive-preventivi` (+xs) per i flussi
   (navbar-content-app-flusso.html). Tutti traslocati con gli atomi
   .atom/top-menu-*/user nella sezione Headers di Navigation. Su Backup
   restano 38 istanze orfane della famiglia demolita (da rifare).
6. **Sezioni normalizzate**: Feedback in fila (Messages · Progress · .tag),
   Input compattata (ghost dentro Uploads), Action ricompattata dopo lo
   scioglimento (Button groups · Buttons · Links).

## Terzo atto (31/07, sera): il caso pop — diagnosi e cura

Segnalazione utente: «la tipografia pop non so dove sia andata a finire».
Diagnosi con sonde in sandbox (default vs modo pop, valori risolti):
1. **Il pop era rotto da prima dei tagli**: NESSUNO stile rispondeva al modo
   pop, e i binding delle variabili dentro gli stili erano inerti (subtitle
   risolveva il 30 congelato invece del 28 della variabile). Gli assi TV
   eliminati erano orfani proprio per questo — ma erano la generazione
   superseded; il guasto vero era a monte.
2. **Cura in tre mosse, tutte verificate con sonda**:
   - refresh dei binding di tutti gli stili (50 stili, 249 legami rifatti);
   - correzione dei default dei gemelli TV extralarge (portavano ancora la
     vecchia base sbagliata 36/44/0.24 — stessa malattia dell'hero-heading)
     e del letter-spacing pop 0.30→0.32;
   - ricablaggio dei pointer Semantic sui gemelli TV per i SOLI ruoli che
     il kit dichiara pop (core.css 14383-14431): h1/extralarge → 48/56/0.32,
     h2/medium → 28/42/0.19, fs-large → 24/36, subtitle → 24/36.
3. **Tavola finale (sonda)**: extralarge 28/42→48/56 ✓, medium 24/36→28/42 ✓,
   body-large 20/28→24/36 ✓, subtitle ✓, offer-value 24→28 ✓; heading/large
   e body/medium correttamente fissi (il kit non li poppa). Sonde lasciate
   in sandbox come tavola di verifica.
4. Della generazione ripristinata al mattino è rimasta solo la coppia
   `component/abstract/advantage/{font-size,line-height}` (16/24→18/26,
   unica non coperta dai gemelli variant/*); area-heading/pricing/panel-card
   ri-rimossi perché duplicati dei twins vivi.

## Secondo giro (31/07): variabili e stili orfani

Censimento d'uso globale su tutte le 13 pagine (nodi + effetti + stili +
grafo alias completo): 568 variabili raggiunte su ~940. Verdetti sugli
orfani con la regola dell'ancora:

**Eliminate 32 variabili + 2 stili** (zero usi E superseded/non-kit):
- Typography Variant (8): i vecchi assi component/{abstract-advantage,
  area-heading, pricing, panel-card-heading} — soppiantati dai ruoli
  Semantic/Responsive del ciclo Section, più raggiunti da nulla.
- Semantic (4): typography/body/paragraph-spacing xs/small/large/xl — il
  kit ha UN solo paragraph spacing (p margin-bottom 8 = medium, vivo).
- Responsive (17): l'intera vecchia generazione card `component/card/*`
  [10728:43-55] duplicata dai token card vivi, + i gemelli Responsive di
  advantage/pricing soppiantati.
- .Primitives (3): typography/weight extralight(200)/light(300)/medium(500)
  — il kit usa solo 400/600/700.
- Stili (2): `component/content-heading/medium` (24/36, vecchia
  generazione pre-asse-breakpoint) e `component/list/list-item` (16/24,
  residuo pre-List/Default).
Guard che ha salvato il giro: il primo ricalcolo dava 21 orfani TV perché
saltava la chiusura alias (gli stili legano i pointer Semantic che aliasano
le TV) — abort atomico, rifatto con chiusura completa → 8 esatti.
Spot-check post-taglio: 0 nuovi deleted-bound su Containment/Foundations.

**Tenuti con motivazione** (orfani d'uso ma non di grammatica):
- `.Personas` 393/399 inutilizzate — tooling di contenuto ancorato al kit
  (Salvatore Fratoni è verbatim in genericform-summary.html); numeri
  segnalati al team per il rifacimento Backup.
- Scale primitive (opacity/spacing/radius/stroke/size ladder) e scala
  griglia col-1..12: gradini di scale kit-ancorate, la completezza è parte
  della grammatica. Nota: size/14-16 (52/56/60) non hanno riscontro
  tipografico nel kit — candidati alla prossima potatura se restano
  inusati.
- `component/abstract/hero-subtitle` (stile): grammatica fresca del 31/07
  in attesa di applicazione.
- Gruppo header slim/menu-icon-bg e simili: dentro la consolidazione
  header (voce 2 del registro).
- `button/text/on-brand`: verificato ancorato — è il trigger menu della
  navbar gialla (icon-round-yellow #FFF47E, core.css 7850); il contesto
  «brand» del kit è la fedbar #EEDC00. Stati identici e collocazione da
  rivedere nella consolidazione bottoni (Parcheggio 10).
- Nota tipografia: component/list-item in pop usa 18 raw invece del
  gradino primitivo (backlog).

---

## Primo giro (30/07): componenti

Regola (direttiva utente): ciò che è sul Figma ma non ha ancoraggio nel kit
si elimina. Verdetto «assente» valido solo dopo ricerca su core.css, CSS app,
vendor, TUTTI i markup (include + pagine) e JS — e, lezione di questo giro,
**anche sulle stringhe di contenuto visibile**, non solo sui nomi di classe.

Recupero: tutti i nodi eliminati sono recuperabili dalla version history di
Figma (eliminazioni del 30/07, sera).

## Eliminati (7 set, tutti verificati senza ancora)

| Set | id | Varianti | Uso al momento dell'eliminazione | Motivo |
|---|---|---|---|---|
| tab/mobile | 4117:43833 | state=close/open | 0 istanze | Il kit non ha tab→dropdown su mobile: ha scroll orizzontale (`.scroll-content-x`) o select (infotabs); `.horizontal-nav-tabs` esiste solo in start-script.js senza CSS né markup |
| tab/alfabeto | 3619:89716 | 4 breakpoint | 0 istanze | Nessun indice A-Z in tutto il kit |
| card/codice-sicurezza | 2760:5000 | 4 breakpoint | 0 istanze | Nessun CVV/codice sicurezza nel kit (la carta SVG mostra solo la scadenza) |
| nav-posteID | 3666:89640 | 2 (md-lg / sm-xs, rapp-legale) | 0 istanze | Le pagine PosteID usano la navbar standard: nessuna nav dedicata |
| header/PosteID | 3740:94828 | pubblica-PosteID / privata / funnel | 0 istanze | Come sopra: nessun header brandizzato PosteID nel kit |
| abstract/profilo-PosteId | 3000:36060 | 4 breakpoint | 8 istanze, solo Backup | Nessuna header profilo PosteID nel kit; Backup è dichiarata da rifare (le istanze restano orfane lì) |
| abstract/logo-PosteID-Prelogin | 4503:3934 | 4 breakpoint | 0 istanze | Solo il logo Postepay ha ancora (`.h-brand-standard`, brand.shtml:62); nessun logo PosteID in header |

**Rettifica `tab/alfabeto` — 03/08/2026.** La motivazione «nessun indice A-Z
nel kit» è falsa: `glossario.shtml` usa realmente `.default-nav-tabs` per un
indice di 25 lettere (`A–J`, `L–Z`). Il censimento fresco conferma però lo stato
operativo del ritiro: il set `3619:89716` e tutti gli 8 consumer sono ghost
`parent:null`, quindi non vanno ri-ancorati. La capability sarà modellata nel
main vivo `tab/tab`; la riga storica sopra resta intatta come traccia della
decisione originale e questa nota ne corregge la ragione.

**Chiusura C-NAV-01 — 03/08/2026.** La capability è stata incorporata nel nuovo
main live `tab/tab` (`11796:1734`) con `align=default|distributed`, quattro
breakpoint e `SLOT Items`. Il vecchio `tab/tab` (`2447:3850`) è ora ghost con i
suoi 18 consumer storici, tutti ghost; `tab/alfabeto` resta ghost con 8. Non è
stato ri-ancorato o cancellato materiale storico, e non esistendo consumer vivi
non sono stati eseguiti swap. Il template Code Connect alfabetico separato è
stato rimosso a favore del main canonico.

Consolidamento eseguito nello stesso giro: **Media/Default
family=wizard/wizard-small** (creati in giornata, 0 istanze) eliminati perché
duplicavano il set responsive `media-wizard` di Section (kit-ancorato,
bg × breakpoint, has-button).

**Audit C-NAV-04 — 03/08/2026.** `tab/mobile` è ancora risolvibile soltanto
come ghost (`parent: null`), con zero istanze intrinseche e zero riferimenti
sulla page Navigation. Non è stato ri-ancorato. Il relativo mapping Code
Connect è stato rimosso perché puntava al node non visibile `4117:43833`; resta
aperto il componente corretto da costruire in futuro: un wrapper della select
nativa `.select-wrapper.select-cyan > select.self-select`, non il menu custom
chiuso/aperto del ghost.

**Consolidamento B-01 — 03/08/2026.** L'unica istanza del doppione ghost
`file-upload` (`8827:39478`) è stata scambiata da `2606:5658` alla variante
canonica `state=uploading` (`3665:27877`). Census: ghost 1→0, main vivo 0→1.
Testo, geometria e binding sono invariati; l'override annidato del label
`Annulla`, perso dal primo swap, è stato ripristinato sul token
`VariableID:10858:40`. Gli screenshot prima/dopo sono byte-identici. La sezione
Uploads della page Input è stata inoltre normalizzata a margine 80; tutte le
cinque sezioni hanno gutter 200, zero overlap e nessun top-level loose.

## Salvati dal secondo controllo (l'agente li dava assenti)

| Set | Verdetto corretto | Prova |
|---|---|---|
| main-header-DTO (59 varianti) | ANCORATO | È l'header gialla del kit (fedbar/navbar) sotto nome-progetto: ambiti pubblica/prodotto/privata/VOL/XOL/dispositive = i navbar-content-*.html. Da **consolidare** con header/pubblica, header/privata, header/VOL (v. registro sotto) |
| box-message/head-my-poste | ANCORATO | «Il tuo consulente finanziario» + «Contatta» verbatim in `pages/posteit-area/private/myposte/index.shtml:70-77` |
| .atoms/carousel-b (+item) | ANCORATO-VENDOR | Non è un carosello: è la barra indicatori slick (trattini + pillola attiva, stati completion) di hero/campaign. Nome infelice, da rinominare |

## Correzioni di classificazione emerse

- **stepper**: la resa di funnel-stepper è tutta in CORE (`.progress-multiple`
  ecc.); la classe `.stepper` non ha CSS da nessuna parte (nemmeno myp.css —
  la vecchia nota «app» era sbagliata). Il set Figma `stepper` è ancorato.
- **file-upload**: ancorato — il kit lo chiama `.dragging-upload` /
  `.input-upload` (core.css 6610-6668, genericform.html 577+).
- **progress-bar/blu-stimato e blu-reale-extra**: ancorati
  (`.progress-multiple`/`.progress-bar-extra`, genericform-bar.html:
  «Consumo stimato/reale/extra»).
- **popover-link**: ancorato (popover su `<a role="button">`,
  pills-light-popover.html:43).

## Registro consolidamenti (kit-ancorati ma doppi — prossimo giro)

1. ~~Tre sistemi di liste~~ **RISOLTA il 31/07 senza ripuntamenti — la
   premessa era sbagliata** (seconda vittoria della regola dell'ancora):
   ispezionati, i tre «sistemi» sono tre widget kit **distinti**:
   `List/Default` = liste testuali `.list-*`; `.atom/list/content-item` +
   `list/content` = voce del **menu-navigazione offcansvas** (core.css
   12374-12429, bullet + #F2F8FF = `.menu-item-active`); `list` (Section) =
   **righe servizio/prezzo dell'hero scheda-prodotto** (pagine
   scheda-concept elenco/tabella, righe stilizzate non-`<table>`).
   Nessuna eliminazione: ancore vere documentate nelle descrizioni dei set;
   resta solo il **rename coordinato** (→ `.atom/menu-navigazione/item`,
   `hero/scheda-prodotto/riga`) nella voce naming (n. 7). Nota gemelli:
   content-item e `.atom/tab/vertical-item` si assomigliano molto ma
   modellano due widget kit diversi (menu-navigazione vs vertical-nav-tabs)
   — entrambi legittimi, cross-reference in descrizione.
2. **Headers**: `main-header-DTO` (59 varianti) si sovrappone a
   `header/pubblica` (Section), `header/privata`, `header/VOL-dispositive-
   preventivi` e agli xs singoli. Una sola famiglia header, poi sciogliere.
3. ~~Progress circolare doppio~~ **RISOLTA il 31/07 senza interventi**: non è
   un doppione ma atomo/molecola — `progress-profile-level` istanzia già
   `progress-bar-circle` al suo interno; stessa ancora kit
   (`.circle-progress`, navbar-content-default-logged.html:57). Relazione
   documentata nelle descrizioni.
4. ~~Level-range doppio~~ **RISOLTA il 31/07**: l'unica istanza di
   `list/level/4/3` (singleton rotto, largo 8088px) ripuntata via
   swapComponent su `.building-blocks/level-range`; singleton **eliminato**
   (id 609:5448). Fatto API registrato in skill: il contenuto dello slot
   nelle istanze è read-only via Plugin API (remove e setProperties sui
   figli falliscono con id not-found) — personalizzazioni slot solo a mano.
5. **`.legacy/accordion-header/search`** (child 203 istanze quasi tutte
   Backup): ancora generica accordion, il prefisso .legacy dice già la
   direzione — sciogliere su Accordion/Default al rifacimento di Backup.
6. **Bottoni on-white/on-light/on-dark/on-brand**: il kit conosce solo
   `.mode-dark` come contesto; le famiglie on-* sono costrutti Figma → dentro
   la consolidazione bottoni già approvata in direzione (Parcheggio n. 10).
   `button/text/on-white` ha 79 istanze vive su Containment: ripuntare, non
   cancellare.
7. **Naming**: `.atoms/carousel-b` → è la dot-bar slick; `head-pill` = header
   `.main-pills`; da rinominare in coordinamento coi template Code Connect.

## Quinto atto (31/07): header identici al kit, provati col renderer

Ground truth nuova: **renderer Chromium locale** (inliner SSI + http.server +
headless screenshot) su home.shtml, myposte/index.shtml, login.shtml a
375/768/992/1280 — le foto sono in scratchpad e i numeri misurati al pixel
(fedbar 44 #F2F8FF; navbar #EEDC00 alta 52 a xs e 64 da sm — il modello a
modi aveva ragione e la lettura a occhio torto).

`header/pubblica` era già governato dal modo Breakpoint di Responsive
(show-collapsed/extended-nav, container-height 52/64, logo-height 20/25…).
Correzioni per renderlo identico alle foto:
- `show-label-help` md true→false (Assistenza è icon-only anche a 992,
  label solo lg);
- cerchio Menu **bianco** da sm (le due variabili menu-icon-bg dicevano
  #FFF47E, che è solo della lente) e fill finalmente LEGATO alla variabile
  (prima era statico: a xs il cerchio non spariva);
- nuove `component/header/top/show-actions` (destra fedbar nascosta a xs) e
  `component/header/main/show-search` (lente assente a xs), legate;
- allineamento xs: SPACE_BETWEEN con un solo figlio visibile centra (fatto
  Figma) → container MIN + layoutGrow su collapsed/extended.
**Verifica: sonde istanziate ai 4 modi (414/768/1024/1334) fotografate e
confrontate con le foto kit — identiche.**

Scoperta dal renderer: l'header dell'area privata del kit (myposte) è una
**barra gialla singola** (← Vai a Poste.it · logo · Assistenza · campanella
con badge · avatar+nome) — non fedbar+navbar: `header/privata` va rifatta
così (riusando .atom/user, .atom/top-menu-action, badge). In corso.

Aggiornamento quinto atto — **header/privata RIFATTA e provata**: barra
gialla singola come da renderer (navbar-content-default-logged.html), con
riuso pieno: `.atom/top-menu-action` (Assistenza, label pilotata da
show-label-help F/F/F/T), `dettaglio/notifications_unread` (campanella con
badge, importata dalla library icone), `.atom/user position=main`
(avatar+nome, max-width kit 114/160), freccia 001a-arrow-back + «Vai a
Poste.it» legato alla nuova `component/header/main/show-back` (xs: assente,
logo a sinistra — foto 375). Altezza legata a container-height (52/64),
logo a logo-height (20/25). Sonde xs e lg verificate contro le foto kit.
header/VOL già conforme (variabili slim corrette in questo giro).

Secondo passaggio header (confronto a scala 1, su segnalazione «vedo ancora
parecchie differenze»): kit ri-renderizzato alle larghezze esatte delle
sonde e ritagliato all'header. Differenze vere trovate e chiuse:
- campanella: il kit ha 082a-notifications + badge rosso #BA1B1B bordato
  del giallo di fondo (.icon-alert) — creato
  `.building-blocks/header/notifications-alert` (il notifications_unread
  remoto aveva solo un puntino);
- avatar: l'ellisse `progress` dell'atomo .atom/user esisteva ma era spenta
  → accesa in tutte e 4 le varianti (arc 75%, stroke 3 su token enabled),
  monogramma sul token enabled;
- scoperto overflow nella demo kit: a 375-414 le icone destra della fedbar
  sbordano dal viewport (a 414 se ne vede metà) — la scelta show-actions
  xs=false è la resa pulita di quel difetto, documentata.
Restano rifiniture da pixel-diff (margini container ±10, gap chevron,
micro-dimensioni cerchi): prossimo giro col metodo ora rodato.

## Sesto atto (31/07): quel che vedeva l'utente e io no

Screenshot dell'utente alla mano (canvas reale, sezione Headers): tre cose
sbagliate che le sonde in sandbox non potevano mostrare, perché il canvas
non era mai stato auditato direttamente. Lezione incorporata: **il criterio
di chiusura è lo screenshot della board vera, non della sonda**.

1. **`state=scrolled` di header/pubblica era spazzatura** («Lorem Ipsum
   dolet» + bottone blu squadrato ex `+ Link href`): variante mai aperta nei
   giri precedenti. Verità kit trovata in core.css 8391-8412 + utilita.js
   910-945: lo sticky è un puro `translateY` — a scroll-su mid-page resta
   `sticky-mid` = translateY(-44px), cioè **sparisce la fedbar e resta la
   sola navbar**; nessun design alternativo. Ricostruita così: contenuto
   svuotato e navbar clonata da state=default (binding e istanze al seguito).
2. **Presentazione canvas a xs**: i main rendono al modo default della
   collection (xs = hamburger nudo, niente lente né azioni). Messo **modo
   esplicito lg** su header/pubblica, privata e VOL; le righe interne
   risolvono la larghezza a 1200 → varianti passate a hug (counterAxis AUTO
   sui set verticali; su privata, orizzontale, l'asse giusto è primary — un
   primo tentativo sbagliato le aveva schiacciato l'altezza, ripristinata
   64 con height ri-legata a container-height). Frame dei set ridimensionati.
   Nel farlo è saltata fuori la vera causa dell'«Assistenza/lente
   invisibili»: a 767 di larghezza fissa il contenuto lg sbordava dai bounds
   di export. Ora le board mostrano il kit a lg, identiche alle foto.
3. **Campanella randagia**: `.building-blocks/header/notifications-alert`
   era parcheggiata fuori layout; ora sta nella riga atomi della sezione.
   Sistemati anche i due atomi accordion-header (usati solo dai template
   VOL) che giacevano a y≈4200 dentro Headers: spostati nel Tier — Atoms di
   Containment, con rinomina `atoms/…` → `.atom/accordion-header/closed/lg`.
   Monogramma avatar allineato al kit (P di Pierferdinando, era A).

Sezione Headers ricomposta (3239×660): riga 1 pubblica (default+scrolled) ·
VOL · VOL-xs; riga 2 privata; riga 3 atomi + campanella. Screenshot di
verifica a scala 1 della sezione intera e dei singoli set, confrontati con
kit_pub_1334/kit_priv_1334/login_1280: corrispondono.

## Settimo atto (31/07): il CTA post-scroll esisteva, e le micrometrie dal DOM

Richiamo dell'utente («nel kit c'è anche un esempio di cta nell'header dopo
lo scroll; il bollino è diverso; il button menu è diverso; i padding sono
diversi») — tutto fondato. Metodo cambiato: **misure dal DOM renderizzato**
(Playwright + getComputedStyle/getBoundingClientRect sulle pagine demo
vere), non più letture del CSS a occhio.

1. **La barra CTA post-scroll**: quello che avevo liquidato come spazzatura
   («Lorem Ipsum dolet + Link href») era la modellazione mal fatta di
   `header-content-extra.html` — nelle pagine scheda/landing l'header ha una
   `sticky-wrap` fissa col solo `#content-header-extra` (titolo prodotto +
   btn-xs primary) che entra dopo `header+500px` di scroll (utilita.js
   916-931). Ricreata come terza variante `state=scrolled-cta` di
   header/pubblica: titolo 16/24 semibold + istanza di
   `button/default/on-light Size=xs Type=primary` (14px, lh30, pad 2/20,
   #0047BB — coincide col btn-xs misurato) senza icona. Misure kit: barra
   h64 lg / h52 xs.
2. **Button Menu**: il markup vero (`navbar-content-default.html`) dice
   `icon-round-yellow icon-round-xs-trasparente` → cerchio **#FFF47E** da
   sm, trasparente a xs. Il «bianco da sm» del quinto atto veniva da una
   pagina demo sbagliata: le due `menu-icon-bg` ora puntano a
   `yellow/95` (sm+) e `transparent` (xs). Anche la lente è #FFF47E ✓.
3. **Bollino utente**: il kit (`navbar-content-default-logged.html`) è
   `icon-round-white icon-circle-progress`: disco **bianco** 32, «P»
   **#1A1C1E** 16/32 semibold (non blu), anello conic blu/33 0→270° in
   senso orario + traccia **#DAC900** (contesto navbar; #E2E2E6 altrove),
   spessore 4 inside — misurato campionando gli angoli dell'anello nel
   render 4x. Sistemato l'atomo .atom/user in tutte e 4 le varianti: tolto
   uno stroke nero non-kit dal disco, monogramma da blu a black/10,
   creato il primitivo mancante `color/yellow/80` (#DAC900) per la traccia.
   Trappola Figma scoperta: le ellissi ABSOLUTE dentro l'auto-layout
   dichiaravano x/y=0 ma **renderizzavano 32px più in alto**
   (absoluteRenderBounds ≠ proprietà); corrette col delta dai bounds reali.
   Badge campanella: il kit è `background red` (#FF0000) 0.6rem bordo 1px
   #EEDC00, right2/top6 — corretto (era #BA1B1B/10px/bordo2).
4. **Padding**: il modello kit è container pad 12 + wrap margin −6 + bottone
   pad 6 → primo cerchio a **12px dal container**. In Figma erano 12+8=20.
   Ora: container 6 + atomo 6 (main-menu-item pad/gap 6, .atom/user pad 6
   gap 12, privata root pad 24 nel frame 1200). Verificato contro il kit
   renderizzato **a viewport 1200** (stessa larghezza delle board).

Restano nel registro pixel-diff: logo 185 vs 194 di larghezza (asset brand
con proporzioni diverse), lente a −12 dal bordo destro dove il kit sta a
−16 (4px di origine ignota nel bottone search), larghezza CTA 164 vs 155
(padding interni della famiglia bottoni condivisa).

## Ottavo atto (31/07): il gemello inerte, e i tre pixel-diff chiusi

Ripresa del lavoro sulle aperture. Resoconto completo, con tutte le misure
dal DOM e i numeri delle verifiche, in **`HEADER-AMBITI.md`**.

### Eliminazione

**`component/header/slim/menu-icon-bg`** (`VariableID:2993:2045`) cancellata.
Prove raccolte prima, e **ricontate dallo script che cancella** invece di
fidarsi del censimento:

- **0 alias entranti** — scansione di tutte le 928 variabili locali, ogni modo;
- **0 binding su style** — il file non ha stili paint locali (0 in assoluto);
- **0 binding su nodi** su **tutte e 16 le pagine** (fan-out una call per
  pagina, camminata di `boundVariables`);
- valori per modo **identici** al gemello vivo, alias per alias
  (`color/transparent/full/0` a xs, `color/yellow/95` a sm/md/lg).

Il gemello vivo è `component/header/menu-icon/bg` (`11025:40`), con **64
binding** — tutti sul frame `menu-icon` di `.atom/main-menu-item`, sparsi su
Navigation (3), Pagine di esempio (9), Backup (48) e sandbox (4). Le due
avevano descrizione **testualmente identica**, entrambe datate «corretto il
31/07»: la correzione di valore era stata applicata due volte, su due
variabili, invece che su una. Esito: **928 → 927** variabili, una sola
`menu-icon` residua.

Registrata anche una **descrizione che contraddiceva il proprio valore**:
entrambe dicevano «cerchio BIANCO da sm in su» mentre il valore risolve
`#FFF47E`. È il difetto che il piano chiama «un campionario con numeri scritti
a mano è una bugia che aspetta di succedere», qui su una `$description`.
Riscritte con i fatti misurati.

### Un componente che NON è stato creato, e vale come un'eliminazione

L'apertura diceva «4 ambiti header da modellare». Il censimento degli include
ne ha tolti due:

- **iniziative**: `navbar-content-iniziative.html` è **byte-identico** a
  `navbar-content-landing.html` (stesso md5) e **nessun file del kit lo
  include** — `iniziative/premium/premium.shtml` include *landing*. Un solo
  componente copre i due ambiti; il file duplicato va tolto dal kit.
- **app/registrazione**: `navbar-content-app.html` differisce da
  `navbar-content-app-flusso.html` — già modellato come
  `header/VOL-dispositive-preventivi` — in **3 righe**, di cui **una sola
  visiva**: «Chiudi» compare da sm nel flusso VOL e da md nelle form-generic.
  Alle larghezze a cui le board rendono sono **identici al pixel**: un secondo
  set sarebbe un asse inerte, lo stesso difetto già corretto su
  `button-group/default` e la stessa duplicazione appena sciolta con
  `button/href`.

È la regola dell'ancora applicata al contrario: **non inventare in Figma una
distinzione che il kit non fa.**

### Creato

**`header/landing`** (`11455:298`), ambiti landing e iniziative: la sola navbar
gialla Menu + logo + lente, dagli atomi esistenti. Chiusura a scala 1 contro
`landing.shtml` a viewport 1200: cerchi **identici al pixel** (30–61 e
1134–1165 in entrambe le immagini), label «Menu» a x30–110 contro 30–112,
stessa y.

Trappola incontrata e da ricordare: **il modo esplicito sta sul SET, non sulle
varianti.** Un componente clonato fuori dal set perde il modo e rende al
default della collection — che in questo file è **`xs`**, non `lg`. È la
variante mascherata del guasto del quinto atto.

### I tre pixel-diff, chiusi

- **Logo 185 vs 194**: il kit dichiara `width:194px` su `.navbar-brand`
  (`core.css:8495-8500`), che coincide con la dimensione intrinseca del PNG
  (194×25); a xs diventa 150×19.33. Il marchio Figma ha un rapporto d'aspetto
  diverso (7.40 contro 7.76), quindi allargarlo lo stirerebbe: creato
  `Responsive:component/header/logo/width` (150/194/194/194) e inseriti **5 box
  `navbar-brand`** con il logo centrato dentro, come fa il kit. Verifica: box
  194, render 194, centro a **582** su container 1164 — la metà esatta.
- **Lente −12 vs −16**: i 4px mancanti sono il **nodo di testo bianco** fra i
  due span dentro l'`<a class="navbar-object">`, che rende `display:block`
  perché la regola Bootstrap `.nav > li > a` batte `.navbar-object{display:flex}`.
  Il bottone Menu a sinistra è un `<button>`, che quel selettore non prende:
  resta flex, niente spazio, cerchio a 12. **L'asimmetria è del kit.** Creato
  `Component:header/search/padding-right` = 10 con la catena scritta nella
  descrizione, così nessuno la «aggiusta» a 6.
- **CTA 164 vs 155**: non è un difetto dell'header. Il testo è giusto (114
  contro 113.53); gli 8px sono un **secondo strato di padding** nel `wrap`
  interno della famiglia bottoni, che vale per ogni bottone. In backlog, alta.

### Bug trovato passando

`component/header/slim/show-label-help` valeva **`md: false`**: la label
«Assistenza» spariva a md, dove il kit la mostra (lo span porta
`sr-xs-only sr-sm-only`, quindi è nascosto a xs **e** sm e compare da md).
Corretta a false·false·**true**·true, e descritta col riscontro.

### Coda dell'ottavo atto: la barra carrello costruita

Sbloccato il classificatore, chiuso anche il quarto ambito. **`header/cart-bar`**
(set `11465:333`, asse `state=closed|open`, property `label` e `product`, modo
lg esplicito sul set).

Fondamenta prima del componente: 4 token `Component:cart/*` (raggio 10,
padding-x 14, heading padding-y 6, line-height 20 — tutti letterali perché la
scala semantica non ha quei gradini, e tutti con la misura nella descrizione) e
2 stili `component/cart/title{,-strong}` con **5 binding ciascuno**. Tutto il
resto lega token esistenti.

Verificato valore per valore: pannello **1140 a 30** dal bordo, raggio
**0/0/10/10**, padding pannello **0/14/0/14**, padding toggle **4/24/4/0**,
glifo `+` 30 / `−` 40 in `layoutPositioning: ABSOLUTE` con vincoli MAX/MIN come
il `::after` del kit, riga prezzi estesa fino a **651** in entrambi.

Due rese del kit riprodotte **di proposito**: le voci prezzo che vanno in riga e
si toccano (`ul.cart-prices` è flex senza direzione — probabile refuso del kit,
segnalato) e il glifo assoluto invece che in flusso.

**Trappola nuova, incontrata due volte:** un TEXT che hugga **tronca lo spazio
finale**. Nel kit lo spazio fra «Stai acquistando:» e il `<strong>` — e fra voce
e prezzo — sta dentro la stringa; in Figma sparisce. Rimesso come `itemSpacing`
di 4 legato a `spacing/gap/xs`: 4px è la larghezza dello spazio a Inter 16.
Il sintomo è una parola attaccata alla successiva, e si vede solo a schermo:
nessun censimento numerico lo rileva.

## Nono atto (31/07): il padding di troppo dei bottoni xs

Il CTA dell'header a 164 contro i 155.53 del kit era il sintomo; la causa stava
nella famiglia bottoni. **La prima diagnosi era sbagliata**, e il censimento
l'ha corretta prima che diventasse un danno.

Sembrava che ogni bottone Figma avesse uno strato di padding in piu'. Sommando
i **due** wrap:

| taglia | Figma outer + inner | totale | kit |
|---|---|---|---|
| `default` | 16+16 + 8+8 | **48** | `.btn{padding:2px 24px}` = 48 ✔ |
| `xs` | 20+20 + 4+4 | **48** | `.btn-xs{padding:2px 20px}` = **40** ⛔ |

Su `default` i 48px erano gia' giusti, solo distribuiti fra i due contenitori.
Il difetto era **solo su `Size=xs`**: un fix «rimuovi il padding interno
ovunque» avrebbe rotto la taglia default. E' il motivo per cui il giudizio resta
al loop principale e l'agente porta numeri, non conclusioni.

**Il contratto del kit, misurato su 74 bottoni renderizzati** in quattro pagine
di produzione (myposte, cerca-spedizioni, posteid, form-01): per ogni bottone
**senza icona** la larghezza e' esattamente `2×padding + 2×bordo + testo`, con
**delta 0.00** su tutte le taglie. Con l'icona si aggiungono `icona 24 + gap 4`
— caso decisivo: `pad 24 · bordo 1 · icona 24 · gap 4 · testo 170.5` = **248.5**
esatti. Nessun secondo strato di padding esiste nel kit.

Eseguito: `paddingLeft`/`paddingRight` del wrap interno legati a
`Semantic:spacing/gap/none` su **24 varianti** — le 8 `Size=xs` di
`button/default/on-light`, le 8 di `on-dark`, le 4+4 di
`.atom/button-group/chip/{single,multiple}` (stesso contratto: `.switch .lever`
= `0.125rem 1.25rem`). Il `gap` di 4 fra icona e testo **resta**: e' l'
`itemSpacing`, ed e' quello giusto.

Esito, con `Size=default` tenuta come controllo:

| | prima | dopo | kit |
|---|---|---|---|
| `button/default/*` xs | 124 | **116** | 40+2+24+4+testo |
| `button/default/*` default (controllo) | 130 | **130** | 48+2+… ✔ |
| chip | 110 | **102** | idem xs |
| CTA dell'header | 164 | **156** | **155.53** → resta 0.47, il testo |

Peso del cambio, censito prima: 388 istanze di `button/default/on-light`, 5 di
`on-dark`, 35+5 delle chip. Le istanze seguono i main, quindi si sono corrette
da sole; il ridisegno delle larghezze e' l'esito voluto, non un danno.

**Controllo del rischio, fatto dopo.** Un'istanza che si restringe dentro un
genitore NON auto-layout non riflowa e lascia un buco. Censite le istanze dei 24
main corretti sulle tre pagine di composizione vive: **27 in tutto — Containment
5, Section 18, Pagine di esempio 4 — e tutte e 27 con genitore auto-layout.**
Zero da sistemare. Il numero e' molto piu' basso dei 388 temuti perche' la
stragrande maggioranza delle istanze e' `Size=default`, che non e' stata
toccata. Backup escluso per direttiva.

Non toccata la famiglia `button/text/*`: li' il padding e' distribuito in modo
diverso fra i tre `on-*` e l'asse `Margin` cambia le carte. Serve prima il
contratto kit dei bottoni testuali. In backlog.

### Coda del nono atto: i bottoni testuali, e un asse che era inerte

Il backlog diceva «serve prima misurare il contratto kit dei bottoni testuali».
Misurato, e ha spiegato un asse Figma che sembrava inventato:

```
.btn-xs.btn-default:not(.btn-cta)        { padding: 2px 0px; border-radius: 0.625rem }  core.css:9967
.btn + .btn-xs.btn-default:not(.btn-cta) { padding: 2px 4px }                           core.css:9974
```

**L'asse `Margin` di Figma modella il selettore fratello adiacente**: `none` e'
il bottone isolato (padding 0), `default` e' quello che ne segue un altro
(4+4 = 8). Non era da correggere: era gia' giusto, e nessuno l'aveva scritto.

Tre difetti veri, corretti:

1. **Raggio 0 dove il kit dice 10** (`0.625rem`), su **36 varianti xs** dei tre
   set. Si vede in hover, dove `.btn-default:hover` accende un bordo `#0047bb`
   (`core.css:10220-10226`): senza raggio il bordo renderebbe uno spigolo vivo.
   Creato `Component:button/text/radius-xs` = 10 (la scala semantica ha 8 e 16).
2. **`on-light` non azzerava il padding con `Margin=none`** (8 invece di 0), a
   differenza delle due gemelle: 8 varianti rilegate a `spacing/gap/none`.
3. **Il wrap esterno di `on-light` era `FIXED`**, non `HUG`. Congelava la
   larghezza a 82: dopo il fix del padding la variante restava a 84 invece di
   scendere a 76, e l'asse `Margin` risultava **inerte** (76 contro 84 sulle
   gemelle, 84 contro 84 qui). Portato a `HUG` su 12 varianti.

Verifica finale sui tre set, tutte le taglie e i valori di `Margin`:
**0 difformi** su padding, raggio e larghezza.

**Trovata che i numeri non davano, e lo screenshot si', registrata in backlog:**
in hover la taglia `default` accende il bordo `#0047bb` senza underline
(= `.btn-default:hover`), la `xs` fa underline `#4270e4` con bordo bianco
(= `a:hover`/`.btn-link`). Sono **due classi del kit dentro un set solo**,
divise dall'asse `Size`. Il kit le ha davvero entrambe — `btn btn-default
btn-link btn-xs` compare 23 volte ed e' il bottone testuale piu' diffuso — ma
allora la xs dovrebbe portarne anche la tipografia: il kit la rende 16/24 peso
600 senza bordo, Figma 14/30 con bordo 1px. E' modellazione, non resa: va al
team.

## Decimo atto (31/07): «comanda il kit» sui bottoni testuali

Direttiva dell'utente sulla questione che avevo mandato al team: **comanda il
kit**. Applicata.

La domanda era se l'asse `Size` di `button/text` potesse portare due classi
diverse del kit. La risposta e' si', perche' **e' il kit ad averle entrambe**:
`btn btn-default btn-link btn-xs` compare **23 volte** ed e' il bottone testuale
piu' diffuso; la stessa cosa senza `btn-link` compare 3 volte. Il problema non
era la convivenza: era che la `xs` **non corrispondeva a nessuna delle due**.

Era un ibrido: tipografia e bordo di `.btn-default` (14/30, bordo 1px) con
l'hover di `.btn-link` (underline #4270e4). Allineata a `.btn-link.btn-xs`, che
il DOM rende **16/24 peso 600, bordo 0** — identico a 375 e a 1200, nessuna
regola responsive.

Eseguito:
- **36 label ripuntate** su `component/link/md` (enabled, disabled) e
  `component/link/md-hover` (hover, pressed). I due stili **esistevano gia'** coi
  valori esatti — 16/24 Semi Bold, il secondo con l'underline — quindi nessuno
  stile nuovo. Non toccato `component/button/label/xs` (14/30): ha **54
  consumatori**, e per le chip e per `button/default` xs quei 14/30 sono giusti
  (`.btn-xs` e `.switch` del kit).
- **36 bordi bianchi rimossi.** Erano `#ffffff` 1px *visibili*: su fondo bianco
  passavano inosservati, su `button/text/on-dark` disegnavano un rettangolo
  bianco attorno a ogni bottone. Il kit dice `border: 0px`.
- **4 wrap ancora `FIXED` portati a `HUG`** su `on-white` `Margin=default`:
  stesso difetto gia' trovato su `on-light`, ma invisibile finche' il testo era
  a 14 — con il testo a 16 la larghezza congelata e' venuta fuori (82 invece di
  88). Un valore congelato mente solo quando qualcosa attorno cambia.

Verifica finale: **0 difformi** su 24 varianti campione — 16/24, bordo 0,
decorazione giusta per stato, raggio 10. Larghezze **80** con `Margin=none` e
**88** con `Margin=default`, esattamente `icona 24 + gap 4 + label 52 [+ 8]`.
Controllo: la taglia `default` resta **130** su tutti e tre i set.

**Correzione a quanto scritto nel nono atto:** avevo motivato il raggio 10
dicendo che «si vede in hover, dove `.btn-default:hover` accende il bordo». Vero
per l'incarnazione senza `.btn-link`, non per quella che modelliamo, che il
bordo non ce l'ha. Il raggio resta perche' `core.css:9967` lo dichiara per
`.btn-xs.btn-default` a prescindere, ma nella famiglia com'e' modellata oggi non
e' visibile.

## Undicesimo atto (01/08): il bordo delle card, e i token risuscitati senza riscontro

Ciclo Containment, primo passo: **verifica contro il codice** dei token
`component/card/*`. Misura del kit affidata a un agente (report in
`scratchpad/kit-card-misure.md`): 14 pagine di produzione + 1 demo dichiarata,
Playwright su **8 larghezze — due per breakpoint**, font Inter verificato
servito, 8 card rivelate da antenati `display:none`, e una **verifica
indipendente del padding** con marcatori geometrici che non passa da
`getComputedStyle` (872 confronti, 820 identici; i 52 scarti sono tutti e solo
sul bottom, e sono margin-collapse o `min-height`).

### Il difetto: un token risuscitato che duplicava in letterale un impianto vivo, sbagliando

`Responsive:component/card/default/border-color` era **letterale per modo**:
`#E2E2E6` a xs, **`#F0F0F3`** da sm. Il kit dice:

- `.panel-cards { border: 1px solid #F3F3F3 }` (core.css, regola base);
- `@media (max-width:767px){ .panel-cards:not(.panel-cards-basic){ border: 1px solid #e2e2e6 } }`.

Quindi da sm il valore era sbagliato di un gradino della rampa — `neutral/95`
invece di `neutral/96`. E non era solo un valore sbagliato: l'impianto vivo
**esprime già la stessa cosa, correttamente e per alias**,
`Responsive:semantic/elevation/responsive/border-color` → `elevation/flat`
(#E2E2E6) a xs, `elevation/raised` (#F3F3F3) da sm.

Il token portava in descrizione la sua provenienza: *«recuperata il 31/07 coi
valori originali»*. È esattamente il caso su cui la skill mette in guardia — e
la direttiva del 01/08 lo dice in una riga: **non riesumare token cancellati
sporchi, ricablare sull'impianto vivo.**

### Censimento: 17 pagine su 17, 83.477 nodi

| token | Containment | Section | Pagine es. | Backup | resto |
|---|---|---|---|---|---|
| `component/card/default/border-color` | 0 | 0 | 0 | **3 nodi** | 0 |
| `semantic/elevation/responsive/border-color` | 67 nodi | 0 | 8 | 188 | 0 |

Nessun consumatore su **nessuna pagina viva**. I tre soli nodi sono frame
`Accordion example` dentro `template-Form - VOL -1.10` (lg/md/sm) su Backup —
**non sono nemmeno card**.

### La cura, e perché non è stata un ricablaggio meccanico

Bersaglio scelto **per ruolo, non per valore**: il kit dice
`.panel-tile { border-color: #E2E2E6 !important }`, **costante, senza nessuna
regola di breakpoint**. Per un accordion il bordo responsive della card sarebbe
stato sbagliato quanto il token di partenza. Ricablati su
`Semantic:color/display/border/default` (#E2E2E6 costante): il legame era
sbagliato **due volte**, nel valore a sm+ e nel portatore.

Verificato in call separata, sui **tre portatori**: alias entranti 0, style 0,
nodi 0; i tre nodi risolvono `0.8863/0.8863/0.9020` = `#E2E2E6`. Poi cancellata
la variabile, e la cancellazione confermata **sia** su
`getLocalVariablesAsync()` **sia** su `collection.variableIds` — le due domande
non sono la stessa.

### Il filo che ne esce: 6 token recuperati senza riscontro sul kit

Dei 41 token che citano il 31/07 in descrizione, la gran parte porta `[kit]` ed
è misurata. **Sei** dicono invece «recuperata coi valori originali» e basta:
`tech/container/inner-{min,max}-width`, `component/message/panel-padding`,
`component/header/slim/show-label-notify`, `button/default/height-md`,
`component/card/default/stretch-min-width` — più quella appena rimossa, che era
**sbagliata**. Uno su sette controllati non reggeva: la passata di recupero del
31/07 ha rimesso in circolo valori mai confrontati col codice.

### `stretch-min-width`: viva, e senza ancora

`component/card/default/stretch-min-width` (312 xs / 471 da sm) è legata a 4
componenti vivi su Containment. Nel kit **non esiste nessun `min-width` su
`.panel-cards`**, a nessun breakpoint: cercato in core.css (tutte le regole
`width`/`min-width`/`max-width` sui selettori `panel-cards` e `stretch`), in
`myp.css`, nel JS e nel DOM renderizzato alle 8 larghezze. L'unica misura fissa
delle card stretched è `.picture-wrap` a **150px**; le `min-height` che si
leggono dal DOM le scrive **inline l'equalize JS** e cambiano *dentro* lo stesso
breakpoint. Il 312 coincide con `tech/container/inner-min-width` a xs; per il
**471 nessuna origine trovata**.

Non cancellata — è viva, e potrebbe essere una necessità di layout Figma
anziché un fatto del kit. Ma la descrizione **affermava un fatto del kit che non
esiste**, ed è stata riscritta per dire cosa è stato cercato e non trovato: una
descrizione che mente è peggio di nessuna descrizione.

### Il contratto misurato, che cambia la modellazione della famiglia

- **Il padding della card non è un token responsive: è un token per variante,
  che nel solo caso base è anche responsive.** 16/24 vale per **10 combinazioni
  su 32** vive. Le altre 22 divergono per variante: `-basic`/`-wizard` **0** su
  tutti i modi; `-default-icon` **96/104** (112 in `mode-large`) su un lato che
  dipende dal `mode-`; `-bg bg-config-default` bottom **130-160**;
  `-bg bg-config-01` right **180-280**; `-service` **16 fisso a tutti e quattro
  i breakpoint**, cioè contraddice anche la regola responsive di base.
  L'ipotesi registrata in `PIANO.md` è confermata **coi numeri**, e `-service`
  è un caso che il piano non registrava.
- **`gap` non esiste nella famiglia.** Zero contenitori con `gap` diverso da
  `normal`, a nessun breakpoint: gli 8px fra heading e body sono `margin-bottom`
  dei figli. Un `component/card/gap` non avrebbe ancora.
- **Il raggio non cambia mai col breakpoint** (8), ma cambia per variante: **12**
  su `-service`.
- Padding di `.panel-heading`, `.panel-body`, `.panel-footer`: **0 ovunque**,
  unica eccezione `detailed-bg .panel-wrap-right .panel-body` (`padding-left 24`
  da sm).
- Nessuna misura di media condivisa dalla famiglia: 195 · 150×186 · 291/304/298
  · 200 · 64 sono cinque contratti diversi.

### Varianti morte segnalate al kit (non lavoro Figma)

`panel-cards-picture-stretch` esiste **solo in CSS** (il markup vivo usa
`panel-cards-picture` + `mode-*-stretch`); `panel-cards-opacity` sta in CSS e in
`start-script.js` ma in nessun markup; `panel-cards-default-cp` e
`cards-default-icon-00a2.html` sono include che **nessuna pagina include**;
`bg-config-default` nudo esiste solo nella demo `ui-elements-cards`.

## Dodicesimo atto (01/08): i pin del modo, censiti fino in fondo

Il censimento dei pin del 01/08 mattina copriva **sei page su quattordici**
(Action, Navigation, Containment, Data display, Input, Section) e lo dichiarava.
Chiuso il buco: censite anche **Feedback, Overlays, Foundations, Pagine di
esempio, Backup, sandbox**. Copertura ora **completa**.

### Le sei page mancanti: nessun difetto nuovo della forma nota, due classi nuove

| page | componenti | pin | esito |
|---|---|---|---|
| Feedback | 123 | 71 | tutti legittimi: `state=…, breakpoint=xs` pinnato a `xs` *è* quel modo |
| Overlays | 15 | 4 | legittimi (`Modal / breakpoint=X` → X) |
| Foundations | 0 | 0 | nessun componente |
| Pagine di esempio | 0 | 0 | nessun componente |
| sandbox | 0 | 0 | nessun componente |
| Backup | 126 | 99 | quasi tutti legittimi, **3 anomalie** (sotto) |

Conferma della regola già scritta nella skill: **contare i pin sovrastima**. La
stragrande maggioranza è il modo con cui una variante rende come se stessa.

### Classe nuova 1: pin a un modo che non esiste più

Tre varianti su Backup — `Homepage / breakpoint=lg`,
`template-scheda-prodotto-glossario / breakpoint=lg`,
`template-Scheda prodotto - Approfndimento - 1.10 / breakpoint=lg` — sono
pinnate a `Responsive` con modeId **`4551:0`**, che **fra i modi della
collection non c'è**. La collection si risolve, il modo no: è il fratello,
a livello di *modo*, del deleted-still-bound. Nessun picker lo mostra e niente
sullo schermo sembra sbagliato. Su Backup, quindi si ritira con la page — ma la
forma va cercata altrove.

### Classe nuova 2: pin a una collection non locale

`.atom/list/content-item` (Navigation, `590:5096`) è un COMPONENT_SET con assi
`icon-variant · label · state` pinnato a
`VariableCollectionId:120:8381`, modo `120:0` — **collection non risolta** da
`getLocalVariableCollectionsAsync`. È il difetto canonico (pin su un asse che
non è l'asse di varianti) **e** punta a qualcosa che da qui non si legge. Dà un
locus preciso alla voce di backlog «alcuni set legano una collection non locale»:
non è un legame, è un **pin**.

### I difetti noti: erano tutti inerti, ed è stato dimostrato

`.legacy/accordion-header/search/child` (varianti `state=closed|open` pinnate a
**lg**), `/parent` (`state=close|open` pinnate a **sm** — e i due discordavano),
`.atom/accordion-header/VOL/open/true` (pinnata a **xs**, nome senza
breakpoint, **non era nella lista dei quattro**) e
`.atom/carousel-serviceso/sm-xs` (pinnata a **lg** mentre il nome dice `sm-xs`).

Il backlog diceva «336 istanze vive: verificare prima di spinnare». Verificato,
e la risposta è netta: **enumerati tutti i legami dei sei sottoalberi — 7·7·7·7·6·9 —
nessuno risolve un token che vari fra i modi di `Responsive`**, seguendo anche
le catene di alias. Un pin che non governa nessun valore variabile non fa
niente: toglierlo è un'operazione a **resa invariata**, e non un cambio di resa
da giustificare.

Prova, non impressione: firma geometrica presa **prima**, stivata sul nodo con
`setSharedPluginData` (così la verifica non passa da numeri ricopiati a mano),
riletta **in una call separata** dopo la scrittura.

- Containment, 7 nodi (4 varianti legacy + l'atomo VOL + i 2 set contenitori):
  **0 differenze** su larghezza, altezza, bounding box e box di ogni figlio.
- Section, `.atom/carousel-serviceso/sm-xs`: main **identico** e **18 istanze su
  18** identiche.

`.atom/accordion-header/closed/lg` resta pinnata a `lg` **di proposito**: il nome
dichiara il breakpoint, quindi il pin è il modo in cui rende come se stessa.

**Limite dichiarato**: la prova geometrica copre i main su Containment e le 18
istanze su Section. Le istanze dei due `.legacy/` sulle altre page non sono state
misurate una per una — l'argomento che le copre è quello dell'enumerazione dei
legami, non una misura diretta.

**Nota, non difetto**: `progress-profile-level / breakpoint=lg-md-sm` (Feedback)
è pinnata a `lg`. Il nome contiene `lg`, quindi il pin non contraddice il nome —
ma quella variante dichiara di valere anche per md e sm, e a quei due modi rende
comunque i valori di lg. Diverso dai quattro difetti, e da guardare al ciclo.

### Seguito: la «collection non locale» era una `Theme` cancellata, e i pin erano 17

La riga qui sopra diceva che il pin a collection non locale stava su
`.atom/list/content-item`. **Era incompleto, e la correzione è la parte
interessante.** Scandagliate anche Action, Data display, Input e Section per
intero (non solo i primi 30 nodi): i componenti pinnati a
`VariableCollectionId:120:8381` sono **17**, con **due modeId diversi**, e sono
la famiglia su cui questo progetto ha lavorato di più:

| page | componenti | modo |
|---|---|---|
| Action | 11 — `button/default/{on-light,on-dark}`, `button/icon/{on-light,on-dark}`, `button/text/{on-white,on-light,on-dark,on-brand}`, `button-group/{default,chip}`, `link/default` | `120:0` |
| Section | 4 varianti `hero-homepage` + il ghost `banner md` | `158:1` / `120:0` |
| Navigation | `.atom/list/content-item` | `120:0` |

Data display e Input: **zero pin di qualunque tipo**.

**Che cos'è `120:8381`.** `getVariableCollectionByIdAsync` la risolve: si chiama
**`Theme`**, `remote: false`, **un solo modo `Value` = `120:0`**. Non compare in
`getLocalVariableCollectionsAsync`. È una collection **cancellata che risolve
ancora per id** — il deleted-still-bound un piano più su, a livello di
*collection*. E ne esiste una **viva con lo stesso nome**, `10858:38`, coi modi
`light`/`dark`, che quei componenti consumano davvero. Due `Theme`: una
raggiungibile dal picker, una no. Stessa forma della collisione `neutral/95`
chiusa il 01/08, un livello più su.

Nota nella nota: le 4 varianti `hero-homepage` erano pinnate al modo **`158:1`**,
che **non è** l'unico modo della collection morta. Modo inesistente **di** una
collection cancellata.

### La guardia che ha impedito l'errore

Stavo per usare un argomento a priori — *una collection cancellata non ha
variabili, quindi da lì non può risolvere niente* — e sarebbe stato **sbagliato**.
Al posto suo, una guardia che risolve i valori **prima** di scrivere: enumera
ogni legame del sottoalbero, conta quanti risolvono dalla collection morta, e
`throw` se sono più di zero. Lo script è atomico, quindi un abort non applica
niente.

Ha fatto abortire il primo tentativo su Section: **`banner md (ghost
ri-ancorato)` ha 2 legami che dalla collection morta risolvono davvero.** E sono
due nomi già aperti nel backlog, che ora hanno un indirizzo:

- **`banner/campaign/shadow`** — «l'unico morto non ricablato», parcheggiato
  perché la catena diceva `raised` ma blur e spread valgono 0;
- **`component/action/button/icon/enabled`** — quello che la **libreria icone
  pubblicata** lega e che da questo file non è riparabile.

Vivono entrambi **dentro la `Theme` cancellata**. Il pin `Theme=120:0` su quel
ghost è ciò che sceglie il modo con cui vengono risolti: lì il pin **non è
inerte**, ed è stato **lasciato**.

### Esito

**16 pin su 17 rimossi**, uno lasciato di proposito. Su tutti e 16, prima della
scrittura, l'enumerazione dei legami: **246** su Action (11 componenti), **175**
sulle 4 varianti `hero-homepage`, **9** su `.atom/list/content-item` — e
**zero** che risolvano dalla collection morta, zero irrisolti.

Verifica geometrica in call separata contro la firma stivata: **0 differenze**
su 11 nodi (Action), 4 (Section), 1 (Navigation). Le varianti `hero-homepage`
hanno **conservato** il loro pin legittimo su `Responsive` (lg·md·sm·xs
coerenti col nome): tolto solo quello morto. Riscansione finale: residuo
**zero** su Action e Navigation, e su Section il solo `banner md`, che è quello
che doveva restare.

## Tredicesimo atto (01/08): sette token recuperati, sette sbagliati

Seconda passata di misura kit-side, due agenti in parallelo (porte 8078 e 8079,
prefissi distinti, kit pulito a fine corsa). Copertura: **5 pagine di produzione
× 8 larghezze** per i 10 token card residui, **54 pagine di produzione × 8
larghezze** (più rilievi a 320·360·767·991·1199) per i 5 token recuperati.
Report in `scratchpad/kit-card-misure-2.md` e `kit-recuperati-misure.md`.

### Il conto della passata di recupero del 31/07

Il 31/07 le variabili **cancellate ma ancora legate** furono ricreate «coi
valori originali», senza confrontarli col kit. Controllate tutte:

| token | esito |
|---|---|
| `component/card/default/border-color` | **sbagliato** (atto 11) — rimosso |
| `component/card/default/stretch-min-width` | **senza ancora** (atto 11) |
| `tech/container/inner-min-width` | **sbagliato a xs**, regge da sm |
| `tech/container/inner-max-width` | **sbagliato a xs**, regge da sm |
| `component/message/panel-padding` | **sbagliato** (non è responsive) |
| `component/header/slim/show-label-notify` | **senza ancora** |
| `button/default/height-md` | **senza ancora** |

**Sette su sette.** Nessuno reggeva intero. Recuperare un token cancellato ne
ripristina i valori, non la loro verità.

### La firma dell'errore, che vale più dei singoli numeri

`inner-min-width` a xs vale 312 e `inner-max-width` vale 719. I valori giusti
sono **336** (a viewport 360) e **743** (= 767−24). Cioè: **312 = 336−24** e
**719 = 743−24**. In entrambi i casi il gutter pair è stato **sottratto due
volte**. Non due errori indipendenti: un errore sistematico, e riconoscerlo
vale più di correggere due numeri.

E prima ancora del numero, un errore di forma: **a xs il container del kit è
fluido** — nessuna `width` dichiarata, il contenuto vale `viewport − 24`. Non è
un valore per modo, è un FILL. Da sm in su i tre valori 720 · 940 · 1140 sono
**confermati**, con `min` = `max` perché il container ha larghezza fissa dentro
tutto l'intervallo (verificato a 768·900·991, 992·1100·1199, 1200·1334).

Curiosità che chiude il cerchio: **312 e 719 nel kit esistono davvero**, ma sono
lo stesso elemento a due viewport diverse — la `.row` annidata nel pannello
offcanvas (`margin: 0 24px`), che rende `viewport − 48`. Ancora reale,
componente sbagliato.

### `button/default/height-md` = 50: 6.812 bottoni, zero a 50

Misurati **6.812 bottoni** su 54 pagine × 8 larghezze. Le altezze rese sono
24·26·30·34·35·36·48·52 e **nessuna cade fra 48,5 e 51,5**. Il sospetto sulla
provenienza — `.navbar-brand{height:50px}` di Bootstrap, l'unico elemento del
kit che rende davvero 50, oppure il default Bootstrap letto senza l'override —
resta un sospetto e non una misura.

Ma **è vivo**: **12 legami diretti su Section** (i nodi `CTA` di
`abstract/login`) più 8 su Backup. Quindi non è un token inerte: dodici bottoni
vivi sono alti 50 dove il kit non ha nessun bottone a 50.

### Due token recuperati sono orfani puri

`component/message/panel-padding` e `component/header/slim/show-label-notify`:
**zero legami su nodi, zero alias entranti, zero style**, su Feedback, Section,
Navigation e Backup. Il primo è pure sbagliato nel valore (il kit dà **24 a
tutti e quattro** i breakpoint, non 16 a xs). Corretto comunque il valore, così
il token non mente mentre aspetta una decisione; il ritiro richiede il
censimento sulle 17 page, non fatto.

Su `show-label-notify` la misura dice qualcosa di più utile del sì/no: **nella
header di flusso non esistono né la campanella né la label**, e dove la
campanella esiste (privata e fedbar privata) la label «Bacheca» è `sr-only`,
cioè invisibile a **tutti e quattro** i breakpoint. Il token è vero, ma appeso
al componente sbagliato. *Nota di vocabolario:* «slim» nel kit **non compare
mai** — è vocabolario Figma, la classe è `navbar-flow`.

---

## I 10 token card residui: 3 reggono, 4 sbagliati, 2 senza ancora, 1 con riserva

Misurati su `gamma.shtml`, `assistenza-chiamaci.shtml`, `home`, `brand`,
`myposte`, **nessuna demo**. L'offcanvas destro è stato aperto togliendo
`side-offcanvas-close` — è esattamente ciò che fa `utilita.js:586` — e le 3 card
wizard si misurano.

| token | verdetto |
|---|---|
| `detailed/advantage-padding-top` (16·16·4·4) | **REGGE** |
| `detailed/advantage-padding-bottom` (0·0·4·4) | **REGGE** |
| `call/number/has-border-left` | **REGGE** |
| `detailed/advantage-margin` (0·0·8·8) | valore giusto, **forma sbagliata** |
| `detailed/advantage-border-distance` | **sbagliato a xs**: 24 → **0** |
| `call/number/padding-x` | **nome sbagliato**: nel kit è solo `padding-left` |
| `call/number/font-size` | **sbagliato a lg**: 24 → **20** |
| `wizard/content-width` | **alias sbagliato** |
| `detailed/padding-h` | **senza ancora** |
| `default/stretch-max-width` | **senza ancora** |

### Il difetto strutturale, che un fix di valore non avrebbe visto

`advantage-margin` ha il **valore** giusto ma nel kit quegli 8px sono un
**margine** di `.advantage-detail-spec`, cioè **fuori** dal box che porta il
filetto. In Figma erano `paddingTop`/`paddingBottom` del frame `row`, che
**contiene** il `border`: a md e lg il filetto correva **16px più alto** del kit.

Spostato il legame dal `row` alla **radice della variante**, su tutte e 9 le
varianti. Verificato con una sonda a modo esplicito costruita e misurata in
call separate, poi smontata:

| modo | colonna | box col bordo | scarto |
|---|---|---|---|
| xs | 114 | 114 | 0 |
| sm | 114 | 114 | 0 |
| md | **122** | **106** | **16** |
| lg | **122** | **106** | **16** |

Esattamente il contratto del kit: a md/lg il box col bordo è 16px più corto
della colonna, a xs/sm coincidono.

### E il filetto che a xs non doveva esserci

A xs il kit non ha **né** padding sinistro **né** bordo: `.ps-sm-4` e
`.border-sm-left` partono da 768. Correggere il solo numero (24 → 0) avrebbe
lasciato un frame largo 0 **che disegna comunque il suo filetto da 1px**.

Creato `component/card/detailed/advantage-has-border-left` (BOOLEAN,
false·true·true·true) legato a `visible` del frame `border`, sulla **stessa
forma e la stessa regola del kit** di `component/card/call/number/has-border-left`
(`.border-sm-left`, `core.css:2773`). Verificato: a xs il filetto sparisce e il
contenuto va a tutta larghezza.

*Trappola incontrata:* nella sonda il `border` a xs sembrava visibile e largo
300. Non lo era: con `skipInvisibleInstanceChildren` attivo i figli invisibili
**di un'istanza** vengono saltati, quindi `row.children[0]` era il `content`.
Sul main la stessa lettura dà `visible: false`, perché quel flag salta i figli
delle istanze, non quelli dei componenti.

### `wizard/content-width`: il rapporto regge, il contenitore no

Le classi sono davvero `col-xs-7 col-sm-8`, ma quella riga vive
nell'**offcanvas largo 548 fisso**, non nel container 1164. Misurato: **190,75
@375 · 213,5 @414 · 301,33 da 768 a 1334**. Scarti contro la griglia vera:
−28 a xs, **−194,67 a sm, −341,33 a md, −474,67 a lg**.

Due conseguenze per la modellazione: da sm in su è **una costante sola**
(301,33, identica a sm/md/lg), e a xs **non è un valore fisso** (190,75 contro
213,5 alle due larghezze dello **stesso** modo) — quindi a xs non è modellabile
per modo. Regola generale che ne discende: **la griglia del kit a xs è fluida**,
quindi qualunque token che congeli `col-*` in un numero a xs è sbagliato per
costruzione, non solo per il wizard.

Scoperta laterale: **`panel-cards-wizard` non ha nessuna regola CSS in tutto il
kit** — è una classe-segnaposto, l'aspetto viene tutto da `panel-cards-basic`.

## Quattordicesimo atto (01/08): la base della griglia, e il difetto che non erano due

Le due voci di backlog in cima alle priorità — `tech/container/inner-{min,max}-width`
sbagliate a xs e `button/default/height-md` = 50 senza ancora — sono chiuse. Ma la
parte che conta non è la chiusura: è che **nessuna delle due era il difetto che il
documento descriveva.**

### La misura, prima di tutto

Agente kit-side, DOM renderizzato, due pagine di produzione (`pages/posteit-area/login/login.shtml`
e `pages/posteit/home.shtml`) × 13 larghezze (320·360·375·414·767·768·900·991·992·1100·1199·1200·1334).
Report in `scratchpad/kit-misure-cta-container.md`.

| | xs | sm | md | lg |
|---|---|---|---|---|
| `.container` **esterno** | fluido = viewport | **744** | **964** | **1164** |
| `.container` **contenuto** (−24 di padding) | fluido = viewport−24 | **720** | **940** | **1140** |

Due numeri, e sono i due che decidono tutto:

- **743 esiste** nel DOM reso **una volta sola**: è il contenuto a viewport 767, cioè
  alla cima della banda xs. Non è una costante di sm.
- **719 non compare mai.** In nessuna pagina, a nessuna larghezza.

### Il difetto vero: la base della griglia è di un gradino più in basso

`tech/container/inner-max-width` valeva 719 a xs. La diagnosi del 31/07 —
«il gutter pair sottratto due volte» — aveva l'aritmetica giusta e **il locus
sbagliato**: 719 non è un refuso di quel token, è **il valore che tutta la famiglia
`tech/grid/width/*` porta a xs**, perché quella famiglia è costruita su una base
sbagliata.

Le 24 variabili `tech/grid/width/{container,content}/col-1..12` sono internamente
**coerenti** (`content = container − 24` su ogni colonna, e ogni colonna è la frazione
esatta della base, arrotondata). La base è:

| modo | base in Figma | base vera | |
|---|---|---|---|
| xs | 743 | **767** (cima banda; ma è fluido: v. sotto) | ⛔ |
| sm | 743 | **744** | ⛔ (ed è la colonna xs copiata) |
| md | 964 | 964 | ✔ |
| lg | 1164 | 1164 | ✔ |

Verificato colonna per colonna: con base 743 tornano tutte e 12 (`743×7/12 = 433,4 → 433`,
che è il valore in file; con base 744 verrebbe 434). Non è un arrotondamento, è la base.

Da lì discende **tutto** il resto, come una sola causa e non come sviste indipendenti:

| token | xs prima | xs vero | |
|---|---|---|---|
| `tech/grid/width/container/col-12` | 743 | 767 | box del col = row |
| `tech/grid/width/content/col-12` | 719 | 743 | contenuto del col |
| `tech/container/inner-max-width` | **719** | **743** | corretto oggi |
| `tech/container/inner-min-width` | **312** | **336** | corretto oggi |
| `tech/container/min-width` | 336 | 360 | è il *contenuto* in un token che dichiara l'*esterno* |
| `tech/container/max-width` | 767 | 767 | ✔ giusto |

312 e 719 non sono numeri inventati: sono **il gradino di griglia sotto** a 336 e 743.
La firma è la stessa ovunque, ed è una sola.

### Cosa è stato corretto, e perché la resa non si muove

`inner-min-width` 312 → **336**, `inner-max-width` 719 → **743**, solo al modo xs, con
guardia che aborta se i valori di partenza o quelli di sm/md/lg non sono esattamente
quelli diagnosticati (lo script è atomico: un `throw` non applica niente).

Firma geometrica stivata con `setSharedPluginData` e riletta **in call separata** su
tutti i **36** nodi legati, Containment e Section: **zero differenze** su `width`,
`height` e `absoluteRenderBounds`. Si sono mossi solo i clamp (`minWidth` 312→336,
`maxWidth` 719→743), che è esattamente il cambiamento voluto — nessun nodo era
appoggiato al limite, e nessuno è più stretto di 336.

Ancora del kit per i due componenti che li consumano, trovata dall'agente e non
presupposta: `banner-campaign` è **`.campaign-alfa`** (`core.css:6777` e `:7191`,
commento «Banner Campagna Alfa»), incluso da `pages/posteit/home.shtml:298` e altre 5
pagine; `media-wizard` è **`.media.media-wizard`** di `pills-light-wizard-05.html`,
incluso da `assistenza-recupero-credenziali.shtml:127`. Entrambi rendono il
**contenuto** del container (720·940·1140), non il suo box esterno — cioè legano il
token giusto. E `media-wizard` **non** sta dentro un offcanvas a larghezza fissa,
a differenza di `wizard/content-width`: la catena degli antenati è stata misurata fino
a `body` e non c'è nessun contenitore a larghezza indipendente dal viewport.

### `button/default/height-md`: erano due variabili con lo stesso nome

Il backlog diceva «12 legami diretti su Section, i nodi `CTA` di `abstract/login`».
Tre cose sbagliate in una riga.

1. **Non è solo `abstract/login`**: 4 nodi stanno lì, gli altri **8** in `abstract/vol`
   (4 breakpoint × accordion aperto/chiuso).
2. **Esistono due variabili con lo stesso nome**, in due collection:
   `Responsive:button/default/height-md` (`356:1953`, 50 su tutti e 4 i modi) e
   `Component:button/default/height-md` (`11353:43`, 50), quella ricreata il 31/07.
   È la collisione di vocabolario già vista con `neutral/95` e con le due `Theme`,
   un piano più su: **il picker ne mostra due identiche**.
3. **I 12 legami non erano legami, erano override d'istanza** che ripetevano un valore
   che **il main porta già**: le varianti `style=link, size=md|lg` del set `CTA` legano
   la variabile *di `Responsive`* sulla propria altezza. L'override in `Component` non
   aggiungeva niente.

Rimossi tutti e 12 (`setBoundVariable("height", null)`), con guardia che confronta
l'altezza dell'istanza con quella del main **prima** di scrivere e aborta se
differiscono — cioè che rende impossibile un cambio di resa. Verifica in call separata:
**0 differenze geometriche, 0 legami residui** su Section; zero anche su Action e
Pagine di esempio. `Component:button/default/height-md` ha ora **zero legami su page
vive** (restano 8 su Backup, che è destinata a sparire): è ritirabile, e non è stata
cancellata proprio per non fabbricare l'ennesimo deleted-still-bound.

### L'altezza vera è 24, e il difetto residuo ha cambiato indirizzo

Misurati i due elementi che le istanze rappresentano, sulle pagine di produzione:

| | elemento kit | classe | altezza resa |
|---|---|---|---|
| `abstract/login` | «Cliente Business? Accedi qui» (`#content-abstract`) | `.btn.btn-xs.btn-default.btn-link` | **24** a tutte e 13 le larghezze |
| `abstract/vol` | toggle «Mostra dettaglio» / «Nascondi dettaglio» | `.btn.btn-xs.btn-default.btn-link` | **24** in entrambe le varianti |

Le etichette del kit sono **verbatim** quelle delle istanze Figma: l'ancora è certa.
E il login **non ha nessun CTA primary dentro l'abstract** — l'«Accedi» vero sta in
`#content-main`, fuori dal blocco.

Quindi l'altezza vera è **24**, non 50 e nemmeno i **34** che il set `CTA` dà a
`size=xs`. Il difetto residuo **non è del token**: è del set `CTA` (`2870:9162`),
che è per giunta un **ghost main** (`parent: null`) con **57 varianti** e le sue
uniche 12 istanze vive su Section. La cura è quella dei capitoli 1-3, nell'ordine
giusto: **migrare le istanze** sulle famiglie bottoni rifatte nel Ciclo Action —
già verificate contro il kit — e lasciare morire il ghost. Non ri-ancorarlo.

### Cosa insegna, oltre ai numeri

**Una diagnosi con l'aritmetica giusta può avere il locus sbagliato, e allora la
correzione è più piccola del difetto.** «719 = 743 − 24» era vero; «quindi correggi
quel token» non seguiva. Il modo per accorgersene è stato **indicizzare per valore**
invece che per nome: cercare *chi altro* porta 719 ha trovato 47 legami su Containment
a `tech/grid/width/content/col-12`, e da lì la base.

E il corollario: **un numero che non compare mai nel DOM è una prova più forte di uno
che compare.** 743 poteva essere un caso; 719 assente da 13 larghezze × 2 pagine è la
condanna.

### Rettifica, la sera stessa: il meccanismo era intenzionale, e a xs non c'è un vero

L'autore della griglia ha chiarito il disegno, e una parte del verdetto qui sopra va
corretta. **Il meccanismo delle due famiglie non è una deriva: è la soluzione.**

- `tech/grid/width/container/col-N` e `.../content/col-N` sono la **stessa colonna
  misurata due volte**, **con** e **senza gutter** — non due griglie. Esistono perché
  **Figma non sa fare margini negativi**: nel CSS il gutter nasce da
  `.row{margin:0 -12}` più `.col{padding:0 12}`, e senza margini negativi l'unico modo
  di esprimerlo è tenere le due misure affiancate. La differenza costante di 24 che
  avevo letto come «un gradino più in basso» **è il gutter**, ed è voluta.
- I container **hanno le dimensioni di Bootstrap** (744 · 964 · 1164).
- I viewport seguono i breakpoint, ma **quelli di default sono di prototipazione**:
  `tech/container/default-width` a xs vale 390 perché su 390 si prototipa, non perché
  il kit dichiari 390.

**Cosa resta in footer, e cosa no.**

| verdetto di stamattina | dopo la rettifica |
|---|---|
| la famiglia è «coerente ma su base sbagliata» a xs e sm | ⚠ **metà**: a **sm** la base è 743 dove il vero è **744**, e lo smentisce `tech/container/default-width` nello stesso file — difetto oggettivo, resta |
| «a xs il vero è 767» | ⛔ **sbagliato come formulazione.** A xs il container è **fluido**: il kit **non ha un vero**. Una base fissa a xs è una **scelta di prototipazione**, e 767 è solo una delle due candidate — l'altra è **390**, la viewport di default già in uso. Spostato in Parcheggio n. 12 |
| `inner-{min,max}-width` xs = 336 / 743 | ✔ **regge**: sono gli estremi *misurati* del contenuto dentro la banda xs (viewport 360 e 767 meno 24), cioè un intervallo, non una base. La viewport di default 390 ci cade dentro |
| `719` non compare mai nel DOM | ✔ regge, ed è ancora la ragione per cui le board disegnate a 719 vanno ridisegnate |

**E il difetto che nessuno stava guardando: le descrizioni.** I 24 token portavano una
descrizione **generata da un template** che diceva «gutter inclusi» **su entrambe le
famiglie** — cioè affermava la stessa cosa di due token che differiscono esattamente
per quello. La distinzione che rende comprensibile tutto l'impianto non era scritta da
nessuna parte, ed è il motivo per cui l'ho letta come un errore. Riscritte tutte e 24
(con/senza gutter, il perché del doppione, la base per breakpoint, lo stato di ciò che
è ancora da decidere) più `tech/container/min-width`, che portava una descrizione
**copiata** da `default-width` e non diceva cosa fosse il «min».

> **La lezione, che è la controparte di quella di stamattina.** «Indicizza per valore,
> non per nome» trova *dove* sta un numero; non dice *perché* ci sta. Una differenza
> costante fra due famiglie di token è tanto la firma di un errore sistematico quanto
> quella di **un meccanismo deliberato** — e le due si distinguono solo chiedendo
> all'impianto cosa stava emulando. Qui la costante 24 era il gutter di Bootstrap
> reso senza margini negativi. **Prima di chiamare deriva una regolarità, cerca il
> vincolo che la produrrebbe di proposito**: se la descrizione del token non lo dice,
> il difetto da correggere per primo è la descrizione.

### Verifica su Bootstrap, e il limite del compromesso

Rilettura richiesta prima di scrivere, fatta su
`assets-da/vendor/bootstrap/css/bootstrap.css`: `box-sizing: border-box` globale
(`:1070`), `.container` padding 12+12 con width 744/964/1164 da 768/992/1200 e
**nessuna width sotto 768** (`:1584-1604`), `.row` margin `0 -12` (`:1611`), `.col-*`
padding `0 12` (`:1623-1628`), larghezze delle colonne in **percentuale della riga**
(`:1632-1667`). L'aritmetica esatta:

```
riga      = box del .container            (i -12 restituiscono i 24 del padding)
box col-N = (N/12) × box del .container   ← CON gutter
contenuto = box col-N − 24                ← SENZA gutter
```

**Il difetto a `sm` regge, e la prova migliore non è il col-12 ma la forma
dell'errore.** Con base **744** tornano le colonne 1-6 e sbagliano le 7-12 (`col-7`
434 contro 433, `col-12` 744 contro 743); con base **743** tornano tutte e dodici. Una
base sbagliata si riconosce così: non da uno scarto isolato ma da uno scarto che
**compare a metà scala**, dove l'arrotondamento smette di coprirlo. Il DOM misura
744 a 768, 900 e 991.

**E il limite che l'autore ha nominato, che è la parte più utile.** Le misure
sottintendono la griglia del `.container` **di pagina**, ma in Bootstrap qualunque
colonna si ridivide in 12: una riga annidata vale il **box** della colonna che la
contiene, e da lì si ricomincia. Quindi:

> **Il box (con gutter) è la misura componibile — si moltiplica; il contenuto (senza
> gutter) è terminale.** `col-6` dentro `col-10` a md fa `(6/12)×(10/12)×964 = 401,67`,
> e quel numero nella tabella **non c'è**.

Verificato contro il DOM su `assistenza-recupero-credenziali.shtml` a md, e combacia
alla seconda cifra:

```
.container 964 → .row 964 → .col-md-10 803,33 → .row annidata 803,33
                → .col-xs-12 803,33 → contenuto 779,33
```

La famiglia porta **una base sola**: copre il primo livello (`container/col-10` a md =
803, ed è proprio quello) e non i successivi. È anche la spiegazione strutturale del
precedente già pagato — `component/card/wizard/content-width`, giusta di rapporto e
sbagliata di base perché la riga viveva in un offcanvas largo 548 fisso: non era una
svista isolata, è **la classe di errore che questo compromesso lascia aperta**.

E probabilmente è anche l'origine di 743 a xs: 743 è il *contenuto* alla cima della
banda, cioè un numero **senza gutter** messo in un ruolo di **base**, che le richiede
**con**. Lo stesso scambio, un piano più su.

## Quindicesimo atto (01/08): la griglia ribasata, e la previsione che sottostimava

Chiusa la decisione parcheggiata al n. 12 e con essa le tre voci che ne dipendevano.
I criteri li ha dati l'utente — **fedeltà di resa rispetto al kit** e **praticità
d'uso** — e per una volta puntano dalla stessa parte.

### La decisione: base xs = 767 / 743

- **Fedeltà.** A xs il `.container` è fluido: il kit non ha *un* numero. L'unico
  valore **intrinseco al breakpoint** è il tetto della banda (767 esterno, 743 di
  contenuto). 390 è una scelta di **dispositivo**, e ha già il suo token
  (`tech/container/default-width`): metterlo anche nella griglia collasserebbe una
  distinzione che il file fa apposta — «la banda xs arriva a 767» e «xs lo prototipiamo
  a 390» sono due cose vere e diverse.
- **Praticità.** 767 **alza** tutti i valori, quindi i clamp si allentano: nessun nodo
  viene stretto. 390 li avrebbe abbassati di quasi metà, forzando a rimpicciolire
  decine di varianti xs e a ridisegnare ogni board.

A `sm` non c'era niente da decidere: 743 → **744**, che è Bootstrap.

### L'esecuzione

48 valori riscritti (24 token × 2 modi), con una guardia che aborta se i 24 token non
partono **tutti** dalla base 743 a xs e sm, **e** se md/lg non combaciano già con 964 e
1164 — cioè che rifiuta di lavorare se il file non è nello stato che la diagnosi
descrive. Script atomico, quindi un abort non applica niente.

Firma geometrica stivata con `setSharedPluginData` e riletta **in call separata** su
**114 nodi** in tre page. **12 si sono mossi, tutti in crescita**, tutti verso il valore
misurato:

| dove | cosa | da → a |
|---|---|---|
| `Card/trendy/single` xs ×2, `Card/trendy/stretch` ×2 | `minWidth`/`maxWidth` su `content/col-12` | 719 → **743** |
| `Card/trendy/single` sm ×2 | idem | 719 → **720** |
| `boxes + button` + `tabella` (Section, xs) | `width` su `content/col-6` | 348 → **360** |
| `container` (Section, sm) | `width` su `container/col-12` | 743 → **744** |
| `content` (Section, sm) · `Column` (xs) · ghost `media-wizard` (sm) | clamp | +1 / +4 / +1 |

Poi **19 board** riportate al clamp corretto — 15 su Containment, 4 su Section — e
**6 clamp letterali sostituiti da legami** (`pill-showcase` ×2, `cosa-ti-serve`).
Residuo 719 su Containment: **zero**.

Cancello della tavola a **due livelli** dopo ogni scrittura: zero sovrapposizioni fra
sezioni, zero fra fratelli, zero margini negativi, zero materiale sciolto. Nessuna
sezione da rifilare: le altezze che si sono mosse (`banner-campaign` 619,4 → 631,
`Card/detailed/bg-stretch` 579 → 555) sono **riflussi di contenuto** dentro board che
non hanno cambiato posizione.

### La lezione: una previsione sui soli legami diretti sottostima

Prima di scrivere avevo censito l'impatto e predetto **9** nodi in movimento. Ne sono
usciti **12**. I tre in più — `Card/trendy/stretch` ×2 e `Column` — non legano un token
di griglia: legano `component/card/default/stretch-max-width`, che **è un alias** su
`tech/grid/width/content/col-12`.

> **Una previsione d'impatto che guarda i soli legami diretti non è una previsione: è
> un limite inferiore.** Il raggio d'azione di un token è la chiusura transitiva dei
> suoi alias entranti, e va calcolata *dentro* lo script di previsione, non ricordata.
> L'errore è innocuo quando i valori salgono — qui la sorpresa è stata «tre nodi in più
> sono cresciuti fino al valore giusto» — e sarebbe stato un danno con valori in
> discesa: tre restringimenti non annunciati.

Utile che l'errore sia caduto dal lato sicuro **per costruzione**, non per fortuna:
la decisione di prendere 767 invece di 390 garantiva che ogni clamp si allentasse.
**Quando si sceglie fra due valori ugualmente difendibili, sceglie quello i cui errori
sono recuperabili.**

### Il residuo, che è di natura diversa

Su Section restano **20 nodi larghi 719** — `Accordion Search`, `Content`, `Row`, `List`
dentro `Footer > Footer Container > Main Content Container`. **Non legano niente**: è
una composizione con la larghezza digitata a mano quando 719 era la base. Non toccati:
non è un componente, è una tavola, e va guardata dal ciclo che la possiede. In backlog.

## Sedicesimo atto (01/08): il ghost `CTA` migrato, e la famiglia giusta la decide la cascata

Chiusa l'ultima voce **alta**. Le 12 istanze vive del set ghost `CTA` (`2870:9162`,
`parent: null`, 57 varianti) sono state migrate su un componente vivo, e il ghost non
ha più nessuna istanza su una page viva.

### Trovare il bersaglio: non per nome, per cascata

L'istinto era `button/text/on-light` — si chiama «CTA», è un bottone, la famiglia
testuale esiste ed è stata verificata nel Ciclo Action. **Sarebbe stato sbagliato.**

L'ancora nel kit è la stessa per entrambi gli ambiti, e le etichette Figma la
confermano verbatim:

| | markup | icona |
|---|---|---|
| `abstract/login` | `<a class="btn btn-xs btn-default btn-link" title="Cliente Business? Accedi qui">` | **sì**, un `<img>` `business-account.svg` dentro `<span class="icon me-1">` |
| `abstract/vol` | `<button class="btn btn-xs btn-default btn-link" data-toggle="collapse">Mostra dettaglio</button>` | no |

Quattro classi in cascata, e **l'ultima vince su quasi tutto** (`core.css:10322`):

```css
.btn.btn-link { padding: 0; font-size: 1rem; font-weight: 600;
                line-height: 1.5rem; height: 1.5rem; border-radius: 0 !important; }
```

Quindi `.btn-link` **azzera** il `padding: 2px 0` e il `border-radius: 0.625rem` che
`.btn-xs.btn-default:not(.btn-cta)` (`:9967`) aveva appena messo, e fissa l'altezza a
**24**. Ed è proprio quel paio — padding e raggio — che distingue le due famiglie Figma:
`button/text/*` modella `.btn-xs.btn-default` (raggio 10, padding 2), **`link/default`**
modella `.btn.btn-link` (raggio 0, tipografia `component/link/md` 16/24, gap 4 =
`.btn .icon{margin-right:.25rem}`, stati enabled/hover con `UNDERLINE`).

> **Quando due classi modellano lo stesso elemento, la famiglia giusta la decide la
> regola in cui una vince sull'altra, non la somiglianza dei nomi.** Il nome del nodo
> («CTA»), il suo aspetto e persino la tassonomia Figma indicavano la famiglia
> sbagliata; una riga di CSS ha ribaltato la scelta.

### L'esecuzione

Tre call separate, perché `swapComponent` rigenera gli id annidati e una scrittura per
sottoalbero per chiamata è il limite (§6c della skill):

1. **swap** — guardia che aborta se un nodo non è un'istanza del set ghost; label e
   `has-icon` letti e stivati *prima*;
2. **property + sizing** — `Label Text`, `Has Leading Icon`, `Has Trailing Icon`, e
   `layoutSizingVertical = 'HUG'`, senza il quale l'istanza avrebbe **conservato i 50px**
   della vecchia altezza fissa;
3. **verifica**, in call separata.

Esito: **12/12** puntano a `link/default`; etichette rese **verbatim**; l'`icon-wrap` è
visibile sulle 4 di login e nascosto sulle 8 di VOL, esattamente come il markup;
altezza **50 → 28** su tutte e dodici; larghezze invariate. Istanze ghost residue su
Section: **zero**. Cancello della tavola a due livelli: pulito, nessuna sezione da
rifilare.

### Cosa resta, detto con precisione

- Il ghost `CTA` **non è morto**: ha ancora **80 istanze su Backup** (e zero su sandbox
  e Pagine di esempio). Muore con Backup, o con una migrazione esplicita di Backup —
  non va ri-ancorato nel frattempo.
- **`link/default` è 28 dove il kit rende 24.** Il padding verticale è `2+2` dove
  `.btn.btn-link` dice `padding: 0; height: 1.5rem`. È su entrambe le varianti ed è
  **legato a variabili**, quindi non è un letterale da cancellare. Non corretto qui:
  muove ogni link del file e vuole il censimento dei consumatori. Nuova voce.
- L'icona del kit è un **`<img>`** (`business-account.svg`), non un glifo dello sprite:
  l'`Icon Type` delle 4 istanze di login è rimasto al default della famiglia
  (`base/001b-arrow-forward-m`) e non è il disegno del kit. Registrato, non indovinato.
- Nota che il ghost sbagliava anche l'**asse**, non solo l'altezza: le istanze erano
  `size=md` dove il kit dice `.btn-xs`. Un token d'altezza corretto su quel componente
  non avrebbe risolto niente.

## Diciassettesimo atto (01/08): `link/default` a 24, e i 48 che «non si erano mossi»

Direttiva dell'utente, ora regola permanente: **il criterio è sempre la fedeltà di resa
rispetto al kit**, e il raggio d'azione non è una ragione per non correggere — è una
ragione per correggere con la firma geometrica e il cancello d'ordine. Applicata subito
alla voce che avevo appena parcheggiato proprio su quell'argomento.

### La correzione

`.btn.btn-link` (`core.css:10322`) dice `padding: 0; height: 1.5rem`. In Figma
`link/default` aveva `paddingTop`/`paddingBottom` legati a `.Primitives:spacing/1-4` = 2,
e rendeva **28**. Ripuntati su `.Primitives:spacing/0` — **lo stesso token che
sinistra e destra già usavano sullo stesso nodo**, quindi la correzione estende una
coerenza che c'era già invece di introdurre un carrier nuovo.

Guardia prima della scrittura: aborta se i due padding non sono legati esattamente a
`spacing/1-4`, se non valgono 2, se sinistra/destra non sono già su `spacing/0`, o se
`spacing/0` non risolve 0 in **ogni** modo.

Censimento dei consumatori su otto page: **92 istanze**, e solo due page le hanno —
Containment 80, Section 12. Navigation, Feedback, Input, Overlays, Data display e
Pagine di esempio: zero.

Esito: **44 su 44 istanze visibili** passate da 28 a **24**, larghezze invariate, tavola
pulita a due livelli su entrambe le page.

### I 48 che sembravano non essersi mossi — e sono la trappola

Il primo controllo diceva `28→24: 32` e `28→28: 48` su Containment. Profilo identico fra
i due gruppi: tutti `HUG`, tutti con padding 0 già applicato, tutti legati a `spacing/0`,
nessuno dentro un'istanza. Aritmeticamente impossibile: figli alti 24, padding 0,
altezza 28.

Il forzaggio (`FIXED` → `HUG`) **non ha cambiato niente**, il che escludeva il ricalcolo
in ritardo. La risposta stava in un campo che il censimento delle altezze non guardava:

> `absoluteRenderBounds: **null**` sul fermo, `24` sul mosso.

**Figma non ricalcola il layout di ciò che non rende.** I 48 sono nodi **invisibili** —
metà di coppie di visibilità — e la loro `height` dichiarata resta al valore
pre-modifica a tempo indefinito. Separazione perfetta al controllo: 48 fermi = 48
invisibili, 32 mossi = 32 visibili, zero eccezioni in entrambe le direzioni.

Verificato con una **sonda reversibile** invece di dedurlo: reso visibile uno dei 48,
la sua altezza è passata a **24** nello stesso istante; riletta in call separata come
24; rimesso invisibile e sonda cancellata.

> **Un censimento che conta le altezze dichiarate riporterà come «non cambiati» tutti i
> sottoalberi invisibili.** La spia è `absoluteRenderBounds === null` mentre
> `absoluteBoundingBox` un valore ce l'ha. Prima di chiamare fallita una propagazione,
> **spezza il censimento per visibilità effettiva** — il nodo *e ogni antenato* — e
> ricorda che forzare il sizing non serve, perché non c'è niente da impaginare.
> È il gemello di `skipInvisibleInstanceChildren`: lì il flag ti nasconde i nodi, qui
> te li mostra con dentro un numero vecchio.

## Diciottesimo atto (01/08): i 16px dell'hero, che il kit ha davvero — ma fuori dal box

La voce di backlog diceva: *«`hero-homepage` ha 16px di padding sotto che il kit non ha
— `#content-abstract-hero` rende `padding: 0` a tutti e quattro i breakpoint»*. La
misura era giusta e **la conclusione sbagliata**, e le due cose stanno a due righe di
distanza nella stessa regola (`core.css:6944-6950`):

```css
#content-abstract-hero {
  padding: 0;
  margin-bottom: 16px;   /* ← */
  position: relative;
}
```

Il kit **ha** i 16px. Non come padding: come **margine**, cioè fuori dal border box. E la
regola è **top-level**, senza media query — verificato tracciando l'annidamento `@media`
riga per riga — quindi vale a **tutti e quattro** i breakpoint, non solo da sm in su.

> **Prima di togliere un valore perché «il kit non ce l'ha», cerca se il kit ce l'ha
> altrove.** Un censimento che legge `padding` risponde `0` in perfetta buona fede e
> non vede il `margin-bottom` due righe sotto. La domanda giusta non è «quanto padding
> ha», è «quanto spazio c'è, e chi lo porta».

### Perché era comunque un difetto: la radice dipinge

Se la radice non dipingesse niente, modellare un margine come padding del contenitore
sarebbe **legittimo** — è lo stesso motivo per cui esistono le due famiglie di griglia:
Figma non ha margini. Ma `hero-homepage` ha un **`GRADIENT_LINEAR`** sulla radice: quei
16px venivano **disegnati col gradiente**, mentre nel kit sotto l'hero c'è il fondo
pagina. Stessa classe di `component/card/detailed/advantage-margin` (atto 13): valore
giusto, portatore sbagliato, e si vede solo dove il box **dipinge**.

### Il primo passo da solo peggiorava la resa

Ho messo `paddingBottom` a 0 e ho riletto: il box era **ancora 470** e il *contenuto*
era passato da 454 a 470. La radice è a **altezza fissa** con il figlio `container` in
**`FILL`**: togliere il padding non rimpicciolisce il box, **allarga il contenuto**. Il
gradiente restava alto uguale e il carosello era 16px più alto del kit — peggio di prima.

> **Togliere un padding da un frame ad altezza fissa con un figlio `FILL` non restringe
> il box: allunga il contenuto.** Servono due operazioni, e farne una sola sposta il
> difetto invece di chiuderlo. Il controllo che lo rivela non è il padding ma il
> **rapporto** fra box e contenuto (§2 della skill: la spia è una relazione, non un
> numero).

Secondo passo: box `470 → 454` su lg, md, sm. xs era già corretto — `HUG` e padding 0,
quindi il suo box è sempre stato il contenuto.

### La conferma indipendente, che stava nella geometria

I due `controls` (frecce del carosello) sono `ABSOLUTE` a **`y = 209`**. In un box da 470
il centro sarebbe 235 e la freccia starebbe a 217; a 209 la freccia è centrata in un box
da **454** (`(454−36)/2 = 209`). **La posizione degli assoluti conosceva già l'altezza
vera del box** — erano stati piazzati per 454 mentre il frame ne dichiarava 470.

E la trappola che ne segue: `resize()` **applica i vincoli ai figli assoluti**. Con il
frame sceso di 16 e un vincolo di centratura, i controls sono scivolati da 209 a **201**
(metà del delta), scentrandosi. Rimessi a 209 con la centratura ricalcolata sul box
nuovo, e verificati: `|centro figlio − centro box| < 0,5` su tutti e sei.

### Esito

| variante | box | contenuto | render | controls |
|---|---|---|---|---|
| lg · md · sm | **454** | 454 | 454 | 209, centrati |
| xs | 628 | 628 | 628 | — |

Box = contenuto = render su tutte e quattro. Tavola pulita a due livelli. `hero-homepage`
ha **zero istanze** su Section e Pagine di esempio, quindi lo spostamento non ha
consumatori da aggiornare: i 16px sotto l'hero spettano ora alla **composizione di
pagina**, ed è scritto nella descrizione del set.

## Diciannovesimo atto (01/08): `wizard/content-width`, e due voci che il criterio separa

Con la direttiva «sempre fedeltà di resa» le voci rimaste si ordinano da sole, e due
che stavano vicine in backlog finiscono lontanissime.

### `tech/container/min-width` a xs: declassata, non è un difetto di resa

Il sospetto era che 336 fosse un valore di *contenuto* dentro un token che dichiara il
box *esterno* — vero, ed è un difetto di **tier e vocabolario**. Ma il censimento dice
che **non si vede**: dei consumatori a xs, 31 lo usano come `minWidth` su nodi `FILL`
fra 336 e 767, e **nessuna board scende sotto 336**, quindi il pavimento è **inerte**.
Restano 5 nodi che lo usano come `width` a 336 — e lì 336 è proprio quello che volevano,
cioè il contenuto a viewport 360.

Quindi il token è **sovraccarico** (pavimento di un intervallo *e* larghezza di board) e
mal battezzato, ma oggi rende bene. Con il criterio della fedeltà, **scende di
priorità**: la correzione è un ricablaggio per ruolo — chi vuole il contenuto va su
`inner-min-width` (336), chi vuole l'esterno su un pavimento esterno (360) — e va fatta
per consumatore, non con un cambio di valore globale.

### `wizard/content-width`: il rapporto giusto sulla base sbagliata

Questo invece rendeva sbagliato **fino a 475px**, ed è la voce con l'errore di resa più
grande che restasse. Le classi del kit sono davvero `col-xs-7 col-sm-8`, ma quella riga
vive nell'**offcanvas destro, largo 548 fisso** — non nel `.container` di pagina. Il
token era un alias su `tech/grid/width/content/col-7|col-8`: **rapporto giusto, base
sbagliata**.

Misura dal DOM: **190,75 @375 · 213,5 @414 · 301,33 costante da 768 a 1334**.

Due conseguenze di modellazione, entrambe scritte nella descrizione:

- **da sm in su è una costante sola** (301,33), non tre valori: il pannello non cambia
  larghezza col breakpoint, quindi tre numeri per modo dicevano una falsità in più;
- **a xs non è modellabile per modo.** Ricostruito e verificato esatto su *due* larghezze
  dentro lo stesso modo: il valore è `(viewport − 48) × 7/12` — `(375−48)×7/12 = 190,75`
  e `(414−48)×7/12 = 213,5`, entrambi al centesimo. Il pannello a xs è largo quanto la
  viewport e la riga annidata rende `viewport − 48`.

Corretto a **199,5 · 301,33 · 301,33 · 301,33**, con guardia che aborta se i quattro modi
non partono esattamente dagli alias diagnosticati. Consumatori: **zero** su Containment,
Overlays, Section, Navigation e Backup, e **zero alias entranti** — quindi la correzione
è a resa zero ed è puro dire-il-vero.

### La regola che ne esce, e che corregge un'estensione sbagliata

A xs il valore è fluido, come la base della griglia: bisogna **scegliere e dichiarare**.
Ma qui **non** si è preso il tetto della banda (767 → `(767−48)×7/12 = 419,4`), che è la
scelta fatta per `tech/grid/width/*`:

> **419,4 sarebbe più grande del valore a sm (301,33)** — il pannello a sm si *restringe*
> a 548, quindi il tetto della banda produce un artefatto: la card sarebbe più larga sul
> telefono che sul tablet.

Preso invece il calcolo alla **viewport di prototipazione 390** (`tech/container/default-width`
@xs) = **199,5**, dichiarato come scelta.

> **Il tetto della banda è la scelta giusta per la griglia del container, non per una
> misura dentro un contenitore a larghezza fissa.** La regola «a xs prendi il numero
> intrinseco al breakpoint» vale finché l'elemento *segue* il breakpoint; quando vive
> dentro un contenitore che a sm si restringe, estenderla capovolge l'ordine dei valori.
> Prima di riusare una decisione presa altrove, controlla che la monotonia fra i modi
> resti quella del kit.

### E una coda del ribasamento della griglia

Il ribasamento dell'atto 15 aveva spostato il valore risolto di questo token a xs da
**409 a 423**, cioè **più lontano** dal vero (190,75). Non un danno — nessuno lo consuma —
ma la dimostrazione che **un alias sbagliato amplifica ogni correzione a monte**: finché
la base è sbagliata, migliorare la base peggiora il derivato.

## Ventesimo atto (01/08): l'`h1` in pop — il terzo passo c'era, mancavano 0,02px

La voce diceva: *«`.display-pop h1` (3rem/3.5rem/0.32px) non è modellato: il kit ha un
terzo passo per l'h1 in pop che in Figma non esiste»*. **Sbagliata**: il terzo passo
esiste, e la scala di Figma è giusta su quattro celle su cinque.

### La scala vera, estratta col contesto `@media`

Non letta a occhio: estratte tutte le regole il cui selettore contiene `h1`, `.h1` o
`.title-extralarge`, tracciando l'annidamento `@media` riga per riga.

| contesto | font-size | line-height | letter-spacing | riga |
|---|---|---|---|---|
| top-level (xs · sm) | 28 | 42 | **0,19** | `:290` |
| `min-width:992` (md) | 36 | 44 | **0,24** | `:551` |
| `min-width:1200` (lg) | 36 | 44 | **0,24** | `:575` |
| `min-width:1200` + `.display-pop` | **48** | **56** | **0,32** | `:14383-14392` |

Tre passi, e il terzo scatta solo a lg — coerente con la regola del progetto («pop
scatta solo a `lg`»). Nota che `.title-extralarge` sta **nello stesso selettore** di
`h1`: è l'aggancio che lega la famiglia.

### Chi lo modella davvero

| style Figma | xs·sm def | md·lg def | lg/pop | verdetto |
|---|---|---|---|---|
| **`heading/large`** | 28/42/0,19 ✔ | 36/44/0,24 ✔ | 48/56/**0,30** | è l'`h1`, con **un** difetto |
| `heading/extralarge` | 28/42/0,19 su **tutti e quattro** | — (nessun passo md/lg) | 48/56/0,32 su **tutti e quattro** | non corrisponde a niente |

Quindi il difetto era **0,02px di letter-spacing** in una cella su otto, non un passo
mancante.

### La correzione, e perché non andava fatta sul valore

La catena è a quattro livelli:

```
typography/heading/letter-spacing/large   (Semantic)
  → semantic/typography/heading/letter-spacing/large   (Responsive)
      → @lg → variant/heading/letter-spacing/large     (Typography Variant)
          → @pop → typography/letter-spacing/5 = 0,30  (.Primitives)
```

La tentazione è correggere la primitiva. **Sarebbe stato un danno**: `letter-spacing/5`
= 0,30 è anche il valore di `typography/body/letter-spacing/small`, dove è giusto. E la
primitiva con il valore del kit **esisteva già**: `typography/letter-spacing/6` = 0,32.

Ripuntato quindi **l'alias**, non il valore, con guardia che verifica *entrambe* le
primitive prima di scrivere (0,30 in partenza, 0,32 in arrivo).

> **Quando un valore risolto è sbagliato, chiedi se lo sbaglio è nel gradino o nella
> scelta del gradino.** In una scala condivisa la primitiva è quasi sempre innocente:
> il difetto sta nell'alias che sceglie il gradino sbagliato, e correggere il valore
> rompe tutti gli altri consumatori di quel gradino. È la regola del portatore (§2)
> applicata a una scala invece che a un nodo.

**Verifica** in call separata, matrice completa 4 breakpoint × 2 varianti contro le
cinque celle che il kit dichiara: **zero differenze**. Le celle `xs/pop`, `sm/pop` e
`md/pop` restano ai valori di default, che è giusto — la regola pop del kit vive dentro
`min-width:1200`.

### Voce nuova: `heading/extralarge` non modella niente

Scala `28/42/0,19` a **tutti e quattro** i breakpoint in default e `48/56/0,32` a
**tutti e quattro** in pop: manca il passo md/lg e la pop scatta ovunque, dove il kit la
dà solo da 1200. In più `variant/heading/letter-spacing/extralarge` porta **letterali**
(0,19 e 0,32) invece di alias sulle primitive — salto di tier.

Consumatori su Section: **2**, contro i **68** di `heading/large`. Va deciso se
`extralarge` sia un doppione da sciogliere o abbia un ruolo che nel kit non ho trovato:
in backlog, col censimento dei consumatori su tutte le page.

## Ventunesimo atto (01/08): i 719 del Footer non erano digitati a mano

La voce diceva: *«20 nodi a 719 nella sezione `Footer`, composizione a mano: **nessun
legame**, larghezza digitata quando quella era la base»*. **Sbagliata sulla causa**, e la
causa vera è un difetto di classe diversa — e più grave.

### Il 719 era un valore derivato, non un letterale

I 20 nodi sono tutti figli `FILL` di un frame `Container` largo **743** con padding
12+12: `743 − 24 = 719`. Nessuno aveva digitato niente. La domanda giusta era da dove
venisse il **743**, e la risposta è nel `Container`: i suoi clamp erano
`tech/container/min-width = 336` e `max-width = **767**` — cioè **i valori del modo xs**.

### La causa: una variante che dichiara un breakpoint e ne rende un altro

Confrontato, per ognuna delle 12 varianti dei due set `Footer` e `Footer-MiCo`, il
breakpoint **dichiarato nel nome** con il modo **effettivo** risalendo la catena:

| | dichiarato | effettivo | |
|---|---|---|---|
| `pubblica, breakpoint=md` (×2) | md | **xs** | ⛔ |
| `pubblica, breakpoint=sm` (×2) | sm | **xs** | ⛔ |
| `privata…, breakpoint=md` (×2) | md | **xs** | ⛔ |
| `privata…, breakpoint=sm` · `=xs` | sm · xs | sm · xs | ✔ già pinnate |

**Sei su dodici** non avevano alcun modo esplicito, quindi cadevano sul **default della
collection, che è `xs`**. Una board che si chiama `breakpoint=md` mostrava i valori di
xs — container agganciato al tetto 767 invece che a 964.

> **È il gemello, per assenza, del «pin su un asse che non è il proprio».** La skill
> registrava il pin *sbagliato*; qui il pin **manca**, e il sintomo è identico: una board
> etichettata con un breakpoint che rende i valori di un altro. Il censimento che lo
> trova è banale e non lo faceva nessuno: **estrai il breakpoint dal nome della variante
> e confrontalo col modo effettivo**. Un disallineamento è un difetto per definizione.

E la spia era **dentro lo stesso set**: le varianti `privata` sm e xs erano pinnate,
quelle `pubblica` no. **Un'incoerenza interna a un set vale più di qualunque valore
assoluto** — non serve sapere quale sia il numero giusto per vedere che due sorelle non
si comportano allo stesso modo.

### La correzione

Pinnate le 6 varianti al proprio breakpoint — che è l'uso **sanzionato**
(`setExplicitVariableModeForCollection` su una variante che *è* quel breakpoint), non il
pin abusivo, e per giunta la convenzione che le sorelle già seguivano. Guardia: aborta se
il nome non dichiara il breakpoint atteso o se un modo esplicito c'è già. Font del
sottoalbero caricati prima, come vuole la regola.

Esito, riletto in call separata:

| variante | modo | container | contenuto |
|---|---|---|---|
| `pubblica md` ×2 | **md** | 743 → **964** | **940** |
| `pubblica sm` ×2 | **sm** | 743 → **744** | **720** |
| `privata md` ×2 | **md** | 735 → **964** | **940** |

Cioè esattamente il `.container` del kit. **Residuo 719 nella sezione: zero.** Sezione
invariata (2768×3486), zero sovrapposizioni, niente da rifilare.

Nota tecnica: si sono mossi **anche i quattro `Container` `FIXED`**, perché con
`min = max` il clamp vince sulla larghezza fissa. Non serviva convertirli a `FILL`.

## Ventiduesimo atto (01/08): il censimento nome-variante ↔ modo, esteso a tutto il file

Il controllo nato dall'atto 21, applicato a otto page. Costa due righe e non lo faceva
nessuno.

**Regola**: estrai il breakpoint dal nome (`breakpoint=…`) e confrontalo col modo
effettivo risalendo la catena degli antenati. Per i nomi multi-breakpoint
(`sm-md-lg`, `lg-md-sm`, `md-lg`) il criterio è **appartenenza**: il modo effettivo
dev'essere *uno dei* dichiarati.

| page | nodi che dichiarano un breakpoint | disallineati |
|---|---|---|
| Section | 129 | 8 → **7** reali |
| Containment | 84 | **8** |
| Feedback | 78 | **6** |
| Overlays | 6 | **1** |
| Navigation | 4 | **1** |
| Action · Input · Pagine di esempio | 0 | — |

**301 nodi, 23 difetti reali** — e un falso positivo che vale la pena raccontare.

### Il falso positivo era del censimento, non del file

`carousel-services / breakpoint=md-lg` risultava «dichiara md, rende lg». Ma il nome
copre **entrambi**, ed è pinnata a `lg`: corretta. La prima versione del controllo
prendeva il primo token del nome, e con `md-lg` sbagliava. **Un censimento che legge un
nome deve leggerlo tutto**: il criterio giusto è l'appartenenza a un insieme, non
l'uguaglianza al primo elemento.

Corretta la regola, restano 23. E ne è uscita la convenzione del file per i nomi
multipli: si pinna **al più grande dichiarato** (`lg-md-sm` → lg, `md-lg` → lg, e così
`sm-md-lg` → lg), che è ciò che le varianti già corrette facevano.

### Due forme dello stesso difetto

- **Pin assente** (17 nodi): nessun antenato porta un modo, quindi la variante cade sul
  **default della collection** = `xs`. Board `breakpoint=lg` che rendono xs.
- **Pin di un antenato che sovrascrive** (6 nodi, tutti su Feedback): le sei varianti
  `box-message/default/medium … breakpoint=sm` stavano dentro un frame di documentazione
  chiamato **`Form - Message`** pinnato a `lg`. Nessuna di loro dichiarava niente, quindi
  ereditavano lg dal contenitore. È il difetto documentato nella skill — un pin su un
  asse che non è il proprio — ma visto **dal basso**: la vittima non è il nodo pinnato,
  sono i suoi discendenti.

Pinnate tutte e 23 al proprio breakpoint (uso sanzionato: una variante che *è* quel
breakpoint), con guardia che aborta se il nome non lo dichiara o se un modo esplicito
esiste già, e font del sottoalbero caricati prima.

### Esito e limite dichiarato

Verifica in call separata su ogni page: **23 su 23 al modo giusto, residui disallineati
zero**, zero sovrapposizioni, niente da rifilare.

Geometria delle radici: **21 su 23 invariate**; si sono mosse solo
`abstract/my-poste breakpoint=lg` (238 → 228) e `abstract/registrazione-prelogin
breakpoint=md` (240 → 254), che è il riflusso corretto.

> **Limite di questo giro, dichiarato**: ho stivato il baseline delle sole **radici**,
> non dei sottoalberi. Nell'atto 21 avevo misurato i `Container` interni e infatti si
> erano mossi di 200px; qui non posso escludere movimenti interni che il cancello della
> tavola non intercetta. Che 21 radici su 23 non si muovano è coerente con l'ipotesi che
> molti di questi pin siano **inerti** — nessun token del sottoalbero varia fra i modi —
> ma **è un'ipotesi, non una misura**. Il baseline giusto era la firma del sottoalbero,
> e va preso prima, non dopo.

---

## Ventitreesimo atto (01/08): il secondo stepper, costruito

L'unica lacuna vera che il censimento aveva trovato (`CENSIMENTO.md` §9): `<ol class="steps
steps-vertical">`, la lista degli stati di una spedizione. Era stata trovata da
`stepper.figma.ts`, cioè dal template Code Connect di un **altro** componente — che
avvertiva di non confondere i due controlli omonimi.

Ancora verificata prima di costruire: `core.css:11899-11990`, resa da
`pages/posteit-area/cerca/cerca-spedizioni.shtml` (righe 168, 338, 507, 656, 825, tutte
con la stessa stringa di classi). Pagina di produzione, non demo. E nessun ghost la
modellava: le 24 istanze «Stepper» di Backup puntano tutte al main `2354:8649`, che è il
wizard.

### La misura prima del disegno, e la regola delle due larghezze

Misurato dal DOM su **nove larghezze** (375, 414, 767, 768, 900, 992, 1100, 1200, 1440),
con il `div.collapse` aperto. Esito: **tutti i computed identici**, comprese le larghezze
intrinseche del testo. Non esiste **nessuna** media query che tocchi `.steps`.

L'unica cosa che cambia è l'altezza del `li`, e cambia **dentro lo stesso breakpoint**: a
375 il dettaglio «Fiumicino…» va su due righe, a 414 su una. È la regola delle due
larghezze applicata al contrario di come la si usa di solito — qui non ha smentito una
variante, ha impedito di inventarla.

**`.steps-vertical` non ha nessuna regola CSS in tutto il kit** (core, bootstrap,
bootstrap-theme, cerca, myposte, milano-cortina, slick ×3, posteid, più `.scss` e `.js`).
È semantica pura: il verticale lo fa già `flex-direction: column`.

### Cosa si vede e cosa no

- Il pallino ha la **cifra nel markup e invisibile nel render**: `text-indent:-9999px` la
  porta a x ≈ −4965 (misurata con un `Range`). Non è modellata, ed è la scelta giusta:
  la fedeltà è di **resa**.
- `.steps::before` dipinge un tratto blu a piena altezza che **non si vede mai**: i
  `li::before` lo coprono al pixel. Provato campionando la colonna 8–12 sull'ultima voce:
  #FFFFFF puro. Non modellato.
- Il pallino `active` **lampeggia** (`@keyframes blink`, `core.css:923`) e al 50% diventa
  bianco, cioè graficamente identico a `passed` — ma solo se non è il primo figlio.
  Modellato lo stato a riposo, disco pieno blu, e scritto nella descrizione.
- `li:last-child::before` **vince su `.passed`** e dipinge il tratto di **bianco**: non lo
  nasconde. Per questo `ultimo` è un asse e non un booleano di visibilità — il kit dipinge
  qualcosa, e su un fondo non bianco si vedrebbe.

### Il difetto che ho trovato addosso a me stesso

Il `margin-top: -2px` di `.step-desc` sembra una correzione ottica e basta. Fa **due**
cose, e la prima l'avevo persa: **accorcia il contenuto di 2px**, il che si vede solo
quando il testo va a capo e supera la `min-height: 70`. Le mie prime due voci lunghe
erano alte **80 contro 78** del kit.

Il censimento me l'ha detto — `contentH: 72` dove il kit dà 70 — e l'avevo letto senza
capirlo, perché le *altezze delle voci* erano tutte 78 in una lettura sporca fatta nella
stessa call della scrittura. **Una verifica che condivide la call con la scrittura non è
una prova**: la stessa riga letta in una call pulita dava 72.

Reso con **due meccanismi diversi**, perché il difetto era doppio: l'accorciamento con un
`itemSpacing` di **−2** fra desc e detail (Figma i gap negativi li fa, i margini negativi
no), la centratura ottica abbassando di 2 il pallino e il tratto. Risultato: **altezze
identiche al kit per qualunque numero di righe** (78 sia a 1+1 sia a 1+2 righe) e rapporto
pallino↔desc identico. Residuo dichiarato in descrizione: pallino, tratto e desc stanno
2px più in basso rispetto al bordo superiore della voce — il **passo fra i pallini**, che
è ciò che si vede in una lista, è identico.

> **Un margine negativo in CSS non è mai solo posizione.** Sposta *e* accorcia, e i due
> effetti si vedono in condizioni diverse: la posizione sempre, l'accorciamento solo
> quando il contenuto supera la misura minima. Chi lo riproduce con un solo meccanismo ne
> perde metà, e perde quella che si manifesta di rado — cioè quella che nessuno troverà.

### Come è fatto

`.atom/steps/item` (**11666:3035**), 6 varianti: `state = default | active | passed` ×
`ultimo = true | false`. Due assi ortogonali, due domande indipendenti («in che stato è il
passo» / «è l'ultimo»), non sei esiti enumerati. Property TEXT `desc` e `detail`.

Auto-layout ovunque: la voce è una colonna con padding `0/0/8/40` (il `margin-left: 2.5rem`
di `.step-content` è reso come padding del `li`, che non dipinge — quindi è legittimo),
contenuto con `minHeight 70`, e **tratto e pallino in `layoutPositioning: 'ABSOLUTE'`
dentro il genitore auto-layout**, non in un genitore senza layout. Il tratto ha
`constraints.vertical = STRETCH` e sborda di 2px sotto: è così che la rotaia resta continua
fra una voce e l'altra. Sulle tre varianti `ultimo=true` l'inset inferiore è 0, così
`absoluteRenderBounds` non mente (600×468, uguale al box).

Tutti i colori legati a token semantici: `color/neutral/80`,
`color/interaction/default/{background,border}/enabled`, `color/display/surface/default`,
`color/text/default`. Tipografia sugli **stili** `body/medium/strong` e
`body/medium/regular`, non su binding per nodo. Nessun letterale.

`steps` (**11668:221**) è il contenitore pubblico: colonna gap 0 con le sei voci
dell'esempio del kit, testi verbatim.

### Cancello

Firma geometrica riletta in call separata: 6 varianti a 78, contenuto a 70, pallino
20×20 con anello 4 inside (scansione pixel del kit: `6|4|12|4|6`), tratto 4 a x=8, tutti i
fill legati e nessun letterale. Screenshot a scala 1 del componente vero confrontato col
render del kit: coincidono, comprese le tre forme del pallino e l'assenza del tratto sotto
l'ultima voce.

Ordine della tavola, ai due livelli: la colonna della sezione Progress era **`FIXED` a 1756
con il contenuto che ne usciva di 32** già da prima — messa ad `AUTO`; e `steps` era
rimasto `FIXED` a 10 perché **`resize()` congela il modo**, con 468px di contenuto fuori
dal box. Dopo: pagina a `(0,0)`, tre sezioni in fila a `y=0`, gutter 200, margini
`80/80/80/80` su tutte e tre, zero sovrapposizioni, zero materiale sciolto, sfondi
uniformi.

Code Connect: `code-connect/feedback/steps.figma.ts` e `atom-steps-item.figma.ts`, con le
quattro divergenze registrate (manca il numero del passo, manca il testo per screen
reader, `ultimo` non ha controparte nel markup, la data non è separabile dal luogo).
`figma connect parse` passa su tutti e 273 i documenti.

---

## Ventiquattresimo atto (01/08): `.btn-filter`, dove la diagnosi aveva ragione e i numeri no

Indagine, non esecuzione: chiude con una **decisione umana**, non con una scrittura.

`CENSIMENTO.md` §"Tre difetti veri" dava `.legacy/accordion-header/search/parent` come
componente vivo coi colori di una classe morta, **con 191 istanze da migrare**. Riverificato
punto per punto:

1. **`.btn-filter` è morta — confermato** su tutte e nove le fonti. Esiste solo in
   `core.css:10024` e `_base-element.scss:2649`. Zero markup, zero showcase, zero JS
   (nessuno stato dinamico: `buttonToggle()` in `utilita.js:885-902` tocca `.btn-card`, non
   questa). La prova decisiva è **per valore**: su 9 pagine di produzione × 2 larghezze × 2
   stati, l'unico elemento che rende `#eef0ff` in tutto il kit è la pista di
   `.progress.progress-rounded`. La coppia `#eef0ff`+`#0047bb` non compare **mai**. Il
   token invece è sano (`$color_primary_95`, usato da `.progress`, `.segments`,
   `.select-cyan`): non si tocca.
2. **Le 191 istanze non sono del difetto.** Censite con due metodi indipendenti
   (`ComponentNode.instances`, che **vede i ghost**, e `findAllWithCriteria` su tutte le 17
   page, che non li vede): il *parent* ha **5** istanze, di cui **una sola su una page
   viva**; le 191 sono le istanze del **figlio** su Backup, e il figlio è ancorato bene
   (`.panel-group-accordion`) e non ha niente da migrare. Il costo vero del difetto è
   **1 istanza, non 191**.
3. **Il parent non è fedele nemmeno alla classe morta.** Iniettando `.btn-filter` nel DOM:
   52 di altezza, padding 2/24, line-height 38, gap 4 — contro 48 / 12-16 / 20 / 8 del
   componente Figma. Coincidono solo i due colori e il raggio. **Correggere i colori sul
   posto lo renderebbe fedele a niente.**
4. **La sua unica istanza viva non è né un filtro né un accordion.** Sta su Section, dentro
   `abstract/myposte-conti` variante `breakpoint=xs-2` — **una variante su cinque**, che è
   già di per sé un'incoerenza dentro il set — con testo sovrascritto «Conto BancoPosta
   000393234» e icona swappata a un chevron. È un **selettore di conto**, che nel kit
   (`conti.shtml`) è `a.link-lever`: pillole 253×31.27, raggio 30, 14/29, attiva
   `#0047bb`/bianco, in scroll orizzontale. **E `.link-lever` non ha una famiglia Figma** —
   le tre famiglie che citano `lever` modellano l'altro `lever` (`.switch`/`.toggles`).

> **Un conteggio di istanze è una misura del *componente che hai interrogato*.** Le 191
> erano vere e riguardavano il figlio, che sta bene; attribuite al padre facevano sembrare
> «grosso» un difetto che costa una istanza. Prima di dimensionare un lavoro sul numero di
> consumatori, chiedi **di chi** sono, e con un metodo che veda i ghost — `ComponentNode.instances`
> li vede, `findAllWithCriteria` no, e la differenza fra i due conteggi è essa stessa un dato.

**Raccomandazione: ritirare il parent, non ripararlo.** Tre istanze su Backup e una dentro
un ghost muoiono da sole. L'unica viva richiede una decisione umana fra: (a) toglierla da
`xs-2` — più fedele, costo 1, ma `xs-2` potrebbe essere una proposta voluta; (b) swap su
`.atom/button-group/chip/single`, accettando lo scarto `<a>` vs `<input>`; (c) costruire
`link/lever` ancorato a `core.css:5913`, che chiuderebbe anche un buco di copertura.

Per il toggle +/− vivo un componente **esiste già**: `link/default` (`9187:15713`) combacia
campo per campo col pattern misurato (`.btn.btn-xs.btn-default.btn-link.show-more`: hug
116×24 chiuso / 101×24 aperto, invariante ai 4 breakpoint, padding `2px 0`, raggio 0,
16/24 600, `#0047bb`, icona 24 con `margin-right 4` a sinistra) — lo stesso bersaglio
dell'atto 16.

**Difetti del kit trovati per strada**: `.link-lever` ha `padding: 0.125px 1.25rem` — `px`
dove il gemello ha `rem`. E una verifica di servizio: la voce «`link/default` è 28 dove il
kit rende 24», aperta dall'atto 16, risulta **già chiusa** dall'atto 17.

---

## Venticinquesimo atto (01/08): il ritiro, e la variante che esisteva solo per ospitarlo

Esecuzione dell'atto 24, autorizzata dall'utente. Ma il ritiro ha chiesto una decisione che
l'indagine non aveva previsto, e che si è vista solo mettendo le mani sul nodo.

### Il fatto che ha cambiato il perimetro

Ritirare `.legacy/accordion-header/search/parent` richiedeva togliere la sua unica istanza
viva, dentro `abstract/myposte-conti` variante `breakpoint=xs-2`. Diffando xs-1 e xs-2 — 17
nodi contro 16 — è saltato fuori che **non erano due breakpoint: erano due rese alternative
dello stesso selettore di conto.**

- **xs-1**: due `Link-switch` da 260×34, etichette «Conto BancoPosta 000393234» e «…000968268»,
  in una riga orizzontale larga 527 dentro un contenitore da 348 — cioè le pillole in scroll
  orizzontale, che è **quello che il kit rende**;
- **xs-2**: una barra piena 336×48 col nome del conto e un chevron — un menu a tendina, che il
  kit **non rende a nessuna larghezza** (misurato a 360/375/768/1200: invariante, sempre le
  pillole).

Togliere solo l'istanza avrebbe lasciato xs-2 come duplicato di xs-1 privo del suo unico
contenuto proprio: una variante senza ancora **e** senza motivo, che il prossimo lettore avrebbe
usata credendola uno stato reale. Il perimetro giusto era la variante intera.

> **Il costo di una rimozione non si legge sul nodo che rimuovi, ma su chi lo ospita.** La
> domanda «quante istanze ha il componente da ritirare» aveva risposta 5, e sembrava tutto lì.
> La domanda che contava era **perché quell'istanza sta lì**, e la risposta ha spostato il
> lavoro da un componente legacy a una variante di un componente pubblico vivo.

Il dato che ha reso la decisione facile: **xs-2 aveva una sola istanza, su Backup, dentro un
frame chiamato `breakpoint=breakpoint5`** — che non è un breakpoint. Chi l'ha disegnata ha
dovuto inventarsi una quinta colonna per mostrarla: l'incoerenza era già scritta nel nome.

### Cosa è stato fatto

1. **Eliminata la variante `breakpoint=xs-2`** di `abstract/myposte-conti` (4028:131786), con
   guardia: aborta se dentro non c'è esattamente l'istanza legacy attesa, per id.
2. **Rinominata `breakpoint=xs-1` → `breakpoint=xs`**: senza la gemella il suffisso non
   discrimina più niente, e i breakpoint del kit sono quattro. Il set espone ora
   `lg | md | sm | xs`.
3. **Ritirato il set `.legacy/accordion-header/search/parent`** (2711:35821), con guardia che
   **aborta se anche una sola istanza sta su una page viva** — controllo eseguito dallo script
   stesso, non a mano, così non può divergere dalla scrittura.
4. Rifilate le sezioni **Abstract** (−456) e **Footer** (−50) su Section, tornate a margine 80.
5. Lato codice: cancellato `legacy-accordion-header-search-parent.figma.ts`; aggiornati
   `abstract-myposte-conti.figma.ts` (enum a 4 valori, divergenza 2 chiusa, divergenza 5
   ridotta a tre dipendenze esterne), i due template di pagina che lo risolvevano, e il
   `.figma.ts` del figlio. `figma connect parse` passa su **272** documenti.

### Verifica

Firma geometrica (checksum sull'albero completo, nodi + box) delle 5 varianti **prima**,
riletta **in call separata dopo**: le 4 superstiti **identiche al checksum** — `lg` 3005629043,
`md` 3163487418, `sm` 1364353737, `xs` 1292316085 — nessuna si è mossa di un pixel. Cancello
d'ordine su Containment e Section: origine `(0,0)`, fila unica, gutter 200, zero materiale
sciolto, zero sovrapposizioni, margini 80 su tutte le sezioni tranne due preesistenti a 80,2 e
80,4.

### Due cose che il ritiro ha insegnato

**Il set ritirato non è cancellato: è un ghost.** `getNodeByIdAsync` lo risolve ancora,
`removed: false`, `parent: null`, **5 istanze residue** — 3 su Backup, 2 dentro main ghost. È
esattamente il comportamento documentato: un main resta vivo finché qualcosa lo referenzia, e
muore con Backup. Dirlo è diverso da dire «cancellato», e la differenza è verificabile.

**Un `absoluteRenderBounds` nullo spiega un numero che non torna.** Il contenitore «Legacy —
fuori dal DLS» risultava alto **100 con dentro un figlio da 172** e `primaryAxisSizingMode:
AUTO`: tre valori che non possono essere veri insieme. Non era uno sbordamento e non era un
layout da forzare — il frame ha **`visible: false`**, e Figma non impagina ciò che non
renderizza, quindi la dimensione era ferma da quando la corsia è stata nascosta. La firma è
`absoluteRenderBounds === null` mentre `absoluteBoundingBox` risponde ancora.

> **Prima di «correggere» una geometria incoerente, chiedi se quel nodo renderizza.** Un numero
> fermo dentro un sottoalbero invisibile non è un difetto: è il prezzo, documentato, di non
> impaginare ciò che non si vede. L'ho forzato lo stesso — ora è coerente — ma la diagnosi
> «sbordamento» era sbagliata, e sarebbe rimasta sbagliata anche a fix riuscito.

### Cosa resta aperto, e non l'ho fatto

**`.link-lever` non ha una famiglia Figma.** Oggi la variante `xs` disegna il selettore con
istanze di `Link-switch`, che è di **libreria esterna**. Misure pronte per costruirla
(invarianti a 360/375/768/1200): pillola **253 × 31.27**, raggio 30, `14px/29.008px 600`,
padding `0.125px 20px`, attiva `#0047bb` su bianco / non attiva bianco con bordo 1px `#0047bb`,
`white-space: nowrap`, dentro `.scroll-content-x`. È scritto nella divergenza 4 di
`abstract-myposte-conti.figma.ts`.

---

## Ventiseiesimo atto (01/08): Backup dichiarata inesistente, e cosa resta in footer lo stesso

L'utente ha deciso di cancellare la page **Backup** e ha chiesto di trattarla come se non
ci fosse. Prima di approfittarne, una lettura sola — **non per salvare Backup, per sapere se
qualcosa di vivo è parcheggiato lì dentro**: 27 main risiedono su Backup, con 11 istanze
complessive, e **nessuno di loro ha un solo consumatore fuori da lì**. Cancellare la page non
tocca niente di vivo.

### La lista degli orfani non è una lista di cose da cancellare

Censiti i main che, sparita Backup, resterebbero senza nessun consumatore: **35**. Ed è
proprio qui che il numero inganna, perché in quell'elenco ci sono `pagination`, `select`,
`Card/picture/default`, `tab/tab`, tutti gli `abstract/*`, `banner-campaign`, `outcome`.

> **Un componente di libreria è *fatto* per avere zero istanze**: sono i consumatori a
> piazzarlo, e in un file che documenta un design system i consumatori stanno nelle pagine di
> esempio, non nella libreria. «Zero istanze» non è mai stato il motivo per cui quei
> componenti esistono, quindi non può diventare il motivo per cui muoiono. Il criterio resta
> **l'ancora nel kit**, e il censimento aveva già stabilito che nessuna famiglia su 199 è
> ancorata esclusivamente a materiale morto.

Quello che la morte di Backup smaschera davvero è un'altra cosa: i componenti tenuti in vita
da **una ragione scritta che ora è falsa**. Sono tre, e lo dicono da sé nella descrizione.

- **`.atom/main-menu-item`** — «Non più usato dal set `header` rifatto, **ma ha istanze vive
  (64 binding di `component/header/menu-icon/bg` censiti su Navigation, Pagine di esempio,
  Backup, sandbox)**». Misurate: **0 vive, 7 dentro ghost.**
- **`.atom/top-menu-action`** — «Non più usato dal set `header` rifatto. **Verificare le
  istanze prima di ritirarlo.**» Verificate: **0 vive, 17 dentro ghost.**
- **`.legacy/accordion-header/search/child`** — «**Resta perché ha istanze vive**; il ritiro
  va concordato e annunciato.» Misurate: **0 vive**, 191 su Backup, 140 dentro ghost.

> **La prima è la lezione delle «191 istanze», di nuovo e in forma più pura: 64 *binding di
> una variabile* non sono 64 *istanze di un componente*.** Sono due popolazioni diverse
> contate con due strumenti diversi, e la frase che le equipara ha tenuto in vita un
> componente per settimane. Quando una descrizione giustifica una decisione con un numero,
> **chiedi di che cosa è il numero** prima di ereditarlo.

Ritirati tutti e tre, con guardia che aborta se anche una sola istanza sta su una page viva —
eseguita dallo script, non a mano. Rimossa anche la corsia «Legacy — fuori dal DLS», rimasta
vuota: una corsia vuota è materiale che qualcuno riempirà per sbaglio.

### I due che restano, e perché l'ancora da sola avrebbe sbagliato

`.atom/accordion-header/VOL/open/true` e `.atom/accordion-header/closed/lg` sembravano il
quarto e quinto caso: zero istanze vive, nomi con stato e breakpoint cablati dentro, e
**un'ancora identica a quella della famiglia viva** — `.building-blocks/accordion/item` cita
`presentation=pills -> .panel-group-pills .accordion-toggle (core.css:9682-9765)`, cioè la
stessa classe, le stesse righe, lo stesso markup (`vol-01.shtml`). Per ancora, doppioni.

Poi il confronto **strutturale**: i due atomi contengono una `Check Icon`
(`dettaglio/010a-check-m`) — la spunta di validazione dello step wizard completato, che nel
kit è `.icon-success`. Le tre varianti pills della famiglia viva contengono
`Toggle / Label / Indicator / Icon library mask / Vector / Semantic color / Content`: **la
spunta non c'è.**

> **Stessa ancora non vuol dire stessa copertura.** L'ancora dice *quale pezzo di kit* un
> componente modella; non dice *quanto* di quel pezzo. Due famiglie possono citare la
> medesima riga di CSS e coprire stati diversi della stessa classe — e chi cancella sulla
> base del solo confronto di ancore butta via l'unico modello di uno stato reale. Il
> confronto che decide è quello dei figli, non quello delle descrizioni.

Quindi **restano**, e ne esce una voce nuova: `.building-blocks/accordion/item` **manca
dell'asse di validazione** dello step wizard (`.icon-success`). Non è una cancellazione, è un
📐 da estendere.

### Esito

Cancello d'ordine su Navigation e Containment dopo i ritiri: origine `(0,0)`, fila unica,
gutter 200, zero materiale sciolto, zero sovrapposizioni, margini 80 (unico scarto 79,93 su
Tabs, preesistente). Lato codice: rimossi i tre template dei ritirati e neutralizzati i
riferimenti pendenti nei quattro `header-*.figma.ts` e nei due template di pagina, con la
ragione scritta accanto invece di una risoluzione che sarebbe silenziosamente andata a vuoto.
`figma connect parse` passa su **269** documenti.

---

## Ventisettesimo atto (03/08): tre `square-controls`, un solo contratto — ma non due soli assi

Il gate B-02 ha confermato la fusione e corretto il modello proposto dallo studio. `lg` e
`sm` non sono taglie del componente: `.square-control` occupa il 100% della colonna e la
misura appartiene alla griglia Bootstrap. Il rapporto è invece strutturale, perché il kit
applica `.ratio-2-1` alla card. La lettura del markup ha aggiunto un terzo asse necessario:
le tessere 4:3 sono radio (`selection=single`), mentre le 2:1 sono checkbox
(`selection=multiple`).

Creato il set canonico **`square-control` (`11753:16908`)** con quattro varianti, non otto:

- `state=default|selected, ratio=4-3, selection=single`, 168×126;
- `state=default|selected, ratio=2-1, selection=multiple`, 256×128.

La matrice resta volutamente sparsa: il file non documenta `4-3/multiple` né
`2-1/single`, quindi crearle sarebbe copertura inventata. I cloni conservano i binding
tipografici e colore (`VariableID:11155:*`, `VariableID:10858:40`) e le istanze icona già
usate dai sorgenti.

Solo dopo il controllo strutturale e lo screenshot sono usciti dalla tree, tutti a zero
consumatori, `square-controls/lg` (`2128:1637`), `square-controls/sm` (`2128:1645`) e
`square-controls/ratio-2-1` (`2128:1661`). Come per `tab/mobile`, l'API continua a
risolverne gli ID come ghost `parent:null`: non sono più nel canvas né nel container, ma
non vengono dichiarati hard-deleted. Lo screenshot del set prima e dopo il ritiro è
byte-identico (`sha256 204b16e0bfc5036ea4f58e64a66339072e63000d6f5b65ba786a6e3da006db40`).
La page Input conserva cinque sezioni, zero nodi top-level sciolti e zero sovrapposizioni.
I tre template Code Connect sono confluiti in `code-connect/input/square-control.figma.ts`:
`state` emette `checked`, `selection` sceglie `radio|checkbox`, `ratio` emette soltanto
l'override `.ratio-2-1`; l'ordine `input ~ .square-control-button` resta quello richiesto
dal selettore CSS.

---

## Ventottesimo atto (03/08): `media-wizard` smette di possedere il proprio contenitore

Il gate A-04 ha confermato che le otto varianti del vecchio `media-wizard` (`2743:32802`)
modellavano due carrier DOM diversi. Titolo, testo, CTA e illustrazione appartengono a
`.media.media-wizard`; sfondo, padding, bordo, ombra e comportamento xs appartengono invece
a `.main-pills > .main-pills-wrap`. Anche le divergenze visive seguivano quel confine: la
variante accent conservava bordo e ombra che `.main-pills-clear.bg-cyan` rimuove, mentre la
default xs conservava una card che `.main-pills-xs-basic` rende trasparente.

La migrazione separa quindi i proprietari senza duplicare il contenuto:

- `media-wizard` (`11760:2736`) è content-only, con quattro varianti
  `breakpoint=lg|md|sm|xs` e la property `has-button` preservata;
- `main-pills` (`11765:3880`) ha otto varianti `tone=default|accent` × quattro breakpoint e
  una property `SLOT Content`; le otto composizioni di default usano istanze del nuovo
  `media-wizard`;
- il set sorgente aveva zero consumatori ed è uscito dalla tree solo dopo il gate; l'API lo
  risolve ancora come ghost `parent:null`.

Il primo render ha fatto emergere due residui del monolite: gli slot avevano fill bianco e i
main content conservavano `minWidth/maxWidth`, perciò non potevano rifluire dentro il padding
del wrapper. Rimossi entrambi i vincoli, tutte le istanze coincidono con la larghezza dello
slot; la xs accent rifluisce a 304×318 senza tagli e la xs default resta 336×294,
trasparente come il CSS. La board `applicative` resta ordinata, senza overlap né loose node.

Code Connect segue lo stesso confine: `main-pills.figma.ts` interpola `getSlot('Content')`
nel wrapper e `media-wizard.figma.ts` emette soltanto il media object. Il parser passa senza
introdurre API estranee al formato parserless del repository. Rimangono a backlog le property
testuali e `image-size`, già divergenze dichiarate del contenuto e non responsabilità del
wrapper.

---

## Ventinovesimo atto (03/08): due ritagli Figma tornano a essere un solo `<picture>`

A-05 partiva da due componenti: `.atom/pill-showcase/image/verticale` (`8775:197794`) e
`.atom/pills-showcase/image/estesa` (`8775:197797`). Nel DOM non sono due elementi: sono le
source desktop e mobile dello stesso `<picture>`. Il gate ha però impedito un merge
meccanico, perché i consumer reali erano otto carrier diversi: sei istanze dei due atomi e
due frame raw, tutti annidati nelle varianti di `pill-showcase` (`645:11491`).

Il controllo col kit ha trovato anche una divergenza più importante della duplicazione. Le
varianti sinistre devono usare `pills-showcase-01a/01b`, le destre `02a/02b`; Figma usava
invece l'asset 01 su entrambi i lati. Importati i due asset 02 originali e creato il set
canonico **`.atom/pill-showcase/image` (`11777:62`)** con dodici varianti:

- `asset=01|02` sceglie la coppia di immagini del lato;
- `preview=desktop|mobile` sceglie soltanto il ritaglio mostrato in Figma;
- `focus=top|center|bottom` governa il crop e viene esposto dall'istanza annidata al parent.

Tutte le otto varianti del parent sono state ricablate: left → asset 01 e focus bottom,
right → asset 02 e focus top; lg/md/sm → preview desktop, xs → mobile. I due frame raw di
sm/right e xs/left sono diventati istanze come gli altri sei casi. Il render prima/dopo
mantiene esattamente le dimensioni del set parent (1220×3446) e di ciascuna variante, ma
corregge il contenuto destro e il focus previsto dal kit. L'atomo canonico ha otto consumer,
zero carrier raw e la board Section non ha overlap.

Solo dopo questi gate i due sorgenti a zero consumer sono usciti dalla tree; l'API li
risolve come ghost `parent:null`. I due Code Connect legacy sono confluiti in
`atom-pill-showcase-image.figma.ts`, che emette il solo `<picture>` con entrambe le source.
Il parent ora possiede `picture-wrap-left|right`, il wrapper testo speculare e la classe
`mode-img-*` letta dal focus annidato, eliminando gli hardcode precedenti. Il parser passa.

---

## Trentesimo atto (03/08): `outcome` torna ad avere una sola uscita configurabile

Il set `outcome` (`2438:28389`) aveva quattro varianti di breakpoint e zero consumer, ma
esponeva tre booleani CTA. `has-cta-h` e `has-cta-v` erano indipendenti; sul solo xs
controllavano due gruppi diversi ed erano entrambi `true` per default. Il campione mostrava
quindi due coppie di pulsanti una sotto l'altra, mentre Code Connect produceva lo stesso
`p.btn-container.btn-container-center` per entrambi.

Il gate source-first ha ristretto la correzione al contratto realmente pubblicato. L'include
`pills-light-genericform-esito.html` contiene un solo carrier CTA orizzontale e il repository
possiede soltanto l'illustrazione `form-esito-confirm`; non sono stati inventati né una nuova
utility verticale né uno stato immagine negativo.

`has-cta-h` è stata rinominata **`has-cta`** e collegata all'unico `Button Group` di tutte le
varianti. Solo dopo il nuovo collegamento sono stati rimossi il gruppo verticale xs
(`2758:34878`) e `has-cta-v`. `has-secondary-button` resta perché il carrier CSS supporta più
azioni nello stesso contenitore.

La verifica separata trova una sola CTA per variante, zero overlap e zero overflow. Le
geometrie lg/md/sm restano 770×446, 642×470 e 616×470; xs rifluisce da 336×674 a 336×526.
Una mutation probe temporanea con `has-cta=false` ha nascosto il gruppo su tutti e quattro i
breakpoint e ridotto le altezze delle istanze; il frame di prova è stato poi rimosso e il
censimento è tornato a zero consumer. Code Connect legge ora soltanto `has-cta`, oltre a
`has-secondary-button` e `breakpoint`.

---

## Trentunesimo atto (05/08): la famiglia toggle misurata dalla demo, e i quattro vocabolari

Secondo lotto del **ciclo di fedeltà demo** aperto dalla direttiva del 04/08 (Box-Rack era
il primo). Perimetro: le sei famiglie della catena toggle sulla page Input — `toggle/group`,
`toggle/boxed-group`, `toggle/single/switch`, `toggle/single/checkbox-radio`,
`toggle/element/switch`, `toggle/element/checkbox-radio` — di cui **quattro sono
solo-demo**, cioè misurabili unicamente su `ui-elements-form.shtml`.

### La misura, prima del disegno

`scratchpad/kit-misure-toggle.md`: 31 esemplari × **otto larghezze** (375·414·768·900·992·
1100·1200·1400), stati forzati via CDP **e** con mouse reale, scansione pixel a 4x per il
sub-pixel. Fatti da non ri-derivare:

- **il kit ha cinque forme, non tre**, e due condividono la classe `.lever` senza essere la
  stessa cosa: nello switch `.lever` è la pista 36×16, nella pillola filtro è il corpo
  intero della pastiglia. **Il discriminante è l'antenato, non la classe**;
- **niente della famiglia varia col breakpoint.** L'unica regola di modo è di Bootstrap e
  riguarda il contenitore (`.form-inline .control-label` a ≥768). Le altezze del `.box-rack`
  che cambiano a xs sono **riflusso**, non regola: 375 = 414 e 768 = 900;
- **hover e active non esistono** su radio, checkbox, boxed e switch; `grep ':hover'` su
  tutti i CSS del kit dà **due sole righe**, entrambe della pillola;
- il segno di radio e checkbox è **18×18 nella stessa posizione (5,0 / 7,1)**; pallino
  Ø5,4 (= 18 × `scale(.3)`), spunta resa 10,5×7,75, raggio della casella **4**;
- **lo spazio a sinistra del testo è il `padding-left: 36` del label**, non un gap: il testo
  su due righe rientra di 36 invece di allinearsi al segno.

### Le sette correzioni, e la firma dell'errore

| | difetto | il kit |
|---|---|---|
| 1 | raggio della casella checkbox **2,667** | **4** (`core.css:5468`) |
| 2 | fondo **`#FFFFFF`** sul non selezionato | **trasparente** — invisibile su pagina bianca, **visibile dentro `.box-rack` selezionato** (`#F2F8FF`) |
| 3 | disabled `#F0F0F3` / bordo `#E2E2E6` / segno `#E2E2E6` | **`#E2E2E6` / `#C6C6C9` / `#C6C6C9`** |
| 4 | pallino **6** | **5,4** |
| 5 | spunta **12×9** | **10,5×7,75** a (2,25 / 3,5) |
| 6 | pomello «on» dello switch **22px** (stroke `OUTSIDE`) | **20** con `border-box` — e il gemello «off» era già a 20 |
| 7 | `opacity: 0.30` sulle due varianti disabled dello switch | **non esiste** |

> **Il difetto 3 non erano quattro sviste, era una sola.** Tutti e quattro i valori
> sbagliati stanno **un gradino più chiaro** del kit sulla stessa rampa. La firma vale più
> dei numeri: dice che la correzione è una, e dice dove cercarne altre.

> **Il 6 l'ha trovato il set diffato contro se stesso.** Due pomelli identici per contratto,
> uno con lo stroke fuori e uno dentro: 22 contro 20. **Un'incoerenza fra fratelli è un
> segnale più forte di qualunque valore assoluto**, perché per vederla non serve nessun
> riferimento esterno — e qui ha detto anche *quale* dei due era giusto, perché il CSS ha
> `box-sizing: border-box` e uno solo dei due lo rispettava.

> **Il 7 è il difetto che un CSS letto in fretta produce.** Le regole che spengono pista e
> pomello **ci sono, e sono commentate** (`core.css:6040-6051`): resta solo
> `[disabled]:checked + .lever:after → #4270E4`. Uno switch **spento e disabilitato è
> pixel-identico a uno spento**. L'opacità 0,30 non è un valore sbagliato: è uno stato
> inventato.

### `warning` non era una variante inventata: era l'errore chiamato con un altro nome

La voce in `PIANO.md` diceva «`toggle/single/checkbox-radio`: `warning` — nessuna classe nel
DLS, da implementare o rimuovere». Guardando cosa **rende**, la variante istanziava
`enabled error` dell'atomo e dipingeva `#BA1B1B` con i token `color/feedback/*/error`; e il
kit ha `.form-check.has-error` (`core.css:5417-5424`, `5510-5517`). Non c'era niente da
rimuovere: c'era da **rinominare**.

> È la stessa forma dell'atto 24 e di Box-Rack: **prima di cancellare, chiedi cosa
> renderizza.** Una lista di «varianti senza classe nel kit» costruita sui *nomi* propone
> cancellazioni; la stessa lista costruita sulla *resa* propone rinomine — e le due
> conclusioni sono opposte sullo stesso dato.

Ne è uscito un vocabolario solo su tutta la catena — `state = enabled|disabled|error`,
`selected = true|false` — dove prima c'erano **quattro nomi per due domande**
(`enabled|disabled|enabled error`, `active|disabled|warning`, `default|disabled`, e
`selected=true/false` contro `selected=on/off` contro `selection=on/off`). Le 25 rinomine
non hanno rotto nessuna delle 12 + 8 istanze annidate, verificate in call separata.

### Il bordo del boxed non sta sulla card

`.box-wrap::before` è `width: 100%` **del padding-box di `.box-rack`** — l'unico antenato
posizionato — non di `.box-wrap`: @1200 misura **1088×120** mentre `.box-wrap` è 1056×88.
E su `.box-recommended` la card tiene un bordo **1px trasparente**, quindi lo strato è
**inset di 1px** e il contenuto rientra di **17**, non di 16.

Modellato com'è: un figlio assoluto `box-wrap::before` con `constraints: STRETCH`, e lo
stroke tolto dal frame. Le quattro combinazioni ora sono quelle del kit — niente / blu 2px /
giallo 1px / blu 2px — e **da selezionato il giallo sparisce**, perché la regola del checked
(`:5564`) batte quella del recommended (`:5576`) per specificità benché venga prima nel file.

> **Il contenitore di riferimento di un `::before` assoluto non è il genitore.** È il primo
> antenato posizionato, e può essere due livelli sopra. I 32px che «non tornavano» erano
> questo.

Con lo stesso passaggio: la descrizione era legata a **`color/neutral/0` = `#000000`** dove
tutto il kit usa `#1A1C1E`; i loghi di pagamento rientravano di **32** invece di 36, mentre
nel kit stanno nello **stesso** `<div class="ms-5 ps-1">` della descrizione; e l'etichetta
era regular dove `core.css:5580-5583` la vuole **600** — e nel boxed quella stessa regola è
anche ciò che impedisce all'errore di arrossare il testo.

### `toggle/group`: cinque righe fisse dove il kit ne ripete N

Ricostruito come **componente unico** (`11951:1027`) con `SLOT Items`, property TEXT `label`
e `group-name`, e **senza asse `type`**: un gruppo misto radio+checkbox non esiste, e il
tipo lo scrive solo l'atomo. Il vecchio set (`5154:206384`, 2 varianti) è stato ritirato con
guardia sui consumatori — zero, verificati e con l'abort dentro lo script. Passo fra due
righe **38**, misurato: 28 di riga + 10 (4 di `margin-bottom` del label e **6 di discesa
della riga inline**, che non è un valore da modellare ma va sommato).

> **Il difetto si vedeva solo dal lato codice.** Il template Code Connect risolveva **quattro**
> righe per id perché il disegno ne aveva cinque: la quinta non veniva emessa, e nessuna
> verifica lato Figma poteva accorgersene. Le divergenze scritte nei template sono un
> backlog vero — tre delle quattro voci di `toggle-group.figma.ts` si chiudono qui.

### Due trappole nuove

1. **`createSlot` è un metodo del `COMPONENT`, non del global `figma`.** `figma.createSlot`
   non esiste e l'errore lo dice; la strada la trova solo l'ispezione del prototipo
   (`compSlotish` sul nodo). Registrata nella skill.
2. **Un rettangolo grigio dentro il pomello non era spazzatura: era una maschera.**
   `isMask: true` e `absoluteRenderBounds: null` — che è anche la firma di ciò che non
   renderizza. Il censimento lo dava come fill `#E2E2E6` visibile dentro un cerchio blu.

E due dal lato misura, che valgono oltre questo lotto:

3. **Una transizione fa misurare un fotogramma.** La prima passata dava `#E2E2E7` invece di
   `#E2E2E6` e `left −0,348` invece di `−1`: valori intermedi, **tutti plausibili**. La
   firma era che gli stessi numeri comparivano in colonne senza niente in comune — cioè in
   ogni riga *subito dopo* un cambio di stato.
4. **Un «non esiste» ottenuto con uno strumento che non ha attivato nulla non è una prova.**
   `CSS.forcePseudoState` basta per `:focus` e **non** per `:hover`: avrebbe fatto concludere
   che l'hover non esiste nemmeno sulla pillola, dove invece esiste. Serve un **caso positivo
   di controllo** prima di fidarsi di un negativo.

### Cancello

Board `Input` verificata in call separata **dopo** le scritture: page da (0,0), cinque
sezioni a `y=0`, gutter 200, margini **80/80/80/80** su tutte (la sezione `Toggles` ne aveva
**1212** in basso, residuo del ritiro `square-controls` del 03/08), zero sovrapposizioni,
zero materiale sciolto, sfondi uniformi. Screenshot a scala 1 del contenitore confrontato
col contratto misurato. `figma connect parse` esce 0 su **262** template, i sei toggle
registrati e `toggle/group` sul nodo nuovo.

### Cosa resta aperto, dichiarato

- **disabilitato + errore**: il kit lo rende (`.form-check.has-error` con l'input `disabled`),
  la matrice Figma ha `state` come asse unico e non può esprimerlo. Servono due assi.
- **`toggle/boxed-group` non ha la property dell'etichetta principale** (solo il sottotitolo):
  il testo vive nell'istanza annidata, e il template emette un segnaposto.
- **bordo e segno disabled** sono legati a `color/neutral/80` e non a un token di ruolo:
  `interaction/default/border/disabled` vale `#E2E2E6`, cioè il colore del **fondo**. O il
  token di ruolo è sbagliato per questa famiglia, o ne manca uno.
- **`.link-lever` e `.switch-round`** non hanno una famiglia Figma (misure pronte nel file).

---

## Trentaduesimo atto (05/08): l'upload, e il gemello che non era quello scritto

Terzo lotto del ciclo di fedeltà demo. Misure in `scratchpad/kit-misure-upload.md` — 5
esemplari × otto larghezze, hover col **mouse reale**, scansione pixel a 4x.

### Il kit ha due classi di upload, e una delle due non è un upload

`.dragging-upload` (`core.css:6640`) e `.input-upload` (`core.css:6610`). La seconda **non è
un widget di caricamento**: è il **campo di testo** del kit (label flottante + `input-group`
+ addon `022a-folder-open-m`), alto 40, con quattro regole proprie di cui **tre senza resa
visibile**. Non esiste nient'altro: la ricerca per nome sul CSS dà due sole classi.

Struttura di `.dragging-upload`, e ogni strato porta **una cosa sola**: il wrapper porta i
24 sopra (**margin**) e i 24 sotto (**padding**); `.dragging-upload-percentage` porta fondo
`#F6F6F6`, **bordo 1px dello stesso colore** e raggio 6,4; `.dragging-upload-bordered` porta
il tratteggio 2px. I due `.p-3` sono **due padding da 16 distinti**, non uno da 32.

### Sei correzioni su `file-upload`

| | difetto | il kit |
|---|---|---|
| 1 | fondo `#F3F3F3` | **`#F6F6F6`**, e con un **bordo 1px dello stesso colore** — invisibile a riposo, ma è lo strato che cambia all'hover |
| 2 | raggio **8** | **6,4** (`0.4rem`), su **entrambi** gli strati |
| 3 | tratteggio **1,5** dash 7/6 | **2px**, dash **6/4** (periodo 10,00 misurato al 4x) |
| 4 | un padding da 16 e un gap da 32 | **16 + 16**, e il ritmo interno viene dai margini dei `<p>` (8 fra loro **e sotto l'ultimo**) più i `.mt-4` da 24 |
| 5 | i bottoni portano un'icona `+` | **nessuna icona**: «Carica» 114 → **86** contro gli **85,80** misurati |
| 6 | `uploading` con banda `#DAE2FF` su `#F2F8FF` | **gradiente a due stop netti** `#EEF0FF`/`#F6F6F6` al 54% — e lo shorthand inline azzera anche il `background-color` |

### `dropping` non era uno stato, e `success`/`error` non esistono

I due blocchi «Trascina» e «Rilascia» del kit sono **identici al pixel** — diff zero su 13
nodi × 40 proprietà, cambia una parola. Nel kit non esiste **nessun** handler drag&drop:
zero `drag*`, `dropzone`, `dataTransfer` in tutto il codice. La variante è stata rinominata
**`hover`**, che è l'unico stato d'interazione reso (`#EEF0FF` su fondo **e** bordo, più
`cursor: grab`), e ridipinta: prima portava `#F2F8FF`, che il kit lì non usa.

`success` ed `error` sono state **rimosse**, con la prova negativa più forte disponibile:
scansione di `color`/`background`/quattro `border-*-color`/`fill`/`stroke`/`outline` su ogni
nodo e pseudo dei sottoalberi upload cercando `#BA1B1B`, `#006D36`, `#DF7400` → **zero
occorrenze**, mentre gli stessi tre colori compaiono su **213 elementi della stessa pagina**.

> **Il controllo positivo è ciò che rende una prova negativa una prova.** Vale per i colori
> (213 contro 0 sulla stessa pagina) e vale per lo strumento: `page.hover()` sul campo
> **fallisce** con «`<label>` intercepts pointer events», e senza un caso positivo — il
> `.btn` interno che passa `#0047BB → #4270E4` nella stessa passata — quel fallimento
> sarebbe stato letto come «l'hover non esiste».

### Il gemello ghost: il numero, il nome e la larghezza erano tutti sbagliati

`CENSIMENTO.md` registrava un terzo main come *«file-upload (ghost ri-ancorato), 5 varianti,
532, 1 istanza»*. È invece un gemello di **`file-upload_small`** — 4 varianti, 392 — e teneva
**sei** istanze, cioè tutte quelle della board; il set vivo ne aveva **zero**.

Il diff strutturale ha detto anche quale sopravvive: il vivo usa `button/icon/on-light` dove
il ghost usa **`button/href`** (la famiglia in ritiro), e le icone del ghost portano ancora
il rettangolo `Bounding box #D9D9D9` dell'export vecchio. Sei istanze scambiate, **zero
differenze** su variante, box, sizing, render bounds e testi; ghost a **zero riferimenti**.

> **La guardia ha fermato un mio errore, non un problema dei dati.** Il primo tentativo
> controllava `mainComponent.parent !== null` per dire «punta a un ghost»: ma `mainComponent`
> è la **variante**, e il ghost è il suo *set*. Lo script è abortito senza applicare niente.
> È l'argomento per mettere la precondizione **dentro** lo script invece di verificarla a
> mano prima: una precondizione scritta a mano non sbaglia mai insieme al codice.

### E la scoperta che vale più delle correzioni: `file-upload_small` non ha un'ancora fedele

Non rende **nessuna** delle due forme del kit — non il box da 311, non il campo da 40 — ed è
invece una riga da 68 con disco grigio, titolo, sottotitolo e bottone icona. Le sue stringhe
(«Carica il tuo documento», «info limiti peso / tipologia file», «Errore nel caricamento»,
«24,5 MB») **non compaiono in nessun file del kit**.

Ma non è una cancellazione, ed è di nuovo la lezione dell'atto 31 al livello della famiglia:
lo stato `success` **è** qualcosa che il kit rende — la riga del file caricato,
`<li class="list-file-excel"><div class="box-rack box-cyan">` dentro `<ul class="list-file">`
(righe 718-760) — cioè **la stessa classe** della lista download già modellata da
`list/file/item` (`2250:6299`). A quella famiglia manca però lo stato con l'azione
«elimina»: `state = downloaded|ready` e basta.

> **Il risultato non è una famiglia da togliere ma un asse mancante sulla famiglia che
> stavi per promuovere** — la stessa forma che aveva salvato i due `.atom/accordion-header`
> dal ritiro (atto 26). Da fare, nell'ordine: misurare la riga caricata dal DOM, aggiungere
> lo stato a `list/file/item`, ripuntare le istanze, ritirare `file-upload_small`.

### Un difetto che esce dal lotto

Il bottone «Annulla» misura **53,06 × 36** nel kit (`.btn-xs.btn-default`: `padding: 2px 0`,
raggio 10, line-height 30) e **87 × 28** in Figma. Non è di questo componente: è
`button/text/on-light` con `Margin=none` a portarsi ~34px di padding orizzontale e
un'altezza di 28. Va corretto **sulla famiglia**, nel Ciclo Action, con la sua misura — non
qui su un dato solo.

### Cancello

Sezione `Uploads` rifilata (margine inferiore **686** → 80); page `Input` a norma su tutti i
punti, riletta in call separata. `figma connect parse` esce 0 su **262** template.

---

## Trentatreesimo atto (05/08): la modale, e un asse che non esisteva

Quarto lotto del ciclo di fedeltà demo. Misure in `scratchpad/kit-misure-modal.md` — quattro
esemplari, otto larghezze, apertura vera con Bootstrap JS e transizione esaurita.

### Quattro esemplari, tre forme, e `.modal-lg` non è una forma

| esemplare | header | dove |
|---|---|---|
| `#myModal` base | **giallo `#EEDC00`** | demo |
| `#myModalLarge` | giallo, **identico al pixel** | demo |
| `#modal-up-01` `.modal-basic` | **trasparente**, niente footer | **produzione** |
| `#loginModal` | **assente** | **produzione** |

Base e large hanno **zero differenze** su tutte le proprietà calcolate salvo la `width`.
Le forme vere sono tre, e le distingue **l'header**.

### Le due soglie sono di Bootstrap, e sono due

Censimento dal browser: **25 regole da Bootstrap, 9 dal kit, 0 da tutto il resto**. Il kit non
ha **nessuna** regola responsive sulla modale. Cambiano solo due cose, a **768** e **992**:

- la larghezza del dialog — **fluido a xs** (355@375 e 394@414, cioè `viewport − 20`), 600 da
  768; `.modal-lg` resta **600 fino a 991** e diventa 900 solo da 992;
- l'ombra del riquadro: `0 3px 9px` a xs, **`0 5px 15px` da 768**.

**A 1200 non succede niente**, e header (**70,14**) e footer non si muovono di un pixel a
nessuna delle otto larghezze.

> **Un asse variante che non discrimina niente è peggio di un asse mancante**, perché *sembra*
> copertura. `.atom/modal-header` aveva due varianti `breakpoint` **identiche fra loro**: il
> ritiro dell'asse non toglie niente alla libreria e toglie una domanda a chi la usa.

### Le correzioni

| | difetto | il kit |
|---|---|---|
| 1 | `.atom/modal-header` con asse `breakpoint` a 2 valori identici | **nessun asse**: 70,14 a tutte le larghezze |
| 2 | manca la riga sotto l'header | **1px `#E5E5E5`** di Bootstrap, che il kit **non toglie** — ed è dentro i 70,14 |
| 3 | titolo `26/37` | **26 / 37,1429**: i 26px sono del kit, il line-height è **derivato** dal moltiplicatore 1.42857143 di Bootstrap |
| 4 | header come auto-layout a due colonne | **titolo a piena larghezza** sotto un `float:right` — con un titolo lungo l'header cresce a 181,56 e il testo passa **sotto** l'icona |
| 5 | dialog raggio 8 e `clipsContent` | riquadro **6** (Bootstrap) e header **8** (kit), **senza ritaglio** |
| 6 | nessun bordo sul riquadro | **1px `rgba(0,0,0,0.2)`** — un nero in *alpha*, non un grigio pieno |
| 7 | ombra unica `r8 y2 #1A1C1E` | **`0 3px 9px` a xs, `0 5px 15px` da 768**, nero al 50% |
| 8 | cornice **bianca** al posto del backdrop | **`#000000` all'opacità 0.5** |
| 9 | dialog 900 a tutte le larghezze | **fluido a xs**, **600** da 768 |
| 10 | footer padding 24, gap 8 | padding **16/24** più gli 8 di `margin-bottom` del primo bottone, gap **5** |
| 11 | body senza i margini dei figli | 24 sopra l'`h3`, 8 sotto ciascun blocco → **174** invece di 134 |

> **Il difetto 5 è l'unico che rende il disegno più bello del kit, ed è comunque un difetto.**
> Header con raggio 8 dentro un riquadro con raggio 6 non ritagliato: agli angoli alti si vede
> una **falce bianca larga fino a 1,75px**, misurata riga per riga a 4x e assente sulle altre
> due forme (controllo negativo). Figma la nascondeva con `clipsContent`. La fedeltà non è
> «la resa migliore»: è la resa **del kit**, difetti compresi — e una volta riprodotta, il
> difetto è visibile a chi può correggerlo.

### Quel che il lotto non chiude, con le misure già pronte

- **manca l'asse `size = default | lg`**: `.modal-lg` non è una forma ma una larghezza con due
  soglie, e la banda **768-991**, in cui una `-lg` è larga **quanto una normale**, è la
  divergenza più probabile e la meno visibile;
- **mancano le altre due forme**: `.modal-basic` (header trasparente, niente `border-bottom`,
  `padding-bottom` 8, altezza **56,27** — ed è **l'unica** resa da una pagina di produzione) e
  la modale **senza header**;
- **il footer misura 90 invece di 92** perché i bottoni della famiglia sono alti **50** e nel
  kit sono **52**; e nel kit i due bottoni sono **disallineati di 4px** (Bootstrap azzera il
  `margin-bottom` solo sul secondo). Sta sulla famiglia bottoni — Ciclo Action — insieme al
  «Annulla» dell'atto 32: **due lotti diversi che indicano lo stesso difetto** sono un
  argomento più forte di due misure dentro lo stesso.

### Difetti **del kit** trovati misurando

1. **Il blocco dello scorrimento non funziona, per due cause indipendenti**: `overlayOff()`
   scrive `overflow: inherit` inline (`utilita.js:474-475`) **e** `html` ha
   `overflow: overlay` (`core.css:644`). Tolta la prima e rimisurato nella stessa passata, la
   pagina scorre ancora.
2. **Il trigger del `loginModal` naviga invece di aprire**: è un `<button type="submit">`, e
   Bootstrap fa `preventDefault` solo sugli `<a>`.
3. **`#modal-up-01` non è apribile dalla sua pagina**: 1 `.modal` nel DOM e **0** trigger — i
   trigger stanno in un include che nessuna pagina include.
4. I due bottoni del footer disallineati di 4px (sopra).

### Cancello

Board `Overlays` riletta in call separata: due sezioni, margini **80/80/80/80** (`Popovers` ne
aveva 201, `Modals` **−110,1**, cioè un componente fuori dai bordi), zero sovrapposizioni.
`figma connect parse` esce 0 su **262** template, col template dell'header ripuntato sul nodo
nuovo.

---

## Trentaquattresimo atto (05/08): chiudere le aperture, e una che era già chiusa

Direttiva dell'utente: **non lasciare cose aperte dietro**. Ripresa voce per voce di quanto
dichiarato aperto negli atti 31-33.

### La modale, completata

- **`form = default | lg | basic`**, e la matrice è **volutamente sparsa**: 10 varianti, non
  12. `form=lg` esiste solo a `md` e `lg`, perché **sotto 992 una `.modal-lg` è larga quanto
  una normale** — crearla a xs e sm avrebbe prodotto due varianti identiche alle sorelle,
  cioè esattamente il difetto che l'atto 33 aveva appena tolto dall'header. La sparsità
  **è** il modo in cui la matrice dice la regola del kit.
- **`form=basic`**: header trasparente senza `border-bottom` e con `padding-bottom` 8, body
  con 8 invece di 16, **niente footer**, e il contenuto dell'header che non è un
  `.modal-title` ma uno `span.kind.text-note` 16/24 `#5D5E61` — altezza **56** contro 70,14.
  È l'unica forma che una pagina di **produzione** renda davvero.
- **`show-header` BOOLEAN** per la modale di `login.shtml`, che non ha intestazione: col
  booleano a `false` il raggio 6 in alto torna a essere quello del riquadro.
- `.atom/modal-header` è tornato un set, ma su **l'asse che discrimina**: `kind = default |
  basic`. Il confronto con l'atto 33 è il punto: lo stesso componente ha perso un asse che
  non distingueva niente e ne ha guadagnato uno che distingue tre proprietà insieme.

### L'etichetta del boxed: risolta togliendo, non aggiungendo

La divergenza chiedeva «serve una property TEXT `label`». Il testo però **vive già** nel
controllo annidato `toggle/single/checkbox-radio`, che ha la sua `value`: il template ora la
legge da lì. Aggiungerne una seconda sul genitore avrebbe creato l'ennesima **property
duplicata fra genitore e figlio** — la categoria A5 di `DIVERGENZE-FIGMA.md`, che questa
sessione ha passato la giornata a ridurre.

> **Una divergenza che chiede «serve una property» va letta due volte**: a volte la property
> serve davvero, a volte esiste già un livello più sotto e ciò che manca è il collegamento.

### La voce che era già chiusa

`PIANO.md` diceva: «`link/lever` costruito; restano soltanto le sue sostituzioni nelle
composizioni che usano ancora `Link-switch` esterno». Censite tutte le page: **23 istanze,
tutte già sul `link/lever` locale** (`remote: false`), e **zero** istanze di un `Link-switch`
esterno. Il lavoro era stato fatto e la voce non era stata aggiornata.

> È la terza volta in due giorni che una voce di backlog descrive uno stato che non esiste
> più (le prime due: la collection `Utility`, e i «191 consumatori» dell'atto 24). **Una voce
> di backlog è un'ipotesi con una data, e il primo passo del lavoro è rimisurarla** — qui il
> costo della rimisura è stato una call, e ha risparmiato un intervento inutile.

### Cancello

Board `Overlays` riletta in call separata: due sezioni, margini 80/80/80/80, zero
sovrapposizioni. `figma connect parse` esce 0 su **262** template.

### Postilla all'atto 34: gli slot, e come si condividono su un set

Osservazione dell'utente: **una modale può contenere di tutto**, quindi il corpo non è
contenuto da disegnare ma contenuto da ospitare. Nel kit `.modal-body` e `.modal-footer` non
hanno **nessun** contratto sul contenuto: la differenza è «cosa ci metti dentro», che è la
definizione di uno **slot** e non di una property TEXT.

Aggiunti `SLOT Body` (tutte e 10 le varianti) e `SLOT Actions` (le 6 che hanno un footer —
`form=basic` nel kit non ce l'ha), col contenuto della demo come default. Più la property
TEXT `title` sull'header, agganciata a **entrambe** le forme: su `kind=default` veste
l'`<h2 class="modal-title">`, su `kind=basic` lo `span.kind.text-note`, che è il testo
dell'intestazione in quella forma.

> **`createSlot()` su un component set crea uno slot per variante, cioè una property per
> variante.** Dieci varianti hanno prodotto **dieci** property `Body` e sei `Actions`: nel
> pannello sarebbero sedici slot omonimi. Il set **non** ha `createSlot` fra i suoi membri, e
> `editComponentProperty` rifiuta di rinominarle per farle collidere.
>
> Il meccanismo giusto l'ha detto il file stesso: `tab/tab` (8 varianti) e `progress-bar`
> (3) hanno **una** property slot, e ogni nodo `SLOT` porta
> `componentPropertyReferences = { slotContentId: 'Items#…' }` **con la stessa chiave**.
> Si crea lo slot una volta, si ripuntano tutti gli altri nodi su quella chiave e si
> cancellano le property rimaste orfane: 16 → **2**.
>
> **Quando l'API non offre l'operazione che ti serve, cercala nel file**: un componente già
> costruito bene è documentazione eseguibile, e qui ha risposto in una call.

Cancello della sonda, e non è la stessa cosa di leggere le property: istanza creata, un
marcatore inserito nello slot, poi `default/lg` → `lg/md` → `basic/xs`. Il marcatore
sopravvive a **entrambi** i cambi, `Actions` sparisce correttamente su `form=basic`, e la
sonda è stata rimossa (zero residui). Property finali: `show-header`, `Body`, `Actions`,
`form`, `breakpoint` — cinque, non diciannove.

---

## Trentacinquesimo atto (05/08): l'incrocio disabilitato+errore, e la correzione che non era arrivata

Prima delle tre misure lanciate per chiudere le aperture (`scratchpad/kit-misure-list-file.md`).

### La coppia, misurata su tutte e otto le combinazioni

**Il segno segue il `disabled`, il testo segue l'`error`.** Bordo `#C6C6C9`, fondo `#E2E2E6`,
pallino/spunta `#C6C6C9`, etichetta **`#BA1B1B`**, cursore `not-allowed`. Il segno è
**pixel-identico** al disabled puro: istogramma a 4x, **zero** pixel di `#ba1b1b` nel segno
contro 880 su 4363 nei controlli `error + enabled` della stessa passata.

Da qui la forma: **due assi ortogonali**, `state = enabled|disabled` più un BOOLEAN `error`,
e non una quarta voce di `state` — che sarebbe stato l'errore di «enabled error» un'altra
volta. Sull'**atomo** la matrice resta **sparsa** a 12 varianti, perché `disabled + error`
renderebbe identico a `disabled`; sul **singolo** diventa 16, perché lì l'etichetta cambia.

> **A disabilitato il rosso perde, ma per due motivi diversi, e uno dei due è fragile.**
> Sul radio vince per **specificità** (0,4,2 contro 0,3,2): vincerebbe anche a ordine
> invertito. Sul checkbox è un **pareggio** (0,4,2 contro 0,4,2, perché `:not(:checked)`
> porta la specificità del suo argomento) e a decidere è che il blocco `disabled` sta 18
> righe più sotto. **Riordinando due blocchi del CSS, il checkbox in errore+disabled
> diventerebbe rosso e il radio no.** Due elementi che il design tratta come gemelli
> dipendono da due meccanismi diversi della cascata: è una fragilità del kit, non una scelta.

### E la correzione dell'atto 31 che non era mai arrivata

Verificando le quattro varianti nuove è saltato fuori che il segno rendeva ancora
`#E2E2E6` di bordo invece di `#C6C6C9`. Censite tutte e 16 le istanze annidate:
**12 su 16 portavano un override** — otto sul bordo dei disabled, quattro sul fondo bianco
dei non selezionati. L'atto 31 aveva corretto **l'atomo**, e la verifica aveva letto
**l'atomo**: il singolo era rimasto ai valori vecchi, in silenzio.

> **Un override d'istanza è un muro fra la correzione e ciò che si vede.** La regola nota è
> «fixa la sorgente, le istanze si sistemano da sole» — vale solo per i campi che le istanze
> **non** hanno sovrascritto. La verifica che serviva non era «il main ha il valore giusto»
> ma **«l'istanza coincide col suo main»**, che è un confronto fra due nodi e non la lettura
> di uno. `resetOverrides()` sulle 16, e i difformi sono passati da 12 a **0**.

### Difetti del kit trovati misurando

- **checkbox disabilitato e selezionato**: spunta `#C6C6C9` su fondo `#E2E2E6`, contrasto
  **1,32:1** — praticamente invisibile (`core.css:5519-5521`), e `.has-error` non tocca
  affatto quel `::before`.
- il secondo `<li>` della lista caricata (`:755`) **manca di `visible-xs`**, quindi da sm in
  su rende «icona + parola» invece della sola icona: la riga canonica è la prima.

### Cancello

`figma connect parse` esce 0 su **262** template; sezione `Toggles` rifilata (era a **−48**
di margine inferiore dopo le quattro varianti nuove); page `Input` a norma.

---

## Trentaseiesimo atto (05/08): i bottoni, dove due lotti indipendenti indicavano lo stesso punto

Misure in `scratchpad/kit-misure-bottoni.md`: **54 pagine × 6 larghezze = 6.288 misure** su
1.048 nodi `.btn`, più 1.670 bottoni per l'aritmetica delle larghezze e 353 misure di stato.

### Le altezze vere, e da dove vengono

| taglia | h | meccanismo |
|---|---|---|
| `.btn` default | **52** | `height: 3.25rem` esplicita — e coincide con `46+2+2+1+1` |
| `.btn-xs` | **36** | `height: auto` → **dalla somma** `30+2+2+1+1` |
| `.btn.btn-link` | **24** | esplicita, e la somma torna (padding 0) |
| `.btn-xs.btn-cta` | **30** | dal contenuto: **l'icona 24 batte la line-height** |
| `.btn-addon` | **26** | dal contenuto: icona 24 + due bordi |

> **`.btn` è `inline-flex`, quindi la `line-height` è solo *uno* dei candidati all'altezza.**
> È il motivo per cui `.btn-xs` e `.btn-responsive` danno entrambe 36 sul testo e **non sono
> la stessa taglia**: su un bottone di sola icona la prima fa 30 e la seconda no.

### Il verdetto sui due indizi, e sono la stessa cosa vista due volte

- **50 contro 52**: mancano `1+1` di **bordo**. `.btn-default` ha il bordo *trasparente*, e
  chi ha costruito il componente non l'ha visto — ma `.btn-primary` porta lo stesso bordo,
  dello stesso colore del fondo.
- **28 contro 36**: i 28 non sono un arrotondamento, sono **l'altezza naturale di `link`**
  (`24+2+2`). Misurato dentro Figma: la label di `button/text` xs vestiva **16/24** — la
  tipografia del link — dove `button/default` xs veste **14/30**, e mancava il bordo. È la
  **stessa fusione dell'atto 16**, `.btn-xs.btn-default` con `.btn.btn-link`, vista stavolta
  sull'altezza invece che sul raggio; e l'87 di larghezza contro 53,06 la conferma.

Corrette **36 varianti** (i tre `button/text/*`): stile `component/button/label/xs` 14/30 e
bordo 1px trasparente → **28 → 36**, e le altezze delle famiglie ora leggono
`default → 52, xs → 36` come il kit. Raggio d'azione: 125 istanze.

> **Il difetto aveva una firma, e la firma diceva la causa**: un'altezza che manca di
> esattamente 2px su un bottone che ha un bordo trasparente non è un valore sbagliato, è un
> bordo non visto. Cercare *quale somma* dà il numero sbagliato è più veloce che confrontare
> il numero giusto.

### E il bottone della modale non era di una libreria esterna

Il template diceva «`single-button/on-light` è di una LIBRERIA ESTERNA, senza Code Connect».
Misurato: `remote: false`, `parent: null` — è un **ghost locale**, con **609 istanze**, di cui
**73 vive**. I 50px del footer venivano da lì.

Migrati i **12 della modale** su `button/default/on-light` (`Type=text` → **secondary**, che
è ciò che `.btn.btn-default` è davvero): footer **90 → 92**, bottoni a **52**, etichette
conservate, larghezze 95 e 158 contro i 94,06 e 157,91 misurati.

**Restano 61 istanze vive del ghost**, e la mappatura è già scritta: Section 35 `primary/default`,
16 `secondary/default`, 4 `text/default`, 5 `primary/xs` (di cui 4 senza label → famiglia
icona), Input 1. Non sono un residuo di questo lotto ma un lotto suo, perché ogni swap cambia
la geometria di una composizione viva e va verificato lì.

> **«È di una libreria esterna» è una diagnosi che chiude la questione, ed è quella da
> ricontrollare per prima.** Bastava leggere `remote`. Una nota che assolve non viene
> riletta da nessuno.

### Cancello

Board `Action`, `Overlays` e `Input` riverificate in call separata: tutte e tre a norma
(`Button groups` rifilata, era a 116 di margine inferiore dopo la crescita delle varianti).

---

## Trentasettesimo atto (05/08): la riga del file caricato, e `file-upload_small` che confluisce

Ultima delle aperture dichiarate. Misure in `scratchpad/kit-misure-list-file.md`.

### L'asse non era uno «stato»: era l'azione

Il kit rende **tre** azioni sulla stessa riga `.box-rack.box-cyan` dentro `ul.list-file`, e
sono identiche in tutto tranne lo slot dell'azione: `download` (bottone «Scarica»),
`downloaded` (tag d'esito + «Scarica di nuovo») e **`delete`**, la riga del file **caricato**,
che ha un `<a>` con l'icona invece di un `<button>`. L'asse è stato rinominato
`state` → **`action`** e ha ora tre valori.

Le geometrie lo confermano, e sono la ragione per cui non è uno slot: **63,64 contro 68** a
sm+, **88 contro 106** a xs — differenze che discendono dal contenuto (link 31,64 contro
bottone 36) e che con l'altezza a HUG vengono da sé. Restano un asse e non uno slot perché il
kit ne rende **esattamente tre**, non un numero arbitrario: è la contro-prova della modale,
dove il corpo accetta qualunque cosa e lo slot è l'unica forma onesta.

### Correggendo la riga nuova sono venute fuori due cose sulle vecchie

- **il titolo è 16/24 con `padding: 3px 0`**, quindi il suo box è **30** e non 24 — e i 35 di
  rientro sono per l'icona, che nel kit è un `background-image` e non un elemento;
- **a xs il download stacca di 8** (`mt-2 mt-sm-0`, che sta **solo** sulla lista download) e
  la riga caricata di **0**.

Con le due correzioni tutte e sei le varianti coincidono col kit: **68 · 68 · 106 · 106 ·
63,64 · 88**, zero difformi.

### `file-upload_small` è confluito, e con lui due invenzioni

Le cinque righe della corsia sono passate a `list/file/item action=delete`; il set è stato
**ritirato** con la guardia a zero istanze. Con lui se ne vanno:

- la riga **«uploading»**, che nel kit non esiste dentro `ul.list-file` — l'avanzamento sta
  solo sulla forma grande dell'upload;
- i **cinque separatori**: il kit non ha righe fra un `<li>` e l'altro. Il passo è **17,6**,
  e non è la somma dei margini — `my-3` **collassa** col `margin-bottom` del `<li>`, quindi
  metterlo come `itemSpacing` lo raddoppierebbe.

> **Una riga di separazione è la decorazione che nessuno mette in discussione**, perché
> «serve a leggere la lista». Nel kit non c'è, e il passo che sembra confermarla è un
> **margin collapse**: due valori che si sovrappongono, non due che si sommano.

### Il riflusso che il cancello ha reso obbligatorio

Le due varianti nuove hanno allargato il set da 4 a 6, e il set ha invaso la colonna accanto:
una sovrapposizione, poi due dopo il primo spostamento a occhio. Rimessa la colonna a destra
di tutto e **ricollocata la fila delle nove sezioni** col gutter 200 — `Boxes` era passata da
4.122 a 4.862 di larghezza.

> È il passo 4 del ciclo, quello che si salta: **una scrittura che cambia una dimensione
> cambia il layout intorno**, e la canvas non è un auto-layout. Qui la prima correzione a
> occhio ha peggiorato le cose (1 sovrapposizione → 2): il riflusso va **calcolato**, non
> aggiustato.

### Cancello

`figma connect parse` esce 0 su **261** template — uno in meno, perché il template del
componente ritirato è stato tolto. Board `Input`, `Containment`, `Action` e `Overlays` tutte
a norma, riverificate in call separata.

---

## Trentottesimo atto (05/08): il ghost dei bottoni svuotato, e il costo che stava altrove

Lotto aperto dall'atto 36: `single-button/on-light` (`7:1649`) è un **ghost locale** — non una
libreria esterna, come diceva il template — con 609 istanze, di cui **57 vive** dopo la
migrazione della modale.

### La migrazione, in tre destinazioni

Il ghost ha assi che le famiglie vive hanno **spezzato in tre componenti**, ed è la mappatura
a dirlo: `Type = primary|secondary|text` × `Has Label` diventa

| ghost | famiglia viva | n |
|---|---|---|
| `Type=primary\|secondary`, con etichetta | `button/default/on-light` | **52** |
| `Type=text` | `button/text/on-light` | **4** |
| `Has Label=false` | `button/icon/on-light` | **1** |

Tutte e 57 migrate con l'etichetta riletta e riapplicata; **zero istanze vive residue** sul
ghost, che ora vive solo dentro altri ghost (536) e muore con loro. Le altezze sono passate
da **50 a 52**, cioè al valore misurato del kit.

> **Una destinazione che non esiste non è un errore della migrazione: è una domanda sul
> modello.** Quattro istanze `Type=text, Size=default` non trovavano
> `Margin=none` — perché nella famiglia viva la taglia default esiste **solo** con
> `Margin=default`, e il `Margin` modella il selettore fratello adiacente del kit
> (`.btn + .btn-xs.btn-default`), che a taglia piena non si applica. Lo script ha abortito
> quelle quattro invece di inventare, e la seconda passata le ha mandate sulla variante che
> il kit ha davvero.

### Il costo era nel riflusso, non nello swap

+2px per bottone su 57 bottoni dentro composizioni vive: la page `Section` è uscita dal
cancello con **sei** difetti, di cui due grossi (`Applicative` a **−642** di margine
inferiore, `Pill showcase` a **−573**) e una sovrapposizione in cui un frame cresciuto aveva
**inglobato il vicino**. Normalizzate tutte e nove le sezioni, risolta la sovrapposizione e
ricollocata la fila col gutter 200.

Fra i difetti sanati ce n'erano di **preesistenti** — `Banner campagna` aveva margine
sinistro **120** invece di 80 e **2.458** in basso — che nessuna misura di componente avrebbe
mai trovato: è il cancello di pagina a trovarli, ed è il passo che si salta.

> **Uno swap non è mai «solo» uno swap quando cambia una dimensione.** Il lavoro vero non è
> il cambio di main: è il fatto che 57 nodi due pixel più alti spostano tutto ciò che sta
> sotto, in composizioni che nessuno riapre. La verifica che conta non è sull'istanza, è
> **sulla page**.

### Cancello

`Section` e `Input` riverificate in call separata: page da (0,0), nove sezioni a `y=0`,
gutter 200, margini **80/80/80/80** ovunque, zero sovrapposizioni, zero materiale sciolto.

---

## Trentanovesimo atto (05/08): lo slider, e un'ancora del censimento che indicava un elemento che non esiste

Misure in `scratchpad/kit-misure-residui.md`, sezione 2.

### L'ancora era sbagliata, e il componente era giusto

Il censimento registrava `.atom/slider-item` come «`<option>` dentro `<datalist>` di
`.form-range`». Misurato: quegli `<option>` **non renderizzano** — rect **0×0**, zero client
rect, `checkVisibility()` **false**, e il `<datalist>` genitore è `display: none`. Con
**controllo positivo nella stessa passata**: un `<option>` creato a runtime e appeso a un
`<div>` misura **14,28 × 25**. Lo screenshot a 4x dell'intera area slider contiene **solo**
`#FFFFFF`, `#ADB5BD` e `#0047BB`: nessun tick.

E c'è un **secondo motivo indipendente**: due `<datalist>` su tre non sono nemmeno collegati
— `list="marcator0"` contro `id="marcatori0"`, un refuso del kit alle righe 723 e 739 — quindi
`input.list` è `null`.

Ma il componente **non modella l'`<option>`**: modella il **pomello**, che renderizza ed è
corretto (24×24 `#0047BB`). L'ancora sbagliata stava nel censimento, non nella libreria.

> **Un'ancora sbagliata è più pericolosa di un'ancora mancante.** Una famiglia senza ancora
> finisce in una lista di cose da verificare; una con l'ancora sbagliata è «a posto» e non
> viene più guardata — e qui avrebbe portato al ritiro di un componente giusto, perché
> l'elemento citato davvero non esiste. Il controllo che serviva era leggere la descrizione
> del componente **accanto** alla riga del censimento: dicevano due cose diverse.

### Tre correzioni sui valori

| | Figma | il kit |
|---|---|---|
| traccia riempita | 6,4 | **6** |
| traccia vuota | 3,2 | **4** |
| traccia riempita da disabilitato | `#909194` | **resta `#0047BB`** — il kit non la grigia |
| bolla del valore | 24×24, fondo **bianco** | **41,56 × 28**, fondo **trasparente**, a `top: −32` |

Le due tracce **condividono il bordo alto, non il centro**: non sono concentriche. E il
vettore dentro ciascuna sbordava dal proprio box (10,24 dentro 6,4): riportato alla misura
del box, `absoluteRenderBounds` ora coincide con la geometria dichiarata.

Niente varia col breakpoint: le uniche `@media` che toccano la famiglia sono `print` e
`prefers-reduced-motion`.

### Quel che resta dei tre residui, e non è più «demo»

Le altre due misure hanno spostato entrambe le famiglie **fuori** dal perimetro demo:

- **`.pattern/card/wizard` è di produzione.** L'ancora dichiarata (`cards-wizard-01.html`) è
  inclusa da **una sola pagina**, la demo; la copia vera sta **inline** in
  `includes-da/navigation/right-side-offcanvas.html`, inclusa da **~50 pagine di
  produzione** — e le due copie **non sono uguali**: la produzione ha `panel-cards-basic`,
  che azzera fondo, bordo, ombra e padding. In più `.panel-cards-wizard` ha **zero regole
  CSS** in tutti i fogli (controllo positivo: `panel-cards` ne ha 196): non è un tipo di
  card, è un'etichetta su una `.panel-cards`. Le forme sono **due**, non quattro breakpoint.
- **`caption-bottom` esiste, è del kit e rende**: 6 regole in `core.min.css`, 8 nodi nel DOM,
  provato col **toggle** della classe (le caption si scambiano posizione, padding, bordi e
  altezza). La divergenza del template Code Connect va chiusa **dal lato Figma**, e le
  caption sono **cinque**, non quattro, in **tre** forme, con due discriminanti ortogonali:
  `caption-bottom` (posizione, padding, bordi) e `caption-light` (fondo).

Entrambe restano da eseguire, con le misure pronte: sono lotti di modellazione, non
correzioni di valore, e la sessione le consegna misurate.

---

## Quarantesimo atto (05/08): la caption, e una divergenza sbagliata due volte

`.atom/table/caption` non aveva **nessun asse**: era un componente unico, trasparente, con
padding 0. Il template Code Connect diceva: «`caption-bottom` esiste nel kit come modificatore
di posizione ma non ha una property corrispondente in Figma: non lo emetto».

> **La nota era sbagliata due volte.** Non solo la property mancava: mancava anche la certezza
> che la classe esistesse — «esiste nel kit» era scritto con l'aria di chi non l'ha verificato.
> Misurato: **6 regole** in `core.min.css` (zero in Bootstrap), **8 nodi** nel DOM, e la prova
> col **toggle** della classe — togliendola e rimettendola, le caption si scambiano posizione,
> padding (16/24 ↔ 8/0), bordi (1px `#C6C6C9` ↔ nessuno) e altezza (**57 ↔ 40**).

### Due assi ortogonali, e nessuno dei due è quello che sembra

Il kit ha **cinque** occorrenze in **tre** forme, e i discriminanti sono due e indipendenti:
`caption-bottom` governa **posizione, padding e bordi**; `caption-light` governa **il solo
fondo**. La prova che sono ortogonali è la cella che nessuno guarda: **bottom senza `-light`
rende `#F5F5F7`**, mentre **top senza `-light` rende trasparente** — perché il grigio lo mette
`caption-bottom` e il bianco `caption-light`. Costruito `placement = top|bottom` ×
`tone = default|light`, quattro varianti, altezze **40 · 40 · 57 · 57** a una riga.

### Tre cose che il kit fa e che si modellerebbero male

1. **La riga grigia fra tabella e didascalia bassa non è della caption.** Il suo `border-top`
   misura **0**: la regola lo scrive due volte di fila (`:11819` e `:11820`) e poi lo azzera
   una più specifica (`:11856`). È il `border-bottom` dell'**ultima cella** — e **a xs
   sparisce**. Modellarla come bordo alto della didascalia sbaglia proprietario, e a xs
   disegna una riga che il kit non disegna.
2. **La classe `.caption` non porta niente.** Il selettore è `caption, .caption`, e il primo
   termine copre già ogni `<caption>`: sonda sintetica nella stessa passata, un `<caption>`
   nudo e uno con `class="caption"` danno misure identiche. La classe serve ai `<figcaption>`,
   che non sono `caption` — ed è per quello che esiste.
3. **Le due righe sono un solo `<caption>` con un `<br>`**: nessun gap fra loro. In Figma erano
   due TEXT con `itemSpacing` 4.

I 57 di altezza sono `16 + 24 + 16 + **1 di bordo**`: il bordo basso sta **dentro** il padding,
quindi in Figma il padding inferiore è 17 con lo stroke `INSIDE`.

### Cancello

`figma connect parse` esce 0 su **261** template, col template della caption ripuntato sul set
nuovo e le sue quattro divergenze riscritte. Page `Data display` a norma, riverificata in call
separata.

---

## Quarantunesimo atto (05/08): la card wizard non era demo, e l'ancora indicava la copia debole

Ultima famiglia del perimetro. Misure in `scratchpad/kit-misure-residui.md` §1.

### L'ancora storica era la copia che nessuno rende

`cards-wizard-01.html` è incluso da **una sola pagina**: la demo. La copia vera sta **inline**
in `includes-da/navigation/right-side-offcanvas.html:112,155,198` — le tre card del pannello
Assistenza — inclusa da **~50 pagine di produzione**. E non è la stessa: la produzione porta
**`.panel-cards-basic`**, che azzera fondo, bordo, ombra e padding.

> **Una famiglia può avere due copie del suo markup, e l'ancora registrata essere quella
> sbagliata.** Non «assente», non «debole»: *sbagliata di forma*, perché la copia citata rende
> una variante che la produzione non usa. Il censimento l'aveva classificata «solo-demo» ed era
> vero della riga citata e falso della famiglia. **La domanda che lo scopre non è "esiste il
> markup" ma "quante copie ne esistono, e chi le include".**

E `.panel-cards-wizard` ha **zero regole CSS** in tutti i fogli — controllo positivo nella
stessa passata: `.panel-cards` ne ha **196**, `.panel-cards-picture` 44, `.panel-cards-basic`
13. Non è un tipo di card: è un'etichetta su una `.panel-cards`.

### Quattro correzioni di valore, e una di struttura

| | Figma | il kit |
|---|---|---|
| fondo del guscio | **trasparente** | **#FFFFFF** |
| padding | **0** | **24**, e **16** sotto 768 — e sta sul `.panel-wrap`, non sul guscio |
| ombra | `r8 s8` senza offset | **`2px 2px 8px 8px rgba(0,0,0,.05)`**, assente a xs |
| il pulsante | `button-group/default`, **120** di altezza | un `a.btn.btn-xs.btn-default.btn-link` alto **24** → `link/default` |

Il bordo era già giusto e cambia col modo (`#E2E2E6` → `#F3F3F3` a 768): **si vede al pixel,
ed è di un gradino solo**.

### La matrice: due assi, e due varianti in meno

`variant = default | basic` × `breakpoint = sm | xs`. **`md` e `lg` sono state rimosse**:
dentro il box non cambia nulla fra sm, md e lg, perché la soglia 992 tocca **solo** il
`margin-bottom` della card — che è un **margin**, e sta fuori dal componente. Tenerle sarebbe
stata copertura inventata, cioè lo stesso difetto tolto all'header della modale.

> **Il piano diceva «il padding della famiglia card non è responsive, è per variante»: è vero
> a metà, e la metà mancante ribalta il modello.** Il padding **è responsive** (16/24 alla
> soglia 767) **ed è anche per variante** (`basic` lo porta a 0 a ogni larghezza). La coppia
> «16/24» del rilievo precedente era la coppia giusta **letta come se fosse un asse di
> variante**: è un asse di **modo**, e la variante è un **terzo** valore. Una misura giusta
> attribuita all'asse sbagliato produce un modello che sembra confermato dai numeri.

`gap` non esiste in tutta la catena, confermato e misurato: gli 8 verticali sono **margin** dei
figli, e i 4 fra icona ed etichetta del link sono lo **spazio inline** del markup.

### Cancello

`figma connect parse` esce 0 su **261** template, con la `source` del template ripuntata sulla
copia di produzione e l'asse `variant` che emette `panel-cards-basic`. Page `Containment` a
norma, riverificata in call separata.

---

## Il perimetro demo è chiuso

Nove lotti (atti 31-41): toggle, upload, modale, chiusura delle aperture, slot, incrocio
disabilitato+errore, bottoni, riga del file caricato, ghost dei bottoni, slider, caption, card
wizard. Delle 24 famiglie «solo-demo» del censimento, **due si sono rivelate di produzione**
(la card wizard e `.modal-basic`), **una era un'ancora sbagliata** (lo slider), **una è
confluita** in un'altra famiglia (`file-upload_small`) e **una non esisteva** (l'`<option>` del
datalist).

> Il numero «24 famiglie solo-demo» era la misura di ciò che il censimento **sapeva**, non di
> ciò che il kit **rende**. Ogni lotto che l'ha toccato l'ha corretto.

---

## Quarantaduesimo atto (05/08): la metà mancante del Parcheggio 10, e un elenco di lavori già fatti

La ripresa parte dalla lista d'ordine di `HANDOFF.md`: «restano il consolidamento dei bottoni
(Parcheggio 10, **approvato e mai eseguito, 597 istanze href**), i bottoni `on-*`, il rename
Code Connect…». La prima voce era **già eseguita da quattro giorni**, e sta scritta nell'atto 4
di questo stesso file: `button/href` sciolto il 31/07, 124 varianti eliminate, ~86 istanze vive
ripuntate. Verificato prima di approfittarne — censimento delle istanze per pagina su Section,
Containment, Feedback, Input, Navigation, Overlays, Data display: **zero residui `href`** su
tutte.

> **Un documento di consegne invecchia più in fretta del file che descrive.** Le 597 istanze
> erano vere il 30/07 e comprendevano 550 su «Pagine», una page poi svuotata: il numero su cui
> la voce era stata dimensionata era **già sbagliato quando è stato scritto in cima alla
> lista**. È la lezione delle «191 istanze» dell'atto 24, applicata questa volta non a un
> componente ma a un piano di lavoro.

### Quel che davvero mancava: il tag

Del Parcheggio 10 era stata eseguita la parte distruttiva (sciogliere la famiglia doppia) e
**non** quella costruttiva: «la distinzione `<button>`/`<a>` portata da una **property non
visiva** letta dal template Code Connect». Gli otto template emettevano `<a href="#">` e basta,
mentre il kit scrive **199 `<a>` e 73 `<button>`** con la stessa classe `.btn` nel markup di
produzione — cioè un quarto delle occorrenze non era esprimibile.

Misure complete in `scratchpad/kit-misure-tag-a-button.md`. In breve: **22 combinazioni di
classe su 23 sono identiche** fra i due tag, a 375 · 768 · 992 · 1200, su 49 proprietà
calcolate, con ogni elemento misurato **da solo** nel contenitore. L'unica differenza vera è
`.btn-overlay`, che su `<button>` lascia passare il `buttonface` dell'user agent perché la
classe non dichiara `background` — e nel kit quella classe sta solo su `<a>`.

Quindi il meccanismo giusto è quello approvato: **property BOOLEAN non visiva**, non un asse
variante. Aggiunta `Is Link` (default `true`, così l'emissione esistente non cambia) agli **8
set** che emettono `.btn` — `button/default/on-{light,dark}`, `button/text/on-{white,light,dark}`,
`button/icon/on-{light,dark}`, `link/default` — e letta dagli 8 template, che ora emettono
`<a href>` oppure `<button type="button">`. Conteggi di produzione per famiglia scritti nel
template e nella descrizione: default 88/22, text 50/15, icon 10/**14** (qui il `<button>` è la
maggioranza), link 50/22. Varianti invariate (16·16·16·16·16·24·24·2), verifica in call
separata, cancello della tavola su Action ripassato: origine (0,0), tre sezioni a `y=0`,
gutter 200, margini 80/80/80/80, zero sovrapposizioni.

> **La trappola era nell'esperimento, non nel kit — e cadeva esattamente dove contava.**
> Confrontando `<a>` e `<button>` **affiancati**, due combinazioni su ventuno davano 8px di
> padding in più al secondo. Sembrava la prova che il tag conta; era
> `.btn + .btn-xs.btn-default:not(.btn-cta) { padding: 2px 4px }` (`core.css:9974`), che
> colpisce il **fratello adiacente**. Il controllo che lo scopre costa una riga: invertire
> l'ordine dei due elementi. La differenza segue la **posizione**, e in Figma è già modellata
> dall'asse `Margin`. **Un confronto a due fratelli non isola nessuna variabile in un kit che
> ha regole sui fratelli** — e la regola stava proprio sulla combinazione su cui l'esperimento
> sbagliava, il che è il modo in cui questi errori sopravvivono.

### Il gate diceva «nessun errore» e non lo era più

`HANDOFF.md` §8 prescrive `npx tsc --noEmit` + `npx figma connect parse` con «nessun errore».
`parse` era pulito; **`tsc` dava 10 errori**, tutti della stessa forma, su 4 template di
header. La causa: dopo il ritiro degli atomi `.atom/top-menu-action` e `.atom/main-menu-item`
(atto 26) qualcuno aveva lasciato i segnaposto `const actions: never[] = []` e `const action =
null`, e leggere `.type` da un `never` non compila. Riscritti come funzioni che restituiscono
sempre stringa vuota, con la ragione accanto: **0 errori**, 261 template, zero `node-id`
duplicati.

Di passaggio, un difetto di emissione: in `header-pubblica` la variabile `mainMenuCode` non
veniva **mai assegnata** e finiva interpolata nel markup come `undefined`. Ora è `''`.

### E un censimento che non era mai stato fatto: i template puntano ancora a qualcosa?

Risolti tutti i `node-id` dei 261 template. **149 dei 168 di questo file sono sani; 19 puntano
a component set fantasma** (`parent: null`): le 4 header vecchie (`header/privata`,
`header/VOL-dispositive-preventivi`, `header/PosteID`, `nav-posteID`), le **9 pagine-template**
(`Homepage`, `Login Template`, `template-myposte*`, `template-form*`, `template-cerca*`),
più `card/codice-sicurezza`, `abstract/profilo-PosteId`, `abstract/logo-PosteID-Prelogin`,
`.atom/carousel-scroll` e `link/icon`. Non sono stati toccati: alcuni chiedono una decisione di
modellazione (il kit rende ancora un header PosteID? allora manca la famiglia, non il
template), e la voce «rename Code Connect» del piano ora ha una **lista misurata** invece di
un'intenzione.

> **Un id che non risolve può essere l'id di un altro file.** I 93 template delle icone sono
> tornati tutti «NON RISOLVE», e la lettura ovvia era «93 template morti». Puntano al file
> `wh4cIS4loTocyflgpCl1ce` (la libreria icone), non a questo: un censimento sui `node-id` deve
> chiavare per **fileKey**, o inventa una catastrofe. E nella stessa passata l'errore gemello:
> la prima esecuzione ha coperto **168 id su 261** perché l'elenco era stato troncato
> copiandolo, e ha riportato un totale plausibile senza dire che mancava un terzo.

---

## Quarantatreesimo atto (05/08): le tre aperture piccole, e due difetti trovati misurandole

Direttiva: «sistema tutto quello che c'è da sistemare, per ora non pubblichiamo». Le tre voci
erano dichiarate dall'atto 31 e ferme da allora. Nessuna delle tre era come la descriveva la
sua riga, e due hanno prodotto un difetto nuovo.

### 1. Il bordo alto della caption: la regola c'è, ma vale per un solo `placement`

`@media (max-width:767) { .table-bordered caption { border:none; border-top:1px solid #c6c6c9 } }`
(`core.css:13562`). La regola è scritta per **ogni** caption, ma sulle `-bottom` perde per
specificità contro `.table-bordered caption.caption-bottom { border-top: 0 }` (`:11854`, 0,2,1
contro 0,1,1). Misurato dal DOM: `1px` a 375·414·600·767, **0** a 768·992·1200, e `0` su tutte
le `-bottom` a ogni larghezza. Controllo positivo: una `<caption>` in tabella **non** bordata
(`cerca-risultati-luoghi.shtml`) non ha la riga a nessuna larghezza.

Sono **due condizioni in AND** e una sola `visible` non può portarle entrambe: property BOOLEAN
`In bordered table` (default false) sul nodo `border-top`, e dentro di esso la riga con
`visible` legata al per-modo `component/table/caption/show-top-border` (true solo a xs). La riga
è `layoutPositioning: ABSOLUTE` col vincolo `STRETCH`, così sta sul bordo **fuori** dal padding
come il border-box del CSS, e non sposta nulla: altezze 64/64/81/81 prima e dopo.

Provato con sonda a modo esplicito, in call separata, coi tre casi: **xs + property accesa** →
riga 800×1 `#C6C6C9`; **sm + property accesa** → `visible: false`, nessun render; **xs +
property spenta** → gate invisibile. Sonde smontate.

Trovato di passaggio: le due varianti `bottom` portavano lo stroke `#C6C6C9` **letterale**.
Legate a `color/neutral/80`.

### 2. `.switch-round`: un asse variante, e il clone che perde i riferimenti

`core.css:5871-5875` — stessa pastiglia con `padding: .125rem` sui quattro lati invece di
`.125rem 1.25rem`, `min-width: 2.19rem` (35.04), testo centrato. **Non è un modo**: misurata a
375·414·600·767·768·992·1200 rende **35.03 × 35.02** identica, e nessuna `@media` la tocca. Nel
kit la usa il selettore «quanti risultati» di `bpol/carte.shtml` e `bpol/conti.shtml` — 6
occorrenze, **tutte `type="radio"`**, quindi la famiglia è `chip/single` e non `multiple`.

Costruito l'asse `shape = default | round`: 4 → 8 varianti, padding-x ripuntato su
`spacing/padding/xxs` (2, lo stesso token del padding verticale — nessun letterale), `minWidth`
sul nuovo `Component:chip/round/min-width` = 35.04. Le 4 varianti round **non hanno il nodo
icona**: nel kit quel contenuto è sempre un numero.

Riconfermata la trappola: **`clone()` perde i `componentPropertyReferences`**. I quattro cloni
avevano perso sia `Label` sia `Has icon`; l'etichetta è stata riagganciata a mano, l'icona è
stata invece rimossa perché il kit non la rende in questa forma.

E la conferma del passo 4 del ciclo: il set è cresciuto da 244 a 468 e la sezione
`Button groups` è andata a margine inferiore **−144**. Normalizzate le tre sezioni e rifilata la
fila (gutter 200, ordine alfabetico); riletto in call separata: origine (0,0), `y=0`, margini
80/80/80/80, zero sovrapposizioni, zero materiale sciolto.

> **Un difetto di famiglia trovato mentre se ne misurava una variante.** La pastiglia rende
> **36** dove il kit dà **35.008** (= 1 + 2 + 29.008 + 2 + 1): il `lineHeight` dell'etichetta è
> legato a `typography/heading/line-height/small` (30) contro il `line-height: 1.813rem` del
> kit (`core.css:5850`). Non l'ho corretto, e la ragione è la regola del portatore: quella
> etichetta è una delle «17 Label che legano la tipografia **per nodo** invece di indossare un
> text style» già in backlog. Ritoccare il numero sposterebbe il difetto di un tier, non lo
> toglierebbe. Registrato nella descrizione del set e nel template.

### 3. Il token del disabled: non era sbagliato, ne mancava uno

La voce diceva «o il token di ruolo è sbagliato per questa famiglia, o ne manca uno».
**Ne mancava uno**, e la prova è una misura sul *bottone*: `.btn.btn-primary.disabled` e
`.btn.btn-secondary.disabled` rendono `border-color` **#E2E2E6**, cioè esattamente il valore di
`color/interaction/default/border/disabled`. Quel token è giusto dov'è. Il controllo invece
rende **bordo e segno #C6C6C9 su fondo #E2E2E6**, e i toggle legavano `color/neutral/80`, che è
un nome di **scala**, non di ruolo: stesso valore, nessuna intenzione registrata.

Creati `color/interaction/control/{border,icon}/disabled` (alias di `color/neutral/80`, con la
misura nella descrizione) e ripuntati i **6 legami sorgente** della famiglia toggle, con guardia
che rifiuta di scrivere se il colore risolto non è `#C6C6C9`. Riletto in call separata: token di
ruolo su tutti e sei, colore risolto **invariato** — cambio a render zero.

> **E la stessa misura ha trovato un difetto di colore vero, in un'altra famiglia.** Restano 8
> legami di `neutral/80` su Input (2 `select`, 6 `text-input`), e lì il kit **non** dà `#C6C6C9`:
> il campo disabilitato ha `border-bottom: 2px #909194`. Non l'ho corretto perché la prima
> lettura era falsa in modo istruttivo — `borderTopColor` diceva `#909194` con
> `borderTopWidth: 0`, cioè un colore che non disegna niente; il bordo del campo è **solo in
> basso**, e va deciso col ciclo Input se il modello Figma (stroke sull'intero box) sia la forma
> giusta. Nuova voce di backlog, misurata.

---

## Quarantaquattresimo atto (05/08): i 19 template fantasma, e quello che non era fantasma era peggio

Il censimento dell'atto 42 diceva «19 template su 168 puntano a set fantasma». Preso uno per
uno, con la domanda giusta — **il kit rende ancora questa cosa?** — il gruppo si è diviso in
quattro, e nessuna delle quattro parti era «cancellare il template».

### `link/icon`: un componente vivo che nessuna page ospitava

Unico dei 19 con **istanze vive: 3**, tutte dentro `.pattern/card/appointment/office` su
Containment. E l'ancora è esatta: `cards-default-appuntamento-up.html:29,37,45` ha **tre**
`<a href title><span class="icon icon-black"><svg>…</svg></span></a>`, anchor nudi senza
nessuna classe `.btn`. Tre nel kit, tre in Figma.

Non ha equivalente vivo — `button/icon` emette `.btn.btn-cta`, con padding, fondo e stati da
bottone, e la descrizione stessa del componente diceva «non usare Button/Icon». Quindi
**ri-ancorato** nella sezione Links di Action, con l'ancora scritta nella descrizione. Verificato
in call separata: `parent` non è più `null`, 3 istanze, 3 vive. Sezioni normalizzate e fila
rifilata dopo l'aggiunta.

> Un ghost con istanze vive è il caso peggiore del catalogo: **invisibile a ogni censimento per
> page** (`findAllWithCriteria` non vede `parent: null`) e però consumato da materiale vivo, che
> quindi non si può correggere. Il conteggio `ComponentNode.instances` è l'unico strumento che
> lo trova.

### Due header superati: eliminati davvero

`header/privata` e `header/VOL-dispositive-preventivi` avevano **0 istanze** e sono coperti
dalla famiglia viva, che ha `area = public · my · vol` — la guardia dello script lo verifica
prima di cancellare, leggendo `variantOptions`. Eliminati i due set e rimossi i due template.

### E il template che non era fantasma era messo peggio di quelli che lo erano

`section/header-pubblica.figma.ts` puntava a un nodo **vivo** (2889:15493) e per questo non era
nella lista dei 19. Aperto: leggeva `getEnum('state', {…})` con i valori `not-logged-in |
logged-in | scrolled`, cioè una property che sul componente **non esiste più** da quando la
famiglia è stata rifatta con assi ortogonali (31/07). `getEnum` restituiva `undefined` per ogni
variante, quindi l'oggetto profilo non veniva **mai** emesso e i tre ambiti non erano
esprimibili. Il file dichiarava anche `component=header/pubblica`, nome di un set che non
esiste.

Riscritto contro gli assi veri — `area` (che decide `nav-def-pi` / `nav-def-logged` /
`nav-def-flux`, e la classe `.navbar-flow`), `logged-user`, `sticky-cta` (che emette il blocco
`#content-header-extra`) e il booleano `show-top-bar` (che toglie la fedbar: è l'ambito
landing) — e rinominato in `header.figma.ts`, con i riferimenti aggiornati in
`homepage.figma.ts`, `atom-top-menu-item`, `header-posteid`, `pagine/README.md` e
`page-shell.html`.

> **Un template può puntare al nodo giusto e leggere property che non esistono.** `parse` non lo
> vede — controlla la forma del file, non l'accordo col componente. `tsc` nemmeno: i nomi di
> property sono stringhe. Il censimento dei node-id, che cercava tutt'altro, ha reso visibile il
> difetto solo perché mi ha portato ad aprire il file. **Serve un controllo che confronti le
> property lette dai template con quelle dichiarate dai componenti**: è la prima voce di lavoro
> uscita da questo atto, ed è automatizzabile.

### I 16 che restano non sono una lista di cancellazioni

`header/PosteID`, `nav-posteID`, `abstract/profilo-PosteId`, `abstract/logo-PosteID-Prelogin`,
`card/codice-sicurezza`, `.atom/carousel-scroll` e le **10 pagine-template**. Tutti con **zero
istanze vive**, e per questo sembravano cancellabili. Ma l'ancora, verificata una per una,
**è viva nel kit**: `right-side-offcanvas-profilo.html` è incluso da **14** pagine di
produzione, `navbar-content-default-logged.html` da 6, `navbar-content-app-flusso.html` da 2,
`pills-light-posteid.html` e `posteid.shtml` da 1.

Quindi la domanda non è «si cancella?» ma «chi lo modella adesso?», e per alcuni la risposta
richiede una misura che non ho fatto. Un dato l'ho preso, ed è istruttivo: **`posteid.shtml` non
include nessun header** — né `navbar-content-*` né la fedbar. Il componente `header/PosteID`
modella quindi qualcosa che sta scritto inline in quella pagina, o che non c'è: prima di
ricostruirlo o di cancellarlo va guardato cosa disegna.

Le 10 pagine-template sono un caso a parte e già deciso altrove: `PIANO.md` cap. 5 stabilisce di
convertire le Pagine in **frame**, e un frame non può portare una mappatura Code Connect. Si
chiudono con quella conversione, non prima.

---

## Quarantacinquesimo atto (05/08): il controllo che mancava, e i due difetti che aveva lui

L'atto 44 ha prodotto una voce di backlog «alta»: *nessuno strumento confronta le property
**lette** dai template Code Connect con quelle **dichiarate** dai componenti*. È meccanica,
quindi invece di lasciarla in lista è stata scritta: `tools/check_template_props.mjs` (lato
repo) più `tools/dump_component_props.js` (lato Figma, perché il secondo termine del confronto
sta là).

### Prima esecuzione: 8 segnalazioni, 3 vere

| passata | segnalazioni | cosa è cambiato |
|---|---|---|
| 1ª | **8** | l'estrattore leggeva anche i **commenti** |
| 2ª | **7** | non distingueva il **ricevente** della chiamata |
| 3ª | **3** | difetti veri |

**Il primo falso positivo era `header.figma.ts`**, cioè il file appena riscritto: la sua nota
racconta il difetto *citandolo* — «leggeva `getEnum('state', …)`» — e lo strumento leggeva la
prosa come codice. **Il secondo è più insidioso**: `card-simple-icon` legge
`link.getString('Label Text')` su un'**istanza figlia** risolta con `findConnectedInstance`, e
quella property `link/default` ce l'ha eccome. Confrontare ogni lettura con le property del
componente esterno inventa difetti su righe che, fuori contesto, sembrano sbagliate.

> **Un controllo va provato su un caso che DEVE risultare pulito, non solo su uno che deve
> fallire.** Entrambi i falsi positivi sono usciti mutando l'ingresso, non leggendo il codice
> della guardia — e il primo l'ha prodotto proprio il file che l'aveva ispirata.

### I tre difetti veri, tutti della stessa forma

- **`.building-blocks/list/item` legge `icon`, che non esiste.** L'emissione finiva con
  `background-image: url(…/undefined.svg)`: markup **rotto**, non incompleto. Il commento del
  template spiegava perché la property dovesse esistere «su tutte le varianti» — descriveva
  un'intenzione, non il componente.
- **`text-field` legge `Icon Type`, che non esiste**, mentre `has-trailing-icon` esiste. Senza
  icona risolta cadeva l'**intero** `.input-group-addon`: accendere il booleano non emetteva
  niente. Un parametro a metà che sembra funzionare.
- **`.atom/user` legge `state`, che non esiste.** Qui l'effetto era nullo — entrambi i valori
  mappavano a stringa vuota — ma la lettura descriveva un componente immaginario.

Lato codice tutti e tre non mentono più; le due lacune di **disegno** (il glifo della list-item,
lo swap dell'icona in coda del campo) sono voci nuove di `PIANO.md`, da chiudere coi rispettivi
cicli. Correggendo il primo ho reintrodotto per un momento il `never` dei segnaposto degli
header, ed è la conferma che quella forma è una trappola ricorrente e non un caso isolato: un
ramo `if` su una costante `null` non compila.

### Cancello

`tsc --noEmit` **0 errori**; `figma connect parse` exit 0, **259** template, zero `node-id`
duplicati; `check_template_props` **nessuna property letta e non dichiarata** su 166 template
confrontati, 5 letture su istanze figlie contate a parte e 93 template saltati perché di un
altro fileKey — dichiarato nell'output, non nascosto.

---

## Quarantaseiesimo atto (05/08): il Parcheggio ri-censito, e una scheda che diceva l'opposto

Direttiva: chiudere le voci del Parcheggio. Ri-censite prima di eseguirle — e tre su cinque
erano decadute, una era **già chiusa da sé**, e quella che restava aveva la diagnosi rovesciata.

### Tre voci decadute e una chiusa

- **Voce 1** (`.atom/list/item-container`, «main orfano pubblicato») e **voce 6** (`CTA`,
  `Link-switch`, `back-sm-xs`, `card/dashboard`, `list-link/item`): **nessuno dei sei risiede
  su una page viva**, cercati per nome su tutte e dieci le page non vuote. `CTA` in particolare
  era stato migrato il 01/08 (atto 16). Limite dichiarato: `findAllWithCriteria` non vede i
  ghost, quindi è un «non risiede», non un «non esiste» — ma in nessuno dei due casi resta
  qualcosa da instradare a mano.
- **Voce 2** (`single-button/on-light`, «81 istanze da instradare»): chiusa dall'atto 38, che
  ha migrato le 57 istanze vive. Ri-misurato: **536 istanze, zero vive**. Il numero 81 non è
  mai stato aggiornato dal giorno in cui è stato scritto.

### La voce 3 diceva l'opposto di quel che si misura

«Ritiro dei sette set `on-dark`, distruttivo, dopo migrazione dei consumatori»: sembrava una
semplificazione da eseguire. Il test che la decide è uno solo — **risolvere `on-light` al modo
`Theme=dark` e confrontarlo con `on-dark`, variante per variante**.

**12 su 16 identiche. 4 diverse, tutte `secondary`, e su quelle aveva ragione `on-dark`.**

`on-light` lega il fondo del secondary a `Theme:surface`, che a dark vale **#000000**. Misurato
dal DOM sulla vetrina scura (`pills-dark-genericform-btn.html` dentro `.mode-dark`): il kit
rende **trasparente** da enabled e **#FFFFFF** da disabled. Il nero non compare da nessuna
parte.

> **Ritirare la famiglia «ridondante» avrebbe sostituito una resa giusta con una sbagliata su 4
> varianti.** La scheda parlava di migrare consumatori; il lavoro vero era una correzione a
> monte, e finché non era fatta il ritiro non era una semplificazione ma una perdita. *Prima di
> eliminare un duplicato, chiedi quale dei due è giusto* — la domanda non è «sono uguali?» ma
> «dove differiscono, chi ha ragione?».

Creati `Theme:interaction/background-secondary` (#FFFFFF light / trasparente dark) e
`Semantic:color/interaction/default/background/secondary-disabled` (#FFFFFF **costante**, per
questo non sta in `Theme`), e ripuntati i 4 nodi. **A light la resa non cambia di un pixel** —
i due token coincidevano lì — e a dark `on-light` ora coincide con `on-dark` su tutte e 16 le
varianti. Le 2 differenze residue del confronto sono «bianco alpha 0» contro «nessun fill»:
rendono entrambe niente, ed è il comparatore a distinguerle, non Figma.

> E un fatto utile per lo swap che verrà: il pin `Theme=dark` sta **sull'istanza**, non su un
> antenato. Dopo `swapComponent` va ri-applicato lì, non sul contenitore.

---

## Quarantasettesimo atto (05/08): i due parametri a metà

Le due lacune che il controllo dell'atto 45 aveva scoperto **lato codice** erano lacune di
**disegno**: in entrambi i casi il nodo dell'icona c'era, e non era esposto.

- **`text-field`**: `has-trailing-icon` accendeva un'icona che nessuna property poteva
  scegliere. Aggiunta `Icon Type` (INSTANCE_SWAP) e agganciata a **tutte e 16** le varianti —
  il nodo `Icon` era già presente in ognuna, identico. Ripristinata l'emissione dell'addon, che
  senza icona risolta cadeva per intero.
- **`.building-blocks/list/item`**: aggiunta `Icon Type` e agganciata alla **sola** variante
  `family=icon`. Nelle altre il glifo non è contenuto ma **semantica della famiglia** — `check`
  porta la spunta, `arrow` la freccia, `file` il documento — e renderlo scambiabile sarebbe
  stato un parametro che invita a sbagliare. Figma non ha property condizionali: la property
  compare su tutte le varianti e governa solo dove il disegno la usa, ed è la forma onesta.

> **I valori del vecchio enum erano giusti; mancava solo la property.** Il template elencava
> `sim`, `card`, `shipping` e il kit, misurato, usa esattamente `064a-sim-card-m`,
> `066a-credit-card-m`, `070a-local-shipping-2-m` — quattro occorrenze ciascuno, in
> `right-side-offcanvas-profilo.html` e nelle pagine `form-generic`. Chi aveva scritto quel
> blocco aveva guardato il kit e non Figma.

Due dettagli che valgono per la prossima volta:

- **il default di un `INSTANCE_SWAP` è un `node id`, non una `key`.** Passando `main.key` l'API
  risponde `Property value is incompatible with component property type`, che non lo dice. La
  risposta stava in casa: leggere la stessa property su un componente già fatto bene
  (`button/default/on-light` dichiara `defaultValue: "10528:15802"`) l'ha risolta in una lettura.
- **il nome del file dell'icona si deriva dal legame.** Qui il kit non usa lo sprite ma un file
  separato (`background-image: url(…/<nome>.svg)`), e il template ricava `<nome>` dal
  `codeConnectId()` dell'istanza scambiata (`icon-<id>`) invece di riscriverlo: una rinomina
  dell'icona non lascia dietro una stringa morta. È la regola delle etichette dei campioni,
  applicata a un URL.

---

## Quarantottesimo atto (05/08): il ritiro eseguito a metà, e la metà mancante è la più istruttiva

L'atto 46 aveva sbloccato il ritiro degli `on-dark` correggendo il fondo del secondary. Qui si
esegue — e la parte che **non** si esegue vale più di quella che si esegue.

### Prima, un controllo su me stesso

L'atto 46 concludeva «le due famiglie ora coincidono a dark». Ma **coincidere fra loro non è
coincidere col kit**: il criterio è il kit, e due modelli possono sbagliare insieme. Misurato
dal DOM dentro `.mode-dark`, **col mouse vero**:

| | enabled | hover |
|---|---|---|
| `.btn-primary` | #FFFFFF / #FFFFFF / testo #0047BB | #4270E4 / #4270E4 / #FFFFFF |
| `.btn-secondary` | trasparente / #FFFFFF / #FFFFFF | #4270E4 / #4270E4 / #FFFFFF |
| `.btn-default` | trasparente / trasparente / #FFFFFF | trasparente / **#FFFFFF** / **#FFFFFF** |

Per primary e secondary l'hover a dark è lo stesso di light (#4270E4): la conclusione dell'atto
46 **regge**. Per il text button no.

### Eseguito: `button/default/on-dark` ritirato

Le **5 istanze** migrate su `on-light` con `swapComponent`, ri-applicando il pin `Theme=dark`
**sull'istanza** — è lì che stava, non su un antenato. Verificate in call separata: geometria
identica (116×36), etichetta e icona intatte, e la resa **#FFFFFF / #FFFFFF / etichetta
#0047BB**, cioè esattamente la misura del kit. Zero residui. Set eliminato (16 varianti) con
guardia sulle istanze, template rimosso, e la nota sul contesto `.mode-dark` confluita nel
template chiaro — che ora copre entrambi i temi. Sezioni normalizzate e fila rifilata.

### Non eseguito, e la ragione è misurata

`button/text/on-dark` **resta**. Il gemello chiaro non è quello che sembra: è
`button/text/**on-white**`, perché lega lo **stesso token** dell'etichetta
(`interaction/label`), mentre `on-light` usa `text`, che è la famiglia a etichetta neutra. Ma
`on-white` risolto a dark coincide con `on-dark` solo su **10 varianti su 16**: sulle sei di
hover e pressed dà `#4270E4` dove il kit dà **bianco**. Ritirarlo ora rifarebbe l'errore che
l'atto 46 aveva appena evitato.

> **Il conteggio complessivo era un'esca.** `on-light` coincideva con `on-dark` su 14 varianti
> su 16 e `on-white` solo su 10: a contare le righe, il gemello sembrava `on-light`. Ma la
> variante **in uso** coincide in entrambi, e a light le due divergono per **enfasi** — blu
> contro neutro — che è esattamente la distinzione che i due nomi portano. La domanda giusta
> non era «quale somiglia di più» ma «quale lega lo stesso ruolo».

### E il difetto che ne esce, più grosso del ritiro

Misurando l'hover **col mouse vero e con un controllo positivo** — la sottolineatura che il kit
aggiunge, senza la quale un «non cambia» non prova niente — viene fuori che **il kit non cambia
il colore in hover** né sul text button né sul link:

- `.btn-default:hover` → resta #0047BB a light, **bianco** a dark, e aggiunge la sottolineatura;
- `.btn.btn-link:hover` → resta **#0047BB**, non il `#4270E4` che il CSS dichiara alla riga
  10332. Qualcosa lo sovrascrive, e la descrizione del componente in Figma asserisce il valore
  del **CSS**, non quello reso.

In Figma entrambe le famiglie legano `label/hover` = #4270E4: **hover inventato, in tutti e due
i temi**. Nuova voce **alta** in `PIANO.md`, ed è il vero prerequisito del ritiro rimasto.

> Il primo giro di questa misura, senza controllo positivo, aveva prodotto un «l'hover non
> esiste» che sarebbe stato falso per metà: su un elemento l'hover non si era proprio attivato.
> **Una prova negativa senza un caso positivo nella stessa passata non è una prova** — ed è la
> terza volta che questa regola cambia una conclusione.

---

## Quarantanovesimo atto (05/08): l'hover inventato, il colore che non esiste, e il ritiro che arriva ultimo

Il ritiro degli `on-dark` è finito, ma nessuno dei passi che l'hanno permesso era una
migrazione: erano tre **difetti di valore** in fila, ognuno trovato mentre si verificava il
precedente.

### 1. L'hover, e un'incoerenza dentro la stessa famiglia

Misurato col mouse vero e con **controllo positivo** (la sottolineatura che il kit aggiunge:
senza quella, un «non cambia» non prova che l'hover si sia attivato), il kit **non cambia il
colore in hover**: `.btn-default` resta #0047BB a light e **bianco** a dark; `.btn.btn-link`
resta **#0047BB** — non il `#4270E4` che il CSS dichiara alla riga 10332. Qualcosa lo
sovrascrive, e la descrizione del componente in Figma asseriva il valore del **CSS**, non
quello reso.

Ma la lettura variante per variante ha ristretto il difetto: `on-light` e `on-dark` legavano
**già** il token giusto, e `on-white` lo legava su due varianti su quattro. Non era una
famiglia sbagliata: era **un'incoerenza fra fratelli**, che si vede senza bisogno di alcun
riferimento esterno. Ripuntate le tre letture sbagliate.

### 2. Il colore che nel kit non esiste

Verificando il `pressed` è saltato fuori il difetto più grosso della giornata. I tre token
`interaction/default/{background,border,label}/pressed` aliasavano `color/blue/25` = **#03338F**
— e quel valore compare **zero volte** in tutti i css e scss del kit. **#00297A** invece
compare 5 volte in `core.css`, è dichiarato in `dls/_variables.scss`, ed è esattamente il colore
degli `:active` di primary, secondary e default (`core.css:10210-10236`).

> **L'errore non era nella primitiva ma nella scelta del gradino**: `color/blue/20` esisteva già
> col valore giusto. Ripuntare i tre alias ha spostato **29 nodi in 4 famiglie**, e la guardia
> ha asseritо *entrambi* i valori — quello che si lascia e quello su cui si va — prima di
> scrivere.

E la firma che l'ha trovato è quella già scritta nella skill: **un numero che il kit non rende
mai è una prova più forte di uno che rende.**

### 3. Il pressed del text button cambia col tema

Ultimo residuo: a light il text button premuto è #00297A, a dark è **bianco**
(`core.css:10268-10275`). Un token costante non può dirlo: creati
`Theme:interaction/{label,border}-pressed` (#00297A / bianco) e ripuntate le 5 letture — due
delle quali legavano perfino `label/hover` **su una variante pressed**, cioè lo stato sbagliato
oltre al valore.

### Il ritiro, finalmente

`button/text/on-dark` ritirato (16 varianti), 5 istanze migrate su **`on-white`** — il gemello
che lega lo stesso token dell'etichetta — col pin `Theme=dark` ri-applicato sull'istanza e
verificato: etichetta **bianca**, geometria 84×36 invariata, zero residui. Con
`button/default/on-dark` dell'atto 48 fanno **due set e 32 varianti** in meno, e i template
corrispondenti rimossi.

Resta `button/icon/on-dark`: zero istanze, ma **la ridondanza non è misurata** — e dopo tre
sorprese di fila non la do per scontata.

### Cancello

`tsc` 0 errori; `parse` exit 0, **257** template, zero duplicati; `check_template_props` pulito;
tavola Action riletta in call separata dopo ogni eliminazione.

---

## Cinquantesimo atto (05/08): i cinque modificatori, e due che non erano della famiglia

Misurati tutti e cinque in isolamento (tabella in `scratchpad/kit-misure-tag-a-button.md`), e la
misura ha smontato il lotto: non sono cinque cose dello stesso tipo.

### Due sono relazioni col contenitore — e diventano property non visive

`btn-ellipsis` (`max-width:100%` + troncamento) e `btn-xs-expand` (`width:100%` sotto 768) non
descrivono il bottone: descrivono **quanto spazio prende nel contenitore**. In un contenitore da
200px il bottone col testo lungo passa da **325,75** a **200**; `btn-xs-expand` vale 200 a 375 e
86,42 a 1200.

In Figma non si possono dire come varianti — **la sizing mode non si lega a un modo**, quindi
«FILL solo sotto 768» non è esprimibile — e come varianti sarebbero comunque una promessa falsa,
perché il pieno dipende dal contenitore. Aggiunte quindi a `button/default/on-light` come
**property BOOLEAN non visive**, `Full Width At Xs` e `Truncate Label`, lette dal template: il
comportamento lo dichiara chi compone (istanza a FILL), la property emette la classe. È la
stessa forma di `Is Link`, e la ragione è la stessa — **una property che serve al codice non
deve inventare un disegno.**

### Uno è una taglia, uno è un modificatore di padding, e si distinguono da un dato

- **`btn-xxs` è una taglia**: cambia padding **e** metriche del carattere (interlinea **20**
  contro 30 di `xs`), altezza **26**. E soprattutto **da solo rende identico a `btn-xxs
  btn-cta`**: non ha bisogno del modificatore, cioè è autosufficiente.
- **`btn-cta` è un modificatore di padding**: 13,008 al posto di 24 a taglia piena, 2 con
  `btn-xs`, più `margin-right: 0` sull'icona (`core.css:10011-10022`). È **ortogonale** a Size —
  ed è esattamente perché è ortogonale che `button/icon` lo emette sempre.

Nessuno dei due è stato costruito, e la ragione è dichiarata: `xxs` chiede un token semantico di
interlinea **20** che oggi non c'è (l'unico 20 nel file è la primitiva `typography/line-height/2`,
e legarla su un nodo sarebbe un salto di tier); `btn-cta` con etichetta chiede una decisione di
modellazione, perché un booleano **non può cambiare un padding** e chiamarlo un valore di `Size`
sarebbe un nome falso su un asse che oggi è onesto.

### E uno non era della famiglia

**`.btn-addon` non è un bottone**: `core.css:10305-10320` azzera fondo, padding, margini,
`line-height` e il gap dell'icona — lo **smonta**. Nel kit è il trigger del popover dentro il
campo (`<button class="btn btn-addon" data-toggle="popover">`,
`pills-light-genericform.html:194,218,1085`), quindi è materia della famiglia **Input**: è
l'addon in coda del `text-field` — quello a cui ho appena aggiunto `Icon Type` — che oggi il
template emette come `<a href title>` invece che come quel `button`.

> **Un elenco di modificatori con lo stesso prefisso sembra un lotto omogeneo e non lo è.** Di
> cinque `.btn-*`: due erano rapporti col contenitore, uno una taglia, uno un modificatore
> ortogonale, e uno apparteneva a un'altra famiglia. Il prefisso è una convenzione di scrittura
> del CSS, non una tassonomia — e trattarlo come tale avrebbe prodotto cinque varianti dello
> stesso tipo, tutte sbagliate in modo diverso.

---

## Cinquantunesimo atto (05/08): la terza famiglia, e la terza volta che il duplicato aveva ragione

`button/icon/on-dark` era l'ultima, e l'unica con **zero istanze**: sembrava una cancellazione
libera. Il test l'ha smentita per la terza volta di fila — **7 varianti su 24 divergevano, e su
tutte aveva ragione `on-dark`**.

### Due classi, entrambe con la stessa firma

- **Il fondo del secondary enabled** legava `background/inverted` (#FFFFFF) **a taglia piena** e
  `surface` (#000000 a dark) **a taglia xs**: due token diversi per lo stesso stato della stessa
  famiglia, ed entrambi sbagliati — il kit, misurato nella vetrina scura, rende **trasparente**.
- **Il `secondary/xs` disabled** non aveva **alcun fondo**, dove la gemella a taglia piena ne ha
  uno bianco. Anche qui: il kit da disabilitato rende bianco in entrambi i temi.

> Tre difetti in una famiglia sola, e tutti e tre si vedono **senza guardare il kit**: due
> varianti sorelle che legano token diversi per lo stesso stato, e una che non lega niente dove
> l'altra lega. L'incoerenza fra fratelli non ha bisogno di un riferimento esterno per essere
> un difetto — è la ragione per cui conviene diffare un set **contro se stesso** prima che
> contro il codice.

### E l'icona che non cambia mai

Sul tertiary, `on-light` legava `icon/hover` e `icon/pressed`; misurato, **il fill dell'icona non
cambia con lo stato** — resta `interaction/icon` (#0047BB a light, bianco a dark) in enabled,
hover e pressed. Il bordo invece compare: #00297A a light, bianco a dark, cioè il token
`interaction/border-pressed` creato per il text button.

La misura del `:active` è stata fatta **forzando lo pseudo-stato via CDP**
(`CSS.forcePseudoState`), con controllo positivo: il primary a light passa a #00297A. Ed è
servito anche a scartare una passata precedente: nel giro con l'hover «vero» **a light nessun
hover era scattato** — nemmeno sul primary, che invece cambia — quindi quelle letture erano
nulle e sono state buttate.

### Cancello

Dopo le correzioni: **24 varianti su 24** identiche, e il ritiro è diventato una cancellazione
senza migrazione (zero istanze). Con gli atti 48 e 49 fanno **tre set e 56 varianti** in meno,
tre template rimossi, e il **Parcheggio 3 è chiuso**.

`tsc` 0; `parse` exit 0, **256** template, zero duplicati; `check_template_props` pulito; tavola
Action riletta in call separata.

---

## Cinquantaduesimo atto (05/08): il bordo dei campi, e una voce di backlog falsa su entrambe le domande che poneva

La voce diceva: «il bordo del campo disabilitato è legato al colore sbagliato — il kit dà
`border-bottom: 2px #909194`, non `#C6C6C9`. Due domande insieme: il **colore** (sbagliato) e la
**forma** (il kit disegna solo in basso, Figma mette lo stroke sull'intero box)».

**Nessuna delle due era vera.** `#C6C6C9` è esattamente ciò che il kit rende sul disabilitato —
`#909194` è il colore dello stato **abilitato**, cioè il difetto era il confronto fra due stati
diversi. E la forma era già giusta: `select` e `text-field` portano `strokeBottomWeight` sul solo
lato basso, non uno stroke sul box. La voce nasceva da una lettura corrotta di due mesi prima
(`borderTopColor` su un bordo di larghezza 0, un colore che non disegna niente), e ri-misurare
**tutti e quattro i lati con larghezza *e* stile *e* colore** l'ha smontata in una passata.

Misure complete in `scratchpad/kit-misure-campi-bordo.md` (2 pagine × 4 larghezze × 6 stati ×
3 famiglie, **nessuna variazione col breakpoint**). Il difetto vero era un terzo, e ce n'erano
altri tre di fianco.

### Quel che è stato corretto

| | difetto | dove |
|---|---|---|
| 1 | **il tratteggio del disabilitato ha tre pattern diversi e nessuno è quello del kit** — `[6,6]` su `select`, `[4,4]` su `text-field` e `text-area`, contro il `[6,4]` misurato | 8 nodi, 6 varianti |
| 2 | **il bordo a riposo della `text-area` è `#909194`** dove il kit rende **`#CCCCCC`** | 3 varianti |
| 3 | **`select` in `warning` e `valid` disegna un bordo NERO** (`content` legato a `color/neutral/0`) e ci appoggia sopra una `LINE` «Active indicator» col colore giusto | 4 varianti |
| 4 | **una variante di `text-field` ha i due `input` di colore diverso**: `valid, content=placeholder` porta `#006D36` sul campo e **`#DF7400`** sul campo centesimi | 1 nodo |

Il 3 non è una ridondanza innocua: `content` è alto 28 e il suo stroke è `INSIDE` (occupa
y 54–56), la `LINE` sta a y 56 con stroke `CENTER` 2 (occupa y 55–57). L'unione è una banda di
**3px**, il cui pixel più alto è **nero**. Sciolto rimettendo il colore sul bordo del `content` —
lo stesso meccanismo che `error` usava già — e cancellando le 4 `LINE`, con guardia che rifiuta
di cancellare se il bordo colorato non è ancora al suo posto.

Creato `text-area/border-default` = `#CCCCCC` nella collection `Component` (modo unico), letterale
come `square-control/border-default`, con la cascata scritta nella descrizione. 43 varianti
rilette in call separata: tutte allineate al kit, e in ogni variante di `text-field` i due `input`
descrivono ora **una sola** riga di bordo. Tavola Input riletta: origine `(0,0)`, 5 sezioni a
`y=0`, gutter 200, ordine alfabetico, zero sciolti, zero sovrapposizioni ai due livelli, margine
`[80,80,80,80]` su tutte, sfondi uniformi.

### Il fotogramma, di nuovo — e stavolta produceva una modifica, non un valore

> **Una misura che coincide col valore di partenza non è una misura di «nessun cambiamento»**
> finché non hai escluso che sia il fotogramma zero di una transizione.

La prima lettura del focus dava `2px #909194`: **larghezza cambiata, colore no**. Conclusione
apparente — *il kit tiene il colore a riposo e raddoppia solo lo spessore, quindi il blu di Figma è
inventato* — e con essa una correzione su **5 varianti in 3 famiglie, nella direzione sbagliata**.
`.form-control` ha una transizione su `border-color`: letture successive davano `rgb(111,128,157)`
e `rgb(33,88,178)`, punti sulla retta `#909194 → #0047BB`.

La trappola «una transizione fa misurare un fotogramma» era **già scritta** in `CLAUDE.md` dal
ciclo toggle. Non è bastata, perché lì aveva prodotto un valore intermedio *visibilmente strano*,
mentre qui produce il valore di partenza — che è la cosa più innocua che una misura possa
restituire. La forma pericolosa di quella trappola non è il numero assurdo: è **il falso negativo**.

Il controllo che l'ha chiusa non è un'attesa più lunga (che l'avrebbe risolta e basta): è aver
**chiesto al motore quali regole matchano** — `CSS.getMatchedStylesForNode` via CDP — invece di
dedurlo dalla specificità. Risposta in una riga, `border-color:#0047bb;border-width:2px`, e con
essa anche la certezza che *quella* regola era l'unica in gioco. Dedurre la cascata a mano aveva
già dato un risultato giusto per caso poche ore prima; qui avrebbe dato quello sbagliato.

### E un difetto che il censimento non poteva vedere, perché non lo leggeva

Il primo censimento dei bordi riportava peso, allineamento, colore e legame — non `dashPattern`.
Con quei campi il disabilitato risultava **corretto ovunque**, e l'unica ragione per cui il
tratteggio è emerso è che lo script di scrittura stampava il valore *precedente* di ogni campo che
stava per toccare. Da lì i tre pattern divergenti.

> **Un censimento riporta i campi che legge, e il suo silenzio su un campo non letto è
> indistinguibile dal suo silenzio su un campo corretto.** Far stampare allo script di scrittura il
> valore che sta sostituendo costa una riga e trasforma ogni modifica in un piccolo censimento
> sulla proprietà giusta — quella che hai deciso essere rilevante nel momento in cui la scrivi.

E il segnale che ha ordinato tutto è sempre lo stesso, tre volte in un atto solo: **l'incoerenza
fra fratelli**. Tre pattern di tratteggio in tre famiglie che modellano lo stesso stato; `warning`
e `valid` che disegnano il bordo con un meccanismo diverso da `error` dentro **lo stesso set**; due
`input` della stessa variante con colori diversi. Nessuna delle tre ha richiesto un riferimento
esterno per essere vista — e la quarta, il `#CCCCCC`, è l'unica che ha richiesto il kit, perché lì
i fratelli erano coerenti **nel modo sbagliato**.

### Resta aperto, misurato

- **`text-area` chiama `focused` l'asse che `select` e `text-field` chiamano `active`.** Stesso
  stato, stesso kit, due parole. È una rinomina che tocca ogni consumatore e il template Code
  Connect: da fare, ma dichiarandola.
- **`text-field/search`**: il nodo `wrap` porta un anello `#0047BB` `OUTSIDE` su **entrambe** le
  varianti, `default` compresa, e il set non ha una variante di focus. Il kit dà
  `.form-searchbar .form-control { border: 1px solid #909194; border-radius: 1.875rem }` e una
  regola `:focus` **vuota** (`core.css:5130`). Da misurare su una pagina che renda la searchbar.

---

## Cinquantatreesimo atto (05/08): la riga che avevo appena scritto era già falsa

Nell'atto 52 ho chiuso una voce di backlog falsa e, nella stessa passata, ne ho aperta un'altra:
«`text-field/search`: anello blu anche a riposo — il nodo `wrap` porta uno stroke `#0047BB`
`OUTSIDE` su entrambe le varianti». Misurata poche ore dopo, **anche quella era falsa**, e per una
ragione che avrei dovuto riconoscere: **il nodo non è del componente che accusavo.**

`wrap` non è il campo di ricerca. È il `wrap` interno delle due istanze annidate di
`button/icon/on-light`, e lì il blu è **giusto**: il bottone della searchbar è
`.btn.btn-cta.btn-primary`, che rende un bordo 1px `#0047BB` su fondo `#0047BB`. Il bordo proprio
del campo è corretto — 1px `#909194` `INSIDE`, raggio pieno, h 60, identico a 375·768·992·1200.

> È la forma d'errore delle «191 istanze» (atto 24) in un'altra veste: **ho attribuito al genitore
> un nodo del figlio.** Là contavo le istanze del figlio credendole del parent; qui leggevo lo
> stroke del figlio credendolo del parent. In entrambi i casi il censimento era corretto e
> l'imputazione no, perché lo script appiattiva l'albero e stampava solo il nome del nodo.
> Un censimento che cammina in profondità deve stampare **il percorso**, non il nome — e finché non
> lo fa, ogni sua riga è un'affermazione su un componente che non ha ancora identificato.

E la voce era sbagliata anche nel modo in cui usava il CSS. Diceva «la regola `:focus` della
searchbar è **vuota** (`core.css:5130`), quindi il campo non cambia a fuoco». Misurato: cambia
eccome — 2px `#0047BB` — perché il blu arriva dalla regola **generica**
`.form-group:not(.has-*) .form-control:focus` (`:4949`). **Una regola vuota non è l'assenza di una
regola**: è l'assenza di una *specializzazione*, e la cascata continua a valere.

### Ma la misura che smontava la voce ne ha trovata una più grande

Verificando il fuoco sono arrivato all'anello arancione: ogni `.form-control` a fuoco riceve
**`outline: 3px solid #E47701`, offset 0**, oltre al bordo blu. Provato per due strade con
controllo positivo — Tab da tastiera e `focus()` programmatico, `:focus-visible` vero in entrambe —
perché un `outline` che compare solo con una delle due sarebbe stato un artefatto del metodo.

In Figma nessuna variante `active` o `focused` lo modella. E il token **c'è**:
`color/accessibility/border/focus` risolve a `color/orange/focus` = `#E47701`, esattamente il valore
misurato, e ha **zero legami** su tutte e quattro le page dei componenti (Input, Action,
Containment, Feedback).

> **Un token con zero legami non è necessariamente morto: può essere una promessa non mantenuta.**
> La regola del §9 dice che «zero istanze» non autorizza una cancellazione perché una libreria è
> fatta per avere consumatori altrove. Qui il caso è più netto e va nella direzione opposta: il
> consumatore dovrebbe stare **in questo stesso file**, il kit rende quella cosa su quasi ogni
> famiglia interattiva (`core.css:1380-1440`: `.btn`, `.form-control`, checkbox, radio, `.switch`,
> `.toggles`, `.box-rack`, `.square-control`), e il valore del token coincide al numero con la
> misura. Non avanza un token: **manca il consumatore.** E la differenza fra le due letture è
> l'unica cosa che decide se la voce di backlog dice «cancella» o «costruisci».

Non l'ho costruito. Il meccanismo va deciso una volta per tutte — Figma ha un solo stroke per nodo,
quindi bordo *più* outline chiedono un anello in `layoutPositioning: ABSOLUTE`, un effetto a raggio
0 e spread 3, o un frame contenitore — e attraversa quasi tutte le famiglie: è una voce **alta** di
PIANO, non una rifinitura di fine giro. Con essa si chiude anche la variante `active` che manca a
`text-field/search` e che i suoi due fratelli hanno: costruirne metà adesso e metà dopo è peggio
che aspettare.

---

## Cinquantaquattresimo atto (05/08): l'anello di focus, il meccanismo scartato, e il difetto che si è fatto trovare da solo

L'atto 53 aveva lasciato la voce «nessun componente modella l'anello di focus» dichiarando che il
blocco era la **scelta del meccanismo**. Deciso e realizzato su Input.

### La misura che decide il raggio

Al pixel, scala 8, dopo che la transizione è finita: `bianco | blu 2 | arancione 3 | bianco`, senza
spazio fra bordo e anello (`outline-offset: 0`), e l'anello gira su **tutti e quattro i lati** anche
dove il bordo non c'è — perché l'`outline` circonda l'elemento, non i suoi bordi.

E poi l'angolo, che è la misura che nessuna scansione *sul lato* può dare: su un campo a **raggio 0**
l'angolo dell'outline è **perfettamente quadro**; su uno a **raggio 8** è un arco. Regola:
`raggio anello = r > 0 ? r + 3 : 0`. Avevo scritto `r + 3` per tutti, che è giusto per la textarea e
sbagliato di 3 su ogni campo squadrato — corretto prima di chiudere, ma solo perché ho misurato
l'angolo invece di dedurlo.

### Il meccanismo scartato, e perché è la parte utile

Primo tentativo: `DROP_SHADOW` con `offset 0, radius 0, spread 3, showShadowBehindNode: false`. È
l'idioma Figma per un outline, e **non ha reso niente**. Causa: quei cinque nodi hanno `fills: []`, e
**un'ombra Figma è proiettata dai pixel dipinti, non dal box**.

> **`absoluteRenderBounds` diceva di sì.** Le bounds erano cresciute di esattamente 6 in entrambe le
> dimensioni — l'ombra entrava nel *calcolo del box* senza arrivare ai pixel — mentre la scansione
> dell'export dava `bianco | blu 2 | bianco`, senza una traccia di arancione. Le render bounds sono
> il giudice della **geometria**, non della **pittura**: qui hanno confermato una cosa che non
> accadeva. Quando le due prove divergono, vince quella che guarda i colori.

E la lezione di modellazione:

> **Il meccanismo deve seguire la semantica, non l'apparenza.** Un `outline` CSS è una scatola
> separata dal bordo e **indipendente dallo sfondo dell'elemento**; un'ombra dipende dal
> riempimento. Sceglierla legava la resa dell'anello a una proprietà che con l'anello non c'entra —
> ed è esattamente il modo in cui è fallita. La forma giusta è un frame `focus-ring` in
> `layoutPositioning: ABSOLUTE`, `−3/−3`, `+6/+6`, stroke **3 INSIDE** (che cade su `[−3,0]` e
> `[w,w+3]`, cioè subito fuori dal border-box), `STRETCH/STRETCH`, legato al token.

Verifica: sporgenza `3/3/3/3` su tutte e cinque le varianti; l'export Figma dà `arancione 3 | bianco
38 | blu 2 | arancione 3` al centro e un anello pieno da 46 ai lati. Tavola Input al cancello, zero
sbordi dai component set.

### Il difetto che si è fatto trovare da solo

Il `DROP_SHADOW` non rendeva perché i campi non hanno fill — e questo, guardato bene, non era una
circostanza dell'esperimento: era un **difetto di fedeltà**. Il kit dà `.form-control
{ background-color: #fff }` in ogni stato tranne `disabled` (trasparente). In Figma **59 nodi campo
su 59** avevano `fills: []`, e **nessun antenato** dipingeva al posto loro fino al component set.

Legati i **51** non-disabled a `color/display/surface/default` — il token che `text-field/search`
usava già per la stessa cosa — e lasciati gli **8** disabled senza fill. Geometria dei tre set
invariata.

> **Un difetto invisibile alla resa può farsi trovare solo da qualcos'altro che dipende da lui.**
> Su tavola bianca nessun confronto visivo lo avrebbe mai mostrato, e nessun censimento dei colori lo
> cercava: `fills: []` non è un valore sbagliato, è un'**assenza**, e le assenze non compaiono negli
> indici per valore. È emerso come effetto collaterale di un tentativo fallito — il che è un
> argomento pratico per **provare il meccanismo sul campo prima di dichiararlo**, invece di scegliere
> quello che sulla carta sembra più elegante.

### Cosa resta

Le famiglie che **non hanno affatto un asse di fuoco** — bottoni (`State = enabled|hover|pressed|
disabled`), toggle, `square-control` — dove il kit l'anello lo rende eccome. Aggiungerlo lì non è
una rifinitura: è un asse in più moltiplicato per tutti gli altri, e va deciso a parte. Il
meccanismo però adesso è fissato e ha un precedente funzionante, quindi la voce non è più bloccata
da una domanda di forma ma da una di costo.

---

## Cinquantaseiesimo atto (05/08): «ma quindi non andrebbero tolti i ring sulle varianti non hover?»

Domanda dell'utente, subito dopo che avevo scritto io stesso che a fuoco il bottone rende i colori
dell'hover. La conclusione sembra immediata — se il fuoco *è* l'hover, l'anello su `enabled` disegna
una cosa che il kit non produce mai — e per **due famiglie su sette** è esattamente così. Per le
altre cinque no, e il motivo è che avevo generalizzato da `btn-primary`.

Misurato di nuovo, **una combinazione di classe per volta, ogni elemento da solo** in un contenitore
pulito (la lezione dei fratelli, atto 42):

| famiglia Figma | classe | a fuoco |
|---|---|---|
| `button/default/on-light` primary e secondary, entrambe le taglie | `.btn-primary` / `.btn-secondary` | **colori dell'hover** + anello |
| `button/icon` primary e secondary | `.btn-cta.btn-primary` / `.btn-cta.btn-secondary` | **colori dell'hover** + anello |
| `button/text/*` a `Size=xs` | `.btn-xs.btn-default` | **solo l'anello** |
| `button/text/*` a `Size=default` | `.btn-default` | bordo **trasparente → #0047BB** |
| `button/icon` `Type=tertiary`, entrambe le taglie | `.btn-cta.btn-default` | bordo **trasparente → #0047BB** |
| `link/default` | `.btn-link` | **sottolineatura** (+ bordo a trasparente a xs) |
| controllo: `disabled` primary e secondary | `.disabled` | **solo l'anello**, i colori disabled restano |

Tolti quindi **8 anelli**: le sole `State=enabled` di primary e secondary nelle due famiglie dove il
fuoco coincide con l'hover. Restano 72. Il controllo positivo su `disabled` è ciò che ha impedito di
togliere anche quelli: un `<a class="btn disabled">` resta focalizzabile e conserva i suoi colori,
quindi `disabled` + anello è una resa vera.

> **Una regola misurata su un esemplare non è una regola della famiglia.** Avevo scritto «nel kit
> `:focus` su un bottone rende i colori dell'hover» dopo averlo visto su `btn-primary`, e l'avevo
> messo nel template come regola generale. Vale per due famiglie su sette. La domanda dell'utente
> ha costretto a rimisurare *per famiglia*, e la tabella che ne esce dice tre cose diverse dove la
> frase ne diceva una.

### E la rimisura ha trovato una terza resa che non esiste in Figma

Su `button/text/*` a taglia default e su `button/icon` `Type=tertiary`, il fuoco porta il bordo da
**trasparente a #0047BB**: non è `enabled`, non è `hover`, e **nessuna variante Figma la rende**.
L'anello da solo non basta a raccontarla. Nuova voce di PIANO: è un valore di `State` in più o una
seconda proprietà, e va deciso.

### La conseguenza scomoda, registrata e non eseguita

Poiché sui bottoni pieni `:hover` e `:focus` condividono la dichiarazione, per disegnare un bottone
a fuoco si sceglie `State=hover` + `Focus Ring=true`. **I pixel sono giusti e il nome mente sullo
stato.** Il nome onesto sarebbe `hover-focus`; rinominare un valore di variante rompe ogni
consumatore e ogni template, quindi resta scritto qui e in PIANO invece che nel file.

> C'è anche un argomento contro la rimozione, e va detto perché non è debole: una property BOOLEAN il
> cui nodo manca in alcune varianti **non fa niente, in silenzio** — la stessa classe di difetto dei
> «due parametri a metà» dell'atto 47. Ha perso contro il criterio del progetto: una property inerte
> non è un difetto di **resa**, mentre una combinazione che disegna ciò che il kit non disegna lo è.
> Ma è una scelta fra due mali, non una soluzione, e la ragione per cui il silenzio è tollerabile qui
> è che cade **esattamente** sulla combinazione che non deve essere usata.

---

## Cinquantasettesimo atto (05/08): le cinque famiglie toggle, e due guardie che avevano ragione a metà

Chiuse le ultime cinque. **108 anelli su 12 famiglie**, firma unica, property `Focus Ring` a `false`
ovunque. Il bersaglio è stato misurato famiglia per famiglia dal DOM, e **non è mai stato scontato**:

| famiglia | dove atterra l'anello nel kit | scatola misurata |
|---|---|---|
| checkbox/radio non-boxed | il **`label`**, che copre **tutta la riga** (`padding-left: 36`) | 255×28, offset `0,0` dal `.form-check` |
| switch (`.toggles .lever`) | la **sola pista** | 36×16, raggio 32 |
| boxed | il **`::before` del `.box-wrap`**, non l'elemento | 1088×120, raggio 8 |
| square-control | `.square-control-button`, tutto il controllo | 260×195, raggio 8 |

Da cui una decisione dichiarata: **`toggle/element/checkbox-radio` non riceve l'anello.** È l'atomo
che modella la sola casella, e nel kit il contorno sta sul `label` — mai sulla casella da sola. Metterlo
lì avrebbe disegnato uno stato che non esiste.

E una conferma della lezione del ciclo toggle: **`.lever` indica due cose diverse**, e il discriminante
è l'antenato. Dentro `.switch` il `.lever` misura 148,8×35 — tutto il controllo, testo compreso; dentro
`.toggles` misura 36×16 — solo la pista. La famiglia Figma `toggle/single/switch` modella la seconda,
quindi l'anello va sulla pista e non sulla riga.

### Le due guardie che hanno fermato lo script, e in che senso avevano ragione a metà

**La prima**: `set.findOne(n => n.name === 'focus-ring')` come test di «l'ho già fatto» ha saltato
`toggle/single/switch` e `toggle/boxed-group` — perché `findOne` **scende dentro le istanze annidate**,
e quei due contengono istanze di famiglie a cui avevo appena messo l'anello *nella stessa passata*. Il
test diceva «già presente» di un anello che era di qualcun altro.

> **Un test di idempotenza che guarda il sottoalbero deve escludere ciò che il sottoalbero eredita.**
> La discriminante c'è ed è gratuita: gli id dei figli d'istanza contengono `;`. Senza quella riga lo
> script si dichiara completo mentre due famiglie su cinque non sono state toccate — e il fallimento è
> **silenzioso e positivo**, cioè della specie peggiore.

**La seconda**: la guardia «togliere il ritaglio non deve far comparire nient'altro» ha fermato
`toggle/element/switch`, dove il `Handle` sporge di 2px sopra e sotto la pista. Ma quel pomello è **il
disegno del kit** (20 su una pista da 16), e quella famiglia aveva **già** `clipsContent: false`: lo
sbordamento era visibile prima e visibile dopo. La guardia era formulata male, non il file.

> **La domanda giusta non è «qualcosa sborda» ma «spegnere il ritaglio rivelerebbe qualcosa che oggi è
> nascosto».** Riformulata così — controllare *solo i nodi che oggi ritagliano davvero* — ha trovato 9
> contenitori, li ha spenti tutti e non ha più fermato niente. Una guardia troppo severa costa quanto
> una troppo permissiva: la prima ti blocca su un non-difetto, e la tentazione successiva è disattivarla.

Nota di passaggio, un'altra incoerenza fra fratelli: in `toggle/single/checkbox-radio` **una variante su
sedici** ritagliava e quindici no.

Tavole Action e Input al cancello dopo le scritture: origine `(0,0)`, sezioni a `y=0`, gutter 200,
ordine alfabetico, zero sciolti, zero sovrapposizioni ai due livelli, margini `[80,80,80,80]`, sfondi
uniformi.

---

## Cinquantottesimo atto (05/08): tre righe di tipografia, e in tutte e tre il carrier giusto esisteva già

Aperto il gruppo delle medie dalla riga che ne bloccava altre due — «17 nodi `Label` legano la
tipografia per nodo invece di indossare un text style». **Era falsa**, e le due che bloccava sono state
corrette in mezz'ora perché il pezzo mancante, ogni volta, era già nel file.

### La riga falsa

Censite tutte e otto le page dei componenti confrontando **id per id** il legame del nodo con quello
del suo stile: **1561 legami ereditati, zero nodi senza stile, un solo scostamento**. È esattamente il
falso positivo contro cui mette in guardia la skill — un TEXT che indossa uno stile riporta il legame
*dello stile*, e chi legge il nodo da solo conta migliaia di legami inesistenti.

E l'unico scostamento **non era un override**: su `Modal title` il nodo legava `lineHeight`, e lo
**stile non lo legava affatto**. Non era il nodo a scavalcare lo stile: era lo stile a non portare il
campo, e il nodo a compensare.

### Il token che sembrava vivo e non dipingeva niente

Andando a legare lo stile, la guardia ha fermato tutto: il token `modal/title/line-height` vale **37**,
il nodo rende **37,1429**. Il legame del nodo era **inerte** — lo stile portava il numero come
letterale e vinceva, quindi il token sbagliato non si vedeva da nessuna parte.

Quale dei due fosse giusto lo diceva una misura di un ciclo precedente, già in `scratchpad`:
`h2.modal-title` rende **26 / 37,1429 / 700**, e il 37,1429 è **derivato** — `.modal-header
.modal-title` cambia solo la `font-size` a 26 e lascia a Bootstrap il moltiplicatore `1.42857143`.
Nella scala tipografica del kit il gradino 26/37,14 non esiste. Corretto il token al valore misurato,
legato lo stile, resa **invariata**: 37,1429 prima e dopo.

> **Un legame inerte è peggio di un legame assente**: dichiara un'intenzione, supera ogni censimento
> «questo token è usato?», e non ha nessun effetto. Si trova solo confrontando il **valore risolto** con
> il **valore reso** — che è la regola «misura il valore efficace, non quello dichiarato» applicata al
> livello del carrier invece che a quello del nodo.

### La pastiglia: numero giusto, causa muta, e uno stile condiviso da non toccare

La riga diceva «alta 36 dove il kit dà 35,008» e indicava l'interlinea dell'etichetta. Il numero era
giusto. Ma il 29,008 (`1.813rem`) **non appartiene a nessuna «chip»**: è di `.switch input +
span.lever` e `.link-lever`, le due forme a pillola — e lo dice **il template stesso**, scritto in un
giro precedente: «nel kit questo è lo switch/lever del DLS, non un chip: nel kit la parola non esiste».

Il punto che rendeva la correzione pericolosa: le 12 etichette indossavano `component/button/label/xs`
con interlinea 30, e **per i bottoni 30 è giusto** — misurato, `.btn-xs` dà `line-height: 30px` e
altezza 36. Cambiare lo stile condiviso avrebbe corretto la pillola rompendo otto famiglie di bottoni.

Ripuntate allo stile `component/link/lever/label`, che **esisteva già**, legato al token
`link/lever/line-height` = 29,008, che **esisteva già**. Componente 36 → 35, etichetta 30 → 29.

### E la sottolineatura, terza volta

`component/button/label/xs-hover` esisteva, con `textDecoration: UNDERLINE`, e **non lo indossava
nessuno**. Misurato col mouse vero e con controllo positivo: `.btn-xs.btn-default` in hover
sottolinea, a taglia default **non cambia niente** — e le varianti default indossavano già
`component/button/label/md` senza sottolineatura, cioè erano corrette. Ripuntate le sole 6 varianti
`Size=xs, State=hover`.

La trappola annunciata — gli `styledTextSegments` condivisi fra varianti che condividono la property
TEXT — **non si è mai presentata**, perché la decorazione viaggia sullo *stile*, che è per nodo. La
riga di backlog prescriveva un ostacolo che il modello giusto aggira.

> **Tre righe, tre volte lo stesso ritratto: il carrier corretto era già nel file, senza consumatori.**
> Come `color/accessibility/border/focus` due atti prima. Quando una voce di backlog dice «serve un X»,
> la prima cosa da fare non è costruirlo: è **cercare se qualcuno l'ha già costruito e non l'ha
> collegato**. In questo file la risposta è stata sì quattro volte su quattro.

Tavola Action rifilata di nuovo: accorciando le pastiglie di 1px il margine inferiore della sezione era
passato a 90. Normalizzata e rimessa in riga.

---

## Cinquantanovesimo atto (05/08): lo stepper che c'era già, e un salto di anello che sembrava un difetto di valori

Due righe medie, e di nuovo nessuna delle due era come la descriveva.

### La quinta voce stantia

«DA COSTRUIRE: il secondo stepper del kit — **non ha nessuna controparte in Figma**». Ce l'ha: è
stato costruito il **01/08**, atto 23, e la riga non è mai stata aggiornata. `.atom/steps/item`
**11666:3035** con 6 varianti e il contenitore `steps` **11668:221** stanno nella sezione Progress di
Feedback. Quinta voce falsa o stantia in una sessione sola — e questa era classificata come «l'unica
vera lacuna che il censimento abbia prodotto».

### `heading/extralarge`: i valori erano giusti, la catena no

La riga diceva «scala 28/42 a **tutti e quattro** i breakpoint in default e 48/56 a tutti e quattro in
pop: manca il passo md/lg e la pop scatta ovunque». La resa descritta era esatta. La causa no.

Il token in `Responsive` è costruito **correttamente**:

```
semantic/typography/heading/size/extralarge
  xs -> typography/size/8      sm -> typography/size/8
  md -> typography/size/10     lg -> variant/heading/size/extralarge
```

cioè: valori fissi fino a `md`, e **solo a `lg`** la parola passa alla variante tipografica — che è
esattamente `@media (min-width: 1200px) { .display-pop .title-extralarge { font-size: 3rem } }`
(`core.css:14378-14392`).

Il difetto stava un anello più su: il token **`Semantic`** che lo stile consuma puntava **dritto alla
variante**, saltando il gemello responsive. Con quel salto la variante pop vince a ogni breakpoint, ed
è la resa che la riga descriveva.

E la prova che si trattava di un difetto e non di una scelta era **dentro la stessa famiglia**:
`typography/heading/size/large` puntava già al suo gemello responsive. Un fratello giusto e uno
sbagliato, stessa forma, stesso file — usato come **controllo positivo dentro lo script**, che si
rifiuta di scrivere se `large` non segue il modello atteso.

Ripuntati i tre alias. Risolti gli 8 contesti (4 breakpoint × 2 varianti): 28 a `xs`/`sm`, 36 a `md`,
e **48 solo a `lg` in pop**.

> **Quando la resa descritta da una voce è esatta, la voce può ancora sbagliare tutto.** Qui i numeri
> osservati erano giusti, il rimedio proposto («manca il passo md/lg», cioè *aggiungere valori*) era
> l'opposto di quello necessario: i valori c'erano tutti, e bastava smettere di scavalcarli. Una
> diagnosi che parte dalla resa e non risale la catena degli alias propone di riscrivere ciò che è già
> corretto.

### E la verifica ha aperto una domanda nuova

Risolvendo i due token in tutti gli otto contesti per controllare la correzione, salta fuori che a
`lg` in variante **default** `extralarge` vale **28** e `large` vale **36**: il gradino «extra» è più
piccolo di quello sotto. Può essere una verità del kit — i due nomi modellano elementi diversi, non due
gradini della stessa rampa — oppure un difetto. Si decide misurando **i due elementi**, non i due
token, ed è una voce nuova.

Rifilate le tavole toccate: Foundations (dove il campione tipografico si è mosso) e Navigation, che
aveva due margini fuori standard da prima. **Foundations è stata normalizzata mantenendo l'ordine di
lettura**, non risortata in alfabetico: è l'eccezione dichiarata del cancello, e risortarla sarebbe
stato un danno fatto da uno script che credeva di far pulizia.

> **Postilla, sull'errore che ha prodotto questo atto due volte.** La prima scrittura è finita in
> `kit_posteit_current/ELIMINAZIONI.md` — un file nuovo **dentro l'albero del kit**, che è la fonte di
> verità e non deve contenere niente di nostro — perché la directory di lavoro della shell era rimasta
> nel kit da un comando precedente. E il commit che ne è seguito **descriveva modifiche che non
> conteneva**: il messaggio parlava di due righe di PIANO che lo script, fallito con
> `FileNotFoundError`, non aveva mai toccato. Due lezioni pratiche: **percorsi assoluti sempre**, e
> **`git show --stat` prima di dichiarare fatto un commit** — il messaggio è una promessa, il diff è
> il fatto.

---

## Sessantesimo atto (05/08): la sesta e la settima, e il conto va guardato in faccia

Due righe medie, chiuse in dieci minuti, e nessuna delle due richiedeva lavoro.

### `abstract/search`: la regola dell'ancora applicata con la chiave sbagliata

La riga diceva «4 varianti, e **nessuna delle sei pagine `posteit-area/cerca/` ha un `#content-abstract`**;
prima di cancellarlo va guardato cosa disegna». L'avvertenza era giusta e la conclusione implicita no.

Guardato cosa disegna: il testo verbatim **«Cosa stai cercando?»** compare in **tre pagine di
produzione** (`cerca.shtml:72`, `cerca-spedizioni.shtml:69`, `cerca-risultati.shtml:73`);
`.form-searchbar` in **tredici**; il componente ha **19 istanze vive**. E la **descrizione del
componente conteneva già tutto** — `#content-main` (`core.css:8201`), `.form-searchbar`
(`core.css:5118`), markup a `cerca.shtml:60-92` — compreso l'avvertimento che quella pagina *non* usa
`#content-abstract` come le altre famiglie `abstract/`.

> **Cercare la convenzione del nome non è cercare l'ancora.** La riga ha verificato l'assenza di
> `#content-abstract` — cioè che il componente non appartiene alla famiglia che il suo *prefisso*
> promette — e l'ha registrata come «non ha ancora nel kit». Sono due domande diverse: la prima è di
> tassonomia, la seconda di esistenza. Confonderle produce candidati alla cancellazione con
> diciannove consumatori.

Resta semmai la domanda di tassonomia, che è vera e minore: `abstract/*` promette una famiglia a cui
questo componente non appartiene.

### `Box-Rack`: la riga descriveva un componente che non c'è più

«Mescola due ancore del kit… va deciso quale delle due modellare — o va spezzato in due.» Cercato su
**tutte** le page: `Box-Rack` **non esiste**. Gli unici nodi `box-*` del file sono i quattro
`box-wrap::before` dentro `toggle/boxed-group` — quelli su cui due atti fa ho appoggiato l'anello di
focus. Il componente era stato chiuso nell'**atto 31**, col ciclo demo, e la riga è rimasta.

### Il conto, che a questo punto è un dato sul metodo e non un aneddoto

In questa sessione le voci di backlog risultate **false o stantie** sono **sette**:

| voce | cosa diceva | cosa era |
|---|---|---|
| bordo del campo disabilitato | colore e forma sbagliati | **entrambi già giusti**; il difetto era il tratteggio |
| anello blu di `text-field/search` | difetto del campo | nodo del **figlio**, e corretto |
| hover dei text button | colore inventato, blocca un ritiro | **corretto due atti prima**, ritiro **già fatto** |
| 17 Label per-nodo | scavalcata del portatore | **zero** nodi; 1561 legami ereditati |
| secondo stepper | «l'unica vera lacuna del censimento» | **costruito il 01/08** |
| `abstract/search` | senza ancora nel kit | **19 istanze**, ancora in 3 pagine |
| `Box-Rack` | due ancore da dirimere | **componente inesistente** |

Più una ottava che ho scritto **io** e che era falsa dopo tre ore. Il tasso non è un incidente: è
strutturale, e ha una causa precisa. **Una riga di backlog è una misura con una data**, e in questo
progetto le misure invecchiano più in fretta di quanto la lista si aggiorni — perché ogni ciclo tocca
componenti che altre righe descrivono di sfuggita, e nessuno torna indietro a riscriverle.

> La conseguenza operativa l'avevo già scritta in `CLAUDE.md` («ri-censisci la voce prima di
> eseguirla») e continuavo a trattarla come prudenza. Non lo è: **ri-censire è il primo passo del
> lavoro, non un controllo preliminare**, e va messo in conto nel tempo di ogni voce. Su sette righe,
> ri-censire ha sostituito interamente il lavoro previsto — cinque non andavano fatte, e due andavano
> fatte in un altro punto del file.

---

## Sessantunesimo atto (05/08): il censimento della salute delle variabili, e sei righe che cadono insieme

Aperto il blocco «inventario e token» dal capo giusto: **un censimento solo, su tutte le page, di tutti i
portatori**. Sei righe di PIANO parlavano dello stesso oggetto da sei angoli diversi — variabili
cancellate ancora legate, la `Theme` morta, i 32 legami dalla libreria icone, le page non coperte, i
pin a modi inesistenti, i set che legano una collection non locale — e una misura le ha risolte tutte.

### I legami: puliti

**461 id distinti, ~71 000 legami** su 13 page (`.backup` inclusa), contando `boundVariables` di ogni
nodo **e** i legami sui singoli paint di `fills`/`strokes`.

| classe | esito |
|---|---|
| variabili locali e membri di una collection | **408** |
| **cancellate ma ancora legate** | **0** |
| non risolvibili | **0** |
| remote | 53, tutte da librerie **vive** (`document-template`, `illustration-colors`), quasi tutte su Cover |

La famiglia di difetti che tre righe descrivevano — inclusi i «32 legami morti dalla libreria icone» —
**non esiste più**. Non l'ho chiusa io: è caduta nei cicli precedenti, e nessuno è tornato a
riscrivere le righe.

### I pin: 42 difettosi su 837, e uno solo che contava

Il pin di modo è un **carrier diverso** dal legame di variabile, e il censimento dei legami non lo
vede. Guardato separatamente:

- **41 pin alla `Theme` cancellata** (`VariableCollectionId:120:8381`), che risolve ancora per id ma
  non è né locale né remota. Su Containment (`Panel Wrap`), Navigation (`row`), Section;
- **1 pin a un modo `Responsive` che non esiste** (`4551:0`).

Prima di toglierli, la domanda del metodo: **quel pin governa qualcosa?** Un pin agisce solo sulle
variabili che *variano fra i modi della collection che pinna*. Risolta ogni variabile di ogni
sottoalbero, seguendo gli alias: **17 pin su 18 sono inerti** — zero variabili governate su
sottoalberi da 28 a 124 variabili. Rimossi con una guardia che **lancia** se anche uno solo governa
qualcosa, quindi la prova sta dentro lo script e non nella mia memoria.

### Il diciottesimo non era inerte, ed era dentro un componente che avevo appena assolto

`abstract/search`, variante `breakpoint=lg`. Il `container` portava il pin a `4551:0` e governava
**9 variabili**: il modo non esiste, quindi quelle nove risolvevano al **default della collection**,
cioè `xs`. Una variante che si chiama `lg` e rende `xs`.

La forma giusta l'ha suggerita il set stesso: la **variante** è già pinnata a `lg` correttamente, e i
container di `md` e `xs` **non hanno pin affatto** — ereditano. Quello di `sm` ne aveva uno ridondante
ma corretto. Quindi il pin del container non andava riparato: andava **tolto**, e con lui il gemello
ridondante di `sm`.

> **Ancora l'incoerenza fra fratelli come strumento primario.** Quattro varianti dello stesso set, tre
> modi diversi di dichiarare il breakpoint: due senza pin, uno ridondante, uno rotto. Nessuna
> conoscenza del kit serviva per vedere che qualcosa non tornava — bastava metterle in colonna.

Verifica in call separata: **794 pin, zero difetti**. E la geometria di `abstract/search` adesso è
*derivata* invece che azzeccata: `lg` 1164, `md` 964, `sm` 744, `xs` **fluido 336/767** — i valori del
container ribasati nell'atto 15.

> **Sei righe, una misura.** Le righe di backlog nascono una alla volta, ognuna dal ciclo che l'ha
> incontrata, e descrivono lo stesso oggetto da angoli diversi senza sapere l'una dell'altra. Quando
> se ne accumulano diverse sullo stesso *carrier* — qui: le variabili e i loro riferimenti — la mossa
> non è lavorarle in fila: è **censire il carrier per intero una volta** e vedere quante ne restano.
> Ne è restata zero.

---

## Sessantaduesimo atto (05/08): 56 ghost che erano 8, e la differenza è una riga di codice

La riga diceva «~20 ghost COMPONENT_SET: `pattern/myposte/*`, `myposte/*`, `pattern/homepage/*`,
`MyPoste-1.10/*`». Ri-censito risolvendo il main di **tutte le 1562 istanze di primo livello** su
tutte le page: **nessuna di quelle famiglie compare**. Sono morte con le page che ospitavano le loro
istanze, come previsto — e la riga non è stata aggiornata.

### La prima lettura ne dava 56, ed era sbagliata in modo pericoloso

Il primo censimento usava la definizione ovvia: *ghost = `parent === null`*. Ha restituito **56 nomi**,
e dentro c'erano `base/001b-arrow-forward-m`, `dettaglio/019a-plus-m`, `Badge-80x80/*`, `Carte/*`,
`Hero/*` — cioè le **icone** e le **illustrazioni**, che stanno in altri file.

> **Un main remoto ha `parent: null` esattamente come un ghost locale.** Non ha genitore *in questo
> documento* perché non appartiene a questo documento. La definizione va congiunta: `parent === null`
> **AND** `remote === false`. Senza quella seconda condizione il censimento propone di «sistemare»
> 48 componenti che non sono nostri — ed è la stessa forma dell'errore che il §9 della skill segnala
> al contrario: là un difetto vero finiva archiviato sotto «remoto», qui roba remota finisce sotto
> «difetto». La stessa ambiguità, letta nelle due direzioni.

I ghost veri sono **8**.

### L'unico inequivocabile, migrato

`link/default/lg/enabled` — 7 istanze vive su Containment, dentro le `heading` delle card. È una
vecchia variante per-taglia di una famiglia che oggi non ha l'asse taglia, ed è alta **34** dove il
vivo rende **24**: e 24 è il valore del kit per `.btn-link` (`core.css:10322` fissa `height: 1.5rem`).

Migrate tutte e sette con `swapComponent`, etichette conservate, sizing riaffermata esplicitamente
dopo lo swap (la trappola nota: `swapComponent` conserva la *sizing mode*, non la corregge). Verifica
in call separata: 7 su `State=enabled`, altezza **24**, **zero istanze residue** — il ghost muore di
non avere più riferimenti, che è il modo giusto di farlo morire.

Le card si sono accorciate di 10px, ed è una **correzione**, non un effetto collaterale.

### E il cancello ha trovato la tavola Containment in disordine da prima

Gutter **428** fra due sezioni invece di 200, sezioni non in ordine alfabetico, e `Object related`
con margini **40** invece di 80. Normalizzata e rifilata.

Poi il punto 6 del cancello, quello sugli sfondi, ha dato un esito che non mi aspettavo: il grigio
c'era su `Accordions` e `Cards` — dove **porta informazione**, perché i componenti sono bianchi — e
mancava su `Tiles` e `Object related`, che hanno **componenti bianchi su fondo bianco**, cioè
esattamente il caso che la regola vuole grigio. Non era il grigio a essere di troppo: era il bianco.
Copiato il paint **dalla sezione grigia esistente** invece di scrivere `#EEEEEE` a mano, per non
introdurre un secondo grigio a un valore di distanza — che è il difetto che la regola nomina per primo.

---

## Sessantatreesimo atto (05/08): non era un nodo mancante, era una distanza

Prima delle sette voci basse autorizzate. La riga diceva «geometria del ✓ sul checkbox checked: testo
a ~48px in Figma, 56 nel kit». I numeri veri sono **48 → 55,5**, e la causa non è quella che il nome
della riga suggerisce.

Il kit, misurato dal DOM commutando lo stato sull'esemplare vero:

| | padding sinistro | spunta | inizio del testo |
|---|---|---|---|
| pillola spenta | 20 | nessuna | 21 |
| pillola spuntata | **55,5** (`calc(3.5rem - 0.5px)`) | `::after` **assoluto** 24×24 a `left 20, top 4` | 56,5 |

e nel passaggio la regola `core.css:5909` **nasconde l'icona di testa**.

Figma modella la stessa cosa in un altro modo — la spunta è l'**icona di testa scambiata**, in flusso —
e i due modelli danno la stessa resa **purché il gap sia giusto**. Il gap era **4**, che porta
l'etichetta a `20 + 24 + 4 = 48`. Portato a **11,5** sulle due varianti `Checked=true`: etichetta a
**55,5**, e la pillola cresce di 7,5 — che è giusto, perché nel kit la pillola spuntata *è* più larga
(214,41 contro 178,91 sull'esemplare misurato).

> **Due modelli diversi possono essere entrambi corretti, e allora il difetto non sta nel modello ma
> in un suo parametro.** La riga cercava un nodo (la spunta) e il numero (56); il difetto era una
> distanza (4 invece di 11,5) dentro una struttura che non andava toccata. Chi legge «Figma 48, kit
> 56» pensa a un padding da correggere; il padding era già giusto.

### Due difetti del kit, trovati nella stessa misura

- **`.link-lever` ha `padding: 0.125px`** dove il gemello scrive `0.125rem` (`core.css:5920` contro
  `:5850`). Misurato: quella pillola è alta **31,27** contro **35,02**, a parità di tutto il resto.
  Figma **riproduce fedelmente il refuso**, ed è la cosa giusta finché il kit non lo corregge.
- **`.lever .icon` è una regola senza markup**: dimensiona un'icona dentro la pillola, e **nessun
  `.lever` del kit ne contiene una** — né in produzione né nella vetrina, dove sono tutti testo nudo.
  Stessa famiglia di `ctrl-btn-*`. Ne segue che il booleano `Has icon` della chip **modella uno stato
  che il kit non rende**, e per questo ho corretto **solo** il gap della spunta: quello dell'icona
  spenta non si vede mai.

### E una riga che ho deciso di NON eseguire

«`.building-blocks/advantage` non emette nessuna classe `advantage-*` — rinominare per ciò che
emette.» La descrizione del componente **nomina già le sue ancore, e sono due, per variante**:
`type=level` → `.level-range .level-value`, `type=word` → `.price-info`/`.price-detail`. Con **75
istanze**, rinominarlo con una sola di quelle classi sarebbe *più* sbagliato del nome generico.

> La domanda vera non è il nome: è se due ancore debbano stare nello stesso componente. È
> letteralmente la domanda che poneva l'ex `Box-Rack` — e là si è chiusa **ritirando** il componente.
> Una riga che propone una rinomina sta proponendo la soluzione a un problema diverso da quello che
> ha trovato.

---

## Sessantaquattresimo atto (05/08): l'icona che la library non ha, e il kit che dice cosa voleva

Direttiva dell'utente, registrata in `CLAUDE.md`: **le icone si prendono sempre dalla library esterna**,
mai importando asset nel file di libreria. Cambia l'esito di una voce che ne proponeva due.

La riga diceva: «l'`Icon Type` delle 4 istanze di login non è il disegno del kit — nel kit l'icona è un
`<img>` (`business-account.svg`), non un glifo dello sprite. Da decidere se **importare l'asset** o
accettare un segnaposto». Con la direttiva, la prima opzione esce dal tavolo.

Cercata la valigetta fra le **146 icone web** della library: **non c'è**. Il più vicino per significato
sarebbe `base/027a-account-circle-m` o `dettaglio/080a-person-m`, e sarebbe la scelta sbagliata.

### Ma il kit dice cosa voleva, e lo dice in un commento

`login.shtml:55`, sopra l'`<img>`:

```html
<!--svg focusable="false">
    <use xlink:href="/assets-da/core/img/iconset/sprite.svg#000a-placeholder-c" ...>
</svg -->
<img src="/assets-da/app/login/img/business-account.svg" alt="business-account">
```

L'autore del kit voleva **il glifo dello sprite**, ha messo il placeholder come segnaposto, e poi ha
ripiegato su un SVG one-off fuori dal sistema. `dettaglio/000a-placeholder-c` **esiste** nella library.

Le 4 istanze ora portano quel glifo, **dalla library**, e con l'icona **di testa** — che è dove sta nel
kit (`<span class="icon me-1">` prima del testo), mentre prima portavano una freccia **avanti**, cioè
il default di famiglia rimasto lì dopo una migrazione.

> **Un segnaposto che si dichiara tale è più onesto di un glifo plausibile.** `account-circle` sarebbe
> sembrato giusto a chiunque apra la tavola, e avrebbe **nascosto** che alla library manca un'icona che
> il kit rende. `000a-placeholder-c` la tiene visibile — e per questo la lacuna diventa una richiesta
> alla library invece di un difetto sepolto in un file di design.

La guardia dello script lo mette per iscritto: rifiuta di scrivere se il componente scelto non ha
`remote: true`, cioè se non viene dalla library esterna.

Nuova voce: **alla library manca il glifo `business-account`** — richiesta a chi la possiede, non lavoro
su questo file.

---

## Sessantacinquesimo atto (05/08): la direttiva estesa alle illustrazioni, e la variante che mancava

### La regola, e la sua verifica immediata

L'utente estende la direttiva: **icone e illustrazioni si prendono sempre dalla library esterna**.
Scritta in `CLAUDE.md` col corollario per gli script — *una guardia che scrive un'icona o
un'illustrazione deve rifiutarsi se il componente scelto non è `remote`* — e poi **misurata sul file
com'è adesso**, perché una regola nuova senza una misura è un'intenzione.

Cercati tutti i main locali il cui nome cade nei namespace della library (`base/`, `dettaglio/`,
`myposte/`, `pilastri/`, `Badge-`, `Carte/`, `Hero/`, `.Asset/`, `Loghi`, …): **zero**. La regola era
già rispettata.

I **122 nodi con fill IMMAGINE** non la violano: sono **fotografie** — immagini di card, hero,
banner, media block — cioè contenuto, non asset di library. Quarantasette stanno su `.backup` e
muoiono con lei.

> **Una regola nuova va misurata sul presente prima di essere applicata al futuro.** Se il censimento
> avesse trovato violazioni, la direttiva sarebbe stata anche un lavoro da fare; avendone trovate
> zero, è un vincolo da mantenere — e sono due cose diverse da scrivere nel piano. La distinzione che
> ha reso il censimento sensato è **fotografia ≠ illustrazione**: la prima è contenuto e sta bene in
> un fill locale, la seconda è un asset di sistema e deve arrivare per istanza.

### La variante `active` della searchbar

Ultima delle sette voci basse che fosse una difformità vera. Il set esponeva `default | filled`
mentre `select` e `text-field` esponevano `active`: incoerenza fra fratelli, e il kit lo rende.

Costruita clonando `default`: bordo **2px `#0047BB`** legato a
`color/interaction/default/border/enabled`, più il `focus-ring` 3px `#E47701` con sporgenza `3/3/3/3`,
lo stesso meccanismo delle altre dodici famiglie.

Due trappole gestite: il clone **perde i `componentPropertyReferences`** — registrati *prima* di
clonare e riattaccati dopo, altrimenti la property `placeholder` avrebbe smesso di pilotare il testo
senza che niente lo segnalasse; e il ritaglio, tolto solo dopo aver provato che nient'altro sborda.

E il template ha avuto bisogno di una riga in più, che è la parte istruttiva:

> La regola specifica della searchbar, `.form-searchbar .form-control:focus` (`core.css:5130`), è
> **vuota** — e il campo a fuoco passa lo stesso a 2px blu, perché il colore arriva dalla regola
> generica. **Una regola vuota non è l'assenza di una regola: è l'assenza di una specializzazione**, e
> la cascata continua a valere. È l'errore che avevo commesso nell'atto 52 aprendo una voce falsa, e
> ora sta scritto nel template dove serve.

Nota sul controllo: `tools/check_template_props.mjs` **non avrebbe visto** un `active` non mappato,
perché confronta le property *lette* con quelle *dichiarate* — e la property `state` c'era già. È il
**valore** a mancare, ed è una classe di difetto che quel controllo non copre.

---

## Sessantaseiesimo atto (05/08): 956 su 956, e il conto della riga era di nuovo sbagliato

La riga diceva «scritte **202**, restano **707**». Censito: i token senza descrizione erano **565**, e
di quelli **399 erano `.Personas`** — stringhe di contenuto (nomi, indirizzi, PAN, orari degli uffici),
non token di design. Il buco vero era **166**.

> **Un numero di backlog che somma cose diverse fa sembrare impossibile un lavoro fattibile.** «707
> descrizioni da scrivere» è una voce che si rimanda per settimane; «166 token di design più una
> collection di contenuto da etichettare in blocco» è un pomeriggio. La differenza non è di stima: è
> che il primo numero **mescola due popolazioni** che vogliono trattamenti diversi.

### Le 87 semantiche di colore: derivare ciò che è derivabile, ancorare il resto

Per ognuna: ruolo (fondo / superficie / bordo / etichetta / icona), **catena di alias risolta** e
valore finale, ambiti. Tutto meccanico, tutto vero per costruzione — la stessa logica per cui le
etichette dei campioni si **rigenerano dal legame** invece di essere scritte a mano.

E dove questa sessione aveva misurato l'ancora, l'ancora è entrata nel token: dieci su ottantasette
portano ora classe e riga di `core.css`. Due esempi di ciò che diventa impossibile sbagliare dopo:

- `color/neutral/60` dice **«è il bordo a riposo dei campi, NON il colore del disabilitato: quello è
  `neutral/80`»** — cioè esattamente la confusione che aveva prodotto una voce di backlog falsa
  (atto 52);
- `color/interaction/default/label/hover` dice **«attenzione: sul kit l'hover dei text button non
  cambia colore»**, che è il difetto dell'atto 49 scritto dove chi sceglie il token lo legge.

### Le 79 responsive: la descrizione che trova il difetto mentre lo descrive

Per ognuna: valori **per modo**, catena, ambiti. E un controllo dentro il generatore: se i valori dei
modi coincidono, la descrizione lo dichiara — *«non varia lungo l'asse della collection, candidato a
scendere»*. Ne ha trovati **36 su 79**.

> **Un generatore di descrizioni è anche un censimento, se gli si fa confrontare i valori invece di
> stamparli.** Non ho cercato i token costanti: li ho trovati scrivendo le loro descrizioni, e adesso
> ognuno lo dice da sé a chi lo apre. È la stessa idea dello script di scrittura che stampa il valore
> precedente (atto 52), spostata dal momento della correzione a quello della documentazione.

### Le 399 `.Personas`: etichettarle in blocco è la risposta giusta, non una scorciatoia

Descrizione di gruppo per famiglia (pagamento, ufficio postale, anagrafica, lavoro, contatti), con i
valori delle due persone (`Anna` / `Salvatore`) e, soprattutto, la frase che conta: **«non è un token
di design»**. `.Personas` è una collection privata di contenuto, serve a riempire le anteprime con dati
coerenti invece che con Lorem ipsum, non va consumata dai componenti di libreria, e **i suoi valori non
hanno un'ancora nel kit** — perché il kit non prescrive quali dati mostrare.

Scriverne 399 su misura sarebbe stato lavoro senza informazione: il fatto rilevante su ognuna è lo
stesso, ed è quello che le distingue da tutte le altre 557.

**Verifica in call separata: 956 token, 956 descrizioni, zero senza.**

---

## Sessantasettesimo atto (05/08): due domande all'utente, e su una avevo sbagliato la premessa

Quattro domande poste, quattro risposte. Due chiudono senza lavoro, e per la ragione giusta.

### Il tema dark dell'header: la condizione non si verifica

Risposta: **«se viene usato nel kit, bisogna farlo»**. È la formulazione corretta della domanda, e
sposta il peso su una misura invece che su una preferenza.

Le regole citate dalla riga (`core.css:8430-8579`) sono su **`#content-navbar`** — la navbar
*secondaria* di pagina, non l'header del sito. E `#content-navbar` non è **mai** scuro: zero
occorrenze di `mode-dark` su quell'id in `pages/` e in `includes-da/`.

Verificato sul DOM delle **tre pagine di produzione** che usano `.mode-dark`, con **controllo
positivo** — la classe c'è (1-3 elementi per pagina) e fa effetto (fondo `#0047BB`, testo bianco),
quindi un «non lo trovo» qui non è un artefatto:

| | esito |
|---|---|
| `#content-navbar` è `.mode-dark`? | **no**, su tutte e tre |
| `#content-navbar` è **dentro** un `.mode-dark`? | **no** |
| `<header class="sticky">` è dentro un `.mode-dark`? | **no** |
| `.navbar-object` dentro un `.mode-dark` | **0 su 2** per pagina |

`#content-navbar.mode-dark` è quindi una famiglia di regole **senza bersaglio** — la terza trovata in
questa sessione, dopo `ctrl-btn-*` (handler JS senza elemento) e `.lever .icon` (regola senza markup).
Segnalazione al kit, non lavoro Figma.

### La «terza resa»: la domanda poggiava su una mia premessa sbagliata

Avevo chiesto come modellare una terza resa a fuoco — bordo da trasparente a `#0047BB` su
`button/text/*` a taglia default e su `button/icon` `Type=tertiary` — «che non è né `enabled` né
`hover`». L'utente ha scelto una property BOOLEAN, che sarebbe stata la forma giusta **se la premessa
fosse stata vera**.

Non lo era. Il censimento delle varianti Figma ha mostrato che `hover` di `tertiary` porta **già**
`#0047BB`, e a quel punto il sospetto era ovvio: avevo confrontato il fuoco con `enabled` e **mai con
`hover`**. Rimisurato mettendo i due stati a confronto sulle stesse classi, ogni elemento da solo:

| classe | fuoco == hover ? |
|---|---|
| `.btn-default` (taglia default) | **sì** |
| `.btn-cta.btn-default` (tertiary, entrambe le taglie) | **sì** |
| `.btn-primary` (controllo) | **sì** |
| `.btn-xs.btn-default` | **no** — l'hover **sottolinea**, il fuoco no |

Quel bordo blu **è** la resa dell'hover, già modellata da anni. Niente property nuova; anzi, **meno**
lavoro: tolto l'anello anche dalle 4 varianti `enabled` di quelle famiglie, per la stessa ragione per
cui era stato tolto a primary e secondary.

E resta un dettaglio che nessuna delle due letture aveva: su `button/text/*` a **`Size=xs`** il fuoco
è davvero «enabled + anello», e **`hover` + anello sarebbe sbagliato** — aggiungerebbe una
sottolineatura che il fuoco non ha. La regola di composizione **dipende dalla taglia**, ed è scritta
nel template.

> **Una domanda posta bene su una premessa sbagliata produce una decisione sbagliata, e la colpa non è
> di chi risponde.** La premessa era mia, veniva da un confronto incompleto (fuoco contro `enabled`),
> ed era già stata smentita da un dato che avevo sotto gli occhi: la variante `hover` di `tertiary`
> nel censimento portava il colore che io attribuivo a una «terza resa». **Prima di chiedere, chiedi
> se la domanda regge** — e quando il file contraddice la tua premessa mentre prepari la modifica,
> fermati lì.

Le altre due risposte confermano quel che era già stato fatto: `State=hover` resta com'è, spiegato nel
template; e `advantage` **segue il kit**, cioè va spezzato in due — lavoro aperto, 75 istanze.

---

## Sessantottesimo atto (05/08): «seguiamo il kit», e il kit dice non spezzare

Ultima delle quattro risposte. La voce proponeva di spezzare `.building-blocks/advantage` perché
«copre due ancore», e la direttiva era **seguire il kit**. Seguito, l'esito è l'opposto della proposta.

### Le due ancore non sono due contenitori

Il markup, negli include che la descrizione stessa citava:

```html
<!-- cards-detailed-recommended-01.html:26 -->
<div class="advantage-detail-spec pt-3 py-md-1 my-md-2 ps-sm-4 ps-md-5 border-sm-left">
  <p class="price-info fs-small">A partire da</p>
  <p class="price-detail text-emphasis"><span class="price-value">9</span>…</p>

<!-- cards-detailed-levelrange-01.html:26 -->
<div class="advantage-detail-spec pt-3 py-md-1 my-md-2 ps-sm-4 ps-md-5 border-sm-left">
  <div class="level-detail">
    <p class="level-spec">…</p><ul class="level-range"><li class="level-value">…</li></ul>
```

**Lo stesso div, le stesse classi, due contenuti alternativi.** `.price-info` e `.level-range` non sono
due ancore del componente: sono ciò che il contenitore ospita. Un contenitore, un componente — e l'asse
`type` **è** la forma fedele.

> **Una descrizione che nomina i contenuti al posto del contenitore genera la proposta di spezzare il
> contenitore.** La voce di backlog non era sbagliata per disattenzione: era la conclusione corretta
> della premessa che la descrizione le forniva. Correggere la descrizione era il lavoro; la
> ristrutturazione non serviva.

Rinominato `.building-blocks/advantage-detail-spec/contenitore`, che lo mette accanto ai due fratelli
`/riga` e `/boxed` — già intitolati alla classe vera — e riscritta la descrizione perché nomini il
contenitore, con i contenuti come *varianti* e non come ancore.

### L'`id` Code Connect non segue il nome

`id: 'building-blocks-advantage'` è rimasto. Non è una dimenticanza: è referenziato da **tre** altri
template (`hero-scheda-prodotto-elenco`, `building-blocks-card-details-content`, `card-detailed-bg`)
via `findConnectedInstance` e `codeConnectId()`, e cambiarlo li romperebbe **in silenzio** —
`findConnectedInstance` restituisce un ErrorHandle *truthy*, non un errore.

> **Il nome descrive, l'id referenzia.** Il primo deve seguire il kit; il secondo deve seguire i suoi
> consumatori. Rinominarli insieme «per coerenza» avrebbe rotto tre template per un guadagno estetico.

### E una misura che ribalta il ritratto del componente

Delle 75 istanze: **69 su `type=value`**, **6 su `value small`**, e **zero** su `level`, `word`,
`word small`. Cioè la descrizione nominava come ancore **proprio le due varianti che nessuno usa**, e
non nominava affatto quella che ne ha 69.

Le varianti a zero istanze **restano**: l'ancora è viva e di produzione — `gamma.shtml` include il
markup del level-range. Zero istanze non è un argomento per ritirare (§9), e qui non lo è di sicuro.

### Nota sul gate: ha segnalato un difetto che era del dato, non del file

`check_template_props` ha riportato `Focus Ring` come «letta ma non dichiarata». Vero rispetto al
**dump**, che era di stamattina — prima che la property esistesse. Rigenerato interrogando i 256
node-id citati dai template, e il controllo torna pulito su **163 confronti** (93 saltati perché di un
altro fileKey: le icone).

> **Un controllo che confronta il codice con una fotografia del file invecchia con la fotografia.**
> Il gate ha fatto esattamente il suo mestiere — ha trovato una divergenza fra template e componente —
> ma la divergenza era fra template e *dump*. Rigenerare il dump è parte dell'esecuzione del gate, non
> un passo separato: finché non lo è, ogni scrittura di property produce un falso positivo al giro dopo.

---

## Sessantanovesimo atto (05/08, notte): quattro voci ri-censite, e tre erano un'altra cosa

Ripresa dei lavori. Prima di eseguire qualunque riga del backlog l'ho ri-misurata, che è la
lezione più cara della giornata precedente (dieci voci su dieci false o stantie). Su cinque
voci riprese, **tre descrivevano un difetto che il file non ha**, una lo descriveva nel posto
sbagliato, e una era esatta.

### 1. «`link/default` è 28 dove il kit rende 24» — chiusa il 01/08, aperta ancora oggi

Censito il set `link/default` (`9187:15713`): le due varianti misurano **24**, i quattro
padding sono legati a `.Primitives:spacing/0` e risolvono **0** in ogni modo. È esattamente
la correzione dell'**atto 17**, che l'atto 23 aveva già verificato come chiusa.

E qui il difetto non è che una riga sia rimasta aperta: è che **i documenti si contraddicono
fra loro, e uno si contraddice da solo**. In PIANO la voce è barrata con la prova
(riga 1463, «fatto il 01/08»). In HANDOFF, in cima, sotto «cosa resta aperto», è viva. E
nello stesso PIANO, quattro righe più su, la voce sul ritaglio la **cita come premessa
corrente** («togliere il ritaglio renderebbe visibile quel difetto»), cioè costruisce una
decisione su un fatto che la riga sotto dichiara falso.

> **Una voce barrata non protegge le righe che la citavano.** Chiudere una voce significa
> anche andare a cercare chi la usava come premessa — altrimenti il fatto smentito continua a
> circolare dentro le motivazioni di altre decisioni, dove nessuno lo rilegge. È la stessa
> forma dell'etichetta-campione (§1 della skill): una copia di un dato che nessuno rigenera.

### 2. «L'anello di `link/default` resta ritagliato perché l'`icon-wrap` sporge di 2px»

La sporgenza esiste sul **main**: il secondo `icon-wrap` (icona in coda) sta a `dy=2` e
sborda di 2px in basso. Ed è un fantasma. Quel nodo ha `visible: false` — è governato dalla
property `Has Trailing Icon`, default `false` — e **Figma non impagina ciò che non
renderizza**: la geometria dichiarata è quella di prima dell'ultimo cambio, indefinitamente.

La prova non è un ragionamento ma un censimento dei consumatori: sulle **91** istanze di
`link/default` su Containment, le **7 che hanno l'icona in coda visibile** stanno tutte a
`dy=0`, sbordamento `0`, e rendono 24. La sporgenza si vede solo dove non c'è niente da
vedere.

Ne segue che la guardia che rifiutava di togliere `clipsContent` era **troppo stretta**: la
domanda giusta non è «qualcosa sborda» ma «togliendo il ritaglio si rivelerebbe qualcosa che
adesso è nascosto», e un nodo invisibile non si rivela togliendo un ritaglio.

E il fratello lo conferma: su **68 anelli** delle sette famiglie di Action, `link/default` è
**l'unico set con `clipsContent: true`** (2 varianti su 2). Gli altri 66 anelli stanno su
varianti che non ritagliano.

*(Le altre 47 istanze su Containment misurano ancora 28: sono gli invisibili dell'atto 17 —
stessa causa, e si correggono da soli nell'istante in cui diventano visibili.)*

### 3. Il difetto vero l'ha trovato il confronto fra fratelli: 3 anelli su 68

Misurando gli anelli per costruire quel confronto, la geometria è risultata **uniforme su
tutte e sette le famiglie**: anello 6px più grande della variante, inset `-3/-3`, spessore 3.
Uniforme anche il raggio, con una regola sola — `raggio anello = wrap a pillola ? 999 :
wrap + 3` — rispettata da **65 anelli su 68**.

I tre che non la rispettano sono le tre varianti di **`button/text/on-brand`**: `wrap` a
`Semantic:radius/full` (999) e anello a **0**, cioè un anello quadro attorno a una pillola.
Corretti a 999 con guardia (aborta se il wrap non è a 999, se l'anello non è a 0, o se
l'anello non è nascosto per default). Verificato in call separata.

> Il difetto non era in nessun documento e non richiedeva **nessun riferimento esterno** per
> essere visto: bastava mettere in fila i 68 fratelli. È il segnale che nella giornata
> precedente ne ha trovati più di ogni altro, e vale la pena scriverlo come procedura:
> **prima di confrontare una famiglia col kit, confrontala con sé stessa.**

### 4. Un salto di tier trovato per strada, e chiuso a resa zero

Nello stesso censimento: `button/icon/on-light` lega il raggio del `wrap` a
**`.Primitives:radius/full`**, mentre le altre sei famiglie legano `Semantic:radius/full`. La
primitiva porta nella sua stessa descrizione la frase «non legarla direttamente su un nodo».

`Semantic:radius/full` **aliasa** quella primitiva in ogni modo, quindi il ripuntamento è a
**resa zero** per costruzione. Guardia che risolve i valori prima di scrivere: aborta se la
primitiva non vale 999, se il semantico non la aliasa in *ogni* modo, o se un legame punta a
qualcosa di diverso dai due. Eseguito: **96 legami su 24 varianti** (4 angoli × 24).
Verificato in call separata: 96 su `Semantic`, 0 sulla primitiva, raggi tutti a 999,
geometrie invariate (`52x52/50x50` e `30x30/28x28`).

La domanda vera che ne esce è quanto sia grande la classe: un censimento dei legami diretti a
`.Primitives` su tutte le page è in corso.

### 5. Le due voci che erano nel posto sbagliato

**«A `lg` in variante default, `extralarge` (28) è più piccolo di `large` (36)»** — vero, ma
la coppia di numeri non è il fatto interessante. Risolti i due stili in tutti e **otto** i
contesti (4 breakpoint × 2 varianti tipografiche):

| stile | xs | sm | md | lg | lg/pop |
|---|---|---|---|---|---|
| `heading/large` (700) | 28/42 | 28/42 | 36/44 | **36/44** | 48/56 |
| `heading/extralarge` (400) | 28/42 | 28/42 | 36/44 | **28/42** | 48/56 |

I due stili **coincidono ovunque tranne a `lg/default`**, e differiscono solo per il peso.
Il difetto non è «uno è più piccolo dell'altro»: è che `extralarge` **scende** salendo di
breakpoint — `28 → 28 → 36 → 28` — cosa che nessun altro stile del file fa. È un'incoerenza
*interna alla sua stessa rampa*, quindi visibile senza il kit; ma **quale dei due numeri sia
giusto lo decide il kit**, e la misura è in corso.

**«La scala di spacing non ha i gradini 40 e 80»** — falsa come è scritta. `.Primitives` ha
`spacing/5` = **40** e `spacing/8` = **80** (più 48, 64, 96, 112). Quello che si ferma a 32 è
il **tier semantico**: `spacing/padding/xl` = 32 è l'ultimo gradino, e da lì in su non c'è
niente. La riga va riscritta: non manca un valore, manca il **ruolo** — e il ruolo non si può
battezzare finché non è decisa la collisione di vocabolario (`xxl` è già occupato da un gap di
32), che è una voce aperta a sé.

### 6. La voce esatta, e un numero che si contraddice da solo

`component/card/card-content-p` **duplica davvero** `body/medium/regular`: risolti in tutti e
otto i contesti, entrambi danno `16/24/400` e consumano **la stessa primitiva**
(`typography/size/3`). La fusione resta una domanda del ciclo Containment («il testo della
card deve poter divergere da body?»), non una correzione.

Ma i consumatori sono contati tre volte con tre numeri: **67** in HANDOFF, **90 contro 1560**
in PIANO. Nessuno dei tre è stato rimisurato oggi. Finché non lo è, la voce non è
dimensionabile — ed è la stessa forma di difetto delle «191 istanze» dell'atto 24.

### Cancelli

`npx tsc --noEmit` → 0 errori. `npx figma connect parse` → **256 template**. Nessuna scrittura
ha cambiato una dimensione, quindi la tavola non si è mossa e il cancello d'ordine non è stato
rieseguito.

---

## Settantesimo atto (05/08, notte): la tavola che dichiarava di non mostrare niente

Voce aperta: «`elevation/responsive` è un campione vuoto — l'ombra vale 0 nel modo `xs`,
quindi in tavola non si vede niente». Era esatta, e la tavola lo **ammetteva in una nota**:
*«non è un errore di questa tavola, è che quello style ha senso solo dove un antenato fissa
un breakpoint»*. Una nota che spiega perché un campione non funziona è una nota che
descrive un campione che non funziona.

Costruita la riga **«un campione per breakpoint»**: quattro contenitori, ciascuno con
`setExplicitVariableModeForCollection(Responsive, modo)`, ciascuno con un clone dello stage
e una didascalia `xs / sm / md / lg`. Il campione originale resta dov'è, perché documenta
una cosa vera — come rende lo style al modo di default della collection — e la nota
riscritta ora dice quella cosa invece di scusarsi.

Verificato in call separata: le quattro anteprime risolvono ombre **diverse**, e la
differenza si legge anche senza guardare i valori:

| modo | raggio | spread | offset | alfa | render bounds del `sample` |
|---|---|---|---|---|---|
| xs | 0 | 0 | 0,0 | **0** | **132** (= il box) |
| sm · md · lg | 8 | 8 | 2,2 | 0.05 | **164** (= box + ombra) |

### Il cancello d'ordine ha morso, due volte, e la seconda è quella che si salta

Aggiungere la riga ha portato il margine inferiore della section a **−308**: cioè il
contenuto usciva dalla sezione, che è la definizione stessa di margine negativo. Rifilata a
`contenuto + 80`. Poi ho riscritto la nota, la nota è **cresciuta di una riga**, e il
margine è tornato sbagliato — **32** invece di 80. Rimisurato e rifilato di nuovo:
1120×1150.

> **Il riflusso cascata, e una scrittura di testo è una scrittura di dimensione.** Avevo
> applicato il cancello *prima* di toccare il testo, che è esattamente l'ordine in cui non
> serve a niente. La regola operativa non è «rifila alla fine»: è **rimisura dopo l'ultima
> scrittura, qualunque cosa fosse** — e se la scrittura era testo, aspettati che sia lei a
> muovere la scatola.

Cancello di pagina su Foundations: origine `0/0`, zero materiale sciolto, tutte le sezioni
a `y=0`, **tutti i gutter esattamente 200**, zero sovrapposizioni. Screenshot del frame a
scala 1: la larghezza del PNG (960) combacia con l'API — il secondo parere gratuito.

---

## Settantunesimo atto (05/08, notte): i ghost erano otto, e il 93% del lavoro era già morto

Diagnosi delegata, con l'ordine esplicito di **non scrivere**. Ha trovato più di quanto
chiedevo.

### Il conteggio dipendeva dallo strumento, di nuovo

I ghost «residui» erano registrati come **6**. Sono **8**: `.icon/link/arrow-forward` (10
istanze) e `.atom/list/box-multi-item` (15) erano invisibili al censimento del 05/08 perché
non hanno **nessuna istanza di primo livello** — e per la stessa ragione
`.icon/link/document` risultava 6 quando ne ha 13.

E due fatti nuovi sullo strumento, che valgono oltre questo caso:

- **`ComponentNode.instances` dipende dalle page caricate.** Letta due volte nella stessa
  sessione, la stessa proprietà ha dato 6 → 13 e 0 → 10. Non è un numero, è un numero *a
  quel punto del caricamento*.
- **`instances` non esiste sui `COMPONENT_SET`.** Un censimento che itera set e chiede
  `instances` non fallisce: restituisce `undefined`, che si somma a zero.

Lo scarto fra `ComponentNode.instances` (vede i ghost) e `findAllWithCriteria` (non li
vede) è **tutto in istanze dentro altri ghost**: `back-sm-xs` 8 vive contro 12 in 8 ghost;
`carosusel-b-item` 1 contro 14. **Il 93% del lavoro presunto era già morto.**

### Due migrazioni eseguite, delta zero

| ghost | istanza viva | famiglia viva | esito |
|---|---|---|---|
| `carosusel-b-item/active/full/xs` | 1, il pallino `01` del carosello su Section | `.atoms/carousel-b-item` `state=active, completion=full, breakpoint=xs` | 20×10 → 20×10, **delta 0** |
| `text-field/search/filled/option` | 1, dentro `abstract/myposte-bacheca` a lg | `text-field/search` `state=filled` | 1140×60 → 1140×60, **delta 0**, `FILL` conservato |

Baseline stivata con `setSharedPluginData` **prima** dello swap e riletta in call separata:
delta zero anche sui **genitori** (124×15 e 1140×384 invariati). Nessuno dei due ghost ha
più istanze su page vive.

Il segnale che ha reso ovvio il primo caso non veniva da fuori: nello stesso `wrap`, i
pallini `02`-`05` puntavano **già** alla famiglia viva. Solo `01` era rimasto indietro.

### Due trappole dell'API, pagate

`setSharedPluginData` rifiuta un namespace con il trattino (`ghost-migrazione`) — errore
chiaro, script atomico, nessun danno. E **`swapComponent` non restituisce il nodo**: il
`const nuovo = istanza.swapComponent(target)` legge `undefined`, e la riga dopo fa cadere
tutto lo script. Poiché è atomico, il primo tentativo non ha applicato niente: si scrive lo
swap e si verifica **nella call dopo**, sull'id di partenza, che sopravvive allo swap.

### Il terzo caso non è una migrazione, ed è la ragione per cui non l'ho eseguito

`accordion-search-sm-xs-a/xs/close` ha un'ancora **morta** (il «mostra altro» di
`cerca-risultati` è un bottone, non una riga di accordion) e la famiglia viva
`.building-blocks/accordion/item` copre tutto ciò che porta. Ma la sua unica istanza viva
sta in **una variante su quattro** di `abstract/myposte-bacheca` — solo `breakpoint=xs` —
fra il titolo e la barra di ricerca, e le altre tre larghezze non hanno niente al suo posto.

Un'incoerenza dentro il set dice due cose opposte con la stessa forza: *la riga è spuria*,
oppure *il kit rende davvero qualcosa in più a xs e qualcuno l'ha modellato male*. È il
caso che su questo file è già costato una giornata (`header-content-extra`, atto 5). Misura
kit-side richiesta prima di toccare: **non si migra e non si toglie finché non si sa cosa
rende `bacheca.shtml` in quel punto a 375**.

### Quattro voci nuove, tutte trovate per strada

- **`.building-blocks/list/item` non ha gli assi `has-subtitle`/`has-icon`** che il kit
  rende (`bacheca.shtml:286`): scoperto confrontando le **strutture**, non le descrizioni.
- **`text-field/search` rende due bottoni** dove `.form-searchbar` ne ha uno
  (`core.css:5140` li mette entrambi a `right:.25rem`, cioè sovrapposti). Il difetto era
  del ghost **e** della famiglia viva che l'ha sostituito.
- Il file colora **lo stesso glifo remoto con due tecniche diverse**.
- Un'ancora morta trovata **dal render e non dal grep**: l'autocomplete ha include e
  pagina, ma la direttiva SSI è malformata (`&lt; !-- #include … -- &gt;`) e la pagina
  renderizzata la stampa verbatim. Un grep sul markup la conta come viva.

---

## Settantaduesimo atto (05/08, notte): 1 215 salti di tier, e i due che ne cancellano 79

Censimento delegato dei legami diretti a `.Primitives`, su tutte le page, con l'obbligo di
separare le popolazioni. Esito: **1 215 legami**, 1 211 su page vive.

Ma il numero che conta non è quello. Tre page — `Data display`, `Input`, `Overlays` —
hanno **2 264 nodi con legami e zero salti di tier**: il tier di mezzo in questo file
*regge*, quando qualcuno lo usa. I 1 211 non sono una condizione strutturale, sono un
arretrato.

### Le popolazioni, che chiedono azioni diverse

| popolazione | legami | azione |
|---|---:|---|
| **A** — esiste un semantico che aliasa quella primitiva in **ogni** modo | 1 041 | ripuntare, **a resa zero per costruzione** |
| **B** — stesso valore, ruolo non deducibile (`strokes` su `color/transparent/full/0`) | 115 | decisione, non correzione |
| **C** — nessun semantico (`color/yellow/80`) | 6 | manca il ruolo nel tier di mezzo |
| **S** — campioni della lavagna `Color` su Foundations | 49 | **non toccare**: un campione di una rampa primitiva *deve* legare la primitiva |

Dei 1 041 di classe A, solo **846 nodi + 2 stili** sono da scrivere: 116 sono figli
d'istanza che si correggono dal main. E 455 non sono nemmeno ripuntamenti: sono **override
d'istanza che ripetono un valore già portato dal main `link/default`** — la forma dell'atto
14, dove la correzione giusta era *rimuoverli*.

### I due che ho eseguito, e perché proprio quelli

Su **56 stili di testo, 0 di paint, 2 di effetto, 2 di griglia**, esattamente **due**
legano una primitiva:

| stile | campo | da | a | letture di nodo che ne discendono |
|---|---|---|---|---:|
| `component/link/lever/label` | `fontWeight` | `.Primitives:typography/weight/semibold` | `Semantic:` idem | 48 |
| `grid-content` | `grids[0].offset` | `.Primitives:spacing/0` | `Semantic:spacing/gap/none` | 31 |

Verificato in call separata: peso reso **invariato** («Semi Bold»), griglia invariata
(offset 0, count 12, gutter 24) — e le **letture residue sulla primitiva su Navigation sono
passate a 0**. Due scritture, 79 letture sistemate, nessun nodo toccato.

> **Il carrier, non i nodi.** Un nodo TEXT riporta il legame *effettivo*, quindi 48 nodi
> «legano una primitiva» senza che nessuno di loro abbia un legame proprio. Correggerli uno
> per uno sarebbe stato lavoro vero, misurabile, e completamente inutile — e il censimento
> lo dichiarava, distinguendo `bound` da `viaStyle`. **Il numero grande e il numero da
> scrivere sono due numeri diversi**, e chi non li separa lavora sul primo.

Il segnale, di nuovo, era interno: `component/link/lever/label` lega **Semantic per tutti
gli altri quattro campi** e la primitiva solo sul peso; `grid-content` lega `spacing/0`
mentre il gemello `grid-container` lega `Responsive:tech/grid/margin`. Nessun riferimento
esterno serviva.

### Due omonimie, e perché il censimento è chiavato per id

`radius/full` e `typography/weight/semibold` esistono **sia** in `.Primitives` **sia** in
`Semantic`, con lo stesso valore. Un conteggio per nome fonde due popolazioni che stanno a
due tier diversi — ed è esattamente ciò che rende leggibile la correzione dell'atto 69:
`button/icon/on-light` ora lega il semantico, `.atom/user` lega ancora la primitiva,
**stesso nome, stesso valore, due tier**.

### E una contraddizione col kit che il censimento ha scoperto senza cercarla

I 200 legami di `tab/tab` **non sono ereditati**: il main del figlio non lega niente e vale
**24**, i 200 figli d'istanza valgono **16** legati a `spacing/2`. Quindi rimuovere
l'override cambierebbe la resa, e ripuntarlo è l'unica mossa a resa zero — ma resta la
domanda vera, che non è di tier: **il main dice 24 dove 200 consumatori dicono 16, e il
valore del kit non è stato misurato.** Voce nuova.

---

## Settantatreesimo atto (05/08, notte): i titoli spezzati per elemento, come dice il kit

Misura kit-side su **50 pagine × 6 larghezze**, 14 604 letture, cascata chiesta al motore con
`CSS.getMatchedStylesForNode` (`scratchpad/kit-misure-titoli.md`). Ha deciso una voce che sui
token non era decidibile.

### Quello che il kit dice, e che nessuno dei due stili diceva

| | `.title-large` | `h1` / `.h1` / `.title-extralarge` |
|---|---|---|
| peso | **700** (`core.css:265-270`) | **600** (`core.css:259-263`) |
| passo | **nessuno**: 28/42 a 375·414·768·992·1200·1334 | 28/42 → **36/44** da 992 → **48/56** a lg in `.display-pop` |
| che cos'è | titolo di **pannello off-canvas**, 134 elementi su **tutte** e 50 le pagine | titolo di **pagina**, 87 elementi su 49 |

Tre prove che non lasciano scampo:

1. **Un testo 28px di peso 400 non esiste nel kit.** Sonda su `querySelectorAll('*')`, 300
   scansioni complete: `28/400 → 0 firme`. I soli pesi a 28px sono 600 e 700. Il peso di
   `heading/extralarge` non modella niente.
2. **Il motore conferma che la costanza di `.title-large` è voluta**: alle stesse larghezze,
   fra le regole che matchano non c'è **nessuna** `@media` che tocchi `font-size` — il
   selettore è *escluso* dai due blocchi che portano l'`h1` a 36.
3. **In nessuna larghezza il kit rende `extralarge` più piccolo di `large`.** L'inversione
   non è una verità del kit.

E un fatto che spiega perché la coppia era ingannevole: **`.title-extralarge` non compare mai
nel markup**. Zero occorrenze in `pages/` e `includes-da/`: esiste solo come *alias di
selettore* dell'`h1` dentro `core.css`. Il nome che dava il titolo allo stile Figma è un nome
che il kit non usa.

> Il blocco `@media (min-width:1200px)` che dichiara il corpo dell'`h1` **ripete** identico
> quello di 992-1199. Il kit ha **un solo gradino, a 992**, non due — e chi legge la forma
> della regola invece del valore reso ne conta due.

### La scelta, e perché l'ha fatta l'utente

Le opzioni erano tre e portavano a lavori diversi per un ordine di grandezza. Scelta:
**spezzare per elemento**, cioè la sola in cui ogni stile ha dietro un elemento del kit.

**L'ordine di esecuzione non era libero.** `heading/large` serviva **due** popolazioni — 62
titoli di pagina su Section e 2 titoli di pannello su Navigation — quindi correggerne il peso
*prima* di dare un carrier ai pannelli avrebbe portato i pannelli a 600, che è sbagliato per
loro. Prima il carrier nuovo, poi lo spostamento, poi la correzione.

1. **Creato `component/offcanvas/title`** — 28/42/700/0.19 costante, con tre token di
   componente (`offcanvas/title/{font-size,line-height,letter-spacing}`). Letterali **di
   proposito**, e la ragione sta nella descrizione: nel tier semantico **non esiste nessun
   token costante a quei valori**, perché tutta la rampa dei titoli è per-modo. Verificato
   risolvendo per modo, non assunto: gli unici costanti a 28 e 42 nel file sono un
   `line-height` di body e niente.
2. **Spostati i 2 titoli di pannello.** Delta `0.00` su larghezza e altezza, peso 700
   conservato, zero residui di `heading/large` su Navigation.
3. **Portato `typography/heading/weight/large` da bold a semibold.** Guardia: aborta se il
   token non aliasa esattamente `bold`, se **un altro stile** lo lega, se **un alias** entra,
   o se il pannello non è già stato spostato su un altro carrier.

Verifica in call separata su Section: **62 su 62** ora rendono `Semi Bold`, e le misure sono
quelle del kit — **30 nodi a 28/42** (xs·sm) e **32 a 36/44** (md·lg).

Resta il ritiro di `heading/extralarge`: ha 4 consumatori reali (2 titoli di card a xs, 2
«54%» dentro `file-upload`) e non si ripuntano al buio. Misura delle due ancore richiesta.

> **Un nome sbagliato non si vede dai valori, si vede dai consumatori.** I due stili avevano
> ciascuno un pezzo del torto: uno la rampa giusta col peso dell'altro, l'altro un peso che
> non esiste. A dirlo non è stata la tabella dei token — che li mostrava semplicemente
> diversi — ma la domanda *chi li indossa*: 62 titoli di pagina e 2 pannelli sotto lo stesso
> stile sono due popolazioni con due elementi del kit, e nessuno stile può essere fedele a
> entrambe.

---

## Settantaquattresimo atto (05/08, notte): il ritaglio tolto, e la quarta voce falsa

### `link/default`: l'anello esce

Il kit rende sui link un anello **`:focus-visible`** — `3px solid #E47701`, `outline-offset: 0`
(`core.css:1417-1441`) — immediatamente fuori dalla scatola da 24. È esattamente la geometria
già costruita in Figma: anello 148×30 su variante 142×24, cioè 3px per lato.

Tolto `clipsContent` dalle due varianti, con una guardia che scrive la frase giusta:
**«togliendo il ritaglio si rivela qualcosa di *visibile* oltre all'anello?»** — e che salta i
nodi invisibili, perché un nodo invisibile non si rivela togliendo un ritaglio. Zero
sbordamenti visibili, ritaglio via. `link/default` era l'unico set di Action a ritagliare: ora
sono 68 anelli su 68 liberi.

### E la voce sul raggio dei bottoni di testo era falsa

«4 varianti su 16 hanno raggio 999 dove il kit dà 10». Misurate **5 131 letture** di `.btn`
reso su 54 pagine: l'indice per valore dà **quattro valori soli — 30, 10, 4, 0**. Ma il 30 è
*dichiarato*: su un bottone alto 52 il browser lo taglia a **26 = metà altezza**, cioè una
pillola piena, misurata al pixel (l'arco tocca il fianco a y≈25,5). Ed è produzione:
`btn btn-default btn-xs-expand` su tre pagine di form a **tutte** le larghezze, e
`btn btn-default btn-responsive` su cinque pagine **da 992 in su** (soglia verificata a
991/992).

Quindi le 4 varianti a pillola sono **giuste**, e le 12 a raggio 10 pure: sono la taglia `xs`.
La riga di backlog è la **quarta** voce falsa di questa ripresa.

Tre cose trovate nella stessa misura, che nessuno cercava:

- **Il 10px non è mai visibile.** `.btn-default` ha sfondo e bordo trasparenti e l'hover di
  `.btn-xs.btn-default` li lascia trasparenti (`core.css:10277`): il raggio c'è e non lo vede
  nessuno. Il 30 invece si vede, perché `.btn-default:hover` accende `1px #0047BB`.
- **Il padding 2px di `.btn-link` non viene da dove dice la descrizione del componente.**
  `.btn.btn-link` dichiara `padding: 0` (`core.css:10323`); i 2px arrivano da
  `.btn-xs.btn-default:not(.btn-cta)` (`:9971`), che **vince per specificità** (0,3,0 contro
  0,2,0). Il raggio 0 si salva solo perché è `!important`. L'altezza 24 è la scatola totale
  (`border-box`), il contenuto è 20 — ed è per questo che il kit **taglia** il testo:
  `scrollHeight` 26 contro `clientHeight` 24, e a 4× l'accento di «più» è mozzato.
- **Il gap dell'icona non è simmetrico.** I 4px vengono da `margin-right: .25rem`
  (`core.css:9998`) e valgono **solo se l'icona precede il testo**; se la segue, il gap
  misurato è **0.00**. In Figma è un `itemSpacing` di 4, che vale da entrambe le parti: la
  variante con icona in coda ha 4px che il kit non rende. Voce nuova.

### La riga fantasma di `bacheca`, rimossa

L'appendice di misura ha falsificato l'ipotesi «pezzo vero modellato male»: fra l'`h1` e la
barra di ricerca il kit non rende **niente**, a nessuna delle cinque larghezze; il
`#collapseExample` sta **dopo** la barra e dopo le pillole, è alto **0** a riposo, e lo apre la
lente dentro la barra; gli sprite `019a-plus-m` renderizzati nella pagina sono **0**. Controllo
positivo superato: la stessa funzione trova 37 elementi che cambiano con la larghezza altrove.

Rimossa. Container 290 → 218, variante 330 → 258, set 2541,75 → 2469,75; il ghost resta con 2
istanze, entrambe dentro altri ghost. Cancello di pagina su Section: 9 sezioni, tutte a `y=0`,
tutti i gutter a 200, zero materiale sciolto.

Ma il confronto ha trovato **di peggio, e va in una voce**: la variante xs non ha *una*
anomalia, ne aveva tre. Mancano anche le **pillole** (`list-inline-basic`, che lg e sm hanno e
md pure no) e il bottone **«Applica e cerca»**. E la riga fantasma occupava **esattamente lo
slot** in cui sm e lg mettono le pillole: è l'ipotesi più economica su come ci sia finita.

---

## Settantacinquesimo atto (05/08, notte): le due ancore di `extralarge`, e una sonda che smentisce un piano

### Il ritiro, quasi completo

Misurate le due ancore dei consumatori di `heading/extralarge` (appendice in
`scratchpad/kit-misure-titoli.md`):

| consumatore | il kit rende | dove | esito |
|---|---|---|---|
| «54%» del `file-upload` (2 nodi, Input) | **24/36/700/0.16 costante** alle 6 larghezze — `p.text-center.h2`, `pills-light-genericform.html:631` | ancora **solo-vetrina** | ripuntati su **`heading/medium`**, corrispondenza esatta |
| «Creami EXTRA WOW 48» (2 nodi, `abstract/vol` a xs) | **20/28/600/0.19** sotto 768 — `.content-cart h1`, `core.css:6726-6730` | `vol-01.shtml:65`, e `.content-cart` esiste su **una sola pagina** | creato **`component/abstract/cart-heading`**, spostati |

Nessuna delle due rende 28/42 peso 400: `heading/extralarge` continua a non modellare niente.
Restano su di lui **3 soli nodi**, tutti campioni della lavagna Typography — cioè il ritiro è
ora un aggiornamento di tavola, non una migrazione.

E il set che li ospita conferma la lettura dall'interno: le varianti **sm, md, lg** di
`abstract/vol` portano già `heading/large`, e solo **xs** stava su `extralarge`. Il kit dice
esattamente questo — sotto 768 il titolo del carrello scende a 20/28, sopra torna sulla rampa
dell'`h1`.

> **Il difetto trovato per strada**: a `lg` il kit rende quel titolo **48/56**, perché
> `#content-abstract.content-cart` è dentro **`.display-pop`**; la variante lg di
> `abstract/vol` rende 36/44, cioè il modo `default` di `Typography Variant`. Non è un valore
> sbagliato, è un **modo non fissato** — la classe di difetto «pin mancante» della skill,
> trovata su un componente che dichiara nel proprio contesto di essere pop. Voce nuova.

### La sonda che ha smentito il piano del censimento

Il censimento dei tier proponeva, per i **455** legami di Containment, «forse rimozioni invece
che ripuntamenti»: sono override d'istanza che ripetono un valore già portato dal main, e
l'atto 14 aveva chiuso un caso identico con `setBoundVariable(campo, null)`.

Provato su **una** istanza, reversibile, con verifica in call separata:

```
prima:  paddingTop = 0, legato a .Primitives:spacing/0   (identico al main)
dopo:   paddingTop = 0, legame = null                     ← NON eredita: congela un letterale
```

**Rimuovere il legame non ripristina l'ereditarietà.** Lascia il campo senza legame e con il
valore congelato: si scambia un salto di tier con un numero magico, che è peggio. Sonda
ripristinata.

Quindi la classe A del censimento è **omogenea**: 846 nodi da ripuntare, nessuna scorciatoia.
Eseguito il gruppo che sta a monte — i **4 `icon-wrap`** dei main di `link/default` su Action,
da `.Primitives:typography/line-height/3` a `Semantic:typography/body/line-height/medium` —
perché quei 4 nodi portano con sé **50 letture** su Containment.

> **Un piano ereditato da un censimento va provato prima di essere eseguito, esattamente come
> una voce di backlog.** Qui il piano era mio, veniva da un atto vero, e la differenza fra
> «rimuovere» e «ripuntare» era 455 nodi lasciati con un letterale al posto di un token. Il
> costo della prova: due call e una sonda su un nodo solo.

---

## Settantaseiesimo atto (05/08, notte): 841 legami chiusi con 137 scritture

Esecuzione dell'arretrato dei tier (atto 72). Una regola sola, applicata per page: ogni
legame diretto a `.Primitives` va sul semantico **che aliasa esattamente quella primitiva in
ogni modo** — e la guardia lo verifica seguendo la catena, per ogni modo del target, prima di
scrivere una riga. Dieci regole, per primitiva **e per campo**, perché il ruolo lo decide il
campo: `padding*` → un token di padding, `itemSpacing` → un token di gap.

| page | prima | dopo | che cosa resta |
|---|---:|---:|---|
| Action | 50 | **11** | `color/transparent/full/0` su `strokes` (classe B) |
| Containment | 590 | **69** | idem, tutti figli d'istanza dei main di Action |
| Section | 215 | **23** | idem |
| Navigation | 295 | **218** | 200 di `tab/tab` (misura in corso) + 18 colori (classi B/C) |
| Feedback | 12 | **0** | — |
| Foundations | 49 | **49** | campioni delle rampe: **devono** legare la primitiva |
| `.backup` | 4 | **4** | page dichiarata inesistente |
| **totale** | **1 215** | **374** | di cui **53 non sono lavoro** |

**841 legami chiusi con 137 scritture**, più le 2 sugli stili dell'atto 72.

### Il numero che non era quello che sembrava, per la terza volta in una giornata

I **455** di Containment erano l'osso della voce: il censimento li dava per «legami propri,
override d'istanza che ripetono il main», e l'atto 75 aveva appena provato che rimuoverli
congela un letterale. Ho ripuntato **i due main di `link/default` su Action — 10 legami** — e
sono passato a Containment aspettandomi 455 bersagli.

Ne ho trovato **uno**.

Non erano override: erano **letture ereditate**. Un'istanza riporta il legame *effettivo*,
quindi 91 istanze di `link/default` «legano `spacing/0`» senza che nessuna di loro abbia un
legame proprio. Il censimento le aveva classificate come proprie perché l'**id dell'istanza**
non contiene `;` — ma la regola giusta non è «l'id ha un punto e virgola», è **«il main lega
lo stesso campo»**.

> **Tre volte in un giorno lo stesso errore, in tre forme diverse**: 48 letture di nodo che
> erano un legame di stile; 455 «override» che erano ereditarietà; 1 215 legami che sono 137
> scritture. Ogni volta il numero grande era vero, ogni volta il lavoro era un ordine di
> grandezza più piccolo, e ogni volta la differenza stava in **chi porta il legame**.

*(L'uno rimasto su Containment è mio: è il nodo della sonda dell'atto 75. Ripristinando il
legame dopo la prova ho trasformato un campo ereditato in un **override vero**. Ripuntato col
resto, e resta lì come override ridondante — la sonda non era gratis.)*

### La verifica che diceva zero e non era zero

Il ri-censimento dava **0** su Action, Containment e Section. Falso: `boundVariables.strokes`
e `.fills` sono **array** di riferimenti, e la mia sonda leggeva `ref.id` su un array,
ottenendo `undefined`. Zero per costruzione, su tutta una classe di legami.

Rifatto contando anche gli array: Action 11, Containment 69, Section 23 — tutti
`color/transparent/full/0` su `strokes`, cioè esattamente la **classe B** che il censimento
aveva dichiarato non ripuntabile. Il numero non è cambiato per merito mio: era già lì, e la
mia verifica non lo vedeva.

> **Una verifica che restituisce esattamente lo zero che speravi va sospettata più delle
> altre.** Qui il tell era gratis: il censimento di partenza *diceva* che quella classe
> esisteva ed era ferma, e il mio zero la contraddiceva senza che io avessi fatto niente per
> chiuderla. **Se un numero migliora più di quanto hai scritto, hai rotto lo strumento, non
> il record.**

### Che cosa resta, e perché non è la stessa cosa

- **200 su `tab/tab`**: override **veri** (il main non lega niente e vale 24, i figli valgono
  16). Sono l'unico gruppo che nasconde una domanda di fedeltà, ed è in misura.
- **103 `color/transparent/full/0` su `strokes`**: classe B. Nel tier semantico gli unici
  token con quel valore sono d'**ombra** (`EFFECT_COLOR`) e il campo è `strokes`: il ruolo non
  è deducibile, serve deciderlo.
- **18 colori del bollino utente** (`color/blue/33`, `color/yellow/80`): classi B e C —
  `yellow/80` non ha **nessun** semantico, cioè manca il ruolo.
- **49 campioni** su Foundations: restano, e restarci è la cosa giusta.

Chiuso invece l'ultimo gruppo di classe A sui colori: i **3 `fills`** del bollino utente da
`color/black/10` a `Semantic:color/text/default`, con `setBoundVariableForPaint` (che
restituisce un paint **nuovo**, da riassegnare). Reso invariato — `#1a1c1e` prima e dopo — e
con loro sono sparite le **14 letture** dei figli d'istanza.

---

## Settantasettesimo atto (05/08, notte): i tab, dove la risposta non era nessuna delle due

L'ultimo gruppo dell'arretrato dei tier nascondeva una domanda di fedeltà, ed è l'unica cosa
per cui valeva la pena misurare invece di ripuntare e basta: **il main dell'etichetta diceva
24, i 100 figli d'istanza dicevano 16.**

Il kit dice **20**. Né l'uno né l'altro.

- **210 `<a>` misurati uno per uno** (4 pagine di produzione × 6 larghezze): tutti
  `padding: 12px 20px`. Il `<li>` che li contiene ha padding **0** su 210 misure su 210,
  quindi fra i due livelli non c'è ambiguità: i 20 stanno sull'`<a>`, che è il nodo che il
  template chiama «etichetta».
- **Chi mette il valore**, chiesto al motore e non dedotto: `.default-nav-tabs > li > a`
  (`core.css:10530-10534`), specificità (0,1,3), che batte `.nav > li > a {padding:10px 15px}`
  di Bootstrap. Nessuna media query la tocca, nessuno stato la cambia — `active` cambia solo
  il peso 400→600.
- **L'indice per valore chiude il caso**: su **828 rilevamenti**, 16 e 24 hanno **zero**
  occorrenze come padding orizzontale in questa famiglia. Esistono altrove — 24 è il
  `padding-bottom` della `<ul>` e il box dell'icona, 16 è il `margin-bottom` del contenitore
  e il `font-size` — ed è esattamente il modo in cui un numero giusto finisce sul nodo
  sbagliato.
- Prova indipendente dalla lettura di `padding`, che è la parte che rende la misura
  difendibile: `larghezza(a) − testo − (icona 24 + gap 4)` = **40,00 esatti** su ogni
  linguetta, quattro etichette di lunghezza diversa.

### La correzione, una sola per due difetti

Creato **`Component:tab/label/padding-x` = 20** con l'ancora e la prova nella descrizione;
legati i **due main** (che avevano 24 **letterale**, senza alcun legame) e ripuntati i **200
override** dei figli. Un token solo chiude insieme la **fedeltà** (24 e 16 → 20) e l'ultimo
**salto di tier** della page.

Verificato in call separata: i due main da `[0,24,0,24]` a `[0,20,0,20]`, larghezza 96 → 88,
**altezza del genitore invariata**; e **142 etichette** su Navigation rendono ora `20/20`,
tutte legate al token — cioè i 100 che avevano l'override più i 42 che ereditavano.
Cancello d'ordine: sette sezioni, margini `80/80/80/80` su tutte, zero sovrapposizioni,
gutter 200, origine `0/0`.

### Dove siamo, alla fine del giro

| page | inizio | ora |
|---|---:|---:|
| Action | 50 | 11 |
| Containment | 590 | 69 |
| Section | 215 | 23 |
| Navigation | 295 | **18** |
| Feedback | 12 | 0 |
| Foundations | 49 | 49 *(campioni: devono restare)* |
| `.backup` | 4 | 4 *(page dichiarata inesistente)* |
| **totale** | **1 215** | **174** |

E i **121** che restano davvero sono **una classe sola**: colori legati a `strokes`
(`color/transparent/full/0` ×103, `color/blue/33` ×12, `color/yellow/80` ×6). Non è un
arretrato, è **una decisione**: nel tier semantico quei valori esistono solo come token
d'**ombra** (`EFFECT_COLOR`), e `yellow/80` non ha proprio un semantico. Serve battezzare un
ruolo per il bordo trasparente — che nel kit è il trucco con cui un elemento riserva lo spazio
del bordo senza disegnarlo.

> **Un gruppo che resiste al ripuntamento meccanico sta dicendo che manca un ruolo, non che il
> lavoro è più difficile.** I 200 dei tab sembravano l'eccezione ostinata dell'arretrato ed
> erano l'unico punto in cui il kit aveva qualcosa da dire; i 121 di adesso sembrano il
> residuo dello stesso lavoro e sono invece una domanda di vocabolario. **La classe B di un
> censimento non è «il resto»: è l'elenco delle cose per cui il sistema non ha ancora una
> parola.**

---

## Settantottesimo atto (05/08, notte): la fedeltà decide i ghost, e il tier arriva a zero

Direttiva applicata: **vince la fedeltà**. Su due dei quattro ghost residui questo ribalta la
raccomandazione della diagnosi — che proponeva di *migrare* — perché migrare conserva un
elemento che il kit non rende.

### La tendina di suggerimenti: rimossa, non migrata

`list/box-multi` modella una tendina di autocomplete sotto il campo di ricerca. Il contenitore
(`.box-rack.box-cyan`) è produzione e reso fedelmente; **l'uso non esiste**: l'unico markup è
un include la cui direttiva SSI è **malformata**
(`< !-- #include … -- >`), e la prova è che la pagina renderizzata stampa la stringa
**verbatim**. Per di più quel file è una demo GOV.UK, non design Poste.

Tolte le **3 istanze** da `abstract/myposte-bacheca` (lg, md, sm), dopo aver verificato il
perimetro: il `Search Container` che le ospita ha **due** figli, quindi non esiste solo per
ospitarle. Riflusso misurato: i tre contenitori da **384 a 60**, cioè il solo campo di
ricerca. La section `Abstract` è passata da 14 811 a **13 739** — e il cancello l'ha vista:
margine inferiore **1152** prima della rifilatura.

*(Nota trovata per strada: il set ha l'asse `option` con **un solo valore**, `close`. Un asse
con un'opzione sola non è un asse — il valore `open` è morto con un ghost. Voce nuova.)*

### I due atomi-icona: ricostruiti, perché sono dipendenze vive

`.icon/link/document` e `.icon/link/arrow-forward` non erano materiale ritirato: sono
**dipendenze vive** di famiglie vive, con ancora di produzione (`core.css:11103-11140` e
`:10892/11005/12332`), e l'unico difetto era che i main non stavano su nessuna page.

Ricostruiti su Containment come componenti di prima classe, **in auto-layout** (i ghost erano
`layoutMode: NONE`), con una guardia che è la direttiva scritta in codice: *se il main
dell'icona non è `remote`, rifiuta di scrivere*. L'icona resta un'**istanza di main remoto**
della library esterna, con il colore come legame sul fill del `Vector` — la tecnica che il
resto del file già usa.

| ghost | istanze migrate | esito |
|---|---:|---|
| `.icon/link/document` | **6** dirette (le altre 7 erano il main che traspare) | delta 0, colore `#0047bb`, ghost a **0 istanze** |
| `.icon/link/arrow-forward` | **10** override di scambio dentro `button/text/on-light` | delta 0, colore `#0047bb`, ghost a **0 istanze** |

Cancello d'ordine su Containment dopo l'aggiunta: nove sezioni, margini `80/80/80/80`, zero
sovrapposizioni, zero materiale sciolto.

> **Perché due componenti e non una famiglia con un asse.** L'istinto — e la direttiva sugli
> assi ortogonali — direbbe *un* atomo `.icon/link` con una property INSTANCE_SWAP per il
> glifo. Non regge tecnicamente: il colore vive come **legame sul fill del `Vector`
> dell'istanza corrente**, e uno swap del glifo porta un `Vector` nuovo, senza legame. La
> property esiste ma romperebbe il colore a ogni uso. **Quando un asse costerebbe la
> proprietà che l'asse deve preservare, l'asse è sbagliato** — ed è la ragione, non
> l'abitudine, che va scritta nella descrizione.

### Il bordo trasparente aveva un ruolo, e mancava solo il nome

I 121 legami rimasti dall'atto 77 erano «classe B e C»: colori su `strokes` senza un semantico
a cui puntare. Guardando **che cosa fanno** invece di che valore hanno, due dei tre gruppi
hanno un ruolo evidente:

- **`color/transparent/full/0` (103 legami)** è il bordo che `.btn-default` dichiara **per
  riservare lo spazio senza disegnarlo**: a riposo `1px solid transparent`, in hover
  `1px #0047BB` (`core.css:10220`). Senza, il bottone si sposterebbe di 1px entrando in hover.
  Non è «nessun bordo», è **un bordo che non dipinge**, e merita un posto accanto a
  `enabled`/`hover`/`pressed`. Creato `Semantic:color/interaction/default/border/transparent`.
- **`color/blue/33` e `color/yellow/80` sul bollino utente (18)** non sono ruoli semantici ma
  valori di **quel** componente: creati `Component:header/user/ring-color` (#0047BB, l'arco
  0→270°) e `header/user/ring-track` (#DAC900, la traccia sulla navbar gialla), letterali come
  gli altri colori di componente del file (`text-area/border-default`,
  `square-control/border-default`).

### E il conto finale

| page | inizio | ora |
|---|---:|---:|
| Action | 50 | **0** |
| Containment | 590 | **0** |
| Section | 215 | **0** |
| Navigation | 295 | **0** |
| Feedback | 12 | **0** |
| Data display · Input · Overlays | 0 | 0 |
| Foundations | 49 | 49 *(campioni: **devono** legare la primitiva)* |
| `.backup` | 4 | 4 *(page dichiarata inesistente)* |

**Da 1 215 a 53, e tutti e 53 sono legittimi.** Il tier di mezzo, su questo file, adesso regge
ovunque qualcuno lo guardi.

Le ultime 13 scritture sono state di nuovo una cascata: ripuntare **10 nodi propri su Action**
ha chiuso 69 letture su Containment e 23 su Section; i **4** superstiti erano override veri,
annidati due livelli dentro `button-group/default`, e si sono chiusi uno per uno.

> **Un gruppo «senza ruolo» va riletto guardando cosa fa l'elemento, non che valore ha.**
> «Bianco con alfa 0 su uno stroke» non suggerisce nessun nome; «il bordo che tiene il posto
> di quello che comparirà in hover» lo suggerisce da solo. La classe B di un censimento si
> scioglie ponendo la domanda in termini di **comportamento**, e quasi sempre il nome che ne
> esce esisteva già come concetto nel CSS — qui era letteralmente scritto,
> `border: 1px solid transparent`.

---

## Settantanovesimo atto (05/08, notte): il tasto «indietro», e perché la misura serviva davvero

Ultimo ghost con istanze vive. La diagnosi diceva «migrare su `link/default`»; la fedeltà
diceva «togliere»; la misura ha detto **tutte e due, ma su composizioni diverse** — ed è la
ragione per cui non l'ho eseguito a occhio.

Misurate le quattro pagine di produzione corrispondenti, a 375·414·768·992·1200:

| composizione | a xs e sm il kit rende | mossa |
|---|---|---|
| `abstract/myposte-bacheca` | **il breadcrumb intero a due voci** (`My Poste` / `Bacheca`), `ol` alto **33**, identico a md e lg | **sostituire** |
| `abstract/myposte-conti` | **il breadcrumb intero a due voci** (`My Poste` / `Conti`), 33, a tutte e cinque le larghezze | **sostituire** |
| `abstract/default-12col` | **niente**: il wrapper è `col-sm-7 hidden-sm hidden-xs`, la riga resta alta **0** | **togliere** |
| `abstract/default-6col` | **niente**, stessa struttura | **togliere** |

Eseguito: **4 rimosse** (i contenitori da 294/350 a 238/294, cioè 24 di riga più 32 di gap) e
**4 sostituite** con `breadcrumbs` — lo stesso main che le varianti md e lg di quelle stesse
composizioni già usavano, il che rende la sostituzione una **rimozione di incoerenza interna**
prima ancora che una correzione di fedeltà.

⚠ E la trappola si è ripresentata puntuale: `swapComponent` **conserva la sizing mode**, quindi
i quattro breadcrumb sono atterrati `HUG` dove i fratelli sono `FILL`. Rimessa a mano, più il
nome del layer (`Back Button` → `Breadcrumb`, perché lo stesso componente era chiamato in due
modi in quattro composizioni).

Il ghost resta con **12 istanze, tutte dentro 8 ghost main** — nessuna su una page viva: muore
con loro. Section rifilata da 13 739 a **13 515**; cancello a due livelli pulito.

### Tre fatti del kit che valgono oltre questo caso

- **Il taglio non è il breakpoint, è l'ambito.** 33 breadcrumb su 38 sono `hidden-sm hidden-xs`;
  i 5 che sopravvivono sotto md sono **le 5 pagine MyPoste**, che sono anche le uniche a non
  usare mai `data-trim`. Chi guardasse solo i breakpoint concluderebbe «sotto md il breadcrumb
  sparisce», che è falso per un quinto del kit.
- **Le regole `-xs-trim-a` e `-sm-trim-a` non rendono mai**: ogni pagina che potrebbe attivarle
  nasconde il breadcrumb sotto md. L'unico trim che si vede è `-md-trim-b`, e vive nella banda
  992-1199. Sono regole vere, complete, e senza alcun rendering — la stessa famiglia di
  `.btn-md` e `ctrl-btn-*`.
- **Il link «indietro» non esiste**: zero nodi `001a-arrow-back-m` dentro `#content-abstract` su
  8 pagine × 5 larghezze, zero occorrenze testuali. La sola freccia-più-etichetta del kit è
  «Vai a Poste.it» nell'header loggato, ed è **`hidden-xs`** — cioè **polarità opposta** a un
  componente che si chiama `back-sm-xs`.

> **Un componente il cui nome dichiara i breakpoint in cui vive è un'ipotesi, non una misura.**
> `back-sm-xs` prometteva «esisto a sm e xs»; nel kit l'unico elemento simile esiste **da sm in
> su**. Il nome ha retto per mesi perché nessuno l'ha letto come una previsione falsificabile —
> ed è esattamente ciò che era.

---

## Ottantesimo atto (05/08, notte): il cancello gira, e i primi due difetti che trova sono suoi

Scelta dell'utente: prima il cancello, poi la lista rossa. Costruito
(`tools/gate/dump_figma.js` + `gate_fedelta.mjs`) ed eseguito.

### Il verdetto di partenza

**167 famiglie su 9 page — 0 verde, 151 giallo, 16 rosso.**

Zero verde non vuol dire che sia tutto rotto: vuol dire che **nessuna famiglia porta
un'ancora misurabile**, cioè che il cancello oggi non sa confrontare la resa di
nessuna di esse col kit. È il punto di partenza onesto del ratchet, ed è il numero
che deve salire. I 16 rossi sono quasi tutti la stessa cosa — 14 descrizioni **senza
ancora** e 2 con un'ancora che nel kit **non si trova**: non difetti di resa, ma
famiglie di cui il file non sa dire a che cosa corrispondano.

### I due difetti che ha trovato in sé stesso

**Il primo l'ha trovato chi lo ha eseguito.** Con record a oggetti la page
`Containment` sfondava il tetto di **20 kb** della risposta di `use_figma`, e andava
spezzata in due chiamate e ricucita a mano. Il 58% del payload erano i **nomi delle
chiavi**, ripetuti 54 volte. Un dump ricucito a mano non è più il risultato verbatim
di una chiamata — cioè non è più riproducibile, che è l'unica ragione per cui quello
script esiste. Passato a record posizionali: `Containment` è scesa da 20 892 a
**9 154** caratteri, e il gate ora **rifiuta** i dump nel formato vecchio invece di
interpretarli.

**Il secondo l'ha trovato il cancello stesso, confrontando due esecuzioni.** Fra la
prima e la seconda, `Feedback` è passata da 17 a **21 famiglie** e quattro componenti
comparivano **due volte** nella lista rossa, senza che nessuno avesse creato niente.
Causa: convertendo il dump a record posizionali, il deduplicatore è rimasto quello
degli oggetti — `famiglie.some(f => f.id === nodo.id)` su un **array** confronta
`undefined` con un id, non trova mai niente e **non fallisce mai**. I nodi che stanno
sia in `page.children` sia nel risultato di `findAllWithCriteria` — cioè esattamente
i componenti sciolti al primo livello — venivano contati due volte.

> **Un censimento va rieseguito, non riletto — e questa ne è la dimostrazione più
> netta possibile.** Il difetto non era visibile *dentro* un'esecuzione: 175 famiglie
> è un numero perfettamente plausibile. È diventato visibile solo mettendo due
> fotografie una accanto all'altra. Un rapporto compilato a mano non ha questa
> proprietà, per costruzione: non c'è nessuna seconda esecuzione con cui confrontarlo.

### I difetti di tavola, trovati e chiusi

`Action › Button groups` aveva il margine destro a **72,5** — sezione rifilata e fila
rifluita a gutter 200 esatti (0 / 1098 / 2353), prima normalizzando e poi rifilando,
perché normalizzare cambia le larghezze. `Feedback › Progress` era alta **132** di
troppo. `Feedback › Messages` **5 336** di troppo, e non l'ho toccata subito: i
quattro componenti sciolti stavano geometricamente dentro il suo rettangolo senza
esserne figli, e rifilarla prima li avrebbe lasciati a metà fuori.

Aggiunta una **tolleranza di 1px** sul margine, dichiarata nel codice: il contenuto ha
larghezze frazionarie vere (`link/lever` rende 29,25 perché il kit gli dà
`line-height: 29.008`), e pretendere l'uguaglianza esatta darebbe un rosso permanente
e insopprimibile — il modo più rapido per insegnare a ignorare un cancello.

E il gate ora dichiara l'**età dei dump**: una fotografia presa prima di una
correzione continua a riportarla. È successo al primo giro, con `Button groups`
segnalata storta mezz'ora dopo essere stata raddrizzata.

### I quattro componenti sciolti: la misura dà una terza risposta

Erano `state=danger|warning|success|info, breakpoint=xs`, 328 di larghezza, zero
istanze, nessuna descrizione, e **strutturalmente identici** alle varianti `sm` di
`box-message/default/large`. Delle due l'una: le sue `xs` mai unite, oppure avanzi.

Misurato dal DOM (392 viewport da 320 a 1440): **il kit rende «large» sotto 768
identico a come lo rende sopra** — stesso padding, stesso raggio, stesso bordo — e
l'unica cosa che cambia è la larghezza, che è **quella del contenitore**
(`box = genitore − 24` su tutti i 392 campioni). Il numero che chiude la questione:
il box misura **328 a viewport 386** e **585 a viewport 643**, **entrambi dentro
`xs`**. Non sono due breakpoint: sono la stessa retta campionata due volte a caso.

Quindi né unire né lasciar stare: i quattro sono duplicati a una larghezza arbitraria
di varianti che già esistono, e sono stati **rimossi** con una guardia che verifica
zero istanze, nessuna descrizione, e **il fill uguale a quello della gemella nel set**
— perché il fill è la firma dello stato. Poi `Messages` rifilata: 7 492 → **2 156**.

Ma la conseguenza vera è più grande, e va in una voce: **l'asse `breakpoint` di quella
famiglia è inerte.** Nessuna proprietà del box varia col breakpoint; a xs il
contenitore è fluido, quindi la forma giusta è `FILL`, non una variante per
larghezza. Vale per tutti e tre i set (`large`, `medium`, `small`).

> **La firma che avevo scelto per riconoscere la famiglia non discriminava.** Avevo
> indicato il padding `24/56/24/56` come «l'impronta più riconoscibile»: è di
> `.box-messages` **base**, e vale identica su `medium`. Il discriminante misurato è
> un altro — la croce a **22,59** dal bordo contro **19,39**, e `box-body margin-top`
> 20 contro 0. **Un'impronta la si sceglie dopo aver verificato che separi**, non
> perché è vistosa.

---

## Ottantunesimo atto (05/08, notte): le prime dieci ancore, e le virgolette che Figma si mangia

Il numero da far salire era «famiglie misurabili», fermo a **0 su 167**. Per alzarlo
serve un'ancora strutturata — `@ancora sel="…" pagina="…"` — ma **un'ancora sbagliata
è peggio di nessuna ancora**: fa misurare l'elemento sbagliato e produce un verde
falso, che è l'unico esito che nessuno va a ricontrollare. Quindi prima lo strumento
che le verifica.

### `tools/gate/ancore.mjs`, tre modi

- `--verifica` — apre la pagina citata e controlla che il selettore risolva **e che
  l'elemento renda**. La distinzione non è pedanteria: il kit nasconde con
  `hidden-xs`/`sr-only`, e un nodo che sta nel DOM senza rendere non è ciò che il
  componente modella.
- `--cerca "<sel>"` — cerca il selettore su tutte e 50 le pagine di produzione. Serve
  a **scoprire** `pagina=` invece di indovinarla, e a misurare la forza dell'ancora:
  zero pagine di produzione vuol dire solo-vetrina o morta.
- `--proponi <file.tsv>` — la stessa cosa per N selettori in **una** passata. Ogni
  pagina viene caricata una volta sola e vi si valutano tutti i selettori: 50
  caricamenti in tutto invece di 50 per selettore. È la differenza fra farlo e non
  farlo.

### Il pilota su Action, e i due che ho lasciato fuori

Dodici candidati, dodici risolti. Ne ho scritti **dieci**. I due esclusi sono quelli
per cui il selettore era **mio**, non del componente: `button/text/on-light` e
`on-brand`. La descrizione di `on-white` dice a chiare lettere che *«on-white vs
on-light è ENFASI, non superficie»*, e il mio candidato `.mode-light .btn.btn-default`
ancorava alla superficie. Risolveva — su 3 pagine di produzione — e sarebbe stato
sbagliato lo stesso.

> **Uno strumento che verifica la risoluzione non verifica la correttezza.** «Il
> selettore trova qualcosa» e «il selettore trova *quella* cosa» sono due domande
> diverse, e la prima passa anche quando la seconda fallisce. Dove la classe viene
> dalla descrizione del componente — scritta misurando, nelle sessioni scorse — la
> scrivo; dove viene da me, no.

### Le virgolette che Figma si mangia

Scritte le dieci ancore, verificate una per una contro il kit renderizzato, il dump le
ha rilette come **assenti**. Nessun errore, nessun avviso: `sel` e `pagina` a `null`
su tutte e dieci, mentre la lunghezza della descrizione era cresciuta esattamente di
quanto avevo scritto.

**Figma memorizza la descrizione con le entità HTML.** Scrivi `sel=".btn.btn-link"` e
rileggi `sel=&quot;.btn.btn-link&quot;`; e in un selettore figlio, `a > span` torna
`a &gt; span`. Letto carattere per carattere:

```
@ancora sel=&quot;.btn.btn-link&quot; pagina=&quot;/pages/…
```

Il testo *sembra* giusto in ogni anteprima, e qualunque metadato strutturato messo
lì dentro si rompe in silenzio. La decodifica va fatta prima di ogni parsing, e
**l'ordine conta**: `&amp;` per ultimo, altrimenti una stringa che contiene
`&amp;quot;` verrebbe decodificata due volte.

> Il segnale c'era e non l'avevo letto: i dump delle sessioni precedenti mostravano
> `l&#39;asse` dentro le descrizioni, e l'avevo preso per una stranezza della
> visualizzazione. **Un'anomalia che non ti costa niente oggi è un difetto che non hai
> ancora incontrato** — e qui è costata una passata intera di scritture.

### Dove siamo

| | prima | ora |
|---|---:|---:|
| verde | 0 | **10** |
| giallo | 151 | 141 |
| rosso | 16 | 16 |
| **misurabili** | **0/167** | **10/167** |

`node tools/gate/ancore.mjs --verifica` → **10 su 10 verificate, 0 rotte**. Il ratchet
gira: da qui in avanti ogni ancora scritta sposta una famiglia da «non guardata» a
«misurata», e il numero si vede senza doverlo chiedere a nessuno.

---

## Ottantaduesimo atto (05/08, notte): i template sapevano già, e la prova a risposta nota dice quanto

Domanda dell'utente, mentre scrivevo le ancore a mano: **«ma i file di Code Connect non
possono aiutarti in questo?»**. Sì, e sono una fonte migliore di quella che stavo
usando. Ogni template dichiara `// component=`, il `node-id`, il file CSS sorgente **e
le classi che il componente emette**. Per `link/default` dice
`['btn','btn-xs','btn-default','btn-link']` e annota pure che è la forma dominante nel
kit — 32 occorrenze contro 2. Io avevo scritto `.btn.btn-link`: risolve, ed è **meno
preciso di quanto il repo già sapeva**.

> **Prima di dedurre una cosa, chiedi se qualcuno l'ha già scritta.** I 256 template
> sono la misura accumulata delle sessioni passate, per famiglia, verificata quando è
> stata scritta. Ricavare l'ancora a mano non era lavoro in più: era lo stesso lavoro,
> rifatto peggio e senza le note.

### Ma un estrattore va misurato, non creduto

Avevo dieci ancore scritte a mano e **verificate contro il kit renderizzato**: una
prova a risposta nota già pronta. Il primo estrattore ne prendeva **4 su 10**, e
sbagliava sempre allo stesso modo:

- `t.indexOf('example')` trovava **prima** `icon.executeTemplate().example`, che sta
  nel corpo di quasi ogni template: da lì usciva `class="icon"` come ancora di **tre
  famiglie diverse**. La chiave dell'oggetto è `example:`, coi due punti;
- i ternari (`fullWidthAtXs ? 'btn-xs-expand' : ''`) entravano nelle classi, perché
  sono nomi di classe validi e nessun filtro sulla forma li scarta. Sono modificatori
  **opzionali**: stanno nel template perché una property può accenderli, non perché la
  famiglia li abbia sempre;
- e il tag preso dal primo `<…` dopo `example` era quello di un **figlio** — su
  `link/default` lo `<span class="icon">`, che produceva `span.btn.btn-link`, un
  selettore che non trova niente.

Corretti i tre, l'estrattore va a **7 su 10 usabili, 3 troppo generiche, 0 assurde**.
E la debolezza che resta è **sistematica, non casuale**: dove la classe che distingue
la famiglia vive in un `getEnum` (`{primary:'btn-primary', secondary:'btn-secondary'}`)
invece che in un letterale, esce solo `.btn`. Quelle restano a mano — ed è la ragione
per cui l'estrattore **propone** e non decide.

### La catena, e i numeri

`--dai-template` → **138 selettori** da 256 template · `--proponi` → **115 rendono in
produzione**, con la pagina che ne rende di più già scritta in forma `@ancora` · poi la
revisione, poi la scrittura, poi `--verifica`.

I **23 senza riscontro** non sono errori: sono `select`, `slider`, `file-upload`,
`text-field/OTP`, `square-control`, i toggle, `.atom/table/caption` — cioè quasi
esattamente l'elenco che il censimento di fedeltà aveva marcato **solo-vetrina**. Lo
strumento ci arriva da solo, per un'altra strada, e questo vale più della lista.

Due sfumature che solo il rendering fa vedere: `select` (`.select-wrapper`) **sta nel
DOM di 4 pagine di produzione e non rende**, e `.atom/steps/item` di una. Un'ancora
presa dal markup le avrebbe chiamate produzione.

## Ottantatreesimo atto (06/08): un'ancora che risolve non è ancora un'ancora

Il piano era scrivere le 51 ancore vagliate il 05/08. Guardando l'elenco un'ultima volta
prima di scrivere, tre righe stonavano: `stepper` → `.mb-2`, `header` → `.sticky`,
`banner-campaign` → `.main-pills.main-pills-basic`. L'estrattore non aveva sbagliato:
la radice del template di `stepper` **è davvero** `<div class="mb-2">`. Aveva sbagliato
il criterio.

`--proponi` risponde a «il selettore rende su una pagina di produzione?». È una
condizione necessaria, e la si scambia per sufficiente senza accorgersene: `.mb-2` rende
su 23 pagine. Scriverlo come ancora fa **passare il cancello misurando un margine a
caso** — cioè produce esattamente il verde falso che il cancello esiste per impedire.

> **Una condizione necessaria che passa sempre non è un test, è un rumore di fondo.**
> Ed è peggio di nessun test: mette il timbro.

### Il criterio aggiuntivo, e come si misura

Nuovo modo `ancore.mjs --discrimina`: apre la pagina dichiarata, prende **tutti** gli
elementi che il selettore raccoglie e chiede se sono **la stessa cosa** — quante `class`
complete distinte hanno, e su quanti tag diversi stanno. Il primo giro ha bocciato 9
ancore su 46, e **otto avevano una firma sola**: il test si accendeva dove non c'era
niente da distinguere. Corretto: si giudicano **solo le classi che VARIANO** fra un
match e l'altro; una classe presente in tutti non distingue niente per costruzione.

Le classi che variano non sono tutte uguali, e la distinzione è quella del kit:
un'**utilità** (`py-sm-4`, `border-lg-bottom-not`) o un **modificatore che porta il nome
della famiglia** (`tag-success` sotto `.tag`, `slick-active` sotto `.slick-dots li`)
lasciano l'identità intatta — sono **l'asse variante**, cioè proprio ciò che l'ancora
deve coprire. Una classe estranea o un **tag diverso** no. `tools/gate/utility.mjs`
tiene la lista in un posto solo, perché `vaglia.mjs` e `--discrimina` fanno due domande
diverse che devono rispondere in modo coerente sullo stesso dato.

Un caso solo è stato bocciato: `.atoms/carousel-b-item` → `.slick-active` prendeva
**9 slide, 4 slide correnti e 3 pallini di navigazione**, su due tag. È una classe di
stato messa da JS, non l'identità di un componente. Sostituita con `.slick-dots li`:
10 pallini, tutti 46×4, distinti solo da `slick-active`. **Il criterio accetta il
selettore giusto e continua a rifiutare quello sbagliato** — le due prove insieme, che
è l'unica forma che vale.

### E il difetto vero era a monte

`box-message/default/medium` risultava ancorato a `.box-body`: **14 elementi in 4 forme
diverse**, alte 24, 76, 64 e 48. Il template però ha per radice
`class="box-messages box-messages-medium ${stateClass}"`. L'estrattore cercava
`/class="([^$"]+)"/` — il `[^$]` escludeva l'attributo con l'interpolazione, e la regex,
non trovandolo, **proseguiva fino al `class=` successivo, cioè a un FIGLIO**.

Corretto: si prende la **prima** `class=`, interpolazioni comprese, e i `${…}` si tolgono
**dopo** aver scelto l'attributo. Se non resta niente di letterale, il template va nella
lista «da guardare a mano» — che è una risposta onesta, mentre scendere di un livello
non lo è.

> **Un difetto invisibile è quello che produce un risultato valido.** `.box-body` è un
> selettore corretto, che risolve, che rende in produzione: supera ogni controllo che
> avevo. L'ha trovato il controllo che ancora non avevo — e l'ha trovato perché
> `--discrimina` non chiede «funziona?» ma «funziona **su una cosa sola**?».

Rifatta la catena, il confronto v1↔v2 è impietoso: **una dozzina di famiglie era
ancorata a un figlio**, fra cui `box-message/default/{medium,large}`, `password/requirement`,
`main-pills`, `pill-showcase`, `abstract/vol`, `.atom/user`, `tab/tab`. Sei righe della v1
spariscono del tutto: la radice è interamente interpolata e non c'è niente di letterale
da prendere. **Sparire dalla lista è il comportamento giusto** — la v1 quelle sei le
riempiva col primo figlio che capitava.

### Il passo che non esisteva come script

La revisione delle proposte (selettore condiviso, contenitore di layout, troppo generico,
conflitto di sottoinsiemi) il 05/08 l'avevo fatta **a mano**. È la ragione per cui nessuno
si è accorto di niente quando l'estrattore ha cominciato a restituire i figli: **un
criterio applicato a mano non è un criterio, è un'opinione ripetuta.** Ora è
`tools/gate/vaglia.mjs`, e i motivi di scarto sono contati.

### I numeri

`--dai-template` **132** selettori (era 138, e i 6 in meno sono i sei onesti) → `vaglia`
**59 tenuti / 73 scartati** (19 famiglie che in Figma non esistono — sono i template
fantasma già a backlog; 10 che l'ancora ce l'hanno già; 31 selettori condivisi o
sottoinsiemi; 6 fatti di sole utilità) → `--proponi` **46 rendono in produzione** →
`--discrimina` **46 su 46**, dopo la sostituzione del pallino del carosello.

**46 ancore scritte**, su 6 page: Containment 18, Section 12, Feedback 6, Navigation 4,
Input 3, Data display 3. Nessuna sovrascrittura — la guardia salta chi ha già un `@ancora`
e lo dichiara.

## Ottantaquattresimo atto (06/08): l'ancora ha due campi, e ne stavo usando uno

Il vaglio bocciava **trentuno famiglie** con «stesso selettore di altre N». Sette
`abstract/*` emettono tutte `.content.display-pop`, quattro `hero/scheda-prodotto/*`
tutte `.content.display-pop.concept-a`: per il selettore da solo sono indistinguibili.

Ma l'ancora **non è un selettore, è una coppia**: `sel=` e `pagina=`. E il secondo campo
era già nel repo, non da inventare — ogni template Code Connect dichiara `// source=`,
cioè il file di markup che la famiglia modella, e la chiusura degli `#include` dice
quali pagine di produzione lo tirano dentro. `abstract/my-poste` vive su
`myposte/index.shtml`, `abstract/myposte-bacheca` su `bacheca.shtml`. Non erano ambigue:
le stavo guardando con metà del discriminante.

Le quattro `hero/scheda-prodotto/*` hanno ricevuto **quattro pagine diverse**, una
ciascuna — `scheda-concept-a04-base`, `-a05-boxed`, `-a01-elenco`, `-a03-tabella` — e
ognuna prende **1 elemento, 1 firma**. È la stessa prova a risposta nota di sempre: se il
vincolo funzionasse per caso, quattro famiglie non atterrerebbero su quattro pagine giuste.

> **Prima di dichiarare ambiguo un dato, verifica di averlo guardato tutto.** Trentuno
> «collisioni» erano un campo non letto. E il vincolo va applicato *dentro* `--proponi`,
> non dopo: senza, la regola «scegli la pagina che ne rende di più» dà a tutte e sette le
> `abstract/*` la stessa pagina — cioè un'ancora che risolve, discrimina, e indica il
> componente sbagliato.

Stessa correzione sul test dei sottoinsiemi: `.content.display-pop` è sottoinsieme di
`.content.display-pop.concept-a`, ma i due non si incontrano **su nessuna pagina**.

### Il vicino travestito da variante

Con la disambiguazione, `abstract/login` passava con `.content` — e su `login.shtml`
`.content` prende tre scatole più il **footer della pagina**. Il criterio lo lasciava
passare perché `content-footer` *sembra* un modificatore di `content` secondo la
convenzione BEM-ish del kit. Non lo è: è un'altra famiglia, e sta scritta a chiare
lettere nell'elenco stesso — `Footer-MiCo` → `.content.content-footer.content-footer-info`.

Regola nuova: **se una classe in più compare nel selettore di qualcun altro, non è una
variante, è il vicino.** L'elenco dei vicini sono i candidati del giro **più le ancore
già scritte**, lette dai dump — senza queste ultime `abstract/login` passava lo stesso,
perché `Footer-MiCo` era stato ancorato in una tornata precedente e non era nel TSV.

> Su una radice dal nome generico, **la convenzione di nomenclatura mente**. `tag-success`
> sotto `.tag` è una variante; `content-footer` sotto `.content` è un altro componente. La
> convenzione non distingue i due casi, l'elenco dei fratelli sì.

### Irrigidire un criterio obbliga a ricontrollare chi era già passato

Le **56 ancore scritte** ripassate con la regola nuova: **3 bocciate**, e la ripartizione
delle colpe è metà e metà.

- **Regola sbagliata, due volte.** `pull-right` non era nella lista delle utility (sono i
  float di **Bootstrap 3**, che questo kit usa ancora). E `<a>`/`<button>` venivano contati
  come due tag: non lo sono, perché il 05/08 (atto 42) il kit è stato misurato su 49
  proprietà a 4 larghezze e **22 combinazioni di classe su 23 rendono identiche** fra i due
  tag — in Figma la scelta è la property `Is Link`, non una famiglia. Contarli separati
  avrebbe bocciato l'ancora giusta di **ogni** famiglia di bottoni.
- **Ancora sbagliata, una volta, e la sapevo.** `link/default` era su `.btn.btn-link`:
  risolve, ma prende **29 elementi in 6 forme**. Il template dichiara
  `.btn.btn-xs.btn-default.btn-link`, forma dominante nel kit (32 occorrenze contro 2) —
  **3 resi, 1 firma, 1 tag**. Sostituita, non aggiunta: due `@ancora` nella stessa
  descrizione sono un'ambiguità peggiore di quella che si vuole risolvere.

**Un'eccezione dichiarata**: `button/default/on-light` resta segnalato per
`header-extra-object` — 1 elemento su 33. Non è un difetto dell'ancora: quel bottone **è**
un `.btn-primary`, messo nella barra CTA dell'header. Il criterio non può saperlo, e
allargarlo per far sparire il segnale sarebbe peggio che lasciarlo scritto qui.

### I numeri

Vaglio: **27 tenuti** (erano 20 prima della disambiguazione per pagina, e 29 prima di
scartare i selettori di solo stato — `.active` per `.atom/list/content-item`, `.sr-only`
per `steps`: identificano una condizione, non un componente). `--proponi`: **16 rendono**;
i 13 senza riscontro sono modale, slider, upload, OTP, `square-control`, `toggles`,
`.atom/steps/item` — cioè, di nuovo e per un'altra strada, l'elenco solo-vetrina del
censimento. `--discrimina`: **9 su 16**.

**9 ancore scritte** (tutte su Section) più la sostituzione di `link/default`.

### Il soffitto della catena, dichiarato

Con 66 ancore la catena guidata dai template ha finito la sua spinta, e vale la pena dire
perché invece di riprovare. Dei 256 template, **119 non emettono nessuna classe letterale
né un id**: sono involucri di composizione il cui `example` delega al figlio
(`example: trigger`, `` figma.code`${body}` ``) — non hanno markup proprio da ancorare, e
non è un difetto. L'unico recupero è stato l'**ancora per id**: `Footer` ha per radice
`<footer id="footer">`, nessuna classe, e `footer#footer` prende **un elemento su
ciascuna delle 50 pagine di produzione**. Era muto solo perché nessuno gli chiedeva l'id.

Quel che resta dei 101 senza ancora si divide in tre mucchi con destini diversi: **20
famiglie senza nessun template**, **11 solo-vetrina** (modale, slider, upload, OTP,
`square-control`, `toggles` — che un'ancora di produzione non ce l'hanno per costruzione),
e il resto, che richiede la misura del kit famiglia per famiglia. Da qui in poi il costo
per ancora smette di essere marginale, ed è la ragione per cui questa riga esiste.

## Ottantacinquesimo atto (06/08): il confronto gira, e i suoi primi quattro difetti erano tutti suoi

Chiuso il ciclo per cui il cancello era stato costruito. `misura_kit.mjs` misura il
lato kit (padding, raggio ai quattro angoli, sfondo, bordo per lato, tipografia della
prima riga di testo) per ogni famiglia con `@ancora`; `dump_geometria.js` fa il lato
Figma, per variante; `confronta.mjs` li mette uno contro l'altro.

Prima esecuzione: **116 gruppi difformi su 117**. Che non è un giudizio sul file — è il
numero con cui uno strumento rotto si annuncia.

> **Un tasso di difetto vicino al 100% è una diagnosi sullo strumento.** Vale come la
> regola già scritta qui («se un numero migliora più di quanto hai scritto, hai rotto lo
> strumento»), col segno invertito: se *tutto* è sbagliato, la cosa più probabile è che
> sia sbagliata la domanda.

**Quattro difetti, tutti della misura.**

1. **La scatola dipinta più piccola della radice non è la scatola: è la decorazione.**
   Su Action *tutte e dieci* le radici di variante sono trasparenti —
   `button/default/on-light` è un frame 130×52 vuoto, e il rettangolo blu col raggio è
   `wrap`, 128×50, un livello sotto. La ricerca in ampiezza scende finché trova un fill,
   e su un componente **senza** sfondo il primo che trova è l'**icona**: `link/default`
   risultava avere una scatola blu alta 14,38 confrontata con un `.btn` alto 24 e
   trasparente. Ora la scatola deve occupare quasi tutta la radice; se non c'è, il
   componente non ne ha una — «trasparente» è una risposta, non un buco.
2. **Si confronta la famiglia, non ogni variante.** Il kit è misurato in *un punto*: un
   elemento, uno stato, una taglia. La famiglia copre tutto lo spazio delle varianti, e
   mettere `State=hover` contro l'enabled del kit lo fa differire **per costruzione**. La
   domanda giusta è se l'elemento misurato sia **ritrovabile fra le varianti**; se nessuna
   lo riproduce, si mostra quella che ci va più vicino, perché è quella che qualcuno ha
   inteso come corrispondente. Da sola, questa correzione toglie 107 «differenze».
3. **Il primo elemento non è il primo testo.** `querySelector('p, span, …, div')` su una
   card restituisce il `div` d'involucro, che non ha testo proprio e quindi prende il
   font **ereditato** — 16/24/400, il default del body — mentre la sonda Figma prende il
   **titolo**. Il confronto metteva il titolo contro il default ereditato e produceva
   `peso 600 vs kit 400` su quasi ogni famiglia. Ora si cerca il primo *nodo di testo*
   non vuoto e se ne prende il genitore: `Card/bg/stretch` passa da «400» a `h2 24/36/700`.
4. **L'altezza di un contenitore non è confrontabile.** Segue il contenuto, e il contenuto
   dei due sistemi non è lo stesso: `Card/bg/stretch` fa 304 contro 454 e quel numero non
   dice niente su nessuno dei due. Sono confrontabili i **controlli**, la cui altezza è
   una proprietà del componente — e in questo kit stanno tutti sotto i 64px.

E due normalizzazioni che sono misure già fatte qui, non comodità: il **raggio effettivo**
`min(dichiarato, altezza/2)`, perché 999 e 30 rendono uguale su una pillola alta 36 — che
è la risoluzione di una vecchia voce di backlog; e **due pillole non hanno un raggio
diverso, hanno un'altezza diversa**, quindi riportarli entrambi conta due volte la stessa
differenza.

Corretto anche un difetto di `misura_kit.mjs`: `altezzaDaCss` non guardava il CSS ma lo
stile **inline**, e su 66 famiglie ne trovava una. Da `getComputedStyle` non si può sapere
se un'altezza sia dichiarata: il campo ora porta il suo nome vero.

### Il risultato, e come va letto

**66 famiglie confrontate, 265 gruppi di varianti esaminati: 9 senza differenze di resa,
45 con differenze candidate, 12 con sole differenze di modello.**

Le candidate sono del tipo giusto — `Card/comparison/default` col bordo `#E2E2E6` dove il
kit dà `#F3F3F3`, `.atom/divider/separator` con raggio 8 e nessun bordo dove il kit fa
esattamente il contrario, `.pattern/card/news` con un bordo che il kit non ha, la rampa
tipografica delle card.

**Ma una differenza può essere del componente o dell'ancora, e le due cose stanno nella
stessa lista.** Tre esempi che sono dell'ancora, non del file:
`toggle/element/switch` è ancorato a `.lever`, e nel kit `.lever` nomina **due cose
diverse** — la pista dello switch e il corpo della pillola, col discriminante
nell'antenato (atto 31): il confronto misura la pillola, alta 35, contro la pista, alta
16. `.building-blocks/list/item` è ancorato a `.block.note.fs-extrasmall`, che è una
**nota** da 12px, non una voce di lista. `progress-bar-circle` mette l'anello grande da
64 contro quello da 32.

> **Un confronto che funziona non separa i difetti dai falsi: separa i difetti del
> componente dai difetti dell'ancora.** Ed è un progresso, perché prima non si vedevano né
> gli uni né gli altri. Distinguerli è lavoro di giudizio per famiglia — non più di
> strumento.

Limiti dichiarati: il confronto vale **a 1200 e non altrove** (il kit è responsive e una
famiglia Figma può modellare un altro breakpoint), e la tipografia confronta «il primo
testo di Figma» con «il primo testo del kit», che possono ancora essere due nodi diversi —
un occhiello contro un titolo.

## Ottantaseiesimo atto (06/08): tre normalizzazioni ancora, e il primo difetto vero che si ripete

Le 45 candidate lette una per una. Tre classi erano ancora dello strumento, e toglierle
porta a **27** — ma la cosa che conta è che quel che resta è leggibile.

**«Il primo testo» non è lo stesso testo nei due sistemi.** Su un *controllo* lo è: c'è
un'etichetta sola e le due sonde la trovano entrambe. Su un *contenitore* no —
`abstract/my-poste` dava 24/36/700 contro 48/56/600, cioè un occhiello contro l'`h1`
della pagina: due misure giuste di due elementi diversi. La tipografia si confronta ora
solo sotto la stessa soglia dell'altezza, e per la stessa ragione. La risposta piena
sarebbe confrontare i due **insiemi completi** di stili, e richiede che entrambe le sonde
li raccolgano: finché non lo fanno, dirlo è meglio che dedurlo.

**Un fill che coincide col fondo su cui l'elemento sta non è una differenza di resa.**
Ma per dirlo bisogna sapere che cosa c'è sotto, e «sotto» è il primo antenato con un fondo
non trasparente, non il genitore. Misurato: il fondo pagina del kit è **`#FDFDFD`**, non
bianco puro, mentre Figma dipinge `#FFFFFF`.

> **Un delta di 2 su 255 non è uguaglianza.** Questo repo tratta già «due grigi a un
> valore di distanza» come un difetto da nominare: assolverlo in silenzio sarebbe
> costruire il verde falso da un'altra parte. Si conta a parte, **col delta scritto**,
> perché è il delta a distinguere il refuso dalla scelta.

E infatti il delta ha trovato subito qualcosa.

### `#F0F0F3` è tornato

`pill-showcase` ha il bordo **`rgb(240, 240, 243)`** dove il kit rende **`rgb(243, 243, 243)`**:
delta 3. È **esattamente** il difetto chiuso il 01/08 (atto 11), quando
`component/card/default/border-color` fu **rimosso** perché era letterale, sbagliato di un
gradino da sm, e duplicava `semantic/elevation/responsive/border-color`. Il token è
sparito; il valore no — è sopravvissuto in un'altra famiglia.

> **Rimuovere un token non rimuove il numero che portava.** Chi lo aveva copiato a mano se
> lo tiene, e il censimento per nome non lo vede: si trova solo misurando la resa. È la
> regola «indicizza per valore, non per nome» applicata un piano più giù — dal file al
> pixel.

Accanto, tre famiglie portano `#E2E2E6` dove il kit dà `#F3F3F3` (delta 17) o **niente**:
`Card/comparison/default`, `.pattern/card/news`, `box-message/rack/custom`. `#E2E2E6` è
`color/display/border/default`, cioè proprio il ruolo su cui l'atto 11 ricablò i tre
legami di Backup. Il bordo della famiglia card è **incoerente fra famiglie**, ed è la
prima voce di lavoro che esce dal confronto.

### Come si legge quel che resta

Le 27 non sono 27 difetti. Si dividono in tre mucchi, e riconoscerli è il lavoro:

- **Difetto dell'ancora** — il selettore punta a un altro elemento del kit.
  `toggle/element/switch` è su `.lever`, che nel kit nomina **due cose** (la pista dello
  switch e il corpo della pillola, col discriminante nell'antenato, atto 31): il confronto
  mette la pillola alta 35 contro la pista alta 16. `.building-blocks/list/item` è su
  `.block.note.fs-extrasmall`, che è una **nota** da 12px. `button-group/chip` è su
  `label.switch`, che su `cerca-mappa` è un interruttore. `.atoms/carousel-b` è su un
  elemento alto **1 pixel**.
- **Difetto del componente** — piccolo e preciso, ed è quello che si cercava: i quattro
  bordi qui sopra, `.atom/divider/separator` (raggio 0 e nessun bordo dove il kit dà 8 e
  `#F3F3F3`), `Table/Default` (nessun bordo dove il kit dà `#C6C6C9`),
  `.building-blocks/table/responsive-viewport` (bordo **arancione** `rgb(228,119,1)` dove
  il kit non ne ha), `.atoms/social-icons` 36 contro 32, `.atoms/carousel-arrows` 25,2
  contro 30.
- **Annidamento diverso** — la famiglia Figma modella un livello più su o più giù
  dell'elemento ancorato: `text-field/search` (il gruppo contro il campo),
  `.atoms/carousel-b-item` (l'`li` non dipinto contro il pallino),
  `.building-blocks/media/trendy/subject` (la foto come *fill* in Figma, come `<img>` nel
  kit).

Un bordo arancione in una libreria che non ne ha nessuno è il genere di cosa che questo
ciclo esiste per trovare.

## Ottantasettesimo atto (06/08): sei ancore riparate, e l'estrattore che ripartiva dall'inizio

Prima di correggere i componenti, le ancore: **un'ancora sbagliata fa misurare l'elemento
sbagliato per sempre**, e sporca ogni giro futuro del confronto. Sei riparate, tutte
verificate contro il kit renderizzato prima di scrivere.

| famiglia | era | è | perché |
|---|---|---|---|
| `toggle/element/switch` | `.lever` (cerca-mappa) | `.toggles .lever` (**vetrina**) | `.lever` nomina due cose |
| `text-field/search` | `.form-group.form-searchbar` | `.form-searchbar .form-control` | il gruppo, non il campo |
| `.building-blocks/list/item` | `.block.note.fs-extrasmall` | `.list-file-pdf` | una nota da 12px |
| `button-group/chip` | `label.switch` | `.container-switch` | la pillola, non il gruppo |
| `.atoms/carousel-b` | `.hero-h-scroll-controls` | `… .controls-wrap` | rende alto **1 pixel** |
| `pagination` | `.pagination-wrap` | `ul.pagination` | l'involucro coi margini |

**Lo switch è il caso che vale.** `.lever` è discriminato **dall'antenato**, non dalla
classe (era già scritto nell'atto 31, e l'ho riscoperto dal difetto invece che dalla nota):
sotto `.switch` è il **corpo della pillola**, alto 35; sotto `.toggles` è la **pista dello
switch**, alta 16. La famiglia Figma è alta 16 — **l'altezza torna da sola**, ed è la
conferma che l'elemento nuovo è quello giusto. Ma `.toggles` non compare in **nessuna**
pagina di produzione: la nuova ancora è **solo-vetrina**, ed è dichiarata tale nella
descrizione invece che nascosta scegliendo un elemento di produzione che assomigliava.

> **Quando la correzione fa tornare un numero che non stavi guardando, è quella giusta.**
> Cercavo l'elemento con l'antenato giusto; ho trovato anche l'altezza. Una coincidenza a
> posteriori vale più di un ragionamento a priori.

### Il difetto dell'estrattore, terza forma

`.building-blocks/list/item` era ancorato a un frammento definito **settanta righe sopra**
il punto in cui il componente si decide. Ragione: il template costruisce il markup in una
variabile e poi scrive **`example,`** — la forma abbreviata — invece di `example:`. La
ricerca di `/^\s*example:/m` fallisce, `String.search` restituisce **−1**, e quel −1
finisce come indice in `t.slice(-1)`… cioè si scandisce il file **dall'inizio**.

> **Un −1 usato come indice non dà errore: allarga la ricerca in silenzio.** È la terza
> volta che questo estrattore sbaglia, e le tre volte hanno la stessa forma — un fallback
> che non si annuncia. Prima `indexOf('example')` che trovava
> `icon.executeTemplate().example`; poi la `class=` con interpolazione che faceva scendere
> la regex al figlio; ora la proprietà abbreviata. **Un fallback silenzioso è un difetto
> latente, sempre**, e il modo di trovarli è stato lo stesso ogni volta: misurare la resa,
> non rileggere il codice.

E una riclassificazione: `.atoms/carousel-b-item` **non** era un'ancora sbagliata.
`.slick-dots li` è l'elemento giusto — 10 pallini, tutti 46×4, omogenei. La differenza
(Figma disegna un pallino tondo grigio alto 10, il kit rende una barretta alta 4) è del
**componente**, e passa nell'elenco dei difetti veri.

## Ottantottesimo atto (06/08): il confronto stava misurando due breakpoint diversi

Prima di correggere i sette bordi ho guardato **come** sono fatti, perché riscrivere un
letterale dove c'è un legame rompe il tier. Sono tutti legati a variabili — e
l'ispezione ha rovesciato metà dell'elenco.

**Il difetto più vistoso non esisteva.** `.building-blocks/table/responsive-viewport`
aveva «un bordo arancione `rgb(228,119,1)` dove il kit non ne ha». È uno stroke legato a
`table/overflow-indicator` con **spessore 0**: non lo disegna. Il colore c'era, il bordo
no.

> **Un colore non è un bordo: serve anche uno spessore.** Figma tiene i due dati separati,
> e la sonda ne leggeva uno solo. È la stessa forma del difetto del 06/08 mattina
> (`strokeWeight` vale 1 anche senza stroke), col segno invertito — e ha prodotto l'unica
> voce dell'elenco che sembrava un errore grossolano.

Specularmente, `Table/Default` risultava **senza bordo** e ne ha uno legato a
`color/neutral/80`, cioè esattamente il `#C6C6C9` del kit: lo spessore è `mixed`
(per lato), e trattare `mixed` come assente lo aveva cancellato.

### E il difetto grosso: si confrontavano due breakpoint

`Card/comparison/default` e `.pattern/card/news` hanno il bordo legato a
`semantic/elevation/responsive/border-color`. Il valore letto è `#E2E2E6`; il kit a 1200
rende `#F3F3F3`. Sembrava un difetto — non lo è: **il bordo del kit è responsive**
(`#E2E2E6` a xs → `#F3F3F3` a lg), e la variabile fa la cosa giusta. A sbagliare era
l'accoppiamento.

> **Le geometrie Figma si leggono al modo di DEFAULT della collection, che in questo file
> è `xs`.** La larghezza che ci si accoppia è **375**, non 1200. Confrontare a 1200 mette
> il valore xs di un token responsive contro la resa lg del kit, e la differenza che ne
> esce parla del **modo**, non del componente. È la stessa trappola già scritta per i set
> senza modo esplicito — ma là riguardava *vedere* il componente, qui riguarda
> *misurarlo*, e non l'avevo trasferita.

Terza correzione, dello stesso genere: **se la famiglia ha un asse `breakpoint`, la
variante non si sceglie — è data.** Prendere «quella che differisce di meno» fra tutti i
breakpoint lascia che sia la misura a scegliersi il bersaglio, e nasconde proprio i
difetti responsive che si stanno cercando. Ora si confronta la variante della banda
misurata, e se non c'è **lo si dice**.

A 375, con le tre correzioni: **10 senza differenze di resa, 19 candidate, 33 di solo
modello.** Sono cadute `Card/comparison/default` e `Table/Default`, che erano falsi.

### Quel che resta dei bordi, e regge

- **`pill-showcase`** usa `component/main/section/border` = **`#F0F0F3`**, e il bordo del
  kit è responsive: `#E2E2E6` a xs, `#F3F3F3` a lg. **Non corrisponde a nessuno dei due,
  a nessuna larghezza.** È la forma esatta del difetto chiuso nell'atto 11 — un token di
  componente che duplica male il semantico responsive — su un'altra famiglia.
- **`.pattern/card/news`** e **`box-message/rack/custom`** portano un bordo (`#E2E2E6`,
  da `semantic/elevation/…` e da `color/display/border/default`) dove il kit **non ne ha
  nessuno**, a nessuna delle due larghezze.
- **`.atom/divider/separator`** disegna un **fill** `#F0F0F3` su un rettangolo 800×8 dove
  il kit disegna un **bordo** `#F3F3F3` con raggio 8. Non è solo un colore sbagliato di un
  gradino: è un meccanismo diverso.

## Ottantanovesimo atto (06/08): quattro correzioni, e un token a zero consumatori

Prime correzioni **vere** uscite dal confronto — non dello strumento, del file.

**`pill-showcase`, e la forma esatta dell'atto 11.** Gli 8 stroke erano legati a due
variabili sbagliate: 6 a `component/main/section/border` (Responsive: xs **#FFFFFF**,
sm/md/lg **#F0F0F3**) e 2 a un'altra che dà bianco. Il kit rende `#E2E2E6` a xs e
`#F3F3F3` da sm — cioè **nessuno dei due valori, a nessuna larghezza**. Ripuntati tutti e
otto su `semantic/elevation/responsive/border-color`, che risolve *esattamente* a quei due
valori (verificato risolvendo gli alias **prima** di scrivere: xs → `elevation/flat`, sm+ →
`elevation/raised`). Riletti in chiamata pulita: 8 su 8.

`component/main/section/border` resta a **zero consumatori** su tutte le page. È pronto
per il ritiro — che però è una scrittura in meno e una decisione in più, e la lascio
dichiarata invece di prenderla.

> Il conteggio dei consumatori l'ho fatto **prima**, ed era la cosa giusta da fare: 6, non
> «tutta la libreria». Questo progetto ha già dimensionato due volte un lavoro sul numero
> sbagliato — le «191 istanze» che erano del figlio, i «64 binding» scambiati per istanze.

**Due bordi tolti.** `.pattern/card/news` e `box-message/rack/custom` portavano uno stroke
`#E2E2E6` dove il kit ne rende **zero a entrambe le larghezze misurate** (375 e 1200). Si
toglie lo stroke, non se ne cambia il colore: il difetto non è *quale* bordo, è che ce n'è
uno.

**Il separatore, e un terzo falso evitato.** `.atom/divider/separator` sembrava avere il
colore sbagliato di un gradino (`#F0F0F3` contro `#F3F3F3`). Misurando il kit alle due
larghezze: a **375** rende una regola alta 8 in **`#F0F0F3`**, a **1200** un bordo 1px
`#F3F3F3` su fondo bianco. Figma modella la forma xs — e la modella **giusta**. Il colore
non era sbagliato: era accoppiato alla larghezza sbagliata, di nuovo. Restava il **raggio**,
0 contro 8: corretto.

> **Due larghezze battono una.** Tre delle differenze «di colore» di questo giro erano un
> valore responsive letto al modo sbagliato, e nessuna delle tre si sarebbe potuta
> distinguere da un difetto misurando a una sola larghezza. La misura a una larghezza non
> è una misura più economica: è una misura che non sa distinguere.

Ne esce anche un limite del cancello, dichiarato: **`--discrimina` è stato eseguito solo a
1200.** `.separator` prende elementi diversi alle due larghezze, e a 375 la prima
occorrenza resa non è quella di 1200. L'omogeneità di un'ancora andrebbe verificata a
tutte e quattro le bande.

**Aperta e non chiusa**: in Figma questi bordi hanno `strokeAlign: OUTSIDE`, mentre il kit
ha `border-box` globale — un bordo da 1 OUTSIDE aggiunge 2 alla scatola. Vale per
`pill-showcase` e per tutte le famiglie di bottoni di Action. È la firma già vista sui due
pomelli larghi 22 invece di 20, ed è da misurare come classe, non da correggere caso per
caso.

### Le correzioni reggono, e la regola della scatola è un compromesso — dichiarato

Rifatte le geometrie di Containment e Section: **17 candidate a 375** (erano 19).
`pill-showcase` e `box-message/rack/custom` escono **pulite**.

`.pattern/card/news` e `.atom/divider/separator` restano nell'elenco, e **non perché siano
sbagliate**: portano entrambe «raggio 0 contro 8» su un raggio che in Figma è giusto. La
ragione è la regola con cui il confronto sceglie la scatola.

Provata la sola **larghezza** — che sembrava il criterio migliore, perché la decorazione è
stretta (l'icona di `link/default` è larga 14 dentro 142) — le differenze sono salite da
**17 a 20**: una fascia interna larga quanto la radice (l'intestazione di un accordion, il
footer di una card) veniva presa per la scatola. Ripristinato il vincolo su entrambe le
dimensioni, col suo prezzo scritto: dove la radice porta del **padding verticale** la
scatola vera viene scartata. `.atom/divider/separator` ha radice 800×16 (regola + spazio
sotto) e regola dipinta 800×8; su `.pattern/card/news` l'8 sta su `wrap`.

> **La proprietà di una scatola può stare su un nodo che non la dipinge.** Il raggio non ha
> bisogno di un fill per esistere, e una sonda che cerca «il primo nodo dipinto» lo perde.
> La risposta non è un'altra soglia: è che il dump registri il raggio del discendente più
> esterno che ne porta uno. Finché non lo fa, quelle due righe vanno lette come **note
> dello strumento**, non come difetti — ed è per questo che stanno scritte qui e non in
> PIANO.

## Novantesimo atto (06/08): l'elasticità — la classe a cui il confronto era cieco

Suggerimento dell'utente, e chiude un buco che nessuno dei controlli precedenti poteva
vedere: **il contenitore di un component set ha le regole di un frame.** Può avere
auto-layout, e allora le varianti dentro possono essere `FILL`. Cambia il significato dei
numeri che il confronto legge — la larghezza di una variante `FILL` non è una proprietà
del componente, è del contenitore — e il caso opposto è un difetto vero: una variante
`FIXED` dove il kit è fluido **congela una misura che nel kit segue il viewport**.

> **Misuravo le scatole e non il loro comportamento.** Tutte le proprietà che il confronto
> guardava — padding, raggio, colori, tipografia — descrivono com'è fatto un componente
> *fermo*. Nessuna dice che cosa succede quando la finestra cambia, che è la domanda a cui
> una libreria responsive esiste per rispondere. È la regola «auto-layout finché è
> possibile» applicata alla **misura** invece che al disegno.

Il dump registra ora `layoutSizingHorizontal/Vertical`, `layoutAlign`, `layoutGrow` per
variante **e il `layoutMode` del set** — necessario, perché `layoutSizingHorizontal`
esiste solo se il genitore ha un auto-layout: su un set senza layout le varianti sono
`FIXED` per forza, e quel `FIXED` non è una scelta di modellazione ma **l'assenza del
contenitore che la renderebbe possibile**. Contarli insieme avrebbe mescolato un difetto
con una precondizione.

### I numeri: 37 famiglie su 66

- **27** hanno tutte le varianti `FIXED` mentre nel kit la larghezza **cambia** fra 375 e
  1200. `Card/detailed/bg-stretch` e `Tile/Default` vanno da 351 a **1140**;
  `list/file/item` da 285 a 1058; `Accordion/Default` da 317 a 896.
- **12 set non hanno auto-layout**: `list/file/item`, `box-message/rack/custom`,
  `Table/Default`, `.building-blocks/table/responsive-viewport`, `progress-bar-circle`,
  `.atom/tag` e altri. Per loro l'elasticità non è sbagliata — è **impossibile**, e la
  precondizione va messa prima di qualunque correzione.
- **5** sono incoerenti **fra fratelli**: `Footer` è `FILL` a xs e sm e `FIXED` a md;
  `.building-blocks/list/item` ha sette varianti `FIXED` e una `HUG`; `.atom/level-range/value`
  è `FIXED` da attiva e `HUG` da ferma. Qualunque sia la ragione, non può valere per una
  variante su otto — ed è il segnale più forte perché non ha bisogno di nessun riferimento
  esterno.

### E il sottoinsieme che le regole del progetto già condannano

**22 famiglie hanno la variante `breakpoint=xs` fissa in larghezza.** A xs il container del
kit **è fluido** — è scritto qui dal 01/08, e da lì discende la regola «qualunque token
che congeli `col-*` in un numero a xs è sbagliato per costruzione». Una variante xs
`FIXED` è la stessa cosa un piano più su: congela in un numero ciò che il kit lascia
seguire il viewport. Ci sono dentro tutte le `abstract/*`, tutte le
`hero/scheda-prodotto/*`, `pill-showcase`, `banner-campaign`, `hero-homepage`,
`media-wizard`.

Da lg la faccenda è diversa e va detta: fra 1200 e 1334 il container del kit **è** fisso a
1164, quindi lì una variante `FIXED` è difendibile. Il difetto non è «FIXED», è «FIXED a
xs» — e distinguere i due è la differenza fra una voce di lavoro e una riscrittura di
tutta la libreria.

### La misura della fluidità, e la guardia che è servita

Fluido = la larghezza dell'elemento **cambia** fra 375 e 1200. Non è dedotto: sono due
misure. Con una guardia che si è rivelata necessaria — alle due larghezze il selettore può
prendere **elementi diversi**, perché il kit nasconde e mostra con `hidden-xs`, e su
`button/default/on-light` succede davvero. Senza guardia: 47 fluidi. Con: **45 fluidi, 15 a
larghezza costante, 2 non confrontabili** — e i 2 non sono un buco, sono la domanda posta
male.

### Correzione, in giornata: le 27 «larghezze congelate» erano la misura sbagliata

Prima di dimensionare il lavoro sulle 37 ho verificato che cosa rende elastico un
componente. Non è quello che stavo misurando.

`layoutSizingHorizontal` di una variante dice come quella variante sta **dentro il
contenitore del set**. Non dice come si comporta un'**istanza** messa su una pagina. Ciò
che rende elastico un componente è che la sua **radice** abbia un auto-layout e che i
**figli** siano `FILL` — e c'è: `Card/bg/stretch` ha `wrap: FILL/HUG`, `Tile/Default` ha
`Content: FILL/HUG`, `Accordion/Default` ha `Items: FILL/HUG`.

La prova definitiva è `Footer`: **169 istanze vive a sette larghezze diverse** — 360, 414,
575, 768, 992, 1200, 1334 — con la variante `FIXED` nel set. **L'elasticità funziona già,
e il `FIXED` non la impedisce.**

> **Il controllo che dà 27 difetti su 66 famiglie non è una scoperta: è un sospetto.** Ho
> annunciato «la voce più grossa del ciclo» prima di aver verificato che la proprietà
> misurata governasse la cosa che dicevo. È lo stesso errore delle «191 istanze» e dei «64
> binding», nella sua forma più pura — misurare una popolazione e attribuirne il
> significato a un'altra — e questa volta l'ho fatto dopo averlo scritto due volte come
> regola.

Tolto il controllo. Quel che **resta misurato e vero** è più stretto e più utile:

- **5 famiglie hanno varianti la cui RADICE non ha auto-layout**, e quelle non possono
  ridisporre niente — questo sì è un vincolo del componente e vale per le sue istanze:
  `.building-blocks/table/responsive-viewport` (4 gruppi su 4), `progress-bar/item` (6/6),
  `.atom/message/state` (4/4), `progress-bar-circle` (2/2), `.atoms/carousel-b-item` (4/6,
  e l'incoerenza interna è essa stessa un dato).
- **5 incoerenze fra fratelli** sullo stesso asse, che restano una domanda legittima ma di
  **igiene della tavola**, non di fedeltà.
- **12 set senza auto-layout**: riguardano come le varianti stanno sulla tavola, non il
  comportamento delle istanze. La riga ora lo dice.

Il suggerimento dell'utente resta giusto e il campo nuovo resta utile — è la mia
interpretazione a essere stata frettolosa. Da 37 «difetti» a **5 vincoli veri**, e i 5
sono azionabili.

### Terza stretta: da 5 a 2, e la domanda giusta è «c'è un flusso da esprimere?»

Aperto il punto 1 — le 5 famiglie con la radice senza auto-layout — e guardando **dentro**
la lista si è ristretta ancora:

- **`progress-bar/item`** (standard) e **`.atoms/carousel-b-item`** hanno **zero figli**.
  Un auto-layout su un frame vuoto non vuol dire niente.
- **`progress-bar-circle`** ha **tutte e tre le coppie di figli sovrapposte**: è un anello
  con un arco, e l'auto-layout non sa esprimere una sovrapposizione. La forma corretta
  sarebbe strati `ABSOLUTE` dentro un genitore auto-layout — ma qui *tutto* si sovrappone,
  quindi non c'è flusso da mettere sotto: l'auto-layout non aggiungerebbe niente.
- **`progress-bar/item · kind=extra`** ha un figlio a **x = −5**, fuori dal frame: è il
  `::before` del kit che sborda di proposito, e un auto-layout lo romperebbe.

Restano **due**: `.atom/message/state` (un'icona 14×14 dentro 20×20, cioè un padding di 3
che l'auto-layout esprimerebbe esattamente) e `.building-blocks/table/responsive-viewport`
(uno `SLOT` da 800 dentro un frame da 360 — l'overflow *è* il componente, e va toccato con
cura).

> **«Metti l'auto-layout» non è sempre una risposta.** La regola del progetto dice che un
> frame senza layout è l'eccezione da giustificare, e resta giusta — ma la giustificazione
> a volte c'è, ed è nel disegno: niente figli, figli sovrapposti, figli che sbordano di
> proposito. La domanda che discrimina non è «ha un auto-layout?» ma **«c'è un flusso da
> esprimere?»**, e sono due domande diverse.

Il criterio è ora **nel dump** invece che nella mia ispezione: ogni variante registra
figli visibili, coppie sovrapposte e figli fuori dal box. E il controllo in `confronta.mjs`
**si sospende** se il dump non porta quei numeri, dicendolo — perché senza, riporterebbe
come difetto il frame vuoto e l'anello, cioè costruirebbe il segnale falso che quel file
esiste per evitare.

> **Tre strette di fila sulla stessa misura: 37 → 5 → 2.** Ogni giro ha tolto casi che
> sembravano difetti e non lo erano, e ogni volta la correzione è venuta dal **guardare
> dentro** invece che dal contare. Vale la pena scriverlo come conto: la prima cifra era
> sbagliata di un fattore diciotto.

## Novantunesimo atto (06/08): `.atom/message/state` era 20 dove il kit fa 32 — e il raggio in percentuale

Prima correzione di **taglia** uscita dal confronto, e ci è voluto un difetto della sonda
in mezzo.

Il rapporto diceva «raggio 4 contro kit 16» su un componente che ha la forma **giusta**.
`getComputedStyle` restituisce `border-radius: 20%` come la **stringa `20%`**, e
`parseFloat` ne ricava **20** — un numero plausibile, in un'unità sbagliata. Poi il clamp
a metà altezza lo portava a 16. Il valore vero su una scatola di 32 è **6,4**.

> **Un numero plausibile in un'unità sbagliata è invisibile.** Non c'è nessun segnale che
> distingua «20 pixel» da «20 per cento» una volta che il `%` è stato buttato via da un
> `parseFloat` — e il risultato passa ogni controllo di forma. Le percentuali si risolvono
> contro il lato, e va fatto **prima** che il numero entri in un confronto.

Corretta la sonda, il kit dice — identico a 375 e a 1200: `.icon.icon-small-square` è
**2rem = 32×32**, raggio **20% = 6,4**, con dentro un **svg 24×24**, inset effettivo 4 per
lato (il `padding: 0.205rem` dichiarato non è l'inset che si vede: lo svg è inline e
centrato).

Figma aveva **20×20, raggio 4, icona 14×14** su tutte e quattro le varianti. La forma era
proporzionata — 4/20 e 6,4/32 sono entrambi il 20% — ma la **scala** era sbagliata: un
componente da 20 dove il kit ne rende uno da 32.

Corrette tutte e quattro: auto-layout orizzontale centrato, padding 4, **32×32**, raggio
**6,4**, icona **24**. `FIXED` e non `HUG`, e la ragione è di fedeltà: nel kit la scatola è
2rem **a prescindere** dallo svg, quindi la misura appartiene al contenitore — `HUG`
darebbe lo stesso numero oggi e la risposta sbagliata a un'icona di taglia diversa. Con
questo la famiglia esce anche dall'elenco «radice senza auto-layout»: era uno dei due
casi in cui un flusso da esprimere c'era davvero.

I fill non sono stati toccati e combaciano (`#EFF9EC` per success, verificato contro il
DOM), e le icone restano **istanze di main remoti** — verificato prima di scrivere, come
vuole la direttiva.

**Due cose lasciate aperte, scritte e non fatte.** Le varianti si chiamano ancora
`state=… small`, ma nel kit **non esiste una taglia small** di questa icona: la regola
`.box-messages-small .icon.icon-small-square` cambia solo `top`/`left`. Il nome è un
residuo, e rinominarlo tocca i valori di property e quindi le istanze — è una decisione,
non una correzione. E dei quattro fill ho verificato contro il DOM **solo `success`**,
perché è l'unico che l'ancora rende sulla pagina dichiarata: gli altri tre sono plausibili
e non misurati.

## Novantaduesimo atto (06/08): quali breakpoint una famiglia DEVE distinguere, misurato

Osservazione dell'utente: «alcune cose cambiano variante su tutti i breakpoint (raramente
in verità), alcune solo su alcuni, alcune mai», e la mappatura può essere `modo xs →
variante xs-sm-md`, `modo lg → variante lg` — perché in Bootstrap lo scatto avviene dal
breakpoint minore in su. Giusto, e il confronto lo trattava male: sapeva **scegliere** la
variante della banda misurata, ma non sapeva dire se l'**asse** fosse quello giusto.

Non è una scelta di modellazione: è misurabile. `tools/gate/scatti.mjs` fotografa il kit
alle **quattro** larghezze e, per ogni famiglia, partiziona le bande in cui le proprietà
restano identiche. `xs | sm-md-lg` vuol dire che due varianti bastano e la seconda ne
copre tre.

### Il risultato ribalta l'ipotesi implicita

**36 famiglie su 64 non cambiano MAI** fra 375 e 1200. Solo **due** hanno bisogno di
quattro varianti (`abstract/my-poste`, `abstract/logo-Postepay+text`). Le partizioni vere
sono dieci `xs | sm-md-lg`, sette `xs | sm | md-lg`, e una manciata di casi singoli —
`banner-campaign` è `xs-sm-md | lg`, `button-group/default` è `xs-sm | md-lg`,
`breadcrumbs` compare solo da `md`.

Il join con quel che Figma ha davvero dà **32 famiglie disallineate**, in tre classi che
sono tre lavori diversi:

- **DI TROPPO (11)** — `tab/tab`, `media-wizard`, `box-message/default/small` e
  `Card/bg/config-01-stretch` hanno **quattro** varianti di breakpoint dove il kit non
  cambia mai. Quattro copie da tenere allineate a mano per sempre, che non dicono niente
  di diverso l'una dall'altra.
- **DIVERSO (15)** — quasi tutte hanno in Figma `xs | sm | md | lg` dove il kit dice
  `xs | sm-md-lg` o `xs | sm | md-lg`. Le quattro `hero/scheda-prodotto/*` e le
  `abstract/myposte-*` distinguono `md` da `lg` dove il kit li rende identici.
- **MANCA (6)** — `Table/Default`, `.atom/divider/separator`, `Card/comparison/default`,
  `.atom/level-range/value`, `button-group/default`,
  `.building-blocks/advantage-detail-spec/boxed` **non hanno un asse breakpoint** e il kit
  cambia. Sono quelle che non sanno rendere uno degli scatti.

> **L'asse variante è una domanda a cui il kit risponde, non una convenzione da applicare.**
> «Una variante per breakpoint» sembra prudente e costa: undici famiglie portano varianti
> che non distinguono niente, e sei non ne portano dove servirebbe. La stessa misura dice
> entrambe le cose.

**Limite dichiarato, e conta**: «il kit non cambia» vale sulle **proprietà misurate**
dell'elemento ancorato — padding, raggio, bordo, colori, tipografia. Una famiglia può
cambiare *dentro* — riflusso, posizione dell'immagine, numero di colonne — senza che
nessuna di queste si muova. Perciò **DI TROPPO è una domanda, non un verdetto**: va
guardato se la differenza fra le varianti sta altrove. MANCA invece è solido, perché lì la
misura ha visto muoversi qualcosa che nel componente non si muove.

E due famiglie non sono misurabili — `button/default/on-light` e
`.building-blocks/table/responsive-viewport` — perché alle quattro larghezze il selettore
prende **elementi diversi**: la stessa guardia della fluidità, che qui evita di chiamare
«scatto» un `hidden-xs`.

## Novantatreesimo atto (06/08): la convenzione responsive, decisa e misurata

Decisione dell'utente, su una domanda che ho posto come sua perché **qui la fedeltà non
discrimina**: quattro varianti con valori identici e una variante che copre tre bande
rendono lo stesso a ogni larghezza. È il caso previsto dalle regole del progetto — «la
praticità resta un criterio solo dove la fedeltà non discrimina» — e nominarlo prima di
decidere era metà del lavoro.

**Scelto**: varianti col **nome semplice** (`xs`, `sm`, `md`, `lg`), che esistono **solo
dove il kit cambia**, e la cascata la assorbe la variabile STRING per modo — una famiglia
che cambia solo a `sm` ha le varianti `xs` e `sm`, e la mappa dice `md→"sm"`, `lg→"sm"`,
esattamente come Bootstrap. Il nome non va decodificato, e le sette forme distinte
diventano **sette variabili condivise**: i valori sono solo `"xs"`/`"sm"`/…, quindi la
stessa variabile serve ogni famiglia con la stessa forma.

**E il wrapper solo dove serve davvero.** Ma «dove serve» non poteva restare una
convenzione sui nomi — `.atom/*` è un pezzo, `Card/*` è una composizione — perché una
convenzione invecchia, e qui si è già pagato due volte per aver dedotto dal nome invece
che dal contenuto. Si misura: `tools/gate/annidamento.mjs` risolve tutte le ancore su ogni
pagina di produzione e guarda **chi contiene chi nel DOM**. Una famiglia che compare almeno
una volta senza nessun'altra sopra è una composizione; una che sta sempre dentro qualcuno
è un pezzo.

Esito: delle 24 con un asse da commutare, **21 composizioni** e **3 pezzi**
(`.atom/level-range/value` dentro `.building-blocks/level-range`, `box-message/head-my-poste`
dentro `abstract/my-poste`, `Table/Default` dentro `.building-blocks/table/responsive-viewport`).

### Il primo giro era falso, e per la ragione di sempre

Al primo tentativo **ogni** pezzo risultava contenuto in tutte e quattro le `abstract/*`.
Quelle condividono il selettore `.content.display-pop` e sono distinte solo dal **secondo
campo dell'ancora**, la pagina — che stavo ignorando, risolvendole su ogni pagina. Ognuna
«conteneva» così tutto il resto del documento.

> È **lo stesso errore** del vaglio che le dichiarava ambigue, in un altro strumento e a
> due giorni di distanza: **il selettore da solo non identifica la famiglia, la coppia
> sì.** Averlo già scritto una volta non ha impedito di rifarlo — la lezione non viaggia
> da sola da uno script all'altro, e va messa nel codice che la usa.

**Limite dichiarato, e instabile per costruzione**: la misura vede solo le famiglie
**ancorate**. Se il contenitore di un pezzo non ha un'ancora, il pezzo risulta
«composizione» per assenza di prove. Il numero dei wrapper **crescerà o calerà** man mano
che le ancore aumentano, e va riletto — non è una lista da eseguire una volta.

## Novantaquattresimo atto (06/08): la superficie pubblica, e perché non si può ancora decidere

Domanda dell'utente: decidere bene che cosa sia pubblico, che cosa atomo, che cosa
building block, «in modo che lato utente Figma venga esposto solo quello che serve».

In Figma la risposta è **meccanica**: un componente il cui nome comincia con `.` o `_`
**non compare** nel pannello degli asset. Non è una convenzione grafica, è un
comportamento — e questa libreria lo usa già: `.atom/`, `.building-blocks/`, `.pattern/`,
`.icon/`, `.legacy/` sono nascosti; `Card/…`, `Table/Default`, `Accordion/Default` sono
pubblici. **L'intenzione è quindi già scritta nel file.** Quello che non era mai stato
verificato è se combaci con la realtà del kit.

`tools/gate/superficie.mjs` incrocia il prefisso col ruolo **misurato** da
`annidamento.mjs`, e la regola non si scrive sui nomi — il nome è ciò che si sta
verificando. Se il criterio fosse «`.atom/*` è un pezzo», l'audit direbbe sempre che va
tutto bene.

Su **24 famiglie** con un ruolo misurato: **19 coerenti**, e cinque no.

**Nascosti ma sono composizioni** — rendono nel kit senza nessun'altra famiglia sopra, e
il punto in testa li tiene fuori dal pannello:
`.atom/divider/separator`, `.building-blocks/advantage-detail-spec/boxed` (5 varianti),
`.pattern/card/picture/mosaic-stretch` (4 varianti). Un separatore è una cosa che si
mette in pagina; e un `.pattern/*` che non si può inserire è quasi una contraddizione nel
nome.

**Pubblici ma sono pezzi** — `box-message/head-my-poste` (sempre dentro
`abstract/my-poste`) e `Table/Default` (sempre dentro
`.building-blocks/table/responsive-viewport`). Il secondo però **non è un difetto, è una
domanda**: il contenitore che nel kit avvolge sempre la tabella è quello nascosto, e la
tabella è pubblica. Se si vuole che chi cerca una tabella trovi la cosa che si può
piazzare, i due prefissi vanno **scambiati**, non corretti singolarmente.

> **Il costo dei due errori è opposto e lo pagano persone diverse.** Nascosto-ma-pubblico
> si paga in silenzio: chi usa Figma non trova il pezzo, e o lo rifà a mano o non lo fa.
> Pubblico-ma-interno si paga a ogni ricerca nel pannello. Il primo è più grave e meno
> visibile, ed è la ragione per cui vale la pena misurarlo invece di sistemare il pannello
> a occhio.

### E perché la decisione non si può ancora prendere

Sono **24 famiglie su 167**. Peggio: «composizione» qui vuol dire «non sta dentro
nessun'altra famiglia **ancorata**» — quindi una famiglia il cui contenitore non ha
un'ancora risulta composizione **per assenza di prove**. L'elenco dei nascosti-ma-pubblici
è un **limite superiore**, e i cinque casi vanno letti come i primi, non come i soli.

Ne esce una conseguenza sull'ordine dei lavori che cambia una priorità: le **101 famiglie
senza ancora** non erano igiene del cancello — sono il **prerequisito** della decisione
sull'API pubblica. Finché l'annidamento vede un terzo della libreria, la mappa
pubblico/interno resta un'ipotesi con cinque esempi.

## Novantacinquesimo atto (06/08): i template muti non erano muti

Passo 2 del piano: le **26 famiglie il cui template non produce nessun selettore**. Due
difetti dell'estrattore, e nessuno dei due era nei template.

**Primo: la variabile non si chiama sempre `classes`.** `Card/simple/default` ha per
radice `<div class="${panelClasses}">` e definisce
`const panelClasses = ['panel', 'panel-cards', 'panel-cards-default', modeClass]`.
L'estrattore cercava il nome **letterale** `classes`, quindi non la trovava. Ora legge il
nome **dalla radice** e lo risolve — indovinare il nome di una variabile è la quarta forma
dello stesso errore, dopo `indexOf('example')`, la `class=` interpolata e la proprietà
abbreviata.

**Secondo, ed è più interessante: un sottoinsieme non è uno scarto, è la variante base.**
`Card/simple/default` emette `.panel.panel-cards.panel-cards-default`, che prende anche le
card `-news`, `-call`, `-icon`, `-up`, `-basic`. Il vaglio lo scartava come «sottoinsieme
di `.pattern/card/news`». Ma il componente non è ambiguo: è **incompleto il selettore**, e
la forma giusta — già scritta a mano il 05/08 per `button/text/on-white`
(`.btn.btn-default:not(.btn-cta):not(.btn-link)`) — è «la classe base senza i modificatori
dei fratelli». Ora si costruisce da sé: per ogni sopra-insieme si escludono le classi che
aggiunge.

> **Una regola scritta a mano una volta è un caso; scritta due volte è un algoritmo che
> non hai ancora scritto.** Il `:not()` di `button/text/on-white` stava lì dal 05/08 come
> soluzione particolare. Riconoscerlo come *la* forma della variante base ha recuperato
> sei famiglie in un colpo.

**E il rischio dell'automatismo, trovato prima di scriverlo.** Il `:not()` può produrre
selettori **diversi ma non disgiunti**: `Card/picture/default` e
`.pattern/card/picture/mosaic` hanno la stessa base `.panel.panel-cards.panel-cards-picture`
e ricevono le esclusioni di sopra-insiemi diversi, quindi possono ancora prendere lo
stesso elemento. Il vaglio ora lo dice: quattro coppie con la stessa base, tutte e quattro
su **pagine diverse** — lì a discriminare resta la pagina, e dove anche quella coincidesse
non sarebbero due ancore ma un doppione.

**Risultato del passo 2: 8 ancore nuove**, tutte di produzione — `Card/bg/config-01`,
`Card/bg/default`, `Card/detailed/bg`, `Card/picture/default`, `Card/simple/default`,
`Card/simple/icon`, `.pattern/card/picture/mosaic`, `toggle/group`. Quasi tutta la famiglia
card, che era il buco più grosso del censimento.

## Novantaseiesimo atto (06/08): la seconda fonte, e il setaccio che serviva per usarla

Le 24 famiglie senza template Code Connect hanno un'altra fonte: la loro **descrizione in
Figma** quasi sempre cita già la classe del kit — è la forma «in prosa» dell'ancora,
scritta nelle sessioni passate, e `dump_figma.js` la estrae già. Nuovo modo
`--dalle-descrizioni`: **138 candidati da 59 famiglie**.

È una fonte più debole dei template, e lo dichiara: una descrizione cita anche le classi
dei **figli** e dei parenti, senza distinguerle. La conseguenza si è vista subito — dei 16
candidati che superavano vaglio e discriminazione, `header` riceveva `.navbar-brand` (che
è il **logo**) e `.atom/user` riceveva `.navbar-wrap` (che è la barra intera). Entrambi
risolvono, entrambi prendono una cosa sola: `--discrimina` chiede se il selettore raccoglie
UN elemento, non se è **L'ELEMENTO**.

### Il setaccio nuovo, e il suo primo errore

`tools/gate/taglia.mjs` confronta il box del kit con le misure della famiglia Figma. La
prima versione guardava **solo l'altezza**, e sembrava la scelta giusta: nel kit la
larghezza è quasi sempre quella del contenitore — 45 famiglie su 62 sono fluide, misurato
poche ore prima. **È passata esattamente sul caso che doveva prendere**: `header` con
`.navbar-brand` fa kit h=50 contro Figma h=52, perché **il logo è alto quanto la navbar a
xs**. A smascherarlo è la larghezza, 194 contro 767.

> **Scartare una dimensione perché «di solito non dice niente» la rende cieca proprio dove
> parla.** La larghezza è muta sui componenti fluidi e decisiva su quelli che non lo sono,
> e non si sa in anticipo di quale dei due si tratti. Confrontarle entrambe produce falsi
> **scarti** sui fluidi — ed è il verso giusto dell'errore: un falso scarto lascia una
> famiglia senza ancora e si vede, un falso accetto scrive un'ancora sbagliata che fa
> misurare l'elemento sbagliato per sempre e non si vede più.

Dei 16, **4 superano tutti e tre i setacci**: `.atom/slider-items/label-container` (42×28
contro 42×28, esatto), `carousel-services`, `progress-bar`, `Embed/Video` (896×504 contro
640×360 — misure diverse, stesso rapporto 16:9). Scritte, con la fonte e il setaccio in più
dichiarati nella descrizione.

Gli altri 12 non sono persi: sono candidati con una misura accanto, e per ognuno si vede
**di quanto** sbaglia. `drilldown/layer` ha la larghezza esatta (388 contro 388) e
l'altezza a fattore 3 — che su un pannello a scorrimento è quel che ci si aspetta, e va
guardato. `.building-blocks/drilldown/separator` è a 1,06 e 1,67: fuori soglia di un
soffio.

**Bilancio della giornata sulle ancore: da 66 a 87.** Il cancello dice 79 verde / 79 giallo
/ 9 rosso, con 83 ancore verificate contro il kit renderizzato e **zero rotte**.

## Novantasettesimo atto (06/08): il modo non cambia i valori, cambia l'albero

Osservazione dell'utente: in Figma l'header è un componente complesso, e molte cose
vengono mostrate o nascoste **nei modi tramite variabili booleane**. Vero, e tocca un
limite che avevo già dichiarato ma sottovalutato.

Il dump di geometria legge le varianti al modo di **default della collection**, cioè `xs`.
Per i token questo vuol dire leggere il valore sbagliato — l'ho corretto stamattina
accoppiando il confronto a 375. Ma per una `visible` legata a una booleana per modo il
significato è più forte: **non sto leggendo valori diversi, sto leggendo un albero
diverso**. Nodi che a un altro breakpoint non esistono, e nodi che a un altro breakpoint
esisterebbero e qui non ci sono.

Misurato prima di preoccuparsene, e la misura ridimensiona *e* conferma:

- **49 nodi su 21 745** hanno la `visible` legata a una variabile — lo 0,2%, in **7
  famiglie**. Non è un problema del file: è un problema di sette componenti.
- Ma **20 variabili BOOLEAN su 31 variano fra i modi**, quindi dove il meccanismo c'è, è
  vivo.
- `header` da solo ne ha **15**, e due delle sue variabili sono complementari:
  `show-collapsed-nav` (vero a xs/sm) e `show-extended-nav` (vero a md/lg). **La barra
  superiore dell'header è due alberi diversi**, non due configurazioni dello stesso.
- Le altre sei sono più semplici e tutte dello stesso tipo: `advantage-has-border-left` e
  `call/number/has-border-left` fanno comparire un bordo **da sm**;
  `table/caption/show-top-border` ne fa comparire uno **solo a xs**.

> **Una booleana per modo non è un valore per modo.** Un colore sbagliato si misura e si
> corregge; un nodo che al modo letto non esiste non produce nessuna differenza — produce
> un'**assenza**, e un'assenza in un confronto assomiglia a un accordo. È il verde falso
> nella sua forma più difficile da vedere, perché non c'è niente da guardare.

Registrato in `scratchpad/gate/visibilita-per-modo.json`, e `confronta.mjs` **marca** le
sette famiglie quando compaiono fra le differenze, dicendo che la geometria è letta a xs e
che quella riga può essere un artefatto del modo. Marcarle è meno che risolverle, ed è
molto più che lasciarle indistinguibili dalle altre.

La soluzione vera è nota e già usata in questo file per un'altra ragione: fissare il modo
con `setExplicitVariableModeForCollection` su un frame contenitore — la stessa tecnica
delle quattro colonne di anteprima dell'header. Applicarla al *dump* invece che alla
*visualizzazione* è il lavoro che resta.

## Novantottesimo atto (06/08): il modo esplicito c'era già, ed è la mia descrizione a essere sbagliata

Applicando il modo esplicito al dump di geometria, la sonda ha dato un risultato che non
tornava: impostando `Responsive=xs` su `Card/call/default`, il nodo `border` — la cui
`visible` è legata a una variabile che a xs vale **false** — restava **visibile**. Né
`node.visible` né `resolveForConsumer` cambiavano.

L'ipotesi giusta era che il modo lo portasse già la **variante**, e vincesse sul set.
Misurato su tutte le page: **54 set hanno le varianti con un modo esplicito**, e quelle
con l'asse breakpoint pinnano `Responsive=xs/sm/md/lg` **in accordo col proprio nome**.
`Card/call/default` legge sempre a lg perché la variante letta *si chiama* `breakpoint=lg`
ed *è pinnata* a lg. Non c'era niente da riparare: c'era da smettere di credere a una cosa
che avevo scritto io.

> **Una frase che spiega tutti i dati è sospetta quanto una che non ne spiega nessuno.**
> «Le geometrie si leggono al modo di default» spiegava le differenze a 1200, e per questo
> l'ho tenuta. Spiegava anche i casi in cui non c'entrava niente, e quello avrebbe dovuto
> insospettirmi prima: `Card/comparison/default` legge davvero al default — è un COMPONENT
> singolo, senza varianti da pinnare — mentre le famiglie a fianco no.

Correzione dell'accoppiamento, quindi: **non è per convenzione, è per variante.** Il dump
registra ora `modoEsplicito` per ogni variante, e il confronto potrà accoppiare la
larghezza del kit al modo **di quella variante** invece che a una regola unica. Finché i
dump non sono rifatti, il rapporto lo dichiara.

**E un difetto vero, trovato di rimbalzo**: **3 set hanno l'asse breakpoint e NESSUN pin** —
`list/file/item`, `box-message/default/large`, `tab/tab`. Le loro varianti si chiamano
`breakpoint=lg` e rendono a `xs`: il nome mente, e chi le guarda vede quattro copie
identiche senza capire perché. È la classe «pin mancante» già nota in questo file, e queste
tre sono nuove.

Nota su cosa NON è servito: impostare il modo sul set e leggere nella stessa esecuzione non
funziona comunque — né `node.visible` né `resolveForConsumer(nodo)` si rivalutano, nemmeno
dopo un tick. Il salva-e-ripristina però ha funzionato (`explicitVariableModes` è tornato
`{}` verificato in chiamata separata), quindi la tecnica resta disponibile per quando
servirà davvero: sui componenti singoli e sui set non pinnati.

## Novantanovesimo atto (06/08): meno varianti responsive, e il conto di quante misure servono per dirlo

Direttiva: **«Bisogna seguire il kit: in Figma vanno create meno varianti responsive
possibile.»** La lista da cui sono partito — le famiglie il cui asse `breakpoint` risultava
inerte — era pronta dal giro precedente. **Era sbagliata, e la prima cosa fatta è stata
smentirla.**

### Il difetto: escludere una proprietà è cieco solo in un regime

`scatti.mjs` teneva larghezza e altezza **fuori** dalla firma, con la ragione scritta nel
file: su un contenitore la larghezza è quella del `.container`, cioè una proprietà della
pagina e non del componente. Vero per una card, per una tabella, per un box messaggio.
Falso per un **pallino di carosello**, dove la scatola *è* tutto il rendering:
`.slick-dots li button` passa da 16×13,2 a 46×8 fra xs e sm (`core.css:7356`, e ancora 46×6
a md — la non-monotonia sembrava un fotogramma di transizione e invece è nel CSS). Con la
scatola fuori dalla firma, il kit «non cambiava mai» e `.atoms/carousel-b-item` stava fra
gli assi da cancellare.

> Escludere una proprietà dal confronto è sempre una scelta valida in un dominio e cieca in
> un altro. Dichiararla non basta: va **ricontrollata sul caso**. Lo strumento scriveva
> perfino `«Di troppo» è quindi una DOMANDA, non un verdetto` — e io l'avevo letta come
> verdetto.

Il discriminante non è il nome della famiglia ma la **larghezza misurata**: un elemento
fluido ha quattro larghezze diverse alle quattro bande. La regola sbaglia su un fluido che
per caso si ripete — e sbaglia **tenendo** una variante invece di cancellarla: l'errore cade
dal lato recuperabile, che è il criterio con cui è stata scelta.

### La metà che mancava: `riflusso.mjs`

Una composizione cambia forma senza che una sola proprietà della radice si muova. Le colonne
di un footer passano da quattro affiancate a una impilata e il `<footer>` resta largo quanto
il container, alto quanto il contenuto, senza padding né bordi diversi. **`Footer` cambia
impaginazione al SETTIMO livello di discendenza, e ha 169 istanze vive**: era in cima alla
lista dei «di troppo».

La profondità della sonda **è un parametro del risultato**: 2 livelli davano 1 famiglia su
10 che rifluisce, 4 ne davano 2, 7 quattro, e da 7 a 12 la risposta non si muove più. Un
«non cambia» ottenuto senza guardare dove il cambiamento vive non è una prova.

### Tre difetti della sonda, tutti della stessa forma

Ognuno è una lettura che discrimina in un regime ed è rumore nell'altro — cioè lo stesso
errore di `scatti`, ripetuto un livello più sotto, tre volte:

1. **la frazione cambia anche senza riflusso**, se il figlio ha larghezza intrinseca in un
   genitore fluido (l'icona di `box-message` sta a 82% a xs e a 90% a lg senza che si sia
   mosso niente): dichiarava riflusso su 4 famiglie su 6;
2. **la larghezza assoluta cambia sempre**, se il figlio è fluido: proponeva **quattro**
   varianti per `list/file/item`, cioè esattamente il verdetto che questo giro esiste per
   evitare;
3. un figlio fluido con **rientro costante** ha frazione che deriva piano — 0,96 · 0,98 ·
   0,99 — né uguale né regola nuova.

Regola che ne esce: due bande stanno insieme se la larghezza **assoluta** è uguale OPPURE la
**frazione** è uguale OPPURE lo **scarto** genitore−figlio è uguale. Nessuna delle tre, da
sola, distingue «regola nuova» da «stessa regola, contenitore diverso».

### La cascata, e quattro famiglie che erano già giuste

Il join Figma ⇄ kit confrontava le **etichette**. Ma una variante `md` copre md **e** lg —
è la cascata di Bootstrap ed è la convenzione scelta per questa libreria. Confrontando i
nomi, `Footer` con varianti `xs | sm | md` risultava diverso dal kit `xs | sm | md-lg`:
sono la stessa cosa scritta in due modi. Il confronto si fa sui **tagli**, non sulle
etichette — e così `Footer`, `Footer-MiCo`, `.atoms/carousel-b` e `box-message/default/medium`
escono dalla lista dei disallineati: erano già corrette (19 → 15).

### Il risultato di misura, che è la risposta alla direttiva

83 famiglie ancorate, quattro larghezze, due misure indipendenti. **Il kit non chiede quasi
mai quattro varianti**: 41 famiglie non rifluiscono affatto, e delle 42 che rifluiscono solo
**sei** hanno bisogno di quattro bande distinte. La forma più frequente è `xs | sm-md-lg`
(due varianti) seguita da `xs | sm | md-lg` (tre).

### Eseguito: −38 varianti, zero istanze rotte

| famiglia | prima | dopo | perché |
|---|---|---|---|
| `box-message/default/small` | 16 | 4 | pad 8/8/8/50,4 · raggio 8 · h **53,59 costante** · 1 riga: nulla si muove |
| `tab/tab` | 8 | 2 | h 73,84 costante; l'unica differenza è il `margin-bottom` 8→16, che sta **fuori** dal componente |
| `list/file/item` | 6 | 3 | fluido con rientro costante, nessun riflusso |
| `Card/bg/stretch` · `Card/detailed/bg-stretch` · `media-wizard` | 4 | 2 | kit `xs \| sm-md-lg` |
| `pill-showcase` · `banner-campaign` | 8 | 6 | kit `xs \| sm-md \| lg` |
| `abstract/vol` | 8 | 6 | kit `xs \| sm \| md-lg` |
| `abstract/myposte-conti` · i 4 `hero/scheda-prodotto/*` | 4 | 3 | kit `xs \| sm \| md-lg` |

Le 8 istanze che stavano sulle varianti rimosse sono passate per `swapComponent` sull'erede
con gli **stessi altri assi** (guardia: si rifiuta se un'orfana non ha erede). Verificato in
chiamata pulita: **zero istanze orfane in tutto il file**.

**I pin del modo restano** dove la variante ne aveva uno: una variante che dopo la fusione
copre due bande continua a rendere alla propria, ed è ciò che la tiene leggibile sulla
tavola. Sui tre set collassati a un asse solo il pin è stato **tolto**, perché lì non
descriveva più un breakpoint — stessa correzione della barra carrello del 01/08.

### Due cose trovate di rimbalzo, da non perdere

- **`Card/bg/config-01-stretch` non è misurabile a xs, e non per un `hidden-xs`.** A xs il
  kit **toglie `mode-ctaset` dalla lista di classi** (via JS): l'elemento è lo stesso nodo
  DOM, ma l'ancora chiede quella classe e a 375 non trova niente. L'ancora è
  **sovra-specificata** e va accorciata prima di poter giudicare l'asse. È un modo nuovo in
  cui un'ancora può essere sbagliata: non punta alla cosa sbagliata, punta alla cosa giusta
  **in uno stato solo**.
- **`.atoms/carousel-b-item` ha l'asse giusto e i numeri sbagliati su entrambe le bande**:
  Figma dà 14/20×10 a xs e 46×7 a sm, il kit 16/28×13,2 a xs e 46×**8** a sm (e 46×6 a md).
  Nuova voce di backlog, separata dal ciclo degli assi.

> **La guardia ha fermato una mia scrittura, ed è il pezzo che vale.** Su `tab/tab` avevo
> scritto «attese 4 varianti da tenere»: erano 2 (lg × due valori di `align`). Lo script si
> è rifiutato invece di cancellare sei varianti sulla mia aritmetica. Una guardia che
> ricalcola ciò che l'autore ha già contato non è ridondanza: è l'unico punto in cui un
> errore di conteggio si ferma prima di diventare una cancellazione.

## Centesimo atto (06/08): il dump che si tronca in silenzio, e la banda chiusa

Giro di manutenzione del cancello, aperto per eseguire la **metà additiva** del ciclo
precedente (le famiglie a cui l'asse `breakpoint` manca). Il primo passo obbligato era
rifare i dump. Non si è arrivati alla metà additiva: rifacendo i dump sono venuti fuori
tre difetti degli strumenti, e uno di essi aveva già prodotto un verdetto sbagliato.

### Zero: la catena di misura non si rialzava da un clone pulito

`playwright-core` non stava in `package.json` — nelle sessioni precedenti era stato
installato a mano. In un container fresco `npm install` non lo porta e i quattro dump del
kit muoiono con `ERR_MODULE_NOT_FOUND` **prima di misurare qualunque cosa**. Aggiunto a
`devDependencies`.

> Uno strumento che non si rialza da un clone pulito non è rieseguibile, ed è la
> rieseguibilità l'unica cosa che questi file vendono. Il cancello esiste per **rigenerare**
> il verdetto, non per rileggerlo: se la rigenerazione dipende da uno stato che nessuno ha
> scritto, il verdetto è di nuovo un rapporto.

### Uno: sette famiglie «non collassate» che erano collassate da giorni

Rifatti i dump, `scatti.mjs` riportava `tab/tab` con quattro varianti di breakpoint,
`Card/bg/stretch` con quattro, `media-wizard` con quattro — cioè **esattamente i conteggi
di prima del collasso dell'atto 99**. La lettura ovvia era che il collasso non fosse mai
atterrato. Interrogato **il file vivo** invece dei dump, le quattordici famiglie hanno dato
tutte il numero atteso dopo il collasso: `tab/tab` 2, `Card/bg/stretch` 2, `media-wizard` 2,
`pill-showcase` 6, i quattro `hero/scheda-prodotto/*` 3. Il collasso era atterrato.

La causa: `dump_geometria.js` sfonda il tetto di **20 kb per risposta** su due page —
Containment (27 famiglie ancorate) e Section (23). Ritentate due volte a testa, troncate
due volte a testa, e i due dump sono rimasti quelli della sessione precedente. Le sette
famiglie che risultavano non collassate stanno **tutte e sette** su quelle due page; le due
che risultavano collassate — `tab/tab` su Navigation, `box-message/default/small` su
Feedback — stanno sulle page il cui dump era fresco. La partizione del difetto coincide al
100% con la partizione dei dump riusciti.

> **Un dump vecchio è JSON valido.** Si apre, si legge, risponde a tutte le domande — con i
> numeri di ieri. Non c'è nessuna forma di errore: è la modalità di guasto più silenziosa
> di tutta la catena, perché l'artefatto rotto è *indistinguibile da quello giusto* finché
> non lo confronti con la sorgente. La contromisura non è ricordarsi di guardare le date:
> è che **lo strumento dichiari quanto avrebbe dovuto scrivere**, e che qualcuno lo
> ricontrolli.

E il corollario di metodo, che mi è costato una diagnosi sbagliata prima di quella giusta:
avevo eseguito il censimento su una cartella **mentre un agente ci stava scrivendo dentro**,
e due letture dello stesso file a pochi minuti di distanza hanno dato due numeri diversi.
Un censimento su uno stato sotto scrittura concorrente non è un censimento. È la stessa
regola del riparentamento che invalida ogni censimento per page, con l'aggravante che qui
non c'è nemmeno un'operazione mia a segnare il confine.

**Rimedio, in codice.** Il taglio della chiamata diventa un **parametro dichiarato** invece
di un gesto: `PARTE = [quale, quante]` in `dump_geometria.js`, taglio interlacciato
(`i % quante === quale-1`, così le famiglie grosse si distribuiscono invece di accumularsi
in mezza page), e `parte`/`parti`/`attesi` scritti **dentro** il risultato. Le parti le
fonde `tools/gate/unisci_geometria.mjs`, che **si rifiuta** se ne manca una, se i
denominatori non coincidono, se lo schema `campi` differisce, se il totale fuso non fa il
numero che le parti stesse dichiarano, o se due parti portano la stessa famiglia.

> Ricucire due mezze risposte a mano era la scorciatoia disponibile, ed è precisamente ciò
> che l'intestazione di `dump_figma.js` vieta da sempre. La differenza fra spezzare e
> ricucire non è la fatica: è che **un taglio dichiarato si può ricontrollare e un
> copia-incolla no**. Un fonditore che accetta un insieme incompleto sarebbe peggio di
> niente — produrrebbe esattamente l'artefatto che ha causato il guasto, un file plausibile
> con dentro meno di quel che dichiara. Le guardie sono state mutation-header mentre le
> scrivevo: parte mancante → errore, totale che non torna → errore, insieme completo →
> fusione.

### Due: la banda chiusa, e una partizione che non è fatta di bande contigue

`scatti.mjs` costruisce la partizione confrontando ogni banda **con la precedente**, e può
quindi produrre solo gruppi **contigui**. La ragione stava scritta in cima al file:
«Bootstrap fa scattare le regole dal breakpoint minore in su, quindi la partizione naturale
si scrive col trattino». Vale per `bootstrap.css`, che usa solo `min-width`. **Non vale per
`core.css`**, che le sue regole responsive le scrive quasi tutte in **bande chiuse**:
`(min-width:768px) and (max-width:991px)`, `(min-width:992px) and (max-width:1199px)`. Una
banda chiusa non cascata — la proprietà torna al valore base appena la banda finisce.

Il caso misurato è il puntino del carosello hero, e sta scritto nel CSS in tre blocchi
separati: `core.css:7356` (768-991) `height: 0.5rem`, `:7394` (992-1199) `0.375rem`, `:7456`
(da 1200) `0.5rem`. **sm e lg dichiarano lo stesso valore e md è l'eccezione in mezzo.** La
partizione vera è `xs | sm+lg | md` — tre classi di valore, di cui una **non contigua** — e
un raggruppamento che guarda solo la banda precedente emette quattro gruppi, cioè una
variante di troppo.

`scatti.mjs` ora riporta entrambe le letture e ha una sezione **PARTIZIONI NON CONTIGUE**.
La contigua resta quella che il confronto con Figma usa, perché è il modello che una
famiglia con `breakpoint=` sa esprimere; le classi di valore dicono quante varianti
servirebbero davvero, e **la differenza fra i due numeri è essa stessa il risultato**.

> L'atto 99 aveva già visto quel 46×6 a md e l'aveva chiamato «non-monotonia … è nel CSS».
> Vederlo e saperlo scrivere sono due cose diverse: finché lo strumento sa esprimere solo
> partizioni contigue, il fatto misurato non ha un posto dove atterrare e torna a
> presentarsi come «i numeri sono sbagliati su entrambe le bande».

Nota di misura, contro-intuitiva: sulle 79 famiglie misurate a tutte e quattro le larghezze
la non-contiguità ne tocca **una sola**. Il fenomeno strutturale è largo — le bande chiuse
sono la forma dominante in `core.css` — ma sull'elemento *ancorato* quasi nessuna famiglia
lo esibisce. Il difetto dello strumento era reale e il suo raggio d'azione è piccolo:
vanno detti tutti e due, perché dire solo il primo è allarmismo e dire solo il secondo è
la ragione per cui non l'avrei corretto.

### Tre: l'ancora prendeva cinque puntini su diciassette, e il `li` invece del `button`

`.atoms/carousel-b-item` era ancorata a `sel=".slick-dots li"`. Senza lo scope
`#content-abstract-hero` quel selettore prende i puntini di **tutti** i caroselli della home
— 17 esemplari a 375, 13 a 768, 10 a 992 — invece dei 5 dell'hero; e senza `button` misura
il `<li>` mentre **tutte** le regole che dimensionano il puntino stanno sul `<button>`. Da
lì numeri che cambiavano fra due esecuzioni e che sembravano il fotogramma di
un'animazione: erano due caroselli diversi, pescati in ordine diverso.

Ancora corretta in `#content-abstract-hero .slick-dots li button`: 5 esemplari a tutte e
quattro le larghezze, stabili su tre esecuzioni. Misura registrata nella descrizione —
xs 16×13,19 (28 se `.slick-active`), sm 46×8, md 46×6, lg 46×8; padding 1/6, raggio 13,2,
bordo 1 `#0047bb` identici alle quattro larghezze.

> L'ancora aveva superato **entrambi** i cancelli dell'atto 82: `--proponi` (rende in
> produzione) e `--discrimina` (prende una cosa sola). `--discrimina` aveva perfino
> annotato «10 resi, 2 firme» e l'aveva letto come *attivo e non-attivo*: erano **due
> caroselli**. Un discriminatore che conta le firme non sa distinguere «due stati dello
> stesso componente» da «due componenti diversi che condividono una classe», e il numero
> che produce è plausibile in entrambi i casi.

E la dipendenza d'ordine che ne discende, che non era scritta da nessuna parte: l'ancora
vive nella **descrizione Figma**, ma `misura_kit.mjs` la legge dai dump `figma-*.json`.
Cambiare una descrizione e rimisurare **non fa niente** finché non si rifà il dump di
quella page. Corretta l'ancora, rimisurato il kit, ottenuti gli stessi numeri di prima — e
per un momento è sembrato che la correzione non fosse atterrata. La catena è
`descrizione → figma-<page>.json → misura_kit → scatti`, e va percorsa tutta.

### Quattro: la fluidità è un'euristica su quattro campioni

Rifatti i dump e riletta la lista, `progress-bar/item` ha dato **due verdetti opposti in
un giorno**, con lo stesso kit e la stessa ancora. La firma CSS è identica alle quattro
larghezze — padding `0/10/0/10`, raggio 24, bordo 0, sfondo `#0047BB`, tipografia — e
l'impaginazione dei discendenti è ferma. Si muove **solo la larghezza**, che su una barra
di avanzamento la scrive il JS in percentuale:

    esecuzione 1:  20 · 20,75 · 27,61 · 28,33   → quattro distinte → «fluida» → nessuno scatto
    esecuzione 2:  20 · 20    · 23,08 · 22,72   → xs e sm uguali PER CASO → scatola nella
                                                  firma → «il kit cambia (xs-sm | md | lg)»

Il test di fluidità — *quattro larghezze diverse ⇒ elemento fluido ⇒ la scatola non entra
nella firma* — è una regola su **quattro campioni**, e due campioni possono coincidere per
ragioni che non hanno niente a che vedere col breakpoint.

> **Un'euristica su quattro punti non è una misura, ed è instabile esattamente dove il
> valore non lo decide il CSS.** L'atto 99 aveva scelto questa regola sapendola
> approssimativa e argomentando che sbaglia «dal lato recuperabile» — tenendo una variante
> invece di cancellarla. È vero, e non basta: qui il lato recuperabile produce comunque una
> voce di backlog che chiede di **costruire** quattro varianti dove il CSS non ne chiede
> nessuna, e costruire è più caro che non cancellare.

Non si corregge dentro una sola esecuzione: **una scatola che cambia fra due esecuzioni non
è una proprietà del breakpoint**, e per saperlo servono due misure. Finché il protocollo a
due misure non c'è, `scatti.mjs` **dichiara il sospetto** invece di emettere un verdetto
pulito — e lo dichiara solo quando *né* le proprietà CSS *né* il riflusso discriminano,
perché marcare anche i casi con prova indipendente metterebbe in dubbio famiglie come
`Tile/Default`, che rifluisce per davvero. Sulla lista attuale: **2 sospetti su 20**.

### Il conto finale del giro

Rapporti rigenerati su dump completamente freschi (`scratchpad/gate/{scatti,riflusso}.txt`):

| | prima (dump vecchi) | dopo |
|---|---|---|
| MANCA | 14 | **20** |
| DI TROPPO | 4 | **2** |
| DIVERSO | 14 | **5** |

**DI TROPPO e DIVERSO crollano perché erano in gran parte l'artefatto dei due dump
troncati**: sparite `tab/tab` e `list/file/item` dai «di troppo», sparite le sette famiglie
di Containment e Section dai «diversi». **MANCA cresce** per la ragione opposta e sana: i
dump freschi portano 17 famiglie in più misurabili (66 → 83 nel dump del kit), perché nel
frattempo erano state scritte le ancore.

La metà additiva resta **aperta e ora leggibile**: 20 famiglie, di cui 18 con una prova che
non è la scatola e 2 da confermare. Tre già istruite e pronte da costruire, tutte a due sole
varianti `xs | sm-md-lg`: `Table/Default` (bordo 0 a xs, 1px `#C6C6C9` da sm),
`.atom/divider/separator` (a xs padding `0/12/8/12`, raggio 8, bordo solo sotto 8px; da sm
padding 0 e bordo 1 su quattro lati), `.atom/level-range/value` (padding `0/3` → `0/8`).

> ⚠ `Table/Default` ha una verifica ancora da fare prima di costruirla: `.table-bordered`
> dichiara `border: 1px solid #c6c6c9` **senza media query**, quindi il bordo 0 misurato a
> xs non ha ancora una regola che lo spieghi. Le due ipotesi sono che a 375 la sonda peschi
> una tabella diversa (è la stessa classe e lo stesso tag, ma `misura_kit` prende la
> **prima resa**, ed è esattamente così che è nato il difetto di `.atoms/carousel-b-item`)
> oppure che il bordo lo spenga una regola su un antenato. Va risolta con
> `CSS.getMatchedStylesForNode` prima di trasformare la misura in una variante.

## Centunesimo atto (06/08): il fan-in, e la classe che un conteggio ingenuo avrebbe cancellato

Direttiva dell'utente: *«nella razionalizzazione di ciò che è atom o building block, bisogna
vedere se quel componente viene consumato solo una volta o più volte, o più volte in uno
slot.»* È la metà del criterio di tier su cui questo file non era mai stato misurato: la
regola scritta definisce il livello per ciò che un componente **consuma** (verso il basso),
e non dice niente su se l'estrazione si sia ripagata. Quella domanda si misura col fan-in.

**Censimento** (`tools/gate/unisci_fanin.mjs`, rapporto in `scratchpad/gate/fanin.txt`):
167 componenti locali non-varianti, 1358 istanze top-level, 11 page — `.backup` esclusa.
47 main **remoti** (icone e illustrazioni della library esterna) contati a parte, come vuole
la congiunzione `parent === null && remote === false && removed === false`.

| classe | quanti |
|---|---|
| fan-in 0 — nessun consumatore, né componente né page | 91 |
| **fan-in 1 ma RIPETUTO** — un genitore, N istanze dentro | **47** |
| fan-in alto — 2+ genitori distinti | 23 |
| 0 archi ma con istanze sciolte su page | 3 |
| **fan-in 1 con UNA sola istanza** — i candidati veri | **3** |

### Il terzo caso è quindici volte il primo

La classe che l'utente ha nominato per ultima — *più volte dentro uno slot* — è **47 su 167,
il 28% del file**, contro **3** candidati veri. Chi avesse applicato la regola ingenua «un
solo consumatore ⇒ è un dettaglio implementativo, va inlineato» avrebbe proposto una
cinquantina di ritiri e avrebbe sbagliato **quarantasette volte su cinquanta**.

> **La ripetizione dentro un genitore inverte l'argomento del conteggio.** Un figlio che
> compare N volte dentro un solo genitore ha la pretesa **più forte** di essere un
> componente, non la più debole: il genitore non può enumerare le ripetizioni come varianti,
> perché il numero è **dato**, non struttura. Non esiste modo di modellare «una lista di n
> voci» senza che la voce sia un componente. E un fan-in misurato come «quanti genitori
> distinti» risponde **1** proprio lì.
>
> È la lezione delle «191 istanze che erano del figlio» e dei «64 binding che non erano 64
> istanze», in un posto nuovo: il numero dipende da **quale popolazione** hai contato, e qui
> le popolazioni sono tre — istanze totali, genitori distinti, ripetizione dentro un
> genitore — che per il caso interessante divergono al massimo.

### I tre candidati, e il test a tre gambe

Il conteggio da solo sbaglia anche sulla lista corta. Il test è **«un consumatore **e**
nessun asse **e** nessuna ancora»**, e due dei tre non lo passano:

- `.building-blocks/level-range` — **ha l'ancora** (`.level-range.list-inline`,
  `gamma.shtml`) e una property `numbers`. Modella un pezzo vero di kit: non si ritira, e
  anzi sta sulla lista MANCA, cioè va costruito **in su**.
- `progress-bar` — **ha l'ancora** (`.progress-multiple`) **e porta l'asse**
  (`layout = single | overlap | overlap-extra`, più una property `Segments`). Fan-in 1 è qui
  la forma *giusta*: è la regola «N gusci di genitore che differiscono solo per lo stato di
  un figlio ⇒ l'asse va sul figlio, e il genitore resta uno».
- `OTP-item` — nessuna ancora, nessuna variante, nessuna property, una istanza sola dentro
  `codice_OTP`. **L'unico candidato vero di tutto il file.**

Ipotesi che ho fatto e che la misura ha smentito: che le altre caselle OTP fossero **copie
staccate** (il difetto «tutto ciò che ha un componente dev'essere un'istanza»). Non lo sono
— `codice_OTP` contiene una sola istanza, chiamata «OTP Image», 142×34: un grafico one-off.
Il verdetto resta quello misurato, e va detto che la spiegazione più interessante era falsa.

**Il risultato che conta è quindi negativo, ed è una buona notizia**: su 167 componenti,
**uno** è scomposto di troppo. Il file non è sovra-frammentato. E la scala esiste davvero —
23 componenti con 2+ genitori, in testa `button-group/default` (22 genitori, 90 istanze) e
`button/default/on-light` (18, 83): se niente avesse fan-in alto, gli atomi non sarebbero
consumati e la scala vivrebbe solo sulla carta.

I **91 a fan-in 0** non sono una lista di cancellazioni — è l'atto 26 di nuovo: dentro ci
sono `Modal`, `Footer`, `Card/bg/default`, tutti gli `abstract/*`, cioè main che stanno
sulla page come vetrina di sé stessi. Un componente di libreria è fatto per avere zero
istanze; il criterio resta l'ancora.

> ⚠ **Limite dichiarato, e va letto prima dei numeri**: il fan-in misurato *dentro* la
> libreria è un **limite inferiore** per tutto ciò che è pubblico, perché i consumatori veri
> stanno nel prodotto. Su una famiglia interna (`.atom/*`, `.building-blocks/*`) dice molto;
> su una pubblica quasi niente.

### Il sottoprodotto utile: la lista MANCA riordinata per raggio d'azione

Incrociando il fan-in con le 20 famiglie a cui manca l'asse breakpoint, il ciclo additivo si
ordina da solo per quanto costa sbagliare:

| famiglia | genitori | istanze |
|---|---|---|
| `button-group/default` | **22** | 90 |
| `breadcrumbs` | **10** | 27 |
| `.building-blocks/advantage-detail-spec/boxed` | 2 | 21 |
| `Table/Default` | 2 | 6 |
| `progress-bar/item` · `.atoms/carousel-arrows` · `.atom/level-range/value` · `.building-blocks/tile/content` | 1 | 4-6 |
| le altre 12 | 0 | 0 |

`button-group/default` è la costruzione a leva più alta dell'intero ciclo additivo — e per la
stessa ragione quella in cui un errore si propaga più lontano. `breadcrumbs` è seconda, il
che alza la posta sulla domanda `md | lg` lasciata aperta nell'atto 100.

### Due difetti di misura, entrambi della stessa famiglia

L'agente che ha eseguito il censimento ha **trascritto a mano** dei dump e ha perso un record
su Action (104 invece di 105), poi in un secondo tentativo ne ha avuto uno di troppo (106).
Se n'è accorto perché ha aggiunto al fonditore la guardia giusta: ogni dump per-page dichiara
`totaleIstanzeTop`, **calcolato dal vivo dentro lo script Figma** e quindi indipendente da
qualunque trascrizione, e il fonditore rifiuta di produrre il rapporto se il conto non torna.
Ha bloccato anche un duplicato in una terza parte. È la stessa forma della guardia dell'atto
100, arrivata per la stessa strada.

E io ho sbagliato **tre volte di seguito** a leggere il rapporto prodotto: un `grep` che
prendeva solo la sezione a fan-in alto, poi uno che voleva due spazi d'indentazione (la
sezione in testa non ne ha), poi uno che voleva la riga finita dopo la parentesi quadra (tre
voci hanno del testo dopo). Le prime due volte il risultato era **pulito e plausibile** — una
tabella ordinata con dei trattini — e i trattini li avrei letti come «nessun consumatore».

> **Un censimento su un rapporto testuale è un parser, e un parser che scarta righe in
> silenzio riporta un numero pulito, plausibile e più piccolo.** L'unica cosa che l'ha
> fermato è stato far dichiarare al parser quante voci si aspettava — 167 — e farlo uscire
> con errore quando non tornavano. La lezione non è «scrivi regex migliori»: è che un
> rapporto pensato per gli occhi non è un'interfaccia, e il prossimo passo di questo
> strumento è emettere anche il JSON accanto al testo.

## Centoduesimo atto (06/08): la lista MANCA non chiede varianti, e due voci su due non erano quello che dicevano

Primo giro del **ciclo additivo**, preso nell'ordine per raggio d'azione dell'atto 101 ma
partendo dai due piccoli — dove un errore costa 0-1 consumatori invece di 22. Nessuna delle
due voci era quello che l'elenco diceva.

### `.atom/divider/separator`: nessun asse, l'ancora era sbagliata

Misurava 375×362 a xs e 720×248 da sm — e un separatore alto 362 è il profilo di un'ancora
che prende il contenitore. Infatti: `sel=".separator"` su `form-01.shtml` prende un **DIV**
con classi `main-pills main-pills-xs-basic separator`, cioè il pannello di pillole che *porta*
quella classe. Il divisore vero è `fieldset.separator, hr.separator` (`core.css:4797-4807`).

> **La prova era già scritta dentro la verifica dell'ancora.** La nota lasciata dal
> discriminatore diceva «1 resi, 1 firme, **tag div**», e la descrizione della famiglia,
> due righe sopra, dichiara che l'atomo istanzia `<hr class="separator">`. Un `div` contro
> un `hr`: il disallineamento stava nel file da giorni, in due righe adiacenti, e nessuno
> aveva confrontato la nota con la frase. Una verifica che registra un dato senza
> confrontarlo con ciò che il componente dichiara non è una verifica.

Ancora corretta in `hr.separator` (`bacheca-messaggio.shtml`). Misurato alle quattro
larghezze: **h 16, padding `0/0/8/0`, margin `0/0/24/0` identici**; cambia solo la
larghezza, fluida. La regola CSS non sta in **nessuna** media query. **La voce «manca l'asse
breakpoint» era interamente artefatto dell'ancora sbagliata**: −1 dalla lista.

### `.atom/level-range/value`: l'asse c'è, ma non è una variante

Misura completa, 7 esemplari + lo stato active, confermata sulle dichiarazioni
(`core.css:13464` e `:13468`, dentro `@media (max-width:767px)`):

| | xs | sm-md-lg |
|---|---|---|
| default | `0/3/0/3` | `0/8/0/8` |
| active | `0/5/0/5` | `0/8/0/8` |

La differenza fra le bande è **solo un valore**. La gerarchia dice *modo prima di slot prima
di variante*, quindi la forma giusta sono **variabili per modo**, non un asse variante — che
avrebbe raddoppiato le varianti per dire «3 invece di 8».

> **La lista MANCA dice «il kit cambia», non «serve una variante».** Lo strumento misura
> dove il kit scatta; il *meccanismo* con cui la libreria risponde è una decisione separata,
> e per un valore puro la risposta giusta quasi sempre non è una variante. Chiamare
> «metà additiva — famiglie a cui l'asse MANCA» quel lavoro ha portato dentro il nome
> l'assunzione che si costruiscano assi: venti voci × quattro bande sarebbe esattamente la
> moltiplicazione che la direttiva vieta. Il ciclo va riletto famiglia per famiglia
> chiedendo *quale carrier*, non *quante varianti*.

Creati in `Responsive` (4 modi), sul modello di `component/header/logo/width`:
`component/level-range/value/padding-x` (3·8·8·8) e `…/padding-x-active` (5·8·8·8), scope
`GAP`, legati a `paddingLeft`/`paddingRight` delle due varianti. Verificato in chiamata
separata: legami risolti per nome, valori per modo corretti.

**E un difetto di valore trovato dal confronto fra fratelli, non dal kit**: `state=default`
aveva padding **0** dove `state=active` aveva **8**. Due varianti dello stesso set che si
contraddicono — ed è il segnale più forte, perché per vederlo non serve nessun riferimento
esterno. Il kit ne dà 8 a entrambe da sm. Ora entrambe portano il token giusto.

### Il caso «ripetuto dentro uno slot», visto da vicino

Controllando se il genitore portasse un `itemSpacing` che avrebbe contato lo spazio due
volte, è saltato fuori che `.building-blocks/level-range` contiene uno **SLOT `numbers`** con
**cinque istanze** dell'atomo (1 active + 4 default). È esattamente la terza classe
dell'atto 101, in carne e ossa: fan-in **1 genitore, 5 istanze**, cioè la forma che un
conteggio di genitori distinti riporta come «consumato una volta sola».

⚠ E una lettura mia sbagliata da non ripetere: al primo colpo avevo contato le istanze
figlie con `v.children.filter(type === 'INSTANCE')` e avevo ottenuto **zero**, concludendo
che il building block non usasse l'atomo. Le istanze stanno **dentro lo slot**, cioè un
livello più giù: l'unico figlio diretto è il SLOT. *Contare i figli diretti di un
contenitore che ha uno slot conta lo slot, non il contenuto* — e lo zero che ne esce
somiglia in tutto a un difetto di composizione.

### Aperto, e dichiarato invece che indovinato

- Il contenitore `numbers` ha `itemSpacing: 4`. Combacia col motivo già documentato in
  questo file — 4px è la larghezza dello spazio a Inter 16, cioè lo spazio bianco fra
  `inline-block` del markup — ma **non l'ho ri-misurato ora**: va confermato misurando il
  divario fra due `.level-value` adiacenti nel DOM prima di dichiararlo corretto.
- Il contenuto dell'atomo è largo **24** dove la cifra del kit ne fa 7-11: la larghezza del
  segnaposto, non il padding. Separata dal lavoro di questo atto.
- `state=active` è `FIXED` a 40 mentre `state=default` è `HUG`: un'altra incoerenza fra
  fratelli, con il kit che li fa entrambi guidati dal contenuto (20,66 e 13,44 a xs).

## Centotreesimo atto (06/08): il test MANCA non vede la responsività fatta bene

Preso `button-group/default`, la voce in cima alla lista per raggio d'azione (22 genitori,
90 istanze). **Non le manca niente.**

Il set ha due varianti su un asse `responsive = false | true`, e la sua descrizione dice come
risponde al breakpoint: con `Responsive:component/button/group/responsive-size`, una **STRING
per modo legata alla property `Size`** delle istanze di bottone (xs sotto i 992, come
`.btn-responsive`). È esattamente il meccanismo che l'atto 102 ha appena scelto per
`.atom/level-range/value`, cioè quello **corretto** — modo prima di variante.

Il test di `scatti.mjs` cerca fra i nomi delle varianti una `breakpoint=…`. Non la trova, e
conclude «la famiglia non ha un asse breakpoint».

> **Il test MANCA misura la presenza di un asse variante, non la responsività.** Una
> famiglia che risponde al breakpoint nel modo giusto — variabili per modo, STRING legate
> alle property — è indistinguibile, per quel test, da una che non risponde affatto. E il
> rimedio che l'etichetta suggerisce (aggiungere l'asse) la **peggiorerebbe**: sostituirebbe
> un meccanismo che si risolve da solo con varianti da tenere allineate a mano, su una
> famiglia con 90 istanze.
>
> È la stessa forma dei difetti degli atti 100-102, al livello del *test* invece che
> dell'ancora o del dato: la domanda posta non è la domanda che interessa. «Ha un asse
> breakpoint?» è una proprietà della forma; «risponde al breakpoint?» è la proprietà che
> conta, e le due divergono proprio sulle famiglie fatte bene.

### E il kit, per la cronaca, non chiede comunque un asse breakpoint qui

L'ancora `sel=".btn-container"` rende **37 esemplari** sulla pagina, e `misura_kit` prende il
primo — che porta `mt-md-3`, una utility Bootstrap. Il «cambio» misurato (margine
`0/0/8/0` → `0/0/0/0` → `16/0/0/0`) è in parte quella utility, non il componente. La sola
regola responsive su `.btn-container` stesso è `margin-bottom: 8px` dentro
`@media (max-width:767px)` — e un **margine sta fuori dal border box**, quindi in Figma
appartiene al contenitore che impila, non al componente.

Tutto il resto della responsività sta su **classi modificatrici**, e il kit ne ha la matrice
completa: `left|right|center|flow` senza banda più `{xs,sm,md,lg}-{left,right,center,flow}`.
Uso in produzione: `left` 140, `center` 74, `xs-center` 29, `right` 10, `sm-right`/`md-right`/
`lg-right` 9 ciascuno (gli **stessi** 9 elementi che dicono «a destra da sm in su» con tre
classi — la non-mobile-first di nuovo), `flow` 7, `xs-left` 6.

Quindi l'allineamento è un **asse vero** (cambia il layout: float e text-align), e la sua
variazione per banda è di nuovo una **STRING per modo legata alla property**, non un asse
breakpoint. Il lavoro qui non è «aggiungere l'asse breakpoint» ma «aggiungere l'asse
allineamento» — che è un'altra voce, e non stava nella lista.

## Centoquattresimo atto (06/08): le spaziature fra testi, e perché non vanno tradotte ma misurate

Domanda dell'utente: *il kit spazia i testi con padding e margini, diversi per genitore, a cui
si somma l'interlinea; Figma ha solo gap e padding, più il paragraph spacing. Serve un modo
pulito.* È un problema vero e sono **tre** meccanismi distinti che vengono continuamente
confusi:

| | CSS | Figma |
|---|---|---|
| fra due blocchi fratelli | `margin` (che **collassa**) | `itemSpacing` del genitore |
| fra paragrafi dentro un blocco | `margin` fra `<p>` | `paragraphSpacing` di **un** nodo TEXT |
| fra le righe di un paragrafo | `line-height` | `lineHeight` dello stile |

### Il terzo non è un problema, ed è utile saperlo per non andarlo a cercare

In CSS il `line-height` sta **dentro** la line box — mezza interlinea sopra e mezza sotto — e
in Figma il `lineHeight` sta dentro la scatola del TEXT allo stesso modo. Quindi **a
`lineHeight` uguale il divario fra due scatole È il margine**, e non c'è niente da compensare.
Censito: **58 stili di testo, zero con `lineHeight` AUTO o PERCENT**, tutti in PIXELS, 55 su 58
legati a variabile. Il lato che sembrava il più difficile è già a posto.

> La conseguenza operativa è una sola riga di sorveglianza: se comparisse uno stile con
> `lineHeight: AUTO`, quella famiglia renderebbe divari sbagliati **con l'itemSpacing giusto**,
> perché l'interlinea verrebbe dalle metriche del font invece che dal token. È il primo posto
> dove guardare quando un gap corretto «sembra» sbagliato.

### Il primo non si traduce: si misura

«`margin-bottom: 16` ⇒ `gap: 16`» sbaglia per tre ragioni indipendenti, tutte silenziose:

1. **I margini collassano.** Fra `h2{margin-bottom:16}` e `p{margin-top:8}` il browser rende
   **16**, non 24.
2. **Il margine dipende dall'antenato.** `core.css` ha **389** regole con margini verticali, e
   le stesse etichette compaiono qualificate per contesto: `#content-abstract h1`,
   `.main-pills .h2`, `.main-pills.main-pills-lead p`, `.content-cart h1`. Non esiste «il
   margine dell'h2»: esiste il margine dell'h2 *lì*.
3. **Il primo e l'ultimo non contano**: i kit azzerano `:first-child{margin-top}` e
   `:last-child{margin-bottom}`, quindi la dichiarazione è giusta in mezzo e falsa agli estremi.

La contromisura è quella di tutto il cancello: **non si legge il CSS, si misura il DOM**. La
distanza resa fra il bordo inferiore del border box di A e quello superiore di B è già
collassata, già contestuale, già corretta agli estremi — ed è **esattamente** l'`itemSpacing`.
Il browser ha già fatto il calcolo difficile; il lavoro è leggerne il risultato invece di
rifarlo. Strumento: `tools/gate/spaziature.mjs`.

### La misura, e perché rende il problema piccolo

973 coppie di fratelli adiacenti, 5 pagine di produzione × 4 larghezze:

- **12 valori distinti**, e sei di essi — `0 · 4 · 8 · 16 · 24 · 32` — coprono **941/973, il
  97%**. Le spaziature del kit **cadono già sulla scala 8** del file: non serve una scala
  nuova, serve legare `itemSpacing` ai token che esistono. Gli scarti (6×16, 3×8, 2×4, più
  52/57/76 su `a → strong`) sono pochi e vanno guardati uno per uno.
- **209 coppie su 973 (21%)** rendono un divario **diverso** dalla somma delle due
  dichiarazioni. Una volta su cinque, leggere il CSS e sommare dà il numero sbagliato — ed è
  la misura di quanto sarebbe costato il metodo ingenuo.
- **8 coppie di ruoli su 36** rendono più di un divario secondo il contesto (`p → ul` fa 8 o
  16; `h2.title-large → div` fa 24 o 32). L'osservazione dell'utente è confermata, **ed è una
  minoranza**: 28 ruoli su 36 hanno un valore solo, indipendente dal contenitore.

### La regola che ne esce

1. **Il carrier è sempre il contenitore, mai l'atomo di testo.** Un atomo di testo porta zero
   spaziatura verticale propria; il numero vive nell'`itemSpacing` del frame che impila. Così
   «il margine cambia col genitore» smette di essere un problema: contesti diversi sono
   contenitori diversi, e l'atomo resta uno.
2. **Il numero si prende dal divario reso, mai dalla dichiarazione.**
3. **Dove un ruolo rende un valore solo (28 su 36) si lega al token semantico della scala 8.**
   Dove ne rende più d'uno, il contenitore prende un token di tier component per quel contesto —
   e sono otto casi, non una famiglia intera.
4. **`paragraphSpacing` solo dove il codice emette UN elemento contenente più `<p>`**; se sono
   fratelli separatamente indirizzabili, sono nodi separati con gap. Il test è strutturale, non
   estetico. Oggi lo usano **2 stili su 58**: da verificare se è giusto o se è sotto-usato.

⚠ **Limite dichiarato**: la sonda scarta i figli in `float`, `position:absolute/fixed` e le
coppie non impilate, ma **non** distingue gli elementi inline — le tre righe `a → strong`
(52 · 57 · 76) sono quasi certamente divari fra inline, dove la distanza verticale non
significa niente. Vanno escluse prima di trattarle come dato, non spiegate.

## Centocinquesimo (06/08): breadcrumbs — l'asse c'era già e non faceva niente

Primo giro del **modo nuovo** (guardare, non strumentare), su richiesta dell'utente: *«sono
giorni che facciamo censimenti, sonde, tool, e forse avremmo risolto se avessi analizzato di
persona pezzo per pezzo.»* Il conto della giornata gli dà ragione — 2 260 righe di
documentazione, 3 507 di strumenti, 28 021 di dump, **un** componente migliorato — e il
segnale più preciso è che quattro degli ultimi cinque atti parlavano dell'**apparato**, non
della libreria.

**La concessione che pesa di più**: a mano sarebbe stato più veloce proprio dove ero più
soddisfatto. L'ancora di `.atom/divider/separator` puntava a un pannello di pillole; chi mette
il componente accanto alla pagina resa lo vede in tre secondi. La pipeline ci è arrivata con
una sonda, una lettura del CSS, una tabulazione di 39 usi e una seconda sonda.

Guardato `breadcrumbs`, due esiti in cinque minuti:

- **falso allarme**: il componente rende `Home privati / Livello → Foglia`, due separatori
  diversi — slash fra i primi, freccia prima dell'ultimo. Sembrava un difetto. Il kit rende
  **lo stesso schema**: è il disegno, e il componente è fedele.
- **difetto vero, e non era quello in elenco**: il set `.atom/breadcrumbs-item` ha **già**
  l'asse `trim` (`current` × `first` × `trim`, 8 varianti) e la descrizione dice «trim modella
  data-trim sugli intermedi». Solo che le varianti `trim=true` erano **identiche** alle
  `trim=false` — `maxLines: null`, `textTruncation: DISABLED`, stessa larghezza. **L'asse
  esisteva e non portava differenza.**

> Un asse che non discrimina è peggio di un asse mancante: la lista MANCA non lo vede (l'asse
> c'è), il censimento delle varianti non lo vede (i conteggi tornano), e chi compone crede di
> aver detto qualcosa. Si vede solo **guardando due varianti affiancate**, che è precisamente
> ciò che non stavo facendo.

Il kit tronca l'etichetta intermedia a `max-width:60px` **solo a md** (`core.css:14224`, dentro
`(min-width:992px) and (max-width:1199px)`: banda chiusa, a lg il clamp sparisce). Verificato a
occhio sui due render: a 992 `Home privati / Mutui / Mutuo … → Glossario`, a 1200 `… / Mutuo
BancoPosta → …`.

Fatto: variabile `component/breadcrumb/item/max-width` (9999 · 9999 · **60** · 9999) e un frame
`label-clamp` che la porta sulle 4 varianti `trim=true`. Il frame serve perché **`maxWidth` si
scrive su un TEXT ma non si LEGA** (`setBoundVariable` lancia «invalid field for text node»);
su un FRAME si lega. Larghezze delle varianti invariate — 35 · 51 · 35 · 58, identiche alle
`trim=false`: zero cambiamento per i consumatori esistenti.

**Chiuso.** `maxLines = 1` e `textTruncation = 'ENDING'` erano stati scritti la prima volta
**prima** del cambio di sizing, nella stessa call, e la verifica successiva li ha trovati
azzerati (`DISABLED`/`null`) — l'ennesimo «riesce e mente», con l'aggravante che il colpevole
non è una call diversa ma **l'ordine dentro la stessa**: assegnare `textAutoResize` e
`layoutSizingHorizontal` dopo azzera il troncamento impostato prima. Riscritti a layout
assestato e riletti in chiamata pulita: tutte e 4 le varianti `trim=true` danno `ENDING`,
`maxLines 1`, label in `FILL` dentro `label-clamp` col `maxWidth` legato.

Prova costruita ai tre modi con l'etichetta lunga «Mutuo BancoPosta», misurata **e guardata**:

| banda | maxWidth risolto | larghezza etichetta | resa |
|---|---|---|---|
| sm | 9999 | 128 | `/ Mutuo BancoPosta` |
| **md** | **60** | **60** (resa 53,94) | **`/ Mutuo…`** |
| lg | 9999 | 128 | `/ Mutuo BancoPosta` |

Combacia col kit (a 992 `Mutuo …`, a 1200 `Mutuo BancoPosta`) e riproduce la **banda non
contigua**: sm e lg d'accordo, md l'eccezione in mezzo. Anteprima cancellata dopo la prova —
era una dimostrazione, non un deliverable — e cancello d'ordine rifatto: zero residui, niente
sciolto sulla page, 7 sezioni a `y=0`. Le 8 varianti restano di larghezza identica a coppie
(35·35, 51·51, 35·35, 58·58): al modo di default la modifica è **inerte**, quindi nessuno dei
27 consumatori si muove di un pixel.

⚠ Residuo minimo, dichiarato e non inseguito: il kit tronca in `Mutuo …` e Figma in `Mutuo…`
— l'ellissi cade un carattere più in là. È dove il browser e Figma spezzano la stringa a
parità di clamp, non un valore sbagliato.

## Centoseiesimo (06/08): `Table/Default` — l'asse non serve, e lo dice la sua stessa descrizione

Secondo giro «guardando». La voce diceva: *il kit cambia (`xs | sm-md-lg`) e la famiglia non
ha un asse breakpoint* — bordo 0 a xs, 1px `#C6C6C9` da sm.

**Il bordo a xs sparisce davvero**, e su entrambi gli esemplari della pagina (non stavo
pescando una tabella diversa). Ma la regola non era dove l'avevo cercata: non sta in
`core.css` e non è `.table-bordered`, che è dichiarata **senza media query**. È di Bootstrap:

    .table-responsive > .table-bordered   @media screen and (max-width: 767px) { border: 0 }

L'avevo mancata tre volte a grep — file sbagliato, `screen and` davanti, selettori raggruppati
su più righe. `CSS.getMatchedStylesForNode` l'ha data in un colpo, in ordine di cascata.

> **Quando la cascata non torna, chiedila al motore invece di dedurla.** Tre grep sempre più
> elaborati hanno prodotto tre risposte pulite e sbagliate («nessuna regola responsive»); una
> chiamata CDP ha prodotto quella giusta. Il costo dei grep era già superiore a quello della
> sonda, e ogni grep fallito rendeva più credibile la conclusione sbagliata.

**E il difetto che sembrava esserci non c'è.** La radice di tutte e 4 le varianti ha
`strokeWeight: 1` con **`nStrokes: 0`** — peso senza vernice, che non disegna niente: è la
trappola già scritta nella skill, e per un momento è sembrata la spiegazione. Non lo è: il
perimetro lo disegnano le **celle**, esattamente come il `border-collapse` del CSS. Guardato
lo screenshot della variante `style=bordered`: perimetro, separatori di colonna e di riga,
header grigio — combacia col kit a 768. E l'asse `style` discrimina davvero, per contenuto
dello slot (`.building-blocks/table/row-bordered` contro `.../row`), non per stroke sulla
radice.

**Verdetto: nessun asse breakpoint.** La differenza a xs è condizionata a `.table-responsive`
— nel markup **tutte** le tabelle bordate stanno nello scroller, zero controesempi — e la
descrizione del componente dichiara già che *«responsive overflow and Figure are separate
compositions»*. Lo stato xs appartiene a quella composizione, non a `Table/Default`.

Ne esce però una cosa da verificare **là**: a xs il wrapper mostra un indicatore di
scorrimento arancione, `border-right: 2px solid #E47701` da
`.table-responsive.table-overflow-end` — classe che il **JS aggiunge** quando la tabella
straborda (`poste-it.js:613-628`). Si vede nello screenshot a 375. Da controllare se
`.building-blocks/table/responsive-viewport` lo modella.

## Centosettesimo (06/08): `advantage-detail-spec/boxed`, e la descrizione che si ri-codifica a ogni scrittura

Terza famiglia «guardando». **Scatto reale, e per la terza volta l'ancora era sporca.**

L'ancora era `sel=".advantage-detail-spec.mb-3.mb-sm-2"`, cioè con dentro due **utility di
margine Bootstrap** — e `mb-3`/`mb-sm-2` cambiano col breakpoint (16 → 8). Il margine
dell'istanza *su quella pagina* finiva così nella firma del componente come se fosse suo. È
la stessa firma di `button-group/default` (`mt-md-3`): il generatore di ancore prende il
selettore dal template Code Connect, e i template portano le utility.

Tolte quelle, la misura è pulita e lo scatto resta: su 9 esemplari il **padding verticale**
fa **4 a xs e 16 da sm**; l'orizzontale resta 4 ovunque; raggio 8, bordo, tipografia e altezza
non cambiano. Confermato sulle dichiarazioni: base `padding: 1rem 0.25rem`
(`core.css:11629-11645`), e `@media (max-width:767px){ .advantage-detail-spec-boxed{ padding:
0.25rem } }` (`:13118`).

È un **valore**, quindi `component/advantage-detail-spec/boxed/padding-y` (4 · 16 · 16 · 16)
legato a `paddingTop`/`paddingBottom` — e **solo su `type=stroke`**, che è l'unica delle 5
varianti a corrispondere all'elemento ancorato: la descrizione avverte già che le altre quattro
(`fill 1`, `fill 2`, `myposte-bacheca-lg/sm`) non hanno una classe nel DLS. Ancora corretta in
`.advantage-detail-spec-boxed`, che è anche più preciso di `.advantage-detail-spec` (quello
prende pure il gemello `/riga`).

### La trappola nuova, e me la sono fatta da solo

Scritta la descrizione concatenando quella **grezza** letta da Figma, l'ancora si è rotta a
metà: `sel` si estraeva e `pagina` no. Causa: **Figma memorizza le descrizioni con le entità
HTML, e una lettura-modifica-scrittura ne aggiunge uno strato ogni volta.** Il `&quot;` che
c'era diventa `&amp;quot;`; il decodificatore ne scioglie **uno solo** per passata (perché
`&amp;` va sciolto per ultimo, e sciogliendolo ricrea l'entità sotto).

> **Il difetto non annuncia sé stesso, e si rompe a metà.** Il `sel` che avevo appena scritto
> in chiaro veniva codificato una volta ed era leggibile; il `pagina` che veniva dal testo
> vecchio ne aveva due ed era muto. Un'ancora mezza viva è peggio di una morta: `--verifica`
> la conta come presente.

E la profondità non era due ma **tre**: la descrizione era già doppiamente codificata *prima*
che la toccassi — le sessioni precedenti hanno fatto lo stesso read-modify-write. Quindi il
problema è latente su qualunque descrizione già riscritta almeno una volta in questo file.

**La regola, che vale per ogni scrittura futura**: *decodificare fino al punto fisso prima di
modificare, e riscrivere sempre in chiaro.* Una passata sola non basta e non c'è modo di
saperlo guardando il testo — si itera finché non cambia più, con un tetto, e si controlla che
converga. Verificate le tre descrizioni toccate oggi: ora tutte a **codifica singola**.

Riparato anche un residuo dello stesso guasto: `.atom/divider/separator` aveva **due
`pagina=`** sulla stessa riga `@ancora`, perché la rimozione della vecchia non aveva agganciato
(era codificata quando ci ho provato). Il parser prende la prima, quindi funzionava — ma
funzionava per fortuna.

## Centottesimo (06/08): `.atoms/carousel-arrows` — quarta ancora sbagliata, e stavolta non la sostituisco

Quarta famiglia «guardando», e il verdetto cade come le altre due: **nessun asse breakpoint.**

L'ancora era `sel=".carousel-control-wrap"` — il contenitore dei controlli del carosello
**Bootstrap**, che dentro ha `a.btn.btn-xs.btn-cta.btn-primary` con `data-slide="prev"`. Ma la
descrizione del componente dice esplicitamente che documenta le frecce di **slick**
(`.slick-prev` / `.slick-next`, generate a runtime dentro `.campaign-arrows`): due meccanismi
diversi del kit, e l'ancora puntava all'altro.

Il wrapper è largo **esattamente quanto il viewport** a ogni banda — 375 · 768 · 992 · 1200,
altezza 30 costante, tutto il resto a zero. Da lì veniva «il kit cambia (`xs | sm | md-lg`)»:
cambiava il viewport, non il componente.

Misurato l'elemento vero: `.slick-prev` e `.slick-next` fanno **36×36, raggio 36, padding 0,
nessun bordo — identici alle quattro larghezze**, nemmeno una proprietà si muove.

### L'ancora canonica, indicata dall'utente

Non l'avevo scritta subito perché non trovavo dove rende la versione canonica: `.campaign-arrows`
resta vuoto ovunque l'avessi cercato (`landing`, `cerca`, `serv-online-spedizioni`), e le uniche
frecce che rendevano erano stilate da `assets-da/app/cerca/css/cerca.css` — una resa d'app.
Avevo quindi scritto `@ancora NON VERIFICATA` invece di sostituirne una sbagliata con un'altra.

Il posto giusto l'ha indicato l'utente: **`/pages/posteit/brand.shtml`**. E la ragione per cui
non lo trovavo è che **slick non appende le frecce in `.campaign-arrows`**: le mette dentro
`.campaign-alfa` stesso. L'ancora è `.campaign-alfa .slick-prev`, un esemplare a ogni banda.

Misurato lì: **36×36, raggio 36, padding 0, margine 0, nessun bordo — identici a tutte e
quattro le larghezze.** Nessun asse serve, e ora è provato sull'elemento giusto.

### E il difetto che avevo annotato non esiste

Avevo scritto che le frecce Figma sono 25×25 dove il kit rende 36, «sottodimensionate di 11px».
**Falso.** Il `<button>` da 36×36 ha `sfondo: null` e `bordo: null`: è **trasparente**, è il
bersaglio tattile. Il segno visibile è il `::before`, 25,19×25,19 con raggio 16 — un cerchio.
Lo screenshot a 4× lo conferma: un anello blu che occupa circa i tre quarti del riquadro.
**I 25×25 del componente sono giusti.**

> Avevo confrontato **il segno con l'area cliccabile**. È lo stesso errore di carriere del
> margine contro il padding, un piano più su: due numeri entrambi veri dello stesso elemento,
> che rispondono a due domande diverse — *quanto è grande ciò che si vede* e *quanto è grande
> ciò che si tocca*. Un componente documentale deve il primo; se serve anche il secondo è un
> frame trasparente attorno, non un cerchio più grande.

> **Un'ancora sbagliata sostituita in fretta è peggio di un'ancora mancante**, perché la prima
> si presenta come verificata. Fermarsi a `@ancora NON VERIFICATA` è costato una domanda
> all'utente e ha prodotto l'ancora giusta al primo colpo; tirare a indovinare avrebbe prodotto
> la quinta ancora sbagliata della giornata, indistinguibile dalle altre quattro.

### Il conto delle ancore

Quattro famiglie guardate, **quattro ancore difettose**, e sono di tre specie:

| famiglia | difetto |
|---|---|
| `.atom/divider/separator` | selettore che prende un `div` di pillole invece di `hr.separator` |
| `.building-blocks/advantage-detail-spec/boxed` | utility di margine dentro il selettore (`mb-3.mb-sm-2`) |
| `button-group/default` | idem (`mt-md-3`), più 37 esemplari sulla pagina |
| `.atoms/carousel-arrows` | punta a un altro meccanismo del kit |

> La causa comune è a monte: **i selettori sono stati estratti dai template Code Connect**, e i
> template descrivono *l'istanza in una pagina* — con le sue utility, il suo wrapper, la sua
> variante d'app — non *il componente*. Il cancello dell'atto 82 verificava che il selettore
> **rendesse** (`--proponi`) e che prendesse **una cosa sola** (`--discrimina`); nessuno dei
> due chiede se prende **la cosa giusta**, e non può, perché quella domanda ha bisogno di
> sapere che cosa il componente vuole modellare. Sta scritto nella descrizione, in italiano.

## Centonovesimo (06/08): `.building-blocks/tile/content` — quinta ancora, e il primo caso in cui serve davvero una variante

Quinta famiglia «guardando», ed è la quinta ancora difettosa di fila. Era
`sel=".tile-col.tile-col-addon.align-content-start.align-content-md-center"`, sbagliata in due
modi insieme: puntava a una **colonna figlia** (l'addon) invece che alla riga che il componente
modella, e ci portava dentro **due utility di allineamento**, una responsive
(`align-content-md-center`).

Corretta in `.panel-tile .tile-row`. Misurata lì: **nessuna proprietà si muove**. La larghezza
è fluida (317 · 670 · 890 · 1090), l'altezza segue il contenuto (214 · 190 · 68 · 68) — è larga
quanto il contenitore e alta quanto i fratelli, quindi **nessuno dei due numeri è suo**. Il flag
che `scatti.mjs` si era dato da solo — *«solo la SCATOLA cambia, le proprietà CSS no»* — era
giusto, ed è la prima volta che una guardia scritta oggi paga su un caso che non conoscevo.

### Ma qui una variante serve davvero, ed è la prima volta oggi

A xs la colonna addon **esce dal flusso** (`core.css:6719`):

    @media (max-width: 767px) {
      .panel-tile .tile-row .tile-col + .tile-col-addon {
        position: absolute; top: 0; right: 0; display: block;
      }
    }

Si ancora in alto a destra invece di stare in riga. È **struttura**, non un valore — e **Figma
non sa pilotare `layoutPositioning` con un mode**: si esprime solo con una variante.

> Cinque famiglie, e per quattro il carrier giusto non era una variante: una non aveva scatto,
> due volevano un valore per modo, una rispondeva già. Questa è la prima in cui la risposta è
> davvero un asse — e si riconosce da un fatto preciso, non da un'impressione: **la proprietà
> che cambia non è bindabile a una variabile.** È quello il discrimine fra «valore per modo» e
> «variante», non la grandezza della differenza.

E il caso è scomodo perché contraddice una scelta dichiarata nella descrizione del componente
stesso — *«il responsive è demandato all'auto-layout e ai mode, non a varianti breakpoint»*.
La scelta resta ragionevole per tutto il resto della famiglia; su questo punto il kit chiede
qualcosa che i mode non coprono. Lasciata come decisione da prendere — variante per il solo xs,
oppure dichiarare che l'ancoraggio assoluto dell'addon non è modellato — invece di deciderla io
su un componente con slot e cinque property.

⚠ **E i due rapporti vanno rigenerati per questa famiglia**: sia `scatti.mjs` sia
`riflusso.mjs` l'hanno giudicata sul sottoalbero della **colonna addon**, non della riga —
quindi anche il suo «impaginazione ferma» è un verdetto sull'albero sbagliato.

## Centodecimo (06/08): `button-group/chip` — il selettore era giusto, la pagina no

Sesta famiglia. Il selettore `.container-switch` era **corretto** — e risulta pure che qualcuno
l'aveva già migliorato una volta, da `label.switch` (la singola pillola) al gruppo. Era
sbagliata la **pagina**.

L'ancora puntava a `cerca-mappa.shtml`, dove il gruppo rende dentro un carosello: le classi
effettive sono `m-0 p-0 container-switch slick-initialized slick-slider`. Lì la larghezza segue
lo slider e fa **238 · 515 · 680 · 850** alle quattro bande — quattro valori distinti, quindi
«fluida» per lo strumento, quindi la scatola fuori dalla firma… ma il verdetto «il kit cambia»
veniva comunque da lì.

Misurata la resa canonica su `conti.shtml` — stesso selettore, niente slick: **130,09 × 59,02
identici alle quattro larghezze.** Non cambia niente, nemmeno la larghezza, che qui è
intrinseca. **Nessun asse serve.**

> **Un selettore giusto su una pagina sbagliata dà una misura sbagliata.** Finora le ancore
> difettose lo erano nel *selettore*; questa lo era nella *pagina*, e la differenza non si vede
> leggendo l'ancora — si vede solo confrontando le classi **effettivamente rese** con quelle
> chieste. Qui l'elemento ha guadagnato `slick-initialized slick-slider` per strada, e nessuna
> verifica lo controlla: `--proponi` chiede che renda, `--discrimina` che sia uno solo, e su
> quella pagina entrambe passano. **La pagina fa parte dell'ancora quanto il selettore.**

Corollario pratico per il prossimo giro: nella sonda, **stampare le classi rese accanto a
quelle richieste** rende questo difetto visibile a colpo d'occhio. `sonda_asse.mjs` già le
stampa — è così che l'ho visto — mentre `misura_kit.mjs` no, ed è quello che alimenta il
cancello.

### Il conto delle ancore, aggiornato

Sei famiglie guardate, **sei ancore difettose**, ora di quattro specie:

| specie | famiglie |
|---|---|
| selettore che prende un altro elemento | `.atom/divider/separator`, `.atoms/carousel-arrows` |
| utility (anche responsive) dentro il selettore | `advantage-detail-spec/boxed`, `button-group/default`, `tile/content` |
| selettore a un livello sbagliato dell'albero | `tile/content` (colonna invece della riga) |
| **pagina** che rende in un contesto d'app | `button-group/chip` |

E il conto dei verdetti: su sei famiglie della lista «manca l'asse», **cinque non ne hanno
bisogno** e una (`tile/content`) ne ha bisogno per una ragione che la lista non conosceva.

## Centoundicesimo (06/08): le ultime tre, e il conto finale della lista

**`Embed/Video`** — nessun asse. Il `padding-bottom` sembra il caso più clamoroso di tutti
(178,31 → 376,88 → 410,23 → 504), e invece è sempre il **56,25% della larghezza**: il trucco
Bootstrap per il rapporto 16:9. Una **costante travestita da valore responsive**. In Figma il
carrier è un vincolo di proporzione, non quattro numeri per modo.

> Il rapporto di `scatti.mjs` non può distinguerlo, perché misura pixel: quattro numeri diversi
> sono quattro numeri diversi. Solo dividendoli per la larghezza si vede che sono lo stesso
> numero. **Prima di leggere una serie come uno scatto, provare a normalizzarla** — per la
> larghezza del contenitore, per il font-size, per quello che il valore potrebbe seguire.

**`slider`** — nessun asse. Altezza **81 costante**, tutto identico; si muove la sola larghezza,
che è del contenitore. Il margine `0/0/16/0` viene da `mb-3`, utility dell'istanza.

**`text-field/OTP`** — nessun asse. Altezza **125 costante**, tutto identico; la larghezza
cresce perché il `form-inline` si allarga, non per una regola di banda.

### Il conto finale della metà additiva

Partenza: **20 famiglie** «il kit cambia e la famiglia non ha un asse breakpoint».

| esito | quante |
|---|---|
| rispondevano **già** ai modi (censimento) | 9 |
| **nessun asse serve** — misurato una per una | 8 |
| **asse/valore reale, risolto** | 2 |
| **asse reale, decisione all'utente** | 1 |

I due risolti: `breadcrumbs` (troncamento a md, `maxWidth` per modo su un frame `label-clamp`)
e `advantage-detail-spec/boxed` (padding verticale 4/16, variabile per modo). Il terzo,
`tile/content`, chiede una **variante** perché a xs l'addon va `position: absolute` e Figma non
sa pilotare `layoutPositioning` con un mode — e contraddice una scelta dichiarata nella
descrizione del componente, quindi non è mia da prendere.

> **Diciassette voci su venti erano rumore, e il rumore aveva una causa sola.** Su sei famiglie
> guardate a mano, **sei ancore difettose**, di quattro specie — selettore che prende un altro
> elemento, utility responsive dentro il selettore, livello sbagliato dell'albero, pagina che
> rende in un contesto d'app. Tutte figlie dello stesso fatto: **i selettori sono stati estratti
> dai template Code Connect, e un template descrive l'istanza in una pagina, non il componente.**
> Finché l'ancora è sbagliata, ogni misura sopra di essa è precisa e senza valore — ed è la
> precisione a renderla credibile.

## Centododicesimo (06/08): le ancore rifatte, e perché non si rigenerano

Direttiva: *«rifai le ancore. E anche in code connect. ma che sia l'ultima.»* Fatta in modo da
non doverla rifare: la correzione sta **in tre punti diversi**, e uno solo dei tre è il dato.

### 1. Il filtro nell'estrattore — la difesa che regge anche sui template futuri

`ancore.mjs --dai-template` era pieno di guardie contro trappole vere (la variabile che non si
chiama `classes`, l'`example` che non è quello giusto, il `class=` del figlio scambiato per
quello della radice) e **non aveva nessun filtro per le utility**. Il concetto di «rumore nella
lista di classi» esisteva già — i ternari vengono scartati perché sono modificatori opzionali —
ma margini e allineamenti no.

Ora `nomeClasse` scarta le utility Bootstrap *e* quelle responsive del kit
(`border-(xs|sm|md|lg)-(top|bottom|…)`). Se dopo il filtro non resta nessuna classe, la famiglia
va fra i muti: **un'ancora mancante è meglio di una sbagliata**, perché la seconda si presenta
come verificata. E un effetto collaterale che è un miglioramento: `stepper` non produce più
`.mb-2` (che rende su 23 pagine) ma **`div#stepper-01-label`**, cioè l'id — che è precisamente
ciò che l'estrattore dichiarava nei propri commenti essere l'ancora migliore, e che non usava
perché le utility gli impedivano di arrivare al ripiego.

### 2. I template — la causa

87 template su 256 emettono utility Bootstrap, ma solo quelle sulla **radice** finiscono
nell'ancora: erano **12**. Tolte le spaziature e le collocazioni da 7 di essi
(`m-0`, `mb-3`, `mb-sm-2`, `mb-0`, e il wrapper `<div class="col-sm-12">` di
`advantage-detail-spec/riga`, che è collocazione in griglia e non componente). `tsc --noEmit`
pulito, div bilanciati.

Ne restano 8 **di proposito**: `clearfix` (il componente fa float dei propri figli), `row` e
`flex-row` (la sua griglia e la sua direzione interne), `px-1 py-2` su `/riga` (da decidere se
siano suoi o dell'istanza), `mb-2` su `stepper` (sta sull'etichetta, e ora l'estrattore ricade
sull'id comunque). Sono struttura, e il filtro le esclude dal selettore in ogni caso.

> **Un template Code Connect emette il codice che un consumatore incolla.** `mb-3 mb-sm-2` in
> quella stringa non è un difetto di censimento: è un margine che chi usa il componente si
> ritrova addosso senza averlo chiesto. La correzione vale per sé, prima ancora che per le
> ancore.

### 3. Le sei ancore in Figma — e perché NON si rigenerano dall'estrattore

Sei ancore contenevano utility. Due le avevo già corrette guardando le famiglie
(`tile/content`, `advantage-detail-spec/boxed`); le altre quattro ripulite ora — `box-message/
rack/custom`, `password/requirement`, `box-message/default/large`, `box-message/head-my-poste`.

**La tentazione era rigenerarle tutte dall'estrattore pulito. Sarebbe stata una regressione.**
Confrontando le 87 scritte con le 139 proposte: 59 identiche, **24 diverse — e in 18 casi
l'ancora esistente è migliore**. Sono state raffinate a mano nel tempo con `:not()` che
distinguono famiglie sorelle (`Card/simple/default` esclude cinque varianti vicine),
combinatori discendenti, tag qualificanti. L'estrattore non sa produrle: rigenerando,
`button/default/on-light` sarebbe passata da `.btn.btn-primary, .btn.btn-secondary` a **`.btn`**.
E infatti le 140 proposte contengono selettori **collidenti** — `.advantage-detail-spec`,
`.content.display-pop`, `.btn.btn-default` proposti per più famiglie.

> **L'estrattore è un generatore di proposte, non la fonte di verità.** Il valore accumulato
> nelle ancore è il raffinamento a mano; il difetto era un'impurità meccanica. L'operazione
> giusta era quindi **chirurgica** — togliere le utility tenendo tutto il resto — non una
> rigenerazione. Rigenerare avrebbe scambiato un difetto piccolo e misurabile con la perdita di
> lavoro che nessuno avrebbe notato subito.

Ogni selettore ripulito è passato per `--discrimina` **prima** di essere scritto, e uno non è
passato: `.box-rack.box-cyan` prendeva 5 elementi in 4 forme, `box-summary` e `box-bg`
compresi. Risolto con `:not(.box-summary)` — cioè aggiungendo raffinamento, non togliendolo.

### Il limite, dichiarato perché il filtro non lo copre

**Ripulire il SELETTORE non ripulisce l'ELEMENTO.** L'elemento scelto sulla pagina porta
comunque le sue classi, e se sono responsive (`py-sm-4`, `mb-sm-2`) la misura del kit le vede
come se fossero del componente. Il filtro rende onesta l'ancora su *che cosa* identifica; per
rendere onesta la **misura** bisogna scegliere una pagina in cui l'istanza non abbia utility
responsive addosso — e quella è una scelta per famiglia, non una regola. Scritto nelle
descrizioni delle quattro toccate e nel commento dell'estrattore: quando la firma di una
famiglia scatta senza una regola CSS che lo spieghi, guardare lì per primo.

## Centotredicesimo (06/08): Code Connect pubblicato, e la prova che serviva

Le correzioni ai template erano **solo locali**: interrogando la mappatura viva con
`get_code_connect_map`, `.building-blocks/advantage-detail-spec/boxed` emetteva ancora

    <div class="advantage-detail-spec advantage-detail-spec-boxed mb-3 mb-sm-2">

su tutti e cinque i nodi variante. **Chi copiava lo snippet da Figma si portava a casa i
margini** — che è il motivo per cui la correzione valeva a prescindere dalle ancore.

`npx figma connect parse` prima di pubblicare: **256 documenti, tutti `label: "Code"`,
`isParserless: true`, zero senza template**, e zero dei sette con ancora un'utility nella
radice. Poi `figma connect publish`. Riletta la mappatura viva: lo snippet ora è
`<div class="advantage-detail-spec advantage-detail-spec-boxed">`, e `password/requirement`
è `box-rack box-small box-green` senza `m-0`.

> **Nota sullo strumento, per chi rifà l'operazione.** `send_code_connect_mappings` del server
> MCP *sembra* la via giusta ed è quella sbagliata qui: il suo parametro `label` è un enum che
> non contiene `"Code"` — l'etichetta con cui queste mappature sono pubblicate. Usarlo avrebbe
> creato una **seconda** mappatura sotto un'altra etichetta invece di aggiornare quella
> esistente. La via giusta per un repo con `figma.config.json` è la CLI
> `@figma/code-connect`, che legge `parser: "html"` e produce l'etichetta giusta. La verifica
> che lo dice è una sola chiamata: `get_code_connect_map` su un nodo già mappato, per leggere
> l'etichetta reale prima di scrivere.

## Centoquattordicesimo (06/08): `tile/content` risolto senza asse, e i due addon

Decisione dell'utente sul criterio: *«fedeltà visiva al kit + praticità in Figma»* — cioè la
non-negoziabile di sempre: **vince la fedeltà**, e la praticità sceglie solo fra modi
ugualmente fedeli. Qui è proprio il caso: la resa a xs è una sola, i modi di ottenerla in Figma
no.

### Prima: la regola scatta, ma non dove l'avevo misurata

Chiesto al motore invece di dedurlo, e ne è uscito che nel kit ci sono **due addon per riga**:

| | fratello precedente | a 375 | a 768 |
|---|---|---|---|
| primo | **nessuno** | `static`, 27×214 | `static`, 27×190 |
| secondo | `tile-col.flex-grow-2` | **`absolute` top:0 right:0**, 24×42 | `static`, 24×190 |

La regola è `.tile-col + .tile-col-addon` — **vuole un fratello prima**. La misura che avevo
preso nell'atto 109 (27×214 costante, «l'altezza segue il contenuto») era del **primo**, cioè
dell'addon che la regola non tocca mai. Corrispondono agli slot `Leading` e `Actions`, e la
modifica riguarda solo il secondo.

> Il selettore `.tile-col-addon` prende entrambi, e i due si comportano in modo opposto. Un
> combinatore `+` nel CSS significa che **due elementi con la stessa classe non sono la stessa
> cosa**: quale dei due misuri lo decide la posizione, non il nome — e la sonda che prende «il
> primo reso» prende sistematicamente quello sbagliato.

### La soluzione: nessun asse, un padding per modo

`layoutPositioning` non è legabile a una variabile — da lì l'idea che servisse una variante.
Ma `paddingRight` **lo è**, e le due cose sono equivalenti:

- `Actions` diventa **ABSOLUTE** ancorato a destra (vincolo `MAX`; verticale `MIN`, o `CENTER`
  su `layout=selectable`, cioè lo stesso allineamento che aveva in flusso);
- la riga porta `component/tile/row/padding-right-actions` — **0 a xs, 46 da sm** (larghezza di
  Actions 30 + gap 16).

Così lo spazio si riserva o no a seconda della banda, che è esattamente ciò che il kit ottiene
togliendo l'addon dal flusso. **Zero varianti nuove**, e la scelta dichiarata del componente
(«il responsive è demandato ai mode») resta rispettata invece di essere contraddetta.

**Provato**, istanza larga 340: a xs `Fields` fa 276 e il testo passa sotto l'azione ancorata a
destra; a lg fa 230. E l'equivalenza a sm+ è esatta — `Fields` resta 670/702/670 come prima
della modifica, quindi **nessuna istanza esistente si muove**.

> **Quando una proprietà non è legabile, cercare quella complementare che lo è.** «Serve una
> variante» era una conclusione sul *meccanismo che avevo in mente*, non sul kit: la fedeltà
> non chiedeva `position: absolute`, chiedeva *che lo spazio non venga riservato a xs*. Una è
> una tecnica, l'altra è il fatto — e il fatto aveva un secondo carrier, per modo. È la
> domanda «quale carrier» dell'atto 102, portata un passo più in là: non solo *valore o
> variante*, ma **quale delle proprietà che producono lo stesso risultato è pilotabile**.

---

## Centoquindicesimo (06/08): la misura dopo le ancore, e il test che accusava il portatore migliore

Chiuso il giro «misura → cambia → **rimisura**», che fin qui era rimasto a due terzi. Kit
rimisurato alle quattro larghezze con le ancore rifatte, `riflusso` e `scatti` rieseguiti.

### Il delta grezzo

| | prima | dopo |
|---|---|---|
| famiglie misurate | 84 | **85** |
| rifluiscono | 43 | 42 |
| impaginazione ferma | 44 | **46** |
| MANCA | 20 | **6** |
| DI TROPPO | 2 | 2 |
| DIVERSO | 5 | 5 |

Tre voci escono per merito delle ancore nuove — `button-group/chip`, `.atom/divider/separator`,
`.atoms/carousel-arrows` passano da «rifluisce» a «impaginazione ferma», cioè il riflusso che
il rapporto vedeva era di un elemento che non era il loro. E `.building-blocks/tile/content`
cambia asse da `xs | sm | md-lg` (con il sospetto «solo la scatola») a **`xs-sm | md-lg`
misurato sui discendenti**: l'ancora vecchia puntava alla colonna addon, la nuova alla riga.

### Il difetto vero: `MANCA` misurava la presenza di un asse *variante*

Le altre undici voci non sono uscite per l'ancora. Sono uscite perché **il test era sbagliato**,
ed è il difetto già scritto in PIANO dopo l'atto 103, qui finalmente *eseguito* invece che
annotato. `scatti.mjs` decideva «la famiglia distingue i breakpoint?» cercando fra i nomi delle
varianti una `breakpoint=…`. La gerarchia dei portatori di questo progetto dice **modo prima di
slot prima di variante**: una famiglia che risponde con variabili per modo risponde nel modo
*giusto*, e finiva nella stessa riga di una che non risponde affatto — con un rimedio suggerito
che l'avrebbe peggiorata.

Misurato (`tools/gate/dump_permodo.js`, una chiamata per page, esito in
`scratchpad/gate/permodo.tsv`): delle 17 accusate, **10 rispondono già per modo** — le card con
`component/card/default/panel-padding` e l'ombra `semantic/elevation/responsive/*`, le due
`level-range` con `component/level-range/value/padding-x{,-active}`, `Tile/Default` e
`tile/content` con `component/tile/row/padding-right-actions`, `advantage-detail-spec/boxed`
con il suo `padding-y`. Ora hanno una classe loro, **PER MODO**, che dice la cosa vera: il
carrier c'è, resta da verificare che partizioni come il kit.

### Il carrier migliore era anche il meno visibile

Il censimento dei `boundVariables` dei nodi **non vede gli alias sulle property**. Un
`setProperties({ Size: createVariableAlias(v) })` — la forma che questo progetto raccomanda
per «cambia col breakpoint ma non è struttura» — si legge in
`instance.componentProperties[k].boundVariables.value`, e nient'altro lo riporta. Con la sola
lettura dei nodi, `button-group/default` risultava **muto**: risponde invece con
`component/button/group/responsive-size` (`xs·xs·default·default`, cioè esattamente la
partizione `xs-sm | md-lg` che il kit rende). Aggiunto il secondo carrier al censimento, il
delta su tutto il file è di **due sole famiglie** — `button-group/default` e `header`
(`component/header/cta/label`) — e la prima era accusata di non rispondere affatto.

> **Un censimento che guarda un carrier solo accusa chi usa quello preferito.** Il costo non è
> simmetrico: un falso «non risponde» non produce una riga di rapporto in più, produce
> l'istruzione di *costruire varianti dove il lavoro è già fatto* — cioè di disfare la
> soluzione migliore. Prima di contare le assenze, elenca **tutti** i posti in cui la presenza
> potrebbe stare.

### Le sei rimaste, guardate una per una

Nessuna è quello che l'etichetta diceva.

| famiglia | misura | esito |
|---|---|---|
| `progress-bar/item` | nessuna proprietà CSS cambia; scatola 20/20/20/22,73 (era 20/20,75/27,61/28,33) | **artefatto**: larghezza scritta dal JS in percentuale, confermato dalla seconda misura |
| `Embed/Video` | cambia solo `padding-bottom` (178,31 → 376,88 → 410,23 → 504) | **artefatto**: è l'hack 56,25% del rapporto 16:9, cioè la scatola travestita da proprietà |
| `slider` | nessuna proprietà CSS; un discendente 75,25 (xs·sm) → 218,5 (md·lg) | da guardare: salto reale, ma dell'impaginazione interna |
| `text-field/OTP` | nessuna proprietà CSS; un figlio 317 fluido a xs → 299 fisso da sm | reale, ed è `.form-inline` di Bootstrap che diventa inline a ≥768 |
| `breadcrumbs` | reso a **due sole larghezze**; fra 992 e 1200 nessuna proprietà cambia | **non giudicabile** a quattro bande; e il carrier del taglio sta nell'atomo |
| `Table/Default` | bordo 0 a xs, 1 `#C6C6C9` da sm | **il difetto non è suo** — vedi sotto |

`breadcrumbs`: il sottoalbero monta tre istanze di `.atom/breadcrumbs-item` tutte con
`trim=false`, e la variabile per modo `component/breadcrumb/item/max-width` vive sulla variante
`trim=true`, che nella composizione non compare. Il kit tronca per breakpoint
(`breadcrumb-xs-trim-a`, `-sm-trim-a`, `-md-trim-b`): quello che manca non è una variante del
padre, è il **legame del booleano `trim` al modo**.

### `Table/Default`: il bordo non cambia, cambia di proprietario

L'unica voce che sembrava certa. Misurato sul DOM, `.table.table-bordered` ha bordo **nullo a
375** e **1px `#C6C6C9` da 768**; la regola è di Bootstrap,
`.table-responsive > .table-bordered { border: 0 }` dentro
`@media screen and (max-width: 767px)` — e nel kit **tutti e dodici** i `.table-bordered` di
produzione stanno dentro `.table-wrap.table-responsive`, quindi la regola si applica sempre.

Sembrava un asse mancante della tabella. La sonda sul contenitore dice altro: a **xs** il
wrapper porta `border: 1/2/1/1 #dddddd`, da **sm in poi non ha bordo**. Nella stessa media
query Bootstrap scrive `.table-responsive { border: 1px solid #ddd }`. **La cornice non
compare e non sparisce: passa dalla tabella al contenitore di scorrimento.** Nessuna delle due
famiglie da sola può esprimerlo, ed è la ragione per cui `Table/Default` non ha bisogno di un
asse mentre `.building-blocks/table/responsive-viewport` ha bisogno del bordo a xs — la stessa
famiglia che il rapporto elenca fra le **non misurabili** («elemento diverso fra le larghezze»),
che era il sintomo giusto letto come un limite dello strumento.

Chiusa per strada anche una voce di backlog: il filetto di scorrimento è
`.table-responsive.table-overflow-{start,end} { border-{left,right}: 2px solid #E47701 }`
(core.css 11796-11802), e **non è responsive**: è uno stato JS che compare finché la tabella
sborda. Il `2` che la sonda legge sul lato destro a xs è quello.

> **Un difetto attribuito a una famiglia può essere una proprietà della coppia.** La misura
> diceva «la tabella perde il bordo»; la frase completa è «lo cede al wrapper». Quando la
> proprietà misurata è *conservata* fra due elementi — sparisce da uno e compare sull'altro —
> il modello giusto non sta in nessuno dei due presi da solo, e chiedere allo strumento di
> attribuirla a uno è chiedergli la risposta sbagliata con più precisione.

---

## Centosedicesimo (06/08): le sei di MANCA, chiuse una per una — e due difetti trovati mentre le chiudevo

Le sei voci rimaste dall'atto 115, guardate a mano. **Nessuna chiedeva una variante**, due erano
artefatti già noti, una era un artefatto nuovo, una non rende affatto, e due sono diventate
lavoro vero e fatto. MANCA 6 → **5, e nessuna delle cinque è aperta.**

### `Table/Default` → il lavoro era sul contenitore (fatto)

Misurato sul DOM (approfondimento.shtml, quattro larghezze, stati di overflow forzati a mano —
`scratchpad/sonda-table-wrap.mjs`): a **xs** il wrapper `.table-wrap.table-responsive` ha
`1px solid #DDDDDD` sui quattro lati e la tabella dentro ha bordo **0**; da **sm** il wrapper non
ha bordo e la tabella ha `1px #C6C6C9`. La cornice **passa** dalla tabella al contenitore, ed è
una coppia di regole Bootstrap nella stessa media query. Nel kit **tutti e dodici** i
`.table-bordered` di produzione stanno dentro un `.table-wrap.table-responsive`, quindi non
esiste il caso «tabella bordata senza wrapper».

Costruito su `.building-blocks/table/responsive-viewport`: `table/viewport-border` (#DDDDDD,
collection Component, accanto a `table/overflow-indicator`) e
`component/table/viewport/border-width` (**1 a xs, 0 da sm**), portati da un frame
`viewport-frame` ABSOLUTE a vincoli STRETCH, uno per variante.

> **Il lato dell'indicatore va azzerato, non sovrapposto.** Nel kit l'arancione 2px `#E47701`
> *sostituisce* il grigio sul suo lato — è la stessa proprietà CSS, non due bordi — e la misura
> lo dice: `start+end` a 375 dà T/B grigi e R/L arancioni. Modellarlo con due strati
> sovrapposti avrebbe fatto dipendere il risultato dall'ordine di disegno fra lo stroke del
> genitore e i figli, che **non ho verificato**. Azzerare il lato rende il render indipendente
> da un dettaglio che non conosco: quando una domanda si può *non porre*, non porla.

Chiusa anche la voce di backlog sul filetto: `.table-responsive.table-overflow-{start,end}`,
2px `#E47701`, core.css 11796-11802 — **stato JS, non breakpoint**: a 768 la tabella non sborda
e non c'è, ma forzando la classe compare identico a ogni larghezza. Il set lo modellava **già
correttamente** con `position=none|start|middle|end`.

### `breadcrumbs` → il trim totale non rende mai (nessun lavoro)

Il markup ha **una sola** combinazione, ripetuta 38 volte:
`breadcrumb-xs-trim-a breadcrumb-sm-trim-a breadcrumb-md-trim-b`. Sembrano tre stati per
breakpoint. Ne rende uno.

- I **17** `span[data-trim=trim]` del kit stanno **tutti** dentro un contenitore
  `col-* hidden-sm hidden-xs` (16 file, controllati uno per uno): a xs e sm l'elemento non
  esiste e le regole `-xs-trim-a` / `-sm-trim-a` non hanno bersaglio.
- Le **5** breadcrumb visibili a xs (myposte: bacheca, bacheca-messaggio, carte, conti, profilo)
  non hanno **nessuno** span `data-trim`: sono a due voci, senza intermedia da tagliare.

Resta `trim-b` a md — `max-width: 60px` + ellissi, banda **chiusa** (992-1199), quindi a lg
nessun troncamento — ed è esattamente ciò che `component/breadcrumb/item/max-width` già dice
(9999/9999/**60**/9999). Il modello era **completo**; mancava solo scriverlo, e ora è scritto
sulle due descrizioni perché nessuno ricostruisca `trim-a`.

### `text-field/OTP` → reale, e il modello sbagliava già prima (fatto)

Misurato (`scratchpad/sonda-otp.mjs`): **otto** caselle, sempre **32×40** e `border-box`, che
**non crescono** col contenitore. L'unica cosa che cambia col breakpoint è il `margin-right`:
**4 a xs e sm, 8 da md** — base `0.5rem` (core.css:5700) riportata a `0.25rem` da due bande
chiuse (`:6710` e `:6750`). Passo 36/36/40/40, contenuto 284/284/312/312, e il resto del gruppo
è spazio vuoto a destra (slack 33/15/97/197).

Reso con `component/input/otp/gap`, **alias** a `spacing/gap/xs` e `spacing/gap/sm`, legato
all'`itemSpacing` di `wrap` su tutte e 6 le varianti.

> **Legare un valore può rompere ciò che il valore teneva insieme per caso.** Le 8 istanze erano
> `FILL` dentro un `wrap` a larghezza fissa: col gap 8 uscivano **33** — un pixel oltre i 32 del
> kit, un errore che nessuno aveva visto perché piccolo — e col gap 4 sono passate a **36,63**.
> Il legame non ha creato il difetto: **lo ha reso visibile moltiplicandolo**. Fissate a 32, il
> passo torna 36 e il contenuto 284, cioè i numeri del kit. Quando una misura «tornava» con il
> valore vecchio e non torna col nuovo, il sospettato non è il valore nuovo.

Residuo dichiarato: la casella è alta **42** in Figma e **40** nel kit. Sta in
`.atom/input/OTP`, non nel campo, e non l'ha introdotto questo giro.

### `slider` → artefatto (nessun lavoro), e uno strumento da correggere

Il discendente che «rifluiva» (75,25 → 218,5) è **`.form-range-track`**, la porzione riempita:
25% di 301/654/874/1074 fa 75,25 / 163,5 / **218,5** / 268,5 — quattro numeri diversi, scritti
dal JS in percentuale, **nessuna regola CSS dietro**. Il rapporto ne aveva visti due uguali per
caso, esattamente come `progress-bar/item`.

> **Il riflusso salva il verdetto solo finché misura una forma.** La regola del 06/08 diceva: se
> `riflusso` discrimina, la prova è indipendente dalla scatola e il sospetto non si applica. È
> vera per una card; è falsa per un elemento **fluido**, dove i discendenti scalano col
> contenitore per costruzione e dove `riflusso`, non trovando righe diverse, ripiega sulle
> **dimensioni assolute** dei figli — che si muovono sempre. `scatti.mjs` ora dichiara il
> sospetto anche quando l'elemento è fluido e nessuna proprietà CSS cambia. Ne marca 3 su 5, e
> due delle tre erano artefatti: la precisione giusta per un segnale che dice «vai a guardare».

### Il conto

`progress-bar/item` ed `Embed/Video` restano gli artefatti dell'atto 115 (larghezza JS in
percentuale; `padding-bottom: 56,25%` del 16:9). **MANCA 5, di cui zero aperte**; PER MODO 10 →
**12**, perché `text-field/OTP` e `responsive-viewport` ora rispondono col carrier giusto.

> **Una trappola piccola e ripetibile**: un token semantico è quasi sempre un **alias**, quindi
> `Object.values(v.valuesByMode)[0]` restituisce un riferimento e non un numero. La guardia che
> cercava «il token che vale 4» non ha trovato nulla e ha ripiegato sui letterali **senza
> fallire**: i nomi che avevo indovinato erano giusti, era il confronto a essere cieco.
> Risolvere la catena di alias prima di confrontare costa sei righe.

---

## Centodiciassettesimo (06/08): i commenti Figma sono leggibili, e il primo era giusto

L'utente ha chiesto se posso leggere i commenti del file. **Sì, ma non dal Plugin API**: i
commenti stanno solo nella REST (`GET /v1/files/:key/comments`) e nessuno strumento MCP li
espone. Con il token dell'utente: **195 commenti, 159 radici, 104 risolte, 55 aperte**.

> **Il pin di un commento non è ancorato al componente ma a un frame più un offset.**
> `client_meta` dà `node_id` (quasi sempre un contenitore di board) e `node_offset` in
> coordinate di quel nodo. Per sapere *di cosa* parla il commento bisogna proiettare il punto e
> prendere il nodo più piccolo che lo contiene: qui è caduto su un nodo chiamato `border`, il
> che ha reso la diagnosi immediata. Senza quel passaggio il commento sarebbe stato «una nota su
> Cards».

### «questo border non c'è su sm» — e infatti non c'è

Il commento più recente (06/08, 17:30) cade sul filetto verticale del blocco prezzo, nella
variante **`breakpoint=sm`** di `Card/detailed/bg`. Misurato su `ui-elements-cards.shtml` alle
quattro larghezze: il kit ha **due forme dello stesso blocco**, e la differenza è esattamente
un breakpoint.

| | xs | sm | md | lg |
|---|---|---|---|---|
| `.panel-cards-detailed` (`ps-sm-4 ps-md-5 border-sm-left`) | 0 / no | **24 / sì** | 32 / sì | 32 / sì |
| `.panel-cards-detailed-bg` (`ps-md-5 border-md-left`) | 0 / no | **0 / no** | 32 / sì | 32 / sì |

E i nomi degli include lo dicono da soli: `cards-detailed-bg-01/-02` → `border-md-left`, ed è
**questa** famiglia; `cards-detailed-01 / -recommended-01 / -levelrange-01` → `border-sm-left`.
La variabile condivisa `component/card/detailed/advantage-has-border-left`
(`false/true/true/true`) descrive la prima forma ed è giusta lì. Corretto nascondendo il filetto
nelle due varianti `breakpoint=sm` — e nasconderlo azzera anche il rientro, perché Figma non
impagina i nodi invisibili.

> **Una variabile per modo non serve a niente dentro una famiglia che partiziona per variante.**
> `Card/detailed/bg` ha `breakpoint` come **asse variante**: tutte le varianti rendono al modo
> del contenitore, quindi una variabile per modo darebbe a tutte lo stesso valore. Infatti
> rientro e filetto erano già override per variante — e uno dei quattro era sbagliato. Quando
> due carrier convivono nella stessa famiglia, quello che perde non è «ridondante»: è **inerte**,
> e la correttezza torna a dipendere da una scrittura a mano.

### Due difetti degli strumenti trovati per strada

> **`sonda_asse.mjs` guardava il bordo su due lati.** La condizione era
> `px(borderTopWidth) || px(borderLeftWidth)`: un bordo che esiste **solo sotto** usciva `null`,
> cioè «nessun bordo». Non è un caso di bordo: in questo kit la **sottolineatura è la forma
> dell'input** — ogni `.form-control` è `border-bottom: 1px solid #909194` e niente altro —
> quindi la sonda che serve a *smentire a mano* una riga di rapporto rispondeva «nessun bordo»
> su tutta la famiglia dei campi. Ora legge i quattro lati e riporta il colore **per lato**,
> solo dove lo spessore non è zero.

Trovato così, e corretto: `.atom/input/OTP` è **32×40** nel kit (padding 8 su quattro lati,
riga 24) e stava a **42**; lo stato `disabled` è **2px tratteggiato `#C6C6C9`**
(`.form-control[disabled] { border: none; border-bottom: 2px dashed #c6c6c9 }`) e stava a 1px
pieno `#E2E2E6` — la stessa firma della palette disabled sbagliata di un gradino già vista sui
toggle.

---

## Centodiciottesimo (06/08): «colore icona sbagliato» ×5 era un difetto solo, e ne valeva 232

Cinque commenti nuovi («colore icona sbagliato», «colore sbagliato anche qui», «colore errato»,
più la risposta «anche sulle altre istanze») cadono su istanze di `base/001b-arrow-forward-m`
dentro card diverse. Sono **un difetto solo**, e il censimento lo ha allargato di cinque volte.

### Il difetto, e come si riconosce

**232 vector di icona erano dipinti con un token della library ILLUSTRAZIONI**
(`🎨 Illu_Cross/Nero`, `#1a1a1a`) invece che con un token di interazione o di testo. I **main**
di `button/text/on-white` legano correttamente `interaction/icon` (`#0047bb`): erano tutti
**override d'istanza**, non un difetto di famiglia.

Misure kit che autorizzano la correzione: `.btn.btn-link` rende `#0047BB` **e il suo `svg`
eredita lo stesso colore**; `.list-file-pdf` rende `#1A1C1E` testo e icona; l'indicatore
dell'accordion eredita `#1A1C1E` da `.accordion-toggle`; l'icona-link (`.list-inline a >
span.icon-black`) è `#0047BB`. Cioè: **nel kit l'icona ha il colore del suo testo.**

Da lì la regola applicata: **legare l'icona al token del TESTO adiacente**, con una sola
traduzione — da `…/label/…` a `…/icon/…`, che è la coppia che il file usa già sui main giusti
(`interaction/label` accanto a `interaction/icon`).

Esito: **201 scritti direttamente** (`interaction/label → interaction/icon` ×60,
`color/neutral/10` ×87, `…/label/enabled → …/icon/enabled` ×20, `text` ×16, e la coda),
**23 corretti per propagazione** — fissando il vector nel *main* si sono sistemate le istanze
che il primo passaggio aveva dichiarato «saltate» — e **8 chiusi con un secondo giro a raggio
più largo**, che risale fino alla variante di componente invece di fermarsi a tre livelli.
Verificato in call separata: **0 icone** su token illustrazioni, **950 illustrazioni intatte**.

### La trappola, che è la stessa di sempre in direzione opposta

> **Un censimento allargato per prudenza può gonfiare un difetto invece di misurarlo.** Cercando
> «tutti i VECTOR legati a un token `Illu_*`» sono usciti **1182** nodi, e per un momento è
> sembrato il conto del difetto. Non lo era: su un'**illustrazione** quel token è corretto, e
> 950 di quei 1182 erano uso legittimo. Il numero era pulito, plausibile e **cinque volte più
> grande del vero** — la stessa forma d'errore delle regole che sotto-riportano, con il segno
> cambiato. Il discriminante non stava nel nodo ma nell'**istanza remota che lo contiene**:
> `base/…` e `dettaglio/…` sono icone, `Hero/…`, `.Asset/…`, `Persone` sono illustrazioni.
> Prima di contare, chiedi *di che popolazione* è il numero.

### E una nota su come sono arrivati i commenti

Il 403 «Invalid token» della REST è **intermittente**: stesso token, stesso endpoint, 200 al
tentativo successivo. Diagnosticato da una lettura sola come «l'utente ha ruotato il token»,
che era falso. La lettura ora ha un backoff, e la regola è quella di sempre — *una misura sola
non è una misura*, nemmeno quando il messaggio d'errore sembra dire una cosa precisa.

---

## Centodiciannovesimo (06/08): i due segnaposto, sostituiti con istanze remote

Due commenti («inserire immagine da library esterna illustrazioni», «illustrazione da library
esterna — vale ovunque») su due rettangoli grigi `#D9D9D9`: il `media-object` di `Media/Default`
e il frame che si chiamava letteralmente *«bg-sidebar-profilo (segnaposto, 210px right bottom
12)»* in `Offcanvas/Default · header=profilo`.

Il kit dice quali immagini sono, e le ha su disco:
- `assets-da/core/img/ico/ico-generic-business.png`, **91×83** — un disco con una valigetta;
- `assets-da/core/img/bg/bg-sidebar-profilo@2x.png`, 420×290, usata come `background-size: 210px`
  e `background-position: right bottom 12px` (core.css 12077-12081) → resa **210×145**.

Trovate in `UI Library - Illustrazioni, icone, brand` (`search_design_system` con
`includeLibraryKeys`) e inserite come **istanze di main remoti**, con la guardia che rifiuta
tutto ciò che non è `remote: true`: `Badge-80x80/Info/Consulente` (80×80, ed è la stessa
valigetta) e `Impostazioni` (230×160, scalata **con `rescale`** — non `resize` — a 210×146).
Il badge **non** è stirato a 91×83: resta alla sua misura e si centra nello slot, perché
un'illustrazione deformata sarebbe un difetto nuovo al posto di quello vecchio.

> **`x` e `y` di un figlio sono relative al genitore.** Dopo aver posizionato il segnaposto a
> `(338, 62)` dentro il pannello, ho scritto `istanza.x = seg.x` — che mette l'istanza a 338
> *dentro* un frame largo 210, cioè fuori dal box. Lo screenshot mostrava il pannello senza
> illustrazione, e `absoluteRenderBounds` era `null`: il nodo era visibile, dichiarato, con la
> misura giusta, e **non renderizzava**. La verifica che serviva non era rileggere le proprietà
> ma **guardare**: le proprietà tornavano tutte.

**Da decidere, dichiarato invece che deciso**: il disco del kit è **giallo con valigetta
marrone**, quello della library è **azzurro con valigetta gialla**. È lo stesso soggetto in due
colorway. Qui la fedeltà al kit e la regola «le illustrazioni vengono dalla library» tirano in
direzioni opposte; ho seguito la regola — il PNG del kit sta in `/img/ico/` e non nel DS, ed è
il commento stesso a chiedere la library — ma la differenza va vista, non subita.

---

## Centoventesimo (06/08): quattro difetti puntuali, e uno era un colore che non era sbagliato

Dal cluster «difetti puntuali» dei commenti nuovi.

**«'sto buco nero?»** — il frame di board `Nav - PosteID` era `#000000`, legato a
`color/neutral/0`. In questa scala **0 è nero**: chi l'ha scelto leggeva «0 = bianco». Tutte le
altre board del file usano `color/display/surface/default` (#ffffff) — `breadcrumbs`,
`pagination`, `tab`, e le sezioni stesse — quindi la convenzione era già scritta e bastava
seguirla.

> **Il pin di un commento cade sul contenitore, non sull'elemento.** Ho corretto prima il
> `Container` (che non aveva fondo) e non il frame nero dentro, perché la proiezione del pin dà
> il nodo *radice* e io avevo preso quello. Il rimedio è stato leggere il nome nel risultato:
> `FRAME "Container"` non è `FRAME "Nav - PosteID"`. **Quando si scrive su un nodo trovato per
> proiezione, si controlla il nome prima di scrivere, non dopo.**

**«controllare, mi pare ci sia un padding»** — il popover aveva il testo a **16 dai lati e 1
sopra/sotto**; il kit dice `.popover-content { padding: 9px 14px }` (bootstrap.min.css).
Corretto su tutte e quattro le varianti: **9/14/9/14**, bolla 140×118.

> **Un valore che il kit stesso dichiara di prova non è una misura.** `core.css` ha
> `.popover-content { width: 140px /* test */ }`. La larghezza **non** è stata toccata: il
> commento accanto al numero è parte del dato.

**«è normale qui il bg bianco?»** — no. Il kit non dichiara **nessun** background su
`.object-related` (core.css 10995-11030: solo `padding-left: 1.5rem`, il `::before` con la
freccia, e `border-radius: 4px` sul link). In Figma erano due fill `#ffffff` **letterali, non
legati** — la firma di uno sfondo messo a occhio. Tolti su entrambe le varianti.

**«colore errato» su `.atom/pagination/item`** — e i colori erano **tutti giusti**: `#46474a`
di default, `#ffffff` su hover e active, `#909194` disabled, esattamente le regole
`.pagination-wrap .pagination > li > a`. Il difetto è **geometrico**, e si vede meglio di
quanto si legga: `border-radius: .5rem` = 8 c'era su hover e active e **mancava su default e
disabled**, e il padding era `5/12,5` invece di `6`. Corretti tutti e quattro; l'altezza torna
32 su tutti (era 30 su due), che era l'incoerenza fra fratelli sotto il sintomo.

> **Un commento indica dove guardare, non che cosa è rotto.** «Colore errato» su un elemento i
> cui colori sono corretti al pixel non è un commento sbagliato: è un occhio che ha visto una
> differenza e l'ha attribuita al primo candidato. La differenza c'era — due stati su quattro
> senza raggio — e sta a chi misura trovarne il nome.

---

## Centoventunesimo (06/08): il boxed, e le tre domande dentro un commento solo

«colori sbagliati. Mancano gli altri "concept" e le varianti chiaro e scuro» su
`.building-blocks/advantage-detail-spec/boxed`. Tre affermazioni, tre esiti diversi.

**«Colori sbagliati» — sì, e di tre cose insieme.** Il kit dice
`border: 1px solid rgba(0, 0, 0, 0.5)` (core.css:11629); Figma aveva `1px #1A1C1E`, **opaco** e
**OUTSIDE**. Tre differenze in un campo solo: il colore (nero pieno, non il grigio del testo),
l'alfa (50%, che il file non aveva su nessun bordo) e l'allineamento — il kit è `border-box`
(bootstrap.css:1070), quindi il bordo sta **dentro** la scatola.

**«Le varianti chiaro e scuro» — è un token, non due varianti.** `.mode-dark` porta lo stesso
bordo a `rgba(255,255,255,0.5)` (core.css:11655). Creato **`display/border-translucent` nella
collection `Theme`** — nero 50% in `light`, bianco 50% in `dark` — e legato allo stroke. Il
tema è un asse che questo file ha già: chiedere due varianti sarebbe stato chiedere di
duplicare a mano ciò che un modo risolve da sé.

> **Non è `text` al 50%.** La scorciatoia comoda — legare al token del testo e mettere opacità
> 0,5 — dà `#1A1C1E@0.5`, che su bianco rende `#8D8E8F` contro il `#808080` del kit. Tredici
> livelli, invisibili da soli e sbagliati lo stesso: il kit dice **nero**, e un token che
> significa «il testo, sbiadito» significa un'altra cosa anche quando il pixel quasi coincide.

**«Mancano gli altri concept» — non esistono.** Nessuna regola `.concept-a` o `.concept-b`
tocca questo elemento: il boxed rende identico nei due, e la differenza che si vede in pagina è
del contenitore. Verificato con una ricerca sulle regole, non a vista.

**E la parte che non ho toccato, dichiarata invece che risolta**: `fill 1`, `fill 2`,
`myposte-bacheca-lg` e `-sm` hanno sfondo `#F2F8FF` e raggio **16**, e il kit non dichiara né
sfondo né raggio 16 per questo elemento — **non hanno controparte**. È la stessa divergenza già
scritta nel template Code Connect (punto 1), e ritirarle o riancorarle è una decisione, non una
misura. Scritta nella descrizione del set perché la prossima persona non debba rifare la
ricerca per scoprire che non c'è niente da trovare.

---

## Centoventiduesimo (06/08): «perché quadrati?» — 52 rettangoli dietro altrettante pillole

Il commento cadeva sull'etichetta di un `button/default/on-light` in Abstract. La prima lettura
è stata sbagliata e vale la pena dirlo, perché era pulita e plausibile: **il `cornerRadius`
della radice di tutte le famiglie bottone è `0`**, e per un momento è sembrato che l'intera
famiglia rendesse squadrata contro il raggio 30 del kit.

> **Il raggio non sta dove sta il nome.** La radice del componente è un contenitore
> trasparente; la pillola è il figlio `wrap`, con `cornerRadius: 999`. Leggere il raggio sulla
> radice dà `0` per **tutte** le famiglie, ed è la misura giusta di un nodo che non è quello che
> si vede. Prima di attribuire un valore a una famiglia, guarda **quale nodo dipinge**.

Il difetto vero è a valle: **60 istanze** di `button/default/on-light` portavano un **fill sulla
radice** — 44 blu, 16 bianche — mentre il main la lascia trasparente. Risultato: un rettangolo
a spigoli vivi grande quanto l'istanza (168×52) dietro la pillola (166×50), che spunta agli
angoli. È esattamente ciò che si vede, ed è esattamente ciò che il commento diceva.

Tolti **52**. Gli altri **8** li ha fermati la guardia, e la sua ragione era sbagliata mentre la
sua decisione era giusta.

> **`skipInvisibleInstanceChildren` fa sembrare vuota un'istanza intera.** La guardia diceva
> «nessun figlio dipinge» e concludeva che quel fill fosse l'unico colore del bottone: falso —
> i figli c'erano e dipingevano, ma il flag li nascondeva. Rileggendo con il flag **spento**, le
> otto istanze risultano `visible: false`: sono nascoste, quindi il loro fill è **inerte** e non
> c'è niente da correggere. Due errori che si sono annullati — la guardia ha protetto il file
> per la ragione sbagliata, e senza la seconda lettura avrei scritto in atto una spiegazione
> falsa di un esito giusto.

---

## Centoventitreesimo (06/08): l'ancora delle quattro varianti, e trovarla cambia la domanda

Decisione dell'utente: **cercare l'ancora prima di ritirare**. Trovata per tutte e quattro, e
non è quella che il nome delle varianti suggeriva.

**`fill 1` e `fill 2` non sono un box pieno del kit.** Il markup che mostrano è
`cards-detailed-bg-03.html:39-46`, e usa la **stessa classe** di `stroke`
(`advantage-detail-spec advantage-detail-spec-boxed`). L'unica differenza vera: lì il valore è
`fs-medium fw-bold` **senza `text-emphasis`**, quindi nero invece che blu. Il kit distingue il
**valore in evidenza dal valore normale** — un booleano sul prezzo — non un fondo azzurro con
raggio 16, che per questo elemento non esiste.

**`myposte-bacheca-lg` e `-sm` sono un doppione di due famiglie che il file ha già.** Mostrano
una «Ricevuta» con icona documento su fondo azzurro; nel kit è
`box-rack bg-cyan` che contiene `ul.list-file > li.list-file-excel`
(`right-side-offcanvas-bacheca.html:129-134`, `bacheca.shtml:287` e `:373`; `.bg-cyan` è
`#F2F8FF !important`, core.css:8032). Cioè **`Box-Rack` + `list/file/item`**, entrambe già
costruite e ancorate.

> **Trovare l'ancora non conferma né smentisce il sospetto: cambia la domanda.** «Sono
> inventate?» avrebbe avuto risposta *sì* per il fondo azzurro e *no* per il contenuto, e
> nessuna delle due sarebbe stata utile. Con l'ancora in mano le domande diventano due, e sono
> di natura diversa: `fill 1|2` chiedono di **spostare una distinzione dal contenitore al
> testo** (un booleano «prezzo in evidenza»), le due bacheca chiedono di **ripuntare le istanze
> a famiglie esistenti**. Ritirare tutto in blocco, che era l'ipotesi di partenza, avrebbe perso
> una distinzione vera insieme a un doppione.

Istanze al 06/08: `fill 1` = 6, `fill 2` = 39, `myposte-bacheca-lg` = 6, `-sm` = 1 — la maggior
parte **ghost**, le vive su una page di disegno (`posteID - dashboard`). Scritto nella
descrizione del set; l'esecuzione è la prossima decisione.

---

## Centoventiquattresimo (06/08): il PDF degli asset, e il buco di copertura che scopre

L'utente ha passato **«POSTE.IT | LINEA GUIDA ASSET GRAFICI»** (COM/Digital Media, lug-26, 58
pagine) dicendo «forse ti è più chiara la questione concept a b». Lo era: chiarisce una cosa
che avevo misurato giusta e interpretato stretta. Specifiche estratte in `ASSET-GRAFICI.md`.

**Il concept è una proprietà dell'INTRO, non dei blocchi sotto.** La mia misura — «nessuna
regola `.concept-a`/`.concept-b` tocca `.advantage-detail-spec`» — era corretta e rispondeva a
una domanda più piccola di quella posta. Il documento dice che i concept sono **tre forme
dell'introduzione**, e il kit le implementa: `.concept-a` ha **44** regole CSS, `.concept-b`
ne ha **45**.

| | dove | asset | forma |
|---|---|---|---|
| Concept A | pagine prodotto e gamma | 1 | immagine in un «balloon»; cerchio celeste #F2F8FF **del componente, da non produrre** |
| Concept A PROMO | idem | 2 | balloon su desktop; a **XS** immagine orizzontale con sagoma ellittica **applicata dal componente** |
| Concept B | prodotti di maggiore rilevanza; home e landing **dentro il Banner Carousel** | 4 | multilayer, immagine ancorata al vertice **basso-sinistro** |

**Il buco**: il kit ha **6 pagine concept-a** (`a01`…`a06-promo`) e **5 concept-b**
(`b01`…`b05`); in Figma le quattro famiglie `hero/scheda-prodotto/*` sono ancorate **tutte** a
`.content.display-pop.concept-a`. **Concept B e Concept A PROMO non hanno famiglia.** E non
sono varianti di colore: misurato sul DOM, il concept B ha fondo `#EEF0FF`, un `::after` alto
29, padding `24/0/16/0` a xs contro `40/0/40/0` da sm, e altezza **572 a xs contro 370 a sm**.

> **Una misura corretta può rispondere alla domanda sbagliata.** «Nessuna regola concept tocca
> questo elemento» è vero e chiude la questione *per quell'elemento*; il commento però
> riguardava la **tavola**, dove i concept sono l'asse che manca un piano più su. Il pin dice
> dove guarda l'occhio, non a quale livello dell'albero sta la causa — e quando la risposta è
> «qui non c'è niente», vale la pena chiedersi se la cosa cercata stia *sopra*.

Tre fatti che il documento aggiunge e che nessuna sonda avrebbe trovato, perché **non stanno nel
DOM**: la **nomenclatura** dei file
(`<nomeComponente>-<nomeAsset>-<descrizione>@<scala>.<estensione>`), le **dimensioni e le aree
focus** di ogni asset di ogni card, e il fatto che l'**area focus** sia una porzione dichiarata
dell'immagine — «sempre visualizzata, in qualsiasi breakpoint». Quest'ultimo risponde ai due
commenti sulle foto: l'inquadratura non è una scelta libera dove il documento la dichiara.

> **Non tutta la verità del kit è nel kit.** Il metodo di questo progetto dice «verità = DOM
> renderizzato», ed è giusto per ciò che il browser rende. Le misure degli asset descrivono
> quello che il grafico deve **produrre**: il kit le assume e non le dichiara, e nessuna sonda
> le avrebbe mai viste. La regola resta valida con un confine dichiarato — dove il DOM
> contraddice il documento, vince il DOM.

---

## Centoventicinquesimo (06/08): carousel ⇄ intro Concept B, e le due metà dello stesso buco

L'utente: «occhio alla differenza fra il carousel della home e le intro concept b, dovrebbe
essere spiegata (e comunque desumibile dal kit)». Lo è, e il discriminante è **su quale nodo
sta la classe `concept-b`**.

- **Intro di scheda**: `div.content.display-pop.concept-b…#content-abstract` › `div.content-wrap`
  (plain). Il guscio ha padding `24/0/16/0` a xs e `40/0/40/0` da sm, sfondo `#EEF0FF`, e un
  **`::after` alto 29**.
- **Slide del carousel**: `div.hero-h-scroll-element` › `div.content-wrap.concept-b.content-bg`.
  Nessun `.content`, padding `16/0/32/0` a ogni larghezza, sfondo pieno, **nessun `::after`**,
  e cinque slide per include.

Dentro, la composizione è identica. Le altezze quasi coincidono a md e lg (470 contro 470,19) e
divergono a xs e sm: **è solo il padding del guscio a farlo.** Tabella completa in
`ASSET-GRAFICI.md`.

### E le due metà si sono chiuse a vicenda

Cercando il discriminante ne è uscito un altro: **il valore in evidenza è una firma del
concept.** In `scheda-concept-a05-boxed` il prezzo è `fs-medium fw-bold mb-0 **text-emphasis**`
(blu, ×3); in `scheda-concept-b04-boxed` è `fs-medium fw-bold mb-0` (×3), e nel carousel lo
stesso, ×9.

Che è **esattamente** ciò che le varianti `fill 1` e `fill 2` di
`.building-blocks/advantage-detail-spec/boxed` avevano il prezzo **nero** per rappresentare
(atto 123). Le due voci aperte — «quattro varianti senza controparte» e «Concept B non ha
famiglia» — sono **la stessa lacuna vista dai due lati**: qualcuno aveva modellato il Concept B
come uno stile del *contenuto*, perché il *contenitore* non c'era.

> **Due anomalie che si spiegano a vicenda non sono due voci di backlog.** Trattarle separate
> avrebbe prodotto due lavori sbagliati: ritirare `fill 1|2` come inventate (perdendo la
> distinzione A/B) e costruire il Concept B senza accorgersi che la sua firma sul contenuto era
> già lì, modellata male. La prova che sono la stessa cosa non è un ragionamento: è che il
> **valore nero** compare in tutte e tre le fonti — b-boxed, carousel, e le varianti `fill`.

---

## Centoventiseiesimo (06/08): il boxed rifatto sull'asse giusto, e il censimento che lo autorizza

Decisione dell'utente: **booleano sul valore**. Prima di scriverlo, il censimento di **tutte** le
forme interne della pillola nel markup del kit — e ne sono uscite **due**, che differiscono per
**una classe sola**:

| forma | esemplari | dove |
|---|---|---|
| `fs-small fw-regular` + `fs-medium fw-bold` **`text-emphasis`** | **3** | `scheda-concept-a05-boxed` (Concept A) → valore **blu** |
| le stesse due classi **senza** `text-emphasis` | **15** | `cards-detailed-bg-03`, `content-hero-00` (le 5 slide del carousel), `scheda-concept-b04-boxed` (Concept B) → valore **nero** |

Diciotto esemplari, due forme, zero eccezioni. `value-emphasis` è quindi **la firma del
concept dell'intro che contiene la pillola**.

Fatto: asse `value-emphasis = True | False` sul set, clone di `stroke` col prezzo legato a
`text`, **45 istanze ripuntate** con `swapComponent` (0 errori), `fill 1` e `fill 2` rimosse a
zero istanze, e con loro la property rimasta orfana `has-small-text`. Il set passa da 5 varianti
disomogenee a **4**, di cui due sono la stessa pillola nei due concept.

> **Il censimento non serviva a decidere: serviva a sapere quanto della variante buttare.**
> `fill 1` portava una cosa vera (il valore nero) e due inventate (fondo `#F2F8FF` con raggio 16,
> `Call Icon`). `fill 2` portava anche i **pesi scambiati** — etichetta `16/24 Bold`, valore
> `14/20 Regular` — e quella forma **non compare in nessuno dei 18 esemplari**. Senza contarli
> avrei tenuto lo scambio «per prudenza», che è il modo in cui una libreria accumula varianti
> che nessuno sa più giustificare.

Resta aperto e dichiarato: `myposte-bacheca-lg` e `-sm` non appartengono a questa famiglia — nel
kit sono `box-rack bg-cyan` con dentro `ul.list-file > li.list-file-excel`, cioè **Box-Rack +
list/file/item**, entrambe già costruite. Da migrare con `swapComponent`, 7 istanze.

## Centoventisettesimo (06/08): `hero/intro`, e le due posizioni che una variabile per modo non sa portare

Costruita la famiglia che mancava. `hero/intro` **12357:2958**, page Section, sezione
Abstract, colonna `intro-concept` (12359:16698) con il set e le **4 colonne di anteprima
per modo**. Chiude il buco più grande del censimento: **Concept B e Concept A PROMO non
avevano famiglia**, e le quattro `hero/scheda-prodotto/*` — ancorate tutte a
`.content.display-pop.concept-a` — modellavano **solo la colonna del testo**, cioè metà
componente. Non hanno immagine: nessuna.

Misure: `scratchpad/kit-misure-concept.md`, **11 pagine × 5 larghezze**
(`sonda-concept.mjs` → `concept.json`, lettura con `leggi-concept.mjs`), più gli
screenshot d'elemento e il campionamento pixel della sagoma.

### Gli assi, e i due che non lo sono

`concept` (a · a-promo · b) × `breakpoint` (**xs | sm-md-lg**) = **6 varianti**.

- **`mode-promo` non è di Concept A.** Il kit lo mette su `a06` (concept A) *e* su
  `b05` (concept B): è un modificatore che si incrocia coi concept, e il nome delle
  pagine — `a06-promo` — dice il contrario. Le 11 pagine sono 11 punti di una griglia
  3×5, non 11 componenti.
- **`contenuto` è uno SLOT, non un asse.** `base · elenco · elenco-np · tabella ·
  boxed` sono cinque riempimenti dello stesso `.abstract-advantage`. Come asse
  costerebbe **30 varianti**; come slot costa zero. È la gerarchia del progetto —
  modo prima di slot prima di variante — applicata al primo caso in cui lo slot vince.
- **Due bande di breakpoint, non quattro.** La variante serve solo dove cambia la
  *struttura*: a xs le colonne si impilano, e in A l'immagine sta **sopra** il testo
  mentre in B sta **sotto**. Nel kit è l'ordine nel DOM (A usa `push`/`pull`, B no) —
  un fatto che non si vede in nessuna proprietà CSS dell'elemento ancorato.

### Il difetto che ha deciso la forma: una variabile per modo non lega una posizione

Figma lega dimensioni, padding, gap, raggio, visibilità, testo. **Non lega `x` e `y`.**
E in Concept A col breakpoint cambiano due posizioni: il pallone sale di −75,6 / −50 /
−100 / −100, e il cerchio celeste si sposta di +20 / +40 / +40 / **−10**. Con la
partizione dei valori sarebbero servite **quattro** varianti per concept, cioè dodici.

La costruzione che le evita: **ancorare il portatore a una y costante negativa e far
scendere il contenuto con un padding per modo**, che è positivo a tutti i modi.
`pic-holder` sta a `y = −120` con `paddingTop` legato a `component/hero/picture/a-offset`
(44,4 · 70 · 20 · 20); `circle-holder` sta a `y = −60` con
`component/hero/picture/a-circle-offset` (80 · 100 · 100 · 50). Le due costanti sono
scelte perché **nessun offset risulti negativo**: se lo fosse, la conversione non
esisterebbe. È scritto nella descrizione del set e in quella delle due variabili, perché
chi tocca quelle due `y` sposta l'immagine a tutti i breakpoint insieme.

> **Il carrier preferito non è sempre disponibile, e la differenza non è di gusto: è di
> cosa l'API sa legare.** La gerarchia «modo prima di variante» vale finché il valore da
> portare è di un tipo che il modo sa portare. Dove non lo è, la scelta non è fra due
> carrier ma fra **sei varianti con una conversione** e **dodici senza**. Il costo della
> conversione è che va documentata; il costo delle dodici è che ogni correzione dal kit
> si paga dodici volte — la lezione di `button/href`, in una forma nuova.

### Quello che si vede non è l'elemento: è la sua ombra

La sagoma ellittica in fondo all'immagine a xs (Concept B e A PROMO) è fatta di due
pseudo-elementi **trasparenti**. L'unica cosa che rende è la loro `box-shadow` senza
sfocatura né spread, cioè una **copia solida bianca** spostata di (−90, +56) e (+180, +56).
Leggendo i numeri dell'elemento — `412,5 × 100`, raggio `0/0/50%/50%`, `bottom: 0` — si
descrive con precisione **una figura che non c'è**, e ogni aritmetica costruita sopra
torna e sbaglia: ne ho fatte tre.

L'ha chiusa lo screenshot, e poi il **campionamento pixel** (`campiona-ellissi.mjs`, con
i due pseudo isolati uno per volta): per ogni `x`, la prima `y` bianca dall'alto. La
curva è entrata in Figma **come vettore, dai numeri misurati**, non come forma dedotta —
76 punti ogni 5px, con `constraints` `SCALE`/`MAX` perché nel kit è il 110% della
larghezza e un'altezza fissa.

> **Quando l'aritmetica di una figura torna ma la figura non si vede, non è
> l'aritmetica che va rifatta: è la domanda «che cosa dipinge».** Un elemento
> trasparente con un'ombra piena è la forma più pura del caso — tutte le sue misure
> sono giuste e nessuna è la figura.

### Fatti del kit da non ri-derivare

- **In Concept A l'immagine non occupa spazio**: da sm in su la sua colonna è alta **1px**
  e la sezione ha `overflow: visible` (il pallone sborda sopra e sotto). In Concept B la
  colonna è alta davvero (`min-height` 290/356), la riga è `align-items: stretch` e la
  sezione ha `overflow: hidden`. È la differenza strutturale fra i due concept, e **non
  si vede guardando l'immagine: si vede guardando la colonna.**
- **Concept B vincola l'ALTEZZA** (270/370/470) e la larghezza segue in proporzione
  all'asset: 580×470 a 370 di altezza fa 456,59, e 940×471 a 270 fa 764,16.
- Il `<picture>` cambia **file** col breakpoint. Il PDF chiede 4 asset per Concept B; il
  kit ne serve **due** — la banda `≥1200` e la `≥768` puntano allo stesso file in tutte e
  cinque le pagine b — e il background `svg` **non è mai usato**: `.picture-pattern` è
  commentato via nel markup di tutte e cinque.
- Il cerchio celeste di Concept A è `bg-circle-source.png` su `picture::before`, 570×570
  naturali resi 340/375/500/**530**: **è del componente, non dell'asset**.
- L'onda bianca in fondo a Concept B (`::after`, 29px) non è scalata: è un pattern
  3300×100 **centrato a dimensione naturale** e ritagliato dalla sezione. A xs
  `background-image: none`, quindi non c'è.

### Due letture corrette per strada

- **`x` e `y` del DOM valgono solo se la pagina non scorre.** Le pagine concept a xs
  rendono un'immagine larga 767 e la pagina **scorre in orizzontale**: `row.x` esce −17,
  −71, −332 su tre pagine diverse. Ci avevo costruito sopra la regola «l'immagine di
  Concept B è ancorata al bordo destro del viewport», che è **falsa**: è `left: 12px`
  sulla colonna, e il bordo destro ci finisce per l'aritmetica dell'asset. Le
  **larghezze** restano vere in entrambi i casi, ed è con quelle che si ricostruisce.
- **`component/abstract/hero-heading/line-height` era sbagliata a xs e sm**: 36 dove il
  kit rende **42** (`28px/42px` su tre pagine diverse, `#content-abstract h1`).
  Corretta. Zero consumatori, quindi zero rischio — ed è anche il motivo per cui nessuno
  se n'era accorto.
- La spartizione **7/5** delle colonne non è una proprietà del concept: 3 pagine A e 1 B
  usano `col-lg-6` per il testo, `b05` usa 6/6. È un override d'istanza, ed è dichiarato.

### Resta

Le quattro `hero/scheda-prodotto/*` hanno ora la nota di superamento e **zero istanze**;
il loro contenuto `.abstract-advantage` va portato in building block riusabili — che sono
i riempimenti dello slot — **prima** di ritirarle. E lo slot `Advantage` è vuoto: la
famiglia rende oggi come `base`.

## Centoventottesimo (06/08): i riempimenti c'erano già, e la CTA era nel genitore sbagliato

La voce «estrarre i cinque riempimenti dello slot in building block riusabili» era da
chiudere per prima. **Non c'era niente da estrarre**: `List/Default` (family=check),
`.building-blocks/advantage-detail-spec/{contenitore,riga,boxed}` esistono, e le quattro
`hero/scheda-prodotto/*` non li contenevano — li **istanziavano**. La voce era scritta
sull'ipotesi che il contenuto fosse annegato nelle quattro famiglie; il primo dump
dell'albero l'ha smentita in una chiamata.

> **Una voce di backlog che descrive un lavoro descrive anche un'ipotesi sullo stato del
> file, e le due invecchiano insieme.** «Estrarre» presuppone che il pezzo sia dentro
> qualcos'altro. Prima di eseguire una voce, guarda se il lavoro è già fatto — è la
> stessa lezione del documento di consegne che invecchia più in fretta del file, e qui è
> costata una chiamata invece di una giornata.

### Il difetto vero, che stava altrove

Misurando `.abstract-advantage` sulle 11 pagine (`scratchpad/sonda-advantage.mjs` →
`advantage.json`) sono usciti due fatti che avevo modellato male:

1. **Il contenitore non ha padding proprio**: 0 su tutte e undici. Il rientro superiore
   lo porta l'**utility scritta per pagina** — `pt-3` = 16 (elenco, elenco-np, tabella),
   `pt-2 pt-sm-3` = **8 a xs e 16 da sm** (boxed), niente (base). Io avevo messo 8 fisso,
   che non è giusto in nessuno degli undici casi. Ora il 16 sta sul **contenuto** dello
   slot: così `base`, cioè lo slot vuoto, resta esatto senza eccezioni.
2. **La CTA sta DENTRO `.abstract-advantage`**, ed è una cella della stessa `.row` del
   contenuto: in `elenco` la riga è `col-xs-12 col-md-8` (lista) + `col-xs-6 col-md-4`
   (prezzo, `border-md-left`) + `col-xs-6 col-md-12` (bottone); in `base` la stessa riga
   contiene **solo** il bottone. Nel mio `hero/intro` il `btn-container` era un
   **fratello** del contenitore. Corretto.

> **Il markup di una pagina «senza contenuto» dice dove va il contenuto delle altre.**
> `base` sembrava il caso banale — `.abstract-advantage` con dentro un bottone — e invece
> è la prova che il bottone appartiene a quel contenitore: se fosse un fratello, in `base`
> il contenitore sarebbe vuoto e non esisterebbe. Il caso degenere è quello che disambigua.

### Tre trappole Figma, una nuova

- **Uno SLOT appena creato nasce con un fill BIANCO.** Su una board bianca non si vede;
  si è visto solo sul fondo `#EEF0FF` di Concept B, come una fascia bianca dietro la
  lista. Tutti e sei gli slot `Advantage` ce l'avevano. È la stessa forma dell'errore già
  visto sul `SLOT «Items»` del breadcrumb — **il default del tipo, non una svista di chi
  ha costruito**.
- **`findOne(n => n.type === 'SLOT')` su una variante NON trova lo slot che cerchi**: trova
  il primo dell'albero in ordine di documento, che qui è `Items` del breadcrumb. Lo slot
  si prende dal suo genitore (`adv.children.find(...)`). Due chiamate di diagnosi hanno
  letto e scritto sul nodo sbagliato prima che me ne accorgessi — per fortuna scrivendo i
  valori che quel nodo aveva già.
- **`resize()` congela il modo**, di nuovo: `primaryAxisSizingMode = 'AUTO'` messo *prima*
  di una `resize()` non sopravvive, e il contenuto dello slot è rimasto alto 50 con dentro
  250px di roba. Va rimesso **dopo**. È già scritto in `CLAUDE.md` dall'01/08 e l'ho
  rifatto lo stesso.

### E una lettura sbagliata, corretta dal pixel

Nello screenshot ridotto le voci della lista sembravano **blu**, e stavo per aprire una
voce su `List/Default`. Campionando il pixel: **`#1a1c1e`**, esattamente il colore del
kit (`rgb(26,28,30)` su fondo chiaro, bianco su `mode-dark`, 18px/24px su tutte e tre le
pagine elenco). Il main lega `color/neutral/10` e ha `link=no` su tutte e tre le voci: era
corretto.

> **Uno screenshot ridotto non è una misura di colore.** Il ricampionamento mescola il
> testo col fondo e sposta la tinta quel tanto che basta a renderla plausibile. La stessa
> immagine, letta al pixel, dà la risposta opposta — e costa una riga di script.

## Centoventinovesimo (06/08): il blocco di testo, e la collection che non avevo pinnato

Chiusa la voce «altezza di Concept A a lg: 341 contro 365». La differenza non stava
nell'immagine: stava nel **blocco di testo**, e si è scomposta in quattro spaziature
misurate voce per voce (`scratchpad/sonda-blocco-testo.mjs`, a04-base e b05-base × 4
larghezze). Risultato: **±1,19 su tutti e quattro i modi**, e **0 a lg**.

| il kit | xs | sm | md | lg |
|---|---|---|---|---|
| `h1` margin-top | 0 | 0 | **24** | **24** |
| `h1` / `.abstract-subtitle` margin-bottom | 8 | 8 | 8 | 8 |
| `.btn-container` margin | 16/0/**8**/0 | 16/0/0/0 | id. | id. |
| `.btn` margin · altezza | 8/8 · **36** | 8/8 · **36** | 8/8 · **52** | 8/8 · 52 |
| riga del breadcrumb | 0 (nascosta) | 0 | 34,19 | 33 |

> **In un contenitore `block` i margini collassano, e in auto-layout no.** Il
> `margin-top: 24px` dell'`h1` a md+ **esce da `.abstract`** — che non ha né padding né
> bordo — e sposta in giù l'intero blocco: nel DOM `.abstract` è alto 108 e comincia 24
> più sotto della colonna. Chi legge solo le altezze non vede quei 24 da nessuna parte, e
> chi li rimette come `itemSpacing` li mette nel posto sbagliato. In Figma sono un
> **padding-top sul contenitore**, legato a `component/hero/heading/margin-top` (0·0·24·24).

Corretti anche: il gap fra breadcrumb e riga (era 16, il kit ha 0 più gli **8 di
`padding-bottom` del `.breadcrumb` stesso**), il gap fra `.abstract` e
`.abstract-advantage` (era 16, il kit ha 8 — il `margin-bottom` del sottotitolo che
collassa fuori), i due margini da 8 del `.btn` dentro `.btn-container`, e gli **8 in più
sotto il bottone che il kit mette solo a xs**. Il bottone è passato a
`component/button/group/responsive-size` — `xs·xs·default·default`, cioè `.btn-responsive`
letto dal modo, che è l'idioma già in uso nel file.

### Il difetto era mio, e stava in una collection non pinnata

Prima delle correzioni il conto tornava a md (−1,19) e **non** a lg (+8). Un delta che
compare a un solo breakpoint non è una spaziatura sbagliata: è un valore che a quel
breakpoint **cambia carrier**. `component/abstract/subtitle/{font-size,line-height}` è
letterale a xs·sm·md e a lg diventa un **alias** verso la collection `Typography Variant`
(`default` 20/28 · `pop` 24/36). Le mie anteprime pinnavano **una sola** collection —
`Responsive` — quindi a lg rendevano `default` dove il kit rende `pop`: 56 di sottotitolo
invece di 72, cioè esattamente gli 8 che avanzavano più i 16 della seconda riga.

Tutte e undici le pagine concept portano `display-pop` sul `.content`, quindi «pop» non è
una scelta di contesto ma **una proprietà di questa sezione**: pinnata sul **set**, oltre
che sulle quattro anteprime.

> **Un'anteprima per modo copre i modi della collection che hai pinnato, e mente su tutte
> le altre.** È la trappola del «modo esplicito sta sul SET» in forma composta: quando un
> token semantico **cambia carrier a un breakpoint** — letterale sotto, alias sopra — la
> collection di destinazione entra nel rendering solo lì, e l'anteprima che non la pinna
> sbaglia **solo a quel breakpoint**. La firma dell'errore è proprio quella: non un delta
> costante, ma un delta che compare a un modo solo.

## Centotrentesimo (06/08): «Deprecati», e perché non è una cancellazione

Le quattro `hero/scheda-prodotto/{base,elenco,boxed,tabella}` sono state **ritirate nella
sezione «Deprecati»**, non cancellate. La convenzione è quella scelta dall'utente, e
chiude due voci aperte insieme: il ritiro delle quattro e l'esistenza della sezione.

**Due diligence prima di muoverle**, con lo strumento che vede i ghost
(`getInstancesAsync` per variante, non `findAllWithCriteria`):

| | varianti | istanze | componenti che istanzia |
|---|---|---|---|
| `base` | 3 | **0** | breadcrumbs, button/default/on-light |
| `elenco` | 3 | **0** | + `List/Default`, `advantage-detail-spec/contenitore` |
| `boxed` | 3 | **0** | + `advantage-detail-spec/boxed` |
| `tabella` | 3 | **0** | + `advantage-detail-spec/riga`, button/text/on-light |

Zero istanze su tutte e quattro, ghost compresi. E **niente di unico**: tutto ciò che
contengono sono istanze di componenti che vivono per conto proprio. Quello che si perde
muovendole è solo l'**assemblaggio**, cioè le tre righe di griglia Bootstrap che dispongono
lista, prezzo e bottone — e quella non è una famiglia del kit.

> **La regola dell'ancora vale anche al contrario, quando si è tentati di *costruire*.**
> I cinque «riempimenti» sembrano cinque componenti da fare. Cercandone l'ancora si trova
> `.row` + `col-xs-12 col-md-8` — cioè **griglia Bootstrap**, che l'estrattore delle ancore
> scarta apposta come utility. Modellarli sarebbe inventare cinque famiglie che il kit non
> ha; il posto giusto di quell'informazione è la descrizione del contenitore e il backlog,
> ed è dove l'ho messa. Letta per intero dal markup: **solo due dei cinque rifluiscono**
> (`elenco` e `boxed`), e tutti e due allo stesso taglio, md.

### Perché una sezione e non `remove()`

Un main cancellato non si può ri-ancorare — è la regola «non riesumare i ghost», vista dal
lato di chi sta per crearne uno. Finché la library è pubblicata, un componente che sparisce
si porta dietro le istanze di chi la consuma da fuori, e questo file non sa chi siano.
«Deprecati» è la forma reversibile della stessa decisione, e dice a chi apre il file
*perché* quei quattro sono lì: la sezione porta in testa la nota, non solo il nome.

**La sezione va in coda alla fila, non in ordine alfabetico** — eccezione dichiarata, come
Foundations che va in ordine di lettura. «Deprecati» fra «Carousel servizi» e «Footer» si
leggerebbe come materiale vivo. Cancello ripassato dopo lo spostamento: partenza `(0,0)`,
gutter **200 × 9**, zero sovrapposizioni, zero materiale sciolto, nessuna sezione vuota,
margine 80 su tutti e quattro i lati.

> **Le chiamate al Plugin API sono transazionali, e una riga sbagliata in fondo annulla
> tutto quello che c'era sopra.** Un `sez.setSectionContentsHidden` — proprietà che non
> esiste — ha fatto fallire l'*accesso*, e la sezione creata, il frame, la nota e i quattro
> spostamenti sono spariti insieme a lui. Il rapporto successivo diceva «sezione non
> trovata», che è la stessa risposta che darebbe se non l'avessi mai creata. **Un rollback
> silenzioso e un no-op sono indistinguibili dal risultato**: dopo un errore, rileggere lo
> stato prima di ri-eseguire, sempre.

## Centotrentunesimo (07/08): il chip «Ricevuta», e l'annidamento che si inverte

Chiusa la voce «migrare `myposte-bacheca-lg/-sm` su Box-Rack + list/file/item». Le due
varianti stavano dentro `.building-blocks/advantage-detail-spec/boxed`, dove non c'entrano
niente: il `boxed` è **un riquadro col bordo e due righe di testo**, quelle due erano
**una pillola azzurra piena con icona e una sola etichetta**. Nessuna proprietà in comune
oltre al raggio 8.

### Che cosa rende davvero il kit

`bacheca.shtml:283`, e identico in `right-side-offcanvas-bacheca.html:128` e `:213` e in
`pills-light-genericform-tile.html:738`:

```html
<div class="box-rack bg-cyan inline-block m-0 mt-1 py-2 pe-5">
  <div class="box-body"><ul class="list-file list-black m-0">
    <li class="list-file-excel"><a href="#">Ricevuta 2</a></li>
  </ul></div></div>
```

Misurato dal DOM a 375·768·992·1200: **162,23 × 46 a tutte e quattro**, nessuna regola
responsive. Padding `8/32/8/16` (`py-2 pe-5` più i 16 di `.box-rack`), fondo `#F2F8FF`,
raggio 8, hug perché `inline-block`. Il titolo è un `<a>` 16/24/400 **#1A1C1E** senza
sottolineatura, con `padding-left: 35` = 24 di icona più 11 di distacco.

> **La stessa coppia di classi, annidata al contrario, è un altro componente.** In
> `list/file/item` il `.box-rack` sta **dentro** il `<li>` — riga a tutta larghezza, padding
> 16, titolo blu, bottone di download. Qui il `.box-rack` **avvolge** la `<ul>`. Non è una
> variante da aggiungere a quella famiglia: nessuna variante può invertire un annidamento.
> Costruito `box-message/rack/file` **12377:10458** (page Containment, sezione Boxes), che
> torna al pixel: 16+24+11+79,23+32 = 162,23 e 8+30+8 = 46.

> **Stessa classe, due glifi: decide l'antenato.** `li.list-file-excel a` prende
> `076a-description-m-primary33` — il documento **blu** — ma dentro `.list-file.list-black`
> (core.css:11093-11140) prende `076a-description-m`, il **nero**. La descrizione di
> `.icon/link/document` citava `bacheca.shtml:285` come markup di produzione del glifo blu:
> quella riga rende il nero. Corretta.

### Il conto

7 istanze migrate con `swapComponent` (6 `-lg` e 1 `-sm`), testo «Ricevuta 2» rimesso con
una traversata **fresca** — lo swap rigenera gli id annidati. L'unica `FILL` è tornata
**HUG**: il kit è `inline-block`, non si stira mai. Poi le due varianti sono state rimosse
con la guardia «zero istanze residue», e il set `boxed` è passato da 4 varianti a **2**,
cioè esattamente ciò che il kit distingue: una classe e un booleano.

> **`myposte-bacheca-sm` non aveva un'ancora affatto.** Le tre occorrenze del kit portano
> classi **identiche** e rendono 162,23 × 46 a ogni larghezza: la «versione piccola» era
> inventata. Non serviva confrontarla col grande — bastava contare le rese: **una**.

Osservazione minore, verificata su un glifo solo: lo sprite del kit
(`076a-description-m.svg`) **non dichiara `fill`**, quindi rende `#000000`, mentre il main
remoto della library disegna `#1a1a1a`. Ventisei valori su un canale, invisibili in pratica;
e siccome le icone vengono sempre dalla library esterna, è una cosa da **segnalare a chi la
possiede**, non da correggere qui.

## Centotrentaduesimo (07/08): gli sfondi di Concept B non sono colori, e l'alias che avvelena i fratelli

Chiusa la voce «il fondo editoriale di Concept B». Non era una scelta fra cinque colori:
**`bg-color-custom-0N` è un `background-image`**, un SVG **4096 × 470** con dentro un
gradiente **verticale a due stop**. Il `#EEF0FF` che avevo messo era il
`background-color` di fallback di `b05` — quello che sta *sotto* l'immagine e non si vede
mai.

| | stop 1 | stop 2 | usato da |
|---|---|---|---|
| **01** | `#4F806B` @ 0% | `#1479BE` @ **82%** | b01, b02 — `mode-dark` |
| **02** | `#EFB936` @ 0% | `#EFD601` @ 67% | b04 — `mode-light` |
| **03** | `#F4DEC7` @ 41% | `#F3EBEA` @ 100% | nessuna pagina |
| **04** | `#53BDEC` @ 10% | `#74D3F3` @ 52% | b03 — `mode-light` |
| **05** | `#E2EBEE` @ 0% | `#81BBE0` @ 100% | b05 — `mode-light` |
| **06** | `#C90E69` @ 38% | `#B42752` @ 100% | nessuna pagina |

**`background-size: cover` mappa gli offset sull'altezza della sezione**: su una sezione
molto più stretta in proporzione di 4096×470 la scala la detta l'altezza. Campionato il
reso a **375 e 1200**: su b01 il gradiente arriva a `#1479be` esattamente allo 0,82 e poi
resta piatto, a tutte e due le larghezze. In Figma la stessa cosa è un `GRADIENT_LINEAR`
verticale con gli stessi stop — e a metà altezza rende `#b1d3e7` da tutt'e due le parti.

### Il carrier, e il primo stile di paint del file

Una variabile **non sa portare un gradiente**. E il file non aveva **nessuno** stile di
paint: sono i primi sei. `component/hero/concept-b/bg-01…06`, applicabili all'istanza —
che è la forma giusta, perché nel kit il fondo è una scelta **editoriale per pagina**, non
una proprietà del componente.

`mode-light` / `mode-dark` invece **non** ha bisogno di varianti: la collection `Theme` ha
già `light|dark` e una variabile `text` che alias a `color/text/default` e
`color/text/inverted`, cioè esattamente il `#1a1c1e` / `#fff` del kit (core.css:166-199).
Titolo e sottotitolo sono legati lì; l'anteprima `mode-dark` (bg-01 + `Theme: dark`) rende
come `b01`.

> **I legami sui `fills` si mettono sul PAINT, non sul nodo**:
> `figma.variables.setBoundVariableForPaint(paint, 'color', v)`, e poi si riassegna
> l'array. `node.setBoundVariable('fills', v)` fallisce con un messaggio che lo dice.

### Il difetto che ha cambiato la forma della famiglia

Costruendo l'anteprima `mode-dark` la CTA diceva «Button» invece di «Acquista online» —
ma **solo a md, lg e dark**, non a xs e sm. Non era l'anteprima: era `Size` legato per
alias a `component/button/group/responsive-size`.

> **Un alias su una property VARIANTE rende dipendente dal modo il valore di TUTTE le
> altre property di quell'istanza.** Misurato: impostata `Label Text = "Acquista online"`
> mentre l'alias risolve a `xs`, a md e lg `componentProperties['Label Text'].value` torna
> **«Button»**, cioè il default del set. Il valore è memorizzato **per la variante
> risolta**, non per l'istanza — quindi la property si può impostare solo per il modo in
> cui la stai guardando. Provato in tre forme: `characters` sul nodo, `setProperties` dopo
> l'alias, e alias + etichetta **nella stessa** `setProperties`. Tutte e tre perdono il
> valore agli altri modi.

Conseguenza: `component/button/group/responsive-size` — che è l'idioma raccomandato del
file — **è inutilizzabile insieme a un contenuto per istanza**. E siccome nel kit il
`.btn.btn-responsive` è alto **36 a xs·sm e 52 da md**, quel valore ha dovuto tornare
sulla variante: `breakpoint` è passato da **xs | sm-md-lg** a **xs | sm | md-lg**, 6
varianti → **9**.

> Il prezzo è tre varianti che differiscono **per una sola property**, ed è brutto. Ma la
> struttura cambia a sm e il bottone a md: sono due tagli diversi, e con un carrier solo
> ne perdi uno. La regola del progetto non lascia scelta — *quando la fedeltà è contro la
> praticità, vince la fedeltà* — e qui il costo è tre varianti in una famiglia con zero
> consumatori esterni.

Rimisurate le altezze dopo il cambio: **±1,19 ai quattro modi, 0 a lg**, invariate. E il
bottone ora è 36·36·52·52 come il kit, con l'etichetta giusta su tutte e 13 le istanze
d'anteprima.

### Una mia affermazione da ritirare

Avevo scritto che «il background svg di Concept B è commentato via in tutte e cinque le
pagine b», e messo la cosa fra le segnalazioni da fare al kit. **È sbagliata, e confondeva
due asset diversi.** Il PDF chiede per Concept B un background `4096×470 svg`: è
**`bg-color-custom-0N`**, che c'è ed è usato da tutte e cinque le pagine. Quello commentato
via è `.picture-pattern` — `bg-pattern-abstract-0N.png`, **940×470**, un'altra cosa. La
segnalazione si ritira.

> **Due asset con lo stesso ruolo apparente si distinguono per le misure, non per il
> nome.** 4096×470 contro 940×470: bastava confrontare i numeri del documento con quelli
> dei file, e l'avevo letto solo nel markup.

E per la terza volta: **`resize()` congela il modo.** Le celle della tavolozza sono uscite
alte 10 con dentro 168px di contenuto. `HUG` va rimesso *dopo*.

## Centotrentatreesimo (07/08): il colore che nessuna proprietà del nodo dichiara

Dieci commenti nuovi sul lavoro della notte, tutti sul ramo `intro-concept`. Sei chiusi,
quattro aperti — ma il valore del giro sta in uno solo.

### `textRangeFills`, ovvero due legami di riempimento sullo stesso testo

Matteo segnala che le voci dell'elenco «dovrebbero essere nere». Ogni lettura dell'API
diceva che **lo erano**: `fills` del nodo `#1a1c1e`, legato a `color/neutral/10` →
`color/black/10` = `#1a1c1e`; la variante istanziata `family=check … link=no`; il main
della voce, tutto nero. Il pixel diceva **`#0047bb`**. Tre diagnosi di fila sbagliate.

La causa: un TEXT può portare **due** legami di riempimento —

```
boundVariables.fills          → color/neutral/10                     (#1a1c1e)
boundVariables.textRangeFills → color/interaction/default/label/enabled (#0047bb)
```

— e **vince il range**. `node.fills` non lo mostra; lo mostra solo
`getStyledTextSegments(['fills'])`, che è la lettura che avrei dovuto fare al primo dubbio.

> **«Misura il valore effettivo, non quello dichiarato» ha un piano in più di quanto
> pensassi.** Non basta seguire l'alias fino alla primitiva: il colore di un testo può
> essere scritto **due volte, su due carrier diversi**, e quello che si legge per primo è
> quello che perde. La firma dell'errore è che l'API è coerente con sé stessa a ogni
> livello e il pixel non è d'accordo con nessuno di essi.

Censite tutte le page: la divergenza sta in **12 varianti su 14 di
`.building-blocks/list/item`** — e va in **tutte e due le direzioni**, quattro con il nodo
nero e il range blu, quattro col nodo blu e il range nero, più i due `hover` col range
fermo su `enabled`. Cioè metà dell'asse `link` e tutti gli `state` rendono al contrario di
quello che dichiarano.

### Il difetto non si corregge via API, e si sa perché

Due scoperte, in ordine:

1. **La scrittura veniva rifiutata in silenzio** perché caricavo `t.fontName`, che su un
   testo con intervalli può essere `figma.mixed`. Con `getRangeAllFontNames(0, len)` e un
   `loadFontAsync` per ciascuno, `setRangeFills` attecchisce. **Le 27 voci dentro
   `hero/intro` sono ora `#1a1c1e`**, verificate in call separata.
2. Sulle **varianti del set** la stessa identica scrittura **viene annullata**: riportata
   riuscita nella call, e alla rilettura in una call pulita i 7 nodi divergenti sono
   ancora lì e rendono `#0047bb`. Provate `setRangeBoundVariable` (che lancia),
   `setRangeFills` con paint legato, e la stessa cosa isolata in una call sua: identico.

> **Una verifica che condivide la call con la scrittura non è una prova** — regola già
> scritta il 01/08, e qui è servita due volte nella stessa ora: la prima per scoprire che
> il font sbagliato fa fallire senza errore, la seconda per scoprire che sulle varianti la
> riuscita è finta.

Resta quindi da fare **a mano nell'editor**, ed è una voce di backlog con la
riproduzione dentro.

### Gli altri chiusi

- **Le varianti `sm` erano larghe 1200**: clonate da `md-lg` e mai ridimensionate. Ora 768.
- **Il prezzo era blu**: usavo `advantage-detail-spec/contenitore` con `color=accent`, ma
  in `a01-elenco` il `.price-detail` **non** ha `text-emphasis`. Passato a `color=default`.
- **Le anteprime avevano il fondo grigio** — un vezzo mio, non del kit: ora bianche, e
  **ritagliate**, così il pallone di Concept A non esce dalla tavola.
- **I 12 `boxed` dentro `hero-homepage` erano rimasti a `value-emphasis=True`**. Il
  carosello è Concept B: nel kit i 9 valori di `content-hero-00.html` sono
  `fs-medium fw-bold mb-0`, **senza** `text-emphasis`. Portati a `False`.
- **«i gradienti negli stili possono attingere a colori variabili»**: ha ragione, la mia
  nota diceva il contrario. Creati i 12 primitivi
  `color/gradient/bg-color-custom-0N/{from,to}` e legati agli stop dei sei stili. Quello
  che una variabile non sa portare è il **gradiente intero**, non i suoi stop — ed è così
  che la nota andava scritta.

> **Il legame di uno stop non passa da `setBoundVariableForPaint`**, il cui `field`
> accetta solo `'color'`: sta sullo stop, in `gradientStops[i].boundVariables.color`.

### Risolvere i commenti: ancora no

Riprovato con sei forme (`POST …/resolve`, `PUT`/`PATCH`/`POST` sul commento,
`PUT …/resolved`, `POST /v1/comments/:id/resolve`): **tutte 404**. `resolved_at` resta di
sola lettura, quindi la spunta la può mettere solo una persona nell'editor.

### Poi (07/08): l'ordine, e le due voci di resa chiuse contro il kit

Le tre varianti `sm` erano state **appese al set senza collocarle**, quindi stavano sopra
le `md-lg`: il set era illeggibile. Rimesse in griglia 3×3 — righe per concept, colonne
per breakpoint, gutter 120/160 — con un margine interno di 140/180 perché il pallone di
Concept A vive a `y = −120` e senza margine sborda **dal bordo del set**.

> **Il cancello dell'ordine vale a ogni livello di annidamento, non solo sulla page.** Il
> controllo a due livelli — dentro la section e sulla page — non vedeva questo caso, che
> sta due piani più giù: dentro il component set. Ora la verifica gira su **quattro**
> livelli (sezioni, colonne della sezione, blocchi della colonna, varianti del set) e
> misura il **render**, non la scatola: `absoluteRenderBounds` — che una `SECTION` non ha,
> e va trattata a parte.

Chiuse anche le due voci sulla resa di Concept B, misurate e non aggiustate a occhio:

- **«onda rende strana»**: era **giusta**. Il `::after` del kit a 768 rende un cuneo bianco
  **diagonale** — ritagliato dal kit e confrontato: la stessa figura. La sensazione di
  sbagliato veniva dalla foto accanto.
- **«posizione errata»** sulla foto: vera, e di **182px**. Lo scostamento dal fondo della
  colonna era **+142** dove il kit vuole **−40**. La causa: la `y` era stata calcolata con
  l'immagine a 470 (modo lg) ma il main rende al modo **xs**, dove l'immagine è alta 270 —
  e il vincolo `MAX` conserva lo *scostamento*, non la `y`. Quindi l'errore si propagava a
  tutti i modi. Ricalcolata come `y = altezzaColonna − altezzaImmagine + scostamento`, con
  8 a xs e 40 da sm.

> **Un vincolo `MAX` conserva la distanza dal fondo, e quella distanza la fissi nel modo in
> cui stai guardando.** Se il main rende a xs e tu fai i conti con i numeri di lg, il
> risultato è sbagliato **a tutti i breakpoint insieme** — ed è invisibile finché non
> confronti col kit, perché la figura *sembra* a posto.

Aggiunte infine le **cinque casistiche di contenuto** dello slot come blocchi d'esempio
(`base` · `elenco` · `elenco-np` · `tabella` · `boxed`), ciascuna con la sua ancora di
griglia. Non possono stare *dentro* le anteprime: il contenuto di uno slot in un'istanza è
read-only via Plugin API, quindi si trascinano a mano.

## Atto 134 — Il confronto visivo, e i template che il CMS chiama tali (07/08)

Richiesta dell'utente, in due tempi: «se fai un controllo visivo, gli errori sono
evidenti»; e poi, mentre il confronto era in corso, «le casistiche di intro elencate dal
kit sono **template**, quindi non è corretto usare il contenuto come esempio + slot,
bisogna poter **swappare**» e «per evitare che switchando da un breakpoint all'altro si
perdano i contenuti (comprese le immagini), devono essere inserite correttamente tutte le
**properties**».

### 1. Il confronto, e i due errori che c'erano davvero

Kit renderizzato d'elemento (`#content-abstract`) a 375·768·992·1200 su `a01-elenco`,
`a06-promo`, `b01-elenco`, contro le quattro anteprime per modo. Degli scarti che
*sembravano* evidenti a occhio, **due erano miei e uno era dello screenshot**:

- **Concept B, la foto 200px troppo in basso** a md-lg (100 a sm). Vero, e grosso: nel kit
  la foto riempie tutta la metà destra, nella board stava rannicchiata in fondo. Causa:
  l'altezza è legata a una variabile per modo (270·370·470·470) e il vincolo `MAX`
  conserva l'offset dal fondo **mentre il genitore si ridimensiona**, ma quando cresce
  l'**altezza** il nodo cresce verso il basso da una `y` fissa. Rimedio: `pic-holder` ad
  altezza **costante** (470, il massimo) ancorato in basso, auto-layout verticale allineato
  a `MAX` — la foto cresce verso l'alto e il fondo resta fermo a **qualunque** modo.
  Verificato in call separata: scostamento dal fondo della sezione 0·0·0 a sm·md·lg e 8 a
  xs, identici al kit.
- **Le voci della lista rese in blu** dove il kit dice `#1a1c1e` (§3).
- **«Il titolo e il sottotitolo a xs dovrebbero essere a sinistra»**: falso. Il computed
  dice `center` su **tutte e undici** le pagine a 375, e `start` da 768. Sembravano
  allineati a sinistra perché le due righe del sottotitolo sono lunghe quasi uguali e il
  rientro di centratura vale 6px.

> **Uno scarto misurato batte uno scarto visto, anche quando è l'occhio a chiedere il
> confronto.** Delle cinque differenze che avevo elencato guardando due PNG ridotti, tre
> non esistevano: la foto di Concept A era esatta al pixel (`daRiga` −75,6 · −50 · −100 e
> cerchio a 20,4/20 · −70/40 · −70/−10), e le altezze diverse erano **contenuto diverso**,
> non geometria diversa. Il controllo visivo serve a **scegliere dove misurare**, non a
> emettere il verdetto.

> **`scrollIntoView()` scorre OGNI antenato scrollabile, e `overflow:hidden` è scrollabile
> per programma.** La sonda del 06/08 portava l'immagine in viewport per farla decodificare
> (sono `loading=lazy`): in Concept A non succedeva niente (`overflow:visible`), in Concept
> B la **sezione stessa** restava scorsa di (89, 87) e ogni offset del contenuto usciva
> spostato di altrettanto — `.container` a `dx=−71`, cioè fuori dal suo genitore. Ci avevo
> costruito sopra una diagnosi da 89px che non esisteva. `window.scrollTo(0,0)` non basta:
> va azzerato `scrollLeft`/`scrollTop` di ogni nodo.

### 2. I cinque template, misurati e costruiti

Misura dal DOM delle celle di `.abstract-advantage > .row` su 8 pagine × 4 larghezze
(`scratchpad/sonda-allineamento.mjs` → `allineamento.json`), da non ri-derivare:

| template | celle | riflusso |
|---|---|---|
| `base` | 1× `col-sm-12` col solo btn-container | nessuno |
| `elenco` | `col-xs-12 col-md-8` lista + `col-xs-6 col-md-4` prezzo + `col-xs-6 col-md-12` bottone | **a md** |
| `elenco-np` | `col-xs-12` lista + `col-xs-12` bottone | nessuno |
| `tabella` | 4 righe `col-sm-12` + bottone | nessuno |
| `boxed` | `col-sm-12 col-md-10 advantage-specs` + nota + bottone | **a md**, solo la larghezza |

Costruito **`.building-blocks/abstract-advantage` (12415:18271)**, `template` (5) ×
`breakpoint` (xs · sm · md-lg) = **15 varianti**, nella colonna `template-advantage`
(12413:40, page Section) con le 4 anteprime per modo. Nello slot `Advantage` delle 9
varianti di `hero/intro` ora c'è un'**istanza** di `template=elenco`, e il vecchio
`btn-container` fratello è sparito: nel kit il bottone è una **cella della stessa `.row`**.

Due variabili nuove, perché sono frazioni di una riga **annidata** dentro `col-sm-7` e
quindi non stanno in `tech/grid/width/*`, che poggia sul container:
`component/abstract/advantage/price-width` (163,5 · 193 · 163,4 · 202,3) e
`component/abstract/advantage/specs-max-width` (351 · 410 · 444,6 · 541,8), **al netto del
gutter**: le celle Bootstrap misurano 12+12 in più, e senza quella sottrazione il filetto
`border-md-left` cadeva 24px troppo a sinistra.

> **Tre bande dove il riflusso ne chiederebbe due.** `elenco` rifluisce a **md**, quindi
> `xs-sm | md-lg` basterebbe — ma il `.btn-container` cambia fra xs e sm anche dove il
> template non rifluisce (a xs margine sotto 8 e testo centrato, da sm margine 0 e testo a
> sinistra). L'asse segue allora le stesse tre bande di `hero/intro`, così le due famiglie
> si accoppiano una a una. La centratura del bottone a xs resta una scelta di **pagina**
> (a01 e a06 lo tengono a sinistra, le altre lo centrano): override a mano, non asse.

Corretto per strada anche il **fratello mancante**: le tre varianti `sm` di `hero/intro`
erano state clonate dalle `md-lg`, e **clonare uno SLOT produce un FRAME** — un terzo della
famiglia aveva perso il punto d'innesto senza che niente lo dicesse. Ricreato con
`createSlot()`, che è un metodo del COMPONENT e restituisce un nodo **senza auto-layout e
con un fill bianco**: vanno rimessi tutti e due a mano.

### 3. Il blu che nessuna proprietà del nodo dichiara — dove si può scrivere e dove no

`.building-blocks/list/item` porta **due** legami di colore sullo stesso TEXT:
`boundVariables.fills` → `color/neutral/10` (#1a1c1e) e `boundVariables.textRangeFills` →
`color/interaction/default/label/enabled` (#0047BB). **Vince l'intervallo**, e si vede solo
con `getStyledTextSegments(['fills'])`.

Non è una vernice: è un **legame**. `setRangeFills` scriveva un colore che il legame
ri-risolveva subito — per questo ogni verifica in call separata mostrava il valore di
prima. Provate e scartate tre strade: `setRangeBoundVariable` non accetta il campo `fills`
(solo font/spaziature); `setBoundVariable('textRangeFills', …)` risponde *Unknown field*;
e passare `t.fills` (un proxy in sola lettura) lascia in footer il vecchio record.
Costruendo la vernice a mano e ri-legandola con `setBoundVariableForPaint`, la scrittura
**tiene sulle istanze e viene annullata sulle main dentro un COMPONENT_SET** — verificato
due volte in call separate, con le stesse sette varianti che tornano. Le 7 main restano
**da chiudere a mano nell'editor**; le 23 istanze dentro i template sono corrette, quindi
l'intro rende giusto.

> **Una scrittura che torna indietro non è un no-op: è un'altra scrittura che vince.**
> Cercare il difetto in `setRangeFills` ha bruciato tre tentativi; la risposta stava in
> `boundVariables`, cioè in un campo che nessuna delle API di scrittura nomina.

### 4. Le properties, e la prova che le properties non bastano

`Titolo` e `Sottotitolo` sono ora **TEXT property** del set `hero/intro`, riferite dai nodi
`h1` e `abstract-subtitle` di tutte e nove le varianti. Per `Voce 1…4` e `CTA` la strada è
chiusa: sono dentro **istanze annidate** che espongono già `label#…` e `Label Text#…`, ma
`componentPropertyReferences` accetta solo `visible`, `characters` e `mainComponent` —
**l'esposizione di una proprietà annidata non è scriptabile**.

Allora la domanda vera è un'altra, e si risponde con un esperimento invece che con una
regola. Istanza usa-e-getta, tre override (voce di lista, etichetta CTA, immagine),
scambio di variante, rilettura:

- override su istanze annidate: **sopravvivono** al cambio di `breakpoint` *e* di
  `template`, anche quando il percorso del nodo cambia (`row > list-check` a xs contro
  `list-check` a md-lg). Figma li ritrova **per nome**;
- l'immagine: sopravviveva **solo dopo** aver reso unica la catena. `photo` stava a tre
  profondità diverse — `col-picture > photo` a xs, `pic-holder > photo` in B,
  `pic-holder > picture > photo` in A. Normalizzata ovunque a
  **`col-picture > pic-holder > picture > photo`** (e `picture > circle-holder > circle`
  dove l'alone c'è), a geometria invariata: tutti gli invarianti riletti in call separata;
- cambiando **concept** l'override d'immagine si perde. È coerente col kit — a·a-promo·b
  usano file diversi — ma va detto.

> **La property è la garanzia, il nome è la rete.** Dove la property si può dichiarare, si
> dichiara; dove l'API non lo permette, quello che tiene l'override è **l'identità del
> percorso**, e allora l'igiene dei nomi smette di essere estetica e diventa il meccanismo.
> Il modo di saperlo non è leggere la documentazione: è scrivere un override e scambiare la
> variante.

### 5. Ordine

La colonna nuova ha portato il frame interno a 7492 e la sezione **Abstract** ne misurava
6861: il contenuto sbordava di 711 e finiva **sotto** «Applicative». Sezione rifilata a
7652×13437 (margine 80 su quattro lati) e la fila ricollocata: 10 sezioni, gutter **200**
esatto fra tutte, tutte a `y=0`, ordine alfabetico con «Deprecati» in coda.

## Atto 135 — Che cosa è un componente, e la banda che non si poteva pinnare (07/08)

Due richieste dell'utente nella stessa ora: «cerca di rendere **super chiaro** cos'è
esempio, cos'è componente, cos'è bb o atom»; e, tre volte di seguito guardando la stessa
foto, «dimensioni e posizione errate», «mi sembrava avessi sistemato la foto della ragazza,
ora è tornata errata», «niente, la sistemi ma dopo un attimo torna sbagliata».

### 1. La tassonomia, resa visibile

Il nome la porta già — in Figma un componente il cui nome inizia con `.` **non viene
pubblicato** — ma sulla tela non si vede: una colonna di anteprime e un component set hanno
lo stesso aspetto. Aggiunti, sulla sezione Abstract:

- una **Legenda** (12426:38) in testa alla sezione, con le quattro categorie, il meccanismo
  del punto iniziale e la trappola del modo di default;
- una **targa** sopra ogni blocco delle colonne `intro-concept` e `template-advantage`:
  COMPONENTE (blu) · BUILDING BLOCK (viola) · ATOMO (verde) · ANTEPRIMA (grigio) ·
  ESEMPIO/DOC (arancio), ciascuna con una riga che dice *che cosa se ne fa*;
- le **anteprime spostate prima del set**, così la prima cosa che si vede è la resa giusta.

Censimento dei prefissi: **105 pubblici, 35 `.atom/`, 21 `.building-blocks/`, 9 altri col
punto** (`.pattern/`, `.icon/`). La distinzione esisteva; mancava di essere leggibile.

### 2. «La foto torna sbagliata» — la banda che copriva due modi

Non era un difetto della foto: era il main che rende al **modo di default della collection**
(`xs`), quindi la variante `md-lg` mostrava una foto 767×270 dentro una colonna da 296.
L'utente la vedeva giusta e poi sbagliata perché **stava guardando le mie prove**: avevo
pinnato il modo, misurato, e annullato.

Il pin sulla variante si può fare, ma **vince sul pin dell'antenato** — e questo cambia
tutto. Provato con un controllo, che la prima volta mi era mancato:

| istanza dentro un frame pinnato a `md` | container |
|---|---|
| variante **pinnata a lg** | **1164** (lg) |
| variante **non pinnata** (controllo) | **964** (md) ✓ |

> **Un «non funziona» ottenuto senza un caso positivo di controllo non è una prova.** La
> prima misura diceva la stessa cosa, ma non escludeva che fosse il pin dell'antenato a non
> fare niente. Il controllo è una riga in più e cambia il verdetto da «probabile» a «certo».

Quindi pinnare congela l'istanza a quel breakpoint ovunque la si metta — accettabile **solo
se la variante copre una banda sola**. `xs` e `sm` lo erano: pinnate, e i main si leggono
senza costo. `md-lg` no. Allora **si sdoppia**: `hero/intro` da 9 a **12 varianti**,
`.building-blocks/abstract-advantage` da 15 a **20**, ogni variante col suo modo pinnato.
Verificato in call separata: **tutti e 12 i main rendono le misure della propria banda**,
identiche al kit (dx della foto 17,5 · 458 · 588,3 · 709; Concept A a −75,6/−50/−100/−100
dalla riga; Concept B col fondo a 8/0/0/0).

> **Quando una famiglia ha già un asse `breakpoint`, il modo non sta più scegliendo niente:
> sceglie il designer, prendendo la variante.** Il carrier per modo resta utile — tiene i
> numeri in un posto solo — ma la gerarchia «modo prima di variante» vale finché il modo *è*
> il selettore. Dove l'asse esiste, pinnare ogni variante alla sua banda non toglie
> flessibilità: la rende esplicita, e in più fa leggere i main.

Costo dichiarato: una banda che copriva due breakpoint ora è due varianti, e chi tocca `md`
deve ricordarsi di `lg`. In cambio, un'istanza rende la sua banda **ovunque**, anche fuori
da un frame pinnato — che prima non succedeva mai.

### 3. Le altre voci dei commenti, chiuse

- **«qui si dovrebbe usare il component button container»**: esisteva, ed è
  `button-group/default` (9187:14807), ancorato proprio a `.btn-container`. Il mio frame
  fatto a mano modellava lo stesso elemento del kit una seconda volta. Sostituito nelle 20
  varianti, con `responsive=false` (l'alias sulla property VARIANTE farebbe perdere
  l'etichetta agli altri modi, atto 132), `Size` letterale per banda, secondo bottone spento
  e **icona spenta** — nelle pagine concept la CTA non ce l'ha.
- **«questo dovrebbe essere barrato»**: vero, ed era un difetto del main
  `.building-blocks/advantage-detail-spec/riga`, non del template. Misurato sul kit
  (a03-tabella, 375 e 1200): `line-through` **orizzontale** solido `#1a1c1e`, 16/24.
- **«il testo mi sembra appiccicato ai box»**: la nota di `boxed` ha `mt-1 mt-sm-2`, cioè 8
  a xs e 16 da sm. Mancava.

> **Una regola CSS scritta per `s` non raggiunge un `del`.** Il kit ha una barratura
> elaborata — `.previous-offer s::after`, una riga ruotata di −30° — che sulle pagine
> concept **non rende mai**, perché il markup usa `<del>`. Quello che si vede è il
> `line-through` di default dell'UA; e per lo stesso motivo il `font-size: 1.25rem` di
> quella regola non si applica (16px, non 20). Modellare la diagonale sarebbe stato
> riprodurre codice morto.

> **Tre scritture di griglia annullate in silenzio.** Il set dei template aveva
> `layoutMode = 'VERTICAL'` — gliel'avevo messo io alla creazione — quindi impilava le
> varianti e ignorava ogni `x`/`y`. Non erano no-op: erano scritture che l'auto-layout
> ricalcolava via subito dopo. E un `COMPONENT_SET` **non si rimpicciolisce sotto l'ingombro
> dei figli**: la resize va *dopo* averli collocati, mai prima.

Ordine ripassato: i due set con margine esatto (180 e 100) e zero sovrapposizioni, la
sezione Abstract rifilata a **11287×13411**, la fila a gutter 200.

## Atto 136 — Il tema è dell'intro, non della pagina (07/08)

Tre correzioni dell'utente in fila, e ognuna ha spostato il bersaglio: «userei dei
**separatori più chiari**, oppure giocare con **sfondi**»; «ogni variante può essere con
background scuro e foreground chiaro, o viceversa: va gestito e **reso in anteprima**»; e
poi, subito dopo che l'avevo reso male, «intendevo il testo dell'intro **sullo sfondo
dell'intro**, non pagina nera — inoltre la **A è sempre e solo un tema**, è la **B** che ne
ha 2».

### 1. I blocchi, separati per davvero

Le pillole del giro prima etichettavano ma non separavano, e c'era già un commento del
06/08 che chiedeva la stessa cosa in generale: «sistemare le section in modo che i
componenti **pubblici** stiano in evidenza rispetto a building blocks / atomi (vale per
tutto)». Ogni blocco entra ora in un contenitore con la sua categoria: header con pillola,
filetto, corpo, e **fondo per categoria** — bianco ed elevato (ombra) per il **pubblico**,
tinta piatta per bb (viola), atomi (verde), anteprime (grigio), esempi (arancio).

### 2. Il tema, letto dal markup invece che immaginato

Il modello sbagliato era mio: avevo fatto due colonne, una su **pagina nera**. Il markup dice
altro, ed è netto:

| pagina | classi su `#content-abstract` |
|---|---|
| `a01…a06` | `content display-pop concept-a` — **niente** `content-bg`, **niente** `mode-*` |
| `b01`, `b02` | `concept-b content-bg **mode-dark** bg-color-custom-01` |
| `b03` | `… mode-light bg-color-custom-04` |
| `b04` | `… mode-light bg-color-custom-02` |
| `b05` | `… mode-light bg-color-custom-05` |

Quindi **Concept A ha un tema solo** (fondo bianco, testo scuro) e **Concept B ne ha due**,
legati al gradiente scelto: scuro ⇒ testo chiaro, chiaro ⇒ testo scuro. Le quattro anteprime
sono ora una colonna sola con **quattro righe** — A, A-promo, B `mode-dark` (bg-01), B
`mode-light` (bg-05) — e il pin di `Theme` sta sul wrapper della singola riga, non sulla
colonna.

> **Una dimensione «light/dark» non dice di chi è lo sfondo.** L'avevo applicata alla
> pagina, e il risultato — testo bianco su gradiente pallido — era illeggibile *e*
> coerente con la mia lettura. Il markup lo dice in tre parole (`content-bg mode-dark
> bg-color-custom-01`): il tema sta sulla **sezione che porta il fondo**, e dove il fondo
> non c'è il tema non esiste.

### 3. Il legame che nessuna API scioglie, sciolto

Tre commenti diversi — «questi dovrebbero essere bianchi», «questa dovrebbe essere nera ma
se la cambio mi cambiano anche tutte le altre», e le voci di lista blu — erano **una causa
sola**: le `Label` di `.building-blocks/list/item` erano le uniche, in tutta l'intro, a non
rispondere a `Theme`. Portavano due carrier in disaccordo (`fills` → `color/neutral/10`,
`textRangeFills` → `color/interaction/default/label/enabled`) e il secondo vinceva.

Nell'atto 134 avevo dichiarato la voce **non chiudibile da script**: `setRangeBoundVariable`
non accetta `fills`, `setBoundVariable('textRangeFills', …)` risponde *Unknown field*, e
`setRangeFills` viene annullato sulle main dentro un set. Era vero di tutte e tre le strade
provate, e falso della conclusione.

> **Riassegnare `characters` collassa lo stile d'intervallo su quello del nodo, e con esso
> il legame.** Due righe — leggi la stringa, riscrivila — e `textRangeFills` sparisce.
> Verificato in call separata: **zero TEXT in tutto il file** hanno ancora i due carrier in
> disaccordo. Poi le sei varianti neutre sono state legate a `Theme:text`, ed è quello che
> fa diventare bianche le voci nel `mode-dark`.
>
> La lezione non è l'API: è che **«non si può fare da script» era una conclusione tratta da
> tre tentativi che condividevano un presupposto** — che il colore d'intervallo si scrivesse
> come colore. Non si scrive: si toglie.

Chiuso di conseguenza anche l'override che avevo lasciato sulle 23 istanze: era legato a
`color/neutral/10`, cioè **nero su nero** appena il tema passava a dark. Un rimedio
applicato al posto sbagliato regge finché non cambia la dimensione che non stavi guardando.

## Atto 137 — Tre commenti che erano tre ordini di disegno (07/08)

Giro sui commenti rimasti aperti. Tre su quattro erano **z-order**, cioè la stessa classe
di difetto vista da tre punti diversi.

- **«La curvatura dovrebbe sovrapporsi all'immagine e non il contrario».** Vero: nel kit i
  due pseudo-elementi hanno `z-index: 2`. In Figma l'ordine dei figli *è* l'ordine di
  disegno, e `sagoma-ellittica` stava all'indice 0, cioè dietro. Spostata in coda nelle due
  varianti che ce l'hanno (`a-promo/xs` e `b/xs`; `concept-a` puro non ce l'ha, ed è giusto
  — il kit la mette solo su `concept-b` e su `concept-a.mode-promo`).
- **«Il testo viene tagliato dal bg».** Il cerchio celeste di Concept A ha `z-index: -1` e
  sta **dietro** al testo; da me lo copriva. La causa è più interessante del rimedio:
  nell'ordine DOM del kit la colonna immagine viene **prima** di quella del testo, e
  `col-sm-push-7`/`col-sm-pull-5` invertono la **posizione**, non l'ordine di disegno. In un
  auto-layout Figma le due cose coincidono. Rimedio: la colonna immagine diventa
  `layoutPositioning: 'ABSOLUTE'` e va all'indice 0 — fuori dal flusso, quindi la posizione
  non cambia, e in fondo alla pila di disegno. A xs non serve (l'immagine sta sopra il
  testo) e in Concept B nemmeno (lì il testo precede l'immagine anche nel DOM).

> **`push`/`pull` di Bootstrap sono un inganno per chiunque traduca in auto-layout.**
> Scambiano dove una colonna *appare* lasciando intatto **quando viene disegnata**. Un
> sistema in cui ordine e posizione sono la stessa cosa non può rendere tutti e due, e la
> differenza si vede solo dove due colonne si sovrappongono — cioè, in questo componente,
> per gli ultimi 46px di una riga di sottotitolo.

- **«Le anteprime vanno fatte con tutte le casistiche di contenuto».** Il contenuto di uno
  SLOT dentro un'istanza è read-only via Plugin API — ma **cambiare la variante
  dell'istanza che ci sta dentro è un'altra cosa**, e tiene (verificato in call separata).
  Aggiunto un blocco `anteprima — le 5 casistiche nello slot (lg)` con i cinque riempimenti
  dentro l'intro vera, invece che solo nella colonna dei template.

- **«Se sono superati li devi eliminare».** Eseguito: le quattro `hero/scheda-prodotto/*` e
  la sezione «Deprecati» sono **cancellate**. Verificato prima con `getInstancesAsync` per
  variante (che vede i ghost): **0 istanze su 12 varianti**, e dopo: zero residui e zero
  istanze orfane in tutto il file. Resta detto che la library è pubblicata e la verifica
  copre solo questo file.

## Atto 138 — Quattro commenti «di altri», e uno slot preso per un altro (07/08)

L'utente: «sono tuoi anche quelli :)». Quattro voci su famiglie che non avevo costruito io.

- **Lo slot bianco, che era un'epidemia.** «Breadcrumb con sfondo bianco» sembrava un caso;
  contate, le breadcrumb con lo slot bianco erano **17 su 29**, e in tutto il file gli SLOT
  con un fill bianco erano **24**. È la trappola nota — *uno SLOT appena creato nasce con un
  fill BIANCO* — propagata per copia. Tolti tutti: nel kit `.breadcrumb` è
  `background-color: transparent` (core.css:8893). Un solo slot con fill diverso
  (`Details`) è stato lasciato stare.
- **«Breadcrumb sbagliata»**: portava le etichette segnaposto della famiglia. Il kit di
  `vol-01.shtml` ha **due** voci — «Home privati» e «Registrazione account Poste.it» —
  scritte su label *e* title nelle due varianti `md` (a sm e xs la breadcrumb non c'è, come
  nelle pagine concept).
- **«Testo tagliato»** su `abstract/logo-Postepay+text`: il sottotitolo huggava a **367px**
  dentro un contenitore da 336, e la variante clippa. Messo a `FILL` + `HEIGHT` (a xs va a
  capo su due righe) e riportata la stringa del kit, «Semplicemente il futuro. Lorem, ipsum
  dolor sit amet.» (`brand.shtml:64`) al posto di un testo di un'altra pagina.
- **«Perché questi sono fuori dal gruppo?»**: `riga` e `boxed` stavano sulla page **Section**
  dentro un frame chiamato `heads-scheda-prodotto ligh` — cioè dentro un contenitore
  intitolato alla famiglia appena cancellata — mentre il terzo fratello, `contenitore`, vive
  su **Containment** in `Cards > Tier — Building blocks > Families > Detailed media and
  advantage`. Due terzi di una famiglia nel posto sbagliato. Ricongiunti, e i due frame
  rimasti vuoti eliminati.

> **Un contenitore prende il nome da chi ci stava dentro, e sopravvive a lui.** Il frame
> diceva «heads-scheda-prodotto» molto dopo che la famiglia scheda-prodotto era diventata
> altro, e quel nome ha tenuto due building block lontani dai loro fratelli senza che
> nessun censimento se ne accorgesse: cercavo per **nome del componente**, e i componenti
> erano giusti. Quando una cosa è nel posto sbagliato, l'indizio non è come si chiama lei —
> è **come si chiama il posto**.

> **E la trappola in cui sono caduto mentre la citavo.** `findOne(n => n.type === 'SLOT')`
> trova il **primo** slot dell'albero: su `sm/open` e `xs/open` di `abstract/vol` il primo è
> quello dell'**accordion**, e ci ho scritto sopra due etichette di breadcrumb, cancellando
> «Credit illimitati per minuti e sms» e «Costo attivazione online: …». Ripristinati dai
> valori che avevo letto *prima* della scrittura — che erano nel rapporto solo perché
> l'avevo stampato per curiosità. Lo slot si prende dal **suo genitore**
> (`istanza.children.find(c => c.type === 'SLOT')`), mai per tipo dall'alto.
>
> Il vero salvagente non è stato ricordare la regola: è stato **leggere prima di scrivere e
> stampare quello che si legge**. Un rapporto che porta lo stato di partenza è un undo.

## Atto 139 — Il carosello hero: la barra c'era, e le frecce erano invertite (07/08)

Due commenti su `hero-homepage` (3657:96423), la famiglia del carosello di home.

**Misure dal kit** (`scratchpad/sonda-hero.mjs` → `hero.json`, `home.shtml` e `banner.shtml`
× 375·768·992·1200), da non ri-derivare:

| | xs 375 | sm 768 | md 992 | lg 1200 |
|---|---|---|---|---|
| `.slick-dots` | 172×24 @ dx 50 | 310×24 @ 62 | 310×24 @ 64 | 310×24 @ 68 |
| puntino attivo | 28 largo | 46 | 46 | 46 |
| puntino spento | **16** largo | 46 | 46 | 46 |
| altezza del puntino | **13,2** | **8** | **6** | **8** |
| passo | 32 | 62 | 62 | 62 |
| frecce `.slick-arrow` | **36×36, visibili** | `display:none` | `display:none` | `display:none` |

Colore dei puntini spenti `#909194`; l'attivo ha `background: transparent` perché il
riempimento lo disegna la barra di avanzamento. L'altezza **8 · 6 · 8** è la partizione non
contigua già registrata (`core.css:7356 / :7394 / :7456`): sm e lg uguali, md diverso.

- **«Mancano le declinazioni e la barra di progresso dello slider».** La barra **esisteva
  già** come `.atoms/carousel-b` (con `.atoms/carousel-b-item` per il puntino, che ha
  perfino `state × completion` per il riempimento progressivo): semplicemente `hero-homepage`
  non la usava. Aggiunta a tutte e quattro le varianti, che sono cresciute di 31 (24 di
  barra + 7 di scarto dal fondo, misurato).
- **Le frecce erano al breakpoint sbagliato, e in modo esattamente inverso.** Il kit le
  rende **solo a xs**; in Figma stavano a lg/md/sm — e a xs mancavano. Tolte da lg/md/sm,
  aggiunta `.atoms/carousel-arrows` a xs. Al loro posto c'erano due frame `controls` con
  dentro un rettangolo chiamato **« 2024»** con un fill immagine: segnaposto mai sostituiti.
- **«Questa è rimasta come l'avevo lasciata»** sulle pillole: il testo era `#1a1c1e` su
  fondo viola, illeggibile. Non era da ridipingere — le label sono **già** legate a
  `Theme:text` e lo stroke a un token con opacità 0,5. Mancava il **pin del tema**: il
  markup della slide è `content-wrap concept-b content-bg **mode-dark**`
  (`includes-da/object/content-hero-00.html:26`). Pinnato `Theme = dark` sulle quattro
  varianti: testo bianco e bordo bianco al 50%, cioè
  `mode-dark .advantage-detail-spec-boxed { border: 1px solid rgba(255,255,255,.5) }`.

> **Un componente che «rende male» può essere completo e non pinnato.** Le tre proprietà
> che servivano erano tutte già legate al token giusto: il difetto stava un piano sopra, in
> un modo non dichiarato. Cercarlo dentro il componente — ridipingere le label — avrebbe
> prodotto un risultato identico a vedersi e sbagliato a leggersi, e avrebbe rotto il tema
> chiaro.

**Aperto, trovato per strada**: la slide del hero è `concept-b` con `advantage-specs` e tre
`advantage-detail-spec-boxed`, cioè **la stessa struttura** dell'intro `boxed` che abbiamo
appena costruito; e le varianti misurano 1281/1199/991/360 dove i breakpoint dicono
1200/992/768/375. Due voci nuove, non chiuse qui.

## Atto 140 — Le property degli slot, e la terza volta che ci ricasco (07/08)

Direttiva dell'utente: «gli slot sono uno strumento molto potente ma assicuriamoci di
usarlo correttamente: nelle proprietà si possono regolare il numero di elementi minimi e
massimi e gli elementi preferiti e ammessi».

### Che cosa il Plugin API espone davvero

Chiesto all'API invece di indovinare: `editComponentProperty` con un payload sbagliato
elenca le chiavi ammesse. Su una property di tipo SLOT sono **quattro**:

| campo | scrivibile da script |
|---|---|
| `name` | ✅ |
| `description` | ✅ |
| `defaultValue` | ✅ |
| `preferredValues` | ✅ |
| minimo / massimo di elementi | ✅ — ma dentro `slotSettings`, **non** al primo livello (⚠ vedi atto 141: qui avevo concluso di no, ed era falso) |
| «solo i preferiti sono ammessi» | ✅ — `slotSettings.allowPreferredValuesOnly`, un booleano, non una seconda lista |

Quindi la metà scriptabile è stata fatta, e per l'altra metà è stato scritto **l'intento**
dove si può scrivere.

### Fatto

- **`preferredValues` su 32 property SLOT su 37**, ricavati non da quello che immaginavo ma
  da **quello che lo slot contiene davvero**: per ogni property si raccolgono i main delle
  istanze presenti in tutte le varianti, e quelli diventano i preferiti. Le cinque rimaste
  senza sono quelle il cui contenuto è testo libero (`Modal · Body`, `Tile/Default ·
  Details`, `tile/field · Label` e `· Value`, `accordion/item · Content`): lì un preferito
  sarebbe una bugia.
- **Descrizione su ogni slot** che dice che cosa ci va, e su 12 anche **quanti** —
  `hero/intro · Advantage` esattamente 1 (le cinque casistiche sono alternative, non
  cumulabili), `breadcrumbs · Items` da 2 a 4 (misurato: 2 su vol-01, 3 sulle pagine
  concept), `tab/tab` e `toggle/group` almeno 2, e così via — **con scritto che il limite
  numerico va messo a mano nell'editor**, così chi lo imposta sa quale numero mettere.

### E la trappola, per la terza volta

Le tre varianti `lg` di `hero/intro`, nate il giro prima clonando le `md-lg`, avevano un
**FRAME** al posto dello SLOT. È la trappola già scritta due volte — *clonare una variante
che contiene uno SLOT produce un FRAME* — e non l'ho vista perché **niente la mostra**: lo
swap dell'istanza dentro continuava a funzionare, la resa era identica, e le anteprime
erano giuste. L'ha trovata il censimento delle property, cioè uno strumento che guarda il
**contratto** invece del risultato.

> **Un difetto che non cambia la resa non si trova guardando la resa.** Le tre varianti
> rendevano bene e sarebbero arrivate a un designer senza punto d'innesto: lo slot non è una
> cosa che si vede, è una cosa che si *usa*, e l'unico modo di accorgersene prima è
> interrogare la property. Il ciclo «misura → cambia → ri-misura» copre ciò che rende; per
> ciò che non rende serve un censimento del contratto, e va fatto **dopo ogni clonazione di
> variante**.

### Poi (07/08): il browser non è una scorciatoia

Domanda dell'utente: si possono impostare i limiti degli slot guidando il browser? Provato,
e casca **prima** dell'autenticazione: Chromium su `figma.com/design/…` dà
`ERR_CONNECTION_RESET` anche passando dal proxy e con QUIC disattivato; `curl` sullo stesso
URL risponde **403**. E anche se passasse, il token disponibile è un **PAT per
`api.figma.com`**, non una sessione del web app: la pagina si aprirebbe da sloggati.
Sonda in `scratchpad/prova-browser-figma.mjs`.

Chiusa nel frattempo la domanda «forse il limite sta sul NODO invece che sulla property»:
enumerate **tutte** le property leggibili di uno SLOT — non tentando altri nomi, ma
scorrendo l'intero prototipo — non c'è nessun campo di limite. C'è solo `limitViolations`,
in **sola lettura**: l'API sa dire *se* un limite è violato, non qual è. Insieme alle chiavi
respinte da `editComponentProperty`, è la conferma che il Plugin API non lo espone.

> **Due strade diverse che finiscono sullo stesso muro sono una prova; una sola è un
> sospetto.** Il payload respinto diceva «questi nomi non esistono», e l'enumerazione del
> nodo dice «non esiste nemmeno un posto dove starebbero». La seconda è quella che chiude
> la domanda, perché non dipende da quali nomi mi sono venuti in mente.

Esperimento concordato con l'utente: imposterà minimo **2** e massimo **4** sulla property
`Items` di `breadcrumbs` (6255:190657 — scelta perché ha una sola property slot, quindi la
rilettura non è ambigua), più un «ammesso» diverso dal preferito. Istantanea di partenza
registrata: la definizione ha oggi i soli campi `type`, `description`, `preferredValues`
(un valore), lo slot ha 3 figli e `limitViolations: []`. Se i limiti **compaiono in
lettura** sotto un nome non tentato, allora sono probabilmente scrivibili e vanno messi su
tutti e 37 gli slot; se restano invisibili, la conclusione è definitiva.

## Atto 141 — `slotSettings`, e un'enumerazione che enumerava solo la mia fantasia (07/08)

L'utente ha offerto la prova che serviva: «se vuoi, li imposto io su un component e te li
vai a vedere». Ha creato `provaslot` su `.backup` con **Minimum layers 1**, **Maximum
layers 3**, «Only allow preferred instances», due preferiti. Riletto dall'API:

```
slotSettings: { minChildren: 1, maxChildren: 3,
                allowPreferredValuesOnly: true,
                displayEmptyByDefault: true, stretchChildOnInsert: true }
```

Esiste, ed **è scrivibile**: provato sul suo componente (max 3 → 4 → 5), verificato in call
separata, poi rimesso a 3. Un oggetto **parziale FONDE**: scritto il solo `maxChildren`, gli
altri quattro campi sono rimasti — quindi si tocca il limite senza disturbare il resto.
`null` significa «nessun limite».

**La conclusione dell'atto 140 era sbagliata, e il modo in cui l'ho sbagliata conta più del
fatto.** Avevo mandato a `editComponentProperty` un payload con diciotto nomi candidati,
letto quali tornavano *Unrecognized*, e chiamato «chiavi ammesse» quelle rimaste. Ma quelle
rimaste erano **i miei candidati meno i respinti**: `slotSettings` non era fra i candidati,
quindi non poteva comparire né fra gli ammessi né fra i respinti. E `minChildren` — il nome
giusto — l'avevo pure provato, **al primo livello**, dove infatti non esiste: la risposta
«non riconosciuto» era vera della posizione, non del campo.

> **Un'enumerazione per esclusione enumera l'insieme da cui parti.** Chiedere all'API quali
> chiavi rifiuta sembra una misura e non lo è: risponde solo su ciò che le hai nominato, e
> il silenzio su tutto il resto è indistinguibile dall'assenza. Vale anche per la seconda
> prova, quella che credevo definitiva — ho scorso *tutte* le property del **nodo** SLOT e
> non ho trovato limiti, ed era vero: stanno sulla **definizione della property**, che è un
> altro oggetto. Due misure d'accordo fra loro possono guardare tutte e due dalla parte
> sbagliata.
>
> Quello che avrebbe chiuso la domanda in un minuto è esattamente quello che ha fatto
> l'utente: **impostare il valore a mano e rileggerlo**. Un caso positivo costruito da fuori
> non dipende da che cosa mi viene in mente.

**Applicato**: `slotSettings` sui **19** slot che non l'avevano, coi numeri già scritti in
descrizione — `hero/intro · Advantage` min 1 / max 1 (le casistiche sono alternative),
`breadcrumbs · Items` 2-4, `tab/tab` e `toggle/group` min 2, `Modal · Actions` 1-2. I **16**
già configurati **non sono stati toccati**: sono scelte di qualcuno, e vanno riviste da chi
le ha fatte, non sovrascritte da me. I 3 rimasti senza hanno contenuto di testo libero.

Conto finale sulle 38 property SLOT del file: **35 con `slotSettings`** e almeno un limite,
**33 con preferiti**, **24 che ammettono solo i preferiti**. Tolto dalle descrizioni il
caveat «va impostato a mano nell'editor», che ora è falso.

## Atto 142 — Il tema c'era: due carrier lo stavano coprendo (07/08)

Dodici commenti nuovi dell'utente, letti dalla REST. Quattro dicevano la stessa cosa da
punti diversi — «questi dovrebbero essere bianchi» × 3 e «credo che anche il button debba
cambiare colore nella versione sfondo scuro (vale per tutte)» — e la domanda che l'utente ha
posto a voce le riassume: *perché sul concept B non abbiamo usato elementi che hanno colori
on dark e on light?*

**Li avevamo usati.** La collection `Theme` (light · dark) è completa e corretta in tutte e
12 le voci: `text` va da `#1a1c1e` a `#ffffff`, `interaction/background` da `#0047bb` a
bianco, `interaction/label-on-fill` da bianco a `#0047bb` — cioè esattamente ciò che il kit
misura (`body .mode-dark{color:#fff}` core.css:209-215; `.mode-dark .btn-primary` :10069).
E i quattro frame `concept B · mode-dark (bg-01)` avevano già il pin `Theme=dark`.

Il tema non arrivava perché **due carrier più forti gli stavano davanti**, uno per commento.

### 1. `textRangeFills` batte `fills`, e nessuna proprietà del nodo lo dichiara

Le voci di `.list-check` leggevano `fills → Theme/text` e rendevano `#1a1c1e`. Il colore vero
lo portava un legame di **range** a `color/neutral/10`. La lettura API del nodo diceva
`#ffffff` — cioè la cosa giusta — e il render diceva l'opposto: campionando il PNG, il pixel
più chiaro della riga era `#2c7c9e`, ossia **lo sfondo che traspare da un testo scuro**.

Censito, non era un caso: **196 nodi su Section**, tutta la popolazione `list-check` dentro
`abstract-advantage`, più 8 nella tavola delle casistiche legati al blu
`color/interaction/default/label/enabled` — un colore che il kit su quelle voci non rende mai.
Sorgente: i **32** nodi di testo dentro il set `.building-blocks/abstract-advantage`.

Rimedio: non si toglie il legame di range, **lo si fa puntare al token giusto**
(`setRangeFills` con una vernice rilegata a `Theme/text`). La ricetta dell'atto 134 —
riassegnare `characters` — qui **non funziona**: riscrivere la stessa stringa è un no-op, e
anche cambiarla e rimetterla lascia il range dov'era. Dopo: 196 → 0, e al pixel le quattro
voci passano da `#2c7c9e` a `#ffffff`, mentre i contesti chiari restano `#1a1c1e`.

### 2. Il pin del modo sull'istanza batte quello dell'antenato

Il bottone dell'intro scura rendeva blu su bianco, cioè la resa chiara. Non per un token
mancante: l'istanza `button/default/on-light` portava `Theme=light` **addosso**, e vince sul
`Theme=dark` del frame di anteprima. Provato con un controllo — tolto il pin all'istanza, il
bottone è passato a fondo `#ffffff`, etichetta `#0047bb`, bordo `#ffffff`, che è il kit al
valore esatto.

Il pin stava sulla **sorgente**: le due istanze dentro `button-group/default`
(`9187:14810`/`14811` e `9189:922`/`934`). Tolto lì, con previsione del raggio d'azione fatta
prima: gli unici `Theme=dark` del file sono **8 su Section e 11 su Containment**, e le 10
istanze scure di Containment hanno un pin proprio a `dark` che sopravvive. Le altre **101**
istanze chiare non si muovono, perché il default della collection *è* `light`.

> **Un pin non è una decorazione della board: è ciò che decide se un componente può essere
> usato altrove.** Finché `button/default/on-light` si porta dietro `Theme=light`, la
> famiglia non è utilizzabile su fondo scuro — e la domanda «perché non abbiamo un on-dark»
> ha come risposta onesta «ce l'abbiamo, ed è spento».

### 3. Quello che il giro ha trovato per strada

- **Le 4 CTA di `hero-homepage`** stavano dentro varianti pinnate `Theme=dark` con il pin
  `Theme=light` addosso: un'incoerenza fra il componente e il suo figlio, che è il segnale
  più forte perché non richiede nessun riferimento esterno. Tolto il pin è saltata fuori la
  seconda metà — l'etichetta era **override d'istanza** su `color/text/inverted` (bianco
  fisso) mentre il main lega `interaction/label-on-fill`. Con il fondo diventato bianco si
  leggeva bianco su bianco. Rilegata al token del main: 8 bottoni su 8 in contesto scuro
  rendono ora `#ffffff` / `#0047bb`, come il kit.
- **Il tema del carosello hero è per slide, non per carosello**: misurate le tre slide di
  `home.shtml` a 4 larghezze, due sono `mode-dark` e una no — bottone bianco/blu nelle prime
  due, blu/bianco nella terza. Il modello Figma pinna `dark` sull'intera famiglia.
- **Solo lo stato `enabled` segue il tema.** Censite le 16 varianti di
  `button/default/on-light`: `enabled` lega `interaction/*` (Theme, due modi), mentre
  `hover`, `pressed` e `disabled` legano `color/interaction/default/*` (Semantic, un modo
  solo) e quindi non si invertono. Il kit invece ha le regole scure anche per quelli
  (core.css:10146-10190). Voce nuova, non chiusa qui.

> **Una lettura API che coincide col valore giusto non è una prova che il render sia
> giusto.** Su queste etichette `node.fills` rispondeva `#ffffff` — il token corretto,
> risolto al modo corretto — mentre lo schermo mostrava testo scuro. Fra due misure che
> dissentono vince quella che guarda i pixel, e il campionamento del PNG costa una riga.

> **E una nota che vale per i censimenti futuri**: `CLAUDE.md` diceva «bottoni on-*: 10
> istanze `on-dark` vive, tutte su Containment». Non esiste nessuna famiglia `on-dark` nel
> file: quelle 10 sono istanze di `on-light` **con il pin del modo scavalcato a `dark`**, che
> è una cosa diversa e per giunta è la soluzione giusta già in uso. Il documento descriveva
> un componente che non c'era.

## Atto 143 — La barra del carosello: i numeri erano già scritti, e non erano stati applicati (07/08)

Commento dell'utente: «la barra di progresso rende molto diversamente dal kit», pin su
`.atoms/carousel-b` dentro `hero-homepage`.

**La misura del kit era già nella descrizione del componente**, scritta il 06/08 dall'atto
100, e diceva perfino la conclusione — *«servono TRE varianti, non quattro: due bande e
un'isola»*. Non era stata applicata. Rimisurata dal DOM per non fidarmi di una nota
(4 larghezze, hover con `page.hover` vero **più un caso positivo di controllo** che dimostra
che l'hover si stava attivando), i numeri coincidono:

| | xs 375 | sm 768 | md 992 | lg 1200 |
|---|---|---|---|---|
| spento | 16×13,2 | 46×8 | 46×6 | 46×8 |
| attivo | **28**×13,2 | 46×8 | 46×6 | 46×8 |
| hover | 16×13,2 | 46×8 | 46×6 | 46×8 |

Raggio **13,2** costante, margini del `li` **8/8** a ogni larghezza, e l'**hover non cambia
la misura, solo il colore** — Figma dava invece all'hover una larghezza diversa dal riposo
(20 contro 14) a xs, cioè uno stato che il kit non rende.

Figma aveva 14×10 e 20×10 a xs, 46×7 da sm, raggio 8, due bande su tre. Ora ha **12
varianti** su `xs | sm-lg | md` — la partizione **non contigua** che `core.css` scrive in
bande chiuse (`:7356` 0,5rem, `:7394` 0,375rem, `:7456` 0,5rem): sm e lg dicono lo stesso
valore e md è l'eccezione **in mezzo**.

> **Il riempimento progressivo non è un elemento: è uno sfondo.** Il kit lo fa con
> `linear-gradient(90deg, #0047bb, N%, transparent N%)` scritto **inline dal JS** sul
> bottone, insieme al bordo. Cercare `.prog-dots` — che la descrizione citava — porta fuori
> strada: dentro l'hero quell'elemento non c'è, appartiene a un altro carosello e sotto 768
> è `display:none`. La conseguenza sulla resa è quella che si vedeva: il fondo dell'attivo
> in Figma era **bianco** (`color/display/surface/default`), mentre il gradiente lascia
> **trasparente** tutto ciò che sta dopo N% — e su fondo scuro un pillolo bianco si nota.

La riga dei puntini ora misura **172 a xs e 310 da sm**, come la `ul` del kit, e ci arriva
dalla struttura invece che da una larghezza scritta a mano: gap **16** (gli 8+8 di margine
del `li`) e **8 di padding** orizzontale sul contenitore, che è ciò che aggiunge il margine
prima del primo e dopo l'ultimo. Prima erano 140 e 278 con gap 12.

Raggio su `carousel/dot/radius` (Component) = 13,2, con scritto perché non sta sulla scala
`radius/*`: supera la metà dell'altezza a ogni banda, cioè è «pillola piena».

Aggiunta la banda `md` anche alla barra e ripuntata l'istanza `hero-homepage/breakpoint=md`,
che stava sulla banda sm.

> **Una misura scritta in descrizione non è una misura applicata**, e le due cose si
> distinguono solo rileggendo il componente. Qui la descrizione conteneva la tabella giusta,
> la partizione giusta e la raccomandazione giusta da un giorno intero, mentre il componente
> continuava a rendere i numeri vecchi — e l'unico modo in cui la differenza è venuta fuori è
> stato che qualcuno **ha guardato la board**.

Non toccato: il bottone play/pausa. Nel kit è `.slick-autoplay-toggle-button`, 30×26,
`#0047bb`, glifo 18×20, ed è posizionato in **assoluto fuori** dalla barra dei puntini
(`left: 12px` a xs, `calc(50% - 576px)` a lg); modellarlo come fratello in riga è una
semplificazione, ora **dichiarata nella descrizione** invece che implicita.

## Atto 144 — Gli stili di testo c'erano, e il peso era sbagliato da sempre (07/08)

Commento: «perché non sono stati usati gli stili di testo? hai contemplato anche la variante
pop su lg?». Due domande, due risposte diverse.

**Gli stili esistevano**, con il nome esatto del lavoro — `component/abstract/hero-heading` e
`component/abstract/subtitle` — e legavano **le stesse identiche variabili** che i 24 nodi si
portavano addosso. Il carrier era quello sbagliato e basta: la tipografia va su uno **stile**,
che a sua volta lega variabili, non su binding per nodo (che è un bypass del carrier che
dovrebbe governarla). Applicati ai 24 nodi: dimensione, interlinea e spaziatura **non si sono
mosse di un decimo**.

> **Si è mosso il peso, ed è il motivo per cui valeva la pena farlo.** I nodi erano **Bold**,
> lo stile è **Semi Bold**, e il kit misura `font-weight: 600` su tutte le pagine concept —
> cioè Semi Bold. Un difetto invisibile a qualunque censimento sui token, perché il peso non
> era legato a niente: stava scritto sul nodo. Mettere il carrier giusto non è igiene, è il
> modo in cui il difetto viene fuori.

**La variante pop a lg**: no, non era contemplata. `component/abstract/hero-heading/*` a lg
portava **48 / 56 / 0,32 come letterali**, che sono i valori *pop*. Il sottotitolo era già
stato sistemato (atto 129) e l'heading era rimasto indietro. Ora i tre token a lg **aliasano**
`variant/heading/{size,line-height,letter-spacing}/extralarge`, che risolvono 28/42/0,19 a
`default` e 48/56/0,32 a `pop` — i valori del kit (`core.css:14383-14392`, `h1/.title-extralarge`).

Il set `hero/intro` è pinnato `Typography Variant=pop` (tutte e 11 le pagine concept sono
`display-pop`), quindi la resa è **identica**: 48/56/0,32 prima e dopo, verificato in call
separata sulle tre varianti lg e sull'anteprima lg scura. Cambia il caso che prima non
esisteva — una intro su pagina non-pop, che ora scende a 28/42 invece di restare a 48.

Guardia dello script: rifiuta di scrivere se il valore `pop` della sorgente non coincide col
letterale che sta sostituendo. Consumatori censiti prima: **zero alias entranti**, un solo
stile.

## Atto 145 — Le anteprime di un building block sono materiale di sviluppo (07/08)

Due commenti sullo stesso nodo. «Dei building blocks non serve mantenere l'anteprima, la
usiamo solo a scopo di sviluppo grafico» — direttiva, eseguita: tolti i **quattro** blocchi
`anteprima — xs/sm/md/lg` dalla colonna `template-advantage`, che ora contiene solo il
building block. La colonna passa da **7684 a 1842** di altezza.

Verificato prima, non dopo: i quattro blocchi contenevano **solo istanze dello stesso
building block** più le etichette (5 istanze di primo livello ciascuno, nessun altro main,
nessun testo che non fosse l'intestazione del blocco). E soprattutto **tutte e 20 le varianti
di `.building-blocks/abstract-advantage` hanno il modo `Responsive` pinnato sulla propria
banda** — quindi il main rende da solo la misura giusta a ogni breakpoint e le anteprime non
erano l'unico posto dove una banda si vedeva. Scritto nella descrizione del set, così la
prossima volta la domanda ha già risposta.

Restano le **5 anteprime di `intro-concept`**, che è un componente pubblico: la direttiva
distingue i building block interni, non tutte le anteprime.

«"qui sotto"??» — la nota dei cinque template diceva *«Qui sotto resta la lettura dal kit,
cella per cella»* mentre il pin stava su un'altra colonna. Riscritta nominando ciò a cui
punta: *«Nei cinque riquadri che seguono — base, elenco, elenco-np, tabella, boxed»*.

> **Un riferimento deittico invecchia peggio di un nome.** «Qui sotto» era vero quando è
> stato scritto ed è diventato ambiguo appena la tavola ha guadagnato una colonna: chi legge
> non sa più se «sotto» sia sotto la nota o sotto la colonna. Nominare i cinque riquadri costa
> otto parole e non si rompe al primo riordino — che è esattamente il difetto delle etichette
> scritte a mano, un piano più su.

Cancello della tavola ripassato dopo la rimozione: contenitore in auto-layout orizzontale,
**zero sovrapposizioni fra fratelli, niente fuori dai bordi**, cinque colonne in fila.

## Atto 146 — Le tavole partono da xs, e il bullet resta in alto (07/08)

Due lavori distinti, tutti e due nati da un commento e tutti e due chiusi misurando prima.

### 1. Ordine delle tavole — confermato dall'utente, eseguito

**42 set** riordinati perché leggano dal breakpoint più stretto: Section 23 (17 per indice, 4
ricollocati sulla tela, 2 già a posto), Containment 16, Feedback 2, Overlays 1. Data display,
Action, Navigation, Template e Input non ne avevano da correggere.

**Non è una questione estetica**: la **prima** variante di un set è quella di default, quella
che esce quando qualcuno istanzia dal pannello Assets. Riordinare 42 set cambia il default di
42 famiglie, ed è la ragione per cui il giro è passato da una conferma esplicita invece che
dall'ovvietà.

Tre cose che l'esecuzione ha insegnato:

- **Un `layoutMode: NONE` rende l'ordine degli indici invisibile.** Su sei set di Section
  (`hero/intro`, `abstract-advantage`, `logo-Postepay+text`, `cosa-ti-serve`, `main-pills`,
  `box-message/head-my-poste`) e uno di Containment le varianti stanno dove le hanno messe:
  riordinare i figli sistema il **default** e non muove un pixel. Due di quei set erano già
  giusti a vedersi — sono **tabelle 2D** con i breakpoint per colonna, crescenti da sinistra —
  e gli altri cinque avevano lg in cima: ricollocati preservando margine, gutter e colonne, poi
  ricontrollati per sovrapposizioni e sbordamenti (zero e zero).

- ⚠️ **Il primo passaggio ha fatto un danno che il rapporto mostrava e che ho corretto.**
  Ordinare *tutto* per breakpoint trasforma una tavola raggruppata per stato in una raggruppata
  per breakpoint: `Footer` e `Footer-MiCo` erano per **area**, `box-message/default/medium` per
  **stato**, `.pattern/card/wizard` per **variante**, `Modal` per **form** — e sono diventate
  tutte breakpoint-major. È più di quanto fosse stato chiesto. Ripristinato il raggruppamento
  originale e invertita **solo** la direzione dei breakpoint dentro ogni gruppo.

  > **«Parti da xs» dice la direzione di un asse, non quale asse comanda.** Un riordino che
  > tratta il breakpoint come chiave primaria ovunque è corretto sulle tabelle che erano già
  > breakpoint-major e riscrive le altre. La distinzione si legge dai dati — se il breakpoint
  > cambia a ogni passo è la chiave minore, se cambia di rado è la maggiore — e va fatta prima
  > di scrivere, non dopo aver letto il rapporto.

- **Una tabella 2D non ha un ordine di lettura monotono**, e un controllo che pretende che ce
  l'abbia segnala un difetto che non c'è: `hero/intro` e `abstract-advantage` risultavano «non
  crescenti» perché le righe sono i concept e le colonne i breakpoint. Il controllo giusto
  guarda **le colonne**, non la sequenza.

### 2. Il bullet del `.list-check` sta in alto, sempre

Commento: «il bullet credo che in kit sia sempre in alto». Misurato dal DOM su tre pagine × due
larghezze, con voci da **1, 2 e 4 righe**: il disco sta a `top: 8px` dal `li` **in tutti i
casi**, cioè centrato sulla **prima riga** (padding-top 4 + (24−16)/2 = 8). In Figma tutte e 15
le varianti avevano `counterAxisAlignItems: CENTER`, quindi su una voce a due righe il bullet
scendeva a metà: 20 invece di 8.

Corrette le due varianti `family=check`: la riga passa a `MIN` e il disco entra in un
`check-holder` 16×24 che lo centra sulla prima riga — un contenitore in più, perché Figma non
sa allineare un singolo figlio diversamente dai fratelli.

> **Il caso a una riga non distingue le due ipotesi.** Con `CENTER` e con `MIN`+holder una voce
> a riga singola dà 8 in entrambi i casi: la verifica che vale è quella su una voce **che va a
> capo**, e nelle anteprime ce n'erano due. Misurate: 8 anche a due righe, dove prima sarebbero
> state 20.

Restano da giudicare le altre famiglie della stessa serie (`arrow`, `file`, `icon`,
`arrow-large`): sono classi diverse del kit e non le ho misurate.

## Atto 147 — Gli stati scuri dei bottoni: la voce di backlog era sbagliata (07/08)

Domanda dell'utente su una voce che avevo aperto io: *«solo lo stato enabled dei bottoni segue
il tema, mentre hover, pressed e disabled legano token a un modo solo, dove il kit ha le regole
scure anche per quelli» — l'hai già sistemata?* No. E misurandola è venuto fuori che **era
sbagliata**.

Costruito il caso da fuori — una batteria di bottoni iniettata dentro e fuori da un contenitore
`.mode-dark` su una pagina vera, con hover e active **veri** (`page.hover` + `mouse.down`):

| | chiaro | scuro |
|---|---|---|
| primary hover | `#4270e4` / bianco | `#4270e4` / bianco |
| primary pressed | `#00297A` / bianco | `#00297A` / bianco |
| primary disabled | `#E2E2E6` / `#909194` | `#E2E2E6` / `#909194` |
| secondary hover · pressed · disabled | idem | **idem** |
| **text (`.btn-default`) hover** | bordo e testo `#0047BB` | bordo e testo **`#FFFFFF`** |
| **text pressed** | `#00297A` | **`#FFFFFF`** |

Per `primary` e `secondary` le regole `.mode-dark` **esistono e non cambiano niente**: dicono
`color:#fff`, che è quello che la regola generica dà già. Quindi legare quegli stati a token
Semantic a un modo solo è **corretto**, non un difetto.

> **Una regola che ripete gli stessi valori non è una regola di tema.** È la stessa trappola
> delle media query che riscrivono i valori identici, un asse più in là: avevo letto la
> *presenza* di `.mode-dark .btn-primary:hover` nel CSS e concluso che il kit avesse una resa
> scura per quello stato. La presenza di un selettore non è una differenza di resa, e la
> distanza fra le due cose è una misura.

Il difetto vero è più piccolo e sta altrove: il **bottone testuale**. Etichette e bordi erano
già a posto (`interaction/label`, `interaction/label-pressed`, `interaction/border`,
`interaction/border-pressed`, tutte in `Theme`), mentre le **icone** di `hover` e `pressed`
stavano su `color/interaction/default/icon/{hover,pressed}` — Semantic, un modo solo. Il kit
dice `.mode-dark .btn-default svg { fill:#fff }` senza regole per stato, cioè l'icona segue il
tema e basta. Rilegate a `interaction/icon`: **8 nodi**, e a chiaro entrambi i token risolvono
`#0047BB`, quindi **zero differenze di resa** — con la guardia che lo verifica risolvendo la
catena di alias prima di scrivere, e che infatti ha fermato il primo tentativo (leggeva
`valuesByMode` e trovava un alias, non un colore).

## Atto 148 — Gli slot dei contenuti ripetibili, e un pop che mancava (07/08)

Quattro commenti nuovi, tre dei quali dicono la stessa cosa su tre punti diversi: «la lista
dovrebbe essere uno slot in cui aggiungere altri bullet», «questi box possono essere 2 o 3,
gestire lo slot», «questo andrebbe gestito con gli slot». Sono i tre contenuti a **lunghezza
variabile** di `.building-blocks/abstract-advantage`.

**Prezzato prima di costruire, come vuole la regola**: uno slot *sostituisce* la property che
governa quel contenuto, e qui il set aveva solo `template` e `breakpoint` — nessuna property
governava quelle liste. Quindi lo slot **aggiunge e basta**, senza riscrivere niente a valle:
è il caso in cui la risposta è sì senza discussione.

Costruiti tre slot su 16 varianti su 20 (le quattro `base` non hanno contenuto ripetibile):

| slot | dove | limiti | preferiti |
|---|---|---|---|
| `Voci` | `elenco`, `elenco-np` (8 varianti) | min 1, nessun massimo | `.building-blocks/list/item` |
| `Righe` | `tabella` (4) | min 1, nessun massimo | `.../advantage-detail-spec/riga` |
| `Box` | `boxed` (4) | **min 2, max 3** | `.../advantage-detail-spec/boxed` |

Il limite 2-3 dei box è quello che ha detto l'utente e che il kit conferma: sotto i due il
blocco non ha senso, sopra i tre la riga va a capo. I preferiti **non sono stati immaginati**:
sono ricavati leggendo che cosa gli slot contengono davvero.

Verifica: **20 varianti su 20 con l'altezza invariata** rispetto a prima della conversione, e
**34 consumatori su 34** che hanno ereditato lo slot senza perdere contenuto. Il confronto
visivo sull'anteprima lg scura non mostra differenze.

> **`createSlot()` conia una property per ogni chiamata.** Otto varianti = otto property
> `Voci` nel pannello. La forma giusta è crearne una e **ripuntare** le altre scrivendo
> `slot.componentPropertyReferences = { slotContentId: 'Voci#…' }`, poi cancellare le orfane con
> `deleteComponentProperty` **sul set**. Fatto tre volte, una per slot.

> **Il campo si chiama `description`, non come viene comodo.** Il primo tentativo di scrivere
> descrizioni e limiti è fallito con *«failed validation»* su tutte e tre le property: avevo
> chiamato la chiave `descrizione`. L'errore non dice quale campo non gli piace, e in un oggetto
> con due chiavi la metà giusta viene buttata insieme all'altra — quindi conviene scrivere
> **una property per chiamata** quando si sta indovinando la forma.

### Il pop che mancava sulle anteprime lg

Commento: «sulle istanze LG andrebbe messo anche pop, quando necessario». Censiti i frame che
pinnano `Responsive`: sei, di cui **quattro** pinnano anche `Typography Variant` e uno no —
`anteprima — le 5 casistiche nello slot (lg)`, il blocco aggiunto nell'atto 137. Renderizzava
h1 **28/42** e sottotitolo **20/28**, cioè la variante `default`, dove le pagine concept sono
tutte `display-pop`. Pinnato `pop`: ora **48/56** e **24/36**, come il kit.

> È anche la prova che l'alias dell'atto 144 fa il suo lavoro: prima di quella modifica il
> valore a lg era un letterale `48` e questo blocco avrebbe mostrato 48 **anche senza pop**,
> nascondendo il pin mancante. Legare un valore alla sua ragione fa emergere chi quella ragione
> non ce l'ha.

### Aperto, trovato per strada

Le voci della lista **non seguono la rampa pop**: a lg col tema `pop` restano **16/24** dove il
kit rende **18** (`18/24` nella colonna advantage, `18/26` dentro `box-editable-area`). Il
motivo è il carrier: l'etichetta veste lo stile `body/medium/regular`, che lega
`typography/body/size/medium` — Semantic, un modo solo. Il token che servirebbe **esiste già ed
è orfano**: `component/list-item/font-size` (default 16 · pop 18), **zero consumatori** fra
stili e alias. Serve uno stile di testo dedicato, e prima va deciso quale line-height — i due
contesti del kit ne danno due diversi.

### Il check «reggono anche in dark», fatto per intero (atto 148-bis)

Commento: «facciamo check su tutti questi elementi perché devono reggere anche nella versione
dark», pin sull'intera sezione Abstract. Censiti **412 elementi di primo piano** (TEXT e VECTOR
visibili) delle due famiglie, chiedendo per ciascuno se il colore arriva dalla collection
`Theme`. Quattro gruppi non ci arrivavano, e **solo uno era un difetto**:

- **4 `nota` letterali `#000000`** → difetto, e non solo per il tema: il kit in quel blocco non
  rende **mai** nero pieno, tutto è `#1A1C1E` o `#0047BB`. Legati a `Theme/text`: ora `#1A1C1E`
  a chiaro e bianco a scuro. Il letterale era sbagliato *già in chiaro*, e a trovarlo è stata
  una domanda sul tema.
- **80 glifi di spunta su `color/neutral/10`** → **corretti così**. Stanno dentro il disco
  giallo `#EEDC00`, che nel kit resta giallo anche in `.mode-dark` (`background-color` fisso,
  nessuna regola di tema): un glifo che seguisse il tema diventerebbe bianco su giallo.
- **2 vettori bianchi letterali** → **corretti così**: sono la `sagoma-ellittica`, che nel kit è
  una copia solida **bianca** proiettata da una `box-shadow` senza sfocatura (atto 127). Il
  bianco lì non è un colore di testo, è la forma.
- **4 `prezzo` su `color/text/accent`** → **da lasciare**: misurato, l'accento è una scelta
  **editoriale per pagina**, non una regola del componente — `a05-boxed` rende `#0047BB`
  (`.text-emphasis`), `b04-boxed` rende `#1A1C1E` sullo stesso identico blocco.

> **Un censimento sul tema è utile soprattutto per le assoluzioni che produce.** Tre gruppi su
> quattro «non seguono il tema» ed è giusto così, ciascuno per una ragione diversa e nessuna
> deducibile dal nome del token: un glifo su fondo giallo, una forma che *è* bianca, un accento
> che appartiene alla pagina e non al componente. Se l'automatismo avesse legato tutti e 88 i
> nodi a `Theme/text` avrebbe rotto tre cose per aggiustarne quattro.

## Atto 149 — «Sei sicuro che hero heading sia uno stile a sé?» (07/08)

Domanda dell'utente su una cosa che avevo appena fatto. Risposta breve: **il peso era giusto,
lo stile no** — e cercando la differenza ne sono usciti altri tre difetti, due dei quali sul
componente generico.

### Il peso: sì, 600, e l'avevo cambiato bene

Misurato su **quattro pagine concept × quattro larghezze**: `font-weight: 600` sempre. Il kit lo
dichiara esplicitamente (`h1, .h1, .title-extralarge { font-weight: 600 }`, core.css:259-261).
Il passaggio Bold → Semi Bold dell'atto 144 era corretto — ma su una sola misura, e questa lo
conferma su sedici.

### Lo stile: no, per l'h1 dell'intro non serviva

`component/abstract/hero-heading` legava tre token `Responsive` (28·28·36·→pop) che sono
**esattamente** quelli che `semantic/typography/heading/size/extralarge` già portava, cioè lo
stile generico `heading/extralarge`. Un duplicato completo. L'h1 dell'intro non è un titolo
speciale: è **l'`h1` del kit**, con la rampa 28 → 36 → 48 che vale per tutte le pagine.

Le dodici `h1` di `hero/intro` vestono ora `heading/extralarge`, e la verifica in call separata
dà **12 su 12 esatte alle quattro larghezze**, peso compreso.

> **Un duplicato si maschera dietro un difetto del generico.** Il motivo per cui uno stile
> dedicato *sembrava* necessario è che `heading/extralarge` era **Inter Regular**, e nessuno
> avrebbe messo un titolo Regular su un h1: chi ha costruito l'intro ha fatto uno stile nuovo
> col peso giusto invece di correggere quello vecchio. La domanda «serve uno stile a sé?» e la
> domanda «il generico è giusto?» sono la stessa domanda, e conviene farsi la seconda.

### I tre difetti trovati mentre rispondevo

- **`typography/heading/weight/extralarge` era `regular`** dove il kit dice 600. Corretto: ora
  `semibold`, e i **33 consumatori** dello stile generico su Section rendono il peso giusto.
- **Il ramo `default` dei token `variant/heading/*/extralarge` era il valore di xs**
  (28/42/0,19) mentre a lg quel ramo deve portare il valore **non-pop di lg**, che il kit dà a
  **36/44/0,24** (`@media (min-width:1200)`, core.css:576-582). Corretto — e la guardia
  verificava prima che il ramo `pop` fosse davvero 48/56/0,32, per non toccare il default sulla
  base di una struttura immaginata.
- **`component/abstract/hero-heading` invece esiste per davvero**, ma per un *altro*
  consumatore: il titolo del carosello hero, che è un **`h2.h1`** dentro `#content-abstract-hero`
  e che a xs e sm rende **interlinea 36**, non 42. Lo stile diceva 42. Corretto, con la
  descrizione che ora dice di chi è.

E il difetto che è emerso **solo** dopo aver corretto il ramo default: `hero-homepage` non
pinnava `Typography Variant`, quindi a lg rendeva 36/44 invece di 48/56. Finché il default era
28 il pin mancante non si vedeva, perché a lg il valore era un letterale. Pinnato `pop`
(home.shtml è `display-pop`): ora **4 varianti su 4 esatte**.

> È la seconda volta in due atti che **legare un valore alla sua ragione fa emergere chi quella
> ragione non ce l'ha**. Un letterale giusto per caso è indistinguibile da un valore corretto
> finché non si tocca la sorgente.

## Atto 150 — Check sugli stili di testo: 58 stili, 48 firme (07/08)

Censiti tutti e 58 gli stili di testo locali. **Zero salti di tier** — nessuno lega un
primitivo direttamente, il che è la cosa più importante e va detta. Il resto sotto.

> **La firma di uno stile responsive non è quella che si legge al modo di default.** Un primo
> giro confrontava i valori come li riporta l'oggetto stile, e dava **9 gruppi di duplicati**
> su 44 firme. Risolvendo ogni legame su **otto combinazioni** (4 breakpoint × 2 varianti
> tipografiche) le firme diventano 48 e due «duplicati» si separano — `component/link/lg` da
> `heading/small`, `component/abstract/subtitle` da `body/large/regular`: differiscono a un
> modo che il confronto ingenuo non guardava. Un test di duplicazione su un design system
> responsive **deve** enumerare i modi.

### Il difetto grosso: `heading/large` è diventato `heading/extralarge`

Misurato dal kit iniettando gli elementi in una pagina vera (le classi `.title-*` non esistono
in nessun markup di produzione, quindi il caso va costruito da fuori):

| | xs · sm | md · lg | peso |
|---|---|---|---|
| `h1` / `.title-extralarge` | 28/42/0,19 | **36/44/0,24** | 600 |
| `.title-large` | 28/42/0,19 | **28/42/0,19** | **700** |
| `h2` / `.title-medium` | 24/36/**0,16** | 24/36/0,16 | 700 |

In Figma `heading/large` risolve **identico** a `heading/extralarge` a tutte e otto le
combinazioni: ha preso la rampa a 36 che nel kit **solo** `.title-extralarge` ha, e porta peso
**600** dove il kit dice 700. Non l'ho corretto: i suoi **51 consumatori** (tutti su Section,
dentro i `title + subtitlexx` degli `abstract/*`) sono titoli di pagina, cioè `h1` — quindi
oggi rendono la cosa giusta **per la ragione sbagliata**, e sistemare il token senza ripuntare
i consumatori li romperebbe. Sono due mosse, e la seconda è una decisione: → PIANO.

### Corretti

- **`heading/medium`** legava `typography/body/letter-spacing/medium` (= 0) dove il kit dà
  **0,16**. Il token giusto esisteva già — `typography/heading/letter-spacing/medium` — e il
  nome del legame diceva da solo che era quello sbagliato: *body* su uno stile *heading*.
  Ripuntato: 64 consumatori.
- **Due stili senza nessun legame**, cioè cinque campi letterali ciascuno:
  `body/medium/semibold` e `component/object-related/heading`. Legati ai token che già
  descrivevano i loro valori — operazione a resa zero, che li rende ritoccabili dal token.
  Restano `component/drilldown/heading` (22/30 Bold: **22 non è sulla scala**, va misurato) e
  `component/abstract/hero-subtitle` (tre campi su cinque).

### I duplicati che restano, e perché non sono tutti da fondere

Sette gruppi. Cinque sono **coppie ruolo/valore**: `component/link/md` ha gli stessi numeri di
`component/table/caption`, `component/button/label/xs` di `component/link/sm`. Valori uguali
oggi, ruoli diversi — fonderli significherebbe che il giorno in cui il kit muove uno si muove
anche l'altro. Vanno **documentati**, non uniti. Gli altri due sono difetti veri:
`heading/large` (sopra) e `component/card/phone-number-link` ≡ `heading/small-hover`, che è la
stessa cosa detta due volte.

## Atto 151 — Pulizia della tipografia, e il pop che non c'era (07/08)

«Occhio sempre al pop», ha detto l'utente mentre misuravo. Aveva ragione due volte: una perché
il pop cambia i numeri, e una perché **su `h2` non li cambia affatto** e io stavo per crederci.

### L'`h2` del kit: la rampa è per breakpoint, non per variante

Misurato su `scheda-default` e `brand` a **quattro larghezze**, riportando per ogni elemento se
ha un antenato `.display-pop`:

| | xs · sm · md | lg | peso |
|---|---|---|---|
| `h2` (con `.display-pop`) | 24/36/0,16 | 28/42/0,19 | 700 |
| `h2` (**senza** `.display-pop`) | 24/36/0,16 | 28/42/0,19 | 700 |

**Identici.** La regola `.display-pop *:is(.main-pills, .panel-cards-*) h2` esiste, sta dentro
`@media (min-width:1200)` e dichiara esattamente ciò che l'`h2` generico dichiara già a lg:
è **inerte**.

> In Figma `heading/medium` porta quella differenza sull'asse **Typography Variant** (24 a
> `default`, 28 a `pop`) e **non ha rampa per breakpoint**. Cioè ha i numeri giusti sull'asse
> sbagliato: una pagina pinnata `default` renderebbe 24 a lg dove il kit dà 28, e una pinnata
> `pop` renderebbe 28 a xs dove il kit dà 24. Sbagliato in tutti e due i versi, e invisibile
> finché non si guarda un modo che nessuno guarda. Voce in PIANO.

### Ripuntati 35 titoli di pagina

I 51 consumatori di `heading/large` non erano una popolazione sola. **35** sono titoli di
pagina degli `abstract/*` — cioè `h1` — e sono passati a `heading/extralarge` con una guardia
che verifica che i due stili risolvano **identici** oggi: `28/42/0,19/Semi Bold`. Ripuntamento
a resa zero, che è il presupposto per poter poi correggere i token di `large` senza rompere
niente.

Gli altri **16 restano**, e sono tre popolazioni diverse che meritano tre risposte diverse:
`pill-showcase` (6) e `cosa-ti-serve` (4) sono `h2` nel kit — vanno su `heading/medium`, ma
**solo dopo** che quello avrà la rampa sull'asse giusto; i prezzi di `abstract/vol` (`29,99€`
dentro `Price Container`) non sono titoli e vanno sulla famiglia `component/pricing/*`.

> **Un conteggio di consumatori è una popolazione solo finché non lo guardi.** «51 nodi su
> `heading/large`» sembrava un'unica migrazione; raggruppati per componente d'appartenenza sono
> `h1`, `h2` e **prezzi**, e l'unico modo per accorgersene era chiedere *dentro quale componente
> stanno*, non *che stile portano*.

## Atto 152 — La scala dei titoli rimessa sull'asse giusto (07/08)

Eseguite le tre mosse nell'ordine che PIANO prescriveva, e ognuna era il presupposto della
successiva.

**(1) `heading/medium` sull'asse giusto.** Lo strato `Responsive` **esisteva già**
(`semantic/typography/heading/*/medium`, 24/36/0,16 a xs·sm·md) ma nessuno lo consumava: il
token Semantic saltava la fascia e puntava **dritto** su Typography Variant. Corretto il modo
`lg` dello strato Responsive ai primitivi misurati — **28/42/0,19** — e ripuntato lo stile.

> **Non ho spostato il token Semantic**, che sarebbe stata la mossa "pulita": lo consumano
> altri cinque stili (`component/data/title-md`, i due `pricing`, `accordion/heading-checked`,
> `modal/title`) e misurando il kit **nessuno di loro ha quella rampa** — `.panel-title` fa
> 16/30 a 375 e a 1200. Dare la rampa a tutti per sistemarne uno sarebbe stato peggio del
> difetto. Verificato dopo: `heading/medium` sale a lg, gli altri cinque **non si muovono**.

**(2) I 16 consumatori residui di `heading/large`, che erano tre popolazioni.** Dieci sono
`h2` (`pill-showcase`, `cosa-ti-serve`) e sono passati su `heading/medium` — ora rendono 24
sotto lg dove prima rendevano 28, che è quello che il kit fa. Sei sono i **prezzi** di
`abstract/vol`, e restano: il kit dà `.price-currency` a **20/26 a xs e 24/26 a lg**, peso 600,
e nessuno degli stili `component/pricing/*` copre quella rampa. Serve l'anatomia del prezzo,
non un ripuntamento a occhio.

**(3) `heading/large` riportato a `.title-large`.** 28/42/0,19 **costante** a tutti e quattro i
modi e peso **700**, con la guardia che verifica i primitivi prima di scrivere.

> **La mossa (3) era diventata a impatto zero, e solo la (2) poteva renderla tale.** Dopo aver
> spostato 45 consumatori sui due stili giusti, gli unici rimasti su `heading/large` erano i 6
> prezzi — cioè nodi **già sbagliati**. Un token con zero consumatori legittimi si corregge
> senza discussione. Fare la (3) per prima avrebbe fatto scendere 45 titoli a 28 a md e lg.

Verifica finale in call separata, i tre stili contro il kit ai quattro breakpoint:

| stile | kit | esito |
|---|---|---|
| `heading/extralarge` (`h1`) | 28/42/0,19 → 36/44/0,24 da md, 600 | 4/4 |
| `heading/large` (`.title-large`) | 28/42/0,19 costante, 700 | 4/4 |
| `heading/medium` (`h2`) | 24/36/0,16 → 28/42/0,19 a lg, 700 | 4/4 |

E il duplicato `heading/large` ≡ `heading/extralarge` **non esiste più**: le due firme
divergono a md.

## Atto 153 — Censimento di tutti gli stili, non solo quelli di testo (07/08)

**68 stili**: 58 di testo, 6 di colore, 2 di effetto, 2 di griglia. Consumatori contati su
**tutte e 12 le page** vive (Template e «Pagine di esempio» sono vuote). Zero duplicati fra i
sei stili di colore — sono i sei gradienti di Concept B, tutti distinti.

**Cancellato uno solo**: `component/abstract/hero-subtitle` (16/24, Inter Regular, tre campi su
cinque letterali), **zero consumatori su tutte e 12 le page più Cover**. Il sottotitolo
dell'hero-homepage non lo porta — non porta nessuno stile con quel nome — e il ruolo è già
coperto da `component/abstract/subtitle`.

### Perché non ho cancellato il resto, e cosa serve per farlo

Otto stili hanno consumatori **solo su Foundations**, cioè solo sulla tavola dei campioni:
`heading/small-hover`, `body/extralarge/regular`, `component/note/regular`, e cinque della
famiglia `component/link/*` (`xs`, `sm`, `sm-hover`, `lg`, `lg-hover`). Non è la stessa cosa
di «inutilizzati»: la tavola dei campioni *è* un consumatore legittimo, e cancellare lo stile
lascia la sua riga come specimen orfano — cioè peggiora la documentazione mentre pulisce la
lista.

E c'è un argomento dal kit che rende la famiglia `link/*` una **decisione**, non una pulizia:
nel kit **un link non ha una scala tipografica propria** — `a` eredita la misura del contesto,
e cambiano solo decorazione e colore. Non esistono `.link-xs`/`.link-sm`. Quindi la famiglia
non è ancorata; ma `component/link/md` ha **una cinquantina di consumatori veri**, quindi
ritirarne cinque su sette lascia una famiglia monca, che è peggio dei due estremi. Va decisa
per intera. → PIANO.

> **Un difetto trovato nel mio stesso strumento.** La firma per i duplicati confrontava il
> `fontWeight` **legato**, e `component/form/supporting-text` risultava identico a
> `body/extrasmall/regular`: legano lo stesso peso, ma il primo è **Inter Italic**. Il corsivo
> non sta in nessuna variabile, sta in `fontName.style` — e una firma che legge solo i legami
> non lo vede. È la stessa forma dell'errore del giro precedente (la firma al modo di default):
> **un test di duplicazione vale quanto il numero di dimensioni che enumera**, e le dimensioni
> non legate a un token sono le prime a sfuggire.

Duplicati veri che restano, tutti con i due lati vivi e quindi da decidere, non da eseguire:
`heading/small-hover` = `component/card/phone-number-link`; `heading/large` =
`component/offcanvas/title`; `component/table/caption` = `component/link/md` =
`component/object-related/heading` = `body/medium/semibold`;
`component/table/caption-body` = `component/card/card-content-p` = `body/medium/regular`;
`component/button/label/xs` = `component/link/sm` (+ la coppia hover).

## Atto 154 — Sei stili fusi, e la tavola che finalmente dice la verità (07/08)

Eseguite le fusioni decise dall'utente. **57 → 51 stili di testo.**

| tolto | ripuntato su | consumatori spostati |
|---|---|---|
| `component/link/md` | `body/medium/semibold` | 50 |
| `component/table/caption` | `body/medium/semibold` | 15 |
| `component/object-related/heading` | `body/medium/semibold` | 1 |
| `component/card/card-content-p` | `body/medium/regular` | 70 |
| `component/table/caption-body` | `body/medium/regular` | 15 |
| `component/offcanvas/title` | `heading/large` | 2 |

**153 nodi** ripuntati su otto page, con una guardia che rifiuta se sorgente e destinazione non
rendono identiche — quindi resa zero per costruzione. Prima di cancellare, un secondo giro su
**tutte** le page (Cover e `.backup` comprese) per contare i residui: zero. E le **quattro
righe della tavola dei campioni** degli stili spariti sono state rimosse insieme a loro: uno
stile cancellato che lascia la sua riga produce uno specimen orfano, cioè documentazione che
mente.

### Le etichette della tavola erano sbagliate su 23 righe su 44

Rigenerate **dai legami**, non a mano. Il difetto che le aveva rese incredibili era visibile a
occhio nudo e nessuno l'aveva visto: `heading/large` e `heading/extralarge` portavano
**la stessa identica riga** — «responsive: xs 28 · sm 28 · md 36 · lg 36» — cioè due stili
diversi documentati come se fossero lo stesso. Ora dicono `28/42 costante` e
`xs 28/42 · sm 28/42 · md 36/44 · lg 36/44 · pop: … lg 48/56`.

> **Ho sbagliato il generatore al primo colpo, e il rapporto me l'ha detto.** La prima versione
> ometteva il `tracking` (che le vecchie etichette avevano) e risolveva tutto al modo
> `default`, quindi su `heading/extralarge` scriveva «lg 36» tacendo che a `pop` fa 48. Cioè
> stavo sostituendo un'etichetta stale con una **incompleta**: meno falsa e meno utile. La
> seconda versione stampa il tracking e aggiunge il ramo `pop` **solo dove differisce**.
> Un'etichetta derivata è meglio di una scritta a mano solo se deriva da *tutte* le dimensioni.

### E la tavola, riscritta, ha denunciato una cosa che nessun censimento aveva trovato

Cinque stili di componente **reagiscono a `pop` senza averne motivo nel kit**:
`component/pricing/price-detail-cent` (24/26 → 28/26), `component/pricing/offer-value`,
`component/accordion/heading-checked` (24/36 → 28/42, mentre `.panel-title` misura **16/30
costante**), `component/data/title-md`, `component/link/lg{,-hover}`. Ereditano il ramo pop da
`variant/heading/*/medium`, cioè dal token che nell'atto 152 avevo deciso di **non** toccare
proprio perché lo condividono. La decisione resta giusta e il difetto pure: → PIANO.

`body/large/{regular,strong}` compaiono nella stessa lista ma sono **corretti**: il kit dà
`.fs-large` a 20/28 e `.display-pop .fs-large` a 24/36 (core.css:14403-14408).

> **Una tavola dei campioni non è documentazione: è un test.** Finché le etichette erano
> scritte a mano dicevano quello che qualcuno credeva; derivate dai legami, hanno smesso di
> descrivere e hanno cominciato a **misurare** — e la prima cosa che hanno misurato è un asse
> che non doveva esserci.

## Atto 155 — I link grandi non mancavano, e le icone si escludono per struttura (07/08)

### `.btn-xs` e `link/sm`: il kit ha un elemento solo

Misurato: la label di `.btn.btn-xs.btn-primary` è **14/30 peso 600**, identica alle due
larghezze. `component/link/sm` aveva gli stessi identici valori e **non ha ancora nel kit** —
non esiste nessun `.link-sm`. Il dubbio dell'utente («in realtà siano entrambi xs o sm») ha una
risposta che viene dal kit e non dalla nomenclatura: **c'è un elemento solo**, ed è la label di
un `.btn-xs`.

Fusi `component/link/sm` → `component/button/label/xs` e la coppia hover. I loro unici
consumatori erano le due righe della tavola dei campioni, rimosse insieme agli stili.
**51 → 49 stili di testo.**

> Resta la nota di vocabolario, che è vera e non si risolve fondendo: **14px si chiama `small`
> nella scala del body e `xs` in quella dei controlli.** I due sistemi di nomi non si
> incontrano, e finché convivono ogni «xs» va letto chiedendo *di quale scala*.

### I link grandi: non manca lo stile, manca l'uso

L'utente: «secondo me manca uno stile per i link grandi, usati anche nei titoli di una variante
card reactive». Misurato dal kit — `cards-reactive-02.html` ha un **link dentro l'h3**:

```
h3.cards-text-heading      20/30 · w600 · #1A1C1E
  └ a                      20/30 · w600 · #0047BB · nessuna sottolineatura · 1 icona
```

Cioè **`component/link/lg` esatto** (20/30 Semi Bold, senza underline), che esiste già e ha
consumatori **solo sulla tavola dei campioni**. Non manca lo stile: manca chi lo usa. Il titolo
della card reactive è il suo consumatore naturale, e con lui la famiglia `link/*` smette di
essere speculativa.

### Le due icone accese insieme: il modo esiste già in casa

Censite le nove famiglie di Action che hanno property d'icona. **Una sola** può accenderne due:
`link/default`, con `Has Leading Icon` **e** `Has Trailing Icon`, entrambi BOOLEAN e quindi
indipendenti per costruzione — in Figma due booleani non si escludono, nessuna proprietà lo
può imporre.

Le altre otto sono già a posto, e **due di loro hanno esattamente la forma giusta**:
`button/text/on-white` e `button/text/on-light` usano `Has Icon` (BOOLEAN, la presenza) +
`Icon Position` (VARIANT `default | trailing`, la posizione). Una variante ha un valore alla
volta: l'esclusione non è una convenzione da rispettare, è una proprietà della struttura.

Rimedio da applicare a `link/default`: sostituire i due booleani con `Has Icon` + `Icon
Position` (`leading | trailing`), che porta il set da 2 a 4 varianti. **Non eseguito qui**
perché tocca i template Code Connect che leggono `Has Leading Icon`: il template va riscritto
nello stesso commit, altrimenti `getBoolean` su una property inesistente torna `undefined`
senza dire niente. → PIANO, con la nota che il modello da copiare è nello stesso file.

> **Quando l'API non sa imporre un vincolo, la risposta non è la disciplina: è cambiare il
> tipo.** Due booleani mutuamente esclusivi sono un invariante che nessuno può far rispettare;
> un asse variante con due valori è lo stesso invariante reso impossibile da violare. E il modo
> di scoprirlo non è stato ragionarci: è stato **censire le famiglie sorelle e trovarne due che
> il problema non ce l'hanno**.

## Atto 156 — Il kit ha due vocabolari, e non erano in conflitto (07/08)

«Vedi come li chiama il kit ed adeguiamoci.» Contati i nomi nel CSS:

| scala | nomi | usata da |
|---|---|---|
| **tipografica** | `extrasmall · small · medium · large · extralarge` | `.fs-*` (5 gradini), `.title-*` (5 gradini) |
| **controlli e breakpoint** | `xs · sm · md · lg` | `.btn-xs` (25), `.btn-sm` (12), `.btn-md` (1), `.btn-responsive` (22), e ogni utility di griglia |

**Non è un conflitto: sono due sistemi che nominano due cose diverse.** Il kit chiama `small`
una *misura di testo* e `xs` una *taglia di controllo*, e le tiene separate ovunque. Quindi
`component/button/label/xs` **era già il nome del kit** — è la label di un `.btn-xs` — e
`body/small/regular` pure. Non c'era niente da rinominare da quella parte, e il fatto che
entrambi valgano 14px è una coincidenza di valore, non di ruolo (le interlinee lo dicono: 30
contro 20).

Quello che era sbagliato era **usare il vocabolario dei controlli per qualcosa che non è un
controllo**: nel kit un link **non ha una taglia**. Rinominati i quattro superstiti nella scala
tipografica, righe della tavola comprese:

`link/xs` → **`link/small`** (12/18) · `link/lg` → **`link/large`** (20/30) ·
`link/lg-hover` → **`link/large-hover`** · `link/md-hover` → **`link/medium-hover`** (16/24)

> **Prima di uniformare due vocabolari, controlla che parlino della stessa cosa.** La domanda
> «xs o sm?» presuppone che ci sia una risposta sola; contando gli usi nel CSS si scopre che il
> kit risponde «tutte e due, per cose diverse» — e la correzione giusta non è scegliere, è
> smettere di usare l'uno al posto dell'altro.

## Atto 157 — Due icone che non si possono più accendere insieme (07/08)

`link/default` era l'unica famiglia su nove a poterne accendere due: `Has Leading Icon` e
`Has Trailing Icon`, entrambi BOOLEAN e quindi indipendenti per costruzione.

Rifatta con la forma che **due sorelle nella stessa libreria già usavano** —
`button/text/on-white` e `on-light`: la **presenza** è un booleano (`Has Icon`), la
**posizione** è un asse VARIANTE (`Icon Position = leading | trailing`). Il set passa da 2 a 4
varianti; in ciascuna un solo `icon-wrap` è legato a `Has Icon` e l'altro è spento e senza
riferimento.

Verificato in call separata su tutte e quattro: **nessuna può accenderne due**, perché in
nessuna esistono due nodi legati a una property di visibilità.

Riscritto nello stesso commit il template Code Connect, che leggeva i due booleani spariti —
`getBoolean` su una property inesistente torna `undefined` **senza dire niente**, quindi il
difetto sarebbe stato invisibile. `npx tsc --noEmit`: nessun errore.

> **Quando l'API non sa imporre un vincolo, la risposta non è la disciplina: è cambiare il
> tipo.** Due booleani mutuamente esclusivi sono un invariante che nessuno può far rispettare;
> un asse variante con due valori è lo stesso invariante reso **impossibile da violare**. E non
> l'ho dedotto: l'ho trovato censendo le famiglie sorelle e scoprendone due che il problema non
> ce l'hanno. **La soluzione era già in casa, scritta da qualcun altro.**

⚠️ Trappola incontrata mentre lo facevo, e già nota: **il clone di una variante perde i
`componentPropertyReferences`**. Le due varianti `trailing` sono arrivate con `{}` al posto dei
riferimenti, e se non li avessi riscritti esplicitamente sarebbero rimaste due varianti in cui
l'icona non risponde a nessuna property — un difetto che non cambia la resa di default.

## Atto 158 — Il titolo della card reactive prende la misura che il kit rende (07/08)

L'utente aveva ragione a metà: **lo stile non mancava, mancava il consumatore** — e il
consumatore aveva il difetto.

`Card/reactive/default` ha un asse `cta-on-heading`, e nella variante `true` il titolo è
un'istanza di `link/default` la cui label rendeva **16/24** (`body/medium/semibold`), cioè la
misura di `.btn-link`. Il kit invece, su `cards-reactive-02.html`, ha un `<a>` **nudo dentro
l'h3** — nessuna classe `.btn` — che eredita i 20/30 dell'heading e prende solo il colore
del link:

```
h3.cards-text-heading    20/30 · w600 · #1A1C1E
  └ a                    20/30 · w600 · #0047BB · nessun underline · 1 icona
```

Applicato `component/link/large` con una guardia che rifiuta se lo stile non è 20/30 Semi Bold.
Verifica in call separata: **20/30 · Semi Bold · #0047bb**, identico al kit su tutti e quattro i
campi. E `component/link/large` smette di vivere solo sulla tavola dei campioni.

> **Resta una tensione di modello, dichiarata e non risolta.** In Figma quel titolo è
> un'istanza di `link/default`, che modella `.btn-link`; nel kit sono **due elementi con ancore
> diverse** — uno ha le classi `.btn`, l'altro è un `<a>` nudo dentro un heading. Oggi
> coincidono perché ho sovrascritto lo stile sull'istanza, ma la coincidenza non è strutturale:
> se domani `.btn-link` cambia misura, questa istanza non deve seguirlo. Il modello giusto è un
> componente distinto per il link-in-heading. → PIANO.

## Atto 159 — Le variabili tipografiche, e i quattro salvati dal terzo carrier (07/08)

«Abbiamo sistemato gli stili ma è rimasta un bel po' di sporcizia.» Vero, ed era in buona parte
**sporcizia che avevo appena prodotto io**: sistemare gli stili lascia orfani i token che quegli
stili tenevano vivi.

**146 variabili tipografiche** (40 primitive · 51 Semantic · 29 Responsive · 16 Typography
Variant · 10 Component). Candidate orfane al primo giro — zero alias entranti, zero stili:
**25**.

> **Poi ho interrogato il terzo carrier, e ne ha salvate quattro.** «Zero riferimenti» è una
> frase vera solo dei portatori che hai interrogato, e i portatori sono **tre**: alias, stili e
> **nodi**. `component/hero/heading/margin-top` risultava orfano da alias e da stili, ed è
> legato su **33 nodi** di Section — cancellarlo avrebbe spostato il margine dell'h1 di tutte le
> intro. Con lui si sono salvati `component/content-heading/{font-size,line-height}` e
> `component/list-item/font-size`, legati per nodo sulle righe della tavola dei campioni.

**Cancellate otto**, tutte orfane su tutti e tre i carrier e tutte orfanate dal lavoro sugli
stili:

| variabile | orfanata da |
|---|---|
| `offcanvas/title/{font-size,line-height,letter-spacing}` | la fusione di `component/offcanvas/title` in `heading/large` (atto 154) |
| `component/abstract/hero-subtitle/{font-size,line-height}` | la cancellazione di quello stile (atto 153) |
| `variant/heading/{size,line-height,letter-spacing}/large` | `heading/large` reso costante, quindi senza ramo pop (atto 152) |

### Quello che NON ho cancellato, e perché

- **Otto primitive inutilizzate** (`typography/size/{4,7,11,12,14,15,16}`, `line-height/6`). Una
  primitiva è un **gradino di una scala**, non un token con consumatori: togliere i gradini
  liberi rompe la scala come scala, e il prossimo valore fuori tabella sembrerà legittimo.
  Restano.
- **`component/abstract/advantage/{font-size,line-height}`** (16→18, 24→26): orfane oggi, ma
  sono **il carrier giusto** per la voce di lista dell'advantage, che è una voce di PIANO
  aperta. Cancellarle vorrebbe dire ricrearle fra due giorni.
- **`component/content-heading/letter-spacing`**: orfana, ma le sue due sorelle sono vive per
  nodo. Togliere un terzo di una tripletta lascia una struttura peggiore di quella che pulisce.
- **`semantic/typography/body/{size,line-height}/large`**: è la fascia Responsive di `body/large`,
  oggi scavalcata dal token Semantic esattamente come lo era quella di `medium` prima dell'atto
  152. È il posto dove andrà la rampa se il kit ne ha una: da misurare, non da cancellare.

> **La differenza fra sporcizia e struttura non è il numero di consumatori.** Quattro di queste
> hanno zero consumatori *e vanno tenute*, e otto ne hanno zero *e vanno tolte*: quello che
> distingue è se il vuoto è un residuo di qualcosa che è morto o **il posto preparato per
> qualcosa che deve arrivare**.

## Atto 160 — Il peso dell'h1, e il duplicato che esisteva perché lo stile era sbagliato (07/08)

Due segnalazioni a occhio dell'utente, e due esiti opposti.

### «Il titolo mi sembra più leggero di quello del kit»

**Il peso è giusto**, e stavolta l'occhio non ha trovato niente — ma la verifica è servita a
chiudere un dubbio che una misura sola non chiudeva. Tre prove indipendenti:

1. **Il font che serve c'è ed è caricato.** `document.fonts` sul kit renderizzato: `Inter 600
   loaded`. Era l'ipotesi da escludere per prima — `getComputedStyle` riporta il peso
   *dichiarato*, e se il file da 600 non ci fosse il browser userebbe il più vicino
   disponibile continuando a dire «600».
2. **La larghezza del testo reso.** Stessa stringa, stesso corpo, stessa spaziatura: il kit
   misura **439,8**, la sonda Figma **440,0** a Semi Bold e **443,0** a Bold. Lo scarto fra i
   due pesi è 3px su 440 — piccolo, ma il kit cade sul primo a due decimi.
3. E il nodo reale porta `Semi Bold` via `heading/extralarge`.

Quello che resta è la **rasterizzazione**: il kit dichiara `text-rendering: optimizeLegibility`
su tutte le facce, e il testo di Chrome a parità di peso non ha lo stesso spessore apparente di
quello di Figma. È una differenza di motore, non di font.

> **Una larghezza di 0,2px di scarto è una prova più forte di un peso dichiarato**, perché il
> peso dichiarato non dice quale file è stato usato e la larghezza sì.

### «Vedo ancora stili che non dovrebbero esserci, come phone-number-link»

Qui invece l'occhio aveva ragione, ma la cura non era cancellare. Cercata l'ancora:
`.panel-cards-default-call .callnumber-elem` (core.css:9456-9461), misurata dal DOM a 375 e
1200 — **20/28 · peso 600 · sottolineato · #0047BB**, invariante col breakpoint.

Lo stile Figma diceva 20/**30**. Cioè: **il duplicato esisteva perché lo stile era sbagliato.**
Con l'interlinea corretta a 28 (`typography/body/line-height/large`, verificata a 28 prima di
scrivere) `component/card/phone-number-link` **smette di coincidere** con `heading/small-hover`
e con `component/link/large-hover`, e il gruppo di tre si scioglie da solo.

> **Prima di fondere due stili identici, chiedi se lo sono per merito o per errore.** Tre stili
> con la stessa firma sembravano una ridondanza da sfoltire; uno dei tre aveva semplicemente il
> numero sbagliato, e la fusione avrebbe **congelato l'errore dentro il sopravvissuto** —
> rendendolo per giunta irrintracciabile, perché il nome che portava l'ancora sarebbe sparito.

Restano tre coppie con firma identica, e sono di natura diversa: `heading/small` =
`component/link/large` e `heading/small-hover` = `component/link/large-hover` (il link grande
*è* il titolo colorato da link — coincidenza vera, e con ancore distinte: `.title-small` e
`.cards-text-heading a`), e `component/abstract/subtitle` = `body/large/regular` alla banda di
default, che divergono a `pop` e quindi non sono un duplicato.

## Atto 161 — I nomi degli stili, presi dal vocabolario del kit (07/08)

Stessa regola dell'atto 156: non decidere il vocabolario, **leggerlo nel kit**. Le utility di
peso sono esplicite — `.fw-thin · .fw-light · .fw-regular · .fw-medium · .fw-semibold ·
.fw-bold` (200→700). **`strong` non esiste nel kit**, ed era il nome che Figma dava al 700
accanto a un `semibold` che invece il nome giusto ce l'aveva: due vocabolari sullo stesso asse.

**13 rinomine**, tutte a resa zero, righe della tavola dei campioni comprese:

- **peso** → `body/{extrasmall,small,medium,large}/strong` → `.../bold`;
  `component/cart/title-strong` → `title-bold`; `component/consultant-name/strong` → `bold`.
  Ora l'asse dei pesi dice `regular · semibold · bold`, e i tre nomi sono i tre nomi del kit.
- **ripetizione cartella/foglia** → `component/pricing/price-detail-cent` → `detail-cent` (e
  `-unit`, `-word`, più `price-discount` → `discount`); `component/list/list-item-link` →
  `item-link`. La cartella dice già la famiglia: ripeterla nella foglia è rumore che il pannello
  Assets mostra due volte.
- **vocabolario dei controlli fuori posto** → `component/data/{body-md,title-md}` →
  `{body,title}`. Il `md` non distingueva niente: sono gli unici due della cartella, e non
  esiste nessun `.data-md` nel kit.

Verifica dopo: **zero residui `strong`, zero ripetizioni cartella/foglia**. L'unico vocabolario
di controlli rimasto è `component/button/label/{xs,md,xs-hover}`, ed è **giusto**: `.btn-xs` e
`.btn-md` sono classi del kit, quindi lì `xs` nomina una taglia di controllo e non un corpo.

### Il nesting, e l'asimmetria che va tenuta

Profondità: **6 stili a due livelli** (`heading/*`), **39 a tre**, **4 a quattro**
(`component/button/label/*`, `component/link/lever/label`).

`heading/<taglia>` non ha il livello del peso mentre `body/<taglia>/<peso>` ce l'ha, e sembra
un'incoerenza: non lo è. Nel kit **un heading ha un peso solo per gradino** — `h1` è 600, `h2`
è 700 — mentre il body ne ha tre allo stesso corpo. Un livello che porterebbe sempre lo stesso
valore non è simmetria, è una cartella vuota.

> **La coerenza di un albero non è che tutti i rami abbiano la stessa lunghezza: è che ogni
> livello risponda a una domanda che ha più di una risposta.** Aggiungere `heading/small/default`
> per pareggiare `body/small/regular` avrebbe reso l'albero regolare e la libreria peggiore.

## Atto 162 — Otto token che duplicavano un semantico, e la mappa di dove stanno (07/08)

Applicata la regola dell'atto precedente. Ripuntati **3 campi di stile** e **6 legami per nodo**
sui token semantici, poi cancellati gli **otto** token di componente che non aggiungevano
niente. **138 → 130 variabili tipografiche.**

| tolto | perché |
|---|---|
| `component/abstract/subtitle/{font-size,line-height}` × **2 collection** | firma identica a `semantic/typography/body/{size,line-height}/large` alle 8 combinazioni |
| `component/content-heading/{font-size,line-height,letter-spacing}` | idem contro `semantic/typography/heading/*/medium` |
| `component/abstract/hero-heading/font-size` | idem contro `semantic/typography/heading/size/extralarge` — **solo la dimensione**: l'interlinea (36 contro 42) è una proprietà vera del carosello e resta |

> **«Sei nomi» erano otto variabili**, e la guardia dello script se n'è accorta rifiutandosi di
> partire: `component/abstract/subtitle/font-size` esiste **in Responsive e in Typography
> Variant**, perché la prima aliasa la seconda a `lg`. È la collisione di vocabolario già vista
> sui bottoni, qui in forma benigna e voluta — ma cancellare «per nome» ne avrebbe presi due
> quando ne intendevo uno. E l'ordine conta: prima la Responsive, che aliasa; solo dopo la
> Typography Variant resta davvero orfana.

### La mappa: dove stanno le 130, e quanto di «sparso» è voluto

| tier | collection | quante |
|---|---|---|
| primitivo | `.Primitives` (1 modo) | 40 |
| semantico | `Semantic` (1 modo) | 51 |
| semantico | `Responsive` (4 modi) | 11 |
| semantico | `Typography Variant` (2 modi) | 8 |
| componente | `Component` (1 modo) | 7 |
| componente | `Responsive` (4 modi) | 10 |
| componente | `Typography Variant` (2 modi) | 3 |

**Il tier sta nel nome, la collection dice su quale asse il token varia.** Un token semantico
vive in tre collection diverse a seconda che sia costante, che cambi col breakpoint o che cambi
con la variante tipografica — e non è disordine, è l'unico modo di esprimerlo in Figma, dove i
modi appartengono alla collection e non alla variabile. Un token che varia su **due** assi si
scrive come due variabili omonime che si aliasano, ed è esattamente la coppia di cui sopra.

> **La sensazione di «sparso» è vera e la causa non è la sporcizia: è che Figma non ha un asse
> per tier.** Chi legge il pannello vede sette caselle e ne cerca tre. L'unica difesa è che il
> **prefisso del nome dica sempre il tier** — `typography/…` e `semantic/typography/…` sono
> semantici, `component/…` è di componente — e oggi, dopo questo giro, quella regola non ha più
> eccezioni fra le 130.

## Atto 164 — Il focus ring degli input, e la regola che il kit scrive per esteso (07/08)

«Perché qui abbiamo reso visibile il focus ring? Non possiamo fare una booleana come nei
button?» — due commenti, su `text-field` e su `select`. La risposta viene dal kit e conferma la
proposta dell'utente, ma la ragione è più precisa di «uniformiamo».

Misurato dal DOM su `ui-elements-form.shtml`, con **caso positivo di controllo** (verificato che
`document.activeElement` fosse davvero l'elemento): sul fuoco l'input fa **due cose insieme**,
e sono due decorazioni distinte —

- il **bordo** passa da `#909194` 1px a **`#0047BB` 2px**: è il campo che si accende;
- compare un **outline `#E47701` 3px**: è l'anello di accessibilità.

E il CSS dice quando: `core.css:1394-1406` **sopprime l'anello** su
`*:focus:not(:focus-visible)`, con `.form-control:focus:not(:focus-visible):not(.focus-mouse)`
nominato per esteso. Cioè **col mouse il campo si accende e l'anello non c'è**; da tastiera
compaiono entrambi.

> **Quindi l'anello è ortogonale allo stato, e la prova non è l'analogia coi bottoni: è che il
> kit rende entrambe le combinazioni.** `state=active` senza anello non è uno stato inventato —
> è quello che si vede cliccando. Un anello cablato dentro la variante depenna una delle due
> rese che il kit produce davvero.

Applicato alle **quattro famiglie** che lo tenevano fisso — `select`, `text-field/text-field`,
`text-field/search`, `text-area/text-area` — per **6 varianti** in tutto: property `Focus Ring`
BOOLEAN con default `false`, nodo `focus-ring` legato alla property e spento. Le altre undici
famiglie (toggle ×4, `square-control`, i cinque bottoni, i due link) ce l'avevano già.

Verifica in call separata sulle **nove famiglie con anello**: tutte con la booleana, tutti i
nodi legati, tutti spenti di default. Prima erano 5 su 9.

> **Il default `false` non è una preferenza estetica: è la resa più frequente.** Il fuoco da
> mouse è il caso comune, e mettere l'anello di default vorrebbe dire che ogni istanza nasce
> mostrando lo stato da tastiera.

## Atto 165 — La barra di progresso del carosello, e i tre scrittori del colore (07/08)

Commento delle 11:04, «la barra di progresso rende molto diversamente dal kit», riaperto
dall'utente: «non è fatto, fai verifica visiva». Aveva ragione, e la mia chiusura precedente
era viziata nel metodo — poggiava su uno scatto del **set isolato**, dove i puntini stanno su
fondo bianco. Il pin cadeva invece su `12456:50`, l'istanza dentro `hero-homepage`
`breakpoint=md`, dove il fondo è la fotografia viola dell'hero.

**Il difetto era un fill `#FFFFFF`** messo come override sul primo puntino delle tre varianti
di `.atoms/carousel-b`. Su bianco non si vede; sul viola dipinge una pillola bianca dove il kit
lascia passare lo sfondo.

**La resa del kit non sta nel CSS.** `createHeroProg()` (`poste-it.js` 452-517) riscrive
**inline**, a ogni tick dell'autoplay, `background` e `border` di ogni puntino:

```
inattivo   background #909194                                            border 1px #909194
attivo     background linear-gradient(90deg,#0047bb, N%, transparent N%) border 1px #0047bb
```

Quindi l'interno del puntino attivo oltre N% è **trasparente**, e il
`background-color: #5d5e61` del foglio (`core.css:7097`) è un colore che il kit **non rende
mai**. L'unica cosa che riprende il sopravvento è l'hover, perché
`.slick-dots li button:hover` del tema vendor dichiara `background: #4270e4 !important` — e
l'`!important` batte l'inline. Tre scrittori in fila: foglio, inline del JS, `!important`.
Leggerne uno solo dà una risposta sicura e sbagliata.

Corretto, oltre al bianco: l'allineamento verticale (i puntini stavano 3px sotto l'asse del
glifo; ora il contenitore è `counterAxisAlignItems: CENTER` e il `wrap` non ha più padding
verticale) e il gap glifo→puntini, che era 15/21/21 contro i 23,25 · 27,25 · 23,25 · 29,25
misurati.

**Misura ink-to-ink, non box-to-box.** Il glifo del kit è il carattere `⏸` del font `slick`
(18px, `#0047bb`); quello di Figma è `dettaglio/057a-pause-m` della library esterna. Confrontare
le due *scatole* confronta due padding. Segmentando lo scatto d'elemento a scala 4 in colonne
con inchiostro si ottengono le estensioni vere: kit 15,5 × 15,5, due barre da 6,5 con 2,5 di
stacco; Figma 15. La differenza di artwork **non è stata compensata** — la regola di questo file
è che le icone arrivino dalla library così come sono — ed è dichiarata in descrizione.

> **Un valore che deve variare per istanza e sta su un layer annidato non può essere un
> override: dev'essere una variante.** `progress.resize()` su un figlio di istanza annidata
> **riesce e non fa niente**; `progress.x = 0` sullo stesso nodo **solleva**
> «This property cannot be overridden in an instance». Una proprietà geometrica dice la verità
> e l'altra mente, sullo stesso nodo, nella stessa call. Per questo `completion` ha ora un
> quarto valore `partial` (42%) invece di un `progress` ridimensionato: le tre varianti nuove
> non sono enumerazione, sono l'unica forma che l'API concede.

> **La scelta dichiarata.** Nel kit il pulsante play/pausa è `position:absolute` con
> `left: calc(50% - 576px)` dentro un contenitore **fluido**: la sua distanza dai puntini cambia
> con continuità col viewport e **nessun numero fisso è fedele in tutta la banda**. Resta un
> fratello in auto-layout col gap misurato alla larghezza canonica; su `sm-lg` è stato preso il
> valore di sm, e che a lg il kit ne faccia 2 in più è scritto sul componente.

Corretti di conseguenza i due template Code Connect. Quello del puntino emetteva uno
`<span class="prog-dots">` che **il kit non produce mai**: la classe ha regole nel CSS
(`core.css` 7108-7111, e `display:none` sotto 768 alla 7298) ma nessun codice la crea —
`document.querySelector('.prog-dots')` è null a tutte e quattro le larghezze. Ora emettono lo
stile inline, che è l'unica cosa che produce la resa. Ed entrambi mappavano `sm`/`xs`, valori
che **sull'asse non esistono**: due mappature morte e le tre reali (`xs`, `sm-lg`, `md`) che
restavano `undefined`.

## Atto 166 — Sette commenti chiusi, e due difetti trovati dal clone (07/08)

Giro sui commenti aperti del 07/08. Tre di quelli chiusi non erano il difetto descritto.

**«lo spazio fra i box non mi sembra corretto»** (14:32, sui box di `advantage-specs`): lo
spazio era **giusto** — 8px, `margin 4+4` con first/last azzerati, `core.css` 11629-11653.
Sbagliata era la **larghezza del gruppo**. Nel kit `.advantage-specs` *è* la cella
`col-sm-12 col-md-10` di una riga annidata dentro `.abstract-advantage`, quindi il contenuto
vale **351 · 410 · 444,6 · 541,8** — esattamente i valori che il token
`component/abstract/advantage/specs-max-width` porta già e che **nessuno aveva legato**. Lo
slot prendeva tutta la larghezza di `.abstract-advantage` (fino a 655 a lg): coi box più larghi,
un gap di 8 *sembra* sbagliato. Legato `maxWidth` al token, che risolve per variante perché
tutte e venti pinnano il proprio modo.

Trovato per strada un secondo difetto, e vale come regola:

> **Un bordo CSS si somma a una scatola ad altezza `auto`; uno stroke `INSIDE` di Figma no.**
> Con `border-box` e altezza automatica, `border: 1px` rende l'elemento 2px più alto. In Figma
> lo stroke `INSIDE` dipinge *dentro* il padding, quindi la scatola resta corta di
> `2 × strokeWeight` su ogni asse: i box erano 72/76 contro i 74/78 del kit e nel modello non
> si vedeva niente di storto. L'equivalente è **stroke `INSIDE` + `strokeWeight` aggiunto a
> ogni lato del padding**. `OUTSIDE` non è il rimedio: non partecipa al dimensionamento
> dell'auto-layout. Dopo la correzione le misure coincidono col DOM al centesimo —
> 111,67×74 / 131,33×78 / 142,87×78 / 175,27×78.

**«testo tagliato»** (12:21, `banner-campaign` a sm): non era la stringa, era il clip. Il
blocco di testo aveva 166px per 196 di contenuto, e il colpevole erano le **frecce del
carosello, in flusso** dove nel kit sono assolute (`.slick-prev`/`.slick-next`, 36×36,
`bottom 2`, `right 24` e `68`). Portate fuori flusso, tolto il clip (nel kit
`.campaign-text-wrap` è `overflow:auto`: il contenuto non si perde), e il blocco bottone
riportato agli **84** del kit — portava 8px di troppo. Messi i testi verbatim del kit al posto
dei lorem.

**«nelle anteprime vanno previste tutte le casistiche in showcase del kit»** (14:32): il blocco
che diceva «le 5 casistiche nello slot» ne mostrava **una sola, cinque volte** — cinque altezze
identiche a 508. L'ho scoperto **clonandolo** per farne la versione xs.

> **Cambiare una property VARIANTE su un'istanza scarta gli override dentro i suoi slot.** Gli
> override annidati sopravvivono a uno scambio *per nome* — è vero e sta già scritto qui — ma
> solo per il contenuto che lo scambio conserva. Impostando `breakpoint` su un'istanza il
> contenuto dello slot viene **riseminato dal default della nuova variante**, e il difetto è
> plausibile perché quel default è un caso vero. Il segnale è aritmetico: cinque righe con
> cinque altezze uguali dove i template ne hanno cinque diverse.

Perché due bande e non quattro: è misurato (atto 134), dei cinque template **solo `elenco`
rifluisce, e a md**. xs e lg coprono entrambi i regimi; ogni altra colonna sarebbe una copia.

**«spazio vuoto»** (Outcome): il contenitore esterno non aveva auto-layout e teneva il figlio a
`y=208`. **«sistemare»** (pin a `y = −68`, sopra la riga): la sezione `Carousel servizi` aveva
margine inferiore **−156**, cioè uno sbordamento.

**«devono reggere anche nella versione dark»**: censite tutte le vernici del sottoalbero di
`.building-blocks/abstract-advantage` — **zero letterali**. Le regole `.mode-dark` che nel kit
toccano questa famiglia sono **tre**, lette sull'elenco completo delle `.mode-dark` di
`core.css`, e sono tutte portate. Le sole variabili a un modo (filetto della riga tabella, disco
del list-check, accento) sono corrette **così**: il kit non le cambia in dark. Resta una cosa, e
non è un valore — la **sottolineatura** dei link in dark, che Figma non lega a una variabile.

**«dei building blocks non serve mantenere l'anteprima»**: censimento, niente da togliere. I
blocchi `ANTEPRIMA` in tutto il file sono cinque, tutti su Abstract, tutti di `hero/intro`, che
è pubblico.

**«check» sulle icone social**: cinque su sei sono **vettori disegnati nel file**; solo `mail` è
istanza remota. L'incoerenza dentro il set è il segnale. Il kit usa lo sprite (`503a-facebook-c`
e compagni) e nella library quelle icone non risultano: i vettori locali restano — sostituirli
con un segnaposto peggiorerebbe la resa — ma la lacuna è ora scritta sul set e in PIANO.

> **La REST di Figma non sa risolvere un commento, e stavolta con una prova.** Otto forme
> provate, tutte 404 — ma il verdetto vale perché c'è il **controllo positivo**: un `POST` di
> risposta sullo stesso thread risponde 200. Quindi non è il token, non è il path base:
> l'endpoint non esiste. Su ciascun thread è stata scritta la risposta con l'esito, così
> risolvere resta un click.

Cancello d'igiene ripassato su tutte le page: `Abstract` era a **−3948** (cresciuta con le
anteprime nuove), e fuori squadra anche `Banner campagna`, `Pill showcase`, `Messages`, `Links`
e `Button groups` — quest'ultima per **mezzo pixel**, chiuso arrotondando il contenitore e non
la sezione.

## Atto 167 — La sottolineatura in dark non esiste, e il difetto era nel mio strumento (07/08)

Due lavori chiesti insieme: lo **sweep** del kit per un link di testo nudo su fondo scuro, e la
**correzione** di `.atom/breadcrumbs-item`. Il primo chiude una voce; il secondo si è dissolto
mentre lo verificavo, e al suo posto ne è uscito uno diverso.

### Lo sweep: 54 pagine, 142 link su fondo scuro, **zero nudi**

`scratchpad/sweep-link-dark.mjs` — tutte le `.shtml` sotto `pages/`, scoperte dal filesystem,
a 1200 e 375, contando solo gli `<a>` con box non nullo. Dieci pagine rendono un `.mode-dark`;
dentro ci sono **142 link**, e tutti e 142 sono `.btn` (136) o voci di breadcrumb (6). **Nessun
link di testo nudo su fondo scuro in tutto il kit.**

Quindi `.mode-dark a { text-decoration: underline }` (`core.css:232`) non aggiunge mai una
sottolineatura che non ci sia già: sui bottoni è scavalcata da `text-decoration: none`, sulla
breadcrumb è ridondante perché la voce è sottolineata **anche in chiaro**. La voce «i link in
dark vogliono una sottolineatura che Figma non sa portare col modo» **si chiude**, e non perché
si sia trovato un rimedio: perché non c'era il problema.

> **Un catch attorno a una pagina che non esiste produce uno zero che si legge come un dato.**
> La sonda di ieri girava su otto nomi scelti a mano; **due non esistevano**
> (`scheda-concept-b02-base`, `scheda-concept-b05-elenco-np` — i nomi veri sono
> `b02-elenco-np` e `b05-base`), e uscivano come «0 link resi». Il campione dichiarato era 8 e
> quello reale 6. Lo sweep scopre le pagine dal filesystem e **conta e stampa** i fallimenti:
> 0 su 54. La regola era già scritta — *una sonda che fallisce deve fallire forte* — e l'ho
> ripetuta lo stesso.

### Il difetto della breadcrumb non esisteva: `findOne` mi aveva dato il nodo sbagliato

Avevo riferito che in `.atom/breadcrumbs-item` la sottolineatura stava solo sulle varianti
`first=true`. È falso. Avevo letto con `v.findOne(n => n.type === 'TEXT')`, che restituisce il
**primo** TEXT dell'albero: sulle varianti `first=false` quel nodo è il **separatore** (`/`) o
la **freccia** (`→`), non la `Label`. Leggendo la `Label` per nome, tutte e otto le varianti
sono conformi al kit — `current=false` sottolineato, `current=true` no — e anche corpo,
interlinea e peso coincidono (14/24, 600, misurati su tre pagine × due temi × due larghezze).

> È la trappola già scritta al §6a in un'altra forma: **quello che cerchi per tipo, in un albero
> di componente, va cercato per nome.** E il costo non è simmetrico: un falso difetto fa
> *scrivere* su un componente sano.

### Quello che c'era davvero: due stili col nome invertito

I due stili di testo differiscono per la sola decorazione, ed erano nominati al contrario di
quello che vestono:

| prima | decorazione | la porta | ora |
|---|---|---|---|
| `component/breadcrumb/active` | UNDERLINE | le voci **non correnti**, cioè i link | `component/breadcrumb/link` |
| `component/breadcrumb/default` | NONE | la voce **corrente** | `component/breadcrumb/current` |

Nel kit `active` è la classe della voce corrente (`li.active`, `core.css:8929`) — cioè
esattamente quella che lo stile chiamato «active» **non** vestiva. E «default» non diceva quale
delle due. Rinominati sul vocabolario del kit, con l'ancora scritta in descrizione (erano
entrambe vuote), e aggiornate le due etichette rimaste al nome vecchio sulla tavola Foundations.

> **Due stili identici tranne un campo sono il posto dove un nome sbagliato non si vede.** Nessun
> confronto di valori li distingue: il difetto è solo nel nome, quindi nessun censimento
> geometrico o di token lo trova. Lo trova solo chi chiede *chi porta questo stile* — e la
> risposta era «l'opposto di quello che dice l'etichetta».

## 27/09 — giro di pulizia: variabili, stili, Foundations

Censimento delle variabili via REST (`/variables/local`), legami diretti su **17 page e 193 926 nodi** (bande aperte
comprese), alias e property.

| variabile | esito | perché |
|---|---|---|
| `component/button/group/responsive-margin` | **cancellata** | `⛔` dal 24/09, zero legami, zero alias |
| `component/header/slim/show-label-notify` | **cancellata** | falso a tutte le bande, un consumatore solo (`bacheca`, `area=my`): legame sostituito col letterale, altezza 44 invariata |
| `component/header/main/show-label-menu` | **tenuta, `⛔` tolto** | la «coppia show-collapsed-menu / show-extended-menu» che la sostituiva **non esiste**: è l'unico carrier dell'etichetta «Menu» nelle due varianti `area=public` |
| `component/header/menu-icon/bg` | **tenuta, `⛔` tolto** | idem: la «struttura a due rami» non esiste; porta il cerchio di `icon-round-yellow` (trasparente a xs) nella main di `navbar-object` |
| remota `component/card/margin-bottom` (da un'altra copia della libreria) | **ripuntata** sulla gemella locale | 2 `row-cards` di `posteid`, altezze invariate |

> **Una descrizione `⛔` che nomina il proprio sostituto va verificata sul sostituto.** Tutte e due rimandavano a una
> struttura mai costruita: la marcatura avrebbe portato alla cancellazione dei soli carrier di un comportamento vivo su
> 368 istanze. È la classe «rinvio a un buco» di `CLAUDE.md`, applicata a una variabile.

Stili: `.component/carousel/servizio/label` → `services` (vocabolario del 03/09); `box-messages-standing/heading` e
`table/figcaption-note` legati ai semantici (erano gli unici stili di componente senza nessun legame); descrizioni ai due
effetti `.elevation/*` e ai due stili griglia. Restano senza legami, dichiarati: i `.documentation/*` (tavole interne) e
i `.extra/cookie-banner/*` (senza scala). Foundations: sei nomi stantii corretti (due esempi della sezione `Tokens` che
nominavano token inesistenti, quattro righe col prefisso `component/` che la collection non porta); il join nome-per-nome
ora risponde solo coi segnaposto.
⚠ **L'ordine non è un difetto visibile**: stili e variabili si leggono nel pannello per cartella e per percorso del nome,
e `moveLocalTextStyleAfter` rifiuta di spostare uno stile fuori dalla propria cartella — i «gruppi spezzati» della lista
piatta dell'API non compaiono a chi compone.
