# La famiglia `header`, chiusa sul lato variabili (27/08)

Primo giro del **ciclo per famiglia**: invece di una classe di difetto su 232 famiglie, una
famiglia sola portata a termine — token orfani, rampe, vocabolario, descrizioni.

Set `header` **2889:15493** (page Navigation, sezione Headers), 5 varianti
(`logged-user` x `area` x `sticky-cta`) + 4 BOOLEAN d'istanza, con le 4 colonne di anteprima
per modo. E' la famiglia piu' larga del file: **sta su tutte e 50 le pagine**.

## Il conto

| | prima | dopo |
|---|---:|---:|
| token `component/header/*` | 28 | 28 |
| **vivi** (almeno un consumatore) | 18 | **20** |
| **orfani non dichiarati** | 10 | **0** |
| deprecati con la ragione scritta | 0 | **8** |

Cancello: 200 frame, quattro somme di parte **identiche alla cifra**
(167 922,6424 · 130 124,0096 · 129 016,3335 · 128 567,4197 = **555 630,4052**), zero sbordi,
zero stantie. *Una famiglia si chiude senza muovere un pixel: tutto quello che c'era da
cambiare era invisibile alle altezze.*

## Che cosa era rotto, e non lo diceva nessuna misura

### Tre etichette nascoste a mano dove il kit ne governa la banda

Il set aveva **due generazioni al proprio interno**, e si distinguono dal portatore:

| variante | azioni della fedbar | etichetta «Assistenza» |
|---|---|---|
| `logged-user=no, area=public` | istanze di `.atom/top-menu-action` | **property `label`** legata ✓ |
| `logged-user=yes, area=public` · `area=my` | FRAME copiati dall'atomo | `visible: false` **a mano** ✗ |
| `area=vol` (slim) | FRAME | `visible: false` **a mano** ✗ |

Cablate tutte e tre. Effetto: a lg la fedbar loggata mostra «Assistenza» come nel kit, e a md
la barra slim mostra la sua. **Zero pixel di altezza** — la testata e' alta 64 fissi, quindi
nessun cancello numerico poteva vedere il difetto.

### `cta/label` era il caso da manuale, e non era cablato

`CLAUDE.md` cita `component/header/cta/label` da agosto come *la* forma raccomandata per
«cambia col breakpoint ma non e' struttura»: STRING per modo legata alla property. Il TEXT
della barra CTA diceva **«Invia ora» a codice fisso**, cioe' il valore di xs a tutte le bande;
il kit ha DUE bottoni, `hidden-xs` («Invia il tuo Pacco») e `visible-xs` («Invia ora»)
(`header-content-extra.html:11-12`). Legato `characters`.

> **Il token piu' citato del file era a zero consumatori.** Non e' un caso isolato: e' la
> stessa firma di `component/button/group/responsive-size`, anch'esso citato come forma
> esemplare e anch'esso orfano. *Quando un token e' documentato come esempio, nessuno controlla
> che sia usato — la documentazione fa da prova.*

### E una rampa sbagliata, che ho anche sbagliato a correggere

La prima correzione ha portato **tutti** i nomi utente su `fedbar/show-login-label` (da sm).
Sbagliato per meta': il kit ha **due** regole, e le pagine le usano in esclusiva.

| dove | classe | banda | pagine |
|---|---|---|---|
| fedbar loggata | `fedbar-object-login sr-xs-only` | da **sm** | `appuntamenti-home` (1) |
| navbar loggata | `navbar-object-login sr-xs-only sr-sm-only` | da **md** | `myposte/*` (6) |

Misurato dal DOM su `appuntamenti-home`: il `.fedbar-object` del nome utente rende **114,72
gia' a 768**. E `myposte/index` **non include nessuna fedbar** — solo
`navbar-content-default-logged.html` — quindi il suo `.atom/user` sta nella navbar e segue
l'altra regola. Rimesso `area=my` sul token della navbar.

> **Due token con la stessa forma e valori quasi uguali non sono un doppione finche' non hai
> guardato QUALE include li rende.** F/T/T/T e F/F/T/T differiscono di una banda sola: la
> tentazione di unificarli e' forte, e sarebbe sbagliata su sei pagine su sette. Il
> discriminante non e' il valore ne' il nome — e' la lista degli include della pagina.

### I due «Assistenza» che erano «Bacheca»

Due TEXT sui bottoni notifiche portavano ancora l'etichetta vecchia. Nel kit quel bottone dice
**«Bacheca»** con `sr-only`, cioe' non si vede mai. Corretti, e il nome del nodo ora lo dice —
altrimenti il prossimo censimento delle etichette nascoste li ricabla.

> ⚠ E il mio predicato ha preso un nodo di troppo: **il TEXT dentro `.atom/top-menu-action`,
> che e' un'istanza**, dove il testo viene dalla property `Etichetta`. Scriverne i `characters`
> crea un override che scavalca la property. Ripristinato. *Un predicato «TEXT senza legame di
> `visible`» non distingue «etichetta vecchia rimasta li'» da «etichetta governata da un altro
> carrier»: prima di scrivere su un TEXT, guarda se sta dentro un'istanza.*

## Le otto deprecate, e perche'

| token | superata da | ragione |
|---|---|---|
| `top/show-label-help` | `show-assistenza-label` | stessi valori, doppione fra generazioni |
| `top/show-label-login` | `fedbar/show-login-label` | stessi valori |
| `main/show-back` | `slim/show-action-back` | stessi valori, gia' cablata |
| `main/show-label-menu` | `main/show-{collapsed,extended}-menu` | il Menu cambia **forma**, non nasconde un'etichetta |
| `menu-icon/bg` | la struttura a due rami | a xs il cerchio non c'e', da sm lo dipinge un semantico |
| `main/logo-height` | `logo/width` | l'altezza del marchio e' derivata: legarla lo deformerebbe |
| `slim/show-label-notify` | — | **senza ancora nel kit**, e i quattro modi valgono `false` |
| `top/show-bar-from-sm` | property `show-top-bar` | **una pagina su 37** (`banner.shtml:22`): scelta per pagina, non per modo |

Nessuna cancellata: la library e' pubblicata, quindi «zero consumatori in questo file» non e'
«zero consumatori» — la guardia che autorizzerebbe (`hiddenFromPublishing`) qui non vale.

## Due rinomine, e il criterio

- `fedbar/show-assistenza-label` → **`show-assistenza-label`**. Non appartiene a una barra: e'
  **letteralmente la stessa tripla di classi** (`sr-xs-only sr-sm-only sr-md-only`) nella
  fedbar e nella navbar loggata. Un nome che nomina la barra sarebbe falso in meta' dei casi.
- `top/show-label-user` → **`main/show-label-user`**. Stava nel gruppo della fedbar (`top/`) e
  descrive la navbar (`main/`), con la rampa della navbar.

> **Il gruppo nel nome di un token e' un'affermazione verificabile, e queste due erano false.**
> Chi cerca la regola della navbar sotto `main/` non trovava niente e ne creava una nuova — che
> e' esattamente come nascono i doppioni che questo stesso giro ha deprecato.

## ⚠ Aperta: `header` non ha un template Code Connect

E' la famiglia su tutte e 50 le pagine, e in `code-connect/navigation/` non c'e'
`header.figma.ts` — ci sono `header-cart-bar`, `atom-top-menu-action`, `offcanvas-default`,
ma non la testata. La mappa degli include e' pronta:

| variante | fedbar | navbar |
|---|---|---|
| `logged-user=no, area=public` | `header-content-fedbar.html` (36 pagine) | `navbar-content-default.html` (35) |
| `logged-user=yes, area=public` | `header-content-fedbar-logged.html` (1) | `navbar-content-default.html` |
| `logged-user=yes, area=my` | — | `navbar-content-default-logged.html` (6) |
| `logged-user=no, area=vol` | — | `navbar-content-app-flusso.html` (2) |
| `sticky-cta=yes` | + `header-content-extra.html` (14) | |

⚠ `navbar-content-iniziative.html` non e' incluso da **nessuna** pagina: e' un include morto,
gia' nella classe censita il 01/08.

## Il template Code Connect: c'era, e cercandolo nella cartella sbagliata avevo concluso di no

⚠ **Ho scritto un `code-connect/navigation/header.figma.ts` da zero, e ne esisteva già uno in
`code-connect/section/header.figma.ts`** — stesso `node-id`, stesso `id: 'header'`. Il mio
`grep -rl header code-connect` aveva elencato i file che *contengono* la parola, poi avevo
listato `code-connect/navigation/` e concluso «non c'è». È la quarta volta in questo repo che
**il selettore per nome trova oggetti diversi da quelli che cerchi**, e la prima in cui il
costo è aver scritto un doppione: due file con lo stesso `id` sarebbero stati un difetto vero.
Il duplicato è stato cancellato e il lavoro **fuso** in quello esistente, che ha la storia.

Il template c'era e **descriveva la testata a metà**: leggeva 4 property su 7 ed emetteva la
**stessa navbar per tutti e tre gli ambiti**, cioè disegnava la pubblica anche per `my` e per
il flusso. Le sue stesse DIVERGENZE lo dicevano — punti 4 («manca la ricerca»), 5 («il secondo
`.fedbar-wrap` non viene emesso») e 6 («l'ambito `my` ha un'altra voce a sinistra») — ed erano
lì da settimane.

> **Una lista di divergenze scritta bene è un backlog, e questo lo dimostra: le tre voci
> aperte erano esattamente le tre cose da fare.** Chiuse tutte e tre, più `<header>` senza
> `sticky` per il flusso e le tre triple `sr-*-only` misurate.

`npx tsc --noEmit` pulito; `check_template_props_unread` non lamenta più property non lette.

## ⚠ I due dump delle property sono STALE, e i gate mentono di conseguenza

`node tools/check_template_props.mjs` e `check_template_enums.mjs` riportano tre problemi, e
**tutti e tre sono la fotografia invecchiata, non il codice**. Verificati dal vivo il 27/08:

| il dump dice | il file dice | chi ha ragione |
|---|---|---|
| `chip/multiple` `Checked: [false, true]` | `[false, left, right]` | il file (esteso il 26/08) |
| `breadcrumbs-item` `trim: [false, true]` | `[false, clamp, dots]` | il file (esteso il 27/08) |
| `simple/icon` `heading (solo CTA-on-title=false)` | `heading` | il file (cablata il 27/08) |

Rigenerarli chiede **`FIGMA_TOKEN` nell'ambiente**, che questa sessione non ha
(`tools/dump_component_props_rest.mjs`). ⚠ E **non si trascrivono a mano** dai risultati di
`use_figma`: è la mossa che questo repo ha già pagato tre volte
(*«ho ri-digitato a mano un TSV prodotto dalla macchina e ci ho messo dentro un errore»*).
Il primo comando del prossimo giro con token è:

    FIGMA_TOKEN=figd_… node tools/dump_component_props_rest.mjs

> **Trovato di passaggio, e non chiuso**: `.atom/button-group/chip/single` ha `Checked` con
> **un valore solo** (`[false]`). È la firma già censita — una property che dichiara una
> distinzione che il componente non ha — ed è corretta nella sostanza (il segno di spunta è
> `input[type=checkbox]:checked`, quindi esiste solo su `multiple`, che è il checkbox; `single`
> è il radio). L'asse va **tolto**, non esteso, e vale il giro della famiglia chip.

## Il drift Code Connect, chiuso coi dump veri (28/08)

Rigenerati `component-props*.json` col token (303 bersagli, 0 non risolti), i due
gate hanno smesso di tacere e hanno riportato **sei derive e quattro nomi stale**.
Tutte e dieci hanno la stessa causa: **modifiche di design arrivate in Figma e mai
arrivate ai template**, quasi tutte mie, delle ultime due settimane.

| template | deriva | quando l'ho introdotta |
|---|---|---|
| `link-default` | legge `Label Text`, la property si chiama **`Label`** | rifacimento della property di testo, 27/08 (utente) |
| `link-default` | `State` non mappava `pressed` | — |
| `link-default` | legge `Is Link`, **non piu' dichiarata** | idem 27/08 |
| `button-default-on-light` | `getBoolean('Full Width At Xs')` su un **asse VARIANT** | 27/08, quando la BOOLEAN e' diventata variante |
| `button-text-on-brand` (= `navbar/object`) | `State` mappava `pressed`, **morto** | ritiro dello stato vuoto, 26/08 |
| `button-text-on-light` (= `button/text/on-intro`) | `State` mappava `disabled`, **morto** | — |
| `atom-tab-tab-item` | `tab state` non mappava `hover` | costruito il 27/08 |
| tre `// component=` | `button/default/on-light`, `button/icon/on-light`, `button/text/on-concept` | rinomine dei set |
| `atom-carousel-servizio-sm-xs` | `// url=` puntava a una **VARIANTE** | — |

> **Un gate che legge un dump stale non e' silenzioso: e' verde.** I dump erano
> fermi da giorni perche' `dump_component_props_rest.mjs` chiede il token, e senza
> token il giro si salta. Il costo non e' teorico: `getBoolean` su un asse variante
> restituisce `undefined`, cioe' la classe `btn-xs-expand` **non veniva emessa mai**
> — esattamente il difetto che il 14/08 era gia' costato un giro, ricomparso per la
> stessa ragione (il portatore cambia, il template no) e nascosto dallo stesso
> silenzio (`tsc` tratta i nomi di property come stringhe).

> **Il `// url=` che punta a una VARIANTE mappa una variante sola.** `3514:49867` e'
> `size=large, State=enabled`, non il set: la mappatura non valeva per `size=default`
> ne' per `hover`. Ora punta a `16317:4312` `.atom/carousel-servizio` — e il
> censimento rifatto dice che era **l'unico** dei 303 in quella condizione (i 152
> `PUNTA A COMPONENT` sono componenti senza varianti, che un set non ce l'hanno).

**`Is Link` ripristinata su `link/default`** (`Is Link#17149:0`, BOOLEAN default
`true`). E' l'idioma delle altre sette famiglie che emettono `.btn`, misurato il
05/08: il tag non e' fisso — 50 `<a>` e 22 `<button>` di produzione — e la resa e'
identica in 22 combinazioni su 23. Corretta anche l'apertura della descrizione del
set, che diceva **`a.btn.btn-xs…`**: quell'`a` e' proprio l'affermazione che la
misura del 05/08 smentisce, e mandava chi verifica dalla parte sbagliata.

## La copertura, chiusa a 232 su 232 (28/08)

Chiuse le sei derive, `copertura_cc.mjs` — il censimento fatto dall'ALTRO lato,
che cammina le page e sottrae i citati — ha riportato **22 scoperti produttivi**.
Venti erano la page `Asset`, cresciuta di venti componenti in due settimane
(cascata degli asset, terzo gradino) senza che nessuno scrivesse i template; due
erano componenti costruiti in questa stessa sessione, `scrim` (26/08) e
`.atom/carousel-indicator` (27/08).

> **Un censimento che parte dal codice non puo' vedere un componente NUOVO — e la
> forma piu' comune del buco e' proprio quella.** `dump_component_props_rest.mjs`
> prende i bersagli dai `// url=`, quindi la sua copertura e' «tutto quello che ho
> gia' mappato»: e' verde per costruzione. Il buco lo trova solo il censimento che
> parte dalle page.

Scritti 22 template, tutti col markup **misurato dal kit**, non dedotto. Tre cose
che il giro ha nominato e che non erano nella lista di partenza:

- **Quattro asset su venti non sono `<img>`**: `ico-generic-{sim,ppay,chiamaci,vieniinposte}`
  sono `background-image` INLINE (sullo `.keybtn-wrap` i primi due, sul
  `.cards-wrap.panel-wrap` gli altri) e sono serviti **solo in @2x** — nessun
  `srcset`, nessun fallback di densita', nessun testo alternativo. Il template
  emette l'attributo `style`, che e' quello che il kit scrive davvero. Stessa
  divergenza gia' dichiarata su `.atom/carousel-servizio`.
- **`qr-login` sta nel kit in DUE versioni divergenti**, e quella con due attributi
  `class` (il secondo lo ignora il parser) vive in `pills-light-login.html`, che
  **nessuna pagina include**. Il template emette la forma di produzione,
  `login.shtml:179`. *La regola dell'ancora vale sugli include come sulle classi.*
- **I due launcher hanno un nome in Figma e un altro nel kit**: `login-bp`/`login-pp`
  contro `bp@1x.png`/`pp@1x.png`. Chi cerca il file dal nome del componente non lo
  trova.

### E `.atom/carousel-indicator` modella un elemento che il kit NON DIPINGE

Scrivendone il template la misura si e' rovesciata. L'`<ol class="carousel-indicators
**sr-only**">` (content-hero-double-01.html:137) e' `position:absolute` con
`clip: rect(0,0,0,0)`, `height: 1px`, `overflow: hidden`, `margin-left: -400,19`:
i pallini esistono per i lettori di schermo e **non rendono un pixel**.

> **Gli stili calcolati di un elemento ritagliato sono giusti come valori e non
> sono un rendering.** Il 27/08 avevo misurato 12x12 pieno bianco e 10x10
> contornato e li avevo scritti come resa; erano `getComputedStyle` su nodi che il
> clip cancella. E la firma era nella riga che avevo scritto io: «la ul e' alta 1
> (i li sono inline-block e sbordano)» — l'altezza 1 non erano i figli che
> sbordano, **era il clip**, cioe' la prova che avevo in mano e ho letto come un
> dettaglio di impaginazione. Corretta la descrizione del set; il template emette
> il markup vero, `sr-only` compreso, perche' emettere il solo `<li>` farebbe
> credere il contrario a chi copia lo snippet.

Il set resta (ha zero istanze e non va composto in `hero/content-double`) e va
nel blocco «Dichiarato e non reso» di Foundations, accanto alle nove righe gia'
censite il 26/08.

**Copertura: 232 su 232, zero scoperti produttivi, zero orfani.** I cinque
scoperti in `.backup` sono archivio, esclusi dal gate per costruzione.
