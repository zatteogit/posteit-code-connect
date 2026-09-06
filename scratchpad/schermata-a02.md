# Schermata `a02` — chiusa a Σ 0 (23/08)

## Esito

`a02 · Concept A (Elenco, no prezzo)` partiva da **Σ 1530**
(`−116 · −394 · −554 · −466`). Il consumer mostrava «L'offerta» al posto del
carosello «Scegli l'opzione»; la scatola errata aveva però un'altezza simile a
quella attesa, quindi il delta numerico sottostimava la gravità visiva.

| banda | kit | Figma | Δ Figma−kit |
|---|---:|---:|---:|
| xs | 2475 | 2475 | 0 |
| sm | 2125 | 2125 | 0 |
| md | 2451,1875 | 2451,1875 | 0 |
| lg | 2412 | 2412 | 0 |

Il dump globale trova **200/200 frame**, **50 pagine**, zero monche, zero
geometrie stantie e zero sbordamenti; checksum **557.832,3888**.

## Diagnosi misurata

Il kit rende `#content-main` a **1022 · 1006 · 1094 · 1028** px e contiene:

- heading `Scegli l'opzione`;
- quattro include `cards-comparison-01.html`;
- viewport slick con 1/2/3 card visibili secondo banda;
- frecce e puntini (4 a xs, 2 da sm in su).

Figma aveva già il titolo corretto, ma il secondo `content-wrap` conteneva un
`main-pills` con «Convenienza e velocità», «Anche online» e «Restituzione
gratuita e Monitoraggio». Le altezze **962 · 652 · 596 · 618** spiegavano
perché la pagina apparisse solo moderatamente corta pur mancando l'intero
carosello.

## Intervento

È stata riusata la composizione `slick-h-scroll` già validata in
`scheda-default`, con:

- `Card/comparison/default`;
- `.atom/offer-box` precedente e corrente;
- `.atoms/carousel-arrows`;
- `.atoms/carousel-dots` e `.atom/carousel-dot`.

Il catalogo `scheda-default` contiene 11 card per mostrare la famiglia; il
consumer `a02` è stato ricondotto al markup reale: **4 card** e puntinazione
**4/2/2/2**. Non sono stati creati componenti, variabili o varianti nuove.

La main `Card/comparison/default` conserva ora la barratura su entrambe le
righe del prezzo precedente (`4€` e `al mese`), come il `<del>` del kit.

## Hero e spaziatura

Tre bande conservavano il placeholder «Scelta tra diversi formati» e la CTA
«Acquista online»; sm aveva già il contenuto reale. Sono stati ripristinati:

- la voce completa «Scelta tra diversi formati (5, 10, 20, 30, 40, 50 30,
  40, 50 e 100) Lettere di Vettura»;
- `Spedisci online` alle quattro bande;
- il margine 16 px fra lista e CTA a xs/sm (`mb-3 mb-md-0`).

Sul solo lg il carrier della prima voce era `FIXED 32` mentre il testo era già
alto 48: portato a 56 px, cioè 48 di testo + padding verticale 4+4.

Il blocco carosello riusato includeva nel proprio `paddingBottom` il margine
responsive `.content` **16/24/32/32**. In `a02` quel distacco era già
rappresentato dal contenuto successivo: mantenerlo avrebbe prodotto proprio
`+16/+24/+32/+32`. Il contributo è stato rimosso sulla sola istanza di pagina;
la main `layout/content` e gli altri consumatori sono rimasti fermi.

## Cancello visivo

Gli export server-side mostrano struttura, testi, asset, card, prezzi, CTA,
frecce e puntini corrispondenti al kit su tutte le bande. Il renderer locale
ha prodotto un falso negativo a xs/lg sulle istanze slot annidate; l'export
server-side e i `absoluteRenderBounds` confermano invece la presenza delle
card.

I diff a blocchi 8×8 sono **20,13 / 16,42 / 21,74 / 17,85 %**. La quota
residua è dominata da due stati runtime non sincronizzati nei PNG storici:
posizione/indice attivo del carosello e pulsante torna-su iniettato dal kit.
Non risultano sezioni mancanti, ritagli o contenuti statici divergenti.

## Seguito

La richiesta di verificare meccanismi di visibilità analoghi su
landing/iniziative resta una voce separata: `a02` non ha introdotto nuove
booleane. Il carosello usa composizione e cardinalità del consumer; gli stati
dinamici restano responsabilità dei componenti slick condivisi.

---

# Il cancello visivo (28/08)

Slug `a02`, kit `/pages/posteit/scheda-concept-a02-elenco-np.shtml`.
Frame: `12627:27378` xs · `12627:27322` sm · `12627:27266` md · `12598:503` lg.

Σ era **0** dal giro sui numeri; la schermata restava `⬜` perché il **cancello visivo**
non era stato eseguito. Kit **2475 · 2125 · 2451,1875 · 2412**, Figma identica alla cifra.

⚠ **Passo 0 non eseguibile in questa sessione**: `FIGMA_TOKEN` non è in ambiente, quindi i
commenti aperti non si leggono (`tools/gate/commenti.py` li prende dalla REST, e nessuno
strumento MCP li espone). L'ultima proiezione della sessione — 56 radici aperte — non ne
metteva nessuna sui quattro frame concept.

## Il cancello visivo

Blocchi 8×8 (soglia 24) **3,12 / 1,84 / 2,70 / 2,44 %**: la schermata più pulita del ciclo
finora. Dopo le correzioni, **2,65 %** a md.

**200 altezze identiche alla cifra** prima e dopo ognuno dei quattro interventi —
167 922,6424 · 130 124,0096 · 129 016,3335 · 128 527,4197 = **555 590,4052**, `ok: true`,
zero stantie e zero sbordi.

## 1. Il ritaglio che nascondeva una riga

La prima voce di `.list-check` rendeva **una riga sola** dove il kit ne fa due: «… Lettere
di» e poi il vuoto, con «Vettura» che non si vedeva. Due difetti sovrapposti:

| | Figma | kit |
|---|---|---|
| stringa | `…Lettere di\nVettura` — **a capo forzato**, e solo a lg | `<li>` su due righe di sorgente, che l'HTML collassa in uno spazio |
| `Content` (il frame dentro `list/item`) | **`FIXED 24` + `clipsContent`**, con dentro un TEXT da 48 | `li` 56 = 4 + 24 + 24 + 4 |

> **Una scatola che contraddice i propri figli è sempre un ritaglio che aspetta.** Il TEXT
> dichiarava 48 e `absoluteRenderBounds` ne dava **19,7**: l'inchiostro di una riga sola. Il
> `Content` era congelato a 24 con `clipsContent: true`, quindi la seconda riga esisteva
> nell'albero e non arrivava al raster. E siccome l'item era `FIXED 56` — il valore giusto —
> **nessuna misura di altezza poteva vederlo**.

> **Il main era corretto**: `Content` è `HUG` su tutte e 17 le varianti di
> `.building-blocks/list/item`. A divergere era un **override d'istanza** su
> `primaryAxisSizingMode`, che su un auto-layout verticale *è* l'altezza. Rimesso a `HUG`
> (e con lui l'item), la voce esce **56**, il kit al pixel, e la pagina non si muove.

Ripulite anche le quattro istanze `sm` con lo stesso override **inerte** (24 = 24): un
`FIXED` al valore giusto è l'alibi già pagato tre volte in questo file.

## 2. Il breadcrumb: la trim-B è una BANDA CHIUSA, e il morsetto stava sul nodo sbagliato

A md il kit clampa la voce di mezzo — «Conti c…» — e Figma rendeva «Conti corrente»
sovrapposta alla voce successiva. Il modello c'era e sbagliava **dove** mette il morsetto.

Fatti del kit da non ri-derivare (`a02` a 1024, DOM):

| | valore |
|---|---|
| `span[data-trim]` a **md** | `inline-block`, `max-width: 60px`, `overflow: hidden`, `text-overflow: ellipsis` → **60** |
| lo stesso a **lg** | `inline`, `max-width: none` → **93,09** |
| `li` di mezzo | **72,78** = separatore `::before` 12,78 + `<a>` 60; alto **25,19** (la line box dell'inline-block) |
| spazio fra due `li` | **4,5** (whitespace fra inline-block) |

> **`-md-trim-b` sta in una BANDA CHIUSA** — `@media (min-width: 992px) and
> (max-width: 1199px)`, `core.css:14029` → `:14224`: si applica **solo a md**, mai a lg.
> ⚠ Corregge la nota del 27/08, che diceva «md+». È la stessa non-contiguità già
> documentata per `core.css`, e qui decide 16 frame.

> **Il morsetto era sull'ELEMENTO invece che sullo SPAN.** Nel kit il `max-width: 60px` è
> del `<span>`; in Figma stava sulla radice dell'item, quindi l'item usciva **60 in tutto**
> (contro i 72,78 del kit) e `label-clamp` ci sbordava dentro a **94**. Spostato sul
> `label-clamp` della variante `current=false, first=false, trim=clamp` — l'unica che ha
> quel nodo — e tolta la sentinella `maxWidth: 9999` dalle quattro varianti `clamp`. Tutte e
> **17 le istanze md** si sono corrette dalla main: label a 60 dove il testo è lungo,
> naturale dove è corto (46, 39).

> **E la correzione della main ha reso visibile un valore latente sbagliato su 16 frame.**
> A lg le voci portavano `trim=clamp` — che prima non faceva nulla, perché nessuno clampava
> — e col morsetto nuovo hanno cominciato a troncare dove il kit non tronca. Portate a
> `trim=false`: **16 frame lg**, etichette verificate contro md su 34 schermate (**zero
> divergenze**), altezze ferme. *Un valore sbagliato e inerte non è un valore innocuo: è un
> difetto che aspetta la correzione del meccanismo che lo esercita.*

⚠ **`use_figma` andata in timeout aveva applicato tutto** — sesta occorrenza. La rilettura
in call pulita dà **0 residui**: dopo un timeout si rilegge lo stato, non si ri-esegue.

## 3. I quattro `__backup` spenti

`main` conteneva, su tutte e quattro le bande, un'istanza di `layout/content` chiamata
**`__backup content-main · offerta errata · <banda>`**, `visible: false` — la versione
vecchia del blocco, tenuta da parte mentre veniva rifatto come carosello
(`content-main · a02-carousel · <banda>`).

Cancellati, altezze invariate (2475 · 2125 · 2451,1875 · 2412 prima e dopo). Il censimento
che li autorizza: sono **4 nodi su 200 frame**, tutti spenti, tutti su questa schermata, e
il blocco che sostituivano è verificato contro il kit a tutte e quattro le bande.

> **Un backup spento non è materiale neutro: è un censimento che risponde il falso.** Il
> primo censimento dei tre link inline aveva accusato `a02` di portarli mentre nel kit non
> ha nessuno dei tre include — ed era vero, ma i due TEXT stavano **dentro il backup**, con
> `absoluteRenderBounds === null`. *Un predicato che non filtra su ciò che RENDE conta
> materiale morto insieme a quello vivo.*

## 4. Che cosa resta acceso

Nessuna delle regioni in testa è contenuto. Classificate con `scostamento.py`:

| banda | regione | minimo | lettura |
|---|---|---|---|
| lg | intestazione | `dx=−1, dy=0` diff 18,8 | rasterizzazione |
| lg | corpo e liste | `dx=0, dy=0` diff 24÷26 | antialiasing sub-pixel contro scala di grigi |
| md | blocchi di testo | `dy=−1` | rasterizzazione |
| xs · sm | titoli | `dy=+2` | rasterizzazione |

E due controlli che hanno smentito l'occhio: la fotografia dell'hero a md ha il **bordo
sinistro entro 1px** su quattro righe di campionamento (641/615/630/668 contro
641/616/630/669), e «Scegli l'opzione» a sm è identica a meno di 2px di quota.

### Guardie di forma

| | kit | Figma |
|---|---|---|
| blocchi `main > .content` | **3 · 3 · 3 · 3** | `hero/intro` + `content-main` + `content` = **3**, invariante |
| immagini | 12 · 12 · 12 · 12 | **8 · 8 · 8 · 8**, invariante |

Lo scarto assoluto sulle immagini è la asimmetria dichiarata (alcune `<img>` del kit sono
istanze vettoriali in Figma); a valere è l'**invarianza fra bande**, che regge su entrambi
i lati.

## Aperte, con la misura

- ~~⚠ **Il separatore del breadcrumb è ~3–4px più largo del kit, su 34 schermate.**~~
  **CHIUSA il 04/09, e il verso era sbagliato.** Il confronto giusto non è fra il `wrap` (16)
  e il `::before` (12,78) ma fra il `wrap` e la **giunzione**, che comprende i 4,5 di
  whitespace fra due `li` e vale **17,28** — quindi Figma era più **stretto** di 1,28, non più
  largo. La voce si contraddiceva già da sé: «più largo» e «parte a 294 dove il kit la mette a
  297,95» non possono stare insieme. Misura completa e correzione in
  [`famiglia-breadcrumb-separatore.md`](famiglia-breadcrumb-separatore.md).
- ⚠ **`brand` ha SEI voci di lista ritagliate**, xs ×2, sm ×2, md ×2, con la stessa firma di
  a02 (`Content FIXED 24` che ritaglia un TEXT da 48) — ma la causa a monte è **una
  larghezza**: il TEXT è largo 331 a sm dove il kit dà **356,83**, quindi va a capo dove il
  kit non lo manda. Il kit dà `li` **32 a sm su tutte e sei** (e 56 su due a xs, 56 su
  quattro a md, 34 a lg). Il ritaglio nasconde la conseguenza e la pagina torna: `brand` è
  **chiusa** e porta il difetto. Da fare nel suo giro.
- ⚠ **`gamma` ne ha sette, tutte dentro sottoalberi che NON rendono** (`detailed/bg` è
  `visible: false`, e i TEXT dentro sono larghi **1**): materiale morto, non un difetto di
  resa. Il predicato che li separa è `absoluteRenderBounds !== null`.
