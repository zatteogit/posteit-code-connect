# I 37 commenti del 21/08 — proiezione, correzioni, triage

Rilievo dell'utente: *«dai anche un occhio ai commenti che ti ho lasciato»*. Trentasette
thread aperti (uno delle 20:00, trentasei fra le 21:37 e le 21:50), su undici pagine.
Risposto a tutti e trentasette; **sette chiusi**, trenta con il bersaglio proiettato.

## Il pin è un offset, e una pagina che cresce lo ri-mira da sola

Il `client_meta` di un commento è `node_id` + `node_offset`: un punto **relativo a un
nodo**, non un ancoraggio all'oggetto. Costruendo `bacheca-messaggio` la colonna MyPoste è
cresciuta di **1883 px**, e tutti i pin sotto di lei hanno cambiato bersaglio senza che
niente lo dicesse — sei commenti su conti e carte puntavano dentro `bacheca-messaggio`.

⚠ E la correzione ha il **segno che sembra sbagliato**: il contenuto è sceso, quindi per
ritrovare il bersaglio il punto va spostato **in giù** di 1883, non in su. La prima volta
l'ho applicata al contrario e le proiezioni erano plausibili — puntavano a nodi veri, sulla
pagina sbagliata. Il controllo che discrimina è ricostruire **dove cominciava ogni gruppo
prima**: `⬜ bacheca-messaggio` a y=9842 alta 844 metteva `conti` a 10886, oggi a 12769.

> **Una proiezione plausibile non è una proiezione giusta.** Il metodo («prendi il nodo più
> piccolo che contiene il punto») dà sempre una risposta, e su una tavola fitta la risposta
> è sempre un nodo credibile. Va datato: *quando* è stato messo il pin, e *che cosa è
> cambiato da allora sopra di lui*.

## I sette chiusi

| commento | bersaglio | causa |
|---|---|---|
| «poca distanza dot» · «distanza dot» | `home` sm e md, `slick-list (pista)` | **4 piste con `counterAxisSizingMode: FIXED`**: scatola 390 dove i figli chiedono 413, cioè i 23 di padding del vendor. Rimesse ad `AUTO` |
| «icona blu» | `conti`/`carte`, tab «Dettagli» | il vettore era legato a **`Illu_Cross/Nero`** (il colore nativo dell'icona remota) invece che a `color/interaction/default/icon/enabled`. **8 istanze** |
| «non devono fillare?» ×3 | `form-01`/`form-02` xs | `.btn-xs-expand` (`core.css:13477`, width 100 % sotto 768): l'istanza era `FILL` a 390 ma il **`wrap` interno era `HUG`**, quindi la pillola restava stretta e a sinistra |
| «??» | `bacheca-messaggio` | era uno scheletro con un `media-wizard` come segnaposto; costruita a Σ 0 |

**Le 200 altezze non si sono mosse di un centesimo** (555.051,7888 prima e dopo le due
correzioni di colore e larghezza): sono difetti che nessun cancello numerico può vedere, ed
è la direttiva del 19/08 in forma di conto.

> **La guardia «salta se è già legato» ha mancato tutte e otto le icone.** Erano legate — a
> una variabile della library remota. La guardia che funziona è «salta se è legato **al
> token giusto**», cioè un confronto di id, non un booleano. È il gemello esatto del
> difetto delle 2.072 ri-legature di agosto, dove a mentire era il default.

> **E una correzione che stavo per fare e non andava fatta.** Nell'albero dei bottoni di
> `form-01` si vedono due `dettaglio/019a-plus-m` — il default della property, già trovato
> tre volte altrove. Qui hanno `Has Icon = false`: li vedevo solo perché la sonda gira con
> `skipInvisibleInstanceChildren = false`. Il kit dà l'icona al **solo terzo bottone**
> (`047a-inventory-m`), ed è esattamente quello che Figma ha acceso. *La stessa firma può
> essere un difetto in un posto e la resa giusta in quello accanto: prima di correggere, si
> guarda se il nodo renderizza.*

## Il triage dei trenta

Raggruppati per schermata, con il nodo proiettato scritto nella risposta al thread.

| schermata | stato | commenti |
|---|---|---|
| `gamma` (Σ 2373, prima della lista) | da fare | larghezze `col-sm-10 col-sm-push-1` |
| `posteid` (Σ 2348) | da fare | «da rivedere tutta», `col-xs-6 py-2` |
| `assistenza-chiamaci` (Σ 1665) | da fare | 3 pin: `list/item > Label` ×2, `h2.content-heading` |
| `hub-indice` (Σ 463) | da fare | larghezza `row row-space row-fix` |
| `menu` | da fare | `#content-menu` drilldown, «dovrebbe essere bianco» |
| `brand` (chiusa) | rilievo visivo | 4 pin: ombra di `pill-showcase`, bullet «•» dei tab verticali, `link/lever`, allineamento bottoni |
| `conti` · `carte` (chiuse) | rilievo visivo | 4 pin: toolbar «Filtra» / «Filtri di ricerca», taglio delle nav-tabs, `h2` «Operazioni veloci» |
| `cerca-*` (chiuse) | rilievo visivo | 5 pin: segnaposto Card Detailed, indicatore lista, margini `px-3 px-sm-0`, `container-slider-search`, paginazione |
| `cerca-risultati-luoghi` · `cerca-mappa` | buco di library | 3 pin sullo **stesso** `SEGNAPOSTO ico-pin` → `SEGNALAZIONE-LIBRARY.md` §13 |
| `home` · `glossario` · `scheda-default` | rilievo visivo | placeholder della searchbar, equalizzazione, 2 pin su `sfondo` (servono i render affiancati) |
| sistema | aperta | 2 pin sull'allineamento del `.btn-container`: nel kit è il `text-align` **ereditato**, non una proprietà del componente (294 a sinistra, 92 centrati, 67 misti su 50 pagine) |

> **Due pin su undici cadono su `sfondo`**, cioè fuori da ogni nodo di contenuto: la
> proiezione lì non può rispondere, e serve il confronto affiancato. Dichiararlo è parte
> della risposta.
