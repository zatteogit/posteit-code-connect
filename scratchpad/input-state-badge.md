# Il badge di stato del campo: la main era corretta e le istanze no (06/09)

Rilievo dell'utente su uno screenshot Figma — *«niente da fare, l'icona è ancora sbagliata.
guarda figma vs kit»* — con una pillola arancione che porta un **anello bianco** attorno a un
punto esclamativo. Ed era vero, benché il set fosse già stato corretto quella mattina.

## Passo 0 — i commenti dicevano dove

`tools/gate/commenti.py --aperti` (col token in ambiente, mai su file tracciato):
**895 commenti · 540 radici (67 aperte)**, e due — `1914644334` e `1914644356`, entrambe del
06/09 sul frame `UI form elements — pagine` — dicono «icona sbagliata» e portano già una
risposta delle 08:07 che dichiarava la correzione fatta.

Proiettati i due pin (procedura di sempre: si prende il **nodo più piccolo** che contiene il
punto), cadono tutti e due su un'istanza di `.input-state`, e il `VECTOR` dentro rende
**11×11** — un quadrato, cioè la geometria di un simbolo *cerchiato*.

## Il kit, misurato

Non sono simboli dello sprite: sono **tre SVG autonomi di 18×13** in
`/assets-da/app/generic/img/`, e ognuno è una pillola più un **glifo NUDO**.

| | pillola | glifo |
|---|---|---|
| `input-state-error.svg` | `rect 18×13 rx 6.5 #BA1B1B` | due `rect 1.5×9` ruotati ±45° = **una X** |
| `input-state-warning.svg` | `#E47701` | `rect 1.5×5 @(8.25,2)` + `rect 1.5×2 @(8.25,9)` = **un esclamativo** |
| `input-state-success.svg` | `#047B42` | `polyline 5.32 6.72 → 7.584 8.924 → 12.68 3.828`, stroke 1.5 = **una spunta** |

`rx 6.5` è metà dell'altezza: la pillola è uno **stadio**, e il rapporto **18:13** è
l'invariante da cui discende ogni misura resa.

**Due ancore, due misure** — e il kit le rende tutte e due:

| ancora | regola | inchiostro reso |
|---|---|---|
| `label .icon img` | `width: 1.25rem` (`core.css:4968`) + `padding-bottom: 2` dentro un `.form-group` (`:5712`) | **20 × 14,4375** |
| `.object-state::after` | `width: 1rem; background-size: 1rem; top: .35rem; left: 0` (`:7959-7979`) | **16 × 11,5556**, fuori flusso |

Misurato dal DOM su `vol-01` a 414 e 1334: l'`<img>` è `20 × 16,4375` **border-box** con 2px
di `padding-bottom`, dentro un `.icon` di 24×24. E su `ui-elements-form` a 1024 e 1334
`.object-state` rende **21** e il suo `box-rack` **44**, identici alle due larghezze.

## Il difetto: correggere la main non basta

Il set (`899:4973`) era **già giusto**: screenshot a 10×, glifi nudi su tutte e tre le
varianti. A divergere erano le **istanze**.

- Censite tutte: **94 vive**, su due page sole (`Input` 30, `Pagine di esempio` 64) —
  perimetro confermato in modo indipendente da `getInstancesAsync`, che dà 195 totali di cui
  **105 «ghost»** (i percorsi `I…;…` doppi dentro gli slot, difetto già noto).
- **37 su 94** montavano ancora l'icona cerchiata: `base/003a-error-m` al posto di
  `053a-priority-high-m`, `dettaglio/006a-success-m` al posto di `010a-check-m`.
- **`overrides` era `[]`.** E non lo scioglie né `resetOverrides()` né il giro di variante
  (`setProperties({state})` avanti e indietro): provati tutti e due su un'istanza sola, in
  chiamata pulita, e il figlio resta sull'icona vecchia.
- L'unica leva è **rifare lo `swapComponent` sul nodo figlio**. Provata su una, poi la passata.

> **Un'istanza può divergere dalla propria main con `overrides` vuoto, e allora nessuno dei due
> rimedi ovvi la ripara.** È la forma peggiore del difetto: ogni lettura dice che l'istanza è
> identica al suo main, e non lo è. Il rilevatore che la trova è il confronto della **key** del
> figlio con quella che la variante monta — non `overrides`, non i valori.

> **E la metà del lavoro si è chiusa da sé.** Corrette le 14 divergenti su `Input` — che è la
> page dove vivono le **main** di `text-field`, `text-area`, `select`, `OTP` — le 23 di
> `ui-elements-form` sono uscite già allineate: *source before instances*, e il conto era 37
> ma le scritture 14.

## E misurando è uscito il secondo difetto: la scatola

- Le tre varianti erano **20 × 14**, cioè rapporto 1,4286 dove il kit dà 1,3846. Portate a
  **20 × 14,4375**.
- Dodici istanze — quelle ancorate a `.object-state` — erano **18 × 11,56**: l'altezza giusta
  e la larghezza sbagliata di 2. E **il nome del nodo dichiarava il valore giusto**:
  «`object-state::after (input-state-success.svg, 16x11,56 reso)`». Portate a **16 × 11,5556**,
  `ABSOLUTE` a `(0, 5,6)` come il `left: 0; top: .35rem` del kit.

> **Il nome del nodo dichiarava l'ancora e il nodo non la seguiva** — la classe è già scritta
> due volte in questo progetto, e qui l'ha commessa chi aveva fatto la misura giusta.

⚠ **Tre leve non arrivano al glifo, e ognuna fallisce in un modo diverso.** `ic.resize()` sul
nodo icona dentro l'istanza è un **no-op silenzioso**; `ic.x` solleva *«cannot be overridden in
an instance: relative-transform»* e **annulla l'intera chiamata**; `resetOverrides()` non
ripristina la scatola. L'unica che scala anche il glifo è **`rescale()` sull'istanza**, e per
essere uniforme deve partire da un nodo il cui rapporto è già quello della main — verificato
con una guardia (`w/h == 1,385` su tutti e dodici prima di scrivere).

⚠ E `resetOverrides()` riporta anche `layoutPositioning` al valore della main (**AUTO**): i
dodici sono finiti **nel flusso** della loro riga, a `x = 287..397`. Rimessi a `ABSOLUTE` —
scrivibile qui, perché sono contenuto autorato di pagina.

## Esito

**94 istanze su 94**: zero divergenti per icona, zero fuori misura. Due famiglie coerenti —
82 a `20 × 14,44` e 12 a `16 × 11,55` — e tutte e due col rapporto **18:13 alla cifra**.

**Cancello**: 204 righe, `ok: true`, zero stantie e zero sbordi, quattro parti **identiche al
baseline** (207 469,8377 · 158 871,5955 · 156 673,8374 · 155 964,4236), con p0 e p3
confrontate **riga per riga**.

> ⚠ **La parte 3 ha riportato +44 su `ui-elements-form — lg`, e non era il file: era un
> fotogramma.** Quella corsa girava subito dopo una raffica di scritture e nella stessa
> chiamata delle parti 2 e 3; una lettura **isolata** dello stesso frame, con il ricalcolo
> completo dei suoi 4054 nodi, restituisce **26969,0039** — il valore del baseline — e la
> parte 3 rieseguita da sola torna a 155 964,4236 alla cifra. *Un dump preso subito dopo una
> raffica di scritture legge un layout che si sta ancora assestando*, ed è la seconda volta
> che questo progetto ci paga una diagnosi.

## Aperta, e dichiarata

I glifi sono **equivalenti di libreria**, non i tre `.svg` del kit: la forma è quella giusta —
nuda — e le proporzioni no. Resi a larghezza 20 il kit dà X `8,25×8,25`, esclamativo `1,67×10`,
spunta `9,84×7,33`; la libreria dà `7,52×7,53`, `2,19×10,16`, `8,83×6,39`. Il gradino della
cascata degli asset resta da scegliere — o si tengono le equivalenti, o i tre `.svg` entrano
nella page `Asset` e le varianti li istanziano. È scritto nella descrizione del set e nel
template.
