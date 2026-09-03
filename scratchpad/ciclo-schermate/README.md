# Ciclo per schermata — la base di misura, e come si sceglie la prossima

Direttiva dell'utente (08/08, ribadita il 12/08): **una schermata alla volta della page
«Pagine di esempio», la si rende perfetta agendo sul tier corretto, e solo allora si
prosegue.**

Questa cartella tiene le due misure che servono a *scegliere* e a *misurare* — non le
diagnosi, che stanno nei file `scratchpad/schermata-<nome>.md`.

| file | cos'è |
|---|---|
| `kit-altezze.tsv` | `pagina ⇥ larghezza ⇥ altezza` del documento, lato kit, protocollo `--fermo`. 210 righe: 50 pagine × 4 bande + le 10 pagine delle tre sezioni che tengono `lg` a **1200** |
| `figma-altezze.json` | altezza dei **200 frame di pagina** su «Pagine di esempio», nell'ordine `xs · sm · md · lg`. **Si rigenera**, non si scrive a mano: `tools/gate/dump_altezze.js` → `grezzo/figma.tsv` → `tools/gate/monta_altezze.py` |
| `tools/gate/classifica.py` | la differenza fra i due, ordinata. È il modo di **scegliere** la schermata successiva |

## ⚠ Il quarto difetto: le risorse relative cambiavano base URL

`ssi_inline.py` assembla la pagina in un file temporaneo nella root del kit. Gli URL
relativi del documento, però, appartengono alla directory della pagina chiamante: spostare
il file senza conservarne la base li cambia in silenzio. `posteid.shtml` include
`css/posteid.css`; nel vecchio gate diventava `/css/posteid.css` (**404**) invece di
`/pages/posteit-area/iniziative/posteid/css/posteid.css`.

La pagina continuava a rendere e restituiva numeri plausibili, ma senza il CSS locale:
`posteid` misurava 1904,4531 · 1577,8594 · 1234,8594 · 1230,8594. Ora il documento
assemblato riceve un `<base>` derivato dalla pagina sorgente e misura **1811,4531 ·
1484,8594 · 1125,8594 · 1121,8594**. Una scansione dei sorgenti conferma che, fra le 50
pagine, questo è l'unico asset di pagina con URL relativo.

## ⚠ Il terzo difetto della base: era compilata a mano, e invecchiava in silenzio

Il 13/08 `figma-altezze.json` era **stale su quattro pagine** — `a01`, `a06`, `b01` e
`gamma` — e `figma-altezze.tsv` era **vuoto**. Nessuno dei due lo diceva: il JSON si apre,
risponde a tutte e 50 le chiavi, e `classifica.py` ci ordina sopra le schermate come se fosse
fresco. È lo stesso difetto dei dump troncati dell'atto 100, in forma più pura: *una base che
non si rigenera non è una base.*

Ora ci sono i due strumenti, con tre guardie che si **rifiutano** invece di approssimare:
ogni pagina deve avere tutte e quattro le bande; le 50 chiavi devono coincidere con quelle di
`kit-altezze.tsv` (una chiave che non combacia **sparisce dalla classifica senza errore** —
ed è esattamente il modo in cui la base era invecchiata); e il dump conta le pagine trovate.

> **I frame di pagina non stanno tutti alla stessa profondità.** Assistenza, Cerca, Scheda
> prodotto li tengono a **3** livelli; **Form e MyPoste a 4**. Una camminata a profondità
> fissa ne trovava **170 su 200** e non falliva: le 30 mancanti erano tutte e sole le pagine
> dei due contenitori annidati. La ricerca giusta è **per nome** (`… — <banda>`), non per
> livello.

## ⚠ Il difetto che rendeva sbagliata metà della base precedente

`scatta_pagine.mjs` misurava l'altezza del documento con
`document.documentElement.scrollHeight`, e **`scrollHeight` si aggancia all'altezza del
viewport**: con la finestra alta 1000, ogni pagina più corta di 1000 misurava **1000**.
`banner` risultava `1008 · 1000 · 1000 · 1000` dove il kit rende `1008 · 793 · 866 · 866`.

Il numero sbagliato è **plausibile** (è un'altezza, è nell'ordine di grandezza giusto) ed è
**costante fra le bande**, cioè indistinguibile da una pagina che davvero non rifluisce.
Ora il fondo si misura come il bordo inferiore più basso fra i figli del `body`; il vecchio
valore resta nel dump come `docScroll`, così la differenza fra i due è leggibile.

Conseguenza da tenere presente: **`scratchpad/kit-forma.json` è la vecchia base ed è
affetta dallo stesso difetto** su tutte le pagine più corte di 1000 (oltre a scorrere la
pagina, che su questo kit inquina la misura). Non usarla.

## Le tre sezioni con `lg` a 1200

Assistenza, Cerca e Login disegnano il frame `lg` a **1200**, non a 1334. Confrontare il
loro frame con lo scatto del kit a 1334 dà un delta che non significa niente:
`classifica.py` tiene l'elenco e sceglie la larghezza dal **frame**, non dalla banda.

## ⚠ Il secondo difetto: le immagini pigre non erano mai state forzate

Le sonde installavano, prima del parse,

```js
Object.defineProperty(HTMLImageElement.prototype, 'loading', { get: () => 'eager', set() {} })
```

e sembrava bastasse. **Non basta**: a decidere se rimandare il caricamento è il browser
leggendo l'**attributo** `loading` del markup, non la proprietà JS. Ridefinire la proprietà
fa solo mentire chi la interroga — compresa la sonda che «verifica» che sia eager.

La prova è una coppia di pagine con lo **stesso identico include di footer**: su `form-02`
(alta 1161) il logo «Crescere sostenibili» rientra nella soglia di Chromium e carica, e il
footer misura **265**; su `form-01` (alta 2598) non carica, rende **0×0**, e il footer misura
**240**. Le altezze del kit erano corte di 25px **su tutte le pagine alte**, e gli scatti
avevano un buco al posto del logo.

Rimedio in `tools/gate/eager.mjs`: si **toglie l'attributo** con un `MutationObserver`
installato a `document_start`, e `attendiImmagini()` si rifiuta se resta un'immagine con
`naturalWidth === 0` — restituendo l'elenco. *Un protocollo che non può fallire non è un
protocollo.*

Effetto sulla base: `home` 6203 → **6683**, `scheda-default` 15470 → **16254**, `brand`
6444 → **6469**, `form-01` 2569 → **2594**. Le pagine ricche di immagini erano quelle
misurate peggio, cioè esattamente quelle che sembravano avere i difetti più grossi.

> **Difetto del kit trovato dalla guardia**: `bacheca-messaggio` chiede
> `//fakeimg.pl/1090x300?font=noto`, un servizio esterno di segnaposto. Senza rete
> l'immagine resta 0×0 a tutte e quattro le bande. Da segnalare a chi possiede il kit.

## Stato al 13/08 — base rigenerata, undici schermate chiuse

Testa della classifica per fasce (`python3 tools/gate/classifica.py --form`):

```
— con form —
form-02  form-esito-01  form-privacy  form-01   Σ0        ← chiuse
glossario Σ0,62 · documentale Σ0,68 · login Σ1 · cerca Σ20  ← chiuse, residui dichiarati
vol-01                             Σ3,63    -0,91 ×4  ← chiusa 13/08
cerca-mappa                        Σ306,06  -150/-66/-66/-24   ← LA PROSSIMA
assistenza-home                    Σ316,28  -151,28/-61/-44/-60
— post login —
appuntamenti-home                  Σ625,36  +73,36/-510/-10/-32
— il resto —
approfondimento · banner           Σ0        ← chiuse
a01                                Σ126     -18/-18/-26/-64   ← parcheggiata (terza fascia)
```

in coda: `brand`, `scheda-default`, `home` — le tre più lontane.

> **Un segnalibro non è una priorità.** Il 13/08 il lavoro è ripartito da `a01` perché
> HANDOFF e PIANO-SCHERMATE la davano «in corso», e la tavola STATO sul canvas diceva
> «la prossima è `form-privacy`». Erano vecchie tutte e due: `form-privacy` è **a Σ0**, e
> `a01` sta in **terza** fascia. La prima schermata davvero aperta della fascia col form è
> `vol-01`. *Quando tre documenti dicono qual è il prossimo lavoro, quello che decide è lo
> strumento — a patto che la sua base sia fresca.*

> **Un delta di altezza è un alibi, non un'accusa** — serve a decidere *dove* misurare, mai
> a emettere il verdetto. Qui serve solo a **ordinare le schermate**, che è l'uso per cui è
> onesto.
