# La pila: il pattern dell'hero stava davanti alla foto (13/08)

Seconda meta' della voce 3 di HANDOFF — «chi dipinge, fin dove, **e sopra o sotto a cosa**».
L'estensione l'ha chiusa `scratchpad/censimento-sfondi.md`; qui l'ordine di disegno.

## Il predicato, e perche' e' quello

La pila non ha un invariante confrontabile senza join come le fasce: in CSS l'ordine di disegno
**non e' l'ordine del DOM** (un elemento posizionato dipinge sopra il contenuto in flusso anche
se lo precede, e lo `z-index` riordina ancora), mentre in Figma l'ordine dei figli **e'** l'ordine
di disegno. Non si deduce leggendo il markup: si interroga.

Quello che si puo' censire lato Figma e' la **firma del difetto gia' visto** — uno strato
decorativo che dipinge sopra qualcosa che dovrebbe stargli davanti. Predicato: *nodo
`layoutPositioning: ABSOLUTE` che dipinge e si sovrappone (> 400 px²) a un fratello di indice
minore*, cioe' disegnato prima, cioe' sotto.

**Esito su 200 frame: 179 strati assoluti che dipingono, 5 casi** — e sono lo stesso oggetto,
`bg-pattern-abstract-04`, **a xs**, sulle cinque pagine che condividono l'hero (`home`,
`banner`, `landing`, `premium`, `milano-cortina`).

## L'incoerenza si vedeva senza il kit

| banda | genitore | ordine |
|---|---|---|
| sm · md · lg | `img` | `[bg-pattern, foto]` → pattern **dietro** |
| **xs** | `graphic` | `[foto, bg-pattern]` → pattern **davanti** |

Una banda su quattro con l'ordine invertito, dentro la stessa famiglia: e' il segnale piu' forte
del progetto, perche' non richiede nessun riferimento esterno.

## E il kit conferma

`.picture-pattern` e' `position: absolute` con **`z-index: -1`**: sta **sotto** lo sfondo del
genitore, quindi la foto gli passa sempre davanti. Misurato con `elementsFromPoint` nel punto di
sovrapposizione (`scratchpad/sonda-pila-hero.mjs`): la pila reale e'
`img → picture → .animation-objgroup → …`, e **il pattern non compare affatto**.

> **Un elemento che non compare in `elementsFromPoint` non e' un elemento che non si rende.**
> Con `z-index: -1` sta sotto lo sfondo del genitore e la funzione non lo restituisce. Leggere
> quell'assenza come «il pattern non c'e'» e' l'errore opposto e altrettanto facile.

## Correzione

Tre nodi, non cinque: `landing`, `premium` e `milano-cortina` usano la slide di default del main
(`hero-homepage`, variante `breakpoint=xs`) — **un solo spostamento** li sistema tutti e tre.
`home` e `banner` autorano la propria slide **nello SLOT `Slide`**, quindi hanno un `graphic`
proprio e vanno corretti per pagina. Non e' un difetto: la slide e' contenuto editoriale della
pagina.

## Cancelli

- **20 pattern su 20 all'indice 0** (dietro la foto) sulle cinque pagine, alle quattro bande.
- **200 altezze invariate** — riordinare un figlio assoluto non tocca l'impaginazione.

## Una voce di backlog che era scritta male

Il diario di `banner` (09/08) lasciava aperto: «`bg-pattern-abstract-04`, che Figma dipinge
**940×470** (la misura di `.picture-pattern`, che `ASSET-GRAFICI.md` da' per **commentato via**)
mentre nel kit l'`<img>` rende **0×0**». Misurato ora dal DOM:

| | kit | Figma |
|---|---|---|
| xs (414) | **880 × 270** | **880 × 270** ✓ |
| lg (1334) | **940 × 470** | **940 × 470** ✓ |

Le dimensioni erano **gia' giuste a tutte le bande**, e il pattern nel kit si rende eccome. Il
940×470 citato come difetto e' il valore di lg, e a lg e' corretto. Il difetto vero — l'ordine —
non era nella voce.

> **Una voce di backlog scritta su un'osservazione e non su una misura punta all'oggetto giusto
> e dice la cosa sbagliata.** Qui ha tenuto in vita per giorni «un problema di dimensioni» che
> non esisteva, accanto a un problema di pila che nessuno aveva nominato. *Ri-misura la voce
> prima di eseguirla* vale anche quando la voce l'hai scritta tu, ed e' la terza volta in questa
> sessione (le altre due: il marchio dell'header e le forme di `mode-reverse`).
