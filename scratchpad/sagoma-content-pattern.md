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

## Cosa ho fatto, e perché

Ho **spento** la sagoma sulle 7 istanze delle due pagine reverse. Disegnavano
un'onda azzurra alta 120 e sporgente dove il kit rende un filetto bianco alto 28: una
forma plausibile ma sbagliata **nasconde** la lacuna, una lacuna dichiarata la tiene
visibile — è la regola dei segnaposto di questo progetto applicata a una sagoma.
La specifica misurata sta nella descrizione di `.atom/content-pattern`, quindi
costruire il gemello e riaccenderle è un lavoro corto e già istruito.
