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

---

## Riapertura del 2 · il filetto era giusto, l'indicatore no

Il commento «questa riga non mi sembra posizionata bene» era ancora aperto, e la mia
prima diagnosi aveva corretto **la riga sbagliata**. Il filetto grigio (il `::after` del
contenitore, `bottom: .85rem`) era a posto; a stare 3,35px troppo in basso era
l'**indicatore blu** della linguetta attiva, che finiva *sopra* il filetto invece che
appoggiarcisi contro.

Campionamento pixel a lg, prima e dopo:

| | kit | Figma prima | Figma dopo |
|---|---|---|---|
| indicatore blu | righe 601-603 | 604-607 | **601-603** |
| filetto grigio | riga 604 | 604-605 | 604-605 |

> **`bottom: -0.505rem` dice dov'è il bordo INFERIORE, e in Figma la `y` dice dov'è
> quello superiore.** Il modello traduceva −8,08 in «8,08 sotto la voce» e lo scriveva
> come `y`, cioè spostava il *tetto* dell'indicatore dove doveva stare il suo *fondo*:
> l'errore vale esattamente l'altezza dell'elemento, 3,1875. La descrizione del set
> diceva «a 8,08 SOTTO la voce» ed era ambigua nello stesso identico punto — la frase
> giusta è «il bordo inferiore a 8,08 sotto la voce», cioè
> `y = altezzaVoce + 8,08 − altezzaIndicatore`.

Corretto sul main `.atom/tab/tab-item` variante `state=selected` (`2442:24156`).
Censite tutte le pagine d'esempio: **20 indicatori**, 16 hanno preso il valore nuovo e
**4 no** — `conti` e `carte` a md e lg. Non erano override: `relative-transform` **non è
sovrascrivibile su un'istanza**, quindi il tentativo di riscriverli fallisce con un
errore, e il valore vecchio era **geometria stantia**. Sbloccati col round-trip di
sizing (`FIXED` → `resize(±1)` → modo di prima). Stesso trattamento per il filetto di
`brand`, fermo a 14,6 dal fondo invece di 13,6.

> **Un valore che non si può sovrascrivere e che è diverso dal main non è un override:
> è una lettura vecchia.** L'errore del metodo di scrittura *è* la diagnosi — se Figma
> rifiuta la scrittura, il nodo non ha memoria propria di quel campo.

## 5 · «la linea non va a battuta?» — il filetto dei tab è fedele, quello dell'accordion no

Pin proiettato su `documentale md`, `tab/tab`, a `dx 3 / dy 59`: l'estremo **sinistro**
del filetto grigio. Misurato alle quattro bande, Figma dà `x = 3` e `3` di rientro a
destra su tutte; il kit dà `width: calc(100% - 6px)` con `left: 3px` (`core.css:10490`),
cioè lo stesso rientro — che non è casuale: `li:first-child` e `li:last-child` portano
`margin-left/right: 3px`, quindi **il filetto va a battuta con la prima e l'ultima
linguetta**, non col bordo del contenitore. Confronto pixel a md: kit `45 → 978`, Figma
`45 → 978`. Fedele: se lo si vuole a filo del contenitore è una modifica al kit.

**Ma il confronto ha trovato l'altro filetto della stessa pagina fuori posto di 16px.**
Scansione dei filetti lunghi sui due PNG a md: il kit ne ha 5 (576 · 667 · 1076 · 1121 ·
1166), Figma li aveva a 576 · **651** · 1076 · 1121 · 1166.

> **Un margine modellato come padding del frame che dipinge sposta il bordo, non lo
> spazio.** Il `mt-3` (16) di `.panel-group-accordion` stava come `paddingTop` sullo
> stesso frame che porta `border-xs-top` — così il *contenuto* partiva giusto (668, il
> kit 667,84) e tutte le altezze tornavano, ma il **bordo** veniva disegnato 16px più su.
> Il difetto non compare in nessun confronto di altezze: la pagina resta 1824,2 prima e
> dopo. Lo vede solo un confronto di **inchiostro**.

Spostato il padding sul fratello precedente (`row (titolo)`, che non dipinge): 8 → 24.
Filetto a **592 · 604 · 667 · 695** contro il kit **591,84 · 603,84 · 666,84 · 694,84**,
altezze di pagina invariate alle quattro bande, e i cinque filetti di md ora coincidono
con quelli del kit anche nell'estensione orizzontale.
