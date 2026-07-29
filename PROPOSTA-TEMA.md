# Proposta — separare la collection che ha i modi

Documento di decisione per **UI Library - Poste.it** (`h5vaYJomRGgEPKXR1LsfYu`).
Complementare a [`MEDIAZIONE-FIGMA.md`](MEDIAZIONE-FIGMA.md), di cui corregge la
raccomandazione sul modo `dark`.

## Il criterio, corretto

`MEDIAZIONE-FIGMA.md` proponeva di separare `Theme` **per tipo**: i 41 numeri da una parte,
i 105 colori dall'altra. È un taglio sbagliato.

Il taglio giusto è **per comportamento**: cosa cambia col tema e cosa no. Ne discendono due
cose che il taglio per tipo non dà.

**La prima è pratica.** In Figma la tendina per cambiare modo compare su un nodo solo se il
suo sottoalbero consuma variabili da una collection multi-modo. Se la collection col modo
resta piccola, la tendina appare **solo dove serve** — su un bottone, su una card, su una
sezione — invece che su qualunque cosa abbia un padding.

**La seconda è che il grosso non sono i numeri.** Anche la maggior parte dei 105 colori non
cambia col tema: i colori di feedback, la rampa neutra, i colori delle illustrazioni, i
bordi di tabella. Separare solo i numeri lascerebbe una collection multi-modo da ~105
variabili, di cui una novantina con lo stesso valore nei due modi. Cioè lo stesso problema
di prima, in scala ridotta.

## Quali colori cambiano davvero: ricavato, non deciso

La libreria ha già la risposta scritta dentro, in due posti.

**Nei componenti che oggi fanno il tema a mano.** `Card/trendy/stretch` ha una property
`theme` con valori `light` e `dark`. Confrontando i token legati nelle due varianti:

| Solo in `light` | Solo in `dark` |
|---|---|
| `interaction/default/background/enabled` | `display/surface/default` |
| `interaction/default/border/enabled` | `interaction/default/border/inverted` |
| `text/default` | `interaction/default/label/inverted`, `neutral/0` |

**Nelle coppie di bottoni `on-light` / `on-dark`.** Stessa variante, stesso layer, token
diverso — e lo schema è identico:

| chiaro | scuro |
|---|---|
| `interaction/default/label/enabled` | `interaction/default/label/inverted` |
| `interaction/default/icon/enabled` | `interaction/default/icon/inverted` |
| `interaction/default/border/enabled` | `interaction/default/border/inverted` |
| `interaction/default/background/enabled` | `interaction/default/background/inverted` |

**I nomi dei token codificano già l'asse del contesto.** `/enabled` vuol dire "su chiaro",
`/inverted` "su scuro", `/on-brand` "su fondo brand". Oggi il contesto si sceglie
**prendendo un token diverso**; con un modo si sceglierebbe **cambiando modo**. È la stessa
informazione, spostata da dove costa a dove non costa.

## Il perimetro, con i numeri

Conteggio dei binding di colore su tutte e sei le page di libreria:

| Ruolo | chiaro | n. | scuro | n. | totale |
|---|---|---|---|---|---|
| testo | `text/default` | 1338 | `text/inverted` | 184 | **1522** |
| icona | `interaction/default/icon/enabled` | 590 | `…/icon/inverted` | 500 | **1090** |
| bordo | `interaction/default/border/enabled` | 314 | `…/border/inverted` | 90 | **404** |
| sfondo | `interaction/default/background/enabled` | 267 | `…/background/inverted` | 21 | **288** |
| etichetta | `interaction/default/label/enabled` | 27 | `…/label/inverted` | 43 | **70** |
| superficie | `display/surface/default` | 405 | — | — | **405** |

**Dodici variabili, circa 3.800 binding.** Collassate in una collection a due modi
diventano **sei variabili**.

Il resto di `Theme` — le altre ~93 colori e i 41 numeri — resta in una collection senza
modi, e nessun componente che consuma solo quelle mostra la tendina.

### Una variabile da NON portare nella collection col tema

`semantic/color/neutral/0` ha **1712 binding**, il numero più alto di tutti, e a prima
vista sembra il nero di sfondo del tema scuro. Non lo è: circa 1500 di quei binding stanno
**dentro le illustrazioni** della page Display, insieme ai token `🎨 Illu_*`. È il nero dei
disegni, e in un tema scuro deve restare nero.

Il nero di `Card/trendy` in scuro va quindi legato a `display/surface/default`, lasciando
che sia il modo a renderlo nero — non a `neutral/0`. È esattamente il tipo di errore che il
taglio per tipo non avrebbe intercettato.

## L'allineamento col codice, che qui viene gratis

Nel DLS il tema è un **contesto di sezione**: `.mode-light` / `.mode-dark` stanno sul
contenitore, mai sul bottone (`_base-element.scss` 2684-2760). Un modo di collection
applicato per sottoalbero è la stessa identica forma: si imposta su un nodo e scende ai
figli.

Oggi invece Figma esprime il contesto **duplicando i componenti** — `button/default/on-light`
e `on-dark` producono markup identico. Con il modo, quei quattro bottoni collassano in uno,
e collassano *nello stesso posto* in cui il CSS mette già la scelta.

Vale la pena dire il costo nascosto di come funziona oggi: `on-light` e `on-dark` hanno **id
di property diversi** per le stesse property (`Has Icon#9214:0` contro `Has Icon#143:277`).
Chi scambia un bottone con l'altro perde tutti gli override.

E il caso che dimostra perché serve **per sottoalbero** e non per file: `Card/trendy`
scuro è un'isola scura dentro una pagina chiara. Un modo per file non saprebbe
rappresentarla; un modo per nodo sì — ed è lo stesso motivo per cui nel CSS `.mode-dark` sta
sulla sezione.

## I trade-off, detti per intero

**1. Cambia il metodo di lavoro, non solo i token.** Oggi per fare un'etichetta bianca su
fondo scuro si sceglie il token `label/inverted`. Domani si imposta il modo `dark` sul
contenitore e si usa `label`. È più corretto — e soprattutto rende impossibile
l'incoerenza di un'etichetta `inverted` su fondo chiaro — ma è un'abitudine da cambiare, e
va spiegata.

**2. Circa 3.800 binding da rifare.** Non è un'operazione meccanica: `interaction/*` e
`text/*` non sono in corrispondenza uno-a-uno, e almeno i casi di `Card/trendy` vanno
guardati a mano. Va fatto per gruppi, verificando a schermo.

**3. `on-brand` è asimmetrico.** Esiste come `background/on-brand` e `border/on-brand`, non
per `label` e `icon`, ed è usato appena **6 volte**. Due strade: farne un terzo modo
(`light` / `dark` / `on-brand`), coerente col fatto che nel CSS anche il fondo brand è un
contesto di sezione; oppure lasciarlo fuori, visto quanto è poco usato. **Consiglio: terzo
modo**, perché altrimenti resta una terza convenzione accanto a due modi, cioè il problema
di oggi in piccolo.

**4. `text/*` e `label/*` sono lo stesso ruolo.** `text/default` è usato 1338 volte,
`label/enabled` 27, quasi solo sulla page Action: sono entrambi "il primo piano sulla
superficie corrente". La separazione è un'occasione per unificarli, ma aggiunge churn e si
può rimandare.

**5. Restano due schemi di nome che convivono.** Nella libreria compaiono anche
`color/primary/90` e `color/interactive/background/light`, che non seguono la convenzione
`semantic/color/…`: vengono da un'altra libreria. Da chiarire prima di consolidare, perché
un token di tema che arriva da fuori non lo governa questa collection.

## Percorso proposto, in quattro passi

Nessuno dei passi obbliga al successivo, e ognuno lascia il file in uno stato coerente.

1. **Creare la collection con i modi, vuota di conseguenze.** Sei variabili
   (`text`, `icon`, `border`, `background`, `label`, `surface`) con modi `light` e `dark`.
   I valori `light` si copiano dagli attuali `/enabled` e `/default`; i valori `dark` dagli
   attuali `/inverted`. **Nessun valore va inventato** — è la parte già scritta nella
   libreria.
2. **Migrare un componente pilota**: `Card/trendy/stretch`, che il tema ce l'ha già come
   property. Se dopo la migrazione la property `theme` si può togliere e sostituire con il
   modo sul nodo, il modello è verificato sul caso più difficile.
3. **Migrare la famiglia bottoni**, e a quel punto unificare `on-light`/`on-dark`/`on-white`
   in un solo `button/default` e un solo `button/text`. È il passo che ripaga di più: meno
   quattro componenti, e la fine del problema degli override persi.
4. **Spostare tutto il resto** di `Theme` — gli altri colori e i 41 numeri — nella
   collection senza modi.

**Nota tecnica sul passo 4:** la Plugin API **non sa spostare una variabile fra collection**.
Vanno ricreate e ribindate, quindi è una migrazione da pianificare, non un comando. Conviene
farla per ultima, quando il perimetro della collection col tema è stabile.

## Cosa resta da decidere

1. `on-brand` come terzo modo, o fuori?
2. Unificare `text/*` e `label/*` adesso o dopo?
3. Come si chiama la collection col tema, e come si chiama quella senza. (Suggerimento:
   quella col tema tenga il nome `Theme`, che così diventa vero; l'altra `Semantic`.)
4. I token che vengono da fuori (`color/primary/90`,
   `color/interactive/background/light`): si assorbono o si sostituiscono?
