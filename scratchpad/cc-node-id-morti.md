# Code Connect: i template che puntano a un node-id che non risolve

Censito il 07/08 sui **163 template** che dichiarano un `node-id` del file
`h5vaYJomRGgEPKXR1LsfYu` (gli altri 93 puntano alla library icone
`wh4cIS4loTocyflgpCl1ce` e non sono stati verificati qui).

**143 risolvono e stanno su una page viva** — Action 12, Containment 46, Data display 9,
Feedback 13, Input 20, Navigation 13, Overlays 3, Section 27.

## 18 su un node-id che NON risolve

Undici su diciotto stanno in `code-connect/pagine/`: puntano alla page
«Pagine di esempio», che l'utente ha svuotato. Non sono difetti indipendenti,
sono **un difetto solo** e si chiudono col rifacimento di quella page (PIANO cap. 5).

| file | node-id | probabile causa |
|---|---|---|
| pagine/atom-carousel-scroll | 5254:96042 | page svuotata |
| pagine/homepage | 2882:34954 | page svuotata (ed e' anche il pin di 10 commenti storici) |
| pagine/login-template | 2958:16871 | page svuotata |
| pagine/template-cerca-risultati-empty | 2966:37052 | page svuotata |
| pagine/template-cerca-risultati | 2960:33163 | page svuotata |
| pagine/template-form-funnel-privacy | 2924:30718 | page svuotata |
| pagine/template-form | 6290:111933 | page svuotata |
| pagine/template-myposte-bacheca | 4017:78990 | page svuotata |
| pagine/template-myposte-bancoposta-online | 4028:124315 | page svuotata |
| pagine/template-myposte-profilo | 3958:97308 | page svuotata |
| pagine/template-myposte | 3447:60586 | page svuotata |
| section/abstract-logo-posteid-prelogin | 4503:3934 | da ricensire |
| section/card-codice-sicurezza | 2760:5000 | da ricensire |
| section/header-posteid | 3740:94828 | da ricensire |
| section/hero-scheda-prodotto-base | 3055:34208 | **id vecchio**: la famiglia esiste, e' in «Deprecati» (atto 130) |
| section/hero-scheda-prodotto-boxed | 3110:49492 | idem |
| section/hero-scheda-prodotto-elenco | 3132:46073 | idem |
| section/hero-scheda-prodotto-tabella | 3132:45698 | idem |

## 2 su un set GHOST (`parent: null`)

Risolvono per id ma non stanno su nessuna page: vivono solo attraverso le istanze.

| file | node-id | set |
|---|---|---|
| section/abstract-profilo-posteid | 3000:36060 | `abstract/profilo-PosteId` |
| section/nav-posteid | 3666:89640 | `nav-posteID` |

> Le quattro `hero-scheda-prodotto/*` sono il caso interessante: il template non e' morto,
> e' **disallineato**. Un node-id che non risolve non vuol dire componente sparito — puo'
> voler dire che il componente e' stato rifatto o spostato e nessuno ha aggiornato l'ancora.
> Ricensire prima di cancellare, sempre.
