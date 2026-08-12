# Schermata `form-01 · Form Funnel` — **aperta**, due correzioni certe e un residuo nominato

> **Stato**: `-80 / -16 / -7 / -8` contro il kit (`2594 · 1828 · 1863 · 1875`). **Il delta a
> xs è peggiorato** rispetto a prima delle correzioni (era `+4`), e la ragione è scritta qui
> sotto: due difetti di segno opposto si compensavano. Non è una regressione, è un residuo
> che prima non si vedeva.

Quarta schermata del ciclo, scelta con la misura. Condivide la struttura con `form-02`
(chiusa), quindi si è cercato prima di tutto **se i difetti di quella si ripetono qui**: sì,
due su cinque, e su una pagina in più.

## Il conto, blocco per blocco

`form-01` ha **tre** blocchi `main > .content`: abstract, stepper (`content mb-4`), form.
Testata combacia; il piede combacia **dopo** la correzione del protocollo (v. sotto).

| | blocco 1 | blocco 2 (stepper) | blocco 3 (form) |
|---|---|---|---|
| kit | 132 · 130 · 189 · 201 | 64 · 96 · 96 · 96 **+ 24 di margine** | 2057 · 1337 · 1313 · 1313 |
| Figma, prima | 132 · 122 · 190 · 201 | 120 a tutte e quattro | 2029 · 1329 · 1305 · 1305 |

> Il `margin-bottom: 24` del blocco 2 in Figma è **padding del blocco**, il che è corretto
> (il blocco non dipinge): il confronto onesto è `64+24 = 88` contro 120 a xs, e `96+24 = 120`
> contro 120 da sm. Cioè il blocco 2 sbagliava **solo a xs**, di 32.

## Le due correzioni fatte, tutte e due dal CSS

**1 · `mt-sm-5` vale 32 DA sm, e a xs vale 0.** Il frame `row mt-sm-5` portava
`paddingTop: 32` a tutte e quattro le bande. Censito su tutti e 200 i frame di pagina:
**due soli** sbagliavano, `form-01 — xs` e `form-privacy — xs`. Corretti.

**2 · Le pillole a xs sono `main-pills-xs-basic`.** Stessa voce chiusa su `form-02`:
`core.css:13360` a xs toglie bordo, ombra e fondo e azzera il padding **orizzontale** del
wrap. Censite le 20 istanze della classe su tutta la page: **4 erano su `tone=default`** —
due su `form-01`, due su `form-privacy` — e a xs `tone=default` un bordo ce l'ha davvero
(`core.css:13349`). Portate a `tone=basic` con padding `16/0/16/0` e raggio 8.

> **Il conto è peggiorato, e le correzioni sono giuste lo stesso.** Prima delle due,
> `form-01 — xs` misurava 2598 contro un kit di 2594: **+4**, cioè quasi chiuso. Dopo, 2514:
> **−80**. Nessuna delle due scritture è discutibile — l'una toglie un margine che il CSS
> dichiara solo da sm, l'altra toglie un bordo che il CSS dichiara solo sui `.main-pills`
> *non* basic. Il +4 era la somma di `+32` (margine di troppo), `+2+2` (due bordi di troppo),
> `+50` (testo che andava a capo perché il contenuto era 32px più stretto) e `−80` di
> contenuto mancante. *Un delta piccolo non è una schermata quasi giusta: è una schermata di
> cui non sai niente.*

## Il residuo, nominato ma non chiuso

A xs, dopo le due correzioni:

| | kit | Figma | Δ |
|---|---|---|---|
| pillola 1 (`separator`) | 362 | 322 | **−40** |
| pillola 2 | 1237,19 | 1205,2 | **−32** |

- **−16 della pillola 1 sono il modificatore `separator`**, che a xs (`core.css:6679`)
  aggiunge `border-bottom: 8px solid #f0f0f3` **e** `padding-bottom: 8`, più margini
  laterali `−12` con padding 12. In Figma non è modellato: **manca un asse** alla famiglia
  `main-pills` (o un booleano, che è la forma giusta per una decorazione ortogonale).
- I restanti **−24 per pillola** hanno la firma già vista su `form-02`: il
  `margin-top: 24` dell'`h2.area-heading` a xs, che esce dalla colonna e appartiene alla
  riga. Su `form-02` era `paddingTop: 24` sul frame `row > col-sm-12 (box-editable-area)`.
  Qui i quattro `box-editable-area` di Figma (62 · 54 · 230 · 381,2) **non si mappano uno a
  uno** sulle righe del kit: prima di scrivere va fatta la mappatura, altrimenti si somma il
  24 al nodo sbagliato.
- A **sm · md · lg** il residuo è `−8` costante, cioè **un solo** `box-editable-area` che
  perde il `margin-bottom: 8` del paragrafo. Una regola generale «+8 su tutti» sarebbe
  sbagliata: qui i box sono quattro e a sbagliare è uno.
- Blocco 1 a **sm** è `−8` (su `form-02` era il `paddingBottom` 32 invece di 40: da
  verificare se è lo stesso).

## Da fare, in ordine

1. Mappare i quattro `box-editable-area` di Figma sulle righe del kit, banda per banda, e
   applicare `+24` in testa (solo xs) e `+8` in coda **dove il kit li ha**.
2. Modellare `separator` su `main-pills` — è un booleano, non un tono: `border-bottom` 8
   `#f0f0f3` + `padding-bottom` 8 a xs, e nulla da sm.
3. Blocco 1 a sm, `−8`.
4. Rifare il cancello visivo a scala 1 alle quattro bande.
5. `form-privacy` ha ricevuto le stesse due correzioni: va ri-misurata prima di dichiarare
   qualunque cosa su di lei.
