# I quattro commenti della sera (12/08)

Letti dalla REST (`GET /v1/files/:key/comments`), proiettati sui nodi col metodo di
sempre: il pin dà il contenitore di banda più un `node_offset`, e il nodo è il **più
piccolo che contiene il punto**.

| # | commento | dove è caduto davvero |
|---|---|---|
| 1 | «qui si vede doppia riga» | `documentale lg`, `Content` della voce di accordion |
| 2 | «questa riga non mi sembra posizionata bene» | `documentale lg`, `tab/tab` |
| 3 | «breadcrumb troncata» | `form-privacy md`, la `row` dell'abstract |
| 4 | «non possiamo riusare component esistenti per ricomporre questa?» | `form-01 sm`, `ul.list-icon` |

## 1 · «doppia riga» — aveva ragione, ed era colpa di un'ora prima

Campionato il pixel a lg: il kit disegna **un** filetto (y 1064, 1109, 1154, `#C6C6C9`);
Figma ne disegnava **due** a ogni giunzione. Causa: poche ore prima avevo dato all'item
dell'accordion il bordo superiore, leggendo dal DOM `borderTopWidth: 1px`.

> **Un bordo che il DOM riporta a 1px può essere trasparente.**
> `.panel-group-accordion .panel` (`core.css:10670`) dichiara **solo**
> `border-bottom: 1px #c6c6c9`; il bordo di sopra viene dal `.panel { border: 1px solid
> transparent }` di Bootstrap. `getComputedStyle` lo riporta come `1px` e sembra un
> filetto — **occupa lo spazio ma non dipinge**. In Figma lo stroke fa tutte e due le
> cose, quindi va messo come **1px di `paddingTop`**: l'altezza resta 45, e fra due voci
> adiacenti si vede una riga sola. È la regola «misura l'effettivo, non il dichiarato»
> applicata al *colore* invece che allo spessore.

## 2 · «riga non posizionata bene» — il filetto era 1px più in basso

Kit: filetto grigio a **y604**. Figma: y605. Il colpevole è
`.nav-tabs > li { margin-bottom: -1px }` (`bootstrap.css:4004`), che fa sovrapporre la
linguetta al fondo del contenitore: la `ul` rende **73,84**, non 74,84.

`tab/list/padding-bottom` portato da 24 al valore **usato, 23**, con la composizione
scritta in descrizione. In auto-layout il margine negativo non esiste e il portatore è
uno solo: si modella il valore usato. Ora il filetto è a y604 su entrambi i lati.

Residuo dichiarato: **+0,16** sulla riga dei tab, cioè la scatola di testo dell'etichetta
(interlinea 22,857 → 23).

## 3 · «breadcrumb troncata» — censita, non corretta a mano

Il difetto è il cappio già noto: la **colonna** che contiene il breadcrumb è `HUG` con
dentro un unico figlio `FILL`, quindi resta a 220 e il testo si tronca. Censite tutte le
124 pagine confrontando la somma delle voci con la larghezza del contenitore: **sei**
casi, tutti a md e lg, su `form-01`, `form-02` e `form-privacy`. Colonne a `FILL`:
breadcrumb 940 e 1140, **altezze invariate su tutte e tre le pagine**.

## 4 · «riusare component esistenti» — sì, e il componente ha pure l'ancora giusta

`ul.list-icon` su `form-01` è costruita a mano: `ul` → `li` (istanza icona + frame
`testo` con due TEXT). Ma il componente **esiste**: `List/Default` (`10725:209`, page
Data display) ha la variante **`family=icon`**, e la sua descrizione cita per nome la
classe CSS `list-icon`; il `<li>` è `.building-blocks/list/item` `family=icon`
(`10725:95`).

E combacia quasi al nodo: padding `3/3`, gap `11`, `Indicator` 24, `Content` con `Label`
e `Meta` — esattamente ciò che era stato rifatto a mano.

**Quasi**: il `Meta` del componente è alto **20**, cioè 14/20, mentre qui i due `<p>`
sono entrambi **16/24** (`.list-icon li p` non cambia il font; il primo ha solo
`fw-semibold`). Il componente è stato calibrato sull'**altro** consumatore di `.list-icon`,
`right-side-offcanvas-profilo.html`, dove la seconda riga è un `form-control-static`
piccolo.

> **Due usi della stessa classe non sono la stessa cosa se il contenuto ha due
> tipografie.** Riusare il componente così com'è cambierebbe la resa; usarlo con un
> override di tipografia sull'istanza violerebbe il tier. Serve un asse sul `<li>` —
> `size` o `meta` — con le due misure del kit. **Atto suo**, con il censimento dei due
> consumatori.
