# Voce 9, seconda metà — esporre il contenuto al primo livello (03/09)

Direttiva dell'utente: **se il team vuole meno attrito nella composizione, la strada
non è togliere frame — è esporre il contenuto come slot o property al primo livello.**

## Il cammino, misurato

Sulle cinque schermate form/VOL a lg le foglie navigabili sono **23** e la camminata
muore a **profondità 5**, su `content-wrap`. Non perché lì finisca il contenuto, ma
perché il figlio diretto di quell'istanza è un **FRAME**, non uno slot:

```
frame › .layout-body › SLOT:main › content-main[I] › SLOT:wrap
      › content-wrap[I] › FRAME:container › SLOT:content › …
```

Sette espansioni prima del contenuto, e **sei su sette sono elementi del kit**
(`.layout-body`, `.content`, `.content-wrap`, `.container`). L'unica riducibile è la
coppia `container`[FRAME] + `content`[SLOT], che è la **voce 5** del piano.

Censita la forma su cinque page di libreria: **22 casi, non 185**, e nessuno è puro —
18 sono `hero-intro > abstract-advantage`, il cui nome dice già «NON rimuovere» (è il
portatore dell'utility di pagina, lezione del 02/09); gli altri portano padding, raggio,
fill o gap. Ma `.layout-content-wrap` è il guscio di **tutte e 204 le bande** e ha
**744 consumatori**: è lì che l'attrito si paga ogni giorno.

## Il controllo positivo, e che cosa ha provato

Materiale usa-e-getta con **due varianti e due consumatori** con contenuto autorato
nello slot — le due condizioni che il piano chiede dopo il disastro di `hero-intro`.
Esito:

- uno **SLOT sa portare** `paddingLeft/Right`, `minWidth`/`maxWidth`, `clipsContent` e
  **`layoutGrids`**: tutto ciò che il `container` portava;
- **spostare** lo slot al primo livello ne conserva **id di nodo e id di property**, e i
  due consumatori conservano il contenuto autorato col default ereditato spento.

Eseguito sul caso vero: padding e morsetti **ri-legati** alle stesse variabili, la
griglia portata coi propri `boundVariables` dentro, il container cancellato. Verificato
in chiamata pulita su un campione di consumatori: righe, `banner-campagna`,
`col-structure`, `content-heading` — tutto al suo posto, con le larghezze giuste per
banda (414 · 964 · 1164) e padding 12/12.

Lo slot si chiama **`container`** (decisione dell'utente): su uno SLOT il nome del nodo
**è** il nome della property, quindi il nome porta l'ancora e il template Code Connect
risolve `getSlot('container')`.

## ⚠ Il difetto del metodo: ho verificato la MAIN e non i CONSUMATORI

Il cancello si è mosso di **−550**. La causa la conoscevo già, ed è scritta in memoria
dal 02/09: *«il predicato che decide non è "questo nodo porta qualcosa?" ma "questo nodo
porta qualcosa su una qualunque delle sue ISTANZE?"»*. Ho misurato che il container
fosse puro sulla main e **non ho guardato `instance.overrides`** dei 744 consumatori.

Censiti dopo: **98 override orfani** su un quarto delle bande (~390 sul file). Ma i
campi li dividono in due popolazioni disuguali:

| campi | n | portano qualcosa? |
|---|---:|---|
| `itemSpacing` + `primaryAxisSizingMode` | **94** | no — è il rumore della perturbazione del 02/09, su un frame monofiglio |
| `boundVariables` + `paddingLeft/Right` + … | **4** | sì — il `p-0` di `cerca-mappa` |

A muovere le altezze è `primaryAxisSizingMode`: dove un consumatore aveva **congelato**
il container, cancellarlo libera il contenuto.

## E il congelamento era un alibi: 10 pagine chiuse riparate ✅

Su `a01 — xs` il `content-wrap (wizard)` era **congelato a 66 con dentro 58**. Misurato
il kit: quel `.content-wrap` fa **58**. Cioè **Figma adesso è giusto** — e la pagina
tornava a 2323 perché *un'altra* fascia era corta di 8.

La fascia colpevole: kit `.content-wrap.content-bg.bg-cyan` = **60** (`padding-top: 16`
+ contenuto 44), Figma **52** (16 + 36). Il contenuto è l'`h2.content-heading`, 36 di
scatola: mancava il suo **`margin-bottom: 8`**.

Due errori che si annullavano, e la scrittura ne ha tolto uno. Rimesso il margine come
`paddingBottom: 8` sullo slot — che è il container, quindi il margine cade dentro la
fascia cyan, come nel kit — su **40 nodi** (10 concept × 4 bande, con la guardia «un solo
candidato, `paddingBottom` a 0»): `a01 — xs` torna a **2323, il kit al pixel**, e con lei
`a03 a04 a05 a06 b01 b02 b03 b04 b05` a tutte le bande.

## ⚠ Tre pagine restano fuori, con la misura

| | xs | sm | md | lg |
|---|---:|---:|---:|---:|
| `landing` | +24 | −23 | 0 | 0 |
| `premium` | +24 | −23 | 0 | 0 |
| `bacheca-messaggio` | −48 | −56 | −64 | −64 |

Sono **difetti preesistenti che il congelamento nascondeva**, e sono misurati:

- **`landing` a xs**, `.content-wrap` kit contro Figma: **238 → 222** (−16),
  **1150 → 1190** (+40), **2048 → 2032** (−16). Netto +8 sulle fasce che
  `.layout-content-wrap` modella; il resto del +24 sta nelle fasce rese da altri
  componenti (i cinque `concept-b content-bg` da 628, l'hero).
- **`bacheca-messaggio` a xs**: il kit dà la fascia bg-cyan a **2275,16** (`padding
  16/0/32/0`, `margin 28/0/32/0`); Figma ne fa **2227,17** con `padding` di radice **64**
  e contenuto **2163,17**. Cioè il contenuto della pillola è **64 corto** e il padding di
  radice ne ha **16 di troppo**. Curiosamente 2227,17 è *esattamente* il contenuto del
  kit: il modello è sfasato di un livello.

Non corrette qui: sono tre giri di schermata, e ognuna chiede la scomposizione blocco per
blocco contro il kit. **Ripristinare il congelamento avrebbe restituito l'alibi**, che è
ciò che questo progetto non fa — e non era comunque disponibile, perché l'override viveva
su un nodo che non esiste più.

## Cancello

`p0 = 167 650,6424` — **delta 0 esatto**, e va detto perché: `landing +24`,
`premium +24` e `bacheca-messaggio −48` **si annullano**. *Il cancello non è il totale, è
l'insieme delle pagine che non devono muoversi*: 47 righe su 50 sono al baseline e tre no.
`p1 −102 · p2 −64 · p3 −64`, tutte e tre spiegate riga per riga dalle stesse tre pagine.
Zero sbordi, zero stantie, `tsc` pulito.

> **Un controllo positivo prova ciò che contiene, e il mio conteneva la metà giusta.**
> Aveva N>1 consumatori con contenuto autorato — e infatti il contenuto è sopravvissuto,
> che era il rischio dichiarato. Non aveva un consumatore con un **override sul nodo da
> cancellare**, ed è esattamente lì che si è rotto. La regola da aggiungere: *il controllo
> deve contenere un consumatore che sovrascriva proprio il nodo che stai per togliere.*
