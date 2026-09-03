# Voce E — i ritagli dentro le main di libreria (03/09)

La voce A aveva per perimetro i nodi **di pagina**: 966 ritagli tolti, 14 gusci sciolti.
Restava aperta la domanda gemella — *un `clipsContent` su una main propaga a ogni sua
istanza, e nessuna camminata che si fermi agli slot lo vede*.

Censiti tutti i nodi con `clipsContent: true` che stanno dentro un `COMPONENT` o un
`COMPONENT_SET`, sulle 13 page di libreria. Guardie ereditate da voce A, tutte e due
necessarie: **un discendente conta solo se DIPINGE** (`visible !== false` sulla catena,
opacità non nulla, almeno un fill/stroke/effect visibile, o un TEXT con caratteri) e
**nessun tetto di profondità**.

## Il conto

| page | ritagli | con raggio | sbordi | di cui **contenuto** |
|---|---:|---:|---:|---:|
| Section | 484 | 188 | 102 | 5 |
| Data display | 328 | 3 | 12 | 12 |
| Card | 301 | 210 | 64 | 0 |
| Containment | 164 | 25 | 5 | 0 |
| Action | 111 | 86 | 0 | 0 |
| Input | 77 | 57 | 0 | 0 |
| Navigation | 60 | 7 | 2 | 2 |
| Feedback | 36 | 14 | 1 | 1 |
| Overlay | 28 | 10 | 0 | 0 |
| Layout | 23 | 0 | 7 | 0 |
| Extra | 2 | 1 | 0 | 0 |
| Foundations · Asset | 0 | 0 | 0 | 0 |
| **totale** | **1614** | **601** | **193** | **20** |

**Non è una classe di difetti.** Nella stragrande maggioranza il ritaglio *è* il
meccanismo, e ognuna delle tre forme ha la sua ancora nel kit:

- **`.btn { overflow: hidden }`** (`core.css:724`) — 86 `wrap` su Action, con raggio: è
  ciò che ritaglia il ripple dentro la pillola. Zero sbordi, perché l'anello è
  `opacity: 0` a riposo e cresce dentro;
- **angoli tondi + ombra propria** — 210 nodi con raggio su Card. È la decisione
  dell'08/08: *un frame con `clipsContent: false` rende la PROPRIA ombra come se lo
  spread fosse 0*, quindi qui il ritaglio non è un residuo, è la resa;
- **la finestra di crop di un fondo sovradimensionato** — il grosso dei 193 sbordi.
  `bg-pattern-cards-service-01` 1140×434 dentro un wrap da 720; il trendy 1138×1138
  ancorato basso-destra; `bg-pattern-abstract-04`; le onde 3300×100; le bolle di
  Concept B. In CSS è `background-size: auto` + `background-position`, in Figma è un
  rettangolo più grande dentro un genitore che ritaglia: **lo sbordo è il modello**.

Legittimi per contratto anche `.slick-list` (`carousel-services`), `.table-responsive`
(`table-responsive-viewport`, dx=440 = lo scorrimento) e la 22ª lettera della striscia
tab, che è il **residuo già dichiarato** del 26/08 (Figma arrotonda in su la scatola di
ogni TEXT che hugga, e su 22 voci l'arrotondamento accumula ~7px).

## I quattro reperti

### A · `progress-bar-circle`: una copia parcheggiata fuori dalla finestra ✅

La variante `state=100%` aveva **due** TEXT: quello reso, «100%», e uno a **`y = −96`**
con dentro «75%» — un residuo del clone da `state=75%`, invisibile perché il ritaglio
della variante lo tagliava via. E tutti e quattro i TEXT del set si chiamavano
**«Progress bar blu stimato 25%»**, cioè il nome della prima variante copiato ovunque:
sullo stesso nodo convivevano **tre numeri diversi** — 25 nel nome, 75 nel contenuto,
100 nella variante.

Tolto il residuo, rinominati i quattro in `percentuale`. Zero pixel: il nodo non
renderizzava.

> **Un nodo che il ritaglio nasconde non è materiale neutro: è materiale che nessuna
> misura può vedere.** Le altezze non lo vedono (non impagina), le fasce non lo vedono
> (non tocca i bordi), il diff a blocchi non lo vede (non arriva inchiostro). Lo vede
> solo un censimento che confronti la scatola dei figli con la finestra del genitore.

### B · `advantage-detail-spec-boxed`: il prezzo tagliato a metà ✅

Le due varianti `type=stroke` erano `122 × 55` **`FIXED`** con dentro `servizio 5+40` e
`prezzo 45+24`: contenuto **72**, finestra 55, quindi **14px del prezzo tagliati** — al
render ne restavano **4px di glifo**.

Misura kit (`banner`, `.advantage-detail-spec-boxed`, DOM):

| | box | padding | contenuto |
|---|---|---|---|
| xs | **124,67 × 54** | 4/4/4/4 + bordo 1 | **44** = servizio 20 + prezzo 24 |
| lg | **175,28 × 78** | 16/4/16/4 + bordo 1 | **44**, identico |

Cioè il contenuto è 44 a tutte e due le bande e a cambiare è solo il padding verticale —
che in Figma **era già legato** a `component/advantage-detail-spec/boxed/padding-y`
(4·16·16·16) e `-x`, con la ricetta della superficie corretta (`INSIDE`,
`strokesIncludedInLayout: true`, stroke 1). Quindi la nota aperta in memoria — *«il nodo
porta 17/5 con `strokesIncludedInLayout: false`, cioè i 16/4 del kit più il pixel di
bordo sommato a mano»* — **è stale**: quel debito era già stato pagato.

Il difetto vero era **la larghezza**: 122 dà 112 di contenuto (122 − 4 − 4 − 2 di bordo)
dove il kit ne dà **114,67**, e in 112 «Chiamate e SMS» va a capo → `servizio` 40 invece
di 20 → contenuto 64 invece di 44. Portata a **124,67**, il testo torna su una riga e i
figli stanno dentro con 5 e 6px di margine. Zero consumatori vivi (0 da
`getInstancesAsync`, 0 camminando una banda per ognuna delle 50 schermate), quindi la
correzione è gratuita.

> ⚠ **`primaryAxisSizingMode = 'AUTO'` non attecchisce, e non è il morsetto.**
> `minHeight`/`maxHeight` interrogati per nome sono `null`; a vincere è
> **`layoutSizingVertical: 'FILL'`** — la variante riempie la cella della griglia del set.
> Ed è il modello giusto: nel kit il boxed è `flex: 1 1 0` e i tre si pareggiano nella
> riga. L'altezza 55 della main è la cella d'autorazione, non un contratto; ciò che
> conta è che il **contenuto** (54) ci stia dentro, e adesso ci sta.

### C · `outcome breakpoint=xs`: la variante è stretta, il testo no ⚠ aperta

`T:Description` è `390 × 144` a `x = −27` dentro una variante da **336**: il testo
sborda di 27 per lato e il ritaglio lo riporta a 336, quindi **l'inchiostro non esce**
(nessun pixel perso) ma il punto di andata a capo è quello di 390.

Misurato il kit su `form-esito-01` a 414: `#content-outcome` è **largo 414** (`.content`
senza container, padding `32/0/40/0`) e il `<p>` è **`x=12 w=390 h=48`**. Quindi **390 è
il valore giusto** e a essere sbagliata è la variante, che a xs dovrebbe essere fluida.
E l'altezza diverge di molto (kit 48 = due righe, Figma 144 = sei): è contenuto diverso.

**Non corretta qui**: `form-esito-01` ha 4 istanze vive, e il lavoro è del giro di quella
schermata — la larghezza della variante e il contenuto del paragrafo vanno decisi insieme.

### D · `table-caption`: la main era sana, l'istanza congelata ✅

L'istanza dentro lo slot `Caption` di `table` era **800 × 52 `FIXED`** con dentro
`Title 8+24` e `Description 32+24` → 8+24+24+8 = **64**: 12px tagliati, e l'inchiostro
della seconda riga finiva esattamente sul bordo della finestra (discendenti rasati).

La **main non aveva nessun difetto**: `placement=top` è `AUTO`/`HUG` a 64, `clipsContent:
false`, padding 8/0/8/0 — che è l'aritmetica del `<caption>` di Bootstrap. A divergere
era un override di sizing sull'istanza. Riportate a `HUG` le **10 istanze** di Data
display: tutte a 64, `sizV: HUG`.

> **Il difetto era in un'istanza di una main sana, cioè l'opposto di quello che la voce E
> cercava.** Un censimento che parte dalla main non lo trova: lo trova quello che parte
> dalla **finestra di ritaglio** e guarda che cosa ci sta dentro.

## Cancello

Quattro parti identiche alla cifra dopo ognuno dei tre interventi:
`167 650,6424 · 130 525,0096 · 129 174,3335 · 128 995,4197 = 556 345,4052`,
`ok: true`, zero stantie, zero sbordi. Era prevedibile e va detto: due dei tre reperti
sono su main **senza consumatori vivi**, e il terzo è su una page di libreria che il
cancello non misura. *Un censimento può valere per le domande che sa porre anche quando
la risposta è «non fare niente»* — e qui la risposta ha anche chiuso due debiti aperti
(la nota stale sul padding del boxed, il ritaglio come sospetto di sistema).
