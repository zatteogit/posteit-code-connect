# Il censimento degli sfondi: 14 pagine su 50 senza lo sfondo di pagina (13/08)

Voce 3 di HANDOFF, indicazione dell'utente: «controlla bene l'applicazione degli sfondi, vale
per tutte le pagine fatte finora». Non sui **valori** — quel giro era passato il 12/08 e i
difetti c'erano lo stesso — ma su **estensione e pila**: chi dipinge, fin dove, e sopra o sotto
a cosa.

## L'invariante che si confronta senza join

Non esiste una corrispondenza nodo⇄elemento fra i due lati, e un censimento fatto **solo lato
Figma non puo' trovare una fascia ASSENTE** — non c'e' un nodo da interrogare. L'invariante che
i due lati producono con definizioni indipendenti e' la lista delle **fasce dipinte a tutta
larghezza**: per ogni pagina × banda, `(y0, y1, colore, immagine)` di ogni elemento che tocca
entrambi i bordi. E' una firma 1-D che dice esattamente «fin dove dipinge chi dipinge».

Strumento: `tools/gate/fasce_kit.mjs` (50 pagine × 4 larghezze, dal DOM renderizzato).
Dichiarato in cima allo strumento cosa **non** vede: gli sfondi non a tutta banda (card,
pillole — hanno gia' il cancello della ricetta della superficie) e la pila fra due fasce che
non si sovrappongono, che non e' osservabile.

## Il difetto

Il kit mette una classe `pattern-*` sul **`<body>`** (`core.css:7564-7610`), che carica un SVG
`2300×6000` fatto di un **rettangolo bianco** piu' cerchi `#F4F8FF`, `background-position:
center top`, `no-repeat`, `size: auto`.

| pattern | pagine nel kit | in Figma prima |
|---|---|---|
| `pattern-simple-01` | 13 | **2** (`banner`, `login`) |
| `pattern-full-01` | 1 (`brand`) | variante esistente, **0 istanze** |
| `pattern-bottom-02` | 2 (`home`, `milano-cortina`) | **variante assente** |
| nessuno | 34 | 34 ✓ |

**14 pagine × 4 bande = 56 frame** senza lo sfondo che il kit disegna.

Misurato **due volte con metodi indipendenti**, che concordano su 16 su 50: leggendo la classe
del `<body>` nei sorgenti `.shtml`, e leggendo `backgroundImage` sul `body` dal DOM
renderizzato.

## Perche' nessun cancello poteva vederlo

Lo sfondo e' `ABSOLUTE`, dietro tutto, e non occupa spazio: **non muove nessuna delle 200
altezze**. E non e' un colore sbagliato ma un elemento **assente**, quindi nemmeno il
censimento sui fill lo vede. Il diff a blocchi lo registrerebbe appena: sono cerchi `#F4F8FF`
su bianco.

## La correzione — ed era gia' quasi tutta in piedi

`layout/page-shell` **ha gia**' il nodo `sfondo` (indice 0, `ABSOLUTE`, `STRETCH`/`MIN`, 6000
alto) legato a un BOOLEAN **`mostra-sfondo`** con default `false`. Non c'era niente da
costruire salvo una variante:

- creata **`pattern=bottom-02`** in `.pattern/page-background` dai 4 cerchi di
  `bg-poste-bottom-02.svg`, con la convenzione gia' in uso: `x = 600 + (cx − 1150) − r`,
  vincoli `CENTER`/`MIN` (il file e' centrato sul viewport, quindi ogni bolla sta a `cx − 1150`
  dal centro e il vincolo la tiene giusta a ogni banda);
- acceso `mostra-sfondo` su **56 frame** e scelta la variante per pagina.

## Cancelli

- **Sfondo per pagina contro la classe del kit**: 50 pagine, **0 difetti**. 16 pagine accese,
  **64 frame** (le 14 nuove piu' `banner` e `login`).
- **200 altezze invariate.**

## Due cose imparate, che valgono oltre questo giro

> **`skipInvisibleInstanceChildren` fa sparire il nodo, non solo il suo contenuto.** La prima
> lettura diceva che `layout/page-shell` aveva **5 figli nella main e 3 nelle istanze**, e la
> conclusione ovvia era «lo sfondo e' incollato a mano su 8 pagine». Falso: il nodo c'e' su
> tutte e 200, ed e' `visible: false` su 192. Con la lettura sbagliata avrei costruito 56 nodi
> a mano — cioe' esattamente il difetto che stavo correggendo altrove. *Prima di concludere che
> un nodo manca, metti `figma.skipInvisibleInstanceChildren = false`.*

> **Il primo «difetto» del censimento era un falso positivo, e la ragione e' la solita.**
> Un rettangolo bianco `6000` alto a tutta banda su `banner` e `login` sembrava uno sbordamento
> clamoroso, per giunta sulle due pagine dichiarate chiuse. Era il kit: l'SVG **e'** un
> rettangolo bianco 2300×6000. La descrizione del set lo diceva gia'. *Una estensione
> sorprendente e' un'ipotesi sul selettore finche' non hai letto l'ancora.*

## Aperto

Il `sfondo` lega il proprio bianco a **`color/display/surface/default`**, la cui descrizione lo
ancora a `.form-control { background-color: #fff }` — cioe' una **superficie di contenimento**,
non lo sfondo di una pagina. Il valore e' giusto (l'SVG dichiara `#FFFFFF`), il ruolo no. E'
la stessa classe di difetto del `surface/default` sul corpo del documento chiuso il 12/08, in
forma piu' mite: qui il bianco appartiene a un **asset**, non al documento. Va deciso se serve
un token proprio o se il legame va sciolto in favore del valore dell'asset.
