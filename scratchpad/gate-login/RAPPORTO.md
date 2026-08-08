# Cancello visivo — `login` (08/08)

Affiancamento a **scala 1** del kit renderizzato e dei frame Figma, alle quattro larghezze
del board: **414 · 768 · 1024 · 1200** (la banda md è 1024, non 992). Sei riquadri in
`aff/`, scatti kit in `scratchpad/kit-render/` (gitignored), scatti Figma in `fig/`.

## Controllo 1 — altezza a scala 1

| banda | kit | Figma | delta |
|---|---|---|---|
| 414 | 1446 | 1445 | **−1** |
| 768 | 1295 | **1295** | **0** |
| 1024 | 1309 | **1309** | **0** |
| 1200 | 1285 | **1285** | **0** |

Il −1 è la cella del logo dell'extra-service, alta 1px nel kit (`margin: -96px` la
collassa) e assoluta in Figma. Causa scritta, chiuso.

## Controllo 2 — che cosa dice l'affiancamento che i numeri non dicevano

Sei voci, e **tre erano invisibili al confronto di altezze** perché non cambiano l'altezza.

### ✅ Corretto in questo giro — il link delle credenziali sbordava

`a.btn-link (credenziali)` era **FIXED a 142** con una label di **266**: il testo usciva
dal riquadro e a xs e md veniva **tagliato** («Hai dimenticato le tue creden…»). Il kit lo
rende **293,8** dentro un `.text-center` largo 356 · 298 · 408 · 508. Portato a `HUG`
(**294**) e centrato su tutte e quattro le bande.

> **Un testo troncato non cambia l'altezza della pagina.** Questo difetto è sopravvissuto a
> tredici giri di misura perché ogni misura era verticale. È il caso d'uso del cancello in
> forma pura: *serve a trovare ciò che le altezze non dicono*.

### 📐 Lo sfondo di pagina non è bianco — e riguarda tutte le 50 pagine

`body` del kit = **`#FDFDFD`** a tutte le larghezze; i frame banda in Figma sono
`#ffffff`. Si vede a md e lg, dove le card bianche perdono lo stacco dal fondo.

Il valore esiste come **primitivo** (`color/gray/99`) e **non esiste come semantico**: la
famiglia `color/display/surface/*` ha `default` (#ffffff), `brand`, `evidence`, e nessun
ruolo «pagina». Legare un nodo a un primitivo salterebbe il tier, e inventare un semantico
è una decisione di naming del design system. **Da decidere, non eseguito.** Quando si
decide, il posto giusto è **il main `layout/page-shell`** (un nodo, 200 istanze), non i 200
frame banda.

### 📐 L'icona dell'occhio è quella sbagliata

Il kit usa `#016b-visibility-on-m` dello sprite; Figma ne mostra un'altra. Da scambiare con
la remota corretta (regola non negoziabile: dalla library esterna, mai ridisegnata).

### 📐 Due forme decorative mancanti a md·lg

- una **campitura azzurra** in alto a sinistra, dietro il blocco 1;
- una **forma gialla** in basso nella pillola QR, dietro il codice.

Nessuna delle due è il `background-color` di un elemento — la scansione per `#eedc00` su
tutta la pagina trova **solo l'header**. Sono quindi `background-image` o pseudo-elementi,
cioè la stessa classe della sagoma ellittica di Concept A: **si misurano col campionamento
pixel, non leggendo le proprietà del nodo.**

### 📐 «Ricorda il mio nome utente» va a capo a lg

Una riga nel kit, due in Figma: la colonna del `form-check` è più stretta del dovuto.

### ⚠ Due voci ambigue **per lo strumento**, non per il file

- il **pulsante «torna su»** a xs è `position: fixed`: in uno screenshot a pagina intera
  compare una volta sola e non dice dove starebbe. Si giudica sul nodo;
- **a xs il documento del kit è largo 420 contro un viewport di 414**: la pagina sborda di
  6px in orizzontale. È comportamento del kit, non riproducibile in Figma, e più
  probabilmente un **difetto del kit** da segnalare che qualcosa da imitare.

## Controllo 3 — segnaposto dichiarati (non difetti)

`bp@1x`, `pp@1x`, `qr-login`, «Crescere sostenibili», `business-account.svg`: frame grigi
che dichiarano nel nome quale asset manca e di quale classe (*pubblicare* / *creare*).
Elenco e prove in `SEGNALAZIONE-LIBRARY.md`.

## Controlli 4-6 — invarianti di forma, ordine della tavola, resa dei modi

Da eseguire nel prossimo giro, insieme alla correzione delle voci 📐 qui sopra.
