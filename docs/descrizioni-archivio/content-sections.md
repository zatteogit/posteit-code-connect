# Content sections — descrizioni tecniche archiviate (19/09)

## .content-pattern — `13803:5119`

[kit] Lo pseudo-elemento `#content-abstract.concept-app.content-pattern::after` (core.css:8669-8692): riquadro largo quanto la banda e alto 120, `bottom: -120px`, quindi ATTACCATO SOTTO il blocco e fuori dal flusso. Dentro, il PNG a grandezza naturale (3300x800) con `background-position: center bottom` e `background-size: auto`: se ne vedono le ultime 120 righe, centrate. Reso coi vincoli (CENTER/MAX sul rettangolo, STRETCH/MAX sull'istanza) e non con una x calcolata a mano. L'asse `pattern` e' la classe del kit. ATTENZIONE: a xs il kit spegne l'onda (`background-image: none !important`, core.css:12892), quindi NON va istanziato nelle varianti xs; e su `.mode-reverse` a xs il kit mette due forme diverse, rese solo da una box-shadow bianca (core.css:12901-12920).

⚠ IL GEMELLO `mode-reverse` NON ESISTE, ed e' misurato (14/08). Su `#content-abstract.concept-app.mode-reverse` il kit rende una sagoma DIVERSA — sonda su myposte/index.shtml a 375-768-992-1200:
  sm/md/lg -» ::after a TUTTA LARGHEZZA alto 28, raggio 0, `background-position: top center`, bg-pattern-content-01-white.png: un filetto BIANCO dentro il bordo basso.
  xs -» DUE pseudo-elementi, ::before E ::after, entrambi 412,5 x 100 con raggio 0/0/206,25/206,25 — due mezze ellissi la cui unica resa e' una box-shadow bianca.
  Il fondo della fascia e' #F2F8FF a tutte le bande, e la fascia e' alta 300/300/226/230.

Le due pagine reverse del kit sono `myposte/index` e `myposte/profilo`. Il 14/08 la sagoma NON-reverse e' stata SPENTA sulle loro istanze: disegnava un'onda azzurra alta 120 dove il kit rende un filetto bianco alto 28. Una forma plausibile ma sbagliata nasconde la lacuna; una lacuna dichiarata la tiene visibile.

## .content-pattern-reverse — `14014:5341`

[kit] `#content-abstract.concept-app.mode-reverse.content-pattern::after` — core.css:8695-8703.

IL GEMELLO REVERSE della sagoma, e non e' una sua variante: dove `.content-pattern` disegna un'onda azzurra alta 120 che SBORDA sotto la fascia (`bottom: -120px`), questa e' un filetto BIANCO alto 28 ancorato DENTRO il bordo basso (`bottom: 0`). Le due non condividono niente tranne il nome della classe.

COSTRUZIONE, speculare a quella dell'onda: box alto 28 che ritaglia, e dentro il PNG a grandezza naturale (`bg-pattern-content-01-white.png`, 3300x100) ancorato in ALTO e centrato. Se ne vedono le prime 28 righe. Il vincolo CENTER tiene la centratura a qualunque larghezza.

VALE DA sm IN SU. A xs la stessa coppia di pseudo-elementi rende due mezze ellissi 412,5x100 (width 110%, border-radius 0 0 50% 50%) TRASPARENTI, la cui unica resa e' una box-shadow bianca spostata di (-90,+56) e (+180,+56) — core.css:12901-12920. Quella forma e' gia' modellata come VECTOR dentro `abstract/my-poste` variante xs.

Nel kit lo usano `myposte/index.shtml` e `myposte/profilo.shtml`, entrambe pattern-01. Non esiste un pattern-02 reverse, ed e' per questo che qui non c'e' un asse.
