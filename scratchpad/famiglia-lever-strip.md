# `navigation-lever-strip` — la verifica visiva, e l'asse che modellava un centraggio che il kit non fa

Commento dell'utente del 02/09 sul nodo `18103:7446` (**«fix»**, poi **«fai verifica
visiva»**). Il pin cade sull'istanza `navigation-lever-item` dentro lo slot `Items` della
variante `alignment=start`.

## Il kit, misurato dal DOM

Struttura, identica su tutti e cinque i consumatori:

```
.scroll-content-x [ .mode-center ]
  ul.list-inline-basic
    li [.active]
      a.link-lever [.active]
```

| dove | regola | valori |
|---|---|---|
| `.scroll-content-x > ul` | `core.css:632-637` | `overflow-x: auto`, `overflow-y: hidden`, `display: flex`, `flex-wrap: nowrap` |
| `.scroll-content-x:not(.default-nav-tabs-container) > ul > li` | `:639` | `margin-bottom: 4` |
| `.list-inline-basic` | `:10781-10786` | `padding: 8 0`, `margin-top: 8` |
| `.list-inline-basic li` | `:10788-10801` | `inline-block`, `margin: 0 4` (0 sul primo a sinistra e sull'ultimo a destra ⇒ **passo 8**), `white-space: nowrap` |
| `.link-lever` | `:5913-5928` | bordo **1px**, padding **0,125 / 20**, **14 / 29,008 peso 600**, raggio 30, bianco su bordo `#0047BB` |
| `.link-lever:hover` · `.active` | `:5935` · `:5940` | `#4270E4` · `#0047BB`, testo bianco |

Da cui: voce alta **31,27** (`0,125 + 29,008 + 0,125 + 1 + 1`) e striscia alta **51,27**
(`8` di padding-top della `ul` `+ 31,27 + 4` di `margin-bottom` del `li` `+ 8` di
padding-bottom). Il `margin-top: 8` della `ul` resta **fuori** dal wrapper.

**I consumatori sono cinque**, e in Figma ne è modellato uno solo: `brand` (5 voci, con
`mode-center`), `hub-indice` (2, `mode-center`), `bacheca` (5), `conti` (2), `carte` (4).

## `mode-center` non centra: è l'aggancio di uno script

`grep` su tutto il CSS: le otto occorrenze di `mode-center` sono **tutte** su
`.panel-cards-*`. Su `.scroll-content-x` non c'è **nessuna regola**. La classe è il
selettore di `start-script.js:77-84`, che chiama `scrollTabsCentered`
(`utilita.js:950-963`): quella funzione **scorre** la `ul` finché la voce `.active` non è
al centro, e agisce solo dove la striscia sborda.

**Censimento, cinque pagine × quattro larghezze — venti rilievi:**

| | `justify-content` | prima voce rispetto al bordo sinistro della `ul` |
|---|---|---|
| tutti e venti | **`normal`** | **0** (4 su `conti` e `carte`, che è il `margin-left` del loro primo `li`) |

Cioè: **il kit non centra mai per layout**, né con `mode-center` né senza. Su `hub-indice`
`scrollWidth == clientWidth` a tutte e quattro le bande, quindi lì lo script non fa nulla.

⚠ E l'ancora dichiarata nella descrizione del set era **falsa**:
`includes-da/navigation/drilldown-menu.html` non contiene **nessun** `.link-lever` (zero
occorrenze). Corretta.

## Che cosa rendeva Figma

L'asse `alignment = center | start` **centrava le voci**: nella variante `center` lo slot
`Items` era `HUG` a 614 dentro un frame da 390, posato a `x = −112`, e **non ritagliava** —
la variante rendeva **502 di inchiostro in una scatola da 390**, e l'istanza su
`brand — xs` usciva **414 dentro una colonna da 390**, scavalcando il gutter di pagina.

> **Un difetto di sola larghezza è invisibile a tutte e tre le misure del ciclo**, e
> `brand` è una schermata chiusa: le 200 altezze non lo vedono (la striscia è alta 51,25 in
> ogni caso), le fasce non la toccano, e il diff a blocchi annega 24px di sbordo
> nell'antialiasing. L'ha nominato l'utente guardando.

## La correzione: la finestra, non l'allineamento

`Items` è ora **`FILL` e ritaglia** — cioè l'`overflow-x: auto` della `ul`. A 720 le cinque
voci (614) ci stanno; a 390 sbordano e vengono tagliate.

Con quel modello **le due varianti diventano identiche** e differiscono solo per la
larghezza del frame, che è del consumatore: la prova che l'asse era falso. Collassate a una
(`overflow=auto`), con l'istanza di `brand — xs` migrata prima — contenuto e larghezza
conservati (5 etichette, 390, `Items#18103:0` è **una sola property condivisa** dalle due
varianti, quindi lo swap non l'ha svuotata).

Al suo posto **`mode-center`, BOOLEAN non visiva**, default `false`: emette la classe e non
muove un pixel. Nel kit la portano `brand` e `hub-indice`, non `bacheca`/`conti`/`carte`;
sulle quattro istanze di `brand` è `true`.

> ⚠ **Nessun nodo può referenziarla, quindi ogni censimento delle property orfane la
> proporrà per la cancellazione** — è la stessa forma di `Is Link`, e la ragione sta nella
> descrizione del set *e* nel template Code Connect, che sono i due posti dove chi cancella
> guarda prima.

## La verifica visiva

Scatti a scala 1 dell'elemento `.scroll-content-x` sul kit contro il render Figma.

| | offset che allinea | diff al minimo |
|---|---|---|
| **768** (variante contro kit) | **dx 0, dy 0** | **7,22** |
| **414** (istanza `brand — xs` contro kit a `scrollLeft 0`) | dx −138 | 13,15 |
| **414** (contro il kit nello stato finale) | **dx −148** | **12,98** |

A sm/md/lg combacia; a xs la differenza è **solo l'offset di scorrimento**, e il minimo
cade dove lo predice la misura del DOM.

⚠ **Residuo dichiarato: lo scorrimento non è congelato.** Su `brand` a 414 il JS porta
`scrollLeft` a **150** dopo circa un secondo (jQuery `.animate()`, quindi è uno stato a
runtime e **dipende dal tempo**: misurato 0 appena caricata la pagina, 150 stabile da 1,5 s
in poi), e le voci escono a `−138 · −50,03 · 128,98 · 270,52 · 404,66`. Il valore dipende
da **quale voce è `.active`** e dalla larghezza del wrapper, quindi non è del componente; e
in Figma non è scrivibile per istanza — un offset dentro uno slot chiederebbe un padding
negativo (che non esiste) o un figlio `ABSOLUTE`, e `relative-transform` non è
sovrascrivibile su un'istanza.

## Cancello

200 altezze, quattro parti **identiche riga per riga** al baseline (impronte 3722701944 ·
3799039282 · 3548158092 · 3036692565), zero stantie e zero sbordi; `brand` resta a
6489,2446 · 5401,25 · 5617,25 · 5087,25. `tsc` pulito, gate Code Connect senza drift.

⚠ **Aperto**: la striscia in Figma ha **un consumatore su cinque**. `hub-indice`, `bacheca`,
`conti` e `carte` compongono la `ul` in pagina invece di istanziare il componente —
copertura da chiudere, non un difetto di questo set.

## Trappola di misura

Due corse della stessa sonda hanno dato la prima voce a `x = 4` e a `x = 12` sulla stessa
pagina: in mezzo non c'era nessuna modifica, c'era il **tempo**. `scrollTabsCentered` usa
`.animate()`, quindi la posizione della striscia è una funzione dell'istante in cui misuri.
Una sonda che legge una posizione dentro un contenitore scorribile deve dichiarare **quando**
legge — qui: subito, a 1,5 s e a 4 s.
