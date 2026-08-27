# I commenti aperti, proiettati sui nodi (27/08)

Stato REST: **491 commenti · 372 radici (62 aperte, 310 risolte) · 119 risposte**.
Su `brand` sono tutti **risolti** (per questo la proiezione non ne trovava).

> **Un pin non è un indirizzo stabile, e qui il conto è netto**: dei 62 aperti, **~15 hanno
> un'ancora che esiste ancora**; per gli altri `getNodeByIdAsync` risponde `null`. Sono pin
> del 2024-2025 su nodi cancellati o rifatti — «aperto» lì non vuol dire azionabile, vuol dire
> che nessuno ha mai chiuso il thread.

## Vivi, proiettati sulla schermata o sul componente

| data | testo | dove cade il pin |
|---|---|---|
| 27/08 | **1.6s cursore spostato** | Foundations · `Motion / Form interactions`, nodo `cursor · toggle` — **CHIUSO**, v. sotto |
| 27/08 | check border color | Containment · `Box-message/frame` variante `type=H, breakpoint=xs`, nodo `Txt + CTA` |
| 27/08 | supporto o card wizard?? | Card · `blocco — COMPONENTE · support` |
| 26/08 | colore icona sbagliato | `index · MyPoste (area clienti) — sm`, rel (703, 261) |
| 26/08 | importare placeholder del qr | `login — lg`, rel (871, 663) |
| 26/08 | sborda ancora | `hub-scheda — sm`, rel (738, 2146) |
| 26/08 | qui non manca qualcosa? | `bacheca-messaggio · Messaggio — xs`, rel (228, 516) |
| 25/08 | unificare | ancora non risolve |
| 24/08 | rendere ellipsis kit secondo proprietà figma | Navigation · `breadcrumbs` |
| 24/08 | integrare varianti arancioni | Feedback · `Form - Message` |
| 24/08 | verificare correttezza equalizzazione | `glossario · Glossario — sm`, rel (296, 787) |
| 21/08 | importare illu kit | `cerca-mappa — xs`, rel (37, 757) |
| 18/08 | questi è giusto che stiano qui? | Section · `applicative` |
| 06/08 | queste anteprime? … showcase per gli altri elementi che cambiano al mode | Navigation · `Headers`, `anteprima — xs 375` |
| 06/08 | questo sta qui sotto, non dovrebbe stare sopra? | Input · `toggles` |
| 06/08 | la label andrebbe differenziata (glossario) | Action · `Button Groups` |

## Chiuso: «1.6s cursore spostato»

Il pin cadeva su **`cursor · toggle`** della scheda `Motion / Form interactions`. La guardia
già costruita — *proietta il punto d'arrivo e prendi il nodo più piccolo che lo contiene; se è
il contenitore, il cursore è fuori mira* — ha trovato **tre** difetti, non uno:

| cursore | prima | dopo |
|---|---|---|
| `cursor · input focus` | atterrava su `Floating label example [FRAME]` (lo sfondo dell'esempio) | `Input final UI [FRAME]` |
| `cursor · toggle` | atterrava su `Toggle and segmented [FRAME]` | `Toggle thumb [RECTANGLE]` |
| `cursor · tap simulation` (Accordion) | secondo bersaglio su `Accordion viewport [FRAME]` | `Second panel heading [FRAME]` |

E **due comparse senza gesto**: `cursor · toggle` aveva l'opacità che lo accendeva due volte
(1,7-2,8 e 4,7-5,4) con **un solo** gesto — alla seconda appariva fermo a riposo e faceva il
tap nel vuoto; il cursore dell'accordion raggiungeva il secondo bersaglio **solo al buio** (fra
1,701 e 1,851) e durante la sua seconda comparsa stava a riposo.

Forma canonica applicata a tutti: `rest → target` dentro la finestra di opacità, tenuta sul
bersaglio fino allo spegnimento, **scatto di 1 ms a riposo al buio**.

**Verifica finale, su tutti e 11 i cursori**: `comparse == gesti`, **0 derive** (ogni ritorno a
0 è uno scatto ≤2 ms con opacità ≈0 agli estremi), **0 keyframe oltre la durata** (5,8 s), e
ogni bersaglio è un elemento, mai un contenitore.

> **Il commento diceva un tempo, non un nodo — e il tempo era la prova.** A 1,6 s l'opacità di
> `cursor · toggle` è a metà (sale da 1,5 a 1,7) e il cursore è ancora a riposo: si vede
> comparire **dove non deve stare**. È la stessa forma degli altri cursori, quindi il difetto
> non era la comparsa: era che il gesto, quando parte, va sul contenitore invece che sul
> pomello. *Una guardia che chiede «su cosa atterra» risponde a un commento che parla di
> quando.*


## Lavorati e chiusi il 27/08 (risposta scritta nel thread)

| commento | esito |
|---|---|
| **check border color** | difetto vero, e **più grande del pin**: i paint legati il cui grezzo diverge dal risolto **rendono il grezzo**. 8 stroke di `Box-message/frame` (nero invece di `#E2E2E6`), 366 testi di Data display (nero puro invece di `#1A1C1E`), 6 righe tabella, 1 `.atom/tag` (grigio invece del giallo). **381 → 0 su tutto il file.** |
| **supporto o card wizard??** | card wizard. `support/default` → `wizard/default`, sezione, blocco, titolo e `// component=` del template. Il kit dice «Cards Wizard» in vetrina e `.panel-cards-wizard` nella cascata; «support» era il contesto (pannello Assistenza), non il nome. |
| **colore icona sbagliato** | famiglia sbagliata: `button/text/on-intro` (etichetta neutra, caso `concept-b`) dove il kit dà il caso base **blu**. Swap a `button/text/default` sulla **main** `box-message/head-my-poste breakpoint=lg-sm` + le 2 istanze che portavano l'override sul solo label. |
| **importare placeholder del qr** | terzo gradino della cascata: `qr-login` 240×240 + i due launcher `login-bp`/`login-pp` 72×72 creati nella page `Asset`, **9** segnaposto sostituiti su `login`. Richiesta alla library viva. |
| **importare illu kit** | i pin erano **tre** (`ico-pin-pt` 35×43, `ico-pin-puntoposte` 35×43, `ico-pin-locker` **34×42**), non uno. Tre COMPONENT nella page `Asset`, **36** segnaposto sostituiti su `cerca-mappa` e `cerca-risultati-luoghi`. Chiude anche i due pin gemelli su `cerca-risultati-luoghi`. |

**Cancello del giro**: 200/200 frame, zero sbordi/stantie, quattro somme di parte identiche alla
cifra — **555.630,4052 prima e dopo**.

## Secondo giro, stesso giorno

| commento | esito |
|---|---|
| **sborda ancora** | sbordava **a sm**, non nel video: `col-md-10 col-md-push-1` legata alle gemelle **senza** infisso (`content/col-10` = 596 a sm, `component/main/col-push-1/offset` = 62). Colonna 596 con dentro una `main-pills` FIXED 720 → 124px di sbordo con l'altezza giusta. Ricablate su `content/col-md-10` e `container/col-md-push-1`: **390 · 720 · 779 · 946**, push **0 · 0 · 80 · 97**, zero sbordi, altezze ferme. |
| **verificare correttezza equalizzazione** | numeri esatti (`minHeight` assente a xs, **312 · 240 · 216** da sm — il `min-height` che `doEqualize` scrive). Difetto **inerte** a xs: card `FILL` in una riga WRAP, che rendeva bene solo perché ogni card sta da sola sulla linea. Portate a `HUG`. |
| **qui non manca qualcosa?** | non manca niente: il grigio **è** il kit (`//fakeimg.pl/1090x300`, unica occorrenza). ⚠ Il `#DDDDDD` era la tinta del **nostro** generatore locale, non del servizio: scritto nel nome del nodo su tutte e quattro le bande. `.DEM_contenuto` 1573,97 (kit) contro 1574 (Figma), sei `<p>` coi grassetti come range. |

**Cancello dopo il secondo giro**: quattro somme di parte di nuovo identiche —
167.922,6424 · 130.124,0096 · 129.016,3335 · 128.567,4197 = **555.630,4052**.

## Restano aperti (proiettati, non ancora lavorati)

| commento | dove cade il pin |
|---|---|
| unificare | ancora non risolve |
| rendere ellipsis kit secondo proprietà figma | Navigation · `breadcrumbs` |
| integrare varianti arancioni | Feedback · `Form - Message` |
| questi è giusto che stiano qui? | Section · `applicative` |
| queste anteprime? … showcase | Navigation · `Headers`, `anteprima — xs 375` |
| questo sta qui sotto, non dovrebbe stare sopra? | Input · `toggles` |
| la label andrebbe differenziata (glossario) | Action · `Button Groups` |

Più i **46** thread aperti del 2024-2025 il cui nodo non risolve più (`getNodeByIdAsync → null`):
pin su nodi cancellati o rifatti. «Aperto» lì non vuol dire azionabile.


## Terzo giro (27/08 sera) — i due commenti nuovi

| commento | esito |
|---|---|
| **questo dovrebbe essere bianco** (`b01 — xs`) | vero. Il kit dà `mode-dark` a `#content-abstract` di `b01` e `menu`, e `.mode-dark .btn-default` rende **#FFFFFF** (misurato `rgb(255,255,255)` a 414 e 1334; `b03`, che è `mode-light`, dà `rgb(26,28,30)`). Otto istanze portavano un **legame proprio** verso `interaction/label-on-fill` / `icon-on-fill` — i token del bottone **pieno**, giusti su `b02` che usa `.btn-primary`, sbagliati su un `.btn-default` trasparente. Riallineate alla main (`Theme/text`). Render: testo bianco alle righe **513..527 su entrambi i lati**. |
| **disallineato** (`b01 — md`, pin sulla sottolineatura di «Pacchi») | **è così anche nel kit.** Sottolineature alle righe 167 e 168 **in entrambi**; glifi entro 1px su tutti e sette i gruppi. È il `vertical-align: middle` del trim-B: il `<li>` passa da 24 a 25,19 e lo span da y 149 a 150,19. ⚠ In Figma quel 25,19 nasce dalla scatola del TEXT con `maxLines: 1`, cioè da un meccanismo **diverso**: coincidenza dichiarata nella descrizione. Decisione rimandata all'utente — allinearlo sarebbe una scelta contro il kit. |

**Cancello**: quattro somme di parte identiche — **555.630,4052**.
