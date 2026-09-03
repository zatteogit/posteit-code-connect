# La conversione all'auto-layout «CSS Flexbox» (27/08)

Aggiornamento Figma: l'auto-layout diventa flexbox. L'utente converte **una page
per volta** dall'interfaccia e da' il via; qui si fotografa prima, si misura dopo,
e si ripara.

## Perche' non posso convertire io

**Il Plugin API non espone nessuna proprieta' di versione dell'auto-layout.**
Scaricate tutte e 131 le chiavi di un frame auto-layout: niente. Provati
`layoutVersion`, `flexbox`, `usesFlexbox`, `layoutFlexbox`, `cssFlexbox`,
`autoLayoutVersion`, `layoutEngine`, `isFlexbox`, `flexboxEnabled` → tutti
*«no such property … on FRAME node»*; e nel global `figma` niente che contenga
`flex` o `version`. Quindi non posso ne' convertire **ne' leggere quali frame
sono gia' convertiti**.

## La fotografia, e perche' le 200 altezze non bastano

E' la lezione piu' ripetuta di questo repo — *un contenitore congelato al totale
giusto e' l'alibi perfetto* (blocco 2 di `landing`, riga di `card-picture`, footer
di `milano-cortina`). Un cambio di motore rompe **dentro, a totale invariato**.

- `tools/gate/dump_geometria_nodi.js` — per ogni frame di pagina, camminata
  completa dei discendenti (che forza il ricalcolo) e, per ogni nodo, la scatola
  **relativa al frame** al centesimo, ridotta a `n · Σw · Σh · FNV-1a`.
- `tools/gate/confronta_geometria.py` — dice **quali frame** si sono mossi.
- Fotografia «prima» in `scratchpad/ciclo-schermate/geometria/prima/`:
  **200 frame, 85.452 nodi**. Controllo positivo: confrontata con se' stessa,
  200 identici e 0 mossi.

## Cover, Foundations, Action — il primo giro

Cover e Foundations: niente da notare (utente). **Action ha mosso 42 frame su 50
nella sola parte 0, tutti in accorciamento, con Δnodi = 0** — non struttura:
geometria che si e' ristretta.

### La causa: la semantica dello stroke

Prova controllata su una variante di `button/text/default` (scritta, letta,
**ripristinata**):

| stato | scatola | inchiostro |
|---|---|---|
| `OUTSIDE` + `strokesIncludedInLayout: false` (come esce dalla conversione) | **128×50** | 128×50 |
| `INSIDE` + `strokesIncludedInLayout: true` (la ricetta di questo file) | **130×52** | 130×52 |

Cioe': **prima un tratto `OUTSIDE` non incluso nel layout OCCUPAVA scatola, ora
no.** La conversione e' semanticamente corretta lato CSS (un tratto esterno e' un
`outline`, e un `outline` non occupa spazio); a poggiare sul vecchio motore era il
file. La ricetta gia' scritta qui — *`strokeAlign INSIDE` +
`strokesIncludedInLayout: true` **e'** il `border-box`* — e' anche quella fedele:
in CSS `.btn` ha un `border` dentro un documento `border-box` e, huggando in
altezza, rende `contenuto + padding + bordo`.

**196 `wrap` corretti su Action**, e ogni famiglia e' tornata al valore del kit
senza scrivere un solo numero:

| famiglia | prima | dopo | kit |
|---|---|---|---|
| `button/*` `Size=default` | 50 | **52** | 52 |
| `button/*` `Size=xs` | 34 | **36** | 36 |
| `button/icon` | 28 · 50 | **30 · 52** | — |
| chip (`single`, `multiple`, `button-group/chip`) | 33 | **35** | 35,02 |
| `link/lever` | 29,25 | **31,25** | 31,25 |

> **Il valore del kit uscito da se' su cinque famiglie insieme e' la prova che la
> causa era una sola.** `link/lever` da solo basterebbe: il diario dice «portato a
> **31,25**» e la conversione l'aveva riportato a 29,25.

## La riconciliazione, e la leva che NON va usata

Corretti i main, le istanze in pagina prendono il valore nuovo nei **campi** ma
non nella **scatola**, e nessuna LETTURA la smuove (misurato su `a04 — xs`: per
id, senza camminata, 2115; dopo una scrittura di perturbazione **2117**, il kit).

⚠ **Il round-trip `AUTO → FIXED → AUTO` sul sizing e' la leva SBAGLIATA, e ha
prodotto esattamente il difetto che doveva togliere.** Le due scritture
consecutive sullo stesso oggetto, dentro un'istanza, **non sono atomiche**: la
prima passa, la seconda viene scartata **in silenzio**, e la rilettura *nella
stessa call* conferma il valore che non e' stato scritto. Il nodo resta `FIXED`
all'altezza **catturata**, che e' quella di un layout a meta' assestamento:

| dove | nodo | rimasto | il kit dice | costo |
|---|---|---|---|---|
| `cerca — xs`, `landing`, `home`, `brand`, `scheda-default`, `serv-online-pagamenti` | `picture-wrap` | FIXED **359,03** | 187,99 | +171 a pagina, ×3 su `landing` |
| `a02 — xs`, `scheda-default — xs` | `Content` | FIXED **24** | 48 (due righe) | −24: la seconda riga sparisce |

Cioe' **in tutte e due le direzioni**: un contenitore piu' grande del contenuto
(l'alibi) e uno piu' piccolo (che ritaglia una riga di testo).

> **La leva che tiene: perturbare `itemSpacing` di 0,01 e rimetterlo.** Non tocca
> mai un sizing mode, quindi non puo' congelare niente; e se la seconda scrittura
> cadesse, il residuo sarebbe 0,01 — dichiarato, non una scatola bloccata. Provata
> su `login — xs`: 1443 → **1445** (il baseline), `residui: 0`. Su tutte e dieci le
> parti: **~22.200 tocchi, 0 residui**.

> ⚠ **E si saltano i nodi col gap legato a una variabile: scrivere `itemSpacing`
> su un frame dentro un'istanza CANCELLA il legame.** Verificato in prova
> controllata (`VariableID:9197:20990` → `null`). Dove serve comunque, la forma e'
> **salva l'id → perturba → `setBoundVariable('itemSpacing', variabile)`**.

## Il cancello

**200 altezze contro il baseline pre-conversione: 197 tornate, 3 fuori.**

| frame | baseline | ora | Δ |
|---|---|---|---|
| `vol-01 · Vol Accordion — sm` | 1671 | 1669 | −2 |
| `vol-01 · Vol Accordion — md` | 1713 | 1711 | −2 |
| `scheda-default · Scheda prodotto — lg` | 10557,60 | 10555,60 | −2 |

I `wrap` ancora `OUTSIDE/false` di quei frame vengono da **`header` (Navigation)** e
**`box-message/default/medium` (Feedback)** — due page **non ancora convertite**.
La voce si chiude quando l'utente le converte e si applica li' la stessa ricetta.

> **E la prova che il cambio di motore NON e' di file ma di frame**: `banner — xs`
> e' a 1008, cioe' al baseline, e contiene l'header. Se il nuovo motore valesse
> ovunque, il suo `wrap` avrebbe perso 2px come tutti gli altri.

## Card — la ricetta ha funzionato al primo colpo

Undici `wrap` con tratto `OUTSIDE`/`incl=false`, contro i 196 di Action, e sono
**esattamente** i quattro componenti che avevano mosso le schermate:

| set | n | prima | dopo |
|---|---|---|---|
| `comparison/default` | 1 | 272×897 | **272×899** |
| `posteid/data` · CTA | 8 | 291/307×**34** | 293/309×**36** |
| `appointment/office` | 1 | 393×313 | **393×315** |
| `appointment/consultant` | 1 | 393×241 | **393×243** |

Il join si chiude da se': le schermate uscite dal baseline erano `a02` e
`scheda-default` (comparison), `posteid` (posteid/data) e `appuntamenti-home`
(appointment) — **nessun'altra**. Riconciliate col solo `itemSpacing` (16+4 frame,
3.581 tocchi, **0 residui**), sono tornate tutte al valore di prima; `a02 — xs`
e `scheda-default — xs` con un salto di **+26**, cioe' i −2 del bordo piu' i −24
della prima voce di ogni card comparison, che a 32 invece di 56 perdeva la
seconda riga.

**Cancello: somma delle 200 altezze 555.624,4053 contro un baseline di
555.630,4052 → Δ −6,00 esatti**, cioe' i tre residui gia' noti e nient'altro.

> **Undici bersagli invece di centonovantasei, e il conto era prevedibile prima
> di misurare**: su Action vive la famiglia dei bottoni, che sta ovunque; su Card
> il tratto `OUTSIDE` ce l'hanno solo i quattro componenti che disegnano un bordo
> proprio. *La taglia della riparazione non dipende dalla page: dipende da quanti
> nodi di quella page dipingono un bordo su una scatola che hugga.*

## Containment — immune, e la ragione e' scritta in CLAUDE.md

**Otto** `wrap` con tratto `OUTSIDE`, e **nessuna delle 200 bande si e' mossa**:
somma 555.624,4053, cioe' Δ −6,00 esatti, i tre residui gia' noti e nient'altro.
Riconciliazione di controllo sulle cinque schermate che consumano i componenti
toccati (`documentale`, `bacheca`, `bacheca-messaggio`, `conti`, `carte`):
**1.720 tocchi, 0 mossi, 0 residui** — non c'era niente di stantio.

Gli otto sono **materiale di tavola autorato su Containment** (i tre bottoni
`Actions` del tile, il `.btn-xs` «Nascondi saldi», i quattro `button/download*`
delle voci file), non nodi dentro le main che le pagine consumano. Corretti lo
stesso: 28 → **30**, 34 → **36**, gli stessi valori a cui e' tornata Action.

> **Containment era immune perche' la ricetta della superficie era gia' quella
> giusta.** Il giro dell'08/08 aveva portato **88 pannelli** a
> `strokeAlign INSIDE` + `strokesIncludedInLayout: true`, che *e'* il
> `border-box`: quei nodi non poggiavano sul vecchio motore, quindi il cambio non
> li tocca. Il conto per page non misura la sua complessita' — misura **quanti
> suoi nodi dipingevano un bordo con la ricetta sbagliata**. Action ne aveva 196
> perche' i bottoni non erano mai stati portati alla ricetta; Card 11; Containment
> 8, e tutti fuori dalle main.

## Data display — quattro nodi, e la tabella non si tocca

**Quattro** `wrap` con tratto `OUTSIDE`, tutti lo stesso bottone «Scarica» di
`.building-blocks/list/item` (`family=applfunction`): 140×**34** → 142×**36**.
Cancello invariato — somma 555.624,4053, Δ **−6,00** esatti — e riconciliazione
di controllo su `documentale`, `bacheca-messaggio`, `profilo`, `glossario`:
**1.225 tocchi, 0 mossi, 0 residui**.

> ⚠ **E qui la ricetta ha un'eccezione che il file dichiara gia'.** Le celle di
> tabella sono **`INSIDE` + `strokesIncludedInLayout: FALSE` di proposito**: una
> tabella `border-collapse: collapse` e' asimmetrica — il filetto aggiunge
> all'ALTEZZA della riga e non toglie nulla alla LARGHEZZA della cella, perche' i
> filetti verticali sono condivisi col vicino — e con `true` su entrambi gli assi
> la cella perdeva **mezzo pixel** e l'intestazione andava a capo (giro
> `approfondimento`). Il censimento non le tocca perche' cerca `OUTSIDE`, e il
> motivo per cui restano corrette e' che un tratto `INSIDE` non ha mai occupato
> scatola: il cambio di motore non le riguarda. *Non allargare il predicato a
> «tutti i tratti non inclusi nel layout»: prenderebbe le 38 celle e romperebbe
> `approfondimento`.*

## Feedback — ventuno nodi, e i residui si separano in due cause

**Ventuno** `wrap` con tratto `OUTSIDE`: sedici bottoni dentro `box-message`
(141/113×**34** → 143/115×**36**) e **i quattro pannelli** di
`box-message/default/large`, che sono passati da 585×**216** a 585×**220** — +4,
cioe' 2 del proprio bordo piu' 2 del bottone che contengono. La `width` non si
muove perche' il pannello e' `FILL`.

Costo sulle pagine: `form-01 — xs` e `vol-01 — xs` erano scese di 2; riconciliate
(20 frame, 3.477 tocchi, **0 residui**) sono tornate al baseline. **Somma
555.624,4053, Δ −6,00** — di nuovo i tre residui e nient'altro.

> **E ora i tre si separano in due cause diverse, misurate.** Interrogati i tratti
> `OUTSIDE` rimasti dentro ciascuno:
> · `vol-01 — sm` e `vol-01 — md` ne hanno ancora due ciascuno, e vengono **tutti
>   da `header` (page Navigation)**: si chiudono quando converti quella.
> · `scheda-default — lg` ne ha **zero**, e resta comunque a −2. Header (108) e
>   footer (597) coincidono con tre altre pagine lg che sono al baseline, quindi il
>   difetto e' dentro `main` (9850,6). Riconciliato anche sui 186 nodi col gap
>   legato, ripristinando il legame: **non si muove, quindi non e' stantio.**
>   Voce aperta a se', non piu' «aspetta Navigation».

> **Un residuo che si comporta come un altro non e' lo stesso residuo.** Per tre
> giri i tre −2 sono stati trattati come un blocco perche' avevano lo stesso
> numero; a separarli e' bastato chiedere *da dove viene il tratto* invece di
> *quanto vale il delta*.

## Navigation — chiude vol-01, e il terzo residuo cambia natura

**Quarantatre** `wrap` con tratto `OUTSIDE`, tutti dentro `header` o autorati
sulla page: 24×**28** → 26×**30** (×27), 116×34 → 118×36 (×4), 98×34 → 100×36
(×5), 118×36 → 120×38 (×5), 82×36 → 84×38 (×2).

**`vol-01 — sm` e `vol-01 — md` sono tornate al baseline** (1671 e 1713), come la
previsione diceva. Somma **555.628,4053, Δ −2,00**.

> ⚠ **La propagazione dopo una correzione di main puo' chiedere una chiamata in
> piu', e nel frattempo la misura mente.** Subito dopo il fix, `vol-01` risultava
> ancora a −2 e la riconciliazione riportava **0 mossi**; il nodo colpevole,
> trovato col diff `md` contro `lg` (il kit li da' **identici**, 1713,9063 tutti e
> due), era un `button/default` a **34 contro 36**. Una chiamata dopo lo stesso
> nodo leggeva 36 su entrambe le bande e le due pagine erano al valore giusto,
> **senza che avessi scritto niente**. E' la lezione gia' scritta per il
> fotogramma, in forma di protocollo: *dopo aver corretto una main, la verifica va
> fatta in una chiamata SUCCESSIVA a quella che ripara.*

> **E il diff fra due bande che il kit dichiara uguali e' il rilevatore piu'
> economico che ci sia.** Non serve il kit nodo per nodo: basta camminare le due
> bande in parallelo con lo stesso percorso di indici e cercare dove divergono. Ha
> nominato il bottone in un colpo, alla profondita' 4 di `panel-body`.

### Il terzo residuo NON e' della conversione

`scheda-default — lg` resta a **−2** e ha **zero** tratti `OUTSIDE`; header (108)
e footer (597) coincidono con tre altre pagine `lg` al baseline; riconciliata anche
sui nodi col gap legato, non si muove. La firma di geometria contro la fotografia
«prima» dice un'altra cosa:

| | nodi ora | nodi prima | Δ |
|---|---|---|---|
| xs | 2543 | 2543 | **0** |
| sm | 2560 | 2560 | **0** |
| md | 2661 | 2661 | **0** |
| **lg** | **2658** | **2662** | **−4** |

**Quattro nodi sono spariti da quella sola banda** (Σh −185,02, Σw −337), mentre
le altre tre sono identiche alla cifra. Un cambio di motore non rimuove nodi: e'
una modifica di contenuto su quel frame, non un difetto della conversione. Voce
aperta, con la misura.

## Overlay — dodici nodi, zero effetto sulle pagine

**Dodici** `wrap` con tratto `OUTSIDE`, tutti bottoni dentro `Modal`:
93/156×**50** → 95/158×**52**. Somma invariata a **555.628,4053, Δ −2,00**: le
pagine d'esempio non montano `Modal`, quindi la conversione di questa page non
poteva costare niente — ed e' quello che il cancello dice.

> ⚠ **`OUTSIDE` + `strokesIncludedInLayout: TRUE` non occupa scatola.** E' una
> combinazione che compare solo qui — dodici frame `button/default/on-light` che
> avvolgono i wrap, con un tratto bianco 1px legato a variabile — e la prova e'
> diretta: prima della correzione huggavano un figlio da 50 e misuravano **50**;
> dopo huggano un figlio da 52 e misurano **52**, non 54. Quindi il flag conta
> solo per `INSIDE` (e `CENTER`), e la ricetta di questo file — *`INSIDE` +
> `strokesIncludedInLayout: true` **e'** il `border-box`* — non ha un gemello
> speculare dal lato esterno. Chi legge `incl=true` e ne deduce «occupa» sbaglia
> in un caso su due.

## Chiusura — il censimento finale, e i due superstiti sono giusti

Le page rimanenti (Input, Section, Layout, Asset, `.backup`) non avevano niente
da convertire. Censimento su **tutte e 18 le page**, tratti `OUTSIDE` su FRAME:

| | `OUTSIDE`/`incl=false` | `OUTSIDE`/`incl=true` |
|---|---|---|
| Cover · Action · Card · Containment · Data display · Feedback · Input · Navigation · Section · Layout · Asset · Pagine di esempio | **0** | 0 |
| Overlay | 0 | 12 (i frame che avvolgono i bottoni di `Modal`) |
| **Foundations** | **2** | 0 |

> **E i due superstiti sono esattamente i due nodi in cui `OUTSIDE` +
> `incl=false` e' la semantica GIUSTA**: stanno nella sezione **Focus**, e sono
> `bottone 140×44` e `distacco bianco 142×46` — i due campioni che mostrano
> l'anello di fuoco. In CSS un `outline` **non occupa spazio**, quindi li' il
> comportamento nuovo del motore e' quello fedele e non c'e' niente da correggere.
> *Il censimento si chiude con due eccezioni che non sono eccezioni.*

**Conto della riparazione**: 196 (Action) + 11 (Card) + 8 (Containment) +
4 (Data display) + 21 (Feedback) + 43 (Navigation) + 12 (Overlay) = **295 `wrap`**
portati alla ricetta `INSIDE` + `strokesIncludedInLayout: true`.

**Cancello finale**: **200 bande su 200 al baseline** — somma **555.630,4053**
contro 555.630,4052, **Δ 0,0001**. (Ci e' voluta una correzione in piu': v. il
paragrafo sui «quattro nodi spariti», che erano miei.)

### Che cosa e' migliorato, e che cosa no — detto con precisione

**Le misure non sono migliorate: sono tornate dov'erano.** Il baseline era gia'
il valore del kit su 197 bande su 200, e la riparazione lo ha ripristinato. Chi
si aspetta un guadagno di fedelta' *dimensionale* da questo giro non lo trova, e
sarebbe strano il contrario.

**Quello che e' migliorato e' il MODELLO, e non e' poco.** Prima il numero giusto
usciva da un comportamento del vecchio motore — un tratto disegnato **fuori** dal
box che pero' veniva contato nel box. In CSS un `border` sta **dentro** il border
box, il fondo ci passa sotto (`background-clip: border-box`) e l'elemento hugga a
`contenuto + padding + bordo`: cioe' esattamente `INSIDE` +
`strokesIncludedInLayout: true`, che e' la ricetta che questo file aveva gia'
scritto per i pannelli nell'agosto e che **295 nodi non seguivano**. Ora la
seguono tutti.

Conseguenze concrete, non teoriche:
- **il fondo arriva sotto il bordo**, come in CSS. Prima il fill copriva 50 e il
  bordo era un anello in piu' fuori; ora il fill copre 52 e il bordo ci sta
  dentro. Sui bottoni pieni non cambia nulla, sui contornati cambia dove finisce
  il bianco;
- **il raggio non e' piu' gonfiato di 1px.** Un tratto `OUTSIDE` su una pillola di
  raggio 30 disegna un anello di raggio **31**; `INSIDE` lo disegna a 30, che e'
  il valore del kit;
- **la ricetta e' unica.** Pannelli, card, bottoni, chip e link ora si stilano
  tutti allo stesso modo, che era gia' la regola scritta e non era vera.

*Il guadagno e' che il numero giusto adesso viene dal meccanismo giusto.* Fino a
ieri quei 295 nodi rendevano bene per una ragione che non esiste piu': se la
conversione non fosse arrivata, il difetto sarebbe rimasto invisibile e il primo
che avesse toccato un padding avrebbe avuto un risultato incomprensibile.

### I quattro nodi «spariti»: non erano cancellati, ed ero stato io

`scheda-default — lg` e' tornata a **10557,5996** e il conteggio nodi delle
quattro bande combacia con la fotografia alla cifra (2543 · 2560 · 2661 ·
**2662**). **Cancello finale: 200 su 200 al baseline, somma 555.630,4053 contro
555.630,4052 → Δ 0,0001.**

Il colpevole era **un `wrap` con `visible: false`** — il bottone «Scopri di piu»
di una `main-pills`, spento. E l'ha spento **la mia stessa leva di prova**: fra i
tentativi di sciogliere la geometria stantia avevo provato
`n.visible = false; n.visible = true` sui tre frame residui, e **la seconda
scrittura e' caduta** — la stessa non-atomicita' che aveva lasciato dei nodi
`FIXED`. Su un frame di 2662 nodi, un bottone spento vale −2 di pagina.

> ⚠ **`figma.skipInvisibleInstanceChildren` vale `true` per DEFAULT in questo
> runtime, non `false` come dice la documentazione.** E' questo che ha reso il
> difetto irriconoscibile: il censimento della geometria non setta il flag,
> quindi il sottoalbero spento **spariva dal conteggio** e la firma diceva
> «quattro nodi in meno» — cioe' *cancellati*, che e' una diagnosi diversa e
> manda a cercare un'altra cosa. Con `skipInvisibleInstanceChildren = false` il
> nodo c'e', ed e' `visible: false`.

> **Tre levasu tre hanno la stessa non-atomicita', e la lezione e' una sola: in
> un'istanza, due scritture consecutive sulla stessa proprieta' non sono
> garantite.** Round-trip del sizing → nodo lasciato `FIXED`; round-trip di
> `visible` → nodo lasciato **spento**; round-trip di `itemSpacing` → l'unico che
> ha retto (0 residui su ~22.000 tocchi), e non per fortuna: e' l'unica delle tre
> in cui **il valore di ritorno e' un numero che si puo' RILEGGERE e confrontare**,
> mentre `FIXED`/`AUTO` e `true`/`false` si rileggono stantii nella stessa call.
> *Se una leva di perturbazione non ha una verifica leggibile, non e' una leva: e'
> una scommessa.*

> **E la firma «un nodo sparito» va sempre letta due volte.** La prima diagnosi —
> «quattro nodi cancellati, non e' la conversione» — era giusta nella conclusione
> (non era la conversione) e sbagliata nella causa (non erano cancellati), e mi
> ha fatto chiudere il giro attribuendo a un altro autore una cosa mia.

## Ricetta per la prossima page che converti

1. `dump_geometria_nodi.js` × 4 (o le 200 altezze) **prima**, se la fotografia e'
   vecchia — una base scritta prima di altre scritture non e' una base;
2. converti;
3. censisci i `wrap` con un tratto **`OUTSIDE` + `incl=false`** su quella page e
   portali a **`INSIDE` + `incl=true`**, verificando che ogni famiglia torni al
   valore del kit;
4. `riconcilia_geometria.js` × 10 (leva `itemSpacing`);
5. cancello: 200 altezze contro `scratchpad/ciclo-schermate/grezzo/parti/`.
