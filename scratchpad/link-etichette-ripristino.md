# Le etichette di `link/default`, ripristinate dal kit (27/08)

## Che cosa era successo

L'utente ha rifatto la property di testo di `link/default` (`9187:15713`), perché non
riusciva a tenere il testo pilotato dalla property **e** applicare colore e sottolineatura
diversi per stato. Rifare una property **azzera l'override su ogni istanza**: le **129**
istanze vive sulle 200 bande sono tornate tutte al default, `Link`. Insieme, su alcune,
l'icona rendeva **nera**.

> **Il difetto è di carrier, non di contenuto — e la firma è che nessun numero si muove.**
> Il cancello delle 200 altezze è rimasto a **555.594,8827 alla cifra** prima e dopo il
> ripristino di 129 etichette e il riallineamento di 258 vettori. Un'etichetta più lunga
> cambia la larghezza di un link che hugga dentro una cella che non è guidata da lui, e un
> colore non impagina: è la stessa classe già chiusa in blocco per il nero puro dei
> paragrafi e per il marchio del footer.

## La prova controllata: la property NON andava rifatta

Costruito da fuori un set usa-e-getta con due varianti (`enabled` / `hover`), una sola
property TEXT referenziata da entrambe, e colore + `textDecoration` **sul nodo**:

| istanza | testo dopo l'override | decorazione | colore |
|---|---|---|---|
| `State=enabled` | «Consulta le offerte» | `NONE` | nero |
| `State=hover` | «Consulta le offerte» | **`UNDERLINE`** | blu |

Una property di testo sola **convive** con colore e sottolineatura diversi per variante,
purché quello stile stia **sul nodo** e non su un *range*. Materiale cancellato in fondo
alla stessa chiamata.

> **Il muro contro cui si va è il RANGE, non la property.** Era già scritto in due punti:
> *«sovrascrivere una proprietà dopo `setTextStyleIdAsync` butta via l'INTERO stile»* e
> *«`setRangeFills` tiene sulle istanze e viene annullata sulle main dentro un
> COMPONENT_SET»*. Un override di `characters` riscrive la stringa, e le sue lunghezze non
> corrispondono più agli indici dei segmenti; lo stile **del nodo** invece sopravvive.

## Da dove si ripristina: il kit, non la memoria

Nessuna istantanea Figma con `characters` esiste nel repo — i dump di `scratchpad/gate/`
sono kit-side. La fonte è il kit, che è anche la sola che rende la correzione **verificabile**.

**`tools/gate/link_kit.mjs`** (nuovo): tutti i `.btn.btn-xs.btn-default.btn-link` **resi**
di ogni pagina, per banda, con testo, coordinate, lato dell'icona e nome dello sprite.

Due difetti dello strumento, trovati e chiusi prima di usarlo:

- **`a.btn…` davanti al selettore rispondeva ZERO** su `vol-01`, `documentale`, `glossario`
  e `gamma`, che un'istanza ce l'hanno. Il kit usa **anche `<button>`**: `collapsed
  show-more` (14 occorrenze) e `show-details`. È la lezione di `Is Link` del 05/08 —
  entrambi i tag sono di produzione — vista dal lato del censimento.
- **`element.textContent` concatena gli span nascosti e il `<title>` dell'SVG.** Il
  `.btn-link` di un accordion ha `data-obj="collapsed"` e `data-obj="in"`, di cui uno solo
  si vede: usciva «Dettagli spedizione Dettagli spedizione ZA123456789IT Nascondi dettagli
  spedizione Nascondi dettagli spedizione». Si cammina sui nodi di testo e si scarta ciò
  che non rende — *il markup dice quale span esiste, il DOM quale si vede*.

## Il join sono le COORDINATE

I frame Figma sono renderizzati alle stesse larghezze del kit, quindi `x` e `y` relativi al
frame **sono la stessa quantità dalle due parti**: su `profilo` a xs coincidono alla cifra
su tutte e sette le voci. Il join è quello, con tolleranza `|Δy| ≤ 8` e costo
`10·|Δy| + |Δx|`, e ciò che non si abbina viene **riportato**, non forzato.

Esito: **129 istanze su 129**, zero residui `Link`, zero fallimenti.

> **Ciò che non si abbina è un dato, non un errore del join.** Le 15 voci del kit su
> `myposte-index` che restano fuori sono `.btn-link` che Figma modella con altre famiglie
> (le CTA dentro `Card/service`); le due di `bacheca` senza testo sono link di sola icona.
> Un join che li avesse assorbiti avrebbe scritto etichette a caso.

## I tre casi che il join non copriva, e come si sono chiusi

- **`bacheca`** — tre istanze quasi sovrapposte in `x`. Il discriminante non è la posizione
  ma l'**icona**, e il kit le nomina una per una: `083a-mail-m` → «Segna come letto»
  (`hidden-xs hidden-sm`), `036a-delete-m` → «Elimina», `051a-forum-m` → «Dal più recente».
  ⚠ E il «terzo elemento di troppo a xs» non esisteva: la mail **è già invisibile** a xs e
  sm: a contarla era la mia camminata con `skipInvisibleInstanceChildren = false`.
- **`assistenza-home`** — cinque istanze che il kit non ha come `.btn-link`: sono l'`<a>`
  dentro `<h3 class="cards-text-heading">` di `cards-default-icon-0N`, cioè il **titolo**
  della card che fa da link. Il valore lo dice il nome del contenitore, che porta il numero
  dell'include.
- **`profilo`** — quattro voci per banda fuori tolleranza, tutte «Lorem ipsum». Lo scarto
  non è di contenuto: v. sotto.

## Le icone: un legame sovrascritto non compare in `overrides`

La main lega il vettore a `color/interaction/default/icon/enabled` (e a `…/hover` sullo
stato hover). Le istanze che rendevano nero portavano un **legame diverso**:

| dove | legame | |
|---|---|---|
| `bacheca` ×3 per banda | **`🎨 Illu_Cross/Nero`** (remota, dalla library icone) | nero vero |
| `login` ×1 per banda | `#000000` **letterale**, non legato | nero vero |
| `myposte-index` ×2 e ×1 per banda | `color/text/accent`, `interaction/icon` | blu, ruolo sbagliato |

Riallineati **258 vettori su 258**. Si trovano solo confrontando l'**id della variabile**
fra istanza e main: `overrides` non elenca i legami sovrascritti — la stessa lacuna già
pagata su `minWidth`/`maxWidth`.

## Aperte, con la misura

- **`profilo`, uno scarto di −30 che si richiude da solo.** A sm, md e lg le voci centrali
  della griglia card stanno **30px più in alto** che nel kit, e l'ultima riga torna
  allineata: due difetti che si compensano dentro una schermata dichiarata a **Σ 0**. A md
  e lg, per giunta, le due card di una stessa riga non sono allineate fra loro (1439 e 1469
  a md) dove il kit le dà entrambe a 1469. *L'incoerenza fra fratelli non chiede il kit.*
- **`assistenza-home`: `link/default` per un titolo di card.** L'ancora del set è
  `a.btn.btn-xs.btn-default.btn-link`; quei cinque nodi modellano un `<a>` dentro un `<h3>`.
  O l'ancora è più larga di quanto dichiara, o la famiglia è sbagliata: da decidere
  leggendo la cascata, non il nome.
- **La descrizione del set dice `a.btn…`** e il kit usa anche `<button>`: la riga va
  corretta, altrimenti chi la verifica cerca dalla parte sbagliata (è il difetto che ha
  fatto rispondere ZERO al primo censimento).
