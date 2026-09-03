# Gli otto pin di tassonomia, misurati (03/09)

> Rapporto di un agente lanciato in parallelo, **solo misura**: nessuna rinomina
> eseguita, perche' il tier e il nome sono decisioni di vocabolario dell'utente.
> Stessa nota dell'altro agente: ha finito alle 08:17 e non ha notificato.

# Misura, non giudizio — le 8 domande di tassonomia

Metodo usato per tutte e otto: risalita dal pin al component set via `get_metadata`; lettura di nome/descrizione/property con `use_figma`; grep del kit in `kit_posteit_current/`; censimento dei consumatori camminando i **220 frame di pagina** di "Pagine di esempio" (id `11039:77203`) con un walker che entra in un'ISTANZA **solo** per raggiungerne gli SLOT (mai il contenuto ereditato) — mai `getInstancesAsync`. Verificato con un controllo positivo (su 3 frame di `scheda-default` il walker trova 126 istanze reali con la stessa logica), quindi gli zeri riportati sotto non sono un difetto dello strumento.

Non ho scritto nulla in Figma.

---

## 1–2. `header-cart-bar` (Navigation, blocco cartiglio 1636×56 + 1636×272)

**Set**: `header-cart-bar` (`11465:333`), 2 varianti `state=closed|open`.

**Ancora nel kit**: `#content-cart .cartbar-cart` (`core.css:8612-8659`), markup `navbar-content-carrello.html`, incluso da **una sola pagina**: `pages/posteit-area/form-generic/vol-01.shtml:29`. Verificato: `<div class="content hide" id="content-cart">` — e **nessun JS in tutto il kit tocca `#content-cart`** (grep su tutti i `.js`, zero risultati). Lo stato non è mai raggiungibile navigando; la descrizione del set lo dichiara già.

**Consumatori**: 0 su tutte le 220 bande di "Pagine di esempio" (compresa `vol-01`, presente nel censimento). Controllo positivo (`ComponentNode.instances`): **8 istanze totali nel file**, tutte e otto dentro `Navigation > Headers > anteprima — xs/sm/md/lg` (le 4 colonne di anteprima del componente `header`), **zero** composte su una pagina reale.

**Risposta**: la struttura del kit lo tratta come `<div>` **fratello** della testata, non annidato dentro il markup dell'header — quindi il modello a **componente** (piazzato direttamente in pagina, non in uno SLOT dell'header) è quello giusto per come il kit lo genera. Non è un building block né un atom: l'utente lo comporrebbe direttamente. Il fatto che nessuna pagina assemblata lo abbia — nemmeno `vol-01`, l'unica che potrebbe — è un **buco di copertura** (manca l'istanza), non un errore di tier: coerente con la regola già scritta in questo file ("il criterio resta l'ancora nel kit, mai il conteggio").

**Azione proposta**: nessuna rinomina/cambio tier. Segnalare (in `CENSIMENTO.md`, non qui) che `#content-cart` è irraggiungibile via JS — è già la classe di difetti "da segnalare al team HTML, non da modellare" di questo progetto. Se si vuole chiudere il buco di copertura, aggiungere un'istanza a `vol-01` in Figma.

---

## 3–4. `steps` (contenitore) e `.steps-item` (atom) — Feedback, sezione Progress

**Nodi**: `steps` COMPONENT `11668:221` (nessun marcatore = tier componente); `.steps-item` COMPONENT_SET `11666:3035` (punto in testa = tier atom, corretto). `steps` contiene **6 istanze fisse** di `.steps-item` (nessuno SLOT, `componentPropertyDefinitions: {}` su entrambi i livelli — nessuna property esposta).

**Ancora**: `ol.steps.steps-vertical` (`core.css:11899-11990`), markup `pages/posteit-area/cerca/cerca-spedizioni.shtml:168, 338, 507, 656, 825` — **5 occorrenze sulla stessa pagina** (un tracker per spedizione).

**Consumatori**:
- `steps`: **`ComponentNode.instances` = 0 in tutto il file** — non un'istanza da nessuna parte, nemmeno in un'anteprima di documentazione.
- `.steps-item`: 6 istanze totali, **tutte e sei dentro il corpo di `steps` stesso** (il vassoio del campione su Feedback) — mai composta altrove, né in pagina né in uno SLOT.
- Verificato puntualmente su `cerca-spedizioni` (le 4 bande sono nel censimento): **zero istanze di `steps`**, pur essendo l'unica pagina la cui ancora nel kit lo richiede 5 volte.

**Risposta**: la classificazione dei DUE nodi è corretta rispetto al predicato — `.steps-item` non ha mai un uso proprio (vive solo dentro `steps`), quindi l'atom è giusto e non ha bisogno di essere pubblico. Il dubbio legittimo sta su `steps`: l'ancora esiste nel kit (quindi merita di esistere in libreria), ma **zero istanze in tutto il file**, e la sua struttura a 6 elementi fissi senza SLOT non permette di comporlo con un numero variabile di step — cioè non è nemmeno praticamente usabile come "componente" nel senso in cui questo file intende il termine (l'utente lo compone in pagina). Il predicato "è composto direttamente in pagina?" oggi risponde **no, mai**, su nessuna pagina — nemmeno quella (`cerca-spedizioni`) che ne avrebbe bisogno cinque volte.

**Azione proposta**: nessuna, sul piano del tier — l'ancora nel kit giustifica comunque lo status di componente pubblicato. Ma è una voce di modello aperta, non di naming: `steps` chiede uno SLOT per i suoi item (oggi rigido a 6) prima di poter essere davvero composto su `cerca-spedizioni`, che è il buco di copertura concreto da segnalare.

---

## 5–6. `divider-separator` e il titolo di sezione `.divider` — Containment

**Componente**: `divider-separator` COMPONENT `10700:13707` (nessun marcatore = componente pubblico), 690×16, dentro la SECTION intitolata **`.divider`** (`18472:115292`).

**Ancora**: `hr.separator` / `fieldset.separator` (`core.css:4797-4808`): `border-bottom: 8px solid #f0f0f3` + `padding-bottom: 8px` = **16px esatti**, combacia al pixel con la scatola del componente. Grep completo: **`class="divider"` non compare mai in tutto il kit** — la parola "divider" non è una classe CSS, è un termine che qualcuno ha scelto in Figma. La classe reale è `separator`, usata:
- in **produzione**, una volta: `pages/posteit-area/private/myposte/bacheca-messaggio.shtml:110` (`<hr class="separator mb-4 mt-0">`);
- in showcase (`ui-elements-form.shtml`), 5 volte.

Nota di sistema trovata cercando: esistono **altre due cose** chiamate "separator" nel kit, entrambe già coperte altrove e NON di competenza di questo componente — `.main-pills-basic.separator`/`.main-pills-xs-basic.separator` (`core.css:6678`, già modellato dentro l'asse `tone` di `main-pills`, come scritto in questo stesso `CLAUDE.md`) e `.drilldown-section-separator` (`core.css:12200`, un divisore con etichetta nel drilldown, geometria diversa, **non modellato da nessuna parte** in Figma — voce aperta, fuori scope qui).

**Consumatori**: 0 su tutte le 220 bande, comprese le 4 di `bacheca-messaggio` (verificate esplicitamente). `ComponentNode.instances` = 4 nel file, ma tutte e quattro con `parent: null` e `absoluteBoundingBox === (local x,y)` — la firma di contenuto che vive scollegato dalla pagina (quasi certamente il default di uno SLOT di un'altra famiglia "messaggio + allegato", mai autorato su una pagina reale). **Zero istanze raggiungibili da una pagina vera.**

**Risposta pin 5** ("sicuro sia un public component?"): sì — `hr.separator` è un elemento che nel kit un autore di pagina inserisce direttamente nel markup (non è mai annidato dentro un altro componente), quindi tier "componente" è corretto per come si userebbe. Zero consumatori reali in Figma è un buco di copertura (manca su `bacheca-messaggio`), non un difetto di tier.

**Risposta pin 6** ("perché questo titolo?"): misurato confrontando con i **7 fratelli** della stessa page — `Accordions`, `Tiles`, `Box summary`, `Boxes`, `Media`, `Embed`, `Object related`: **tutti in Title Case, nessuno con il punto**. `.divider` è l'unica sezione su Containment il cui titolo usa la convenzione da atom (punto in testa), e contiene un solo componente (non un raggruppamento di più pezzi, quindi non ricade nell'eccezione di `.layout/` che CLAUDE.md riserva alle famiglie). È un'incoerenza di naming isolata — non ha effetto tecnico (il punto conta solo sul nome del *component/component-set*, non su una SECTION), ma non segue la convenzione della page.

**Azione proposta**: rinominare la SECTION da `.divider` a **"Divider"**, per coerenza con i sette fratelli. Nessun cambio sul componente `divider-separator` (nome e tier restano corretti).

---

## 7. "esempi — upload documenti (singoli e multipli)" — Input, sezione Uploads

**Nodo**: FRAME `8857:91250`, non un componente — contiene due esempi composti: un'istanza di `file-upload` (`state=uploading`) e cinque istanze di `building-block-list-file-item`.

**Misura**: cercato il pattern `esempi —`/`esempio —` su tutte le 13 page di libreria: **18 occorrenze**, di cui 17 su **Foundations** (le schede Motion) e **questa è l'unica altrove**. Tutte e 18 sono FRAME semplici, mai componenti, mai con marcatore di tier.

**Risposta**: non è un componente e non deve avere una classificazione — è la stessa convenzione documentale di "vassoio del campione" (arredo, non design di prodotto), applicata qui a un **esempio composto** (più componenti assieme) invece che al campionario di un singolo set. Il fatto che compaia solo qui e su Foundations conferma che è una convenzione deliberata e rara, non un frame lasciato "senza classificazione" per dimenticanza.

**Azione proposta**: nessuna. Se si vuole renderlo riconoscibile quanto "vassoio del campione", si può allineare la sua descrizione/etichetta a quella convenzione — ma non è un problema di tassonomia.

---

## 8. `box-message-default-small` / `.message-state` — Feedback, sezione Messages

Il punto (314,5316) cade dentro il blocco `blocco — COMPONENTE · box-message-default-small` (`2230:23164`), nell'area "col/desc" verso il fondo del blocco (a 47px dal blocco successivo, l'atom `.message-state`) — la domanda riguarda quindi con ogni probabilità **la famiglia `box-message-default-*`**, con `.message-state` come contesto immediatamente adiacente.

**Misura 1 — l'icona è costante su TUTTE e tre le taglie**, non un asse:
- `small`: 4 varianti `state`, **ogni** variante mostra l'icona quadrata (`.icon.icon-small-square`, `core.css:7898`) — nessun booleano che la spenga.
- `medium` (`2228:20499`): stessa icona, sempre presente, su 19 varianti (`state`×`breakpoint`×`has-CTA`).
- `large` (`2228:19467`): "icona tonda assoluta", sempre presente.

Quindi "icon" **non distingue** small da medium/large — aggiungerlo al nome di una sola taglia implicherebbe (falsamente) che le altre non ce l'hanno.

**Misura 2 — il nome del kit contiene letteralmente "icon" tre volte**, ma non per `box-message`: è l'**atom** adiacente, `.message-state` (`2228:16829`), ancorato a `.icon.icon-small-square.icon-square-{tone}` (`core.css:11420-11454`), usato in produzione su `form-01.shtml`, `vol-01.shtml`, `bpol/conti.shtml` e in showcase. Il nome Figma (`.message-state`) non contiene "icon" nonostante la classe CSS lo contenga tre volte.

**Consumatori**: `box-message-default-small`: 0 istanze reali sulle 220 bande — verificato puntualmente su `scheda-default` (xs/sm/md, 126 istanze totali trovate nel walker, nessuna di questa famiglia), pur essendo `scheda-default` uno dei 5 anchor di produzione dichiarati nella descrizione del componente stesso. `.message-state`: **0 istanze in tutto il file** (`ComponentNode.instances` vuoto su tutte e 4 le varianti) — sorprendente, dato che dovrebbe vestire l'icona di ogni stato di `box-message-default-*`.

**Scoperta collaterale** (misurata, non richiesta dal pin ma pertinente): guardando l'albero della variante `state=danger` di `box-message-default-small`, l'icona non è un'istanza di `.message-state` — è un FRAME chiamato **`atom/message/state`** (il nome VECCHIO, pre-rename del 02/09, con lo slash), cioè una copia scollegata che imita l'atom senza esserlo. Questo spiega perché `.message-state` risulta a zero istanze: nessuno lo consuma davvero, nemmeno la famiglia che dovrebbe.

**Risposta**: se il pin riguarda `box-message-default-small` — **no**, non aggiungere "icon" al nome: l'icona è un tratto costante di tutta la famiglia `box-message-default-*` (small **e** medium **e** large), quindi marcarlo su una sola taglia sarebbe fuorviante. Se invece riguarda l'atom adiacente `.message-state` — **sì**, è ben giustificato: la sua stessa classe CSS si chiama letteralmente `.icon.icon-small-square...`, e oggi il nome Figma non lo dice.

**Azione proposta**: nessuna rinomina su `box-message-default-small/medium/large`. Su `.message-state`, se si vuole procedere: rinominare in qualcosa come `.message-state-icon` (mantenendo il punto — resta atom, zero istanze anche dopo). Segnalata separatamente (fuori scope di questo censimento) l'anomalia dei FRAME `atom/message/state` scollegati dentro le varianti di `box-message-default-*`: stessa classe di difetto della campagna "componenti scollegati" del 02/09, non ancora censita su questa famiglia.

---

## Dato mancante per chiudere del tutto

Su nessuno degli 8 punti la misura lascia un'ambiguità che richieda dati aggiuntivi **tranne** un dettaglio tecnico: i 4 (`divider-separator`) + 4 (`box-message-default-small`) nodi trovati con `ComponentNode.instances` ma `parent: null` non ho potuto risalirli a una pagina precisa (l'API rompe la catena dei genitori proprio a quel livello, verificato con e senza la page attiva) — sono quasi certamente contenuto di default di uno SLOT di un'altra famiglia (mai overridato da nessuna pagina), ma per dirlo con certezza servirebbe camminare l'intera libreria dal lato opposto (cercare quale componente dichiara quello SLOT), il che avrebbe richiesto una `get_metadata`/`findAll` sull'intera page che è andata in timeout in questa sessione.