# La sagoma `content-pattern` — segnalazione del 13/08, chiusa il 14/08

## Cosa era stato segnalato

> «manca la **sagoma** `content-pattern` — l'onda azzurra 120px che nel kit sborda
> **sotto** la fascia (`::after`, `bottom:-120px`, `bg-pattern-cyan-0{1,2}.png`
> 3300×800) e su cui la card si appoggia. In Figma **non esiste su nessuna delle 4
> pagine e nessuna banda**.»

## Cosa ho trovato

**La segnalazione era già stata chiusa da una sessione successiva, e non se n'era
accorto nessuno.** `.atom/content-pattern` (13803:5119) esiste, i tre `abstract/*`
lo espongono col booleano `content-pattern`, e sulle pagine d'esempio la sagoma è
accesa.

> **Una segnalazione aperta va riletta come qualunque altra fotografia.** Stavo per
> costruire una cosa che c'era già: il primo passo utile non è stato disegnare, è
> stato censire lo stato delle 58 istanze con quella property.

Stato misurato sulle 58 istanze delle pagine d'esempio, contro il kit:

| pagina | kit | Figma | esito |
|---|---|---|---|
| `assistenza-recupero-credenziali` | `pattern-01`, non-reverse | on a sm·md·lg, **off a xs** | ✅ esatto |
| `form-02` | `pattern-02`, non-reverse | on a sm·md·lg, **off a xs** | ✅ esatto |
| `myposte/index` | `pattern-01`, **mode-reverse** | on a tutte e 4 | ⚠ sagoma sbagliata |
| `myposte/profilo` | `pattern-01`, **mode-reverse** | on a sm·md·lg | ⚠ sagoma sbagliata |

Il taglio a xs non è una dimenticanza ed è la parte che si sbaglia:
`#content-abstract.concept-app**:not(.mode-reverse)**::after { background-image: none
!important }` (core.css:12892). La sagoma si spegne a xs **solo per le non-reverse** —
per le reverse a xs il kit rende, e rende un'altra cosa ancora.

## La verifica che serviva davvero

La property `true` non prova niente: prova che qualcuno l'ha impostata. Il nodo
`content-pattern ::after` misura 1200×120 con dentro il rettangolo
`bg-pattern-cyan-01` 3300×800 a `y = −680` e il genitore che ritaglia — cioè
`−680 + 800 = 120`, esattamente le ultime 120 righe del PNG, che è
`background-position: center bottom`. Il meccanismo combacia col kit.

> **Uno screenshot al 40% non è una verifica di presenza.** La sagoma sembrava
> assente: la banda finiva piatta. È azzurro chiarissimo su bianco, e a quella scala
> sparisce. Al 100% sul solo nodo si vede. Stavo per dichiarare mancante una cosa
> renderizzata — l'errore opposto a quello che stavo cercando.

## Il residuo, misurato

Le due pagine `mode-reverse` disegnavano la sagoma **non-reverse**. Sonda su
`myposte/index.shtml` a 375·768·992·1200 (`tools/gate/sonda_asse.mjs`):

| | xs | sm | md | lg |
|---|---|---|---|---|
| fascia | 375×**300** | 768×**300** | 992×**226** | 1200×**230** |
| fondo | `#f2f8ff` | `#f2f8ff` | `#f2f8ff` | `#f2f8ff` |
| `::after` | **412,5×100**, raggio `0/0/206,25/206,25` | 768×**28**, raggio 0 | 992×**28** | 1200×**28** |
| `::before` | **412,5×100**, stesso raggio | — | — | — |

Cioè: da sm un **filetto bianco alto 28** dentro il bordo basso
(`background-position: top center`, `bg-pattern-content-01-white.png`), e a xs **due
mezze ellissi** cui la `box-shadow` bianca dà l'unica resa — la stessa tecnica
dell'ellisse di Concept A, dove leggere i numeri dell'elemento descrive con
precisione una figura che non c'è.

**Non è una variante di `.atom/content-pattern`: è un secondo componente.** Onda
azzurra 120 sporgente contro filetto bianco 28 rientrante non condividono niente
tranne il nome della classe.

## Cosa ho fatto — e l'errore che ho fatto per strada

Ho spento la sagoma sulle 7 istanze delle due pagine reverse, con la ragione giusta:
disegnavano un'onda azzurra alta 120 e sporgente dove il kit rende un filetto bianco
alto 28, e una forma plausibile ma sbagliata **nasconde** la lacuna mentre una
dichiarata la tiene visibile.

**Ma una delle sette era giusta, e l'ho spenta lo stesso.** Andando a costruire il
gemello ho trovato che esisteva già, per metà: dentro `abstract/my-poste`, variante
`breakpoint=xs`, c'è un **VECTOR bianco 704×100** chiamato
`mode-reverse ::before + ::after (sagoma bianca, xs) — calcolata su banda 414`,
legato alla property `content-pattern`. Cioè a xs la sagoma reverse era modellata, ed
era corretta. Riaccesa.

> **Ho agito su una property e ho giudicato una famiglia.** Le quattro istanze di
> `index` avevano tutte lo stesso valore `true` e la stessa property, quindi
> sembravano la stessa cosa; ma il NODO che quella property governa è diverso per
> banda — a xs il vettore, da sm l'istanza dell'onda. Contare i consumatori di una
> property non dice cosa disegnano: **la property è una, il disegno è quattro.** È lo
> stesso errore delle «191 istanze» dell'atto 24, in forma nuova.

## Lo stato esatto, dopo la correzione

| | xs | sm · md · lg |
|---|---|---|
| `abstract/my-poste` (index) | ✅ VECTOR bianco, acceso — **niente manca** | ⚠ istanza dell'onda azzurra = sagoma sbagliata, spenta |
| `abstract/default-12col` (profilo) | ✗ nessun nodo reverse: non può mostrarla | ⚠ onda azzurra, spenta |

**Manca una cosa sola**: il filetto bianco alto 28 per sm·md·lg
(`background-position: top center`, asset `bg-pattern-content-01-white.png`, che nel
file **non c'è** e va portato dentro). E `profilo` è modellata con il componente
sbagliato — `default-12col` non ha nessun nodo reverse, quindi per quella pagina non
è un valore da cambiare ma un componente da sostituire.

Lo spec sta nella descrizione di `.atom/content-pattern`: costruire il filetto e
riaccendere le tre bande è un lavoro corto e già istruito.


---

## Chiusura (15/08): il filetto costruito

Costruito **`.atom/content-pattern/reverse`** (`14014:5341`) e istanziato nelle tre
varianti `sm·md·lg` di `abstract/my-poste`, al posto dell'onda azzurra. Le quattro
istanze di `index` sulle pagine d'esempio sono riaccese.

Geometria verificata in chiamata pulita, banda per banda:

| variante | banda | nodo | alt. | distanza dal fondo |
|---|---|---|---|---|
| xs | 312 | VECTOR bianco | 100 | **−56** (sporge, = la `box-shadow`) |
| sm | 308 | istanza filetto | 28 | 0 (dentro il bordo) |
| md | 228 | istanza filetto | 28 | 0 |
| lg | 228 | istanza filetto | 28 | 0 |

**Un componente solo, e un solo caricamento.** Il filetto poteva essere un rettangolo
per variante, e sarebbero stati tre upload dell'immagine; farne un componente
istanziato tre volte è la stessa struttura che il file già usa per l'onda, e riduce
l'asset a uno. La costruzione è speculare: box alto 28 che ritaglia, dentro il PNG
`bg-pattern-content-01-white.png` **3300×100** a grandezza naturale ancorato in ALTO
e centrato (`background-position: top center`) — se ne vedono le prime 28 righe,
mentre l'onda mostra le ultime 120 di un 3300×800 ancorato in basso.

> **Bianco su `#F2F8FF` non si vede in uno screenshot ridotto.** Ho dovuto guardare il
> solo nodo al 200% per confermare che rendesse — la seconda volta in due giorni che
> questa sagoma sembra assente per una questione di scala e non di esistenza. Vale
> come regola per tutta la famiglia: **queste forme non si verificano a colpo d'occhio
> sulla pagina, si verificano sul nodo.**

Il PNG è entrato con `upload_assets` + POST, non con `createImageAsync` — che da
`use_figma` non è disponibile.

### Cosa resta, e non è più una lacuna di disegno

`myposte/profilo` è modellata con `abstract/default-12col`, che non ha **nessun** nodo
reverse: né il vettore di xs né il filetto. Non è un valore da cambiare né un asset da
caricare — è il componente sbagliato per quella pagina. O `profilo` passa a
`abstract/my-poste`, o le serve un componente proprio che sia reverse-aware.


---

## `profilo` misurata (15/08): non e' un componente da sostituire

Sospettavo che `profilo` andasse passata a `abstract/my-poste`. **Il markup dice di
no**: il suo `#content-abstract` e' breadcrumb + `<h1>` in una `col-sm-7 col-md-8`,
cioe' strutturalmente `default-12col` — non il saluto e il box consulente di
`my-poste`. Il componente e' quello giusto; gli manca la MODALITA'.

Misura dal DOM su `profilo.shtml`, quattro larghezze:

| | xs | sm | md | lg |
|---|---|---|---|---|
| fascia | 375×123 | 768×187 | 992×213 | 1200×225 |
| fondo | **trasparente** | `#f2f8ff` | `#f2f8ff` | `#f2f8ff` |
| padding | **24/0/16/0** | 40/0/64/0 | 40/0/64/0 | 40/0/64/0 |
| `::after` | **110×100** r `0/0/55/55` | 768×**28** | 992×28 | 1200×28 |
| `::before` | **110×100** r `0/0/55/55` | — | — | — |

Da sm combacia con `index`. **A xs no**, e la differenza ha un nome: `mode-xs-basic`
(core.css 12920-12924) porta `background-color: transparent`, `padding-bottom: 16`,
`margin-bottom: 0`.

### Il «110×100» non era un'anomalia del kit: erano DUE errori miei

Mi ero fermato davanti a un numero che non sapevo spiegare — le sagome a xs a
**110×100** invece di 412,5×100 — e avevo ipotizzato un antenato posizionato diverso.
Misurato: l'antenato **è lo stesso** su entrambe le pagine (`MAIN#accessibility-anchor`
static, `BODY` static; il blocco contenitore è `#content-abstract` stesso, `relative`).

Le cause erano altre due, e si sommavano:

1. **`getComputedStyle` restituisce il valore NON RISOLTO quando lo pseudo-elemento
   non genera una scatola.** Su `index` `::after` dà `"412.5px"`, su `profilo` dà
   `"110%"` — una stringa. La sonda ci faceva `parseFloat`, e `parseFloat("110%")`
   è **110**. Il numero che non sapevo spiegare non era una misura: era una
   percentuale letta come pixel.
2. **Su `profilo` quelle sagome non esistono affatto.** `display: none`, per la regola
   `#content-abstract.concept-app.mode-reverse.mode-xs-basic::before, ::after`
   (core.css 12926-12928). È `mode-xs-basic` a spegnerle.

> **Una sonda che converte in numero tutto ciò che legge trasforma un'unità in un
> valore.** `parseFloat` non fallisce su `"110%"`, `"auto"` o `"inherit"`: restituisce
> `110`, `NaN`, `NaN` — e il primo dei tre entra in una tabella di misure senza che
> niente segnali che è di un'altra specie. Il controllo che lo avrebbe preso è
> banale: **verificare che la stringa finisca in `px` prima di convertirla.**

### Cosa ne discende per `profilo`

Che il lavoro è **più piccolo** di quanto pensassi, non più grande: a xs il kit non
disegna niente, quindi Figma che non disegna niente è **corretto**. Manca solo il
filetto di sm·md·lg — lo stesso di `index`, che esiste già come
`.atom/content-pattern/reverse`. Non serve una modalità nuova con sagome xs: serve
dare a `abstract/default-12col` il fondo `#f2f8ff` e il filetto da sm in su.

Va anche detto che `mode-reverse` **non e' una sagoma**: cambia fondo, padding e
forma insieme. Su `default-12col`, che serve altre sei pagine, e' un asse nuovo —
una decisione di modello, non un valore da impostare.
