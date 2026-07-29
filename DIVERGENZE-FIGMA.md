# Divergenze fra la libreria Figma e il kit HTML

Documento per il team design, ricavato dalla mappatura Code Connect di 127 componenti
su 6 page della libreria **UI Library - Poste.it** (`h5vaYJomRGgEPKXR1LsfYu`).

Ogni voce nasce da un tentativo concreto di tradurre un componente Figma nel markup del
kit (`kit_posteit_current/`). Dove la traduzione non è stata possibile — o è stata
possibile solo a metà — il motivo è annotato nel template corrispondente, sotto
l'intestazione `DIVERGENZE FIGMA/CODICE`. Questo documento raccoglie quelle note e le
raggruppa per tipo di intervento.

**Come leggerlo.** La Parte A elenca cosa va cambiato in Figma, la Parte B cosa va
cambiato nel kit HTML/CSS. Sono due liste separate perché vanno a due squadre diverse.
La Parte C propone un ordine di lavorazione.

Riferimenti come `card-bg-default.figma.ts` puntano ai file in `code-connect/`, dove
ogni divergenza è argomentata con i numeri di riga del kit.

---

## Parte A — Da correggere in Figma

### A1. Componenti che disegnano pseudo-elementi (da eliminare)

Tre componenti Figma rappresentano decorazioni che nel CSS sono `::before` / `::after`.
Nel DOM non esiste nessun elemento corrispondente: i template li mappano a stringa vuota,
perché qualunque markup emesso raddoppierebbe la linea già disegnata dal CSS.

| Componente | Cos'è davvero |
|---|---|
| `.atom/tab/line` | due pseudo-elementi distinti: il filetto grigio di `.default-nav-tabs-container::after` e l'indicatore blu di `.default-nav-tabs>li.active::after` |
| `progress-bar/divider` | il `::before` del segmento `.progress-bar-extra` |
| `.atom/accordion/indicator` | il `+`/`−` degli accordion è `content:` su `.accordion-toggle::after` |

Averli come componenti indipendenti invita a posizionarli a mano nel disegno, mentre in
codice compaiono (o non compaiono) da soli. Vanno rimossi, e la loro presenza documentata
come proprietà visiva del componente che li ospita.

→ `atom-tab-line.figma.ts`, `progress-bar-divider.figma.ts`, `atom-accordion-indicator.figma.ts`

### A2. Componenti duplicati (da unificare)

Coppie o gruppi di componenti che producono lo stesso markup, o che differiscono per
qualcosa che dovrebbe essere una property.

- **`button/*/on-white`, `/on-light`, `/on-dark`** — nel DLS il tema è un *contesto*:
  `.mode-light` / `.mode-dark` stanno sulla sezione (`_base-element.scss` 2684-2760), mai
  sul bottone. Quattro componenti producono markup identico. Vanno unificati in un solo
  `button/text` e `button/default`, spostando la scelta del fondo su un componente di
  sezione con variante `mode`.
- **`.atom/user` (Section) e `progress-livello-profilo` (Feedback)** — lo stesso
  `.navbar-object` con lo stesso cerchio di avanzamento e lo stesso nome utente.
- **`Footer` e `Footer-MiCo`** — cambiano solo larghezza e ordine di due colonne, più il
  blocco `.partnership-area`. Basterebbe una BOOLEAN `has-partnership`.
- **`box-message/frame` e `box-message/head-my-poste`** — stesso `.box-frame`, stessa
  tripletta picture-wrap / box-wrap / CTA. Differiscono per colore e icona: due property
  che a `frame` mancano.
- **`popover` e `popover-link`** — identici a meno del contenuto. Con uno slot
  collasserebbero in uno.
- **`.pattern/card/picture/mosaic` e `/mosaic-stretch`** — differiscono per due classi di
  layout e per il componente immagine usato (uno interno, uno esterno).
- **`square-controls/lg` e `/sm`** — `.square-control` non ha nessuna classe di taglia: la
  dimensione la decide la colonna Bootstrap che lo contiene.
- **`.building-blocks/table/row` e `/row-bordered`** — producono markup identico; esistono
  solo perché `bordered` è modellato sia come variante della tabella sia come componente
  riga.

### A3. Property mancanti

#### A3.1 — Slot al posto di elenchi fissi

Il numero di figli è cablato nel disegno: non se ne possono aggiungere né togliere.
`List/Default` ha già lo slot giusto ed è il modello da estendere.

`tab/tab` (otto BOOLEAN `has tab 3` … `has tab 10`), `tab/alfabeto`, `toggle/group`,
`button-group/chip`, `Box-Rack`, `pagination`, `breadcrumbs`, `slider`, `text-field/OTP`,
`header/pubblica`, `Footer`, `Accordion/Default`.

Il caso peggiore è `text-field/OTP`: ogni casella emette lo stesso `id` segnaposto, perché
l'atomo non sa in che posizione si trova. Il markup risultante ha otto elementi con lo
stesso id — HTML non valido, che rompe il legame `label[for]`.

#### A3.2 — Testi cablati nel disegno

Componenti senza **nessuna** property di testo, quindi non utilizzabili così come sono:

`Card/comparison/default`, `.pattern/card/news`, `.pattern/card/appointment/office`,
`.pattern/card/appointment/consultant`, `stepper`, `breadcrumbs`, `.atom/tab/tab-item`,
`.atom/breadcrumbs-item`, `.atom/pagination/item`.

Altri hanno property parziali — per esempio `toggle/boxed-group` ha il TEXT del
sottotitolo ma non quello dell'etichetta principale, che è la cosa che l'utente sceglie.

#### A3.3 — Valori numerici resi come enum

`progress-bar` (`step` a cinque valori fissi), `progress-bar-circle` (`state` a quattro
quarti), `slider` (`value` = 0/50/100, e mancano del tutto `min`, `max`, `step`). Nel DOM
sono numeri liberi: le varianti coprono solo alcuni casi.

#### A3.4 — Altre property mancanti

- `text-field/text-field` non ha il **tipo di campo**: nel kit lo stesso componente copre
  `text`, `tel`, `number` e `password`, che cambiano la tastiera su mobile e la validazione.
- `.atom/table/figcaption` non ha come dichiarare `caption-bottom`, la classe che fa tutto
  il lavoro quando `Figure/Table` ha `placement=bottom`. Da dentro uno slot il genitore non
  può riscrivere il markup del figlio: **oggi `placement=bottom` è visivamente rotto.**
- `Figure/Table` non modella `figure-table-bordered`, che è la forma più comune nel kit
  (3 occorrenze su 5).
- `.atom/text-input/input-field/prefix` non ha uno stato disabilitato, quindi in un campo
  disabilitato il prefisso resta acceso.
- `button-group/default` non ha l'allineamento: `Card/comparison/default` ha bisogno di
  `btn-container-center`, che il gruppo non sa emettere.

### A4. Property sul componente sbagliato

La classe che governa la resa vive sul contenitore, la property sul figlio (o viceversa).

| Property | Sta su | Dovrebbe stare su |
|---|---|---|
| `family`, `tone` | `.building-blocks/list/item` | `List/Default` (nel DLS `.list-*` è sull'`<ul>`) |
| `presentation` | `.building-blocks/accordion/item` | `Accordion/Default` |
| `expanded` | `Tile/Default` | dove sta anche il bottone che apre il collapse |
| `feedback` | `.atom/input/OTP` | `text-field/OTP` (la classe `has-*` è sul gruppo) |
| `state` (errore) | `toggle/element/checkbox-radio` | `toggle/single/checkbox-radio` (`has-error` è sul `.form-check`) |
| `state` (disabled) | `toggle/element/switch` | `toggle/single/switch` (`toggles-disabled` è sul contenitore) |
| `position` | `.atom/user` | il componente header (nel kit è sul `.navbar-wrap`) |
| `responsive` | `button-group/default` | il singolo bottone (`btn-responsive` è sul `.btn`) |
| `active` | `.atom/slider-item/track` | non esiste: il binario è unico |

### A5. Property duplicate fra genitore e figlio

Vanno tenute allineate a mano e nulla lo impone.

- `presentation` — `Accordion/Default` e il suo item
- `family` — `List/Default` e il suo item
- `layout` — `Tile/Default` e `.building-blocks/tile/content`
- `type` — `toggle/group`, `toggle/single/checkbox-radio` **e** `toggle/element/checkbox-radio`
  (tre livelli; solo l'ultimo la usa davvero)
- `state` — su tutta la catena dei toggle, con nomi diversi a ogni livello
  (`enabled|disabled|enabled error` sull'atomo, `active|disabled|warning` sul singolo,
  `default|disabled` sullo switch)

### A6. Il valore non scende nel figlio

Un template genitore non può iniettare classi o stili nell'output di un figlio. Dove la
property sta sul genitore ma il markup che la esprime sta nel figlio, i due **non possono**
restare allineati finché non si aggiunge la property all'atomo.

- **`progress-bar` → `progress-bar/item`**: il genitore ha `step`, l'atomo emette sempre
  `width: 25%`. Il valore non arriva mai nel markup.
- **`text-field` → `.atom/text-input/input-field/prefix`**: lo stato disabilitato non
  raggiunge il prefisso.
- **`Figure/Table` → `.atom/table/figcaption`**: `placement=bottom` non può aggiungere
  `caption-bottom`.

### A7. Istanze che puntano all'asset sbagliato

- **`.atom/input/state`** contiene istanze dello sprite (`base/003a-error-m`,
  `dettaglio/006a-success-m`, `dettaglio/009a-close-m`), ma nel kit lo stato del campo è un
  `<img>` verso tre file autonomi (`input-state-error/warning/success.svg`). Due asset set
  diversi. In più l'istanza per l'avviso è una **X di chiusura**, non un simbolo di avviso.
- **`.atom/message/state`** punta alle varianti `b` (`003b`, `005b`) mentre il kit usa le
  `a` (`003a`, `005a`), che sono le uniche presenti nell'include.
- **`.atom/pagination/control`** dichiara due icone dello sprite; il kit usa i glifi `«` e `»`.
- **`.atom/top-menu-action`** dichiara l'icona placeholder `000a-placeholder-c` invece di
  `028a-help-m` / `027a-account-circle-m`.
- **`.building-blocks/list/item`**: `icon=card` punta a una cornetta
  (`dettaglio/038a-call-m`) e `icon=shipping` a un segnaposto
  (`dettaglio/062a-my-location-m`).
- **`.atoms/social-icons`**: le icone social esistono nello sprite (`503a`…`507a`) ma nella
  libreria icone Figma gli id `501a`-`510a` sono categorie di prodotto. **La numerazione
  delle due parti è disallineata.**

### A8. Nomi

**Refusi** — `reccomended` con una `m` sola (`Card/detailed/bg`, `toggle/boxed-group`);
`botton` per `bottom` (`popover`); `file-upload_small` con l'underscore fuori convenzione.

**Nomi duplicati** — due componenti diversi si chiamano entrambi `square-controls/sm`
(nodi `2128:1645` e `2128:1661`). Differiscono per aspect ratio, che nel DLS ha già la
classe `.ratio-2-1`: vanno rinominati per rapporto (`4-3` / `2-1`), non per taglia.

**Nomi automatici** — `Property 1` su `popover` e `popover-link`: è il nome che Figma
assegna a una variante senza nome. Va rinominata `placement`.

**Nomi fuorvianti** — `Box-Rack` emette la `<ul class="list-file">` che contiene le righe,
mentre nel DLS `.box-rack` è la **riga**; `toggle/boxed-group` disegna una sola opzione, non
un gruppo; `button/text/on-brand` non è un bottone testuale; `list/content` non dice che è
una navigazione a tab.

**Lingua e convenzioni miste** — `has-prima` / `has-dopo` su `pagination` sono in italiano,
e `dopo` non corrisponde a `last`; `versus` su `.atom/pagination/control` non è né italiano
né inglese d'uso (meglio `direction`); `tab state` con lo spazio; `Box-Rack` con maiuscole e
trattino contro `box-rack-item` tutto minuscolo; `.atoms/` e `.atom/` convivono come prefisso.

### A9. Componenti nella page sbagliata

- **`button/text/on-brand`** (Action) e **`progress-livello-profilo`** (Feedback) sono
  oggetti della barra di navigazione: il loro CSS vive nel blocco navbar e vale solo dentro
  `#content-navbar`. Vanno in Navigation o Section.

### A10. Varianti disegnate ma mai implementate

Non hanno nessuna classe nel DLS né occorrenze nel kit. Vanno implementate o rimosse.

- `file-upload`: `success`, `error`
- `file-upload_small`: `uploading`, `error`
- `progress-bar/item`: le quattro varianti `+ gradient` (otto varianti Figma ne producono
  quattro)
- `box-rack-item`: `ko`
- `toggle/single/checkbox-radio`: `warning`
- `box-message/default/small`: `shadows` (la regola `box-shadow` è **commentata** nel DLS)
- `.atom/list/content-item`: `icon-variant` (le voci del kit sono di solo testo)
- `box-message/head-my-poste`: `has price info`

### A11. Combinazioni non realizzabili

Il disegno mostra stati che il CSS non può produrre insieme.

- **`.atom/button-group/chip/multiple`**: `Selected` e `Checked` discendono entrambe da
  `input:checked` — la combinazione `Selected=true` / `Checked=false` non esiste. E il CSS
  **nasconde l'icona** quando il chip è selezionato (`_forms.scss` 1147), quindi
  `Has icon=true` + `Checked=true` non è realizzabile.
- **`.atom/button-group/chip/single`**: `Checked` ha un solo valore ed è inerte sui radio —
  la spunta è un selettore `input[type='checkbox']:checked`.
- **`slider`**: `state` ha `default` ed `enabled`, che producono lo stesso markup.

### A12. Dipendenze da librerie esterne

Non mappabili da questo file, quindi non risolvibili nei template. Dove esiste
l'equivalente interno già mappato, va sostituito in Figma.

| Esterno | Sostituire con |
|---|---|
| `link` (in `Card/bg/stretch`) | `button-group/default` — nel kit quella CTA è un bottone |
| `list/container` (in `Card/comparison/default`, `Card/detailed/bg`) | `List/Default` |
| `.atom/card-picture/image` (in `.pattern/card/picture/mosaic-stretch`) | `.building-blocks/media/picture/image` |
| `button/href` (in tutti i `box-message/*`, `file-upload`) | `button/default/on-light` o `button/text/on-white` |
| `single-button/on-light` (in `text-field/search`) | `button/icon/on-light` |
| `Dividers` (in `popover-link`) | nel DLS il separatore è un `border-top`, non un componente |

Restano legittimamente esterni: `Poste Italiane`, `brand/logo/posteitaliane`, `tgposte`,
`Badge-80x80/*`, `Carte/*`, `breadcrumb/2`, `CTA`, `Profilo`, `card/dashboard`, `back-sm-xs`.

### A13. Legami di accessibilità che attraversano due componenti

L'`id` sta su un componente e l'attributo che lo referenzia sull'altro: nessuno dei due
può emettere la coppia completa, quindi **il legame va ricucito a mano in integrazione**.

- CTA e titolo nelle card (`aria-labelledby`) — `.pattern/card/news`, le due
  `appointment/*`, `Card/call/default`
- tabella e figcaption (`aria-describedby`) — `Figure/Table`
- etichetta e barra (`aria-labelledby`) — `stepper`
- toggle e legend del gruppo (`aria-labelledby` con due id) — `toggle/group`

Caso a parte, più grave: **nessun gruppo di controlli dichiara il proprio `name`**, che è
ciò che rende le opzioni mutuamente esclusive. Manca su `toggle/group`, `button-group/chip`
e i `square-controls`: senza, due gruppi nella stessa pagina si interferiscono.

---

## Parte B — Da correggere nel kit HTML/CSS

Emerse leggendo il kit, non riguardano Figma.

1. **`504a-Instagram-c` ha una maiuscola** — unico fra gli otto id della serie 500 dello
   sprite. Gli id dei frammenti SVG sono case-sensitive: chi scrive la forma minuscola non
   vede comparire l'icona.
2. **Le colonne del footer sono duplicate** — sotto sm quella desktop viene nascosta con
   `hidden-sm hidden-xs` e ne compare una seconda dentro un accordion, con le stesse voci
   riscritte. È già oggi una fonte di disallineamento.
3. **Il breadcrumb non è mai avvolto in `<nav aria-label>`** — in nessuna delle 38
   occorrenze. Uno screen reader non ha modo di identificarlo né di saltarlo.
4. **Segnaposto rimasti in produzione** — `title="lorem ipsum"` su tutte le pagine della
   paginazione, `aria-label="Lorem ipsum"` sul suo `<nav>`, `alt="Lorem impsum"` (con
   refuso) su `Card/call/default`.
5. **`rel` usato come ancoraggio** nei tab verticali (`rel="#vtabs1"`): `rel` descrive la
   relazione di un link, non punta a un elemento. L'idioma corretto è `data-target` o
   `aria-controls`.
6. **Il cerchio di avanzamento non ha `role="progressbar"` né `aria-valuenow`** — a
   differenza della barra lineare, la percentuale non è annunciata.
7. **Classi senza nessuna regola CSS** — `box-advice`, `square-control-check`,
   `applfunction`, `obj-label`, `panel-group-unique`, `.list-inline-basic li.active`. Alcune
   sono hook JS legittimi, altre sembrano residui: vanno distinte e documentate.
8. **`list-file-pdf`, `-doc`, `-excel` sono visivamente identiche** — puntano tutte allo
   stesso `background-image`. O si differenziano le icone, o si collassano in una classe.
   In più `list-file-excel` è usata anche per i PDF.
9. **I colori delle progress bar sono stili inline** — cinque esadecimali ripetuti a mano
   in tutto l'include, senza classi né variabili.
10. **La percentuale di avanzamento è un `linear-gradient` scritto a mano** nel markup, con
    il valore ripetuto due volte (nel gradiente e nel testo).
11. **`<span class="icon"><a>` nella barra social** — il contenitore decorativo avvolge
    l'elemento interattivo: l'area cliccabile è solo il link interno, non il cerchio blu che
    l'utente vede.
12. **`target="_blank"` senza `rel="noopener"`** su tutti i link social e sul link al sito
    olimpico.
13. **Il `src` del logo Milano Cortina contiene un ritorno a capo** dentro l'attributo.
14. **Il CSS dei tab aggancia i figli per posizione** (`> span:nth-child(1)` per l'icona,
    `:nth-child(2)` per l'etichetta): aggiungere o riordinare uno `<span>` rompe il layout
    senza che nessuna classe lo segnali. Stesso schema su `.navbar-object`.
15. **`.lever` è sovraccarico** — la stessa classe disegna due controlli diversi (il binario
    dell'interruttore e la pastiglia dei chip), distinti solo dal contenitore.
16. **Un `</span>` di troppo** in `cards-wizard-01.html` riga 24.
17. **`table-bordered` / `-striped` / `-hover` sono cumulabili nel CSS** ma `Table/Default`
    le modella come enum a scelta singola — e il kit stesso usa la combinazione
    (`class="table table-hover table-bordered"`), che quindi non è rappresentabile.
18. **`tabindex="-1"` su uno `<span>`** nella paginazione: inerte, uno `<span>` non è
    focalizzabile.

---

## Parte C — Ordine di lavorazione suggerito

**Prima** — sbloccano il Code Connect e non richiedono decisioni di design:

1. Correggere le istanze icona che puntano all'asset sbagliato (A7): sono errori
   oggettivi, e riallineare la numerazione delle social è prerequisito per il footer.
2. Rinominare i due `square-controls/sm` (A8): oggi sono indistinguibili nell'elenco
   componenti, non solo per il codice.
3. Correggere refusi e nomi automatici (A8): costo nullo.
4. Aggiungere la property per `caption-bottom` a `.atom/table/figcaption` (A3.4):
   è l'unico caso in cui un componente oggi **rende visibilmente sbagliato**.

**Poi** — richiedono una decisione, ma sono circoscritte:

5. Eliminare i tre componenti-pseudoelemento (A1).
6. Decidere su ogni variante mai implementata (A10): implementare nel DLS o rimuovere.
7. Aggiungere i testi mancanti ai componenti senza property (A3.2).

**Infine** — interventi strutturali, da pianificare:

8. Introdurre gli slot al posto degli elenchi fissi (A3.1), partendo da `text-field/OTP`
   che oggi produce HTML non valido.
9. Unificare i componenti duplicati (A2), a cominciare dalla famiglia
   `on-white`/`on-light`/`on-dark`, che da sola elimina quattro componenti.
10. Spostare le property sul componente giusto (A4) ed eliminare le duplicazioni (A5).
11. Modellare i legami di accessibilità (A13), o quantomeno documentarli come contratto
    di integrazione.
