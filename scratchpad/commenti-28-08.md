# I quattro commenti aperti del 27-28/08, letti e lavorati

Passo 0 eseguito col token in ambiente (`tools/gate/commenti.py`, mai su file tracciato).
Stato: **514 commenti · 379 radici (56 aperte) · 135 risposte**. Delle 56 aperte, la
maggioranza è storica (pin su nodi che non risolvono più); quelle **azionabili e recenti**
erano quattro, più una già risposta in giornata (gli stati `pressed`).

> **Il pin non dice di che cosa parla.** `client_meta` dà `node_id` + `node_offset`: due dei
> quattro cadevano su un `Container` di sezione largo 3900×23255. Si proietta il punto e si
> prende il **nodo più piccolo che lo contiene** — e in tutti e quattro i casi il bersaglio
> era a dieci livelli di distanza dall'ancora.

## 1-2. I due «sistemare» (28/08) — materiale sciolto sulla page `Asset`

I pin cadevano sul COMPONENT `payments-mastercard` e nel vuoto fra due nodi a `y ≈ 9800`.
Il censimento li ha uniti in un difetto solo, e il conto lo rende inequivocabile: sulla page
`Asset` ci sono **38 COMPONENT**, di cui **34 dentro la propria scheda** e **4 con
`parent: PAGE`** — esattamente i quattro che l'utente ha indicato. Due (`payments-bp`,
`payments-mastercard`) stavano a **(0,0)**, cioè sovrapposti all'origine del catalogo.

| nodo | prima | dopo |
|---|---|---|
| `payments-bp` · `payments-mastercard` | COMPONENT a (0,0); la loro scheda nel catalogo conteneva un'**anteprima duplicata** (FRAME 352×196 con lo **stesso `imageHash`**) | il main entra nella scheda al posto del doppione; scheda rinominata `… 96×64 (reso 48×32)` |
| `ico-cloud-assistenza-01 181x128` | scheda già formata ma `layoutMode: NONE`, padding 0, sciolta | auto-layout `VERTICAL`, padding 12, gap 12, depositata nella griglia |
| `ico-cloud-risparmia-tempo` | COMPONENT nudo a (2444, 9800) | scheda costruita sul modello di una sorella e depositata |

Consumatori verificati **prima** di spostare: `payments-bp` 1 istanza viva, `payments-mastercard`
0, `ico-cloud-risparmia-tempo` 2 (`media-wizard` su Section). Riparentare un COMPONENT non
tocca le sue istanze.

> **La convenzione del catalogo non si sceglie, si conta.** 34 schede su 38 hanno la stessa
> forma — FRAME `VERTICAL`, padding 12, gap 12, larghezza 376, il COMPONENT **alla misura
> naturale** più una didascalia `<nome>\n<W>×<H> · <formato> del kit (@2x …) — <pagine>` con
> lo stile `S:ac44660b…`. La didascalia della scheda nuova è stata **clonata** da una sorella,
> così porta stile, colore e sizing senza sceglierli.

> **Un'anteprima con lo stesso `imageHash` del main non è un'anteprima: è un doppione.** La
> guardia che ha autorizzato la sostituzione confronta gli hash e si rifiuta se divergono —
> senza, avrei potuto cancellare un'anteprima che mostrava un altro asset.

### E i conteggi dichiarati nelle didascalie erano stale su cinque sezioni su sei

Rigenerati dai nodi: `Card e pill` 25 → **34**, `Illustrazioni` 12 → **48**, `Pattern` 22 →
**15**, `Background` 14 → **12**; l'intestazione da «116 asset unici» a **«152 schede …
più 6 varianti di focus su 2 soggetti»**. La frase dice ora **che cosa** conta — schede, che è
la quantità derivabile — invece di «asset unici», che non lo è.

> **La guardia sul numero ha corretto me.** Il mio primo conteggio delle varianti di focus
> dava **4** contro le 6 che il titolo dichiara: contavo `[titolo, consegne]` per soggetto
> invece dei figli dei due frame `consegne`. Con `if (focus !== 6) throw` la scrittura si è
> fermata. *Una didascalia rigenerata da un conteggio sbagliato è peggio di una stale: sembra
> fresca.*

**Cancello**: 38 COMPONENT, **zero fuori dalla propria scheda**, **zero nodi sciolti** al primo
livello, zero sovrapposizioni nella griglia; e le 200 altezze **identiche alla cifra** sulle
quattro parti — i componenti toccati sono consumati su Containment e Section, non sui frame di
pagina.

## 3. «colore icona» (27/08, `cerca-risultati`) — e la classe si chiude a due casi

Il pin cadeva sul `wrap` di un `button/default Size=xs, Type=primary` nel blocco «risultati
correlati». Il `Vector` dell'icona `019a-plus-m` era legato a **`🎨 Illu_Cross/Nero`** — il
colore che l'icona remota si porta dietro — quindi **nero su fondo `#0047BB`**, con l'etichetta
bianca accanto. Il **main** lega correttamente `interaction/icon-on-fill`: era un legame
d'istanza divergente, la classe già chiusa il 26/08 su `profilo`.

> **Il predicato ovvio è troppo largo, e il primo censimento lo ha dimostrato.** «Nodo legato a
> una variabile REMOTA» accusa centinaia di nodi sani: le icone e le illustrazioni della
> library portano legittimamente i propri colori (`Poste Italiane`, `tgposte`, `Badge-80x80/*`,
> `PosteID abilitato a SPID`). Il predicato che discrimina aggiunge il **contesto**: un
> `VECTOR` legato a un colore di libreria **dentro un'istanza di `button/*` o `link/*`**, dove
> i nostri main legano sempre un token di ruolo locale.

Con quel predicato, sulle 200 bande: **497 vettori dentro bottoni e link, 2 sbagliati** — e
sono `cerca-risultati` a **xs e sm**, mentre md e lg erano già giuste. Riportati a
`interaction/icon-on-fill`.

> ⚠ **Il render legge il colore GREZZO di un paint legato** (trappola del 27/08): il grezzo è
> stato riscritto col valore risolto *prima* di rilegare, altrimenti l'API avrebbe mostrato il
> token giusto e il raster avrebbe continuato a dipingere nero.

## 4. «check posizionamento dots (vale per tutti)» + «autolayout?» (27/08) — misurato, non corretto

Sul nodo pinnato (`scheda-default — xs`) **non c'è niente da correggere**: il contenitore *è*
auto-layout (`HORIZONTAL`, `CENTER`, `FILL`), lo slot `Dots` ha `gap 16` come il
`margin: 0 8px` degli `li`, e la posa combacia col kit — primo puntino a **x 33** contro 33,
contenitore a **y 8043** contro 8043; resta **0,59px** di centratura verticale (il kit centra
un `li` da 9,19 con `margin-top: -4` sul `button`, Figma centra i 13,19).

**Ma «vale per tutti» è letteralmente il dato.** Censite le **50 istanze** di `carousel-dots`
sulle 200 bande, sono posate in **tre modi**:

| forma | n | dove |
|---|---|---|
| `ABSOLUTE` (fuori flusso) | **36** | `banner-campagna`, `scheda-default`, `a02` … |
| `AUTO`, gap 15 sul genitore | **6** | `home xs` ×2, `brand` ×4 |
| `AUTO`, gap 0 | **8** | `home` sm·md·lg, `index · MyPoste` ×4 |

E il kit non lascia margine: `ul.slick-dots` è **`position: absolute`** su `scheda-default` a
xs **e su `home` a tutte e quattro le bande** (misurato). Quindi le **14 in flusso occupano
24px che nel kit non esistono**, e sei di esse ne aggiungono altri 15.

⚠ **Non corretto in questo giro, di proposito.** `home`, `brand` e `index · MyPoste` sono
chiuse a Σ ≈ 0: se 39px di flusso in più non si vedono nel totale, **c'è una compensazione
altrove** — la firma dei due difetti che si annullano. Correggere la posa senza prima trovare
il compensatore sposterebbe tre schermate chiuse. È il prossimo giro, e la misura che lo apre
è già qui.

> **L'incoerenza fra bande della stessa pagina è il rilevatore che non chiede il kit**: su
> `home` i puntini stanno a gap 15 a xs e a gap 0 da sm. Una delle due è sbagliata per
> costruzione, e quale lo dice il kit — tutte e due.
