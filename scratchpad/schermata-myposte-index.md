# Schermata `myposte-index` — il giro (21/08)

Fascia **post login**, seconda schermata dopo `profilo`. Base di partenza **544.113,6788**
(200 frame, zero stantie, zero sbordi), Σ 5002 con delta −1147 / −921 / −1447 / −1487.

## 1. La scomposizione: un blocco spiega l'86 %

Dieci blocchi per banda, e l'aritmetica torna alla cifra (Σ dei delta di blocco = delta di
pagina su tutte e quattro le bande). Il quadro:

| blocco | xs | sm | md | lg |
|---|---|---|---|---|
| abstract | −16 | −24 | −30 | −8 |
| Operazioni veloci | −24 | −16 | −16 | −16 |
| Le tue attività | −45 | −35 | −19 | −43 |
| In evidenza | −13 | **+170** | −45 | −23 |
| Il tuo patrimonio | **0** | **0** | **0** | **0** |
| **Il mondo Poste** | **−1780** | **−1558** | **−1248** | **−1248** |
| Per i dipendenti | −56 | +60 | −40 | −40 |
| Potrebbe interessarti | **+823** | +456 | +53 | −7 |
| Aiutaci a migliorare | **0** | **0** | **0** | **0** |
| Profilo finanziario | +60 | +140 | +20 | +20 |

**«Il mondo Poste» da solo vale l'86 % del delta a lg**, e la causa era dichiarata: una nota
nel blocco diceva «⚠ 10 × `.dashboard-item > .panel.panel-cards.panel-cards-service...`:
nessuna famiglia Figma corrispondente. Non disegnati — la lacuna resta visibile invece di
essere coperta da una card plausibile ma sbagliata».

> **Una lacuna dichiarata è il contrario di un difetto nascosto.** Il blocco rendeva 110
> contro i 1358 del kit, e nessuno avrebbe potuto scambiarlo per un errore di valore: la
> nota diceva *cosa* mancava e *perché* non era stato coperto. È la regola del segnaposto
> applicata a un componente intero.

## 2. Costruita la famiglia `Card/service`

Misura sul DOM di tutte e dieci le card × quattro larghezze
(`scratchpad/kit-cards-service.json`, sonda `sonda-cards-service.mjs`). Fatti da non
ri-derivare:

- **`.panel-cards-service`** (`myp.css:19-58`, banda xs `:96-107`) compare **su una pagina
  sola** del kit, dieci volte;
- raggio **12** — fuori dalla scala del file (0·4·8·16·24·32);
- `panel-wrap` padding **16**, `min-height: 168` da sm (`auto` a xs);
- `panel-heading`: `h3.cards-text-heading` **20/30 peso 600** (16 a xs) + icona tonda
  **48** (32 a xs) col glifo a **28,8**;
- icona tonda: `#FFF47E` sulle gialle, `#F2F8FF` sulle bianche, **trasparente a xs**;
- `panel-footer`: padding 0, fondo trasparente, `.btn-link` alto 24 + il `margin-top: 8`
  che il `.btn` porta sempre → **32**;
- superficie: bordo **`#E2E2E6` senza ombra a xs**, **`#F3F3F3` con ombra `2 2 r8 s8` al
  5 % da sm** — cioè **esattamente la ricetta della superficie** già in uso nel file
  (`semantic/elevation/responsive/border-color` + stile `elevation/responsive`);
- box del corpo: `.box-rack.box-summary` **88** alto, padding 16, raggio **16**, `#FFF47E`,
  con `margin: 4px 0 8px`.

**Un asse solo, il tono** (`accent` | `default`): tutto il resto risponde al breakpoint
**per modo** — icona, min-height, corpo del titolo, spaziatura del corpo sono variabili di
`Responsive`. Nove token nuovi e uno stile (`component/card/service/*`).

> **L'unica cosa che avrebbe chiesto un asse è un ALLINEAMENTO, e non è legabile.** Il kit
> allinea il titolo in alto a xs (`align-items-top`) e al centro da sm. Ma a xs l'icona (32)
> domina la line box del titolo (30), quindi **l'altezza non cambia**: il costo è 1px di
> posizione del testo su una banda. Dichiarato nella descrizione invece di raddoppiare le
> varianti.

> **Il `min-height: 168` del CSS e i 294 resi sono due cose diverse, e solo la prima è del
> componente.** Le dieci card rendono 294 da sm perché `doEqualize` scrive il massimo del
> gruppo `.equalize-height` — e quel gruppo **attraversa più blocchi della pagina**, quindi
> 294 non è l'altezza naturale di nessuna delle dieci. Il componente porta 168 (per modo, 0
> a xs); il 294 sta sulle **istanze**, che è letteralmente dove il kit lo scrive.

> **`itemSpacing: 24` con celle a frazione dà le card del kit alla cifra.** `(1140−48)/3 =
> 364` a lg, `(940−48)/3 = 297,33` a md, `(720−24)/2 = 348` a sm, `390` a xs: sono i quattro
> numeri misurati. Il gutter Bootstrap si esprime come gap quando i bordi esterni non ce
> l'hanno, e qui non ce l'hanno.

> **`counterAxisSpacing` riproduce `.row-fix` senza numeri negativi.** Il kit dà alla card
> `margin-bottom` 16/24 e alla riga un `margin-bottom` **negativo identico**, che cancella
> il margine dell'ultima riga di celle. In un `WRAP` il gap fra le linee non compare dopo
> l'ultima: stesso risultato, nessun numero inventato. Riga a **1252** contro i 1276 del kit,
> che è esattamente il contributo effettivo (1276 − 24).

## 3. Il colore dei glifi — segnalazione dell'utente, confermata dal campionamento

Tutti e dieci i glifi rendevano **verde `#006D36`**. La causa è la trappola già scritta —
*uno swap si porta dietro gli override del nodo che sostituisce* — ma in una forma peggiore:
il glifo era stato **clonato da un'istanza esistente** (`dettaglio/010a-check-m`, una spunta
di successo, verde per il suo contesto) ed era finito **nella main**. Da lì lo swap lo ha
propagato a tutte e dieci.

> **Clonare un'icona per averne una remota semina il colore del contesto di partenza.** La
> geometria era giusta, la main era remota, la property funzionava, e ogni censimento sui
> legami passava: `overrides` sul glifo elencava `fillStyleId+fills`, e nient'altro lo
> diceva. Chiuso con `resetOverrides()` sulla foglia — main e dieci istanze — che riporta il
> **fill nativo della library**.

⚠ **Residuo dichiarato**: il nativo della library è **`#1A1A1A`**, il kit rende **`#000000`**
(l'SVG del kit non dichiara `fill`, quindi prende il nero di default; il `currentColor`
sarebbe `#1A1C1E`). Sono 26 livelli su un glifo di 28,8px. **Non si sovrascrive**: la
direttiva dice che le icone arrivano dalla library come istanze di main remoti, e forzare il
colore su ogni istanza è esattamente ciò che quella regola vieta.

## 4. Il blocco chiuso sulle quattro bande: 1928 · 1654 · 1352 · 1358

Il contributo del kit alla cifra a tutte e quattro le bande (blocco + margin-bottom).
Tre difetti indipendenti oltre alla riga di card, e ognuno ha una regola dentro.

> **Un `layoutSizingHorizontal` scritto su un nodo INVISIBILE è un no-op silenzioso.** Il
> secondo campo del `box-rack` e il wrapper `cards-content` sono governati da un booleano e
> nascono spenti: `c.layoutSizingHorizontal = 'FILL'` non solleva, non cambia niente, e la
> rilettura nella stessa chiamata riporta `FIXED`. Si accende il nodo, si scrive, lo si
> rispegne. *Figma non impagina ciò che non renderizza — vale per le scritture di layout come
> per le letture di geometria.*

> **E il corollario costoso: accendere e rispegnere lascia la scatola alla misura ACCESA.**
> Dopo quel giro le due main erano 214 con il corpo spento (dovevano essere 114), e le dieci
> istanze con loro. Nessuna delle tre leve solite (round-trip del sizing, `visible` off/on,
> giro della property) la scioglie **sull'istanza**: si scioglie **sulla main**, col
> `resize()` a un valore diverso seguito dal ritorno ad `AUTO`, e da lì scende a tutte.

> **L'equalizzazione delle etichette del kit è `FILL` verticale, e qui serve solo dove ci
> sono due campi.** `equalizeCycle('.equalize-wrap', '.obj-wrap')` con `equalize-forced`
> pareggia le due `label-like` di «Servizi al cittadino» — «Spid» e «PEC (Posta elettronica
> certificata)» — e quindi allinea in basso i due valori. In Figma: campo corto a `FILL`
> verticale, etichetta a `FILL` verticale, campo alto lasciato `HUG` perché è lui a dettare
> la misura. Risultato **238 a xs e box 136 da sm**, il kit al pixel, e i due valori alla
> stessa `y`. *Sulla main resterebbero HUG entrambe: la riga collasserebbe se ogni figlio
> fosse `FILL` — l'equalizzazione va sull'istanza che ha due campi, non sulla famiglia.*

> **«Ha due campi» non si deduce dall'altezza del box.** «Risparmio postale» ha due campi
> (`Libretti`, `Buoni`) e il box misura 88 come le card a un campo, perché le etichette
> stanno su una riga sola. Contare i `.form-group` è l'unica lettura che discrimina.

**Il `.btn-container` mancava del tutto.** La CTA «Mostra dettagli» stava nuda dentro la
`col-4`, alta 24 dove il kit dà **40** — `.btn-container` con il `margin: 8` sopra e sotto del
`.btn`. Messa l'istanza di `button-group/default` (`responsive=true, layout=inline`), col link
dentro lo SLOT, allineamento a destra **sullo slot** (nel gruppo è inerte) e `paddingBottom` 8
scollegato da `component/button/group/margin` — quel token è il margine del *contenitore*, che
qui esce e collassa col `row-space`, mentre gli 8 da modellare sono quelli del `.btn`.

> **Il `margin-bottom` di un titolo appartiene alla colonna che galleggia, non alla riga.**
> Gli 8 dell'`h2` erano `paddingBottom` della riga d'intestazione: a xs, dove le colonne si
> impilano, il totale tornava lo stesso; da sm, dove galleggiano, la riga vale
> `max(col-8, col-4)` e il kit dà **44** contro i 48 di Figma. Spostati sulla `col-8`: −4 a
> sm e md, zero a xs e lg. *Un padding messo un livello troppo su è invisibile esattamente
> nella banda in cui le colonne non convivono.*

## 5. Il carosello «Potrebbe interessarti»: 608 · 624 · 640 · 646

Il kit ne fa un `slick-h-scroll-items` con **quattro** slide `Card/picture` che ritaglia alla
finestra; Figma ne faceva una griglia di **tre** card che a xs impilava. Ricostruito con la
ricetta che il file usa già sul carosello Notizie di `home` — `row row-space` verticale con
**gap 15** (che è il `padding-bottom` della `.slick-list`), dentro una **pista orizzontale che
ritaglia**, e sotto i `slick-dots`. Contributi del kit alla cifra alle quattro bande.

> **Prima di inventare un modello per un carosello, cerca il carosello che il file ha già
> modellato.** La ricetta di `home` porta con sé il numero che non avrei indovinato: i 15px fra
> pista e puntini non sono una spaziatura di design, sono il `padding-bottom: 15px` della
> `.slick-list` del vendor.

**E il difetto grosso non era della pagina: era della main `Card/picture`.** Lo slot `Bottoni`
del suo `button-group` mostrava **i due bottoni di default ereditati** e il primo a
`Size=default` (52) dove il kit dà un solo `.btn.btn-xs` (36). Censimento prima di scrivere:
**88 istanze di pagina su 88 lo sovrascrivevano già** (`1 bottone, size=xs`), 125 istanze di
board no, e sui frame di pagina l'unica consumatrice non allineata era `myposte-index`.

> **Quando ogni consumatore corretto sovrascrive la stessa cosa, l'override non è una scelta
> editoriale: è la firma di una main sbagliata.** Il censimento che decide non conta le istanze,
> conta **quante di esse dicono la stessa cosa contro il main** — 88 su 88.

> **E il `paddingBottom` andava LEGATO, non azzerato.** L'avevo messo a `0` letterale perché a lg
> il kit dà 52: `landing` e `premium` a xs sono scese di **80 ciascuna**, cioè 10 card × 8, e
> due schermate chiuse sono uscite dal loro numero. Il valore giusto è
> `component/button/group/margin` — 8 a xs, 0 da sm, cioè il `margin-bottom` del `.btn-container`
> (`core.css:12744`). Legandolo, sono tornate esatte.

> ⚠ **Correzione a me stesso, nello stesso giro.** Avevo scritto qui che il legame le aveva
> portate «a delta 0 dove prima stavano a +8»: **falso**. Il +8 veniva dal diario di `landing`
> (11536,98), che è un numero vecchio; la **base** diceva 11528,98, cioè già esatto. Il legame
> non ha migliorato niente — ha *rimesso a posto* quello che il letterale aveva rotto. *Un
> confronto va fatto contro la base rigenerata, mai contro il numero che si ricorda.*

## 6. «Il tuo patrimonio»: l'albero del kit, e quattro margini che nessuno portava

Delta **−56 / −56 / −64 / −64**, cioè quasi costante: la firma di una causa sola. Erano
**quattro margini adiacenti** che in Figma non aveva nessuno — il `margin-bottom: 8` dell'`h2`,
il `margin-top` della `.row-space` (16 · 16 · 24 · 24) e i due 16 del `my-3` sul `.box-rack`.
Ricostruito l'albero del kit — `Contenuto` con `itemSpacing 8`, un `row row-space` col
`paddingTop` legato a `component/main/row-space/margin-top`, e dentro un `col-sm-12` che porta
il `my-3` legato a `utility/spacing/3` — il blocco esce **221,64 · 173,64 · 189,64 · 195,64**,
il contributo del kit alla cifra.

> **Un margine per frame, e ogni frame porta il suo token.** La tentazione era un solo
> `paddingTop` da 32 (16 + 16) o 40 (24 + 16): un numero composto che nessun token può portare
> e che chi lo rilegge non sa scomporre. Due frame — uno per la `.row-space`, uno per la
> colonna col `my-3` — sono esattamente l'albero del kit, e ognuno tiene un legame vero.

> ⚠ **E il dump ha letto la scatola vecchia proprio su questo blocco.** Subito dopo le
> scritture, `absoluteBoundingBox` sul frame di pagina dava `myposte-index — lg` a **4202,28**
> con dentro un blocco da 261,28 che dichiarava 229,28 e conteneva 163,64. Non si scioglie
> leggendo il frame: si scioglie **scendendo**, cioè leggendo i discendenti (o col round-trip
> del `primaryAxisSizingMode` su tutta la catena). *`absoluteBoundingBox` forza il ricalcolo
> del nodo che interroghi, non di un discendente la cui scatola è stantia: il padre allora
> somma un numero vecchio senza fallire.* Il dump della base ora scende di qualche livello in
> ogni frame prima di leggerlo, e il totale è la guardia che lo verifica.

## 7. «Aiutaci a migliorare»: il `media-wizard` che non sta nel markup, seconda volta

Delta −40 / −58 / −58 / −58, chiuso a **384 · 272 · 280 · 280**, il contributo del kit alla
cifra. Dentro la pillola c'era un'istanza di **`media-wizard`**, che nel markup di questa pagina
**non compare** — è lo stesso difetto già chiuso su `cerca-spedizioni`, e la prova che decide non
è il confronto visivo ma il fatto che la classe non c'è. Al suo posto l'albero del kit:
`.row` con l'`h2` (36 + mb 8) e `.row.mt-4` (margin-top 24) con `col-sm-3` immagine e `col-sm-9`
testo (`box-editable-area` 70 = h3 30 + 8 + p 24 + 8, poi `.btn-container.mt-2` da 52).

> **La cascata degli asset si RILEGGE prima di dichiarare un buco.** Il diario di
> `cerca-spedizioni` diceva che `ico-cloud-online` non è in library e va lasciato a segnaposto;
> nel frattempo qualcuno l'ha **aggiunto alla page `Asset`** (200×120, con la didascalia «PNG del
> kit @2x 400×240»), insieme a `-consulente`, `-ufficio-postale` e `-scrivi`. La regola prevede
> esattamente questo secondo gradino, e qui bastava usarlo. *Una voce di segnalazione invecchia
> come una voce di backlog: si ri-verifica prima di eseguirla.* (Da aggiornare in
> `SEGNALAZIONE-LIBRARY.md` §7-bis.)

> **`img-responsive` non è una scatola, è un tetto.** L'immagine è 200×120 naturali con
> `max-width: 100%`: a sm e md la colonna è più stretta (149,47 e 164,31) e l'immagine **scala**
> — 89,69 e 98,59 di altezza, che è ciò che rende la colonna sinistra più bassa di quella di
> destra. Sono numeri del kit, non stime: ogni banda è un frame a sé e li porta espliciti.

> ⚠ **`setProperties` che cambia una VARIANTE va da solo nella chiamata, e va RILETTO.** Scritti
> `Size` e `Type` insieme, `Type` attecchisce e `Size` torna al default — senza errore. È la
> forma speculare della trappola già scritta («cambiare una variante azzera le property di
> testo»), e qui è costata due giri: il gruppo restava 68 invece di 52 su una banda su quattro,
> cioè il difetto che passa inosservato perché *quasi* tutto è giusto.

## 8. Stato

| banda | kit | Figma | delta |
|---|---|---|---|
| xs | 5411,64 | 5317,64 | **−94** |
| sm | 4598,64 | 4893,64 | **+295** |
| md | 4280,64 | 4150,64 | **−130** |
| lg | 4304,64 | 4194,64 | **−110** |

Σ **5002 → 629**, e le **30 schermate chiuse sono tutte ferme al loro numero**. **Quattro** blocchi su dieci sono a delta 0; la scomposizione torna alla cifra col
delta di pagina a tutte e quattro le bande. I residui per blocco:

| blocco | xs | sm | md | lg |
|---|---|---|---|---|
| abstract | −16 | −24 | −30 | −8 |
| Operazioni veloci | −24 | −16 | −16 | −16 |
| Le tue attività | −45 | −35 | −19 | −43 |
| In evidenza | −13 | **+170** | −45 | −23 |
| Il tuo patrimonio | **0** | **0** | **0** | **0** |
| Il mondo Poste | **0** | **0** | **0** | **0** |
| Per i dipendenti | −56 | +60 | −40 | −40 |
| Potrebbe interessarti | **0** | **0** | **0** | **0** |
| Aiutaci a migliorare | **0** | **0** | **0** | **0** |
| Profilo finanziario | +60 | +140 | +20 | +20 |

## 9. Il corpo del box a SLOT — e la regola che avevo scritto era sbagliata per una terza ragione

Ripreso su richiesta dell'utente. Il primo giro aveva abbandonato lo slot con questa nota:
«uno SLOT non hugga il proprio contenuto, `layoutSizingVertical = 'HUG'` viene rifiutato».
L'ipotesi nuova era che fosse il no-op sui nodi invisibili scoperto oggi. **Erano sbagliate
tutte e due.**

> **L'esperimento controllato ha smentito me due volte.** Con lo slot VISIBILE l'errore c'è
> lo stesso, ed è esplicito: *«HUG can only be set on auto-layout frames or text children of
> auto-layout frames»*. Ma nel file esistono slot che leggono `sizV: HUG` — quello di
> `button-group`. La causa vera stava già scritta in `CLAUDE.md` due righe più in là:
> **`createSlot()` restituisce un nodo senza auto-layout**. Dato il `layoutMode`, lo slot
> hugga e il componente lo segue (200 → 57,64 → 95,64 con due figli e gap 8). *Il messaggio
> d'errore diceva la verità e io ci avevo letto una proprietà degli SLOT che non esiste.*

Convertito: il `box-rack` resta il nodo che **dipinge** (fill, raggio 16, padding 16) e i campi
diventano lo SLOT **`Campi`** col gap 8 di `.row.gx-2`. Via cinque property — `has second
field`, `label 1`, `valore 1`, `label 2`, `valore 2`: **da 9 a 6**. `has summary` resta, perché
è una presenza, non contenuto.

> **Il doppio carrier non è un errore di stile: Figma lo VIETA.** Volevo togliere a mano i
> `componentPropertyReferences` dai testi finiti nello slot e la scrittura si è rifiutata —
> *«Cannot set component property references on slot sublayer»*. È la regola «una property è la
> garanzia, il nome è la rete» applicata dal motore: dentro uno slot il contenuto è contenuto, e
> basta. (Le property si cancellano invece senza storie, e le referenze cadono con loro.)

**Il censimento che autorizza lo slot** non conta le istanze, conta le **firme di contenuto**:
dieci card, **cinque** boxate, con **cinque firme distinte** (uno o due `.form-group`, testi
diversi). La forma a property costringeva a tenere un secondo campo nascosto e ad accenderlo con
un booleano — la macchina di segnaposto nascosti già criticata su `button-group`.

### Il prezzo, e le tre trappole dell'autorazione

Venti card da riautorare (5 boxate × 4 bande), e la sequenza **non si lascia raggruppare**:

1. **il primo `append` che materializza lo slot deve stare DA SOLO nella sua chiamata** — era
   già scritto nel file e l'ho saltato, pagandolo tre volte; la rimozione dell'ereditato viene
   dopo, in una chiamata successiva;
2. **`findOne` non vede lo SLOT su due card su dieci** e lo vede sulle altre otto. Non è la
   regola nota «`findAll` non attraversa gli SLOT»: qui a sfuggire è il **nodo slot stesso**, e
   in modo intermittente. La ricorsione esplicita lo trova su tutte e dieci;
3. **una camminata che parte da una page non caricata restituisce `children` parziali.** Senza
   `await page.loadAsync()` la stessa identica funzione trovava la riga in una chiamata e no in
   quella dopo — e questa è la trappola che è costata di più (sotto).

> **Indicizzare una riga per posizione è la scrittura più fragile che ci sia.** Su xs tre card
> hanno ricevuto il contenuto sbagliato — «Conti» si è preso Spid/PEC, «Carte Postepay» e
> «Servizi al cittadino» sono rimaste al default — perché `riga.children[i]` non puntava a ciò
> che credevo. Ogni singola chiamata aveva riportato successo, e il contenuto scritto era
> giusto: **sbagliato era il bersaglio**. Rifatto indirizzando la card per **titolo**, che è
> l'unica chiave stabile, e verificato con una tabella `titolo → contenuto atteso` invece che
> con l'ordine.

**Correzione di contenuto trovata per strada**: il modello a property portava «Saldo totale» e
«Linea fibra» dove il kit dà **«Saldo»** e **«Linea»** — sbagliato su tre card × quattro bande,
e invisibile a qualunque misura di altezza.

### Il cancello

**Le 200 altezze sono identiche alla cifra prima e dopo: 549.076,6789.** Le 40 card rendono
214 · 214 · 238 · 214 · 214 · 114×5 a xs e 294 da sm, i box 88 · 88 · 112 · 88 · 88 a xs e
88 · 88 · 136 · 88 · 88 da sm, e una tabella `titolo → contenuto` riporta **zero divergenze**
su tutte e quattro le bande. *Un cambio di carrier si verifica dal fatto che NON muove niente.*

## 10. Le voci nominate per il prossimo giro

- **«In evidenza» (−13 / +170 / −45 / −23)** è il terzo carosello della pagina
  (`slick-h-scroll-item-double-optdevice-fullspace`): **tre** slide larghe 414 · 744 · 482 · 582
  (card 390 · 720 · 458 · 558) alte 363 · 188 · 210 · 188, senza puntini, con la pista che
  ritaglia e le frecce assolute sopra l'intestazione. Figma ne ha **due**, in una riga che non
  ritaglia e che a xs impila. La prima è `.pattern/card/picture/mosaic-stretch` (giusta); la
  seconda e la terza sono `panel-cards-bg mode-stretch bg-config-01`, cioè **`Card/bg/config-01-stretch`**,
  che esiste già e porta in descrizione l'ancora di *questa* pagina. Le tre sono equalizzate
  con `equalize-height-forced`, quindi alte uguali a tutte e quattro le bande.
- ⚠ E una misura in più su **`Card/bg/config-01-stretch`**, presa aprendola: il suo `wrap` ha
  `paddingRight 24` **oltre** alla colonna `img-wrap` da 240, mentre nel kit il 240 **è** il
  `padding-right` (`padding: 24px 240px 24px 24px`). A 558 di larghezza il pannello di testo
  esce quindi 270 contro i 292 del kit. La famiglia ha **zero istanze**, quindi si corregge sul
  componente senza toccare nessun consumatore.

## 11. «In evidenza» a delta 0 sulle quattro bande (21/08, secondo giro)

Base rigenerata a inizio giro: **549.076,6789**, identica a quella di consegna (200 frame,
zero stantie, zero sbordi) — nessun altro autore aveva toccato il file.

Blocco **454 · 287 · 325 · 309**, il contributo del kit alla cifra (era −13 / +170 / −45 / −23);
`myposte-index` da Σ **629 a Σ 378**, e le **196 bande restanti identiche alla cifra** a ogni
passo. Il totale del file: 549.076,6789 → **548.987,6789**, cioè −89 = la somma dei quattro
delta di questa sola schermata.

### Che cos'era

Il kit fa un `slick-h-scroll-item-double-optdevice-fullspace`: **tre** slide
(`cards-picture-stretch-00` + `cards-bg-03` ×2), `slidesToShow` **2 da 992** e 1 sotto
(`poste-it.js:242`), pista che ritaglia, frecce iniettate a runtime, nessun puntino
(`dots: false`). Figma ne aveva **due**, tutt'e due `mosaic-stretch`, in una `row` senza
ritaglio che a xs **sbordava di 354px** (744 di contenuto in un container da 390).

### Il modello della riga, e i due margini che hanno un nome

    row row-space (slick-slider)   paddingTop = component/main/row-space/margin-top (16·16·24·24)
                                   paddingBottom = 8  ← .slick-slider (accessible-slick-theme.css:36)
      slick-list (pista)  CLIP     paddingBottom = 7  ← netto del padding 8/6/15/6 e dei
                          gap 24     margini -8/-6/-8/-6 del kit (core.css:12694)
        3 slide 390 · 720 · 458 · 558

L'aritmetica chiude alle quattro bande: `heading + 8 + mt + (traccia + 7) + 8 + margin del
.content`. Le larghezze escono dal gutter senza inventare numeri: a md `458+24+458 = 940` e a
lg `558+24+558 = 1140` riempiono **esattamente** il contenuto, cioè le due slide che il kit
mostra.

> **I due margini nominabili tengono ognuno il suo portatore; la coppia che si annulla si
> ripiega sul nodo che la possiede.** Il `padding 8/…/15` e il `margin -8/…/-8` della
> `.slick-list` sono dello stesso elemento e si cancellano a 0 sopra e 7 sotto: metterli come
> due numeri separati avrebbe richiesto un `paddingTop` negativo, che non esiste. Il netto sta
> sul nodo, con la regola CSS scritta nel nome.

### L'asse che mancava: `layout = stretch | stacked`

`cards-picture-stretch-00` ha **`mode-sm-stretch mode-md-stretch mode-lg-stretch`**, cioè
impila solo a xs. Nessuna delle due famiglie Figma lo rendeva: `.pattern/card/picture/mosaic-stretch`
è `md+lg` (`cards-picture-stretch-mosaic-01`, home) e `Card/picture/stretch` è `xs+lg`
(`cards-picture-stretch-01/02`, ui-elements/brand/home).

> **Le quattro `mode-<banda>-stretch` sono regole in BANDA CHIUSA** — `core.css` 13265 (xs),
> 13842 (sm), 14143 (md), 14302 (lg): **ogni banda stringe o impila per conto suo**, e non
> cascatano. Quindi non sono tre partizioni da enumerare: sono **una domanda indipendente per
> banda**, cioè un asse ortogonale al `breakpoint`. E **tutte e otto le combinazioni esistono
> nel kit**, fra i tre include — l'asse non è speculativo.

Aggiunto `layout` a **`Card/picture/stretch`** (la famiglia pubblica, la cui ancora *è*
`.panel-cards-picture` + `mode-*-stretch`): le 4 varianti esistenti rinominate col valore che
già rendevano, 4 complementi costruiti per clone. **Le 32 istanze di `home` e `brand` non si
sono mosse di un pixel**: rinominare una variante non ne cambia l'id, e i padding sono già
legati **per modo**, quindi al clone basta il modo giusto.

### Cinque difetti di famiglia, trovati misurando

1. **`min-height: 186px` su `.picture-wrap-left`** (in tutte e quattro le bande) è ciò che dà
   l'altezza naturale alla picture card: senza, la carta usciva 168 invece di 188. Messo sulle
   4 varianti `stretch`.
2. **Il `<p>` porta `margin: 0 0 8px`** (`core.css:7795`) e il frame `p` non lo aveva. Aggiunto
   su entrambe le famiglie. ⚠ Il clamp del paragrafo è portato dal **`maxHeight` del frame**:
   aggiungere il padding senza alzare il tetto si sarebbe mangiato una riga.
3. **Il clamp era mal calibrato**: 62 dove `.line-clamp-2` dà 2×24 e 54 non è multiplo di
   nessuna interlinea. Portato a 2 righe (3 a xs, `.line-clamp-xs-3`).
4. **`.cards-content` ha `mb-1`**, cioè gap **4**, non 8.
5. **`.h4` del kit è 20/28** (`core.css:317-322`) e la bg card indossava `heading/small`, che
   modella l'`h3` ed è 20/**30**. Creato lo stile **`heading/h4`** coi tre token
   `typography/heading/{size,line-height,letter-spacing}/h4` accanto al `weight/h4` che
   esisteva già dal 16/08 — chiude la voce aperta in `CLAUDE.md`.

Dopo le cinque, le altezze **naturali** delle carte coincidono col kit voce per voce —
`188/186/186`, `206/210/210`, `188/186/186` — che è una prova più forte del totale: un totale
si azzecca col numero sbagliato, tre naturali diversi per banda no. L'equalizzazione
(`equalize-height-forced`) è resa con `FILL` sulle corte e `HUG` sulla più alta.

### Il cancello visivo: sei correzioni, zero pixel

Diff a blocchi 8×8 a lg **21,24 % → 16,50 %**, e le 200 altezze **identiche alla cifra prima e
dopo ognuna**.

- **Il rettangolo dashed della «SPECIFICA FOCUS» era acceso** su tutte e 8 le varianti di
  `Card/picture/stretch` (`mostra-specifica = true`), quindi si vedeva anche su `home` e
  `brand`. `mosaic-stretch` lo tiene spento: *incoerenza fra fratelli*, e non serviva il kit
  per vederla.
- **Mancava il secondo fondo della carta.** `.panel-cards.cards-pattern.cards-pattern-02`
  (`myp.css:69`) è un `background-image` **sulla carta**, sotto quello del `.panel-wrap`: due
  fondi impilati. Asset già nella page `Asset`, riusato per `imageHash` —
  `bg-pattern-cards-service-02` 1140×434 a grandezza naturale, `bottom right`, e a xs
  `-xs-01` 767×200 `bottom center` (`myp.css:109`).
- **`bg-risparmio@2x` non era da nessuna parte**: terzo gradino della cascata degli asset —
  caricato e aggiunto alla page `Asset` (griglia «Card e pill»), poi dipinto al posto
  dell'illustrazione di libreria `Hero/Conti Carte e Finanziamenti`, con le
  `background-position` del CSS come vincoli (`right 16 center` a sm, `right 8 bottom 8` a
  md·lg, `center bottom 8` a xs).
- **La picture card dipingeva `cards-picture-02a/02b`**, cioè l'asset di `brand`: il kit dà
  `01b` a xs e `01a` da sm. Override d'istanza, perché la main serve anche brand/home.
- **Mancavano le frecce.** ⚠ Il loro `top` (−43, −53 a lg) è relativo al **box della `.row`**,
  che in Figma **ingloba il `margin-top` come padding**: la `y` giusta è
  `paddingTop + (top − 18)`, non `top − 18`. Prima versione 24px troppo in alto.
- **La CTA stava 12px troppo in alto**: nel kit `.panel-body` è `display:flex; flex:1 1 0%` e
  **assorbe lo spazio**, spingendo il piede in basso. Riprodotto stirando la colonna di testo
  (`FILL`) e facendo crescere il frame `p`. ⚠ `maxLines` sul TEXT **non attecchisce** (scritto
  2, rilegge `null`), quindi il clamp è passato dall'`maxHeight` del frame all'**altezza fissa
  del TEXT**: così il frame può crescere e il testo resta a due righe. Dopo: CTA a **25 dal
  fondo della carta** alle quattro bande, il valore del kit.

### Altri fatti da non ri-derivare

- Il `padding-right` di `.panel-cards-bg.bg-config-01.mode-stretch .panel-wrap` **È** la banda
  dell'immagine — 240 (sm, lg) e 180 (md) — non 24 + 240: `Card/bg/config-01-stretch` li
  sommava e il pannello di testo usciva 24 stretto. A xs lo stesso vale per il
  `padding-bottom: 160`.
- **`maxWidth` per variante**: `Card/picture/stretch` porta un morsetto su ogni variante (743 ·
  472 · 619 · 752) e il clone se l'è portato dietro, per cui una slide restava 472 dentro una
  pista da 720 **con l'altezza giusta**. Nessuna misura di altezza poteva vederlo; si azzera
  sull'istanza, che è contenuto di pagina.

### Restano aperte su questa schermata

Delta di pagina **−81 / +125 / −85 / −87**. Per blocco: `abstract` −24 (xs) e −16/−24/−8,
`Operazioni veloci` −24/−16/−16/−16, `Le tue attività` −45/−35/−19/−43, `Per i dipendenti`
−56/+60/−40/−40, `Profilo finanziario` +60/+140/+20/+20.

## 12. «Profilo finanziario» a delta 0 sulle quattro bande (21/08)

Blocco **424 · 272 · 256 · 256**, il contributo del kit alla cifra (era +60 / +140 / +20 / +20).
Carta **368 · 208 · 184 · 184**, anch'essa al pixel. Base **548.987,6789 → 548.747,6789**: il calo
è **−240**, cioè la somma dei quattro delta di questa schermata e nient'altro (guardia sul
checksum del TSV). Σ **378 → 368**.

`cards-bg-04` è `.panel-cards-bg.mode-ctaset.bg-config-01.cards-pattern.cards-pattern-01` —
**senza `mode-stretch`**, quindi una regola diversa da quella di `cards-bg-03`
(`core.css:9316` invece di `:9324`) e il pattern `-01` invece del `-02`. La famiglia è
`Card/bg/config-01`, e il censimento sui 200 frame dice **4 istanze vive, tutte qui**: come nel
kit, dove `cards-bg-04` compare su `myposte-index` e sulla sola demo `ui-elements-cards`.

### Quattro difetti, e il quarto teneva in piedi il conto degli altri

1. **A sm la carta era impilata** (immagine sotto, 160 di banda) dove il kit la vuole
   **affiancata**: `padding-right: 240` da sm. Da sola valeva ~+136.
2. **Il `padding-right` È la banda dell'immagine** — 240 a sm, **280** da md; a xs è il
   `padding-bottom: 160`. Figma sommava 24 di padding **più** la banda. Stesso difetto già
   chiuso su `Card/bg/config-01-stretch`, e stessa forma: il pannello di testo esce 24 stretto.
3. **Il gap dopo il titolo era 16** dove l'`h2.h3` porta `margin-bottom: 8`; e al frame `p`
   mancava il `margin-bottom: 8` del `<p>`.
4. **Mancava il `margin-bottom` della carta** (16 · 24 · 32 · 32): il token
   `component/card/margin-bottom` esisteva già con quei valori esatti, legato al `paddingBottom`
   dello slot `Contenuto` — che non dipinge, quindi è il portatore giusto per un margine.

> **Il quarto difetto stava mascherando il secondo, e a sm il blocco tornava per caso.** Con la
> carta +24 e il margine −24 il delta di blocco a sm era **0** mentre nessuno dei due pezzi era
> giusto. È la firma già scritta qui — *un delta di blocco è la somma di difetti che si
> annullano* — e il controllo che la rompe è confrontare **carta e blocco separatamente**.

### Il morsetto, terza volta in due giri

Chiusi i primi tre, la carta a sm restava **+6** con `content` esatto a 158 e il nodo `img` a
164 invece di 158. Non era geometria stantia: `primaryAxisSizingMode = 'AUTO'` non la muoveva, e
`overriddenFields` elencava `height` senza spiegare da dove venisse.

> ⚠ **Era un `minHeight` sulla VARIANTE** — 214 a xs·sm, 160 a md·lg — che non compare in
> `overriddenFields` e che si vede solo interrogandolo per nome. Tolto, le quattro carte sono
> uscite ai valori del kit. Si aggiunge ai due morsetti già pagati: il `minWidth`/`maxWidth` di
> `a01` e il `maxWidth` per variante di `Card/picture/stretch` (che il clone si portava dietro).

> **E il valore giusto esisteva, su un altro nodo.** Il kit dichiara
> `.panel-cards-bg .panel-wrap { min-height: 166px }` (`core.css:9299-9303`): sta sul **wrap**,
> non sulla carta, e qui non morde a nessuna banda (366 · 206 · 182 · 182). Rimesso lì con
> l'ancora nella descrizione del set, perché al posto suo non ci si rimetta un numero arbitrario.

### Il cancello visivo

Diff a blocchi 8×8: **16,49 % a lg**, **27,41 % a xs** — e il confronto a scorrimento dice che
**nessuno scostamento (dx, dy) fra −3 e +3 riduce la differenza** su titolo, paragrafo e CTA:
sono allineati al pixel, il residuo è antialiasing di rasterizzatore.

> **Un ritaglio ridotto mi ha fatto vedere un'illustrazione più grande che non lo era.**
> Affiancando i due PNG a scala 1 la figura di Figma sembrava più grande e più bassa; misurando
> l'inchiostro per **saturazione** (per non contare il pattern azzurrino) escono `1011,30 →
> 121×120` nel kit e `1011,30 → 120×119` in Figma. Stessa posizione, stessa misura, un pixel di
> rasterizzazione. *Il confronto visivo sceglie dove misurare, mai cosa concludere.*

Fatti del kit da non ri-derivare: `bg-risparmio@2x` è `230px auto` a `right 50px center` da md,
`200px` a `right 16px center` a sm, `auto 130px` a `center bottom 8px` a xs; il pattern
`cards-pattern-01` è `bg-pattern-cards-service-01.png` (1140×434) a **`0% 0%`** — in alto a
sinistra, perché solo il `-02` dichiara `background-position: bottom right` — e a xs diventa
`-xs-01` (767×200) a `50% 100%`. La CTA è `.btn.btn-xs.btn-default.btn-link`, cioè
`link/default` alta 24, dentro un `.btn-container.mt-2` (8).

### Residuo della schermata

Delta di pagina **−141 / −15 / −105 / −107**, Σ 368, e ora **tutti i residui sono negativi**:
`abstract` −16/−24/−30/−8 · `Operazioni veloci` −24/−16/−16/−16 · `Le tue attività`
−45/−35/−19/−43 · `Per i dipendenti` −56/+60/−40/−40.

---

## Blocco «Per i dipendenti» a delta 0 (21/08)

Kit **214 · 178 · 158 · 164** (contributo col `margin-bottom` del `.content`: 230 · 202 · 190 · 196);
Figma stava a 174 · 262 · 150 · 156, cioè **−56 / +60 / −40 / −40**. Chiuso a **delta 0 alle quattro
bande**. Composizione del kit, da non ri-derivare:

| pezzo | valore |
|---|---|
| `h2.content-heading` `margin-top` | **24** (`core.css:248-256`; qui l'`h2` **non ha `mt-0`**) |
| altezza `h2` | 36 · 36 · 36 · 42 |
| `h2` `margin-bottom` | 8 |
| `.row-space` `margin-top` | 16 · 16 · 24 · 24 |
| `.box-frame.box-yellow` | **130 · 94 · 66 · 66** |

I margini dell'`h2` **restano dentro la `.row`** a tutte e quattro le bande: il clearfix di
Bootstrap (`.row:before/:after { display: table }`) impedisce il collasso verso l'esterno, e
infatti la riga d'intestazione misura `24 + 36 + 8 = 68` (74 a lg) su tutte.

### Il componente era quello dell'INTESTAZIONE della stessa pagina

Il blocco montava **`box-message/head-my-poste`**, la cui ancora scritta è
`myposte/index.shtml:**58-86**` — cioè il box del **consulente finanziario** in testa alla pagina,
un altro elemento. Il box giusto è `.box-frame` in forma di riga, cioè **`box-message/frame`
`type=H`** — che già portava, parola per parola, il contenuto di questa riga («Il tuo Cedolino»,
«Il tuo cedolino e le comunicazioni aziendali ora sono sulla intranet»).

> **Un componente sbagliato può rendere un contenuto plausibile, e a smentirlo è l'ancora, non
> l'occhio.** Le due famiglie modellano lo stesso `.box-frame` e differiscono solo per contenuto;
> usare quella dell'intestazione rendeva **falsa la sua descrizione**, che è il modo in cui questo
> file resta misurabile. È la stessa classe di `media-wizard` su `cerca-spedizioni`.

> **«Solo demo» era falso, e il censimento lo dice in una riga.** La descrizione di
> `box-message/frame` dichiarava «nessuna pagina di produzione lo include»: `.box-frame` sta in
> produzione su `myposte/index.shtml` in **cinque** punti (58, 212, 247, 283, 1036). Il censimento
> completo dei consumatori Figma dei due set — camminata sui 200 frame, taglio interlacciato in due
> parti — dà **16 istanze vive, tutte su `myposte-index`**: per banda una `head-my-poste`
> (l'intestazione, giusta), due `frame type=V` (dove il kit ne ha **tre**) e una `head-my-poste`
> di troppo (questa riga). Metà della diagnosi del blocco «Le tue attività» è arrivata da qui.

### La geometria delle quattro varianti `type=H`

Ricostruita sul kit: radice `HORIZONTAL` con `minHeight 66` (`min-height: 4.125rem`), fondo bianco
(`background-color: #fff !important` — il `.box-yellow` colora **solo la barra**), bordo 1px
`INSIDE` con `strokesIncludedInLayout`, raggio 8; barra `::before` larga **50 a xs e 66 da sm**,
`FILL` in altezza, raggio `8 0 0 8`, icona **30** (`1.875rem`) a `paddingLeft` 19,2 (9,6 a xs) e
centrata in verticale; colonna `Txt + CTA` con i due `.box-wrap` **appiattiti** nei suoi padding —
`12/16/12/16` a xs (dove `.box-wrap` ha padding 0) e `8/24/8/24` da sm (16 del box + 8 del wrap),
gap 4 a xs (`mt-1` della CTA) e 16 da sm. Esito **130 · 94 · 66 · 66**, il kit al pixel.

> **La CTA non era della famiglia giusta, e lo dice la cascata.** Il kit scrive
> `.btn.btn-xs.btn-default.**btn-link**`, e `core.css:10322` azzera padding e raggio e fissa
> `height: 1.5rem` → **`link/default`, 24 alto**, non `button/text` a 36. È la lezione del ghost
> `CTA`, ripetuta: *la famiglia giusta la decide la regola in cui una classe vince, non il nome.*

Due divergenze fra produzione e galleria, scritte nella descrizione del set: la demo ha
`.box-body fs-small` (14/20) e `.btn-xs.btn-default` senza `btn-link`. Il main porta la forma di
produzione. Residuo dichiarato: da md il kit fa **restringere** titolo e testo insieme
(`flex-shrink`), quindi a md il titolo va su due righe; Figma non sa esprimere uno shrink
proporzionale e lo lascia su una. L'altezza non cambia — a md e lg comanda il `min-height`.

**Cancello**: base 548.747,6789 → 548.823,6789, **+76 = 56+60+40+40 alla cifra**, nessun'altra
pagina mossa.

---

## Blocco «Le tue attività» a delta 0 (21/08) — il carosello che aveva due slide su tre

Kit **245 · 249 · 241 · 247**, Figma 200 · 214 · 222 · 204 → **−45 / −35 / −19 / −43**, il residuo
più grosso della schermata. Chiuso a **delta 0 alle quattro bande**. Il blocco è
`.content.slick-h-scroll`, cioè un **carosello slick**, e in Figma era una `.row` a due colonne.

Composizione del kit, da non ri-derivare: l'`h2` qui ha **`mt-0`** (nessun margine sopra, 8 sotto,
riga 44 · 44 · 44 · 50); `.row-space` porta `margin-top` 16 · 16 · 24 · 24 **e `margin-bottom` 8**;
la `.row-space` misura **box + 7**, dove il 7 è il `padding-bottom: 15` della `.slick-list` del
vendor meno il suo `margin-bottom: -8`; le slide sono **345 · 372 · 482 · 582** e i box
**321 · 348 · 458 · 558** (gutter 24); le frecce sono 36×36 con gap 8, ancorate a **12 dal bordo
destro del contenuto** e con il centro a `top: -43px` dal bordo della riga (**−53 da 1200**).

### `type=V`, ricostruito

Aveva la barra dell'icona **dentro** la colonna di testo, tre livelli di wrapper chiamati tutti
`txt`, l'icona **calendario** dove il kit dà `005a-info-m`, e la CTA a 36. Rifatto sullo stesso
scheletro di `type=H`, con la colonna in verticale: `Txt + CTA` padding `12/16/12/16` a xs e
`8/24/8/24` da sm, gap **4 a xs** (`mt-1`) e **8 da sm** (il `padding-bottom: 0` che
`.box-frame.flex-column .box-wrap:has(+ .box-wrap)` mette al primo wrap, più gli 8 del secondo).
Esito **154 · 150 · 126 · 126**.

> **`SPACE_BETWEEN` azzera il gap quando il frame hugga.** Volevo esprimere l'equalizzazione
> «il corpo cresce, la CTA resta in basso» con l'allineamento del contenitore: a scatola huggata
> Figma **ignora `itemSpacing`** e il box usciva 150 invece di 154 (e 142 invece di 150). Il gap
> torna con `MIN`, e la crescita va chiesta al figlio.

> **E chiederla al figlio sul MAIN collassa tutto.** Messo `layoutSizingVertical: 'FILL'` sul
> `box-body` dentro un `Txt + CTA` a sua volta `FILL` dentro una radice che **hugga**, il box è
> sceso a **66** — cioè al proprio `minHeight`. È il cappio già documentato (`FILL` dentro `HUG`),
> e la conseguenza operativa è che l'equalizzazione **non è del componente**: è dell'istanza, dove
> `Txt + CTA` ha finalmente un'altezza vera. Sul main il corpo resta `HUG`.

L'equalizzazione (`equalize-wrap-11 equalize-forced`, quindi **accesa anche a xs**) è resa con
`FILL` verticale sulle due slide corte e `HUG` sulla più alta — che è sempre la prima — più `FILL`
sul loro `box-body`, così lo spazio in più finisce nel testo e le tre CTA restano alla **stessa y**
(116 · 116 · 92 · 92), come nel kit.

**Cancello**: base 548.823,6789 → 548.965,6789, **+142 = 45+35+19+43 alla cifra**, nessun'altra
pagina mossa. Σ della schermata **368 → 292 → 150**; restano `abstract` (−16/−24/−30/−8) e
`Operazioni veloci` (−24/−16/−16/−16).

---

## `myposte-index` chiusa a Σ 0 (21/08) — gli ultimi due blocchi, e cinque pagine che nascondevano lo stesso 8

**5411,6401 · 4598,6401 · 4280,6396 · 4304,6396** contro un kit di 5411,6406 · 4598,6406 ·
4280,6406 · 4304,6406: residuo **0,0005 · 0,0005 · 0,001 · 0,001**, cioè float. Trentunesima
schermata, e la prima della fascia post login dopo `profilo`.

### «Operazioni veloci» (kit 292 · 292 · 308 · 314, era −24 / −16 / −16 / −16)

Uno scarto quasi costante, e infatti **tre cause da 8** che si sommano solo a xs:

| | causa | portatore |
|---|---|---|
| tutte le bande | `h2.content-heading` `margin-bottom: 8` (qui l'`h2` ha **`mt-0`**, quindi niente sopra) | `component/main/heading/margin-bottom` |
| tutte le bande | `.slick-slider { margin-bottom: 8px }` — `accessible-slick-theme.css:36` | `paddingBottom` del main `carousel-servizi`: 16 → **24** |
| solo xs | `.btn-container { margin-bottom: 8 }` (`core.css:12744`), e il `.btn` ha `m-0` | `component/button/group/margin` (8·0·0·0) |

> **Un gap di slot si applica fra OGNI coppia di figli, e questo slot ne ha tre.** Messo il
> `margin-bottom` dell'`h2` come `itemSpacing` del `Contenuto`, il blocco è cresciuto di **16**
> invece che di 8: lo stesso valore cadeva anche fra il carosello e la CTA, dove il kit non ha
> niente. Il margine è dell'`h2`, e nel kit sta dentro la sua `.row`: si modella con un frame
> `row (h2)` che porta il `paddingBottom`. La forma «slot con paddingTop + gap» regge solo con
> **due** figli — che è il caso di «Per i dipendenti», ed è per questo che lì aveva funzionato.

> ⚠ **Il vendor dichiara `margin-bottom: 8` sulla `.slick-slider` e `32` sulla
> `.slick-slider.slick-dotted`** (`accessible-slick-theme.css:36-39`). Vale per ogni carosello
> del kit: dove i puntini non ci sono è 8, dove ci sono è 32. È il gemello del già noto
> `.slick-slider .slick-list { margin-bottom: 4px }` (`:129`).

L'ultimo residuo era **geometria stantia**: a xs l'istanza del carosello misurava 180 dove il
suo main ne dichiarava 188, con padding identico. Sciolta col round-trip di
`counterAxisSizingMode` — *su un frame orizzontale l'altezza è il counter axis*.

### `abstract` (kit 308 · 332 · 258 · 262, era −16 / −24 / −30 / −8)

Cinque cause, e la scomposizione le separa tutte:

1. **Il blocco non portava il proprio `margin-bottom: 32`** (`#content-abstract.concept-app.mode-reverse`,
   `core.css:8690`, senza media query). Creato `component/abstract/concept-app/margin-bottom` e
   messo come **`paddingTop` del blocco successivo** — perché questo blocco **dipinge** (fondo
   azzurro di `mode-reverse`) e il padding cadrebbe dentro la vernice. È la regola già pagata su
   `profilo` e su Concept B.
2. **Due stili di testo sbagliati**: `span.title-small` è **20/30** (`heading/small`) e
   `span.fs-small` **14/20** (`body/small/regular`); Figma li rendeva con rampe responsive che
   davano 36/42 e 28/36/56.
3. **A sm il kit non mostra il «Ciao» separato**: `span.title-small` è `hidden-xs hidden-sm`, e
   il saluto sta dentro il `.h1` (`visible-sm-inline`). La variante `sm` aveva i due testi
   separati come md e lg.
4. **Il gap del container non è uno solo**: `.abstract-wrap` ha `mt-4 mt-sm-6` (24 · 40), ma a md
   e lg le colonne sono **affiancate** — lì quel margine non è il gap fra le due, è il
   `padding-top` della colonna del box, e il gap è il gutter (24). Costruita la colonna
   `col-md-5` con `paddingTop` legato a `utility/spacing/4-sm-6`.
5. **Il box del consulente è 90 a xs e 82 da sm**, e la famiglia ne aveva una misura sola.

> **Quando una famiglia partiziona per un motivo e il kit ne ha un altro, la variabile per modo
> risolve senza toccare le varianti.** `box-message/head-my-poste` divide `md-xs` / `lg-sm`
> perché l'etichetta della CTA è `hidden-xs hidden-md`: una partizione **giusta**, e non quella
> che serve alla geometria (la barra `::before` è 50 a xs e 66 da sm, il padding verticale 12 e
> 8). Aggiungere una variante avrebbe rotto l'asse esistente; due variabili per modo —
> `component/box-frame/bar-width` e `component/box-frame/padding-y` — legate su **entrambe** le
> varianti lo risolvono, perché l'istanza risolve al modo del frame di pagina che la contiene.

> **Il `+4` sotto il blocco del saluto non è una spaziatura: è una line box.** `span.fs-small`
> è **inline** dentro un blocco 16/24, quindi la sua riga misura 24 e non 20. Lo porta un
> `paddingBottom: 4` col nome del nodo che lo dice — la stessa costante già pagata su
> `.form-group`, `.pagination-wrap` e `.tile-wrap`.

### La regressione che ha nominato il difetto vero: `carousel-servizi` ha VENTI istanze, non quattro

Portato il `margin-bottom: 8` della `.slick-slider` sul main, il cancello ha riportato **+8 su
sette bande di altre pagine** — `home md`, `conti` e `carte` a sm·md·lg. Il conto tornava alla
cifra (56 = 7 × 8), quindi la causa era una sola.

> **`getInstancesAsync()` non conta le istanze che stanno su una page non caricata, e non lo
> dice.** Il censimento dei consumatori di `carousel-servizi` aveva risposto «1 su Pagine di
> esempio, il resto GHOST», e su quel numero avevo deciso che correggere il main era sicuro.
> Camminando i 200 frame le istanze vive sono **venti, su cinque pagine** — `home`,
> `myposte-index`, `conti`, `carte`, `brand`. È la stessa trappola già scritta («sbaglia in
> entrambe le direzioni»), in una forma nuova e peggiore: qui non sovrastima, **sottostima di
> cinque volte**, e il numero è abbastanza piccolo da sembrare una conferma.

> **E la regressione ha trovato un difetto di sistema che nessuna schermata poteva vedere: la
> stessa regola del vendor era modellata in TRE modi diversi su cinque pagine.**
> `myposte-index` non ce l'aveva affatto; `home` e `brand` la portavano come `paddingBottom` di
> un wrapper `row row-space (pista servizi)`; `conti` e `carte` la nascondevano dentro il
> `paddingTop: 8` del proprio `btn-container` — dove il kit non ne ha nessuno, perché il `.btn`
> ha `m-0`. Tutte e quattro le pagine rendevano il numero giusto, quindi **erano chiuse e
> restavano chiuse**: il difetto si vede solo quando il portatore corretto arriva sul main e i
> compensatori diventano doppioni.

Tolti i quattro compensatori, le quattro pagine tornano al **valore esatto di prima**
(`home` 6702,8408 · 5236,5386 · 5569,6924 · 5138; `brand`, `conti` e `carte` idem) e il totale
delle 200 altezze si muove **solo** dei 78 di `myposte-index`. *Un cambio di portatore si
verifica dal fatto che non muove niente — e qui il fatto che non muova niente è anche la prova
che i quattro compensatori valevano esattamente quello che il main adesso porta.*

> ⚠ **Metà delle venti istanze era stantia.** Dopo la correzione sette bande erano cresciute e
> tredici no: quelle ferme rendevano ancora 180/188 invece di 188/196. Togliere il compensatore
> a una banda stantia la fa **calare** di 8 — che è come `conti xs`, `carte xs` e `home xs`
> sono uscite momentaneamente sotto il kit. Il round-trip di `counterAxisSizingMode` su tutte
> e venti le ha allineate. *Quando si sposta un valore da un tier all'altro, il ricalcolo va
> forzato su tutti i consumatori prima di leggere il cancello, non solo su quelli che si sono
> mossi da soli.*

### Il conto della schermata

| | Σ |
|---|---|
| apertura (21/08) | 629 |
| dopo «In evidenza» | 540 |
| dopo «Profilo finanziario» | 368 |
| dopo «Per i dipendenti» | 292 |
| dopo «Le tue attività» | 150 |
| dopo «Operazioni veloci» | 78 |
| dopo `abstract` | **0** |

Cancello finale: 200 frame, somma **549.115,6789** = quella di partenza più i **78** di
`myposte-index`, nessun'altra pagina mossa, nessuno sbordamento, nessuna riga stantia.

---

## Il cancello visivo, e sei commenti dell'utente (21/08)

Sei rilievi sul file vivo, tutti su `myposte-index`, e il conto che li tiene insieme è che
**le 200 altezze non si sono mosse di un centesimo** (549.115,6789 prima e dopo): nessuno dei
sei era visibile a un cancello numerico. È la direttiva del 19/08 in forma di misura.

### 1. «perché queste frecce hanno allineamento diverso dalle altre più in basso?»

**+12 esatti su tutte e quattro le bande.** Le frecce di `carousel-servizi` sono ancorate a 24
dal bordo destro del **componente**, che è largo quanto il `.container` — cioè 12 più in là del
contenuto. Misura assoluta sul frame di pagina: kit **310 · 652 · 890 · 1145**, le tre piste
costruite a mano identiche, quelle del componente **322 · 664 · 902 · 1157**.

> **L'incoerenza fra fratelli l'ha vista l'utente prima di qualunque sonda, e la misura ha detto
> in una riga chi dei due sbagliava.** Le due collocazioni tornavano entrambe sull'aritmetica
> *interna* (−61 dal bordo della riga, 12 dal bordo destro): a discriminare è la coordinata
> **assoluta**, l'unica confrontabile col kit.

### 2. «sistemare allineamento contenuti»

`Title` e `Details` del `box-frame` erano `FILL` in verticale con `textAlignVertical: CENTER`:
quando l'equalizzazione allunga il corpo, il testo si centrava nello spazio in più invece di
restare in alto. Ora `HUG` + `TOP` sulle quattro varianti `type=V`.

### 3. «sistemare link» — e 4. «sistemare padding»

Il link del `btn-container-right` portava l'**etichetta di default** («Link») e la freccia in
coda; il kit (`index.shtml:419`) dà `016a-visibility-off-m` **in testa** e «Nascondi saldo» —
lo stato reso, perché lo `span[data-obj="collapsed"]` è `display:none`. E **tutti gli undici**
`link/default` della pagina erano `FIXED 142` con dentro fino a 160 di contenuto: portati a
`HUG`.

### 5. «testo tagliato» → il line-clamp col troncamento nativo

Il modello era sbagliato due volte: l'ellissi era un **frame finto nel flusso** sotto il testo
(per questo sbordava), e il clamp era un'**altezza fissa** mentre `.line-clamp` è un
**massimo**. Ora `maxHeight` sul TEXT (48, 72 a xs) + `textTruncation: 'ENDING'`, che è il
line-clamp nativo di Figma; i 16 frame `ellissi` sono spariti da tutto il file.

> ⚠ **`maxLines` non è il portatore, e non lo dice.** Scritto, si rilegge `null`. Quello che
> funziona è `textTruncation = 'ENDING'` — che come effetto collaterale porta `textAutoResize`
> a `TRUNCATE` — su un TEXT con un'altezza **limitata**: fissa oppure, ed è la forma giusta,
> `maxHeight`. Con l'altezza fissa ogni card prende l'altezza piena del clamp anche col testo
> corto (costo misurato: **+24** su una card di `myposte`); con `maxHeight` cresce col contenuto
> e tronca solo oltre, cioè `-webkit-line-clamp`.

> **E avevo tolto un valore del kit credendolo un mio espediente.** Il `padding-right: 15`
> sul `p` non era lo spazio che *io* riservavo all'ellissi finta: è di `core.css:449`, dove
> `.line-clamp` è `text-align: justify` + `padding-right: 15px` e il `:before` col
> `content: "..."` è **assoluto a `right: 0`** — cioè il kit dipinge i puntini *dentro* quel
> padding. Toltolo, il testo diventava 15px più largo e andava a capo un'altra parola più in
> là. Residuo dichiarato: il kit tiene il «...» nel padding, Figma dentro la riga, quindi
> tronca due caratteri prima.

### 6. «icona diversa»

Il bottone del box consulente portava **`019a-plus-m`**, il default della property. Il kit dà
`001b-arrow-forward-m`. E non bastava la property: sul nodo c'era uno `swapComponent` diretto,
che vince — scritti **tutti e due** i portatori e riletto in chiamata pulita.

### «i clip content tagliano le ombre» — e nel kit lo spazio ce l'ha il vendor

Le piste dei caroselli ritagliano (devono: nascondono le slide oltre la banda), e ritagliando
tagliavano l'**ombra** delle card. Nel kit non succede perché `.slick-list` porta
`padding: 8px 6px 15px 6px` **con `margin: -8px -6px`**: il padding è lo spazio in cui l'ombra
respira, il margine negativo lo restituisce al flusso. Misurato a md: `.slick-list` è
**contenuto + 36** (6 suoi + 12 della `.row`) a `contenuto − 18`.

In Figma: pista `FIXED` a **contenuto + 36**, centrata in una riga che **non** ritaglia, padding
`8/18/15/18`; il margine negativo verticale si sottrae dalla riga con
`component/carousel/slick-list/row-margin-top` (8 · 8 · 16 · 16 = il `row-space` margin-top meno
gli 8). Piste a **426 · 756 · 976 · 1176**, il kit al pixel, card ferme al bordo del contenuto,
**altezze invariate**.

> **Un `gap` che modellava lo stesso padding l'ha contato due volte.** Spostato il
> `padding-bottom: 15` del vendor nella pista, i 15 fra pista e puntini — che erano *quello*
> stesso valore — sono diventati un doppione: +15 su `Potrebbe interessarti`, e solo lì, perché
> è l'unico dei tre caroselli con i puntini in flusso. *Quando si sposta un valore in un nodo
> nuovo, il primo posto in cui cercare il doppione è il fratello che lo stava già portando.*

---

## Terzo giro (27/08) — Σ 18 → 0, e il cancello visivo

**Esito.** Altezze **5411,64 · 4598,64 · 4280,64 · 4304,64**, il kit al pixel; blocchi 8×8
**13,12 / 10,78 / 10,51 / 8,74 % → 8,96 / 7,52 / 6,86 / 5,40 %**. Le 200 altezze sono
passate da 555.600,8827 a **555.594,8827** — cioè si è mossa **solo** questa schermata
(+6 a xs, −12 a md) — e tutta la seconda metà del giro (contenuti, allineamenti, foto)
è a **zero pixel**.

### Passo 0 — i commenti aperti

67 radici aperte sul file. Tre pin stanno sul gruppo `MyPoste — pagine`; proiettandoli e
prendendo il nodo più piccolo che li contiene, **uno solo cade su `myposte-index`** — «la
posizione di questo comando è corretta?» (27/08, id `1901185185`), sulla `col-4` della riga
intestazione di «Il mondo Poste», banda **sm**. Gli altri due sono di altre schermate:
«qui non manca qualcosa?» è dentro `bacheca-messaggio — xs`, «colore icona sbagliato» è il
thread di `profilo` già lavorato il 26/08.

> **La proiezione del pin è la misura, il raggruppamento per `node_id` è solo un indice.**
> Avevo scritto «due cadono su `myposte-index — sm`» leggendo l'elenco raggruppato: i tre
> thread condividono il `node_id` del **gruppo di pagina**, che contiene sei schermate.
> Il `node_id` di un commento dice a quale nodo è agganciato il pin, non di che cosa parla —
> ed è esattamente la ragione per cui questo progetto la proiezione la fa sempre.

**Risposto e chiuso il 27/08.** Il commento aveva ragione fino al nodo. Nel kit il comando
sta in `.btn-container.btn-container-right` dentro la `col-sm-4`, quindi è allineato a
**destra**: misurato dal DOM alle quattro larghezze, il bordo destro del bottone coincide
sempre col bordo destro del contenuto della colonna — **402** su 414, **744** su 768,
**981,98** su 1024, **1237** su 1334 (cioè `col.right − 12`). In Figma il frame si chiamava
già `btn-container btn-container-right` **ed era `primaryAxisAlignItems: MIN`**: il comando
usciva a sinistra su tutte e quattro le bande.

> **Il nome del nodo dichiarava l'ancora e il nodo non la seguiva.** È il gemello del
> difetto «il nome di un nodo non è un'ancora» (13/08, `content-heading` su
> `cerca-risultati`), visto dall'altro verso: lì il nome dichiarava un'ancora che il kit non
> dà, qui dichiara quella giusta e la proprietà non la rispetta. In tutti e due i casi
> nessun censimento sui valori può vedere niente — il nodo è internamente coerente — e a
> nominarlo è stato un essere umano che guardava.

Corretto a `MAX` sulle quattro bande: bordo destro del bottone a **390 / 224 / 297 / 364**
relativi, cioè il bordo del contenitore, e le **200 altezze ferme a 555.594,8827** riletta
col dump interlacciato completo (`ok: true`, zero stantie, zero sbordi). *Un allineamento
non muove la scatola* — ed è per questo che il difetto era sopravvissuto a ogni giro
numerico, compreso quello di stamattina su questa stessa schermata.

### La parte numerica: due cause, e l'aritmetica le nomina da sola

Scomponendo i dieci blocchi `main > .content` e confrontando **`h + mb` (kit) contro `h`
(Figma)**, i delta si concentrano in tre righe e la somma torna alla cifra su entrambe le
bande fuori posto:

| | xs | md |
|---|---|---|
| blocco 0 `abstract/my-poste` | −40 | −32 |
| blocco 1 «Operazioni veloci» | +32 | +32 |
| blocco 3 «In evidenza» | +2 | +12 |
| **totale** | **−6** | **+12** |

Il ±32 fra blocco 0 e 1 non è un difetto: è il `margin-bottom` del blocco che **dipinge**,
messo — correttamente — come `paddingTop` del blocco successivo. Restano due cause.

**1. Il pin del modo che contraddice la propria pagina.** L'istanza
`box-message/head-my-poste` del frame **xs** dichiarava `Responsive = md`: la barra gialla
usciva **66** invece di 50 e il `padding-y` **8** invece di 12, cioè il box **82 invece di
90**. Tre difetti da un pin solo, e due dei tre invisibili a qualunque misura di altezza.
Il kit: `.box-frame` è `1 + 12 + 64 + 12 + 1 = 90` a xs e `1 + 0 + 80 + 0 + 1 = 82` da sm
(`component/box-frame/bar-width` 50·66·66·66 e `padding-y` 12·8·8·8 **esistevano già, coi
valori giusti**). Censiti tutti i pin discordi delle quattro bande: **7** — questo più sei
`Box-message/frame` pinnati a `lg` su sm e md, tutti e sei **inerti** (geometria identica
prima e dopo) e tolti lo stesso.

**2. Il bottone della card, di nuovo la lezione del ghost CTA.** In `bg/config-01-stretch`
e nella `picture/stretch` del carosello «In evidenza» la CTA era `button/text/default
Size=xs` (**36**) dove `cards-bg-03.html` e `cards-picture-stretch-00.html` danno
`.btn.btn-xs.btn-default.btn-link` (**24**, `core.css:10322`), cioè `link/default` — +12
per card. ⚠ Sulla card bg la correzione va sulla **main** (consumatore unico:
`myposte-index`); sulla picture va sull'**istanza**, perché `cards-picture-stretch-01` e
`-02`, che `home` e `brand` usano, hanno `.btn.btn-xs.btn-default` **senza** `.btn-link`,
quindi lì i 36 sono giusti.

> **Ho cambiato due cose insieme e ho rotto md.** Nella stessa passata del bottone ho
> ridimensionato l'immagine della card picture usando `mainComponent.height` come bersaglio,
> senza verificare che fosse il numero giusto: a xs la `resize` è stata un **no-op
> silenzioso** (nodo dentro la struttura interna di un'istanza) e a md ha congelato
> l'immagine a 186 dove ne stava 208, portando la card da 210 a 188. Ripristinato il
> `layoutSizingVertical: FILL` della main. *Una passata che cambia due proprietà non ha un
> «prima» leggibile per nessuna delle due.*

> **La leva che ha chiuso xs è `HUG`, non `resize`.** L'immagine era `FIXED 185` con dentro
> un contenuto di **195** — cioè ritagliava. `resize()` non attecchisce, `layoutSizingVertical
> = 'HUG'` sì, e il nodo va a 195, che è la misura naturale dell'asset a xs
> (`cards-picture-01b`, 743×195). ⚠ Il numero è **per consumatore**: `home` a xs dà 185 sulla
> stessa variante, perché la sua colonna è larga 319 e l'asset è un altro.

### Il cancello visivo: sei difetti di contenuto, zero pixel

Il diff a blocchi ha nominato le regioni; il **censimento dei testi** (kit contro Figma, in
ordine di lettura) le ha ridotte a una lista:

| kit | Figma | dove |
|---|---|---|
| Roberta Bianchi | Anna Rita Aversano | consulente |
| **Saldo totale** ×2 · **Linea fibra** | Saldo · Linea | box del patrimonio |
| Scopri i dati del bonifico · Dettaglio · Riprendi | «Scopri i dettagli» ×3 | Le tue attività |
| Consulta le offerte · Lorem ipsum ×2 | Lorem ipsum eius · Link ×2 | In evidenza |
| **Scopri di più** ×4 | Vedi dettaglio | Assicurazioni · Finanziamenti · Energia · Investimenti |

> ⚠ **«Saldo totale» e «Linea fibra» erano una REGRESSIONE, e l'aveva introdotta una mia
> nota.** Il diario del 21/08 dichiarava «il modello a property portava «Saldo totale» e
> «Linea fibra» dove il kit dà **«Saldo»** e **«Linea»**»: falso. Il markup dice
> `>Saldo\n totale</span>` e `>Linea\n fibra</span>` — un nodo di testo solo, spezzato su due
> righe di sorgente, che rende «Saldo totale». *Una nota che afferma un fatto del kit senza
> citare la riga di markup è un'ipotesi, e la correzione che ne discende è un difetto.*

**Le quattro foto di «Potrebbe interessarti»**: il kit usa `myposte/cards-picture-03`,
`-04`, `-02` e `postepay/cards-picture-01` — **quattro fotografie diverse**, tutte 743×195 —
e Figma ne ripeteva due. Terzo gradino della cascata: create quattro schede nella page
`Asset` (col **percorso** nel nome, perché la cartella fa parte dell'identità) e riusati i
quattro `imageHash`.

> ⚠ **Ordinare per `x` ha messo per primi i due PATTERN.** Il blocco è un `content-multiwrap`
> e le sue due onde `bg-pattern-content-01-cyan` sono larghe **3300** con una `x` molto
> negativa: a xs, sm e md hanno preso i primi due posti dell'ordinamento e si sono prese le
> foto delle card. Ripristinate leggendo nome e hash dal frame **lg**, che l'ordinamento non
> aveva sbagliato, e rifatta l'assegnazione filtrando per `width < 1000`. *Un ordinamento
> geometrico ha bisogno del predicato che dice quali nodi sono in gara.*

**Tre centrature a xs**: `h2.content-heading` è `text-align: center` sotto 768
(`core.css:12874`) — «Il tuo patrimonio», «Il mondo Poste», «Per i dipendenti» erano a
sinistra — e il `.btn-container-xs-center` del sondaggio aveva `primaryAxisAlignItems: MIN`
(bottone a x 29 invece di 154). Le prime tre stavano già bene sui blocchi dentro
`slick-h-scroll`, dove il kit **non** centra.

### Residuo dichiarato, misurato

I **puntini** del carosello «Potrebbe interessarti» stanno **7px più in alto** in Figma
(righe d'inchiostro 3476..3488 contro 3483..3496 a lg). Nel kit `ul.slick-dots` è
`position: absolute; top: 414px` e cade 8px sotto il fondo della pista, sbordando dal
padding box del `.content-wrap`; in Figma è nel flusso, subito dopo la pista con gap 0.
Metterla `ABSOLUTE` toglierebbe 24 al flusso e chiede una compensazione: è un intervento
sulla **famiglia carosello**, non un numero di questa schermata. 20 blocchi su 3089 a xs.
