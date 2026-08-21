# Schermata `profilo` — chiusa a Σ 0 (21/08)

**2653 · 2005 · 1735 · 1726**, il kit alla cifra alle quattro bande. Base di partenza
**544.321,6788** (200 frame, zero stantie, zero sbordi); dopo **544.113,6788**, e la somma
dei mossi coincide col Δ totale **alla cifra**: si sono mosse **8 bande su 200** — le
quattro di `profilo` (la correzione) e quattro di `bacheca-messaggio` (v. §4).

Prima schermata della fascia **post login**: la fascia «con form» è chiusa, e dentro la
fascia decide la distanza dal kit (`classifica.py --form`).

## 1. La scomposizione ha nominato il difetto in due misure

Il delta di pagina (−33 / −97 / −56 / −56) è **tutto in `main`**: testata e piede
combaciano al pixel (footer 265 · 177 · 177 · 177 su entrambi i lati). Dentro `main`,
dei quattro blocchi **tre sono a delta zero** e uno li porta tutti:

| blocco | kit (h + margin) | Figma prima | Δ |
|---|---|---|---|
| `abstract/default-12col` | 123 · 219 · 245 · 257 | 90 · 122 · 189 · 201 | **−33 / −97 / −56 / −56** |
| `content · Nome utente` | 81 · 89 · 97 · 124 | idem | 0 |
| `content · Livello profilo` | 218 · 136 · 120 · 120 | idem | 0 |
| `content-main · Dati e servizi` | 1914 · 1320 · 1032 · 984 | idem | 0 |

Scomponendo ancora — contenuto contro padding — il blocco si è diviso in **due difetti
indipendenti**, e nessuno dei due era quello che il numero di pagina suggeriva:

- **contenuto** 50 contro 83 a xs·sm, esatto a md·lg → **−33 su due bande**;
- **`paddingBottom`** 32 · 40 · 40 contro 96 → **−64 / −56 / −56**.

A sm i due si sommano e fanno il −97 che sembrava un caso a sé.

## 2. Una property che esiste e non pilota niente

Il `-33` è il **breadcrumb**. La famiglia `abstract/default-12col` (set 3155:74312,
asse `breakpoint`) dichiara `has breadcrumb#2918:0` (BOOLEAN, default `true`) e le
istanze di `profilo` la tenevano a `true` a tutte e quattro le bande — ma **nelle
varianti `xs` e `sm` il nodo `breadcrumbs` non esisteva affatto**: non nascosto,
assente dall'albero. `md` e `lg` ce l'hanno, cablato su quella property.

> **È la firma già pagata su `.atom/user` e su `has border`: il pannello mostra il
> valore giusto, chi lo imposta non vede cambiare niente, e nessuna lettura presa da
> sola lo dice.** Si trova solo confrontando le property dichiarate con i
> `componentPropertyReferences` **variante per variante** — cioè con l'incoerenza fra
> fratelli dentro il set, che non ha bisogno del kit.

## 3. Il censimento dei consumatori ha deciso il tier due volte

`abstract/default-12col` ha **10 pagine consumatrici** (40 istanze), quattro delle quali
**chiuse**. Prima di toccare la main ho misurato il kit su tutte e dieci.

**Il breadcrumb.** Nel markup c'è su 8 pagine su 10, con **classi identiche su tutte e
otto** (`breadcrumb breadcrumb-xs-trim-a breadcrumb-sm-trim-a breadcrumb-md-trim-b`).
Ma a xs·sm rende **0 su sei** e **33 su due**:

| | colonna che lo contiene | xs · sm | md · lg |
|---|---|---|---|
| assistenza-recupero-credenziali, hub-indice, hub-scheda, approfondimento, documentale, glossario | `col-sm-7 **hidden-sm hidden-xs**` | **0** | 33 |
| **profilo** | `col-sm-7 col-md-8` | **33** | 33 |
| **bacheca-messaggio** | `col-sm-7` | **33** | 33 |
| appuntamenti-home, posteid | *nessun breadcrumb* | — | — |

> **Il discriminante non è la classe dell'elemento: è l'antenato.** Le otto `ol` sono
> identiche fino all'ultima classe, e a decidere è la colonna che le contiene. Sulle sei
> pagine `hidden-*` **ogni `li` rende 0** — compreso quello senza `data-trim` — che è la
> firma di un antenato `display:none`, non di una regola sul breadcrumb: `getComputedStyle`
> sulla `ol` continua a dichiarare `display: block` e `padding-bottom: 8px`, e solo il
> `getBoundingClientRect` dice 0. Avevo cominciato a leggere le regole `*-trim-*`, che
> toccano gli `span` intermedi e non c'entrano niente.

Quindi la variante senza nodo era **accidentalmente giusta per sei consumatori su otto**,
ed è il motivo per cui il difetto è sopravvissuto. Ordine di esecuzione, scelto perché la
correzione atterrasse mirata:

1. `has breadcrumb = false` sulle **12 istanze xs·sm** delle sei pagine `hidden-*` —
   oggi un no-op (il nodo non c'è), domani ciò che le tiene ferme;
2. **poi** il nodo `breadcrumbs` aggiunto alle varianti `xs` e `sm`, cablato su
   `has breadcrumb`, padding `1/0/8/0` come a md·lg;
3. `itemSpacing` del `Container` **32 → 0** a xs·sm: nel kit l'`h1` prende
   `margin-top: 24` **solo da md**, e a md·lg il gap 24 lo porta già.

Le quattro pagine chiuse non si sono mosse di un pixel — ed era una previsione, non una
speranza: il censimento diceva in anticipo chi chiedeva cosa.

> **Il gap 32 era inerte, e lo dice il censimento delle property, non la struttura.**
> `has button = false` su **tutte e 40** le istanze: con un figlio visibile solo, il gap
> non produce nulla. Portarlo a 0 è quindi a rischio zero oggi; se un consumatore
> accendesse il bottone, nel kit il `.btn-container` porta comunque il proprio margine.

**Il padding.** `padding-bottom: 64` + `margin-bottom: 32` vengono da
`#content-abstract.concept-app.mode-reverse` (`core.css:8690`), **senza media query**; a
xs `.mode-xs-basic` li riporta a `16` e `0` (`core.css:12921`). Delle dieci consumatrici
**`profilo` è l'unica con `mode-reverse`** — e infatti il padding della main
(`24/16 · 40/32 · 40/40 · 40/40`) è giusto per le altre nove, quattro delle quali chiuse
a Σ≈0. Quindi il 96 è andato **come override d'istanza** su sm·md·lg, con la composizione
scritta nel nome del nodo (`pb 96 = padding-bottom 64 + margin-bottom 32 (core.css:8690)`):
un 96 senza spiegazione si rilegge come errore.

## 4. Il contenuto che nessuna altezza vede, e la geometria che si è sciolta

Comparso il nodo, i breadcrumb di xs·sm rendevano il **contenuto di default della main**
(«Home privati / Livello / Foglia») invece di «MyPoste → Il tuo profilo». Altezza
identica — 33 in entrambi i casi, perché niente va a capo — quindi **invisibile a tutte e
tre le misure numeriche del progetto**. Riautorati clonando le due voci da `md`, che
portano con sé le property (`label`, `title`, `first`, `current`).

Procedura, che è quella già scritta e va seguita alla lettera: **il primo `appendChild`
da solo nella sua chiamata** (è quello che materializza lo slot), poi il secondo, poi la
rimozione dei tre ereditati — che prima della materializzazione non si rimuovono e
**non falliscono**.

⚠ **`bacheca-messaggio` è calata di 253 · 197 a xs · sm, e non è una regressione: è la
misura che ricomincia a dire la verità.** Le sue istanze erano **congelate all'altezza
della main** (326 a xs), e toccare la main le ha sciolte. Sotto il congelamento c'era che
il frame `title + subtitlexx` è **`visible: false` a tutte e quattro le bande**: l'hero di
quella pagina non ha titolo. Difetto preesistente, non causato qui — e il congelamento
era esattamente l'alibi che lo teneva invisibile. La pagina è aperta a Σ 5172 e va nel suo
giro; il dato è già pronto lì.

## 5. Guardie di forma

Lato kit, `profilo` le passa: **4 blocchi `main > .content` e 0 immagini** a tutte e
quattro le bande, e `doc` = 2653 · 2005 · 1735 · 1726 — cioè la stessa quantità che il
dump Figma riporta, misurata da due catene indipendenti.
