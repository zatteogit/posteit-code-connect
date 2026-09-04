# `button-default`: il padding era GIA' a posto, e il numero della voce contava i nodi spenti

**Stato: CHIUSA (04/09).** La voce 1 di `RESIDUI.md` — «il kit ha tre padding orizzontali,
Figma ne applica uno; 133 istanze su 165 col valore sbagliato» — non descrive piu' il file, e
la meta' del suo numero non lo descriveva nemmeno il giorno in cui e' stata scritta. Il
censimento del 03/09 (sotto, §1-4) resta valido per il **lato kit**; quello che segue e' la
ri-misura del 04/09 con il join per nodo che il diario stesso chiedeva.

---

## 0. Ri-censimento del 04/09: 215 su 215, zero divergenti

**Il kit regge alla cifra.** Rieseguita `tools/gate/sonda_btn_default.mjs` su 50 pagine x 4
larghezze: **502 `.btn-default` resi**, 260 al netto dei `.btn-link`, e i tre casi tornano ai
numeri del 03/09 — `solo` **164**, `dopo` **64**, `responsive` xs·sm **10**.

**Il modello Figma e' completo, e non lo era il 03/09.** `button-default` (`9175:60198`) ha
oggi **36 varianti** e l'asse `Margin = default | none | responsive`; il diario ne contava 32
con due valori, e chiudeva chiedendo «la decisione sul terzo caso». La decisione e' stata
presa, e i tre padding coincidono col kit al centesimo:

| variante | catena dei wrap | padX | caso del kit |
|---|---|---:|---|
| `Size=default, Margin=default` | wrap 16 + wrap 8 | **24** | `.btn-default` base |
| `Size=xs, Margin=none` | 0 + 0 | **0** | `.btn-xs.btn-default` da solo |
| `Size=xs, Margin=default` | 0 + 4 | **4** | dopo un `.btn` (`core.css:9974`) |
| `Size=xs, Margin=responsive` | 0 + 8 | **8** | `.btn-responsive` a xs·sm (`:13494`, `:13705`) |

**Il join.** `tools/gate/join_btn_default.py` accoppia i due lati **per coordinate** — i frame
sono renderizzati alle larghezze del kit, quindi x/y relativi al frame coincidono alla cifra —
con costo `10*|dy| + |dx|`. Esito: **215 istanze Figma su 215 abbinate, ZERO divergenti**,
zero orfani Figma. Base in `scratchpad/btn-default/`.

> **Il numero della voce contava i nodi che NON RENDONO.** «133 `Margin=default` contro i 64
> del kit» viene da un censimento che non filtrava su `absoluteRenderBounds`: delle **631**
> istanze dichiarate sulle 200 bande ne rendono **217**, e le altre 414 sono i secondi bottoni
> dello slot `Bottoni`, spenti per contratto. La firma e' quella che il diario stesso aveva
> scritto nel proprio §1 — *«un predicato che non filtra su cio' che RENDE conta il materiale
> morto insieme a quello vivo, e qui il rapporto e' 40 a 1»* — applicata a un'altra voce e non
> alla propria. **Settima volta che una voce di backlog con un numero dentro cambia di taglia
> o di causa alla ri-misura.**

> **Un join che risponde «zero divergenti» va rotto prima di crederci.** Mutation test:
> spostato un `Margin` da `none` a `default` su una riga del TSV, il join accusa quella riga
> e nomina la transizione (`xs/default -> xs/none`, kit padX 0 contro Figma 4). Senza quella
> prova, «0 su 206» e' indistinguibile da un predicato che non discrimina.

> **E il primo predicato non discriminava davvero.** Mappava `caso del kit -> valore di
> Margin`, e accusava **10 istanze corrette**: `.btn-responsive` a **md e lg** non prende gli
> 8 della sua banda chiusa ma cade sul `.btn-default` base, padX **24** e altezza 52 — cioe'
> e' `Size=default`. Il confronto che tiene e' sul **padX effettivo**, mai sul nome del caso.

---

## 0-bis. Gli orfani sono il resto del censimento, e ne valgono la pena

Il join lascia **45 righe del kit senza gemello Figma**, e la loro ripartizione e' il dato:

- **38 sono slide di carosello ritagliate.** Stanno oltre il bordo della banda
  (`x + w > larghezza`): il kit le misura perche' sono nel DOM con un rect, Figma non le rende
  perche' la pista `.slick-list` ritaglia. E' la coppia «il kit misura il DOM, Figma misura
  cio' che rende», e non e' un difetto.
- **4 sono la mappa delle famiglie**, e sono corrette: dove il kit rende il **solo glifo**
  (larghezza 30-38: «Contatta» su `myposte-index`, «Condividi»/«Copia» su `conti`) Figma usa
  `button-icon Type=tertiary`, non `button-default`.
- **3 sono un difetto vero**, ed e' un'altra classe: un bottone che il kit rende e Figma tiene
  **spento**.

---

## 1. Il difetto vero, e la sua taglia: 3 nodi, non 133

| | kit | Figma prima |
|---|---|---|
| `gamma` sm | `.btn-responsive.btn-default` 129,97x36 a x=173,19 | `button-default` **spento**, `Size=default` |
| `menu` xs | idem 129,97x36 a x=245,52 | idem |
| `menu` sm | idem 129,97x36 a x=241 | idem |

In tutti e tre lo slot `Bottoni` contiene un `button-solid` acceso e un `button-default`
spento col **contenuto di default mai autorato** (`Label Text = "Button"`, `Size=default`) —
la firma gia' nota, alla quinta occorrenza.

**Eseguito `gamma` sm**, e la ragione per cui e' sicuro sta nel kit: li' i due bottoni sono
**affiancati** (stessa `y`), quindi accendere il secondo non puo' muovere l'altezza — il
`.btn-container` resta 68 (24 di margine + 36 + 8). Acceso e portato a
`Size=xs, Margin=responsive`: rende **130x36** contro i 129,97x36 del kit, e le 200 altezze
sono **identiche alla cifra** (parte 1 a 130 525,0096, `gamma sm` 3604 prima e dopo).

**`menu` xs e sm restano aperte**, misurate: li' il kit **impila** i due bottoni
(`.btn-container` alto **104** a tutte e due le bande, contro i 60 e 52 di Figma), quindi
accendere il secondo cambia la geometria — e va fatto nel giro della schermata, con la
scomposizione. `menu` non e' fra le chiuse.

> **La stessa correzione e' a costo zero su una banda e cambia la pagina su un'altra, e a
> deciderlo e' l'aritmetica della riga.** Su `gamma` sm i due bottoni chiedono
> `144,69 + 4,5 + 129,97 = 279` in un container da 410: ci stanno. Su `menu` ne chiedono 281
> in un container da **193**: vanno a capo. Il discriminante non e' la classe (`.block-xs` sta
> su tutti e due) ne' la banda: e' se la somma entra.

---

## 2. Trovati di passaggio, e misurati

**L'etichetta di `gamma` sm era «Acquista online»**, dove il kit (`gamma.shtml:301`) dice
**«Spedisci online»** — e lo dicevano gia' le altre tre bande. *L'incoerenza fra bande della
stessa pagina e' il rilevatore che non chiede il kit*; il kit e' servito solo a dire quale
delle due avesse ragione. Corretta: il bottone passa da 147 a **145**, contro i 144,69 del
kit, a pagina invariata.

**Il gap fra due bottoni affiancati: il kit ne ha DUE e Figma ne applica uno.** Misurato con
`tools/gate/sonda_btn_gap.mjs` (50 pagine x 4 larghezze): **74 coppie davvero adiacenti**,
di cui **59 a gap 4,5** (11 pagine) e **14 a gap 8** (4 pagine). Il discriminante ha
un'ancora: `.btn-container-flow .btn { float: left; margin-right: 8px }`
(**`core.css:9921`**) — dove quella classe c'e' i bottoni **flottano** e il margine e'
dichiarato; dove non c'e', a separarli e' il **whitespace inline** fra due elementi
inline-block, che a Inter 16 vale 4,5. L'`itemSpacing` dello slot `Bottoni` di `button-group`
vale **8** su tutti: e' il valore di `-flow` applicato anche ai 59 che non lo sono.
Voce aperta in `RESIDUI.md`: e' un giro di famiglia (685 istanze), non una coda di questo.

> **Un difetto di sola larghezza non muove nessuna altezza, e qui si vede tre volte.** Il
> bottone acceso, l'etichetta corretta e i 3,81px di gap residuo su `gamma` sm lasciano il
> cancello identico alla cifra. E' la classe che le tre misure del ciclo — 200 altezze, fasce,
> diff a blocchi — non vedono per costruzione, e per questo sopravvive su schermate a Sigma 0.

---

## 3-4. Il lato kit (censimento del 03/09, invariato)

Le regole in `core.css`:

| selettore | riga | padding |
|---|---:|---|
| `.btn-xs.btn-default:not(.btn-cta)` | 9967 | `2px **0**` |
| `.btn + .btn-xs.btn-default:not(.btn-cta)` | 9974 | `2px **4px**` |
| `.btn-responsive.btn-default` (bande xs e sm) | 13494 · 13705 | `2px **8px**`, raggio 10 |
| `.btn-default` base (md·lg, e `.btn-responsive` da md) | — | `2px **24px**` |

La seconda e' una regola sul **fratello adiacente**: un grep sul markup la approssima e basta,
perche' il fratello adiacente nel DOM non e' il tag precedente nel file. Si misura il reso.
Al netto dei `.btn-link` (242, che sono `building-block-link`):

| caso | padX | h | resi | pagine |
|---|---:|---:|---:|---:|
| `.btn-xs.btn-default` **da solo** | **0** | 36 · 30 | **164** | 9 |
| `.btn-xs.btn-default` **dopo un `.btn`** | **4** | 36 · 30 | **64** | 6 |
| `.btn-responsive.btn-default` a **xs·sm** | **8** | 36 | **10** | 5 |
| `.btn-responsive.btn-default` da **md** | 24 | 52 | 10 | 5 |
| `.btn-default` base (form) | 24 | 52 | 12 | 3 |

## 5. La voce che aveva aperto tutto, ed era falsa

Il diario di `scheda-default` chiudeva con «69 bottoni su 9 pagine portano il contenuto di
default dello slot». Ri-censito filtrando su cio' che rende, erano **4 nodi su 3 pagine**, e
sono stati corretti nel giro del 03/09. La firma giusta per quella classe e'
`Label Text === "Button"` **piu'** `absoluteRenderBounds !== null`: senza il secondo termine
il censimento descrive lo slot, non la pagina.
