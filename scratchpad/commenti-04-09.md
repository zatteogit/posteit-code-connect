# I tre commenti del 03/09, lavorati (04/09)

Tre rilievi dell'utente sui nodi di libreria. **Cancello identico riga per riga al baseline
dopo ognuno dei tre** — 167 650,6424 · 130 525,0096 · 129 174,3335 · 128 995,4197 =
**556 345,4052**, zero stantie, zero sbordi, 200 frame. Nessuno dei tre muoveva un pixel delle
pagine di esempio: è la classe che le tre misure del ciclo non vedono.

⚠ La **risoluzione** dei thread non passa dalla REST (`POST/PUT/PATCH` su
`/comments/:id/resolve` rispondono tutti e tre 404, `resolved_at` è in sola lettura): la
spunta la mette una persona nell'interfaccia. Per questo **la risposta è il verbale**.

---

## 1. «sborda» — `carousel-services` (1912769712)

Il vassoio del campione (18478:9730) rendeva **831×687 in una scatola 831×674**: 13px di
inchiostro sopra il bordo.

**Causa**: le frecce del carosello sono `ABSOLUTE` a `y = −45` su ogni variante — nel kit
stanno sopra la pista (`core.css:14459`, `top: -43px`, `-53` da 1200) — e **la scatola di un
COMPONENT_SET è l'unione delle SCATOLE delle varianti, non dei loro render bounds**: ciò che
una variante dipinge fuori dalla propria scatola non entra nel conto.

**Il predicato che decide non è il kit, è la convenzione della page**: delle 8 vassoi di
`Caroselli` tutti hanno `pad 16/16/16/16` e **7 su 8** hanno sbordo zero. L'eccezione è il
difetto.

**Fatto**: `set.paddingTop` 16 → **45** (16 di vassoio + 29 di inchiostro), con la ragione
nella descrizione del set. Dopo: set 799×671 == render bounds, vassoio 831×703 == render
bounds.

---

## 2. «riordinare» — `hero-intro` (1912766509)

Il set era `layoutMode: NONE` con le 18 varianti posate a coordinate:

| difetto | misura |
|---|---|
| una riga fuori linea | `lg, b-promo, 6+6` a `y 4389` contro le compagne a 4405 |
| una colonna fuori linea | `lg, a, 5+6` a `x 2811` invece di 2795 |
| ritmo di riga irregolare | gutter variabile fra le righe |

**Fatto**: griglia regolare — righe = `concept` nell'ordine `a · a-promo · b · b-promo`,
colonne = `breakpoint` (`x` 180 · 715 · 1643 · 2795, gutter 160). Dove `lg` porta due ricette
di `columns`, quella che **coincide con la ricetta di `md`** resta in linea e l'altra sta
direttamente sotto la cella `lg` a **80** invece dei 160 di riga.

> La scelta degli 80 non è estetica: a 160 la seconda ricetta si legge come un **quinto
> breakpoint**, che è esattamente l'informazione sbagliata. A 80 si legge come una seconda
> ricetta della stessa cella.

Set da **4175×7046 a 4175×4782**.

### La catena che teneva l'altezza vecchia

Quattro antenati erano `FIXED` in verticale e dichiaravano ancora l'altezza di prima:

| nodo | prima | dopo |
|---|---:|---:|
| `sample tray` 18465:14304 | 7134 | **4814** |
| `body` 12437:85 | 7391 | **4862** |
| `Frame 2` 18462:117182 | 8004 | **4862** |
| `block — COMPONENT · hero-intro` 12437:78 | 8841 | **4918** |

L'aritmetica torna alla cifra: `4782 + 32` di vassoio `+ 48` di body `+ 56` di cartiglio.

> **L'incoerenza fra fratelli dice quali sciogliere, e non chiede il kit**: dei cinque blocchi
> fratelli della sezione, **quattro su cinque sono `HUG/HUG`** e l'unico `FIXED` verticale era
> il nostro.

### Il gate d'igiene, di conseguenza

La sezione `Abstract` aveva **−87 di margine destro** — la `row` `HUG` a 13363 dentro 13236 di
contenuto — contro i `[70,40,40,40]` delle altre otto. Sbordo **preesistente**: la larghezza
del set non è cambiata (4175 prima e dopo).

Allargata dello sbordo esatto (13316 → **13443**), poi la fila ricollocata spostando di **127**
tutto ciò che stava a destra. Dopo: margini `[70,40,40,40]` su **nove sezioni su nove**, gutter
**76 su tutti e otto**, zero sovrapposizioni, zero materiale sciolto.

> ⚠ **Allargare una sezione sposta la fila.** Corretti i margini, `Abstract` toccava la vicina
> a −51: il gate va rifatto **dopo** ogni scrittura che cambia una dimensione, non a fine giro.

---

## 3. «sfondo pagine?» — `Extra` (1912790276) · e il gemello (1911403499)

**La sequenza dei timestamp era la misura, e non l'avevo letta:**

| ora | |
|---|---|
| 07:37 | «mancano sfondi "di pagina"» |
| 18:25 | la mia risposta: i 213 **vassoi del campione** |
| 20:56 | **«continuo a non vederli»** |
| 21:08 | «sfondo pagine?», su un'altra page |

Avevo letto «di pagina» come «del **campione**». L'utente parlava delle **sezioni**.

**Misurato**: delle **69 sezioni** delle 13 page di libreria, **42 non avevano nessun fondo**,
su canvas `#F5F5F5` — cioè nessun perimetro visibile. Campionato il raster della sezione su cui
cadeva il pin (`Cookie banner`, `Extra`): **(245,245,245)**, il canvas attraverso.

Le 27 che il fondo ce l'avevano: Foundations 10, Card 13, Action 3, Asset 1 — e lo portavano
come **letterale**, senza legame.

> **La maggioranza numerica avrebbe dato la risposta opposta.** «Senza fondo» era 42 contro 27:
> il predicato «l'eccezione è il difetto» avrebbe ordinato di **togliere** il bianco alle 27. A
> decidere è la **funzione** — una sezione senza fondo su canvas grigio non ha un perimetro — e
> la generazione di riferimento, che è **Foundations**: le sue dieci sezioni erano le uniche col
> fondo già **legato**.

**Fatto**: il token esisteva già — `section/color/surface/default` = `#FFFFFF`, in
`.Documentation` (quindi non pubblicato). **42 aggiunti · 17 letterali legati · 10 già
legati = 69 su 69.** Dopo, la sezione del pin rende **(255,255,255)**.

### I canvas

Convenzione `#F5F5F5`, 9 page su 12. Allineate le tre anomale:

| page | prima | |
|---|---|---|
| Foundations | `#CCCCCC` | → `#F5F5F5` |
| Action | `#EFEFEF` | → `#F5F5F5` |
| Layout | `#FFFFFF` | → `#F5F5F5` |
| un separatore `---` | `#CCCCCC` | → `#F5F5F5` |

⚠ Su `Layout` non era coerenza: col canvas bianco le sezioni appena diventate bianche sarebbero
**sparite**.

**Restano fuori, dichiarate**: `Cover` `#FFFFFF` (copertina), `Pagine di esempio` `#171717` (le
pagine sono chiare, il fondo scuro le stacca), `.backup` `#CCCCCC` (che la segnala come
materiale morto).

Verifica finale: **69 sezioni, 69 legate al token, zero anomale**; canvas `#F5F5F5` × 16,
`#FFFFFF` × 1, `#171717` × 1, `#CCCCCC` × 1.

---

## Trappole del giro

> ⚠ **Il campo del file di risposta si chiama `testo`, non `text`.** Con la chiave sbagliata
> `commenti.py` supera tutte le guardie (il commento esiste, è una radice, non è doppio) e muore
> sul `KeyError` — **senza aver pubblicato niente**. È il verso giusto in cui fallire, ma la
> guardia sul campo manca.

> ⚠ **`get_screenshot` di un FRAME senza fill restituisce il fondo della PAGE.** È ciò che ha
> reso misurabile l'assenza: campionando gli angoli del render si legge `(245,245,245)` invece
> del bianco, cioè il canvas attraverso. Un frame trasparente non si distingue dal suo canvas
> nemmeno nel raster — che è precisamente il difetto.
