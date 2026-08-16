# `display-pop` sta sul BLOCCO, non sulla pagina (15/08)

Giro di sistema, deciso dall'utente («ok aggressivo»). Non è di una schermata: tocca tutte
e 50, e ha sbloccato `cerca-risultati` (Σ 14 → **4**, cioè −1 alle quattro bande, un residuo
solo e già nominato).

**Cancello: 17 schermate chiuse su 17 ferme.** Σ|Δ| sulle 49 pagine 80.494,80 → 81.044,75.

## Il fatto del kit

`display-pop` è una classe del **blocco** `main > .content`, mai del `<body>`.
Censimento sulle 50 pagine (`tools/gate/`… no: `scratchpad/display-pop-per-blocco.json`,
prodotto leggendo i soli `<div class="content …">` **dentro `<main>`** — fuori da `main` la
stessa classe veste testata e piede, ed è per questo che il primo conteggio dava 457 blocchi
invece di 213):

| | |
|---|---|
| blocchi `main > .content` | **213** |
| con `display-pop` | **122** |
| pagine con TUTTI i blocchi pop | 18 |
| pagine con NESSUNO | 4 (`banner`, `bacheca-messaggio`, `milano-cortina`, `login`) |
| pagine **miste** | **28** |

E il `pop` cambia due cose diverse, che il kit dichiara in due regole vicine e **non**
equivalenti (`core.css:14374-14400`, dentro `@media (min-width: 1200px)`):

- `/* Pop - cross */` → `.content-heading { 1.75rem / 2.625rem / 0.19px }` — **senza
  `.display-pop` davanti**, cioè incondizionata;
- `/* Pop generic */` → `.display-pop *:is(.panel-cards-detailed, …, .main-pills) h2, … .h2`
  — **condizionata**.

Misurato dal DOM su `cerca-risultati` a 1200: `.content-heading` è 28/42 **sia** nel blocco
pop **sia** in quello non-pop; `.h2.cards-text-heading` è 28/42 nel pop e **24/36** fuori.

## Lo stato di Figma prima

| | |
|---|---|
| frame di pagina che pinnano `Typography Variant = pop` | **120** |
| che pinnano `default` (ridondante: è il modo di default della collection) | 32 |
| senza pin (la forma giusta) | 44 |
| blocchi che pinnano `pop` | 122 su 213×4 |

I pin **sui blocchi erano già quasi giusti** — 28 pagine su 49 coincidevano voce per voce col
kit. Il difetto era il pin **di pagina**, che non ha corrispettivo nel kit e che faceva
rendere `pop` anche i 91 blocchi che il kit lascia normali.

## Cosa è stato fatto

1. **Rampa «cross»** — tre variabili per modo in `Responsive`
   (`component/section/heading/{font-size,line-height,letter-spacing}` = 24·24·24·**28** /
   36·36·36·**42** / 0,16·0,16·0,16·**0,19**, tutte alias di primitivi già esistenti) e lo
   stile **`component/section/heading`** che le lega. Ancora e ragione nelle descrizioni.
2. **192 TEXT** portati sul nuovo stile.
3. **200 pin di blocco accesi** (50 blocchi × 4 bande) e 4 spenti (`bacheca-messaggio`, che
   nel kit non ha nessun blocco pop).
4. **152 pin di pagina tolti** — tutti e 196 i frame sono ora senza pin, e rendono al modo
   `default` della collection.
5. **Riallineamento per TESTO** dei `.content-heading` (26 messi, 12 tolti), che ha chiuso
   il residuo lasciato dal passo 2.

## Le cose che valgono oltre questo giro

> **Un pin che non ha corrispettivo nel kit non si corregge: si toglie.** I 120 `pop` di
> pagina non erano «sbagliati per 91 blocchi e giusti per 122»: erano un carrier che nel kit
> non esiste. Finché esisteva, ogni blocco nuovo nasceva pop per eredità e nessuno se ne
> accorgeva.

> **Il selettore per NOME e quello per TESTO sbagliano in direzioni opposte, e serve
> l'unione.** Cercando i nodi chiamati `content-heading` ne ho trovati 192 e ne ho mancati
> tutti quelli che su altre pagine si chiamano diversamente — `assistenza-home` ne dichiarava
> **zero** e ne ha quattro. Cercandoli per testo ho preso quelli mancanti ma ne ho demoliti
> tre che portano contenuto segnaposto diverso da quello del kit. La prova che il nome non
> basta è arrivata dalla misura: `assistenza-home` (chiusa) è scesa di 18px a lg, e i 18px
> erano esattamente le sue quattro intestazioni non trovate.

> **Il nome di un nodo non è un'ancora.** Su `cerca-risultati` il TEXT si chiama
> `h2.content-heading` e nel kit quell'`h2` **non ha nessuna classe**: renderlo 28/42 a lg
> valeva +6. È il difetto che teneva la schermata a +11 a lg, e nessun censimento sui valori
> poteva vederlo — il nome del nodo *dichiarava* l'ancora sbagliata.

> **Tre stili vicini e nessuno giusto.** `heading/medium` è pop-condizionato (giusto per le
> card, sbagliato per `.content-heading` fuori dal pop); `heading/large` è 28/42 **costante**
> (giusto a lg, sbagliato di 4/6 alle altre tre bande); e nello stesso set di pagine
> convivevano tutti e due — `a01 lg` con `heading/large` e `a01 sm` con `heading/medium`,
> stessa intestazione. **L'incoerenza fra bande della stessa pagina è il rilevatore**, e non
> chiede il kit.

> **Un movimento a lg dove nessun valore è cambiato è geometria stantia, per costruzione.**
> A lg `heading/large` e la rampa cross danno lo stesso 28/42/0,19: quindi i −68 di `brand` e
> i −24 di `gamma` a lg **non possono** essere la correzione. Sono lo scioglimento di scatole
> vecchie che la scrittura ha costretto a ricalcolarsi. Il conto torna alla cifra: movimento
> atteso 36 intestazioni × 3 bande × −6 = **−648**, osservato −320, residuo **+328**, tutto
> su `brand` (+376) e `gamma` (−48).

> **Un `use_figma` andato in timeout PUÒ aver applicato tutto.** Due volte in questo giro: la
> scrittura era completa e a mancare era solo la risposta. Rileggere lo stato prima di
> ri-eseguire, e scrivere passate **idempotenti** — la seconda corsa ha risposto `0 messi,
> 0 tolti`, che è il modo in cui una passata dichiara di aver già finito.

> **Σ che sale non è una regressione se le chiuse non si muovono.** +550 su 49 pagine, e sono
> tutte pagine già molto *sotto* il kit (`myposte-index` −1214 a xs, `scheda-default` −6091):
> rimpicciolire correttamente un titolo le allontana dal numero e le avvicina al kit.

## Aperte, nominate qui

- **`.h4.content-heading`** (solo `profilo`) è una **quarta** rampa: 20/28 · 20 · 20 ·
  **28/42/0,19**. In Figma quei 4 nodi portano `heading/large`, cioè 28/42 costante: sbagliati
  di 8/14 a xs·sm·md. Saltati apposta dalla passata, con la ragione in chiaro.
- **Tre pagine hanno in Figma meno blocchi del kit**: `cerca` 3 su 4 (il mancante è
  `content mb-3 sr-only`, invisibile: **non è un difetto**), `landing` e `premium` 10 su 11
  (manca un `content content-multiwrap`; la mappa dei pin è stata ricostruita per nome e
  risultava già corretta).
- **Contenuto segnaposto divergente** dove il testo di Figma non è quello del kit: `a02`
  («L'offerta» contro «Scegli l'opzione»), `landing`/`premium` («Main pills Lead», «Scopri di
  più»). Tutte dentro blocchi pop, quindi **oggi inerti** — ma sono la ragione per cui il
  join per testo non può essere l'unico.
- **`brand`** ha lasciato +366 a sm di geometria stantia sciolta. Non è un difetto nuovo: è
  quello vecchio che è diventato visibile.

## Correzione al censimento (16/08): un blocco commentato non è un blocco

Andando a costruire il blocco che «mancava» a `landing` (10 in Figma contro 11 nel kit) si è
scoperto che **a sbagliare era il censimento, non Figma**: il kit commenta via interi blocchi,
e il primo conteggio li contava.

| | prima | dopo |
|---|---|---|
| blocchi `main > .content` | 213 | **210** |
| di cui pop | 122 | **121** |
| pagine che cambiano | — | `home` 10→9, `landing` 11→10, `premium` 11→10 |

Con il conteggio giusto, **`landing` e `premium` combaciano con Figma voce per voce**. Resta
`home`: il kit ne rende **9**, Figma ne ha **10** — quello in più è
`content (Servizi in evidenza)`, che nel kit è dentro `<!-- ... -->` (`content display-pop mb-0`).

Il censimento è ora uno strumento, `tools/gate/censimento_display_pop.py`, con le due trappole
scritte in testa: `.content` veste anche testata e piede (fuori da `<main>`), e i commenti vanno
tolti **risparmiando la direttiva SSI**, che è a sua volta un commento (`<!--#include ... -->`).

> **La firma di un censimento sbagliato è che accusa il file di un difetto che il file non ha.**
> «Figma ha 10 blocchi e il kit 11» sembrava una lacuna da colmare, e stavo per costruire un
> blocco che nel kit non si rende. Il controllo che l'ha smentito non è stato rileggere il
> markup — che il blocco ce l'ha — ma **contare i figli di `<main>` nel DOM**: 10, non 11.
> *Fra il markup e il DOM, su una domanda di presenza, ha ragione il DOM.*

> **Nessun pin sbagliato ne è uscito, e vale la pena dire perché**: sulle tre pagine sfasate la
> regola applicata era «accendi il blocco 0» (`home`) o «già corretta» (`landing`, `premium`),
> e la verifica era stata fatta **per nome** e non per indice. La verifica per nome ha
> assorbito l'errore del censimento senza saperlo.

**E 20 dei 78 `.content-heading` elencati erano dentro i commenti** — «Lorem ipsum title» su
tutte e undici le concept, gamma e menu, più due su `scheda-default`. Anche qui nessuna
scrittura sbagliata: erano voci della lista che nessun nodo Figma ha mai eguagliato.

⚠ **Aperta, da decidere**: `home`, `landing` e `premium` hanno in Figma **un blocco che il kit
commenta via**. La regola bidirezionale direbbe di eliminarlo, e l'ancora è morta (un blocco
commentato non si rende in nessuno stato); ma è contenuto di pagina su tre pagine grosse, e
`home` perderebbe 234px per banda. Non è una correzione da fare in silenzio.

### E il blocco «in più» non esiste: era un blocco del kit modellato in due (16/08)

Prima di cancellarlo l'ho aperto, ed era la cosa sbagliata da cancellare.

Il kit di `home` ha **un solo** blocco fra l'hero e il mosaico — `<div class="content">`,
righe 63-220 — e dentro ci stanno **sia la barra di ricerca** (`<search>`, riga 79) **sia le
card «Servizi in evidenza»**. Figma lo modella come **due** blocchi consecutivi,
`content (Cerca spedizioni)` e `content (Servizi in evidenza)`. Non è contenuto di troppo: è
un blocco del kit spezzato in due.

E il blocco che il kit **commenta** (`content display-pop mb-0`, una sola `h2.content-heading`
«In primo piano») **in Figma non c'è affatto**: non c'era niente da eliminare nemmeno lì.

Quello che invece era un difetto vero, e che si vede solo dopo aver rifatto la mappa: il kit
dà a quel blocco `class="content"` **senza `display-pop`**, e Figma lo pinnava `pop`. Tolto
sulle quattro bande. Effetto sulle altezze: **zero** — perché l'unica cosa pop-sensibile che
conteneva era la sua intestazione, che dal giro precedente porta la rampa **cross**, che il
pop non lo guarda. *Un pin inerte non è un pin innocuo: è quello che nessuna misura può
trovare.*

> **«Figma ha un blocco in più» e «Figma spezza un blocco in due» producono lo stesso
> conteggio e chiedono due azioni opposte.** Il conteggio non discrimina; a discriminare è
> stato guardare **dentro** i due blocchi (uno ha `abstract/search`, l'altro `Card/bg/default`)
> e cercare nel markup **la riga** dove il blocco del kit si apre e si chiude. Contare è
> l'ultima cosa da fare, non la prima.

⚠ Resta aperta, e ora è un'altra voce: **`home` modella un blocco del kit come due**, e il
testo del primo («Cosa stai cercando?») nel kit non compare su `home` — è di `cerca`. Fondere i
due blocchi è un lavoro di composizione, da fare nel giro della schermata `home` (Σ 9859).

### Il «contenuto segnaposto divergente» era una sola pagina (16/08)

Chiusa l'ultima delle tre voci aperte, e anche questa si è ridotta misurando.

- **`a02`**: divergenza vera. Il kit dà `h2.content-heading` = «**Scegli l'opzione**»
  (`scheda-concept-a02-elenco-np.shtml`), Figma diceva «L'offerta» come le altre dieci concept.
  Corretto sulle quattro bande e rimessa la rampa **cross**, che il join per testo gli aveva
  tolto proprio perché il testo non combaciava. Altezze: **invariate** (il titolo sta su una
  riga in entrambi i casi).
- **`landing` e `premium`**: **nessuna divergenza**. «Main pills Lead» e «Scopri di più» sono
  esattamente il testo del kit — ma lì il kit ha un `<h2>` **senza nessuna classe**, non un
  `.content-heading`. Il join per testo li aveva riportati a `heading/medium`, ed era la cosa
  giusta: dentro un blocco pop quello stile rende quel che rende il kit. A mentire era **solo
  il nome del nodo**, rinominato sui 16 (2 nodi × 2 pagine × 4 bande).

> **Una voce di backlog nata da un join eredita i difetti del join.** «Contenuto segnaposto
> divergente su `a02`, `landing`, `premium`» sembrava una lista di tre pagine da riportare al
> kit: erano una pagina con un testo sbagliato e due con un **nome di nodo** sbagliato, cioè
> due difetti di natura diversa che il join non sa distinguere perché guarda una cosa sola.
